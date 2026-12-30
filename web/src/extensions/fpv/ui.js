import './fpv.css';
import { MODE_DEFAULT_TILT_DEG, RATE_PRESETS } from './physics.js';

const MODES = [
  { id: 'hold', label: 'Hold', title: 'Altitude & position hold (Mavic-like) [1]' },
  { id: 'angle', label: 'Angle', title: 'Self-leveling tilt control [2]' },
  { id: 'acro', label: 'Acro', title: 'Manual 6-DOF Betaflight rates [3]' },
];

const KB_ICON_SVG = `<svg class="fpv-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <rect x="2" y="5" width="20" height="14" rx="2.5" />
  <line x1="6" y1="9" x2="6.01" y2="9" />
  <line x1="10" y1="9" x2="10.01" y2="9" />
  <line x1="14" y1="9" x2="14.01" y2="9" />
  <line x1="18" y1="9" x2="18.01" y2="9" />
  <line x1="7" y1="13" x2="7.01" y2="13" />
  <line x1="11" y1="13" x2="11.01" y2="13" />
  <line x1="15" y1="13" x2="15.01" y2="13" />
  <line x1="7" y1="16" x2="17" y2="16" />
</svg>`;

const PAD_ICON_SVG = `<svg class="fpv-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M6 11h4M8 9v4" />
  <line x1="15" y1="12" x2="15.01" y2="12" />
  <line x1="18" y1="10" x2="18.01" y2="10" />
  <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.687 6.536a3.5 3.5 0 0 0 6.135 2.662l1.62-1.788h4.46l1.62 1.788a3.5 3.5 0 0 0 6.135-2.662l-.687-6.536A4 4 0 0 0 17.32 5z" />
</svg>`;

const JOY_ICON_SVG = `<svg class="fpv-input-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="7" cy="12" r="4.5" />
  <circle cx="7" cy="12" r="1.4" fill="currentColor" stroke="none" />
  <circle cx="17" cy="12" r="4.5" />
  <circle cx="17" cy="12" r="1.4" fill="currentColor" stroke="none" />
</svg>`;

const ROTATE_ICON_SVG = `<svg class="fpv-swap-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
  <path d="M3 3v5h5" />
  <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
  <path d="M16 16h5v5" />
</svg>`;

/**
 * Builds and manages the FPV top-bar controls, bottom telemetry pill,
 * Flight Settings popover, Ready-to-Start popup, and crash recovery banner.
 */
