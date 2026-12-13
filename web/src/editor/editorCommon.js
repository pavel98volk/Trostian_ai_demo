import { createWoodCloseSvg } from '../infoBubbles.js';

export function isTypingInEditable(target = document.activeElement) {
  return Boolean(target?.closest?.('input, textarea, select, [contenteditable="true"], .ql-editor'));
}

/**
 * Generates a schema-valid unique slug ID matching `^[a-z0-9][a-z0-9_-]*$`.
 */
export function slugifyId(base, existingIds) {
  let clean = String(base || 'item')
    .toLowerCase()
    .replace(/[^a-z0-9_-]+/g, '_')
    .replace(/^[^a-z0-9]+/, '');
  if (!clean) clean = 'item';
  if (!existingIds || !existingIds.has(clean)) return clean;

  let n = 1;
  while (existingIds.has(`${clean}_${n}`)) {
    n++;
  }
  return `${clean}_${n}`;
}

export function downloadJsonFile(filename, data) {
  const json = `${JSON.stringify(data, null, 2)}\n`;
  const blob = new Blob([json], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/**
 * Replaces the HUD aperture (`#dof-toggle-btn`) icon with an `'i'` instructions button.
 */
export function replaceApertureWithInfoButton() {
  const btn = document.getElementById('dof-toggle-btn');
  if (!btn) return null;
  btn.setAttribute('aria-label', 'Editor Instructions');
  btn.setAttribute('title', 'Editor Instructions');
  btn.removeAttribute('aria-pressed');
  btn.classList.remove('is-active');
  btn.innerHTML = `
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <line x1="12" y1="11" x2="12" y2="16" />
      <circle cx="12" cy="7.5" r="0.7" fill="currentColor" stroke="none" />
    </svg>
  `;
  return btn;
}

export function createEditorContextMenu() {
  const menuEl = document.createElement('div');
  menuEl.className = 'editor-ctx-menu';
  menuEl.setAttribute('role', 'menu');
  document.body.appendChild(menuEl);

  let openState = false;

  function close() {
    if (!openState) return;
    openState = false;
    menuEl.classList.remove('is-open');
    menuEl.innerHTML = '';
  }

  function open(clientX, clientY, items, headerText = '') {
    menuEl.innerHTML = '';
    if (headerText) {
      const hdr = document.createElement('div');
      hdr.className = 'editor-ctx-header';
      hdr.textContent = headerText;
      menuEl.appendChild(hdr);
    }

    for (const item of items) {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = item.danger ? 'editor-ctx-item is-danger' : 'editor-ctx-item';
      btn.setAttribute('role', 'menuitem');
      btn.textContent = item.label;
      btn.addEventListener('pointerdown', (e) => e.stopPropagation());
      btn.addEventListener('click', (e) => {
        e.stopPropagation();
        close();
        item.onClick?.();
      });
      menuEl.appendChild(btn);
    }

    menuEl.classList.add('is-open');
    openState = true;

    const w = Math.max(menuEl.offsetWidth || 185, 175);
    const h = Math.max(menuEl.offsetHeight || 84, 48);
    const left = Math.min(clientX, window.innerWidth - w - 8);
    const top = Math.min(clientY, window.innerHeight - h - 8);
    menuEl.style.left = `${Math.max(8, left)}px`;
    menuEl.style.top = `${Math.max(8, top)}px`;
  }

  const onDocPointerDown = (e) => {
    if (openState && !menuEl.contains(e.target)) {
      close();
    }
  };
  const onDocKeyDown = (e) => {
    if (e.key === 'Escape' && openState) {
      close();
    }
  };

  window.addEventListener('pointerdown', onDocPointerDown);
  window.addEventListener('keydown', onDocKeyDown);

  return {
    open,
    close,
    isOpen: () => openState,
    destroy() {
      close();
      window.removeEventListener('pointerdown', onDocPointerDown);
      window.removeEventListener('keydown', onDocKeyDown);
      menuEl.remove();
    },
  };
}

export function createInstructionsModal({ title, intro, items }) {
  const backdrop = document.createElement('div');
  backdrop.className = 'editor-help-backdrop';

  const modal = document.createElement('div');
  modal.className = 'editor-help-modal';
  modal.setAttribute('role', 'dialog');
  modal.setAttribute('aria-modal', 'true');

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'info-modal-close';
  closeBtn.setAttribute('aria-label', 'Close instructions');
  closeBtn.appendChild(createWoodCloseSvg(44));

  const titleEl = document.createElement('h2');
  titleEl.className = 'editor-help-title';
  titleEl.textContent = title;

  const introEl = document.createElement('p');
  introEl.className = 'editor-help-intro';
  introEl.textContent = intro;

  const listEl = document.createElement('ul');
  listEl.className = 'editor-help-list';
  for (const htmlText of items) {
    const li = document.createElement('li');
    li.innerHTML = htmlText;
    listEl.appendChild(li);
  }

  modal.appendChild(closeBtn);
  modal.appendChild(titleEl);
  modal.appendChild(introEl);
  modal.appendChild(listEl);
  backdrop.appendChild(modal);
  document.body.appendChild(backdrop);

  let isOpenState = false;
  let pointerDownBackdrop = false;

  function close() {
    if (!isOpenState) return;
    isOpenState = false;
    backdrop.classList.remove('is-open');
    document.getElementById('dof-toggle-btn')?.classList.remove('is-active');
  }

  function open() {
    isOpenState = true;
    backdrop.classList.add('is-open');
    document.getElementById('dof-toggle-btn')?.classList.add('is-active');
  }

  function toggle() {
    if (isOpenState) close();
    else open();
  }

  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    close();
  });
  backdrop.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    pointerDownBackdrop = e.target === backdrop;
  });
  backdrop.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.target === backdrop && pointerDownBackdrop) close();
    pointerDownBackdrop = false;
  });
  modal.addEventListener('pointerdown', (e) => e.stopPropagation());
  modal.addEventListener('click', (e) => e.stopPropagation());

  const onKeyDown = (e) => {
    if (e.key === 'Escape' && isOpenState) {
      e.preventDefault();
      e.stopImmediatePropagation();
      close();
    }
  };
  window.addEventListener('keydown', onKeyDown, true);

  return {
    open,
    close,
    toggle,
    isOpen: () => isOpenState,
    destroy() {
      window.removeEventListener('keydown', onKeyDown, true);
      backdrop.remove();
    },
  };
}

