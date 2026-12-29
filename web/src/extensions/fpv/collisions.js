import * as THREE from 'three';

const CELL_SIZE = 2.5; // 25 m grid cells in Trostian units
const WORLD_MARGIN_U = 3.0; // soft pushback margin from world edge
const TREE_STRIDE = 6; // [x, baseY, z, r, h, isDecid]
const CAP_STRIDE = 7; // [ax, ay, az, bx, by, bz, r]
const OBB_STRIDE = 9; // [cx, baseY, cz, halfL, halfW, height, cosYaw, sinYaw, kind] (0=gable house, 1=box)

/**
 * Helper to build a CSR spatial grid from an array of cell-index lists.
 */
function buildCsrGrid(cellLists, cellCount) {
  const offsets = new Int32Array(cellCount + 1);
  let total = 0;
  for (let i = 0; i < cellCount; i++) {
    offsets[i] = total;
    const list = cellLists[i];
    if (list) total += list.length;
  }
  offsets[cellCount] = total;
  const indices = new Int32Array(total);
  let cursor = 0;
  for (let i = 0; i < cellCount; i++) {
    const list = cellLists[i];
    if (!list) continue;
    for (let j = 0; j < list.length; j++) {
      indices[cursor++] = list[j];
    }
  }
  return { offsets, indices };
}

/**
 * Builds a lazy, zero-allocation spatial collision resolver covering:
 * - Terrain heightfield + soft world boundary pushback
 * - Evergreen spruce cones & deciduous tree trunks/crowns
 * - Lift pylons, cross-arms, stations, haul/power cables, and moving carriers
 * - Active houses (OBB + gable roof pitch)
 * - Landmarks (Summit radio tower, 12th station platform, snow bridge, monument, cars)
 * - Dynamic skiers, pedestrians, mountain dog, and medic teams
 */
