#!/usr/bin/env python3
"""Generate separated 'base_trees' and 'extra_trees' (gap-filling trees)
into web/assets_src/trees/ so web builds can spatially chunk and cull them cleanly.
"""

from __future__ import annotations

import argparse
import base64
from collections import defaultdict
import json
import math
from pathlib import Path
import sys
from typing import Any

import geopandas as gpd
import numpy as np
from PIL import Image
import rasterio
from rasterio.features import rasterize
from scipy.ndimage import distance_transform_edt, gaussian_filter, gaussian_filter1d, minimum_filter1d
from shapely.geometry import LineString, Point, Polygon

_SIM_BUILDER_DIR = Path(__file__).resolve().parent
if str(_SIM_BUILDER_DIR) not in sys.path:
    sys.path.insert(0, str(_SIM_BUILDER_DIR))

from springs_pipeline import (
    build_stream_exclusion_geoms,
    eval_streams_carve_pts,
    streams_json_to_segs,
)


UNIT_PER_M = 0.1
ROOT = _SIM_BUILDER_DIR.parents[1]
TERRAIN_DATA_DIR = ROOT / "terrain_builder" / "data"
ASSETS_DIR = ROOT / "web" / "public" / "assets"
OUT_DIR = ROOT / "web" / "assets_src" / "trees"


def _resolve_lifts_geojson(osm_dir: Path) -> Path:
    canonical = osm_dir / "lifts.geojson"
    return canonical if canonical.exists() else (osm_dir / "lifts_trostian.geojson")


def rasterize_bool(geoms: list[Any], buf_m: float, shape: tuple[int, int], tf: rasterio.Affine) -> np.ndarray:
    b_geoms = [g.buffer(buf_m) if buf_m > 0 else g for g in geoms if g is not None and not g.is_empty]
    if not b_geoms:
        return np.zeros(shape, dtype=bool)
    return rasterize(
        [(g, 1) for g in b_geoms],
        out_shape=shape,
        transform=tf,
        fill=0,
        dtype="uint8",
        all_touched=True,
    ) > 0


def dequantize_u16(u16: np.ndarray, ranges: list[list[float]]) -> list[np.ndarray]:
    return [
        (mn + (u16[:, k].astype(np.float64) / 65535.0) * (mx - mn)).astype(np.float32)
        for k, (mn, mx) in enumerate(ranges)
    ]


def quantize_to_u16(cols: list[np.ndarray]) -> tuple[np.ndarray, list[list[float]]]:
    ranges = [[float(a.min()), float(a.max())] for a in cols]
    u16 = np.column_stack([
        np.round(np.clip((a - mn) / max(mx - mn, 1e-5), 0.0, 1.0) * 65535.0).astype(np.uint16)
        for a, (mn, mx) in zip(cols, ranges)
    ]).astype(np.uint16)
    return u16, ranges


def load_or_preserve_base_trees(refresh_base: bool = False) -> tuple[np.ndarray, list[list[float]], dict[str, Any]]:
    sim_meta = json.loads((ASSETS_DIR / "sim_meta.json").read_text(encoding="utf-8"))
    base_bin_path = OUT_DIR / "base_trees_u16.bin"
    layers_meta_path = OUT_DIR / "trees_layers_meta.json"

    if not refresh_base and base_bin_path.exists() and layers_meta_path.exists():
        layers_meta = json.loads(layers_meta_path.read_text(encoding="utf-8"))
        base_meta = layers_meta["layers"]["base_trees"]
        base_u16 = np.fromfile(base_bin_path, dtype=np.uint16).reshape(-1, 6)
        if len(base_u16) != int(base_meta["count"]):
            raise RuntimeError(
                f"Existing base_trees_u16.bin count {len(base_u16)} != metadata count {base_meta['count']}"
            )
        return base_u16, base_meta["ranges"], sim_meta

    legacy_bin = ASSETS_DIR / "trees_sim_u16.bin"
    if not legacy_bin.exists():
        raise FileNotFoundError(
            f"Neither {base_bin_path} nor {legacy_bin} exists to initialize base_trees."
        )
    raw_bytes = legacy_bin.read_bytes()
    base_u16 = np.frombuffer(raw_bytes, dtype=np.uint16).reshape(-1, 6).copy()
    OUT_DIR.mkdir(parents=True, exist_ok=True)
    base_bin_path.write_bytes(raw_bytes)
    return base_u16, sim_meta["trees"]["ranges"], sim_meta


def sample_terrain_y_planar(
    xs_u: np.ndarray,
    zs_u: np.ndarray,
    terrain_y: np.ndarray,
    rows: int,
    cols: int,
    width_u: float,
    height_u: float,
) -> np.ndarray:
    """Exact match to sampleTerrainY() planar-triangle interpolation in web/src/main.js."""
    u = np.clip(xs_u / width_u + 0.5, 0.0, 1.0) * (cols - 1)
    v = np.clip(zs_u / height_u + 0.5, 0.0, 1.0) * (rows - 1)
    mc0 = np.minimum(cols - 2, np.floor(u).astype(np.int64))
    mr0 = np.minimum(rows - 2, np.floor(v).astype(np.int64))
    dc = u - mc0
    dr = v - mr0

    ya = terrain_y[mr0, mc0]
    yb = terrain_y[mr0 + 1, mc0]
    yc = terrain_y[mr0 + 1, mc0 + 1]
    yd = terrain_y[mr0, mc0 + 1]

    upper = (dc + dr) <= 1.0
    out = np.where(
        upper,
        ya + dc * (yd - ya) + dr * (yb - ya),
        yc + (1.0 - dc) * (yb - yc) + (1.0 - dr) * (yd - yc),
    )
    return out.astype(np.float32)


