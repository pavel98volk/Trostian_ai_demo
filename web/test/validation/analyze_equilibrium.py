#!/usr/bin/env python3
"""
Closed-network equilibrium model for Mount Trostian ski diorama.

Predicts steady-state skier/snowboarder counts on every route and sector
as well as lift throughput (riders/min & riders/hr), utilization, average
riders on cables, and average queue lengths directly from `ski_graph.json`
and `lifts_sim.json`.

Usage:
  .venv/bin/python analyze_equilibrium.py
  .venv/bin/python analyze_equilibrium.py --mobile
  .venv/bin/python analyze_equilibrium.py --center-both --json
"""

from __future__ import annotations

import argparse
import json
import math
from pathlib import Path
from typing import Any

import numpy as np

ASSETS_DIR = Path(__file__).resolve().parents[2] / "public" / "assets"


def lift_kinematics(lift: dict[str, Any]) -> dict[str, float]:
    """Computes up-cable length, carrier count, speed, ride duration, and capacity matching `web/src/lifts.js`."""
    ltype = lift["type"]
    lid = lift["id"]
    pylons = lift.get("pylons") or []
    pts = [p["pos"] for p in pylons]
    up_len = 0.0
    for k in range(len(pts) - 1):
        dx = pts[k + 1][0] - pts[k][0]
        dy = pts[k + 1][1] - pts[k][1]
        dz = pts[k + 1][2] - pts[k][2]
        up_len += math.sqrt(dx * dx + dy * dy + dz * dz)

    if ltype == "chair_lift":
        speed_u = 0.62
        spacing = 2.55
        riders_per_carrier = 1.0
        broken_factor = 1.0
    elif ltype == "rope_tow":
        speed_u = 0.38
        spacing = 1.15
        riders_per_carrier = 1.0
        broken_factor = 1.0
    else:
        speed_u = 0.72
        spacing = 1.65 * 1.5 * 1.5
        riders_per_carrier = 1.88
        broken_factor = 1.0 if lid == 4 else 0.97

    n_carriers = max(4, int(math.floor(up_len / spacing)))
    headway_s = (up_len / max(1, n_carriers)) / speed_u
    cap_per_s = (riders_per_carrier * broken_factor) / max(1e-6, headway_s)
    ride_time_s = up_len / speed_u
    mid_st = lift.get("mid_station") or {}
    mid_u = float(mid_st.get("board_u", 0.429))
    mid_ride_time_s = (1.0 - mid_u) * ride_time_s

    return {
        "up_len_u": up_len,
        "speed_u": speed_u,
        "n_carriers": float(n_carriers),
        "cap_per_s": cap_per_s,
        "cap_per_min": cap_per_s * 60.0,
        "ride_time_s": ride_time_s,
        "mid_ride_time_s": mid_ride_time_s,
    }


def solve_route_speed_profile(pts: list[list[float]], is_snowboarder: bool, is_baby: bool = False) -> tuple[float, float]:
    """
    Estimates mean ski speed (u/s) and total travel time (s) along a route
    matching the slope/drag/propulsion physics of `skiers.js` + `skierPropulsion.js`.
    """
    arr = np.asarray(pts, dtype=np.float64)
    if len(arr) < 2:
        return 1.0, 1.0

    desired_spd = 0.40 if is_baby else (1.20 if is_snowboarder else 1.15)
    propel_floor = 0.48 if is_baby else (0.80 if is_snowboarder else 0.98)
    cross_drag = 0.08 if is_baby else 0.14

    tot_time = 0.0
    tot_len = 0.0
    v = desired_spd * 0.65
    for k in range(len(arr) - 1):
        dx = arr[k + 1, 0] - arr[k, 0]
        dy = arr[k + 1, 1] - arr[k, 1]
        dz = arr[k + 1, 2] - arr[k, 2]
        seg_len = math.sqrt(dx * dx + dy * dy + dz * dz)
        if seg_len < 1e-6:
            continue
        grade = dy / max(1e-4, math.hypot(dx, dz))
        down_slope = max(0.0, -grade)
        up_slope = max(0.0, grade)

        # Equilibrium speed estimate over this segment with smooth inertia blending
        if down_slope > 0.08:
            # Downhill carving regulates around desiredSpeed + moderate steep push
            v_eq = min(1.85, desired_spd + down_slope * 1.45 - 0.15 * max(0.0, down_slope - 0.15))
        elif up_slope > 0.01:
            v_eq = max(0.45 if not is_baby else 0.34, propel_floor - up_slope * 1.6)
        else:
            v_eq = max(propel_floor, 0.92 * desired_spd)

        # Blend toward v_eq over dt = seg_len / max(v, 0.4)
        for _ in range(2):
            v_mid = max(0.30, 0.5 * (v + v_eq))
            dt_seg = seg_len / v_mid
            v = v + (v_eq - v) * (1.0 - math.exp(-dt_seg * 1.25))
            v = max(0.32, min(2.10, v - cross_drag * min(0.25, v * 0.1)))

        tot_time += seg_len / max(0.30, v)
        tot_len += seg_len

    # Include ~5% dwell for brief carving checks, pauses, or rare falls
    tot_time *= 1.05
    mean_spd = tot_len / max(1e-6, tot_time)
    return mean_spd, tot_time


