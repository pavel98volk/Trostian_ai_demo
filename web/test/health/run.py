#!/usr/bin/env python3
"""Hybrid codebase health metrics: compact health.json KPIs + full files.csv inventory."""

from __future__ import annotations

import argparse
from collections import defaultdict
import csv
import json
from pathlib import Path
from typing import Any


CODE_SECTIONS = {"src", "scripts", "sim_builder", "test"}
CODE_EXTENSIONS = {".js", ".mjs", ".cjs", ".ts", ".css", ".html", ".py", ".sh"}
SKIP_DIRS = {"node_modules", "__pycache__", ".worktree", "logs"}
SECTION_ORDER = ("src", "scripts", "sim_builder", "test", "public/assets", "assets_src", "schemas", "other")


def _kb(n_bytes: int) -> float:
    return round(n_bytes / 1024.0, 1)


def _count_loc(path: Path) -> int:
    with path.open("rb") as f:
        return sum(1 for _ in f)


def _classify_section(rel_path: Path) -> str:
    parts = rel_path.parts
    if not parts:
        return "other"
    first = parts[0]
    if first == "src":
        return "src"
    if first == "public" and len(parts) > 1 and parts[1] == "assets":
        return "public/assets"
    if first == "assets_src":
        return "assets_src"
    if first == "scripts":
        return "scripts"
    if first == "schemas":
        return "schemas"
    if first == "sim_builder":
        return "sim_builder"
    if first == "test":
        return "test"
    if first == "dist":
        return "dist"
    return "other"


def _scan_web_files(web_dir: Path) -> list[dict[str, Any]]:
    records: list[dict[str, Any]] = []
    for path in sorted(web_dir.rglob("*")):
        if not path.is_file():
            continue
        rel = path.relative_to(web_dir)
        if any(part in SKIP_DIRS for part in rel.parts):
            continue
        if len(rel.parts) >= 2 and rel.parts[0] == "test" and rel.parts[1] in {"logs", ".worktree"}:
            continue
        try:
            size = path.stat().st_size
        except OSError:
            continue
        section = _classify_section(rel)
        loc: int | None = None
        if section in CODE_SECTIONS and path.suffix.lower() in CODE_EXTENSIONS:
            try:
                loc = _count_loc(path)
            except OSError:
                loc = None
        records.append({
            "path": rel.as_posix(),
            "section": section,
            "ext": path.suffix.lower() or "<none>",
            "bytes": size,
            "kb": _kb(size),
            "loc": loc,
        })
    return records


def _format_compact_health_json(report: dict[str, Any]) -> str:
    """Format health.json with clean top-level indentation and 1-line compact keyed records."""
    lines = ["{"]
    lines.append(f'  "totals": {json.dumps(report["totals"])},')
    lines.append('  "sections": {')
    secs = list(report["sections"].items())
    for i, (k, v) in enumerate(secs):
        comma = "," if i < len(secs) - 1 else ""
        lines.append(f'    {json.dumps(k)}: {json.dumps(v)}{comma}')
    lines.append("  },")

    has_dist = "dist" in report
    for list_idx, key in enumerate(("largest_src_by_loc", "largest_assets_by_kb")):
        items = report[key]
        lines.append(f'  "{key}": [')
        for i, item in enumerate(items):
            comma = "," if i < len(items) - 1 else ""
            lines.append(f"    {json.dumps(item)}{comma}")
        trailing = "," if (has_dist or list_idx == 0) else ""
        lines.append(f"  ]{trailing}")

    if has_dist:
        d = report["dist"]
        lines.append('  "dist": {')
        lines.append(f'    "files": {d["files"]},')
        lines.append(f'    "total_kb": {d["total_kb"]},')
        lines.append(f'    "by_ext_kb": {json.dumps(d["by_ext_kb"])},')
        lines.append('    "largest_files": [')
        for i, item in enumerate(d["largest_files"]):
            comma = "," if i < len(d["largest_files"]) - 1 else ""
            lines.append(f"      {json.dumps(item)}{comma}")
        lines.append("    ]")
        lines.append("  }")

    lines.append("}")
    return "\n".join(lines) + "\n"


