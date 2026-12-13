import * as THREE from 'three';
import { DEFAULT_HOUSE_FLAGS, HOUSE_FLAGS, resolveHousesData } from './housesConfig.js';

export const HOUSE_WOOD_PALETTE = ['#563d2b', '#4d3727', '#5f4430', '#483426'].map(
  (hex) => new THREE.Color(hex)
);
const HUT_STONE_COL = new THREE.Color('#3d3834');
const HUT_DOOR_COL = new THREE.Color('#2e2118');

export function mergeGeometriesList(geos) {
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

export function mergeColoredGeometriesList(geos) {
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

export function colorizeGeo(geo, colorObj) {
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

export function addColoredBoxTransformed(list, w, h, d, colorObj, mat4) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.applyMatrix4(mat4);
  colorizeGeo(g, colorObj);
  list.push(g);
}

export function addBoxTransformed(list, w, h, d, mat4, colorObj = null) {
  const g = new THREE.BoxGeometry(w, h, d);
  g.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(g, colorObj);
  list.push(g);
}

function addGablePrism(list, len, wid, rise, baseY, mat4, colorObj = null) {
  const hl = len * 0.5;
  const hw = wid * 0.5;
  const topY = baseY + rise;
  const verts = new Float32Array([
    -hl, baseY, hw, -hl, topY, 0, -hl, baseY, -hw,
    hl, baseY, -hw, hl, topY, 0, hl, baseY, hw,
  ]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
  g.computeVertexNormals();
  g.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(g, colorObj);
  list.push(g);
}

function addPulledCornerWallInfill(list, halfL, halfW, baseY, yMid, yCorner, mat4, colorObj = null) {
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
      ax, baseY, az, bx, baseY, bz, bx, byTop, bz,
      ax, baseY, az, bx, byTop, bz, ax, ayTop, az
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
    verts.push(0, yCenterTop, 0, ax, aTop, az, bx, bTop, bz);
    verts.push(0, yCenterBot, 0, bx, bBot, bz, ax, aBot, az);
    verts.push(
      ax, aBot, az, bx, bBot, bz, bx, bTop, bz,
      ax, aBot, az, bx, bTop, bz, ax, aTop, az
    );
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(verts, 3));
  g.computeVertexNormals();
  g.applyMatrix4(mat4);
  if (colorObj) colorizeGeo(g, colorObj);
  list.push(g);
}

export function addCylinderBetween(list, a, b, rBot, rTop, segs = 5, colorObj = null) {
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

const _qRot = new THREE.Quaternion();
const _sOne = new THREE.Vector3(1, 1, 1);
const _mTmp = new THREE.Matrix4();
const _eul = new THREE.Euler();
const _yAxis = new THREE.Vector3(0, 1, 0);
const _hutWoodCol = new THREE.Color();
const _hutFasciaCol = new THREE.Color();

/**
 * Appends procedural geometry for one house into the target geometry lists.
 * When `localOrigin` is true, vertices are emitted around (0, 0, 0) with yaw 0
 * so a parent THREE.Group can hold the world transform.
 */
export function appendHouseGeometry(hut, hutIdx, targets, { localOrigin = false, sampleTerrainY = null } = {}) {
  const { woodGeos, darkGeos, snowRoofGeos, windowGeos, chimneyOrigins = null } = targets;
  const [hx, rawY, hz] = hut.pos;
  const hy = typeof sampleTerrainY === 'function'
    ? sampleTerrainY(hx, hz) + (hut.groundOffset || 0)
    : rawY;
  const L = hut.length;
  const W = hut.width;
  const H = hut.height;
  const yaw = hut.rotation || 0;
  const hasFoundation = hut.foundation !== false;
  const hasLights = hut.lights !== false;
  const hasSmoke = hut.smoke !== false;
  const winTarget = hasLights ? windowGeos : darkGeos;

  if (hut.wallColor) {
    _hutWoodCol.set(hut.wallColor);
  } else {
    _hutWoodCol.copy(HOUSE_WOOD_PALETTE[hutIdx % HOUSE_WOOD_PALETTE.length]);
  }
  _hutFasciaCol.copy(_hutWoodCol).multiplyScalar(0.86);

  const hutMat = new THREE.Matrix4();
  if (!localOrigin) {
    hutMat.compose(
      new THREE.Vector3(hx, hy, hz),
      _qRot.setFromAxisAngle(_yAxis, yaw),
      _sOne
    );
  }

  const addLocalBox = (targetList, lx, ly, lz, bw, bh, bd, rx = 0, ry = 0, rz = 0, colorObj = null) => {
    _eul.set(rx, ry, rz, 'YXZ');
    _mTmp.compose(new THREE.Vector3(lx, ly, lz), new THREE.Quaternion().setFromEuler(_eul), _sOne);
    if (!localOrigin) _mTmp.premultiply(hutMat);
    addBoxTransformed(targetList, bw, bh, bd, _mTmp, colorObj);
  };

  if (hut.geometry === 'inverted_station') {
    if (hasFoundation) {
      addLocalBox(woodGeos, 0, -0.24, 0, L * 1.02, 0.58, W * 1.02, 0, 0, 0, HUT_STONE_COL);
    }
    addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, _hutWoodCol);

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

    addPulledCornerWallInfill(woodGeos, wallHL, wallHW, H + 0.02, yWallMid, yWallCorner, hutMat, _hutWoodCol);
    addPulledCornerRoofSlab(woodGeos, roofHL, roofHW, eaveBaseY - 0.01, hCorner, hCenter, 0.045, hutMat, _hutFasciaCol);
    addPulledCornerRoofSlab(snowRoofGeos, roofHL * 1.03, roofHW * 1.03, eaveBaseY + 0.032, hCorner, hCenter, 0.058, hutMat);

    const annexW = 0.46;
    const annexH = 0.36;
    const annexD = W * 0.72;
    const ax = L * 0.48 + annexW * 0.5 - 0.03;
    const az = -W * 0.08;
    const annexPitch = 0.26;
    const annexSlopeLen = (annexW + 0.12) / Math.cos(annexPitch);
    const annexRoofY = annexH + 0.05;
    if (hasFoundation) {
      addLocalBox(woodGeos, ax, -0.22, az, annexW * 1.04, 0.56, annexD * 1.04, 0, 0, 0, HUT_STONE_COL);
    }
    addLocalBox(woodGeos, ax, annexH * 0.5 + 0.03, az, annexW, annexH, annexD, 0, 0, 0, _hutWoodCol);
    addLocalBox(woodGeos, ax + 0.02, annexRoofY, az, annexSlopeLen, 0.036, annexD * 1.12, 0, 0, -annexPitch, _hutFasciaCol);
    addLocalBox(snowRoofGeos, ax + 0.02, annexRoofY + 0.036, az, annexSlopeLen * 1.04, 0.05, annexD * 1.14, 0, 0, -annexPitch);

    const uWinY = H * 0.68 + 0.03;
    for (const wx of [-L * 0.31, -L * 0.15]) {
      addLocalBox(winTarget, wx, uWinY, W * 0.485, 0.17, 0.14, 0.02);
    }
    for (const wx of [L * 0.11, L * 0.24, L * 0.37]) {
      addLocalBox(winTarget, wx, uWinY, W * 0.485, 0.11, 0.11, 0.02);
    }
    for (const wx of [-L * 0.28, 0, L * 0.28]) {
      addLocalBox(winTarget, wx, uWinY, -W * 0.485, 0.15, 0.13, 0.02);
    }
    addLocalBox(woodGeos, -L * 0.25, H * 0.26 + 0.03, W * 0.485, 0.38, H * 0.46, 0.03, 0, 0, 0, HUT_DOOR_COL);
    addLocalBox(woodGeos, ax, annexH * 0.38 + 0.03, az + annexD * 0.505, 0.14, annexH * 0.68, 0.025, 0, 0, 0, HUT_DOOR_COL);

    const chX = L * 0.24;
    const chZ = -W * 0.20;
    const au = Math.abs(chX) / roofHL;
    const av = Math.abs(chZ) / roofHW;
    const roofSurfY = eaveBaseY + (1.0 - Math.max(au, av)) * hCenter + Math.min(au, av) * hCorner;
    const chY = roofSurfY + 0.16;
    addLocalBox(darkGeos, chX, chY, chZ, 0.065, 0.28, 0.065);
    if (hasSmoke && chimneyOrigins) {
      const origin = new THREE.Vector3(chX, chY + 0.16, chZ);
      if (!localOrigin) origin.applyMatrix4(hutMat);
      chimneyOrigins.push(origin);
    }
    return;
  }

  if (hasFoundation) {
    addLocalBox(woodGeos, 0, -0.22, 0, L * 1.02, 0.56, W * 1.02, 0, 0, 0, HUT_STONE_COL);
  }
  addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, _hutWoodCol);

  const pitchRad = 0.50;
  const slopeRun = W * 0.62;
  const halfRise = Math.sin(pitchRad) * slopeRun * 0.5;
  const slopeOffsetZ = Math.cos(pitchRad) * slopeRun * 0.5;
  const eaveY = H + 0.02 + halfRise;
  addGablePrism(woodGeos, L * 0.96, W * 0.96, halfRise * 1.9, H + 0.02, hutMat, _hutWoodCol);

  addLocalBox(woodGeos, 0, eaveY, -slopeOffsetZ, L * 1.12, 0.04, slopeRun, -pitchRad, 0, 0, _hutFasciaCol);
  addLocalBox(woodGeos, 0, eaveY, slopeOffsetZ, L * 1.12, 0.04, slopeRun, pitchRad, 0, 0, _hutFasciaCol);

  addLocalBox(snowRoofGeos, 0, eaveY + 0.038, -slopeOffsetZ, L * 1.14, 0.055, slopeRun * 1.04, -pitchRad, 0, 0);
  addLocalBox(snowRoofGeos, 0, eaveY + 0.038, slopeOffsetZ, L * 1.14, 0.055, slopeRun * 1.04, pitchRad, 0, 0);
  addLocalBox(snowRoofGeos, 0, H + 0.05 + halfRise * 2.0, 0, L * 1.14, 0.055, 0.10);

  const winW = Math.min(0.18, L * 0.22);
  const winH = Math.min(0.16, H * 0.34);
  const winY = H * 0.55 + 0.03;
  const nWin = L > 1.1 ? 2 : 1;
  for (let k = 0; k < nWin; k++) {
    const wx = nWin === 1 ? L * 0.18 : (k === 0 ? -L * 0.24 : L * 0.24);
    addLocalBox(winTarget, wx, winY, W * 0.485, winW, winH, 0.02);
    addLocalBox(winTarget, wx, winY, -W * 0.485, winW, winH, 0.02);
  }
  const doorX = nWin === 2 ? 0 : -L * 0.18;
  addLocalBox(woodGeos, doorX, H * 0.34 + 0.03, W * 0.485, Math.min(0.16, L * 0.18), H * 0.58, 0.025, 0, 0, 0, HUT_DOOR_COL);

  const chX = L * 0.22;
  const chY = eaveY + halfRise + 0.10;
  const chZ = -W * 0.14;
  addLocalBox(darkGeos, chX, chY, chZ, 0.065, 0.28, 0.065);
  if (hasSmoke && chimneyOrigins) {
    const origin = new THREE.Vector3(chX, chY + 0.16, chZ);
    if (!localOrigin) origin.applyMatrix4(hutMat);
    chimneyOrigins.push(origin);
  }
}

export function createHouseMaterials() {
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.02,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x2d2926,
    roughness: 0.88,
    metalness: 0.12,
  });
  const snowRoofMat = new THREE.MeshStandardMaterial({
    color: 0xf1f6fc,
    roughness: 0.62,
    metalness: 0.02,
  });
  const windowMat = new THREE.MeshStandardMaterial({
    color: 0xffd794,
    emissive: 0xe89b2d,
    emissiveIntensity: 0.45,
    roughness: 0.3,
  });

  return {
    woodMat,
    darkMat,
    snowRoofMat,
    windowMat,
    setNightGlow(intensity) {
      windowMat.emissiveIntensity = intensity;
    },
    setSnowVisible(visible) {
      snowRoofMat.visible = Boolean(visible);
    },
    dispose() {
      woodMat.dispose();
      darkMat.dispose();
      snowRoofMat.dispose();
      windowMat.dispose();
    },
  };
}

