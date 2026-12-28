import * as THREE from 'three';

const UNIT_PER_M = 0.1;
const MICRO_ANG1 = 42.0 * 1.7;
const MICRO_ANG2 = 42.0 * 2.9 + 1.1;
const COS_A1 = Math.cos(MICRO_ANG1);
const SIN_A1 = Math.sin(MICRO_ANG1);
const COS_A2 = Math.cos(MICRO_ANG2);
const SIN_A2 = Math.sin(MICRO_ANG2);

function catmull1D(p0, p1, p2, p3, t) {
  const t2 = t * t;
  const t3 = t2 * t;
  return (
    0.5 *
    (2 * p1 +
      (-p0 + p2) * t +
      (2 * p0 - 5 * p1 + 4 * p2 - p3) * t2 +
      (-p0 + 3 * p1 - 3 * p2 + p3) * t3)
  );
}

/**
 * Spatial-grid index over all OSM stream segments for fast O(1) carve & clearance evaluation.
 * Uses the exact max-envelope Mexican-hat basis shared with springs_pipeline.py so merges
 * never double-dig pits and interior headwaters grow smoothly from 0 depth & width.
 */
export function createStreamField(streamsData, widthU, heightU) {
  const carve = streamsData?.carve || {
    depth_m: 2.88,
    a_m: 3.16,
    b_m: 0.28,
    lam_m: 4.6,
    w0_m: 2.5,
    outer_r_m: 18.0,
    max_width_u: 0.196,
    margin_m: 20.5,
  };

  const rawSegs = [];
  for (const st of streamsData?.streams || []) {
    const pts = st.pts || [];
    for (let k = 0; k < pts.length - 1; k++) {
      const [x0, z0, p0] = pts[k];
      const [x1, z1, p1] = pts[k + 1];
      if (Math.max(p0, p1) <= 0.01) continue;
      const dx = x1 - x0;
      const dz = z1 - z0;
      const ab2 = Math.max(dx * dx + dz * dz, 1e-8);
      rawSegs.push([x0, z0, x1, z1, dx, dz, 1.0 / ab2, p0, p1]);
    }
  }

  const nSeg = rawSegs.length;
  const ax = new Float32Array(nSeg);
  const az = new Float32Array(nSeg);
  const abx = new Float32Array(nSeg);
  const abz = new Float32Array(nSeg);
  const invAb2 = new Float32Array(nSeg);
  const p0Arr = new Float32Array(nSeg);
  const p1Arr = new Float32Array(nSeg);
  for (let i = 0; i < nSeg; i++) {
    const s = rawSegs[i];
    ax[i] = s[0];
    az[i] = s[1];
    abx[i] = s[4];
    abz[i] = s[5];
    invAb2[i] = s[6];
    p0Arr[i] = s[7];
    p1Arr[i] = s[8];
  }

  const halfW = widthU * 0.5;
  const halfH = heightU * 0.5;
  const cellU = 3.0;
  const gCols = Math.ceil(widthU / cellU) + 1;
  const gRows = Math.ceil(heightU / cellU) + 1;
  const cellHead = new Int32Array(gCols * gRows).fill(-1);
  const padU = Math.max(carve.outer_r_m, carve.margin_m) * UNIT_PER_M + 0.55;

  const tmpNodeSeg = [];
  const tmpNodeNext = [];
  for (let i = 0; i < nSeg; i++) {
    const s = rawSegs[i];
    const minX = Math.min(s[0], s[2]) - padU;
    const maxX = Math.max(s[0], s[2]) + padU;
    const minZ = Math.min(s[1], s[3]) - padU;
    const maxZ = Math.max(s[1], s[3]) + padU;
    const c0 = Math.max(0, Math.floor((minX + halfW) / cellU));
    const c1 = Math.min(gCols - 1, Math.floor((maxX + halfW) / cellU));
    const r0 = Math.max(0, Math.floor((minZ + halfH) / cellU));
    const r1 = Math.min(gRows - 1, Math.floor((maxZ + halfH) / cellU));
    for (let gr = r0; gr <= r1; gr++) {
      for (let gc = c0; gc <= c1; gc++) {
        const gIdx = gr * gCols + gc;
        const nIdx = tmpNodeSeg.length;
        tmpNodeSeg.push(i);
        tmpNodeNext.push(cellHead[gIdx]);
        cellHead[gIdx] = nIdx;
      }
    }
  }
  const nodeSeg = new Int32Array(tmpNodeSeg);
  const nodeNext = new Int32Array(tmpNodeNext);

  const aM = carve.a_m;
  const bM = carve.b_m;
  const invLam = 1.0 / carve.lam_m;
  const w0M = carve.w0_m;
  const outerRM = carve.outer_r_m;
  const invOuterR = 1.0 / outerRM;
  const maxHalfWidthU = (carve.max_width_u || 0.196) * 0.5;

  function evalCell(xU, zU, includeMicro = true) {
    const gc = Math.max(0, Math.min(gCols - 1, Math.floor((xU + halfW) / cellU)));
    const gr = Math.max(0, Math.min(gRows - 1, Math.floor((zU + halfH) / cellU)));
    let ptr = cellHead[gr * gCols + gc];
    let fMax = 0;
    let uMax = 0;
    let minDistM = outerRM + 10;

    while (ptr !== -1) {
      const si = nodeSeg[ptr];
      const dx = xU - ax[si];
      const dz = zU - az[si];
      const sx = abx[si];
      const sz = abz[si];
      let t = (dx * sx + dz * sz) * invAb2[si];
      if (t < 0) t = 0;
      else if (t > 1) t = 1;
      const rx = dx - t * sx;
      const rz = dz - t * sz;
      const dM = Math.sqrt(rx * rx + rz * rz) * 10.0;
      if (dM < minDistM) minDistM = dM;
      if (dM < outerRM) {
        const p = p0Arr[si] + t * (p1Arr[si] - p0Arr[si]);
        const u = dM * invOuterR;
        const win = (1 - u * u) * (1 - u * u);
        const gIn = Math.exp(-(Math.sqrt(dM * dM + w0M * w0M) - w0M) * invLam) * win;
        const fv = gIn * p;
        const uv = win * p;
        if (fv > fMax) fMax = fv;
        if (uv > uMax) uMax = uv;
      }
      ptr = nodeNext[ptr];
    }

    if (fMax === 0 && uMax === 0) return 0;

    let dzM = -aM * fMax + bM * uMax;
    if (includeMicro && minDistM > 1.5 && minDistM < 15.5) {
      const rFrac = minDistM * invOuterR;
      const denom = Math.max(1e-4, 1 - rFrac * rFrac);
      const envP = Math.min(1.0, uMax / denom);
      const tIn = Math.max(0, Math.min(1, (minDistM - 1.5) / 2.0));
      const tOut = Math.max(0, Math.min(1, (15.5 - minDistM) / 3.5));
      const bankEnv = tIn * tOut;
      const envSmooth = bankEnv * bankEnv * (3 - 2 * bankEnv) * envP;
      if (envSmooth > 1e-4) {
        const wxM = xU * 10.0;
        const wyM = -zU * 10.0;
        const u1 = (wxM * COS_A1 + wyM * SIN_A1) / 3.2;
        const v1 = (-wxM * SIN_A1 + wyM * COS_A1) / 3.2;
        const u2 = (wxM * COS_A2 + wyM * SIN_A2) / (3.2 * 0.53);
        const v2 = (-wxM * SIN_A2 + wyM * COS_A2) / (3.2 * 0.53);
        const noise = 0.65 * Math.sin(u1) * Math.cos(v1 + 0.7) + 0.35 * Math.sin(u2 + 1.3) * Math.cos(v2 - 0.5);
        dzM += 0.1 * envSmooth * noise;
      }
    }
    return dzM * UNIT_PER_M;
  }

  function minDistUAt(xU, zU) {
    const gc = Math.max(0, Math.min(gCols - 1, Math.floor((xU + halfW) / cellU)));
    const gr = Math.max(0, Math.min(gRows - 1, Math.floor((zU + halfH) / cellU)));
    let ptr = cellHead[gr * gCols + gc];
    let minD2 = 1e9;
    while (ptr !== -1) {
      const si = nodeSeg[ptr];
      const dx = xU - ax[si];
      const dz = zU - az[si];
      const sx = abx[si];
      const sz = abz[si];
      let t = (dx * sx + dz * sz) * invAb2[si];
      if (t < 0) t = 0;
      else if (t > 1) t = 1;
      const rx = dx - t * sx;
      const rz = dz - t * sz;
      const d2 = rx * rx + rz * rz;
      if (d2 < minD2) minD2 = d2;
      ptr = nodeNext[ptr];
    }
    return Math.sqrt(minD2);
  }

  function isNearStreamXZ(xU, zU, extraPadU = 0.18) {
    const gc = Math.max(0, Math.min(gCols - 1, Math.floor((xU + halfW) / cellU)));
    const gr = Math.max(0, Math.min(gRows - 1, Math.floor((zU + halfH) / cellU)));
    let ptr = cellHead[gr * gCols + gc];
    while (ptr !== -1) {
      const si = nodeSeg[ptr];
      const dx = xU - ax[si];
      const dz = zU - az[si];
      const sx = abx[si];
      const sz = abz[si];
      let t = (dx * sx + dz * sz) * invAb2[si];
      if (t < 0) t = 0;
      else if (t > 1) t = 1;
      const p = p0Arr[si] + t * (p1Arr[si] - p0Arr[si]);
      if (p > 0.04) {
        const clearR = maxHalfWidthU * p + extraPadU;
        const rx = dx - t * sx;
        const rz = dz - t * sz;
        if (rx * rx + rz * rz < clearR * clearR) return true;
      }
      ptr = nodeNext[ptr];
    }
    return false;
  }

  return {
    carve,
    evalDzU: evalCell,
    minDistUAt,
    isNearStreamXZ,
  };
}

