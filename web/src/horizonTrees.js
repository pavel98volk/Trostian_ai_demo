import * as THREE from 'three';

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

uniform sampler2D uHorizonTex;
uniform vec4 uHorizonXZ;
uniform vec2 uHorizonY;
uniform vec2 uHorizonGrid;
uniform vec2 uInnerHalf;
uniform float uSummerT;
uniform vec3 uSunDir;
uniform vec3 uSunLight;
uniform vec3 uHemiLight;

varying vec3 vTreeColor;
varying vec3 vSnowLit;
varying vec2 vTreeUv;
varying vec4 vTreeFx;

vec2 hash22(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.xx + p3.yz) * p3.zy);
}

float hash21(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}

float valueNoise2(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, u.x), mix(c, d, u.x), u.y);
}

vec3 hslToRgb(float h, float s, float l) {
  vec3 rgb = clamp(abs(mod(h * 6.0 + vec3(0.0, 4.0, 2.0), 6.0) - 3.0) - 1.0, 0.0, 1.0);
  return l + s * (rgb - 0.5) * (1.0 - abs(2.0 * l - 1.0));
}

void main() {
  vec2 tileOrigin = vec2(modelMatrix[3].x, modelMatrix[3].z);
  int tileCols = max(1, int(modelMatrix[0].x + 0.5));
  float cellSize = modelMatrix[1].y;
  float heightScale = modelMatrix[2].z;
  float widthScale = modelMatrix[3].y;

  int totalSlots = tileCols * tileCols;
  int slot = (gl_InstanceID * ${INSTANCE_PRIME_STRIDE}) % totalSlots;
  int ix = slot % tileCols;
  int iz = slot / tileCols;

  vec2 baseXZ = tileOrigin + (vec2(float(ix), float(iz)) + 0.5) * cellSize;
  vec2 rnd = hash22(baseXZ * 0.731);
  vec2 rnd2 = hash22(baseXZ * 0.37 + vec2(13.7, 29.3));
  vec2 rnd3 = hash22(baseXZ * 1.19 + vec2(53.1, 17.9));
  vec2 worldXZ = baseXZ + (rnd - 0.5) * (cellSize * 0.88);

  float edgeDist = max(abs(worldXZ.x) - uInnerHalf.x, abs(worldXZ.y) - uInnerHalf.y);
  float borderOverlap = -0.10 - rnd.y * 0.45;
  if (edgeDist < borderOverlap) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  float minX = min(uHorizonXZ.x, uHorizonXZ.y);
  float maxX = max(uHorizonXZ.x, uHorizonXZ.y);
  float minZ = min(uHorizonXZ.z, uHorizonXZ.w);
  float maxZ = max(uHorizonXZ.z, uHorizonXZ.w);
  if (worldXZ.x <= minX || worldXZ.x >= maxX || worldXZ.y <= minZ || worldXZ.y >= maxZ) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  float gridMax = uHorizonGrid.x - 1.0;
  float fx = clamp((worldXZ.x - uHorizonXZ.x) / (uHorizonXZ.y - uHorizonXZ.x) * gridMax, 0.0, gridMax - 0.0001);
  float fz = clamp((worldXZ.y - uHorizonXZ.z) / (uHorizonXZ.w - uHorizonXZ.z) * gridMax, 0.0, gridMax - 0.0001);
  int c0 = int(floor(fx));
  int r0 = int(floor(fz));
  float fc = fx - float(c0);
  float fr = fz - float(r0);

  vec4 t00 = texelFetch(uHorizonTex, ivec2(c0, r0), 0);
  vec4 t10 = texelFetch(uHorizonTex, ivec2(c0, r0 + 1), 0);
  vec4 t11 = texelFetch(uHorizonTex, ivec2(c0 + 1, r0 + 1), 0);
  vec4 t01 = texelFetch(uHorizonTex, ivec2(c0 + 1, r0), 0);

  float y00 = uHorizonY.x + (t00.r * 255.0 * 256.0 + t00.g * 255.0) / 65535.0 * uHorizonY.y;
  float y10 = uHorizonY.x + (t10.r * 255.0 * 256.0 + t10.g * 255.0) / 65535.0 * uHorizonY.y;
  float y11 = uHorizonY.x + (t11.r * 255.0 * 256.0 + t11.g * 255.0) / 65535.0 * uHorizonY.y;
  float y01 = uHorizonY.x + (t01.r * 255.0 * 256.0 + t01.g * 255.0) / 65535.0 * uHorizonY.y;

  float groundY;
  float realForest;
  if (fc <= fr) {
    groundY = y00 + fr * (y10 - y00) + fc * (y11 - y10);
    realForest = t00.b + fr * (t10.b - t00.b) + fc * (t11.b - t10.b);
  } else {
    groundY = y00 + fc * (y01 - y00) + fr * (y11 - y01);
    realForest = t00.b + fc * (t01.b - t00.b) + fr * (t11.b - t01.b);
  }
  groundY += 0.30 * smoothstep(0.4, -0.1, edgeDist);

  float dx = ((y01 - y00) + (y11 - y10)) * 0.5 / max(uHorizonGrid.y, 1.0);
  float dz = ((y10 - y00) + (y11 - y01)) * 0.5 / max(uHorizonGrid.y, 1.0);
  float slopeSq = dx * dx + dz * dz;

  // Clustered ~70% mountain cover blended with real horizon forest + winding routes/clearings
  float nMacro = valueNoise2(worldXZ * 0.011 + vec2(3.1, 7.4)) * 0.65
               + valueNoise2(worldXZ * 0.029 + vec2(19.7, 4.2)) * 0.35;
  float nSpot = valueNoise2(worldXZ * 0.055 + vec2(41.2, 83.5));

  float coverField = mix(nMacro, clamp(realForest * 0.72 + nMacro * 0.52, 0.0, 1.0), 0.58);
  coverField -= smoothstep(0.76, 0.90, nSpot) * 0.28;

  vec2 warp = vec2(nMacro - 0.5, nSpot - 0.5) * 18.0;
  float routeA = abs(valueNoise2((worldXZ + warp) * 0.014 + vec2(123.4, 56.7)) - 0.50);
  float routeB = abs(valueNoise2((worldXZ - warp * 0.65) * 0.021 + vec2(71.9, 194.3)) - 0.50);
  float routeClear = max(
    1.0 - smoothstep(0.012, 0.032, routeA),
    (1.0 - smoothstep(0.008, 0.021, routeB)) * 0.78
  );

  float cliffFade = 1.0 - smoothstep(0.45, 1.25, slopeSq);
  float density = (coverField * (1.0 - routeClear * 0.92)) * cliffFade;

  float keepProb = smoothstep(0.22, 0.36, density);
  if (rnd2.x > keepProb) {
    gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
    return;
  }

  float edgeScale = mix(0.65, 1.0, smoothstep(0.22, 0.50, density));
  float baseH = (1.75 + rnd2.y * 1.25) * edgeScale;
  float treeH = baseH * heightScale;
  float treeW = baseH * (0.68 + rnd.x * 0.24) * widthScale;

  vec3 camRight = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]));
  vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  vec3 upAxis = normalize(mix(vec3(0.0, 1.0, 0.0), camUp, 0.16));

  float baseTuck = max(0.25 * heightScale, 0.20 * widthScale);
  vec3 basePos = vec3(worldXZ.x, groundY - baseTuck, worldXZ.y);
  vec3 worldPos = basePos + camRight * (position.x * treeW) + upAxis * (position.y * treeH);

  vec4 mvPosition = viewMatrix * vec4(worldPos, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>

  // Exact forest.js spruce HSL distribution + elevation lightness gradient + Lambertian-scaled lighting
  float hue = 0.33 + rnd3.x * 0.11;
  float sat = 0.30 + rnd3.y * 0.28;
  float elevLight = mix(0.62, 1.18, smoothstep(6.0, 56.0, groundY));
  float light = (0.075 + (0.55 * rnd.y + 0.45 * (1.0 - rnd3.x)) * 0.125) * elevLight;
  vec3 baseAlbedo = hslToRgb(hue, sat, light);

  float sunFacing = max(dot(normalize(vec3(-dx, 1.0, -dz)), uSunDir), 0.0);
  vec3 lightCol = (uHemiLight * 0.72 + uSunLight * (0.20 + 0.32 * sunFacing)) * 0.3183099;
  vTreeColor = baseAlbedo * lightCol;
  vSnowLit = vec3(0.88, 0.94, 0.99) * lightCol;

  float sunSide = clamp(dot(camRight, uSunDir), -1.0, 1.0);
  float elevT = smoothstep(4.0, 58.0, groundY);
  float snowElev = elevT * elevT;
  float winterSnowAmt = 1.0 - uSummerT;
  float treeSeed = floor(rnd.x * 64.0) * 1.37 + floor(rnd2.y * 64.0) * 0.73;

  vTreeUv = position.xy;
  vTreeFx = vec4(sunSide * 0.20, winterSnowAmt, treeSeed, snowElev);
}
`;

const HORIZON_TREES_FRAG = /* glsl */ `
#include <fog_pars_fragment>

