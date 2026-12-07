import * as THREE from 'three';
import { HIDDEN_MATRIX } from './culling.js';

function mergeBodyPartsWithSit(parts, sitParts = null) {
  let totalV = 0;
  let totalI = 0;
  for (const p of parts) {
    totalV += p.geo.attributes.position.count;
    totalI += p.geo.index ? p.geo.index.count : p.geo.attributes.position.count;
  }
  const pos = new Float32Array(totalV * 3);
  const norm = new Float32Array(totalV * 3);
  const sitPos = sitParts ? new Float32Array(totalV * 3) : null;
  const sitNorm = sitParts ? new Float32Array(totalV * 3) : null;
  const partAttr = new Float32Array(totalV);
  const idx = new Uint32Array(totalI);
  let vo = 0;
  let io = 0;
  for (let pi = 0; pi < parts.length; pi++) {
    const p = parts[pi];
    const g = p.geo;
    const vc = g.attributes.position.count;
    pos.set(g.attributes.position.array, vo * 3);
    norm.set(g.attributes.normal.array, vo * 3);
    if (sitParts) {
      const sg = sitParts[pi].geo;
      sitPos.set(sg.attributes.position.array, vo * 3);
      sitNorm.set(sg.attributes.normal.array, vo * 3);
    }
    partAttr.fill(p.part, vo, vo + vc);
    if (g.index) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[io + k] = gi[k] + vo;
      io += gi.length;
    } else {
      for (let k = 0; k < vc; k++) idx[io + k] = vo + k;
      io += vc;
    }
    vo += vc;
  }
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  out.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  if (sitPos && sitNorm) {
    out.setAttribute('aSitPos', new THREE.BufferAttribute(sitPos, 3));
    out.setAttribute('aSitNormal', new THREE.BufferAttribute(sitNorm, 3));
  }
  out.setAttribute('aPart', new THREE.BufferAttribute(partAttr, 1));
  out.setIndex(new THREE.BufferAttribute(idx, 1));
  return out;
}

function makeTrapezoidTorso(topR, botR, h) {
  // 6-face tapered trapezoidal prism (12 tris vs 28 tris for 7-seg cylinder)
  const t = new THREE.CylinderGeometry(topR, botR, h, 4, 1);
  t.rotateY(Math.PI * 0.25);
  t.scale(1.18, 1.0, 0.76);
  t.computeVertexNormals();
  return t;
}

function makeSittingPoseParts({ hasPoles, isAero, isSnowboarder }) {
  // Topology matches standing pose 1-to-1 so GPU morphing requires 0 extra draw calls
  const sit = [];

  const torso = makeTrapezoidTorso(isAero ? 0.046 : 0.048, isAero ? 0.060 : 0.064, isAero ? 0.15 : isSnowboarder ? 0.155 : 0.16);
  torso.rotateX(-0.08); // Slight relaxed lean against chair backrest
  torso.translate(0, 0.228, -0.024);
  sit.push({ geo: torso, part: 1 });

  const armW = isAero ? 0.028 : 0.030;
  const armH = isAero ? 0.105 : isSnowboarder ? 0.135 : 0.13;
  const armL = new THREE.BoxGeometry(armW, armH, armW);
  armL.rotateZ(-0.14);
  armL.rotateX(-0.58);
  armL.translate(-0.070, 0.205, 0.016);
  sit.push({ geo: armL, part: 1 });

  const armR = new THREE.BoxGeometry(armW, armH, armW);
  armR.rotateZ(0.14);
  armR.rotateX(-0.58);
  armR.translate(0.070, 0.205, 0.016);
  sit.push({ geo: armR, part: 1 });

  // Horizontal thighs resting flat along chair seat pan (hip -0.024 -> knee +0.066)
  const thW = isSnowboarder ? 0.038 : 0.036;
  const thD = isSnowboarder ? 0.040 : 0.038;
  const thighL = new THREE.BoxGeometry(thW, 0.092, thD);
  thighL.rotateX(Math.PI * 0.5 - 0.06);
  thighL.translate(-0.032, 0.146, 0.020);
  sit.push({ geo: thighL, part: 0 });

  const thighR = new THREE.BoxGeometry(thW, 0.092, thD);
  thighR.rotateX(Math.PI * 0.5 - 0.06);
  thighR.translate(0.032, 0.146, 0.020);
  sit.push({ geo: thighR, part: 0 });

  // Lower shins/boots bent down ~90 deg at knee dangling below seat front edge
  const shinL = new THREE.BoxGeometry(thW, 0.092, thD);
  shinL.rotateX(-0.14);
  shinL.translate(-0.032, 0.096, 0.068);
  sit.push({ geo: shinL, part: 0 });

  const shinR = new THREE.BoxGeometry(thW, 0.092, thD);
  shinR.rotateX(-0.14);
  shinR.translate(0.032, 0.096, 0.068);
  sit.push({ geo: shinR, part: 0 });

  if (hasPoles) {
    const poleLen = isAero ? 0.25 : 0.22;
    const poleL = new THREE.CylinderGeometry(isAero ? 0.0055 : 0.006, 0.0045, poleLen, 3, 1, true);
    poleL.rotateX(1.18);
    poleL.translate(-0.084, 0.162, 0.035);
    sit.push({ geo: poleL, part: 0 });

    const poleR = new THREE.CylinderGeometry(isAero ? 0.0055 : 0.006, 0.0045, poleLen, 3, 1, true);
    poleR.rotateX(1.18);
    poleR.translate(0.084, 0.162, 0.035);
    sit.push({ geo: poleR, part: 0 });
  }

  const head = new THREE.IcosahedronGeometry(0.044, 0);
  head.translate(0, 0.345, -0.015);
  sit.push({ geo: head, part: 2 });

  return sit;
}

function createPersonGeometries() {
  // Ground-contact skis & snowboard kept separate from upright bodies so ONLY gear pitches with slope
  const skiL = new THREE.BoxGeometry(0.026, 0.012, 0.34);
  skiL.translate(-0.034, 0.008, 0.02);
  const skiR = new THREE.BoxGeometry(0.026, 0.012, 0.34);
  skiR.translate(0.034, 0.008, 0.02);
  const skisGeo = mergeBodyPartsWithSit([
    { geo: skiL, part: 0 },
    { geo: skiR, part: 0 },
  ]);

  const boardGeo = new THREE.BoxGeometry(0.095, 0.014, 0.35);
  boardGeo.translate(0, 0.009, 0);

  // --- 1. Optimized Standard Upright Skier (part: 0=dark gear, 1=jacket, 2=helmet) ---
  const stdParts = [];
  const stdTorso = makeTrapezoidTorso(0.048, 0.064, 0.16);
  stdTorso.translate(0, 0.21, 0);
  stdParts.push({ geo: stdTorso, part: 1 });

  const stdArmL = new THREE.BoxGeometry(0.030, 0.13, 0.030);
  stdArmL.rotateZ(-0.26);
  stdArmL.rotateX(-0.65);
  stdArmL.translate(-0.072, 0.213, 0.039);
  stdParts.push({ geo: stdArmL, part: 1 });

  const stdArmR = new THREE.BoxGeometry(0.030, 0.13, 0.030);
  stdArmR.rotateZ(0.26);
  stdArmR.rotateX(-0.65);
  stdArmR.translate(0.072, 0.213, 0.039);
  stdParts.push({ geo: stdArmR, part: 1 });

  const stdThighL = new THREE.BoxGeometry(0.036, 0.076, 0.038);
  stdThighL.translate(-0.032, 0.118, 0);
  stdParts.push({ geo: stdThighL, part: 0 });
  const stdThighR = new THREE.BoxGeometry(0.036, 0.076, 0.038);
  stdThighR.translate(0.032, 0.118, 0);
  stdParts.push({ geo: stdThighR, part: 0 });

  const stdShinL = new THREE.BoxGeometry(0.036, 0.076, 0.038);
  stdShinL.translate(-0.032, 0.048, 0);
  stdParts.push({ geo: stdShinL, part: 0 });
  const stdShinR = new THREE.BoxGeometry(0.036, 0.076, 0.038);
  stdShinR.translate(0.032, 0.048, 0);
  stdParts.push({ geo: stdShinR, part: 0 });

  const stdPoleL = new THREE.CylinderGeometry(0.006, 0.0045, 0.22, 3, 1, true);
  stdPoleL.rotateX(0.22);
  stdPoleL.translate(-0.088, 0.115, 0.068);
  stdParts.push({ geo: stdPoleL, part: 0 });

  const stdPoleR = new THREE.CylinderGeometry(0.006, 0.0045, 0.22, 3, 1, true);
  stdPoleR.rotateX(0.22);
  stdPoleR.translate(0.088, 0.115, 0.068);
  stdParts.push({ geo: stdPoleR, part: 0 });

  const stdHead = new THREE.IcosahedronGeometry(0.044, 0);
  stdHead.translate(0, 0.335, 0);
  stdParts.push({ geo: stdHead, part: 2 });

  // --- 2. Optimized Aerodynamic Racer ---
  const aeroParts = [];
  const aeroTorso = makeTrapezoidTorso(0.046, 0.060, 0.15);
  aeroTorso.rotateX(0.58);
  aeroTorso.translate(0, 0.185, 0.030);
  aeroParts.push({ geo: aeroTorso, part: 1 });

  const aeroArmL = new THREE.BoxGeometry(0.028, 0.105, 0.028);
  aeroArmL.rotateZ(-0.20);
  aeroArmL.rotateX(0.60);
  aeroArmL.translate(-0.068, 0.212, 0.045);
  aeroParts.push({ geo: aeroArmL, part: 1 });

  const aeroArmR = new THREE.BoxGeometry(0.028, 0.105, 0.028);
  aeroArmR.rotateZ(0.20);
  aeroArmR.rotateX(0.60);
  aeroArmR.translate(0.068, 0.212, 0.045);
  aeroParts.push({ geo: aeroArmR, part: 1 });

  const aeroThighL = new THREE.BoxGeometry(0.036, 0.072, 0.038);
  aeroThighL.rotateX(-0.24);
  aeroThighL.translate(-0.032, 0.106, -0.014);
  aeroParts.push({ geo: aeroThighL, part: 0 });
  const aeroThighR = new THREE.BoxGeometry(0.036, 0.072, 0.038);
  aeroThighR.rotateX(-0.24);
  aeroThighR.translate(0.032, 0.106, -0.014);
  aeroParts.push({ geo: aeroThighR, part: 0 });

  const aeroShinL = new THREE.BoxGeometry(0.036, 0.072, 0.038);
  aeroShinL.rotateX(-0.10);
  aeroShinL.translate(-0.032, 0.044, -0.002);
  aeroParts.push({ geo: aeroShinL, part: 0 });
  const aeroShinR = new THREE.BoxGeometry(0.036, 0.072, 0.038);
  aeroShinR.rotateX(-0.10);
  aeroShinR.translate(0.032, 0.044, -0.002);
  aeroParts.push({ geo: aeroShinR, part: 0 });

  const aeroPoleL = new THREE.CylinderGeometry(0.0055, 0.0045, 0.25, 3, 1, true);
  aeroPoleL.rotateX(Math.PI * 0.5 + 0.09);
  aeroPoleL.translate(-0.082, 0.195, -0.090);
  aeroParts.push({ geo: aeroPoleL, part: 0 });

  const aeroPoleR = new THREE.CylinderGeometry(0.0055, 0.0045, 0.25, 3, 1, true);
  aeroPoleR.rotateX(Math.PI * 0.5 + 0.09);
  aeroPoleR.translate(0.082, 0.195, -0.090);
  aeroParts.push({ geo: aeroPoleR, part: 0 });

  const aeroHead = new THREE.IcosahedronGeometry(0.044, 0);
  aeroHead.translate(0, 0.292, 0.095);
  aeroParts.push({ geo: aeroHead, part: 2 });

  // --- 3. Optimized Snowboarder (sideways stance along +Z board, outstretched arms, no poles) ---
  const snbParts = [];
  const snbTorso = makeTrapezoidTorso(0.048, 0.062, 0.155);
  snbTorso.rotateY(1.32); // rotated ~75° sideways to board direction
  snbTorso.translate(0, 0.20, 0);
  snbParts.push({ geo: snbTorso, part: 1 });

  const snbArmFront = new THREE.BoxGeometry(0.028, 0.135, 0.028);
  snbArmFront.rotateX(-1.12);
  snbArmFront.translate(0.024, 0.228, 0.092);
  snbParts.push({ geo: snbArmFront, part: 1 });

  const snbArmBack = new THREE.BoxGeometry(0.028, 0.135, 0.028);
  snbArmBack.rotateX(1.12);
  snbArmBack.translate(-0.024, 0.228, -0.092);
  snbParts.push({ geo: snbArmBack, part: 1 });

  const snbThighF = new THREE.BoxGeometry(0.038, 0.076, 0.040);
  snbThighF.rotateX(-0.24);
  snbThighF.translate(0.006, 0.106, 0.062);
  snbParts.push({ geo: snbThighF, part: 0 });
  const snbThighB = new THREE.BoxGeometry(0.038, 0.076, 0.040);
  snbThighB.rotateX(0.24);
  snbThighB.translate(-0.006, 0.106, -0.062);
  snbParts.push({ geo: snbThighB, part: 0 });

  const snbShinF = new THREE.BoxGeometry(0.038, 0.076, 0.040);
  snbShinF.rotateX(-0.10);
  snbShinF.translate(0.006, 0.044, 0.076);
  snbParts.push({ geo: snbShinF, part: 0 });
  const snbShinB = new THREE.BoxGeometry(0.038, 0.076, 0.040);
  snbShinB.rotateX(0.10);
  snbShinB.translate(-0.006, 0.044, -0.076);
  snbParts.push({ geo: snbShinB, part: 0 });

  const snbHead = new THREE.IcosahedronGeometry(0.044, 0);
  snbHead.translate(0, 0.322, 0.016);
  snbParts.push({ geo: snbHead, part: 2 });

  return {
    skisGeo,
    boardGeo,
    stdBodyGeo: mergeBodyPartsWithSit(stdParts, makeSittingPoseParts({ hasPoles: true, isAero: false, isSnowboarder: false })),
    aeroBodyGeo: mergeBodyPartsWithSit(aeroParts, makeSittingPoseParts({ hasPoles: true, isAero: true, isSnowboarder: false })),
    snbBodyGeo: mergeBodyPartsWithSit(snbParts, makeSittingPoseParts({ hasPoles: false, isAero: false, isSnowboarder: true })),
  };
}

function createPersonBodyMaterial() {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.04,
  });
  mat.customProgramCacheKey = () => 'person_body_sit_v1';
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         attribute vec3 aSitPos;
         attribute vec3 aSitNormal;
         attribute float aSit;`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
         #ifdef USE_INSTANCING
           objectNormal = normalize(mix(objectNormal, aSitNormal, aSit));
         #endif`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         #ifdef USE_INSTANCING
           transformed = mix(transformed, aSitPos, aSit);
         #endif`
      )
      .replace(
        '#include <color_pars_vertex>',
        `#include <color_pars_vertex>
         attribute float aPart;
         attribute vec3 aHelmetColor;`
      )
      .replace(
        '#include <color_vertex>',
        `#include <color_vertex>
         #ifdef USE_INSTANCING
           if (aPart < 0.5) {
             vColor.xyz = vec3(0.012, 0.015, 0.022);
           } else if (aPart > 1.5) {
             vColor.xyz = aHelmetColor;
           }
         #endif`
      );
  };
  return mat;
}

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function wrapAngle(a) {
  let r = (a + Math.PI) % (Math.PI * 2);
  if (r < 0) r += Math.PI * 2;
  return r - Math.PI;
}

function lerpAngle(a, b, t) {
  return a + wrapAngle(b - a) * t;
}

