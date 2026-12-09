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
  onSelectViewMode,
  onTimeChange,
  onToggleDof,
  onToggleSpeed,
  onFollowDog,
  onFollowMedic,
  onSwitchSeason,
  onToggleLowGraphics,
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
  const menuLowGraphicsBtn = document.querySelector('#menu-dropdown [data-action="low-graphics"]');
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
    if (timeKnob) timeKnob.style.left = `${pct * 100}%`;
    if (timeLabelEl) timeLabelEl.textContent = formatted;
    if (timeSliderWrap) {
      timeSliderWrap.setAttribute('aria-valuenow', hours.toFixed(2));
      timeSliderWrap.setAttribute('aria-valuetext', formatted);
    }
  }

  function setDofActive(enabled) {
    if (!dofToggleBtn) return;
    dofToggleBtn.classList.toggle('is-active', Boolean(enabled));
    dofToggleBtn.setAttribute('aria-pressed', enabled ? 'true' : 'false');
  }

  function setSpeedScale(scale) {
    if (!speedToggleBtn) return;
    const isFast = scale > 1;
    speedToggleBtn.textContent = isFast ? `${scale}x` : '1x';
    speedToggleBtn.classList.toggle('is-active', isFast);
    speedToggleBtn.setAttribute('aria-pressed', isFast ? 'true' : 'false');
  }

  function setSpeedButtonVisible(visible) {
    if (!speedToggleBtn) return;
    speedToggleBtn.classList.toggle('is-hidden-mobile', !visible);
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

  function setLowGraphicsActive(enabled) {
    if (!menuLowGraphicsBtn) return;
    menuLowGraphicsBtn.classList.toggle('is-active', Boolean(enabled));
    menuLowGraphicsBtn.setAttribute('aria-checked', enabled ? 'true' : 'false');
  }

  function setFpsText(text) {
    if (menuFpsEl) menuFpsEl.textContent = text;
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

  // DoF toggle button & Map North compass button
  if (dofToggleBtn) {
    dofToggleBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
    dofToggleBtn.addEventListener('pointerup', (e) => e.stopPropagation());
    dofToggleBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      onToggleDof();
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
  if (menuLowGraphicsBtn) {
    menuLowGraphicsBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      setMenuOpen(false);
      onToggleLowGraphics();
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
    if (uiHidden) return;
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
    setSpeedButtonVisible,
    triggerFocusPing,
    setFollowPillVisible,
    setFollowStatus,
    setDogButtonVisible,
    setMedicButtonVisible,
    showToast,
    setSeasonLabel,
    setLowGraphicsActive,
    setFpsText,
    setMapModeActive,
    setCompassAngle,
  };
}
