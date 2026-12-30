import './fpv.css';
import {
  buildStandardGamepadPreset,
  listConnectedGamepads,
  mapCalibratedAxis,
  normalizeGamepadId,
} from './input.js';
import {
  isWebHidSupported,
  onWebHidChange,
  requestWebHidController,
} from './webhid.js';

const AXIS_STEPS = [
  {
    key: 'throttle',
    title: 'Throttle',
    hint: 'Move the Throttle stick all the way UP and DOWN.',
  },
  {
    key: 'yaw',
    title: 'Yaw (Rotate)',
    hint: 'Move the Yaw stick LEFT and RIGHT to spin.',
  },
  {
    key: 'pitch',
    title: 'Pitch (Forward / Back)',
    hint: 'Push the Pitch stick FORWARD and pull BACK.',
  },
  {
    key: 'roll',
    title: 'Roll (Tilt Left / Right)',
    hint: 'Move the Roll stick LEFT and RIGHT to bank.',
  },
];

function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function drawRoundedRectPath(ctx, x, y, w, h, r) {
  if (typeof ctx.roundRect === 'function') {
    ctx.roundRect(x, y, w, h, r);
    return;
  }
  const rad = Math.min(r, w * 0.5, h * 0.5);
  ctx.moveTo(x + rad, y);
  ctx.lineTo(x + w - rad, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + rad);
  ctx.lineTo(x + w, y + h - rad);
  ctx.quadraticCurveTo(x + w, y + h, x + w - rad, y + h);
  ctx.lineTo(x + rad, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - rad);
  ctx.lineTo(x, y + rad);
  ctx.quadraticCurveTo(x, y, x + rad, y);
  ctx.closePath();
}

/**
 * Draws a crisp low-poly animated 3D wireframe X-frame quadcopter + twin gimbals
 * onto a 2D canvas.
 */
