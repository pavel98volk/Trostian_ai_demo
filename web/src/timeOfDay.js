import * as THREE from 'three';

export const TIME_MIN_H = 6.0;
export const TIME_MAX_H = 21.0;
export const DEFAULT_TIME_H = 14.5; // 14:30 mid-February afternoon (~23.9° alt, SSW)

// Mid-February (Feb 15) astronomical parameters for Mount Trostian (48.857°N, 23.390°E, EET UTC+2)
const LAT_RAD = THREE.MathUtils.degToRad(48.857);
const LON_DEG = 23.390;
const TZ_MERIDIAN_DEG = 30.0;
const DECL_RAD = THREE.MathUtils.degToRad(-12.7);
const EOT_MIN = -14.2;

const MOON_DIR = new THREE.Vector3(0.38, 0.62, 0.68).normalize();

const C_SUN_A = new THREE.Color();
const C_SUN_B = new THREE.Color();
const C_HEMI_SKY_A = new THREE.Color();
const C_HEMI_SKY_B = new THREE.Color();
const C_HEMI_GND_A = new THREE.Color();
const C_HEMI_GND_B = new THREE.Color();
const C_FILL_A = new THREE.Color();
const C_FILL_B = new THREE.Color();
const C_ZEN_A = new THREE.Color();
const C_ZEN_B = new THREE.Color();
const C_HOR_A = new THREE.Color();
const C_HOR_B = new THREE.Color();
const C_GLOW_A = new THREE.Color();
const C_GLOW_B = new THREE.Color();
const C_FOG_A = new THREE.Color();
const C_FOG_B = new THREE.Color();
const C_MIST_A = new THREE.Color();
const C_MIST_B = new THREE.Color();
const C_SNOW_A = new THREE.Color();
const C_SNOW_B = new THREE.Color();
const C_TRAIL_A = new THREE.Color();
const C_TRAIL_B = new THREE.Color();

