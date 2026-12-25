import * as THREE from 'three';
import { colorizeGeo } from './houseMeshes.js';

const REGULAR_CAR_PALETTE = [
  '#d8dee4',
  '#3a526e',
  '#8c3a34',
  '#606a72',
  '#4a5a64',
  '#b8b2a6',
];

const UAZ_BODY_HEX = '#464f3b';
const GLASS_HEX_REGULAR = '#2a3642';
const GLASS_HEX_UAZ = '#293440';
const HEADLIGHT_HEX_REGULAR = '#cfd6de';
const HEADLIGHT_HEX_UAZ = '#d4dbe2';
const TAILLIGHT_HEX_REGULAR = '#b82a24';
const TAILLIGHT_HEX_UAZ = '#cc2d24';
const GLASS_OFFSET = 0.004;

// Scratch math objects reused across all geometry builders
const _e1 = new THREE.Vector3();
const _e2 = new THREE.Vector3();
const _n = new THREE.Vector3();
const _out = new THREE.Vector3();
const _fc = new THREE.Vector3();
const _bc = new THREE.Vector3();

function pushTri(posArr, normArr, a, b, c, outDir) {
  _e1.subVectors(b, a);
  _e2.subVectors(c, a);
  _n.crossVectors(_e1, _e2);
  let p1 = b;
  let p2 = c;
  if (_n.dot(outDir) < 0) {
    p1 = c;
    p2 = b;
    _n.negate();
  }
  const len = _n.length();
  if (len > 1e-10) _n.divideScalar(len);
  else _n.set(0, 1, 0);

  posArr.push(a.x, a.y, a.z, p1.x, p1.y, p1.z, p2.x, p2.y, p2.z);
  normArr.push(_n.x, _n.y, _n.z, _n.x, _n.y, _n.z, _n.x, _n.y, _n.z);
}

function pushQuad(posArr, normArr, p0, p1, p2, p3, outDir) {
  _e1.subVectors(p1, p0);
  _e2.subVectors(p2, p0);
  _n.crossVectors(_e1, _e2);
  let q1 = p1;
  let q3 = p3;
  if (_n.dot(outDir) < 0) {
    q1 = p3;
    q3 = p1;
    _n.negate();
  }
  const len = _n.length();
  if (len > 1e-10) _n.divideScalar(len);
  else _n.set(0, 1, 0);

  posArr.push(
    p0.x, p0.y, p0.z,
    q1.x, q1.y, q1.z,
    p2.x, p2.y, p2.z,
    p0.x, p0.y, p0.z,
    p2.x, p2.y, p2.z,
    q3.x, q3.y, q3.z
  );
  for (let i = 0; i < 6; i++) {
    normArr.push(_n.x, _n.y, _n.z);
  }
}

function finalizePart(list, posArr, normArr, mat4, colorObj) {
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(posArr, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normArr, 3));
  geo.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(geo, colorObj);
  list.push(geo);
}

function addOrientedQuad(list, p0, p1, p2, p3, outDir, mat4, colorObj = null) {
  const posArr = [];
  const normArr = [];
  pushQuad(posArr, normArr, p0, p1, p2, p3, outDir);
  finalizePart(list, posArr, normArr, mat4, colorObj);
}

function addOffsetQuad(list, p0, p1, p2, p3, outDir, offset, mat4, colorObj = null) {
  _out.copy(outDir).normalize().multiplyScalar(offset);
  const a = p0.clone().add(_out);
  const b = p1.clone().add(_out);
  const c = p2.clone().add(_out);
  const d = p3.clone().add(_out);
  addOrientedQuad(list, a, b, c, d, outDir, mat4, colorObj);
}

function bilerpPt(p0, p1, p2, p3, u, v) {
  const a = 1 - u;
  const b = 1 - v;
  return new THREE.Vector3(
    p0.x * a * b + p1.x * u * b + p2.x * u * v + p3.x * a * v,
    p0.y * a * b + p1.y * u * b + p2.y * u * v + p3.y * a * v,
    p0.z * a * b + p1.z * u * b + p2.z * u * v + p3.z * a * v
  );
}

