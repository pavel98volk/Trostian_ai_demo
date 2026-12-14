const SAMPLE_WINDOW = 24;

/**
 * Zero-allocation integer-divisor frame pacer that estimates the browser's
 * requestAnimationFrame VSync cadence and skips VSync ticks to keep rendered FPS
 * at or above `targetMinFps` without 2:3 judder on high-refresh displays.
 */
export function createFramePacer({ enabled = true, targetMinFps = 60 } = {}) {
  const samples = new Float32Array(SAMPLE_WINDOW);
  const sorted = new Float32Array(SAMPLE_WINDOW);
  const upThreshold = targetMinFps - 1.5;
  const downThreshold = targetMinFps - 3.5;

  let isEnabled = Boolean(enabled);
  let sampleIdx = 0;
  let lastRafNow = -1;
  let displayHz = 60;
  let divisor = 1;
  let skipCounter = 0;

  function resetCadence() {
    sampleIdx = 0;
    skipCounter = 0;
    lastRafNow = -1;
    displayHz = 60;
    divisor = 1;
  }

  function setEnabled(nextEnabled) {
    const next = Boolean(nextEnabled);
    if (next === isEnabled) return;
    isEnabled = next;
    resetCadence();
  }

  function updateCadence() {
    sorted.set(samples);
    sorted.sort();
    // 25th percentile avoids occasional slow rendered frames inflating the VSync interval
    const vsyncMs = sorted[Math.floor(SAMPLE_WINDOW * 0.25)];
    if (!(vsyncMs > 0)) return;

    displayHz = 1000 / vsyncMs;
    const upCand = Math.max(1, Math.floor(displayHz / upThreshold));
    if (upCand > divisor) {
      divisor = upCand;
    } else if (divisor > 1 && displayHz < divisor * downThreshold) {
      divisor = upCand;
    }
  }

  function shouldRender(now) {
    if (!isEnabled) return true;

    if (lastRafNow >= 0) {
      const rafDt = now - lastRafNow;
      if (rafDt > 100) {
        sampleIdx = 0;
        skipCounter = 0;
        lastRafNow = now;
        return true;
      }
      if (rafDt >= 2.0 && rafDt <= 50.0) {
        samples[sampleIdx++] = rafDt;
        if (sampleIdx >= SAMPLE_WINDOW) {
          sampleIdx = 0;
          updateCadence();
        }
      }
    }

    lastRafNow = now;
    const renderNow = skipCounter === 0;
    skipCounter = (skipCounter + 1) % divisor;
    return renderNow;
  }

  function getState() {
    return {
      enabled: isEnabled,
      displayHz: Number(displayHz.toFixed(1)),
      divisor,
    };
  }

  return {
    shouldRender,
    setEnabled,
    resetCadence,
    getState,
  };
}
