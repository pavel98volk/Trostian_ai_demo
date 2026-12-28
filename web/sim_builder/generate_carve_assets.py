#!/usr/bin/env python3
"""Generate High-graphics carved snow assets (RGB, linear, WebGL2-ready):
  1. web/public/assets/terrain_carve_mask.png (3.0 m/px, RGB)
     - R: pre-feathered skiable route corridor intensity [0..255] derived strictly from
          ski_graph.json + official paths__fused/routes.json pistes (excluding freeride,
          all 7 T-bar tracks, placed tree trunks, dense forest, cliffs, and roads)
     - G: smooth downhill travel direction dirX (128 = 0.0)
     - B: smooth downhill travel direction dirZ (128 = 0.0)
       Outside a 4-pixel halo around R > 0, (G, B) = (128, 128) for lean WebP compression.
  2. web/public/assets/terrain_carve_tracks.png (512x512, RGB, flipY=false, 32 m tile)
     - R: dH/du_tex across flow axis (128 = 0.0)
     - G: dH/dv_tex along flow axis (128 = 0.0)
     - B: scraped-vs-crud surface state (128 = neutral, <128 scraped smooth lane, >128 pushed crud berm)
  3. web/public/assets/terrain_snow_detail.png (256x256, RGB, flipY=false)
     - Broad rounded ungroomed Carpathian moguls/drifts (slightly smaller, gentle hills)
     - R: dH/du_tex (128 = 0.0), G: dH/dv_tex (128 = 0.0), B: normalized mogul height [0..255]
  4. web/public/assets/terrain_snow_grain.png (256x256, RGB, flipY=false, 7.5 m tile)
     - Crisp granular chopped snow / diorama flock (multi-scale periodic Voronoi clumps)
     - R: dH/du_tex (128 = 0.0), G: dH/dv_tex (128 = 0.0), B: clump height / crevice AO [0..255]
"""

from __future__ import annotations

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import binary_dilation, distance_transform_edt, gaussian_filter, map_coordinates

REPO_ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = REPO_ROOT / "web" / "public" / "assets"

# Mask resolution matches terrain_surface_3m.png and terrain_normal_3m.png
MASK_RES_M = 3.0


def bilinear_resample(arr: np.ndarray, out_h: int, out_w: int) -> np.ndarray:
    """Resample 2D or 3D array with aligned pixel-center bilinear interpolation."""
    in_h, in_w = arr.shape[:2]
    rs = (np.arange(out_h, dtype=np.float64) + 0.5) * (in_h / out_h) - 0.5
    cs = (np.arange(out_w, dtype=np.float64) + 0.5) * (in_w / out_w) - 0.5
    rs = np.clip(rs, 0.0, in_h - 1.0)
    cs = np.clip(cs, 0.0, in_w - 1.0)
    rr, cc = np.meshgrid(rs, cs, indexing="ij")
    if arr.ndim == 2:
        return map_coordinates(arr.astype(np.float32), [rr, cc], order=1, mode="nearest")
    out = np.empty((out_h, out_w, arr.shape[2]), dtype=np.float32)
    for ch in range(arr.shape[2]):
        out[..., ch] = map_coordinates(arr[..., ch].astype(np.float32), [rr, cc], order=1, mode="nearest")
    return out


def compute_polylines_dist_m(
    polylines_xz: list[list[tuple[float, float]]],
    max_dist_m: float,
    out_h: int,
    out_w: int,
    width_u: float,
    height_u: float,
) -> np.ndarray:
    """Compute unsigned Euclidean distance (in meters, capped at max_dist_m + 1) to XZ polylines."""
    px_w_u = width_u / out_w
    px_h_u = height_u / out_h
    pad_u = (max_dist_m + 1.0) * 0.1  # 1 unit = 10 m
    dist_u = np.full((out_h, out_w), (max_dist_m + 1.0) * 0.1, dtype=np.float32)
    half_w = width_u * 0.5
    half_h = height_u * 0.5

    for poly in polylines_xz:
        if len(poly) < 2:
            continue
        for i in range(len(poly) - 1):
            ax, az = poly[i]
            bx, bz = poly[i + 1]
            c0 = max(0, int(math.floor((min(ax, bx) - pad_u + half_w) / px_w_u)))
            c1 = min(out_w, int(math.ceil((max(ax, bx) + pad_u + half_w) / px_w_u)) + 1)
            r0 = max(0, int(math.floor((min(az, bz) - pad_u + half_h) / px_h_u)))
            r1 = min(out_h, int(math.ceil((max(az, bz) + pad_u + half_h) / px_h_u)) + 1)
            if c0 >= c1 or r0 >= r1:
                continue

            xs = (np.arange(c0, c1, dtype=np.float32) + 0.5) * px_w_u - half_w
            zs = (np.arange(r0, r1, dtype=np.float32) + 0.5) * px_h_u - half_h
            vx = bx - ax
            vz = bz - az
            ab2 = max(vx * vx + vz * vz, 1e-8)

            dx = xs[None, :] - ax
            dz = zs[:, None] - az
            t = np.clip((dx * vx + dz * vz) / ab2, 0.0, 1.0)
            cx = ax + t * vx
            cz = az + t * vz
            d = np.hypot(xs[None, :] - cx, zs[:, None] - cz)
            sub = dist_u[r0:r1, c0:c1]
            np.minimum(sub, d, out=sub)

    return dist_u * 10.0


def offset_polyline_uphill_right(pts_xz: list[tuple[float, float]], offset_m: float) -> list[tuple[float, float]]:
    """Offset a bottom->top XZ polyline to its uphill-right side matching lifts.js."""
    off_u = offset_m * 0.1
    n = len(pts_xz)
    if n < 2:
        return pts_xz
    out: list[tuple[float, float]] = []
    for k in range(n):
        k0 = max(0, k - 1)
        k1 = min(n - 1, k + 1)
        tx = pts_xz[k1][0] - pts_xz[k0][0]
        tz = pts_xz[k1][1] - pts_xz[k0][1]
        hlen = max(1e-6, math.hypot(tx, tz))
        tx /= hlen
        tz /= hlen
        # Three.js rightVec = (-tz, 0, tx) matches lifts.js
        out.append((pts_xz[k][0] - tz * off_u, pts_xz[k][1] + tx * off_u))
    return out


def _smoothstep(edge0: float, edge1: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - edge0) / max(edge1 - edge0, 1e-6), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def _encode_signed_u8(val: np.ndarray, max_abs: float) -> np.ndarray:
    """Encode signed float into uint8 with EXACT 128 representing 0.0."""
    return np.clip(np.round(128.0 + (val / max_abs) * 127.0), 0, 255).astype(np.uint8)


def _check_periodic_edges(name: str, arr: np.ndarray, max_ratio: float = 1.25) -> None:
    a = arr.astype(np.int16)
    int_dx = int(np.max(np.abs(a[:, 1:] - a[:, :-1])))
    int_dy = int(np.max(np.abs(a[1:, :] - a[:-1, :])))
    wx = int(np.max(np.abs(a[:, 0] - a[:, -1])))
    wy = int(np.max(np.abs(a[0, :] - a[-1, :])))
    print(f"    wrap check {name}: wrap_x={wx} (int_dx={int_dx}), wrap_y={wy} (int_dy={int_dy})")
    assert wx <= max(int_dx * max_ratio, 20), f"Wrap X seam in {name}: wrap_x={wx} > int_dx={int_dx}"
    assert wy <= max(int_dy * max_ratio, 20), f"Wrap Y seam in {name}: wrap_y={wy} > int_dy={int_dy}"


