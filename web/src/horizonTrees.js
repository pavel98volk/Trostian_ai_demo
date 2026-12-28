import * as THREE from 'three';
import { HORIZON_ATMO_UNIFORMS_GLSL, HORIZON_ATMO_COMMON_GLSL } from './horizonAtmosphere.js';

const TILE_GRID_N = 7;
const HALF_SPAN_U = 1260.0;
const TILE_SIZE_U = (HALF_SPAN_U * 2.0) / TILE_GRID_N; // 360.0u per tile
const INSTANCE_PRIME_STRIDE = 617; // Coprime to all ring slot counts (prime factors {2,3,5})

const RING_CONFIGS_DESKTOP = [
  null,
  { cols: 108, subDiv: 2, heightScale: 1.0, widthScale: 0.72 },
  { cols: 54, subDiv: 1, heightScale: 1.55, widthScale: 2.45 },
  { cols: 40, subDiv: 1, heightScale: 2.10, widthScale: 3.45 },
];

const RING_CONFIGS_MOBILE = [
  null,
  { cols: 80, subDiv: 2, heightScale: 1.08, widthScale: 0.90 },
  { cols: 40, subDiv: 1, heightScale: 1.65, widthScale: 2.90 },
  { cols: 30, subDiv: 1, heightScale: 2.25, widthScale: 4.10 },
];

const HORIZON_TREES_VERT = /* glsl */ `
#include <fog_pars_vertex>

attribute vec4 aTreePosH;
attribute vec4 aTreeDimsSlope;
attribute vec4 aTreeColorSnow;

uniform float uSummerT;
uniform vec3 uSunDir;
uniform vec3 uSunLight;
uniform vec3 uHemiLight;

varying vec3 vTreeColor;
varying vec3 vSnowLit;
varying vec2 vTreeUv;
varying vec4 vTreeFx;
varying vec3 vTreeWorldPos;

void main() {
  vec3 camRight = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 upAxis = normalize(mix(vec3(0.0, 1.0, 0.0), camUp, 0.16));

  vec3 worldPos = aTreePosH.xyz
    + camRight * (position.x * aTreeDimsSlope.x)
    + upAxis * (position.y * aTreePosH.w);
  vTreeWorldPos = worldPos;

  vec4 mvPosition = viewMatrix * vec4(worldPos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>

  float slopeNy = sqrt(max(0.0, 1.0 - aTreeDimsSlope.y * aTreeDimsSlope.y - aTreeDimsSlope.z * aTreeDimsSlope.z));
  float sunFacing = max(dot(vec3(aTreeDimsSlope.y, slopeNy, aTreeDimsSlope.z), uSunDir), 0.0);
  vec3 lightCol = (uHemiLight * 0.72 + uSunLight * (0.20 + 0.32 * sunFacing)) * 0.3183099;

  vTreeColor = aTreeColorSnow.rgb * lightCol;
  vSnowLit = vec3(0.88, 0.94, 0.99) * lightCol;

  float sunSide = clamp(dot(camRight, uSunDir), -1.0, 1.0);
  vTreeUv = position.xy;
  vTreeFx = vec4(sunSide * 0.20, 1.0 - uSummerT, aTreeDimsSlope.w, aTreeColorSnow.a);
}
`;

