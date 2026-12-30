/**
 * Reusable, behavior-agnostic mobile touch joystick and slider overlay.
 *
 * Pure DOM + pointer-capture input normalization with zero hardcoded camera or
 * movement logic. Callers configure layout, sizes, spring behavior, and optional
 * edge-collapse toggle, then read `pad.values[id]` (mutated in place for zero
 * per-frame allocations) or subscribe via `onStart` / `onChange` / `onEnd`.
 */

/**
 * @typedef {{ x: number, y: number, active: boolean }} TouchStickState
 * @typedef {{ value: number, active: boolean }} TouchSliderState
 * @typedef {TouchStickState | TouchSliderState} TouchControlState
 */

/**
 * @typedef {Object} TouchControlConfig
 * @property {string} id Key under `controller.values`.
 * @property {'stick'|'vertical'|'horizontal'} [type='stick']
 * @property {'left'|'center'|'right'} [position='left']
 * @property {number} [size=112] Diameter in px for `'stick'`.
 * @property {number} [width] Track width in px (defaults: stick `size`, vertical `34`, horizontal `124`).
 * @property {number} [height] Track height in px (defaults: stick `size`, vertical `124`, horizontal `34`).
 * @property {number} [knobSize] Knob diameter in px.
 * @property {number} [inset] Edge offset in px for `'left'` / `'right'` controls (overrides `edgeInset`).
 * @property {number|string} [bottom] Vertical offset override (number = px + safe-area inset).
 * @property {number|string} [landscapeBottom] Landscape vertical offset override (max-height: 460px).
 * @property {boolean} [arrows=true] Show directional chevron indicators on 1D sliders.
 * @property {boolean} [spring=true] Snap back to rest value on release.
 * @property {boolean} [springX] Per-axis spring override for `'stick'` X axis.
 * @property {boolean} [springY] Per-axis spring override for `'stick'` Y axis.
 * @property {number} [restX=0] Rest X in `[-1, 1]` for `'stick'`.
 * @property {number} [restY=0] Rest Y in `[-1, 1]` for `'stick'`.
 * @property {number} [restValue=0] Rest value in `[-1, 1]` for 1D sliders.
 * @property {boolean} [invertY=false] If `false` (default), `'stick'` +Y is up; if `true`, +Y is down.
 * @property {string} [label] Optional subtle caption displayed beneath the control.
 * @property {(state: TouchControlState, id: string) => void} [onStart]
 * @property {(state: TouchControlState, id: string) => void} [onChange]
 * @property {(state: TouchControlState, id: string) => void} [onEnd]
 */

/**
 * @typedef {Object} TouchCollapsibleConfig
 * @property {'left'|'right'} [side='left']
 * @property {number|string} [bottom]
 * @property {number|string} [landscapeBottom]
 * @property {boolean} [collapsed=false]
 * @property {string} [labelCollapse='Minimize joysticks']
 * @property {string} [labelExpand='Show joysticks']
 * @property {(minimized: boolean) => void} [onToggle]
 */

/**
 * @typedef {Object} TouchJoysticksOptions
 * @property {HTMLElement} [container=document.body]
 * @property {string} [id]
 * @property {string} [className]
 * @property {boolean} [visible=true]
 * @property {number|string} [bottom=120]
 * @property {number|string|null} [landscapeBottom=null]
 * @property {number} [edgeInset=16]
 * @property {number} [zIndex=35]
 * @property {boolean|TouchCollapsibleConfig} [collapsible=false]
 * @property {TouchControlConfig[]} [controls=[]]
 */

/**
 * @typedef {Object} TouchJoysticksController
 * @property {HTMLElement} element
 * @property {Record<string, TouchControlState>} values
 * @property {() => boolean} isVisible
 * @property {(visible: boolean) => void} setVisible
 * @property {() => boolean} isMinimized
 * @property {(minimized: boolean) => void} setMinimized
 * @property {(inert: boolean) => void} setInert
 * @property {(controlId?: string) => void} reset
 * @property {(controlId: string, val: number | { x?: number, y?: number }) => void} setValue
 * @property {(controlId: string, opts?: { spring?: boolean, springX?: boolean, springY?: boolean, restX?: number, restY?: number, restValue?: number, snapIfIdle?: boolean }) => void} setControlOptions
 * @property {() => void} destroy
 */

