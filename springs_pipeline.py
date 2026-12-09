#!/usr/bin/env python3
"""Unified OSM-driven multi-spring geometry & terrain-carving pipeline.

Shared by `prepare_web_sim.py` (carved DEM normals, bridge placement, tree
exclusions, and `streams.json` export) and `generate_tree_layers.py`
(exact carved terrain elevation lookup for extra/base trees).
"""

from __future__ import annotations

import math
from typing import Any

import geopandas as gpd
import numpy as np
import rasterio
from scipy.ndimage import gaussian_filter1d
from scipy.spatial import cKDTree
from shapely.geometry import LineString, Point, box

UNIT_PER_M = 0.1
CARVE_DEPTH_M = 3.6 * 0.4        # 1.44 m (2x shallower than 2.88 m; 0.4x of original 3.6 m)
GULLY_LAM_M = 4.6
GULLY_W0_M = 2.5
CARVE_OUTER_R = 18.0
MEAN_PRESERVE_R = 15.0
SAT_DIST_M = 120.0               # Distance from interior headwater to full width & carve
END_TAPER_M = 20.0               # Smoothly fade out interior dead-end streams
MAX_WIDTH_U = 0.28 * 0.70        # 0.196 u (30% thinner than 0.28 u)
LOD_MARGIN_M = 20.5              # High-LOD cell swap margin around carved gully
TREE_CLEAR_BUF_M = 5.5           # Preserved 5.5 m tree exclusion corridor

CHAIR_SPRING_IDS = (829304341, 784961384, 829304342, 835001196)


def smoothstep(edge0: float, edge1: float, x: float) -> float:
    t = max(0.0, min(1.0, (x - edge0) / max(edge1 - edge0, 1e-9)))
    return t * t * (3.0 - 2.0 * t)


