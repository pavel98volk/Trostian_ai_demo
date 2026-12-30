import * as THREE from 'three';
import { createFpvCollisions } from './collisions.js';
import { showControllerWizard } from './controllerWizard.js';
import { createFpvEffects } from './effects.js';
import { createFpvGroundDust } from './groundDust.js';
import { createFpvInput } from './input.js';
import { showFpvInputChooser } from './inputChooser.js';
import { createFpvLensPass } from './lensPass.js';
import { createFpvPhysics, MODE_DEFAULT_TILT_DEG } from './physics.js';
import { createFpvUi } from './ui.js';

const SETTINGS_KEY = 'trostian_fpv_settings_v1';
const DISABLE_DOF_OPTS = { disableDof: true };

const CONTROLLER_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <path d="M6 11h4M8 9v4" />
  <line x1="15" y1="12" x2="15.01" y2="12" />
  <line x1="18" y1="10" x2="18.01" y2="10" />
  <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.687 6.536a3.5 3.5 0 0 0 6.135 2.662l1.62-1.788h4.46l1.62 1.788a3.5 3.5 0 0 0 6.135-2.662l-.687-6.536A4 4 0 0 0 17.32 5z" />
</svg>`;

const SETTINGS_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <circle cx="12" cy="12" r="3" />
  <path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 1 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 1 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 1 1-2.83-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 1 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 1 1 2.83-2.83l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 1 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 1 1 2.83 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 1 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z" />
</svg>`;

const RESET_ICON_SVG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
  <polyline points="1 4 1 10 7 10" />
  <path d="M3.51 15a9 9 0 1 0 2.13-9.36L1 10" />
