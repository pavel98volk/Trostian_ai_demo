const MAGIC_TRH1 = 0x31485254; // 'TRH1'
const MAGIC_TRZ1 = 0x315a5254; // 'TRZ1'
const MAGIC_TRT1 = 0x31545254; // 'TRT1'

/**
 * Fetches a packed `.trb` binary asset and transparently gunzips it
 * via browser-native `DecompressionStream('gzip')` when gzip-framed.
 */
export async function fetchPackedBuffer(url) {
  const r = await fetch(url);
  if (!r.ok) throw new Error(`Failed to fetch ${url}: ${r.status}`);
  const ab = await r.arrayBuffer();
  const u8 = new Uint8Array(ab);
  if (u8.length >= 2 && u8[0] === 0x1f && u8[1] === 0x8b) {
    if (typeof DecompressionStream === 'undefined') {
      throw new Error('DecompressionStream is required to decode packed terrain assets.');
    }
    const ds = new DecompressionStream('gzip');
    return new Response(new Blob([ab]).stream().pipeThrough(ds)).arrayBuffer();
  }
  return ab;
}

/**
 * Decodes `terrain_hi.trb` (2D planar predictor + byte-split) into a bit-exact `Uint16Array`.
 */
export function decodeTerrainHi(buf) {
  const dv = new DataView(buf);
  const magic = dv.getUint32(0, true);
  if (magic !== MAGIC_TRH1) {
    throw new Error(`Invalid terrain_hi magic: 0x${magic.toString(16)}`);
  }
  const rows = dv.getUint16(4, true);
  const cols = dv.getUint16(6, true);
  const n = rows * cols;
  const u8 = new Uint8Array(buf);
  const hiOffset = 8;
  const loOffset = 8 + n;
  const data = new Uint16Array(n);

  for (let r = 0; r < rows; r++) {
    const rowBase = r * cols;
    for (let c = 0; c < cols; c++) {
      const idx = rowBase + c;
      const pred =
        r === 0 && c === 0
          ? 0
          : r === 0
            ? data[idx - 1]
            : c === 0
              ? data[idx - cols]
              : data[idx - 1] + data[idx - cols] - data[idx - cols - 1];
      const res = (u8[hiOffset + idx] << 8) | u8[loOffset + idx];
      data[idx] = (pred + res) & 0xffff;
    }
  }

  return { rows, cols, data };
}

/**
 * Decodes `horizon_lo.trb` and procedurally generates the exact cutout `Uint16Array` index buffer.
 */
export function decodeHorizon(buf, widthU, heightU) {
  const dv = new DataView(buf);
  const magic = dv.getUint32(0, true);
  if (magic !== MAGIC_TRZ1) {
    throw new Error(`Invalid horizon_lo magic: 0x${magic.toString(16)}`);
  }

  const nGrid = dv.getUint32(4, true);
  const x0 = dv.getFloat32(8, true);
  const x1 = dv.getFloat32(12, true);
  const z0 = dv.getFloat32(16, true);
  const z1 = dv.getFloat32(20, true);
  const yMin = dv.getFloat32(24, true);
  const yMax = dv.getFloat32(28, true);
  const ySpan = yMax - yMin;

  const nVerts = nGrid * nGrid;
  const u8 = new Uint8Array(buf);
  const yHiOffset = 32;
  const yLoOffset = 32 + nVerts;
  const fOffset = 32 + nVerts * 2;

  const yU16 = new Uint16Array(nVerts);
  const positions = new Float32Array(nVerts * 3);
  const forest = new Float32Array(nVerts);
  const insideCore = new Uint8Array(nVerts);

  const innerHalfX = 0.5 * widthU - 8.0;
  const innerHalfZ = 0.5 * heightU - 8.0;
  const xSpan = x1 - x0;
  const zSpan = z1 - z0;
  const invGridM1 = 1.0 / (nGrid - 1);

  for (let r = 0; r < nGrid; r++) {
    const rowBase = r * nGrid;
    const z = z0 + r * invGridM1 * zSpan;
    const zInside = Math.abs(z) < innerHalfZ;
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
      const res = (u8[yHiOffset + idx] << 8) | u8[yLoOffset + idx];
      const yq = (pred + res) & 0xffff;
      yU16[idx] = yq;

      const x = x0 + c * invGridM1 * xSpan;
      const y = yMin + (yq / 65535.0) * ySpan;
      positions[idx * 3 + 0] = x;
      positions[idx * 3 + 1] = y;
      positions[idx * 3 + 2] = z;
      forest[idx] = u8[fOffset + idx] / 255.0;
      if (zInside && Math.abs(x) < innerHalfX) {
        insideCore[idx] = 1;
      }
    }
  }

  const maxQuads = (nGrid - 1) * (nGrid - 1);
  const tmpIndices = new Uint16Array(maxQuads * 6);
  let cursor = 0;
  for (let r = 0; r < nGrid - 1; r++) {
    for (let c = 0; c < nGrid - 1; c++) {
      const i00 = r * nGrid + c;
      const i10 = (r + 1) * nGrid + c;
      const i11 = (r + 1) * nGrid + c + 1;
      const i01 = r * nGrid + c + 1;
      if (insideCore[i00] && insideCore[i10] && insideCore[i11] && insideCore[i01]) {
        continue;
      }
      tmpIndices[cursor++] = i00;
      tmpIndices[cursor++] = i10;
      tmpIndices[cursor++] = i11;
      tmpIndices[cursor++] = i00;
      tmpIndices[cursor++] = i11;
      tmpIndices[cursor++] = i01;
    }
  }

  return {
    nGrid,
    nVerts,
    x0,
    x1,
    z0,
    z1,
    yMin,
    yMax,
    yU16,
    positions,
    forest,
    indices: tmpIndices.slice(0, cursor),
  };
}

/**
 * Decodes `trees_chunks.trb` (5 B/tree: delta X u16, Z u16, height u8) per chunk sub-range.
 */
export function decodeTreesCompact(buf, chunksMeta) {
  const dv = new DataView(buf);
  const magic = dv.getUint32(0, true);
  if (magic !== MAGIC_TRT1) {
    throw new Error(`Invalid trees_chunks magic: 0x${magic.toString(16)}`);
  }
  const totalTrees = dv.getUint32(4, true);
  if (totalTrees !== chunksMeta.totalTrees) {
    throw new Error(`trees_chunks count mismatch: ${totalTrees} != ${chunksMeta.totalTrees}`);
  }

  const u8 = new Uint8Array(buf);
  const dxHiOff = 8;
  const dxLoOff = 8 + totalTrees;
  const zHiOff = 8 + totalTrees * 2;
  const zLoOff = 8 + totalTrees * 3;
  const hOff = 8 + totalTrees * 4;

  const xU16 = new Uint16Array(totalTrees);
  const zU16 = new Uint16Array(totalTrees);
  const hU8 = u8.slice(hOff, hOff + totalTrees);

  const unpackSubRange = (start, count) => {
    let prevX = 0;
    for (let k = 0; k < count; k++) {
      const idx = start + k;
      const dx = (u8[dxHiOff + idx] << 8) | u8[dxLoOff + idx];
      const x = k === 0 ? dx : (prevX + dx) & 0xffff;
      prevX = x;
      xU16[idx] = x;
      zU16[idx] = (u8[zHiOff + idx] << 8) | u8[zLoOff + idx];
    }
  };

  for (const ch of chunksMeta.chunks) {
    unpackSubRange(ch.offset, ch.baseCount);
    unpackSubRange(ch.offset + ch.baseCount, ch.extraCount);
  }

  return { totalTrees, xU16, zU16, hU8 };
}