export function buildSkiersSimulation(
  liftsController,
  skiGraph,
  sampleTerrainY,
  sampleTerrainNormal,
  trailsController = null,
  isMobile = false,
  sprayController = null,
  landmarksData = null,
  ghostMat = null
) {
  const { liftSimData, getCarrierPoseInto, sampleCableInto } = liftsController;
  const centerConfig = liftsController.centerConfig || { CENTER_1: true, CENTER_2: false };
  const routes = skiGraph.routes;

  const TBAR_BOARD_OFFSET_U = 0.58; // Base boarding distance past original bottom point
  const MID_WEST_BOARD_OFFSET_U = 0.73; // Mid West: uphill of canopy & hut collider on open -sRight flank
  const LOW_WEST_BOARD_OFFSET_U = 1.35; // Low West: clear uphill past hut 1466215053 collider
  const CENTER_BOARD_OFFSET_U = 1.08; // Center бугель: moved ~2.5 visual m up the line
  const CENTER2_BOARD_OFFSET_U = 0.85; // Center-2 green бугель: clear uphill of bottom bullwheel post
  const NORTH_BOARD_OFFSET_U = 1.05; // North бугель: catch ~5 m past rotating 4-leg station
  const TBAR_DISEMBARK_OFFSET_U = 0.75; // All standard T-bars: release ~1 visual m before upper structure
  const LOW_WEST_RAMP_CLEAR_U = 0.55; // Low West & Center-2: release cleanly before wooden exit ramp
  const CHAIR_DISEMBARK_OFFSET_U = 1.28; // Chairlift: unload right after passing the top station house
  const TBAR_UNROLL_LAG_U = 0.52;
  const TBAR_SLOT_OFFSET = 0.085;
  const TBAR_SOLO_DENOM = 10; // random(10) === 0 => 10% solo cases when queue is 2+
  for (const ls of liftSimData) {
    ls.boardOffsetU = ls.isChair
      ? 0
      : ls.id === 5
      ? NORTH_BOARD_OFFSET_U
      : ls.id === 1
      ? CENTER_BOARD_OFFSET_U
      : ls.id === 8
      ? CENTER2_BOARD_OFFSET_U
      : ls.id === 2
      ? MID_WEST_BOARD_OFFSET_U + (ls.botExtendU || 0)
      : ls.id === 3
      ? LOW_WEST_BOARD_OFFSET_U + (ls.botExtendU || 0)
      : TBAR_BOARD_OFFSET_U + (ls.botExtendU || 0);
    ls.boardU = ls.isChair ? 0 : Math.min(0.08, ls.boardOffsetU / Math.max(1, ls.upCable.totalLen));
    ls.disembarkOffsetU = ls.isChair
      ? CHAIR_DISEMBARK_OFFSET_U
      : ls.rampStartOffsetU > 0
      ? ls.rampStartOffsetU + LOW_WEST_RAMP_CLEAR_U
      : TBAR_DISEMBARK_OFFSET_U;
    ls.disembarkU = 1.0 - ls.disembarkOffsetU / Math.max(1, ls.upCable.totalLen);
    ls.tbarBatch = { riders: [], slots: [], soloLocked: false };
  }

  const getLiftById = new Map(liftSimData.map((l) => [l.id, l]));
  const centerLift = getLiftById.get(1);
  const center2Lift = getLiftById.get(8);
  const center1Enabled = Boolean(centerConfig.CENTER_1 && centerLift);
  const center2Enabled = Boolean(centerConfig.CENTER_2 && center2Lift);
  const isLiftEnabled = (lid) => (lid === 1 ? center1Enabled : lid === 8 ? center2Enabled : lid !== 4 && lid !== 7);
  const activeTbarIds = [...(center1Enabled ? [1] : []), ...(center2Enabled ? [8] : []), 2, 3, 5, 6];
  const snbFallbackIds = [...(center1Enabled ? [1] : []), ...(center2Enabled ? [8] : []), 5, 6];

  const centerBotPt = centerLift ? centerLift.upCable.samples[0] : null;
  const centerBotUp = centerLift
    ? new THREE.Vector3()
        .set(
          centerLift.upCable.samples[1].x - centerBotPt.x,
          0,
          centerLift.upCable.samples[1].z - centerBotPt.z
        )
        .normalize()
    : null;
  const centerBotRight = centerBotUp ? new THREE.Vector3(-centerBotUp.z, 0, centerBotUp.x).normalize() : null;
  const centerPylon0 =
    centerLift && centerBotPt && centerBotRight
      ? new THREE.Vector3().copy(centerBotPt).addScaledVector(centerBotRight, -centerLift.crossHalf)
      : null;
  const mkCenterBotPt = (along, right) => {
    const wx = centerPylon0.x + centerBotUp.x * along + centerBotRight.x * right;
    const wz = centerPylon0.z + centerBotUp.z * along + centerBotRight.z * right;
    return new THREE.Vector3(wx, sampleTerrainY(wx, wz), wz);
  };

  const northLift = getLiftById.get(5);
  const northBotPt = northLift ? northLift.upCable.samples[0] : null;
  const northBotUp = northLift
    ? new THREE.Vector3().subVectors(northLift.upCable.samples[1], northBotPt).normalize()
    : null;
  const northBotRight = northBotUp ? new THREE.Vector3(-northBotUp.z, 0, northBotUp.x).normalize() : null;

  const midWestLift = getLiftById.get(2);
  const midWestBotPt = midWestLift ? midWestLift.upCable.samples[0] : null;
  const midWestBotUp = midWestLift
    ? new THREE.Vector3().subVectors(midWestLift.upCable.samples[1], midWestBotPt).normalize()
    : null;
  const midWestBotRight = midWestBotUp
    ? new THREE.Vector3(-midWestBotUp.z, 0, midWestBotUp.x).normalize()
    : null;

  const lowWestLift = getLiftById.get(3);
  const lowWestBotPt = lowWestLift ? lowWestLift.upCable.samples[0] : null;
  const lowWestBotUp = lowWestLift
    ? new THREE.Vector3().subVectors(lowWestLift.upCable.samples[1], lowWestBotPt).normalize()
    : null;
  const lowWestBotRight = lowWestBotUp ? new THREE.Vector3(-lowWestBotUp.z, 0, lowWestBotUp.x).normalize() : null;
  const lowWestTopSamples = lowWestLift ? lowWestLift.upCable.samples : null;
  const lowWestTopLast = lowWestTopSamples ? lowWestTopSamples[lowWestTopSamples.length - 1] : null;
  const lowWestTopPrev = lowWestTopSamples ? lowWestTopSamples[lowWestTopSamples.length - 2] : null;
  const lowWestTopUp =
    lowWestTopLast && lowWestTopPrev
      ? new THREE.Vector3(lowWestTopLast.x - lowWestTopPrev.x, 0, lowWestTopLast.z - lowWestTopPrev.z).normalize()
      : null;
  const lowWestTopRight = lowWestTopUp ? new THREE.Vector3(-lowWestTopUp.z, 0, lowWestTopUp.x).normalize() : null;
  const lowWestTopX = lowWestTopLast && lowWestTopRight ? lowWestTopLast.x - lowWestTopRight.x * lowWestLift.crossHalf : 0;
  const lowWestTopZ = lowWestTopLast && lowWestTopRight ? lowWestTopLast.z - lowWestTopRight.z * lowWestLift.crossHalf : 0;

  const finalizeRoute = (baseRoute, pts, leftWidths, rightWidths) => {
    const cumLens = [0];
    let tot = 0;
    for (let i = 1; i < pts.length; i++) {
      tot += pts[i - 1].distanceTo(pts[i]);
      cumLens.push(tot);
    }
    const nPts = pts.length;
    const rightX = new Float32Array(nPts);
    const rightZ = new Float32Array(nPts);
    for (let i = 0; i < nPts; i++) {
      let tx = 0;
      let tz = 0;
      if (i > 0) {
        const dx0 = pts[i].x - pts[i - 1].x;
        const dz0 = pts[i].z - pts[i - 1].z;
        const l0 = Math.hypot(dx0, dz0);
        if (l0 > 1e-5) {
          tx += dx0 / l0;
          tz += dz0 / l0;
        }
      }
      if (i < nPts - 1) {
        const dx1 = pts[i + 1].x - pts[i].x;
        const dz1 = pts[i + 1].z - pts[i].z;
        const l1 = Math.hypot(dx1, dz1);
        if (l1 > 1e-5) {
          tx += dx1 / l1;
          tz += dz1 / l1;
        }
      }
      const tLen = Math.hypot(tx, tz) || 1;
      tx /= tLen;
      tz /= tLen;
      rightX[i] = -tz;
      rightZ[i] = tx;
    }
    return { ...baseRoute, pts, leftWidths, rightWidths, cumLens, rightX, rightZ, totalLen: tot };
  };

  const buildCenter1Tail = (baseRoute, prefixPts, prefixLW, prefixRW) => {
    const pts = prefixPts.slice();
    const leftWidths = prefixLW.slice();
    const rightWidths = prefixRW.slice();
    const anchorIdx = pts.length - 9;
    const pA = pts[anchorIdx];
    const pPrev = pts[anchorIdx - 1];
    const dx0 = pA.x - pPrev.x;
    const dz0 = pA.z - pPrev.z;
    const l0 = Math.hypot(dx0, dz0) || 1;
    const tx0 = dx0 / l0;
    const tz0 = dz0 / l0;
    const endX = centerPylon0.x + centerBotUp.x * centerLift.boardOffsetU + centerBotRight.x * 0.64;
    const endZ = centerPylon0.z + centerBotUp.z * centerLift.boardOffsetU + centerBotRight.z * 0.64;
    const tx1 = -centerBotRight.x;
    const tz1 = -centerBotRight.z;
    const m = 0.75 * Math.hypot(endX - pA.x, endZ - pA.z);
    const wLA = leftWidths[anchorIdx];
    const wRA = rightWidths[anchorIdx];
    for (let wi = 1; wi <= 8; wi++) {
      const t = wi / 8;
      const t2 = t * t;
      const t3 = t2 * t;
      const h00 = 2 * t3 - 3 * t2 + 1;
      const h10 = t3 - 2 * t2 + t;
      const h01 = -2 * t3 + 3 * t2;
      const h11 = t3 - t2;
      const wx = h00 * pA.x + h10 * tx0 * m + h01 * endX + h11 * tx1 * m;
      const wz = h00 * pA.z + h10 * tz0 * m + h01 * endZ + h11 * tz1 * m;
      pts[anchorIdx + wi] = new THREE.Vector3(wx, sampleTerrainY(wx, wz), wz);
      leftWidths[anchorIdx + wi] = wLA * (1 - t) + 0.24 * t;
      rightWidths[anchorIdx + wi] = wRA * (1 - t) + 0.24 * t;
    }
    return finalizeRoute({ ...baseRoute, to_lift: 1 }, pts, leftWidths, rightWidths);
  };

  const buildCenter2Tail = (baseRoute, prefixPts, prefixLW, prefixRW) => {
    const anchorIdx = prefixPts.length - 9;
    const pA = prefixPts[anchorIdx];
    const headPts = prefixPts.slice(0, anchorIdx + 1);
    const headLW = prefixLW.slice(0, anchorIdx + 1);
    const headRW = prefixRW.slice(0, anchorIdx + 1);
    const ctrlPts = [
      pA.clone(),
      mkCenterBotPt(0.45, 1.55),
      mkCenterBotPt(-0.95, 1.25),
      mkCenterBotPt(-1.85, 0.95),
      mkCenterBotPt(-2.20, -0.35),
      mkCenterBotPt(-2.25, -1.75),
      mkCenterBotPt(-1.45, -2.55),
      mkCenterBotPt(-0.25, -2.40),
      mkCenterBotPt(0.85, -2.05),
      mkCenterBotPt(1.35, -1.75),
    ];
    const curve = new THREE.CatmullRomCurve3(ctrlPts, false, 'centripetal', 0.35);
    const nSteps = 26;
    const wLA = headLW[anchorIdx];
    const wRA = headRW[anchorIdx];
    for (let k = 1; k <= nSteps; k++) {
      const t = k / nSteps;
      const pt = curve.getPoint(t);
      pt.y = sampleTerrainY(pt.x, pt.z);
      headPts.push(pt);
      const blend = Math.min(1, t * 2.5);
      headLW.push(wLA * (1 - blend) + 0.22 * blend);
      headRW.push(wRA * (1 - blend) + 0.22 * blend);
    }
    return finalizeRoute({ ...baseRoute, to_lift: 8 }, headPts, headLW, headRW);
  };

  const applyCenter2TopExit = (pts, leftWidths, rightWidths) => {
    if (!center2Lift || pts.length < 4) return { pts, leftWidths, rightWidths };
    const disPt = new THREE.Vector3();
    const disDir = new THREE.Vector3();
    sampleCableInto(center2Lift.upCable, center2Lift.disembarkU, disPt, disDir);
    disPt.y = sampleTerrainY(disPt.x, disPt.z);

    const upH = new THREE.Vector3(disDir.x, 0, disDir.z).normalize();
    const rightH = new THREE.Vector3(-upH.z, 0, upH.x).normalize();
    const topSample = center2Lift.upCable.samples[center2Lift.upCable.samples.length - 1];
    const upSideSign = center2Lift.isReversed ? -1 : 1;
    const pylonTopX = topSample.x - rightH.x * center2Lift.crossHalf * upSideSign;
    const pylonTopZ = topSample.z - rightH.z * center2Lift.crossHalf * upSideSign;
    const right2 = (pts[2].x - pylonTopX) * rightH.x + (pts[2].z - pylonTopZ) * rightH.z;
    if (right2 > 1.0) {
      const mkTopWp = (along, right) => {
        const wp = new THREE.Vector3(
          pylonTopX + upH.x * along + rightH.x * right,
          0,
          pylonTopZ + upH.z * along + rightH.z * right
        );
        wp.y = sampleTerrainY(wp.x, wp.z);
        return wp;
      };
      return {
        pts: [disPt, mkTopWp(-2.15, 1.05), mkTopWp(-1.65, 1.75), ...pts.slice(2)],
        leftWidths: [0.24, 0.24, 0.24, ...leftWidths.slice(2)],
        rightWidths: [0.24, 0.24, 0.24, ...rightWidths.slice(2)],
      };
    }
    return {
      pts: [disPt, ...pts.slice(2)],
      leftWidths: [0.24, ...leftWidths.slice(2)],
      rightWidths: [0.24, ...rightWidths.slice(2)],
    };
  };

  const routesByLift = new Map();
  for (const lf of liftSimData) routesByLift.set(lf.id, []);
  for (const r of routes) {
    const rawPts = r.points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const rawLW = r.points.map((p) => p[3]);
    const rawRW = r.points.map((p) => (p.length > 4 ? p[4] : p[3]));

    const srcVariants = [];
    if (r.from_lift === 1) {
      if (center1Enabled) srcVariants.push({ fromLift: 1, baseRoute: r });
      if (center2Enabled) srcVariants.push({ fromLift: 8, baseRoute: { ...r, from_lift: 8 } });
    } else {
      srcVariants.push({ fromLift: r.from_lift, baseRoute: r });
    }

    for (const { fromLift, baseRoute } of srcVariants) {
      let pts = rawPts.map((p) => p.clone());
      let leftWidths = rawLW.slice();
      let rightWidths = rawRW.slice();

      const srcLift = getLiftById.get(fromLift);
      if (srcLift && srcLift.isChair && pts.length >= 7) {
        const disPt = new THREE.Vector3();
        const disDir = new THREE.Vector3();
        sampleCableInto(srcLift.upCable, srcLift.disembarkU, disPt, disDir);
        disPt.y = sampleTerrainY(disPt.x, disPt.z);

        const upH = new THREE.Vector3(disDir.x, 0, disDir.z).normalize();
        const rightH = new THREE.Vector3(-upH.z, 0, upH.x).normalize();
        const topSample = srcLift.upCable.samples[srcLift.upCable.samples.length - 1];
        const pylonTopX = topSample.x - rightH.x * srcLift.crossHalf;
        const pylonTopZ = topSample.z - rightH.z * srcLift.crossHalf;
        const mkWp = (along, right) => {
          const wp = new THREE.Vector3(
            pylonTopX + upH.x * along + rightH.x * right,
            0,
            pylonTopZ + upH.z * along + rightH.z * right
          );
          wp.y = sampleTerrainY(wp.x, wp.z);
          return wp;
        };
        const along4 = (pts[4].x - pylonTopX) * upH.x + (pts[4].z - pylonTopZ) * upH.z;
        if (along4 < -1.0) {
          // Route heading back downhill past the top station house: guide strictly around its outer (+right) side
          pts = [disPt, mkWp(-1.00, 1.45), mkWp(-1.45, 2.15), mkWp(-2.30, 2.30), mkWp(-3.10, 2.25), ...pts.slice(6)];
          leftWidths = [0.22, 0.22, 0.22, 0.22, 0.22, ...leftWidths.slice(6)];
          rightWidths = [0.22, 0.22, 0.22, 0.22, 0.22, ...rightWidths.slice(6)];
        } else {
          pts = [disPt, mkWp(-0.35, 0.55), mkWp(0.40, 1.15), ...pts.slice(3)];
          leftWidths = [0.22, 0.22, 0.22, ...leftWidths.slice(3)];
          rightWidths = [0.22, 0.22, 0.22, ...rightWidths.slice(3)];
        }
      } else if (srcLift && !srcLift.isChair && srcLift.type === 't-bar' && pts.length >= 4) {
        if (fromLift === 8) {
          const exited = applyCenter2TopExit(pts, leftWidths, rightWidths);
          pts = exited.pts;
          leftWidths = exited.leftWidths;
          rightWidths = exited.rightWidths;
        } else {
          const disPt = new THREE.Vector3();
          const disDir = new THREE.Vector3();
          sampleCableInto(srcLift.upCable, srcLift.disembarkU, disPt, disDir);
          disPt.y = sampleTerrainY(disPt.x, disPt.z);

          const upH = new THREE.Vector3(disDir.x, 0, disDir.z).normalize();
          const rightH = new THREE.Vector3(-upH.z, 0, upH.x).normalize();
          const topSample = srcLift.upCable.samples[srcLift.upCable.samples.length - 1];
          const pylonTopX = topSample.x - rightH.x * srcLift.crossHalf;
          const pylonTopZ = topSample.z - rightH.z * srcLift.crossHalf;
          const dx2 = pts[2].x - pylonTopX;
          const dz2 = pts[2].z - pylonTopZ;
          const along2 = dx2 * upH.x + dz2 * upH.z;
          const right2 = dx2 * rightH.x + dz2 * rightH.z;

          if (baseRoute.from_lift === 3) {
            const disAlong = (disPt.x - pylonTopX) * upH.x + (disPt.z - pylonTopZ) * upH.z;
            let spliceIdx = 2;
            while (spliceIdx < pts.length - 2) {
              const dxs = pts[spliceIdx].x - pylonTopX;
              const dzs = pts[spliceIdx].z - pylonTopZ;
              const alongS = dxs * upH.x + dzs * upH.z;
              const distFromDis = Math.hypot(pts[spliceIdx].x - disPt.x, pts[spliceIdx].z - disPt.z);
              if (alongS < disAlong - 0.75 && distFromDis > 1.35) break;
              spliceIdx++;
            }
            const rSplice = (pts[spliceIdx].x - pylonTopX) * rightH.x + (pts[spliceIdx].z - pylonTopZ) * rightH.z;
            if (Math.abs(rSplice) < 0.65) {
              const wp = new THREE.Vector3(
                pylonTopX + upH.x * (disAlong - 0.55) + rightH.x * 0.68,
                0,
                pylonTopZ + upH.z * (disAlong - 0.55) + rightH.z * 0.68
              );
              wp.y = sampleTerrainY(wp.x, wp.z);
              pts = [disPt, wp, ...pts.slice(spliceIdx)];
              leftWidths = [0.24, 0.24, ...leftWidths.slice(spliceIdx)];
              rightWidths = [0.24, 0.24, ...rightWidths.slice(spliceIdx)];
            } else if (rSplice > 0.65) {
              const wp = new THREE.Vector3(
                pylonTopX + upH.x * (disAlong - 0.25) + rightH.x * 1.30,
                0,
                pylonTopZ + upH.z * (disAlong - 0.25) + rightH.z * 1.30
              );
              wp.y = sampleTerrainY(wp.x, wp.z);
              pts = [disPt, wp, ...pts.slice(spliceIdx)];
              leftWidths = [0.24, 0.24, ...leftWidths.slice(spliceIdx)];
              rightWidths = [0.24, 0.24, ...rightWidths.slice(spliceIdx)];
            } else {
              const wp = new THREE.Vector3(
                pylonTopX + upH.x * (disAlong - 0.35) + rightH.x * -0.72,
                0,
                pylonTopZ + upH.z * (disAlong - 0.35) + rightH.z * -0.72
              );
              wp.y = sampleTerrainY(wp.x, wp.z);
              pts = [disPt, wp, ...pts.slice(spliceIdx)];
              leftWidths = [0.24, 0.24, ...leftWidths.slice(spliceIdx)];
              rightWidths = [0.24, 0.24, ...rightWidths.slice(spliceIdx)];
            }
          } else if (baseRoute.from_lift === 6 && along2 > 0.0 && right2 < -0.5) {
            const wp = new THREE.Vector3(
              pylonTopX + upH.x * -0.75 + rightH.x * -0.78,
              0,
              pylonTopZ + upH.z * -0.75 + rightH.z * -0.78
            );
            wp.y = sampleTerrainY(wp.x, wp.z);
            pts = [disPt, wp, ...pts.slice(2)];
            leftWidths = [0.24, 0.24, ...leftWidths.slice(2)];
            rightWidths = [0.24, 0.24, ...rightWidths.slice(2)];
          } else {
            pts = [disPt, ...pts.slice(2)];
            leftWidths = [0.24, ...leftWidths.slice(2)];
            rightWidths = [0.24, ...rightWidths.slice(2)];
          }
        }
      }

      if (northLift && baseRoute.to_lift === 5 && pts.length >= 6) {
        // Curve approach cleanly into the -sRight queue corridor between North base huts
        const rightOffs = [-2.25, -1.65, -1.15, -0.72];
        const upOffs = [1.02, 1.03, 1.04, northLift.boardOffsetU];
        for (let wi = 0; wi < 4; wi++) {
          const wp = new THREE.Vector3()
            .copy(northBotPt)
            .addScaledVector(northBotUp, upOffs[wi])
            .addScaledVector(northBotRight, rightOffs[wi]);
          wp.y = sampleTerrainY(wp.x, wp.z);
          pts[pts.length - 4 + wi] = wp;
          leftWidths[leftWidths.length - 4 + wi] = 0.24;
          rightWidths[rightWidths.length - 4 + wi] = 0.24;
        }
      }

      if (midWestLift && baseRoute.to_lift === 2 && pts.length >= 6) {
        // Guide arriving skiers smoothly along the open -sRight flank uphill of the Mid West hut
        const rightOffs = [-3.10, -2.35, -1.60, -0.92];
        const upOffs = [1.85, 1.68, 1.50, midWestLift.boardOffsetU + 0.08];
        for (let wi = 0; wi < 4; wi++) {
          const wp = new THREE.Vector3()
            .copy(midWestBotPt)
            .addScaledVector(midWestBotUp, upOffs[wi])
            .addScaledVector(midWestBotRight, rightOffs[wi]);
          wp.y = sampleTerrainY(wp.x, wp.z);
          pts[pts.length - 4 + wi] = wp;
          leftWidths[leftWidths.length - 4 + wi] = 0.24;
          rightWidths[rightWidths.length - 4 + wi] = 0.24;
        }
      }

      if (lowWestLift && baseRoute.to_lift === 3 && pts.length >= 7) {
        // Trim the last 3 points that dipped past hut 1466215053 and end smoothly at Row 0 along the downhill path
        pts = pts.slice(0, pts.length - 3);
        leftWidths = leftWidths.slice(0, leftWidths.length - 3);
        rightWidths = rightWidths.slice(0, rightWidths.length - 3);
        const row0Pt = new THREE.Vector3()
          .copy(lowWestBotPt)
          .addScaledVector(lowWestBotUp, lowWestLift.boardOffsetU + 0.33)
          .addScaledVector(lowWestBotRight, 0.44);
        row0Pt.y = sampleTerrainY(row0Pt.x, row0Pt.z);
        pts[pts.length - 1] = row0Pt;
        for (let k = Math.max(0, pts.length - 3); k < pts.length; k++) {
          leftWidths[k] = 0.22;
          rightWidths[k] = 0.22;
        }
      }

      if (lowWestLift && lowWestTopUp && baseRoute.from_lift !== 3) {
        // Keep passing downhill routes clear of the moved Low West upper wooden ramp
        for (let k = 0; k < pts.length; k++) {
          const dxR = pts[k].x - lowWestTopX;
          const dzR = pts[k].z - lowWestTopZ;
          const alongR = dxR * lowWestTopUp.x + dzR * lowWestTopUp.z;
          if (alongR < -4.80 || alongR > -3.45) continue;
          const rightR = dxR * lowWestTopRight.x + dzR * lowWestTopRight.z;
          if (rightR >= -0.15 && rightR <= 0.90) {
            const nx = lowWestTopX + lowWestTopUp.x * alongR + lowWestTopRight.x * 0.92;
            const nz = lowWestTopZ + lowWestTopUp.z * alongR + lowWestTopRight.z * 0.92;
            pts[k] = new THREE.Vector3(nx, sampleTerrainY(nx, nz), nz);
            rightWidths[k] = Math.min(rightWidths[k], 0.18);
          }
        }
      }

      if (centerLift && centerPylon0 && baseRoute.to_lift === 1 && pts.length >= 10) {
        const anchorIdx = pts.length - 9;
        if (center1Enabled && center2Enabled) {
          const rt1 = buildCenter1Tail(baseRoute, pts, leftWidths, rightWidths);
          const rt2 = buildCenter2Tail(baseRoute, pts, leftWidths, rightWidths);
          rt1.isCenterBound = rt2.isCenterBound = true;
          rt1.centerDecisionDist = rt2.centerDecisionDist = rt1.cumLens[anchorIdx];
          rt1.centerRoute1 = rt2.centerRoute1 = rt1;
          rt1.centerRoute2 = rt2.centerRoute2 = rt2;
          routesByLift.get(fromLift)?.push(rt1);
        } else if (center2Enabled) {
          routesByLift.get(fromLift)?.push(buildCenter2Tail(baseRoute, pts, leftWidths, rightWidths));
        } else if (center1Enabled) {
          routesByLift.get(fromLift)?.push(buildCenter1Tail(baseRoute, pts, leftWidths, rightWidths));
        }
        continue;
      }

      routesByLift.get(fromLift)?.push(finalizeRoute(baseRoute, pts, leftWidths, rightWidths));
    }
  }

  const tbarCorridors = [];
  for (const ls of liftSimData) {
    if (ls.isChair || ls.type !== 't-bar' || !ls.active) continue;
    const samples = ls.upCable.samples;
    if (!samples || samples.length < 2) continue;
    const pStart = samples[0];
    const pEnd = samples[samples.length - 1];
    const dx = pEnd.x - pStart.x;
    const dz = pEnd.z - pStart.z;
    const len = Math.hypot(dx, dz);
    if (len < 2.0) continue;
    const ux = dx / len;
    const uz = dz / len;
    const rx = -uz;
    const rz = ux;
    const upSideSign = ls.isReversed ? -1 : 1;
    const ax = pStart.x - rx * ls.crossHalf * upSideSign;
    const az = pStart.z - rz * ls.crossHalf * upSideSign;
    const bx = pEnd.x - rx * ls.crossHalf * upSideSign;
    const bz = pEnd.z - rz * ls.crossHalf * upSideSign;
    tbarCorridors.push({
      id: ls.id,
      ax,
      az,
      bx,
      bz,
      ux,
      uz,
      len,
      minX: Math.min(ax, bx) - 1.4,
      maxX: Math.max(ax, bx) + 1.4,
      minZ: Math.min(az, bz) - 1.4,
      maxZ: Math.max(az, bz) + 1.4,
    });
  }

  const geos = createPersonGeometries();
  const bodyMat = createPersonBodyMaterial();
  const gearMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.40,
    metalness: 0.14,
  });
  const effGhostMat = ghostMat || bodyMat;

  // 0.5x balanced crowd: 288 desktop (144 mobile), with Far West (L4) isolated & reduced 2x
  const N_PEOPLE = isMobile ? 144 : 288;
  const nGhostPeople = isMobile ? 3 : 6;
  const N_NORMAL = N_PEOPLE - nGhostPeople;
  const nL0Seed = isMobile ? 9 : 18;
  const nMidRouteSeed = isMobile ? 4 : 6;
  const nMidQueueSeed = 3;
  const ghostRolePattern = isMobile ? ['std', 'snb', 'aero'] : ['std', 'snb', 'aero', 'std', 'snb', 'std'];
  const personRoles = new Array(N_PEOPLE);
  const personIsGhost = new Uint8Array(N_PEOPLE);

  let stdCount = 0;
  let aeroCount = 0;
  let snbCount = 0;
  let ghostStdCount = 0;
  let ghostAeroCount = 0;
  let ghostSnbCount = 0;

  for (let i = 0; i < N_PEOPLE; i++) {
    const isGhost = i >= N_NORMAL;
    personIsGhost[i] = isGhost ? 1 : 0;
    let role;
    if (isGhost) {
      role = ghostRolePattern[i - N_NORMAL];
      if (role === 'snb') ghostSnbCount++;
      else if (role === 'aero') ghostAeroCount++;
      else ghostStdCount++;
    } else {
      const mod = i % 12;
      const isL0Boarder = i < nL0Seed && (mod === 3 || mod === 11);
      const isMainBoarder = i >= nL0Seed + nMidRouteSeed + nMidQueueSeed && (mod === 3 || mod === 7 || mod === 11);
      role = isL0Boarder || isMainBoarder ? 'snb' : mod === 2 || mod === 5 || mod === 9 ? 'aero' : 'std';
      if (role === 'snb') snbCount++;
      else if (role === 'aero') aeroCount++;
      else stdCount++;
    }
    personRoles[i] = role;
  }
  const nSkiers = stdCount + aeroCount;
  const nBoarders = snbCount;
  const nGhostSkiers = ghostStdCount + ghostAeroCount;
  const nGhostBoarders = ghostSnbCount;

  const skisInst = new THREE.InstancedMesh(geos.skisGeo, gearMat, nSkiers);
  const boardInst = new THREE.InstancedMesh(geos.boardGeo, gearMat, nBoarders);
  skisInst.castShadow = false;
  boardInst.castShadow = false;

  const stdBodyInst = new THREE.InstancedMesh(geos.stdBodyGeo, bodyMat, stdCount);
  const aeroBodyInst = new THREE.InstancedMesh(geos.aeroBodyGeo, bodyMat, aeroCount);
  const snbBodyInst = new THREE.InstancedMesh(geos.snbBodyGeo, bodyMat, snbCount);

  for (const inst of [stdBodyInst, aeroBodyInst, snbBodyInst]) {
    inst.castShadow = true;
  }

  const ghostSkisInst = new THREE.InstancedMesh(geos.skisGeo, effGhostMat, Math.max(1, nGhostSkiers));
  ghostSkisInst.count = nGhostSkiers;
  const ghostBoardInst = new THREE.InstancedMesh(geos.boardGeo, effGhostMat, Math.max(1, nGhostBoarders));
  ghostBoardInst.count = nGhostBoarders;
  const ghostStdBodyInst = new THREE.InstancedMesh(geos.stdBodyGeo, effGhostMat, Math.max(1, ghostStdCount));
  ghostStdBodyInst.count = ghostStdCount;
  const ghostAeroBodyInst = new THREE.InstancedMesh(geos.aeroBodyGeo, effGhostMat, Math.max(1, ghostAeroCount));
  ghostAeroBodyInst.count = ghostAeroCount;
  const ghostSnbBodyInst = new THREE.InstancedMesh(geos.snbBodyGeo, effGhostMat, Math.max(1, ghostSnbCount));
  ghostSnbBodyInst.count = ghostSnbCount;
  for (const inst of [ghostSkisInst, ghostBoardInst, ghostStdBodyInst, ghostAeroBodyInst, ghostSnbBodyInst]) {
    inst.castShadow = false;
    inst.receiveShadow = false;
  }

  // Summer chairlift passengers (~20% of Chairlift 0 seats, seated with no skis or snowboards)
  const chairLift = liftSimData[0];
  const summerSlots = [];
  if (chairLift) {
    for (let ci = 0; ci < chairLift.carriers.length; ci += 5) {
      summerSlots.push(chairLift.carriers[ci]);
    }
  }
  const summerCount = Math.max(1, summerSlots.length);
  const summerBodyGeo = geos.snbBodyGeo.clone();
  const summerSitBuf = new Float32Array(summerCount).fill(1.0);
  const summerHelmetBuf = new Float32Array(summerCount * 3);
  summerBodyGeo.setAttribute('aSit', new THREE.InstancedBufferAttribute(summerSitBuf, 1));
  summerBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(summerHelmetBuf, 3));
  const summerBodyInst = new THREE.InstancedMesh(summerBodyGeo, bodyMat, summerCount);
  summerBodyInst.count = summerSlots.length;
  summerBodyInst.castShadow = true;
  summerBodyInst.visible = false;

  const summerJacketPalette = [
    new THREE.Color('#2a8c6c'),
    new THREE.Color('#e05a2b'),
    new THREE.Color('#2c6fb8'),
    new THREE.Color('#d9a326'),
    new THREE.Color('#b83b4a'),
    new THREE.Color('#4a7c59'),
    new THREE.Color('#5a5f6b'),
  ];
  const summerHeadPalette = [
    new THREE.Color('#2b211b'),
    new THREE.Color('#5c402c'),
    new THREE.Color('#8c6745'),
    new THREE.Color('#d94b38'),
    new THREE.Color('#2e5c94'),
  ];

  const summerRiders = [];
  for (let i = 0; i < summerSlots.length; i++) {
    const car = summerSlots[i];
    const jCol = summerJacketPalette[i % summerJacketPalette.length];
    const hCol = summerHeadPalette[(i * 3) % summerHeadPalette.length];
    summerBodyInst.setColorAt(i, jCol);
    summerHelmetBuf[i * 3] = hCol.r;
    summerHelmetBuf[i * 3 + 1] = hCol.g;
    summerHelmetBuf[i * 3 + 2] = hCol.b;
    summerRiders.push({
      id: i,
      slot: i,
      liftId: 0,
      baseU: car.baseU,
      side: car.side,
      prevU: (car.baseU + (chairLift?.phase || 0)) % 1.0,
      state: 'RIDING',
      isAero: false,
      skiPitch: 0,
      pos: new THREE.Vector3(),
      yaw: 0,
      wasVisible: true,
    });
  }
  if (summerBodyInst.instanceColor) summerBodyInst.instanceColor.needsUpdate = true;

  const group = new THREE.Group();
  group.add(
    skisInst,
    boardInst,
    stdBodyInst,
    aeroBodyInst,
    snbBodyInst,
    ghostSkisInst,
    ghostBoardInst,
    ghostStdBodyInst,
    ghostAeroBodyInst,
    ghostSnbBodyInst,
    summerBodyInst
  );

  const jacketPalette = [
    new THREE.Color('#e21d24'),
    new THREE.Color('#e21d24'),
    new THREE.Color('#c81922'),
    new THREE.Color('#f03a2f'),
    new THREE.Color('#ff5a1f'),
    new THREE.Color('#1d63dc'),
    new THREE.Color('#f2b705'),
    new THREE.Color('#239c88'),
  ];
  const helmetPalette = [
    new THREE.Color('#aeb7c2'),
    new THREE.Color('#bac2cc'),
    new THREE.Color('#a3acb8'),
    new THREE.Color('#202630'),
    new THREE.Color('#d9232a'),
  ];
  const boardPalette = [
    new THREE.Color('#ff5a1f'),
    new THREE.Color('#1e88e5'),
    new THREE.Color('#fdd835'),
    new THREE.Color('#8e24aa'),
    new THREE.Color('#00acc1'),
  ];

  const stdHelmetBuf = new Float32Array(stdCount * 3);
  const aeroHelmetBuf = new Float32Array(aeroCount * 3);
  const snbHelmetBuf = new Float32Array(snbCount * 3);
  const stdSitBuf = new Float32Array(stdCount);
  const aeroSitBuf = new Float32Array(aeroCount);
  const snbSitBuf = new Float32Array(snbCount);
  const stdSitAttr = new THREE.InstancedBufferAttribute(stdSitBuf, 1);
  const aeroSitAttr = new THREE.InstancedBufferAttribute(aeroSitBuf, 1);
  const snbSitAttr = new THREE.InstancedBufferAttribute(snbSitBuf, 1);
  stdSitAttr.setUsage(THREE.DynamicDrawUsage);
  aeroSitAttr.setUsage(THREE.DynamicDrawUsage);
  snbSitAttr.setUsage(THREE.DynamicDrawUsage);
  geos.stdBodyGeo.setAttribute('aSit', stdSitAttr);
  geos.aeroBodyGeo.setAttribute('aSit', aeroSitAttr);
  geos.snbBodyGeo.setAttribute('aSit', snbSitAttr);

  const liftQueues = liftSimData.map(() => []);
  const midQueues = liftSimData.map(() => []);
  const skiers = [];

  /**
   * Ensures the next T-bar boarding batch takes complementary Left+Right positions
   * whenever 2+ riders are in queue (with a controlled 10% solo chance), while a lone
   * rider randomly chooses Left/Right and pairs with a second arrival unless soloLocked.
   */
  function syncTbarBatch(ls, q) {
    if (ls.isChair) return;
    const batch = ls.tbarBatch;
    if (batch.riders.length > 0) {
      let valid = batch.riders.length <= q.length;
      for (let k = 0; valid && k < batch.riders.length; k++) {
        if (q[k] !== batch.riders[k]) valid = false;
      }
      if (!valid) {
        batch.riders.length = 0;
        batch.slots.length = 0;
        batch.soloLocked = false;
      }
    }

    if (batch.riders.length === 0 && q.length > 0) {
      const isSolo = Math.floor(Math.random() * TBAR_SOLO_DENOM) === 0;
      const slot0 =
        ls.id === 3 && !isSolo
          ? -TBAR_SLOT_OFFSET
          : (ls.id === 2 || ls.id === 8) && !isSolo
          ? TBAR_SLOT_OFFSET
          : Math.random() < 0.5
          ? -TBAR_SLOT_OFFSET
          : TBAR_SLOT_OFFSET;
      batch.riders.push(q[0]);
      batch.slots.push(slot0);
      batch.soloLocked = isSolo;
      if (!isSolo && q.length >= 2) {
        batch.riders.push(q[1]);
        batch.slots.push(-slot0);
      }
    } else if (batch.riders.length === 1 && !batch.soloLocked && q.length >= 2) {
      batch.riders.push(q[1]);
      batch.slots.push(-batch.slots[0]);
    }
  }

  const bodySlotToId = {
    std: new Int32Array(stdCount),
    aero: new Int32Array(aeroCount),
    snb: new Int32Array(snbCount),
  };
  const skiSlotToId = new Int32Array(nSkiers);
  const boardSlotToId = new Int32Array(nBoarders);
  const ghostBodySlotToId = {
    std: new Int32Array(ghostStdCount),
    aero: new Int32Array(ghostAeroCount),
    snb: new Int32Array(ghostSnbCount),
  };
  const ghostSkiSlotToId = new Int32Array(nGhostSkiers);
  const ghostBoardSlotToId = new Int32Array(nGhostBoarders);

  const pickRoute = (liftId, isSnowboarder = false, isGhost = false) => {
    if (isGhost || liftId === 4) {
      const l4Opts = routesByLift.get(4) || [];
      if (l4Opts.length > 0) return l4Opts[Math.floor(Math.random() * l4Opts.length)];
    }
    const opts = (routesByLift.get(liftId) || []).filter(
      (r) => r.to_lift !== 4 && (r.to_mid_station || isLiftEnabled(r.to_lift))
    );
    if (opts.length === 0) return routesByLift.get(5)[0];
    if (isSnowboarder) {
      const snbOpts = opts.filter((r) => !r.to_mid_station && r.to_lift !== 7);
      if (snbOpts.length > 0) {
        return snbOpts[Math.floor(Math.random() * snbOpts.length)];
      }
    } else if (liftId === 0) {
      const midOpt = opts.find((r) => r.to_mid_station);
      if (midOpt && Math.random() < 0.30) return midOpt;
    }
    return opts[Math.floor(Math.random() * opts.length)];
  };

  let stdSlot = 0;
  let aeroSlot = 0;
  let snbSlot = 0;
  let skiGearSlot = 0;
  let boardGearSlot = 0;
  let ghostStdSlot = 0;
  let ghostAeroSlot = 0;
  let ghostSnbSlot = 0;
  let ghostSkiGearSlot = 0;
  let ghostBoardGearSlot = 0;

  // Round-robin even carrier pool across non-ghost T-bars (Far West L4 is isolated)
  const tbarInitialCarriers = [];
  const perTbarCars = activeTbarIds.map((lid) => {
    const ls = getLiftById.get(lid);
    if (!ls || !ls.active) return [];
    const up = ls.carriers.filter((c) => c.side === 'up' && c.baseU >= ls.boardU + 0.015 && c.baseU < ls.disembarkU - 0.015);
    const step = Math.max(2, Math.floor(up.length / (isMobile ? 7 : 14)));
    return up.filter((_, idx) => idx % step === 0).map((car) => ({ lid, car }));
  });
  let added = true;
  let roundIdx = 0;
  while (added) {
    added = false;
    for (const arr of perTbarCars) {
      if (roundIdx < arr.length) {
        tbarInitialCarriers.push(arr[roundIdx]);
        added = true;
      }
    }
    roundIdx++;
  }
  let tbarSeedCursor = 0;

  function randomizeRunLine(person) {
    person.laneBias = (Math.random() * 2 - 1) * 0.82;
    person.driftAmp = 0.18 + Math.random() * 0.24;
    person.driftFreq = 0.045 + Math.random() * 0.065;
    person.driftPhase = Math.random() * Math.PI * 2;
  }

  const l4Lift = liftSimData[4];
  const l4UpCarriers = l4Lift
    ? l4Lift.carriers.filter((c) => c.side === 'up' && c.baseU >= l4Lift.boardU + 0.015)
    : [];
  const l4SeedCarrier = l4UpCarriers.length > 0 ? l4UpCarriers[Math.floor(l4UpCarriers.length * 0.5)] : null;

  for (let i = 0; i < N_PEOPLE; i++) {
    const isGhost = personIsGhost[i] === 1;
    const role = personRoles[i];
    const isSnowboarder = role === 'snb';
    const isAero = role === 'aero';

    const swivelTrait = isSnowboarder
      ? 0.45 + Math.random() * 0.48
      : isAero
      ? 0.05 + Math.random() * 0.14
      : 0.10 + Math.random() * 0.88;

    const jCol = jacketPalette[i % jacketPalette.length];
    const hCol = helmetPalette[i % helmetPalette.length];

    let modelSlot = 0;
    let gearSlot = 0;
    if (isGhost) {
      if (role === 'snb') {
        modelSlot = ghostSnbSlot++;
        gearSlot = ghostBoardGearSlot++;
        ghostBodySlotToId.snb[modelSlot] = i;
        ghostBoardSlotToId[gearSlot] = i;
      } else {
        gearSlot = ghostSkiGearSlot++;
        ghostSkiSlotToId[gearSlot] = i;
        if (role === 'aero') {
          modelSlot = ghostAeroSlot++;
          ghostBodySlotToId.aero[modelSlot] = i;
        } else {
          modelSlot = ghostStdSlot++;
          ghostBodySlotToId.std[modelSlot] = i;
        }
      }
    } else if (role === 'snb') {
      modelSlot = snbSlot++;
      gearSlot = boardGearSlot++;
      bodySlotToId.snb[modelSlot] = i;
      boardSlotToId[gearSlot] = i;
      snbBodyInst.setColorAt(modelSlot, jCol);
      snbHelmetBuf[modelSlot * 3] = hCol.r;
      snbHelmetBuf[modelSlot * 3 + 1] = hCol.g;
      snbHelmetBuf[modelSlot * 3 + 2] = hCol.b;
      boardInst.setColorAt(gearSlot, boardPalette[i % boardPalette.length]);
    } else {
      gearSlot = skiGearSlot++;
      skiSlotToId[gearSlot] = i;
      skisInst.setColorAt(gearSlot, isAero ? new THREE.Color('#d4242b') : new THREE.Color('#1a2029'));
      if (role === 'aero') {
        modelSlot = aeroSlot++;
        bodySlotToId.aero[modelSlot] = i;
        aeroBodyInst.setColorAt(modelSlot, jCol);
        aeroHelmetBuf[modelSlot * 3] = hCol.r;
        aeroHelmetBuf[modelSlot * 3 + 1] = hCol.g;
        aeroHelmetBuf[modelSlot * 3 + 2] = hCol.b;
      } else {
        modelSlot = stdSlot++;
        bodySlotToId.std[modelSlot] = i;
        stdBodyInst.setColorAt(modelSlot, jCol);
        stdHelmetBuf[modelSlot * 3] = hCol.r;
        stdHelmetBuf[modelSlot * 3 + 1] = hCol.g;
        stdHelmetBuf[modelSlot * 3 + 2] = hCol.b;
      }
    }

    let desiredSpeed;
    let turnHold;
    let turnAgility;
    let traverseFreq;
    let maxTraverseRad;
    let skidFactor;
    if (isAero) {
      desiredSpeed = 1.65 + Math.random() * 0.42;
      turnHold = 0.05 + Math.random() * 0.25;
      turnAgility = 0.85 + Math.random() * 0.30;
      traverseFreq = 0.55 + Math.random() * 0.35;
      maxTraverseRad = 0.68 + Math.random() * 0.20;
      skidFactor = 0.03 + Math.random() * 0.04;
    } else if (isSnowboarder) {
      desiredSpeed = 0.92 + (1 - swivelTrait) * 0.44 + Math.random() * 0.14;
      turnHold = 0.25 + Math.random() * 0.75;
      turnAgility = 0.58 + Math.random() * 0.36;
      traverseFreq = 0.48 + Math.random() * 0.34;
      maxTraverseRad = 1.10 + Math.random() * 0.16;
      skidFactor = 0.12 + Math.random() * 0.14;
    } else {
      const styleRoll = Math.random();
      if (styleRoll < 0.35) {
        // Sharp edge-holders: pivot quickly and hold edge to scrub vertical speed on steep pitches
        desiredSpeed = 0.85 + Math.random() * 0.50;
        turnHold = 1.4 + Math.random() * 1.5;
        turnAgility = 1.05 + Math.random() * 0.35;
        traverseFreq = 0.90 + Math.random() * 0.45;
        maxTraverseRad = 1.16 + Math.random() * 0.12;
        skidFactor = 0.22 + Math.random() * 0.14;
      } else if (styleRoll < 0.70) {
        // Slow smooth carvers: gradual turn initiation, cleaner rail-like conversion to horizontal speed
        desiredSpeed = 0.88 + Math.random() * 0.52;
        turnHold = 0.05 + Math.random() * 0.35;
        turnAgility = 0.46 + Math.random() * 0.26;
        traverseFreq = 0.68 + Math.random() * 0.38;
        maxTraverseRad = 1.12 + Math.random() * 0.12;
        skidFactor = 0.06 + Math.random() * 0.08;
      } else {
        // Long-traverse cruisers/noobs: hold long shallow-downhill traverses to bleed speed before turning
        desiredSpeed = 0.64 + Math.random() * 0.28;
        turnHold = 2.6 + Math.random() * 1.4;
        turnAgility = 0.55 + Math.random() * 0.30;
        traverseFreq = 0.38 + Math.random() * 0.24;
        maxTraverseRad = 1.25 + Math.random() * 0.10;
        skidFactor = 0.15 + Math.random() * 0.12;
      }
    }

    const person = {
      id: i,
      role,
      isAero,
      isSnowboarder,
      isGhost,
      swivelTrait,
      modelSlot,
      gearSlot,
      state: 'SKIING',
      liftId: 1,
      carrier: null,
      slotOffset: 0,
      route: null,
      dist: 0,
      desiredSpeed,
      turnHold,
      turnAgility,
      traverseFreq,
      maxTraverseRad,
      skidFactor,
      curSpeed: desiredSpeed * 0.65,
      carvePhase: Math.random() * Math.PI * 2,
      carveEffort: 0,
      slalomAmp: isSnowboarder
        ? 0.55 + swivelTrait * 0.65
        : isAero
        ? 0.10 + swivelTrait * 0.45
        : 0.20 + swivelTrait * 1.05,
      slalomPhase: Math.random() * Math.PI * 2,
      slalomFreq: isSnowboarder
        ? 0.52 + swivelTrait * 0.48
        : isAero
        ? 0.50 + swivelTrait * 0.40
        : 0.62 + swivelTrait * 0.88,
      rollGain: isSnowboarder ? 0.26 + swivelTrait * 0.16 : isAero ? 0.08 : 0.14 + swivelTrait * 0.24,
      pos: new THREE.Vector3(),
      yaw: 0,
      bodyYaw: 0,
      roll: 0,
      terrainRoll: 0,
      skiPitch: 0,
      curLat: 0,
      laneBias: 0,
      driftAmp: 0.25,
      driftFreq: 0.07,
      driftPhase: 0,
      stateTimer: 0,
      pauseCooldown: 8 + Math.random() * 24,
      resumeBlend: 0,
      accelTimer: 0,
      accelDuration: 2.8,
      accelStart: 0.12,
      brakeStartYaw: 0,
      brakeTargetYaw: 0,
      preBrakeMoveYaw: 0,
      moveYaw: 0,
      segIdx: 0,
      lastGrade: 0,
      hasLastGrade: false,
      posInitialized: false,
      avoidLiftTrack: Math.random() < 0.85,
      centerDecided: false,
      queueSnap: false,
      wasVisible: true,
      hasLastTrail: false,
      lastTrailPos: new THREE.Vector3(),
      lastTrailWidth: isSnowboarder ? 0.15 : 0.11,
      lastTrailSlip: 0,
      hasLastTrailEdge: false,
      lastTrailLeft: new THREE.Vector3(),
      lastTrailRight: new THREE.Vector3(),
      lastTrailAlpha: 0,
      lastTrailBirth: 0,
      sprayAccum: Math.random(),
    };
    randomizeRunLine(person);

    const nLiftEnds = nL0Seed + nMidRouteSeed + nMidQueueSeed;
    const nTbarSeedEnd = nLiftEnds + Math.min(tbarInitialCarriers.length, isMobile ? 42 : 84);
    const nSlopeEnd = N_NORMAL - (isMobile ? 15 : 34);

    if (isGhost) {
      // Isolated Far West (L4) ghost ecosystem (2x reduced: 6 desktop / 3 mobile)
      const gIdx = i - N_NORMAL;
      const rideCount = isMobile ? 1 : 2;
      const slopeCount = isMobile ? 2 : 3;
      if (gIdx < rideCount && l4SeedCarrier) {
        person.state = 'RIDING';
        person.liftId = 4;
        person.carrier = l4SeedCarrier;
        person.slotOffset = gIdx === 0 ? -TBAR_SLOT_OFFSET : TBAR_SLOT_OFFSET;
        l4SeedCarrier.riders.push(person);
      } else if (gIdx < rideCount + slopeCount) {
        const sIdx = gIdx - rideCount;
        const rt = pickRoute(4, isSnowboarder, true);
        person.state = 'SKIING';
        person.liftId = 4;
        person.route = rt;
        person.dist = ((sIdx + 0.5) / slopeCount) * rt.totalLen * 0.88;
      } else {
        person.state = 'QUEUE';
        person.liftId = 4;
        person.queueSnap = true;
        liftQueues[4].push(person);
      }
    } else if (i < nL0Seed) {
      // Evenly spaced skiers on Chairlift L0 (Динамо-Тростян)
      const l0 = liftSimData[0];
      const upCars = l0.carriers.filter((c) => c.side === 'up');
      const car = upCars[Math.floor((i * upCars.length) / nL0Seed) % upCars.length];
      person.state = 'RIDING';
      person.liftId = 0;
      person.carrier = car;
      person.slotOffset = 0;
      car.riders.push(person);
    } else if (i < nL0Seed + nMidRouteSeed) {
      // Skiers descending under-chairlift route -> flat snow bridge -> 12-та станція
      const midRt = (routesByLift.get(0) || []).find((r) => r.to_mid_station) || pickRoute(0, false);
      person.state = 'SKIING';
      person.route = midRt;
      person.dist = ((i - nL0Seed) / nMidRouteSeed + 0.08) * midRt.totalLen * 0.80;
    } else if (i < nLiftEnds && liftSimData[0]?.midStation) {
      // Seeded FIFO queue at 12-та станція stretching toward the bridge
      person.state = 'QUEUE_MID';
      person.liftId = 0;
      person.queueSnap = true;
      midQueues[0].push(person);
    } else if (i < nTbarSeedEnd) {
      // Pre-populate non-ghost T-bars (L1, L2, L3, L5, L6) with 90% complementary pairs & 10% solo riders
      const slot = tbarInitialCarriers[tbarSeedCursor];
      const randSlot = Math.random() < 0.5 ? -TBAR_SLOT_OFFSET : TBAR_SLOT_OFFSET;
      if (slot.car.riders.length === 0) {
        person.slotOffset = randSlot;
        slot.car.riders.push(person);
        const wantPair = Math.floor(Math.random() * TBAR_SOLO_DENOM) !== 0 && i + 1 < nTbarSeedEnd;
        if (!wantPair) tbarSeedCursor++;
      } else {
        person.slotOffset = -slot.car.riders[0].slotOffset;
        slot.car.riders.push(person);
        tbarSeedCursor++;
      }
      person.state = 'RIDING';
      person.liftId = slot.lid;
      person.carrier = slot.car;
    } else if (i < nSlopeEnd) {
      // Spread evenly across active non-ghost slopes & lifts
      const tbarPool = activeTbarIds;
      const allPool = [0, ...activeTbarIds];
      const srcLift = isSnowboarder ? tbarPool[i % tbarPool.length] : allPool[i % allPool.length];
      const rt = pickRoute(srcLift, isSnowboarder);
      person.state = 'SKIING';
      person.route = rt;
      person.centerDecided = false;
      const rawDist = ((i * 0.6180339887) % 1.0) * rt.totalLen * 0.88;
      person.dist =
        rt.isCenterBound && rt.centerDecisionDist > 0
          ? Math.min(rawDist, rt.centerDecisionDist * 0.95)
          : rawDist;
    } else {
      // Balanced queues across active non-ghost T-bars
      const targetLift = activeTbarIds[i % activeTbarIds.length];
      person.state = 'QUEUE';
      person.liftId = targetLift;
      person.queueSnap = true;
      liftQueues[targetLift].push(person);
    }
    skiers.push(person);
  }

  for (const ls of liftSimData) {
    syncTbarBatch(ls, liftQueues[ls.id]);
  }

  geos.stdBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(stdHelmetBuf, 3));
  geos.aeroBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(aeroHelmetBuf, 3));
  geos.snbBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(snbHelmetBuf, 3));

  for (const inst of [skisInst, boardInst, stdBodyInst, aeroBodyInst, snbBodyInst]) {
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }

  const sRoutePos = new THREE.Vector3();
  const sRouteDir = new THREE.Vector3();
  const sCurPos = new THREE.Vector3();
  const sCurDir = new THREE.Vector3();
  const sCurRight = new THREE.Vector3();
  const sLookPos = new THREE.Vector3();
  const sLookDir = new THREE.Vector3();
  const sLookRight = new THREE.Vector3();
  const sWidths = { leftW: 0.5, rightW: 0.5, segIdx: 0 };
  const sCurWidths = { leftW: 0.5, rightW: 0.5, segIdx: 0 };
  const sProj = { segIdx: 0, dist: 0, t: 0 };
  const sLatInfo = { lat: 0, maxLeft: 0, maxRight: 0, edgeFade: 0, narrowScale: 0 };

  function sampleRouteInto(rt, d, outPos, outDir, outW = sWidths, outRight = null, segHint = -1) {
    const cl = rt.cumLens;
    const lastIdx = cl.length - 1;
    const clamped = Math.max(0, Math.min(rt.totalLen, d));
    let lo = 0;
    let hi = lastIdx;
    if (segHint >= 0 && segHint < lastIdx && clamped >= cl[segHint]) {
      const maxProbe = Math.min(lastIdx - 1, segHint + 3);
      let found = false;
      for (let k = segHint; k <= maxProbe; k++) {
        if (clamped <= cl[k + 1] || k === lastIdx - 1) {
          lo = k;
          hi = k + 1;
          found = true;
          break;
        }
      }
      if (!found) {
        while (lo + 1 < hi) {
          const mid = (lo + hi) >> 1;
          if (cl[mid] <= clamped) lo = mid;
          else hi = mid;
        }
      }
    } else {
      while (lo + 1 < hi) {
        const mid = (lo + hi) >> 1;
        if (cl[mid] <= clamped) lo = mid;
        else hi = mid;
      }
    }
    const segLen = Math.max(cl[hi] - cl[lo], 1e-5);
    const alpha = (clamped - cl[lo]) / segLen;
    outPos.lerpVectors(rt.pts[lo], rt.pts[hi], alpha);
    outDir.subVectors(rt.pts[hi], rt.pts[lo]).normalize();
    outW.leftW = rt.leftWidths[lo] * (1 - alpha) + rt.leftWidths[hi] * alpha;
    outW.rightW = rt.rightWidths[lo] * (1 - alpha) + rt.rightWidths[hi] * alpha;
    outW.segIdx = lo;
    if (outRight && rt.rightX) {
      const rx = rt.rightX[lo] * (1 - alpha) + rt.rightX[hi] * alpha;
      const rz = rt.rightZ[lo] * (1 - alpha) + rt.rightZ[hi] * alpha;
      const rl = Math.hypot(rx, rz) || 1;
      outRight.set(rx / rl, 0, rz / rl);
    }
    return 0.5 * (outW.leftW + outW.rightW);
  }

  function projectOntoRouteInto(rt, px, pz, startSegIdx, out = sProj) {
    const pts = rt.pts;
    const cl = rt.cumLens;
    const maxSeg = pts.length - 2;
    const s0 = Math.max(0, Math.min(maxSeg, startSegIdx));
    const s1 = Math.min(maxSeg, s0 + 2);
    let bestSeg = s0;
    let bestD2 = Infinity;
    let bestT = 0;
    for (let k = s0; k <= s1; k++) {
      const ax = pts[k].x;
      const az = pts[k].z;
      const dx = pts[k + 1].x - ax;
      const dz = pts[k + 1].z - az;
      const len2 = dx * dx + dz * dz;
      const t = len2 > 1e-8 ? Math.max(0, Math.min(1, ((px - ax) * dx + (pz - az) * dz) / len2)) : 0;
      const cx = ax + dx * t - px;
      const cz = az + dz * t - pz;
      const d2 = cx * cx + cz * cz;
      if (d2 <= bestD2) {
        bestD2 = d2;
        bestSeg = k;
        bestT = t;
      }
    }
    const segLen = cl[bestSeg + 1] - cl[bestSeg];
    out.segIdx = bestSeg;
    out.t = bestT;
    out.dist = cl[bestSeg] + bestT * segLen;
    return out;
  }

  function computeCorridorLatInto(sk, rt, d, halfSpan, widths, out = sLatInfo) {
    const edgeFade = Math.min(1.0, Math.min(d / 3.2, (rt.totalLen - d) / 3.2));
    const narrowScale = smoothstep(0.08, 0.35, halfSpan);
    const midOff = 0.5 * (widths.rightW - widths.leftW);
    const laneFrac = THREE.MathUtils.clamp(
      sk.laneBias + sk.driftAmp * Math.sin(d * sk.driftFreq + sk.driftPhase),
      -0.82,
      0.82
    );
    const macroLat = (midOff + laneFrac * halfSpan * 0.68) * narrowScale * edgeFade;
    const maxLeft = Math.max(0, widths.leftW - 0.16) * edgeFade * narrowScale;
    const maxRight = Math.max(0, widths.rightW - 0.16) * edgeFade * narrowScale;
    out.lat = THREE.MathUtils.clamp(macroLat, -maxLeft, maxRight);
    out.maxLeft = maxLeft;
    out.maxRight = maxRight;
    out.edgeFade = edgeFade;
    out.narrowScale = narrowScale;
    return out;
  }

  const hutColliders = [];
  for (const h of landmarksData?.huts || []) {
    const yaw = h.yaw || 0;
    const cos = Math.cos(yaw);
    const sin = Math.sin(yaw);
    const halfL = h.length_u * 0.5 + 0.24;
    const halfW = h.width_u * 0.5 + 0.24;
    const boundR = Math.hypot(halfL, halfW);
    hutColliders.push({
      x: h.pos[0],
      z: h.pos[2],
      cos,
      sin,
      halfL,
      halfW,
      minX: h.pos[0] - boundR,
      maxX: h.pos[0] + boundR,
      minZ: h.pos[2] - boundR,
      maxZ: h.pos[2] + boundR,
    });
    if (h.roof_style === 'inverted') {
      const ax = h.length_u * 0.48 + 0.23 - 0.03;
      const az = -h.width_u * 0.08;
      const wx = h.pos[0] + ax * cos + az * sin;
      const wz = h.pos[2] - ax * sin + az * cos;
      const aHalfL = 0.23 + 0.22;
      const aHalfW = h.width_u * 0.36 + 0.22;
      const aBoundR = Math.hypot(aHalfL, aHalfW);
      hutColliders.push({
        x: wx,
        z: wz,
        cos,
        sin,
        halfL: aHalfL,
        halfW: aHalfW,
        minX: wx - aBoundR,
        maxX: wx + aBoundR,
        minZ: wz - aBoundR,
        maxZ: wz + aBoundR,
      });
    }
  }

  function pushOutOfHuts(pos) {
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

  function discourageTbarCorridor(baseX, baseZ, rightX, rightZ, latTarget, maxLeft, maxRight) {
    const tx = baseX + rightX * latTarget;
    const tz = baseZ + rightZ * latTarget;
    for (let k = 0; k < tbarCorridors.length; k++) {
      const tc = tbarCorridors[k];
      if (tx < tc.minX || tx > tc.maxX || tz < tc.minZ || tz > tc.maxZ) continue;
      const dx = tx - tc.ax;
      const dz = tz - tc.az;
      const s = dx * tc.ux + dz * tc.uz;
      if (s < 2.5 || s > tc.len - 2.5) continue;
      const liftRx = -tc.uz;
      const liftRz = tc.ux;
      const dotR = liftRx * rightX + liftRz * rightZ;
      if (Math.abs(dotR) <= 0.25) continue;
      const perp = dx * liftRx + dz * liftRz;
      const absPerp = Math.abs(perp);
      if (absPerp >= 1.15) continue;
      const pushDist = (1.15 - absPerp) * 0.95;
      let pushSign;
      if (absPerp >= 0.15) {
        pushSign = perp >= 0 ? 1 : -1;
      } else {
        const roomPos = dotR >= 0 ? maxRight - latTarget : latTarget + maxLeft;
        const roomNeg = dotR >= 0 ? latTarget + maxLeft : maxRight - latTarget;
        pushSign = roomPos >= roomNeg ? 1 : -1;
      }
      const deltaRight = pushSign * (dotR >= 0 ? 1 : -1) * pushDist;
      return THREE.MathUtils.clamp(latTarget + deltaRight, -maxLeft, maxRight);
    }
    return latTarget;
  }

  const sCarPos = new THREE.Vector3();
  const sCarDir = new THREE.Vector3();
  const sRiderPos = new THREE.Vector3();
  const sRiderDir = new THREE.Vector3();
  const sUpDir = new THREE.Vector3();
  const sRight = new THREE.Vector3();
  const sWaitPos = new THREE.Vector3();
  const sNormal = new THREE.Vector3();
  const sChairBodyPos = new THREE.Vector3();
  const dummyQuat = new THREE.Quaternion();
  const euler = new THREE.Euler(0, 0, 0, 'YXZ');
  const dummyScale = new THREE.Vector3(1, 1, 1);
  const dummyMat = new THREE.Matrix4();

  const sSkiSurf = { y: 0, pitch: 0, terrainRoll: 0 };
  function sampleSkiSurface(px, pz, yaw, out = sSkiSurf) {
    const fwdX = Math.sin(yaw);
    const fwdZ = Math.cos(yaw);
    const rightX = fwdZ;
    const rightZ = -fwdX;
    const yC = sampleTerrainY(px, pz);
    const yF = sampleTerrainY(px + fwdX * 0.16, pz + fwdZ * 0.16);
    const yB = sampleTerrainY(px - fwdX * 0.16, pz - fwdZ * 0.16);
    const yR = sampleTerrainY(px + rightX * 0.048, pz + rightZ * 0.048);
    const yL = sampleTerrainY(px - rightX * 0.048, pz - rightZ * 0.048);
    out.pitch = Math.atan2(yB - yF, 0.32);
    out.terrainRoll = Math.atan2(yR - yL, 0.096);
    out.y = Math.max(yC, 0.5 * (yF + yB), 0.5 * (yL + yR)) + 0.016;
    return out;
  }

  for (const ls of liftSimData) {
    ls.midCableU = -1;
    ls.midApproachRoute = (routesByLift.get(ls.id) || []).find((r) => r.to_mid_station) || null;
    if (!ls.midStation?.board_pos) continue;
    const [bx, , bz] = ls.midStation.board_pos;
    const samples = ls.upCable.samples;
    const cumLens = ls.upCable.cumLens;
    let bestD2 = Infinity;
    let bestIdx = 0;
    for (let k = 0; k < samples.length; k++) {
      const dx = samples[k].x - bx;
      const dz = samples[k].z - bz;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        bestIdx = k;
      }
    }
    ls.midCableU = cumLens[bestIdx] / Math.max(ls.upCable.totalLen, 1e-4);
  }

  function getMidQueueSlotInto(ls, mqIdx, outPos) {
    if (mqIdx === 0 || !ls.midApproachRoute) {
      const uStand = Math.max(0.02, ls.midCableU - 0.0004);
      sampleCableInto(ls.upCable, uStand, sRiderPos, sRiderDir);
      const hLen = Math.hypot(sRiderDir.x, sRiderDir.z) || 1.0;
      const dirHx = sRiderDir.x / hLen;
      const dirHz = sRiderDir.z / hLen;
      outPos.set(sRiderPos.x, sampleTerrainY(sRiderPos.x, sRiderPos.z), sRiderPos.z);
      return Math.atan2(dirHx, dirHz);
    }
    const rt = ls.midApproachRoute;
    const dSlot = Math.max(0.5, rt.totalLen - 0.35 - (mqIdx - 1) * 0.32);
    sampleRouteInto(rt, dSlot, sRoutePos, sRouteDir);
    outPos.set(sRoutePos.x, sampleTerrainY(sRoutePos.x, sRoutePos.z), sRoutePos.z);
    return Math.atan2(sRouteDir.x, sRouteDir.z);
  }

  function getTbarGatePosInto(ls, slotOffset, outPos) {
    const botPt = ls.upCable.samples[0];
    sUpDir.subVectors(ls.upCable.samples[1], botPt).normalize();
    sRight.set(-sUpDir.z, 0, sUpDir.x).normalize();
    outPos
      .copy(botPt)
      .addScaledVector(sUpDir, ls.boardOffsetU)
      .addScaledVector(sRight, slotOffset);
    return Math.atan2(sUpDir.x, sUpDir.z);
  }

  function emitTrailIfMoved(sk, baseWidth, alpha, nowSec, tangentYaw = null) {
    if (!trailsController || sk.isGhost) return;
    if (!sk.hasLastTrail) {
      sk.lastTrailPos.copy(sk.pos);
      sk.lastTrailWidth = baseWidth;
      sk.lastTrailSlip = 0;
      sk.lastTrailAlpha = 0;
      sk.lastTrailBirth = nowSec;
      sk.hasLastTrail = true;
      sk.hasLastTrailEdge = false;
      return;
    }
    const dx = sk.pos.x - sk.lastTrailPos.x;
    const dz = sk.pos.z - sk.lastTrailPos.z;
    const d2 = dx * dx + dz * dz;
    if (d2 >= 0.045) {
      if (d2 > 3.5 * 3.5) {
        sk.lastTrailPos.copy(sk.pos);
        sk.lastTrailWidth = baseWidth;
        sk.lastTrailSlip = 0;
        sk.lastTrailAlpha = 0;
        sk.lastTrailBirth = nowSec;
        sk.hasLastTrailEdge = false;
        return;
      }
      const motionYaw = Math.atan2(dx, dz);
      const slipAngle = Math.min(Math.abs(wrapAngle(sk.yaw - motionYaw)), Math.PI * 0.5);
      const sinSlip = Math.sin(slipAngle);
      const cosSlip = Math.cos(slipAngle);
      const rollAmt = Math.abs(sk.roll);
      const gearLen = sk.isSnowboarder ? 0.38 : 0.36;
      const dynWidth = Math.max(
        baseWidth,
        Math.min(sk.isSnowboarder ? 0.40 : 0.38, baseWidth * cosSlip + gearLen * sinSlip + rollAmt * 0.05)
      );
      const slipFactor = Math.min(1.0, sinSlip * 1.35 + rollAmt * 0.25);

      const added = trailsController.addTrailSegment(
        sk.lastTrailPos.x,
        sk.lastTrailPos.y,
        sk.lastTrailPos.z,
        sk.pos.x,
        sk.pos.y,
        sk.pos.z,
        sk.lastTrailWidth,
        dynWidth,
        sk.lastTrailAlpha,
        alpha,
        sk.lastTrailBirth,
        nowSec,
        sk.isSnowboarder,
        sk.lastTrailSlip,
        slipFactor,
        sk.hasLastTrailEdge ? sk.lastTrailLeft : null,
        sk.hasLastTrailEdge ? sk.lastTrailRight : null,
        sk.lastTrailLeft,
        sk.lastTrailRight,
        tangentYaw
      );
      sk.lastTrailPos.copy(sk.pos);
      sk.lastTrailWidth = dynWidth;
      sk.lastTrailSlip = slipFactor;
      sk.lastTrailAlpha = alpha;
      sk.lastTrailBirth = nowSec;
      sk.hasLastTrailEdge = Boolean(added);
    }
  }

  const sprayMaxDist = sprayController ? sprayController.maxDist : 0;
  const sprayMaxDist2 = sprayMaxDist * sprayMaxDist;

  function emitSnowSpray(sk, dt, elapsedSec, camPos, speedAbs, crossSlopeAmt, extraBrake = 0, downhillDrop = 0.25) {
    if (!sprayController || !camPos || sk.isGhost) return;
    const dxC = sk.pos.x - camPos.x;
    const dyC = sk.pos.y - camPos.y;
    const dzC = sk.pos.z - camPos.z;
    if (dxC * dxC + dyC * dyC + dzC * dzC > sprayMaxDist2) return;

    const speedGate = extraBrake > 0
      ? smoothstep(0.55, 1.30, speedAbs)
      : smoothstep(0.92, 1.78, speedAbs);
    const slopeGate = extraBrake > 0 ? 1.0 : smoothstep(0.07, 0.22, downhillDrop);
    const speedDrive = Math.pow(speedGate, 1.35) * (0.12 + 0.88 * slopeGate);
    const swivelSignal = crossSlopeAmt + Math.abs(sk.roll) * 0.65;
    const swivelGate = extraBrake > 0
      ? Math.max(0.75, smoothstep(0.15, 0.65, swivelSignal))
      : Math.pow(smoothstep(0.24, 0.78, swivelSignal), 1.45);
    const intensity = speedDrive * (0.04 + 1.25 * swivelGate + extraBrake * 0.75);
    if (intensity < 0.10) return;

    sk.sprayAccum += dt * (26.0 + 84.0 * intensity);
    if (sk.sprayAccum > 10.0) sk.sprayAccum = 10.0;

    const emitCount = Math.floor(sk.sprayAccum);
    if (emitCount <= 0) return;
    sk.sprayAccum -= emitCount;

    const fwdX = Math.sin(sk.yaw);
    const fwdZ = Math.cos(sk.yaw);
    const rightX = fwdZ;
    const rightZ = -fwdX;
    const cosP = Math.cos(sk.skiPitch);
    const sinP = Math.sin(sk.skiPitch);
    const backX = -cosP * fwdX;
    const backY = sinP;
    const backZ = -cosP * fwdZ;
    const baseTail = sk.isSnowboarder ? 0.178 : 0.155;
    const speedNorm = Math.min(1.6, speedAbs / 1.35);

    for (let k = 0; k < emitCount; k++) {
      const frac = (k + 0.5) / emitCount;
      const stepBack = speedAbs * dt * frac;
      const birthSec = elapsedSec - dt * frac;

      const tailDist = baseTail + Math.random() * 0.018 + stepBack;
      const latJitter = sk.isSnowboarder
        ? (Math.random() - 0.5) * 0.075
        : ((k & 1) === 0 ? -0.034 : 0.034) + (Math.random() - 0.5) * 0.018;
      const px = sk.pos.x + backX * tailDist + rightX * latJitter;
      const pz = sk.pos.z + backZ * tailDist + rightZ * latJitter;
      const py = sampleTerrainY(px, pz) + 0.008;

      const rearSpd = (0.14 + Math.random() * 0.14 + 0.18 * intensity) * speedNorm;
      const latDrift = (Math.random() - 0.5) * 0.03;
      const vx = backX * rearSpd + rightX * latDrift;
      const vy = backY * rearSpd;
      const vz = backZ * rearSpd + rightZ * latDrift;

      const size = 0.030 + 0.024 * Math.min(1.2, intensity);
      const life = 0.26 + 0.28 * Math.min(1.2, intensity);
      const alpha = Math.min(0.64, 0.28 + 0.34 * intensity);
      sprayController.emit(px, py, pz, vx, vy, vz, size, life, alpha, birthSec);
    }
  }

  let currentSeason = 'winter';

  function updateSummerRiders(culler = null, forceVisibleId = -1) {
    if (!chairLift) return;
    let dirty = false;
    for (let i = 0; i < summerRiders.length; i++) {
      const r = summerRiders[i];
      const u = (r.baseU + chairLift.phase) % 1.0;
      if (u < r.prevU) {
        r.side = r.side === 'up' ? 'down' : 'up';
      }
      r.prevU = u;

      const cable = r.side === 'up' ? chairLift.upCable : chairLift.downCable;
      sampleCableInto(cable, u, sCarPos, sCarDir);
      r.pos.set(sCarPos.x, sCarPos.y - 0.688, sCarPos.z);

      const forceVis = r.id === forceVisibleId;
      const inVisual = forceVis || !culler || culler.isInForestView(sCarPos, 2.5);
      if (!inVisual) {
        if (r.wasVisible) {
          summerBodyInst.setMatrixAt(r.slot, HIDDEN_MATRIX);
          r.wasVisible = false;
          dirty = true;
        }
        if (culler) culler.stats.skiersCulled++;
        continue;
      }

      r.wasVisible = true;
      if (culler) culler.stats.skiersVisible++;
      r.yaw = Math.atan2(sCarDir.x, sCarDir.z);
      euler.set(0, r.yaw, 0, 'YXZ');
      dummyQuat.setFromEuler(euler);
      dummyMat.compose(r.pos, dummyQuat, dummyScale);
      summerBodyInst.setMatrixAt(r.slot, dummyMat);
      dirty = true;
    }
    if (dirty) summerBodyInst.instanceMatrix.needsUpdate = true;
  }

  function setSeason(season) {
    currentSeason = season === 'summer' ? 'summer' : 'winter';
    const isSummer = currentSeason === 'summer';
    skisInst.visible = !isSummer;
    boardInst.visible = !isSummer;
    stdBodyInst.visible = !isSummer;
    aeroBodyInst.visible = !isSummer;
    snbBodyInst.visible = !isSummer;
    ghostSkisInst.visible = !isSummer;
    ghostBoardInst.visible = !isSummer;
    ghostStdBodyInst.visible = !isSummer;
    ghostAeroBodyInst.visible = !isSummer;
    ghostSnbBodyInst.visible = !isSummer;
    summerBodyInst.visible = isSummer;

    if (isSummer && chairLift) {
      for (let i = 0; i < summerRiders.length; i++) {
        summerRiders[i].wasVisible = false;
        summerRiders[i].prevU = (summerRiders[i].baseU + chairLift.phase) % 1.0;
      }
    } else {
      for (let i = 0; i < skiers.length; i++) {
        skiers[i].wasVisible = false;
      }
    }
  }

  function updateSkiers(dt, elapsedSec = 0, camPos = null, culler = null, forceVisibleId = -1) {
    if (currentSeason === 'summer') {
      updateSummerRiders(culler, forceVisibleId);
      return;
    }

    let skisDirty = false;
    let boardsDirty = false;
    let stdDirty = false;
    let aeroDirty = false;
    let snbDirty = false;
    let ghostSkisDirty = false;
    let ghostBoardsDirty = false;
    let ghostStdDirty = false;
    let ghostAeroDirty = false;
    let ghostSnbDirty = false;

    const writeGearMatrix = (sk, mat) => {
      if (sk.isGhost) {
        if (sk.isSnowboarder) {
          ghostBoardInst.setMatrixAt(sk.gearSlot, mat);
          ghostBoardsDirty = true;
        } else {
          ghostSkisInst.setMatrixAt(sk.gearSlot, mat);
          ghostSkisDirty = true;
        }
        return;
      }
      if (sk.isSnowboarder) {
        boardInst.setMatrixAt(sk.gearSlot, mat);
        boardsDirty = true;
      } else {
        skisInst.setMatrixAt(sk.gearSlot, mat);
        skisDirty = true;
      }
    };

    const writeBodyMatrix = (sk, mat, isSitVal) => {
      if (sk.isGhost) {
        if (sk.role === 'snb') {
          ghostSnbBodyInst.setMatrixAt(sk.modelSlot, mat);
          ghostSnbDirty = true;
        } else if (sk.role === 'aero') {
          ghostAeroBodyInst.setMatrixAt(sk.modelSlot, mat);
          ghostAeroDirty = true;
        } else {
          ghostStdBodyInst.setMatrixAt(sk.modelSlot, mat);
          ghostStdDirty = true;
        }
        return;
      }
      if (sk.role === 'snb') {
        snbBodyInst.setMatrixAt(sk.modelSlot, mat);
        snbSitBuf[sk.modelSlot] = isSitVal;
        snbDirty = true;
      } else if (sk.role === 'aero') {
        aeroBodyInst.setMatrixAt(sk.modelSlot, mat);
        aeroSitBuf[sk.modelSlot] = isSitVal;
        aeroDirty = true;
      } else {
        stdBodyInst.setMatrixAt(sk.modelSlot, mat);
        stdSitBuf[sk.modelSlot] = isSitVal;
        stdDirty = true;
      }
    };

    const hideSkierVisuals = (sk) => {
      writeGearMatrix(sk, HIDDEN_MATRIX);
      writeBodyMatrix(sk, HIDDEN_MATRIX, 0);
    };

    for (const ls of liftSimData) {
      for (const car of ls.carriers) car.isOccupied = false;
    }

    // 1. Pair waiting skiers & snowboarders onto passing empty uphill carriers
    for (const ls of liftSimData) {
      if (!ls.active) continue;
      const q = liftQueues[ls.id];
      const mq = midQueues[ls.id];
      const midU = ls.midCableU;
      if (q.length === 0 && mq.length === 0) continue;

      for (const car of ls.carriers) {
        if (car.side !== 'up' || car.riders.length > 0) continue;
        const u = getCarrierPoseInto(ls, car, sCarPos, sCarDir);
        const boardWin = Math.min(0.028, (ls.isChair ? 0.85 : 0.28) / Math.max(1, ls.upCable.totalLen));
        if (q.length > 0 && (ls.isChair ? u < 0.045 : u >= ls.boardU && u <= ls.boardU + boardWin)) {
          if (ls.isChair) {
            const sk = q.shift();
            sk.state = 'RIDING';
            sk.liftId = ls.id;
            sk.carrier = car;
            sk.slotOffset = 0.0;
            sk.posInitialized = false;
            sk.hasLastTrail = false;
            sk.queueSnap = false;
            car.riders.push(sk);
          } else {
            syncTbarBatch(ls, q);
            if (ls.tbarBatch.riders.length > 0) {
              const r0 = ls.tbarBatch.riders[0];
              getTbarGatePosInto(ls, ls.tbarBatch.slots[0], sWaitPos);
              const dist0 = Math.hypot(r0.pos.x - sWaitPos.x, r0.pos.z - sWaitPos.z);
              const r0Ready = r0.queueSnap || dist0 < 0.42;
              if (r0Ready) {
                let count = 1;
                if (ls.tbarBatch.riders.length === 2 && q.length >= 2) {
                  const r1 = ls.tbarBatch.riders[1];
                  getTbarGatePosInto(ls, ls.tbarBatch.slots[1], sWaitPos);
                  const dist1 = Math.hypot(r1.pos.x - sWaitPos.x, r1.pos.z - sWaitPos.z);
                  const r1Ready = r1.queueSnap || dist1 < 0.65;
                  if (!r1Ready && u < ls.boardU + boardWin * 0.78) {
                    continue;
                  }
                  if (r1Ready) {
                    count = 2;
                  }
                }
                for (let k = 0; k < count && q.length > 0; k++) {
                  const sk = q.shift();
                  sk.state = 'RIDING';
                  sk.liftId = ls.id;
                  sk.carrier = car;
                  sk.slotOffset = ls.tbarBatch.slots[k];
                  sk.posInitialized = false;
                  sk.hasLastTrail = false;
                  sk.queueSnap = false;
                  car.riders.push(sk);
                }
                ls.tbarBatch.riders.length = 0;
                ls.tbarBatch.slots.length = 0;
                ls.tbarBatch.soloLocked = false;
                syncTbarBatch(ls, q);
              }
            }
          }
        } else if (mq.length > 0 && midU > 0 && u >= midU - 0.0006 && u <= midU + 0.0011) {
          const headSk = mq[0];
          getMidQueueSlotInto(ls, 0, sWaitPos);
          const distToBoard = Math.hypot(headSk.pos.x - sWaitPos.x, headSk.pos.z - sWaitPos.z);
          if (headSk.queueSnap || distToBoard < 0.25) {
            const sk = mq.shift();
            sk.state = 'RIDING';
            sk.liftId = ls.id;
            sk.carrier = car;
            sk.slotOffset = 0.0;
            sk.posInitialized = false;
            sk.hasLastTrail = false;
            sk.queueSnap = false;
            car.riders.push(sk);
          }
        }
        if (q.length === 0 && mq.length === 0) break;
      }
    }

    // 2. Advance every person
    for (let i = 0; i < skiers.length; i++) {
      const sk = skiers[i];
      const forceVis = sk.id === forceVisibleId;
      let inVisual = true;
      let bodyYOff = 0;
      let gearYaw = sk.yaw;
      let isSitting = 0;

      if (sk.state === 'QUEUE') {
        const ls = liftSimData[sk.liftId];
        const q = liftQueues[sk.liftId];
        syncTbarBatch(ls, q);
        const qIdx = Math.max(0, q.indexOf(sk));
        const botPt = ls.upCable.samples[0];
        sUpDir.subVectors(ls.upCable.samples[1], botPt).normalize();
        sRight.set(-sUpDir.z, 0, sUpDir.x).normalize();

        let targetYaw = Math.atan2(sUpDir.x, sUpDir.z);
        const batchIdx = ls.isChair ? -1 : ls.tbarBatch.riders.indexOf(sk);
        if (ls.isChair) {
          sWaitPos
            .copy(botPt)
            .addScaledVector(sUpDir, -0.35 - qIdx * 0.22)
            .addScaledVector(sRight, qIdx % 2 === 0 ? -0.07 : 0.07);
        } else {
          if (batchIdx >= 0) {
            // Active boarding gate: next 1 or 2 people straddling upCable (botPt) in complementary slots
            sWaitPos
              .copy(botPt)
              .addScaledVector(sUpDir, ls.boardOffsetU)
              .addScaledVector(sRight, ls.tbarBatch.slots[batchIdx]);
          } else {
            // 2-wide waiting queue behind a clear distance gap; Low West lines uphill along arrival trajectory
            const qi = Math.max(0, qIdx - ls.tbarBatch.riders.length);
            if (ls.id === 3) {
              const row = Math.floor(qi / 2);
              const col = qi % 2;
              const sUpOff = ls.boardOffsetU + 0.33 + row * 0.30;
              const sRightOff = 0.44 + row * 0.055 + (col === 0 ? -0.10 : 0.10);
              sWaitPos
                .copy(botPt)
                .addScaledVector(sUpDir, sUpOff)
                .addScaledVector(sRight, sRightOff);
              targetYaw =
                row === 0
                  ? Math.atan2(-sUpDir.x * 0.62 - sRight.x * 0.78, -sUpDir.z * 0.62 - sRight.z * 0.78)
                  : Math.atan2(-sUpDir.x * 0.96 - sRight.x * 0.28, -sUpDir.z * 0.96 - sRight.z * 0.28);
            } else if (ls.id === 2) {
              // Mid West: 2-wide queue on the open -sRight slope uphill of the hut with generous spacing
              const row = Math.floor(qi / 2);
              const col = qi % 2;
              const sRightOff = -(0.78 + row * 0.34);
              const sUpOff = ls.boardOffsetU + 0.08 + row * 0.09 + (col === 0 ? 0.13 : -0.13);
              sWaitPos
                .copy(botPt)
                .addScaledVector(sUpDir, sUpOff)
                .addScaledVector(sRight, sRightOff);
              targetYaw =
                row === 0
                  ? Math.atan2(sUpDir.x * 0.55 + sRight.x * 0.84, sUpDir.z * 0.55 + sRight.z * 0.84)
                  : Math.atan2(sUpDir.x * 0.22 + sRight.x * 0.97, sUpDir.z * 0.22 + sRight.z * 0.97);
            } else if (ls.id === 8) {
              // Center-2 green lift: 2-wide queue on the South (-sRight) flank reached around behind the station house
              const row = Math.floor(qi / 2);
              const col = qi % 2;
              const sRightOff = -(0.52 + row * 0.22);
              const sUpOff = ls.boardOffsetU + (col === 0 ? 0.09 : -0.09) - row * 0.18;
              sWaitPos
                .copy(botPt)
                .addScaledVector(sUpDir, sUpOff)
                .addScaledVector(sRight, sRightOff);
              targetYaw = Math.atan2(
                sUpDir.x * 0.84 + sRight.x * 0.54,
                sUpDir.z * 0.84 + sRight.z * 0.54
              );
            } else {
              const isNorth = ls.id === 5;
              const approachSign = isNorth ? -1 : 1;
              const gapOffset = isNorth ? 0.68 : 0.52;
              const row = Math.floor(qi / 2);
              const col = qi % 2;
              const sRightOff = approachSign * (gapOffset + row * 0.24);
              const sUpOff = ls.boardOffsetU + (col === 0 ? 0.09 : -0.09) - row * 0.025;
              sWaitPos
                .copy(botPt)
                .addScaledVector(sUpDir, sUpOff)
                .addScaledVector(sRight, sRightOff);
              targetYaw = Math.atan2(
                sUpDir.x * 0.88 - approachSign * sRight.x * 0.48,
                sUpDir.z * 0.88 - approachSign * sRight.z * 0.48
              );
            }
          }
        }

        const dxQ = sWaitPos.x - sk.pos.x;
        const dzQ = sWaitPos.z - sk.pos.z;
        const distQ = Math.hypot(dxQ, dzQ);
        if (sk.queueSnap || distQ < 0.012) {
          sk.pos.copy(sWaitPos);
          sk.yaw = targetYaw;
          sk.queueSnap = false;
        } else if (ls.isChair) {
          const stepAlpha = Math.min(1, dt * 6.0);
          sk.pos.lerp(sWaitPos, stepAlpha);
          sk.yaw = lerpAngle(sk.yaw, targetYaw, stepAlpha);
        } else {
          const walkSpeed = batchIdx >= 0 ? 1.45 : 1.15;
          const step = Math.min(distQ, dt * walkSpeed);
          sk.pos.x += (dxQ / distQ) * step;
          sk.pos.z += (dzQ / distQ) * step;
          pushOutOfHuts(sk.pos);
          sk.yaw = lerpAngle(sk.yaw, targetYaw, Math.min(1, dt * 7.5));
        }
        sk.bodyYaw = sk.yaw;
        sk.roll = 0;
        sk.hasLastTrail = false;
        inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.2);
        if (inVisual) {
          sampleSkiSurface(sk.pos.x, sk.pos.z, sk.yaw);
          sk.pos.y = sSkiSurf.y;
          sk.skiPitch = sSkiSurf.pitch;
          sk.terrainRoll = sSkiSurf.terrainRoll;
          const ms = ls.midStation;
          if (ms?.platform_pos) {
            const [px, , pz] = ms.platform_pos;
            const platW = ms.platform_width_u || 1.00;
            const platD = ms.platform_depth_u || 0.72;
            const pYaw = ms.platform_yaw ?? 0.29;
            const dxP = sk.pos.x - px;
            const dzP = sk.pos.z - pz;
            const cY = Math.cos(pYaw);
            const sY = Math.sin(pYaw);
            const lx = dxP * cY - dzP * sY;
            const lz = dxP * sY + dzP * cY;
            if (Math.abs(lx) <= platW * 0.5 + 0.04 && Math.abs(lz) <= platD * 0.5 + 0.04) {
              const platTopY = sampleTerrainY(px, pz) + 0.14;
              if (platTopY + 0.012 > sk.pos.y) {
                sk.pos.y = platTopY + 0.012;
                sk.skiPitch = 0;
                sk.terrainRoll = 0;
              }
            }
          }
        }
      } else if (sk.state === 'QUEUE_MID') {
        const ls = liftSimData[sk.liftId];
        const mqIdx = Math.max(0, midQueues[sk.liftId].indexOf(sk));
        const targetYaw = getMidQueueSlotInto(ls, mqIdx, sWaitPos);
        if (sk.queueSnap || sk.pos.distanceToSquared(sWaitPos) < 1e-4) {
          sk.pos.copy(sWaitPos);
          sk.yaw = targetYaw;
          sk.queueSnap = false;
        } else {
          const stepAlpha = Math.min(1, dt * 4.5);
          sk.pos.lerp(sWaitPos, stepAlpha);
          sk.yaw = lerpAngle(sk.yaw, targetYaw, stepAlpha);
        }
        sk.bodyYaw = sk.yaw;
        sk.roll = 0;
        sk.hasLastTrail = false;
        inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.2);
        if (inVisual) {
          sampleSkiSurface(sk.pos.x, sk.pos.z, sk.yaw);
          sk.pos.y = sSkiSurf.y;
          sk.skiPitch = sSkiSurf.pitch;
          sk.terrainRoll = sSkiSurf.terrainRoll;
          const ms = ls.midStation;
          if (ms?.platform_pos) {
            const [px, , pz] = ms.platform_pos;
            const platW = ms.platform_width_u || 1.00;
            const platD = ms.platform_depth_u || 0.72;
            const pYaw = ms.platform_yaw ?? 0.29;
            const dxP = sk.pos.x - px;
            const dzP = sk.pos.z - pz;
            const cY = Math.cos(pYaw);
            const sY = Math.sin(pYaw);
            const lx = dxP * cY - dzP * sY;
            const lz = dxP * sY + dzP * cY;
            if (Math.abs(lx) <= platW * 0.5 + 0.04 && Math.abs(lz) <= platD * 0.5 + 0.04) {
              const platTopY = sampleTerrainY(px, pz) + 0.14;
              if (platTopY + 0.012 > sk.pos.y) {
                sk.pos.y = platTopY + 0.012;
                sk.skiPitch = 0;
                sk.terrainRoll = 0;
              }
            }
          }
        }
      } else if (sk.state === 'RIDING') {
        const ls = liftSimData[sk.liftId];
        const car = sk.carrier;
        const uCable = getCarrierPoseInto(ls, car, sCarPos, sCarDir);

        if (uCable > ls.disembarkU) {
          car.riders = car.riders.filter((r) => r !== sk);
          sk.carrier = null;
          sk.state = 'SKIING';
          sk.route = pickRoute(sk.isGhost ? 4 : ls.id, sk.isSnowboarder, sk.isGhost);
          sk.centerDecided = false;
          sk.dist = 0;
          sk.segIdx = 0;
          sk.slalomPhase = Math.random() * Math.PI * 2;
          sk.carvePhase = Math.random() * Math.PI * 2;
          sk.carveEffort = 0;
          sk.curSpeed = ls.isChair ? sk.desiredSpeed * 0.25 : sk.desiredSpeed * 0.55;
          sk.pauseCooldown = 10 + Math.random() * 20;
          sk.hasLastTrail = false;
          sk.hasLastGrade = false;
          randomizeRunLine(sk);
          if (!ls.isChair) {
            // Keep exact world disembark position and steer smoothly onto the slope
            sk.moveYaw = sk.yaw;
            sk.posInitialized = true;
            sk.accelStart = 0.45;
            sk.accelDuration = 1.4;
            sk.accelTimer = 1.0;
            sk.resumeBlend = 0.9;
          } else {
            sk.pos.set(sCarPos.x, sampleTerrainY(sCarPos.x, sCarPos.z), sCarPos.z);
            sk.moveYaw = Math.atan2(sCarDir.x, sCarDir.z);
            sk.yaw = sk.moveYaw;
            sk.bodyYaw = sk.moveYaw;
            sk.posInitialized = true;
            sk.accelStart = 0.25;
            sk.accelDuration = 1.8;
            sk.accelTimer = 1.8;
            sk.resumeBlend = 0.85;
          }
          inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.2);
        } else {
          inVisual =
            forceVis ||
            !culler ||
            (ls.isChair ? culler.isInForestView(sCarPos, 2.5) : culler.isInVisualView(sCarPos, 1.8));
          if (!inVisual) {
            sk.pos.copy(sCarPos);
            sk.hasLastTrail = false;
          } else if (ls.isChair) {
            isSitting = 1;
            const chairYaw = Math.atan2(sCarDir.x, sCarDir.z);
            const dirHx = Math.sin(chairYaw);
            const dirHz = Math.cos(chairYaw);
            sk.yaw = chairYaw;
            sk.bodyYaw = chairYaw;
            // Both boots strapped in: board sits nearly perpendicular (~85 deg) under dangling boots
            gearYaw = sk.isSnowboarder ? chairYaw + Math.PI * 0.47 : chairYaw;
            sk.skiPitch = sk.isSnowboarder ? 0.05 : 0.18; // Relaxed downward dangle from bent knees
            sk.terrainRoll = sk.isSnowboarder ? 0.22 : 0;
            sk.roll = 0;
            // Dangling skis/snowboard at boots below chair seat front edge
            sk.pos.set(sCarPos.x + dirHx * 0.072, sCarPos.y - 0.635, sCarPos.z + dirHz * 0.072);
            sChairBodyPos.set(sCarPos.x, sCarPos.y - 0.688, sCarPos.z);
            sk.hasLastTrail = false;
          } else {
            const lagFrac =
              smoothstep(ls.boardU, ls.boardU + 0.035, uCable) *
              (1.0 - smoothstep(ls.disembarkU - 0.015, ls.disembarkU, uCable));
            const uLag = (TBAR_UNROLL_LAG_U * lagFrac) / ls.upCable.totalLen;
            const uRider = Math.max(0.0, uCable - uLag);
            sampleCableInto(ls.upCable, uRider, sRiderPos, sRiderDir);

            const hLen = Math.hypot(sRiderDir.x, sRiderDir.z) || 1.0;
            const dirHx = sRiderDir.x / hLen;
            const dirHz = sRiderDir.z / hLen;
            const rx = -dirHz;
            const rz = dirHx;

            const px = sRiderPos.x + rx * sk.slotOffset;
            const pz = sRiderPos.z + rz * sk.slotOffset;
            sk.yaw = Math.atan2(dirHx, dirHz);
            sk.bodyYaw = sk.yaw;
            sampleSkiSurface(px, pz, sk.yaw);
            sk.pos.set(px, sSkiSurf.y, pz);
            sk.skiPitch = sSkiSurf.pitch;
            sk.terrainRoll = sSkiSurf.terrainRoll;
            sk.roll = 0;

            if (!car.isOccupied) {
              const barX = sRiderPos.x - dirHx * 0.055;
              const barZ = sRiderPos.z - dirHz * 0.055;
              const barGroundY = sampleTerrainY(barX, barZ);
              car.barPos.set(barX, barGroundY + 0.19, barZ);
              car.barYaw = sk.yaw;
              car.isOccupied = true;
            }
          }
        }
      } else if (sk.state === 'BRAKING') {
        const rt = sk.route;
        const duration = 0.7;
        sk.stateTimer -= dt;
        const t = Math.max(0, Math.min(1, 1 - sk.stateTimer / duration));
        const ease = smoothstep(0, 1, t);

        const brakeSpd = Math.max(0.55, sk.curSpeed) * 0.48 * (1 - ease);
        sk.pos.x += Math.sin(sk.moveYaw) * brakeSpd * dt;
        sk.pos.z += Math.cos(sk.moveYaw) * brakeSpd * dt;
        projectOntoRouteInto(rt, sk.pos.x, sk.pos.z, sk.segIdx, sProj);
        sk.segIdx = sProj.segIdx;
        sk.dist = Math.min(rt.totalLen - 0.5, Math.max(sk.dist, sProj.dist));
        const px = sk.pos.x;
        const pz = sk.pos.z;
        inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.2);
        const inTrail = inVisual || !culler || culler.isInTrailView(sk.pos, 1.5);

        if (inVisual || inTrail) {
          sk.yaw = lerpAngle(sk.brakeStartYaw, sk.brakeTargetYaw, ease);
          sk.bodyYaw = sk.yaw;
          const turnSign = Math.sign(wrapAngle(sk.brakeTargetYaw - sk.brakeStartYaw)) || 1;
          sk.roll = -turnSign * 0.34 * Math.sin(t * Math.PI);
          if (inVisual) {
            sampleSkiSurface(px, pz, sk.yaw);
            sk.pos.y = sSkiSurf.y;
            sk.skiPitch = sSkiSurf.pitch;
            sk.terrainRoll = sSkiSurf.terrainRoll;
            emitTrailIfMoved(sk, sk.isSnowboarder ? 0.18 : 0.14, 0.78, elapsedSec, sk.moveYaw);
            sampleTerrainNormal(px, pz, sNormal);
            const slopeMagB = Math.hypot(sNormal.x, sNormal.z);
            let brakeCross = 0.85;
            if (slopeMagB > 0.04) {
              const fx = sNormal.x / slopeMagB;
              const fz = sNormal.z / slopeMagB;
              brakeCross = Math.abs(Math.sin(sk.yaw) * fz - Math.cos(sk.yaw) * fx);
            }
            emitSnowSpray(sk, dt, elapsedSec, camPos, Math.max(0.55, sk.curSpeed) * Math.max(0.25, 1.0 - ease), brakeCross, 0.55);
          } else {
            sk.pos.y = sampleTerrainY(px, pz) + 0.016;
            emitTrailIfMoved(sk, sk.isSnowboarder ? 0.18 : 0.14, 0.78, elapsedSec, sk.moveYaw);
            if (culler) culler.stats.skiersTrailOnly++;
          }
        } else {
          sk.hasLastTrail = false;
        }

        if (sk.stateTimer <= 0) {
          sk.state = 'RESTING';
          sk.stateTimer = 3.0 + Math.random() * 2.5;
          sk.yaw = sk.brakeTargetYaw;
          sk.bodyYaw = sk.yaw;
          sk.roll = 0;
        }
      } else if (sk.state === 'RESTING') {
        sk.stateTimer -= dt;
        inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.2);
        if (inVisual) {
          sampleSkiSurface(sk.pos.x, sk.pos.z, sk.yaw);
          sk.pos.y = sSkiSurf.y;
          sk.skiPitch = sSkiSurf.pitch;
          sk.terrainRoll = sSkiSurf.terrainRoll;
          sk.roll = 0;
          sk.bodyYaw = sk.yaw + Math.sin(elapsedSec * 1.15 + sk.slalomPhase) * 0.18;
          if (sk.isSnowboarder) bodyYOff = -0.045; // snowboarders rest low on snow edge
        }

        if (sk.stateTimer <= 0) {
          sk.state = 'SKIING';
          sk.posInitialized = true;
          sk.moveYaw = sk.preBrakeMoveYaw;
          sk.resumeBlend = 0.9;
          sk.accelStart = 0.12;
          sk.accelDuration = 2.6;
          sk.accelTimer = 2.6;
          sk.pauseCooldown = 28 + Math.random() * 26;
          sk.hasLastTrail = false;
          sk.hasLastGrade = false;
          sk.curSpeed = sk.desiredSpeed * 0.22;
          sk.carveEffort = 0;
        }
      } else {
        // SKIING / SNOWBOARDING via desired-speed slope-carving physics along corridor graph
        if (
          center1Enabled &&
          center2Enabled &&
          sk.route?.isCenterBound &&
          !sk.centerDecided &&
          sk.dist >= sk.route.centerDecisionDist
        ) {
          sk.centerDecided = true;
          const q1 = liftQueues[1].length;
          const q2 = liftQueues[8].length;
          const chosen =
            q2 < q1
              ? sk.route.centerRoute2
              : q1 < q2
              ? sk.route.centerRoute1
              : Math.random() < 0.5
              ? sk.route.centerRoute1
              : sk.route.centerRoute2;
          if (chosen && chosen !== sk.route) {
            sk.route = chosen;
          }
        }
        const rt = sk.route;
        if (!sk.posInitialized) {
          const initHalfW = sampleRouteInto(rt, sk.dist, sCurPos, sCurDir, sCurWidths, sCurRight);
          const initLat = computeCorridorLatInto(sk, rt, sk.dist, initHalfW, sCurWidths, sLatInfo).lat;
          sk.curLat = initLat;
          sk.pos.set(sCurPos.x + sCurRight.x * initLat, sCurPos.y, sCurPos.z + sCurRight.z * initLat);
          sk.moveYaw = Math.atan2(sCurDir.x, sCurDir.z);
          sk.yaw = sk.moveYaw;
          sk.bodyYaw = sk.moveYaw;
          sk.segIdx = sCurWidths.segIdx;
          sk.curSpeed = sk.desiredSpeed * 0.85;
          sk.carveEffort = 0;
          sk.hasLastGrade = false;
          sk.posInitialized = true;
        }

        const maxSegCur = rt.pts.length - 2;
        while (sk.segIdx < maxSegCur && sk.dist >= rt.cumLens[sk.segIdx + 1]) sk.segIdx++;
        const kCur = Math.max(0, Math.min(maxSegCur, sk.segIdx));
        const segLenCur = Math.max(rt.cumLens[kCur + 1] - rt.cumLens[kCur], 1e-5);
        const alphaCur = Math.max(0, Math.min(1, (sk.dist - rt.cumLens[kCur]) / segLenCur));
        const curLeftW = rt.leftWidths[kCur] + (rt.leftWidths[kCur + 1] - rt.leftWidths[kCur]) * alphaCur;
        const curRightW = rt.rightWidths[kCur] + (rt.rightWidths[kCur + 1] - rt.rightWidths[kCur]) * alphaCur;
        const curHalfW = 0.5 * (curLeftW + curRightW);
        const curPosX = rt.pts[kCur].x + (rt.pts[kCur + 1].x - rt.pts[kCur].x) * alphaCur;
        const curPosY = rt.pts[kCur].y + (rt.pts[kCur + 1].y - rt.pts[kCur].y) * alphaCur;
        const curPosZ = rt.pts[kCur].z + (rt.pts[kCur + 1].z - rt.pts[kCur].z) * alphaCur;
        const curRx = rt.rightX[kCur] + (rt.rightX[kCur + 1] - rt.rightX[kCur]) * alphaCur;
        const curRz = rt.rightZ[kCur] + (rt.rightZ[kCur + 1] - rt.rightZ[kCur]) * alphaCur;
        const curLatErr = (sk.pos.x - curPosX) * curRx + (sk.pos.z - curPosZ) * curRz;

        const startFade = Math.min(1.0, sk.dist / 3.2);
        const endCarveFade = Math.min(1.0, (rt.totalLen - sk.dist) / 5.5);
        const roomScale = smoothstep(0.26, 0.72, curHalfW) * startFade * endCarveFade;

        const lookAhead =
          curHalfW < 0.28 || rt.totalLen - sk.dist < 4.5
            ? 0.85
            : Math.min(3.1, 1.45 + curHalfW * 0.38 + sk.turnHold * 0.18);
        const dLook = Math.min(rt.totalLen, sk.dist + lookAhead);
        const lookHalfW = sampleRouteInto(rt, dLook, sLookPos, sLookDir, sWidths, sLookRight, sk.segIdx);
        const safeLeftW = Math.min(curLeftW, sWidths.leftW);
        const safeRightW = Math.min(curRightW, sWidths.rightW);
        const latInfo = computeCorridorLatInto(sk, rt, dLook, lookHalfW, sWidths, sLatInfo);
        let latTarget = latInfo.lat;
        if (sk.avoidLiftTrack && dLook > 2.8 && rt.totalLen - dLook > 2.8 && curHalfW > 0.35) {
          latTarget = discourageTbarCorridor(
            sLookPos.x,
            sLookPos.z,
            sLookRight.x,
            sLookRight.z,
            latTarget,
            latInfo.maxLeft,
            latInfo.maxRight
          );
        }
        sk.curLat = latTarget;

        const targetX = sLookPos.x + sLookRight.x * latTarget;
        const targetZ = sLookPos.z + sLookRight.z * latTarget;
        const corridorYaw = Math.atan2(targetX - sk.pos.x, targetZ - sk.pos.z);

        // Velocity-regulated slope carving: feed-forward mountain grade + speed feedback vs constant desiredSpeed
        const routeDownSlope = Math.max(0, -sLookDir.y);
        const vNatural = 0.45 + routeDownSlope * 4.8;
        const slopeExcess = Math.max(0, (vNatural - sk.desiredSpeed) / Math.max(0.45, sk.desiredSpeed));
        const speedExcess = Math.max(0, (sk.curSpeed - sk.desiredSpeed * 0.88) / Math.max(0.40, sk.desiredSpeed));
        const aeroCap = sk.isAero ? 0.55 : 1.0;
        const targetCarve =
          THREE.MathUtils.clamp((0.12 * sk.swivelTrait + slopeExcess * 0.78 + speedExcess * 1.15) * aeroCap, 0, 1.0) *
          roomScale;
        sk.carveEffort += (targetCarve - sk.carveEffort) * Math.min(1, dt * 3.2);

        const widthFreqBoost = curHalfW < 0.80 ? 1.35 : 1.0;
        const lowSpdTurnBoost = sk.turnHold > 1.5 && sk.curSpeed < sk.desiredSpeed * 0.56 ? 1.65 : 1.0;
        const carveFreq =
          (0.70 + sk.traverseFreq * 1.15) * (0.72 + 0.55 * sk.carveEffort) * widthFreqBoost * lowSpdTurnBoost;
        sk.carvePhase += dt * carveFreq;
        let sinP = Math.sin(sk.carvePhase);
        const edgeLeft = -Math.max(0, safeLeftW - 0.24);
        const edgeRight = Math.max(0, safeRightW - 0.24);
        const roomBuf = 0.58 + Math.max(0, 1.2 - sk.turnAgility) * 0.45;
        const roomRight = THREE.MathUtils.clamp((edgeRight - curLatErr) / roomBuf, 0, 1);
        const roomLeft = THREE.MathUtils.clamp((curLatErr - edgeLeft) / roomBuf, 0, 1);
        if (sinP > 0.08 && roomRight < 0.35) {
          sk.carvePhase += dt * (4.6 + 3.2 * (1 - roomRight));
          sinP = Math.sin(sk.carvePhase);
        } else if (sinP < -0.08 && roomLeft < 0.35) {
          sk.carvePhase += dt * (4.6 + 3.2 * (1 - roomLeft));
          sinP = Math.sin(sk.carvePhase);
        }
        const shaped = (sinP * (1 + sk.turnHold)) / (1 + sk.turnHold * Math.abs(sinP));
        const roomFactor = shaped >= 0 ? roomRight : roomLeft;
        const carveAngle = -shaped * (sk.maxTraverseRad * sk.carveEffort) * roomFactor;

        const routeYaw = Math.atan2(sLookDir.x, sLookDir.z);
        const corridorOff = wrapAngle(corridorYaw - routeYaw);
        const maxOff = Math.min(1.36, sk.maxTraverseRad + 0.04);
        const clampedOff = THREE.MathUtils.clamp(
          corridorOff + carveAngle,
          Math.min(-maxOff, corridorOff),
          Math.max(maxOff, corridorOff)
        );
        const desiredYaw = wrapAngle(routeYaw + clampedOff);

        const yawErr = wrapAngle(desiredYaw - sk.moveYaw);
        const absYawErr = Math.abs(yawErr);
        const inEmergency =
          curHalfW < 0.30 || sk.dist < 2.2 || rt.totalLen - sk.dist < 4.5 || roomRight < 0.15 || roomLeft < 0.15;
        const normalTurnRate = 2.9 * sk.turnAgility;
        const baseTurnRate = inEmergency ? Math.max(normalTurnRate, 4.2) : normalTurnRate;
        const maxTurnRate = absYawErr > 0.80 ? Math.max(baseTurnRate, 5.6) : baseTurnRate;
        const followGain = inEmergency ? 7.5 : 2.2 + 4.8 * sk.turnAgility;
        const stepYaw = THREE.MathUtils.clamp(yawErr * Math.min(1, dt * followGain), -maxTurnRate * dt, maxTurnRate * dt);
        sk.moveYaw = wrapAngle(sk.moveYaw + stepYaw);
        const turnRateAbs = Math.abs(stepYaw) / Math.max(dt, 1e-4);

        const fwdX = Math.sin(sk.moveYaw);
        const fwdZ = Math.cos(sk.moveYaw);

        sk.pos.y = curPosY;
        inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.2);
        const inTrail = inVisual || !culler || culler.isInTrailView(sk.pos, 1.5);

        const d2h = Math.hypot(sLookDir.x, sLookDir.z) || 1;
        const horizAlign = THREE.MathUtils.clamp((fwdX * sLookDir.x + fwdZ * sLookDir.z) / d2h, -1, 1);
        const grade = sk.hasLastGrade ? sk.lastGrade : sLookDir.y;
        const effDownSlope = sk.hasLastGrade
          ? grade < 0
            ? -grade
            : 0
          : sLookDir.y < 0
          ? -sLookDir.y * Math.max(0, horizAlign)
          : 0;
        const effUpSlope = grade > 0 ? grade : 0;

        const gAccel = 4.4 * effDownSlope;
        const upBrake = 6.5 * effUpSlope;
        const crossFactor = 1.0 - Math.max(0, horizAlign);
        const edgeDrag =
          ((0.72 + sk.skidFactor * 1.05) * crossFactor + (0.14 + sk.skidFactor * 0.95) * Math.min(2.6, turnRateAbs)) *
          sk.curSpeed;
        const glideDrag = (0.34 + 0.17 * sk.curSpeed) * sk.curSpeed;
        const flatTarget =
          effUpSlope > 0.01
            ? sk.desiredSpeed * Math.max(0.24, 1.0 - smoothstep(0.01, 0.20, effUpSlope) * 0.76)
            : sk.desiredSpeed * 0.62 * (1.0 - crossFactor * 0.45);
        const polePush = sk.curSpeed < flatTarget ? (flatTarget - sk.curSpeed) * 1.4 : 0;

        sk.curSpeed = THREE.MathUtils.clamp(sk.curSpeed + (gAccel + polePush - upBrake - glideDrag - edgeDrag) * dt, 0.20, 2.40);

        const yawSlow = Math.max(0.25, 1.0 - smoothstep(0.58, 1.48, absYawErr) * 0.75);
        const l3WaitRows = rt.to_lift === 3 ? Math.floor(Math.max(0, liftQueues[3].length - 2) / 2) : 0;
        const stopDist = rt.to_mid_station
          ? Math.max(
              rt.totalLen - 4.2,
              rt.totalLen - (midQueues[rt.to_lift].length > 0 ? 0.35 + (midQueues[rt.to_lift].length - 1) * 0.32 : 0.0)
            )
          : rt.to_lift === 3
          ? Math.max(rt.totalLen - 4.0, rt.totalLen - l3WaitRows * 0.30)
          : rt.totalLen;
        const endSlow = 0.5 + 0.5 * smoothstep(0.0, 2.4, stopDist - sk.dist);

        let accelFactor = 1.0;
        if (sk.accelTimer > 0) {
          sk.accelTimer = Math.max(0, sk.accelTimer - dt);
          const accelT = 1.0 - sk.accelTimer / Math.max(0.01, sk.accelDuration);
          accelFactor = sk.accelStart + (1.0 - sk.accelStart) * smoothstep(0, 1, accelT);
        }
        const curSpd = sk.curSpeed * yawSlow * endSlow * accelFactor;

        sk.pos.x += fwdX * curSpd * dt;
        sk.pos.z += fwdZ * curSpd * dt;
        projectOntoRouteInto(rt, sk.pos.x, sk.pos.z, sk.segIdx, sProj);
        sk.segIdx = sProj.segIdx;
        sk.dist = Math.max(sk.dist + curSpd * dt * 0.10, Math.min(rt.totalLen, sProj.dist));

        if (curHalfW < 0.28 || curLatErr < -curLeftW || curLatErr > curRightW) {
          const gk = sk.segIdx;
          const gt = sProj.t;
          const gpx = rt.pts[gk].x + (rt.pts[gk + 1].x - rt.pts[gk].x) * gt;
          const gpz = rt.pts[gk].z + (rt.pts[gk + 1].z - rt.pts[gk].z) * gt;
          const grx = rt.rightX[gk] + (rt.rightX[gk + 1] - rt.rightX[gk]) * gt;
          const grz = rt.rightZ[gk] + (rt.rightZ[gk + 1] - rt.rightZ[gk]) * gt;
          const gLW = rt.leftWidths[gk] + (rt.leftWidths[gk + 1] - rt.leftWidths[gk]) * gt;
          const gRW = rt.rightWidths[gk] + (rt.rightWidths[gk + 1] - rt.rightWidths[gk]) * gt;
          const dxE = sk.pos.x - gpx;
          const dzE = sk.pos.z - gpz;
          const latErr = dxE * grx + dzE * grz;
          const minLat = -(gLW + 0.02);
          const maxLat = gRW + 0.02;
          if (latErr < minLat || latErr > maxLat) {
            const clampedLat = THREE.MathUtils.clamp(latErr, minLat, maxLat);
            const corr = (clampedLat - latErr) * Math.min(1, dt * 10.0);
            sk.pos.x += grx * corr;
            sk.pos.z += grz * corr;
          }
        }
        pushOutOfHuts(sk.pos);

        const lastIdx = rt.pts.length - 1;
        const lastPt = rt.pts[lastIdx];
        const prevEndPt = rt.pts[lastIdx - 1];
        const endDx = lastPt.x - prevEndPt.x;
        const endDz = lastPt.z - prevEndPt.z;
        const endLen = Math.hypot(endDx, endDz) || 1;
        const dxLast = sk.pos.x - lastPt.x;
        const dzLast = sk.pos.z - lastPt.z;
        const distToLast = Math.hypot(dxLast, dzLast);
        const pastEndPlane = (dxLast * endDx + dzLast * endDz) / endLen > -0.15;
        const nearRouteEnd =
          !rt.to_mid_station &&
          rt.to_lift !== 3 &&
          sk.dist > stopDist - 1.6 &&
          (distToLast < 0.95 || (distToLast < 1.8 && pastEndPlane));

        if (sk.dist >= stopDist || nearRouteEnd) {
          sk.hasLastTrail = false;
          sk.hasLastGrade = false;
          sk.posInitialized = false;
          if (sk.isGhost) {
            sk.state = 'QUEUE';
            sk.liftId = 4;
            sk.queueSnap = false;
            liftQueues[4].push(sk);
            syncTbarBatch(liftSimData[4], liftQueues[4]);
            continue;
          }
          if (!sk.isSnowboarder && rt.to_mid_station && liftSimData[rt.to_lift]?.midStation) {
            sk.state = 'QUEUE_MID';
            sk.liftId = rt.to_lift;
            sk.queueSnap = false;
            midQueues[rt.to_lift].push(sk);
            continue;
          }
          let nextLift = rt.to_lift;
          if (nextLift === 4) {
            nextLift = activeTbarIds[i % activeTbarIds.length];
          } else if (sk.isSnowboarder && nextLift === 7) {
            nextLift = snbFallbackIds[i % snbFallbackIds.length];
          } else if (sk.id < nL0Seed && !sk.isSnowboarder) {
            const l0 = liftSimData[0];
            const emptyUp = l0.carriers.find((c) => c.side === 'up' && c.riders.length === 0);
            if (emptyUp) {
              sk.state = 'RIDING';
              sk.liftId = 0;
              sk.carrier = emptyUp;
              sk.slotOffset = 0;
              emptyUp.riders.push(sk);
              continue;
            }
          }
          sk.state = 'QUEUE';
          sk.liftId = nextLift;
          sk.queueSnap = false;
          liftQueues[nextLift].push(sk);
          syncTbarBatch(liftSimData[nextLift], liftQueues[nextLift]);
          continue;
        }

        const px = sk.pos.x;
        const pz = sk.pos.z;
        if (sk.resumeBlend > 0) sk.resumeBlend = Math.max(0, sk.resumeBlend - dt);

        if (inVisual || inTrail) {
          // Biomechanical yaw lead + carve edge check: ski/board rotation precedes actual travel heading
          const leadGain = sk.isAero ? 0.22 : sk.isSnowboarder ? 0.62 : 0.42 + sk.swivelTrait * 0.32;
          const carveEdgeYaw = carveAngle * (0.04 + sk.skidFactor * 0.85);
          const leadYaw = THREE.MathUtils.clamp(yawErr * leadGain + carveEdgeYaw, -0.65, 0.65);
          const targetSkiYaw = wrapAngle(sk.moveYaw + leadYaw);
          sk.yaw = lerpAngle(sk.yaw, targetSkiYaw, Math.min(1, dt * 10.0));
          sk.bodyYaw = sk.isSnowboarder ? sk.yaw : lerpAngle(sk.moveYaw, sk.yaw, 0.58);

          const signedTurnRate = stepYaw / Math.max(dt, 1e-4);
          const targetRoll = THREE.MathUtils.clamp((-signedTurnRate * 0.55 - carveAngle * 0.65) * sk.rollGain, -0.50, 0.50);
          sk.roll += (targetRoll - sk.roll) * Math.min(1, dt * 9.0);

          const slipAngle = Math.abs(wrapAngle(sk.yaw - sk.moveYaw));
          const carveIntensity = Math.min(1.0, Math.sin(Math.min(slipAngle, Math.PI * 0.5)) * 1.4 + Math.abs(sk.roll) * 1.6);

          if (inVisual) {
            if (curHalfW < 0.10) {
              const groundY = sampleTerrainY(px, pz);
              sk.pos.y = Math.max(groundY + 0.014, curPosY);
              const curDirY = (rt.pts[kCur + 1].y - rt.pts[kCur].y) / segLenCur;
              sk.skiPitch = -Math.asin(THREE.MathUtils.clamp(curDirY, -0.5, 0.5));
              sk.terrainRoll = 0;
            } else {
              sampleSkiSurface(px, pz, sk.yaw);
              sk.pos.y = sSkiSurf.y;
              sk.skiPitch = sSkiSurf.pitch;
              sk.terrainRoll = sSkiSurf.terrainRoll;
            }
            emitTrailIfMoved(sk, sk.isSnowboarder ? 0.15 : 0.11, 0.34 + carveIntensity * 0.35, elapsedSec, sk.moveYaw);

            sampleTerrainNormal(px, pz, sNormal);
            sk.lastGrade = -(sNormal.x * fwdX + sNormal.z * fwdZ) / Math.max(0.2, sNormal.y);
            sk.hasLastGrade = true;
            const slopeMagS = Math.hypot(sNormal.x, sNormal.z);
            let crossSlope = Math.min(0.65, turnRateAbs * 0.25);
            if (slopeMagS > 0.04) {
              const fx = sNormal.x / slopeMagS;
              const fz = sNormal.z / slopeMagS;
              crossSlope = Math.abs(Math.sin(sk.yaw) * fz - Math.cos(sk.yaw) * fx);
            }
            emitSnowSpray(sk, dt, elapsedSec, camPos, curSpd, crossSlope, 0.0, routeDownSlope);
          } else {
            sk.hasLastGrade = false;
            sk.pos.y = curHalfW < 0.10 ? Math.max(sampleTerrainY(px, pz) + 0.014, curPosY) : sampleTerrainY(px, pz) + 0.016;
            emitTrailIfMoved(sk, sk.isSnowboarder ? 0.15 : 0.11, 0.34 + carveIntensity * 0.35, elapsedSec, sk.moveYaw);
            if (culler) culler.stats.skiersTrailOnly++;
          }
        } else {
          sk.hasLastGrade = false;
          sk.hasLastTrail = false;
        }

        sk.pauseCooldown -= dt;
        if (
          sk.pauseCooldown <= 0 &&
          sk.resumeBlend <= 0 &&
          curHalfW > 0.35 &&
          sk.dist > 5.0 &&
          sk.dist < rt.totalLen - 16.0
        ) {
          const brakeProb = sk.isAero ? 0.012 : 0.032;
          if (Math.random() < brakeProb * dt) {
            sampleTerrainNormal(px, pz, sNormal);
            const slopeMag = Math.hypot(sNormal.x, sNormal.z);
            if (slopeMag > 0.08) {
              const fallYaw = Math.atan2(sNormal.x, sNormal.z);
              const perpA = fallYaw + Math.PI * 0.5;
              const perpB = fallYaw - Math.PI * 0.5;
              const useA = Math.abs(wrapAngle(perpA - sk.yaw)) <= Math.abs(wrapAngle(perpB - sk.yaw));
              sk.preBrakeMoveYaw = sk.moveYaw;
              sk.brakeStartYaw = sk.yaw;
              sk.brakeTargetYaw = useA ? perpA : perpB;
              sk.state = 'BRAKING';
              sk.stateTimer = 0.7;
            }
          }
        }
      }

      if (!inVisual) {
        if (sk.wasVisible) {
          hideSkierVisuals(sk);
          sk.wasVisible = false;
        }
        if (culler) culler.stats.skiersCulled++;
        continue;
      }

      sk.wasVisible = true;
      if (culler) culler.stats.skiersVisible++;

      // 1) Skis or Snowboard matrix: rotated by skiPitch + terrainRoll so both tips and edges stay above snow
      euler.set(sk.skiPitch, isSitting ? gearYaw : sk.yaw, sk.terrainRoll + sk.roll * 0.25, 'YXZ');
      dummyQuat.setFromEuler(euler);
      dummyMat.compose(sk.pos, dummyQuat, dummyScale);
      writeGearMatrix(sk, dummyMat);

      // 2) Body matrix: kept upright (pitch = 0), morphing to seated pose when on chairlift
      euler.set(0, sk.bodyYaw, sk.roll * 0.65, 'YXZ');
      dummyQuat.setFromEuler(euler);
      if (isSitting) {
        dummyMat.compose(sChairBodyPos, dummyQuat, dummyScale);
      } else {
        sWaitPos.set(sk.pos.x, sk.pos.y + bodyYOff, sk.pos.z);
        dummyMat.compose(sWaitPos, dummyQuat, dummyScale);
      }
      writeBodyMatrix(sk, dummyMat, isSitting);
    }

    if (skisDirty) skisInst.instanceMatrix.needsUpdate = true;
    if (boardsDirty) boardInst.instanceMatrix.needsUpdate = true;
    if (stdDirty) {
      stdBodyInst.instanceMatrix.needsUpdate = true;
      stdSitAttr.needsUpdate = true;
    }
    if (aeroDirty) {
      aeroBodyInst.instanceMatrix.needsUpdate = true;
      aeroSitAttr.needsUpdate = true;
    }
    if (snbDirty) {
      snbBodyInst.instanceMatrix.needsUpdate = true;
      snbSitAttr.needsUpdate = true;
    }
    if (ghostSkisDirty) ghostSkisInst.instanceMatrix.needsUpdate = true;
    if (ghostBoardsDirty) ghostBoardInst.instanceMatrix.needsUpdate = true;
    if (ghostStdDirty) ghostStdBodyInst.instanceMatrix.needsUpdate = true;
    if (ghostAeroDirty) ghostAeroBodyInst.instanceMatrix.needsUpdate = true;
    if (ghostSnbDirty) ghostSnbBodyInst.instanceMatrix.needsUpdate = true;
  }

  const worldBounds = new THREE.Sphere(new THREE.Vector3(0, 35, 0), 320);
  for (const inst of [
    skisInst,
    boardInst,
    stdBodyInst,
    aeroBodyInst,
    snbBodyInst,
    ghostSkisInst,
    ghostBoardInst,
    ghostStdBodyInst,
    ghostAeroBodyInst,
    ghostSnbBodyInst,
    summerBodyInst,
  ]) {
    inst.boundingSphere = worldBounds;
  }

  const pickableMeshes = [
    stdBodyInst,
    aeroBodyInst,
    snbBodyInst,
    skisInst,
    boardInst,
    ghostStdBodyInst,
    ghostAeroBodyInst,
    ghostSnbBodyInst,
    ghostSkisInst,
    ghostBoardInst,
    summerBodyInst,
  ];

  function resolveSkierId(mesh, instanceId) {
    if (instanceId == null || instanceId < 0) return -1;
    if (mesh === summerBodyInst) return currentSeason === 'summer' && instanceId < summerRiders.length ? instanceId : -1;
    if (currentSeason === 'summer') return -1;
    if (mesh === stdBodyInst) return bodySlotToId.std[instanceId] ?? -1;
    if (mesh === aeroBodyInst) return bodySlotToId.aero[instanceId] ?? -1;
    if (mesh === snbBodyInst) return bodySlotToId.snb[instanceId] ?? -1;
    if (mesh === skisInst) return skiSlotToId[instanceId] ?? -1;
    if (mesh === boardInst) return boardSlotToId[instanceId] ?? -1;
    if (mesh === ghostStdBodyInst) return ghostBodySlotToId.std[instanceId] ?? -1;
    if (mesh === ghostAeroBodyInst) return ghostBodySlotToId.aero[instanceId] ?? -1;
    if (mesh === ghostSnbBodyInst) return ghostBodySlotToId.snb[instanceId] ?? -1;
    if (mesh === ghostSkisInst) return ghostSkiSlotToId[instanceId] ?? -1;
    if (mesh === ghostBoardInst) return ghostBoardSlotToId[instanceId] ?? -1;
    return -1;
  }

  function getActivePeople() {
    return currentSeason === 'summer' ? summerRiders : skiers;
  }

  function getSkierStatus(skierId) {
    if (currentSeason === 'summer') {
      const r = summerRiders[skierId];
      return r ? `Riding ${liftSimData[0]?.name || 'Lift'}` : '';
    }
    const sk = skiers[skierId];
    if (!sk) return '';
    if (sk.state === 'RIDING') {
      return `Riding ${liftSimData[sk.liftId]?.name || 'Lift'}`;
    }
    if (sk.state === 'QUEUE_MID') {
      return 'Waiting at 12-та станція';
    }
    if (sk.state === 'QUEUE') {
      return `Queuing at ${liftSimData[sk.liftId]?.name || 'Lift'}`;
    }
    if (sk.state === 'BRAKING') {
      return 'Braking';
    }
    if (sk.state === 'RESTING') {
      return 'Resting';
    }
    return sk.isSnowboarder ? 'Snowboarding' : 'Skiing';
  }

  return {
    group,
    updateSkiers,
    skiers,
    summerRiders,
    getActivePeople,
    setSeason,
    pickableMeshes,
    resolveSkierId,
    getSkierStatus,
  };
}
