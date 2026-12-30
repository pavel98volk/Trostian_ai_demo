import {
  disposeWebHid,
  getWebHidGamepads,
  restorePairedWebHidControllers,
} from './webhid.js';

const STORAGE_KEY = 'trostian_fpv_input_v1';

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function applyDeadband(v, db) {
  const abs = Math.abs(v);
  if (abs <= db) return 0;
  return (v < 0 ? -1 : 1) * ((abs - db) / Math.max(0.01, 1 - db));
}

function loadStore(defaultNonPadMode = 'keyboard') {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return { inputMode: defaultNonPadMode, profiles: {}, lastGamepadId: '' };
    const parsed = JSON.parse(raw);
    return {
      inputMode: parsed?.inputMode === 'controller' ? 'controller' : defaultNonPadMode,
      profiles: parsed?.profiles && typeof parsed.profiles === 'object' ? parsed.profiles : {},
      lastGamepadId: typeof parsed?.lastGamepadId === 'string' ? parsed.lastGamepadId : '',
    };
  } catch {
    return { inputMode: defaultNonPadMode, profiles: {}, lastGamepadId: '' };
  }
}

function saveStore(store) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(store));
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}

export function normalizeGamepadId(id) {
  return String(id || 'unknown').trim().replace(/\s+/g, ' ');
}

/**
 * Default Standard Gamepad Mode 2 preset.
 */
export function buildStandardGamepadPreset(gamepadId) {
  return {
    gamepadId: normalizeGamepadId(gamepadId),
    isSpringThrottle: true,
    axes: {
      yaw: { index: 0, min: -1, center: 0, max: 1, invert: false, deadband: 0.06 },
      throttle: { index: 1, min: -1, center: 0, max: 1, invert: true, deadband: 0.08 },
      roll: { index: 2, min: -1, center: 0, max: 1, invert: false, deadband: 0.06 },
      pitch: { index: 3, min: -1, center: 0, max: 1, invert: true, deadband: 0.06 },
    },
    arm: {
      kind: 'button',
      index: 9, // Start button
      threshold: 0.5,
      invert: false,
    },
    modeSwitch: {
      kind: 'button',
      index: 4, // LB button
      threshold: 0.5,
      invert: false,
    },
  };
}

/**
 * Applies calibration range, deadband, and inversion to a raw Gamepad axis value.
 * Returns a value in [-1, 1] for centered axes or [0, 1] for non-spring throttle.
 */
export function mapCalibratedAxis(rawVal, cfg, { asUnit01 = false } = {}) {
  if (!cfg || !Number.isFinite(rawVal)) return asUnit01 ? 0 : 0;
  const lo = Math.min(cfg.min ?? -1, cfg.max ?? 1);
  const hi = Math.max(cfg.min ?? -1, cfg.max ?? 1);
  const span = hi - lo;
  if (span < 0.05) return asUnit01 ? 0 : 0;

  if (asUnit01) {
    let t = clamp((rawVal - lo) / span, 0, 1);
    if (cfg.invert) t = 1 - t;
    const db = cfg.deadband ?? 0.02;
    if (t < db) return 0;
    if (t > 1 - db) return 1;
    return (t - db) / Math.max(0.01, 1 - 2 * db);
  }

  const center = Number.isFinite(cfg.center) ? cfg.center : (lo + hi) * 0.5;
  let norm;
  if (rawVal >= center) {
    norm = (rawVal - center) / Math.max(0.05, hi - center);
  } else {
    norm = (rawVal - center) / Math.max(0.05, center - lo);
  }
  norm = clamp(norm, -1, 1);
  if (cfg.invert) norm = -norm;

  const db = cfg.deadband ?? 0.05;
  const abs = Math.abs(norm);
  if (abs <= db) return 0;
  return (norm < 0 ? -1 : 1) * ((abs - db) / Math.max(0.01, 1 - db));
}

