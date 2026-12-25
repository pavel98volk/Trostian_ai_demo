import * as THREE from 'three';

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

/**
 * Initialize T-bar sway traits and fall-recovery state fields on a skier/snowboarder.
 */
export function initTbarSwayTraits(person) {
  person.tbarSwayTrait = !person.isGhost && !person.isBaby && Math.random() < 0.25;
  person.tbarSwayPhase = 'normal';
  person.tbarSwayTimer = 3.0 + Math.random() * 4.5;
  person.tbarSwayBlend = 0;
  person.tbarSwayWave = Math.random() * Math.PI * 2;
  person.tbarSwayFreq = 2.2 + Math.random() * 0.8;
  person.tbarSwayLat = 0;
  person.tbarSwayVelLat = 0;
  person.fromTbarFall = false;
  person.rejoiningRoute = false;
  person.tbarFallLiftId = -1;
  person.elevSwitchTimer = 0;
  person.fallLyingDur = 2.20;
  person.fallRightingDur = 0.65;
  person.fallMaxSlide = 6.5;
}

/**
 * Reset lateral sway state cleanly when boarding a T-bar carrier.
 */
export function resetTbarSwayOnBoard(sk) {
  sk.tbarSwayLat = 0;
  sk.tbarSwayVelLat = 0;
  sk.tbarSwayBlend = 0;
  sk.tbarSwayPhase = 'normal';
  sk.tbarSwayTimer = 2.0 + Math.random() * 4.5;
  sk.tbarSwayWave = Math.random() * Math.PI * 2;
}

/**
 * Advance alternating normal / high-frequency left-to-right sway motion for a T-bar rider.
 */
export function updateTbarRiderSway(sk, ls, car, dt) {
  if (!sk.tbarSwayTrait || ls.isChair || ls.isBabyLift || ls.isGhost) return;

  if (ls.speedU <= 0.05) {
    sk.tbarSwayVelLat = 0;
    return;
  }

  const inZone =
    car.riderS > ls.boardOffsetU + 0.85 &&
    car.riderS < ls.upCable.totalLen - ls.disembarkOffsetU - 1.25;

  if (!inZone) {
    sk.tbarSwayBlend = Math.max(0, sk.tbarSwayBlend - dt * 2.5);
    sk.tbarSwayLat *= Math.max(0, 1 - dt * 5.0);
    sk.tbarSwayVelLat = 0;
    return;
  }

  sk.tbarSwayTimer -= dt;
  if (sk.tbarSwayTimer <= 0) {
    if (sk.tbarSwayPhase === 'normal') {
      sk.tbarSwayPhase = 'sway';
      sk.tbarSwayTimer = 3.5 + Math.random() * 3.0;
    } else {
      sk.tbarSwayPhase = 'normal';
      sk.tbarSwayTimer = 4.0 + Math.random() * 4.5;
    }
  }

  const targetBlend = sk.tbarSwayPhase === 'sway' ? 1.0 : 0.0;
  if (sk.tbarSwayBlend < targetBlend) {
    sk.tbarSwayBlend = Math.min(1.0, sk.tbarSwayBlend + dt * 2.2);
  } else if (sk.tbarSwayBlend > targetBlend) {
    sk.tbarSwayBlend = Math.max(0.0, sk.tbarSwayBlend - dt * 2.2);
  }

  const speedRatio = ls.speedU / Math.max(0.1, ls.activeSpeedU);
  sk.tbarSwayWave += dt * sk.tbarSwayFreq * speedRatio;

  let rawLat;
  if (car.riders.length <= 1) {
    rawLat = Math.sin(sk.tbarSwayWave) * 0.082 - sk.slotOffset * 0.25;
  } else {
    const sideSign = sk.slotOffset >= 0 ? 1 : -1;
    rawLat = sideSign * 0.028 + Math.sin(sk.tbarSwayWave) * 0.036;
  }

  const nextLat = rawLat * sk.tbarSwayBlend;
  const invDt = 1.0 / Math.max(dt, 1e-4);
  sk.tbarSwayVelLat = clamp((nextLat - sk.tbarSwayLat) * invDt, -0.65, 0.65);
  sk.tbarSwayLat = nextLat;
}

