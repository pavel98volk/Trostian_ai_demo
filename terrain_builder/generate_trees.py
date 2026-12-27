#!/usr/bin/env python3
"""Location-agnostic base & extra spruce tree layer generator.

Samples <data-dir>/processed/{dtm,tree_mask,canopy_height,canopy_density}_3m.tif and
clears corridors using config-driven OSM rules, writing quantized 6-channel uint16 layers
to <out-dir>/trees/{base_trees_u16.bin,extra_trees_u16.bin,trees_layers_meta.json}.
"""

from __future__ import annotations

import argparse
import json
import math
from pathlib import Path
from typing import Any

import geopandas as gpd
import numpy as np
import rasterio
from rasterio.features import rasterize
from scipy.spatial import cKDTree
import yaml


DEFAULT_DATA_DIR = Path(__file__).resolve().parent / "data"


def _resolve_lifts_geojson(osm_dir: Path) -> Path:
    canonical = osm_dir / "lifts.geojson"
    if canonical.exists():
        return canonical
    legacy = osm_dir / "lifts_trostian.geojson"
    if legacy.exists():
        return legacy
    return canonical


def _rasterize_bool(gdf: gpd.GeoDataFrame, buf_m: float, shape: tuple[int, int], tf: rasterio.Affine) -> np.ndarray:
    if gdf is None or gdf.empty:
        return np.zeros(shape, dtype=bool)
    geoms = [g.buffer(buf_m) if buf_m > 0 else g for g in gdf.geometry if g is not None and not g.is_empty]
    if not geoms:
        return np.zeros(shape, dtype=bool)
    return (
        rasterize(
            [(g, 1) for g in geoms],
            out_shape=shape,
            transform=tf,
            fill=0,
            dtype="uint8",
            all_touched=True,
        )
        > 0
    )


def _bilinear_sample(arr: np.ndarray, tf: rasterio.Affine, xs_m: np.ndarray, ys_m: np.ndarray) -> np.ndarray:
    h, w = arr.shape
    fc = np.clip((xs_m - tf.c) / tf.a - 0.5, 0.0, w - 1.001)
    fr = np.clip((ys_m - tf.f) / tf.e - 0.5, 0.0, h - 1.001)
    c0 = fc.astype(np.int32)
    r0 = fr.astype(np.int32)
    dc = fc - c0
    dr = fr - r0
    return (
        arr[r0, c0] * (1.0 - dc) * (1.0 - dr)
        + arr[r0, c0 + 1] * dc * (1.0 - dr)
        + arr[r0 + 1, c0] * (1.0 - dc) * dr
        + arr[r0 + 1, c0 + 1] * dc * dr
    ).astype(np.float32)


def _quantize_u16(cols: list[np.ndarray]) -> tuple[np.ndarray, list[list[float]]]:
    ranges: list[list[float]] = []
    out_cols: list[np.ndarray] = []
    for a in cols:
        if len(a) == 0:
            ranges.append([0.0, 1.0])
            out_cols.append(np.zeros(0, dtype=np.uint16))
        else:
            mn = float(a.min())
            mx = float(a.max())
            span = max(mx - mn, 1e-6)
            ranges.append([mn, mx])
            out_cols.append(np.round(np.clip((a - mn) / span, 0.0, 1.0) * 65535.0).astype(np.uint16))
    packed = np.column_stack(out_cols) if len(cols[0]) > 0 else np.zeros((0, 6), dtype=np.uint16)
    return packed, ranges


