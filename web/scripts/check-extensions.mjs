import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const WEB_DIR = path.resolve(__dirname, '..');
const REGISTRY_PATH = path.join(WEB_DIR, 'src', 'extensions', 'registry.js');
const DIST_DIR = path.join(WEB_DIR, 'dist');
const DIST_HTML_PATH = path.join(DIST_DIR, 'index.html');
const DIST_ASSETS_DIR = path.join(DIST_DIR, 'assets');

const FORBIDDEN_ENTRY_MARKERS = [
  'TransformControls',
  'ql-editor',
  'createEditableHousesManager',
  'editor-toolbar',
  'editor-chooser',
  'createFpvPhysics',
  'createFpvCollisions',
  'showControllerWizard',
  'showFpvInputChooser',
];

const FORBIDDEN_ENTRY_CSS_MARKERS = [
  '.editor-toolbar',
  '.editor-chooser',
  '.ql-editor',
  '.fpv-chooser',
  '.fpv-wizard',
  '.fpv-telemetry',
];

function fail(msg) {
  console.error(`[check-extensions] FAIL: ${msg}`);
  process.exitCode = 1;
}

function fmtKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

// 1. Static check: registry.js must never statically import/re-export extension modules,
//    and core web/src/*.js must never statically import from ./extensions/<id>/...
if (!fs.existsSync(REGISTRY_PATH)) {
  fail(`Missing registry file: ${REGISTRY_PATH}`);
} else {
  const registrySrc = fs.readFileSync(REGISTRY_PATH, 'utf8');
  const staticExtImportRe = /^\s*(?:import|export)\s+(?:[^'"]*\s+from\s+)?['"](\.\/[^'"]+)['"]/gm;
  let match;
  while ((match = staticExtImportRe.exec(registrySrc)) !== null) {
    const spec = match[1];
    if (/^\.\/[^/]+\/.+/.test(spec)) {
      fail(`Static import/export of extension module in registry.js: "${spec}" (use dynamic import() instead)`);
    }
  }
}

const SRC_DIR = path.join(WEB_DIR, 'src');
if (fs.existsSync(SRC_DIR)) {
  const coreImportRe = /^\s*(?:import|export)\s+(?:[^'"]*\s+from\s+)?['"](\.\/extensions\/[^/'"]+\/[^'"]+)['"]/gm;
  for (const name of fs.readdirSync(SRC_DIR)) {
    if (!name.endsWith('.js')) continue;
    const fileSrc = fs.readFileSync(path.join(SRC_DIR, name), 'utf8');
    let m;
    while ((m = coreImportRe.exec(fileSrc)) !== null) {
      fail(`Core module src/${name} statically imports extension file "${m[1]}"`);
    }
  }
}

// 2. Bundle check: base entry chunk must not contain leaked extension code
if (!fs.existsSync(DIST_ASSETS_DIR)) {
  fail(`Missing build output: ${DIST_ASSETS_DIR} (run "npm run build" first)`);
} else {
  const files = fs.readdirSync(DIST_ASSETS_DIR);
  let entryJsFiles = [];
  if (fs.existsSync(DIST_HTML_PATH)) {
    const html = fs.readFileSync(DIST_HTML_PATH, 'utf8');
    const scriptRe = /<script\b[^>]*type=["']module["'][^>]*src=["'][^"']*\/assets\/([^"']+\.js)["']/gi;
    let m;
    while ((m = scriptRe.exec(html)) !== null) {
      if (files.includes(m[1])) entryJsFiles.push(m[1]);
    }
  }
  if (entryJsFiles.length === 0) {
    entryJsFiles = files.filter((f) => /^index-.*\.js$/.test(f));
  }
  const entrySet = new Set(entryJsFiles);

  if (entryJsFiles.length === 0) {
    fail(`Could not locate base entry bundle in ${DIST_ASSETS_DIR}`);
  } else {
    console.log('[check-extensions] Bundle report:');
    for (const f of entryJsFiles) {
      const fullPath = path.join(DIST_ASSETS_DIR, f);
      const buf = fs.readFileSync(fullPath);
      const text = buf.toString('utf8');
      console.log(`  entry: ${f} (${fmtKb(buf.length)})`);

      for (const marker of FORBIDDEN_ENTRY_MARKERS) {
        if (text.includes(marker)) {
          fail(`Extension marker "${marker}" leaked into base entry bundle ${f}`);
        }
      }
    }

    const entryCssFiles = files.filter((f) => /^index-.*\.css$/.test(f));
    for (const f of entryCssFiles) {
      const text = fs.readFileSync(path.join(DIST_ASSETS_DIR, f), 'utf8');
      for (const marker of FORBIDDEN_ENTRY_CSS_MARKERS) {
        if (text.includes(marker)) {
          fail(`Extension CSS marker "${marker}" leaked into base entry stylesheet ${f}`);
        }
      }
    }

    const lazyChunks = files
      .filter((f) => /\.(js|css)$/.test(f) && !entrySet.has(f) && !/^index-.*\.css$/.test(f))
      .sort();
    for (const f of lazyChunks) {
      const size = fs.statSync(path.join(DIST_ASSETS_DIR, f)).size;
      console.log(`  lazy:  ${f} (${fmtKb(size)})`);
    }
  }
}

if (process.exitCode) {
  process.exit(process.exitCode);
} else {
  console.log('[check-extensions] PASS: registry isolation and base bundle checks passed.');
}
