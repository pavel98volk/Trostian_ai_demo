import * as THREE from 'three';

const BLEND_WEIGHTS = [0.78, 0.45, 0.18];

/**
 * Builds oriented bounding box (OBB) colliders for all active houses,
 * including the annex wing on `inverted_station` buildings.
 */
export function buildHutColliders(houses) {
  const hutColliders = [];
  for (const h of houses || []) {
    const yaw = h.rotation || 0;
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const halfL = h.length * 0.5 + 0.24;
    const halfW = h.width * 0.5 + 0.24;
    const boundR = Math.hypot(halfL, halfW);
    hutColliders.push({
      x: h.pos[0],
      z: h.pos[2],
      cos,
      sin,
      halfL,
      halfW,
      boundR,
      minX: h.pos[0] - boundR,
      maxX: h.pos[0] + boundR,
      minZ: h.pos[2] - boundR,
      maxZ: h.pos[2] + boundR,
    });
    if (h.geometry === 'inverted_station') {
      const ax = h.length * 0.48 + 0.23 - 0.03;
      const az = -h.width * 0.08;
      const wx = h.pos[0] + ax * cos + az * sin;
      const wz = h.pos[2] - ax * sin + az * cos;
      const aHalfL = 0.23 + 0.22;
      const aHalfW = h.width * 0.36 + 0.22;
      const aBoundR = Math.hypot(aHalfL, aHalfW);
      hutColliders.push({
        x: wx,
        z: wz,
        cos,
        sin,
        halfL: aHalfL,
        halfW: aHalfW,
        boundR: aBoundR,
        minX: wx - aBoundR,
        maxX: wx + aBoundR,
        minZ: wz - aBoundR,
        maxZ: wz + aBoundR,
      });
    }
  }
  return hutColliders;
}

/**
 * Pushes a world position out of any overlapping house OBB collider.
 * Zero allocations.
 */
export function pushOutOfHuts(pos, hutColliders) {
  for (let i = 0; i < hutColliders.length; i++) {
    const hc = hutColliders[i];
    if (pos.x < hc.minX || pos.x > hc.maxX || pos.z < hc.minZ || pos.z > hc.maxZ) continue;
    const dx = pos.x - hc.x;
    const dz = pos.z - hc.z;
    const lx = dx * hc.cos - dz * hc.sin;
    const lz = dx * hc.sin + dz * hc.cos;
    const penX = hc.halfL - Math.abs(lx);
    const penZ = hc.halfW - Math.abs(lz);
    if (penX > 0 && penZ > 0) {
      let newLx = lx;
      let newLz = lz;
      if (penX < penZ) {
        newLx = lx >= 0 ? hc.halfL : -hc.halfL;
      } else {
        newLz = lz >= 0 ? hc.halfW : -hc.halfW;
      }
      pos.x = hc.x + newLx * hc.cos + newLz * hc.sin;
      pos.z = hc.z - newLx * hc.sin + newLz * hc.cos;
    }
  }
}

/**
 * Moves `pos` toward `(targetX, targetZ)` by up to `stepDist`, sliding tangentially
 * along the blocking face of any house OBB collider so queued skiers never stall.
 * Zero allocations.
 */