def valley_basis_arrays(d_arr: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    u = np.clip(d_arr / CARVE_OUTER_R, 0.0, 1.0)
    win = (1.0 - u * u) ** 2
    g_in = np.exp(-(np.sqrt(d_arr * d_arr + GULLY_W0_M * GULLY_W0_M) - GULLY_W0_M) / GULLY_LAM_M) * win
    return g_in, win


def compute_valley_basis_constants() -> tuple[float, float]:
    """Return (carve_a, uplift_b) for mean-preserving Mexican-hat carving."""
    dd = np.linspace(0.0, MEAN_PRESERVE_R, 1001)
    w_disk = np.sqrt(np.maximum(0.0, MEAN_PRESERVE_R * MEAN_PRESERVE_R - dd * dd))
    gi_1d, gw_1d = valley_basis_arrays(dd)
    i_in = float(np.trapezoid(gi_1d * w_disk, dd))
    i_win = float(np.trapezoid(gw_1d * w_disk, dd))
    uplift_b = CARVE_DEPTH_M * i_in / (i_win - i_in)
    carve_a = CARVE_DEPTH_M + uplift_b
    return carve_a, uplift_b


def _bilinear_sample(arr: np.ndarray, tf: rasterio.Affine, xs_m: np.ndarray, ys_m: np.ndarray) -> np.ndarray:
    h, w = arr.shape
    c = np.clip((xs_m - tf.c) / tf.a - 0.5, 0.0, w - 1.001)
    r = np.clip((ys_m - tf.f) / tf.e - 0.5, 0.0, h - 1.001)
    c0 = np.floor(c).astype(np.int64)
    r0 = np.floor(r).astype(np.int64)
    dc = c - c0
    dr = r - r0
    v = (
        arr[r0, c0] * (1.0 - dc) * (1.0 - dr)
        + arr[r0, c0 + 1] * dc * (1.0 - dr)
        + arr[r0 + 1, c0] * (1.0 - dc) * dr
        + arr[r0 + 1, c0 + 1] * dc * dr
    )
    return v.astype(np.float64)


def _assemble_chairlift_spring(
    waterways: gpd.GeoDataFrame,
    dem_pre: np.ndarray,
    tf: rasterio.Affine,
) -> LineString | None:
    """Preserve the 12-та станція chairlift stream with smooth eastward valley-floor shift."""
    def get_coords(oid: int) -> list[tuple[float, float]]:
        sub = waterways[waterways["osm_id"] == oid]
        if sub.empty or sub.iloc[0].geometry is None or sub.iloc[0].geometry.is_empty:
            return []
        return [(float(p[0]), float(p[1])) for p in sub.iloc[0].geometry.coords]

    c_up_pts = get_coords(829304341)
    c_mid1 = get_coords(784961384)
    c_mid2 = get_coords(829304342)
    c_dn_pts = get_coords(835001196)
    if not c_up_pts or not c_dn_pts:
        return None

    c_up = LineString(c_up_pts)
    c_dn = LineString(c_dn_pts)
    merged: list[tuple[float, float]] = list(c_up.coords)
    if c_mid1:
        merged.extend(c_mid1[1:])
    if c_mid2:
        merged.extend(c_mid2[1:])
    merged.extend(list(c_dn.coords)[1:])
    raw_line = LineString(merged)
    if raw_line.length < 20.0:
        return None

    # Apply the localized eastward valley-floor shift centered around the bridge reach
    # (starting ~75 m above 784961384 through ~80 m below 829304342), tapering smoothly to 0 at ends
    up_len = c_up.length
    shift_s0 = max(0.0, up_len - 75.0)
    shift_s1 = min(raw_line.length, up_len + LineString(c_mid1).length + LineString(c_mid2).length + 80.0 if c_mid1 and c_mid2 else raw_line.length)

    n_samp = max(60, int(round(raw_line.length / 4.0)) + 1)
    s_vals = np.linspace(0.0, raw_line.length, n_samp)
    base_pts = np.array([[p.x, p.y] for p in (raw_line.interpolate(float(s)) for s in s_vals)], dtype=np.float64)
    cand_dx = np.linspace(4.0, 22.0, 37)
    raw_dx = np.zeros(n_samp, dtype=np.float64)
    for i in range(n_samp):
        s_i = s_vals[i]
        if shift_s0 <= s_i <= shift_s1:
            zs = _bilinear_sample(dem_pre, tf, base_pts[i, 0] + cand_dx, np.full_like(cand_dx, base_pts[i, 1]))
            score = zs + 0.003 * (cand_dx - 12.0) ** 2
            # Smoothly taper shift inside [shift_s0, shift_s1] edges
            w_in = smoothstep(shift_s0, min(shift_s1, shift_s0 + 35.0), s_i)
            w_out = smoothstep(shift_s1, max(shift_s0, shift_s1 - 45.0), s_i)
            raw_dx[i] = cand_dx[int(np.argmin(score))] * min(w_in, w_out)
    smooth_dx = gaussian_filter1d(raw_dx, sigma=4.0, mode="nearest")
    # Pin exact start/end so topological links with OSM remain unbroken
    smooth_dx[0] = 0.0
    smooth_dx[-1] = 0.0
    shifted = LineString(np.column_stack([base_pts[:, 0] + smooth_dx, base_pts[:, 1]]))
    return shifted


def _resample_polyline_with_prog(
    pts_xy: list[tuple[float, float]],
    u_start_m: float,
    end_taper: bool,
    step_m: float = 9.0,
) -> tuple[list[tuple[float, float, float]], float]:
    """Densify/resample polyline <= step_m and evaluate smooth topological progress."""
    line = LineString(pts_xy)
    L = float(line.length)
    n_seg = max(1, int(math.ceil(L / step_m)))
    out: list[tuple[float, float, float]] = []
    for k in range(n_seg + 1):
        s = L * (k / n_seg)
        p = line.interpolate(s)
        u_dist = u_start_m + s
        prog = smoothstep(0.0, SAT_DIST_M, min(u_dist, SAT_DIST_M))
        if end_taper and (L - s) < END_TAPER_M:
            prog *= smoothstep(0.0, END_TAPER_M, max(0.0, L - s))
        out.append((float(p.x), float(p.y), float(prog)))
    return out, u_start_m + L


def build_unified_streams(
    waterways_gdf: gpd.GeoDataFrame,
    dem_3_pre: np.ndarray,
    tf_3: rasterio.Affine,
    bounds: Any,
    xc: float,
    yc: float,
) -> dict[str, Any]:
    """Clip, orient, connect, and parameterize all OSM streams inside the Trostian ROI."""
    roi_box = box(bounds.left, bounds.bottom, bounds.right, bounds.top)
    carve_a, uplift_b = compute_valley_basis_constants()

    raw_lines: list[tuple[bool, LineString]] = []
    chair_full = _assemble_chairlift_spring(waterways_gdf, dem_3_pre, tf_3)
    if chair_full is not None:
        inter = chair_full.intersection(roi_box)
        parts = list(inter.geoms) if hasattr(inter, "geoms") else [inter]
        for part in parts:
            if part.geom_type == "LineString" and part.length >= 10.0:
                raw_lines.append((True, part.simplify(1.0, preserve_topology=False)))

    for _, row in waterways_gdf.iterrows():
        oid = int(row["osm_id"])
        if chair_full is not None and oid in CHAIR_SPRING_IDS:
            continue
        geom = row.geometry
        if geom is None or geom.is_empty:
            continue
        inter = geom.intersection(roi_box)
        if inter.is_empty:
            continue
        parts = list(inter.geoms) if hasattr(inter, "geoms") else [inter]
        for part in parts:
            if part.geom_type == "LineString" and part.length >= 10.0:
                raw_lines.append((False, part.simplify(1.2, preserve_topology=False)))

    # Orient strictly downhill using pre-carve DEM
    oriented: list[dict[str, Any]] = []
    for idx, (is_chair, geom) in enumerate(raw_lines):
        coords = [(float(p[0]), float(p[1])) for p in geom.coords]
        if len(coords) < 2:
            continue
        zs = _bilinear_sample(
            dem_3_pre,
            tf_3,
            np.array([coords[0][0], coords[-1][0]]),
            np.array([coords[0][1], coords[-1][1]]),
        )
        if zs[0] < zs[1]:
            coords = list(reversed(coords))
            z0, z1 = float(zs[1]), float(zs[0])
        else:
            z0, z1 = float(zs[0]), float(zs[1])
        oriented.append({
            "id": idx,
            "is_chair": is_chair,
            "coords": coords,
            "geom": LineString(coords),
            "len": float(LineString(coords).length),
            "z0": z0,
            "z1": z1,
        })

    def dist_to_roi_edge(x: float, y: float) -> float:
        return float(min(x - bounds.left, bounds.right - x, y - bounds.bottom, bounds.top - y))

    # Build endpoint / confluence topology
    n = len(oriented)
    starts = np.array([s["coords"][0] for s in oriented], dtype=np.float64)
    ends = np.array([s["coords"][-1] for s in oriented], dtype=np.float64)

    # Initial upstream distance: streams entering from outside ROI start saturated
    u_start = np.zeros(n, dtype=np.float64)
    has_downstream = np.zeros(n, dtype=bool)
    for i, s in enumerate(oriented):
        if dist_to_roi_edge(*s["coords"][0]) <= 12.0:
            u_start[i] = SAT_DIST_M

    # Identify downstream targets for each stream's end (endpoint snap or mid-segment confluence)
    # Exclude other tributaries whose own END meets p_end (best_proj >= len_j - 6.0)
    incoming_to_start: list[list[int]] = [[] for _ in range(n)]
    mid_confluences: list[list[tuple[float, int]]] = [[] for _ in range(n)]
    for i in range(n):
        p_end = Point(ends[i])
        best_j = -1
        best_d = 7.5
        best_proj = 0.0
        for j in range(n):
            if i == j:
                continue
            d = float(oriented[j]["geom"].distance(p_end))
            if d >= 7.5:
                continue
            proj = float(oriented[j]["geom"].project(p_end))
            if proj >= oriented[j]["len"] - 6.0:
                continue
            if d < best_d:
                best_d = d
                best_j = j
                best_proj = proj
        if best_j >= 0:
            has_downstream[i] = True
            if best_proj <= 10.0:
                incoming_to_start[best_j].append(i)
            else:
                mid_confluences[best_j].append((best_proj, i))

    # Propagate topological upstream distance downstream (max at confluences, sorted high->low)
    order = sorted(range(n), key=lambda k: -oriented[k]["z0"])
    u_end = np.array([u_start[i] + oriented[i]["len"] for i in range(n)], dtype=np.float64)
    for _ in range(4):
        for i in order:
            best_in = u_start[i]
            for src in incoming_to_start[i]:
                best_in = max(best_in, u_end[src])
            u_start[i] = min(SAT_DIST_M, best_in)
            u_end[i] = min(SAT_DIST_M, u_start[i] + oriented[i]["len"])

    # Convert to resampled UTM + Three.js XZ stream entries
    streams_json: list[dict[str, Any]] = []
    seg_ax, seg_ay, seg_bx, seg_by, seg_p0, seg_p1 = [], [], [], [], [], []
    chair_spring_line: LineString | None = None
    chair_stream_id: int | None = None

    for i, s in enumerate(oriented):
        end_edge_dist = dist_to_roi_edge(*s["coords"][-1])
        is_interior_dead_end = (not has_downstream[i]) and (end_edge_dist > 15.0)
        pts_m_p = []
        # Handle mid-segment tributary boost by piecewise evaluation if present
        line_g = s["geom"]
        L = s["len"]
        confs = sorted(mid_confluences[i], key=lambda item: item[0])

        res_pts, _ = _resample_polyline_with_prog(s["coords"], u_start[i], is_interior_dead_end)
        if confs:
            # Apply max(u_start + dist, u_end(tributary)) along segments past confluence
            cum = 0.0
            boosted: list[tuple[float, float, float]] = []
            for k, (px, py, base_p) in enumerate(res_pts):
                if k > 0:
                    cum += math.hypot(px - res_pts[k - 1][0], py - res_pts[k - 1][1])
                u_eff = u_start[i] + cum
                for s_join, src in confs:
                    if cum >= s_join:
                        u_eff = max(u_eff, u_end[src] + (cum - s_join))
                p_eff = smoothstep(0.0, SAT_DIST_M, min(u_eff, SAT_DIST_M))
                if is_interior_dead_end and (L - cum) < END_TAPER_M:
                    p_eff *= smoothstep(0.0, END_TAPER_M, max(0.0, L - cum))
                boosted.append((px, py, float(max(base_p, p_eff))))
            pts_m_p = boosted
        else:
            pts_m_p = res_pts

        # Keep exact endpoints on the chairlift spring line for bridge cross-sections
        if s["is_chair"]:
            chair_spring_line = s["geom"]
            chair_stream_id = i

        for k in range(len(pts_m_p) - 1):
            ax, ay, p0 = pts_m_p[k]
            bx, by, p1 = pts_m_p[k + 1]
            if max(p0, p1) <= 0.01:
                continue
            seg_ax.append(ax)
            seg_ay.append(ay)
            seg_bx.append(bx)
            seg_by.append(by)
            seg_p0.append(p0)
            seg_p1.append(p1)

        pts_three = [
            [
                round((px - xc) * UNIT_PER_M, 3),
                round(-(py - yc) * UNIT_PER_M, 3),
                round(pr, 3),
            ]
            for px, py, pr in pts_m_p
        ]
        streams_json.append({
            "id": i,
            "is_chair": bool(s["is_chair"]),
            "pts": pts_three,
        })

    carve_params = {
        "depth_m": round(CARVE_DEPTH_M, 4),
        "a_m": round(carve_a, 5),
        "b_m": round(uplift_b, 5),
        "lam_m": GULLY_LAM_M,
        "w0_m": GULLY_W0_M,
        "outer_r_m": CARVE_OUTER_R,
        "max_width_u": round(MAX_WIDTH_U, 4),
        "margin_m": LOD_MARGIN_M,
    }

    seg_arrays = {
        "ax": np.asarray(seg_ax, dtype=np.float64),
        "ay": np.asarray(seg_ay, dtype=np.float64),
        "bx": np.asarray(seg_bx, dtype=np.float64),
        "by": np.asarray(seg_by, dtype=np.float64),
        "p0": np.asarray(seg_p0, dtype=np.float64),
        "p1": np.asarray(seg_p1, dtype=np.float64),
        "carve_a": carve_a,
        "uplift_b": uplift_b,
    }

    return {
        "carve": carve_params,
        "streams": streams_json,
        "segs": seg_arrays,
        "chair_spring_line": chair_spring_line,
        "chair_stream_id": chair_stream_id,
        "total_len_m": float(sum(s["len"] for s in oriented)),
    }


def eval_streams_carve_pts(
    xs_m: np.ndarray,
    ys_m: np.ndarray,
    segs: dict[str, Any],
    include_micro: bool = False,
) -> np.ndarray:
    """Evaluate max-envelope Mexican-hat carve dz_m at arbitrary UTM points."""
    ax, ay = segs["ax"], segs["ay"]
    bx, by = segs["bx"], segs["by"]
    p0, p1 = segs["p0"], segs["p1"]
    carve_a = float(segs["carve_a"])
    uplift_b = float(segs["uplift_b"])

    n_pts = len(xs_m)
    if n_pts == 0 or len(ax) == 0:
        return np.zeros(n_pts, dtype=np.float64)

    abx = bx - ax
    aby = by - ay
    ab2 = np.maximum(abx * abx + aby * aby, 1e-8)

    # Spatial cKDTree over segment midpoints for fast exact radius query
    mid_x = 0.5 * (ax + bx)
    mid_y = 0.5 * (ay + by)
    half_len = 0.5 * np.sqrt(ab2)
    search_r = CARVE_OUTER_R + float(half_len.max()) + 1.0
    seg_tree = cKDTree(np.column_stack([mid_x, mid_y]))
    pt_tree = cKDTree(np.column_stack([xs_m, ys_m]))
    cand_lists = pt_tree.query_ball_tree(seg_tree, r=search_r)

    # Flatten candidate pairs
    pt_indices = []
    seg_indices = []
    for pi, slist in enumerate(cand_lists):
        if slist:
            pt_indices.extend([pi] * len(slist))
            seg_indices.extend(slist)

    dz = np.zeros(n_pts, dtype=np.float64)
    if not pt_indices:
        return dz

    pi_arr = np.asarray(pt_indices, dtype=np.int64)
    si_arr = np.asarray(seg_indices, dtype=np.int64)

    dx = xs_m[pi_arr] - ax[si_arr]
    dy = ys_m[pi_arr] - ay[si_arr]
    t = np.clip((dx * abx[si_arr] + dy * aby[si_arr]) / ab2[si_arr], 0.0, 1.0)
    px = ax[si_arr] + t * abx[si_arr]
    py = ay[si_arr] + t * aby[si_arr]
    d = np.hypot(xs_m[pi_arr] - px, ys_m[pi_arr] - py)

    valid = d < CARVE_OUTER_R
    if not valid.any():
        return dz

    pi_v = pi_arr[valid]
    d_v = d[valid]
    p_v = p0[si_arr[valid]] + t[valid] * (p1[si_arr[valid]] - p0[si_arr[valid]])

    g_in, g_win = valley_basis_arrays(d_v)
    f_vals = g_in * p_v
    u_vals = g_win * p_v

    f_max = np.zeros(n_pts, dtype=np.float64)
    u_max = np.zeros(n_pts, dtype=np.float64)
    d_min = np.full(n_pts, CARVE_OUTER_R, dtype=np.float64)
    p_at_min = np.zeros(n_pts, dtype=np.float64)

    np.maximum.at(f_max, pi_v, f_vals)
    np.maximum.at(u_max, pi_v, u_vals)
    np.minimum.at(d_min, pi_v, d_v)

    dz = -carve_a * f_max + uplift_b * u_max

    if include_micro:
        # Approximate local taper near min-dist point using u_max/f_max envelope
        env_p = np.clip(u_max / np.maximum(1e-4, 1.0 - (d_min / CARVE_OUTER_R) ** 2), 0.0, 1.0)
        ang1 = 42.0 * 1.7
        ang2 = 42.0 * 2.9 + 1.1
        u1 = (xs_m * math.cos(ang1) + ys_m * math.sin(ang1)) / 3.2
        v1 = (-xs_m * math.sin(ang1) + ys_m * math.cos(ang1)) / 3.2
        u2 = (xs_m * math.cos(ang2) + ys_m * math.sin(ang2)) / (3.2 * 0.53)
        v2 = (-xs_m * math.sin(ang2) + ys_m * math.cos(ang2)) / (3.2 * 0.53)
        noise = 0.65 * np.sin(u1) * np.cos(v1 + 0.7) + 0.35 * np.sin(u2 + 1.3) * np.cos(v2 - 0.5)
        bank_env = np.clip((d_min - 1.5) / 2.0, 0.0, 1.0) * np.clip((15.5 - d_min) / 3.5, 0.0, 1.0)
        bank_env = bank_env * bank_env * (3.0 - 2.0 * bank_env) * env_p
        dz += 0.10 * bank_env * noise

    return dz


def streams_json_to_segs(
    streams_data: dict[str, Any],
    xc: float,
    yc: float,
) -> dict[str, Any]:
    """Reconstruct UTM segment arrays from exported streams.json."""
    carve = streams_data["carve"]
    ax, ay, bx, by, p0, p1 = [], [], [], [], [], []
    for st in streams_data.get("streams", []):
        pts = st.get("pts", [])
        for k in range(len(pts) - 1):
            x0, z0, pr0 = pts[k]
            x1, z1, pr1 = pts[k + 1]
            if max(pr0, pr1) <= 0.01:
                continue
            ax.append(xc + float(x0) / UNIT_PER_M)
            ay.append(yc - float(z0) / UNIT_PER_M)
            bx.append(xc + float(x1) / UNIT_PER_M)
            by.append(yc - float(z1) / UNIT_PER_M)
            p0.append(float(pr0))
            p1.append(float(pr1))
    return {
        "ax": np.asarray(ax, dtype=np.float64),
        "ay": np.asarray(ay, dtype=np.float64),
        "bx": np.asarray(bx, dtype=np.float64),
        "by": np.asarray(by, dtype=np.float64),
        "p0": np.asarray(p0, dtype=np.float64),
        "p1": np.asarray(p1, dtype=np.float64),
        "carve_a": float(carve["a_m"]),
        "uplift_b": float(carve["b_m"]),
    }


def build_stream_exclusion_geoms(streams_data: dict[str, Any], xc: float, yc: float) -> list[Any]:
    """Build tapered tree-exclusion polygons around all active OSM streams."""
    geoms: list[Any] = []
    for st in streams_data.get("streams", []):
        pts = st.get("pts", [])
        for k in range(len(pts) - 1):
            x0, z0, pr0 = pts[k]
            x1, z1, pr1 = pts[k + 1]
            p_mid = 0.5 * (float(pr0) + float(pr1))
            if p_mid <= 0.05:
                continue
            buf_m = TREE_CLEAR_BUF_M * (0.25 + 0.75 * p_mid)
            ax, ay = xc + float(x0) / UNIT_PER_M, yc - float(z0) / UNIT_PER_M
            bx, by = xc + float(x1) / UNIT_PER_M, yc - float(z1) / UNIT_PER_M
            geoms.append(LineString([(ax, ay), (bx, by)]).buffer(buf_m))
    return geoms


def build_stream_sdf_texture(
    streams_data: dict[str, Any],
    bounds: Any,
    xc: float,
    yc: float,
    width_px: int,
    height_px: int,
) -> np.ndarray:
    """Rasterize linear stream SDF (R: 0.5833 = water edge) and stream prog (G)."""
    segs = streams_json_to_segs(streams_data, xc, yc)
    max_half_w_m = MAX_WIDTH_U * 0.5 / UNIT_PER_M
    pad_m = max(0.90, max_half_w_m * 1.45) + 1.8

    roi_w = float(bounds.right - bounds.left)
    roi_h = float(bounds.top - bounds.bottom)
    px_w = roi_w / width_px
    px_h = roi_h / height_px

    sdf = np.zeros((height_px, width_px), dtype=np.float32)
    prog_map = np.zeros((height_px, width_px), dtype=np.float32)

    n_segs = len(segs["ax"])
    for idx in range(n_segs):
        ax = float(segs["ax"][idx])
        ay = float(segs["ay"][idx])
        bx = float(segs["bx"][idx])
        by = float(segs["by"][idx])
        p0 = float(segs["p0"][idx])
        p1 = float(segs["p1"][idx])

        c0 = max(0, int(math.floor((min(ax, bx) - pad_m - bounds.left) / px_w)))
        c1 = min(width_px, int(math.ceil((max(ax, bx) + pad_m - bounds.left) / px_w)) + 1)
        r0 = max(0, int(math.floor((bounds.top - max(ay, by) - pad_m) / px_h)))
        r1 = min(height_px, int(math.ceil((bounds.top - min(ay, by) + pad_m) / px_h)) + 1)
        if c0 >= c1 or r0 >= r1:
            continue

        xs = bounds.left + (np.arange(c0, c1, dtype=np.float64) + 0.5) * px_w
        ys = bounds.top - (np.arange(r0, r1, dtype=np.float64) + 0.5) * px_h
        vx = bx - ax
        vy = by - ay
        ab2 = max(vx * vx + vy * vy, 1e-8)

        dx = xs[None, :] - ax
        dy = ys[:, None] - ay
        t = np.clip((dx * vx + dy * vy) / ab2, 0.0, 1.0)
        dist_m = np.sqrt((dx - t * vx) ** 2 + (dy - t * vy) ** 2)
        prog = np.clip(p0 + t * (p1 - p0), 0.0, 1.0)
        fade = np.clip((prog - 0.02) / 0.12, 0.0, 1.0)
        eff_hw = np.maximum(0.90, max_half_w_m * prog * 1.45) * fade - 0.45 * (1.0 - fade)
        val = np.clip((1.8 - (dist_m - eff_hw)) / 3.2, 0.0, 1.0).astype(np.float32)

        cur = sdf[r0:r1, c0:c1]
        better = val > cur
        cur[better] = val[better]
        pm = prog_map[r0:r1, c0:c1]
        pm[better] = prog.astype(np.float32)[better]

    r_u8 = np.round(np.clip(sdf, 0.0, 1.0) * 255.0).astype(np.uint8)
    g_u8 = np.round(np.clip(prog_map, 0.0, 1.0) * 255.0).astype(np.uint8)
    b_u8 = np.zeros_like(r_u8)
    return np.stack([r_u8, g_u8, b_u8], axis=-1)