/**
 * Computes swapped high-LOD stream-corridor cells and pre-evaluates the sparse
 * vSub=2 height lookup table (3.0 m/vtx desktop, 6.0 m/vtx mobile) shared by
 * chunked terrain LOD0 geometry and exact physics/skier/water height sampling.
 */
export function prepareSpringCarveData({
  streamsData,
  streamField,
  terrainHiY,
  rows,
  cols,
  mRows,
  mCols,
  meshStep,
  widthU,
  heightU,
  isMobile,
}) {
  // vSub=2 yields 3.0 m/vtx desktop (6m/2) and 6.0 m/vtx mobile (12m/2) for 2x shallower 1.44m carve
  const vSub = 2;
  const cellSpanX = widthU / (mCols - 1);
  const cellSpanZ = heightU / (mRows - 1);
  const marginU = (streamsData?.carve?.margin_m || 20.5) * UNIT_PER_M;
  const swapRadiusU = marginU + Math.hypot(cellSpanX, cellSpanZ) * 0.55;
  const nCellRows = mRows - 1;
  const nCellCols = mCols - 1;

  const swappedCells = new Uint8Array(nCellRows * nCellCols);
  for (let mr = 0; mr < nCellRows; mr++) {
    const zcU = ((mr + 0.5) / nCellRows - 0.5) * heightU;
    for (let mc = 0; mc < nCellCols; mc++) {
      const xcU = ((mc + 0.5) / nCellCols - 0.5) * widthU;
      if (streamField.minDistUAt(xcU, zcU) <= swapRadiusU) {
        swappedCells[mr * nCellCols + mc] = 1;
      }
    }
  }

  for (let pass = 0; pass < 2; pass++) {
    for (let mr = 1; mr < nCellRows - 1; mr++) {
      for (let mc = 1; mc < nCellCols - 1; mc++) {
        const idx = mr * nCellCols + mc;
        if (swappedCells[idx]) continue;
        const neigh =
          swappedCells[idx - 1] +
          swappedCells[idx + 1] +
          swappedCells[idx - nCellCols] +
          swappedCells[idx + nCellCols];
        if (neigh >= 3) swappedCells[idx] = 1;
      }
    }
  }

  let swappedCount = 0;
  for (let i = 0; i < swappedCells.length; i++) {
    if (swappedCells[i]) swappedCount++;
  }

  const isSwappedCell = (mr, mc) => {
    if (mr < 0 || mr >= nCellRows || mc < 0 || mc >= nCellCols) return false;
    return swappedCells[mr * nCellCols + mc] === 1;
  };

  const getCoarseY = (mr, mc) => {
    const sr = Math.min(rows - 1, Math.max(0, mr) * meshStep);
    const sc = Math.min(cols - 1, Math.max(0, mc) * meshStep);
    return terrainHiY[sr * cols + sc];
  };

  if (swappedCount === 0) {
    return {
      vSub,
      swappedCount: 0,
      swappedCells,
      isSwappedCell: () => false,
      getCoarseY,
      boundaryBlendAt: () => 0,
      evalContinuousY: (xU, zU) => getCoarseY(Math.round((zU / heightU + 0.5) * nCellRows), Math.round((xU / widthU + 0.5) * nCellCols)),
      sampleValleyY: () => null,
      resM: Number(((cellSpanX * 10) / vSub).toFixed(2)),
    };
  }

  const sampleCoarsePlanarAt = (uM, vM) => {
    const mc0 = Math.max(0, Math.min(nCellCols - 1, Math.floor(uM)));
    const mr0 = Math.max(0, Math.min(nCellRows - 1, Math.floor(vM)));
    const dc = uM - mc0;
    const dr = vM - mr0;
    const ya = getCoarseY(mr0, mc0);
    const yb = getCoarseY(mr0 + 1, mc0);
    const yc = getCoarseY(mr0 + 1, mc0 + 1);
    const yd = getCoarseY(mr0, mc0 + 1);
    if (dc + dr <= 1.0) return ya + dc * (yd - ya) + dr * (yb - ya);
    return yc + (1.0 - dc) * (yb - yc) + (1.0 - dr) * (yd - yc);
  };

  const sampleBicubicPreAt = (uHi, vHi) => {
    const c1 = Math.max(0, Math.min(cols - 2, Math.floor(uHi)));
    const r1 = Math.max(0, Math.min(rows - 2, Math.floor(vHi)));
    const tx = uHi - c1;
    const ty = vHi - r1;
    const c0 = Math.max(0, c1 - 1);
    const c2 = Math.min(cols - 1, c1 + 1);
    const c3 = Math.min(cols - 1, c1 + 2);
    const r0 = Math.max(0, r1 - 1);
    const r2 = Math.min(rows - 1, r1 + 1);
    const r3 = Math.min(rows - 1, r1 + 2);

    const row0 = catmull1D(terrainHiY[r0 * cols + c0], terrainHiY[r0 * cols + c1], terrainHiY[r0 * cols + c2], terrainHiY[r0 * cols + c3], tx);
    const row1 = catmull1D(terrainHiY[r1 * cols + c0], terrainHiY[r1 * cols + c1], terrainHiY[r1 * cols + c2], terrainHiY[r1 * cols + c3], tx);
    const row2 = catmull1D(terrainHiY[r2 * cols + c0], terrainHiY[r2 * cols + c1], terrainHiY[r2 * cols + c2], terrainHiY[r2 * cols + c3], tx);
    const row3 = catmull1D(terrainHiY[r3 * cols + c0], terrainHiY[r3 * cols + c1], terrainHiY[r3 * cols + c2], terrainHiY[r3 * cols + c3], tx);
    return catmull1D(row0, row1, row2, row3, ty);
  };

  const blendWidthU = isMobile ? 0.72 : 0.45;
  const invBlendW = 1.0 / blendWidthU;

  const boundaryBlendAt = (uM, vM) => {
    const mcC = Math.max(0, Math.min(nCellCols - 1, Math.floor(uM)));
    const mrC = Math.max(0, Math.min(nCellRows - 1, Math.floor(vM)));
    let minD2 = blendWidthU * blendWidthU;
    for (let dr = -1; dr <= 1; dr++) {
      const rr = mrC + dr;
      for (let dc = -1; dc <= 1; dc++) {
        const cc = mcC + dc;
        if (isSwappedCell(rr, cc)) continue;
        const dxC = uM < cc ? cc - uM : uM > cc + 1 ? uM - (cc + 1) : 0;
        const dzC = vM < rr ? rr - vM : vM > rr + 1 ? vM - (rr + 1) : 0;
        const d2 = (dxC * cellSpanX) * (dxC * cellSpanX) + (dzC * cellSpanZ) * (dzC * cellSpanZ);
        if (d2 < minD2) minD2 = d2;
      }
    }
    const dU = Math.sqrt(minD2);
    const t = Math.min(1.0, dU * invBlendW);
    return t * t * (3.0 - 2.0 * t);
  };

  const evalContinuousY = (xU, zU) => {
    const uM = Math.max(0, Math.min(nCellCols, (xU / widthU + 0.5) * nCellCols));
    const vM = Math.max(0, Math.min(nCellRows, (zU / heightU + 0.5) * nCellRows));
    const uHi = (xU / widthU + 0.5) * (cols - 1);
    const vHi = (zU / heightU + 0.5) * (rows - 1);
    const coarseY = sampleCoarsePlanarAt(uM, vM);
    const w = boundaryBlendAt(uM, vM);
    if (w <= 0.0001) return coarseY;
    const finePreY = sampleBicubicPreAt(uHi, vHi);
    const dzU = streamField.evalDzU(xU, zU, true);
    return coarseY + w * (finePreY - coarseY + dzU);
  };

  // Sparse vSub x vSub physics height lookup table across swapped stream cells
  const stride = vSub + 1;
  const cellVertCount = stride * stride;
  const cellOffset = new Int32Array(nCellRows * nCellCols).fill(-1);
  const cellGridY = new Float32Array(swappedCount * cellVertCount);

  let nextSlot = 0;
  for (let mr = 0; mr < nCellRows; mr++) {
    for (let mc = 0; mc < nCellCols; mc++) {
      const cIdx = mr * nCellCols + mc;
      if (!swappedCells[cIdx]) continue;
      cellOffset[cIdx] = nextSlot;
      const baseOff = nextSlot * cellVertCount;
      for (let sr = 0; sr <= vSub; sr++) {
        const mrF = mr + sr / vSub;
        const zU = (mrF / nCellRows - 0.5) * heightU;
        for (let sc = 0; sc <= vSub; sc++) {
          const mcF = mc + sc / vSub;
          const xU = (mcF / nCellCols - 0.5) * widthU;
          let y;
          if (sr === 0 && sc === 0) {
            const allFour =
              isSwappedCell(mr - 1, mc - 1) &&
              isSwappedCell(mr - 1, mc) &&
              isSwappedCell(mr, mc - 1) &&
              isSwappedCell(mr, mc);
            y = allFour ? evalContinuousY(xU, zU) : getCoarseY(mr, mc);
          } else if (sr === 0 && isSwappedCell(mr - 1, mc) !== isSwappedCell(mr, mc)) {
            const fracC = sc / vSub;
            y = getCoarseY(mr, mc) * (1 - fracC) + getCoarseY(mr, mc + 1) * fracC;
          } else if (sc === 0 && isSwappedCell(mr, mc - 1) !== isSwappedCell(mr, mc)) {
            const fracR = sr / vSub;
            y = getCoarseY(mr, mc) * (1 - fracR) + getCoarseY(mr + 1, mc) * fracR;
          } else if (sr === vSub && isSwappedCell(mr, mc) !== isSwappedCell(mr + 1, mc)) {
            const fracC = sc / vSub;
            y = getCoarseY(mr + 1, mc) * (1 - fracC) + getCoarseY(mr + 1, mc + 1) * fracC;
          } else if (sc === vSub && isSwappedCell(mr, mc) !== isSwappedCell(mr, mc + 1)) {
            const fracR = sr / vSub;
            y = getCoarseY(mr, mc + 1) * (1 - fracR) + getCoarseY(mr + 1, mc + 1) * fracR;
          } else {
            y = evalContinuousY(xU, zU);
          }
          cellGridY[baseOff + sr * stride + sc] = y;
        }
      }
      nextSlot++;
    }
  }

  function sampleValleyY(mr0, mc0, uM, vM) {
    const slot = cellOffset[mr0 * nCellCols + mc0];
    if (slot < 0) return null;
    const fu = Math.max(0, Math.min(vSub - 0.0001, (uM - mc0) * vSub));
    const fv = Math.max(0, Math.min(vSub - 0.0001, (vM - mr0) * vSub));
    const sc0 = Math.min(vSub - 1, Math.floor(fu));
    const sr0 = Math.min(vSub - 1, Math.floor(fv));
    const dc = fu - sc0;
    const dr = fv - sr0;
    const baseOff = slot * cellVertCount;
    const ya = cellGridY[baseOff + sr0 * stride + sc0];
    const yb = cellGridY[baseOff + (sr0 + 1) * stride + sc0];
    const yc = cellGridY[baseOff + (sr0 + 1) * stride + sc0 + 1];
    const yd = cellGridY[baseOff + sr0 * stride + sc0 + 1];
    if (dc + dr <= 1.0) return ya + dc * (yd - ya) + dr * (yb - ya);
    return yc + (1.0 - dc) * (yb - yc) + (1.0 - dr) * (yd - yc);
  }

  return {
    vSub,
    swappedCount,
    swappedCells,
    isSwappedCell,
    getCoarseY,
    boundaryBlendAt,
    evalContinuousY,
    sampleValleyY,
    resM: Number(((cellSpanX * 10) / vSub).toFixed(2)),
  };
}