export function createEditorToolbar({ modeName, kind, exportLabel, onExport, onSwitchEditor, extraEl = null }) {
  const bar = document.createElement('div');
  bar.className = 'editor-toolbar';

  const pill = document.createElement('span');
  pill.className = `editor-mode-pill is-${kind}`;
  pill.textContent = modeName;
  bar.appendChild(pill);

  if (extraEl) {
    bar.appendChild(extraEl);
  }

  const exportBtn = document.createElement('button');
  exportBtn.type = 'button';
  exportBtn.className = kind === 'houses' ? 'editor-btn is-amber' : 'editor-btn is-primary';
  exportBtn.textContent = exportLabel;
  exportBtn.addEventListener('click', onExport);
  bar.appendChild(exportBtn);

  const switchBtn = document.createElement('button');
  switchBtn.type = 'button';
  switchBtn.className = 'editor-btn';
  switchBtn.textContent = 'Switch Editor';
  switchBtn.addEventListener('click', onSwitchEditor);
  bar.appendChild(switchBtn);

  bar.addEventListener('pointerdown', (e) => e.stopPropagation());
  bar.addEventListener('pointerup', (e) => e.stopPropagation());
  document.body.appendChild(bar);

  return {
    el: bar,
    destroy() {
      bar.remove();
    },
  };
}
