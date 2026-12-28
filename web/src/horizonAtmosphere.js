import * as THREE from 'three';

/**
 * Shared GLSL uniform declarations for outer horizon atmospheric perspective,
 * valley height fog, far-rim sky melt, and Map Mode cartographic wash.
 * All uniforms use the `uAtmo` prefix to avoid collisions with Three.js chunks
 * or material-local uniforms (e.g. `uSunDir` in `horizonTrees.js`).
 */
export const HORIZON_ATMO_UNIFORMS_GLSL = /* glsl */ `
uniform vec2 uAtmoCoreHalf;
uniform vec3 uAtmoHazeNear;
uniform vec3 uAtmoHazeMid;
uniform vec3 uAtmoHazeFar;
uniform vec3 uAtmoMapWashCol;
uniform vec3 uAtmoSunDir;
uniform vec3 uAtmoSunGlow;
uniform float uAtmoSunGlowStr;
uniform float uAtmoValleyBaseY;
uniform float uAtmoValleyFalloff;
uniform float uAtmoValleyDensity;
uniform float uAtmoMidHazeMax;
uniform float uAtmoNormalFlatten;
uniform float uAtmoMapWash;
uniform float uAtmoTreeHazeScale;
uniform float uAtmoFakeForest;
uniform vec3 uAtmoLightDir;
`;

/**
 * Shared GLSL functions for organic rounded-box border distance and layered
 * horizon atmosphere (base FogExp2 continuity + safe analytical Inigo Quilez
 * exponential valley height fog + 3-stop Firewatch tonal ramp + Mie sun glow
 * + top-down/Map Mode cartographic wash).
 *
 * Must be invoked after tone mapping / color space encoding to match Three.js
 * `MeshStandardMaterial`'s `#include <fog_fragment>` stage and `createWinterSkyDome`.
 */