def _rasterize_asymmetric_corridor(
    pts: list[tuple[float, float, float, float]],
    base_w: float,
    dir_w: float,
    ski_cov: np.ndarray,
    dir_vx: np.ndarray,
    dir_vz: np.ndarray,
    width_u: float,
    height_u: float,
    mark_mask: np.ndarray | None = None,
) -> None:
    """Rasterize an asymmetric ski corridor [(x_u, z_u, leftW_u, rightW_u), ...] downhill."""
    out_h, out_w = ski_cov.shape
    px_w_u = width_u / out_w
    px_h_u = height_u / out_h
    half_w = width_u * 0.5
    half_h = height_u * 0.5

    for i in range(len(pts) - 1):
        ax, az, alw, arw = pts[i]
        bx, bz, blw, brw = pts[i + 1]
        dx = bx - ax
        dz = bz - az
        sl = math.hypot(dx, dz)
        if sl < 1e-5:
            continue
        ux = dx / sl
        uz = dz / sl
        rx = -uz
        rz = ux

        pad = max(alw, arw, blw, brw) + 0.3
        c0 = max(0, int(math.floor((min(ax, bx) - pad + half_w) / px_w_u)))
        c1 = min(out_w, int(math.ceil((max(ax, bx) + pad + half_w) / px_w_u)) + 1)
        r0 = max(0, int(math.floor((min(az, bz) - pad + half_h) / px_h_u)))
        r1 = min(out_h, int(math.ceil((max(az, bz) + pad + half_h) / px_h_u)) + 1)
        if c0 >= c1 or r0 >= r1:
            continue

        xs = (np.arange(c0, c1, dtype=np.float32) + 0.5) * px_w_u - half_w
        zs = (np.arange(r0, r1, dtype=np.float32) + 0.5) * px_h_u - half_h
        px = xs[None, :] - ax
        pz = zs[:, None] - az

        along = px * ux + pz * uz
        t = np.clip(along / sl, 0.0, 1.0)
        cx = ax + t * dx
        cz = az + t * dz
        off_r = (xs[None, :] - cx) * rx + (zs[:, None] - cz) * rz
        cap_d = np.maximum(0.0, np.maximum(-along, along - sl))

        lw = np.maximum(alw * (1.0 - t) + blw * t, 0.15)
        rw = np.maximum(arw * (1.0 - t) + brw * t, 0.15)
        norm_lat = np.where(off_r >= 0.0, off_r / rw, -off_r / lw)
        cap_frac = cap_d / np.maximum(np.minimum(lw, rw), 0.15)
        d_norm = np.hypot(np.maximum(0.0, norm_lat - 0.72) / 0.28, cap_frac)
        w_px = 1.0 - _smoothstep(0.0, 1.0, d_norm)

        if np.any(w_px > 0.0):
            sub_cov = ski_cov[r0:r1, c0:c1]
            np.maximum(sub_cov, w_px * base_w, out=sub_cov)
            wd = w_px * dir_w
            dir_vx[r0:r1, c0:c1] += ux * wd
            dir_vz[r0:r1, c0:c1] += uz * wd
            if mark_mask is not None:
                mark_mask[r0:r1, c0:c1] |= w_px > 0.05


def _rasterize_symmetric_piste(
    pts_xz: list[tuple[float, float]],
    half_w_m: float,
    base_w: float,
    dir_w: float,
    ski_cov: np.ndarray,
    dir_vx: np.ndarray,
    dir_vz: np.ndarray,
    width_u: float,
    height_u: float,
) -> None:
    """Rasterize a symmetric downhill piste polyline with smooth taper over outer 30%."""
    hw_u = half_w_m * 0.1
    out_h, out_w = ski_cov.shape
    px_w_u = width_u / out_w
    px_h_u = height_u / out_h
    half_w = width_u * 0.5
    half_h = height_u * 0.5
    inner_u = hw_u * 0.70

    for i in range(len(pts_xz) - 1):
        ax, az = pts_xz[i]
        bx, bz = pts_xz[i + 1]
        dx = bx - ax
        dz = bz - az
        sl = math.hypot(dx, dz)
        if sl < 1e-5:
            continue
        ux = dx / sl
        uz = dz / sl

        pad = hw_u + 0.3
        c0 = max(0, int(math.floor((min(ax, bx) - pad + half_w) / px_w_u)))
        c1 = min(out_w, int(math.ceil((max(ax, bx) + pad + half_w) / px_w_u)) + 1)
        r0 = max(0, int(math.floor((min(az, bz) - pad + half_h) / px_h_u)))
        r1 = min(out_h, int(math.ceil((max(az, bz) + pad + half_h) / px_h_u)) + 1)
        if c0 >= c1 or r0 >= r1:
            continue

        xs = (np.arange(c0, c1, dtype=np.float32) + 0.5) * px_w_u - half_w
        zs = (np.arange(r0, r1, dtype=np.float32) + 0.5) * px_h_u - half_h
        px = xs[None, :] - ax
        pz = zs[:, None] - az
        t = np.clip((px * ux + pz * uz) / sl, 0.0, 1.0)
        cx = ax + t * dx
        cz = az + t * dz
        d_u = np.hypot(xs[None, :] - cx, zs[:, None] - cz)
        w_px = 1.0 - _smoothstep(inner_u, hw_u, d_u)

        if np.any(w_px > 0.0):
            sub_cov = ski_cov[r0:r1, c0:c1]
            np.maximum(sub_cov, w_px * base_w, out=sub_cov)
            wd = w_px * dir_w
            dir_vx[r0:r1, c0:c1] += ux * wd
            dir_vz[r0:r1, c0:c1] += uz * wd