const CHEVRON_LEFT_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>';
const CHEVRON_RIGHT_SVG =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>';

function clamp(v, min, max) {
  return v < min ? min : v > max ? max : v;
}

function formatBottom(value) {
  return typeof value === 'number'
    ? `calc(${value}px + env(safe-area-inset-bottom, 0px))`
    : String(value);
}

function resolveDimensions(cfg) {
  const type = cfg.type === 'vertical' || cfg.type === 'horizontal' ? cfg.type : 'stick';
  if (type === 'stick') {
    const size = Number.isFinite(cfg.size) ? cfg.size : 112;
    const width = Number.isFinite(cfg.width) ? cfg.width : size;
    const height = Number.isFinite(cfg.height) ? cfg.height : size;
    const knobSize = Number.isFinite(cfg.knobSize) ? cfg.knobSize : Math.round(Math.min(width, height) * 0.41);
    return { type, width, height, knobSize };
  }
  if (type === 'vertical') {
    const width = Number.isFinite(cfg.width) ? cfg.width : 34;
    const height = Number.isFinite(cfg.height) ? cfg.height : 124;
    const knobSize = Number.isFinite(cfg.knobSize) ? cfg.knobSize : Math.max(16, Math.round(width - 8));
    return { type, width, height, knobSize };
  }
  const width = Number.isFinite(cfg.width) ? cfg.width : 124;
  const height = Number.isFinite(cfg.height) ? cfg.height : 34;
  const knobSize = Number.isFinite(cfg.knobSize) ? cfg.knobSize : Math.max(16, Math.round(height - 8));
  return { type, width, height, knobSize };
}

function computeAutoToggleBottom(entries, side, baseBottom, defaultBottom) {
  const effectiveBase = typeof baseBottom === 'number' ? baseBottom : defaultBottom;
  if (typeof effectiveBase !== 'number') return null;

  let maxTop = -Infinity;
  let foundOnSide = false;
  for (let i = 0; i < entries.length; i++) {
    const e = entries[i];
    if (e.position !== side) continue;
    const b = typeof e.bottomNum === 'number' ? e.bottomNum : effectiveBase;
    const top = b + e.height;
    if (top > maxTop) maxTop = top;
    foundOnSide = true;
  }
  if (!foundOnSide) {
    for (let i = 0; i < entries.length; i++) {
      const e = entries[i];
      const b = typeof e.bottomNum === 'number' ? e.bottomNum : effectiveBase;
      const top = b + e.height;
      if (top > maxTop) maxTop = top;
    }
  }
  if (!Number.isFinite(maxTop)) return effectiveBase + 112 + 14;
  return maxTop + 14;
}

/**
 * Create and mount a configurable touch joystick/slider overlay.
 * @param {TouchJoysticksOptions} [options]
 * @returns {TouchJoysticksController}
 */