export function createFpvCollisions(ctx) {
  const sampleY = ctx.terrain.sampleY;
  const sampleNormal = ctx.terrain.sampleNormal;
  const bounds = ctx.terrain.bounds || { widthU: 200, heightU: 200, zMinU: -100, zMaxU: 100 };

  const xMin = -bounds.widthU * 0.5;
  const xMax = bounds.widthU * 0.5;
  const zMin = -bounds.heightU * 0.5;
  const zMax = bounds.heightU * 0.5;

  const gridCols = Math.max(1, Math.ceil((xMax - xMin) / CELL_SIZE));
  const gridRows = Math.max(1, Math.ceil((zMax - zMin) / CELL_SIZE));
  const cellCount = gridCols * gridRows;

  function cellX(x) {
    const c = Math.floor((x - xMin) / CELL_SIZE);
    return c < 0 ? 0 : c >= gridCols ? gridCols - 1 : c;
  }
  function cellZ(z) {
    const r = Math.floor((z - zMin) / CELL_SIZE);
    return r < 0 ? 0 : r >= gridRows ? gridRows - 1 : r;
  }

  function pushBoxToCells(cellLists, idx, minX, maxX, minZ, maxZ) {
    const c0 = cellX(minX);
    const c1 = cellX(maxX);
    const r0 = cellZ(minZ);
    const r1 = cellZ(maxZ);
    for (let r = r0; r <= r1; r++) {
      const rowOff = r * gridCols;
      for (let c = c0; c <= c1; c++) {
        const ci = rowOff + c;
        let list = cellLists[ci];
        if (!list) {
          list = [];
          cellLists[ci] = list;
        }
        list.push(idx);
      }
    }
  }

  // ── 1. Index Trees (Spruce + Deciduous) ────────────────────────────────────
  const treeList = [];
  const treeCells = new Array(cellCount);
  const forestCtrl = ctx.world?.forestCtrl;
  if (forestCtrl?.chunks) {
    const decidOn = Boolean(forestCtrl.isDeciduousEnabled?.());
    const pushInstMesh = (mesh, count, isDecid) => {
      if (!mesh || !mesh.instanceMatrix || count <= 0) return;
      const arr = mesh.instanceMatrix.array;
      for (let i = 0; i < count; i++) {
        const off = i * 16;
        const tx = arr[off + 12];
        const ty = arr[off + 13];
        const tz = arr[off + 14];
        const rX = Math.hypot(arr[off], arr[off + 2]);
        const h = arr[off + 5];
        const rZ = Math.hypot(arr[off + 8], arr[off + 10]);
        const rad = 0.5 * (rX + rZ);
        if (rad < 0.02 || h < 0.05) continue;
        const idx = treeList.length / TREE_STRIDE;
        treeList.push(tx, ty, tz, rad, h, isDecid);
        pushBoxToCells(treeCells, idx, tx - rad, tx + rad, tz - rad, tz + rad);
      }
    };
    for (let ci = 0; ci < forestCtrl.chunks.length; ci++) {
      const ch = forestCtrl.chunks[ci];
      if (!ch) continue;
      if (decidOn && ch.decidMesh) {
        pushInstMesh(ch.mesh, ch.evergreenCount ?? ch.count, 0);
        pushInstMesh(ch.decidMesh, ch.deciduousCount ?? 0, 1);
      } else {
        pushInstMesh(ch.mesh, ch.count ?? 0, 0);
      }
    }
  }
  const trees = new Float32Array(treeList);
  const treeGrid = buildCsrGrid(treeCells, cellCount);

  // ── 2. Index Lift Poles, Stations, Cables & Tower Capsules ─────────────────
  const capList = [];
  const capCells = new Array(cellCount);
  const addCapsule = (ax, ay, az, bx, by, bz, r) => {
    const idx = capList.length / CAP_STRIDE;
    capList.push(ax, ay, az, bx, by, bz, r);
    const pad = r + 0.05;
    pushBoxToCells(
      capCells,
      idx,
      Math.min(ax, bx) - pad,
      Math.max(ax, bx) + pad,
      Math.min(az, bz) - pad,
      Math.max(az, bz) + pad
    );
  };

  const liftsCtrl = ctx.world?.getLiftsCtrl?.();
  if (liftsCtrl?.liftPolesById) {
    for (const entries of liftsCtrl.liftPolesById.values()) {
      if (!Array.isArray(entries)) continue;
      for (let i = 0; i < entries.length; i++) {
        const entry = entries[i];
        const segs = entry?.segments;
        if (!Array.isArray(segs)) continue;
        for (let s = 0; s < segs.length; s++) {
          const seg = segs[s];
          if (!seg || seg.length < 3) continue;
          const a = seg[0];
          const b = seg[1];
          const r = Number(seg[2]) || 0.08;
          addCapsule(a[0], a[1], a[2], b[0], b[1], b[2], r);
        }
      }
    }
  }

  const liftSimData = liftsCtrl?.liftSimData || [];
  for (let li = 0; li < liftSimData.length; li++) {
    const ls = liftSimData[li];
    if (!ls) continue;
    const cableR = ls.isChair ? 0.018 : ls.isBabyLift ? 0.015 : 0.02;
    const addCableSamples = (samples) => {
      if (!Array.isArray(samples) || samples.length < 2) return;
      for (let i = 0; i < samples.length - 1; i++) {
        const a = samples[i];
        const b = samples[i + 1];
        if (!a || !b) continue;
        addCapsule(a.x, a.y, a.z, b.x, b.y, b.z, cableR);
      }
    };
    addCableSamples(ls.upCable?.samples);
    addCableSamples(ls.downCable?.samples);
    addCableSamples(ls.powerCable?.samples);
  }

  // Radio tower (tapered steel lattice pyramid)
  const landmarks = ctx.world?.landmarksData || {};
  let radioTower = null;
  if (landmarks.radio_tower?.pos) {
    const rt = landmarks.radio_tower;
    const tx = rt.pos[0];
    const tz = rt.pos[2];
    const ty = sampleY(tx, tz);
    const H = rt.height_u || 5.0;
    const bH = rt.base_half_u || 0.34;
    const tH = 0.09;
    radioTower = { x: tx, baseY: ty, z: tz, height: H, baseHalf: bH, topHalf: tH };
    // Add 4 corner legs as capsules for crisp close-pass & collision detection
    const corners = [
      [-1, -1],
      [1, -1],
      [1, 1],
      [-1, 1],
    ];
    for (let i = 0; i < 4; i++) {
      const [sx, sz] = corners[i];
      addCapsule(
        tx + sx * bH,
        ty,
        tz + sz * bH,
        tx + sx * tH,
        ty + H,
        tz + sz * tH,
        0.04
      );
    }
  }

  const caps = new Float32Array(capList);
  const capGrid = buildCsrGrid(capCells, cellCount);

  // ── 3. Index Houses & Box Landmarks (OBBs) ─────────────────────────────────
  const obbList = [];
  const obbCells = new Array(cellCount);
  const addObb = (cx, baseY, cz, halfL, halfW, height, yawRad, kind = 1) => {
    const cy = Math.cos(yawRad);
    const sy = Math.sin(yawRad);
    const extX = Math.abs(halfL * cy) + Math.abs(halfW * sy);
    const extZ = Math.abs(halfL * sy) + Math.abs(halfW * cy);
    const idx = obbList.length / OBB_STRIDE;
    obbList.push(cx, baseY, cz, halfL, halfW, height, cy, sy, kind);
    pushBoxToCells(obbCells, idx, cx - extX, cx + extX, cz - extZ, cz + extZ);
  };

  const activeHouses = ctx.world?.resolvedHouses?.activeHouses || [];
  for (let i = 0; i < activeHouses.length; i++) {
    const h = activeHouses[i];
    if (!h || !h.pos) continue;
    const baseY = h.pos[1] - 0.1;
    const wallAndRoofH = (h.height || 0.42) + 0.1;
    addObb(h.pos[0], baseY, h.pos[2], (h.length || 0.9) * 0.5, (h.width || 0.6) * 0.5, wallAndRoofH, h.rotation || 0, 0);
  }

  // 12th station boarding platform
  const midSt = landmarks.mid_station;
  if (midSt?.platform_pos || midSt?.board_pos) {
    const p = midSt.platform_pos || midSt.board_pos;
    const py = sampleY(p[0], p[2]);
    addObb(
      p[0],
      py - 0.15,
      p[2],
      (midSt.platform_width_u || 1.0) * 0.5,
      (midSt.platform_depth_u || 0.72) * 0.5,
      0.48 + 0.15,
      0,
      1
    );
  }

  // Wooden snow bridge over spring
  if (landmarks.bridge?.p0 && landmarks.bridge?.p1) {
    const p0 = landmarks.bridge.p0;
    const p1 = landmarks.bridge.p1;
    const cx = 0.5 * (p0[0] + p1[0]);
    const cy = 0.5 * (p0[1] + p1[1]);
    const cz = 0.5 * (p0[2] + p1[2]);
    const dx = p1[0] - p0[0];
    const dz = p1[2] - p0[2];
    const span = Math.hypot(dx, dz);
    if (span > 0.05) {
      const yaw = -Math.atan2(dz, dx);
      addObb(cx, cy - 0.08, cz, span * 0.5, (landmarks.bridge.width_u || 0.3) * 0.5, 0.14, yaw, 1);
    }
  }

  // Arhangelskiy monument
  if (landmarks.arhangelskiy_monument?.pos) {
    const m = landmarks.arhangelskiy_monument;
    const mx = m.pos[0];
    const mz = m.pos[2];
    const my = sampleY(mx, mz);
    addObb(mx, my - 0.05, mz, (m.depth_u || 0.31) * 0.5, (m.width_u || 0.21) * 0.5, (m.height_u || 0.47) + 0.05, m.yaw || 0, 1);
  }

  // Waiting cars
  const isSummer = ctx.environment?.getSeason?.() === 'summer';
  if (Array.isArray(landmarks.cars)) {
    for (let i = 0; i < landmarks.cars.length; i++) {
      const car = landmarks.cars[i];
      if (!car?.pos) continue;
      if (isSummer && car.winter_only) continue;
      const cx = car.pos[0];
      const cz = car.pos[2];
      const cy = sampleY(cx, cz);
      addObb(cx, cy, cz, (car.length_u || 0.44) * 0.5, (car.width_u || 0.19) * 0.5, car.height_u || 0.20, car.yaw || 0, 1);
    }
  }

  const obbs = new Float32Array(obbList);
  const obbGrid = buildCsrGrid(obbCells, cellCount);

  // Pre-allocated scratch vectors (zero per-frame allocations)
  const sTerrNorm = new THREE.Vector3(0, 1, 0);
  const sCarPos = new THREE.Vector3();
  const sCarDir = new THREE.Vector3();
  const sSamplePt = new THREE.Vector3();

  // Deduplication stamp not needed because we keep the deepest penetration & min closestDist

  function considerHit(outResult, pen, nx, ny, nz, kind) {
    if (pen > outResult.penetration) {
      outResult.hit = true;
      outResult.penetration = pen;
      outResult.normal.set(nx, ny, nz);
      outResult.hitKind = kind;
    }
  }

  function testCapsule(px, py, pz, radiusU, ax, ay, az, bx, by, bz, capR, kind, outResult) {
    const abx = bx - ax;
    const aby = by - ay;
    const abz = bz - az;
    const apx = px - ax;
    const apy = py - ay;
    const apz = pz - az;
    const abLenSq = abx * abx + aby * aby + abz * abz;
    let t = abLenSq > 1e-8 ? (apx * abx + apy * aby + apz * abz) / abLenSq : 0;
    if (t < 0) t = 0;
    else if (t > 1) t = 1;

    const cx = ax + abx * t;
    const cy = ay + aby * t;
    const cz = az + abz * t;
    const dx = px - cx;
    const dy = py - cy;
    const dz = pz - cz;
    const distSq = dx * dx + dy * dy + dz * dz;
    const sumR = radiusU + capR;
    const maxTrack = sumR + 0.5;
    if (distSq > maxTrack * maxTrack) return;

    const dist = Math.sqrt(distSq);
    const surfaceDist = dist - capR;
    if (surfaceDist < outResult.closestDistU) {
      outResult.closestDistU = surfaceDist < 0 ? 0 : surfaceDist;
    }
    if (dist < sumR) {
      if (dist > 1e-5) {
        const inv = 1 / dist;
        considerHit(outResult, sumR - dist, dx * inv, dy * inv, dz * inv, kind);
      } else {
        considerHit(outResult, sumR, 0, 1, 0, kind);
      }
    }
  }

  function testSphere(px, py, pz, radiusU, sx, sy, sz, sr, kind, outResult) {
    const dx = px - sx;
    const dy = py - sy;
    const dz = pz - sz;
    const distSq = dx * dx + dy * dy + dz * dz;
    const sumR = radiusU + sr;
    const maxTrack = sumR + 0.5;
    if (distSq > maxTrack * maxTrack) return;
    const dist = Math.sqrt(distSq);
    const surf = dist - sr;
    if (surf < outResult.closestDistU) {
      outResult.closestDistU = surf < 0 ? 0 : surf;
    }
    if (dist < sumR) {
      if (dist > 1e-5) {
        const inv = 1 / dist;
        considerHit(outResult, sumR - dist, dx * inv, dy * inv, dz * inv, kind);
      } else {
        considerHit(outResult, sumR, 0, 1, 0, kind);
      }
    }
  }

  function testObb(px, py, pz, radiusU, baseIdx, outResult) {
    const cx = obbs[baseIdx];
    const baseY = obbs[baseIdx + 1];
    const cz = obbs[baseIdx + 2];
    const halfL = obbs[baseIdx + 3];
    const halfW = obbs[baseIdx + 4];
    const height = obbs[baseIdx + 5];
    const cosY = obbs[baseIdx + 6];
    const sinY = obbs[baseIdx + 7];
    const kindCode = obbs[baseIdx + 8];

    // Quick vertical reject
    if (py - radiusU > baseY + height + 0.5 || py + radiusU < baseY - 0.5) return;

    const rx = px - cx;
    const rz = pz - cz;
    // Transform into house-local frame (inverse rotation by yaw)
    const lx = rx * cosY - rz * sinY;
    const lz = rx * sinY + rz * cosY;

    // For gable roof houses (kindCode === 0), slightly taper top 30% width
    let effHalfW = halfW;
    if (kindCode === 0) {
      const eaveY = baseY + height * 0.65;
      if (py > eaveY) {
        const roofT = Math.min(1, (py - eaveY) / Math.max(0.05, height * 0.35));
        effHalfW = halfW * (1 - 0.72 * roofT);
      }
    }

    const clX = lx < -halfL ? -halfL : lx > halfL ? halfL : lx;
    const clZ = lz < -effHalfW ? -effHalfW : lz > effHalfW ? effHalfW : lz;
    const topY = baseY + height;
    const clY = py < baseY ? baseY : py > topY ? topY : py;

    const dlx = lx - clX;
    const dly = py - clY;
    const dlz = lz - clZ;
    const distSq = dlx * dlx + dly * dly + dlz * dlz;
    const maxTrack = radiusU + 0.5;
    if (distSq > maxTrack * maxTrack) return;

    const label = kindCode === 0 ? 'house' : 'structure';
    if (distSq > 1e-8) {
      const dist = Math.sqrt(distSq);
      if (dist < outResult.closestDistU) outResult.closestDistU = dist;
      if (dist < radiusU) {
        const inv = 1 / dist;
        const nlx = dlx * inv;
        const nly = dly * inv;
        const nlz = dlz * inv;
        // Rotate normal back to world frame
        const nwx = nlx * cosY + nlz * sinY;
        const nwz = -nlx * sinY + nlz * cosY;
        considerHit(outResult, radiusU - dist, nwx, nly, nwz, label);
      }
    } else {
      // Inside box: push out toward nearest face
      outResult.closestDistU = 0;
      const penX = halfL - Math.abs(lx);
      const penZ = effHalfW - Math.abs(lz);
      const penY = topY - py;
      if (penY <= penX && penY <= penZ) {
        considerHit(outResult, penY + radiusU, 0, 1, 0, label);
      } else if (penX <= penZ) {
        const s = lx >= 0 ? 1 : -1;
        considerHit(outResult, penX + radiusU, s * cosY, 0, -s * sinY, label);
      } else {
        const s = lz >= 0 ? 1 : -1;
        considerHit(outResult, penZ + radiusU, s * sinY, 0, s * cosY, label);
      }
    }
  }

  function testPoint(px, py, pz, radiusU, outResult) {
    // 1. Terrain heightfield
    const gy = sampleY(px, pz);
    if (py < outResult.groundY || outResult.groundY === 0) {
      outResult.groundY = gy;
    }
    const agl = py - gy;
    if (agl < outResult.closestDistU) {
      outResult.closestDistU = agl < 0 ? 0 : agl;
    }
    if (py - radiusU < gy) {
      sampleNormal(px, pz, sTerrNorm);
      considerHit(outResult, gy - (py - radiusU), sTerrNorm.x, sTerrNorm.y, sTerrNorm.z, 'terrain');
    }

    // 2. Soft world boundary wall
    const minBX = xMin + WORLD_MARGIN_U;
    const maxBX = xMax - WORLD_MARGIN_U;
    const minBZ = zMin + WORLD_MARGIN_U;
    const maxBZ = zMax - WORLD_MARGIN_U;
    if (px < minBX) considerHit(outResult, minBX - px, 1, 0, 0, 'boundary');
    else if (px > maxBX) considerHit(outResult, px - maxBX, -1, 0, 0, 'boundary');
    if (pz < minBZ) considerHit(outResult, minBZ - pz, 0, 0, 1, 'boundary');
    else if (pz > maxBZ) considerHit(outResult, pz - maxBZ, 0, 0, -1, 'boundary');

    const ci = cellZ(pz) * gridCols + cellX(px);

    // 3. Trees in spatial cell
    const tStart = treeGrid.offsets[ci];
    const tEnd = treeGrid.offsets[ci + 1];
    for (let k = tStart; k < tEnd; k++) {
      const bi = treeGrid.indices[k] * TREE_STRIDE;
      const tx = trees[bi];
      const baseY = trees[bi + 1];
      const tz = trees[bi + 2];
      const r = trees[bi + 3];
      const h = trees[bi + 4];
      const isDecid = trees[bi + 5];

      const topY = baseY + h;
      if (py - radiusU > topY + 0.4 || py + radiusU < baseY - 0.1) continue;

      const dx = px - tx;
      const dz = pz - tz;
      const hDistSq = dx * dx + dz * dz;
      const maxR = r + radiusU + 0.5;
      if (hDistSq > maxR * maxR) continue;

      const hDist = Math.sqrt(hDistSq);
      let treeRAtY = 0;
      if (isDecid === 0) {
        // Tapered spruce cone + solid inner trunk core
        const relY = py - baseY;
        const fracY = relY < 0 ? 0 : relY > h ? 1 : relY / h;
        const coneR = r * 0.90 * (1 - fracY * 0.92);
        const trunkR = fracY < 0.85 ? Math.max(0.025, r * 0.14) : 0;
        treeRAtY = coneR > trunkR ? coneR : trunkR;
      } else {
        // Deciduous trunk cylinder + ellipsoidal crown
        const relY = py - baseY;
        const crownCY = h * 0.62;
        const crownRY = Math.max(0.08, h * 0.42);
        const dyNorm = (relY - crownCY) / crownRY;
        let crownR = 0;
        if (Math.abs(dyNorm) < 1.0) {
          crownR = r * 0.84 * Math.sqrt(1 - dyNorm * dyNorm);
        }
        const trunkR = relY >= 0 && relY < h * 0.52 ? 0.036 : 0;
        treeRAtY = crownR > trunkR ? crownR : trunkR;
      }

      if (treeRAtY <= 0.005) continue;
      // Vertical clamp above treetop
      const dyTop = py - topY;
      const surfDist = dyTop > 0 ? Math.hypot(Math.max(0, hDist - treeRAtY), dyTop) : hDist - treeRAtY;
      if (surfDist < outResult.closestDistU) {
        outResult.closestDistU = surfDist < 0 ? 0 : surfDist;
      }
      if (py <= topY + radiusU && hDist < treeRAtY + radiusU) {
        const pen = treeRAtY + radiusU - hDist;
        if (dyTop > 0 && dyTop < radiusU && hDist < treeRAtY * 0.6) {
          considerHit(outResult, radiusU - dyTop, 0, 1, 0, 'tree');
        } else if (hDist > 1e-4) {
          const inv = 1 / hDist;
          considerHit(outResult, pen, dx * inv, 0.14, dz * inv, 'tree');
        } else {
          considerHit(outResult, pen, 1, 0.15, 0, 'tree');
        }
      }
    }

    // 4. Static capsules (lift poles, cross-arms, stations, cables, radio tower legs)
    const cStart = capGrid.offsets[ci];
    const cEnd = capGrid.offsets[ci + 1];
    for (let k = cStart; k < cEnd; k++) {
      const bi = capGrid.indices[k] * CAP_STRIDE;
      testCapsule(
        px, py, pz, radiusU,
        caps[bi], caps[bi + 1], caps[bi + 2],
        caps[bi + 3], caps[bi + 4], caps[bi + 5],
        caps[bi + 6],
        'pole',
        outResult
      );
    }

    // 5. Radio tower central solid lattice core
    if (radioTower) {
      const rt = radioTower;
      const relY = py - rt.baseY;
      if (relY >= -radiusU && relY <= rt.height + radiusU) {
        const t = relY < 0 ? 0 : relY > rt.height ? 1 : relY / rt.height;
        const half = rt.baseHalf + (rt.topHalf - rt.baseHalf) * t;
        const dx = px - rt.x;
        const dz = pz - rt.z;
        const maxD = Math.max(Math.abs(dx), Math.abs(dz));
        const surf = maxD - half;
        if (surf < outResult.closestDistU) {
          outResult.closestDistU = surf < 0 ? 0 : surf;
        }
        if (maxD < half + radiusU) {
          const len = Math.hypot(dx, dz) || 1;
          considerHit(outResult, half + radiusU - maxD, dx / len, 0.05, dz / len, 'tower');
        }
      }
    }

    // 6. Houses & landmark OBBs
    const oStart = obbGrid.offsets[ci];
    const oEnd = obbGrid.offsets[ci + 1];
    for (let k = oStart; k < oEnd; k++) {
      testObb(px, py, pz, radiusU, obbGrid.indices[k] * OBB_STRIDE, outResult);
    }

    // 7. Dynamic lift carriers (chairs / T-bars) for nearby lifts only
    if (liftsCtrl && liftSimData.length > 0) {
      for (let li = 0; li < liftSimData.length; li++) {
        const ls = liftSimData[li];
        if (!ls || !ls.bounds || !Array.isArray(ls.carriers) || ls.carriers.length === 0) continue;
        const b = ls.bounds;
        if (
          px < b.min.x - 2.5 || px > b.max.x + 2.5 ||
          pz < b.min.z - 2.5 || pz > b.max.z + 2.5
        ) {
          continue;
        }
        const carR = ls.isChair ? 0.095 : 0.048;
        const carriers = ls.carriers;
        for (let ci2 = 0; ci2 < carriers.length; ci2++) {
          const car = carriers[ci2];
          liftsCtrl.getCarrierPoseInto(ls, car, sCarPos, sCarDir);
          testSphere(px, py, pz, radiusU, sCarPos.x, sCarPos.y - (ls.isChair ? 0.14 : 0.06), sCarPos.z, carR, 'carrier', outResult);
        }
      }
    }

    // 8. Dynamic skiers & pedestrians
    const skiersCtrl = ctx.sim?.getSkiersCtrl?.();
    const people = skiersCtrl?.getActivePeople?.();
    if (Array.isArray(people)) {
      for (let i = 0; i < people.length; i++) {
        const sk = people[i];
        if (!sk || !sk.posInitialized || sk.isGhost || !sk.pos) continue;
        const sx = sk.pos.x;
        const sz = sk.pos.z;
        const dx = px - sx;
        const dz = pz - sz;
        if (dx * dx + dz * dz > 0.25) continue; // fast 5m reject
        const sy = sk.pos.y;
        testCapsule(px, py, pz, radiusU, sx, sy + 0.02, sz, sx, sy + 0.175, sz, 0.045, 'skier', outResult);
      }
    }

    // 9. Dynamic mountain dog
    const dogCtrl = ctx.sim?.getDogCtrl?.();
    if (dogCtrl?.pos) {
      const dp = dogCtrl.pos;
      const dx = px - dp.x;
      const dz = pz - dp.z;
      if (dx * dx + dz * dz <= 0.25) {
        testSphere(px, py, pz, radiusU, dp.x, dp.y + 0.045, dp.z, 0.05, 'dog', outResult);
      }
    }

    // 10. Dynamic medics & stretcher
    const medicsCtrl = ctx.sim?.getMedicsCtrl?.();
    const teams = medicsCtrl?.getActiveTeams?.();
    if (Array.isArray(teams)) {
      for (let i = 0; i < teams.length; i++) {
        const tm = teams[i];
        if (!tm) continue;
        if (tm.lead?.pos) {
          const lp = tm.lead.pos;
          testCapsule(px, py, pz, radiusU, lp.x, lp.y + 0.02, lp.z, lp.x, lp.y + 0.18, lp.z, 0.048, 'medic', outResult);
        }
        if (tm.rear?.pos) {
          const rp = tm.rear.pos;
          testCapsule(px, py, pz, radiusU, rp.x, rp.y + 0.02, rp.z, rp.x, rp.y + 0.18, rp.z, 0.048, 'medic', outResult);
        }
        if (tm.hasPatient && tm.lead?.pos && tm.rear?.pos) {
          const mx = 0.5 * (tm.lead.pos.x + tm.rear.pos.x);
          const my = 0.5 * (tm.lead.pos.y + tm.rear.pos.y) + 0.08;
          const mz = 0.5 * (tm.lead.pos.z + tm.rear.pos.z);
          testSphere(px, py, pz, radiusU, mx, my, mz, 0.075, 'medic', outResult);
        }
      }
    }
  }

  function resolveSweep(prevPosU, nextPosU, radiusU, outResult) {
    outResult.hit = false;
    outResult.penetration = 0;
    outResult.normal.set(0, 1, 0);
    outResult.hitKind = '';
    outResult.closestDistU = 99;
    outResult.groundY = sampleY(nextPosU.x, nextPosU.z);

    const dx = nextPosU.x - prevPosU.x;
    const dy = nextPosU.y - prevPosU.y;
    const dz = nextPosU.z - prevPosU.z;
    const segLen = Math.hypot(dx, dy, dz);

    // Sub-sample swept segment so high-speed flight cannot tunnel through thin poles/cables
    if (segLen > radiusU * 0.9) {
      const steps = Math.min(4, Math.ceil(segLen / (radiusU * 0.9)));
      for (let s = 1; s <= steps; s++) {
        const t = s / steps;
        sSamplePt.set(prevPosU.x + dx * t, prevPosU.y + dy * t, prevPosU.z + dz * t);
        testPoint(sSamplePt.x, sSamplePt.y, sSamplePt.z, radiusU, outResult);
        if (outResult.hit) break;
      }
    } else {
      testPoint(nextPosU.x, nextPosU.y, nextPosU.z, radiusU, outResult);
    }

    // Re-normalize accumulated normal if hit
    if (outResult.hit) {
      const nl = outResult.normal.length();
      if (nl > 1e-6) outResult.normal.multiplyScalar(1 / nl);
      else outResult.normal.set(0, 1, 0);
    }
    return outResult;
  }

  function dispose() {
    // Typed arrays are GC'd cleanly when extension unmounts
  }

  return {
    resolveSweep,
    sampleTerrainY: sampleY,
    dispose,
    stats: {
      trees: trees.length / TREE_STRIDE,
      capsules: caps.length / CAP_STRIDE,
      obbs: obbs.length / OBB_STRIDE,
    },
  };
}