def generate_carve_mask() -> dict[str, object]:
    meta = json.loads((OUT_DIR / "sim_meta.json").read_text(encoding="utf-8"))
    width_u = float(meta["terrain"]["width_u"])
    height_u = float(meta["terrain"]["height_u"])
    unit_per_m = float(meta.get("unit_per_m", 0.1))
    mask_w = int(round(width_u / (MASK_RES_M * unit_per_m)))
    mask_h = int(round(height_u / (MASK_RES_M * unit_per_m)))
    px_m = (width_u / unit_per_m) / mask_w
    px_w_u = width_u / mask_w
    px_h_u = height_u / mask_h
    half_w = width_u * 0.5
    half_h = height_u * 0.5

    # Surface mask (R=piste, G=forest floor, B=slope) & roads
    surf_u8 = np.array(Image.open(OUT_DIR / "terrain_surface_3m.png").convert("RGB"), dtype=np.float32) / 255.0
    surf = bilinear_resample(surf_u8, mask_h, mask_w)
    piste_mask = surf[..., 0]
    forest_floor = surf[..., 1]
    slope_amt = surf[..., 2]

    road_u8 = np.array(Image.open(OUT_DIR / "terrain_road_3m.png").convert("RGB"), dtype=np.float32) / 255.0
    road_res = bilinear_resample(road_u8, mask_h, mask_w)
    is_road = np.max(road_res, axis=-1) > 0.15

    ski_graph = json.loads((OUT_DIR / "ski_graph.json").read_text(encoding="utf-8"))
    routes_data = json.loads((OUT_DIR / "paths__fused" / "routes.json").read_text(encoding="utf-8"))
    lifts_data = json.loads((OUT_DIR / "lifts_sim.json").read_text(encoding="utf-8"))

    ski_cov = np.zeros((mask_h, mask_w), dtype=np.float32)
    dir_vx = np.zeros((mask_h, mask_w), dtype=np.float32)
    dir_vz = np.zeros((mask_h, mask_w), dtype=np.float32)
    sg_chair_cov = np.zeros((mask_h, mask_w), dtype=bool)

    # Source 1: All 50 routes in ski_graph.json (including Far West ghost route & South baby lift)
    for r in ski_graph.get("routes", []):
        pts_raw = r.get("points", [])
        if len(pts_raw) < 2:
            continue
        is_trav = bool(r.get("is_traverse", False))
        base_w = 0.42 if is_trav else 1.0
        dir_w = max(0.25, float(r.get("weight", 0.1))) * (0.45 if is_trav else 1.0)
        pts = [(float(p[0]), float(p[2]), float(p[3]), float(p[4])) for p in pts_raw]
        rid = int(r.get("id", -1))
        _rasterize_asymmetric_corridor(
            pts,
            base_w=base_w,
            dir_w=dir_w,
            ski_cov=ski_cov,
            dir_vx=dir_vx,
            dir_vz=dir_vz,
            width_u=width_u,
            height_u=height_u,
            mark_mask=sg_chair_cov if rid in (48, 49) else None,
        )

    # Source 2: Official pistes in paths__fused/routes.json (strictly skip lift, babyLift, freeride)
    excl_traverse_ids = {12, 13, 14, 16, 17, 20, 21, 27, 29, 37, 38}
    piste_count = 0
    reversed_count = 0
    for f in routes_data.get("features", []):
        cat = f.get("category")
        if cat not in ("beginner", "intermediate", "pro"):
            continue
        rid = int(f["id"])
        coords = [p for p in f.get("coords", []) if p[0] is not None and p[1] is not None and p[2] is not None]
        if len(coords) < 2:
            continue
        piste_count += 1

        if rid == 9:
            # Chainik Shtrasse (C1): upper/mid (0..52) is narrow traverse, bottom (53..end) is major run
            upper_c = coords[:54]
            lower_c = coords[53:]
            if len(upper_c) >= 2:
                if upper_c[0][1] < upper_c[-1][1]:
                    upper_c = list(reversed(upper_c))
                    reversed_count += 1
                _rasterize_symmetric_piste(
                    [(float(p[0]), float(p[2])) for p in upper_c],
                    half_w_m=5.0,
                    base_w=0.35,
                    dir_w=0.35,
                    ski_cov=ski_cov,
                    dir_vx=dir_vx,
                    dir_vz=dir_vz,
                    width_u=width_u,
                    height_u=height_u,
                )
            if len(lower_c) >= 2:
                if lower_c[0][1] < lower_c[-1][1]:
                    lower_c = list(reversed(lower_c))
                _rasterize_symmetric_piste(
                    [(float(p[0]), float(p[2])) for p in lower_c],
                    half_w_m=18.0,
                    base_w=0.95,
                    dir_w=0.70,
                    ski_cov=ski_cov,
                    dir_vx=dir_vx,
                    dir_vz=dir_vz,
                    width_u=width_u,
                    height_u=height_u,
                )
            continue

        # Ensure every polyline runs downhill (start Y >= end Y)
        if coords[0][1] < coords[-1][1]:
            coords = list(reversed(coords))
            reversed_count += 1

        pts_xz = [(float(p[0]), float(p[2])) for p in coords]
        if rid in excl_traverse_ids:
            hw_m, base_w, dir_w = 5.0, 0.35, 0.35
        elif f.get("lineClass") == "major":
            hw_m, base_w, dir_w = 18.0, 0.95, 0.70
        else:
            hw_m, base_w, dir_w = 9.5, 0.85, 0.55

        _rasterize_symmetric_piste(
            pts_xz,
            half_w_m=hw_m,
            base_w=base_w,
            dir_w=dir_w,
            ski_cov=ski_cov,
            dir_vx=dir_vx,
            dir_vz=dir_vz,
            width_u=width_u,
            height_u=height_u,
        )

    raw_cov_pct = float((ski_cov > 0.05).mean()) * 100.0

    # Hard exclusion 1: exact placed trees from trees_chunks_u16.bin
    trees_meta = json.loads((OUT_DIR / "trees_chunks.json").read_text(encoding="utf-8"))
    total_trees = int(trees_meta["totalTrees"])
    ranges = trees_meta["ranges"]
    trees_u16 = np.fromfile(OUT_DIR / "trees_chunks_u16.bin", dtype=np.uint16).reshape(total_trees, 6)
    trees_f = np.empty((total_trees, 6), dtype=np.float32)
    for k in range(6):
        lo, hi = float(ranges[k][0]), float(ranges[k][1])
        trees_f[:, k] = lo + (trees_u16[:, k].astype(np.float32) / 65535.0) * (hi - lo)

    tx = trees_f[:, 0]
    tz = trees_f[:, 2]
    th = trees_f[:, 3]
    tr = trees_f[:, 4]
    tseed = trees_f[:, 5]

    s1 = np.sin(tx * 12.9898 + tz * 78.233 + tseed * 37.719) * 43758.5453
    s2 = np.sin(tx * 39.3467 + tz * 11.135 + tseed * 83.155) * 24634.6345
    h_rand = s1 - np.floor(s1)
    w_rand = s2 - np.floor(s2)
    h_var = th * (0.70 + h_rand * 0.62) + 0.08
    r_var = tr * (0.72 + w_rand * 0.58)
    r_gnd_m = np.maximum(1.8, r_var * np.maximum(0.0, 1.0 - 0.16 / np.maximum(0.1, 0.72 * h_var)) * 10.0)

    tree_occ = forest_floor >= 0.55
    disk_cache: dict[int, tuple[np.ndarray, np.ndarray]] = {}
    for i in range(total_trees):
        cf = (float(tx[i]) + half_w) / px_w_u - 0.5
        rf = (float(tz[i]) + half_h) / px_h_u - 0.5
        ci = int(round(cf))
        ri = int(round(rf))
        rad_px = max(1, int(round(float(r_gnd_m[i]) / px_m)))
        if rad_px not in disk_cache:
            yy, xx = np.ogrid[-rad_px : rad_px + 1, -rad_px : rad_px + 1]
            dy_idx, dx_idx = np.nonzero(yy * yy + xx * xx <= rad_px * rad_px)
            disk_cache[rad_px] = (dy_idx - rad_px, dx_idx - rad_px)
        dys, dxs = disk_cache[rad_px]
        rr = ri + dys
        cc = ci + dxs
        valid = (rr >= 0) & (rr < mask_h) & (cc >= 0) & (cc < mask_w)
        tree_occ[rr[valid], cc[valid]] = True

    tree_dist_m = distance_transform_edt(~tree_occ) * px_m
    tree_edge_fade = np.where(
        tree_dist_m <= 1.5,
        0.0,
        np.where(tree_dist_m <= 5.5, _smoothstep(1.5, 5.5, tree_dist_m) * 0.6 + 0.4, 1.0),
    )
    ski_cov *= tree_edge_fade.astype(np.float32)

    # Hard exclusion 2: dense forest floor, steep unskied cliffs, and roads
    ski_cov[forest_floor >= 0.55] = 0.0
    ski_cov[(slope_amt > 0.78) & (piste_mask < 0.35)] = 0.0
    ski_cov[is_road] = 0.0

    # Hard exclusion 3: ALL 7 T-bar tracks (centerline + uphill-right +1.1 m, hw 4.5 m)
    tbar_polys: list[list[tuple[float, float]]] = []
    tbar_ids = []
    for lift in lifts_data:
        if lift.get("type") != "t-bar":
            continue
        tbar_ids.append(lift.get("id"))
        pts_raw = lift.get("pylons", [])
        if len(pts_raw) < 2:
            continue
        if pts_raw[0]["pos"][1] > pts_raw[-1]["pos"][1]:
            pts_raw = list(reversed(pts_raw))
        cl = [(float(p["pos"][0]), float(p["pos"][2])) for p in pts_raw]
        tbar_polys.append(cl)
        tbar_polys.append(offset_polyline_uphill_right(cl, 1.1))
    tbar_dist = compute_polylines_dist_m(tbar_polys, 5.5, mask_h, mask_w, width_u, height_u)
    ski_cov[tbar_dist <= 4.5] = 0.0

    # Soften chairlift corridor outside ski_graph routes 48/49
    chair_polys: list[list[tuple[float, float]]] = []
    for lift in lifts_data:
        if lift.get("id") == 0 or lift.get("type") == "chair_lift":
            pts = [(float(p["pos"][0]), float(p["pos"][2])) for p in lift.get("pylons", [])]
            if len(pts) >= 2:
                chair_polys.append(pts)
    chair_dist = compute_polylines_dist_m(chair_polys, 13.0, mask_h, mask_w, width_u, height_u)
    ski_cov[(chair_dist <= 12.0) & (~sg_chair_cov)] *= 0.65

    # Pre-feather mask in Python (~3.45 m) and re-clamp T-bar / tree trunks
    ski_soft = gaussian_filter(ski_cov, sigma=1.15)
    ski_soft[tbar_dist <= 3.2] = 0.0
    ski_soft[tree_dist_m <= 1.0] = 0.0
    ski_soft[ski_soft < 0.015] = 0.0
    ski_soft = np.clip(ski_soft, 0.0, 1.0)

    # Diffuse direction vectors smoothly across feathered halo
    vx_s = gaussian_filter(dir_vx, sigma=3.5)
    vz_s = gaussian_filter(dir_vz, sigma=3.5)
    vlen = np.hypot(vx_s, vz_s)
    dir_x = np.zeros_like(vx_s)
    dir_z = np.zeros_like(vz_s)
    has_dir = vlen > 1e-5
    dir_x[has_dir] = vx_s[has_dir] / vlen[has_dir]
    dir_z[has_dir] = vz_s[has_dir] / vlen[has_dir]

    # Zero direction outside 4-px halo around active pixels for tiny WebP size
    active_halo = binary_dilation(ski_soft > 0.0, iterations=4)
    dir_x[~active_halo] = 0.0
    dir_z[~active_halo] = 0.0

    r_u8 = np.clip(np.round(ski_soft * 255.0), 0, 255).astype(np.uint8)
    g_u8 = _encode_signed_u8(dir_x, 1.0)
    b_u8 = _encode_signed_u8(dir_z, 1.0)

    rgb = np.stack([r_u8, g_u8, b_u8], axis=-1)
    out_path = OUT_DIR / "terrain_carve_mask.png"
    Image.fromarray(rgb, mode="RGB").save(out_path, optimize=True)

    nz_pct = float((r_u8 > 0).mean()) * 100.0
    hi_pct = float((r_u8 >= 180).mean()) * 100.0
    halo_pct = float(active_halo.mean()) * 100.0
    print(
        f"[CARVE-MASK] {out_path} ({mask_w}x{mask_h} RGB, {px_m:.2f}m/px, {out_path.stat().st_size / 1024:.1f} KB) | "
        f"raw={raw_cov_pct:.2f}% -> R>0={nz_pct:.2f}%, R>=180={hi_pct:.2f}%, halo={halo_pct:.2f}% | "
        f"pistes={piste_count} (rev={reversed_count}) | tbars={tbar_ids} | trees={total_trees:,}"
    )

    def sample_mask(x_u: float, z_u: float) -> tuple[float, float, float]:
        c = int(np.clip(round((x_u + half_w) / px_w_u - 0.5), 0, mask_w - 1))
        r = int(np.clip(round((z_u + half_h) / px_h_u - 0.5), 0, mask_h - 1))
        return (float(r_u8[r, c]) / 255.0, (int(g_u8[r, c]) - 128) / 127.0, (int(b_u8[r, c]) - 128) / 127.0)

    routes_by_id = {int(f["id"]): f for f in routes_data["features"]}
    # Spot checks
    c2_pt = routes_by_id[31]["coords"][len(routes_by_id[31]["coords"]) // 2]  # Ч2
    c1_pro = routes_by_id[30]["coords"][len(routes_by_id[30]["coords"]) // 2]  # Ч1
    l1_pylons = lifts_data[1]["pylons"]
    l1_mid = ((l1_pylons[4]["pos"][0] + l1_pylons[5]["pos"][0]) * 0.5, (l1_pylons[4]["pos"][2] + l1_pylons[5]["pos"][2]) * 0.5)
    l8_pylons = lifts_data[8]["pylons"]
    l8_mid = ((l8_pylons[4]["pos"][0] + l8_pylons[5]["pos"][0]) * 0.5, (l8_pylons[4]["pos"][2] + l8_pylons[5]["pos"][2]) * 0.5)
    t_idx = int(np.argmax(forest_floor.ravel()))
    tr_r, tr_c = divmod(t_idx, mask_w)
    # Pick an unskied meadow point far from ski corridors
    unskied_idx = int(np.argmax(((ski_soft == 0.0) & (forest_floor < 0.2)).astype(np.float32) * (distance_transform_edt(ski_soft == 0.0))))
    ur, uc = divmod(unskied_idx, mask_w)
    ux_u = (uc + 0.5) * px_w_u - half_w
    uz_u = (ur + 0.5) * px_h_u - half_h

    checks = [
        ("Ч2 bowl mid", (c2_pt[0], c2_pt[2]), sample_mask(c2_pt[0], c2_pt[2]), ">0.70"),
        ("Ч1 run mid", (c1_pro[0], c1_pro[2]), sample_mask(c1_pro[0], c1_pro[2]), ">0.70"),
        ("T-bar Center mid", l1_mid, sample_mask(*l1_mid), "==0"),
        ("T-bar Center-2 mid", l8_mid, sample_mask(*l8_mid), "==0"),
        ("Dense forest interior", ((tr_c + 0.5) * px_w_u - half_w, (tr_r + 0.5) * px_h_u - half_h), (float(r_u8[tr_r, tr_c]) / 255.0, (int(g_u8[tr_r, tr_c]) - 128) / 127.0, (int(b_u8[tr_r, tr_c]) - 128) / 127.0), "==0"),
        ("Off-piste unskied meadow", (ux_u, uz_u), sample_mask(ux_u, uz_u), "==0"),
    ]
    for label, pos, (rv, gv, bv), exp in checks:
        dmag = math.hypot(gv, bv)
        ok = "OK" if ((exp == "==0" and rv == 0.0) or (exp == ">0.70" and rv > 0.70 and dmag > 0.85)) else "NOTE"
        print(f"  [{ok}] {label}: R={rv:.3f} dir=({gv:+.2f},{bv:+.2f}) |dir|={dmag:.2f} (exp {exp}) at ({pos[0]:.1f}, {pos[1]:.1f})")

    return {"nz_pct": nz_pct, "hi_pct": hi_pct, "halo_pct": halo_pct}


def _fft_band_field(n: int, rng: np.random.Generator, k_lo: float, k_hi: float, aniso_y: float = 1.0) -> np.ndarray:
    """Seamless periodic 2D Gaussian-band noise normalized to zero-mean unit-std."""
    freqs = np.fft.fftfreq(n) * n
    ky, kx = np.meshgrid(freqs * aniso_y, freqs, indexing="ij")
    kr = np.hypot(kx, ky)
    k_mid = 0.5 * (k_lo + k_hi)
    k_sig = max(0.75, 0.42 * (k_hi - k_lo))
    band = np.exp(-0.5 * ((kr - k_mid) / k_sig) ** 2)
    band[0, 0] = 0.0
    band *= (kr >= max(0.9, k_lo * 0.45)) & (kr <= k_hi * 1.45)

    phase = rng.uniform(0.0, 2.0 * math.pi, size=(n, n))
    amp = rng.normal(0.0, 1.0, size=(n, n)) * band
    spec = amp * (np.cos(phase) + 1j * np.sin(phase))
    field = np.fft.ifft2(spec).real.astype(np.float32)
    field -= float(np.mean(field))
    std = float(np.std(field))
    if std > 1e-6:
        field /= std
    return field


def _periodic_voronoi_clumps(
    n: int,
    grid_cells: int,
    rng: np.random.Generator,
    shift_x: int = 0,
    shift_y: int = 0,
) -> np.ndarray:
    """Vectorized periodic Worley/Voronoi cellular snow clumps with full jitter (zero grid look)."""
    pts_x = (np.arange(grid_cells)[None, :] + rng.uniform(0.0, 1.0, size=(grid_cells, grid_cells))).astype(np.float32)
    pts_y = (np.arange(grid_cells)[:, None] + rng.uniform(0.0, 1.0, size=(grid_cells, grid_cells))).astype(np.float32)
    cell_amp = rng.uniform(0.28, 1.0, size=(grid_cells, grid_cells)).astype(np.float32)
    cell_tx = rng.uniform(-0.32, 0.32, size=(grid_cells, grid_cells)).astype(np.float32)
    cell_ty = rng.uniform(-0.32, 0.32, size=(grid_cells, grid_cells)).astype(np.float32)

    coords = (np.arange(n, dtype=np.float32) + 0.5) * (grid_cells / n)
    ix = np.floor(coords).astype(np.int32)
    iy = np.floor(coords).astype(np.int32)

    px = coords[None, :]
    py = coords[:, None]
    ci_x = ix[None, :]
    ci_y = iy[:, None]

    d1 = np.full((n, n), 1e9, dtype=np.float32)
    d2 = np.full((n, n), 1e9, dtype=np.float32)
    best_amp = np.ones((n, n), dtype=np.float32)
    best_tilt = np.zeros((n, n), dtype=np.float32)

    for oy in (-1, 0, 1):
        ny = (ci_y + oy) % grid_cells
        wrap_y = (ci_y + oy) - ny
        for ox in (-1, 0, 1):
            nx = (ci_x + ox) % grid_cells
            wrap_x = (ci_x + ox) - nx
            fx = pts_x[ny, nx] + wrap_x
            fy = pts_y[ny, nx] + wrap_y
            dx = px - fx
            dy = py - fy
            d = np.hypot(dx, dy)

            m1 = d < d1
            d2 = np.where(m1, d1, np.minimum(d2, d))
            d1 = np.where(m1, d, d1)
            if np.any(m1):
                best_amp = np.where(m1, cell_amp[ny, nx], best_amp)
                tilt = cell_tx[ny, nx] * dx + cell_ty[ny, nx] * dy
                best_tilt = np.where(m1, tilt, best_tilt)

    edge = np.clip((d2 - d1) / 0.38, 0.0, 1.0)
    dome = np.power(np.clip(1.0 - d1 * 1.15, 0.0, 1.0), 0.85) * best_amp
    clump = (dome * (0.40 + 0.60 * edge) + best_tilt * edge * 0.30).astype(np.float32)
    if shift_x or shift_y:
        clump = np.roll(np.roll(clump, shift_y, axis=0), shift_x, axis=1)
    return np.clip(clump, 0.0, 1.0)


def generate_snow_grain(tile_px: int = 256, tile_m: float = 7.5, supersample: int = 2) -> None:
    """Bake crisp granular chopped snow / diorama flock normal + clump AO map (RGB)."""
    n_hi = tile_px * supersample
    rng = np.random.default_rng(20261230)

    # Three non-harmonic full-jitter cellular scales with offsets (zero square lattice artifacts)
    coarse_clumps = _periodic_voronoi_clumps(n_hi, grid_cells=13, rng=rng, shift_x=37, shift_y=91)
    med_clumps = _periodic_voronoi_clumps(n_hi, grid_cells=27, rng=rng, shift_x=153, shift_y=64)
    fine_crumbs = _periodic_voronoi_clumps(n_hi, grid_cells=49, rng=rng, shift_x=88, shift_y=211)

    # Irregular patchy clustering so clumps gather naturally into pushed-crud pockets
    cluster_raw = _fft_band_field(n_hi, rng, k_lo=2.0, k_hi=5.0, aniso_y=0.90)
    cluster_mod = np.clip(0.75 + 0.28 * cluster_raw, 0.35, 1.18)

    clump_h = np.clip((coarse_clumps * 0.36 + med_clumps * 0.36) * cluster_mod + fine_crumbs * 0.28, 0.0, 1.0).astype(np.float32)

    # Periodic central-difference slope in normalized tile units (units: H_unit / tile_len)
    dx_t = 1.0 / n_hi
    dh_du = (np.roll(clump_h, -1, axis=1) - np.roll(clump_h, 1, axis=1)) / (2.0 * dx_t)
    dh_dv = (np.roll(clump_h, -1, axis=0) - np.roll(clump_h, 1, axis=0)) / (2.0 * dx_t)

    if supersample > 1:
        def _down(a: np.ndarray) -> np.ndarray:
            return a.reshape(tile_px, supersample, tile_px, supersample).mean(axis=(1, 3))
        dh_du = _down(dh_du)
        dh_dv = _down(dh_dv)
        clump_h = _down(clump_h)

    max_slope = max(float(np.percentile(np.maximum(np.abs(dh_du), np.abs(dh_dv)), 99.5)), 1e-4)
    r_u8 = _encode_signed_u8(dh_du, max_slope)
    g_u8 = _encode_signed_u8(dh_dv, max_slope)
    b_u8 = np.clip(np.round(clump_h * 255.0), 0, 255).astype(np.uint8)

    _check_periodic_edges("grain.R", r_u8)
    _check_periodic_edges("grain.G", g_u8)
    _check_periodic_edges("grain.B", b_u8)

    rgb = np.stack([r_u8, g_u8, b_u8], axis=-1)
    out_path = OUT_DIR / "terrain_snow_grain.png"
    Image.fromarray(rgb, mode="RGB").save(out_path, optimize=True)
    print(
        f"[SNOW-GRAIN] Saved {out_path} ({tile_px}x{tile_px} RGB, tile={tile_m:.1f}m, "
        f"{out_path.stat().st_size / 1024:.1f} KB, max_slope={max_slope:.2f})"
    )


def _generate_chaotic_periodic_curve(
    rng: np.random.Generator,
    n_tiles: int,
    samples_per_tile: int,
    max_amp: float,
    smooth_len: float,
) -> np.ndarray:
    """Build a non-periodic-looking periodic displacement delta(s) over s in [0, n_tiles)."""
    n_pts = n_tiles * samples_per_tile
    s = np.linspace(0.0, float(n_tiles), n_pts, endpoint=False, dtype=np.float64)
    y = np.zeros(n_pts, dtype=np.float64)

    n_harm = int(rng.integers(7, 10))
    min_k = max(1, int(round(0.45 * n_tiles)))
    max_k = max(min_k + 4, int(round(3.2 * n_tiles)))
    chosen_k = rng.choice(np.arange(min_k, max_k + 1), size=min(n_harm, max_k - min_k + 1), replace=False)
    for k in chosen_k:
        cyc_per_tile = k / n_tiles
        w = 1.0 / (0.65 + (cyc_per_tile / smooth_len) ** 1.35)
        amp = float(rng.uniform(0.35, 1.0)) * w
        phase = float(rng.uniform(0.0, 2.0 * math.pi))
        y += amp * np.sin(2.0 * math.pi * k * s / n_tiles + phase)

    y -= np.mean(y)
    std = float(np.std(y))
    if std > 1e-8:
        y /= std

    env_k1 = max(1, int(rng.integers(1, max(2, n_tiles + 1))))
    env_k2 = max(1, int(rng.integers(env_k1 + 1, max(env_k1 + 2, n_tiles * 2))))
    p1 = float(rng.uniform(0.0, 2.0 * math.pi))
    p2 = float(rng.uniform(0.0, 2.0 * math.pi))
    env = (
        0.55
        + 0.30 * np.sin(2.0 * math.pi * env_k1 * s / n_tiles + p1)
        + 0.22 * np.cos(2.0 * math.pi * env_k2 * s / n_tiles + p2)
    )
    y *= np.clip(env, 0.14, 1.15)

    peak = float(np.max(np.abs(y)))
    if peak > 1e-8:
        target_amp = max_amp * float(rng.uniform(0.68, 1.0))
        y *= target_amp / peak
    return y


def _generate_periodic_envelope(
    rng: np.random.Generator,
    n_tiles: int,
    samples_per_tile: int,
    lo: float,
    hi: float,
    sharp: bool = False,
) -> np.ndarray:
    """Periodic along-curve visibility envelope so swaths/scuffs emerge and fade naturally."""
    n_pts = n_tiles * samples_per_tile
    s = np.linspace(0.0, float(n_tiles), n_pts, endpoint=False, dtype=np.float64)
    val = np.zeros(n_pts, dtype=np.float64)
    for mult in (1, 2, 3):
        k = int(rng.integers(max(1, n_tiles * (mult - 1) + 1), max(2, n_tiles * mult + 1)))
        ph = float(rng.uniform(0.0, 2.0 * math.pi))
        val += np.sin(2.0 * math.pi * k * s / n_tiles + ph) / mult
    val -= float(np.mean(val))
    std = float(np.std(val))
    if std > 1e-6:
        val /= std
    if sharp:
        # Intermittently visible over ~35-55% of arc length for broken scuffs
        return _smoothstep(0.05, 0.65, val.astype(np.float32))
    t = np.clip(0.5 + 0.36 * val, 0.0, 1.0)
    return (lo + (hi - lo) * t).astype(np.float32)


def _eval_skidded_swath_profile(
    signed_d: np.ndarray,
    curv_sign: np.ndarray,
    hw_swath: np.ndarray,
    depth: float,
    berm_h: float,
    berm_w: float,
    vis: np.ndarray,
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Wide asymmetric skidded turn swath: shallow scraped interior + smooth outer pushed-crud berm.

    Evaluates left and right berms independently weighted by curvature polarity so inflection
    points cross zero smoothly with zero stair-step notches.
    """
    a = np.abs(signed_d)
    h = np.zeros_like(a, dtype=np.float32)
    st = np.zeros_like(a, dtype=np.float32)
    cut = np.zeros_like(a, dtype=np.float32)

    # Shallow softly-cambered scraped floor
    inner = hw_swath * 0.62
    in_floor = a <= hw_swath
    if np.any(in_floor):
        t = np.clip((a[in_floor] - inner[in_floor]) / np.maximum(hw_swath[in_floor] - inner[in_floor], 0.05), 0.0, 1.0)
        camber = 1.0 - t * t * (3.0 - 2.0 * t)
        floor_shape = 0.86 + 0.14 * np.cos(np.clip(a[in_floor] / np.maximum(hw_swath[in_floor], 0.05), 0.0, 1.0) * math.pi)
        w = camber * floor_shape
        h[in_floor] -= depth * w
        st[in_floor] -= 0.72 * w
        cut[in_floor] = np.maximum(cut[in_floor], w * 0.75)

    # Continuous left/right outer berm weights (fade smoothly to base lip at inflection points)
    pos_w = 0.35 + 0.65 * np.clip(curv_sign, 0.0, 1.0)
    neg_w = 0.35 + 0.65 * np.clip(-curv_sign, 0.0, 1.0)
    b_center = hw_swath * 0.94 + berm_w * 0.25

    for edge_dist, side_w in ((np.abs(signed_d - b_center), pos_w), (np.abs(signed_d + b_center), neg_w)):
        in_berm = edge_dist < berm_w
        if np.any(in_berm):
            u = edge_dist[in_berm] / berm_w
            bell = 1.0 - u * u * (3.0 - 2.0 * u)
            bell = (bell * bell) * side_w[in_berm]
            h[in_berm] += berm_h * bell
            st[in_berm] += 0.76 * bell
            cut[in_berm] = np.maximum(cut[in_berm], bell * 0.60)

    return h * vis, st * vis, cut * vis


def _eval_scuff_profile(
    d_m: np.ndarray,
    w_flat: float,
    w_bevel: float,
    w_rim: float,
    depth: float,
    rim_h: float,
    vis: np.ndarray,
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Very faint, shallow flat-bottomed brushed ski-edge scuff."""
    outer = w_flat + w_bevel
    outer_end = outer + w_rim
    h = np.zeros_like(d_m, dtype=np.float32)
    st = np.zeros_like(d_m, dtype=np.float32)
    cut = np.zeros_like(d_m, dtype=np.float32)

    in_f = d_m <= w_flat
    h[in_f] = -depth
    st[in_f] = -0.26
    cut[in_f] = 0.38

    in_b = (d_m > w_flat) & (d_m < outer)
    if np.any(in_b):
        t = (d_m[in_b] - w_flat) / w_bevel
        sm = t * t * (3.0 - 2.0 * t)
        h[in_b] = -depth + (depth + rim_h) * sm
        st[in_b] = -0.26 * (1.0 - sm)
        cut[in_b] = 0.38 * (1.0 - sm * 0.3)

    in_r = (d_m >= outer) & (d_m < outer_end)
    if np.any(in_r):
        r = (d_m[in_r] - outer) / w_rim
        sm = r * r * (3.0 - 2.0 * r)
        h[in_r] = rim_h * (1.0 - sm)
        st[in_r] = 0.14 * (1.0 - sm)

    return h * vis, st * vis, cut * vis


def _build_periodic_skied_layer(
    m_count: int,
    q_tilt: int,
    rng: np.random.Generator,
    n_hi: int,
    tile_m: float,
    mode: str,
    min_sep_m: float,
) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Rasterize one seamless periodic skidded-swath or broken-scuff layer."""
    assert m_count % 2 == 0 and q_tilt % 2 == 0, "M and q must both be even for clean seam wrapping"

    g = math.gcd(m_count, abs(q_tilt)) if q_tilt != 0 else m_count
    n_loops = g
    loop_tiles = m_count // g
    samples_per_tile = 96

    tilt_len = math.hypot(q_tilt / m_count, 1.0)
    mean_sep_x = 1.0 / m_count
    mean_perp_m = (mean_sep_x / tilt_len) * tile_m
    assert mean_perp_m > min_sep_m * 1.02, f"Spacing too tight: {mean_perp_m:.2f}m <= {min_sep_m:.2f}m"

    min_sep_x = (min_sep_m / tile_m) * tilt_len
    raw_max_amp = max(0.02, (mean_sep_x - min_sep_x * 0.50) * 0.96)

    deltas = np.zeros((m_count, samples_per_tile), dtype=np.float64)
    vis_env = np.ones((m_count, samples_per_tile), dtype=np.float32)
    is_scuff = mode in ("scuff_ski", "scuff_single")
    for loop_id in range(n_loops):
        loop_disp = _generate_chaotic_periodic_curve(
            rng,
            n_tiles=loop_tiles,
            samples_per_tile=samples_per_tile,
            max_amp=raw_max_amp,
            smooth_len=1.55 if not is_scuff else 1.75,
        )
        loop_vis = _generate_periodic_envelope(
            rng,
            n_tiles=loop_tiles,
            samples_per_tile=samples_per_tile,
            lo=0.15,
            hi=1.0,
            sharp=is_scuff,
        )
        for t in range(loop_tiles):
            k_slot = (loop_id + t * q_tilt) % m_count
            deltas[k_slot] = loop_disp[t * samples_per_tile : (t + 1) * samples_per_tile]
            vis_env[k_slot] = loop_vis[t * samples_per_tile : (t + 1) * samples_per_tile]

    # Relax adjacent curves to avoid hard bunching
    for _ in range(32):
        nxt = np.roll(deltas, -1, axis=0)
        gap = mean_sep_x + nxt - deltas
        deficit = np.maximum(0.0, min_sep_x - gap)
        if float(np.max(deficit)) < 1e-6:
            break
        push = deficit * 0.42
        deltas -= push
        deltas += np.roll(push, 1, axis=0)
        prev_y = np.empty_like(deltas)
        next_y = np.empty_like(deltas)
        prev_y[:, 1:] = deltas[:, :-1]
        next_y[:, :-1] = deltas[:, 1:]
        prev_y[:, 0] = deltas[(np.arange(m_count) - q_tilt) % m_count, -1]
        next_y[:, -1] = deltas[(np.arange(m_count) + q_tilt) % m_count, 0]
        deltas = 0.25 * prev_y + 0.50 * deltas + 0.25 * next_y

    y_samp = np.arange(samples_per_tile, dtype=np.float64) / samples_per_tile
    seg_ax_l, seg_ay_l, seg_bx_l, seg_by_l, seg_curv_l, seg_csgn_l, seg_vis_l = [], [], [], [], [], [], []
    for k in range(m_count):
        k_next_seam = (k + q_tilt) % m_count
        k_prev_seam = (k - q_tilt) % m_count
        x_pts = (k + q_tilt * y_samp) / m_count + deltas[k]
        x_end = (k + q_tilt * 1.0) / m_count + deltas[k_next_seam, 0]

        prev_d = np.empty_like(deltas[k])
        next_d = np.empty_like(deltas[k])
        prev_d[1:] = deltas[k, :-1]
        prev_d[0] = deltas[k_prev_seam, -1]
        next_d[:-1] = deltas[k, 1:]
        next_d[-1] = deltas[k_next_seam, 0]
        curv_signed = (next_d - 2.0 * deltas[k] + prev_d) * (samples_per_tile * samples_per_tile)
        # Smooth curvature along arc to prevent junction steps in outer snow berms
        for _ in range(3):
            cs_p = np.roll(curv_signed, 1)
            cs_n = np.roll(curv_signed, -1)
            curv_signed = 0.25 * cs_p + 0.50 * curv_signed + 0.25 * cs_n
        curv_scale = max(float(np.percentile(np.abs(curv_signed), 95)), 1e-4)
        curv_norm = np.clip(np.abs(curv_signed) / curv_scale, 0.0, 1.0)
        curv_sgn = np.tanh(curv_signed / (curv_scale * 0.45))

        ax = x_pts
        ay = y_samp
        bx = np.empty_like(ax)
        by = np.empty_like(ay)
        bx[:-1] = x_pts[1:]
        by[:-1] = y_samp[1:]
        bx[-1] = x_end
        by[-1] = 1.0

        seg_ax_l.append(ax % 1.0)
        seg_ay_l.append(ay)
        seg_bx_l.append(ax % 1.0 + (bx - ax))
        seg_by_l.append(by)
        seg_curv_l.append(curv_norm)
        seg_csgn_l.append(curv_sgn)
        seg_vis_l.append(vis_env[k])

    seg_ax = np.concatenate(seg_ax_l).astype(np.float32)
    seg_ay = np.concatenate(seg_ay_l).astype(np.float32)
    seg_vx = (np.concatenate(seg_bx_l) - np.concatenate(seg_ax_l)).astype(np.float32)
    seg_vy = (np.concatenate(seg_by_l) - np.concatenate(seg_ay_l)).astype(np.float32)
    seg_ab2 = np.maximum(seg_vx * seg_vx + seg_vy * seg_vy, 1e-10)
    seg_curv = np.concatenate(seg_curv_l).astype(np.float32)
    seg_csgn = np.concatenate(seg_csgn_l).astype(np.float32)
    seg_vis = np.concatenate(seg_vis_l).astype(np.float32)

    if mode == "swath":
        max_r_m = 1.05 + 0.85 + 0.25
    elif mode == "scuff_ski":
        max_r_m = 0.22 + 0.075 + 0.06 + 0.055 + 0.06
    else:
        max_r_m = 0.075 + 0.06 + 0.055 + 0.06

    max_r_u = max_r_m / tile_m
    pad_u = max_r_u + 0.015

    best_abs_d = np.full((n_hi, n_hi), max_r_m + 1.0, dtype=np.float32)
    best_signed_d = np.zeros((n_hi, n_hi), dtype=np.float32)
    best_curv = np.zeros((n_hi, n_hi), dtype=np.float32)
    best_csgn = np.ones((n_hi, n_hi), dtype=np.float32)
    best_vis = np.zeros((n_hi, n_hi), dtype=np.float32)

    xs = (np.arange(n_hi, dtype=np.float32) + 0.5) / n_hi
    ys = (np.arange(n_hi, dtype=np.float32) + 0.5) / n_hi
    y_min_s = np.minimum(seg_ay, seg_ay + seg_vy)
    y_max_s = np.maximum(seg_ay, seg_ay + seg_vy)

    row_step = 32
    seg_chunk = 64
    for r0 in range(0, n_hi, row_step):
        r1 = min(n_hi, r0 + row_step)
        py_strip = ys[r0:r1]
        y_lo = float(py_strip[0]) - pad_u
        y_hi = float(py_strip[-1]) + pad_u

        ov0 = (y_max_s >= y_lo) & (y_min_s <= y_hi)
        ov_m = ((y_max_s - 1.0) >= y_lo) & ((y_min_s - 1.0) <= y_hi)
        ov_p = ((y_max_s + 1.0) >= y_lo) & ((y_min_s + 1.0) <= y_hi)
        active_idx = np.nonzero(ov0 | ov_m | ov_p)[0]

        sub_ad = best_abs_d[r0:r1]
        sub_sd = best_signed_d[r0:r1]
        sub_cv = best_curv[r0:r1]
        sub_cs = best_csgn[r0:r1]
        sub_vi = best_vis[r0:r1]
        rr_g, cc_g = np.meshgrid(np.arange(r1 - r0), np.arange(n_hi), indexing="ij")

        for s0 in range(0, len(active_idx), seg_chunk):
            ids = active_idx[s0 : s0 + seg_chunk]
            ax_c = seg_ax[ids][:, None, None]
            ay_c = seg_ay[ids][:, None, None]
            vx_c = seg_vx[ids][:, None, None]
            vy_c = seg_vy[ids][:, None, None]
            ab2_c = seg_ab2[ids][:, None, None]

            dx = (xs[None, None, :] - ax_c + 0.5) % 1.0 - 0.5
            dy = (py_strip[None, :, None] - ay_c + 0.5) % 1.0 - 0.5
            t = np.clip((dx * vx_c + dy * vy_c) / ab2_c, 0.0, 1.0)
            rx = dx - t * vx_c
            ry = dy - t * vy_c
            d_m = np.hypot(rx, ry) * tile_m

            # Signed cross-track distance using segment tangent cross residual
            cross = rx * (-vy_c) + ry * vx_c
            sgn = np.where(cross >= 0.0, 1.0, -1.0).astype(np.float32)

            local_i = np.argmin(d_m, axis=0)
            d_min = d_m[local_i, rr_g, cc_g]
            better = d_min < sub_ad
            if np.any(better):
                li_b = local_i[better]
                sub_ad[better] = d_min[better]
                sub_sd[better] = d_min[better] * sgn[local_i, rr_g, cc_g][better]
                sub_cv[better] = seg_curv[ids][li_b]
                sub_cs[better] = seg_csgn[ids][li_b]
                sub_vi[better] = seg_vis[ids][li_b]

    if mode == "swath":
        hw_swath = (0.55 + 0.45 * best_curv).astype(np.float32)
        berm_h = float(rng.uniform(0.15, 0.23))
        depth = float(rng.uniform(0.24, 0.34))
        berm_w = float(rng.uniform(0.48, 0.80))
        return _eval_skidded_swath_profile(best_signed_d, best_csgn, hw_swath, depth, berm_h, berm_w, best_vis)

    if mode == "scuff_ski":
        a_ski = np.abs(best_abs_d - 0.22)
        return _eval_scuff_profile(a_ski, w_flat=0.075, w_bevel=0.06, w_rim=0.055, depth=0.17, rim_h=0.04, vis=best_vis)

    return _eval_scuff_profile(best_abs_d, w_flat=0.080, w_bevel=0.065, w_rim=0.06, depth=0.15, rim_h=0.035, vis=best_vis)


def generate_carve_tracks(tile_px: int = 512, tile_m: float = 32.0, supersample: int = 2) -> None:
    """Bake seamless skied-out Mount Trostian snow tile (RGB, flipY=false, 32 m).

    Channels:
      R: dH/du_tex across flow axis (128 = 0.0)
      G: dH/dv_tex along flow axis (128 = 0.0)
      B: scraped-vs-crud surface state (128 = neutral, <128 scraped smooth, >128 pushed crud berm)
    """
    n_hi = tile_px * supersample
    rng = np.random.default_rng(20261228)

    # 1. Base uneven skied-crud modulation field (subtle irregular pushed-snow mounds)
    mound = _fft_band_field(n_hi, rng, k_lo=3.0, k_hi=7.5, aniso_y=0.70)
    mound = np.clip(mound * 0.48, -1.0, 1.0)
    h_comp = (0.14 * mound).astype(np.float32)
    s_comp = (0.32 * mound).astype(np.float32)

    # 2. Broad shallow skidded turn swaths (oldest -> newest)
    layers = [
        ("S0 wide swath (-18 deg)",  6, -2, "swath",        2.55, 0.58),
        ("S1 wide swath (+18 deg)",  6,  2, "swath",        2.55, 0.70),
        ("S2 wide swath (-22 deg)",  6, -2, "swath",        2.55, 0.80),
        ("S3 wide swath (0 deg)",    8,  0, "swath",        2.35, 0.92),
        # 3. Faint shallow broken brushed ski-edge scuffs
        ("E0 faint scuff (+14 deg)", 8,  2, "scuff_ski",    2.20, 0.65),
        ("E1 faint scuff (0 deg)",   8,  0, "scuff_ski",    2.20, 0.78),
        ("E2 faint single (-18 deg)",6, -2, "scuff_single", 2.40, 0.72),
    ]

    for label, m_cnt, q_tilt, mode, min_sep, freshness in layers:
        lh, ls, lcut = _build_periodic_skied_layer(m_cnt, q_tilt, rng, n_hi, tile_m, mode, min_sep)
        # Soft chronological overwrite so newer turns brush gently over older ones
        h_comp = h_comp * (1.0 - lcut * 0.55) + lh * freshness
        s_comp = s_comp * (1.0 - lcut * 0.58) + ls * freshness
        print(f"  [SKIED-LAYER] {label}: scraped={(ls < -0.1).mean()*100:.1f}%, crud={(ls > 0.1).mean()*100:.1f}%")

    # Periodic central-difference slope in H_unit / meter
    dx_m = tile_m / n_hi
    dh_du = (np.roll(h_comp, -1, axis=1) - np.roll(h_comp, 1, axis=1)) / (2.0 * dx_m)
    dh_dv = (np.roll(h_comp, -1, axis=0) - np.roll(h_comp, 1, axis=0)) / (2.0 * dx_m)

    if supersample > 1:
        def _down(a: np.ndarray) -> np.ndarray:
            return a.reshape(tile_px, supersample, tile_px, supersample).mean(axis=(1, 3))
        dh_du = _down(dh_du)
        dh_dv = _down(dh_dv)
        s_comp = _down(s_comp)

    s_comp = np.clip(s_comp, -1.0, 1.0)
    p997 = float(np.percentile(np.maximum(np.abs(dh_du), np.abs(dh_dv)), 99.7))
    max_slope = max(6.0, p997 * 1.15)
    print(
        f"  [SKIED-SLOPE] du=[{float(dh_du.min()):.2f}, {float(dh_du.max()):.2f}] "
        f"dv=[{float(dh_dv.min()):.2f}, {float(dh_dv.max()):.2f}] p99.7={p997:.2f} -> norm=+/-{max_slope:.2f}"
    )

    r_u8 = _encode_signed_u8(dh_du, max_slope)
    g_u8 = _encode_signed_u8(dh_dv, max_slope)
    b_u8 = _encode_signed_u8(s_comp, 1.0)

    _check_periodic_edges("tracks.R", r_u8)
    _check_periodic_edges("tracks.G", g_u8)
    _check_periodic_edges("tracks.B", b_u8)

    rgb = np.stack([r_u8, g_u8, b_u8], axis=-1)
    out_path = OUT_DIR / "terrain_carve_tracks.png"
    Image.fromarray(rgb, mode="RGB").save(out_path, optimize=True)
    scraped_pct = float((b_u8 < 110).mean()) * 100.0
    crud_pct = float((b_u8 > 146).mean()) * 100.0
    print(
        f"[CARVE-TRACKS] Saved {out_path} ({tile_px}x{tile_px} RGB, tile={tile_m:.1f}m, "
        f"{out_path.stat().st_size / 1024:.1f} KB, scraped={scraped_pct:.1f}%, crud={crud_pct:.1f}%)"
    )


def generate_snow_detail(tile_px: int = 256) -> None:
    """Bake seamless periodic broad rounded ungroomed Carpathian mogul field (RGB)."""
    rng = np.random.default_rng(20261229)
    # Slightly tighter harmonic band for slightly smaller natural rolling hills
    h_raw = _fft_band_field(tile_px, rng, k_lo=2.8, k_hi=6.4, aniso_y=0.80)
    lo, hi = float(np.percentile(h_raw, 2.5)), float(np.percentile(h_raw, 97.5))
    ht = np.clip((h_raw - lo) / max(hi - lo, 1e-5), 0.0, 1.0)
    h_mogul = ht * ht * (3.0 - 2.0 * ht)

    dx_t = 1.0 / tile_px
    dh_du = (np.roll(h_mogul, -1, axis=1) - np.roll(h_mogul, 1, axis=1)) / (2.0 * dx_t)
    dh_dv = (np.roll(h_mogul, -1, axis=0) - np.roll(h_mogul, 1, axis=0)) / (2.0 * dx_t)
    max_slope = max(float(np.max(np.abs(dh_du))), float(np.max(np.abs(dh_dv))), 1e-4)

    r_u8 = _encode_signed_u8(dh_du, max_slope)
    g_u8 = _encode_signed_u8(dh_dv, max_slope)
    b_u8 = np.clip(np.round(h_mogul * 255.0), 0, 255).astype(np.uint8)

    _check_periodic_edges("detail.R", r_u8)
    _check_periodic_edges("detail.G", g_u8)
    _check_periodic_edges("detail.B", b_u8)

    rgb = np.stack([r_u8, g_u8, b_u8], axis=-1)
    out_path = OUT_DIR / "terrain_snow_detail.png"
    Image.fromarray(rgb, mode="RGB").save(out_path, optimize=True)
    print(
        f"[SNOW-DETAIL] Saved {out_path} ({tile_px}x{tile_px} RGB, "
        f"{out_path.stat().st_size / 1024:.1f} KB, max_slope={max_slope:.2f})"
    )


def main() -> None:
    import argparse

    parser = argparse.ArgumentParser(description="Generate High-graphics carved snow textures.")
    parser.add_argument("--tracks-res", type=int, default=512, choices=(512, 1024), help="Track tile resolution.")
    parser.add_argument("--tile-m", type=float, default=32.0, help="Physical tile span in meters for track tile.")
    parser.add_argument("--detail-res", type=int, default=256, choices=(256, 512), help="Snow detail tile resolution.")
    parser.add_argument("--grain-res", type=int, default=256, choices=(256, 512), help="Snow grain tile resolution.")
    parser.add_argument("--skip-mask", action="store_true", help="Skip regenerating terrain_carve_mask.png.")
    parser.add_argument("--skip-detail", action="store_true", help="Skip regenerating terrain_snow_detail.png.")
    parser.add_argument("--skip-grain", action="store_true", help="Skip regenerating terrain_snow_grain.png.")
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    if not args.skip_mask:
        generate_carve_mask()
    generate_carve_tracks(tile_px=args.tracks_res, tile_m=args.tile_m, supersample=2)
    if not args.skip_detail:
        generate_snow_detail(tile_px=args.detail_res)
    if not args.skip_grain:
        generate_snow_grain(tile_px=args.grain_res, tile_m=7.5, supersample=2)


if __name__ == "__main__":
    main()
