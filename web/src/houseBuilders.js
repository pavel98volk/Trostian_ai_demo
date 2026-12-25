import * as THREE from 'three';

export const HUT_STONE_COL = new THREE.Color('#3d3834');
export const HUT_STILT_COL = new THREE.Color('#33261d');
export const HUT_DOOR_COL = new THREE.Color('#2e2118');
export const HUT_SLATE_COL = new THREE.Color('#52565c');

const HOTEL_WHITE_COL = new THREE.Color('#dcdad4');
const HOTEL_PLINTH_COL = new THREE.Color('#3c3b38');
const HOTEL_ROOF_COL = new THREE.Color('#43464b');
const HOTEL_GABLE_COL = new THREE.Color('#383a3e');
const HOTEL_BALCONY_COL = new THREE.Color('#c8c5be');
const MED_WHITE_COL = new THREE.Color('#e6e8ea');
const MED_RED_COL = new THREE.Color('#b82828');
const MED_GREEN_COL = new THREE.Color('#283c2a');
const MED_DOOR_COL = new THREE.Color('#1f2621');
const NORTH_OP_COL = new THREE.Color('#6d6b68');
const NORTH_OP_DOOR_COL = new THREE.Color('#3b4652');
const STATION_TRIM_COL = new THREE.Color('#d8d4cc');

export { STATION_TRIM_COL };

export function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Samples terrain height at the house center, 4 footprint corners, and 4 wall midpoints
 * to size foundations/stilts for steep slopes and keep doors anchored near ground level.
 */
export function computeSlopeContext(hut, sampleTerrainY, hy) {
  const L = hut.length;
  const W = hut.width;
  const hx = Number.isFinite(hut.x) ? hut.x : hut.pos[0];
  const hz = Number.isFinite(hut.z) ? hut.z : hut.pos[2];
  const yaw = hut.rotation || 0;
  const gOff = hut.groundOffset || 0;

  let minCornerDy = 0;
  const wallDys = { '+x': 0, '-x': 0, '+z': 0, '-z': 0 };

  if (typeof sampleTerrainY === 'function') {
    const cy = Math.cos(yaw);
    const sy = Math.sin(yaw);
    const dyAt = (lx, lz) => {
      const wx = hx + lx * cy + lz * sy;
      const wz = hz - lx * sy + lz * cy;
      return sampleTerrainY(wx, wz) + gOff - hy;
    };
    const hl = L * 0.48;
    const hw = W * 0.48;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        const dy = dyAt(sx * hl, sz * hw);
        if (dy < minCornerDy) minCornerDy = dy;
      }
    }
    wallDys['+x'] = clamp(dyAt(hl, 0), -0.18, 0.18);
    wallDys['-x'] = clamp(dyAt(-hl, 0), -0.18, 0.18);
    wallDys['+z'] = clamp(dyAt(0, hw), -0.18, 0.18);
    wallDys['-z'] = clamp(dyAt(0, -hw), -0.18, 0.18);
  }

  const clampedMin = clamp(minCornerDy, -1.4, 0);
  const baseDrop = Math.min(-0.22, clampedMin - 0.14);

  return {
    minCornerDy: clampedMin,
    baseDrop,
    wallGroundDy: (side) => wallDys[side] ?? 0,
  };
}

/**
 * Adds a terrain-adaptive stone plinth or timber stilt frame reaching `baseDrop`.
 */
export function addFoundation(ctx, { halfL, halfW, centerX = 0, centerZ = 0, topY = 0.04, col = HUT_STONE_COL } = {}) {
  if (!ctx.hasFoundation || ctx.foundationStyle === 'none') return;
  const { woodGeos, addLocalBox, slope } = ctx;
  const botY = slope.baseDrop;
  const totalH = Math.max(0.24, topY - botY);
  const midY = botY + totalH * 0.5;
  const fullL = halfL * 2.0;
  const fullW = halfW * 2.0;

  if (ctx.foundationStyle === 'stilts') {
    // Dark underside deck + rim beam + corner/mid posts extending down into steep slopes
    addLocalBox(woodGeos, centerX, topY - 0.035, centerZ, fullL * 1.02, 0.07, fullW * 1.02, 0, 0, 0, HUT_STILT_COL);
    const postSize = 0.055;
    const postTop = topY - 0.02;
    const postH = Math.max(0.2, postTop - botY);
    const postMidY = botY + postH * 0.5;
    const xCoords = fullL > 1.0 ? [-halfL * 0.90, 0, halfL * 0.90] : [-halfL * 0.88, halfL * 0.88];
    const zCoords = fullW > 1.2 ? [-halfW * 0.90, 0, halfW * 0.90] : [-halfW * 0.88, halfW * 0.88];
    for (const px of xCoords) {
      for (const pz of zCoords) {
        if (Math.abs(px) < 1e-4 && Math.abs(pz) < 1e-4) continue;
        addLocalBox(woodGeos, centerX + px, postMidY, centerZ + pz, postSize, postH, postSize, 0, 0, 0, HUT_STILT_COL);
      }
    }
    return;
  }

  addLocalBox(woodGeos, centerX, midY, centerZ, fullL * 1.03, totalH, fullW * 1.03, 0, 0, 0, col);
}

