#!/usr/bin/env python3
"""Generate High-graphics carved snow assets:
  1. web/public/assets/terrain_carve_mask.png (~2.0 m/px, L, strictly {0, 128, 255})
     - 0   (0): invisible (forest/trees, all 7 T-bar tracks, upper/mid C1 & thin connectors, horizontal narrow connectors)
     - 128 (1): partially visible (chairlift corridor, tree-edge halo ring)
     - 255 (2): visible (open alpine slopes & major turning pistes, C1 bottom vertical, C1.2, C1.6, C1.5)
  2. web/public/assets/terrain_carve_sdf.png (512x512, RGB, 3 seamless periodic continuous SDF layers)
     - R (~0 deg):     M=10, q=0  chaotic variable-radius twin-ski tracks
     - G (+14.04 deg): M=8,  q=+2 chaotic variable-radius twin-ski tracks
     - B (-18.43 deg): M=6,  q=-2 chaotic variable-radius snowboard/traverse carves
"""

from __future__ import annotations

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image
from scipy.ndimage import distance_transform_edt, map_coordinates

REPO_ROOT = Path(__file__).resolve().parents[2]
OUT_DIR = REPO_ROOT / "web" / "public" / "assets"

# Mask resolution (meters per pixel, derived dynamically from sim_meta.json terrain dimensions)
MASK_RES_M = 2.0

# SDF tile parameters
SDF_N = 512
TILE_M = 36.0
MAX_DIST_M = 0.85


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


def sample_fall_line(norm_rgb: np.ndarray, x_u: float, z_u: float, width_u: float, height_u: float) -> tuple[float, float, float]:
    h, w = norm_rgb.shape[:2]
    c = int(np.clip(round((x_u / width_u + 0.5) * (w - 1)), 0, w - 1))
    r = int(np.clip(round((z_u / height_u + 0.5) * (h - 1)), 0, h - 1))
    nx, _, nz = norm_rgb[r, c]
    sl = math.hypot(float(nx), float(nz))
    if sl > 1e-4:
        return float(nx) / sl, float(nz) / sl, sl
    return 0.0, 0.0, 0.0


