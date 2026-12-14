const SVG_NS = 'http://www.w3.org/2000/svg';
const HEAD_LEN = 6.5;
const PILL_GAP = 5;

const TARGETS = [
  { id: 'bokeh', selector: '#dof-toggle-btn', label: 'Bokeh', group: 'left' },
  { id: 'speed', selector: '#speed-toggle-btn', label: 'Speed', group: 'left' },
  { id: 'compass', selector: '#map-compass-btn', label: 'Compass', group: 'left' },
  { id: 'fly', selector: '#mode-slider .mode-btn[data-mode="fly"]', label: 'Free cam', group: 'mode' },
  { id: 'map', selector: '#mode-slider .mode-btn[data-mode="map"]', label: 'Map mode', group: 'mode' },
  { id: 'mount', selector: '#mode-slider .mode-btn[data-mode="mount"]', label: 'Mount mode', group: 'mode' },
  { id: 'place', selector: '#locations-mode-btn', label: 'Select place', group: 'mode' },
  { id: 'follow', selector: '#mode-slider .mode-btn[data-mode="follow"]', label: 'Follow person', group: 'mode' },
  { id: 'more', selector: '#menu-toggle-btn', label: 'More', group: 'right' },
  { id: 'weather', selector: '#time-slider-wrap', label: 'Time', group: 'weather' },
];

function getVisibleRect(selector) {
  const el = document.querySelector(selector);
  if (!el) return null;
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden' || parseFloat(style.opacity) <= 0.05) {
    return null;
  }
  const rect = el.getBoundingClientRect();
  if (rect.width <= 0 || rect.height <= 0) return null;
  return {
    left: rect.left,
    right: rect.right,
    top: rect.top,
    bottom: rect.bottom,
    width: rect.width,
    height: rect.height,
    cx: rect.left + rect.width * 0.5,
    cy: rect.top + rect.height * 0.5,
  };
}

function clamp(v, min, max) {
  return Math.max(min, Math.min(max, v));
}

function boxExitDist(halfW, halfH, ux, uy) {
  return Math.min(halfW / Math.max(Math.abs(ux), 1e-6), halfH / Math.max(Math.abs(uy), 1e-6));
}

function findPillExitT(p0x, p0y, qx, qy, p2x, p2y, cx, cy, halfW, halfH) {
  const steps = 32;
  let prevT = 0;
  for (let i = 1; i <= steps; i++) {
    const t = (i / steps) * 0.5;
    const mt = 1 - t;
    const bx = mt * mt * p0x + 2 * mt * t * qx + t * t * p2x;
    const by = mt * mt * p0y + 2 * mt * t * qy + t * t * p2y;
    if (Math.abs(bx - cx) >= halfW || Math.abs(by - cy) >= halfH) {
      let lo = prevT;
      let hi = t;
      for (let b = 0; b < 6; b++) {
        const mid = (lo + hi) * 0.5;
        const mm = 1 - mid;
        const mx = mm * mm * p0x + 2 * mm * mid * qx + mid * mid * p2x;
        const my = mm * mm * p0y + 2 * mm * mid * qy + mid * mid * p2y;
        if (Math.abs(mx - cx) >= halfW || Math.abs(my - cy) >= halfH) {
          hi = mid;
        } else {
          lo = mid;
        }
      }
      return (lo + hi) * 0.5;
    }
    prevT = t;
  }
  return 0;
}

/**
 * Shows a one-time, non-interactive HUD callout overlay after delayMs if the user has not
 * interacted yet, and fades/removes it immediately upon the first click, touch, drag, wheel, or key.
 */
