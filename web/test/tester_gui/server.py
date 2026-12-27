#!/usr/bin/env python3
"""Zero-dependency local web server for Mount Trostian regression testing GUI.

Serves static UI files from `web/test/tester_gui/`, exposes JSON APIs over
`git log` and `web/test/logs/`, and launches `web/test/run.py` sequentially
for selected commits in a background thread.
"""

from __future__ import annotations

import argparse
import csv
from datetime import datetime, timezone
from http import HTTPStatus
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import shutil
import subprocess
import sys
import threading
import time
from typing import Any
from urllib.parse import parse_qs, urlparse
import webbrowser


GUI_DIR = Path(__file__).resolve().parent
TEST_DIR = GUI_DIR.parent
WEB_DIR = TEST_DIR.parent
REPO_ROOT = WEB_DIR.parent
LOGS_ROOT = TEST_DIR / "logs"

STATIC_FILES = {
    "/": ("index.html", "text/html; charset=utf-8"),
    "/index.html": ("index.html", "text/html; charset=utf-8"),
    "/styles.css": ("styles.css", "text/css; charset=utf-8"),
    "/app.js": ("app.js", "text/javascript; charset=utf-8"),
}

_JOB_LOCK = threading.Lock()
_JOB_STATE: dict[str, Any] = {
    "id": None,
    "status": "idle",  # idle | running | completed | failed | cancelled
    "started_at": None,
    "finished_at": None,
    "total": 0,
    "completed": 0,
    "current_commit": None,
    "results": [],
    "logs": [],
}
_ACTIVE_PROC: subprocess.Popen[str] | None = None
_CANCEL_REQUESTED = False


def _utc_now() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _read_json(path: Path) -> dict[str, Any] | None:
    if not path.is_file():
        return None
    try:
        data = json.loads(path.read_text(encoding="utf-8"))
        return data if isinstance(data, dict) else None
    except (OSError, json.JSONDecodeError):
        return None


def _coerce_value(val: str) -> Any:
    if val == "":
        return None
    try:
        if "." in val or "e" in val.lower():
            return float(val)
        return int(val)
    except ValueError:
        return val


