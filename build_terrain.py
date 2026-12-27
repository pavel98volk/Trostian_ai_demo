#!/usr/bin/env python3
"""Top-level orchestrator: runs terrain_builder and stages resort configs & outputs into web/."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import shutil
import subprocess
import sys

import yaml

REPO_ROOT = Path(__file__).resolve().parent
CONVERT_LIFTS_EXISTS_RC = 2
DEFAULT_RESORT = "Trostian"

GENERATED_SRC_TREES = (
    "base_trees_u16.bin",
    "extra_trees_u16.bin",
    "trees_layers_meta.json",
)

EMPTY_TREE_EDITS = {
    "version": 2,
    "description": "No manual tree edits configured for this resort.",
    "add_trees": [],
    "add_zones": [],
    "remove_points": [],
    "remove_corridors": [],
    "remove_zones": [],
    "ski_route_overrides": [],
}

GENERATED_PUBLIC_ASSETS = (
    "horizon_lo.bin",
    "horizon_lo_idx.bin",
    "terrain_summer_1_5m.jpg",
    "terrain_hi_u16.bin",
    "terrain_normal_3m.png",
    "terrain_surface_3m.png",
    "terrain_road_3m.png",
    "terrain_stream_sdf.png",
    "terrain_carve_mask.png",
    "terrain_carve_sdf.png",
    "streams.json",
    "landmarks.json",
    "ski_graph.json",
    "sim_meta.json",
    "sim_config.json",
    "trees_sim_u16.bin",
    "trees_chunks.json",
    "trees_chunks_u16.bin",
    "paths__original/routes.json",
    "paths__fused/routes.json",
)


def clean_generated_outputs(data_dir: Path, assets_src_dir: Path, public_assets_dir: Path) -> None:
    """Remove generated data & staged web assets while preserving curated editor files."""
    if data_dir.exists():
        shutil.rmtree(data_dir)
        print(f"[CLEAN] Removed {data_dir}")

    src_trees_dir = assets_src_dir / "trees"
    for name in (*GENERATED_SRC_TREES, "manual_tree_edits.json"):
        target = src_trees_dir / name
        if target.exists():
            target.unlink()
            print(f"[CLEAN] Removed {target}")

    for rel in GENERATED_PUBLIC_ASSETS:
        target = public_assets_dir / rel
        if target.exists():
            target.unlink()
            print(f"[CLEAN] Removed {target}")


def stage_resort_configs(
    resort_dir: Path,
    resort_name: str,
    assets_src_dir: Path,
    public_assets_dir: Path,
) -> None:
    """Stage optional resort-level tree_edits.json and sim.json from config/<resort>/ into web/."""
    dst_trees_dir = assets_src_dir / "trees"
    dst_trees_dir.mkdir(parents=True, exist_ok=True)
    src_edits = resort_dir / "tree_edits.json"
    dst_edits = dst_trees_dir / "manual_tree_edits.json"
    if src_edits.exists():
        shutil.copy2(src_edits, dst_edits)
        print(f"[STAGE] {src_edits} -> {dst_edits}")
    else:
        dst_edits.write_text(json.dumps(EMPTY_TREE_EDITS, indent=2) + "\n", encoding="utf-8")
        print(f"[STAGE] No tree_edits.json in {resort_dir}; wrote empty {dst_edits}")

    public_assets_dir.mkdir(parents=True, exist_ok=True)
    src_sim = resort_dir / "sim.json"
    dst_sim = public_assets_dir / "sim_config.json"
    if src_sim.exists():
        shutil.copy2(src_sim, dst_sim)
        print(f"[STAGE] {src_sim} -> {dst_sim}")
    else:
        default_sim = {
            "version": 1,
            "resort": resort_name,
            "dog": {"enabled": False},
            "medics": {"enabled": False},
        }
        dst_sim.write_text(json.dumps(default_sim, indent=2) + "\n", encoding="utf-8")
        print(f"[STAGE] No sim.json in {resort_dir}; wrote default {dst_sim}")


def stage_outputs(cfg: dict, out_dir: Path, assets_src_dir: Path, public_assets_dir: Path) -> None:
    """Copy finalized terrain_builder outputs into web/ without touching manual edits or mymaps."""
    src_trees = out_dir / "trees"
    dst_trees = assets_src_dir / "trees"
    if src_trees.is_dir():
        dst_trees.mkdir(parents=True, exist_ok=True)
        for name in GENERATED_SRC_TREES:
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


def rebuild_web_sim(cfg_path: Path) -> None:
    """Run the full web/sim_builder pipeline in exact dependency order."""
    sim_dir = REPO_ROOT / "web" / "sim_builder"
    cfg_args = ["--config", str(cfg_path)]
    subprocess.run([sys.executable, str(sim_dir / "prepare_web_sim.py"), *cfg_args], cwd=REPO_ROOT, check=True)
    conv = subprocess.run([sys.executable, str(sim_dir / "convert_lifts.py"), *cfg_args], cwd=REPO_ROOT, check=False)
    if conv.returncode == CONVERT_LIFTS_EXISTS_RC:
        print("[BUILD] Preserving existing lifts_sim.json (convert_lifts.py exited 2).")
    elif conv.returncode != 0:
        raise subprocess.CalledProcessError(conv.returncode, conv.args)
    subprocess.run([sys.executable, str(sim_dir / "fuse_map_paths.py")], cwd=REPO_ROOT, check=True)
    subprocess.run([sys.executable, str(sim_dir / "prepare_web_sim.py"), *cfg_args], cwd=REPO_ROOT, check=True)
    subprocess.run(
        [sys.executable, str(sim_dir / "generate_tree_layers.py"), "--refresh-base"],
        cwd=REPO_ROOT,
        check=True,
    )
    subprocess.run(["npm", "run", "chunk-trees"], cwd=REPO_ROOT / "web", check=True)
    subprocess.run(
        [sys.executable, str(sim_dir / "generate_tree_layers.py"), "--refresh-ski-widths", "--all-routes"],
        cwd=REPO_ROOT,
        check=True,
    )
    subprocess.run([sys.executable, str(sim_dir / "generate_carve_assets.py")], cwd=REPO_ROOT, check=True)


def main() -> None:
    parser = argparse.ArgumentParser(description="Rebuild terrain via terrain_builder and stage results for web/.")
    parser.add_argument(
        "--resort",
        type=str,
        default=DEFAULT_RESORT,
        help=f"Resort folder under config/ (default: {DEFAULT_RESORT}).",
    )
    parser.add_argument(
        "--config",
        type=Path,
        default=None,
        help="Explicit terrain YAML config path (overrides config/<resort>/terrain.yaml).",
    )
    parser.add_argument(
        "--stages",
        type=str,
        default=None,
        help="Comma-separated terrain_builder stages (heightmaps,horizon,summer,trees).",
    )
    parser.add_argument("--clean", action="store_true", help="Remove generated data & web assets first (preserves curated editor files).")
    parser.add_argument("--refresh-osm", action="store_true", help="Re-query Overpass API even if cached.")
    parser.add_argument("--keep-interim", action="store_true", help="Keep terrain_builder temporary build dir.")
    parser.add_argument("--stage-only", action="store_true", help="Skip terrain_builder and only stage existing outputs.")
    parser.add_argument(
        "--rebuild-sim",
        action="store_true",
        help="After staging, run the full web/sim_builder pipeline, tree chunking, ski-width refresh, and carve assets.",
    )
    args = parser.parse_args()

    if args.config is not None:
        cfg_path = args.config.resolve()
        resort_dir = cfg_path.parent
        resort_name = resort_dir.name
    else:
        resort_name = args.resort
        resort_dir = (REPO_ROOT / "config" / resort_name).resolve()
        cfg_path = resort_dir / "terrain.yaml"

    if not cfg_path.exists():
        raise FileNotFoundError(f"Missing terrain config: {cfg_path}")

    cfg = yaml.safe_load(cfg_path.read_text(encoding="utf-8"))
    handoff = cfg.get("handoff", {})
    data_dir = (REPO_ROOT / handoff.get("terrain_builder_data_dir", "terrain_builder/data")).resolve()
    assets_src_dir = (REPO_ROOT / handoff.get("web_assets_src_dir", "web/assets_src")).resolve()
    public_assets_dir = (REPO_ROOT / handoff.get("web_public_assets_dir", "web/public/assets")).resolve()
    out_dir = data_dir / "output"

    if args.clean:
        clean_generated_outputs(data_dir, assets_src_dir, public_assets_dir)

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
    stage_resort_configs(resort_dir, resort_name, assets_src_dir, public_assets_dir)

    if args.rebuild_sim:
        rebuild_web_sim(cfg_path)


if __name__ == "__main__":
    main()
