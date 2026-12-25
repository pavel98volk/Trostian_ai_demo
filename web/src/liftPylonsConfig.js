/**
 * Shared lift pylon defaults, track-percentage resolution, and export helpers.
 * Zero DOM/editor dependencies so both runtime (`lifts.js`) and editor modules share one source of truth.
 */

export const WEST_TBAR_IDS = new Set([2, 3, 4, 6]);
export const WEST_BOT_EXTEND_U = 0.55;
export const DEFAULT_EXIT_RAMP_LEN_U = 0.90;
export const ROI_XC_M = 676125.0;
export const ROI_YC_M = 5414857.5;
export const UNIT_PER_M = 0.1;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function round4(n) {
  return Math.round((Number(n) || 0) * 10000) / 10000;
}

function round5(n) {
  return Math.round((Number(n) || 0) * 100000) / 100000;
}

export function threeXZToUtmM(x, z) {
  return [ROI_XC_M + x / UNIT_PER_M, ROI_YC_M - z / UNIT_PER_M];
}

export function getLiftFlags(lift) {
  const isChair = lift?.type === 'chair_lift';
  const isRopeTow = lift?.type === 'rope_tow';
  const isTiltedGreen = !isChair && !isRopeTow && lift?.style === 'tilted_green';
  const isTbar = !isChair && !isRopeTow;
  const isWestTbar = isTbar && WEST_TBAR_IDS.has(lift?.id);
  return { isChair, isRopeTow, isTiltedGreen, isTbar, isWestTbar };
}

export function getLiftTypePreset(lift) {
  const { isChair, isRopeTow, isTiltedGreen } = getLiftFlags(lift);
  if (isChair) return 'chair_lift';
  if (isRopeTow) return 'rope_tow';
  if (isTiltedGreen) return 'tbar_green';
  return 'tbar_blue';
}

/**
 * Exact parity with the historical pylon heights in `lifts.js`.
 */
export function getDefaultPylonHeight(lift, pylon, idx, totalPylons) {
  const { isChair, isRopeTow, isTiltedGreen, isTbar, isWestTbar } = getLiftFlags(lift);
  const poleH = isChair ? 1.85 : isRopeTow ? 0.25 : 1.50;
  const isMidChair = isChair && Boolean(pylon?.is_mid_station);
  const isTopChair = isChair && idx === totalPylons - 1;
  const isTbarStation = isTbar && Boolean(pylon?.is_station);

  if (isMidChair) return 0.88;
  if (isTopChair) return poleH * 0.5 * 1.16;
  if (isRopeTow) return idx === 0 ? 0.25 : 0.24;
  if (isTiltedGreen) {
    if (isTbarStation) {
      if (idx === 0) return lift.id === 8 ? 0.60 : 1.00;
      return 0.95;
    }
    if (pylon?.is_entry) return lift.id === 8 ? 1.08 * 0.8 : 1.08;
    return poleH * 0.9;
  }
  if (isTbarStation) return isWestTbar ? (poleH / 1.5) * 0.7 : poleH / 1.5;
  if (isTbar) return poleH * 0.9;
  return poleH;
}

/**
 * Default end-station roof type: standard blue/ghost T-bars are roofed; chairlift, rope tow, and tilted_green are unroofed.
 */
export function getDefaultStationType(lift, idx, totalPylons) {
  const { isChair, isRopeTow, isTiltedGreen } = getLiftFlags(lift);
  if (!isChair && !isRopeTow && !isTiltedGreen && (idx === 0 || idx === totalPylons - 1)) {
    return 'roofed';
  }
  return 'unroofed';
}

export function getDefaultExitRampWidth(lift) {
  const crossHalf = getLiftFlags(lift).isTiltedGreen ? 0.21 : 0.22;
  return round4((crossHalf + 0.18) * 2);
}

function getCenterlineTotalXZ(resolvedPylons) {
  let totalXZ = 0;
  for (let i = 0; i < resolvedPylons.length - 1; i++) {
    const a = resolvedPylons[i].pos;
    const b = resolvedPylons[i + 1].pos;
    totalXZ += Math.hypot(b[0] - a[0], b[2] - a[2]);
  }
  return totalXZ;
}

