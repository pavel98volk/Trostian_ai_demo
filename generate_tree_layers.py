#!/usr/bin/env python3
"""Generate separated 'base_trees' (existing ~34k trees) and 'extra_trees' (~34k gap-filling trees)
into web/assets_src/trees/ so web builds can spatially chunk and cull them cleanly.
"""

from __future__ import annotations

import argparse
import base64
from collections import defaultdict
import json
import math
from pathlib import Path
from typing import Any

import geopandas as gpd
import numpy as np
import rasterio
from rasterio.features import rasterize
from scipy.ndimage import distance_transform_edt
from shapely.geometry import LineString, Point


UNIT_PER_M = 0.1
ROOT = Path(__file__).resolve().parent
ASSETS_DIR = ROOT / "web" / "public" / "assets"
OUT_DIR = ROOT / "web" / "assets_src" / "trees"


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
) -> np.ndarray:
    """Sample planar-triangle terrain Y, overriding active valley LOD cells with 1.0 m valley_hi_u16.bin."""
    t_info = sim_meta["terrain"]
    t_rows = int(t_info["rows"])
    t_cols = int(t_info["cols"])
    width_u = float(t_info["width_u"])
    height_u = float(t_info["height_u"])
    out = sample_terrain_y_planar(xs_u, zs_u, terr_y, t_rows, t_cols, width_u, height_u)

    vm = sim_meta.get("valley")
    valley_bin = ASSETS_DIR / "valley_hi_u16.bin"
    if not vm or not valley_bin.exists():
        return out

    r0, r1 = int(vm["r0"]), int(vm["r1"])
    c0, c1 = int(vm["c0"]), int(vm["c1"])
    sub = int(vm["sub"])
    v_rows, v_cols = int(vm["rows"]), int(vm["cols"])
    nr, nc = r1 - r0, c1 - c0
    cell_mask = np.frombuffer(base64.b64decode(vm["cell_mask_b64"]), dtype=np.uint8).reshape(nr, nc) > 0
    v_u16 = np.fromfile(valley_bin, dtype=np.uint16).reshape(v_rows, v_cols)
    vz_min, vz_max = float(vm["z_min_y"]), float(vm["z_max_y"])
    valley_y = (vz_min + (v_u16.astype(np.float32) / 65535.0) * (vz_max - vz_min)).astype(np.float32)

    u_c = np.clip(xs_u / width_u + 0.5, 0.0, 1.0) * (t_cols - 1)
    v_c = np.clip(zs_u / height_u + 0.5, 0.0, 1.0) * (t_rows - 1)
    mc0 = np.minimum(t_cols - 2, np.floor(u_c).astype(np.int64))
    mr0 = np.minimum(t_rows - 2, np.floor(v_c).astype(np.int64))

    in_box = (mr0 >= r0) & (mr0 < r1) & (mc0 >= c0) & (mc0 < c1)
    in_active = np.zeros(len(xs_u), dtype=bool)
    in_active[in_box] = cell_mask[mr0[in_box] - r0, mc0[in_box] - c0]
    if not in_active.any():
        return out

    fu = (u_c[in_active] - c0) * sub
    fv = (v_c[in_active] - r0) * sub
    fc0 = np.minimum(v_cols - 2, np.maximum(0, np.floor(fu).astype(np.int64)))
    fr0 = np.minimum(v_rows - 2, np.maximum(0, np.floor(fv).astype(np.int64)))
    dc = fu - fc0
    dr = fv - fr0

    ya = valley_y[fr0, fc0]
    yb = valley_y[fr0 + 1, fc0]
    yc = valley_y[fr0 + 1, fc0 + 1]
    yd = valley_y[fr0, fc0 + 1]
    upper = (dc + dr) <= 1.0
    out[in_active] = np.where(
        upper,
        ya + dc * (yd - ya) + dr * (yb - ya),
        yc + (1.0 - dc) * (yb - yc) + (1.0 - dr) * (yd - yc),
    ).astype(np.float32)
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


