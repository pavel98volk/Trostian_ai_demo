/**
 * Zero-allocation LoD-gated soft skier-to-skier collision avoidance.
 *
 * Only processes skiers that are currently visible (`wasVisible`) and within
 * `camRadiusU` of the camera, writing bounded per-frame horizontal offsets into
 * `pushX`/`pushZ` for moving skiers while treating resting/falling skiers as
 * static obstacles.
 */
export function createSkierAvoidance(
  maxSkiers,
  {
    camRadiusU = 85,
    minSepU = 0.42,
    pushStrength = 2.6,
    maxPushStep = 0.08,
  } = {}
) {
  const camRadiusSq = camRadiusU * camRadiusU;
  const maxPushSq = maxPushStep * maxPushStep;

  const activeIdx = new Int32Array(maxSkiers);
  const activeMovable = new Uint8Array(maxSkiers);
  const pushX = new Float32Array(maxSkiers);
  const pushZ = new Float32Array(maxSkiers);
  let prevActiveCount = 0;

  function update(skiers, camPos, dt) {
    for (let k = 0; k < prevActiveCount; k++) {
      const idx = activeIdx[k];
      pushX[idx] = 0;
      pushZ[idx] = 0;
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
        (sk.lastHalfW ?? 1.0) >= 0.14;
      const obstacle = !movable && (sk.state === 'RESTING' || sk.state === 'FALLING');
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
        const dx = ax - skB.pos.x;
        const dz = az - skB.pos.z;
        if (dx > sep || dx < -sep || dz > sep || dz < -sep) continue;

        const d2 = dx * dx + dz * dz;
        if (d2 >= sep * sep) continue;

        let nx;
        let nz;
        let d;
        if (d2 > 1e-6) {
          d = Math.sqrt(d2);
          nx = dx / d;
          nz = dz / d;
        } else {
          const yaw = skA.moveYaw || 0;
          nx = Math.cos(yaw);
          nz = -Math.sin(yaw);
          d = 0;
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

  return { pushX, pushZ, update };
}
