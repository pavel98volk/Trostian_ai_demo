import * as THREE from 'three';
import {
  DEFAULT_HOUSE_FLAGS,
  HOUSE_FLAGS,
  resolveHousesData,
} from '../../housesConfig.js';
import {
  appendHouseGeometry,
  createBuildingWindowMaterial,
  mergeColoredGeometriesList,
  mergeGeometriesList,
  mergeWindowGeometriesList,
} from '../../houseMeshes.js';

export function createHouseMaterials() {
  const woodMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.02,
  });
  const darkMat = new THREE.MeshStandardMaterial({
    color: 0x2d2926,
    roughness: 0.88,
    metalness: 0.12,
  });
  const snowRoofMat = new THREE.MeshStandardMaterial({
    color: 0xf1f6fc,
    roughness: 0.62,
    metalness: 0.02,
  });
  const winMatCtrl = createBuildingWindowMaterial();
  const windowMat = winMatCtrl.mat;

  return {
    woodMat,
    darkMat,
    snowRoofMat,
    windowMat,
    setNightGlow(intensity, hours) {
      winMatCtrl.setNightGlow(intensity, hours);
    },
    setSnowVisible(visible) {
      snowRoofMat.visible = Boolean(visible);
    },
    dispose() {
      woodMat.dispose();
      darkMat.dispose();
      snowRoofMat.dispose();
      windowMat.dispose();
    },
  };
}

