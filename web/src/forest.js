import * as THREE from 'three';
import { createSpruceMaterial } from './materials.js';
import {
  shouldSubstituteDeciduous,
  computeDeciduousTransformParams,
  createDeciduousAtlasTexture,
  createDeciduousNearGeometry,
  createDeciduousFarGeometry,
  createDeciduousMaterials,
} from './deciduousTrees.js';

function createLowSpruceGeometry() {
  // Single 5-sided open-bottom pyramid (5 tris/tree) matching 2-tier silhouette & y in [0..1]
  const cone = new THREE.ConeGeometry(1.06, 1.0, 5, 1, true);
  cone.translate(0, 0.5, 0);
  return cone;
}

function createHighSpruceGeometry() {
  // 2-tier 5-sided open-bottom spruce (10 tris/tree); base flush at y=0.0
  const lower = new THREE.ConeGeometry(1.0, 0.72, 5, 1, true);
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

const TREE_LOD_EXIT_HIGH_U = 130;
const TREE_LOD_ENTER_HIGH_U = 110;

const frac = (v) => v - Math.floor(v);

/**
 * Builds the spatially chunked Carpathian spruce forest (`base_trees` + `extra_trees`)
 * with shared material, 2-tier distance LOD (10 tris/tree near -> 5 tris/tree far),
 * and pre-expanded shadow-aware bounding boxes for widened-frustum culling.
 */
export function buildChunkedForest({ chunksMeta, treesData, sampleTerrainY, isMobile, enableExpSnowStrip = false }) {
  const group = new THREE.Group();
  group.name = 'ChunkedForest';

  const treeGeoLow = createLowSpruceGeometry();
  const treeGeoHigh = isMobile ? treeGeoLow : createHighSpruceGeometry();
  const treeMat = createSpruceMaterial(enableExpSnowStrip);
  const ranges = chunksMeta.ranges;
  const xMin = ranges[0][0];
  const xSpan = ranges[0][1] - xMin;
  const zMin = ranges[2][0];
  const zSpan = ranges[2][1] - zMin;
  const hMin = ranges[3][0];
  const hSpan = ranges[3][1] - hMin;
  const { xU16, zU16, hU8 } = treesData;

  const treeObstacles = new Float32Array(chunksMeta.totalTrees * 3);
  const dummy = new THREE.Object3D();
  const cTree = new THREE.Color();
  const forestBounds = new THREE.Box3();

  const chunks = [];
  for (const ch of chunksMeta.chunks) {
    const mesh = new THREE.InstancedMesh(treeGeoLow, treeMat, ch.count);
    mesh.name = ch.id;
    // Tree shadows come from the semi-baked static tree shadow map; skip per-tree shadow receiving for GPU speed
    mesh.castShadow = false;
    mesh.receiveShadow = false;
    // Visibility & LOD are driven cleanly per-chunk via updateVisibility(viewCuller)
    mesh.frustumCulled = false;

    for (let j = 0; j < ch.count; j++) {
      const globalIdx = ch.offset + j;
      const x = xMin + (xU16[globalIdx] / 65535.0) * xSpan;
      const z = zMin + (zU16[globalIdx] / 65535.0) * zSpan;
      const y = sampleTerrainY(x, z);
      const h = hMin + (hU8[globalIdx] / 255.0) * hSpan;
      const r = 0.25 * h;
      const seed = frac(Math.sin(x * 127.1 + z * 311.7) * 43758.5453);

      const hRand = frac(Math.sin(x * 12.9898 + z * 78.233 + seed * 37.719) * 43758.5453);
      const wRand = frac(Math.sin(x * 39.3467 + z * 11.135 + seed * 83.155) * 24634.6345);
      const cRand = frac(Math.sin(x * 73.156 + z * 52.235 + seed * 19.417) * 61293.1234);
      const sRand = frac(Math.sin(x * 27.482 + z * 91.714 + seed * 61.903) * 19283.7465);

      // Lower bases slightly deeper into steep terrain while adding +0.08u height so crowns stay unchanged
      const hVar = h * (0.70 + hRand * 0.62) + 0.08;
      const rVar = r * (0.72 + wRand * 0.58);
      const rX = rVar * (0.94 + sRand * 0.12);
      const rZ = rVar * (1.06 - sRand * 0.12);

      treeObstacles[globalIdx * 3 + 0] = x;
      treeObstacles[globalIdx * 3 + 1] = z;
      treeObstacles[globalIdx * 3 + 2] = rVar;

      dummy.position.set(x, y - 0.16, z);
      dummy.rotation.set(0, seed * Math.PI * 2, 0);
      dummy.scale.set(rX, hVar, rZ);
      dummy.updateMatrix();
      mesh.setMatrixAt(j, dummy.matrix);

      const et = Math.max(0, Math.min(1, (y - 6.0) / 50.0));
      const elevT = et * et * (3 - 2 * et);
      const hue = 0.33 + cRand * 0.11;
      const sat = 0.30 + sRand * 0.28;
      const light = (0.075 + (0.55 * seed + 0.45 * (1.0 - cRand)) * 0.125) * (0.62 + 0.56 * elevT);
      cTree.setHSL(hue, sat, light);
      mesh.setColorAt(j, cTree);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    group.add(mesh);

    const bounds = new THREE.Box3(
      new THREE.Vector3(ch.boundsMin[0], ch.boundsMin[1] - 0.10, ch.boundsMin[2]),
      new THREE.Vector3(ch.boundsMax[0], ch.boundsMax[1], ch.boundsMax[2])
    );
    forestBounds.union(bounds);

    // Off-screen tree shadows are already preserved in the static shadow map, so chunks only need visual margin
    const cullBounds = bounds.clone().expandByScalar(4.0);

    chunks.push({
      id: ch.id,
      offset: ch.offset,
      mesh,
      decidMesh: null,
      evergreenCount: ch.count,
      deciduousCount: 0,
      localRemap: null,
      isHigh: false,
      count: ch.count,
      baseCount: ch.baseCount,
      extraCount: ch.extraCount,
      bounds,
      cullBounds,
    });
  }

  let deciduousBuilt = false;
  let deciduousEnabled = false;
  let decidGeoHigh = null;
  let decidGeoLow = null;
  let decidMatHigh = null;
  let decidMatLow = null;
  let decidUniforms = null;
  let deciduousTotal = 0;
  let curSeasonProgress = 0.0;
  let curSnowMix = 1.0;

  function ensureDeciduousBuilt() {
    if (deciduousBuilt) return;
    deciduousBuilt = true;

    const atlasTex = createDeciduousAtlasTexture();
    decidGeoHigh = createDeciduousNearGeometry();
    decidGeoLow = createDeciduousFarGeometry();
    const mats = createDeciduousMaterials(atlasTex);
    decidMatHigh = mats.decidMatHigh;
    decidMatLow = mats.decidMatLow;
    decidUniforms = mats.uniforms;

    decidUniforms.uTreeSnow.value = curSnowMix;
    decidUniforms.uSummerT.value = curSeasonProgress;
    decidUniforms.uTreeScale.value = 1.0 + 0.10 * curSeasonProgress;

    const tmpMat = new Float32Array(16);
    const decidCol = new THREE.Color();
    const dDummy = new THREE.Object3D();
    deciduousTotal = 0;

    for (let ci = 0; ci < chunks.length; ci++) {
      const ch = chunks[ci];
      const matArr = ch.mesh.instanceMatrix.array;
      const colArr = ch.mesh.instanceColor ? ch.mesh.instanceColor.array : null;
      const n = ch.count;

      const isDecid = new Uint8Array(n);
      let dCount = 0;
      for (let j = 0; j < n; j++) {
        const mOff = j * 16;
        const x = matArr[mOff + 12];
        const y = matArr[mOff + 13] + 0.16;
        const z = matArr[mOff + 14];
        const seed = frac(Math.sin(x * 127.1 + z * 311.7) * 43758.5453);
        if (shouldSubstituteDeciduous(x, y, z, seed)) {
          isDecid[j] = 1;
          dCount += 1;
        }
      }

      const eCount = n - dCount;
      ch.evergreenCount = eCount;
      ch.deciduousCount = dCount;
      deciduousTotal += dCount;

      if (dCount === 0) continue;

      // Save deciduous original spruce transforms & colors, compact evergreens to [0..eCount-1],
      // and place saved originals at [eCount..n-1] so toggling back to Normal restores exact forest.
      const savedDecidMats = new Float32Array(dCount * 16);
      const savedDecidCols = colArr ? new Float32Array(dCount * 3) : null;
      const remap = enableExpSnowStrip ? new Uint16Array(n) : null;

      let wEver = 0;
      let wDecid = 0;
      for (let j = 0; j < n; j++) {
        const srcM = j * 16;
        const srcC = j * 3;
        if (isDecid[j]) {
          savedDecidMats.set(matArr.subarray(srcM, srcM + 16), wDecid * 16);
          if (colArr && savedDecidCols) {
            savedDecidCols.set(colArr.subarray(srcC, srcC + 3), wDecid * 3);
          }
          if (remap) remap[j] = eCount + wDecid;
          wDecid += 1;
        } else {
          if (wEver !== j) {
            const dstM = wEver * 16;
            matArr.copyWithin(dstM, srcM, srcM + 16);
            if (colArr) {
              const dstC = wEver * 3;
              colArr.copyWithin(dstC, srcC, srcC + 3);
            }
          }
          if (remap) remap[j] = wEver;
          wEver += 1;
        }
      }

      // Write saved original spruce entries into tail [eCount..n-1]
      matArr.set(savedDecidMats, eCount * 16);
      if (colArr && savedDecidCols) {
        colArr.set(savedDecidCols, eCount * 3);
      }
      ch.mesh.instanceMatrix.needsUpdate = true;
      if (ch.mesh.instanceColor) ch.mesh.instanceColor.needsUpdate = true;
      if (remap) ch.localRemap = remap;

      // Build chunk deciduous InstancedMesh
      const startGeo = ch.isHigh ? decidGeoHigh : decidGeoLow;
      const startMat = ch.isHigh ? decidMatHigh : decidMatLow;
      const decidMesh = new THREE.InstancedMesh(startGeo, startMat, dCount);
      decidMesh.name = `${ch.id}_decid`;
      decidMesh.castShadow = false;
      decidMesh.receiveShadow = false;
      decidMesh.frustumCulled = false;
      decidMesh.visible = false;

      for (let d = 0; d < dCount; d++) {
        const mOff = d * 16;
        for (let k = 0; k < 16; k++) tmpMat[k] = savedDecidMats[mOff + k];
        const x = tmpMat[12];
        const y = tmpMat[13] + 0.16;
        const z = tmpMat[14];
        const rX = Math.hypot(tmpMat[0], tmpMat[2]);
        const hVar = tmpMat[5];
        const rZ = Math.hypot(tmpMat[8], tmpMat[10]);
        const yaw = Math.atan2(-tmpMat[2], tmpMat[0]);
        const seed = frac(Math.sin(x * 127.1 + z * 311.7) * 43758.5453);

        const params = computeDeciduousTransformParams(y, rX, hVar, rZ, seed);
        dDummy.position.set(x, tmpMat[13] + params.yDelta, z);
        dDummy.rotation.set(0, yaw, 0);
        dDummy.scale.set(params.rX, params.h, params.rZ);
        dDummy.updateMatrix();
        decidMesh.setMatrixAt(d, dDummy.matrix);

        const cRand = frac(Math.sin(x * 53.71 + z * 97.13 + seed * 19.41) * 61293.1234);
        const sRand = frac(Math.sin(x * 27.48 + z * 63.29 + seed * 41.73) * 19283.7465);
        const lRand = frac(Math.sin(x * 17.83 + z * 131.57 + seed * 73.19) * 43758.5453);
        const hue = 0.21 + cRand * 0.10;
        const sat = 0.36 + sRand * 0.18;
        const light = 0.16 + lRand * 0.12;
        decidCol.setHSL(hue, sat, light);
        decidMesh.setColorAt(d, decidCol);
      }

      decidMesh.instanceMatrix.needsUpdate = true;
      if (decidMesh.instanceColor) decidMesh.instanceColor.needsUpdate = true;
      ch.decidMesh = decidMesh;
      group.add(decidMesh);
    }
  }

  function setDeciduousEnabled(enabled) {
    const next = Boolean(enabled);
    if (next && !deciduousBuilt) {
      ensureDeciduousBuilt();
    }
    deciduousEnabled = next;
    if (!deciduousBuilt) return;

    for (let i = 0; i < chunks.length; i++) {
      const ch = chunks[i];
      if (deciduousEnabled) {
        ch.mesh.count = ch.evergreenCount;
        ch.mesh.visible = ch.mesh.visible && ch.mesh.count > 0;
        if (ch.decidMesh) {
          const targetGeo = ch.isHigh ? decidGeoHigh : decidGeoLow;
          const targetMat = ch.isHigh ? decidMatHigh : decidMatLow;
          if (ch.decidMesh.geometry !== targetGeo) ch.decidMesh.geometry = targetGeo;
          if (ch.decidMesh.material !== targetMat) ch.decidMesh.material = targetMat;
          ch.decidMesh.visible = true;
        }
      } else {
        ch.mesh.count = ch.count;
        if (ch.decidMesh) ch.decidMesh.visible = false;
      }
    }
  }

  function setSeasonState(progress, snowMix) {
    curSeasonProgress = progress;
    curSnowMix = snowMix;
    const scale = 1.0 + 0.10 * progress;
    treeMat.userData.treeSnowUniform.value = snowMix;
    treeMat.userData.treeScaleUniform.value = scale;
    if (decidUniforms) {
      decidUniforms.uTreeSnow.value = snowMix;
      decidUniforms.uSummerT.value = progress;
      decidUniforms.uTreeScale.value = scale;
    }
  }

  let highChunks = 0;
  let lowChunks = chunks.length;

  function updateVisibility(viewCuller, { forceLow = false } = {}) {
    highChunks = 0;
    lowChunks = 0;
    for (let i = 0; i < chunks.length; i++) {
      const ch = chunks[i];
      const vis = viewCuller.isBoxInForestView(ch.cullBounds);
      ch.mesh.visible = vis && ch.mesh.count > 0;
      if (vis) {
        if (!isMobile) {
          if (forceLow) {
            if (ch.isHigh) {
              ch.mesh.geometry = treeGeoLow;
              ch.isHigh = false;
            }
          } else {
            const dist = ch.bounds.distanceToPoint(viewCuller.camPos);
            if (ch.isHigh && dist > TREE_LOD_EXIT_HIGH_U) {
              ch.mesh.geometry = treeGeoLow;
              ch.isHigh = false;
            } else if (!ch.isHigh && dist < TREE_LOD_ENTER_HIGH_U) {
              ch.mesh.geometry = treeGeoHigh;
              ch.isHigh = true;
            }
          }
        }
        if (ch.decidMesh) {
          if (deciduousEnabled) {
            ch.decidMesh.visible = true;
            const targetGeo = ch.isHigh ? decidGeoHigh : decidGeoLow;
            const targetMat = ch.isHigh ? decidMatHigh : decidMatLow;
            if (ch.decidMesh.geometry !== targetGeo) ch.decidMesh.geometry = targetGeo;
            if (ch.decidMesh.material !== targetMat) ch.decidMesh.material = targetMat;
          } else {
            ch.decidMesh.visible = false;
          }
        }
        if (ch.isHigh) highChunks += 1;
        else lowChunks += 1;
        viewCuller.stats.treeChunksVisible += 1;
        viewCuller.stats.treesVisible += ch.count;
      } else {
        if (ch.decidMesh) ch.decidMesh.visible = false;
        viewCuller.stats.treeChunksCulled += 1;
        viewCuller.stats.treesCulled += ch.count;
      }
    }
  }

  function getLodStats() {
    return {
      highChunks,
      lowChunks,
      deciduousEnabled,
      deciduousTrees: deciduousEnabled ? deciduousTotal : 0,
    };
  }

  // Experimental sleigher helper: knock snow off a single tree instance (no-op when disabled)
  const tmpTreeCol = new THREE.Color();
  function stripTreeSnow(globalIdx) {
    if (!enableExpSnowStrip || globalIdx < 0 || globalIdx >= chunksMeta.totalTrees) return;
    let lo = 0;
    let hi = chunks.length - 1;
    while (lo <= hi) {
      const mid = (lo + hi) >> 1;
      const ch = chunks[mid];
      if (globalIdx < ch.offset) hi = mid - 1;
      else if (globalIdx >= ch.offset + ch.count) lo = mid + 1;
      else {
        let localIdx = globalIdx - ch.offset;
        if (ch.localRemap) {
          localIdx = ch.localRemap[localIdx];
        }
        if (deciduousEnabled && localIdx >= ch.evergreenCount) return;
        ch.mesh.getColorAt(localIdx, tmpTreeCol);
        if (tmpTreeCol.b < 0.45) {
          tmpTreeCol.b += 0.50;
          ch.mesh.setColorAt(localIdx, tmpTreeCol);
          if (ch.mesh.instanceColor) ch.mesh.instanceColor.needsUpdate = true;
        }
        return;
      }
    }
  }

  return {
    group,
    treeMat,
    treeGeoLow,
    treeGeoHigh,
    get decidGeoLow() {
      return decidGeoLow;
    },
    chunks,
    forestBounds,
    treeObstacles,
    totalTrees: chunksMeta.totalTrees,
    baseTrees: chunksMeta.baseTrees,
    extraTrees: chunksMeta.extraTrees,
    updateVisibility,
    getLodStats,
    setDeciduousEnabled,
    isDeciduousEnabled: () => deciduousEnabled,
    setSeasonState,
    stripTreeSnow,
  };
}
