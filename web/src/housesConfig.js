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