const HORIZON_TREES_FRAG = /* glsl */ `
#include <common>
#include <fog_pars_fragment>
#include <dithering_pars_fragment>
${HORIZON_ATMO_UNIFORMS_GLSL}
${HORIZON_ATMO_COMMON_GLSL}

varying vec3 vTreeColor;
varying vec3 vSnowLit;
varying vec2 vTreeUv;
varying vec4 vTreeFx;
varying vec3 vTreeWorldPos;

float fragHash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

void main() {
  float ao = mix(0.84, 1.0, smoothstep(0.0, 0.14, vTreeUv.y));
  float sideShade = 1.0 + vTreeUv.x * 2.0 * vTreeFx.x;
  vec3 col = vTreeColor * ao * sideShade;

  if (vTreeFx.y > 0.001) {
    vec2 sqCell = floor(vec2(vTreeUv.x * 8.5, vTreeUv.y * 12.5) + vec2(vTreeFx.z, vTreeFx.z * 0.63));
    float h = fragHash21(sqCell);
    float crown = smoothstep(0.08, 0.88, vTreeUv.y);
    float baseThresh = vTreeUv.y > 0.88 ? 0.955 : mix(0.994, 0.97, crown);
    float summitThresh = vTreeUv.y > 0.88 ? 0.16 : mix(0.58, 0.28, crown);
    float thresh = mix(baseThresh, summitThresh, vTreeFx.w);
    float isSnow = step(thresh, h);
    float sqAlpha = mix(0.68, 1.0, fract(h * 271.3));
    float avgSnow = clamp((1.0 - thresh) * 0.84, 0.0, 1.0);
    #ifdef USE_FOG
      float speckleFade = smoothstep(950.0, 380.0, vFogDepth);
    #else
      float speckleFade = 1.0;
    #endif
    float snowMask = mix(avgSnow, isSnow * sqAlpha, speckleFade) * vTreeFx.y;
    vec3 snowCol = vSnowLit * mix(0.90, 1.06, fract(h * 7.3));
    col = mix(col, snowCol, snowMask);
  }

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #ifdef USE_FOG
    float treeBorderDist = computeHorizonBorderDist(vTreeWorldPos.xz, uAtmoCoreHalf);
    float treeHazeScale = mix(uAtmoTreeHazeScale, 1.06, smoothstep(140.0, 460.0, treeBorderDist));
    gl_FragColor.rgb = applyHorizonAtmosphere(
      gl_FragColor.rgb,
      vTreeWorldPos,
      cameraPosition,
      vFogDepth,
      fogColor,
      fogDensity,
      treeBorderDist,
      treeHazeScale
    );
  #endif
  #include <dithering_fragment>
}
`;