/**
 * Resolves the effective door side for a given building geometry.
 */
export function resolveDoorSide(hut, defaultSide = '+z') {
  const s = hut.doorSide;
  if (s === 'none') return 'none';
  if (s === '+x' || s === '-x' || s === '+z' || s === '-z') return s;
  return defaultSide;
}

/**
 * Returns evenly spaced window bay offsets along a wall of length `wallLen`,
 * keeping window sizes fixed/non-stretching and adding bays as walls grow.
 */
export function computeWindowBays(wallLen, winW, minGap = 0.14) {
  if (wallLen < winW + 0.14) return [];
  const pitch = winW + minGap;
  const maxBays = Math.min(6, Math.max(1, Math.floor((wallLen - 0.12) / pitch)));
  if (maxBays === 1) return [0];
  const usable = wallLen - 0.14 - winW;
  const bays = [];
  for (let i = 0; i < maxBays; i++) {
    bays.push(-usable * 0.5 + (usable * i) / (maxBays - 1));
  }
  return bays;
}

/**
 * Places proportionate, non-stretching doors and auto-populating window bays on all 4 walls.
 * Scaling L, W, or H adds/repositions bays and stories instead of distorting openings.
 */
export function addParametricWalls(ctx, {
  centerX = 0,
  centerZ = 0,
  len = ctx.L * 0.96,
  wid = ctx.W * 0.96,
  height = ctx.H,
  baseY = 0.03,
  defaultDoorSide = '+z',
  sides = ['+z', '-z', '+x', '-x'],
  trimCol = null,
  twoStoryThreshold = 0.62,
  skipDoor = false,
  forceNoWindows = false,
} = {}) {
  const { hut, woodGeos, winTarget, doorCol, addLocalBox, slope } = ctx;
  const noWindows = forceNoWindows || Boolean(hut.noWindows);
  const doorSide = skipDoor ? 'none' : resolveDoorSide(hut, defaultDoorSide);
  const isTwoStory = height >= twoStoryThreshold;
  const storyH = isTwoStory ? height * 0.48 : height;

  const doorH = clamp(storyH * 0.64, 0.17, 0.28);
  const winH = clamp(storyH * 0.34, 0.09, 0.15);
  const winW = clamp(winH * 1.05, 0.10, 0.16);
  const gWinY = baseY + storyH * 0.54;
  const uWinY = baseY + height * 0.72;
  const hl = len * 0.5;
  const hw = wid * 0.5;
  const eps = 0.012;

  for (const side of sides) {
    const isX = side === '+x' || side === '-x';
    const wallLen = isX ? wid : len;
    const sign = side === '+x' || side === '+z' ? 1 : -1;
    const hasDoor = side === doorSide;
    const doorW = Math.min(clamp(doorH * 0.56, 0.10, 0.16), wallLen * 0.38);
    const doorMargin = Math.max(0, wallLen * 0.5 - doorW * 0.5 - 0.06);
    const doorAlong = clamp((hut.doorOffset || 0) * (wallLen * 0.38), -doorMargin, doorMargin);

    const placeOnWall = (target, along, cy, bw, bh, depth, colorObj = null) => {
      if (isX) {
        addLocalBox(target, centerX + sign * (hl + eps * 0.5), cy, centerZ + along, depth, bh, bw, 0, 0, 0, colorObj);
      } else {
        addLocalBox(target, centerX + along, cy, centerZ + sign * (hw + eps * 0.5), bw, bh, depth, 0, 0, 0, colorObj);
      }
    };

    if (hasDoor) {
      const groundDy = slope.wallGroundDy(side);
      const maxBase = Math.max(baseY, baseY + height - doorH - 0.02);
      const doorBaseY = clamp(baseY + groundDy * 0.25, baseY - 0.04, maxBase);
      placeOnWall(woodGeos, doorAlong, doorBaseY + doorH * 0.5, doorW, doorH, 0.024, doorCol);
    }

    if (noWindows) continue;

    const bays = computeWindowBays(wallLen, winW, 0.16);
    const doorClear = (doorW + winW) * 0.62;
    for (const along of bays) {
      if (!hasDoor || Math.abs(along - doorAlong) > doorClear) {
        if (trimCol) {
          placeOnWall(woodGeos, along, gWinY, winW + 0.032, winH + 0.032, 0.012, trimCol);
        }
        placeOnWall(winTarget, along, gWinY, winW, winH, 0.022);
      }
      if (isTwoStory) {
        if (trimCol) {
          placeOnWall(woodGeos, along, uWinY, winW + 0.032, winH + 0.032, 0.012, trimCol);
        }
        placeOnWall(winTarget, along, uWinY, winW, winH, 0.022);
      }
    }
  }
}

