import * as THREE from 'three';

export const LOCATION_LABELS = {
  top: 'Summit',
  seat: 'Chairlift',
  center: 'Center',
  north: 'North',
  'west-high': 'High West',
  'west-mid': 'Mid West',
  'west-low': 'Low West',
};

const TWILIGHT_SUN_FILL = [212, 120, 48];
const TWILIGHT_SUN_STROKE = [74, 34, 14, 0.62];
const NIGHT_GLOW = [148, 196, 255, 0.64, 0.22];
const NIGHT_PILL_BORDER = [196, 220, 255, 0.76];

const TIME_SLIDER_STOPS = [
  {
    h: 6.0,
    sunOp: 0.0,
    moonOp: 1.0,
    rayScale: 0.55,
    sunFill: TWILIGHT_SUN_FILL,
    sunStroke: TWILIGHT_SUN_STROKE,
    glow: NIGHT_GLOW,
    pill: [15, 25, 42],
    pillBorder: NIGHT_PILL_BORDER,
  },
  {
    h: 6.9,
    sunOp: 0.0,
    moonOp: 1.0,
    rayScale: 0.55,
    sunFill: TWILIGHT_SUN_FILL,
    sunStroke: TWILIGHT_SUN_STROKE,
    glow: NIGHT_GLOW,
    pill: [18, 29, 50],
    pillBorder: NIGHT_PILL_BORDER,
  },
  {
    h: 7.35,
    sunOp: 0.88,
    moonOp: 0.9,
    rayScale: 0.55,
    sunFill: [216, 126, 52],
    sunStroke: [76, 36, 14, 0.62],
    glow: [232, 154, 124, 0.68, 0.24],
    pill: [56, 38, 58],
    pillBorder: [238, 204, 196, 0.78],
  },
  {
    h: 7.75,
    sunOp: 1.0,
    moonOp: 0.0,
    rayScale: 0.55,
    sunFill: [255, 152, 66],
    sunStroke: [88, 34, 12, 0.62],
    glow: [255, 128, 54, 0.78, 0.26],
    pill: [116, 44, 14],
    pillBorder: [255, 212, 174, 0.8],
  },
  {
    h: 8.3,
    sunOp: 1.0,
    moonOp: 0.0,
    rayScale: 0.78,
    sunFill: [255, 196, 92],
    sunStroke: [86, 48, 16, 0.58],
    glow: [255, 184, 82, 0.74, 0.25],
    pill: [92, 54, 26],
    pillBorder: [255, 230, 200, 0.78],
  },
  {
    h: 9.6,
    sunOp: 1.0,
    moonOp: 0.0,
    rayScale: 1.0,
    sunFill: [255, 228, 128],
    sunStroke: [88, 60, 20, 0.56],
    glow: [255, 224, 118, 0.74, 0.25],
    pill: [56, 58, 63],
    pillBorder: [255, 255, 255, 0.78],
  },
  {
    h: 12.75,
    sunOp: 1.0,
    moonOp: 0.0,
    rayScale: 1.0,
    sunFill: [255, 245, 192],
    sunStroke: [92, 68, 28, 0.54],
    glow: [255, 242, 168, 0.76, 0.26],
    pill: [48, 52, 58],
    pillBorder: [255, 255, 255, 0.8],
  },
  {
    h: 15.45,
    sunOp: 1.0,
    moonOp: 0.0,
    rayScale: 0.96,
    sunFill: [255, 232, 140],
    sunStroke: [88, 60, 20, 0.56],
    glow: [255, 220, 112, 0.74, 0.25],
    pill: [58, 56, 56],
    pillBorder: [255, 248, 238, 0.78],
  },
  {
    h: 16.8,
    sunOp: 1.0,
    moonOp: 0.0,
    rayScale: 0.74,
    sunFill: [255, 174, 70],
    sunStroke: [88, 40, 12, 0.6],
    glow: [255, 156, 60, 0.76, 0.26],
    pill: [96, 52, 22],
    pillBorder: [255, 224, 190, 0.78],
  },
  {
    h: 17.6,
    sunOp: 1.0,
    moonOp: 0.0,
    rayScale: 0.55,
    sunFill: [248, 142, 58],
    sunStroke: [88, 32, 12, 0.62],
    glow: [255, 116, 48, 0.78, 0.26],
    pill: [116, 44, 14],
    pillBorder: [255, 210, 170, 0.8],
  },
  {
    h: 18.15,
    sunOp: 0.88,
    moonOp: 0.9,
    rayScale: 0.55,
    sunFill: TWILIGHT_SUN_FILL,
    sunStroke: TWILIGHT_SUN_STROKE,
    glow: [188, 160, 214, 0.68, 0.24],
    pill: [42, 36, 62],
    pillBorder: [212, 216, 248, 0.76],
  },
  {
    h: 18.65,
    sunOp: 0.0,
    moonOp: 1.0,
    rayScale: 0.55,
    sunFill: TWILIGHT_SUN_FILL,
    sunStroke: TWILIGHT_SUN_STROKE,
    glow: NIGHT_GLOW,
    pill: [19, 30, 52],
    pillBorder: NIGHT_PILL_BORDER,
  },
  {
    h: 21.0,
    sunOp: 0.0,
    moonOp: 1.0,
    rayScale: 0.55,
    sunFill: TWILIGHT_SUN_FILL,
    sunStroke: TWILIGHT_SUN_STROKE,
    glow: NIGHT_GLOW,
    pill: [15, 25, 42],
    pillBorder: NIGHT_PILL_BORDER,
  },
];

