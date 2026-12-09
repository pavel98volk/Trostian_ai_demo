/**
 * Pure, zero-allocation staged camera transition helpers for Map Mode:
 * - Soft ease-in / ease-out across position, rotation, FOV, fog, and overlay fade
 * - Leads with horizontal target sweep + azimuth rotation before lifting vertically
 *   to overhead polar tilt and narrowing FOV (42 deg -> 30 deg telephoto map view)
 */

export const NORMAL_FOV = 42;
export const MAP_FOV = 30;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

export function easeInOutCubic(t) {
  const x = clamp(t, 0, 1);
  return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) * 0.5;
}

export function smootherstep(t) {
  const x = clamp(t, 0, 1);
  return x * x * x * (x * (x * 6 - 15) + 10);
}

/**
 * Signed shortest-arc delta from `fromRad` to `toRad` wrapped into [-PI, PI].
 *
 * @param {number} fromRad
 * @param {number} toRad
 * @returns {number}
 */
export function wrapAngleDelta(fromRad, toRad) {
  let d = (toRad - fromRad + Math.PI) % (Math.PI * 2);
  if (d < 0) d += Math.PI * 2;
  return d - Math.PI;
}

/**
 * Allocates a reusable Map Mode transition state container once per controller.
 */
export function createMapTransitionState() {
  return {
    startTgtX: 0,
    startTgtY: 0,
    startTgtZ: 0,
    endTgtX: 0,
    endTgtY: 0,
    endTgtZ: 0,
    startRadius: 1,
    endRadius: 1,
    startPolar: 0.5,
    endPolar: 0.035,
    startAzim: 0,
    azimDelta: 0,
    startFov: NORMAL_FOV,
    endFov: MAP_FOV,
    startFog: 0.00068,
    endFog: 0.00018,
    alreadyInMap: false,
  };
}

/**
 * Initializes spherical start/end trajectory parameters in `state` from
 * current and target camera/target vectors and optical settings.
 *
 * @param {ReturnType<typeof createMapTransitionState>} state
 * @param {object} opts
 */
export function initMapTransition(state, {
  startCam,
  startTgt,
  endCam,
  endTgt,
  startFov = NORMAL_FOV,
  endFov = MAP_FOV,
  startFog = 0.00068,
  endFog = 0.00018,
  alreadyInMap = false,
}) {
  state.startTgtX = startTgt.x;
  state.startTgtY = startTgt.y;
  state.startTgtZ = startTgt.z;
  state.endTgtX = endTgt.x;
  state.endTgtY = endTgt.y;
  state.endTgtZ = endTgt.z;

  const edx = endCam.x - endTgt.x;
  const edy = endCam.y - endTgt.y;
  const edz = endCam.z - endTgt.z;
  const endRadius = Math.max(1e-3, Math.hypot(edx, edy, edz));
  const endPolar = Math.acos(clamp(edy / endRadius, -1, 1));
  const endHoriz = Math.hypot(edx, edz);
  const endAzim = endHoriz >= 1e-3 ? Math.atan2(edx, edz) : 0;

  const sdx = startCam.x - startTgt.x;
  const sdy = startCam.y - startTgt.y;
  const sdz = startCam.z - startTgt.z;
  const startRadius = Math.max(1e-3, Math.hypot(sdx, sdy, sdz));
  const startPolar = Math.acos(clamp(sdy / startRadius, -1, 1));
  const startHoriz = Math.hypot(sdx, sdz);
  const startAzim = startHoriz >= 1e-3 ? Math.atan2(sdx, sdz) : endAzim;

  state.startRadius = startRadius;
  state.endRadius = endRadius;
  state.startPolar = startPolar;
  state.endPolar = endPolar;
  state.startAzim = startAzim;
  state.azimDelta = wrapAngleDelta(startAzim, endAzim);
  state.startFov = startFov;
  state.endFov = endFov;
  state.startFog = startFog;
  state.endFog = endFog;
  state.alreadyInMap = Boolean(alreadyInMap);
}

/**
 * Evaluates staged Map Mode camera pose, FOV, fog density, and overlay fade at normalized `rawT` in [0, 1].
 * Mutates `out` in place for zero per-frame heap allocations.
 *
 * @param {ReturnType<typeof createMapTransitionState>} state
 * @param {number} rawT
 * @param {object} [out]
 */