/**
 * Adds a constant-overhang gable roof (and optional chimney) centered at (centerX, centerZ).
 */
export function addConstantGableRoof(ctx, {
  centerX = 0,
  centerZ = 0,
  len = ctx.L * 0.96,
  wid = ctx.W * 0.96,
  eaveBaseY = ctx.H + 0.02,
  pitchRad = 0.52,
  overhangAlong = 0.08,
  overhangEave = 0.07,
  fasciaCol = ctx.roofCol,
  gableWallCol = ctx.wallCol,
  ridgeAlongX = true,
  addChimney = true,
  chimneyOffset = [0.22, -0.14],
} = {}) {
  const { woodGeos, darkGeos, snowRoofGeos, addLocalBox, addLocalGable, pushChimney, hut } = ctx;
  const span = ridgeAlongX ? wid : len;
  const ridgeLen = ridgeAlongX ? len : wid;
  const halfSpan = span * 0.5;
  const roofHalfSpan = halfSpan + overhangEave;
  const slopeRun = roofHalfSpan / Math.cos(pitchRad);
  const rise = halfSpan * Math.tan(pitchRad);
  const halfDrop = Math.sin(pitchRad) * slopeRun * 0.5;
  const offsetPerp = Math.cos(pitchRad) * slopeRun * 0.5;
  const slopeMidY = eaveBaseY + rise - halfDrop + 0.015;
  const roofRidgeLen = ridgeLen + overhangAlong * 2.0;

  addLocalGable(woodGeos, len, wid, rise, eaveBaseY, gableWallCol, centerX, centerZ, ridgeAlongX);

  if (ridgeAlongX) {
    addLocalBox(woodGeos, centerX, slopeMidY, centerZ - offsetPerp, roofRidgeLen, 0.036, slopeRun, -pitchRad, 0, 0, fasciaCol);
    addLocalBox(woodGeos, centerX, slopeMidY, centerZ + offsetPerp, roofRidgeLen, 0.036, slopeRun, pitchRad, 0, 0, fasciaCol);
    addLocalBox(snowRoofGeos, centerX, slopeMidY + 0.036, centerZ - offsetPerp, roofRidgeLen + 0.03, 0.052, slopeRun * 1.03, -pitchRad, 0, 0);
    addLocalBox(snowRoofGeos, centerX, slopeMidY + 0.036, centerZ + offsetPerp, roofRidgeLen + 0.03, 0.052, slopeRun * 1.03, pitchRad, 0, 0);
    addLocalBox(snowRoofGeos, centerX, eaveBaseY + rise + 0.055, centerZ, roofRidgeLen + 0.03, 0.05, 0.09);
  } else {
    addLocalBox(woodGeos, centerX - offsetPerp, slopeMidY, centerZ, slopeRun, 0.036, roofRidgeLen, 0, 0, pitchRad, fasciaCol);
    addLocalBox(woodGeos, centerX + offsetPerp, slopeMidY, centerZ, slopeRun, 0.036, roofRidgeLen, 0, 0, -pitchRad, fasciaCol);
    addLocalBox(snowRoofGeos, centerX - offsetPerp, slopeMidY + 0.036, centerZ, slopeRun * 1.03, 0.052, roofRidgeLen + 0.03, 0, 0, pitchRad);
    addLocalBox(snowRoofGeos, centerX + offsetPerp, slopeMidY + 0.036, centerZ, slopeRun * 1.03, 0.052, roofRidgeLen + 0.03, 0, 0, -pitchRad);
    addLocalBox(snowRoofGeos, centerX, eaveBaseY + rise + 0.055, centerZ, 0.09, 0.05, roofRidgeLen + 0.03);
  }

  if (addChimney && !hut.noChimney) {
    const chX = centerX + len * chimneyOffset[0];
    const chZ = centerZ + wid * chimneyOffset[1];
    const chY = eaveBaseY + rise + 0.08;
    addLocalBox(darkGeos, chX, chY, chZ, 0.065, 0.26, 0.065);
    pushChimney(chX, chY + 0.15, chZ);
  }

  return { rise, eaveBaseY };
}

