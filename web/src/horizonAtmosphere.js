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
uniform vec3 uAtmoLightDir;
uniform vec3 uAtmoSunLight;
uniform vec3 uAtmoHemiSky;
uniform vec3 uAtmoHemiGnd;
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

  // Mid-range silhouette haze + far-rim sky melt
  float midHaze = clamp(smoothstep(0.0, 380.0, borderDist) * uAtmoMidHazeMax * hazeScale, 0.0, 1.0);
  float farRim = smoothstep(540.0, 960.0, borderDist);
  float farRimFade = farRim * farRim;
  float atmoT = 1.0 - (1.0 - baseFog) * (1.0 - valleyFog) * (1.0 - midHaze);
  atmoT = clamp(max(atmoT, farRimFade), 0.0, 1.0);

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
    float washMask = smoothstep(8.0, 175.0, borderDist);
    float washAmt = washMask * (0.78 + 0.22 * farRimFade) * washStrength;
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
};

function smoothstep(e0, e1, x) {
  const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0.0, 1.0);
  return t * t * (3.0 - 2.0 * t);
}

/**
 * Owns shared live uniforms driving outer-horizon atmospheric perspective
 * across `horMesh` and `horizonTrees` with zero per-frame allocations.
 */
export function createHorizonAtmosphere({ widthU, heightU }) {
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
    uAtmoLightDir: { value: new THREE.Vector3(0.4, 0.8, 0.4).normalize() },
    uAtmoSunLight: { value: new THREE.Color('#fff3e0').multiplyScalar(2.85) },
    uAtmoHemiSky: { value: new THREE.Color('#b8d1eb').multiplyScalar(1.14) },
    uAtmoHemiGnd: { value: new THREE.Color('#dfe6ee').multiplyScalar(1.14) },
  };

  const sBaseMist = new THREE.Color();
  const sHorMist = new THREE.Color();
  const sNeutralLift = new THREE.Color('#dce1e8');
  const sFillTint = new THREE.Color();
  let activePreset = WEATHER_PRESETS.clear;
  let activeQuality = 'normal';

  function applyPresetAndQuality() {
    const isHigh = activeQuality === 'high';
    uniforms.uAtmoValleyBaseY.value = activePreset.valleyBaseY;
    uniforms.uAtmoValleyFalloff.value = activePreset.valleyFalloff;
    uniforms.uAtmoValleyDensity.value = isHigh
      ? activePreset.valleyDensityHigh
      : activePreset.valleyDensityLow;
    uniforms.uAtmoMidHazeMax.value = isHigh
      ? activePreset.midHazeHigh
      : activePreset.midHazeLow;
    uniforms.uAtmoNormalFlatten.value = isHigh
      ? activePreset.normalFlattenHigh
      : activePreset.normalFlattenLow;
    uniforms.uAtmoTreeHazeScale.value = activePreset.treeHazeScale;
  }

  function setWeatherPreset(preset = 'clear') {
    activePreset = WEATHER_PRESETS[preset] || WEATHER_PRESETS.clear;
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

    desaturateInto(tod.fogColor, desatAmt, sBaseMist);
    desaturateInto(tod.horizonColor, desatAmt * 0.65, sHorMist);

    uniforms.uAtmoHazeNear.value.copy(sBaseMist).multiplyScalar(0.94);

    uniforms.uAtmoHazeMid.value
      .copy(sBaseMist)
      .lerp(sHorMist, 0.40)
      .multiplyScalar(0.98);

    uniforms.uAtmoHazeFar.value
      .copy(sHorMist)
      .lerp(tod.horizonColor, 0.45);

    uniforms.uAtmoMapWashCol.value
      .copy(sBaseMist)
      .lerp(sHorMist, 0.25)
      .lerp(sNeutralLift, 0.10 * dayWeight);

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
    const sunI = Number.isFinite(tod.sunIntensity) ? tod.sunIntensity : 1.0;
    const hemiI = Number.isFinite(tod.hemiIntensity) ? tod.hemiIntensity : 1.0;
    const fillI = Number.isFinite(tod.fillIntensity) ? tod.fillIntensity : 0.0;
    if (tod.sunColor) {
      uniforms.uAtmoSunLight.value.copy(tod.sunColor).multiplyScalar(sunI);
    }
    if (tod.fillColor) {
      sFillTint.copy(tod.fillColor).multiplyScalar(fillI * 0.35);
    } else {
      sFillTint.setRGB(0, 0, 0);
    }
    if (tod.hemiSkyColor) {
      uniforms.uAtmoHemiSky.value.copy(tod.hemiSkyColor).multiplyScalar(hemiI).add(sFillTint);
    }
    if (tod.hemiGroundColor) {
      uniforms.uAtmoHemiGnd.value.copy(tod.hemiGroundColor).multiplyScalar(hemiI).add(sFillTint);
    }
  }

  applyPresetAndQuality();

  return {
    uniforms,
    setWeatherPreset,
    setQuality,
    setMapWash,
    setTimeOfDay,
  };
}