def route_probs_by_lift(
    routes: list[dict[str, Any]],
    lift_ids: list[int],
    is_snowboarder: bool,
) -> dict[int, list[tuple[dict[str, Any], float]]]:
    """Computes exact `pickRoute` transition probabilities matching `web/src/skiers.js`."""
    out: dict[int, list[tuple[dict[str, Any], float]]] = {}
    for lid in lift_ids:
        pool = [r for r in routes if r["from_lift"] == lid and r["to_lift"] != 4]
        if is_snowboarder:
            snb = [r for r in pool if not r.get("to_mid_station") and r["to_lift"] != 7]
            if snb:
                pool = snb
        if not pool:
            out[lid] = []
            continue

        if not is_snowboarder and lid == 0:
            mid_opts = [r for r in pool if r.get("to_mid_station")]
            norm_opts = [r for r in pool if not r.get("to_mid_station")]
            if mid_opts and norm_opts:
                mid_p = 0.30 / len(mid_opts)
                w_sum = sum(max(1e-6, float(r.get("weight", 1.0))) for r in norm_opts)
                res = [(r, mid_p) for r in mid_opts]
                res.extend((r, 0.70 * max(1e-6, float(r.get("weight", 1.0))) / w_sum) for r in norm_opts)
                out[lid] = res
                continue

        w_sum = sum(max(1e-6, float(r.get("weight", 1.0))) for r in pool)
        out[lid] = [(r, max(1e-6, float(r.get("weight", 1.0))) / w_sum) for r in pool]
    return out


def stationary_distribution(P: np.ndarray) -> np.ndarray:
    """Solves pi * P = pi with power iteration + normalization."""
    n = P.shape[0]
    pi = np.full(n, 1.0 / n, dtype=np.float64)
    for _ in range(400):
        nxt = pi @ P
        s = nxt.sum()
        if s > 0:
            nxt /= s
        if np.max(np.abs(nxt - pi)) < 1e-12:
            pi = nxt
            break
        pi = nxt
    return pi


