/**
 * Normalizes house models and placed house instances from `houses.json`.
 */

export const HOUSE_FLAGS = Object.freeze({
  LIGHTS_AND_SMOKE: 1 << 0, // 1: lit amber windows + chimney smoke
  FOUNDATION: 1 << 1, // 2: foundation plinth / stilts
  NO_WINDOWS: 1 << 2, // 4: hide windows
  NO_CHIMNEY: 1 << 3, // 8: hide chimney
});

export const DEFAULT_HOUSE_FLAGS = HOUSE_FLAGS.LIGHTS_AND_SMOKE | HOUSE_FLAGS.FOUNDATION; // 3

export const WINDOW_LIGHT_ON_MIN_H = 17.5; // 17:30
export const WINDOW_LIGHT_ON_MAX_H = 18.5; // 18:30

export function rollHouseLightOnHour() {
  return WINDOW_LIGHT_ON_MIN_H + Math.random() * (WINDOW_LIGHT_ON_MAX_H - WINDOW_LIGHT_ON_MIN_H);
}

export function resolveHousesData(housesConfig, sampleTerrainY) {
  const models = housesConfig?.models && typeof housesConfig.models === 'object' ? housesConfig.models : {};
  const defaultModel = housesConfig?.defaultModel || '';
  const rawHouses = Array.isArray(housesConfig?.houses) ? housesConfig.houses : [];

  const allHouses = [];
  const activeHouses = [];
  const byId = new Map();

  for (const raw of rawHouses) {
    if (!raw || typeof raw !== 'object') continue;
    const modelId = raw.model || defaultModel;
    const model = models[modelId];
    if (!model) {
      console.warn(`[housesConfig] Unknown model '${modelId}' for house '${raw.id}'; skipping.`);
      continue;
    }

    const defaults = model.defaults || {};
    const defSize = Array.isArray(defaults.size) ? defaults.size : [0.9, 0.6, 0.42];
    const size = Array.isArray(raw.size) ? raw.size : null;
    const defaultFlags = Number.isInteger(defaults.flags) ? defaults.flags : DEFAULT_HOUSE_FLAGS;
    const flags = Number.isInteger(raw.flags) ? raw.flags : defaultFlags;
    const lights = Boolean(flags & HOUSE_FLAGS.LIGHTS_AND_SMOKE);
    const noWindows = Boolean(flags & HOUSE_FLAGS.NO_WINDOWS);
    const noChimney = Boolean(flags & HOUSE_FLAGS.NO_CHIMNEY);
    const smoke = lights && !noChimney;
    const rawFoundationStyle = raw.foundationStyle ?? defaults.foundationStyle ?? null;
    const flagFoundation = Boolean(flags & HOUSE_FLAGS.FOUNDATION);
    const foundationStyle = rawFoundationStyle ?? (flagFoundation ? 'stone' : 'none');
    const foundation = flagFoundation && foundationStyle !== 'none';
    const doorOffset = Number.isFinite(raw.doorOffset)
      ? raw.doorOffset
      : (Number.isFinite(defaults.doorOffset) ? defaults.doorOffset : 0);

    const x = Number(raw.pos?.[0]) || 0;
    const z = Number(raw.pos?.[1]) || 0;
    const groundOffset = Number.isFinite(raw.pos?.[2]) ? raw.pos[2] : 0;
    const y = (typeof sampleTerrainY === 'function' ? sampleTerrainY(x, z) : 0) + groundOffset;

    const house = {
      id: raw.id,
      model_id: modelId,
      geometry: model.geometry || 'gable_hut',
      pos: [x, y, z],
      x,
      z,
      groundOffset,
      rotation: Number.isFinite(raw.rot) ? raw.rot : 0,
      length: Number.isFinite(size?.[0]) ? size[0] : defSize[0],
      width: Number.isFinite(size?.[1]) ? size[1] : defSize[1],
      height: Number.isFinite(size?.[2]) ? size[2] : defSize[2],
      wallColor: raw.color ?? defaults.color ?? null,
      doorColor: raw.doorColor ?? defaults.doorColor ?? null,
      roofColor: raw.roofColor ?? defaults.roofColor ?? null,
      doorSide: raw.doorSide ?? defaults.doorSide ?? 'auto',
      doorOffset,
      foundationStyle,
      flags,
      lights,
      noWindows,
      noChimney,
      smoke,
      foundation,
      lightOnHour: rollHouseLightOnHour(),
      disabled: Boolean(raw.disabled),
      osm_id: Number.isFinite(raw.osm_id) ? raw.osm_id : 0,
      note: raw.note || '',
    };

    allHouses.push(house);
    byId.set(house.id, house);
    if (!house.disabled) {
      activeHouses.push(house);
    }
  }

  return { models, allHouses, activeHouses, byId };
}

