import * as THREE from 'three';

export const MAP_AZIMUTH_RAD = THREE.MathUtils.degToRad(130);
export const MAP_POLAR_RAD = THREE.MathUtils.degToRad(2);

const CATEGORY_COLORS = {
  lift: '#9f1239',
  babyLift: '#2ecbff',
  beginner: '#2580f0',
  intermediate: '#e53935',
  pro: '#161b24',
  freeride: '#f59e0b',
};

const VERTEX_SHADER = /* glsl */ `
  attribute vec3 aSide;
  uniform float uWidthScale;
  void main() {
    vec3 displaced = position + aSide * uWidthScale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uFade;
  void main() {
    gl_FragColor = vec4(uColor, uOpacity * uFade);
  }
`;

const TRAIL_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aSide;
  attribute vec2 aEdge;
  uniform float uWidthScale;
  varying float vAcross;
  varying float vCoreFrac;
  void main() {
    vAcross = aEdge.x;
    vCoreFrac = aEdge.y;
    vec3 displaced = position + aSide * uWidthScale;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(displaced, 1.0);
  }
`;

const TRAIL_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;
  uniform float uFade;
  uniform vec3 uCasingColor;
  uniform float uCasingOpacity;
  varying float vAcross;
  varying float vCoreFrac;
  void main() {
    float d = abs(vAcross);
    float t = smoothstep(vCoreFrac - 0.04, vCoreFrac + 0.04, d);
    vec3 col = mix(uColor, uCasingColor, t);
    float alpha = mix(uOpacity, uCasingOpacity, t);
    gl_FragColor = vec4(col, alpha * uFade);
  }
`;

function createRibbonMaterial(colorHex, opacity, sharedWidthUniform, sharedFadeUniform) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uWidthScale: sharedWidthUniform,
      uFade: sharedFadeUniform,
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
    },
    vertexShader: VERTEX_SHADER,
    fragmentShader: FRAGMENT_SHADER,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    fog: false,
    side: THREE.DoubleSide,
  });
}

function createCasedTrailMaterial(colorHex, opacity, casingHex, casingOpacity, sharedWidthUniform, sharedFadeUniform) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uWidthScale: sharedWidthUniform,
      uFade: sharedFadeUniform,
      uColor: { value: new THREE.Color(colorHex) },
      uOpacity: { value: opacity },
      uCasingColor: { value: new THREE.Color(casingHex) },
      uCasingOpacity: { value: casingOpacity },
    },
    vertexShader: TRAIL_VERTEX_SHADER,
    fragmentShader: TRAIL_FRAGMENT_SHADER,
    transparent: true,
    depthTest: false,
    depthWrite: false,
    fog: false,
    side: THREE.DoubleSide,
  });
}

function buildGeometryFromBuffers(posArr, sideArr, idxArr, edgeArr = null) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
  geo.setAttribute('aSide', new THREE.Float32BufferAttribute(sideArr, 3));
  if (edgeArr) {
    geo.setAttribute('aEdge', new THREE.Float32BufferAttribute(edgeArr, 2));
  }
  geo.setIndex(idxArr);
  geo.computeBoundingSphere();
  return geo;
}

function appendPolylineRibbon(posArr, sideArr, idxArr, pts, halfWidth, edgeArr = null, coreFrac = 1) {
  const n = pts.length;
  if (n < 2) return;
  const baseVert = posArr.length / 3;

  for (let i = 0; i < n; i++) {
    const p = pts[i];
    let dx0 = 0;
    let dz0 = 0;
    let dx1 = 0;
    let dz1 = 0;

    if (i > 0) {
      dx0 = p.x - pts[i - 1].x;
      dz0 = p.z - pts[i - 1].z;
      const l0 = Math.hypot(dx0, dz0) || 1;
      dx0 /= l0;
      dz0 /= l0;
    }
    if (i < n - 1) {
      dx1 = pts[i + 1].x - p.x;
      dz1 = pts[i + 1].z - p.z;
      const l1 = Math.hypot(dx1, dz1) || 1;
      dx1 /= l1;
      dz1 /= l1;
    }

    let nx;
    let nz;
    let miterScale = 1;
    if (i === 0) {
      nx = -dz1;
      nz = dx1;
    } else if (i === n - 1) {
      nx = -dz0;
      nz = dx0;
    } else {
      const n0x = -dz0;
      const n0z = dx0;
      const n1x = -dz1;
      const n1z = dx1;
      let mx = n0x + n1x;
      let mz = n0z + n1z;
      const ml = Math.hypot(mx, mz);
      if (ml < 1e-4) {
        nx = n1x;
        nz = n1z;
      } else {
        mx /= ml;
        mz /= ml;
        const dot = mx * n1x + mz * n1z;
        miterScale = Math.min(2.2, 1 / Math.max(0.45, dot));
        nx = mx;
        nz = mz;
      }
    }

    const hw = halfWidth * miterScale;
    posArr.push(p.x, p.y, p.z, p.x, p.y, p.z);
    sideArr.push(-nx * hw, 0, -nz * hw, nx * hw, 0, nz * hw);
    if (edgeArr) {
      edgeArr.push(-1, coreFrac, 1, coreFrac);
    }
  }

  for (let i = 0; i < n - 1; i++) {
    const v0 = baseVert + i * 2;
    const v1 = v0 + 1;
    const v2 = v0 + 2;
    const v3 = v0 + 3;
    idxArr.push(v0, v1, v2, v1, v3, v2);
  }
}

