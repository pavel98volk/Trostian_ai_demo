#!/usr/bin/env node
/**
 * Deterministic Playwright + Chromium WebGL performance harness for Mount Trostian.
 *
 * Writes hybrid outputs into `--out` (e.g. `web/test/logs/<run_id>/performance/`):
 *   - `<gpu>.json`  compact metadata, GPU verification, config, viewports, constant shadow props, errors (if any)
 *   - `<gpu>.csv`   flat self-describing table (1 header + N preset rows) for low-token LLM/script analysis
 *
 * NOTE: Only run after explicit user approval so background apps can be closed first.
 */

import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DEFAULT_WEB_DIR = path.resolve(__dirname, '..', '..');

const MIME_TYPES = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.bin': 'application/octet-stream',
  '.trb': 'application/octet-stream',
  '.ico': 'image/x-icon',
};

const MODE_TO_QUALITY = {
  low: 'low',
  mid: 'normal',
  normal: 'normal',
  high: 'high',
};

const CAMERA_PRESETS = [
  {
    name: 'overview',
    viewMode: 'mount',
    focus: { x: -75.3, y: 35.2, z: 58.6, dist: 130, polarDeg: 62, azimDeg: 35 },
  },
  {
    name: 'center_slope',
    viewMode: 'mount',
    focus: { x: -35.0, y: 28.0, z: 42.0, dist: 48, polarDeg: 68, azimDeg: -20 },
  },
  {
    name: 'chairlift_mid',
    viewMode: 'mount',
    focus: { x: 55.2, y: 13.4, z: 99.3, dist: 35, polarDeg: 65, azimDeg: 40 },
  },
  {
    // Close-up on lower Center slope (mask=255): activates full snow-carve SDF tracks
    // and frames skiers, L1/L8 Center T-bar stations/queue, parked cars, and base huts.
    name: 'slope_closeup',
    viewMode: 'mount',
    focus: { x: 22.0, y: 22.2, z: 35.0, dist: 16, polarDeg: 60, azimDeg: -65 },
  },
  {
    name: 'map_mode',
    viewMode: 'map',
    focus: null,
  },
];

const PERF_CSV_COLS = [
  'profile',
  'mode',
  'preset',
  'impliedFps',
  'displayFps',
  'totalCpu_med',
  'totalCpu_p95',
  'gpuMs_med',
  'gpuMs_p95',
  'skiers_med',
  'skiers_p95',
  'renderCpu_med',
  'renderCpu_p95',
  'lifts_med',
  'cullForest_med',
  'dogTrails_med',
  'mapOverlay_med',
  'shadowUpd_med',
  'frameInt_med',
  'calls',
  'tris',
  'geoms',
  'tex',
  'progs',
  'skiersVis',
  'skiersCul',
  'treeChunksVis',
  'treesVis',
  'terrHi',
  'terrLo',
  'treeHi',
  'treeLo',
  'decid',
  'shadowHalfSize',
  'shadowTexelU',
  'staticTreeShadow',
];