export function sampleMapTransition(
  state,
  rawT,
  out = {
    tgtX: 0,
    tgtY: 0,
    tgtZ: 0,
    camX: 0,
    camY: 0,
    camZ: 0,
    fov: MAP_FOV,
    fog: 0,
    overlayFade: 1,
    lookBlend: 1,
  }
) {
  const t = clamp(rawT, 0, 1);

  let tTarget;
  let tAzim;
  let tRadius;
  let tVert;
  let tFov;
  let tFog;
  let tOverlay;
  let tLookBlend;

  if (state.alreadyInMap) {
    const s = smootherstep(t);
    tTarget = s;
    tAzim = s;
    tRadius = s;
    tVert = s;
    tFov = s;
    tFog = s;
    tOverlay = 1;
    tLookBlend = 1;
  } else {
    // Stage 1: Lead with horizontal target sweep & azimuth rotation + look alignment
    tTarget = easeInOutCubic(clamp(t / 0.72, 0, 1));
    tAzim = smootherstep(clamp(t / 0.68, 0, 1));
    tRadius = smootherstep(clamp((t - 0.10) / 0.86, 0, 1));
    tLookBlend = easeInOutCubic(clamp(t / 0.36, 0, 1));
    // Stage 2: Follow with vertical pitch overhead, telephoto FOV zoom, and overlay reveal
    tVert = smootherstep(clamp((t - 0.24) / 0.76, 0, 1));
    tFov = smootherstep(clamp((t - 0.18) / 0.82, 0, 1));
    tFog = smootherstep(clamp((t - 0.16) / 0.84, 0, 1));
    tOverlay = smootherstep(clamp((t - 0.38) / 0.56, 0, 1));
  }

  const tgtX = state.startTgtX + (state.endTgtX - state.startTgtX) * tTarget;
  const tgtY = state.startTgtY + (state.endTgtY - state.startTgtY) * tTarget;
  const tgtZ = state.startTgtZ + (state.endTgtZ - state.startTgtZ) * tTarget;

  const azim = state.startAzim + state.azimDelta * tAzim;
  const polar = state.startPolar + (state.endPolar - state.startPolar) * tVert;
  const radius = state.startRadius + (state.endRadius - state.startRadius) * tRadius;

  const sinP = Math.sin(polar);
  out.tgtX = tgtX;
  out.tgtY = tgtY;
  out.tgtZ = tgtZ;
  out.camX = tgtX + radius * sinP * Math.sin(azim);
  out.camY = tgtY + radius * Math.cos(polar);
  out.camZ = tgtZ + radius * sinP * Math.cos(azim);
  out.fov = state.startFov + (state.endFov - state.startFov) * tFov;
  out.fog = state.startFog + (state.endFog - state.startFog) * tFog;
  out.overlayFade = tOverlay;
  out.lookBlend = tLookBlend;
  return out;
}

/**
 * Evaluates staged Map -> 3D descent pose, FOV widening, fog restoration,
 * and early map overlay fade-out at normalized `rawT` in [0, 1].
 * Leads with vertical descent & polar pitch while keeping the camera aimed
 * down at the target before horizontal sweep, azimuth spin, and final
 * decoupled Mount View look-pitch settle (never pitching up toward the sky).
 *
 * @param {ReturnType<typeof createMapTransitionState>} state
 * @param {number} rawT
 * @param {object} [out]
 */
export function sampleMapExitTransition(
  state,
  rawT,
  out = {
    tgtX: 0,
    tgtY: 0,
    tgtZ: 0,
    camX: 0,
    camY: 0,
    camZ: 0,
    fov: NORMAL_FOV,
    fog: 0,
    overlayFade: 0,
    lookBlend: 0,
  }
) {
  const t = clamp(rawT, 0, 1);

  // Mirror of Map entry: dissolve overlay early & drop vertically first, then sweep horizontally + rotate
  const tOverlayFade = 1 - smootherstep(clamp(t / 0.34, 0, 1));
  const tVert = smootherstep(clamp(t / 0.74, 0, 1));
  const tRadius = smootherstep(clamp(t / 0.80, 0, 1));
  const tTarget = easeInOutCubic(clamp((t - 0.16) / 0.84, 0, 1));
  const tAzim = smootherstep(clamp((t - 0.22) / 0.78, 0, 1));
  const tFov = smootherstep(clamp((t - 0.10) / 0.82, 0, 1));
  const tFog = smootherstep(clamp((t - 0.14) / 0.80, 0, 1));
  const endQuatBlend = smootherstep(clamp((t - 0.58) / 0.42, 0, 1));

  const tgtX = state.startTgtX + (state.endTgtX - state.startTgtX) * tTarget;
  const tgtY = state.startTgtY + (state.endTgtY - state.startTgtY) * tTarget;
  const tgtZ = state.startTgtZ + (state.endTgtZ - state.startTgtZ) * tTarget;

  const azim = state.startAzim + state.azimDelta * tAzim;
  const polar = state.startPolar + (state.endPolar - state.startPolar) * tVert;
  const radius = state.startRadius + (state.endRadius - state.startRadius) * tRadius;

  const sinP = Math.sin(polar);
  out.tgtX = tgtX;
  out.tgtY = tgtY;
  out.tgtZ = tgtZ;
  out.camX = tgtX + radius * sinP * Math.sin(azim);
  out.camY = tgtY + radius * Math.cos(polar);
  out.camZ = tgtZ + radius * sinP * Math.cos(azim);
  out.fov = state.startFov + (state.endFov - state.startFov) * tFov;
  out.fog = state.startFog + (state.endFog - state.startFog) * tFog;
  out.overlayFade = tOverlayFade;
  out.lookBlend = endQuatBlend;
  return out;
}
