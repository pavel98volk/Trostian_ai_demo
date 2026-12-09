/**
 * Zero-allocation LoD-gated soft skier-to-skier collision avoidance.
 *
 * Only processes skiers that are currently visible (`wasVisible`) and within
 * `camRadiusU` of the camera, writing bounded per-frame horizontal offsets into
 * `pushX`/`pushZ` and overtaking speed multipliers into `speedScale` for moving
 * skiers while treating resting/falling/queued skiers as static obstacles.
 */
export function createSkierAvoidance(
  maxSkiers,
  {
    camRadiusU = 85,
    minSepU = 0.46,
    pushStrength = 3.6,
    maxPushStep = 0.09,
    yieldDistU = 0.85,
    minSpeedScale = 0.62,
    bugelLiftMask = null,
  } = {}
) {
  const camRadiusSq = camRadiusU * camRadiusU;
  const maxPushSq = maxPushStep * maxPushStep;
  const yieldDistSq = yieldDistU * yieldDistU;
  const yieldDenom = Math.max(1e-4, yieldDistU - 0.36);

  const activeIdx = new Int32Array(maxSkiers);
  const activeMovable = new Uint8Array(maxSkiers);
  const pushX = new Float32Array(maxSkiers);
  const pushZ = new Float32Array(maxSkiers);
  const speedScale = new Float32Array(maxSkiers);
  speedScale.fill(1.0);
  let prevActiveCount = 0;

  function update(skiers, camPos, dt) {
    for (let k = 0; k < prevActiveCount; k++) {
      const idx = activeIdx[k];
      pushX[idx] = 0;
      pushZ[idx] = 0;
      speedScale[idx] = 1.0;
    }
    prevActiveCount = 0;

    if (!camPos || dt <= 0) return 0;

    const camX = camPos.x;
    const camY = camPos.y;
    const camZ = camPos.z;
    const limit = Math.min(skiers.length, maxSkiers);
    let nActive = 0;

    for (let i = 0; i < limit; i++) {
      const sk = skiers[i];
      if (!sk.wasVisible || sk.isGhost) continue;

      const movable =
        (sk.state === 'SKIING' || sk.state === 'BRAKING') &&
        sk.posInitialized &&
        ((sk.lastHalfW ?? 1.0) >= 0.14 || sk.rejoiningRoute || Boolean(sk.route?.isElevatorReturn));
      const onBugel =
        (sk.state === 'RIDING' || sk.state === 'EXIT_GUIDE') &&
        sk.posInitialized &&
        Boolean(bugelLiftMask && bugelLiftMask[sk.liftId]);
      const obstacle =
        !movable &&
        (sk.state === 'RESTING' ||
          sk.state === 'FALLING' ||
          sk.state === 'QUEUE' ||
          sk.state === 'QUEUE_MID' ||
          onBugel);
      if (!movable && !obstacle) continue;

      const dxC = sk.pos.x - camX;
      const dyC = sk.pos.y - camY;
      const dzC = sk.pos.z - camZ;
      if (dxC * dxC + dyC * dyC + dzC * dzC > camRadiusSq) continue;

      activeIdx[nActive] = i;
      activeMovable[nActive] = movable ? 1 : 0;
      nActive++;
    }

    prevActiveCount = nActive;
    if (nActive < 2) return nActive;

    for (let a = 0; a < nActive; a++) {
      const idxA = activeIdx[a];
      const movA = activeMovable[a];
      const skA = skiers[idxA];
      const ax = skA.pos.x;
      const az = skA.pos.z;
      const scaleA = skA.scale ?? 1.0;

      for (let b = a + 1; b < nActive; b++) {
        const movB = activeMovable[b];
        if (!movA && !movB) continue;

        const idxB = activeIdx[b];
        const skB = skiers[idxB];
        const sep = minSepU * 0.5 * (scaleA + (skB.scale ?? 1.0));
        const checkR = sep > yieldDistU ? sep : yieldDistU;
        const dx = ax - skB.pos.x;
        const dz = az - skB.pos.z;
        if (dx > checkR || dx < -checkR || dz > checkR || dz < -checkR) continue;

        const d2 = dx * dx + dz * dz;
        const checkR2 = checkR * checkR;
        if (d2 >= checkR2) continue;

        const d = d2 > 1e-6 ? Math.sqrt(d2) : 0;

        if (d2 < sep * sep) {
          let nx;
          let nz;
          if (d2 > 1e-6) {
            nx = dx / d;
            nz = dz / d;
          } else {
            const yaw = skA.moveYaw || 0;
            nx = Math.cos(yaw);
            nz = -Math.sin(yaw);
          }

          const overlap = (sep - d) / sep;
          const push = Math.min(maxPushStep, overlap * pushStrength * dt);

          if (movA && movB) {
            const halfPush = 0.5 * push;
            pushX[idxA] += nx * halfPush;
            pushZ[idxA] += nz * halfPush;
            pushX[idxB] -= nx * halfPush;
            pushZ[idxB] -= nz * halfPush;
          } else if (movA) {
            pushX[idxA] += nx * push;
            pushZ[idxA] += nz * push;
          } else {
            pushX[idxB] -= nx * push;
            pushZ[idxB] -= nz * push;
          }
        }

        if (d2 < yieldDistSq && movA && movB) {
          if (skA.state === 'SKIING') {
            const yawA = skA.moveYaw || 0;
            const fwdAX = Math.sin(yawA);
            const fwdAZ = Math.cos(yawA);
            const toBX = -dx;
            const toBZ = -dz;
            const alongA = toBX * fwdAX + toBZ * fwdAZ;
            if (alongA > 0 && alongA > 0.50 * d && Math.abs(toBX * fwdAZ - toBZ * fwdAX) < 0.36) {
              const tY = Math.max(0, Math.min(1, (d - 0.36) / yieldDenom));
              const scA = minSpeedScale + (1.0 - minSpeedScale) * tY;
              if (scA < speedScale[idxA]) speedScale[idxA] = scA;
            }
          }
          if (skB.state === 'SKIING') {
            const yawB = skB.moveYaw || 0;
            const fwdBX = Math.sin(yawB);
            const fwdBZ = Math.cos(yawB);
            const alongB = dx * fwdBX + dz * fwdBZ;
            if (alongB > 0 && alongB > 0.50 * d && Math.abs(dx * fwdBZ - dz * fwdBX) < 0.36) {
              const tY = Math.max(0, Math.min(1, (d - 0.36) / yieldDenom));
              const scB = minSpeedScale + (1.0 - minSpeedScale) * tY;
              if (scB < speedScale[idxB]) speedScale[idxB] = scB;
            }
          }
        }
      }
    }

    for (let a = 0; a < nActive; a++) {
      if (!activeMovable[a]) continue;
      const idx = activeIdx[a];
      const px = pushX[idx];
      const pz = pushZ[idx];
      const magSq = px * px + pz * pz;
      if (magSq > maxPushSq) {
        const s = maxPushStep / Math.sqrt(magSq);
        pushX[idx] = px * s;
        pushZ[idx] = pz * s;
      }
    }

    return nActive;
  }

  return { pushX, pushZ, speedScale, update };
}
