import * as THREE from 'three';

const Y_UP = new THREE.Vector3(0, 1, 0);
const Z_FWD = new THREE.Vector3(0, 0, 1);
const X_AXIS = new THREE.Vector3(1, 0, 0);

const HALF_SPAN = 0.44; // Lead medic at s + 0.44, rear medic at s - 0.44
const HANDLE_HALF_W = 0.072;
const HANDLE_Z = 0.34;
const HANDLE_Y = 0.025;
const CARRY_HEIGHT = 0.165;
const SHOULDER_X = 0.064;
const SHOULDER_Y = 0.256;
const SHOULDER_Z = 0.004;

const EMPTY_SKI_SPEED = 1.78;
const LOADED_SKI_SPEED = 1.32;
const CLIMB_SPEED = 0.42;
const WALK_SPEED = 0.85;
const MAX_ACTIVE_TEAMS = 2;

const SUPINE_SKI_LOCAL_QUAT = new THREE.Quaternion()
  .setFromAxisAngle(X_AXIS, Math.PI * 0.5)
  .multiply(new THREE.Quaternion().setFromAxisAngle(Y_UP, Math.PI));

const SUPINE_SNB_LOCAL_QUAT = new THREE.Quaternion()
  .setFromAxisAngle(X_AXIS, Math.PI * 0.5)
  .multiply(new THREE.Quaternion().setFromAxisAngle(Y_UP, Math.PI * 0.5));

function clamp(v, lo, hi) {
  return v < lo ? lo : v > hi ? hi : v;
}