def sample_terrain_with_valley(
    xs_u: np.ndarray,
    zs_u: np.ndarray,
    terr_y: np.ndarray,
    sim_meta: dict[str, Any],
    xc: float | None = None,
    yc: float | None = None,
    stream_segs: dict[str, Any] | None = None,
) -> np.ndarray:
    """Sample planar-triangle terrain Y + unified procedural stream carve for tree grounding."""
    t_info = sim_meta["terrain"]
    t_rows = int(t_info["rows"])
    t_cols = int(t_info["cols"])
    width_u = float(t_info["width_u"])
    height_u = float(t_info["height_u"])
    out = sample_terrain_y_planar(xs_u, zs_u, terr_y, t_rows, t_cols, width_u, height_u)

    if stream_segs is not None and xc is not None and yc is not None:
        xs_m = xc + xs_u.astype(np.float64) / UNIT_PER_M
        ys_m = yc - zs_u.astype(np.float64) / UNIT_PER_M
        dz_m = eval_streams_carve_pts(xs_m, ys_m, stream_segs, include_micro=False)
        out = (out + dz_m * UNIT_PER_M).astype(np.float32)
    return out


def pack_extra_trees(
    order: np.ndarray,
    xs: np.ndarray,
    ys: np.ndarray,
    r_vis: np.ndarray,
    h_m: np.ndarray,
    bx_m: np.ndarray,
    by_m: np.ndarray,
    br_m: np.ndarray,
    spacing_mult: float,
    min_gap: float,
) -> np.ndarray:
    cell_size = float(2.0 * max(float(np.max(r_vis)), float(np.max(br_m))) * spacing_mult + min_gap + 0.5)
    grid: dict[tuple[int, int], list[tuple[float, float, float]]] = defaultdict(list)

    for x, y, r in zip(bx_m, by_m, br_m):
        gx = int(math.floor(float(x) / cell_size))
        gy = int(math.floor(float(y) / cell_size))
        grid[(gx, gy)].append((float(x), float(y), float(r)))

    keep_idx: list[int] = []
    for i in order:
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

    return np.array(keep_idx, dtype=np.int64)


def load_manual_tree_edits() -> dict[str, Any]:
    edits_path = OUT_DIR / "manual_tree_edits.json"
    if not edits_path.exists():
        edits_path = ROOT / "config" / "Trostian" / "tree_edits.json"
    if not edits_path.exists():
        return {
            "add_trees": [],
            "add_zones": [],
            "remove_points": [],
            "remove_corridors": [],
            "remove_zones": [],
            "ski_route_overrides": [],
        }
    data = json.loads(edits_path.read_text(encoding="utf-8"))
    return {
        "add_trees": list(data.get("add_trees") or []),
        "add_zones": list(data.get("add_zones") or []),
        "remove_points": list(data.get("remove_points") or []),
        "remove_corridors": list(data.get("remove_corridors") or []),
        "remove_zones": list(data.get("remove_zones") or []),
        "ski_route_overrides": list(data.get("ski_route_overrides") or []),
    }


def build_manual_removal_geoms(
    edits: dict[str, Any], xc: float, yc: float
) -> tuple[list[tuple[Any, float]], list[tuple[Any, float]], list[tuple[Any, float]]]:
    """Return (remove_zones, remove_corridors, remove_points) as lists of (UTM shapely geom, extra_margin_m)."""
    zone_geoms: list[tuple[Any, float]] = []
    for z in edits.get("remove_zones", []):
        poly_xz = z.get("polygon_xz") or []
        if len(poly_xz) < 3:
            continue
        coords_m = [(xc + float(x) / UNIT_PER_M, yc - float(zc) / UNIT_PER_M) for x, zc in poly_xz]
        poly = Polygon(coords_m)
        if not poly.is_empty:
            zone_geoms.append((poly, float(z.get("margin_u", 0.0)) / UNIT_PER_M))

    corridor_geoms: list[tuple[Any, float]] = []
    for c in edits.get("remove_corridors", []):
        pts_xz = c.get("coords_xz") or []
        if len(pts_xz) < 2:
            continue
        coords_m = [(xc + float(x) / UNIT_PER_M, yc - float(zc) / UNIT_PER_M) for x, zc in pts_xz]
        line = LineString(coords_m)
        if not line.is_empty:
            corridor_geoms.append((line, float(c.get("clear_u", 0.0)) / UNIT_PER_M))

    point_geoms: list[tuple[Any, float]] = []
    for g in edits.get("remove_points", []):
        rad_m = float(g.get("radius_u", 0.25)) / UNIT_PER_M
        for x, zc in g.get("coords_xz") or []:
            point_geoms.append((Point(xc + float(x) / UNIT_PER_M, yc - float(zc) / UNIT_PER_M), rad_m))

    return zone_geoms, corridor_geoms, point_geoms


def _resample_smoothed_override(
    control_xz: list[list[float]], step_u: float
) -> tuple[np.ndarray, np.ndarray]:
    """Build a smoothly resampled XZ polyline through control_xz while pinning both endpoints."""
    raw_line = LineString([(float(x), float(z)) for x, z in control_xz])
    total_len = float(raw_line.length)
    n_dense = max(12, int(round(total_len / max(step_u, 0.2))) + 1)
    ds = np.linspace(0.0, total_len, n_dense)
    xs = np.array([raw_line.interpolate(float(d)).x for d in ds], dtype=np.float64)
    zs = np.array([raw_line.interpolate(float(d)).y for d in ds], dtype=np.float64)
    if n_dense >= 5:
        sm_x = gaussian_filter1d(xs, sigma=0.8, mode="nearest")
        sm_z = gaussian_filter1d(zs, sigma=0.8, mode="nearest")
        xs[1:-1] = sm_x[1:-1]
        zs[1:-1] = sm_z[1:-1]
    return xs, zs


