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

function sampleHorizonForest(forest, nGrid, x0, xSpan, z0, zSpan, x, z) {
  const maxIdx = nGrid - 1;
  const fx = Math.max(0, Math.min(maxIdx - 1e-4, ((x - x0) / xSpan) * maxIdx));
  const fz = Math.max(0, Math.min(maxIdx - 1e-4, ((z - z0) / zSpan) * maxIdx));
  const c0 = Math.floor(fx);
  const r0 = Math.floor(fz);
  const fc = fx - c0;
  const fr = fz - r0;
  const i00 = r0 * nGrid + c0;
  const f0 = forest[i00] * (1 - fc) + forest[i00 + 1] * fc;
  const f1 = forest[i00 + nGrid] * (1 - fc) + forest[i00 + nGrid + 1] * fc;
  return f0 * (1 - fr) + f1 * fr;
}

function stitchSeamEdge(outerIdx, outerCoord, innerIdx, innerCoord, dir, outIndices) {
  const m = outerIdx.length - 1;
  const n = innerIdx.length - 1;
  let k = 0;
  let j = 0;
  while (k < m || j < n) {
    if (k < m && (j === n || (outerCoord[k + 1] - innerCoord[j + 1]) * dir <= 0)) {
      outIndices.push(outerIdx[k], innerIdx[j], outerIdx[k + 1]);
      k++;
    } else {
      outIndices.push(outerIdx[k], innerIdx[j], innerIdx[j + 1]);
      j++;
    }
  }
}

/**
 * Decodes `horizon_lo.trb` and procedurally generates the exact cutout `Uint16Array` index buffer.
 * When `sampleTerrainY` is provided, cuts out strictly outside the high-poly terrain rectangle
 * and stitches a watertight seam strip onto its perimeter fringes so low-poly terrain never clips through.
 */
