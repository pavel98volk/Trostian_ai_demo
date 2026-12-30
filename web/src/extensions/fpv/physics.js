import * as THREE from 'three';

/** Trostian world scale: 1 Three.js unit = 10 meters. */
export const UNIT_PER_M = 0.1;
export const M_PER_UNIT = 10.0;

/** 5-inch prop guard collision envelope (~28 cm radius). */
export const DRONE_RADIUS_M = 0.28;

const GRAVITY = 9.81;
const MASS_KG = 0.65;
const MAX_TOTAL_THRUST_N = 54.0; // ~8.47:1 TWR (typical 6S 5-inch freestyle)
const MOTOR_IDLE = 0.065; // AirMode idle spin (keeps attitude authority at 0% throttle)
const MOTOR_TAU_S = 0.028; // First-order motor/prop spool lag
const FIXED_DT = 1 / 240;
const MAX_FRAME_DT = 0.05;
const MAX_SUBSTEPS = 12;

const DEG2RAD = Math.PI / 180;
const THRUST_EXP = 1.65;

// Precomputed FIXED_DT exponential decay/smoothing constants (zero exp() calls in hot loop)
const FIXED_SPIN_DOWN = Math.exp(-FIXED_DT / 0.06);
const FIXED_GROUND_ANG_DAMP = Math.exp(-FIXED_DT * 12.0);
const FIXED_GROUND_FRIC = Math.exp(-FIXED_DT * 8.0);
const FIXED_GROUND_SETTLE_ALPHA = 1 - Math.exp(-FIXED_DT * 6.0);
const FIXED_I_DECAY = Math.exp(-FIXED_DT * 0.4);
const FIXED_RATE_ALPHA = 1 - Math.exp(-FIXED_DT / 0.018);
const FIXED_MOTOR_ALPHA = 1 - Math.exp(-FIXED_DT / MOTOR_TAU_S);
const FIXED_VEL_SMOOTH = 1 - Math.exp(-FIXED_DT * 8.0);

/** Physical drag parameters (quadratic in m/s + mild linear damping). */
const CD_XY = 0.015; // Frontal/lateral frame drag
const CD_Z = 0.042; // Rotor disk axial drag
const LINEAR_DRAG = 0.12;
const INFLOW_COEFF = 0.008; // High-speed thrust roll-off

/** Impact thresholds (m/s normal speed). */
const BUMP_MIN_SPEED = 1.2;
const CRASH_MIN_SPEED = 8.0;

/** Default camera uptilt per flight mode (degrees). */
export const MODE_DEFAULT_TILT_DEG = Object.freeze({
  hold: 0,
  angle: 15,
  acro: 25,
});

/** Betaflight Actual Rates presets (deg/s) tuned for gentler progressive S-curve feel. */
export const RATE_PRESETS = Object.freeze({
  cinematic: {
    id: 'cinematic',
    label: 'Cinematic',
    roll: { centerSens: 48, maxRate: 340, expo: 0.60 },
    pitch: { centerSens: 48, maxRate: 340, expo: 0.60 },
    yaw: { centerSens: 42, maxRate: 240, expo: 0.55 },
  },
  freestyle: {
    id: 'freestyle',
    label: 'Freestyle',
    roll: { centerSens: 90, maxRate: 640, expo: 0.66 },
    pitch: { centerSens: 90, maxRate: 640, expo: 0.66 },
    yaw: { centerSens: 80, maxRate: 520, expo: 0.58 },
  },
  race: {
    id: 'race',
    label: 'Race',
    roll: { centerSens: 145, maxRate: 880, expo: 0.50 },
    pitch: { centerSens: 145, maxRate: 880, expo: 0.50 },
    yaw: { centerSens: 120, maxRate: 700, expo: 0.48 },
  },
});

/**
 * Smooth S-curve shaping for centered sticks in [-1, 1]:
 * flattens fine precision around center while preserving full ±1.0 authority.
 */
export function evalStickSCurve(stick, expo = 0.62, power = 3.0) {
  const s = stick < -1 ? -1 : stick > 1 ? 1 : stick;
  const absS = Math.abs(s);
  if (absS < 1e-6) return 0;
  const sign = s < 0 ? -1 : 1;
  const curved = (1 - expo) * absS + expo * Math.pow(absS, power);
  const sShoulder = absS * absS * (3 - 2 * absS);
  return sign * (0.72 * curved + 0.28 * sShoulder);
}

/**
 * C1-smooth Betaflight-style throttle S-curve around hover band (`mid = 0.29`).
 * Guarantees exact endpoints: f(0) === 0, f(mid) === mid, f(1) === 1, strictly monotonic.
 */
export function evalThrottleCurve(t01, mid = 0.29, expo = 0.45) {
  const t = t01 < 0 ? 0 : t01 > 1 ? 1 : t01;
  if (t <= 0) return 0;
  if (t >= 1) return 1;
  if (t < mid) {
    const u = (mid - t) / mid;
    const shaped = (1 - expo) * u + expo * u * u * u;
    return mid * (1 - shaped);
  }
  const u = (t - mid) / (1 - mid);
  const shaped = (1 - expo) * u + expo * u * u * u;
  return mid + (1 - mid) * shaped;
}

/**
 * Evaluates Betaflight Actual Rates curve.
 * @param {number} stick Input in [-1, 1]
 * @param {{ centerSens: number, maxRate: number, expo: number }} cfg
 * @returns {number} Target angular velocity in rad/s
 */
