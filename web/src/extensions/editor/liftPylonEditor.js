import * as THREE from 'three';
import {
  bakeWestBotExtendIfNeeded,
  canDeletePylon,
  ensureLiftEditablePylons,
  exportLiftsData,
  getDefaultExitRampU,
  getDefaultExitRampWidth,
  getDefaultPylonHeight,
  getDefaultStationType,
  getLiftFlags,
  getLiftTypePreset,
  insertIntermediatePylon,
  projectXZToLiftTrack,
  removeIntermediatePylon,
  resolveLiftExitRamp,
  resolveLiftPylons,
  setLiftTypePreset,
  syncLiftGeometryFromPylons,
  UNIT_PER_M,
} from '../../liftPylonsConfig.js';

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function round4(n) {
  return Math.round((Number(n) || 0) * 10000) / 10000;
}

function round5(n) {
  return Math.round((Number(n) || 0) * 100000) / 100000;
}

function normalizeAngleRad(a) {
  let rad = Number(a) || 0;
  while (rad > Math.PI) rad -= Math.PI * 2;
  while (rad < -Math.PI) rad += Math.PI * 2;
  return rad;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

const GUIDE_SEGMENTS = 48;
const MAX_ACTUAL_PATH_PTS = 256;
const MAX_MARKER_PYLONS = 64;

export function createLiftPylonEditor({
  scene,
  camera,
  transformControls,
  getLiftsCtrl,
  liftsData,
  sampleTerrainY,
  hud,
  focusOnWorldPos,
  onLiftsChanged,
  onSelectPylon,
}) {
  let dirty = false;
  let selectedLiftId = null;
  let selectedPylonIdx = -1;
  let gizmoMode = 'translate';
  let rebuildRaf = 0;

  // Scratch objects for allocation-free raycasting and marker updates
  const sSegA = new THREE.Vector3();
  const sSegB = new THREE.Vector3();
  const sPtRay = new THREE.Vector3();
  const sPtSeg = new THREE.Vector3();
  const sDummy = new THREE.Object3D();
  const sColor = new THREE.Color();

  // ── 3D Overlay (selection box + straight chord + actual path + markers + gizmo proxy)
  const overlayGroup = new THREE.Group();
  overlayGroup.name = 'EditorLiftOverlay';
  scene.add(overlayGroup);

  const selBoxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
  const selBoxMat = new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.96,
    depthTest: true,
  });
  const selectionBox = new THREE.LineSegments(selBoxGeo, selBoxMat);
  selectionBox.visible = false;
  selectionBox.renderOrder = 11;
  overlayGroup.add(selectionBox);

  // Faint straight chord baseline from bottom station to top station
  const guidePositions = new Float32Array((GUIDE_SEGMENTS + 1) * 3);
  const guideGeo = new THREE.BufferGeometry();
  guideGeo.setAttribute('position', new THREE.BufferAttribute(guidePositions, 3));
  const guideMat = new THREE.LineBasicMaterial({
    color: 0x7dd3fc,
    transparent: true,
    opacity: 0.34,
    depthTest: true,
  });
  const guideLine = new THREE.Line(guideGeo, guideMat);
  guideLine.visible = false;
  guideLine.frustumCulled = false;
  guideLine.renderOrder = 8;
  overlayGroup.add(guideLine);

  // Bright terrain-hugging polyline connecting consecutive resolved pylons
  const actualPathPositions = new Float32Array(MAX_ACTUAL_PATH_PTS * 3);
  const actualPathGeo = new THREE.BufferGeometry();
  actualPathGeo.setAttribute('position', new THREE.BufferAttribute(actualPathPositions, 3));
  actualPathGeo.setDrawRange(0, 0);
  const actualPathMat = new THREE.LineBasicMaterial({
    color: 0x38bdf8,
    transparent: true,
    opacity: 0.88,
    depthTest: true,
  });
  const actualPathLine = new THREE.Line(actualPathGeo, actualPathMat);
  actualPathLine.visible = false;
  actualPathLine.frustumCulled = false;
  actualPathLine.renderOrder = 9;
  overlayGroup.add(actualPathLine);

  const markerGeo = new THREE.SphereGeometry(0.18, 10, 8);
  const markerMat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.85,
    depthTest: true,
  });
  const markerInst = new THREE.InstancedMesh(markerGeo, markerMat, MAX_MARKER_PYLONS);
  markerInst.count = 0;
  markerInst.visible = false;
  markerInst.frustumCulled = false;
  markerInst.renderOrder = 10;
  overlayGroup.add(markerInst);

  const gizmoProxy = new THREE.Object3D();
  gizmoProxy.name = 'LiftPylonGizmoProxy';
  overlayGroup.add(gizmoProxy);

  function getLiftById(liftId) {
    if (!Array.isArray(liftsData)) return null;
    return liftsData.find((l) => l.id === liftId) || null;
  }

  function getPylonRoleLabel(lift, idx) {
    const n = lift?.pylons?.length || 0;
    if (idx === 0) return 'Bottom Station';
    if (idx === n - 1) return 'Top Station';
    const py = lift.pylons[idx];
    if (py?.is_mid_station) return `Pylon #${idx} (Mid-Station)`;
    if (py?.is_entry) return `Pylon #${idx} (Entry)`;
    return `Pylon #${idx}`;
  }

  function getPylonLabel(liftId, pylonIdx) {
    const lift = getLiftById(liftId);
    if (!lift) return `Lift ${liftId} • #${pylonIdx}`;
    return `${lift.name} — ${getPylonRoleLabel(lift, pylonIdx)}`;
  }

  function isEndpointSelected() {
    if (selectedLiftId === null || selectedPylonIdx < 0) return false;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return false;
    return selectedPylonIdx === 0 || selectedPylonIdx === lift.pylons.length - 1;
  }

  function hasSelection() {
    return selectedLiftId !== null && selectedPylonIdx >= 0;
  }

  function pickPylonAtRay(ray) {
    const polesMap = getLiftsCtrl()?.liftPolesById;
    if (!polesMap) return null;

    let best = null;
    let bestCamDist = Infinity;

    for (const [liftId, poles] of polesMap.entries()) {
      for (let i = 0; i < poles.length; i++) {
        const pole = poles[i];
        const segs = pole.segments || [];
        for (let k = 0; k < segs.length; k++) {
          const [a, b, r] = segs[k];
          sSegA.set(a[0], a[1], a[2]);
          sSegB.set(b[0], b[1], b[2]);
          const hitR = Math.max((r || 0.13) * 2.4, 0.36);
          const distSq = ray.distanceSqToSegment(sSegA, sSegB, sPtRay, sPtSeg);
          if (distSq <= hitR * hitR) {
            const camD = camera.position.distanceTo(sPtRay);
            if (camD < bestCamDist) {
              bestCamDist = camD;
              best = {
                liftId,
                pylonIdx: Number.isInteger(pole.pylonIdx) ? pole.pylonIdx : i,
                distance: camD,
                point: sPtRay.clone(),
              };
            }
          }
        }
      }
    }
    return best;
  }

  // ── Inspector UI ──────────────────────────────────────────────────────────
  const inspector = document.createElement('aside');
  inspector.className = 'house-inspector pylon-inspector';
  inspector.innerHTML = `
    <div class="house-inspector-head">
      <div class="pylon-title-wrap">
        <span class="house-inspector-title pylon-title" id="pi-lift-name">Lift</span>
        <span class="pylon-subtitle" id="pi-role">Pylon</span>
      </div>
      <button type="button" class="editor-btn" id="pi-focus-btn" title="Focus camera">Focus</button>
    </div>

    <div class="pylon-lift-type-row">
      <label for="pi-lift-type">Lift Type</label>
      <select id="pi-lift-type" aria-label="Lift type">
        <option value="tbar_blue">T-Bar (Blue П-Portal)</option>
        <option value="tbar_green">T-Bar (Tilted Green)</option>
        <option value="chair_lift">Chairlift</option>
        <option value="rope_tow">Rope Tow (Baby Lift)</option>
      </select>
    </div>

    <div class="pylon-nav-row">
      <button type="button" class="editor-btn pylon-nav-btn" id="pi-prev-btn" title="Previous pylon ([)">&lt;</button>
      <select id="pi-pylon-select" aria-label="Select pylon"></select>
      <button type="button" class="editor-btn pylon-nav-btn" id="pi-next-btn" title="Next pylon (])">&gt;</button>
    </div>

    <div id="pi-endpoint-section" class="pylon-section">
      <div class="house-gizmo-modes pylon-gizmo-modes">
        <button type="button" class="house-gizmo-btn is-active" data-pylon-gizmo="translate">Move (G)</button>
        <button type="button" class="house-gizmo-btn" data-pylon-gizmo="rotate">Rotate (R)</button>
      </div>
      <div class="house-form-grid">
        <div class="house-field">
          <label for="pi-x">Pos X</label>
          <input id="pi-x" type="number" step="0.1" />
        </div>
        <div class="house-field">
          <label for="pi-z">Pos Z</label>
          <input id="pi-z" type="number" step="0.1" />
        </div>

        <div class="house-field is-full">
          <div class="pylon-label-row">
            <label for="pi-height">Height (u)</label>
            <span class="pylon-default-hint" id="pi-height-hint">Auto: 1.00</span>
          </div>
          <div class="pylon-height-row">
            <input id="pi-height" type="number" step="0.05" min="0.15" max="4.0" />
            <input id="pi-height-range" type="range" min="0.15" max="3.0" step="0.05" />
            <button type="button" class="editor-btn" id="pi-height-reset" title="Reset to default height">Auto</button>
          </div>
        </div>

        <div class="house-field is-full">
          <div class="pylon-label-row">
            <label>Station Type</label>
            <span class="pylon-default-hint" id="pi-type-hint">Auto: roofed</span>
          </div>
          <div class="pylon-type-row">
            <div class="pylon-type-seg" role="group" aria-label="Station Type">
              <button type="button" class="pylon-type-btn" data-station-type="roofed">Roofed</button>
              <button type="button" class="pylon-type-btn" data-station-type="unroofed">Unroofed</button>
            </div>
            <button type="button" class="editor-btn" id="pi-type-reset" title="Reset to default type">Auto</button>
          </div>
        </div>

        <div class="house-field is-full">
          <div class="pylon-label-row">
            <label for="pi-rot-deg">Yaw Offset (deg)</label>
            <button type="button" class="editor-btn pylon-mini-reset" id="pi-rot-reset" title="Reset yaw offset to 0°">Auto (0°)</button>
          </div>
          <div class="pylon-rot-row">
            <input id="pi-rot-deg" type="number" step="1" min="-180" max="180" />
            <input id="pi-rot-range" type="range" min="-180" max="180" step="1" />
          </div>
        </div>
      </div>
      <div class="pylon-meta" id="pi-meta"></div>
    </div>

    <div id="pi-mid-section" class="pylon-section">
      <div id="pi-badges" class="pylon-badges"></div>
      <div class="pylon-big-slider-wrap">
        <div class="pylon-big-slider-head">
          <label for="pi-u-range">Track Position</label>
          <div class="pylon-u-input-wrap">
            <input id="pi-u-num" type="number" step="0.1" min="0.5" max="99.5" />
            <span class="pylon-u-unit">%</span>
          </div>
        </div>
        <input id="pi-u-range" class="pylon-big-range" type="range" min="0.5" max="99.5" step="0.1" />
        <div class="pylon-u-bounds" id="pi-u-bounds">Range: 0.5% – 99.5%</div>
      </div>

      <div class="house-field is-full">
        <div class="pylon-label-row">
          <label for="pi-mid-lat">Left–Right Offset (u)</label>
          <span class="pylon-default-hint">&larr; Left / Right &rarr;</span>
        </div>
        <div class="pylon-height-row">
          <input id="pi-mid-lat" type="number" step="0.05" />
          <input id="pi-mid-lat-range" type="range" min="-6" max="6" step="0.05" />
          <button type="button" class="editor-btn" id="pi-mid-lat-reset" title="Center pylon on straight line">Center (0)</button>
        </div>
      </div>

      <div class="house-field is-full">
        <div class="pylon-label-row">
          <label for="pi-mid-height">Height (u)</label>
          <span class="pylon-default-hint" id="pi-mid-height-hint">Auto: 1.35</span>
        </div>
        <div class="pylon-height-row">
          <input id="pi-mid-height" type="number" step="0.05" min="0.15" max="4.0" />
          <input id="pi-mid-height-range" type="range" min="0.15" max="3.0" step="0.05" />
          <button type="button" class="editor-btn" id="pi-mid-height-reset" title="Reset to default height">Auto</button>
        </div>
      </div>
    </div>

    <div id="pi-ramp-section" class="pylon-ramp-card" hidden>
      <div class="pylon-ramp-head">
        <label>Top Exit</label>
        <button type="button" class="editor-btn pylon-mini-reset" id="pi-ramp-focus" title="Focus camera on exit ramp" hidden>Focus</button>
      </div>
      <div class="pylon-type-seg" role="group" aria-label="Top Exit Mode">
        <button type="button" class="pylon-type-btn" data-exit-mode="pillar">End Pillar</button>
        <button type="button" class="pylon-type-btn" data-exit-mode="ramp">Throw Ramp</button>
      </div>
      <div id="pi-ramp-fields" class="pylon-ramp-fields" hidden>
        <div class="house-field is-full">
          <div class="pylon-label-row">
            <label for="pi-ramp-u-num">Position (% from bottom)</label>
            <span class="pylon-default-hint" id="pi-ramp-dist-hint">—</span>
          </div>
          <div class="pylon-ramp-u-row">
            <div class="pylon-u-input-wrap">
              <input id="pi-ramp-u-num" type="number" step="0.1" min="5" max="99.5" />
              <span class="pylon-u-unit">%</span>
            </div>
            <input id="pi-ramp-u-range" type="range" min="5" max="99.5" step="0.1" />
          </div>
        </div>
        <div class="house-field is-full">
          <div class="pylon-label-row">
            <label for="pi-ramp-width">Ramp Width (u)</label>
            <span class="pylon-default-hint" id="pi-ramp-width-hint">Auto: 0.80</span>
          </div>
          <div class="pylon-height-row">
            <input id="pi-ramp-width" type="number" step="0.05" min="0.2" max="4.0" />
            <input id="pi-ramp-width-range" type="range" min="0.3" max="2.5" step="0.05" />
            <button type="button" class="editor-btn" id="pi-ramp-width-reset" title="Reset to default ramp width">Auto</button>
          </div>
        </div>
        <div class="house-field is-full">
          <div class="pylon-label-row">
            <label for="pi-ramp-lat">Left–Right Offset (u)</label>
            <span class="pylon-default-hint">&larr; Left / Right &rarr; (track unaffected)</span>
          </div>
          <div class="pylon-height-row">
            <input id="pi-ramp-lat" type="number" step="0.05" />
            <input id="pi-ramp-lat-range" type="range" min="-3" max="3" step="0.05" />
            <button type="button" class="editor-btn" id="pi-ramp-lat-reset" title="Center ramp on lift line">Center (0)</button>
          </div>
        </div>
      </div>
    </div>

    <div class="pylon-manage-row">
      <button type="button" class="editor-btn pylon-add-btn" id="pi-add-btn" title="Insert a new intermediate pylon after this one (or before the top station)">+ Add Pylon</button>
      <button type="button" class="editor-btn is-danger" id="pi-del-btn" title="Delete this intermediate pylon" hidden>Delete</button>
    </div>

    <div class="house-inspector-actions">
      <button type="button" class="editor-btn" id="pi-even-btn" title="Space intermediate pylons evenly while keeping left-right offsets">Evenly Space</button>
      <button type="button" class="editor-btn is-primary" id="pi-done-btn">Done</button>
    </div>
  `;
  inspector.addEventListener('pointerdown', (e) => e.stopPropagation());
  inspector.addEventListener('pointerup', (e) => e.stopPropagation());
  document.body.appendChild(inspector);

  const liftNameEl = inspector.querySelector('#pi-lift-name');
  const roleEl = inspector.querySelector('#pi-role');
  const liftTypeSelect = inspector.querySelector('#pi-lift-type');
  const prevBtn = inspector.querySelector('#pi-prev-btn');
  const nextBtn = inspector.querySelector('#pi-next-btn');
  const pylonSelect = inspector.querySelector('#pi-pylon-select');
  const endpointSection = inspector.querySelector('#pi-endpoint-section');
  const midSection = inspector.querySelector('#pi-mid-section');
  const gizmoBtns = Array.from(inspector.querySelectorAll('[data-pylon-gizmo]'));
  const xInput = inspector.querySelector('#pi-x');
  const zInput = inspector.querySelector('#pi-z');
  const heightInput = inspector.querySelector('#pi-height');
  const heightRange = inspector.querySelector('#pi-height-range');
  const heightHintEl = inspector.querySelector('#pi-height-hint');
  const heightResetBtn = inspector.querySelector('#pi-height-reset');
  const typeBtns = Array.from(inspector.querySelectorAll('[data-station-type]'));
  const typeHintEl = inspector.querySelector('#pi-type-hint');
  const typeResetBtn = inspector.querySelector('#pi-type-reset');
  const rotDegInput = inspector.querySelector('#pi-rot-deg');
  const rotRangeInput = inspector.querySelector('#pi-rot-range');
  const rotResetBtn = inspector.querySelector('#pi-rot-reset');
  const metaEl = inspector.querySelector('#pi-meta');
  const badgesEl = inspector.querySelector('#pi-badges');
  const uRangeInput = inspector.querySelector('#pi-u-range');
  const uNumInput = inspector.querySelector('#pi-u-num');
  const uBoundsEl = inspector.querySelector('#pi-u-bounds');
  const midLatInput = inspector.querySelector('#pi-mid-lat');
  const midLatRange = inspector.querySelector('#pi-mid-lat-range');
  const midLatResetBtn = inspector.querySelector('#pi-mid-lat-reset');
  const midHeightInput = inspector.querySelector('#pi-mid-height');
  const midHeightRange = inspector.querySelector('#pi-mid-height-range');
  const midHeightHintEl = inspector.querySelector('#pi-mid-height-hint');
  const midHeightResetBtn = inspector.querySelector('#pi-mid-height-reset');
  const rampSection = inspector.querySelector('#pi-ramp-section');
  const rampFocusBtn = inspector.querySelector('#pi-ramp-focus');
  const exitModeBtns = Array.from(inspector.querySelectorAll('[data-exit-mode]'));
  const rampFields = inspector.querySelector('#pi-ramp-fields');
  const rampUNumInput = inspector.querySelector('#pi-ramp-u-num');
  const rampURangeInput = inspector.querySelector('#pi-ramp-u-range');
  const rampDistHintEl = inspector.querySelector('#pi-ramp-dist-hint');
  const rampWidthInput = inspector.querySelector('#pi-ramp-width');
  const rampWidthRange = inspector.querySelector('#pi-ramp-width-range');
  const rampWidthHintEl = inspector.querySelector('#pi-ramp-width-hint');
  const rampWidthResetBtn = inspector.querySelector('#pi-ramp-width-reset');
  const rampLatInput = inspector.querySelector('#pi-ramp-lat');
  const rampLatRange = inspector.querySelector('#pi-ramp-lat-range');
  const rampLatResetBtn = inspector.querySelector('#pi-ramp-lat-reset');
  const addPylonBtn = inspector.querySelector('#pi-add-btn');
  const delPylonBtn = inspector.querySelector('#pi-del-btn');
  const evenBtn = inspector.querySelector('#pi-even-btn');

  function applyGizmoMode(mode) {
    const endpoint = isEndpointSelected();
    gizmoMode = endpoint && mode === 'rotate' ? 'rotate' : 'translate';
    for (const btn of gizmoBtns) {
      btn.classList.toggle('is-active', btn.dataset.pylonGizmo === gizmoMode);
    }
    if (!hasSelection()) {
      transformControls.detach();
      return;
    }
    transformControls.setMode(gizmoMode);
    if (gizmoMode === 'rotate' && endpoint) {
      transformControls.showX = false;
      transformControls.showY = true;
      transformControls.showZ = false;
      transformControls.setSpace('local');
    } else {
      transformControls.showX = true;
      transformControls.showY = false;
      transformControls.showZ = true;
      transformControls.setSpace('world');
    }
  }

  function updateOverlay() {
    if (!hasSelection()) {
      selectionBox.visible = false;
      guideLine.visible = false;
      actualPathLine.visible = false;
      markerInst.visible = false;
      return;
    }
    const lift = getLiftById(selectedLiftId);
    if (!lift) {
      selectionBox.visible = false;
      guideLine.visible = false;
      actualPathLine.visible = false;
      markerInst.visible = false;
      return;
    }

    const resolved = resolveLiftPylons(lift, sampleTerrainY);
    const pylons = resolved.pylons;
    const pFirst = pylons[0]?.pos;
    const pLast = pylons[pylons.length - 1]?.pos;

    if (pFirst && pLast) {
      const attr = guideGeo.getAttribute('position');
      for (let i = 0; i <= GUIDE_SEGMENTS; i++) {
        const t = i / GUIDE_SEGMENTS;
        const gx = pFirst[0] + (pLast[0] - pFirst[0]) * t;
        const gz = pFirst[2] + (pLast[2] - pFirst[2]) * t;
        const gy = sampleTerrainY ? sampleTerrainY(gx, gz) + 0.08 : pFirst[1] + (pLast[1] - pFirst[1]) * t;
        attr.setXYZ(i, gx, gy, gz);
      }
      attr.needsUpdate = true;
      guideLine.visible = true;
    } else {
      guideLine.visible = false;
    }

    // Actual pylon-to-pylon path polyline hugging terrain
    if (pylons.length >= 2) {
      const aAttr = actualPathGeo.getAttribute('position');
      let vCount = 0;
      const maxVerts = MAX_ACTUAL_PATH_PTS;
      for (let i = 0; i < pylons.length - 1 && vCount < maxVerts - 1; i++) {
        const a = pylons[i].pos;
        const b = pylons[i + 1].pos;
        const segLen = Math.hypot(b[0] - a[0], b[2] - a[2]);
        const steps = Math.max(1, Math.min(8, Math.ceil(segLen / 2.2)));
        for (let s = 0; s < steps && vCount < maxVerts - 1; s++) {
          const t = s / steps;
          const px = a[0] + (b[0] - a[0]) * t;
          const pz = a[2] + (b[2] - a[2]) * t;
          const py = sampleTerrainY ? sampleTerrainY(px, pz) + 0.14 : a[1] + (b[1] - a[1]) * t + 0.14;
          aAttr.setXYZ(vCount++, px, py, pz);
        }
      }
      const last = pylons[pylons.length - 1].pos;
      const lastY = sampleTerrainY ? sampleTerrainY(last[0], last[2]) + 0.14 : last[1] + 0.14;
      aAttr.setXYZ(vCount++, last[0], lastY, last[2]);
      aAttr.needsUpdate = true;
      actualPathGeo.setDrawRange(0, vCount);
      actualPathLine.visible = vCount >= 2;
    } else {
      actualPathLine.visible = false;
    }

    const count = Math.min(pylons.length, MAX_MARKER_PYLONS);
    markerInst.count = count;
    for (let i = 0; i < count; i++) {
      const py = pylons[i];
      const isSel = i === selectedPylonIdx;
      const isEnd = i === 0 || i === pylons.length - 1;
      const sc = isSel ? 1.55 : isEnd ? 1.15 : 0.78;
      sDummy.position.set(py.pos[0], py.pos[1] + py.height + 0.32, py.pos[2]);
      sDummy.scale.set(sc, sc, sc);
      sDummy.updateMatrix();
      markerInst.setMatrixAt(i, sDummy.matrix);
      sColor.setHex(isSel ? 0xfbbf24 : isEnd ? 0x38bdf8 : 0xe0f2fe);
      markerInst.setColorAt(i, sColor);
    }
    markerInst.instanceMatrix.needsUpdate = true;
    if (markerInst.instanceColor) markerInst.instanceColor.needsUpdate = true;
    markerInst.visible = count > 0;

    // Update wireframe selection box around selected pylon
    const selHitList = getLiftsCtrl()?.liftPolesById?.get(selectedLiftId);
    const selHit = selHitList?.find((h) => h.pylonIdx === selectedPylonIdx);
    const selPy = pylons[selectedPylonIdx];
    if (selHit) {
      const minY = Math.min(selHit.base[1], selHit.top[1]) - 0.08;
      const maxY = Math.max(selHit.base[1], selHit.top[1]) + 0.14;
      const spanX = Math.max(0.75, Math.abs(selHit.top[0] - selHit.base[0]) + 0.75);
      const spanZ = Math.max(0.75, Math.abs(selHit.top[2] - selHit.base[2]) + 0.75);
      selectionBox.position.set(
        (selHit.base[0] + selHit.top[0]) * 0.5,
        (minY + maxY) * 0.5,
        (selHit.base[2] + selHit.top[2]) * 0.5
      );
      selectionBox.scale.set(spanX, Math.max(0.45, maxY - minY), spanZ);
      selectionBox.visible = true;
    } else if (selPy) {
      const h = Math.max(0.45, selPy.height + 0.25);
      selectionBox.position.set(selPy.pos[0], selPy.pos[1] + h * 0.5, selPy.pos[2]);
      selectionBox.scale.set(0.85, h, 0.85);
      selectionBox.visible = true;
    } else {
      selectionBox.visible = false;
    }
  }

  function syncProxyToSelection() {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const resolved = resolveLiftPylons(lift, sampleTerrainY);
    const py = resolved.pylons[selectedPylonIdx];
    if (!py) return;
    gizmoProxy.position.set(py.pos[0], py.pos[1], py.pos[2]);
    gizmoProxy.rotation.set(0, py.isEndpoint ? (py.rot || 0) : 0, 0);
  }

  function populatePylonSelect(lift, resolvedPylons) {
    pylonSelect.innerHTML = '';
    for (let i = 0; i < resolvedPylons.length; i++) {
      const opt = document.createElement('option');
      opt.value = String(i);
      const pct = (resolvedPylons[i].u * 100).toFixed(1);
      opt.textContent = `${i}: ${getPylonRoleLabel(lift, i)} (${pct}%)`;
      pylonSelect.appendChild(opt);
    }
    pylonSelect.value = String(selectedPylonIdx);
  }

  function syncMidLatRangeBounds(latVal) {
    const lo = Math.min(-6, Math.floor(latVal - 1));
    const hi = Math.max(6, Math.ceil(latVal + 1));
    midLatRange.min = String(lo);
    midLatRange.max = String(hi);
    midLatRange.value = String(round2(latVal));
    midLatInput.value = String(round2(latVal));
  }

  function syncRampLatRangeBounds(latVal) {
    const lo = Math.min(-3, Math.floor(latVal - 1));
    const hi = Math.max(3, Math.ceil(latVal + 1));
    rampLatRange.min = String(lo);
    rampLatRange.max = String(hi);
    rampLatRange.value = String(round2(latVal));
    rampLatInput.value = String(round2(latVal));
  }

  function syncRampInspector(lift, resolved) {
    const isTbar = getLiftFlags(lift).isTbar;
    rampSection.hidden = !isTbar;
    if (!isTbar) return;

    const r = resolveLiftExitRamp(lift, resolved.pylons, sampleTerrainY);
    const mode = r ? 'ramp' : 'pillar';
    for (const btn of exitModeBtns) {
      btn.classList.toggle('is-active', btn.dataset.exitMode === mode);
    }
    rampFocusBtn.hidden = !r;
    rampFields.hidden = !r;
    if (!r) return;

    const minPct = Math.round(r.minU * 1000) / 10;
    const maxPct = Math.round(r.maxU * 1000) / 10;
    const curPct = Math.round(clamp(r.u * 100, minPct, maxPct) * 10) / 10;
    rampURangeInput.min = String(minPct);
    rampURangeInput.max = String(Math.max(minPct, maxPct));
    rampURangeInput.value = String(curPct);
    rampUNumInput.min = String(minPct);
    rampUNumInput.max = String(Math.max(minPct, maxPct));
    rampUNumInput.value = String(curPct);
    rampDistHintEl.textContent = `${(r.distFromTopXZ / UNIT_PER_M).toFixed(1)} m from top`;

    rampWidthInput.value = round2(r.width);
    rampWidthRange.value = clamp(r.width, 0.3, 2.5);
    rampWidthHintEl.textContent = r.hasCustomWidth
      ? `Default: ${round2(r.defaultWidth)}`
      : `Auto: ${round2(r.defaultWidth)}`;

    syncRampLatRangeBounds(r.lat || 0);
  }

  function syncInspector() {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const resolved = resolveLiftPylons(lift, sampleTerrainY);
    const py = resolved.pylons[selectedPylonIdx];
    if (!py) return;

    const n = resolved.pylons.length;
    liftNameEl.textContent = lift.name || `Lift ${lift.id}`;
    roleEl.textContent = `${getPylonRoleLabel(lift, selectedPylonIdx)} (${selectedPylonIdx + 1}/${n})`;
    liftTypeSelect.value = getLiftTypePreset(lift);
    prevBtn.disabled = selectedPylonIdx <= 0;
    nextBtn.disabled = selectedPylonIdx >= n - 1;
    evenBtn.hidden = n <= 2;
    delPylonBtn.hidden = !canDeletePylon(lift, selectedPylonIdx);
    addPylonBtn.title =
      selectedPylonIdx >= n - 1
        ? 'Insert a new intermediate pylon before the top station'
        : 'Insert a new intermediate pylon after this one';

    populatePylonSelect(lift, resolved.pylons);

    if (py.isEndpoint) {
      endpointSection.hidden = false;
      midSection.hidden = true;

      xInput.value = round2(py.pos[0]);
      zInput.value = round2(py.pos[2]);

      const defH = py.defaultHeight;
      heightInput.value = round2(py.height);
      heightRange.value = clamp(py.height, 0.15, 3.0);
      heightHintEl.textContent = py.hasCustomHeight ? `Default: ${round2(defH)}` : `Auto: ${round2(defH)}`;

      const defType = py.defaultStationType;
      typeHintEl.textContent = py.hasCustomStationType ? `Default: ${defType}` : `Auto: ${defType}`;
      for (const btn of typeBtns) {
        btn.classList.toggle('is-active', btn.dataset.stationType === py.stationType);
      }

      const deg = Math.round(THREE.MathUtils.radToDeg(py.rot || 0));
      rotDegInput.value = deg;
      rotRangeInput.value = deg;

      metaEl.textContent = `Length: ${lift.length_m ?? '—'} m • ${n} pylons`;
    } else {
      endpointSection.hidden = true;
      midSection.hidden = false;

      badgesEl.innerHTML = '';
      if (lift.pylons[selectedPylonIdx]?.is_mid_station) {
        const b = document.createElement('span');
        b.className = 'pylon-badge';
        b.textContent = '12-та станція Mid-Station';
        badgesEl.appendChild(b);
      }
      if (lift.pylons[selectedPylonIdx]?.is_entry) {
        const b = document.createElement('span');
        b.className = 'pylon-badge';
        b.textContent = 'Entry Pylon';
        badgesEl.appendChild(b);
      }

      const prevU = resolved.pylons[selectedPylonIdx - 1].u;
      const nextU = resolved.pylons[selectedPylonIdx + 1].u;
      const minPct = Math.round((prevU * 100 + 0.5) * 10) / 10;
      const maxPct = Math.round((nextU * 100 - 0.5) * 10) / 10;
      const curPct = Math.round(clamp(py.u * 100, minPct, maxPct) * 10) / 10;

      uRangeInput.min = String(minPct);
      uRangeInput.max = String(Math.max(minPct, maxPct));
      uRangeInput.value = String(curPct);
      uNumInput.min = String(minPct);
      uNumInput.max = String(Math.max(minPct, maxPct));
      uNumInput.value = String(curPct);
      uBoundsEl.textContent = `Range: ${minPct.toFixed(1)}% – ${Math.max(minPct, maxPct).toFixed(1)}%`;

      syncMidLatRangeBounds(py.lat || 0);

      const defH = py.defaultHeight;
      midHeightInput.value = round2(py.height);
      midHeightRange.value = clamp(py.height, 0.15, 3.0);
      midHeightHintEl.textContent = py.hasCustomHeight ? `Default: ${round2(defH)}` : `Auto: ${round2(defH)}`;
    }

    syncRampInspector(lift, resolved);
  }

  function scheduleRebuild() {
    dirty = true;
    updateOverlay();
    if (rebuildRaf) return;
    rebuildRaf = requestAnimationFrame(() => {
      rebuildRaf = 0;
      onLiftsChanged?.();
      updateOverlay();
      if (hasSelection()) {
        syncProxyToSelection();
      }
    });
  }

  function markEndpointPositionEdited(lift, idx, x, z) {
    bakeWestBotExtendIfNeeded(lift, sampleTerrainY);
    ensureLiftEditablePylons(lift, sampleTerrainY);
    const py = lift.pylons[idx];
    const y = sampleTerrainY ? sampleTerrainY(x, z) : py.pos[1];
    py.pos = [round4(x), round4(y), round4(z)];
    syncLiftGeometryFromPylons(lift, sampleTerrainY);
  }

  function onGizmoObjectChange() {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;

    if (isEndpointSelected()) {
      if (gizmoMode === 'translate') {
        const x = gizmoProxy.position.x;
        const z = gizmoProxy.position.z;
        const y = sampleTerrainY ? sampleTerrainY(x, z) : gizmoProxy.position.y;
        gizmoProxy.position.y = y;
        markEndpointPositionEdited(lift, selectedPylonIdx, x, z);
        xInput.value = round2(x);
        zInput.value = round2(z);
        metaEl.textContent = `Length: ${lift.length_m ?? '—'} m • ${lift.pylons.length} pylons`;
        syncRampInspector(lift, resolveLiftPylons(lift, sampleTerrainY));
        scheduleRebuild();
      } else if (gizmoMode === 'rotate') {
        const yaw = normalizeAngleRad(gizmoProxy.rotation.y);
        gizmoProxy.rotation.set(0, yaw, 0);
        const py = lift.pylons[selectedPylonIdx];
        if (Math.abs(yaw) <= 0.004) {
          delete py.rot;
        } else {
          py.rot = round4(yaw);
        }
        const deg = Math.round(THREE.MathUtils.radToDeg(yaw));
        rotDegInput.value = deg;
        rotRangeInput.value = deg;
        scheduleRebuild();
      }
      return;
    }

    // Intermediate pylon dragged with XZ Move gizmo: project onto (u, lat) and clamp u between neighbors
    ensureLiftEditablePylons(lift, sampleTerrainY);
    const resolved = resolveLiftPylons(lift, sampleTerrainY);
    const prevU = resolved.pylons[selectedPylonIdx - 1].u;
    const nextU = resolved.pylons[selectedPylonIdx + 1].u;
    const minU = prevU + 0.005;
    const maxU = Math.max(minU, nextU - 0.005);

    const proj = projectXZToLiftTrack(lift, gizmoProxy.position.x, gizmoProxy.position.z, sampleTerrainY);
    const clampedU = clamp(proj.u, minU, maxU);
    const py = lift.pylons[selectedPylonIdx];
    py.u = round5(clampedU);
    if (Math.abs(proj.lat) <= 0.005) {
      delete py.lat;
    } else {
      py.lat = round4(proj.lat);
    }
    syncLiftGeometryFromPylons(lift, sampleTerrainY);

    const updatedPy = resolveLiftPylons(lift, sampleTerrainY).pylons[selectedPylonIdx];
    gizmoProxy.position.set(updatedPy.pos[0], updatedPy.pos[1], updatedPy.pos[2]);

    const pct = clampedU * 100;
    uRangeInput.value = String(round2(pct));
    uNumInput.value = String(Math.round(pct * 10) / 10);
    syncMidLatRangeBounds(updatedPy.lat || 0);
    const opt = pylonSelect.options[selectedPylonIdx];
    if (opt) {
      opt.textContent = `${selectedPylonIdx}: ${getPylonRoleLabel(lift, selectedPylonIdx)} (${pct.toFixed(1)}%)`;
    }
    scheduleRebuild();
  }

  function onGizmoDraggingChanged(dragging) {
    if (!dragging && hasSelection()) {
      syncProxyToSelection();
      syncInspector();
      updateOverlay();
    }
  }

  // ── Inspector Event Listeners ─────────────────────────────────────────────
  liftTypeSelect.addEventListener('change', () => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const nextPreset = liftTypeSelect.value;
    setLiftTypePreset(lift, nextPreset, sampleTerrainY);
    syncProxyToSelection();
    syncInspector();
    scheduleRebuild();
    hud?.showToast?.(`Set ${lift.name} type to ${liftTypeSelect.options[liftTypeSelect.selectedIndex]?.text || nextPreset}`, 2000);
  });

  for (const btn of gizmoBtns) {
    btn.addEventListener('click', () => applyGizmoMode(btn.dataset.pylonGizmo));
  }

  prevBtn.addEventListener('click', () => stepPylon(-1));
  nextBtn.addEventListener('click', () => stepPylon(1));
  pylonSelect.addEventListener('change', () => {
    const idx = parseInt(pylonSelect.value, 10);
    if (Number.isInteger(idx) && selectedLiftId !== null) {
      selectPylon(selectedLiftId, idx, { focus: false });
    }
  });

  const handlePosInput = () => {
    if (!isEndpointSelected()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const cur = resolveLiftPylons(lift, sampleTerrainY).pylons[selectedPylonIdx].pos;
    const x = Number.isFinite(parseFloat(xInput.value)) ? parseFloat(xInput.value) : cur[0];
    const z = Number.isFinite(parseFloat(zInput.value)) ? parseFloat(zInput.value) : cur[2];
    markEndpointPositionEdited(lift, selectedPylonIdx, x, z);
    syncProxyToSelection();
    metaEl.textContent = `Length: ${lift.length_m ?? '—'} m • ${lift.pylons.length} pylons`;
    syncRampInspector(lift, resolveLiftPylons(lift, sampleTerrainY));
    scheduleRebuild();
  };
  xInput.addEventListener('change', handlePosInput);
  zInput.addEventListener('change', handlePosInput);

  const applyPylonHeight = (val, inputEl, rangeEl, hintEl) => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const h = clamp(parseFloat(val) || 0.5, 0.15, 4.0);
    const py = lift.pylons[selectedPylonIdx];
    const defH = getDefaultPylonHeight(lift, py, selectedPylonIdx, lift.pylons.length);
    if (Math.abs(h - defH) <= 0.005) {
      delete py.height;
      hintEl.textContent = `Auto: ${round2(defH)}`;
    } else {
      py.height = round4(h);
      hintEl.textContent = `Default: ${round2(defH)}`;
    }
    inputEl.value = round2(h);
    rangeEl.value = clamp(h, 0.15, 3.0);
    scheduleRebuild();
  };

  const resetPylonHeight = (inputEl, rangeEl, hintEl) => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const py = lift.pylons[selectedPylonIdx];
    delete py.height;
    const defH = getDefaultPylonHeight(lift, py, selectedPylonIdx, lift.pylons.length);
    inputEl.value = round2(defH);
    rangeEl.value = clamp(defH, 0.15, 3.0);
    hintEl.textContent = `Auto: ${round2(defH)}`;
    scheduleRebuild();
  };

  heightInput.addEventListener('change', () => applyPylonHeight(heightInput.value, heightInput, heightRange, heightHintEl));
  heightRange.addEventListener('input', () => applyPylonHeight(heightRange.value, heightInput, heightRange, heightHintEl));
  heightResetBtn.addEventListener('click', () => resetPylonHeight(heightInput, heightRange, heightHintEl));

  midHeightInput.addEventListener('change', () => applyPylonHeight(midHeightInput.value, midHeightInput, midHeightRange, midHeightHintEl));
  midHeightRange.addEventListener('input', () => applyPylonHeight(midHeightRange.value, midHeightInput, midHeightRange, midHeightHintEl));
  midHeightResetBtn.addEventListener('click', () => resetPylonHeight(midHeightInput, midHeightRange, midHeightHintEl));

  for (const btn of typeBtns) {
    btn.addEventListener('click', () => {
      if (!isEndpointSelected()) return;
      const lift = getLiftById(selectedLiftId);
      if (!lift) return;
      const nextType = btn.dataset.stationType;
      const py = lift.pylons[selectedPylonIdx];
      const defType = getDefaultStationType(lift, selectedPylonIdx, lift.pylons.length);
      if (nextType === defType) {
        delete py.station_type;
        typeHintEl.textContent = `Auto: ${defType}`;
      } else {
        py.station_type = nextType;
        typeHintEl.textContent = `Default: ${defType}`;
      }
      for (const b of typeBtns) {
        b.classList.toggle('is-active', b.dataset.stationType === nextType);
      }
      scheduleRebuild();
    });
  }
  typeResetBtn.addEventListener('click', () => {
    if (!isEndpointSelected()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const py = lift.pylons[selectedPylonIdx];
    delete py.station_type;
    const defType = getDefaultStationType(lift, selectedPylonIdx, lift.pylons.length);
    typeHintEl.textContent = `Auto: ${defType}`;
    for (const b of typeBtns) {
      b.classList.toggle('is-active', b.dataset.stationType === defType);
    }
    scheduleRebuild();
  });

  const applyRotDeg = (degVal) => {
    if (!isEndpointSelected()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const deg = clamp(parseFloat(degVal) || 0, -180, 180);
    const yaw = normalizeAngleRad(THREE.MathUtils.degToRad(deg));
    const py = lift.pylons[selectedPylonIdx];
    if (Math.abs(yaw) <= 0.004) {
      delete py.rot;
    } else {
      py.rot = round4(yaw);
    }
    rotDegInput.value = Math.round(deg);
    rotRangeInput.value = Math.round(deg);
    syncProxyToSelection();
    scheduleRebuild();
  };
  rotDegInput.addEventListener('input', () => applyRotDeg(rotDegInput.value));
  rotRangeInput.addEventListener('input', () => applyRotDeg(rotRangeInput.value));
  rotResetBtn.addEventListener('click', () => applyRotDeg(0));

  const applyTrackPercent = (pctVal) => {
    if (!hasSelection() || isEndpointSelected()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    ensureLiftEditablePylons(lift, sampleTerrainY);
    const resolved = resolveLiftPylons(lift, sampleTerrainY);
    const prevU = resolved.pylons[selectedPylonIdx - 1].u;
    const nextU = resolved.pylons[selectedPylonIdx + 1].u;
    const minPct = prevU * 100 + 0.5;
    const maxPct = Math.max(minPct, nextU * 100 - 0.5);
    const pct = clamp(parseFloat(pctVal) || minPct, minPct, maxPct);
    const nextUVal = pct / 100;

    lift.pylons[selectedPylonIdx].u = round5(nextUVal);
    syncLiftGeometryFromPylons(lift, sampleTerrainY);
    syncProxyToSelection();

    uRangeInput.value = String(round2(pct));
    uNumInput.value = String(Math.round(pct * 10) / 10);
    const opt = pylonSelect.options[selectedPylonIdx];
    if (opt) {
      opt.textContent = `${selectedPylonIdx}: ${getPylonRoleLabel(lift, selectedPylonIdx)} (${pct.toFixed(1)}%)`;
    }
    scheduleRebuild();
  };
  uRangeInput.addEventListener('input', () => applyTrackPercent(uRangeInput.value));
  uNumInput.addEventListener('change', () => applyTrackPercent(uNumInput.value));

  const applyMidLat = (latVal) => {
    if (!hasSelection() || isEndpointSelected()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    ensureLiftEditablePylons(lift, sampleTerrainY);
    const lat = Number.isFinite(parseFloat(latVal)) ? parseFloat(latVal) : 0;
    const py = lift.pylons[selectedPylonIdx];
    if (Math.abs(lat) <= 0.005) {
      delete py.lat;
    } else {
      py.lat = round4(lat);
    }
    syncLiftGeometryFromPylons(lift, sampleTerrainY);
    syncProxyToSelection();
    syncMidLatRangeBounds(Math.abs(lat) <= 0.005 ? 0 : lat);
    scheduleRebuild();
  };
  midLatInput.addEventListener('change', () => applyMidLat(midLatInput.value));
  midLatRange.addEventListener('input', () => applyMidLat(midLatRange.value));
  midLatResetBtn.addEventListener('click', () => applyMidLat(0));

  for (const btn of exitModeBtns) {
    btn.addEventListener('click', () => {
      if (!hasSelection()) return;
      const lift = getLiftById(selectedLiftId);
      if (!lift || !getLiftFlags(lift).isTbar) return;
      const nextMode = btn.dataset.exitMode;
      const resolved = resolveLiftPylons(lift, sampleTerrainY);
      if (nextMode === 'pillar') {
        if (!lift.exit_ramp) return;
        delete lift.exit_ramp;
      } else {
        if (lift.exit_ramp && typeof lift.exit_ramp === 'object') return;
        lift.exit_ramp = { u: getDefaultExitRampU(lift, resolved.pylons) };
      }
      syncRampInspector(lift, resolved);
      scheduleRebuild();
    });
  }

  rampFocusBtn.addEventListener('click', () => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const resolved = resolveLiftPylons(lift, sampleTerrainY);
    const r = resolveLiftExitRamp(lift, resolved.pylons, sampleTerrainY);
    if (r) {
      focusOnWorldPos?.(r.startPos[0], r.startPos[1] + 0.3, r.startPos[2], 6.0);
    }
  });

  const applyRampPercent = (pctVal) => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift?.exit_ramp) return;
    const resolved = resolveLiftPylons(lift, sampleTerrainY);
    const r0 = resolveLiftExitRamp(lift, resolved.pylons, sampleTerrainY);
    if (!r0) return;
    const minPct = r0.minU * 100;
    const maxPct = Math.max(minPct, r0.maxU * 100);
    const pct = clamp(parseFloat(pctVal) || minPct, minPct, maxPct);
    lift.exit_ramp.u = round5(pct / 100);
    const r1 = resolveLiftExitRamp(lift, resolved.pylons, sampleTerrainY);
    const shownPct = Math.round(pct * 10) / 10;
    rampURangeInput.value = String(shownPct);
    rampUNumInput.value = String(shownPct);
    rampDistHintEl.textContent = `${(r1.distFromTopXZ / UNIT_PER_M).toFixed(1)} m from top`;
    scheduleRebuild();
  };
  rampURangeInput.addEventListener('input', () => applyRampPercent(rampURangeInput.value));
  rampUNumInput.addEventListener('change', () => applyRampPercent(rampUNumInput.value));

  const applyRampWidth = (wVal) => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift?.exit_ramp) return;
    const defW = getDefaultExitRampWidth(lift);
    const w = clamp(parseFloat(wVal) || defW, 0.2, 4.0);
    if (Math.abs(w - defW) <= 0.005) {
      delete lift.exit_ramp.width;
      rampWidthHintEl.textContent = `Auto: ${round2(defW)}`;
    } else {
      lift.exit_ramp.width = round4(w);
      rampWidthHintEl.textContent = `Default: ${round2(defW)}`;
    }
    rampWidthInput.value = round2(w);
    rampWidthRange.value = clamp(w, 0.3, 2.5);
    scheduleRebuild();
  };
  rampWidthInput.addEventListener('change', () => applyRampWidth(rampWidthInput.value));
  rampWidthRange.addEventListener('input', () => applyRampWidth(rampWidthRange.value));
  rampWidthResetBtn.addEventListener('click', () => applyRampWidth(getDefaultExitRampWidth(getLiftById(selectedLiftId))));

  const applyRampLat = (latVal) => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift?.exit_ramp) return;
    const lat = Number.isFinite(parseFloat(latVal)) ? parseFloat(latVal) : 0;
    if (Math.abs(lat) <= 0.005) {
      delete lift.exit_ramp.lat;
    } else {
      lift.exit_ramp.lat = round4(lat);
    }
    syncRampLatRangeBounds(Math.abs(lat) <= 0.005 ? 0 : lat);
    scheduleRebuild();
  };
  rampLatInput.addEventListener('change', () => applyRampLat(rampLatInput.value));
  rampLatRange.addEventListener('input', () => applyRampLat(rampLatRange.value));
  rampLatResetBtn.addEventListener('click', () => applyRampLat(0));

  function addPylonAt(liftId, pylonIdx) {
    const lift = getLiftById(liftId);
    if (!lift) return false;
    const res = insertIntermediatePylon(lift, pylonIdx, sampleTerrainY);
    if (!res.ok) {
      hud?.showToast?.(res.reason || 'Could not add pylon here', 2400);
      return false;
    }
    selectPylon(liftId, res.index, { focus: true });
    scheduleRebuild();
    hud?.showToast?.(`Added pylon #${res.index} to ${lift.name}`, 2200);
    return true;
  }

  function canDelete(liftId, pylonIdx) {
    const lift = getLiftById(liftId);
    return Boolean(lift && canDeletePylon(lift, pylonIdx));
  }

  function deletePylonAt(liftId, pylonIdx) {
    const lift = getLiftById(liftId);
    if (!lift || !removeIntermediatePylon(lift, pylonIdx, sampleTerrainY)) return false;
    const nextIdx = Math.max(0, Math.min(pylonIdx - 1, lift.pylons.length - 1));
    selectPylon(liftId, nextIdx, { focus: false });
    scheduleRebuild();
    hud?.showToast?.(`Deleted pylon #${pylonIdx} from ${lift.name}`, 2200);
    return true;
  }

  addPylonBtn.addEventListener('click', () => {
    if (!hasSelection()) return;
    addPylonAt(selectedLiftId, selectedPylonIdx);
  });

  delPylonBtn.addEventListener('click', () => {
    if (!hasSelection()) return;
    deletePylonAt(selectedLiftId, selectedPylonIdx);
  });

  evenBtn.addEventListener('click', () => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift || lift.pylons.length <= 2) return;
    ensureLiftEditablePylons(lift, sampleTerrainY);
    const n = lift.pylons.length;
    for (let i = 1; i < n - 1; i++) {
      lift.pylons[i].u = round5(i / (n - 1));
    }
    syncLiftGeometryFromPylons(lift, sampleTerrainY);
    syncProxyToSelection();
    syncInspector();
    scheduleRebuild();
    hud?.showToast?.(`Evenly spaced ${n - 2} intermediate pylons on ${lift.name} (offsets preserved)`, 2200);
  });

  inspector.querySelector('#pi-focus-btn').addEventListener('click', () => {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const py = resolveLiftPylons(lift, sampleTerrainY).pylons[selectedPylonIdx];
    if (py) {
      focusOnWorldPos?.(py.pos[0], py.pos[1] + py.height * 0.6, py.pos[2], 7.0);
    }
  });

  inspector.querySelector('#pi-done-btn').addEventListener('click', () => {
    deselect();
  });

  function selectPylon(liftId, pylonIdx, { focus = false } = {}) {
    const lift = getLiftById(liftId);
    if (!lift || !Array.isArray(lift.pylons) || pylonIdx < 0 || pylonIdx >= lift.pylons.length) {
      return;
    }
    onSelectPylon?.();
    selectedLiftId = liftId;
    selectedPylonIdx = pylonIdx;

    syncProxyToSelection();
    transformControls.attach(gizmoProxy);
    applyGizmoMode(isEndpointSelected() ? gizmoMode : 'translate');

    inspector.classList.add('is-open');
    syncInspector();
    updateOverlay();

    if (focus) {
      const py = resolveLiftPylons(lift, sampleTerrainY).pylons[pylonIdx];
      if (py) {
        focusOnWorldPos?.(py.pos[0], py.pos[1] + py.height * 0.6, py.pos[2], 7.0);
      }
    }
  }

  function stepPylon(delta) {
    if (!hasSelection()) return;
    const lift = getLiftById(selectedLiftId);
    if (!lift) return;
    const nextIdx = clamp(selectedPylonIdx + delta, 0, lift.pylons.length - 1);
    if (nextIdx !== selectedPylonIdx) {
      selectPylon(selectedLiftId, nextIdx, { focus: true });
    }
  }

  function deselect() {
    if (!hasSelection()) return;
    selectedLiftId = null;
    selectedPylonIdx = -1;
    if (transformControls.object === gizmoProxy) {
      transformControls.detach();
    }
    inspector.classList.remove('is-open');
    updateOverlay();
  }

  function setOverlayVisible(vis) {
    overlayGroup.visible = Boolean(vis);
  }

  function dispose() {
    if (rebuildRaf) {
      cancelAnimationFrame(rebuildRaf);
      rebuildRaf = 0;
    }
    deselect();
    scene.remove(overlayGroup);
    selBoxGeo.dispose();
    selBoxMat.dispose();
    guideGeo.dispose();
    guideMat.dispose();
    actualPathGeo.dispose();
    actualPathMat.dispose();
    markerGeo.dispose();
    markerMat.dispose();
    inspector.remove();
  }

  return {
    pickPylonAtRay,
    getPylonLabel,
    addPylonAt,
    canDelete,
    deletePylonAt,
    selectPylon,
    deselect,
    hasSelection,
    isEndpointSelected,
    getGizmoMode: () => gizmoMode,
    setGizmoMode: applyGizmoMode,
    stepPylon,
    onGizmoObjectChange,
    onGizmoDraggingChanged,
    setOverlayVisible,
    isDirty: () => dirty,
    exportConfig: () => exportLiftsData(liftsData, sampleTerrainY),
    clearDirty: () => {
      dirty = false;
    },
    dispose,
  };
}
