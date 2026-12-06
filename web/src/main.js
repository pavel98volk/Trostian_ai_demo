import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  createHorizonMaterial,
  createOldPaintedMetalMaterial,
  createSnowTerrainMaterial,
  createWinterSkyDome,
} from './materials.js';
import { buildSkiLifts } from './lifts.js';
import { buildSkiersSimulation } from './skiers.js';
import { buildWinterAtmosphere } from './atmosphere.js';
import { buildSkiTrails } from './trails.js';
import { buildSnowSpray } from './snowSpray.js';
import { buildLandmarks } from './landmarks.js';
import { buildMountainDog } from './dog.js';
import { createViewCuller } from './culling.js';
import { buildChunkedForest } from './forest.js';
import { createShadowSystem } from './shadows.js';
import { createMacroDofEffect } from './macroDof.js';
import {
  DEFAULT_TIME_H,
  TIME_MAX_H,
  TIME_MIN_H,
  evaluateTimeOfDay,
} from './timeOfDay.js';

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
  if (params.get('mobile') === '1') {
    document.body.classList.add('force-mobile');
  }

  const container = document.getElementById('app');

  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = isMobile ? THREE.PCFShadowMap : THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);
  const macroDof = createMacroDofEffect({ renderer, isMobile });

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#d2e2f2', 0.00068);

  const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.5, 4000);

  let currentTimeH = DEFAULT_TIME_H;
  const initTod = evaluateTimeOfDay(currentTimeH);
  const sunDir = initTod.lightDir.clone();
  const skyDome = createWinterSkyDome(initTod.sunDir);
  scene.add(skyDome);

  // Alpine winter sun with richer diorama ambient fill and soft shadow penumbra
  const sun = new THREE.DirectionalLight('#ffefd6', initTod.sunIntensity);
  sun.position.copy(sunDir).multiplyScalar(300);
  sun.castShadow = true;
  const shadowRes = isMobile ? 2048 : 4096;
  sun.shadow.mapSize.set(shadowRes, shadowRes);
  sun.shadow.camera.near = 25;
  sun.shadow.camera.far = 560;
  sun.shadow.camera.left = -215;
  sun.shadow.camera.right = 215;
  sun.shadow.camera.top = 215;
  sun.shadow.camera.bottom = -215;
  sun.shadow.bias = -0.00008;
  sun.shadow.normalBias = 0.03;
  sun.shadow.radius = initTod.dynamicShadowRadius;
  scene.add(sun);
  scene.add(sun.target);

  const hemi = new THREE.HemisphereLight('#7caee5', '#b0c7de', initTod.hemiIntensity);
  scene.add(hemi);

  const fillLight = new THREE.DirectionalLight('#b0cce9', initTod.fillIntensity);
  fillLight.position.set(220, 120, -210);
  scene.add(fillLight);

  const shadowCtrl = createShadowSystem({ renderer, scene, sun, sunDir, isMobile });

  const texLoader = new THREE.TextureLoader();
  const assetUrl = (name) => `${import.meta.env.BASE_URL}assets/${name}`;
  const [meta, terrainU16, horVerts, horIdx, chunksMeta, treesU16, liftsData, skiGraph, landmarksData, normalTex, surfaceTex, roadTex] = await Promise.all([
    fetch(assetUrl('sim_meta.json')).then((r) => r.json()),
    fetchBin(assetUrl('terrain_hi_u16.bin'), Uint16Array),
    fetchBin(assetUrl('horizon_lo.bin'), Float32Array),
    fetchBin(assetUrl('horizon_lo_idx.bin'), Uint32Array),
    fetch(assetUrl('trees_chunks.json')).then((r) => r.json()),
    fetchBin(assetUrl('trees_chunks_u16.bin'), Uint16Array),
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
  const terrMat = createSnowTerrainMaterial(normalTex, surfaceTex, roadTex, sunDir);
  const terrMesh = new THREE.Mesh(terrGeo, terrMat);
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

  // 3. Spatially Chunked Carpathian Spruce Forest (base_trees + gap-filling extra_trees)
  const forestCtrl = buildChunkedForest({ chunksMeta, treesU16, isMobile });
  scene.add(forestCtrl.group);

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
    treeObstacles: forestCtrl.treeObstacles,
    sampleTerrainY,
    sampleTerrainNormal,
    sprayController: sprayCtrl,
  });
  scene.add(dogCtrl.group);

  // 6. Subtle Valley Mist & Falling Snow
  const atmoCtrl = buildWinterAtmosphere(widthU, heightU, isMobile);
  scene.add(atmoCtrl.group);

  // Inject semi-baked static tree shadow lookup across scene materials
  shadowCtrl.attachToScene(scene, {
    skipObjects: [skyDome, horMesh, trailsCtrl.mesh, sprayCtrl.points, atmoCtrl.group],
    spruceMat: forestCtrl.treeMat,
  });

  // --- 7. Permanent View Mode Slider, Time-of-Day Slider & Skier Click-to-Follow ---
  const modeSlider = document.getElementById('mode-slider');
  const modeThumb = document.getElementById('mode-thumb');
  const modeButtons = Array.from(document.querySelectorAll('#mode-slider .mode-btn'));
  const dofToggleBtn = document.getElementById('dof-toggle-btn');
  const menuWrap = document.getElementById('menu-wrap');
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const menuFollowDogBtn = document.querySelector('#menu-dropdown [data-action="follow-dog"]');
  const timeSliderWrap = document.getElementById('time-slider-wrap');
  const timeKnob = document.getElementById('time-knob');
  const timeLabelEl = document.getElementById('time-label');
  const followPill = document.getElementById('follow-pill');
  const followStatusEl = document.getElementById('follow-status');

  const pendingBakeLightDir = new THREE.Vector3();
  const sEffectTint = new THREE.Color();
  let pendingBakeRaf = 0;

  function applyTimeOfDay(hours, { immediateBake = false } = {}) {
    currentTimeH = THREE.MathUtils.clamp(hours, TIME_MIN_H, TIME_MAX_H);
    const tod = evaluateTimeOfDay(currentTimeH);

    sun.color.copy(tod.sunColor);
    sun.intensity = tod.sunIntensity;
    sun.shadow.radius = tod.dynamicShadowRadius;

    hemi.color.copy(tod.hemiSkyColor);
    hemi.groundColor.copy(tod.hemiGroundColor);
    hemi.intensity = tod.hemiIntensity;

    fillLight.color.copy(tod.fillColor);
    fillLight.intensity = tod.fillIntensity;

    renderer.toneMappingExposure = tod.exposure;
    scene.fog.color.copy(tod.fogColor);
    document.body.style.background = `#${tod.fogColor.getHexString()}`;

    const skyU = skyDome.material.uniforms;
    skyU.uZenith.value.copy(tod.zenithColor);
    skyU.uHorizon.value.copy(tod.horizonColor);
    skyU.uSunGlow.value.copy(tod.sunGlowColor);
    skyU.uStarAlpha.value = tod.starAlpha;
    skyU.uSunDir.value.copy(tod.sunDir);

    const lum = THREE.MathUtils.clamp((tod.sunIntensity * 0.24 + tod.hemiIntensity * 0.55) / 1.28, 0.36, 1.0);
    sEffectTint.copy(tod.snowColor).multiplyScalar(lum);

    atmoCtrl.setTimeColors(tod.mistColor, tod.snowColor, tod.mistOpacity);
    trailsCtrl.setTimeColors(tod.fogColor, tod.trailTint);
    sprayCtrl.setTimeColors(tod.fogColor, sEffectTint);
    landmarksCtrl.setTimeColors(tod.fogColor, sEffectTint);
    landmarksCtrl.setNightGlow(tod.windowEmissive);
    shadowCtrl.setStaticShadowStrength(tod.staticShadowStrength);

    const pct = (currentTimeH - TIME_MIN_H) / (TIME_MAX_H - TIME_MIN_H);
    if (timeKnob) timeKnob.style.left = `${pct * 100}%`;
    if (timeLabelEl) timeLabelEl.textContent = tod.formatted;
    if (timeSliderWrap) {
      timeSliderWrap.setAttribute('aria-valuenow', currentTimeH.toFixed(2));
      timeSliderWrap.setAttribute('aria-valuetext', tod.formatted);
    }

    // Update light direction immediately for dynamic shadows/glints, and coalesce static tree bake to 1/frame while dragging
    shadowCtrl.setSunDirection(tod.lightDir, { forestCtrl: null, skyDome: null, terrainMat: terrMat });
    if (immediateBake) {
      if (pendingBakeRaf) {
        cancelAnimationFrame(pendingBakeRaf);
        pendingBakeRaf = 0;
      }
      shadowCtrl.setSunDirection(tod.lightDir, { forestCtrl, skyDome: null, terrainMat: terrMat });
    } else {
      pendingBakeLightDir.copy(tod.lightDir);
      if (!pendingBakeRaf) {
        pendingBakeRaf = requestAnimationFrame(() => {
          pendingBakeRaf = 0;
          shadowCtrl.setSunDirection(pendingBakeLightDir, {
            forestCtrl,
            skyDome: null,
            terrainMat: terrMat,
          });
        });
      }
    }
  }

  applyTimeOfDay(DEFAULT_TIME_H, { immediateBake: true });

  if (timeSliderWrap) {
    let draggingTime = false;
    const updateFromClientX = (clientX) => {
      const rect = timeSliderWrap.getBoundingClientRect();
      if (rect.width <= 1) return;
      const pct = THREE.MathUtils.clamp((clientX - rect.left) / rect.width, 0, 1);
      applyTimeOfDay(TIME_MIN_H + pct * (TIME_MAX_H - TIME_MIN_H));
    };

    timeSliderWrap.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      draggingTime = true;
      timeSliderWrap.setPointerCapture(e.pointerId);
      timeSliderWrap.classList.add('is-dragging');
      updateFromClientX(e.clientX);
    });

    timeSliderWrap.addEventListener('pointermove', (e) => {
      if (!draggingTime) return;
      e.stopPropagation();
      updateFromClientX(e.clientX);
    });

    const endDrag = (e) => {
      if (!draggingTime) return;
      e.stopPropagation();
      draggingTime = false;
      timeSliderWrap.classList.remove('is-dragging');
      if (timeSliderWrap.hasPointerCapture(e.pointerId)) {
        timeSliderWrap.releasePointerCapture(e.pointerId);
      }
    };

    timeSliderWrap.addEventListener('pointerup', endDrag);
    timeSliderWrap.addEventListener('pointercancel', endDrag);

    timeSliderWrap.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 1.0 : 0.25;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        applyTimeOfDay(currentTimeH - step, { immediateBake: true });
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        applyTimeOfDay(currentTimeH + step, { immediateBake: true });
      }
    });
  }

  let dofEnabled = false;
  let customFocusPoint = null;
  const focusPingEl = document.getElementById('focus-ping');
  const sFocusFwd = new THREE.Vector3();
  const sFocusDelta = new THREE.Vector3();

  function triggerFocusPing(clientX, clientY) {
    if (!focusPingEl) return;
    focusPingEl.style.left = `${clientX}px`;
    focusPingEl.style.top = `${clientY}px`;
    focusPingEl.classList.remove('is-pinging');
    void focusPingEl.offsetWidth;
    focusPingEl.classList.add('is-pinging');
  }

  function setDofEnabled(enabled) {
    dofEnabled = Boolean(enabled);
    if (!dofEnabled) {
      customFocusPoint = null;
    }
    if (dofToggleBtn) {
      dofToggleBtn.classList.toggle('is-active', dofEnabled);
      dofToggleBtn.setAttribute('aria-pressed', dofEnabled ? 'true' : 'false');
    }
  }
  if (dofToggleBtn) {
    dofToggleBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    dofToggleBtn.addEventListener('pointerup', (e) => e.stopPropagation());
    dofToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setDofEnabled(!dofEnabled);
    });
  }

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

  let menuOpen = false;
  function setMenuOpen(open) {
    menuOpen = Boolean(open);
    if (menuWrap) menuWrap.classList.toggle('is-open', menuOpen);
    if (menuToggleBtn) {
      menuToggleBtn.classList.toggle('is-active', menuOpen);
      menuToggleBtn.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    }
  }

  function syncMenuSelection() {
    if (menuFollowDogBtn) {
      menuFollowDogBtn.classList.toggle('is-active', followingDog);
    }
  }

  function updateModeSliderUI(mode, animate = true) {
    syncMenuSelection();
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
    customFocusPoint = null;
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
    customFocusPoint = null;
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
    customFocusPoint = null;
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
    customFocusPoint = null;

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
    setMenuOpen(false);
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

  if (menuWrap) {
    menuWrap.addEventListener('pointerdown', (e) => e.stopPropagation());
    menuWrap.addEventListener('pointerup', (e) => e.stopPropagation());
  }
  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(!menuOpen);
    });
  }
  if (menuFollowDogBtn) {
    menuFollowDogBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      enterFollowDogMode();
    });
  }
  window.addEventListener('pointerdown', (e) => {
    if (menuOpen && menuWrap && !menuWrap.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      return;
    }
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

  function pickWorldPointAtClientXY(clientX, clientY) {
    const rect = renderer.domElement.getBoundingClientRect();
    const xPx = clientX - rect.left;
    const yPx = clientY - rect.top;
    pointerNdc.set((xPx / rect.width) * 2 - 1, -(yPx / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointerNdc, camera);

    const targets = [terrMesh, landmarksCtrl.group, liftsCtrl.group];
    for (let i = 0; i < forestCtrl.chunks.length; i++) {
      const ch = forestCtrl.chunks[i];
      if (ch.mesh.visible && raycaster.ray.intersectsBox(ch.bounds)) {
        targets.push(ch.mesh);
      }
    }

    const hits = raycaster.intersectObjects(targets, true);
    const solidHit = hits.find((h) => !h.object.isPoints);
    if (solidHit) {
      return solidHit.point.clone();
    }

    const horHits = raycaster.intersectObject(horMesh, false);
    return horHits.length > 0 ? horHits[0].point.clone() : null;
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
    } else if (dofEnabled && followedSkierId === null && !followingDog) {
      const hitPt = pickWorldPointAtClientXY(e.clientX, e.clientY);
      if (hitPt) {
        customFocusPoint = hitPt;
        triggerFocusPing(e.clientX, e.clientY);
      }
    }
  });

  window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    macroDof.setSize(window.innerWidth, window.innerHeight);
    updateModeSliderUI(activeMode, false);
  });

  function focusPoint(x, y, z, dist, polarDeg, azimDeg) {
    transMode = 'none';
    followedSkierId = null;
    followingDog = false;
    customFocusPoint = null;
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
    nTrees: forestCtrl.totalTrees,
    forestInfo: {
      totalTrees: forestCtrl.totalTrees,
      baseTrees: forestCtrl.baseTrees,
      extraTrees: forestCtrl.extraTrees,
      chunkCount: forestCtrl.chunks.length,
    },
    nRoutes: skiGraph.routes.length,
    nLifts: liftsData.length,
    setLiftActive: liftsCtrl.setLiftActive,
    nSkiers: skiersCtrl.skiers.length,
    landmarks: landmarksData,
    enterFollowMode,
    enterFollowDogMode,
    getCullingStats: () => viewCuller.getStats(),
    getShadowStats: () => shadowCtrl.getStats(),
    getMacroDofState: () => macroDof.getState(),
    setDofEnabled,
    isDofEnabled: () => dofEnabled,
    getCustomFocusPoint: () => (customFocusPoint ? customFocusPoint.toArray() : null),
    setTimeOfDay: (h) => applyTimeOfDay(h, { immediateBake: true }),
    getTimeOfDay: () => currentTimeH,
    setSunDirection: (x, y, z) =>
      shadowCtrl.setSunDirection(new THREE.Vector3(x, y, z), {
        forestCtrl,
        skyDome,
        terrainMat: terrMat,
      }),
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

  const viewCuller = createViewCuller({
    fovPaddingDeg: 22,
    trailPaddingDeg: 32,
    forestPaddingDeg: 36,
    forestNearDist: 16,
  });

  const sSkierDelta = new THREE.Vector3();
  const sFollowGoal = new THREE.Vector3();

  let lastT = performance.now();
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    viewCuller.updateFromCamera(camera);
    forestCtrl.updateVisibility(viewCuller);
    liftsCtrl.advanceLifts(dt);
    skiersCtrl.updateSkiers(dt, now * 0.001, camera.position, viewCuller, followedSkierId);
    dogCtrl.update(dt, now * 0.001, skiersCtrl.skiers, camera.position);
    trailsCtrl.update(now * 0.001);
    sprayCtrl.update(now * 0.001, renderer.domElement.height);
    landmarksCtrl.updateLandmarks(now * 0.001);
    liftsCtrl.updateCarrierVisuals(viewCuller);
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

    shadowCtrl.updateDynamicShadow(camera, controls.target);

    if (followedSkierId !== null) {
      const sk = skiersCtrl.skiers[followedSkierId];
      if (sk) {
        sFollowGoal.set(sk.pos.x, sk.pos.y + 0.25, sk.pos.z);
      } else {
        sFollowGoal.copy(controls.target);
      }
    } else if (followingDog) {
      sFollowGoal.set(dogCtrl.pos.x, dogCtrl.pos.y + 0.16, dogCtrl.pos.z);
    } else if (customFocusPoint !== null) {
      sFollowGoal.copy(customFocusPoint);
    } else if (inspectTarget !== null) {
      sFollowGoal.copy(controls.target);
    } else {
      sFollowGoal.set(mountPivot.x, 38.0, mountPivot.z);
    }

    sFocusFwd.set(0, 0, -1).applyQuaternion(camera.quaternion);
    const subjectFocusDist = Math.max(
      camera.near + 0.1,
      sFocusDelta.subVectors(sFollowGoal, camera.position).dot(sFocusFwd)
    );

    macroDof.render(scene, camera, {
      active: dofEnabled,
      focusDist: subjectFocusDist,
      isDog: followingDog,
      dt,
    });
  }
  requestAnimationFrame(animate);
}

init().catch((err) => {
  console.error('Trostian 3D init failed:', err);
});