export function stepTowardClearOfHuts(pos, targetX, targetZ, stepDist, hutColliders) {
  const prevX = pos.x;
  const prevZ = pos.z;
  const dx = targetX - prevX;
  const dz = targetZ - prevZ;
  const dist = Math.hypot(dx, dz);
  if (dist <= 1e-6 || stepDist <= 0) return;

  const moveDist = Math.min(dist, stepDist);
  const dirX = dx / dist;
  const dirZ = dz / dist;
  const probeX = prevX + dirX * moveDist;
  const probeZ = prevZ + dirZ * moveDist;

  pos.x = probeX;
  pos.z = probeZ;
  pushOutOfHuts(pos, hutColliders);

  const prog = (pos.x - prevX) * dirX + (pos.z - prevZ) * dirZ;
  if (prog >= moveDist * 0.35) return;

  // Find the hut collider penetrated by the straight probe
  let blockingHc = null;
  let bestPen = -1;
  for (let i = 0; i < hutColliders.length; i++) {
    const hc = hutColliders[i];
    if (probeX < hc.minX || probeX > hc.maxX || probeZ < hc.minZ || probeZ > hc.maxZ) continue;
    const pdx = probeX - hc.x;
    const pdz = probeZ - hc.z;
    const plx = pdx * hc.cos - pdz * hc.sin;
    const plz = pdx * hc.sin + pdz * hc.cos;
    const penX = hc.halfL - Math.abs(plx);
    const penZ = hc.halfW - Math.abs(plz);
    if (penX > 0 && penZ > 0) {
      const pen = Math.min(penX, penZ);
      if (pen > bestPen) {
        bestPen = pen;
        blockingHc = hc;
      }
    }
  }
  if (!blockingHc) return;

  const hc = blockingHc;
  const odx = prevX - hc.x;
  const odz = prevZ - hc.z;
  const lx = odx * hc.cos - odz * hc.sin;
  const lz = odx * hc.sin + odz * hc.cos;
  const tdx = targetX - hc.x;
  const tdz = targetZ - hc.z;
  const tlx = tdx * hc.cos - tdz * hc.sin;
  const tlz = tdx * hc.sin + tdz * hc.cos;

  const penPrevX = hc.halfL - Math.abs(lx);
  const penPrevZ = hc.halfW - Math.abs(lz);
  const absRatioX = Math.abs(lx) / Math.max(hc.halfL, 1e-4);
  const absRatioZ = Math.abs(lz) / Math.max(hc.halfW, 1e-4);

  let newLx = lx;
  let newLz = lz;
  if (penPrevX < penPrevZ || absRatioX >= absRatioZ) {
    // Blocked on an ±X face: slide along local Z toward target's Z side
    const slideSign = Math.abs(tlz - lz) > 1e-4 ? (tlz >= lz ? 1 : -1) : (lz >= 0 ? 1 : -1);
    const faceSign = lx >= 0 ? 1 : -1;
    newLx = faceSign * (hc.halfL + 0.015);
    newLz = lz + slideSign * moveDist;
  } else {
    // Blocked on a ±Z face: slide along local X toward target's X side
    const slideSign = Math.abs(tlx - lx) > 1e-4 ? (tlx >= lx ? 1 : -1) : (lx >= 0 ? 1 : -1);
    const faceSign = lz >= 0 ? 1 : -1;
    newLx = lx + slideSign * moveDist;
    newLz = faceSign * (hc.halfW + 0.015);
  }

  pos.x = hc.x + newLx * hc.cos + newLz * hc.sin;
  pos.z = hc.z - newLx * hc.sin + newLz * hc.cos;
  pushOutOfHuts(pos, hutColliders);
}

function pointInsideAnyOtherHut(wx, wz, hutColliders, skipIdx, pad) {
  for (let j = 0; j < hutColliders.length; j++) {
    if (j === skipIdx) continue;
    const hc = hutColliders[j];
    const ex = hc.halfL + pad;
    const ez = hc.halfW + pad;
    const dx = wx - hc.x;
    const dz = wz - hc.z;
    if (Math.abs(dx) > hc.boundR + pad || Math.abs(dz) > hc.boundR + pad) continue;
    const lx = dx * hc.cos - dz * hc.sin;
    const lz = dx * hc.sin + dz * hc.cos;
    if (Math.abs(lx) < ex && Math.abs(lz) < ez) return true;
  }
  return false;
}

/**
 * Computes the earliest intersection distance t in [0, maxDist] of ray (ox, oz) + t * (dx, dz)
 * against the oriented box `hc` expanded by `pad`, or returns `maxDist` if no hit.
 */
