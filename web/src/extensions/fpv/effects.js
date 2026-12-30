/**
 * Anime-style edge speed lines, dynamic FOV kick, propwash micro-tremor,
 * impact camera shake/flash, and minimalist toggleable FPV OSD
 * (open-center crosshair + gravity-aligned horizon dashes).
 * No audio. Zero per-frame heap allocations.
 */
const TWO_PI = Math.PI * 2;
const POOL_SIZE = 8;
const MIN_ANGLE_SEP = 0.78;
const FEATHER = 0.22;
const HEAD_END_P = 0.48;
const TAIL_START_P = 0.36;
const BASE_DUR_LOW = 0.40;
const BASE_DUR_SPAN = 0.18;
const ALT_FADE_MAX_M = 40.0;
const SPEED_MIN_MPS = 80 / 3.6;
const SPEED_MAX_MPS = 150 / 3.6;

// Prebuilt 256-entry RGBA string LUTs (eliminates per-frame string/toFixed allocations)
const WEDGE_LUT = new Array(256);
const HALO_LUT = new Array(256);
for (let i = 0; i < 256; i++) {
  const a = (i / 255).toFixed(3);
  WEDGE_LUT[i] = `rgba(244, 250, 255, ${a})`;
  HALO_LUT[i] = `rgba(12, 24, 46, ${a})`;
}

function clamp01(v) {
  return v < 0 ? 0 : v > 1 ? 1 : v;
}

function baseDurationForSpeed(speedT) {
  return BASE_DUR_LOW - BASE_DUR_SPAN * clamp01(speedT);
}

function evalEnvelope(t, tail0, tail1, head0, head1) {
  const aTail = t <= tail0 ? 0 : t >= tail1 ? 1 : (t - tail0) / (tail1 - tail0);
  const aHead = t >= head1 ? 0 : t <= head0 ? 1 : (head1 - t) / (head1 - head0);
  return aTail < aHead ? aTail : aHead;
}