export function sampleLiftCenterlineAtU(resolvedPylons, u, sampleTerrainY = null) {
  const n = Array.isArray(resolvedPylons) ? resolvedPylons.length : 0;
  if (n < 2) {
    const p = n === 1 ? resolvedPylons[0].pos : [0, 0, 0];
    return { x: p[0], y: p[1], z: p[2], tx: 0, tz: 1, rx: -1, rz: 0, distXZ: 0, totalXZ: 0, segIdx: 0 };
  }
  const cumXZ = new Array(n);
  cumXZ[0] = 0;
  for (let i = 0; i < n - 1; i++) {
    const a = resolvedPylons[i].pos;
    const b = resolvedPylons[i + 1].pos;
    cumXZ[i + 1] = cumXZ[i] + Math.hypot(b[0] - a[0], b[2] - a[2]);
  }
  const totalXZ = cumXZ[n - 1];
  const uClamped = clamp(Number.isFinite(u) ? u : 0, 0, 1);
  const targetDist = uClamped * totalXZ;

  let segIdx = 0;
  for (let i = 0; i < n - 1; i++) {
    segIdx = i;
    if (targetDist <= cumXZ[i + 1] || i === n - 2) break;
  }

  const a = resolvedPylons[segIdx].pos;
  const b = resolvedPylons[segIdx + 1].pos;
  const segLen = Math.max(cumXZ[segIdx + 1] - cumXZ[segIdx], 1e-6);
  const t = clamp((targetDist - cumXZ[segIdx]) / segLen, 0, 1);
  const x = a[0] + (b[0] - a[0]) * t;
  const z = a[2] + (b[2] - a[2]) * t;
  const y = sampleTerrainY ? sampleTerrainY(x, z) : a[1] + (b[1] - a[1]) * t;

  const dx = b[0] - a[0];
  const dz = b[2] - a[2];
  const dLen = Math.hypot(dx, dz) || 1;
  const tx = dx / dLen;
  const tz = dz / dLen;
  const rx = -tz;
  const rz = tx;

  return { x, y, z, tx, tz, rx, rz, distXZ: targetDist, totalXZ, segIdx };
}

export function getDefaultExitRampU(lift, resolvedPylons) {
  const totalXZ = Array.isArray(resolvedPylons) && resolvedPylons.length >= 2
    ? getCenterlineTotalXZ(resolvedPylons)
    : 0;
  if (totalXZ < 2) return 0.95;
  return round5(clamp((totalXZ - 1.60) / Math.max(totalXZ, 2), 0.50, 0.985));
}

export function resolveLiftExitRamp(lift, resolvedPylons, sampleTerrainY = null) {
  if (!lift?.exit_ramp || typeof lift.exit_ramp !== 'object') return null;
  if (!getLiftFlags(lift).isTbar) return null;
  if (!Array.isArray(resolvedPylons) || resolvedPylons.length < 2) return null;

  const raw = lift.exit_ramp;
  const totalXZ = getCenterlineTotalXZ(resolvedPylons);
  const lengthU =
    Number.isFinite(raw.length) && raw.length >= 0.2
      ? clamp(raw.length, 0.2, 4.0)
      : DEFAULT_EXIT_RAMP_LEN_U;
  const minU = clamp(1.5 / Math.max(totalXZ, 3), 0.05, 0.50);
  const maxU = clamp((totalXZ - lengthU - 0.35) / Math.max(totalXZ, 2), minU, 0.995);
  const u = clamp(Number.isFinite(raw.u) ? raw.u : getDefaultExitRampU(lift, resolvedPylons), minU, maxU);
  const defaultWidth = getDefaultExitRampWidth(lift);
  const width =
    Number.isFinite(raw.width) && raw.width >= 0.2
      ? clamp(raw.width, 0.2, 4.0)
      : defaultWidth;
  const lat = Number.isFinite(raw.lat) ? raw.lat : 0;

  const cl = sampleLiftCenterlineAtU(resolvedPylons, u, sampleTerrainY);
  const startX = cl.x + cl.rx * lat;
  const startZ = cl.z + cl.rz * lat;
  const endX = startX + cl.tx * lengthU;
  const endZ = startZ + cl.tz * lengthU;

  return {
    u,
    minU,
    maxU,
    totalXZ: cl.totalXZ,
    distFromTopXZ: Math.max(0, cl.totalXZ - cl.distXZ),
    lengthU,
    width,
    halfW: width * 0.5,
    defaultWidth,
    hasCustomWidth: Number.isFinite(raw.width) && Math.abs(width - defaultWidth) > 0.004,
    lat,
    hasCustomLat: Number.isFinite(raw.lat) && Math.abs(lat) > 0.005,
    hasCustomLength: Number.isFinite(raw.length) && Math.abs(lengthU - DEFAULT_EXIT_RAMP_LEN_U) > 0.004,
    centerPos: [cl.x, cl.y, cl.z],
    startPos: [startX, sampleTerrainY ? sampleTerrainY(startX, startZ) : cl.y, startZ],
    endPos: [endX, sampleTerrainY ? sampleTerrainY(endX, endZ) : cl.y, endZ],
    tx: cl.tx,
    tz: cl.tz,
    rx: cl.rx,
    rz: cl.rz,
  };
}

