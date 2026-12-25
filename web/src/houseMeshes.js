import * as THREE from 'three';
import {
  DEFAULT_HOUSE_FLAGS,
  HOUSE_FLAGS,
  WINDOW_LIGHT_ON_MIN_H,
  resolveHousesData,
  rollHouseLightOnHour,
} from './housesConfig.js';
import {
  HUT_DOOR_COL,
  HUT_SLATE_COL,
  HUT_STONE_COL,
  STATION_TRIM_COL,
  addFoundation,
  addParametricWalls,
  buildCenterHillHotel,
  buildGableHut,
  buildMedicalContainer,
  buildMultiGableLodge,
  buildNorthOperatorCabin,
  buildOrientedGableGeo,
  buildPorchLodge,
  buildShedKiosk,
  clamp,
  computeSlopeContext,
  resolveDoorSide,
} from './houseBuilders.js';

export const HOUSE_WOOD_PALETTE = ['#563d2b', '#4d3727', '#5f4430', '#483426'].map(
  (hex) => new THREE.Color(hex)
);
const STATION_BURGUNDY_COL = new THREE.Color('#5e2422');
const STATION_DOOR_COL = new THREE.Color('#2e1714');
const SUMMIT_PLANK_COL = new THREE.Color('#7d6f63');
const SUMMIT_RED_COL = new THREE.Color('#6e2d31');
const SUMMIT_WHITE_WALL_COL = new THREE.Color('#d2cdc4');
const SUMMIT_DARK_GABLE_COL = new THREE.Color('#2c2825');
const SUMMIT_ROOF_SLATE_COL = new THREE.Color('#8c847c');
const SUMMIT_UNDER_COL = new THREE.Color('#26221f');
const WINDOW_UNLIT_COLOR = 0x262c34;
const WINDOW_EMISSIVE_COLOR = 0xe89b2d;

export function mergeWindowGeometriesList(geos) {
  const out = mergeGeometriesList(geos);
  const lightOn = new Float32Array(out.attributes.position.count);
  let vo = 0;
  for (const g of geos) {
    const c = g.attributes.position.count;
    const attr = g.attributes.aLightOnHour;
    if (attr) {
      lightOn.set(attr.array, vo);
    } else {
      lightOn.fill(WINDOW_LIGHT_ON_MIN_H, vo, vo + c);
    }
    vo += c;
  }
  out.setAttribute('aLightOnHour', new THREE.BufferAttribute(lightOn, 1));
  return out;
}

function stampLightOnHour(geo, lightOnHour) {
  const n = geo.attributes.position.count;
  const arr = new Float32Array(n);
  arr.fill(lightOnHour);
  geo.setAttribute('aLightOnHour', new THREE.BufferAttribute(arr, 1));
  return geo;
}

