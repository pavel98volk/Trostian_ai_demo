import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, '..', '..');

function readJson(filePath) {
  return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function isPlainObject(v) {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

function deepEqual(a, b) {
  if (a === b) return true;
  if (typeof a !== typeof b || a === null || b === null) return false;
  if (Array.isArray(a) !== Array.isArray(b)) return false;
  if (Array.isArray(a)) {
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
      if (!deepEqual(a[i], b[i])) return false;
    }
    return true;
  }
  if (typeof a === 'object') {
    const ka = Object.keys(a);
    const kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (const k of ka) {
      if (!Object.prototype.hasOwnProperty.call(b, k)) return false;
      if (!deepEqual(a[k], b[k])) return false;
    }
    return true;
  }
  return false;
}

function matchesType(value, expectedType) {
  switch (expectedType) {
    case 'object':
      return isPlainObject(value);
    case 'array':
      return Array.isArray(value);
    case 'string':
      return typeof value === 'string';
    case 'number':
      return typeof value === 'number' && Number.isFinite(value);
    case 'integer':
      return typeof value === 'number' && Number.isInteger(value);
    case 'boolean':
      return typeof value === 'boolean';
    case 'null':
      return value === null;
    default:
      return false;
  }
}

function resolveRef(ref, rootSchema) {
  if (!ref.startsWith('#/')) {
    throw new Error(`Unsupported $ref: ${ref}`);
  }
  const parts = ref
    .slice(2)
    .split('/')
    .map((p) => p.replace(/~1/g, '/').replace(/~0/g, '~'));
  let cur = rootSchema;
  for (const part of parts) {
    if (!cur || typeof cur !== 'object' || !(part in cur)) {
      throw new Error(`Unresolvable $ref: ${ref}`);
    }
    cur = cur[part];
  }
  return cur;
}

/**
 * Validates `value` against a Draft 2020-12 JSON Schema subset, returning an array of error strings.
 */
export function validateAgainstSchema(value, schema, rootSchema = schema, pointer = '#') {
  const errors = [];
  if (!schema || typeof schema !== 'object') return errors;

  if (schema.$ref) {
    const target = resolveRef(schema.$ref, rootSchema);
    errors.push(...validateAgainstSchema(value, target, rootSchema, pointer));
  }

  if ('const' in schema && !deepEqual(value, schema.const)) {
    errors.push(`${pointer}: expected constant ${JSON.stringify(schema.const)}, got ${JSON.stringify(value)}`);
  }

  if (Array.isArray(schema.enum)) {
    if (!schema.enum.some((item) => deepEqual(value, item))) {
      errors.push(`${pointer}: value ${JSON.stringify(value)} is not in enum [${schema.enum.join(', ')}]`);
    }
  }

  if (schema.type !== undefined) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    if (!allowed.some((t) => matchesType(value, t))) {
      errors.push(`${pointer}: expected type ${allowed.join('|')}, got ${Array.isArray(value) ? 'array' : value === null ? 'null' : typeof value}`);
      return errors;
    }
  }

  if (typeof value === 'string') {
    if (schema.minLength !== undefined && value.length < schema.minLength) {
      errors.push(`${pointer}: string length ${value.length} < minLength ${schema.minLength}`);
    }
    if (schema.pattern !== undefined) {
      const re = new RegExp(schema.pattern);
      if (!re.test(value)) {
        errors.push(`${pointer}: string ${JSON.stringify(value)} does not match pattern ${schema.pattern}`);
      }
    }
  }

  if (typeof value === 'number') {
    if (schema.minimum !== undefined && value < schema.minimum) {
      errors.push(`${pointer}: ${value} < minimum ${schema.minimum}`);
    }
    if (schema.maximum !== undefined && value > schema.maximum) {
      errors.push(`${pointer}: ${value} > maximum ${schema.maximum}`);
    }
    if (schema.exclusiveMinimum !== undefined && value <= schema.exclusiveMinimum) {
      errors.push(`${pointer}: ${value} <= exclusiveMinimum ${schema.exclusiveMinimum}`);
    }
  }

  if (Array.isArray(value)) {
    if (schema.minItems !== undefined && value.length < schema.minItems) {
      errors.push(`${pointer}: array length ${value.length} < minItems ${schema.minItems}`);
    }
    if (schema.maxItems !== undefined && value.length > schema.maxItems) {
      errors.push(`${pointer}: array length ${value.length} > maxItems ${schema.maxItems}`);
    }
    if (schema.uniqueItems) {
      for (let i = 0; i < value.length; i++) {
        for (let j = i + 1; j < value.length; j++) {
          if (deepEqual(value[i], value[j])) {
            errors.push(`${pointer}[${j}]: duplicate item ${JSON.stringify(value[j])}`);
            break;
          }
        }
      }
    }
    if (schema.items && typeof schema.items === 'object') {
      for (let i = 0; i < value.length; i++) {
        errors.push(...validateAgainstSchema(value[i], schema.items, rootSchema, `${pointer}/${i}`));
      }
    }
  }

  if (isPlainObject(value)) {
    const keys = Object.keys(value);
    if (schema.minProperties !== undefined && keys.length < schema.minProperties) {
      errors.push(`${pointer}: object has ${keys.length} properties < minProperties ${schema.minProperties}`);
    }
    if (Array.isArray(schema.required)) {
      for (const reqKey of schema.required) {
        if (!Object.prototype.hasOwnProperty.call(value, reqKey)) {
          errors.push(`${pointer}: missing required property '${reqKey}'`);
        }
      }
    }

    const props = schema.properties || {};
    const patProps = schema.patternProperties || {};
    const patEntries = Object.entries(patProps).map(([pat, sub]) => [new RegExp(pat), sub]);

    for (const key of keys) {
      let matched = false;
      const childPtr = `${pointer}/${key}`;
      if (Object.prototype.hasOwnProperty.call(props, key)) {
        matched = true;
        errors.push(...validateAgainstSchema(value[key], props[key], rootSchema, childPtr));
      }
      for (const [re, subSchema] of patEntries) {
        if (re.test(key)) {
          matched = true;
          errors.push(...validateAgainstSchema(value[key], subSchema, rootSchema, childPtr));
        }
      }
      if (!matched) {
        if (schema.additionalProperties === false) {
          errors.push(`${pointer}: unknown property '${key}'`);
        } else if (isPlainObject(schema.additionalProperties)) {
          errors.push(...validateAgainstSchema(value[key], schema.additionalProperties, rootSchema, childPtr));
        }
      }
    }
  }

  if (Array.isArray(schema.allOf)) {
    for (const sub of schema.allOf) {
      errors.push(...validateAgainstSchema(value, sub, rootSchema, pointer));
    }
  }

  if (Array.isArray(schema.anyOf)) {
    const anyPassed = schema.anyOf.some((sub) => validateAgainstSchema(value, sub, rootSchema, pointer).length === 0);
    if (!anyPassed) {
      errors.push(`${pointer}: value did not match anyOf constraint`);
    }
  }

  if (schema.not) {
    const notErrors = validateAgainstSchema(value, schema.not, rootSchema, pointer);
    if (notErrors.length === 0) {
      errors.push(`${pointer}: value matched forbidden 'not' schema`);
    }
  }

  if (schema.if) {
    const condOk = validateAgainstSchema(value, schema.if, rootSchema, pointer).length === 0;
    if (condOk && schema.then) {
      errors.push(...validateAgainstSchema(value, schema.then, rootSchema, pointer));
    } else if (!condOk && schema.else) {
      errors.push(...validateAgainstSchema(value, schema.else, rootSchema, pointer));
    }
  }

  return errors;
}

