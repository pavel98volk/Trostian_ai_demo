#!/usr/bin/env python3
"""Location-agnostic low-poly surrounding horizon builder using GEM-15 COGs."""

from __future__ import annotations

import argparse
import json
from pathlib import Path
from typing import Any

import numpy as np
import rasterio
from rasterio.fill import fillnodata
from rasterio.warp import Resampling, reproject
from rasterio.windows import from_bounds
import yaml


DEFAULT_DATA_DIR = Path(__file__).resolve().parent / "data"


def _resolve_roi_bounds(cfg: dict[str, Any], data_dir: Path) -> tuple[float, float, float, float]:
    dtm_path = data_dir / "processed" / "dtm_3m.tif"
    if dtm_path.exists():
        with rasterio.open(dtm_path) as ds:
            b = ds.bounds
            return float(b.left), float(b.bottom), float(b.right), float(b.top)
    utm_bbox = cfg.get("roi", {}).get("utm_bbox")
    if not utm_bbox or len(utm_bbox) != 4:
        raise FileNotFoundError(f"Missing {dtm_path} and no roi.utm_bbox in config.")
    return tuple(float(v) for v in utm_bbox)  # type: ignore[return-value]


def run_horizon(cfg: dict[str, Any], data_dir: Path, out_dir: Path | None = None) -> dict[str, Any]:
    target_out = out_dir or (data_dir / "output")
    target_out.mkdir(parents=True, exist_ok=True)

    proj = cfg.get("project", {})
    surr = cfg.get("surroundings", {})
    unit_per_m = float(proj.get("unit_per_m", 0.1))
    z_ref_m = float(proj.get("z_ref_m", 630.0))
    crs = proj["crs"]

    half_span = float(surr.get("half_span_m", 13000.0))
    n_grid = int(surr.get("grid_size", 161))
    inner_margin_m = float(surr.get("inner_margin_m", 80.0))
    blend_band_m = float(surr.get("blend_band_m", 140.0))
    blend_drop_m = float(surr.get("blend_drop_m", 3.0))

    left, bottom, right, top = _resolve_roi_bounds(cfg, data_dir)
    roi_w_m = right - left
    roi_h_m = top - bottom
    xc = 0.5 * (left + right)
    yc = 0.5 * (bottom + top)
    h_bounds = (xc - half_span, yc - half_span, xc + half_span, yc + half_span)

    env = {
        "GDAL_DISABLE_READDIR_ON_OPEN": "EMPTY_DIR",
        "CPL_VSIL_CURL_ALLOWED_EXTENSIONS": ".tif",
        "GDAL_HTTP_MULTIRANGE": "YES",
    }
    with rasterio.Env(**env):
        with rasterio.open(f"/vsicurl/{cfg['gem15']['dtm_url']}") as dtm_ds, \
             rasterio.open(f"/vsicurl/{cfg['gem15']['dsm_url']}") as dsm_ds:
            win = from_bounds(*h_bounds, transform=dtm_ds.transform).round_offsets().round_lengths()
            win_tf = dtm_ds.window_transform(win)
            dtm_raw = dtm_ds.read(1, window=win).astype(np.float32)
            p95_raw = dsm_ds.read(4, window=win).astype(np.float32)

    if np.isnan(dtm_raw).any():
        dtm_raw = fillnodata(dtm_raw, mask=np.isfinite(dtm_raw), max_search_distance=30)
    if np.isnan(p95_raw).any():
        p95_raw = fillnodata(p95_raw, mask=np.isfinite(p95_raw), max_search_distance=30)

    dst_tf = rasterio.transform.from_bounds(*h_bounds, n_grid, n_grid)
    dtm_lo = np.zeros((n_grid, n_grid), dtype=np.float32)
    p95_lo = np.zeros((n_grid, n_grid), dtype=np.float32)
    reproject(dtm_raw, dtm_lo, src_transform=win_tf, src_crs=crs, dst_transform=dst_tf, dst_crs=crs, resampling=Resampling.average)
    reproject(p95_raw, p95_lo, src_transform=win_tf, src_crs=crs, dst_transform=dst_tf, dst_crs=crs, resampling=Resampling.average)

    forest_lo = np.clip((p95_lo - dtm_lo - 2.0) / 14.0, 0.0, 1.0).astype(np.float32)

    xs_m = dst_tf.c + (np.arange(n_grid, dtype=np.float64) + 0.5) * dst_tf.a
    ys_m = dst_tf.f + (np.arange(n_grid, dtype=np.float64) + 0.5) * dst_tf.e
    gx, gy = np.meshgrid(xs_m, ys_m)

    dx_c = gx - xc
    dy_c = gy - yc
    inner_half_x = 0.5 * roi_w_m - inner_margin_m
    inner_half_y = 0.5 * roi_h_m - inner_margin_m
    inside_core = (np.abs(dx_c) < inner_half_x) & (np.abs(dy_c) < inner_half_y)
    in_roi_band = (np.abs(dx_c) < 0.5 * roi_w_m + blend_band_m) & (np.abs(dy_c) < 0.5 * roi_h_m + blend_band_m)
    z_adj = np.where(in_roi_band, dtm_lo - blend_drop_m, dtm_lo)

    verts = np.column_stack([
        (dx_c * unit_per_m).astype(np.float32).ravel(),
        ((z_adj - z_ref_m) * unit_per_m).astype(np.float32).ravel(),
        (-dy_c * unit_per_m).astype(np.float32).ravel(),
        forest_lo.ravel(),
    ]).astype(np.float32)

    indices: list[int] = []
    for r in range(n_grid - 1):
        for c in range(n_grid - 1):
            i00 = r * n_grid + c
            i10 = (r + 1) * n_grid + c
            i11 = (r + 1) * n_grid + c + 1
            i01 = r * n_grid + c + 1
            if inside_core[r, c] and inside_core[r + 1, c] and inside_core[r + 1, c + 1] and inside_core[r, c + 1]:
                continue
            indices.extend([i00, i10, i11, i00, i11, i01])

    idx_arr = np.array(indices, dtype=np.uint32)
    verts.tofile(target_out / "horizon_lo.bin")
    idx_arr.tofile(target_out / "horizon_lo_idx.bin")
    meta = {
        "n_verts": int(len(verts)),
        "n_indices": int(len(idx_arr)),
        "half_span_m": half_span,
        "grid_size": n_grid,
    }
    (target_out / "horizon_meta.json").write_text(json.dumps(meta, indent=2) + "\n", encoding="utf-8")
    print(f"[HORIZON] {2*half_span/1000:.0f}x{2*half_span/1000:.0f} km: {meta['n_verts']:,} verts, {meta['n_indices']//3:,} tris")
    return meta


def main() -> None:
    parser = argparse.ArgumentParser(description="Build low-poly surrounding horizon mesh from GEM-15.")
    parser.add_argument("--config", type=Path, required=True, help="Path to location YAML config.")
    parser.add_argument("--data-dir", type=Path, default=DEFAULT_DATA_DIR, help="terrain_builder data directory.")
    parser.add_argument("--out-dir", type=Path, default=None, help="Output directory (default: <data-dir>/output).")
    args = parser.parse_args()

    cfg = yaml.safe_load(args.config.read_text(encoding="utf-8"))
    run_horizon(cfg, args.data_dir, args.out_dir)


if __name__ == "__main__":
    main()