function intersectRayExpandedOBB(ox, oz, dx, dz, maxDist, hc, pad) {
  const ex = hc.halfL + pad;
  const ez = hc.halfW + pad;
  const rx = ox - hc.x;
  const rz = oz - hc.z;
  const olx = rx * hc.cos - rz * hc.sin;
  const olz = rx * hc.sin + rz * hc.cos;
  const dlx = dx * hc.cos - dz * hc.sin;
  const dlz = dx * hc.sin + dz * hc.cos;

  let tMin = 0;
  let tMax = maxDist;

  if (Math.abs(dlx) < 1e-8) {
    if (olx < -ex || olx > ex) return maxDist;
  } else {
    const inv = 1 / dlx;
    let t1 = (-ex - olx) * inv;
    let t2 = (ex - olx) * inv;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    if (t1 > tMin) tMin = t1;
    if (t2 < tMax) tMax = t2;
    if (tMin > tMax) return maxDist;
  }

  if (Math.abs(dlz) < 1e-8) {
    if (olz < -ez || olz > ez) return maxDist;
  } else {
    const inv = 1 / dlz;
    let t1 = (-ez - olz) * inv;
    let t2 = (ez - olz) * inv;
    if (t1 > t2) {
      const tmp = t1;
      t1 = t2;
      t2 = tmp;
    }
    if (t1 > tMin) tMin = t1;
    if (t2 < tMax) tMax = t2;
    if (tMin > tMax) return maxDist;
  }

  return tMin >= 0 && tMin < maxDist ? tMin : maxDist;
}

/**
 * Dynamically clears a route polyline and its asymmetric corridor widths around
 * all active house colliders (startup-only, safe for arbitrary House Editor edits).
 */
