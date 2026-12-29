import './editor.css';

/**
 * Displays the fullscreen split-screen editor chooser (`houses` vs `popups`).
 * Resolves with the chosen editor kind (or `null` if cancelled when `allowCancel` is true)
 * before any editor-specific JS/libs are loaded.
 */
export function showEditorChooser({ allowCancel = false, signal = null } = {}) {
  return new Promise((resolve) => {
    if (signal?.aborted) {
      resolve(null);
      return;
    }
    const header = document.createElement('div');
    header.className = 'editor-chooser-header';
    header.innerHTML = `
      <span class="editor-chooser-brand">Trostian Diorama Editor</span>
      <a class="editor-chooser-back" href="./">Back to Diorama</a>
    `;
    const backLink = header.querySelector('.editor-chooser-back');

    const root = document.createElement('div');
    root.className = 'editor-chooser';
    root.setAttribute('role', 'dialog');
    root.setAttribute('aria-label', 'Choose Editor Mode');

    const housesBtn = document.createElement('button');
    housesBtn.type = 'button';
    housesBtn.className = 'editor-choice editor-choice-houses';
    housesBtn.innerHTML = `
      <div class="editor-choice-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M3 10.5L12 3l9 7.5" />
          <path d="M5 9.5V20a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V9.5" />
          <path d="M9.5 21v-6h5v6" />
        </svg>
      </div>
      <div class="editor-choice-title">Houses &amp; Lifts Editor</div>
      <p class="editor-choice-desc">
        Place and edit 3D huts and ski lift pylons on the mountain, then export <code>houses.json</code> and <code>lifts_sim.json</code>.
      </p>
      <span class="editor-choice-cta">Open Houses &amp; Lifts Editor</span>
    `;

    const popupsBtn = document.createElement('button');
    popupsBtn.type = 'button';
    popupsBtn.className = 'editor-choice editor-choice-popups';
    popupsBtn.innerHTML = `
      <div class="editor-choice-icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
          <path d="M21 12a8 8 0 0 1-8 8H5l-2 2 1-4.5A8 8 0 1 1 21 12z" />
          <line x1="8.5" y1="10" x2="15.5" y2="10" />
          <line x1="8.5" y1="14" x2="13.5" y2="14" />
        </svg>
      </div>
      <div class="editor-choice-title">Popups Editor</div>
      <p class="editor-choice-desc">
        Right-click houses, lifts, or terrain to edit rich HTML info popups with live preview and export <code>info_bubbles.json</code>.
      </p>
      <span class="editor-choice-cta">Open Popups Editor</span>
    `;

    root.appendChild(housesBtn);
    root.appendChild(popupsBtn);
    document.body.appendChild(root);
    document.body.appendChild(header);

    let chosen = false;
    const onAbort = () => choose(null, { immediate: true });
    const onKeyDown = (e) => {
      if (allowCancel && e.key === 'Escape') {
        e.preventDefault();
        e.stopImmediatePropagation();
        choose(null);
      }
    };
    const choose = (kind, { immediate = false } = {}) => {
      if (chosen) return;
      chosen = true;
      window.removeEventListener('keydown', onKeyDown, true);
      if (signal) signal.removeEventListener('abort', onAbort);
      header.remove();
      if (immediate) {
        root.remove();
        resolve(kind);
        return;
      }
      root.classList.add('is-leaving');
      window.setTimeout(() => {
        root.remove();
        resolve(kind);
      }, 220);
    };

    if (signal) {
      signal.addEventListener('abort', onAbort, { once: true });
    }
    if (allowCancel && backLink) {
      backLink.addEventListener('click', (e) => {
        e.preventDefault();
        choose(null);
      });
    }
    window.addEventListener('keydown', onKeyDown, true);

    housesBtn.addEventListener('click', () => choose('houses'));
    popupsBtn.addEventListener('click', () => choose('popups'));
  });
}
