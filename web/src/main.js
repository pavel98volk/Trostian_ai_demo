import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import {
  createMountCamera,
  MOUNT_MIN_POLAR,
  MOUNT_MAX_POLAR,
  MOUNT_MIN_DIST,
  MOUNT_MAX_DIST,
} from './mountCamera.js';
import { resolveTextureAsset } from 'virtual:texture-assets';
import './styles.css';
import { createHud } from './hud.js';
import { startDragHint } from './dragHint.js';
import { startUiHelper } from './uiHelper.js';
import {
  createGhostMaterial,
  createHorizonMaterial,
  createOldPaintedMetalMaterial,
  createSnowTerrainMaterial,
  createWinterSkyDome,
} from './materials.js';
import { buildSkiLifts } from './lifts.js';
import { buildSkiersSimulation, ENABLE_CENTER_EXPERIMENT_SLEIGHER } from './skiers.js';
import { buildWinterAtmosphere } from './atmosphere.js';
import { buildSkiTrails } from './trails.js';
import { buildSnowSpray } from './snowSpray.js';
import { buildLandmarks } from './landmarks.js';
import { buildMountainDog } from './dog.js';
import { buildMedicsSimulation } from './medics.js';
import { buildBilberryShrubs } from './shrubs.js';
import { createViewCuller } from './culling.js';
import { buildChunkedForest } from './forest.js';
import { buildHorizonTrees } from './horizonTrees.js';
import { createHorizonAtmosphere } from './horizonAtmosphere.js';
import { createShadowSystem } from './shadows.js';
import { createMacroDofEffect } from './macroDof.js';
import { buildMapOverlay, MAP_AZIMUTH_RAD, MAP_POLAR_RAD } from './mapOverlay.js';
import {
  NORMAL_FOV,
  MAP_FOV,
  easeInOutCubic,
  createMapTransitionState,
  initMapTransition,
  sampleMapTransition,
  sampleMapExitTransition,
} from './mapTransition.js';
import { createStreamField, prepareSpringCarveData, buildStreamsWaterMesh } from './springs.js';
import { configureCarveMaskTexture, configureCarveDetailTexture } from './snowCarveShader.js';
import { buildChunkedTerrain } from './terrain.js';
import { createPerfProfiler } from './perf.js';
import { createFramePacer } from './framePacer.js';
import { createInfoBubbleSystem } from './infoBubbles.js';
import { loadConfigs } from './config_uploader.js';
import { resolveHousesData } from './housesConfig.js';
import { registerConfiguredBubbles } from './infoBubblesConfig.js';
import { EXTENSION_REGISTRY, matchExtensionFromUrl } from './extensions/registry.js';
import { createExtensionHost } from './extensions/host.js';
import {
  buildGoogleMapsSatelliteUrl,
  buildShareMapUrl,
  buildShareViewUrl,
  copyTextToClipboard,
  createMapContextMenu,
  parseMapShareParams,
  parseViewShareParams,
} from './mapContextMenu.js';
import {
  DEFAULT_TIME_H,
  SEASON_WAIT_DAY_SWEEP_FRAC,
  TIME_MAX_H,
  TIME_MIN_H,
  evaluateDayLoop,
  evaluateTimeOfDay,
} from './timeOfDay.js';
import {
  decodeHorizon,
  decodeTerrainHi,
  decodeTreesCompact,
  fetchPackedBuffer,
} from './binaryAssets.js';