/**
 * Computes 3D bounding points for a house (and optional adjacent lift base pylons)
 * so 2D screen-space info bubbles never overlap the building silhouette.
 */
export function computeHouseAvoidPts(house, avoidLiftIds = [], liftsData = []) {
  const [hx, hy, hz] = house.pos;
  const hl = house.length * 0.55;
  const hw = house.width * 0.55;
  const hh = house.height + 0.25;
  const yaw = house.rotation || 0;
  const cy = Math.cos(yaw);
  const sy = Math.sin(yaw);

  const avoidPts = [[hx, hy + hh, hz]];
  for (const sx of [-1, 1]) {
    for (const sz of [-1, 1]) {
      const lx = sx * hl;
      const lz = sz * hw;
      const wx = hx + lx * cy + lz * sy;
      const wz = hz - lx * sy + lz * cy;
      avoidPts.push([wx, hy, wz], [wx, hy + hh, wz]);
    }
  }

  if (Array.isArray(avoidLiftIds) && avoidLiftIds.length > 0 && Array.isArray(liftsData)) {
    const wanted = new Set(avoidLiftIds);
    for (const lift of liftsData) {
      if (!wanted.has(lift.id)) continue;
      const stPylon = lift.pylons?.[0];
      if (stPylon?.pos) {
        avoidPts.push(stPylon.pos, [stPylon.pos[0], stPylon.pos[1] + 1.1, stPylon.pos[2]]);
      }
    }
  }

  return avoidPts;
}

function makeLocalBox(cx, cz, len, wid, yMin, yMax) {
  const hl = len * 0.5;
  const hw = wid * 0.5;
  return {
    min: [cx - hl, yMin, cz - hw],
    max: [cx + hl, yMax, cz + hw],
  };
}