function drawDroneGuide(ctx, w, h, { phase, axisKey, armed, throttle01, yaw, pitch, roll, isLive }) {
  ctx.clearRect(0, 0, w, h);

  // Subtle dark radial glow background
  const cx = w * 0.5;
  const cy = h * 0.41;
  const glowColor = isLive
    ? armed
      ? 'rgba(34, 197, 94, 0.22)'
      : 'rgba(239, 68, 68, 0.20)'
    : 'rgba(56, 189, 248, 0.18)';
  const grd = ctx.createRadialGradient(cx, cy, 4, cx, cy, 88);
  grd.addColorStop(0, glowColor);
  grd.addColorStop(1, 'rgba(0, 0, 0, 0)');
  ctx.fillStyle = grd;
  ctx.fillRect(0, 0, w, h);

  // Compute demo or live attitude
  let demoPitch = 0;
  let demoRoll = 0;
  let demoYaw = 0;
  let demoLift = 0;
  let stickLX = 0;
  let stickLY = 0;
  let stickRX = 0;
  let stickRY = 0;

  if (isLive) {
    demoPitch = -pitch * 0.58;
    demoRoll = -roll * 0.58;
    demoYaw = -yaw * 0.95;
    demoLift = -(throttle01 - 0.5) * 24;
    stickLX = yaw;
    stickLY = -(throttle01 * 2 - 1);
    stickRX = roll;
    stickRY = -pitch;
  } else {
    const s = Math.sin(phase * 2.4);
    if (axisKey === 'throttle') {
      demoLift = -s * 18;
      stickLY = -s;
    } else if (axisKey === 'yaw') {
      demoYaw = s * 0.72;
      stickLX = s;
    } else if (axisKey === 'pitch') {
      demoPitch = -s * 0.48;
      stickRY = -s;
    } else if (axisKey === 'roll') {
      demoRoll = -s * 0.52;
      stickRX = s;
    } else if (axisKey === 'arm') {
      demoLift = armed ? -8 : 8;
    }
  }

  // Minimal 3D projection helper
  const cP = Math.cos(demoPitch + 0.34); // slight camera look-down tilt
  const sP = Math.sin(demoPitch + 0.34);
  const cR = Math.cos(demoRoll);
  const sR = Math.sin(demoRoll);
  const cY = Math.cos(demoYaw);
  const sY = Math.sin(demoYaw);

  function project(x, y, z) {
    // Yaw around Y
    let x1 = x * cY + z * sY;
    let z1 = -x * sY + z * cY;
    let y1 = y;
    // Roll around Z
    let x2 = x1 * cR - y1 * sR;
    let y2 = x1 * sR + y1 * cR;
    let z2 = z1;
    // Pitch around X
    let y3 = y2 * cP - z2 * sP;
    let z3 = y2 * sP + z2 * cP;
    const f = 190 / (190 + z3);
    return {
      x: cx + x2 * f,
      y: cy + demoLift + y3 * f,
      f,
    };
  }

  const arm = 34;
  const motors = [
    project(-arm, 0, -arm), // FL
    project(arm, 0, -arm),  // FR
    project(-arm, 0, arm),  // RL
    project(arm, 0, arm),   // RR
  ];
  const center = project(0, 0, 0);
  const nose = project(0, -2, -26);

  // Arms
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.strokeStyle = isLive ? (armed ? '#86efac' : '#fca5a5') : '#cbd5e1';
  ctx.beginPath();
  ctx.moveTo(motors[0].x, motors[0].y);
  ctx.lineTo(motors[3].x, motors[3].y);
  ctx.moveTo(motors[1].x, motors[1].y);
  ctx.lineTo(motors[2].x, motors[2].y);
  ctx.stroke();

  // Prop rings
  const spin = phase * (isLive ? (armed ? 24 : 0) : 14);
  for (let i = 0; i < 4; i++) {
    const m = motors[i];
    const r = 15 * m.f;
    ctx.strokeStyle = isLive
      ? armed
        ? 'rgba(74, 222, 128, 0.85)'
        : 'rgba(248, 113, 113, 0.72)'
      : 'rgba(56, 189, 248, 0.85)';
    ctx.lineWidth = 1.6;
    ctx.beginPath();
    ctx.ellipse(m.x, m.y, r, r * 0.45, 0, 0, Math.PI * 2);
    ctx.stroke();

    // Spinning blade line
    const bx = Math.cos(spin + i * 1.1) * r * 0.82;
    const by = Math.sin(spin + i * 1.1) * r * 0.34;
    ctx.beginPath();
    ctx.moveTo(m.x - bx, m.y - by);
    ctx.lineTo(m.x + bx, m.y + by);
    ctx.stroke();
  }

  // Low-poly center fuselage diamond
  const bodyPts = [
    project(0, -6, -16),
    project(11, -3, 0),
    project(0, -5, 16),
    project(-11, -3, 0),
  ];
  ctx.fillStyle = isLive ? (armed ? '#15803d' : '#991b1b') : '#1e3a5f';
  ctx.strokeStyle = '#f8fafc';
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(bodyPts[0].x, bodyPts[0].y);
  for (let i = 1; i < 4; i++) ctx.lineTo(bodyPts[i].x, bodyPts[i].y);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Nose direction indicator
  ctx.strokeStyle = '#fbbf24';
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(center.x, center.y - 3);
  ctx.lineTo(nose.x, nose.y);
  ctx.stroke();

  // Twin mini-gimbals along bottom
  const drawGimbal = (gx, gy, sx, sy, label, hiX, hiY) => {
    const r = 20;
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.strokeStyle = hiX || hiY ? 'rgba(56, 189, 248, 0.9)' : 'rgba(148, 163, 184, 0.35)';
    ctx.lineWidth = 1.4;
    ctx.beginPath();
    drawRoundedRectPath(ctx, gx - r, gy - r, r * 2, r * 2, 8);
    ctx.fill();
    ctx.stroke();

    // Crosshairs
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.25)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(gx - r + 4, gy);
    ctx.lineTo(gx + r - 4, gy);
    ctx.moveTo(gx, gy - r + 4);
    ctx.lineTo(gx, gy + r - 4);
    ctx.stroke();

    // Highlight active axis arrow
    if (hiY) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx, gy - r + 5);
      ctx.lineTo(gx, gy + r - 5);
      ctx.stroke();
    }
    if (hiX) {
      ctx.strokeStyle = '#38bdf8';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(gx - r + 5, gy);
      ctx.lineTo(gx + r - 5, gy);
      ctx.stroke();
    }

    // Stick knob
    const kx = gx + sx * (r - 5);
    const ky = gy + sy * (r - 5);
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.arc(kx, ky, 4.2, 0, Math.PI * 2);
    ctx.fill();

    ctx.fillStyle = 'rgba(203, 213, 225, 0.72)';
    ctx.font = '600 9px system-ui, -apple-system, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText(label, gx, gy + r + 11);
  };

  const gy = h - 32;
  drawGimbal(w * 0.30, gy, stickLX, stickLY, 'THR / YAW', axisKey === 'yaw', axisKey === 'throttle');
  drawGimbal(w * 0.70, gy, stickRX, stickRY, 'PITCH / ROLL', axisKey === 'roll', axisKey === 'pitch');
}

/**
 * Multi-step Controller Setup Wizard (Gamepad API + optional WebHID bridge).
 * Resolves with `{ gamepadId, profile }` on save, or `null` if cancelled.
 */