function lerpChannel(a, b, t) {
  return Math.round(a + (b - a) * t);
}

function lerpRgb(a, b, t) {
  return `rgb(${lerpChannel(a[0], b[0], t)}, ${lerpChannel(a[1], b[1], t)}, ${lerpChannel(a[2], b[2], t)})`;
}

function lerpRgba(a, b, t) {
  const alpha = a[3] + (b[3] - a[3]) * t;
  return `rgba(${lerpChannel(a[0], b[0], t)}, ${lerpChannel(a[1], b[1], t)}, ${lerpChannel(a[2], b[2], t)}, ${alpha.toFixed(3)})`;
}

/**
 * Updates CSS custom properties on the time-slider knob for sun/moon icon colors,
 * pulsing aura, sun/moon crossfade, and dragging clock pill background.
 */
function applyTimeKnobVisuals(knobEl, hours) {
  const clamped = THREE.MathUtils.clamp(hours, TIME_SLIDER_STOPS[0].h, TIME_SLIDER_STOPS[TIME_SLIDER_STOPS.length - 1].h);
  let idx = 0;
  while (idx < TIME_SLIDER_STOPS.length - 2 && clamped > TIME_SLIDER_STOPS[idx + 1].h) {
    idx++;
  }
  const a = TIME_SLIDER_STOPS[idx];
  const b = TIME_SLIDER_STOPS[idx + 1];
  const span = b.h - a.h;
  const t = span > 0 ? THREE.MathUtils.clamp((clamped - a.h) / span, 0, 1) : 0;

  const sunOp = a.sunOp + (b.sunOp - a.sunOp) * t;
  const moonOp = a.moonOp + (b.moonOp - a.moonOp) * t;
  const rayScale = a.rayScale + (b.rayScale - a.rayScale) * t;
  const glowR = lerpChannel(a.glow[0], b.glow[0], t);
  const glowG = lerpChannel(a.glow[1], b.glow[1], t);
  const glowB = lerpChannel(a.glow[2], b.glow[2], t);
  const glowInnerA = a.glow[3] + (b.glow[3] - a.glow[3]) * t;
  const glowMidA = a.glow[4] + (b.glow[4] - a.glow[4]) * t;

  const s = knobEl.style;
  s.setProperty('--time-sun-fill', lerpRgb(a.sunFill, b.sunFill, t));
  s.setProperty('--time-sun-stroke', lerpRgba(a.sunStroke, b.sunStroke, t));
  s.setProperty('--time-glow-inner', `rgba(${glowR}, ${glowG}, ${glowB}, ${glowInnerA.toFixed(3)})`);
  s.setProperty('--time-glow-mid', `rgba(${glowR}, ${glowG}, ${glowB}, ${glowMidA.toFixed(3)})`);
  s.setProperty(
    '--time-pill-bg',
    `rgba(${lerpChannel(a.pill[0], b.pill[0], t)}, ${lerpChannel(a.pill[1], b.pill[1], t)}, ${lerpChannel(a.pill[2], b.pill[2], t)}, 0.92)`
  );
  s.setProperty('--time-pill-border', lerpRgba(a.pillBorder, b.pillBorder, t));
  s.setProperty('--time-pill-glow', `rgba(${glowR}, ${glowG}, ${glowB}, 0.32)`);
  s.setProperty('--time-sun-opacity', sunOp.toFixed(3));
  s.setProperty('--time-sun-scale', (0.82 + sunOp * 0.18).toFixed(3));
  s.setProperty('--time-sun-ray-scale', rayScale.toFixed(3));
  s.setProperty('--time-moon-opacity', moonOp.toFixed(3));
  s.setProperty('--time-moon-scale', (0.84 + moonOp * 0.16).toFixed(3));
}

/**
 * Manages the top HUD bar (camera mode slider, locations dropdown, options menu,
 * DoF toggle, time-of-day slider, follow status pill, and focus ping).
 */
