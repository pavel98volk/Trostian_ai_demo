import fs from 'node:fs';
import path from 'node:path';
import { gzipSync } from 'node:zlib';

const MAGIC_TRH1 = 0x31485254; // 'TRH1' little-endian
const MAGIC_TRZ1 = 0x315a5254; // 'TRZ1' little-endian
const MAGIC_TRT1 = 0x31545254; // 'TRT1' little-endian

function readLeUint16Array(filePath) {
  const buf = fs.readFileSync(filePath);
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const count = Math.floor(buf.byteLength / 2);
  const out = new Uint16Array(count);
  for (let i = 0; i < count; i++) {
    out[i] = dv.getUint16(i * 2, true);
  }
  return out;
}

function readLeFloat32Array(filePath) {
  const buf = fs.readFileSync(filePath);
  const dv = new DataView(buf.buffer, buf.byteOffset, buf.byteLength);
  const count = Math.floor(buf.byteLength / 4);
  const out = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    out[i] = dv.getFloat32(i * 4, true);
  }
  return out;
}

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function encodeTerrainHi(publicAssetsDir) {
  const metaPath = path.join(publicAssetsDir, 'sim_meta.json');
  const binPath = path.join(publicAssetsDir, 'terrain_hi_u16.bin');
  const meta = JSON.parse(fs.readFileSync(metaPath, 'utf8'));
  const rows = meta.terrain.rows;
  const cols = meta.terrain.cols;
  const src = readLeUint16Array(binPath);
  const n = rows * cols;
  if (src.length !== n) {
    throw new Error(`terrain_hi_u16.bin length ${src.length} != ${rows}x${cols}`);
  }

  const raw = Buffer.allocUnsafe(8 + n * 2);
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  dv.setUint32(0, MAGIC_TRH1, true);
  dv.setUint16(4, rows, true);
  dv.setUint16(6, cols, true);

  const hiOffset = 8;
  const loOffset = 8 + n;
  for (let r = 0; r < rows; r++) {
    const rowBase = r * cols;
    for (let c = 0; c < cols; c++) {
      const idx = rowBase + c;
      const pred =
        r === 0 && c === 0
          ? 0
          : r === 0
            ? src[idx - 1]
            : c === 0
              ? src[idx - cols]
              : src[idx - 1] + src[idx - cols] - src[idx - cols - 1];
      const res = (src[idx] - pred) & 0xffff;
      raw[hiOffset + idx] = (res >>> 8) & 0xff;
      raw[loOffset + idx] = res & 0xff;
    }
  }

  return {
    gz: gzipSync(raw, { level: 9 }),
    origBytes: fs.statSync(binPath).size,
    deps: [metaPath, binPath],
  };
}

function encodeHorizonLo(publicAssetsDir) {
  const binPath = path.join(publicAssetsDir, 'horizon_lo.bin');
  const idxPath = path.join(publicAssetsDir, 'horizon_lo_idx.bin');
  const f32 = readLeFloat32Array(binPath);
  const nVerts = Math.floor(f32.length / 4);
  const nGrid = Math.round(Math.sqrt(nVerts));
  if (nGrid * nGrid !== nVerts) {
    throw new Error(`horizon_lo.bin vertex count ${nVerts} is not square`);
  }

  const x0 = f32[0];
  const x1 = f32[(nGrid - 1) * 4];
  const z0 = f32[2];
  const z1 = f32[(nGrid - 1) * nGrid * 4 + 2];

  let yMin = Infinity;
  let yMax = -Infinity;
  for (let i = 0; i < nVerts; i++) {
    const y = f32[i * 4 + 1];
    if (y < yMin) yMin = y;
    if (y > yMax) yMax = y;
  }
  const ySpan = Math.max(yMax - yMin, 1e-6);

  const yU16 = new Uint16Array(nVerts);
  const forestU8 = new Uint8Array(nVerts);
  for (let i = 0; i < nVerts; i++) {
    const y = f32[i * 4 + 1];
    const f = f32[i * 4 + 3];
    yU16[i] = Math.round(clamp((y - yMin) / ySpan, 0, 1) * 65535);
    forestU8[i] = Math.round(clamp(f, 0, 1) * 255);
  }

  const raw = Buffer.allocUnsafe(32 + nVerts * 3);
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  dv.setUint32(0, MAGIC_TRZ1, true);
  dv.setUint32(4, nGrid, true);
  dv.setFloat32(8, x0, true);
  dv.setFloat32(12, x1, true);
  dv.setFloat32(16, z0, true);
  dv.setFloat32(20, z1, true);
  dv.setFloat32(24, yMin, true);
  dv.setFloat32(28, yMax, true);

  const yHiOffset = 32;
  const yLoOffset = 32 + nVerts;
  const fOffset = 32 + nVerts * 2;
  for (let r = 0; r < nGrid; r++) {
    const rowBase = r * nGrid;
    for (let c = 0; c < nGrid; c++) {
      const idx = rowBase + c;
      const pred =
        r === 0 && c === 0
          ? 0
          : r === 0
            ? yU16[idx - 1]
            : c === 0
              ? yU16[idx - nGrid]
              : yU16[idx - 1] + yU16[idx - nGrid] - yU16[idx - nGrid - 1];
      const res = (yU16[idx] - pred) & 0xffff;
      raw[yHiOffset + idx] = (res >>> 8) & 0xff;
      raw[yLoOffset + idx] = res & 0xff;
      raw[fOffset + idx] = forestU8[idx];
    }
  }

  const origBytes =
    fs.statSync(binPath).size + (fs.existsSync(idxPath) ? fs.statSync(idxPath).size : 0);

  return {
    gz: gzipSync(raw, { level: 9 }),
    origBytes,
    deps: [binPath],
  };
}