/**
 * Validates houses.json and info_bubbles.json against their schemas and cross-file references.
 */
export function validateConfigs({
  housesConfig,
  housesSchema,
  bubblesConfig,
  bubblesSchema,
  liftsData = [],
  landmarksData = {},
}) {
  const errors = [];

  for (const err of validateAgainstSchema(housesConfig, housesSchema)) {
    errors.push(`houses.json ${err}`);
  }
  for (const err of validateAgainstSchema(bubblesConfig, bubblesSchema)) {
    errors.push(`info_bubbles.json ${err}`);
  }

  const models = isPlainObject(housesConfig?.models) ? housesConfig.models : {};
  const defaultModel = housesConfig?.defaultModel;
  if (defaultModel && !Object.prototype.hasOwnProperty.call(models, defaultModel)) {
    errors.push(`houses.json #/defaultModel: unknown defaultModel '${defaultModel}'`);
  }

  const houses = Array.isArray(housesConfig?.houses) ? housesConfig.houses : [];
  const houseIds = new Set();

  for (let i = 0; i < houses.length; i++) {
    const h = houses[i];
    if (!h || typeof h !== 'object') continue;
    if (h.id) {
      if (houseIds.has(h.id)) {
        errors.push(`houses.json #/houses/${i}/id: duplicate house id '${h.id}'`);
      }
      houseIds.add(h.id);
    }
    const modelId = h.model ?? defaultModel;
    if (!modelId) {
      errors.push(`houses.json #/houses/${i}: missing 'model' and no top-level 'defaultModel'`);
    } else if (!Object.prototype.hasOwnProperty.call(models, modelId)) {
      errors.push(`houses.json #/houses/${i}/model: unknown model '${modelId}'`);
    }
  }

  const liftIds = new Set(Array.isArray(liftsData) ? liftsData.map((l) => l.id) : []);
  const validObjectIds = new Set(
    ['radio_tower', 'mid_station', 'bridge', 'arhangelskiy_monument'].filter((k) => Boolean(landmarksData?.[k]))
  );

  const bubbles = Array.isArray(bubblesConfig?.bubbles) ? bubblesConfig.bubbles : [];
  const bubbleIds = new Set();

  for (let i = 0; i < bubbles.length; i++) {
    const b = bubbles[i];
    if (!b || typeof b !== 'object') continue;
    if (b.id) {
      if (bubbleIds.has(b.id)) {
        errors.push(`info_bubbles.json #/bubbles/${i}/id: duplicate bubble id '${b.id}'`);
      }
      bubbleIds.add(b.id);
    }
    if (b.type === 'house' && b.houseId && !houseIds.has(b.houseId)) {
      errors.push(`info_bubbles.json #/bubbles/${i}/houseId: unknown houseId '${b.houseId}'`);
    }
    if (b.type === 'lift' && b.liftId !== undefined && liftIds.size > 0 && !liftIds.has(b.liftId)) {
      errors.push(`info_bubbles.json #/bubbles/${i}/liftId: unknown liftId ${b.liftId}`);
    }
    if (Array.isArray(b.avoidLiftIds) && liftIds.size > 0) {
      for (let j = 0; j < b.avoidLiftIds.length; j++) {
        if (!liftIds.has(b.avoidLiftIds[j])) {
          errors.push(`info_bubbles.json #/bubbles/${i}/avoidLiftIds/${j}: unknown liftId ${b.avoidLiftIds[j]}`);
        }
      }
    }
    if (b.type === 'object' && b.objectId && !validObjectIds.has(b.objectId)) {
      errors.push(`info_bubbles.json #/bubbles/${i}/objectId: unknown objectId '${b.objectId}'`);
    }
  }

  return errors;
}

