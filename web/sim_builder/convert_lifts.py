#!/usr/bin/env python3
"""Convert raw OSM-derived lifts JSON into curated web/public/assets/lifts_sim.json.

Refuses to overwrite an existing lifts_sim.json (exit code 2) unless --force is passed,
so hand-tuned Lift Pylon Editor changes are never clobbered during terrain/sim rebuilds.
"""

from __future__ import annotations

import argparse
import json
from pathlib import Path
import sys

import yaml

REPO_ROOT = Path(__file__).resolve().parents[2]
EXIT_EXISTS = 2


def main() -> None:
    parser = argparse.ArgumentParser(
        description="Convert terrain_builder raw lifts JSON into web/public/assets/lifts_sim.json."
    )
    parser.add_argument(
        "--config",
        type=Path,
        default=REPO_ROOT / "config" / "Trostian" / "terrain.yaml",
        help="Path to resort terrain config YAML (default: config/Trostian/terrain.yaml).",
    )
    parser.add_argument(
        "--input",
        type=Path,
        default=None,
        help="Raw lifts JSON input (default: <terrain_builder_data_dir>/output/lifts_raw.json).",
    )
    parser.add_argument(
        "--output",
        type=Path,
        default=None,
        help="Output lifts_sim.json path (default: <web_public_assets_dir>/lifts_sim.json).",
    )
    parser.add_argument(
        "--force",
        action="store_true",
        help="Overwrite an existing lifts_sim.json.",
    )
    args = parser.parse_args()

    cfg = yaml.safe_load(args.config.resolve().read_text(encoding="utf-8"))
    handoff = cfg.get("handoff", {})
    data_dir = (REPO_ROOT / handoff.get("terrain_builder_data_dir", "terrain_builder/data")).resolve()
    public_assets_dir = (REPO_ROOT / handoff.get("web_public_assets_dir", "web/public/assets")).resolve()

    input_path = args.input.resolve() if args.input is not None else data_dir / "output" / "lifts_raw.json"
    output_path = args.output.resolve() if args.output is not None else public_assets_dir / "lifts_sim.json"

    if output_path.exists() and not args.force:
        print(
            f"[CONVERT-LIFTS] Refusing to overwrite existing {output_path} (pass --force to overwrite).",
            file=sys.stderr,
        )
        sys.exit(EXIT_EXISTS)

    if not input_path.exists():
        print(
            f"[CONVERT-LIFTS] Missing raw lifts input: {input_path}. Run web/sim_builder/prepare_web_sim.py first.",
            file=sys.stderr,
        )
        sys.exit(1)

    data = json.loads(input_path.read_text(encoding="utf-8"))
    if not isinstance(data, list) or len(data) == 0:
        print(
            f"[CONVERT-LIFTS] Expected a non-empty JSON list in {input_path}.",
            file=sys.stderr,
        )
        sys.exit(1)

    output_path.parent.mkdir(parents=True, exist_ok=True)
    output_path.write_text(json.dumps(data, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"[CONVERT-LIFTS] Wrote {len(data)} lifts: {input_path} -> {output_path}")


if __name__ == "__main__":
    main()
