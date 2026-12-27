#!/usr/bin/env python3
"""Compare 2 or more web/test/logs/<run_id>/ directories and print concise, high-signal deltas.

Reads hybrid JSON + CSV suite subfolders (`validation/`, `health/`, `performance/`) and prints
only meaningful changes (KPI deltas, changed files above threshold, and perf regressions with
the responsible CPU subsystem).
"""

from __future__ import annotations

import argparse
import csv
import json
from pathlib import Path
from typing import Any

TEST_DIR = Path(__file__).resolve().parent
LOGS_ROOT = TEST_DIR / "logs"
SUBSYSTEM_COLS = (
    "skiers_med",
    "renderCpu_med",
    "lifts_med",
    "cullForest_med",
    "dogTrails_med",
    "mapOverlay_med",
    "shadowUpd_med",
)


def _resolve_run_dir(arg: str) -> Path:
    p = Path(arg)
    if p.is_dir():
        return p.resolve()
    cand = LOGS_ROOT / arg
    if cand.is_dir():
        return cand.resolve()
    raise FileNotFoundError(f"Log directory not found: {arg} (also checked {cand})")


def _read_json(path: Path) -> dict[str, Any] | None:
    if not path.is_file():
        return None
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except json.JSONDecodeError:
        return None


def _read_csv_map(path: Path, key_fn) -> dict[Any, dict[str, str]] | None:
    if not path.is_file():
        return None
    out: dict[Any, dict[str, str]] = {}
    with path.open("r", encoding="utf-8", newline="") as f:
        for row in csv.DictReader(f):
            out[key_fn(row)] = row
    return out


def _num(val: Any) -> float | None:
    if val is None or val == "":
        return None
    try:
        return float(val)
    except (TypeError, ValueError):
        return None


def _fmt_delta(a: float | None, b: float | None, unit: str = "", digits: int = 1) -> str:
    if a is None or b is None:
        return f"{a} -> {b}"
    d = b - a
    sign = "+" if d > 0 else ""
    pct = f" ({sign}{(d / a) * 100.0:.1f}%)" if a != 0 else ""
    return f"{a:.{digits}f} -> {b:.{digits}f}{unit} [{sign}{d:.{digits}f}{unit}{pct}]"


def _compare_validation(base_dir: Path, tgt_dir: Path) -> dict[str, Any]:
    bv = _read_json(base_dir / "validation" / "validation.json")
    tv = _read_json(tgt_dir / "validation" / "validation.json")
    if not bv or not tv:
        return {"available": False}

    changes: list[str] = []
    if bv.get("ok") != tv.get("ok"):
        changes.append(f"ok: {bv.get('ok')} -> {tv.get('ok')}")
    b_cfg = (bv.get("checks") or {}).get("configs", {}).get("summary")
    t_cfg = (tv.get("checks") or {}).get("configs", {}).get("summary")
    if b_cfg and t_cfg and b_cfg != t_cfg:
        changes.append(f"configs: {b_cfg} -> {t_cfg}")

    b_sec = (bv.get("equilibrium") or {}).get("sectors")
    t_sec = (tv.get("equilibrium") or {}).get("sectors")
    if b_sec and t_sec:
        for k in ("center_pct", "north_pct", "west_pct", "main_on_slopes", "main_on_lifts", "main_in_queues"):
            a, b = _num(b_sec.get(k)), _num(t_sec.get(k))
            if a is not None and b is not None and abs(b - a) >= 0.5:
                changes.append(f"eq.{k}: {_fmt_delta(a, b, '', 1)}")

    return {"available": True, "ok_base": bv.get("ok"), "ok_target": tv.get("ok"), "changes": changes}


