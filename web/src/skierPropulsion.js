/**
 * Speed-parameterized flat/incline propulsion physics & animation state
 * for skiers (pole pushing with per-push speed surges) and snowboarders
 * (upper-body forward/backward pumping with micro-turning holding ~0.8 u/s).
 *
 * Kept free of Three.js imports for lightweight Node unit verification and
 * zero per-frame allocations in the animation loop.
 */

export const SKIER_PROPEL_ENTER_SPEED = 0.96;
export const SKIER_PROPEL_EXIT_SPEED = 1.06;
export const BOARDER_PROPEL_TARGET_SPEED = 0.80;
export const BOARDER_PROPEL_ENTER_SPEED = 0.78;
export const BOARDER_PROPEL_EXIT_SPEED = 0.86;

const MAX_ACTIVE_DOWNSLOPE = 0.12;
const MAX_ACTIVE_UPSLOPE = 0.15;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Computes propulsion animation parameters solely from current speed and mode,
 * allowing both low-speed flat/incline propulsion and future higher-speed animations
 * to share a single continuous parameterization.
 *
 * @param {number} curSpeed
 * @param {boolean} isSnowboarder
 * @param {{ cadence: number, targetAmp: number, torsoLean: number, armSwing: number, microTurnAmp: number, microRollAmp: number }} [out]
 */
export function computePropulsionAnimParams(curSpeed, isSnowboarder, out = {
  cadence: 0,
  targetAmp: 0,
  torsoLean: 0,
  armSwing: 0,
  microTurnAmp: 0,
  microRollAmp: 0,
}) {
  const spd = Math.max(0, curSpeed);
  if (isSnowboarder) {
    const speedNorm = clamp(spd / BOARDER_PROPEL_TARGET_SPEED, 0, 2.0);
    // Rhythmic edge-to-edge pump cadence scales gently with speed
    out.cadence = 4.3 + speedNorm * 1.7;
    // Smooth envelope tapering off near/above threshold
    const deficit = clamp((BOARDER_PROPEL_EXIT_SPEED - spd) / 0.25, 0.25, 1.0);
    out.targetAmp = 0.65 + 0.35 * deficit;
    out.torsoLean = 0.24 + 0.06 * clamp(1.0 - speedNorm * 0.35, 0.4, 1.0);
    out.armSwing = 0.20 + 0.08 * clamp(speedNorm, 0.3, 1.2);
    out.microTurnAmp = 0.22 + 0.06 * deficit;
    out.microRollAmp = 0.11 + 0.04 * deficit;
  } else {
    const speedNorm = clamp(spd / 1.0, 0, 2.0);
    // Double-pole cadence ~0.85-1.25 strokes/sec
    out.cadence = 5.0 + speedNorm * 2.4;
    const deficit = clamp((SKIER_PROPEL_EXIT_SPEED - spd) / 0.35, 0.30, 1.0);
    out.targetAmp = 0.68 + 0.32 * deficit;
    out.torsoLean = 0.30 + 0.08 * deficit;
    out.armSwing = 1.0;
    out.microTurnAmp = 0;
    out.microRollAmp = 0;
  }
  return out;
}

const sAnimParams = {
  cadence: 0,
  targetAmp: 0,
  torsoLean: 0,
  armSwing: 0,
  microTurnAmp: 0,
  microRollAmp: 0,
};

/**
 * Updates propulsion phase, visual blend amplitude, and propulsion acceleration
 * (plus boarder micro-turning offsets) for one skier/boarder frame.
 *
 * @param {object} sk - Person state object (`isSnowboarder`, `propelPhase`, `propelAmp`, `propelActive`, `isBaby`, ...)
 * @param {object} ctx
 * @param {number} ctx.dt
 * @param {number} ctx.curSpeed
 * @param {number} ctx.effDownSlope
 * @param {number} ctx.effUpSlope
 * @param {object} [ctx.out]
 */