function addInsetFaceQuad(list, p0, p1, p2, p3, u0, u1, v0, v1, outDir, offset, mat4, colorObj = null) {
  const q0 = bilerpPt(p0, p1, p2, p3, u0, v0);
  const q1 = bilerpPt(p0, p1, p2, p3, u1, v0);
  const q2 = bilerpPt(p0, p1, p2, p3, u1, v1);
  const q3 = bilerpPt(p0, p1, p2, p3, u0, v1);
  _e1.subVectors(p1, p0);
  _e2.subVectors(p2, p0);
  _n.crossVectors(_e1, _e2);
  if (_n.dot(outDir) < 0) _n.negate();
  addOffsetQuad(list, q0, q1, q2, q3, _n, offset, mat4, colorObj);
}

function addFrustumBox(list, bot, top, mat4, colorObj = null, { omitBottom = true } = {}) {
  const b00 = new THREE.Vector3(bot.x0, bot.y, bot.z0);
  const b10 = new THREE.Vector3(bot.x1, bot.y, bot.z0);
  const b11 = new THREE.Vector3(bot.x1, bot.y, bot.z1);
  const b01 = new THREE.Vector3(bot.x0, bot.y, bot.z1);

  const t00 = new THREE.Vector3(top.x0, top.y, top.z0);
  const t10 = new THREE.Vector3(top.x1, top.y, top.z0);
  const t11 = new THREE.Vector3(top.x1, top.y, top.z1);
  const t01 = new THREE.Vector3(top.x0, top.y, top.z1);

  _bc.set(
    (bot.x0 + bot.x1 + top.x0 + top.x1) * 0.25,
    (bot.y + top.y) * 0.5,
    (bot.z0 + bot.z1 + top.z0 + top.z1) * 0.25
  );

  const faces = [
    [b01, b11, t11, t01], // front (+Z)
    [b10, b00, t00, t10], // back (-Z)
    [b11, b10, t10, t11], // right (+X)
    [b00, b01, t01, t00], // left (-X)
    [t01, t11, t10, t00], // top (+Y)
  ];
  if (!omitBottom) {
    faces.push([b00, b10, b11, b01]); // bottom (-Y)
  }

  const posArr = [];
  const normArr = [];
  for (let i = 0; i < faces.length; i++) {
    const [a, b, c, d] = faces[i];
    _fc.set(
      (a.x + b.x + c.x + d.x) * 0.25 - _bc.x,
      (a.y + b.y + c.y + d.y) * 0.25 - _bc.y,
      (a.z + b.z + c.z + d.z) * 0.25 - _bc.z
    );
    pushQuad(posArr, normArr, a, b, c, d, _fc);
  }
  finalizePart(list, posArr, normArr, mat4, colorObj);

  return { b00, b10, b11, b01, t00, t10, t11, t01 };
}

function addExtrudedProfile(list, ptsZY, halfW, mat4, colorObj = null, { omitBottom = true } = {}) {
  const n = ptsZY.length;
  let cz = 0;
  let cy = 0;
  for (let i = 0; i < n; i++) {
    cz += ptsZY[i][0];
    cy += ptsZY[i][1];
  }
  cz /= n;
  cy /= n;

  // Identify the edge connecting the two lowest-Y vertices to optionally omit bottom
  let bottomEdge = -1;
  if (omitBottom) {
    let i0 = 0;
    let i1 = 1;
    if (ptsZY[i1][1] < ptsZY[i0][1]) {
      i0 = 1;
      i1 = 0;
    }
    for (let i = 2; i < n; i++) {
      if (ptsZY[i][1] < ptsZY[i0][1]) {
        i1 = i0;
        i0 = i;
      } else if (ptsZY[i][1] < ptsZY[i1][1]) {
        i1 = i;
      }
    }
    if ((i0 + 1) % n === i1) bottomEdge = i0;
    else if ((i1 + 1) % n === i0) bottomEdge = i1;
  }

  const posArr = [];
  const normArr = [];

  const leftPts = ptsZY.map(([z, y]) => new THREE.Vector3(-halfW, y, z));
  const rightPts = ptsZY.map(([z, y]) => new THREE.Vector3(halfW, y, z));

  // Side caps (+X and -X fans)
  _out.set(1, 0, 0);
  for (let i = 1; i < n - 1; i++) {
    pushTri(posArr, normArr, rightPts[0], rightPts[i], rightPts[i + 1], _out);
  }
  _out.set(-1, 0, 0);
  for (let i = 1; i < n - 1; i++) {
    pushTri(posArr, normArr, leftPts[0], leftPts[i], leftPts[i + 1], _out);
  }

  // Perimeter quads
  for (let i = 0; i < n; i++) {
    if (i === bottomEdge) continue;
    const j = (i + 1) % n;
    const mz = 0.5 * (ptsZY[i][0] + ptsZY[j][0]);
    const my = 0.5 * (ptsZY[i][1] + ptsZY[j][1]);
    _out.set(0, my - cy, mz - cz);
    pushQuad(posArr, normArr, leftPts[i], rightPts[i], rightPts[j], leftPts[j], _out);
  }

  finalizePart(list, posArr, normArr, mat4, colorObj);
}