const KEYFRAMES = [
  {
    h: 6.0,
    sunCol: '#9ec3f5',
    sunInt: 0.72,
    hemiSky: '#273f6e',
    hemiGnd: '#3f5880',
    hemiInt: 0.56,
    fillCol: '#4d6fa3',
    fillInt: 0.18,
    zenCol: '#081126',
    horCol: '#1b2d4f',
    glowCol: '#2c446e',
    fogCol: '#162542',
    mistCol: '#273c61',
    snowCol: '#c0d6f7',
    trailTint: '#9fb8e0',
    mistOpacity: 0.18,
    staticShadow: 0.38,
    dynShadowInt: 0.45,
    dynRadius: 2.6,
    starAlpha: 1.0,
    winEmissive: 2.75,
    exposure: 1.14,
    moonMix: 1.0,
  },
  {
    h: 6.83,
    sunCol: '#94b8ed',
    sunInt: 0.45,
    hemiSky: '#324a80',
    hemiGnd: '#465e85',
    hemiInt: 0.59,
    fillCol: '#5470a0',
    fillInt: 0.19,
    zenCol: '#0f1d40',
    horCol: '#2c416b',
    glowCol: '#546894',
    fogCol: '#26395e',
    mistCol: '#374e78',
    snowCol: '#bdd3f5',
    trailTint: '#a6bfe6',
    mistOpacity: 0.22,
    staticShadow: 0.20,
    dynShadowInt: 0.30,
    dynRadius: 2.55,
    starAlpha: 0.55,
    winEmissive: 2.55,
    exposure: 1.12,
    moonMix: 1.0,
  },
  {
    h: 7.25,
    sunCol: '#8fb4e8',
    sunInt: 0.22,
    hemiSky: '#415a94',
    hemiGnd: '#6c7c9c',
    hemiInt: 0.68,
    fillCol: '#6d82ab',
    fillInt: 0.22,
    zenCol: '#172852',
    horCol: '#526491',
    glowCol: '#a188a6',
    fogCol: '#3e5078',
    mistCol: '#50648f',
    snowCol: '#c2d6f5',
    trailTint: '#b7cbeb',
    mistOpacity: 0.26,
    staticShadow: 0.03,
    dynShadowInt: 0.12,
    dynRadius: 2.5,
    starAlpha: 0.22,
    winEmissive: 2.30,
    exposure: 1.10,
    moonMix: 0.45,
  },
  {
    h: 7.67,
    sunCol: '#ff8a4a',
    sunInt: 1.25,
    hemiSky: '#9f96b8',
    hemiGnd: '#bda3a6',
    hemiInt: 0.82,
    fillCol: '#c7a9ab',
    fillInt: 0.30,
    zenCol: '#2d437d',
    horCol: '#e69175',
    glowCol: '#ff884a',
    fogCol: '#c28f8b',
    mistCol: '#d09f9b',
    snowCol: '#ffe2d1',
    trailTint: '#f5cdc2',
    mistOpacity: 0.33,
    staticShadow: 0.42,
    dynShadowInt: 0.48,
    dynRadius: 2.35,
    starAlpha: 0.04,
    winEmissive: 1.85,
    exposure: 1.07,
    moonMix: 0.0,
  },
  {
    h: 8.0,
    sunCol: '#ffb36e',
    sunInt: 1.95,
    hemiSky: '#bdc0d9',
    hemiGnd: '#d9cbc4',
    hemiInt: 0.96,
    fillCol: '#dfd0c7',
    fillInt: 0.34,
    zenCol: '#4c71ad',
    horCol: '#f0c4a8',
    glowCol: '#ffb36b',
    fogCol: '#e5cbbd',
    mistCol: '#edd7cb',
    snowCol: '#fff5ee',
    trailTint: '#fbece4',
    mistOpacity: 0.38,
    staticShadow: 0.62,
    dynShadowInt: 0.66,
    dynRadius: 2.15,
    starAlpha: 0.0,
    winEmissive: 0.95,
    exposure: 1.04,
    moonMix: 0.0,
  },
  {
    h: 9.25,
    sunCol: '#ffe4c2',
    sunInt: 2.65,
    hemiSky: '#b4d0ee',
    hemiGnd: '#dce4ed',
    hemiInt: 1.12,
    fillCol: '#ccdcf0',
    fillInt: 0.38,
    zenCol: '#376cb8',
    horCol: '#dbe6f2',
    glowCol: '#ffe9c4',
    fogCol: '#d9e5f1',
    mistCol: '#e5eef8',
    snowCol: '#ffffff',
    trailTint: '#ffffff',
    mistOpacity: 0.34,
    staticShadow: 0.70,
    dynShadowInt: 0.74,
    dynRadius: 2.1,
    starAlpha: 0.0,
    winEmissive: 0.45,
    exposure: 1.03,
    moonMix: 0.0,
  },
  {
    h: 12.75,
    sunCol: '#fff9ef',
    sunInt: 3.00,
    hemiSky: '#b6d3f0',
    hemiGnd: '#e4ebf2',
    hemiInt: 1.20,
    fillCol: '#d0dff0',
    fillInt: 0.42,
    zenCol: '#2e61ad',
    horCol: '#d2e2f2',
    glowCol: '#fff7e5',
    fogCol: '#d2e2f2',
    mistCol: '#e3edf7',
    snowCol: '#ffffff',
    trailTint: '#ffffff',
    mistOpacity: 0.32,
    staticShadow: 0.72,
    dynShadowInt: 0.76,
    dynRadius: 2.05,
    starAlpha: 0.0,
    winEmissive: 0.30,
    exposure: 1.02,
    moonMix: 0.0,
  },
  {
    h: 15.0,
    sunCol: '#fff1db',
    sunInt: 2.85,
    hemiSky: '#b8d1eb',
    hemiGnd: '#dfe6ee',
    hemiInt: 1.14,
    fillCol: '#cfddf0',
    fillInt: 0.40,
    zenCol: '#3062ad',
    horCol: '#d9e3ee',
    glowCol: '#ffefcf',
    fogCol: '#d5e0ec',
    mistCol: '#e4ecf5',
    snowCol: '#fffbf7',
    trailTint: '#fffcf8',
    mistOpacity: 0.34,
    staticShadow: 0.70,
    dynShadowInt: 0.74,
    dynRadius: 2.1,
    starAlpha: 0.0,
    winEmissive: 0.45,
    exposure: 1.02,
    moonMix: 0.0,
  },
  {
    h: 16.75,
    sunCol: '#ffb86c',
    sunInt: 2.35,
    hemiSky: '#b8b6d1',
    hemiGnd: '#d8c6be',
    hemiInt: 0.98,
    fillCol: '#dfc6b8',
    fillInt: 0.36,
    zenCol: '#3b5899',
    horCol: '#f0be96',
    glowCol: '#ffb060',
    fogCol: '#e0c4b2',
    mistCol: '#ebd0c0',
    snowCol: '#ffefe1',
    trailTint: '#fbe4d4',
    mistOpacity: 0.36,
    staticShadow: 0.62,
    dynShadowInt: 0.66,
    dynRadius: 2.2,
    starAlpha: 0.0,
    winEmissive: 1.10,
    exposure: 1.04,
    moonMix: 0.0,
  },
  {
    h: 17.67,
    sunCol: '#ff8445',
    sunInt: 1.25,
    hemiSky: '#9c93b4',
    hemiGnd: '#b89fa3',
    hemiInt: 0.82,
    fillCol: '#c4a4a6',
    fillInt: 0.30,
    zenCol: '#293e78',
    horCol: '#e08870',
    glowCol: '#ff7f42',
    fogCol: '#b88585',
    mistCol: '#c79796',
    snowCol: '#ffe0d4',
    trailTint: '#f2c8be',
    mistOpacity: 0.32,
    staticShadow: 0.42,
    dynShadowInt: 0.48,
    dynRadius: 2.35,
    starAlpha: 0.04,
    winEmissive: 1.90,
    exposure: 1.07,
    moonMix: 0.0,
  },
  {
    h: 18.18,
    sunCol: '#8fb4e8',
    sunInt: 0.22,
    hemiSky: '#3d5691',
    hemiGnd: '#687899',
    hemiInt: 0.68,
    fillCol: '#6980ab',
    fillInt: 0.22,
    zenCol: '#172852',
    horCol: '#4c5f8a',
    glowCol: '#9187a6',
    fogCol: '#3b4e75',
    mistCol: '#4c628c',
    snowCol: '#bfd4f5',
    trailTint: '#b4c9eb',
    mistOpacity: 0.26,
    staticShadow: 0.03,
    dynShadowInt: 0.12,
    dynRadius: 2.5,
    starAlpha: 0.22,
    winEmissive: 2.35,
    exposure: 1.10,
    moonMix: 0.45,
  },
  {
    h: 18.42,
    sunCol: '#94b8ed',
    sunInt: 0.45,
    hemiSky: '#324a80',
    hemiGnd: '#465e85',
    hemiInt: 0.59,
    fillCol: '#5470a0',
    fillInt: 0.19,
    zenCol: '#0f1d40',
    horCol: '#2c416b',
    glowCol: '#546894',
    fogCol: '#26395e',
    mistCol: '#374e78',
    snowCol: '#bdd3f5',
    trailTint: '#a6bfe6',
    mistOpacity: 0.22,
    staticShadow: 0.20,
    dynShadowInt: 0.30,
    dynRadius: 2.55,
    starAlpha: 0.55,
    winEmissive: 2.55,
    exposure: 1.12,
    moonMix: 1.0,
  },
  {
    h: 19.5,
    sunCol: '#9ec3f5',
    sunInt: 0.72,
    hemiSky: '#273f6e',
    hemiGnd: '#3f5880',
    hemiInt: 0.56,
    fillCol: '#4d6fa3',
    fillInt: 0.18,
    zenCol: '#081126',
    horCol: '#1b2d4f',
    glowCol: '#2c446e',
    fogCol: '#162542',
    mistCol: '#273c61',
    snowCol: '#c0d6f7',
    trailTint: '#9fb8e0',
    mistOpacity: 0.18,
    staticShadow: 0.38,
    dynShadowInt: 0.45,
    dynRadius: 2.6,
    starAlpha: 1.0,
    winEmissive: 2.75,
    exposure: 1.14,
    moonMix: 1.0,
  },
  {
    h: 21.0,
    sunCol: '#9ec3f5',
    sunInt: 0.72,
    hemiSky: '#273f6e',
    hemiGnd: '#3f5880',
    hemiInt: 0.56,
    fillCol: '#4d6fa3',
    fillInt: 0.18,
    zenCol: '#081126',
    horCol: '#1b2d4f',
    glowCol: '#2c446e',
    fogCol: '#162542',
    mistCol: '#273c61',
    snowCol: '#c0d6f7',
    trailTint: '#9fb8e0',
    mistOpacity: 0.18,
    staticShadow: 0.38,
    dynShadowInt: 0.45,
    dynRadius: 2.6,
    starAlpha: 1.0,
    winEmissive: 2.75,
    exposure: 1.14,
    moonMix: 1.0,
  },
];

