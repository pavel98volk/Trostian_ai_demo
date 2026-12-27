import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { validateAgainstSchema } from './validate-configs.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_WEB_DIR = path.resolve(__dirname, '..', '..');
const SCHEMAS_DIR = path.join(__dirname, 'schemas');

const EXTRA_CHECKS = [
  { schema: 'sim_meta.schema.json', asset: 'sim_meta.json' },
  { schema: 'landmarks.schema.json', asset: 'landmarks.json' },
  { schema: 'lifts_sim.schema.json', asset: 'lifts_sim.json' },
];

function parseWebDir(argv) {
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--web-dir' && argv[i + 1]) {
      return path.resolve(argv[i + 1]);
    }
  }
  return DEFAULT_WEB_DIR;
}

function main() {
  const webDir = parseWebDir(process.argv.slice(2));
  const assetsDir = path.join(webDir, 'public', 'assets');
  const allErrors = [];

  for (const check of EXTRA_CHECKS) {
    const schemaPath = path.join(SCHEMAS_DIR, check.schema);
    const dataPath = path.join(assetsDir, check.asset);
    if (!fs.existsSync(dataPath)) {
      allErrors.push(`${check.asset}: missing asset file (${dataPath})`);
      continue;
    }
    const schema = JSON.parse(fs.readFileSync(schemaPath, 'utf8'));
    const data = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
    const errs = validateAgainstSchema(data, schema);
    for (const e of errs) {
      allErrors.push(`${check.asset} ${e}`);
    }
  }

  if (allErrors.length > 0) {
    console.error(`[validate-extra-schemas] Failed with ${allErrors.length} error(s):`);
    for (const e of allErrors) console.error(`  - ${e}`);
    process.exit(1);
  }
  console.log(`[validate-extra-schemas] OK: ${EXTRA_CHECKS.map((c) => c.asset).join(', ')}`);
}

main();