function addHexWheel(
  list,
  cx,
  cy,
  cz,
  radius,
  width,
  axis,
  mat4,
  colorObj = null,
  { omitInnerCap = true, sideSign = 1 } = {}
) {
  const sides = 6;
  const hw = width * 0.5;
  const innerRing = [];
  const outerRing = [];

  for (let i = 0; i < sides; i++) {
    const a = (i / sides) * Math.PI * 2;
    const ca = Math.cos(a) * radius;
    const sa = Math.sin(a) * radius;
    if (axis === 'x') {
      innerRing.push(new THREE.Vector3(cx - sideSign * hw, cy + ca, cz + sa));
      outerRing.push(new THREE.Vector3(cx + sideSign * hw, cy + ca, cz + sa));
    } else {
      innerRing.push(new THREE.Vector3(cx + ca, cy + sa, cz - sideSign * hw));
      outerRing.push(new THREE.Vector3(cx + ca, cy + sa, cz + sideSign * hw));
    }
  }

  const posArr = [];
  const normArr = [];

  // Tread quads (12 tris)
  for (let i = 0; i < sides; i++) {
    const j = (i + 1) % sides;
    const aMid = ((i + 0.5) / sides) * Math.PI * 2;
    if (axis === 'x') {
      _out.set(0, Math.cos(aMid), Math.sin(aMid));
    } else {
      _out.set(Math.cos(aMid), Math.sin(aMid), 0);
    }
    pushQuad(posArr, normArr, innerRing[i], innerRing[j], outerRing[j], outerRing[i], _out);
  }

  // Outer hex cap fan (4 tris)
  if (axis === 'x') _out.set(sideSign, 0, 0);
  else _out.set(0, 0, sideSign);
  for (let i = 1; i < sides - 1; i++) {
    pushTri(posArr, normArr, outerRing[0], outerRing[i], outerRing[i + 1], _out);
  }

  // Optional inner hex cap fan (4 tris)
  if (!omitInnerCap) {
    _out.negate();
    for (let i = 1; i < sides - 1; i++) {
      pushTri(posArr, normArr, innerRing[0], innerRing[i], innerRing[i + 1], _out);
    }
  }

  finalizePart(list, posArr, normArr, mat4, colorObj);
}

function addCenteredRectQuadZ(list, cx, cy, z, w, h, signZ, mat4, colorObj) {
  const hw = w * 0.5;
  const hh = h * 0.5;
  const out = new THREE.Vector3(0, 0, signZ);
  addOrientedQuad(
    list,
    new THREE.Vector3(cx - hw, cy - hh, z),
    new THREE.Vector3(cx + hw, cy - hh, z),
    new THREE.Vector3(cx + hw, cy + hh, z),
    new THREE.Vector3(cx - hw, cy + hh, z),
    out,
    mat4,
    colorObj
  );
}

