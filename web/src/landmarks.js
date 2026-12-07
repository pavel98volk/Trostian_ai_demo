import * as THREE from 'three';
import { createSnowPlatformMaterial } from './materials.js';

function mergeGeometriesList(geos) {
  let totalV = 0;
  let totalI = 0;
  for (const g of geos) {
    totalV += g.attributes.position.count;
    totalI += g.index ? g.index.count : g.attributes.position.count;
  }
  const pos = new Float32Array(totalV * 3);
  const norm = new Float32Array(totalV * 3);
  const idx = new Uint32Array(totalI);
  let vo = 0;
  let io = 0;
  for (const g of geos) {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, vo * 3);
    norm.set(g.attributes.normal.array, vo * 3);
    if (g.index) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[io + k] = gi[k] + vo;
      io += gi.length;
    } else {
      for (let k = 0; k < c; k++) idx[io + k] = vo + k;
      io += c;
    }
    vo += c;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

function mergeColoredGeometriesList(geos) {
  let totalV = 0;
  let totalI = 0;
  for (const g of geos) {
    totalV += g.attributes.position.count;
    totalI += g.index ? g.index.count : g.attributes.position.count;
  }
  const pos = new Float32Array(totalV * 3);
  const norm = new Float32Array(totalV * 3);
  const col = new Float32Array(totalV * 3);
  const idx = new Uint32Array(totalI);
  let vo = 0;
  let io = 0;
  for (const g of geos) {
    const c = g.attributes.position.count;
    pos.set(g.attributes.position.array, vo * 3);
    norm.set(g.attributes.normal.array, vo * 3);
    col.set(g.attributes.color.array, vo * 3);
    if (g.index) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[io + k] = gi[k] + vo;
      io += gi.length;
    } else {
      for (let k = 0; k < c; k++) idx[io + k] = vo + k;
      io += c;
    }
    vo += c;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  out.setAttribute('color', new THREE.BufferAttribute(col, 3));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

function addColoredBoxTransformed(list, w, h, d, colorObj, mat4) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.applyMatrix4(mat4);
  const n = g.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    colors[i * 3] = colorObj.r;
    colors[i * 3 + 1] = colorObj.g;
    colors[i * 3 + 2] = colorObj.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  list.push(g);
}

function colorizeGeo(geo, colorObj) {
  const n = geo.attributes.position.count;
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    colors[i * 3] = colorObj.r;
    colors[i * 3 + 1] = colorObj.g;
    colors[i * 3 + 2] = colorObj.b;
  }
  geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  return geo;
}

function addBoxTransformed(list, w, h, d, mat4, colorObj = null) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(g, colorObj);
  list.push(g);
}