export function evalActualRate(stick, cfg) {
  const s = stick < -1 ? -1 : stick > 1 ? 1 : stick;
  const absS = Math.abs(s);
  if (absS < 1e-6) return 0;
  const exp = cfg.expo;
  const expS = absS * (absS * absS * absS * absS * exp + (1 - exp));
  const degPerSec =
    s * cfg.centerSens + (cfg.maxRate - cfg.centerSens) * (s < 0 ? -1 : 1) * expS;
  return degPerSec * DEG2RAD;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Creates a zero-allocation 6-DOF 5-inch quadcopter physics simulator.
 * All internal physics run in SI meters; world positions are converted at the boundary.
 */
export function createFpvPhysics() {
  // Core rigid-body state (SI meters, right-handed Y-up)
  const posM = new THREE.Vector3();
  const prevPosM = new THREE.Vector3();
  const velM = new THREE.Vector3();
  const quat = new THREE.Quaternion();
  const omega = new THREE.Vector3(); // body-frame rad/s (x=pitch, y=yaw, z=roll)

  // Virtual 4-motor outputs [FL, FR, RL, RR] in [0..1]
  const motorCmd = new Float32Array(4);
  const motorCur = new Float32Array(4);

  // PID / controller state
  const rateI = new THREE.Vector3();
  const prevRateErr = new THREE.Vector3();
  let holdTargetVelXZ_X = 0;
  let holdTargetVelXZ_Z = 0;
  let holdAltI = 0;
  let yawRef = 0; // desired world heading for angle/hold modes
  let simClock = 0;
  let accumulator = 0;
  let propwashIntensity = 0;
  let tumblePhase = 0;

  // Randomized mountain wind & weather-driven downdraft state
  const WIND_COMPASS = ['E', 'SE', 'S', 'SW', 'W', 'NW', 'N', 'NE'];
  let windEnabled = true;
  let windDirRad = 0;
  let windRoll = 1.0;
  let windGustPhase = 0;
  let cachedWindBuffet = 0;

  // Acro setpoint low-pass filter state (eliminates step-input jank)
  let filtRateX = 0;
  let filtRateY = 0;
  let filtRateZ = 0;

  const state = {
    mode: 'hold', // 'hold' | 'angle' | 'acro'
    ratePreset: 'freestyle',
    armed: false,
    crashed: false,
    armBlockedReason: null,
    throttleOut: 0,
    speedMps: 0,
    speedKmh: 0,
    aglM: 0,
    propwashIntensity: 0,
    groundEffect: 0,
    groundDustIntensity: 0,
    closestDistU: 99,
    hitKind: '',
    onGround: false,
    windSpeedKmh: 0,
    windCompass: 'N',
    windActive: false,
  };

  function randomizeWind() {
    windDirRad = Math.random() * Math.PI * 2;
    windRoll = 0.55 + Math.random() * 0.90;
    windGustPhase = Math.random() * 100.0;
    // Map direction vector (x, z) to 8-point compass (+X=E, +Z=S, -Z=N, -X=W)
    const idx = ((Math.round((windDirRad / (Math.PI * 2)) * 8) % 8) + 8) % 8;
    state.windCompass = WIND_COMPASS[idx];
  }

  function setWindEnabled(enabled, { randomize = false } = {}) {
    windEnabled = Boolean(enabled);
    if (windEnabled && randomize) {
      randomizeWind();
    }
    if (!windEnabled) {
      state.windSpeedKmh = 0;
      state.windActive = false;
      cachedWindBuffet = 0;
    }
  }

  randomizeWind();

  // Pre-allocated scratch math objects (zero allocations per frame)
  const sInvQ = new THREE.Quaternion();
  const sBodyVel = new THREE.Vector3();
  const sWindWorld = new THREE.Vector3();
  const sRelAirWorld = new THREE.Vector3();
  let lastSnowDownAccel = 0;

  function sampleAmbientWind(weather = 'clear', outVecM = null) {
    if (!windEnabled) {
      sWindWorld.set(0, 0, 0);
      lastSnowDownAccel = 0;
      if (outVecM) outVecM.set(0, 0, 0);
      return 0;
    }

    const elevT = clamp((posM.y - 120.0) / 480.0, 0, 1);
    const aglT = clamp(state.aglM / 45.0, 0, 1);
    const heightMult = 0.65 + 1.15 * elevT + 0.55 * aglT;

    let baseSpd = 2.6;
    let gustAmp = 0.35;
    let snowDownAccel = 0.0;
    let windBuffetAmp = 0.7;
    if (weather === 'snowfall') {
      baseSpd = 6.2;
      gustAmp = 0.55;
      snowDownAccel = 1.15 + 0.55 * windRoll + 0.45 * elevT;
      windBuffetAmp = 2.2;
    } else if (weather === 'foggy' || weather === 'clouds_below') {
      baseSpd = 3.2;
      gustAmp = 0.42;
      snowDownAccel = 0.15;
      windBuffetAmp = 1.0;
    }

    const gust =
      1.0 +
      gustAmp *
        (0.6 * Math.sin(simClock * 0.65 + windGustPhase) +
          0.4 * Math.sin(simClock * 1.9 + windGustPhase * 1.7));
    const windSpdMps = baseSpd * windRoll * heightMult * Math.max(0.25, gust);
    const dirJitter = 0.16 * Math.sin(simClock * 0.41 + windGustPhase * 0.7);
    const cosD = Math.cos(windDirRad + dirJitter);
    const sinD = Math.sin(windDirRad + dirJitter);
    sWindWorld.set(cosD * windSpdMps, 0, sinD * windSpdMps);
    lastSnowDownAccel = snowDownAccel;

    if (outVecM) outVecM.set(sWindWorld.x, -snowDownAccel, sWindWorld.z);
    return windBuffetAmp * windRoll * heightMult;
  }

  const sForceLocal = new THREE.Vector3();
  const sForceWorld = new THREE.Vector3();
  const sBodyFwd = new THREE.Vector3();
  const sBodyUp = new THREE.Vector3();
  const sYawQ = new THREE.Quaternion();
  const sTiltQ = new THREE.Quaternion();
  const sTargetQ = new THREE.Quaternion();
  const sDeltaQ = new THREE.Quaternion();
  const sAxisX = new THREE.Vector3(1, 0, 0);
  const sAxisY = new THREE.Vector3(0, 1, 0);
  const sEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  const sPrevPosU = new THREE.Vector3();
  const sNextPosU = new THREE.Vector3();
  const sNormal = new THREE.Vector3();
  const sImpactEvent = { hit: false, severity: 'none', speed: 0, hitKind: '' };
  const sColResult = {
    hit: false,
    normal: new THREE.Vector3(0, 1, 0),
    penetration: 0,
    hitKind: '',
    closestDistU: 99,
    groundY: 0,
    hitPosU: new THREE.Vector3(),
    hasHitPos: false,
  };
  const sShakeQ = new THREE.Quaternion();
  const sShakeEuler = new THREE.Euler(0, 0, 0, 'YXZ');

  function resetControllers() {
    rateI.set(0, 0, 0);
    prevRateErr.set(0, 0, 0);
    holdTargetVelXZ_X = 0;
    holdTargetVelXZ_Z = 0;
    holdAltI = 0;
    motorCmd.fill(0);
    motorCur.fill(0);
    propwashIntensity = 0;
    filtRateX = 0;
    filtRateY = 0;
    filtRateZ = 0;
    state.groundEffect = 0;
    state.groundDustIntensity = 0;
  }

  function extractYawFromQuat(q) {
    sBodyFwd.set(0, 0, -1).applyQuaternion(q);
    if (sBodyFwd.x * sBodyFwd.x + sBodyFwd.z * sBodyFwd.z < 1e-5) {
      sBodyUp.set(0, 1, 0).applyQuaternion(q);
      return Math.atan2(-sBodyUp.x, -sBodyUp.z);
    }
    return Math.atan2(-sBodyFwd.x, -sBodyFwd.z);
  }

  function setMode(nextMode) {
    if (nextMode !== 'hold' && nextMode !== 'angle' && nextMode !== 'acro') return;
    if (state.mode === nextMode) return;
    state.mode = nextMode;
    yawRef = extractYawFromQuat(quat);
    rateI.set(0, 0, 0);
    prevRateErr.set(0, 0, 0);
    holdAltI = 0;
  }

  function setRatePreset(presetId) {
    if (RATE_PRESETS[presetId]) state.ratePreset = presetId;
  }

  function resetAt(posU, yawRad = 0) {
    posM.set(posU.x * M_PER_UNIT, posU.y * M_PER_UNIT, posU.z * M_PER_UNIT);
    prevPosM.copy(posM);
    velM.set(0, 0, 0);
    omega.set(0, 0, 0);
    quat.setFromAxisAngle(sAxisY, yawRad);
    yawRef = yawRad;
    state.armed = false;
    state.crashed = false;
    state.armBlockedReason = null;
    state.throttleOut = 0;
    state.speedMps = 0;
    state.speedKmh = 0;
    state.propwashIntensity = 0;
    state.onGround = false;
    accumulator = 0;
    resetControllers();
  }

  function flipRecover(sampleTerrainY) {
    const xU = posM.x * UNIT_PER_M;
    const zU = posM.z * UNIT_PER_M;
    const groundY_M = (typeof sampleTerrainY === 'function' ? sampleTerrainY(xU, zU) : 0) * M_PER_UNIT;
    const minY_M = groundY_M + DRONE_RADIUS_M + 0.35;
    if (posM.y < minY_M) posM.y = minY_M;
    prevPosM.copy(posM);
    velM.set(0, 0, 0);
    omega.set(0, 0, 0);
    const curYaw = extractYawFromQuat(quat);
    quat.setFromAxisAngle(sAxisY, curYaw);
    yawRef = curYaw;
    state.crashed = false;
    state.armBlockedReason = null;
    resetControllers();
  }

  function arm(throttle01 = 0, sampleTerrainY = null) {
    if (state.armed) return true;
    // Safety lockout in manual throttle modes (Angle / Acro)
    if (state.mode !== 'hold' && throttle01 > 0.15) {
      state.armBlockedReason = 'LOWER THROTTLE';
      return false;
    }
    if (state.crashed) {
      flipRecover(sampleTerrainY);
    }
    state.armBlockedReason = null;
    state.armed = true;
    yawRef = extractYawFromQuat(quat);
    rateI.set(0, 0, 0);
    prevRateErr.set(0, 0, 0);
    holdAltI = 0;
    motorCur.fill(MOTOR_IDLE);
    return true;
  }

  function disarm() {
    state.armed = false;
    state.armBlockedReason = null;
    state.throttleOut = 0;
    tumblePhase = Math.random() * Math.PI * 2;
    motorCmd.fill(0);
    rateI.set(0, 0, 0);
    prevRateErr.set(0, 0, 0);
    holdAltI = 0;
  }

  function mixAndSpoolMotors(collective, tPitch, tYaw, tRoll) {
    const base = MOTOR_IDLE + (1 - MOTOR_IDLE) * clamp(collective, 0, 1);

    let fl = base + tPitch - tRoll + tYaw;
    let fr = base + tPitch + tRoll - tYaw;
    let rl = base - tPitch - tRoll - tYaw;
    let rr = base - tPitch + tRoll + tYaw;

    // AirMode shifting: preserve attitude torque authority even near 0 or 1 throttle
    const minM = Math.min(fl, fr, rl, rr);
    const maxM = Math.max(fl, fr, rl, rr);
    if (maxM - minM > 1 - MOTOR_IDLE) {
      const span = maxM - minM;
      const scale = (1 - MOTOR_IDLE) / span;
      const mid = (maxM + minM) * 0.5;
      fl = MOTOR_IDLE + (fl - mid) * scale + (1 - MOTOR_IDLE) * 0.5;
      fr = MOTOR_IDLE + (fr - mid) * scale + (1 - MOTOR_IDLE) * 0.5;
      rl = MOTOR_IDLE + (rl - mid) * scale + (1 - MOTOR_IDLE) * 0.5;
      rr = MOTOR_IDLE + (rr - mid) * scale + (1 - MOTOR_IDLE) * 0.5;
    } else if (minM < MOTOR_IDLE) {
      const shift = MOTOR_IDLE - minM;
      fl += shift;
      fr += shift;
      rl += shift;
      rr += shift;
    } else if (maxM > 1) {
      const shift = maxM - 1;
      fl -= shift;
      fr -= shift;
      rl -= shift;
      rr -= shift;
    }

    motorCmd[0] = clamp(fl, MOTOR_IDLE, 1);
    motorCmd[1] = clamp(fr, MOTOR_IDLE, 1);
    motorCmd[2] = clamp(rl, MOTOR_IDLE, 1);
    motorCmd[3] = clamp(rr, MOTOR_IDLE, 1);

    for (let i = 0; i < 4; i++) {
      motorCur[i] += (motorCmd[i] - motorCur[i]) * FIXED_MOTOR_ALPHA;
    }

    const m0 = Math.pow(motorCur[0], THRUST_EXP);
    const m1 = Math.pow(motorCur[1], THRUST_EXP);
    const m2 = Math.pow(motorCur[2], THRUST_EXP);
    const m3 = Math.pow(motorCur[3], THRUST_EXP);
    return (m0 + m1 + m2 + m3) * 0.25;
  }

  function stepSingle(dt, input, colResolver, outImpact) {
    simClock += dt;
    prevPosM.copy(posM);

    const preset = RATE_PRESETS[state.ratePreset] || RATE_PRESETS.freestyle;

    // Wind affects Angle/Acro always, and also Hold once disarmed so quads drift & flutter naturally
    let snowDownAccel = 0;
    let windBuffetAmp = 0;
    const applyWeatherWind = windEnabled && (!state.armed || state.mode !== 'hold');
    if (applyWeatherWind) {
      snowDownAccel = lastSnowDownAccel;
      windBuffetAmp = cachedWindBuffet;
      state.windSpeedKmh = Math.hypot(sWindWorld.x, sWindWorld.z) * 3.6;
      state.windActive = true;
    } else {
      state.windSpeedKmh = 0;
      state.windActive = false;
    }

    // World/body relative air velocity transform (incorporates wind when active)
    sInvQ.copy(quat).invert();
    if (applyWeatherWind) {
      sRelAirWorld.copy(velM).sub(sWindWorld);
    } else {
      sRelAirWorld.copy(velM);
    }
    sBodyVel.copy(sRelAirWorld).applyQuaternion(sInvQ);

    let effThrustFrac = 0;
    let torqueX = 0;
    let torqueY = 0;
    let torqueZ = 0;

    if (state.armed) {
      let targetRateX = 0; // pitch (rad/s)
      let targetRateY = 0; // yaw (rad/s)
      let targetRateZ = 0; // roll (rad/s)
      let collectiveCmd = 0;

      if (state.mode === 'acro') {
        const sRoll = evalStickSCurve(input.roll, 0.42, 3.0);
        const sPitch = evalStickSCurve(input.pitch, 0.42, 3.0);
        const sYaw = evalStickSCurve(input.yaw, 0.42, 3.0);
        const rawRateZ = -evalActualRate(sRoll, preset.roll);
        const rawRateX = -evalActualRate(sPitch, preset.pitch);
        const rawRateY = -evalActualRate(sYaw, preset.yaw);
        filtRateX += (rawRateX - filtRateX) * FIXED_RATE_ALPHA;
        filtRateY += (rawRateY - filtRateY) * FIXED_RATE_ALPHA;
        filtRateZ += (rawRateZ - filtRateZ) * FIXED_RATE_ALPHA;
        targetRateX = filtRateX;
        targetRateY = filtRateY;
        targetRateZ = filtRateZ;
        collectiveCmd = evalThrottleCurve(input.throttle01);
      } else if (state.mode === 'angle') {
        const sRoll = evalStickSCurve(input.roll, 0.62, 3.0);
        const sPitch = evalStickSCurve(input.pitch, 0.62, 3.0);
        const sYaw = evalStickSCurve(input.yaw, 0.55, 3.0);
        const maxTilt = 50 * DEG2RAD;
        const targetRoll = -sRoll * maxTilt;
        const targetPitch = -sPitch * maxTilt;
        const curYaw = extractYawFromQuat(quat);
        sYawQ.setFromAxisAngle(sAxisY, curYaw);
        sEuler.set(targetPitch, 0, targetRoll, 'YXZ');
        sTiltQ.setFromEuler(sEuler);
        sTargetQ.copy(sYawQ).multiply(sTiltQ);

        sDeltaQ.copy(sInvQ).multiply(sTargetQ);
        if (sDeltaQ.w < 0) {
          sDeltaQ.x = -sDeltaQ.x;
          sDeltaQ.y = -sDeltaQ.y;
          sDeltaQ.z = -sDeltaQ.z;
          sDeltaQ.w = -sDeltaQ.w;
        }
        const kpAtt = 7.5;
        targetRateX = clamp(2 * sDeltaQ.x * kpAtt, -8.0, 8.0);
        targetRateZ = clamp(2 * sDeltaQ.z * kpAtt, -8.0, 8.0);
        targetRateY = -evalActualRate(sYaw, preset.yaw) * 0.65;

        collectiveCmd = evalThrottleCurve(input.throttle01);
      } else {
        // 'hold' — Mavic-like altitude + velocity/position hold with smooth S-curves
        const sThr = evalStickSCurve(input.throttleCentered, 0.50, 3.0);
        const sPitch = evalStickSCurve(input.pitch, 0.58, 3.0);
        const sRoll = evalStickSCurve(input.roll, 0.58, 3.0);
        const sYaw = evalStickSCurve(input.yaw, 0.58, 3.0);

        const vzTarget = sThr * 8.0; // m/s
        const vzErr = vzTarget - velM.y;
        holdAltI = clamp(holdAltI + vzErr * dt, -0.35, 0.35);

        sBodyUp.set(0, 1, 0).applyQuaternion(quat);
        const cosTilt = Math.max(0.45, sBodyUp.y);
        const desiredThrustN = MASS_KG * (GRAVITY / cosTilt + vzErr * 4.2 + holdAltI * 1.6);
        const desiredFrac = clamp(desiredThrustN / MAX_TOTAL_THRUST_N, 0.02, 0.98);
        collectiveCmd = Math.pow(desiredFrac, 1 / THRUST_EXP);

        const curYaw = extractYawFromQuat(quat);
        const sinY = Math.sin(curYaw);
        const cosY = Math.cos(curYaw);
        const maxHSpd = 16.0;
        const cmdFwd = sPitch * maxHSpd;
        const cmdRight = sRoll * maxHSpd;
        const tgtVX = -sinY * cmdFwd + cosY * cmdRight;
        const tgtVZ = -cosY * cmdFwd - sinY * cmdRight;

        holdTargetVelXZ_X += (tgtVX - holdTargetVelXZ_X) * FIXED_VEL_SMOOTH;
        holdTargetVelXZ_Z += (tgtVZ - holdTargetVelXZ_Z) * FIXED_VEL_SMOOTH;

        const errVX = holdTargetVelXZ_X - velM.x;
        const errVZ = holdTargetVelXZ_Z - velM.z;

        const accFwd = -sinY * errVX - cosY * errVZ;
        const accRight = cosY * errVX - sinY * errVZ;

        const maxTiltHold = 28 * DEG2RAD;
        const tgtPitch = clamp(-Math.atan2(accFwd * 2.4, GRAVITY), -maxTiltHold, maxTiltHold);
        const tgtRoll = clamp(-Math.atan2(accRight * 2.4, GRAVITY), -maxTiltHold, maxTiltHold);

        const yawRateCmd = -sYaw * (140 * DEG2RAD);
        if (Math.abs(sYaw) > 0.02) {
          yawRef = curYaw + yawRateCmd * dt;
        }
        let yawErr = yawRef - curYaw;
        while (yawErr > Math.PI) yawErr -= Math.PI * 2;
        while (yawErr < -Math.PI) yawErr += Math.PI * 2;

        sYawQ.setFromAxisAngle(sAxisY, curYaw);
        sEuler.set(tgtPitch, 0, tgtRoll, 'YXZ');
        sTiltQ.setFromEuler(sEuler);
        sTargetQ.copy(sYawQ).multiply(sTiltQ);

        sDeltaQ.copy(sInvQ).multiply(sTargetQ);
        if (sDeltaQ.w < 0) {
          sDeltaQ.x = -sDeltaQ.x;
          sDeltaQ.y = -sDeltaQ.y;
          sDeltaQ.z = -sDeltaQ.z;
          sDeltaQ.w = -sDeltaQ.w;
        }
        targetRateX = clamp(2 * sDeltaQ.x * 6.8, -5.5, 5.5);
        targetRateZ = clamp(2 * sDeltaQ.z * 6.8, -5.5, 5.5);
        targetRateY = clamp(yawRateCmd + yawErr * 2.5, -3.5, 3.5);
      }

      // Inner rate PID + feedforward
      const errX = targetRateX - omega.x;
      const errY = targetRateY - omega.y;
      const errZ = targetRateZ - omega.z;

      rateI.x = clamp((rateI.x + errX * dt) * FIXED_I_DECAY, -0.45, 0.45);
      rateI.y = clamp((rateI.y + errY * dt) * FIXED_I_DECAY, -0.35, 0.35);
      rateI.z = clamp((rateI.z + errZ * dt) * FIXED_I_DECAY, -0.45, 0.45);

      const dX = (errX - prevRateErr.x) / dt;
      const dZ = (errZ - prevRateErr.z) / dt;
      prevRateErr.set(errX, errY, errZ);

      const kpRP = 0.088;
      const kiRP = 0.095;
      const kdRP = 0.0022;
      const ffRP = 0.018;

      const kpY = 0.11;
      const kiY = 0.08;
      const ffY = 0.012;

      const mixPitch = clamp(errX * kpRP + rateI.x * kiRP + dX * kdRP + targetRateX * ffRP, -0.55, 0.55);
      const mixRoll = clamp(errZ * kpRP + rateI.z * kiRP + dZ * kdRP + targetRateZ * ffRP, -0.55, 0.55);
      const mixYaw = clamp(errY * kpY + rateI.y * kiY + targetRateY * ffY, -0.40, 0.40);

      const effCollective = mixAndSpoolMotors(collectiveCmd, mixPitch, mixYaw, mixRoll);
      state.throttleOut = collectiveCmd;

      // High-speed inflow thrust roll-off so top speed caps realistically (~140-155 km/h)
      const inflow = 1 / (1 + INFLOW_COEFF * Math.max(0, sBodyVel.y));
      effThrustFrac = effCollective * inflow;

      // Ground effect cushion lift + subtle turbulence near terrain (< 1.8 m AGL)
      let ge = 0;
      if (state.aglM < 1.8) {
        const geT = clamp(1 - state.aglM / 1.8, 0, 1);
        ge = geT * geT;
        effThrustFrac *= 1 + 0.16 * ge;
      }
      state.groundEffect = ge;
      if (state.aglM < 3.2) {
        const prox = clamp(1 - state.aglM / 3.2, 0, 1);
        state.groundDustIntensity = prox * prox * clamp(0.25 + state.throttleOut * 1.15, 0, 1);
      } else {
        state.groundDustIntensity = 0;
      }

      // Propwash turbulence: steep descent into own downwash OR sharp high-G descent turns
      const horizAirSpd = Math.hypot(sBodyVel.x, sBodyVel.z);
      let wash = 0;
      if (sBodyVel.y < -3.2 && horizAirSpd < 11.0 && collectiveCmd > 0.12) {
        const downFactor = clamp((-sBodyVel.y - 3.2) / 9.0, 0, 1);
        const lowHFactor = clamp(1 - horizAirSpd / 11.0, 0, 1);
        wash = downFactor * lowHFactor;
      } else if (sBodyVel.y < -1.8 && collectiveCmd > 0.15) {
        const omSqW = omega.lengthSq();
        if (omSqW > 4.0) {
          const downFactor = clamp((-sBodyVel.y - 1.8) / 7.5, 0, 1);
          const turnFactor = clamp((Math.sqrt(omSqW) - 2.0) / 5.0, 0, 1);
          wash = downFactor * turnFactor * 0.65;
        }
      }
      propwashIntensity += (wash - propwashIntensity) * Math.min(1, dt * 8.0);
      if (propwashIntensity > 0.01) {
        effThrustFrac *= 1 - 0.11 * propwashIntensity * (0.5 + 0.5 * Math.sin(simClock * 31.7));
      }

      const tP = ((motorCur[0] + motorCur[1]) - (motorCur[2] + motorCur[3])) * 0.5;
      const tR = ((motorCur[1] + motorCur[3]) - (motorCur[0] + motorCur[2])) * 0.5;
      const tY = ((motorCur[0] + motorCur[3]) - (motorCur[1] + motorCur[2])) * 0.5;

      const ANG_ACCEL_RP = 195.0;
      const ANG_ACCEL_Y = 92.0;

      torqueX = tP * ANG_ACCEL_RP;
      torqueZ = tR * ANG_ACCEL_RP;
      torqueY = tY * ANG_ACCEL_Y;

      if (propwashIntensity > 0.01) {
        torqueX += propwashIntensity * 14.0 * Math.sin(simClock * 23.4 + 0.7);
        torqueZ += propwashIntensity * 16.0 * Math.cos(simClock * 27.1 + 1.9);
      }

      if (windBuffetAmp > 0.01) {
        torqueX += windBuffetAmp * Math.sin(simClock * 4.3 + windGustPhase * 0.9);
        torqueZ += windBuffetAmp * Math.cos(simClock * 3.7 + windGustPhase * 1.3);
      }

      if (ge > 0.01) {
        torqueX += ge * 3.6 * Math.sin(simClock * 17.5 + 0.4);
        torqueZ += ge * 3.6 * Math.cos(simClock * 19.2 + 1.1);
      }

      omega.x += (torqueX - omega.x * 1.4) * dt;
      omega.y += (torqueY - omega.y * 1.6) * dt;
      omega.z += (torqueZ - omega.z * 1.4) * dt;
    } else {
      // Clear LOWER THROTTLE lockout once disarmed throttle drops
      if (state.armBlockedReason && input.throttle01 <= 0.15) {
        state.armBlockedReason = null;
      }

      // Spin motors down rapidly
      for (let i = 0; i < 4; i++) motorCur[i] *= FIXED_SPIN_DOWN;
      propwashIntensity *= FIXED_SPIN_DOWN;
      state.groundEffect = 0;
      state.groundDustIntensity = 0;
      state.throttleOut = 0;

      if (state.onGround) {
        omega.multiplyScalar(FIXED_GROUND_ANG_DAMP);
      } else {
        // Gentle aerodynamic tumble & wind flutter in free fall
        const airSpd = Math.hypot(sBodyVel.x, sBodyVel.y, sBodyVel.z);
        const airDrag = Math.exp(-dt * (0.28 + 0.03 * airSpd));
        omega.multiplyScalar(airDrag);

        // Asymmetric CoP/CoM pitch/roll weathervane torque from relative airflow
        let tx = clamp(-sBodyVel.z * sBodyVel.y * 0.045, -2.2, 2.2);
        let tz = clamp(sBodyVel.x * sBodyVel.y * 0.040, -2.2, 2.2);
        let ty = clamp((sBodyVel.x * 0.03 - sBodyVel.z * 0.025) * Math.sin(tumblePhase), -1.0, 1.0);

        // Subtle asymmetric inertia coupling: -I^-1 (omega x I*omega), I = [1.0, 1.6, 0.85]
        const ox = omega.x;
        const oy = omega.y;
        const oz = omega.z;
        tx += -0.35 * (0.75 * oy * oz);
        ty += -0.35 * (-0.09375 * oz * ox);
        tz += -0.35 * (-0.70588 * ox * oy);

        // Turbulent wind/falling gust flutter scaled by airspeed + wind buffet
        const airNorm = clamp(airSpd / 12.0, 0.08, 1.0);
        const gustAmp = 0.45 * airNorm + Math.min(1.6, windBuffetAmp * 0.45);
        tx += gustAmp * Math.sin(simClock * 3.1 + tumblePhase);
        tz += gustAmp * Math.cos(simClock * 2.6 + tumblePhase * 1.37);
        ty += gustAmp * 0.35 * Math.sin(simClock * 1.9 + tumblePhase * 0.73);

        omega.x += clamp(tx, -3.5, 3.5) * dt;
        omega.y += clamp(ty, -1.8, 1.8) * dt;
        omega.z += clamp(tz, -3.5, 3.5) * dt;
      }
    }

    // Clamp extreme angular rates to keep quaternion integration rock-solid
    const maxOmega = 24.0;
    const omSq = omega.lengthSq();
    if (omSq > maxOmega * maxOmega) {
      omega.multiplyScalar(maxOmega / Math.sqrt(omSq));
    }

    // Integrate orientation via exponential map
    const omLen = omega.length();
    if (omLen > 1e-6) {
      const halfAngle = 0.5 * omLen * dt;
      const s = Math.sin(halfAngle) / omLen;
      sDeltaQ.set(omega.x * s, omega.y * s, omega.z * s, Math.cos(halfAngle));
      quat.multiply(sDeltaQ).normalize();
    }

    // Body-frame thrust + anisotropic quadratic air drag
    const thrustN = effThrustFrac * MAX_TOTAL_THRUST_N;
    const dragX = -CD_XY * sBodyVel.x * Math.abs(sBodyVel.x);
    const dragZ = -CD_XY * sBodyVel.z * Math.abs(sBodyVel.z);
    const dragY = -CD_Z * sBodyVel.y * Math.abs(sBodyVel.y);
    sForceLocal.set(dragX, thrustN + dragY, dragZ);

    sForceWorld.copy(sForceLocal).applyQuaternion(quat);
    sForceWorld.y -= MASS_KG * (GRAVITY + snowDownAccel);
    // Apply linear drag to relative air velocity so wind cannot accelerate drone past wind speed
    sForceWorld.addScaledVector(sRelAirWorld, -LINEAR_DRAG * MASS_KG);
    if (applyWeatherWind) {
      // Gentle lateral breeze coupling proportional to (wind - vel) so gusts stay tangible near hover
      sForceWorld.x -= sRelAirWorld.x * MASS_KG * 0.30;
      sForceWorld.z -= sRelAirWorld.z * MASS_KG * 0.30;
    }

    velM.addScaledVector(sForceWorld, dt / MASS_KG);
    posM.addScaledVector(velM, dt);

    // Swept collision resolution in Trostian world units
    state.onGround = false;
    if (colResolver) {
      sPrevPosU.set(prevPosM.x * UNIT_PER_M, prevPosM.y * UNIT_PER_M, prevPosM.z * UNIT_PER_M);
      sNextPosU.set(posM.x * UNIT_PER_M, posM.y * UNIT_PER_M, posM.z * UNIT_PER_M);

      colResolver.resolveSweep(sPrevPosU, sNextPosU, DRONE_RADIUS_M * UNIT_PER_M, sColResult);
      state.closestDistU = sColResult.closestDistU;

      if (sColResult.hit) {
        sNormal.copy(sColResult.normal);
        const penM = sColResult.penetration * M_PER_UNIT;
        if (sColResult.hasHitPos) {
          // Rewind swept position to exact hit sample before pushing out along normal
          posM.set(
            sColResult.hitPosU.x * M_PER_UNIT + sNormal.x * penM,
            sColResult.hitPosU.y * M_PER_UNIT + sNormal.y * penM,
            sColResult.hitPosU.z * M_PER_UNIT + sNormal.z * penM
          );
        } else {
          posM.addScaledVector(sNormal, penM);
        }

        if (sNormal.y > 0.55) {
          state.onGround = true;
        }

        const vDotN = velM.dot(sNormal);
        const impactSpd = vDotN < 0 ? -vDotN : 0;

        if (state.onGround && !state.armed && impactSpd < 0.25) {
          // Resting contact: zero normal bounce, smooth snow friction & attitude settle
          if (vDotN < 0) {
            velM.addScaledVector(sNormal, -vDotN);
          }
          velM.multiplyScalar(FIXED_GROUND_FRIC);
          omega.multiplyScalar(FIXED_GROUND_ANG_DAMP);

          if (velM.lengthSq() < 0.08) {
            velM.set(0, 0, 0);
            sEuler.setFromQuaternion(quat, 'YXZ');
            sBodyUp.set(0, 1, 0).applyQuaternion(quat);
            if (sBodyUp.y >= 0) {
              sEuler.x += (0 - sEuler.x) * FIXED_GROUND_SETTLE_ALPHA;
              sEuler.z += (0 - sEuler.z) * FIXED_GROUND_SETTLE_ALPHA;
            } else {
              // Settle inverted quad upside-down without flipping it through terrain
              const rTarget = sEuler.z >= 0 ? Math.PI : -Math.PI;
              sEuler.x += (0 - sEuler.x) * FIXED_GROUND_SETTLE_ALPHA;
              sEuler.z += (rTarget - sEuler.z) * FIXED_GROUND_SETTLE_ALPHA;
            }
            quat.setFromEuler(sEuler);
          }
        } else if (vDotN < 0) {
          const isHardCrash = impactSpd >= CRASH_MIN_SPEED;
          const restitution = state.armed ? (isHardCrash ? 0.28 : 0.34) : 0.18;
          velM.addScaledVector(sNormal, -(1 + restitution) * vDotN);

          // Tangential friction on contact
          const postDotN = velM.dot(sNormal);
          const vtX = velM.x - postDotN * sNormal.x;
          const vtY = velM.y - postDotN * sNormal.y;
          const vtZ = velM.z - postDotN * sNormal.z;
          const fric = state.armed ? 0.86 : 0.65;
          velM.x += vtX * (fric - 1);
          velM.y += vtY * (fric - 1);
          velM.z += vtZ * (fric - 1);

          // Deterministic tumble angular kick
          if (impactSpd >= BUMP_MIN_SPEED) {
            const kick = clamp(impactSpd * (isHardCrash ? 0.95 : 0.35), 0.5, 14.0);
            const h1 = Math.sin(posM.x * 13.7 + posM.z * 7.3 + simClock * 11.1);
            const h2 = Math.cos(posM.z * 9.1 - posM.y * 5.7 + simClock * 17.3);
            omega.x += kick * h1;
            omega.z += kick * h2;
            omega.y += kick * 0.45 * (h1 - h2);

            if (isHardCrash) {
              if (state.armed) disarm();
              state.crashed = true;
              state.hitKind = sColResult.hitKind;
              if (outImpact && impactSpd > outImpact.speed) {
                outImpact.hit = true;
                outImpact.severity = 'crash';
                outImpact.speed = impactSpd;
                outImpact.hitKind = sColResult.hitKind;
              }
            } else if (outImpact && impactSpd > outImpact.speed) {
              outImpact.hit = true;
              outImpact.severity = 'bump';
              outImpact.speed = impactSpd;
              outImpact.hitKind = sColResult.hitKind;
            }
          }
        }
      }

      state.aglM = Math.max(0, (posM.y - DRONE_RADIUS_M) - sColResult.groundY * M_PER_UNIT);
    }

    // Safety floor so drone never falls to -Infinity even if resolver unavailable
    if (posM.y < -50) {
      posM.y = -50;
      if (velM.y < 0) velM.y = 0;
    }

    state.speedMps = velM.length();
    state.speedKmh = state.speedMps * 3.6;
    state.propwashIntensity = propwashIntensity;
  }

  function step(frameDt, input, colResolver, weather = 'clear') {
    const dt = clamp(frameDt, 0, MAX_FRAME_DT);
    accumulator += dt;
    sImpactEvent.hit = false;
    sImpactEvent.severity = 'none';
    sImpactEvent.speed = 0;
    sImpactEvent.hitKind = '';

    // Hoist ambient wind sampling to once per rendered frame (not per 240 Hz substep)
    if (windEnabled) {
      cachedWindBuffet = sampleAmbientWind(weather);
    } else {
      sWindWorld.set(0, 0, 0);
      lastSnowDownAccel = 0;
      cachedWindBuffet = 0;
    }

    let steps = 0;
    while (accumulator >= FIXED_DT && steps < MAX_SUBSTEPS) {
      stepSingle(FIXED_DT, input, colResolver, sImpactEvent);
      accumulator -= FIXED_DT;
      steps++;
    }
    if (steps === MAX_SUBSTEPS && accumulator > FIXED_DT) {
      accumulator = 0;
    }
    return sImpactEvent;
  }

  function getPosInto(outVecU) {
    outVecU.set(posM.x * UNIT_PER_M, posM.y * UNIT_PER_M, posM.z * UNIT_PER_M);
    return outVecU;
  }

  function getForwardInto(outVec) {
    outVec.set(0, 0, -1).applyQuaternion(quat);
    return outVec;
  }

  function getUpInto(outVec) {
    return outVec.set(0, 1, 0).applyQuaternion(quat);
  }

  function getCameraSpaceUpInto(camera, outVec) {
    sInvQ.copy(camera.quaternion).invert();
    return outVec.set(0, 1, 0).applyQuaternion(sInvQ);
  }

  function writeCameraPose(camera, tiltDeg, shakePitch = 0, shakeYaw = 0, shakeRoll = 0) {
    camera.position.set(posM.x * UNIT_PER_M, posM.y * UNIT_PER_M, posM.z * UNIT_PER_M);
    camera.quaternion.copy(quat);
    if (tiltDeg !== 0) {
      sTiltQ.setFromAxisAngle(sAxisX, tiltDeg * DEG2RAD);
      camera.quaternion.multiply(sTiltQ);
    }
    if (shakePitch !== 0 || shakeYaw !== 0 || shakeRoll !== 0) {
      sShakeEuler.set(shakePitch, shakeYaw, shakeRoll, 'YXZ');
      sShakeQ.setFromEuler(sShakeEuler);
      camera.quaternion.multiply(sShakeQ);
    }
  }

  function getCameraSpaceVelInto(camera, outVecM) {
    sInvQ.copy(camera.quaternion).invert();
    outVecM.copy(velM).applyQuaternion(sInvQ);
    return outVecM;
  }

  return {
    state,
    setMode,
    setRatePreset,
    setWindEnabled,
    sampleAmbientWind,
    getCameraSpaceVelInto,
    getCameraSpaceUpInto,
    resetAt,
    arm,
    disarm,
    step,
    getPosInto,
    getForwardInto,
    getUpInto,
    writeCameraPose,
  };
}
