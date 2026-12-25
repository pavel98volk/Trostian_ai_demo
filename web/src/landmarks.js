import * as THREE from 'three';
import { attachSnowSquaresShader, createSnowPlatformMaterial } from './materials.js';
import { buildArhangelskiyMonument } from './arhangelskiyMonument.js';
import {
  addBoxTransformed,
  addColoredBoxTransformed,
  addCylinderBetween,
  appendHouseGeometry,
  mergeColoredGeometriesList,
  mergeGeometriesList,
} from './houseMeshes.js';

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

  const huts = opts.skipHouses ? [] : (opts.houses || []);
  const houseTargets = { woodGeos, darkGeos, snowRoofGeos, windowGeos, chimneyOrigins };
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
      appendHouseGeometry(huts[hutIdx], hutIdx, houseTargets, {
        localOrigin: false,
        sampleTerrainY,
      });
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

  let monumentCtrl = null;
  if (landmarksData.arhangelskiy_monument) {
    monumentCtrl = buildArhangelskiyMonument(
      landmarksData.arhangelskiy_monument,
      sampleTerrainY,
      snowMixUniform
    );
    group.add(monumentCtrl.group);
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

  const radioTowerSnowOpts = {
    snowMixUniform,
    cellScale: 34.0,
    elevMinY: 58.8,
    elevMaxY: 64.5,
    baseThreshSide: 0.48,
    baseThreshTop: 0.24,
    summitThreshSide: 0.20,
    summitThreshTop: 0.06,
    snowRoughness: 0.60,
    snowMetalness: 0.02,
  };

  if (towerGeos.length > 0) {
    const towerMat = metalMat
      ? metalMat.clone()
      : new THREE.MeshStandardMaterial({
          color: 0x808992,
          roughness: 0.62,
          metalness: 0.45,
        });
    attachSnowSquaresShader(towerMat, { ...radioTowerSnowOpts, tag: 'radio_tower' });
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
    attachSnowSquaresShader(antMat, { ...radioTowerSnowOpts, tag: 'radio_antennas' });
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
    if (smokeMat) {
      if (fogColor) smokeMat.uniforms.uFogColor.value.copy(fogColor);
      if (tintColor) smokeMat.uniforms.uTint.value.copy(tintColor);
    }
  }

  function setSnowVisible(visible) {
    if (snowRoofMesh) snowRoofMesh.visible = Boolean(visible);
    if (monumentCtrl) monumentCtrl.setSnowVisible(visible);
  }

  let isSummerSeason = false;
  let smokeEnabled = true;

  function syncSmokeVisibility() {
    if (smokeMesh) smokeMesh.visible = !isSummerSeason && smokeEnabled;
  }

  function setSmokeVisible(visible) {
    smokeEnabled = Boolean(visible);
    syncSmokeVisibility();
  }

  function setSeason(season) {
    isSummerSeason = season === 'summer';
    syncSmokeVisibility();
    winterCarsGroup.visible = !isSummerSeason;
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

  return { group, updateLandmarks, setNightGlow, setTimeColors, setSnowVisible, setSmokeVisible, setSeason, hideHut };
}