function populateHouseGroup(group, house, houseIdx, sharedMats, snowVisible = true, sampleTerrainY = null) {
  const woodGeos = [];
  const darkGeos = [];
  const snowRoofGeos = [];
  const windowGeos = [];

  appendHouseGeometry(
    house,
    houseIdx,
    { woodGeos, darkGeos, snowRoofGeos, windowGeos },
    { localOrigin: true, sampleTerrainY }
  );

  const tagMesh = (mesh, role) => {
    mesh.userData.houseId = house.id;
    mesh.userData.houseRole = role;
    return mesh;
  };

  if (woodGeos.length > 0) {
    const m = tagMesh(new THREE.Mesh(mergeColoredGeometriesList(woodGeos), sharedMats.woodMat), 'wood');
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (darkGeos.length > 0) {
    const m = tagMesh(new THREE.Mesh(mergeGeometriesList(darkGeos), sharedMats.darkMat), 'dark');
    m.castShadow = true;
    m.receiveShadow = true;
    group.add(m);
  }
  if (snowRoofGeos.length > 0) {
    const m = tagMesh(new THREE.Mesh(mergeGeometriesList(snowRoofGeos), sharedMats.snowRoofMat), 'snowRoof');
    m.castShadow = true;
    m.receiveShadow = true;
    m.visible = Boolean(snowVisible);
    group.add(m);
  }
  if (windowGeos.length > 0) {
    const m = tagMesh(new THREE.Mesh(mergeWindowGeometriesList(windowGeos), sharedMats.windowMat), 'window');
    group.add(m);
  }

  for (const g of woodGeos) g.dispose();
  for (const g of darkGeos) g.dispose();
  for (const g of snowRoofGeos) g.dispose();
  for (const g of windowGeos) g.dispose();
}

export function buildSingleHouseGroup(house, houseIdx, sharedMats, snowVisible = true, sampleTerrainY = null) {
  const group = new THREE.Group();
  group.name = `House_${house.id}`;
  group.userData.houseId = house.id;
  group.position.set(house.pos[0], house.pos[1], house.pos[2]);
  group.rotation.y = house.rotation || 0;
  populateHouseGroup(group, house, houseIdx, sharedMats, snowVisible, sampleTerrainY);
  return group;
}

function disposeGroupChildren(group) {
  while (group.children.length > 0) {
    const child = group.children[group.children.length - 1];
    group.remove(child);
    if (child.geometry) child.geometry.dispose();
  }
}

function round2(n) {
  return Math.round((Number(n) || 0) * 100) / 100;
}

function approxEq(a, b, eps = 0.005) {
  return Math.abs((Number(a) || 0) - (Number(b) || 0)) <= eps;
}

/**
 * Manages individual editable house groups in the editor extension while keeping
 * `houses.json` schema fidelity, live shadow/night-glow integration, and full GPU disposal.
 */
export function createEditableHousesManager({ housesConfig, sampleTerrainY, shadowCtrl = null }) {
  const group = new THREE.Group();
  group.name = 'EditableHouses';

  const sharedMats = createHouseMaterials();
  if (shadowCtrl) {
    shadowCtrl.attachToMaterial(sharedMats.woodMat, { normalBias: 0.015, depthBias: -0.00010 });
    shadowCtrl.attachToMaterial(sharedMats.darkMat, { normalBias: 0.015, depthBias: -0.00010 });
    shadowCtrl.attachToMaterial(sharedMats.snowRoofMat, { normalBias: 0.015, depthBias: -0.00010 });
  }

  const baseConfig = structuredClone(housesConfig || { version: 1, models: {}, houses: [] });
  const models = baseConfig.models || {};
  const defaultModel = baseConfig.defaultModel || Object.keys(models)[0] || 'carpathian_hut';
  const rawList = Array.isArray(baseConfig.houses) ? baseConfig.houses : [];

  const entriesById = new Map();
  let snowVisible = true;
  let selectedId = null;

  // Subtle selection highlight wireframe box
  const selBoxGeo = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));
  const selBoxMat = new THREE.LineBasicMaterial({
    color: 0xf59e0b,
    transparent: true,
    opacity: 0.92,
    depthTest: true,
  });
  const selectionBox = new THREE.LineSegments(selBoxGeo, selBoxMat);
  selectionBox.visible = false;
  selectionBox.renderOrder = 10;
  group.add(selectionBox);

  function resolveSingle(raw) {
    const res = resolveHousesData(
      { version: 1, defaultModel, models, houses: [raw] },
      sampleTerrainY
    );
    return res.allHouses[0] || null;
  }

  function updateSelectionBox() {
    if (!selectedId) {
      selectionBox.visible = false;
      return;
    }
    const entry = entriesById.get(selectedId);
    if (!entry || entry.resolved.disabled) {
      selectionBox.visible = false;
      return;
    }
    const h = entry.resolved;
    const pad = 0.12;
    const boxH = h.height + 0.45;
    selectionBox.visible = true;
    selectionBox.position.set(entry.group.position.x, entry.group.position.y + boxH * 0.46, entry.group.position.z);
    selectionBox.rotation.y = entry.group.rotation.y;
    selectionBox.scale.set(
      (h.length + pad) * entry.group.scale.x,
      boxH * entry.group.scale.y,
      (h.width + pad) * entry.group.scale.z
    );
  }

  rawList.forEach((raw, idx) => {
    const resolved = resolveSingle(raw);
    if (!resolved) return;
    const houseGroup = buildSingleHouseGroup(resolved, idx, sharedMats, snowVisible, sampleTerrainY);
    houseGroup.visible = !resolved.disabled;
    group.add(houseGroup);
    entriesById.set(resolved.id, { raw, resolved, group: houseGroup, idx });
  });

  function getRaycastMeshes() {
    const meshes = [];
    for (const entry of entriesById.values()) {
      if (entry.resolved.disabled || !entry.group.visible) continue;
      for (const child of entry.group.children) {
        if (child.isMesh) meshes.push(child);
      }
    }
    return meshes;
  }

  function getHouseById(id) {
    return entriesById.get(id) || null;
  }

  function getResolvedByIdMap() {
    const map = new Map();
    for (const [id, entry] of entriesById.entries()) {
      map.set(id, entry.resolved);
    }
    return map;
  }

  function getAllRawHouses() {
    return rawList;
  }

  function setSelectedHouse(id) {
    selectedId = id && entriesById.has(id) ? id : null;
    updateSelectionBox();
  }

  function rebuildHouse(oldId, nextRaw) {
    const entry = entriesById.get(oldId);
    if (!entry) return null;
    const newId = nextRaw.id || oldId;
    if (newId !== oldId && entriesById.has(newId)) {
      return null;
    }
    const resolved = resolveSingle(nextRaw);
    if (!resolved) return null;

    const rawIdx = rawList.indexOf(entry.raw);
    if (rawIdx >= 0) rawList[rawIdx] = nextRaw;

    entry.raw = nextRaw;
    entry.resolved = resolved;
    entry.group.name = `House_${resolved.id}`;
    entry.group.userData.houseId = resolved.id;
    entry.group.position.set(resolved.pos[0], resolved.pos[1], resolved.pos[2]);
    entry.group.rotation.y = resolved.rotation || 0;
    entry.group.scale.set(1, 1, 1);
    entry.group.visible = !resolved.disabled;

    disposeGroupChildren(entry.group);
    populateHouseGroup(entry.group, resolved, entry.idx, sharedMats, snowVisible, sampleTerrainY);

    if (newId !== oldId) {
      entriesById.delete(oldId);
      entriesById.set(newId, entry);
      if (selectedId === oldId) selectedId = newId;
    }
    updateSelectionBox();
    return entry;
  }

  function addHouse(rawHouse) {
    if (!rawHouse?.id || entriesById.has(rawHouse.id)) return null;
    const resolved = resolveSingle(rawHouse);
    if (!resolved) return null;
    const idx = rawList.length;
    rawList.push(rawHouse);
    const houseGroup = buildSingleHouseGroup(resolved, idx, sharedMats, snowVisible, sampleTerrainY);
    houseGroup.visible = !resolved.disabled;
    group.add(houseGroup);
    const entry = { raw: rawHouse, resolved, group: houseGroup, idx };
    entriesById.set(resolved.id, entry);
    return entry;
  }

  function removeHouse(id) {
    const entry = entriesById.get(id);
    if (!entry) return false;
    const rawIdx = rawList.indexOf(entry.raw);
    if (rawIdx >= 0) rawList.splice(rawIdx, 1);
    group.remove(entry.group);
    disposeGroupChildren(entry.group);
    entriesById.delete(id);
    if (selectedId === id) {
      selectedId = null;
      updateSelectionBox();
    }
    return true;
  }

  function setSnowVisible(visible) {
    snowVisible = Boolean(visible);
    for (const entry of entriesById.values()) {
      for (const child of entry.group.children) {
        if (child.userData.houseRole === 'snowRoof') {
          child.visible = snowVisible;
        }
      }
    }
  }

  function sanitizeRawHouseForExport(raw) {
    const modelId = raw.model || defaultModel;
    const model = models[modelId] || {};
    const defaults = model.defaults || {};
    const defSize = Array.isArray(defaults.size) ? defaults.size : [0.9, 0.6, 0.42];
    const defFlags = Number.isInteger(defaults.flags) ? defaults.flags : DEFAULT_HOUSE_FLAGS;

    const out = { id: raw.id };
    if (raw.model && raw.model !== defaultModel) {
      out.model = raw.model;
    }

    const x = round2(raw.pos?.[0] ?? 0);
    const z = round2(raw.pos?.[1] ?? 0);
    const gOff = round2(raw.pos?.[2] ?? 0);
    out.pos = Math.abs(gOff) > 0.004 ? [x, z, gOff] : [x, z];

    const rot = round2(raw.rot ?? 0);
    if (Math.abs(rot) > 0.004) {
      out.rot = rot;
    }

    if (Array.isArray(raw.size) && raw.size.length >= 2) {
      const l = round2(raw.size[0]);
      const w = round2(raw.size[1]);
      const h = raw.size[2] !== undefined ? round2(raw.size[2]) : round2(defSize[2]);
      const sameLW = approxEq(l, defSize[0]) && approxEq(w, defSize[1]);
      const sameH = approxEq(h, defSize[2]);
      if (!sameLW || !sameH) {
        out.size = sameH ? [l, w] : [l, w, h];
      }
    }

    if (typeof raw.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.color)) {
      if (!defaults.color || raw.color.toLowerCase() !== defaults.color.toLowerCase()) {
        out.color = raw.color;
      }
    }
    if (typeof raw.doorColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.doorColor)) {
      if (!defaults.doorColor || raw.doorColor.toLowerCase() !== defaults.doorColor.toLowerCase()) {
        out.doorColor = raw.doorColor;
      }
    }
    if (typeof raw.roofColor === 'string' && /^#[0-9a-fA-F]{6}$/.test(raw.roofColor)) {
      if (!defaults.roofColor || raw.roofColor.toLowerCase() !== defaults.roofColor.toLowerCase()) {
        out.roofColor = raw.roofColor;
      }
    }
    const defDoorSide = defaults.doorSide ?? 'auto';
    if (typeof raw.doorSide === 'string' && raw.doorSide !== defDoorSide) {
      out.doorSide = raw.doorSide;
    }
    const defDoorOff = Number.isFinite(defaults.doorOffset) ? defaults.doorOffset : 0;
    if (Number.isFinite(raw.doorOffset) && !approxEq(raw.doorOffset, defDoorOff, 0.01)) {
      out.doorOffset = round2(raw.doorOffset);
    }
    const defFoundStyle = defaults.foundationStyle ?? ((defFlags & HOUSE_FLAGS.FOUNDATION) ? 'stone' : 'none');
    if (typeof raw.foundationStyle === 'string' && raw.foundationStyle !== defFoundStyle) {
      out.foundationStyle = raw.foundationStyle;
    }

    if (Number.isInteger(raw.flags) && raw.flags >= 0 && raw.flags !== defFlags) {
      out.flags = raw.flags;
    }
    if (raw.disabled) {
      out.disabled = true;
    }
    if (Number.isInteger(raw.osm_id) && raw.osm_id > 0) {
      out.osm_id = raw.osm_id;
    }
    if (typeof raw.note === 'string' && raw.note.trim().length > 0) {
      out.note = raw.note.trim();
    }
    return out;
  }

  function exportConfig() {
    return {
      $schema: '../../schemas/houses.schema.json',
      version: 1,
      units: baseConfig.units || 'world_units (1 unit = 10m)',
      defaultModel,
      models: structuredClone(models),
      houses: rawList.map(sanitizeRawHouseForExport),
    };
  }

  function dispose() {
    selectedId = null;
    for (const entry of entriesById.values()) {
      group.remove(entry.group);
      disposeGroupChildren(entry.group);
    }
    entriesById.clear();
    group.remove(selectionBox);
    selBoxGeo.dispose();
    selBoxMat.dispose();
    sharedMats.dispose();
    if (group.parent) {
      group.parent.remove(group);
    }
  }

  return {
    group,
    getRaycastMeshes,
    getHouseById,
    getResolvedByIdMap,
    getAllRawHouses,
    getModels: () => models,
    getDefaultModel: () => defaultModel,
    setSelectedHouse,
    updateSelectionBox,
    rebuildHouse,
    addHouse,
    removeHouse,
    setNightGlow: sharedMats.setNightGlow,
    setSnowVisible,
    setSeason() {},
    exportConfig,
    dispose,
    HOUSE_FLAGS,
    DEFAULT_HOUSE_FLAGS,
  };
}
