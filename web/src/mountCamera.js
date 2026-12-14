import * as THREE from 'three';

export const MOUNT_MIN_POLAR = THREE.MathUtils.degToRad(40);
export const MOUNT_MAX_POLAR = THREE.MathUtils.degToRad(62);
export const MOUNT_MIN_DIST = 15;
export const MOUNT_MAX_DIST = 380;
export const MOUNT_BASE_RHO = 106.0;
export const MOUNT_BASE_LOBES = [
  { azim: THREE.MathUtils.degToRad(-163.1), extra: 88.0, power: 6 }, // Low West base
  { azim: THREE.MathUtils.degToRad(72.7), extra: 31.0, power: 12 }, // 12-та станція mid-station
];
export const MOUNT_MAX_HORIZ_RATIO = 11.0;
export const MOUNT_VERT_GAIN = 1.15;
export const MOUNT_SMOOTH_TAU = 0.055;
export const MOUNT_FLICK_WINDOW_MS = 100;
export const MOUNT_FLICK_STALE_MS = 90;
export const MOUNT_FLICK_MIN_DRAG_PX = 10;
export const MOUNT_FLICK_MIN_NORM_SPEED = 0.18;
export const MOUNT_FLICK_BOOST_GAIN = 0.35;
export const MOUNT_FLICK_BOOST_CAP = 5.0;
export const MOUNT_FLICK_DECAY_TAU = 0.42;
export const MOUNT_FLICK_MAX_YAW_SPEED = 4.5;
export const MOUNT_FLICK_MAX_RHO_SPEED = 220;

/**
 * Smooth periodic maximum radial distance from the summit axis as a function of azimuth angle.
 */
export function getMountMaxRho(yaw) {
  let rho = MOUNT_BASE_RHO;
  for (let i = 0; i < MOUNT_BASE_LOBES.length; i++) {
    const lobe = MOUNT_BASE_LOBES[i];
    const align = Math.max(0, Math.cos(yaw - lobe.azim));
    if (align > 0) rho += lobe.extra * Math.pow(align, lobe.power);
  }
  return rho;
}

/**
 * Maps radial distance from summit axis to camera polar angle, capped at MOUNT_MAX_POLAR beyond MOUNT_BASE_RHO.
 */
export function getMountPolarFromRho(rho) {
  const t = THREE.MathUtils.clamp(rho / MOUNT_BASE_RHO, 0, 1);
  return THREE.MathUtils.lerp(MOUNT_MIN_POLAR, MOUNT_MAX_POLAR, t);
}

/**
 * Dedicated Mount View camera controller: terrain heightfield pick on press,
 * grab-and-rotate azimuth scaling, decoupled radial slope slide, and exponential smoothing.
 */