const sSunDir = new THREE.Vector3();
const sLightDir = new THREE.Vector3();
const outState = {
  hours: DEFAULT_TIME_H,
  formatted: '14:30',
  sunDir: new THREE.Vector3(),
  lightDir: new THREE.Vector3(),
  sunAltitudeDeg: 23.9,
  sunColor: new THREE.Color(),
  sunIntensity: 2.8,
  hemiSkyColor: new THREE.Color(),
  hemiGroundColor: new THREE.Color(),
  hemiIntensity: 0.96,
  fillColor: new THREE.Color(),
  fillIntensity: 0.34,
  zenithColor: new THREE.Color(),
  horizonColor: new THREE.Color(),
  sunGlowColor: new THREE.Color(),
  fogColor: new THREE.Color(),
  mistColor: new THREE.Color(),
  snowColor: new THREE.Color(),
  trailTint: new THREE.Color(),
  mistOpacity: 0.34,
  staticShadowStrength: 0.70,
  dynamicShadowIntensity: 0.74,
  dynamicShadowRadius: 2.1,
  starAlpha: 0.0,
  windowEmissive: 0.45,
  exposure: 1.02,
};

export function formatTimeHours(hours) {
  const hClamped = THREE.MathUtils.clamp(hours, TIME_MIN_H, TIME_MAX_H);
  let totalMin = Math.round(hClamped * 60);
  if (totalMin > 21 * 60) totalMin = 21 * 60;
  const hh = Math.floor(totalMin / 60);
  const mm = totalMin % 60;
  return `${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}`;
}