export function applyRouteHouseClearance(ptsIn, lwIn, rwIn, hutColliders, sampleTerrainY, opts = {}) {
  if (!hutColliders || hutColliders.length === 0 || !ptsIn || ptsIn.length < 2) {
    return { pts: ptsIn, leftWidths: lwIn, rightWidths: rwIn };
  }

  const protectStart = opts.protectStart ?? 1;
  const protectEnd = opts.protectEnd ?? 1;
  const centerPad = opts.centerPad ?? 0.24;
  const widthPad = opts.widthPad ?? 0.28;
  const minWidth = opts.minWidth ?? 0.20;
  const subPad = 1.5;

  // 0. Subdivide long segments near huts so routes can bend smoothly around obstacles
  const pts = [];
  const leftWidths = [];
  const rightWidths = [];
  for (let k = 0; k < ptsIn.length - 1; k++) {
    const a = ptsIn[k];
    const b = ptsIn[k + 1];
    const lwA = lwIn[k];
    const rwA = rwIn[k];
    const lwB = lwIn[k + 1];
    const rwB = rwIn[k + 1];
    pts.push(a);
    leftWidths.push(lwA);
    rightWidths.push(rwA);

    const segLen = Math.hypot(b.x - a.x, b.z - a.z);
    if (segLen > 0.95) {
      const sMinX = Math.min(a.x, b.x) - subPad;
      const sMaxX = Math.max(a.x, b.x) + subPad;
      const sMinZ = Math.min(a.z, b.z) - subPad;
      const sMaxZ = Math.max(a.z, b.z) + subPad;
      let nearHut = false;
      for (let hi = 0; hi < hutColliders.length; hi++) {
        const hc = hutColliders[hi];
        if (sMaxX >= hc.minX && sMinX <= hc.maxX && sMaxZ >= hc.minZ && sMinZ <= hc.maxZ) {
          nearHut = true;
          break;
        }
      }
      if (nearHut) {
        const nSub = Math.ceil(segLen / 0.75);
        for (let s = 1; s < nSub; s++) {
          const t = s / nSub;
          const nx = a.x + (b.x - a.x) * t;
          const nz = a.z + (b.z - a.z) * t;
          pts.push(new THREE.Vector3(nx, sampleTerrainY(nx, nz), nz));
          leftWidths.push(lwA + (lwB - lwA) * t);
          rightWidths.push(rwA + (rwB - rwA) * t);
        }
      }
    }
  }
  const lastIdxIn = ptsIn.length - 1;
  pts.push(ptsIn[lastIdxIn]);
  leftWidths.push(lwIn[lastIdxIn]);
  rightWidths.push(rwIn[lastIdxIn]);

  const n = pts.length;
  const loK = Math.min(protectStart, n - 1);
  const hiK = Math.max(loK, n - protectEnd);

  // Pass A: Smooth centerline deflection out of expanded hut OBBs
  for (let iter = 0; iter < 3; iter++) {
    let anyMoved = false;
    for (let hi = 0; hi < hutColliders.length; hi++) {
      const hc = hutColliders[hi];
      const ex = hc.halfL + centerPad;
      const ez = hc.halfW + centerPad;
      const bMinX = hc.x - hc.boundR - centerPad;
      const bMaxX = hc.x + hc.boundR + centerPad;
      const bMinZ = hc.z - hc.boundR - centerPad;
      const bMaxZ = hc.z + hc.boundR + centerPad;

      let k = loK;
      while (k < hiK) {
        const p = pts[k];
        if (p.x < bMinX || p.x > bMaxX || p.z < bMinZ || p.z > bMaxZ) {
          k++;
          continue;
        }
        const dx0 = p.x - hc.x;
        const dz0 = p.z - hc.z;
        const lx0 = dx0 * hc.cos - dz0 * hc.sin;
        const lz0 = dx0 * hc.sin + dz0 * hc.cos;
        if (Math.abs(lx0) >= ex || Math.abs(lz0) >= ez) {
          k++;
          continue;
        }

        // Gather contiguous colliding run [runStart..runEnd] for this hut
        const runStart = k;
        let runEnd = k;
        while (runEnd + 1 < hiK) {
          const pn = pts[runEnd + 1];
          if (pn.x < bMinX || pn.x > bMaxX || pn.z < bMinZ || pn.z > bMaxZ) break;
          const dxn = pn.x - hc.x;
          const dzn = pn.z - hc.z;
          const lxn = dxn * hc.cos - dzn * hc.sin;
          const lzn = dxn * hc.sin + dzn * hc.cos;
          if (Math.abs(lxn) >= ex || Math.abs(lzn) >= ez) break;
          runEnd++;
        }

        // Evaluate 4 OBB face exits: 0:+X, 1:-X, 2:+Z, 3:-Z
        let bestFace = 0;
        let bestTier = -1; // 2 = clear at centerPad, 1 = clear at 0.0, 0 = blocked
        let bestMaxPush = Infinity;
        for (let face = 0; face < 4; face++) {
          let maxPush = 0;
          let clearPad = true;
          let clearHard = true;
          for (let rk = runStart; rk <= runEnd; rk++) {
            const pr = pts[rk];
            const dxx = pr.x - hc.x;
            const dzz = pr.z - hc.z;
            const lx = dxx * hc.cos - dzz * hc.sin;
            const lz = dxx * hc.sin + dzz * hc.cos;
            let nlx = lx;
            let nlz = lz;
            let push = 0;
            if (face === 0) {
              push = ex - lx;
              nlx = ex;
            } else if (face === 1) {
              push = lx + ex;
              nlx = -ex;
            } else if (face === 2) {
              push = ez - lz;
              nlz = ez;
            } else {
              push = lz + ez;
              nlz = -ez;
            }
            if (push > maxPush) maxPush = push;
            const wx = hc.x + nlx * hc.cos + nlz * hc.sin;
            const wz = hc.z - nlx * hc.sin + nlz * hc.cos;
            if (clearPad && pointInsideAnyOtherHut(wx, wz, hutColliders, hi, centerPad)) {
              clearPad = false;
            }
            if (clearHard && pointInsideAnyOtherHut(wx, wz, hutColliders, hi, 0.0)) {
              clearHard = false;
            }
          }
          const tier = clearPad ? 2 : clearHard ? 1 : 0;
          if (tier > bestTier || (tier === bestTier && maxPush < bestMaxPush)) {
            bestTier = tier;
            bestMaxPush = maxPush;
            bestFace = face;
          }
        }

        // Apply displacement across [runStart..runEnd] and record edge displacements for blending
        let startDispX = 0;
        let startDispZ = 0;
        let endDispX = 0;
        let endDispZ = 0;
        for (let rk = runStart; rk <= runEnd; rk++) {
          const pr = pts[rk];
          const dxx = pr.x - hc.x;
          const dzz = pr.z - hc.z;
          const lx = dxx * hc.cos - dzz * hc.sin;
          const lz = dxx * hc.sin + dzz * hc.cos;
          let nlx = lx;
          let nlz = lz;
          if (bestFace === 0) nlx = ex;
          else if (bestFace === 1) nlx = -ex;
          else if (bestFace === 2) nlz = ez;
          else nlz = -ez;

          const wx = hc.x + nlx * hc.cos + nlz * hc.sin;
          const wz = hc.z - nlx * hc.sin + nlz * hc.cos;
          // In very tight alleys where even bestFace enters another hut, only apply if clear of hard collider
          if (bestTier === 0 && pointInsideAnyOtherHut(wx, wz, hutColliders, hi, 0.0)) {
            continue;
          }
          const dispX = wx - pr.x;
          const dispZ = wz - pr.z;
          if (rk === runStart) {
            startDispX = dispX;
            startDispZ = dispZ;
          }
          if (rk === runEnd) {
            endDispX = dispX;
            endDispZ = dispZ;
          }
          pr.x = wx;
          pr.z = wz;
          pr.y = sampleTerrainY(wx, wz);
          anyMoved = true;
        }

        // Blend smoothly into ±3 neighboring interior vertices without pushing them into another hut
        for (let off = 1; off <= 3; off++) {
          const w = BLEND_WEIGHTS[off - 1];
          const bIdx = runStart - off;
          if (bIdx >= loK && (startDispX !== 0 || startDispZ !== 0)) {
            const pb = pts[bIdx];
            const nx = pb.x + startDispX * w;
            const nz = pb.z + startDispZ * w;
            if (!pointInsideAnyOtherHut(nx, nz, hutColliders, -1, centerPad * 0.5)) {
              pb.x = nx;
              pb.z = nz;
              pb.y = sampleTerrainY(nx, nz);
            }
          }
          const fIdx = runEnd + off;
          if (fIdx < hiK && (endDispX !== 0 || endDispZ !== 0)) {
            const pf = pts[fIdx];
            const nx = pf.x + endDispX * w;
            const nz = pf.z + endDispZ * w;
            if (!pointInsideAnyOtherHut(nx, nz, hutColliders, -1, centerPad * 0.5)) {
              pf.x = nx;
              pf.z = nz;
              pf.y = sampleTerrainY(nx, nz);
            }
          }
        }

        k = runEnd + 1;
      }
    }
    if (!anyMoved) break;
  }

  // Pass B: Asymmetric corridor width clamping via exact ray-OBB intersection
  for (let k = 0; k < n; k++) {
    let tx = 0;
    let tz = 0;
    if (k > 0) {
      const dx0 = pts[k].x - pts[k - 1].x;
      const dz0 = pts[k].z - pts[k - 1].z;
      const l0 = Math.hypot(dx0, dz0);
      if (l0 > 1e-5) {
        tx += dx0 / l0;
        tz += dz0 / l0;
      }
    }
    if (k < n - 1) {
      const dx1 = pts[k + 1].x - pts[k].x;
      const dz1 = pts[k + 1].z - pts[k].z;
      const l1 = Math.hypot(dx1, dz1);
      if (l1 > 1e-5) {
        tx += dx1 / l1;
        tz += dz1 / l1;
      }
    }
    const tLen = Math.hypot(tx, tz) || 1;
    const rx = -tz / tLen;
    const rz = tx / tLen;

    const px = pts[k].x;
    const pz = pts[k].z;
    let lw = leftWidths[k];
    let rw = rightWidths[k];
    const searchR = Math.max(lw, rw) + widthPad;

    for (let hi = 0; hi < hutColliders.length; hi++) {
      const hc = hutColliders[hi];
      const padR = hc.boundR + searchR;
      if (px < hc.x - padR || px > hc.x + padR || pz < hc.z - padR || pz > hc.z + padR) continue;
      const hitL = intersectRayExpandedOBB(px, pz, -rx, -rz, lw, hc, widthPad);
      if (hitL < lw) lw = Math.max(minWidth, hitL);
      const hitR = intersectRayExpandedOBB(px, pz, rx, rz, rw, hc, widthPad);
      if (hitR < rw) rw = Math.max(minWidth, hitR);
    }
    leftWidths[k] = lw;
    rightWidths[k] = rw;
  }

  // Smooth width funneling forward & backward so skiers steer smoothly well before huts
  for (let k = 1; k < n; k++) {
    leftWidths[k] = Math.min(leftWidths[k], leftWidths[k - 1] + 0.25);
    rightWidths[k] = Math.min(rightWidths[k], rightWidths[k - 1] + 0.25);
  }
  for (let k = n - 2; k >= 0; k--) {
    leftWidths[k] = Math.min(leftWidths[k], leftWidths[k + 1] + 0.25);
    rightWidths[k] = Math.min(rightWidths[k], rightWidths[k + 1] + 0.25);
  }

  return { pts, leftWidths, rightWidths };
}