/**
 * Helper to emit a gable triangular prism oriented along either X or Z.
 */
export function buildOrientedGableGeo(len, wid, rise, baseY, centerX, centerZ, ridgeAlongX, mat4, colorObj, colorizeGeo) {
  let verts;
  if (ridgeAlongX) {
    const hl = len * 0.5;
    const hw = wid * 0.5;
    const topY = baseY + rise;
    verts = new Float32Array([
      centerX - hl, baseY, centerZ + hw, centerX - hl, topY, centerZ, centerX - hl, baseY, centerZ - hw,
      centerX + hl, baseY, centerZ - hw, centerX + hl, topY, centerZ, centerX + hl, baseY, centerZ + hw,
    ]);
  } else {
    const hl = len * 0.5;
    const hw = wid * 0.5;
    const topY = baseY + rise;
    verts = new Float32Array([
      centerX - hl, baseY, centerZ + hw, centerX + hl, baseY, centerZ + hw, centerX, topY, centerZ + hw,
      centerX + hl, baseY, centerZ - hw, centerX - hl, baseY, centerZ - hw, centerX, topY, centerZ - hw,
    ]);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  g.computeVertexNormals();
  if (mat4) g.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(g, colorObj);
  return g;
}

export function buildGableHut(ctx) {
  const { L, W, H, woodGeos, wallCol, addLocalBox } = ctx;
  addFoundation(ctx, { halfL: L * 0.49, halfW: W * 0.49 });
  addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, wallCol);
  addConstantGableRoof(ctx, {
    pitchRad: clamp(0.46 + (W < 0.5 ? 0.08 : 0), 0.44, 0.58),
    overhangAlong: 0.075,
    overhangEave: 0.065,
  });
  addParametricWalls(ctx, { defaultDoorSide: '+z' });
}

export function buildShedKiosk(ctx) {
  const { L, W, H, woodGeos, snowRoofGeos, darkGeos, roofCol, wallCol, addLocalBox, hut, pushChimney } = ctx;
  addFoundation(ctx, { halfL: L * 0.49, halfW: W * 0.49 });
  addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, wallCol);

  const pitch = 0.22;
  const slopeSpan = W * 0.96 + 0.14;
  const slopeRun = slopeSpan / Math.cos(pitch);
  const rise = W * 0.48 * Math.tan(pitch);
  const roofMidY = H + 0.03 + rise * 0.5 + 0.01;
  // Slightly wedge back-wall height using a thin dark fascia strip so the mono-pitch reads cleanly
  addLocalBox(woodGeos, 0, H + 0.03 + rise * 0.45, -W * 0.42, L * 0.958, rise * 0.95, 0.10, 0, 0, 0, wallCol);
  addLocalBox(woodGeos, 0, roofMidY, 0, L * 0.96 + 0.14, 0.034, slopeRun, pitch, 0, 0, roofCol);
  addLocalBox(snowRoofGeos, 0, roofMidY + 0.036, 0, L * 0.96 + 0.17, 0.048, slopeRun * 1.03, pitch, 0, 0);

  if (!hut.noChimney) {
    const chX = L * 0.24;
    const chZ = -W * 0.18;
    const chY = H + rise + 0.14;
    addLocalBox(darkGeos, chX, chY, chZ, 0.06, 0.22, 0.06);
    pushChimney(chX, chY + 0.12, chZ);
  }

  addParametricWalls(ctx, { defaultDoorSide: '+z', twoStoryThreshold: 0.72 });
}

