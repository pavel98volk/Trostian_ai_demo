#!/usr/bin/env python3
"""Validation suite runner: JSON schemas, cross-file config refs, and optional equilibrium analysis.

Prints `success` to stdout and exits 0 when all selected checks pass.
Prints detailed diagnostics and exits 1 if any check fails.
Writes validation.json (and equilibrium_lifts.csv when --equilibrium is passed) into --out.
"""

from __future__ import annotations

import argparse
import csv
import json
import math
from pathlib import Path
import subprocess
import sys
from typing import Any


VALIDATION_DIR = Path(__file__).resolve().parent
WEB_DIR = VALIDATION_DIR.parents[1]
REPO_ROOT = WEB_DIR.parent
EXTRA_SCHEMAS = ["sim_meta.json", "landmarks.json", "lifts_sim.json"]
EQ_CSV_COLS = [
    "kind",
    "lift_id",
    "name",
    "throughput_per_min",
    "capacity_per_min",
    "utilization_pct",
    "avg_riding",
    "avg_queue",
    "wait_s",
    "on_slope",
]


def _resolve_python_with_numpy() -> str:
    venv_py = REPO_ROOT / ".venv" / "bin" / "python"
    if venv_py.exists():
        return str(venv_py)
    return sys.executable


def _run_step(cmd: list[str], cwd: Path) -> tuple[bool, str]:
    proc = subprocess.run(cmd, cwd=cwd, text=True, capture_output=True)
    combined = "\n".join(part for part in (proc.stdout.strip(), proc.stderr.strip()) if part)
    return proc.returncode == 0, combined


def _check_equilibrium_payload(payload: dict[str, Any]) -> list[str]:
    errs: list[str] = []
    lifts = payload.get("lifts") or []
    if not lifts:
        errs.append("equilibrium: no lifts returned")
        return errs
    for lift in lifts:
        lid = lift.get("lift_id")
        if lift.get("active", True):
            cap = lift.get("capacity_per_min")
            util = lift.get("utilization_pct")
            if not isinstance(cap, (int, float)) or not math.isfinite(cap) or cap <= 0:
                errs.append(f"equilibrium lift {lid}: invalid capacity {cap!r}")
            if not isinstance(util, (int, float)) or not math.isfinite(util) or util < 0:
                errs.append(f"equilibrium lift {lid}: invalid utilization {util!r}")
    return errs


def _error_lines(raw: str) -> list[str]:
    return [line.strip() for line in raw.splitlines() if line.strip()]


def _write_equilibrium_csv(out_path: Path, eq_data: dict[str, Any]) -> None:
    with out_path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.DictWriter(f, fieldnames=EQ_CSV_COLS, extrasaction="ignore")
        writer.writeheader()
        for lift in eq_data.get("lifts") or []:
            row = {"kind": "main", **lift}
            writer.writerow({k: row.get(k, "") for k in EQ_CSV_COLS})
        for lift in eq_data.get("isolated") or []:
            row = {"kind": "isolated", **lift}
            writer.writerow({k: row.get(k, "") for k in EQ_CSV_COLS})


def main() -> None:
    parser = argparse.ArgumentParser(description="Run web simulator validation checks.")
    parser.add_argument("--web-dir", type=Path, default=WEB_DIR, help="Target web/ directory (default: repo web/).")
    parser.add_argument("--out", type=Path, default=None, help="Directory to write validation.json (and equilibrium_lifts.csv).")
    parser.add_argument("--equilibrium", action="store_true", help="Also run analyze_equilibrium.py sanity checks.")
    parser.add_argument("--mobile", action="store_true", help="Use mobile population for equilibrium analysis.")
    parser.add_argument("--center-both", action="store_true", help="Model both Center lifts active in equilibrium analysis.")
    args = parser.parse_args()

    target_web = args.web_dir.resolve()
    checks: dict[str, dict[str, Any]] = {}
    failures: list[str] = []

    # 1. houses/info_bubbles schema + cross-file reference validation
    ok_cfg, out_cfg = _run_step(
        ["node", str(VALIDATION_DIR / "validate-configs.mjs"), "--web-dir", str(target_web)],
        cwd=REPO_ROOT,
    )
    if ok_cfg:
        summary_line = out_cfg.replace("[validate-configs] OK: ", "").rstrip(".")
        checks["configs"] = {"ok": True, "summary": summary_line}
    else:
        checks["configs"] = {"ok": False, "errors": _error_lines(out_cfg)}
        failures.append(f"[configs]\n{out_cfg}")

    # 2. Additional asset schemas (sim_meta, landmarks, lifts_sim)
    ok_extra, out_extra = _run_step(
        ["node", str(VALIDATION_DIR / "validate-extra-schemas.mjs"), "--web-dir", str(target_web)],
        cwd=REPO_ROOT,
    )
    if ok_extra:
        checks["schemas"] = {"ok": True, "checked": EXTRA_SCHEMAS}
    else:
        checks["schemas"] = {"ok": False, "errors": _error_lines(out_extra)}
        failures.append(f"[schemas]\n{out_extra}")

    report: dict[str, Any] = {
        "ok": len(failures) == 0,
        "checks": checks,
    }

    eq_data: dict[str, Any] | None = None
    # 3. Optional closed-network equilibrium analysis (omitted completely when not run)
    if args.equilibrium:
        py = _resolve_python_with_numpy()
        cmd = [
            py,
            str(VALIDATION_DIR / "analyze_equilibrium.py"),
            "--assets-dir",
            str(target_web / "public" / "assets"),
            "--json",
        ]
        if args.mobile:
            cmd.append("--mobile")
        if args.center_both:
            cmd.append("--center-both")
        ok_eq, out_eq = _run_step(cmd, cwd=REPO_ROOT)
        eq_errs: list[str] = []
        if ok_eq:
            try:
                eq_data = json.loads(out_eq)
                eq_errs = _check_equilibrium_payload(eq_data)
                if eq_errs:
                    ok_eq = False
            except json.JSONDecodeError as exc:
                ok_eq = False
                eq_errs = [f"Invalid JSON from analyze_equilibrium.py: {exc}"]
        else:
            eq_errs = _error_lines(out_eq)

        if ok_eq:
            checks["equilibrium"] = {"ok": True}
        else:
            checks["equilibrium"] = {"ok": False, "errors": eq_errs}
            failures.append("[equilibrium]\n" + "\n".join(eq_errs))

        if eq_data is not None:
            report["equilibrium"] = {
                "config": eq_data.get("config"),
                "sectors": eq_data.get("sectors"),
            }
        report["ok"] = len(failures) == 0

    if args.out is not None:
        args.out.mkdir(parents=True, exist_ok=True)
        (args.out / "validation.json").write_text(json.dumps(report, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        if eq_data is not None:
            _write_equilibrium_csv(args.out / "equilibrium_lifts.csv", eq_data)

    if failures:
        print("validation failed:\n" + "\n\n".join(failures))
        sys.exit(1)

    print("success")


if __name__ == "__main__":
    main()