def _sample_trees(
    dem: np.ndarray,
    tf: rasterio.Affine,
    bounds: rasterio.coords.BoundingBox,
    allowed_mask: np.ndarray,
    chm: np.ndarray,
    dens: np.ndarray,
    unit_per_m: float,
    z_ref_m: float,
    cell_m: float,
    min_dist_m: float,
    rng: np.random.Generator,
    existing_xy_m: np.ndarray | None = None,
) -> tuple[list[np.ndarray], np.ndarray]:
    xc = 0.5 * (bounds.left + bounds.right)
    yc = 0.5 * (bounds.bottom + bounds.top)
    nx = int(math.floor((bounds.right - bounds.left) / cell_m))
    ny = int(math.floor((bounds.top - bounds.bottom) / cell_m))

    gx, gy = np.meshgrid(
        bounds.left + (np.arange(nx, dtype=np.float64) + 0.5) * cell_m,
        bounds.bottom + (np.arange(ny, dtype=np.float64) + 0.5) * cell_m,
    )
    xs_cand = (gx + rng.uniform(-0.42 * cell_m, 0.42 * cell_m, gx.shape)).ravel()
    ys_cand = (gy + rng.uniform(-0.42 * cell_m, 0.42 * cell_m, gy.shape)).ravel()

    h, w = allowed_mask.shape
    cc = np.clip(((xs_cand - tf.c) / tf.a).astype(np.int32), 0, w - 1)
    rr = np.clip(((ys_cand - tf.f) / tf.e).astype(np.int32), 0, h - 1)
    valid = allowed_mask[rr, cc]
    if not np.any(valid):
        empty = np.zeros(0, dtype=np.float32)
        return [empty, empty, empty, empty, empty, empty], np.zeros((0, 2), dtype=np.float64)

    xs = xs_cand[valid]
    ys = ys_cand[valid]
    d_vals = dens[rr[valid], cc[valid]]
    keep_prob = np.clip(0.35 + 0.65 * d_vals, 0.0, 1.0)
    keep = rng.random(len(xs)) < keep_prob
    xs = xs[keep]
    ys = ys[keep]
    if len(xs) == 0:
        empty = np.zeros(0, dtype=np.float32)
        return [empty, empty, empty, empty, empty, empty], np.zeros((0, 2), dtype=np.float64)

    # Shuffle before greedy minimum-distance pruning
    perm = rng.permutation(len(xs))
    xs = xs[perm]
    ys = ys[perm]

    cand_xy = np.column_stack([xs, ys])
    if existing_xy_m is not None and len(existing_xy_m) > 0:
        ext_tree = cKDTree(existing_xy_m)
        dists, _ = ext_tree.query(cand_xy, k=1, distance_upper_bound=min_dist_m)
        far = ~np.isfinite(dists)
        xs = xs[far]
        ys = ys[far]
        cand_xy = cand_xy[far]

    keep_idx: list[int] = []
    if len(xs) > 0:
        grid_bin: dict[tuple[int, int], list[tuple[float, float]]] = {}
        md2 = min_dist_m * min_dist_m
        inv_cell = 1.0 / min_dist_m
        for i in range(len(xs)):
            x = float(xs[i])
            y = float(ys[i])
            bx = int(math.floor(x * inv_cell))
            by = int(math.floor(y * inv_cell))
            ok = True
            for dx in (-1, 0, 1):
                for dy in (-1, 0, 1):
                    pts = grid_bin.get((bx + dx, by + dy))
                    if not pts:
                        continue
                    for px, py in pts:
                        if (x - px) ** 2 + (y - py) ** 2 < md2:
                            ok = False
                            break
                    if not ok:
                        break
                if not ok:
                    break
            if ok:
                keep_idx.append(i)
                grid_bin.setdefault((bx, by), []).append((x, y))

    sel = np.array(keep_idx, dtype=np.int64)
    xs_k = xs[sel]
    ys_k = ys[sel]
    zs_m = _bilinear_sample(dem, tf, xs_k, ys_k)
    chm_k = np.clip(_bilinear_sample(chm, tf, xs_k, ys_k), 4.0, 32.0)

    x_u = ((xs_k - xc) * unit_per_m).astype(np.float32)
    y_u = ((zs_m - z_ref_m) * unit_per_m).astype(np.float32)
    z_u = (-(ys_k - yc) * unit_per_m).astype(np.float32)
    h_u = (np.clip(chm_k * 0.90, 11.5, 25.3) * unit_per_m).astype(np.float32)
    r_u = (h_u * 0.25).astype(np.float32)
    seeds = rng.random(len(sel), dtype=np.float32)
    return [x_u, y_u, z_u, h_u, r_u, seeds], np.column_stack([xs_k, ys_k])