export const HORIZON_ATMO_COMMON_GLSL = /* glsl */ `
float computeHorizonBorderDist(vec2 worldXZ, vec2 coreHalf) {
  vec2 q = abs(worldXZ) - (coreHalf - vec2(26.0));
  float sdBox = length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - 26.0;
  float warp = (sin(worldXZ.x * 0.017 + worldXZ.y * 0.011) * 0.6
              + cos(worldXZ.x * 0.009 - worldXZ.y * 0.021)) * 16.0;
  return max(0.0, sdBox + warp * smoothstep(0.0, 50.0, sdBox));
}

vec3 applyHorizonAtmosphere(
  vec3 col,
  vec3 worldPos,
  vec3 camPos,
  float fogDepth,
  vec3 baseFogCol,
  float baseFogDensity,
  float borderDist,
  float hazeScale
) {
  vec3 rayVec = worldPos - camPos;
  float dRay = length(rayVec);
  vec3 rayDir = rayVec / max(dRay, 0.001);

  // Base Three.js FogExp2 (continuous with terrain_hi at borderDist == 0)
  float baseFog = 1.0 - exp(-baseFogDensity * baseFogDensity * fogDepth * fogDepth);

  // Overflow-proof & division-by-zero-safe analytical Inigo Quilez exponential height fog
  float outerMask = smoothstep(0.0, 75.0, borderDist);
  float sideView = 1.0 - smoothstep(0.62, 0.90, abs(rayDir.y));
  float hA = max(camPos.y - uAtmoValleyBaseY, -4.0);
  float hB = max(worldPos.y - uAtmoValleyBaseY, -4.0);
  float eA = exp(-uAtmoValleyFalloff * hA);
  float eB = exp(-uAtmoValleyFalloff * hB);
  float dy = worldPos.y - camPos.y;
  float avgExp = (abs(dy) < 0.05)
    ? 0.5 * (eA + eB)
    : (eA - eB) / (uAtmoValleyFalloff * dy);
  float valleyOd = uAtmoValleyDensity * dRay * max(avgExp, 0.0);
  float valleyFog = clamp((1.0 - exp(-valleyOd)) * outerMask * sideView * hazeScale, 0.0, 1.0);

  // Mid-range silhouette haze + far-rim sky melt (attenuated in Map Mode so top-down slopes stay matched)
  float midHaze = clamp(smoothstep(0.0, 380.0, borderDist) * uAtmoMidHazeMax * hazeScale * (1.0 - uAtmoMapWash), 0.0, 1.0);
  float farRim = smoothstep(540.0, 960.0, borderDist);
  float farRimFade = farRim * farRim;
  float atmoT = 1.0 - (1.0 - baseFog) * (1.0 - valleyFog) * (1.0 - midHaze);
  atmoT = clamp(max(atmoT, farRimFade * (1.0 - uAtmoMapWash)), 0.0, 1.0);

  // Firewatch 3-stop tonal ramp + bounded Mie forward sun tint
  float depthRamp = clamp(borderDist / 900.0, 0.0, 1.0);
  vec3 hazeCol = mix(uAtmoHazeNear, uAtmoHazeMid, smoothstep(0.0, 0.45, depthRamp));
  hazeCol = mix(hazeCol, uAtmoHazeFar, smoothstep(0.42, 0.96, depthRamp));
  float sunDot = max(dot(rayDir, uAtmoSunDir), 0.0);
  float s2 = sunDot * sunDot;
  float mie = s2 * s2 * s2;
  float sunTint = clamp(mie * uAtmoSunGlowStr * smoothstep(0.08, 0.70, atmoT) * (1.0 - farRimFade * 0.45), 0.0, 0.32);
  hazeCol = mix(hazeCol, uAtmoSunGlow, sunTint);

  // Near borderDist == 0, smoothly blend baseFogCol -> hazeCol so terrain_hi seam has zero hue step
  vec3 effHazeCol = mix(baseFogCol, hazeCol, smoothstep(0.0, 85.0, borderDist));
  vec3 outCol = mix(col, effHazeCol, atmoT);

  // Scenario 1: Top-down & Map Mode cartographic wash
  float topDownAssist = smoothstep(0.55, 0.86, abs(rayDir.y)) * smoothstep(200.0, 360.0, dRay) * 0.56;
  float washStrength = clamp(max(uAtmoMapWash, topDownAssist), 0.0, 1.0);
  if (washStrength > 0.001) {
    float washMask = smoothstep(75.0, 380.0, borderDist);
    float washAmt = washMask * (0.48 + 0.32 * farRimFade) * washStrength;
    outCol = mix(outCol, uAtmoMapWashCol, washAmt);
  }
  return outCol;
}
`;

function desaturateInto(src, amount, out) {
  const luma = 0.2126 * src.r + 0.7152 * src.g + 0.0722 * src.b;
  out.setRGB(
    src.r + (luma - src.r) * amount,
    src.g + (luma - src.g) * amount,
    src.b + (luma - src.b) * amount
  );
  return out;
}

const WEATHER_PRESETS = {
  clear: {
    valleyBaseY: 5.5,
    valleyFalloff: 0.048,
    valleyDensityLow: 0.0038,
    valleyDensityHigh: 0.0028,
    midHazeLow: 0.72,
    midHazeHigh: 0.54,
    normalFlattenLow: 0.80,
    normalFlattenHigh: 0.60,
    treeHazeScale: 0.84,
  },
  foggy: {
    valleyBaseY: 45.0,
    valleyFalloff: 0.022,
    valleyDensityLow: 0.0095,
    valleyDensityHigh: 0.0085,
    midHazeLow: 0.96,
    midHazeHigh: 0.92,
    normalFlattenLow: 0.92,
    normalFlattenHigh: 0.85,
    treeHazeScale: 1.0,
  },
  clouds_below: {
    valleyBaseY: 40.5,
    valleyFalloff: 0.14,
    valleyDensityLow: 0.022,
    valleyDensityHigh: 0.020,
    midHazeLow: 0.78,
    midHazeHigh: 0.62,
    normalFlattenLow: 0.84,
    normalFlattenHigh: 0.68,
    treeHazeScale: 0.92,
  },
  snowfall: {
    valleyBaseY: 36.0,
    valleyFalloff: 0.026,
    valleyDensityLow: 0.0085,
    valleyDensityHigh: 0.0075,
    midHazeLow: 0.92,
    midHazeHigh: 0.86,
    normalFlattenLow: 0.88,
    normalFlattenHigh: 0.78,
    treeHazeScale: 0.96,
  },
};

