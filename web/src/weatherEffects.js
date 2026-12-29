import * as THREE from 'three';

// ---------------------------------------------------------------------------
// Public Static Configuration (easy to tweak)
// ---------------------------------------------------------------------------
export const WEATHER_MODES = ['clear', 'foggy', 'clouds_below', 'snowfall'];
export const Z_REF_M = 630.0;
export const UNIT_PER_M = 0.1;

/**
 * Default thermal inversion ceiling (cloud deck top) in meters a.s.l.
 * Mount Trostian summit is ~1231 m (Y = 60.1 u); 1050 m => Y = 42.0 u (~181 m below summit).
 */
export const CLOUDS_BELOW_CEILING_M = 1050.0;
export const CLOUDS_BELOW_TOP_Y = (CLOUDS_BELOW_CEILING_M - Z_REF_M) * UNIT_PER_M;

// Constant physical fog densities (Three.js FogExp2, 1 scene unit = 10 m)
export const FOGGY_DENSITY = 0.039;
export const FOGGY_BLUR_NEAR_U = 6.0;
export const FOGGY_BLUR_FAR_U = 42.0;
export const CLOUDS_BELOW_FOG_DENSITY = 0.068;
export const SNOWFALL_FOG_DENSITY = 0.0072;
export const SNOWFALL_BLUR_NEAR_U = 10.0;
export const SNOWFALL_BLUR_FAR_U = 110.0;

const TERRAIN_HEIGHT_TEX_MAX_Y = 80.0;
const TRANSITION_TAU_S = 0.24; // ~0.7s visual settle (3 * tau)
const ACTIVE_WEATHER_KEYS = ['foggy', 'clouds_below', 'snowfall'];

function smoothstep(e0, e1, x) {
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

function mulberry32(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296.0;
  };
}

function tileHash(ix, iy, seed) {
  let n = Math.imul(ix, 374761393) + Math.imul(iy, 668265263) + Math.imul(seed, 1442695041);
  n = (n ^ (n >>> 13)) >>> 0;
  n = Math.imul(n, 1274126177) >>> 0;
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296.0;
}

function periodicValueNoise(u, v, period, seed) {
  const x = u * period;
  const y = v * period;
  const ix = Math.floor(x);
  const iy = Math.floor(y);
  const fx = x - ix;
  const fy = y - iy;
  const ux = fx * fx * (3.0 - 2.0 * fx);
  const uy = fy * fy * (3.0 - 2.0 * fy);
  const x0 = ((ix % period) + period) % period;
  const x1 = (x0 + 1) % period;
  const y0 = ((iy % period) + period) % period;
  const y1 = (y0 + 1) % period;
  const a = tileHash(x0, y0, seed);
  const b = tileHash(x1, y0, seed);
  const c = tileHash(x0, y1, seed);
  const d = tileHash(x1, y1, seed);
  const top = a + (b - a) * ux;
  const bot = c + (d - c) * ux;
  return top + (bot - top) * uy;
}

function periodicFbm(u, v, basePeriod, octaves, seed) {
  let sum = 0.0;
  let amp = 0.5;
  let norm = 0.0;
  let period = basePeriod;
  for (let i = 0; i < octaves; i++) {
    sum += periodicValueNoise(u, v, period, seed + i * 97) * amp;
    norm += amp;
    amp *= 0.5;
    period *= 2;
  }
  return sum / norm;
}

function stretchFbm(val, lo = 0.24, hi = 0.76) {
  return THREE.MathUtils.clamp((val - lo) / (hi - lo), 0.0, 1.0);
}

/**
 * Generates a toroidally seamless 256x256 RGBA pure-FBM cloud & vapor noise atlas once on lazy load:
 * - R: 4-octave smooth periodic FBM (primary soft rolling cloud banks)
 * - G: 4-octave smooth periodic FBM (medium billowing tufts)
 * - B: 4-octave fine wispy cottony FBM (fibrous vapor micro-texture & shoreline mist)
 * - A: 2-octave smooth low-freq FBM for organic domain warping
 */