def refresh_ski_graph_widths(all_routes: bool = False) -> None:
    """Apply ski_route_overrides and recompute lw/rw corridor widths (affected routes or all routes)."""
    edits = load_manual_tree_edits()

    with rasterio.open(TERRAIN_DATA_DIR / "processed" / "dtm_3m.tif") as ds:
        r3, c3 = ds.read(1).shape
        tf_3 = ds.transform
        bounds = ds.bounds
    xc = 0.5 * (bounds.left + bounds.right)
    yc = 0.5 * (bounds.bottom + bounds.top)

    sim_meta = json.loads((ASSETS_DIR / "sim_meta.json").read_text(encoding="utf-8"))
    t_info = sim_meta["terrain"]
    t_rows_h = int(t_info["rows"])
    t_cols_h = int(t_info["cols"])
    z_min_u = float(t_info["z_min_u"])
    z_max_u = float(t_info["z_max_u"])
    terr_u16 = np.fromfile(ASSETS_DIR / "terrain_hi_u16.bin", dtype=np.uint16).reshape(t_rows_h, t_cols_h)
    terr_y = (z_min_u + (terr_u16.astype(np.float32) / 65535.0) * (z_max_u - z_min_u)).astype(np.float32)
    streams_path = ASSETS_DIR / "streams.json"
    streams_data = json.loads(streams_path.read_text(encoding="utf-8")) if streams_path.exists() else None
    stream_segs = streams_json_to_segs(streams_data, xc, yc) if streams_data else None

    ski_graph_path = ASSETS_DIR / "ski_graph.json"
    ski_graph = json.loads(ski_graph_path.read_text(encoding="utf-8"))
    routes_by_id = {int(r["id"]): r for r in ski_graph.get("routes", [])}

    # 1. Apply declarative ski_route_overrides first (prefix replacement with exact terrain Y)
    overridden_ids: set[int] = set()
    for ov in edits.get("ski_route_overrides", []):
        ctrl_xz = ov.get("control_xz") or []
        if len(ctrl_xz) < 2:
            continue
        rejoin_z = float(ov["rejoin_z"])
        step_u = float(ov.get("step_u", 0.68))
        xs_u, zs_u = _resample_smoothed_override(ctrl_xz, step_u)
        ys_u = sample_terrain_with_valley(
            xs_u.astype(np.float32), zs_u.astype(np.float32), terr_y, sim_meta, xc, yc, stream_segs
        )
        prefix_pts = [
            [round(float(xs_u[k]), 4), round(float(ys_u[k]), 4), round(float(zs_u[k]), 4), 0.24, 0.24]
            for k in range(len(xs_u))
        ]
        for rid_raw in ov.get("route_ids", []):
            rid = int(rid_raw)
            route = routes_by_id.get(rid)
            if not route:
                continue
            old_pts = route.get("points") or []
            rejoin_idx = next((k for k, p in enumerate(old_pts) if float(p[2]) <= rejoin_z), None)
            if rejoin_idx is None:
                continue
            # Avoid duplicating the rejoin point if the override already ends right on it
            tail = old_pts[rejoin_idx + 1 :] if (
                math.hypot(float(old_pts[rejoin_idx][0]) - float(xs_u[-1]), float(old_pts[rejoin_idx][2]) - float(zs_u[-1])) < 0.25
            ) else old_pts[rejoin_idx:]
            new_pts = prefix_pts + tail
            route["points"] = new_pts
            seg_len_u = sum(
                math.hypot(float(new_pts[k + 1][0]) - float(new_pts[k][0]), float(new_pts[k + 1][2]) - float(new_pts[k][2]))
                for k in range(len(new_pts) - 1)
            )
            route["length_m"] = round(seg_len_u / UNIT_PER_M, 1)
            overridden_ids.add(rid)
            print(
                f"[SKI-OVERRIDE] sg{rid} ({route.get('name')}): replaced [: {rejoin_idx}] with {len(prefix_pts)} pts "
                f"(total={len(new_pts)}, len={route['length_m']:.1f}m)"
            )

    # 2. Collect manual edit XZ geometry so we only refresh lw/rw on affected routes (no churn elsewhere)
    edit_geoms_xz: list[Any] = []
    for g in edits.get("add_trees", []):
        for x, zc in g.get("coords_xz") or []:
            edit_geoms_xz.append(Point(float(x), float(zc)))
    for z in edits.get("add_zones", []):
        if len(z.get("polygon_xz") or []) >= 3:
            edit_geoms_xz.append(Polygon([(float(x), float(zc)) for x, zc in z["polygon_xz"]]))
    for g in edits.get("remove_points", []):
        for x, zc in g.get("coords_xz") or []:
            edit_geoms_xz.append(Point(float(x), float(zc)))
    for c in edits.get("remove_corridors", []):
        if len(c.get("coords_xz") or []) >= 2:
            edit_geoms_xz.append(LineString([(float(x), float(zc)) for x, zc in c["coords_xz"]]))
    for z in edits.get("remove_zones", []):
        if len(z.get("polygon_xz") or []) >= 3:
            edit_geoms_xz.append(Polygon([(float(x), float(zc)) for x, zc in z["polygon_xz"]]))

    def route_is_affected(route: dict[str, Any]) -> bool:
        if int(route["id"]) in overridden_ids:
            return True
        if not edit_geoms_xz:
            return False
        pts = route.get("points") or []
        if len(pts) < 2:
            return False
        r_line = LineString([(float(p[0]), float(p[2])) for p in pts])
        return any(r_line.distance(g) <= 10.0 for g in edit_geoms_xz)

    # 3. Build obstacle distance field from final chunked trees + houses + tower + lifts
    t_meta = json.loads((ASSETS_DIR / "trees_chunks.json").read_text(encoding="utf-8"))
    n_trees = int(t_meta.get("totalTrees", 0))
    t_ranges = t_meta["ranges"]
    t_arr = np.fromfile(ASSETS_DIR / "trees_chunks_u16.bin", dtype=np.uint16).reshape(n_trees, 6)
    rx0, rx1 = float(t_ranges[0][0]), float(t_ranges[0][1])
    rz0, rz1 = float(t_ranges[2][0]), float(t_ranges[2][1])
    x3_t = rx0 + (t_arr[:, 0].astype(np.float64) / 65535.0) * (rx1 - rx0)
    z3_t = rz0 + (t_arr[:, 2].astype(np.float64) / 65535.0) * (rz1 - rz0)
    obs_tx_m = xc + x3_t / UNIT_PER_M
    obs_ty_m = yc - z3_t / UNIT_PER_M

    obs_centers = np.zeros((r3, c3), dtype=bool)
    t_cols = np.clip(((obs_tx_m - tf_3.c) / tf_3.a).astype(int), 0, c3 - 1)
    t_rows = np.clip(((obs_ty_m - tf_3.f) / tf_3.e).astype(int), 0, r3 - 1)
    obs_centers[t_rows, t_cols] = True

    houses_cfg = json.loads((ASSETS_DIR / "houses.json").read_text(encoding="utf-8"))
    house_models = houses_cfg.get("models", {})
    default_model = houses_cfg.get("defaultModel", "")
    obs_geoms: list[Any] = []
    for h in houses_cfg.get("houses", []):
        if h.get("disabled"):
            continue
        model_id = h.get("model") or default_model
        def_size = house_models.get(model_id, {}).get("defaults", {}).get("size", [0.9, 0.6, 0.42])
        size = h.get("size") or def_size
        pos = h.get("pos") or [0.0, 0.0]
        hx = xc + float(pos[0]) / UNIT_PER_M
        hy = yc - float(pos[-1]) / UNIT_PER_M
        obs_geoms.append(Point(hx, hy).buffer(max(float(size[0]), float(size[1])) * 5.0 + 1.5))

    landmarks = json.loads((ASSETS_DIR / "landmarks.json").read_text(encoding="utf-8"))
    tp = landmarks.get("radio_tower", {}).get("pos")
    if tp:
        obs_geoms.append(Point(xc + float(tp[0]) / UNIT_PER_M, yc - float(tp[2]) / UNIT_PER_M).buffer(4.0))

    obs_centers |= rasterize_bool(obs_geoms, 0.0, (r3, c3), tf_3)

    lifts_data = json.loads((ASSETS_DIR / "lifts_sim.json").read_text(encoding="utf-8"))
    lift_lines: list[Any] = []
    for lf in lifts_data:
        pylons = lf.get("pylons") or []
        if len(pylons) >= 2:
            coords_m = [
                (xc + float(p["pos"][0]) / UNIT_PER_M, yc - float(p["pos"][2]) / UNIT_PER_M)
                for p in pylons
            ]
            lift_lines.append(LineString(coords_m))
    obs_centers |= rasterize_bool(lift_lines, 1.5, (r3, c3), tf_3)

    clear_dist_m = distance_transform_edt(~obs_centers) * 3.0

    def pt_clear(xm: float, ym: float) -> bool:
        c = int((xm - tf_3.c) / tf_3.a)
        r = int((ym - tf_3.f) / tf_3.e)
        if r < 1 or r >= r3 - 1 or c < 1 or c >= c3 - 1:
            return False
        return float(clear_dist_m[r, c]) >= 6.8

    changed_routes = 0
    changed_pts = 0
    for route in ski_graph.get("routes", []):
        if not all_routes and not route_is_affected(route):
            continue
        pts = route.get("points") or []
        n_s = len(pts)
        if n_s < 2:
            continue
        is_trav = bool(route.get("is_traverse"))
        max_m = 11.0 if is_trav else 45.0
        px = np.array([xc + float(p[0]) / UNIT_PER_M for p in pts], dtype=np.float64)
        py = np.array([yc - float(p[2]) / UNIT_PER_M for p in pts], dtype=np.float64)

        lw = np.zeros(n_s, dtype=np.float64)
        rw = np.zeros(n_s, dtype=np.float64)
        for k in range(n_s):
            k0 = max(0, k - 1)
            k1 = min(n_s - 1, k + 1)
            dx = float(px[k1] - px[k0])
            dy = float(py[k1] - py[k0])
            ln = math.hypot(dx, dy) or 1.0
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

        if n_s >= 5:
            lw = gaussian_filter1d(minimum_filter1d(lw, size=5, mode="nearest"), sigma=1.8, mode="nearest")
            rw = gaussian_filter1d(minimum_filter1d(rw, size=5, mode="nearest"), sigma=1.8, mode="nearest")
        lw = np.clip(lw, 0.24, max_m * UNIT_PER_M)
        rw = np.clip(rw, 0.24, max_m * UNIT_PER_M)

        x3_arr = np.array([float(p[0]) for p in pts], dtype=np.float64)
        z3_arr = np.array([float(p[2]) for p in pts], dtype=np.float64)
        if route.get("to_lift") == 6:
            in_hut_gate = (x3_arr >= -123.7) & (x3_arr <= -121.8) & (z3_arr >= -50.5) & (z3_arr <= -48.5)
            lw = np.where(in_hut_gate, 0.20, lw)
            rw = np.where(in_hut_gate, 0.20, rw)
        if not is_trav:
            in_c1_hairpin = (x3_arr >= -110.5) & (x3_arr <= -101.0) & (z3_arr >= 4.0) & (z3_arr <= 12.0)
            lw = np.where(in_c1_hairpin, np.minimum(lw, 1.0), lw)
            rw = np.where(in_c1_hairpin, np.minimum(rw, 1.0), rw)
        for _k in range(1, n_s):
            lw[_k] = min(lw[_k], lw[_k - 1] + 0.25)
            rw[_k] = min(rw[_k], rw[_k - 1] + 0.25)
        for _k in range(n_s - 2, -1, -1):
            lw[_k] = min(lw[_k], lw[_k + 1] + 0.25)
            rw[_k] = min(rw[_k], rw[_k + 1] + 0.25)

        route_changed = False
        for k in range(n_s):
            nlw = round(float(lw[k]), 3)
            nrw = round(float(rw[k]), 3)
            if abs(float(pts[k][3]) - nlw) > 1e-6 or abs(float(pts[k][4]) - nrw) > 1e-6:
                pts[k][3] = nlw
                pts[k][4] = nrw
                changed_pts += 1
                route_changed = True
        if route_changed or int(route["id"]) in overridden_ids:
            changed_routes += 1

    ski_graph_path.write_text(json.dumps(ski_graph, ensure_ascii=False), encoding="utf-8")
    scope_label = "all routes" if all_routes else "affected routes"
    print(
        f"[SKI-WIDTHS] Updated {changed_routes}/{len(ski_graph.get('routes', []))} {scope_label} "
        f"({changed_pts} width points, {len(overridden_ids)} overridden) in {ski_graph_path.relative_to(ROOT)}"
    )


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate base_trees and extra_trees layers.")
    parser.add_argument(
        "--refresh-base",
        action="store_true",
        help="Reload base_trees from trees_sim_u16.bin and re-snap Y elevations to terrain_hi_u16.bin.",
    )
    parser.add_argument(
        "--refresh-ski-widths",
        action="store_true",
        help="Recompute only lw/rw corridor widths in ski_graph.json from current trees_chunks.",
    )
    parser.add_argument(
        "--all-routes",
        action="store_true",
        help="With --refresh-ski-widths, recompute lw/rw for all routes instead of only manually affected ones.",
    )
    args = parser.parse_args()

    if args.refresh_ski_widths:
        refresh_ski_graph_widths(all_routes=args.all_routes)
        return

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    base_u16, base_ranges, sim_meta = load_or_preserve_base_trees(refresh_base=args.refresh_base)
    base_cols = dequantize_u16(base_u16, base_ranges)
    bx_3, by_3, bz_3, bh_3, br_3, bseed = base_cols
    n_base = len(bx_3)

    with rasterio.open(TERRAIN_DATA_DIR / "processed" / "dtm_3m.tif") as ds:
        dem_shape = ds.read(1).shape
        tf_3 = ds.transform
        bounds = ds.bounds
    with rasterio.open(TERRAIN_DATA_DIR / "processed" / "tree_mask_3m.tif") as ds:
        tree_mask = ds.read(1).astype(np.uint8)
    with rasterio.open(TERRAIN_DATA_DIR / "processed" / "canopy_height_3m.tif") as ds:
        chm_3 = ds.read(1).astype(np.float32)
    with rasterio.open(TERRAIN_DATA_DIR / "processed" / "canopy_density_3m.tif") as ds:
        dens_3 = ds.read(1).astype(np.float32)

    xc = 0.5 * (bounds.left + bounds.right)
    yc = 0.5 * (bounds.bottom + bounds.top)

    bx_m = xc + bx_3.astype(np.float64) / UNIT_PER_M
    by_m = yc - bz_3.astype(np.float64) / UNIT_PER_M
    br_m = br_3.astype(np.float64) / UNIT_PER_M

    osm_dir = TERRAIN_DATA_DIR / "raw" / "osm"
    pistes = gpd.read_file(osm_dir / "pistes.geojson")
    piste_col = "is_in_resort" if "is_in_resort" in pistes.columns else "is_trostian"
    pistes_t = pistes[(pistes[piste_col] == True) & (pistes["osm_id"] != 757457627) & (pistes["difficulty"] != "freeride")].copy()
    roads = gpd.read_file(osm_dir / "roads.geojson")
    ski_tracks = roads[roads["osm_id"].isin([187785546, 190913108])].copy()
    lifts_gdf = gpd.read_file(_resolve_lifts_geojson(osm_dir))
    buildings = gpd.read_file(osm_dir / "buildings.geojson")

    landmarks = json.loads((ASSETS_DIR / "landmarks.json").read_text(encoding="utf-8"))
    houses_path = ASSETS_DIR / "houses.json"
    houses_cfg = json.loads(houses_path.read_text(encoding="utf-8")) if houses_path.exists() else {}
    house_models = houses_cfg.get("models", {})
    ski_graph = json.loads((ASSETS_DIR / "ski_graph.json").read_text(encoding="utf-8"))
    streams_path = ASSETS_DIR / "streams.json"
    streams_data = json.loads(streams_path.read_text(encoding="utf-8")) if streams_path.exists() else None
    stream_segs = streams_json_to_segs(streams_data, xc, yc) if streams_data else None

    # Landmarks, houses, streams, bridges, Slavsko road, and special piste connectors
    lm_geoms: list[Any] = []
    default_model = houses_cfg.get("defaultModel", "")
    for h in houses_cfg.get("houses", []):
        if h.get("disabled"):
            continue
        model_id = h.get("model") or default_model
        def_size = house_models.get(model_id, {}).get("defaults", {}).get("size", [0.9, 0.6, 0.42])
        size = h.get("size") or def_size
        pos = h.get("pos") or [0.0, 0.0]
        hx = xc + float(pos[0]) / UNIT_PER_M
        hy = yc - float(pos[1]) / UNIT_PER_M
        length_u = float(size[0])
        width_u = float(size[1])
        rad_m = max(length_u, width_u) * 5.0 + 4.5
        lm_geoms.append(Point(hx, hy).buffer(rad_m))

    if landmarks.get("radio_tower", {}).get("pos"):
        tp = landmarks["radio_tower"]["pos"]
        lm_geoms.append(Point(xc + float(tp[0]) / UNIT_PER_M, yc - float(tp[2]) / UNIT_PER_M).buffer(6.5))

    if streams_data:
        lm_geoms.extend(build_stream_exclusion_geoms(streams_data, xc, yc))

    bridge = landmarks.get("bridge")
    if bridge and "p0" in bridge and "p1" in bridge:
        p0, p1 = bridge["p0"], bridge["p1"]
        lm_geoms.append(
            LineString([
                (xc + float(p0[0]) / UNIT_PER_M, yc - float(p0[2]) / UNIT_PER_M),
                (xc + float(p1[0]) / UNIT_PER_M, yc - float(p1[2]) / UNIT_PER_M),
            ]).buffer(5.0)
        )

    for oid, buf_m in [(784961383, 4.0), (757450760, 3.5)]:
        sub = pistes[pistes["osm_id"] == oid]
        if not sub.empty:
            lm_geoms.append(sub.iloc[0].geometry.buffer(buf_m))

    for oid in [190913103, 343183152, 343183150]:
        sub = roads[roads["osm_id"] == oid]
        if not sub.empty:
            lm_geoms.append(sub.iloc[0].geometry.buffer(3.5))

    # Runtime ski graph routes (buffered 4.0m so zero extra trees encroach on ski lines)
    ski_route_geoms: list[Any] = []
    for route in ski_graph.get("routes", []):
        pts = route.get("points", [])
        if len(pts) >= 2:
            coords_m = [(xc + float(p[0]) / UNIT_PER_M, yc - float(p[2]) / UNIT_PER_M) for p in pts]
            ski_route_geoms.append(LineString(coords_m))

    excl = (
        rasterize_bool(list(pistes_t.geometry), 2.5, dem_shape, tf_3)
        | rasterize_bool(list(ski_tracks.geometry), 2.5, dem_shape, tf_3)
        | rasterize_bool(list(lifts_gdf.geometry), 4.5, dem_shape, tf_3)
        | rasterize_bool(list(buildings.geometry), 4.0, dem_shape, tf_3)
        | rasterize_bool(list(roads.geometry), 2.0, dem_shape, tf_3)
        | rasterize_bool(lm_geoms, 0.0, dem_shape, tf_3)
        | rasterize_bool(ski_route_geoms, 4.0, dem_shape, tf_3)
    )
    dist_to_excl_m = distance_transform_edt(~excl) * 3.0

    # Distance to nearest base tree on 3m grid for prioritizing emptiest forest gaps
    base_mask = np.zeros(dem_shape, dtype=bool)
    b_cols = np.clip(((bx_m - tf_3.c) / tf_3.a).astype(int), 0, dem_shape[1] - 1)
    b_rows = np.clip(((by_m - tf_3.f) / tf_3.e).astype(int), 0, dem_shape[0] - 1)
    base_mask[b_rows, b_cols] = True
    dist_to_base_m = distance_transform_edt(~base_mask) * 3.0

    rows, cols = np.where(tree_mask > 0)
    xs = tf_3.c + (cols + 0.5) * tf_3.a
    ys = tf_3.f + (rows + 0.5) * tf_3.e
    chm_v = chm_3[rows, cols]
    dens_v = dens_3[rows, cols]
    d_excl = dist_to_excl_m[rows, cols]
    d_base = dist_to_base_m[rows, cols]

    rng = np.random.default_rng(1777)
    h_m = np.clip(16.5 + 0.35 * (chm_v - 16.5) + rng.uniform(-1.2, 1.2, size=len(chm_v)), 12.5, 22.0).astype(np.float32)
    vis_scale = 1.15
    r_vis = (0.25 * h_m * vis_scale).astype(np.float32)

    valid = d_excl >= (r_vis + 1.8)
    xs = xs[valid] + rng.uniform(-1.2, 1.2, size=int(valid.sum()))
    ys = ys[valid] + rng.uniform(-1.2, 1.2, size=int(valid.sum()))
    h_m = h_m[valid]
    r_vis = r_vis[valid]
    dens_v = dens_v[valid]
    d_base = d_base[valid]

    score = np.minimum(d_base, 18.0) / 18.0 * 0.55 + dens_v * 0.30 + rng.uniform(0.0, 0.15, size=len(xs))
    order = np.argsort(-score)

    target_min = int(round(n_base * 0.97))
    target_max = int(round(n_base * 1.03))
    spacing_mult = 0.87
    min_gap = 0.6

    sel = pack_extra_trees(order, xs, ys, r_vis, h_m, bx_m, by_m, br_m, spacing_mult, min_gap)
    # Fine-tune spacing_mult within [0.85, 0.89] if needed to stay within +/-3% of base tree count
    if not (target_min <= len(sel) <= target_max):
        best_sel = sel
        best_spacing = spacing_mult
        for sm in [0.85, 0.86, 0.88, 0.89]:
            cand = pack_extra_trees(order, xs, ys, r_vis, h_m, bx_m, by_m, br_m, sm, min_gap)
            if abs(len(cand) - n_base) < abs(len(best_sel) - n_base):
                best_sel = cand
                best_spacing = sm
            if target_min <= len(cand) <= target_max:
                best_sel = cand
                best_spacing = sm
                break
        sel = best_sel
        spacing_mult = best_spacing

    ex_x_m = xs[sel]
    ex_y_m = ys[sel]
    ex_h_m = h_m[sel] * vis_scale
    ex_r_m = r_vis[sel]
    ex_seed = rng.random(len(sel), dtype=np.float32)

    # Apply declarative manual edits AFTER the main RNG pass so untouched areas stay identical.
    edits = load_manual_tree_edits()
    rm_zone_geoms, rm_corridor_geoms, rm_point_geoms = build_manual_removal_geoms(edits, xc, yc)
    removed_extra_count = 0
    if rm_zone_geoms or rm_corridor_geoms or rm_point_geoms:
        keep_mask = np.ones(len(ex_x_m), dtype=bool)
        for i in range(len(ex_x_m)):
            pt = Point(float(ex_x_m[i]), float(ex_y_m[i]))
            rv = float(ex_r_m[i])
            hit = False
            for rm_pt, rad_m in rm_point_geoms:
                if pt.distance(rm_pt) <= rad_m:
                    hit = True
                    break
            if not hit:
                for poly, margin_m in rm_zone_geoms:
                    if margin_m > 0.0:
                        if poly.buffer(rv + margin_m).contains(pt):
                            hit = True
                            break
                    elif poly.contains(pt):
                        hit = True
                        break
            if not hit:
                for line, clear_m in rm_corridor_geoms:
                    if line.distance(pt) < rv + clear_m:
                        hit = True
                        break
            if hit:
                keep_mask[i] = False
        removed_extra_count = int((~keep_mask).sum())
        ex_x_m = ex_x_m[keep_mask]
        ex_y_m = ex_y_m[keep_mask]
        ex_h_m = ex_h_m[keep_mask]
        ex_r_m = ex_r_m[keep_mask]
        ex_seed = ex_seed[keep_mask]

    add_zones_mask = np.zeros(dem_shape, dtype=bool)
    add_trees_mask = np.zeros(dem_shape, dtype=bool)
    manual_added_count = 0
    for zone in edits.get("add_zones", []):
        poly_xz = zone.get("polygon_xz") or []
        if len(poly_xz) < 3:
            continue
        poly_m = Polygon([(xc + float(x) / UNIT_PER_M, yc - float(zc) / UNIT_PER_M) for x, zc in poly_xz])
        zone_mask = rasterize_bool([poly_m], 0.0, dem_shape, tf_3)
        add_zones_mask |= zone_mask
        z_rows, z_cols = np.where(zone_mask)
        if len(z_rows) == 0:
            continue
        z_xs = tf_3.c + (z_cols + 0.5) * tf_3.a
        z_ys = tf_3.f + (z_rows + 0.5) * tf_3.e
        z_chm_val = float(zone.get("chm_m", 16.5))
        z_dens_val = float(zone.get("density", 0.78))
        z_margin_m = float(zone.get("min_excl_margin_m", 1.0))
        z_spacing = float(zone.get("spacing_mult", 0.87))
        z_min_gap = float(zone.get("min_gap_m", 0.6))
        rng_z = np.random.default_rng(int(zone.get("seed", 4201)))

        z_h_m = np.clip(z_chm_val + rng_z.uniform(-1.8, 1.8, size=len(z_rows)), 12.0, 21.5).astype(np.float32)
        z_r_vis = (0.25 * z_h_m * vis_scale).astype(np.float32)
        z_d_excl = dist_to_excl_m[z_rows, z_cols]
        z_d_base = dist_to_base_m[z_rows, z_cols]

        z_valid = z_d_excl >= (z_r_vis + z_margin_m)
        z_xs = z_xs[z_valid] + rng_z.uniform(-1.2, 1.2, size=int(z_valid.sum()))
        z_ys = z_ys[z_valid] + rng_z.uniform(-1.2, 1.2, size=int(z_valid.sum()))
        z_h_m = z_h_m[z_valid]
        z_r_vis = z_r_vis[z_valid]
        z_d_base = z_d_base[z_valid]

        if len(z_xs) == 0:
            continue

        z_score = np.minimum(z_d_base, 18.0) / 18.0 * 0.55 + z_dens_val * 0.30 + rng_z.uniform(0.0, 0.15, size=len(z_xs))
        z_order = np.argsort(-z_score)

        obs_x = np.concatenate([bx_m, ex_x_m])
        obs_y = np.concatenate([by_m, ex_y_m])
        obs_r = np.concatenate([br_m, ex_r_m])
        z_sel = pack_extra_trees(z_order, z_xs, z_ys, z_r_vis, z_h_m, obs_x, obs_y, obs_r, z_spacing, z_min_gap)
        if len(z_sel) > 0:
            ex_x_m = np.concatenate([ex_x_m, z_xs[z_sel]])
            ex_y_m = np.concatenate([ex_y_m, z_ys[z_sel]])
            ex_h_m = np.concatenate([ex_h_m, z_h_m[z_sel] * vis_scale])
            ex_r_m = np.concatenate([ex_r_m, z_r_vis[z_sel]])
            ex_seed = np.concatenate([ex_seed, rng_z.random(len(z_sel), dtype=np.float32)])
            manual_added_count += len(z_sel)

    manual_tree_disks: list[Any] = []
    for group in edits.get("add_trees", []):
        coords_xz = group.get("coords_xz") or []
        if not coords_xz:
            continue
        rng_g = np.random.default_rng(int(group.get("seed", 4201)))
        h_range = group.get("h_m_range") or [14.0, 18.0]
        h_lo, h_hi = float(h_range[0]), float(h_range[1])
        gx_list: list[float] = []
        gy_list: list[float] = []
        gh_list: list[float] = []
        gr_list: list[float] = []
        gs_list: list[float] = []
        for x3, z3 in coords_xz:
            xm = xc + float(x3) / UNIT_PER_M
            ym = yc - float(z3) / UNIT_PER_M
            hm = float(rng_g.uniform(h_lo, h_hi))
            rv = 0.25 * hm * vis_scale
            gx_list.append(xm)
            gy_list.append(ym)
            gh_list.append(hm * vis_scale)
            gr_list.append(rv)
            gs_list.append(float(rng_g.random()))
            manual_tree_disks.append(Point(xm, ym).buffer(rv))
        ex_x_m = np.concatenate([ex_x_m, np.array(gx_list, dtype=np.float64)])
        ex_y_m = np.concatenate([ex_y_m, np.array(gy_list, dtype=np.float64)])
        ex_h_m = np.concatenate([ex_h_m, np.array(gh_list, dtype=np.float32)])
        ex_r_m = np.concatenate([ex_r_m, np.array(gr_list, dtype=np.float32)])
        ex_seed = np.concatenate([ex_seed, np.array(gs_list, dtype=np.float32)])
        manual_added_count += len(gx_list)
    if manual_tree_disks:
        add_trees_mask |= rasterize_bool(manual_tree_disks, 0.0, dem_shape, tf_3)

    if edits["add_trees"] or edits["add_zones"] or edits["remove_points"] or edits["remove_corridors"] or edits["remove_zones"]:
        print(
            f"[TREE-LAYERS] manual_edits: added={manual_added_count} | removed_extra={removed_extra_count}"
        )

    # Update ONLY channel 1 (G = forest_soft) of terrain_surface_3m.png when manual edits are present
    surf_path = ASSETS_DIR / "terrain_surface_3m.png"
    if surf_path.exists() and (add_zones_mask.any() or add_trees_mask.any() or rm_zone_geoms or rm_corridor_geoms or rm_point_geoms):
        edited_tree_mask = tree_mask.copy()
        if add_zones_mask.any():
            edited_tree_mask[add_zones_mask & (~excl)] = 1
        if add_trees_mask.any():
            edited_tree_mask[add_trees_mask] = 1
        remove_mask = np.zeros(dem_shape, dtype=bool)
        if rm_zone_geoms:
            rm_z_list = [poly.buffer(margin_m) if margin_m > 0.0 else poly for poly, margin_m in rm_zone_geoms]
            remove_mask |= rasterize_bool(rm_z_list, 0.0, dem_shape, tf_3)
        if rm_corridor_geoms:
            rm_c_list = [line.buffer(clear_m) for line, clear_m in rm_corridor_geoms]
            remove_mask |= rasterize_bool(rm_c_list, 0.0, dem_shape, tf_3)
        if rm_point_geoms:
            rm_p_list = [pt.buffer(max(rad_m, 4.5)) for pt, rad_m in rm_point_geoms]
            remove_mask |= rasterize_bool(rm_p_list, 0.0, dem_shape, tf_3)
        if remove_mask.any():
            edited_tree_mask[remove_mask] = 0
        forest_soft = np.clip(gaussian_filter(edited_tree_mask.astype(np.float32), sigma=2.0), 0.0, 1.0)
        surf_img = np.array(Image.open(surf_path), dtype=np.uint8)
        surf_img[:, :, 1] = np.round(forest_soft * 255.0).astype(np.uint8)
        Image.fromarray(surf_img, mode="RGBA").save(surf_path)
        print(f"[TREE-LAYERS] Updated forest_soft (G channel) in {surf_path.relative_to(ROOT)}")

    t_x = ((ex_x_m - xc) * UNIT_PER_M).astype(np.float32)
    t_z = (-(ex_y_m - yc) * UNIT_PER_M).astype(np.float32)

    # Verify exclusion clearance on all emitted extra trees
    ex_cols = np.clip(((ex_x_m - tf_3.c) / tf_3.a).astype(int), 0, dem_shape[1] - 1)
    ex_rows = np.clip(((ex_y_m - tf_3.f) / tf_3.e).astype(int), 0, dem_shape[0] - 1)
    min_excl_d = float(dist_to_excl_m[ex_rows, ex_cols].min())
    out_of_mask = int(((tree_mask | add_zones_mask.astype(np.uint8) | add_trees_mask.astype(np.uint8))[ex_rows, ex_cols] == 0).sum())

    # Exact Y elevation sampled from rendered terrain mesh (terrain_hi_u16.bin)
    t_info = sim_meta["terrain"]
    t_rows = int(t_info["rows"])
    t_cols = int(t_info["cols"])
    z_min_u = float(t_info["z_min_u"])
    z_max_u = float(t_info["z_max_u"])
    width_u = float(t_info["width_u"])
    height_u = float(t_info["height_u"])
    terr_u16 = np.fromfile(ASSETS_DIR / "terrain_hi_u16.bin", dtype=np.uint16).reshape(t_rows, t_cols)
    terr_y = (z_min_u + (terr_u16.astype(np.float32) / 65535.0) * (z_max_u - z_min_u)).astype(np.float32)
    t_y = sample_terrain_with_valley(t_x, t_z, terr_y, sim_meta, xc, yc, stream_segs)

    if args.refresh_base:
        by_3 = sample_terrain_with_valley(bx_3, bz_3, terr_y, sim_meta, xc, yc, stream_segs)
        base_u16, base_ranges = quantize_to_u16([bx_3, by_3, bz_3, bh_3, br_3, bseed])
        (OUT_DIR / "base_trees_u16.bin").write_bytes(base_u16.tobytes())

    t_h = (ex_h_m * UNIT_PER_M).astype(np.float32)
    t_r = (ex_r_m * UNIT_PER_M).astype(np.float32)

    extra_u16, extra_ranges = quantize_to_u16([t_x, t_y, t_z, t_h, t_r, ex_seed])
    (OUT_DIR / "extra_trees_u16.bin").write_bytes(extra_u16.tobytes())

    layers_meta = {
        "version": 1,
        "terrain": {
            "width_u": width_u,
            "height_u": height_u,
        },
        "layers": {
            "base_trees": {
                "file": "base_trees_u16.bin",
                "count": int(n_base),
                "ranges": base_ranges,
            },
            "extra_trees": {
                "file": "extra_trees_u16.bin",
                "count": int(len(ex_x_m)),
                "ranges": extra_ranges,
            },
        },
    }
    (OUT_DIR / "trees_layers_meta.json").write_text(json.dumps(layers_meta, indent=2), encoding="utf-8")

    print(
        f"[TREE-LAYERS] base_trees={n_base:,} | extra_trees={len(ex_x_m):,} (spacing_mult={spacing_mult}) | "
        f"total={n_base + len(ex_x_m):,}"
    )
    print(
        f"[TREE-LAYERS] extra bounds: x=[{t_x.min():.2f}, {t_x.max():.2f}], "
        f"y=[{t_y.min():.2f}, {t_y.max():.2f}], z=[{t_z.min():.2f}, {t_z.max():.2f}] | "
        f"min_dist_to_excl={min_excl_d:.2f}m | out_of_tree_mask={out_of_mask}"
    )


if __name__ == "__main__":
    main()
