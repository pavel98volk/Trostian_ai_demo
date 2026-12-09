#!/usr/bin/env python3
"""Step 1 (Web Sim v2): Export mobile-optimized Three.js assets for Mount Trostian:
  - terrain_hi_u16.bin (513x590 Uint16 quantized heightfield, ~605 KB)
  - terrain_normal_3m.png (1180x1025 full 3m world-space normal map)
  - terrain_surface_3m.png (1180x1025 R=piste, G=forest floor, B=slope)
  - horizon_lo.bin + horizon_lo_idx.bin (161x161 26x26 km GEM-15 Carpathian horizon)
  - trees_sim_u16.bin (~31-35k uniform non-overlapping trees from tree_mask_3m.tif)
  - lifts_sim.json (8 lifts bottom->top with ~110m pylon spacing)
  - ski_graph.json (connected downhill routes linking all lifts including L3 & L6)
  - sim_meta.json (includes summit-below camera_target_3 & quantization bounds)
"""

from __future__ import annotations

from collections import defaultdict
import base64
import json
import math
from pathlib import Path
import re
from typing import Any

import geopandas as gpd
import numpy as np
from PIL import Image
import rasterio
from rasterio.features import rasterize
from rasterio.fill import fillnodata
from rasterio.warp import Resampling, reproject
from rasterio.windows import from_bounds
from scipy.ndimage import binary_fill_holes, distance_transform_edt, gaussian_filter, gaussian_filter1d, map_coordinates, minimum_filter1d
from shapely.affinity import translate as shp_translate
from shapely.geometry import LineString, MultiPoint, Point, box
from shapely.ops import split
from pyproj import Transformer
import yaml

from springs_pipeline import (
    build_stream_exclusion_geoms,
    build_stream_sdf_texture,
    build_unified_streams,
    eval_streams_carve_pts,
)


UNIT_PER_M = 0.1  # 1 Three.js unit = 10 meters
Z_REF_M = 630.0   # Y = 0 at 630m a.s.l.
EXCLUDED_PISTE_IDS = {757457627}