function csvCell(v) {
  if (v === null || v === undefined) return '';
  const s = String(v);
  if (/[",\r\n]/.test(s)) return `"${s.replace(/"/g, '""')}"`;
  return s;
}

function roundNum(v, digits = 3) {
  if (!Number.isFinite(v)) return '';
  const p = 10 ** digits;
  return Math.round(v * p) / p;
}

function parseArgs(argv) {
  const args = {
    webDir: DEFAULT_WEB_DIR,
    out: null,
    modes: ['low', 'mid', 'high'],
    profile: 'desktop',
    gpu: 'integrated',
    headless: false,
    channel: 'chrome',
    warmupFrames: 45,
    sampleFrames: 120,
    commit: null,
  };

  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a === '--web-dir' && argv[i + 1]) args.webDir = path.resolve(argv[++i]);
    else if (a === '--out' && argv[i + 1]) args.out = path.resolve(argv[++i]);
    else if (a === '--modes' && argv[i + 1]) args.modes = argv[++i].split(',').map((s) => s.trim()).filter(Boolean);
    else if (a === '--profile' && argv[i + 1]) args.profile = argv[++i].trim();
    else if (a === '--gpu' && argv[i + 1]) args.gpu = argv[++i].trim();
    else if (a === '--headless') args.headless = true;
    else if (a === '--channel' && argv[i + 1]) args.channel = argv[++i].trim();
    else if (a === '--warmup-frames' && argv[i + 1]) args.warmupFrames = Math.max(1, Number(argv[++i]));
    else if (a === '--sample-frames' && argv[i + 1]) args.sampleFrames = Math.max(5, Number(argv[++i]));
    else if (a === '--commit' && argv[i + 1]) args.commit = argv[++i].trim();
    else if (a === '--help') {
      console.log(
        'Usage: node run.mjs --out <dir> [--web-dir <dir>] [--modes low,mid,high] ' +
          '[--profile desktop|mobile|both] [--gpu integrated|discrete|both] ' +
          '[--headless] [--channel chrome|chromium] [--warmup-frames 45] [--sample-frames 120]'
      );
      process.exit(0);
    }
  }

  if (!args.out) {
    throw new Error('Missing required --out <perf_log_dir> argument.');
  }
  for (const m of args.modes) {
    if (!MODE_TO_QUALITY[m]) {
      throw new Error(`Unsupported mode '${m}'. Expected one of: low, mid, high.`);
    }
  }
  if (!['desktop', 'mobile', 'both'].includes(args.profile)) {
    throw new Error(`Unsupported profile '${args.profile}'. Expected desktop|mobile|both.`);
  }
  if (!['integrated', 'discrete', 'both'].includes(args.gpu)) {
    throw new Error(`Unsupported gpu '${args.gpu}'. Expected integrated|discrete|both.`);
  }
  return args;
}

function parseSwitcherooctl() {
  try {
    const raw = execFileSync('switcherooctl', ['list'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
    const devices = [];
    let cur = null;
    for (const line of raw.split(/\r?\n/)) {
      const devMatch = line.match(/^Device:\s+(\d+)/);
      if (devMatch) {
        if (cur) devices.push(cur);
        cur = { index: Number(devMatch[1]), name: '', discrete: false, default: false, env: {} };
        continue;
      }
      if (!cur) continue;
      const nameMatch = line.match(/^\s+Name:\s+(.+)$/);
      if (nameMatch) cur.name = nameMatch[1].trim();
      const discMatch = line.match(/^\s+Discrete:\s+(yes|no)$/i);
      if (discMatch) cur.discrete = discMatch[1].toLowerCase() === 'yes';
      const defMatch = line.match(/^\s+Default:\s+(yes|no)$/i);
      if (defMatch) cur.default = defMatch[1].toLowerCase() === 'yes';
      const envMatch = line.match(/^\s+Environment:\s+(.+)$/);
      if (envMatch) {
        for (const pair of envMatch[1].trim().split(/\s+/)) {
          const eq = pair.indexOf('=');
          if (eq > 0) cur.env[pair.slice(0, eq)] = pair.slice(eq + 1);
        }
      }
    }
    if (cur) devices.push(cur);
    return devices;
  } catch {
    return [];
  }
}

function buildGpuLaunchSpec(gpuKey) {
  const devices = parseSwitcherooctl();
  const baseEnv = { ...process.env };
  delete baseEnv.DRI_PRIME;
  delete baseEnv.__NV_PRIME_RENDER_OFFLOAD;
  delete baseEnv.__GLX_VENDOR_LIBRARY_NAME;
  delete baseEnv.__VK_LAYER_NV_optimus;
  delete baseEnv.VK_LOADER_DRIVERS_SELECT;

  const target = devices.find((d) => (gpuKey === 'discrete' ? d.discrete : !d.discrete));
  let envApplied = {};
  let deviceName = null;

  if (target) {
    deviceName = target.name;
    envApplied = { ...target.env };
  } else if (gpuKey === 'discrete') {
    envApplied = {
      __GLX_VENDOR_LIBRARY_NAME: 'nvidia',
      __NV_PRIME_RENDER_OFFLOAD: '1',
      __VK_LAYER_NV_optimus: 'NVIDIA_only',
      VK_LOADER_DRIVERS_SELECT: '*nvidia*',
    };
  } else {
    envApplied = {
      VK_LOADER_DRIVERS_SELECT: '*intel*',
    };
  }

  return {
    gpuKey,
    deviceName,
    envApplied,
    mergedEnv: { ...baseEnv, ...envApplied },
  };
}

function classifyGlRenderer(glRenderer) {
  const s = String(glRenderer || '').toLowerCase();
  if (!s) return 'unknown';
  if (/swiftshader|llvmpipe|lavapipe|software/.test(s)) return 'software';
  if (/nvidia|geforce|rtx|gtx|quadro|radeon\s+rx|rx\s*\d{3,4}/.test(s)) return 'discrete';
  if (/intel|iris|uhd|mesa intel|radeon\s+graphics|vega|adreno|apple\s+m\d/.test(s)) return 'integrated';
  return 'unknown';
}

function startStaticServer(distDir) {
  return new Promise((resolve, reject) => {
    const server = http.createServer((req, res) => {
      const reqUrl = new URL(req.url || '/', 'http://127.0.0.1');
      let relPath = decodeURIComponent(reqUrl.pathname);
      if (relPath === '/') relPath = '/index.html';
      const filePath = path.join(distDir, relPath);
      const safePath = path.resolve(filePath);
      if (!safePath.startsWith(path.resolve(distDir))) {
        res.writeHead(403);
        res.end('Forbidden');
        return;
      }
      fs.readFile(safePath, (err, data) => {
        if (err) {
          res.writeHead(404);
          res.end('Not found');
          return;
        }
        const ext = path.extname(safePath).toLowerCase();
        res.writeHead(200, { 'Content-Type': MIME_TYPES[ext] || 'application/octet-stream' });
        res.end(data);
      });
    });
    server.on('error', reject);
    server.listen(0, '127.0.0.1', () => {
      const addr = server.address();
      resolve({ server, baseUrl: `http://127.0.0.1:${addr.port}` });
    });
  });
}