function encodeTreesCompact(publicAssetsDir) {
  const jsonPath = path.join(publicAssetsDir, 'trees_chunks.json');
  const binPath = path.join(publicAssetsDir, 'trees_chunks_u16.bin');
  const chunksMeta = JSON.parse(fs.readFileSync(jsonPath, 'utf8'));
  const src = readLeUint16Array(binPath);
  const totalTrees = chunksMeta.totalTrees;
  if (src.length !== totalTrees * 6) {
    throw new Error(`trees_chunks_u16.bin length ${src.length} != ${totalTrees} * 6`);
  }

  const raw = Buffer.allocUnsafe(8 + totalTrees * 5);
  const dv = new DataView(raw.buffer, raw.byteOffset, raw.byteLength);
  dv.setUint32(0, MAGIC_TRT1, true);
  dv.setUint32(4, totalTrees, true);

  const dxHiOff = 8;
  const dxLoOff = 8 + totalTrees;
  const zHiOff = 8 + totalTrees * 2;
  const zLoOff = 8 + totalTrees * 3;
  const hOff = 8 + totalTrees * 4;

  const packSubRange = (start, count) => {
    if (count <= 0) return;
    const indices = new Uint32Array(count);
    for (let k = 0; k < count; k++) indices[k] = start + k;
    indices.sort((ia, ib) => {
      const xa = src[ia * 6];
      const xb = src[ib * 6];
      if (xa !== xb) return xa - xb;
      return src[ia * 6 + 2] - src[ib * 6 + 2];
    });

    let prevX = 0;
    for (let k = 0; k < count; k++) {
      const srcIdx = indices[k];
      const dstIdx = start + k;
      const x = src[srcIdx * 6];
      const z = src[srcIdx * 6 + 2];
      const hU16 = src[srcIdx * 6 + 3];
      const dx = k === 0 ? x : (x - prevX) & 0xffff;
      prevX = x;

      raw[dxHiOff + dstIdx] = (dx >>> 8) & 0xff;
      raw[dxLoOff + dstIdx] = dx & 0xff;
      raw[zHiOff + dstIdx] = (z >>> 8) & 0xff;
      raw[zLoOff + dstIdx] = z & 0xff;
      raw[hOff + dstIdx] = Math.min(255, Math.round((hU16 * 255) / 65535));
    }
  };

  for (const ch of chunksMeta.chunks) {
    packSubRange(ch.offset, ch.baseCount);
    packSubRange(ch.offset + ch.baseCount, ch.extraCount);
  }

  return {
    gz: gzipSync(raw, { level: 9 }),
    origBytes: fs.statSync(binPath).size,
    deps: [jsonPath, binPath],
  };
}

const PACKED_SPECS = {
  'terrain_hi.trb': encodeTerrainHi,
  'horizon_lo.trb': encodeHorizonLo,
  'trees_chunks.trb': encodeTreesCompact,
};