export function createTouchJoysticks(options = {}) {
  const {
    container = document.body,
    id = '',
    className = '',
    visible: initialVisible = true,
    bottom = 120,
    landscapeBottom = null,
    edgeInset = 16,
    zIndex = 35,
    collapsible = false,
    controls = [],
  } = options;

  const collapseCfg =
    collapsible === true
      ? { side: 'left' }
      : collapsible && typeof collapsible === 'object'
        ? collapsible
        : null;
  const collapseSide = collapseCfg?.side === 'right' ? 'right' : 'left';
  const labelCollapse = collapseCfg?.labelCollapse || 'Minimize joysticks';
  const labelExpand = collapseCfg?.labelExpand || 'Show joysticks';

  const rootEl = document.createElement('div');
  if (id) rootEl.id = id;
  rootEl.className = className ? `touch-joy-root ${className}` : 'touch-joy-root';
  rootEl.style.zIndex = String(zIndex);
  rootEl.style.setProperty('--tj-bottom', formatBottom(bottom));
  if (landscapeBottom !== null && landscapeBottom !== undefined) {
    rootEl.classList.add('has-landscape-bottom');
    rootEl.style.setProperty('--tj-bottom-landscape', formatBottom(landscapeBottom));
  }
  if (collapseCfg) {
    rootEl.classList.add(collapseSide === 'right' ? 'is-collapse-right' : 'is-collapse-left');
  }

  let visible = Boolean(initialVisible);
  let minimized = Boolean(collapseCfg?.collapsed);
  let destroyed = false;

  if (!visible) rootEl.classList.add('is-hidden');
  if (minimized) rootEl.classList.add('is-minimized');

  /** @type {Record<string, TouchControlState>} */
  const values = {};
  const records = new Map();
  const entryMeta = [];

  function applyKnobTransform(rec) {
    const { type, width, height, knobSize, knobEl, state, invertY } = rec;
    const halfKnob = knobSize / 2;
    if (type === 'stick') {
      const maxX = Math.max(1, width / 2 - halfKnob);
      const maxY = Math.max(1, height / 2 - halfKnob);
      const dx = state.x * maxX;
      const dy = (invertY ? state.y : -state.y) * maxY;
      knobEl.style.transform = dx === 0 && dy === 0 ? '' : `translate(${dx}px, ${dy}px)`;
      return;
    }
    if (type === 'vertical') {
      const maxR = Math.max(1, height / 2 - halfKnob - 4);
      const dy = -state.value * maxR;
      knobEl.style.transform = dy === 0 ? '' : `translate(0, ${dy}px)`;
      return;
    }
    const maxR = Math.max(1, width / 2 - halfKnob - 4);
    const dx = state.value * maxR;
    knobEl.style.transform = dx === 0 ? '' : `translate(${dx}px, 0)`;
  }

  function resetRecord(rec, emitChange = true) {
    if (rec.pointerId !== null) {
      const pid = rec.pointerId;
      rec.pointerId = null;
      try {
        rec.el.releasePointerCapture(pid);
      } catch (_) {}
    }
    const wasActive = rec.state.active;
    rec.state.active = false;
    rec.el.classList.remove('is-dragging');

    let changed = false;
    if (rec.type === 'stick') {
      const nextX = rec.springX ? rec.restX : rec.state.x;
      const nextY = rec.springY ? rec.restY : rec.state.y;
      if (nextX !== rec.state.x || nextY !== rec.state.y) {
        rec.state.x = nextX;
        rec.state.y = nextY;
        changed = true;
      }
    } else if (rec.spring) {
      if (rec.state.value !== rec.restValue) {
        rec.state.value = rec.restValue;
        changed = true;
      }
    }
    applyKnobTransform(rec);
    if (emitChange && (changed || wasActive)) {
      rec.onChange?.(rec.state, rec.id);
    }
    if (wasActive) {
      rec.onEnd?.(rec.state, rec.id);
    }
  }

  function snapRecordToRest(rec, emitChange = true) {
    if (rec.pointerId !== null) {
      const pid = rec.pointerId;
      rec.pointerId = null;
      try {
        rec.el.releasePointerCapture(pid);
      } catch (_) {}
    }
    const wasActive = rec.state.active;
    rec.state.active = false;
    rec.el.classList.remove('is-dragging');

    let changed = false;
    if (rec.type === 'stick') {
      if (rec.state.x !== rec.restX || rec.state.y !== rec.restY) {
        rec.state.x = rec.restX;
        rec.state.y = rec.restY;
        changed = true;
      }
    } else if (rec.state.value !== rec.restValue) {
      rec.state.value = rec.restValue;
      changed = true;
    }
    applyKnobTransform(rec);
    if (emitChange && (changed || wasActive)) {
      rec.onChange?.(rec.state, rec.id);
    }
    if (wasActive) {
      rec.onEnd?.(rec.state, rec.id);
    }
  }

  for (let i = 0; i < controls.length; i++) {
    const cfg = controls[i];
    if (!cfg || !cfg.id) continue;

    const { type, width, height, knobSize } = resolveDimensions(cfg);
    const position =
      cfg.position === 'center' || cfg.position === 'right' ? cfg.position : 'left';
    const inset = Number.isFinite(cfg.inset) ? cfg.inset : edgeInset;
    const springDefault = cfg.spring !== false;
    const springX = cfg.springX !== undefined ? Boolean(cfg.springX) : springDefault;
    const springY = cfg.springY !== undefined ? Boolean(cfg.springY) : springDefault;
    const restX = clamp(Number.isFinite(cfg.restX) ? cfg.restX : 0, -1, 1);
    const restY = clamp(Number.isFinite(cfg.restY) ? cfg.restY : 0, -1, 1);
    const restValue = clamp(Number.isFinite(cfg.restValue) ? cfg.restValue : 0, -1, 1);
    const invertY = Boolean(cfg.invertY);
    const arrows = cfg.arrows !== false;

    const el = document.createElement('div');
    el.className = `touch-joy-control touch-joy-${type} is-pos-${position}`;
    el.dataset.controlId = cfg.id;
    el.setAttribute('aria-hidden', 'true');
    el.style.width = `${width}px`;
    el.style.height = `${height}px`;
    if (type !== 'stick' && arrows) el.classList.add('has-arrows');

    if (position === 'center') {
      el.style.marginLeft = `${-width / 2}px`;
    } else if (position === 'left') {
      el.style.setProperty('--tj-inset', `${inset}px`);
    } else {
      el.style.setProperty('--tj-inset', `${inset}px`);
    }

    if (cfg.bottom !== undefined && cfg.bottom !== null) {
      el.style.setProperty('--tj-bottom', formatBottom(cfg.bottom));
    }
    if (cfg.landscapeBottom !== undefined && cfg.landscapeBottom !== null) {
      el.classList.add('has-landscape-bottom');
      el.style.setProperty('--tj-bottom-landscape', formatBottom(cfg.landscapeBottom));
    }

    const knobEl = document.createElement('div');
    knobEl.className = 'touch-joy-knob';
    knobEl.style.width = `${knobSize}px`;
    knobEl.style.height = `${knobSize}px`;
    knobEl.style.margin = `${-knobSize / 2}px 0 0 ${-knobSize / 2}px`;
    el.appendChild(knobEl);

    if (cfg.label) {
      const labelEl = document.createElement('span');
      labelEl.className = 'touch-joy-label';
      labelEl.textContent = cfg.label;
      el.appendChild(labelEl);
    }

    /** @type {TouchControlState} */
    const state =
      type === 'stick'
        ? { x: restX, y: restY, active: false }
        : { value: restValue, active: false };
    values[cfg.id] = state;

    const rec = {
      id: cfg.id,
      type,
      width,
      height,
      knobSize,
      el,
      knobEl,
      state,
      spring: springDefault,
      springX,
      springY,
      restX,
      restY,
      restValue,
      invertY,
      onStart: typeof cfg.onStart === 'function' ? cfg.onStart : null,
      onChange: typeof cfg.onChange === 'function' ? cfg.onChange : null,
      onEnd: typeof cfg.onEnd === 'function' ? cfg.onEnd : null,
      pointerId: null,
      listeners: [],
    };

    const handlePointer = (e) => {
      const r = el.getBoundingClientRect();
      const rawDx = e.clientX - (r.left + r.width / 2);
      const rawDy = e.clientY - (r.top + r.height / 2);
      const halfKnob = (knobEl.offsetWidth || knobSize) / 2;

      if (type === 'stick') {
        const maxR = Math.max(1, Math.min(r.width, r.height) / 2 - halfKnob);
        let dx = rawDx;
        let dy = rawDy;
        const len = Math.hypot(dx, dy);
        if (len > maxR) {
          const scale = maxR / len;
          dx *= scale;
          dy *= scale;
        }
        knobEl.style.transform = `translate(${dx}px, ${dy}px)`;
        state.x = dx / maxR;
        state.y = (invertY ? dy : -dy) / maxR;
      } else if (type === 'vertical') {
        const halfKnobY = (knobEl.offsetHeight || knobSize) / 2;
        const maxR = Math.max(1, r.height / 2 - halfKnobY - 4);
        const dy = clamp(rawDy, -maxR, maxR);
        knobEl.style.transform = `translate(0, ${dy}px)`;
        state.value = -dy / maxR;
      } else {
        const maxR = Math.max(1, r.width / 2 - halfKnob - 4);
        const dx = clamp(rawDx, -maxR, maxR);
        knobEl.style.transform = `translate(${dx}px, 0)`;
        state.value = dx / maxR;
      }
      rec.onChange?.(state, rec.id);
    };

    const onPointerDown = (e) => {
      if (destroyed || minimized || !visible || rec.pointerId !== null) return;
      rec.pointerId = e.pointerId;
      try {
        el.setPointerCapture(e.pointerId);
      } catch (_) {}
      el.classList.add('is-dragging');
      state.active = true;
      e.stopPropagation();
      rec.onStart?.(state, rec.id);
      handlePointer(e);
    };
    const onPointerMove = (e) => {
      if (e.pointerId === rec.pointerId) handlePointer(e);
    };
    const onPointerUp = (e) => {
      if (e.pointerId === rec.pointerId) resetRecord(rec, true);
    };

    el.addEventListener('pointerdown', onPointerDown);
    el.addEventListener('pointermove', onPointerMove);
    el.addEventListener('pointerup', onPointerUp);
    el.addEventListener('pointercancel', onPointerUp);
    el.addEventListener('lostpointercapture', onPointerUp);
    rec.listeners.push(
      ['pointerdown', onPointerDown],
      ['pointermove', onPointerMove],
      ['pointerup', onPointerUp],
      ['pointercancel', onPointerUp],
      ['lostpointercapture', onPointerUp]
    );

    applyKnobTransform(rec);
    records.set(cfg.id, rec);
    entryMeta.push({
      position,
      height,
      bottomNum: typeof cfg.bottom === 'number' ? cfg.bottom : null,
      landscapeBottomNum: typeof cfg.landscapeBottom === 'number' ? cfg.landscapeBottom : null,
    });
    rootEl.appendChild(el);
  }

  /** @type {HTMLButtonElement|null} */
  let toggleBtn = null;
  let toggleListeners = [];

  function syncToggleAttrs() {
    if (!toggleBtn) return;
    const label = minimized ? labelExpand : labelCollapse;
    toggleBtn.setAttribute('aria-expanded', minimized ? 'false' : 'true');
    toggleBtn.setAttribute('aria-label', label);
    toggleBtn.setAttribute('title', label);
  }

  if (collapseCfg) {
    toggleBtn = document.createElement('button');
    toggleBtn.type = 'button';
    toggleBtn.className = `touch-joy-toggle is-side-${collapseSide}`;
    toggleBtn.innerHTML = collapseSide === 'right' ? CHEVRON_RIGHT_SVG : CHEVRON_LEFT_SVG;

    const toggleBottom =
      collapseCfg.bottom !== undefined && collapseCfg.bottom !== null
        ? collapseCfg.bottom
        : computeAutoToggleBottom(entryMeta, collapseSide, bottom, bottom);
    if (toggleBottom !== null && toggleBottom !== undefined) {
      toggleBtn.style.setProperty('--tj-bottom', formatBottom(toggleBottom));
    }

    const toggleLandscapeBottom =
      collapseCfg.landscapeBottom !== undefined && collapseCfg.landscapeBottom !== null
        ? collapseCfg.landscapeBottom
        : landscapeBottom !== null && landscapeBottom !== undefined
          ? computeAutoToggleBottom(
              entryMeta.map((m) => ({ ...m, bottomNum: m.landscapeBottomNum })),
              collapseSide,
              landscapeBottom,
              landscapeBottom
            )
          : null;
    if (toggleLandscapeBottom !== null && toggleLandscapeBottom !== undefined) {
      toggleBtn.classList.add('has-landscape-bottom');
      toggleBtn.style.setProperty('--tj-bottom-landscape', formatBottom(toggleLandscapeBottom));
    }

    syncToggleAttrs();

    const onTogglePointerDown = (e) => {
      e.stopPropagation();
    };
    const onToggleClick = (e) => {
      e.stopPropagation();
      setMinimized(!minimized);
    };
    toggleBtn.addEventListener('pointerdown', onTogglePointerDown);
    toggleBtn.addEventListener('click', onToggleClick);
    toggleListeners = [
      ['pointerdown', onTogglePointerDown],
      ['click', onToggleClick],
    ];
    rootEl.appendChild(toggleBtn);
  }

  if (container) container.appendChild(rootEl);

  function resetAll(emitChange = true) {
    for (const rec of records.values()) {
      snapRecordToRest(rec, emitChange);
    }
  }

  function setVisible(nextVisible) {
    const flag = Boolean(nextVisible);
    if (flag === visible) return;
    visible = flag;
    rootEl.classList.toggle('is-hidden', !visible);
    if (!visible) resetAll(true);
  }

  function setMinimized(nextMinimized) {
    const flag = Boolean(nextMinimized);
    if (flag === minimized) return;
    minimized = flag;
    rootEl.classList.toggle('is-minimized', minimized);
    syncToggleAttrs();
    if (minimized) resetAll(true);
    collapseCfg?.onToggle?.(minimized);
  }

  function setInert(inert) {
    const flag = Boolean(inert);
    if ('inert' in rootEl) rootEl.inert = flag;
    if (flag) resetAll(true);
  }

  function reset(controlId) {
    if (controlId !== undefined) {
      const rec = records.get(controlId);
      if (rec) snapRecordToRest(rec, true);
      return;
    }
    resetAll(true);
  }

  function setValue(controlId, val) {
    const rec = records.get(controlId);
    if (!rec) return;
    if (rec.type === 'stick') {
      if (val && typeof val === 'object') {
        let x = Number.isFinite(val.x) ? val.x : rec.state.x;
        let y = Number.isFinite(val.y) ? val.y : rec.state.y;
        const len = Math.hypot(x, y);
        if (len > 1) {
          x /= len;
          y /= len;
        }
        rec.state.x = x;
        rec.state.y = y;
      }
    } else if (Number.isFinite(val)) {
      rec.state.value = clamp(val, -1, 1);
    }
    applyKnobTransform(rec);
  }

  function setControlOptions(controlId, opts = {}) {
    const rec = records.get(controlId);
    if (!rec || !opts || typeof opts !== 'object') return;
    if (opts.spring !== undefined) {
      const s = Boolean(opts.spring);
      rec.spring = s;
      rec.springX = s;
      rec.springY = s;
    }
    if (opts.springX !== undefined) rec.springX = Boolean(opts.springX);
    if (opts.springY !== undefined) rec.springY = Boolean(opts.springY);
    if (Number.isFinite(opts.restX)) rec.restX = clamp(opts.restX, -1, 1);
    if (Number.isFinite(opts.restY)) rec.restY = clamp(opts.restY, -1, 1);
    if (Number.isFinite(opts.restValue)) rec.restValue = clamp(opts.restValue, -1, 1);
    if (opts.snapIfIdle && !rec.state.active) {
      if (rec.type === 'stick') {
        rec.state.x = rec.restX;
        rec.state.y = rec.restY;
      } else {
        rec.state.value = rec.restValue;
      }
      applyKnobTransform(rec);
    }
  }

  function destroy() {
    if (destroyed) return;
    destroyed = true;
    resetAll(false);
    for (const rec of records.values()) {
      for (const [evt, fn] of rec.listeners) {
        rec.el.removeEventListener(evt, fn);
      }
      rec.listeners.length = 0;
    }
    records.clear();
    if (toggleBtn) {
      for (const [evt, fn] of toggleListeners) {
        toggleBtn.removeEventListener(evt, fn);
      }
      toggleListeners.length = 0;
    }
    rootEl.remove();
  }

  return {
    element: rootEl,
    values,
    isVisible: () => visible,
    setVisible,
    isMinimized: () => minimized,
    setMinimized,
    setInert,
    reset,
    setValue,
    setControlOptions,
    destroy,
  };
}