function buildRegularCar(car, carIdx, carMat4, targets, scratchCol) {
  const { bodyTarget, darkTarget, snowRoofGeos } = targets;
  const L = car.length_u || 0.45;
  const W = car.width_u || 0.19;
  const H = car.height_u || 0.18;

  const paintHex = car.color || REGULAR_CAR_PALETTE[carIdx % REGULAR_CAR_PALETTE.length];
  scratchCol.set(paintHex);

  // Sculpted lower hull (14 tris): sloped hood + crisp front nose & rear deck
  const hullProfile = [
    [-L * 0.49, H * 0.24],
    [L * 0.49, H * 0.24],
    [L * 0.50, H * 0.80],
    [L * 0.15, H * 1.00],
    [-L * 0.48, H * 1.00],
  ];
  addExtrudedProfile(bodyTarget, hullProfile, W * 0.50, carMat4, scratchCol, { omitBottom: true });

  // Tapered cabin greenhouse (10 tris)
  const cab = addFrustumBox(
    bodyTarget,
    { x0: -W * 0.45, x1: W * 0.45, y: H * 0.98, z0: -L * 0.36, z1: L * 0.17 },
    { x0: -W * 0.37, x1: W * 0.37, y: H * 1.44, z0: -L * 0.25, z1: L * 0.02 },
    carMat4,
    scratchCol,
    { omitBottom: true }
  );

  // 4 sloped dark-glass window quads offset 0.004 outward (8 tris)
  scratchCol.set(GLASS_HEX_REGULAR);
  const fOut = new THREE.Vector3(0, 0.3, 1);
  const bOut = new THREE.Vector3(0, 0.3, -1);
  const rOut = new THREE.Vector3(1, 0.2, 0);
  const lOut = new THREE.Vector3(-1, 0.2, 0);
  addInsetFaceQuad(bodyTarget, cab.b01, cab.b11, cab.t11, cab.t01, 0.09, 0.91, 0.10, 0.88, fOut, GLASS_OFFSET, carMat4, scratchCol);
  addInsetFaceQuad(bodyTarget, cab.b10, cab.b00, cab.t00, cab.t10, 0.10, 0.90, 0.12, 0.88, bOut, GLASS_OFFSET, carMat4, scratchCol);
  addInsetFaceQuad(bodyTarget, cab.b11, cab.b10, cab.t10, cab.t11, 0.08, 0.92, 0.12, 0.86, rOut, GLASS_OFFSET, carMat4, scratchCol);
  addInsetFaceQuad(bodyTarget, cab.b00, cab.b01, cab.t01, cab.t00, 0.08, 0.92, 0.12, 0.86, lOut, GLASS_OFFSET, carMat4, scratchCol);

  // 2 front headlights (4 tris)
  scratchCol.set(HEADLIGHT_HEX_REGULAR);
  for (const sx of [-1, 1]) {
    addCenteredRectQuadZ(
      bodyTarget,
      sx * W * 0.31,
      H * 0.56,
      L * 0.50 + GLASS_OFFSET,
      W * 0.20,
      H * 0.16,
      1,
      carMat4,
      scratchCol
    );
  }

  // 2 rear taillights (4 tris)
  scratchCol.set(TAILLIGHT_HEX_REGULAR);
  for (const sx of [-1, 1]) {
    addCenteredRectQuadZ(
      bodyTarget,
      sx * W * 0.32,
      H * 0.76,
      -L * 0.49 - GLASS_OFFSET,
      W * 0.21,
      H * 0.15,
      -1,
      carMat4,
      scratchCol
    );
  }

  // 4 hexagonal 3D wheels (64 tris)
  const wheelR = H * 0.28;
  const wheelW = W * 0.16;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addHexWheel(
        darkTarget,
        sx * (W * 0.46),
        wheelR * 0.88,
        sz * (L * 0.30),
        wheelR,
        wheelW,
        'x',
        carMat4,
        null,
        { omitInnerCap: true, sideSign: sx }
      );
    }
  }

  // Roof snow dusting (10 tris)
  addFrustumBox(
    snowRoofGeos,
    { x0: -W * 0.34, x1: W * 0.34, y: H * 1.44, z0: -L * 0.23, z1: 0 },
    { x0: -W * 0.31, x1: W * 0.31, y: H * 1.52, z0: -L * 0.21, z1: -L * 0.02 },
    carMat4,
    null,
    { omitBottom: true }
  );
}