const frac = (v) => v - Math.floor(v);
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const mix = (a, b, t) => a + (b - a) * t;
const smoothstep = (e0, e1, x) => {
  const t = clamp((x - e0) / (e1 - e0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
};

function hash21(px, py) {
  let x = frac(px * 0.1031);
  let y = frac(py * 0.1031);
  let z = frac(px * 0.1031);
  const d = x * (y + 33.33) + y * (z + 33.33) + z * (x + 33.33);
  x += d;
  y += d;
  z += d;
  return frac((x + y) * z);
}

const sHashOut = [0, 0];
function hash22(px, py, out = sHashOut) {
  let x = frac(px * 0.1031);
  let y = frac(py * 0.1030);
  let z = frac(px * 0.0973);
  const d = x * (y + 33.33) + y * (z + 33.33) + z * (x + 33.33);
  x += d;
  y += d;
  z += d;
  out[0] = frac((x + y) * z);
  out[1] = frac((x + z) * y);
  return out;
}

function valueNoise2(px, py) {
  const ix = Math.floor(px);
  const iy = Math.floor(py);
  const fx = px - ix;
  const fy = py - iy;
  const ux = fx * fx * (3.0 - 2.0 * fx);
  const uy = fy * fy * (3.0 - 2.0 * fy);
  const a = hash21(ix, iy);
  const b = hash21(ix + 1.0, iy);
  const c = hash21(ix, iy + 1.0);
  const d = hash21(ix + 1.0, iy + 1.0);
  return mix(mix(a, b, ux), mix(c, d, ux), uy);
}

function hslToRgb255(h, s, l, out, off) {
  const scale = s * (1.0 - Math.abs(2.0 * l - 1.0));
  const m0 = (h * 6.0) % 6.0;
  const m1 = (h * 6.0 + 4.0) % 6.0;
  const m2 = (h * 6.0 + 2.0) % 6.0;
  const r0 = clamp(Math.abs(m0 - 3.0) - 1.0, 0.0, 1.0);
  const r1 = clamp(Math.abs(m1 - 3.0) - 1.0, 0.0, 1.0);
  const r2 = clamp(Math.abs(m2 - 3.0) - 1.0, 0.0, 1.0);
  out[off + 0] = Math.round(clamp(l + scale * (r0 - 0.5), 0.0, 1.0) * 255);
  out[off + 1] = Math.round(clamp(l + scale * (r1 - 0.5), 0.0, 1.0) * 255);
  out[off + 2] = Math.round(clamp(l + scale * (r2 - 0.5), 0.0, 1.0) * 255);
}

function computeTileBounds(horizonData, minX, maxX, minZ, maxZ, gridStep, heightScale, widthScale) {
  const { nVerts, positions } = horizonData;
  const padXZ = gridStep + 3.0 * widthScale;
  const qMinX = minX - padXZ;
  const qMaxX = maxX + padXZ;
  const qMinZ = minZ - padXZ;
  const qMaxZ = maxZ + padXZ;

  let minY = Infinity;
  let maxY = -Infinity;
  for (let i = 0; i < nVerts; i++) {
    const vx = positions[i * 3 + 0];
    const vz = positions[i * 3 + 2];
    if (vx >= qMinX && vx <= qMaxX && vz >= qMinZ && vz <= qMaxZ) {
      const vy = positions[i * 3 + 1];
      if (vy < minY) minY = vy;
      if (vy > maxY) maxY = vy;
    }
  }
  if (!Number.isFinite(minY)) {
    minY = horizonData.yMin;
    maxY = horizonData.yMax;
  }

  const pad = 3.0 * widthScale;
  return new THREE.Box3(
    new THREE.Vector3(minX - pad, minY - 1.2 * heightScale, minZ - pad),
    new THREE.Vector3(maxX + pad, maxY + 6.0 * heightScale, maxZ + pad)
  );
}

/**
 * Builds CPU pre-compacted super-low-LoD single-triangle horizon trees across the
 * outer horizon terrain (`horizon_lo.trb`) with zero extra download bytes, zero
 * runtime noise/texelFetch vertex work, and zero dead vertex-culled triangles.
 */
export function buildHorizonTrees({
  horizonData,
  widthU,
  heightU,
  isMobile = false,
  sunDir,
  summerTUniform,
  horizonAtmo = null,
}) {
  const group = new THREE.Group();
  group.name = 'HorizonTrees';

  const { nGrid, yU16, forest, x0, x1, z0, z1, yMin, yMax } = horizonData;
  const ySpan = yMax - yMin;
  const xSpan = x1 - x0;
  const zSpan = z1 - z0;
  const minXBound = Math.min(x0, x1);
  const maxXBound = Math.max(x0, x1);
  const minZBound = Math.min(z0, z1);
  const maxZBound = Math.max(z0, z1);
  const gridMax = nGrid - 1;
  const gridStep = Math.abs(xSpan) / Math.max(1, gridMax);
  const invGridStep = 1.0 / Math.max(gridStep, 1.0);
  const innerHalfX = widthU * 0.5;
  const innerHalfZ = heightU * 0.5;

  // One shared 36-byte triangle geometry attribute across all tiles
  const sharedTriPos = new THREE.Float32BufferAttribute(
    new Float32Array([-0.5, 0.0, 0.0, 0.5, 0.0, 0.0, 0.0, 1.0, 0.0]),
    3
  );

  const material = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uSummerT: { value: 0.0 },
        uSunDir: {
          value: sunDir ? sunDir.clone().normalize() : new THREE.Vector3(0.4, 0.8, 0.4).normalize(),
        },
        uSunLight: { value: new THREE.Color('#fff3e0').multiplyScalar(2.85) },
        uHemiLight: { value: new THREE.Color('#c8d9ec').multiplyScalar(1.28) },
      },
    ]),
    vertexShader: HORIZON_TREES_VERT,
    fragmentShader: HORIZON_TREES_FRAG,
    fog: true,
    dithering: true,
    side: THREE.FrontSide,
    transparent: false,
    depthTest: true,
    depthWrite: true,
  });

  // Preserve shared uniform references from horMat / horizonAtmo (UniformsUtils.merge clones uniform wrappers)
  if (summerTUniform) {
    material.uniforms.uSummerT = summerTUniform;
  }
  if (horizonAtmo) {
    Object.assign(material.uniforms, horizonAtmo.uniforms);
  }

  const uSunDir = material.uniforms.uSunDir.value;
  const uSunLight = material.uniforms.uSunLight.value;
  const uHemiLight = material.uniforms.uHemiLight.value;
  const sHemiMix = new THREE.Color();

  const ringConfigs = isMobile ? RING_CONFIGS_MOBILE : RING_CONFIGS_DESKTOP;
  const tiles = [];
  let totalCandidates = 0;

  // Pre-allocated scratch arrays for one tile's survivors (re-sliced into exact-sized typed arrays)
  const rnd1 = [0, 0];
  const rnd2 = [0, 0];
  const rnd3 = [0, 0];
  let maxSlots = 0;
  for (let r = 1; r < ringConfigs.length; r++) {
    const s = ringConfigs[r].cols * ringConfigs[r].cols;
    if (s > maxSlots) maxSlots = s;
  }
  const scratchPosH = new Float32Array(maxSlots * 4);
  const scratchDims = new Float32Array(maxSlots * 4);
  const scratchCol = new Uint8Array(maxSlots * 4);

  for (let gz = 0; gz < TILE_GRID_N; gz++) {
    const minZ = -HALF_SPAN_U + gz * TILE_SIZE_U;
    const maxZ = minZ + TILE_SIZE_U;
    for (let gx = 0; gx < TILE_GRID_N; gx++) {
      const minX = -HALF_SPAN_U + gx * TILE_SIZE_U;
      const maxX = minX + TILE_SIZE_U;

      if (
        Math.max(Math.abs(minX), Math.abs(maxX)) <= innerHalfX &&
        Math.max(Math.abs(minZ), Math.abs(maxZ)) <= innerHalfZ
      ) {
        continue;
      }

      const ring = Math.max(1, Math.max(Math.abs(gx - 3), Math.abs(gz - 3)));
      const cfg = ringConfigs[ring];
      const subDiv = cfg.subDiv;
      const subSize = TILE_SIZE_U / subDiv;
      const cellSize = subSize / cfg.cols;
      const totalSlots = cfg.cols * cfg.cols;
      const baseTuck = Math.max(0.25 * cfg.heightScale, 0.20 * cfg.widthScale);

      for (let sz = 0; sz < subDiv; sz++) {
        const subMinZ = minZ + sz * subSize;
        const subMaxZ = subMinZ + subSize;
        for (let sx = 0; sx < subDiv; sx++) {
          const subMinX = minX + sx * subSize;
          const subMaxX = subMinX + subSize;

          if (
            Math.max(Math.abs(subMinX), Math.abs(subMaxX)) <= innerHalfX &&
            Math.max(Math.abs(subMinZ), Math.abs(subMaxZ)) <= innerHalfZ
          ) {
            continue;
          }

          let survivorCount = 0;
          for (let inst = 0; inst < totalSlots; inst++) {
            const slot = (inst * INSTANCE_PRIME_STRIDE) % totalSlots;
            const ix = slot % cfg.cols;
            const iz = (slot - ix) / cfg.cols;

            const baseX = subMinX + (ix + 0.5) * cellSize;
            const baseZ = subMinZ + (iz + 0.5) * cellSize;
            hash22(baseX * 0.731, baseZ * 0.731, rnd1);
            hash22(baseX * 0.37 + 13.7, baseZ * 0.37 + 29.3, rnd2);
            hash22(baseX * 1.19 + 53.1, baseZ * 1.19 + 17.9, rnd3);

            const wx = baseX + (rnd1[0] - 0.5) * (cellSize * 0.88);
            const wz = baseZ + (rnd1[1] - 0.5) * (cellSize * 0.88);

            const edgeDist = Math.max(Math.abs(wx) - innerHalfX, Math.abs(wz) - innerHalfZ);
            const borderOverlap = -0.10 - rnd1[1] * 0.45;
            if (edgeDist < borderOverlap) continue;
            if (wx <= minXBound || wx >= maxXBound || wz <= minZBound || wz >= maxZBound) continue;

            const fx = clamp(((wx - x0) / xSpan) * gridMax, 0.0, gridMax - 0.0001);
            const fz = clamp(((wz - z0) / zSpan) * gridMax, 0.0, gridMax - 0.0001);
            const c0 = Math.floor(fx);
            const r0 = Math.floor(fz);
            const fc = fx - c0;
            const fr = fz - r0;

            const i00 = r0 * nGrid + c0;
            const i10 = (r0 + 1) * nGrid + c0;
            const i11 = i10 + 1;
            const i01 = i00 + 1;

            const y00 = yMin + (yU16[i00] / 65535.0) * ySpan;
            const y10 = yMin + (yU16[i10] / 65535.0) * ySpan;
            const y11 = yMin + (yU16[i11] / 65535.0) * ySpan;
            const y01 = yMin + (yU16[i01] / 65535.0) * ySpan;

            let groundY;
            let realForest;
            if (fc <= fr) {
              groundY = y00 + fr * (y10 - y00) + fc * (y11 - y10);
              realForest = forest[i00] + fr * (forest[i10] - forest[i00]) + fc * (forest[i11] - forest[i10]);
            } else {
              groundY = y00 + fc * (y01 - y00) + fr * (y11 - y01);
              realForest = forest[i00] + fc * (forest[i01] - forest[i00]) + fr * (forest[i11] - forest[i01]);
            }
            groundY += 0.30 * smoothstep(0.4, -0.1, edgeDist);

            const dx = ((y01 - y00) + (y11 - y10)) * 0.5 * invGridStep;
            const dz = ((y10 - y00) + (y11 - y01)) * 0.5 * invGridStep;
            const slopeSq = dx * dx + dz * dz;

            // Clustered ~70% mountain cover blended with real horizon forest + winding routes/clearings
            const nMacro =
              valueNoise2(wx * 0.011 + 3.1, wz * 0.011 + 7.4) * 0.65 +
              valueNoise2(wx * 0.029 + 19.7, wz * 0.029 + 4.2) * 0.35;
            const nSpot = valueNoise2(wx * 0.055 + 41.2, wz * 0.055 + 83.5);

            let coverField = mix(nMacro, clamp(realForest * 0.72 + nMacro * 0.52, 0.0, 1.0), 0.58);
            coverField -= smoothstep(0.76, 0.90, nSpot) * 0.28;

            const warpX = (nMacro - 0.5) * 18.0;
            const warpZ = (nSpot - 0.5) * 18.0;
            const routeA = Math.abs(valueNoise2((wx + warpX) * 0.014 + 123.4, (wz + warpZ) * 0.014 + 56.7) - 0.50);
            const routeB = Math.abs(
              valueNoise2((wx - warpX * 0.65) * 0.021 + 71.9, (wz - warpZ * 0.65) * 0.021 + 194.3) - 0.50
            );
            const routeClear = Math.max(
              1.0 - smoothstep(0.012, 0.032, routeA),
              (1.0 - smoothstep(0.008, 0.021, routeB)) * 0.78
            );

            const cliffFade = 1.0 - smoothstep(0.45, 1.25, slopeSq);
            const density = coverField * (1.0 - routeClear * 0.92) * cliffFade;
            const keepProb = smoothstep(0.22, 0.36, density);
            if (rnd2[0] > keepProb) continue;

            const edgeScale = mix(0.65, 1.0, smoothstep(0.22, 0.50, density));
            const baseH = (1.75 + rnd2[1] * 1.25) * edgeScale;
            const treeH = baseH * cfg.heightScale;
            const treeW = baseH * (0.68 + rnd1[0] * 0.24) * cfg.widthScale;

            const invNormLen = 1.0 / Math.sqrt(slopeSq + 1.0);
            const treeSeed = Math.floor(rnd1[0] * 64.0) * 1.37 + Math.floor(rnd2[1] * 64.0) * 0.73;

            const hue = 0.33 + rnd3[0] * 0.11;
            const sat = 0.30 + rnd3[1] * 0.28;
            const elevLight = mix(0.62, 1.18, smoothstep(6.0, 56.0, groundY));
            const light = (0.075 + (0.55 * rnd1[1] + 0.45 * (1.0 - rnd3[0])) * 0.125) * elevLight;
            const elevT = smoothstep(4.0, 58.0, groundY);
            const snowElev = elevT * elevT;

            const off = survivorCount * 4;
            scratchPosH[off + 0] = wx;
            scratchPosH[off + 1] = groundY - baseTuck;
            scratchPosH[off + 2] = wz;
            scratchPosH[off + 3] = treeH;

            scratchDims[off + 0] = treeW;
            scratchDims[off + 1] = -dx * invNormLen;
            scratchDims[off + 2] = -dz * invNormLen;
            scratchDims[off + 3] = treeSeed;

            hslToRgb255(hue, sat, light, scratchCol, off);
            scratchCol[off + 3] = Math.round(clamp(snowElev, 0.0, 1.0) * 255);
            survivorCount++;
          }

          if (survivorCount === 0) continue;
          totalCandidates += survivorCount;

          const geo = new THREE.InstancedBufferGeometry();
          geo.setAttribute('position', sharedTriPos);
          geo.setAttribute(
            'aTreePosH',
            new THREE.InstancedBufferAttribute(scratchPosH.slice(0, survivorCount * 4), 4)
          );
          geo.setAttribute(
            'aTreeDimsSlope',
            new THREE.InstancedBufferAttribute(scratchDims.slice(0, survivorCount * 4), 4)
          );
          geo.setAttribute(
            'aTreeColorSnow',
            new THREE.InstancedBufferAttribute(scratchCol.slice(0, survivorCount * 4), 4, true)
          );
          geo.instanceCount = survivorCount;

          const bounds = computeTileBounds(
            horizonData,
            subMinX,
            subMaxX,
            subMinZ,
            subMaxZ,
            gridStep,
            cfg.heightScale,
            cfg.widthScale
          );
          geo.boundingBox = bounds;

          const mesh = new THREE.Mesh(geo, material);
          mesh.name =
            subDiv > 1
              ? `horizon_trees_${gx}_${gz}_${sx}_${sz}_r${ring}`
              : `horizon_trees_${gx}_${gz}_r${ring}`;
          mesh.matrixAutoUpdate = false;
          mesh.updateMatrix();
          mesh.frustumCulled = false;
          mesh.castShadow = false;
          mesh.receiveShadow = false;
          mesh.renderOrder = 2;
          group.add(mesh);

          tiles.push({
            id: mesh.name,
            ring,
            mesh,
            geo,
            fullCount: survivorCount,
            bounds,
          });
        }
      }
    }
  }

  let visibleTiles = tiles.length;
  let culledTiles = 0;
  let visibleCandidates = totalCandidates;
  let lowGraphicsActive = false;

  function updateVisibility(viewCuller, { lowGraphics = false, mapMode = false } = {}) {
    visibleTiles = 0;
    culledTiles = 0;
    visibleCandidates = 0;
    const skipFarRing = lowGraphics && !mapMode;

    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      if (skipFarRing && t.ring === 3) {
        t.mesh.visible = false;
        culledTiles += 1;
        continue;
      }
      const vis = viewCuller.isBoxInVisualView(t.bounds);
      t.mesh.visible = vis;
      if (vis) {
        visibleTiles += 1;
        visibleCandidates += t.geo.instanceCount;
      } else {
        culledTiles += 1;
      }
    }
  }

  function setLowGraphics(enabled) {
    const next = Boolean(enabled);
    if (next === lowGraphicsActive) return;
    lowGraphicsActive = next;
    for (let i = 0; i < tiles.length; i++) {
      const t = tiles[i];
      t.geo.instanceCount = next ? Math.floor(t.fullCount * 0.55) : t.fullCount;
    }
  }

  function setTimeColors(tod) {
    if (!tod) return;
    if (tod.lightDir) uSunDir.copy(tod.lightDir).normalize();
    const sunI = Number.isFinite(tod.sunIntensity) ? tod.sunIntensity : 1.0;
    const hemiI = Number.isFinite(tod.hemiIntensity) ? tod.hemiIntensity : 1.0;
    const fillI = Number.isFinite(tod.fillIntensity) ? tod.fillIntensity : 0.0;
    if (tod.sunColor) {
      uSunLight.copy(tod.sunColor).multiplyScalar(sunI);
    }
    if (tod.hemiSkyColor && tod.hemiGroundColor) {
      sHemiMix.copy(tod.hemiGroundColor).lerp(tod.hemiSkyColor, 0.65).multiplyScalar(hemiI);
      if (tod.fillColor) {
        const fillScale = fillI * 0.35;
        sHemiMix.r += tod.fillColor.r * fillScale;
        sHemiMix.g += tod.fillColor.g * fillScale;
        sHemiMix.b += tod.fillColor.b * fillScale;
      }
      uHemiLight.copy(sHemiMix);
    }
  }

  function getStats() {
    return {
      totalTiles: tiles.length,
      visibleTiles,
      culledTiles,
      totalCandidates,
      visibleCandidates,
      lowGraphics: lowGraphicsActive,
    };
  }

  function dispose() {
    material.dispose();
    for (let i = 0; i < tiles.length; i++) {
      tiles[i].geo.dispose();
    }
  }

  return {
    group,
    material,
    tiles,
    updateVisibility,
    setTimeColors,
    setLowGraphics,
    getStats,
    dispose,
  };
}