export function createFpvUi({
  topBarSlot,
  uiRoot,
  isMobile = false,
  initialMode,
  initialInputMode,
  settings,
  onModeChange,
  onArmToggle,
  onInputModeToggle,
  onSettingsChange,
  onSettingsOpenChange = null,
  onStartNow,
  onReset,
}) {
  // ── 1. Top-bar Mode Selector + ARM pill + Input toggle ────────────────────
  const topWrap = document.createElement('div');
  topWrap.className = 'fpv-topbar';

  const modeNav = document.createElement('div');
  modeNav.className = 'fpv-mode-slider';
  modeNav.setAttribute('role', 'group');
  modeNav.setAttribute('aria-label', 'Drone Flight Mode');

  const modeBtns = new Map();
  for (const m of MODES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'fpv-mode-btn';
    btn.textContent = m.label;
    btn.title = m.title;
    btn.dataset.mode = m.id;
    btn.addEventListener('pointerdown', (e) => e.stopPropagation());
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      onModeChange?.(m.id);
    });
    modeNav.appendChild(btn);
    modeBtns.set(m.id, btn);
  }

  const armPill = document.createElement('button');
  armPill.type = 'button';
  armPill.className = 'fpv-arm-pill is-disarmed';
  armPill.title = isMobile ? 'Tap to Arm / Disarm' : 'Click or press F to Arm / Disarm';
  armPill.innerHTML = '<span class="fpv-arm-led"></span><span class="fpv-arm-text">DISARMED</span>';
  armPill.addEventListener('pointerdown', (e) => e.stopPropagation());
  armPill.addEventListener('click', (e) => {
    e.stopPropagation();
    onArmToggle?.();
  });

  const inputToggle = document.createElement('button');
  inputToggle.type = 'button';
  inputToggle.className = 'fpv-input-pill';
  inputToggle.title = 'Switch Keyboard / Controller';
  inputToggle.addEventListener('pointerdown', (e) => e.stopPropagation());
  inputToggle.addEventListener('click', (e) => {
    e.stopPropagation();
    onInputModeToggle?.();
  });

  topWrap.appendChild(modeNav);
  topWrap.appendChild(armPill);
  topWrap.appendChild(inputToggle);
  topBarSlot.appendChild(topWrap);

  const armTextEl = armPill.querySelector('.fpv-arm-text');

  // ── 2. Bottom Telemetry Pill ──────────────────────────────────────────────
  const telemetryEl = document.createElement('div');
  telemetryEl.className = 'fpv-telemetry';
  telemetryEl.setAttribute('aria-live', 'off');
  telemetryEl.innerHTML = `
    <span class="fpv-tel-dot" id="fpv-tel-dot"></span>
    <span class="fpv-tel-mode" id="fpv-tel-mode">HOLD</span>
    <span class="fpv-tel-sep"></span>
    <span class="fpv-tel-item"><strong id="fpv-tel-spd">0</strong><small>km/h</small></span>
    <span class="fpv-tel-item"><strong id="fpv-tel-alt">0</strong><small>m AGL</small></span>
    <span class="fpv-tel-item"><strong id="fpv-tel-thr">0</strong><small>%</small></span>
  `;
  uiRoot.appendChild(telemetryEl);

  const telDotEl = telemetryEl.querySelector('#fpv-tel-dot');
  const telModeEl = telemetryEl.querySelector('#fpv-tel-mode');
  const telSpdEl = telemetryEl.querySelector('#fpv-tel-spd');
  const telAltEl = telemetryEl.querySelector('#fpv-tel-alt');
  const telThrEl = telemetryEl.querySelector('#fpv-tel-thr');

  // ── 3. Ready-to-Start Popup ───────────────────────────────────────────────
  const startPopup = document.createElement('div');
  startPopup.className = 'fpv-start-popup';
  startPopup.hidden = true;
  startPopup.innerHTML = `
    <div class="fpv-start-row">
      <span class="fpv-arm-led is-red"></span>
      <span class="fpv-start-title" id="fpv-start-title">Ready for takeoff</span>
    </div>
    <p class="fpv-start-desc" id="fpv-start-desc"></p>
    <button type="button" class="fpv-btn fpv-btn-primary fpv-btn-sm" id="fpv-start-btn">Start Simulation</button>
  `;
  uiRoot.appendChild(startPopup);
  const startDescEl = startPopup.querySelector('#fpv-start-desc');
  const startBtn = startPopup.querySelector('#fpv-start-btn');
  startBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
  startBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    onStartNow?.();
  });

  // ── 4. Crash / Safety Warning Banner ──────────────────────────────────────
  const bannerEl = document.createElement('div');
  bannerEl.className = 'fpv-banner';
  bannerEl.hidden = true;
  bannerEl.innerHTML = `
    <span id="fpv-banner-text"></span>
    <button type="button" class="fpv-banner-btn" id="fpv-banner-reset">${isMobile ? 'Reset' : 'Reset (R)'}</button>
  `;
  uiRoot.appendChild(bannerEl);
  const bannerTextEl = bannerEl.querySelector('#fpv-banner-text');
  const bannerResetBtn = bannerEl.querySelector('#fpv-banner-reset');
  bannerResetBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
  bannerResetBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    onReset?.();
  });

  // ── 5. Flight Settings Popover ────────────────────────────────────────────
  let settingsOpen = false;
  const settingsEl = document.createElement('div');
  settingsEl.className = 'fpv-settings-popover';
  settingsEl.hidden = true;
  settingsEl.setAttribute('role', 'dialog');
  settingsEl.setAttribute('aria-label', 'FPV Flight Settings');
  settingsEl.innerHTML = `
    <div class="fpv-set-head">
      <span>Flight Settings</span>
      <button type="button" class="fpv-modal-close fpv-set-close" aria-label="Close Settings">&times;</button>
    </div>
    <div class="fpv-set-group">
      <div class="fpv-set-label">Rates Preset</div>
      <div class="fpv-set-seg" id="fpv-rate-seg">
        ${Object.values(RATE_PRESETS)
          .map((p) => `<button type="button" class="fpv-seg-btn" data-rate="${p.id}">${p.label}</button>`)
          .join('')}
      </div>
    </div>
    <div class="fpv-set-group">
      <div class="fpv-set-label-row">
        <span class="fpv-set-label">Camera Uptilt</span>
        <label class="fpv-check fpv-check-sm"><input type="checkbox" id="fpv-tilt-auto" /> Auto (${MODE_DEFAULT_TILT_DEG.hold}°/${MODE_DEFAULT_TILT_DEG.angle}°/${MODE_DEFAULT_TILT_DEG.acro}°)</label>
      </div>
      <div class="fpv-set-slider-row">
        <input type="range" id="fpv-tilt-slider" min="0" max="45" step="1" />
        <span class="fpv-set-val" id="fpv-tilt-val">0°</span>
      </div>
    </div>
    <div class="fpv-set-group">
      <div class="fpv-set-label-row">
        <span class="fpv-set-label">Horizontal FOV</span>
        <span class="fpv-set-val" id="fpv-fov-val">112°</span>
      </div>
      <div class="fpv-set-slider-row">
        <input type="range" id="fpv-fov-slider" min="90" max="130" step="1" />
      </div>
    </div>
    <div class="fpv-set-group">
      <button type="button" class="fpv-wind-toggle" id="fpv-wind-toggle" aria-pressed="true">
        <span class="fpv-wind-left">
          <svg class="fpv-wind-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M9.59 4.59A2 2 0 1 1 11 8H2" />
            <path d="M12.59 19.41A2 2 0 1 0 14 16H2" />
            <path d="M17.73 7.73A2.5 2.5 0 1 1 19.5 12H2" />
          </svg>
          <span>Wind</span>
        </span>
        <span class="fpv-wind-badge" id="fpv-wind-badge">ON</span>
      </button>
    </div>
    <div class="fpv-set-group fpv-set-row-inline">
      <label class="fpv-check"><input type="checkbox" id="fpv-osd-toggle" /> FPV HUD / OSD</label>
    </div>
    <div class="fpv-set-group fpv-set-row-inline">
      <label class="fpv-check"><input type="checkbox" id="fpv-fx-toggle" /> Speed lines</label>
    </div>
    <div class="fpv-set-group fpv-set-row-inline">
      <label class="fpv-check"><input type="checkbox" id="fpv-lens-toggle" /> FPV lens (fisheye + CA)</label>
    </div>
  `;
  uiRoot.appendChild(settingsEl);

  settingsEl.addEventListener('pointerdown', (e) => e.stopPropagation());
  const setCloseBtn = settingsEl.querySelector('.fpv-set-close');
  const rateBtns = Array.from(settingsEl.querySelectorAll('#fpv-rate-seg [data-rate]'));
  const tiltAutoChk = settingsEl.querySelector('#fpv-tilt-auto');
  const tiltSlider = settingsEl.querySelector('#fpv-tilt-slider');
  const tiltValEl = settingsEl.querySelector('#fpv-tilt-val');
  const fovSlider = settingsEl.querySelector('#fpv-fov-slider');
  const fovValEl = settingsEl.querySelector('#fpv-fov-val');
  const osdToggleChk = settingsEl.querySelector('#fpv-osd-toggle');
  const fxToggleChk = settingsEl.querySelector('#fpv-fx-toggle');
  const lensToggleChk = settingsEl.querySelector('#fpv-lens-toggle');
  const windToggleBtn = settingsEl.querySelector('#fpv-wind-toggle');
  const windBadgeEl = settingsEl.querySelector('#fpv-wind-badge');

  let lastWindBadge = '';

  function syncSettingsControls(curSettings, activeMode) {
    for (const b of rateBtns) {
      b.classList.toggle('is-active', b.dataset.rate === curSettings.ratePreset);
    }
    tiltAutoChk.checked = Boolean(curSettings.autoTilt);
    const effTilt = curSettings.autoTilt
      ? MODE_DEFAULT_TILT_DEG[activeMode] ?? 15
      : curSettings.manualTiltDeg;
    tiltSlider.disabled = Boolean(curSettings.autoTilt);
    tiltSlider.value = String(effTilt);
    tiltValEl.textContent = `${effTilt}°`;
    fovSlider.value = String(curSettings.fovH);
    fovValEl.textContent = `${curSettings.fovH}°`;
    osdToggleChk.checked = curSettings.osdEnabled !== false;
    fxToggleChk.checked = Boolean(curSettings.closePassFx);
    lensToggleChk.checked = Boolean(curSettings.lensFx);
    const wOn = curSettings.windEnabled !== false;
    windToggleBtn.classList.toggle('is-active', wOn);
    windToggleBtn.setAttribute('aria-pressed', wOn ? 'true' : 'false');
    if (!wOn) {
      windBadgeEl.textContent = 'OFF';
      lastWindBadge = 'OFF';
    }
  }

  let curMode = initialMode || 'hold';
  let localSettings = { ...settings };

  setCloseBtn.addEventListener('click', () => setSettingsOpen(false));
  for (const b of rateBtns) {
    b.addEventListener('click', () => {
      localSettings.ratePreset = b.dataset.rate;
      syncSettingsControls(localSettings, curMode);
      onSettingsChange?.({ ...localSettings });
    });
  }
  tiltAutoChk.addEventListener('change', () => {
    localSettings.autoTilt = tiltAutoChk.checked;
    syncSettingsControls(localSettings, curMode);
    onSettingsChange?.({ ...localSettings });
  });
  tiltSlider.addEventListener('input', () => {
    localSettings.manualTiltDeg = Number(tiltSlider.value);
    tiltValEl.textContent = `${localSettings.manualTiltDeg}°`;
    onSettingsChange?.({ ...localSettings });
  });
  fovSlider.addEventListener('input', () => {
    localSettings.fovH = Number(fovSlider.value);
    fovValEl.textContent = `${localSettings.fovH}°`;
    onSettingsChange?.({ ...localSettings });
  });
  osdToggleChk.addEventListener('change', () => {
    localSettings.osdEnabled = osdToggleChk.checked;
    onSettingsChange?.({ ...localSettings });
  });
  fxToggleChk.addEventListener('change', () => {
    localSettings.closePassFx = fxToggleChk.checked;
    onSettingsChange?.({ ...localSettings });
  });
  lensToggleChk.addEventListener('change', () => {
    localSettings.lensFx = lensToggleChk.checked;
    onSettingsChange?.({ ...localSettings });
  });
  windToggleBtn.addEventListener('click', () => {
    localSettings.windEnabled = !(localSettings.windEnabled !== false);
    syncSettingsControls(localSettings, curMode);
    onSettingsChange?.({ ...localSettings });
  });

  function setSettingsOpen(open) {
    settingsOpen = Boolean(open);
    settingsEl.hidden = !settingsOpen;
    onSettingsOpenChange?.(settingsOpen);
  }

  function toggleSettings() {
    setSettingsOpen(!settingsOpen);
  }

  function setMode(mode) {
    curMode = mode;
    for (const [id, btn] of modeBtns.entries()) {
      const act = id === mode;
      btn.classList.toggle('is-active', act);
      btn.setAttribute('aria-pressed', act ? 'true' : 'false');
    }
    syncSettingsControls(localSettings, curMode);
  }

  function setInputMode(mode) {
    const isPad = mode === 'controller';
    const isJoy = mode === 'joystick' || (!isPad && isMobile);
    inputToggle.innerHTML = `${isPad ? PAD_ICON_SVG : isJoy ? JOY_ICON_SVG : KB_ICON_SVG}${ROTATE_ICON_SVG}`;
    inputToggle.classList.toggle('is-pad', isPad);
    const label = isPad
      ? isMobile
        ? 'Controller active (tap to switch to Touch Joysticks)'
        : 'Controller active (click to switch to Keyboard)'
      : isJoy
        ? 'Touch Joysticks active (tap to switch to Controller)'
        : 'Keyboard active (click to switch to Controller)';
    inputToggle.setAttribute('aria-label', label);
    inputToggle.title = label;
  }

  function showStartPopup(summaryText) {
    startDescEl.textContent = summaryText;
    startPopup.hidden = false;
  }

  function hideStartPopup() {
    startPopup.hidden = true;
  }

  // Throttled telemetry cache so DOM only writes when formatted text changes
  let lastArmed = null;
  let lastCrashed = null;
  let lastBanner = '';
  let lastModeStr = '';
  let lastSpdStr = '';
  let lastAltStr = '';
  let lastThrStr = '';
  let telTimer = 0;

  function updateStatus(dt, physState) {
    const armed = physState.armed;
    const crashed = physState.crashed;

    if (armed !== lastArmed || crashed !== lastCrashed) {
      lastArmed = armed;
      lastCrashed = crashed;
      armPill.classList.toggle('is-armed', armed);
      armPill.classList.toggle('is-disarmed', !armed);
      armPill.classList.toggle('is-crashed', crashed && !armed);
      armTextEl.textContent = armed ? 'ARMED' : crashed ? 'CRASHED' : 'DISARMED';
      telDotEl.classList.toggle('is-armed', armed);
    }

    let bannerMsg = '';
    if (crashed && !armed) {
      bannerMsg = `Impact (${physState.hitKind || 'object'}) — Disarmed · Re-arm to flip or reset`;
    } else if (physState.armBlockedReason) {
      bannerMsg = `Cannot arm: ${physState.armBlockedReason}`;
    }
    if (bannerMsg !== lastBanner) {
      lastBanner = bannerMsg;
      if (bannerMsg) {
        bannerTextEl.textContent = bannerMsg;
        bannerResetBtn.hidden = !crashed;
        bannerEl.hidden = false;
      } else {
        bannerEl.hidden = true;
      }
    }

    telTimer += dt;
    if (telTimer < 0.055) return; // ~18 Hz DOM cadence
    telTimer = 0;

    const modeStr = physState.mode.toUpperCase();
    const spdStr = String(Math.round(physState.speedKmh));
    const altStr = String(Math.round(physState.aglM));
    const thrStr = String(Math.round(physState.throttleOut * 100));

    if (modeStr !== lastModeStr) {
      lastModeStr = modeStr;
      telModeEl.textContent = modeStr;
    }
    if (spdStr !== lastSpdStr) {
      lastSpdStr = spdStr;
      telSpdEl.textContent = spdStr;
    }
    if (altStr !== lastAltStr) {
      lastAltStr = altStr;
      telAltEl.textContent = altStr;
    }
    if (thrStr !== lastThrStr) {
      lastThrStr = thrStr;
      telThrEl.textContent = thrStr;
    }

    if (settingsOpen) {
      let wb = 'OFF';
      if (localSettings.windEnabled !== false) {
        if (physState.windActive) {
          wb = `${Math.round(physState.windSpeedKmh)} km/h ${physState.windCompass}`;
        } else {
          wb = `ON (${physState.windCompass} · Hold calm)`;
        }
      }
      if (wb !== lastWindBadge) {
        lastWindBadge = wb;
        windBadgeEl.textContent = wb;
      }
    }
  }

  function dispose() {
    topWrap.remove();
    telemetryEl.remove();
    startPopup.remove();
    bannerEl.remove();
    settingsEl.remove();
  }

  setMode(initialMode || 'hold');
  setInputMode(initialInputMode || (isMobile ? 'joystick' : 'keyboard'));
  syncSettingsControls(localSettings, curMode);

  return {
    setMode,
    setInputMode,
    showStartPopup,
    hideStartPopup,
    toggleSettings,
    setSettingsOpen,
    isSettingsOpen: () => settingsOpen,
    updateStatus,
    dispose,
  };
}