async function waitFrames(page, n) {
  await page.evaluate(
    (count) =>
      new Promise((resolve) => {
        let i = 0;
        const step = () => {
          i++;
          if (i >= count) resolve();
          else requestAnimationFrame(step);
        };
        requestAnimationFrame(step);
      }),
    n
  );
}

async function launchBrowser({ headless, channel, env }) {
  const browserArgs = ['--ignore-gpu-blocklist', '--enable-webgl'];
  if (headless) browserArgs.push('--enable-unsafe-swiftshader');
  const launchOpts = { headless, env, args: browserArgs };
  if (channel === 'chrome') {
    try {
      return await chromium.launch({ ...launchOpts, channel: 'chrome' });
    } catch (err) {
      console.warn(`[perf] channel=chrome failed (${err.message}); falling back to bundled chromium.`);
    }
  }
  return chromium.launch(launchOpts);
}

function extractConstantShadow(shadow) {
  if (!shadow || typeof shadow !== 'object') return null;
  const keepKeys = [
    'staticRes',
    'dynamicRes',
    'bakeCount',
    'lastBakeMs',
    'staticNear',
    'staticFar',
    'staticSpan',
    'sunDir',
    'qualityTier',
  ];
  const out = {};
  for (const k of keepKeys) {
    if (k in shadow) {
      out[k] = k === 'sunDir' && Array.isArray(shadow[k])
        ? shadow[k].map((n) => roundNum(n, 4))
        : shadow[k];
    }
  }
  return out;
}

