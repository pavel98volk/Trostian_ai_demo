import * as THREE from 'three';

function createSoftPuffTexture() {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const gCtx = c.getContext('2d');
  if (gCtx) {
    const grd = gCtx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
    grd.addColorStop(0.0, 'rgba(255, 255, 255, 0.92)');
    grd.addColorStop(0.42, 'rgba(242, 248, 255, 0.48)');
    grd.addColorStop(1.0, 'rgba(242, 248, 255, 0.0)');
    gCtx.fillStyle = grd;
    gCtx.fillRect(0, 0, size, size);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/**
 * Lightweight rotor-wash snow/dust particle plume emitted under the drone when
 * hovering or skimming close to the ground. Positioned slightly ahead of the
 * drone so low-altitude dust is subtly caught by the lower fringe of the FPV lens.
 *
 * Zero per-frame allocations; hides the Points mesh when inactive (0 draw calls).
 */
export function createFpvGroundDust(scene, { isMobile = false } = {}) {
  const MAX_PARTICLES = isMobile ? 32 : 56;
  const positions = new Float32Array(MAX_PARTICLES * 3);
  const velX = new Float32Array(MAX_PARTICLES);
  const velY = new Float32Array(MAX_PARTICLES);
  const velZ = new Float32Array(MAX_PARTICLES);
  const age = new Float32Array(MAX_PARTICLES);
  const maxAge = new Float32Array(MAX_PARTICLES);
  const alive = new Uint8Array(MAX_PARTICLES);

  // Park unused particles far below terrain
  for (let i = 0; i < MAX_PARTICLES; i++) {
    positions[i * 3 + 1] = -9999;
  }

  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', posAttr);

  const tex = createSoftPuffTexture();
  const snowColor = new THREE.Color('#eef6ff');
  const summerDustColor = new THREE.Color('#d8cfc2');
  const mat = new THREE.PointsMaterial({
    map: tex,
    color: snowColor.clone(),
    size: isMobile ? 0.16 : 0.14,
    transparent: true,
    opacity: 0.0,
    depthWrite: false,
    sizeAttenuation: true,
  });

  const points = new THREE.Points(geo, mat);
  points.name = 'FpvGroundDust';
  points.frustumCulled = false;
  points.visible = false;
  scene.add(points);

  let spawnCursor = 0;
  let spawnAccum = 0;
  let activeCount = 0;

  function spawnOne(dronePosU, droneFwd, groundY, intensity) {
    const i = spawnCursor;
    spawnCursor = (spawnCursor + 1) % MAX_PARTICLES;
    if (!alive[i]) activeCount++;
    alive[i] = 1;
    age[i] = 0;
    maxAge[i] = 0.45 + Math.random() * 0.55;

    // ~45% bias slightly forward so lower fringe of FPV camera catches the billowing plume
    const fwdBias = Math.random() < 0.45 ? 0.06 + Math.random() * 0.22 : -0.04 + Math.random() * 0.10;
    const fx = droneFwd.x;
    const fz = droneFwd.z;
    const fLen = Math.hypot(fx, fz) || 1;
    const dirX = fx / fLen;
    const dirZ = fz / fLen;

    const ang = Math.random() * Math.PI * 2;
    const rad = Math.random() * 0.08;
    const sx = dronePosU.x + dirX * fwdBias + Math.cos(ang) * rad;
    const sz = dronePosU.z + dirZ * fwdBias + Math.sin(ang) * rad;
    const sy = groundY + 0.015 + Math.random() * 0.03;

    positions[i * 3 + 0] = sx;
    positions[i * 3 + 1] = sy;
    positions[i * 3 + 2] = sz;

    const outSpd = (0.42 + Math.random() * 0.95) * (0.55 + intensity * 0.65);
    velX[i] = Math.cos(ang) * outSpd + dirX * fwdBias * 0.8;
    velZ[i] = Math.sin(ang) * outSpd + dirZ * fwdBias * 0.8;
    velY[i] = (0.24 + Math.random() * 0.52) * (0.6 + intensity * 0.6);
  }

  function update(dt, dronePosU, droneFwd, groundY, intensity, snowMix = 1.0) {
    const clampedDt = dt > 0.05 ? 0.05 : dt;

    if (intensity > 0.03) {
      const rate = (isMobile ? 22 : 42) * intensity;
      spawnAccum += clampedDt * rate;
      let toSpawn = Math.floor(spawnAccum);
      if (toSpawn > 6) toSpawn = 6;
      spawnAccum -= toSpawn;
      for (let s = 0; s < toSpawn; s++) {
        spawnOne(dronePosU, droneFwd, groundY, intensity);
      }
    } else {
      spawnAccum = 0;
    }

    if (activeCount === 0) {
      points.visible = false;
      return;
    }

    let dirty = false;
    const drag = Math.exp(-clampedDt * 2.4);
    for (let i = 0; i < MAX_PARTICLES; i++) {
      if (!alive[i]) continue;
      dirty = true;
      age[i] += clampedDt;
      if (age[i] >= maxAge[i]) {
        alive[i] = 0;
        positions[i * 3 + 1] = -9999;
        activeCount--;
        continue;
      }

      velX[i] *= drag;
      velZ[i] *= drag;
      velY[i] = (velY[i] - 0.65 * clampedDt) * drag;

      positions[i * 3 + 0] += velX[i] * clampedDt;
      positions[i * 3 + 1] += velY[i] * clampedDt;
      positions[i * 3 + 2] += velZ[i] * clampedDt;
    }

    if (dirty) posAttr.needsUpdate = true;

    const sm = snowMix < 0 ? 0 : snowMix > 1 ? 1 : snowMix;
    mat.color.copy(summerDustColor).lerp(snowColor, sm);
    const targetOp = (0.34 + 0.24 * sm) * Math.max(0.28, Math.min(1, intensity * 1.15));
    mat.opacity = activeCount > 0 ? targetOp : 0;
    points.visible = activeCount > 0;
  }

  function reset() {
    for (let i = 0; i < MAX_PARTICLES; i++) {
      alive[i] = 0;
      positions[i * 3 + 1] = -9999;
    }
    activeCount = 0;
    spawnAccum = 0;
    posAttr.needsUpdate = true;
    points.visible = false;
  }

  function dispose() {
    scene.remove(points);
    geo.dispose();
    mat.dispose();
    tex.dispose();
  }

  return {
    update,
    reset,
    dispose,
  };
}