/**
 * Resolves all pylons for a lift into render-ready records without mutating `lift`.
 */
export function resolveLiftPylons(lift, sampleTerrainY = null) {
  const rawPylons = Array.isArray(lift?.pylons) ? lift.pylons : [];
  const n = rawPylons.length;
  const { isWestTbar } = getLiftFlags(lift);

  const pylons = rawPylons.map((py) => ({
    ...py,
    pos: Array.isArray(py.pos) ? [...py.pos] : [0, 0, 0],
  }));

  let botExtendU = 0;
  const baseP0 = n > 0 ? [...pylons[0].pos] : [0, 0, 0];
  const pLast = n > 0 ? [...pylons[n - 1].pos] : [0, 0, 0];

  if (isWestTbar && n >= 2 && !lift.no_bot_extend && !rawPylons[0]?.no_bot_extend) {
    const dx0 = pylons[1].pos[0] - pylons[0].pos[0];
    const dz0 = pylons[1].pos[2] - pylons[0].pos[2];
    const len0 = Math.hypot(dx0, dz0) || 1;
    const ux = dx0 / len0;
    const uz = dz0 / len0;
    pylons[0].pos[0] -= ux * WEST_BOT_EXTEND_U;
    pylons[0].pos[2] -= uz * WEST_BOT_EXTEND_U;
    if (sampleTerrainY) {
      pylons[0].pos[1] = sampleTerrainY(pylons[0].pos[0], pylons[0].pos[2]);
    }
    botExtendU = WEST_BOT_EXTEND_U;
  }

  const dx = pLast[0] - baseP0[0];
  const dz = pLast[2] - baseP0[2];
  const chordLen = Math.hypot(dx, dz) || 1;
  const rx = -dz / chordLen;
  const rz = dx / chordLen;

  for (let i = 0; i < n; i++) {
    const raw = rawPylons[i];
    const p = pylons[i];
    const isEndpoint = i === 0 || i === n - 1;
    const defaultHeight = getDefaultPylonHeight(lift, raw, i, n);
    const defaultStationType = getDefaultStationType(lift, i, n);

    const height =
      Number.isFinite(raw.height) && raw.height > 0.05 ? raw.height : defaultHeight;
    const stationType =
      isEndpoint && (raw.station_type === 'roofed' || raw.station_type === 'unroofed')
        ? raw.station_type
        : defaultStationType;
    const rot = isEndpoint && Number.isFinite(raw.rot) ? raw.rot : 0;

    let u;
    let lat;
    if (isEndpoint) {
      u = i === 0 ? 0 : 1;
      lat = 0;
    } else if (Number.isFinite(raw.u)) {
      u = clamp(raw.u, 0.001, 0.999);
      lat = Number.isFinite(raw.lat) ? raw.lat : 0;
      const x = baseP0[0] + dx * u + rx * lat;
      const z = baseP0[2] + dz * u + rz * lat;
      const y = sampleTerrainY ? sampleTerrainY(x, z) : (raw.pos?.[1] ?? 0);
      p.pos[0] = x;
      p.pos[1] = y;
      p.pos[2] = z;
    } else {
      const vx = p.pos[0] - baseP0[0];
      const vz = p.pos[2] - baseP0[2];
      u = clamp((vx * dx + vz * dz) / (chordLen * chordLen), 0.001, 0.999);
      lat = vx * rx + vz * rz;
    }

    p.isEndpoint = isEndpoint;
    p.defaultHeight = defaultHeight;
    p.height = height;
    p.defaultStationType = defaultStationType;
    p.stationType = stationType;
    p.rot = rot;
    p.u = u;
    p.lat = lat;
    p.hasCustomHeight = Number.isFinite(raw.height) && raw.height > 0.05;
    p.hasCustomStationType =
      isEndpoint && (raw.station_type === 'roofed' || raw.station_type === 'unroofed');
    p.hasCustomRot = isEndpoint && Number.isFinite(raw.rot) && Math.abs(raw.rot) > 0.001;
  }

  return { pylons, botExtendU, chordLen };
}