function appendSegmentQuad(posArr, sideArr, idxArr, ax, ay, az, bx, by, bz, halfWidth) {
  const dx = bx - ax;
  const dz = bz - az;
  const len = Math.hypot(dx, dz);
  if (len < 1e-4) return;
  const nx = (-dz / len) * halfWidth;
  const nz = (dx / len) * halfWidth;
  const v0 = posArr.length / 3;
  posArr.push(ax, ay, az, ax, ay, az, bx, by, bz, bx, by, bz);
  sideArr.push(-nx, 0, -nz, nx, 0, nz, -nx, 0, -nz, nx, 0, nz);
  idxArr.push(v0, v0 + 1, v0 + 2, v0 + 1, v0 + 3, v0 + 2);
}

function appendDisc(posArr, sideArr, idxArr, cx, cy, cz, radius, segs = 14) {
  const centerIdx = posArr.length / 3;
  posArr.push(cx, cy, cz);
  sideArr.push(0, 0, 0);
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    posArr.push(cx, cy, cz);
    sideArr.push(Math.cos(a) * radius, 0, Math.sin(a) * radius);
  }
  for (let i = 0; i < segs; i++) {
    const next = (i + 1) % segs;
    idxArr.push(centerIdx, centerIdx + 1 + i, centerIdx + 1 + next);
  }
}

function densifyPolylineOnTerrain(pts, sampleTerrainY, maxSegLen = 5.0, yOffset = 0.48) {
  if (!sampleTerrainY || pts.length < 2) return pts;
  const out = [{ x: pts[0].x, y: pts[0].y, z: pts[0].z }];
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1];
    const b = pts[i];
    const dist = Math.hypot(b.x - a.x, b.z - a.z);
    if (dist > maxSegLen) {
      const steps = Math.ceil(dist / maxSegLen);
      for (let s = 1; s < steps; s++) {
        const t = s / steps;
        const x = a.x + (b.x - a.x) * t;
        const z = a.z + (b.z - a.z) * t;
        out.push({ x, y: sampleTerrainY(x, z) + yOffset, z });
      }
    }
    out.push({ x: b.x, y: b.y, z: b.z });
  }
  return out;
}