/**
 * Staggered T-bar fall scheduler, downhill-biased nearest graph-path lookup,
 * and exclusive elevator-return descent routes with nearby trail switching.
 */
export function createTbarFallScheduler({
  liftSimData,
  routesByLift,
  isLiftEnabled,
  sampleCableDistInto,
  sampleTerrainY,
  sampleTerrainNormal,
  startFallRetract,
  triggerLiftFallStop,
  randomizeRunLine,
  triggerFall = null,
  clearRouteForHuts = null,
}) {
  const sPos = new THREE.Vector3();
  const sDir = new THREE.Vector3();
  const sBarPos = new THREE.Vector3();
  const sNormal = new THREE.Vector3();
  const sElevHit = { route: null, segIdx: 0, dist: 0, pointX: 0, pointZ: 0, edgeDist: 0 };

  const rejoinRoutes = [];
  const seenRoutes = new Set();

  for (const [, list] of routesByLift) {
    for (let i = 0; i < list.length; i++) {
      const r = list[i];
      if (seenRoutes.has(r)) continue;
      if (r.to_lift === 4 || r.to_lift === 7) continue;
      if (!r.to_mid_station && !isLiftEnabled(r.to_lift)) continue;
      if (!r.pts || r.pts.length < 3) continue;
      seenRoutes.add(r);

      let minX = Infinity;
      let maxX = -Infinity;
      let minZ = Infinity;
      let maxZ = -Infinity;
      for (let k = 0; k < r.pts.length; k++) {
        const p = r.pts[k];
        if (p.x < minX) minX = p.x;
        if (p.x > maxX) maxX = p.x;
        if (p.z < minZ) minZ = p.z;
        if (p.z > maxZ) maxZ = p.z;
      }
      rejoinRoutes.push({
        route: r,
        minX,
        maxX,
        minZ,
        maxZ,
      });
    }
  }

  // Pre-build downhill elevator-return routes along the clear outer edge of each active T-bar
  const elevatorReturnRoutes = new Map();
  for (let li = 0; li < liftSimData.length; li++) {
    const ls = liftSimData[li];
    if (!ls.active || ls.isChair || ls.isBabyLift || ls.isGhost) continue;
    const startS = ls.upCable.totalLen - ls.disembarkOffsetU;
    const endS = ls.boardOffsetU + 0.45;
    if (startS <= endS + 3.0) continue;

    const nSteps = Math.max(4, Math.ceil((startS - endS) / 1.0));
    const rawPts = [];
    const outerSign = ls.isReversed ? -1 : 1;
    const latOff = outerSign * 0.42;

    for (let step = 0; step <= nSteps; step++) {
      const s = startS - ((startS - endS) * step) / nSteps;
      sampleCableDistInto(ls.upCable, s, sPos, sDir);
      const hLen = Math.hypot(sDir.x, sDir.z) || 1.0;
      const rx = -sDir.z / hLen;
      const rz = sDir.x / hLen;
      const wx = sPos.x + rx * latOff;
      const wz = sPos.z + rz * latOff;
      const wy = sampleTerrainY(wx, wz);
      rawPts.push(new THREE.Vector3(wx, wy, wz));
    }

    const rawLW = new Array(rawPts.length).fill(0.42);
    const rawRW = new Array(rawPts.length).fill(0.42);
    const cleared = clearRouteForHuts
      ? clearRouteForHuts(rawPts, rawLW, rawRW)
      : { pts: rawPts, leftWidths: rawLW, rightWidths: rawRW };
    const pts = cleared.pts;

    const nPts = pts.length;
    const cumLens = [0];
    let tot = 0;
    for (let k = 1; k < nPts; k++) {
      tot += pts[k - 1].distanceTo(pts[k]);
      cumLens.push(tot);
    }

    const rightX = new Float32Array(nPts);
    const rightZ = new Float32Array(nPts);
    const leftWidths = Float32Array.from(cleared.leftWidths);
    const rightWidths = Float32Array.from(cleared.rightWidths);

    for (let k = 0; k < nPts; k++) {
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
      if (k < nPts - 1) {
        const dx1 = pts[k + 1].x - pts[k].x;
        const dz1 = pts[k + 1].z - pts[k].z;
        const l1 = Math.hypot(dx1, dz1);
        if (l1 > 1e-5) {
          tx += dx1 / l1;
          tz += dz1 / l1;
        }
      }
      const tLen = Math.hypot(tx, tz) || 1.0;
      tx /= tLen;
      tz /= tLen;
      rightX[k] = -tz;
      rightZ[k] = tx;
    }

    elevatorReturnRoutes.set(ls.id, {
      id: -100 - ls.id,
      from_lift: ls.id,
      to_lift: ls.id,
      to_mid_station: false,
      isElevatorReturn: true,
      pts,
      leftWidths,
      rightWidths,
      cumLens,
      rightX,
      rightZ,
      totalLen: tot,
    });
  }

  // Pre-allocated candidate pools (avoid per-tick array allocation)
  let maxCarriers = 1;
  for (let i = 0; i < liftSimData.length; i++) {
    if (liftSimData[i].carriers.length > maxCarriers) {
      maxCarriers = liftSimData[i].carriers.length;
    }
  }
  const candCarriers = new Array(maxCarriers);
  const candWeights = new Float64Array(maxCarriers);

  // Staggered 2-3 second per-lift timers
  const liftTimers = new Float64Array(liftSimData.length);
  for (let li = 0; li < liftSimData.length; li++) {
    liftTimers[li] = 1.5 + ((li * 0.55) % 2.5) + Math.random() * 1.0;
  }

  function findNearestGraphPathInto(px, py, pz, isSnowboarder, outHit) {
    let bestScore = Infinity;
    let bestRoute = null;
    let bestK = 0;

    for (let ri = 0; ri < rejoinRoutes.length; ri++) {
      const entry = rejoinRoutes[ri];

      const dxBox = px < entry.minX ? entry.minX - px : px > entry.maxX ? px - entry.maxX : 0;
      const dzBox = pz < entry.minZ ? entry.minZ - pz : pz > entry.maxZ ? pz - entry.maxZ : 0;
      if (dxBox * dxBox + dzBox * dzBox > bestScore * bestScore) continue;

      const pts = entry.route.pts;
      const endK = pts.length - 2;
      for (let k = 0; k < endK; k += 3) {
        const rp = pts[k];
        const d = Math.hypot(rp.x - px, rp.z - pz);
        const dy = rp.y - py;
        const uphillExcess = Math.max(0, dy + Math.min(0.35, d * 0.04));
        const score = d + uphillExcess * 12.0;
        if (score < bestScore) {
          bestScore = score;
          bestRoute = entry.route;
          bestK = k;
        }
      }
      const lastValidK = endK - 1;
      if (lastValidK > 0 && lastValidK % 3 !== 0) {
        const rp = pts[lastValidK];
        const d = Math.hypot(rp.x - px, rp.z - pz);
        const dy = rp.y - py;
        const uphillExcess = Math.max(0, dy + Math.min(0.35, d * 0.04));
        const score = d + uphillExcess * 12.0;
        if (score < bestScore) {
          bestScore = score;
          bestRoute = entry.route;
          bestK = lastValidK;
        }
      }
    }

    if (!bestRoute) {
      bestRoute = rejoinRoutes.length > 0 ? rejoinRoutes[0].route : null;
      outHit.route = bestRoute;
      outHit.segIdx = 0;
      outHit.dist = 0;
      outHit.pointX = px;
      outHit.pointZ = pz;
      outHit.edgeDist = 0;
      return outHit;
    }

    const pts = bestRoute.pts;
    const maxSeg = pts.length - 2;
    const loK = Math.max(0, bestK - 3);
    const hiK = Math.min(maxSeg, bestK + 3);
    let bestSegScore = Infinity;
    let bestSeg = loK;
    let bestT = 0;
    let bestProjX = pts[loK].x;
    let bestProjZ = pts[loK].z;
    let bestD = Infinity;

    for (let k = loK; k <= hiK; k++) {
      const a = pts[k];
      const b = pts[k + 1];
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const abLenSq = abx * abx + abz * abz;
      let t = 0;
      if (abLenSq > 1e-6) {
        t = clamp(((px - a.x) * abx + (pz - a.z) * abz) / abLenSq, 0, 1);
      }
      const projX = a.x + abx * t;
      const projY = a.y + (b.y - a.y) * t;
      const projZ = a.z + abz * t;
      const d = Math.hypot(projX - px, projZ - pz);
      const dy = projY - py;
      const uphillExcess = Math.max(0, dy + Math.min(0.35, d * 0.04));
      const score = d + uphillExcess * 12.0;
      if (score < bestSegScore) {
        bestSegScore = score;
        bestSeg = k;
        bestT = t;
        bestProjX = projX;
        bestProjZ = projZ;
        bestD = d;
      }
    }

    const cl = bestRoute.cumLens;
    const dist = cl ? cl[bestSeg] + (cl[bestSeg + 1] - cl[bestSeg]) * bestT : 0;
    let halfW = 0.4;
    if (bestRoute.leftWidths && bestRoute.rightWidths) {
      const lW = bestRoute.leftWidths[bestSeg] + (bestRoute.leftWidths[bestSeg + 1] - bestRoute.leftWidths[bestSeg]) * bestT;
      const rW = bestRoute.rightWidths[bestSeg] + (bestRoute.rightWidths[bestSeg + 1] - bestRoute.rightWidths[bestSeg]) * bestT;
      halfW = 0.5 * (lW + rW);
    }

    outHit.route = bestRoute;
    outHit.segIdx = bestSeg;
    outHit.dist = dist;
    outHit.pointX = bestProjX;
    outHit.pointZ = bestProjZ;
    outHit.edgeDist = Math.max(0, bestD - halfW);
    return outHit;
  }

  function projectOntoElevatorRouteInto(rt, px, pz, outHit) {
    const pts = rt.pts;
    let bestD2 = Infinity;
    let bestSeg = 0;
    let bestT = 0;
    let bestX = pts[0].x;
    let bestZ = pts[0].z;

    for (let k = 0; k < pts.length - 1; k++) {
      const a = pts[k];
      const b = pts[k + 1];
      const abx = b.x - a.x;
      const abz = b.z - a.z;
      const abLenSq = abx * abx + abz * abz;
      let t = 0;
      if (abLenSq > 1e-6) {
        t = clamp(((px - a.x) * abx + (pz - a.z) * abz) / abLenSq, 0, 1);
      }
      const projX = a.x + abx * t;
      const projZ = a.z + abz * t;
      const dx = projX - px;
      const dz = projZ - pz;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestSeg = k;
        bestT = t;
        bestX = projX;
        bestZ = projZ;
      }
    }

    const cl = rt.cumLens;
    outHit.route = rt;
    outHit.segIdx = bestSeg;
    outHit.dist = cl[bestSeg] + (cl[bestSeg + 1] - cl[bestSeg]) * bestT;
    outHit.pointX = bestX;
    outHit.pointZ = bestZ;
    outHit.edgeDist = 0;
    return outHit;
  }

  /**
   * Choose between the nearest non-elevator ski graph path and the exclusive
   * elevator-return path back to the front of the lift queue.
   * Returns true if elevator-return was chosen, false otherwise.
   */
  function choosePostTbarFallRouteInto(sk, outHit) {
    findNearestGraphPathInto(sk.pos.x, sk.pos.y, sk.pos.z, sk.isSnowboarder, outHit);
    const elevRt = elevatorReturnRoutes.get(sk.tbarFallLiftId);
    if (!elevRt) return false;

    projectOntoElevatorRouteInto(elevRt, sk.pos.x, sk.pos.z, sElevHit);
    if (elevRt.totalLen - sElevHit.dist <= 4.5) return false;

    const dEdge = outHit.edgeDist;
    const pElev = dEdge <= 1.1 ? 0.0 : dEdge > 5.5 ? 0.80 : 0.55;
    if (Math.random() < pElev) {
      outHit.route = sElevHit.route;
      outHit.segIdx = sElevHit.segIdx;
      outHit.dist = sElevHit.dist;
      outHit.pointX = sElevHit.pointX;
      outHit.pointZ = sElevHit.pointZ;
      outHit.edgeDist = 0;
      return true;
    }
    return false;
  }

  /**
   * Detect if a skier descending an elevator-return path has crossed or moved
   * close to a skiable non-elevator graph path so they can switch onto it.
   */
  function findNearbyNonElevatorRouteInto(px, py, pz, isSnowboarder, outHit) {
    const maxCheckDist = 6.0;
    let bestEdgeDist = 0.90;
    let bestCenterD = Infinity;
    let bestRoute = null;
    let bestSeg = 0;
    let bestT = 0;
    let bestProjX = px;
    let bestProjZ = pz;

    for (let ri = 0; ri < rejoinRoutes.length; ri++) {
      const entry = rejoinRoutes[ri];

      const dxBox = px < entry.minX ? entry.minX - px : px > entry.maxX ? px - entry.maxX : 0;
      const dzBox = pz < entry.minZ ? entry.minZ - pz : pz > entry.maxZ ? pz - entry.maxZ : 0;
      if (dxBox > maxCheckDist || dzBox > maxCheckDist) continue;

      const rt = entry.route;
      const pts = rt.pts;
      const cl = rt.cumLens;
      const endK = pts.length - 2;
      for (let k = 0; k <= endK; k++) {
        const a = pts[k];
        const b = pts[k + 1];
        const abx = b.x - a.x;
        const abz = b.z - a.z;
        const abLenSq = abx * abx + abz * abz;
        let t = 0;
        if (abLenSq > 1e-6) {
          t = clamp(((px - a.x) * abx + (pz - a.z) * abz) / abLenSq, 0, 1);
        }
        const segDist = cl[k] + (cl[k + 1] - cl[k]) * t;
        if (rt.totalLen - segDist <= 5.0) continue;

        const projX = a.x + abx * t;
        const projY = a.y + (b.y - a.y) * t;
        if (projY > py + 0.45) continue;

        const projZ = a.z + abz * t;
        const d = Math.hypot(projX - px, projZ - pz);
        if (d > maxCheckDist) continue;

        let halfW = 0.4;
        if (rt.leftWidths && rt.rightWidths) {
          const lW = rt.leftWidths[k] + (rt.leftWidths[k + 1] - rt.leftWidths[k]) * t;
          const rW = rt.rightWidths[k] + (rt.rightWidths[k + 1] - rt.rightWidths[k]) * t;
          halfW = 0.5 * (lW + rW);
        }
        const edgeDist = Math.max(0, d - halfW);
        if (edgeDist <= bestEdgeDist && (edgeDist < bestEdgeDist - 1e-4 || d < bestCenterD)) {
          bestEdgeDist = edgeDist;
          bestCenterD = d;
          bestRoute = rt;
          bestSeg = k;
          bestT = t;
          bestProjX = projX;
          bestProjZ = projZ;
        }
      }
    }

    if (!bestRoute) return false;

    const cl = bestRoute.cumLens;
    outHit.route = bestRoute;
    outHit.segIdx = bestSeg;
    outHit.dist = cl[bestSeg] + (cl[bestSeg + 1] - cl[bestSeg]) * bestT;
    outHit.pointX = bestProjX;
    outHit.pointZ = bestProjZ;
    outHit.edgeDist = bestEdgeDist;
    return true;
  }

  function update(dt) {
    if (dt <= 0 || rejoinRoutes.length === 0) return;

    for (let li = 0; li < liftSimData.length; li++) {
      const ls = liftSimData[li];
      if (!ls.active || ls.isChair || ls.isBabyLift || ls.isGhost) continue;
      if (ls.fallStop && ls.fallStop.state !== 'RUN') continue;

      liftTimers[li] -= dt;
      if (liftTimers[li] > 0) continue;
      liftTimers[li] = 2.0 + Math.random() * 1.0;

      const minS = ls.boardOffsetU + 0.9;
      const maxS = ls.upCable.totalLen - ls.disembarkOffsetU - 1.1;
      if (maxS <= minS) continue;

      let nCand = 0;
      let totalW = 0;
      const carriers = ls.carriers;
      for (let ci = 0; ci < carriers.length; ci++) {
        const car = carriers[ci];
        if (car.side !== 'up' || car.isBroken || car.riders.length === 0) continue;
        if (car.riders.some((r) => r.isMedic)) continue;
        if (car.riderS <= minS || car.riderS >= maxS) continue;

        sampleCableDistInto(ls.upCable, car.riderS, sPos, sDir);
        const sinAngle = Math.max(0, sDir.y);
        const slopeNorm = clamp((sinAngle - 0.16) / 0.30, 0, 1);
        const slopeWeight = 0.015 + 0.985 * Math.pow(slopeNorm, 3.2);

        let hasSwaying = false;
        for (let ri = 0; ri < car.riders.length; ri++) {
          const r = car.riders[ri];
          if (r.tbarSwayTrait && r.tbarSwayPhase === 'sway' && r.tbarSwayBlend > 0.25) {
            hasSwaying = true;
            break;
          }
        }
        const w = slopeWeight * (hasSwaying ? 3.0 : 1.0);
        candCarriers[nCand] = car;
        candWeights[nCand] = w;
        nCand++;
        totalW += w;
      }

      if (nCand === 0 || totalW <= 0) continue;

      const pTrigger = Math.min(0.25, 1.0 - Math.exp(-0.0072 * totalW));
      if (Math.random() >= pTrigger) continue;

      let roll = Math.random() * totalW;
      let pickedCar = candCarriers[nCand - 1];
      for (let k = 0; k < nCand; k++) {
        roll -= candWeights[k];
        if (roll <= 0) {
          pickedCar = candCarriers[k];
          break;
        }
      }

      // Trigger fall on pickedCar
      sampleCableDistInto(ls.upCable, pickedCar.riderS, sPos, sDir);
      const hLen = Math.hypot(sDir.x, sDir.z) || 1.0;
      const dirHx = sDir.x / hLen;
      const dirHz = sDir.z / hLen;
      const rx = -dirHz;
      const rz = dirHx;
      const riderYaw = Math.atan2(dirHx, dirHz);

      let barLat = 0;
      if (pickedCar.riders.length === 1) {
        barLat = pickedCar.riders[0].tbarSwayLat * 0.85;
      } else {
        const r0 = pickedCar.riders[0];
        const r1 = pickedCar.riders[1];
        barLat = 0.5 * (r0.slotOffset + r0.tbarSwayLat + r1.slotOffset + r1.tbarSwayLat);
      }

      const barX = sPos.x - dirHx * 0.055 + rx * barLat;
      const barZ = sPos.z - dirHz * 0.055 + rz * barLat;
      const barY = sampleTerrainY(barX, barZ) + 0.19;
      sBarPos.set(barX, barY, barZ);

      startFallRetract(ls, pickedCar, sBarPos, riderYaw);
      triggerLiftFallStop(ls);

      const nRiders = pickedCar.riders.length;
      for (let ri = 0; ri < nRiders; ri++) {
        const sk = pickedCar.riders[ri];
        const lat = sk.slotOffset + sk.tbarSwayLat;
        const px = sPos.x + rx * lat;
        const pz = sPos.z + rz * lat;
        const py = sampleTerrainY(px, pz) + 0.016 - (1 - sk.scale) * 0.010;

        sk.pos.set(px, py, pz);
        sk.yaw = riderYaw;
        sk.bodyYaw = riderYaw;

        if (nRiders > 1 && Math.abs(sk.slotOffset) > 0.01) {
          sk.fallSide = Math.sign(sk.slotOffset);
        } else if (sk.tbarSwayTrait && sk.tbarSwayBlend > 0.25 && (Math.abs(sk.tbarSwayVelLat) > 0.02 || Math.abs(sk.tbarSwayLat) > 0.02)) {
          sk.fallSide = Math.abs(sk.tbarSwayVelLat) > 0.02 ? Math.sign(sk.tbarSwayVelLat) : Math.sign(sk.tbarSwayLat);
        } else {
          sk.fallSide = Math.random() < 0.5 ? -1 : 1;
        }

        sampleTerrainNormal(px, pz, sNormal);
        const latKick = sk.fallSide * (0.28 + Math.random() * 0.18);
        const downKick = 0.25 + Math.random() * 0.25;
        const vx = rx * latKick + sNormal.x * downKick - dirHx * 0.18;
        const vz = rz * latKick + sNormal.z * downKick - dirHz * 0.18;

        sk.carrier = null;
        sk.tbarSwayLat = 0;
        sk.tbarSwayVelLat = 0;
        sk.tbarSwayBlend = 0;
        sk.tbarSwayPhase = 'normal';

        findNearestGraphPathInto(px, py, pz, sk.isSnowboarder, sElevHit);
        sk.route = sElevHit.route;
        sk.segIdx = sElevHit.segIdx;
        sk.dist = sElevHit.dist;
        sk.centerDecided = false;
        randomizeRunLine(sk);

        const spinDir = (Math.random() < 0.5 ? -1 : 1) * (1.8 + Math.random() * 2.0);
        const startAngle = sk.roll * 0.65;

        if (triggerFall) {
          triggerFall(sk, {
            injury: 0,
            vx,
            vz,
            fallSide: sk.fallSide,
            spinDir,
            startAngle,
            fromTbarFall: true,
            tbarFallLiftId: ls.id,
            maxSlide: 0.75,
            lyingDur: 2.52,
            rightingDur: 0.48,
          });
        } else {
          sk.fallVx = vx;
          sk.fallVz = vz;
          sk.state = 'FALLING';
          sk.fallPhase = 'SLIDING';
          sk.fallPhaseT = 0;
          sk.fromTbarFall = true;
          sk.rejoiningRoute = false;
          sk.tbarFallLiftId = ls.id;
          sk.elevSwitchTimer = 0;
          sk.fallMaxSlide = 0.75;
          sk.fallLyingDur = 2.52;
          sk.fallRightingDur = 0.48;
          sk.fallSpinDir = spinDir;
          sk.fallStartAngle = startAngle;
          sk.fallLieAngle = startAngle;
          sk.squatAmt = 0;
          sk.standUpTimer = 0;
          sk.hasLastTrail = false;
          sk.hasLastGrade = false;
          sk.posInitialized = true;
        }
      }

      pickedCar.riders.length = 0;
      pickedCar.isOccupied = false;
      pickedCar.curLagU = 0;
    }
  }

  return {
    update,
    findNearestGraphPathInto,
    choosePostTbarFallRouteInto,
    findNearbyNonElevatorRouteInto,
  };
}