export function createFpvEffects({ isMobile = false } = {}) {
  const canvas = document.createElement('canvas');
  canvas.className = 'fpv-fx-canvas';
  canvas.setAttribute('aria-hidden', 'true');
  const hudStack = document.getElementById('hud-stack');
  if (hudStack && hudStack.parentNode === document.body) {
    document.body.insertBefore(canvas, hudStack);
  } else {
    document.body.appendChild(canvas);
  }

  const ctx = canvas.getContext('2d');
  let width = 1;
  let height = 1;
  let dpr = 1;
  let cachedCrashGrad = null;

  // Effect state
  let passIntensity = 0;
  let shakeMag = 0;
  let crashFlash = 0;
  let clock = 0;
  let foeOffX = 0;
  let foeOffY = 0;
  let flowDir = 1;
  let enabled = true;
  let osdEnabled = true;
  let lastWasDirty = false;
  let currentFovOffset = 0;

  // Pre-allocated staggered flyby triangle pool
  const maxActive = isMobile ? 5 : 7;
  const slotActive = new Uint8Array(POOL_SIZE);
  const slotProgress = new Float32Array(POOL_SIZE);
  const slotDuration = new Float32Array(POOL_SIZE);
  const slotAngle = new Float32Array(POOL_SIZE);
  const slotReach = new Float32Array(POOL_SIZE);
  const slotWidthScale = new Float32Array(POOL_SIZE);
  const slotAlphaScale = new Float32Array(POOL_SIZE);
  const slotDir = new Int8Array(POOL_SIZE);
  const slotPassAmp = new Float32Array(POOL_SIZE);
  let activeCount = 0;
  let spawnAccum = 0;

  // Pre-allocated stop sorting/dedup buffers
  const stopBuf = new Float32Array(6);
  const stopDedup = new Float32Array(6);
  const envBuf = new Float32Array(6);

  // Reusable output object (zero allocations)
  const shakeOut = {
    pitch: 0,
    yaw: 0,
    roll: 0,
    fovOffset: 0,
    impactBoost: 0,
  };

  function clearPool() {
    slotActive.fill(0);
    activeCount = 0;
    spawnAccum = 0;
  }

  function clearCanvas() {
    if (lastWasDirty && ctx) {
      ctx.clearRect(0, 0, width, height);
      lastWasDirty = false;
    }
  }

  function pickWellSpacedAngle() {
    if (activeCount === 0) return Math.random() * TWO_PI;

    let bestAngle = 0;
    let bestMinDist = -1;
    for (let attempt = 0; attempt < 8; attempt++) {
      const cand = Math.random() * TWO_PI;
      let minDist = Math.PI;
      for (let i = 0; i < POOL_SIZE; i++) {
        if (!slotActive[i]) continue;
        const diff = cand - slotAngle[i];
        const d = Math.abs(Math.atan2(Math.sin(diff), Math.cos(diff)));
        if (d < minDist) minDist = d;
      }
      if (minDist >= MIN_ANGLE_SEP) return cand;
      if (minDist > bestMinDist) {
        bestMinDist = minDist;
        bestAngle = cand;
      }
    }
    return bestAngle;
  }

  function spawnTriangle(avgDur, intensity) {
    let slot = -1;
    for (let i = 0; i < POOL_SIZE; i++) {
      if (!slotActive[i]) {
        slot = i;
        break;
      }
    }
    if (slot < 0) return;

    slotActive[slot] = 1;
    slotProgress[slot] = 0;
    slotDuration[slot] = avgDur * (0.82 + Math.random() * 0.38);
    slotAngle[slot] = pickWellSpacedAngle();
    slotReach[slot] = 0.52 + Math.random() * 0.20;
    slotWidthScale[slot] = 0.65 + Math.random() * 0.80;
    slotAlphaScale[slot] = 0.70 + Math.random() * 0.30;
    slotDir[slot] = flowDir;
    slotPassAmp[slot] = intensity;
    activeCount++;
  }

  function computeEnvelopeStops(tail0, tail1, head0, head1) {
    stopBuf[0] = 0;
    stopBuf[1] = clamp01(tail0);
    stopBuf[2] = clamp01(tail1);
    stopBuf[3] = clamp01(head0);
    stopBuf[4] = clamp01(head1);
    stopBuf[5] = 1;

    for (let i = 1; i < 6; i++) {
      const key = stopBuf[i];
      let j = i - 1;
      while (j >= 0 && stopBuf[j] > key) {
        stopBuf[j + 1] = stopBuf[j];
        j--;
      }
      stopBuf[j + 1] = key;
    }

    let count = 0;
    let lastStop = -1;
    for (let i = 0; i < 6; i++) {
      const t = stopBuf[i];
      if (t - lastStop < 1e-4) continue;
      lastStop = t;
      stopDedup[count] = t;
      envBuf[count] = evalEnvelope(t, tail0, tail1, head0, head1);
      count++;
    }
    return count;
  }

  function buildGradientFromLut(x0, y0, x1, y1, count, lut, peakAlpha) {
    const grad = ctx.createLinearGradient(x0, y0, x1, y1);
    for (let i = 0; i < count; i++) {
      const idx = Math.round(peakAlpha * envBuf[i] * 255);
      grad.addColorStop(stopDedup[i], lut[idx < 0 ? 0 : idx > 255 ? 255 : idx]);
    }
    return grad;
  }

  function fillWedge(tipX, tipY, baseX, baseY, perpX, perpY, halfW, fillStyle) {
    ctx.fillStyle = fillStyle;
    ctx.beginPath();
    ctx.moveTo(tipX, tipY);
    ctx.lineTo(baseX + perpX * halfW, baseY + perpY * halfW);
    ctx.lineTo(baseX - perpX * halfW, baseY - perpY * halfW);
    ctx.closePath();
    ctx.fill();
  }

  function drawOsd(cx, cy, osd) {
    if (!osd || !osd.show) return;

    ctx.save();
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    // 1. Subtle open-center crosshair (4 crisp ticks with dark shadow for snow readability)
    const gap = 7;
    const tickLen = 9;
    ctx.strokeStyle = 'rgba(10, 18, 32, 0.58)';
    ctx.lineWidth = 3.2;
    ctx.beginPath();
    ctx.moveTo(cx - gap - tickLen, cy);
    ctx.lineTo(cx - gap, cy);
    ctx.moveTo(cx + gap, cy);
    ctx.lineTo(cx + gap + tickLen, cy);
    ctx.moveTo(cx, cy - gap - tickLen);
    ctx.lineTo(cx, cy - gap);
    ctx.moveTo(cx, cy + gap);
    ctx.lineTo(cx, cy + gap + tickLen);
    ctx.stroke();

    ctx.strokeStyle = 'rgba(248, 252, 255, 0.88)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    ctx.moveTo(cx - gap - tickLen, cy);
    ctx.lineTo(cx - gap, cy);
    ctx.moveTo(cx + gap, cy);
    ctx.lineTo(cx + gap + tickLen, cy);
    ctx.moveTo(cx, cy - gap - tickLen);
    ctx.lineTo(cx, cy - gap);
    ctx.moveTo(cx, cy + gap);
    ctx.lineTo(cx, cy + gap + tickLen);
    ctx.stroke();

    // 2. Single gravity-aligned horizontal dash on each side of crosshair (angle/acro)
    if ((osd.mode === 'angle' || osd.mode === 'acro') && osd.horizonAlpha > 0.01) {
      const dashInner = 48;
      const dashOuter = 88;

      ctx.save();
      ctx.globalAlpha = osd.horizonAlpha;
      ctx.translate(cx, cy);
      ctx.rotate(osd.horizonAngleRad);

      ctx.strokeStyle = 'rgba(10, 18, 32, 0.54)';
      ctx.lineWidth = 3.0;
      ctx.beginPath();
      ctx.moveTo(-dashOuter, 0);
      ctx.lineTo(-dashInner, 0);
      ctx.moveTo(dashInner, 0);
      ctx.lineTo(dashOuter, 0);
      ctx.stroke();

      ctx.strokeStyle = 'rgba(240, 249, 255, 0.86)';
      ctx.lineWidth = 1.4;
      ctx.beginPath();
      ctx.moveTo(-dashOuter, 0);
      ctx.lineTo(-dashInner, 0);
      ctx.moveTo(dashInner, 0);
      ctx.lineTo(dashOuter, 0);
      ctx.stroke();

      ctx.restore();
    }

    ctx.restore();
  }

  function resize() {
    dpr = isMobile ? 1 : Math.min(window.devicePixelRatio || 1, 1.5);
    width = Math.max(1, window.innerWidth);
    height = Math.max(1, window.innerHeight);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    if (ctx) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const cx = width * 0.5;
      const cy = height * 0.5;
      const outerR = Math.hypot(cx, cy) * 1.06;
      cachedCrashGrad = ctx.createRadialGradient(
        cx, cy, Math.min(cx, cy) * 0.55,
        cx, cy, outerR
      );
      cachedCrashGrad.addColorStop(0, 'rgba(239, 68, 68, 0)');
      cachedCrashGrad.addColorStop(1, 'rgba(220, 38, 38, 0.38)');
    }
    lastWasDirty = false;
  }

  function setEnabled(next) {
    enabled = Boolean(next);
    if (!enabled) {
      clearPool();
      passIntensity = 0;
      crashFlash = 0;
      if (!osdEnabled) clearCanvas();
    }
  }

  function setOsdEnabled(next) {
    osdEnabled = Boolean(next);
    if (!osdEnabled && !enabled && crashFlash <= 0.005) {
      clearCanvas();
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

  function update(dt, speedMps, propwashIntensity, camVelM = null, aglM = 0, osd = null) {
    clock += dt;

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

    const targetFovOff = enabled ? Math.min(4.5, Math.max(0, (speedMps - 12.0) * 0.18)) : 0;
    currentFovOffset += (targetFovOff - currentFovOffset) * Math.min(1, dt * 5.0);
    shakeOut.fovOffset = currentFovOffset;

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

    // Linear altitude fade (1 at ground -> 0 at 40 m AGL)
    const altFade = clamp01(1 - aglM / ALT_FADE_MAX_M);

    // Pure speed ramp (0 at 80 km/h -> 1 at 150 km/h)
    const speedT = clamp01((speedMps - SPEED_MIN_MPS) / (SPEED_MAX_MPS - SPEED_MIN_MPS));
    const targetSpeed = enabled ? speedT : 0;
    const rate = targetSpeed > passIntensity ? 10.0 : 4.5;
    passIntensity += (targetSpeed - passIntensity) * Math.min(1, dt * rate);
    if (passIntensity < 0.008) passIntensity = 0;

    crashFlash = Math.max(0, crashFlash - dt * 1.45);

    for (let i = 0; i < POOL_SIZE; i++) {
      if (!slotActive[i]) continue;
      slotProgress[i] += dt / slotDuration[i];
      if (slotProgress[i] >= 1) {
        slotActive[i] = 0;
        activeCount--;
      }
    }

    if (enabled && passIntensity > 0.01 && altFade > 0.005) {
      const targetActive = Math.max(
        1,
        Math.min(maxActive, Math.round(1.3 + passIntensity * (maxActive - 1.3)))
      );
      const avgDur = baseDurationForSpeed(passIntensity);
      const spawnRate = (targetActive / avgDur) * 0.90;
      spawnAccum = Math.min(1.5, spawnAccum + dt * spawnRate);
      if (spawnAccum >= 1 && activeCount < targetActive) {
        spawnTriangle(avgDur, passIntensity);
        spawnAccum -= 1;
      }
    } else {
      spawnAccum = 0;
    }

    const drawWedges = enabled && activeCount > 0 && altFade > 0.005;
    const drawCrash = crashFlash > 0.005 && cachedCrashGrad !== null;
    const drawHud = osdEnabled && osd && osd.show;

    if (!ctx) return shakeOut;
    if (!drawWedges && !drawCrash && !drawHud) {
      clearCanvas();
      return shakeOut;
    }

    ctx.clearRect(0, 0, width, height);
    lastWasDirty = true;

    const cx = width * 0.5;
    const cy = height * 0.5;

    if (drawWedges) {
      const originX = cx + foeOffX * (width * 0.42);
      const originY = cy + foeOffY * (height * 0.42);

      for (let i = 0; i < POOL_SIZE; i++) {
        if (!slotActive[i]) continue;
        const p = slotProgress[i];
        if (p <= 0.001 || p >= 0.999) continue;

        const hT = clamp01(p / HEAD_END_P);
        const hE = hT * (0.75 + 0.25 * hT);
        const head1 = hE * (1.0 + FEATHER);
        const head0 = head1 - FEATHER;

        const tT = clamp01((p - TAIL_START_P) / (1.0 - TAIL_START_P));
        const tE = tT * (0.75 + 0.25 * tT);
        const tail0 = -FEATHER + tE * (1.0 + FEATHER);
        const tail1 = tail0 + FEATHER;

        const angle = slotAngle[i] + Math.sin(clock * 4.5 + i * 1.7) * 0.006;
        const cosA = Math.cos(angle);
        const sinA = Math.sin(angle);
        const perpX = -sinA;
        const perpY = cosA;

        const tx = cosA > 1e-4 ? (width - originX) / cosA : cosA < -1e-4 ? -originX / cosA : 1e6;
        const ty = sinA > 1e-4 ? (height - originY) / sinA : sinA < -1e-4 ? -originY / sinA : 1e6;
        const edgeDist = tx < ty ? tx : ty;
        if (edgeDist <= 4) continue;

        const effSpeed = Math.max(passIntensity, slotPassAmp[i] * 0.85);
        const innerFrac = slotReach[i] + 0.10 * (1 - effSpeed);
        const rIn = edgeDist * innerFrac;
        const rOut = edgeDist * 1.04;

        const tipX = originX + cosA * rIn;
        const tipY = originY + sinA * rIn;
        const baseX = originX + cosA * rOut;
        const baseY = originY + sinA * rOut;
        const halfW = (2.0 + effSpeed * 4.8) * slotWidthScale[i];
        const alpha = (0.14 + 0.58 * effSpeed) * slotAlphaScale[i] * altFade;
        if (alpha < 0.008) continue;

        const gX0 = slotDir[i] >= 0 ? tipX : baseX;
        const gY0 = slotDir[i] >= 0 ? tipY : baseY;
        const gX1 = slotDir[i] >= 0 ? baseX : tipX;
        const gY1 = slotDir[i] >= 0 ? baseY : tipY;

        const stopCount = computeEnvelopeStops(tail0, tail1, head0, head1);

        // Skip dark halo pass on mobile to halve gradient fill work
        if (!isMobile) {
          const haloAlpha = alpha * 0.38;
          if (haloAlpha >= 0.03) {
            fillWedge(
              tipX, tipY, baseX, baseY, perpX, perpY, halfW + 1.6,
              buildGradientFromLut(gX0, gY0, gX1, gY1, stopCount, HALO_LUT, haloAlpha)
            );
          }
        }

        fillWedge(
          tipX, tipY, baseX, baseY, perpX, perpY, halfW,
          buildGradientFromLut(gX0, gY0, gX1, gY1, stopCount, WEDGE_LUT, alpha)
        );
      }
    }

    if (drawHud) {
      drawOsd(cx, cy, osd);
    }

    // Cached red vignette flash modulated via globalAlpha (zero per-frame gradient alloc)
    if (drawCrash) {
      ctx.save();
      ctx.globalAlpha = crashFlash;
      ctx.fillStyle = cachedCrashGrad;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();
    }

    return shakeOut;
  }

  function reset() {
    clearPool();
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
    clearPool();
    cachedCrashGrad = null;
    canvas.remove();
  }

  resize();

  return {
    resize,
    setEnabled,
    setOsdEnabled,
    triggerImpact,
    update,
    reset,
    dispose,
  };
}