function addGablePrism(list, len, wid, rise, baseY, mat4, colorObj = null) {
  const hl = len * 0.5;
  const hw = wid * 0.5;
  const topY = baseY + rise;
  // Two triangular end gables + sloping side closure faces
  const verts = new Float32Array([
    // Left gable (-hl, outward normal -X)
    -hl, baseY, hw,   -hl, topY, 0,  -hl, baseY, -hw,
    // Right gable (+hl, outward normal +X)
    hl, baseY, -hw,   hl, topY, 0,   hl, baseY, hw,
  ]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  g.computeVertexNormals();
  g.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(g, colorObj);
  list.push(g);
}

function addPulledCornerWallInfill(list, halfL, halfW, baseY, yMid, yCorner, mat4, colorObj = null) {
  // CCW perimeter viewed from +Y: 4 edge midpoints (even) at yMid, 4 corners (odd) at yCorner
  const pts = [
    [0, halfW, yMid],
    [halfL, halfW, yCorner],
    [halfL, 0, yMid],
    [halfL, -halfW, yCorner],
    [0, -halfW, yMid],
    [-halfL, -halfW, yCorner],
    [-halfL, 0, yMid],
    [-halfL, halfW, yCorner],
  ];
  const verts = [];
  for (let k = 0; k < 8; k++) {
    const [ax, az, ayTop] = pts[k];
    const [bx, bz, byTop] = pts[(k + 1) % 8];
    verts.push(
      ax, baseY, az,   bx, baseY, bz,   bx, byTop, bz,
      ax, baseY, az,   bx, byTop, bz,   ax, ayTop, az
    );
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  g.computeVertexNormals();
  g.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(g, colorObj);
  list.push(g);
}

function addPulledCornerRoofSlab(list, halfL, halfW, baseY, hCorner, hCenter, thickness, mat4, colorObj = null) {
  const yCenterBot = baseY + hCenter;
  const yCenterTop = yCenterBot + thickness;
  const yMidBot = baseY;
  const yMidTop = baseY + thickness;
  const yCorBot = baseY + hCorner;
  const yCorTop = yCorBot + thickness;

  // CCW perimeter viewed from +Y: edge midpoints pulled down, 4 corners pulled up
  const pts = [
    [0, halfW, yMidBot, yMidTop],
    [halfL, halfW, yCorBot, yCorTop],
    [halfL, 0, yMidBot, yMidTop],
    [halfL, -halfW, yCorBot, yCorTop],
    [0, -halfW, yMidBot, yMidTop],
    [-halfL, -halfW, yCorBot, yCorTop],
    [-halfL, 0, yMidBot, yMidTop],
    [-halfL, halfW, yCorBot, yCorTop],
  ];
  const verts = [];
  for (let k = 0; k < 8; k++) {
    const [ax, az, aBot, aTop] = pts[k];
    const [bx, bz, bBot, bTop] = pts[(k + 1) % 8];
    // Top facet (+Y normal)
    verts.push(0, yCenterTop, 0,   ax, aTop, az,   bx, bTop, bz);
    // Bottom facet (-Y normal)
    verts.push(0, yCenterBot, 0,   bx, bBot, bz,   ax, aBot, az);
    // Outer rim quad (outward normal)
    verts.push(
      ax, aBot, az,   bx, bBot, bz,   bx, bTop, bz,
      ax, aBot, az,   bx, bTop, bz,   ax, aTop, az
    );
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  g.computeVertexNormals();
  g.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(g, colorObj);
  list.push(g);
}

function addCylinderBetween(list, a, b, rBot, rTop, segs = 5, colorObj = null) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 1e-4) return;
  const g = new THREE.CylinderGeometry(rTop, rBot, len, segs);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
  g.applyMatrix4(new THREE.Matrix4().compose(mid, quat, new THREE.Vector3(1, 1, 1)));
  if (colorObj) colorizeGeo(g, colorObj);
  list.push(g);
}

const STREAM_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aUv;
  varying vec2 vUv;
  varying float vViewDist;

  void main() {
    vUv = aUv;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const STREAM_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUv;
  varying float vViewDist;

  void main() {
    float edge = smoothstep(0.0, 0.25, vUv.x) * smoothstep(1.0, 0.75, vUv.x);
    if (edge < 0.02) discard;

    // Animated downstream mountain spring ripples
    float flow1 = sin(vUv.y * 14.0 - uTime * 5.2 + sin(vUv.x * 8.0) * 1.3);
    float flow2 = sin(vUv.y * 23.0 - uTime * 7.6 + vUv.x * 5.5);
    float riffle = smoothstep(0.45, 0.95, 0.5 * flow1 + 0.5 * flow2);

    vec3 deepWater = vec3(0.03, 0.11, 0.24);
    vec3 brightWater = vec3(0.07, 0.22, 0.42);
    vec3 foam = vec3(0.55, 0.70, 0.85);
    vec3 waterCol = mix(deepWater, brightWater, smoothstep(0.15, 0.85, sin(vUv.x * 3.14159)));
    waterCol = mix(waterCol, foam, riffle * 0.35);
    waterCol *= uTint;

    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(waterCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, edge * 0.92);
  }
`;

function buildStreamMesh(streamData, sampleTerrainY) {
  const pts = streamData.points || [];
  if (pts.length < 2) return { mesh: null, mat: null };

  const halfW = (streamData.width_u || 0.28) * 0.5;
  const n = pts.length;
  const positions = new Float32Array(n * 2 * 3);
  const uvs = new Float32Array(n * 2 * 2);
  const indices = new Uint16Array((n - 1) * 6);

  let cumD = 0;
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const pPrev = pts[Math.max(0, i - 1)];
    const pNext = pts[Math.min(n - 1, i + 1)];
    if (i > 0) {
      cumD += Math.hypot(p[0] - pPrev[0], p[2] - pPrev[2]);
    }
    const dx = pNext[0] - pPrev[0];
    const dz = pNext[2] - pPrev[2];
    const hLen = Math.hypot(dx, dz) || 1;
    const rx = -dz / hLen;
    const rz = dx / hLen;

    const lx = p[0] - rx * halfW;
    const lz = p[2] - rz * halfW;
    const rxp = p[0] + rx * halfW;
    const rzp = p[2] + rz * halfW;
    const yC = sampleTerrainY(p[0], p[2]);
    const yL = sampleTerrainY(p[0] - rx * halfW * 0.45, p[2] - rz * halfW * 0.45);
    const yR = sampleTerrainY(p[0] + rx * halfW * 0.45, p[2] + rz * halfW * 0.45);
    const baseY = Math.max(p[1], yC + 0.042, Math.max(yL, yR) + 0.015);

    const v0 = i * 2;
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
      const i0 = i * 6;
      indices[i0] = v0;
      indices[i0 + 1] = v0 + 1;
      indices[i0 + 2] = v0 + 3;
      indices[i0 + 3] = v0;
      indices[i0 + 4] = v0 + 3;
      indices[i0 + 5] = v0 + 2;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('aUv', new THREE.BufferAttribute(uvs, 2));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeVertexNormals();

  const mat = new THREE.ShaderMaterial({
    vertexShader: STREAM_VERTEX_SHADER,
    fragmentShader: STREAM_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uFogColor: { value: new THREE.Color('#d6e3ef') },
      uFogDensity: { value: 0.00072 },
      uTint: { value: new THREE.Color('#ffffff') },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'MountainSpring';
  return { mesh, mat };
}

const SMOKE_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aOrigin;
  attribute float aPhase;
  attribute float aSeed;

  uniform float uTime;

  varying vec2 vUv;
  varying float vLife;
  varying float vSeed;
  varying float vViewDist;

  void main() {
    vUv = uv;
    vSeed = aSeed;
    float life = fract(aPhase + uTime * 0.14);
    vLife = life;

    vec3 center = aOrigin + vec3(
      life * 0.42 + sin(life * 5.2 + aSeed * 6.2831) * 0.08 * life,
      life * 1.18,
      -life * 0.22 + cos(life * 4.4 + aSeed * 6.2831) * 0.06 * life
    );

    vec4 mvCenter = modelViewMatrix * vec4(center, 1.0);
    float size = mix(0.085, 0.34, life);
    mvCenter.xy += position.xy * size;
    vViewDist = -mvCenter.z;
    gl_Position = projectionMatrix * mvCenter;
  }
`;

const SMOKE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUv;
  varying float vLife;
  varying float vSeed;
  varying float vViewDist;

  void main() {
    vec2 p = vUv - vec2(0.5);
    float r = length(p) * 2.0;
    if (r > 1.0) discard;

    float ang = atan(p.y, p.x);
    float wispMod = 0.86 + 0.14 * sin(ang * 3.0 + vSeed * 6.2831 + vLife * 4.0);
    float radial = smoothstep(1.0, 0.15, r / wispMod);
    float env = smoothstep(0.0, 0.14, vLife) * (1.0 - smoothstep(0.28, 1.0, vLife));
    float alpha = radial * env * 0.32;
    if (alpha < 0.008) discard;

    vec3 smokeCol = mix(vec3(0.93, 0.95, 0.97), vec3(0.73, 0.77, 0.83), vLife);
    smokeCol *= uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(smokeCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, alpha * (1.0 - 0.85 * fogFactor));
  }
`;

function buildChimneySmokeMesh(chimneyOrigins) {
  if (!chimneyOrigins.length) return { mesh: null, mat: null };
  const wispsPerChimney = 6;
  const count = chimneyOrigins.length * wispsPerChimney;

  const plane = new THREE.PlaneGeometry(1, 1);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = plane.index;
  geo.setAttribute('position', plane.attributes.position);
  geo.setAttribute('uv', plane.attributes.uv);
  geo.instanceCount = count;

  const origins = new Float32Array(count * 3);
  const phases = new Float32Array(count);
  const seeds = new Float32Array(count);

  let idx = 0;
  for (let c = 0; c < chimneyOrigins.length; c++) {
    const o = chimneyOrigins[c];
    for (let w = 0; w < wispsPerChimney; w++) {
      origins[idx * 3] = o.x;
      origins[idx * 3 + 1] = o.y;
      origins[idx * 3 + 2] = o.z;
      phases[idx] = (w / wispsPerChimney + ((c * 0.173) % 1.0)) % 1.0;
      seeds[idx] = ((c * 19 + w * 37) % 97) / 97;
      idx++;
    }
  }

  geo.setAttribute('aOrigin', new THREE.InstancedBufferAttribute(origins, 3));
  geo.setAttribute('aPhase', new THREE.InstancedBufferAttribute(phases, 1));
  geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(seeds, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 35, 0), 340);

  const mat = new THREE.ShaderMaterial({
    vertexShader: SMOKE_VERTEX_SHADER,
    fragmentShader: SMOKE_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uFogColor: { value: new THREE.Color('#d6e3ef') },
      uFogDensity: { value: 0.00072 },
      uTint: { value: new THREE.Color('#ffffff') },
    },
    transparent: true,
    depthWrite: false,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'HutChimneySmoke';
  mesh.frustumCulled = false;
  mesh.renderOrder = 3;
  return { mesh, mat };
}

export function buildLandmarks(landmarksData, metalMat, sampleTerrainY, snowMixUniform = null, opts = {}) {
  const enableExpHutBreak = Boolean(opts?.enableExpHutBreak);
  const group = new THREE.Group();
  group.name = 'TrostianLandmarks';

  const woodGeos = [];
  const darkGeos = [];
  const snowRoofGeos = [];
  const windowGeos = [];
  const hutVertRanges = [];
  const towerGeos = [];
  const antennaGeos = [];
  const carGeos = [];
  const chimneyOrigins = [];

  const qRot = new THREE.Quaternion();
  const sOne = new THREE.Vector3(1, 1, 1);
  const mTmp = new THREE.Matrix4();
  const vPos = new THREE.Vector3();
  const eul = new THREE.Euler();

  // --- 1. Low-Poly Snow-Covered Weathered Carpathian Wooden Huts (Summit + 12-та станція cabin) ---
  const hutWoodPalette = ['#563d2b', '#4d3727', '#5f4430', '#483426'].map((hex) => new THREE.Color(hex));
  const hutStoneCol = new THREE.Color('#3d3834');
  const hutDoorCol = new THREE.Color('#2e2118');
  const hutWoodCol = new THREE.Color();
  const hutFasciaCol = new THREE.Color();

  const huts = landmarksData.huts || [];
  const countVerts = (arr) => {
    let s = 0;
    for (let k = 0; k < arr.length; k++) s += arr[k].attributes.position.count;
    return s;
  };
  for (let hutIdx = 0; hutIdx < huts.length; hutIdx++) {
    const wStart = enableExpHutBreak ? countVerts(woodGeos) : 0;
    const dStart = enableExpHutBreak ? countVerts(darkGeos) : 0;
    const sStart = enableExpHutBreak ? countVerts(snowRoofGeos) : 0;
    const winStart = enableExpHutBreak ? countVerts(windowGeos) : 0;
    try {
    const hut = huts[hutIdx];
    const [hx, , hz] = hut.pos;
    const hy = sampleTerrainY(hx, hz);
    const L = hut.length_u;
    const W = hut.width_u;
    const H = hut.height_u;
    const yaw = hut.yaw || 0;

    hutWoodCol.copy(hutWoodPalette[hutIdx % hutWoodPalette.length]);
    hutFasciaCol.copy(hutWoodCol).multiplyScalar(0.86);

    // Local frame helper anchored on hut base at slope ground height hy
    const hutMat = new THREE.Matrix4().compose(
      new THREE.Vector3(hx, hy, hz),
      qRot.setFromAxisAngle(new THREE.Vector3(0, 1, 0), yaw),
      sOne
    );

    const addLocalBox = (targetList, lx, ly, lz, bw, bh, bd, rx = 0, ry = 0, rz = 0, colorObj = null) => {
      eul.set(rx, ry, rz, 'YXZ');
      mTmp.compose(new THREE.Vector3(lx, ly, lz), new THREE.Quaternion().setFromEuler(eul), sOne);
      mTmp.premultiply(hutMat);
      addBoxTransformed(targetList, bw, bh, bd, mTmp, colorObj);
    };

    if (hut.roof_style === 'inverted') {
      // Super low-poly 2-story Center station house with 4-corner-pulled-up / 4-edge-pulled-down roof & South annex
      addLocalBox(woodGeos, 0, -0.24, 0, L * 1.02, 0.58, W * 1.02, 0, 0, 0, hutStoneCol);
      addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, hutWoodCol);

      const wallHL = L * 0.48;
      const wallHW = W * 0.48;
      const kOver = 1.18;
      const roofHL = wallHL * kOver;
      const roofHW = wallHW * kOver;
      const eaveBaseY = H + 0.02;
      const hCorner = 0.32;
      const hCenter = 0.09;
      const sWall = 1.0 / kOver;
      const yWallMid = eaveBaseY + (1.0 - sWall) * hCenter;
      const yWallCorner = yWallMid + sWall * hCorner;

      addPulledCornerWallInfill(woodGeos, wallHL, wallHW, H + 0.02, yWallMid, yWallCorner, hutMat, hutWoodCol);
      addPulledCornerRoofSlab(woodGeos, roofHL, roofHW, eaveBaseY - 0.01, hCorner, hCenter, 0.045, hutMat, hutFasciaCol);
      addPulledCornerRoofSlab(snowRoofGeos, roofHL * 1.03, roofHW * 1.03, eaveBaseY + 0.032, hCorner, hCenter, 0.058, hutMat);

      // Low South-side (+X) lean-to annex matching real station building
      const annexW = 0.46;
      const annexH = 0.36;
      const annexD = W * 0.72;
      const ax = L * 0.48 + annexW * 0.5 - 0.03;
      const az = -W * 0.08;
      const annexPitch = 0.26;
      const annexSlopeLen = (annexW + 0.12) / Math.cos(annexPitch);
      const annexRoofY = annexH + 0.05;
      addLocalBox(woodGeos, ax, -0.22, az, annexW * 1.04, 0.56, annexD * 1.04, 0, 0, 0, hutStoneCol);
      addLocalBox(woodGeos, ax, annexH * 0.5 + 0.03, az, annexW, annexH, annexD, 0, 0, 0, hutWoodCol);
      addLocalBox(woodGeos, ax + 0.02, annexRoofY, az, annexSlopeLen, 0.036, annexD * 1.12, 0, 0, -annexPitch, hutFasciaCol);
      addLocalBox(snowRoofGeos, ax + 0.02, annexRoofY + 0.036, az, annexSlopeLen * 1.04, 0.05, annexD * 1.14, 0, 0, -annexPitch);

      // Upper-story amber windows on front (+Z) wall: 2 medium on left, 3 smaller in row on right
      const uWinY = H * 0.68 + 0.03;
      for (const wx of [-L * 0.31, -L * 0.15]) {
        addLocalBox(windowGeos, wx, uWinY, W * 0.485, 0.17, 0.14, 0.02);
      }
      for (const wx of [L * 0.11, L * 0.24, L * 0.37]) {
        addLocalBox(windowGeos, wx, uWinY, W * 0.485, 0.11, 0.11, 0.02);
      }
      // Back (-Z) windows
      for (const wx of [-L * 0.28, 0, L * 0.28]) {
        addLocalBox(windowGeos, wx, uWinY, -W * 0.485, 0.15, 0.13, 0.02);
      }
      // Dark ground-floor machinery bay behind Blue lift + timber door on annex front wall
      addLocalBox(woodGeos, -L * 0.25, H * 0.26 + 0.03, W * 0.485, 0.38, H * 0.46, 0.03, 0, 0, 0, hutDoorCol);
      addLocalBox(woodGeos, ax, annexH * 0.38 + 0.03, az + annexD * 0.505, 0.14, annexH * 0.68, 0.025, 0, 0, 0, hutDoorCol);

      // Iron stovepipe chimney emerging cleanly through folded roof surface
      const chX = L * 0.24;
      const chZ = -W * 0.20;
      const au = Math.abs(chX) / roofHL;
      const av = Math.abs(chZ) / roofHW;
      const roofSurfY = eaveBaseY + (1.0 - Math.max(au, av)) * hCenter + Math.min(au, av) * hCorner;
      const chY = roofSurfY + 0.16;
      addLocalBox(darkGeos, chX, chY, chZ, 0.065, 0.28, 0.065);
      if (hut.has_smoke !== false) {
        chimneyOrigins.push(new THREE.Vector3(chX, chY + 0.16, chZ).applyMatrix4(hutMat));
      }
      continue;
    }

    // Weathered Carpathian stone foundation sunk deep into mountain slope so steep terrain never shows a gap
    addLocalBox(woodGeos, 0, -0.22, 0, L * 1.02, 0.56, W * 1.02, 0, 0, 0, hutStoneCol);

    // Weathered Carpathian timber walls + solid triangular gable ends
    addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, hutWoodCol);

    // Pitched roof slopes & thick white snow blanket overhanging eaves
    const pitchRad = 0.50; // ~28.6 deg roof pitch
    const slopeRun = W * 0.62;
    const halfRise = Math.sin(pitchRad) * slopeRun * 0.5;
    const slopeOffsetZ = Math.cos(pitchRad) * slopeRun * 0.5;
    const eaveY = H + 0.02 + halfRise;
    addGablePrism(woodGeos, L * 0.96, W * 0.96, halfRise * 1.9, H + 0.02, hutMat, hutWoodCol);

    // Wooden roof fascia under snow (-pitchRad on -Z back slope, +pitchRad on +Z front slope -> A-frame ^ peak)
    addLocalBox(woodGeos, 0, eaveY, -slopeOffsetZ, L * 1.12, 0.04, slopeRun, -pitchRad, 0, 0, hutFasciaCol);
    addLocalBox(woodGeos, 0, eaveY, slopeOffsetZ, L * 1.12, 0.04, slopeRun, pitchRad, 0, 0, hutFasciaCol);

    // Snow-covered roof slabs & ridge crest
    addLocalBox(snowRoofGeos, 0, eaveY + 0.038, -slopeOffsetZ, L * 1.14, 0.055, slopeRun * 1.04, -pitchRad, 0, 0);
    addLocalBox(snowRoofGeos, 0, eaveY + 0.038, slopeOffsetZ, L * 1.14, 0.055, slopeRun * 1.04, pitchRad, 0, 0);
    addLocalBox(snowRoofGeos, 0, H + 0.05 + halfRise * 2.0, 0, L * 1.14, 0.055, 0.10);

    // Cozy amber windows on front & back walls + aged timber door
    const winW = Math.min(0.18, L * 0.22);
    const winH = Math.min(0.16, H * 0.34);
    const winY = H * 0.55 + 0.03;
    const nWin = L > 1.1 ? 2 : 1;
    for (let k = 0; k < nWin; k++) {
      const wx = nWin === 1 ? L * 0.18 : (k === 0 ? -L * 0.24 : L * 0.24);
      addLocalBox(windowGeos, wx, winY, W * 0.485, winW, winH, 0.02);
      addLocalBox(windowGeos, wx, winY, -W * 0.485, winW, winH, 0.02);
    }
    // Darker aged timber door on front wall (centered between windows on 2-window huts)
    const doorX = nWin === 2 ? 0 : -L * 0.18;
    addLocalBox(woodGeos, doorX, H * 0.34 + 0.03, W * 0.485, Math.min(0.16, L * 0.18), H * 0.58, 0.025, 0, 0, 0, hutDoorCol);

    // Iron stovepipe chimney emerging through snow roof
    const chX = L * 0.22;
    const chY = eaveY + halfRise + 0.10;
    const chZ = -W * 0.14;
    addLocalBox(darkGeos, chX, chY, chZ, 0.065, 0.28, 0.065);
    if (hut.has_smoke !== false) {
      chimneyOrigins.push(new THREE.Vector3(chX, chY + 0.16, chZ).applyMatrix4(hutMat));
    }
    } finally {
      if (enableExpHutBreak) {
        hutVertRanges[hutIdx] = {
          wood: [wStart, countVerts(woodGeos)],
          dark: [dStart, countVerts(darkGeos)],
          snow: [sStart, countVerts(snowRoofGeos)],
          win: [winStart, countVerts(windowGeos)],
        };
      }
    }
  }

  // Boarding platform centered on 12-та станція chairlift pole with world-space square snow shader
  const midSt = landmarksData.mid_station;
  if (midSt?.platform_pos || midSt?.board_pos) {
    const [px, , pz] = midSt.platform_pos || midSt.board_pos;
    const platW = midSt.platform_width_u || 1.00;
    const platD = midSt.platform_depth_u || 0.72;
    const platH = 0.48;
    const platYaw = midSt.platform_yaw ?? 0.29;
    const platTopY = sampleTerrainY(px, pz) + 0.14;
    const platGeo = new THREE.BoxGeometry(platW, platH, platD);
    const platMat = createSnowPlatformMaterial(snowMixUniform);
    const platMesh = new THREE.Mesh(platGeo, platMat);
    platMesh.name = 'MidStationPlatform';
    platMesh.position.set(px, platTopY - platH * 0.5, pz);
    platMesh.rotation.y = platYaw;
    platMesh.castShadow = true;
    platMesh.receiveShadow = true;
    group.add(platMesh);
  }

  // --- 2. Grey Freestanding Steel Lattice Radio Tower (50 m = 5.0 units) ---
  if (landmarksData.radio_tower) {
    const rt = landmarksData.radio_tower;
    const [tx, , tz] = rt.pos;
    const ty = sampleTerrainY(tx, tz);
    const H = rt.height_u || 5.0;
    const bH = rt.base_half_u || 0.34;
    const tH = 0.09;
    const nBays = 6;

    const ringPt = (frac, sx, sz) => {
      const half = THREE.MathUtils.lerp(bH, tH, frac);
      return new THREE.Vector3(tx + sx * half, ty + frac * H, tz + sz * half);
    };

    const corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];

    // 4 inclined main corner legs embedded into the summit ground
    for (const [sx, sz] of corners) {
      const pBot = new THREE.Vector3(tx + sx * (bH + 0.03), ty - 0.35, tz + sz * (bH + 0.03));
      const pTop = ringPt(1.0, sx, sz);
      addCylinderBetween(towerGeos, pBot, pTop, 0.032, 0.020, 5);
    }

    // Horizontal rings & X-bracing diagonals for each bay
    for (let b = 0; b < nBays; b++) {
      const f0 = b / nBays;
      const f1 = (b + 1) / nBays;
      for (let side = 0; side < 4; side++) {
        const [sx0, sz0] = corners[side];
        const [sx1, sz1] = corners[(side + 1) % 4];
        const a0 = ringPt(f0, sx0, sz0);
        const b0 = ringPt(f0, sx1, sz1);
        const a1 = ringPt(f1, sx0, sz0);
        const b1 = ringPt(f1, sx1, sz1);

        addCylinderBetween(towerGeos, a1, b1, 0.016, 0.016, 4);
        addCylinderBetween(towerGeos, a0, b1, 0.012, 0.012, 4);
        addCylinderBetween(towerGeos, b0, a1, 0.012, 0.012, 4);
      }
    }

    // Top service platforms & telecom sector antennas + microwave drums
    for (const tier of [0.78, 0.94]) {
      const yPlat = ty + H * tier;
      const wPlat = THREE.MathUtils.lerp(bH, tH, tier) * 2.55;
      mTmp.makeTranslation(tx, yPlat, tz);
      addBoxTransformed(towerGeos, wPlat, 0.03, wPlat, mTmp);

      const nAnt = tier > 0.9 ? 4 : 3;
      for (let a = 0; a < nAnt; a++) {
        const ang = (a / nAnt) * Math.PI * 2 + tier;
        const rad = wPlat * 0.52;
        mTmp.compose(
          new THREE.Vector3(tx + Math.cos(ang) * rad, yPlat + 0.14, tz + Math.sin(ang) * rad),
          qRot.setFromAxisAngle(new THREE.Vector3(0, 1, 0), -ang),
          sOne
        );
        addBoxTransformed(antennaGeos, 0.04, 0.24, 0.08, mTmp);
      }
    }

    // Lightning mast spire above top platform
    addCylinderBetween(
      towerGeos,
      new THREE.Vector3(tx, ty + H, tz),
      new THREE.Vector3(tx, ty + H + 0.68, tz),
      0.018,
      0.008,
      5
    );

    // Base grey equipment shelter beside tower legs
    mTmp.makeTranslation(tx + 0.56, ty + 0.12, tz + 0.36);
    addBoxTransformed(towerGeos, 0.38, 0.34, 0.32, mTmp);

    // Red aviation obstruction beacon on mast tip
    const beaconGeo = new THREE.SphereGeometry(0.036, 8, 6);
    const beaconMat = new THREE.MeshStandardMaterial({
      color: 0xff2820,
      emissive: 0xff2418,
      emissiveIntensity: 1.8,
      roughness: 0.25,
    });
    const beaconMesh = new THREE.Mesh(beaconGeo, beaconMat);
    beaconMesh.position.set(tx, ty + H + 0.69, tz);
    group.add(beaconMesh);
    group.userData.beaconMat = beaconMat;
  }

  // --- 3. Simple Longer Flat Snow-Covered Wooden Bridge over the Spring (way/784961382) ---
  if (landmarksData.bridge) {
    const br = landmarksData.bridge;
    const p0 = new THREE.Vector3(...br.p0);
    const p1 = new THREE.Vector3(...br.p1);
    const spanVec = new THREE.Vector3().subVectors(p1, p0);
    const hSpan = Math.hypot(spanVec.x, spanVec.z);
    const dirXZ = new THREE.Vector3(spanVec.x / hSpan, 0, spanVec.z / hSpan);
    const rightXZ = new THREE.Vector3(-dirXZ.z, 0, dirXZ.x);
    const brYaw = Math.atan2(dirXZ.x, dirXZ.z);
    const brWidth = br.width_u || 0.30;
    const hw = brWidth * 0.5;
    const deckY = Math.max(p0.y, p1.y);
    const midXZ = new THREE.Vector3((p0.x + p1.x) * 0.5, deckY, (p0.z + p1.z) * 0.5);
    const brQ = new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), brYaw);

    // One long flat weathered wooden deck board spanning the gully
    const bridgeWoodCol = new THREE.Color('#5c4330');
    mTmp.compose(new THREE.Vector3(midXZ.x, deckY, midXZ.z), brQ, sOne);
    addBoxTransformed(woodGeos, brWidth, 0.055, hSpan, mTmp, bridgeWoodCol);

    // Thick continuous flat snow layer covering the wooden board on top (wooden edges stay visible)
    mTmp.compose(new THREE.Vector3(midXZ.x, deckY + 0.042, midXZ.z), brQ, sOne);
    addBoxTransformed(snowRoofGeos, brWidth * 0.88, 0.032, hSpan, mTmp);

    // Simple straight wooden handrail posts & side rails inset cleanly from flush snow entries
    const bridgePointAt = (t, lat = 0, yAdd = 0) =>
      new THREE.Vector3(
        THREE.MathUtils.lerp(p0.x, p1.x, t) + rightXZ.x * lat,
        deckY + yAdd,
        THREE.MathUtils.lerp(p0.z, p1.z, t) + rightXZ.z * lat
      );

    const railH = 0.14;
    for (const side of [-1, 1]) {
      const lat = side * (hw - 0.014);
      for (let k = 0; k < 5; k++) {
        const t = 0.06 + (k / 4) * 0.88;
        addCylinderBetween(
          woodGeos,
          bridgePointAt(t, lat, -0.02),
          bridgePointAt(t, lat, railH),
          0.013,
          0.013,
          4,
          bridgeWoodCol
        );
      }
      addCylinderBetween(
        woodGeos,
        bridgePointAt(0.06, lat, railH),
        bridgePointAt(0.94, lat, railH),
        0.012,
        0.012,
        4,
        bridgeWoodCol
      );
    }
  }

  // --- 4. Super-Simple Waiting Cars on Slavsko Dirt/Gravel Road near Center Bottom ---
  const winterCarGeos = [];
  const winterCarDarkGeos = [];
  const winterCarHeadlightGeos = [];
  const carColor = new THREE.Color();
  const carsList = landmarksData.cars || [];
  for (let carIdx = 0; carIdx < carsList.length; carIdx++) {
    const car = carsList[carIdx];
    const isWinterOnlyCar = carIdx === 1 || carIdx === 2;
    const [cx, , cz] = car.pos;
    const yaw = car.yaw || 0;
    const L = car.length_u || 0.45;
    const W = car.width_u || 0.19;
    const H = car.height_u || 0.18;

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
    const carMat = new THREE.Matrix4().compose(
      new THREE.Vector3(cx, groundY, cz),
      qRot.setFromEuler(eul),
      sOne
    );

    const addCarPart = (list, lx, ly, lz, pw, ph, pd, colored = false) => {
      mTmp.makeTranslation(lx, ly, lz);
      mTmp.premultiply(carMat);
      if (colored) {
        addColoredBoxTransformed(list, pw, ph, pd, carColor, mTmp);
      } else {
        addBoxTransformed(list, pw, ph, pd, mTmp);
      }
    };

    const bodyTarget = isWinterOnlyCar ? winterCarGeos : carGeos;
    const darkTarget = isWinterOnlyCar ? winterCarDarkGeos : darkGeos;
    const headTarget = isWinterOnlyCar ? winterCarHeadlightGeos : windowGeos;

    carColor.set(car.color || '#4a5d42');
    // Lower body + slightly set-back cabin along local +Z forward
    addCarPart(bodyTarget, 0, H * 0.42, 0, W, H * 0.48, L, true);
    addCarPart(bodyTarget, 0, H * 0.80, -L * 0.07, W * 0.88, H * 0.38, L * 0.54, true);

    // Dark cabin glass band + 4 simple wheel blocks
    addCarPart(darkTarget, 0, H * 0.78, -L * 0.07, W * 0.90, H * 0.24, L * 0.50);
    const wheelR = H * 0.36;
    for (const sx of [-1, 1]) {
      for (const sz of [-1, 1]) {
        addCarPart(darkTarget, sx * (W * 0.46), wheelR * 0.44, sz * (L * 0.31), W * 0.14, wheelR, wheelR * 1.15);
      }
    }

    // Light dusting of snow on car roof + hood
    addCarPart(snowRoofGeos, 0, H * 1.005, -L * 0.07, W * 0.82, 0.018, L * 0.48);

    // Tiny warm headlight dots on front (+Z) grille
    for (const sx of [-1, 1]) {
      addCarPart(headTarget, sx * (W * 0.32), H * 0.44, L * 0.505, W * 0.18, H * 0.14, 0.015);
    }
  }

  // Build merged static meshes
  let woodMesh = null;
  if (woodGeos.length > 0) {
    const woodMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      vertexColors: true,
      roughness: 0.86,
      metalness: 0.02,
    });
    woodMesh = new THREE.Mesh(mergeColoredGeometriesList(woodGeos), woodMat);
    woodMesh.castShadow = true;
    woodMesh.receiveShadow = true;
    group.add(woodMesh);
  }

  let darkMat = null;
  let darkMesh = null;
  if (darkGeos.length > 0) {
    darkMat = new THREE.MeshStandardMaterial({
      color: 0x2d2926,
      roughness: 0.88,
      metalness: 0.12,
    });
    darkMesh = new THREE.Mesh(mergeGeometriesList(darkGeos), darkMat);
    darkMesh.castShadow = true;
    darkMesh.receiveShadow = true;
    group.add(darkMesh);
  }

  let snowRoofMesh = null;
  if (snowRoofGeos.length > 0) {
    const snowRoofMat = new THREE.MeshStandardMaterial({
      color: 0xf1f6fc,
      roughness: 0.62,
      metalness: 0.02,
    });
    snowRoofMesh = new THREE.Mesh(mergeGeometriesList(snowRoofGeos), snowRoofMat);
    snowRoofMesh.castShadow = true;
    snowRoofMesh.receiveShadow = true;
    group.add(snowRoofMesh);
  }

  let windowMat = null;
  let windowMesh = null;
  if (windowGeos.length > 0) {
    windowMat = new THREE.MeshStandardMaterial({
      color: 0xffd794,
      emissive: 0xe89b2d,
      emissiveIntensity: 0.45,
      roughness: 0.3,
    });
    windowMesh = new THREE.Mesh(mergeGeometriesList(windowGeos), windowMat);
    group.add(windowMesh);
  }

  if (towerGeos.length > 0) {
    const towerMat = metalMat || new THREE.MeshStandardMaterial({
      color: 0x808992,
      roughness: 0.62,
      metalness: 0.45,
    });
    const towerMesh = new THREE.Mesh(mergeGeometriesList(towerGeos), towerMat);
    towerMesh.castShadow = true;
    towerMesh.receiveShadow = true;
    group.add(towerMesh);
  }

  if (antennaGeos.length > 0) {
    const antMat = new THREE.MeshStandardMaterial({
      color: 0xcbd2da,
      roughness: 0.45,
      metalness: 0.2,
    });
    const antMesh = new THREE.Mesh(mergeGeometriesList(antennaGeos), antMat);
    antMesh.castShadow = true;
    group.add(antMesh);
  }

  let carMat = null;
  if (carGeos.length > 0) {
    carMat = new THREE.MeshStandardMaterial({
      vertexColors: true,
      roughness: 0.48,
      metalness: 0.22,
      flatShading: true,
    });
    const carMesh = new THREE.Mesh(mergeColoredGeometriesList(carGeos), carMat);
    carMesh.castShadow = true;
    carMesh.receiveShadow = true;
    group.add(carMesh);
  }

  const winterCarsGroup = new THREE.Group();
  winterCarsGroup.name = 'WinterOnlyCars';
  if (winterCarGeos.length > 0 && carMat) {
    const wCarMesh = new THREE.Mesh(mergeColoredGeometriesList(winterCarGeos), carMat);
    wCarMesh.castShadow = true;
    wCarMesh.receiveShadow = true;
    winterCarsGroup.add(wCarMesh);
  }
  if (winterCarDarkGeos.length > 0 && darkMat) {
    const wDarkMesh = new THREE.Mesh(mergeGeometriesList(winterCarDarkGeos), darkMat);
    wDarkMesh.castShadow = true;
    wDarkMesh.receiveShadow = true;
    winterCarsGroup.add(wDarkMesh);
  }
  if (winterCarHeadlightGeos.length > 0 && windowMat) {
    const wHeadMesh = new THREE.Mesh(mergeGeometriesList(winterCarHeadlightGeos), windowMat);
    winterCarsGroup.add(wHeadMesh);
  }
  group.add(winterCarsGroup);

  let streamMat = null;
  if (landmarksData.stream) {
    const res = buildStreamMesh(landmarksData.stream, sampleTerrainY);
    if (res.mesh) {
      group.add(res.mesh);
      streamMat = res.mat;
    }
  }

  let smokeMat = null;
  let smokeMesh = null;
  if (chimneyOrigins.length > 0) {
    const res = buildChimneySmokeMesh(chimneyOrigins);
    if (res.mesh) {
      group.add(res.mesh);
      smokeMesh = res.mesh;
      smokeMat = res.mat;
    }
  }

  function updateLandmarks(elapsedSec) {
    if (streamMat) {
      streamMat.uniforms.uTime.value = elapsedSec;
    }
    if (smokeMat) {
      smokeMat.uniforms.uTime.value = elapsedSec;
    }
    if (group.userData.beaconMat) {
      const pulse = 0.7 + 1.3 * Math.max(0, Math.sin(elapsedSec * 2.8));
      group.userData.beaconMat.emissiveIntensity = pulse;
    }
  }

  function setNightGlow(intensity) {
    if (windowMat) {
      windowMat.emissiveIntensity = intensity;
    }
  }

  function setTimeColors(fogColor, tintColor) {
    if (streamMat) {
      if (fogColor) streamMat.uniforms.uFogColor.value.copy(fogColor);
      if (tintColor) streamMat.uniforms.uTint.value.copy(tintColor);
    }
    if (smokeMat) {
      if (fogColor) smokeMat.uniforms.uFogColor.value.copy(fogColor);
      if (tintColor) smokeMat.uniforms.uTint.value.copy(tintColor);
    }
  }

  function setSnowVisible(visible) {
    if (snowRoofMesh) snowRoofMesh.visible = Boolean(visible);
  }

  function setSeason(season) {
    const isSummer = season === 'summer';
    if (smokeMesh) smokeMesh.visible = !isSummer;
    winterCarsGroup.visible = !isSummer;
  }

  // Experimental sleigher helper: collapse vertex positions of a single struck hut (no-op when disabled)
  function hideHut(hutIdx) {
    if (!enableExpHutBreak) return;
    const rng = hutVertRanges[hutIdx];
    if (!rng) return;
    const zeroRange = (mesh, pair) => {
      if (!mesh || !pair || pair[1] <= pair[0]) return;
      const posAttr = mesh.geometry.attributes.position;
      posAttr.array.fill(0, pair[0] * 3, pair[1] * 3);
      posAttr.needsUpdate = true;
    };
    zeroRange(woodMesh, rng.wood);
    zeroRange(darkMesh, rng.dark);
    zeroRange(snowRoofMesh, rng.snow);
    zeroRange(windowMesh, rng.win);
  }

  return { group, updateLandmarks, setNightGlow, setTimeColors, setSnowVisible, setSeason, hideHut };
}