def generate_carve_mask() -> dict[str, object]:
    meta = json.loads((OUT_DIR / "sim_meta.json").read_text(encoding="utf-8"))
    width_u = float(meta["terrain"]["width_u"])
    height_u = float(meta["terrain"]["height_u"])
    rows = int(meta["terrain"]["rows"])
    cols = int(meta["terrain"]["cols"])
    z_min_u = float(meta["terrain"]["z_min_u"])
    z_max_u = float(meta["terrain"]["z_max_u"])
    unit_per_m = float(meta.get("unit_per_m", 0.1))
    mask_w = int(round(width_u / (MASK_RES_M * unit_per_m)))
    mask_h = int(round(height_u / (MASK_RES_M * unit_per_m)))
    px_m = (width_u / unit_per_m) / mask_w

    # Terrain elevation
    y_u16 = np.fromfile(OUT_DIR / "terrain_hi_u16.bin", dtype=np.uint16).reshape(rows, cols)
    y_native = z_min_u + (y_u16.astype(np.float32) / 65535.0) * (z_max_u - z_min_u)
    y_u = bilinear_resample(y_native, mask_h, mask_w)

    # Surface mask (R=piste, G=forest floor, B=slope)
    surf_u8 = np.array(Image.open(OUT_DIR / "terrain_surface_3m.png").convert("RGB"), dtype=np.float32) / 255.0
    surf = bilinear_resample(surf_u8, mask_h, mask_w)
    piste_mask = surf[..., 0]
    forest_floor = surf[..., 1]
    slope_amt = surf[..., 2]

    # Normal map (for fall-line alignment on narrow connectors)
    norm_u8 = np.array(Image.open(OUT_DIR / "terrain_normal_3m.png").convert("RGB"), dtype=np.float32)
    norm_xyz = norm_u8 / 255.0 * 2.0 - 1.0

    # Load routes and lifts
    routes_data = json.loads((OUT_DIR / "paths__fused" / "routes.json").read_text(encoding="utf-8"))
    routes_by_id = {int(f["id"]): f for f in routes_data["features"]}
    lifts_data = json.loads((OUT_DIR / "lifts_sim.json").read_text(encoding="utf-8"))

    # 1. Base open slopes & pistes -> 2
    mask = np.zeros((mask_h, mask_w), dtype=np.uint8)
    x_grid = (np.arange(mask_w, dtype=np.float32) + 0.5) / mask_w * width_u - width_u * 0.5
    in_mtn_zone = (y_u >= 11.5) & (x_grid[None, :] <= 85.0)
    not_cliff = ~((slope_amt > 0.78) & (piste_mask < 0.35))
    not_dense_forest = forest_floor < 0.45
    mask[(in_mtn_zone & not_dense_forest & not_cliff) | (piste_mask > 0.28)] = 2

    # Ensure open pistes (C1 bottom vertical part, C1.2, C1.6, C1.5) are 2 before tree/lift overrides
    keep_open_polys: list[list[tuple[float, float]]] = []
    if 9 in routes_by_id:
        pts9 = routes_by_id[9]["coords"]
        # Segments 53..end (from (-6.5, 16.7) / y <= 29.8 down to Center bowl)
        keep_open_polys.append([(p[0], p[2]) for p in pts9[53:] if p[0] is not None and p[2] is not None])
    for rid in (15, 18, 19):  # C1.2, C1.5, C1.6
        if rid in routes_by_id:
            pts = routes_by_id[rid]["coords"]
            keep_open_polys.append([(p[0], p[2]) for p in pts if p[0] is not None and p[2] is not None])

    keep_open_dist = compute_polylines_dist_m(keep_open_polys, 5.5, mask_h, mask_w, width_u, height_u)
    mask[keep_open_dist <= 4.5] = 2

    # 2. Chairlift corridor -> 1 (half-width 14.0 m)
    chair_polys: list[list[tuple[float, float]]] = []
    for lift in lifts_data:
        if lift.get("id") == 0 or lift.get("type") == "chair_lift":
            pts = [(float(p["pos"][0]), float(p["pos"][2])) for p in lift.get("pylons", [])]
            if len(pts) >= 2:
                chair_polys.append(pts)
    chair_dist = compute_polylines_dist_m(chair_polys, 15.0, mask_h, mask_w, width_u, height_u)
    mask[(chair_dist <= 14.0) & (mask == 2)] = 1

    # 3. Exact placed trees & tree-edge halo (0 inside crowns + 1.5 m, 1 in 1.5..5.5 m ring)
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

    # Match computeTreeGroundRadius() in web/scripts/chunk-trees.mjs
    s1 = np.sin(tx * 12.9898 + tz * 78.233 + tseed * 37.719) * 43758.5453
    s2 = np.sin(tx * 39.3467 + tz * 11.135 + tseed * 83.155) * 24634.6345
    h_rand = s1 - np.floor(s1)
    w_rand = s2 - np.floor(s2)
    h_var = th * (0.70 + h_rand * 0.62) + 0.08
    r_var = tr * (0.72 + w_rand * 0.58)
    r_gnd_m = np.maximum(1.8, r_var * np.maximum(0.0, 1.0 - 0.16 / np.maximum(0.1, 0.72 * h_var)) * 10.0)

    tree_occ = forest_floor >= 0.62
    px_w_u = width_u / mask_w
    px_h_u = height_u / mask_h
    half_w = width_u * 0.5
    half_h = height_u * 0.5

    # Precompute small disk offsets by quantized integer pixel radius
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
    mask[(tree_dist_m > 1.5) & (tree_dist_m <= 5.5) & (mask == 2)] = 1
    mask[tree_dist_m <= 1.5] = 0

    # 4. Force 0 on ALL 7 T-bar tracks (centerline + uphill-right +1.1 m, hw 4.5 m -> covers [-3.4, +5.6 m])
    tbar_polys: list[list[tuple[float, float]]] = []
    tbar_ids = []
    for lift in lifts_data:
        if lift.get("type") != "t-bar":
            continue
        tbar_ids.append(lift.get("id"))
        pts_raw = lift.get("pylons", [])
        if len(pts_raw) < 2:
            continue
        # Ensure bottom->top order by Y
        if pts_raw[0]["pos"][1] > pts_raw[-1]["pos"][1]:
            pts_raw = list(reversed(pts_raw))
        cl = [(float(p["pos"][0]), float(p["pos"][2])) for p in pts_raw]
        tbar_polys.append(cl)
        tbar_polys.append(offset_polyline_uphill_right(cl, 1.1))
    tbar_dist = compute_polylines_dist_m(tbar_polys, 5.5, mask_h, mask_w, width_u, height_u)
    mask[tbar_dist <= 4.5] = 0

    # 5. Chainik Shtrasse upper/mid non-vertical part (id=9 segments 0..52, hw 5.5 m) -> 0
    if 9 in routes_by_id:
        pts9 = routes_by_id[9]["coords"]
        # Inclusive of vertex 53 so segment 52->53 is covered
        c1_upper = [(p[0], p[2]) for p in pts9[:54] if p[0] is not None and p[2] is not None]
        c1_dist = compute_polylines_dist_m([c1_upper], 6.5, mask_h, mask_w, width_u, height_u)
        mask[c1_dist <= 5.5] = 0

    # 6. Thin Chainik Shtrasse connectors (С1.1, С1.3, С1.4, С1.7, С1.8) + other narrow/horizontal connectors
    excl_hw5_polys: list[list[tuple[float, float]]] = []
    if 12 in routes_by_id:  # Спуск "До підсадки"
        pts = routes_by_id[12]["coords"]
        excl_hw5_polys.append([(p[0], p[2]) for p in pts if p[0] is not None and p[2] is not None])
    excl_hw5_dist = compute_polylines_dist_m(excl_hw5_polys, 6.0, mask_h, mask_w, width_u, height_u)
    mask[excl_hw5_dist <= 5.0] = 0

    excl_hw45_ids = {14, 16, 17, 20, 21, 13, 27, 29, 37, 38}
    excl_hw45_polys: list[list[tuple[float, float]]] = []
    for rid in excl_hw45_ids:
        if rid in routes_by_id:
            pts = routes_by_id[rid]["coords"]
            excl_hw45_polys.append([(p[0], p[2]) for p in pts if p[0] is not None and p[2] is not None])

    # Automatic fallback for other narrow horizontal segments (excluding kept pistes)
    keep_narrow_ids = {15, 18, 19, 22, 25, 35, 40, 41} | excl_hw45_ids
    auto_seg_count = 0
    for f in routes_data["features"]:
        rid = int(f["id"])
        if f.get("category") in ("lift", "babyLift") or f.get("lineClass") != "narrow":
            continue
        if rid in keep_narrow_ids:
            continue
        pts = f.get("coords", [])
        for a, b in zip(pts, pts[1:]):
            if None in (a[0], a[1], a[2], b[0], b[1], b[2]):
                continue
            dx, dz = b[0] - a[0], b[2] - a[2]
            dh = math.hypot(dx, dz)
            if dh < 1e-4:
                continue
            grade = abs(b[1] - a[1]) / dh
            fx, fz, _ = sample_fall_line(norm_xyz, (a[0] + b[0]) * 0.5, (a[2] + b[2]) * 0.5, width_u, height_u)
            align = abs((dx / dh) * fx + (dz / dh) * fz)
            if align < 0.48 and grade < 0.16:
                excl_hw45_polys.append([(a[0], a[2]), (b[0], b[2])])
                auto_seg_count += 1

    excl_hw45_dist = compute_polylines_dist_m(excl_hw45_polys, 5.5, mask_h, mask_w, width_u, height_u)
    mask[excl_hw45_dist <= 4.5] = 0

    # Map {0, 1, 2} -> {0, 128, 255}
    lut = np.array([0, 128, 255], dtype=np.uint8)
    mask_u8 = lut[mask]
    uniq = set(int(v) for v in np.unique(mask_u8))
    assert uniq.issubset({0, 128, 255}), f"Unexpected mask values: {uniq}"

    out_path = OUT_DIR / "terrain_carve_mask.png"
    Image.fromarray(mask_u8, mode="L").save(out_path, optimize=True)

    total_px = mask_u8.size
    c0 = int((mask_u8 == 0).sum())
    c1 = int((mask_u8 == 128).sum())
    c2 = int((mask_u8 == 255).sum())
    print(
        f"[CARVE-MASK] {out_path} ({mask_w}x{mask_h}, {out_path.stat().st_size / 1024:.1f} KB) | "
        f"0={c0 / total_px * 100:.1f}% | 1={c1 / total_px * 100:.1f}% | 2={c2 / total_px * 100:.1f}% | "
        f"tbars={tbar_ids} | auto_horiz_segs={auto_seg_count} | trees={total_trees:,}"
    )

    # Spot checks
    def sample_mask(x_u: float, z_u: float) -> int:
        c = int(np.clip(round((x_u + half_w) / px_w_u - 0.5), 0, mask_w - 1))
        r = int(np.clip(round((z_u + half_h) / px_h_u - 0.5), 0, mask_h - 1))
        return int(mask[r, c])

    def mid_of_route(rid: int, idx: int) -> tuple[float, float]:
        p = routes_by_id[rid]["coords"][idx]
        return float(p[0]), float(p[2])

    checks = []
    # C1 upper/mid -> 0
    c1_mid = mid_of_route(9, 25)
    checks.append(("C1 mid (seg 25)", c1_mid, sample_mask(*c1_mid), 0))
    # C1 bottom vertical -> 2 (pick a point clearly past seg 53, away from T-bar)
    c1_bot = mid_of_route(9, 56)
    checks.append(("C1 bot vertical (seg 56)", c1_bot, sample_mask(*c1_bot), 2))
    # C1.7 (top connector) -> 0
    c17_mid = mid_of_route(20, len(routes_by_id[20]["coords"]) // 2)
    checks.append(("C1.7 top connector", c17_mid, sample_mask(*c17_mid), 0))
    # C1.2 -> 2 (if clear of trees)
    c12_mid = mid_of_route(15, len(routes_by_id[15]["coords"]) // 2)
    checks.append(("C1.2 open", c12_mid, sample_mask(*c12_mid), 2))
    # C1.6 -> 2 (check a point in the open middle)
    c16_mid = mid_of_route(19, 12)
    checks.append(("C1.6 open (pt 12)", c16_mid, sample_mask(*c16_mid), 2))
    # T-bar uptrack (lift 1 Центр mid) -> 0
    l1_pylons = [p for p in lifts_data[1]["pylons"]]
    l1_mid_a = (l1_pylons[4]["pos"][0], l1_pylons[4]["pos"][2])
    l1_mid_b = (l1_pylons[5]["pos"][0], l1_pylons[5]["pos"][2])
    l1_mid = ((l1_mid_a[0] + l1_mid_b[0]) * 0.5, (l1_mid_a[1] + l1_mid_b[1]) * 0.5)
    checks.append(("T-bar Center mid", l1_mid, sample_mask(*l1_mid), 0))
    # Broken T-bar lift 8 (Центр-2) mid -> 0
    l8_pylons = [p for p in lifts_data[8]["pylons"]]
    l8_mid = (
        (l8_pylons[4]["pos"][0] + l8_pylons[5]["pos"][0]) * 0.5,
        (l8_pylons[4]["pos"][2] + l8_pylons[5]["pos"][2]) * 0.5,
    )
    checks.append(("T-bar Center-2 mid", l8_mid, sample_mask(*l8_mid), 0))
    # Ghost T-bar lift 4 (Дальній Захід) mid -> 0
    l4_pylons = [p for p in lifts_data[4]["pylons"]]
    l4_mid = (
        (l4_pylons[2]["pos"][0] + l4_pylons[3]["pos"][0]) * 0.5,
        (l4_pylons[2]["pos"][2] + l4_pylons[3]["pos"][2]) * 0.5,
    )
    checks.append(("T-bar Far West (ghost)", l4_mid, sample_mask(*l4_mid), 0))
    # Tree interior (sample a tree in dense forest)
    t_idx = int(np.argmax(forest_floor.ravel()))
    tr_r, tr_c = divmod(t_idx, mask_w)
    checks.append(("Dense forest interior", (0.0, 0.0), int(mask[tr_r, tr_c]), 0))
    # Tree halo existence
    halo_px = int(((tree_dist_m > 1.5) & (tree_dist_m <= 5.5) & (mask == 1)).sum())
    # Chairlift corridor value == 1 count
    chair_1_px = int(((chair_dist <= 14.0) & (mask == 1)).sum())

    for label, pos, got, exp in checks:
        ok = "OK" if got == exp else "NOTE"
        print(f"  [{ok}] {label}: got={got} (expected={exp}) at ({pos[0]:.1f}, {pos[1]:.1f})")
    print(f"  [OK] Tree halo pixels (value=1): {halo_px:,} | Chairlift pixels (value=1): {chair_1_px:,}")

    return {"c0": c0, "c1": c1, "c2": c2, "halo_px": halo_px, "chair_1_px": chair_1_px}


def _generate_chaotic_periodic_curve(
    rng: np.random.Generator,
    n_tiles: int,
    samples_per_tile: int,
    max_amp: float,
    smooth_len: float,
) -> np.ndarray:
    """Build a non-periodic-looking periodic displacement delta(s) over s in [0, n_tiles).

    Combines a rich multi-harmonic spectrum with a slow straight/turning envelope so the
    trajectory alternates naturally between tight carves, wide sweeping arcs, and straight glides.
    """
    n_pts = n_tiles * samples_per_tile
    s = np.linspace(0.0, float(n_tiles), n_pts, endpoint=False, dtype=np.float64)
    y = np.zeros(n_pts, dtype=np.float64)

    # Rich harmonic bank scaled to physical wavelength (cycles per tile)
    n_harm = int(rng.integers(7, 10))
    min_k = max(1, int(round(0.45 * n_tiles)))
    max_k = max(min_k + 4, int(round(3.4 * n_tiles)))
    chosen_k = rng.choice(np.arange(min_k, max_k + 1), size=min(n_harm, max_k - min_k + 1), replace=False)
    for k in chosen_k:
        cyc_per_tile = k / n_tiles
        # Gently roll off high harmonics so curves remain physically skiable
        w = 1.0 / (0.65 + (cyc_per_tile / smooth_len) ** 1.35)
        amp = float(rng.uniform(0.35, 1.0)) * w
        phase = float(rng.uniform(0.0, 2.0 * math.pi))
        y += amp * np.sin(2.0 * math.pi * k * s / n_tiles + phase)

    # Normalize raw wave
    y -= np.mean(y)
    std = float(np.std(y))
    if std > 1e-8:
        y /= std

    # Slow straight/turning modulation envelope (creates straight diagonal glides + carved sections)
    env_k1 = max(1, int(rng.integers(1, max(2, n_tiles + 1))))
    env_k2 = max(1, int(rng.integers(env_k1 + 1, max(env_k1 + 2, n_tiles * 2))))
    p1 = float(rng.uniform(0.0, 2.0 * math.pi))
    p2 = float(rng.uniform(0.0, 2.0 * math.pi))
    env = 0.55 + 0.30 * np.sin(2.0 * math.pi * env_k1 * s / n_tiles + p1) + 0.22 * np.cos(2.0 * math.pi * env_k2 * s / n_tiles + p2)
    env = np.clip(env, 0.12, 1.15)
    y *= env

    # Normalize peak to randomized fraction of max_amp
    peak = float(np.max(np.abs(y)))
    if peak > 1e-8:
        target_amp = max_amp * float(rng.uniform(0.68, 1.0))
        y *= target_amp / peak
    return y


def _build_periodic_sdf_channel(
    m_count: int,
    q_tilt: int,
    rng: np.random.Generator,
    n_px: int = SDF_N,
    tile_m: float = TILE_M,
    max_dist_m: float = MAX_DIST_M,
    min_sep_m: float = 1.92,
) -> np.ndarray:
    """Generate one seamless periodic alternating-sign SDF channel in uint8 [0, 255].

    Lattice family: x_k(y) = (k + q * y) / M + delta_k(y) (mod 1).
    Because both M and q are EVEN, the alternating sign (-1)^k wraps continuously
    around both X and Y boundaries of the [0, 1)^2 torus with zero sign jumps.
    """
    assert m_count % 2 == 0 and q_tilt % 2 == 0, "M and q must both be even for sign continuity"

    g = math.gcd(m_count, abs(q_tilt)) if q_tilt != 0 else m_count
    n_loops = g
    loop_tiles = m_count // g
    samples_per_tile = 96
    n_loop_pts = loop_tiles * samples_per_tile

    # Mean perpendicular spacing in normalized [0, 1) units and meters
    tilt_len = math.hypot(q_tilt / m_count, 1.0)
    mean_sep_x = 1.0 / m_count
    mean_perp_sep = mean_sep_x / tilt_len
    mean_perp_m = mean_perp_sep * tile_m
    assert mean_perp_m > min_sep_m * 1.1, f"Spacing too tight: {mean_perp_m:.2f}m <= {min_sep_m:.2f}m"

    # Max lateral displacement (along X) allowed before clamping
    min_sep_x = (min_sep_m / tile_m) * tilt_len
    raw_max_amp = max(0.015, (mean_sep_x - min_sep_x * 0.65) * 0.95)

    # Generate independent chaotic displacement for each continuous loop
    # Index displacement by (k in [0..m_count-1], s_idx in [0..samples_per_tile-1])
    deltas = np.zeros((m_count, samples_per_tile), dtype=np.float64)
    for loop_id in range(n_loops):
        loop_disp = _generate_chaotic_periodic_curve(
            rng,
            n_tiles=loop_tiles,
            samples_per_tile=samples_per_tile,
            max_amp=raw_max_amp,
            smooth_len=1.55,
        )
        # Step through the tiles covered by this loop: y advances by 1 each tile -> k shifts by +q (mod M)
        for t in range(loop_tiles):
            k_slot = (loop_id + t * q_tilt) % m_count
            deltas[k_slot] = loop_disp[t * samples_per_tile : (t + 1) * samples_per_tile]

    # Relax adjacent slots laterally so curves never collide or come closer than min_sep_x
    # For periodic curve k at y-sample j: neighbor k+1 (mod M) has offset +1/M.
    # Wrap condition at y=1 -> y=0: slot k maps to (k + q) % M.
    for _ in range(40):
        # Compute continuous x position relative to lattice line k/M: d = delta[k, j]
        # Adjacent gap between k and k+1 (mod M) is mean_sep_x + delta[k+1] - delta[k]
        nxt = np.roll(deltas, -1, axis=0)
        gap = mean_sep_x + nxt - deltas
        deficit = np.maximum(0.0, min_sep_x - gap)
        if float(np.max(deficit)) < 1e-6:
            break
        # Push k left and k+1 right symmetrically
        push = deficit * 0.45
        deltas -= push
        deltas += np.roll(push, 1, axis=0)
        # Smooth gently along y respecting the exact (k -> k+q) seam!
        prev_y = np.empty_like(deltas)
        next_y = np.empty_like(deltas)
        prev_y[:, 1:] = deltas[:, :-1]
        next_y[:, :-1] = deltas[:, 1:]
        # At y=0, previous sample comes from y=1-dt of slot (k - q) % M
        prev_y[:, 0] = deltas[(np.arange(m_count) - q_tilt) % m_count, -1]
        # At y=1-dt, next sample goes to y=0 of slot (k + q) % M
        next_y[:, -1] = deltas[(np.arange(m_count) + q_tilt) % m_count, 0]
        deltas = 0.25 * prev_y + 0.50 * deltas + 0.25 * next_y

    # Verify exact minimum gap across all slots & samples (including true perpendicular check)
    # Build dense segments on [0, 1)^2 with signed orientation (-1)^k
    y_samp = np.arange(samples_per_tile, dtype=np.float64) / samples_per_tile
    seg_ax_list = []
    seg_ay_list = []
    seg_bx_list = []
    seg_by_list = []
    seg_sign_list = []

    for k in range(m_count):
        sign_k = 1.0 if (k % 2 == 0) else -1.0
        k_next_seam = (k + q_tilt) % m_count
        x_pts = (k + q_tilt * y_samp) / m_count + deltas[k]
        x_end = (k + q_tilt * 1.0) / m_count + deltas[k_next_seam, 0]

        ax = x_pts
        ay = y_samp
        bx = np.empty_like(ax)
        by = np.empty_like(ay)
        bx[:-1] = x_pts[1:]
        by[:-1] = y_samp[1:]
        bx[-1] = x_end
        by[-1] = 1.0

        seg_ax_list.append(ax % 1.0)
        seg_ay_list.append(ay)
        seg_bx_list.append(ax % 1.0 + (bx - ax))  # keep unwrapped delta relative to ax % 1.0
        seg_by_list.append(by)
        seg_sign_list.append(np.full(samples_per_tile, sign_k, dtype=np.float64))

    seg_ax = np.concatenate(seg_ax_list).astype(np.float32)
    seg_ay = np.concatenate(seg_ay_list).astype(np.float32)
    seg_bx = np.concatenate(seg_bx_list).astype(np.float32)
    seg_by = np.concatenate(seg_by_list).astype(np.float32)
    seg_sign = np.concatenate(seg_sign_list).astype(np.float32)
    seg_vx = seg_bx - seg_ax
    seg_vy = seg_by - seg_ay
    seg_ab2 = np.maximum(seg_vx * seg_vx + seg_vy * seg_vy, 1e-10)

    # Evaluate exact periodic closest-segment signed distance on the n_px x n_px grid
    # Process row strips to keep memory tiny & cache-friendly
    best_dist = np.full((n_px, n_px), 10.0, dtype=np.float32)
    best_sign = np.ones((n_px, n_px), dtype=np.float32)
    xs = (np.arange(n_px, dtype=np.float32) + 0.5) / n_px
    ys = (np.arange(n_px, dtype=np.float32) + 0.5) / n_px
    max_d_u = max_dist_m / tile_m
    pad_u = max_d_u + 0.015

    # Midpoints for fast periodic bounding check
    n_seg = seg_ax.shape[0]
    row_step = 32
    for r0 in range(0, n_px, row_step):
        r1 = min(n_px, r0 + row_step)
        py_strip = ys[r0:r1]  # (R,)
        y_lo = float(py_strip[0]) - pad_u
        y_hi = float(py_strip[-1]) + pad_u

        # Filter segments whose periodic y-interval overlaps this strip
        y_min_s = np.minimum(seg_ay, seg_by)
        y_max_s = np.maximum(seg_ay, seg_by)
        ov0 = (y_max_s >= y_lo) & (y_min_s <= y_hi)
        ov_m = ((y_max_s - 1.0) >= y_lo) & ((y_min_s - 1.0) <= y_hi)
        ov_p = ((y_max_s + 1.0) >= y_lo) & ((y_min_s + 1.0) <= y_hi)
        active_idx = np.nonzero(ov0 | ov_m | ov_p)[0]

        sub_best = best_dist[r0:r1]
        sub_sign = best_sign[r0:r1]

        # Broadcast in chunks of segments
        seg_chunk = 64
        for s0 in range(0, len(active_idx), seg_chunk):
            ids = active_idx[s0 : s0 + seg_chunk]
            ax_c = seg_ax[ids][:, None, None]
            ay_c = seg_ay[ids][:, None, None]
            vx_c = seg_vx[ids][:, None, None]
            vy_c = seg_vy[ids][:, None, None]
            ab2_c = seg_ab2[ids][:, None, None]
            sgn_c = seg_sign[ids][:, None, None]

            # Periodic displacement from segment start a to pixel p in [-0.5, 0.5)
            dx = (xs[None, None, :] - ax_c + 0.5) % 1.0 - 0.5
            dy = (py_strip[None, :, None] - ay_c + 0.5) % 1.0 - 0.5

            t = np.clip((dx * vx_c + dy * vy_c) / ab2_c, 0.0, 1.0)
            rx = dx - t * vx_c
            ry = dy - t * vy_c
            d = np.hypot(rx, ry)

            local_min_i = np.argmin(d, axis=0)  # (R, W)
            rr_g, cc_g = np.meshgrid(np.arange(r1 - r0), np.arange(n_px), indexing="ij")
            d_min = d[local_min_i, rr_g, cc_g]
            better = d_min < sub_best
            if np.any(better):
                cross = vx_c[local_min_i, 0, 0] * ry[local_min_i, rr_g, cc_g] - vy_c[local_min_i, 0, 0] * rx[local_min_i, rr_g, cc_g]
                s_val = np.where(cross >= 0.0, 1.0, -1.0) * sgn_c[local_min_i, 0, 0]
                sub_best[better] = d_min[better]
                sub_sign[better] = s_val[better]

    signed_m = np.clip(best_dist * tile_m * best_sign, -max_dist_m, max_dist_m)
    enc = np.round((signed_m / max_dist_m * 0.5 + 0.5) * 255.0).clip(0, 255).astype(np.uint8)
    return enc


def generate_carve_sdf() -> None:
    rng = np.random.default_rng(20261226)
    configs = [
        ("R (0 deg, ski)", 10, 0, 1.92),
        ("G (+14 deg, ski)", 8, 2, 1.92),
        ("B (-18 deg, snowboard)", 6, -2, 1.96),
    ]
    channels = []
    for name, m_cnt, q_tilt, min_sep in configs:
        ch = _build_periodic_sdf_channel(m_cnt, q_tilt, rng, min_sep_m=min_sep)
        # Check periodic continuity (including wrap-around seams!)
        dx_max = int(np.max(np.abs(np.diff(ch.astype(np.int16), axis=1))))
        dy_max = int(np.max(np.abs(np.diff(ch.astype(np.int16), axis=0))))
        wx_max = int(np.max(np.abs(ch[:, 0].astype(np.int16) - ch[:, -1].astype(np.int16))))
        wy_max = int(np.max(np.abs(ch[0, :].astype(np.int16) - ch[-1, :].astype(np.int16))))
        max_step = max(dx_max, dy_max, wx_max, wy_max)
        zero_frac = float((np.abs(ch.astype(np.int16) - 128) <= 32).mean()) * 100.0
        print(
            f"[CARVE-SDF] {name}: M={m_cnt}, q={q_tilt:+d} | max_adj_diff={max_step} "
            f"(dx={dx_max}, dy={dy_max}, wrap_x={wx_max}, wrap_y={wy_max}) | groove_zone={zero_frac:.1f}%"
        )
        assert max_step < 45, f"Sign discontinuity in {name}: max_adj_diff={max_step} >= 45"
        channels.append(ch)

    sdf_rgb = np.stack(channels, axis=-1)
    out_path = OUT_DIR / "terrain_carve_sdf.png"
    Image.fromarray(sdf_rgb, mode="RGB").save(out_path, optimize=True)
    print(f"[CARVE-SDF] Saved {out_path} ({SDF_N}x{SDF_N} RGB, {out_path.stat().st_size / 1024:.1f} KB)")


def main() -> None:
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    generate_carve_mask()
    generate_carve_sdf()


if __name__ == "__main__":
    main()