const STREAM_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aUv;
  varying vec2 vUv;
  varying float vViewDist;
  varying vec3 vWorldPos;

  void main() {
    vUv = aUv;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vec4 mvPos = viewMatrix * worldPos;
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const STREAM_FLAT_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uWinterColor;
  uniform vec3 uSummerColor;
  uniform float uSnowMix;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUv;
  varying float vViewDist;
  varying vec3 vWorldPos;

  vec2 streamHash2(vec2 p) {
    vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
    p3 += dot(p3, p3.yzx + 33.33);
    return fract((p3.xx + p3.yz) * p3.zy);
  }

  float streamPerlin(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    float a = streamHash2(i).x;
    float b = streamHash2(i + vec2(1.0, 0.0)).x;
    float c = streamHash2(i + vec2(0.0, 1.0)).x;
    float d = streamHash2(i + vec2(1.0, 1.0)).x;
    return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
  }

  void main() {
    float edge = smoothstep(0.0, 0.24, vUv.x) * smoothstep(1.0, 0.76, vUv.x);
    if (edge < 0.02) discard;

    vec3 waterCol = mix(uSummerColor, uWinterColor, clamp(uSnowMix, 0.0, 1.0));

    // Close-up Carpathian spring cobbles (grey dots) & occasional small submerged twigs
    float sDetail = smoothstep(140.0, 14.0, vViewDist);
    if (sDetail > 0.01) {
      float cobbleCluster = smoothstep(0.32, 0.76, streamPerlin(vWorldPos.xz * 3.2));

      vec2 stCell1 = vWorldPos.xz * 22.0;
      vec2 ip1 = floor(stCell1);
      vec2 fp1 = fract(stCell1);
      vec2 rnd1 = streamHash2(ip1);
      float d1 = length(fp1 - (0.24 + 0.52 * rnd1));
      float keep1 = step(0.55 - 0.22 * cobbleCluster, rnd1.x);
      float stone1 = smoothstep(0.23, 0.11, d1) * keep1;

      vec2 stCell2 = vWorldPos.xz * 46.0 + vec2(7.3, 4.1);
      vec2 ip2 = floor(stCell2);
      vec2 fp2 = fract(stCell2);
      vec2 rnd2 = streamHash2(ip2);
      float d2 = length(fp2 - (0.24 + 0.52 * rnd2));
      float keep2 = step(0.59 - 0.22 * cobbleCluster, rnd2.y);
      float stone2 = smoothstep(0.21, 0.10, d2) * keep2;

      float stoneAmt = clamp(stone1 + stone2 * 0.75, 0.0, 1.0) * sDetail;
      float stoneTone = fract(rnd1.y * 5.7 + rnd2.x * 3.1);
      vec3 stoneCol = mix(vec3(0.26, 0.29, 0.33), vec3(0.46, 0.49, 0.53), stoneTone);

      vec2 brCell = vWorldPos.xz * 14.0 + vec2(13.7, 21.9);
      vec2 bIp = floor(brCell);
      vec2 bFp = fract(brCell) - 0.5;
      vec2 bRnd = streamHash2(bIp);
      float ang = bRnd.x * 3.14159265;
      vec2 dir = vec2(cos(ang), sin(ang));
      vec2 bLocal = vec2(dot(bFp, dir), dot(bFp, vec2(-dir.y, dir.x)));
      float hasBranch = step(0.94, bRnd.y);
      float branchMask = hasBranch * smoothstep(0.055, 0.025, abs(bLocal.y)) * smoothstep(0.38, 0.22, abs(bLocal.x)) * sDetail;

      waterCol = mix(waterCol, stoneCol, stoneAmt * 0.78);
      waterCol = mix(waterCol, vec3(0.22, 0.20, 0.17), branchMask * 0.75);
    }

    waterCol *= uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(waterCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, edge * 0.92);
  }
`;

function simplifyStreamPolyline(rawPts) {
  if (!rawPts || rawPts.length <= 2) return rawPts || [];
  const kept = [rawPts[0]];
  let last = rawPts[0];
  for (let i = 1; i < rawPts.length - 1; i++) {
    const p = rawPts[i];
    const nxt = rawPts[i + 1];
    const dx = nxt[0] - last[0];
    const dz = nxt[1] - last[1];
    const segLen = Math.hypot(dx, dz);
    if (segLen <= 2.2) {
      const t = segLen > 1e-6 ? Math.max(0, Math.min(1, ((p[0] - last[0]) * dx + (p[1] - last[1]) * dz) / (segLen * segLen))) : 0;
      const px = last[0] + dx * t;
      const pz = last[1] + dz * t;
      const perpU = Math.hypot(p[0] - px, p[1] - pz);
      const pInterp = last[2] + (nxt[2] - last[2]) * t;
      if (perpU < 0.05 && Math.abs(p[2] - pInterp) < 0.05) {
        continue;
      }
    }
    kept.push(p);
    last = p;
  }
  kept.push(rawPts[rawPts.length - 1]);
  return kept;
}

/**
 * Batch all OSM streams into a single draw-call flat seasonal water ribbon mesh
 * (calibrated winter ice-blue / summer creek-blue + wet Carpathian stones & sparse twigs).
 */
export function buildStreamsWaterMesh(streamsData, sampleTerrainY, { snowMixUniform = null } = {}) {
  const streams = (streamsData?.streams || []).map((st) => ({
    ...st,
    pts: simplifyStreamPolyline(st.pts),
  }));
  const maxHalfW = (streamsData?.carve?.max_width_u || 0.196) * 0.5;

  let totalVerts = 0;
  let totalIdx = 0;
  for (const st of streams) {
    const n = st.pts.length;
    if (n >= 2) {
      totalVerts += n * 2;
      totalIdx += (n - 1) * 6;
    }
  }
  if (totalVerts === 0 || totalIdx === 0) {
    return { mesh: null, mat: null, update: () => {}, setLighting: () => {} };
  }

  const positions = new Float32Array(totalVerts * 3);
  const uvs = new Float32Array(totalVerts * 2);
  const indices = totalVerts <= 65535 ? new Uint16Array(totalIdx) : new Uint32Array(totalIdx);

  let vCursor = 0;
  let iCursor = 0;
  for (const st of streams) {
    const pts = st.pts;
    const n = pts.length;
    if (n < 2) continue;
    let cumD = 0;
    const baseV = vCursor;

    for (let i = 0; i < n; i++) {
      const p = pts[i];
      const pPrev = pts[Math.max(0, i - 1)];
      const pNext = pts[Math.min(n - 1, i + 1)];
      if (i > 0) cumD += Math.hypot(p[0] - pPrev[0], p[1] - pPrev[1]);

      const dx = pNext[0] - pPrev[0];
      const dz = pNext[1] - pPrev[1];
      const hLen = Math.hypot(dx, dz) || 1;
      const rx = -dz / hLen;
      const rz = dx / hLen;
      const hw = maxHalfW * Math.max(0, Math.min(1, p[2]));

      const lx = p[0] - rx * hw;
      const lz = p[1] - rz * hw;
      const rxp = p[0] + rx * hw;
      const rzp = p[1] + rz * hw;

      const yC = sampleTerrainY(p[0], p[1]);
      let baseY = yC + 0.036;
      if (hw > 0.005) {
        const yL = sampleTerrainY(p[0] - rx * hw * 0.45, p[1] - rz * hw * 0.45);
        const yR = sampleTerrainY(p[0] + rx * hw * 0.45, p[1] + rz * hw * 0.45);
        baseY = Math.max(baseY, Math.max(yL, yR) + 0.012);
      }

      const v0 = baseV + i * 2;
      positions[v0 * 3] = lx;
      positions[v0 * 3 + 1] = baseY;
      positions[v0 * 3 + 2] = lz;
      positions[(v0 + 1) * 3] = rxp;
      positions[(v0 + 1) * 3 + 1] = baseY;
      positions[(v0 + 1) * 3 + 2] = rzp;

      uvs[v0 * 2] = 0;
      uvs[v0 * 2 + 1] = cumD;
      uvs[(v0 + 1) * 2] = 1;
      uvs[(v0 + 1) * 2 + 1] = cumD;

      if (i < n - 1) {
        indices[iCursor++] = v0;
        indices[iCursor++] = v0 + 1;
        indices[iCursor++] = v0 + 3;
        indices[iCursor++] = v0;
        indices[iCursor++] = v0 + 3;
        indices[iCursor++] = v0 + 2;
      }
    }
    vCursor += n * 2;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aUv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeBoundingSphere();

  const mat = new THREE.ShaderMaterial({
    vertexShader: STREAM_VERTEX_SHADER,
    fragmentShader: STREAM_FLAT_FRAGMENT_SHADER,
    uniforms: {
      // Linear-space values calibrated for ShaderMaterial direct output (~10% lighter winter + rich summer blue)
      uWinterColor: { value: new THREE.Color().setRGB(0.18, 0.32, 0.51, THREE.LinearSRGBColorSpace) },
      uSummerColor: { value: new THREE.Color().setRGB(0.12, 0.25, 0.44, THREE.LinearSRGBColorSpace) },
      uSnowMix: snowMixUniform || { value: 1.0 },
      uFogColor: { value: new THREE.Color('#dfe8f4') },
      uFogDensity: { value: 0.0014 },
      uTint: { value: new THREE.Color('#ffffff') },
    },
    transparent: true,
    depthWrite: false,
    polygonOffset: true,
    polygonOffsetFactor: -1,
    polygonOffsetUnits: -2,
    side: THREE.DoubleSide,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'UnifiedSpringsWater';
  mesh.renderOrder = -1;

  return {
    mesh,
    mat,
    update: () => {},
    setLighting(fogColor, tintColor) {
      if (fogColor) mat.uniforms.uFogColor.value.copy(fogColor);
      if (tintColor) mat.uniforms.uTint.value.copy(tintColor);
    },
    setFogDensity(density) {
      if (Number.isFinite(density)) mat.uniforms.uFogDensity.value = density * 1.25;
    },
  };
}