function smoothstep(e0, e1, x) {
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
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

const PENTAGON_APOTHEM_RATIO = Math.cos(Math.PI / 5); // 0.809017
const POISSON_TARGET_TREES = 460;

function splatPentagonAt(data, size, cx, cy, R, seedBase) {
  const h4 = tileHash(seedBase, 17, 431);
  const h5 = tileHash(seedBase, 29, 541);
  const inR = R * PENTAGON_APOTHEM_RATIO;
  const rot = h4 * Math.PI * 2.0;

  const nx = new Float32Array(5);
  const ny = new Float32Array(5);
  for (let s = 0; s < 5; s++) {
    const a = rot + (s * Math.PI * 2.0) / 5.0;
    nx[s] = Math.cos(a);
    ny[s] = Math.sin(a);
  }

  const xMin = Math.floor(cx - R - 1.0);
  const xMax = Math.ceil(cx + R + 1.0);
  const yMin = Math.floor(cy - R - 1.0);
  const yMax = Math.ceil(cy + R + 1.0);
  const treeTone = 0.20 + 0.78 * h5;

  for (let py = yMin; py <= yMax; py++) {
    const dy = py + 0.5 - cy;
    const wy = ((py % size) + size) % size;
    const sy = wy >> 1;
    const rowOff = wy * size;
    for (let px = xMin; px <= xMax; px++) {
      const dx = px + 0.5 - cx;
      let maxDot = -1e9;
      let bestS = 0;
      for (let s = 0; s < 5; s++) {
        const dot = dx * nx[s] + dy * ny[s];
        if (dot > maxDot) {
          maxDot = dot;
          bestS = s;
        }
      }
      const sdf = maxDot - inR;
      if (sdf > 0.75) continue;

      const cov = THREE.MathUtils.clamp(0.5 - sdf * 0.95, 0.0, 1.0);
      const wx = ((px % size) + size) % size;
      const off = (rowOff + wx) * 4;
      const covByte = Math.round(cov * 255);
      if (covByte <= data[off + 0]) continue;

      const crownY = THREE.MathUtils.clamp(1.0 - maxDot / inR, 0.0, 1.0);
      const sx = wx >> 1;
      const sh = tileHash(sx + seedBase * 19, sy + seedBase * 31, 613);
      const snowThresh = crownY > 0.78 ? 0.34 : 0.80 - 0.38 * crownY;
      const isSnow = sh > snowThresh ? 1.0 : 0.0;
      const snowAlpha = 0.78 + 0.22 * tileHash(sx, sy, 733);

      const facetDir = 0.5 + 0.5 * (nx[bestS] * 0.65 + ny[bestS] * 0.76);
      const facetShade = THREE.MathUtils.clamp(facetDir * 0.82 + treeTone * 0.18, 0.0, 1.0);

      data[off + 0] = covByte;
      data[off + 1] = Math.round(isSnow * snowAlpha * 255);
      data[off + 3] = Math.round(facetShade * 255);
    }
  }
}

/**
 * Generates a deterministic toroidally seamless 512x512 mipmapped canopy texture:
 * - R: crisp Poisson-scattered rotated 5-sided spruce pentagon mask (zero lattice/moiré)
 * - G: crisp 2x2 px white snow-square speckles denser toward crown apex
 * - B: 3-octave periodic macro noise (upsampled from 64x64) for forest patches & clearings
 * - A: flat 5-facet directional shading + per-tree tone jitter (no dark outlines)
 */
export function createHorizonCanopyTexture(size = 512) {
  const data = new Uint8Array(size * size * 4);
  const macroRes = 64;
  const macroGrid = new Float32Array(macroRes * macroRes);
  for (let my = 0; my < macroRes; my++) {
    const v = (my + 0.5) / macroRes;
    for (let mx = 0; mx < macroRes; mx++) {
      const u = (mx + 0.5) / macroRes;
      macroGrid[my * macroRes + mx] =
        periodicValueNoise(u, v, 4, 307) * 0.55 +
        periodicValueNoise(u, v, 8, 419) * 0.30 +
        periodicValueNoise(u, v, 16, 523) * 0.15;
    }
  }

  const scale = macroRes / size;
  for (let py = 0; py < size; py++) {
    const fy = (py + 0.5) * scale - 0.5;
    const iy = Math.floor(fy);
    const ty = fy - iy;
    const y0 = ((iy % macroRes) + macroRes) % macroRes;
    const y1 = (y0 + 1) % macroRes;
    const row0 = y0 * macroRes;
    const row1 = y1 * macroRes;
    const outRow = py * size;
    for (let px = 0; px < size; px++) {
      const fx = (px + 0.5) * scale - 0.5;
      const ix = Math.floor(fx);
      const tx = fx - ix;
      const x0 = ((ix % macroRes) + macroRes) % macroRes;
      const x1 = (x0 + 1) % macroRes;
      const top = macroGrid[row0 + x0] + (macroGrid[row0 + x1] - macroGrid[row0 + x0]) * tx;
      const bot = macroGrid[row1 + x0] + (macroGrid[row1 + x1] - macroGrid[row1 + x0]) * tx;
      const m = top + (bot - top) * ty;
      const off = (outRow + px) * 4;
      data[off + 2] = Math.round(THREE.MathUtils.clamp(m, 0.0, 1.0) * 255);
      data[off + 3] = 128;
    }
  }

  // Toroidal Poisson-like dart throwing for organic non-overlapping pentagons (zero diagonal moiré)
  const placedX = [];
  const placedY = [];
  const placedR = [];
  const maxAttempts = POISSON_TARGET_TREES * 18;
  const half = size * 0.5;
  for (let attempt = 0; attempt < maxAttempts && placedX.length < POISSON_TARGET_TREES; attempt++) {
    const cx = tileHash(attempt, 3, 907) * size;
    const cy = tileHash(attempt, 7, 991) * size;
    const R = 7.2 + tileHash(attempt, 13, 1031) * 4.6; // 7.2..11.8 px -> [0.385u..0.631u] at 0.0365 tile scale
    let ok = true;
    for (let j = 0; j < placedX.length; j++) {
      let dx = Math.abs(cx - placedX[j]);
      let dy = Math.abs(cy - placedY[j]);
      if (dx > half) dx = size - dx;
      if (dy > half) dy = size - dy;
      const minD = (R + placedR[j]) * 0.84 + 0.8;
      if (dx * dx + dy * dy < minD * minD) {
        ok = false;
        break;
      }
    }
    if (!ok) continue;
    placedX.push(cx);
    placedY.push(cy);
    placedR.push(R);
    splatPentagonAt(data, size, cx, cy, R, placedX.length);
  }

  const tex = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = true;
  tex.anisotropy = 4;
  tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Owns shared live uniforms driving outer-horizon atmospheric perspective
 * across `horMesh` and `horizonTrees` with zero per-frame allocations.
 */
export function createHorizonAtmosphere({ widthU, heightU }) {
  const canopyTex = createHorizonCanopyTexture(512);
  const uniforms = {
    uAtmoCoreHalf: { value: new THREE.Vector2(widthU * 0.5, heightU * 0.5) },
    uAtmoHazeNear: { value: new THREE.Color('#c5ccd4') },
    uAtmoHazeMid: { value: new THREE.Color('#ccd4dd') },
    uAtmoHazeFar: { value: new THREE.Color('#d2dce6') },
    uAtmoMapWashCol: { value: new THREE.Color('#d5dce4') },
    uAtmoSunDir: { value: new THREE.Vector3(0.4, 0.4, 0.8).normalize() },
    uAtmoSunGlow: { value: new THREE.Color('#fff5df') },
    uAtmoSunGlowStr: { value: 0.12 },
    uAtmoValleyBaseY: { value: WEATHER_PRESETS.clear.valleyBaseY },
    uAtmoValleyFalloff: { value: WEATHER_PRESETS.clear.valleyFalloff },
    uAtmoValleyDensity: { value: WEATHER_PRESETS.clear.valleyDensityLow },
    uAtmoMidHazeMax: { value: WEATHER_PRESETS.clear.midHazeLow },
    uAtmoNormalFlatten: { value: WEATHER_PRESETS.clear.normalFlattenLow },
    uAtmoMapWash: { value: 0.0 },
    uAtmoTreeHazeScale: { value: WEATHER_PRESETS.clear.treeHazeScale },
    uAtmoFakeForest: { value: 1.0 },
    uAtmoCanopyTex: { value: canopyTex },
    uAtmoLightDir: { value: new THREE.Vector3(0.4, 0.8, 0.4).normalize() },
  };

  const sBaseMist = new THREE.Color();
  const sHorMist = new THREE.Color();
  const sMapMist = new THREE.Color();
  const sMapHorMist = new THREE.Color();
  const sNeutralLift = new THREE.Color('#dce1e8');
  let activePreset = WEATHER_PRESETS.clear;
  let activePresetName = 'clear';
  let activeBlendT = 0.0;
  let activeValleyBaseYOverride = null;
  let activeQuality = 'normal';

  function applyPresetAndQuality() {
    const isHigh = activeQuality === 'high';
    const base = WEATHER_PRESETS.clear;
    const dst = activePreset;
    const t = activeBlendT;
    const targetValleyY =
      activeValleyBaseYOverride !== null && Number.isFinite(activeValleyBaseYOverride)
        ? activeValleyBaseYOverride
        : dst.valleyBaseY;
    uniforms.uAtmoValleyBaseY.value = THREE.MathUtils.lerp(base.valleyBaseY, targetValleyY, t);
    uniforms.uAtmoValleyFalloff.value = THREE.MathUtils.lerp(base.valleyFalloff, dst.valleyFalloff, t);
    uniforms.uAtmoValleyDensity.value = THREE.MathUtils.lerp(
      isHigh ? base.valleyDensityHigh : base.valleyDensityLow,
      isHigh ? dst.valleyDensityHigh : dst.valleyDensityLow,
      t
    );
    uniforms.uAtmoMidHazeMax.value = THREE.MathUtils.lerp(
      isHigh ? base.midHazeHigh : base.midHazeLow,
      isHigh ? dst.midHazeHigh : dst.midHazeLow,
      t
    );
    uniforms.uAtmoNormalFlatten.value = THREE.MathUtils.lerp(
      isHigh ? base.normalFlattenHigh : base.normalFlattenLow,
      isHigh ? dst.normalFlattenHigh : dst.normalFlattenLow,
      t
    );
    uniforms.uAtmoTreeHazeScale.value = THREE.MathUtils.lerp(base.treeHazeScale, dst.treeHazeScale, t);
    uniforms.uAtmoFakeForest.value = isHigh ? 0.0 : 1.0;
  }

  function setWeatherPreset(preset = 'clear') {
    const key = WEATHER_PRESETS[preset] ? preset : 'clear';
    activePresetName = key;
    activePreset = WEATHER_PRESETS[key];
    activeBlendT = key === 'clear' ? 0.0 : 1.0;
    activeValleyBaseYOverride = null;
    applyPresetAndQuality();
  }

  function setWeatherBlend(preset = 'clear', blendT = 0.0, { valleyBaseYOverride = null } = {}) {
    const key = WEATHER_PRESETS[preset] ? preset : 'clear';
    const clampedT = THREE.MathUtils.clamp(blendT, 0.0, 1.0);
    const nextOverride =
      valleyBaseYOverride !== null && Number.isFinite(valleyBaseYOverride)
        ? valleyBaseYOverride
        : null;
    if (
      key === activePresetName &&
      Math.abs(clampedT - activeBlendT) < 1e-4 &&
      nextOverride === activeValleyBaseYOverride
    ) {
      return;
    }
    activePresetName = key;
    activePreset = WEATHER_PRESETS[key];
    activeBlendT = key === 'clear' ? 0.0 : clampedT;
    activeValleyBaseYOverride = nextOverride;
    applyPresetAndQuality();
  }

  function setQuality(quality = 'normal') {
    activeQuality = quality === 'high' ? 'high' : quality === 'low' ? 'low' : 'normal';
    applyPresetAndQuality();
  }

  function setMapWash(t) {
    uniforms.uAtmoMapWash.value = THREE.MathUtils.clamp(t, 0.0, 1.0);
  }

  function setTimeOfDay(tod) {
    if (!tod) return;
    const dayWeight = smoothstep(0.35, 1.8, tod.sunIntensity);
    const altDeg = Number.isFinite(tod.sunAltitudeDeg) ? tod.sunAltitudeDeg : 20.0;
    const goldenBoost =
      smoothstep(1.0, 8.0, altDeg) * (1.0 - smoothstep(16.0, 30.0, altDeg));
    const desatAmt = 0.42 * dayWeight * (1.0 - 0.55 * goldenBoost);
    const mapDesatAmt = desatAmt * (1.0 - 0.90 * goldenBoost);

    desaturateInto(tod.fogColor, desatAmt, sBaseMist);
    desaturateInto(tod.horizonColor, desatAmt * 0.65, sHorMist);
    desaturateInto(tod.fogColor, mapDesatAmt, sMapMist);
    desaturateInto(tod.horizonColor, mapDesatAmt * 0.65, sMapHorMist);

    uniforms.uAtmoHazeNear.value.copy(sBaseMist).multiplyScalar(0.94);

    uniforms.uAtmoHazeMid.value
      .copy(sBaseMist)
      .lerp(sHorMist, 0.40)
      .multiplyScalar(0.98);

    uniforms.uAtmoHazeFar.value
      .copy(sHorMist)
      .lerp(tod.horizonColor, 0.45);

    uniforms.uAtmoMapWashCol.value
      .copy(sMapMist)
      .lerp(sMapHorMist, 0.25)
      .lerp(sNeutralLift, 0.08 * dayWeight * (1.0 - 0.65 * goldenBoost));

    if (tod.sunDir) {
      uniforms.uAtmoSunDir.value.copy(tod.sunDir).normalize();
    }
    if (tod.sunGlowColor) {
      uniforms.uAtmoSunGlow.value.copy(tod.sunGlowColor);
    }

    const sunVis = smoothstep(0.25, 1.8, tod.sunIntensity);
    uniforms.uAtmoSunGlowStr.value = sunVis * (0.12 + 0.16 * goldenBoost);

    if (tod.lightDir) {
      uniforms.uAtmoLightDir.value.copy(tod.lightDir).normalize();
    }
  }

  applyPresetAndQuality();

  function dispose() {
    canopyTex.dispose();
  }

  return {
    uniforms,
    setWeatherPreset,
    setWeatherBlend,
    setQuality,
    setMapWash,
    setTimeOfDay,
    dispose,
  };
}