function clampVal(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Computes tight local-space bounding boxes matching a house's rendered geometry
 * (including eaves, roofs, annexes, and downhill foundations) for 3D ray picking.
 */
export function computeHouseHitBoxes(house) {
  const L = house.length;
  const W = house.width;
  const H = house.height;
  const geom = house.geometry || 'gable_hut';
  const boxes = [];

  if (geom === 'multi_gable_lodge') {
    const mainD = W * 0.62;
    const wingL = L * 0.44;
    const wingD = W * 0.64;
    boxes.push(
      makeLocalBox(0, -W * 0.16, L * 0.96 + 0.20, mainD + 0.18, -0.45, H + W * 0.31 * Math.tan(0.50) + 0.12),
      makeLocalBox(0, W * 0.16, wingL + 0.18, wingD + 0.18, -0.45, H * 0.94 + L * 0.22 * Math.tan(0.52) + 0.12)
    );
  } else if (geom === 'center_hill_hotel') {
    const mainD = W * 0.48;
    const wingL = L * 0.46;
    const wingD = W * 0.62;
    boxes.push(
      makeLocalBox(0, -W * 0.24, L * 0.96 + 0.22, mainD + 0.20, -0.55, H + W * 0.24 * Math.tan(0.48) + 0.12),
      makeLocalBox(-L * 0.25, W * 0.17, wingL + 0.20, wingD + 0.20, -0.55, H * 0.96 + L * 0.23 * Math.tan(0.48) + 0.12)
    );
  } else if (geom === 'inverted_station') {
    const annexW = 0.46;
    const annexD = W * 0.72;
    const ax = L * 0.48 + annexW * 0.5 - 0.03;
    const az = -W * 0.08;
    boxes.push(
      makeLocalBox(0, 0, L * 1.16, W * 1.16, -0.45, H + 0.44),
      makeLocalBox(ax, az, annexW + 0.16, annexD + 0.16, -0.45, 0.54)
    );
  } else if (geom === 'mansard_lodge') {
    const H1 = H * 0.50;
    const yMansTop = H1 + H * 0.50 * 0.95;
    const crownRun = W * 0.33 * 1.18;
    const crownHalfRise = Math.sin(0.22) * crownRun * 0.5;
    const axL = Math.min(0.32, L * 0.18);
    const axW = W * 0.56;
    const axH = H1 * 0.88;
    const axX = -L * 0.48 - axL * 0.5 + 0.02;
    boxes.push(
      makeLocalBox(0, 0, L * 0.96 + 0.20, W * 0.96 + 0.20, -0.45, yMansTop + crownHalfRise * 2.0 + 0.13),
      makeLocalBox(axX, 0, axL + 0.16, axW + 0.16, -0.45, axH + 0.16)
    );
  } else if (geom === 'annex_hut') {
    const axL = Math.min(0.36, L * 0.28);
    const axW = W * 0.78;
    const axH = H * 0.64;
    const axX = -L * 0.48 - axL * 0.5 + 0.02;
    boxes.push(
      makeLocalBox(0, 0, L * 0.96 + 0.20, W * 0.96 + 0.20, -0.45, H + (W * 0.5 + 0.075) * Math.tan(0.52) + 0.12),
      makeLocalBox(axX, 0, axL + 0.16, axW + 0.16, -0.45, axH + 0.16)
    );
  } else if (geom === 'summit_station') {
    boxes.push(
      makeLocalBox(0, 0, L * 1.10, W * 1.06, -0.45, H + W * 0.32 * Math.tan(0.86) + 0.12)
    );
  } else if (geom === 'porch_lodge') {
    boxes.push(
      makeLocalBox(0, 0, L * 0.96 + 0.20, W * 0.96 + 0.20, -0.45, H + W * 0.48 * Math.tan(0.52) + 0.12)
    );
    const rawSide = house.doorSide;
    const dSide = rawSide === 'none' || rawSide === '+x' || rawSide === '-x' || rawSide === '+z' || rawSide === '-z'
      ? rawSide
      : '+z';
    if (dSide !== 'none') {
      const isX = dSide === '+x' || dSide === '-x';
      const sign = dSide === '+x' || dSide === '+z' ? 1 : -1;
      const wallLen = isX ? W * 0.96 : L * 0.96;
      const porchW = clampVal(wallLen * 0.34, 0.28, 0.46);
      const porchD = clampVal(Math.min(L, W) * 0.32, 0.20, 0.32);
      const porchH = clampVal(H * 0.52, 0.24, 0.34);
      const doorMargin = Math.max(0, wallLen * 0.5 - porchW * 0.5 - 0.04);
      const along = clampVal((house.doorOffset || 0) * (wallLen * 0.38), -doorMargin, doorMargin);
      const px = isX ? sign * (L * 0.48 + porchD * 0.5) : along;
      const pz = isX ? along : sign * (W * 0.48 + porchD * 0.5);
      const pLen = (isX ? porchD : porchW) + 0.12;
      const pWid = (isX ? porchW : porchD) + 0.12;
      boxes.push(makeLocalBox(px, pz, pLen, pWid, -0.45, porchH + 0.20));
    }
  } else {
    const roofRise = geom === 'medical_container'
      ? 0.10
      : geom === 'shed_kiosk'
        ? W * 0.48 * Math.tan(0.22) + 0.10
        : W * 0.5 * Math.tan(0.56) + 0.12;
    boxes.push(
      makeLocalBox(0, 0, L * 0.96 + 0.20, W * 0.96 + 0.20, -0.45, H + roofRise)
    );
  }

  return {
    pos: house.pos,
    rotation: house.rotation || 0,
    boxes,
  };
}