export function buildPorchLodge(ctx) {
  const { L, W, H, woodGeos, snowRoofGeos, wallCol, roofCol, addLocalBox, addLocalGable, hut } = ctx;
  addFoundation(ctx, { halfL: L * 0.49, halfW: W * 0.49 });
  addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, wallCol);
  addConstantGableRoof(ctx, { pitchRad: 0.52, overhangAlong: 0.085, overhangEave: 0.075 });
  addParametricWalls(ctx, { defaultDoorSide: '+z', twoStoryThreshold: 0.55 });

  const dSide = resolveDoorSide(hut, '+z');
  if (dSide === 'none') return;

  // Projecting gabled entry porch centered on door face
  const isX = dSide === '+x' || dSide === '-x';
  const sign = dSide === '+x' || dSide === '+z' ? 1 : -1;
  const wallLen = isX ? W * 0.96 : L * 0.96;
  const porchW = clamp(wallLen * 0.34, 0.28, 0.46);
  const porchD = clamp(Math.min(L, W) * 0.32, 0.20, 0.32);
  const porchH = clamp(H * 0.52, 0.24, 0.34);
  const doorMargin = Math.max(0, wallLen * 0.5 - porchW * 0.5 - 0.04);
  const along = clamp((hut.doorOffset || 0) * (wallLen * 0.38), -doorMargin, doorMargin);
  const pRise = 0.11;
  const pPitch = Math.atan2(pRise, porchW * 0.54);
  const pSlope = (porchW * 0.54) / Math.cos(pPitch);
  const pOff = Math.cos(pPitch) * pSlope * 0.5;
  const pMidY = porchH + 0.03 + pRise - Math.sin(pPitch) * pSlope * 0.5;

  const px = isX ? sign * (L * 0.48 + porchD * 0.5) : along;
  const pz = isX ? along : sign * (W * 0.48 + porchD * 0.5);
  const postOut = isX ? sign * (L * 0.48 + porchD - 0.03) : along;
  const postOutZ = isX ? along : sign * (W * 0.48 + porchD - 0.03);

  // Two porch posts
  for (const s of [-1, 1]) {
    const o = s * (porchW * 0.42);
    addLocalBox(woodGeos, isX ? postOut : postOut + o, porchH * 0.5 + 0.02, isX ? postOutZ + o : postOutZ, 0.036, porchH, 0.036, 0, 0, 0, roofCol);
  }

  // Porch gable + dual sloped roof + snow cap
  if (isX) {
    addLocalGable(woodGeos, porchD + 0.04, porchW, pRise, porchH + 0.03, wallCol, px, pz, true);
    addLocalBox(woodGeos, px, pMidY, pz - pOff, porchD + 0.08, 0.028, pSlope, -pPitch, 0, 0, roofCol);
    addLocalBox(woodGeos, px, pMidY, pz + pOff, porchD + 0.08, 0.028, pSlope, pPitch, 0, 0, roofCol);
    addLocalBox(snowRoofGeos, px, pMidY + 0.030, pz - pOff, porchD + 0.10, 0.042, pSlope * 1.03, -pPitch, 0, 0);
    addLocalBox(snowRoofGeos, px, pMidY + 0.030, pz + pOff, porchD + 0.10, 0.042, pSlope * 1.03, pPitch, 0, 0);
  } else {
    addLocalGable(woodGeos, porchW, porchD + 0.04, pRise, porchH + 0.03, wallCol, px, pz, false);
    addLocalBox(woodGeos, px - pOff, pMidY, pz, pSlope, 0.028, porchD + 0.08, 0, 0, pPitch, roofCol);
    addLocalBox(woodGeos, px + pOff, pMidY, pz, pSlope, 0.028, porchD + 0.08, 0, 0, -pPitch, roofCol);
    addLocalBox(snowRoofGeos, px - pOff, pMidY + 0.030, pz, pSlope * 1.03, 0.042, porchD + 0.10, 0, 0, pPitch);
    addLocalBox(snowRoofGeos, px + pOff, pMidY + 0.030, pz, pSlope * 1.03, 0.042, porchD + 0.10, 0, 0, -pPitch);
  }
}

/**
 * Two-story cross-gable / T-shaped alpine guesthouse (peach Center Base guesthouse, Summit Lodge).
 */