/**
 * Computes mid-February (Feb 15) solar vector in Trostian scene coordinates
 * (+X = East, +Y = Up, -Z = North, +Z = South).
 */
export function computeFebruarySunDir(hours, outVec = new THREE.Vector3()) {
  const solarMin = hours * 60.0 + EOT_MIN + 4.0 * (LON_DEG - TZ_MERIDIAN_DEG);
  const haRad = THREE.MathUtils.degToRad(solarMin / 4.0 - 180.0);
  const sinAlt =
    Math.sin(LAT_RAD) * Math.sin(DECL_RAD) +
    Math.cos(LAT_RAD) * Math.cos(DECL_RAD) * Math.cos(haRad);
  const altRad = Math.asin(THREE.MathUtils.clamp(sinAlt, -1.0, 1.0));
  const cosAlt = Math.max(1e-5, Math.cos(altRad));
  const cosAz = (Math.sin(DECL_RAD) - Math.sin(altRad) * Math.sin(LAT_RAD)) / (cosAlt * Math.cos(LAT_RAD));
  let azRad = Math.acos(THREE.MathUtils.clamp(cosAz, -1.0, 1.0));
  if (Math.sin(haRad) > 0.0) {
    azRad = Math.PI * 2.0 - azRad;
  }

  outVec.set(
    cosAlt * Math.sin(azRad),
    Math.sin(altRad),
    -cosAlt * Math.cos(azRad)
  ).normalize();
  return outVec;
}

