/**
 * Shows a non-interactive touch/mouse drag hint on a repeating interval
 * until the user performs a drag motion, then stops the timer and removes the element.
 */
export function startDragHint({
  domElement,
  isBlocked,
  initialDelayMs = 1000,
  repeatIntervalMs = 6000,
  durationMs = 2100,
}) {
  const el = document.getElementById('drag-hint');
  if (!el || !domElement) return;

  let done = false;
  let initialTimer = 0;
  let repeatTimer = 0;
  let endTimer = 0;
  let activeId = null;
  let downX = 0;
  let downY = 0;

  function cleanupListeners() {
    domElement.removeEventListener('pointerdown', onPointerDown);
    domElement.removeEventListener('pointermove', onPointerMove);
    domElement.removeEventListener('pointerup', onPointerUp);
    domElement.removeEventListener('pointercancel', onPointerUp);
  }

  function dismiss() {
    if (done) return;
    done = true;
    window.clearTimeout(initialTimer);
    window.clearInterval(repeatTimer);
    window.clearTimeout(endTimer);
    cleanupListeners();
    if (el.classList.contains('is-playing')) {
      el.classList.add('is-dismissed');
      window.setTimeout(() => el.remove(), 280);
    } else {
      el.remove();
    }
  }

  function playOnce() {
    if (done || isBlocked?.()) return;
    window.clearTimeout(endTimer);
    el.classList.remove('is-playing', 'is-dismissed');
    void el.offsetWidth;
    el.classList.add('is-playing');
    endTimer = window.setTimeout(() => {
      if (!done) {
        el.classList.remove('is-playing', 'is-dismissed');
      }
    }, durationMs + 100);
  }

  function onPointerDown(e) {
    if (done) return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    activeId = e.pointerId;
    downX = e.clientX;
    downY = e.clientY;
  }

  function onPointerMove(e) {
    if (done || e.pointerId !== activeId) return;
    if (Math.hypot(e.clientX - downX, e.clientY - downY) >= 6) {
      dismiss();
    }
  }

  function onPointerUp(e) {
    if (e.pointerId === activeId) {
      activeId = null;
    }
  }

  domElement.addEventListener('pointerdown', onPointerDown, { passive: true });
  domElement.addEventListener('pointermove', onPointerMove, { passive: true });
  domElement.addEventListener('pointerup', onPointerUp, { passive: true });
  domElement.addEventListener('pointercancel', onPointerUp, { passive: true });

  initialTimer = window.setTimeout(() => {
    if (done) return;
    playOnce();
    repeatTimer = window.setInterval(playOnce, repeatIntervalMs);
  }, initialDelayMs);
}
