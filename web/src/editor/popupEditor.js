import * as THREE from 'three';
import Quill from 'quill';
import 'quill/dist/quill.snow.css';
import './editor.css';
import { createWoodBadgeSvg, createWoodCloseSvg } from '../infoBubbles.js';
import { registerConfiguredBubbles, sanitizeBubbleHtml } from '../infoBubblesConfig.js';
import {
  createEditorContextMenu,
  createEditorToolbar,
  createInstructionsModal,
  downloadJsonFile,
  isTypingInEditable,
  replaceApertureWithInfoButton,
  slugifyId,
} from './editorCommon.js';

const BADGE_TYPES = ['sleep', 'food', 'pass', 'equipment', 'snowmobile'];
const LOCALES = ['uk', 'en'];

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

/**
 * Normalizes Quill 2.x HTML into clean semantic HTML compatible with `sanitizeBubbleHtml`.
 * Specifically converts `<ol><li data-list="bullet">` blocks into `<ul><li>...</li></ul>`,
 * removes `.ql-ui` helper spans, and strips `ql-*` classes.
 */
export function normalizeQuillHtml(rawHtml) {
  if (!rawHtml || typeof rawHtml !== 'string') return '';
  const doc = new DOMParser().parseFromString(rawHtml, 'text/html');
  const body = doc.body;

  for (const uiSpan of body.querySelectorAll('.ql-ui')) {
    uiSpan.remove();
  }

  for (const ol of Array.from(body.querySelectorAll('ol'))) {
    const children = Array.from(ol.children);
    const hasTypedItems = children.some((c) => c.tagName === 'LI' && c.hasAttribute('data-list'));
    if (!hasTypedItems) continue;

    const frag = doc.createDocumentFragment();
    let curList = null;
    let curTag = null;

    for (const child of children) {
      if (child.tagName !== 'LI') {
        curList = null;
        curTag = null;
        frag.appendChild(child);
        continue;
      }
      const listType = child.getAttribute('data-list') === 'bullet' ? 'UL' : 'OL';
      child.removeAttribute('data-list');
      if (!curList || curTag !== listType) {
        curList = doc.createElement(listType.toLowerCase());
        curTag = listType;
        frag.appendChild(curList);
      }
      curList.appendChild(child);
    }
    ol.replaceWith(frag);
  }

  for (const el of body.querySelectorAll('[class]')) {
    const kept = Array.from(el.classList).filter((c) => !c.startsWith('ql-'));
    if (kept.length > 0) {
      el.setAttribute('class', kept.join(' '));
    } else {
      el.removeAttribute('class');
    }
  }

  while (body.lastElementChild) {
    const last = body.lastElementChild;
    const isBlankP =
      last.tagName === 'P' &&
      !last.querySelector('img, hr') &&
      last.textContent.replace(/\u00a0/g, '').trim() === '';
    if (!isBlankP) break;
    last.remove();
  }

  return body.innerHTML.trim();
}

export function sanitizeBubbleForSchema(raw, defaultLocale = 'uk') {
  const out = {
    id: raw.id,
    type: raw.type,
  };

  if (raw.type === 'house') {
    out.houseId = raw.houseId;
  } else if (raw.type === 'lift') {
    out.liftId = raw.liftId;
  } else if (raw.type === 'object') {
    if (raw.objectId) out.objectId = raw.objectId;
    else if (Array.isArray(raw.pos)) out.pos = [round2(raw.pos[0]), round2(raw.pos[1])];
  }

  const cleanName = {};
  for (const [loc, val] of Object.entries(raw.name || {})) {
    const trimmed = String(val || '').trim();
    if (trimmed.length > 0) cleanName[loc] = trimmed;
  }
  if (Object.keys(cleanName).length === 0) {
    cleanName[defaultLocale] = raw.id;
  }
  out.name = cleanName;

  const cleanDesc = {};
  for (const [loc, val] of Object.entries(raw.description || {})) {
    if (typeof val === 'string') cleanDesc[loc] = val;
  }
  if (Object.keys(cleanDesc).length === 0) {
    cleanDesc[defaultLocale] = '';
  }
  out.description = cleanDesc;

  if (raw.type === 'house' && Array.isArray(raw.badges) && raw.badges.length > 0) {
    out.badges = Array.from(new Set(raw.badges.filter((b) => BADGE_TYPES.includes(b))));
  }
  if (Number.isFinite(raw.heightOffset) && Math.abs(raw.heightOffset) > 0.001) {
    out.heightOffset = round2(raw.heightOffset);
  }
  if (Array.isArray(raw.anchorOffset) && raw.anchorOffset.length === 3) {
    out.anchorOffset = raw.anchorOffset.map(round2);
  }
  if (Number.isFinite(raw.maxDistance) && raw.maxDistance > 0) {
    out.maxDistance = round2(raw.maxDistance);
  }
  if (raw.initiallyOpen === false) {
    out.initiallyOpen = false;
  }
  if (raw.showInMapMode !== undefined) {
    const defMap = raw.type === 'house';
    if (Boolean(raw.showInMapMode) !== defMap) {
      out.showInMapMode = Boolean(raw.showInMapMode);
    }
  }
  if (Array.isArray(raw.avoidLiftIds) && raw.avoidLiftIds.length > 0) {
    out.avoidLiftIds = Array.from(new Set(raw.avoidLiftIds));
  }
  if (Number.isInteger(raw.seed)) {
    out.seed = raw.seed;
  }
  if (raw.disabled) {
    out.disabled = true;
  }

  return out;
}