def _read_csv_rows(path: Path) -> list[dict[str, Any]] | None:
    if not path.is_file():
        return None
    rows: list[dict[str, Any]] = []
    with path.open("r", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            rows.append({k: _coerce_value(v) for k, v in row.items()})
    return rows


def _list_log_dirs() -> dict[str, Path]:
    if not LOGS_ROOT.is_dir():
        return {}
    out: dict[str, Path] = {}
    for p in sorted(LOGS_ROOT.iterdir()):
        if p.is_dir() and (p / "summary.json").is_file():
            out[p.name] = p
    return out


def _inspect_log_status(log_dir: Path) -> tuple[dict[str, bool], dict[str, bool | None]]:
    summary = _read_json(log_dir / "summary.json") or {}
    suites = summary.get("suites") or {}
    val_suite = suites.get("validation")
    has_val = (log_dir / "validation" / "validation.json").is_file()
    has_eq = (log_dir / "validation" / "equilibrium_lifts.csv").is_file()
    has_health = (log_dir / "health" / "health.json").is_file()
    has_pi = (log_dir / "performance" / "integrated.csv").is_file()
    has_pd = (log_dir / "performance" / "discrete.csv").is_file()

    logged = {
        "validation": has_val,
        "equilibrium": has_eq,
        "health": has_health,
        "perf_integrated": has_pi,
        "perf_discrete": has_pd,
    }
    ok_map: dict[str, bool | None] = {
        "validation": bool(val_suite.get("ok")) if isinstance(val_suite, dict) else (True if has_val else None),
        "health": bool(suites.get("health", {}).get("ok")) if has_health else None,
        "perf_integrated": bool(suites.get("performance_integrated", {}).get("ok")) if has_pi else None,
        "perf_discrete": bool(suites.get("performance_discrete", {}).get("ok")) if has_pd else None,
    }
    return logged, ok_map


def _get_commits(limit: int = 60) -> dict[str, Any]:
    limit = max(1, min(300, limit))
    proc = subprocess.run(
        ["git", "log", f"-n{limit}", "--format=%H|%h|%cs|%s"],
        cwd=REPO_ROOT,
        text=True,
        capture_output=True,
        check=True,
    )
    log_dirs = _list_log_dirs()
    by_hash: dict[str, str] = {}
    working_tree_runs: list[dict[str, Any]] = []

    for name, path in log_dirs.items():
        summary = _read_json(path / "summary.json") or {}
        if summary.get("mode") == "commit" and summary.get("commit"):
            by_hash[str(summary["commit"])] = name
        else:
            logged, ok_map = _inspect_log_status(path)
            working_tree_runs.append({
                "id": name,
                "commit": summary.get("commit"),
                "date": summary.get("updated_at"),
                "dirty": bool(summary.get("dirty")),
                "logged": logged,
                "ok": ok_map,
            })

    commits: list[dict[str, Any]] = []
    for line in proc.stdout.splitlines():
        if not line.strip():
            continue
        parts = line.split("|", 3)
        if len(parts) < 4:
            continue
        full_sha, short_sha, cdate, subject = parts
        log_name = by_hash.get(short_sha) or (f"{cdate}_{short_sha}" if f"{cdate}_{short_sha}" in log_dirs else None)
        if log_name:
            logged, ok_map = _inspect_log_status(log_dirs[log_name])
        else:
            logged = {
                "validation": False,
                "equilibrium": False,
                "health": False,
                "perf_integrated": False,
                "perf_discrete": False,
            }
            ok_map = {
                "validation": None,
                "health": None,
                "perf_integrated": None,
                "perf_discrete": None,
            }
        commits.append({
            "hash_full": full_sha,
            "hash": short_sha,
            "date": cdate,
            "subject": subject,
            "log_dir": log_name,
            "logged": logged,
            "ok": ok_map,
        })

    return {"commits": commits, "working_tree_runs": working_tree_runs}


def _load_run_bundle(run_id: str, path: Path) -> dict[str, Any]:
    summary = _read_json(path / "summary.json") or {}
    val_json = _read_json(path / "validation" / "validation.json")
    eq_lifts = _read_csv_rows(path / "validation" / "equilibrium_lifts.csv")
    health_json = _read_json(path / "health" / "health.json")

    perf: dict[str, Any] = {}
    for gpu in ("integrated", "discrete"):
        meta = _read_json(path / "performance" / f"{gpu}.json")
        rows = _read_csv_rows(path / "performance" / f"{gpu}.csv")
        if meta is not None or rows is not None:
            perf[gpu] = {"meta": meta, "rows": rows or []}

    validation_obj: dict[str, Any] | None = None
    if val_json is not None:
        validation_obj = dict(val_json)
        if eq_lifts is not None:
            validation_obj["equilibrium_lifts"] = eq_lifts

    return {
        "id": run_id,
        "summary": summary,
        "validation": validation_obj,
        "health": health_json,
        "performance": perf,
    }


def _get_git_order_map() -> dict[str, int]:
    """Map commit short hash -> index where higher index means newer commit."""
    proc = subprocess.run(
        ["git", "log", "-n300", "--format=%h"],
        cwd=REPO_ROOT,
        text=True,
        capture_output=True,
        check=False,
    )
    shas = [line.strip() for line in proc.stdout.splitlines() if line.strip()]
    total = len(shas)
    return {sha: (total - idx) for idx, sha in enumerate(shas)}


def _get_runs(ids: list[str] | None = None, preserve_order: bool = False) -> dict[str, Any]:
    log_dirs = _list_log_dirs()
    selected_ids = [i for i in ids if i in log_dirs] if ids else list(log_dirs.keys())
    bundles = [_load_run_bundle(rid, log_dirs[rid]) for rid in selected_ids]

    if not preserve_order:
        order_map = _get_git_order_map()
        bundles.sort(
            key=lambda b: (
                0 if b["summary"].get("mode") == "commit" else 1,
                order_map.get(str(b["summary"].get("commit", "")), -1),
                str(b["summary"].get("commit_date", "")),
                str(b["summary"].get("updated_at", "")),
                b["id"],
            )
        )

    # Enrich with commit subject from git log
    subjects: dict[str, str] = {}
    proc = subprocess.run(
        ["git", "log", "-n300", "--format=%h|%s"],
        cwd=REPO_ROOT,
        text=True,
        capture_output=True,
        check=False,
    )
    for line in proc.stdout.splitlines():
        if "|" in line:
            s, msg = line.split("|", 1)
            subjects[s.strip()] = msg.strip()
    for b in bundles:
        c = str(b["summary"].get("commit", ""))
        b["subject"] = subjects.get(c, "")

    return {"runs": bundles}


def _health_diff(base_id: str, target_id: str, threshold_kb: float = 1.0) -> dict[str, Any]:
    log_dirs = _list_log_dirs()
    if base_id not in log_dirs or target_id not in log_dirs:
        raise FileNotFoundError("One or both log directories do not exist.")
    b_rows = _read_csv_rows(log_dirs[base_id] / "health" / "files.csv") or []
    t_rows = _read_csv_rows(log_dirs[target_id] / "health" / "files.csv") or []
    b_map = {str(r["path"]): r for r in b_rows}
    t_map = {str(r["path"]): r for r in t_rows}

    added, removed, changed = [], [], []
    for p in sorted(set(b_map) | set(t_map)):
        br, tr = b_map.get(p), t_map.get(p)
        if br is None and tr is not None:
            added.append({"path": p, "section": tr.get("section"), "kb": tr.get("kb") or 0.0, "loc": tr.get("loc")})
        elif tr is None and br is not None:
            removed.append({"path": p, "section": br.get("section"), "kb": br.get("kb") or 0.0, "loc": br.get("loc")})
        elif br is not None and tr is not None:
            b_kb = float(br.get("kb") or 0.0)
            t_kb = float(tr.get("kb") or 0.0)
            dkb = round(t_kb - b_kb, 1)
            b_loc, t_loc = br.get("loc"), tr.get("loc")
            dloc = (int(t_loc) - int(b_loc)) if (isinstance(b_loc, int) and isinstance(t_loc, int)) else None
            if abs(dkb) >= threshold_kb or (dloc is not None and dloc != 0):
                changed.append({
                    "path": p,
                    "section": tr.get("section"),
                    "base_kb": b_kb,
                    "target_kb": t_kb,
                    "delta_kb": dkb,
                    "base_loc": b_loc,
                    "target_loc": t_loc,
                    "delta_loc": dloc,
                })

    added.sort(key=lambda r: float(r["kb"]), reverse=True)
    removed.sort(key=lambda r: float(r["kb"]), reverse=True)
    changed.sort(key=lambda r: (abs(float(r["delta_kb"])), abs(int(r["delta_loc"] or 0))), reverse=True)
    return {
        "base": base_id,
        "target": target_id,
        "added": added,
        "removed": removed,
        "changed": changed,
    }


def _append_job_log(line: str) -> None:
    with _JOB_LOCK:
        _JOB_STATE["logs"].append(line)
        if len(_JOB_STATE["logs"]) > 2000:
            _JOB_STATE["logs"] = _JOB_STATE["logs"][-2000:]


def _commit_has_requested(commit_sha: str, suites: list[str], gpu: str) -> bool:
    commits_data = _get_commits(limit=200)["commits"]
    match = next((c for c in commits_data if c["hash"] == commit_sha or c["hash_full"] == commit_sha), None)
    if not match or not match["log_dir"]:
        return False
    lg = match["logged"]
    if "validation" in suites and not lg["validation"]:
        return False
    if "equilibrium" in suites and not lg["equilibrium"]:
        return False
    if "health" in suites and not lg["health"]:
        return False
    if "performance" in suites:
        if gpu in ("integrated", "both") and not lg["perf_integrated"]:
            return False
        if gpu in ("discrete", "both") and not lg["perf_discrete"]:
            return False
    return True


def _job_worker(payload: dict[str, Any]) -> None:
    global _ACTIVE_PROC, _CANCEL_REQUESTED
    commits: list[str] = payload["commits"]
    suites: list[str] = payload["suites"]
    gpu: str = payload.get("gpu", "integrated")
    modes: list[str] = payload.get("modes", ["low", "mid", "high"])
    profile: str = payload.get("profile", "desktop")
    headless: bool = bool(payload.get("headless", False))
    skip_existing: bool = bool(payload.get("skipExisting", False))
    try:
        sample_seconds = max(0.5, min(60.0, float(payload.get("sampleSeconds", 3.0))))
    except (TypeError, ValueError):
        sample_seconds = 3.0

    any_failed = False
    for sha in commits:
        with _JOB_LOCK:
            if _CANCEL_REQUESTED:
                break
            _JOB_STATE["current_commit"] = sha

        if skip_existing and _commit_has_requested(sha, suites, gpu):
            _append_job_log(f"[gui] SKIP {sha} (already logged for requested suites)")
            with _JOB_LOCK:
                _JOB_STATE["results"].append({"commit": sha, "status": "skipped", "exit_code": 0})
                _JOB_STATE["completed"] += 1
            continue

        cmd = [sys.executable, str(TEST_DIR / "run.py"), "--commit", sha]
        if "validation" in suites:
            cmd.append("--validation")
        if "equilibrium" in suites:
            cmd.append("--equilibrium")
        if "health" in suites:
            cmd.append("--health")
        if "performance" in suites:
            cmd.extend([
                "--performance",
                "--confirm-perf",
                "--gpu",
                gpu,
                "--modes",
                ",".join(modes),
                "--profile",
                profile,
                "--sample-seconds",
                str(sample_seconds),
            ])
            if headless:
                cmd.append("--headless")

        _append_job_log(f"[gui] RUN {sha}: {' '.join(cmd[1:])}")
        try:
            proc = subprocess.Popen(
                cmd,
                cwd=REPO_ROOT,
                stdout=subprocess.PIPE,
                stderr=subprocess.STDOUT,
                text=True,
                bufsize=1,
            )
            with _JOB_LOCK:
                _ACTIVE_PROC = proc
            assert proc.stdout is not None
            for line in proc.stdout:
                _append_job_log(line.rstrip("\r\n"))
            rc = proc.wait()
        except Exception as exc:
            _append_job_log(f"[gui] ERROR {sha}: {exc}")
            rc = 1
        finally:
            with _JOB_LOCK:
                _ACTIVE_PROC = None

        with _JOB_LOCK:
            was_cancelled = _CANCEL_REQUESTED
            if was_cancelled:
                _JOB_STATE["results"].append({"commit": sha, "status": "cancelled", "exit_code": rc})
            else:
                ok = rc == 0
                if not ok:
                    any_failed = True
                _JOB_STATE["results"].append({"commit": sha, "status": "ok" if ok else "failed", "exit_code": rc})
                _JOB_STATE["completed"] += 1

        if was_cancelled:
            break

    with _JOB_LOCK:
        _JOB_STATE["current_commit"] = None
        _JOB_STATE["finished_at"] = _utc_now()
        if _CANCEL_REQUESTED:
            _JOB_STATE["status"] = "cancelled"
        elif any_failed:
            _JOB_STATE["status"] = "failed"
        else:
            _JOB_STATE["status"] = "completed"


class TesterGuiHandler(BaseHTTPRequestHandler):
    def log_message(self, format: str, *args: Any) -> None:  # noqa: A002
        return

    def _send_json(self, payload: Any, status: int = HTTPStatus.OK) -> None:
        raw = json.dumps(payload, ensure_ascii=False).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(raw)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(raw)

    def do_GET(self) -> None:  # noqa: N802
        parsed = urlparse(self.path)
        path = parsed.path
        qs = parse_qs(parsed.query)

        if path in STATIC_FILES:
            fname, ctype = STATIC_FILES[path]
            fpath = GUI_DIR / fname
            if not fpath.is_file():
                self.send_error(HTTPStatus.NOT_FOUND)
                return
            raw = fpath.read_bytes()
            self.send_response(HTTPStatus.OK)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(raw)))
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(raw)
            return

        try:
            if path == "/api/commits":
                limit = int(qs.get("limit", ["60"])[0])
                self._send_json(_get_commits(limit=limit))
                return

            if path == "/api/runs":
                raw_ids = qs.get("ids", [""])[0].strip()
                ids = [s.strip() for s in raw_ids.split(",") if s.strip()] if raw_ids else None
                preserve = qs.get("preserve_order", ["0"])[0] == "1"
                self._send_json(_get_runs(ids=ids, preserve_order=preserve))
                return

            if path == "/api/health-diff":
                base_id = qs.get("base", [""])[0].strip()
                target_id = qs.get("target", [""])[0].strip()
                thresh = float(qs.get("threshold_kb", ["1.0"])[0])
                if not base_id or not target_id:
                    self._send_json({"error": "Missing base or target parameter."}, status=HTTPStatus.BAD_REQUEST)
                    return
                self._send_json(_health_diff(base_id, target_id, threshold_kb=thresh))
                return

            if path == "/api/jobs/current":
                since = int(qs.get("since", ["0"])[0])
                with _JOB_LOCK:
                    logs = _JOB_STATE["logs"][since:]
                    resp = {
                        "id": _JOB_STATE["id"],
                        "status": _JOB_STATE["status"],
                        "started_at": _JOB_STATE["started_at"],
                        "finished_at": _JOB_STATE["finished_at"],
                        "total": _JOB_STATE["total"],
                        "completed": _JOB_STATE["completed"],
                        "current_commit": _JOB_STATE["current_commit"],
                        "results": list(_JOB_STATE["results"]),
                        "logs": logs,
                        "next_since": len(_JOB_STATE["logs"]),
                    }
                self._send_json(resp)
                return

            self._send_json({"error": f"Unknown endpoint: {path}"}, status=HTTPStatus.NOT_FOUND)
        except FileNotFoundError as exc:
            self._send_json({"error": str(exc)}, status=HTTPStatus.NOT_FOUND)
        except Exception as exc:
            self._send_json({"error": str(exc)}, status=HTTPStatus.INTERNAL_SERVER_ERROR)

    def do_POST(self) -> None:  # noqa: N802
        global _CANCEL_REQUESTED
        parsed = urlparse(self.path)
        path = parsed.path

        length = int(self.headers.get("Content-Length") or "0")
        body: dict[str, Any] = {}
        if length > 0:
            try:
                body = json.loads(self.rfile.read(length).decode("utf-8"))
            except json.JSONDecodeError:
                self._send_json({"error": "Invalid JSON body."}, status=HTTPStatus.BAD_REQUEST)
                return

        if path == "/api/jobs/run":
            commits = [str(c).strip() for c in body.get("commits", []) if str(c).strip()]
            suites = [str(s).strip() for s in body.get("suites", []) if str(s).strip()]
            valid_suites = {"validation", "equilibrium", "health", "performance"}
            suites = [s for s in suites if s in valid_suites]
            if not commits:
                self._send_json({"error": "Select at least one commit."}, status=HTTPStatus.BAD_REQUEST)
                return
            if not suites:
                self._send_json({"error": "Select at least one suite."}, status=HTTPStatus.BAD_REQUEST)
                return

            with _JOB_LOCK:
                if _JOB_STATE["status"] == "running":
                    self._send_json({"error": "A test job is already running."}, status=HTTPStatus.CONFLICT)
                    return
                _CANCEL_REQUESTED = False
                job_id = str(int(time.time()))
                _JOB_STATE.update({
                    "id": job_id,
                    "status": "running",
                    "started_at": _utc_now(),
                    "finished_at": None,
                    "total": len(commits),
                    "completed": 0,
                    "current_commit": None,
                    "results": [],
                    "logs": [f"[gui] Starting job {job_id}: {len(commits)} commit(s), suites={','.join(suites)}"],
                })

            t = threading.Thread(target=_job_worker, args=(body,), daemon=True)
            t.start()
            self._send_json({"id": job_id, "status": "running"})
            return

        if path == "/api/jobs/cancel":
            with _JOB_LOCK:
                _CANCEL_REQUESTED = True
                proc = _ACTIVE_PROC
            if proc is not None:
                try:
                    proc.terminate()
                except OSError:
                    pass
            subprocess.run(["git", "worktree", "prune"], cwd=REPO_ROOT, check=False, capture_output=True)
            _append_job_log("[gui] Cancel requested.")
            self._send_json({"status": "cancelling"})
            return

        self._send_json({"error": f"Unknown endpoint: {path}"}, status=HTTPStatus.NOT_FOUND)