export function startUiHelper({ isBlocked, delayMs = 1000 } = {}) {
  let done = false;
  let delayTimer = 0;
  let removeTimer = 0;
  let overlay = null;
  let svgEl = null;
  let items = [];

  function cleanupListeners() {
    window.removeEventListener('pointerdown', onUserEvent, true);
    window.removeEventListener('pointermove', onPointerMove, true);
    window.removeEventListener('wheel', onUserEvent, true);
    window.removeEventListener('keydown', onUserEvent, true);
    window.removeEventListener('resize', onResize);
  }

  function dismiss() {
    if (done) return;
    done = true;
    window.clearTimeout(delayTimer);
    cleanupListeners();
    if (overlay) {
      overlay.classList.add('is-dismissing');
      overlay.classList.remove('is-visible');
      const elToRemove = overlay;
      overlay = null;
      removeTimer = window.setTimeout(() => elToRemove.remove(), 280);
    }
  }

  function onUserEvent() {
    dismiss();
  }

  function onPointerMove(e) {
    if (e.buttons !== 0) {
      dismiss();
    }
  }

  function layout() {
    if (!overlay || !svgEl) return;
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const isMobileHud = vw <= 600 || document.body.classList.contains('force-mobile');
    const sliderRect = getVisibleRect('#time-slider-wrap');
    const modeSliderRect = getVisibleRect('#mode-slider');

    const leftItems = [];
    const modeItems = [];
    const rightItems = [];
    const weatherItems = [];

    for (let i = 0; i < items.length; i++) {
      const item = items[i];
      const rect = getVisibleRect(item.def.selector);
      item.rect = rect;
      const visible = Boolean(rect);
      item.pill.style.display = visible ? '' : 'none';
      item.path.style.display = visible ? '' : 'none';
      if (!visible) continue;
      if (item.def.group === 'left') leftItems.push(item);
      else if (item.def.group === 'mode') modeItems.push(item);
      else if (item.def.group === 'right') rightItems.push(item);
      else if (item.def.group === 'weather') weatherItems.push(item);
    }

    const placements = [];

    if (!isMobileHud) {
      for (let i = 0; i < leftItems.length; i++) {
        const item = leftItems[i];
        const r = item.rect;
        const pw = item.pill.offsetWidth || 64;
        const ph = item.pill.offsetHeight || 24;
        if (i === 0) {
          placements.push({ item, r, lx: r.left - 34 - pw * 0.5, ly: r.cy, pw, ph, kind: 'straight' });
        } else if (i === 1) {
          const lx = Math.min(r.cx - 38, (sliderRect ? sliderRect.left : r.cx) - 18 - pw * 0.5);
          const ly = sliderRect ? sliderRect.cy + 2 : r.bottom + 42;
          placements.push({ item, r, lx, ly, pw, ph, kind: 'straight' });
        } else {
          placements.push({ item, r, lx: r.left - 34 - pw * 0.5, ly: r.bottom + 54, pw, ph, kind: 'straight' });
        }
      }

      for (let i = 0; i < rightItems.length; i++) {
        const item = rightItems[i];
        const r = item.rect;
        const pw = item.pill.offsetWidth || 54;
        const ph = item.pill.offsetHeight || 24;
        placements.push({ item, r, lx: r.right + 34 + pw * 0.5, ly: r.cy, pw, ph, kind: 'straight' });
      }

      for (let i = 0; i < weatherItems.length; i++) {
        const item = weatherItems[i];
        const r = item.rect;
        const pw = item.pill.offsetWidth || 52;
        const ph = item.pill.offsetHeight || 24;
        placements.push({ item, r, lx: r.right + 10 + pw * 0.5, ly: r.cy, pw, ph, kind: 'none' });
      }

      const baseY = Math.max(modeSliderRect ? modeSliderRect.bottom : 0, sliderRect ? sliderRect.bottom : 0);
      const centerX = modeSliderRect ? modeSliderRect.cx : vw * 0.5;
      const count = modeItems.length;
      const span = Math.min(vw - 120, Math.max(360, count * 84));
      for (let i = 0; i < count; i++) {
        const item = modeItems[i];
        const r = item.rect;
        const pw = item.pill.offsetWidth || 78;
        const ph = item.pill.offsetHeight || 24;
        const t = count > 1 ? i / (count - 1) - 0.5 : 0;
        const lx = centerX + t * span;
        const ly = baseY + (i % 2 === 0 ? 34 : 72);
        placements.push({ item, r, lx, ly, pw, ph, kind: 'vertical-curve', dirY: -1 });
      }
    } else {
      for (let i = 0; i < leftItems.length; i++) {
        const item = leftItems[i];
        const r = item.rect;
        const pw = item.pill.offsetWidth || 56;
        const ph = item.pill.offsetHeight || 22;
        if (i === 0) {
          placements.push({ item, r, lx: Math.max(12 + pw * 0.5, r.cx + 4), ly: r.bottom + 32, pw, ph, kind: 'straight' });
        } else if (i === 1) {
          placements.push({ item, r, lx: r.right + 16 + pw * 0.5, ly: r.bottom + 64, pw, ph, kind: 'straight' });
        } else {
          placements.push({ item, r, lx: r.right + 26 + pw * 0.5, ly: r.bottom + 94, pw, ph, kind: 'straight' });
        }
      }

      for (let i = 0; i < rightItems.length; i++) {
        const item = rightItems[i];
        const r = item.rect;
        const pw = item.pill.offsetWidth || 48;
        const ph = item.pill.offsetHeight || 22;
        placements.push({ item, r, lx: Math.min(vw - 12 - pw * 0.5, r.cx - 4), ly: r.bottom + 32, pw, ph, kind: 'straight' });
      }

      for (let i = 0; i < weatherItems.length; i++) {
        const item = weatherItems[i];
        const r = item.rect;
        const pw = item.pill.offsetWidth || 46;
        const ph = item.pill.offsetHeight || 22;
        if (vw - r.right >= pw + 12) {
          placements.push({ item, r, lx: r.right + 8 + pw * 0.5, ly: r.cy, pw, ph, kind: 'none' });
        } else {
          placements.push({ item, r, lx: r.cx, ly: r.top - 16, pw, ph, kind: 'none' });
        }
      }

      const topY = Math.min(modeSliderRect ? modeSliderRect.top : vh, sliderRect ? sliderRect.top : vh);
      const count = modeItems.length;
      for (let i = 0; i < count; i++) {
        const item = modeItems[i];
        const r = item.rect;
        const pw = item.pill.offsetWidth || 68;
        const ph = item.pill.offsetHeight || 22;
        const t = count > 1 ? i / (count - 1) : 0.5;
        const rawLx = vw * (0.14 + t * 0.72);
        const lx = clamp(rawLx, 14 + pw * 0.5, vw - 14 - pw * 0.5);
        const ly = topY - (i % 2 === 0 ? 34 : 70);
        placements.push({ item, r, lx, ly, pw, ph, kind: 'vertical-curve', dirY: 1 });
      }
    }

    svgEl.setAttribute('viewBox', `0 0 ${vw} ${vh}`);
    for (let i = 0; i < placements.length; i++) {
      const p = placements[i];
      const cx = clamp(p.lx, 10 + p.pw * 0.5, vw - 10 - p.pw * 0.5);
      const cy = clamp(p.ly, 10 + p.ph * 0.5, vh - 10 - p.ph * 0.5);
      p.item.pill.style.left = `${cx}px`;
      p.item.pill.style.top = `${cy}px`;

      const pathEl = p.item.path;
      if (p.kind === 'none') {
        pathEl.style.display = 'none';
        continue;
      }
      pathEl.style.display = '';
      pathEl.setAttribute('marker-end', 'url(#ui-helper-arrow)');

      const tx = p.r.cx;
      const ty = p.r.cy;
      const pillHalfW = p.pw * 0.5 + PILL_GAP;
      const pillHalfH = p.ph * 0.5 + PILL_GAP;
      const iconHalfW = p.r.width * 0.5 + 3;
      const iconHalfH = p.r.height * 0.5 + 4;

      const drawStraight = () => {
        const dx = tx - cx;
        const dy = ty - cy;
        const dist = Math.hypot(dx, dy) || 1;
        const ux = dx / dist;
        const uy = dy / dist;
        const sDist = boxExitDist(pillHalfW, pillHalfH, ux, uy);
        const tDist = boxExitDist(iconHalfW, iconHalfH, ux, uy);
        const sx = cx + ux * sDist;
        const sy = cy + uy * sDist;
        const tipX = tx - ux * tDist;
        const tipY = ty - uy * tDist;
        const span = Math.hypot(tipX - sx, tipY - sy);
        const pull = span > HEAD_LEN + 2 ? HEAD_LEN : 0;
        const ex = tipX - ux * pull;
        const ey = tipY - uy * pull;
        pathEl.setAttribute('d', `M ${sx.toFixed(1)} ${sy.toFixed(1)} L ${ex.toFixed(1)} ${ey.toFixed(1)}`);
      };

      if (p.kind === 'vertical-curve' && Math.abs(tx - cx) > 6) {
        const p0x = cx;
        const p0y = cy + p.dirY * (p.ph * 0.5);
        const qx = p0x + (tx - p0x) * 0.72;
        const qy = p0y + (ty - p0y) * 0.32;
        const t0 = findPillExitT(p0x, p0y, qx, qy, tx, ty, cx, cy, pillHalfW, pillHalfH);
        const mt0 = 1 - t0;
        const sx = mt0 * mt0 * p0x + 2 * mt0 * t0 * qx + t0 * t0 * tx;
        const sy = mt0 * mt0 * p0y + 2 * mt0 * t0 * qy + t0 * t0 * ty;
        const q1x = qx + (tx - qx) * t0;
        const q1y = qy + (ty - qy) * t0;

        const adx = tx - q1x;
        const ady = ty - q1y;
        const alen = Math.hypot(adx, ady) || 1;
        const ux = adx / alen;
        const uy = ady / alen;
        const tDist = boxExitDist(iconHalfW, iconHalfH, ux, uy);

        if (alen > tDist + HEAD_LEN + 4) {
          const ex = tx - ux * (tDist + HEAD_LEN);
          const ey = ty - uy * (tDist + HEAD_LEN);
          pathEl.setAttribute('d', `M ${sx.toFixed(1)} ${sy.toFixed(1)} Q ${q1x.toFixed(1)} ${q1y.toFixed(1)} ${ex.toFixed(1)} ${ey.toFixed(1)}`);
        } else {
          drawStraight();
        }
      } else {
        drawStraight();
      }
    }
  }

  function onResize() {
    if (!done && overlay) {
      layout();
    }
  }

  function buildAndShow() {
    if (done || isBlocked?.()) {
      done = true;
      cleanupListeners();
      return;
    }

    overlay = document.createElement('div');
    overlay.id = 'ui-helper-overlay';
    overlay.setAttribute('aria-hidden', 'true');

    svgEl = document.createElementNS(SVG_NS, 'svg');
    svgEl.setAttribute('class', 'ui-helper-svg');

    const defs = document.createElementNS(SVG_NS, 'defs');
    const marker = document.createElementNS(SVG_NS, 'marker');
    marker.setAttribute('id', 'ui-helper-arrow');
    marker.setAttribute('markerUnits', 'userSpaceOnUse');
    marker.setAttribute('markerWidth', '8');
    marker.setAttribute('markerHeight', '8');
    marker.setAttribute('refX', '0.6');
    marker.setAttribute('refY', '4');
    marker.setAttribute('orient', 'auto');
    const poly = document.createElementNS(SVG_NS, 'polygon');
    poly.setAttribute('points', '0 1.2, 7.2 4, 0 6.8');
    poly.setAttribute('class', 'ui-helper-arrow-head');
    marker.appendChild(poly);
    defs.appendChild(marker);
    svgEl.appendChild(defs);
    overlay.appendChild(svgEl);

    items = TARGETS.map((def) => {
      const path = document.createElementNS(SVG_NS, 'path');
      path.setAttribute('class', 'ui-helper-arrow-path');
      svgEl.appendChild(path);

      const pill = document.createElement('span');
      pill.className = 'ui-helper-pill';
      pill.textContent = def.label;
      overlay.appendChild(pill);

      return { def, path, pill, rect: null };
    });

    document.body.appendChild(overlay);
    layout();
    window.addEventListener('resize', onResize, { passive: true });
    requestAnimationFrame(() => {
      if (!done && overlay) {
        overlay.classList.add('is-visible');
      }
    });
  }

  window.addEventListener('pointerdown', onUserEvent, { capture: true, passive: true });
  window.addEventListener('pointermove', onPointerMove, { capture: true, passive: true });
  window.addEventListener('wheel', onUserEvent, { capture: true, passive: true });
  window.addEventListener('keydown', onUserEvent, { capture: true, passive: true });

  delayTimer = window.setTimeout(buildAndShow, delayMs);

  return {
    dismiss: () => {
      window.clearTimeout(removeTimer);
      dismiss();
    },
  };
}
