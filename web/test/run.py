#!/usr/bin/env python3
"""Main test selector for web/test/.

Prepares the target environment (current working tree or isolated git worktree for --commit),
creates web/test/logs/<commit_date>_<hash>/ (or <date>_<time>/ when no commit is specified),
writes per-suite subfolders (validation/, health/, performance/), and merges summary.json.
"""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
import subprocess
import sys
from typing import Any

TEST_DIR = Path(__file__).resolve().parent
WEB_DIR = TEST_DIR.parent
REPO_ROOT = WEB_DIR.parent
LOGS_ROOT = TEST_DIR / "logs"

if str(TEST_DIR) not in sys.path:
    sys.path.insert(0, str(TEST_DIR))

from prepare_env import prepared_web_env  # noqa: E402


def _utc_now_sec() -> str:
    return datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ")


def _load_summary(path: Path, env_ctx: dict[str, Any]) -> dict[str, Any]:
    if path.exists():
        try:
            data = json.loads(path.read_text(encoding="utf-8"))
            if isinstance(data, dict):
                data.setdefault("suites", {})
                return data
        except json.JSONDecodeError:
            pass
    summary: dict[str, Any] = {
        "updated_at": _utc_now_sec(),
        "mode": env_ctx["mode"],
        "commit": env_ctx["commit_short"],
        "commit_date": env_ctx["commit_date"],
        "suites": {},
    }
    if env_ctx.get("dirty"):
        summary["dirty"] = True
    return summary


def _run_cmd(cmd: list[str], cwd: Path) -> int:
    proc = subprocess.run(cmd, cwd=cwd)
    return proc.returncode


