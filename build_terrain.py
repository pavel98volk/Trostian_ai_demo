#!/usr/bin/env python3
"""Top-level orchestrator: runs terrain_builder and stages finalized outputs into web/."""

from __future__ import annotations

import argparse
from pathlib import Path
import shutil
import subprocess
import sys

import yaml

REPO_ROOT = Path(__file__).resolve().parent


def stage_outputs(cfg: dict, out_dir: Path, assets_src_dir: Path, public_assets_dir: Path) -> None:
    """Copy finalized terrain_builder outputs into web/ without touching manual edits or mymaps."""
    src_trees = out_dir / "trees"
    dst_trees = assets_src_dir / "trees"
    if src_trees.is_dir():
        dst_trees.mkdir(parents=True, exist_ok=True)
        for name in ("base_trees_u16.bin", "extra_trees_u16.bin", "trees_layers_meta.json"):
            src = src_trees / name
            if src.exists():
                shutil.copy2(src, dst_trees / name)
                print(f"[STAGE] {src} -> {dst_trees / name}")

    public_assets_dir.mkdir(parents=True, exist_ok=True)
    for name in ("horizon_lo.bin", "horizon_lo_idx.bin", "terrain_summer_1_5m.jpg"):
        src = out_dir / name
        if src.exists():
            shutil.copy2(src, public_assets_dir / name)
            print(f"[STAGE] {src} -> {public_assets_dir / name}")


def rebuild_web_sim() -> None:
    """Run Trostian-specific web/sim_builder scripts and re-chunk trees."""
    sim_dir = REPO_ROOT / "web" / "sim_builder"
    subprocess.run([sys.executable, str(sim_dir / "prepare_web_sim.py")], cwd=REPO_ROOT, check=True)
    subprocess.run([sys.executable, str(sim_dir / "generate_tree_layers.py")], cwd=REPO_ROOT, check=True)
    subprocess.run(["npm", "run", "chunk-trees"], cwd=REPO_ROOT / "web", check=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Rebuild terrain via terrain_builder and stage results for web/.")
    parser.add_argument("--config", type=Path, default=REPO_ROOT / "config.yaml", help="Top-level location config YAML.")
    parser.add_argument(
        "--stages",
        type=str,
        default=None,
        help="Comma-separated terrain_builder stages (heightmaps,horizon,summer,trees).",
    )
    parser.add_argument("--refresh-osm", action="store_true", help="Re-query Overpass API even if cached.")
    parser.add_argument("--keep-interim", action="store_true", help="Keep terrain_builder temporary build dir.")
    parser.add_argument("--stage-only", action="store_true", help="Skip terrain_builder and only stage existing outputs.")
    parser.add_argument(
        "--rebuild-sim",
        action="store_true",
        help="After staging, run web/sim_builder/ scripts and `npm run chunk-trees`.",
    )
    args = parser.parse_args()

    cfg_path = args.config.resolve()
    cfg = yaml.safe_load(cfg_path.read_text(encoding="utf-8"))
    handoff = cfg.get("handoff", {})
    data_dir = (REPO_ROOT / handoff.get("terrain_builder_data_dir", "terrain_builder/data")).resolve()
    assets_src_dir = (REPO_ROOT / handoff.get("web_assets_src_dir", "web/assets_src")).resolve()
    public_assets_dir = (REPO_ROOT / handoff.get("web_public_assets_dir", "web/public/assets")).resolve()
    out_dir = data_dir / "output"

    if not args.stage_only:
        cmd = [
            sys.executable,
            str(REPO_ROOT / "terrain_builder" / "build.py"),
            "--config",
            str(cfg_path),
            "--data-dir",
            str(data_dir),
            "--out-dir",
            str(out_dir),
        ]
        if args.stages:
            cmd.extend(["--stages", args.stages])
        if args.refresh_osm:
            cmd.append("--refresh-osm")
        if args.keep_interim:
            cmd.append("--keep-interim")
        subprocess.run(cmd, cwd=REPO_ROOT, check=True)

    stage_outputs(cfg, out_dir, assets_src_dir, public_assets_dir)

    if args.rebuild_sim:
        rebuild_web_sim()


if __name__ == "__main__":
    main()
