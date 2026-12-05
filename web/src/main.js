import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  createHorizonMaterial,
  createOldPaintedMetalMaterial,
  createSnowTerrainMaterial,
  createSpruceMaterial,
  createWinterSkyDome,
} from './materials.js';
import { buildSkiLifts } from './lifts.js';
import { buildSkiersSimulation } from './skiers.js';
import { buildWinterAtmosphere } from './atmosphere.js';
import { buildSkiTrails } from './trails.js';
import { buildSnowSpray } from './snowSpray.js';
import { buildLandmarks } from './landmarks.js';
import { buildMountainDog } from './dog.js';

function createSpruceGeometry(isMobile) {
  if (isMobile) {
    // Lean 5-sided open-bottom spruce cone (5 tris/tree) for smartphone GPU speed
    const cone = new THREE.ConeGeometry(1.0, 1.0, 5, 1, true);
    cone.translate(0, 0.5, 0);
    return cone;
  }
  // 2-tier 5-sided open-bottom spruce (10 tris/tree)
  const lower = new THREE.ConeGeometry(1.0, 0.68, 5, 1, true);
  lower.translate(0, 0.36, 0);
  const upper = new THREE.ConeGeometry(0.68, 0.56, 5, 1, true);
  upper.translate(0, 0.72, 0);

  const p1 = lower.attributes.position.array;
  const n1 = lower.attributes.normal.array;
  const i1 = lower.index.array;
  const p2 = upper.attributes.position.array;
  const n2 = upper.attributes.normal.array;
  const i2 = upper.index.array;

  const v1 = lower.attributes.position.count;
  const pos = new Float32Array(p1.length + p2.length);
  const norm = new Float32Array(n1.length + n2.length);
  const idx = new Uint32Array(i1.length + i2.length);

  pos.set(p1, 0);
  pos.set(p2, p1.length);
  norm.set(n1, 0);
  norm.set(n2, n1.length);
  idx.set(i1, 0);
  for (let k = 0; k < i2.length; k++) idx[i1.length + k] = i2[k] + v1;

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  geo.setIndex(new THREE.BufferAttribute(idx, 1));
  return geo;
}