export function buildMultiGableLodge(ctx) {
  const { L, W, H, woodGeos, wallCol, addLocalBox } = ctx;
  const mainL = L * 0.96;
  const mainD = W * 0.62;
  const mainZ = -W * 0.16;
  const wingL = L * 0.44;
  const wingD = W * 0.64;
  const wingX = 0;
  const wingZ = W * 0.16;
  const wingH = H * 0.94;

  addFoundation(ctx, { halfL: L * 0.49, halfW: mainD * 0.51, centerZ: mainZ });
  addFoundation(ctx, { halfL: wingL * 0.51, halfW: wingD * 0.51, centerX: wingX, centerZ: wingZ });

  // Main rear volume along X
  addLocalBox(woodGeos, 0, H * 0.5 + 0.03, mainZ, mainL, H, mainD, 0, 0, 0, wallCol);
  addConstantGableRoof(ctx, {
    centerX: 0,
    centerZ: mainZ,
    len: mainL,
    wid: mainD,
    eaveBaseY: H + 0.02,
    pitchRad: 0.50,
    overhangAlong: 0.08,
    overhangEave: 0.07,
    ridgeAlongX: true,
    chimneyOffset: [-0.24, -0.15],
  });

  // Centered perpendicular projecting front wing (T-leg) along Z
  addLocalBox(woodGeos, wingX, wingH * 0.5 + 0.03, wingZ, wingL, wingH, wingD, 0, 0, 0, wallCol);
  addConstantGableRoof(ctx, {
    centerX: wingX,
    centerZ: wingZ,
    len: wingL,
    wid: wingD,
    eaveBaseY: wingH + 0.02,
    pitchRad: 0.52,
    overhangAlong: 0.075,
    overhangEave: 0.065,
    ridgeAlongX: false,
    chimneyOffset: [0.18, 0.12],
  });

  const dSide = resolveDoorSide(ctx.hut, '-x');
  addParametricWalls(ctx, {
    centerX: 0,
    centerZ: mainZ,
    len: mainL,
    wid: mainD,
    height: H,
    defaultDoorSide: '-x',
    sides: ['-z', '-x', '+x'],
    skipDoor: dSide === '+z' || dSide === 'none',
    twoStoryThreshold: 0.55,
  });

  // Symmetric front cheeks on the main crossbar flanking the centered T-leg
  const cheekLen = (mainL - wingL) * 0.5 - 0.04;
  if (cheekLen > 0.14) {
    const cheekOffX = wingL * 0.5 + 0.04 + cheekLen * 0.5;
    for (const sx of [-1, 1]) {
      addParametricWalls(ctx, {
        centerX: sx * cheekOffX,
        centerZ: mainZ,
        len: cheekLen,
        wid: mainD,
        height: H,
        sides: ['+z'],
        skipDoor: true,
        twoStoryThreshold: 0.55,
      });
    }
  }

  addParametricWalls(ctx, {
    centerX: wingX,
    centerZ: wingZ,
    len: wingL,
    wid: wingD,
    height: wingH,
    defaultDoorSide: '+z',
    sides: ['+z'],
    skipDoor: dSide !== '+z',
    twoStoryThreshold: 0.55,
  });

  const mainFrontZ = mainZ + mainD * 0.5;
  const wingFrontZ = wingZ + wingD * 0.5;
  const projD = wingFrontZ - mainFrontZ;
  if (projD > 0.16) {
    const projZ = (mainFrontZ + wingFrontZ) * 0.5;
    addParametricWalls(ctx, {
      centerX: wingX,
      centerZ: projZ,
      len: wingL,
      wid: projD,
      height: wingH,
      sides: ['-x', '+x'],
      skipDoor: true,
      twoStoryThreshold: 0.55,
    });
  }
}

/**
 * Unique L-shaped 2-story white alpine hotel overlooking Center Base (OSM 194251542).
 */