function appendDashedLiftRibbon(
  casingBuf,
  coreBuf,
  pts,
  coreHW,
  casingPad,
  sampleTerrainY,
  dashLen = 4.6,
  gapLen = 3.6
) {
  if (pts.length < 2) return;
  const cum = [0];
  let total = 0;
  for (let i = 1; i < pts.length; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    cum.push(total);
  }
  if (total < 1) return;

  const samplePointAt = (d) => {
    const target = THREE.MathUtils.clamp(d, 0, total);
    let seg = 0;
    while (seg < cum.length - 2 && cum[seg + 1] < target) seg++;
    const span = Math.max(1e-5, cum[seg + 1] - cum[seg]);
    const t = (target - cum[seg]) / span;
    const p0 = pts[seg];
    const p1 = pts[seg + 1];
    const x = p0.x + (p1.x - p0.x) * t;
    const z = p0.z + (p1.z - p0.z) * t;
    const y = (sampleTerrainY ? sampleTerrainY(x, z) : p0.y + (p1.y - p0.y) * t) + 0.5;
    return { x, y, z, seg };
  };

  for (let d0 = 0; d0 < total - 0.5; d0 += dashLen + gapLen) {
    const d1 = Math.min(total, d0 + dashLen);
    if (d1 - d0 < 0.5) break;

    const a = samplePointAt(d0);
    const b = samplePointAt(d1);
    const dashPts = [{ x: a.x, y: a.y, z: a.z }];
    for (let k = a.seg + 1; k <= b.seg; k++) {
      if (cum[k] > d0 + 0.05 && cum[k] < d1 - 0.05) {
        dashPts.push(pts[k]);
      }
    }
    dashPts.push({ x: b.x, y: b.y, z: b.z });

    // Extend white casing slightly along start/end tangents for clean end caps
    const pFirst = dashPts[0];
    const pSecond = dashPts[1];
    const dxS = pFirst.x - pSecond.x;
    const dzS = pFirst.z - pSecond.z;
    const lS = Math.hypot(dxS, dzS) || 1;
    const pLast = dashPts[dashPts.length - 1];
    const pPrev = dashPts[dashPts.length - 2];
    const dxE = pLast.x - pPrev.x;
    const dzE = pLast.z - pPrev.z;
    const lE = Math.hypot(dxE, dzE) || 1;

    const casingPts = dashPts.map((p) => ({ x: p.x, y: p.y - 0.02, z: p.z }));
    casingPts[0] = {
      x: pFirst.x + (dxS / lS) * casingPad,
      y: pFirst.y - 0.02,
      z: pFirst.z + (dzS / lS) * casingPad,
    };
    casingPts[casingPts.length - 1] = {
      x: pLast.x + (dxE / lE) * casingPad,
      y: pLast.y - 0.02,
      z: pLast.z + (dzE / lE) * casingPad,
    };

    appendPolylineRibbon(casingBuf.pos, casingBuf.side, casingBuf.idx, casingPts, coreHW + casingPad);
    appendPolylineRibbon(coreBuf.pos, coreBuf.side, coreBuf.idx, dashPts, coreHW);
  }
}

function buildAnchorCandidates(pts, fractions, sampleTerrainY = null, useTerrainY = true) {
  const n = pts.length;
  if (n === 0) return [];
  if (n === 1) {
    const p = pts[0];
    return [
      {
        pos: new THREE.Vector3(p.x, p.y, p.z),
        a: new THREE.Vector3(p.x - 1, p.y, p.z),
        b: new THREE.Vector3(p.x + 1, p.y, p.z),
        isPoint: true,
      },
    ];
  }
  const cum = [0];
  let total = 0;
  for (let i = 1; i < n; i++) {
    total += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
    cum.push(total);
  }
  const sampleAt = (dist) => {
    const target = THREE.MathUtils.clamp(dist, 0, total);
    let seg = 0;
    while (seg < cum.length - 2 && cum[seg + 1] < target) seg++;
    const span = Math.max(1e-5, cum[seg + 1] - cum[seg]);
    const t = (target - cum[seg]) / span;
    const p0 = pts[seg];
    const p1 = pts[seg + 1];
    const x = p0.x + (p1.x - p0.x) * t;
    const z = p0.z + (p1.z - p0.z) * t;
    const y = useTerrainY && sampleTerrainY ? sampleTerrainY(x, z) + 0.5 : p0.y + (p1.y - p0.y) * t;
    return new THREE.Vector3(x, y, z);
  };
  const tangentStep = Math.min(5.0, Math.max(1.5, total * 0.1));
  return fractions.map((frac) => {
    const d = total * frac;
    const pos = sampleAt(d);
    const a = sampleAt(d - tangentStep);
    const b = sampleAt(d + tangentStep);
    return { pos, a, b, isPoint: false };
  });
}