def main() -> None:
    parser = argparse.ArgumentParser(description="Generate base_trees and extra_trees layers.")
    parser.add_argument(
        "--refresh-base",
        action="store_true",
        help="Reload base_trees from trees_sim_u16.bin and re-snap Y elevations to terrain_hi_u16.bin.",
    )
    args = parser.parse_args()

    OUT_DIR.mkdir(parents=True, exist_ok=True)
    base_u16, base_ranges, sim_meta = load_or_preserve_base_trees(refresh_base=args.refresh_base)
    base_cols = dequantize_u16(base_u16, base_ranges)
    bx_3, by_3, bz_3, bh_3, br_3, bseed = base_cols
    n_base = len(bx_3)

    with rasterio.open(ROOT / "data" / "processed" / "dtm_3m.tif") as ds:
        dem_shape = ds.read(1).shape
        tf_3 = ds.transform
        bounds = ds.bounds
    with rasterio.open(ROOT / "data" / "processed" / "tree_mask_3m.tif") as ds:
        tree_mask = ds.read(1).astype(np.uint8)
    with rasterio.open(ROOT / "data" / "processed" / "canopy_height_3m.tif") as ds:
        chm_3 = ds.read(1).astype(np.float32)
    with rasterio.open(ROOT / "data" / "processed" / "canopy_density_3m.tif") as ds:
        dens_3 = ds.read(1).astype(np.float32)

    xc = 0.5 * (bounds.left + bounds.right)
    yc = 0.5 * (bounds.bottom + bounds.top)

    bx_m = xc + bx_3.astype(np.float64) / UNIT_PER_M
    by_m = yc - bz_3.astype(np.float64) / UNIT_PER_M
    br_m = br_3.astype(np.float64) / UNIT_PER_M

    pistes = gpd.read_file(ROOT / "data" / "raw" / "osm" / "pistes.geojson")
    pistes_t = pistes[pistes["is_trostian"] == True].copy()
    roads = gpd.read_file(ROOT / "data" / "raw" / "osm" / "roads.geojson")
    ski_tracks = roads[roads["osm_id"].isin([187785546, 190913108])].copy()
    lifts_gdf = gpd.read_file(ROOT / "data" / "raw" / "osm" / "lifts_trostian.geojson")
    buildings = gpd.read_file(ROOT / "data" / "raw" / "osm" / "buildings.geojson")

    landmarks = json.loads((ASSETS_DIR / "landmarks.json").read_text(encoding="utf-8"))
    ski_graph = json.loads((ASSETS_DIR / "ski_graph.json").read_text(encoding="utf-8"))

    # Landmarks, streams, bridges, Slavsko road, and special piste connectors
    lm_geoms: list[Any] = []
    for h in landmarks.get("huts", []):
        hx = xc + float(h["pos"][0]) / UNIT_PER_M
        hy = yc - float(h["pos"][2]) / UNIT_PER_M
        rad_m = max(float(h["length_u"]), float(h["width_u"])) * 5.0 + 4.5
        lm_geoms.append(Point(hx, hy).buffer(rad_m))

    if landmarks.get("radio_tower", {}).get("pos"):
        tp = landmarks["radio_tower"]["pos"]
        lm_geoms.append(Point(xc + float(tp[0]) / UNIT_PER_M, yc - float(tp[2]) / UNIT_PER_M).buffer(6.5))

    stream_pts = landmarks.get("stream", {}).get("points", [])
    if len(stream_pts) >= 2:
        lm_geoms.append(
            LineString([(xc + float(p[0]) / UNIT_PER_M, yc - float(p[2]) / UNIT_PER_M) for p in stream_pts]).buffer(5.5)
        )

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

    t_x = ((ex_x_m - xc) * UNIT_PER_M).astype(np.float32)
    t_z = (-(ex_y_m - yc) * UNIT_PER_M).astype(np.float32)

    # Verify exclusion clearance on all emitted extra trees
    ex_cols = np.clip(((ex_x_m - tf_3.c) / tf_3.a).astype(int), 0, dem_shape[1] - 1)
    ex_rows = np.clip(((ex_y_m - tf_3.f) / tf_3.e).astype(int), 0, dem_shape[0] - 1)
    min_excl_d = float(dist_to_excl_m[ex_rows, ex_cols].min())
    out_of_mask = int((tree_mask[ex_rows, ex_cols] == 0).sum())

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
    t_y = sample_terrain_with_valley(t_x, t_z, terr_y, sim_meta)

    if args.refresh_base:
        by_3 = sample_terrain_with_valley(bx_3, bz_3, terr_y, sim_meta)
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
                "count": int(len(sel)),
                "ranges": extra_ranges,
            },
        },
    }
    (OUT_DIR / "trees_layers_meta.json").write_text(json.dumps(layers_meta, indent=2), encoding="utf-8")

    print(
        f"[TREE-LAYERS] base_trees={n_base:,} | extra_trees={len(sel):,} (spacing_mult={spacing_mult}) | "
        f"total={n_base + len(sel):,}"
    )
    print(
        f"[TREE-LAYERS] extra bounds: x=[{t_x.min():.2f}, {t_x.max():.2f}], "
        f"y=[{t_y.min():.2f}, {t_y.max():.2f}], z=[{t_z.min():.2f}, {t_z.max():.2f}] | "
        f"min_dist_to_excl={min_excl_d:.2f}m | out_of_tree_mask={out_of_mask}"
    )


if __name__ == "__main__":
    main()