function createCloudNoiseTexture(size = 256) {
  const data = new Uint8Array(size * size * 4);

  for (let y = 0; y < size; y++) {
    const v = y / size;
    const rowOff = y * size * 4;
    for (let x = 0; x < size; x++) {
      const u = x / size;
      const bankFbm = stretchFbm(periodicFbm(u, v, 3, 4, 101), 0.25, 0.75);
      const medFbm = stretchFbm(periodicFbm(u + 0.19, v + 0.43, 6, 4, 307), 0.24, 0.76);
      const cottonFbm = stretchFbm(periodicFbm(u + 0.61, v + 0.17, 12, 4, 521), 0.23, 0.77);
      const warpFbm = stretchFbm(periodicFbm(u + 0.31, v + 0.57, 2, 2, 919), 0.28, 0.72);

      const off = rowOff + x * 4;
      data[off + 0] = Math.round(bankFbm * 255);
      data[off + 1] = Math.round(medFbm * 255);
      data[off + 2] = Math.round(cottonFbm * 255);
      data[off + 3] = Math.round(warpFbm * 255);
    }
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Packs core terrain elevation into a 128x128 16-bit normalized RG (stored in RGBA8 for
 * universal WebGL compatibility) for zero-pass soft cloud/fog shoreline feathering.
 * Alignment matches sampleTerrainY(xU, zU) with flipY = false:
 *   u = xU / widthU + 0.5,  v = zU / heightU + 0.5
 */
function createTerrainHeightTexture(sampleTerrainY, widthU, heightU, size = 128) {
  const data = new Uint8Array(size * size * 4);
  for (let iy = 0; iy < size; iy++) {
    const v = iy / (size - 1);
    const zU = (v - 0.5) * heightU;
    const rowOff = iy * size * 4;
    for (let ix = 0; ix < size; ix++) {
      const u = ix / (size - 1);
      const xU = (u - 0.5) * widthU;
      const y = sampleTerrainY(xU, zU);
      const norm = THREE.MathUtils.clamp(y / TERRAIN_HEIGHT_TEX_MAX_Y, 0.0, 1.0);
      const val16 = Math.round(norm * 65535);
      const off = rowOff + ix * 4;
      data[off + 0] = (val16 >>> 8) & 0xff;
      data[off + 1] = val16 & 0xff;
      data[off + 2] = 0;
      data[off + 3] = 255;
    }
  }
  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Polar-ring disk geometry dense over Trostian (r < 320 u) and coarser toward horizon (r = 1650 u).
 */
function buildPolarDeckGeometry(angularSegs = 72, radialRings = 38, maxRadius = 1680.0) {
  const ringCount = radialRings + 1;
  const vertCount = 1 + radialRings * angularSegs;
  const positions = new Float32Array(vertCount * 3);

  // Center vertex (0)
  positions[0] = 0;
  positions[1] = 0;
  positions[2] = 0;

  let vi = 1;
  for (let ir = 1; ir < ringCount; ir++) {
    const t = ir / radialRings;
    // Concentrate rings across Trostian & nearby ridges
    const r = maxRadius * (0.24 * t + 0.76 * Math.pow(t, 2.35));
    for (let ia = 0; ia < angularSegs; ia++) {
      const ang = (ia / angularSegs) * Math.PI * 2.0;
      const x = Math.cos(ang) * r;
      const z = Math.sin(ang) * r;
      positions[vi * 3 + 0] = x;
      positions[vi * 3 + 1] = 0;
      positions[vi * 3 + 2] = z;
      vi++;
    }
  }

  const triCount = angularSegs + (radialRings - 1) * angularSegs * 2;
  const indices = vertCount <= 65535 ? new Uint16Array(triCount * 3) : new Uint32Array(triCount * 3);
  let ii = 0;

  // Inner fan (CCW facing +Y)
  for (let ia = 0; ia < angularSegs; ia++) {
    const aNext = (ia + 1) % angularSegs;
    indices[ii++] = 0;
    indices[ii++] = 1 + aNext;
    indices[ii++] = 1 + ia;
  }

  // Outer rings (CCW facing +Y)
  for (let ir = 1; ir < radialRings; ir++) {
    const r0 = 1 + (ir - 1) * angularSegs;
    const r1 = 1 + ir * angularSegs;
    for (let ia = 0; ia < angularSegs; ia++) {
      const aNext = (ia + 1) % angularSegs;
      const v00 = r0 + ia;
      const v01 = r0 + aNext;
      const v10 = r1 + ia;
      const v11 = r1 + aNext;
      indices[ii++] = v00;
      indices[ii++] = v01;
      indices[ii++] = v11;
      indices[ii++] = v00;
      indices[ii++] = v11;
      indices[ii++] = v10;
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeBoundingSphere();
  return geo;
}

/**
 * Domed cloud veil stratum geometry for zoom-out foggy weather.
 */
function buildCloudVeilGeometry(includeUpperStratum) {
  const strata = includeUpperStratum
    ? [
        { yBase: 48.0, arch: 14.0, radius: 370.0, alpha: 0.72, seed: 0.0 },
        { yBase: 66.0, arch: 18.0, radius: 440.0, alpha: 0.56, seed: 1.0 },
      ]
    : [{ yBase: 52.0, arch: 15.0, radius: 390.0, alpha: 0.75, seed: 0.0 }];

  const segsX = 20;
  const segsZ = 20;
  const perV = (segsX + 1) * (segsZ + 1);
  const perTri = segsX * segsZ * 2;
  const positions = new Float32Array(strata.length * perV * 3);
  const uvs = new Float32Array(strata.length * perV * 2);
  const aMeta = new Float32Array(strata.length * perV * 2);
  const indices = new Uint16Array(strata.length * perTri * 3);

  let vOff = 0;
  let iOff = 0;
  for (let s = 0; s < strata.length; s++) {
    const st = strata[s];
    for (let iz = 0; iz <= segsZ; iz++) {
      const fz = iz / segsZ;
      const zNorm = fz * 2.0 - 1.0;
      for (let ix = 0; ix <= segsX; ix++) {
        const fx = ix / segsX;
        const xNorm = fx * 2.0 - 1.0;
        const r2 = Math.min(1.5, xNorm * xNorm + zNorm * zNorm);
        const y = st.yBase + (1.0 - Math.min(1.0, r2 * 0.78)) * st.arch;
        const vi = vOff + iz * (segsX + 1) + ix;
        positions[vi * 3 + 0] = xNorm * st.radius;
        positions[vi * 3 + 1] = y;
        positions[vi * 3 + 2] = zNorm * st.radius;
        uvs[vi * 2 + 0] = fx;
        uvs[vi * 2 + 1] = fz;
        aMeta[vi * 2 + 0] = st.alpha;
        aMeta[vi * 2 + 1] = st.seed;
      }
    }
    for (let iz = 0; iz < segsZ; iz++) {
      for (let ix = 0; ix < segsX; ix++) {
        const a = vOff + iz * (segsX + 1) + ix;
        const b = a + 1;
        const c = a + (segsX + 1);
        const d = c + 1;
        indices[iOff++] = a;
        indices[iOff++] = c;
        indices[iOff++] = b;
        indices[iOff++] = b;
        indices[iOff++] = c;
        indices[iOff++] = d;
      }
    }
    vOff += perV;
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(uvs, 2));
  geo.setAttribute('aStratum', new THREE.BufferAttribute(aMeta, 2));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeBoundingSphere();
  return geo;
}

const SAMPLE_TERRAIN_HEIGHT_GLSL = /* glsl */ `
float samplePackedTerrainY(sampler2D hTex, vec2 worldXZ, vec4 bounds) {
  vec2 uv = clamp(vec2(worldXZ.x / bounds.x + 0.5, worldXZ.y / bounds.y + 0.5), vec2(0.0), vec2(1.0));
  vec2 rg = texture2D(hTex, uv).rg;
  return (rg.r + rg.g * 0.0039215686) * bounds.z;
}
`;

// Wind-sheared stratocumulus FBM field (soft elongated rolling banks + fluffy cottony detail).
const CLOUD_SEA_EVAL_GLSL = /* glsl */ `
vec2 rotWind(vec2 p) {
  // Align slight roll elongation gently across Mount Trostian's valley view
  return vec2(0.927 * p.x - 0.375 * p.y, 0.375 * p.x + 0.927 * p.y);
}
vec2 rotM58(vec2 p) {
  return vec2(0.5299 * p.x + 0.8480 * p.y, -0.8480 * p.x + 0.5299 * p.y);
}
vec2 rotP37(vec2 p) {
  return vec2(0.7986 * p.x - 0.6018 * p.y, 0.6018 * p.x + 0.7986 * p.y);
}
vec2 evalCloudBase(vec2 wxz, vec2 drift, sampler2D noiseTex) {
  vec2 wp = rotWind(wxz);
  vec2 aniso = vec2(wp.x * 0.46, wp.y * 1.0);
  vec2 wUv = aniso * 0.0018 + drift * 0.25;
  vec2 warp = (texture2D(noiseTex, wUv).ag - 0.5) * 0.30;

  float macroA = texture2D(noiseTex, aniso * 0.0022 + warp * 0.42 + drift * 0.45).r;
  float macroB = texture2D(noiseTex, rotP37(aniso * 0.0034) - warp * 0.32 + drift * 0.28 + vec2(0.27, 0.61)).r;
  float macro = macroA * 0.62 + macroB * 0.38;

  float puffA = texture2D(noiseTex, rotM58(wp * 0.0042) + warp * 0.50 + drift * 0.62).g;
  float puffB = texture2D(noiseTex, wp * vec2(0.0058, 0.0086) - warp * 0.35 + drift * 0.52 + vec2(0.19, 0.47)).g;
  float puffs = puffA * 0.58 + puffB * 0.42;

  float billowH = smoothstep(0.12, 0.90, macro * 0.54 + puffs * 0.46);
  return vec2(macro, billowH);
}
float evalCloudFastH(vec2 wxz, vec2 drift, vec2 warp, sampler2D noiseTex) {
  vec2 wp = rotWind(wxz);
  vec2 aniso = vec2(wp.x * 0.46, wp.y * 1.0);
  float macroA = texture2D(noiseTex, aniso * 0.0022 + warp * 0.42 + drift * 0.45).r;
  float puffA = texture2D(noiseTex, rotM58(wp * 0.0042) + warp * 0.50 + drift * 0.62).g;
  return smoothstep(0.12, 0.90, macroA * 0.54 + puffA * 0.46);
}
float evalCloudSlopeH(vec2 wxz, vec2 drift, vec2 warp, float detailWeight, sampler2D noiseTex) {
  float hFast = evalCloudFastH(wxz, drift, warp, noiseTex);
  float cotA = texture2D(noiseTex, rotP37(wxz * 0.015) - drift * 0.70 + warp * 0.22).b;
  return hFast + (cotA - 0.5) * 0.22 * detailWeight;
}
`;

/**
 * Creates the lazy-loaded Mount Trostian weather effects controller.
 * Only fetched and instantiated once a non-clear weather mode is selected.
 */
export function createWeatherEffects({
  scene,
  widthU,
  heightU,
  sampleTerrainY,
  mountPivot,
  isMobile = false,
  quality = 'normal',
}) {
  const rootGroup = new THREE.Group();
  rootGroup.name = 'WeatherEffects';
  scene.add(rootGroup);

  // Shared procedural textures baked once on lazy load
  const cloudNoiseTex = createCloudNoiseTexture(256);
  const terrainHeightTex = createTerrainHeightTexture(sampleTerrainY, widthU, heightU, 128);
  const terrainBoundsVec = new THREE.Vector4(widthU, heightU, TERRAIN_HEIGHT_TEX_MAX_Y, 0.0);
  const mountCenter = new THREE.Vector3(mountPivot.x, 32.0, mountPivot.z);

  let currentQuality = quality === 'high' ? 'high' : quality === 'low' ? 'low' : 'normal';
  let targetMode = 'clear';
  let activeSubMode = 'clear';
  let ceilingMeters = CLOUDS_BELOW_CEILING_M;
  let ceilingTopY = CLOUDS_BELOW_TOP_Y;
  let elapsed = 0.0;

  // Smooth per-mode blend weights (zero heap allocations)
  const weights = {
    foggy: 0.0,
    clouds_below: 0.0,
    snowfall: 0.0,
  };
  let lastSubmersion = 0.0;
  let lastCamDist = 200.0;

  // Optional external wind override (e.g. FPV drone weather wind sync)
  let hasWindOverride = false;
  const sWindOverride = { x: 0.72, z: 0.28, fallScale: 1.0 };
  let curWindX = 0.72;
  let curWindZ = 0.28;
  let curFallScale = 1.0;
  let snowWindOffX = 0.0;
  let snowWindOffZ = 0.0;
  let snowFallOff = 0.0;

  function setWindOverride(cfg) {
    if (!cfg || typeof cfg !== 'object') {
      hasWindOverride = false;
      return;
    }
    if (Number.isFinite(cfg.x)) sWindOverride.x = cfg.x;
    if (Number.isFinite(cfg.z)) sWindOverride.z = cfg.z;
    sWindOverride.fallScale = Number.isFinite(cfg.fallScale) ? cfg.fallScale : 1.0;
    hasWindOverride = true;
  }

  // Pre-allocated scratch colors / vectors
  const sFogCol = new THREE.Color('#d2e2f2');
  const sLitCol = new THREE.Color('#ffffff');
  const sShadowCol = new THREE.Color('#b6cbe0');
  const sHorizonCol = new THREE.Color('#d2e2f2');
  const sSnowCol = new THREE.Color('#f4f8fc');
  const sSunGlowCol = new THREE.Color('#fff4e0');
  const sSunDir = new THREE.Vector3(0.4, 0.5, 0.7).normalize();
  const sTmpCol = new THREE.Color();

  // Lazy sub-controllers
  let foggyCtrl = null;
  let cloudsBelowCtrl = null;
  let snowfallCtrl = null;

  // -------------------------------------------------------------------------
  // Sub-effect A: FOGGY (wispy terrain clumps + zoom-out moving cloud veil)
  // -------------------------------------------------------------------------
  function ensureFoggy() {
    if (foggyCtrl) return foggyCtrl;
    const grp = new THREE.Group();
    grp.name = 'WeatherFoggy';
    rootGroup.add(grp);

    const rng = mulberry32(42071);
    const maxClumps = isMobile ? 42 : 88;
    const quadGeo = new THREE.PlaneGeometry(1, 1);
    const instGeo = new THREE.InstancedBufferGeometry();
    instGeo.index = quadGeo.index;
    instGeo.setAttribute('position', quadGeo.getAttribute('position'));
    instGeo.setAttribute('uv', quadGeo.getAttribute('uv'));

    const instPos = new Float32Array(maxClumps * 3);
    const instParams = new Float32Array(maxClumps * 4); // scaleW, scaleH, phase, speed
    const instSeed = new Float32Array(maxClumps * 2); // seedX, seedY

    let placed = 0;
    let attempts = 0;
    while (placed < maxClumps && attempts < maxClumps * 6) {
      attempts++;
      const x = (rng() - 0.5) * widthU * 0.90;
      const z = (rng() - 0.5) * heightU * 0.88;
      const gy = sampleTerrainY(x, z);
      // Slight preference for lower bowls & mid-slopes, still wrapping upper flanks
      const elevOffset = 2.6 + rng() * 9.5;
      const y = gy + elevOffset;
      const scaleW = 28.0 + rng() * 34.0;
      const scaleH = 12.0 + rng() * 14.0;

      instPos[placed * 3 + 0] = x;
      instPos[placed * 3 + 1] = y;
      instPos[placed * 3 + 2] = z;
      instParams[placed * 4 + 0] = scaleW;
      instParams[placed * 4 + 1] = scaleH;
      instParams[placed * 4 + 2] = rng() * Math.PI * 2.0;
      instParams[placed * 4 + 3] = 0.08 + rng() * 0.14;
      instSeed[placed * 2 + 0] = rng();
      instSeed[placed * 2 + 1] = rng();
      placed++;
    }
    instGeo.setAttribute('aInstPos', new THREE.InstancedBufferAttribute(instPos, 3));
    instGeo.setAttribute('aInstParams', new THREE.InstancedBufferAttribute(instParams, 4));
    instGeo.setAttribute('aInstSeed', new THREE.InstancedBufferAttribute(instSeed, 2));
    instGeo.instanceCount = placed;

    const clumpMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0.0 },
        uOpacity: { value: 0.0 },
        uCloudNoise: { value: cloudNoiseTex },
        uFogColor: { value: new THREE.Color('#d2e2f2') },
        uSunGlow: { value: new THREE.Color('#fff4e0') },
        uSunDir: { value: sSunDir.clone() },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aInstPos;
        attribute vec4 aInstParams;
        attribute vec2 aInstSeed;
        uniform float uTime;
        varying vec2 vUv;
        varying vec2 vSeed;
        varying float vDist;
        varying vec3 vRayDir;

        void main() {
          vUv = uv;
          vSeed = aInstSeed;
          vec3 center = aInstPos;
          center.x += sin(uTime * aInstParams.w + aInstParams.z) * 12.0;
          center.z += cos(uTime * aInstParams.w * 0.72 + aInstParams.z) * 9.0;

          vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 worldPos = center
            + camRight * (position.x * aInstParams.x)
            + camUp * (position.y * aInstParams.y);

          vec3 toFrag = worldPos - cameraPosition;
          vDist = length(toFrag);
          vRayDir = toFrag / max(vDist, 0.001);
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform vec3 uFogColor;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        varying vec2 vUv;
        varying vec2 vSeed;
        varying float vDist;
        varying vec3 vRayDir;

        void main() {
          vec2 p = vUv - 0.5;
          float rad = length(p * vec2(1.0, 1.25));
          float radialMask = smoothstep(0.50, 0.14, rad);
          if (radialMask < 0.01) discard;

          vec2 uvA = vUv * 1.15 + vSeed + vec2(uTime * 0.016, uTime * 0.006);
          vec2 uvB = vUv * 2.15 - vSeed * 0.7 + vec2(-uTime * 0.011, uTime * 0.013);
          float nA = texture2D(uCloudNoise, uvA).r;
          float nB = texture2D(uCloudNoise, uvB).b;
          float clump = smoothstep(0.28, 0.80, nA * 0.65 + nB * 0.35);

          float nearFade = smoothstep(5.0, 22.0, vDist);
          float farFade = smoothstep(560.0, 220.0, vDist);
          float alpha = radialMask * clump * nearFade * farFade * uOpacity * 0.36;
          if (alpha < 0.005) discard;

          float mie = pow(max(dot(vRayDir, uSunDir), 0.0), 4.0);
          vec3 col = mix(uFogColor * 0.96, uFogColor * 1.06 + uSunGlow * 0.08, mie * 0.55 + vUv.y * 0.25);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: true,
    });

    const clumpMesh = new THREE.Mesh(instGeo, clumpMat);
    clumpMesh.frustumCulled = false;
    clumpMesh.renderOrder = 4;
    grp.add(clumpMesh);

    // Zoom-out domed moving cloud veil (1 merged draw call)
    const veilGeo = buildCloudVeilGeometry(!isMobile);
    const veilMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0.0 },
        uOpacity: { value: 0.0 },
        uCloudNoise: { value: cloudNoiseTex },
        uTerrainHeight: { value: terrainHeightTex },
        uTerrainBounds: { value: terrainBoundsVec },
        uFogColor: { value: new THREE.Color('#d2e2f2') },
        uSunGlow: { value: new THREE.Color('#fff4e0') },
        uSunDir: { value: sSunDir.clone() },
      },
      vertexShader: /* glsl */ `
        attribute vec2 aStratum;
        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying vec2 vStratum;
        void main() {
          vUv = uv;
          vStratum = aStratum;
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform sampler2D uTerrainHeight;
        uniform vec4 uTerrainBounds;
        uniform vec3 uFogColor;
        uniform vec3 uSunGlow;
        uniform vec3 uSunDir;
        varying vec3 vWorldPos;
        varying vec2 vUv;
        varying vec2 vStratum;
        ${SAMPLE_TERRAIN_HEIGHT_GLSL}

        void main() {
          float rad = length(vUv - 0.5) * 2.0;
          float edgeFade = smoothstep(0.98, 0.36, rad);
          if (edgeFade < 0.01) discard;

          float sShift = vStratum.y * 0.37;
          vec2 uvBase = vWorldPos.xz * 0.0022 + vec2(uTime * (0.014 + vStratum.y * 0.006) + sShift, uTime * 0.007);
          vec2 warp = (texture2D(uCloudNoise, uvBase * 0.65).aa - 0.5) * 0.28;
          float nMacro = texture2D(uCloudNoise, uvBase + warp).r;
          float nMed = texture2D(uCloudNoise, uvBase * 2.1 - warp * 0.6 + vec2(0.17, 0.43)).g;
          float cloudMask = smoothstep(0.32, 0.78, nMacro * 0.68 + nMed * 0.32);

          // Soft clearance against terrain so veil tongues wrap ridges without hard intersections
          float insideCore = step(abs(vWorldPos.x), uTerrainBounds.x * 0.5) * step(abs(vWorldPos.z), uTerrainBounds.y * 0.5);
          float terrClear = 1.0;
          if (insideCore > 0.5) {
            float ty = samplePackedTerrainY(uTerrainHeight, vWorldPos.xz, uTerrainBounds);
            terrClear = smoothstep(-2.0, 7.5, vWorldPos.y - ty);
          }

          vec3 toFrag = vWorldPos - cameraPosition;
          float dist = length(toFrag);
          float nearFade = smoothstep(10.0, 36.0, dist);
          float alpha = edgeFade * cloudMask * terrClear * nearFade * vStratum.x * uOpacity * 0.54;
          if (alpha < 0.005) discard;

          float mie = pow(max(dot(toFrag / max(dist, 0.001), uSunDir), 0.0), 4.0);
          vec3 col = mix(uFogColor * 0.94, uFogColor * 1.08 + uSunGlow * 0.09, nMacro * 0.5 + mie * 0.4);
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: THREE.DoubleSide,
    });
    const veilMesh = new THREE.Mesh(veilGeo, veilMat);
    veilMesh.frustumCulled = false;
    veilMesh.renderOrder = 5;
    grp.add(veilMesh);

    foggyCtrl = {
      group: grp,
      applyQuality(q) {
        instGeo.instanceCount = isMobile
          ? (q === 'low' ? 30 : 42)
          : (q === 'low' ? 40 : q === 'high' ? maxClumps : 72);
        instGeo.instanceCount = Math.min(instGeo.instanceCount, placed);
      },
      update(w, camDist) {
        const vis = w > 0.004;
        grp.visible = vis;
        if (!vis) return;
        clumpMat.uniforms.uTime.value = elapsed;
        clumpMat.uniforms.uOpacity.value = w;
        clumpMat.uniforms.uFogColor.value.copy(sFogCol);
        clumpMat.uniforms.uSunGlow.value.copy(sSunGlowCol);
        clumpMat.uniforms.uSunDir.value.copy(sSunDir);

        const veilAlpha = smoothstep(115.0, 210.0, camDist) * w;
        veilMesh.visible = veilAlpha > 0.005;
        if (veilMesh.visible) {
          veilMat.uniforms.uTime.value = elapsed;
          veilMat.uniforms.uOpacity.value = veilAlpha;
          veilMat.uniforms.uFogColor.value.copy(sFogCol);
          veilMat.uniforms.uSunGlow.value.copy(sSunGlowCol);
          veilMat.uniforms.uSunDir.value.copy(sSunDir);
        }
      },
      dispose() {
        quadGeo.dispose();
        instGeo.dispose();
        clumpMat.dispose();
        veilGeo.dispose();
        veilMat.dispose();
      },
    };
    foggyCtrl.applyQuality(currentQuality);
    return foggyCtrl;
  }

  // -------------------------------------------------------------------------
  // Sub-effect B: CLOUDS_BELOW (Sea of Clouds / Thermal Inversion)
  // -------------------------------------------------------------------------
  function ensureCloudsBelow() {
    if (cloudsBelowCtrl) return cloudsBelowCtrl;
    const grp = new THREE.Group();
    grp.name = 'WeatherCloudsBelow';
    rootGroup.add(grp);

    // Single continuous pure-FBM stratocumulus surface (1x overdraw)
    const baseDeckGeo = buildPolarDeckGeometry(isMobile ? 44 : 72, isMobile ? 24 : 38, 1680.0);
    const deckMat = new THREE.ShaderMaterial({
      uniforms: {
        uDrift: { value: new THREE.Vector2() },
        uSunStepXZ: { value: new THREE.Vector2(0.5, 0.866) },
        uBaseY: { value: ceilingTopY - 3.0 },
        uOpacity: { value: 0.0 },
        uCloudNoise: { value: cloudNoiseTex },
        uTerrainHeight: { value: terrainHeightTex },
        uTerrainBounds: { value: terrainBoundsVec },
        uLitColor: { value: new THREE.Color('#ffffff') },
        uShadowColor: { value: new THREE.Color('#8ea7c4') },
        uHorizonColor: { value: new THREE.Color('#d2e2f2') },
        uSunDir: { value: sSunDir.clone() },
        uSunGlow: { value: new THREE.Color('#fff4e0') },
      },
      vertexShader: /* glsl */ `
        uniform vec2 uDrift;
        uniform float uBaseY;
        uniform sampler2D uCloudNoise;
        varying vec3 vWorldPos;
        ${CLOUD_SEA_EVAL_GLSL}

        void main() {
          vec2 wxz = position.xz;
          vec2 cb = evalCloudBase(wxz, uDrift, uCloudNoise);

          // Soft rolling stratocumulus vapor banks
          float yLocal = uBaseY + (cb.x - 0.5) * 2.8 + (cb.y - 0.45) * 3.0;
          vec4 wp = modelMatrix * vec4(wxz.x, yLocal, wxz.y, 1.0);
          vWorldPos = wp.xyz;
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,
      fragmentShader: /* glsl */ `
        uniform vec2 uDrift;
        uniform vec2 uSunStepXZ;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform sampler2D uTerrainHeight;
        uniform vec4 uTerrainBounds;
        uniform vec3 uLitColor;
        uniform vec3 uShadowColor;
        uniform vec3 uHorizonColor;
        uniform vec3 uSunDir;
        uniform vec3 uSunGlow;
        varying vec3 vWorldPos;
        ${SAMPLE_TERRAIN_HEIGHT_GLSL}
        ${CLOUD_SEA_EVAL_GLSL}

        void main() {
          vec3 toFrag = vWorldPos - cameraPosition;
          float distCam = length(toFrag);
          vec3 viewDir = toFrag / max(distCam, 0.001);

          // Grazing-angle & distance anti-ripple filter: smoothly flatten micro-slope at shallow angles
          float grazingSoft = smoothstep(0.03, 0.32, abs(viewDir.y));
          float distSoft = smoothstep(1050.0, 180.0, distCam);
          float detailWeight = grazingSoft * distSoft;

          float distFromCenter = length(vWorldPos.xz);
          float insideCore = step(abs(vWorldPos.x), uTerrainBounds.x * 0.5) * step(abs(vWorldPos.z), uTerrainBounds.y * 0.5);

          // Evaluate center cloud field once and reuse warp/macroA/puffA for slope & shadow taps
          vec2 wp = rotWind(vWorldPos.xz);
          vec2 aniso = vec2(wp.x * 0.46, wp.y * 1.0);
          vec2 warp = (texture2D(uCloudNoise, aniso * 0.0018 + uDrift * 0.25).ag - 0.5) * 0.30;

          float macroA = texture2D(uCloudNoise, aniso * 0.0022 + warp * 0.42 + uDrift * 0.45).r;
          float macroB = texture2D(uCloudNoise, rotP37(aniso * 0.0034) - warp * 0.32 + uDrift * 0.28 + vec2(0.27, 0.61)).r;
          float macro = macroA * 0.62 + macroB * 0.38;

          float puffA = texture2D(uCloudNoise, rotM58(wp * 0.0042) + warp * 0.50 + uDrift * 0.62).g;
          float puffB = texture2D(uCloudNoise, wp * vec2(0.0058, 0.0086) - warp * 0.35 + uDrift * 0.52 + vec2(0.19, 0.47)).g;
          float puffs = puffA * 0.58 + puffB * 0.42;

          float h = smoothstep(0.12, 0.90, macro * 0.54 + puffs * 0.46);

          float cotA = 0.5;
          float cotton = 0.5;
          if (detailWeight > 0.01 || insideCore > 0.5) {
            cotA = texture2D(uCloudNoise, rotP37(vWorldPos.xz * 0.015) - uDrift * 0.70 + warp * 0.22).b;
            if (detailWeight > 0.01) {
              float cotB = texture2D(uCloudNoise, rotM58(vWorldPos.xz * 0.036) + uDrift * 0.85 - warp * 0.16).b;
              cotton = cotA * 0.62 + cotB * 0.38;
            } else {
              cotton = cotA;
            }
          }

          // Zero-pass wispy vapor shoreline fade where forests & slopes dip into clouds
          float shore = 1.0;
          if (insideCore > 0.5) {
            float ty = samplePackedTerrainY(uTerrainHeight, vWorldPos.xz, uTerrainBounds);
            float mistNoise = (cotton - 0.5) * 4.5 + (h - 0.5) * 2.2;
            shore = smoothstep(-1.8, 7.2, (vWorldPos.y - ty) + mistNoise);
            if (shore < 0.01) discard;
          }

          // Cottony multi-scale surface height + soft wrap normal (gated on far/grazing horizon)
          float hCotton = h + (cotton - 0.5) * 0.24 * detailWeight;
          vec3 n = vec3(0.0, 1.0, 0.0);
          float sunShadow = 1.0;
          if (detailWeight > 0.01) {
            float detailFade = smoothstep(0.01, 0.10, detailWeight);
            float hFast0 = smoothstep(0.12, 0.90, macroA * 0.54 + puffA * 0.46);
            float hSlope0 = hFast0 + (cotA - 0.5) * 0.22 * detailWeight;

            float eps = mix(10.0, 3.6, distSoft);
            float hx = evalCloudSlopeH(vWorldPos.xz + vec2(eps, 0.0), uDrift, warp, detailWeight, uCloudNoise);
            float hz = evalCloudSlopeH(vWorldPos.xz + vec2(0.0, eps), uDrift, warp, detailWeight, uCloudNoise);
            float bumpStr = detailFade * mix(0.45, 1.75, detailWeight);
            n = normalize(vec3((hSlope0 - hx) * bumpStr, 1.0, (hSlope0 - hz) * bumpStr));

            // Gentle translucent 2-tap sun self-shadowing reusing center warp
            float sh1 = evalCloudFastH(vWorldPos.xz + uSunStepXZ * 14.0, uDrift, warp, uCloudNoise);
            float sh2 = evalCloudFastH(vWorldPos.xz + uSunStepXZ * 36.0, uDrift, warp, uCloudNoise);
            float occ = max(0.0, (sh1 - hFast0) * 0.62 + (sh2 - hFast0) * 0.38);
            sunShadow = 1.0 - clamp(occ * 0.85 * detailFade * (0.45 + 0.55 * detailWeight), 0.0, 0.28);
          }

          // Half-Lambert / super-soft wrap shading + luminous cool blue-grey troughs
          float sunWrap = clamp(dot(n, uSunDir) * 0.36 + 0.64, 0.0, 1.0);
          float troughLift = mix(0.38, 1.0, smoothstep(0.08, 0.82, hCotton));
          float litT = clamp(troughLift * 0.62 + sunWrap * sunShadow * 0.44 - 0.04, 0.0, 1.0);

          // Subtle cottony wispy translucency brightening puffy shoulders
          float puffFluff = (cotton - 0.46) * 0.18 * detailWeight * smoothstep(0.25, 0.85, h);
          vec3 col = mix(uShadowColor, uLitColor, clamp(litT + puffFluff, 0.0, 1.0));

          // Soft warm/luminous forward scatter wash toward sun (echoes sunlit cloud glow)
          float sunFwd = max(dot(viewDir, uSunDir), 0.0);
          float glow = (pow(sunFwd, 3.0) * 0.26 + pow(sunFwd, 8.0) * 0.28) * (0.35 + 0.65 * h);
          col += uSunGlow * glow;

          // Distance aerial perspective lifts trough luminance & softens contrast gracefully past mid-ground
          float distHaze = smoothstep(140.0, 980.0, distCam);
          col = mix(col, mix(uShadowColor, uLitColor, 0.72), distHaze * 0.58);

          // Melt far outer cloud sea smoothly into sky horizon
          float horFade = smoothstep(620.0, 1580.0, distFromCenter);
          col = mix(col, uHorizonColor, horFade * 0.90);
          float outerEdge = smoothstep(1660.0, 1460.0, distFromCenter);

          float alpha = shore * outerEdge * uOpacity * 0.96;
          if (alpha < 0.005) discard;
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: true,
      side: THREE.FrontSide,
    });

    const deckMesh = new THREE.Mesh(baseDeckGeo, deckMat);
    deckMesh.frustumCulled = false;
    deckMesh.renderOrder = 1;
    grp.add(deckMesh);

    // Soft shoreline cumulus puff ring strictly hugging Trostian's contour at CLOUDS_BELOW_TOP_Y
    const shoreTarget = isMobile ? 20 : 40;
    const maxPuffs = shoreTarget;
    const puffBaseGeo = new THREE.PlaneGeometry(1, 1);
    const puffGeo = new THREE.InstancedBufferGeometry();
    puffGeo.index = puffBaseGeo.index;
    puffGeo.setAttribute('position', puffBaseGeo.getAttribute('position'));
    puffGeo.setAttribute('uv', puffBaseGeo.getAttribute('uv'));

    const puffPos = new Float32Array(maxPuffs * 3);
    const puffParams = new Float32Array(maxPuffs * 4); // scaleW, scaleH, phase, seed
    const puffPosAttr = new THREE.InstancedBufferAttribute(puffPos, 3);
    const puffParamsAttr = new THREE.InstancedBufferAttribute(puffParams, 4);
    puffGeo.setAttribute('aInstPos', puffPosAttr);
    puffGeo.setAttribute('aInstParams', puffParamsAttr);

    let placedPuffs = 0;
    function populateShorelinePuffs(topY) {
      const rng = mulberry32(91827);
      placedPuffs = 0;
      const bandLo = topY - 5.2;
      const bandHi = topY + 2.2;
      let attempts = 0;
      while (placedPuffs < shoreTarget && attempts < shoreTarget * 45) {
        attempts++;
        const x = (rng() - 0.5) * widthU * 0.96;
        const z = (rng() - 0.5) * heightU * 0.96;
        const gy = sampleTerrainY(x, z);
        if (gy < bandLo || gy > bandHi) continue;
        puffPos[placedPuffs * 3 + 0] = x;
        puffPos[placedPuffs * 3 + 1] = topY - 1.4 + rng() * 3.4;
        puffPos[placedPuffs * 3 + 2] = z;
        puffParams[placedPuffs * 4 + 0] = 20.0 + rng() * 28.0;
        puffParams[placedPuffs * 4 + 1] = 8.0 + rng() * 10.0;
        puffParams[placedPuffs * 4 + 2] = rng() * Math.PI * 2.0;
        puffParams[placedPuffs * 4 + 3] = rng();
        placedPuffs++;
      }

      puffPosAttr.needsUpdate = true;
      puffParamsAttr.needsUpdate = true;
      puffGeo.instanceCount = placedPuffs;
    }
    populateShorelinePuffs(ceilingTopY);

    const puffMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0.0 },
        uOpacity: { value: 0.0 },
        uCloudNoise: { value: cloudNoiseTex },
        uLitColor: { value: new THREE.Color('#ffffff') },
        uShadowColor: { value: new THREE.Color('#adc3dc') },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aInstPos;
        attribute vec4 aInstParams;
        uniform float uTime;
        varying vec2 vUv;
        varying float vSeed;
        varying float vDist;

        void main() {
          vUv = uv;
          vSeed = aInstParams.w;
          vec3 center = aInstPos;
          center.x += sin(uTime * 0.07 + aInstParams.z) * 5.0;
          center.z += cos(uTime * 0.055 + aInstParams.z) * 4.0;
          vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 worldPos = center
            + camRight * (position.x * aInstParams.x)
            + camUp * (position.y * aInstParams.y);
          vDist = length(worldPos - cameraPosition);
          gl_Position = projectionMatrix * viewMatrix * vec4(worldPos, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform vec3 uLitColor;
        uniform vec3 uShadowColor;
        varying vec2 vUv;
        varying float vSeed;
        varying float vDist;

        void main() {
          vec2 p = vUv - 0.5;
          float radial = smoothstep(0.50, 0.14, length(p * vec2(1.0, 1.25)));
          if (radial < 0.01) discard;
          vec2 uvA = vUv * 1.1 + vec2(vSeed, vSeed * 0.5) + vec2(uTime * 0.012, 0.0);
          float n = texture2D(uCloudNoise, uvA).r * 0.65 + texture2D(uCloudNoise, uvA * 2.1).g * 0.35;
          float mask = smoothstep(0.28, 0.74, n) * radial;
          float nearFade = smoothstep(5.0, 20.0, vDist);
          float alpha = mask * nearFade * uOpacity * 0.52;
          if (alpha < 0.005) discard;
          vec3 col = mix(uShadowColor, uLitColor, clamp(vUv.y * 0.85 + n * 0.25, 0.0, 1.0));
          gl_FragColor = vec4(col, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: true,
    });

    const puffMesh = new THREE.Mesh(puffGeo, puffMat);
    puffMesh.frustumCulled = false;
    puffMesh.renderOrder = 4;
    grp.add(puffMesh);

    function applyQuality(q) {
      const puffLimit = isMobile ? (q === 'low' ? 14 : 20) : (q === 'low' ? 24 : placedPuffs);
      puffGeo.instanceCount = Math.min(puffLimit, placedPuffs);
    }

    cloudsBelowCtrl = {
      group: grp,
      applyQuality,
      setCeiling(topY) {
        deckMat.uniforms.uBaseY.value = topY - 3.0;
        populateShorelinePuffs(topY);
        applyQuality(currentQuality);
      },
      update(w, submersion) {
        // Cross-fade deck out smoothly as camera dives beneath the cloud ceiling
        const deckFade = 1.0 - smoothstep(0.18, 0.78, submersion);
        const effAlpha = w * deckFade;
        const vis = effAlpha > 0.004;
        grp.visible = vis;
        if (!vis) return;

        deckMat.uniforms.uDrift.value.set(elapsed * 0.0062, elapsed * 0.0031);
        const sunXZLen = Math.hypot(sSunDir.x, sSunDir.z);
        deckMat.uniforms.uSunStepXZ.value.set(
          sunXZLen > 1e-4 ? sSunDir.x / sunXZLen : 0.7071,
          sunXZLen > 1e-4 ? sSunDir.z / sunXZLen : 0.7071
        );
        deckMat.uniforms.uOpacity.value = effAlpha;
        deckMat.uniforms.uLitColor.value.copy(sLitCol);
        deckMat.uniforms.uShadowColor.value.copy(sShadowCol);
        deckMat.uniforms.uHorizonColor.value.copy(sHorizonCol);
        deckMat.uniforms.uSunGlow.value.copy(sSunGlowCol);
        deckMat.uniforms.uSunDir.value.copy(sSunDir);

        puffMat.uniforms.uTime.value = elapsed;
        puffMat.uniforms.uOpacity.value = effAlpha;
        puffMat.uniforms.uLitColor.value.copy(sLitCol);
        puffMat.uniforms.uShadowColor.value.copy(sShadowCol);
      },
      dispose() {
        baseDeckGeo.dispose();
        deckMat.dispose();
        puffBaseGeo.dispose();
        puffGeo.dispose();
        puffMat.dispose();
      },
    };
    applyQuality(currentQuality);
    return cloudsBelowCtrl;
  }

  // -------------------------------------------------------------------------
  // Sub-effect C: SNOWFALL (3-tier camera-centered toroidal GPU snow + spindrift)
  // -------------------------------------------------------------------------
  function ensureSnowfall() {
    if (snowfallCtrl) return snowfallCtrl;
    const grp = new THREE.Group();
    grp.name = 'WeatherSnowfall';
    rootGroup.add(grp);

    const rng = mulberry32(73319);
    const tierDefs = isMobile
      ? [
          {
            box: [11, 7, 11],
            counts: { low: 900, normal: 1200, high: 1200 },
            worldSize: 0.24,
            minPx: 2.2,
            maxPx: 13.0,
            nearFade: [0.55, 1.6],
            fall: [0.58, 1.02],
            windMul: 1.0,
            alpha: 0.92,
          },
          {
            box: [30, 17.5, 30],
            counts: { low: 3200, normal: 4600, high: 4600 },
            worldSize: 0.26,
            minPx: 1.8,
            maxPx: 10.0,
            nearFade: [0.9, 2.25],
            fall: [0.58, 1.02],
            windMul: 1.0,
            alpha: 0.86,
          },
          {
            box: [70, 27.5, 70],
            counts: { low: 3200, normal: 4600, high: 4600 },
            worldSize: 0.29,
            minPx: 1.5,
            maxPx: 7.0,
            nearFade: [1.5, 4.0],
            fall: [0.58, 1.02],
            windMul: 1.0,
            alpha: 0.76,
          },
        ]
      : [
          {
            box: [11, 7, 11],
            counts: { low: 1500, normal: 2800, high: 3600 },
            worldSize: 0.21,
            minPx: 2.2,
            maxPx: 16.0,
            nearFade: [0.55, 1.6],
            fall: [0.58, 1.02],
            windMul: 1.0,
            alpha: 0.92,
          },
          {
            box: [30, 17.5, 30],
            counts: { low: 5500, normal: 12000, high: 16000 },
            worldSize: 0.24,
            minPx: 1.8,
            maxPx: 12.5,
            nearFade: [0.9, 2.25],
            fall: [0.58, 1.02],
            windMul: 1.0,
            alpha: 0.86,
          },
          {
            box: [70, 27.5, 70],
            counts: { low: 6000, normal: 14000, high: 20000 },
            worldSize: 0.26,
            minPx: 1.5,
            maxPx: 8.5,
            nearFade: [1.5, 4.0],
            fall: [0.58, 1.02],
            windMul: 1.0,
            alpha: 0.76,
          },
        ];

    const defaultDpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);
    const defaultViewportHalfH = (window.innerHeight || 800) * 0.5 * defaultDpr;

    const tiers = tierDefs.map((def) => {
      const maxCount = Math.max(def.counts.low, def.counts.normal, def.counts.high);
      const positions = new Float32Array(maxCount * 3);
      const params = new Float32Array(maxCount * 4); // fallSpeed, sizeScale, phase, alphaVar

      for (let i = 0; i < maxCount; i++) {
        positions[i * 3 + 0] = (rng() - 0.5) * def.box[0];
        positions[i * 3 + 1] = (rng() - 0.5) * def.box[1];
        positions[i * 3 + 2] = (rng() - 0.5) * def.box[2];
        params[i * 4 + 0] = def.fall[0] + rng() * (def.fall[1] - def.fall[0]);
        params[i * 4 + 1] = 0.72 + rng() * 0.68;
        params[i * 4 + 2] = rng() * Math.PI * 2.0;
        params[i * 4 + 3] = 0.70 + rng() * 0.30;
      }

      const geo = new THREE.BufferGeometry();
      geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
      geo.setAttribute('aParams', new THREE.BufferAttribute(params, 4));

      const mat = new THREE.ShaderMaterial({
        uniforms: {
          uTime: { value: 0.0 },
          uOpacity: { value: 0.0 },
          uCameraPos: { value: new THREE.Vector3() },
          uBoxSize: { value: new THREE.Vector3(def.box[0], def.box[1], def.box[2]) },
          uWind: { value: new THREE.Vector2(0.72 * def.windMul, 0.28 * def.windMul) },
          uWindOffset: { value: new THREE.Vector2(0.0, 0.0) },
          uFallOffset: { value: 0.0 },
          uWorldSize: { value: def.worldSize },
          uViewportHalfH: { value: defaultViewportHalfH },
          uSizeClamp: { value: new THREE.Vector2(def.minPx, def.maxPx) },
          uNearFade: { value: new THREE.Vector2(def.nearFade[0], def.nearFade[1]) },
          uTierAlpha: { value: def.alpha },
          uPixelRatio: { value: defaultDpr },
          uSnowColor: { value: new THREE.Color('#ffffff') },
        },
        vertexShader: /* glsl */ `
          attribute vec4 aParams;
          uniform float uTime;
          uniform vec3 uCameraPos;
          uniform vec3 uBoxSize;
          uniform vec2 uWind;
          uniform vec2 uWindOffset;
          uniform float uFallOffset;
          uniform float uWorldSize;
          uniform float uViewportHalfH;
          uniform vec2 uSizeClamp;
          uniform vec2 uNearFade;
          uniform float uPixelRatio;
          varying float vAlpha;
          varying vec2 vRot;

          void main() {
            float fallSpeed = aParams.x;
            float sizeScale = aParams.y;
            float phase = aParams.z;
            float alphaVar = aParams.w;

            // Gentle per-flake tumbling rotation computed once per vertex (0 frag trig)
            float rot = phase + uTime * (0.35 + 0.55 * alphaVar);
            vRot = vec2(cos(rot), sin(rot));

            // Steady 3D world-space wind drift in compact close-to-camera boxes
            // wrapped at full uCameraPos so flying forward/backward passes through flakes quickly
            float flutterX = sin(uTime * 0.65 + phase) * 0.20;
            float flutterZ = cos(uTime * 0.55 + phase * 1.2) * 0.16;
            float gustSway = sin(uTime * 0.35 + (position.x * 0.08 + position.z * 0.06)) * 0.45;

            vec3 p = position;
            p.x += uWindOffset.x + flutterX + gustSway;
            p.y -= fallSpeed * uFallOffset;
            p.z += uWindOffset.y + flutterZ + gustSway * 0.38;

            // Toroidal wrap around full camera position for strong 3D fly-through parallax
            vec3 halfBox = uBoxSize * 0.5;
            vec3 rel = mod(p - uCameraPos + halfBox, uBoxSize) - halfBox;
            vec3 worldPos = uCameraPos + rel;

            vec4 mvPos = viewMatrix * vec4(worldPos, 1.0);
            gl_Position = projectionMatrix * mvPos;

            float distCam = length(rel);
            vec3 normRel = abs(rel) / uBoxSize;
            float boxEdge = smoothstep(0.50, 0.36, max(normRel.x, max(normRel.y, normRel.z)));
            float nearFade = smoothstep(uNearFade.x, uNearFade.y, distCam);
            vAlpha = alphaVar * boxEdge * nearFade;

            // True world-space perspective scaling matching Three.js PointsMaterial
            float ptSize = (uWorldSize * sizeScale * uViewportHalfH) / max(-mvPos.z, 0.5);
            gl_PointSize = clamp(ptSize, uSizeClamp.x * uPixelRatio, uSizeClamp.y * uPixelRatio);
          }
        `,
        fragmentShader: /* glsl */ `
          uniform vec3 uSnowColor;
          uniform float uOpacity;
          uniform float uTierAlpha;
          varying float vAlpha;
          varying vec2 vRot;

          void main() {
            // Procedural blurry rotated square inscribed safely inside gl_PointCoord (0.35 < 0.5/sqrt(2))
            vec2 p = gl_PointCoord - 0.5;
            vec2 q = vec2(vRot.x * p.x - vRot.y * p.y, vRot.y * p.x + vRot.x * p.y);
            float d = max(abs(q.x), abs(q.y));
            float shape = smoothstep(0.35, 0.12, d);
            float a = shape * vAlpha * uTierAlpha * uOpacity;
            if (a < 0.01) discard;
            gl_FragColor = vec4(uSnowColor, a);
          }
        `,
        transparent: true,
        depthWrite: false,
        depthTest: true,
        blending: THREE.NormalBlending,
      });

      const pts = new THREE.Points(geo, mat);
      pts.frustumCulled = false;
      pts.renderOrder = 6;
      grp.add(pts);
      return { def, geo, mat, pts };
    });

    // Lightweight ridge spindrift wisps (fast wind-driven snow mist ribbons)
    const maxWisps = isMobile ? 14 : 28;
    const wQuad = new THREE.PlaneGeometry(1, 1);
    const wGeo = new THREE.InstancedBufferGeometry();
    wGeo.index = wQuad.index;
    wGeo.setAttribute('position', wQuad.getAttribute('position'));
    wGeo.setAttribute('uv', wQuad.getAttribute('uv'));

    const wPos = new Float32Array(maxWisps * 3);
    const wParams = new Float32Array(maxWisps * 4); // scaleW, scaleH, phase, speed
    for (let i = 0; i < maxWisps; i++) {
      const x = (rng() - 0.5) * widthU * 0.78;
      const z = (rng() - 0.5) * heightU * 0.78;
      const gy = sampleTerrainY(x, z);
      wPos[i * 3 + 0] = x;
      wPos[i * 3 + 1] = gy + 1.5 + rng() * 5.0;
      wPos[i * 3 + 2] = z;
      wParams[i * 4 + 0] = 24.0 + rng() * 26.0;
      wParams[i * 4 + 1] = 7.0 + rng() * 7.0;
      wParams[i * 4 + 2] = rng() * Math.PI * 2.0;
      wParams[i * 4 + 3] = 0.28 + rng() * 0.26;
    }
    wGeo.setAttribute('aInstPos', new THREE.InstancedBufferAttribute(wPos, 3));
    wGeo.setAttribute('aInstParams', new THREE.InstancedBufferAttribute(wParams, 4));
    wGeo.instanceCount = maxWisps;

    const wMat = new THREE.ShaderMaterial({
      uniforms: {
        uTime: { value: 0.0 },
        uOpacity: { value: 0.0 },
        uCloudNoise: { value: cloudNoiseTex },
        uFogColor: { value: new THREE.Color('#dce6f0') },
        uWindDir: { value: new THREE.Vector2(0.93, 0.36) },
      },
      vertexShader: /* glsl */ `
        attribute vec3 aInstPos;
        attribute vec4 aInstParams;
        uniform float uTime;
        uniform vec2 uWindDir;
        varying vec2 vUv;
        varying float vDist;
        varying float vPhase;
        void main() {
          vUv = uv;
          vPhase = aInstParams.z;
          vec3 center = aInstPos;
          float sway = sin(uTime * aInstParams.w + aInstParams.z) * 18.0;
          center.x += uWindDir.x * sway;
          center.z += uWindDir.y * sway;
          vec3 camRight = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]);
          vec3 camUp = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
          vec3 wp = center + camRight * (position.x * aInstParams.x) + camUp * (position.y * aInstParams.y);
          vDist = length(wp - cameraPosition);
          gl_Position = projectionMatrix * viewMatrix * vec4(wp, 1.0);
        }
      `,
      fragmentShader: /* glsl */ `
        uniform float uTime;
        uniform float uOpacity;
        uniform sampler2D uCloudNoise;
        uniform vec3 uFogColor;
        varying vec2 vUv;
        varying float vDist;
        varying float vPhase;
        void main() {
          float rad = smoothstep(0.50, 0.14, length((vUv - 0.5) * vec2(1.0, 1.35)));
          if (rad < 0.01) discard;
          vec2 nUv = vUv * vec2(1.4, 1.0) + vec2(uTime * 0.10 + vPhase, uTime * 0.02);
          float n = texture2D(uCloudNoise, nUv).b;
          float nearFade = smoothstep(5.0, 20.0, vDist);
          float alpha = rad * smoothstep(0.30, 0.80, n) * nearFade * uOpacity * 0.22;
          if (alpha < 0.005) discard;
          gl_FragColor = vec4(uFogColor * 1.02, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      depthTest: true,
    });
    const wMesh = new THREE.Mesh(wGeo, wMat);
    wMesh.frustumCulled = false;
    wMesh.renderOrder = 4;
    grp.add(wMesh);

    snowfallCtrl = {
      group: grp,
      applyQuality(q) {
        const key = q === 'high' ? 'high' : q === 'low' ? 'low' : 'normal';
        for (const t of tiers) {
          t.geo.setDrawRange(0, t.def.counts[key]);
        }
        wGeo.instanceCount = isMobile ? (q === 'low' ? 10 : 14) : (q === 'low' ? 16 : maxWisps);
      },
      getActivePoints() {
        const key = currentQuality === 'high' ? 'high' : currentQuality === 'low' ? 'low' : 'normal';
        let sum = 0;
        for (const t of tiers) sum += t.def.counts[key];
        return sum;
      },
      update(w, camera, viewportHalfH, stepDt = 0.016) {
        const vis = w > 0.004;
        grp.visible = vis;
        if (!vis) return;

        const tgtWX = hasWindOverride ? sWindOverride.x : 0.72;
        const tgtWZ = hasWindOverride ? sWindOverride.z : 0.28;
        const tgtFall = hasWindOverride ? sWindOverride.fallScale : 1.0;
        const lerpA = Math.min(1.0, stepDt * 4.5);
        curWindX += (tgtWX - curWindX) * lerpA;
        curWindZ += (tgtWZ - curWindZ) * lerpA;
        curFallScale += (tgtFall - curFallScale) * lerpA;
        snowWindOffX += curWindX * stepDt;
        snowWindOffZ += curWindZ * stepDt;
        snowFallOff += curFallScale * stepDt;

        const wLen = Math.hypot(curWindX, curWindZ);
        if (wLen > 0.01) {
          wMat.uniforms.uWindDir.value.set(curWindX / wLen, curWindZ / wLen);
        } else {
          wMat.uniforms.uWindDir.value.set(0.93, 0.36);
        }

        for (const t of tiers) {
          t.mat.uniforms.uTime.value = elapsed;
          t.mat.uniforms.uOpacity.value = w;
          t.mat.uniforms.uCameraPos.value.copy(camera.position);
          t.mat.uniforms.uWindOffset.value.set(
            snowWindOffX * t.def.windMul,
            snowWindOffZ * t.def.windMul
          );
          t.mat.uniforms.uFallOffset.value = snowFallOff;
          if (Number.isFinite(viewportHalfH) && viewportHalfH > 1.0) {
            t.mat.uniforms.uViewportHalfH.value = viewportHalfH;
          }
          t.mat.uniforms.uSnowColor.value.copy(sSnowCol);
        }
        wMat.uniforms.uTime.value = elapsed;
        wMat.uniforms.uOpacity.value = w;
        wMat.uniforms.uFogColor.value.copy(sFogCol);
      },
      dispose() {
        for (const t of tiers) {
          t.geo.dispose();
          t.mat.dispose();
        }
        wQuad.dispose();
        wGeo.dispose();
        wMat.dispose();
      },
    };
    snowfallCtrl.applyQuality(currentQuality);
    return snowfallCtrl;
  }

  function setWeather(mode) {
    const next = WEATHER_MODES.includes(mode) ? mode : 'clear';
    targetMode = next;
    if (next === 'foggy') ensureFoggy();
    else if (next === 'clouds_below') ensureCloudsBelow();
    else if (next === 'snowfall') ensureSnowfall();
  }

  function setQuality(q) {
    currentQuality = q === 'high' ? 'high' : q === 'low' ? 'low' : 'normal';
    if (foggyCtrl) foggyCtrl.applyQuality(currentQuality);
    if (cloudsBelowCtrl) cloudsBelowCtrl.applyQuality(currentQuality);
    if (snowfallCtrl) snowfallCtrl.applyQuality(currentQuality);
  }

  function setCeilingMeters(meters) {
    if (!Number.isFinite(meters)) return;
    ceilingMeters = meters;
    ceilingTopY = (ceilingMeters - Z_REF_M) * UNIT_PER_M;
    if (cloudsBelowCtrl) cloudsBelowCtrl.setCeiling(ceilingTopY);
  }

  function update(dt, { camera, tod, baseFogDensity = 0.00112, viewportHalfH, outAtmoMod }) {
    const clampedDt = Math.min(Math.max(dt, 0.0), 0.1);
    elapsed += clampedDt;

    // Smoothly approach target mode weights
    const k = 1.0 - Math.exp(-clampedDt / TRANSITION_TAU_S);
    for (const key of ACTIVE_WEATHER_KEYS) {
      const goal = targetMode === key ? 1.0 : 0.0;
      weights[key] += (goal - weights[key]) * k;
      if (goal === 0.0 && weights[key] < 0.003) weights[key] = 0.0;
      if (goal === 1.0 && weights[key] > 0.997) weights[key] = 1.0;
    }

    const wFog = weights.foggy;
    const wBelow = weights.clouds_below;
    const wSnow = weights.snowfall;
    const totalW = Math.min(1.0, wFog + wBelow + wSnow);

    // Track dominant active preset for horizonAtmosphere blending
    if (wFog >= wBelow && wFog >= wSnow && wFog > 0.003) activeSubMode = 'foggy';
    else if (wBelow >= wFog && wBelow >= wSnow && wBelow > 0.003) activeSubMode = 'clouds_below';
    else if (wSnow > 0.003) activeSubMode = 'snowfall';
    else activeSubMode = 'clear';

    // Derive weather palette from live time-of-day state
    if (tod) {
      sSunDir.copy(tod.sunDir).normalize();
      sHorizonCol.copy(tod.horizonColor);
      sFogCol.copy(tod.fogColor);
      // Slight overcast cool-bright lift for sunlit alpine mist/cloud tops
      const dayVis = smoothstep(0.25, 1.8, tod.sunIntensity);
      const dayGlow = smoothstep(0.15, 1.5, tod.sunIntensity);
      sSunGlowCol.copy(tod.sunGlowColor).multiplyScalar(0.25 + 0.75 * dayGlow);
      sTmpCol.setRGB(0.95, 0.97, 1.0);
      sLitCol.copy(tod.snowColor).lerp(sTmpCol, 0.42 * dayVis);
      sShadowCol.copy(tod.hemiSkyColor).lerp(tod.fogColor, 0.48).multiplyScalar(0.76 + 0.14 * dayVis);
      // Match clear-weather bright snow flake tint so flakes read boldly against slopes & trees
      sSnowCol.copy(tod.snowColor);
    }

    const camDist = camera.position.distanceTo(mountCenter);
    lastCamDist = camDist;

    // Cloud-deck submersion (0 above ~1085 m, 1 below ~1005 m for 1050 m ceiling)
    const submersion =
      wBelow > 0.003
        ? smoothstep(ceilingTopY + 3.5, ceilingTopY - 4.5, camera.position.y)
        : 0.0;
    lastSubmersion = submersion;

    // Update lazy sub-effects
    if (foggyCtrl) foggyCtrl.update(wFog, camDist);
    if (cloudsBelowCtrl) cloudsBelowCtrl.update(wBelow, submersion);
    if (snowfallCtrl) snowfallCtrl.update(wSnow, camera, viewportHalfH, clampedDt);

    // Combine normalized atmosphere modulation into reusable scratch object
    const fogTargetDensity = FOGGY_DENSITY;
    const belowTargetDensity = THREE.MathUtils.lerp(baseFogDensity, CLOUDS_BELOW_FOG_DENSITY, submersion);
    const snowTargetDensity = SNOWFALL_FOG_DENSITY;

    // Effective blend starts at clear baseline
    let effFog = baseFogDensity;
    let effOvercast = 0.0;
    let effSunScale = 1.0;
    let effHemiScale = 1.0;
    let effFillScale = 1.0;
    let effShadowScale = 1.0;
    let effClearSnowScale = 1.0;
    let effClearMistScale = 1.0;

    if (totalW > 0.0001) {
      effFog +=
        (fogTargetDensity - baseFogDensity) * wFog +
        (belowTargetDensity - baseFogDensity) * wBelow +
        (snowTargetDensity - baseFogDensity) * wSnow;

      effOvercast = THREE.MathUtils.clamp(
        0.86 * wFog + 0.92 * submersion * wBelow + 0.80 * wSnow,
        0.0,
        1.0
      );
      effSunScale = THREE.MathUtils.clamp(
        1.0 - 0.66 * wFog - 0.72 * submersion * wBelow - 0.65 * wSnow,
        0.22,
        1.0
      );
      effHemiScale = 1.0 + 0.18 * wFog + 0.22 * submersion * wBelow + 0.18 * wSnow;
      effFillScale = 1.0 + 0.16 * wFog + 0.18 * submersion * wBelow + 0.14 * wSnow;
      effShadowScale = THREE.MathUtils.clamp(
        1.0 - 0.76 * wFog - 0.80 * submersion * wBelow - 0.75 * wSnow,
        0.18,
        1.0
      );
      effClearSnowScale = THREE.MathUtils.clamp(1.0 - wSnow, 0.0, 1.0);
      effClearMistScale = THREE.MathUtils.clamp(1.0 - wBelow * (1.0 - submersion), 0.0, 1.0);
    }

    if (outAtmoMod) {
      outAtmoMod.active = totalW > 0.002;
      outAtmoMod.totalBlend = totalW;
      outAtmoMod.fogDensity = effFog;
      outAtmoMod.overcast = effOvercast;
      outAtmoMod.sunScale = effSunScale;
      outAtmoMod.hemiScale = effHemiScale;
      outAtmoMod.fillScale = effFillScale;
      outAtmoMod.shadowScale = effShadowScale;
      outAtmoMod.clearSnowScale = effClearSnowScale;
      outAtmoMod.clearMistScale = effClearMistScale;
      outAtmoMod.horizonPreset = activeSubMode;
      outAtmoMod.horizonBlend =
        activeSubMode === 'foggy'
          ? wFog
          : activeSubMode === 'clouds_below'
            ? wBelow
            : activeSubMode === 'snowfall'
              ? wSnow
              : 0.0;
      outAtmoMod.horizonValleyBaseY =
        activeSubMode === 'clouds_below' ? ceilingTopY - 1.5 : null;
      const snowBlurW = 0.5 * wSnow;
      const blurW = wFog + snowBlurW;
      outAtmoMod.fogBlurStrength = THREE.MathUtils.clamp(blurW, 0.0, 1.0);
      if (blurW > 0.001) {
        outAtmoMod.fogBlurNear =
          (FOGGY_BLUR_NEAR_U * wFog + SNOWFALL_BLUR_NEAR_U * snowBlurW) / blurW;
        outAtmoMod.fogBlurFar =
          (FOGGY_BLUR_FAR_U * wFog + SNOWFALL_BLUR_FAR_U * snowBlurW) / blurW;
      } else {
        outAtmoMod.fogBlurNear = FOGGY_BLUR_NEAR_U;
        outAtmoMod.fogBlurFar = FOGGY_BLUR_FAR_U;
      }
    }
  }

  function getState() {
    return {
      loaded: true,
      mode: targetMode,
      activeSubMode,
      quality: currentQuality,
      weights: {
        foggy: Number(weights.foggy.toFixed(3)),
        clouds_below: Number(weights.clouds_below.toFixed(3)),
        snowfall: Number(weights.snowfall.toFixed(3)),
      },
      submersion: Number(lastSubmersion.toFixed(3)),
      ceilingM: ceilingMeters,
      ceilingTopY: Number(ceilingTopY.toFixed(2)),
      camDist: Number(lastCamDist.toFixed(1)),
      snowPointsActive: snowfallCtrl ? snowfallCtrl.getActivePoints() : 0,
    };
  }

  function dispose() {
    if (foggyCtrl) foggyCtrl.dispose();
    if (cloudsBelowCtrl) cloudsBelowCtrl.dispose();
    if (snowfallCtrl) snowfallCtrl.dispose();
    cloudNoiseTex.dispose();
    terrainHeightTex.dispose();
    if (rootGroup.parent) rootGroup.parent.remove(rootGroup);
  }

  return {
    group: rootGroup,
    setWeather,
    setWindOverride,
    setQuality,
    setCeilingMeters,
    update,
    getState,
    dispose,
  };
}
