#!/usr/bin/env python3
"""Fuse map paths into web/public/assets/paths__fused/routes.json:
1. Replace elevator polylines & mid-station with simulation lifts from lifts_sim.json
   (using only the single active Центральний T-bar).
2. Assign uniform lineClass ('major', 'narrow', 'lift', 'babyLift') and zoomReveal.
3. Conservatively nudge non-excluded open-slope tracks out of trees and toward
   aligned OSM piste centerlines using 3m tree_mask_3m.tif + dtm_3m.tif, leaving
   paths__original/routes.json untouched.
"""

from __future__ import annotations

import json
import math
from pathlib import Path
from typing import Any

import geopandas as gpd
import numpy as np
import rasterio
from scipy.ndimage import distance_transform_edt
from shapely.geometry import LineString, Point

UNIT_PER_M = 0.1
Z_REF_M = 630.0

UNTOUCHED_IDS = {10, 27, 28, 45, 46, 47, 48, 49}  # C2, K1.1, K1.2, and all 5 freeride/freestyle paths
NARROW_NAMED_IDS = {22, 25}  # Швейцарія (K1), "Долина казок" (К4)

SIM_LIFT_MAP = {
    0: 0,  # Крісельний витяг
    2: 6,  # Бугель "Верхній Захід"
    3: 3,  # Бугель "Нижній Захід"
    4: 1,  # Бугель "Центральний" (single lift)
    5: 5,  # Бугель "Північний"
    6: 2,  # Бугель "Середній Захід"
    8: 7,  # Навчальний витяг #2 (Мультиліфт 2)
}


def bilinear_dtm(dem: np.ndarray, tf: rasterio.Affine, em: float, nm: float) -> float:
    h, w = dem.shape
    col = float(np.clip((em - tf.c) / tf.a - 0.5, 0.0, w - 1.001))
    row = float(np.clip((nm - tf.f) / tf.e - 0.5, 0.0, h - 1.001))
    r0 = int(math.floor(row))
    c0 = int(math.floor(col))
    dr = row - r0
    dc = col - c0
    val = (
        dem[r0, c0] * (1.0 - dr) * (1.0 - dc)
        + dem[r0, c0 + 1] * (1.0 - dr) * dc
        + dem[r0 + 1, c0] * dr * (1.0 - dc)
        + dem[r0 + 1, c0 + 1] * dr * dc
    )
    return float(val)