export function decodeHorizon(buf, widthU, heightU, sampleTerrainY = null) {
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

  const baseVerts = nGrid * nGrid;
  const u8 = new Uint8Array(buf);
  const yHiOffset = 32;
  const yLoOffset = 32 + baseVerts;
  const fOffset = 32 + baseVerts * 2;

  const yU16 = new Uint16Array(baseVerts);
  const basePos = new Float32Array(baseVerts * 3);
  const baseForest = new Float32Array(baseVerts);
  const insideCore = new Uint8Array(baseVerts);

  const halfX = 0.5 * widthU;
  const halfZ = 0.5 * heightU;
  const innerHalfX = halfX - 8.0;
  const innerHalfZ = halfZ - 8.0;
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
      basePos[idx * 3 + 0] = x;
      basePos[idx * 3 + 1] = y;
      basePos[idx * 3 + 2] = z;
      baseForest[idx] = u8[fOffset + idx] / 255.0;
      if (zInside && Math.abs(x) < innerHalfX) {
        insideCore[idx] = 1;
      }
    }
  }

  if (typeof sampleTerrainY !== 'function' || xSpan <= 0 || zSpan <= 0) {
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
      nVerts: baseVerts,
      x0,
      x1,
      z0,
      z1,
      yMin,
      yMax,
      yU16,
      positions: basePos,
      forest: baseForest,
      indices: tmpIndices.slice(0, cursor),
    };
  }

  const stepX = xSpan * invGridM1;
  const stepZ = zSpan * invGridM1;
  const minMarginX = 0.35 * stepX;
  const minMarginZ = 0.35 * stepZ;

  let cMin = 0;
  let cMax = nGrid - 1;
  for (let c = 0; c < nGrid; c++) {
    const x = x0 + c * stepX;
    if (x <= -halfX - minMarginX) cMin = c;
    if (cMax === nGrid - 1 && x >= halfX + minMarginX) cMax = c;
  }
  let rMin = 0;
  let rMax = nGrid - 1;
  for (let r = 0; r < nGrid; r++) {
    const z = z0 + r * stepZ;
    if (z <= -halfZ - minMarginZ) rMin = r;
    if (rMax === nGrid - 1 && z >= halfZ + minMarginZ) rMax = r;
  }

  const nSegX = Math.max(8, Math.round(widthU / 2.0));
  const nSegZ = Math.max(8, Math.round(heightU / 2.0));
  const nSeamVerts = 2 * nSegX + 2 * nSegZ;
  const totalVerts = baseVerts + nSeamVerts;

  const positions = new Float32Array(totalVerts * 3);
  positions.set(basePos);
  const forest = new Float32Array(totalVerts);
  forest.set(baseForest);

  let vCursor = baseVerts;
  const addFringeVert = (x, z) => {
    const vi = vCursor++;
    positions[vi * 3 + 0] = x;
    positions[vi * 3 + 1] = sampleTerrainY(x, z);
    positions[vi * 3 + 2] = z;
    forest[vi] = sampleHorizonForest(baseForest, nGrid, x0, xSpan, z0, zSpan, x, z);
    return vi;
  };

  // Build clockwise inner fringe ring strictly on terrain_hi perimeter (sharing the 4 corner vertices)
  const northInnerIdx = new Array(nSegX + 1);
  const northInnerCoord = new Array(nSegX + 1);
  for (let i = 0; i <= nSegX; i++) {
    const x = -halfX + (i / nSegX) * widthU;
    northInnerIdx[i] = addFringeVert(x, -halfZ);
    northInnerCoord[i] = x;
  }

  const eastInnerIdx = new Array(nSegZ + 1);
  const eastInnerCoord = new Array(nSegZ + 1);
  eastInnerIdx[0] = northInnerIdx[nSegX];
  eastInnerCoord[0] = -halfZ;
  for (let i = 1; i <= nSegZ; i++) {
    const z = -halfZ + (i / nSegZ) * heightU;
    eastInnerIdx[i] = addFringeVert(halfX, z);
    eastInnerCoord[i] = z;
  }

  const southInnerIdx = new Array(nSegX + 1);
  const southInnerCoord = new Array(nSegX + 1);
  southInnerIdx[0] = eastInnerIdx[nSegZ];
  southInnerCoord[0] = halfX;
  for (let i = 1; i <= nSegX; i++) {
    const x = halfX - (i / nSegX) * widthU;
    southInnerIdx[i] = addFringeVert(x, halfZ);
    southInnerCoord[i] = x;
  }

  const westInnerIdx = new Array(nSegZ + 1);
  const westInnerCoord = new Array(nSegZ + 1);
  westInnerIdx[0] = southInnerIdx[nSegX];
  westInnerCoord[0] = halfZ;
  for (let i = 1; i < nSegZ; i++) {
    const z = halfZ - (i / nSegZ) * heightU;
    westInnerIdx[i] = addFringeVert(-halfX, z);
    westInnerCoord[i] = z;
  }
  westInnerIdx[nSegZ] = northInnerIdx[0];
  westInnerCoord[nSegZ] = -halfZ;

  // Outer regular grid quads strictly outside [cMin..cMax] x [rMin..rMax]
  const outerQuads = (nGrid - 1) * (nGrid - 1) - (rMax - rMin) * (cMax - cMin);
  const seamTris = [];

  const northOuterIdx = [];
  const northOuterCoord = [];
  for (let c = cMin; c <= cMax; c++) {
    northOuterIdx.push(rMin * nGrid + c);
    northOuterCoord.push(x0 + c * stepX);
  }
  stitchSeamEdge(northOuterIdx, northOuterCoord, northInnerIdx, northInnerCoord, 1, seamTris);

  const eastOuterIdx = [];
  const eastOuterCoord = [];
  for (let r = rMin; r <= rMax; r++) {
    eastOuterIdx.push(r * nGrid + cMax);
    eastOuterCoord.push(z0 + r * stepZ);
  }
  stitchSeamEdge(eastOuterIdx, eastOuterCoord, eastInnerIdx, eastInnerCoord, 1, seamTris);

  const southOuterIdx = [];
  const southOuterCoord = [];
  for (let c = cMax; c >= cMin; c--) {
    southOuterIdx.push(rMax * nGrid + c);
    southOuterCoord.push(x0 + c * stepX);
  }
  stitchSeamEdge(southOuterIdx, southOuterCoord, southInnerIdx, southInnerCoord, -1, seamTris);

  const westOuterIdx = [];
  const westOuterCoord = [];
  for (let r = rMax; r >= rMin; r--) {
    westOuterIdx.push(r * nGrid + cMin);
    westOuterCoord.push(z0 + r * stepZ);
  }
  stitchSeamEdge(westOuterIdx, westOuterCoord, westInnerIdx, westInnerCoord, -1, seamTris);

  const indices = new Uint16Array(outerQuads * 6 + seamTris.length);
  let cursor = 0;
  for (let r = 0; r < nGrid - 1; r++) {
    const inHoleR = r >= rMin && r < rMax;
    for (let c = 0; c < nGrid - 1; c++) {
      if (inHoleR && c >= cMin && c < cMax) continue;
      const i00 = r * nGrid + c;
      const i10 = (r + 1) * nGrid + c;
      const i11 = (r + 1) * nGrid + c + 1;
      const i01 = r * nGrid + c + 1;
      indices[cursor++] = i00;
      indices[cursor++] = i10;
      indices[cursor++] = i11;
      indices[cursor++] = i00;
      indices[cursor++] = i11;
      indices[cursor++] = i01;
    }
  }
  for (let i = 0; i < seamTris.length; i++) {
    indices[cursor++] = seamTris[i];
  }

  return {
    nGrid,
    nVerts: totalVerts,
    x0,
    x1,
    z0,
    z1,
    yMin,
    yMax,
    yU16,
    positions,
    forest,
    indices: cursor === indices.length ? indices : indices.slice(0, cursor),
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