export function createHud({
  timeMinH,
  timeMaxH,
  getCurrentTimeH,
  getFollowingDog,
  getFollowingMedic = () => false,
  getFollowedSkierId,
  isModalOpen = () => false,
  shouldIgnoreShortcuts = () => false,
  onSelectViewMode,
  onTimeChange,
  onToggleDof,
  onToggleSpeed,
  onFollowDog,
  onFollowMedic,
  onSwitchSeason,
  onWeatherChange,
  onGraphicsQualityChange,
  onResetMapView,
  onRotateMap,
}) {
  const topBar = document.getElementById('top-bar');
  const modeSlider = document.getElementById('mode-slider');
  const modeThumb = document.getElementById('mode-thumb');
  const modeButtons = Array.from(document.querySelectorAll('#mode-slider .mode-btn'));
  const locationsModeBtn = document.getElementById('locations-mode-btn');
  const locationsBtnLabel = document.getElementById('locations-btn-label');
  const locationsDropdown = document.getElementById('locations-dropdown');
  const locationMenuItems = Array.from(document.querySelectorAll('#locations-dropdown [data-location]'));
  const dofToggleBtn = document.getElementById('dof-toggle-btn');
  const speedToggleBtn = document.getElementById('speed-toggle-btn');
  const mapCompassBtn = document.getElementById('map-compass-btn');
  const mapCompassNeedle = document.getElementById('map-compass-needle');
  const menuWrap = document.getElementById('menu-wrap');
  const menuToggleBtn = document.getElementById('menu-toggle-btn');
  const menuFollowDogBtn = document.querySelector('#menu-dropdown [data-action="follow-dog"]');
  const menuFollowMedicBtn = document.querySelector('#menu-dropdown [data-action="follow-medic"]');
  const menuSwitchSeasonBtn = document.querySelector('#menu-dropdown [data-action="switch-season"]');
  const menuExtensionsEl = document.getElementById('menu-extensions');
  const extensionTopBarSlot = document.getElementById('extension-topbar-slot');
  const extensionUiRoot = document.getElementById('extension-ui-root');
  const weatherOptionsEl = document.getElementById('weather-options');
  const weatherOptions = Array.from(document.querySelectorAll('#weather-options .weather-opt'));
  const graphicsSlider = document.getElementById('graphics-slider');
  const graphicsOptions = Array.from(document.querySelectorAll('#graphics-slider .graphics-opt'));
  const graphicsMapBadge = document.getElementById('graphics-map-badge');
  const menuFpsEl = document.getElementById('menu-fps');
  const seasonMenuLabelEl = document.getElementById('season-menu-label');
  const timeSliderWrap = document.getElementById('time-slider-wrap');
  const timeKnob = document.getElementById('time-knob');
  const timeLabelEl = document.getElementById('time-label');
  const followPill = document.getElementById('follow-pill');
  const followStatusEl = document.getElementById('follow-status');
  const hudToastEl = document.getElementById('hud-toast');
  const focusPingEl = document.getElementById('focus-ping');

  let lastMode = 'mount';
  let lastWest = 'high';
  let locationsMenuOpen = false;
  let menuOpen = false;
  let lastCompassDeg = NaN;
  let lastVisualHours = NaN;
  let uiHidden = false;
  let toastTimer = null;

  function getActiveLocationKey(mode = lastMode, activeWest = lastWest) {
    if (mode === 'west') return `west-${activeWest}`;
    return Object.prototype.hasOwnProperty.call(LOCATION_LABELS, mode) ? mode : null;
  }

  function setLocationsMenuOpen(open) {
    locationsMenuOpen = Boolean(open);
    if (locationsMenuOpen) setMenuOpen(false);
    if (locationsDropdown && locationsModeBtn && topBar && locationsMenuOpen) {
      const topRect = topBar.getBoundingClientRect();
      const btnRect = locationsModeBtn.getBoundingClientRect();
      const dropW = locationsDropdown.offsetWidth || 148;
      const rawLeft = btnRect.left - topRect.left + (btnRect.width - dropW) * 0.5;
      const minLeft = 8 - topRect.left;
      const maxLeft = Math.max(minLeft, window.innerWidth - 8 - topRect.left - dropW);
      locationsDropdown.style.left = `${THREE.MathUtils.clamp(rawLeft, minLeft, maxLeft)}px`;
    }
    if (locationsDropdown) locationsDropdown.classList.toggle('is-open', locationsMenuOpen);
    if (locationsModeBtn) locationsModeBtn.setAttribute('aria-expanded', locationsMenuOpen ? 'true' : 'false');
  }

  function setMenuOpen(open) {
    menuOpen = Boolean(open);
    if (menuOpen && locationsMenuOpen) setLocationsMenuOpen(false);
    if (menuWrap) menuWrap.classList.toggle('is-open', menuOpen);
    if (menuToggleBtn) {
      menuToggleBtn.classList.toggle('is-active', menuOpen);
      menuToggleBtn.setAttribute('aria-expanded', menuOpen ? 'true' : 'false');
    }
  }

  function closeMenus() {
    setMenuOpen(false);
    setLocationsMenuOpen(false);
  }

  function setUiHidden(hidden) {
    uiHidden = Boolean(hidden);
    if (uiHidden) closeMenus();
    document.body.classList.toggle('is-ui-hidden', uiHidden);
  }

  function syncMenuSelection({
    followingDog = getFollowingDog(),
    followingMedic = getFollowingMedic(),
    mode = lastMode,
    activeWest = lastWest,
  } = {}) {
    if (menuFollowDogBtn) {
      menuFollowDogBtn.classList.toggle('is-active', followingDog);
    }
    if (menuFollowMedicBtn) {
      menuFollowMedicBtn.classList.toggle('is-active', followingMedic);
    }
    const locKey = getActiveLocationKey(mode, activeWest);
    for (const item of locationMenuItems) {
      item.classList.toggle('is-active', item.dataset.location === locKey);
    }
  }

  function updateModeUI(mode, activeWest = lastWest, animate = true) {
    lastMode = mode;
    lastWest = activeWest;
    syncMenuSelection({ mode, activeWest });

    const locKey = getActiveLocationKey(mode, activeWest);
    const sliderMode = locKey ? 'locations' : mode;
    if (locationsBtnLabel) {
      locationsBtnLabel.textContent = locKey ? LOCATION_LABELS[locKey] : '';
    }
    if (locationsModeBtn) {
      locationsModeBtn.classList.toggle('has-location', Boolean(locKey));
      locationsModeBtn.setAttribute('aria-label', locKey ? `Locations: ${LOCATION_LABELS[locKey]}` : 'Locations');
    }

    let activeBtn = null;
    for (const btn of modeButtons) {
      const isMatch = btn.dataset.mode === sliderMode;
      btn.classList.toggle('is-active', isMatch);
      btn.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
      if (isMatch) activeBtn = btn;
    }
    if (modeThumb && activeBtn) {
      if (!animate) modeThumb.style.transition = 'none';
      modeThumb.style.width = `${activeBtn.offsetWidth}px`;
      modeThumb.style.transform = `translateX(${activeBtn.offsetLeft}px)`;
      if (!animate) {
        // Force style flush so disabling transition applies immediately
        void modeThumb.offsetWidth;
        modeThumb.style.transition = '';
      }
    }
  }

  function repositionThumb() {
    updateModeUI(lastMode, lastWest, false);
  }

  function setTimeDisplay(hours, formatted) {
    const pct = (hours - timeMinH) / (timeMaxH - timeMinH);
    if (timeKnob) {
      timeKnob.style.left = `${pct * 100}%`;
      if (Math.abs(hours - lastVisualHours) >= 0.004 || Number.isNaN(lastVisualHours)) {
        lastVisualHours = hours;
        applyTimeKnobVisuals(timeKnob, hours);
      }
    }
    if (timeLabelEl) timeLabelEl.textContent = formatted;
    if (timeSliderWrap) {
      timeSliderWrap.setAttribute('aria-valuenow', hours.toFixed(2));
      timeSliderWrap.setAttribute('aria-valuetext', formatted);
    }
  }

  let currentDofActive = false;

  function setDofActive(enabled) {
    currentDofActive = Boolean(enabled);
    if (!dofToggleBtn || dofClickOverride) return;
    dofToggleBtn.classList.toggle('is-active', currentDofActive);
    dofToggleBtn.setAttribute('aria-pressed', currentDofActive ? 'true' : 'false');
  }

  function setSpeedScale(scale, fastScale = 10) {
    if (!speedToggleBtn) return;
    const isFast = scale > 1;
    speedToggleBtn.textContent = isFast ? `${scale}x` : '1x';
    speedToggleBtn.classList.toggle('is-active', isFast);
    speedToggleBtn.setAttribute('aria-pressed', isFast ? 'true' : 'false');
    speedToggleBtn.setAttribute('aria-label', `Toggle Simulation Speed (1x / ${fastScale}x)`);
    speedToggleBtn.title = `Simulation Speed (1x / ${fastScale}x)`;
  }

  function triggerFocusPing(clientX, clientY) {
    if (!focusPingEl) return;
    focusPingEl.style.left = `${clientX}px`;
    focusPingEl.style.top = `${clientY}px`;
    focusPingEl.classList.remove('is-pinging');
    void focusPingEl.offsetWidth;
    focusPingEl.classList.add('is-pinging');
  }

  function setFollowPillVisible(visible) {
    if (followPill) followPill.style.display = visible ? 'inline-flex' : 'none';
  }

  function setFollowStatus(text) {
    if (followStatusEl) followStatusEl.textContent = text;
  }

  function setDogButtonVisible(visible) {
    if (menuFollowDogBtn) menuFollowDogBtn.style.display = visible ? '' : 'none';
  }

  function setMedicButtonVisible(visible) {
    if (menuFollowMedicBtn) menuFollowMedicBtn.style.display = visible ? '' : 'none';
  }

  function showToast(text, durationMs = 3500) {
    if (!hudToastEl) return;
    hudToastEl.textContent = text;
    hudToastEl.classList.add('is-visible');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      hudToastEl.classList.remove('is-visible');
      toastTimer = null;
    }, durationMs);
  }

  function setSeasonLabel(text) {
    if (seasonMenuLabelEl) seasonMenuLabelEl.textContent = text;
  }

  const WEATHER_MODES = ['clear', 'foggy', 'clouds_below', 'snowfall'];
  let lastWeather = 'clear';
  let weatherMapAuto = false;
  let weatherSummerMode = false;

  function setWeather(weather, { loading = false, mapAuto = false } = {}) {
    const normalized = WEATHER_MODES.includes(weather) ? weather : 'clear';
    lastWeather = normalized;
    weatherMapAuto = Boolean(mapAuto);
    for (const btn of weatherOptions) {
      const mode = btn.dataset.weather;
      const active = mode === normalized;
      btn.classList.toggle('is-active', active);
      btn.classList.toggle('is-loading', Boolean(loading && active));
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    }
  }

  function setWeatherSummerMode(isSummer) {
    weatherSummerMode = Boolean(isSummer);
    if (weatherOptionsEl) {
      weatherOptionsEl.classList.toggle('is-summer', weatherSummerMode);
    }
    for (const btn of weatherOptions) {
      if (btn.dataset.weather === 'snowfall') {
        btn.disabled = weatherSummerMode;
        btn.classList.toggle('is-hidden', weatherSummerMode);
        btn.setAttribute('aria-hidden', weatherSummerMode ? 'true' : 'false');
      }
    }
  }

  const GRAPHICS_TIERS = ['low', 'normal', 'high'];
  let lastGraphicsQuality = 'normal';
  let graphicsLocked = false;
  let graphicsMapAuto = false;

  function setGraphicsQuality(quality, { locked = false, mapAuto = false } = {}) {
    const normalized = GRAPHICS_TIERS.includes(quality) ? quality : 'normal';
    lastGraphicsQuality = normalized;
    graphicsLocked = Boolean(locked);
    graphicsMapAuto = Boolean(mapAuto);
    if (graphicsSlider) {
      graphicsSlider.dataset.quality = normalized;
      graphicsSlider.classList.toggle('is-locked', graphicsLocked);
      graphicsSlider.setAttribute('aria-disabled', graphicsLocked ? 'true' : 'false');
    }
    if (graphicsMapBadge) {
      graphicsMapBadge.style.display = graphicsLocked || graphicsMapAuto ? '' : 'none';
    }
    for (const btn of graphicsOptions) {
      const active = btn.dataset.quality === normalized;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    }
  }

  function setFpsText(text, { isGood = false } = {}) {
    if (!menuFpsEl) return;
    menuFpsEl.textContent = text;
    menuFpsEl.classList.toggle('is-good', Boolean(isGood));
  }

  function setMapModeActive(active) {
    document.body.classList.toggle('is-map-mode', Boolean(active));
  }

  function setCompassAngle(deg) {
    if (!mapCompassNeedle) return;
    if (Math.abs(deg - lastCompassDeg) <= 0.15) return;
    lastCompassDeg = deg;
    mapCompassNeedle.style.transform = `rotate(${deg.toFixed(1)}deg)`;
  }

  // Time-of-day slider events
  if (timeSliderWrap) {
    let draggingTime = false;
    const updateFromClientX = (clientX) => {
      const rect = timeSliderWrap.getBoundingClientRect();
      if (rect.width <= 1) return;
      const pct = THREE.MathUtils.clamp((clientX - rect.left) / rect.width, 0, 1);
      onTimeChange(timeMinH + pct * (timeMaxH - timeMinH), false);
    };

    timeSliderWrap.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      e.preventDefault();
      draggingTime = true;
      timeSliderWrap.setPointerCapture(e.pointerId);
      timeSliderWrap.classList.add('is-dragging');
      updateFromClientX(e.clientX);
    });

    timeSliderWrap.addEventListener('pointermove', (e) => {
      if (!draggingTime) return;
      e.stopPropagation();
      updateFromClientX(e.clientX);
    });

    const endDrag = (e) => {
      if (!draggingTime) return;
      e.stopPropagation();
      draggingTime = false;
      timeSliderWrap.classList.remove('is-dragging');
      if (timeSliderWrap.hasPointerCapture(e.pointerId)) {
        timeSliderWrap.releasePointerCapture(e.pointerId);
      }
    };

    timeSliderWrap.addEventListener('pointerup', endDrag);
    timeSliderWrap.addEventListener('pointercancel', endDrag);

    timeSliderWrap.addEventListener('keydown', (e) => {
      const step = e.shiftKey ? 1.0 : 0.25;
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        onTimeChange(getCurrentTimeH() - step, true);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        onTimeChange(getCurrentTimeH() + step, true);
      }
    });
  }

  let dofBtnSnapshot = null;
  let dofClickOverride = null;

  const EXT_POLICY_CLASSES = [
    'ext-hide-dof',
    'ext-keep-dof-in-map',
    'ext-hide-speed',
    'ext-hide-mode-slider',
    'ext-hide-time-slider',
    'ext-hide-follow-pill',
    'ext-hide-menu',
    'ext-hide-mode-follow',
    'ext-hide-menu-dog',
    'ext-hide-menu-medic',
    'ext-hide-menu-season',
  ];

  function applyExtensionUiPolicy(policy = null) {
    const cls = document.body.classList;
    for (let i = 0; i < EXT_POLICY_CLASSES.length; i++) {
      cls.remove(EXT_POLICY_CLASSES[i]);
    }
    if (dofBtnSnapshot && dofToggleBtn) {
      dofToggleBtn.innerHTML = dofBtnSnapshot.innerHTML;
      if (dofBtnSnapshot.ariaLabel !== null) dofToggleBtn.setAttribute('aria-label', dofBtnSnapshot.ariaLabel);
      else dofToggleBtn.removeAttribute('aria-label');
      if (dofBtnSnapshot.title !== null) dofToggleBtn.setAttribute('title', dofBtnSnapshot.title);
      else dofToggleBtn.removeAttribute('title');
      dofToggleBtn.classList.toggle('is-active', currentDofActive);
      dofToggleBtn.setAttribute('aria-pressed', currentDofActive ? 'true' : 'false');
      dofBtnSnapshot = null;
    }
    dofClickOverride = null;

    if (policy) {
      const hides = Array.isArray(policy.hide) ? policy.hide : [];
      for (let i = 0; i < hides.length; i++) {
        const key = hides[i];
        if (key === 'info-bubbles') continue;
        const clsName = `ext-hide-${key}`;
        if (EXT_POLICY_CLASSES.includes(clsName)) {
          cls.add(clsName);
        }
      }
      if (policy.keepDofInMap) {
        cls.add('ext-keep-dof-in-map');
      }
      if (policy.dofButtonOverride && dofToggleBtn) {
        dofBtnSnapshot = {
          innerHTML: dofToggleBtn.innerHTML,
          ariaLabel: dofToggleBtn.getAttribute('aria-label'),
          title: dofToggleBtn.getAttribute('title'),
        };
        const ov = policy.dofButtonOverride;
        if (ov.ariaLabel) dofToggleBtn.setAttribute('aria-label', ov.ariaLabel);
        if (ov.title) dofToggleBtn.setAttribute('title', ov.title);
        dofToggleBtn.removeAttribute('aria-pressed');
        dofToggleBtn.classList.remove('is-active');
        if (ov.iconSvg) dofToggleBtn.innerHTML = ov.iconSvg;
        dofClickOverride = typeof ov.onClick === 'function' ? ov.onClick : null;
      }
    }

    requestAnimationFrame(() => repositionThumb());
  }

  let extManifests = [];
  let extCallbacks = { onActivate: null, onExit: null };
  let activeExtMeta = null;
  let extMenuActions = [];

  function renderExtensionMenuEntries() {
    if (!menuExtensionsEl) return;
    menuExtensionsEl.innerHTML = '';

    if (activeExtMeta) {
      const exitBtn = document.createElement('button');
      exitBtn.type = 'button';
      exitBtn.className = 'menu-item is-exit-extension';
      exitBtn.setAttribute('role', 'menuitem');
      exitBtn.setAttribute('data-action', 'exit-extension');
      exitBtn.innerHTML = `
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        <span></span>
      `;
      exitBtn.querySelector('span').textContent = `Exit ${activeExtMeta.label}`;
      exitBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(false);
        extCallbacks.onExit?.();
      });
      menuExtensionsEl.appendChild(exitBtn);

      if (extMenuActions.length > 0) {
        for (let i = 0; i < extMenuActions.length; i++) {
          const act = extMenuActions[i];
          if (!act) continue;
          const btn = document.createElement('button');
          btn.type = 'button';
          btn.className = 'menu-item';
          btn.setAttribute('role', 'menuitem');
          btn.setAttribute('data-ext-action', act.id || String(i));
          if (act.iconSvg) {
            btn.innerHTML = `${act.iconSvg}<span></span>`;
          } else {
            btn.innerHTML = '<span></span>';
          }
          btn.querySelector('span').textContent = act.label || '';
          btn.addEventListener('click', (e) => {
            e.stopPropagation();
            setMenuOpen(false);
            act.onClick?.();
          });
          menuExtensionsEl.appendChild(btn);
        }
        const hasOtherExtensions = extManifests.some((m) => m?.menu && m.id !== activeExtMeta?.id);
        if (hasOtherExtensions) {
          const div = document.createElement('div');
          div.className = 'menu-divider';
          div.setAttribute('role', 'separator');
          menuExtensionsEl.appendChild(div);
        }
      }
    }

    for (let i = 0; i < extManifests.length; i++) {
      const m = extManifests[i];
      if (!m?.menu || m.id === activeExtMeta?.id) continue;
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'menu-item';
      btn.setAttribute('role', 'menuitem');
      btn.setAttribute('data-ext-id', m.id);
      if (m.menu.iconSvg) {
        btn.innerHTML = `${m.menu.iconSvg}<span></span>`;
      } else {
        btn.innerHTML = '<span></span>';
      }
      btn.querySelector('span').textContent = m.menu.label || m.label;
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        setMenuOpen(false);
        extCallbacks.onActivate?.(m.id);
      });
      menuExtensionsEl.appendChild(btn);
    }
  }

  function setExtensionMenuEntries(manifests, { onActivate, onExit } = {}) {
    extManifests = Array.isArray(manifests) ? manifests : [];
    extCallbacks = { onActivate, onExit };
    renderExtensionMenuEntries();
  }

  function setActiveExtension(meta) {
    activeExtMeta = meta || null;
    if (!activeExtMeta) extMenuActions = [];
    renderExtensionMenuEntries();
  }

  function setExtensionMenuActions(actions) {
    extMenuActions = Array.isArray(actions) ? actions : [];
    renderExtensionMenuEntries();
  }

  // DoF toggle button & Map North compass button
  if (dofToggleBtn) {
    dofToggleBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    dofToggleBtn.addEventListener('pointerup', (e) => e.stopPropagation());
    dofToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (dofClickOverride) dofClickOverride();
      else onToggleDof();
    });
  }
  if (speedToggleBtn) {
    speedToggleBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    speedToggleBtn.addEventListener('pointerup', (e) => e.stopPropagation());
    speedToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onToggleSpeed?.();
    });
  }
  if (mapCompassBtn) {
    let activePointerId = null;
    let startX = 0;
    let startY = 0;
    let lastX = 0;
    let dragged = false;

    mapCompassBtn.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
      activePointerId = e.pointerId;
      startX = e.clientX;
      startY = e.clientY;
      lastX = e.clientX;
      dragged = false;
      try {
        mapCompassBtn.setPointerCapture(e.pointerId);
      } catch {
        // ignore synthetic pointer events without capture target
      }
    });

    mapCompassBtn.addEventListener('pointermove', (e) => {
      if (e.pointerId !== activePointerId) return;
      e.stopPropagation();
      if (!dragged && Math.hypot(e.clientX - startX, e.clientY - startY) > 4) {
        dragged = true;
        mapCompassBtn.classList.add('is-dragging');
      }
      if (dragged) {
        const dx = e.clientX - lastX;
        lastX = e.clientX;
        onRotateMap?.(dx * 0.012);
      }
    });

    const endCompassPointer = (e) => {
      if (e.pointerId !== activePointerId) return;
      e.stopPropagation();
      activePointerId = null;
      mapCompassBtn.classList.remove('is-dragging');
      try {
        if (mapCompassBtn.hasPointerCapture?.(e.pointerId)) {
          mapCompassBtn.releasePointerCapture(e.pointerId);
        }
      } catch {
        // ignore
      }
      if (e.type === 'pointerup' && !dragged) {
        onResetMapView?.();
      }
    };

    mapCompassBtn.addEventListener('pointerup', endCompassPointer);
    mapCompassBtn.addEventListener('pointercancel', endCompassPointer);
    mapCompassBtn.addEventListener('click', (e) => {
      e.stopPropagation();
    });
  }

  // Mode slider & locations dropdown
  if (modeSlider) {
    modeSlider.addEventListener('pointerdown', (e) => e.stopPropagation());
    modeSlider.addEventListener('pointerup', (e) => e.stopPropagation());
  }
  for (const btn of modeButtons) {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.dataset.mode === 'locations') {
        setLocationsMenuOpen(!locationsMenuOpen);
        return;
      }
      onSelectViewMode(btn.dataset.mode);
    });
  }
  if (locationsDropdown) {
    locationsDropdown.addEventListener('pointerdown', (e) => e.stopPropagation());
    locationsDropdown.addEventListener('pointerup', (e) => e.stopPropagation());
  }
  for (const item of locationMenuItems) {
    item.addEventListener('click', (e) => {
      e.stopPropagation();
      const loc = item.dataset.location;
      if (loc.startsWith('west-')) {
        onSelectViewMode('west', loc.slice(5));
      } else {
        onSelectViewMode(loc);
      }
    });
  }

  // Right-side options menu
  if (menuWrap) {
    menuWrap.addEventListener('pointerdown', (e) => e.stopPropagation());
    menuWrap.addEventListener('pointerup', (e) => e.stopPropagation());
  }
  if (menuToggleBtn) {
    menuToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(!menuOpen);
    });
  }
  if (menuFollowDogBtn) {
    menuFollowDogBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      onFollowDog();
    });
  }
  if (menuFollowMedicBtn) {
    menuFollowMedicBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      onFollowMedic?.();
    });
  }
  if (menuSwitchSeasonBtn) {
    menuSwitchSeasonBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      onSwitchSeason();
    });
  }
  for (const btn of weatherOptions) {
    btn.addEventListener('pointerdown', (e) => e.stopPropagation());
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (btn.disabled) return;
      const mode = btn.dataset.weather;
      if (!WEATHER_MODES.includes(mode)) return;
      if (mode === lastWeather && !weatherMapAuto) return;
      onWeatherChange?.(mode);
    });
  }
  if (graphicsSlider) {
    let graphicsDragging = false;
    let graphicsPointerId = null;

    const pickQualityFromClientX = (clientX) => {
      const rect = graphicsSlider.getBoundingClientRect();
      if (rect.width <= 0) return lastGraphicsQuality;
      const frac = Math.max(0, Math.min(0.9999, (clientX - rect.left) / rect.width));
      return GRAPHICS_TIERS[Math.floor(frac * GRAPHICS_TIERS.length)] || 'normal';
    };

    const commitQuality = (nextQuality) => {
      if (graphicsLocked || !GRAPHICS_TIERS.includes(nextQuality)) return;
      if (nextQuality === lastGraphicsQuality && !graphicsMapAuto) return;
      onGraphicsQualityChange?.(nextQuality);
    };

    graphicsSlider.addEventListener('pointerdown', (e) => {
      if (graphicsLocked) return;
      e.stopPropagation();
      graphicsDragging = true;
      graphicsPointerId = e.pointerId;
      graphicsSlider.setPointerCapture?.(e.pointerId);
      commitQuality(pickQualityFromClientX(e.clientX));
    });

    graphicsSlider.addEventListener('pointermove', (e) => {
      if (!graphicsDragging || e.pointerId !== graphicsPointerId || graphicsLocked) return;
      commitQuality(pickQualityFromClientX(e.clientX));
    });

    const endGraphicsDrag = (e) => {
      if (!graphicsDragging || e.pointerId !== graphicsPointerId) return;
      graphicsDragging = false;
      graphicsPointerId = null;
    };
    graphicsSlider.addEventListener('pointerup', endGraphicsDrag);
    graphicsSlider.addEventListener('pointercancel', endGraphicsDrag);

    graphicsSlider.addEventListener('keydown', (e) => {
      if (graphicsLocked) return;
      const idx = GRAPHICS_TIERS.indexOf(lastGraphicsQuality);
      if (e.key === 'ArrowLeft' || e.key === 'ArrowDown') {
        e.preventDefault();
        commitQuality(GRAPHICS_TIERS[Math.max(0, idx - 1)]);
      } else if (e.key === 'ArrowRight' || e.key === 'ArrowUp') {
        e.preventDefault();
        commitQuality(GRAPHICS_TIERS[Math.min(GRAPHICS_TIERS.length - 1, idx + 1)]);
      }
    });
  }

  // Global outside-click dismiss & keyboard shortcuts
  window.addEventListener('pointerdown', (e) => {
    if (menuOpen && menuWrap && !menuWrap.contains(e.target)) {
      setMenuOpen(false);
    }
    if (locationsMenuOpen && locationsDropdown && !locationsDropdown.contains(e.target) && !locationsModeBtn?.contains(e.target)) {
      setLocationsMenuOpen(false);
    }
  });

  window.addEventListener('keydown', (e) => {
    if (uiHidden || isModalOpen() || shouldIgnoreShortcuts()) return;
    if (
      document.activeElement?.isContentEditable ||
      document.activeElement?.closest('input, textarea, select, [contenteditable="true"]')
    ) {
      return;
    }
    if (e.key === 'Escape' && (menuOpen || locationsMenuOpen)) {
      closeMenus();
      return;
    }
    if (
      e.key === 'Escape' ||
      e.key === '1' ||
      (e.key === 'Enter' &&
        getFollowedSkierId() !== null &&
        !document.activeElement?.closest('#mode-slider, #menu-dropdown, #locations-dropdown'))
    ) {
      onSelectViewMode('mount');
    } else if (e.key === '2') {
      onSelectViewMode('top');
    } else if (e.key === '3') {
      onSelectViewMode('seat');
    } else if (e.key === '4') {
      onSelectViewMode('center');
    } else if (e.key === '5') {
      onSelectViewMode('north');
    } else if (e.key === '6') {
      onSelectViewMode('west');
    } else if (e.key === '7') {
      onSelectViewMode('follow');
    } else if (e.key === '8') {
      onSelectViewMode('fly');
    } else if (
      e.key === '9' ||
      ((e.key === 'm' || e.key === 'M') &&
        !e.metaKey &&
        !e.ctrlKey &&
        !e.altKey &&
        !document.activeElement?.closest('input, textarea'))
    ) {
      onSelectViewMode('map');
    }
  });

  requestAnimationFrame(() => repositionThumb());
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(() => repositionThumb());
  }

  return {
    closeMenus,
    setUiHidden,
    updateModeUI,
    repositionThumb,
    setTimeDisplay,
    setDofActive,
    setSpeedScale,
    triggerFocusPing,
    setFollowPillVisible,
    setFollowStatus,
    setDogButtonVisible,
    setMedicButtonVisible,
    showToast,
    setSeasonLabel,
    setWeather,
    setWeatherSummerMode,
    setGraphicsQuality,
    setFpsText,
    setMapModeActive,
    setCompassAngle,
    applyExtensionUiPolicy,
    setExtensionMenuEntries,
    setExtensionMenuActions,
    setActiveExtension,
    getExtensionTopBarSlot: () => extensionTopBarSlot,
    getExtensionUiRoot: () => extensionUiRoot,
  };
}
