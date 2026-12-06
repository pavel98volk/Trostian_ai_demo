#!/usr/bin/env node
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const SRC_DIR = path.join(WEB_DIR, 'assets_src', 'trees');
const OUT_DIR = path.join(WEB_DIR, 'public', 'assets');

const GRID_COLS = 8;
const GRID_ROWS = 8;

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function readUint16File(filePath) {
  const buf = fs.readFileSync(filePath);
  return new Uint16Array(buf.buffer, buf.byteOffset, buf.byteLength / 2);
}

function dequantizeLayer(u16, count, ranges) {
  const out = new Float32Array(count * 6);
  for (let i = 0; i < count; i++) {
    const base = i * 6;
    for (let k = 0; k < 6; k++) {
      const [mn, mx] = ranges[k];
      out[base + k] = mn + (u16[base + k] / 65535.0) * (mx - mn);
    }
  }
  return out;
}

function main() {
  const metaPath = path.join(SRC_DIR, 'trees_layers_meta.json');
  if (!fs.existsSync(metaPath)) {
    throw new Error(`Missing ${metaPath}. Run generate_tree_layers.py first.`);
  }
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const widthU = meta.terrain.width_u;
  const heightU = meta.terrain.height_u;
  const halfW = widthU * 0.5;
  const halfH = heightU * 0.5;
  const cellW = widthU / GRID_COLS;
  const cellH = heightU / GRID_ROWS;

  const baseInfo = meta.layers.base_trees;
  const extraInfo = meta.layers.extra_trees;
  const baseU16 = readUint16File(path.join(SRC_DIR, baseInfo.file));
  const extraU16 = readUint16File(path.join(SRC_DIR, extraInfo.file));

  const baseCountTotal = baseInfo.count;
  const extraCountTotal = extraInfo.count;
  const totalTrees = baseCountTotal + extraCountTotal;

  const baseF32 = dequantizeLayer(baseU16, baseCountTotal, baseInfo.ranges);
  const extraF32 = dequantizeLayer(extraU16, extraCountTotal, extraInfo.ranges);

  const buckets = Array.from({ length: GRID_COLS * GRID_ROWS }, (_, idx) => ({
    gx: idx % GRID_COLS,
    gz: Math.floor(idx / GRID_COLS),
    baseIndices: [],
    extraIndices: [],
  }));

  const assignBucket = (arr, count, isExtra) => {
    for (let i = 0; i < count; i++) {
      const x = arr[i * 6 + 0];
      const z = arr[i * 6 + 2];
      const gx = clamp(Math.floor((x + halfW) / cellW), 0, GRID_COLS - 1);
      const gz = clamp(Math.floor((z + halfH) / cellH), 0, GRID_ROWS - 1);
      const bucket = buckets[gz * GRID_COLS + gx];
      if (isExtra) bucket.extraIndices.push(i);
      else bucket.baseIndices.push(i);
    }
  };

  assignBucket(baseF32, baseCountTotal, false);
  assignBucket(extraF32, extraCountTotal, true);

  // Unified 6-channel [min, max] ranges across all trees (base + extra)
  const unifiedRanges = Array.from({ length: 6 }, () => [Infinity, -Infinity]);
  const updateRanges = (arr, count) => {
    for (let i = 0; i < count; i++) {
      const b = i * 6;
      for (let k = 0; k < 6; k++) {
        const v = arr[b + k];
        if (v < unifiedRanges[k][0]) unifiedRanges[k][0] = v;
        if (v > unifiedRanges[k][1]) unifiedRanges[k][1] = v;
      }
    }
  };
  updateRanges(baseF32, baseCountTotal);
  updateRanges(extraF32, extraCountTotal);

  const packedU16 = new Uint16Array(totalTrees * 6);
  const chunks = [];
  let cursor = 0;

  const emitTree = (srcF32, idx, bounds) => {
    const srcBase = idx * 6;
    const dstBase = cursor * 6;
    for (let k = 0; k < 6; k++) {
      const v = srcF32[srcBase + k];
      const [mn, mx] = unifiedRanges[k];
      const norm = clamp((v - mn) / Math.max(mx - mn, 1e-5), 0.0, 1.0);
      packedU16[dstBase + k] = Math.round(norm * 65535.0);
    }

    const x = srcF32[srcBase + 0];
    const y = srcF32[srcBase + 1];
    const z = srcF32[srcBase + 2];
    const hMax = srcF32[srcBase + 3] * 1.34;
    const rMax = srcF32[srcBase + 4] * 1.38;

    if (x - rMax < bounds.minX) bounds.minX = x - rMax;
    if (x + rMax > bounds.maxX) bounds.maxX = x + rMax;
    if (y - 0.10 < bounds.minY) bounds.minY = y - 0.10;
    if (y + hMax > bounds.maxY) bounds.maxY = y + hMax;
    if (z - rMax < bounds.minZ) bounds.minZ = z - rMax;
    if (z + rMax > bounds.maxZ) bounds.maxZ = z + rMax;
    if (hMax > bounds.maxTreeH) bounds.maxTreeH = hMax;

    cursor += 1;
  };

  for (const bucket of buckets) {
    const count = bucket.baseIndices.length + bucket.extraIndices.length;
    if (count === 0) continue;

    const offset = cursor;
    const bounds = {
      minX: Infinity,
      minY: Infinity,
      minZ: Infinity,
      maxX: -Infinity,
      maxY: -Infinity,
      maxZ: -Infinity,
      maxTreeH: 0,
    };

    // Emit base_trees first, then extra_trees inside each chunk
    for (let j = 0; j < bucket.baseIndices.length; j++) {
      emitTree(baseF32, bucket.baseIndices[j], bounds);
    }
    for (let j = 0; j < bucket.extraIndices.length; j++) {
      emitTree(extraF32, bucket.extraIndices[j], bounds);
    }

    chunks.push({
      id: `chunk_${bucket.gx}_${bucket.gz}`,
      gx: bucket.gx,
      gz: bucket.gz,
      offset,
      count,
      baseCount: bucket.baseIndices.length,
      extraCount: bucket.extraIndices.length,
      maxTreeH: Number(bounds.maxTreeH.toFixed(3)),
      boundsMin: [
        Number(bounds.minX.toFixed(3)),
        Number(bounds.minY.toFixed(3)),
        Number(bounds.minZ.toFixed(3)),
      ],
      boundsMax: [
        Number(bounds.maxX.toFixed(3)),
        Number(bounds.maxY.toFixed(3)),
        Number(bounds.maxZ.toFixed(3)),
      ],
    });
  }

  fs.mkdirSync(OUT_DIR, { recursive: true });
  const binOutPath = path.join(OUT_DIR, 'trees_chunks_u16.bin');
  const jsonOutPath = path.join(OUT_DIR, 'trees_chunks.json');

  fs.writeFileSync(
    binOutPath,
    Buffer.from(packedU16.buffer, packedU16.byteOffset, packedU16.byteLength)
  );
  fs.writeFileSync(
    jsonOutPath,
    JSON.stringify(
      {
        version: 1,
        grid: { cols: GRID_COLS, rows: GRID_ROWS, cellW, cellH },
        totalTrees,
        baseTrees: baseCountTotal,
        extraTrees: extraCountTotal,
        ranges: unifiedRanges,
        chunks,
      },
      null,
      2
    ) + '\n',
    'utf8'
  );

  const kb = (packedU16.byteLength / 1024).toFixed(0);
  console.log(
    `[CHUNK-TREES] ${GRID_COLS}x${GRID_ROWS} grid -> ${chunks.length} active chunks | ` +
      `base=${baseCountTotal.toLocaleString()} + extra=${extraCountTotal.toLocaleString()} = ` +
      `${totalTrees.toLocaleString()} trees (${kb} KB)`
  );
}

main();