def solve_equilibrium(
    ski_graph: dict[str, Any],
    lifts_data: list[dict[str, Any]],
    *,
    is_mobile: bool = False,
    n_main_override: int | None = None,
    center_both: bool = False,
) -> dict[str, Any]:
    routes = ski_graph["routes"]
    lifts_by_id = {l["id"]: l for l in lifts_data}
    kin_by_id = {lid: lift_kinematics(lf) for lid, lf in lifts_by_id.items()}

    # Population setup matching `skiers.js`
    n_baby = 4
    n_main = n_main_override if n_main_override is not None else (144 if is_mobile else 288)
    n_ghost = 3 if is_mobile else 6
    n_normal = n_main - n_ghost
    n_l0_seed_total = 9 if is_mobile else 18
    # Only skiers strictly cycle back to L0 on empty chairs (~75-80% of nL0Seed are skiers)
    n_l0_skier_loop = int(round(n_l0_seed_total * 0.83))
    n_free_total = max(1, n_normal - n_l0_skier_loop)
    # Role split in `skiers.js`: boarders ~25%, skiers (std+aero) ~75%
    snb_frac = 0.25
    n_free_snb = n_free_total * snb_frac
    n_free_ski = n_free_total * (1.0 - snb_frac)

    # Precompute route speeds and times for both classes
    route_stats: dict[int, dict[str, float]] = {}
    for r in routes:
        spd_sk, t_sk = solve_route_speed_profile(r["points"], is_snowboarder=False, is_baby=(r["from_lift"] == 7))
        spd_sb, t_sb = solve_route_speed_profile(r["points"], is_snowboarder=True, is_baby=(r["from_lift"] == 7))
        route_stats[r["id"]] = {
            "spd_ski": spd_sk,
            "time_ski": t_sk,
            "spd_snb": spd_sb,
            "time_snb": t_sb,
        }

    # Graph lift nodes mapped in ski_graph (L0, L1=Center, L2, L3, L5, L6)
    g_lifts = [0, 1, 2, 3, 5, 6]
    g_idx = {lid: i for i, lid in enumerate(g_lifts)}

    # Effective capacity at graph node L1 depends on active Center lifts (`CENTER_1: false, CENTER_2: true` default in web/src/lifts.js)
    c1_active = center_both
    c2_active = True
    center_cap_s = (kin_by_id[1]["cap_per_s"] if c1_active and 1 in kin_by_id else 0.0) + (
        kin_by_id[8]["cap_per_s"] if c2_active and 8 in kin_by_id else 0.0
    )
    if center_cap_s <= 0:
        center_cap_s = kin_by_id[1]["cap_per_s"]
    center_ride_s = kin_by_id[8]["ride_time_s"] if (8 in kin_by_id and not c1_active) else kin_by_id[1]["ride_time_s"]

    node_cap_s = {
        0: kin_by_id[0]["cap_per_s"],
        1: center_cap_s,
        2: kin_by_id[2]["cap_per_s"],
        3: kin_by_id[3]["cap_per_s"],
        5: kin_by_id[5]["cap_per_s"],
        6: kin_by_id[6]["cap_per_s"],
    }
    node_ride_s = {
        0: kin_by_id[0]["ride_time_s"],
        1: center_ride_s,
        2: kin_by_id[2]["ride_time_s"],
        3: kin_by_id[3]["ride_time_s"],
        5: kin_by_id[5]["ride_time_s"],
        6: kin_by_id[6]["ride_time_s"],
    }

    # Class transition matrices & visit ratios for free-roaming pool (nL0Seed recycles L0->down->L0)
    probs_ski = route_probs_by_lift(routes, g_lifts, is_snowboarder=False)
    probs_snb = route_probs_by_lift(routes, g_lifts, is_snowboarder=True)

    def build_matrix(probs: dict[int, list[tuple[dict[str, Any], float]]]) -> np.ndarray:
        P = np.zeros((len(g_lifts), len(g_lifts)), dtype=np.float64)
        for src in g_lifts:
            for r, p in probs[src]:
                dst = r["to_lift"]
                if dst in g_idx:
                    P[g_idx[src], g_idx[dst]] += p
        return P

    P_ski = build_matrix(probs_ski)
    P_snb = build_matrix(probs_snb)
    pi_ski = stationary_distribution(P_ski)
    pi_snb = stationary_distribution(P_snb)

    # Compute fixed-point throughput scale for:
    # (a) L0-recycling skier sub-loop (strictly uses L0 -> L0 route mix then back to L0)
    # (b) Free-roaming skiers & snowboarders (using stationary visit ratios pi_ski, pi_snb)
    l0_loop_mean_ski_t = sum(p * route_stats[r["id"]]["time_ski"] for r, p in probs_ski[0])
    l0_loop_mid_frac = sum(p for r, p in probs_ski[0] if r.get("to_mid_station"))
    l0_loop_ride_t = (1.0 - l0_loop_mid_frac) * node_ride_s[0] + l0_loop_mid_frac * kin_by_id[0]["mid_ride_time_s"]

    # Free-roaming base ride + ski time per unit throughput (sum_i pi_i * cycle_i)
    def base_cycle_times(pi: np.ndarray, probs: dict[int, list[tuple[dict[str, Any], float]]], is_snb: bool) -> tuple[float, float]:
        t_ski_sum = 0.0
        t_ride_sum = 0.0
        t_key = "time_snb" if is_snb else "time_ski"
        for src in g_lifts:
            p_src = float(pi[g_idx[src]])
            for r, p in probs[src]:
                t_ski_sum += p_src * p * route_stats[r["id"]][t_key]
                t_r = kin_by_id[0]["mid_ride_time_s"] if r.get("to_mid_station") else node_ride_s[src]
                t_ride_sum += p_src * p * t_r
        return t_ski_sum, t_ride_sum

    free_ski_t_slope, free_ski_t_ride = base_cycle_times(pi_ski, probs_ski, is_snb=False)
    free_snb_t_slope, free_snb_t_ride = base_cycle_times(pi_snb, probs_snb, is_snb=True)

    # Fixed-point iteration for total throughput rates: lam_l0_loop, lam_free_ski, lam_free_snb
    lam_l0 = n_l0_skier_loop / max(1e-6, l0_loop_mean_ski_t + l0_loop_ride_t)
    lam_ski = n_free_ski / max(1e-6, free_ski_t_slope + free_ski_t_ride)
    lam_snb = n_free_snb / max(1e-6, free_snb_t_slope + free_snb_t_ride)

    lift_wait_s = {lid: 0.0 for lid in g_lifts}
    for _ in range(250):
        # Compute per-lift arrival rate excluding L0-top boarding by L0 mid-station returners?
        # Wait: mid-station skiers queue & ride the UPPER half of L0, which consumes the same L0 seat headway!
        arr_s = {}
        for lid in g_lifts:
            lam_free_lid = lam_ski * float(pi_ski[g_idx[lid]]) + lam_snb * float(pi_snb[g_idx[lid]])
            lam_extra = lam_l0 if lid == 0 else 0.0
            arr_s[lid] = lam_free_lid + lam_extra

        # M/D/1-like queue wait (smoothly capped below 100% saturation for numerical stability)
        new_wait = {}
        for lid in g_lifts:
            rho = min(0.985, arr_s[lid] / max(1e-6, node_cap_s[lid]))
            # Carrier arrival smoothing factor ~0.55 for regular spaced chairs/T-bars
            new_wait[lid] = 0.55 * (rho / (2.0 * node_cap_s[lid] * (1.0 - rho)))
        for lid in g_lifts:
            lift_wait_s[lid] = 0.5 * lift_wait_s[lid] + 0.5 * new_wait[lid]

        # Update class throughputs via Little's Law
        l0_cycle = l0_loop_mean_ski_t + l0_loop_ride_t + lift_wait_s[0]
        ski_wait_cycle = sum(float(pi_ski[g_idx[lid]]) * lift_wait_s[lid] for lid in g_lifts)
        snb_wait_cycle = sum(float(pi_snb[g_idx[lid]]) * lift_wait_s[lid] for lid in g_lifts)

        nxt_l0 = n_l0_skier_loop / max(1e-6, l0_cycle)
        nxt_ski = n_free_ski / max(1e-6, free_ski_t_slope + free_ski_t_ride + ski_wait_cycle)
        nxt_snb = n_free_snb / max(1e-6, free_snb_t_slope + free_snb_t_ride + snb_wait_cycle)

        if max(abs(nxt_l0 - lam_l0), abs(nxt_ski - lam_ski), abs(nxt_snb - lam_snb)) < 1e-7:
            lam_l0, lam_ski, lam_snb = nxt_l0, nxt_ski, nxt_snb
            break
        lam_l0, lam_ski, lam_snb = nxt_l0, nxt_ski, nxt_snb

    # Final lift statistics
    lift_rows = []
    for lid in g_lifts:
        arr = (lam_ski * float(pi_ski[g_idx[lid]]) + lam_snb * float(pi_snb[g_idx[lid]])) + (lam_l0 if lid == 0 else 0.0)
        rho = arr / max(1e-6, node_cap_s[lid])
        q_len = arr * lift_wait_s[lid]
        # Weighted ride time at lift
        if lid == 0:
            mid_flow = lam_l0 * l0_loop_mid_frac + lam_ski * float(pi_ski[g_idx[0]]) * l0_loop_mid_frac
            full_flow = max(0.0, arr - mid_flow)
            riding = full_flow * node_ride_s[0] + mid_flow * kin_by_id[0]["mid_ride_time_s"]
        else:
            riding = arr * node_ride_s[lid]
        disp_name = lifts_by_id[8]["name"] if (lid == 1 and not c1_active and 8 in lifts_by_id) else lifts_by_id[lid]["name"]
        if lid == 1 and c1_active and c2_active and center_both:
            disp_name = 'Бугель "Центр" + "Центр-2"'
        lift_rows.append({
            "lift_id": lid,
            "name": disp_name,
            "throughput_per_min": round(arr * 60.0, 2),
            "throughput_per_hr": round(arr * 3600.0, 0),
            "capacity_per_min": round(node_cap_s[lid] * 60.0, 2),
            "utilization_pct": round(rho * 100.0, 1),
            "avg_riding": round(riding, 2),
            "avg_queue": round(q_len, 2),
            "total_at_lift": round(riding + q_len, 2),
            "wait_s": round(lift_wait_s[lid], 2),
        })

    # Isolated loops: Ghost L4 and Baby L7
    isolated_rows = []
    for iso_lid, pop_n, is_baby in [(4, n_ghost, False), (7, n_baby, True)]:
        iso_rs = [r for r in routes if r["from_lift"] == iso_lid]
        if not iso_rs:
            continue
        r = iso_rs[0]
        spd, ski_t = solve_route_speed_profile(r["points"], is_snowboarder=False, is_baby=is_baby)
        kin = kin_by_id[iso_lid]
        cyc = ski_t + kin["ride_time_s"]
        flow = pop_n / cyc
        q_wait = 0.0 if iso_lid == 4 else max(0.0, flow * 0.45)
        riding = flow * kin["ride_time_s"]
        on_slope = flow * ski_t
        isolated_rows.append({
            "lift_id": iso_lid,
            "name": lifts_by_id[iso_lid]["name"],
            "pop": pop_n,
            "throughput_per_min": round(flow * 60.0, 2),
            "capacity_per_min": round(kin["cap_per_min"], 2),
            "utilization_pct": round((flow / kin["cap_per_s"]) * 100.0, 1),
            "avg_riding": round(riding, 2),
            "avg_queue": round(q_wait, 2),
            "on_slope": round(on_slope, 2),
        })

    # Final per-route expected people on each slope
    route_rows = []
    for src in g_lifts:
        p_sk_map = {r["id"]: p for r, p in probs_ski[src]}
        p_sb_map = {r["id"]: p for r, p in probs_snb[src]}
        src_rs = [r for r in routes if r["from_lift"] == src]
        for r in src_rs:
            rid = r["id"]
            st = route_stats[rid]
            p_sk = p_sk_map.get(rid, 0.0)
            p_sb = p_sb_map.get(rid, 0.0)
            flow_ski = (lam_ski * float(pi_ski[g_idx[src]]) + (lam_l0 if src == 0 else 0.0)) * p_sk
            flow_snb = (lam_snb * float(pi_snb[g_idx[src]])) * p_sb
            n_on_slope = flow_ski * st["time_ski"] + flow_snb * st["time_snb"]
            tot_flow = flow_ski + flow_snb
            tot_arr_src = (lam_ski * float(pi_ski[g_idx[src]]) + (lam_l0 if src == 0 else 0.0)) + (
                lam_snb * float(pi_snb[g_idx[src]])
            )
            eff_prob = tot_flow / max(1e-9, tot_arr_src)
            mean_spd = (st["spd_ski"] * (1.0 - snb_frac) + st["spd_snb"] * snb_frac)
            mean_t = (st["time_ski"] * flow_ski + st["time_snb"] * flow_snb) / max(1e-9, tot_flow)
            route_rows.append({
                "id": rid,
                "from_lift": src,
                "to_lift": r["to_lift"],
                "to_mid": bool(r.get("to_mid_station")),
                "name": r["name"],
                "length_m": float(r["length_m"]),
                "prob_pct": round(eff_prob * 100.0, 1),
                "mean_spd_u_s": round(mean_spd, 2),
                "travel_s": round(mean_t, 1),
                "flow_per_min": round(tot_flow * 60.0, 2),
                "people_on_slope": round(n_on_slope, 2),
            })

    # Sector aggregation (main network)
    center_slope_n = sum(r["people_on_slope"] for r in route_rows if r["to_lift"] == 1 or r["to_mid"])
    north_slope_n = sum(r["people_on_slope"] for r in route_rows if r["to_lift"] == 5)
    west_slope_n = sum(r["people_on_slope"] for r in route_rows if r["to_lift"] in (2, 3, 6))
    main_slope_total = center_slope_n + north_slope_n + west_slope_n
    main_ride_total = sum(l["avg_riding"] for l in lift_rows)
    main_queue_total = sum(l["avg_queue"] for l in lift_rows)
    iso_slope_total = sum(x["on_slope"] for x in isolated_rows)
    iso_lift_total = sum(x["avg_riding"] + x["avg_queue"] for x in isolated_rows)

    north_to_center_pct = sum(r["prob_pct"] for r in route_rows if r["from_lift"] == 5 and r["to_lift"] == 1)
    north_to_north_pct = sum(r["prob_pct"] for r in route_rows if r["from_lift"] == 5 and r["to_lift"] == 5)
    north_to_west_pct = sum(r["prob_pct"] for r in route_rows if r["from_lift"] == 5 and r["to_lift"] in (2, 3, 6))

    return {
        "config": {
            "mode": "mobile" if is_mobile else "desktop",
            "n_total": n_main + n_baby,
            "n_main_free": n_free_total,
            "n_l0_skier_loop": n_l0_skier_loop,
            "n_ghost": n_ghost,
            "n_baby": n_baby,
        },
        "sectors": {
            "center_slopes": round(center_slope_n, 2),
            "center_pct": round((center_slope_n / max(1e-6, main_slope_total)) * 100.0, 1),
            "north_slopes": round(north_slope_n, 2),
            "north_pct": round((north_slope_n / max(1e-6, main_slope_total)) * 100.0, 1),
            "west_slopes": round(west_slope_n, 2),
            "west_pct": round((west_slope_n / max(1e-6, main_slope_total)) * 100.0, 1),
            "main_on_slopes": round(main_slope_total, 2),
            "main_on_lifts": round(main_ride_total, 2),
            "main_in_queues": round(main_queue_total, 2),
            "north_lift_out_center_pct": round(north_to_center_pct, 1),
            "north_lift_out_north_pct": round(north_to_north_pct, 1),
            "north_lift_out_west_pct": round(north_to_west_pct, 1),
            "accounted_total": round(main_slope_total + main_ride_total + main_queue_total + iso_slope_total + iso_lift_total, 2),
        },
        "lifts": lift_rows,
        "isolated": isolated_rows,
        "routes": route_rows,
    }