function populateHouseGroup(group, house, houseIdx, sharedMats, snowVisible = true) {
  const woodGeos = [];
  const darkGeos = [];
  const snowRoofGeos = [];
  const windowGeos = [];

  appendHouseGeometry(
    house,
    houseIdx,
    { woodGeos, darkGeos, snowRoofGeos, windowGeos },
    { localOrigin: true }
  );

  const tagMesh = (mesh, role) => {
    mesh.userData.houseId = house.id;
    mesh.userData.houseRole = role;
    return mesh;
  };

  if (woodGeos.length > 0) {
    const m = tagMesh(new THREE.Mesh(mergeColoredGeometriesList(woodGeos), sharedMats.woodMat), 'wood');
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (darkGeos.length > 0) {
    const m = tagMesh(new THREE.Mesh(mergeGeometriesList(darkGeos), sharedMats.darkMat), 'dark');
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (snowRoofGeos.length > 0) {
    const m = tagMesh(new THREE.Mesh(mergeGeometriesList(snowRoofGeos), sharedMats.snowRoofMat), 'snowRoof');
    m.castShadow = true;
    m.receiveShadow = true;
    m.visible = Boolean(snowVisible);
    group.add(m);
  }
  if (windowGeos.length > 0) {
    const m = tagMesh(new THREE.Mesh(mergeGeometriesList(windowGeos), sharedMats.windowMat), 'window');
    group.add(m);
  }

  for (const g of woodGeos) g.dispose();
  for (const g of darkGeos) g.dispose();
  for (const g of snowRoofGeos) g.dispose();
  for (const g of windowGeos) g.dispose();
}

export function buildSingleHouseGroup(house, houseIdx, sharedMats, snowVisible = true) {
  const group = new THREE.Group();
  group.name = `House_${house.id}`;
  group.userData.houseId = house.id;
  group.position.set(house.pos[0], house.pos[1], house.pos[2]);
  group.rotation.y = house.rotation || 0;
  populateHouseGroup(group, house, houseIdx, sharedMats, snowVisible);
  return group;
}

function disposeGroupChildren(group) {
  while (group.children.length > 0) {
    const child = group.children[group.children.length - 1];
    group.remove(child);
    if (child.geometry) child.geometry.dispose();
  }
}

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function approxEq(a, b, eps = 0.005) {
  return Math.abs((Number(a) || 0) - (Number(b) || 0)) <= eps;
}

/**
 * Manages individual editable house groups in editor mode while keeping
 * `houses.json` schema fidelity and live shadow/night-glow integration.
 */
export function createEditableHousesManager({ housesConfig, sampleTerrainY, shadowCtrl = null }) {
  const group = new THREE.Group();
  group.name = 'EditableHouses';

  const sharedMats = createHouseMaterials();
  if (shadowCtrl) {
    shadowCtrl.attachToMaterial(sharedMats.woodMat, { normalBias: 0.015, depthBias: -0.00010 });
    shadowCtrl.attachToMaterial(sharedMats.darkMat, { normalBias: 0.015, depthBias: -0.00010 });
    shadowCtrl.attachToMaterial(sharedMats.snowRoofMat, { normalBias: 0.015, depthBias: -0.00010 });
  }

  const baseConfig = structuredClone(housesConfig || { version: 1, models: {}, houses: [] });
  const models = baseConfig.models || {};
  const defaultModel = baseConfig.defaultModel || Object.keys(models)[0] || 'carpathian_hut';
  const rawList = Array.isArray(baseConfig.houses) ? baseConfig.houses : [];

  const entriesById = new Map();
  let snowVisible = true;
  let selectedId = null;

  // Subtle selection highlight wireframe box
  const selBoxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
  const selBoxMat = new THREE.LineBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.92,
    depthTest: true,
  });
  const selectionBox = new THREE.LineSegments(selBoxGeo, selBoxMat);
  selectionBox.visible = false;
  selectionBox.renderOrder = 10;
  group.add(selectionBox);

  function resolveSingle(raw) {
    const res = resolveHousesData(
      { version: 1, defaultModel, models, houses: [raw] },
      sampleTerrainY
    );
    return res.allHouses[0] || null;
  }

  function updateSelectionBox() {
    if (!selectedId) {
      selectionBox.visible = false;
      return;
    }
    const entry = entriesById.get(selectedId);
    if (!entry || entry.resolved.disabled) {
      selectionBox.visible = false;
      return;
    }
    const h = entry.resolved;
    const pad = 0.12;
    const boxH = h.height + 0.45;
    selectionBox.visible = true;
    selectionBox.position.set(entry.group.position.x, entry.group.position.y + boxH * 0.46, entry.group.position.z);
    selectionBox.rotation.y = entry.group.rotation.y;
    selectionBox.scale.set(
      (h.length + pad) * entry.group.scale.x,
      boxH * entry.group.scale.y,
      (h.width + pad) * entry.group.scale.z
    );
  }

  rawList.forEach((raw, idx) => {
    const resolved = resolveSingle(raw);
    if (!resolved) return;
    const houseGroup = buildSingleHouseGroup(resolved, idx, sharedMats, snowVisible);
    houseGroup.visible = !resolved.disabled;
    group.add(houseGroup);
    entriesById.set(resolved.id, { raw, resolved, group: houseGroup, idx });
  });

  function getRaycastMeshes() {
    const meshes = [];
    for (const entry of entriesById.values()) {
      if (entry.resolved.disabled || !entry.group.visible) continue;
      for (const child of entry.group.children) {
        if (child.isMesh) meshes.push(child);
      }
    }
    return meshes;
  }

  function getHouseById(id) {
    return entriesById.get(id) || null;
  }

  function getResolvedByIdMap() {
    const map = new Map();
    for (const [id, entry] of entriesById.entries()) {
      map.set(id, entry.resolved);
    }
    return map;
  }

  function getAllRawHouses() {
    return rawList;
  }

  function setSelectedHouse(id) {
    selectedId = id && entriesById.has(id) ? id : null;
    updateSelectionBox();
  }

  function rebuildHouse(oldId, nextRaw) {
    const entry = entriesById.get(oldId);
    if (!entry) return null;
    const newId = nextRaw.id || oldId;
    if (newId !== oldId && entriesById.has(newId)) {
      return null;
    }
    const resolved = resolveSingle(nextRaw);
    if (!resolved) return null;

    const rawIdx = rawList.indexOf(entry.raw);
    if (rawIdx >= 0) rawList[rawIdx] = nextRaw;

    entry.raw = nextRaw;
    entry.resolved = resolved;
    entry.group.name = `House_${resolved.id}`;
    entry.group.userData.houseId = resolved.id;
    entry.group.position.set(resolved.pos[0], resolved.pos[1], resolved.pos[2]);
    entry.group.rotation.y = resolved.rotation || 0;
    entry.group.scale.set(1, 1, 1);
    entry.group.visible = !resolved.disabled;

    disposeGroupChildren(entry.group);
    populateHouseGroup(entry.group, resolved, entry.idx, sharedMats, snowVisible);

    if (newId !== oldId) {
      entriesById.delete(oldId);
      entriesById.set(newId, entry);
      if (selectedId === oldId) selectedId = newId;
    }
    updateSelectionBox();
    return entry;
  }

  function addHouse(rawHouse) {
    if (!rawHouse?.id || entriesById.has(rawHouse.id)) return null;
    const resolved = resolveSingle(rawHouse);
    if (!resolved) return null;
    const idx = rawList.length;
    rawList.push(rawHouse);
    const houseGroup = buildSingleHouseGroup(resolved, idx, sharedMats, snowVisible);
    houseGroup.visible = !resolved.disabled;
    group.add(houseGroup);
    const entry = { raw: rawHouse, resolved, group: houseGroup, idx };
    entriesById.set(resolved.id, entry);
    return entry;
  }

  function removeHouse(id) {
    const entry = entriesById.get(id);
    if (!entry) return false;
    const rawIdx = rawList.indexOf(entry.raw);
    if (rawIdx >= 0) rawList.splice(rawIdx, 1);
    group.remove(entry.group);
    disposeGroupChildren(entry.group);
    entriesById.delete(id);
    if (selectedId === id) {
      selectedId = null;
      updateSelectionBox();
    }
    return true;
  }

  function setSnowVisible(visible) {
    snowVisible = Boolean(visible);
    for (const entry of entriesById.values()) {
      for (const child of entry.group.children) {
        if (child.userData.houseRole === 'snowRoof') {
          child.visible = snowVisible;
        }
      }
    }
  }

  function sanitizeRawHouseForExport(raw) {
    const modelId = raw.model || defaultModel;
    const model = models[modelId] || {};
    const defaults = model.defaults || {};
    const defSize = Array.isArray(defaults.size) ? defaults.size : [0.9, 0.6, 0.42];
    const defFlags = Number.isInteger(defaults.flags) ? defaults.flags : DEFAULT_HOUSE_FLAGS;

    const out = { id: raw.id };
    if (raw.model && raw.model !== defaultModel) {
      out.model = raw.model;
    }

    const x = round2(raw.pos?.[0] ?? 0);
    const z = round2(raw.pos?.[1] ?? 0);
    const gOff = round2(raw.pos?.[2] ?? 0);
    out.pos = Math.abs(gOff) > 0.004 ? [x, z, gOff] : [x, z];

    const rot = round2(raw.rot ?? 0);
    if (Math.abs(rot) > 0.004) {
      out.rot = rot;
    }

    if (Array.isArray(raw.size) && raw.size.length >= 2) {
      const l = round2(raw.size[0]);
      const w = round2(raw.size[1]);
      const h = raw.size[2] !== undefined ? round2(raw.size[2]) : round2(defSize[2]);
      const sameLW = approxEq(l, defSize[0]) && approxEq(w, defSize[1]);
      const sameH = approxEq(h, defSize[2]);
      if (!sameLW || !sameH) {
        out.size = sameH ? [l, w] : [l, w, h];
      }
    }

    if (typeof raw.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.color)) {
      if (!defaults.color || raw.color.toLowerCase() !== defaults.color.toLowerCase()) {
        out.color = raw.color;
      }
    }

    if (Number.isInteger(raw.flags) && raw.flags >= 0 && raw.flags !== defFlags) {
      out.flags = raw.flags;
    }
    if (raw.disabled) {
      out.disabled = true;
    }
    if (Number.isInteger(raw.osm_id) && raw.osm_id > 0) {
      out.osm_id = raw.osm_id;
    }
    if (typeof raw.note === 'string' && raw.note.trim().length > 0) {
      out.note = raw.note.trim();
    }
    return out;
  }

  function exportConfig() {
    return {
      $schema: '../../schemas/houses.schema.json',
      version: 1,
      units: baseConfig.units || 'world_units (1 unit = 10m)',
      defaultModel,
      models: structuredClone(models),
      houses: rawList.map(sanitizeRawHouseForExport),
    };
  }

  return {
    group,
    getRaycastMeshes,
    getHouseById,
    getResolvedByIdMap,
    getAllRawHouses,
    getModels: () => models,
    getDefaultModel: () => defaultModel,
    setSelectedHouse,
    updateSelectionBox,
    rebuildHouse,
    addHouse,
    removeHouse,
    setNightGlow: sharedMats.setNightGlow,
    setSnowVisible,
    setSeason() {},
    exportConfig,
    HOUSE_FLAGS,
    DEFAULT_HOUSE_FLAGS,
  };
}