function drawRoundedRect(ctx, x, y, w, h, r) {
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.beginPath();
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/**
 * Builds the Map Mode 3D terrain-hugging route/lift ribbons, rotated bounds,
 * and HiDPI 2D canvas overlay for line-embedded Ukrainian trail & lift labels.
 */
export function buildMapOverlay({ mapRoutesData, sampleTerrainY, horizonMesh = null, isMobile = false }) {
  const group = new THREE.Group();
  group.name = 'MapModeOverlay';
  group.visible = false;

  const features = mapRoutesData?.features || [];
  const sharedWidthUniform = { value: 1.0 };
  const sharedFadeUniform = { value: 1.0 };

  const raycaster = horizonMesh ? new THREE.Raycaster() : null;
  const rayOrigin = new THREE.Vector3();
  const rayDown = new THREE.Vector3(0, -1, 0);

  const resolveHeight = (x, yHint, z) => {
    if (yHint !== null && yHint !== undefined) {
      return (sampleTerrainY ? sampleTerrainY(x, z) : yHint) + 0.48;
    }
    if (raycaster && horizonMesh) {
      rayOrigin.set(x, 500, z);
      raycaster.set(rayOrigin, rayDown);
      const hits = raycaster.intersectObject(horizonMesh, false);
      if (hits.length > 0) return hits[0].point.y + 0.65;
    }
    return (sampleTerrainY ? sampleTerrainY(x, z) : 20) + 0.65;
  };

  // Rotated screen axes for theta = MAP_AZIMUTH_RAD (130 deg):
  // screen-RIGHT = (cos θ, -sin θ), screen-DOWN = (sin θ, cos θ)
  const cosA = Math.cos(MAP_AZIMUTH_RAD);
  const sinA = Math.sin(MAP_AZIMUTH_RAD);
  const rightX = cosA;
  const rightZ = -sinA;
  const downX = sinA;
  const downZ = cosA;

  let uMin = Infinity;
  let uMax = -Infinity;
  let vMin = Infinity;
  let vMax = -Infinity;
  let worldMinX = Infinity;
  let worldMaxX = -Infinity;
  let worldMinZ = Infinity;
  let worldMaxZ = -Infinity;
  let sumY = 0;
  let countY = 0;
  let maxY = -Infinity;

  const resolvedFeatures = [];
  for (let i = 0; i < features.length; i++) {
    const f = features[i];
    const rawPts = (f.coords || []).map((c) => {
      const x = c[0];
      const z = c[2];
      const y = resolveHeight(x, c[1], z);
      return { x, y, z };
    });
    if (rawPts.length === 0) continue;
    const inRoi = f.in_roi !== 'partial' && f.in_roi !== 'none';
    const pts = inRoi ? densifyPolylineOnTerrain(rawPts, sampleTerrainY, 5.0, 0.48) : rawPts;

    if (f.includeInFit !== false) {
      for (let k = 0; k < pts.length; k++) {
        const p = pts[k];
        const u = p.x * rightX + p.z * rightZ;
        const v = p.x * downX + p.z * downZ;
        if (u < uMin) uMin = u;
        if (u > uMax) uMax = u;
        if (v < vMin) vMin = v;
        if (v > vMax) vMax = v;
        if (p.x < worldMinX) worldMinX = p.x;
        if (p.x > worldMaxX) worldMaxX = p.x;
        if (p.z < worldMinZ) worldMinZ = p.z;
        if (p.z > worldMaxZ) worldMaxZ = p.z;
        sumY += p.y;
        countY++;
        if (p.y > maxY) maxY = p.y;
      }
    }
    resolvedFeatures.push({ ...f, pts });
  }

  const uMid = 0.5 * (uMin + uMax);
  const vMid = 0.5 * (vMin + vMax);
  const bounds = {
    centerX: uMid * rightX + vMid * downX,
    centerY: countY > 0 ? sumY / countY : 28,
    centerZ: uMid * rightZ + vMid * downZ,
    maxY: Number.isFinite(maxY) ? maxY : 60,
    spanW: Math.max(40, uMax - uMin),
    spanH: Math.max(40, vMax - vMin),
    minX: worldMinX,
    maxX: worldMaxX,
    minZ: worldMinZ,
    maxZ: worldMaxZ,
  };

  // Merge geometry buffers by visual layer to keep draw calls minimal (~10 calls total)
  const whiteCasing = { pos: [], side: [], idx: [] };
  const coreByCat = {
    beginner: { pos: [], side: [], edge: [], idx: [] },
    intermediate: { pos: [], side: [], edge: [], idx: [] },
    pro: { pos: [], side: [], edge: [], idx: [] },
    freeride: { pos: [], side: [], edge: [], idx: [] },
    lift: { pos: [], side: [], idx: [] },
    babyLift: { pos: [], side: [], idx: [] },
  };
  const stationRing = { pos: [], side: [], idx: [] };
  const stationFill = { pos: [], side: [], idx: [] };
  const babyStationFill = { pos: [], side: [], idx: [] };

  const labelItems = [];

  for (let i = 0; i < resolvedFeatures.length; i++) {
    const f = resolvedFeatures[i];
    const isBabyLift = f.category === 'babyLift';
    const isLift = f.category === 'lift' || isBabyLift;
    const isPoint = f.geometry_type === 'Point';
    const isThin = Boolean(f.thin);
    const zoomReveal = f.zoomReveal !== undefined ? Boolean(f.zoomReveal) : isThin;
    const lineClass = f.lineClass || (isBabyLift ? 'babyLift' : isLift ? 'lift' : isThin ? 'narrow' : 'major');
    const useTerrainY = f.in_roi !== 'partial' && f.in_roi !== 'none';
    const labelText = f.label ?? f.name ?? '';
    const labelStyle = f.labelStyle || (isBabyLift ? 'babyLift' : 'named');
    const isCodeBadge = labelStyle === 'badge' || labelStyle === 'subBadge';
    const isSubBadge = labelStyle === 'subBadge';

    if (isPoint) {
      const p = f.pts[0];
      appendDisc(stationRing.pos, stationRing.side, stationRing.idx, p.x, p.y + 0.08, p.z, 2.0);
      appendDisc(stationFill.pos, stationFill.side, stationFill.idx, p.x, p.y + 0.1, p.z, 1.35);
      labelItems.push({
        name: labelText,
        isCodeBadge: false,
        isSubBadge: false,
        isBabyLift: false,
        zoomReveal: false,
        category: f.category,
        tier: f.tier ?? 1,
        anchors: buildAnchorCandidates(f.pts, [0.5], sampleTerrainY, useTerrainY),
      });
      continue;
    }

    if (f.pts.length < 2) continue;

    let coreHW = 0.96;
    let casingPad = 0.46;
    if (f.category === 'freeride') {
      coreHW = 0.32;
      casingPad = 0.18;
    } else if (lineClass === 'babyLift') {
      coreHW = 1.0 / 1.5;
      casingPad = 0.48 / 1.5;
    } else if (lineClass === 'lift') {
      coreHW = 1.0;
      casingPad = 0.48;
    } else if (lineClass === 'narrow') {
      coreHW = 0.48;
      casingPad = 0.28;
    }

    const coreTarget = coreByCat[f.category] || coreByCat.beginner;

    if (isLift) {
      const dashLen = isBabyLift ? 2.2 : 4.6;
      const gapLen = isBabyLift ? 1.6 : 3.6;
      appendDashedLiftRibbon(whiteCasing, coreTarget, f.pts, coreHW, casingPad, sampleTerrainY, dashLen, gapLen);
      const pStart = f.pts[0];
      const pEnd = f.pts[f.pts.length - 1];
      const ringR = isBabyLift ? 1.25 : 1.85;
      const fillR = isBabyLift ? 0.82 : 1.22;
      const fillTarget = isBabyLift ? babyStationFill : stationFill;
      appendDisc(stationRing.pos, stationRing.side, stationRing.idx, pStart.x, pStart.y + 0.08, pStart.z, ringR);
      appendDisc(fillTarget.pos, fillTarget.side, fillTarget.idx, pStart.x, pStart.y + 0.1, pStart.z, fillR);
      appendDisc(stationRing.pos, stationRing.side, stationRing.idx, pEnd.x, pEnd.y + 0.08, pEnd.z, ringR);
      appendDisc(fillTarget.pos, fillTarget.side, fillTarget.idx, pEnd.x, pEnd.y + 0.1, pEnd.z, fillR);
    } else {
      const totalHW = coreHW + casingPad;
      const coreFrac = coreHW / totalHW;
      appendPolylineRibbon(coreTarget.pos, coreTarget.side, coreTarget.idx, f.pts, totalHW, coreTarget.edge, coreFrac);
    }

    const tier = f.tier ?? (isBabyLift ? 1.2 : isLift ? 1 : isThin ? 3 : 1.5);
    const fracs = f.anchorFractions || (isBabyLift ? [0.5] : [0.52, 0.66, 0.36, 0.78, 0.24]);
    const pFirst = f.pts[0];
    const pLast = f.pts[f.pts.length - 1];
    if (labelText && labelStyle !== 'none') {
      labelItems.push({
        name: labelText,
        isCodeBadge,
        isSubBadge,
        isBabyLift,
        zoomReveal,
        category: f.category,
        tier,
        startPos: isBabyLift ? new THREE.Vector3(pFirst.x, pFirst.y, pFirst.z) : null,
        endPos: isBabyLift ? new THREE.Vector3(pLast.x, pLast.y, pLast.z) : null,
        anchors: buildAnchorCandidates(f.pts, fracs, sampleTerrainY, useTerrainY),
      });
    }
  }

  // Sort labels once by priority tier (lifts -> baby lifts -> main runs -> freeride -> connectors)
  labelItems.sort((a, b) => a.tier - b.tier);

  const meshes = [];
  const addLayerMesh = (buf, colorHex, opacity, renderOrder) => {
    if (buf.idx.length === 0) return;
    const geo = buildGeometryFromBuffers(buf.pos, buf.side, buf.idx);
    const mat = createRibbonMaterial(colorHex, opacity, sharedWidthUniform, sharedFadeUniform);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = renderOrder;
    mesh.frustumCulled = false;
    group.add(mesh);
    meshes.push(mesh);
  };

  const addCasedTrailMesh = (buf, colorHex, opacity, casingHex, casingOpacity, renderOrder) => {
    if (buf.idx.length === 0) return;
    const geo = buildGeometryFromBuffers(buf.pos, buf.side, buf.idx, buf.edge);
    const mat = createCasedTrailMaterial(colorHex, opacity, casingHex, casingOpacity, sharedWidthUniform, sharedFadeUniform);
    const mesh = new THREE.Mesh(geo, mat);
    mesh.renderOrder = renderOrder;
    mesh.frustumCulled = false;
    group.add(mesh);
    meshes.push(mesh);
  };

  const trailOpacity = isMobile ? 0.80 : 0.54;
  const trailCasingOpacity = isMobile ? 0.62 : 0.42;
  addCasedTrailMesh(coreByCat.freeride, CATEGORY_COLORS.freeride, trailOpacity, '#141c2b', trailCasingOpacity, 10);
  addCasedTrailMesh(coreByCat.beginner, CATEGORY_COLORS.beginner, trailOpacity, '#ffffff', trailCasingOpacity, 10);
  addCasedTrailMesh(coreByCat.intermediate, CATEGORY_COLORS.intermediate, trailOpacity, '#ffffff', trailCasingOpacity, 10);
  addCasedTrailMesh(coreByCat.pro, CATEGORY_COLORS.pro, trailOpacity, '#ffffff', trailCasingOpacity, 10);
  addLayerMesh(whiteCasing, '#ffffff', 0.92, 11);
  addLayerMesh(coreByCat.lift, CATEGORY_COLORS.lift, 0.98, 12);
  addLayerMesh(coreByCat.babyLift, CATEGORY_COLORS.babyLift, 0.98, 12);
  addLayerMesh(stationRing, '#ffffff', 0.98, 13);
  addLayerMesh(stationFill, CATEGORY_COLORS.lift, 1.0, 14);
  addLayerMesh(babyStationFill, CATEGORY_COLORS.babyLift, 1.0, 14);

  // 2D HiDPI canvas overlay for embedded trail/lift labels
  const labelsCanvas = document.getElementById('map-labels-canvas');
  const ctx = labelsCanvas ? labelsCanvas.getContext('2d') : null;
  let canvasW = 0;
  let canvasH = 0;
  let canvasDpr = 1;
  let lastRenderSig = '';

  const sProj = new THREE.Vector3();
  const sProjA = new THREE.Vector3();
  const sProjB = new THREE.Vector3();
  // Flat pre-allocated OBB collision pool [cx, cy, hw, hh, cos, sin, ...]
  const placedBoxes = new Float32Array(labelItems.length * 6);
  const measuredWidths = new Float32Array(labelItems.length);
  const measuredHeights = new Float32Array(labelItems.length);
  const measuredIsCircle = new Uint8Array(labelItems.length);
  const measuredBaseTextWidths = new Float32Array(labelItems.length);
  let measuredAtMode = '';

  function obbOverlapsPlaced(cxA, cyA, hwA, hhA, cosA, sinA, placedCount) {
    for (let p = 0; p < placedCount; p++) {
      const base = p * 6;
      const dx = placedBoxes[base] - cxA;
      const dy = placedBoxes[base + 1] - cyA;
      const hwB = placedBoxes[base + 2];
      const hhB = placedBoxes[base + 3];
      // Quick radial reject before 4-axis SAT
      const maxR = hwA + hhA + hwB + hhB;
      if (dx * dx + dy * dy > maxR * maxR) continue;

      const cosB = placedBoxes[base + 4];
      const sinB = placedBoxes[base + 5];
      const cDot = Math.abs(cosA * cosB + sinA * sinB);
      const sDot = Math.abs(-cosA * sinB + sinA * cosB);

      if (Math.abs(dx * cosA + dy * sinA) >= hwA + hwB * cDot + hhB * sDot) continue;
      if (Math.abs(-dx * sinA + dy * cosA) >= hhA + hwB * sDot + hhB * cDot) continue;
      if (Math.abs(dx * cosB + dy * sinB) >= hwB + hwA * cDot + hhA * sDot) continue;
      if (Math.abs(-dx * sinB + dy * cosB) >= hhB + hwA * sDot + hhA * cDot) continue;
      return true;
    }
    return false;
  }

  function setFade(alpha) {
    const a = THREE.MathUtils.clamp(alpha, 0, 1);
    sharedFadeUniform.value = a;
    if (labelsCanvas) {
      labelsCanvas.style.opacity = String(a);
    }
  }

  function setVisible(visible) {
    const show = Boolean(visible);
    group.visible = show;
    if (labelsCanvas) {
      labelsCanvas.style.display = show ? 'block' : 'none';
    }
    if (!show) {
      setFade(1);
    } else {
      lastRenderSig = '';
    }
  }

  function update(camera, camDist, fitDist, forceRedraw = false) {
    if (!group.visible) return;

    const safeFit = Math.max(40, fitDist || 280);
    const zoomRatio = safeFit / Math.max(10, camDist || safeFit);
    sharedWidthUniform.value = THREE.MathUtils.clamp(Math.pow(camDist / safeFit, 0.72), 0.30, 1.35);

    if (!labelsCanvas || !ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    if (w !== canvasW || h !== canvasH || dpr !== canvasDpr) {
      canvasW = w;
      canvasH = h;
      canvasDpr = dpr;
      labelsCanvas.width = Math.max(1, Math.round(w * dpr));
      labelsCanvas.height = Math.max(1, Math.round(h * dpr));
      forceRedraw = true;
    }

    const sig = `${camera.position.x.toFixed(2)},${camera.position.y.toFixed(2)},${camera.position.z.toFixed(2)},${camera.quaternion.x.toFixed(4)},${camera.quaternion.y.toFixed(4)},${camera.quaternion.z.toFixed(4)},${w}x${h}`;
    if (!forceRedraw && sig === lastRenderSig) return;
    lastRenderSig = sig;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);

    const isCompact = w < 600;
    const fontNamed = isCompact
      ? '600 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      : '600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const fontCodeMajor = isCompact
      ? '700 13.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      : '700 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
    const fontCodeSub = isCompact
      ? '700 11.5px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif'
      : '700 13px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';

    const boxHNamed = isCompact ? 22 : 26;
    const padXNamed = isCompact ? 8 : 10;
    const circleDiaMajor = isCompact ? 26 : 30;
    const badgeHMajor = isCompact ? 24 : 28;
    const badgeHSub = isCompact ? 20 : 23;

    const modeTag = isCompact ? 'compact' : 'desktop';
    if (measuredAtMode !== modeTag) {
      for (let i = 0; i < labelItems.length; i++) {
        const item = labelItems[i];
        if (item.isBabyLift) {
          ctx.font = '600 16px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif';
          measuredBaseTextWidths[i] = ctx.measureText(item.name).width;
          measuredIsCircle[i] = 0;
        } else if (!item.isCodeBadge) {
          ctx.font = fontNamed;
          measuredWidths[i] = ctx.measureText(item.name).width + padXNamed * 2;
          measuredHeights[i] = boxHNamed;
          measuredIsCircle[i] = 0;
        } else if (item.isSubBadge) {
          ctx.font = fontCodeSub;
          const tw = ctx.measureText(item.name).width;
          if (tw + 8 <= badgeHSub) {
            measuredWidths[i] = badgeHSub;
            measuredHeights[i] = badgeHSub;
            measuredIsCircle[i] = 1;
          } else {
            measuredWidths[i] = tw + 10;
            measuredHeights[i] = badgeHSub;
            measuredIsCircle[i] = 0;
          }
        } else {
          ctx.font = fontCodeMajor;
          const tw = ctx.measureText(item.name).width;
          if (tw + 10 <= circleDiaMajor) {
            measuredWidths[i] = circleDiaMajor;
            measuredHeights[i] = circleDiaMajor;
            measuredIsCircle[i] = 1;
          } else {
            measuredWidths[i] = Math.max(badgeHMajor, tw + 12);
            measuredHeights[i] = badgeHMajor;
            measuredIsCircle[i] = 0;
          }
        }
      }
      measuredAtMode = modeTag;
    }

    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';

    const showConnectors = zoomRatio >= 1.55;
    const minY = isCompact ? 20 : 64;
    const maxY = isCompact ? h - 84 : h - 22;
    const minX = 14;
    const maxX = w - 14;
    let placedCount = 0;

    for (let i = 0; i < labelItems.length; i++) {
      const item = labelItems[i];
      if (item.zoomReveal && !showConnectors) continue;

      let boxW = measuredWidths[i];
      let boxH = measuredHeights[i];
      let babyFontPx = 0;
      if (item.isBabyLift) {
        sProjA.copy(item.startPos).project(camera);
        sProjB.copy(item.endPos).project(camera);
        if (sProjA.z < -1 || sProjA.z > 1 || sProjB.z < -1 || sProjB.z > 1) continue;
        const liftPxLen = Math.hypot(
          (sProjB.x - sProjA.x) * 0.5 * w,
          -(sProjB.y - sProjA.y) * 0.5 * h
        );
        const maxFontPx = isCompact ? 13.5 : 16;
        const widthPerPx = measuredBaseTextWidths[i] / 16 + 1.15;
        const rawFit = Math.min(maxFontPx, (liftPxLen - 2) / widthPerPx);
        babyFontPx = Math.floor(rawFit * 2) / 2;
        if (babyFontPx < 5.5) continue;
        boxW = Math.min(liftPxLen, babyFontPx * widthPerPx);
        boxH = Math.max(11, Math.round(babyFontPx * 1.58));
      }
      const isCircle = measuredIsCircle[i] === 1;
      const hwPad = boxW * 0.5 + 2.5;
      const hhPad = boxH * 0.5 + 2.5;
      let chosenX = 0;
      let chosenY = 0;
      let chosenAng = 0;
      let chosenCos = 1;
      let chosenSin = 0;
      let placed = false;

      for (let c = 0; c < item.anchors.length; c++) {
        const anc = item.anchors[c];
        sProj.copy(anc.pos).project(camera);
        if (sProj.z < -1 || sProj.z > 1) continue;

        const sx = (sProj.x * 0.5 + 0.5) * w;
        const sy = (-sProj.y * 0.5 + 0.5) * h;

        let ang = 0;
        if (!anc.isPoint && !item.isCodeBadge) {
          sProjA.copy(anc.a).project(camera);
          sProjB.copy(anc.b).project(camera);
          const dx = (sProjB.x - sProjA.x) * 0.5 * w;
          const dy = -(sProjB.y - sProjA.y) * 0.5 * h;
          if (dx * dx + dy * dy > 1) {
            ang = Math.atan2(dy, dx);
            if (ang > Math.PI * 0.5) ang -= Math.PI;
            else if (ang < -Math.PI * 0.5) ang += Math.PI;
          }
        }

        const cosA = Math.cos(ang);
        const sinA = Math.sin(ang);
        const absC = Math.abs(cosA);
        const absS = Math.abs(sinA);
        const halfAabbW = hwPad * absC + hhPad * absS;
        const halfAabbH = hwPad * absS + hhPad * absC;
        if (sx - halfAabbW < minX || sx + halfAabbW > maxX || sy - halfAabbH < minY || sy + halfAabbH > maxY) {
          continue;
        }

        if (obbOverlapsPlaced(sx, sy, hwPad, hhPad, cosA, sinA, placedCount)) continue;

        chosenX = sx;
        chosenY = sy;
        chosenAng = ang;
        chosenCos = cosA;
        chosenSin = sinA;
        placed = true;
        break;
      }

      if (!placed) continue;

      const base = placedCount * 6;
      placedBoxes[base] = chosenX;
      placedBoxes[base + 1] = chosenY;
      placedBoxes[base + 2] = hwPad;
      placedBoxes[base + 3] = hhPad;
      placedBoxes[base + 4] = chosenCos;
      placedBoxes[base + 5] = chosenSin;
      placedCount++;

      const bg = CATEGORY_COLORS[item.category] || '#1e293b';
      const isDarkText = item.category === 'freeride' || item.category === 'babyLift';

      ctx.save();
      ctx.translate(chosenX, chosenY);
      if (chosenAng !== 0) ctx.rotate(chosenAng);

      if (isCircle) {
        ctx.beginPath();
        ctx.arc(0, 0, boxW * 0.5, 0, Math.PI * 2);
      } else {
        drawRoundedRect(ctx, -boxW * 0.5, -boxH * 0.5, boxW, boxH, boxH * 0.5);
      }
      ctx.fillStyle = bg;
      ctx.fill();
      ctx.lineWidth = item.category === 'freeride' ? 1.5 : 1.4;
      ctx.strokeStyle = item.category === 'freeride' ? '#141c2b' : 'rgba(255, 255, 255, 0.94)';
      ctx.stroke();

      ctx.font = item.isBabyLift
        ? `600 ${babyFontPx}px -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif`
        : !item.isCodeBadge
          ? fontNamed
          : item.isSubBadge
            ? fontCodeSub
            : fontCodeMajor;
      ctx.fillStyle = isDarkText ? '#0f172a' : '#ffffff';
      ctx.fillText(item.name, 0, 0.5);
      ctx.restore();
    }
  }

  function dispose() {
    for (let i = 0; i < meshes.length; i++) {
      meshes[i].geometry.dispose();
      meshes[i].material.dispose();
    }
  }

  return {
    group,
    bounds,
    setFade,
    setVisible,
    update,
    dispose,
  };
}