export function createMountCamera({
  camera,
  domElement,
  target,
  mountPivot,
  sampleTerrainY,
  terrainBounds,
  onUserInteract,
}) {
  const { widthU, heightU, zMinU, zMaxU } = terrainBounds;
  const halfW = widthU * 0.5;
  const halfH = heightU * 0.5;
  const minY = zMinU - 2.0;
  const maxY = zMaxU + 2.0;

  const sRaycaster = new THREE.Raycaster();
  const sNdc = new THREE.Vector2();
  const sHitPt = new THREE.Vector3();

  let yaw = 0;
  let rho = 0;
  let dist = 235;
  let targetYaw = 0;
  let targetRho = 0;
  let targetDist = 235;

  let enabled = false;
  const activePointers = new Map();
  let prevPinchDist = 0;
  let dragDCam = 235;
  let dragHorizRatio = 1.0;

  const HIST_SIZE = 8;
  const histT = new Float64Array(HIST_SIZE);
  const histDYaw = new Float64Array(HIST_SIZE);
  const histDRho = new Float64Array(HIST_SIZE);
  const histPx = new Float64Array(HIST_SIZE);
  let histHead = 0;
  let histCount = 0;
  let dragStartTime = 0;
  let lastMoveTime = 0;
  let dragTotalPx = 0;
  let wasMultiTouch = false;
  let velYaw = 0;
  let velRho = 0;

  function resetDragHistory() {
    histHead = 0;
    histCount = 0;
    dragTotalPx = 0;
    dragStartTime = 0;
    lastMoveTime = 0;
  }

  function stopInertia({ snapTarget = false } = {}) {
    velYaw = 0;
    velRho = 0;
    if (snapTarget) {
      targetYaw = yaw;
      targetRho = rho;
    }
  }

  function recordDragSample(nowMs, stepYaw, stepRho, stepPx) {
    histT[histHead] = nowMs;
    histDYaw[histHead] = stepYaw;
    histDRho[histHead] = stepRho;
    histPx[histHead] = stepPx;
    histHead = (histHead + 1) % HIST_SIZE;
    if (histCount < HIST_SIZE) histCount++;
    lastMoveTime = nowMs;
    dragTotalPx += stepPx;
  }

  function launchFlickFromHistory(nowMs) {
    if (
      wasMultiTouch ||
      histCount === 0 ||
      dragTotalPx < MOUNT_FLICK_MIN_DRAG_PX ||
      nowMs - lastMoveTime > MOUNT_FLICK_STALE_MS
    ) {
      return;
    }
    let sumDYaw = 0;
    let sumDRho = 0;
    let sumPx = 0;
    for (let i = 0; i < histCount; i++) {
      const idx = (histHead - 1 - i + HIST_SIZE) % HIST_SIZE;
      if (nowMs - histT[idx] <= MOUNT_FLICK_WINDOW_MS) {
        sumDYaw += histDYaw[idx];
        sumDRho += histDRho[idx];
        sumPx += histPx[idx];
      }
    }
    const windowStart = Math.max(dragStartTime, nowMs - MOUNT_FLICK_WINDOW_MS);
    const spanSec = Math.max(0.025, (nowMs - windowStart) / 1000);
    const vpH = Math.max(1, domElement.clientHeight);
    const normSpeed = (sumPx / vpH) / spanSec;
    if (normSpeed < MOUNT_FLICK_MIN_NORM_SPEED) return;

    const boost = 1 + MOUNT_FLICK_BOOST_GAIN * Math.min(normSpeed, MOUNT_FLICK_BOOST_CAP);
    velYaw = THREE.MathUtils.clamp(
      (sumDYaw / spanSec) * boost,
      -MOUNT_FLICK_MAX_YAW_SPEED,
      MOUNT_FLICK_MAX_YAW_SPEED
    );
    velRho = THREE.MathUtils.clamp(
      (sumDRho / spanSec) * boost,
      -MOUNT_FLICK_MAX_RHO_SPEED,
      MOUNT_FLICK_MAX_RHO_SPEED
    );
  }

  function sampleSmoothMountTargetY(x, z) {
    const r = 6.0;
    return (
      sampleTerrainY(x, z) * 0.4 +
      (sampleTerrainY(x + r, z) +
        sampleTerrainY(x - r, z) +
        sampleTerrainY(x, z + r) +
        sampleTerrainY(x, z - r)) *
        0.15
    );
  }

  function pickTerrainAtClientXY(clientX, clientY, outPt) {
    const rect = domElement.getBoundingClientRect();
    if (rect.width <= 0 || rect.height <= 0) return false;
    sNdc.set(
      ((clientX - rect.left) / rect.width) * 2 - 1,
      -((clientY - rect.top) / rect.height) * 2 + 1
    );
    sRaycaster.setFromCamera(sNdc, camera);
    const ox = sRaycaster.ray.origin.x;
    const oy = sRaycaster.ray.origin.y;
    const oz = sRaycaster.ray.origin.z;
    const dx = sRaycaster.ray.direction.x;
    const dy = sRaycaster.ray.direction.y;
    const dz = sRaycaster.ray.direction.z;

    let tMin = 0;
    let tMax = Infinity;

    if (Math.abs(dx) < 1e-8) {
      if (ox < -halfW || ox > halfW) return false;
    } else {
      const inv = 1 / dx;
      let t0 = (-halfW - ox) * inv;
      let t1 = (halfW - ox) * inv;
      if (t0 > t1) {
        const tmp = t0;
        t0 = t1;
        t1 = tmp;
      }
      if (t0 > tMin) tMin = t0;
      if (t1 < tMax) tMax = t1;
      if (tMax < tMin) return false;
    }

    if (Math.abs(dy) < 1e-8) {
      if (oy < minY || oy > maxY) return false;
    } else {
      const inv = 1 / dy;
      let t0 = (minY - oy) * inv;
      let t1 = (maxY - oy) * inv;
      if (t0 > t1) {
        const tmp = t0;
        t0 = t1;
        t1 = tmp;
      }
      if (t0 > tMin) tMin = t0;
      if (t1 < tMax) tMax = t1;
      if (tMax < tMin) return false;
    }

    if (Math.abs(dz) < 1e-8) {
      if (oz < -halfH || oz > halfH) return false;
    } else {
      const inv = 1 / dz;
      let t0 = (-halfH - oz) * inv;
      let t1 = (halfH - oz) * inv;
      if (t0 > t1) {
        const tmp = t0;
        t0 = t1;
        t1 = tmp;
      }
      if (t0 > tMin) tMin = t0;
      if (t1 < tMax) tMax = t1;
      if (tMax < tMin) return false;
    }

    tMin = Math.max(0, tMin);
    if (tMax <= tMin) return false;

    const startX = ox + dx * tMin;
    const startY = oy + dy * tMin;
    const startZ = oz + dz * tMin;
    if (startY <= sampleTerrainY(startX, startZ)) {
      outPt.set(startX, startY, startZ);
      return true;
    }

    const span = tMax - tMin;
    const steps = Math.min(96, Math.max(32, Math.ceil(span / 4)));
    const dt = span / steps;
    let prevT = tMin;

    for (let i = 1; i <= steps; i++) {
      const t = tMin + i * dt;
      const px = ox + dx * t;
      const py = oy + dy * t;
      const pz = oz + dz * t;
      if (py <= sampleTerrainY(px, pz)) {
        let lo = prevT;
        let hi = t;
        for (let b = 0; b < 7; b++) {
          const mid = (lo + hi) * 0.5;
          const mx = ox + dx * mid;
          const my = oy + dy * mid;
          const mz = oz + dz * mid;
          if (my <= sampleTerrainY(mx, mz)) {
            hi = mid;
          } else {
            lo = mid;
          }
        }
        const hitT = (lo + hi) * 0.5;
        const hx = ox + dx * hitT;
        const hz = oz + dz * hitT;
        outPt.set(hx, sampleTerrainY(hx, hz), hz);
        return true;
      }
      prevT = t;
    }

    return false;
  }

  function latchDragPick(clientX, clientY) {
    let dAxis;
    if (pickTerrainAtClientXY(clientX, clientY, sHitPt)) {
      const rawDCam = camera.position.distanceTo(sHitPt);
      dragDCam = THREE.MathUtils.clamp(
        rawDCam,
        Math.max(MOUNT_MIN_DIST, dist * 0.4),
        Math.min(MOUNT_MAX_DIST, dist * 1.8)
      );
      dAxis = Math.hypot(sHitPt.x - mountPivot.x, sHitPt.z - mountPivot.z);
    } else {
      dragDCam = dist;
      dAxis = rho;
    }
    dragHorizRatio = Math.min(dragDCam / Math.max(dAxis, 1e-3), MOUNT_MAX_HORIZ_RATIO);
  }

  function computeTwoPointerDist() {
    const it = activePointers.values();
    const a = it.next().value;
    const b = it.next().value;
    if (!a || !b) return 0;
    return Math.hypot(b.x - a.x, b.y - a.y);
  }

  function applyToCamera() {
    const polar = getMountPolarFromRho(rho);
    const dirX = Math.sin(yaw);
    const dirZ = Math.cos(yaw);
    const tx = mountPivot.x + dirX * rho;
    const tz = mountPivot.z + dirZ * rho;
    const ty = sampleSmoothMountTargetY(tx, tz);
    target.set(tx, ty, tz);

    const horiz = dist * Math.sin(polar);
    camera.position.set(tx + horiz * dirX, ty + dist * Math.cos(polar), tz + horiz * dirZ);
    const camGroundY = sampleTerrainY(camera.position.x, camera.position.z);
    if (camera.position.y < camGroundY + 2.5) {
      camera.position.y = camGroundY + 2.5;
    }
    camera.lookAt(target);
  }

  function cancelInteraction() {
    activePointers.clear();
    prevPinchDist = 0;
    wasMultiTouch = false;
    stopInertia();
    resetDragHistory();
  }

  function onPointerDown(e) {
    if (!enabled || (e.pointerType === 'mouse' && e.button !== 0)) return;
    onUserInteract?.();
    stopInertia({ snapTarget: true });
    activePointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    try {
      domElement.setPointerCapture(e.pointerId);
    } catch (_) {}
    if (activePointers.size === 1) {
      wasMultiTouch = false;
      resetDragHistory();
      const nowMs = performance.now();
      dragStartTime = nowMs;
      lastMoveTime = nowMs;
      latchDragPick(e.clientX, e.clientY);
      if (e.pointerType === 'mouse') {
        domElement.style.cursor = 'grabbing';
      }
    } else if (activePointers.size >= 2) {
      wasMultiTouch = true;
      resetDragHistory();
      if (activePointers.size === 2) {
        prevPinchDist = computeTwoPointerDist();
      }
    }
  }

  function onPointerMove(e) {
    if (!enabled || !activePointers.has(e.pointerId)) return;
    const pt = activePointers.get(e.pointerId);
    if (activePointers.size === 1) {
      const dx = e.clientX - pt.x;
      const dy = e.clientY - pt.y;
      pt.x = e.clientX;
      pt.y = e.clientY;
      const vpH = Math.max(1, domElement.clientHeight);
      const worldPerPxAtUnitDist = (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) * 0.5)) / vpH;
      const stepYaw = -dx * worldPerPxAtUnitDist * dragHorizRatio;
      const stepRho = -dy * worldPerPxAtUnitDist * dragDCam * MOUNT_VERT_GAIN;
      targetYaw += stepYaw;
      targetRho = THREE.MathUtils.clamp(targetRho + stepRho, 0, getMountMaxRho(targetYaw));
      recordDragSample(performance.now(), stepYaw, stepRho, Math.hypot(dx, dy));
    } else if (activePointers.size === 2) {
      pt.x = e.clientX;
      pt.y = e.clientY;
      const pinchDist = computeTwoPointerDist();
      if (prevPinchDist > 1 && pinchDist > 1) {
        targetDist = THREE.MathUtils.clamp(
          targetDist * (prevPinchDist / pinchDist),
          MOUNT_MIN_DIST,
          MOUNT_MAX_DIST
        );
      }
      prevPinchDist = pinchDist;
    } else {
      pt.x = e.clientX;
      pt.y = e.clientY;
    }
  }

  function handlePointerEnd(e, allowFlick) {
    if (!activePointers.has(e.pointerId)) return;
    activePointers.delete(e.pointerId);
    if (activePointers.size === 1) {
      const remaining = activePointers.values().next().value;
      if (remaining) {
        latchDragPick(remaining.x, remaining.y);
      }
      prevPinchDist = 0;
      resetDragHistory();
    } else if (activePointers.size === 0) {
      prevPinchDist = 0;
      if (allowFlick) {
        launchFlickFromHistory(performance.now());
      }
      resetDragHistory();
      wasMultiTouch = false;
      if (enabled && e.pointerType === 'mouse') {
        domElement.style.cursor = 'grab';
      }
    }
  }

  const onPointerUp = (e) => handlePointerEnd(e, true);
  const onPointerCancel = (e) => handlePointerEnd(e, false);

  function onWheel(e) {
    if (!enabled) return;
    e.preventDefault();
    onUserInteract?.();
    let deltaY = e.deltaY;
    if (e.deltaMode === 1) deltaY *= 16;
    else if (e.deltaMode === 2) deltaY *= 400;
    deltaY = THREE.MathUtils.clamp(deltaY, -240, 240);
    targetDist = THREE.MathUtils.clamp(
      targetDist * Math.exp(deltaY * 0.0014),
      MOUNT_MIN_DIST,
      MOUNT_MAX_DIST
    );
  }

  domElement.addEventListener('pointerdown', onPointerDown);
  domElement.addEventListener('pointermove', onPointerMove);
  domElement.addEventListener('pointerup', onPointerUp);
  domElement.addEventListener('pointercancel', onPointerCancel);
  domElement.addEventListener('lostpointercapture', onPointerCancel);
  domElement.addEventListener('wheel', onWheel, { passive: false });
  window.addEventListener('blur', cancelInteraction);

  function setPose({ yaw: nextYaw, rho: nextRho, dist: nextDist }, { snap = true } = {}) {
    stopInertia();
    resetDragHistory();
    const clampedDist = THREE.MathUtils.clamp(nextDist, MOUNT_MIN_DIST, MOUNT_MAX_DIST);
    const clampedRho = THREE.MathUtils.clamp(nextRho, 0, getMountMaxRho(nextYaw));
    targetYaw = nextYaw;
    targetRho = clampedRho;
    targetDist = clampedDist;
    if (snap) {
      yaw = nextYaw;
      rho = clampedRho;
      dist = clampedDist;
    }
    applyToCamera();
  }

  function syncFromCamera(camPos, tgtPos, { inferRhoFromPolar = false } = {}) {
    stopInertia();
    resetDragHistory();
    const dx = camPos.x - tgtPos.x;
    const dy = camPos.y - tgtPos.y;
    const dz = camPos.z - tgtPos.z;
    const horiz = Math.hypot(dx, dz);
    const r = Math.max(1e-4, Math.hypot(horiz, dy));
    const nextYaw = horiz > 1e-4 ? Math.atan2(dx, dz) : yaw;
    const nextDist = THREE.MathUtils.clamp(r, MOUNT_MIN_DIST, MOUNT_MAX_DIST);

    let nextRho;
    if (inferRhoFromPolar) {
      const rawPolar = Math.acos(THREE.MathUtils.clamp(dy / r, -1, 1));
      const polarT = THREE.MathUtils.clamp(
        (rawPolar - MOUNT_MIN_POLAR) / (MOUNT_MAX_POLAR - MOUNT_MIN_POLAR),
        0,
        1
      );
      nextRho = getMountMaxRho(nextYaw) * polarT;
    } else {
      const projRho =
        (tgtPos.x - mountPivot.x) * Math.sin(nextYaw) +
        (tgtPos.z - mountPivot.z) * Math.cos(nextYaw);
      nextRho = THREE.MathUtils.clamp(projRho, 0, getMountMaxRho(nextYaw));
    }

    yaw = nextYaw;
    targetYaw = nextYaw;
    rho = nextRho;
    targetRho = nextRho;
    dist = nextDist;
    targetDist = nextDist;
    applyToCamera();
  }

  function update(dt) {
    const safeDt = Math.min(Math.max(dt, 0), 0.1);
    if (activePointers.size === 0 && (velYaw !== 0 || velRho !== 0) && safeDt > 0) {
      const decay = Math.exp(-safeDt / MOUNT_FLICK_DECAY_TAU);
      const stepScale = MOUNT_FLICK_DECAY_TAU * (1 - decay);
      targetYaw += velYaw * stepScale;
      const nextTargetRho = targetRho + velRho * stepScale;
      const maxTargetRho = getMountMaxRho(targetYaw);
      if (nextTargetRho <= 0) {
        targetRho = 0;
        if (velRho < 0) velRho = 0;
      } else if (nextTargetRho >= maxTargetRho) {
        targetRho = maxTargetRho;
        if (velRho > 0) velRho = 0;
      } else {
        targetRho = nextTargetRho;
      }
      velYaw *= decay;
      velRho *= decay;
      if (Math.abs(velYaw) < 1e-4) velYaw = 0;
      if (Math.abs(velRho) < 1e-4) velRho = 0;
    }

    const alpha = safeDt > 0 ? 1 - Math.exp(-safeDt / MOUNT_SMOOTH_TAU) : 1;
    yaw += (targetYaw - yaw) * alpha;
    rho += (targetRho - rho) * alpha;
    dist += (targetDist - dist) * alpha;
    const maxRho = getMountMaxRho(yaw);
    if (rho > maxRho) rho = maxRho;
    applyToCamera();
  }

  function setEnabled(flag) {
    const next = Boolean(flag);
    if (enabled === next) return;
    enabled = next;
    if (!enabled) {
      cancelInteraction();
    }
  }

  return {
    update,
    setPose,
    syncFromCamera,
    setEnabled,
    cancelInteraction,
    sampleSmoothMountTargetY,
  };
}