const SUPERSEDED_DIST_FILES = [
  'terrain_hi_u16.bin',
  'horizon_lo.bin',
  'horizon_lo_idx.bin',
  'trees_chunks_u16.bin',
];

function formatKb(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function getDepStamp(filePaths) {
  return filePaths
    .map((p) => {
      const st = fs.statSync(p);
      return `${st.mtimeMs}:${st.size}`;
    })
    .join('|');
}

/**
 * Vite plugin that packs `terrain_hi`, `horizon_lo`, and `trees_chunks` into
 * compact gzip-compressed `.trb` binary assets on dev/build, removes superseded
 * raw `.bin` files and `paths__original/` from `dist/assets/`, and keeps
 * `public/assets/` pristine.
 */
export function binaryAssetsPlugin() {
  let resolvedConfig = null;
  const devCache = new Map();

  return {
    name: 'trostian-binary-assets',

    configResolved(config) {
      resolvedConfig = config;
    },

    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        if (req.method !== 'GET' && req.method !== 'HEAD') {
          next();
          return;
        }
        const urlPath = (req.url || '').split('?')[0];
        const marker = '/assets/';
        const markerIdx = urlPath.lastIndexOf(marker);
        if (markerIdx === -1) {
          next();
          return;
        }
        const reqName = urlPath.slice(markerIdx + marker.length);
        const encoder = PACKED_SPECS[reqName];
        if (!encoder) {
          next();
          return;
        }

        const publicAssetsDir = path.join(server.config.publicDir, 'assets');
        try {
          let cached = devCache.get(reqName);
          if (cached && getDepStamp(cached.deps) === cached.stamp) {
            // reuse cached buffer
          } else {
            const result = encoder(publicAssetsDir);
            cached = {
              buf: result.gz,
              deps: result.deps,
              stamp: getDepStamp(result.deps),
            };
            devCache.set(reqName, cached);
          }

          res.statusCode = 200;
          res.setHeader('Content-Type', 'application/octet-stream');
          res.setHeader('Content-Length', cached.buf.length);
          res.setHeader('Cache-Control', 'no-cache');
          if (req.method === 'HEAD') {
            res.end();
          } else {
            res.end(cached.buf);
          }
        } catch (err) {
          next(err);
        }
      });
    },

    closeBundle() {
      if (!resolvedConfig || resolvedConfig.command !== 'build') return;

      const publicDir = resolvedConfig.publicDir || path.resolve(resolvedConfig.root, 'public');
      const publicAssetsDir = path.join(publicDir, 'assets');
      const outDir = path.resolve(resolvedConfig.root, resolvedConfig.build.outDir);
      const outAssetsDir = path.join(outDir, 'assets');
      fs.mkdirSync(outAssetsDir, { recursive: true });

      let totalOrigBytes = 0;
      let totalOutBytes = 0;

      for (const [outName, encoder] of Object.entries(PACKED_SPECS)) {
        const { gz, origBytes } = encoder(publicAssetsDir);
        fs.writeFileSync(path.join(outAssetsDir, outName), gz);

        totalOrigBytes += origBytes;
        totalOutBytes += gz.length;
        const pct = origBytes > 0 ? (((gz.length - origBytes) / origBytes) * 100).toFixed(1) : '0.0';
        console.log(
          `[BINARY-PACK] ${outName} (${formatKb(origBytes)} -> ${formatKb(gz.length)}, ${pct}%)`
        );
      }

      for (const oldName of SUPERSEDED_DIST_FILES) {
        const oldPath = path.join(outAssetsDir, oldName);
        if (fs.existsSync(oldPath)) {
          fs.unlinkSync(oldPath);
        }
      }

      const pathsOriginalDir = path.join(outAssetsDir, 'paths__original');
      if (fs.existsSync(pathsOriginalDir)) {
        fs.rmSync(pathsOriginalDir, { recursive: true, force: true });
        console.log('[BINARY-PACK] Omitted paths__original/ from dist/assets/');
      }

      const saved = totalOrigBytes - totalOutBytes;
      const savedPct = totalOrigBytes > 0 ? ((saved / totalOrigBytes) * 100).toFixed(1) : '0.0';
      console.log(
        `[BINARY-PACK] Total: ${formatKb(totalOrigBytes)} -> ${formatKb(totalOutBytes)} (-${formatKb(saved)}, -${savedPct}%)`
      );
    },
  };
}
