import './fpv.css';

/**
 * Displays a compact centered split left/right input chooser modal (not fullscreen)
 * over the paused diorama.
 * Resolves to `'keyboard'`, `'joystick'`, `'controller'`, or `null` if cancelled.
 */
export function showFpvInputChooser({ allowCancel = true, isMobile = false, signal = null } = {}) {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve(null);
      return;
    }

    const backdrop = document.createElement('div');
    backdrop.className = 'fpv-modal-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', 'Choose FPV Control Method');

    const primaryChoice = isMobile ? 'joystick' : 'keyboard';
    const primaryCardHtml = isMobile
      ? `
        <button type="button" class="fpv-choice fpv-choice-kb fpv-choice-joy" data-choice="joystick">
          <div class="fpv-choice-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <circle cx="7" cy="12" r="4.5" />
              <circle cx="7" cy="12" r="1.4" fill="currentColor" stroke="none" />
              <line x1="7" y1="8.7" x2="7" y2="9.7" />
              <line x1="7" y1="14.3" x2="7" y2="15.3" />
              <line x1="3.7" y1="12" x2="4.7" y2="12" />
              <line x1="9.3" y1="12" x2="10.3" y2="12" />
              <circle cx="17" cy="12" r="4.5" />
              <circle cx="17" cy="12" r="1.4" fill="currentColor" stroke="none" />
              <line x1="17" y1="8.7" x2="17" y2="9.7" />
              <line x1="17" y1="14.3" x2="17" y2="15.3" />
              <line x1="13.7" y1="12" x2="14.7" y2="12" />
              <line x1="19.3" y1="12" x2="20.3" y2="12" />
            </svg>
          </div>
          <div class="fpv-choice-title">Touch Joysticks</div>
          <p class="fpv-choice-desc">Dual on-screen sticks · Instant flight in Hold, Angle &amp; Acro modes.</p>
          <span class="fpv-choice-cta">Fly with Joysticks</span>
        </button>`
      : `
        <button type="button" class="fpv-choice fpv-choice-kb" data-choice="keyboard">
          <div class="fpv-choice-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <rect x="2" y="5" width="20" height="14" rx="2.5" />
              <line x1="6" y1="9" x2="6.01" y2="9" />
              <line x1="10" y1="9" x2="10.01" y2="9" />
              <line x1="14" y1="9" x2="14.01" y2="9" />
              <line x1="18" y1="9" x2="18.01" y2="9" />
              <line x1="7" y1="13" x2="7.01" y2="13" />
              <line x1="11" y1="13" x2="11.01" y2="13" />
              <line x1="15" y1="13" x2="15.01" y2="13" />
              <line x1="7" y1="16" x2="17" y2="16" />
            </svg>
          </div>
          <div class="fpv-choice-title">Keyboard</div>
          <p class="fpv-choice-desc">WASD + Arrows / Space · Instant flight in Hold, Angle &amp; Acro modes.</p>
          <span class="fpv-choice-cta">Fly with Keyboard</span>
        </button>`;

    const card = document.createElement('div');
    card.className = 'fpv-chooser';
    card.innerHTML = `
      <div class="fpv-chooser-header">
        <div class="fpv-chooser-title-wrap">
          <span class="fpv-chooser-eyebrow">FPV Drone Mode</span>
          <h2 class="fpv-chooser-heading">Choose your controls</h2>
        </div>
        ${allowCancel ? '<button type="button" class="fpv-modal-close" aria-label="Exit FPV Drone" title="Exit FPV">&times;</button>' : ''}
      </div>
      <div class="fpv-chooser-split">
        ${primaryCardHtml}

        <button type="button" class="fpv-choice fpv-choice-pad" data-choice="controller">
          <div class="fpv-choice-icon" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
              <path d="M6 11h4M8 9v4" />
              <line x1="15" y1="12" x2="15.01" y2="12" />
              <line x1="18" y1="10" x2="18.01" y2="10" />
              <path d="M17.32 5H6.68a4 4 0 0 0-3.978 3.59l-.687 6.536a3.5 3.5 0 0 0 6.135 2.662l1.62-1.788h4.46l1.62 1.788a3.5 3.5 0 0 0 6.135-2.662l-.687-6.536A4 4 0 0 0 17.32 5z" />
            </svg>
          </div>
          <div class="fpv-choice-title">Controller</div>
          <p class="fpv-choice-desc">Gamepad or RC controller (USB / Wireless) · Guided axis setup.</p>
          <span class="fpv-choice-cta">Configure Controller</span>
        </button>
      </div>
    `;

    backdrop.appendChild(card);
    document.body.appendChild(backdrop);

    let done = false;
    const closeBtn = card.querySelector('.fpv-modal-close');
    const primaryBtn = card.querySelector(`[data-choice="${primaryChoice}"]`);
    const padBtn = card.querySelector('[data-choice="controller"]');

    const onAbort = () => finish(null, { immediate: true });
    const onKeyDown = (e) => {
      if (allowCancel && e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        finish(null);
      }
    };

    function finish(choice, { immediate = false } = {}) {
      if (done) return;
      done = true;
      window.removeEventListener('keydown', onKeyDown, true);
      if (signal) signal.removeEventListener('abort', onAbort);
      if (immediate) {
        backdrop.remove();
        resolve(choice);
        return;
      }
      backdrop.classList.add('is-leaving');
      window.setTimeout(() => {
        backdrop.remove();
        resolve(choice);
      }, 180);
    }

    if (signal) signal.addEventListener('abort', onAbort, { once: true });
    window.addEventListener('keydown', onKeyDown, true);

    if (closeBtn) {
      closeBtn.addEventListener('click', () => finish(null));
    }
    primaryBtn?.addEventListener('click', () => finish(primaryChoice));
    padBtn?.addEventListener('click', () => finish('controller'));

    // Slight entrance animation
    requestAnimationFrame(() => backdrop.classList.add('is-visible'));
  });
}
