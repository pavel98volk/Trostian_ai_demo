import { fetchPackedBuffer } from './binaryAssets.js';
import configManifest from '../schemas/configs.manifest.json';

const MAGIC_TRC1 = 0x31435254; // 'TRC1' little-endian

let loadedConfig = null;

/**
 * Returns the already-loaded config object built according to `configs.manifest.json`.
 */
export function getConfig() {
  return loadedConfig;
}

async function tryLoadBinaryBundle(assetUrl) {
  const bundleFile = configManifest.bundleFile || 'configs.trb';
  const buf = await fetchPackedBuffer(assetUrl(bundleFile));
  if (buf.byteLength < 4) {
    throw new Error('Config bundle too short');
  }
  const magic = new DataView(buf).getUint32(0, true);
  if (magic !== MAGIC_TRC1) {
    throw new Error(`Invalid ${bundleFile} magic: 0x${magic.toString(16)}`);
  }
  const jsonText = new TextDecoder('utf-8').decode(new Uint8Array(buf, 4));
  const data = JSON.parse(jsonText);
  if (!data || typeof data !== 'object') {
    throw new Error(`Invalid ${bundleFile} JSON payload`);
  }

  const result = { source: 'bundle' };
  for (const src of configManifest.sources || []) {
    if (src.required && !data[src.key]) {
      throw new Error(`Missing required '${src.key}' in ${bundleFile}`);
    }
    result[src.key] = data[src.key] ?? null;
  }
  for (const dirSpec of configManifest.directories || []) {
    const val = data[dirSpec.key];
    result[dirSpec.key] = val && typeof val === 'object' ? val : {};
  }
  return result;
}

async function fetchJson(url, required) {
  const res = await fetch(url);
  if (!res.ok) {
    if (!required && res.status === 404) return null;
    throw new Error(`Failed to fetch config ${url}: ${res.status}`);
  }
  return res.json();
}

async function loadIndividualJsonConfigs(assetUrl) {
  const sources = configManifest.sources || [];
  const directories = configManifest.directories || [];

  const sourcePromises = sources.map((src) =>
    fetchJson(assetUrl(src.path), Boolean(src.required)).then((val) => [src.key, val])
  );

  const dirPromises = [];
  for (const dirSpec of directories) {
    for (const loc of dirSpec.locales || []) {
      dirPromises.push(
        fetchJson(assetUrl(`${dirSpec.dir}/${loc}.json`), false)
          .then((val) => [dirSpec.key, loc, val])
          .catch(() => [dirSpec.key, loc, null])
      );
    }
  }

  const [sourceEntries, dirEntries] = await Promise.all([
    Promise.all(sourcePromises),
    Promise.all(dirPromises),
  ]);

  const result = { source: 'json' };
  for (const [key, val] of sourceEntries) {
    result[key] = val;
  }
  for (const dirSpec of directories) {
    result[dirSpec.key] = {};
  }
  for (const [dirKey, loc, val] of dirEntries) {
    if (val) result[dirKey][loc] = val;
  }
  return result;
}

/**
 * Loads all app configs declared in `web/schemas/configs.manifest.json`.
 * Attempts the single compressed binary bundle first (production build),
 * falling back to individual `.json` files on failure or in dev mode.
 */
export async function loadConfigs({ assetUrl }) {
  try {
    loadedConfig = await tryLoadBinaryBundle(assetUrl);
  } catch {
    loadedConfig = await loadIndividualJsonConfigs(assetUrl);
  }
  return loadedConfig;
}