def _compare_health(base_dir: Path, tgt_dir: Path, size_thresh_kb: float) -> dict[str, Any]:
    bh = _read_json(base_dir / "health" / "health.json")
    th = _read_json(tgt_dir / "health" / "health.json")
    if not bh or not th:
        return {"available": False}

    bt, tt = bh.get("totals", {}), th.get("totals", {})
    kpis: list[str] = []
    for k, label, digits in (
        ("src_files", "src_files", 0),
        ("src_loc", "src_loc", 0),
        ("files", "total_files", 0),
    ):
        a, b = _num(bt.get(k)), _num(tt.get(k))
        if a is not None and b is not None and a != b:
            kpis.append(f"{label}: {_fmt_delta(a, b, '', digits)}")

    bd = (bh.get("dist") or {}).get("total_kb")
    td = (th.get("dist") or {}).get("total_kb")
    if bd is not None and td is not None and abs(td - bd) >= 0.5:
        kpis.append(f"dist_kb: {_fmt_delta(bd, td, ' KB', 1)}")

    b_files = _read_csv_map(base_dir / "health" / "files.csv", lambda r: r["path"])
    t_files = _read_csv_map(tgt_dir / "health" / "files.csv", lambda r: r["path"])
    file_changes: list[dict[str, Any]] = []
    if b_files is not None and t_files is not None:
        for path_key in sorted(set(b_files) | set(t_files)):
            br, tr = b_files.get(path_key), t_files.get(path_key)
            if br is None and tr is not None:
                kb = _num(tr.get("kb")) or 0.0
                if kb >= size_thresh_kb or (tr.get("loc") and int(tr["loc"]) > 0):
                    file_changes.append({"path": path_key, "kind": "added", "kb": kb, "loc": tr.get("loc") or None})
            elif tr is None and br is not None:
                kb = _num(br.get("kb")) or 0.0
                if kb >= size_thresh_kb or (br.get("loc") and int(br["loc"]) > 0):
                    file_changes.append({"path": path_key, "kind": "removed", "kb": kb, "loc": br.get("loc") or None})
            elif br is not None and tr is not None:
                # Skip hashed dist bundle renames unless comparing totals; still show large KB diffs
                a_kb, b_kb = _num(br.get("kb")) or 0.0, _num(tr.get("kb")) or 0.0
                a_loc, b_loc = _num(br.get("loc")), _num(tr.get("loc"))
                dkb = b_kb - a_kb
                dloc = (b_loc - a_loc) if (a_loc is not None and b_loc is not None) else None
                if abs(dkb) >= size_thresh_kb or (dloc is not None and abs(dloc) >= 10):
                    file_changes.append({
                        "path": path_key,
                        "kind": "changed",
                        "delta_kb": round(dkb, 1),
                        "delta_loc": int(dloc) if dloc is not None else None,
                    })

    file_changes.sort(key=lambda x: abs(x.get("delta_kb", x.get("kb", 0))), reverse=True)
    return {"available": True, "kpis": kpis, "file_changes": file_changes[:12], "total_file_changes": len(file_changes)}


def _compare_perf(base_dir: Path, tgt_dir: Path, gpu_key: str, threshold_pct: float) -> dict[str, Any]:
    bp_csv = _read_csv_map(base_dir / "performance" / f"{gpu_key}.csv", lambda r: (r["profile"], r["mode"], r["preset"]))
    tp_csv = _read_csv_map(tgt_dir / "performance" / f"{gpu_key}.csv", lambda r: (r["profile"], r["mode"], r["preset"]))
    if not bp_csv or not tp_csv:
        return {"available": False, "gpu": gpu_key}

    bp_meta = _read_json(base_dir / "performance" / f"{gpu_key}.json") or {}
    tp_meta = _read_json(tgt_dir / "performance" / f"{gpu_key}.json") or {}
    warnings: list[str] = []
    bg = (bp_meta.get("gpu") or {}).get("glRenderer")
    tg = (tp_meta.get("gpu") or {}).get("glRenderer")
    if bg and tg and bg != tg:
        warnings.append(f"glRenderer changed: '{bg}' -> '{tg}'")

    deltas: list[dict[str, Any]] = []
    for key in sorted(set(bp_csv) & set(tp_csv)):
        br, tr = bp_csv[key], tp_csv[key]
        profile, mode, preset = key
        b_gpu, t_gpu = _num(br.get("gpuMs_med")), _num(tr.get("gpuMs_med"))
        b_cpu, t_cpu = _num(br.get("totalCpu_med")), _num(tr.get("totalCpu_med"))
        b_calls, t_calls = _num(br.get("calls")), _num(tr.get("calls"))
        b_tris, t_tris = _num(br.get("tris")), _num(tr.get("tris"))

        gpu_pct = ((t_gpu - b_gpu) / b_gpu * 100.0) if (b_gpu and t_gpu is not None and b_gpu > 0) else 0.0
        cpu_pct = ((t_cpu - b_cpu) / b_cpu * 100.0) if (b_cpu and t_cpu is not None and b_cpu > 0) else 0.0
        calls_d = int(t_calls - b_calls) if (b_calls is not None and t_calls is not None) else 0
        tris_d = int(t_tris - b_tris) if (b_tris is not None and t_tris is not None) else 0

        if abs(gpu_pct) >= threshold_pct or abs(cpu_pct) >= threshold_pct or abs(calls_d) >= 5 or abs(tris_d) >= 10000:
            sub_deltas: list[str] = []
            if abs(cpu_pct) >= threshold_pct:
                for col in SUBSYSTEM_COLS:
                    a, b = _num(br.get(col)), _num(tr.get(col))
                    if a is not None and b is not None and abs(b - a) >= 0.2:
                        sub_deltas.append(f"{col[:-4]}:{b - a:+.2f}ms")
            deltas.append({
                "key": f"{profile}/{mode}/{preset}",
                "gpu_ms": [b_gpu, t_gpu],
                "gpu_pct": round(gpu_pct, 1),
                "cpu_ms": [b_cpu, t_cpu],
                "cpu_pct": round(cpu_pct, 1),
                "calls_delta": calls_d,
                "tris_delta": tris_d,
                "subsystems": sub_deltas,
            })

    return {"available": True, "gpu": gpu_key, "warnings": warnings, "deltas": deltas}