function parseWebDirArg(argv) {
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--web-dir' && argv[i + 1]) {
      return path.resolve(argv[i + 1]);
    }
  }
  return WEB_DIR;
}

function main() {
  const targetWebDir = parseWebDirArg(process.argv.slice(2));
  const schemasDir = path.join(targetWebDir, 'schemas');
  const assetsDir = path.join(targetWebDir, 'public', 'assets');
  const manifest = readJson(path.join(schemasDir, 'configs.manifest.json'));
  const loaded = {};
  const schemas = {};

  for (const src of manifest.sources || []) {
    const dataPath = path.join(assetsDir, src.path);
    if (!fs.existsSync(dataPath)) {
      if (src.required) {
        console.error(`[validate-configs] Missing required config file: ${src.path}`);
        process.exit(1);
      }
      continue;
    }
    loaded[src.key] = readJson(dataPath);
    if (src.schema) {
      schemas[src.key] = readJson(path.join(schemasDir, src.schema));
    }
  }

  const housesConfig = loaded.houses;
  const bubblesConfig = loaded.infoBubbles;
  const liftsData = readJson(path.join(assetsDir, 'lifts_sim.json'));
  const landmarksData = readJson(path.join(assetsDir, 'landmarks.json'));

  const errors = validateConfigs({
    housesConfig,
    housesSchema: schemas.houses,
    bubblesConfig,
    bubblesSchema: schemas.infoBubbles,
    liftsData,
    landmarksData,
  });

  if (loaded.sim && schemas.sim) {
    for (const err of validateAgainstSchema(loaded.sim, schemas.sim)) {
      errors.push(`sim_config.json ${err}`);
    }
  }

  if (errors.length > 0) {
    console.error(`[validate-configs] Validation failed with ${errors.length} error(s):`);
    for (const err of errors) {
      console.error(`  - ${err}`);
    }
    process.exit(1);
  }

  const nModels = Object.keys(housesConfig.models || {}).length;
  const nHouses = (housesConfig.houses || []).length;
  const nBubbles = (bubblesConfig.bubbles || []).length;
  console.log(`[validate-configs] OK: ${nModels} models, ${nHouses} houses, ${nBubbles} info bubbles.`);
}

const isEntrypoint = process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isEntrypoint) {
  main();
}