const SUMMER_GROUND_COLOR = new THREE.Color('#5a6b44');

function lerpHex(cOut, cA, cB, hexA, hexB, t) {
  cA.set(hexA);
  cB.set(hexB);
  cOut.copy(cA).lerp(cB, t);
}

/**
 * Evaluates full atmosphere, sun/moon geometry, ambient diorama fill, and shadow settings
 * for a given February local time in [8.0, 21.0].
 */
export function evaluateTimeOfDay(hours, summerMix = 0) {
  const h = THREE.MathUtils.clamp(hours, TIME_MIN_H, TIME_MAX_H);
  let idxA = 0;
  for (let i = 0; i < KEYFRAMES.length - 1; i++) {
    if (h >= KEYFRAMES[i].h) idxA = i;
  }
  const idxB = Math.min(KEYFRAMES.length - 1, idxA + 1);
  const kfA = KEYFRAMES[idxA];
  const kfB = KEYFRAMES[idxB];
  const rawT = idxA === idxB ? 0.0 : (h - kfA.h) / Math.max(1e-4, kfB.h - kfA.h);
  const t = rawT * rawT * (3.0 - 2.0 * rawT);

  computeFebruarySunDir(h, sSunDir);
  outState.hours = h;
  outState.formatted = formatTimeHours(h);
  outState.sunDir.copy(sSunDir);
  outState.sunAltitudeDeg = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(sSunDir.y, -1.0, 1.0)));

  const moonMix = THREE.MathUtils.lerp(kfA.moonMix, kfB.moonMix, t);
  sLightDir.copy(sSunDir);
  if (sLightDir.y < 0.05) {
    sLightDir.y = 0.05;
    sLightDir.normalize();
  }
  sLightDir.lerp(MOON_DIR, moonMix).normalize();
  outState.lightDir.copy(sLightDir);

  lerpHex(outState.sunColor, C_SUN_A, C_SUN_B, kfA.sunCol, kfB.sunCol, t);
  lerpHex(outState.hemiSkyColor, C_HEMI_SKY_A, C_HEMI_SKY_B, kfA.hemiSky, kfB.hemiSky, t);
  lerpHex(outState.hemiGroundColor, C_HEMI_GND_A, C_HEMI_GND_B, kfA.hemiGnd, kfB.hemiGnd, t);
  if (summerMix > 0) {
    outState.hemiGroundColor.lerp(SUMMER_GROUND_COLOR, Math.min(1, summerMix) * 0.65);
  }
  lerpHex(outState.fillColor, C_FILL_A, C_FILL_B, kfA.fillCol, kfB.fillCol, t);
  lerpHex(outState.zenithColor, C_ZEN_A, C_ZEN_B, kfA.zenCol, kfB.zenCol, t);
  lerpHex(outState.horizonColor, C_HOR_A, C_HOR_B, kfA.horCol, kfB.horCol, t);
  lerpHex(outState.sunGlowColor, C_GLOW_A, C_GLOW_B, kfA.glowCol, kfB.glowCol, t);
  lerpHex(outState.fogColor, C_FOG_A, C_FOG_B, kfA.fogCol, kfB.fogCol, t);
  lerpHex(outState.mistColor, C_MIST_A, C_MIST_B, kfA.mistCol, kfB.mistCol, t);
  lerpHex(outState.snowColor, C_SNOW_A, C_SNOW_B, kfA.snowCol, kfB.snowCol, t);
  lerpHex(outState.trailTint, C_TRAIL_A, C_TRAIL_B, kfA.trailTint, kfB.trailTint, t);

  outState.sunIntensity = THREE.MathUtils.lerp(kfA.sunInt, kfB.sunInt, t);
  outState.hemiIntensity = THREE.MathUtils.lerp(kfA.hemiInt, kfB.hemiInt, t);
  outState.fillIntensity = THREE.MathUtils.lerp(kfA.fillInt, kfB.fillInt, t);
  outState.mistOpacity = THREE.MathUtils.lerp(kfA.mistOpacity, kfB.mistOpacity, t);
  const summerWeight = Math.min(1, Math.max(0, summerMix));
  const baseStaticShadow = THREE.MathUtils.lerp(kfA.staticShadow, kfB.staticShadow, t);
  const baseDynShadow = THREE.MathUtils.lerp(kfA.dynShadowInt, kfB.dynShadowInt, t);
  outState.staticShadowStrength = THREE.MathUtils.lerp(
    baseStaticShadow,
    Math.min(0.92, baseStaticShadow + 0.16),
    summerWeight
  );
  outState.dynamicShadowIntensity = THREE.MathUtils.lerp(
    baseDynShadow,
    Math.min(0.95, baseDynShadow + 0.16),
    summerWeight
  );
  outState.dynamicShadowRadius = THREE.MathUtils.lerp(kfA.dynRadius, kfB.dynRadius, t);
  outState.starAlpha = THREE.MathUtils.lerp(kfA.starAlpha, kfB.starAlpha, t);
  outState.windowEmissive = THREE.MathUtils.lerp(kfA.winEmissive, kfB.winEmissive, t);
  outState.exposure = THREE.MathUtils.lerp(kfA.exposure, kfB.exposure, t);

  return outState;
}

