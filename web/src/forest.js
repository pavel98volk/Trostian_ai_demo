import * as THREE from 'three';
import { createSpruceMaterial } from './materials.js';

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

      const hue = 0.33 + cRand * 0.11;
      const sat = 0.30 + sRand * 0.28;
      const light = 0.075 + (0.55 * seed + 0.45 * (1.0 - cRand)) * 0.125;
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
      isHigh: false,
      count: ch.count,
      baseCount: ch.baseCount,
      extraCount: ch.extraCount,
      bounds,
      cullBounds,
    });
  }

  let highChunks = 0;
  let lowChunks = chunks.length;

  function updateVisibility(viewCuller, { forceLow = false } = {}) {
    highChunks = 0;
    lowChunks = 0;
    for (let i = 0; i < chunks.length; i++) {
      const ch = chunks[i];
      const vis = viewCuller.isBoxInForestView(ch.cullBounds);
      ch.mesh.visible = vis;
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
        if (ch.isHigh) highChunks += 1;
        else lowChunks += 1;
        viewCuller.stats.treeChunksVisible += 1;
        viewCuller.stats.treesVisible += ch.count;
      } else {
        viewCuller.stats.treeChunksCulled += 1;
        viewCuller.stats.treesCulled += ch.count;
      }
    }
  }

  function getLodStats() {
    return { highChunks, lowChunks };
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
        const localIdx = globalIdx - ch.offset;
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
    chunks,
    forestBounds,
    treeObstacles,
    totalTrees: chunksMeta.totalTrees,
    baseTrees: chunksMeta.baseTrees,
    extraTrees: chunksMeta.extraTrees,
    updateVisibility,
    getLodStats,
    stripTreeSnow,
  };
}