/**
 * Computes `{ u, lat }` of world `(x, z)` relative to the lift's chord (`baseP0 -> pLast`, matching `resolveLiftPylons`).
 */
export function projectXZToLiftTrack(lift, x, z, sampleTerrainY = null) {
  const rawPylons = Array.isArray(lift?.pylons) ? lift.pylons : [];
  if (rawPylons.length < 2) return { u: 0.5, lat: 0 };
  const resolved = resolveLiftPylons(lift, sampleTerrainY);
  // If botExtendU is active, baseP0 is rawPylons[0].pos; otherwise resolved.pylons[0].pos
  const p0 = resolved.botExtendU > 0 ? rawPylons[0].pos : resolved.pylons[0].pos;
  const pLast = resolved.pylons[resolved.pylons.length - 1].pos;
  const dx = pLast[0] - p0[0];
  const dz = pLast[2] - p0[2];
  const chordLen = Math.hypot(dx, dz) || 1;
  const rx = -dz / chordLen;
  const rz = dx / chordLen;
  const vx = x - p0[0];
  const vz = z - p0[2];
  const u = clamp((vx * dx + vz * dz) / (chordLen * chordLen), 0.001, 0.999);
  const lat = vx * rx + vz * rz;
  return { u, lat };
}

/**
 * If a West T-bar currently relies on automatic `WEST_BOT_EXTEND_U`, bakes all resolved pylon
 * positions into explicit coordinates with `pylons[0].no_bot_extend = true` so subsequent
 * endpoint drags or lift-type changes never cause a 0.55u jump.
 */
export function bakeWestBotExtendIfNeeded(lift, sampleTerrainY = null) {
  const rawPylons = lift?.pylons;
  if (!Array.isArray(rawPylons) || rawPylons.length < 2) return false;
  const resolved = resolveLiftPylons(lift, sampleTerrainY);
  if (!(resolved.botExtendU > 0)) return false;

  const snap = resolved.pylons.map((p) => [...p.pos]);
  rawPylons[0].pos = [round4(snap[0][0]), round4(snap[0][1]), round4(snap[0][2])];
  rawPylons[0].no_bot_extend = true;

  const p0 = snap[0];
  const pLast = snap[snap.length - 1];
  const dx = pLast[0] - p0[0];
  const dz = pLast[2] - p0[2];
  const chordLen = Math.hypot(dx, dz) || 1;
  const rx = -dz / chordLen;
  const rz = dx / chordLen;

  for (let i = 1; i < rawPylons.length - 1; i++) {
    const raw = rawPylons[i];
    const sp = snap[i];
    const vx = sp[0] - p0[0];
    const vz = sp[2] - p0[2];
    const u = clamp((vx * dx + vz * dz) / (chordLen * chordLen), 0.001, 0.999);
    const lat = vx * rx + vz * rz;
    raw.u = round5(u);
    if (Math.abs(lat) > 0.005) {
      raw.lat = round4(lat);
    } else {
      delete raw.lat;
    }
    raw.pos = [round4(sp[0]), round4(sp[1]), round4(sp[2])];
  }
  return true;
}

/**
 * Sets a lift's type/style preset cleanly without disturbing pylon positions.
 */
export function setLiftTypePreset(lift, preset, sampleTerrainY = null) {
  if (!lift) return;
  bakeWestBotExtendIfNeeded(lift, sampleTerrainY);
  ensureLiftEditablePylons(lift, sampleTerrainY);
  if (preset === 'chair_lift') {
    lift.type = 'chair_lift';
    delete lift.style;
    delete lift.exit_ramp;
  } else if (preset === 'rope_tow') {
    lift.type = 'rope_tow';
    delete lift.style;
    delete lift.exit_ramp;
  } else if (preset === 'tbar_green') {
    lift.type = 't-bar';
    lift.style = 'tilted_green';
  } else {
    lift.type = 't-bar';
    delete lift.style;
  }
  syncLiftGeometryFromPylons(lift, sampleTerrainY);
}

/**
 * Ensures every intermediate pylon on `lift` stores explicit `u` (and `lat` if non-negligible)
 * derived from its current position so future endpoint drags or slider edits never jump.
 */