function buildUazCar(car, carMat4, targets, scratchCol) {
  const { bodyTarget, darkTarget, snowRoofGeos } = targets;
  const L = car.length_u || 0.425;
  const W = car.width_u || 0.195;
  const H = car.height_u || 0.215;

  scratchCol.set(UAZ_BODY_HEX);

  // High-clearance boxy olive main tub (10 tris)
  addFrustumBox(
    bodyTarget,
    { x0: -W * 0.50, x1: W * 0.50, y: H * 0.28, z0: -L * 0.47, z1: L * 0.14 },
    { x0: -W * 0.50, x1: W * 0.50, y: H * 0.86, z0: -L * 0.47, z1: L * 0.14 },
    carMat4,
    scratchCol,
    { omitBottom: true }
  );

  // Flat front fender / lower nose deck (10 tris)
  addFrustumBox(
    bodyTarget,
    { x0: -W * 0.50, x1: W * 0.50, y: H * 0.32, z0: L * 0.14, z1: L * 0.47 },
    { x0: -W * 0.50, x1: W * 0.50, y: H * 0.68, z0: L * 0.14, z1: L * 0.47 },
    carMat4,
    scratchCol,
    { omitBottom: true }
  );

  // Signature narrower raised UAZ hood/bonnet (10 tris)
  addFrustumBox(
    bodyTarget,
    { x0: -W * 0.34, x1: W * 0.34, y: H * 0.67, z0: L * 0.12, z1: L * 0.465 },
    { x0: -W * 0.30, x1: W * 0.30, y: H * 0.86, z0: L * 0.12, z1: L * 0.465 },
    carMat4,
    scratchCol,
    { omitBottom: true }
  );

  // Nearly-vertical olive windshield frame (10 tris)
  const ws = addFrustumBox(
    bodyTarget,
    { x0: -W * 0.47, x1: W * 0.47, y: H * 0.85, z0: L * 0.08, z1: L * 0.14 },
    { x0: -W * 0.43, x1: W * 0.43, y: H * 1.30, z0: L * 0.04, z1: L * 0.095 },
    carMat4,
    scratchCol,
    { omitBottom: true }
  );

  // Iconic matte black canvas soft-top ("тент") (10 tris)
  const tent = addFrustumBox(
    darkTarget,
    { x0: -W * 0.49, x1: W * 0.49, y: H * 0.85, z0: -L * 0.465, z1: L * 0.09 },
    { x0: -W * 0.425, x1: W * 0.425, y: H * 1.34, z0: -L * 0.445, z1: L * 0.05 },
    carMat4,
    null,
    { omitBottom: true }
  );

  // Glossy dark glass quads (8 tris total)
  scratchCol.set(GLASS_HEX_UAZ);
  // Sloped front windshield quad on front of windshield frame (2 tris)
  addInsetFaceQuad(
    bodyTarget,
    ws.b01,
    ws.b11,
    ws.t11,
    ws.t01,
    0.08,
    0.92,
    0.12,
    0.88,
    new THREE.Vector3(0, 0.1, 1),
    GLASS_OFFSET,
    carMat4,
    scratchCol
  );
  // Left & right front-door side windows matching solid rear canvas (4 tris)
  const sideU0 = (-L * 0.12 - -L * 0.465) / (L * 0.09 - -L * 0.465);
  const sideU1 = (L * 0.05 - -L * 0.465) / (L * 0.09 - -L * 0.465);
  const sideV0 = (H * 0.91 - H * 0.85) / (H * 1.34 - H * 0.85);
  const sideV1 = (H * 1.24 - H * 0.85) / (H * 1.34 - H * 0.85);
  addInsetFaceQuad(
    bodyTarget,
    tent.b10,
    tent.b11,
    tent.t11,
    tent.t10,
    sideU0,
    sideU1,
    sideV0,
    sideV1,
    new THREE.Vector3(1, 0.15, 0),
    GLASS_OFFSET,
    carMat4,
    scratchCol
  );
  addInsetFaceQuad(
    bodyTarget,
    tent.b00,
    tent.b01,
    tent.t01,
    tent.t00,
    sideU0,
    sideU1,
    sideV0,
    sideV1,
    new THREE.Vector3(-1, 0.15, 0),
    GLASS_OFFSET,
    carMat4,
    scratchCol
  );
  // Small rear canvas window quad (2 tris)
  addCenteredRectQuadZ(
    bodyTarget,
    0,
    H * 1.09,
    -L * 0.46 - GLASS_OFFSET,
    W * 0.48,
    H * 0.23,
    -1,
    carMat4,
    scratchCol
  );

  // Front steel bumper bar (10 tris)
  addFrustumBox(
    darkTarget,
    { x0: -W * 0.52, x1: W * 0.52, y: H * 0.30, z0: L * 0.48, z1: L * 0.51 },
    { x0: -W * 0.52, x1: W * 0.52, y: H * 0.39, z0: L * 0.48, z1: L * 0.51 },
    carMat4,
    null,
    { omitBottom: true }
  );

  // Rear steel bumper bar (10 tris)
  addFrustumBox(
    darkTarget,
    { x0: -W * 0.51, x1: W * 0.51, y: H * 0.26, z0: -L * 0.51, z1: -L * 0.48 },
    { x0: -W * 0.51, x1: W * 0.51, y: H * 0.34, z0: -L * 0.51, z1: -L * 0.48 },
    carMat4,
    null,
    { omitBottom: true }
  );

  // Dark front grille recess quad (2 tris)
  addCenteredRectQuadZ(
    darkTarget,
    0,
    H * 0.56,
    L * 0.474,
    W * 0.42,
    H * 0.24,
    1,
    carMat4,
    null
  );

  // 2 front headlights flanking grille (4 tris)
  scratchCol.set(HEADLIGHT_HEX_UAZ);
  for (const sx of [-1, 1]) {
    addCenteredRectQuadZ(
      bodyTarget,
      sx * W * 0.34,
      H * 0.56,
      L * 0.475 + GLASS_OFFSET,
      W * 0.13,
      H * 0.14,
      1,
      carMat4,
      scratchCol
    );
  }

  // 2 rear vertical rectangular red taillights (4 tris)
  scratchCol.set(TAILLIGHT_HEX_UAZ);
  for (const sx of [-1, 1]) {
    addCenteredRectQuadZ(
      bodyTarget,
      sx * W * 0.38,
      H * 0.56,
      -L * 0.475 - GLASS_OFFSET,
      W * 0.10,
      H * 0.20,
      -1,
      carMat4,
      scratchCol
    );
  }

  // 4 chunky off-road 3D hex wheels (64 tris)
  const wheelR = H * 0.285;
  const wheelW = W * 0.22;
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      addHexWheel(
        darkTarget,
        sx * (W * 0.47),
        wheelR * 0.88,
        sz * (L * 0.31),
        wheelR,
        wheelW,
        'x',
        carMat4,
        null,
        { omitInnerCap: true, sideSign: sx }
      );
    }
  }

  // Rear-mounted spare tire clearing bumper & taillights (16 tris)
  addHexWheel(
    darkTarget,
    W * 0.05,
    H * 0.60,
    -L * 0.495,
    H * 0.22,
    W * 0.14,
    'z',
    carMat4,
    null,
    { omitInnerCap: true, sideSign: -1 }
  );

  // Roof snow cap (10 tris)
  addFrustumBox(
    snowRoofGeos,
    { x0: -W * 0.39, x1: W * 0.39, y: H * 1.34, z0: -L * 0.41, z1: L * 0.02 },
    { x0: -W * 0.36, x1: W * 0.36, y: H * 1.41, z0: -L * 0.39, z1: 0 },
    carMat4,
    null,
    { omitBottom: true }
  );
}