export function listConnectedGamepads() {
  const out = [];
  if (typeof navigator !== 'undefined' && typeof navigator.getGamepads === 'function') {
    const pads = navigator.getGamepads() || [];
    for (let i = 0; i < pads.length; i++) {
      const gp = pads[i];
      if (gp && gp.connected !== false) out.push(gp);
    }
  }
  const hidPads = getWebHidGamepads();
  for (let i = 0; i < hidPads.length; i++) {
    out.push(hidPads[i]);
  }
  return out;
}

const FLIGHT_KEY_CODES = new Set([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'KeyQ',
  'KeyE',
  'Space',
  'ShiftLeft',
  'ShiftRight',
  'KeyC',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'KeyI',
  'KeyJ',
  'KeyK',
  'KeyL',
]);

/**
 * Manages Keyboard, Touch Joystick, and Gamepad API input polling, calibration
 * profiles, and human-readable prompt labels for the ready-to-start popup.
 */
export function createFpvInput({ isMobile = false, touchPad = null } = {}) {
  const defaultNonPadMode = isMobile ? 'joystick' : 'keyboard';
  const store = loadStore(defaultNonPadMode);
  let inputMode = store.inputMode;
  let activeGamepadIndex = -1;
  let activeGamepadId = store.lastGamepadId || '';
  let enabled = true;

  // Keyboard state
  const keys = new Set();
  let kbThrottle = 0.28; // Used in Angle/Acro modes (ramped smoothly via W/S)
  let kbYaw = 0;
  let kbPitch = 0;
  let kbRoll = 0;
  // Latch discrete keydown events so fast taps never drop between frames
  let armKeyLatched = false;
  let resetKeyLatched = false;
  let modeReqLatched = null;
  let spaceLatchedInWait = false;
  let anyFlightKeyLatched = false;

  // Gamepad edge tracking
  let prevArmBtn = false;
  let prevModeBtn = false;
  let prevModeAxisBucket = -1;

  // Reusable output state object (zero per-frame allocations)
  const out = {
    throttle01: 0,
    throttleCentered: 0,
    yaw: 0,
    pitch: 0,
    roll: 0,
    armTogglePressed: false,
    armSwitchState: null, // boolean | null (non-null when axis-based ARM switch is bound)
    resetPressed: false,
    modeRequest: null, // 'hold' | 'angle' | 'acro' | null
    modeCyclePressed: false,
    flyUpActive: false,
    anyFlightInput: false,
    gamepadConnected: false,
    activeGamepadName: '',
  };

  function onKeyDown(e) {
    if (!enabled) return;
    const tag = e.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const code = e.code;
    keys.add(code);
    if (!e.repeat) {
      if (code === 'KeyF') armKeyLatched = true;
      else if (code === 'KeyR') resetKeyLatched = true;
      else if (code === 'Digit1') modeReqLatched = 'hold';
      else if (code === 'Digit2') modeReqLatched = 'angle';
      else if (code === 'Digit3') modeReqLatched = 'acro';
      else if (code === 'Space') spaceLatchedInWait = true;
      if (FLIGHT_KEY_CODES.has(code)) anyFlightKeyLatched = true;
    }
    if (
      code === 'Space' ||
      code === 'ArrowUp' ||
      code === 'ArrowDown' ||
      code === 'ArrowLeft' ||
      code === 'ArrowRight'
    ) {
      e.preventDefault();
    }
  }

  function onKeyUp(e) {
    keys.delete(e.code);
  }

  function onBlur() {
    keys.clear();
    kbYaw = 0;
    kbPitch = 0;
    kbRoll = 0;
  }

  function onGamepadConnected(e) {
    const gp = e?.gamepad;
    if (gp && activeGamepadIndex < 0) {
      activeGamepadIndex = gp.index;
      if (!activeGamepadId) activeGamepadId = normalizeGamepadId(gp.id);
    }
  }

  function onGamepadDisconnected(e) {
    const gp = e?.gamepad;
    if (gp && gp.index === activeGamepadIndex) {
      activeGamepadIndex = -1;
    }
  }

  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('keyup', onKeyUp, true);
  window.addEventListener('blur', onBlur);
  window.addEventListener('gamepadconnected', onGamepadConnected);
  window.addEventListener('gamepaddisconnected', onGamepadDisconnected);
  restorePairedWebHidControllers().catch(() => {});

  function setEnabled(next) {
    enabled = Boolean(next);
    if (!enabled) {
      keys.clear();
      kbYaw = 0;
      kbPitch = 0;
      kbRoll = 0;
    }
  }

  function setInputMode(mode) {
    inputMode = mode === 'controller' ? 'controller' : defaultNonPadMode;
    store.inputMode = inputMode;
    saveStore(store);
  }

  function getInputMode() {
    return inputMode;
  }

  function getProfile(gamepadId) {
    const key = normalizeGamepadId(gamepadId);
    return store.profiles[key] || null;
  }

  function hasSavedProfile(gamepadId) {
    return Boolean(getProfile(gamepadId));
  }

  function saveProfile(gamepadId, profile) {
    const key = normalizeGamepadId(gamepadId);
    store.profiles[key] = { ...profile, gamepadId: key };
    store.lastGamepadId = key;
    activeGamepadId = key;
    saveStore(store);
  }

  function setActiveGamepad(gp) {
    if (!gp) {
      activeGamepadIndex = -1;
      return;
    }
    activeGamepadIndex = gp.index;
    activeGamepadId = normalizeGamepadId(gp.id);
    store.lastGamepadId = activeGamepadId;
    saveStore(store);
  }

  function resolveActiveGamepad() {
    const pads = listConnectedGamepads();
    if (pads.length === 0) return null;
    if (activeGamepadIndex >= 0) {
      for (let i = 0; i < pads.length; i++) {
        if (pads[i].index === activeGamepadIndex) return pads[i];
      }
    }
    if (activeGamepadId) {
      for (let i = 0; i < pads.length; i++) {
        if (normalizeGamepadId(pads[i].id) === activeGamepadId) {
          activeGamepadIndex = pads[i].index;
          return pads[i];
        }
      }
    }
    activeGamepadIndex = pads[0].index;
    activeGamepadId = normalizeGamepadId(pads[0].id);
    return pads[0];
  }

  function isSpringThrottleActive() {
    if (inputMode !== 'controller') return false;
    const gp = resolveActiveGamepad();
    const prof = gp ? getProfile(gp.id) : activeGamepadId ? getProfile(activeGamepadId) : null;
    return Boolean(prof?.isSpringThrottle);
  }

  function getStartPromptParts(flightMode) {
    if (inputMode === 'joystick') {
      return {
        armText: 'ARM',
        flyUpText: 'Left Stick',
        summary: 'Move a joystick or tap ARM to fly',
      };
    }
    if (inputMode === 'keyboard') {
      return {
        armText: 'F',
        flyUpText: flightMode === 'hold' ? 'Space' : 'W',
        summary: 'Press any flight key or F to arm & fly',
      };
    }
    const gp = resolveActiveGamepad();
    const prof = gp ? getProfile(gp.id) : activeGamepadId ? getProfile(activeGamepadId) : null;
    if (prof?.arm?.kind === 'axis') {
      return {
        armText: `Axis ${prof.arm.index}`,
        flyUpText: 'Throttle Up',
        summary: `Flip ARM switch (Axis ${prof.arm.index}) to start`,
      };
    }
    const btnLabel = prof?.arm ? `Button ${prof.arm.index}` : 'ARM Button';
    return {
      armText: btnLabel,
      flyUpText: 'Sticks',
      summary: `Press ${btnLabel} or move sticks to start`,
    };
  }

  function poll(dt, flightMode, { allowKeyboardInWait = false } = {}) {
    out.armTogglePressed = false;
    out.armSwitchState = null;
    out.resetPressed = false;
    out.modeRequest = null;
    out.modeCyclePressed = false;
    out.flyUpActive = false;
    out.anyFlightInput = false;

    if (enabled) {
      if (resetKeyLatched) {
        out.resetPressed = true;
        resetKeyLatched = false;
      }
      if (modeReqLatched) {
        out.modeRequest = modeReqLatched;
        modeReqLatched = null;
      }
    } else {
      resetKeyLatched = false;
      modeReqLatched = null;
      armKeyLatched = false;
      spaceLatchedInWait = false;
      anyFlightKeyLatched = false;
    }

    if (inputMode === 'controller') {
      const gp = resolveActiveGamepad();
      out.gamepadConnected = Boolean(gp);
      out.activeGamepadName = gp ? gp.id : '';
      const prof = gp ? getProfile(gp.id) : null;

      if (gp && prof && prof.axes) {
        const ax = gp.axes || [];
        const rawT = ax[prof.axes.throttle?.index ?? 1] ?? 0;
        const rawY = ax[prof.axes.yaw?.index ?? 0] ?? 0;
        const rawP = ax[prof.axes.pitch?.index ?? 3] ?? 0;
        const rawR = ax[prof.axes.roll?.index ?? 2] ?? 0;

        out.yaw = mapCalibratedAxis(rawY, prof.axes.yaw, { asUnit01: false });
        out.pitch = mapCalibratedAxis(rawP, prof.axes.pitch, { asUnit01: false });
        out.roll = mapCalibratedAxis(rawR, prof.axes.roll, { asUnit01: false });

        if (prof.isSpringThrottle) {
          const tc = mapCalibratedAxis(rawT, prof.axes.throttle, { asUnit01: false });
          out.throttleCentered = tc;
          // Map spring-centered stick [-1..1] to [0..1] for Angle/Acro (center = hover ~0.35)
          out.throttle01 = clamp((tc + 1) * 0.5, 0, 1);
          out.flyUpActive = tc > 0.35;
        } else {
          const t01 = mapCalibratedAxis(rawT, prof.axes.throttle, { asUnit01: true });
          out.throttle01 = t01;
          // Hold mode maps non-spring throttle around midpoint with gentle detent
          const tcRaw = t01 * 2 - 1;
          out.throttleCentered = Math.abs(tcRaw) < 0.10 ? 0 : (tcRaw < 0 ? -1 : 1) * ((Math.abs(tcRaw) - 0.10) / 0.90);
          out.flyUpActive = t01 > 0.35;
        }

        // ARM switch or button
        if (prof.arm) {
          if (prof.arm.kind === 'axis') {
            const rv = ax[prof.arm.index] ?? -1;
            const thr = Number.isFinite(prof.arm.threshold) ? prof.arm.threshold : 0.25;
            let active = rv >= thr;
            if (prof.arm.invert) active = !active;
            out.armSwitchState = active;
          } else {
            const pressed = Boolean(gp.buttons?.[prof.arm.index]?.pressed);
            if (pressed && !prevArmBtn) out.armTogglePressed = true;
            prevArmBtn = pressed;
          }
        }

        // Optional flight mode switch
        if (prof.modeSwitch) {
          if (prof.modeSwitch.kind === 'button') {
            const pressed = Boolean(gp.buttons?.[prof.modeSwitch.index]?.pressed);
            if (pressed && !prevModeBtn) out.modeCyclePressed = true;
            prevModeBtn = pressed;
          } else if (prof.modeSwitch.kind === 'axis') {
            const rv = ax[prof.modeSwitch.index] ?? 0;
            const bucket = rv < -0.33 ? 0 : rv > 0.33 ? 2 : 1;
            if (prevModeAxisBucket !== -1 && bucket !== prevModeAxisBucket) {
              out.modeRequest = bucket === 0 ? 'hold' : bucket === 1 ? 'angle' : 'acro';
            }
            prevModeAxisBucket = bucket;
          }
        }

        // Allow F key as emergency ARM fallback
        if (enabled && armKeyLatched) {
          out.armTogglePressed = true;
          armKeyLatched = false;
        }
        out.anyFlightInput =
          out.flyUpActive ||
          Math.abs(out.yaw) > 0.22 ||
          Math.abs(out.pitch) > 0.22 ||
          Math.abs(out.roll) > 0.22;
        anyFlightKeyLatched = false;
        return out;
      }

      // No calibrated controller connected
      out.throttle01 = 0;
      out.throttleCentered = 0;
      out.yaw = 0;
      out.pitch = 0;
      out.roll = 0;
      if (enabled && armKeyLatched) {
        out.armTogglePressed = true;
        armKeyLatched = false;
      }
      return out;
    }

    // ── Touch Joystick Mode (Mobile) ────────────────────────────────────────
    if (inputMode === 'joystick') {
      out.gamepadConnected = false;
      out.activeGamepadName = '';
      if (enabled && armKeyLatched) {
        out.armTogglePressed = true;
        armKeyLatched = false;
      }
      if (!enabled || !touchPad) {
        out.throttle01 = 0;
        out.throttleCentered = 0;
        out.yaw = 0;
        out.pitch = 0;
        out.roll = 0;
        return out;
      }
      const left = touchPad.values.left;
      const right = touchPad.values.right;
      const JOY_ROTATION_SCALE = 0.78;
      out.yaw = applyDeadband(left ? left.x : 0, 0.05) * JOY_ROTATION_SCALE;
      out.pitch = applyDeadband(right ? right.y : 0, 0.05) * JOY_ROTATION_SCALE;
      out.roll = applyDeadband(right ? right.x : 0, 0.05) * JOY_ROTATION_SCALE;
      if (flightMode === 'hold') {
        const tc = applyDeadband(left ? left.y : 0, 0.06);
        out.throttleCentered = tc;
        out.throttle01 = clamp((tc + 1) * 0.5, 0, 1);
        out.flyUpActive = Boolean(left?.active) && tc > 0.30;
      } else {
        const rawT = clamp(((left ? left.y : -1) + 1) * 0.5, 0, 1);
        const t01 = rawT <= 0.05 ? 0 : rawT >= 0.98 ? 1 : (rawT - 0.05) / 0.93;
        out.throttle01 = t01;
        out.throttleCentered = t01 * 2 - 1;
        out.flyUpActive = Boolean(left?.active) && t01 > 0.30;
      }
      spaceLatchedInWait = false;
      anyFlightKeyLatched = false;
      const leftMoved =
        Boolean(left?.active) &&
        (Math.abs(out.yaw) > 0.06 ||
          (flightMode === 'hold'
            ? Math.abs(out.throttleCentered) > 0.12
            : out.throttle01 > 0.12));
      const rightMoved =
        Boolean(right?.active) &&
        (Math.abs(out.pitch) > 0.06 || Math.abs(out.roll) > 0.06);
      out.anyFlightInput = out.flyUpActive || leftMoved || rightMoved;
      return out;
    }

    // ── Keyboard Mode ───────────────────────────────────────────────────────
    out.gamepadConnected = false;
    out.activeGamepadName = '';
    if (enabled && armKeyLatched) {
      out.armTogglePressed = true;
      armKeyLatched = false;
    }

    if (!enabled) {
      out.throttle01 = 0;
      out.throttleCentered = 0;
      out.yaw = 0;
      out.pitch = 0;
      out.roll = 0;
      return out;
    }

    if (flightMode === 'hold') {
      const fwd = (keys.has('KeyW') ? 1 : 0) - (keys.has('KeyS') ? 1 : 0);
      const right = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
      const yawR =
        (keys.has('KeyE') || keys.has('ArrowRight') ? 1 : 0) -
        (keys.has('KeyQ') || keys.has('ArrowLeft') ? 1 : 0);
      const up =
        (keys.has('Space') || keys.has('ArrowUp') ? 1 : 0) -
        (keys.has('ShiftLeft') || keys.has('ShiftRight') || keys.has('KeyC') || keys.has('ArrowDown') ? 1 : 0);

      out.pitch = fwd;
      out.roll = right;
      out.yaw = yawR;
      out.throttleCentered = up;
      out.throttle01 = clamp(0.5 + up * 0.5, 0, 1);
      out.flyUpActive = up > 0 || (allowKeyboardInWait && (keys.has('Space') || spaceLatchedInWait));
      out.anyFlightInput = out.flyUpActive || anyFlightKeyLatched;
      spaceLatchedInWait = false;
      anyFlightKeyLatched = false;
      kbYaw = 0;
      kbPitch = 0;
      kbRoll = 0;
    } else {
      // Angle & Acro keyboard bindings:
      // W/S gentle throttle ramp, A/D yaw, Arrow/IJKL pitch & roll
      // In Acro, Shift boosts roll/pitch authority (0.45 -> 0.80) for flips/rolls
      const shiftHeld = keys.has('ShiftLeft') || keys.has('ShiftRight');
      const thrUp = keys.has('KeyW') || keys.has('Space');
      const thrDn = flightMode === 'acro' ? keys.has('KeyS') : keys.has('KeyS') || shiftHeld;
      if (thrUp) kbThrottle = clamp(kbThrottle + dt * 0.65, 0, 1);
      else if (thrDn) kbThrottle = clamp(kbThrottle - dt * 0.85, 0, 1);

      const yawCmd = (keys.has('KeyD') ? 1 : 0) - (keys.has('KeyA') ? 1 : 0);
      const pitchCmd =
        (keys.has('ArrowUp') || keys.has('KeyI') ? 1 : 0) -
        (keys.has('ArrowDown') || keys.has('KeyK') ? 1 : 0);
      const rollCmd =
        (keys.has('ArrowRight') || keys.has('KeyL') ? 1 : 0) -
        (keys.has('ArrowLeft') || keys.has('KeyJ') ? 1 : 0);

      const rpScale = flightMode === 'acro' ? (shiftHeld ? 0.80 : 0.45) : 0.30;
      const yawScale = flightMode === 'acro' && shiftHeld ? 0.50 : 0.28;
      const targetP = pitchCmd * rpScale;
      const targetR = rollCmd * rpScale;
      const targetY = yawCmd * yawScale;

      const dampStep = (cur, tgt) => {
        const rate = tgt !== 0 ? 10.0 : 14.0;
        const next = cur + (tgt - cur) * (1 - Math.exp(-Math.max(0, dt) * rate));
        return Math.abs(next) < 0.002 ? 0 : next;
      };
      kbPitch = dampStep(kbPitch, targetP);
      kbRoll = dampStep(kbRoll, targetR);
      kbYaw = dampStep(kbYaw, targetY);

      out.throttle01 = kbThrottle;
      out.throttleCentered = kbThrottle * 2 - 1;
      out.yaw = kbYaw;
      out.pitch = kbPitch;
      out.roll = kbRoll;
      out.flyUpActive = thrUp;
      out.anyFlightInput = out.flyUpActive || anyFlightKeyLatched;
      spaceLatchedInWait = false;
      anyFlightKeyLatched = false;
    }

    return out;
  }

  function resetKeyboardThrottle(val = 0.28) {
    kbThrottle = clamp(val, 0, 1);
    kbYaw = 0;
    kbPitch = 0;
    kbRoll = 0;
  }

  function resetForWait(throttleVal = 0.28) {
    keys.clear();
    kbThrottle = clamp(throttleVal, 0, 1);
    kbYaw = 0;
    kbPitch = 0;
    kbRoll = 0;
    armKeyLatched = false;
    resetKeyLatched = false;
    spaceLatchedInWait = false;
    anyFlightKeyLatched = false;
  }

  function dispose() {
    window.removeEventListener('keydown', onKeyDown, true);
    window.removeEventListener('keyup', onKeyUp, true);
    window.removeEventListener('blur', onBlur);
    window.removeEventListener('gamepadconnected', onGamepadConnected);
    window.removeEventListener('gamepaddisconnected', onGamepadDisconnected);
    disposeWebHid();
    keys.clear();
  }

  return {
    poll,
    setEnabled,
    setInputMode,
    getInputMode,
    getProfile,
    hasSavedProfile,
    saveProfile,
    setActiveGamepad,
    resolveActiveGamepad,
    isSpringThrottleActive,
    getStartPromptParts,
    resetKeyboardThrottle,
    resetForWait,
    dispose,
  };
}