export function initPopupEditor({
  camera,
  renderer,
  terrainCtrl,
  editableHouses,
  infoBubbles,
  infoBubblesConfig,
  landmarksData,
  liftsData,
  liftsCtrl,
  sampleTerrainY,
  hud,
  isExternalModalOpen,
  onSwitchEditor,
}) {
  replaceApertureWithInfoButton();

  const workingConfig = structuredClone(
    infoBubblesConfig || { version: 1, defaultLocale: 'uk', bubbles: [] }
  );
  if (!Array.isArray(workingConfig.bubbles)) workingConfig.bubbles = [];

  const ctxMenu = createEditorContextMenu();
  const helpModal = createInstructionsModal({
    title: 'Popups Editor — Instructions',
    intro: 'Create, edit, preview, and export localized HTML info popups for houses, lifts, and terrain objects.',
    items: [
      '<strong>Right-click any house, lift pole, terrain spot, or existing bubble</strong> to add, edit, or delete its popup.',
      'Editing opens directly inside the final display popup with a rich HTML editor (<span class="editor-help-kbd">UK</span> / <span class="editor-help-kbd">EN</span> tabs).',
      'Use the <span class="editor-help-kbd">Edit</span> / <span class="editor-help-kbd">Preview</span> toggle at the bottom center of the screen to preview the exact visitor popup.',
      'Click <span class="editor-help-kbd">Finish</span> in the bottom-right of the popup to save changes, or <span class="editor-help-kbd">X</span> in the top-right to cancel.',
      'Click <strong>Export info_bubbles.json</strong> in the bottom-left toolbar to download the updated config.',
    ],
  });

  let dirty = false;
  let editorOpen = false;
  let editorMode = 'edit'; // 'edit' | 'preview'
  let activeLang = infoBubbles.getLocale?.() === 'en' ? 'en' : 'uk';
  let draft = null;
  let editingExistingIdx = -1;

  function rebuildLiveBubbles() {
    infoBubbles.clearAll();
    registerConfiguredBubbles({
      infoBubbles,
      bubblesConfig: workingConfig,
      housesById: editableHouses.getResolvedByIdMap(),
      landmarksData,
      liftsData,
      liftsCtrl,
      sampleTerrainY,
    });
  }

  // ── Popup Editor Modal DOM (reuses .info-modal-backdrop & .info-modal) ────
  const backdrop = document.createElement('div');
  backdrop.className = 'info-modal-backdrop';
  backdrop.style.display = 'none';

  const card = document.createElement('div');
  card.className = 'info-modal is-popup-editor';
  card.setAttribute('role', 'dialog');
  card.setAttribute('aria-modal', 'true');
  card.tabIndex = -1;

  const closeBtn = document.createElement('button');
  closeBtn.type = 'button';
  closeBtn.className = 'info-modal-close';
  closeBtn.setAttribute('aria-label', 'Cancel editing');
  closeBtn.title = 'Cancel (discard changes)';
  closeBtn.appendChild(createWoodCloseSvg(46));

  // Edit view elements
  const editWrap = document.createElement('div');
  editWrap.style.cssText = 'display:flex;flex-direction:column;flex:1 1 auto;min-height:0;';

  const editHeader = document.createElement('div');
  editHeader.className = 'popup-editor-header-bar';

  const topRow = document.createElement('div');
  topRow.className = 'popup-editor-top-row';

  const langTabs = document.createElement('div');
  langTabs.className = 'popup-lang-tabs';
  const langTabBtns = {};
  for (const loc of LOCALES) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'popup-lang-tab';
    b.textContent = loc.toUpperCase();
    b.addEventListener('click', () => switchEditLang(loc));
    langTabs.appendChild(b);
    langTabBtns[loc] = b;
  }

  const titleInput = document.createElement('input');
  titleInput.type = 'text';
  titleInput.className = 'popup-title-input';
  titleInput.placeholder = 'Popup title...';

  topRow.appendChild(langTabs);
  topRow.appendChild(titleInput);

  const badgeRow = document.createElement('div');
  badgeRow.className = 'popup-badge-bar';
  const badgeChipBtns = {};
  for (const badgeType of BADGE_TYPES) {
    const chip = document.createElement('button');
    chip.type = 'button';
    chip.className = 'popup-badge-chip';
    chip.appendChild(createWoodBadgeSvg(badgeType, 97, 22));
    const lbl = document.createElement('span');
    lbl.textContent = badgeType;
    chip.appendChild(lbl);
    chip.addEventListener('click', () => {
      if (!draft || draft.type !== 'house') return;
      const set = new Set(draft.badges || []);
      if (set.has(badgeType)) set.delete(badgeType);
      else set.add(badgeType);
      draft.badges = BADGE_TYPES.filter((t) => set.has(t));
      syncBadgeChips();
    });
    badgeRow.appendChild(chip);
    badgeChipBtns[badgeType] = chip;
  }

  const settingsToggleBtn = document.createElement('button');
  settingsToggleBtn.type = 'button';
  settingsToggleBtn.className = 'popup-settings-toggle';
  settingsToggleBtn.textContent = 'Settings ▾';
  badgeRow.appendChild(settingsToggleBtn);

  const settingsGrid = document.createElement('div');
  settingsGrid.className = 'popup-settings-grid';
  settingsGrid.innerHTML = `
    <label>ID <input id="pe-id" type="text" /></label>
    <label>Max Distance <input id="pe-maxdist" type="number" step="0.5" min="1" /></label>
    <label>Height Offset <input id="pe-hoff" type="number" step="0.1" /></label>
    <label class="popup-settings-check"><input id="pe-map" type="checkbox" /> Show in Map Mode</label>
    <label class="popup-settings-check"><input id="pe-init" type="checkbox" /> Initially Open</label>
  `;
  const idField = settingsGrid.querySelector('#pe-id');
  const maxDistField = settingsGrid.querySelector('#pe-maxdist');
  const hOffField = settingsGrid.querySelector('#pe-hoff');
  const mapCheck = settingsGrid.querySelector('#pe-map');
  const initCheck = settingsGrid.querySelector('#pe-init');

  settingsToggleBtn.addEventListener('click', () => {
    const open = settingsGrid.classList.toggle('is-open');
    settingsToggleBtn.textContent = open ? 'Settings ▴' : 'Settings ▾';
  });

  editHeader.appendChild(topRow);
  editHeader.appendChild(badgeRow);
  editHeader.appendChild(settingsGrid);

  const quillWrap = document.createElement('div');
  quillWrap.className = 'popup-quill-wrap';
  const quillHost = document.createElement('div');
  quillWrap.appendChild(quillHost);

  editWrap.appendChild(editHeader);
  editWrap.appendChild(quillWrap);

  // Preview view elements (exact final .info-modal structure)
  const previewWrap = document.createElement('div');
  previewWrap.style.cssText = 'display:none;flex-direction:column;flex:1 1 auto;min-height:0;';
  const previewHeader = document.createElement('div');
  previewHeader.className = 'info-modal-header';
  const previewBadges = document.createElement('div');
  previewBadges.className = 'info-modal-badges';
  const previewTitle = document.createElement('h2');
  previewTitle.className = 'info-modal-title';
  previewHeader.appendChild(previewBadges);
  previewHeader.appendChild(previewTitle);

  const previewBody = document.createElement('div');
  previewBody.className = 'info-modal-body';
  const previewContent = document.createElement('div');
  previewContent.className = 'info-modal-content';
  previewBody.appendChild(previewContent);
  previewWrap.appendChild(previewHeader);
  previewWrap.appendChild(previewBody);

  // Bottom-right Finish footer inside the popup
  const footer = document.createElement('div');
  footer.className = 'popup-editor-footer';
  const finishBtn = document.createElement('button');
  finishBtn.type = 'button';
  finishBtn.className = 'popup-finish-btn';
  finishBtn.textContent = 'Finish';
  footer.appendChild(finishBtn);

  card.appendChild(closeBtn);
  card.appendChild(editWrap);
  card.appendChild(previewWrap);
  card.appendChild(footer);
  backdrop.appendChild(card);
  document.body.appendChild(backdrop);

  // Center-bottom Edit / Preview toggle pill
  const modeToggle = document.createElement('div');
  modeToggle.className = 'popup-mode-toggle';
  const editModeBtn = document.createElement('button');
  editModeBtn.type = 'button';
  editModeBtn.className = 'popup-mode-btn is-active';
  editModeBtn.textContent = 'Edit';
  const previewModeBtn = document.createElement('button');
  previewModeBtn.type = 'button';
  previewModeBtn.className = 'popup-mode-btn';
  previewModeBtn.textContent = 'Preview';

  const previewLangSeg = document.createElement('div');
  previewLangSeg.className = 'editor-locale-seg';
  previewLangSeg.style.display = 'none';
  const prevLangBtns = {};
  for (const loc of LOCALES) {
    const lb = document.createElement('button');
    lb.type = 'button';
    lb.textContent = loc.toUpperCase();
    lb.addEventListener('click', () => {
      activeLang = loc;
      renderPreview();
    });
    previewLangSeg.appendChild(lb);
    prevLangBtns[loc] = lb;
  }

  modeToggle.appendChild(editModeBtn);
  modeToggle.appendChild(previewModeBtn);
  modeToggle.appendChild(previewLangSeg);
  modeToggle.addEventListener('pointerdown', (e) => e.stopPropagation());
  modeToggle.addEventListener('click', (e) => e.stopPropagation());
  document.body.appendChild(modeToggle);

  // Initialize Quill inside quillHost
  const quill = new Quill(quillHost, {
    theme: 'snow',
    placeholder: 'Write popup description...',
    modules: {
      toolbar: {
        container: [
          [{ header: [1, 2, 3, false] }],
          ['bold', 'italic', 'underline', 'strike', 'code'],
          [{ list: 'ordered' }, { list: 'bullet' }],
          ['blockquote', 'link', 'image'],
          ['clean'],
        ],
        handlers: {
          image() {
            const rawUrl = window.prompt('Enter image URL (https:// or http://):');
            if (!rawUrl) return;
            try {
              const parsed = new URL(rawUrl.trim());
              if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') {
                hud.showToast('Only http:// and https:// image URLs are allowed', 2500);
                return;
              }
              const range = quill.getSelection(true) || { index: quill.getLength(), length: 0 };
              quill.insertEmbed(range.index, 'image', parsed.toString(), 'user');
              quill.setSelection(range.index + 1, 0, 'silent');
            } catch {
              hud.showToast('Invalid image URL', 2200);
            }
          },
        },
      },
    },
  });

  function syncBadgeChips() {
    const isHouse = draft?.type === 'house';
    const active = new Set(draft?.badges || []);
    for (const badgeType of BADGE_TYPES) {
      const chip = badgeChipBtns[badgeType];
      chip.style.display = isHouse ? '' : 'none';
      chip.classList.toggle('is-active', active.has(badgeType));
    }
  }

  function flushCurrentEditInputs() {
    if (!draft) return;
    draft.name = draft.name || {};
    draft.name[activeLang] = titleInput.value;
    draft.description = draft.description || {};
    draft.description[activeLang] = normalizeQuillHtml(quill.root.innerHTML);

    draft.id = idField.value.trim() || draft.id;
    const md = parseFloat(maxDistField.value);
    if (Number.isFinite(md) && md > 0) draft.maxDistance = md;
    else delete draft.maxDistance;

    const ho = parseFloat(hOffField.value);
    if (Number.isFinite(ho) && Math.abs(ho) > 0.001) draft.heightOffset = ho;
    else delete draft.heightOffset;

    draft.showInMapMode = mapCheck.checked;
    draft.initiallyOpen = initCheck.checked;
  }

  function loadEditLangToControls() {
    if (!draft) return;
    for (const loc of LOCALES) {
      langTabBtns[loc].classList.toggle('is-active', loc === activeLang);
    }
    titleInput.value = draft.name?.[activeLang] || '';
    const html = draft.description?.[activeLang] || '';
    quill.setText('', 'silent');
    if (html) {
      quill.clipboard.dangerouslyPasteHTML(0, html, 'silent');
    }
  }

  function switchEditLang(nextLang) {
    if (!draft || nextLang === activeLang) return;
    flushCurrentEditInputs();
    activeLang = nextLang;
    loadEditLangToControls();
  }

  function renderPreview() {
    if (!draft) return;
    for (const loc of LOCALES) {
      prevLangBtns[loc].classList.toggle('is-active', loc === activeLang);
    }
    const titleStr =
      (draft.name?.[activeLang] || '').trim() ||
      (draft.name?.[activeLang === 'uk' ? 'en' : 'uk'] || '').trim() ||
      draft.id;
    previewTitle.textContent = titleStr;

    previewBadges.innerHTML = '';
    if (draft.type === 'house' && Array.isArray(draft.badges)) {
      draft.badges.forEach((b, i) => {
        previewBadges.appendChild(createWoodBadgeSvg(b, 131 + i * 19, 38));
      });
    }

    const html =
      draft.description?.[activeLang] ||
      draft.description?.[activeLang === 'uk' ? 'en' : 'uk'] ||
      '';
    previewContent.innerHTML = '';
    if (html) {
      previewContent.appendChild(sanitizeBubbleHtml(html));
    }
    previewContent.style.display = previewContent.childNodes.length ? '' : 'none';
    previewBody.scrollTop = 0;
  }

  function setModalMode(mode) {
    if (mode === 'preview' && editorMode === 'edit') {
      flushCurrentEditInputs();
    }
    editorMode = mode === 'preview' ? 'preview' : 'edit';
    const isPreview = editorMode === 'preview';

    editWrap.style.display = isPreview ? 'none' : 'flex';
    previewWrap.style.display = isPreview ? 'flex' : 'none';
    editModeBtn.classList.toggle('is-active', !isPreview);
    previewModeBtn.classList.toggle('is-active', isPreview);
    previewLangSeg.style.display = isPreview ? 'inline-flex' : 'none';

    if (isPreview) {
      renderPreview();
    } else {
      loadEditLangToControls();
    }
  }

  editModeBtn.addEventListener('click', () => setModalMode('edit'));
  previewModeBtn.addEventListener('click', () => setModalMode('preview'));

  function openPopupEditorModal(bubbleDraft, existingIdx = -1) {
    draft = structuredClone(bubbleDraft);
    editingExistingIdx = existingIdx;
    editorOpen = true;
    activeLang = infoBubbles.getLocale?.() === 'en' ? 'en' : 'uk';

    idField.value = draft.id || '';
    maxDistField.value = draft.maxDistance ?? '';
    hOffField.value = draft.heightOffset ?? '';
    mapCheck.checked = draft.showInMapMode !== undefined ? Boolean(draft.showInMapMode) : draft.type === 'house';
    initCheck.checked = draft.initiallyOpen !== undefined ? Boolean(draft.initiallyOpen) : true;
    settingsGrid.classList.remove('is-open');
    settingsToggleBtn.textContent = 'Settings ▾';

    syncBadgeChips();
    loadEditLangToControls();
    setModalMode('edit');

    backdrop.style.display = 'flex';
    backdrop.classList.remove('is-open');
    void card.offsetWidth;
    backdrop.classList.add('is-open');
    modeToggle.classList.add('is-open');
    document.body.classList.add('is-info-modal-open');
  }

  function closePopupEditorModal() {
    if (!editorOpen) return;
    editorOpen = false;
    draft = null;
    editingExistingIdx = -1;
    backdrop.classList.remove('is-open');
    backdrop.style.display = 'none';
    modeToggle.classList.remove('is-open');
    document.body.classList.remove('is-info-modal-open');
  }

  function commitPopupEditor() {
    if (!draft) return;
    if (editorMode === 'edit') {
      flushCurrentEditInputs();
    }

    const cleanId = draft.id.trim();
    if (!/^[a-z0-9][a-z0-9_-]*$/.test(cleanId)) {
      hud.showToast('Bubble ID must match lowercase a-z, 0-9, -, _', 2600);
      settingsGrid.classList.add('is-open');
      settingsToggleBtn.textContent = 'Settings ▴';
      setModalMode('edit');
      idField.focus();
      return;
    }

    const duplicate = workingConfig.bubbles.some((b, idx) => idx !== editingExistingIdx && b.id === cleanId);
    if (duplicate) {
      hud.showToast(`Bubble ID "${cleanId}" already exists`, 2600);
      settingsGrid.classList.add('is-open');
      settingsToggleBtn.textContent = 'Settings ▴';
      setModalMode('edit');
      idField.focus();
      return;
    }

    const hasName = LOCALES.some((l) => (draft.name?.[l] || '').trim().length > 0);
    if (!hasName) {
      hud.showToast('Please enter a popup title', 2400);
      setModalMode('edit');
      titleInput.focus();
      return;
    }

    const sanitized = sanitizeBubbleForSchema(draft, workingConfig.defaultLocale || 'uk');
    if (editingExistingIdx >= 0) {
      workingConfig.bubbles[editingExistingIdx] = sanitized;
    } else {
      workingConfig.bubbles.push(sanitized);
    }

    dirty = true;
    closePopupEditorModal();
    rebuildLiveBubbles();
    infoBubbles.open(sanitized.id);
    hud.showToast(`Saved popup "${sanitized.id}"`, 2000);
  }

  finishBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    commitPopupEditor();
  });
  closeBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closePopupEditorModal();
  });

  let pointerDownBackdrop = false;
  backdrop.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    pointerDownBackdrop = e.target === backdrop;
  });
  backdrop.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.target === backdrop && pointerDownBackdrop) {
      closePopupEditorModal();
    }
    pointerDownBackdrop = false;
  });
  card.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    pointerDownBackdrop = false;
  });
  card.addEventListener('click', (e) => e.stopPropagation());

  function deleteBubbleById(bubbleId) {
    const idx = workingConfig.bubbles.findIndex((b) => b.id === bubbleId);
    if (idx < 0) return;
    workingConfig.bubbles.splice(idx, 1);
    dirty = true;
    rebuildLiveBubbles();
    hud.showToast(`Deleted popup "${bubbleId}"`, 2000);
  }

  function editBubbleById(bubbleId) {
    const idx = workingConfig.bubbles.findIndex((b) => b.id === bubbleId);
    if (idx < 0) return;
    openPopupEditorModal(workingConfig.bubbles[idx], idx);
  }

  // Right-click directly on any rendered 2D info bubble or map badge
  infoBubbles.setOnBubbleContextMenu((bubbleId, e) => {
    if (editorOpen || helpModal.isOpen() || isExternalModalOpen?.()) return;
    hud.closeMenus();
    ctxMenu.open(
      e.clientX,
      e.clientY,
      [
        { label: 'Edit popup', onClick: () => editBubbleById(bubbleId) },
        { label: 'Delete popup', danger: true, onClick: () => deleteBubbleById(bubbleId) },
      ],
      bubbleId
    );
  });

  // ── 3D Raycast Right-Click (Houses, Lifts, Landmarks, Terrain) ────────────
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  const segPtRay = new THREE.Vector3();
  const segPtSeg = new THREE.Vector3();
  let rightDownX = 0;
  let rightDownY = 0;
  let isRightDown = false;

  const isAnyModalOpen = () =>
    editorOpen || helpModal.isOpen() || Boolean(isExternalModalOpen?.());

  function pickLiftAtRay(ray) {
    let bestLiftId = null;
    let bestCamDist = Infinity;
    const polesMap = liftsCtrl?.liftPolesById;
    if (!polesMap) return null;

    for (const [liftId, poles] of polesMap.entries()) {
      for (const pole of poles) {
        for (const seg of pole.segments || []) {
          const hitR = Math.max((seg.r || 0.13) * 2.2, 0.35);
          const distSq = ray.distanceSqToSegment(seg.a, seg.b, segPtRay, segPtSeg);
          if (distSq <= hitR * hitR) {
            const camD = camera.position.distanceTo(segPtRay);
            if (camD < bestCamDist) {
              bestCamDist = camD;
              bestLiftId = liftId;
            }
          }
        }
      }
    }
    return bestLiftId;
  }

  function findNearbyLandmark(worldPt) {
    const candidates = [];
    if (landmarksData?.radio_tower?.pos) {
      const p = landmarksData.radio_tower.pos;
      candidates.push({ objectId: 'radio_tower', label: 'Radio Tower', x: p[0], z: p[2] });
    }
    const msPos = landmarksData?.mid_station?.platform_pos || landmarksData?.mid_station?.board_pos;
    if (msPos) {
      candidates.push({ objectId: 'mid_station', label: '12-та станція', x: msPos[0], z: msPos[2] });
    }
    if (landmarksData?.bridge?.p0 && landmarksData?.bridge?.p1) {
      const p0 = landmarksData.bridge.p0;
      const p1 = landmarksData.bridge.p1;
      candidates.push({
        objectId: 'bridge',
        label: 'Snow Bridge',
        x: (p0[0] + p1[0]) * 0.5,
        z: (p0[2] + p1[2]) * 0.5,
      });
    }
    if (landmarksData?.arhangelskiy_monument?.pos) {
      const p = landmarksData.arhangelskiy_monument.pos;
      candidates.push({
        objectId: 'arhangelskiy_monument',
        label: "Пам'ятник А. Архангельському",
        x: p[0],
        z: p[2],
      });
    }

    let best = null;
    let bestD = 2.4;
    for (const c of candidates) {
      const d = Math.hypot(worldPt.x - c.x, worldPt.z - c.z);
      if (d < bestD) {
        bestD = d;
        best = c;
      }
    }
    return best;
  }

  function openNewHousePopup(houseId) {
    const existingIds = new Set(workingConfig.bubbles.map((b) => b.id));
    const houseEntry = editableHouses.getHouseById(houseId);
    const label = houseEntry?.raw?.note || houseId;
    openPopupEditorModal({
      id: slugifyId(houseId, existingIds),
      type: 'house',
      houseId,
      name: { uk: label, en: label },
      description: { uk: '', en: '' },
      badges: [],
      showInMapMode: true,
      initiallyOpen: true,
    });
  }

  function openNewLiftPopup(liftId) {
    const existingIds = new Set(workingConfig.bubbles.map((b) => b.id));
    const liftMeta = Array.isArray(liftsData) ? liftsData.find((l) => l.id === liftId) : null;
    const label = liftMeta?.name || `Lift ${liftId}`;
    openPopupEditorModal({
      id: slugifyId(`lift_${liftId}`, existingIds),
      type: 'lift',
      liftId,
      name: { uk: label, en: label },
      description: { uk: '', en: '' },
      showInMapMode: false,
      initiallyOpen: true,
    });
  }

  function openNewObjectPopup({ objectId = null, label = 'Point of Interest', pos = null }) {
    const existingIds = new Set(workingConfig.bubbles.map((b) => b.id));
    const base = {
      id: slugifyId(objectId || 'poi', existingIds),
      type: 'object',
      name: { uk: label, en: label },
      description: { uk: '', en: '' },
      showInMapMode: false,
      initiallyOpen: true,
    };
    if (objectId) base.objectId = objectId;
    else if (pos) base.pos = [round2(pos.x), round2(pos.z)];
    openPopupEditorModal(base);
  }

  const onPointerDown = (e) => {
    if (isAnyModalOpen()) return;
    if (e.button === 2) {
      rightDownX = e.clientX;
      rightDownY = e.clientY;
      isRightDown = true;
    }
  };

  const onContextMenu = (e) => {
    if (isAnyModalOpen()) return;
    e.preventDefault();
    const rightMoved = isRightDown && Math.hypot(e.clientX - rightDownX, e.clientY - rightDownY) > 6;
    isRightDown = false;
    if (rightMoved) return;

    hud.closeMenus();

    const rect = renderer.domElement.getBoundingClientRect();
    pointerNdc.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(pointerNdc, camera);

    // 1. Check Houses
    const houseHits = raycaster.intersectObjects(editableHouses.getRaycastMeshes(), false);
    if (houseHits.length > 0) {
      const houseId = houseHits[0].object.userData.houseId;
      if (houseId) {
        const existingIdx = workingConfig.bubbles.findIndex(
          (b) => b.type === 'house' && b.houseId === houseId
        );
        if (existingIdx >= 0) {
          const bId = workingConfig.bubbles[existingIdx].id;
          ctxMenu.open(
            e.clientX,
            e.clientY,
            [
              { label: 'Edit popup', onClick: () => editBubbleById(bId) },
              { label: 'Delete popup', danger: true, onClick: () => deleteBubbleById(bId) },
            ],
            houseId
          );
        } else {
          ctxMenu.open(
            e.clientX,
            e.clientY,
            [{ label: 'Add popup', onClick: () => openNewHousePopup(houseId) }],
            houseId
          );
        }
        return;
      }
    }

    // 2. Check Lifts
    const hitLiftId = pickLiftAtRay(raycaster.ray);
    if (hitLiftId !== null) {
      const existingIdx = workingConfig.bubbles.findIndex(
        (b) => b.type === 'lift' && b.liftId === hitLiftId
      );
      const liftMeta = Array.isArray(liftsData) ? liftsData.find((l) => l.id === hitLiftId) : null;
      const liftHeader = liftMeta?.name || `Lift #${hitLiftId}`;
      if (existingIdx >= 0) {
        const bId = workingConfig.bubbles[existingIdx].id;
        ctxMenu.open(
          e.clientX,
          e.clientY,
          [
            { label: 'Edit popup', onClick: () => editBubbleById(bId) },
            { label: 'Delete popup', danger: true, onClick: () => deleteBubbleById(bId) },
          ],
          liftHeader
        );
      } else {
        ctxMenu.open(
          e.clientX,
          e.clientY,
          [{ label: 'Add popup', onClick: () => openNewLiftPopup(hitLiftId) }],
          liftHeader
        );
      }
      return;
    }

    // 3. Check Terrain & Landmarks
    const terrHits = raycaster.intersectObjects(terrainCtrl.getVisibleMeshes(), false);
    if (terrHits.length > 0) {
      const pt = terrHits[0].point.clone();
      const items = [];

      const nearbyObjIdx = workingConfig.bubbles.findIndex(
        (b) =>
          b.type === 'object' &&
          Array.isArray(b.pos) &&
          Math.hypot(b.pos[0] - pt.x, b.pos[1] - pt.z) < 2.2
      );
      if (nearbyObjIdx >= 0) {
        const bId = workingConfig.bubbles[nearbyObjIdx].id;
        items.push({ label: 'Edit popup', onClick: () => editBubbleById(bId) });
        items.push({ label: 'Delete popup', danger: true, onClick: () => deleteBubbleById(bId) });
      }

      const lm = findNearbyLandmark(pt);
      if (lm) {
        const lmIdx = workingConfig.bubbles.findIndex(
          (b) => b.type === 'object' && b.objectId === lm.objectId
        );
        if (lmIdx >= 0) {
          const bId = workingConfig.bubbles[lmIdx].id;
          items.push({ label: `Edit ${lm.label} popup`, onClick: () => editBubbleById(bId) });
          items.push({
            label: `Delete ${lm.label} popup`,
            danger: true,
            onClick: () => deleteBubbleById(bId),
          });
        } else {
          items.push({
            label: `Add popup (${lm.label})`,
            onClick: () => openNewObjectPopup({ objectId: lm.objectId, label: lm.label }),
          });
        }
      }

      items.push({
        label: items.length > 0 ? 'Add terrain popup here' : 'Add popup here',
        onClick: () => openNewObjectPopup({ pos: pt, label: 'Нова мітка' }),
      });

      ctxMenu.open(e.clientX, e.clientY, items);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (editorOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closePopupEditorModal();
        return;
      }
      if (ctxMenu.isOpen()) {
        ctxMenu.close();
        return;
      }
    }
    if (editorOpen && isTypingInEditable()) return;
  };

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('contextmenu', onContextMenu);
  window.addEventListener('keydown', onKeyDown, true);

  // ── Toolbar with Locale Toggle ────────────────────────────────────────────
  const localeWrap = document.createElement('div');
  localeWrap.className = 'editor-locale-seg';
  const toolbarLocaleBtns = {};
  const setViewportLocale = (loc) => {
    infoBubbles.setLocale?.(loc);
    for (const l of LOCALES) {
      toolbarLocaleBtns[l].classList.toggle('is-active', l === loc);
    }
  };
  for (const loc of LOCALES) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = loc.toUpperCase();
    btn.addEventListener('click', () => setViewportLocale(loc));
    localeWrap.appendChild(btn);
    toolbarLocaleBtns[loc] = btn;
  }
  setViewportLocale(infoBubbles.getLocale?.() === 'en' ? 'en' : 'uk');

  const toolbar = createEditorToolbar({
    modeName: 'Popups Editor',
    kind: 'popups',
    exportLabel: 'Export info_bubbles.json',
    extraEl: localeWrap,
    onExport: () => {
      const defLoc = workingConfig.defaultLocale || 'uk';
      const outConfig = {
        $schema: '../../schemas/info_bubbles.schema.json',
        version: 1,
        defaultLocale: defLoc,
        bubbles: workingConfig.bubbles.map((b) => sanitizeBubbleForSchema(b, defLoc)),
      };
      downloadJsonFile('info_bubbles.json', outConfig);
      dirty = false;
      hud.showToast(`Exported ${outConfig.bubbles.length} popups to info_bubbles.json`, 2400);
    },
    onSwitchEditor: () => {
      if (!dirty || window.confirm('Switch editor? Any unexported popup changes will be lost.')) {
        onSwitchEditor?.();
      }
    },
  });

  return {
    isModalOpen: () => editorOpen || helpModal.isOpen(),
    toggleInstructions: () => helpModal.toggle(),
    onMapModeChange(mapActive) {
      if (mapActive) ctxMenu.close();
    },
    dispose() {
      closePopupEditorModal();
      infoBubbles.setOnBubbleContextMenu(null);
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown, true);
      ctxMenu.destroy();
      helpModal.destroy();
      toolbar.destroy();
      backdrop.remove();
      modeToggle.remove();
    },
  };
}