def run_trees(cfg: dict[str, Any], data_dir: Path, out_dir: Path | None = None) -> dict[str, Any]:
    proc_dir = data_dir / "processed"
    osm_dir = data_dir / "raw" / "osm"
    target_out = (out_dir or (data_dir / "output")) / "trees"
    target_out.mkdir(parents=True, exist_ok=True)

    proj = cfg.get("project", {})
    trees_cfg = cfg.get("trees", {})
    unit_per_m = float(proj.get("unit_per_m", 0.1))
    z_ref_m = float(proj.get("z_ref_m", 630.0))

    clear_osm_tracks = bool(trees_cfg.get("clear_osm_tracks", True))
    clear_osm_lifts = bool(trees_cfg.get("clear_osm_lifts", True))
    skip_freeride = bool(trees_cfg.get("skip_freeride", True))
    piste_buf_m = float(trees_cfg.get("piste_buffer_m", 12.0))
    lift_buf_m = float(trees_cfg.get("lift_buffer_m", 14.0))
    bld_buf_m = float(trees_cfg.get("building_buffer_m", 4.0))
    exclude_piste_ids = {int(x) for x in trees_cfg.get("exclude_osm_piste_ids", [])}
    seed = int(trees_cfg.get("seed", 42))

    with rasterio.open(proc_dir / "dtm_3m.tif") as ds:
        dem = ds.read(1).astype(np.float32)
        tf = ds.transform
        bounds = ds.bounds
    with rasterio.open(proc_dir / "tree_mask_3m.tif") as ds:
        tree_mask = ds.read(1) > 0
    with rasterio.open(proc_dir / "canopy_height_3m.tif") as ds:
        chm = ds.read(1).astype(np.float32)
    with rasterio.open(proc_dir / "canopy_density_3m.tif") as ds:
        dens = ds.read(1).astype(np.float32)

    excl = np.zeros(tree_mask.shape, dtype=bool)
    blds_path = osm_dir / "buildings.geojson"
    if blds_path.exists():
        excl |= _rasterize_bool(gpd.read_file(blds_path), bld_buf_m, tree_mask.shape, tf)

    if clear_osm_tracks:
        pistes_path = osm_dir / "pistes.geojson"
        if pistes_path.exists():
            pistes = gpd.read_file(pistes_path)
            if "is_in_resort" in pistes.columns:
                pistes = pistes[pistes["is_in_resort"] == True]
            elif "is_trostian" in pistes.columns:
                pistes = pistes[pistes["is_trostian"] == True]
            if exclude_piste_ids and "osm_id" in pistes.columns:
                pistes = pistes[~pistes["osm_id"].isin(exclude_piste_ids)]
            if skip_freeride and "difficulty" in pistes.columns:
                pistes = pistes[pistes["difficulty"] != "freeride"]
            excl |= _rasterize_bool(pistes, piste_buf_m, tree_mask.shape, tf)

    if clear_osm_lifts:
        lifts_path = _resolve_lifts_geojson(osm_dir)
        if lifts_path.exists():
            excl |= _rasterize_bool(gpd.read_file(lifts_path), lift_buf_m, tree_mask.shape, tf)

    allowed = tree_mask & (~excl)
    rng_base = np.random.default_rng(seed)
    base_cols, base_xy = _sample_trees(
        dem, tf, bounds, allowed, chm, dens, unit_per_m, z_ref_m,
        cell_m=10.5, min_dist_m=7.5, rng=rng_base,
    )
    rng_extra = np.random.default_rng(seed + 1)
    extra_cols, _ = _sample_trees(
        dem, tf, bounds, allowed, chm, dens, unit_per_m, z_ref_m,
        cell_m=8.0, min_dist_m=5.8, rng=rng_extra, existing_xy_m=base_xy,
    )

    base_u16, base_ranges = _quantize_u16(base_cols)
    extra_u16, extra_ranges = _quantize_u16(extra_cols)
    base_u16.tofile(target_out / "base_trees_u16.bin")
    extra_u16.tofile(target_out / "extra_trees_u16.bin")

    meta = {
        "version": 1,
        "terrain": {
            "width_u": round((bounds.right - bounds.left) * unit_per_m, 3),
            "height_u": round((bounds.top - bounds.bottom) * unit_per_m, 3),
        },
        "layers": {
            "base_trees": {
                "file": "base_trees_u16.bin",
                "count": int(len(base_u16)),
                "ranges": base_ranges,
            },
            "extra_trees": {
                "file": "extra_trees_u16.bin",
                "count": int(len(extra_u16)),
                "ranges": extra_ranges,
            },
        },
        "total_trees": int(len(base_u16) + len(extra_u16)),
    }
    (target_out / "trees_layers_meta.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
    print(f"[TREES] base={len(base_u16):,} + extra={len(extra_u16):,} = {meta['total_trees']:,} -> {target_out}")
    return meta


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate location-agnostic base & extra tree layers.")
    parser.add_argument("--config", type=Path, required=True, help="Path to location YAML config.")
    parser.add_argument("--data-dir", type=Path, default=DEFAULT_DATA_DIR, help="terrain_builder data directory.")
    parser.add_argument("--out-dir", type=Path, default=None, help="Output directory (default: <data-dir>/output).")
    args = parser.parse_args()

    cfg = yaml.safe_load(args.config.read_text(encoding="utf-8"))
    run_trees(cfg, args.data_dir, args.out_dir)


if __name__ == "__main__":
    main()