</svg>`;

function hFovToVFov(hFovDeg, aspect) {
  const safeAspect = Number.isFinite(aspect) && aspect > 0.2 ? aspect : 16 / 9;
  const hRad = (hFovDeg * Math.PI) / 180;
  const vRad = 2 * Math.atan(Math.tan(hRad * 0.5) / safeAspect);
  return Math.max(45, Math.min(110, (vRad * 180) / Math.PI));
}

const DEFAULT_SETTINGS = {
  ratePreset: 'freestyle',
  autoTilt: true,
  manualTiltDeg: 18,
  fovH: 112,
  osdEnabled: true,
  closePassFx: true,
  windEnabled: true,
  lensFx: true,
};

function loadSettings(isMobile = false) {
  try {
    const raw = window.localStorage.getItem(SETTINGS_KEY);
    if (!raw) return { ...DEFAULT_SETTINGS, lensFx: !isMobile };
    const p = JSON.parse(raw);
    return {
      ratePreset: p?.ratePreset === 'cinematic' || p?.ratePreset === 'race' ? p.ratePreset : 'freestyle',
      autoTilt: p?.autoTilt !== false,
      manualTiltDeg: Number.isFinite(p?.manualTiltDeg) ? Math.max(0, Math.min(45, p.manualTiltDeg)) : 18,
      fovH: Number.isFinite(p?.fovH) ? Math.max(90, Math.min(130, p.fovH)) : 112,
      osdEnabled: p?.osdEnabled !== false,
      closePassFx: p?.closePassFx !== false,
      windEnabled: p?.windEnabled !== false,
      lensFx: typeof p?.lensFx === 'boolean' ? p.lensFx : !isMobile,
    };
  } catch {
    return { ...DEFAULT_SETTINGS, lensFx: !isMobile };
  }
}

function saveSettings(s) {
  try {
    window.localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
  } catch {
    // Ignore quota errors
  }
}

/**
 * Lazy-loaded FPV Drone Simulator Extension (5-inch class quadcopter).
 * Live-loads in place over the running Trostian diorama with zero baseline cost.
 * No audio is included.
 */
export function createExtension(ctx) {
  let disposed = false;
  let isMobile = Boolean(ctx?.isMobile);
  let phase = 'modal'; // 'modal' | 'waiting_start' | 'flying'
  let modalOpen = false;
  let modalAbort = null;

  let savedPaused = false;
  let savedNear = 0.5;
  let savedFar = 4000;
  let savedFov = 50;
  const savedCamPos = new THREE.Vector3();
  const savedCamQuat = new THREE.Quaternion();
  const savedControlsTarget = new THREE.Vector3();
  let hasSavedControlsTarget = false;

  let savedGraphicsQuality = null;
  let autoUpgradedQuality = false;

  // Preserved mobile left stick state across Flight Settings open/close
  let savedLeftStickX = 0;
  let savedLeftStickY = -1;
  let hasSavedLeftStick = false;

  let settings = loadSettings(isMobile);
  let physics = null;
  let collisions = null;
  let input = null;
  let touchPad = null;
  let effects = null;
  let groundDust = null;
  let lensPass = null;
  let ui = null;
  let lastImpactBoost = 0;

  // Spawn state used by Reset (R)
  const spawnPosU = new THREE.Vector3(0, 20, 0);
  let spawnYawRad = 0;

  // Pre-allocated scratch vectors & OSD state (zero per-frame allocations)
  const sCamFwd = new THREE.Vector3();
  const sCamUp = new THREE.Vector3();
  const sDronePos = new THREE.Vector3();
  const sDroneFwd = new THREE.Vector3();
  const sCamVelM = new THREE.Vector3();
  const sWindM = new THREE.Vector3();
  const sWeatherWind = { x: 0, z: 0, fallScale: 1.0 };
  const sOsdState = {
    show: false,
    mode: 'hold',
    horizonAngleRad: 0,
    horizonAlpha: 0,
  };
  let weatherWindOverridden = false;
  let lastAppliedFov = -1;
  let lastArmSwitch = null;

  function syncWeatherSnowWind() {
    if (!physics) return;
    const curWeather = ctx.environment?.getWeather?.() || 'clear';
    if (curWeather !== 'snowfall') {
      if (weatherWindOverridden) {
        weatherWindOverridden = false;
        ctx.environment?.setWeatherWind?.(null);
      }
      return;
    }

    if (!settings.windEnabled) {
      sWeatherWind.x = 0.04;
      sWeatherWind.z = 0.02;
      sWeatherWind.fallScale = 0.9;
    } else {
      physics.sampleAmbientWind(curWeather, sWindM);
      const wx = sWindM.x * 0.14;
      const wz = sWindM.z * 0.14;
      sWeatherWind.x = wx < -2.6 ? -2.6 : wx > 2.6 ? 2.6 : wx;
      sWeatherWind.z = wz < -2.6 ? -2.6 : wz > 2.6 ? 2.6 : wz;
      sWeatherWind.fallScale = 1.0 + Math.min(0.45, Math.abs(sWindM.y) * 0.18);
    }
    weatherWindOverridden = true;
    ctx.environment?.setWeatherWind?.(sWeatherWind);
  }

  function updateOsdState() {
    if (!physics || !settings.osdEnabled || phase === 'modal') {
      sOsdState.show = false;
      return;
    }
    physics.getCameraSpaceUpInto(ctx.camera, sCamUp);
    const planarLen = Math.hypot(sCamUp.x, sCamUp.y);
    sOsdState.show = true;
    sOsdState.mode = physics.state.mode;
    sOsdState.horizonAngleRad = Math.atan2(sCamUp.x, sCamUp.y);
    sOsdState.horizonAlpha =
      planarLen <= 0.08 ? 0 : planarLen >= 0.26 ? 1 : (planarLen - 0.08) / 0.18;
  }

  function getEffectiveTiltDeg() {
    if (!physics) return 0;
    return settings.autoTilt
      ? MODE_DEFAULT_TILT_DEG[physics.state.mode] ?? 15
      : settings.manualTiltDeg;
  }

  function applyFov(targetHFov) {
    if (!ctx.camera) return;
    const effHFov = settings.lensFx ? Math.min(138, targetHFov + 14) : targetHFov;
    const vFov = hFovToVFov(effHFov, ctx.camera.aspect);
    if (Math.abs(vFov - lastAppliedFov) > 0.05) {
      lastAppliedFov = vFov;
      ctx.camera.fov = vFov;
      ctx.camera.updateProjectionMatrix();
    }
  }

  function computeSpawnFromCamera(explicitPoint = null) {
    const b = ctx.terrain.bounds || { widthU: 200, heightU: 200, zMinU: 0, zMaxU: 100 };
    const xMin = -b.widthU * 0.5 + 4;
    const xMax = b.widthU * 0.5 - 4;
    const zMin = -b.heightU * 0.5 + 4;
    const zMax = b.heightU * 0.5 - 4;

    ctx.camera.getWorldDirection(sCamFwd);
    const yaw = Math.atan2(-sCamFwd.x, -sCamFwd.z);
    spawnYawRad = Number.isFinite(yaw) ? yaw : 0;

    if (explicitPoint) {
      const px = Math.max(xMin, Math.min(xMax, explicitPoint.x));
      const pz = Math.max(zMin, Math.min(zMax, explicitPoint.z));
      const py = ctx.terrain.sampleY(px, pz) + 0.35;
      spawnPosU.set(px, py, pz);
      return;
    }

    const rawX = ctx.camera.position.x;
    const rawZ = ctx.camera.position.z;
    const inBounds = rawX >= xMin && rawX <= xMax && rawZ >= zMin && rawZ <= zMax;
    const px = Math.max(xMin, Math.min(xMax, rawX));
    const pz = Math.max(zMin, Math.min(zMax, rawZ));
    const gy = ctx.terrain.sampleY(px, pz);
    const agl = ctx.camera.position.y - gy;

    if (inBounds && agl <= 14.0) {
      const py = Math.max(gy + 0.35, ctx.camera.position.y);
      spawnPosU.set(px, py, pz);
      return;
    }

    const summit = ctx.world?.meta?.summit_top_3;
    const sx = Array.isArray(summit) ? summit[0] : 0;
    const sz = Array.isArray(summit) ? summit[2] : 0;
    let dx = rawX - sx;
    let dz = rawZ - sz;
    const dLen = Math.hypot(dx, dz);
    if (dLen > 0.01) {
      dx /= dLen;
      dz /= dLen;
    } else {
      dx = 0;
      dz = 1;
    }
    const rx = Math.max(xMin, Math.min(xMax, sx + dx * 24));
    const rz = Math.max(zMin, Math.min(zMax, sz + dz * 24));
    const ry = ctx.terrain.sampleY(rx, rz) + 2.0;
    spawnPosU.set(rx, ry, rz);
    spawnYawRad = Math.atan2(-(sx - rx), -(sz - rz));
  }

  function updateStartPopupText() {
    if (!ui || !input || !physics) return;
    const parts = input.getStartPromptParts(physics.state.mode);
    ui.showStartPopup(parts.summary);
  }

  function syncTouchPadVisibility({ preserveLeft = false } = {}) {
    if (!touchPad) return;
    const settingsOpen = Boolean(ui?.isSettingsOpen?.());
    const shouldShow =
      !disposed && phase !== 'modal' && input?.getInputMode() === 'joystick';

    if (preserveLeft && settingsOpen && physics?.state.mode !== 'hold') {
      const left = touchPad.values.left;
      if (left) {
        savedLeftStickX = left.x;
        savedLeftStickY = left.y;
        hasSavedLeftStick = true;
      }
    }

    touchPad.setVisible(shouldShow);
    touchPad.setInert(!shouldShow || settingsOpen);

    if (shouldShow && hasSavedLeftStick && !settingsOpen && physics?.state.mode !== 'hold') {
      touchPad.setValue('left', { x: savedLeftStickX, y: savedLeftStickY });
      hasSavedLeftStick = false;
    } else if (shouldShow && settingsOpen && hasSavedLeftStick && physics?.state.mode !== 'hold') {
      // Keep visual knob at preserved throttle behind Settings popover
      touchPad.setValue('left', { x: savedLeftStickX, y: savedLeftStickY });
    }
  }

  function syncTouchPadForMode(mode) {
    if (!touchPad) return;
    if (mode === 'hold') {
      hasSavedLeftStick = false;
      touchPad.setControlOptions('left', {
        springY: true,
        restY: 0,
        snapIfIdle: true,
      });
      return;
    }
    touchPad.setControlOptions('left', {
      springY: false,
      restY: -1,
      snapIfIdle: false,
    });
    if (!touchPad.values.left?.active) {
      if (physics?.state.armed) {
        const y = Math.max(
          -1,
          Math.min(1, (0.05 + physics.state.throttleOut * 0.93) * 2 - 1)
        );
        touchPad.setValue('left', { x: 0, y });
      } else {
        touchPad.setValue('left', { x: 0, y: -1 });
      }
    }
  }

  function normalizeArmThrottle(rawThr) {
    if (!input || !physics) return rawThr;
    // Allow spring-centered gamepads (e.g. Xbox) to arm cleanly at neutral center (~0.5)
    if (input.isSpringThrottleActive() && rawThr <= 0.58) {
      return 0;
    }
    return rawThr;
  }

  function applyDisarm() {
    if (!physics || !input) return;
    physics.disarm();
    const mode = input.getInputMode();
    if (mode === 'keyboard') {
      input.resetKeyboardThrottle(physics.state.mode === 'hold' ? 0.5 : 0);
    } else if (mode === 'joystick' && physics.state.mode !== 'hold') {
      hasSavedLeftStick = false;
      touchPad?.reset('left');
    }
  }

  function applyArm(rawThr) {
    if (!physics) return false;
    return physics.arm(normalizeArmThrottle(rawThr), ctx.terrain.sampleY);
  }

  function beginFlightFromWait({ autoArm = true, fromInput = false, prePolledThr = null } = {}) {
    if (phase !== 'waiting_start' || disposed) return;
    phase = 'flying';
    ui?.hideStartPopup();
    ctx.sim.setPaused(false);
    if (autoArm && physics && input) {
      const mode = input.getInputMode();
      if (mode === 'keyboard') {
        input.resetKeyboardThrottle(physics.state.mode === 'hold' ? 0.5 : 0.28);
        physics.arm(0, ctx.terrain.sampleY);
      } else if (mode === 'joystick' || fromInput) {
        physics.arm(0, ctx.terrain.sampleY);
      } else {
        const curThr =
          prePolledThr !== null ? prePolledThr : input.poll(0, physics.state.mode).throttle01;
        applyArm(curThr);
      }
    }
  }

  function resetDrone() {
    if (!physics) return;
    physics.resetAt(spawnPosU, spawnYawRad);
    physics.state.aglM = Math.max(0, (spawnPosU.y - ctx.terrain.sampleY(spawnPosU.x, spawnPosU.z)) * 10.0);
    input?.resetForWait(physics.state.mode === 'hold' ? 0.5 : 0.28);
    hasSavedLeftStick = false;
    touchPad?.reset();
    syncTouchPadForMode(physics.state.mode);
    effects?.reset();
    groundDust?.reset();
    lastImpactBoost = 0;
    physics.writeCameraPose(ctx.camera, getEffectiveTiltDeg(), 0, 0, 0);
    if (phase !== 'modal') {
      phase = 'waiting_start';
      ctx.sim.setPaused(true);
      if (input?.getInputMode() === 'controller') {
        lastArmSwitch = input.poll(0, physics.state.mode).armSwitchState;
      } else {
        lastArmSwitch = null;
      }
      syncTouchPadVisibility();
      updateStartPopupText();
      ui?.updateStatus(0.1, physics.state);
    }
  }

  function setFlightMode(nextMode) {
    if (!physics || !ui) return;
    physics.setMode(nextMode);
    ui.setMode(nextMode);
    syncTouchPadForMode(nextMode);
    if (phase === 'waiting_start') {
      updateStartPopupText();
    }
  }

  function cycleFlightMode() {
    if (!physics) return;
    const cur = physics.state.mode;
    const next = cur === 'hold' ? 'angle' : cur === 'angle' ? 'acro' : 'hold';
    setFlightMode(next);
  }

  function handleArmToggle(prePolledThr = null) {
    if (!physics || !input) return;
    if (phase === 'waiting_start') {
      beginFlightFromWait({ autoArm: true, prePolledThr });
      return;
    }
    if (physics.state.armed) {
      applyDisarm();
    } else {
      const thr =
        prePolledThr !== null ? prePolledThr : input.poll(0, physics.state.mode).throttle01;
      applyArm(thr);
    }
  }

  async function openControllerWizardModal({ fromChooser = false } = {}) {
    if (disposed) return null;
    const prevPhase = phase;
    phase = 'modal';
    modalOpen = true;
    input?.setEnabled(false);
    syncTouchPadVisibility();
    ui?.hideStartPopup();
    if (prevPhase === 'flying') {
      ctx.sim.setPaused(true);
    }

    const ctrl = new AbortController();
    modalAbort = ctrl;
    let res = null;
    try {
      res = await showControllerWizard({ input, signal: ctrl.signal });
    } finally {
      if (modalAbort === ctrl) modalAbort = null;
      modalOpen = false;
      input?.setEnabled(true);
    }

    if (disposed) return null;
    if (res) {
      input?.setInputMode('controller');
      ui?.setInputMode('controller');
      if (!fromChooser) {
        if (prevPhase === 'flying') {
          phase = 'flying';
          ctx.sim.setPaused(Boolean(ui?.isSettingsOpen?.()));
        } else {
          setFlightMode('acro');
          phase = 'waiting_start';
          updateStartPopupText();
        }
      }
      syncTouchPadVisibility();
      return res;
    }

    if (!fromChooser) {
      if (prevPhase === 'flying') {
        phase = 'flying';
        ctx.sim.setPaused(Boolean(ui?.isSettingsOpen?.()));
      } else {
        phase = 'waiting_start';
        updateStartPopupText();
      }
    }
    syncTouchPadVisibility();
    return null;
  }

  async function handleInputModeToggle() {
    if (!input || !ui || modalOpen) return;
    if (input.getInputMode() !== 'controller') {
      const gp = input.resolveActiveGamepad();
      if (gp && input.hasSavedProfile(gp.id)) {
        input.setInputMode('controller');
        ui.setInputMode('controller');
        syncTouchPadVisibility();
        if (phase === 'waiting_start') {
          setFlightMode('acro');
          updateStartPopupText();
        }
      } else {
        await openControllerWizardModal({ fromChooser: false });
      }
    } else {
      const nextMode = isMobile ? 'joystick' : 'keyboard';
      input.setInputMode(nextMode);
      ui.setInputMode(nextMode);
      syncTouchPadForMode(physics?.state.mode || 'hold');
      syncTouchPadVisibility();
      if (phase === 'waiting_start') {
        setFlightMode('hold');
        updateStartPopupText();
      }
    }
  }

  async function runLaunchSequence(mountCtx) {
    while (!disposed) {
      phase = 'modal';
      modalOpen = true;
      input?.setEnabled(false);
      syncTouchPadVisibility();

      const ctrl = new AbortController();
      modalAbort = ctrl;
      let choice = null;
      try {
        choice = await showFpvInputChooser({ allowCancel: true, isMobile, signal: ctrl.signal });
      } finally {
        if (modalAbort === ctrl) modalAbort = null;
        modalOpen = false;
        input?.setEnabled(true);
      }

      if (disposed) return;
      if (!choice) {
        await mountCtx.exit({ force: true });
        return;
      }

      if (choice === 'keyboard' || choice === 'joystick') {
        input.setInputMode(choice);
        ui.setInputMode(choice);
        setFlightMode('hold');
        break;
      }

      const wizRes = await openControllerWizardModal({ fromChooser: true });
      if (disposed) return;
      if (wizRes) {
        input.setInputMode('controller');
        ui.setInputMode('controller');
        setFlightMode('acro');
        break;
      }
    }

    if (disposed) return;

    // Defer desktop 'normal' -> 'high' upgrade until AFTER chooser confirmation;
    // never force 'high' on mobile or overwrite a user's 'low' setting.
    if (!isMobile && savedGraphicsQuality === 'normal') {
      autoUpgradedQuality = true;
      mountCtx.environment?.setGraphicsQuality?.('high');
      collisions?.syncSceneState?.();
    }

    phase = 'waiting_start';
    lastArmSwitch = null;
    syncTouchPadVisibility();
    updateStartPopupText();
  }

  return {
    id: 'fpv',
    cameraOwnership: 'extension',
    simMode: 'running',
    blocksCoreShortcuts: true,
    handlesContextMenu: true,
    handlesCanvasClick: true,
    uiPolicy: {
      hide: ['mode-slider', 'dof', 'speed', 'follow-pill', 'info-bubbles', 'menu-dog', 'menu-medic'],
    },

    async mount(mountCtx, payload = {}) {
      disposed = false;
      isMobile = Boolean(mountCtx.isMobile);

      // 1. Snapshot camera, controls target, graphics quality & pause state
      savedPaused = mountCtx.sim.isPaused();
      savedNear = mountCtx.camera.near;
      savedFar = mountCtx.camera.far;
      savedFov = mountCtx.camera.fov;
      savedCamPos.copy(mountCtx.camera.position);
      savedCamQuat.copy(mountCtx.camera.quaternion);
      if (mountCtx.cameraCtrl?.controls?.target) {
        savedControlsTarget.copy(mountCtx.cameraCtrl.controls.target);
        hasSavedControlsTarget = true;
      } else {
        hasSavedControlsTarget = false;
      }
      savedGraphicsQuality = mountCtx.environment?.getGraphicsQuality?.() || null;
      autoUpgradedQuality = false;
      hasSavedLeftStick = false;
      mountCtx.sim.setPaused(true);

      // 2. Compute safe spawn pose from right-click point or current camera
      computeSpawnFromCamera(payload?.spawnPoint || null);

      // 3. Lower near plane to ~15 cm for true 5-inch proximity optics (restored on unmount)
      mountCtx.camera.near = 0.015;
      mountCtx.camera.far = Math.max(savedFar, 4000);
      lastAppliedFov = -1;
      applyFov(settings.fovH);

      // 4. Build subsystems lazily (no graphics quality mutation before chooser confirmation)
      collisions = createFpvCollisions(mountCtx);
      physics = createFpvPhysics();
      physics.setRatePreset(settings.ratePreset);
      physics.setWindEnabled(settings.windEnabled, { randomize: true });
      physics.setMode('hold');
      physics.resetAt(spawnPosU, spawnYawRad);
      physics.state.aglM = Math.max(0, (spawnPosU.y - mountCtx.terrain.sampleY(spawnPosU.x, spawnPosU.z)) * 10.0);
      syncWeatherSnowWind();
      physics.writeCameraPose(mountCtx.camera, getEffectiveTiltDeg(), 0, 0, 0);

      touchPad = isMobile
        ? mountCtx.ui.createTouchJoysticks({
            id: 'fpv-touch-pad',
            className: 'fpv-touch-pad',
            visible: false,
            bottom: 112,
            landscapeBottom: 26,
            edgeInset: 12,
            zIndex: 18,
            collapsible: false,
            controls: [
              {
                id: 'left',
                type: 'stick',
                position: 'left',
                size: 136,
                knobSize: 54,
                springX: true,
                springY: true,
                restX: 0,
                restY: 0,
                label: 'THR / YAW',
              },
              {
                id: 'right',
                type: 'stick',
                position: 'right',
                size: 136,
                knobSize: 54,
                spring: true,
                restX: 0,
                restY: 0,
                label: 'PITCH / ROLL',
              },
            ],
          })
        : null;
      input = createFpvInput({ isMobile, touchPad });
      effects = createFpvEffects({ isMobile: mountCtx.isMobile });
      effects.setEnabled(settings.closePassFx);
      effects.setOsdEnabled(settings.osdEnabled !== false);
      groundDust = createFpvGroundDust(mountCtx.scene, { isMobile: mountCtx.isMobile });
      lensPass = createFpvLensPass({ renderer: mountCtx.renderer, isMobile: mountCtx.isMobile });

      ui = createFpvUi({
        topBarSlot: mountCtx.ui.topBarSlot,
        uiRoot: mountCtx.ui.root,
        isMobile,
        initialMode: physics.state.mode,
        initialInputMode: input.getInputMode(),
        settings,
        onModeChange: setFlightMode,
        onArmToggle: () => handleArmToggle(),
        onInputModeToggle: handleInputModeToggle,
        onSettingsChange: (next) => {
          const prevWind = settings.windEnabled;
          settings = { ...settings, ...next };
          saveSettings(settings);
          physics?.setRatePreset(settings.ratePreset);
          if (settings.windEnabled !== prevWind) {
            physics?.setWindEnabled(settings.windEnabled, { randomize: settings.windEnabled });
            syncWeatherSnowWind();
          }
          effects?.setEnabled(settings.closePassFx);
          effects?.setOsdEnabled(settings.osdEnabled !== false);
          applyFov(settings.fovH);
        },
        onSettingsOpenChange: (isOpen) => {
          if (phase === 'flying') {
            ctx.sim.setPaused(Boolean(isOpen));
          }
          syncTouchPadVisibility({ preserveLeft: Boolean(isOpen) });
        },
        onStartNow: () => beginFlightFromWait({ autoArm: true }),
        onReset: () => resetDrone(),
      });

      // 5. Register dropdown actions inside More Options
      mountCtx.hud?.setExtensionMenuActions?.([
        {
          id: 'fpv-controller-setup',
          label: 'Controller Setup…',
          iconSvg: CONTROLLER_ICON_SVG,
          onClick: () => {
            openControllerWizardModal({ fromChooser: false });
          },
        },
        {
          id: 'fpv-flight-settings',
          label: 'Flight Settings…',
          iconSvg: SETTINGS_ICON_SVG,
          onClick: () => {
            ui?.toggleSettings();
          },
        },
        {
          id: 'fpv-reset-drone',
          label: isMobile ? 'Reset Drone' : 'Reset Drone (R)',
          iconSvg: RESET_ICON_SVG,
          onClick: () => resetDrone(),
        },
      ]);

      // 6. Launch stylized input chooser -> optional controller wizard -> ready-to-start popup
      await runLaunchSequence(mountCtx);
    },

    onReactivate(payload = {}) {
      if (payload?.spawnPoint && physics) {
        computeSpawnFromCamera(payload.spawnPoint);
        resetDrone();
      }
    },

    onCameraUpdate(dt) {
      if (disposed || !physics || !input || !ui || !effects) return;
      if (phase === 'modal') {
        physics.writeCameraPose(ctx.camera, getEffectiveTiltDeg(), 0, 0, 0);
        return;
      }

      // Freeze flight while Flight Settings popover is open (ignore flight keys/sticks)
      if (ui.isSettingsOpen()) {
        physics.writeCameraPose(ctx.camera, getEffectiveTiltDeg(), 0, 0, 0);
        updateOsdState();
        effects.update(0, 0, 0, null, physics.state.aglM, sOsdState);
        ui.updateStatus(dt, physics.state);
        return;
      }

      const inp = input.poll(dt, physics.state.mode, {
        allowKeyboardInWait: phase === 'waiting_start',
      });

      if (inp.modeRequest) {
        setFlightMode(inp.modeRequest);
      } else if (inp.modeCyclePressed) {
        cycleFlightMode();
      }

      if (inp.resetPressed) {
        resetDrone();
        syncWeatherSnowWind();
        physics.writeCameraPose(ctx.camera, getEffectiveTiltDeg(), 0, 0, 0);
        ui.updateStatus(0.1, physics.state);
        return;
      }

      if (phase === 'waiting_start') {
        const armSwitchTurnedOn =
          inp.armSwitchState === true && lastArmSwitch !== true;
        lastArmSwitch = inp.armSwitchState;
        const axisArmBlocksAutoStart = inp.armSwitchState === false;
        const firstInputTriggered =
          !axisArmBlocksAutoStart && (inp.anyFlightInput || inp.flyUpActive);

        if (inp.armTogglePressed || armSwitchTurnedOn || firstInputTriggered) {
          beginFlightFromWait({
            autoArm: true,
            fromInput: Boolean(
              firstInputTriggered && !inp.armTogglePressed && !armSwitchTurnedOn
            ),
            prePolledThr: inp.throttle01,
          });
        }
        syncWeatherSnowWind();
        physics.writeCameraPose(ctx.camera, getEffectiveTiltDeg(), 0, 0, 0);
        updateOsdState();
        effects.update(dt, 0, 0, null, physics.state.aglM, sOsdState);
        ui.updateStatus(dt, physics.state);
        return;
      }

      // Unified ARM / Disarm control during flight
      if (inp.armSwitchState !== null) {
        if (inp.armSwitchState && !physics.state.armed && lastArmSwitch !== true) {
          applyArm(inp.throttle01);
        } else if (!inp.armSwitchState && physics.state.armed) {
          applyDisarm();
        }
        lastArmSwitch = inp.armSwitchState;
      } else if (inp.armTogglePressed) {
        handleArmToggle(inp.throttle01);
      }

      // Cache nearby dynamic lift carriers & sync tree/season state once per rendered frame
      physics.getPosInto(sDronePos);
      collisions?.beginFrame?.(sDronePos, physics.state.aglM);

      // Step 240 Hz 5-inch physics + full world collisions + weather wind forces
      const curWeather = ctx.environment?.getWeather?.() || 'clear';
      const wasCrashed = physics.state.crashed;
      const impact = physics.step(dt, inp, collisions, curWeather);
      if (
        !wasCrashed &&
        physics.state.crashed &&
        input.getInputMode() === 'joystick' &&
        physics.state.mode !== 'hold'
      ) {
        hasSavedLeftStick = false;
        touchPad?.reset('left');
      }
      syncWeatherSnowWind();

      physics.getPosInto(sDronePos);
      if (impact.hit) {
        effects.triggerImpact(impact.severity, impact.speed);
        if (impact.hitKind === 'terrain' && groundDust) {
          const snowMix = ctx.environment?.getSnowMix ? ctx.environment.getSnowMix() : 1.0;
          groundDust.triggerImpactBurst(sDronePos, impact.speed, snowMix);
        }
      }

      // Sync unshaken camera pose first so velocity-directed speed lines use exact camera orientation
      physics.writeCameraPose(ctx.camera, getEffectiveTiltDeg(), 0, 0, 0);
      physics.getCameraSpaceVelInto(ctx.camera, sCamVelM);
      updateOsdState();

      // Update speed lines, shake, FOV kick & minimalist OSD
      const fx = effects.update(
        dt,
        physics.state.speedMps,
        physics.state.propwashIntensity,
        sCamVelM,
        physics.state.aglM,
        sOsdState
      );

      // Update rotor-wash snow/dust plume under the drone near terrain
      if (groundDust) {
        physics.getForwardInto(sDroneFwd);
        const gy = ctx.terrain.sampleY(sDronePos.x, sDronePos.z);
        const snowMix = ctx.environment?.getSnowMix ? ctx.environment.getSnowMix() : 1.0;
        groundDust.update(dt, sDronePos, sDroneFwd, gy, physics.state.groundDustIntensity, snowMix);
      }

      lastImpactBoost = fx.impactBoost || 0;
      applyFov(settings.fovH + fx.fovOffset);
      physics.writeCameraPose(
        ctx.camera,
        getEffectiveTiltDeg(),
        fx.pitch,
        fx.yaw,
        fx.roll
      );

      ui.updateStatus(dt, physics.state);
    },

    getShadowFocus(outFocus, outOpts) {
      if (!physics) return false;
      physics.getPosInto(sDronePos);
      physics.getForwardInto(sDroneFwd);
      outFocus.copy(sDronePos).addScaledVector(sDroneFwd, 4.0);
      outOpts.halfSizeOverride = 22;
      return true;
    },

    onSeasonVisualsChange() {
      collisions?.syncSceneState?.();
    },

    onRender({ defaultRender, camera }) {
      // Skip lens pass during chooser/wizard modal to avoid premature RT allocation
      if (phase === 'modal' || !lensPass) {
        defaultRender(DISABLE_DOF_OPTS);
        return;
      }
      lensPass.render(
        defaultRender,
        Boolean(settings.lensFx),
        camera.aspect,
        lastImpactBoost
      );
    },

    onResize() {
      effects?.resize();
      lensPass?.resize();
      lastAppliedFov = -1;
      applyFov(settings.fovH);
    },

    isModalOpen() {
      return modalOpen || Boolean(ui?.isSettingsOpen?.());
    },

    unmount() {
      disposed = true;
      if (modalAbort) {
        modalAbort.abort();
        modalAbort = null;
      }
      modalOpen = false;

      ui?.dispose();
      ui = null;
      effects?.dispose();
      effects = null;
      groundDust?.dispose();
      groundDust = null;
      lensPass?.dispose();
      lensPass = null;
      input?.dispose();
      input = null;
      touchPad?.destroy();
      touchPad = null;
      collisions?.dispose();
      collisions = null;
      physics = null;

      if (weatherWindOverridden) {
        weatherWindOverridden = false;
      }
      ctx.environment?.setWeatherWind?.(null);

      // Restore auto-upgraded desktop quality unless the user changed it during FPV
      if (
        autoUpgradedQuality &&
        savedGraphicsQuality &&
        ctx.environment?.getGraphicsQuality?.() === 'high'
      ) {
        ctx.environment?.setGraphicsQuality?.(savedGraphicsQuality);
      }
      autoUpgradedQuality = false;

      // Always restore simulation pause state on every exit path
      ctx.sim.setPaused(savedPaused);

      // Restore original diorama camera pose, frustum & OrbitControls target verbatim
      ctx.camera.near = savedNear;
      ctx.camera.far = savedFar;
      ctx.camera.fov = savedFov;
      ctx.camera.position.copy(savedCamPos);
      ctx.camera.quaternion.copy(savedCamQuat);
      ctx.camera.updateProjectionMatrix();

      if (hasSavedControlsTarget && ctx.cameraCtrl?.controls?.target) {
        ctx.cameraCtrl.controls.target.copy(savedControlsTarget);
      }
      ctx.cameraCtrl?.controls?.update?.();
    },
  };
}