export function updateSkierPropulsion(sk, {
  dt,
  curSpeed,
  effDownSlope,
  effUpSlope,
  out = { accel: 0, microYaw: 0, microRoll: 0, microMoveYaw: 0 },
}) {
  out.accel = 0;
  out.microYaw = 0;
  out.microRoll = 0;
  out.microMoveYaw = 0;

  if (sk.isSnowboarder) {
    const slopeOk = effDownSlope <= MAX_ACTIVE_DOWNSLOPE && effUpSlope <= MAX_ACTIVE_UPSLOPE;
    const shouldBeActive = slopeOk && (
      sk.propelActive
        ? curSpeed < BOARDER_PROPEL_EXIT_SPEED
        : curSpeed < BOARDER_PROPEL_ENTER_SPEED
    );
    sk.propelActive = shouldBeActive;

    const anim = computePropulsionAnimParams(curSpeed, true, sAnimParams);
    if (shouldBeActive) {
      const riseRate = 1 - Math.exp(-dt * 5.5);
      sk.propelAmp += (anim.targetAmp - sk.propelAmp) * riseRate;
      sk.propelPhase = (sk.propelPhase + dt * anim.cadence) % (Math.PI * 2);

      // Continuous sinusoidal body pump holding ~0.80 u/s + subtle edge oscillation
      const wave = Math.sin(sk.propelPhase);
      const halfHarm = Math.sin(sk.propelPhase * 2);
      const speedFeedback = (BOARDER_PROPEL_TARGET_SPEED - curSpeed) * 2.2;
      const eqDrag = 0.385 * (1.0 - clamp(effDownSlope * 5.0, 0.0, 0.75));
      const inclineComp = effUpSlope > 0 ? Math.min(0.95, effUpSlope * 6.5) : 0;
      // Subtle pump modulation around 1.0x so speed ripples organically as body pumps
      const pumpMod = 0.88 + 0.24 * Math.abs(Math.cos(sk.propelPhase));
      out.accel = Math.max(0, (eqDrag + inclineComp + speedFeedback) * pumpMod) * sk.propelAmp;

      out.microYaw = wave * anim.microTurnAmp * sk.propelAmp;
      out.microRoll = (wave * anim.microRollAmp + halfHarm * 0.025) * sk.propelAmp;
      out.microMoveYaw = wave * (anim.microTurnAmp * 0.42) * sk.propelAmp;
    } else {
      decaySkierPropulsion(sk, dt);
      if (sk.propelAmp > 0.01) {
        const wave = Math.sin(sk.propelPhase);
        out.microYaw = wave * anim.microTurnAmp * sk.propelAmp;
        out.microRoll = wave * anim.microRollAmp * sk.propelAmp;
        out.microMoveYaw = wave * (anim.microTurnAmp * 0.42) * sk.propelAmp;
      }
    }
    return out;
  }

  // Skier mode (includes standard skiers, aero racers un-tucking arms, and baby skiers)
  const enterThresh = sk.isBaby ? 0.44 : SKIER_PROPEL_ENTER_SPEED;
  const exitThresh = sk.isBaby ? 0.54 : SKIER_PROPEL_EXIT_SPEED;
  const slopeOk = effDownSlope <= MAX_ACTIVE_DOWNSLOPE && effUpSlope <= MAX_ACTIVE_UPSLOPE;
  const shouldBeActive = slopeOk && (
    sk.propelActive ? curSpeed < exitThresh : curSpeed < enterThresh
  );
  sk.propelActive = shouldBeActive;

  const anim = computePropulsionAnimParams(curSpeed, false, sAnimParams);
  if (shouldBeActive) {
    const riseRate = 1 - Math.exp(-dt * 6.0);
    sk.propelAmp += (anim.targetAmp - sk.propelAmp) * riseRate;
    sk.propelPhase = (sk.propelPhase + dt * anim.cadence) % (Math.PI * 2);

    // Shaped discrete pole-push pulse: zero/glide during forward arm recovery,
    // sharp impulse surge during the downward & backward push stroke (cos > 0)
    const rawPush = Math.max(0, Math.cos(sk.propelPhase));
    const pushPulse = rawPush * rawPush; // smooth squared half-wave (duty ~50%, mean 0.25)

    const targetSpd = sk.isBaby ? 0.56 : 1.14;
    const deficitScale = clamp(0.75 + (targetSpd - curSpeed) * 1.10, 0.70, 1.50);
    const inclineBonus = effUpSlope > 0 ? Math.min(2.6, effUpSlope * 20.0) : 0;
    const baseImpulse = sk.isBaby ? 1.05 : 2.95;
    out.accel = pushPulse * (baseImpulse * deficitScale + inclineBonus) * sk.propelAmp;
  } else {
    decaySkierPropulsion(sk, dt);
  }

  return out;
}

/**
 * Smoothly damps propulsion amplitude down to 0 when transitioning out of
 * flat/incline propulsion (e.g. entering steep slope, queue, lift, braking, fall).
 *
 * @param {object} sk
 * @param {number} dt
 */
export function decaySkierPropulsion(sk, dt) {
  sk.propelActive = false;
  if (sk.propelAmp > 0.0001) {
    sk.propelAmp *= Math.exp(-dt * 7.0);
    if (sk.propelAmp < 0.001) sk.propelAmp = 0;
  } else {
    sk.propelAmp = 0;
  }
}
