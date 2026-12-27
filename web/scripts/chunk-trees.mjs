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

function frac(v) {
  return v - Math.floor(v);
}

const CLEAR_BY_CLASS_U = {
  major: 0.42, // ~8.4 m clear corridor between tree crowns on major trails
  narrow: 0.20, // ~4.0 m narrow clear glade on thin/narrow trails
};

function computeTreeGroundRadius(x, z, h, r, seed) {
  const hRand = frac(Math.sin(x * 12.9898 + z * 78.233 + seed * 37.719) * 43758.5453);
  const wRand = frac(Math.sin(x * 39.3467 + z * 11.135 + seed * 83.155) * 24634.6345);
  const hVar = h * (0.70 + hRand * 0.62) + 0.08;
  const rVar = r * (0.72 + wRand * 0.58);
  return rVar * Math.max(0, 1.0 - 0.16 / Math.max(0.1, 0.72 * hVar));
}

function buildGreenLiftTreeFilter(liftsPath) {
  if (!fs.existsSync(liftsPath)) return () => false;
  const lifts = JSON.parse(fs.readFileSync(liftsPath, 'utf8'));
  const greenLift = lifts.find((l) => l.style === 'tilted_green');
  if (!greenLift || !greenLift.pylons || greenLift.pylons.length < 2) return () => false;

  const segs = [];
  let minX = Infinity;
  let maxX = -Infinity;
  let minZ = Infinity;
  let maxZ = -Infinity;
  const pylons = greenLift.pylons;
  for (let i = 0; i < pylons.length - 1; i++) {
    const ax = pylons[i].pos[0];
    const az = pylons[i].pos[2];
    const bx = pylons[i + 1].pos[0];
    const bz = pylons[i + 1].pos[2];
    const dx = bx - ax;
    const dz = bz - az;
    const sl = Math.hypot(dx, dz) || 1;
    const ux = dx / sl;
    const uz = dz / sl;
    segs.push({ ax, az, ux, uz, rx: -uz, rz: ux, sl });
    minX = Math.min(minX, ax, bx);
    maxX = Math.max(maxX, ax, bx);
    minZ = Math.min(minZ, az, bz);
    maxZ = Math.max(maxZ, az, bz);
  }
  minX -= 3.0;
  maxX += 3.0;
  minZ -= 3.0;
  maxZ += 3.0;

  return (x, z, rGnd) => {
    if (x < minX || x > maxX || z < minZ || z > maxZ) return false;
    let bestD2 = Infinity;
    let bestRight = 0;
    for (let k = 0; k < segs.length; k++) {
      const s = segs[k];
      let p = (x - s.ax) * s.ux + (z - s.az) * s.uz;
      if (k === 0) p = clamp(p, -1.2, s.sl);
      else if (k === segs.length - 1) p = clamp(p, 0, s.sl + 1.0);
      else p = clamp(p, 0, s.sl);
      const px = s.ax + p * s.ux;
      const pz = s.az + p * s.uz;
      const d2 = (x - px) * (x - px) + (z - pz) * (z - pz);
      if (d2 < bestD2) {
        bestD2 = d2;
        bestRight = (x - px) * s.rx + (z - pz) * s.rz;
      }
    }
    const dCl = Math.sqrt(bestD2);
    // Remove only trees strictly south of shifted Blue Lift 1 encroaching on the Green Lift corridor
    return bestRight < 0.70 && dCl < rGnd + 0.55;
  };
}

/**
 * Clear trees encroaching along groomed fused map trails (beginner, intermediate, pro),
 * scaling clearing width by path thickness (`major` vs `narrow`/`thin`) and skipping `freeride`.
 */