def load_config(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as f:
        return yaml.safe_load(f)


def bilinear_sample(dem: np.ndarray, tf: rasterio.Affine, xs: np.ndarray, ys: np.ndarray) -> np.ndarray:
    h, w = dem.shape
    cols = np.clip((xs - tf.c) / tf.a - 0.5, 0.0, w - 1.001)
    rows = np.clip((ys - tf.f) / tf.e - 0.5, 0.0, h - 1.001)
    r0 = np.floor(rows).astype(int)
    c0 = np.floor(cols).astype(int)
    dr = rows - r0
    dc = cols - c0
    return (
        dem[r0, c0] * (1.0 - dr) * (1.0 - dc)
        + dem[r0, c0 + 1] * (1.0 - dr) * dc
        + dem[r0 + 1, c0] * dr * (1.0 - dc)
        + dem[r0 + 1, c0 + 1] * dr * dc
    ).astype(np.float32)


def m_to_three(x_m: float, y_m: float, z_m: float, xc: float, yc: float) -> tuple[float, float, float]:
    return (
        float((x_m - xc) * UNIT_PER_M),
        float((z_m - Z_REF_M) * UNIT_PER_M),
        float(-(y_m - yc) * UNIT_PER_M),
    )


def rasterize_bool(geoms: list[Any], buf_m: float, shape: tuple[int, int], tf: rasterio.Affine) -> np.ndarray:
    b_geoms = [g.buffer(buf_m) if buf_m > 0 else g for g in geoms if g is not None and not g.is_empty]
    if not b_geoms:
        return np.zeros(shape, dtype=bool)
    return rasterize([(g, 1) for g in b_geoms], out_shape=shape, transform=tf, fill=0, dtype="uint8", all_touched=True) > 0


def compute_lines_sdf(
    lines: list[LineString],
    max_dist_m: float,
    shape: tuple[int, int],
    tf: rasterio.Affine,
    start_taper_m: float = 0.0,
) -> np.ndarray:
    """Compute analytical sub-pixel [0..1] distance field around polylines (1.0 on centerline, 0.0 beyond max_dist_m)."""
    sdf = np.zeros(shape, dtype=np.float32)
    if not lines:
        return sdf
    near_mask = rasterize_bool(lines, max_dist_m + 3.0, shape, tf)
    rr_idx, cc_idx = np.where(near_mask)
    if len(rr_idx) == 0:
        return sdf

    px_m = (tf.c + (cc_idx + 0.5) * tf.a).astype(np.float64)
    py_m = (tf.f + (rr_idx + 0.5) * tf.e).astype(np.float64)

    seg_ax, seg_ay, seg_bx, seg_by, seg_cum0, seg_len = [], [], [], [], [], []
    for line in lines:
        rc = np.asarray(line.coords, dtype=np.float64)
        if len(rc) < 2:
            continue
        ax_i, ay_i = rc[:-1, 0], rc[:-1, 1]
        bx_i, by_i = rc[1:, 0], rc[1:, 1]
        lens_i = np.hypot(bx_i - ax_i, by_i - ay_i)
        cum_i = np.concatenate([[0.0], np.cumsum(lens_i[:-1])])
        seg_ax.append(ax_i)
        seg_ay.append(ay_i)
        seg_bx.append(bx_i)
        seg_by.append(by_i)
        seg_cum0.append(cum_i)
        seg_len.append(lens_i)

    if not seg_ax:
        return sdf

    ax = np.concatenate(seg_ax)
    ay = np.concatenate(seg_ay)
    abx = np.concatenate(seg_bx) - ax
    aby = np.concatenate(seg_by) - ay
    ab_len2 = np.maximum(abx * abx + aby * aby, 1e-8)
    s_cum = np.concatenate(seg_cum0)
    s_len = np.concatenate(seg_len)

    dx_p = px_m[:, None] - ax[None, :]
    dy_p = py_m[:, None] - ay[None, :]
    t_proj = np.clip((dx_p * abx[None, :] + dy_p * aby[None, :]) / ab_len2[None, :], 0.0, 1.0)
    cx_p = ax[None, :] + t_proj * abx[None, :]
    cy_p = ay[None, :] + t_proj * aby[None, :]
    dist2 = (px_m[:, None] - cx_p) ** 2 + (py_m[:, None] - cy_p) ** 2
    best_seg = np.argmin(dist2, axis=1)
    min_d = np.sqrt(dist2[np.arange(len(px_m)), best_seg])

    vals = np.clip(1.0 - min_d / max_dist_m, 0.0, 1.0)
    if start_taper_m > 0.0:
        s_along = s_cum[best_seg] + t_proj[np.arange(len(px_m)), best_seg] * s_len[best_seg]
        vals *= np.clip(s_along / start_taper_m, 0.0, 1.0)
    sdf[rr_idx, cc_idx] = vals.astype(np.float32)
    return sdf


def sample_dense_web_trees(
    dem_3: np.ndarray,
    tf_3: rasterio.Affine,
    tree_mask: np.ndarray,
    chm_3: np.ndarray,
    dens_3: np.ndarray,
    pistes_t: gpd.GeoDataFrame,
    ski_tracks: gpd.GeoDataFrame,
    lifts_gdf: gpd.GeoDataFrame,
    buildings: gpd.GeoDataFrame,
    roads: gpd.GeoDataFrame,
) -> tuple[np.ndarray, np.ndarray, np.ndarray, np.ndarray, np.ndarray, np.ndarray]:
    """Sample ~2x denser (~32k), more uniform spruce trees directly from tree_mask_3m.tif."""
    h3, w3 = dem_3.shape
    excl = (
        rasterize_bool(list(pistes_t.geometry) + list(ski_tracks.geometry), 2.5, (h3, w3), tf_3)
        | rasterize_bool(list(lifts_gdf.geometry), 4.5, (h3, w3), tf_3)
        | rasterize_bool(list(buildings.geometry), 4.0, (h3, w3), tf_3)
        | rasterize_bool(list(roads.geometry), 2.0, (h3, w3), tf_3)
    )
    dist_to_excl_m = distance_transform_edt(~excl) * 3.0

    rows, cols = np.where(tree_mask > 0)
    xs = tf_3.c + (cols + 0.5) * tf_3.a
    ys = tf_3.f + (rows + 0.5) * tf_3.e
    zs = dem_3[rows, cols]
    chm_v = chm_3[rows, cols]
    dens_v = dens_3[rows, cols]
    d_excl = dist_to_excl_m[rows, cols]

    rng = np.random.default_rng(777)
    # Reduced tree size variation: cohesive 12.5 - 22.0 m heights (~1.7x range)
    h_m = np.clip(16.5 + 0.35 * (chm_v - 16.5) + rng.uniform(-1.2, 1.2, size=len(chm_v)), 12.5, 22.0).astype(np.float32)
    r_m = (0.25 * h_m).astype(np.float32)  # 3.125 - 5.5 m real crown radius
    vis_scale = 1.15
    r_vis = r_m * vis_scale

    # Keep tree crowns strictly clear of ski paths & Truba for crisp forest/no-forest contrast
    valid = d_excl >= (r_vis + 1.8)
    xs = xs[valid]
    ys = ys[valid]
    zs = zs[valid]
    h_m = h_m[valid]
    r_vis = r_vis[valid]
    dens_v = dens_v[valid]

    # Add sub-pixel 3m jitter so trees don't align on a 3m grid
    xs = xs + rng.uniform(-1.2, 1.2, size=len(xs))
    ys = ys + rng.uniform(-1.2, 1.2, size=len(ys))

    score = dens_v * 0.65 + rng.uniform(0.0, 0.35, size=len(xs))
    order = np.argsort(-score)

    # Space at 1.28 * (r1 + r2) + 1.2m so ~31-35k trees pack crisply with zero clutter
    spacing_mult = 1.28
    min_gap = 1.2
    cell_size = float(2.0 * np.max(r_vis) * spacing_mult + min_gap + 0.5)
    grid: dict[tuple[int, int], list[tuple[float, float, float]]] = defaultdict(list)

    prob_keep = np.clip(0.55 + 0.45 * dens_v, 0.45, 1.0)
    rand_u = rng.random(len(xs))
    keep_idx: list[int] = []

    for i in order:
        if rand_u[i] > prob_keep[i]:
            continue
        x = float(xs[i])
        y = float(ys[i])
        r = float(r_vis[i])
        gx = int(math.floor(x / cell_size))
        gy = int(math.floor(y / cell_size))
        hit = False
        for nx in (gx - 1, gx, gx + 1):
            for ny in (gy - 1, gy, gy + 1):
                b = grid.get((nx, ny))
                if not b:
                    continue
                for ox, oy, orad in b:
                    req = spacing_mult * (r + orad) + min_gap
                    dx = x - ox
                    dy = y - oy
                    if dx * dx + dy * dy < req * req:
                        hit = True
                        break
                if hit:
                    break
            if hit:
                break
        if not hit:
            grid[(gx, gy)].append((x, y, r))
            keep_idx.append(int(i))

    sel = np.array(keep_idx, dtype=np.int64)
    seeds = rng.random(len(sel), dtype=np.float32)
    return xs[sel], ys[sel], zs[sel], h_m[sel] * vis_scale, r_vis[sel], seeds


def build_horizon(cfg: dict[str, Any], xc: float, yc: float, roi_w_m: float, roi_h_m: float, out_dir: Path) -> dict[str, int]:
    half_span = 13000.0  # 26 km x 26 km
    h_bounds = (xc - half_span, yc - half_span, xc + half_span, yc + half_span)
    n_grid = 161  # ~162 m spacing — lean triangle count for smartphones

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
    reproject(dtm_raw, dtm_lo, src_transform=win_tf, src_crs=cfg["project"]["crs"], dst_transform=dst_tf, dst_crs=cfg["project"]["crs"], resampling=Resampling.average)
    reproject(p95_raw, p95_lo, src_transform=win_tf, src_crs=cfg["project"]["crs"], dst_transform=dst_tf, dst_crs=cfg["project"]["crs"], resampling=Resampling.average)

    forest_lo = np.clip((p95_lo - dtm_lo - 2.0) / 14.0, 0.0, 1.0).astype(np.float32)

    xs_m = dst_tf.c + (np.arange(n_grid, dtype=np.float64) + 0.5) * dst_tf.a
    ys_m = dst_tf.f + (np.arange(n_grid, dtype=np.float64) + 0.5) * dst_tf.e
    gx, gy = np.meshgrid(xs_m, ys_m)

    dx_c = gx - xc
    dy_c = gy - yc
    inner_half_x = 0.5 * roi_w_m - 80.0
    inner_half_y = 0.5 * roi_h_m - 80.0
    inside_core = (np.abs(dx_c) < inner_half_x) & (np.abs(dy_c) < inner_half_y)
    in_roi_band = (np.abs(dx_c) < 0.5 * roi_w_m + 140.0) & (np.abs(dy_c) < 0.5 * roi_h_m + 140.0)
    z_adj = np.where(in_roi_band, dtm_lo - 3.0, dtm_lo)

    verts = np.column_stack([
        (dx_c * UNIT_PER_M).astype(np.float32).ravel(),
        ((z_adj - Z_REF_M) * UNIT_PER_M).astype(np.float32).ravel(),
        (-dy_c * UNIT_PER_M).astype(np.float32).ravel(),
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
    verts.tofile(out_dir / "horizon_lo.bin")
    idx_arr.tofile(out_dir / "horizon_lo_idx.bin")
    print(f"[WEB-PREP] Horizon 26x26 km: {len(verts):,} verts, {len(idx_arr)//3:,} tris")
    return {"n_verts": int(len(verts)), "n_indices": int(len(idx_arr))}


def build_ski_graph(
    lifts_info: list[dict[str, Any]],
    pistes_gdf: gpd.GeoDataFrame,
    roads_gdf: gpd.GeoDataFrame,
    dem: np.ndarray,
    tf: rasterio.Affine,
    xc: float,
    yc: float,
    clear_dist_m: np.ndarray | None = None,
    fused_routes: dict[str, Any] | None = None,
) -> dict[str, Any]:
    lines: list[tuple[str, LineString, bool]] = []
    for _, r in pistes_gdf.iterrows():
        g = r.geometry
        if g.geom_type != "LineString" or g.length < 30.0:
            continue
        oid = int(r["osm_id"])
        if oid in EXCLUDED_PISTE_IDS or oid in {784964295, 761361948}:
            continue
        name = str(r.get("name") or "")
        is_trav = ("Чайник" in name) or (oid in {667441494, 761914589})
        lines.append((name or f"Piste {oid}", g, is_trav))

    for _, r in roads_gdf.iterrows():
        if int(r["osm_id"]) in {187785546, 190913108} and r.geometry.geom_type == "LineString":
            lines.append((f"Труба Track {r['osm_id']}", r.geometry, True))

    station_pts = []
    for lf in lifts_info:
        station_pts.append(Point(lf["bot_m"][0], lf["bot_m"][1]))
        station_pts.append(Point(lf["top_m"][0], lf["top_m"][1]))
        if lf.get("mid_station"):
            station_pts.append(Point(lf["mid_station"]["board_m"][0], lf["mid_station"]["board_m"][1]))

    split_segments: list[tuple[str, LineString, bool]] = []
    for name, geom, is_trav in lines:
        cut_pts: list[Point] = []
        for _, other_g, _ in lines:
            if other_g is geom:
                continue
            if geom.intersects(other_g):
                inter = geom.intersection(other_g)
                if inter.geom_type == "Point":
                    cut_pts.append(inter)
                elif inter.geom_type == "MultiPoint":
                    cut_pts.extend(list(inter.geoms))
        for sp in station_pts:
            if geom.distance(sp) <= 45.0:
                d_proj = geom.project(sp)
                if 8.0 < d_proj < geom.length - 8.0:
                    cut_pts.append(geom.interpolate(d_proj))
        if cut_pts:
            snapped = MultiPoint([geom.interpolate(geom.project(p)) for p in cut_pts])
            try:
                res = split(geom, snapped)
                parts = [g for g in res.geoms if g.geom_type == "LineString" and g.length >= 15.0]
            except Exception:
                parts = [geom]
        else:
            parts = [geom]
        for p in parts:
            split_segments.append((name, p, is_trav))

    node_coords: list[list[float]] = []

    def get_node(pt: Point) -> int:
        px, py = pt.x, pt.y
        best_i = -1
        best_d = 30.0
        for idx, (nx, ny) in enumerate(node_coords):
            d = math.hypot(px - nx, py - ny)
            if d < best_d:
                best_d = d
                best_i = idx
        if best_i >= 0:
            return best_i
        node_coords.append([px, py])
        return len(node_coords) - 1

    adj: dict[int, list[dict[str, Any]]] = {}
    for name, seg, is_trav in split_segments:
        p0 = seg.interpolate(0.0)
        p1 = seg.interpolate(seg.length)
        z0 = float(bilinear_sample(dem, tf, np.array([p0.x]), np.array([p0.y]))[0])
        z1 = float(bilinear_sample(dem, tf, np.array([p1.x]), np.array([p1.y]))[0])
        if z0 >= z1:
            coords = list(seg.coords)
            u_pt, v_pt = p0, p1
        else:
            coords = list(reversed(seg.coords))
            u_pt, v_pt = p1, p0

        # Reject segments with large internal uphill climbs (> 6m) while preserving short crest transfers
        n_chk = max(4, int(round(seg.length / 7.0)) + 1)
        chk_pts = [seg.interpolate(float(d)) for d in np.linspace(0.0, seg.length, n_chk)]
        chk_z = bilinear_sample(dem, tf, np.array([p.x for p in chk_pts]), np.array([p.y for p in chk_pts]))
        if z0 < z1:
            chk_z = chk_z[::-1]
        cur_climb, max_climb_m = 0.0, 0.0
        for ci in range(len(chk_z) - 1):
            dz = float(chk_z[ci + 1] - chk_z[ci])
            if dz > 0.0:
                cur_climb += dz
                if cur_climb > max_climb_m:
                    max_climb_m = cur_climb
            else:
                cur_climb = 0.0
        if max_climb_m > 6.0:
            continue

        u = get_node(u_pt)
        v = get_node(v_pt)
        if u == v:
            continue
        adj.setdefault(u, []).append({"to": v, "name": name, "is_trav": is_trav, "coords": coords})

    node_pts = [Point(nx, ny) for nx, ny in node_coords]
    lift_top_node: dict[int, int] = {}
    lift_bot_node: dict[int, int] = {}
    out_nodes = [n for n, edges in adj.items() if edges]
    for lf in lifts_info:
        lid = lf["id"]
        tp = Point(lf["top_m"][0], lf["top_m"][1])
        bp = Point(lf["bot_m"][0], lf["bot_m"][1])
        lift_top_node[lid] = min(out_nodes, key=lambda n: tp.distance(node_pts[n]))
        if lid != 0:
            lift_bot_node[lid] = min(range(len(node_pts)), key=lambda n: bp.distance(node_pts[n]))

    bot_node_to_lifts: dict[int, list[int]] = {}
    for lid, bn in lift_bot_node.items():
        bot_node_to_lifts.setdefault(bn, []).append(lid)

    routes: list[dict[str, Any]] = []
    seen_sigs: set[tuple[Any, ...]] = set()
    rng = np.random.default_rng(7)

    def sample_corridor_widths(px: np.ndarray, py: np.ndarray, is_trav: bool) -> tuple[np.ndarray, np.ndarray]:
        n_s = len(px)
        default_w = 0.28 if is_trav else 0.72
        if clear_dist_m is None:
            w = np.full(n_s, default_w, dtype=np.float64)
            return w, w.copy()

        max_m = 11.0 if is_trav else 45.0
        h_g, w_g = clear_dist_m.shape
        lw = np.zeros(n_s, dtype=np.float64)
        rw = np.zeros(n_s, dtype=np.float64)

        def pt_clear(xm: float, ym: float) -> bool:
            c = int((xm - tf.c) / tf.a)
            r = int((ym - tf.f) / tf.e)
            if r < 1 or r >= h_g - 1 or c < 1 or c >= w_g - 1:
                return False
            return float(clear_dist_m[r, c]) >= 6.8

        for k in range(n_s):
            k0 = max(0, k - 1)
            k1 = min(n_s - 1, k + 1)
            dx = float(px[k1] - px[k0])
            dy = float(py[k1] - py[k0])
            ln = math.hypot(dx, dy) or 1.0
            # Exact match to Three.js sRight = (-dz_3, dx_3) => UTM (+dy, -dx)/ln
            rx_m = dy / ln
            ry_m = -dx / ln

            cur_l = 0.0
            d = 3.0
            while d <= max_m:
                if pt_clear(float(px[k]) - rx_m * d, float(py[k]) - ry_m * d):
                    cur_l = d
                    d += 3.0
                else:
                    break
            cur_r = 0.0
            d = 3.0
            while d <= max_m:
                if pt_clear(float(px[k]) + rx_m * d, float(py[k]) + ry_m * d):
                    cur_r = d
                    d += 3.0
                else:
                    break
            lw[k] = max(0.24, cur_l * UNIT_PER_M)
            rw[k] = max(0.24, cur_r * UNIT_PER_M)

        # Conservative safety minimum + smooth funneling along run
        if n_s >= 5:
            lw = gaussian_filter1d(minimum_filter1d(lw, size=5, mode="nearest"), sigma=1.8, mode="nearest")
            rw = gaussian_filter1d(minimum_filter1d(rw, size=5, mode="nearest"), sigma=1.8, mode="nearest")
        return np.clip(lw, 0.24, max_m * UNIT_PER_M), np.clip(rw, 0.24, max_m * UNIT_PER_M)

    def three_to_m(x3: float, z3: float) -> tuple[float, float]:
        return (xc + x3 / UNIT_PER_M, yc - z3 / UNIT_PER_M)

    def add_route(src_lid: int, dst_lid: int, path_edges: list[dict[str, Any]]) -> bool:
        top_xy = lifts_info[src_lid]["top_m"]
        full_pts = [top_xy]
        names = []
        has_trav = False
        for e_idx, ed in enumerate(path_edges):
            ec = list(ed["coords"])
            if e_idx == 0 and len(ec) >= 2:
                z_top = float(bilinear_sample(dem, tf, np.array([top_xy[0]]), np.array([top_xy[1]]))[0])
                z_fc0 = float(bilinear_sample(dem, tf, np.array([ec[0][0]]), np.array([ec[0][1]]))[0])
                if z_fc0 - z_top > 1.5:
                    e_line = LineString(ec)
                    top_pt = Point(top_xy[0], top_xy[1])
                    d_proj = float(e_line.project(top_pt))
                    if d_proj > 2.0 and d_proj < e_line.length - 5.0:
                        proj_pt = e_line.interpolate(d_proj)
                        trimmed = [(proj_pt.x, proj_pt.y)]
                        for pt in ec:
                            if float(e_line.project(Point(pt[0], pt[1]))) > d_proj + 0.5:
                                trimmed.append(pt)
                        if len(trimmed) >= 2:
                            ec = trimmed
            full_pts.extend(ec)
            if ed["name"] and ed["name"] not in names:
                names.append(ed["name"])
            has_trav = has_trav or ed["is_trav"]
        full_pts.append(lifts_info[dst_lid]["bot_m"])
        line = LineString(full_pts)
        sig = (src_lid, dst_lid, round(line.length, -1), tuple(names[:2]))
        if sig in seen_sigs:
            return False
        seen_sigs.add(sig)

        n_s = max(12, int(round(line.length / 7.0)) + 1)
        ds_vals = np.linspace(0.0, line.length, n_s)
        s_pts = [line.interpolate(float(d)) for d in ds_vals]
        px = np.array([p.x for p in s_pts], dtype=np.float64)
        py = np.array([p.y for p in s_pts], dtype=np.float64)

        if n_s >= 7:
            x3_arr = (px - xc) * UNIT_PER_M
            z3_arr = -(py - yc) * UNIT_PER_M
            gate_mask = (x3_arr >= -124.2) & (x3_arr <= -121.2) & (z3_arr >= -50.5) & (z3_arr <= -48.5)
            px_orig = px.copy()
            py_orig = py.copy()
            for _ in range(2):
                sm_x = gaussian_filter1d(px, sigma=1.0, mode="nearest")
                sm_y = gaussian_filter1d(py, sigma=1.0, mode="nearest")
                px[2:-2] = np.where(gate_mask[2:-2], px_orig[2:-2], sm_x[2:-2])
                py[2:-2] = np.where(gate_mask[2:-2], py_orig[2:-2], sm_y[2:-2])

        pz = bilinear_sample(dem, tf, px, py)

        lw_u, rw_u = sample_corridor_widths(px, py, has_trav)
        x3_arr = (px - xc) * UNIT_PER_M
        z3_arr = -(py - yc) * UNIT_PER_M
        if dst_lid == 6:
            in_hut_gate = (x3_arr >= -123.7) & (x3_arr <= -121.8) & (z3_arr >= -50.5) & (z3_arr <= -48.5)
            lw_u = np.where(in_hut_gate, 0.20, lw_u)
            rw_u = np.where(in_hut_gate, 0.20, rw_u)
        if not has_trav:
            in_c1_hairpin = (x3_arr >= -110.5) & (x3_arr <= -101.0) & (z3_arr >= 4.0) & (z3_arr <= 12.0)
            lw_u = np.where(in_c1_hairpin, np.minimum(lw_u, 1.0), lw_u)
            rw_u = np.where(in_c1_hairpin, np.minimum(rw_u, 1.0), rw_u)
        for _k in range(1, n_s):
            lw_u[_k] = min(lw_u[_k], lw_u[_k - 1] + 0.25)
            rw_u[_k] = min(rw_u[_k], rw_u[_k - 1] + 0.25)
        for _k in range(n_s - 2, -1, -1):
            lw_u[_k] = min(lw_u[_k], lw_u[_k + 1] + 0.25)
            rw_u[_k] = min(rw_u[_k], rw_u[_k + 1] + 0.25)

        pts_three = [
            [round(v, 4) for v in m_to_three(px[k], py[k], float(pz[k]), xc, yc)]
            + [round(float(lw_u[k]), 3), round(float(rw_u[k]), 3)]
            for k in range(n_s)
        ]
        routes.append({
            "id": len(routes),
            "from_lift": src_lid,
            "to_lift": dst_lid,
            "name": " / ".join(names[:2]) if names else f"Run L{src_lid}->L{dst_lid}",
            "length_m": round(float(line.length), 1),
            "is_traverse": has_trav,
            "points": pts_three,
        })
        return True

    for src_lid in range(len(lifts_info)):
        start_n = lift_top_node[src_lid]
        found_for_lift = 0
        for _ in range(120):
            if found_for_lift >= 7:
                break
            cur = start_n
            visited = {cur}
            path_edges = []
            for _step in range(12):
                if cur in bot_node_to_lifts and len(path_edges) > 0:
                    for dst_lid in bot_node_to_lifts[cur]:
                        if dst_lid == 7 and src_lid != 7 and found_for_lift >= 1:
                            continue
                        if add_route(src_lid, dst_lid, path_edges):
                            found_for_lift += 1
                    if rng.random() < 0.65:
                        break
                edges = [e for e in adj.get(cur, []) if e["to"] not in visited]
                if not edges:
                    break
                w = np.array([1.5 if e["is_trav"] else 1.0 for e in edges], dtype=np.float64)
                w /= w.sum()
                chosen = edges[int(rng.choice(len(edges), p=w))]
                path_edges.append(chosen)
                cur = chosen["to"]
                visited.add(cur)

    # Guarantee every T-bar lift L1..L6 has >= 1 incoming route via BFS from higher lifts
    for dst_lid in range(1, 7):
        if sum(1 for r in routes if r["to_lift"] == dst_lid) > 0:
            continue
        target_bn = lift_bot_node[dst_lid]
        for src_lid in range(len(lifts_info)):
            q = [(lift_top_node[src_lid], [])]
            seen_b = {lift_top_node[src_lid]}
            found_path = None
            while q:
                cn, cp = q.pop(0)
                if cn == target_bn and cp:
                    found_path = cp
                    break
                for ed in adj.get(cn, []):
                    if ed["to"] not in seen_b:
                        seen_b.add(ed["to"])
                        q.append((ed["to"], cp + [ed]))
            if found_path:
                add_route(src_lid, dst_lid, found_path)
                break

    # Direct West meadow fallback routes keeping skiers off lift lines and passing through the High West hut gate
    def orient_edge_down(geom: LineString) -> list[tuple[float, float]]:
        p0, p1 = geom.interpolate(0.0), geom.interpolate(geom.length)
        z0 = float(bilinear_sample(dem, tf, np.array([p0.x]), np.array([p0.y]))[0])
        z1 = float(bilinear_sample(dem, tf, np.array([p1.x]), np.array([p1.y]))[0])
        return list(geom.coords) if z0 >= z1 else list(reversed(geom.coords))

    def get_piste_coords(oid: int) -> list[tuple[float, float]]:
        sub = pistes_gdf[pistes_gdf["osm_id"] == oid]
        return orient_edge_down(sub.iloc[0].geometry) if not sub.empty else []

    c_s1 = get_piste_coords(667441494)
    c_993 = get_piste_coords(757456993)
    c_9280 = get_piste_coords(757459280)
    c_c3 = get_piste_coords(757409947)
    high_west_gate_m = [
        three_to_m(x3, z3)
        for x3, z3 in [
            (-125.6, -47.2),
            (-124.6, -49.55),
            (-123.4, -49.55),
            (-122.72, -49.53),
            (-121.95, -49.45),
            (-121.45, -49.05),
        ]
    ]
    l6_top_to_mid = (c_s1[9:19] if len(c_s1) >= 19 else []) + (c_993[1:] if len(c_993) >= 2 else c_993) + (c_9280[1:3] if len(c_9280) >= 3 else [])
    l2_top_to_mid = c_993 + (c_9280[1:3] if len(c_9280) >= 3 else [])

    west_fallbacks = [
        (2, 6, l2_top_to_mid + high_west_gate_m, "Захід середній → Верхній Захід"),
        (2, 3, l2_top_to_mid + c_c3, "Захід середній → Нижній Захід"),
        (3, 3, c_c3, "C3 (Нижній Захід)"),
    ]
    for src_id, dst_id, coords, rname in west_fallbacks:
        if sum(1 for r in routes if r["to_lift"] == dst_id and r["from_lift"] == src_id) > 0:
            continue
        if len(coords) < 2:
            continue
        add_route(src_id, dst_id, [{"name": rname, "is_trav": False, "coords": coords}])

    # Fused MyMaps West routes via K2, C1 -> K2, C1 -> K1 -> K4.1 -> K4, and K2 -> K4 split
    if fused_routes and isinstance(fused_routes.get("features"), list):
        fused_by_id = {int(f["id"]): f for f in fused_routes["features"] if "id" in f}

        def get_fused_m(fid: int) -> list[tuple[float, float]]:
            feat = fused_by_id.get(fid)
            if not feat:
                return []
            return [three_to_m(float(p[0]), float(p[2])) for p in feat.get("coords", [])]

        f_c1 = get_fused_m(9)
        f_c3_down = list(reversed(get_fused_m(11)))
        f_k1_down = list(reversed(get_fused_m(22)))
        f_k3 = get_fused_m(23)
        f_k4_mid = get_fused_m(24)
        f_k4_val = get_fused_m(25)
        f_k2 = get_fused_m(26)
        f_k41 = get_fused_m(29)
        f_ch2 = get_fused_m(31)

        if (
            len(f_c1) >= 27
            and len(f_c3_down) >= 2
            and len(f_k1_down) >= 3
            and len(f_k3) >= 39
            and len(f_k4_mid) >= 2
            and len(f_k4_val) >= 117
            and len(f_k2) >= 25
            and len(f_k41) >= 2
            and len(f_ch2) >= 5
        ):
            c1_lead_l0 = [
                three_to_m(-73.2, 58.8),
                three_to_m(-75.5, 58.5),
                three_to_m(-77.2, 58.2),
                three_to_m(-79.8, 56.5),
            ]
            c1_lead_tbar = [three_to_m(-80.5, 53.8)]
            c1_to_k2_top_l0 = c1_lead_l0 + f_c1[2:8]
            c1_to_k2_top_tbar = c1_lead_tbar + f_c1[2:8]
            c1_to_k2_mid_tbar = c1_lead_tbar + f_c1[2:21] + f_k4_val[2:5]
            c1_k1_k41_to_fork_l0 = c1_lead_l0 + f_c1[2:27] + f_k1_down[:3] + f_k41 + f_k4_val[12:34]
            c1_k1_k41_to_fork_tbar = c1_lead_tbar + f_c1[2:27] + f_k1_down[:3] + f_k41 + f_k4_val[12:34]

            l6_k2_entry = [three_to_m(-103.5, 31.5), three_to_m(-101.2, 28.0)] + f_k2[5:]
            l6_k2_to_k4_fork = [three_to_m(-103.5, 31.5), three_to_m(-101.2, 28.0)] + f_k2[5:23] + f_k4_val[6:34]
            k2_to_k4_fork = f_k2[:23] + f_k4_val[6:34]

            k2_tail_l6 = f_k2[:-1] + high_west_gate_m
            k2_tail_l2 = f_k2 + f_k3[38:]
            k2_tail_l3 = f_k2 + f_c3_down

            k4_mid_to_l6 = f_k4_mid + high_west_gate_m
            k4_mid_to_l2 = f_k4_mid + f_k3[35:]
            k4_mid_to_l3 = f_k4_mid + f_k3[35:38] + f_c3_down
            k4_val_to_l3 = f_k4_val[34:113]

            fused_west_routes = [
                # High West L6 runs (replacing old OSM L6 West runs)
                (6, 6, l6_k2_entry[:-1] + high_west_gate_m, "K2 (Верхній Захід)"),
                (6, 2, l6_k2_entry + f_k3[38:], "K2 → K3 (Середній Захід)"),
                (6, 3, l6_k2_entry + f_c3_down, "K2 → C3 (Нижній Захід)"),
                (6, 6, l6_k2_to_k4_fork + k4_mid_to_l6, "K2 → K4 (Верхній Захід)"),
                (6, 2, l6_k2_to_k4_fork + k4_mid_to_l2, "K2 → K4 → K3 (Середній Захід)"),
                (6, 3, l6_k2_to_k4_fork + k4_val_to_l3, "K2 → K4 Долина казок (Нижній Захід)"),
                # Summit L0 -> West
                (0, 6, c1_to_k2_top_l0 + k2_tail_l6, "K2 (Верхній Захід)"),
                (0, 2, c1_k1_k41_to_fork_l0 + k4_mid_to_l2, "C1 → K1 → K4.1 → K4 (Середній Захід)"),
                (0, 3, c1_lead_l0 + f_c1[2:21] + f_k4_val[2:113], "C1 → K2 → K4 Долина казок (Нижній Захід)"),
                # Summit L1 (and L8 via skiers.js) -> West
                (1, 6, c1_to_k2_mid_tbar + f_k2[23:-1] + high_west_gate_m, "C1 → K2 (Верхній Захід)"),
                (1, 2, c1_to_k2_top_tbar + k2_to_k4_fork + k4_mid_to_l2, "K2 → K4 (Середній Захід)"),
                (1, 3, c1_k1_k41_to_fork_tbar + k4_mid_to_l3, "C1 → K1 → K4.1 → K4 → C3 (Нижній Захід)"),
                # Summit L5 (North) -> West
                (5, 6, c1_k1_k41_to_fork_tbar + k4_mid_to_l6, "C1 → K1 → K4.1 → K4 (Верхній Захід)"),
                (5, 2, c1_to_k2_mid_tbar + f_k2[23:] + f_k3[38:], "C1 → K2 → K3 (Середній Захід)"),
                (5, 3, c1_to_k2_top_tbar + k2_to_k4_fork + k4_val_to_l3, "K2 → K4 Долина казок (Нижній Захід)"),
                # Direct Center runs via Ч2 (from L1 Center and L5 North)
                (1, 1, [three_to_m(-75.5, 58.6), three_to_m(-72.7, 57.5)] + f_ch2[1:-3], "Ч2 (Центр)"),
                (5, 1, [three_to_m(-75.5, 58.6), three_to_m(-72.7, 57.5)] + f_ch2[1:-3], "Ч2 (Північ → Центр)"),
            ]
            for src_id, dst_id, coords, rname in fused_west_routes:
                add_route(src_id, dst_id, [{"name": rname, "is_trav": False, "coords": coords}])

    # Explicit under-chairlift route -> wooden bridge over spring -> 12-та станція (L0 mid-station)
    w_main = pistes_gdf[pistes_gdf["osm_id"] == 757450760]
    w_bridge = pistes_gdf[pistes_gdf["osm_id"] == 784961382]
    w_conn = pistes_gdf[pistes_gdf["osm_id"] == 784961383]
    mid_st = lifts_info[0].get("mid_station")
    if not w_main.empty and not w_bridge.empty and not w_conn.empty and mid_st is not None:
        def orient_toward(g: LineString, end_xy: tuple[float, float]) -> LineString:
            coords = list(g.coords)
            d0 = math.hypot(coords[0][0] - end_xy[0], coords[0][1] - end_xy[1])
            d1 = math.hypot(coords[-1][0] - end_xy[0], coords[-1][1] - end_xy[1])
            return g if d1 <= d0 else LineString(list(reversed(coords)))

        g_main = orient_toward(w_main.iloc[0].geometry, tuple(mid_st["bridge_p0_m"]))
        g_conn = orient_toward(w_conn.iloc[0].geometry, tuple(mid_st["board_m"]))

        p0_m = tuple(mid_st["bridge_p0_m"])
        p1_m = tuple(mid_st["bridge_p1_m"])
        deck_y_u = float(mid_st["bridge_deck_y_u"])
        g_br = LineString([p0_m, p1_m])

        # Trim g_main end & g_conn start cleanly at the bridge endpoints
        d_trim_main = max(20.0, g_main.project(Point(p0_m)) - 6.0)
        g_main_trim = LineString([g_main.interpolate(float(d)) for d in np.linspace(0.0, d_trim_main, max(40, int(round(d_trim_main / 7.0)) + 1))])
        d_trim_conn = min(g_conn.length - 10.0, max(5.0, g_conn.project(Point(p1_m)) + 5.0))

        for src_lid in (0, 1):
            start_pt = lifts_info[src_lid]["top_m"]
            lead = LineString([start_pt, g_main_trim.coords[0]])
            pts_three: list[list[float]] = []

            # 1) Lead-in + main slope 757450760 up to bridge entrance p0_m
            main_full = LineString(list(lead.coords) + list(g_main_trim.coords)[1:] + [p0_m])
            n_m = max(40, int(round(main_full.length / 7.0)) + 1)
            m_pts = [main_full.interpolate(float(d)) for d in np.linspace(0.0, main_full.length, n_m)]
            m_px = np.array([p.x for p in m_pts], dtype=np.float64)
            m_py = np.array([p.y for p in m_pts], dtype=np.float64)
            m_pz = bilinear_sample(dem, tf, m_px, m_py)
            m_lw, m_rw = sample_corridor_widths(m_px, m_py, False)
            for k in range(n_m):
                rem = main_full.length - float(k * (main_full.length / max(1, n_m - 1)))
                pz_u = (float(m_pz[k]) - Z_REF_M) * UNIT_PER_M
                ramp_t = max(0.0, 1.0 - rem / 8.0)
                y_u = pz_u * (1.0 - ramp_t) + (deck_y_u + 0.055) * ramp_t
                taper = min(1.0, rem / 24.0)
                lw = 0.06 + (float(m_lw[k]) - 0.06) * taper
                rw = 0.06 + (float(m_rw[k]) - 0.06) * taper
                t3 = m_to_three(float(m_px[k]), float(m_py[k]), Z_REF_M, xc, yc)
                pts_three.append([round(t3[0], 4), round(y_u, 4), round(t3[2], 4), round(lw, 3), round(rw, 3)])

            # 2) Flat snow-covered extended wooden bridge over the spring
            n_b = 8
            for k in range(1, n_b + 1):
                t = k / n_b
                p = g_br.interpolate(t * g_br.length)
                t3 = m_to_three(p.x, p.y, Z_REF_M, xc, yc)
                pts_three.append([round(t3[0], 4), round(deck_y_u + 0.055, 4), round(t3[2], 4), 0.04, 0.04])

            # 3) Smooth curved approach trail from bridge exit around 12-та станція cabin onto boarding platform
            mid_px_m, mid_py_m = mid_st["mid_pylon_m"]
            ux0, uy0 = mid_st["lift_dir_m"]
            rx0, ry0 = mid_st["lift_right_m"]
            bx, by = mid_st["board_m"]
            app_ctrl_pts = [
                p1_m,
                (mid_px_m + ux0 * 24.0 + rx0 * 16.8, mid_py_m + uy0 * 24.0 + ry0 * 16.8),
                (mid_px_m + ux0 * 13.0 + rx0 * 15.2, mid_py_m + uy0 * 13.0 + ry0 * 15.2),
                (mid_px_m + ux0 * 7.2 + rx0 * 14.2, mid_py_m + uy0 * 7.2 + ry0 * 14.2),
                (mid_px_m + ux0 * 1.6 + rx0 * 11.8, mid_py_m + uy0 * 1.6 + ry0 * 11.8),
                (mid_px_m - ux0 * 0.8 + rx0 * 6.2, mid_py_m - uy0 * 0.8 + ry0 * 6.2),
                (bx, by),
            ]
            raw_app = LineString(app_ctrl_pts)
            n_c = max(14, int(round(raw_app.length / 3.0)) + 1)
            app_pts = [raw_app.interpolate(float(d)) for d in np.linspace(0.0, raw_app.length, n_c)]
            app_x = np.array([p.x for p in app_pts], dtype=np.float64)
            app_y = np.array([p.y for p in app_pts], dtype=np.float64)
            if n_c > 4:
                sm_x = gaussian_filter1d(app_x, sigma=0.8, mode="nearest")
                sm_y = gaussian_filter1d(app_y, sigma=0.8, mode="nearest")
                app_x[1:-1] = sm_x[1:-1]
                app_y[1:-1] = sm_y[1:-1]
            g_app_smooth = LineString(list(zip(app_x.tolist(), app_y.tolist())))
            rem_conn = float(g_app_smooth.length)
            for k in range(1, n_c):
                d_along = (k / (n_c - 1)) * rem_conn
                pz = float(bilinear_sample(dem, tf, np.array([app_x[k]]), np.array([app_y[k]]))[0])
                pz_u = (pz - Z_REF_M) * UNIT_PER_M
                exit_t = min(1.0, d_along / 6.0)
                y_u = (deck_y_u + 0.055) * (1.0 - exit_t) + pz_u * exit_t
                t3 = m_to_three(float(app_x[k]), float(app_y[k]), Z_REF_M, xc, yc)
                w_u = 0.08 if k == n_c - 1 else 0.12
                pts_three.append([round(t3[0], 4), round(y_u, 4), round(t3[2], 4), w_u, w_u])

            tot_len = float(main_full.length + g_br.length + rem_conn)
            routes.append({
                "id": len(routes),
                "from_lift": src_lid,
                "to_lift": 0,
                "to_mid_station": True,
                "name": "Під кріселкою → Місток → 12-та станція",
                "length_m": round(tot_len, 1),
                "is_traverse": False,
                "points": pts_three,
            })

    # Calibrated route choice weights leaving more skiers on Center slopes (especially from North L5)
    target_shares: dict[int, dict[str, float]] = {
        0: {"1": 0.50, "5": 0.32, "west": 0.18},
        1: {"1": 0.50, "5": 0.30, "west": 0.14, "0": 0.06},
        5: {"1": 0.56, "5": 0.30, "west": 0.14},
        6: {"1": 0.24, "5": 0.30, "west": 0.46},
        2: {"6": 0.48, "2": 0.28, "3": 0.24},
        3: {"2": 0.62, "3": 0.38},
    }
    for src_lid, grp_shares in target_shares.items():
        # Handle L0 non-mid-station normal pool separately from 30%-gated mid-station option
        if src_lid == 0:
            for r in routes:
                if r["from_lift"] == 0 and r.get("to_mid_station"):
                    r["weight"] = 1.0
            src_rs = [r for r in routes if r["from_lift"] == 0 and not r.get("to_mid_station")]
        else:
            src_rs = [r for r in routes if r["from_lift"] == src_lid]
        if not src_rs:
            continue

        def route_group(rt: dict[str, Any]) -> str:
            d = str(rt["to_lift"])
            if d in grp_shares:
                return d
            if rt["to_lift"] in (2, 3, 6) and "west" in grp_shares:
                return "west"
            return d

        present_groups = {route_group(r) for r in src_rs} & set(grp_shares.keys())
        avail_sum = sum(grp_shares[g] for g in present_groups) or 1.0
        for grp in present_groups:
            grp_target = grp_shares[grp] / avail_sum
            grp_rs = [r for r in src_rs if route_group(r) == grp]
            raw_ws = [2.0 if "Ч2" in str(r.get("name", "")) else 1.0 for r in grp_rs]
            raw_tot = sum(raw_ws) or 1.0
            for rt, rw in zip(grp_rs, raw_ws):
                rt["weight"] = round(grp_target * (rw / raw_tot), 4)

    for r in routes:
        r.setdefault("weight", 1.0)

    print("\n=== Web Ski Resort Routing Graph Summary ===")
    for lf in lifts_info:
        lid = lf["id"]
        n_out = sum(1 for r in routes if r["from_lift"] == lid)
        n_in = sum(1 for r in routes if r["to_lift"] == lid)
        print(f"  L{lid} ({lf['type']:<10}): out_routes={n_out}, in_routes={n_in} | {lf['name']}")
    print(f"Total connected downhill routes: {len(routes)}")
    return {"routes": routes}


def main() -> None:
    cfg = load_config(Path("config.yaml"))
    out_dir = Path("web/public/assets")
    out_dir.mkdir(parents=True, exist_ok=True)

    with rasterio.open("data/processed/dtm_3m.tif") as ds:
        dem_3_pre = ds.read(1).astype(np.float32)
        tf_3 = ds.transform
        bounds = ds.bounds
        R3, C3 = dem_3_pre.shape

    dem_3 = dem_3_pre.copy()

    # Load OSM layers early so we can carve the spring gully before computing terrain & normals
    pistes = gpd.read_file("data/raw/osm/pistes.geojson")
    pistes_t = pistes[(pistes["is_trostian"] == True) & (~pistes["osm_id"].isin(EXCLUDED_PISTE_IDS))].copy()
    pistes_cleared = pistes_t[pistes_t["difficulty"] != "freeride"].copy()
    roads = gpd.read_file("data/raw/osm/roads.geojson")
    ski_tracks = roads[roads["osm_id"].isin([187785546, 190913108])].copy()
    lifts_gdf = gpd.read_file("data/raw/osm/lifts_trostian.geojson")
    buildings = gpd.read_file("data/raw/osm/buildings.geojson")
    waterways = gpd.read_file("data/raw/osm/waterways.geojson")
    overpass_raw = json.loads(Path("data/raw/osm/overpass_raw.json").read_text(encoding="utf-8"))

    roi_w_m = bounds.right - bounds.left
    roi_h_m = bounds.top - bounds.bottom
    xc = 0.5 * (bounds.left + bounds.right)
    yc = 0.5 * (bounds.bottom + bounds.top)

    # Unified OSM multi-spring drainage network & 0.8x Mexican-hat terrain carving
    streams_info = build_unified_streams(waterways, dem_3_pre, tf_3, bounds, xc, yc)
    spring_line = streams_info["chair_spring_line"]
    stream_segs = streams_info["segs"]
    streams_export = {
        "carve": streams_info["carve"],
        "streams": streams_info["streams"],
    }
    streams_json_path = out_dir / "streams.json"
    streams_json_path.write_text(
        json.dumps(streams_export, separators=(",", ":"), ensure_ascii=False),
        encoding="utf-8",
    )

    gx_3 = tf_3.c + (np.arange(C3, dtype=np.float64) + 0.5) * tf_3.a
    gy_3 = tf_3.f + (np.arange(R3, dtype=np.float64) + 0.5) * tf_3.e
    gxx_3, gyy_3 = np.meshgrid(gx_3, gy_3)
    dz_3m = eval_streams_carve_pts(gxx_3.ravel(), gyy_3.ravel(), stream_segs, include_micro=True).reshape(R3, C3)
    dem_3 = (dem_3_pre + dz_3m).astype(np.float32)

    print(
        f"[WEB-PREP] streams.json: {len(streams_info['streams'])} streams "
        f"({streams_info['total_len_m']/1000:.2f} km, {streams_json_path.stat().st_size/1024:.1f} KB) | "
        f"carve_depth={streams_info['carve']['depth_m']:.2f}m max_width={streams_info['carve']['max_width_u']:.3f}u"
    )

    with rasterio.open("data/processed/tree_mask_3m.tif") as ds:
        tree_mask = ds.read(1).astype(np.uint8)
    with rasterio.open("data/processed/canopy_height_3m.tif") as ds:
        chm_3 = ds.read(1).astype(np.float32)
    with rasterio.open("data/processed/canopy_density_3m.tif") as ds:
        dens_3 = ds.read(1).astype(np.float32)

    # 1. Quantized Uint16 513x590 Heightfield (pre-carve so runtime high-LOD valley chunks carve cleanly once)
    dem_hi = dem_3_pre[0::2, 0::2].astype(np.float32)
    if dem_hi.shape[1] < 590:
        dem_hi = np.pad(dem_hi, ((0, 0), (0, 1)), mode="edge")
    R_hi, C_hi = dem_hi.shape
    y_hi = ((dem_hi - Z_REF_M) * UNIT_PER_M).astype(np.float32)
    y_min_u, y_max_u = float(y_hi.min()), float(y_hi.max())
    y_u16 = np.round(np.clip((y_hi - y_min_u) / max(y_max_u - y_min_u, 1e-5), 0.0, 1.0) * 65535.0).astype(np.uint16)
    y_u16.tofile(out_dir / "terrain_hi_u16.bin")
    print(f"[WEB-PREP] terrain_hi_u16.bin: {R_hi}x{C_hi} ({y_u16.nbytes/1024:.0f} KB), Y=[{y_min_u:.2f}, {y_max_u:.2f}]")

    # 2. Full 3m World-Space Normal Map (from carved dem_3 so outer edges blend smoothly)
    dy_s, dx_e = np.gradient(dem_3, 3.0, 3.0)
    nx, ny, nz = -dx_e, np.ones_like(dx_e), -dy_s
    nlen = np.sqrt(nx * nx + ny * ny + nz * nz)
    norm_rgb = np.stack([
        np.clip((nx / nlen * 0.5 + 0.5) * 255.0, 0, 255),
        np.clip((ny / nlen * 0.5 + 0.5) * 255.0, 0, 255),
        np.clip((nz / nlen * 0.5 + 0.5) * 255.0, 0, 255),
    ], axis=-1).astype(np.uint8)
    Image.fromarray(norm_rgb).save(out_dir / "terrain_normal_3m.png")

    width_u = roi_w_m * UNIT_PER_M
    height_u = roi_h_m * UNIT_PER_M

    def sample_valley_1m(xs_m: np.ndarray, ys_m: np.ndarray) -> np.ndarray:
        cols_f = np.clip((xs_m - tf_3.c) / tf_3.a - 0.5, 0.0, C3 - 1.001)
        rows_f = np.clip((ys_m - tf_3.f) / tf_3.e - 0.5, 0.0, R3 - 1.001)
        base_z = map_coordinates(dem_3_pre.astype(np.float64), [rows_f, cols_f], order=3, mode="nearest")
        dz = eval_streams_carve_pts(xs_m, ys_m, stream_segs, include_micro=False)
        return (base_z + dz).astype(np.float32)

    # Layer mask adjustments before computing surface texture & trees (already loaded above)

    piste_geoms = [g.buffer(4.5) for g in list(pistes_cleared.geometry) + list(ski_tracks.geometry) if g is not None and not g.is_empty]
    piste_rast = rasterize([(g, 1.0) for g in piste_geoms], out_shape=(R3, C3), transform=tf_3, fill=0.0, dtype="float32", all_touched=True)
    piste_soft = np.clip(gaussian_filter(piste_rast, sigma=1.4) * 1.2, 0.0, 1.0)
    forest_soft = np.clip(gaussian_filter(tree_mask.astype(np.float32), sigma=2.0), 0.0, 1.0)
    slope_norm = np.clip(np.degrees(np.arctan(np.hypot(dx_e, dy_s))) / 45.0, 0.0, 1.0)

    # Permanent ~3.0 m narrow compacted snow uptrack strictly under the uphill-right cable (+2.2 m) of each бугель (t-bar)
    tbar_right_offset_m = 2.2  # matches crossHalf = 0.22 Three.js units in lifts.js
    tbar_max_dist_m = 4.5
    tbar_up_lines: list[LineString] = []
    for _, r in lifts_gdf.iterrows():
        if str(r.get("aerialway")) != "t-bar" or r.geometry is None or r.geometry.is_empty:
            continue
        geom = r.geometry
        p0, p1 = geom.interpolate(0.0), geom.interpolate(geom.length)
        z0 = float(bilinear_sample(dem_3, tf_3, np.array([p0.x]), np.array([p0.y]))[0])
        z1 = float(bilinear_sample(dem_3, tf_3, np.array([p1.x]), np.array([p1.y]))[0])
        g_bt = geom if z0 <= z1 else LineString(list(reversed(geom.coords)))
        # Sample along lift matching pylon spans (~110m) so offset right vector aligns with Three.js upCable
        n_samp = max(2, int(round(g_bt.length / 25.0)) + 1)
        pts_u = [g_bt.interpolate(float(d)) for d in np.linspace(0.0, g_bt.length, n_samp)]
        shifted_coords: list[tuple[float, float]] = []
        for k in range(len(pts_u)):
            k0 = max(0, k - 1)
            k1 = min(len(pts_u) - 1, k + 1)
            dx_u = pts_u[k1].x - pts_u[k0].x
            dy_u = pts_u[k1].y - pts_u[k0].y
            hlen = max(1e-5, math.hypot(dx_u, dy_u))
            ux, uy = dx_u / hlen, dy_u / hlen
            # UTM uphill-right unit vector is (+uy, -ux), matching Three.js rightVec = (-tVec.z, 0, tVec.x)
            shifted_coords.append((pts_u[k].x + uy * tbar_right_offset_m, pts_u[k].y - ux * tbar_right_offset_m))
        tbar_up_lines.append(LineString(shifted_coords))

    tbar_sdf = compute_lines_sdf(tbar_up_lines, tbar_max_dist_m, (R3, C3), tf_3)

    surf_rgba = np.stack([
        (piste_soft * 255.0).astype(np.uint8),
        (forest_soft * 255.0).astype(np.uint8),
        (slope_norm * 255.0).astype(np.uint8),
        np.clip(128.0 + np.round(tbar_sdf * 127.0), 128.0, 255.0).astype(np.uint8),
    ], axis=-1)
    Image.fromarray(surf_rgba, mode="RGBA").save(out_dir / "terrain_surface_3m.png")

    # 2b. 3-Channel Road SDF: R=Slavsko road (190913103+), G=other residential/unclassified, B=service
    roi_box = box(bounds.left, bounds.bottom, bounds.right, bounds.top)

    def _clip_lines_to_roi(gdf_sub: gpd.GeoDataFrame, min_len_m: float = 5.0) -> list[LineString]:
        clipped: list[LineString] = []
        for g in gdf_sub.geometry:
            if g is None or g.is_empty:
                continue
            inter = g.intersection(roi_box)
            if inter.is_empty:
                continue
            parts = list(inter.geoms) if hasattr(inter, "geoms") else [inter]
            for part in parts:
                if part.geom_type == "LineString" and part.length >= min_len_m:
                    clipped.append(part)
        return clipped

    sub_r1 = roads[roads["osm_id"] == 190913103]
    sub_r2 = roads[roads["osm_id"] == 343183152]
    sub_r3 = roads[roads["osm_id"] == 343183150]
    if not sub_r1.empty and not sub_r2.empty and not sub_r3.empty:
        c1 = list(sub_r1.iloc[0].geometry.coords)[6:]
        c2 = list(sub_r2.iloc[0].geometry.coords)[1:]
        c3 = list(reversed(list(sub_r3.iloc[0].geometry.coords)))[1:]
        raw_road = LineString(c1 + c2 + c3)
        inter_road = raw_road.intersection(roi_box)
        if inter_road.geom_type == "MultiLineString":
            inter_road = max(inter_road.geoms, key=lambda g: g.length)
        slavsko_road_line: LineString | None = inter_road if inter_road.geom_type == "LineString" and inter_road.length > 50.0 else None
    else:
        slavsko_road_line = None

    road_max_dist_m = 6.0
    res_max_dist_m = 5.5
    svc_max_dist_m = 4.5

    road_sdf = compute_lines_sdf([slavsko_road_line], road_max_dist_m, (R3, C3), tf_3, start_taper_m=10.0) if slavsko_road_line is not None else np.zeros((R3, C3), dtype=np.float32)

    res_roads_sub = roads[roads["highway"].isin(["residential", "unclassified"]) & (~roads["osm_id"].isin([190913103, 343183152, 343183150]))]
    res_lines = _clip_lines_to_roi(res_roads_sub)
    res_sdf = compute_lines_sdf(res_lines, res_max_dist_m, (R3, C3), tf_3)

    svc_roads_sub = roads[roads["highway"] == "service"]
    svc_lines = _clip_lines_to_roi(svc_roads_sub)
    svc_sdf = compute_lines_sdf(svc_lines, svc_max_dist_m, (R3, C3), tf_3)

    road_u8 = np.round(road_sdf * 255.0).astype(np.uint8)
    res_u8 = np.round(res_sdf * 255.0).astype(np.uint8)
    svc_u8 = np.round(svc_sdf * 255.0).astype(np.uint8)
    road_rgb = np.stack([road_u8, res_u8, svc_u8], axis=-1)
    print(
        f"[WEB-PREP] terrain_road_3m.png (RGB): main={int((road_u8 > 0).sum()):,}px ({slavsko_road_line.length if slavsko_road_line else 0.0:.0f}m) | "
        f"residential={int((res_u8 > 0).sum()):,}px ({sum(l.length for l in res_lines):.0f}m, {len(res_lines)}seg) | "
        f"service={int((svc_u8 > 0).sum()):,}px ({sum(l.length for l in svc_lines):.0f}m, {len(svc_lines)}seg)"
    )
    Image.fromarray(road_rgb, mode="RGB").save(out_dir / "terrain_road_3m.png")

    # Bake 2x (1.5 m/px) stream coverage/bank/prog SDF texture; fall back to 1.5x (2.0 m/px) if >120 KB
    stream_sdf_path = out_dir / "terrain_stream_sdf.png"
    stream_w, stream_h = C3 * 2, R3 * 2
    stream_rgb = build_stream_sdf_texture(streams_export, bounds, xc, yc, stream_w, stream_h)
    Image.fromarray(stream_rgb, mode="RGB").save(stream_sdf_path, optimize=True)
    if stream_sdf_path.stat().st_size > 120 * 1024:
        stream_w, stream_h = round(C3 * 1.5), round(R3 * 1.5)
        stream_rgb = build_stream_sdf_texture(streams_export, bounds, xc, yc, stream_w, stream_h)
        Image.fromarray(stream_rgb, mode="RGB").save(stream_sdf_path, optimize=True)
    print(
        f"[WEB-PREP] terrain_stream_sdf.png: {stream_w}x{stream_h} ({stream_sdf_path.stat().st_size / 1024:.1f} KB, "
        f"water_px={int((stream_rgb[..., 0] > 8).sum()):,})"
    )

    # 3. Lean Low-Poly Carpathian Horizon (reuse cached GEM-15 binary if already generated)
    if (out_dir / "horizon_lo.bin").exists() and (out_dir / "horizon_lo_idx.bin").exists() and (out_dir / "sim_meta.json").exists():
        hor_info = json.loads((out_dir / "sim_meta.json").read_text(encoding="utf-8"))["horizon"]
        print(f"[WEB-PREP] Reusing cached Horizon 26x26 km: {hor_info['n_verts']:,} verts")
    else:
        hor_info = build_horizon(cfg, xc, yc, roi_w_m, roi_h_m, out_dir)

    # 3b. Extract Landmarks: Summit Huts, Grey Radio Tower, 12-та станція Mid-Station, Wooden Bridge & Spring
    to_utm = Transformer.from_crs("EPSG:4326", "EPSG:32634", always_xy=True)

    def find_overpass_node(nid: int, fb_lat: float, fb_lon: float) -> tuple[float, float]:
        for el in overpass_raw.get("elements", []):
            if el.get("type") == "node" and el.get("id") == nid:
                return to_utm.transform(float(el["lon"]), float(el["lat"]))
        return to_utm.transform(fb_lon, fb_lat)

    tower_x, tower_y = find_overpass_node(1984234034, 48.857414, 23.388512)
    tower_z = float(bilinear_sample(dem_3, tf_3, np.array([tower_x]), np.array([tower_y]))[0])
    radio_tower_info = {
        "name": "Тростян Радіовежа (50 м)",
        "pos": [round(v, 3) for v in m_to_three(tower_x, tower_y, tower_z, xc, yc)],
        "height_u": 5.0,
        "base_half_u": 0.34,
    }

    def footprint_params(geom: Any) -> tuple[float, float, float, float, float]:
        c = geom.centroid
        mrr = geom.minimum_rotated_rectangle
        coords = list(mrr.exterior.coords)
        dx1, dy1 = coords[1][0] - coords[0][0], coords[1][1] - coords[0][1]
        dx2, dy2 = coords[2][0] - coords[1][0], coords[2][1] - coords[1][1]
        e1, e2 = math.hypot(dx1, dy1), math.hypot(dx2, dy2)
        if e1 >= e2:
            len_m, wid_m = e1, e2
            yaw = math.atan2(dy1, dx1)
        else:
            len_m, wid_m = e2, e1
            yaw = math.atan2(dy2, dx2)
        return c.x, c.y, len_m, wid_m, yaw

    summit_hut_ids = {
        190913468: ("lodge", 0.68),
        190913376: ("hut", 0.44),
        190913691: ("hut", 0.42),
        190913722: ("hut", 0.38),
        564239355: ("station", 0.48),
    }
    huts_list: list[dict[str, Any]] = []
    extra_excl_geoms: list[Any] = [Point(tower_x, tower_y).buffer(6.5)]

    for oid, (kind, h_u) in summit_hut_ids.items():
        sub = buildings[buildings["osm_id"] == oid]
        if sub.empty:
            continue
        geom = sub.iloc[0].geometry
        if oid == 190913376:
            # Move hut near North бугель exit out of the lift exit path without clipping nearby spruces
            geom = shp_translate(geom, xoff=-6.5, yoff=6.5)
        bx, by, len_m, wid_m, yaw = footprint_params(geom)
        bz = float(bilinear_sample(dem_3, tf_3, np.array([bx]), np.array([by]))[0])
        huts_list.append({
            "osm_id": oid,
            "kind": kind,
            "has_smoke": True,
            "pos": [round(v, 3) for v in m_to_three(bx, by, bz, xc, yc)],
            "length_u": round(len_m * UNIT_PER_M, 3),
            "width_u": round(wid_m * UNIT_PER_M, 3),
            "height_u": h_u,
            "yaw": round(yaw, 4),
        })
        extra_excl_geoms.append(geom.buffer(4.0))

    # 3 satellite/OSM POI-verified wooden summit huts (fast_food 7071646586, rescue 7077879247 area, ridge kalyba)
    ff_x, ff_y = find_overpass_node(7071646586, 48.856667, 23.390319)
    doc_x, doc_y = find_overpass_node(7077879247, 48.856536, 23.390595)
    sat_huts_utm = [
        ("hut", ff_x, ff_y, 7.6, 5.2, 0.40, 2.65),
        ("hut", doc_x - 10.0, doc_y - 6.0, 8.2, 5.4, 0.42, 2.62),
        ("hut", ff_x - 20.0, ff_y + 11.0, 6.8, 4.8, 0.38, 2.72),
    ]
    for kind, hx, hy, lm, wm, hu, hyaw in sat_huts_utm:
        hz = float(bilinear_sample(dem_3, tf_3, np.array([hx]), np.array([hy]))[0])
        huts_list.append({
            "osm_id": 0,
            "kind": kind,
            "has_smoke": True,
            "pos": [round(v, 3) for v in m_to_three(hx, hy, hz, xc, yc)],
            "length_u": round(lm * UNIT_PER_M, 3),
            "width_u": round(wm * UNIT_PER_M, 3),
            "height_u": hu,
            "yaw": hyaw,
        })
        extra_excl_geoms.append(Point(hx, hy).buffer(4.5))

    # Center-2 (tilted_green) non-OSM T-bar corridor (from commit ee9372c)
    center2_bot_m = (676412.3298039904, 5414494.013202324)
    center2_top_m = (675345.2345997537, 5414243.568498482)
    extra_excl_geoms.append(LineString([center2_bot_m, center2_top_m]).buffer(6.0))

    # T-bar bottom wooden huts (Center L1/L8, West L2/L3/L4/L6; North L5 equalized below)
    tbar_base_osm_ids = [
        # Center L1 / L8
        194251368, 1461313572, 194251406, 1461313574, 1461313573, 194251475, 194251394,
        # Lower West L3
        1466215052, 1466215053, 1466215051, 1466215050, 1466215056, 1466215040, 1466215057, 1466215055, 1466215058,
        # Upper West L6
        193280563, 193280560, 193280558, 193280556, 193280553,
    ]
    for oid in tbar_base_osm_ids:
        sub = buildings[buildings["osm_id"] == oid]
        if sub.empty:
            continue
        if oid == 194251368:
            # Inverted-roof Center-2 station house from commit ee9372c
            bx = xc + 30.132 / UNIT_PER_M
            by = yc - 35.515 / UNIT_PER_M
            bz = float(bilinear_sample(dem_3, tf_3, np.array([bx]), np.array([by]))[0])
            huts_list.append({
                "osm_id": oid,
                "kind": "center_station_house",
                "has_smoke": True,
                "pos": [round(v, 3) for v in m_to_three(bx, by, bz, xc, yc)],
                "length_u": 1.9,
                "width_u": 0.96,
                "height_u": 0.64,
                "yaw": -1.3454,
                "roof_style": "inverted",
            })
            extra_excl_geoms.append(Point(bx, by).buffer(5.0))
            continue
        bx, by, len_m, wid_m, yaw = footprint_params(sub.iloc[0].geometry)
        if oid == 193280560:
            # Shift upper lift-base hut slightly up-left in map orientation (along green arrow, clear of cable)
            bx += 1.0
            by -= 5.0
        bz = float(bilinear_sample(dem_3, tf_3, np.array([bx]), np.array([by]))[0])
        len_u = max(0.45, min(1.75, len_m * UNIT_PER_M))
        wid_u = max(0.35, min(1.25, wid_m * UNIT_PER_M))
        huts_list.append({
            "osm_id": oid,
            "kind": "base_hut",
            "has_smoke": True,
            "pos": [round(v, 3) for v in m_to_three(bx, by, bz, xc, yc)],
            "length_u": round(len_u, 3),
            "width_u": round(wid_u, 3),
            "height_u": 0.44 if len_u > 0.9 else 0.38,
            "yaw": round(yaw, 4),
        })
        extra_excl_geoms.append(Point(bx, by).buffer(5.5) if oid == 193280560 else sub.iloc[0].geometry.buffer(4.0))

    # Additional satellite-clearing base huts right at L2, L4, and L5 lift stations
    lift_bots: dict[int, tuple[float, float]] = {}
    for idx_l, lrow in lifts_gdf.iterrows():
        lg = lrow.geometry
        lp0, lp1 = lg.interpolate(0.0), lg.interpolate(lg.length)
        lz0 = float(bilinear_sample(dem_3, tf_3, np.array([lp0.x]), np.array([lp0.y]))[0])
        lz1 = float(bilinear_sample(dem_3, tf_3, np.array([lp1.x]), np.array([lp1.y]))[0])
        bp = lp0 if lz0 <= lz1 else lp1
        lift_bots[int(idx_l)] = (bp.x, bp.y)

    tbar_sat_huts = [
        # Middle West L2 station wooden hut
        (lift_bots[2][0] + 12.0, lift_bots[2][1] + 10.0, 7.8, 5.4, 0.42, -0.45),
        # Far West L4 station wooden hut
        (lift_bots[4][0] + 14.0, lift_bots[4][1] - 16.0, 7.8, 5.4, 0.42, 0.35),
    ]

    # North L5 entry huts: 5 equalized perpendicular-ish houses
    # (tight uphill row of 3 above + 1 lower + 1 lower-far duplicate across clearing)
    l5_raw = lifts_gdf.iloc[5].geometry
    l5_p0, l5_p1 = l5_raw.interpolate(0.0), l5_raw.interpolate(l5_raw.length)
    l5_z0 = float(bilinear_sample(dem_3, tf_3, np.array([l5_p0.x]), np.array([l5_p0.y]))[0])
    l5_z1 = float(bilinear_sample(dem_3, tf_3, np.array([l5_p1.x]), np.array([l5_p1.y]))[0])
    l5_bt = l5_raw if l5_z0 <= l5_z1 else LineString(list(reversed(l5_raw.coords)))
    l5_b = l5_bt.interpolate(0.0)
    l5_n = l5_bt.interpolate(min(l5_bt.length, 60.0))
    l5_len = max(1e-4, math.hypot(l5_n.x - l5_b.x, l5_n.y - l5_b.y))
    ux5, uy5 = (l5_n.x - l5_b.x) / l5_len, (l5_n.y - l5_b.y) / l5_len
    rx5, ry5 = uy5, -ux5  # UTM uphill-right vector
    # Ridge (+X local) perpendicular to North L5 line: matches Three.js rightVec = (rx5, -ry5)
    yaw_l5_perp = math.atan2(ry5, rx5)
    north_hut_offsets = [
        (+18.5, -14.5, -0.02),  # Row #1 (above)
        (+26.5, -14.5, +0.02),  # Row #2 (above dup 1)
        (+34.5, -14.5, -0.01),  # Row #3 (above dup 2)
        (-2.5,  -14.5, +0.03),  # Below #1
        (+4.5,  -34.0, -0.03),  # Below #2 (further from lift & slightly higher)
    ]
    for along_m, across_m, dyaw in north_hut_offsets:
        hx = l5_b.x + ux5 * along_m + rx5 * across_m
        hy = l5_b.y + uy5 * along_m + ry5 * across_m
        tbar_sat_huts.append((hx, hy, 9.2, 6.4, 0.42, round(yaw_l5_perp + dyaw, 4)))
    for hx, hy, lm, wm, hu, hyaw in tbar_sat_huts:
        hz = float(bilinear_sample(dem_3, tf_3, np.array([hx]), np.array([hy]))[0])
        huts_list.append({
            "osm_id": 0,
            "kind": "base_hut",
            "has_smoke": True,
            "pos": [round(v, 3) for v in m_to_three(hx, hy, hz, xc, yc)],
            "length_u": round(lm * UNIT_PER_M, 3),
            "width_u": round(wm * UNIT_PER_M, 3),
            "height_u": hu,
            "yaw": hyaw,
        })
        extra_excl_geoms.append(Point(hx, hy).buffer(4.5))

    # 12-та станція mid-station pole, centered perpendicular platform, boarding spot & cabin
    l0_raw = lifts_gdf.iloc[0].geometry
    l0_p0, l0_p1 = l0_raw.interpolate(0.0), l0_raw.interpolate(l0_raw.length)
    z_l0_0 = float(bilinear_sample(dem_3, tf_3, np.array([l0_p0.x]), np.array([l0_p0.y]))[0])
    z_l0_1 = float(bilinear_sample(dem_3, tf_3, np.array([l0_p1.x]), np.array([l0_p1.y]))[0])
    l0_bt = l0_raw if z_l0_0 <= z_l0_1 else LineString(list(reversed(l0_raw.coords)))

    l0_len = float(l0_bt.length)
    n_spans_l0 = max(1, int(round(l0_len / 110.0)))
    dists_l0 = np.linspace(0.0, l0_len, n_spans_l0 + 1)

    raw_bx, raw_by = find_overpass_node(5436892342, 48.852560, 23.408566)
    raw_mid_u = float(l0_bt.project(Point(raw_bx, raw_by)) / l0_len)
    mid_pylon_idx_l0 = int(round(raw_mid_u * n_spans_l0))
    mid_u = float(mid_pylon_idx_l0 / n_spans_l0)

    p_mid_pt = l0_bt.interpolate(float(dists_l0[mid_pylon_idx_l0]))
    mid_px, mid_py = float(p_mid_pt.x), float(p_mid_pt.y)
    mid_pz = float(bilinear_sample(dem_3, tf_3, np.array([mid_px]), np.array([mid_py]))[0])

    p_prev_pt = l0_bt.interpolate(float(dists_l0[max(0, mid_pylon_idx_l0 - 1)]))
    p_next_pt = l0_bt.interpolate(float(dists_l0[min(n_spans_l0, mid_pylon_idx_l0 + 1)]))
    ldx, ldy = p_next_pt.x - p_prev_pt.x, p_next_pt.y - p_prev_pt.y
    llen = max(1e-5, math.hypot(ldx, ldy))
    ux0, uy0 = ldx / llen, ldy / llen
    rx0, ry0 = uy0, -ux0  # matches Three.js rightVec = (-tVec.z, 0, tVec.x) where upCable sits at +0.27u
    plat_yaw = math.atan2(ry0, rx0)

    board_x = mid_px + rx0 * 2.7
    board_y = mid_py + ry0 * 2.7
    board_z = float(bilinear_sample(dem_3, tf_3, np.array([board_x]), np.array([board_y]))[0])

    plat_w_u = 1.00
    plat_d_u = 0.72
    cab_l_u = 0.44
    cab_w_u = 0.34
    cab_h_u = 0.42
    cab_along_m = (plat_d_u * 0.5 + cab_w_u * 0.5) / UNIT_PER_M
    cab_across_m = (plat_w_u * 0.5 + cab_l_u * 0.5) / UNIT_PER_M
    cx = mid_px + ux0 * cab_along_m + rx0 * cab_across_m
    cy = mid_py + uy0 * cab_along_m + ry0 * cab_across_m
    cz = float(bilinear_sample(dem_3, tf_3, np.array([cx]), np.array([cy]))[0])
    cyaw = plat_yaw + math.radians(2.0)

    extra_excl_geoms.append(Point(cx, cy).buffer(5.5))
    extra_excl_geoms.append(Point(mid_px, mid_py).buffer(6.5))
    huts_list.append({
        "osm_id": 564239353,
        "kind": "mid_cabin",
        "has_smoke": True,
        "name": "12-та станція",
        "pos": [round(v, 3) for v in m_to_three(cx, cy, cz, xc, yc)],
        "length_u": cab_l_u,
        "width_u": cab_w_u,
        "height_u": cab_h_u,
        "yaw": round(cyaw, 4),
    })

    # Flat bank-embedded snow-covered wooden bridge: shifted downstream, rotated 5 deg CW, lowered & cropped to valley banks
    br_sub = pistes[pistes["osm_id"] == 784961382]
    br_coords = list(br_sub.iloc[0].geometry.coords)
    raw_x0, raw_y0 = br_coords[0]
    raw_x1, raw_y1 = br_coords[-1]
    br_dx, br_dy = raw_x1 - raw_x0, raw_y1 - raw_y0
    br_len = max(1.0, math.hypot(br_dx, br_dy))
    br_ux, br_uy = br_dx / br_len, br_dy / br_len

    orig_ref_line = LineString([(raw_x0 - br_ux * 5.5, raw_y0 - br_uy * 5.5), (raw_x1 + br_ux * 19.5, raw_y1 + br_uy * 19.5)])
    orig_inter = spring_line.intersection(orig_ref_line)
    s_orig = spring_line.project(orig_inter) if orig_inter.geom_type == "Point" else spring_line.project(Point(0.5 * (raw_x0 + raw_x1), 0.5 * (raw_y0 + raw_y1)))
    br_shift_dn_m = 6.0
    br_center = spring_line.interpolate(min(spring_line.length - 10.0, s_orig + br_shift_dn_m))

    rot_rad = -math.radians(5.0)
    cos_r, sin_r = math.cos(rot_rad), math.sin(rot_rad)
    br_ux, br_uy = br_ux * cos_r - br_uy * sin_r, br_ux * sin_r + br_uy * cos_r

    ds_prof = np.arange(-15.0, 15.01, 0.25)
    prof_xs = br_center.x + ds_prof * br_ux
    prof_ys = br_center.y + ds_prof * br_uy
    prof_zs = sample_valley_1m(prof_xs, prof_ys)
    stream_mid_z = float(sample_valley_1m(np.array([br_center.x]), np.array([br_center.y]))[0])
    w_crest = float(prof_zs[(ds_prof >= -14.0) & (ds_prof <= -5.0)].max())
    e_crest = float(prof_zs[(ds_prof >= 5.0) & (ds_prof <= 14.0)].max())

    snow_top_offset_m = 0.58
    snow_top_z_m = max(stream_mid_z + 2.0, min(w_crest, e_crest) - 0.45)
    deck_z_m = snow_top_z_m - snow_top_offset_m
    bridge_deck_y_u = (deck_z_m - Z_REF_M) * UNIT_PER_M

    w_hits = np.where((ds_prof < 0.0) & (prof_zs >= snow_top_z_m))[0]
    e_hits = np.where((ds_prof > 0.0) & (prof_zs >= snow_top_z_m))[0]
    d_west = float(ds_prof[w_hits[-1]]) if len(w_hits) else -9.0
    d_east = float(ds_prof[e_hits[0]]) if len(e_hits) else 6.5
    embed_m = 0.85
    br_x0 = br_center.x + (d_west - embed_m) * br_ux
    br_y0 = br_center.y + (d_west - embed_m) * br_uy
    br_x1 = br_center.x + (d_east + embed_m) * br_ux
    br_y1 = br_center.y + (d_east + embed_m) * br_uy
    br_line = LineString([(br_x0, br_y0), (br_x1, br_y1)])
    print(
        f"[WEB-PREP] Bridge shifted +{br_shift_dn_m:.1f}m downstream, rotated 5 deg CW "
        f"(hdg={math.degrees(math.atan2(br_uy, br_ux)):.1f} deg): deck={deck_z_m:.2f}m "
        f"(snow_top={snow_top_z_m:.2f}m), cropped len={br_line.length:.2f}m"
    )
    bridge_arch_u = 0.0
    br_p0_3 = m_to_three(br_x0, br_y0, Z_REF_M, xc, yc)
    br_p1_3 = m_to_three(br_x1, br_y1, Z_REF_M, xc, yc)
    bridge_info = {
        "osm_id": 784961382,
        "p0": [round(br_p0_3[0], 3), round(bridge_deck_y_u, 3), round(br_p0_3[2], 3)],
        "p1": [round(br_p1_3[0], 3), round(bridge_deck_y_u, 3), round(br_p1_3[2], 3)],
        "width_u": 0.30,
        "arch_u": 0.0,
    }
    extra_excl_geoms.extend(build_stream_exclusion_geoms(streams_export, xc, yc))
    extra_excl_geoms.append(LineString([(br_x0, br_y0), (br_x1, br_y1)]).buffer(5.0))
    if slavsko_road_line is not None:
        extra_excl_geoms.append(slavsko_road_line.buffer(3.5))
    p_conn_sub = pistes[pistes["osm_id"] == 784961383]
    if not p_conn_sub.empty:
        extra_excl_geoms.append(p_conn_sub.iloc[0].geometry.buffer(4.0))
    approach_line_m = LineString([
        (br_x1, br_y1),
        (mid_px + ux0 * 24.0 + rx0 * 16.8, mid_py + uy0 * 24.0 + ry0 * 16.8),
        (mid_px + ux0 * 13.0 + rx0 * 15.2, mid_py + uy0 * 13.0 + ry0 * 15.2),
        (mid_px + ux0 * 7.2 + rx0 * 14.2, mid_py + uy0 * 7.2 + ry0 * 14.2),
        (mid_px + ux0 * 1.6 + rx0 * 11.8, mid_py + uy0 * 1.6 + ry0 * 11.8),
        (mid_px - ux0 * 0.8 + rx0 * 6.2, mid_py - uy0 * 0.8 + ry0 * 6.2),
        (board_x, board_y),
    ])
    extra_excl_geoms.append(approach_line_m.buffer(4.0))
    p_main_sub = pistes[pistes["osm_id"] == 757450760]
    if not p_main_sub.empty:
        extra_excl_geoms.append(p_main_sub.iloc[0].geometry.buffer(3.5))

    # Parked cars waiting on the Slavsko gravel road near Center bottom clearing
    cars_list: list[dict[str, Any]] = []
    if slavsko_road_line is not None:
        car_specs = [
            # (along_m, side_offset_m, flip_dir, color_hex, length_u, width_u, height_u, yaw_jitter)
            (20.0, 0.7, False, "#4a5d42", 0.46, 0.20, 0.19, 0.05),   # Olive UAZ / 4x4 near turnaround
            (64.0, -0.6, True, "#d8dee4", 0.45, 0.19, 0.18, -0.04),  # Light silver/white SUV facing uphill
            (74.0, 0.65, True, "#3a526e", 0.47, 0.20, 0.19, 0.03),   # Slate blue 4x4 behind it
            (85.0, -0.55, False, "#8c3a34", 0.44, 0.19, 0.17, -0.05), # Muted burgundy hatchback
        ]
        for along_m, side_m, flip_dir, col_hex, clen, cwid, chgt, jyaw in car_specs:
            if along_m + 3.0 > slavsko_road_line.length:
                continue
            p_a = slavsko_road_line.interpolate(along_m)
            p_b = slavsko_road_line.interpolate(along_m + 3.0)
            tdx = p_b.x - p_a.x
            tdy = p_b.y - p_a.y
            tlen = max(1e-4, math.hypot(tdx, tdy))
            ux, uy = tdx / tlen, tdy / tlen
            # Left/right perpendicular shoulder offset in UTM
            px_m = p_a.x - uy * side_m
            py_m = p_a.y + ux * side_m
            pz_m = float(bilinear_sample(dem_3, tf_3, np.array([px_m]), np.array([py_m]))[0])
            # Three.js forward is +Z (south), East is +X -> yaw around +Y: atan2(dx3, dz3)
            yaw = math.atan2(ux, -uy) + (math.pi if flip_dir else 0.0) + jyaw
            cars_list.append({
                "pos": [round(v, 3) for v in m_to_three(px_m, py_m, pz_m, xc, yc)],
                "yaw": round(yaw, 4),
                "color": col_hex,
                "length_u": clen,
                "width_u": cwid,
                "height_u": chgt,
            })

    landmarks_out = {
        "huts": huts_list,
        "radio_tower": radio_tower_info,
        "mid_station": {
            "name": "12-та станція",
            "u": round(mid_u, 4),
            "platform_pos": [round(v, 4) for v in m_to_three(mid_px, mid_py, mid_pz, xc, yc)],
            "platform_yaw": round(plat_yaw, 4),
            "platform_width_u": plat_w_u,
            "platform_depth_u": plat_d_u,
            "board_pos": [round(v, 4) for v in m_to_three(board_x, board_y, board_z, xc, yc)],
        },
        "bridge": bridge_info,
        "cars": cars_list,
        "slavsko_road": {
            "name": "вулиця Августина Волошина (до Славського)",
            "length_m": round(float(slavsko_road_line.length), 1) if slavsko_road_line is not None else 0.0,
            "max_dist_m": road_max_dist_m,
        },
    }
    (out_dir / "landmarks.json").write_text(json.dumps(landmarks_out, indent=2, ensure_ascii=False), encoding="utf-8")
    print(f"[WEB-PREP] landmarks.json: {len(huts_list)} huts, tower={radio_tower_info['pos']}, bridge={bridge_info['p0']}->{bridge_info['p1']}, mid_u={mid_u:.3f}")

    # 4. 2x Denser, More Uniform Trees -> Quantized Uint16 (exclude landmarks/spring/bridge)
    extra_blds = gpd.GeoDataFrame(geometry=list(buildings.geometry) + extra_excl_geoms, crs=buildings.crs)
    tx_m, ty_m, tz_m, th_m, tr_m, tseed = sample_dense_web_trees(
        dem_3, tf_3, tree_mask, chm_3, dens_3, pistes_cleared, ski_tracks, lifts_gdf, extra_blds, roads
    )
    t_x = ((tx_m - xc) * UNIT_PER_M).astype(np.float32)
    t_y = ((tz_m - Z_REF_M) * UNIT_PER_M).astype(np.float32)
    t_z = (-(ty_m - yc) * UNIT_PER_M).astype(np.float32)
    t_h = (th_m * UNIT_PER_M).astype(np.float32)
    t_r = (tr_m * UNIT_PER_M).astype(np.float32)

    tree_cols = [t_x, t_y, t_z, t_h, t_r, tseed]
    tree_ranges = [[float(a.min()), float(a.max())] for a in tree_cols]
    tree_u16 = np.column_stack([
        np.round(np.clip((a - mn) / max(mx - mn, 1e-5), 0.0, 1.0) * 65535.0).astype(np.uint16)
        for a, (mn, mx) in zip(tree_cols, tree_ranges)
    ]).astype(np.uint16)
    # Note: separated base_trees / extra_trees layers are managed via generate_tree_layers.py
    # and spatially chunked at web build time (web/scripts/chunk-trees.mjs).
    tree_u16.tofile(out_dir / "trees_sim_u16.bin")
    print(f"[WEB-PREP] trees_sim_u16.bin: {len(tx_m):,} trees ({tree_u16.nbytes/1024:.0f} KB), h=[{th_m.min():.1f}, {th_m.max():.1f}] m")

    # 5. Ski Lifts JSON (bottom -> top)
    lifts_out: list[dict[str, Any]] = []
    for idx, row in lifts_gdf.iterrows():
        geom = row.geometry
        p0, p1 = geom.interpolate(0.0), geom.interpolate(geom.length)
        z0 = float(bilinear_sample(dem_3, tf_3, np.array([p0.x]), np.array([p0.y]))[0])
        z1 = float(bilinear_sample(dem_3, tf_3, np.array([p1.x]), np.array([p1.y]))[0])
        g_bt = geom if z0 <= z1 else LineString(list(reversed(geom.coords)))

        L = float(g_bt.length)
        n_spans = max(1, int(round(L / 110.0)))
        dists = np.linspace(0.0, L, n_spans + 1)
        pts = [g_bt.interpolate(float(d)) for d in dists]
        px = np.array([p.x for p in pts], dtype=np.float64)
        py = np.array([p.y for p in pts], dtype=np.float64)
        pz = bilinear_sample(dem_3, tf_3, px, py)

        aw = str(row["aerialway"])
        mid_pylon_idx = int(round(mid_u * (len(pts) - 1))) if int(idx) == 0 else -1
        pylon_list = [
            {
                "pos": [round(v, 4) for v in m_to_three(px[k], py[k], float(pz[k]), xc, yc)],
                "is_station": bool(k == 0 or k == len(pts) - 1),
                "is_mid_station": bool(k == mid_pylon_idx),
            }
            for k in range(len(pts))
        ]
        bot_3 = m_to_three(px[0], py[0], float(pz[0]), xc, yc)
        top_3 = m_to_three(px[-1], py[-1], float(pz[-1]), xc, yc)
        lift_entry: dict[str, Any] = {
            "id": int(idx),
            "name": str(row["name"] or aw),
            "type": aw,
            "length_m": round(L, 1),
            "bot_m": [float(px[0]), float(py[0])],
            "top_m": [float(px[-1]), float(py[-1])],
            "bot_3": [round(v, 4) for v in bot_3],
            "top_3": [round(v, 4) for v in top_3],
            "pylons": pylon_list,
        }
        if int(idx) == 0:
            lift_entry["mid_station"] = {
                "name": "12-та станція",
                "u": round(mid_u, 4),
                "platform_pos": [round(v, 4) for v in m_to_three(mid_px, mid_py, mid_pz, xc, yc)],
                "platform_yaw": round(plat_yaw, 4),
                "platform_width_u": plat_w_u,
                "platform_depth_u": plat_d_u,
                "mid_pylon_m": [float(mid_px), float(mid_py)],
                "lift_dir_m": [float(ux0), float(uy0)],
                "lift_right_m": [float(rx0), float(ry0)],
                "board_m": [float(board_x), float(board_y)],
                "board_pos": [round(v, 4) for v in m_to_three(board_x, board_y, board_z, xc, yc)],
                "bridge_p0_m": [float(br_x0), float(br_y0)],
                "bridge_p1_m": [float(br_x1), float(br_y1)],
                "bridge_deck_y_u": float(bridge_deck_y_u),
            }
        lifts_out.append(lift_entry)

    # Restore second Center T-bar (id=8, tilted_green) with current dem_3 elevations
    base_lifts_for_graph = list(lifts_out)
    c2_pylons_xz = [
        (28.733, 36.3487, True, False),
        (25.7601, 37.0303, False, True),
        (14.4366, 39.5876, False, False),
        (3.3908, 41.9943, False, False),
        (-7.657, 44.368, False, False),
        (-18.5634, 46.8217, False, False),
        (-29.4677, 49.3872, False, False),
        (-40.3919, 51.895, False, False),
        (-51.256, 54.5047, False, False),
        (-62.0998, 57.2831, False, False),
        (-71.4903, 59.7142, False, False),
        (-77.9765, 61.3932, True, False),
    ]
    c2_px_m = np.array([xc + px3 / UNIT_PER_M for px3, _, _, _ in c2_pylons_xz], dtype=np.float64)
    c2_py_m = np.array([yc - pz3 / UNIT_PER_M for _, pz3, _, _ in c2_pylons_xz], dtype=np.float64)
    c2_pz_m = bilinear_sample(dem_3, tf_3, c2_px_m, c2_py_m)
    c2_pylons = [
        {
            "pos": [round(px3, 4), round((float(c2_pz_m[k]) - Z_REF_M) * UNIT_PER_M, 4), round(pz3, 4)],
            "is_station": bool(is_st),
            "is_mid_station": False,
            "is_entry": bool(is_ent),
        }
        for k, (px3, pz3, is_st, is_ent) in enumerate(c2_pylons_xz)
    ]
    lifts_out.append({
        "id": 8,
        "name": 'Бугель "Центр-2" (не працює)',
        "type": "t-bar",
        "style": "tilted_green",
        "length_m": 1096.2,
        "bot_m": [float(center2_bot_m[0]), float(center2_bot_m[1])],
        "top_m": [float(center2_top_m[0]), float(center2_top_m[1])],
        "bot_3": list(c2_pylons[0]["pos"]),
        "top_3": list(c2_pylons[-1]["pos"]),
        "pylons": c2_pylons,
    })

    (out_dir / "lifts_sim.json").write_text(json.dumps(lifts_out, indent=2, ensure_ascii=False), encoding="utf-8")

    # 6. Connected Ski Graph with real asymmetric tree-free corridor widths
    fused_routes_path = out_dir / "paths__fused" / "routes.json"
    fused_routes_data = (
        json.loads(fused_routes_path.read_text(encoding="utf-8"))
        if fused_routes_path.exists()
        else None
    )

    obs_tx_m, obs_ty_m = tx_m, ty_m
    trees_meta_path = out_dir / "trees_chunks.json"
    trees_bin_path = out_dir / "trees_chunks_u16.bin"
    if trees_meta_path.exists() and trees_bin_path.exists():
        t_meta = json.loads(trees_meta_path.read_text(encoding="utf-8"))
        n_trees_c = int(t_meta.get("totalTrees", 0))
        t_ranges = t_meta.get("ranges")
        if n_trees_c > 0 and t_ranges and len(t_ranges) >= 3:
            t_raw = np.fromfile(trees_bin_path, dtype=np.uint16)
            if len(t_raw) == n_trees_c * 6:
                t_arr = t_raw.reshape(n_trees_c, 6)
                rx0, rx1 = float(t_ranges[0][0]), float(t_ranges[0][1])
                rz0, rz1 = float(t_ranges[2][0]), float(t_ranges[2][1])
                x3_t = rx0 + (t_arr[:, 0].astype(np.float64) / 65535.0) * (rx1 - rx0)
                z3_t = rz0 + (t_arr[:, 2].astype(np.float64) / 65535.0) * (rz1 - rz0)
                obs_tx_m = xc + x3_t / UNIT_PER_M
                obs_ty_m = yc - z3_t / UNIT_PER_M

    obs_centers = np.zeros((R3, C3), dtype=bool)
    t_cols = np.clip(((obs_tx_m - tf_3.c) / tf_3.a).astype(int), 0, C3 - 1)
    t_rows = np.clip(((obs_ty_m - tf_3.f) / tf_3.e).astype(int), 0, R3 - 1)
    obs_centers[t_rows, t_cols] = True
    # Also mark huts & tower & lift lines as non-ski obstacles
    obs_huts = [Point(xc + h["pos"][0] * 10.0, yc - h["pos"][2] * 10.0).buffer(max(h["length_u"], h["width_u"]) * 5.0 + 1.5) for h in huts_list]
    obs_huts.append(Point(tower_x, tower_y).buffer(4.0))
    obs_centers |= rasterize_bool(obs_huts, 0.0, (R3, C3), tf_3)
    obs_centers |= rasterize_bool(list(lifts_gdf.geometry) + [LineString([center2_bot_m, center2_top_m])], 1.5, (R3, C3), tf_3)
    clear_dist_m = distance_transform_edt(~obs_centers) * 3.0

    ski_graph = build_ski_graph(
        base_lifts_for_graph,
        pistes_t,
        roads,
        dem_3,
        tf_3,
        xc,
        yc,
        clear_dist_m=clear_dist_m,
        fused_routes=fused_routes_data,
    )
    (out_dir / "ski_graph.json").write_text(json.dumps(ski_graph, ensure_ascii=False), encoding="utf-8")

    # 7. Exact Summit-Below Camera Target at Median Slope Elevation
    peaks = gpd.read_file("data/raw/osm/peaks.geojson")
    sx_m, sy_m = 675372.0, 5414271.2
    if not peaks.empty:
        tr = peaks[peaks["name"].astype(str).str.contains("Тростян|Trost", case=False, na=False)]
        if not tr.empty:
            sx_m, sy_m = float(tr.iloc[0].geometry.x), float(tr.iloc[0].geometry.y)
    summit_z_m = float(bilinear_sample(dem_3, tf_3, np.array([sx_m]), np.array([sy_m]))[0])

    # Median elevation across all Trostian ski pistes
    piste_zs = []
    for g in pistes_t.geometry:
        if g.geom_type == "LineString":
            ds_p = np.linspace(0.0, g.length, max(5, int(g.length / 20.0)))
            pts_p = [g.interpolate(float(d)) for d in ds_p]
            pz = bilinear_sample(dem_3, tf_3, np.array([p.x for p in pts_p]), np.array([p.y for p in pts_p]))
            piste_zs.extend(pz.tolist())
    median_slope_z_m = float(np.median(piste_zs))
    cam_target_3 = m_to_three(sx_m, sy_m, median_slope_z_m, xc, yc)
    summit_top_3 = m_to_three(sx_m, sy_m, summit_z_m, xc, yc)
    print(f"[WEB-PREP] Summit top={summit_z_m:.1f}m | Median slope elev={median_slope_z_m:.1f}m | camera_target_3={[round(v,2) for v in cam_target_3]}")

    meta = {
        "unit_per_m": UNIT_PER_M,
        "z_ref_m": Z_REF_M,
        "camera_target_3": [round(v, 3) for v in cam_target_3],
        "summit_top_3": [round(v, 3) for v in summit_top_3],
        "terrain": {
            "width_u": round(float(roi_w_m * UNIT_PER_M), 3),
            "height_u": round(float(roi_h_m * UNIT_PER_M), 3),
            "rows": int(R_hi),
            "cols": int(C_hi),
            "z_min_u": round(y_min_u, 4),
            "z_max_u": round(y_max_u, 4),
        },
        "horizon": hor_info,
        "trees": {
            "n_trees": int(len(tx_m)),
            "ranges": tree_ranges,
        },
    }
    (out_dir / "sim_meta.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    export_map_routes(Path(__file__).resolve().parent, out_dir)
    print(f"[WEB-PREP] Complete -> {out_dir}")


def _normalize_map_feature(raw_feature: dict[str, Any]) -> dict[str, Any]:
    """Normalize extracted My Maps route/lift metadata into decoupled map-mode schema."""
    raw_name = str(raw_feature["name"]).strip()
    raw_cat = str(raw_feature["category"]).strip()
    geom_type = str(raw_feature["geometry_type"]).strip()
    style = raw_feature.get("style") or {}
    width_val = style.get("width")
    width = None if width_val is None else round(float(width_val), 2)

    if raw_cat == "lift" and raw_name.startswith("Навчальний витяг"):
        category = "babyLift"
    else:
        category = raw_cat

    # Label normalization
    if category in ("lift", "babyLift"):
        label = re.sub(r"\s+2шт\.?$", "", raw_name, flags=re.IGNORECASE).strip()
    elif raw_name == "Trail #5 (K5)":
        label = "K5"
    elif raw_name == "Midl West - Wild West":
        label = "Середній - Дикий захід"
    else:
        trasa_m = re.match(r"^Траса\s*\(([^)]+)\)$", raw_name, flags=re.IGNORECASE)
        label = trasa_m.group(1).strip() if trasa_m else raw_name

    # Badge vs named label classification
    if category == "babyLift":
        label_style = "babyLift"
    elif geom_type == "LineString" and re.match(r"^[СCКKЧ]\d+\.\d+(?:\.\d+)*$", label):
        label_style = "subBadge"
    elif geom_type == "LineString" and re.match(r"^[СCКKЧ]\d+$", label):
        label_style = "badge"
    else:
        label_style = "named"

    is_thin = bool(category not in ("lift", "babyLift") and width is not None and width <= 1.5)
    if category == "lift":
        tier = 1
    elif category == "babyLift":
        tier = 1.2
    elif is_thin:
        tier = 3
    elif label_style in ("badge", "subBadge") or category in ("beginner", "intermediate", "pro"):
        tier = 1.5
    else:
        tier = 2

    include_in_fit = raw_name != "To Ternavka"
    coords_out = [
        [round(float(p[0]), 2), None if p[1] is None else round(float(p[1]), 2), round(float(p[2]), 2)]
        for p in raw_feature.get("coords_three", [])
    ]

    entry: dict[str, Any] = {
        "id": int(raw_feature["id"]),
        "category": category,
        "label": label,
        "geometry_type": geom_type,
        "width": width,
        "thin": is_thin,
        "labelStyle": label_style,
        "tier": tier,
        "in_roi": str(raw_feature.get("in_roi", "all")),
        "includeInFit": include_in_fit,
        "coords": coords_out,
    }
    if raw_name == "To Ternavka":
        entry["anchorFractions"] = [0.22, 0.34, 0.14]
    return entry


def _format_routes_json(features: list[dict[str, Any]]) -> str:
    """Serialize routes cleanly with one feature block per entry for readable diffs."""
    blocks = []
    for f in features:
        fields = [
            f'      "id": {json.dumps(f["id"])}',
            f'      "category": {json.dumps(f["category"], ensure_ascii=False)}',
            f'      "label": {json.dumps(f["label"], ensure_ascii=False)}',
            f'      "geometry_type": {json.dumps(f["geometry_type"])}',
            f'      "width": {json.dumps(f["width"])}',
            f'      "thin": {json.dumps(f["thin"])}',
            f'      "labelStyle": {json.dumps(f["labelStyle"])}',
            f'      "tier": {json.dumps(f["tier"])}',
            f'      "in_roi": {json.dumps(f["in_roi"])}',
            f'      "includeInFit": {json.dumps(f["includeInFit"])}',
        ]
        if "anchorFractions" in f:
            fields.append(f'      "anchorFractions": {json.dumps(f["anchorFractions"])}')
        fields.append(f'      "coords": {json.dumps(f["coords"], separators=(",", ":"))}')
        blocks.append("    {\n" + ",\n".join(fields) + "\n    }")
    return "{\n  \"features\": [\n" + ",\n".join(blocks) + "\n  ]\n}\n"


def export_map_routes(root_dir: Path, out_dir: Path) -> None:
    """Export decoupled map route data into paths__original/ and paths__fused/."""
    src_path = root_dir / "data" / "raw" / "mymaps" / "trostian_routes.json"
    if not src_path.exists():
        print(f"[WEB-PREP] Skipping map routes (missing {src_path})")
        return

    raw = json.loads(src_path.read_text(encoding="utf-8"))
    features = [_normalize_map_feature(f) for f in raw.get("features", [])]
    payload = _format_routes_json(features)

    orig_path = out_dir / "paths__original" / "routes.json"
    orig_path.parent.mkdir(parents=True, exist_ok=True)
    orig_path.write_text(payload, encoding="utf-8")

    fused_path = out_dir / "paths__fused" / "routes.json"
    fused_path.parent.mkdir(parents=True, exist_ok=True)
    if not fused_path.exists():
        fused_path.write_text(payload, encoding="utf-8")
        fused_note = "created copy"
    else:
        fused_note = "preserved existing"

    print(
        f"[WEB-PREP] paths__original/routes.json: {len(features)} features "
        f"({orig_path.stat().st_size / 1024:.1f} KB); paths__fused/routes.json ({fused_note})"
    )


if __name__ == "__main__":
    main()