def _write_files_csv(out_path: Path, records: list[dict[str, Any]]) -> None:
    sec_rank = {sec: i for i, sec in enumerate((*SECTION_ORDER, "dist"))}
    ordered = sorted(records, key=lambda r: (sec_rank.get(r["section"], 99), -r["bytes"], r["path"]))
    with out_path.open("w", encoding="utf-8", newline="") as f:
        writer = csv.writer(f)
        writer.writerow(["path", "section", "kb", "loc"])
        for r in ordered:
            writer.writerow([r["path"], r["section"], r["kb"], "" if r["loc"] is None else r["loc"]])


def collect_health_report(
    web_dir: Path,
    top_src: int = 5,
    top_assets: int = 5,
    top_dist: int = 5,
) -> tuple[dict[str, Any], list[dict[str, Any]]]:
    records = _scan_web_files(web_dir)
    non_dist = [r for r in records if r["section"] != "dist"]
    dist_items = [r for r in records if r["section"] == "dist"]

    buckets: dict[str, list[dict[str, Any]]] = defaultdict(list)
    for r in non_dist:
        buckets[r["section"]].append(r)

    sections: dict[str, dict[str, Any]] = {}
    for sec in SECTION_ORDER:
        items = buckets.get(sec, [])
        if not items:
            continue
        entry: dict[str, Any] = {
            "files": len(items),
            "kb": _kb(sum(r["bytes"] for r in items)),
        }
        if sec in CODE_SECTIONS:
            entry["loc"] = sum(r["loc"] for r in items if isinstance(r["loc"], int))
        sections[sec] = entry

    src_code = [r for r in buckets.get("src", []) if isinstance(r["loc"], int)]
    assets = buckets.get("public/assets", []) + buckets.get("assets_src", [])

    report: dict[str, Any] = {
        "totals": {
            "files": len(non_dist),
            "kb": _kb(sum(r["bytes"] for r in non_dist)),
            "src_files": sections.get("src", {}).get("files", 0),
            "src_loc": sections.get("src", {}).get("loc", 0),
        },
        "sections": sections,
        "largest_src_by_loc": [
            {"path": r["path"], "loc": r["loc"], "kb": r["kb"]}
            for r in sorted(src_code, key=lambda r: r["loc"], reverse=True)[:top_src]
        ],
        "largest_assets_by_kb": [
            {"path": r["path"], "kb": r["kb"]}
            for r in sorted(assets, key=lambda r: r["bytes"], reverse=True)[:top_assets]
        ],
    }

    if dist_items:
        by_ext: dict[str, int] = defaultdict(int)
        for r in dist_items:
            by_ext[r["ext"]] += r["bytes"]
        sorted_ext_kb = {k: _kb(v) for k, v in sorted(by_ext.items(), key=lambda kv: kv[1], reverse=True)}
        report["dist"] = {
            "files": len(dist_items),
            "total_kb": _kb(sum(r["bytes"] for r in dist_items)),
            "by_ext_kb": sorted_ext_kb,
            "largest_files": [
                {"path": r["path"], "kb": r["kb"]}
                for r in sorted(dist_items, key=lambda r: r["bytes"], reverse=True)[:top_dist]
            ],
        }

    return report, records


def main() -> None:
    default_web = Path(__file__).resolve().parents[2]
    parser = argparse.ArgumentParser(description="Collect hybrid health.json + files.csv codebase metrics.")
    parser.add_argument("--web-dir", type=Path, default=default_web, help="Target web/ directory.")
    parser.add_argument("--out", type=Path, default=None, help="Directory to write health.json and files.csv.")
    args = parser.parse_args()

    report, records = collect_health_report(args.web_dir.resolve())
    if args.out is not None:
        args.out.mkdir(parents=True, exist_ok=True)
        (args.out / "health.json").write_text(_format_compact_health_json(report), encoding="utf-8")
        _write_files_csv(args.out / "files.csv", records)

    t = report["totals"]
    dist_part = ""
    if "dist" in report:
        dist_part = f" | dist={report['dist']['total_kb'] / 1024.0:.2f} MB"
    print(f"[health] files={t['files']} (src={t['src_files']}, {t['src_loc']} LOC){dist_part}")


if __name__ == "__main__":
    main()