varying vec3 vTreeColor;
varying vec3 vSnowLit;
varying vec2 vTreeUv;
varying vec4 vTreeFx;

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
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}
`;

function createHorizonDataTexture(horizonData) {
  const { nGrid, yU16, forest } = horizonData;
  const nTexels = nGrid * nGrid;
  const data = new Uint8Array(nTexels * 4);
  for (let i = 0; i < nTexels; i++) {
    const yq = yU16[i];
    const base = i * 4;
    data[base + 0] = (yq >> 8) & 0xff;
    data[base + 1] = yq & 0xff;
    data[base + 2] = Math.round(Math.max(0, Math.min(1, forest[i])) * 255);
    data[base + 3] = 255;
  }

  const tex = new THREE.DataTexture(data, nGrid, nGrid, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.colorSpace = THREE.NoColorSpace;
  tex.minFilter = THREE.NearestFilter;
  tex.magFilter = THREE.NearestFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.generateMipmaps = false;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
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
 * Builds GPU-procedural super-low-LoD single-triangle horizon trees across the
 * outer Carpathian terrain (`horizon_lo.trb`) with zero extra download bytes and
 * zero per-instance vertex buffers (`gl_InstanceID` + shared 161x161 DataTexture).
 */
export function buildHorizonTrees({
  horizonData,
  widthU,
  heightU,
  isMobile = false,
  sunDir,
  summerTUniform,
}) {
  const group = new THREE.Group();
  group.name = 'HorizonTrees';

  const horizonTex = createHorizonDataTexture(horizonData);
  const gridStep = Math.abs(horizonData.x1 - horizonData.x0) / Math.max(1, horizonData.nGrid - 1);

  // One shared 36-byte triangle geometry attribute across all tiles
  const sharedTriPos = new THREE.Float32BufferAttribute(
    new Float32Array([-0.5, 0.0, 0.0, 0.5, 0.0, 0.0, 0.0, 1.0, 0.0]),
    3
  );

  const material = new THREE.ShaderMaterial({
    uniforms: THREE.UniformsUtils.merge([
      THREE.UniformsLib.fog,
      {
        uHorizonTex: { value: horizonTex },
        uHorizonXZ: {
          value: new THREE.Vector4(horizonData.x0, horizonData.x1, horizonData.z0, horizonData.z1),
        },
        uHorizonY: { value: new THREE.Vector2(horizonData.yMin, horizonData.yMax - horizonData.yMin) },
        uHorizonGrid: { value: new THREE.Vector2(horizonData.nGrid, gridStep) },
        uInnerHalf: { value: new THREE.Vector2(widthU * 0.5, heightU * 0.5) },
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
    side: THREE.FrontSide,
    transparent: false,
    depthTest: true,
    depthWrite: true,
  });

  // Preserve shared uniform reference from horMat (UniformsUtils.merge clones uniform wrappers)
  if (summerTUniform) {
    material.uniforms.uSummerT = summerTUniform;
  }

  const uSunDir = material.uniforms.uSunDir.value;
  const uSunLight = material.uniforms.uSunLight.value;
  const uHemiLight = material.uniforms.uHemiLight.value;
  const sHemiMix = new THREE.Color();

  const ringConfigs = isMobile ? RING_CONFIGS_MOBILE : RING_CONFIGS_DESKTOP;
  const tiles = [];
  let totalCandidates = 0;

  for (let gz = 0; gz < TILE_GRID_N; gz++) {
    const minZ = -HALF_SPAN_U + gz * TILE_SIZE_U;
    const maxZ = minZ + TILE_SIZE_U;
    for (let gx = 0; gx < TILE_GRID_N; gx++) {
      const minX = -HALF_SPAN_U + gx * TILE_SIZE_U;
      const maxX = minX + TILE_SIZE_U;

      if (
        Math.max(Math.abs(minX), Math.abs(maxX)) <= widthU * 0.5 &&
        Math.max(Math.abs(minZ), Math.abs(maxZ)) <= heightU * 0.5
      ) {
        continue;
      }

      const ring = Math.max(1, Math.max(Math.abs(gx - 3), Math.abs(gz - 3)));
      const cfg = ringConfigs[ring];
      const subDiv = cfg.subDiv;
      const subSize = TILE_SIZE_U / subDiv;
      const cellSize = subSize / cfg.cols;
      const fullCount = cfg.cols * cfg.cols;

      for (let sz = 0; sz < subDiv; sz++) {
        const subMinZ = minZ + sz * subSize;
        const subMaxZ = subMinZ + subSize;
        for (let sx = 0; sx < subDiv; sx++) {
          const subMinX = minX + sx * subSize;
          const subMaxX = subMinX + subSize;

          if (
            Math.max(Math.abs(subMinX), Math.abs(subMaxX)) <= widthU * 0.5 &&
            Math.max(Math.abs(subMinZ), Math.abs(subMaxZ)) <= heightU * 0.5
          ) {
            continue;
          }

          totalCandidates += fullCount;

          const geo = new THREE.InstancedBufferGeometry();
          geo.setAttribute('position', sharedTriPos);
          geo.instanceCount = fullCount;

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
          mesh.position.set(subMinX, cfg.widthScale, subMinZ);
          mesh.scale.set(cfg.cols, cellSize, cfg.heightScale);
          mesh.matrixAutoUpdate = false;
          mesh.updateMatrix();
          mesh.frustumCulled = false;
          mesh.castShadow = false;
          mesh.receiveShadow = false;
          group.add(mesh);

          tiles.push({
            id: mesh.name,
            ring,
            mesh,
            geo,
            fullCount,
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
    horizonTex.dispose();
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