def _start_inhibitors() -> list[subprocess.Popen[Any]]:
    if sys.platform == "win32":
        import ctypes
        ctypes.windll.kernel32.SetThreadExecutionState(0x80000003)
        return []
    reason = "Trostian regression tester GUI"
    cmds: list[list[str]] = []
    if sys.platform.startswith("linux"):
        if shutil.which("gnome-session-inhibit"):
            cmds.append(["gnome-session-inhibit", "--inhibit", "idle", "--inhibit", "suspend", "--app-id", "trostian-tester-gui", "--reason", reason, "cat"])
        if shutil.which("systemd-inhibit"):
            cmds.append(["systemd-inhibit", "--what=idle:sleep", "--who=trostian-tester-gui", f"--why={reason}", "--mode=block", "cat"])
    elif sys.platform == "darwin" and shutil.which("caffeinate"):
        cmds.append(["caffeinate", "-di", "cat"])
    procs: list[subprocess.Popen[Any]] = []
    for cmd in cmds:
        try:
            procs.append(subprocess.Popen(cmd, stdin=subprocess.PIPE, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL))
        except OSError:
            pass
    return procs


def main() -> None:
    parser = argparse.ArgumentParser(description="Local web GUI for Mount Trostian regression testing.")
    parser.add_argument("--host", type=str, default="127.0.0.1")
    parser.add_argument("--port", type=int, default=8765)
    parser.add_argument("--no-browser", action="store_true", help="Do not open browser automatically.")
    args = parser.parse_args()

    url = f"http://{args.host}:{args.port}"
    server = ThreadingHTTPServer((args.host, args.port), TesterGuiHandler)
    print(f"[tester_gui] Serving {url} (logs: {LOGS_ROOT})")
    if not args.no_browser:
        threading.Timer(0.4, lambda: webbrowser.open(url)).start()
    inhibitors = _start_inhibitors()
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\n[tester_gui] Stopped.")
    finally:
        for p in inhibitors:
            try:
                if p.stdin:
                    p.stdin.close()
            except OSError:
                pass
            try:
                p.wait(timeout=2)
            except subprocess.TimeoutExpired:
                p.kill()
        if sys.platform == "win32":
            import ctypes
            ctypes.windll.kernel32.SetThreadExecutionState(0x80000000)
        server.server_close()


if __name__ == "__main__":
    main()