async function init() {
  const params = new URLSearchParams(window.location.search);
  const isCoarsePointer = Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
  const isMobile =
    params.get('mobile') === '1' ||
    (params.get('mobile') !== '0' &&
      (/Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
        (isCoarsePointer && Math.min(window.innerWidth, window.innerHeight) < 700)));
  if (params.get('mobile') === '1') {
    document.body.classList.add('force-mobile');
  }
  const bootMatch = matchExtensionFromUrl(params);
  let bootActiveManifest = bootMatch ? bootMatch.manifest : null;
  let bootExtPayload = null;
  if (bootActiveManifest) {
    if (typeof bootActiveManifest.beforeBoot === 'function') {
      bootExtPayload = await bootActiveManifest.beforeBoot({
        params,
        loaderEl: document.getElementById('loader'),
      });
      if (bootExtPayload === null) {
        bootActiveManifest = null;
      }
    } else {
      bootExtPayload = { paramKey: bootMatch.paramKey, paramValue: bootMatch.paramValue };
    }
  }
  const mapModeParam = params.get('map_mode');
  const startInMapMode =
    (params.has('map_mode') && mapModeParam !== '0' && mapModeParam !== 'false') ||
    window.location.hash.includes('map_mode');
  let pendingMapSharePose = startInMapMode ? parseMapShareParams(params) : null;
  let pendingViewSharePose = !startInMapMode ? parseViewShareParams(params) : null;
  const VALID_WEATHER_MODES = ['clear', 'foggy', 'clouds_below', 'snowfall'];
  const weatherParam = (params.get('weather') || 'clear').toLowerCase();
  const initialWeather = VALID_WEATHER_MODES.includes(weatherParam) ? weatherParam : 'clear';
  const riversParam = (params.get('rivers') || 'flat').toLowerCase();
  const riversMode = riversParam === 'nowater' || riversParam === 'off' ? riversParam : 'flat';
  const perfEnabled = params.get('perf') === '1';
  const rawPerfWindow = Number(params.get('perf_window'));
  const perfWindow =
    Number.isFinite(rawPerfWindow) && rawPerfWindow > 0
      ? Math.min(10000, Math.max(240, Math.round(rawPerfWindow)))
      : 240;

  const container = document.getElementById('app');

  const renderer = new THREE.WebGLRenderer({
    antialias: !isMobile,
    powerPreference: 'high-performance',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, isMobile ? 1.5 : 2));
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  renderer.shadowMap.enabled = !startInMapMode;
  renderer.shadowMap.type = THREE.VSMShadowMap;
  container.appendChild(renderer.domElement);
  const profiler = perfEnabled ? createPerfProfiler(renderer, { windowSize: perfWindow }) : null;
  const framePacer = createFramePacer({ enabled: false });
  const macroDof = createMacroDofEffect({ renderer, isMobile });

  const NORMAL_FOG_DENSITY = 0.00112;
  const MAP_FOG_DENSITY = 0.00018;
  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2('#d2e2f2', NORMAL_FOG_DENSITY);

  const camera = new THREE.PerspectiveCamera(NORMAL_FOV, window.innerWidth / window.innerHeight, 0.5, 4000);

  let currentTimeH = DEFAULT_TIME_H;
  const initTod = evaluateTimeOfDay(currentTimeH);
  const sunDir = initTod.lightDir.clone();
  const skyDome = createWinterSkyDome(initTod.sunDir);
  skyDome.renderOrder = 3;
  scene.add(skyDome);

  // Alpine winter sun with soft, blurry VSM shadows (1024 desktop / 512 mobile)
  const sun = new THREE.DirectionalLight('#ffefd6', initTod.sunIntensity);
  sun.position.copy(sunDir).multiplyScalar(300);
  sun.castShadow = !startInMapMode;
  const shadowRes = isMobile ? 512 : 1024;
  sun.shadow.mapSize.set(shadowRes, shadowRes);
  sun.shadow.camera.near = 25;
  sun.shadow.camera.far = 520;
  sun.shadow.camera.left = -185;
  sun.shadow.camera.right = 185;
  sun.shadow.camera.top = 185;
  sun.shadow.camera.bottom = -185;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.008;
  sun.shadow.radius = initTod.dynamicShadowRadius * 1.75;
  sun.shadow.blurSamples = isMobile ? 6 : 8;
  sun.shadow.intensity = startInMapMode ? 0.0 : initTod.dynamicShadowIntensity;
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
  const skipSkiGraph = startInMapMode || Boolean(bootActiveManifest?.bootSkipSim);
  const loaderTotal = skipSkiGraph ? 14 : 15;
  let loaderDone = 0;
  const tick = (pr) => Promise.resolve(pr).then((v) => { window.__loader?.progress(++loaderDone / loaderTotal); return v; });
  const [meta, terrainBuf, horizonBuf, chunksMeta, treesBuf, liftsData, initialSkiGraph, landmarksData, appConfigs, mapRoutesData, normalTex, surfaceTex, roadTex, streamTex, streamsData] = await Promise.all([
    tick(fetch(assetUrl('sim_meta.json')).then((r) => r.json())),
    tick(fetchPackedBuffer(assetUrl('terrain_hi.trb'))),
    tick(fetchPackedBuffer(assetUrl('horizon_lo.trb'))),
    tick(fetch(assetUrl('trees_chunks.json')).then((r) => r.json())),
    tick(fetchPackedBuffer(assetUrl('trees_chunks.trb'))),
    tick(fetch(assetUrl('lifts_sim.json')).then((r) => r.json())),
    skipSkiGraph ? Promise.resolve(null) : tick(fetch(assetUrl('ski_graph.json')).then((r) => r.json())),
    tick(fetch(assetUrl('landmarks.json')).then((r) => r.json())),
    tick(loadConfigs({ assetUrl })),
    tick(fetch(assetUrl('paths__fused/routes.json')).then((r) => r.json())),
    tick(texLoader.loadAsync(assetUrl(resolveTextureAsset('terrain_normal_3m.png')))),
    tick(texLoader.loadAsync(assetUrl(resolveTextureAsset('terrain_surface_3m.png')))),
    tick(texLoader.loadAsync(assetUrl(resolveTextureAsset('terrain_road_3m.png')))),
    tick(texLoader.loadAsync(assetUrl(resolveTextureAsset('terrain_stream_sdf.png'))).catch(() => null)),
    tick(fetch(assetUrl('streams.json')).then((r) => r.json()).catch(() => null)),
  ]);
  const { houses: housesConfig, infoBubbles: infoBubblesConfig, sim: simConfig = null } = appConfigs;
  let summerTex = null;
  let summerTexPromise = null;

  const { width_u: widthU, height_u: heightU, rows, cols, z_min_u: zMinU, z_max_u: zMaxU } = meta.terrain;
  const { data: terrainU16 } = decodeTerrainHi(terrainBuf);

  // Decode Uint16 terrain into Float32Array for fast skier physics sampling
  const terrainHiY = new Float32Array(rows * cols);
  const zSpan = zMaxU - zMinU;
  for (let i = 0; i < terrainHiY.length; i++) {
    terrainHiY[i] = zMinU + (terrainU16[i] / 65535.0) * zSpan;
  }

  // Mount View orbits a target sliding along the mountain slope (summit -> base ring)
  const mountPivot = new THREE.Vector3(meta.summit_top_3[0], 0, meta.summit_top_3[2]);
  const DEFAULT_ROTATE_SPEED = 1.0;
  const DEFAULT_ZOOM_SPEED = 1.0;

  const defaultTarget = mountPivot.clone();
  const defaultCamPos = new THREE.Vector3(mountPivot.x + 120, 194, mountPivot.z - 144);
  camera.position.copy(defaultCamPos);

  const controls = new OrbitControls(camera, renderer.domElement);
  const defaultMouseButtons = { ...controls.mouseButtons };
  const defaultTouches = { ...controls.touches };
  controls.target.copy(defaultTarget);
  controls.enableDamping = true;
  controls.dampingFactor = 0.06;
  controls.enablePan = false;
  controls.screenSpacePanning = false;
  controls.zoomToCursor = false;
  controls.minDistance = MOUNT_MIN_DIST;
  controls.maxDistance = MOUNT_MAX_DIST;
  controls.minPolarAngle = MOUNT_MIN_POLAR;
  controls.maxPolarAngle = MOUNT_MAX_POLAR;
  controls.enabled = false;
  controls.update();

  const mountLookMat = new THREE.Matrix4();
  const mountUp = new THREE.Vector3(0, 1, 0);
  function computeMountLookQuat(camPos, target, outQuat) {
    mountLookMat.lookAt(camPos, target, mountUp);
    return outQuat.setFromRotationMatrix(mountLookMat);
  }

  const meshStep = isMobile ? 2 : 1;
  const mRows = Math.floor((rows - 1) / meshStep) + 1;
  const mCols = Math.floor((cols - 1) / meshStep) + 1;

  // Build spatial stream carve field from all OSM waterways inside ROI
  const streamField = streamsData ? createStreamField(streamsData, widthU, heightU) : null;
  const springCarve =
    streamsData && streamField && riversMode !== 'off'
      ? prepareSpringCarveData({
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
        })
      : null;

  // Exact planar-triangle lookup matching chunked terrain LOD0 & procedural river valleys
  const sampleTerrainY = (xU, zU) => {
    const u = Math.max(0, Math.min(1, xU / widthU + 0.5)) * (mCols - 1);
    const v = Math.max(0, Math.min(1, zU / heightU + 0.5)) * (mRows - 1);
    const mc0 = Math.min(mCols - 2, Math.floor(u));
    const mr0 = Math.min(mRows - 2, Math.floor(v));
    if (springCarve && springCarve.isSwappedCell(mr0, mc0)) {
      const yV = springCarve.sampleValleyY(mr0, mc0, u, v);
      if (yV !== null) return yV;
    }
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

  const mountCam = createMountCamera({
    camera,
    domElement: renderer.domElement,
    target: controls.target,
    mountPivot,
    sampleTerrainY,
    terrainBounds: { widthU, heightU, zMinU, zMaxU },
    onUserInteract: () => {
      if (transMode !== 'none') {
        if (transMode === 'to_map' && mapMode) {
          setSceneFogDensity(MAP_FOG_DENSITY);
          applyMapControlsLock(mapFitDist);
        }
        transMode = 'none';
        mountCam.syncFromCamera(camera.position, controls.target);
      }
    },
  });

  {
    mountCam.setPose(
      {
        yaw: Math.atan2(120, -144),
        rho: 53.0,
        dist: 235,
      },
      { snap: true }
    );
    defaultTarget.copy(controls.target);
    defaultCamPos.copy(camera.position);
  }

  // 1. Unified 6x6 Chunked Terrain + Lean River Corridors sharing one material (rivers shaded on terrain)
  const terrMat = createSnowTerrainMaterial(normalTex, surfaceTex, roadTex, null, sunDir, {
    useValleyNormalBlend: Boolean(springCarve && springCarve.swappedCount > 0),
    streamTex: riversMode === 'flat' ? streamTex : null,
  });

  function loadSummerTexture() {
    if (summerTex) return Promise.resolve(summerTex);
    if (summerTexPromise) return summerTexPromise;
    summerTexPromise = texLoader
      .loadAsync(assetUrl(resolveTextureAsset('terrain_summer_1_5m.jpg')))
      .then((tex) => {
        summerTex = tex;
        terrMat.userData.setSummerTexture(tex);
        renderer.initTexture(tex);
        return tex;
      })
      .catch((err) => {
        summerTexPromise = null;
        throw err;
      });
    return summerTexPromise;
  }
  const terrainCtrl = buildChunkedTerrain({
    terrainHiY,
    rows,
    cols,
    mRows,
    mCols,
    meshStep,
    widthU,
    heightU,
    terrMat,
    springCarve,
  });
  scene.add(terrainCtrl.group);

  const streamsWater =
    streamsData && riversMode === 'flat'
      ? buildStreamsWaterMesh(streamsData, sampleTerrainY, {
          snowMixUniform: terrMat.userData.snowMixUniform,
        })
      : null;
  if (streamsWater?.mesh) {
    scene.add(streamsWater.mesh);
  }

  // 2. Real GEM-15 Carpathian Horizon Extension
  const horizonData = decodeHorizon(horizonBuf, widthU, heightU, sampleTerrainY);
  const { nVerts: nHorV, positions: hPos, forest: hForest, indices: horIdx } = horizonData;
  const hCol = new Float32Array(nHorV * 3);
  const hSumCol = new Float32Array(nHorV * 3);
  const cSnow = new THREE.Color('#eef4fb');
  const cForest = new THREE.Color('#395047');
  const cSumMeadow = new THREE.Color('#4f7039');
  const cSumForest = new THREE.Color('#28402d');
  const tmpC = new THREE.Color();
  for (let i = 0; i < nHorV; i++) {
    const forestF = hForest[i];
    const elevFactor = Math.min(1, Math.max(0, (hPos[i * 3 + 1] - 10) / 48));
    tmpC.copy(cSnow).lerp(cForest, forestF * (0.78 - 0.28 * elevFactor));
    hCol[i * 3 + 0] = tmpC.r;
    hCol[i * 3 + 1] = tmpC.g;
    hCol[i * 3 + 2] = tmpC.b;

    tmpC.copy(cSumMeadow).lerp(cSumForest, Math.min(1, forestF * 1.15));
    hSumCol[i * 3 + 0] = tmpC.r;
    hSumCol[i * 3 + 1] = tmpC.g;
    hSumCol[i * 3 + 2] = tmpC.b;
  }
  const horGeo = new THREE.BufferGeometry();
  horGeo.setAttribute('position', new THREE.BufferAttribute(hPos, 3));
  horGeo.setAttribute('color', new THREE.BufferAttribute(hCol, 3));
  horGeo.setAttribute('aSummerColor', new THREE.BufferAttribute(hSumCol, 3));
  horGeo.setAttribute('aForest', new THREE.BufferAttribute(hForest, 1));
  horGeo.setIndex(new THREE.BufferAttribute(horIdx, 1));
  horGeo.computeVertexNormals();
  const horizonAtmo = createHorizonAtmosphere({ widthU, heightU });
  const horMat = createHorizonMaterial(horizonAtmo);
  const horMesh = new THREE.Mesh(horGeo, horMat);
  horMesh.receiveShadow = false;
  horMesh.renderOrder = 2;
  scene.add(horMesh);

  let liftsCtrl = null;
  let landmarksCtrl = null;
  let trailsCtrl = null;
  let sprayCtrl = null;
  let baseSceneFogDensity = NORMAL_FOG_DENSITY;
  let weatherWasActive = false;
  let weatherCtrl = null;
  let extWeatherWind = null;
  let weatherLoadPromise = null;
  let weatherLoadingTarget = null;
  const sWeatherMod = {
    active: false,
    totalBlend: 0.0,
    fogDensity: NORMAL_FOG_DENSITY,
    overcast: 0.0,
    sunScale: 1.0,
    hemiScale: 1.0,
    fillScale: 1.0,
    shadowScale: 1.0,
    clearSnowScale: 1.0,
    clearMistScale: 1.0,
    horizonPreset: 'clear',
    horizonBlend: 0.0,
    horizonValleyBaseY: null,
    fogBlurStrength: 0.0,
    fogBlurNear: 4.0,
    fogBlurFar: 45.0,
  };
  const sWeatherUpdateOpts = {
    camera: null,
    tod: null,
    baseFogDensity: 0.00112,
    viewportHalfH: 400,
    outAtmoMod: sWeatherMod,
  };
  const sHorizonBlendOpts = { valleyBaseYOverride: null };
  const FOG_NOT_BASE_OPTS = { isBase: false };

  function setSceneFogDensity(density, { isBase = true } = {}) {
    if (isBase) baseSceneFogDensity = density;
    scene.fog.density = density;
    if (trailsCtrl) trailsCtrl.setFogDensity(density);
    if (sprayCtrl) sprayCtrl.setFogDensity(density);
    if (streamsWater) streamsWater.setFogDensity(density);
    if (liftsCtrl) liftsCtrl.setFogDensity(density);
    if (landmarksCtrl) landmarksCtrl.setFogDensity(density);
    const rawWash = THREE.MathUtils.clamp(
      (NORMAL_FOG_DENSITY - baseSceneFogDensity) / (NORMAL_FOG_DENSITY - MAP_FOG_DENSITY),
      0.0,
      1.0
    );
    const weatherSuppress = weatherCtrl && sWeatherMod.active ? sWeatherMod.totalBlend : 0.0;
    horizonAtmo.setMapWash(rawWash * (1.0 - weatherSuppress));
  }
  setSceneFogDensity(NORMAL_FOG_DENSITY);

  let horizonTreesCtrl = null;
  function ensureHorizonTrees() {
    if (horizonTreesCtrl) return horizonTreesCtrl;
    horizonTreesCtrl = buildHorizonTrees({
      horizonData,
      widthU,
      heightU,
      isMobile,
      sunDir,
      summerTUniform: horMat.userData.summerTUniform,
      horizonAtmo,
    });
    horizonTreesCtrl.setTimeColors(evaluateTimeOfDay(currentTimeH, seasonProgress));
    scene.add(horizonTreesCtrl.group);
    return horizonTreesCtrl;
  }

  // 3. Spatially Chunked Carpathian Spruce Forest (base_trees + gap-filling extra_trees)
  const treesData = decodeTreesCompact(treesBuf, chunksMeta);
  const forestCtrl = buildChunkedForest({
    chunksMeta,
    treesData,
    sampleTerrainY,
    enableExpSnowStrip: ENABLE_CENTER_EXPERIMENT_SLEIGHER,
  });
  scene.add(forestCtrl.group);

  // 4. Blue/Red Chairlift, S-Bar Seats & Blue П-Shaped Bugels (with Far West ghost lift)
  const metalMat = createOldPaintedMetalMaterial();
  const ghostMat = createGhostMaterial();
  liftsCtrl = buildSkiLifts(liftsData, metalMat, sampleTerrainY, ghostMat, {
    sampleTerrainNormal,
    snowMixUniform: terrMat.userData.snowMixUniform,
    sunDirUniform: terrMat.userData.sunDirUniform,
    enableExpPoleShader: ENABLE_CENTER_EXPERIMENT_SLEIGHER,
  });
  scene.add(liftsCtrl.group);

  // 4b. Landmarks: Houses (from houses.json), Grey 50m Radio Tower, 12-та станція Mid-Station, Wooden Bridge & Spring
  const resolvedHouses = resolveHousesData(housesConfig, sampleTerrainY);
  const skipInitialHouses = Boolean(bootActiveManifest?.bootSkipHouses);
  landmarksCtrl = buildLandmarks(landmarksData, metalMat, sampleTerrainY, terrMat.userData.snowMixUniform, {
    enableExpHutBreak: ENABLE_CENTER_EXPERIMENT_SLEIGHER,
    houses: resolvedHouses.activeHouses,
    skipHouses: skipInitialHouses,
  });
  scene.add(landmarksCtrl.group);

  function setStaticHousesVisible(visible) {
    if (visible) {
      landmarksCtrl.ensureHousesBuilt(resolvedHouses.activeHouses, shadowCtrl);
      landmarksCtrl.setHousesVisible(true);
    } else {
      landmarksCtrl.setHousesVisible(false);
    }
  }

  // 4c. Map Mode Overlay (trail & lift ribbons + 2D labels canvas)
  const mapOverlay = buildMapOverlay({
    mapRoutesData,
    sampleTerrainY,
    horizonMesh: horMesh,
    isMobile,
  });
  scene.add(mapOverlay.group);

  // 4d. 2D Screen-Space Info Bubbles
  const rawLocaleParam = String(params.get('lang') || params.get('locale') || '').toLowerCase();
  const initialLocale = rawLocaleParam.startsWith('en')
    ? 'en'
    : rawLocaleParam.startsWith('uk')
      ? 'uk'
      : infoBubblesConfig?.defaultLocale || 'uk';
  const infoBubbles = createInfoBubbleSystem({
    container: document.body,
    isMobile,
    locale: initialLocale,
    defaultLocale: infoBubblesConfig?.defaultLocale || 'uk',
  });
  function refreshInfoBubbles(customHousesById = null) {
    infoBubbles.clearAll();
    registerConfiguredBubbles({
      infoBubbles,
      bubblesConfig: infoBubblesConfig,
      housesById: customHousesById || resolvedHouses.byId,
      landmarksData,
      liftsData,
      liftsCtrl,
      sampleTerrainY,
    });
  }
  refreshInfoBubbles();

  // Inject semi-baked static tree shadow lookup across static scene materials (skip trees themselves)
  shadowCtrl.attachToScene(scene, {
    skipObjects: [skyDome, horMesh, mapOverlay.group, forestCtrl.group],
    spruceMat: forestCtrl.treeMat,
  });

  // 5. Lazy Skier/Dog/Trails/Atmosphere Initialization (deferred if opened directly in ?map_mode)
  let skiGraph = initialSkiGraph;
  let skiersCtrl = null;
  let dogCtrl = null;
  let medicsCtrl = null;
  let atmoCtrl = null;
  let skierMeshes = [];
  let dogMeshes = [];
  let simInitialized = false;
  let simInitPromise = null;

  // --- 7. Permanent View Mode Slider, Time-of-Day Slider & Skier Click-to-Follow ---
  const pendingBakeLightDir = new THREE.Vector3();
  const sEffectTint = new THREE.Color();
  let pendingBakeRaf = 0;

  let currentSeason = 'winter';
  let targetSeason = 'winter';
  let seasonPhase = 'idle'; // 'idle' | 'loading' | 'transition'
  let seasonAnimElapsed = 0;
  let seasonWaitCycleFrac = 0;
  let seasonTransStartFrac = 0;
  const SEASON_ANIM_DURATION = 2.2;
  const SEASON_DAY_LOOPS = 9;
  const SEASON_WAIT_CYCLE_SEC = 7.5;
  let seasonProgress = 0.0;
  let savedSeasonTimeH = DEFAULT_TIME_H;
  let shrubsCtrl = null;
  let userGraphicsQuality = 'normal';
  let mapAutoGraphicsActive = startInMapMode;
  let mapAutoLowTimer = 0;
  let effectiveGraphicsQuality = mapAutoGraphicsActive ? 'low' : userGraphicsQuality;
  let lowGraphics = effectiveGraphicsQuality === 'low';
  let userWeather = initialWeather;
  let mapAutoWeatherActive = startInMapMode;
  let lastActiveTod = initTod;
  horizonAtmo.setQuality(effectiveGraphicsQuality);
  let snowCarveStrengthOverride = null;
  let snowCarveAssetsLoaded = false;
  let snowCarveAssetsPromise = null;
  function loadSnowCarveAssets() {
    if (snowCarveAssetsLoaded) return Promise.resolve();
    if (snowCarveAssetsPromise) return snowCarveAssetsPromise;
    const maxAniso = renderer.capabilities.getMaxAnisotropy();
    snowCarveAssetsPromise = Promise.all([
      texLoader.loadAsync(assetUrl(resolveTextureAsset('terrain_carve_mask.png'))),
      texLoader.loadAsync(assetUrl(resolveTextureAsset('terrain_carve_tracks.png'))),
      texLoader.loadAsync(assetUrl(resolveTextureAsset('terrain_snow_detail.png'))),
      texLoader.loadAsync(assetUrl(resolveTextureAsset('terrain_snow_grain.png'))),
    ])
      .then(([rawMaskTex, rawTracksTex, rawDetailTex, rawGrainTex]) => {
        const maskTex = configureCarveMaskTexture(rawMaskTex);
        const tracksTex = configureCarveDetailTexture(rawTracksTex, maxAniso, 2);
        const detailTex = configureCarveDetailTexture(rawDetailTex, maxAniso, 2);
        const grainTex = configureCarveDetailTexture(rawGrainTex, maxAniso, 2);
        terrMat.userData.setSnowCarveTextures({ maskTex, tracksTex, detailTex, grainTex });
        renderer.initTexture(maskTex);
        renderer.initTexture(tracksTex);
        renderer.initTexture(detailTex);
        renderer.initTexture(grainTex);
        snowCarveAssetsLoaded = true;
        wakeMapRender();
      })
      .catch((err) => {
        snowCarveAssetsPromise = null;
        throw err;
      });
    return snowCarveAssetsPromise;
  }
  function syncSnowCarveState(highActive) {
    const effStrength = snowCarveStrengthOverride !== null ? snowCarveStrengthOverride : highActive ? 1.0 : 0.0;
    terrMat.userData.setSnowCarveEnabled(effStrength > 0.005);
    terrMat.userData.setSnowCarveConfig({ strength: effStrength });
    if (effStrength > 0.005) {
      loadSnowCarveAssets().catch((err) => console.warn('[CARVE] Failed to load assets:', err));
    }
  }
  syncSnowCarveState(effectiveGraphicsQuality === 'high');
  let dofEnabled = false;
  let simTimeScale = 1;
  const fastSimTimeScale = isMobile ? 5 : 10;
  let simTimeSec = 0;
  let customFocusPoint = null;
  let activeMode = startInMapMode ? 'map' : 'mount';
  let activeWest = 'high';
  let followedSkierId = null;
  let followingDog = false;
  let followingMedicId = null;
  let medicsDispatched = false;
  let mapMode = false;
  let rafId = 0;
  let mapIdleSleeping = false;
  let justWokeFromSleep = false;
  let mapRenderDirty = true;
  let mapIdleFrames = 0;
  let mapIdleSleepEnabled = true;
  let renderedFramesTotal = 0;
  const lastMapCamPos = new THREE.Vector3();
  const lastMapCamQuat = new THREE.Quaternion();
  const lastMapTgt = new THREE.Vector3();
  let lastMapFov = -1;

  function scheduleNextFrame() {
    if (rafId === 0) {
      rafId = requestAnimationFrame(animate);
    }
  }

  function wakeMapRender() {
    mapRenderDirty = true;
    mapIdleFrames = 0;
    if (mapIdleSleeping) {
      mapIdleSleeping = false;
      justWokeFromSleep = true;
      scheduleNextFrame();
    }
  }

  let isGizmoDragging = false;
  let simPaused = false;
  let cachedExtContext = null;

  function syncExtensionUrl(manifest, instance) {
    if (!manifest || manifest.syncUrl === false) return;
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete('ext');
    for (const alias of manifest.urlParams || []) {
      nextUrl.searchParams.delete(alias);
    }
    const customParams = instance?.getUrlParams?.();
    if (customParams && typeof customParams === 'object') {
      for (const [k, v] of Object.entries(customParams)) {
        if (v === null || v === undefined) nextUrl.searchParams.delete(k);
        else nextUrl.searchParams.set(k, String(v));
      }
    } else if (manifest.urlParams && manifest.urlParams.length > 0) {
      nextUrl.searchParams.set(manifest.urlParams[0], '1');
    } else {
      nextUrl.searchParams.set('ext', manifest.id);
    }
    window.history.replaceState(null, '', nextUrl.toString());
  }

  function clearExtensionUrl(manifest) {
    if (!manifest || manifest.syncUrl === false) return;
    const nextUrl = new URL(window.location.href);
    nextUrl.searchParams.delete('ext');
    for (const alias of manifest.urlParams || []) {
      nextUrl.searchParams.delete(alias);
    }
    window.history.replaceState(null, '', nextUrl.toString());
  }

  const isAnyModalOpen = () => infoBubbles.isModalOpen() || extensionHost.isModalOpen();

  const hud = createHud({
    timeMinH: TIME_MIN_H,
    timeMaxH: TIME_MAX_H,
    getCurrentTimeH: () => currentTimeH,
    getFollowingDog: () => followingDog,
    getFollowingMedic: () => followingMedicId !== null,
    getFollowedSkierId: () => followedSkierId,
    isModalOpen: isAnyModalOpen,
    shouldIgnoreShortcuts: () => extensionHost.blocksCoreShortcuts(),
    onSelectViewMode: (mode, westVariant) => selectViewMode(mode, westVariant),
    onTimeChange: (hours, immediateBake) => applyTimeOfDay(hours, { immediateBake }),
    onToggleDof: () => setDofEnabled(!dofEnabled),
    onToggleSpeed: () => setSimTimeScale(simTimeScale > 1 ? 1 : fastSimTimeScale),
    onFollowDog: () => enterFollowDogMode(),
    onFollowMedic: () => enterFollowMedicMode(),
    onSwitchSeason: () => triggerSeasonSwitch(),
    onWeatherChange: (w) => setWeather(w),
    onGraphicsQualityChange: (q) => setGraphicsQuality(q),
    onResetMapView: () => enterMapMode({ immediate: false }),
    onRotateMap: (deltaRad) => rotateMapByAzimuth(deltaRad),
  });
  hud.setGraphicsQuality(effectiveGraphicsQuality, { locked: false, mapAuto: mapAutoGraphicsActive });
  hud.setWeather(getEffectiveWeather(), { loading: false, mapAuto: mapAutoWeatherActive });
  hud.setSpeedScale(simTimeScale, fastSimTimeScale);

  function getExtensionContext() {
    if (cachedExtContext) return cachedExtContext;
    cachedExtContext = {
      scene,
      camera,
      renderer,
      domElement: renderer.domElement,
      isMobile,
      terrain: {
        sampleY: sampleTerrainY,
        sampleNormal: sampleTerrainNormal,
        bounds: { widthU, heightU, zMinU, zMaxU },
        getVisibleMeshes: () => terrainCtrl.getVisibleMeshes(),
        ctrl: terrainCtrl,
      },
      world: {
        landmarksData,
        liftsData,
        housesConfig,
        infoBubblesConfig,
        mapRoutesData,
        meta,
        getLiftsCtrl: () => liftsCtrl,
        rebuildLifts,
        landmarksCtrl,
        infoBubbles,
        shadowCtrl,
        forestCtrl,
        viewCuller,
        resolvedHouses,
        refreshInfoBubbles,
        setStaticHousesVisible,
      },
      sim: {
        isInitialized: () => simInitialized,
        ensureInitialized: ensureSimulationInitialized,
        setPaused: (paused) => {
          simPaused = Boolean(paused);
        },
        isPaused: () => simPaused,
        setVisible: setSimulationVisible,
        getSkiersCtrl: () => skiersCtrl,
        getDogCtrl: () => dogCtrl,
        getMedicsCtrl: () => medicsCtrl,
        getTrailsCtrl: () => trailsCtrl,
        getSprayCtrl: () => sprayCtrl,
        getTimeScale: () => simTimeScale,
        setTimeScale: setSimTimeScale,
      },
      cameraCtrl: {
        controls,
        mountCam,
        isMapMode: () => mapMode,
        exitMapMode,
        exitFlyMode: exitFlyCleanup,
        selectViewMode,
        returnToMountView,
        focusOnWorldPos,
        followPosition,
        setGizmoDragging: (dragging) => {
          isGizmoDragging = Boolean(dragging);
          syncControlsEnabled();
        },
        syncControlsEnabled,
        getCameraPose: () => ({
          position: camera.position.toArray(),
          quaternion: camera.quaternion.toArray(),
          fov: camera.fov,
        }),
        setCameraPose: ({ position, quaternion, fov } = {}) => {
          if (Array.isArray(position) && position.length === 3) {
            camera.position.set(position[0], position[1], position[2]);
          }
          if (Array.isArray(quaternion) && quaternion.length === 4) {
            camera.quaternion.set(quaternion[0], quaternion[1], quaternion[2], quaternion[3]);
          }
          if (Number.isFinite(fov) && Math.abs(camera.fov - fov) > 1e-4) {
            camera.fov = fov;
            camera.updateProjectionMatrix();
          }
        },
      },
      environment: {
        getTimeOfDay: () => currentTimeH,
        getLastTod: () => lastActiveTod,
        setTimeOfDay: applyTimeOfDay,
        getSeason: () => currentSeason,
        getSeasonProgress: () => seasonProgress,
        getSnowMix: () => terrMat.userData.snowMixUniform.value,
        getWeather: getEffectiveWeather,
        setWeather,
        setWeatherWind: (wind) => {
          extWeatherWind = wind || null;
          weatherCtrl?.setWindOverride?.(extWeatherWind);
        },
        getGraphicsQuality: () => effectiveGraphicsQuality,
        setGraphicsQuality,
        wakeMapRender,
      },
      hud,
      ui: {
        root: hud.getExtensionUiRoot(),
        topBarSlot: hud.getExtensionTopBarSlot(),
      },
      assets: {
        url: assetUrl,
        extensionUrl: (extId, relPath) => assetUrl(`extensions/${extId}/${relPath}`),
      },
      url: {
        sync: () => extensionHost.syncActiveUrl(),
      },
      exit: (opts) => extensionHost.deactivate(opts),
    };
    return cachedExtContext;
  }

  const extensionHost = createExtensionHost({
    getContext: getExtensionContext,
    hud,
    onBeforeActivate: async (instance) => {
      hud.closeMenus();
      closeCtxMenu();
      mapCtxMenu.close();
      infoBubbles.closeModal();
      if (instance.uiPolicy?.hide?.includes('info-bubbles')) {
        infoBubbles.setEnabled(false);
      }
      if (instance.simMode === 'static') {
        simPaused = true;
        setSimulationVisible(false);
      }
      if (instance.cameraOwnership === 'extension') {
        if (mapMode) exitMapMode({ keepOverlayForFade: false });
        if (flyMode) exitFlyCleanup();
        setFollowedSkierId(null);
        followingDog = false;
        followingMedicId = null;
        inspectTarget = null;
        customFocusPoint = null;
        transMode = 'none';
        transFromMap = false;
        hud.setFollowPillVisible(false);
      } else if (instance.disallowedViewModes?.includes(activeMode)) {
        returnToMountView(true);
      }
      syncControlsEnabled();
      wakeMapRender();
    },
    onAfterDeactivate: async (prevInstance, prevManifest, { restoreUrl } = {}) => {
      infoBubbles.setEnabled(true);
      if (prevInstance.simMode === 'static') {
        simPaused = false;
        if (!simInitialized && !mapMode) {
          await ensureSimulationInitialized();
        }
        setSimulationVisible(!mapMode);
      }
      if (prevInstance.cameraOwnership === 'extension') {
        restore3DControls();
        controls.enablePan = false;
        controls.minDistance = MOUNT_MIN_DIST;
        controls.maxDistance = MOUNT_MAX_DIST;
        controls.minPolarAngle = MOUNT_MIN_POLAR;
        controls.maxPolarAngle = MOUNT_MAX_POLAR;
        mountCam.syncFromCamera(camera.position, controls.target);
        updateModeSliderUI('mount', false);
      } else if (!mapMode && inspectTarget !== null) {
        controls.enablePan = false;
        controls.minDistance = 4.5;
      }
      isGizmoDragging = false;
      extWeatherWind = null;
      weatherCtrl?.setWindOverride?.(null);
      syncControlsEnabled();
      wakeMapRender();
      if (restoreUrl) {
        clearExtensionUrl(prevManifest);
      }
    },
    onUrlSync: syncExtensionUrl,
  });

  hud.setExtensionMenuEntries(EXTENSION_REGISTRY, {
    onActivate: (id) => extensionHost.activate(id),
    onExit: () => extensionHost.deactivate(),
  });

  function isUkrainianLocale() {
    const loc = String(infoBubbles?.getLocale?.() || initialLocale || 'uk').toLowerCase();
    return loc.startsWith('uk');
  }

  function formatMedicToast(kind, aheadCount = 0) {
    const uk = isUkrainianLocale();
    if (kind === 'on_the_way') {
      return uk ? 'Допомога вже в дорозі' : 'Help is on the way';
    }
    if (kind === 'busy_queue') {
      return uk
        ? `Усі медики зайняті, ${aheadCount} у черзі`
        : `All medics are busy, ${aheadCount} in queue`;
    }
    if (kind === 'no_active') {
      return uk ? 'Немає активних викликів медиків' : 'No active medic rescue';
    }
    return '';
  }

  function syncMedicsHudVisibility() {
    medicsDispatched = Boolean(medicsCtrl && medicsCtrl.hasActiveTeams());
    hud.setMedicButtonVisible(currentSeason === 'winter' && medicsDispatched);
  }

  function queueMedicsForInjuredSkier(sk) {
    if (!simInitialized || !medicsCtrl || currentSeason !== 'winter' || !sk) return;
    medicsCtrl.dispatch(sk);
    syncMedicsHudVisibility();
  }

  function handleHelpClick(person) {
    if (!simInitialized || !medicsCtrl || currentSeason !== 'winter' || !person) return;
    let team = medicsCtrl.getTeamForPatient(person);
    if (!team && !person.rescueDispatched) {
      medicsCtrl.dispatch(person);
      syncMedicsHudVisibility();
      team = medicsCtrl.getTeamForPatient(person);
    }
    if (team) {
      enterFollowMedicMode(team.id);
      hud.showToast(formatMedicToast('on_the_way'), 3500);
      return;
    }
    const aheadCount = medicsCtrl.getQueuePositionAhead(person);
    if (aheadCount >= 0) {
      hud.showToast(formatMedicToast('busy_queue', aheadCount), 3500);
    }
  }

  function dispatch_medics(person) {
    const target = typeof person === 'number' && skiersCtrl ? skiersCtrl.getActivePeople()[person] : person;
    if (!simInitialized || !medicsCtrl || currentSeason !== 'winter' || !target) return null;
    const team = medicsCtrl.dispatch(target);
    if (!team) return null;
    syncMedicsHudVisibility();
    const activeTeam = medicsCtrl.getTeamForPatient(target);
    if (activeTeam) {
      hud.showToast(formatMedicToast('on_the_way'), 3500);
    } else {
      const aheadCount = Math.max(0, medicsCtrl.getQueuePositionAhead(target));
      hud.showToast(formatMedicToast('busy_queue', aheadCount), 3500);
    }
    return team;
  }

  function setSimulationVisible(visible) {
    const show = Boolean(visible);
    if (skiersCtrl) skiersCtrl.group.visible = show;
    if (dogCtrl) dogCtrl.group.visible = show && currentSeason === 'winter';
    if (medicsCtrl) medicsCtrl.group.visible = show && currentSeason === 'winter';
    if (trailsCtrl) trailsCtrl.mesh.visible = show && currentSeason === 'winter';
    if (sprayCtrl) sprayCtrl.points.visible = show;
    if (atmoCtrl) atmoCtrl.group.visible = show;
    if (landmarksCtrl) landmarksCtrl.setSmokeVisible(show);
  }

  async function ensureSimulationInitialized() {
    if (simInitialized) return;
    if (simInitPromise) return simInitPromise;
    simInitPromise = (async () => {
      if (!skiGraph) {
        skiGraph = await fetch(assetUrl('ski_graph.json')).then((r) => r.json());
      }
      trailsCtrl = buildSkiTrails(isMobile, sampleTerrainY, sampleTerrainNormal, shadowCtrl);
      scene.add(trailsCtrl.mesh);
      trailsCtrl.setLighting(evaluateTimeOfDay(currentTimeH, seasonProgress));
      trailsCtrl.setHighGraphics(effectiveGraphicsQuality === 'high');
      sprayCtrl = buildSnowSpray(isMobile);
      scene.add(sprayCtrl.points);
      skiersCtrl = buildSkiersSimulation(
        liftsCtrl,
        skiGraph,
        sampleTerrainY,
        sampleTerrainNormal,
        trailsCtrl,
        isMobile,
        sprayCtrl,
        landmarksData,
        ghostMat,
        forestCtrl.treeObstacles,
        ENABLE_CENTER_EXPERIMENT_SLEIGHER
          ? {
              onHitTree: forestCtrl.stripTreeSnow,
              onHitHut: landmarksCtrl.hideHut,
              onHitPole: liftsCtrl.markPoleBlack,
            }
          : null,
        resolvedHouses.activeHouses,
        queueMedicsForInjuredSkier
      );
      scene.add(skiersCtrl.group);

      const activeHousesList = resolvedHouses.activeHouses;

      if (simConfig?.dog?.enabled !== false) {
        dogCtrl = buildMountainDog({
          skiGraph,
          liftsData,
          landmarksData,
          houses: activeHousesList,
          treeObstacles: forestCtrl.treeObstacles,
          sampleTerrainY,
          sampleTerrainNormal,
          sprayController: sprayCtrl,
          dogConfig: simConfig?.dog || null,
        });
        scene.add(dogCtrl.group);
      } else {
        dogCtrl = null;
      }

      if (simConfig?.medics?.enabled !== false) {
        medicsCtrl = buildMedicsSimulation({
          liftsCtrl,
          skiGraph,
          mapRoutesData,
          landmarksData,
          houses: activeHousesList,
          treeObstacles: forestCtrl.treeObstacles,
          sampleTerrainY,
          sampleTerrainNormal,
          trailsCtrl,
          sprayCtrl,
          skiersCtrl,
          isMobile,
          medicsConfig: simConfig?.medics || null,
          onTeamFinished: (team) => {
            syncMedicsHudVisibility();
            if (followingMedicId === team.id || (team.patient && followedSkierId === team.patient.id)) {
              returnToMountView();
            }
          },
        });
        scene.add(medicsCtrl.group);
      } else {
        medicsCtrl = null;
      }

      atmoCtrl = buildWinterAtmosphere(widthU, heightU, isMobile);
      scene.add(atmoCtrl.group);

      shadowCtrl.attachToScene(skiersCtrl.group);
      if (dogCtrl) shadowCtrl.attachToScene(dogCtrl.group);
      if (medicsCtrl) shadowCtrl.attachToMaterial(medicsCtrl.material);
      skierMeshes = skiersCtrl.pickableMeshes;
      dogMeshes = dogCtrl ? dogCtrl.pickableMeshes : [];

      simInitialized = true;
      if (currentSeason === 'summer') {
        skiersCtrl.setSeason('summer');
        if (medicsCtrl) medicsCtrl.setSeason('summer');
      }
      setSimulationVisible(!mapMode);
      applyTimeOfDay(currentTimeH, { skipForestBake: true });
    })();
    return simInitPromise;
  }

  if (!startInMapMode && !bootActiveManifest?.bootSkipSim) {
    await ensureSimulationInitialized();
  }

  function rebuildLifts({ housesById = null } = {}) {
    const prevCenterConfig = liftsCtrl.centerConfig ? { ...liftsCtrl.centerConfig } : undefined;
    const prevActive = new Map();
    for (const ls of liftsCtrl.liftSimData || []) {
      prevActive.set(ls.id, ls.active);
    }
    liftsCtrl.dispose?.();
    liftsCtrl = buildSkiLifts(liftsData, metalMat, sampleTerrainY, ghostMat, {
      sampleTerrainNormal,
      snowMixUniform: terrMat.userData.snowMixUniform,
      sunDirUniform: terrMat.userData.sunDirUniform,
      enableExpPoleShader: ENABLE_CENTER_EXPERIMENT_SLEIGHER,
      ...(prevCenterConfig ? { centerConfig: prevCenterConfig } : {}),
    });
    for (const [id, active] of prevActive.entries()) {
      liftsCtrl.setLiftActive(id, active);
    }
    const snowMix = terrMat.userData.snowMixUniform.value;
    liftsCtrl.setSnowVisible(snowMix > 0.35);
    liftsCtrl.setSeason(currentSeason === 'summer' ? 'summer' : 'winter');
    const tod = evaluateTimeOfDay(currentTimeH, seasonProgress);
    liftsCtrl.setTimeColors(tod.fogColor, tod.trailTint, tod.sunIntensity);
    scene.add(liftsCtrl.group);
    shadowCtrl.attachToScene(liftsCtrl.group);
    liftsCtrl.updateCarrierVisuals(viewCuller);
    wakeMapRender();
    refreshInfoBubbles(housesById);
    return liftsCtrl;
  }

  function ensureShrubs() {
    if (shrubsCtrl) return shrubsCtrl;
    if (!summerTex) return null;
    shrubsCtrl = buildBilberryShrubs({
      summerImg: summerTex.image,
      surfaceImg: surfaceTex.image,
      roadImg: roadTex.image,
      houses: resolvedHouses.activeHouses,
      streamField,
      widthU,
      heightU,
      sampleTerrainY,
      sampleTerrainNormal,
      isMobile,
    });
    shadowCtrl.attachToMaterial(shrubsCtrl.shrubMat, { normalBias: 0.02, depthBias: -0.00015 });
    scene.add(shrubsCtrl.group);
    return shrubsCtrl;
  }

  function applySeasonVisuals(progress) {
    const p = THREE.MathUtils.clamp(progress, 0, 1);
    const snowMix = 1.0 - p;
    terrMat.userData.snowMixUniform.value = snowMix;
    forestCtrl.setSeasonState(p, snowMix);
    horMat.userData.summerTUniform.value = p;

    const snowFade = THREE.MathUtils.smoothstep(p, 0.0, 0.55);
    const clearSnowFactor = weatherCtrl && sWeatherMod.active ? sWeatherMod.clearSnowScale : 1.0;
    if (atmoCtrl) atmoCtrl.setSnowOpacity((1.0 - snowFade) * clearSnowFactor);

    const showRoofSnow = snowMix > 0.35;
    landmarksCtrl.setSnowVisible(showRoofSnow);
    liftsCtrl.setSnowVisible(showRoofSnow);
    extensionHost.getActive()?.onSeasonVisualsChange?.(snowMix, p);

    if (shrubsCtrl || (p > 0.74 && summerTex)) {
      const sh = ensureShrubs();
      if (sh) {
        const shrubT = THREE.MathUtils.smoothstep(p, 0.74, 1.0);
        sh.setGrowth(shrubT);
      }
    }
  }

  function applyTimeOfDay(hours, { immediateBake = false, skipForestBake = false, todOverride = null } = {}) {
    wakeMapRender();
    currentTimeH = THREE.MathUtils.clamp(hours, TIME_MIN_H, TIME_MAX_H);
    const tod = todOverride || evaluateTimeOfDay(currentTimeH, seasonProgress);
    lastActiveTod = tod;

    const wActive = Boolean(weatherCtrl && sWeatherMod.active);
    const sunScale = wActive ? sWeatherMod.sunScale : 1.0;
    const hemiScale = wActive ? sWeatherMod.hemiScale : 1.0;
    const fillScale = wActive ? sWeatherMod.fillScale : 1.0;
    const shadowScale = wActive ? sWeatherMod.shadowScale : 1.0;

    sun.color.copy(tod.sunColor);
    sun.intensity = tod.sunIntensity * sunScale;
    sun.shadow.radius = tod.dynamicShadowRadius * 1.75;
    sun.shadow.intensity = lowGraphics ? 0.0 : tod.dynamicShadowIntensity * shadowScale;

    hemi.color.copy(tod.hemiSkyColor);
    hemi.groundColor.copy(tod.hemiGroundColor);
    hemi.intensity = tod.hemiIntensity * hemiScale;

    fillLight.color.copy(tod.fillColor);
    fillLight.intensity = tod.fillIntensity * fillScale;

    renderer.toneMappingExposure = tod.exposure;
    scene.fog.color.copy(tod.fogColor);
    document.body.style.background = `#${tod.fogColor.getHexString()}`;

    const skyU = skyDome.material.uniforms;
    skyU.uZenith.value.copy(tod.zenithColor);
    skyU.uHorizon.value.copy(tod.horizonColor);
    skyU.uSunGlow.value.copy(tod.sunGlowColor);
    skyU.uStarAlpha.value = tod.starAlpha;
    skyU.uSunDir.value.copy(tod.sunDir);
    skyU.uOvercast.value = wActive ? sWeatherMod.overcast : 0.0;
    skyU.uOvercastColor.value.copy(tod.fogColor);

    const lum = THREE.MathUtils.clamp((tod.sunIntensity * sunScale * 0.24 + tod.hemiIntensity * hemiScale * 0.55) / 1.28, 0.36, 1.0);
    sEffectTint.copy(tod.snowColor).multiplyScalar(lum);

    if (atmoCtrl) {
      atmoCtrl.setTimeColors(
        tod.mistColor,
        tod.snowColor,
        tod.mistOpacity * (wActive ? sWeatherMod.clearMistScale : 1.0)
      );
    }
    if (trailsCtrl) {
      trailsCtrl.setTimeColors(tod.fogColor, tod.trailTint);
      trailsCtrl.setLighting(tod);
    }
    liftsCtrl.setTimeColors(tod.fogColor, tod.trailTint, tod.sunIntensity * sunScale);
    if (sprayCtrl) sprayCtrl.setTimeColors(tod.fogColor, sEffectTint);
    landmarksCtrl.setTimeColors(tod.fogColor, sEffectTint);
    if (streamsWater) streamsWater.setLighting(tod.fogColor, sEffectTint);
    if (horizonTreesCtrl) horizonTreesCtrl.setTimeColors(tod);
    horizonAtmo.setTimeOfDay(tod, seasonProgress);
    landmarksCtrl.setNightGlow(tod.windowEmissive, tod.hours);
    if (skiersCtrl) skiersCtrl.setNightGlow(tod.windowEmissive);
    extensionHost.getActive()?.onTimeOfDayChange?.(tod, tod.hours);
    shadowCtrl.setStaticShadowStrength(lowGraphics ? 0.0 : tod.staticShadowStrength * shadowScale);

    hud.setTimeDisplay(currentTimeH, tod.formatted);

    // Update light direction immediately for dynamic shadows/glints, and coalesce static tree bake to 1/frame while dragging
    shadowCtrl.setSunDirection(tod.lightDir, { forestCtrl: null, skyDome: null, terrainMat: terrMat });
    if (skipForestBake || lowGraphics) return;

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

  const sFocusFwd = new THREE.Vector3();
  const sFocusDelta = new THREE.Vector3();

  function setDofEnabled(enabled) {
    dofEnabled = Boolean(enabled);
    if (!dofEnabled) {
      customFocusPoint = null;
    }
    hud.setDofActive(dofEnabled);
  }

  function setSimTimeScale(scale) {
    const n = Number(scale);
    simTimeScale = n > 1 ? Math.min(fastSimTimeScale, Math.round(n)) : 1;
    hud.setSpeedScale(simTimeScale, fastSimTimeScale);
  }

  function setFollowedSkierId(nextId) {
    if (ENABLE_CENTER_EXPERIMENT_SLEIGHER && followedSkierId !== null && followedSkierId !== nextId) {
      skiersCtrl.defocusTempSleigher(followedSkierId);
    }
    followedSkierId = nextId;
  }
  function formatFollowLabel(sk, skierId) {
    const status = skiersCtrl.getSkierStatus(skierId);
    return sk?.name ? `Following ${status}` : `Following #${skierId + 1} - ${status}`;
  }
  let inspectTarget = null;
  const prevSkierPos = new THREE.Vector3();
  const savedMountCamPos = defaultCamPos.clone();
  const savedMountTarget = defaultTarget.clone();

  const sMapSph = new THREE.Spherical();
  const sMapMat = new THREE.Matrix4();
  const sWorldUp = new THREE.Vector3(0, 1, 0);
  const sCompRight = new THREE.Vector3();
  const sCompUp = new THREE.Vector3();
  const sMapRotOffset = new THREE.Vector3();
  const sMapRotAxis = new THREE.Vector3(0, 1, 0);
  let mapFitDist = 360;

  function rotateMapByAzimuth(deltaRad) {
    if (!mapMode || transMode !== 'none' || !Number.isFinite(deltaRad) || Math.abs(deltaRad) < 1e-6) return;
    wakeMapRender();
    sMapRotOffset.subVectors(camera.position, controls.target);
    sMapRotOffset.applyAxisAngle(sMapRotAxis, deltaRad);
    camera.position.copy(controls.target).add(sMapRotOffset);
    camera.lookAt(controls.target);
    controls.update();
    updateCompassFromCamera();
  }

  function computeMapFitPose(outTarget, outCamPos) {
    const b = mapOverlay.bounds;
    outTarget.set(b.centerX, b.centerY, b.centerZ);
    const vFov = THREE.MathUtils.degToRad(MAP_FOV);
    const tanHalfV = Math.max(1e-4, Math.tan(vFov * 0.5));
    const tanHalfH = Math.max(1e-4, tanHalfV * camera.aspect);
    const distH = (b.spanW * 0.5 * 1.05) / tanHalfH;
    const distV = (b.spanH * 0.5 * 1.14) / tanHalfV;
    const fitDist = Math.max(distH, distV);
    sMapSph.set(fitDist, MAP_POLAR_RAD, MAP_AZIMUTH_RAD);
    outCamPos.setFromSpherical(sMapSph).add(outTarget);
    return fitDist;
  }

  function applyMapControlsLock(fitDist) {
    const isTouchDevice = isMobile || Boolean(window.matchMedia?.('(pointer: coarse)')?.matches);
    controls.enableDamping = !isTouchDevice;
    controls.enableRotate = false;
    controls.enablePan = true;
    controls.enableZoom = true;
    controls.screenSpacePanning = false;
    controls.zoomToCursor = true;
    controls.mouseButtons.LEFT = THREE.MOUSE.PAN;
    controls.mouseButtons.RIGHT = THREE.MOUSE.PAN;
    controls.touches.ONE = THREE.TOUCH.PAN;
    controls.touches.TWO = THREE.TOUCH.DOLLY_PAN;
    controls.minPolarAngle = MAP_POLAR_RAD;
    controls.maxPolarAngle = MAP_POLAR_RAD;
    controls.minAzimuthAngle = -Infinity;
    controls.maxAzimuthAngle = Infinity;
    controls.minDistance = 42;
    controls.maxDistance = Math.max(fitDist * 1.75, 520);
    controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
    controls.zoomSpeed = DEFAULT_ZOOM_SPEED;
  }

  function restore3DControls() {
    controls.enableDamping = true;
    controls.enableRotate = true;
    controls.enableZoom = true;
    controls.screenSpacePanning = false;
    controls.zoomToCursor = false;
    controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
    controls.zoomSpeed = DEFAULT_ZOOM_SPEED;
    controls.minAzimuthAngle = -Infinity;
    controls.maxAzimuthAngle = Infinity;
    controls.mouseButtons.LEFT = defaultMouseButtons.LEFT;
    controls.mouseButtons.MIDDLE = defaultMouseButtons.MIDDLE;
    controls.mouseButtons.RIGHT = defaultMouseButtons.RIGHT;
    controls.touches.ONE = defaultTouches.ONE;
    controls.touches.TWO = defaultTouches.TWO;
  }

  let lastCompassDeg = THREE.MathUtils.radToDeg(MAP_AZIMUTH_RAD);
  function updateCompassFromCamera() {
    sCompRight.set(1, 0, 0).applyQuaternion(camera.quaternion);
    sCompUp.set(0, 1, 0).applyQuaternion(camera.quaternion);
    const deg = THREE.MathUtils.radToDeg(Math.atan2(-sCompRight.z, -sCompUp.z));
    lastCompassDeg = deg;
    hud.setCompassAngle(deg);
  }

  function getCurrentMapState() {
    const dist = camera.position.distanceTo(controls.target);
    const azimDeg = THREE.MathUtils.radToDeg(
      Math.atan2(camera.position.x - controls.target.x, camera.position.z - controls.target.z)
    );
    return {
      x: controls.target.x,
      z: controls.target.z,
      dist,
      azimDeg,
      compassDeg: lastCompassDeg,
    };
  }

  function getCurrentViewShareState() {
    if (flyMode) {
      return {
        mode: 'fly',
        cx: camera.position.x,
        cy: camera.position.y,
        cz: camera.position.z,
        yaw: THREE.MathUtils.radToDeg(flyYaw),
        pitch: THREE.MathUtils.radToDeg(flyPitch),
      };
    }
    if (inspectTarget !== null) {
      return {
        mode: activeMode || 'mount',
        west: activeWest,
        cx: camera.position.x,
        cy: camera.position.y,
        cz: camera.position.z,
        tx: controls.target.x,
        ty: controls.target.y,
        tz: controls.target.z,
      };
    }
    if (followedSkierId !== null || followingDog || followingMedicId !== null) {
      return {
        mode: 'orbit',
        cx: camera.position.x,
        cy: camera.position.y,
        cz: camera.position.z,
        tx: controls.target.x,
        ty: controls.target.y,
        tz: controls.target.z,
      };
    }
    return {
      mode: 'mount',
      cx: camera.position.x,
      cy: camera.position.y,
      cz: camera.position.z,
      tx: controls.target.x,
      ty: controls.target.y,
      tz: controls.target.z,
    };
  }

  function enterMapMode({ immediate = false } = {}) {
    wakeMapRender();
    hud.closeMenus();
    transFromMap = false;
    const wasAlreadyMap = mapMode;
    const wasFly = flyMode;
    const startFog = scene.fog.density;
    if (wasFly) {
      sFlyStartFwd.set(0, 0, -1).applyQuaternion(camera.quaternion);
      sStartTgt.copy(camera.position).addScaledVector(sFlyStartFwd, 40);
      sStartTgt.y = Math.max(sStartTgt.y, sampleTerrainY(sStartTgt.x, sStartTgt.z));
      exitFlyCleanup();
    } else {
      sStartTgt.copy(controls.target);
    }
    if (activeMode === 'mount' && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(controls.target);
    }
    setFollowedSkierId(null);
    followingDog = false;
    followingMedicId = null;
    inspectTarget = null;
    customFocusPoint = null;
    hud.setFollowPillVisible(false);

    mapMode = true;
    syncControlsEnabled();
    extensionHost.getActive()?.onMapModeChange?.(true);
    if (mapAutoLowTimer) {
      clearTimeout(mapAutoLowTimer);
      mapAutoLowTimer = 0;
    }
    if (!wasAlreadyMap) {
      mapAutoWeatherActive = true;
      applyEffectiveWeather();
      if (immediate) {
        mapAutoGraphicsActive = true;
      } else {
        mapAutoGraphicsActive = false;
        mapAutoLowTimer = window.setTimeout(() => {
          mapAutoLowTimer = 0;
          if (!mapMode) return;
          mapAutoGraphicsActive = true;
          applyEffectiveGraphics({ skipForestBake: true });
        }, 1000);
      }
    }
    applyEffectiveGraphics({ skipForestBake: true });
    hud.setMapModeActive(true);
    setSimulationVisible(false);
    renderer.domElement.style.cursor = 'grab';

    mapFitDist = computeMapFitPose(transEndTgt, transEndCam);
    let initMapDist = isMobile ? Math.max(42, mapFitDist * 0.5) : mapFitDist;
    if (immediate && pendingMapSharePose) {
      const share = pendingMapSharePose;
      pendingMapSharePose = null;
      const b = mapOverlay.bounds;
      const pad = 45;
      transEndTgt.set(
        THREE.MathUtils.clamp(share.x, b.minX - pad, b.maxX + pad),
        b.centerY,
        THREE.MathUtils.clamp(share.z, b.minZ - pad, b.maxZ + pad)
      );
      initMapDist = THREE.MathUtils.clamp(share.dist, 42, Math.max(mapFitDist * 1.75, 520));
      sMapSph.set(initMapDist, MAP_POLAR_RAD, share.azimRad);
      transEndCam.setFromSpherical(sMapSph).add(transEndTgt);
    } else if (initMapDist !== mapFitDist) {
      sMapSph.set(initMapDist, MAP_POLAR_RAD, MAP_AZIMUTH_RAD);
      transEndCam.setFromSpherical(sMapSph).add(transEndTgt);
    }
    sMapMat.lookAt(transEndCam, transEndTgt, sWorldUp);
    transEndQuat.setFromRotationMatrix(sMapMat);

    if (immediate) {
      transMode = 'none';
      if (Math.abs(camera.fov - MAP_FOV) > 1e-3) {
        camera.fov = MAP_FOV;
        camera.updateProjectionMatrix();
      }
      setSceneFogDensity(MAP_FOG_DENSITY);
      mapOverlay.setFade(1);
      mapOverlay.setVisible(true);
      controls.target.copy(transEndTgt);
      camera.position.copy(transEndCam);
      camera.quaternion.copy(transEndQuat);
      applyMapControlsLock(mapFitDist);
      controls.update();
      updateCompassFromCamera();
      mapOverlay.update(camera, initMapDist, mapFitDist, true);
    } else {
      restore3DControls();
      controls.enablePan = false;
      controls.zoomToCursor = false;
      transMode = 'to_map';
      transElapsed = 0;
      transDuration = wasAlreadyMap ? 0.75 : 1.45;
      transStartCam.copy(camera.position);
      transStartTgt.copy(sStartTgt);
      transStartQuat.copy(camera.quaternion);
      transStartFov = camera.fov;
      transEndFov = MAP_FOV;
      initMapTransition(mapTransState, {
        startCam: transStartCam,
        startTgt: transStartTgt,
        endCam: transEndCam,
        endTgt: transEndTgt,
        startFov: camera.fov,
        endFov: MAP_FOV,
        startFog,
        endFog: MAP_FOG_DENSITY,
        alreadyInMap: wasAlreadyMap,
      });
      mapOverlay.setFade(wasAlreadyMap ? 1 : 0);
      mapOverlay.setVisible(true);
    }
    updateModeSliderUI('map', !immediate);
  }

  function exitMapMode({ keepOverlayForFade = false } = {}) {
    if (!mapMode) return;
    wakeMapRender();
    mapCtxMenu.close();
    if (mapAutoLowTimer) {
      clearTimeout(mapAutoLowTimer);
      mapAutoLowTimer = 0;
    }
    mapMode = false;
    mapAutoGraphicsActive = false;
    mapAutoWeatherActive = false;
    extensionHost.getActive()?.onMapModeChange?.(false);
    hud.setMapModeActive(false);
    if (!keepOverlayForFade) {
      mapOverlay.setFade(1);
      mapOverlay.setVisible(false);
      setSceneFogDensity(NORMAL_FOG_DENSITY);
    }
    restore3DControls();
    syncControlsEnabled();
    applyEffectiveGraphics();
    applyEffectiveWeather();
    if (simInitialized && !simPaused) {
      setSimulationVisible(true);
    }
  }

  function startFromMapTransition(duration = 1.45) {
    transFromMap = true;
    transDuration = duration;
    initMapTransition(mapTransState, {
      startCam: transStartCam,
      startTgt: transStartTgt,
      endCam: transEndCam,
      endTgt: transEndTgt,
      startFov: camera.fov,
      endFov: NORMAL_FOV,
      startFog: scene.fog.density,
      endFog: NORMAL_FOG_DENSITY,
      alreadyInMap: false,
    });
  }

  // Smooth camera transition state ('none' | 'to_follow' | 'to_follow_dog' | 'to_inspect' | 'to_mount' | 'to_map')
  let transMode = 'none';
  let transFromMap = false;
  let transElapsed = 0;
  let transDuration = 0.7;
  let transStartFov = NORMAL_FOV;
  let transEndFov = NORMAL_FOV;
  const transStartCam = new THREE.Vector3();
  const transStartTgt = new THREE.Vector3();
  const transEndCam = new THREE.Vector3();
  const transEndTgt = new THREE.Vector3();
  const transStartQuat = new THREE.Quaternion();
  const transEndQuat = new THREE.Quaternion();
  const mapTransState = createMapTransitionState();
  const sMapTransOut = {
    tgtX: 0,
    tgtY: 0,
    tgtZ: 0,
    camX: 0,
    camY: 0,
    camZ: 0,
    fov: NORMAL_FOV,
    fog: NORMAL_FOG_DENSITY,
    overlayFade: 1,
    lookBlend: 1,
  };
  const sMapLookQuat = new THREE.Quaternion();
  const sFlyStartFwd = new THREE.Vector3();
  const sStartTgt = new THREE.Vector3();
  let lastStatusUpdate = 0;

  // ---- Floating camera (free-fly) mode ----
  let flyMode = false;
  let flyYaw = 0;
  let flyPitch = 0;
  let flyTargetYaw = 0;
  let flyTargetPitch = 0;
  let flyDragId = null;
  let flyLastX = 0;
  let flyLastY = 0;

  const isMountViewActive = () =>
    !flyMode &&
    !mapMode &&
    inspectTarget === null &&
    followedSkierId === null &&
    !followingDog &&
    followingMedicId === null;

  function syncControlsEnabled() {
    const activeExt = extensionHost.getActive();
    if (activeExt?.cameraOwnership === 'extension') {
      controls.enabled = false;
      mountCam.setEnabled(false);
      return;
    }
    const blocked = isAnyModalOpen() || isGizmoDragging;
    const useMount = isMountViewActive();
    controls.enabled = !blocked && !flyMode && !useMount;
    mountCam.setEnabled(!blocked && useMount);
  }

  function focusOnWorldPos(x, y, z, dist = 6.5) {
    if (mapMode) exitMapMode({ keepOverlayForFade: false });
    if (flyMode) exitFlyCleanup();
    const offset = new THREE.Vector3().subVectors(camera.position, controls.target);
    if (offset.lengthSq() < 1e-4) offset.set(1, 0.7, 1);
    offset.normalize().multiplyScalar(dist);
    inspectTarget = new THREE.Vector3(x, y, z);
    transMode = 'none';
    const ctrlOv = extensionHost.getActive()?.controlsOverride;
    controls.enablePan = Boolean(ctrlOv?.enablePan);
    controls.zoomToCursor = false;
    controls.minDistance = ctrlOv?.minDistance ?? 4.5;
    controls.maxDistance = 140;
    controls.minPolarAngle = THREE.MathUtils.degToRad(15);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(84);
    controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
    controls.zoomSpeed = DEFAULT_ZOOM_SPEED;
    controls.target.copy(inspectTarget);
    camera.position.copy(inspectTarget).add(offset);
    const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
    if (camera.position.y < camGroundY + 1.5) camera.position.y = camGroundY + 1.5;
    syncControlsEnabled();
    controls.update();
  }

  function followPosition(targetPos, dt, { yOffset = 0.25, minGroundClearance = 1.1, rate = 12 } = {}) {
    if (!targetPos) return;
    const followAlpha = Math.min(1, dt * rate);
    sFollowGoal.set(targetPos.x, targetPos.y + yOffset, targetPos.z);
    sSkierDelta.subVectors(sFollowGoal, controls.target);
    controls.target.addScaledVector(sSkierDelta, followAlpha);
    camera.position.addScaledVector(sSkierDelta, followAlpha);
    controls.update();
    const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
    if (camera.position.y < camGroundY + minGroundClearance) {
      camera.position.y = camGroundY + minGroundClearance;
      camera.lookAt(controls.target);
    }
  }
  const flyKeys = new Set();
  const flyEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  const flyFwd = new THREE.Vector3();
  const flyRight = new THREE.Vector3();
  const flyMove = new THREE.Vector3();
  const flyVel = new THREE.Vector3();
  const flyDelta = new THREE.Vector3();
  const sFlyShadowFocus = new THREE.Vector3();
  const sFlyShadowOpts = { halfSizeOverride: 24.0 };
  const FLY_PITCH_LIMIT = 1.48;
  const FLY_LOOK_SMOOTH = 22; // s^-1 exponential decay rate (tau ~45 ms)
  const FLY_VERT_SPEED_MULT = 1 / 1.5;
  const FLY_ACCEL_TIME = 1.0; // seconds to reach full speed while holding
  const FLY_DECEL_TIME = 0.2; // seconds to stop after release
  const FLY_MIN_AGL = 0.8; // 8 m min height above ground (1 unit = 10 m)
  const FLY_FREE_AGL = 8.0; // 80 m height for zero accel drag
  const FLY_SPEED_AGL = 10.0; // 100 m height for full 2x speed boost
  const flyHintEl = document.getElementById('fly-hint');
  const flyJoy = document.getElementById('fly-joy');
  const flyJoyKnob = document.getElementById('fly-joy-knob');
  const flyVert = document.getElementById('fly-vert');
  const flyVertKnob = document.getElementById('fly-vert-knob');
  let flyHintTimer = 0;
  const flyPad = { jx: 0, jy: 0, v: 0 };
  if (isMobile) document.body.classList.add('is-fly-touch');

  function showFlyHint() {
    if (isMobile || !flyHintEl || window.matchMedia('(pointer: coarse)').matches) return;
    flyHintEl.classList.add('is-visible');
    clearTimeout(flyHintTimer);
    flyHintTimer = setTimeout(() => flyHintEl.classList.remove('is-visible'), 6000);
  }

  function exitFlyCleanup() {
    flyMode = false;
    flyDragId = null;
    syncControlsEnabled();
    flyKeys.clear();
    flyPad.jx = flyPad.jy = flyPad.v = 0;
    clearTimeout(flyHintTimer);
    if (flyHintEl) flyHintEl.classList.remove('is-visible');
    document.body.classList.remove('is-flying');
    renderer.domElement.style.cursor = '';
    if (flyJoyKnob) flyJoyKnob.style.transform = '';
    if (flyVertKnob) flyVertKnob.style.transform = '';
  }

  function enterFlyMode() {
    hud.closeMenus();
    if (flyMode) {
      showFlyHint();
      return;
    }
    if (activeMode === 'mount' && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(controls.target);
    }
    setFollowedSkierId(null);
    followingDog = false;
    followingMedicId = null;
    inspectTarget = null;
    customFocusPoint = null;
    transMode = 'none';
    transFromMap = false;
    if (mapOverlay.group.visible) mapOverlay.setVisible(false);
    setSceneFogDensity(NORMAL_FOG_DENSITY);
    if (Math.abs(camera.fov - NORMAL_FOV) > 1e-3) {
      camera.fov = NORMAL_FOV;
      camera.updateProjectionMatrix();
    }
    hud.setFollowPillVisible(false);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    flyEuler.setFromQuaternion(camera.quaternion, 'YXZ');
    flyYaw = flyTargetYaw = flyEuler.y;
    flyPitch = flyTargetPitch = THREE.MathUtils.clamp(flyEuler.x, -FLY_PITCH_LIMIT, FLY_PITCH_LIMIT);
    flyVel.set(0, 0, 0);
    flyMode = true;
    syncControlsEnabled();
    document.body.classList.add('is-flying');
    renderer.domElement.style.cursor = 'grab';
    updateModeSliderUI('fly');
    showFlyHint();
  }

  function updateFlyCamera(dt) {
    const lookAlpha = 1 - Math.exp(-FLY_LOOK_SMOOTH * dt);
    flyTargetPitch = THREE.MathUtils.clamp(flyTargetPitch, -FLY_PITCH_LIMIT, FLY_PITCH_LIMIT);
    const dYaw = flyTargetYaw - flyYaw;
    const dPitch = flyTargetPitch - flyPitch;
    flyYaw = Math.abs(dYaw) < 1e-6 ? flyTargetYaw : flyYaw + dYaw * lookAlpha;
    flyPitch = Math.abs(dPitch) < 1e-6 ? flyTargetPitch : flyPitch + dPitch * lookAlpha;
    flyPitch = THREE.MathUtils.clamp(flyPitch, -FLY_PITCH_LIMIT, FLY_PITCH_LIMIT);
    flyEuler.set(flyPitch, flyYaw, 0, 'YXZ');
    camera.quaternion.setFromEuler(flyEuler);
    flyFwd.set(0, 0, -1).applyQuaternion(camera.quaternion);
    flyRight.set(1, 0, 0).applyQuaternion(camera.quaternion);

    let ix = (flyKeys.has('KeyD') ? 1 : 0) - (flyKeys.has('KeyA') ? 1 : 0) + flyPad.jx;
    let iz = (flyKeys.has('KeyW') ? 1 : 0) - (flyKeys.has('KeyS') ? 1 : 0) - flyPad.jy;
    let iy =
      (flyKeys.has('Space') ? 1 : 0) -
      (flyKeys.has('ShiftLeft') || flyKeys.has('ShiftRight') ? 1 : 0) +
      flyPad.v;
    const hl = Math.hypot(ix, iz);
    if (hl > 1) {
      ix /= hl;
      iz /= hl;
    }
    iy = THREE.MathUtils.clamp(iy, -1, 1) * FLY_VERT_SPEED_MULT;

    flyMove.set(0, 0, 0).addScaledVector(flyFwd, iz).addScaledVector(flyRight, ix);
    flyMove.y += iy;
    const groundY = sampleTerrainY(camera.position.x, camera.position.z);
    const agl = Math.max(0, camera.position.y - groundY);
    const hT = THREE.MathUtils.clamp((agl - FLY_MIN_AGL) / (FLY_FREE_AGL - FLY_MIN_AGL), 0, 1);
    const speedT = THREE.MathUtils.clamp((agl - FLY_MIN_AGL) / (FLY_SPEED_AGL - FLY_MIN_AGL), 0, 1);
    // Speed scales with distance from mountain and ramps up to 2x by 100 m above ground (~1.5x at 80 m)
    const dCentre = Math.hypot(camera.position.x - mountPivot.x, camera.position.y - 30, camera.position.z - mountPivot.z);
    const dEff = Math.min(dCentre, agl * 3 + 4);
    const speedMult = 1 + speedT * speedT * speedT;
    const flySpeed = THREE.MathUtils.clamp((2.5 + 0.2 * dEff) * speedMult, 2.5, 90);
    // Inertia: full 1.0 s ramp at min height, decaying quadratically to 0 at 80 m AGL
    const accelTime = FLY_ACCEL_TIME * (1 - hT) * (1 - hT);
    flyDelta.subVectors(flyMove, flyVel);
    const dLen = flyDelta.length();
    if (dLen > 1e-6) {
      const speeding = flyMove.length() > flyVel.length() + 1e-4;
      const hasInput = flyMove.lengthSq() > 1e-6;
      const rampTime = hasInput ? (speeding ? accelTime : Math.min(accelTime, FLY_DECEL_TIME)) : FLY_DECEL_TIME;
      if (rampTime <= 1e-4) {
        flyVel.copy(flyMove);
      } else {
        flyVel.addScaledVector(flyDelta, Math.min(1, dt / (rampTime * dLen)));
      }
    }
    camera.position.addScaledVector(flyVel, flySpeed * dt);
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, groundY + FLY_MIN_AGL, 420);
    controls.target.copy(camera.position).addScaledVector(flyFwd, 30);
  }

  window.addEventListener('keydown', (e) => {
    if (!flyMode || isAnyModalOpen() || e.metaKey || e.altKey || e.ctrlKey) return;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight'].includes(e.code)) {
      e.preventDefault();
      flyKeys.add(e.code);
    }
  });
  window.addEventListener('keyup', (e) => flyKeys.delete(e.code));
  window.addEventListener('blur', () => {
    flyKeys.clear();
    if (flyDragId !== null) {
      flyDragId = null;
      if (flyMode) renderer.domElement.style.cursor = 'grab';
    }
  });

  // Drag-to-look (mouse & touch) on the canvas
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (!flyMode || isAnyModalOpen() || isGizmoDragging || flyDragId !== null || (e.pointerType === 'mouse' && e.button !== 0)) return;
    flyDragId = e.pointerId;
    flyLastX = e.clientX;
    flyLastY = e.clientY;
    try { renderer.domElement.setPointerCapture(e.pointerId); } catch (_) {}
    renderer.domElement.style.cursor = 'grabbing';
  });
  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!flyMode || e.pointerId !== flyDragId) return;
    const k = isMobile ? 0.005 : 0.0035;
    flyTargetYaw -= (e.clientX - flyLastX) * k;
    flyTargetPitch = THREE.MathUtils.clamp(
      flyTargetPitch - (e.clientY - flyLastY) * k,
      -FLY_PITCH_LIMIT,
      FLY_PITCH_LIMIT
    );
    flyLastX = e.clientX;
    flyLastY = e.clientY;
  });
  const flyDragEnd = (e) => {
    if (e.pointerId !== flyDragId) return;
    flyDragId = null;
    if (flyMode) renderer.domElement.style.cursor = 'grab';
  };
  renderer.domElement.addEventListener('pointerup', flyDragEnd);
  renderer.domElement.addEventListener('pointercancel', flyDragEnd);
  renderer.domElement.addEventListener('lostpointercapture', flyDragEnd);

  // Virtual joystick (move) and vertical slider (up/down); both spring back to center on release
  function bindPad(el, knob, onMove, onEnd) {
    if (!el) return;
    let id = null;
    const handle = (e) => {
      const r = el.getBoundingClientRect();
      onMove(e.clientX - (r.left + r.width / 2), e.clientY - (r.top + r.height / 2), r);
    };
    el.addEventListener('pointerdown', (e) => {
      if (id !== null) return;
      id = e.pointerId;
      el.setPointerCapture(e.pointerId);
      el.classList.add('is-dragging');
      e.stopPropagation();
      handle(e);
    });
    el.addEventListener('pointermove', (e) => {
      if (e.pointerId === id) handle(e);
    });
    const end = (e) => {
      if (e.pointerId !== id) return;
      id = null;
      el.classList.remove('is-dragging');
      knob.style.transform = '';
      onEnd();
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
  }
  bindPad(
    flyJoy,
    flyJoyKnob,
    (dx, dy, r) => {
      const maxR = r.width / 2 - 23;
      const len = Math.hypot(dx, dy);
      const f = len > maxR ? maxR / len : 1;
      dx *= f;
      dy *= f;
      flyJoyKnob.style.transform = `translate(${dx}px, ${dy}px)`;
      flyPad.jx = dx / maxR;
      flyPad.jy = dy / maxR;
    },
    () => {
      flyPad.jx = 0;
      flyPad.jy = 0;
    }
  );
  bindPad(
    flyVert,
    flyVertKnob,
    (dx, dy, r) => {
      const maxR = r.height / 2 - 19;
      dy = THREE.MathUtils.clamp(dy, -maxR, maxR);
      flyVertKnob.style.transform = `translate(0, ${dy}px)`;
      flyPad.v = -dy / maxR;
    },
    () => {
      flyPad.v = 0;
    }
  );

  function updateModeSliderUI(mode, animate = true) {
    if (mode !== 'fly' && flyMode) exitFlyCleanup();
    activeMode = mode;
    hud.updateModeUI(mode, activeWest, animate);
  }

  function pickRandomPersonId(excludeId) {
    const people = skiersCtrl.getActivePeople();
    if (people.length === 0) return -1;
    const activeCandidates = [];
    const fallbackCandidates = [];
    for (let i = 0; i < people.length; i++) {
      const sk = people[i];
      if (sk.id === excludeId || sk.state === 'EVACUATED' || sk.state === 'ANNIHILATED') continue;
      fallbackCandidates.push(sk.id);
      if (sk.state === 'SKIING' || sk.state === 'RIDING') {
        activeCandidates.push(sk.id);
      }
    }
    const pool = activeCandidates.length > 0 ? activeCandidates : fallbackCandidates;
    if (pool.length === 0) return -1;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function enterFollowMode(skierId, { fromMap = false } = {}) {
    const sk = skiersCtrl.getActivePeople()[skierId];
    if (!sk) return;

    if (mapMode) {
      fromMap = true;
      exitMapMode({ keepOverlayForFade: true });
    }
    if (flyMode) exitFlyCleanup();
    if (activeMode === 'mount' && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(controls.target);
    }

    inspectTarget = null;
    followingDog = false;
    followingMedicId = null;
    customFocusPoint = null;
    setFollowedSkierId(skierId);
    syncControlsEnabled();
    prevSkierPos.copy(sk.pos);

    controls.enablePan = false;
    controls.zoomToCursor = false;
    controls.minDistance = 2.6;
    controls.maxDistance = 48;
    controls.minPolarAngle = THREE.MathUtils.degToRad(15);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(82);
    controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
    controls.zoomSpeed = DEFAULT_ZOOM_SPEED;

    // Target slightly above skier skis, camera trailing behind & above (~62° from vertical down)
    transMode = 'to_follow';
    transElapsed = 0;
    transDuration = 0.72;
    transStartFov = camera.fov;
    transEndFov = NORMAL_FOV;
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

    if (fromMap) {
      startFromMapTransition(1.45);
    } else {
      transFromMap = false;
      if (mapOverlay.group.visible) mapOverlay.setVisible(false);
    }

    hud.setFollowStatus(formatFollowLabel(sk, skierId));
    hud.setFollowPillVisible(true);
    updateModeSliderUI('follow');
  }

  async function enterFollowDogMode() {
    if (currentSeason === 'summer') return;
    let wasMap = false;
    if (mapMode) {
      wasMap = true;
      exitMapMode({ keepOverlayForFade: true });
    }
    if (flyMode) exitFlyCleanup();
    if (!simInitialized) await ensureSimulationInitialized();
    if (!dogCtrl) return;
    if (activeMode === 'mount' && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(controls.target);
    }

    inspectTarget = null;
    setFollowedSkierId(null);
    followingMedicId = null;
    customFocusPoint = null;
    followingDog = true;
    syncControlsEnabled();
    prevSkierPos.copy(dogCtrl.pos);

    controls.enablePan = false;
    controls.zoomToCursor = false;
    controls.minDistance = 1.6;
    controls.maxDistance = 42;
    controls.minPolarAngle = THREE.MathUtils.degToRad(15);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(82);
    controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
    controls.zoomSpeed = DEFAULT_ZOOM_SPEED;

    transMode = 'to_follow_dog';
    transElapsed = 0;
    transDuration = 0.72;
    transStartFov = camera.fov;
    transEndFov = NORMAL_FOV;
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

    if (wasMap) {
      startFromMapTransition(1.45);
    } else {
      transFromMap = false;
      if (mapOverlay.group.visible) mapOverlay.setVisible(false);
    }

    hud.setFollowStatus(`Following Dog - ${dogCtrl.getStatusText()}`);
    hud.setFollowPillVisible(true);
    updateModeSliderUI('follow');
  }

  async function enterFollowMedicMode(teamId = null, { fromMap = false } = {}) {
    if (currentSeason === 'summer') return;
    let wasMap = fromMap;
    if (mapMode) {
      wasMap = true;
      exitMapMode({ keepOverlayForFade: true });
    }
    if (flyMode) exitFlyCleanup();
    if (!simInitialized) await ensureSimulationInitialized();
    let team = null;
    if (teamId !== null) {
      team = medicsCtrl?.getTeamById(teamId) || null;
    } else {
      const activeTeams = medicsCtrl?.getActiveTeams() || [];
      if (activeTeams.length > 0) {
        const pool =
          activeTeams.length > 1 && followingMedicId !== null
            ? activeTeams.filter((t) => t.id !== followingMedicId)
            : activeTeams;
        team = pool[Math.floor(Math.random() * pool.length)];
      }
    }
    if (!team) {
      hud.showToast(formatMedicToast('no_active'), 2500);
      return;
    }
    if (activeMode === 'mount' && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(controls.target);
    }

    inspectTarget = null;
    setFollowedSkierId(null);
    followingDog = false;
    customFocusPoint = null;
    followingMedicId = team.id;
    syncControlsEnabled();
    prevSkierPos.copy(team.focusPos);

    controls.enablePan = false;
    controls.zoomToCursor = false;
    controls.minDistance = 1.6;
    controls.maxDistance = 42;
    controls.minPolarAngle = THREE.MathUtils.degToRad(15);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(82);
    controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
    controls.zoomSpeed = DEFAULT_ZOOM_SPEED;

    transMode = 'to_follow_medic';
    transElapsed = 0;
    transDuration = 0.72;
    transStartFov = camera.fov;
    transEndFov = NORMAL_FOV;
    transStartCam.copy(camera.position);
    transStartTgt.copy(controls.target);
    transStartQuat.copy(camera.quaternion);
    transEndTgt.set(team.focusPos.x, team.focusPos.y + 0.18, team.focusPos.z);

    const backX = -Math.sin(team.focusYaw);
    const backZ = -Math.cos(team.focusYaw);
    const dist = 6.6;
    const polar = THREE.MathUtils.degToRad(62);
    const hDist = dist * Math.sin(polar);
    const vDist = dist * Math.cos(polar);
    transEndCam.set(
      transEndTgt.x + (backX * 0.85 - backZ * 0.52) * hDist,
      Math.max(sampleTerrainY(transEndTgt.x, transEndTgt.z) + 1.8, transEndTgt.y + vDist),
      transEndTgt.z + (backZ * 0.85 + backX * 0.52) * hDist
    );

    if (wasMap) {
      startFromMapTransition(1.45);
    } else {
      transFromMap = false;
      if (mapOverlay.group.visible) mapOverlay.setVisible(false);
    }

    hud.setFollowStatus(`Following Medics - ${team.statusText}`);
    hud.setFollowPillVisible(true);
    updateModeSliderUI('follow');
  }

  function enterInspectLandmark(modeKey, label, tx, ty, tz, offX, offY, offZ, { fromMap = false } = {}) {
    if (activeMode === 'mount' && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(controls.target);
    }
    setFollowedSkierId(null);
    followingDog = false;
    followingMedicId = null;
    customFocusPoint = null;
    inspectTarget = new THREE.Vector3(tx, ty, tz);
    syncControlsEnabled();

    const ctrlOv = extensionHost.getActive()?.controlsOverride;
    controls.enablePan = Boolean(ctrlOv?.enablePan);
    controls.zoomToCursor = false;
    controls.minDistance = ctrlOv?.minDistance ?? 4.5;
    controls.maxDistance = 120;
    controls.minPolarAngle = THREE.MathUtils.degToRad(18);
    controls.maxPolarAngle = THREE.MathUtils.degToRad(82);
    controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
    controls.zoomSpeed = DEFAULT_ZOOM_SPEED;

    transMode = 'to_inspect';
    transElapsed = 0;
    transDuration = 0.72;
    transStartFov = camera.fov;
    transEndFov = NORMAL_FOV;
    transStartCam.copy(camera.position);
    transStartTgt.copy(controls.target);
    transEndTgt.copy(inspectTarget);
    transEndCam.set(tx + offX, Math.max(sampleTerrainY(tx + offX, tz + offZ) + 2.0, ty + offY), tz + offZ);

    if (fromMap) {
      startFromMapTransition(1.45);
    } else {
      transFromMap = false;
      if (mapOverlay.group.visible) mapOverlay.setVisible(false);
    }

    hud.setFollowPillVisible(false);
    updateModeSliderUI(modeKey);
  }

  function returnToMountView(force = false, { fromMap = false } = {}) {
    if (mapMode) {
      fromMap = true;
      exitMapMode({ keepOverlayForFade: true });
      force = true;
    }
    const wasFly = flyMode;
    hud.setFollowPillVisible(false);
    updateModeSliderUI('mount');
    if (!force && !wasFly && followedSkierId === null && !followingDog && followingMedicId === null && inspectTarget === null && transMode === 'none') {
      syncControlsEnabled();
      return;
    }
    setFollowedSkierId(null);
    followingDog = false;
    followingMedicId = null;
    inspectTarget = null;
    customFocusPoint = null;
    syncControlsEnabled();

    controls.enablePan = false;
    controls.zoomToCursor = false;
    controls.minDistance = MOUNT_MIN_DIST;
    controls.maxDistance = MOUNT_MAX_DIST;
    controls.minPolarAngle = MOUNT_MIN_POLAR;
    controls.maxPolarAngle = MOUNT_MAX_POLAR;
    controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
    controls.zoomSpeed = DEFAULT_ZOOM_SPEED;

    transMode = 'to_mount';
    transElapsed = 0;
    transDuration = 0.65;
    transStartFov = camera.fov;
    transEndFov = NORMAL_FOV;
    transStartCam.copy(camera.position);
    transStartTgt.copy(controls.target);
    transStartQuat.copy(camera.quaternion);
    transEndCam.copy(savedMountCamPos);
    transEndTgt.copy(savedMountTarget);
    computeMountLookQuat(savedMountCamPos, savedMountTarget, transEndQuat);

    if (fromMap) {
      startFromMapTransition(1.45);
    } else {
      transFromMap = false;
      if (mapOverlay.group.visible) mapOverlay.setVisible(false);
    }
  }

  async function selectViewMode(mode, westVariant = 'high') {
    hud.closeMenus();
    if (!extensionHost.allowsViewMode(mode)) return;
    if (mode === 'map') {
      enterMapMode();
      return;
    }
    const wasMap = mapMode;
    if (mapMode) {
      exitMapMode({ keepOverlayForFade: mode !== 'fly' });
    }
    if (!simInitialized && !simPaused) {
      await ensureSimulationInitialized();
    }
    if (mode === 'mount') {
      returnToMountView(wasMap, { fromMap: wasMap });
    } else if (mode === 'top') {
      const sy = sampleTerrainY(-82, 56);
      enterInspectLandmark('top', 'Summit Huts & 50m Radio Tower', -82, sy + 1.2, 56, 14, 10, -14, { fromMap: wasMap });
    } else if (mode === 'seat') {
      const bp = landmarksData.mid_station?.platform_pos || landmarksData.bridge?.p1 || [51, 13.1, 96.3];
      const by = sampleTerrainY(bp[0] + 1.5, bp[2] + 1.0);
      enterInspectLandmark('seat', 'Chairlift Spring, Bridge & 12-та станція', bp[0] + 1.0, by + 0.5, bp[2] + 1.0, 9, 7, -10, { fromMap: wasMap });
    } else if (mode === 'center') {
      const cy = sampleTerrainY(30.5, 35.5);
      enterInspectLandmark('center', 'Center Бугель Base Huts', 30.5, cy + 0.5, 35.5, 11, 7.5, -11, { fromMap: wasMap });
    } else if (mode === 'north') {
      const ny = sampleTerrainY(-24.5, -47.5);
      enterInspectLandmark('north', 'North Бугель Base Huts', -24.5, ny + 0.5, -47.5, 10, 7, -11, { fromMap: wasMap });
    } else if (mode === 'west') {
      activeWest = westVariant === 'mid' || westVariant === 'low' ? westVariant : 'high';
      if (activeWest === 'mid') {
        const my = sampleTerrainY(-149.2, -80.4);
        enterInspectLandmark('west', 'Mid West Бугель', -149.2, my + 0.5, -80.4, 11, 8, -12, { fromMap: wasMap });
      } else if (activeWest === 'low') {
        const ly = sampleTerrainY(-131.6, -128.3);
        enterInspectLandmark('west', 'Low West Бугель', -131.6, ly + 0.5, -128.3, 11, 8, -12, { fromMap: wasMap });
      } else {
        const wy = sampleTerrainY(-122.0, -49.5);
        enterInspectLandmark('west', 'High West Бугель', -122.0, wy + 0.5, -49.5, 11, 8, -12, { fromMap: wasMap });
      }
    } else if (mode === 'fly') {
      enterFlyMode();
    } else if (mode === 'follow') {
      const nextId = pickRandomPersonId(followedSkierId);
      if (nextId >= 0) enterFollowMode(nextId, { fromMap: wasMap });
    }
  }

  function triggerSeasonSwitch() {
    if (seasonPhase !== 'idle') return;
    wakeMapRender();
    infoBubbles.closeModal();
    targetSeason = currentSeason === 'winter' ? 'summer' : 'winter';
    savedSeasonTimeH = currentTimeH;
    hud.setUiHidden(true);
    hud.setSeasonLabel(targetSeason === 'summer' ? 'Switch to Winter' : 'Switch to Summer');

    const dayNorm = THREE.MathUtils.clamp((currentTimeH - TIME_MIN_H) / (TIME_MAX_H - TIME_MIN_H), 0, 1);
    seasonWaitCycleFrac = dayNorm * SEASON_WAIT_DAY_SWEEP_FRAC;
    seasonTransStartFrac = dayNorm * 0.75;

    if (targetSeason === 'summer') {
      currentSeason = 'summer';
      liftsCtrl.setSeason('summer');
      if (skiersCtrl) skiersCtrl.setSeason('summer');
      if (medicsCtrl) medicsCtrl.setSeason('summer');
      landmarksCtrl.setSeason('summer');
      if (dogCtrl) dogCtrl.group.visible = false;
      if (trailsCtrl) trailsCtrl.mesh.visible = false;
      hud.setDogButtonVisible(false);
      hud.setMedicButtonVisible(false);
      hud.setWeatherSummerMode(true);
      if (userWeather === 'snowfall') {
        userWeather = 'clear';
        applyEffectiveWeather();
      }
      if (followingDog || followingMedicId !== null || followedSkierId !== null) {
        returnToMountView();
      }

      if (!summerTex) {
        seasonPhase = 'loading';
        loadSummerTexture()
          .then(() => {
            ensureShrubs();
            if (seasonWaitCycleFrac <= SEASON_WAIT_DAY_SWEEP_FRAC) {
              seasonTransStartFrac = (seasonWaitCycleFrac / SEASON_WAIT_DAY_SWEEP_FRAC) * 0.75;
            } else {
              seasonTransStartFrac =
                0.75 +
                ((seasonWaitCycleFrac - SEASON_WAIT_DAY_SWEEP_FRAC) /
                  Math.max(1e-4, 1.0 - SEASON_WAIT_DAY_SWEEP_FRAC)) *
                  0.25;
            }
            seasonAnimElapsed = 0;
            seasonPhase = 'transition';
            wakeMapRender();
          })
          .catch((err) => {
            console.error('Failed to load summer texture:', err);
            seasonPhase = 'idle';
            targetSeason = 'winter';
            currentSeason = 'winter';
            seasonProgress = 0.0;
            applySeasonVisuals(0.0);
            liftsCtrl.setSeason('winter');
            if (skiersCtrl) skiersCtrl.setSeason('winter');
            if (medicsCtrl) medicsCtrl.setSeason('winter');
            landmarksCtrl.setSeason('winter');
            if (dogCtrl) dogCtrl.group.visible = !mapMode && !simPaused;
            if (trailsCtrl) trailsCtrl.mesh.visible = !mapMode && !simPaused;
            hud.setDogButtonVisible(true);
            hud.setMedicButtonVisible(Boolean(medicsCtrl && medicsCtrl.hasActiveTeams()));
            hud.setWeatherSummerMode(false);
            hud.setSeasonLabel('Switch to Summer');
            applyTimeOfDay(savedSeasonTimeH, { immediateBake: true });
            hud.setUiHidden(false);
            wakeMapRender();
          });
      } else {
        ensureShrubs();
        seasonAnimElapsed = 0;
        seasonPhase = 'transition';
      }
    } else {
      hud.setWeatherSummerMode(false);
      if (followedSkierId !== null) {
        returnToMountView();
      }
      seasonAnimElapsed = 0;
      seasonPhase = 'transition';
    }
  }

  function getEffectiveWeather() {
    return mapMode && mapAutoWeatherActive ? 'clear' : userWeather;
  }

  function ensureWeatherEffects() {
    if (weatherCtrl) return Promise.resolve(weatherCtrl);
    if (weatherLoadPromise) return weatherLoadPromise;
    weatherLoadingTarget = getEffectiveWeather();
    hud.setWeather(weatherLoadingTarget, { loading: true, mapAuto: false });
    weatherLoadPromise = import('./weatherEffects.js')
      .then(({ createWeatherEffects }) => {
        weatherCtrl = createWeatherEffects({
          scene,
          widthU,
          heightU,
          sampleTerrainY,
          mountPivot,
          isMobile,
          quality: effectiveGraphicsQuality,
        });
        weatherLoadPromise = null;
        weatherLoadingTarget = null;
        if (extWeatherWind !== null) {
          weatherCtrl.setWindOverride?.(extWeatherWind);
        }
        const target = getEffectiveWeather();
        weatherCtrl.setWeather(target);
        hud.setWeather(target, { loading: false, mapAuto: mapMode && mapAutoWeatherActive });
        wakeMapRender();
        return weatherCtrl;
      })
      .catch((err) => {
        console.error('Failed to load weatherEffects.js:', err);
        weatherLoadPromise = null;
        weatherLoadingTarget = null;
        userWeather = 'clear';
        mapAutoWeatherActive = false;
        hud.setWeather('clear', { loading: false, mapAuto: false });
        return null;
      });
    return weatherLoadPromise;
  }

  function applyEffectiveWeather() {
    wakeMapRender();
    const target = getEffectiveWeather();
    const showMapAuto = mapMode && mapAutoWeatherActive;
    if (target === 'clear') {
      if (weatherCtrl) weatherCtrl.setWeather('clear');
      hud.setWeather('clear', { loading: false, mapAuto: showMapAuto });
      return;
    }
    if (weatherCtrl) {
      weatherCtrl.setWeather(target);
      hud.setWeather(target, { loading: false, mapAuto: showMapAuto });
    } else {
      ensureWeatherEffects();
    }
  }

  function setWeather(mode) {
    let next = VALID_WEATHER_MODES.includes(mode) ? mode : 'clear';
    if (currentSeason === 'summer' && next === 'snowfall') {
      next = 'clear';
    }
    // User-initiated change exits map-auto weather mode and spills over to all modes
    mapAutoWeatherActive = false;
    userWeather = next;
    applyEffectiveWeather();
  }

  function applyEffectiveGraphics({ skipForestBake = false } = {}) {
    wakeMapRender();
    const showMapAuto = mapMode && mapAutoGraphicsActive;
    effectiveGraphicsQuality = showMapAuto ? 'low' : userGraphicsQuality;
    lowGraphics = effectiveGraphicsQuality === 'low';
    const highGraphics = effectiveGraphicsQuality === 'high';
    renderer.shadowMap.enabled = !lowGraphics;
    sun.castShadow = !lowGraphics;
    hud.setGraphicsQuality(effectiveGraphicsQuality, { locked: false, mapAuto: showMapAuto });
    horizonAtmo.setQuality(effectiveGraphicsQuality);
    if (weatherCtrl) weatherCtrl.setQuality(effectiveGraphicsQuality);
    syncSnowCarveState(highGraphics);
    if (trailsCtrl) trailsCtrl.setHighGraphics(highGraphics);
    // High graphics currently only enables horizon trees; keep shadow quality at 'normal'.
    // Re-enable high-tier shadows via shadowCtrl.setQuality() in web/src/shadows.js when ready:
    // shadowCtrl.setQuality(userGraphicsQuality === 'high' ? 'high' : 'normal', {
    //   forestCtrl,
    //   rebake: !lowGraphics && !skipForestBake,
    // });
    forestCtrl.setDeciduousEnabled(highGraphics);
    if (highGraphics) {
      const ht = ensureHorizonTrees();
      ht.group.visible = true;
    } else if (horizonTreesCtrl) {
      horizonTreesCtrl.group.visible = false;
    }
    applyTimeOfDay(currentTimeH, {
      immediateBake: !lowGraphics && !skipForestBake,
      skipForestBake: lowGraphics || skipForestBake,
    });
  }

  function setGraphicsQuality(quality) {
    const next = quality === 'low' || quality === 'high' ? quality : 'normal';
    if (mapAutoLowTimer) {
      clearTimeout(mapAutoLowTimer);
      mapAutoLowTimer = 0;
    }
    // User-initiated change exits map-auto graphics mode and spills over to all modes
    const wasMapAuto = mapAutoGraphicsActive;
    mapAutoGraphicsActive = false;
    if (next === userGraphicsQuality && !wasMapAuto) return;
    userGraphicsQuality = next;
    framePacer.setEnabled(!perfEnabled && userGraphicsQuality === 'low');
    applyEffectiveGraphics();
  }

  // Cancel scripted glide immediately if the user grabs the camera
  controls.addEventListener('start', () => {
    wakeMapRender();
    if (transMode !== 'none') {
      if (transMode === 'to_map' && mapMode) {
        setSceneFogDensity(MAP_FOG_DENSITY);
        applyMapControlsLock(mapFitDist);
      }
      transMode = 'none';
    }
  });
  controls.addEventListener('change', wakeMapRender);
  renderer.domElement.addEventListener('pointerdown', wakeMapRender, { passive: true });
  renderer.domElement.addEventListener('wheel', wakeMapRender, { passive: true });
  renderer.domElement.addEventListener('touchstart', wakeMapRender, { passive: true });
  renderer.domElement.addEventListener('webglcontextrestored', wakeMapRender);
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && mapMode) wakeMapRender();
  });

  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const projVec = new THREE.Vector3();

  function pickTargetAtClientXY(clientX, clientY, maxScreenPx = 28) {
    if (!simInitialized || mapMode || seasonPhase !== 'idle') return null;
    const rect = renderer.domElement.getBoundingClientRect();
    const xPx = clientX - rect.left;
    const yPx = clientY - rect.top;
    pointerNdc.set((xPx / rect.width) * 2 - 1, -(yPx / rect.height) * 2 + 1);

    raycaster.setFromCamera(pointerNdc, camera);
    if (currentSeason === 'winter' && seasonPhase === 'idle' && skiersCtrl) {
      const helpSkier = skiersCtrl.pickHelpAtClientXY(clientX, clientY, camera, renderer.domElement, maxScreenPx);
      if (helpSkier) {
        return { type: 'help', skier: helpSkier };
      }
    }
    if (currentSeason === 'winter' && seasonPhase === 'idle') {
      const dogHits = raycaster.intersectObjects(dogMeshes, false);
      if (dogHits.length > 0) {
        return { type: 'dog' };
      }
      if (medicsCtrl && medicsCtrl.hasActiveTeams()) {
        const medicHits = raycaster.intersectObjects(medicsCtrl.getPickableMeshes(), false);
        if (medicHits.length > 0) {
          const teamId = medicsCtrl.resolveTeamId(medicHits[0].object);
          if (teamId >= 0) return { type: 'medic', id: teamId };
        }
      }
    }
    const hits = raycaster.intersectObjects(skierMeshes, false);
    if (hits.length > 0 && hits[0].instanceId !== undefined) {
      const id = skiersCtrl.resolveSkierId(hits[0].object, hits[0].instanceId);
      if (id >= 0) return { type: 'skier', id };
    }

    // Screen-space proximity fallback for tiny distant skiers or dog
    let bestTarget = null;
    let bestScore = Infinity;

    if (currentSeason === 'winter' && seasonPhase === 'idle' && dogCtrl) {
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
    }

    if (currentSeason === 'winter' && seasonPhase === 'idle' && medicsCtrl && medicsCtrl.hasActiveTeams()) {
      const teams = medicsCtrl.getActiveTeams();
      for (let ti = 0; ti < teams.length; ti++) {
        const t = teams[ti];
        projVec.set(t.focusPos.x, t.focusPos.y + 0.18, t.focusPos.z).project(camera);
        if (projVec.z >= -1 && projVec.z <= 1) {
          const msx = (projVec.x * 0.5 + 0.5) * rect.width;
          const msy = (-projVec.y * 0.5 + 0.5) * rect.height;
          const mdPx = Math.hypot(msx - xPx, msy - yPx);
          if (mdPx <= maxScreenPx) {
            const score = mdPx + projVec.z * 2.0;
            if (score < bestScore) {
              bestScore = score;
              bestTarget = { type: 'medic', id: t.id };
            }
          }
        }
      }
    }

    const people = skiersCtrl.getActivePeople();
    for (let i = 0; i < people.length; i++) {
      if (people[i].state === 'EVACUATED' || people[i].state === 'ANNIHILATED') continue;
      const p = people[i].pos;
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

    const targets = [...terrainCtrl.getVisibleMeshes(), landmarksCtrl.group, liftsCtrl.group];
    for (let i = 0; i < forestCtrl.chunks.length; i++) {
      const ch = forestCtrl.chunks[i];
      if ((ch.mesh.visible || (ch.decidMesh && ch.decidMesh.visible)) && raycaster.ray.intersectsBox(ch.bounds)) {
        if (ch.mesh.visible) targets.push(ch.mesh);
        if (ch.decidMesh && ch.decidMesh.visible) targets.push(ch.decidMesh);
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

  // Map Mode right-click context menu (Share link + Open in Google Maps)
  let lastCopiedShareUrl = null;
  const mapCtxMenu = createMapContextMenu({
    menuEl: document.getElementById('map-ctx-menu'),
    shareBtn: document.getElementById('map-ctx-share'),
    gmapsBtn: document.getElementById('map-ctx-gmaps'),
    getMapState: getCurrentMapState,
    onCopyShareUrl: (url) => {
      lastCopiedShareUrl = url;
    },
  });

  // 3D Context Menu: Share view link (top row) + Summon sleigher (second row when available)
  const ctxMenuEl = document.getElementById('ctx-menu');
  const ctxShareBtn = document.getElementById('ctx-share');
  const ctxShareStatusEl = ctxShareBtn?.querySelector('.map-ctx-share-status');
  const ctxSummonBtn = document.getElementById('ctx-summon-sleigher');
  let pendingSummonPt = null;
  let ctxShareTimer = 0;
  let ctxExtContainer = null;
  if (ctxMenuEl) {
    ctxExtContainer = document.createElement('div');
    ctxExtContainer.id = 'ctx-ext-items';
    ctxExtContainer.style.display = 'contents';
    ctxMenuEl.appendChild(ctxExtContainer);
  }
  const closeCtxMenu = () => {
    if (ctxShareTimer) {
      window.clearTimeout(ctxShareTimer);
      ctxShareTimer = 0;
    }
    if (ctxMenuEl) ctxMenuEl.classList.remove('is-open');
    if (ctxShareBtn) ctxShareBtn.classList.remove('is-copied');
    if (ctxShareStatusEl) ctxShareStatusEl.textContent = '';
    if (ctxExtContainer) ctxExtContainer.innerHTML = '';
    pendingSummonPt = null;
  };
  if (ctxMenuEl && ctxShareBtn) {
    renderer.domElement.addEventListener('contextmenu', (e) => {
      if (mapMode || isAnyModalOpen() || extensionHost.handlesContextMenu(false)) return;
      e.preventDefault();
      const rightMoved = isRightDown && Math.hypot(e.clientX - rightDownX, e.clientY - rightDownY) > 6;
      isRightDown = false;
      if (rightMoved) return;

      mapCtxMenu.close();
      hud.closeMenus();
      if (ctxShareTimer) {
        window.clearTimeout(ctxShareTimer);
        ctxShareTimer = 0;
      }
      ctxShareBtn.classList.remove('is-copied');
      if (ctxShareStatusEl) ctxShareStatusEl.textContent = '';

      let hitTerrainPt = null;
      const hasExtCtxEntries = EXTENSION_REGISTRY.some((m) => m.contextMenuEntries?.length > 0);
      if (
        (hasExtCtxEntries || (ENABLE_CENTER_EXPERIMENT_SLEIGHER && currentSeason === 'winter' && simInitialized))
      ) {
        const rect = renderer.domElement.getBoundingClientRect();
        const xPx = e.clientX - rect.left;
        const yPx = e.clientY - rect.top;
        pointerNdc.set((xPx / rect.width) * 2 - 1, -(yPx / rect.height) * 2 + 1);
        raycaster.setFromCamera(pointerNdc, camera);
        const hits = raycaster.intersectObjects(terrainCtrl.getVisibleMeshes(), false);
        if (hits.length > 0) hitTerrainPt = hits[0].point.clone();
      }
      pendingSummonPt = ENABLE_CENTER_EXPERIMENT_SLEIGHER && currentSeason === 'winter' && simInitialized
        ? hitTerrainPt
        : null;
      if (ctxSummonBtn) {
        ctxSummonBtn.style.display = pendingSummonPt ? '' : 'none';
      }

      if (ctxExtContainer) {
        ctxExtContainer.innerHTML = '';
        const ctxInfo = { season: currentSeason, hitPoint: hitTerrainPt, simInitialized };
        for (let mi = 0; mi < EXTENSION_REGISTRY.length; mi++) {
          const manifest = EXTENSION_REGISTRY[mi];
          const entries = manifest.contextMenuEntries;
          if (!entries || entries.length === 0) continue;
          for (let ei = 0; ei < entries.length; ei++) {
            const entry = entries[ei];
            if (typeof entry.when === 'function' && !entry.when(ctxInfo)) continue;
            const btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'menu-item';
            btn.setAttribute('role', 'menuitem');
            btn.textContent = entry.label;
            btn.addEventListener('pointerdown', (ev) => ev.stopPropagation());
            btn.addEventListener('click', (ev) => {
              ev.stopPropagation();
              const pt = hitTerrainPt;
              closeCtxMenu();
              btn.blur();
              extensionHost.activate(manifest.id, { ...(entry.payload || {}), spawnPoint: pt });
            });
            ctxExtContainer.appendChild(btn);
          }
        }
      }

      ctxMenuEl.classList.add('is-open');
      const menuW = Math.max(ctxMenuEl.offsetWidth || 180, 170);
      const menuH = Math.max(ctxMenuEl.offsetHeight || 82, 46);
      const left = Math.min(e.clientX, window.innerWidth - menuW - 8);
      const top = Math.min(e.clientY, window.innerHeight - menuH - 8);
      ctxMenuEl.style.left = `${Math.max(8, left)}px`;
      ctxMenuEl.style.top = `${Math.max(8, top)}px`;
    });

    ctxShareBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    ctxShareBtn.addEventListener('click', async (e) => {
      e.stopPropagation();
      const url = buildShareViewUrl(getCurrentViewShareState());
      await copyTextToClipboard(url);
      lastCopiedShareUrl = url;
      ctxShareBtn.classList.add('is-copied');
      if (ctxShareStatusEl) ctxShareStatusEl.textContent = 'Copied';
      if (ctxShareTimer) window.clearTimeout(ctxShareTimer);
      ctxShareTimer = window.setTimeout(() => {
        ctxShareTimer = 0;
        closeCtxMenu();
      }, 650);
    });

    if (ctxSummonBtn) {
      ctxSummonBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
      ctxSummonBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const pt = pendingSummonPt;
        closeCtxMenu();
        ctxSummonBtn.blur();
        if (!pt || currentSeason !== 'winter' || !skiersCtrl) return;
        const id = skiersCtrl.summonSleigherAt(pt.x, pt.z);
        if (id >= 0) enterFollowMode(id);
      });
    }

    window.addEventListener('pointerdown', (e) => {
      if (ctxMenuEl.classList.contains('is-open') && !ctxMenuEl.contains(e.target)) {
        closeCtxMenu();
      }
    });
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeCtxMenu();
    });
  }

  let downX = 0;
  let downY = 0;
  let downTime = 0;
  let rightDownX = 0;
  let rightDownY = 0;
  let isPointerDown = false;
  let isRightDown = false;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (isAnyModalOpen()) return;
    downX = e.clientX;
    downY = e.clientY;
    downTime = performance.now();
    isPointerDown = true;
    if (e.button === 2) {
      rightDownX = e.clientX;
      rightDownY = e.clientY;
      isRightDown = true;
    }
  });

  renderer.domElement.addEventListener('contextmenu', (e) => {
    if (!mapMode || isAnyModalOpen() || extensionHost.handlesContextMenu(true)) return;
    e.preventDefault();
    const rightMoved = isRightDown && Math.hypot(e.clientX - rightDownX, e.clientY - rightDownY) > 6;
    isRightDown = false;
    if (rightMoved) return;

    closeCtxMenu();
    hud.closeMenus();

    const rect = renderer.domElement.getBoundingClientRect();
    const xPx = e.clientX - rect.left;
    const yPx = e.clientY - rect.top;
    pointerNdc.set((xPx / rect.width) * 2 - 1, -(yPx / rect.height) * 2 + 1);
    raycaster.setFromCamera(pointerNdc, camera);
    const hits = raycaster.intersectObjects([...terrainCtrl.getVisibleMeshes(), horMesh], false);
    const hitPt = hits.length > 0 ? hits[0].point : controls.target;
    mapCtxMenu.openAt(e.clientX, e.clientY, hitPt);
  });

  renderer.domElement.addEventListener('pointermove', (e) => {
    if (isMobile || isPointerDown || isAnyModalOpen() || isGizmoDragging || extensionHost.handlesCanvasClick()) return;
    if (mapMode) {
      renderer.domElement.style.cursor = 'grab';
      return;
    }
    const target = pickTargetAtClientXY(e.clientX, e.clientY, 20);
    const hoverBubble = target ? null : infoBubbles.pickBuildingAtClientXY(e.clientX, e.clientY, camera, 36);
    renderer.domElement.style.cursor = target || hoverBubble ? 'pointer' : 'grab';
  });

  renderer.domElement.addEventListener('pointerup', (e) => {
    isPointerDown = false;
    if (e.button === 2) isRightDown = false;
    if (isAnyModalOpen() || isGizmoDragging || extensionHost.handlesCanvasClick()) return;
    const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
    const pressMs = performance.now() - downTime;
    if (moveDist > 6 || pressMs > 260 || e.button === 2 || mapMode) return;
    const target = pickTargetAtClientXY(e.clientX, e.clientY, 28);
    if (target?.type === 'help') {
      handleHelpClick(target.skier);
    } else if (target?.type === 'dog') {
      enterFollowDogMode();
    } else if (target?.type === 'medic') {
      enterFollowMedicMode(target.id);
    } else if (target?.type === 'skier') {
      enterFollowMode(target.id);
    } else {
      const hitBubbleId = infoBubbles.pickBuildingAtClientXY(e.clientX, e.clientY, camera, 44);
      if (hitBubbleId) {
        infoBubbles.open(hitBubbleId);
      } else if (dofEnabled && followedSkierId === null && !followingDog && followingMedicId === null) {
        const hitPt = pickWorldPointAtClientXY(e.clientX, e.clientY);
        if (hitPt) {
          customFocusPoint = hitPt;
          hud.triggerFocusPing(e.clientX, e.clientY);
        }
      }
    }
  });

  // Mobile two-finger twist gesture in Map Mode (alongside OrbitControls two-finger pinch & pan)
  let twistActive = false;
  let twistEngaged = false;
  let prevTwistAngle = 0;
  let twistAccum = 0;

  const getTouchAngle = (t0, t1) => Math.atan2(t1.clientY - t0.clientY, t1.clientX - t0.clientX);
  const wrapAngleDelta = (d) => Math.atan2(Math.sin(d), Math.cos(d));

  renderer.domElement.addEventListener(
    'touchstart',
    (e) => {
      if (isAnyModalOpen()) {
        twistActive = false;
        twistEngaged = false;
        return;
      }
      if (mapMode) {
        controls.enableDamping = false;
      }
      if (mapMode && transMode === 'none' && e.touches.length === 2) {
        twistActive = true;
        twistEngaged = false;
        prevTwistAngle = getTouchAngle(e.touches[0], e.touches[1]);
        twistAccum = 0;
      } else {
        twistActive = false;
        twistEngaged = false;
      }
    },
    { passive: true }
  );

  renderer.domElement.addEventListener(
    'touchmove',
    (e) => {
      if (!twistActive || !mapMode || transMode !== 'none' || e.touches.length !== 2) {
        twistActive = false;
        twistEngaged = false;
        return;
      }
      const angle = getTouchAngle(e.touches[0], e.touches[1]);
      const step = wrapAngleDelta(angle - prevTwistAngle);
      prevTwistAngle = angle;
      if (!twistEngaged) {
        twistAccum += step;
        if (Math.abs(twistAccum) > 0.04) {
          twistEngaged = true;
          rotateMapByAzimuth(twistAccum);
        }
      } else {
        rotateMapByAzimuth(step);
      }
    },
    { passive: true }
  );

  const endTwistGesture = (e) => {
    if (e.touches.length < 2) {
      twistActive = false;
      twistEngaged = false;
    }
  };
  renderer.domElement.addEventListener('touchend', endTwistGesture, { passive: true });
  renderer.domElement.addEventListener('touchcancel', endTwistGesture, { passive: true });

  const modalInertEls = [
    document.getElementById('hud-stack'),
    flyHintEl,
    document.getElementById('fly-pad'),
    ctxMenuEl,
    document.getElementById('map-ctx-menu'),
  ].filter(Boolean);
  infoBubbles.setOnModalChange((open) => {
    for (const el of modalInertEls) {
      if ('inert' in el) el.inert = open;
    }
    if (open) {
      hud.closeMenus();
      closeCtxMenu();
      mapCtxMenu.close();
      flyKeys.clear();
      flyPad.jx = 0;
      flyPad.jy = 0;
      flyPad.v = 0;
      flyDragId = null;
      isPointerDown = false;
      isRightDown = false;
      twistActive = false;
      twistEngaged = false;
      syncControlsEnabled();
    } else {
      syncControlsEnabled();
    }
  });

  window.addEventListener('resize', () => {
    wakeMapRender();
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
    macroDof.setSize(window.innerWidth, window.innerHeight);
    hud.repositionThumb();
    if (mapMode) {
      const sTmpCam = new THREE.Vector3();
      const sTmpTgt = new THREE.Vector3();
      mapFitDist = computeMapFitPose(sTmpTgt, sTmpCam);
      controls.maxDistance = Math.max(mapFitDist * 1.75, 520);
      mapOverlay.update(camera, camera.position.distanceTo(controls.target), mapFitDist, true);
    }
    extensionHost.getActive()?.onResize?.();
  });

  function focusPoint(x, y, z, dist, polarDeg, azimDeg) {
    wakeMapRender();
    transMode = 'none';
    transFromMap = false;
    if (!mapMode && mapOverlay.group.visible) mapOverlay.setVisible(false);
    if (!mapMode) setSceneFogDensity(NORMAL_FOG_DENSITY);
    if (Math.abs(camera.fov - NORMAL_FOV) > 1e-3) {
      camera.fov = NORMAL_FOV;
      camera.updateProjectionMatrix();
    }
    setFollowedSkierId(null);
    followingDog = false;
    followingMedicId = null;
    customFocusPoint = null;
    hud.setFollowPillVisible(false);
    controls.target.set(x, y, z);
    const sph = new THREE.Spherical(dist, THREE.MathUtils.degToRad(polarDeg), THREE.MathUtils.degToRad(azimDeg));
    const offset = new THREE.Vector3().setFromSpherical(sph);
    camera.position.copy(controls.target).add(offset);
    syncControlsEnabled();
    if (isMountViewActive()) {
      mountCam.syncFromCamera(camera.position, controls.target);
    } else {
      controls.update();
    }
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
    get nRoutes() {
      return skiGraph ? skiGraph.routes.length : 0;
    },
    nLifts: liftsData.length,
    setLiftActive: (liftId, active, opts) => liftsCtrl.setLiftActive(liftId, active, opts),
    switchSeason: triggerSeasonSwitch,
    getSeason: () => currentSeason,
    getShrubCount: () => shrubsCtrl?.totalShrubs ?? 0,
    get nSkiers() {
      return skiersCtrl ? skiersCtrl.skiers.length : 0;
    },
    landmarks: landmarksData,
    configs: appConfigs,
    houses: resolvedHouses.activeHouses,
    housesConfig,
    infoBubblesConfig,
    extensions: {
      list: () => EXTENSION_REGISTRY.map((m) => m.id),
      getActiveId: () => extensionHost.getActiveId(),
      activate: (id, payload) => extensionHost.activate(id, payload),
      deactivate: (opts) => extensionHost.deactivate(opts),
    },
    enterFollowMode,
    enterFollowDogMode,
    enterFollowMedicMode,
    dispatchMedics: dispatch_medics,
    getMedicsState: () => (medicsCtrl ? medicsCtrl.getStateSummary() : null),
    isMapMode: () => mapMode,
    isSimInitialized: () => simInitialized,
    resetMapView: () => enterMapMode({ immediate: false }),
    getCullingStats: () => viewCuller.getStats(),
    getShadowStats: () => shadowCtrl.getStats(),
    getTerrainStats: () => terrainCtrl.stats,
    getTerrainLodStats: () => terrainCtrl.getLodStats(),
    getTreeLodStats: () => forestCtrl.getLodStats(),
    getHorizonTreesStats: () => (horizonTreesCtrl ? horizonTreesCtrl.getStats() : null),
    getMacroDofState: () => macroDof.getState(),
    getPerfSnapshot: () =>
      profiler
        ? profiler.snapshot({
            riversMode,
            mapMode,
            valleyStats: terrainCtrl.stats,
            terrainLod: terrainCtrl.getLodStats(),
            treeLod: forestCtrl.getLodStats(),
            cullingStats: viewCuller.getStats(),
          })
        : null,
    resetPerfSamples: () => {
      if (profiler) profiler.reset();
    },
    getPerfWindowSize: () => perfWindow,
    getFramePacerState: () => framePacer.getState(),
    getMapIdleState: () => ({ enabled: mapIdleSleepEnabled, sleeping: mapIdleSleeping, renderedFramesTotal }),
    setMapIdleSleepEnabled: (enabled) => {
      mapIdleSleepEnabled = Boolean(enabled);
      wakeMapRender();
    },
    ...(perfEnabled
      ? {
          __perfRefs: {
            scene,
            renderer,
            terrainCtrl,
            streamsWater,
            forestCtrl,
            get horizonTreesCtrl() {
              return horizonTreesCtrl;
            },
            get shrubsCtrl() {
              return shrubsCtrl;
            },
          },
        }
      : {}),
    setDofEnabled,
    isDofEnabled: () => dofEnabled,
    setTimeScale: setSimTimeScale,
    getTimeScale: () => simTimeScale,
    getSimTimeSec: () => simTimeSec,
    setGraphicsQuality,
    getGraphicsQuality: () => effectiveGraphicsQuality,
    getUserGraphicsQuality: () => userGraphicsQuality,
    setWeather,
    getWeather: () => getEffectiveWeather(),
    getUserWeather: () => userWeather,
    getWeatherState: () =>
      weatherCtrl
        ? weatherCtrl.getState()
        : { loaded: false, mode: 'clear', activeSubMode: 'clear' },
    setWeatherCeilingMeters: (m) => {
      if (weatherCtrl) weatherCtrl.setCeilingMeters(m);
    },
    setLowGraphics: (enabled) => setGraphicsQuality(enabled ? 'low' : 'normal'),
    isLowGraphics: () => lowGraphics,
    isUserLowGraphics: () => userGraphicsQuality === 'low',
    setSnowCarveExperiment: (opts = {}) => {
      const cfg = {};
      if (opts.strength === null) {
        snowCarveStrengthOverride = null;
      } else if (opts.enabled === false) {
        snowCarveStrengthOverride = 0.0;
      } else if (Number.isFinite(opts.strength)) {
        snowCarveStrengthOverride = opts.strength;
      } else if (opts.enabled === true) {
        snowCarveStrengthOverride = 1.0;
      }
      if (Number.isFinite(opts.hills)) cfg.hills = opts.hills;
      if (Number.isFinite(opts.scale)) cfg.scale = opts.scale;
      terrMat.userData.setSnowCarveConfig(cfg);
      syncSnowCarveState(effectiveGraphicsQuality === 'high');
      wakeMapRender();
      return {
        compiled: terrMat.userData.isSnowCarveCompiled(),
        strength: terrMat.userData.snowCarveUniforms.uSnowCarveStrength.value,
        hills: terrMat.userData.snowCarveUniforms.uSnowCarveHills.value,
        scale: terrMat.userData.snowCarveUniforms.uSnowCarveScale.value,
      };
    },
    getSnowCarveExperiment: () => ({
      compiled: terrMat.userData.isSnowCarveCompiled(),
      strength: terrMat.userData.snowCarveUniforms.uSnowCarveStrength.value,
      hills: terrMat.userData.snowCarveUniforms.uSnowCarveHills.value,
      scale: terrMat.userData.snowCarveUniforms.uSnowCarveScale.value,
    }),
    infoBubbles,
    rotateMapByAzimuth,
    getMapShareUrl: () => buildShareMapUrl(getCurrentMapState()),
    getViewShareUrl: () => buildShareViewUrl(getCurrentViewShareState()),
    getMapGoogleMapsUrl: () => buildGoogleMapsSatelliteUrl(getCurrentMapState()),
    getLastCopiedShareUrl: () => lastCopiedShareUrl,
    getCustomFocusPoint: () => (customFocusPoint ? customFocusPoint.toArray() : null),
    setTimeOfDay: (h) => applyTimeOfDay(h, { immediateBake: true }),
    getTimeOfDay: () => currentTimeH,
    setSunDirection: (x, y, z) => {
      wakeMapRender();
      return shadowCtrl.setSunDirection(new THREE.Vector3(x, y, z), {
        forestCtrl,
        skyDome,
        terrainMat: terrMat,
      });
    },
    getDogState: () => (dogCtrl ? dogCtrl.getStateSummary() : null),
    getDogScreenPos: () => {
      if (!dogCtrl) return null;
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
      if (!skiersCtrl) return null;
      const sk = skiersCtrl.getActivePeople()[id];
      return sk ? { id: sk.id, isAero: sk.isAero, state: sk.state, yaw: sk.yaw, skiPitch: sk.skiPitch } : null;
    },
    findSkierByFilter: (pred) => (skiersCtrl ? skiersCtrl.getActivePeople().find(pred)?.id ?? -1 : -1),
    getMountAngles: () => {
      const dx = camera.position.x - controls.target.x;
      const dy = camera.position.y - controls.target.y;
      const dz = camera.position.z - controls.target.z;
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
      if (!skiersCtrl) return null;
      const sk = skiersCtrl.getActivePeople()[id];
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
      if (!skiersCtrl) return [];
      const r = renderer.domElement.getBoundingClientRect();
      const out = [];
      const people = skiersCtrl.getActivePeople();
      for (let i = 0; i < people.length; i++) {
        const sk = people[i];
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
  const sExtShadowFocus = new THREE.Vector3();
  const sExtShadowOpts = { halfSizeOverride: null };
  let sDefaultRenderFocusDist = 20;
  let sDefaultRenderFogBlur = 0;
  let sDefaultRenderDt = 0.016;
  const runDefaultRender = ({ disableDof = false } = {}) =>
    macroDof.render(scene, camera, {
      active: !disableDof && dofEnabled && !mapMode,
      focusDist: sDefaultRenderFocusDist,
      isDog: followingDog || followingMedicId !== null,
      fogBlur: sDefaultRenderFogBlur,
      fogBlurNear: sWeatherMod.fogBlurNear,
      fogBlurFar: sWeatherMod.fogBlurFar,
      dt: sDefaultRenderDt,
    });
  const sExtRenderCtx = { renderer, scene, camera, dt: 0, defaultRender: runDefaultRender };

  let lastT = performance.now();
  let fpsFrameCount = 0;
  let fpsLastTime = lastT;
  function animate(now) {
    rafId = 0;
    if (!framePacer.shouldRender(now)) {
      scheduleNextFrame();
      return;
    }

    if (justWokeFromSleep) {
      justWokeFromSleep = false;
      lastT = now;
      fpsFrameCount = 0;
      fpsLastTime = now;
      framePacer.resetCadence();
    }
    renderedFramesTotal++;

    const frameStartMs = profiler ? performance.now() : 0;
    const intervalMs = now - lastT;
    const dt = Math.min(0.05, intervalMs / 1000);
    lastT = now;
    const activeExt = extensionHost.getActive();

    fpsFrameCount++;
    const fpsElapsed = now - fpsLastTime;
    if (fpsElapsed >= 1000) {
      const fps = Math.round((fpsFrameCount * 1000) / fpsElapsed);
      const isGood = fps >= 59;
      const isCappedMode = userGraphicsQuality === 'low' && !perfEnabled;
      const label = isCappedMode && isGood ? '60+ fps' : `${fps} fps`;
      hud.setFpsText(label, { isGood });
      fpsFrameCount = 0;
      fpsLastTime = now;
    }

    const tCull0 = profiler ? performance.now() : 0;
    const forceLowTerrainLod = mapMode && camera.position.distanceTo(controls.target) > 210;
    const forceLowTreeLod = lowGraphics || (effectiveGraphicsQuality === 'normal' && isMobile);
    viewCuller.updateFromCamera(camera);
    terrainCtrl.updateVisibility(viewCuller, { forceLow: forceLowTerrainLod });
    forestCtrl.updateVisibility(viewCuller, { forceLow: forceLowTreeLod });
    if (horizonTreesCtrl && horizonTreesCtrl.group.visible) {
      horizonTreesCtrl.updateVisibility(viewCuller);
    }
    if (shrubsCtrl && shrubsCtrl.group.visible) {
      shrubsCtrl.updateVisibility(viewCuller);
    }
    if (profiler) profiler.record('cullForest', performance.now() - tCull0);

    if (seasonPhase === 'loading') {
      seasonWaitCycleFrac = (seasonWaitCycleFrac + dt / SEASON_WAIT_CYCLE_SEC) % 1.0;
      const todWait = evaluateDayLoop(seasonWaitCycleFrac, seasonProgress, SEASON_WAIT_DAY_SWEEP_FRAC);
      applyTimeOfDay(todWait.hours, { skipForestBake: true, todOverride: todWait });
    } else if (seasonPhase === 'transition') {
      seasonAnimElapsed += dt;
      const rawT = Math.min(1, seasonAnimElapsed / SEASON_ANIM_DURATION);
      const easeT = rawT * rawT * (3.0 - 2.0 * rawT);
      seasonProgress = targetSeason === 'summer' ? easeT : 1.0 - easeT;
      applySeasonVisuals(seasonProgress);

      const cycleFrac = (seasonTransStartFrac + rawT * SEASON_DAY_LOOPS) % 1.0;
      const todLoop = evaluateDayLoop(cycleFrac, seasonProgress);
      applyTimeOfDay(todLoop.hours, { skipForestBake: true, todOverride: todLoop });

      if (rawT >= 1.0) {
        seasonPhase = 'idle';
        seasonProgress = targetSeason === 'summer' ? 1.0 : 0.0;
        applySeasonVisuals(seasonProgress);
        if (targetSeason === 'winter') {
          currentSeason = 'winter';
          liftsCtrl.setSeason('winter');
          if (skiersCtrl) skiersCtrl.setSeason('winter');
          if (medicsCtrl) medicsCtrl.setSeason('winter');
          landmarksCtrl.setSeason('winter');
          if (dogCtrl) dogCtrl.group.visible = !mapMode && !simPaused;
          if (trailsCtrl) trailsCtrl.mesh.visible = !mapMode && !simPaused;
          hud.setDogButtonVisible(true);
          hud.setMedicButtonVisible(Boolean(medicsCtrl && medicsCtrl.hasActiveTeams()));
        }
        applyTimeOfDay(savedSeasonTimeH, { immediateBake: true });
        hud.setUiHidden(false);
      }
    }

    if (!mapMode && simInitialized && !simPaused) {
      const MAX_SIM_STEP = 0.05;
      const maxSubsteps = isMobile ? 5 : 10;
      const rawSimDt = dt * simTimeScale;
      const substeps = Math.min(maxSubsteps, Math.max(1, Math.ceil(rawSimDt / MAX_SIM_STEP)));
      const stepDt = Math.min(MAX_SIM_STEP, rawSimDt / substeps);
      const totalSimDt = stepDt * substeps;

      let liftsMs = 0;
      let skiersMs = 0;
      let dtsMs = 0;

      for (let sub = 0; sub < substeps; sub++) {
        const isFinalSubstep = sub === substeps - 1;
        simTimeSec += stepDt;

        if (activeExt?.onBeforeSimStep) {
          activeExt.onBeforeSimStep(stepDt, simTimeSec);
        }

        const tLifts0 = profiler ? performance.now() : 0;
        liftsCtrl.advanceLifts(stepDt);
        if (profiler) liftsMs += performance.now() - tLifts0;

        const tSkiers0 = profiler ? performance.now() : 0;
        skiersCtrl.updateSkiers(stepDt, simTimeSec, camera.position, viewCuller, followedSkierId, isFinalSubstep);
        if (profiler) skiersMs += performance.now() - tSkiers0;

        if (currentSeason === 'winter') {
          const tDts0 = profiler ? performance.now() : 0;
          if (medicsCtrl) medicsCtrl.update(stepDt, simTimeSec, camera.position, viewCuller);
          if (dogCtrl) dogCtrl.update(stepDt, simTimeSec, skiersCtrl.skiers, camera.position);
          if (profiler) dtsMs += performance.now() - tDts0;
        }
      }

      ghostMat.userData.timeUniform.value = simTimeSec;

      const tDtsPost0 = profiler ? performance.now() : 0;
      if (currentSeason === 'winter') {
        trailsCtrl.update(simTimeSec);
        sprayCtrl.update(simTimeSec, renderer.domElement.height);
      }
      if (profiler) {
        dtsMs += performance.now() - tDtsPost0;
        profiler.record('skiers', skiersMs);
        profiler.record('dogTrailsSpray', dtsMs);
      }

      const tLand0 = profiler ? performance.now() : 0;
      landmarksCtrl.updateLandmarks(simTimeSec);
      if (profiler) profiler.record('landmarks', performance.now() - tLand0);

      const tLiftVis0 = profiler ? performance.now() : 0;
      liftsCtrl.updateCarrierVisuals(viewCuller);
      if (profiler) {
        liftsMs += performance.now() - tLiftVis0;
        profiler.record('lifts', liftsMs);
      }

      const tAtmo0 = profiler ? performance.now() : 0;
      atmoCtrl.updateAtmosphere(totalSimDt);
      if (profiler) profiler.record('atmosphere', performance.now() - tAtmo0);
    } else if (!mapMode && simPaused) {
      simTimeSec += dt;
      landmarksCtrl.updateLandmarks(simTimeSec);
      liftsCtrl.updateCarrierVisuals(viewCuller);
    }

    if (activeExt?.onFrame) {
      activeExt.onFrame(dt, simTimeSec, now);
    }

    const tCtrl0 = profiler ? performance.now() : 0;
    if (activeExt?.cameraOwnership === 'extension') {
      activeExt.onCameraUpdate?.(dt, simTimeSec);
    } else if (flyMode) {
      updateFlyCamera(dt);
    } else if (transMode === 'to_map') {
      transElapsed += dt;
      const rawT = Math.min(1, transElapsed / transDuration);
      sampleMapTransition(mapTransState, rawT, sMapTransOut);

      controls.target.set(sMapTransOut.tgtX, sMapTransOut.tgtY, sMapTransOut.tgtZ);
      const camGroundY = sampleTerrainY(sMapTransOut.camX, sMapTransOut.camZ);
      camera.position.set(
        sMapTransOut.camX,
        Math.max(camGroundY + 2.5, sMapTransOut.camY),
        sMapTransOut.camZ
      );
      sMapMat.lookAt(camera.position, controls.target, sWorldUp);
      sMapLookQuat.setFromRotationMatrix(sMapMat);
      camera.quaternion.slerpQuaternions(transStartQuat, sMapLookQuat, sMapTransOut.lookBlend);

      if (Math.abs(camera.fov - sMapTransOut.fov) > 1e-4) {
        camera.fov = sMapTransOut.fov;
        camera.updateProjectionMatrix();
      }
      setSceneFogDensity(sMapTransOut.fog);
      mapOverlay.setFade(sMapTransOut.overlayFade);

      if (rawT >= 1) {
        controls.target.copy(transEndTgt);
        camera.position.copy(transEndCam);
        camera.quaternion.copy(transEndQuat);
        if (Math.abs(camera.fov - MAP_FOV) > 1e-4) {
          camera.fov = MAP_FOV;
          camera.updateProjectionMatrix();
        }
        setSceneFogDensity(MAP_FOG_DENSITY);
        mapOverlay.setFade(1);
        applyMapControlsLock(mapFitDist);
        controls.update();
        updateCompassFromCamera();
        transMode = 'none';
      }
    } else if (transMode !== 'none' && transFromMap) {
      transElapsed += dt;
      const rawT = Math.min(1, transElapsed / transDuration);

      if (transMode === 'to_follow' && followedSkierId !== null && skiersCtrl) {
        const sk = skiersCtrl.getActivePeople()[followedSkierId];
        if (sk) {
          sSkierDelta.subVectors(sk.pos, prevSkierPos);
          transEndTgt.add(sSkierDelta);
          transEndCam.add(sSkierDelta);
          mapTransState.endTgtX += sSkierDelta.x;
          mapTransState.endTgtY += sSkierDelta.y;
          mapTransState.endTgtZ += sSkierDelta.z;
          prevSkierPos.copy(sk.pos);
        }
      } else if (transMode === 'to_follow_dog' && followingDog && dogCtrl) {
        sSkierDelta.subVectors(dogCtrl.pos, prevSkierPos);
        transEndTgt.add(sSkierDelta);
        transEndCam.add(sSkierDelta);
        mapTransState.endTgtX += sSkierDelta.x;
        mapTransState.endTgtY += sSkierDelta.y;
        mapTransState.endTgtZ += sSkierDelta.z;
        prevSkierPos.copy(dogCtrl.pos);
      } else if (transMode === 'to_follow_medic' && followingMedicId !== null && medicsCtrl) {
        const team = medicsCtrl.getTeamById(followingMedicId);
        if (team) {
          sSkierDelta.subVectors(team.focusPos, prevSkierPos);
          transEndTgt.add(sSkierDelta);
          transEndCam.add(sSkierDelta);
          mapTransState.endTgtX += sSkierDelta.x;
          mapTransState.endTgtY += sSkierDelta.y;
          mapTransState.endTgtZ += sSkierDelta.z;
          prevSkierPos.copy(team.focusPos);
        }
      }

      sampleMapExitTransition(mapTransState, rawT, sMapTransOut);

      controls.target.set(sMapTransOut.tgtX, sMapTransOut.tgtY, sMapTransOut.tgtZ);
      const camGroundY = sampleTerrainY(sMapTransOut.camX, sMapTransOut.camZ);
      camera.position.set(
        sMapTransOut.camX,
        Math.max(camGroundY + 2.5, sMapTransOut.camY),
        sMapTransOut.camZ
      );
      sMapMat.lookAt(camera.position, controls.target, sWorldUp);
      sMapLookQuat.setFromRotationMatrix(sMapMat);
      if (transMode === 'to_mount') {
        camera.quaternion.slerpQuaternions(sMapLookQuat, transEndQuat, sMapTransOut.lookBlend);
      } else {
        camera.quaternion.copy(sMapLookQuat);
      }

      if (Math.abs(camera.fov - sMapTransOut.fov) > 1e-4) {
        camera.fov = sMapTransOut.fov;
        camera.updateProjectionMatrix();
      }
      setSceneFogDensity(sMapTransOut.fog);
      if (sMapTransOut.overlayFade > 0.001) {
        mapOverlay.setFade(sMapTransOut.overlayFade);
      } else if (mapOverlay.group.visible) {
        mapOverlay.setVisible(false);
      }

      if (rawT >= 1) {
        controls.target.copy(transEndTgt);
        camera.position.copy(transEndCam);
        if (Math.abs(camera.fov - NORMAL_FOV) > 1e-4) {
          camera.fov = NORMAL_FOV;
          camera.updateProjectionMatrix();
        }
        setSceneFogDensity(NORMAL_FOG_DENSITY);
        if (mapOverlay.group.visible) mapOverlay.setVisible(false);
        if (transMode === 'to_mount') {
          camera.position.copy(transEndCam);
          controls.target.copy(transEndTgt);
          mountCam.syncFromCamera(camera.position, controls.target);
        } else {
          controls.update();
        }
        transFromMap = false;
        transMode = 'none';
      }
    } else if (transMode !== 'none') {
      transElapsed += dt;
      const rawT = Math.min(1, transElapsed / transDuration);
      const ease = 1 - Math.pow(1 - rawT, 3);

      if (Math.abs(transStartFov - transEndFov) > 1e-3) {
        const nextFov = THREE.MathUtils.lerp(transStartFov, transEndFov, easeInOutCubic(rawT));
        if (Math.abs(camera.fov - nextFov) > 1e-4) {
          camera.fov = nextFov;
          camera.updateProjectionMatrix();
        }
      }

      if (transMode === 'to_follow' && followedSkierId !== null && skiersCtrl) {
        const sk = skiersCtrl.getActivePeople()[followedSkierId];
        if (sk) {
          sSkierDelta.subVectors(sk.pos, prevSkierPos);
          transEndTgt.add(sSkierDelta);
          transEndCam.add(sSkierDelta);
          prevSkierPos.copy(sk.pos);
        }
      } else if (transMode === 'to_follow_dog' && followingDog && dogCtrl) {
        sSkierDelta.subVectors(dogCtrl.pos, prevSkierPos);
        transEndTgt.add(sSkierDelta);
        transEndCam.add(sSkierDelta);
        prevSkierPos.copy(dogCtrl.pos);
      } else if (transMode === 'to_follow_medic' && followingMedicId !== null && medicsCtrl) {
        const team = medicsCtrl.getTeamById(followingMedicId);
        if (team) {
          sSkierDelta.subVectors(team.focusPos, prevSkierPos);
          transEndTgt.add(sSkierDelta);
          transEndCam.add(sSkierDelta);
          prevSkierPos.copy(team.focusPos);
        }
      }

      controls.target.lerpVectors(transStartTgt, transEndTgt, ease);
      camera.position.lerpVectors(transStartCam, transEndCam, ease);
      if (transMode === 'to_mount') {
        camera.quaternion.slerpQuaternions(transStartQuat, transEndQuat, ease);
      } else {
        controls.update();
      }

      if (rawT >= 1) {
        if (Math.abs(camera.fov - transEndFov) > 1e-4) {
          camera.fov = transEndFov;
          camera.updateProjectionMatrix();
        }
        if (transMode === 'to_mount') {
          camera.position.copy(transEndCam);
          controls.target.copy(transEndTgt);
          mountCam.syncFromCamera(camera.position, controls.target);
        }
        transMode = 'none';
      }
    } else if (mapMode) {
      controls.update();
      const b = mapOverlay.bounds;
      const pad = 45;
      const clampedX = THREE.MathUtils.clamp(controls.target.x, b.minX - pad, b.maxX + pad);
      const clampedZ = THREE.MathUtils.clamp(controls.target.z, b.minZ - pad, b.maxZ + pad);
      if (clampedX !== controls.target.x || clampedZ !== controls.target.z) {
        camera.position.x += clampedX - controls.target.x;
        camera.position.z += clampedZ - controls.target.z;
        controls.target.x = clampedX;
        controls.target.z = clampedZ;
      }
      if (controls.target.y !== b.centerY) {
        camera.position.y += b.centerY - controls.target.y;
        controls.target.y = b.centerY;
      }
    } else if (followedSkierId !== null && skiersCtrl) {
      const sk = skiersCtrl.getActivePeople()[followedSkierId];
      if (!sk) {
        returnToMountView();
      } else {
        const followAlpha = Math.min(1, dt * 12 * (simTimeScale > 1 ? 4 : 1));
        sFollowGoal.set(sk.pos.x, sk.pos.y + 0.25, sk.pos.z);
        sSkierDelta.subVectors(sFollowGoal, controls.target);
        controls.target.addScaledVector(sSkierDelta, followAlpha);
        camera.position.addScaledVector(sSkierDelta, followAlpha);
        prevSkierPos.copy(sk.pos);
        controls.update();

        const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
        if (camera.position.y < camGroundY + 1.1) {
          camera.position.y = camGroundY + 1.1;
          camera.lookAt(controls.target);
        }

        if (now - lastStatusUpdate > 180) {
          lastStatusUpdate = now;
          hud.setFollowStatus(formatFollowLabel(sk, followedSkierId));
        }
      }
    } else if (followingDog && dogCtrl) {
      const followAlpha = Math.min(1, dt * 12 * (simTimeScale > 1 ? 4 : 1));
      sFollowGoal.set(dogCtrl.pos.x, dogCtrl.pos.y + 0.16, dogCtrl.pos.z);
      sSkierDelta.subVectors(sFollowGoal, controls.target);
      controls.target.addScaledVector(sSkierDelta, followAlpha);
      camera.position.addScaledVector(sSkierDelta, followAlpha);
      prevSkierPos.copy(dogCtrl.pos);
      controls.update();

      const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
      if (camera.position.y < camGroundY + 1.0) {
        camera.position.y = camGroundY + 1.0;
        camera.lookAt(controls.target);
      }

      if (now - lastStatusUpdate > 180) {
        lastStatusUpdate = now;
        hud.setFollowStatus(`Following Dog - ${dogCtrl.getStatusText()}`);
      }
    } else if (followingMedicId !== null && medicsCtrl) {
      const team = medicsCtrl.getTeamById(followingMedicId);
      if (!team) {
        returnToMountView();
      } else {
        const followAlpha = Math.min(1, dt * 12 * (simTimeScale > 1 ? 4 : 1));
        sFollowGoal.set(team.focusPos.x, team.focusPos.y + 0.18, team.focusPos.z);
        sSkierDelta.subVectors(sFollowGoal, controls.target);
        controls.target.addScaledVector(sSkierDelta, followAlpha);
        camera.position.addScaledVector(sSkierDelta, followAlpha);
        prevSkierPos.copy(team.focusPos);
        controls.update();

        const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
        if (camera.position.y < camGroundY + 1.0) {
          camera.position.y = camGroundY + 1.0;
          camera.lookAt(controls.target);
        }

        if (now - lastStatusUpdate > 180) {
          lastStatusUpdate = now;
          hud.setFollowStatus(`Following Medics - ${team.statusText}`);
        }
      }
    } else if (inspectTarget !== null) {
      if (activeExt?.controlsOverride?.enablePan) {
        controls.update();
        inspectTarget.copy(controls.target);
      } else {
        controls.target.copy(inspectTarget);
        controls.update();
      }
      const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
      if (camera.position.y < camGroundY + 1.5) {
        camera.position.y = camGroundY + 1.5;
        camera.lookAt(controls.target);
      }
    } else {
      // Mount View: terrain-pick grab-and-rotate + decoupled radial slope slide
      mountCam.update(dt);
    }

    if (profiler) profiler.record('controls', performance.now() - tCtrl0);

    const tMap0 = profiler ? performance.now() : 0;
    if (mapMode) {
      updateCompassFromCamera();
      mapOverlay.update(camera, camera.position.distanceTo(controls.target), mapFitDist);
    } else if (transFromMap && mapOverlay.group.visible) {
      mapOverlay.update(camera, camera.position.distanceTo(controls.target), mapFitDist);
    }
    if (profiler) profiler.record('mapOverlay', performance.now() - tMap0);

    const tShad0 = profiler ? performance.now() : 0;
    if (!lowGraphics && !mapMode) {
      sExtShadowOpts.halfSizeOverride = null;
      if (activeExt?.getShadowFocus && activeExt.getShadowFocus(sExtShadowFocus, sExtShadowOpts)) {
        shadowCtrl.updateDynamicShadow(
          camera,
          sExtShadowFocus,
          sExtShadowOpts.halfSizeOverride !== null ? sExtShadowOpts : undefined
        );
      } else if (flyMode) {
        const groundY = sampleTerrainY(camera.position.x, camera.position.z);
        const agl = Math.max(0, camera.position.y - groundY);
        const dFocus = THREE.MathUtils.clamp(agl * 1.5, 4.0, 14.0);
        sFlyShadowFocus
          .set(0, 0, -1)
          .applyQuaternion(camera.quaternion)
          .multiplyScalar(dFocus)
          .add(camera.position);
        const focusGroundY = sampleTerrainY(sFlyShadowFocus.x, sFlyShadowFocus.z);
        if (sFlyShadowFocus.y < focusGroundY) sFlyShadowFocus.y = focusGroundY;
        sFlyShadowOpts.halfSizeOverride = THREE.MathUtils.clamp(agl * 1.6 + 18.0, 24.0, 160.0);
        shadowCtrl.updateDynamicShadow(camera, sFlyShadowFocus, sFlyShadowOpts);
      } else {
        shadowCtrl.updateDynamicShadow(camera, controls.target);
      }
    }
    if (profiler) profiler.record('shadowUpdate', performance.now() - tShad0);

    if (followedSkierId !== null && skiersCtrl) {
      const sk = skiersCtrl.getActivePeople()[followedSkierId];
      if (sk) {
        sFollowGoal.set(sk.pos.x, sk.pos.y + 0.25, sk.pos.z);
      } else {
        sFollowGoal.copy(controls.target);
      }
    } else if (followingDog && dogCtrl) {
      sFollowGoal.set(dogCtrl.pos.x, dogCtrl.pos.y + 0.16, dogCtrl.pos.z);
    } else if (followingMedicId !== null && medicsCtrl) {
      const team = medicsCtrl.getTeamById(followingMedicId);
      if (team) {
        sFollowGoal.set(team.focusPos.x, team.focusPos.y + 0.18, team.focusPos.z);
      } else {
        sFollowGoal.copy(controls.target);
      }
    } else if (customFocusPoint !== null) {
      sFollowGoal.copy(customFocusPoint);
    } else if (inspectTarget !== null) {
      sFollowGoal.copy(controls.target);
    } else if (flyMode) {
      sFollowGoal.copy(camera.position).addScaledVector(flyFwd, 20);
    } else {
      sFollowGoal.copy(controls.target);
    }

    sFocusFwd.set(0, 0, -1).applyQuaternion(camera.quaternion);
    const subjectFocusDist = Math.max(
      camera.near + 0.1,
      sFocusDelta.subVectors(sFollowGoal, camera.position).dot(sFocusFwd)
    );

    if (weatherCtrl) {
      const tWeather0 = profiler ? performance.now() : 0;
      sWeatherUpdateOpts.camera = camera;
      sWeatherUpdateOpts.tod = lastActiveTod;
      sWeatherUpdateOpts.baseFogDensity = baseSceneFogDensity;
      sWeatherUpdateOpts.viewportHalfH = renderer.domElement.height * 0.5;
      weatherCtrl.update(dt, sWeatherUpdateOpts);
      if (sWeatherMod.active) {
        weatherWasActive = true;
        const tod = lastActiveTod;
        sun.intensity = tod.sunIntensity * sWeatherMod.sunScale;
        sun.shadow.intensity = lowGraphics ? 0.0 : tod.dynamicShadowIntensity * sWeatherMod.shadowScale;
        hemi.intensity = tod.hemiIntensity * sWeatherMod.hemiScale;
        fillLight.intensity = tod.fillIntensity * sWeatherMod.fillScale;
        shadowCtrl.setStaticShadowStrength(lowGraphics ? 0.0 : tod.staticShadowStrength * sWeatherMod.shadowScale);
        skyDome.material.uniforms.uOvercast.value = sWeatherMod.overcast;
        skyDome.material.uniforms.uOvercastColor.value.copy(tod.fogColor);
        liftsCtrl.setTimeColors(tod.fogColor, tod.trailTint, tod.sunIntensity * sWeatherMod.sunScale);
        sHorizonBlendOpts.valleyBaseYOverride = sWeatherMod.horizonValleyBaseY;
        horizonAtmo.setWeatherBlend(sWeatherMod.horizonPreset, sWeatherMod.horizonBlend, sHorizonBlendOpts);
        if (atmoCtrl) {
          const snowFade = THREE.MathUtils.smoothstep(seasonProgress, 0.0, 0.55);
          atmoCtrl.setSnowOpacity((1.0 - snowFade) * sWeatherMod.clearSnowScale);
          atmoCtrl.setTimeColors(tod.mistColor, tod.snowColor, tod.mistOpacity * sWeatherMod.clearMistScale);
        }
        setSceneFogDensity(sWeatherMod.fogDensity, FOG_NOT_BASE_OPTS);
      } else if (weatherWasActive) {
        weatherWasActive = false;
        sWeatherMod.fogBlurStrength = 0.0;
        horizonAtmo.setWeatherBlend('clear', 0.0);
        skyDome.material.uniforms.uOvercast.value = 0.0;
        setSceneFogDensity(baseSceneFogDensity, FOG_NOT_BASE_OPTS);
        applyTimeOfDay(currentTimeH, { skipForestBake: true });
      }
      if (profiler) profiler.record('atmosphere', performance.now() - tWeather0);
    }

    infoBubbles.update(camera, { mapMode, dt });

    const tRen0 = profiler ? performance.now() : 0;
    if (profiler) profiler.beginGpuFrame();
    const fogBlurActive =
      !mapMode && !lowGraphics && weatherCtrl && sWeatherMod.active
        ? sWeatherMod.fogBlurStrength
        : 0.0;
    if (activeExt?.onRender) {
      sDefaultRenderFocusDist = subjectFocusDist;
      sDefaultRenderFogBlur = fogBlurActive;
      sDefaultRenderDt = dt;
      sExtRenderCtx.dt = dt;
      activeExt.onRender(sExtRenderCtx);
    } else {
      macroDof.render(scene, camera, {
        active: dofEnabled && !mapMode,
        focusDist: subjectFocusDist,
        isDog: followingDog || followingMedicId !== null,
        fogBlur: fogBlurActive,
        fogBlurNear: sWeatherMod.fogBlurNear,
        fogBlurFar: sWeatherMod.fogBlurFar,
        dt,
      });
    }
    if (profiler) {
      profiler.endGpuFrame();
      const nowEnd = performance.now();
      profiler.record('renderCpu', nowEnd - tRen0);
      profiler.record('totalCpu', nowEnd - frameStartMs);
      if (intervalMs > 0) profiler.record('frameInterval', intervalMs);
    }

    const canSleepInMap =
      mapIdleSleepEnabled &&
      mapMode &&
      !activeExt?.preventMapIdleSleep &&
      transMode === 'none' &&
      !transFromMap &&
      seasonPhase === 'idle' &&
      !(weatherCtrl && sWeatherMod.active) &&
      getEffectiveWeather() === 'clear' &&
      macroDof.getState().strength <= 0.001;

    if (canSleepInMap) {
      const camMoved =
        camera.position.distanceToSquared(lastMapCamPos) > 1e-5 ||
        controls.target.distanceToSquared(lastMapTgt) > 1e-5 ||
        Math.abs(camera.quaternion.dot(lastMapCamQuat)) < 1 - 1e-6 ||
        Math.abs(camera.fov - lastMapFov) > 1e-4;

      lastMapCamPos.copy(camera.position);
      lastMapCamQuat.copy(camera.quaternion);
      lastMapTgt.copy(controls.target);
      lastMapFov = camera.fov;

      if (camMoved || mapRenderDirty) {
        mapIdleFrames = 0;
        mapRenderDirty = false;
        scheduleNextFrame();
      } else {
        mapIdleFrames++;
        if (mapIdleFrames >= 3) {
          mapIdleSleeping = true;
          hud.setFpsText('0 fps (idle)', { isGood: true });
        } else {
          scheduleNextFrame();
        }
      }
    } else {
      mapIdleFrames = 0;
      mapRenderDirty = false;
      scheduleNextFrame();
    }
  }
  if (!startInMapMode && initialWeather !== 'clear') {
    applyEffectiveWeather();
  }
  if (startInMapMode) {
    enterMapMode({ immediate: true });
  } else if (pendingViewSharePose) {
    const pose = pendingViewSharePose;
    pendingViewSharePose = null;
    if (pose.mode === 'fly') {
      camera.position.set(pose.cx, pose.cy, pose.cz);
      flyEuler.set(pose.pitch, pose.yaw, 0, 'YXZ');
      camera.quaternion.setFromEuler(flyEuler);
      enterFlyMode();
    } else if (pose.mode === 'mount') {
      camera.position.set(pose.cx, pose.cy, pose.cz);
      if (Number.isFinite(pose.tx) && Number.isFinite(pose.ty) && Number.isFinite(pose.tz)) {
        controls.target.set(pose.tx, pose.ty, pose.tz);
        mountCam.syncFromCamera(camera.position, controls.target);
      } else {
        controls.target.set(
          mountPivot.x,
          mountCam.sampleSmoothMountTargetY(mountPivot.x, mountPivot.z),
          mountPivot.z
        );
        mountCam.syncFromCamera(camera.position, controls.target, { inferRhoFromPolar: true });
      }
    } else {
      if (pose.mode === 'west') activeWest = pose.west;
      inspectTarget = new THREE.Vector3(pose.tx, pose.ty, pose.tz);
      controls.target.copy(inspectTarget);
      camera.position.set(pose.cx, pose.cy, pose.cz);
      controls.enablePan = false;
      controls.zoomToCursor = false;
      controls.minDistance = 4.5;
      controls.maxDistance = 120;
      controls.minPolarAngle = THREE.MathUtils.degToRad(18);
      controls.maxPolarAngle = THREE.MathUtils.degToRad(82);
      controls.rotateSpeed = DEFAULT_ROTATE_SPEED;
      controls.zoomSpeed = DEFAULT_ZOOM_SPEED;
      controls.update();
      updateModeSliderUI(pose.mode === 'orbit' ? 'mount' : pose.mode, false);
    }
  }
  syncControlsEnabled();
  if (bootActiveManifest) {
    await extensionHost.activate(bootActiveManifest.id, bootExtPayload);
  }
  scheduleNextFrame();
  // Hide the loading screen after the first rendered frame
  requestAnimationFrame(() =>
    requestAnimationFrame(() => {
      window.__loader?.finish();
      const isHintBlocked = () => isAnyModalOpen() || extensionHost.isActive();
      startDragHint({
        domElement: renderer.domElement,
        isBlocked: isHintBlocked,
      });
      startUiHelper({
        isBlocked: isHintBlocked,
      });
    })
  );
}

init().catch((err) => {
  console.error('Trostian 3D init failed:', err);
  window.__loader?.finish();
});