export function showControllerWizard({ input, signal = null } = {}) {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve(null);
      return;
    }

    const backdrop = document.createElement('div');
    backdrop.className = 'fpv-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Controller Setup Wizard');

    const card = document.createElement('div');
    card.className = 'fpv-wizard';
    backdrop.appendChild(card);
    document.body.appendChild(backdrop);

    let done = false;
    let rafId = 0;
    let step = 'device'; // 'device' | 'axes' | 'arm' | 'test'
    let axisStepIdx = 0;
    let selectedPadIndex = -1;
    let selectedPadId = '';

    // Working profile being built
    let draft = {
      gamepadId: '',
      isSpringThrottle: false,
      axes: {
        throttle: { index: 2, min: -1, center: 0, max: 1, invert: false, deadband: 0.04 },
        yaw: { index: 3, min: -1, center: 0, max: 1, invert: false, deadband: 0.06 },
        pitch: { index: 1, min: -1, center: 0, max: 1, invert: false, deadband: 0.06 },
        roll: { index: 0, min: -1, center: 0, max: 1, invert: false, deadband: 0.06 },
      },
      arm: { kind: 'button', index: 0, threshold: 0.25, invert: false },
      modeSwitch: null,
    };

    // Axis auto-detect capture state
    let baselineAxes = [];
    let baselineBtns = [];
    let capturedAxisIdx = -1;
    let axisMinSeen = 0;
    let axisMaxSeen = 0;
    let usedAxisSet = new Set();
    let capturingModeSwitch = false;

    let guideCanvas = null;
    let guideCtx = null;
    let cachedBarsEl = null;
    let cachedBarFills = [];
    let cachedBarVals = [];
    let cachedAxisFill = null;
    let cachedAxisRange = null;
    let cachedArmPill = null;
    let cachedArmText = null;
    let cachedTestArmPill = null;
    let cachedTestArmText = null;
    let cachedStickSet = new Set();
    let startTime = performance.now();

    function getSelectedPad() {
      const pads = listConnectedGamepads();
      if (pads.length === 0) return null;
      for (let i = 0; i < pads.length; i++) {
        if (pads[i].index === selectedPadIndex) return pads[i];
      }
      if (selectedPadId) {
        for (let i = 0; i < pads.length; i++) {
          if (normalizeGamepadId(pads[i].id) === selectedPadId) {
            selectedPadIndex = pads[i].index;
            return pads[i];
          }
        }
      }
      selectedPadIndex = pads[0].index;
      selectedPadId = normalizeGamepadId(pads[0].id);
      return pads[0];
    }

    function snapshotBaselines(gp) {
      baselineAxes = gp ? Array.from(gp.axes || []) : [];
      baselineBtns = gp ? Array.from(gp.buttons || [], (b) => Boolean(b?.pressed)) : [];
    }

    function startAxisStep(idx) {
      step = 'axes';
      axisStepIdx = idx;
      capturedAxisIdx = -1;
      const gp = getSelectedPad();
      snapshotBaselines(gp);
      usedAxisSet = new Set();
      for (let i = 0; i < axisStepIdx; i++) {
        usedAxisSet.add(draft.axes[AXIS_STEPS[i].key].index);
      }
      render();
    }

    function startArmStep() {
      step = 'arm';
      capturingModeSwitch = false;
      const gp = getSelectedPad();
      snapshotBaselines(gp);
      render();
    }

    function startTestStep() {
      step = 'test';
      render();
    }

    let hidError = '';
    const onPadChange = () => {
      if (done) return;
      if (step === 'device') render();
    };
    const unsubWebHid = onWebHidChange(onPadChange);
    window.addEventListener('gamepadconnected', onPadChange);
    window.addEventListener('gamepaddisconnected', onPadChange);

    function finish(result, { immediate = false } = {}) {
      if (done) return;
      done = true;
      if (rafId) cancelAnimationFrame(rafId);
      unsubWebHid();
      window.removeEventListener('gamepadconnected', onPadChange);
      window.removeEventListener('gamepaddisconnected', onPadChange);
      window.removeEventListener('keydown', onKeyDown, true);
      if (signal) signal.removeEventListener('abort', onAbort);
      if (immediate) {
        backdrop.remove();
        resolve(result);
        return;
      }
      backdrop.classList.add('is-leaving');
      window.setTimeout(() => {
        backdrop.remove();
        resolve(result);
      }, 180);
    }

    const onAbort = () => finish(null, { immediate: true });
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        finish(null);
      }
    };
    if (signal) signal.addEventListener('abort', onAbort, { once: true });
    window.addEventListener('keydown', onKeyDown, true);

    function renderStepDots() {
      const idx = step === 'device' ? 0 : step === 'axes' ? 1 : step === 'arm' ? 2 : 3;
      const labels = ['Device', '4 Axes', 'ARM Switch', 'Test'];
      return `<div class="fpv-wiz-steps">${labels
        .map((l, i) => `<span class="fpv-wiz-step${i === idx ? ' is-active' : i < idx ? ' is-done' : ''}">${i + 1}. ${l}</span>`)
        .join('')}</div>`;
    }

    function render() {
      const gp = getSelectedPad();
      const pads = listConnectedGamepads();
      guideCanvas = null;
      guideCtx = null;
      cachedBarsEl = null;
      cachedBarFills = [];
      cachedBarVals = [];
      cachedAxisFill = null;
      cachedAxisRange = null;
      cachedArmPill = null;
      cachedArmText = null;
      cachedTestArmPill = null;
      cachedTestArmText = null;
      cachedStickSet.clear();
      cachedStickSet.add(draft.axes.throttle.index);
      cachedStickSet.add(draft.axes.yaw.index);
      cachedStickSet.add(draft.axes.pitch.index);
      cachedStickSet.add(draft.axes.roll.index);

      if (step === 'device') {
        const savedProf = gp ? input.getProfile(gp.id) : null;
        const hidSupported = isWebHidSupported();
        const insecureWarn =
          !window.isSecureContext
            ? `<p class="fpv-warn-note">Browser requires HTTPS or localhost to access controllers.</p>`
            : '';
        const hidErrHtml = hidError
          ? `<p class="fpv-warn-note">${escapeHtml(hidError)}</p>`
          : '';
        const hidRowHtml = hidSupported
          ? `<div class="fpv-hid-row">
              <button type="button" class="fpv-btn fpv-btn-secondary fpv-btn-sm" data-action="webhid-connect">Connect USB Controller (WebHID)</button>
              <button type="button" class="fpv-btn fpv-btn-ghost fpv-btn-sm" data-action="webhid-all">Show all USB HID</button>
            </div>`
          : `<p class="fpv-wiz-sub">Tip: on Linux, ensure your user can read <code>/dev/input/js*</code> (group <code>input</code> or udev rules) and Snap browsers have joystick access.</p>`;
        const padListHtml =
          pads.length === 0
            ? `<div class="fpv-wiz-empty">
                <p>No controller detected yet.</p>
                <p class="fpv-wiz-sub">Connect your controller in USB Joystick mode, click inside this window, then press any button or flip a switch to wake it.</p>
                ${insecureWarn}
                ${hidRowHtml}
                ${hidErrHtml}
              </div>`
            : pads
                .map((p) => {
                  const active = p.index === gp?.index;
                  const saved = input.hasSavedProfile(p.id);
                  const srcTag = p.source === 'webhid' ? 'WebHID' : 'Gamepad';
                  return `<button type="button" class="fpv-pad-item${active ? ' is-selected' : ''}" data-pad-idx="${p.index}">
                    <span class="fpv-pad-name">${escapeHtml(p.id)}</span>
                    <span class="fpv-pad-meta">[${srcTag}] ${p.axes.length} axes · ${p.buttons.length} btns${saved ? ' · Saved' : ''}</span>
                  </button>`;
                })
                .join('') + (hidSupported ? hidRowHtml + hidErrHtml : '');

        card.innerHTML = `
          <div class="fpv-wiz-head">
            <div>
              <div class="fpv-chooser-eyebrow">Controller Setup</div>
              <h2 class="fpv-wiz-title">Select Controller</h2>
            </div>
            <button type="button" class="fpv-modal-close" data-action="cancel" aria-label="Close">&times;</button>
          </div>
          ${renderStepDots()}
          <div class="fpv-pad-list" id="fpv-pad-list">${padListHtml}</div>
          <div class="fpv-raw-bars" id="fpv-raw-bars"></div>
          <div class="fpv-wiz-actions">
            <button type="button" class="fpv-btn fpv-btn-ghost" data-action="cancel">Back</button>
            <div class="fpv-wiz-actions-right">
              ${gp ? '<button type="button" class="fpv-btn fpv-btn-secondary" data-action="std-preset">Standard Gamepad Preset</button>' : ''}
              ${savedProf ? '<button type="button" class="fpv-btn fpv-btn-primary" data-action="use-saved">Use Saved Config</button>' : ''}
              <button type="button" class="fpv-btn ${savedProf ? 'fpv-btn-secondary' : 'fpv-btn-primary'}" data-action="start-axes" ${gp ? '' : 'disabled'}>${savedProf ? 'Recalibrate' : 'Start Axis Setup'}</button>
            </div>
          </div>
        `;

        card.querySelectorAll('[data-pad-idx]').forEach((btn) => {
          btn.addEventListener('click', () => {
            selectedPadIndex = Number(btn.getAttribute('data-pad-idx'));
            const sel = getSelectedPad();
            if (sel) selectedPadId = normalizeGamepadId(sel.id);
            render();
          });
        });
        const handleHidConnect = async (showAll) => {
          hidError = '';
          try {
            const devGp = await requestWebHidController({ showAll });
            if (devGp) {
              selectedPadIndex = devGp.index;
              selectedPadId = normalizeGamepadId(devGp.id);
            }
          } catch (err) {
            hidError = `WebHID error: ${err?.message || String(err)}`;
          }
          if (!done) render();
        };
        card.querySelector('[data-action="webhid-connect"]')?.addEventListener('click', () => handleHidConnect(false));
        card.querySelector('[data-action="webhid-all"]')?.addEventListener('click', () => handleHidConnect(true));
        cachedBarsEl = card.querySelector('#fpv-raw-bars');
        card.querySelector('[data-action="cancel"]')?.addEventListener('click', () => finish(null));
        card.querySelector('[data-action="std-preset"]')?.addEventListener('click', () => {
          const curPad = getSelectedPad();
          if (!curPad) return;
          draft = buildStandardGamepadPreset(curPad.id);
          startTestStep();
        });
        card.querySelector('[data-action="use-saved"]')?.addEventListener('click', () => {
          const curPad = getSelectedPad();
          const curSaved = curPad ? input.getProfile(curPad.id) : null;
          if (!curPad || !curSaved) return;
          input.setActiveGamepad(curPad);
          finish({ gamepadId: normalizeGamepadId(curPad.id), profile: curSaved });
        });
        card.querySelector('[data-action="start-axes"]')?.addEventListener('click', () => {
          const curPad = getSelectedPad();
          if (!curPad) return;
          draft.gamepadId = normalizeGamepadId(curPad.id);
          // Guess spring throttle for standard gamepads, non-spring for RC radios
          const looksStandard = curPad.mapping === 'standard' || /xbox|xinput|playstation|dualsense|dualshock/i.test(curPad.id);
          draft.isSpringThrottle = looksStandard;
          startAxisStep(0);
        });
      } else if (step === 'axes') {
        const meta = AXIS_STEPS[axisStepIdx];
        const cfg = draft.axes[meta.key];
        const isDetected = capturedAxisIdx >= 0;

        card.innerHTML = `
          <div class="fpv-wiz-head">
            <div>
              <div class="fpv-chooser-eyebrow">Step 2 · Axis ${axisStepIdx + 1} of 4</div>
              <h2 class="fpv-wiz-title">Assign ${meta.title}</h2>
            </div>
            <button type="button" class="fpv-modal-close" data-action="cancel" aria-label="Close">&times;</button>
          </div>
          ${renderStepDots()}
          <div class="fpv-wiz-body-grid">
            <canvas class="fpv-guide-canvas" width="240" height="170"></canvas>
            <div class="fpv-wiz-controls-col">
              <p class="fpv-wiz-hint">${meta.hint}</p>
              <div class="fpv-detect-pill${isDetected ? ' is-locked' : ''}" id="fpv-detect-pill">
                ${isDetected ? `Detected Axis ${capturedAxisIdx} — sweep full range` : 'Waiting for stick movement...'}
              </div>
              <div class="fpv-bar-track"><div class="fpv-bar-fill" id="fpv-axis-fill"></div><div class="fpv-bar-mid"></div></div>
              <div class="fpv-wiz-row">
                <label class="fpv-check"><input type="checkbox" id="fpv-axis-invert" ${cfg.invert ? 'checked' : ''} /> Invert axis</label>
                ${meta.key === 'throttle' ? `<label class="fpv-check"><input type="checkbox" id="fpv-spring-thr" ${draft.isSpringThrottle ? 'checked' : ''} /> Spring-centered throttle</label>` : ''}
              </div>
              <div class="fpv-wiz-mini-row">
                <button type="button" class="fpv-btn fpv-btn-ghost fpv-btn-sm" data-action="retry-axis">Retry Detect</button>
                <span class="fpv-wiz-range" id="fpv-axis-range">min ${cfg.min.toFixed(2)} / max ${cfg.max.toFixed(2)}</span>
              </div>
            </div>
          </div>
          <div class="fpv-wiz-actions">
            <button type="button" class="fpv-btn fpv-btn-ghost" data-action="prev">Back</button>
            <div class="fpv-wiz-actions-right">
              <button type="button" class="fpv-btn fpv-btn-primary" data-action="next" ${isDetected ? '' : 'disabled'}>${axisStepIdx < 3 ? 'Next Axis' : 'Next: ARM Switch'}</button>
            </div>
          </div>
        `;

        guideCanvas = card.querySelector('.fpv-guide-canvas');
        guideCtx = guideCanvas?.getContext('2d') || null;
        cachedAxisFill = card.querySelector('#fpv-axis-fill');
        cachedAxisRange = card.querySelector('#fpv-axis-range');

        card.querySelector('[data-action="cancel"]')?.addEventListener('click', () => finish(null));
        card.querySelector('[data-action="retry-axis"]')?.addEventListener('click', () => startAxisStep(axisStepIdx));
        card.querySelector('#fpv-axis-invert')?.addEventListener('change', (e) => {
          draft.axes[meta.key].invert = Boolean(e.target.checked);
        });
        card.querySelector('#fpv-spring-thr')?.addEventListener('change', (e) => {
          draft.isSpringThrottle = Boolean(e.target.checked);
        });
        card.querySelector('[data-action="prev"]')?.addEventListener('click', () => {
          if (axisStepIdx === 0) {
            step = 'device';
            render();
          } else {
            startAxisStep(axisStepIdx - 1);
          }
        });
        card.querySelector('[data-action="next"]')?.addEventListener('click', () => {
          if (capturedAxisIdx < 0) return;
          const curPad = getSelectedPad();
          const axCfg = draft.axes[meta.key];
          axCfg.index = capturedAxisIdx;
          axCfg.min = axisMinSeen;
          axCfg.max = axisMaxSeen - axisMinSeen < 0.05 ? axisMinSeen + 0.05 : axisMaxSeen;
          if (meta.key === 'throttle' && !draft.isSpringThrottle) {
            axCfg.center = (axCfg.min + axCfg.max) * 0.5;
            axCfg.deadband = 0.02;
          } else {
            const curRaw = curPad?.axes?.[capturedAxisIdx] ?? 0;
            axCfg.center = Math.abs(curRaw) < 0.25 ? curRaw : (axCfg.min + axCfg.max) * 0.5;
            axCfg.deadband = 0.06;
          }
          if (axisStepIdx < 3) startAxisStep(axisStepIdx + 1);
          else startArmStep();
        });
      } else if (step === 'arm') {
        const armDesc =
          draft.arm.kind === 'axis'
            ? `Axis ${draft.arm.index} (Switch)`
            : `Button ${draft.arm.index}`;
        const modeDesc = draft.modeSwitch
          ? `${draft.modeSwitch.kind === 'axis' ? 'Axis' : 'Button'} ${draft.modeSwitch.index}`
          : 'Not bound (optional)';

        card.innerHTML = `
          <div class="fpv-wiz-head">
            <div>
              <div class="fpv-chooser-eyebrow">Step 3 · Arming &amp; Safety</div>
              <h2 class="fpv-wiz-title">Bind ARM / Disarm</h2>
            </div>
            <button type="button" class="fpv-modal-close" data-action="cancel" aria-label="Close">&times;</button>
          </div>
          ${renderStepDots()}
          <div class="fpv-wiz-body-grid">
            <canvas class="fpv-guide-canvas" width="240" height="170"></canvas>
            <div class="fpv-wiz-controls-col">
              <p class="fpv-wiz-hint">${
                capturingModeSwitch
                  ? 'Press a button or flip a 3-position AUX switch to cycle Hold / Angle / Acro.'
                  : 'Flip your ARM switch (axis) OR press any button to assign ARM / Disarm.'
              }</p>
              <div class="fpv-arm-preview is-disarmed" id="fpv-arm-preview">
                <span class="fpv-arm-dot"></span>
                <span id="fpv-arm-preview-text">DISARMED</span>
              </div>
              <div class="fpv-bind-row">
                <span class="fpv-bind-label">ARM:</span>
                <strong id="fpv-arm-desc">${armDesc}</strong>
                <label class="fpv-check"><input type="checkbox" id="fpv-arm-invert" ${draft.arm.invert ? 'checked' : ''} /> Invert</label>
              </div>
              ${
                draft.arm.kind === 'axis'
                  ? `<div class="fpv-bind-row">
                      <span class="fpv-bind-label">Threshold:</span>
                      <input type="range" id="fpv-arm-thr" min="-0.8" max="0.8" step="0.05" value="${draft.arm.threshold ?? 0.25}" />
                      <span id="fpv-arm-thr-val">${(draft.arm.threshold ?? 0.25).toFixed(2)}</span>
                    </div>`
                  : ''
              }
              <div class="fpv-bind-row">
                <span class="fpv-bind-label">Mode switch:</span>
                <span>${modeDesc}</span>
                <button type="button" class="fpv-btn fpv-btn-ghost fpv-btn-sm" data-action="bind-mode">${capturingModeSwitch ? 'Cancel' : 'Bind (opt.)'}</button>
              </div>
            </div>
          </div>
          <div class="fpv-wiz-actions">
            <button type="button" class="fpv-btn fpv-btn-ghost" data-action="prev">Back</button>
            <div class="fpv-wiz-actions-right">
              <button type="button" class="fpv-btn fpv-btn-primary" data-action="next">Next: Live Test</button>
            </div>
          </div>
        `;

        guideCanvas = card.querySelector('.fpv-guide-canvas');
        guideCtx = guideCanvas?.getContext('2d') || null;
        cachedArmPill = card.querySelector('#fpv-arm-preview');
        cachedArmText = card.querySelector('#fpv-arm-preview-text');

        card.querySelector('[data-action="cancel"]')?.addEventListener('click', () => finish(null));
        card.querySelector('#fpv-arm-invert')?.addEventListener('change', (e) => {
          draft.arm.invert = Boolean(e.target.checked);
        });
        card.querySelector('#fpv-arm-thr')?.addEventListener('input', (e) => {
          draft.arm.threshold = Number(e.target.value);
          const lbl = card.querySelector('#fpv-arm-thr-val');
          if (lbl) lbl.textContent = draft.arm.threshold.toFixed(2);
        });
        card.querySelector('[data-action="bind-mode"]')?.addEventListener('click', () => {
          capturingModeSwitch = !capturingModeSwitch;
          snapshotBaselines(getSelectedPad());
          render();
        });
        card.querySelector('[data-action="prev"]')?.addEventListener('click', () => startAxisStep(3));
        card.querySelector('[data-action="next"]')?.addEventListener('click', () => startTestStep());
      } else {
        // Live test step
        card.innerHTML = `
          <div class="fpv-wiz-head">
            <div>
              <div class="fpv-chooser-eyebrow">Step 4 · Verify Mapping</div>
              <h2 class="fpv-wiz-title">Live Stick &amp; ARM Test</h2>
            </div>
            <button type="button" class="fpv-modal-close" data-action="cancel" aria-label="Close">&times;</button>
          </div>
          ${renderStepDots()}
          <div class="fpv-wiz-body-grid">
            <canvas class="fpv-guide-canvas" width="240" height="170"></canvas>
            <div class="fpv-wiz-controls-col">
              <p class="fpv-wiz-hint">Move your sticks and toggle ARM to verify direction before flying. Use Invert if any axis feels reversed.</p>
              <div class="fpv-arm-preview is-disarmed" id="fpv-test-arm-pill">
                <span class="fpv-arm-dot"></span>
                <span id="fpv-test-arm-text">DISARMED</span>
              </div>
              <div class="fpv-test-inverts">
                ${AXIS_STEPS.map(
                  (a) => `<label class="fpv-check"><input type="checkbox" data-inv-axis="${a.key}" ${draft.axes[a.key].invert ? 'checked' : ''} /> Invert ${a.title.split(' ')[0]}</label>`
                ).join('')}
              </div>
            </div>
          </div>
          <div class="fpv-wiz-actions">
            <button type="button" class="fpv-btn fpv-btn-ghost" data-action="prev">Back</button>
            <div class="fpv-wiz-actions-right">
              <button type="button" class="fpv-btn fpv-btn-primary" data-action="save">Save &amp; Continue</button>
            </div>
          </div>
        `;

        guideCanvas = card.querySelector('.fpv-guide-canvas');
        guideCtx = guideCanvas?.getContext('2d') || null;
        cachedTestArmPill = card.querySelector('#fpv-test-arm-pill');
        cachedTestArmText = card.querySelector('#fpv-test-arm-text');

        card.querySelector('[data-action="cancel"]')?.addEventListener('click', () => finish(null));
        card.querySelector('[data-action="prev"]')?.addEventListener('click', () => startArmStep());
        card.querySelectorAll('[data-inv-axis]').forEach((chk) => {
          chk.addEventListener('change', (e) => {
            const k = chk.getAttribute('data-inv-axis');
            draft.axes[k].invert = Boolean(e.target.checked);
          });
        });
        card.querySelector('[data-action="save"]')?.addEventListener('click', () => {
          const curPad = getSelectedPad();
          const id = curPad ? normalizeGamepadId(curPad.id) : draft.gamepadId || 'unknown';
          draft.gamepadId = id;
          input.saveProfile(id, draft);
          if (curPad) input.setActiveGamepad(curPad);
          finish({ gamepadId: id, profile: draft });
        });
      }
    }

    let lastPadSig = '';
    let testArmState = false;
    let prevTestArmBtn = false;
    let prevArmStepBtn = false;
    let armStepState = false;

    function tick(now) {
      if (done) return;
      const phase = (now - startTime) * 0.001;
      const pads = listConnectedGamepads();
      const gp = getSelectedPad();

      if (step === 'device') {
        const sig = pads.map((p) => `${p.index}:${p.id}:${p.axes.length}:${p.buttons.length}`).join('|');
        if (sig !== lastPadSig) {
          lastPadSig = sig;
          render();
        }
        if (cachedBarsEl && gp) {
          const ax = gp.axes || [];
          const showCount = Math.min(8, ax.length);
          if (cachedBarsEl.childElementCount !== showCount) {
            cachedBarsEl.innerHTML = '';
            cachedBarFills = [];
            cachedBarVals = [];
            for (let i = 0; i < showCount; i++) {
              const row = document.createElement('div');
              row.className = 'fpv-raw-row';
              row.innerHTML = `<span>A${i}</span><div class="fpv-raw-track"><div class="fpv-raw-fill"></div></div><span class="fpv-raw-val">0.00</span>`;
              cachedBarsEl.appendChild(row);
              cachedBarFills.push(row.querySelector('.fpv-raw-fill'));
              cachedBarVals.push(row.querySelector('.fpv-raw-val'));
            }
          }
          for (let i = 0; i < showCount; i++) {
            const v = ax[i] ?? 0;
            const fill = cachedBarFills[i];
            const val = cachedBarVals[i];
            if (fill) fill.style.width = `${Math.round(((v + 1) * 0.5) * 100)}%`;
            if (val) val.textContent = v.toFixed(2);
          }
        }
      } else if (step === 'axes' && gp) {
        const ax = gp.axes || [];
        const meta = AXIS_STEPS[axisStepIdx];

        if (capturedAxisIdx < 0) {
          let bestIdx = -1;
          let bestDelta = 0.35;
          for (let i = 0; i < ax.length; i++) {
            if (usedAxisSet.has(i)) continue;
            const base = baselineAxes[i] ?? 0;
            const delta = Math.abs(ax[i] - base);
            if (delta > bestDelta) {
              bestDelta = delta;
              bestIdx = i;
            }
          }
          if (bestIdx >= 0) {
            capturedAxisIdx = bestIdx;
            const cur = ax[bestIdx];
            const base = baselineAxes[bestIdx] ?? cur;
            axisMinSeen = Math.min(cur, base);
            axisMaxSeen = Math.max(cur, base);
            draft.axes[meta.key].index = bestIdx;
            render();
          }
        } else {
          const cur = ax[capturedAxisIdx] ?? 0;
          if (cur < axisMinSeen) axisMinSeen = cur;
          if (cur > axisMaxSeen) axisMaxSeen = cur;
          let pct = ((cur - axisMinSeen) / Math.max(0.05, axisMaxSeen - axisMinSeen)) * 100;
          if (draft.axes[meta.key].invert) pct = 100 - pct;
          if (cachedAxisFill) cachedAxisFill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
          if (cachedAxisRange) cachedAxisRange.textContent = `min ${axisMinSeen.toFixed(2)} / max ${axisMaxSeen.toFixed(2)}`;
        }

        if (guideCtx && guideCanvas) {
          drawDroneGuide(guideCtx, guideCanvas.width, guideCanvas.height, {
            phase,
            axisKey: meta.key,
            armed: true,
            throttle01: 0.5,
            yaw: 0,
            pitch: 0,
            roll: 0,
            isLive: false,
          });
        }
      } else if (step === 'arm' && gp) {
        const ax = gp.axes || [];
        const btns = gp.buttons || [];

        // Detect unused axis flip or button press
        let detected = null;
        for (let i = 0; i < ax.length; i++) {
          if (cachedStickSet.has(i)) continue;
          const base = baselineAxes[i] ?? 0;
          if (Math.abs(ax[i] - base) > 0.55) {
            detected = { kind: 'axis', index: i };
            break;
          }
        }
        if (!detected) {
          for (let i = 0; i < btns.length; i++) {
            const pressed = Boolean(btns[i]?.pressed);
            if (pressed && !baselineBtns[i]) {
              detected = { kind: 'button', index: i };
              break;
            }
          }
        }
        if (detected) {
          if (capturingModeSwitch) {
            draft.modeSwitch = { kind: detected.kind, index: detected.index, threshold: 0.25, invert: false };
            capturingModeSwitch = false;
            snapshotBaselines(gp);
            render();
          } else {
            draft.arm = { kind: detected.kind, index: detected.index, threshold: 0.25, invert: false };
            snapshotBaselines(gp);
            render();
          }
        }

        // Update live preview
        if (draft.arm.kind === 'axis') {
          const v = ax[draft.arm.index] ?? -1;
          let on = v >= (draft.arm.threshold ?? 0.25);
          if (draft.arm.invert) on = !on;
          armStepState = on;
        } else {
          const pressed = Boolean(btns[draft.arm.index]?.pressed);
          if (pressed && !prevArmStepBtn) armStepState = !armStepState;
          prevArmStepBtn = pressed;
        }
        if (cachedArmPill && cachedArmText) {
          cachedArmPill.classList.toggle('is-armed', armStepState);
          cachedArmPill.classList.toggle('is-disarmed', !armStepState);
          cachedArmText.textContent = armStepState ? 'ARMED' : 'DISARMED';
        }
        if (guideCtx && guideCanvas) {
          drawDroneGuide(guideCtx, guideCanvas.width, guideCanvas.height, {
            phase,
            axisKey: 'arm',
            armed: armStepState,
            throttle01: 0.5,
            yaw: 0,
            pitch: 0,
            roll: 0,
            isLive: true,
          });
        }
      } else if (step === 'test' && gp) {
        const ax = gp.axes || [];
        const btns = gp.buttons || [];
        const t01 = draft.isSpringThrottle
          ? (mapCalibratedAxis(ax[draft.axes.throttle.index] ?? 0, draft.axes.throttle, { asUnit01: false }) + 1) * 0.5
          : mapCalibratedAxis(ax[draft.axes.throttle.index] ?? -1, draft.axes.throttle, { asUnit01: true });
        const yaw = mapCalibratedAxis(ax[draft.axes.yaw.index] ?? 0, draft.axes.yaw, { asUnit01: false });
        const pitch = mapCalibratedAxis(ax[draft.axes.pitch.index] ?? 0, draft.axes.pitch, { asUnit01: false });
        const roll = mapCalibratedAxis(ax[draft.axes.roll.index] ?? 0, draft.axes.roll, { asUnit01: false });

        if (draft.arm.kind === 'axis') {
          let on = (ax[draft.arm.index] ?? -1) >= (draft.arm.threshold ?? 0.25);
          if (draft.arm.invert) on = !on;
          testArmState = on;
        } else {
          const pressed = Boolean(btns[draft.arm.index]?.pressed);
          if (pressed && !prevTestArmBtn) testArmState = !testArmState;
          prevTestArmBtn = pressed;
        }

        if (cachedTestArmPill && cachedTestArmText) {
          cachedTestArmPill.classList.toggle('is-armed', testArmState);
          cachedTestArmPill.classList.toggle('is-disarmed', !testArmState);
          cachedTestArmText.textContent = testArmState ? 'ARMED' : 'DISARMED';
        }
        if (guideCtx && guideCanvas) {
          drawDroneGuide(guideCtx, guideCanvas.width, guideCanvas.height, {
            phase,
            axisKey: null,
            armed: testArmState,
            throttle01: t01,
            yaw,
            pitch,
            roll,
            isLive: true,
          });
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    render();
    requestAnimationFrame(() => backdrop.classList.add('is-visible'));
    rafId = requestAnimationFrame(tick);
  });
}