function buildMapPathTreeFilter(routesPath) {
  if (!fs.existsSync(routesPath)) return () => false;
  const routesData = JSON.parse(fs.readFileSync(routesPath, 'utf8'));
  const trailCats = new Set(['beginner', 'intermediate', 'pro']);
  const entries = [];

  for (const f of routesData.features || []) {
    if (!trailCats.has(f.category)) continue;
    if (f.geometry_type !== 'LineString' || !Array.isArray(f.coords) || f.coords.length < 2) continue;

    const isNarrow = f.lineClass === 'narrow' || Boolean(f.thin);
    const clearU = isNarrow ? CLEAR_BY_CLASS_U.narrow : CLEAR_BY_CLASS_U.major;
    const padU = clearU + 0.95;

    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    const segs = [];
    for (let i = 0; i < f.coords.length - 1; i++) {
      const a = f.coords[i];
      const b = f.coords[i + 1];
      const dx = b[0] - a[0];
      const dz = b[2] - a[2];
      const ab2 = Math.max(dx * dx + dz * dz, 1e-8);
      segs.push({ ax: a[0], az: a[2], dx, dz, invAb2: 1.0 / ab2 });
      if (a[0] < minX) minX = a[0];
      if (b[0] < minX) minX = b[0];
      if (a[0] > maxX) maxX = a[0];
      if (b[0] > maxX) maxX = b[0];
      if (a[2] < minZ) minZ = a[2];
      if (b[2] < minZ) minZ = b[2];
      if (a[2] > maxZ) maxZ = a[2];
      if (b[2] > maxZ) maxZ = b[2];
    }
    entries.push({
      minX: minX - padU,
      maxX: maxX + padU,
      minZ: minZ - padU,
      maxZ: maxZ + padU,
      clearU,
      segs,
    });
  }

  return (x, z, rGnd) => {
    for (let e = 0; e < entries.length; e++) {
      const ent = entries[e];
      if (x < ent.minX || x > ent.maxX || z < ent.minZ || z > ent.maxZ) continue;
      const lim = rGnd + ent.clearU;
      const lim2 = lim * lim;
      const segs = ent.segs;
      for (let k = 0; k < segs.length; k++) {
        const s = segs[k];
        let t = ((x - s.ax) * s.dx + (z - s.az) * s.dz) * s.invAb2;
        if (t < 0) t = 0;
        else if (t > 1) t = 1;
        const rx = x - (s.ax + t * s.dx);
        const rz = z - (s.az + t * s.dz);
        if (rx * rx + rz * rz < lim2) return true;
      }
    }
    return false;
  };
}

function pointInPolygonXZ(x, z, poly) {
  let inside = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0];
    const zi = poly[i][1];
    const xj = poly[j][0];
    const zj = poly[j][1];
    const intersect = zi > z !== zj > z && x < ((xj - xi) * (z - zi)) / (zj - zi + 1e-12) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/**
 * Filter trees removed declaratively via web/assets_src/trees/manual_tree_edits.json
 * (remove_corridors and remove_zones). Keeps base_trees_u16.bin pristine.
 */