export function createBuildingWindowMaterial({ initialTimeH = 20.0, initialGlow = 1.6 } = {}) {
  const mat = new THREE.MeshStandardMaterial({
    color: WINDOW_UNLIT_COLOR,
    emissive: WINDOW_EMISSIVE_COLOR,
    emissiveIntensity: initialGlow,
    roughness: 0.32,
    metalness: 0.14,
  });

  const uWinTimeH = { value: initialTimeH };

  mat.customProgramCacheKey = () => 'building_window_tod_v2';
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uWinTimeH = uWinTimeH;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute float aLightOnHour;
        varying float vLightOnHour;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vLightOnHour = aLightOnHour;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uWinTimeH;
        varying float vLightOnHour;`
      )
      .replace(
        '#include <emissivemap_fragment>',
        `#include <emissivemap_fragment>
        totalEmissiveRadiance *= step(vLightOnHour, uWinTimeH);`
      );
  };

  return {
    mat,
    setNightGlow(intensity, hours) {
      mat.emissiveIntensity = intensity;
      if (Number.isFinite(hours)) {
        uWinTimeH.value = hours;
      }
    },
  };
}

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

function addGablePrism(list, len, wid, rise, baseY, mat4, colorObj = null, centerZ = 0) {
  const hl = len * 0.5;
  const hw = wid * 0.5;
  const topY = baseY + rise;
  const z0 = centerZ - hw;
  const z1 = centerZ + hw;
  const verts = new Float32Array([
    -hl, baseY, z1, -hl, topY, centerZ, -hl, baseY, z0,
    hl, baseY, z0, hl, topY, centerZ, hl, baseY, z1,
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

function addMansardSidesAndGables(list, halfL, halfWBot, halfWTop, yBot, yTop, mat4, slateCol, woodCol) {
  const pushQuad = (ax, ay, az, bx, by, bz, cx, cy, cz, dx, dy, dz, colorObj) => {
    const verts = new Float32Array([
      ax, ay, az, bx, by, bz, cx, cy, cz,
      ax, ay, az, cx, cy, cz, dx, dy, dz,
    ]);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(verts, 3));
    g.computeVertexNormals();
    g.applyMatrix4(mat4);
    if (colorObj) colorizeGeo(g, colorObj);
    list.push(g);
  };

  // +Z and -Z sloped mansard skirts
  pushQuad(-halfL, yBot, halfWBot, halfL, yBot, halfWBot, halfL, yTop, halfWTop, -halfL, yTop, halfWTop, slateCol);
  pushQuad(halfL, yBot, -halfWBot, -halfL, yBot, -halfWBot, -halfL, yTop, -halfWTop, halfL, yTop, -halfWTop, slateCol);
  // +X and -X trapezoidal gable end walls
  pushQuad(halfL, yBot, halfWBot, halfL, yBot, -halfWBot, halfL, yTop, -halfWTop, halfL, yTop, halfWTop, woodCol);
  pushQuad(-halfL, yBot, -halfWBot, -halfL, yBot, halfWBot, -halfL, yTop, halfWTop, -halfL, yTop, -halfWTop, woodCol);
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
const _hutDoorCol = new THREE.Color();

/**
 * Appends procedural geometry for one house into the target geometry lists.
 * When `localOrigin` is true, vertices are emitted around (0, 0, 0) with yaw 0
 * so a parent THREE.Group can hold the world transform.
 */
function appendHouseGeometryInner(hut, hutIdx, targets, { localOrigin = false, sampleTerrainY = null } = {}) {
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
  const foundationStyle = hut.foundationStyle || (hasFoundation ? 'stone' : 'none');
  const hasLights = hut.lights !== false;
  const noWindows = Boolean(hut.noWindows);
  const noChimney = Boolean(hut.noChimney);
  const hasSmoke = hut.smoke !== false && !noChimney;
  const winTarget = hasLights ? windowGeos : darkGeos;

  if (hut.wallColor) {
    _hutWoodCol.set(hut.wallColor);
  } else if (hut.geometry === 'inverted_station') {
    _hutWoodCol.copy(STATION_BURGUNDY_COL);
  } else {
    _hutWoodCol.copy(HOUSE_WOOD_PALETTE[hutIdx % HOUSE_WOOD_PALETTE.length]);
  }
  if (hut.roofColor) {
    _hutFasciaCol.set(hut.roofColor);
  } else {
    _hutFasciaCol.copy(_hutWoodCol).multiplyScalar(0.82);
  }
  if (hut.doorColor) {
    _hutDoorCol.set(hut.doorColor);
  } else if (hut.geometry === 'inverted_station') {
    _hutDoorCol.copy(STATION_DOOR_COL);
  } else {
    _hutDoorCol.copy(HUT_DOOR_COL);
  }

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

  const addLocalGable = (targetList, len, wid, rise, baseY, colorObj, centerX = 0, centerZ = 0, ridgeAlongX = true) => {
    targetList.push(buildOrientedGableGeo(len, wid, rise, baseY, centerX, centerZ, ridgeAlongX, localOrigin ? null : hutMat, colorObj, colorizeGeo));
  };

  const pushChimney = (chX, chY, chZ) => {
    if (!hasSmoke || !chimneyOrigins) return;
    const origin = new THREE.Vector3(chX, chY, chZ);
    if (!localOrigin) origin.applyMatrix4(hutMat);
    chimneyOrigins.push(origin);
  };

  const slope = computeSlopeContext(hut, sampleTerrainY, hy);
  const ctx = {
    hut,
    L,
    W,
    H,
    woodGeos,
    darkGeos,
    snowRoofGeos,
    winTarget,
    wallCol: _hutWoodCol,
    roofCol: _hutFasciaCol,
    doorCol: _hutDoorCol,
    hasFoundation,
    foundationStyle,
    slope,
    hutMat,
    addLocalBox,
    addLocalGable,
    pushChimney,
  };

  if (hut.geometry === 'center_hill_hotel') {
    buildCenterHillHotel(ctx);
    return;
  }
  if (hut.geometry === 'north_operator_cabin') {
    buildNorthOperatorCabin(ctx);
    return;
  }
  if (hut.geometry === 'medical_container') {
    buildMedicalContainer(ctx);
    return;
  }
  if (hut.geometry === 'shed_kiosk') {
    buildShedKiosk(ctx);
    return;
  }
  if (hut.geometry === 'porch_lodge') {
    buildPorchLodge(ctx);
    return;
  }
  if (hut.geometry === 'multi_gable_lodge') {
    buildMultiGableLodge(ctx);
    return;
  }

  if (hut.geometry === 'summit_station') {
    addFoundation(ctx, { halfL: L * 0.46, halfW: W * 0.46, col: SUMMIT_UNDER_COL });

    // Strict non-overlapping split at splitZ between main body and front downhill veranda
    const splitZ = W * 0.16;
    const mainD = splitZ + W * 0.48;
    const mHW = mainD * 0.5;
    const mainZ = (splitZ - W * 0.48) * 0.5;
    addLocalBox(woodGeos, 0, H * 0.5 + 0.03, mainZ, L * 0.96, H, mainD, 0, 0, 0, SUMMIT_WHITE_WALL_COL);

    // Chairlift-facing (-X) door + offset window, and opposite (+X) window (proud of walls)
    const dSide = resolveDoorSide(hut, '-x');
    if (dSide !== 'none') {
      const doorH = clamp(H * 0.68, 0.22, 0.30);
      addLocalBox(woodGeos, -L * 0.48 - 0.008, doorH * 0.5 + 0.03, mainZ + mainD * 0.22, 0.014, doorH, 0.16, 0, 0, 0, _hutDoorCol);
    }
    if (!noWindows) {
      addLocalBox(winTarget, -L * 0.48 - 0.008, H * 0.54 + 0.03, mainZ - mainD * 0.22, 0.014, 0.14, 0.14);
      addLocalBox(winTarget, L * 0.48 + 0.008, H * 0.54 + 0.03, mainZ, 0.014, 0.14, 0.14);
    }

    // Steep corrugated-slate gable roof & dark upper gable triangles (no overlapping ridge/veranda intersection)
    const eaveY = H + 0.03;
    const pitch = 0.86;
    const gableRise = mHW * Math.tan(pitch);
    addGablePrism(woodGeos, L * 0.958, mainD, gableRise, eaveY, hutMat, SUMMIT_DARK_GABLE_COL, mainZ);

    const rearRun = (mHW + 0.06) / Math.cos(pitch);
    const rearOffZ = Math.cos(pitch) * rearRun * 0.5;
    const rearMidY = eaveY + gableRise - Math.sin(pitch) * rearRun * 0.5 + 0.014;
    const frontRun = (mHW - 0.01) / Math.cos(pitch);
    const frontOffZ = Math.cos(pitch) * frontRun * 0.5;
    const frontMidY = eaveY + gableRise - Math.sin(pitch) * frontRun * 0.5 + 0.014;

    const slateCol = hut.roofColor ? _hutFasciaCol : SUMMIT_ROOF_SLATE_COL;
    addLocalBox(woodGeos, 0, rearMidY, mainZ - rearOffZ, L * 1.08, 0.036, rearRun, -pitch, 0, 0, slateCol);
    addLocalBox(woodGeos, 0, frontMidY, mainZ + frontOffZ, L * 1.08, 0.036, frontRun, pitch, 0, 0, slateCol);

    const frontSnowRun = frontRun * 0.94;
    const frontSnowOffZ = Math.cos(pitch) * frontSnowRun * 0.5;
    const frontSnowMidY = eaveY + gableRise - Math.sin(pitch) * frontSnowRun * 0.5 + 0.052;
    addLocalBox(snowRoofGeos, 0, rearMidY + 0.038, mainZ - rearOffZ, L * 1.10, 0.044, rearRun * 1.02, -pitch, 0, 0);
    addLocalBox(snowRoofGeos, 0, frontSnowMidY, mainZ + frontSnowOffZ, L * 1.10, 0.044, frontSnowRun, pitch, 0, 0);

    // Front downhill veranda wing (z in [splitZ, +W * 0.48], flush join with zero side-wall Z-fighting)
    const verD = W * 0.48 - splitZ;
    const verZ = (splitZ + W * 0.48) * 0.5;
    const verH = H * 0.88;
    const lowerH = verH * 0.48;
    const upperH = verH - lowerH;
    addLocalBox(woodGeos, 0, 0.03 + lowerH * 0.5, verZ, L * 0.96, lowerH, verD, 0, 0, 0, SUMMIT_PLANK_COL);
    addLocalBox(woodGeos, 0, 0.03 + lowerH + upperH * 0.5, verZ, L * 0.96, upperH, verD, 0, 0, 0, SUMMIT_RED_COL);
    for (const sx of [-1, 1]) {
      addLocalBox(woodGeos, sx * (L * 0.48 - 0.0275), 0.03 + lowerH * 0.5, W * 0.48 + 0.007, 0.055, lowerH, 0.012, 0, 0, 0, SUMMIT_RED_COL);
    }

    // 3 wide panoramic horizontal windows along the front veranda
    if (!noWindows) {
      const verWinZ = W * 0.48 + 0.008;
      const verWinY = 0.03 + lowerH + upperH * 0.50;
      const verWinH = upperH * 0.72;
      const verWinW = L * 0.25;
      for (const wx of [-L * 0.30, 0, L * 0.30]) {
        addLocalBox(winTarget, wx, verWinY, verWinZ, verWinW, verWinH, 0.014);
      }
    }

    // Clean non-intersecting veranda shed roof connecting from splitZ down to front eave
    const verTopY = eaveY - 0.015;
    const verBotY = 0.03 + verH + 0.015;
    const verSpanZ = W * 0.52 - splitZ;
    const verDropY = verTopY - verBotY;
    const verPitch = Math.atan2(verDropY, verSpanZ);
    const verRun = Math.hypot(verSpanZ, verDropY);
    const verRoofY = (verTopY + verBotY) * 0.5;
    const verRoofZ = splitZ + verSpanZ * 0.5;
    addLocalBox(woodGeos, 0, verRoofY, verRoofZ, L * 1.06, 0.034, verRun, verPitch, 0, 0, SUMMIT_DARK_GABLE_COL);
    addLocalBox(snowRoofGeos, 0, verRoofY + 0.038, verRoofZ + 0.016, L * 1.08, 0.044, Math.max(0.08, verRun - 0.02), verPitch, 0, 0);
    return;
  }

  if (hut.geometry === 'inverted_station') {
    addFoundation(ctx, { halfL: L * 0.50, halfW: W * 0.50 });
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
    addFoundation(ctx, { halfL: annexW * 0.51, halfW: annexD * 0.51, centerX: ax, centerZ: az });
    addLocalBox(woodGeos, ax, annexH * 0.5 + 0.03, az, annexW, annexH, annexD, 0, 0, 0, _hutWoodCol);
    addLocalBox(woodGeos, ax + 0.02, annexRoofY, az, annexSlopeLen, 0.036, annexD * 1.12, 0, 0, -annexPitch, _hutFasciaCol);
    addLocalBox(snowRoofGeos, ax + 0.02, annexRoofY + 0.036, az, annexSlopeLen * 1.04, 0.05, annexD * 1.14, 0, 0, -annexPitch);

    // Light white-frame window backing strips matching real Center Station upper windows
    if (!noWindows) {
      const uWinY = H * 0.68 + 0.03;
      addLocalBox(woodGeos, -L * 0.23, uWinY, W * 0.481, 0.52, 0.17, 0.012, 0, 0, 0, STATION_TRIM_COL);
      for (const wx of [-L * 0.31, -L * 0.15]) {
        addLocalBox(winTarget, wx, uWinY, W * 0.489, 0.15, 0.13, 0.018);
      }
      addLocalBox(woodGeos, L * 0.24, uWinY, W * 0.481, 0.68, 0.14, 0.012, 0, 0, 0, STATION_TRIM_COL);
      for (const wx of [L * 0.11, L * 0.24, L * 0.37]) {
        addLocalBox(winTarget, wx, uWinY, W * 0.489, 0.10, 0.10, 0.018);
      }
      for (const wx of [-L * 0.28, 0, L * 0.28]) {
        addLocalBox(woodGeos, wx, uWinY, -W * 0.481, 0.18, 0.16, 0.012, 0, 0, 0, STATION_TRIM_COL);
        addLocalBox(winTarget, wx, uWinY, -W * 0.489, 0.14, 0.12, 0.018);
      }
    }
    const dSide = resolveDoorSide(hut, '+z');
    if (dSide !== 'none') {
      addLocalBox(woodGeos, -L * 0.25, H * 0.24 + 0.03, W * 0.486, 0.36, H * 0.44, 0.028, 0, 0, 0, _hutDoorCol);
      addLocalBox(woodGeos, ax, annexH * 0.38 + 0.03, az + annexD * 0.505, 0.14, annexH * 0.66, 0.025, 0, 0, 0, _hutDoorCol);
    }

    if (!noChimney) {
      const chX = L * 0.24;
      const chZ = -W * 0.20;
      const au = Math.abs(chX) / roofHL;
      const av = Math.abs(chZ) / roofHW;
      const roofSurfY = eaveBaseY + (1.0 - Math.max(au, av)) * hCenter + Math.min(au, av) * hCorner;
      const chY = roofSurfY + 0.16;
      addLocalBox(darkGeos, chX, chY, chZ, 0.065, 0.28, 0.065);
      pushChimney(chX, chY + 0.16, chZ);
    }
    return;
  }

  const addGableRoofAndChimney = ({
    pitchRad = 0.50,
    slopeRun = W * 0.5 + 0.075,
    fasciaCol = _hutFasciaCol,
    gableRiseScale = 1.9,
    overhangL = L * 0.96 + 0.15,
    snowOverhangL = L * 0.96 + 0.18,
  } = {}) => {
    const run = slopeRun / Math.cos(pitchRad);
    const halfRise = Math.sin(pitchRad) * run * 0.5;
    const slopeOffsetZ = Math.cos(pitchRad) * run * 0.5;
    const eaveY = H + 0.02 + halfRise;
    addGablePrism(woodGeos, L * 0.96, W * 0.96, halfRise * gableRiseScale, H + 0.02, hutMat, _hutWoodCol);

    addLocalBox(woodGeos, 0, eaveY, -slopeOffsetZ, overhangL, 0.036, run, -pitchRad, 0, 0, fasciaCol);
    addLocalBox(woodGeos, 0, eaveY, slopeOffsetZ, overhangL, 0.036, run, pitchRad, 0, 0, fasciaCol);

    addLocalBox(snowRoofGeos, 0, eaveY + 0.036, -slopeOffsetZ, snowOverhangL, 0.052, run * 1.03, -pitchRad, 0, 0);
    addLocalBox(snowRoofGeos, 0, eaveY + 0.036, slopeOffsetZ, snowOverhangL, 0.052, run * 1.03, pitchRad, 0, 0);
    addLocalBox(snowRoofGeos, 0, H + 0.05 + halfRise * 2.0, 0, snowOverhangL, 0.05, 0.09);

    if (!noChimney) {
      const chX = L * 0.22;
      const chY = eaveY + halfRise + 0.08;
      const chZ = -W * 0.14;
      addLocalBox(darkGeos, chX, chY, chZ, 0.065, 0.26, 0.065);
      pushChimney(chX, chY + 0.15, chZ);
    }
    return { halfRise, eaveY };
  };

  if (hut.geometry === 'mansard_lodge') {
    const H1 = H * 0.50;
    const H2 = H * 0.50;
    const mansSlateCol = hut.roofColor ? _hutFasciaCol : HUT_SLATE_COL;
    addFoundation(ctx, { halfL: L * 0.50, halfW: W * 0.50 });
    addLocalBox(woodGeos, 0, H1 * 0.5 + 0.03, 0, L * 0.96, H1, W * 0.96, 0, 0, 0, _hutWoodCol);

    // Upper mansard story tapering in Z with weathered slate skirts & timber gable ends
    const yMansBot = H1 + 0.02;
    const yMansTop = H1 + H2 * 0.95;
    const halfWBot = W * 0.51;
    const halfWTop = W * 0.33;
    addMansardSidesAndGables(woodGeos, L * 0.48, halfWBot, halfWTop, yMansBot, yMansTop, hutMat, mansSlateCol, _hutWoodCol);

    // Crown snow roof over upper mansard story
    const crownPitch = 0.22;
    const crownRun = halfWTop * 1.18;
    const crownHalfRise = Math.sin(crownPitch) * crownRun * 0.5;
    const crownOffZ = Math.cos(crownPitch) * crownRun * 0.5;
    const crownMidY = yMansTop + crownHalfRise;
    addGablePrism(woodGeos, L * 0.96, halfWTop * 2.0, crownHalfRise * 1.9, yMansTop - 0.01, hutMat, _hutWoodCol);
    addLocalBox(woodGeos, 0, crownMidY - 0.01, -crownOffZ, L * 0.96 + 0.14, 0.034, crownRun, -crownPitch, 0, 0, mansSlateCol);
    addLocalBox(woodGeos, 0, crownMidY - 0.01, crownOffZ, L * 0.96 + 0.14, 0.034, crownRun, crownPitch, 0, 0, mansSlateCol);
    addLocalBox(snowRoofGeos, 0, crownMidY + 0.028, -crownOffZ, L * 0.96 + 0.17, 0.052, crownRun * 1.04, -crownPitch, 0, 0);
    addLocalBox(snowRoofGeos, 0, crownMidY + 0.028, crownOffZ, L * 0.96 + 0.17, 0.052, crownRun * 1.04, crownPitch, 0, 0);
    addLocalBox(snowRoofGeos, 0, yMansTop + crownHalfRise * 2.0 + 0.03, 0, L * 0.96 + 0.17, 0.05, 0.10);

    // Non-stretching ground & upper mansard window bays
    if (!noWindows) {
      const gWinY = H1 * 0.55 + 0.03;
      const uWinY = yMansBot + (yMansTop - yMansBot) * 0.48;
      for (const wx of [-L * 0.30, 0, L * 0.30]) {
        addLocalBox(winTarget, wx, gWinY, W * 0.485, 0.14, 0.12, 0.02);
        addLocalBox(winTarget, wx, gWinY, -W * 0.485, 0.14, 0.12, 0.02);
        addLocalBox(winTarget, wx, uWinY, W * 0.425, 0.14, 0.12, 0.04);
        addLocalBox(winTarget, wx, uWinY, -W * 0.425, 0.14, 0.12, 0.04);
      }
      addLocalBox(winTarget, L * 0.485, gWinY, W * 0.28, 0.02, 0.13, 0.12);
      addLocalBox(winTarget, L * 0.485, gWinY, -W * 0.28, 0.02, 0.13, 0.12);
      for (const gz of [-W * 0.15, W * 0.15]) {
        addLocalBox(winTarget, L * 0.485, uWinY, gz, 0.02, 0.12, 0.11);
        addLocalBox(winTarget, -L * 0.485, uWinY, gz, 0.02, 0.12, 0.11);
      }
    }

    const dSide = resolveDoorSide(hut, '+x');
    if (dSide !== 'none') {
      const dH = clamp(H1 * 0.68, 0.18, 0.28);
      const dW = clamp(dH * 0.56, 0.10, 0.15);
      if (dSide === '+x' || dSide === '-x') {
        const s = dSide === '+x' ? 1 : -1;
        addLocalBox(woodGeos, s * L * 0.485, dH * 0.5 + 0.03, (hut.doorOffset || 0) * W * 0.25, 0.025, dH, dW, 0, 0, 0, _hutDoorCol);
      } else {
        const s = dSide === '+z' ? 1 : -1;
        addLocalBox(woodGeos, (hut.doorOffset || 0) * L * 0.3, dH * 0.5 + 0.03, s * W * 0.485, dW, dH, 0.025, 0, 0, 0, _hutDoorCol);
      }
    }

    // Low covered entry porch annex on -X gable end
    const axL = Math.min(0.32, L * 0.18);
    const axW = W * 0.56;
    const axH = H1 * 0.88;
    const axX = -L * 0.48 - axL * 0.5 + 0.02;
    const axPitch = 0.28;
    const axSlope = (axL + 0.10) / Math.cos(axPitch);
    addFoundation(ctx, { halfL: axL * 0.51, halfW: axW * 0.51, centerX: axX });
    addLocalBox(woodGeos, axX, axH * 0.5 + 0.03, 0, axL, axH, axW, 0, 0, 0, _hutWoodCol);
    addLocalBox(woodGeos, axX - 0.02, axH + 0.04, 0, axSlope, 0.032, axW * 1.10, 0, 0, axPitch, mansSlateCol);
    addLocalBox(snowRoofGeos, axX - 0.02, axH + 0.072, 0, axSlope * 1.04, 0.045, axW * 1.12, 0, 0, axPitch);
    if (dSide !== 'none') {
      addLocalBox(woodGeos, axX - axL * 0.505, axH * 0.42 + 0.03, 0, 0.025, clamp(axH * 0.68, 0.16, 0.24), Math.min(0.14, axW * 0.28), 0, 0, 0, _hutDoorCol);
    }

    if (!noChimney) {
      const chX = L * 0.16;
      const chY = yMansTop + crownHalfRise * 2.0 + 0.12;
      const chZ = -W * 0.08;
      addLocalBox(darkGeos, chX, chY, chZ, 0.075, 0.28, 0.075);
      pushChimney(chX, chY + 0.16, chZ);
    }
    return;
  }

  if (hut.geometry === 'gable_front_hut' || hut.geometry === 'annex_hut' || hut.geometry === 'kiosk_cabin') {
    const isAnnex = hut.geometry === 'annex_hut';
    const isKiosk = hut.geometry === 'kiosk_cabin';
    const fascCol = hut.roofColor ? _hutFasciaCol : (isAnnex ? HUT_SLATE_COL : _hutFasciaCol);

    addFoundation(ctx, { halfL: L * 0.49, halfW: W * 0.49 });
    addLocalBox(woodGeos, 0, H * 0.5 + 0.03, 0, L * 0.96, H, W * 0.96, 0, 0, 0, _hutWoodCol);

    const { halfRise } = addGableRoofAndChimney({
      pitchRad: isKiosk ? 0.56 : 0.52,
      fasciaCol: fascCol,
    });

    const defaultSide = '+x';
    addParametricWalls(ctx, { defaultDoorSide: defaultSide });

    if (!noWindows && !isKiosk) {
      addLocalBox(winTarget, L * 0.485, H + halfRise * 1.05, 0, 0.02, Math.min(0.10, halfRise * 0.65), Math.min(0.13, W * 0.20));
    }

    if (!isAnnex && !isKiosk) {
      const awD = Math.min(0.22, L * 0.22);
      const awW = W * 0.92;
      const awPitch = 0.26;
      const awSlope = awD / Math.cos(awPitch);
      const awX = L * 0.48 + awD * 0.44;
      const awY = H * 0.78 + 0.03;
      addLocalBox(woodGeos, awX, awY, 0, awSlope, 0.028, awW, 0, 0, -awPitch, fascCol);
      addLocalBox(snowRoofGeos, awX, awY + 0.032, 0, awSlope * 1.04, 0.045, awW * 1.02, 0, 0, -awPitch);
      const postX = L * 0.48 + awD * 0.78;
      const postH = awY - 0.04;
      addLocalBox(woodGeos, postX, postH * 0.5 + 0.02, awW * 0.44, 0.032, postH, 0.032, 0, 0, 0, fascCol);
      addLocalBox(woodGeos, postX, postH * 0.5 + 0.02, -awW * 0.44, 0.032, postH, 0.032, 0, 0, 0, fascCol);
    }

    if (isAnnex) {
      const axL = Math.min(0.36, L * 0.28);
      const axW = W * 0.78;
      const axH = H * 0.64;
      const axX = -L * 0.48 - axL * 0.5 + 0.02;
      const axPitch = 0.26;
      const axSlope = (axL + 0.10) / Math.cos(axPitch);
      addFoundation(ctx, { halfL: axL * 0.51, halfW: axW * 0.51, centerX: axX });
      addLocalBox(woodGeos, axX, axH * 0.5 + 0.03, 0, axL, axH, axW, 0, 0, 0, _hutWoodCol);
      addLocalBox(woodGeos, axX - 0.02, axH + 0.04, 0, axSlope, 0.032, axW * 1.08, 0, 0, axPitch, fascCol);
      addLocalBox(snowRoofGeos, axX - 0.02, axH + 0.072, 0, axSlope * 1.04, 0.045, axW * 1.10, 0, 0, axPitch);
      if (resolveDoorSide(hut, defaultSide) !== 'none') {
        addLocalBox(woodGeos, axX - axL * 0.505, axH * 0.42 + 0.03, 0, 0.025, clamp(axH * 0.70, 0.15, 0.24), Math.min(0.13, axW * 0.24), 0, 0, 0, _hutDoorCol);
      }
    }
    return;
  }

  buildGableHut(ctx);
}

export function appendHouseGeometry(hut, hutIdx, targets, opts = {}) {
  const { windowGeos } = targets;
  const winStartIdx = windowGeos.length;
  const hasLights = hut.lights !== false;
  try {
    appendHouseGeometryInner(hut, hutIdx, targets, opts);
  } finally {
    if (hasLights && windowGeos.length > winStartIdx) {
      const lightOnHour = Number.isFinite(hut.lightOnHour) ? hut.lightOnHour : rollHouseLightOnHour();
      for (let i = winStartIdx; i < windowGeos.length; i++) {
        stampLightOnHour(windowGeos[i], lightOnHour);
      }
    }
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
  const winMatCtrl = createBuildingWindowMaterial();
  const windowMat = winMatCtrl.mat;

  return {
    woodMat,
    darkMat,
    snowRoofMat,
    windowMat,
    setNightGlow(intensity, hours) {
      winMatCtrl.setNightGlow(intensity, hours);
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

function populateHouseGroup(group, house, houseIdx, sharedMats, snowVisible = true, sampleTerrainY = null) {
  const woodGeos = [];
  const darkGeos = [];
  const snowRoofGeos = [];
  const windowGeos = [];

  appendHouseGeometry(
    house,
    houseIdx,
    { woodGeos, darkGeos, snowRoofGeos, windowGeos },
    { localOrigin: true, sampleTerrainY }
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
    const m = tagMesh(new THREE.Mesh(mergeWindowGeometriesList(windowGeos), sharedMats.windowMat), 'window');
    group.add(m);
  }

  for (const g of woodGeos) g.dispose();
  for (const g of darkGeos) g.dispose();
  for (const g of snowRoofGeos) g.dispose();
  for (const g of windowGeos) g.dispose();
}

export function buildSingleHouseGroup(house, houseIdx, sharedMats, snowVisible = true, sampleTerrainY = null) {
  const group = new THREE.Group();
  group.name = `House_${house.id}`;
  group.userData.houseId = house.id;
  group.position.set(house.pos[0], house.pos[1], house.pos[2]);
  group.rotation.y = house.rotation || 0;
  populateHouseGroup(group, house, houseIdx, sharedMats, snowVisible, sampleTerrainY);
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
    const houseGroup = buildSingleHouseGroup(resolved, idx, sharedMats, snowVisible, sampleTerrainY);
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
    populateHouseGroup(entry.group, resolved, entry.idx, sharedMats, snowVisible, sampleTerrainY);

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
    const houseGroup = buildSingleHouseGroup(resolved, idx, sharedMats, snowVisible, sampleTerrainY);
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
    if (typeof raw.doorColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.doorColor)) {
      if (!defaults.doorColor || raw.doorColor.toLowerCase() !== defaults.doorColor.toLowerCase()) {
        out.doorColor = raw.doorColor;
      }
    }
    if (typeof raw.roofColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.roofColor)) {
      if (!defaults.roofColor || raw.roofColor.toLowerCase() !== defaults.roofColor.toLowerCase()) {
        out.roofColor = raw.roofColor;
      }
    }
    const defDoorSide = defaults.doorSide ?? 'auto';
    if (typeof raw.doorSide === 'string' && raw.doorSide !== defDoorSide) {
      out.doorSide = raw.doorSide;
    }
    const defDoorOff = Number.isFinite(defaults.doorOffset) ? defaults.doorOffset : 0;
    if (Number.isFinite(raw.doorOffset) && !approxEq(raw.doorOffset, defDoorOff, 0.01)) {
      out.doorOffset = round2(raw.doorOffset);
    }
    const defFoundStyle = defaults.foundationStyle ?? ((defFlags & HOUSE_FLAGS.FOUNDATION) ? 'stone' : 'none');
    if (typeof raw.foundationStyle === 'string' && raw.foundationStyle !== defFoundStyle) {
      out.foundationStyle = raw.foundationStyle;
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