def main() -> None:
    parser = argparse.ArgumentParser(description="Run web simulator test suites.")
    parser.add_argument("--validation", action="store_true", help="Run JSON schema & config validation.")
    parser.add_argument("--equilibrium", action="store_true", help="Include equilibrium analysis (implies --validation).")
    parser.add_argument("--health", action="store_true", help="Run codebase & dist health report.")
    parser.add_argument("--unit", action="store_true", help="Run node:test unit tests in web/test/unit/.")
    parser.add_argument("--performance", action="store_true", help="Run WebGL performance benchmark (requires --confirm-perf).")
    parser.add_argument("--confirm-perf", action="store_true", help="Explicit confirmation to launch live GPU performance benchmark.")
    parser.add_argument("--all", action="store_true", help="Run validation + health + unit (excludes performance).")
    parser.add_argument("--commit", type=str, default=None, help="Git commit hash/ref to test in an isolated worktree.")
    parser.add_argument("--build", action="store_true", help="Build web/dist before running suites (auto-enabled for --performance).")
    # Performance pass-through options
    parser.add_argument("--modes", type=str, default="low,mid,high", help="Comma-separated graphics modes (low,mid,high).")
    parser.add_argument("--profile", type=str, default="desktop", choices=("desktop", "mobile", "tablet", "both", "all"))
    parser.add_argument("--gpu", type=str, default="integrated", choices=("integrated", "discrete", "both"))
    parser.add_argument("--headless", action="store_true", help="Run Chromium in headless mode (default: visible window).")
    parser.add_argument("--channel", type=str, default="chrome", choices=("chrome", "chromium"))
    parser.add_argument("--sample-seconds", type=float, default=3.0, help="Seconds sampled per camera preset (default: 3.0).")
    parser.add_argument("--warmup-seconds", type=float, default=1.0, help="Warmup seconds before sampling each preset (default: 1.0).")
    parser.add_argument("--warmup-frames", type=int, default=None, help="Optional fixed warmup frame count override.")
    parser.add_argument("--sample-frames", type=int, default=None, help="Optional fixed sample frame count override.")
    args = parser.parse_args()

    want_validation = args.validation or args.equilibrium or args.all
    want_health = args.health or args.all
    want_unit = args.unit or args.all
    want_perf = args.performance

    if not (want_validation or want_health or want_unit or want_perf):
        parser.error("Select at least one suite (--validation, --equilibrium, --health, --unit, --performance, or --all).")

    if want_perf and not args.confirm_perf:
        print(
            "Performance tests require explicit confirmation (--confirm-perf) after closing background apps.",
            file=sys.stderr,
        )
        sys.exit(2)

    need_build = args.build or want_perf
    need_nm = need_build or want_perf
    overall_rc = 0

    with prepared_web_env(
        repo_root=REPO_ROOT,
        commit=args.commit,
        need_node_modules=need_nm,
        need_build=need_build,
    ) as env_ctx:
        log_dir = LOGS_ROOT / str(env_ctx["log_dir_name"])
        log_dir.mkdir(parents=True, exist_ok=True)
        summary_path = log_dir / "summary.json"
        summary = _load_summary(summary_path, env_ctx)
        target_web = Path(env_ctx["web_dir"])

        if want_validation:
            val_out = log_dir / "validation"
            checks_run = ["configs", "schemas"]
            cmd = [
                sys.executable,
                str(TEST_DIR / "validation" / "run.py"),
                "--web-dir",
                str(target_web),
                "--out",
                str(val_out),
            ]
            if args.equilibrium:
                cmd.append("--equilibrium")
                checks_run.append("equilibrium")
            rc = _run_cmd(cmd, cwd=REPO_ROOT)
            artifacts = ["validation/validation.json"]
            if args.equilibrium and (val_out / "equilibrium_lifts.csv").exists():
                artifacts.append("validation/equilibrium_lifts.csv")
            entry: dict[str, Any] = {
                "ok": rc == 0,
                "checks": checks_run,
                "artifacts": artifacts,
            }
            if rc != 0:
                entry["exit_code"] = rc
                overall_rc = rc
            summary["suites"]["validation"] = entry

        if want_health:
            health_out = log_dir / "health"
            cmd = [
                sys.executable,
                str(TEST_DIR / "health" / "run.py"),
                "--web-dir",
                str(target_web),
                "--out",
                str(health_out),
            ]
            rc = _run_cmd(cmd, cwd=REPO_ROOT)
            entry = {
                "ok": rc == 0,
                "artifacts": ["health/health.json", "health/files.csv"],
            }
            if rc != 0:
                entry["exit_code"] = rc
                if overall_rc == 0:
                    overall_rc = rc
            summary["suites"]["health"] = entry

        if want_unit:
            unit_dir = TEST_DIR / "unit"
            test_files = sorted(str(p) for p in unit_dir.glob("*.test.mjs"))
            if not test_files:
                print("[unit] 0 test files found (placeholder directory); skipped.")
            else:
                rc = _run_cmd(["node", "--test", *test_files], cwd=target_web)
                entry = {
                    "ok": rc == 0,
                    "test_files": len(test_files),
                }
                if rc != 0:
                    entry["exit_code"] = rc
                    if overall_rc == 0:
                        overall_rc = rc
                summary["suites"]["unit"] = entry

        if want_perf:
            perf_out = log_dir / "performance"
            gpus = ["integrated", "discrete"] if args.gpu == "both" else [args.gpu]
            cmd = [
                "node",
                str(TEST_DIR / "performance" / "run.mjs"),
                "--web-dir",
                str(target_web),
                "--out",
                str(perf_out),
                "--modes",
                args.modes,
                "--profile",
                args.profile,
                "--gpu",
                args.gpu,
                "--channel",
                args.channel,
                "--sample-seconds",
                str(args.sample_seconds),
                "--warmup-seconds",
                str(args.warmup_seconds),
                "--commit",
                str(env_ctx["commit_short"]),
            ]
            if args.warmup_frames is not None:
                cmd.extend(["--warmup-frames", str(args.warmup_frames)])
            if args.sample_frames is not None:
                cmd.extend(["--sample-frames", str(args.sample_frames)])
            if args.headless:
                cmd.append("--headless")
            rc = _run_cmd(cmd, cwd=WEB_DIR)
            for gpu_key in gpus:
                json_rel = f"performance/{gpu_key}.json"
                csv_rel = f"performance/{gpu_key}.csv"
                art_path = log_dir / json_rel
                gpu_meta: dict[str, Any] = {"tag": gpu_key}
                if art_path.exists():
                    try:
                        raw_gpu = json.loads(art_path.read_text(encoding="utf-8")).get("gpu") or {}
                        gpu_meta = {
                            "tag": raw_gpu.get("tag", gpu_key),
                            "glRenderer": raw_gpu.get("glRenderer"),
                            "verified": bool(raw_gpu.get("verified")),
                        }
                    except json.JSONDecodeError:
                        pass
                entry = {
                    "ok": rc == 0,
                    "gpu": gpu_meta,
                    "modes": [m.strip() for m in args.modes.split(",") if m.strip()],
                    "profile": args.profile,
                    "sampleSeconds": args.sample_seconds,
                    "artifacts": [json_rel, csv_rel],
                }
                if rc != 0:
                    entry["exit_code"] = rc
                summary["suites"][f"performance_{gpu_key}"] = entry
            if rc != 0 and overall_rc == 0:
                overall_rc = rc

        summary["updated_at"] = _utc_now_sec()
        if env_ctx.get("dirty"):
            summary["dirty"] = True
        summary_path.write_text(json.dumps(summary, indent=2) + "\n", encoding="utf-8")
        print(f"[logs] {log_dir}")

    sys.exit(overall_rc)


if __name__ == "__main__":
    main()