export function buildCenterHillHotel(ctx) {
  const { L, W, H, woodGeos, winTarget, addLocalBox, hut } = ctx;
  const wallCol = hut.wallColor ? ctx.wallCol : HOTEL_WHITE_COL;
  const roofCol = hut.roofColor ? ctx.roofCol : HOTEL_ROOF_COL;
  const doorCol = hut.doorColor ? ctx.doorCol : HUT_DOOR_COL;

  const mainD = W * 0.48;
  const mainZ = -W * 0.24;
  const wingL = L * 0.46;
  const wingD = W * 0.62;
  const wingX = -L * 0.25;
  const wingZ = W * 0.17;
  const plinthDrop = Math.min(-0.46, ctx.slope.baseDrop);

  const addPlinth = (cx, cz, fl, fw) => {
    if (!ctx.hasFoundation || ctx.foundationStyle === 'none') return;
    const ph = 0.06 - plinthDrop;
    addLocalBox(woodGeos, cx, plinthDrop + ph * 0.5, cz, fl * 1.02, ph, fw * 1.02, 0, 0, 0, HOTEL_PLINTH_COL);
  };
  addPlinth(0, mainZ, L * 0.96, mainD);
  addPlinth(wingX, wingZ, wingL, wingD);

  // Main long wing along X
  addLocalBox(woodGeos, 0, H * 0.5 + 0.04, mainZ, L * 0.96, H, mainD, 0, 0, 0, wallCol);
  // Horizontal dark-trimmed balcony fascia band across front of main wing
  addLocalBox(woodGeos, 0, H * 0.52 + 0.04, mainZ + mainD * 0.5 + 0.04, L * 0.94, 0.09, 0.09, 0, 0, 0, HOTEL_BALCONY_COL);
  addConstantGableRoof(ctx, {
    centerX: 0,
    centerZ: mainZ,
    len: L * 0.96,
    wid: mainD,
    eaveBaseY: H + 0.04,
    pitchRad: 0.48,
    overhangAlong: 0.10,
    overhangEave: 0.09,
    fasciaCol: roofCol,
    gableWallCol: HOTEL_GABLE_COL,
    ridgeAlongX: true,
    addChimney: false,
  });

  // Perpendicular projecting L-wing
  addLocalBox(woodGeos, wingX, H * 0.48 + 0.04, wingZ, wingL, H * 0.96, wingD, 0, 0, 0, wallCol);
  addLocalBox(woodGeos, wingX, H * 0.50 + 0.04, wingZ + wingD * 0.5 + 0.04, wingL * 0.96, 0.09, 0.09, 0, 0, 0, HOTEL_BALCONY_COL);
  addConstantGableRoof(ctx, {
    centerX: wingX,
    centerZ: wingZ,
    len: wingL,
    wid: wingD,
    eaveBaseY: H * 0.96 + 0.04,
    pitchRad: 0.48,
    overhangAlong: 0.09,
    overhangEave: 0.08,
    fasciaCol: roofCol,
    gableWallCol: HOTEL_GABLE_COL,
    ridgeAlongX: false,
    addChimney: false,
  });

  // Crisp 2-story window bands on visible wings
  if (!hut.noWindows) {
    const winW = 0.13;
    const winH = 0.13;
    const y1 = H * 0.30 + 0.04;
    const y2 = H * 0.72 + 0.04;
    for (const bx of computeWindowBays(L * 0.94, winW, 0.18)) {
      addLocalBox(winTarget, bx, y1, mainZ - mainD * 0.5 - 0.008, winW, winH, 0.02);
      addLocalBox(winTarget, bx, y2, mainZ - mainD * 0.5 - 0.008, winW, winH, 0.02);
      if (bx > wingX + wingL * 0.5) {
        addLocalBox(winTarget, bx, y1, mainZ + mainD * 0.5 + 0.008, winW, winH, 0.02);
        addLocalBox(winTarget, bx, y2, mainZ + mainD * 0.5 + 0.008, winW, winH, 0.02);
      }
    }
    for (const bz of computeWindowBays(wingD * 0.92, winW, 0.18)) {
      addLocalBox(winTarget, wingX - wingL * 0.5 - 0.008, y1, wingZ + bz, 0.02, winH, winW);
      addLocalBox(winTarget, wingX - wingL * 0.5 - 0.008, y2, wingZ + bz, 0.02, winH, winW);
      addLocalBox(winTarget, wingX + wingL * 0.5 + 0.008, y1, wingZ + bz, 0.02, winH, winW);
      addLocalBox(winTarget, wingX + wingL * 0.5 + 0.008, y2, wingZ + bz, 0.02, winH, winW);
    }
  }

  // Ground entry door honoring doorSide / doorOffset
  const dSide = resolveDoorSide(hut, '+z');
  if (dSide !== 'none') {
    const dH = 0.24;
    const dW = 0.15;
    if (dSide === '+z') {
      addLocalBox(woodGeos, wingX + (hut.doorOffset || 0) * wingL * 0.3, dH * 0.5 + 0.04, wingZ + wingD * 0.5 + 0.01, dW, dH, 0.024, 0, 0, 0, doorCol);
    } else if (dSide === '-z') {
      addLocalBox(woodGeos, (hut.doorOffset || 0) * L * 0.3, dH * 0.5 + 0.04, mainZ - mainD * 0.5 - 0.01, dW, dH, 0.024, 0, 0, 0, doorCol);
    } else if (dSide === '+x') {
      addLocalBox(woodGeos, L * 0.48 + 0.01, dH * 0.5 + 0.04, mainZ + (hut.doorOffset || 0) * mainD * 0.25, 0.024, dH, dW, 0, 0, 0, doorCol);
    } else if (dSide === '-x') {
      addLocalBox(woodGeos, wingX - wingL * 0.5 - 0.01, dH * 0.5 + 0.04, wingZ + (hut.doorOffset || 0) * wingD * 0.25, 0.024, dH, dW, 0, 0, 0, doorCol);
    }
  }
}

/**
 * Unique Summit North T-bar operator cabin: narrower lower timber booth + cantilevered wider upper cabin.
 */