def format_routes_json(features: list[dict[str, Any]]) -> str:
    blocks = []
    for f in features:
        fields = [
            f'      "id": {json.dumps(f["id"])}',
            f'      "category": {json.dumps(f["category"], ensure_ascii=False)}',
            f'      "label": {json.dumps(f["label"], ensure_ascii=False)}',
            f'      "geometry_type": {json.dumps(f["geometry_type"])}',
            f'      "width": {json.dumps(f["width"])}',
            f'      "thin": {json.dumps(f["thin"])}',
            f'      "lineClass": {json.dumps(f["lineClass"])}',
            f'      "zoomReveal": {json.dumps(f["zoomReveal"])}',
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


def main() -> None:
    root = Path(__file__).resolve().parents[2]
    terrain_data_dir = root / "terrain_builder" / "data"
    orig_path = root / "web" / "public" / "assets" / "paths__original" / "routes.json"
    fused_path = root / "web" / "public" / "assets" / "paths__fused" / "routes.json"
    lifts_sim_path = root / "web" / "public" / "assets" / "lifts_sim.json"

    orig_data = json.loads(orig_path.read_text(encoding="utf-8"))
    lifts_sim = {int(l["id"]): l for l in json.loads(lifts_sim_path.read_text(encoding="utf-8"))}
    sim_meta_path = root / "web" / "public" / "assets" / "sim_meta.json"
    if sim_meta_path.exists():
        sim_meta = json.loads(sim_meta_path.read_text(encoding="utf-8"))
        unit_per_m = float(sim_meta.get("unit_per_m", UNIT_PER_M))
        z_ref_m = float(sim_meta.get("z_ref_m", Z_REF_M))
    else:
        unit_per_m = UNIT_PER_M
        z_ref_m = Z_REF_M

    with rasterio.open(terrain_data_dir / "processed" / "tree_mask_3m.tif") as ds:
        tree_mask = ds.read(1) > 0
        tf = ds.transform
        bounds = ds.bounds
        R, C = tree_mask.shape
    with rasterio.open(terrain_data_dir / "processed" / "dtm_3m.tif") as ds_dtm:
        dem = ds_dtm.read(1).astype(np.float32)
        tf_dtm = ds_dtm.transform

    xc = 0.5 * (bounds.left + bounds.right)
    yc = 0.5 * (bounds.bottom + bounds.top)
    px_m = abs(tf.a)
    dist_to_open_m = distance_transform_edt(tree_mask) * px_m
    open_clearance_m = distance_transform_edt(~tree_mask) * px_m

    def three_to_utm(x: float, z: float) -> tuple[float, float]:
        return x / unit_per_m + xc, -z / unit_per_m + yc

    def three_to_rc(x: float, z: float) -> tuple[int, int]:
        em, nm = three_to_utm(x, z)
        c = int(np.clip((em - tf.c) / tf.a, 0, C - 1))
        r = int(np.clip((nm - tf.f) / tf.e, 0, R - 1))
        return r, c

    def sample_y_u(x: float, z: float) -> float:
        em, nm = three_to_utm(x, z)
        elev_m = bilinear_dtm(dem, tf_dtm, em, nm)
        return round((elev_m - z_ref_m) * unit_per_m, 2)

    # Load OSM resort pistes as Three.js XZ LineStrings + precomputed segments
    pistes = gpd.read_file(terrain_data_dir / "raw" / "osm" / "pistes.geojson")
    piste_col = "is_in_resort" if "is_in_resort" in pistes.columns else "is_trostian"
    pistes_t = pistes[
        (pistes[piste_col] == True)
        & (pistes["osm_id"] != 757457627)
        & (pistes["difficulty"] != "freeride")
    ].copy()
    osm_segs: list[tuple[float, float, float, float, float, float]] = []
    for _, row in pistes_t.iterrows():
        g = row.geometry
        if g.geom_type != "LineString":
            continue
        pts_xz = [((x - xc) * UNIT_PER_M, -(y - yc) * UNIT_PER_M) for x, y in g.coords]
        for k in range(len(pts_xz) - 1):
            ax, az = pts_xz[k]
            bx, bz = pts_xz[k + 1]
            dx, dz = bx - ax, bz - az
            l = math.hypot(dx, dz)
            if l > 1e-4:
                osm_segs.append((ax, az, bx, bz, dx / l, dz / l))

    def seg_dist_m(px: float, pz: float, ax: float, az: float, bx: float, bz: float) -> float:
        dx, dz = bx - ax, bz - az
        denom = dx * dx + dz * dz
        if denom <= 1e-8:
            return math.hypot(px - ax, pz - az) * 10.0
        t = max(0.0, min(1.0, ((px - ax) * dx + (pz - az) * dz) / denom))
        return math.hypot(px - (ax + t * dx), pz - (az + t * dz)) * 10.0

    def aligned_osm_dist_m(px: float, pz: float, tx: float, tz: float) -> float:
        cos_thresh = math.cos(math.radians(35.0))
        best = 1e9
        for ax, az, bx, bz, sx, sz in osm_segs:
            if abs(tx * sx + tz * sz) < cos_thresh:
                continue
            d = seg_dist_m(px, pz, ax, az, bx, bz)
            if d < best:
                best = d
        return best

    def count_in_tree(pts: list[list[float | None]]) -> int:
        cnt = 0
        for p in pts:
            if p[1] is None:
                continue
            r, c = three_to_rc(p[0], p[2])
            if dist_to_open_m[r, c] > 0.0:
                cnt += 1
        return cnt

    def compute_tangents(pts: list[list[float]]) -> list[tuple[float, float]]:
        n = len(pts)
        tans = []
        for i in range(n):
            i0 = max(0, i - 1)
            i1 = min(n - 1, i + 1)
            dx = pts[i1][0] - pts[i0][0]
            dz = pts[i1][2] - pts[i0][2]
            l = math.hypot(dx, dz) or 1.0
            tans.append((dx / l, dz / l))
        return tans

    def fuse_trail_coords(fid: int, orig_pts: list[list[float | None]]) -> tuple[list[list[float]], float, float]:
        if len(orig_pts) < 2:
            return [[round(p[0], 2), p[1], round(p[2], 2)] for p in orig_pts], 0.0, 0.0

        # Identify locked original indices (for Швейцарія id=22 bottom hook: pts 0..10)
        def is_orig_locked(idx: int) -> bool:
            if fid == 22 and idx <= 10:
                return True
            return False

        # Densify long segments (> 18m = 1.8u) between non-locked points
        work_pts: list[list[float]] = []
        locked_flags: list[bool] = []
        orig_refs: list[tuple[float, float]] = []

        for i in range(len(orig_pts)):
            p = orig_pts[i]
            lock_i = is_orig_locked(i)
            if i > 0:
                prev = orig_pts[i - 1]
                prev_lock = is_orig_locked(i - 1)
                seg_u = math.hypot(p[0] - prev[0], p[2] - prev[2])
                if not lock_i and not prev_lock and seg_u > 1.8:
                    steps = int(math.ceil(seg_u / 1.8))
                    for s in range(1, steps):
                        t = s / steps
                        ix = prev[0] + (p[0] - prev[0]) * t
                        iz = prev[2] + (p[2] - prev[2]) * t
                        work_pts.append([ix, sample_y_u(ix, iz), iz])
                        locked_flags.append(False)
                        orig_refs.append((ix, iz))
            work_pts.append([float(p[0]), float(p[1]), float(p[2])])
            locked_flags.append(lock_i)
            orig_refs.append((float(p[0]), float(p[2])))

        n = len(work_pts)
        tans = compute_tangents(work_pts)

        # Mark deep-woods points (> 18m inside tree_mask) as locked untouched
        for i in range(n):
            if locked_flags[i]:
                continue
            r, c = three_to_rc(work_pts[i][0], work_pts[i][2])
            if dist_to_open_m[r, c] > 18.0:
                locked_flags[i] = True

        # Per-point conservative snap out of trees & toward aligned open OSM pistes
        snapped = [list(p) for p in work_pts]
        for i in range(n):
            if locked_flags[i]:
                continue
            x0, _, z0 = work_pts[i]
            r0, c0 = three_to_rc(x0, z0)
            d_tree = float(dist_to_open_m[r0, c0])
            clear0 = float(open_clearance_m[r0, c0])
            tx, tz = tans[i]
            osm0 = aligned_osm_dist_m(x0, z0, tx, tz)

            is_endpoint = i == 0 or i == n - 1
            if is_endpoint and d_tree <= 0.0:
                continue

            needs_fix = d_tree > 0.0 or clear0 < 4.5 or (osm0 <= 15.0)
            if not needs_fix:
                continue

            max_shift_m = 12.0 if is_endpoint else 20.0
            step_u = 0.3
            steps_r = int(math.ceil(max_shift_m * UNIT_PER_M / step_u))
            use_osm = osm0 <= 16.0

            best_score = -1e12
            best_xz = (x0, z0)
            for dx_i in range(-steps_r, steps_r + 1):
                for dz_i in range(-steps_r, steps_r + 1):
                    qx = x0 + dx_i * step_u
                    qz = z0 + dz_i * step_u
                    shift_m = math.hypot(qx - x0, qz - z0) * 10.0
                    if shift_m > max_shift_m:
                        continue
                    rq, cq = three_to_rc(qx, qz)
                    if dist_to_open_m[rq, cq] > 0.0:
                        continue
                    clr = min(float(open_clearance_m[rq, cq]), 10.0)
                    osm_bonus = 0.0
                    if use_osm:
                        do = aligned_osm_dist_m(qx, qz, tx, tz)
                        if do <= 12.0:
                            osm_bonus = 8.0 * (1.0 - do / 12.0)
                    score = clr * 1.4 + osm_bonus - 0.085 * (shift_m * shift_m)
                    if score > best_score:
                        best_score = score
                        best_xz = (qx, qz)

            snapped[i][0], snapped[i][2] = best_xz

        # Gentle smoothing (4 iterations) on non-locked interior points
        smoothed = [list(p) for p in snapped]
        for _ in range(4):
            nxt = [list(p) for p in smoothed]
            for i in range(1, n - 1):
                if locked_flags[i]:
                    continue
                mx = 0.5 * (smoothed[i - 1][0] + smoothed[i + 1][0])
                mz = 0.5 * (smoothed[i - 1][2] + smoothed[i + 1][2])
                cx = smoothed[i][0] + 0.25 * (mx - smoothed[i][0])
                cz = smoothed[i][2] + 0.25 * (mz - smoothed[i][2])
                rc_chk = three_to_rc(cx, cz)
                if dist_to_open_m[rc_chk[0], rc_chk[1]] > 0.0:
                    continue
                if math.hypot(cx - orig_refs[i][0], cz - orig_refs[i][1]) * 10.0 > 20.0:
                    continue
                nxt[i][0] = cx
                nxt[i][2] = cz
            smoothed = nxt

        out_coords: list[list[float]] = []
        shifts_m: list[float] = []
        for i in range(n):
            if locked_flags[i] and fid == 22 and i <= 10:
                out_coords.append([round(orig_pts[i][0], 2), round(orig_pts[i][1], 2), round(orig_pts[i][2], 2)])
                shifts_m.append(0.0)
            else:
                fx = round(smoothed[i][0], 2)
                fz = round(smoothed[i][2], 2)
                fy = sample_y_u(fx, fz)
                out_coords.append([fx, fy, fz])
                shifts_m.append(math.hypot(fx - orig_refs[i][0], fz - orig_refs[i][1]) * 10.0)

        return out_coords, float(np.median(shifts_m)), float(np.max(shifts_m))

    def osm_line_to_xz(osm_id: int) -> list[tuple[float, float]]:
        sub = pistes[pistes["osm_id"] == osm_id]
        if sub.empty:
            return []
        return [((x - xc) * UNIT_PER_M, -(y - yc) * UNIT_PER_M) for x, y in sub.iloc[0].geometry.coords]

    def segments_clear(pts: list[tuple[float, float]]) -> bool:
        for i, (ax, az) in enumerate(pts):
            r, c = three_to_rc(ax, az)
            if dist_to_open_m[r, c] > 0.0:
                return False
            if i + 1 < len(pts):
                bx, bz = pts[i + 1]
                for t in (0.25, 0.5, 0.75):
                    mx, mz = ax + (bx - ax) * t, az + (bz - az) * t
                    rm, cm = three_to_rc(mx, mz)
                    if dist_to_open_m[rm, cm] > 0.0:
                        return False
        return True

    def center_and_smooth_osm_line(
        pts_xz: list[tuple[float, float]],
        lock_start: bool = True,
        lock_end: bool = True,
        max_perp_m: float = 6.0,
        simplify_u: float = 0.28,
    ) -> list[tuple[float, float]]:
        work = [list(pt) for pt in pts_xz]
        n = len(work)
        if n < 3:
            return [(float(p[0]), float(p[1])) for p in work]

        # Perpendicular corridor-centering toward local open_clearance_m ridge
        steps = np.arange(-max_perp_m, max_perp_m + 0.01, 0.75)
        for i in range(1 if lock_start else 0, n - 1 if lock_end else n):
            x0, z0 = work[i]
            r0, c0 = three_to_rc(x0, z0)
            if open_clearance_m[r0, c0] >= 14.0 and dist_to_open_m[r0, c0] <= 0.0:
                continue
            i0, i1 = max(0, i - 1), min(n - 1, i + 1)
            tx, tz = work[i1][0] - work[i0][0], work[i1][1] - work[i0][1]
            tl = math.hypot(tx, tz) or 1.0
            nx, nz = -tz / tl, tx / tl
            best_score = -1e12
            best_xz = (x0, z0)
            for s_m in steps:
                qx = x0 + nx * s_m * UNIT_PER_M
                qz = z0 + nz * s_m * UNIT_PER_M
                rq, cq = three_to_rc(qx, qz)
                if dist_to_open_m[rq, cq] > 0.0:
                    continue
                clr = min(float(open_clearance_m[rq, cq]), 18.0)
                score = clr - 0.06 * (s_m * s_m)
                if score > best_score:
                    best_score = score
                    best_xz = (qx, qz)
            work[i][0], work[i][1] = best_xz

        # 3 gentle Laplacian smoothing passes keeping points inside open clearance
        for _ in range(3):
            nxt = [list(p) for p in work]
            for i in range(1, n - 1):
                mx = 0.5 * (work[i - 1][0] + work[i + 1][0])
                mz = 0.5 * (work[i - 1][1] + work[i + 1][1])
                cx = work[i][0] + 0.30 * (mx - work[i][0])
                cz = work[i][1] + 0.30 * (mz - work[i][1])
                rc_c = three_to_rc(cx, cz)
                if dist_to_open_m[rc_c[0], rc_c[1]] > 0.0 or open_clearance_m[rc_c[0], rc_c[1]] < 3.0:
                    continue
                nxt[i][0], nxt[i][1] = cx, cz
            work = nxt

        pts_t = [(float(p[0]), float(p[1])) for p in work]
        for tol in (simplify_u, 0.18, 0.10, 0.0):
            cand = list(LineString(pts_t).simplify(tol, preserve_topology=False).coords) if tol > 0.0 else pts_t
            if segments_clear(cand):
                return [(float(x), float(z)) for x, z in cand]
        return pts_t

    def build_c1_from_osm(orig_pts: list[list[float | None]]) -> list[list[float]]:
        osm_c1 = osm_line_to_xz(667441494)
        if len(osm_c1) < 10:
            return [[round(p[0], 2), p[1], round(p[2], 2)] for p in orig_pts]
        # Start at summit orig[0], follow OSM 667441494 up to osm[62], trim bottom curl straight to bottom station osm[-1]
        raw_xz = [(float(orig_pts[0][0]), float(orig_pts[0][2])), *osm_c1[:63], osm_c1[-1]]
        clean_xz = center_and_smooth_osm_line(raw_xz, lock_start=True, lock_end=True, max_perp_m=6.5, simplify_u=0.28)
        return [[round(x, 2), sample_y_u(round(x, 2), round(z, 2)), round(z, 2)] for x, z in clean_xz]

    def build_k1_from_osm(orig_pts: list[list[float | None]], c1_coords: list[list[float]]) -> list[list[float]]:
        # Keep original bottom hook untouched (pts 0..15)
        hook = [[round(p[0], 2), round(p[1], 2), round(p[2], 2)] for p in orig_pts[:16]]
        osm_k1 = osm_line_to_xz(757456283)
        if len(osm_k1) < 20:
            return [[round(p[0], 2), p[1], round(p[2], 2)] for p in orig_pts]
        # Reverse OSM 757456283[19..0] (bottom-to-top) and snap top endpoint to updated C1
        run_xz = list(reversed(osm_k1[:20]))
        c1_line = LineString([(p[0], p[2]) for p in c1_coords])
        top_snap = c1_line.interpolate(c1_line.project(Point(run_xz[-1][0], run_xz[-1][1])))
        run_xz[-1] = (float(top_snap.x), float(top_snap.y))
        clean_run = center_and_smooth_osm_line(run_xz, lock_start=True, lock_end=True, max_perp_m=4.0, simplify_u=0.18)
        run_coords = [[round(x, 2), sample_y_u(round(x, 2), round(z, 2)), round(z, 2)] for x, z in clean_run]
        return hook + run_coords

    fused_features: list[dict[str, Any]] = []
    print(f"{'ID':>2} | {'Label':26s} | {'Class':8s} | {'Tree Before->After':19s} | {'Med/Max Shift'}")
    print("-" * 82)

    for raw_f in orig_data["features"]:
        f = json.loads(json.dumps(raw_f))
        fid = int(f["id"])
        cat = f["category"]

        # Uniform lineClass & zoomReveal
        if cat == "lift":
            line_class = "lift"
        elif cat == "babyLift":
            line_class = "babyLift"
        elif (
            f["labelStyle"] == "subBadge"
            or f["thin"]
            or fid in NARROW_NAMED_IDS
            or cat == "freeride"
        ):
            line_class = "narrow"
        else:
            line_class = "major"

        f["lineClass"] = line_class
        f["zoomReveal"] = bool(f["thin"])

        # Lifts: sample from simulation (single Центральний only; keeps Навчальний витяг #1 original)
        if fid == 1:
            mid_pos = lifts_sim[0]["mid_station"]["platform_pos"]
            f["coords"] = [[round(mid_pos[0], 2), round(mid_pos[1], 2), round(mid_pos[2], 2)]]
            print(f"{fid:2d} | {f['label']:26s} | {line_class:8s} | {'sim mid_station':19s} | -")
        elif fid in SIM_LIFT_MAP:
            sim_l = lifts_sim[SIM_LIFT_MAP[fid]]
            f["coords"] = [
                [round(py["pos"][0], 2), round(py["pos"][1], 2), round(py["pos"][2], 2)]
                for py in sim_l["pylons"]
            ]
            sim_note = f"sim lift {sim_l['id']} ({len(f['coords'])}py)"
            print(f"{fid:2d} | {f['label']:26s} | {line_class:8s} | {sim_note:19s} | -")
        elif cat in ("lift", "babyLift"):
            print(f"{fid:2d} | {f['label']:26s} | {line_class:8s} | {'kept original':19s} | -")
        elif fid in UNTOUCHED_IDS:
            print(f"{fid:2d} | {f['label']:26s} | {line_class:8s} | {'untouched':19s} | 0.0 / 0.0 m")
        elif fid == 9:
            before_tree = count_in_tree(f["coords"])
            before_n = len(f["coords"])
            f["coords"] = build_c1_from_osm(f["coords"])
            after_tree = count_in_tree(f["coords"])
            after_n = len(f["coords"])
            print(f"{fid:2d} | {f['label']:26s} | {line_class:8s} | {f'{before_tree}/{before_n} -> {after_tree}/{after_n}':19s} | OSM+center")
        elif fid == 22:
            before_tree = count_in_tree(f["coords"])
            before_n = len(f["coords"])
            c1_feat_cur = next(x for x in fused_features if int(x["id"]) == 9)
            f["coords"] = build_k1_from_osm(f["coords"], c1_feat_cur["coords"])
            after_tree = count_in_tree(f["coords"])
            after_n = len(f["coords"])
            print(f"{fid:2d} | {f['label']:26s} | {line_class:8s} | {f'{before_tree}/{before_n} -> {after_tree}/{after_n}':19s} | OSM+hook")
        else:
            before_tree = count_in_tree(f["coords"])
            before_n = len(f["coords"])
            fused_coords, med_s, max_s = fuse_trail_coords(fid, f["coords"])
            after_tree = count_in_tree(fused_coords)
            after_n = len(fused_coords)
            f["coords"] = fused_coords
            print(f"{fid:2d} | {f['label']:26s} | {line_class:8s} | {f'{before_tree}/{before_n} -> {after_tree}/{after_n}':19s} | {med_s:4.1f} / {max_s:4.1f} m")

        fused_features.append(f)

    by_id = {int(feat["id"]): feat for feat in fused_features}

    # 1) Trim К1.1 (id=27) to terminate cleanly at its intersection inside Ч4 (id=33)
    k11_feat = by_id.get(27)
    ch4_feat = by_id.get(33)
    if k11_feat and ch4_feat and len(k11_feat["coords"]) >= 2 and len(ch4_feat["coords"]) >= 2:
        k11_line = LineString([(p[0], p[2]) for p in k11_feat["coords"]])
        ch4_line = LineString([(p[0], p[2]) for p in ch4_feat["coords"]])
        inter = k11_line.intersection(ch4_line)
        inter_pts: list[Point] = []
        if inter.geom_type == "Point":
            inter_pts = [inter]
        elif inter.geom_type == "MultiPoint":
            inter_pts = list(inter.geoms)
        elif hasattr(inter, "geoms"):
            for g in inter.geoms:
                if g.geom_type == "Point":
                    inter_pts.append(g)
        if inter_pts:
            inter_pt = max(inter_pts, key=lambda pt: k11_line.project(pt))
            cut_d = k11_line.project(inter_pt)
            trimmed: list[list[float]] = []
            cum_d = 0.0
            prev_xy: tuple[float, float] | None = None
            for p in k11_feat["coords"]:
                xy = (float(p[0]), float(p[2]))
                if prev_xy is not None:
                    cum_d += math.hypot(xy[0] - prev_xy[0], xy[1] - prev_xy[1])
                if cum_d < cut_d - 0.05:
                    trimmed.append(list(p))
                prev_xy = xy
            ix, iz = round(float(inter_pt.x), 2), round(float(inter_pt.y), 2)
            trimmed.append([ix, sample_y_u(ix, iz), iz])
            removed_m = (k11_line.length - cut_d) / UNIT_PER_M
            k11_feat["coords"] = trimmed
            print(f"27 | {'К1.1 (trimmed -> Ч4)':26s} | {k11_feat['lineClass']:8s} | {len(trimmed)} pts{'':13s} | -{removed_m:.1f} m overhang")
        else:
            raise RuntimeError("К1.1 (id=27) failed to intersect Ч4 (id=33)")

    # 2) Route K2 (id=26) tail smoothly into K3 (id=23) before the 3 houses, and merge K4 (id=24) flush into K3
    k3_feat = by_id.get(23)
    k3_line = LineString([(p[0], p[2]) for p in k3_feat["coords"]]) if k3_feat else None

    k2_feat = by_id.get(26)
    if k2_feat and len(k2_feat["coords"]) >= 10:
        anchor_x, anchor_z = -133.68, -38.00
        cut_idx = min(
            range(len(k2_feat["coords"])),
            key=lambda i: math.hypot(k2_feat["coords"][i][0] - anchor_x, k2_feat["coords"][i][2] - anchor_z),
        )
        k2_tail_xz = [
            (-131.90, -39.60),
            (-129.90, -41.60),
            (-128.25, -43.65),
            (-127.30, -45.45),
            (-126.90, -46.90),
            (-126.76, -48.23),
        ]
        if k3_line is not None:
            m_pt = k3_line.interpolate(k3_line.project(Point(-126.76, -48.23)))
            k2_tail_xz[-1] = (float(m_pt.x), float(m_pt.y))
        new_tail = [[round(x, 2), sample_y_u(round(x, 2), round(z, 2)), round(z, 2)] for x, z in k2_tail_xz]
        k2_feat["coords"] = k2_feat["coords"][: cut_idx + 1] + new_tail
        tail_check = k2_feat["coords"][cut_idx:]
        tail_tree = count_in_tree(tail_check)
        tail_elevs = [round(p[1] / UNIT_PER_M + Z_REF_M, 1) for p in tail_check]
        mono_dn = all(tail_elevs[i] >= tail_elevs[i + 1] for i in range(len(tail_elevs) - 1))
        print(
            f"26 | {'K2 (merged -> K3)':26s} | {k2_feat['lineClass']:8s} | "
            f"tail tree={tail_tree}/{len(tail_check)} mono={mono_dn} | end={k2_tail_xz[-1][0]:.2f},{k2_tail_xz[-1][1]:.2f}"
        )

    k4_feat = by_id.get(24)
    if k4_feat and k3_line is not None and len(k4_feat["coords"]) >= 4:
        k4_join_xz = [(-124.75, -43.25), (-125.48, -44.05)]
        m4_pt = k3_line.interpolate(k3_line.project(Point(-125.48, -44.05)))
        k4_join_xz[-1] = (float(m4_pt.x), float(m4_pt.y))
        k4_feat["coords"] = k4_feat["coords"][:-2] + [
            [round(x, 2), sample_y_u(round(x, 2), round(z, 2)), round(z, 2)] for x, z in k4_join_xz
        ]
        print(
            f"24 | {'K4 (flush merge -> K3)':26s} | {k4_feat['lineClass']:8s} | "
            f"{len(k4_feat['coords'])} pts{'':13s} | end={k4_join_xz[-1][0]:.2f},{k4_join_xz[-1][1]:.2f}"
        )

    # 3) Trim Казковий Ліс #2 (id=48) right as its final segment exits the last tree
    kl2_feat = by_id.get(48)
    if kl2_feat and len(kl2_feat["coords"]) >= 2:
        p0x, _, p0z = kl2_feat["coords"][-2]
        p1x, _, p1z = kl2_feat["coords"][-1]
        seg_u = math.hypot(p1x - p0x, p1z - p0z)
        seg_m = seg_u / UNIT_PER_M
        if seg_m > 1e-3:
            ux, uz = (p1x - p0x) / seg_u, (p1z - p0z) / seg_u
            s_last_tree_m = 0.0
            n_steps = int(math.ceil(seg_m / 0.5))
            for k in range(n_steps + 1):
                s_m = min(seg_m, k * 0.5)
                sx = p0x + ux * s_m * UNIT_PER_M
                sz = p0z + uz * s_m * UNIT_PER_M
                r_s, c_s = three_to_rc(sx, sz)
                if dist_to_open_m[r_s, c_s] > 0.0 or open_clearance_m[r_s, c_s] <= 4.5:
                    s_last_tree_m = s_m
            s_end_m = min(seg_m, s_last_tree_m + 2.0)
            ex = round(p0x + ux * s_end_m * UNIT_PER_M, 2)
            ez = round(p0z + uz * s_end_m * UNIT_PER_M, 2)
            kl2_feat["coords"][-1] = [ex, sample_y_u(ex, ez), ez]
            print(
                f"48 | {'Казковий Ліс #2 (treeline)':26s} | {kl2_feat['lineClass']:8s} | "
                f"last_tree=+{s_last_tree_m:.1f}m -> +{s_end_m:.1f}m | cut -{seg_m - s_end_m:.1f} m"
            )

    # Add upper downhill freeride spur of OSM 757457627 (from upper C1 down to C2 entry)
    sub_757 = pistes[pistes["osm_id"] == 757457627]
    c1_feat = next((x for x in fused_features if int(x["id"]) == 9), None)
    c2_feat = next((x for x in fused_features if int(x["id"]) == 10), None)
    if not sub_757.empty and c1_feat and c2_feat:
        coords_757 = list(sub_757.iloc[0].geometry.coords)[:4]
        xz_757 = [((x - xc) * UNIT_PER_M, -(y - yc) * UNIT_PER_M) for x, y in coords_757]
        c1_line = LineString([(p[0], p[2]) for p in c1_feat["coords"]])
        start_pt = c1_line.interpolate(c1_line.project(Point(xz_757[0][0], xz_757[0][1])))
        c2_entry = (float(c2_feat["coords"][0][0]), float(c2_feat["coords"][0][2]))
        spur_xz = [(start_pt.x, start_pt.y), *xz_757[1:], c2_entry]
        spur_coords = [[round(x, 2), sample_y_u(round(x, 2), round(z, 2)), round(z, 2)] for x, z in spur_xz]
        fused_features.append({
            "id": 50,
            "category": "freeride",
            "label": "",
            "geometry_type": "LineString",
            "width": 0.9,
            "thin": False,
            "lineClass": "narrow",
            "zoomReveal": False,
            "labelStyle": "none",
            "tier": 2,
            "in_roi": "all",
            "includeInFit": True,
            "coords": spur_coords,
        })
        print(f"50 | {'(C1->C2 freeride spur)':26s} | {'narrow':8s} | {'osm 757457627[:4]':19s} | {len(spur_coords)} pts")

    fused_path.parent.mkdir(parents=True, exist_ok=True)
    fused_path.write_text(format_routes_json(fused_features), encoding="utf-8")
    print(f"\n[FUSE] Wrote {len(fused_features)} features -> {fused_path} ({fused_path.stat().st_size / 1024:.1f} KB)")


if __name__ == "__main__":
    main()