async function fetchBin(url, TypedArrayCtor) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Failed to fetch ${url}: ${r.status}`);
  return new TypedArrayCtor(await r.arrayBuffer());
}

async function init() {
  const params = new URLSearchParams(window.location.search);
  const isMobile =
    params.get('mobile') === '1' ||
    /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    Math.min(window.innerWidth, window.innerHeight) < 700;

  const container = document.getElementById('app');

  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.06;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = isMobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#d6e3ef', 0.00072);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.5, 4000);

  const sunDir = new THREE.Vector3(-0.62, 0.40, 0.67).normalize();
  scene.add(createWinterSkyDome(sunDir));

  const sun = new THREE.DirectionalLight('#fff2da', 2.85);
  sun.position.copy(sunDir).multiplyScalar(340);
  sun.castShadow = true;
  const shadowRes = isMobile ? 2048 : 4096;
  sun.shadow.mapSize.set(shadowRes, shadowRes);
  sun.shadow.camera.near = 20;
  sun.shadow.camera.far = 900;
  sun.shadow.camera.left = -220;
  sun.shadow.camera.right = 220;
  sun.shadow.camera.top = 220;
  sun.shadow.camera.bottom = -220;
  sun.shadow.bias = -0.00045;
  sun.shadow.normalBias = 0.04;
  scene.add(sun);

  const hemi = new THREE.HemisphereLight('#92bfe8', '#c6d6e6', 0.98);
  scene.add(hemi);

  const fillLight = new THREE.DirectionalLight('#b9d7f5', 0.45);
  fillLight.position.set(220, 120, -210);
  scene.add(fillLight);

  const texLoader = new THREE.TextureLoader();
  const assetUrl = (name) => `${import.meta.env.BASE_URL}assets/${name}`;
  const [meta, terrainU16, horVerts, horIdx, treesU16, liftsData, skiGraph, landmarksData, normalTex, surfaceTex, roadTex] = await Promise.all([
    fetch(assetUrl('sim_meta.json')).then((r) => r.json()),
    fetchBin(assetUrl('terrain_hi_u16.bin'), Uint16Array),
    fetchBin(assetUrl('horizon_lo.bin'), Float32Array),
    fetchBin(assetUrl('horizon_lo_idx.bin'), Uint32Array),
    fetchBin(assetUrl('trees_sim_u16.bin'), Uint16Array),
    fetch(assetUrl('lifts_sim.json')).then((r) => r.json()),
    fetch(assetUrl('ski_graph.json')).then((r) => r.json()),
    fetch(assetUrl('landmarks.json')).then((r) => r.json()),
    texLoader.loadAsync(assetUrl('terrain_normal_3m.png')),
    texLoader.loadAsync(assetUrl('terrain_surface_3m.png')),
    texLoader.loadAsync(assetUrl('terrain_road_3m.png')),
  ]);

  const { width_u: widthU, height_u: heightU, rows, cols, z_min_u: zMinU, z_max_u: zMaxU } = meta.terrain;

  // Decode Uint16 terrain into Float32Array for fast skier physics sampling
  const terrainHiY = new Float32Array(rows * cols);
  const zSpan = zMaxU - zMinU;
  for (let i = 0; i < terrainHiY.length; i++) {
    terrainHiY[i] = zMinU + (terrainU16[i] / 65535.0) * zSpan;
  }

  // Mount View orbits strictly around the horizontal summit center at base level (Y = 0), decoupling look pitch (40°–60° from vertical down)
  const mountPivot = new THREE.Vector3(meta.summit_top_3[0], 0, meta.summit_top_3[2]);
  const MOUNT_MIN_POLAR = THREE.MathUtils.degToRad(26);
  const MOUNT_MAX_POLAR = THREE.MathUtils.degToRad(60);
  const MOUNT_MIN_LOOK_POLAR = THREE.MathUtils.degToRad(40);
  const MOUNT_MAX_LOOK_POLAR = THREE.MathUtils.degToRad(60);

  const defaultTarget = mountPivot.clone();
  const defaultCamPos = mountPivot.clone().add(new THREE.Vector3(120, 194, -144));
  camera.position.copy(defaultCamPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  controls.target.copy(defaultTarget);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.screenSpacePanning = false;
  controls.zoomToCursor = false;
  controls.minDistance = 85;
  controls.maxDistance = 460;
  controls.minPolarAngle = MOUNT_MIN_POLAR;
  controls.maxPolarAngle = MOUNT_MAX_POLAR;
  controls.update();

  const mountEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  function computeMountViewQuaternion(camPos, outQuat) {
    const dx = camPos.x - mountPivot.x;
    const dy = camPos.y - mountPivot.y;
    const dz = camPos.z - mountPivot.z;
    const r = Math.max(1e-4, Math.hypot(dx, dy, dz));
    const orbitPolar = Math.acos(THREE.MathUtils.clamp(dy / r, -1, 1));
    const polarT = THREE.MathUtils.clamp(
      (orbitPolar - MOUNT_MIN_POLAR) / (MOUNT_MAX_POLAR - MOUNT_MIN_POLAR),
      0,
      1
    );
    const lookPolar = THREE.MathUtils.lerp(MOUNT_MIN_LOOK_POLAR, MOUNT_MAX_LOOK_POLAR, polarT);
    const yaw = Math.atan2(dx, dz);
    const pitchFromHoriz = -(Math.PI * 0.5 - lookPolar);
    mountEuler.set(pitchFromHoriz, yaw, 0, 'YXZ');
    return outQuat.setFromEuler(mountEuler);
  }
  computeMountViewQuaternion(camera.position, camera.quaternion);

  const meshStep = isMobile ? 2 : 1;
  const mRows = Math.floor((rows - 1) / meshStep) + 1;
  const mCols = Math.floor((cols - 1) / meshStep) + 1;

  // Exact planar-triangle lookup matching terrGeo (PlaneGeometry diagonal (mc0, mr0+1) -> (mc0+1, mr0))
  const sampleTerrainY = (xU, zU) => {
    const u = Math.max(0, Math.min(1, xU / widthU + 0.5)) * (mCols - 1);
    const v = Math.max(0, Math.min(1, zU / heightU + 0.5)) * (mRows - 1);
    const mc0 = Math.min(mCols - 2, Math.floor(u));
    const mr0 = Math.min(mRows - 2, Math.floor(v));
    const dc = u - mc0;
    const dr = v - mr0;
    const sc0 = Math.min(cols - 1, mc0 * meshStep);
    const sc1 = Math.min(cols - 1, (mc0 + 1) * meshStep);
    const sr0 = Math.min(rows - 1, mr0 * meshStep);
    const sr1 = Math.min(rows - 1, (mr0 + 1) * meshStep);
    const ya = terrainHiY[sr0 * cols + sc0];
    const yb = terrainHiY[sr1 * cols + sc0];
    const yc = terrainHiY[sr1 * cols + sc1];
    const yd = terrainHiY[sr0 * cols + sc1];
    if (dc + dr <= 1.0) {
      return ya + dc * (yd - ya) + dr * (yb - ya);
    }
    return yc + (1.0 - dc) * (yb - yc) + (1.0 - dr) * (yd - yc);
  };

  const sampleTerrainNormal = (xU, zU, outVec) => {
    const e = isMobile ? 0.9 : 0.6;
    const yL = sampleTerrainY(xU - e, zU);
    const yR = sampleTerrainY(xU + e, zU);
    const yU = sampleTerrainY(xU, zU - e);
    const yD = sampleTerrainY(xU, zU + e);
    return outVec.set(yL - yR, 2 * e, yU - yD).normalize();
  };

  // 1. High-Res Trostian Terrain (decimated 2x on mobile, full 3m normal map on both!)
  const terrGeo = new THREE.PlaneGeometry(widthU, heightU, mCols - 1, mRows - 1);
  terrGeo.rotateX(-Math.PI / 2);
  const tPos = terrGeo.attributes.position.array;
  for (let mr = 0; mr < mRows; mr++) {
    const sr = Math.min(rows - 1, mr * meshStep);
    for (let mc = 0; mc < mCols; mc++) {
      const sc = Math.min(cols - 1, mc * meshStep);
      tPos[(mr * mCols + mc) * 3 + 1] = terrainHiY[sr * cols + sc];
    }
  }
  terrGeo.computeVertexNormals();
  const terrMesh = new THREE.Mesh(terrGeo, createSnowTerrainMaterial(normalTex, surfaceTex, roadTex, sunDir));
  terrMesh.receiveShadow = true;
  scene.add(terrMesh);

  // 2. Real GEM-15 Carpathian Horizon Extension
  const nHorV = meta.horizon.n_verts;
  const hPos = new Float32Array(nHorV * 3);
  const hCol = new Float32Array(nHorV * 3);
  const cSnow = new THREE.Color('#eef4fb');
  const cForest = new THREE.Color('#395047');
  const tmpC = new THREE.Color();
  for (let i = 0; i < nHorV; i++) {
    const b = i * 4;
    hPos[i * 3 + 0] = horVerts[b + 0];
    hPos[i * 3 + 1] = horVerts[b + 1];
    hPos[i * 3 + 2] = horVerts[b + 2];
    const forestF = horVerts[b + 3];
    const elevFactor = Math.min(1, Math.max(0, (horVerts[b + 1] - 10) / 48));
    tmpC.copy(cSnow).lerp(cForest, forestF * (0.78 - 0.28 * elevFactor));
    hCol[i * 3 + 0] = tmpC.r;
    hCol[i * 3 + 1] = tmpC.g;
    hCol[i * 3 + 2] = tmpC.b;
  }
  const horGeo = new THREE.BufferGeometry();
  horGeo.setAttribute('position', new THREE.BufferAttribute(hPos, 3));
  horGeo.setAttribute('color', new THREE.BufferAttribute(hCol, 3));
  horGeo.setIndex(new THREE.BufferAttribute(horIdx, 1));
  horGeo.computeVertexNormals();
  const horMesh = new THREE.Mesh(horGeo, createHorizonMaterial());
  horMesh.receiveShadow = true;
  scene.add(horMesh);

  // 3. Instanced Carpathian Spruce Forest (~34k uniform trees decoded from Uint16)
  const nTrees = meta.trees.n_trees;
  const ranges = meta.trees.ranges;
  const dec = (valU16, k) => ranges[k][0] + (valU16 / 65535.0) * (ranges[k][1] - ranges[k][0]);

  const treeGeo = createSpruceGeometry(isMobile);
  const treeMesh = new THREE.InstancedMesh(treeGeo, createSpruceMaterial(), nTrees);
  treeMesh.castShadow = true;
  treeMesh.receiveShadow = true;

  const dummy = new THREE.Object3D();
  const cTree = new THREE.Color();
  const treeObstacles = new Float32Array(nTrees * 3);
  const frac = (v) => v - Math.floor(v);
  for (let i = 0; i < nTrees; i++) {
    const b = i * 6;
    const x = dec(treesU16[b + 0], 0);
    const y = dec(treesU16[b + 1], 1);
    const z = dec(treesU16[b + 2], 2);
    const h = dec(treesU16[b + 3], 3);
    const r = dec(treesU16[b + 4], 4);
    const seed = dec(treesU16[b + 5], 5);

    const hRand = frac(Math.sin(x * 12.9898 + z * 78.233 + seed * 37.719) * 43758.5453);
    const wRand = frac(Math.sin(x * 39.3467 + z * 11.135 + seed * 83.155) * 24634.6345);
    const cRand = frac(Math.sin(x * 73.156 + z * 52.235 + seed * 19.417) * 61293.1234);
    const sRand = frac(Math.sin(x * 27.482 + z * 91.714 + seed * 61.903) * 19283.7465);

    const hVar = h * (0.70 + hRand * 0.62);
    const rVar = r * (0.72 + wRand * 0.58);
    const rX = rVar * (0.94 + sRand * 0.12);
    const rZ = rVar * (1.06 - sRand * 0.12);

    treeObstacles[i * 3 + 0] = x;
    treeObstacles[i * 3 + 1] = z;
    treeObstacles[i * 3 + 2] = rVar;

    dummy.position.set(x, y - 0.08, z);
    dummy.rotation.set(0, seed * Math.PI * 2, 0);
    dummy.scale.set(rX, hVar, rZ);
    dummy.updateMatrix();
    treeMesh.setMatrixAt(i, dummy.matrix);

    const hue = 0.33 + cRand * 0.11;
    const sat = 0.30 + sRand * 0.28;
    const light = 0.075 + (0.55 * seed + 0.45 * (1.0 - cRand)) * 0.125;
    cTree.setHSL(hue, sat, light);
    treeMesh.setColorAt(i, cTree);
  }
  treeMesh.instanceMatrix.needsUpdate = true;
  if (treeMesh.instanceColor) treeMesh.instanceColor.needsUpdate = true;
  scene.add(treeMesh);

  // 4. Blue/Red Chairlift, S-Bar Seats & Blue П-Shaped Bugels
  const metalMat = createOldPaintedMetalMaterial();
  const liftsCtrl = buildSkiLifts(liftsData, metalMat, sampleTerrainY);
  scene.add(liftsCtrl.group);

  // 4b. Landmarks: Summit Huts, Grey 50m Radio Tower, 12-та станція Mid-Station, Wooden Bridge & Spring
  const landmarksCtrl = buildLandmarks(landmarksData, metalMat, sampleTerrainY);
  scene.add(landmarksCtrl.group);

  // 5. Lightweight Carved-Snow & Snowboard Trails + Screen-Space Snow Spray + Seated/Skiing Crowd
  const trailsCtrl = buildSkiTrails(isMobile);
  scene.add(trailsCtrl.mesh);
  const sprayCtrl = buildSnowSpray(isMobile);
  scene.add(sprayCtrl.points);
  const skiersCtrl = buildSkiersSimulation(
    liftsCtrl,
    skiGraph,
    sampleTerrainY,
    sampleTerrainNormal,
    trailsCtrl,
    isMobile,
    sprayCtrl
  );
  scene.add(skiersCtrl.group);

  // 5b. Mountain Dog Patrol / Chasing / Force-Return Simulation
  const dogCtrl = buildMountainDog({
    skiGraph,
    liftsData,
    landmarksData,
    treeObstacles,
    sampleTerrainY,
    sampleTerrainNormal,
    sprayController: sprayCtrl,
  });
  scene.add(dogCtrl.group);

  // 6. Subtle Valley Mist & Falling Snow
  const atmoCtrl = buildWinterAtmosphere(widthU, heightU, isMobile);
  scene.add(atmoCtrl.group);

  // --- 7. Permanent View Mode Slider & Skier Click-to-Follow ---
  const modeSlider = document.getElementById('mode-slider');
  const modeThumb = document.getElementById('mode-thumb');
  const modeButtons = Array.from(document.querySelectorAll('#mode-slider .mode-btn'));
  const followPill = document.getElementById('follow-pill');
  const followStatusEl = document.getElementById('follow-status');

  let activeMode = 'mount';
  let followedSkierId = null;
  let followingDog = false;
  let inspectTarget = null;
  const prevSkierPos = new THREE.Vector3();
  const savedMountCamPos = defaultCamPos.clone();
  const savedMountTarget = defaultTarget.clone();

  // Smooth camera transition state ('none' | 'to_follow' | 'to_inspect' | 'to_mount')
  let transMode = 'none';
  let transElapsed = 0;
  let transDuration = 0.7;
  const transStartCam = new THREE.Vector3();
  const transStartTgt = new THREE.Vector3();
  const transEndCam = new THREE.Vector3();
  const transEndTgt = new THREE.Vector3();
  const transStartQuat = new THREE.Quaternion();
  const transEndQuat = new THREE.Quaternion();
  let lastStatusUpdate = 0;

  function setFollowPillVisible(visible) {
    if (followPill) followPill.style.display = visible ? 'inline-flex' : 'none';
  }

  function updateModeSliderUI(mode, animate = true) {
    activeMode = mode;
    let activeBtn = null;
    for (const btn of modeButtons) {
      const isMatch = btn.dataset.mode === mode;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      if (isMatch) activeBtn = btn;
    }
    if (modeThumb && activeBtn) {
      if (!animate) modeThumb.style.transition = 'none';
      modeThumb.style.width = `${activeBtn.offsetWidth}px`;
      modeThumb.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
      if (!animate) {
        // Force style flush so disabling transition applies immediately
        void modeThumb.offsetWidth;
        modeThumb.style.transition = '';
      }
    }
  }

  requestAnimationFrame(() => updateModeSliderUI(activeMode, false));
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => updateModeSliderUI(activeMode, false));
  }

  function pickRandomPersonId(excludeId) {
    const skiers = skiersCtrl.skiers;
    if (skiers.length === 0) return -1;
    const activeCandidates = [];
    const fallbackCandidates = [];
    for (let i = 0; i < skiers.length; i++) {
      if (skiers[i].id === excludeId) continue;
      fallbackCandidates.push(skiers[i].id);
      if (skiers[i].state === 'SKIING' || skiers[i].state === 'RIDING') {
        activeCandidates.push(skiers[i].id);
      }
    }
    const pool = activeCandidates.length > 0 ? activeCandidates : fallbackCandidates;
    if (pool.length === 0) return skiers[0].id;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function enterFollowMode(skierId) {
    const sk = skiersCtrl.skiers[skierId];
    if (!sk) return;

    if (followedSkierId === null && !followingDog && inspectTarget === null && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(mountPivot);
    }

    inspectTarget = null;
    followingDog = false;
    followedSkierId = skierId;
    prevSkierPos.copy(sk.pos);

    controls.enablePan = false;
    controls.zoomToCursor = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 48;
    controls.minPolarAngle = THREE.MathUtils.degToRad(15);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(82);

    // Target slightly above skier skis, camera trailing behind & above (~62° from vertical down)
    transMode = 'to_follow';
    transElapsed = 0;
    transDuration = 0.72;
    transStartCam.copy(camera.position);
    transStartTgt.copy(controls.target);
    transStartQuat.copy(camera.quaternion);
    transEndTgt.set(sk.pos.x, sk.pos.y + 0.25, sk.pos.z);

    const backX = -Math.sin(sk.yaw);
    const backZ = -Math.cos(sk.yaw);
    const dist = 9.5;
    const polar = THREE.MathUtils.degToRad(62);
    const hDist = dist * Math.sin(polar);
    const vDist = dist * Math.cos(polar);
    transEndCam.set(
      transEndTgt.x + (backX * 0.85 - backZ * 0.52) * hDist,
      Math.max(sampleTerrainY(transEndTgt.x, transEndTgt.z) + 2.5, transEndTgt.y + vDist),
      transEndTgt.z + (backZ * 0.85 + backX * 0.52) * hDist
    );

    if (followStatusEl) {
      followStatusEl.textContent = `Following #${skierId + 1} - ${skiersCtrl.getSkierStatus(skierId)}`;
    }
    setFollowPillVisible(true);
    updateModeSliderUI('follow');
  }

  function enterFollowDogMode() {
    if (followedSkierId === null && !followingDog && inspectTarget === null && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(mountPivot);
    }

    inspectTarget = null;
    followedSkierId = null;
    followingDog = true;
    prevSkierPos.copy(dogCtrl.pos);

    controls.enablePan = false;
    controls.zoomToCursor = false;
    controls.minDistance = 1.6;
    controls.maxDistance = 42;
    controls.minPolarAngle = THREE.MathUtils.degToRad(15);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(82);

    transMode = 'to_follow_dog';
    transElapsed = 0;
    transDuration = 0.72;
    transStartCam.copy(camera.position);
    transStartTgt.copy(controls.target);
    transStartQuat.copy(camera.quaternion);
    transEndTgt.set(dogCtrl.pos.x, dogCtrl.pos.y + 0.16, dogCtrl.pos.z);

    const backX = -Math.sin(dogCtrl.yaw);
    const backZ = -Math.cos(dogCtrl.yaw);
    const dist = 6.2;
    const polar = THREE.MathUtils.degToRad(62);
    const hDist = dist * Math.sin(polar);
    const vDist = dist * Math.cos(polar);
    transEndCam.set(
      transEndTgt.x + (backX * 0.85 - backZ * 0.52) * hDist,
      Math.max(sampleTerrainY(transEndTgt.x, transEndTgt.z) + 1.8, transEndTgt.y + vDist),
      transEndTgt.z + (backZ * 0.85 + backX * 0.52) * hDist
    );

    if (followStatusEl) {
      followStatusEl.textContent = `Following Dog - ${dogCtrl.getStatusText()}`;
    }
    setFollowPillVisible(true);
    updateModeSliderUI('follow');
  }

  function enterInspectLandmark(modeKey, label, tx, ty, tz, offX, offY, offZ) {
    if (followedSkierId === null && !followingDog && inspectTarget === null && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(mountPivot);
    }
    followedSkierId = null;
    followingDog = false;
    inspectTarget = new THREE.Vector3(tx, ty, tz);

    controls.enablePan = false;
    controls.zoomToCursor = false;
    controls.minDistance = 4.5;
    controls.maxDistance = 120;
    controls.minPolarAngle = THREE.MathUtils.degToRad(18);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(82);

    transMode = 'to_inspect';
    transElapsed = 0;
    transDuration = 0.72;
    transStartCam.copy(camera.position);
    transStartTgt.copy(controls.target);
    transEndTgt.copy(inspectTarget);
    transEndCam.set(tx + offX, Math.max(sampleTerrainY(tx + offX, tz + offZ) + 2.0, ty + offY), tz + offZ);

    setFollowPillVisible(false);
    updateModeSliderUI(modeKey);
  }

  function returnToMountView() {
    setFollowPillVisible(false);
    updateModeSliderUI('mount');
    if (followedSkierId === null && !followingDog && inspectTarget === null && transMode === 'none') return;
    followedSkierId = null;
    followingDog = false;
    inspectTarget = null;

    controls.enablePan = false;
    controls.zoomToCursor = false;
    controls.minDistance = 85;
    controls.maxDistance = 460;
    controls.minPolarAngle = MOUNT_MIN_POLAR;
    controls.maxPolarAngle = MOUNT_MAX_POLAR;

    transMode = 'to_mount';
    transElapsed = 0;
    transDuration = 0.65;
    transStartCam.copy(camera.position);
    transStartTgt.copy(controls.target);
    transStartQuat.copy(camera.quaternion);
    transEndCam.copy(savedMountCamPos);
    transEndTgt.copy(mountPivot);
    computeMountViewQuaternion(savedMountCamPos, transEndQuat);
  }

  function selectViewMode(mode) {
    if (mode === 'mount') {
      returnToMountView();
    } else if (mode === 'top') {
      const sy = sampleTerrainY(-82, 56);
      enterInspectLandmark('top', 'Summit Huts & 50m Radio Tower', -82, sy + 1.2, 56, 14, 10, -14);
    } else if (mode === 'seat') {
      const bp = landmarksData.bridge?.p1 || [51, 13.1, 96.3];
      const by = sampleTerrainY(bp[0] + 1.5, bp[2] + 1.0);
      enterInspectLandmark('seat', 'Chairlift Spring, Bridge & 12-та станція', bp[0] + 1.5, by + 0.5, bp[2] + 1.0, 9, 7, -10);
    } else if (mode === 'center') {
      const cy = sampleTerrainY(30.5, 35.5);
      enterInspectLandmark('center', 'Center Бугель Base Huts', 30.5, cy + 0.5, 35.5, 11, 7.5, -11);
    } else if (mode === 'north') {
      const ny = sampleTerrainY(-24.5, -47.5);
      enterInspectLandmark('north', 'North Бугель Base Huts', -24.5, ny + 0.5, -47.5, 10, 7, -11);
    } else if (mode === 'west') {
      const wy = sampleTerrainY(-122.0, -49.5);
      enterInspectLandmark('west', 'West Бугель Base Huts', -122.0, wy + 0.5, -49.5, 11, 8, -12);
    } else if (mode === 'follow') {
      const nextId = pickRandomPersonId(followedSkierId);
      if (nextId >= 0) enterFollowMode(nextId);
    }
  }

  if (modeSlider) {
    modeSlider.addEventListener('pointerdown', (e) => e.stopPropagation());
    modeSlider.addEventListener('pointerup', (e) => e.stopPropagation());
  }
  for (const btn of modeButtons) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      selectViewMode(btn.dataset.mode);
    });
  }

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' || e.key === '1') {
      selectViewMode('mount');
    } else if (e.key === '2') {
      selectViewMode('top');
    } else if (e.key === '3') {
      selectViewMode('seat');
    } else if (e.key === '4') {
      selectViewMode('center');
    } else if (e.key === '5') {
      selectViewMode('north');
    } else if (e.key === '6') {
      selectViewMode('west');
    } else if (e.key === '7') {
      selectViewMode('follow');
    }
  });

  // Cancel scripted glide immediately if the user grabs the camera
  controls.addEventListener('start', () => {
    if (transMode !== 'none') {
      transMode = 'none';
    }
  });

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const projVec = new THREE.Vector3();
  const skierMeshes = skiersCtrl.pickableMeshes;
  const dogMeshes = dogCtrl.pickableMeshes;

  function pickTargetAtClientXY(clientX, clientY, maxScreenPx = 28) {
    const rect = renderer.domElement.getBoundingClientRect();
    const xPx = clientX - rect.left;
    const yPx = clientY - rect.top;
    pointerNdc.set((xPx / rect.width) * 2 - 1, -(yPx / rect.height) * 2 + 1);

    raycaster.setFromCamera(pointerNdc, camera);
    const dogHits = raycaster.intersectObjects(dogMeshes, false);
    if (dogHits.length > 0) {
      return { type: 'dog' };
    }
    const hits = raycaster.intersectObjects(skierMeshes, false);
    if (hits.length > 0 && hits[0].instanceId !== undefined) {
      const id = skiersCtrl.resolveSkierId(hits[0].object, hits[0].instanceId);
      if (id >= 0) return { type: 'skier', id };
    }

    // Screen-space proximity fallback for tiny distant skiers or dog
    let bestTarget = null;
    let bestScore = Infinity;

    projVec.set(dogCtrl.pos.x, dogCtrl.pos.y + 0.14, dogCtrl.pos.z).project(camera);
    if (projVec.z >= -1 && projVec.z <= 1) {
      const dsx = (projVec.x * 0.5 + 0.5) * rect.width;
      const dsy = (-projVec.y * 0.5 + 0.5) * rect.height;
      const ddPx = Math.hypot(dsx - xPx, dsy - yPx);
      if (ddPx <= maxScreenPx) {
        bestScore = ddPx + projVec.z * 2.0;
        bestTarget = { type: 'dog' };
      }
    }

    const skiers = skiersCtrl.skiers;
    for (let i = 0; i < skiers.length; i++) {
      const p = skiers[i].pos;
      projVec.set(p.x, p.y + 0.22, p.z).project(camera);
      if (projVec.z < -1 || projVec.z > 1) continue;
      const sx = (projVec.x * 0.5 + 0.5) * rect.width;
      const sy = (-projVec.y * 0.5 + 0.5) * rect.height;
      const dPx = Math.hypot(sx - xPx, sy - yPx);
      if (dPx <= maxScreenPx) {
        const score = dPx + projVec.z * 2.0;
        if (score < bestScore) {
          bestScore = score;
          bestTarget = { type: 'skier', id: i };
        }
      }
    }
    return bestTarget;
  }

  let downX = 0;
  let downY = 0;
  let isPointerDown = false;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    downX = e.clientX;
    downY = e.clientY;
    isPointerDown = true;
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (isMobile || isPointerDown) return;
    const target = pickTargetAtClientXY(e.clientX, e.clientY, 20);
    renderer.domElement.style.cursor = target ? 'pointer' : 'grab';
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    isPointerDown = false;
    const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
    if (moveDist > 6 || e.button === 2) return;
    const target = pickTargetAtClientXY(e.clientX, e.clientY, 28);
    if (target?.type === 'dog') {
      enterFollowDogMode();
    } else if (target?.type === 'skier') {
      enterFollowMode(target.id);
    }
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    updateModeSliderUI(activeMode, false);
  });

  function focusPoint(x, y, z, dist, polarDeg, azimDeg) {
    transMode = 'none';
    followedSkierId = null;
    followingDog = false;
    setFollowPillVisible(false);
    controls.target.set(x, y, z);
    const sph = new THREE.Spherical(dist, THREE.MathUtils.degToRad(polarDeg), THREE.MathUtils.degToRad(azimDeg));
    const offset = new THREE.Vector3().setFromSpherical(sph);
    camera.position.copy(controls.target).add(offset);
    controls.update();
  }

  window.__TROSTIAN_SIM__ = {
    isMobile,
    camera,
    controls,
    nTrees,
    nRoutes: skiGraph.routes.length,
    nLifts: liftsData.length,
    nSkiers: skiersCtrl.skiers.length,
    landmarks: landmarksData,
    enterFollowMode,
    enterFollowDogMode,
    getDogState: () => dogCtrl.getStateSummary(),
    getDogScreenPos: () => {
      const v = new THREE.Vector3(dogCtrl.pos.x, dogCtrl.pos.y + 0.14, dogCtrl.pos.z).project(camera);
      const r = renderer.domElement.getBoundingClientRect();
      return {
        x: r.left + (v.x * 0.5 + 0.5) * r.width,
        y: r.top + (-v.y * 0.5 + 0.5) * r.height,
        ndcZ: v.z,
      };
    },
    enterInspectLandmark,
    returnToMountView,
    selectViewMode,
    getActiveMode: () => activeMode,
    focusPoint,
    getSkierSummary: (id) => {
      const sk = skiersCtrl.skiers[id];
      return sk ? { id: sk.id, isAero: sk.isAero, state: sk.state, yaw: sk.yaw, skiPitch: sk.skiPitch } : null;
    },
    findSkierByFilter: (pred) => skiersCtrl.skiers.find(pred)?.id ?? -1,
    getMountAngles: () => {
      const dx = camera.position.x - mountPivot.x;
      const dy = camera.position.y - mountPivot.y;
      const dz = camera.position.z - mountPivot.z;
      const d = Math.hypot(dx, dy, dz) || 1;
      const orbitPolarDeg = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(dy / d, -1, 1)));
      const fwd = new THREE.Vector3(0, 0, -1).applyQuaternion(camera.quaternion);
      const lookFromVertDeg = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(-fwd.y, -1, 1)));
      return {
        target: controls.target.toArray(),
        camPos: camera.position.toArray(),
        orbitPolarDeg,
        lookFromVertDeg,
      };
    },
    getFollowedSkierId: () => followedSkierId,
    getSkierScreenPos: (id) => {
      const sk = skiersCtrl.skiers[id];
      if (!sk) return null;
      const v = new THREE.Vector3(sk.pos.x, sk.pos.y + 0.22, sk.pos.z).project(camera);
      const r = renderer.domElement.getBoundingClientRect();
      return {
        x: r.left + (v.x * 0.5 + 0.5) * r.width,
        y: r.top + (-v.y * 0.5 + 0.5) * r.height,
        ndcZ: v.z,
      };
    },
    getVisibleSkiers: () => {
      const r = renderer.domElement.getBoundingClientRect();
      const out = [];
      for (let i = 0; i < skiersCtrl.skiers.length; i++) {
        const sk = skiersCtrl.skiers[i];
        const v = new THREE.Vector3(sk.pos.x, sk.pos.y + 0.22, sk.pos.z).project(camera);
        if (v.z >= -1 && v.z <= 1 && Math.abs(v.x) <= 0.85 && Math.abs(v.y) <= 0.85) {
          out.push({
            id: i,
            x: r.left + (v.x * 0.5 + 0.5) * r.width,
            y: r.top + (-v.y * 0.5 + 0.5) * r.height,
            dist: camera.position.distanceTo(sk.pos),
          });
        }
      }
      out.sort((a, b) => a.dist - b.dist);
      return out;
    },
  };

  const sSkierDelta = new THREE.Vector3();
  const sFollowGoal = new THREE.Vector3();

  let lastT = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    liftsCtrl.advanceLifts(dt);
    skiersCtrl.updateSkiers(dt, now * 0.001, camera.position);
    dogCtrl.update(dt, now * 0.001, skiersCtrl.skiers, camera.position);
    trailsCtrl.update(now * 0.001);
    sprayCtrl.update(now * 0.001, renderer.domElement.height);
    landmarksCtrl.updateLandmarks(now * 0.001);
    liftsCtrl.updateCarrierVisuals();
    atmoCtrl.updateAtmosphere(dt);

    if (transMode !== 'none') {
      transElapsed += dt;
      const rawT = Math.min(1, transElapsed / transDuration);
      const ease = 1 - Math.pow(1 - rawT, 3);

      if (transMode === 'to_follow' && followedSkierId !== null) {
        const sk = skiersCtrl.skiers[followedSkierId];
        sSkierDelta.subVectors(sk.pos, prevSkierPos);
        transEndTgt.add(sSkierDelta);
        transEndCam.add(sSkierDelta);
        prevSkierPos.copy(sk.pos);
      } else if (transMode === 'to_follow_dog' && followingDog) {
        sSkierDelta.subVectors(dogCtrl.pos, prevSkierPos);
        transEndTgt.add(sSkierDelta);
        transEndCam.add(sSkierDelta);
        prevSkierPos.copy(dogCtrl.pos);
      }

      controls.target.lerpVectors(transStartTgt, transEndTgt, ease);
      camera.position.lerpVectors(transStartCam, transEndCam, ease);
      if (transMode === 'to_mount') {
        camera.quaternion.slerpQuaternions(transStartQuat, transEndQuat, ease);
      } else {
        controls.update();
      }

      if (rawT >= 1) {
        if (transMode === 'to_mount') {
          controls.target.copy(mountPivot);
          controls.update();
          computeMountViewQuaternion(camera.position, camera.quaternion);
        }
        transMode = 'none';
      }
    } else if (followedSkierId !== null) {
      const sk = skiersCtrl.skiers[followedSkierId];
      sFollowGoal.set(sk.pos.x, sk.pos.y + 0.25, sk.pos.z);
      sSkierDelta.subVectors(sFollowGoal, controls.target);
      controls.target.addScaledVector(sSkierDelta, Math.min(1, dt * 12));
      camera.position.addScaledVector(sSkierDelta, Math.min(1, dt * 12));
      prevSkierPos.copy(sk.pos);
      controls.update();

      const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
      if (camera.position.y < camGroundY + 1.1) {
        camera.position.y = camGroundY + 1.1;
        camera.lookAt(controls.target);
      }

      if (now - lastStatusUpdate > 180 && followStatusEl) {
        lastStatusUpdate = now;
        followStatusEl.textContent = `Following #${followedSkierId + 1} - ${skiersCtrl.getSkierStatus(followedSkierId)}`;
      }
    } else if (followingDog) {
      sFollowGoal.set(dogCtrl.pos.x, dogCtrl.pos.y + 0.16, dogCtrl.pos.z);
      sSkierDelta.subVectors(sFollowGoal, controls.target);
      controls.target.addScaledVector(sSkierDelta, Math.min(1, dt * 12));
      camera.position.addScaledVector(sSkierDelta, Math.min(1, dt * 12));
      prevSkierPos.copy(dogCtrl.pos);
      controls.update();

      const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
      if (camera.position.y < camGroundY + 1.0) {
        camera.position.y = camGroundY + 1.0;
        camera.lookAt(controls.target);
      }

      if (now - lastStatusUpdate > 180 && followStatusEl) {
        lastStatusUpdate = now;
        followStatusEl.textContent = `Following Dog - ${dogCtrl.getStatusText()}`;
      }
    } else if (inspectTarget !== null) {
      controls.target.copy(inspectTarget);
      controls.update();
      const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
      if (camera.position.y < camGroundY + 1.5) {
        camera.position.y = camGroundY + 1.5;
        camera.lookAt(controls.target);
      }
    } else {
      // Mount View: orbit pivot locked to (0, 0, 0) base center; look pitch decoupled to 40°–60° from vertical down
      controls.target.copy(mountPivot);
      controls.update();
      const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
      if (camera.position.y < camGroundY + 2.5) {
        camera.position.y = camGroundY + 2.5;
      }
      computeMountViewQuaternion(camera.position, camera.quaternion);
    }

    renderer.render(scene, camera);
  }
  requestAnimationFrame(animate);
}

init().catch((err) => {
  console.error('Trostian 3D init failed:', err);
});
