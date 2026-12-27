#!/usr/bin/env python3
"""Unified CLI entrypoint for the location-agnostic terrain_builder pipeline."""

from __future__ import annotations

import argparse
from datetime import datetime, timezone
import json
from pathlib import Path
from typing import Any

import yaml

try:
    from .build_horizon import run_horizon
    from .generate_summer import run_summer
    from .generate_trees import run_trees
    from .get_heightmaps import run_heightmaps
except ImportError:
    from build_horizon import run_horizon  # type: ignore[no-redef]
    from generate_summer import run_summer  # type: ignore[no-redef]
    from generate_trees import run_trees  # type: ignore[no-redef]
    from get_heightmaps import run_heightmaps  # type: ignore[no-redef]


DEFAULT_DATA_DIR = Path(__file__).resolve().parent / "data"
ALL_STAGES = ("heightmaps", "horizon", "summer", "trees")


def run_build(
    cfg_path: Path,
    data_dir: Path = DEFAULT_DATA_DIR,
    out_dir: Path | None = None,
    stages: list[str] | None = None,
    refresh_osm: bool = False,
    keep_interim: bool = False,
) -> dict[str, Any]:
    cfg = yaml.safe_load(cfg_path.read_text(encoding="utf-8"))
    target_out = out_dir or (data_dir / "output")
    target_out.mkdir(parents=True, exist_ok=True)

    if stages is None:
        selected = ["heightmaps"]
        if cfg.get("surroundings", {}).get("enabled", True):
            selected.append("horizon")
        if cfg.get("summer", {}).get("enabled", True):
            selected.append("summer")
        if cfg.get("trees", {}).get("enabled", True):
            selected.append("trees")
    else:
        selected = stages

    produced: dict[str, Any] = {}
    for stage in selected:
        if stage == "heightmaps":
            res = run_heightmaps(
                cfg=cfg,
                cfg_path=cfg_path,
                data_dir=data_dir,
                refresh_osm=refresh_osm,
                keep_interim=keep_interim,
            )
            produced["heightmaps"] = {k: str(v) for k, v in res.items()}
        elif stage == "horizon":
            produced["horizon"] = run_horizon(cfg=cfg, data_dir=data_dir, out_dir=target_out)
        elif stage == "summer":
            produced["summer"] = str(run_summer(cfg=cfg, data_dir=data_dir, out_dir=target_out))
        elif stage == "trees":
            produced["trees"] = run_trees(cfg=cfg, data_dir=data_dir, out_dir=target_out)
        else:
            raise ValueError(f"Unknown stage: {stage!r}. Expected one of {ALL_STAGES}.")

    manifest = {
        "project": cfg.get("project", {}).get("name"),
        "config": str(cfg_path.resolve()),
        "data_dir": str(data_dir.resolve()),
        "out_dir": str(target_out.resolve()),
        "stages": selected,
        "built_at_utc": datetime.now(timezone.utc).isoformat(),
        "outputs": produced,
    }
    manifest_path = target_out / "build_manifest.json"
    manifest_path.write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
    print(f"[TERRAIN-BUILDER] Done. Manifest: {manifest_path}")
    return manifest


def main() -> None:
    parser = argparse.ArgumentParser(description="Location-agnostic terrain & tree builder pipeline.")
    parser.add_argument("--config", type=Path, required=True, help="Path to location YAML config.")
    parser.add_argument("--data-dir", type=Path, default=DEFAULT_DATA_DIR, help="Working data dir (default: terrain_builder/data).")
    parser.add_argument("--out-dir", type=Path, default=None, help="Output directory (default: <data-dir>/output).")
    parser.add_argument(
        "--stages",
        type=str,
        default=None,
        help="Comma-separated stages to run (heightmaps,horizon,summer,trees). Defaults to all enabled in config.",
    )
    parser.add_argument("--refresh-osm", action="store_true", help="Re-query Overpass API even if cached.")
    parser.add_argument("--keep-interim", action="store_true", help="Keep <data-dir>/_tmp_build/ files.")
    args = parser.parse_args()

    stages = [s.strip() for s in args.stages.split(",") if s.strip()] if args.stages else None
    run_build(
        cfg_path=args.config,
        data_dir=args.data_dir,
        out_dir=args.out_dir,
        stages=stages,
        refresh_osm=args.refresh_osm,
        keep_interim=args.keep_interim,
    )


if __name__ == "__main__":
    main()