async function runForGpu(gpuKey, args, baseUrl) {
  const gpuSpec = buildGpuLaunchSpec(gpuKey);
  const profiles = args.profile === 'both' ? ['desktop', 'mobile'] : [args.profile];
  const consoleErrors = [];
  const pageErrors = [];
  const csvRows = [];
  const viewports = {};
  let glRenderer = null;
  let hasTimerQuery = false;
  let gpuDisjointCount = 0;
  let constantShadow = null;

  const browser = await launchBrowser({
    headless: args.headless,
    channel: args.channel,
    env: gpuSpec.mergedEnv,
  });

  try {
    for (const profileName of profiles) {
      const isMobile = profileName === 'mobile';
      const viewport = isMobile ? { width: 390, height: 844 } : { width: 1280, height: 720 };
      const context = await browser.newContext({ viewport, deviceScaleFactor: isMobile ? 2 : 1 });
      const page = await context.newPage();

      page.on('console', (msg) => {
        if (msg.type() === 'error') consoleErrors.push({ profile: profileName, text: msg.text() });
      });
      page.on('pageerror', (err) => {
        pageErrors.push({ profile: profileName, text: err.message });
      });

      const url = isMobile ? `${baseUrl}/?perf=1&mobile=1` : `${baseUrl}/?perf=1`;
      await page.goto(url, { waitUntil: 'domcontentloaded' });
      await page.waitForFunction(() => Boolean(window.__TROSTIAN_SIM__?.isSimInitialized?.()), null, {
        timeout: 60000,
      });
      await page.evaluate(() => {
        window.__TROSTIAN_SIM__.setMapIdleSleepEnabled(false);
      });

      for (const mode of args.modes) {
        const quality = MODE_TO_QUALITY[mode];
        await page.evaluate((q) => {
          window.__TROSTIAN_SIM__.setGraphicsQuality(q);
        }, quality);

        for (const preset of CAMERA_PRESETS) {
          await page.evaluate((p) => {
            const sim = window.__TROSTIAN_SIM__;
            sim.selectViewMode(p.viewMode);
            if (p.focus) {
              sim.focusPoint(p.focus.x, p.focus.y, p.focus.z, p.focus.dist, p.focus.polarDeg, p.focus.azimDeg);
            }
          }, preset);

          await waitFrames(page, args.warmupFrames);
          await page.evaluate(() => {
            window.__TROSTIAN_SIM__.resetPerfSamples();
          });
          await waitFrames(page, args.sampleFrames);

          const sample = await page.evaluate(() => {
            const sim = window.__TROSTIAN_SIM__;
            return {
              perf: sim.getPerfSnapshot(),
              shadow: sim.getShadowStats(),
            };
          });

          const snap = sample.perf || {};
          const m = snap.metrics || {};
          const r = snap.renderInfo || {};
          const c = snap.cullingStats || {};
          const tl = snap.terrainLod || {};
          const tr = snap.treeLod || {};
          const sh = sample.shadow || {};

          if (!glRenderer && snap.glRenderer) {
            glRenderer = snap.glRenderer;
            hasTimerQuery = Boolean(snap.hasTimerQuery);
          }
          if (!constantShadow && sample.shadow) {
            constantShadow = extractConstantShadow(sample.shadow);
          }
          if (Number.isFinite(snap.gpuDisjointCount) && snap.gpuDisjointCount > gpuDisjointCount) {
            gpuDisjointCount = snap.gpuDisjointCount;
          }
          if (!viewports[profileName] && snap.drawingBuffer) {
            viewports[profileName] = {
              drawingBuffer: snap.drawingBuffer,
              pixelRatio: snap.pixelRatio,
            };
          }

          csvRows.push([
            profileName,
            mode,
            preset.name,
            snap.impliedFps ?? '',
            snap.measuredDisplayFps ?? '',
            m.totalCpu?.med ?? '',
            m.totalCpu?.p95 ?? '',
            m.gpuMs?.med ?? '',
            m.gpuMs?.p95 ?? '',
            m.skiers?.med ?? '',
            m.skiers?.p95 ?? '',
            m.renderCpu?.med ?? '',
            m.renderCpu?.p95 ?? '',
            m.lifts?.med ?? '',
            m.cullForest?.med ?? '',
            m.dogTrailsSpray?.med ?? '',
            m.mapOverlay?.med ?? '',
            m.shadowUpdate?.med ?? '',
            m.frameInterval?.med ?? '',
            r.calls ?? '',
            r.triangles ?? '',
            r.geometries ?? '',
            r.textures ?? '',
            r.programs ?? '',
            c.skiersVisible ?? '',
            c.skiersCulled ?? '',
            c.treeChunksVisible ?? '',
            c.treesVisible ?? '',
            tl.highChunks ?? '',
            tl.lowChunks ?? '',
            tr.highChunks ?? '',
            tr.lowChunks ?? '',
            tr.deciduousTrees ?? '',
            sh.dynamicHalfSize ?? '',
            sh.dynamicTexelU ?? '',
            sh.staticTreeShadowStrength !== undefined ? roundNum(sh.staticTreeShadowStrength, 3) : '',
          ]);
        }
      }

      await context.close();
    }
  } finally {
    await browser.close();
  }

  const detected = classifyGlRenderer(glRenderer);
  const verified = detected === gpuKey;
  const gpuInfo = {
    tag: gpuKey,
    deviceName: gpuSpec.deviceName,
    glRenderer,
    detected,
    verified,
  };
  if (!verified) {
    gpuInfo.envApplied = gpuSpec.envApplied;
  }

  const ok = consoleErrors.length === 0 && pageErrors.length === 0;
  const report = {
    ok,
    commit: args.commit,
    gpu: gpuInfo,
    config: {
      headless: args.headless,
      channel: args.channel,
      warmupFrames: args.warmupFrames,
      sampleFrames: args.sampleFrames,
      modes: args.modes,
      profiles,
      hasTimerQuery,
      gpuDisjointCount,
    },
    viewports,
  };
  if (constantShadow) {
    report.shadow = constantShadow;
  }
  if (!ok) {
    const errors = {};
    if (consoleErrors.length > 0) errors.console = consoleErrors;
    if (pageErrors.length > 0) errors.page = pageErrors;
    report.errors = errors;
  }

  fs.mkdirSync(args.out, { recursive: true });
  const jsonFile = path.join(args.out, `${gpuKey}.json`);
  const csvFile = path.join(args.out, `${gpuKey}.csv`);
  const csvText = [PERF_CSV_COLS.join(','), ...csvRows.map((row) => row.map(csvCell).join(','))].join('\n') + '\n';

  fs.writeFileSync(jsonFile, JSON.stringify(report, null, 2) + '\n', 'utf8');
  fs.writeFileSync(csvFile, csvText, 'utf8');
  console.log(
    `[perf:${gpuKey}] saved ${jsonFile} + ${csvFile} | glRenderer="${glRenderer}" | verified=${verified} | errors=${consoleErrors.length + pageErrors.length}`
  );
  return { gpuKey, jsonFile, csvFile, verified, errorCount: consoleErrors.length + pageErrors.length };
}

async function main() {
  const args = parseArgs(process.argv.slice(2));
  const distDir = path.join(args.webDir, 'dist');
  if (!fs.existsSync(path.join(distDir, 'index.html'))) {
    throw new Error(`Missing built bundle at ${path.join(distDir, 'index.html')}. Run 'npm run build' first.`);
  }

  const { server, baseUrl } = await startStaticServer(distDir);
  const gpus = args.gpu === 'both' ? ['integrated', 'discrete'] : [args.gpu];
  const summaries = [];
  try {
    for (const gpuKey of gpus) {
      summaries.push(await runForGpu(gpuKey, args, baseUrl));
    }
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }

  if (summaries.some((s) => s.errorCount > 0)) {
    process.exitCode = 1;
  }
}

main().catch((err) => {
  console.error(`[perf] ERROR: ${err.message}`);
  process.exit(1);
});