export function ensureLiftEditablePylons(lift, sampleTerrainY = null) {
  const rawPylons = lift?.pylons;
  if (!Array.isArray(rawPylons) || rawPylons.length < 2) return;
  const resolved = resolveLiftPylons(lift, sampleTerrainY);
  for (let i = 1; i < rawPylons.length - 1; i++) {
    const raw = rawPylons[i];
    const r = resolved.pylons[i];
    if (!Number.isFinite(raw.u)) {
      raw.u = round5(r.u);
      if (Math.abs(r.lat) > 0.005) {
        raw.lat = round4(r.lat);
      } else {
        delete raw.lat;
      }
    }
  }
}

/**
 * Recomputes intermediate pylon world positions from `(u, lat)` along `pylons[0] -> pylons[last]`
 * and keeps lift endpoint metadata (`bot_3`, `top_3`, `bot_m`, `top_m`, `length_m`) in sync.
 */
export function syncLiftGeometryFromPylons(lift, sampleTerrainY = null) {
  const rawPylons = lift?.pylons;
  if (!Array.isArray(rawPylons) || rawPylons.length < 2) return;

  const p0 = rawPylons[0].pos;
  const pLast = rawPylons[rawPylons.length - 1].pos;
  if (sampleTerrainY) {
    p0[1] = round4(sampleTerrainY(p0[0], p0[2]));
    pLast[1] = round4(sampleTerrainY(pLast[0], pLast[2]));
  }

  const dx = pLast[0] - p0[0];
  const dz = pLast[2] - p0[2];
  const chordLen = Math.hypot(dx, dz) || 1;
  const rx = -dz / chordLen;
  const rz = dx / chordLen;

  for (let i = 1; i < rawPylons.length - 1; i++) {
    const py = rawPylons[i];
    if (!Number.isFinite(py.u)) continue;
    const u = clamp(py.u, 0.001, 0.999);
    const lat = Number.isFinite(py.lat) ? py.lat : 0;
    const x = p0[0] + dx * u + rx * lat;
    const z = p0[2] + dz * u + rz * lat;
    const y = sampleTerrainY ? sampleTerrainY(x, z) : (py.pos?.[1] ?? 0);
    py.pos = [round4(x), round4(y), round4(z)];
  }

  let totalU = 0;
  for (let i = 0; i < rawPylons.length - 1; i++) {
    const a = rawPylons[i].pos;
    const b = rawPylons[i + 1].pos;
    totalU += Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]);
  }

  lift.bot_3 = [round4(p0[0]), round4(p0[1]), round4(p0[2])];
  lift.top_3 = [round4(pLast[0]), round4(pLast[1]), round4(pLast[2])];
  lift.bot_m = threeXZToUtmM(p0[0], p0[2]);
  lift.top_m = threeXZToUtmM(pLast[0], pLast[2]);
  lift.length_m = Math.round((totalU / UNIT_PER_M) * 10) / 10;
}

function liftHasOverrides(lift) {
  if (!lift || !Array.isArray(lift.pylons)) return false;
  if (lift.no_bot_extend) return true;
  for (const py of lift.pylons) {
    if (
      Number.isFinite(py.u) ||
      Number.isFinite(py.lat) ||
      Number.isFinite(py.height) ||
      py.station_type === 'roofed' ||
      py.station_type === 'unroofed' ||
      Number.isFinite(py.rot) ||
      py.no_bot_extend
    ) {
      return true;
    }
  }
  return false;
}

/**
 * Returns true if the pylon at `idx` is a deletable intermediate pylon.
 */
export function canDeletePylon(lift, idx) {
  const n = lift?.pylons?.length || 0;
  if (idx <= 0 || idx >= n - 1) return false;
  const py = lift.pylons[idx];
  return !py?.is_station && !py?.is_mid_station;
}

/**
 * Inserts a new intermediate pylon after `selectedIdx` (or before the top station when the top station is selected).
 * Preserves all existing pylon positions and interpolates `lat` between neighbors.
 */