export function appendCarsGeometry(carsList, targets, sampleTerrainY) {
  if (!carsList || carsList.length === 0) return;

  const hasExplicitWinterOnly = carsList.some((c) => c.winter_only !== undefined);
  const scratchCol = new THREE.Color();
  const qRot = new THREE.Quaternion();
  const eul = new THREE.Euler();
  const sOne = new THREE.Vector3(1, 1, 1);
  const vPos = new THREE.Vector3();
  const carMat4 = new THREE.Matrix4();

  for (let carIdx = 0; carIdx < carsList.length; carIdx++) {
    const car = carsList[carIdx];
    const isWinterOnly = hasExplicitWinterOnly
      ? Boolean(car.winter_only)
      : (carIdx === 1 || carIdx === 2);

    const [cx, , cz] = car.pos;
    const yaw = car.yaw || 0;

    const fwdX = Math.sin(yaw);
    const fwdZ = Math.cos(yaw);
    const rightX = fwdZ;
    const rightZ = -fwdX;
    const yC = sampleTerrainY(cx, cz);
    const yF = sampleTerrainY(cx + fwdX * 0.18, cz + fwdZ * 0.18);
    const yB = sampleTerrainY(cx - fwdX * 0.18, cz - fwdZ * 0.18);
    const yR = sampleTerrainY(cx + rightX * 0.08, cz + rightZ * 0.08);
    const yL = sampleTerrainY(cx - rightX * 0.08, cz - rightZ * 0.08);
    const pitch = Math.atan2(yB - yF, 0.36);
    const roll = Math.atan2(yR - yL, 0.16);
    const groundY = Math.max(yC, 0.5 * (yF + yB), 0.5 * (yL + yR));

    eul.set(pitch, yaw, roll, 'YXZ');
    vPos.set(cx, groundY, cz);
    carMat4.compose(vPos, qRot.setFromEuler(eul), sOne);

    const carTargets = {
      bodyTarget: isWinterOnly ? targets.winterCarGeos : targets.carGeos,
      darkTarget: isWinterOnly ? targets.winterCarDarkGeos : targets.darkGeos,
      snowRoofGeos: targets.snowRoofGeos,
    };

    if (car.model === 'uaz') {
      buildUazCar(car, carMat4, carTargets, scratchCol);
    } else {
      buildRegularCar(car, carIdx, carMat4, carTargets, scratchCol);
    }
  }
}
