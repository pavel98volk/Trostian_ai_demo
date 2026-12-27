#!/usr/bin/env python3
"""Location-agnostic peak-summer texture generator.

Fetches cloud-free July/August Sentinel-2 L2A RGB, pansharpens with Esri World Imagery
luminance detail, and exports <out-dir>/terrain_summer_1_5m.jpg aligned pixel-for-pixel
with <data-dir>/processed/dtm_3m.tif.
"""

from __future__ import annotations

import argparse
from pathlib import Path
from typing import Any

import numpy as np
from PIL import Image
from pystac_client import Client
import rasterio
from rasterio.warp import Resampling
from scipy.ndimage import gaussian_filter
import yaml

try:
    from .get_heightmaps import (
        EARTH_SEARCH_URL,
        _read_s2_asset,
        fetch_esri_mosaic_3857,
        warp_grid,
    )
except ImportError:
    from get_heightmaps import (  # type: ignore[no-redef]
        EARTH_SEARCH_URL,
        _read_s2_asset,
        fetch_esri_mosaic_3857,
        warp_grid,
    )


DEFAULT_DATA_DIR = Path(__file__).resolve().parent / "data"


def run_summer(cfg: dict[str, Any], data_dir: Path, out_dir: Path | None = None) -> Path:
    dtm_path = data_dir / "processed" / "dtm_3m.tif"
    tree_mask_path = data_dir / "processed" / "tree_mask_3m.tif"
    if not dtm_path.exists():
        raise FileNotFoundError(f"Missing {dtm_path}. Run get_heightmaps.py first.")
    if not tree_mask_path.exists():
        raise FileNotFoundError(f"Missing {tree_mask_path}. Run get_heightmaps.py first.")

    target_out = out_dir or (data_dir / "output")
    target_out.mkdir(parents=True, exist_ok=True)
    out_path = target_out / "terrain_summer_1_5m.jpg"

    summer_cfg = cfg.get("summer", {})
    base_res = float(cfg.get("project", {}).get("target_resolution_m", 3.0))
    summer_res = float(summer_cfg.get("resolution_m", 1.5))
    scale = max(1, int(round(base_res / summer_res)))
    jpeg_quality = int(summer_cfg.get("jpeg_quality", 84))
    user_agent = f"{cfg.get('project', {}).get('name', 'TerrainBuilder')}/1.0"

    s, w, n, e = cfg["roi"]["wgs84_bbox"]

    with rasterio.open(dtm_path) as ds:
        bounds = ds.bounds
        tf = ds.transform
        crs = ds.crs
        shape = (ds.height, ds.width)

    shape_hi = (shape[0] * scale, shape[1] * scale)
    tf_hi = tf * rasterio.Affine.scale(1.0 / scale, 1.0 / scale)

    with rasterio.open(tree_mask_path) as ds:
        tree_mask = ds.read(1) > 0
    tree_mask_hi = np.repeat(np.repeat(tree_mask, scale, axis=0), scale, axis=1)

    cat = Client.open(EARTH_SEARCH_URL)
    q = cat.search(
        collections=["sentinel-2-l2a"],
        bbox=[w, s, e, n],
        datetime="2024-06-20/2025-09-01",
        query={"eo:cloud_cover": {"lt": 10}},
    )
    items = sorted(
        [it for it in q.items() if it.datetime.month in (7, 8)],
        key=lambda it: (
            0 if it.datetime.month == 7 else 1,
            it.properties.get("eo:cloud_cover", 100.0),
        ),
    )
    if not items:
        raise RuntimeError("No cloud-free July/August Sentinel-2 L2A items found.")

    env_opts = {
        "GDAL_DISABLE_READDIR_ON_OPEN": "EMPTY_DIR",
        "CPL_VSIL_CURL_ALLOWED_EXTENSIONS": ".tif",
        "GDAL_HTTP_MULTIRANGE": "YES",
    }
    with rasterio.Env(**env_opts):
        best = items[0]
        for it in items[:8]:
            scl = _read_s2_asset(it.assets["scl"].href, shape, tf, crs, Resampling.nearest)
            bad_frac = float(np.isin(scl, [0, 3, 8, 9, 10]).mean())
            if bad_frac < 0.015:
                best = it
                break

        print(f"[SUMMER] Sentinel-2 L2A: {best.id} ({best.datetime.strftime('%Y-%m-%d')})")
        r = _read_s2_asset(best.assets["red"].href, shape_hi, tf_hi, crs, Resampling.bilinear, best.assets["red"])
        g = _read_s2_asset(best.assets["green"].href, shape_hi, tf_hi, crs, Resampling.bilinear, best.assets["green"])
        bl = _read_s2_asset(best.assets["blue"].href, shape_hi, tf_hi, crs, Resampling.bilinear, best.assets["blue"])

    s2_rgb = np.nan_to_num(np.stack([r, g, bl], axis=-1), nan=0.0)
    s2_gamma = np.power(np.clip(s2_rgb / 0.18, 0.0, 2.5), 1.0 / 1.85)
    s2_vis = np.clip((s2_gamma * 1.18) / (1.0 + 0.18 * s2_gamma), 0.0, 1.0)
    lum_s2 = 0.299 * s2_vis[:, :, 0] + 0.587 * s2_vis[:, :, 1] + 0.114 * s2_vis[:, :, 2]
    s2_vis = np.clip(lum_s2[..., None] + (s2_vis - lum_s2[..., None]) * 1.22, 0.0, 1.0)

    esri_chw, esri_tf = fetch_esri_mosaic_3857(
        (bounds.left, bounds.bottom, bounds.right, bounds.top),
        crs,
        zoom=17,
        user_agent=user_agent,
    )
    esri_rgb = np.moveaxis(
        warp_grid(esri_chw, esri_tf, "EPSG:3857", shape_hi, tf_hi, crs, Resampling.bilinear),
        0,
        -1,
    ).astype(np.float32) / 255.0
    esri_lum = 0.299 * esri_rgb[:, :, 0] + 0.587 * esri_rgb[:, :, 1] + 0.114 * esri_rgb[:, :, 2]
    esri_low = gaussian_filter(esri_lum, sigma=3.5 * scale)
    hp_ratio = np.clip((esri_lum + 0.08) / (esri_low + 0.08), 0.78, 1.24)
    detail_weight = np.where(tree_mask_hi, 0.22, 0.65).astype(np.float32)
    hp_blend = 1.0 + (hp_ratio - 1.0) * detail_weight

    fused = np.clip(s2_vis * hp_blend[..., None], 0.0, 0.98)
    out_u8 = np.round(fused * 255.0).astype(np.uint8)

    Image.fromarray(out_u8, mode="RGB").save(out_path, format="JPEG", quality=jpeg_quality, subsampling=0, optimize=True)
    size_kb = out_path.stat().st_size / 1024.0
    print(f"[SUMMER] Wrote {out_path} ({shape_hi[1]}x{shape_hi[0]}, {size_kb:.1f} KB, q={jpeg_quality})")
    return out_path


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate pansharpened summer terrain texture.")
    parser.add_argument("--config", type=Path, required=True, help="Path to location YAML config.")
    parser.add_argument("--data-dir", type=Path, default=DEFAULT_DATA_DIR, help="terrain_builder data directory.")
    parser.add_argument("--out-dir", type=Path, default=None, help="Output directory (default: <data-dir>/output).")
    args = parser.parse_args()

    cfg = yaml.safe_load(args.config.read_text(encoding="utf-8"))
    run_summer(cfg, args.data_dir, args.out_dir)


if __name__ == "__main__":
    main()