export const SEASON_WAIT_DAY_SWEEP_FRAC = 15 / 22;

const sNightSunDir = new THREE.Vector3();
const sDawnSunDir = new THREE.Vector3();
const sDawnLightDir = new THREE.Vector3();

/**
 * Evaluates a seamless 24h loop in [0, 1) for season transition timelapses:
 * [0..daySweepFrac] sweeps 06:00 -> 21:00, and [daySweepFrac..1.0] pauses at night
 * while wrapping smoothly back to 06:00.
 */
export function evaluateDayLoop(cycleFrac, summerMix = 0, daySweepFrac = 0.75) {
  const f = ((cycleFrac % 1.0) + 1.0) % 1.0;
  if (f <= daySweepFrac) {
    return evaluateTimeOfDay(TIME_MIN_H + (f / daySweepFrac) * (TIME_MAX_H - TIME_MIN_H), summerMix);
  }

  const rawT = (f - daySweepFrac) / Math.max(1e-4, 1.0 - daySweepFrac);
  const t = rawT * rawT * (3.0 - 2.0 * rawT);
  const kfNight = KEYFRAMES[KEYFRAMES.length - 1];
  const kfDawn = KEYFRAMES[0];

  computeFebruarySunDir(TIME_MAX_H, sNightSunDir);
  computeFebruarySunDir(TIME_MIN_H, sDawnSunDir);
  sDawnLightDir.copy(sDawnSunDir);
  if (sDawnLightDir.y < 0.05) {
    sDawnLightDir.y = 0.05;
    sDawnLightDir.normalize();
  }
  sDawnLightDir.lerp(MOON_DIR, kfDawn.moonMix).normalize();

  outState.hours = TIME_MAX_H;
  outState.formatted = formatTimeHours(TIME_MAX_H);
  outState.sunDir.copy(sNightSunDir).lerp(sDawnSunDir, t).normalize();
  outState.lightDir.copy(MOON_DIR).lerp(sDawnLightDir, t).normalize();
  outState.sunAltitudeDeg = THREE.MathUtils.radToDeg(Math.asin(THREE.MathUtils.clamp(outState.sunDir.y, -1.0, 1.0)));

  lerpHex(outState.sunColor, C_SUN_A, C_SUN_B, kfNight.sunCol, kfDawn.sunCol, t);
  lerpHex(outState.hemiSkyColor, C_HEMI_SKY_A, C_HEMI_SKY_B, kfNight.hemiSky, kfDawn.hemiSky, t);
  lerpHex(outState.hemiGroundColor, C_HEMI_GND_A, C_HEMI_GND_B, kfNight.hemiGnd, kfDawn.hemiGnd, t);
  if (summerMix > 0) {
    outState.hemiGroundColor.lerp(SUMMER_GROUND_COLOR, Math.min(1, summerMix) * 0.65);
  }
  lerpHex(outState.fillColor, C_FILL_A, C_FILL_B, kfNight.fillCol, kfDawn.fillCol, t);
  lerpHex(outState.zenithColor, C_ZEN_A, C_ZEN_B, kfNight.zenCol, kfDawn.zenCol, t);
  lerpHex(outState.horizonColor, C_HOR_A, C_HOR_B, kfNight.horCol, kfDawn.horCol, t);
  lerpHex(outState.sunGlowColor, C_GLOW_A, C_GLOW_B, kfNight.glowCol, kfDawn.glowCol, t);
  lerpHex(outState.fogColor, C_FOG_A, C_FOG_B, kfNight.fogCol, kfDawn.fogCol, t);
  lerpHex(outState.mistColor, C_MIST_A, C_MIST_B, kfNight.mistCol, kfDawn.mistCol, t);
  lerpHex(outState.snowColor, C_SNOW_A, C_SNOW_B, kfNight.snowCol, kfDawn.snowCol, t);
  lerpHex(outState.trailTint, C_TRAIL_A, C_TRAIL_B, kfNight.trailTint, kfDawn.trailTint, t);

  outState.sunIntensity = THREE.MathUtils.lerp(kfNight.sunInt, kfDawn.sunInt, t);
  outState.hemiIntensity = THREE.MathUtils.lerp(kfNight.hemiInt, kfDawn.hemiInt, t);
  outState.fillIntensity = THREE.MathUtils.lerp(kfNight.fillInt, kfDawn.fillInt, t);
  outState.mistOpacity = THREE.MathUtils.lerp(kfNight.mistOpacity, kfDawn.mistOpacity, t);
  const summerWeight = Math.min(1, Math.max(0, summerMix));
  const baseStaticShadow = THREE.MathUtils.lerp(kfNight.staticShadow, kfDawn.staticShadow, t);
  const baseDynShadow = THREE.MathUtils.lerp(kfNight.dynShadowInt, kfDawn.dynShadowInt, t);
  outState.staticShadowStrength = THREE.MathUtils.lerp(
    baseStaticShadow,
    Math.min(0.92, baseStaticShadow + 0.16),
    summerWeight
  );
  outState.dynamicShadowIntensity = THREE.MathUtils.lerp(
    baseDynShadow,
    Math.min(0.95, baseDynShadow + 0.16),
    summerWeight
  );
  outState.dynamicShadowRadius = THREE.MathUtils.lerp(kfNight.dynRadius, kfDawn.dynRadius, t);
  outState.starAlpha = THREE.MathUtils.lerp(kfNight.starAlpha, kfDawn.starAlpha, t);
  outState.windowEmissive = THREE.MathUtils.lerp(kfNight.winEmissive, kfDawn.winEmissive, t);
  outState.exposure = THREE.MathUtils.lerp(kfNight.exposure, kfDawn.exposure, t);

  return outState;
}