function buildManualTreeFilter(editsPath) {
  if (!fs.existsSync(editsPath)) return () => false;
  const edits = JSON.parse(fs.readFileSync(editsPath, 'utf8'));

  const removePoints = [];
  for (const g of edits.remove_points || []) {
    const r = Number(g.radius_u || 0.25);
    const r2 = r * r;
    for (const pt of g.coords_xz || []) {
      if (!Array.isArray(pt) || pt.length < 2) continue;
      removePoints.push({ x: Number(pt[0]), z: Number(pt[1]), r2 });
    }
  }

  const corridors = [];
  for (const c of edits.remove_corridors || []) {
    const pts = c.coords_xz;
    if (!Array.isArray(pts) || pts.length < 2) continue;
    const clearU = Number(c.clear_u || 0);
    const padU = clearU + 0.95;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    const segs = [];
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i];
      const b = pts[i + 1];
      const dx = b[0] - a[0];
      const dz = b[1] - a[1];
      const ab2 = Math.max(dx * dx + dz * dz, 1e-8);
      segs.push({ ax: a[0], az: a[1], dx, dz, invAb2: 1.0 / ab2 });
      if (a[0] < minX) minX = a[0];
      if (b[0] < minX) minX = b[0];
      if (a[0] > maxX) maxX = a[0];
      if (b[0] > maxX) maxX = b[0];
      if (a[1] < minZ) minZ = a[1];
      if (b[1] < minZ) minZ = b[1];
      if (a[1] > maxZ) maxZ = a[1];
      if (b[1] > maxZ) maxZ = b[1];
    }
    corridors.push({
      minX: minX - padU,
      maxX: maxX + padU,
      minZ: minZ - padU,
      maxZ: maxZ + padU,
      clearU,
      segs,
    });
  }

  const zones = [];
  for (const z of edits.remove_zones || []) {
    const poly = z.polygon_xz;
    if (!Array.isArray(poly) || poly.length < 3) continue;
    const marginU = Number(z.margin_u || 0);
    const padU = marginU > 0 ? marginU + 0.95 : 0;
    let minX = Infinity;
    let maxX = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;
    const segs = [];
    for (let i = 0; i < poly.length; i++) {
      const a = poly[i];
      const b = poly[(i + 1) % poly.length];
      if (a[0] < minX) minX = a[0];
      if (a[0] > maxX) maxX = a[0];
      if (a[1] < minZ) minZ = a[1];
      if (a[1] > maxZ) maxZ = a[1];
      if (marginU > 0) {
        const dx = b[0] - a[0];
        const dz = b[1] - a[1];
        const ab2 = Math.max(dx * dx + dz * dz, 1e-8);
        segs.push({ ax: a[0], az: a[1], dx, dz, invAb2: 1.0 / ab2 });
      }
    }
    zones.push({
      minX: minX - padU,
      maxX: maxX + padU,
      minZ: minZ - padU,
      maxZ: maxZ + padU,
      marginU,
      poly,
      segs,
    });
  }

  if (removePoints.length === 0 && corridors.length === 0 && zones.length === 0) return () => false;

  return (x, z, rGnd) => {
    for (let i = 0; i < removePoints.length; i++) {
      const p = removePoints[i];
      const dx = x - p.x;
      const dz = z - p.z;
      if (dx * dx + dz * dz <= p.r2) return true;
    }
    for (let i = 0; i < corridors.length; i++) {
      const ent = corridors[i];
      if (x < ent.minX || x > ent.maxX || z < ent.minZ || z > ent.maxZ) continue;
      const lim = rGnd + ent.clearU;
      const lim2 = lim * lim;
      const segs = ent.segs;
      for (let k = 0; k < segs.length; k++) {
        const s = segs[k];
        let t = ((x - s.ax) * s.dx + (z - s.az) * s.dz) * s.invAb2;
        if (t < 0) t = 0;
        else if (t > 1) t = 1;
        const rx = x - (s.ax + t * s.dx);
        const rz = z - (s.az + t * s.dz);
        if (rx * rx + rz * rz < lim2) return true;
      }
    }
    for (let i = 0; i < zones.length; i++) {
      const ent = zones[i];
      if (x < ent.minX || x > ent.maxX || z < ent.minZ || z > ent.maxZ) continue;
      if (pointInPolygonXZ(x, z, ent.poly)) return true;
      if (ent.marginU > 0) {
        const lim = rGnd + ent.marginU;
        const lim2 = lim * lim;
        const segs = ent.segs;
        for (let k = 0; k < segs.length; k++) {
          const s = segs[k];
          let t = ((x - s.ax) * s.dx + (z - s.az) * s.dz) * s.invAb2;
          if (t < 0) t = 0;
          else if (t > 1) t = 1;
          const rx = x - (s.ax + t * s.dx);
          const rz = z - (s.az + t * s.dz);
          if (rx * rx + rz * rz < lim2) return true;
        }
      }
    }
    return false;
  };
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

  const baseCountOrig = baseInfo.count;
  const extraCountOrig = extraInfo.count;

  const baseF32 = dequantizeLayer(baseU16, baseCountOrig, baseInfo.ranges);
  const extraF32 = dequantizeLayer(extraU16, extraCountOrig, extraInfo.ranges);

  const shouldFilterGreenLift = buildGreenLiftTreeFilter(path.join(OUT_DIR, 'lifts_sim.json'));
  const shouldFilterMapPath = buildMapPathTreeFilter(path.join(OUT_DIR, 'paths__fused', 'routes.json'));
  const stagedEditsPath = path.join(SRC_DIR, 'manual_tree_edits.json');
  const fallbackEditsPath = path.resolve(WEB_DIR, '..', 'config', 'Trostian', 'tree_edits.json');
  const shouldFilterManual = buildManualTreeFilter(
    fs.existsSync(stagedEditsPath) ? stagedEditsPath : fallbackEditsPath
  );

  const buckets = Array.from({ length: GRID_COLS * GRID_ROWS }, (_, idx) => ({
    gx: idx % GRID_COLS,
    gz: Math.floor(idx / GRID_COLS),
    baseIndices: [],
    extraIndices: [],
  }));

  let filteredBase = 0;
  let filteredExtra = 0;
  let pathClearedCount = 0;
  let manualClearedCount = 0;
  const assignBucket = (arr, count, isExtra) => {
    for (let i = 0; i < count; i++) {
      const b = i * 6;
      const x = arr[b + 0];
      const z = arr[b + 2];
      const h = arr[b + 3];
      const r = arr[b + 4];
      const seed = arr[b + 5];
      const rGnd = computeTreeGroundRadius(x, z, h, r, seed);
      const hitLift = shouldFilterGreenLift(x, z, rGnd);
      const hitPath = !hitLift && shouldFilterMapPath(x, z, rGnd);
      const hitManual = !hitLift && !hitPath && shouldFilterManual(x, z, rGnd);
      if (hitLift || hitPath || hitManual) {
        if (hitPath) pathClearedCount += 1;
        if (hitManual) manualClearedCount += 1;
        if (isExtra) filteredExtra += 1;
        else filteredBase += 1;
        continue;
      }
      const gx = clamp(Math.floor((x + halfW) / cellW), 0, GRID_COLS - 1);
      const gz = clamp(Math.floor((z + halfH) / cellH), 0, GRID_ROWS - 1);
      const bucket = buckets[gz * GRID_COLS + gx];
      if (isExtra) bucket.extraIndices.push(i);
      else bucket.baseIndices.push(i);
    }
  };

  assignBucket(baseF32, baseCountOrig, false);
  assignBucket(extraF32, extraCountOrig, true);

  const baseCountTotal = baseCountOrig - filteredBase;
  const extraCountTotal = extraCountOrig - filteredExtra;
  const totalTrees = baseCountTotal + extraCountTotal;

  // Unified 6-channel [min, max] ranges across all kept trees (base + extra)
  const unifiedRanges = Array.from({ length: 6 }, () => [Infinity, -Infinity]);
  const updateRangesFromIndices = (arr, indices) => {
    for (let j = 0; j < indices.length; j++) {
      const b = indices[j] * 6;
      for (let k = 0; k < 6; k++) {
        const v = arr[b + k];
        if (v < unifiedRanges[k][0]) unifiedRanges[k][0] = v;
        if (v > unifiedRanges[k][1]) unifiedRanges[k][1] = v;
      }
    }
  };
  for (const bucket of buckets) {
    updateRangesFromIndices(baseF32, bucket.baseIndices);
    updateRangesFromIndices(extraF32, bucket.extraIndices);
  }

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
      `base=${baseCountTotal.toLocaleString()} (-${filteredBase}) + extra=${extraCountTotal.toLocaleString()} (-${filteredExtra}, pathCleared=${pathClearedCount}, manualCleared=${manualClearedCount}) = ` +
      `${totalTrees.toLocaleString()} trees (${kb} KB)`
  );
}

main();