export function buildNorthOperatorCabin(ctx) {
  const { L, W, H, woodGeos, winTarget, addLocalBox, hut } = ctx;
  const wallCol = hut.wallColor ? ctx.wallCol : NORTH_OP_COL;
  const doorCol = hut.doorColor ? ctx.doorCol : NORTH_OP_DOOR_COL;

  const baseH = H * 0.48;
  const upperH = H * 0.52;
  const baseL = L * 0.74;
  const baseW = W * 0.74;

  addFoundation(ctx, { halfL: baseL * 0.51, halfW: baseW * 0.51 });
  // Lower narrow booth
  addLocalBox(woodGeos, 0, baseH * 0.5 + 0.03, 0, baseL, baseH, baseW, 0, 0, 0, wallCol);
  // Overhanging upper operator box
  addLocalBox(woodGeos, 0, baseH + upperH * 0.5 + 0.03, 0, L * 0.96, upperH, W * 0.96, 0, 0, 0, wallCol);

  addConstantGableRoof(ctx, {
    eaveBaseY: baseH + upperH + 0.03,
    pitchRad: 0.62,
    overhangAlong: 0.08,
    overhangEave: 0.07,
    ridgeAlongX: true,
    addChimney: false,
  });

  // Lower door on doorSide
  const dSide = resolveDoorSide(hut, '+z');
  if (dSide !== 'none') {
    const isX = dSide === '+x' || dSide === '-x';
    const sign = dSide === '+x' || dSide === '+z' ? 1 : -1;
    const dH = clamp(baseH * 0.76, 0.17, 0.28);
    const dW = clamp(dH * 0.56, 0.10, 0.16);
    const along = (hut.doorOffset || 0) * ((isX ? baseW : baseL) * 0.3);
    if (isX) {
      addLocalBox(woodGeos, sign * (baseL * 0.5 + 0.008), dH * 0.5 + 0.03, along, 0.022, dH, dW, 0, 0, 0, doorCol);
    } else {
      addLocalBox(woodGeos, along, dH * 0.5 + 0.03, sign * (baseW * 0.5 + 0.008), dW, dH, 0.022, 0, 0, 0, doorCol);
    }
  }

  // Wide observation window on upper overhanging cabin (+z and -z)
  if (!hut.noWindows) {
    const obsY = baseH + upperH * 0.54 + 0.03;
    const obsW = Math.min(L * 0.58, 0.42);
    const obsH = clamp(upperH * 0.52, 0.11, 0.18);
    addLocalBox(winTarget, 0, obsY, W * 0.48 + 0.008, obsW, obsH, 0.02);
    addLocalBox(winTarget, 0, obsY, -W * 0.48 - 0.008, obsW * 0.7, obsH * 0.85, 0.02);
  }
}

/**
 * Dark-green flat-roof metal medical container with white square emblem & red cross.
 */
export function buildMedicalContainer(ctx) {
  const { L, W, H, woodGeos, snowRoofGeos, addLocalBox, hut } = ctx;
  const bodyCol = hut.wallColor ? ctx.wallCol : MED_GREEN_COL;
  const doorCol = hut.doorColor ? ctx.doorCol : MED_DOOR_COL;

  addFoundation(ctx, { halfL: L * 0.49, halfW: W * 0.49 });
  addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, bodyCol);
  // Thin metal roof cap + flat snow blanket
  addLocalBox(woodGeos, 0, H + 0.04, 0, L * 0.98, 0.025, W * 0.98, 0, 0, 0, ctx.roofCol);
  addLocalBox(snowRoofGeos, 0, H + 0.068, 0, L * 1.0, 0.04, W * 1.0, 0, 0, 0);

  // Vertex-colored white backing square + red cross on +Z and -Z faces (3 boxes each = 36 tris/side)
  const emblemS = clamp(Math.min(H * 0.56, L * 0.34), 0.13, 0.22);
  const emblemY = H * 0.54 + 0.03;
  const barLen = emblemS * 0.70;
  const barThk = emblemS * 0.22;
  for (const sz of [1, -1]) {
    const ez = sz * (W * 0.48 + 0.008);
    addLocalBox(woodGeos, 0, emblemY, ez, emblemS, emblemS, 0.012, 0, 0, 0, MED_WHITE_COL);
    addLocalBox(woodGeos, 0, emblemY, ez + sz * 0.005, barThk, barLen, 0.012, 0, 0, 0, MED_RED_COL);
    addLocalBox(woodGeos, 0, emblemY, ez + sz * 0.005, barLen, barThk, 0.012, 0, 0, 0, MED_RED_COL);
  }

  // Steel door (defaults to -x end facing the North operator cabin)
  const dSide = resolveDoorSide(hut, '-x');
  if (dSide !== 'none') {
    const isX = dSide === '+x' || dSide === '-x';
    const sign = dSide === '+x' || dSide === '+z' ? 1 : -1;
    const dH = clamp(H * 0.74, 0.18, 0.28);
    const dW = clamp(dH * 0.56, 0.10, 0.15);
    const along = isX
      ? clamp((hut.doorOffset || 0) * W * 0.25, -W * 0.22, W * 0.22)
      : clamp((hut.doorOffset || 0) * L * 0.32, -L * 0.32, L * 0.32);
    if (isX) {
      addLocalBox(woodGeos, sign * (L * 0.48 + 0.009), dH * 0.5 + 0.03, along, 0.022, dH, dW, 0, 0, 0, doorCol);
    } else {
      addLocalBox(woodGeos, along, dH * 0.5 + 0.03, sign * (W * 0.48 + 0.009), dW, dH, 0.022, 0, 0, 0, doorCol);
    }
  }
}