export function insertIntermediatePylon(lift, selectedIdx, sampleTerrainY = null) {
  const rawPylons = lift?.pylons;
  if (!Array.isArray(rawPylons) || rawPylons.length < 2) {
    return { ok: false, reason: 'Lift needs at least two stations' };
  }
  ensureLiftEditablePylons(lift, sampleTerrainY);
  const resolved = resolveLiftPylons(lift, sampleTerrainY);
  const n = resolved.pylons.length;
  const clampedSel = clamp(Number.isInteger(selectedIdx) ? selectedIdx : 0, 0, n - 1);
  const insertAt = clampedSel >= n - 1 ? n - 1 : clampedSel + 1;

  const prevP = resolved.pylons[insertAt - 1];
  const nextP = resolved.pylons[insertAt];
  if (nextP.u - prevP.u < 0.012) {
    return { ok: false, reason: 'Not enough space between neighboring pylons' };
  }

  const u = round5((prevP.u + nextP.u) * 0.5);
  const lat = round4(((prevP.lat || 0) + (nextP.lat || 0)) * 0.5);
  const newPylon = {
    pos: [0, 0, 0],
    is_station: false,
    is_mid_station: false,
    u,
    ...(Math.abs(lat) > 0.005 ? { lat } : {}),
  };

  rawPylons.splice(insertAt, 0, newPylon);
  syncLiftGeometryFromPylons(lift, sampleTerrainY);
  return { ok: true, index: insertAt };
}

/**
 * Removes an intermediate pylon at `idx` while preserving all remaining pylon positions.
 */
export function removeIntermediatePylon(lift, idx, sampleTerrainY = null) {
  if (!canDeletePylon(lift, idx)) return false;
  ensureLiftEditablePylons(lift, sampleTerrainY);
  lift.pylons.splice(idx, 1);
  syncLiftGeometryFromPylons(lift, sampleTerrainY);
  return true;
}

/**
 * Produces a clean, normalized deep clone of `liftsData` ready for exporting `lifts_sim.json`.
 * Untouched lifts are preserved verbatim; edited lifts have defaults stripped and positions synced.
 */
export function exportLiftsData(liftsData, sampleTerrainY = null) {
  const srcList = Array.isArray(liftsData) ? liftsData : [];
  return srcList.map((rawLift) => {
    const lift = structuredClone(rawLift);

    // Always normalize exit_ramp even when pylons are untouched
    if (getLiftFlags(lift).isTbar && lift.exit_ramp && typeof lift.exit_ramp === 'object') {
      const resolvedForRamp = resolveLiftPylons(lift, sampleTerrainY);
      const r = resolveLiftExitRamp(lift, resolvedForRamp.pylons, sampleTerrainY);
      if (r) {
        const outRamp = { u: round5(r.u) };
        if (r.hasCustomWidth) outRamp.width = round4(r.width);
        if (r.hasCustomLat) outRamp.lat = round4(r.lat);
        if (r.hasCustomLength) outRamp.length = round4(r.lengthU);
        lift.exit_ramp = outRamp;
      } else {
        delete lift.exit_ramp;
      }
    } else {
      delete lift.exit_ramp;
    }

    if (!liftHasOverrides(lift)) return lift;

    syncLiftGeometryFromPylons(lift, sampleTerrainY);
    const n = lift.pylons.length;
    if (!lift.no_bot_extend) delete lift.no_bot_extend;

    lift.pylons = lift.pylons.map((py, idx) => {
      const isEndpoint = idx === 0 || idx === n - 1;
      const out = {
        pos: [round4(py.pos[0]), round4(py.pos[1]), round4(py.pos[2])],
        is_station: Boolean(py.is_station),
        is_mid_station: Boolean(py.is_mid_station),
      };
      if (py.is_entry) out.is_entry = true;
      if (py.no_bot_extend) out.no_bot_extend = true;

      if (!isEndpoint && Number.isFinite(py.u)) {
        out.u = round5(clamp(py.u, 0.001, 0.999));
        if (Number.isFinite(py.lat) && Math.abs(py.lat) > 0.005) {
          out.lat = round4(py.lat);
        }
      }

      if (isEndpoint) {
        const defH = getDefaultPylonHeight(lift, py, idx, n);
        if (Number.isFinite(py.height) && py.height > 0.05 && Math.abs(py.height - defH) > 0.004) {
          out.height = round4(py.height);
        }
        const defType = getDefaultStationType(lift, idx, n);
        if ((py.station_type === 'roofed' || py.station_type === 'unroofed') && py.station_type !== defType) {
          out.station_type = py.station_type;
        }
        if (Number.isFinite(py.rot) && Math.abs(py.rot) > 0.001) {
          out.rot = round4(py.rot);
        }
      } else if (Number.isFinite(py.height) && py.height > 0.05) {
        const defH = getDefaultPylonHeight(lift, py, idx, n);
        if (Math.abs(py.height - defH) > 0.004) {
          out.height = round4(py.height);
        }
      }

      return out;
    });

    return lift;
  });
}
