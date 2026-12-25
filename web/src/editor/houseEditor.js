import * as THREE from 'three';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import './editor.css';
import { buildSingleHouseGroup, createHouseMaterials } from '../houseMeshes.js';
import { HOUSE_FLAGS } from '../housesConfig.js';
import { createWoodCloseSvg } from '../infoBubbles.js';
import {
  createEditorContextMenu,
  createEditorToolbar,
  createInstructionsModal,
  downloadJsonFile,
  isTypingInEditable,
  replaceApertureWithInfoButton,
  slugifyId,
} from './editorCommon.js';
import { createLiftPylonEditor } from './liftPylonEditor.js';

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function normalizeAngleRad(a) {
  let rad = Number(a) || 0;
  while (rad > Math.PI) rad -= Math.PI * 2;
  while (rad < -Math.PI) rad += Math.PI * 2;
  return rad;
}

export function initHouseEditor({
  scene,
  camera,
  renderer,
  terrainCtrl,
  editableHouses,
  liftsData,
  getLiftsCtrl,
  rebuildLifts,
  sampleTerrainY,
  hud,
  focusOnWorldPos,
  setGizmoDragging,
  isMapMode,
  isExternalModalOpen,
  onSwitchEditor,
  onHousesChanged,
}) {
  replaceApertureWithInfoButton();

  const ctxMenu = createEditorContextMenu();
  const helpModal = createInstructionsModal({
    title: 'Houses & Lifts Editor — Instructions',
    intro: 'Place, transform, and configure 3D Carpathian houses and ski lift pylons on Mount Trostian.',
    items: [
      '<strong>Right-click on land</strong> to open <span class="editor-help-kbd">Add house</span> and pick a 3D model from the preview list.',
      '<strong>Right-click a house</strong> to <span class="editor-help-kbd">Edit</span> (select & attach 3D gizmo) or <span class="editor-help-kbd">Delete</span> it.',
      '<strong>Click or right-click a lift pylon</strong> to inspect and drag it on the terrain: change the whole <strong>Lift Type</strong>, move/rotate/resize/roof first &amp; last stations, drag intermediate pylons and adjust their track <span class="editor-help-kbd">%</span>, <strong>Left–Right Offset</strong>, and <strong>Height</strong>, configure <strong>Top Exit</strong> (<em>End Pillar</em> vs. <em>Throw Ramp</em>, track <span class="editor-help-kbd">%</span>, width, and left–right offset), or use <strong>+ Add Pylon</strong> / <strong>Delete</strong> (<span class="editor-help-kbd">[</span> / <span class="editor-help-kbd">]</span> steps between pylons).',
      'Switch transform gizmo modes with <span class="editor-help-kbd">G</span> Move, <span class="editor-help-kbd">R</span> Rotate, and <span class="editor-help-kbd">S</span> Scale (houses only).',
      'Horizontal house dragging follows terrain elevation; drag the green Y arrow to adjust ground offset.',
      'Use <strong>Export houses.json</strong> and <strong>Export lifts_sim.json</strong> in the bottom-left toolbar to download updated configs.',
    ],
  });

  let dirty = false;
  let selectedId = null;
  let gizmoMode = 'translate';
  let modelModalOpen = false;
  let pendingAddPos = null;

  const markDirty = () => {
    dirty = true;
    onHousesChanged?.();
  };

  // ── 3D TransformControls ──────────────────────────────────────────────────
  const transformControls = new TransformControls(camera, renderer.domElement);
  transformControls.setSpace('local');
  transformControls.setSize(0.85);
  const gizmoHelper = transformControls.getHelper();
  scene.add(gizmoHelper);

  function applyGizmoMode(mode) {
    gizmoMode = mode === 'rotate' || mode === 'scale' ? mode : 'translate';
    transformControls.setMode(gizmoMode);
    if (gizmoMode === 'rotate') {
      transformControls.showX = false;
      transformControls.showY = true;
      transformControls.showZ = false;
      transformControls.setSpace('local');
    } else {
      transformControls.showX = true;
      transformControls.showY = true;
      transformControls.showZ = true;
      transformControls.setSpace(gizmoMode === 'scale' ? 'local' : 'world');
    }
    for (const btn of modeBtns) {
      btn.classList.toggle('is-active', btn.dataset.gizmoMode === gizmoMode);
    }
  }

  let liftPylonEditor = null;

  transformControls.addEventListener('dragging-changed', (e) => {
    const dragging = Boolean(e.value);
    setGizmoDragging?.(dragging);

    if (!selectedId && liftPylonEditor?.hasSelection()) {
      liftPylonEditor.onGizmoDraggingChanged(dragging);
      return;
    }

    if (!dragging && gizmoMode === 'scale' && selectedId) {
      const entry = editableHouses.getHouseById(selectedId);
      if (entry) {
        const sx = Math.max(0.2, entry.group.scale.x);
        const sy = Math.max(0.2, entry.group.scale.y);
        const sz = Math.max(0.2, entry.group.scale.z);
        if (Math.abs(sx - 1) > 0.002 || Math.abs(sy - 1) > 0.002 || Math.abs(sz - 1) > 0.002) {
          const nextL = Math.max(0.15, round2(entry.resolved.length * sx));
          const nextW = Math.max(0.15, round2(entry.resolved.width * sz));
          const nextH = Math.max(0.15, round2(entry.resolved.height * sy));
          const nextRaw = { ...entry.raw, size: [nextL, nextW, nextH] };
          const updated = editableHouses.rebuildHouse(selectedId, nextRaw);
          if (updated) {
            transformControls.attach(updated.group);
            syncInspectorFromEntry(updated);
            markDirty();
          }
        } else {
          entry.group.scale.set(1, 1, 1);
          editableHouses.updateSelectionBox();
        }
      }
    }
  });

  transformControls.addEventListener('objectChange', () => {
    if (!selectedId) {
      if (liftPylonEditor?.hasSelection()) {
        liftPylonEditor.onGizmoObjectChange();
      }
      return;
    }
    const entry = editableHouses.getHouseById(selectedId);
    if (!entry) return;

    if (gizmoMode === 'translate') {
      const x = entry.group.position.x;
      const z = entry.group.position.z;
      const terrY = sampleTerrainY(x, z);
      const axis = transformControls.axis || '';
      let groundOffset = entry.resolved.groundOffset || 0;
      if (axis === 'Y' || axis === 'XY' || axis === 'YZ' || axis === 'XYZ') {
        groundOffset = entry.group.position.y - terrY;
      } else {
        entry.group.position.y = terrY + groundOffset;
      }
      entry.resolved.x = x;
      entry.resolved.z = z;
      entry.resolved.groundOffset = groundOffset;
      entry.resolved.pos[0] = x;
      entry.resolved.pos[1] = entry.group.position.y;
      entry.resolved.pos[2] = z;
      entry.raw.pos =
        Math.abs(groundOffset) > 0.004
          ? [round2(x), round2(z), round2(groundOffset)]
          : [round2(x), round2(z)];
      markDirty();
    } else if (gizmoMode === 'rotate') {
      const yaw = normalizeAngleRad(entry.group.rotation.y);
      entry.group.rotation.set(0, yaw, 0);
      entry.resolved.rotation = yaw;
      entry.raw.rot = round2(yaw);
      markDirty();
    } else if (gizmoMode === 'scale') {
      entry.group.scale.x = Math.max(0.2, entry.group.scale.x);
      entry.group.scale.y = Math.max(0.2, entry.group.scale.y);
      entry.group.scale.z = Math.max(0.2, entry.group.scale.z);
    }

    editableHouses.updateSelectionBox();
    syncInspectorFromEntry(entry);
  });

  // ── Inspector Panel ───────────────────────────────────────────────────────
  const inspector = document.createElement('aside');
  inspector.className = 'house-inspector';
  inspector.innerHTML = `
    <div class="house-inspector-head">
      <span class="house-inspector-title" id="hi-title">House</span>
      <button type="button" class="editor-btn" id="hi-focus-btn" title="Focus camera">Focus</button>
    </div>
    <div class="house-gizmo-modes">
      <button type="button" class="house-gizmo-btn is-active" data-gizmo-mode="translate">Move (G)</button>
      <button type="button" class="house-gizmo-btn" data-gizmo-mode="rotate">Rotate (R)</button>
      <button type="button" class="house-gizmo-btn" data-gizmo-mode="scale">Scale (S)</button>
    </div>
    <div class="house-form-grid">
      <div class="house-field is-full">
        <label for="hi-id">ID</label>
        <input id="hi-id" type="text" />
      </div>
      <div class="house-field is-full">
        <label for="hi-model">Model</label>
        <select id="hi-model"></select>
      </div>
      <div class="house-field">
        <label for="hi-x">Pos X</label>
        <input id="hi-x" type="number" step="0.1" />
      </div>
      <div class="house-field">
        <label for="hi-z">Pos Z</label>
        <input id="hi-z" type="number" step="0.1" />
      </div>
      <div class="house-field">
        <label for="hi-goff">Ground Offset</label>
        <input id="hi-goff" type="number" step="0.05" />
      </div>
      <div class="house-field">
        <label for="hi-yaw-deg">Yaw (deg)</label>
        <input id="hi-yaw-deg" type="number" step="1" min="-180" max="180" />
      </div>
      <div class="house-field is-full">
        <input id="hi-yaw-range" type="range" min="-180" max="180" step="1" />
      </div>
      <div class="house-field">
        <label for="hi-len">Length (X)</label>
        <input id="hi-len" type="number" step="0.05" min="0.15" />
      </div>
      <div class="house-field">
        <label for="hi-wid">Width (Z)</label>
        <input id="hi-wid" type="number" step="0.05" min="0.15" />
      </div>
      <div class="house-field">
        <label for="hi-hgt">Height (Y)</label>
        <input id="hi-hgt" type="number" step="0.05" min="0.15" />
      </div>
      <div class="house-field">
        <label for="hi-color">Wall Color</label>
        <div class="house-color-row">
          <input id="hi-color" type="color" value="#563d2b" />
          <button type="button" class="editor-btn" id="hi-color-reset" title="Use palette default">Auto</button>
        </div>
      </div>
      <div class="house-field">
        <label for="hi-door-color">Door Color</label>
        <div class="house-color-row">
          <input id="hi-door-color" type="color" value="#2e2118" />
          <button type="button" class="editor-btn" id="hi-door-color-reset" title="Use model default">Auto</button>
        </div>
      </div>
      <div class="house-field">
        <label for="hi-roof-color">Roof Color</label>
        <div class="house-color-row">
          <input id="hi-roof-color" type="color" value="#4a3525" />
          <button type="button" class="editor-btn" id="hi-roof-color-reset" title="Use derived default">Auto</button>
        </div>
      </div>
      <div class="house-field">
        <label for="hi-door-side">Door Side</label>
        <select id="hi-door-side">
          <option value="auto">Auto</option>
          <option value="+z">+Z (Front)</option>
          <option value="-z">-Z (Back)</option>
          <option value="+x">+X (Right)</option>
          <option value="-x">-X (Left)</option>
          <option value="none">None</option>
        </select>
      </div>
      <div class="house-field">
        <label for="hi-found-style">Foundation</label>
        <select id="hi-found-style">
          <option value="stone">Stone plinth</option>
          <option value="stilts">Slope stilts</option>
          <option value="none">None</option>
        </select>
      </div>
      <div class="house-field is-full">
        <label for="hi-door-offset">Door Offset <span class="house-range-val" id="hi-door-offset-val">0.00</span></label>
        <input id="hi-door-offset" type="range" min="-0.85" max="0.85" step="0.05" value="0" />
      </div>
      <div class="house-field is-full house-checks">
        <label class="house-check"><input id="hi-lights" type="checkbox" /> Window lights & chimney smoke</label>
        <label class="house-check"><input id="hi-no-windows" type="checkbox" /> Hide windows</label>
        <label class="house-check"><input id="hi-no-chimney" type="checkbox" /> Hide chimney</label>
      </div>
      <div class="house-field is-full">
        <label for="hi-note">Note</label>
        <input id="hi-note" type="text" placeholder="Optional note..." />
      </div>
    </div>
    <div class="house-inspector-actions">
      <button type="button" class="editor-btn" id="hi-dup-btn">Duplicate</button>
      <button type="button" class="editor-btn is-danger" id="hi-del-btn">Delete</button>
      <button type="button" class="editor-btn is-amber" id="hi-done-btn">Done</button>
    </div>
  `;
  inspector.addEventListener('pointerdown', (e) => e.stopPropagation());
  inspector.addEventListener('pointerup', (e) => e.stopPropagation());
  document.body.appendChild(inspector);

  const modeBtns = Array.from(inspector.querySelectorAll('.house-gizmo-btn'));
  const titleEl = inspector.querySelector('#hi-title');
  const idInput = inspector.querySelector('#hi-id');
  const modelSelect = inspector.querySelector('#hi-model');
  const xInput = inspector.querySelector('#hi-x');
  const zInput = inspector.querySelector('#hi-z');
  const goffInput = inspector.querySelector('#hi-goff');
  const yawDegInput = inspector.querySelector('#hi-yaw-deg');
  const yawRangeInput = inspector.querySelector('#hi-yaw-range');
  const lenInput = inspector.querySelector('#hi-len');
  const widInput = inspector.querySelector('#hi-wid');
  const hgtInput = inspector.querySelector('#hi-hgt');
  const colorInput = inspector.querySelector('#hi-color');
  const colorResetBtn = inspector.querySelector('#hi-color-reset');
  const doorColorInput = inspector.querySelector('#hi-door-color');
  const doorColorResetBtn = inspector.querySelector('#hi-door-color-reset');
  const roofColorInput = inspector.querySelector('#hi-roof-color');
  const roofColorResetBtn = inspector.querySelector('#hi-roof-color-reset');
  const doorSideSelect = inspector.querySelector('#hi-door-side');
  const foundStyleSelect = inspector.querySelector('#hi-found-style');
  const doorOffsetInput = inspector.querySelector('#hi-door-offset');
  const doorOffsetValEl = inspector.querySelector('#hi-door-offset-val');
  const lightsCheck = inspector.querySelector('#hi-lights');
  const noWindowsCheck = inspector.querySelector('#hi-no-windows');
  const noChimneyCheck = inspector.querySelector('#hi-no-chimney');
  const noteInput = inspector.querySelector('#hi-note');

  const models = editableHouses.getModels();
  for (const [key, spec] of Object.entries(models)) {
    const opt = document.createElement('option');
    opt.value = key;
    opt.textContent = spec.name || key;
    modelSelect.appendChild(opt);
  }

  for (const btn of modeBtns) {
    btn.addEventListener('click', () => applyGizmoMode(btn.dataset.gizmoMode));
  }

  function syncInspectorFromEntry(entry) {
    if (!entry) return;
    const r = entry.resolved;
    const raw = entry.raw;
    titleEl.textContent = r.id;
    idInput.value = r.id;
    modelSelect.value = r.model_id;
    xInput.value = round2(r.x);
    zInput.value = round2(r.z);
    goffInput.value = round2(r.groundOffset || 0);
    const deg = Math.round(THREE.MathUtils.radToDeg(r.rotation || 0));
    yawDegInput.value = deg;
    yawRangeInput.value = deg;
    lenInput.value = round2(r.length * entry.group.scale.x);
    widInput.value = round2(r.width * entry.group.scale.z);
    hgtInput.value = round2(r.height * entry.group.scale.y);
    colorInput.value = r.wallColor || '#563d2b';
    doorColorInput.value = r.doorColor || '#2e2118';
    roofColorInput.value = r.roofColor || '#4a3525';
    doorSideSelect.value = r.doorSide || 'auto';
    foundStyleSelect.value = r.foundationStyle || (r.foundation ? 'stone' : 'none');
    const dOff = Number.isFinite(r.doorOffset) ? r.doorOffset : 0;
    doorOffsetInput.value = dOff;
    doorOffsetValEl.textContent = dOff.toFixed(2);
    lightsCheck.checked = Boolean(r.lights);
    noWindowsCheck.checked = Boolean(r.noWindows);
    noChimneyCheck.checked = Boolean(r.noChimney);
    noteInput.value = raw.note || '';
  }

  function applyInspectorChanges({ resetSizeToModel = false } = {}) {
    if (!selectedId) return;
    const entry = editableHouses.getHouseById(selectedId);
    if (!entry) return;

    const existingIds = new Set(editableHouses.getAllRawHouses().map((h) => h.id));
    existingIds.delete(selectedId);

    const requestedId = idInput.value.trim();
    let nextId = selectedId;
    if (requestedId && requestedId !== selectedId) {
      if (/^[a-z0-9][a-z0-9_-]*$/.test(requestedId) && !existingIds.has(requestedId)) {
        nextId = requestedId;
      } else {
        hud.showToast('Invalid or duplicate house ID (use lowercase a-z, 0-9, -, _)', 2600);
        idInput.value = selectedId;
      }
    }

    const nextModel = modelSelect.value || editableHouses.getDefaultModel();
    const x = Number.isFinite(parseFloat(xInput.value)) ? parseFloat(xInput.value) : entry.resolved.x;
    const z = Number.isFinite(parseFloat(zInput.value)) ? parseFloat(zInput.value) : entry.resolved.z;
    const goff = Number.isFinite(parseFloat(goffInput.value)) ? parseFloat(goffInput.value) : 0;
    const yawDeg = Number.isFinite(parseFloat(yawDegInput.value)) ? parseFloat(yawDegInput.value) : 0;
    const rot = normalizeAngleRad(THREE.MathUtils.degToRad(yawDeg));

    const modelSpec = models[nextModel];
    const defSize = modelSpec?.defaults?.size || [0.9, 0.6, 0.42];
    const nextL = resetSizeToModel ? defSize[0] : Math.max(0.15, parseFloat(lenInput.value) || defSize[0]);
    const nextW = resetSizeToModel ? defSize[1] : Math.max(0.15, parseFloat(widInput.value) || defSize[1]);
    const nextH = resetSizeToModel ? defSize[2] : Math.max(0.15, parseFloat(hgtInput.value) || defSize[2]);

    const nextFoundStyle = foundStyleSelect.value || 'stone';
    const nextDoorSide = doorSideSelect.value || 'auto';
    const nextDoorOffset = Number.isFinite(parseFloat(doorOffsetInput.value))
      ? round2(Math.max(-0.85, Math.min(0.85, parseFloat(doorOffsetInput.value))))
      : 0;
    doorOffsetValEl.textContent = nextDoorOffset.toFixed(2);

    let flags = 0;
    if (lightsCheck.checked) flags |= HOUSE_FLAGS.LIGHTS_AND_SMOKE;
    if (nextFoundStyle !== 'none') flags |= HOUSE_FLAGS.FOUNDATION;
    if (noWindowsCheck.checked) flags |= HOUSE_FLAGS.NO_WINDOWS;
    if (noChimneyCheck.checked) flags |= HOUSE_FLAGS.NO_CHIMNEY;

    const nextRaw = {
      ...entry.raw,
      id: nextId,
      model: nextModel,
      pos: Math.abs(goff) > 0.004 ? [round2(x), round2(z), round2(goff)] : [round2(x), round2(z)],
      rot: round2(rot),
      size: [round2(nextL), round2(nextW), round2(nextH)],
      doorSide: nextDoorSide,
      doorOffset: nextDoorOffset,
      foundationStyle: nextFoundStyle,
      flags,
      note: noteInput.value.trim(),
    };
    if (resetSizeToModel) {
      delete nextRaw.doorSide;
      delete nextRaw.doorOffset;
      delete nextRaw.foundationStyle;
      delete nextRaw.doorColor;
      delete nextRaw.roofColor;
    }
    if (!nextRaw.note) delete nextRaw.note;

    const updated = editableHouses.rebuildHouse(selectedId, nextRaw);
    if (updated) {
      selectedId = updated.resolved.id;
      transformControls.attach(updated.group);
      syncInspectorFromEntry(updated);
      markDirty();
    }
  }

  idInput.addEventListener('change', () => applyInspectorChanges());
  modelSelect.addEventListener('change', () => applyInspectorChanges({ resetSizeToModel: true }));
  xInput.addEventListener('change', () => applyInspectorChanges());
  zInput.addEventListener('change', () => applyInspectorChanges());
  goffInput.addEventListener('change', () => applyInspectorChanges());
  yawDegInput.addEventListener('input', () => {
    yawRangeInput.value = yawDegInput.value;
    applyInspectorChanges();
  });
  yawRangeInput.addEventListener('input', () => {
    yawDegInput.value = yawRangeInput.value;
    applyInspectorChanges();
  });
  lenInput.addEventListener('change', () => applyInspectorChanges());
  widInput.addEventListener('change', () => applyInspectorChanges());
  hgtInput.addEventListener('change', () => applyInspectorChanges());
  doorSideSelect.addEventListener('change', () => applyInspectorChanges());
  foundStyleSelect.addEventListener('change', () => applyInspectorChanges());
  doorOffsetInput.addEventListener('input', () => {
    doorOffsetValEl.textContent = (parseFloat(doorOffsetInput.value) || 0).toFixed(2);
    applyInspectorChanges();
  });
  lightsCheck.addEventListener('change', () => applyInspectorChanges());
  noWindowsCheck.addEventListener('change', () => applyInspectorChanges());
  noChimneyCheck.addEventListener('change', () => applyInspectorChanges());
  noteInput.addEventListener('change', () => applyInspectorChanges());

  const bindOptionalColor = (inputEl, resetEl, fieldKey) => {
    inputEl.addEventListener('input', () => {
      if (!selectedId) return;
      const entry = editableHouses.getHouseById(selectedId);
      if (!entry) return;
      const nextRaw = { ...entry.raw, [fieldKey]: inputEl.value };
      const updated = editableHouses.rebuildHouse(selectedId, nextRaw);
      if (updated) {
        transformControls.attach(updated.group);
        markDirty();
      }
    });
    resetEl.addEventListener('click', () => {
      if (!selectedId) return;
      const entry = editableHouses.getHouseById(selectedId);
      if (!entry) return;
      const nextRaw = { ...entry.raw };
      delete nextRaw[fieldKey];
      const updated = editableHouses.rebuildHouse(selectedId, nextRaw);
      if (updated) {
        transformControls.attach(updated.group);
        syncInspectorFromEntry(updated);
        markDirty();
      }
    });
  };
  bindOptionalColor(colorInput, colorResetBtn, 'color');
  bindOptionalColor(doorColorInput, doorColorResetBtn, 'doorColor');
  bindOptionalColor(roofColorInput, roofColorResetBtn, 'roofColor');

  inspector.querySelector('#hi-focus-btn').addEventListener('click', () => {
    const entry = selectedId ? editableHouses.getHouseById(selectedId) : null;
    if (entry) {
      const p = entry.group.position;
      focusOnWorldPos?.(p.x, p.y + 0.5, p.z, 6.5);
    }
  });

  inspector.querySelector('#hi-dup-btn').addEventListener('click', () => {
    const entry = selectedId ? editableHouses.getHouseById(selectedId) : null;
    if (!entry) return;
    const existingIds = new Set(editableHouses.getAllRawHouses().map((h) => h.id));
    const dupId = slugifyId(`${entry.raw.id}_copy`, existingIds);
    const dupRaw = {
      ...structuredClone(entry.raw),
      id: dupId,
      pos: [round2(entry.resolved.x + 1.2), round2(entry.resolved.z + 1.2)],
    };
    delete dupRaw.osm_id;
    const added = editableHouses.addHouse(dupRaw);
    if (added) {
      markDirty();
      selectHouse(added.resolved.id, { focus: true });
      hud.showToast(`Duplicated as ${dupId}`, 2000);
    }
  });

  inspector.querySelector('#hi-del-btn').addEventListener('click', () => {
    if (selectedId) deleteHouseById(selectedId);
  });

  inspector.querySelector('#hi-done-btn').addEventListener('click', () => {
    deselectHouse();
  });

  function selectHouse(id, { focus = false } = {}) {
    const entry = editableHouses.getHouseById(id);
    if (!entry) return;
    liftPylonEditor?.deselect();
    selectedId = id;
    editableHouses.setSelectedHouse(id);
    transformControls.attach(entry.group);
    applyGizmoMode(gizmoMode);
    inspector.classList.add('is-open');
    syncInspectorFromEntry(entry);
    if (focus) {
      const p = entry.group.position;
      focusOnWorldPos?.(p.x, p.y + 0.5, p.z, 6.5);
    }
  }

  function deselectHouse() {
    if (!selectedId) return;
    selectedId = null;
    transformControls.detach();
    editableHouses.setSelectedHouse(null);
    inspector.classList.remove('is-open');
  }

  liftPylonEditor =
    liftsData && getLiftsCtrl
      ? createLiftPylonEditor({
          scene,
          camera,
          transformControls,
          getLiftsCtrl,
          liftsData,
          sampleTerrainY,
          hud,
          focusOnWorldPos,
          onLiftsChanged: () => rebuildLifts?.(),
          onSelectPylon: () => deselectHouse(),
        })
      : null;

  function deleteHouseById(id) {
    if (!id) return;
    if (selectedId === id) deselectHouse();
    if (editableHouses.removeHouse(id)) {
      markDirty();
      hud.showToast(`Deleted ${id}`, 2000);
    }
  }

  // ── 3D Model Selector Modal ───────────────────────────────────────────────
  const modelBackdrop = document.createElement('div');
  modelBackdrop.className = 'house-model-backdrop';
  const modelModal = document.createElement('div');
  modelModal.className = 'house-model-modal';
  modelModal.setAttribute('role', 'dialog');
  modelModal.setAttribute('aria-modal', 'true');

  const modelCloseBtn = document.createElement('button');
  modelCloseBtn.type = 'button';
  modelCloseBtn.className = 'info-modal-close';
  modelCloseBtn.setAttribute('aria-label', 'Close model selector');
  modelCloseBtn.appendChild(createWoodCloseSvg(44));

  const modelHeader = document.createElement('div');
  modelHeader.className = 'house-model-header';
  modelHeader.innerHTML = '<h2>Select 3D House Model</h2>';

  const modelGrid = document.createElement('div');
  modelGrid.className = 'house-model-grid';

  modelModal.appendChild(modelCloseBtn);
  modelModal.appendChild(modelHeader);
  modelModal.appendChild(modelGrid);
  modelBackdrop.appendChild(modelModal);
  document.body.appendChild(modelBackdrop);

  let previewRaf = 0;
  let previewCleanup = null;

  function closeModelSelector() {
    if (!modelModalOpen) return;
    modelModalOpen = false;
    modelBackdrop.classList.remove('is-open');
    if (previewRaf) {
      cancelAnimationFrame(previewRaf);
      previewRaf = 0;
    }
    if (previewCleanup) {
      previewCleanup();
      previewCleanup = null;
    }
    modelGrid.innerHTML = '';
    pendingAddPos = null;
  }

  function openModelSelector(worldPt) {
    closeModelSelector();
    pendingAddPos = worldPt;
    modelModalOpen = true;
    modelBackdrop.classList.add('is-open');

    const prevW = 240;
    const prevH = 156;
    const offRenderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    offRenderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    offRenderer.setSize(prevW, prevH, false);
    offRenderer.setClearColor(0x000000, 0);

    const offScene = new THREE.Scene();
    const offCam = new THREE.PerspectiveCamera(36, prevW / prevH, 0.1, 40);
    offScene.add(new THREE.AmbientLight(0xdbeafe, 0.85));
    const keyLight = new THREE.DirectionalLight(0xfff1db, 1.45);
    keyLight.position.set(3.5, 5, 4);
    offScene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0x93c5fd, 0.55);
    rimLight.position.set(-4, 2, -3);
    offScene.add(rimLight);

    const previewMats = createHouseMaterials();
    const previewItems = [];

    const modelEntries = Object.entries(models);
    modelEntries.forEach(([modelKey, spec], idx) => {
      const card = document.createElement('button');
      card.type = 'button';
      card.className = 'house-model-card';

      const canvas2d = document.createElement('canvas');
      canvas2d.className = 'house-model-canvas';
      canvas2d.width = offRenderer.domElement.width;
      canvas2d.height = offRenderer.domElement.height;
      const ctx2d = canvas2d.getContext('2d');

      const title = document.createElement('div');
      title.className = 'house-model-name';
      title.textContent = spec.name || modelKey;

      const desc = document.createElement('div');
      desc.className = 'house-model-desc';
      desc.textContent = spec.description || '';

      const defSize = spec.defaults?.size || [0.9, 0.6, 0.42];
      const dims = document.createElement('div');
      dims.className = 'house-model-dims';
      dims.textContent = `Default: ${defSize[0]} × ${defSize[1]} × ${defSize[2]} u`;

      card.appendChild(canvas2d);
      card.appendChild(title);
      if (spec.description) card.appendChild(desc);
      card.appendChild(dims);
      modelGrid.appendChild(card);

      const pFlags = spec.defaults?.flags ?? 3;
      const pFoundStyle = spec.defaults?.foundationStyle ?? ((pFlags & HOUSE_FLAGS.FOUNDATION) ? 'stone' : 'none');
      const previewHouse = {
        id: `preview_${modelKey}`,
        model_id: modelKey,
        geometry: spec.geometry || 'gable_hut',
        pos: [0, 0, 0],
        groundOffset: 0,
        rotation: 0,
        length: defSize[0],
        width: defSize[1],
        height: defSize[2],
        wallColor: spec.defaults?.color || null,
        doorColor: spec.defaults?.doorColor || null,
        roofColor: spec.defaults?.roofColor || null,
        doorSide: spec.defaults?.doorSide || 'auto',
        doorOffset: Number.isFinite(spec.defaults?.doorOffset) ? spec.defaults.doorOffset : 0,
        foundationStyle: pFoundStyle,
        flags: pFlags,
        lights: Boolean(pFlags & HOUSE_FLAGS.LIGHTS_AND_SMOKE),
        noWindows: Boolean(pFlags & HOUSE_FLAGS.NO_WINDOWS),
        noChimney: Boolean(pFlags & HOUSE_FLAGS.NO_CHIMNEY),
        smoke: false,
        foundation: Boolean(pFlags & HOUSE_FLAGS.FOUNDATION) && pFoundStyle !== 'none',
        disabled: false,
      };
      const meshGroup = buildSingleHouseGroup(previewHouse, idx, previewMats, true);
      meshGroup.position.set(0, -defSize[2] * 0.35, 0);
      meshGroup.visible = false;
      offScene.add(meshGroup);

      const radius = Math.max(defSize[0], defSize[1], defSize[2]);
      previewItems.push({ modelKey, spec, meshGroup, ctx2d, radius });

      card.addEventListener('click', () => {
        const pt = pendingAddPos;
        closeModelSelector();
        if (!pt) return;
        const existingIds = new Set(editableHouses.getAllRawHouses().map((h) => h.id));
        const newId = slugifyId(modelKey, existingIds);
        const newRaw = {
          id: newId,
          model: modelKey,
          pos: [round2(pt.x), round2(pt.z)],
          rot: 0,
        };
        const added = editableHouses.addHouse(newRaw);
        if (added) {
          markDirty();
          applyGizmoMode('translate');
          selectHouse(added.resolved.id, { focus: true });
          hud.showToast(`Added ${spec.name || modelKey} (${newId})`, 2200);
        }
      });
    });

    let spinAngle = 0.55;
    let lastTime = performance.now();
    const renderPreviewFrame = (now) => {
      if (!modelModalOpen) return;
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;
      spinAngle += dt * 0.65;

      for (const item of previewItems) {
        item.meshGroup.visible = true;
        item.meshGroup.rotation.y = spinAngle;
        const dist = Math.max(2.1, item.radius * 1.9);
        offCam.position.set(dist * 0.9, dist * 0.62, dist * 0.95);
        offCam.lookAt(0, 0.12, 0);
        offRenderer.render(offScene, offCam);
        item.ctx2d.clearRect(0, 0, offRenderer.domElement.width, offRenderer.domElement.height);
        item.ctx2d.drawImage(offRenderer.domElement, 0, 0);
        item.meshGroup.visible = false;
      }
      previewRaf = requestAnimationFrame(renderPreviewFrame);
    };
    previewRaf = requestAnimationFrame(renderPreviewFrame);

    previewCleanup = () => {
      for (const item of previewItems) {
        offScene.remove(item.meshGroup);
        for (const c of item.meshGroup.children) {
          if (c.geometry) c.geometry.dispose();
        }
      }
      previewMats.dispose();
      offRenderer.dispose();
    };
  }

  let modelPointerDownBackdrop = false;
  modelCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeModelSelector();
  });
  modelBackdrop.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    modelPointerDownBackdrop = e.target === modelBackdrop;
  });
  modelBackdrop.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.target === modelBackdrop && modelPointerDownBackdrop) closeModelSelector();
    modelPointerDownBackdrop = false;
  });
  modelModal.addEventListener('pointerdown', (e) => e.stopPropagation());
  modelModal.addEventListener('click', (e) => e.stopPropagation());

  // ── Canvas Pointer / Contextmenu ──────────────────────────────────────────
  const raycaster = new THREE.Raycaster();
  const pointerNdc = new THREE.Vector2();
  let rightDownX = 0;
  let rightDownY = 0;
  let isRightDown = false;
  let downX = 0;
  let downY = 0;
  let downTime = 0;

  const isAnyModalOpen = () =>
    modelModalOpen || helpModal.isOpen() || Boolean(isExternalModalOpen?.());

  const onPointerDown = (e) => {
    if (isAnyModalOpen()) return;
    downX = e.clientX;
    downY = e.clientY;
    downTime = performance.now();
    if (e.button === 2) {
      rightDownX = e.clientX;
      rightDownY = e.clientY;
      isRightDown = true;
    }
  };

  const onPointerUp = (e) => {
    if (e.button === 2) {
      isRightDown = false;
      return;
    }
    if (isAnyModalOpen() || isMapMode() || transformControls.dragging) return;
    const moveDist = Math.hypot(e.clientX - downX, e.clientY - downY);
    const pressMs = performance.now() - downTime;
    if (moveDist > 6 || pressMs > 260) return;

    const rect = renderer.domElement.getBoundingClientRect();
    pointerNdc.set(
      ((e.clientX - rect.left) / rect.width) * 2 - 1,
      -((e.clientY - rect.top) / rect.height) * 2 + 1
    );
    raycaster.setFromCamera(pointerNdc, camera);
    const houseHits = raycaster.intersectObjects(editableHouses.getRaycastMeshes(), false);
    const houseHit = houseHits.length > 0 ? houseHits[0] : null;
    const pylonHit = liftPylonEditor ? liftPylonEditor.pickPylonAtRay(raycaster.ray) : null;

    if (pylonHit && (!houseHit || pylonHit.distance < houseHit.distance)) {
      liftPylonEditor.selectPylon(pylonHit.liftId, pylonHit.pylonIdx);
      return;
    }
    if (houseHit) {
      const hitId = houseHit.object.userData.houseId;
      if (hitId) selectHouse(hitId);
    }
  };

  const onContextMenu = (e) => {
    if (isAnyModalOpen() || isMapMode()) return;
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

    const houseHits = raycaster.intersectObjects(editableHouses.getRaycastMeshes(), false);
    const houseHit = houseHits.length > 0 ? houseHits[0] : null;
    const pylonHit = liftPylonEditor ? liftPylonEditor.pickPylonAtRay(raycaster.ray) : null;

    if (pylonHit && (!houseHit || pylonHit.distance < houseHit.distance)) {
      const items = [
        {
          label: 'Edit Pylon',
          onClick: () => liftPylonEditor.selectPylon(pylonHit.liftId, pylonHit.pylonIdx, { focus: true }),
        },
        {
          label: 'Add Pylon',
          onClick: () => liftPylonEditor.addPylonAt(pylonHit.liftId, pylonHit.pylonIdx),
        },
      ];
      if (liftPylonEditor.canDelete(pylonHit.liftId, pylonHit.pylonIdx)) {
        items.push({
          label: 'Delete Pylon',
          danger: true,
          onClick: () => liftPylonEditor.deletePylonAt(pylonHit.liftId, pylonHit.pylonIdx),
        });
      }
      ctxMenu.open(
        e.clientX,
        e.clientY,
        items,
        liftPylonEditor.getPylonLabel(pylonHit.liftId, pylonHit.pylonIdx)
      );
      return;
    }

    if (houseHit) {
      const hitId = houseHit.object.userData.houseId;
      if (hitId) {
        ctxMenu.open(
          e.clientX,
          e.clientY,
          [
            {
              label: 'Edit',
              onClick: () => selectHouse(hitId, { focus: true }),
            },
            {
              label: 'Delete',
              danger: true,
              onClick: () => deleteHouseById(hitId),
            },
          ],
          hitId
        );
        return;
      }
    }

    const terrHits = raycaster.intersectObjects(terrainCtrl.getVisibleMeshes(), false);
    if (terrHits.length > 0) {
      const pt = terrHits[0].point.clone();
      ctxMenu.open(e.clientX, e.clientY, [
        {
          label: 'Add house',
          onClick: () => openModelSelector(pt),
        },
      ]);
    }
  };

  const onKeyDown = (e) => {
    if (e.key === 'Escape') {
      if (modelModalOpen) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeModelSelector();
        return;
      }
      if (ctxMenu.isOpen()) {
        ctxMenu.close();
        return;
      }
      if (selectedId && !isAnyModalOpen()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        deselectHouse();
        return;
      }
      if (liftPylonEditor?.hasSelection() && !isAnyModalOpen()) {
        e.preventDefault();
        e.stopImmediatePropagation();
        liftPylonEditor.deselect();
        return;
      }
    }

    if (isAnyModalOpen() || isTypingInEditable()) return;
    if (!selectedId) {
      if (liftPylonEditor?.hasSelection()) {
        const k = e.key.toLowerCase();
        if (k === 'g' || k === 'w') {
          liftPylonEditor.setGizmoMode('translate');
        } else if (k === 'r' || k === 'e') {
          if (liftPylonEditor.isEndpointSelected()) liftPylonEditor.setGizmoMode('rotate');
        } else if (e.key === '[') {
          liftPylonEditor.stepPylon(-1);
        } else if (e.key === ']') {
          liftPylonEditor.stepPylon(1);
        }
      }
      return;
    }

    const k = e.key.toLowerCase();
    if (k === 'g' || k === 'w') {
      applyGizmoMode('translate');
    } else if (k === 'r' || k === 'e') {
      applyGizmoMode('rotate');
    } else if (k === 's') {
      applyGizmoMode('scale');
    } else if (e.key === 'Delete' || e.key === 'Backspace') {
      e.preventDefault();
      deleteHouseById(selectedId);
    }
  };

  renderer.domElement.addEventListener('pointerdown', onPointerDown);
  renderer.domElement.addEventListener('pointerup', onPointerUp);
  renderer.domElement.addEventListener('contextmenu', onContextMenu);
  window.addEventListener('keydown', onKeyDown, true);

  // ── Toolbar ───────────────────────────────────────────────────────────────
  const toolbar = createEditorToolbar({
    modeName: 'Houses & Lifts Editor',
    kind: 'houses',
    exportLabel: 'Export houses.json',
    onExport: () => {
      const config = editableHouses.exportConfig();
      downloadJsonFile('houses.json', config);
      dirty = false;
      hud.showToast(`Exported ${config.houses.length} houses to houses.json`, 2400);
    },
    onSwitchEditor: () => {
      const anyDirty = dirty || Boolean(liftPylonEditor?.isDirty());
      if (!anyDirty || window.confirm('Switch editor? Any unexported changes will be lost.')) {
        onSwitchEditor?.();
      }
    },
  });

  if (liftPylonEditor) {
    const exportLiftsBtn = document.createElement('button');
    exportLiftsBtn.type = 'button';
    exportLiftsBtn.className = 'editor-btn is-primary';
    exportLiftsBtn.textContent = 'Export lifts_sim.json';
    exportLiftsBtn.addEventListener('click', () => {
      const out = liftPylonEditor.exportConfig();
      downloadJsonFile('lifts_sim.json', out);
      liftPylonEditor.clearDirty();
      hud.showToast(`Exported ${out.length} lifts to lifts_sim.json`, 2400);
    });
    toolbar.el.insertBefore(exportLiftsBtn, toolbar.el.lastElementChild);
  }

  return {
    isModalOpen: () => modelModalOpen || helpModal.isOpen(),
    toggleInstructions: () => helpModal.toggle(),
    onMapModeChange(mapActive) {
      gizmoHelper.visible = !mapActive;
      liftPylonEditor?.setOverlayVisible(!mapActive);
      if (mapActive) ctxMenu.close();
    },
    dispose() {
      closeModelSelector();
      deselectHouse();
      liftPylonEditor?.dispose();
      renderer.domElement.removeEventListener('pointerdown', onPointerDown);
      renderer.domElement.removeEventListener('pointerup', onPointerUp);
      renderer.domElement.removeEventListener('contextmenu', onContextMenu);
      window.removeEventListener('keydown', onKeyDown, true);
      scene.remove(gizmoHelper);
      transformControls.dispose();
      ctxMenu.destroy();
      helpModal.destroy();
      toolbar.destroy();
      inspector.remove();
      modelBackdrop.remove();
    },
  };
}
