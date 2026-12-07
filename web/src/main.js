import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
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
import { buildBilberryShrubs } from './shrubs.js';
import { createViewCuller } from './culling.js';
import { buildChunkedForest } from './forest.js';
import { createShadowSystem } from './shadows.js';
import { createMacroDofEffect } from './macroDof.js';
import {
  DEFAULT_TIME_H,
  TIME_MAX_H,
  TIME_MIN_H,
  evaluateDayLoop,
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
  sun.shadow.intensity = initTod.dynamicShadowIntensity;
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
  const loaderTotal = 15;
  let loaderDone = 0;
  const tick = (pr) => Promise.resolve(pr).then((v) => { window.__loader?.progress(++loaderDone / loaderTotal); return v; });
  const [meta, terrainU16, horVerts, horIdx, chunksMeta, treesU16, liftsData, skiGraph, landmarksData, normalTex, surfaceTex, roadTex, summerTex, valleyU16, valleyNormalTex] = await Promise.all([
    tick(fetch(assetUrl('sim_meta.json')).then((r) => r.json())),
    tick(fetchBin(assetUrl('terrain_hi_u16.bin'), Uint16Array)),
    tick(fetchBin(assetUrl('horizon_lo.bin'), Float32Array)),
    tick(fetchBin(assetUrl('horizon_lo_idx.bin'), Uint32Array)),
    tick(fetch(assetUrl('trees_chunks.json')).then((r) => r.json())),
    tick(fetchBin(assetUrl('trees_chunks_u16.bin'), Uint16Array)),
    tick(fetch(assetUrl('lifts_sim.json')).then((r) => r.json())),
    tick(fetch(assetUrl('ski_graph.json')).then((r) => r.json())),
    tick(fetch(assetUrl('landmarks.json')).then((r) => r.json())),
    tick(texLoader.loadAsync(assetUrl('terrain_normal_3m.png'))),
    tick(texLoader.loadAsync(assetUrl('terrain_surface_3m.png'))),
    tick(texLoader.loadAsync(assetUrl('terrain_road_3m.png'))),
    tick(texLoader.loadAsync(assetUrl('terrain_summer_3m.jpg'))),
    tick(fetchBin(assetUrl('valley_hi_u16.bin'), Uint16Array).catch(() => null)),
    tick(texLoader.loadAsync(assetUrl('valley_normal_1m.png')).catch(() => null)),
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

  // Decode optional LOD 3 (1.0 m) river valley patch and build coarse-cell swap mask
  const vMeta = meta.valley || null;
  const hasValley = Boolean(vMeta && valleyU16 && valleyNormalTex);
  let swappedCells = null;
  let mrMin = 0;
  let mrMax = 0;
  let mcMin = 0;
  let mcMax = 0;
  let vSub = 6;
  let fRows = 0;
  let fCols = 0;
  let valleyVertY = null;

  const isSwappedCell = (mr, mc) => {
    if (!swappedCells || mr < 0 || mr >= mRows - 1 || mc < 0 || mc >= mCols - 1) return false;
    return swappedCells[mr * (mCols - 1) + mc] === 1;
  };

  const getCoarseY = (mr, mc) => {
    const sr = Math.min(rows - 1, mr * meshStep);
    const sc = Math.min(cols - 1, mc * meshStep);
    return terrainHiY[sr * cols + sc];
  };

  // Exact planar-triangle lookup matching terrGeo / valleyGeo (diagonal (c0, r0+1) -> (c0+1, r0))
  const sampleTerrainY = (xU, zU) => {
    const u = Math.max(0, Math.min(1, xU / widthU + 0.5)) * (mCols - 1);
    const v = Math.max(0, Math.min(1, zU / heightU + 0.5)) * (mRows - 1);
    const mc0 = Math.min(mCols - 2, Math.floor(u));
    const mr0 = Math.min(mRows - 2, Math.floor(v));
    if (valleyVertY && isSwappedCell(mr0, mc0)) {
      const fu = Math.max(0, Math.min(fCols - 1.0001, (u - mcMin) * vSub));
      const fv = Math.max(0, Math.min(fRows - 1.0001, (v - mrMin) * vSub));
      const fc0 = Math.min(fCols - 2, Math.floor(fu));
      const fr0 = Math.min(fRows - 2, Math.floor(fv));
      const dc = fu - fc0;
      const dr = fv - fr0;
      const ya = valleyVertY[fr0 * fCols + fc0];
      const yb = valleyVertY[(fr0 + 1) * fCols + fc0];
      const yc = valleyVertY[(fr0 + 1) * fCols + fc0 + 1];
      const yd = valleyVertY[fr0 * fCols + fc0 + 1];
      if (dc + dr <= 1.0) {
        return ya + dc * (yd - ya) + dr * (yb - ya);
      }
      return yc + (1.0 - dc) * (yb - yc) + (1.0 - dr) * (yd - yc);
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
  const terrMat = createSnowTerrainMaterial(normalTex, surfaceTex, roadTex, summerTex, sunDir);
  const terrMesh = new THREE.Mesh(terrGeo, terrMat);
  terrMesh.receiveShadow = true;
  terrMesh.renderOrder = -2;
  scene.add(terrMesh);

  // 1b. LOD 3: 1.0 m (desktop) / 2.0 m (mobile) Stitched River Valley Patch
  let valleyMesh = null;
  if (hasValley) {
    const vRows = vMeta.rows;
    const vCols = vMeta.cols;
    const valleyHiY = new Float32Array(vRows * vCols);
    const vzSpan = vMeta.z_max_y - vMeta.z_min_y;
    for (let i = 0; i < valleyHiY.length; i++) {
      valleyHiY[i] = vMeta.z_min_y + (valleyU16[i] / 65535.0) * vzSpan;
    }

    const binStr = atob(vMeta.cell_mask_b64);
    const vMaskNr = vMeta.r1 - vMeta.r0;
    const vMaskNc = vMeta.c1 - vMeta.c0;
    const cellMask = new Uint8Array(binStr.length);
    for (let i = 0; i < binStr.length; i++) {
      cellMask[i] = binStr.charCodeAt(i);
    }

    const vSpanX = vMeta.x_max_u - vMeta.x_min_u;
    const vSpanZ = vMeta.z_max_u - vMeta.z_min_u;
    const sampleRawValleyY = (xU, zU) => {
      const fu = Math.max(0, Math.min(1, (xU - vMeta.x_min_u) / vSpanX)) * (vCols - 1);
      const fv = Math.max(0, Math.min(1, (zU - vMeta.z_min_u) / vSpanZ)) * (vRows - 1);
      const c0 = Math.min(vCols - 2, Math.floor(fu));
      const r0 = Math.min(vRows - 2, Math.floor(fv));
      const dc = fu - c0;
      const dr = fv - r0;
      const ya = valleyHiY[r0 * vCols + c0];
      const yb = valleyHiY[(r0 + 1) * vCols + c0];
      const yc = valleyHiY[(r0 + 1) * vCols + c0 + 1];
      const yd = valleyHiY[r0 * vCols + c0 + 1];
      if (dc + dr <= 1.0) {
        return ya + dc * (yd - ya) + dr * (yb - ya);
      }
      return yc + (1.0 - dc) * (yb - yc) + (1.0 - dr) * (yd - yc);
    };

    swappedCells = new Uint8Array((mRows - 1) * (mCols - 1));
    mrMin = mRows;
    mrMax = 0;
    mcMin = mCols;
    mcMax = 0;
    let swappedCount = 0;

    for (let mr = 0; mr < mRows - 1; mr++) {
      for (let mc = 0; mc < mCols - 1; mc++) {
        let active = false;
        if (meshStep === 1) {
          if (mr >= vMeta.r0 && mr < vMeta.r1 && mc >= vMeta.c0 && mc < vMeta.c1) {
            active = cellMask[(mr - vMeta.r0) * vMaskNc + (mc - vMeta.c0)] === 1;
          }
        } else {
          const x0U = (mc / (mCols - 1) - 0.5) * widthU;
          const x1U = ((mc + 1) / (mCols - 1) - 0.5) * widthU;
          const z0U = (mr / (mRows - 1) - 0.5) * heightU;
          const z1U = ((mr + 1) / (mRows - 1) - 0.5) * heightU;
          if (x0U >= vMeta.x_min_u && x1U <= vMeta.x_max_u && z0U >= vMeta.z_min_u && z1U <= vMeta.z_max_u) {
            const cxU = 0.5 * (x0U + x1U);
            const czU = 0.5 * (z0U + z1U);
            const dc = Math.floor((cxU / widthU + 0.5) * (cols - 1));
            const dr = Math.floor((czU / heightU + 0.5) * (rows - 1));
            if (dr >= vMeta.r0 && dr < vMeta.r1 && dc >= vMeta.c0 && dc < vMeta.c1) {
              active = cellMask[(dr - vMeta.r0) * vMaskNc + (dc - vMeta.c0)] === 1;
            }
          }
        }
        if (active) {
          swappedCells[mr * (mCols - 1) + mc] = 1;
          swappedCount++;
          if (mr < mrMin) mrMin = mr;
          if (mr + 1 > mrMax) mrMax = mr + 1;
          if (mc < mcMin) mcMin = mc;
          if (mc + 1 > mcMax) mcMax = mc + 1;
        }
      }
    }

    if (swappedCount > 0) {
      // Cut out swapped coarse cells from terrGeo index buffer
      const keepIdx = new Uint32Array(((mRows - 1) * (mCols - 1) - swappedCount) * 6);
      let kPtr = 0;
      for (let mr = 0; mr < mRows - 1; mr++) {
        for (let mc = 0; mc < mCols - 1; mc++) {
          if (swappedCells[mr * (mCols - 1) + mc] === 1) continue;
          const a = mr * mCols + mc;
          const b = (mr + 1) * mCols + mc;
          const c = (mr + 1) * mCols + (mc + 1);
          const d = mr * mCols + (mc + 1);
          keepIdx[kPtr++] = a;
          keepIdx[kPtr++] = b;
          keepIdx[kPtr++] = d;
          keepIdx[kPtr++] = b;
          keepIdx[kPtr++] = c;
          keepIdx[kPtr++] = d;
        }
      }
      terrGeo.setIndex(new THREE.BufferAttribute(keepIdx, 1));

      fRows = (mrMax - mrMin) * vSub + 1;
      fCols = (mcMax - mcMin) * vSub + 1;
      valleyVertY = new Float32Array(fRows * fCols);
      const neededVerts = new Uint8Array(fRows * fCols);

      for (let mr = mrMin; mr < mrMax; mr++) {
        for (let mc = mcMin; mc < mcMax; mc++) {
          if (!isSwappedCell(mr, mc)) continue;
          const frBase = (mr - mrMin) * vSub;
          const fcBase = (mc - mcMin) * vSub;
          for (let sr = 0; sr <= vSub; sr++) {
            const rowOff = (frBase + sr) * fCols + fcBase;
            for (let sc = 0; sc <= vSub; sc++) {
              neededVerts[rowOff + sc] = 1;
            }
          }
        }
      }

      const vertMap = new Int32Array(fRows * fCols).fill(-1);
      let vCount = 0;
      for (let i = 0; i < neededVerts.length; i++) {
        if (neededVerts[i]) vertMap[i] = vCount++;
      }

      const vPos = new Float32Array(vCount * 3);
      const vUv = new Float32Array(vCount * 2);
      for (let fr = 0; fr < fRows; fr++) {
        const mrF = mrMin + fr / vSub;
        const zU = (mrF / (mRows - 1) - 0.5) * heightU;
        const vLoc = 1.0 - (zU - vMeta.z_min_u) / vSpanZ;
        const onHoriz = fr % vSub === 0;
        const mrC = mrMin + Math.floor(fr / vSub);
        const tR = (fr % vSub) / vSub;

        for (let fc = 0; fc < fCols; fc++) {
          const fIdx = fr * fCols + fc;
          const vIdx = vertMap[fIdx];
          if (vIdx < 0) continue;

          const mcF = mcMin + fc / vSub;
          const xU = (mcF / (mCols - 1) - 0.5) * widthU;
          const uLoc = (xU - vMeta.x_min_u) / vSpanX;
          const onVert = fc % vSub === 0;
          const mcC = mcMin + Math.floor(fc / vSub);
          const tC = (fc % vSub) / vSub;

          let y;
          if (onHoriz && onVert) {
            const allFourSwapped =
              isSwappedCell(mrC - 1, mcC - 1) &&
              isSwappedCell(mrC - 1, mcC) &&
              isSwappedCell(mrC, mcC - 1) &&
              isSwappedCell(mrC, mcC);
            y = allFourSwapped ? sampleRawValleyY(xU, zU) : getCoarseY(mrC, mcC);
          } else if (onHoriz && isSwappedCell(mrC - 1, mcC) !== isSwappedCell(mrC, mcC)) {
            y = getCoarseY(mrC, mcC) * (1.0 - tC) + getCoarseY(mrC, mcC + 1) * tC;
          } else if (onVert && isSwappedCell(mrC, mcC - 1) !== isSwappedCell(mrC, mcC)) {
            y = getCoarseY(mrC, mcC) * (1.0 - tR) + getCoarseY(mrC + 1, mcC) * tR;
          } else {
            y = sampleRawValleyY(xU, zU);
          }

          valleyVertY[fIdx] = y;
          vPos[vIdx * 3 + 0] = xU;
          vPos[vIdx * 3 + 1] = y;
          vPos[vIdx * 3 + 2] = zU;
          vUv[vIdx * 2 + 0] = uLoc;
          vUv[vIdx * 2 + 1] = vLoc;
        }
      }

      const vIndices = new Uint32Array(swappedCount * vSub * vSub * 6);
      let vPtr = 0;
      for (let mr = mrMin; mr < mrMax; mr++) {
        for (let mc = mcMin; mc < mcMax; mc++) {
          if (!isSwappedCell(mr, mc)) continue;
          const frBase = (mr - mrMin) * vSub;
          const fcBase = (mc - mcMin) * vSub;
          for (let sr = 0; sr < vSub; sr++) {
            const fr0 = frBase + sr;
            const fr1 = fr0 + 1;
            for (let sc = 0; sc < vSub; sc++) {
              const fc0 = fcBase + sc;
              const fc1 = fc0 + 1;
              const a = vertMap[fr0 * fCols + fc0];
              const b = vertMap[fr1 * fCols + fc0];
              const c = vertMap[fr1 * fCols + fc1];
              const d = vertMap[fr0 * fCols + fc1];
              vIndices[vPtr++] = a;
              vIndices[vPtr++] = b;
              vIndices[vPtr++] = d;
              vIndices[vPtr++] = b;
              vIndices[vPtr++] = c;
              vIndices[vPtr++] = d;
            }
          }
        }
      }

      const valleyGeo = new THREE.BufferGeometry();
      valleyGeo.setAttribute('position', new THREE.BufferAttribute(vPos, 3));
      valleyGeo.setAttribute('uv', new THREE.BufferAttribute(vUv, 2));
      valleyGeo.setIndex(new THREE.BufferAttribute(vIndices, 1));
      valleyGeo.computeVertexNormals();
      valleyGeo.computeBoundingBox();
      valleyGeo.computeBoundingSphere();

      const surfUvTransform = new THREE.Vector4(
        vSpanX / widthU,
        vSpanZ / heightU,
        vMeta.x_min_u / widthU + 0.5,
        0.5 - vMeta.z_max_u / heightU
      );
      const valleyMat = createSnowTerrainMaterial(valleyNormalTex, surfaceTex, roadTex, summerTex, sunDir, {
        sharedUniforms: terrMat.userData,
        surfUvTransform,
      });
      valleyMesh = new THREE.Mesh(valleyGeo, valleyMat);
      valleyMesh.name = 'RiverValleyLOD3';
      valleyMesh.receiveShadow = true;
      valleyMesh.renderOrder = -2;
      scene.add(valleyMesh);
    }
  }

  // 2. Real GEM-15 Carpathian Horizon Extension
  const nHorV = meta.horizon.n_verts;
  const hPos = new Float32Array(nHorV * 3);
  const hCol = new Float32Array(nHorV * 3);
  const hSumCol = new Float32Array(nHorV * 3);
  const cSnow = new THREE.Color('#eef4fb');
  const cForest = new THREE.Color('#395047');
  const cSumMeadow = new THREE.Color('#4f7039');
  const cSumForest = new THREE.Color('#28402d');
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

    tmpC.copy(cSumMeadow).lerp(cSumForest, Math.min(1, forestF * 1.15));
    hSumCol[i * 3 + 0] = tmpC.r;
    hSumCol[i * 3 + 1] = tmpC.g;
    hSumCol[i * 3 + 2] = tmpC.b;
  }
  const horGeo = new THREE.BufferGeometry();
  horGeo.setAttribute('position', new THREE.BufferAttribute(hPos, 3));
  horGeo.setAttribute('color', new THREE.BufferAttribute(hCol, 3));
  horGeo.setAttribute('aSummerColor', new THREE.BufferAttribute(hSumCol, 3));
  horGeo.setIndex(new THREE.BufferAttribute(horIdx, 1));
  horGeo.computeVertexNormals();
  const horMat = createHorizonMaterial();
  const horMesh = new THREE.Mesh(horGeo, horMat);
  horMesh.receiveShadow = true;
  scene.add(horMesh);

  // 3. Spatially Chunked Carpathian Spruce Forest (base_trees + gap-filling extra_trees)
  const forestCtrl = buildChunkedForest({
    chunksMeta,
    treesU16,
    isMobile,
    enableExpSnowStrip: ENABLE_CENTER_EXPERIMENT_SLEIGHER,
  });
  scene.add(forestCtrl.group);

  // 4. Blue/Red Chairlift, S-Bar Seats & Blue П-Shaped Bugels (with Far West ghost lift)
  const metalMat = createOldPaintedMetalMaterial();
  const ghostMat = createGhostMaterial();
  const liftsCtrl = buildSkiLifts(liftsData, metalMat, sampleTerrainY, ghostMat, {
    sampleTerrainNormal,
    snowMixUniform: terrMat.userData.snowMixUniform,
    sunDirUniform: terrMat.userData.sunDirUniform,
    enableExpPoleShader: ENABLE_CENTER_EXPERIMENT_SLEIGHER,
  });
  scene.add(liftsCtrl.group);

  // 4b. Landmarks: Summit Huts, Grey 50m Radio Tower, 12-та станція Mid-Station, Wooden Bridge & Spring
  const landmarksCtrl = buildLandmarks(landmarksData, metalMat, sampleTerrainY, terrMat.userData.snowMixUniform, {
    enableExpHutBreak: ENABLE_CENTER_EXPERIMENT_SLEIGHER,
  });
  scene.add(landmarksCtrl.group);

  // 5. Lightweight Carved-Snow & Snowboard Trails + Screen-Space Snow Spray + Seated/Skiing Crowd
  const trailsCtrl = buildSkiTrails(isMobile, sampleTerrainY);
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
      : null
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
  const topBar = document.getElementById('top-bar');
  const modeSlider = document.getElementById('mode-slider');
  const modeThumb = document.getElementById('mode-thumb');
  const modeButtons = Array.from(document.querySelectorAll('#mode-slider .mode-btn'));
  const westModeBtn = document.querySelector('#mode-slider .mode-btn[data-mode="west"]');
  const westDropdown = document.getElementById('west-dropdown');
  const westMenuItems = Array.from(document.querySelectorAll('#west-dropdown [data-west]'));
  const dofToggleBtn = document.getElementById('dof-toggle-btn');
  const menuWrap = document.getElementById('menu-wrap');
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const menuFollowDogBtn = document.querySelector('#menu-dropdown [data-action="follow-dog"]');
  const menuSwitchSeasonBtn = document.querySelector('#menu-dropdown [data-action="switch-season"]');
  const menuLowGraphicsBtn = document.querySelector('#menu-dropdown [data-action="low-graphics"]');
  const menuFpsEl = document.getElementById('menu-fps');
  const seasonMenuLabelEl = document.getElementById('season-menu-label');
  const timeSliderWrap = document.getElementById('time-slider-wrap');
  const timeKnob = document.getElementById('time-knob');
  const timeLabelEl = document.getElementById('time-label');
  const followPill = document.getElementById('follow-pill');
  const followStatusEl = document.getElementById('follow-status');

  const pendingBakeLightDir = new THREE.Vector3();
  const sEffectTint = new THREE.Color();
  let pendingBakeRaf = 0;

  let currentSeason = 'winter';
  let targetSeason = 'winter';
  let seasonAnimActive = false;
  let seasonAnimElapsed = 0;
  const SEASON_ANIM_DURATION = 2.2;
  const SEASON_DAY_LOOPS = 9;
  let seasonProgress = 0.0;
  let savedSeasonTimeH = DEFAULT_TIME_H;
  let shrubsCtrl = null;
  let lowGraphics = false;

  function ensureShrubs() {
    if (shrubsCtrl) return shrubsCtrl;
    shrubsCtrl = buildBilberryShrubs({
      summerImg: summerTex.image,
      surfaceImg: surfaceTex.image,
      roadImg: roadTex.image,
      landmarksData,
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
    forestCtrl.treeMat.userData.treeSnowUniform.value = snowMix;
    forestCtrl.treeMat.userData.treeScaleUniform.value = 1.0 + 0.10 * p;
    horMat.userData.summerTUniform.value = p;

    const snowFade = THREE.MathUtils.smoothstep(p, 0.0, 0.55);
    atmoCtrl.setSnowOpacity(1.0 - snowFade);

    const showRoofSnow = snowMix > 0.35;
    landmarksCtrl.setSnowVisible(showRoofSnow);
    liftsCtrl.setSnowVisible(showRoofSnow);

    if (shrubsCtrl || p > 0.74) {
      const sh = ensureShrubs();
      const shrubT = THREE.MathUtils.smoothstep(p, 0.74, 1.0);
      sh.setGrowth(shrubT);
    }
  }

  function applyTimeOfDay(hours, { immediateBake = false, skipForestBake = false, todOverride = null } = {}) {
    currentTimeH = THREE.MathUtils.clamp(hours, TIME_MIN_H, TIME_MAX_H);
    const tod = todOverride || evaluateTimeOfDay(currentTimeH, seasonProgress);

    sun.color.copy(tod.sunColor);
    sun.intensity = tod.sunIntensity;
    sun.shadow.radius = tod.dynamicShadowRadius;
    sun.shadow.intensity = lowGraphics ? 0.0 : tod.dynamicShadowIntensity;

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
    liftsCtrl.setTimeColors(tod.fogColor, tod.trailTint, tod.sunIntensity);
    sprayCtrl.setTimeColors(tod.fogColor, sEffectTint);
    landmarksCtrl.setTimeColors(tod.fogColor, sEffectTint);
    landmarksCtrl.setNightGlow(tod.windowEmissive);
    skiersCtrl.setNightGlow(tod.windowEmissive);
    shadowCtrl.setStaticShadowStrength(lowGraphics ? 0.0 : tod.staticShadowStrength);

    const pct = (currentTimeH - TIME_MIN_H) / (TIME_MAX_H - TIME_MIN_H);
    if (timeKnob) timeKnob.style.left = `${pct * 100}%`;
    if (timeLabelEl) timeLabelEl.textContent = tod.formatted;
    if (timeSliderWrap) {
      timeSliderWrap.setAttribute('aria-valuenow', currentTimeH.toFixed(2));
      timeSliderWrap.setAttribute('aria-valuetext', tod.formatted);
    }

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

  let activeWest = 'high';
  let westMenuOpen = false;
  function setWestMenuOpen(open) {
    westMenuOpen = Boolean(open);
    if (westMenuOpen) setMenuOpen(false);
    if (westDropdown && westModeBtn && topBar && westMenuOpen) {
      const topRect = topBar.getBoundingClientRect();
      const btnRect = westModeBtn.getBoundingClientRect();
      const dropW = westDropdown.offsetWidth || 130;
      const rawLeft = btnRect.left - topRect.left + (btnRect.width - dropW) * 0.5;
      const maxLeft = Math.max(0, topRect.width - dropW);
      westDropdown.style.left = `${THREE.MathUtils.clamp(rawLeft, 0, maxLeft)}px`;
    }
    if (westDropdown) westDropdown.classList.toggle('is-open', westMenuOpen);
    if (westModeBtn) westModeBtn.setAttribute('aria-expanded', westMenuOpen ? 'true' : 'false');
  }

  let menuOpen = false;
  function setMenuOpen(open) {
    menuOpen = Boolean(open);
    if (menuOpen && westMenuOpen) setWestMenuOpen(false);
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
    for (const item of westMenuItems) {
      item.classList.toggle('is-active', activeMode === 'west' && item.dataset.west === activeWest);
    }
  }

  // ---- Floating camera (free-fly) mode ----
  let flyMode = false;
  let flyYaw = 0;
  let flyPitch = 0;
  const flyKeys = new Set();
  const flyEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  const flyFwd = new THREE.Vector3();
  const flyRight = new THREE.Vector3();
  const flyMove = new THREE.Vector3();
  const flyVel = new THREE.Vector3();
  const flyDelta = new THREE.Vector3();
  const FLY_ACCEL_TIME = 1.0; // seconds to reach full speed while holding
  const FLY_DECEL_TIME = 0.2; // seconds to stop after release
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
    controls.enabled = true;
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
    setMenuOpen(false);
    setWestMenuOpen(false);
    if (flyMode) {
      showFlyHint();
      return;
    }
    if (followedSkierId === null && !followingDog && inspectTarget === null && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(mountPivot);
    }
    setFollowedSkierId(null);
    followingDog = false;
    inspectTarget = null;
    customFocusPoint = null;
    transMode = 'none';
    setFollowPillVisible(false);
    if (document.activeElement && document.activeElement.blur) document.activeElement.blur();
    flyEuler.setFromQuaternion(camera.quaternion, 'YXZ');
    flyYaw = flyEuler.y;
    flyPitch = flyEuler.x;
    flyVel.set(0, 0, 0);
    flyMode = true;
    controls.enabled = false;
    document.body.classList.add('is-flying');
    renderer.domElement.style.cursor = 'grab';
    updateModeSliderUI('fly');
    showFlyHint();
  }

  function updateFlyCamera(dt) {
    flyPitch = THREE.MathUtils.clamp(flyPitch, -1.48, 1.48);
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
    iy = THREE.MathUtils.clamp(iy, -1, 1);

    flyMove.set(0, 0, 0).addScaledVector(flyFwd, iz).addScaledVector(flyRight, ix);
    flyMove.y += iy;
    const groundY = sampleTerrainY(camera.position.x, camera.position.z);
    // Speed scales smoothly with distance from the mountain (centre distance, or 3x height above the slope if closer)
    const dCentre = Math.hypot(camera.position.x - mountPivot.x, camera.position.y - 30, camera.position.z - mountPivot.z);
    const dEff = Math.min(dCentre, Math.max(0, camera.position.y - groundY) * 3 + 4);
    const flySpeed = THREE.MathUtils.clamp(2.5 + 0.2 * dEff, 2.5, 90);
    // Inertia: slow ramp-up while input is held, quick brake on release
    flyDelta.subVectors(flyMove, flyVel);
    const dLen = flyDelta.length();
    if (dLen > 1e-6) {
      const speeding = flyMove.length() > flyVel.length() + 1e-4;
      const rate = 1 / (speeding ? FLY_ACCEL_TIME : FLY_DECEL_TIME);
      flyVel.addScaledVector(flyDelta, Math.min(1, (rate * dt) / dLen));
    }
    camera.position.addScaledVector(flyVel, flySpeed * dt);
    camera.position.y = THREE.MathUtils.clamp(camera.position.y, groundY + 0.8, 420);
    controls.target.copy(camera.position).addScaledVector(flyFwd, 30);
  }

  window.addEventListener('keydown', (e) => {
    if (!flyMode || e.metaKey || e.altKey || e.ctrlKey) return;
    if (['KeyW', 'KeyA', 'KeyS', 'KeyD', 'Space', 'ShiftLeft', 'ShiftRight'].includes(e.code)) {
      e.preventDefault();
      flyKeys.add(e.code);
    }
  });
  window.addEventListener('keyup', (e) => flyKeys.delete(e.code));
  window.addEventListener('blur', () => flyKeys.clear());

  // Drag-to-look (mouse & touch) on the canvas
  let flyDragId = null;
  let flyLastX = 0;
  let flyLastY = 0;
  renderer.domElement.addEventListener('pointerdown', (e) => {
    if (!flyMode || flyDragId !== null) return;
    flyDragId = e.pointerId;
    flyLastX = e.clientX;
    flyLastY = e.clientY;
    try { renderer.domElement.setPointerCapture(e.pointerId); } catch (_) {}
    renderer.domElement.style.cursor = 'grabbing';
  });
  renderer.domElement.addEventListener('pointermove', (e) => {
    if (!flyMode || e.pointerId !== flyDragId) return;
    const k = isMobile ? 0.005 : 0.0035;
    flyYaw -= (e.clientX - flyLastX) * k;
    flyPitch -= (e.clientY - flyLastY) * k;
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
    syncMenuSelection();
    if (mode !== 'fly' && flyMode) exitFlyCleanup();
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
    const people = skiersCtrl.getActivePeople();
    if (people.length === 0) return -1;
    const activeCandidates = [];
    const fallbackCandidates = [];
    for (let i = 0; i < people.length; i++) {
      if (people[i].id === excludeId) continue;
      fallbackCandidates.push(people[i].id);
      if (people[i].state === 'SKIING' || people[i].state === 'RIDING') {
        activeCandidates.push(people[i].id);
      }
    }
    const pool = activeCandidates.length > 0 ? activeCandidates : fallbackCandidates;
    if (pool.length === 0) return people[0].id;
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function enterFollowMode(skierId) {
    const sk = skiersCtrl.getActivePeople()[skierId];
    if (!sk) return;

    if (!flyMode && followedSkierId === null && !followingDog && inspectTarget === null && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(mountPivot);
    }

    inspectTarget = null;
    followingDog = false;
    customFocusPoint = null;
    setFollowedSkierId(skierId);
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
      followStatusEl.textContent = formatFollowLabel(sk, skierId);
    }
    setFollowPillVisible(true);
    updateModeSliderUI('follow');
  }

  function enterFollowDogMode() {
    if (currentSeason === 'summer') return;
    if (!flyMode && followedSkierId === null && !followingDog && inspectTarget === null && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(mountPivot);
    }

    inspectTarget = null;
    setFollowedSkierId(null);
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
    if (!flyMode && followedSkierId === null && !followingDog && inspectTarget === null && transMode !== 'to_mount') {
      savedMountCamPos.copy(camera.position);
      savedMountTarget.copy(mountPivot);
    }
    setFollowedSkierId(null);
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
    const wasFly = flyMode;
    setFollowPillVisible(false);
    updateModeSliderUI('mount');
    if (!wasFly && followedSkierId === null && !followingDog && inspectTarget === null && transMode === 'none') return;
    setFollowedSkierId(null);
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

  function selectViewMode(mode, westVariant = 'high') {
    setMenuOpen(false);
    setWestMenuOpen(false);
    if (mode === 'mount') {
      returnToMountView();
    } else if (mode === 'top') {
      const sy = sampleTerrainY(-82, 56);
      enterInspectLandmark('top', 'Summit Huts & 50m Radio Tower', -82, sy + 1.2, 56, 14, 10, -14);
    } else if (mode === 'seat') {
      const bp = landmarksData.mid_station?.platform_pos || landmarksData.bridge?.p1 || [51, 13.1, 96.3];
      const by = sampleTerrainY(bp[0] + 1.5, bp[2] + 1.0);
      enterInspectLandmark('seat', 'Chairlift Spring, Bridge & 12-та станція', bp[0] + 1.0, by + 0.5, bp[2] + 1.0, 9, 7, -10);
    } else if (mode === 'center') {
      const cy = sampleTerrainY(30.5, 35.5);
      enterInspectLandmark('center', 'Center Бугель Base Huts', 30.5, cy + 0.5, 35.5, 11, 7.5, -11);
    } else if (mode === 'north') {
      const ny = sampleTerrainY(-24.5, -47.5);
      enterInspectLandmark('north', 'North Бугель Base Huts', -24.5, ny + 0.5, -47.5, 10, 7, -11);
    } else if (mode === 'west') {
      activeWest = westVariant === 'mid' || westVariant === 'low' ? westVariant : 'high';
      if (activeWest === 'mid') {
        const my = sampleTerrainY(-149.2, -80.4);
        enterInspectLandmark('west', 'Mid West Бугель', -149.2, my + 0.5, -80.4, 11, 8, -12);
      } else if (activeWest === 'low') {
        const ly = sampleTerrainY(-131.6, -128.3);
        enterInspectLandmark('west', 'Low West Бугель', -131.6, ly + 0.5, -128.3, 11, 8, -12);
      } else {
        const wy = sampleTerrainY(-122.0, -49.5);
        enterInspectLandmark('west', 'High West Бугель', -122.0, wy + 0.5, -49.5, 11, 8, -12);
      }
    } else if (mode === 'fly') {
      enterFlyMode();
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
      if (btn.dataset.mode === 'west') {
        setWestMenuOpen(!westMenuOpen);
        return;
      }
      selectViewMode(btn.dataset.mode);
    });
  }
  if (westDropdown) {
    westDropdown.addEventListener('pointerdown', (e) => e.stopPropagation());
    westDropdown.addEventListener('pointerup', (e) => e.stopPropagation());
  }
  for (const item of westMenuItems) {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      selectViewMode('west', item.dataset.west);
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
  function triggerSeasonSwitch() {
    if (seasonAnimActive) return;
    targetSeason = currentSeason === 'winter' ? 'summer' : 'winter';
    savedSeasonTimeH = currentTimeH;
    seasonAnimActive = true;
    seasonAnimElapsed = 0;

    if (targetSeason === 'summer') {
      ensureShrubs();
      currentSeason = 'summer';
      liftsCtrl.setSeason('summer');
      skiersCtrl.setSeason('summer');
      landmarksCtrl.setSeason('summer');
      dogCtrl.group.visible = false;
      trailsCtrl.mesh.visible = false;
      if (menuFollowDogBtn) menuFollowDogBtn.style.display = 'none';
      if (followingDog || followedSkierId !== null) {
        returnToMountView();
      }
    } else {
      if (followedSkierId !== null) {
        returnToMountView();
      }
    }

    if (seasonMenuLabelEl) {
      seasonMenuLabelEl.textContent = targetSeason === 'summer' ? 'Switch to Winter' : 'Switch to Summer';
    }
  }

  if (menuFollowDogBtn) {
    menuFollowDogBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      enterFollowDogMode();
    });
  }
  if (menuSwitchSeasonBtn) {
    menuSwitchSeasonBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      triggerSeasonSwitch();
    });
  }
  function setLowGraphics(enabled) {
    lowGraphics = Boolean(enabled);
    renderer.shadowMap.enabled = !lowGraphics;
    sun.castShadow = !lowGraphics;
    if (menuLowGraphicsBtn) {
      menuLowGraphicsBtn.classList.toggle('is-active', lowGraphics);
      menuLowGraphicsBtn.setAttribute('aria-checked', lowGraphics ? 'true' : 'false');
    }
    applyTimeOfDay(currentTimeH, { immediateBake: !lowGraphics, skipForestBake: lowGraphics });
  }
  if (menuLowGraphicsBtn) {
    menuLowGraphicsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      setLowGraphics(!lowGraphics);
    });
  }
  window.addEventListener('pointerdown', (e) => {
    if (menuOpen && menuWrap && !menuWrap.contains(e.target)) {
      setMenuOpen(false);
    }
    if (westMenuOpen && westDropdown && !westDropdown.contains(e.target) && !westModeBtn?.contains(e.target)) {
      setWestMenuOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && (menuOpen || westMenuOpen)) {
      setMenuOpen(false);
      setWestMenuOpen(false);
      return;
    }
    if (
      e.key === 'Escape' ||
      e.key === '1' ||
      (e.key === 'Enter' &&
        followedSkierId !== null &&
        !document.activeElement?.closest('#mode-slider, #menu-dropdown, #west-dropdown'))
    ) {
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
    } else if (e.key === '8') {
      selectViewMode('fly');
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
    if (currentSeason === 'winter' && !seasonAnimActive) {
      const dogHits = raycaster.intersectObjects(dogMeshes, false);
      if (dogHits.length > 0) {
        return { type: 'dog' };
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

    if (currentSeason === 'winter' && !seasonAnimActive) {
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

    const people = skiersCtrl.getActivePeople();
    for (let i = 0; i < people.length; i++) {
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

    const targets = [terrMesh, landmarksCtrl.group, liftsCtrl.group];
    if (valleyMesh) targets.push(valleyMesh);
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

  // EXPERIMENTAL CENTER SLEIGHER CONTEXT MENU — remove when finished
  const ctxMenuEl = document.getElementById('ctx-menu');
  const ctxSummonBtn = document.getElementById('ctx-summon-sleigher');
  let pendingSummonPt = null;
  const closeCtxMenu = () => {
    if (ctxMenuEl) ctxMenuEl.classList.remove('is-open');
    pendingSummonPt = null;
  };
  if (ENABLE_CENTER_EXPERIMENT_SLEIGHER && ctxMenuEl && ctxSummonBtn) {
    renderer.domElement.addEventListener('contextmenu', (e) => {
      if (currentSeason !== 'winter') return;
      const rect = renderer.domElement.getBoundingClientRect();
      const xPx = e.clientX - rect.left;
      const yPx = e.clientY - rect.top;
      pointerNdc.set((xPx / rect.width) * 2 - 1, -(yPx / rect.height) * 2 + 1);
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObject(terrMesh, false);
      if (hits.length === 0) {
        closeCtxMenu();
        return;
      }
      e.preventDefault();
      pendingSummonPt = hits[0].point.clone();
      const left = Math.min(e.clientX, window.innerWidth - 190);
      const top = Math.min(e.clientY, window.innerHeight - 60);
      ctxMenuEl.style.left = `${Math.max(8, left)}px`;
      ctxMenuEl.style.top = `${Math.max(8, top)}px`;
      ctxMenuEl.classList.add('is-open');
    });

    ctxSummonBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const pt = pendingSummonPt;
      closeCtxMenu();
      ctxSummonBtn.blur();
      if (!pt || currentSeason !== 'winter') return;
      const id = skiersCtrl.summonSleigherAt(pt.x, pt.z);
      if (id >= 0) enterFollowMode(id);
    });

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
    const target = flyMode ? null : pickTargetAtClientXY(e.clientX, e.clientY, 28);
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
    setFollowedSkierId(null);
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
    switchSeason: triggerSeasonSwitch,
    getSeason: () => currentSeason,
    getShrubCount: () => shrubsCtrl?.totalShrubs ?? 0,
    nSkiers: skiersCtrl.skiers.length,
    landmarks: landmarksData,
    enterFollowMode,
    enterFollowDogMode,
    getCullingStats: () => viewCuller.getStats(),
    getShadowStats: () => shadowCtrl.getStats(),
    getMacroDofState: () => macroDof.getState(),
    setDofEnabled,
    isDofEnabled: () => dofEnabled,
    setLowGraphics,
    isLowGraphics: () => lowGraphics,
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
      const sk = skiersCtrl.getActivePeople()[id];
      return sk ? { id: sk.id, isAero: sk.isAero, state: sk.state, yaw: sk.yaw, skiPitch: sk.skiPitch } : null;
    },
    findSkierByFilter: (pred) => skiersCtrl.getActivePeople().find(pred)?.id ?? -1,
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

  let lastT = performance.now();
  let fpsFrameCount = 0;
  let fpsLastTime = lastT;
  function animate(now) {
    requestAnimationFrame(animate);
    const dt = Math.min(0.05, (now - lastT) / 1000);
    lastT = now;

    fpsFrameCount++;
    const fpsElapsed = now - fpsLastTime;
    if (fpsElapsed >= 1000) {
      if (menuFpsEl) {
        menuFpsEl.textContent = `${Math.round((fpsFrameCount * 1000) / fpsElapsed)} fps`;
      }
      fpsFrameCount = 0;
      fpsLastTime = now;
    }

    viewCuller.updateFromCamera(camera);
    forestCtrl.updateVisibility(viewCuller);
    if (shrubsCtrl && shrubsCtrl.group.visible) {
      shrubsCtrl.updateVisibility(viewCuller);
    }

    if (seasonAnimActive) {
      seasonAnimElapsed += dt;
      const rawT = Math.min(1, seasonAnimElapsed / SEASON_ANIM_DURATION);
      const easeT = rawT * rawT * (3.0 - 2.0 * rawT);
      seasonProgress = targetSeason === 'summer' ? easeT : 1.0 - easeT;
      applySeasonVisuals(seasonProgress);

      const cycleFrac = (rawT * SEASON_DAY_LOOPS) % 1.0;
      const todLoop = evaluateDayLoop(cycleFrac, seasonProgress);
      applyTimeOfDay(todLoop.hours, { skipForestBake: true, todOverride: todLoop });

      if (rawT >= 1.0) {
        seasonAnimActive = false;
        seasonProgress = targetSeason === 'summer' ? 1.0 : 0.0;
        applySeasonVisuals(seasonProgress);
        if (targetSeason === 'winter') {
          currentSeason = 'winter';
          liftsCtrl.setSeason('winter');
          skiersCtrl.setSeason('winter');
          landmarksCtrl.setSeason('winter');
          dogCtrl.group.visible = true;
          trailsCtrl.mesh.visible = true;
          if (menuFollowDogBtn) menuFollowDogBtn.style.display = '';
        }
        applyTimeOfDay(savedSeasonTimeH, { immediateBake: true });
      }
    }

    ghostMat.userData.timeUniform.value = now * 0.001;
    liftsCtrl.advanceLifts(dt);
    skiersCtrl.updateSkiers(dt, now * 0.001, camera.position, viewCuller, followedSkierId);
    if (currentSeason === 'winter') {
      dogCtrl.update(dt, now * 0.001, skiersCtrl.skiers, camera.position);
      trailsCtrl.update(now * 0.001);
      sprayCtrl.update(now * 0.001, renderer.domElement.height);
    }
    landmarksCtrl.updateLandmarks(now * 0.001);
    liftsCtrl.updateCarrierVisuals(viewCuller);
    atmoCtrl.updateAtmosphere(dt);

    if (flyMode) {
      updateFlyCamera(dt);
    } else if (transMode !== 'none') {
      transElapsed += dt;
      const rawT = Math.min(1, transElapsed / transDuration);
      const ease = 1 - Math.pow(1 - rawT, 3);

      if (transMode === 'to_follow' && followedSkierId !== null) {
        const sk = skiersCtrl.getActivePeople()[followedSkierId];
        if (sk) {
          sSkierDelta.subVectors(sk.pos, prevSkierPos);
          transEndTgt.add(sSkierDelta);
          transEndCam.add(sSkierDelta);
          prevSkierPos.copy(sk.pos);
        }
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
      const sk = skiersCtrl.getActivePeople()[followedSkierId];
      if (!sk) {
        returnToMountView();
      } else {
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
          followStatusEl.textContent = formatFollowLabel(sk, followedSkierId);
        }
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

    if (!lowGraphics) {
      shadowCtrl.updateDynamicShadow(camera, controls.target);
    }

    if (followedSkierId !== null) {
      const sk = skiersCtrl.getActivePeople()[followedSkierId];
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
    } else if (flyMode) {
      sFollowGoal.copy(camera.position).addScaledVector(flyFwd, 20);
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
  // Hide the loading screen after the first rendered frame
  requestAnimationFrame(() => requestAnimationFrame(() => window.__loader?.finish()));
}

init().catch((err) => {
  console.error('Trostian 3D init failed:', err);
  window.__loader?.finish();
});