def _print_pair(base_name: str, tgt_name: str, res: dict[str, Any]) -> None:
    print(f"=== {base_name} -> {tgt_name} ===")
    v = res["validation"]
    if v["available"]:
        if v["changes"]:
            print("  [validation] " + "; ".join(v["changes"]))
        else:
            print("  [validation] unchanged (ok)")

    h = res["health"]
    if h["available"]:
        print("  [health] " + ("; ".join(h["kpis"]) if h["kpis"] else "totals unchanged"))
        for fc in h["file_changes"]:
            if fc["kind"] == "changed":
                parts = []
                if abs(fc["delta_kb"]) >= 0.1:
                    parts.append(f"{fc['delta_kb']:+.1f} KB")
                if fc["delta_loc"] is not None and fc["delta_loc"] != 0:
                    parts.append(f"{fc['delta_loc']:+d} LOC")
                print(f"    ~ {fc['path']}: {', '.join(parts)}")
            else:
                loc_s = f", {fc['loc']} LOC" if fc.get("loc") else ""
                sign = "+" if fc["kind"] == "added" else "-"
                print(f"    {sign} {fc['path']}: {fc['kb']:.1f} KB{loc_s}")
        extra = h["total_file_changes"] - len(h["file_changes"])
        if extra > 0:
            print(f"    ... +{extra} more changed files in health/files.csv")

    p = res["performance"]
    if p["available"]:
        for w in p["warnings"]:
            print(f"  [perf:{p['gpu']}] WARNING: {w}")
        if not p["deltas"]:
            print(f"  [perf:{p['gpu']}] no deltas above threshold")
        else:
            print(f"  [perf:{p['gpu']}] {len(p['deltas'])} preset(s) changed:")
            for d in p["deltas"]:
                sub = f" ({', '.join(d['subsystems'])})" if d["subsystems"] else ""
                print(
                    f"    {d['key']}: gpu {d['gpu_ms'][0]}->{d['gpu_ms'][1]}ms ({d['gpu_pct']:+.1f}%), "
                    f"cpu {d['cpu_ms'][0]}->{d['cpu_ms'][1]}ms ({d['cpu_pct']:+.1f}%), "
                    f"calls {d['calls_delta']:+d}, tris {d['tris_delta']:+d}{sub}"
                )


def main() -> None:
    parser = argparse.ArgumentParser(description="Compare 2+ web/test/logs/ run folders and print compact deltas.")
    parser.add_argument("runs", nargs="+", help="2 or more log directory names or paths (first is baseline).")
    parser.add_argument("--gpu", type=str, default="integrated", choices=("integrated", "discrete"))
    parser.add_argument("--perf-threshold-pct", type=float, default=5.0)
    parser.add_argument("--size-threshold-kb", type=float, default=5.0)
    parser.add_argument("--json", action="store_true", help="Emit JSON instead of compact text.")
    args = parser.parse_args()

    if len(args.runs) < 2:
        parser.error("Provide at least 2 run directories to compare (baseline and target).")

    resolved = [_resolve_run_dir(r) for r in args.runs]
    base_dir = resolved[0]
    comparisons = []
    for tgt_dir in resolved[1:]:
        comp = {
            "baseline": base_dir.name,
            "target": tgt_dir.name,
            "validation": _compare_validation(base_dir, tgt_dir),
            "health": _compare_health(base_dir, tgt_dir, args.size_threshold_kb),
            "performance": _compare_perf(base_dir, tgt_dir, args.gpu, args.perf_threshold_pct),
        }
        comparisons.append(comp)

    if args.json:
        print(json.dumps(comparisons if len(comparisons) > 1 else comparisons[0], indent=2))
        return

    for comp in comparisons:
        _print_pair(comp["baseline"], comp["target"], comp)


if __name__ == "__main__":
    main()
