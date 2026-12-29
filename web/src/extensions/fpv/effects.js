/**
 * Subtle anime-style close-pass edge speed lines, dynamic FOV kick,
 * propwash micro-tremor, and impact camera shake/flash.
 * No audio. Zero per-frame allocations.
 */
export function createFpvEffects(uiRoot) {
  const canvas = document.createElement('canvas');
  canvas.className = 'fpv-fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  uiRoot.appendChild(canvas);

  const ctx = canvas.getContext('2d');
  let width = 1;
  let height = 1;
  let dpr = 1;

  // Effect state
  let passIntensity = 0; // 0..1 smoothed close-pass anime line intensity
  let shakeMag = 0;
  let crashFlash = 0;
  let clock = 0;
  let streamPhase = 0;
  let foeOffX = 0;
  let foeOffY = 0;
  let flowDir = 1;
  let enabled = true;
  let lastWasDirty = false;
  let currentFovOffset = 0;

  // Pre-allocated triangular anime close-pass wedge seeds (wider near screen corners)
  const LINE_COUNT = 52;
  const lineAngles = new Float32Array(LINE_COUNT);
  const lineSpeeds = new Float32Array(LINE_COUNT);
  const lineSeeds = new Float32Array(LINE_COUNT);
  const lineReach = new Float32Array(LINE_COUNT);
  const lineWidthScale = new Float32Array(LINE_COUNT);
  for (let i = 0; i < LINE_COUNT; i++) {
    const h1 = Math.sin(i * 12.9898 + 0.3) * 0.5 + 0.5;
    const h2 = Math.sin(i * 78.233 + 1.9) * 0.5 + 0.5;
    const h3 = Math.sin(i * 37.719 + 4.1) * 0.5 + 0.5;
    lineAngles[i] = (i / LINE_COUNT) * Math.PI * 2 + (h1 - 0.5) * 0.19;
    lineSpeeds[i] = 1.7 + h2 * 2.4;
    lineSeeds[i] = h3;
    lineReach[i] = 0.56 + h1 * 0.22; // varied inner tip depth
    lineWidthScale[i] = 0.55 + h2 * 1.15; // varied wedge width
  }

  // Reusable output object (zero allocations)
  const shakeOut = {
    pitch: 0,
    yaw: 0,
    roll: 0,
    fovOffset: 0,
    impactBoost: 0,
  };

  function resize() {
    dpr = Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    if (ctx) ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    lastWasDirty = true;
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    if (!enabled && lastWasDirty && ctx) {
      ctx.clearRect(0, 0, width, height);
      lastWasDirty = false;
      passIntensity = 0;
      crashFlash = 0;
    }
  }

  function triggerImpact(severity, speedMps) {
    const mag = Math.min(1.0, speedMps / 18.0);
    if (severity === 'crash') {
      shakeMag = Math.max(shakeMag, 0.085 + mag * 0.08);
      crashFlash = 0.52;
    } else {
      shakeMag = Math.max(shakeMag, 0.02 + mag * 0.035);
    }
  }

  function clearCanvas() {
    if (lastWasDirty && ctx) {
      ctx.clearRect(0, 0, width, height);
      lastWasDirty = false;
    }
  }

  function update(dt, speedMps, closestDistU, propwashIntensity, camVelM = null) {
    clock += dt;

    // Velocity-directed Focus of Expansion (relative to camera view direction)
    let rawFoeX = 0;
    let rawFoeY = 0;
    if (camVelM && speedMps > 1.5) {
      const vx = camVelM.x / speedMps;
      const vy = camVelM.y / speedMps;
      const fwd = -camVelM.z / speedMps;
      flowDir = fwd < -0.25 ? -1 : 1;
      const denom = Math.max(0.38, Math.abs(fwd) + 0.28);
      const signFlip = flowDir;
      rawFoeX = (vx * signFlip) / denom;
      rawFoeY = (-vy * signFlip) / denom;
      if (rawFoeX < -0.92) rawFoeX = -0.92;
      else if (rawFoeX > 0.92) rawFoeX = 0.92;
      if (rawFoeY < -0.92) rawFoeY = -0.92;
      else if (rawFoeY > 0.92) rawFoeY = 0.92;
    } else {
      flowDir = 1;
    }
    const foeA = Math.min(1, dt * 8.0);
    foeOffX += (rawFoeX - foeOffX) * foeA;
    foeOffY += (rawFoeY - foeOffY) * foeA;

    // Speed-scaled wedge animation phase (41.667 m/s = 150 km/h)
    const speedNorm = Math.min(1.4, speedMps / 41.667);
    streamPhase += dt * (0.35 + 1.95 * speedNorm) * flowDir;

    // Speed-reactive horizontal FOV kick (subtle +0° to +4.5° — avoids IMAX stretch)
    const targetFovOff = enabled ? Math.min(4.5, Math.max(0, (speedMps - 12.0) * 0.18)) : 0;
    currentFovOffset += (targetFovOff - currentFovOffset) * Math.min(1, dt * 5.0);
    shakeOut.fovOffset = currentFovOffset;

    // Compute camera shake (impact decay + subtle propwash tremor)
    shakeMag *= Math.exp(-dt * 9.5);
    if (shakeMag < 0.0005) shakeMag = 0;
    shakeOut.impactBoost = Math.min(1, crashFlash * 1.4 + shakeMag * 6.0);

    const washShake = propwashIntensity * 0.0085;
    const totalShake = shakeMag + washShake;
    if (totalShake > 0.0004) {
      shakeOut.pitch = Math.sin(clock * 47.0) * totalShake;
      shakeOut.yaw = Math.cos(clock * 41.3 + 1.2) * totalShake * 0.7;
      shakeOut.roll = Math.sin(clock * 53.7 + 2.4) * totalShake * 0.9;
    } else {
      shakeOut.pitch = 0;
      shakeOut.yaw = 0;
      shakeOut.roll = 0;
    }

    // Varied triangular anime close-pass trigger:
    // - Open air: starts at 80 km/h (22.222 m/s), reaches full visibility at 150 km/h (41.667 m/s)
    // - Near surfaces: skimming within 4.2 m (0.42 u) above ~23 km/h (6.5 m/s)
    let targetPass = 0;
    if (enabled) {
      const proxTerm =
        closestDistU < 0.42 && speedMps > 6.5
          ? Math.pow(Math.max(0, 1 - closestDistU / 0.42), 0.85) *
            Math.min(1, (speedMps - 6.5) / 18.0) *
            0.78
          : 0;
      let highSpeedTerm = 0;
      if (speedMps > 22.222) {
        const t = Math.min(1, (speedMps - 22.222) / (41.667 - 22.222));
        highSpeedTerm = t * (0.7 + 0.3 * t);
      }
      targetPass = Math.max(proxTerm, highSpeedTerm);
    }

    const rate = targetPass > passIntensity ? 12.0 : 4.2;
    passIntensity += (targetPass - passIntensity) * Math.min(1, dt * rate);
    if (passIntensity < 0.008) passIntensity = 0;

    crashFlash = Math.max(0, crashFlash - dt * 1.45);

    if (!ctx) return shakeOut;
    if (!enabled && crashFlash <= 0.005) {
      clearCanvas();
      return shakeOut;
    }

    if (passIntensity <= 0.008 && crashFlash <= 0.005) {
      clearCanvas();
      return shakeOut;
    }

    ctx.clearRect(0, 0, width, height);
    lastWasDirty = true;

    const cx = width * 0.5;
    const cy = height * 0.5;
    const outerR = Math.hypot(cx, cy) * 1.06;
    const originX = cx + foeOffX * (width * 0.42);
    const originY = cy + foeOffY * (height * 0.42);

    // Varied tapering triangular wedges anchored to viewport edges, pointing toward Focus of Expansion
    if (passIntensity > 0.008) {
      const baseAlpha = 0.28 + 0.46 * passIntensity;

      for (let i = 0; i < LINE_COUNT; i++) {
        const rawPulse = (streamPhase * lineSpeeds[i] + lineSeeds[i]) % 1.0;
        const pulse = rawPulse < 0 ? rawPulse + 1.0 : rawPulse;
        const flicker = Math.sin(pulse * Math.PI);
        const alpha = baseAlpha * flicker * (0.42 + 0.58 * lineSeeds[i]);
        if (alpha < 0.025) continue;

        const angle = lineAngles[i] + Math.sin(clock * 5.2 + i) * 0.01;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const perpX = -sinA;
        const perpY = cosA;

        // Ray-box intersection so wedges stay pinned to viewport perimeter even when FoE shifts
        const tx = cosA > 1e-4 ? (width - originX) / cosA : cosA < -1e-4 ? -originX / cosA : 1e6;
        const ty = sinA > 1e-4 ? (height - originY) / sinA : sinA < -1e-4 ? -originY / sinA : 1e6;
        const edgeDist = tx < ty ? tx : ty;

        // Emphasize wedges near diagonals / corners (sin(2*angle) peaks at ±45°, ±135°)
        const cornerWeight = Math.abs(Math.sin(2 * angle));
        const innerFrac = lineReach[i] + 0.14 * (1 - passIntensity) - 0.06 * cornerWeight + pulse * 0.07;
        const rIn = edgeDist * innerFrac;
        const rOut = edgeDist * (1.03 + pulse * 0.05);

        const tipX = originX + cosA * rIn;
        const tipY = originY + sinA * rIn;
        const baseX = originX + cosA * rOut;
        const baseY = originY + sinA * rOut;
        const halfW =
          (2.0 + passIntensity * 5.2) *
          lineWidthScale[i] *
          (0.55 + 1.35 * cornerWeight);

        // Subtle dark contrast wedge underneath so bright tips read over snow & sky
        const haloW = halfW + 1.6;
        ctx.fillStyle = `rgba(12, 24, 46, ${(alpha * 0.36).toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(baseX + perpX * haloW, baseY + perpY * haloW);
        ctx.lineTo(baseX - perpX * haloW, baseY - perpY * haloW);
        ctx.closePath();
        ctx.fill();

        // Crisp tapering anime wedge
        ctx.fillStyle = `rgba(244, 250, 255, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.moveTo(tipX, tipY);
        ctx.lineTo(baseX + perpX * halfW, baseY + perpY * halfW);
        ctx.lineTo(baseX - perpX * halfW, baseY - perpY * halfW);
        ctx.closePath();
        ctx.fill();
      }
    }

    // Brief muted red vignette flash on hard crash
    if (crashFlash > 0.005) {
      const grd = ctx.createRadialGradient(
        cx, cy, Math.min(cx, cy) * 0.55,
        cx, cy, outerR
      );
      grd.addColorStop(0, 'rgba(239, 68, 68, 0)');
      grd.addColorStop(1, `rgba(220, 38, 38, ${(crashFlash * 0.38).toFixed(3)})`);
      ctx.fillStyle = grd;
      ctx.fillRect(0, 0, width, height);
    }

    return shakeOut;
  }

  function reset() {
    passIntensity = 0;
    shakeMag = 0;
    crashFlash = 0;
    currentFovOffset = 0;
    foeOffX = 0;
    foeOffY = 0;
    flowDir = 1;
    clearCanvas();
  }

  function dispose() {
    canvas.remove();
  }

  resize();

  return {
    resize,
    setEnabled,
    triggerImpact,
    update,
    reset,
    dispose,
  };
}