function smoothstep(edge0, edge1, x) {
  const t = clamp((x - edge0) / Math.max(1e-6, edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function wrapAngle(a) {
  let d = a;
  while (d > Math.PI) d -= Math.PI * 2;
  while (d < -Math.PI) d += Math.PI * 2;
  return d;
}

function lerpAngle(a, b, t) {
  return wrapAngle(a + wrapAngle(b - a) * t);
}

function appendColoredGeometry(parts, geo, hexColor) {
  const g = geo.index ? geo.toNonIndexed() : geo.clone();
  const count = g.attributes.position.count;
  const col = new THREE.Color(hexColor);
  const colors = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    colors[i * 3] = col.r;
    colors[i * 3 + 1] = col.g;
    colors[i * 3 + 2] = col.b;
  }
  g.setAttribute('color', new THREE.BufferAttribute(colors, 3));
  parts.push(g);
}

function mergeColoredParts(parts) {
  let totalVerts = 0;
  for (let i = 0; i < parts.length; i++) {
    totalVerts += parts[i].attributes.position.count;
  }
  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const col = new Float32Array(totalVerts * 3);
  let off = 0;
  for (let i = 0; i < parts.length; i++) {
    const g = parts[i];
    if (!g.attributes.normal) g.computeVertexNormals();
    const p = g.attributes.position.array;
    const n = g.attributes.normal.array;
    const c = g.attributes.color.array;
    pos.set(p, off * 3);
    norm.set(n, off * 3);
    col.set(c, off * 3);
    off += g.attributes.position.count;
    g.dispose();
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  merged.setAttribute('color', new THREE.BufferAttribute(col, 3));
  return merged;
}

function createMedicSharedAssets() {
  const material = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.72,
    metalness: 0.05,
    flatShading: true,
  });

  // 1. Skis (24 tris)
  const skiParts = [];
  const skiL = new THREE.BoxGeometry(0.026, 0.012, 0.34);
  skiL.translate(-0.034, 0.008, 0.02);
  appendColoredGeometry(skiParts, skiL, '#14181f');
  const skiR = new THREE.BoxGeometry(0.026, 0.012, 0.34);
  skiR.translate(0.034, 0.008, 0.02);
  appendColoredGeometry(skiParts, skiR, '#14181f');
  const skisGeo = mergeColoredParts(skiParts);

  // 2. Medic body: black legs, orange vest torso, black head (60 tris)
  const bodyParts = [];
  const legL = new THREE.BoxGeometry(0.036, 0.145, 0.038);
  legL.translate(-0.032, 0.084, 0);
  appendColoredGeometry(bodyParts, legL, '#14181f');
  const legR = new THREE.BoxGeometry(0.036, 0.145, 0.038);
  legR.translate(0.032, 0.084, 0);
  appendColoredGeometry(bodyParts, legR, '#14181f');

  const torso = new THREE.CylinderGeometry(0.048, 0.064, 0.16, 4, 1);
  torso.rotateY(Math.PI * 0.25);
  torso.scale(1.18, 1.0, 0.76);
  torso.translate(0, 0.21, 0);
  appendColoredGeometry(bodyParts, torso, '#ff5c08');

  // Black medical crosses on front (+Z) and back (-Z) of the orange vest
  const crossVFront = new THREE.BoxGeometry(0.014, 0.062, 0.006);
  crossVFront.rotateX(-0.054);
  crossVFront.translate(0, 0.215, 0.0315);
  appendColoredGeometry(bodyParts, crossVFront, '#14181f');

  const crossHFront = new THREE.BoxGeometry(0.050, 0.014, 0.006);
  crossHFront.rotateX(-0.054);
  crossHFront.translate(0, 0.215, 0.0315);
  appendColoredGeometry(bodyParts, crossHFront, '#14181f');

  const crossVBack = new THREE.BoxGeometry(0.014, 0.062, 0.006);
  crossVBack.rotateX(0.054);
  crossVBack.translate(0, 0.215, -0.0315);
  appendColoredGeometry(bodyParts, crossVBack, '#14181f');

  const crossHBack = new THREE.BoxGeometry(0.050, 0.014, 0.006);
  crossHBack.rotateX(0.054);
  crossHBack.translate(0, 0.215, -0.0315);
  appendColoredGeometry(bodyParts, crossHBack, '#14181f');

  const head = new THREE.IcosahedronGeometry(0.044, 0);
  head.translate(0, 0.335, 0);
  appendColoredGeometry(bodyParts, head, '#14181f');
  const bodyGeo = mergeColoredParts(bodyParts);

  // 3. Arm unit (12 tris): origin at shoulder, extends +Z 0..1
  const armParts = [];
  const armBox = new THREE.BoxGeometry(0.028, 0.028, 1.0);
  armBox.translate(0, 0, 0.5);
  appendColoredGeometry(armParts, armBox, '#14181f');
  const armGeo = mergeColoredParts(armParts);

  // 4. Collapsible low-poly rescue stretcher: 2 poles (24 tris) + collapsible fabric & crossbars (36 tris)
  const poleParts = [];
  const poleBox = new THREE.BoxGeometry(0.015, 0.015, 0.72);
  appendColoredGeometry(poleParts, poleBox, '#cfd6df');
  const poleGeo = mergeColoredParts(poleParts);

  const fabricParts = [];
  const bed = new THREE.BoxGeometry(0.144, 0.012, 0.45);
  bed.translate(0, -0.003, 0);
  appendColoredGeometry(fabricParts, bed, '#262b33');
  const barF = new THREE.BoxGeometry(0.144, 0.010, 0.012);
  barF.translate(0, -0.001, 0.22);
  appendColoredGeometry(fabricParts, barF, '#cfd6df');
  const barB = new THREE.BoxGeometry(0.144, 0.010, 0.012);
  barB.translate(0, -0.001, -0.22);
  appendColoredGeometry(fabricParts, barB, '#cfd6df');
  const fabricMiddleGeo = mergeColoredParts(fabricParts);

  return { material, skisGeo, bodyGeo, armGeo, poleGeo, fabricMiddleGeo };
}

/**
 * Build the 3D Ski-Patrol Medic Rescue simulation controller.
 */
export function buildMedicsSimulation({
  liftsCtrl,
  skiGraph,
  mapRoutesData,
  landmarksData,
  houses = [],
  treeObstacles = [],
  sampleTerrainY,
  sampleTerrainNormal,
  trailsCtrl = null,
  sprayCtrl = null,
  skiersCtrl,
  isMobile = false,
  onTeamFinished = null,
}) {
  const group = new THREE.Group();
  group.name = 'MedicRescueTeams';
  const assets = createMedicSharedAssets();

  const liftSimData = liftsCtrl.liftSimData || [];
  const getLiftById = new Map(liftSimData.map((l) => [l.id, l]));
  const isActiveTbar = (lid) => {
    const ls = getLiftById.get(lid);
    return Boolean(ls && ls.active && !ls.isInactive && !ls.isChair && !ls.isBabyLift && !ls.isGhost);
  };

  // --- Bridge surface helper (keeps medics & stretcher on top of wooden bridge deck) ---
  const bridge = landmarksData?.bridge || null;
  let bridgeInfo = null;
  if (bridge?.p0 && bridge?.p1) {
    const x0 = bridge.p0[0];
    const z0 = bridge.p0[2];
    const x1 = bridge.p1[0];
    const z1 = bridge.p1[2];
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz) || 1;
    bridgeInfo = {
      x0,
      z0,
      ux: dx / len,
      uz: dz / len,
      rx: -dz / len,
      rz: dx / len,
      len,
      halfW: Math.max(0.24, (bridge.width_u || 0.3) * 0.85),
      deckY: bridge.p0[1] + 0.055,
    };
  }

  function sampleSurfaceY(x, z) {
    let y = sampleTerrainY(x, z);
    if (bridgeInfo) {
      const dx = x - bridgeInfo.x0;
      const dz = z - bridgeInfo.z0;
      const along = dx * bridgeInfo.ux + dz * bridgeInfo.uz;
      const across = Math.abs(dx * bridgeInfo.rx + dz * bridgeInfo.rz);
      if (along >= -0.18 && along <= bridgeInfo.len + 0.18 && across <= bridgeInfo.halfW) {
        if (bridgeInfo.deckY > y) y = bridgeInfo.deckY;
      }
    }
    return y;
  }

  const sSurfNormTmp = new THREE.Vector3();
  function sampleMedicSurface(px, pz, yaw, out) {
    const fwdX = Math.sin(yaw);
    const fwdZ = Math.cos(yaw);
    const rightX = fwdZ;
    const rightZ = -fwdX;
    const yC = sampleSurfaceY(px, pz);
    const yF = sampleSurfaceY(px + fwdX * 0.16, pz + fwdZ * 0.16);
    const yB = sampleSurfaceY(px - fwdX * 0.16, pz - fwdZ * 0.16);
    const yR = sampleSurfaceY(px + rightX * 0.048, pz + rightZ * 0.048);
    const yL = sampleSurfaceY(px - rightX * 0.048, pz - rightZ * 0.048);
    out.pitch = Math.atan2(yB - yF, 0.32);
    out.terrainRoll = Math.atan2(yR - yL, 0.096);
    out.y = Math.max(yC, 0.5 * (yF + yB), 0.5 * (yL + yR)) + 0.016;
    return out;
  }

  function isOnBridge(x, z) {
    if (!bridgeInfo) return false;
    const dx = x - bridgeInfo.x0;
    const dz = z - bridgeInfo.z0;
    const along = dx * bridgeInfo.ux + dz * bridgeInfo.uz;
    const across = Math.abs(dx * bridgeInfo.rx + dz * bridgeInfo.rz);
    return along >= -0.45 && along <= bridgeInfo.len + 0.45 && across <= bridgeInfo.halfW + 0.25;
  }

  // --- Hut / Spawn / Exit Building Metadata ---
  const huts = houses || [];
  const hutColliders = [];
  for (let i = 0; i < huts.length; i++) {
    const h = huts[i];
    const yaw = h.rotation || 0;
    hutColliders.push({
      idx: i,
      x: h.pos[0],
      y: h.pos[1],
      z: h.pos[2],
      cosY: Math.cos(yaw),
      sinY: Math.sin(yaw),
      halfL: (h.length || 0.8) * 0.55 + 0.28,
      halfW: (h.width || 0.5) * 0.55 + 0.28,
    });
  }

  function hutDoorFront(h, distOut = 0.42) {
    const yaw = h.rotation || 0;
    const off = (h.width || 0.5) * 0.5 + distOut;
    const x = h.pos[0] + Math.sin(yaw) * off;
    const z = h.pos[2] + Math.cos(yaw) * off;
    return new THREE.Vector3(x, sampleSurfaceY(x, z), z);
  }

  function findNearestHut(x, z, minArea = 0) {
    let best = null;
    let bestD2 = Infinity;
    for (let i = 0; i < huts.length; i++) {
      const h = huts[i];
      if ((h.length || 0) * (h.width || 0) < minArea) continue;
      const d2 = (h.pos[0] - x) ** 2 + (h.pos[2] - z) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        best = h;
      }
    }
    return best;
  }

  const centerHut =
    huts.find((h) => h.id === 'center_station_house' || Number(h.osm_id) === 194251368) ||
    findNearestHut(30.1, 35.5);
  const lowWestLift = getLiftById.get(3);
  const lowWestHut =
    huts.find((h) => h.id === 'low_west_hut_4' || Number(h.osm_id) === 1466215050) ||
    (lowWestLift ? findNearestHut(lowWestLift.upCable.samples[0].x, lowWestLift.upCable.samples[0].z, 0.35) : null);
  const northLift = getLiftById.get(5);
  const northHut = northLift
    ? findNearestHut(northLift.upCable.samples[0].x, northLift.upCable.samples[0].z, 0.35)
    : null;

  const centerLiftId = isActiveTbar(1) ? 1 : isActiveTbar(8) ? 8 : 1;

  function makeBuildingEntry(key, label, hut, liftId) {
    const ls = getLiftById.get(liftId);
    const fallbackPos = ls ? ls.upCable.samples[0] : new THREE.Vector3(0, sampleTerrainY(0, 0), 0);
    const interiorPos = hut
      ? new THREE.Vector3(hut.pos[0], sampleSurfaceY(hut.pos[0], hut.pos[2]), hut.pos[2])
      : fallbackPos.clone();
    let doorPos = hut ? hutDoorFront(hut, 0.42) : fallbackPos.clone();
    // For Center ticket house, its +Z door sits close to lift 1 pylon; keep clear outside hut footprint
    if (key === 'center' && hut) {
      doorPos = new THREE.Vector3(
        hut.pos[0] - 1.15,
        sampleSurfaceY(hut.pos[0] - 1.15, hut.pos[2] + 0.18),
        hut.pos[2] + 0.18
      );
    }
    if (key === 'low_west' && hut && lowWestLift) {
      const bot = lowWestLift.upCable.samples[0];
      const vx = bot.x - hut.pos[0];
      const vz = bot.z - hut.pos[2];
      const l = Math.hypot(vx, vz) || 1;
      const dx = hut.pos[0] + (vx / l) * 0.72;
      const dz = hut.pos[2] + (vz / l) * 0.72;
      doorPos = new THREE.Vector3(dx, sampleSurfaceY(dx, dz), dz);
    }
    return { key, label, hut, liftId, doorPos, interiorPos };
  }

  const exitBuildings = [
    makeBuildingEntry('center', 'Каса «Центр»', centerHut, centerLiftId),
    makeBuildingEntry('low_west', 'Нижній Захід', lowWestHut, 3),
    makeBuildingEntry('north', 'Північ', northHut, 5),
  ];
  const exitByKey = new Map(exitBuildings.map((b) => [b.key, b]));

  const spawns = [
    {
      key: 'center',
      label: 'Каса «Центр»',
      liftId: centerLiftId,
      pos: exitByKey.get('center').doorPos.clone(),
    },
    {
      key: 'low_west',
      label: 'Нижній Захід',
      liftId: 3,
      pos: exitByKey.get('low_west').doorPos.clone(),
    },
  ];

  // --- Lift Gate & Top Exit Helpers ---
  function getLiftGatePos(ls) {
    const botPt = ls.upCable.samples[0];
    const p1 = ls.upCable.samples[1] || botPt;
    const ux = p1.x - botPt.x;
    const uz = p1.z - botPt.z;
    const hLen = Math.hypot(ux, uz) || 1;
    const dirX = ux / hLen;
    const dirZ = uz / hLen;
    const rx = -dirZ;
    const rz = dirX;
    const s = ls.boardOffsetU || 1.05;
    const gx = botPt.x + dirX * s + rx * 0.085;
    const gz = botPt.z + dirZ * s + rz * 0.085;
    return {
      pos: new THREE.Vector3(gx, sampleSurfaceY(gx, gz), gz),
      yaw: Math.atan2(dirX, dirZ),
    };
  }

  function getRampExitFrame(ls) {
    if (!ls || (!ls.exitRamp && !(ls.rampStartOffsetU > 0))) return null;
    let originX, originZ, tx, tz, rx, rz, startOffsetU, endOffsetU, halfW;
    if (ls.exitRamp) {
      const er = ls.exitRamp;
      originX = er.topStationPos.x;
      originZ = er.topStationPos.z;
      const tLen = Math.hypot(er.tVec.x, er.tVec.z) || 1;
      tx = er.tVec.x / tLen;
      tz = er.tVec.z / tLen;
      const rLen = Math.hypot(er.rightVec.x, er.rightVec.z) || 1;
      rx = er.rightVec.x / rLen;
      rz = er.rightVec.z / rLen;
      startOffsetU = er.startOffsetU;
      endOffsetU = er.endOffsetU;
      halfW = er.halfW;
    } else {
      const samples = ls.upCable.samples;
      const last = samples[samples.length - 1];
      const prev = samples[Math.max(0, samples.length - 2)];
      const dx = last.x - prev.x;
      const dz = last.z - prev.z;
      const len = Math.hypot(dx, dz) || 1;
      tx = dx / len;
      tz = dz / len;
      rx = -tz;
      rz = tx;
      const upSideSign = ls.isReversed ? -1 : 1;
      const crossHalf = ls.crossHalf || 0.25;
      originX = last.x - rx * crossHalf * upSideSign;
      originZ = last.z - rz * crossHalf * upSideSign;
      startOffsetU = ls.rampStartOffsetU;
      endOffsetU = Math.max(0.5, startOffsetU - 0.9);
      halfW = crossHalf + 0.18;
    }
    const disAlong = -(ls.disembarkOffsetU || startOffsetU + 0.55);
    const rampStartAlong = -startOffsetU;
    const rampEndAlong = -endOffsetU;
    const clearRight = halfW + 0.58;
    return {
      originX,
      originZ,
      tx,
      tz,
      rx,
      rz,
      startOffsetU,
      endOffsetU,
      halfW,
      disAlong,
      rampStartAlong,
      rampEndAlong,
      clearRight,
      mkPt(along, right) {
        const wx = originX + tx * along + rx * right;
        const wz = originZ + tz * along + rz * right;
        return new THREE.Vector3(wx, sampleSurfaceY(wx, wz), wz);
      },
      toLocal(pt) {
        const dx = pt.x - originX;
        const dz = pt.z - originZ;
        return {
          along: dx * tx + dz * tz,
          right: dx * rx + dz * rz,
        };
      },
    };
  }

  function getLiftTopExitPos(ls, sideSign = 1) {
    const ramp = getRampExitFrame(ls);
    if (ramp) {
      return ramp.mkPt(ramp.disAlong, (sideSign < 0 ? -1 : 1) * ramp.clearRight);
    }
    const upLen = ls.upCable.totalLen;
    const disembarkS = upLen - (ls.disembarkOffsetU || 1.1);
    const p = new THREE.Vector3();
    const d = new THREE.Vector3();
    liftsCtrl.sampleCableDistInto(ls.upCable, disembarkS, p, d);
    const hLen = Math.hypot(d.x, d.z) || 1;
    const dirX = d.x / hLen;
    const dirZ = d.z / hLen;
    const wx = p.x + dirX * 0.25;
    const wz = p.z + dirZ * 0.25;
    return new THREE.Vector3(wx, sampleSurfaceY(wx, wz), wz);
  }

  function buildTopExitRouteStart(lsFrom, routePts, routeWidths) {
    const ramp = getRampExitFrame(lsFrom);
    if (!ramp) {
      const topExit = getLiftTopExitPos(lsFrom);
      const connStart = buildConnectorPoints(topExit, routePts[0]);
      return {
        pts: [...connStart, ...routePts.slice(1)],
        widths: [...new Array(connStart.length).fill(0.34), ...routeWidths.slice(1)],
      };
    }

    let spliceIdx = 0;
    if (lsFrom.id === 3) {
      const disCenter = ramp.mkPt(ramp.disAlong, 0);
      while (spliceIdx < routePts.length) {
        const loc = ramp.toLocal(routePts[spliceIdx]);
        const distFromDis = Math.hypot(
          routePts[spliceIdx].x - disCenter.x,
          routePts[spliceIdx].z - disCenter.z
        );
        if (loc.along < ramp.disAlong - 0.70 && distFromDis > 1.25) break;
        spliceIdx++;
      }
      if (spliceIdx >= routePts.length) {
        spliceIdx = routePts.findIndex((p) => Math.abs(ramp.toLocal(p).right) > ramp.halfW + 0.35);
        if (spliceIdx < 0) spliceIdx = routePts.length - 1;
      }
    } else {
      spliceIdx = Math.min(2, routePts.length - 1);
    }

    const spliceLocal = ramp.toLocal(routePts[spliceIdx]);
    const sideSign = spliceLocal.right < -0.15 ? -1 : 1;
    const sidePt = ramp.mkPt(ramp.disAlong, sideSign * ramp.clearRight);

    const prefixPts = [];
    const appendConn = (a, b) => {
      const seg = buildConnectorPoints(a, b);
      for (let k = prefixPts.length > 0 ? 1 : 0; k < seg.length; k++) {
        prefixPts.push(seg[k]);
      }
    };

    if (spliceLocal.along > ramp.disAlong + 0.15) {
      const bypass1 = ramp.mkPt(ramp.disAlong, sideSign * (ramp.clearRight + 0.90));
      const bypass2 = ramp.mkPt(
        Math.min(spliceLocal.along, ramp.rampStartAlong + 0.05),
        sideSign * Math.max(ramp.clearRight + 0.95, Math.abs(spliceLocal.right))
      );
      appendConn(sidePt, bypass1);
      appendConn(bypass1, bypass2);
      appendConn(bypass2, routePts[spliceIdx]);
    } else {
      appendConn(sidePt, routePts[spliceIdx]);
    }

    return {
      pts: [...prefixPts, ...routePts.slice(spliceIdx + 1)],
      widths: [...new Array(prefixPts.length).fill(0.34), ...routeWidths.slice(spliceIdx + 1)],
    };
  }

  // --- Preprocess skiGraph.routes ---
  const skiRoutes = [];
  for (const r of skiGraph?.routes || []) {
    if (!r.points || r.points.length < 2) continue;
    if (r.from_lift === 4 || r.to_lift === 4 || r.from_lift === 7 || r.to_lift === 7) continue;
    const pts = [];
    const leftWidths = [];
    const rightWidths = [];
    const cumLens = [0];
    let tot = 0;
    for (let i = 0; i < r.points.length; i++) {
      const rp = r.points[i];
      const v = new THREE.Vector3(rp[0], sampleSurfaceY(rp[0], rp[2]), rp[2]);
      if (i > 0) {
        const d = pts[pts.length - 1].distanceTo(v);
        if (d < 1e-4) continue;
        tot += d;
        cumLens.push(tot);
      }
      pts.push(v);
      leftWidths.push(rp[3] ?? 0.5);
      rightWidths.push(rp[4] ?? 0.5);
    }
    if (pts.length < 2) continue;
    const isChairTrack = r.to_lift === 0 || (r.name && r.name.includes('Під кріселкою'));
    skiRoutes.push({
      id: r.id,
      name: r.name || '',
      from_lift: r.from_lift,
      to_lift: r.to_lift,
      pts,
      leftWidths,
      rightWidths,
      cumLens,
      totalLen: tot,
      isChairTrack,
    });
  }

  // --- Extract Спуск "До підсадки" (for chairlift track uphill evacuation to Каса «Центр») ---
  let doPidsadkyUpPts = null;
  let chairTrackJunctionPt = null;
  let chairTrackRoute =
    skiRoutes.find((r) => r.isChairTrack && r.from_lift === centerLiftId) ||
    skiRoutes.find((r) => r.isChairTrack);

  const pidsadkyFeat = (mapRoutesData?.features || []).find((f) =>
    (f.label || f.name || '').toLowerCase().includes('підсадки')
  );
  if (pidsadkyFeat) {
    const raw = pidsadkyFeat.coords || pidsadkyFeat.pts || pidsadkyFeat.points || [];
    if (raw.length >= 4) {
      // Feature runs downhill from Center (index 0) to 12-та станція (tail).
      // Find tail point closest to Route 49 past the wooden bridge (x > 51.5).
      let jIdx = raw.length - 1;
      if (chairTrackRoute) {
        let bestD2 = Infinity;
        for (let i = Math.floor(raw.length * 0.65); i < raw.length; i++) {
          const rx = raw[i][0];
          const rz = raw[i][2];
          if (rx < 51.4) continue;
          for (let k = 0; k < chairTrackRoute.pts.length; k++) {
            const cp = chairTrackRoute.pts[k];
            if (cp.x < 51.4) continue;
            const d2 = (cp.x - rx) ** 2 + (cp.z - rz) ** 2;
            if (d2 < bestD2) {
              bestD2 = d2;
              jIdx = i;
            }
          }
        }
      }
      doPidsadkyUpPts = [];
      for (let i = jIdx; i >= 0; i--) {
        const p = raw[i];
        doPidsadkyUpPts.push(new THREE.Vector3(p[0], sampleSurfaceY(p[0], p[2]), p[2]));
      }
      chairTrackJunctionPt = doPidsadkyUpPts[0].clone();
    }
  }
  if (!doPidsadkyUpPts || doPidsadkyUpPts.length < 2) {
    // Fallback if feature missing
    const endP = bridgeInfo
      ? new THREE.Vector3(bridgeInfo.x0 + bridgeInfo.ux * (bridgeInfo.len + 1.8), 0, bridgeInfo.z0 + bridgeInfo.uz * (bridgeInfo.len + 1.8))
      : new THREE.Vector3(53.3, 13.3, 97.3);
    endP.y = sampleSurfaceY(endP.x, endP.z);
    chairTrackJunctionPt = endP.clone();
    doPidsadkyUpPts = [endP, exitByKey.get('center').doorPos.clone()];
  }

  // --- Polyline Obstacle Avoidance & Path Compiler ---
  function nudgePointClear(pt, ignoreHutIdx = -1) {
    let x = pt.x;
    let z = pt.z;
    for (let pass = 0; pass < 2; pass++) {
      for (let i = 0; i < hutColliders.length; i++) {
        const hc = hutColliders[i];
        if (hc.idx === ignoreHutIdx) continue;
        const dx = x - hc.x;
        const dz = z - hc.z;
        if (dx * dx + dz * dz > 9.0) continue;
        const lx = dx * hc.cosY - dz * hc.sinY;
        const lz = dx * hc.sinY + dz * hc.cosY;
        if (Math.abs(lx) < hc.halfL && Math.abs(lz) < hc.halfW) {
          const penX = hc.halfL - Math.abs(lx);
          const penZ = hc.halfW - Math.abs(lz);
          let nlx = lx;
          let nlz = lz;
          if (penX < penZ) nlx = (lx >= 0 ? 1 : -1) * (hc.halfL + 0.05);
          else nlz = (lz >= 0 ? 1 : -1) * (hc.halfW + 0.05);
          x = hc.x + nlx * hc.cosY + nlz * hc.sinY;
          z = hc.z - nlx * hc.sinY + nlz * hc.cosY;
        }
      }
      const treeR = 0.28;
      const treeR2 = treeR * treeR;
      for (let i = 0; i < treeObstacles.length; i++) {
        const tr = treeObstacles[i];
        const dx = x - tr.x;
        const dz = z - tr.z;
        const d2 = dx * dx + dz * dz;
        if (d2 < treeR2) {
          const d = Math.sqrt(d2) || 1e-4;
          const push = treeR + 0.03 - d;
          x += (dx / d) * push;
          z += (dz / d) * push;
        }
      }
    }
    return new THREE.Vector3(x, sampleSurfaceY(x, z), z);
  }

  function buildConnectorPoints(a, b, { step = 0.85, ignoreHutIdx = -1 } = {}) {
    const dist = Math.hypot(b.x - a.x, b.z - a.z);
    const n = Math.max(1, Math.ceil(dist / step));
    const pts = [a.clone()];
    for (let i = 1; i < n; i++) {
      const t = i / n;
      const px = THREE.MathUtils.lerp(a.x, b.x, t);
      const pz = THREE.MathUtils.lerp(a.z, b.z, t);
      const raw = new THREE.Vector3(px, sampleSurfaceY(px, pz), pz);
      pts.push(isOnBridge(px, pz) ? raw : nudgePointClear(raw, ignoreHutIdx));
    }
    pts.push(b.clone());
    return pts;
  }

  function projectOntoRoute(route, pos) {
    const pts = route.pts;
    let bestD2 = Infinity;
    let bestSeg = 0;
    let bestT = 0;
    let bestX = pts[0].x;
    let bestZ = pts[0].z;
    for (let i = 0; i < pts.length - 1; i++) {
      const ax = pts[i].x;
      const az = pts[i].z;
      const bx = pts[i + 1].x;
      const bz = pts[i + 1].z;
      const dx = bx - ax;
      const dz = bz - az;
      const len2 = dx * dx + dz * dz;
      let t = len2 > 1e-8 ? ((pos.x - ax) * dx + (pos.z - az) * dz) / len2 : 0;
      t = clamp(t, 0, 1);
      const cx = ax + dx * t;
      const cz = az + dz * t;
      const d2 = (pos.x - cx) ** 2 + (pos.z - cz) ** 2;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestSeg = i;
        bestT = t;
        bestX = cx;
        bestZ = cz;
      }
    }
    const segLen = route.cumLens[bestSeg + 1] - route.cumLens[bestSeg];
    const dist = route.cumLens[bestSeg] + bestT * segLen;
    return {
      route,
      segIdx: bestSeg,
      t: bestT,
      dist,
      point: new THREE.Vector3(bestX, sampleSurfaceY(bestX, bestZ), bestZ),
      offDist: Math.sqrt(bestD2),
    };
  }

  function extractRouteSlice(route, startDist, endDist) {
    const s0 = clamp(startDist, 0, route.totalLen);
    const s1 = clamp(endDist, 0, route.totalLen);
    const out = [];
    const outW = [];
    const sampleAt = (s) => {
      let seg = 0;
      while (seg < route.cumLens.length - 2 && route.cumLens[seg + 1] < s) seg++;
      const l0 = route.cumLens[seg];
      const l1 = route.cumLens[seg + 1];
      const t = l1 > l0 + 1e-6 ? clamp((s - l0) / (l1 - l0), 0, 1) : 0;
      const p0 = route.pts[seg];
      const p1 = route.pts[seg + 1];
      const x = THREE.MathUtils.lerp(p0.x, p1.x, t);
      const z = THREE.MathUtils.lerp(p0.z, p1.z, t);
      const w = Math.min(route.leftWidths[seg], route.rightWidths[seg]);
      return { pt: new THREE.Vector3(x, sampleSurfaceY(x, z), z), w, seg };
    };
    const a = sampleAt(s0);
    out.push(a.pt);
    outW.push(a.w);
    if (s1 >= s0) {
      for (let i = a.seg + 1; i < route.pts.length; i++) {
        if (route.cumLens[i] > s0 + 0.05 && route.cumLens[i] < s1 - 0.05) {
          out.push(route.pts[i].clone());
          outW.push(Math.min(route.leftWidths[i], route.rightWidths[i]));
        }
      }
    } else {
      for (let i = a.seg; i >= 0; i--) {
        if (route.cumLens[i] < s0 - 0.05 && route.cumLens[i] > s1 + 0.05) {
          out.push(route.pts[i].clone());
          outW.push(Math.min(route.leftWidths[i], route.rightWidths[i]));
        }
      }
    }
    const b = sampleAt(s1);
    out.push(b.pt);
    outW.push(b.w);
    return { pts: out, widths: outW };
  }

  function compilePath(rawPts, rawWidths = null, { allowCarve = true, isClimb = false } = {}) {
    const pts = [];
    const widths = [];
    for (let i = 0; i < rawPts.length; i++) {
      const p = rawPts[i];
      if (pts.length > 0) {
        const prev = pts[pts.length - 1];
        if (Math.hypot(p.x - prev.x, p.z - prev.z) < 0.04) continue;
      }
      pts.push(new THREE.Vector3(p.x, sampleSurfaceY(p.x, p.z), p.z));
      widths.push(rawWidths ? rawWidths[i] ?? 0.5 : 0.45);
    }
    if (pts.length === 1) {
      const p = pts[0].clone();
      p.z += 0.05;
      pts.push(p);
      widths.push(widths[0]);
    }
    // Light smoothing on interior points outside the bridge (2 passes to soften sharp trail bends)
    if (pts.length >= 4) {
      const smoothed = pts.map((p) => p.clone());
      for (let pass = 0; pass < 2; pass++) {
        for (let i = 1; i < pts.length - 1; i++) {
          if (isOnBridge(pts[i].x, pts[i].z)) {
            smoothed[i].copy(pts[i]);
          } else {
            const sx = pts[i - 1].x * 0.22 + pts[i].x * 0.56 + pts[i + 1].x * 0.22;
            const sz = pts[i - 1].z * 0.22 + pts[i].z * 0.56 + pts[i + 1].z * 0.22;
            smoothed[i].set(sx, sampleSurfaceY(sx, sz), sz);
          }
        }
        for (let i = 1; i < pts.length - 1; i++) pts[i].copy(smoothed[i]);
      }
    }

    const cumLens = [0];
    let totalLen = 0;
    for (let i = 1; i < pts.length; i++) {
      totalLen += Math.hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z);
      cumLens.push(totalLen);
    }

    const carveAmps = new Float32Array(pts.length);
    for (let i = 0; i < pts.length; i++) {
      if (!allowCarve || isClimb || isOnBridge(pts[i].x, pts[i].z)) {
        carveAmps[i] = 0;
        continue;
      }
      const s = cumLens[i];
      const endFade = smoothstep(0, 2.0, s) * smoothstep(0, 2.0, totalLen - s);
      const wAmp = clamp((widths[i] - 0.22) * 0.48, 0, 0.34);
      carveAmps[i] = wAmp * endFade;
    }

    return { pts, cumLens, totalLen: Math.max(0.05, totalLen), carveAmps };
  }

  function sampleCompiledPath(path, s, outPos, outDir) {
    const pts = path.pts;
    const cum = path.cumLens;
    const len = path.totalLen;
    let seg = 0;
    if (s <= 0) {
      seg = 0;
    } else if (s >= len) {
      seg = pts.length - 2;
    } else {
      let lo = 0;
      let hi = cum.length - 2;
      while (lo <= hi) {
        const mid = (lo + hi) >> 1;
        if (cum[mid + 1] < s) lo = mid + 1;
        else if (cum[mid] > s) hi = mid - 1;
        else {
          seg = mid;
          break;
        }
      }
    }
    const p0 = pts[seg];
    const p1 = pts[seg + 1];
    const segLen = Math.max(1e-5, cum[seg + 1] - cum[seg]);
    const localS = s - cum[seg];
    const t = localS / segLen; // allows clean tangent extrapolation past [0, totalLen]
    const dx = p1.x - p0.x;
    const dz = p1.z - p0.z;
    const hLen = Math.hypot(dx, dz) || 1;
    const tx = dx / hLen;
    const tz = dz / hLen;
    const rx = -tz;
    const rz = tx;

    const amp = THREE.MathUtils.lerp(path.carveAmps[seg], path.carveAmps[seg + 1], clamp(t, 0, 1));
    const waveFreq = 0.55;
    const lat = amp * Math.sin(s * waveFreq);
    const dLatDs = amp * waveFreq * Math.cos(s * waveFreq);

    const wx = p0.x + dx * t + rx * lat;
    const wz = p0.z + dz * t + rz * lat;
    outPos.set(wx, sampleSurfaceY(wx, wz), wz);

    const vx = tx + rx * dLatDs;
    const vz = tz + rz * dLatDs;
    const vLen = Math.hypot(vx, vz) || 1;
    outDir.set(vx / vLen, 0, vz / vLen);
  }

  // --- Approach Graph Planner (Dijkstra from both Spawn Points) ---
  function planApproachFromBothSpawns(targetPos, targetSkier) {
    const activeLifts = liftSimData.filter((ls) => isActiveTbar(ls.id)).map((ls) => ls.id);
    const botKey = (id) => `BOT_${id}`;
    const topKey = (id) => `TOP_${id}`;

    const adj = new Map();
    const addEdge = (u, v, cost, meta) => {
      if (!adj.has(u)) adj.set(u, []);
      adj.get(u).push({ to: v, cost, meta });
    };

    // 1. Lift rides
    for (const lid of activeLifts) {
      const ls = getLiftById.get(lid);
      const rideTime = ls.upCable.totalLen / Math.max(0.2, ls.activeSpeedU) + 7.5;
      addEdge(botKey(lid), topKey(lid), rideTime, { type: 'RIDE_LIFT', liftId: lid });
    }

    // 2. Short downhill connector TOP(3) -> BOT(6) (Low West top to Upper West bottom)
    if (isActiveTbar(3) && isActiveTbar(6)) {
      const ls3 = getLiftById.get(3);
      const bot6 = getLiftGatePos(getLiftById.get(6)).pos;
      const ramp3 = getRampExitFrame(ls3);
      const sideSign = ramp3 && ramp3.toLocal(bot6).right < 0 ? -1 : 1;
      const top3 = getLiftTopExitPos(ls3, sideSign);
      const d = Math.hypot(bot6.x - top3.x, bot6.z - top3.z);
      addEdge(topKey(3), botKey(6), d / EMPTY_SKI_SPEED + 1.5, {
        type: 'CONNECTOR',
        fromPos: top3,
        toPos: bot6,
        isToLift: true,
      });
    }

    // 3. Ski graph edges TOP(from) -> BOT(to)
    for (const r of skiRoutes) {
      if (!isActiveTbar(r.from_lift) || !isActiveTbar(r.to_lift)) continue;
      if (r.from_lift === r.to_lift) continue;
      addEdge(topKey(r.from_lift), botKey(r.to_lift), r.totalLen / EMPTY_SKI_SPEED + 1.0, {
        type: 'SKI_ROUTE_TO_LIFT',
        route: r,
        toLiftId: r.to_lift,
      });
    }

    // 4. Terminal edges TOP(from_lift) -> TARGET
    const projections = [];
    for (const r of skiRoutes) {
      const effFrom = r.from_lift === 0 ? centerLiftId : r.from_lift;
      if (!isActiveTbar(effFrom)) continue;
      const proj = projectOntoRoute(r, targetPos);
      projections.push({ r, effFrom, proj });
    }
    projections.sort((a, b) => a.proj.offDist - b.proj.offDist);

    const forceChair = Boolean(
      targetSkier?.fromChairFall ||
        targetSkier?.route?.to_mid_station ||
        targetSkier?.route?.to_lift === 0 ||
        (projections[0] && projections[0].r.isChairTrack && projections[0].proj.offDist < 8.0)
    );

    const pickedTerms = [];
    for (const cand of projections) {
      if (forceChair && !cand.r.isChairTrack) continue;
      if (cand.proj.offDist <= 14.0 || pickedTerms.length < 4) {
        pickedTerms.push(cand);
      }
      if (pickedTerms.length >= 10) break;
    }
    if (pickedTerms.length === 0 && projections.length > 0) {
      pickedTerms.push(projections[0]);
    }

    for (const cand of pickedTerms) {
      const { r, effFrom, proj } = cand;
      const alongCost = proj.dist / EMPTY_SKI_SPEED;
      const offCost = proj.offDist / WALK_SPEED + proj.offDist * 1.4;
      const climbPen = targetPos.y > proj.point.y + 1.2 ? (targetPos.y - proj.point.y) * 5.0 : 0;
      addEdge(topKey(effFrom), 'TARGET', alongCost + offCost + climbPen, {
        type: 'SKI_ROUTE_TO_TARGET',
        route: r,
        effFrom,
        proj,
      });
    }

    // 5. Spawns
    for (let si = 0; si < spawns.length; si++) {
      const sp = spawns[si];
      const sNode = `SPAWN_${si}`;
      if (isActiveTbar(sp.liftId)) {
        const gate = getLiftGatePos(getLiftById.get(sp.liftId));
        const d = Math.hypot(gate.pos.x - sp.pos.x, gate.pos.z - sp.pos.z);
        addEdge(sNode, botKey(sp.liftId), d / WALK_SPEED, {
          type: 'SPAWN_TO_LIFT',
          spawn: sp,
          liftId: sp.liftId,
        });
      }
      const dT = Math.hypot(targetPos.x - sp.pos.x, targetPos.z - sp.pos.z);
      if (dT <= 10.0 && targetPos.y <= sp.pos.y + 1.5) {
        addEdge(sNode, 'TARGET', dT / WALK_SPEED, {
          type: 'DIRECT_FROM_SPAWN',
          spawn: sp,
        });
      }
    }

    function runDijkstra(startNode) {
      const dist = new Map();
      const prev = new Map();
      const visited = new Set();
      dist.set(startNode, 0);
      while (true) {
        let u = null;
        let best = Infinity;
        for (const [k, d] of dist) {
          if (!visited.has(k) && d < best) {
            best = d;
            u = k;
          }
        }
        if (u === null || u === 'TARGET') break;
        visited.add(u);
        const edges = adj.get(u) || [];
        for (let i = 0; i < edges.length; i++) {
          const e = edges[i];
          const nd = best + e.cost;
          if (nd < (dist.get(e.to) ?? Infinity)) {
            dist.set(e.to, nd);
            prev.set(e.to, { from: u, edge: e });
          }
        }
      }
      if (!dist.has('TARGET')) return null;
      const chain = [];
      let cur = 'TARGET';
      while (cur !== startNode) {
        const p = prev.get(cur);
        if (!p) break;
        chain.push(p.edge);
        cur = p.from;
      }
      chain.reverse();
      return { totalCost: dist.get('TARGET'), chain };
    }

    const r0 = runDijkstra('SPAWN_0');
    const r1 = runDijkstra('SPAWN_1');
    let bestPlan = null;
    let bestSpawn = spawns[0];
    if (r0 && r1) {
      if (r1.totalCost < r0.totalCost) {
        bestPlan = r1;
        bestSpawn = spawns[1];
      } else {
        bestPlan = r0;
        bestSpawn = spawns[0];
      }
    } else if (r0) {
      bestPlan = r0;
      bestSpawn = spawns[0];
    } else if (r1) {
      bestPlan = r1;
      bestSpawn = spawns[1];
    }

    // Materialize legs
    const legs = [];
    if (!bestPlan) {
      // Fallback direct path from closer spawn
      const d0 = bestSpawn.pos.distanceTo(targetPos);
      const d1 = spawns[1].pos.distanceTo(targetPos);
      bestSpawn = d1 < d0 ? spawns[1] : spawns[0];
      const pts = buildConnectorPoints(bestSpawn.pos, targetPos);
      legs.push({
        kind: 'SKI_STRETCHER',
        path: compilePath(pts, null, { allowCarve: false, isClimb: targetPos.y > bestSpawn.pos.y + 0.5 }),
        isToTarget: true,
        isClimb: targetPos.y > bestSpawn.pos.y + 0.5,
      });
      return { spawn: bestSpawn, legs };
    }

    for (let i = 0; i < bestPlan.chain.length; i++) {
      const m = bestPlan.chain[i].meta;
      if (m.type === 'SPAWN_TO_LIFT') {
        // Handled cleanly as initial LIFT_APPROACH state
        legs.push({ kind: 'RIDE_LIFT', liftId: m.liftId, fromSpawn: true });
      } else if (m.type === 'RIDE_LIFT') {
        // Merge with previous SPAWN_TO_LIFT if same liftId
        const last = legs[legs.length - 1];
        if (!last || last.kind !== 'RIDE_LIFT' || last.liftId !== m.liftId) {
          legs.push({ kind: 'RIDE_LIFT', liftId: m.liftId, fromSpawn: false });
        }
      } else if (m.type === 'CONNECTOR') {
        const pts = buildConnectorPoints(m.fromPos, m.toPos);
        legs.push({
          kind: 'SKI_STRETCHER',
          path: compilePath(pts, null, { allowCarve: true }),
          isToLift: true,
          nextLiftId: 6,
        });
      } else if (m.type === 'SKI_ROUTE_TO_LIFT') {
        const lsFrom = getLiftById.get(m.route.from_lift);
        const lsTo = getLiftById.get(m.toLiftId);
        const gateTo = getLiftGatePos(lsTo).pos;
        const routeW = m.route.leftWidths.map((lw, k) => Math.min(lw, m.route.rightWidths[k]));
        const startSeq = buildTopExitRouteStart(lsFrom, m.route.pts, routeW);
        const connEnd = buildConnectorPoints(startSeq.pts[startSeq.pts.length - 1], gateTo);
        const fullPts = [...startSeq.pts.slice(0, -1), ...connEnd];
        const fullW = [
          ...startSeq.widths.slice(0, -1),
          ...new Array(connEnd.length).fill(0.32),
        ];
        legs.push({
          kind: 'SKI_STRETCHER',
          path: compilePath(fullPts, fullW, { allowCarve: true }),
          isToLift: true,
          nextLiftId: m.toLiftId,
        });
      } else if (m.type === 'SKI_ROUTE_TO_TARGET') {
        const lsFrom = getLiftById.get(m.effFrom);
        const slice = extractRouteSlice(m.route, 0, m.proj.dist);
        const startSeq = buildTopExitRouteStart(lsFrom, slice.pts, slice.widths);
        // Stop just shy (0.45u) of injured skier so stretcher rests beside them cleanly
        const dirToT = new THREE.Vector3().subVectors(targetPos, m.proj.point);
        dirToT.y = 0;
        const dOff = dirToT.length();
        const stopPt =
          dOff > 0.55
            ? targetPos.clone().addScaledVector(dirToT.normalize(), -0.42)
            : m.proj.point.clone();
        stopPt.y = sampleSurfaceY(stopPt.x, stopPt.z);
        const connEnd = buildConnectorPoints(startSeq.pts[startSeq.pts.length - 1], stopPt);
        const fullPts = [...startSeq.pts.slice(0, -1), ...connEnd];
        const fullW = [
          ...startSeq.widths.slice(0, -1),
          ...new Array(connEnd.length).fill(0.28),
        ];
        legs.push({
          kind: 'SKI_STRETCHER',
          path: compilePath(fullPts, fullW, { allowCarve: !m.route.isChairTrack }),
          isToTarget: true,
        });
      } else if (m.type === 'DIRECT_FROM_SPAWN') {
        const dirToT = new THREE.Vector3().subVectors(targetPos, m.spawn.pos);
        dirToT.y = 0;
        const dOff = dirToT.length();
        const stopPt =
          dOff > 0.55
            ? targetPos.clone().addScaledVector(dirToT.normalize(), -0.42)
            : targetPos.clone();
        stopPt.y = sampleSurfaceY(stopPt.x, stopPt.z);
        const pts = buildConnectorPoints(m.spawn.pos, stopPt);
        legs.push({
          kind: 'SKI_STRETCHER',
          path: compilePath(pts, null, { allowCarve: false }),
          isToTarget: true,
        });
      }
    }

    // Ensure first RIDE_LIFT has regroupTarget set to start of next leg
    for (let i = 0; i < legs.length; i++) {
      if (legs[i].kind === 'RIDE_LIFT' && legs[i + 1]?.kind === 'SKI_STRETCHER') {
        const nextP = legs[i + 1].path;
        const pReg = new THREE.Vector3();
        const dReg = new THREE.Vector3();
        const pRear = new THREE.Vector3();
        const dRear = new THREE.Vector3();
        sampleCompiledPath(nextP, Math.min(2 * HALF_SPAN, nextP.totalLen * 0.5), pReg, dReg);
        sampleCompiledPath(nextP, 0, pRear, dRear);
        legs[i].regroupPos = pReg;
        legs[i].regroupRearPos = pRear;
        legs[i].regroupYaw = Math.atan2(dReg.x, dReg.z);
        legs[i].nextStartPos = nextP.pts[0].clone();
      }
    }

    return { spawn: bestSpawn, legs };
  }

  // --- Evacuation Route Planner (from patient pos -> exit building) ---
  function planEvacuation(startPos, patientSkier) {
    // 1. Check if patient is on the chairlift track (Під кріселкою)
    let minChairDist = Infinity;
    let minOtherDist = Infinity;
    let chairProj = null;
    for (const r of skiRoutes) {
      const p = projectOntoRoute(r, startPos);
      if (r.isChairTrack) {
        if (p.offDist < minChairDist) {
          minChairDist = p.offDist;
          chairProj = p;
        }
      } else if (p.offDist < minOtherDist) {
        minOtherDist = p.offDist;
      }
    }

    const isChairTrackCase = Boolean(
      chairProj &&
        (patientSkier?.fromChairFall ||
          patientSkier?.route?.to_mid_station ||
          patientSkier?.route?.to_lift === 0 ||
          (minChairDist < 8.5 && minChairDist <= minOtherDist + 1.5))
    );

    if (isChairTrackCase) {
      const r = chairProj.route;
      const jProj = projectOntoRoute(r, chairTrackJunctionPt);
      const leg1Pts = [];
      const leg1W = [];
      if (chairProj.dist < jProj.dist - 0.5) {
        const slice = extractRouteSlice(r, chairProj.dist, jProj.dist);
        const conn0 = buildConnectorPoints(startPos, slice.pts[0]);
        leg1Pts.push(...conn0, ...slice.pts.slice(1));
        leg1W.push(...new Array(conn0.length).fill(0.24), ...slice.widths.slice(1));
      } else {
        leg1Pts.push(...buildConnectorPoints(startPos, chairTrackJunctionPt));
        leg1W.push(...new Array(leg1Pts.length).fill(0.24));
      }
      const leg1 = {
        kind: 'SKI_STRETCHER',
        path: compilePath(leg1Pts, leg1W, { allowCarve: false, isClimb: false }),
        isClimb: false,
        statusLabel: 'Evacuating via bridge',
      };

      const centerExit = exitByKey.get('center');
      const pidEnd = doPidsadkyUpPts[doPidsadkyUpPts.length - 1];
      const toDoorPts = buildConnectorPoints(pidEnd, centerExit.doorPos, {
        ignoreHutIdx: centerExit.hut ? huts.indexOf(centerExit.hut) : -1,
      });
      const leg2Pts = [leg1Pts[leg1Pts.length - 1].clone(), ...doPidsadkyUpPts, ...toDoorPts.slice(1)];
      const leg2 = {
        kind: 'SKI_STRETCHER',
        path: compilePath(leg2Pts, null, { allowCarve: false, isClimb: true }),
        isClimb: true,
        isToExit: true,
        exitBuilding: centerExit,
        statusLabel: 'Climbing Спуск "До підсадки" to Каса «Центр»',
      };
      return [leg1, leg2];
    }

    // 2. Check if already very close to one of the 3 exit buildings
    let nearestCloseExit = null;
    let nearestCloseDist = Infinity;
    for (const eb of exitBuildings) {
      const d = Math.hypot(startPos.x - eb.doorPos.x, startPos.z - eb.doorPos.z);
      if (d <= 10.5 && startPos.y >= eb.doorPos.y - 1.5 && d < nearestCloseDist) {
        nearestCloseDist = d;
        nearestCloseExit = eb;
      }
    }
    if (nearestCloseExit) {
      const pts = buildConnectorPoints(startPos, nearestCloseExit.doorPos, {
        ignoreHutIdx: nearestCloseExit.hut ? huts.indexOf(nearestCloseExit.hut) : -1,
      });
      return [
        {
          kind: 'SKI_STRETCHER',
          path: compilePath(pts, null, { allowCarve: false, isClimb: nearestCloseExit.doorPos.y > startPos.y + 0.8 }),
          isClimb: nearestCloseExit.doorPos.y > startPos.y + 0.8,
          isToExit: true,
          exitBuilding: nearestCloseExit,
          statusLabel: `Evacuating to ${nearestCloseExit.label}`,
        },
      ];
    }

    // 3. Pick best downhill route ending at Lift 1, 3, or 5
    const exitLiftMap = new Map([
      [1, exitByKey.get('center')],
      [8, exitByKey.get('center')],
      [3, exitByKey.get('low_west')],
      [5, exitByKey.get('north')],
    ]);

    let bestScore = Infinity;
    let bestCand = null;
    for (const r of skiRoutes) {
      const eb = exitLiftMap.get(r.to_lift);
      if (!eb) continue;
      const proj = projectOntoRoute(r, startPos);
      const remLen = Math.max(0, r.totalLen - proj.dist);
      const climbDelta = Math.max(0, proj.point.y - startPos.y);
      const score = proj.offDist * 6.0 + remLen * 0.85 + climbDelta * 14.0;
      if (score < bestScore) {
        bestScore = score;
        bestCand = { r, proj, eb };
      }
    }

    if (!bestCand) {
      const fallbackExit = exitByKey.get('center');
      const pts = buildConnectorPoints(startPos, fallbackExit.doorPos);
      return [
        {
          kind: 'SKI_STRETCHER',
          path: compilePath(pts, null, { allowCarve: false }),
          isToExit: true,
          exitBuilding: fallbackExit,
          statusLabel: `Evacuating to ${fallbackExit.label}`,
        },
      ];
    }

    const { r, proj, eb } = bestCand;
    const slice = extractRouteSlice(r, proj.dist, r.totalLen);
    const connStart = buildConnectorPoints(startPos, slice.pts[0]);
    const connEnd = buildConnectorPoints(slice.pts[slice.pts.length - 1], eb.doorPos, {
      ignoreHutIdx: eb.hut ? huts.indexOf(eb.hut) : -1,
    });

    if (slice.pts[0].y > startPos.y + 0.35 && connStart.length >= 2) {
      const downPts = [connStart[connStart.length - 1].clone(), ...slice.pts.slice(1, -1), ...connEnd];
      const downW = [
        0.34,
        ...slice.widths.slice(1, -1),
        ...new Array(connEnd.length).fill(0.30),
      ];
      return [
        {
          kind: 'SKI_STRETCHER',
          path: compilePath(connStart, null, { allowCarve: false, isClimb: true }),
          isClimb: true,
          statusLabel: `Climbing toward ${eb.label}`,
        },
        {
          kind: 'SKI_STRETCHER',
          path: compilePath(downPts, downW, { allowCarve: true }),
          isClimb: false,
          isToExit: true,
          exitBuilding: eb,
          statusLabel: `Evacuating to ${eb.label}`,
        },
      ];
    }

    const fullPts = [...connStart, ...slice.pts.slice(1, -1), ...connEnd];
    const fullW = [
      ...new Array(connStart.length).fill(0.34),
      ...slice.widths.slice(1, -1),
      ...new Array(connEnd.length).fill(0.30),
    ];
    return [
      {
        kind: 'SKI_STRETCHER',
        path: compilePath(fullPts, fullW, { allowCarve: true }),
        isToExit: true,
        exitBuilding: eb,
        statusLabel: `Evacuating to ${eb.label}`,
      },
    ];
  }

  // --- Shared Zero-Allocation Scratch Objects for Per-Frame Kinematics ---
  const sLeadPos = new THREE.Vector3();
  const sLeadDir = new THREE.Vector3();
  const sRearPos = new THREE.Vector3();
  const sRearDir = new THREE.Vector3();
  const sMidPos = new THREE.Vector3();
  const sMidNorm = new THREE.Vector3();
  const sUpRef = new THREE.Vector3();
  const sFwdVec = new THREE.Vector3();
  const sRightVec = new THREE.Vector3();
  const sUpVec = new THREE.Vector3();
  const sFrontHandleMid = new THREE.Vector3();
  const sRearHandleMid = new THREE.Vector3();
  const sStMatrix = new THREE.Matrix4();
  const sStPos = new THREE.Vector3();
  const sStQuat = new THREE.Quaternion();
  const sStScale = new THREE.Vector3(1, 1, 1);
  const sCarryStPos = new THREE.Vector3();
  const sCarryStQuat = new THREE.Quaternion();
  const sShStPos = new THREE.Vector3();
  const sShStQuat = new THREE.Quaternion();
  const sGripW = [
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
    new THREE.Vector3(),
  ];
  const sShoulderW = new THREE.Vector3();
  const sArmDir = new THREE.Vector3();
  const sArmQuat = new THREE.Quaternion();
  const sBodyQuat = new THREE.Quaternion();
  const sGearQuat = new THREE.Quaternion();
  const sEuler = new THREE.Euler(0, 0, 0, 'YXZ');
  const sSurf = { y: 0, pitch: 0, terrainRoll: 0 };
  const sCarPos = new THREE.Vector3();
  const sCarDir = new THREE.Vector3();
  const sRiderPos = new THREE.Vector3();
  const sRiderDir = new THREE.Vector3();
  const sWaitPos = new THREE.Vector3();
  const sQueueInfo = { targetYaw: 0, inBatch: false };
  const sPatientEndPos = new THREE.Vector3();
  const sPatientEndQuat = new THREE.Quaternion();
  const sPatientCurPos = new THREE.Vector3();
  const sPatientCurQuat = new THREE.Quaternion();
  const sPatientScale = new THREE.Vector3(1, 1, 1);
  const sPatientMat = new THREE.Matrix4();

  const GRIP_LOCAL = [
    new THREE.Vector3(-HANDLE_HALF_W, HANDLE_Y, HANDLE_Z), // Lead Left (-X)
    new THREE.Vector3(HANDLE_HALF_W, HANDLE_Y, HANDLE_Z),  // Lead Right (+X)
    new THREE.Vector3(-HANDLE_HALF_W, HANDLE_Y, -HANDLE_Z), // Rear Left (-X)
    new THREE.Vector3(HANDLE_HALF_W, HANDLE_Y, -HANDLE_Z),  // Rear Right (+X)
  ];
  const SHOULDER_LOCAL_L = new THREE.Vector3(-SHOULDER_X, SHOULDER_Y, SHOULDER_Z);
  const SHOULDER_LOCAL_R = new THREE.Vector3(SHOULDER_X, SHOULDER_Y, SHOULDER_Z);
  const SPEAR_GRIP_LOCAL = new THREE.Vector3(0, HANDLE_Y, 0.02);

  const teams = [];
  const pendingQueue = [];
  let nextTeamId = 1;
  let currentSeason = 'winter';

  function createMedicUnit() {
    const root = new THREE.Group();
    const skis = new THREE.Mesh(assets.skisGeo, assets.material);
    const body = new THREE.Mesh(assets.bodyGeo, assets.material);
    const armL = new THREE.Mesh(assets.armGeo, assets.material);
    const armR = new THREE.Mesh(assets.armGeo, assets.material);
    skis.castShadow = true;
    body.castShadow = true;
    armL.castShadow = true;
    armR.castShadow = true;
    root.add(skis, body, armL, armR);
    return {
      isMedic: true,
      root,
      skis,
      body,
      armL,
      armR,
      pos: new THREE.Vector3(),
      yaw: 0,
      bodyYaw: 0,
      scale: 1.0,
      skiPitch: 0,
      terrainRoll: 0,
      crouchAmt: 0,
      stepBob: 0,
      leanFwd: 0,
      state: 'IDLE',
      liftId: -1,
      carrier: null,
      slotOffset: 0.085,
      queueSnap: false,
      posInitialized: true,
      wasVisible: true,
      tbarSwayTrait: false,
      tbarSwayLat: 0,
      tbarSwayVelLat: 0,
      tbarSwayBlend: 0,
      exitHoldPos: new THREE.Vector3(),
      exitTimer: 0,
      exitSeenReturn: false,
      hasLastTrail: false,
      lastTrailPos: new THREE.Vector3(),
      hasLastTrailEdge: false,
      lastTrailLeft: new THREE.Vector3(),
      lastTrailRight: new THREE.Vector3(),
      sprayAccum: Math.random(),
    };
  }

  function aimArm(armMesh, shoulderW, gripW) {
    sArmDir.subVectors(gripW, shoulderW);
    const len = sArmDir.length();
    if (len > 1e-4) {
      sArmDir.multiplyScalar(1 / len);
      sArmQuat.setFromUnitVectors(Z_FWD, sArmDir);
    } else {
      sArmQuat.identity();
    }
    armMesh.position.copy(shoulderW);
    armMesh.quaternion.copy(sArmQuat);
    armMesh.scale.set(1, 1, clamp(len, 0.04, 0.22));
  }

  function poseMedicNaturalArms(medic) {
    const bodyPos = medic.body.position;
    const bodyQuat = medic.body.quaternion;

    sShoulderW.copy(SHOULDER_LOCAL_L).applyQuaternion(bodyQuat).add(bodyPos);
    sGripW[0].set(-0.078, 0.145, 0.035).applyQuaternion(bodyQuat).add(bodyPos);
    aimArm(medic.armL, sShoulderW, sGripW[0]);

    sShoulderW.copy(SHOULDER_LOCAL_R).applyQuaternion(bodyQuat).add(bodyPos);
    sGripW[1].set(0.078, 0.145, 0.035).applyQuaternion(bodyQuat).add(bodyPos);
    aimArm(medic.armR, sShoulderW, sGripW[1]);
  }

  function poseMedicTransforms(medic) {
    medic.bodyYaw = medic.yaw;
    sEuler.set(medic.skiPitch, medic.yaw, medic.terrainRoll, 'YXZ');
    sGearQuat.setFromEuler(sEuler);
    medic.skis.position.copy(medic.pos);
    medic.skis.quaternion.copy(sGearQuat);

    const crouchDrop = medic.crouchAmt * 0.065;
    sEuler.set(medic.leanFwd + medic.crouchAmt * 0.32, medic.yaw, 0, 'YXZ');
    sBodyQuat.setFromEuler(sEuler);
    medic.body.position.set(medic.pos.x, medic.pos.y + medic.stepBob - crouchDrop, medic.pos.z);
    medic.body.quaternion.copy(sBodyQuat);
  }

  function setStretcherUnfold(team, unfoldT) {
    const u = clamp(unfoldT, 0, 1);
    const halfW = THREE.MathUtils.lerp(0.011, HANDLE_HALF_W, u);
    team.poleL.position.set(-halfW, HANDLE_Y, 0);
    team.poleR.position.set(halfW, HANDLE_Y, 0);
    team.fabricMiddle.visible = u > 0.12;
    team.fabricMiddle.scale.set(Math.max(0.08, u), 1, 1);
    team.fabricMiddle.position.set(0, HANDLE_Y, 0);
  }

  function computeSpearCarryPose(leadMedic, outPos, outQuat) {
    const sideSign = leadMedic.slotOffset >= 0 ? -1 : 1;
    outPos.set(sideSign * 0.088, 0.145, 0.04).applyQuaternion(leadMedic.body.quaternion).add(leadMedic.body.position);
    sEuler.set(leadMedic.skiPitch, leadMedic.yaw, 0, 'YXZ');
    outQuat.setFromEuler(sEuler);
  }

  function computeStretcherCarryPose(leadPos, rearPos, outPos, outQuat) {
    const yl = sampleSurfaceY(leadPos.x, leadPos.z);
    const yr = sampleSurfaceY(rearPos.x, rearPos.z);
    const mx = 0.5 * (leadPos.x + rearPos.x);
    const mz = 0.5 * (leadPos.z + rearPos.z);
    const ym = sampleSurfaceY(mx, mz);

    const hFront = yl + CARRY_HEIGHT;
    const hRear = yr + CARRY_HEIGHT;
    const baseY = 0.5 * (hFront + hRear);
    const minClearY = ym + 0.062;
    const stY = Math.min(baseY + 0.065, Math.max(baseY, minClearY));

    sFrontHandleMid.set(leadPos.x, hFront, leadPos.z);
    sRearHandleMid.set(rearPos.x, hRear, rearPos.z);
    sFwdVec.subVectors(sFrontHandleMid, sRearHandleMid);
    if (sFwdVec.lengthSq() < 1e-6) sFwdVec.set(0, 0, 1);
    sFwdVec.normalize();

    sampleTerrainNormal(mx, mz, sMidNorm);
    sUpRef.copy(Y_UP).lerp(sMidNorm, 0.55).normalize();
    sRightVec.crossVectors(sUpRef, sFwdVec).normalize();
    sUpVec.crossVectors(sFwdVec, sRightVec).normalize();

    sStMatrix.makeBasis(sRightVec, sUpVec, sFwdVec);
    outQuat.setFromRotationMatrix(sStMatrix);
    outPos.set(mx, stY, mz);
  }

  function updateStretcherAndFourHands(team, stPos, stQuat) {
    setStretcherUnfold(team, 1.0);
    team.stretcher.position.copy(stPos);
    team.stretcher.quaternion.copy(stQuat);
    sStMatrix.compose(stPos, stQuat, sStScale);
    for (let k = 0; k < 4; k++) {
      sGripW[k].copy(GRIP_LOCAL[k]).applyMatrix4(sStMatrix);
    }

    const m0 = team.lead;
    const m1 = team.rear;
    sShoulderW.copy(SHOULDER_LOCAL_L).applyQuaternion(m0.body.quaternion).add(m0.body.position);
    aimArm(m0.armL, sShoulderW, sGripW[0]);
    sShoulderW.copy(SHOULDER_LOCAL_R).applyQuaternion(m0.body.quaternion).add(m0.body.position);
    aimArm(m0.armR, sShoulderW, sGripW[1]);

    sShoulderW.copy(SHOULDER_LOCAL_L).applyQuaternion(m1.body.quaternion).add(m1.body.position);
    aimArm(m1.armL, sShoulderW, sGripW[2]);
    sShoulderW.copy(SHOULDER_LOCAL_R).applyQuaternion(m1.body.quaternion).add(m1.body.position);
    aimArm(m1.armR, sShoulderW, sGripW[3]);
  }

  function updateSpearCarryVisuals(team, stPos, stQuat, collapse = true) {
    if (collapse) setStretcherUnfold(team, 0.0);
    team.stretcher.position.copy(stPos);
    team.stretcher.quaternion.copy(stQuat);

    const m0 = team.lead;
    const bPos = m0.body.position;
    const bQuat = m0.body.quaternion;
    const sideSign = m0.slotOffset >= 0 ? -1 : 1;

    sGripW[0].copy(SPEAR_GRIP_LOCAL).applyQuaternion(stQuat).add(stPos);
    if (sideSign < 0) {
      sShoulderW.copy(SHOULDER_LOCAL_L).applyQuaternion(bQuat).add(bPos);
      aimArm(m0.armL, sShoulderW, sGripW[0]);
      sShoulderW.copy(SHOULDER_LOCAL_R).applyQuaternion(bQuat).add(bPos);
      sGripW[1].set(0.078, 0.145, 0.035).applyQuaternion(bQuat).add(bPos);
      aimArm(m0.armR, sShoulderW, sGripW[1]);
    } else {
      sShoulderW.copy(SHOULDER_LOCAL_R).applyQuaternion(bQuat).add(bPos);
      aimArm(m0.armR, sShoulderW, sGripW[0]);
      sShoulderW.copy(SHOULDER_LOCAL_L).applyQuaternion(bQuat).add(bPos);
      sGripW[1].set(-0.078, 0.145, 0.035).applyQuaternion(bQuat).add(bPos);
      aimArm(m0.armL, sShoulderW, sGripW[1]);
    }

    poseMedicNaturalArms(team.rear);
  }

  function emitMedicTrailAndSpray(medic, speed, elapsedSec, camPos, dt, inVisual) {
    if (!inVisual) {
      medic.hasLastTrail = false;
      return;
    }
    if (trailsCtrl && speed > 0.25) {
      if (medic.hasLastTrail) {
        const dx = medic.pos.x - medic.lastTrailPos.x;
        const dz = medic.pos.z - medic.lastTrailPos.z;
        const seg = Math.hypot(dx, dz);
        if (seg >= 0.14 && seg <= 2.4) {
          trailsCtrl.addTrailSegment(
            medic.lastTrailPos.x,
            medic.lastTrailPos.y,
            medic.lastTrailPos.z,
            medic.pos.x,
            medic.pos.y,
            medic.pos.z,
            0.12,
            0.12,
            0.22,
            0.22,
            elapsedSec - dt,
            elapsedSec,
            false,
            0.05,
            0.05,
            medic.hasLastTrailEdge ? medic.lastTrailLeft : null,
            medic.hasLastTrailEdge ? medic.lastTrailRight : null,
            medic.lastTrailLeft,
            medic.lastTrailRight,
            medic.yaw
          );
          medic.hasLastTrailEdge = true;
          medic.lastTrailPos.copy(medic.pos);
        }
      } else {
        medic.lastTrailPos.copy(medic.pos);
        medic.hasLastTrail = true;
        medic.hasLastTrailEdge = false;
      }
    }
    if (sprayCtrl && camPos && speed > 0.85 && medic.pos.distanceToSquared(camPos) < 100 * 100) {
      medic.sprayAccum += dt * speed * 7.5;
      while (medic.sprayAccum >= 1) {
        medic.sprayAccum -= 1;
        const bx = -Math.sin(medic.yaw);
        const bz = -Math.cos(medic.yaw);
        sprayCtrl.emit(
          medic.pos.x + (Math.random() - 0.5) * 0.08,
          medic.pos.y + 0.02,
          medic.pos.z + (Math.random() - 0.5) * 0.08,
          bx * 0.16 + (Math.random() - 0.5) * 0.12,
          0.08 + Math.random() * 0.12,
          bz * 0.16 + (Math.random() - 0.5) * 0.12,
          0.045,
          0.35,
          0.25,
          elapsedSec
        );
      }
    }
  }

  function syncPatientOnStretcher(team, stPos, stQuat, inVisual) {
    if (!team.patient || !team.hasPatient) return;
    const sc = team.patient.scale || 1.0;
    const supineQuat = team.patient.isSnowboarder ? SUPINE_SNB_LOCAL_QUAT : SUPINE_SKI_LOCAL_QUAT;
    sPatientEndPos.set(0, 0.070, -0.182 * sc).applyQuaternion(stQuat).add(stPos);
    sPatientEndQuat.copy(stQuat).multiply(supineQuat);
    sPatientScale.setScalar(sc);
    sPatientMat.compose(sPatientEndPos, sPatientEndQuat, sPatientScale);
    skiersCtrl.syncRescuedSkier(team.patient, sPatientEndPos, sPatientMat, inVisual);
  }

  function enterLeg(team, legIdx, { startAtMid = false } = {}) {
    team.legIndex = legIdx;
    const leg = team.legs[legIdx];
    if (!leg) return;
    if (leg.kind === 'RIDE_LIFT') {
      const ls = getLiftById.get(leg.liftId);
      const gate = getLiftGatePos(ls);
      team.liftGatePos.copy(gate.pos);
      team.liftGateYaw = gate.yaw;
      team.lead.state = 'APPROACH';
      team.rear.state = 'APPROACH';
      team.lead.carrier = null;
      team.rear.carrier = null;
      team.lead.slotOffset = ls.isReversed ? -0.085 : 0.085;
      team.rear.slotOffset = ls.isReversed ? 0.085 : -0.085;
      team.state = 'LIFT_APPROACH';
      team.statusText = `Approaching ${ls.name}`;
    } else {
      team.pathDist = startAtMid ? 0 : HALF_SPAN;
      team.curSpeed = startAtMid ? 0.05 : 0.25;
      team.state = 'SKI_STRETCHER';
      team.statusText =
        leg.statusLabel || (team.hasPatient ? 'Evacuating patient' : 'Skiing to injured skier');
    }
  }

  function spawnTeamForPatient(person) {
    const targetPos = person.pos.clone();
    targetPos.y = sampleSurfaceY(targetPos.x, targetPos.z);

    const approach = planApproachFromBothSpawns(targetPos, person);
    const teamGroup = new THREE.Group();
    const lead = createMedicUnit();
    const rear = createMedicUnit();
    const stretcher = new THREE.Group();
    const poleL = new THREE.Mesh(assets.poleGeo, assets.material);
    const poleR = new THREE.Mesh(assets.poleGeo, assets.material);
    const fabricMiddle = new THREE.Mesh(assets.fabricMiddleGeo, assets.material);
    poleL.castShadow = true;
    poleR.castShadow = true;
    fabricMiddle.castShadow = true;
    stretcher.add(poleL, poleR, fabricMiddle);

    teamGroup.add(lead.root, rear.root, stretcher);
    group.add(teamGroup);

    const spPos = approach.spawn.pos;
    lead.pos.set(spPos.x, sampleSurfaceY(spPos.x, spPos.z) + 0.016, spPos.z);
    rear.pos.set(spPos.x - 0.16, sampleSurfaceY(spPos.x - 0.16, spPos.z) + 0.016, spPos.z - 0.16);
    lead.yaw = 0;
    rear.yaw = 0;

    const team = {
      id: nextTeamId++,
      group: teamGroup,
      lead,
      rear,
      stretcher,
      poleL,
      poleR,
      fabricMiddle,
      pickMeshes: [lead.body, rear.body, poleL, poleR, fabricMiddle],
      patient: person,
      patientPos: targetPos,
      hasPatient: false,
      spawn: approach.spawn,
      legs: approach.legs,
      legIndex: 0,
      state: 'LIFT_APPROACH',
      stateTimer: 0,
      pathDist: 0,
      curSpeed: 0,
      liftGatePos: new THREE.Vector3(),
      liftGateYaw: 0,
      focusPos: lead.pos.clone(),
      focusYaw: 0,
      patientStartPos: new THREE.Vector3(),
      patientStartQuat: new THREE.Quaternion(),
      statusText: `Dispatched from ${approach.spawn.label}`,
      wasVisible: true,
    };
    setStretcherUnfold(team, 0.0);
    lead.body.userData.medicTeamId = team.id;
    rear.body.userData.medicTeamId = team.id;
    poleL.userData.medicTeamId = team.id;
    poleR.userData.medicTeamId = team.id;
    fabricMiddle.userData.medicTeamId = team.id;

    teams.push(team);
    enterLeg(team, 0);
    return team;
  }

  function dispatch(person) {
    if (!person || currentSeason !== 'winter' || person.state === 'EVACUATED') return null;
    if (person.rescueDispatched || person.state === 'RESCUED') {
      return (
        teams.find((t) => t.patient === person) ||
        (pendingQueue.includes(person) ? { queued: true, patient: person } : null)
      );
    }

    person.rescueDispatched = true;
    if (teams.length < MAX_ACTIVE_TEAMS) {
      return spawnTeamForPatient(person);
    }
    pendingQueue.push(person);
    return { queued: true, patient: person };
  }

  function updateLiftBoardRide(team, leg, dt, elapsedSec, camPos, inVisual) {
    const ls = getLiftById.get(leg.liftId);
    if (!ls || !ls.active) {
      skiersCtrl.removeMedicFromLifts(team.lead);
      skiersCtrl.removeMedicFromLifts(team.rear);
      team.lead.state = 'REGROUPED';
      team.rear.state = 'REGROUPED';
      return true;
    }

    const medics = [team.lead, team.rear];
    for (let mi = 0; mi < 2; mi++) {
      const m = medics[mi];
      if (m.state === 'QUEUE') {
        const targetYaw = skiersCtrl.getTbarQueueTargetInto(leg.liftId, m, sWaitPos, sQueueInfo);
        const dxQ = sWaitPos.x - m.pos.x;
        const dzQ = sWaitPos.z - m.pos.z;
        const distQ = Math.hypot(dxQ, dzQ);
        if (distQ > 0.035) {
          const walkSpeed = sQueueInfo.inBatch
            ? ls.id === 8
              ? 1.65
              : 1.45
            : ls.id === 8
              ? 1.45
              : 1.15;
          const step = Math.min(distQ, dt * walkSpeed);
          m.pos.x += (dxQ / distQ) * step;
          m.pos.z += (dzQ / distQ) * step;
          m.yaw = lerpAngle(m.yaw, Math.atan2(dxQ, dzQ), Math.min(1, dt * 14.0));
        } else {
          m.pos.x = sWaitPos.x;
          m.pos.z = sWaitPos.z;
          m.yaw = lerpAngle(m.yaw, targetYaw, Math.min(1, dt * 16.0));
        }
        sampleMedicSurface(m.pos.x, m.pos.z, m.yaw, sSurf);
        m.pos.y = sSurf.y;
        m.skiPitch = sSurf.pitch;
        m.terrainRoll = sSurf.terrainRoll;
        m.leanFwd = 0;
        m.stepBob = 0;
        m.crouchAmt = 0;
        m.posInitialized = true;
      } else if (m.state === 'RIDING') {
        const car = m.carrier;
        if (!car) {
          m.state = 'MEDIC_DISEMBARKED';
          continue;
        }
        liftsCtrl.sampleCableDistInto(ls.upCable, car.riderS, sRiderPos, sRiderDir);
        const hLen = Math.hypot(sRiderDir.x, sRiderDir.z) || 1.0;
        const dirHx = sRiderDir.x / hLen;
        const dirHz = sRiderDir.z / hLen;
        const rx = -dirHz;
        const rz = dirHx;
        const px = sRiderPos.x + rx * m.slotOffset;
        const pz = sRiderPos.z + rz * m.slotOffset;
        m.yaw = Math.atan2(dirHx, dirHz);
        sampleMedicSurface(px, pz, m.yaw, sSurf);
        m.pos.set(px, sSurf.y, pz);
        m.skiPitch = sSurf.pitch;
        m.terrainRoll = sSurf.terrainRoll;
        m.leanFwd = 0;
        m.stepBob = 0;
        m.crouchAmt = 0;
        m.posInitialized = true;

        if (!car.isOccupied) {
          let barLat = 0;
          if (car.riders.length === 1) {
            barLat = (car.riders[0].tbarSwayLat || 0) * 0.85;
          } else if (car.riders.length >= 2) {
            const r0 = car.riders[0];
            const r1 = car.riders[1];
            barLat =
              0.5 * (r0.slotOffset + (r0.tbarSwayLat || 0) + r1.slotOffset + (r1.tbarSwayLat || 0));
          }
          const barX = sRiderPos.x - dirHx * 0.055 + rx * barLat;
          const barZ = sRiderPos.z - dirHz * 0.055 + rz * barLat;
          car.barPos.set(barX, sampleSurfaceY(barX, barZ) + 0.19, barZ);
          car.barYaw = m.yaw;
          car.isOccupied = true;
        }
      } else if (m.state === 'EXIT_GUIDE') {
        const car = m.carrier;
        if (!car || car.guideRider !== m) {
          m.carrier = null;
          m.state = 'MEDIC_DISEMBARKED';
          continue;
        }
        if (ls.speedU > 0.05) m.exitTimer += dt;
        liftsCtrl.getCarrierPoseInto(ls, car, sCarPos, sCarDir);

        const moveAlpha = Math.min(1, dt * 3.8);
        m.pos.x += (m.exitHoldPos.x - m.pos.x) * moveAlpha;
        m.pos.z += (m.exitHoldPos.z - m.pos.z) * moveAlpha;

        if (car.side === 'down') m.exitSeenReturn = true;
        const downDist = car.side === 'down' ? car.segU * ls.downCable.totalLen : 0;

        const toCarYaw = Math.atan2(sCarPos.x - m.pos.x, sCarPos.z - m.pos.z);
        m.yaw = lerpAngle(m.yaw, toCarYaw, Math.min(1, dt * 4.5));
        sampleMedicSurface(m.pos.x, m.pos.z, m.yaw, sSurf);
        m.pos.y = sSurf.y;
        m.skiPitch = sSurf.pitch;
        m.terrainRoll = sSurf.terrainRoll;
        m.leanFwd = 0;
        m.stepBob = 0;
        m.crouchAmt = 0;

        const returnFrac =
          car.side === 'down' ? Math.min(1, downDist / Math.max(0.2, ls.disembarkOffsetU)) : 0;
        const handX = m.pos.x + Math.sin(m.yaw) * 0.085;
        const handZ = m.pos.z + Math.cos(m.yaw) * 0.085;
        const handY = m.pos.y + 0.23 + returnFrac * 0.06;
        const hdx = sCarPos.x - handX;
        const hdy = sCarPos.y - handY;
        const hdz = sCarPos.z - handZ;
        const hLen3 = Math.max(0.15, Math.hypot(hdx, hdy, hdz));
        const bx = handX - (hdx / hLen3) * 0.14;
        const bz = handZ - (hdz / hLen3) * 0.14;
        const by = Math.max(handY - (hdy / hLen3) * 0.14, sampleSurfaceY(bx, bz) + 0.05);
        car.barPos.set(bx, by, bz);
        car.barYaw = Math.atan2(hdx, hdz);
        car.isOccupied = true;
        car.isGuiding = true;

        const shouldRelease =
          (car.side === 'down' && downDist >= ls.disembarkOffsetU - 0.18) ||
          (m.exitSeenReturn && car.side !== 'down') ||
          car.side === 'bot_turn' ||
          m.exitTimer > 6.0;
        if (shouldRelease) {
          liftsCtrl.startGuideRetract(car, car.barPos, car.barYaw);
          car.guideRider = null;
          car.isOccupied = false;
          car.isGuiding = false;
          m.carrier = null;
          m.state = 'MEDIC_DISEMBARKED';
        }
      } else if (m.state === 'MEDIC_DISEMBARKED') {
        const reg = (mi === 1 && leg.regroupRearPos) || leg.regroupPos || getLiftTopExitPos(ls);
        const useExactRear = mi === 1 && Boolean(leg.regroupRearPos);
        const offBack = mi === 1 && !useExactRear ? -HALF_SPAN * 2 : 0;
        const regYaw = leg.regroupYaw ?? m.yaw;
        const tx = reg.x + Math.sin(regYaw) * offBack;
        const tz = reg.z + Math.cos(regYaw) * offBack;
        const dx = tx - m.pos.x;
        const dz = tz - m.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > 0.08) {
          const step = Math.min(d, dt * 1.15);
          m.pos.x += (dx / d) * step;
          m.pos.z += (dz / d) * step;
          m.yaw = lerpAngle(m.yaw, Math.atan2(dx, dz), Math.min(1, dt * 8));
        } else {
          m.pos.x = tx;
          m.pos.z = tz;
          m.yaw = lerpAngle(m.yaw, regYaw, Math.min(1, dt * 8));
          m.state = 'REGROUPED';
        }
        sampleMedicSurface(m.pos.x, m.pos.z, m.yaw, sSurf);
        m.pos.y = sSurf.y;
        m.skiPitch = sSurf.pitch;
        m.terrainRoll = sSurf.terrainRoll;
        m.leanFwd = 0;
        m.stepBob = 0;
        m.crouchAmt = 0;
      } else {
        // REGROUPED: lead medic waits facing slightly back until rear medic arrives
        const regYaw = leg.regroupYaw ?? m.yaw;
        const waitYaw = mi === 0 && team.rear.state !== 'REGROUPED' ? wrapAngle(regYaw + Math.PI * 0.72) : regYaw;
        m.yaw = lerpAngle(m.yaw, waitYaw, Math.min(1, dt * 6));
        sampleMedicSurface(m.pos.x, m.pos.z, m.yaw, sSurf);
        m.pos.y = sSurf.y;
        m.skiPitch = sSurf.pitch;
        m.terrainRoll = sSurf.terrainRoll;
      }
      poseMedicTransforms(m);
    }

    computeSpearCarryPose(team.lead, sShStPos, sShStQuat);
    updateSpearCarryVisuals(team, sShStPos, sShStQuat);

    if (team.lead.state === 'RIDING' || team.rear.state === 'RIDING') {
      team.statusText = `Riding ${ls.name}`;
    } else if (team.lead.state === 'REGROUPED' && team.rear.state !== 'REGROUPED') {
      team.statusText = `Waiting for partner at ${ls.name} summit`;
    } else if (team.lead.state === 'QUEUE' || team.rear.state === 'QUEUE') {
      team.statusText = `Boarding ${ls.name}`;
    }

    if (team.lead.state === 'RIDING' && team.rear.state === 'RIDING' && team.lead.carrier === team.rear.carrier) {
      team.focusPos.copy(team.lead.pos).lerp(team.rear.pos, 0.5);
      team.focusYaw = team.lead.yaw;
    } else {
      const focusM = team.lead.state === 'QUEUE' ? team.lead : team.rear.state === 'QUEUE' ? team.rear : team.lead;
      team.focusPos.copy(focusM.pos);
      team.focusYaw = focusM.yaw;
    }

    if (inVisual) emitMedicTrailAndSpray(team.lead, 0.3, elapsedSec, camPos, dt, false);

    return team.lead.state === 'REGROUPED' && team.rear.state === 'REGROUPED';
  }

  function updateTeam(team, dt, elapsedSec, camPos, culler) {
    const inVisual =
      !culler ||
      culler.isInVisualView(team.lead.pos, 2.2) ||
      culler.isInVisualView(team.rear.pos, 2.2);

    if (team.state === 'LIFT_APPROACH') {
      const leg = team.legs[team.legIndex];
      const ls = getLiftById.get(leg.liftId);
      const medics = [team.lead, team.rear];
      let maxDist = 0;
      for (let mi = 0; mi < 2; mi++) {
        const m = medics[mi];
        const off = mi === 1 ? -0.35 : 0;
        const tx = team.liftGatePos.x + Math.sin(team.liftGateYaw) * off;
        const tz = team.liftGatePos.z + Math.cos(team.liftGateYaw) * off;
        const dx = tx - m.pos.x;
        const dz = tz - m.pos.z;
        const d = Math.hypot(dx, dz);
        if (d > maxDist) maxDist = d;
        if (d > 0.06) {
          const step = Math.min(d, dt * WALK_SPEED);
          m.pos.x += (dx / d) * step;
          m.pos.z += (dz / d) * step;
          m.yaw = lerpAngle(m.yaw, Math.atan2(dx, dz), Math.min(1, dt * 10));
        } else {
          m.yaw = lerpAngle(m.yaw, team.liftGateYaw, Math.min(1, dt * 10));
        }
        sampleMedicSurface(m.pos.x, m.pos.z, m.yaw, sSurf);
        m.pos.y = sSurf.y;
        m.skiPitch = sSurf.pitch;
        m.terrainRoll = sSurf.terrainRoll;
        m.leanFwd = 0;
        m.stepBob = 0;
        m.crouchAmt = 0;
        poseMedicTransforms(m);
      }
      computeSpearCarryPose(team.lead, sShStPos, sShStQuat);
      updateSpearCarryVisuals(team, sShStPos, sShStQuat);
      team.focusPos.copy(team.lead.pos);
      team.focusYaw = team.lead.yaw;
      if (maxDist <= 1.65) {
        skiersCtrl.enqueueMedicsPriority(leg.liftId, team.lead, team.rear);
        team.state = 'LIFT_BOARD_RIDE';
        team.statusText = `Boarding ${ls.name}`;
      }
    } else if (team.state === 'LIFT_BOARD_RIDE') {
      const leg = team.legs[team.legIndex];
      const done = updateLiftBoardRide(team, leg, dt, elapsedSec, camPos, inVisual);
      if (done) {
        team.state = 'DEPLOY_STRETCHER';
        team.stateTimer = 0;
        team.statusText = 'Deploying stretcher';
      }
    } else if (team.state === 'DEPLOY_STRETCHER' || team.state === 'STOW_STRETCHER') {
      const dur = 0.85;
      team.stateTimer += dt;
      const rawT = clamp(team.stateTimer / dur, 0, 1);
      const t = team.state === 'DEPLOY_STRETCHER' ? smoothstep(0, 1, rawT) : 1 - smoothstep(0, 1, rawT);

      const nextLeg = team.state === 'DEPLOY_STRETCHER' ? team.legs[team.legIndex + 1] : null;
      if (nextLeg?.kind === 'SKI_STRETCHER') {
        sampleCompiledPath(nextLeg.path, 2 * HALF_SPAN, sLeadPos, sLeadDir);
        sampleCompiledPath(nextLeg.path, 0, sRearPos, sRearDir);
      } else {
        sLeadPos.copy(team.lead.pos);
        sRearPos.copy(team.rear.pos);
        sLeadDir.set(Math.sin(team.lead.yaw), 0, Math.cos(team.lead.yaw));
        sRearDir.copy(sLeadDir);
      }

      team.lead.pos.lerp(sLeadPos, Math.min(1, dt * 5));
      team.rear.pos.lerp(sRearPos, Math.min(1, dt * 5));
      team.lead.yaw = lerpAngle(team.lead.yaw, Math.atan2(sLeadDir.x, sLeadDir.z), Math.min(1, dt * 6));
      team.rear.yaw = lerpAngle(team.rear.yaw, Math.atan2(sRearDir.x, sRearDir.z), Math.min(1, dt * 6));

      for (const m of [team.lead, team.rear]) {
        sampleMedicSurface(m.pos.x, m.pos.z, m.yaw, sSurf);
        m.pos.y = sSurf.y;
        m.skiPitch = sSurf.pitch;
        m.terrainRoll = sSurf.terrainRoll;
        m.leanFwd = 0;
        m.stepBob = 0;
        m.crouchAmt = 0;
        poseMedicTransforms(m);
      }

      computeSpearCarryPose(team.lead, sShStPos, sShStQuat);
      computeStretcherCarryPose(team.lead.pos, team.rear.pos, sCarryStPos, sCarryStQuat);
      sStPos.lerpVectors(sShStPos, sCarryStPos, t);
      sStQuat.slerpQuaternions(sShStQuat, sCarryStQuat, t);
      setStretcherUnfold(team, smoothstep(0.25, 0.90, t));
      if (t < 0.45) {
        updateSpearCarryVisuals(team, sStPos, sStQuat, false);
      } else {
        updateStretcherAndFourHands(team, sStPos, sStQuat);
      }

      team.focusPos.copy(sStPos);
      team.focusYaw = team.lead.yaw;

      if (rawT >= 1) {
        enterLeg(team, team.legIndex + 1);
      }
    } else if (team.state === 'SKI_STRETCHER') {
      const leg = team.legs[team.legIndex];
      const path = leg.path;
      const previewS = Math.min(Math.max(HALF_SPAN, path.totalLen - HALF_SPAN), team.pathDist + 0.05);
      sampleCompiledPath(path, previewS + HALF_SPAN, sLeadPos, sLeadDir);
      sampleCompiledPath(path, previewS - HALF_SPAN, sRearPos, sRearDir);
      const localGrade = (sLeadPos.y - sRearPos.y) / (2 * HALF_SPAN);
      const isClimbingNow = Boolean(leg.isClimb) || localGrade > 0.045;

      const targetSpd = isClimbingNow
        ? CLIMB_SPEED
        : team.hasPatient
        ? LOADED_SKI_SPEED
        : EMPTY_SKI_SPEED;
      const maxDist = Math.max(HALF_SPAN, path.totalLen - HALF_SPAN);
      const remDist = Math.max(0, maxDist - team.pathDist);
      const stopBlend = leg.isToTarget || leg.isToLift || leg.isToExit ? clamp(remDist / 1.5, 0.28, 1.0) : 1.0;
      const desired = targetSpd * stopBlend;
      team.curSpeed += (desired - team.curSpeed) * Math.min(1, dt * 3.5);
      team.pathDist = Math.min(maxDist, team.pathDist + team.curSpeed * dt);

      const sLead = team.pathDist + HALF_SPAN;
      const sRear = team.pathDist - HALF_SPAN;
      sampleCompiledPath(path, sLead, sLeadPos, sLeadDir);
      sampleCompiledPath(path, sRear, sRearPos, sRearDir);

      const bobAmp = isClimbingNow ? 0.012 : 0;
      const climbPhase = elapsedSec * 5.2;
      const chordYaw = Math.atan2(sLeadPos.x - sRearPos.x, sLeadPos.z - sRearPos.z);

      team.lead.pos.copy(sLeadPos);
      team.lead.yaw = lerpAngle(Math.atan2(sLeadDir.x, sLeadDir.z), chordYaw, 0.80);
      sampleMedicSurface(team.lead.pos.x, team.lead.pos.z, team.lead.yaw, sSurf);
      team.lead.pos.y = sSurf.y;
      team.lead.skiPitch = sSurf.pitch;
      team.lead.terrainRoll = sSurf.terrainRoll;
      team.lead.leanFwd = isClimbingNow ? 0.14 : 0.06;
      team.lead.stepBob = Math.abs(Math.sin(climbPhase)) * bobAmp;
      team.lead.crouchAmt = 0;

      team.rear.pos.copy(sRearPos);
      team.rear.yaw = lerpAngle(Math.atan2(sRearDir.x, sRearDir.z), chordYaw, 0.80);
      sampleMedicSurface(team.rear.pos.x, team.rear.pos.z, team.rear.yaw, sSurf);
      team.rear.pos.y = sSurf.y;
      team.rear.skiPitch = sSurf.pitch;
      team.rear.terrainRoll = sSurf.terrainRoll;
      team.rear.leanFwd = isClimbingNow ? 0.14 : 0.06;
      team.rear.stepBob = Math.abs(Math.cos(climbPhase)) * bobAmp;
      team.rear.crouchAmt = 0;

      poseMedicTransforms(team.lead);
      poseMedicTransforms(team.rear);
      computeStretcherCarryPose(team.lead.pos, team.rear.pos, sStPos, sStQuat);
      updateStretcherAndFourHands(team, sStPos, sStQuat);
      syncPatientOnStretcher(team, sStPos, sStQuat, inVisual);

      emitMedicTrailAndSpray(team.lead, team.curSpeed, elapsedSec, camPos, dt, inVisual);
      emitMedicTrailAndSpray(team.rear, team.curSpeed, elapsedSec, camPos, dt, inVisual);

      team.focusPos.copy(sStPos);
      team.focusYaw = team.lead.yaw;

      if (team.pathDist >= maxDist - 1e-3) {
        if (leg.isToLift) {
          team.state = 'STOW_STRETCHER';
          team.stateTimer = 0;
          team.statusText = 'Stowing stretcher for lift';
        } else if (leg.isToTarget) {
          team.state = 'LOAD_PATIENT';
          team.stateTimer = 0;
          team.lead.hasLastTrail = false;
          team.rear.hasLastTrail = false;
          team.statusText = 'Loading injured skier';
        } else if (leg.isToExit) {
          team.state = 'ENTER_BUILDING';
          team.stateTimer = 0;
          team.statusText = `Entering ${leg.exitBuilding?.label || 'station'}`;
        } else if (team.legIndex + 1 < team.legs.length) {
          // Seamless leg advance (e.g. Chairlift bridge -> Спуск "До підсадки" climb)
          enterLeg(team, team.legIndex + 1);
        }
      }
    } else if (team.state === 'LOAD_PATIENT') {
      const dur = 2.6;
      team.stateTimer += dt;
      const t = team.stateTimer;

      // Ground-rest stretcher pose at mid point
      const mx = 0.5 * (team.lead.pos.x + team.rear.pos.x);
      const mz = 0.5 * (team.lead.pos.z + team.rear.pos.z);
      const groundY = sampleSurfaceY(mx, mz) + 0.008;

      computeStretcherCarryPose(team.lead.pos, team.rear.pos, sCarryStPos, sCarryStQuat);
      sShStPos.set(mx, groundY, mz);
      sShStQuat.copy(sCarryStQuat);

      let liftAmt = 1.0;
      let crouch = 0.0;
      if (t < 0.6) {
        const k = smoothstep(0, 0.6, t);
        liftAmt = 1.0 - k;
        crouch = k;
      } else if (t < 1.9) {
        liftAmt = 0.0;
        crouch = 1.0;
      } else {
        const k = smoothstep(1.9, dur, t);
        liftAmt = k;
        crouch = 1.0 - k;
      }

      team.lead.crouchAmt = crouch;
      team.rear.crouchAmt = crouch;
      poseMedicTransforms(team.lead);
      poseMedicTransforms(team.rear);

      sStPos.lerpVectors(sShStPos, sCarryStPos, liftAmt);
      sStQuat.copy(sCarryStQuat);
      team.stretcher.position.copy(sStPos);
      team.stretcher.quaternion.copy(sStQuat);

      if (t >= 0.6 && !team.hasPatient && team.patient) {
        team.hasPatient = true;
        skiersCtrl.beginSkierRescue(team.patient);
        team.patientStartPos.copy(team.patient.pos);
        sEuler.set(0, team.patient.yaw || 0, team.patient.fallLieAngle || 1.48, 'YXZ');
        team.patientStartQuat.setFromEuler(sEuler);
      }

      if (team.hasPatient && team.patient) {
        const sc = team.patient.scale || 1.0;
        const supineQuat = team.patient.isSnowboarder ? SUPINE_SNB_LOCAL_QUAT : SUPINE_SKI_LOCAL_QUAT;
        sPatientEndPos.set(0, 0.070, -0.182 * sc).applyQuaternion(sStQuat).add(sStPos);
        sPatientEndQuat.copy(sStQuat).multiply(supineQuat);

        if (t < 1.9) {
          const arcT = smoothstep(0.6, 1.9, t);
          sPatientCurPos.lerpVectors(team.patientStartPos, sPatientEndPos, arcT);
          sPatientCurPos.y += Math.sin(arcT * Math.PI) * 0.16;
          sPatientCurQuat.slerpQuaternions(team.patientStartQuat, sPatientEndQuat, arcT);
          sPatientScale.setScalar(sc);
          sPatientMat.compose(sPatientCurPos, sPatientCurQuat, sPatientScale);
          skiersCtrl.syncRescuedSkier(team.patient, sPatientCurPos, sPatientMat, inVisual);

          // Medics reach toward patient while placing them on the stretcher
          const reachMix = Math.sin(arcT * Math.PI);
          sStMatrix.compose(sStPos, sStQuat, sStScale);
          for (let k = 0; k < 4; k++) {
            sGripW[k].copy(GRIP_LOCAL[k]).applyMatrix4(sStMatrix).lerp(sPatientCurPos, reachMix * 0.55);
          }
          sShoulderW.copy(SHOULDER_LOCAL_L).applyQuaternion(team.lead.body.quaternion).add(team.lead.body.position);
          aimArm(team.lead.armL, sShoulderW, sGripW[0]);
          sShoulderW.copy(SHOULDER_LOCAL_R).applyQuaternion(team.lead.body.quaternion).add(team.lead.body.position);
          aimArm(team.lead.armR, sShoulderW, sGripW[1]);
          sShoulderW.copy(SHOULDER_LOCAL_L).applyQuaternion(team.rear.body.quaternion).add(team.rear.body.position);
          aimArm(team.rear.armL, sShoulderW, sGripW[2]);
          sShoulderW.copy(SHOULDER_LOCAL_R).applyQuaternion(team.rear.body.quaternion).add(team.rear.body.position);
          aimArm(team.rear.armR, sShoulderW, sGripW[3]);
        } else {
          updateStretcherAndFourHands(team, sStPos, sStQuat);
          syncPatientOnStretcher(team, sStPos, sStQuat, inVisual);
        }
      } else {
        updateStretcherAndFourHands(team, sStPos, sStQuat);
      }

      team.focusPos.copy(sStPos);
      team.focusYaw = team.lead.yaw;

      if (t >= dur) {
        team.lead.crouchAmt = 0;
        team.rear.crouchAmt = 0;
        const evacLegs = planEvacuation(sStPos.clone(), team.patient);
        team.legs = evacLegs;
        enterLeg(team, 0, { startAtMid: true });
      }
    } else if (team.state === 'ENTER_BUILDING') {
      const dur = 1.05;
      team.stateTimer += dt;
      const t = clamp(team.stateTimer / dur, 0, 1);
      const leg = team.legs[team.legIndex];
      const eb = leg?.exitBuilding || exitByKey.get('center');
      const dx = eb.interiorPos.x - team.lead.pos.x;
      const dz = eb.interiorPos.z - team.lead.pos.z;
      const d = Math.hypot(dx, dz);
      const step = Math.min(d, dt * 1.15);
      if (d > 1e-4) {
        const vx = (dx / d) * step;
        const vz = (dz / d) * step;
        team.lead.pos.x += vx;
        team.lead.pos.z += vz;
        team.rear.pos.x += vx;
        team.rear.pos.z += vz;
        const enterYaw = Math.atan2(dx, dz);
        team.lead.yaw = lerpAngle(team.lead.yaw, enterYaw, Math.min(1, dt * 8));
        team.rear.yaw = lerpAngle(team.rear.yaw, enterYaw, Math.min(1, dt * 8));
      }
      for (const m of [team.lead, team.rear]) {
        sampleMedicSurface(m.pos.x, m.pos.z, m.yaw, sSurf);
        m.pos.y = sSurf.y;
        m.skiPitch = sSurf.pitch;
        m.terrainRoll = sSurf.terrainRoll;
        poseMedicTransforms(m);
      }
      computeStretcherCarryPose(team.lead.pos, team.rear.pos, sStPos, sStQuat);
      updateStretcherAndFourHands(team, sStPos, sStQuat);
      syncPatientOnStretcher(team, sStPos, sStQuat, inVisual);
      team.focusPos.copy(sStPos);

      if (t >= 1) {
        return true; // finished!
      }
    }

    team.group.visible = inVisual && currentSeason === 'winter';
    team.wasVisible = team.group.visible;
    return false;
  }

  function update(dt, elapsedSec = 0, camPos = null, viewCuller = null) {
    if (currentSeason !== 'winter') return;
    for (let i = teams.length - 1; i >= 0; i--) {
      const team = teams[i];
      const done = updateTeam(team, dt, elapsedSec, camPos, viewCuller);
      if (done) {
        skiersCtrl.removeMedicFromLifts?.(team.lead);
        skiersCtrl.removeMedicFromLifts?.(team.rear);
        group.remove(team.group);
        if (team.patient) {
          skiersCtrl.finishSkierRescue(team.patient);
        }
        teams.splice(i, 1);
        while (teams.length < MAX_ACTIVE_TEAMS && pendingQueue.length > 0) {
          const nextP = pendingQueue.shift();
          if (nextP && nextP.state !== 'EVACUATED') {
            spawnTeamForPatient(nextP);
          }
        }
        onTeamFinished?.(team);
      }
    }
  }

  function setSeason(season) {
    currentSeason = season === 'summer' ? 'summer' : 'winter';
    group.visible = currentSeason === 'winter';
  }

  function getPickableMeshes() {
    const out = [];
    for (let i = 0; i < teams.length; i++) {
      const t = teams[i];
      if (t.wasVisible) {
        out.push(t.lead.body, t.rear.body, t.poleL, t.poleR);
        if (t.fabricMiddle.visible) out.push(t.fabricMiddle);
      }
    }
    return out;
  }

  function resolveTeamId(mesh) {
    return mesh?.userData?.medicTeamId ?? -1;
  }

  function getTeamById(id) {
    for (let i = 0; i < teams.length; i++) {
      if (teams[i].id === id) return teams[i];
    }
    return null;
  }

  function getPrimaryTeam() {
    return teams[0] || null;
  }

  function getStateSummary() {
    return {
      activeCount: teams.length,
      queuedCount: pendingQueue.length,
      teams: teams.map((t) => ({
        id: t.id,
        state: t.state,
        spawn: t.spawn.key,
        hasPatient: t.hasPatient,
        legIndex: t.legIndex,
        legCount: t.legs.length,
        statusText: t.statusText,
        leadPos: t.lead.pos.toArray(),
        rearPos: t.rear.pos.toArray(),
        leadSlotOffset: t.lead.slotOffset,
        rearSlotOffset: t.rear.slotOffset,
        leadLiftState: t.lead.state,
        rearLiftState: t.rear.state,
        stretcherPos: t.stretcher.position.toArray(),
        fabricVisible: t.fabricMiddle.visible,
        patientId: t.patient?.id ?? -1,
        legsSummary: t.legs.map((l) => ({
          kind: l.kind,
          liftId: l.liftId,
          isClimb: Boolean(l.isClimb),
          isToTarget: Boolean(l.isToTarget),
          isToExit: Boolean(l.isToExit),
          exit: l.exitBuilding?.key || null,
        })),
      })),
    };
  }

  return {
    group,
    material: assets.material,
    dispatch,
    update,
    setSeason,
    hasActiveTeams: () => teams.length > 0 || pendingQueue.length > 0,
    getActiveTeams: () => teams,
    getPendingCount: () => pendingQueue.length,
    getTeamById,
    getPrimaryTeam,
    getPickableMeshes,
    resolveTeamId,
    getStateSummary,
  };
}