def print_report(res: dict[str, Any]) -> None:
    cfg = res["config"]
    sec = res["sectors"]
    print(f"\n=== Trostian Equilibrium Report ({cfg['mode']}, N={cfg['n_total']}: free={cfg['n_main_free']}, L0_seed={cfg['n_l0_skier_loop']}, ghost={cfg['n_ghost']}, baby={cfg['n_baby']}) ===")
    print(
        f"Active Skiing Distribution: Center={sec['center_slopes']:.1f} ({sec['center_pct']:.1f}%) | "
        f"North={sec['north_slopes']:.1f} ({sec['north_pct']:.1f}%) | "
        f"West={sec['west_slopes']:.1f} ({sec['west_pct']:.1f}%)"
    )
    print(
        f"Network Split (Main): On Slopes={sec['main_on_slopes']:.1f} | On Lifts={sec['main_on_lifts']:.1f} | "
        f"In Queues={sec['main_in_queues']:.1f} | Conserved Total={sec['accounted_total']:.2f}/{cfg['n_total']}"
    )
    print(
        f"North Lift (L5) Outflow Split: Center(L1/L8)={sec['north_lift_out_center_pct']:.1f}% | "
        f"North(L5)={sec['north_lift_out_north_pct']:.1f}% | West(L2/L3/L6)={sec['north_lift_out_west_pct']:.1f}%"
    )

    print("\n--- Lift Average Throughput & Queue State ---")
    print(f"{'Lift':<36} {'Flow/m':>7} {'Flow/h':>8} {'Cap/m':>7} {'Util%':>7} {'Riding':>7} {'Queue':>7} {'Wait(s)':>7}")
    for l in res["lifts"]:
        print(
            f"L{l['lift_id']} {l['name'][:33]:<33} {l['throughput_per_min']:>7.2f} {l['throughput_per_hr']:>8.0f} "
            f"{l['capacity_per_min']:>7.2f} {l['utilization_pct']:>6.1f}% {l['avg_riding']:>7.1f} {l['avg_queue']:>7.2f} {l['wait_s']:>7.1f}"
        )
    for iso in res["isolated"]:
        print(
            f"L{iso['lift_id']} {iso['name'][:33]:<33} {iso['throughput_per_min']:>7.2f} {iso['throughput_per_min']*60:>8.0f} "
            f"{iso['capacity_per_min']:>7.2f} {iso['utilization_pct']:>6.1f}% {iso['avg_riding']:>7.1f} {iso['avg_queue']:>7.2f}    (on slope: {iso['on_slope']:.1f})"
        )

    print("\n--- Expected People Per Slope ---")
    print(f"{'ID':>3} {'Path':<9} {'Prob%':>6} {'Len(m)':>7} {'Spd':>5} {'Time(s)':>7} {'Flow/m':>7} {'People':>7}  {'Route Name'}")
    for r in sorted(res["routes"], key=lambda x: (-x["people_on_slope"], x["from_lift"], x["id"])):
        dst_tag = f"L{r['to_lift']}{'*' if r['to_mid'] else ''}"
        print(
            f"R{r['id']:<2d} L{r['from_lift']}->{dst_tag:<4} {r['prob_pct']:>5.1f}% {r['length_m']:>7.1f} "
            f"{r['mean_spd_u_s']:>5.2f} {r['travel_s']:>7.1f} {r['flow_per_min']:>7.2f} {r['people_on_slope']:>7.2f}  {r['name']}"
        )


def main() -> None:
    parser = argparse.ArgumentParser(description="Compute Mount Trostian ski-graph equilibrium.")
    parser.add_argument("--mobile", action="store_true", help="Use mobile population parameters (N_MAIN=144)")
    parser.add_argument("--n-main", type=int, default=None, help="Override N_MAIN total main+ghost people")
    parser.add_argument("--center-both", action="store_true", help="Model both Center L1 and Center-2 L8 active")
    parser.add_argument("--assets-dir", type=Path, default=ASSETS_DIR, help="Directory containing ski_graph.json and lifts_sim.json")
    parser.add_argument("--json", action="store_true", help="Print JSON instead of text tables")
    args = parser.parse_args()

    ski_graph = json.loads((args.assets_dir / "ski_graph.json").read_text(encoding="utf-8"))
    lifts_data = json.loads((args.assets_dir / "lifts_sim.json").read_text(encoding="utf-8"))
    res = solve_equilibrium(
        ski_graph,
        lifts_data,
        is_mobile=args.mobile,
        n_main_override=args.n_main,
        center_both=args.center_both,
    )
    if args.json:
        print(json.dumps(res, indent=2, ensure_ascii=False))
    else:
        print_report(res)


if __name__ == "__main__":
    main()
