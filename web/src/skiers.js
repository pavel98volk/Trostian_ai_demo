import * as THREE from 'three';
import { HIDDEN_MATRIX } from './culling.js';
import { createSkierAvoidance } from './skierAvoidance.js';
import { updateSkierPropulsion, decaySkierPropulsion } from './skierPropulsion.js';
import {
  initTbarSwayTraits,
  resetTbarSwayOnBoard,
  updateTbarRiderSway,
  createTbarFallScheduler,
} from './tbarFalls.js';
import {
  buildHutColliders,
  pushOutOfHuts as pushOutOfHutsOBB,
  stepTowardClearOfHuts,
  applyRouteHouseClearance,
} from './routeHouseClearance.js';
import {
  initChairHangFields,
  maybeStartMidStationChairHang,
  startChairFallFromHang,
  createHelpTextManager,
} from './chairFalls.js';

// Feature toggle (#ifdef-style): set to false to completely disable winter pedestrians,
// radio tower climbers, electrocution sparks, and night flashlights.
export const ENABLE_PEDESTRIANS = true;
// Experimental 3rd sleigher near top of Center (easy to toggle/remove later)
export const ENABLE_CENTER_EXPERIMENT_SLEIGHER = true;

function mergeBodyPartsWithSit(parts, sitParts = null, squatParts = null, pedCompact = false, keepUv = false, includeLimb = false) {
  let totalV = 0;
  let totalI = 0;
  for (const p of parts) {
    totalV += p.geo.attributes.position.count;
    totalI += p.geo.index ? p.geo.index.count : p.geo.attributes.position.count;
  }
  const pos = new Float32Array(totalV * 3);
  const norm = new Float32Array(totalV * 3);
  const uvArr = keepUv ? new Float32Array(totalV * 2) : null;
  const sitPos = sitParts ? new Float32Array(totalV * 3) : null;
  const sitNorm = sitParts ? new Float32Array(totalV * 3) : null;
  const squatPos = squatParts ? new Float32Array(totalV * 3) : null;
  const squatNorm = squatParts && !pedCompact ? new Float32Array(totalV * 3) : null;
  const partAttr = pedCompact || includeLimb ? null : new Float32Array(totalV);
  const partLimbAttr = pedCompact || includeLimb ? new Float32Array(totalV * 2) : null;
  const idx = new Uint32Array(totalI);
  let vo = 0;
  let io = 0;
  for (let pi = 0; pi < parts.length; pi++) {
    const p = parts[pi];
    const g = p.geo;
    const vc = g.attributes.position.count;
    pos.set(g.attributes.position.array, vo * 3);
    norm.set(g.attributes.normal.array, vo * 3);
    if (uvArr && g.attributes.uv) {
      uvArr.set(g.attributes.uv.array, vo * 2);
    }
    if (sitParts) {
      const sg = sitParts[pi].geo;
      sitPos.set(sg.attributes.position.array, vo * 3);
      sitNorm.set(sg.attributes.normal.array, vo * 3);
    }
    if (squatParts) {
      const qg = squatParts[pi].geo;
      squatPos.set(qg.attributes.position.array, vo * 3);
      if (squatNorm) squatNorm.set(qg.attributes.normal.array, vo * 3);
    }
    if (partLimbAttr) {
      const lVal = p.limb ?? 0;
      const gPosArr = g.attributes.position.array;
      for (let k = 0; k < vc; k++) {
        let pVal = p.part;
        if (pedCompact && pVal === 2 && gPosArr[k * 3 + 1] > 0.343) pVal = 3;
        partLimbAttr[(vo + k) * 2] = pVal;
        partLimbAttr[(vo + k) * 2 + 1] = lVal;
      }
    } else {
      partAttr.fill(p.part, vo, vo + vc);
    }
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
  if (uvArr) {
    out.setAttribute('uv', new THREE.BufferAttribute(uvArr, 2));
  }
  if (sitPos && sitNorm) {
    out.setAttribute('aSitPos', new THREE.BufferAttribute(sitPos, 3));
    out.setAttribute('aSitNormal', new THREE.BufferAttribute(sitNorm, 3));
  }
  if (squatPos) {
    out.setAttribute('aSquatPos', new THREE.BufferAttribute(squatPos, 3));
    if (squatNorm) out.setAttribute('aSquatNormal', new THREE.BufferAttribute(squatNorm, 3));
  }
  if (partLimbAttr) {
    out.setAttribute('aPartLimb', new THREE.BufferAttribute(partLimbAttr, 2));
  } else {
    out.setAttribute('aPart', new THREE.BufferAttribute(partAttr, 1));
  }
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

function makeSquatPoseParts({ hasPoles, isAero, isSnowboarder }) {
  // Topology matches standing pose 1-to-1 so GPU squat morphing requires 0 extra draw calls
  const sq = [];

  if (isSnowboarder) {
    const torso = makeTrapezoidTorso(0.048, 0.062, 0.155);
    torso.rotateY(1.32);
    torso.rotateZ(0.18);
    torso.translate(0, 0.132, 0);
    sq.push({ geo: torso, part: 1 });

    const armFront = new THREE.BoxGeometry(0.028, 0.135, 0.028);
    armFront.rotateX(-1.28);
    armFront.translate(0.024, 0.155, 0.090);
    sq.push({ geo: armFront, part: 1 });

    const armBack = new THREE.BoxGeometry(0.028, 0.135, 0.028);
    armBack.rotateX(1.28);
    armBack.translate(-0.024, 0.155, -0.090);
    sq.push({ geo: armBack, part: 1 });

    const thighF = new THREE.BoxGeometry(0.038, 0.076, 0.040);
    thighF.rotateX(-0.82);
    thighF.translate(0.006, 0.080, 0.056);
    sq.push({ geo: thighF, part: 0 });

    const thighB = new THREE.BoxGeometry(0.038, 0.076, 0.040);
    thighB.rotateX(0.82);
    thighB.translate(-0.006, 0.080, -0.056);
    sq.push({ geo: thighB, part: 0 });

    const shinF = new THREE.BoxGeometry(0.038, 0.076, 0.040);
    shinF.rotateX(0.35);
    shinF.translate(0.006, 0.040, 0.072);
    sq.push({ geo: shinF, part: 0 });

    const shinB = new THREE.BoxGeometry(0.038, 0.076, 0.040);
    shinB.rotateX(-0.35);
    shinB.translate(-0.006, 0.040, -0.072);
    sq.push({ geo: shinB, part: 0 });

    const head = new THREE.IcosahedronGeometry(0.044, 0);
    head.translate(0.015, 0.228, 0.016);
    sq.push({ geo: head, part: 2 });
    return sq;
  }

  const torso = makeTrapezoidTorso(isAero ? 0.046 : 0.048, isAero ? 0.060 : 0.064, isAero ? 0.15 : 0.16);
  torso.rotateX(0.42);
  torso.translate(0, 0.148, -0.004);
  sq.push({ geo: torso, part: 1 });

  const armW = isAero ? 0.028 : 0.030;
  const armH = isAero ? 0.105 : 0.13;
  const armL = new THREE.BoxGeometry(armW, armH, armW);
  armL.rotateZ(-0.24);
  armL.rotateX(-0.92);
  armL.translate(-0.072, 0.146, 0.048);
  sq.push({ geo: armL, part: 1 });

  const armR = new THREE.BoxGeometry(armW, armH, armW);
  armR.rotateZ(0.24);
  armR.rotateX(-0.92);
  armR.translate(0.072, 0.146, 0.048);
  sq.push({ geo: armR, part: 1 });

  const thH = isAero ? 0.072 : 0.076;
  const thighL = new THREE.BoxGeometry(0.036, thH, 0.038);
  thighL.rotateX(-1.12);
  thighL.translate(-0.032, 0.086, 0.008);
  sq.push({ geo: thighL, part: 0 });

  const thighR = new THREE.BoxGeometry(0.036, thH, 0.038);
  thighR.rotateX(-1.12);
  thighR.translate(0.032, 0.086, 0.008);
  sq.push({ geo: thighR, part: 0 });

  const shinL = new THREE.BoxGeometry(0.036, thH, 0.038);
  shinL.rotateX(0.48);
  shinL.translate(-0.032, 0.044, 0.024);
  sq.push({ geo: shinL, part: 0 });

  const shinR = new THREE.BoxGeometry(0.036, thH, 0.038);
  shinR.rotateX(0.48);
  shinR.translate(0.032, 0.044, 0.024);
  sq.push({ geo: shinR, part: 0 });

  if (hasPoles) {
    const poleLen = isAero ? 0.25 : 0.22;
    const poleL = new THREE.CylinderGeometry(isAero ? 0.0055 : 0.006, 0.0045, poleLen, 3, 1, true);
    poleL.rotateX(0.45);
    poleL.translate(-0.088, 0.095, 0.082);
    sq.push({ geo: poleL, part: 0 });

    const poleR = new THREE.CylinderGeometry(isAero ? 0.0055 : 0.006, 0.0045, poleLen, 3, 1, true);
    poleR.rotateX(0.45);
    poleR.translate(0.088, 0.095, 0.082);
    sq.push({ geo: poleR, part: 0 });
  }

  const head = new THREE.IcosahedronGeometry(0.044, 0);
  head.translate(0, 0.242, 0.042);
  sq.push({ geo: head, part: 2 });

  return sq;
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
  stdParts.push({ geo: stdTorso, part: 1, limb: 1 });

  const stdArmL = new THREE.BoxGeometry(0.030, 0.13, 0.030);
  stdArmL.rotateZ(-0.26);
  stdArmL.rotateX(-0.65);
  stdArmL.translate(-0.072, 0.213, 0.039);
  stdParts.push({ geo: stdArmL, part: 1, limb: 3 });

  const stdArmR = new THREE.BoxGeometry(0.030, 0.13, 0.030);
  stdArmR.rotateZ(0.26);
  stdArmR.rotateX(-0.65);
  stdArmR.translate(0.072, 0.213, 0.039);
  stdParts.push({ geo: stdArmR, part: 1, limb: 4 });

  const stdThighL = new THREE.BoxGeometry(0.036, 0.076, 0.038);
  stdThighL.translate(-0.032, 0.118, 0);
  stdParts.push({ geo: stdThighL, part: 0, limb: 0 });
  const stdThighR = new THREE.BoxGeometry(0.036, 0.076, 0.038);
  stdThighR.translate(0.032, 0.118, 0);
  stdParts.push({ geo: stdThighR, part: 0, limb: 0 });

  const stdShinL = new THREE.BoxGeometry(0.036, 0.076, 0.038);
  stdShinL.translate(-0.032, 0.048, 0);
  stdParts.push({ geo: stdShinL, part: 0, limb: 0 });
  const stdShinR = new THREE.BoxGeometry(0.036, 0.076, 0.038);
  stdShinR.translate(0.032, 0.048, 0);
  stdParts.push({ geo: stdShinR, part: 0, limb: 0 });

  const stdPoleL = new THREE.CylinderGeometry(0.006, 0.0045, 0.22, 3, 1, true);
  stdPoleL.rotateX(0.22);
  stdPoleL.translate(-0.088, 0.115, 0.068);
  stdParts.push({ geo: stdPoleL, part: 0, limb: 5 });

  const stdPoleR = new THREE.CylinderGeometry(0.006, 0.0045, 0.22, 3, 1, true);
  stdPoleR.rotateX(0.22);
  stdPoleR.translate(0.088, 0.115, 0.068);
  stdParts.push({ geo: stdPoleR, part: 0, limb: 5 });

  const stdHead = new THREE.IcosahedronGeometry(0.044, 0);
  stdHead.translate(0, 0.335, 0);
  stdParts.push({ geo: stdHead, part: 2, limb: 2 });

  // --- 2. Optimized Aerodynamic Racer ---
  const aeroParts = [];
  const aeroTorso = makeTrapezoidTorso(0.046, 0.060, 0.15);
  aeroTorso.rotateX(0.58);
  aeroTorso.translate(0, 0.185, 0.030);
  aeroParts.push({ geo: aeroTorso, part: 1, limb: 1 });

  const aeroArmL = new THREE.BoxGeometry(0.028, 0.105, 0.028);
  aeroArmL.rotateZ(-0.20);
  aeroArmL.rotateX(0.60);
  aeroArmL.translate(-0.068, 0.212, 0.045);
  aeroParts.push({ geo: aeroArmL, part: 1, limb: 7 });

  const aeroArmR = new THREE.BoxGeometry(0.028, 0.105, 0.028);
  aeroArmR.rotateZ(0.20);
  aeroArmR.rotateX(0.60);
  aeroArmR.translate(0.068, 0.212, 0.045);
  aeroParts.push({ geo: aeroArmR, part: 1, limb: 7 });

  const aeroThighL = new THREE.BoxGeometry(0.036, 0.072, 0.038);
  aeroThighL.rotateX(-0.24);
  aeroThighL.translate(-0.032, 0.106, -0.014);
  aeroParts.push({ geo: aeroThighL, part: 0, limb: 0 });
  const aeroThighR = new THREE.BoxGeometry(0.036, 0.072, 0.038);
  aeroThighR.rotateX(-0.24);
  aeroThighR.translate(0.032, 0.106, -0.014);
  aeroParts.push({ geo: aeroThighR, part: 0, limb: 0 });

  const aeroShinL = new THREE.BoxGeometry(0.036, 0.072, 0.038);
  aeroShinL.rotateX(-0.10);
  aeroShinL.translate(-0.032, 0.044, -0.002);
  aeroParts.push({ geo: aeroShinL, part: 0, limb: 0 });
  const aeroShinR = new THREE.BoxGeometry(0.036, 0.072, 0.038);
  aeroShinR.rotateX(-0.10);
  aeroShinR.translate(0.032, 0.044, -0.002);
  aeroParts.push({ geo: aeroShinR, part: 0, limb: 0 });

  const aeroPoleL = new THREE.CylinderGeometry(0.0055, 0.0045, 0.25, 3, 1, true);
  aeroPoleL.rotateX(Math.PI * 0.5 + 0.09);
  aeroPoleL.translate(-0.082, 0.195, -0.090);
  aeroParts.push({ geo: aeroPoleL, part: 0, limb: 6 });

  const aeroPoleR = new THREE.CylinderGeometry(0.0055, 0.0045, 0.25, 3, 1, true);
  aeroPoleR.rotateX(Math.PI * 0.5 + 0.09);
  aeroPoleR.translate(0.082, 0.195, -0.090);
  aeroParts.push({ geo: aeroPoleR, part: 0, limb: 6 });

  const aeroHead = new THREE.IcosahedronGeometry(0.044, 0);
  aeroHead.translate(0, 0.292, 0.095);
  aeroParts.push({ geo: aeroHead, part: 2, limb: 2 });

  // --- 3. Optimized Snowboarder (sideways stance along +Z board, outstretched arms, no poles) ---
  const snbParts = [];
  const snbTorso = makeTrapezoidTorso(0.048, 0.062, 0.155);
  snbTorso.rotateY(1.32); // rotated ~75° sideways to board direction
  snbTorso.translate(0, 0.20, 0);
  snbParts.push({ geo: snbTorso, part: 1, limb: 1 });

  const snbArmFront = new THREE.BoxGeometry(0.028, 0.135, 0.028);
  snbArmFront.rotateX(-1.12);
  snbArmFront.translate(0.024, 0.228, 0.092);
  snbParts.push({ geo: snbArmFront, part: 1, limb: 3 });

  const snbArmBack = new THREE.BoxGeometry(0.028, 0.135, 0.028);
  snbArmBack.rotateX(1.12);
  snbArmBack.translate(-0.024, 0.228, -0.092);
  snbParts.push({ geo: snbArmBack, part: 1, limb: 4 });

  const snbThighF = new THREE.BoxGeometry(0.038, 0.076, 0.040);
  snbThighF.rotateX(-0.24);
  snbThighF.translate(0.006, 0.106, 0.062);
  snbParts.push({ geo: snbThighF, part: 0, limb: 0 });
  const snbThighB = new THREE.BoxGeometry(0.038, 0.076, 0.040);
  snbThighB.rotateX(0.24);
  snbThighB.translate(-0.006, 0.106, -0.062);
  snbParts.push({ geo: snbThighB, part: 0, limb: 0 });

  const snbShinF = new THREE.BoxGeometry(0.038, 0.076, 0.040);
  snbShinF.rotateX(-0.10);
  snbShinF.translate(0.006, 0.044, 0.076);
  snbParts.push({ geo: snbShinF, part: 0, limb: 0 });
  const snbShinB = new THREE.BoxGeometry(0.038, 0.076, 0.040);
  snbShinB.rotateX(0.10);
  snbShinB.translate(-0.006, 0.044, -0.076);
  snbParts.push({ geo: snbShinB, part: 0, limb: 0 });

  const snbHead = new THREE.IcosahedronGeometry(0.044, 0);
  snbHead.translate(0, 0.322, 0.016);
  snbParts.push({ geo: snbHead, part: 2, limb: 2 });

  // --- 4. Winter Pedestrian (same winter jacket/gear silhouette without skis or poles; limb tags for GPU walk/climb) ---
  const pedBodyGeo = ENABLE_PEDESTRIANS
    ? (() => {
        const pedParts = [];
        const pedTorso = makeTrapezoidTorso(0.048, 0.064, 0.16);
        pedTorso.translate(0, 0.21, 0);
        pedParts.push({ geo: pedTorso, part: 1, limb: 0 });

        const pedArmL = new THREE.BoxGeometry(0.030, 0.13, 0.030);
        pedArmL.rotateZ(-0.12);
        pedArmL.translate(-0.072, 0.205, 0.0);
        pedParts.push({ geo: pedArmL, part: 1, limb: 1 });

        const pedArmR = new THREE.BoxGeometry(0.030, 0.13, 0.030);
        pedArmR.rotateZ(0.12);
        pedArmR.translate(0.072, 0.205, 0.0);
        pedParts.push({ geo: pedArmR, part: 1, limb: 2 });

        const pedThighL = new THREE.BoxGeometry(0.036, 0.076, 0.038);
        pedThighL.translate(-0.032, 0.118, 0);
        pedParts.push({ geo: pedThighL, part: 0, limb: 3 });
        const pedThighR = new THREE.BoxGeometry(0.036, 0.076, 0.038);
        pedThighR.translate(0.032, 0.118, 0);
        pedParts.push({ geo: pedThighR, part: 0, limb: 4 });

        const pedShinL = new THREE.BoxGeometry(0.036, 0.076, 0.038);
        pedShinL.translate(-0.032, 0.048, 0);
        pedParts.push({ geo: pedShinL, part: 0, limb: 3 });
        const pedShinR = new THREE.BoxGeometry(0.036, 0.076, 0.038);
        pedShinR.translate(0.032, 0.048, 0);
        pedParts.push({ geo: pedShinR, part: 0, limb: 4 });

        const pedHead = new THREE.IcosahedronGeometry(0.044, 0);
        pedHead.translate(0, 0.335, 0);
        pedParts.push({ geo: pedHead, part: 2, limb: 0 });

        return mergeBodyPartsWithSit(
          pedParts,
          makeSittingPoseParts({ hasPoles: false, isAero: false, isSnowboarder: false }),
          makeSquatPoseParts({ hasPoles: false, isAero: false, isSnowboarder: false }),
          true
        );
      })()
    : null;

  return {
    skisGeo,
    boardGeo,
    stdBodyGeo: mergeBodyPartsWithSit(
      stdParts,
      makeSittingPoseParts({ hasPoles: true, isAero: false, isSnowboarder: false }),
      makeSquatPoseParts({ hasPoles: true, isAero: false, isSnowboarder: false }),
      false,
      false,
      true
    ),
    aeroBodyGeo: mergeBodyPartsWithSit(
      aeroParts,
      makeSittingPoseParts({ hasPoles: true, isAero: true, isSnowboarder: false }),
      makeSquatPoseParts({ hasPoles: true, isAero: true, isSnowboarder: false }),
      false,
      false,
      true
    ),
    snbBodyGeo: mergeBodyPartsWithSit(
      snbParts,
      makeSittingPoseParts({ hasPoles: false, isAero: false, isSnowboarder: true }),
      makeSquatPoseParts({ hasPoles: false, isAero: false, isSnowboarder: true }),
      false,
      false,
      true
    ),
    pedBodyGeo,
  };
}

function createPedestrianBodyMaterial() {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.04,
  });
  mat.customProgramCacheKey = () => 'person_ped_walk_v6';
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         attribute vec3 aSitPos;
         attribute vec3 aSitNormal;
         attribute vec3 aSquatPos;
         attribute vec2 aPartLimb;
         attribute vec4 aPedAnim;`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
         #ifdef USE_INSTANCING
           float pedSitN = max(0.0, aPedAnim.w);
           float sleighSitN = step(1.5, aPedAnim.w);
           float chairSitN = pedSitN * (1.0 - sleighSitN);
           float pedSquatN = max(0.0, -aPedAnim.w);
           float pedLimbN = aPartLimb.y;
           vec3 pedNorm = objectNormal;
           float walkMaskN = (1.0 - min(1.0, pedSitN)) * (1.0 - pedSquatN) * aPedAnim.y;
           float hangMaskN = (1.0 - min(1.0, pedSitN)) * (1.0 - pedSquatN) * (1.0 - step(0.001, aPedAnim.y)) * step(0.5, aPedAnim.z);
           if (sleighSitN > 0.5) {
             float aeroTN = clamp(aPedAnim.w - 2.0, 0.0, 1.0);
             if (pedLimbN > 0.5) {
               if (pedLimbN < 2.5) {
                 float gripZN = pedLimbN < 1.5 ? 0.16 : -0.16;
                 float cgN = cos(gripZN);
                 float sgN = sin(gripZN);
                 pedNorm.xy = vec2(cgN * pedNorm.x - sgN * pedNorm.y, sgN * pedNorm.x + cgN * pedNorm.y);
               }
               float slAngN = pedLimbN > 2.5 ? -1.48 : -0.18 + aeroTN * 0.72;
               float caSL = cos(slAngN);
               float saSL = sin(slAngN);
               pedNorm.yz = vec2(caSL * pedNorm.y - saSL * pedNorm.z, saSL * pedNorm.y + caSL * pedNorm.z);
             }
             if (pedLimbN < 2.5 && aeroTN > 0.001) {
               float aeroAngN = -aeroTN * 1.32;
               float caAN = cos(aeroAngN);
               float saAN = sin(aeroAngN);
               pedNorm.yz = vec2(caAN * pedNorm.y - saAN * pedNorm.z, saAN * pedNorm.y + caAN * pedNorm.z);
             }
           } else if (walkMaskN > 0.001) {
             float phN = aPedAnim.x;
             float ampN = aPedAnim.y;
             float clN = max(0.0, aPedAnim.z);
             float sleighHoldN = step(aPedAnim.z, -0.5);
             float sPhN = sin(phN);
             if (pedLimbN > 0.5) {
               float legAngWN = sPhN * 0.58 * ampN * (pedLimbN < 3.5 ? 1.0 : -1.0);
               float legAngCN = (-0.36 + sPhN * 0.48 * (pedLimbN < 3.5 ? 1.0 : -1.0)) * ampN;
               float armAngWN = mix(-sPhN * 0.48 * ampN * (pedLimbN < 1.5 ? 1.0 : -1.0), -2.95, sleighHoldN);
               float armAngCN = (-2.05 - sPhN * 0.48 * (pedLimbN < 1.5 ? 1.0 : -1.0)) * ampN;
               float limbAngN = pedLimbN > 2.5 ? mix(legAngWN, legAngCN, clN) : mix(armAngWN, armAngCN, clN);
               float caN = cos(limbAngN);
               float saN = sin(limbAngN);
               pedNorm.yz = vec2(caN * pedNorm.y - saN * pedNorm.z, saN * pedNorm.y + caN * pedNorm.z);
             } else if (sleighHoldN > 0.5 && aPartLimb.x > 1.5) {
               float chN = cos(0.58);
               float shN = sin(0.58);
               pedNorm.yz = vec2(chN * pedNorm.y - shN * pedNorm.z, shN * pedNorm.y + chN * pedNorm.z);
             }
           } else if (hangMaskN > 0.5 && pedLimbN > 0.5) {
             if (aPedAnim.z > 1.5) {
               float sfAngN = pedLimbN < 1.5 ? -1.25 : pedLimbN < 2.5 ? 1.25 : pedLimbN < 3.5 ? -0.45 : 0.45;
               float caS = cos(sfAngN);
               float saS = sin(sfAngN);
               pedNorm.xy = vec2(caS * pedNorm.x - saS * pedNorm.y, saS * pedNorm.x + caS * pedNorm.y);
             } else if (pedLimbN < 2.5) {
               float hangAngZN = pedLimbN < 1.5 ? -1.70 : 0.32;
               float caH = cos(hangAngZN);
               float saH = sin(hangAngZN);
               pedNorm.xy = vec2(caH * pedNorm.x - saH * pedNorm.y, saH * pedNorm.x + caH * pedNorm.y);
             }
           }
           objectNormal = normalize(mix(pedNorm, aSitNormal, chairSitN));
         #endif`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         #ifdef USE_INSTANCING
           float pedSitP = max(0.0, aPedAnim.w);
           float sleighSitP = step(1.5, aPedAnim.w);
           float chairSitP = pedSitP * (1.0 - sleighSitP);
           float pedSquatP = max(0.0, -aPedAnim.w);
           float pedLimbP = aPartLimb.y;
           vec3 pedPos = transformed;
           float walkMaskP = (1.0 - min(1.0, pedSitP)) * (1.0 - pedSquatP) * aPedAnim.y;
           float hangMaskP = (1.0 - min(1.0, pedSitP)) * (1.0 - pedSquatP) * (1.0 - step(0.001, aPedAnim.y)) * step(0.5, aPedAnim.z);
           if (sleighSitP > 0.5) {
             float aeroTP = clamp(aPedAnim.w - 2.0, 0.0, 1.0);
             if (pedLimbP > 0.5) {
               if (pedLimbP < 2.5) {
                 float gripZP = pedLimbP < 1.5 ? 0.16 : -0.16;
                 float shXP = pedLimbP < 1.5 ? -0.072 : 0.072;
                 float cgP = cos(gripZP);
                 float sgP = sin(gripZP);
                 vec2 dxyG = pedPos.xy - vec2(shXP, 0.258);
                 pedPos.xy = vec2(cgP * dxyG.x - sgP * dxyG.y + shXP, sgP * dxyG.x + cgP * dxyG.y + 0.258);
               }
               float slAngP = pedLimbP > 2.5 ? -1.48 : -0.18 + aeroTP * 0.72;
               float slPivotY = pedLimbP > 2.5 ? 0.152 : 0.258;
               float caSLP = cos(slAngP);
               float saSLP = sin(slAngP);
               vec2 dyzSL = pedPos.yz - vec2(slPivotY, 0.0);
               pedPos.yz = vec2(caSLP * dyzSL.x - saSLP * dyzSL.y + slPivotY, saSLP * dyzSL.x + caSLP * dyzSL.y);
             }
             if (pedLimbP < 2.5 && aeroTP > 0.001) {
               float aeroAngP = -aeroTP * 1.32;
               float caAP = cos(aeroAngP);
               float saAP = sin(aeroAngP);
               vec2 dyzA = pedPos.yz - vec2(0.152, 0.0);
               pedPos.yz = vec2(caAP * dyzA.x - saAP * dyzA.y + 0.152, saAP * dyzA.x + caAP * dyzA.y);
             }
             pedPos.y -= 0.133;
           } else if (walkMaskP > 0.001) {
             float phP = aPedAnim.x;
             float ampP = aPedAnim.y;
             float clP = max(0.0, aPedAnim.z);
             float sleighHoldP = step(aPedAnim.z, -0.5);
             float sPhP = sin(phP);
             if (pedLimbP > 0.5) {
               float legAngWP = sPhP * 0.58 * ampP * (pedLimbP < 3.5 ? 1.0 : -1.0);
               float legAngCP = (-0.36 + sPhP * 0.48 * (pedLimbP < 3.5 ? 1.0 : -1.0)) * ampP;
               float armAngWP = mix(-sPhP * 0.48 * ampP * (pedLimbP < 1.5 ? 1.0 : -1.0), -2.95, sleighHoldP);
               float armAngCP = (-2.05 - sPhP * 0.48 * (pedLimbP < 1.5 ? 1.0 : -1.0)) * ampP;
               float limbAngP = pedLimbP > 2.5 ? mix(legAngWP, legAngCP, clP) : mix(armAngWP, armAngCP, clP);
               float pivotYP = pedLimbP > 2.5 ? 0.152 : 0.258;
               float caP = cos(limbAngP);
               float saP = sin(limbAngP);
               vec2 dyzP = pedPos.yz - vec2(pivotYP, 0.0);
               pedPos.yz = vec2(caP * dyzP.x - saP * dyzP.y + pivotYP, saP * dyzP.x + caP * dyzP.y);
             } else if (sleighHoldP > 0.5 && aPartLimb.x > 1.5) {
               float chP = cos(0.58);
               float shP = sin(0.58);
               vec2 dyzH = pedPos.yz - vec2(0.295, 0.0);
               pedPos.yz = vec2(chP * dyzH.x - shP * dyzH.y + 0.295, shP * dyzH.x + chP * dyzH.y);
             }
             pedPos.y += abs(sPhP) * 0.014 * ampP * (1.0 - clP);
           } else if (hangMaskP > 0.5 && pedLimbP > 0.5) {
             if (aPedAnim.z > 1.5) {
               float sfAngP = pedLimbP < 1.5 ? -1.25 : pedLimbP < 2.5 ? 1.25 : pedLimbP < 3.5 ? -0.45 : 0.45;
               float sfPivotX = pedLimbP < 1.5 ? -0.072 : pedLimbP < 2.5 ? 0.072 : pedLimbP < 3.5 ? -0.032 : 0.032;
               float sfPivotY = pedLimbP > 2.5 ? 0.152 : 0.258;
               float caSP = cos(sfAngP);
               float saSP = sin(sfAngP);
               vec2 dxyS = pedPos.xy - vec2(sfPivotX, sfPivotY);
               pedPos.xy = vec2(caSP * dxyS.x - saSP * dxyS.y + sfPivotX, saSP * dxyS.x + caSP * dxyS.y + sfPivotY);
             } else if (pedLimbP < 2.5) {
               float hangAngZP = pedLimbP < 1.5 ? -1.70 : 0.32;
               float shXP = pedLimbP < 1.5 ? -0.072 : 0.072;
               float caHP = cos(hangAngZP);
               float saHP = sin(hangAngZP);
               vec2 dxyH = pedPos.xy - vec2(shXP, 0.258);
               pedPos.xy = vec2(caHP * dxyH.x - saHP * dxyH.y + shXP, saHP * dxyH.x + caHP * dxyH.y + 0.258);
             }
           }
           transformed = mix(mix(pedPos, aSitPos, chairSitP), aSquatPos, pedSquatP);
         #endif`
      )
      .replace(
        '#include <color_pars_vertex>',
        `#include <color_pars_vertex>
         attribute vec3 aHelmetColor;`
      )
      .replace(
        '#include <color_vertex>',
        `#include <color_vertex>
         #ifdef USE_INSTANCING
           if (aPartLimb.x < 0.5) {
             vColor.xyz = vec3(0.012, 0.015, 0.022);
           } else if (aPartLimb.x > 2.5) {
             vColor.xyz = aHelmetColor;
           } else if (aPartLimb.x > 1.5) {
             vColor.xyz = vec3(0.96, 0.80, 0.22);
           }
         #endif`
      );
  };
  return mat;
}

function createGearMaterial() {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.40,
    metalness: 0.14,
  });
  mat.customProgramCacheKey = () => 'person_gear_hang_walk_v1';
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         attribute vec4 aGearAnim;
         vec2 rot2DGear(vec2 v, float a) {
           float c = cos(a);
           float s = sin(a);
           return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
         }`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
         #ifdef USE_INSTANCING
           float gAmpN = aGearAnim.y;
           if (gAmpN > 0.001) {
             float gPhN = aGearAnim.x;
             if (aGearAnim.z > 0.5) {
               objectNormal.yz = rot2DGear(objectNormal.yz, -0.45 * gAmpN + sin(gPhN) * 0.56 * gAmpN);
             } else {
               float gLegSideN = position.x >= 0.0 ? 1.0 : -1.0;
               objectNormal.yz = rot2DGear(objectNormal.yz, 0.16 * gAmpN + sin(gPhN) * 0.56 * gLegSideN * gAmpN);
             }
           }
         #endif`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         #ifdef USE_INSTANCING
           float gAmp = aGearAnim.y;
           if (gAmp > 0.001) {
             float gPh = aGearAnim.x;
             vec3 gHipP = vec3(0.0, 0.145, 0.0);
             if (aGearAnim.z > 0.5) {
               vec3 gAnkleP = vec3(0.0, 0.012, 0.076);
               transformed -= gAnkleP;
               transformed.yz = rot2DGear(transformed.yz, -0.45 * gAmp);
               transformed += gAnkleP;
               transformed -= gHipP;
               transformed.yz = rot2DGear(transformed.yz, sin(gPh) * 0.56 * gAmp);
               transformed += gHipP;
             } else {
               float gLegSide = position.x >= 0.0 ? 1.0 : -1.0;
               vec3 gAnkleP = vec3(0.0, 0.012, 0.0);
               transformed -= gAnkleP;
               transformed.yz = rot2DGear(transformed.yz, 0.16 * gAmp);
               transformed += gAnkleP;
               transformed -= gHipP;
               transformed.yz = rot2DGear(transformed.yz, sin(gPh) * 0.56 * gLegSide * gAmp);
               transformed += gHipP;
             }
           }
         #endif`
      );
  };
  return mat;
}

function createPersonBodyMaterial() {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.28,
    metalness: 0.04,
  });
  mat.customProgramCacheKey = () => 'person_body_sit_squat_propel_hang_v6';
  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
         attribute vec3 aSitPos;
         attribute vec3 aSitNormal;
         attribute vec3 aSquatPos;
         attribute vec3 aSquatNormal;
         attribute vec2 aPartLimb;
         attribute vec4 aAnim;
         vec2 rot2D(vec2 v, float a) {
           float c = cos(a);
           float s = sin(a);
           return vec2(c * v.x - s * v.y, s * v.x + c * v.y);
         }`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
         #ifdef USE_INSTANCING
           vec3 pNorm = objectNormal;
           float sitAmtN = max(0.0, aAnim.w);
           float squatAmtN = max(0.0, -aAnim.w);
           float limbN = aPartLimb.y;
           float pAmpN = aAnim.y * (1.0 - sitAmtN) * (1.0 - squatAmtN);
           if (pAmpN > 0.001) {
             float phN = aAnim.x;
             if (aAnim.z > 1.5) {
               if (limbN < 0.5) {
                 float legSideN = abs(position.x) < 0.020 ? (position.z >= 0.0 ? 1.0 : -1.0) : (position.x >= 0.0 ? 1.0 : -1.0);
                 pNorm.yz = rot2D(pNorm.yz, sin(phN) * 0.56 * legSideN * pAmpN);
               } else if (limbN > 6.5) {
                 pNorm.yz = rot2D(pNorm.yz, 2.55 * pAmpN);
               } else if (limbN > 5.5) {
                 pNorm.yz = rot2D(pNorm.yz, -1.45 * pAmpN);
               } else if (limbN > 2.5 && limbN < 4.5) {
                 if (abs(position.x) < 0.045) {
                   float sgnZN = limbN < 3.5 ? 1.0 : -1.0;
                   pNorm.yz = rot2D(pNorm.yz, -sgnZN * 1.95 * pAmpN);
                 } else {
                   pNorm.yz = rot2D(pNorm.yz, -2.62 * pAmpN);
                 }
               }
             } else if (limbN > 0.5) {
               if (aAnim.z < 0.5) {
                 // Skier double-pole push normal rotation
                 float armAngN = sin(phN) * 0.68 * pAmpN;
                 float torsoLeanN = (0.12 + 0.22 * max(0.0, cos(phN))) * pAmpN;
                 if (limbN > 4.5 && limbN < 5.5) {
                   pNorm.yz = rot2D(pNorm.yz, armAngN * 1.18 + torsoLeanN * 0.55);
                 } else if (limbN > 5.5 && limbN < 6.5) {
                   pNorm.yz = rot2D(pNorm.yz, -1.15 * pAmpN + armAngN * 0.95);
                 } else if (limbN > 6.5) {
                   pNorm.yz = rot2D(pNorm.yz, -0.65 * pAmpN + armAngN + torsoLeanN * 0.65);
                 } else if (limbN > 2.5) {
                   pNorm.yz = rot2D(pNorm.yz, armAngN + torsoLeanN * 0.65);
                 } else {
                   pNorm.yz = rot2D(pNorm.yz, torsoLeanN);
                 }
               } else {
                 // Snowboarder upper-body heel/toe + fore/aft pump normal rotation
                 float sLeanN = sin(phN) * 0.25 * pAmpN;
                 float sForeN = cos(phN) * 0.11 * pAmpN;
                 float sTwistN = -sin(phN) * 0.18 * pAmpN;
                 if (limbN > 2.5) {
                   float aSignN = limbN < 3.5 ? 1.0 : -1.0;
                   pNorm.xy = rot2D(pNorm.xy, sLeanN + aSignN * sin(phN) * 0.16 * pAmpN);
                   pNorm.yz = rot2D(pNorm.yz, sForeN + aSignN * cos(phN) * 0.12 * pAmpN);
                 } else {
                   pNorm.xz = rot2D(pNorm.xz, sTwistN);
                   pNorm.xy = rot2D(pNorm.xy, sLeanN);
                   pNorm.yz = rot2D(pNorm.yz, sForeN);
                 }
               }
             }
           }
           objectNormal = normalize(mix(mix(pNorm, aSitNormal, sitAmtN), aSquatNormal, squatAmtN));
         #endif`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         #ifdef USE_INSTANCING
           vec3 pPos = transformed;
           float sitAmt = max(0.0, aAnim.w);
           float squatAmt = max(0.0, -aAnim.w);
           float limbV = aPartLimb.y;
           float pAmp = aAnim.y * (1.0 - sitAmt) * (1.0 - squatAmt);
           if (pAmp > 0.001) {
             float ph = aAnim.x;
             if (aAnim.z > 1.5) {
               vec3 hipP = vec3(0.0, 0.145, 0.0);
               if (limbV < 0.5) {
                 float legSide = abs(pPos.x) < 0.020 ? (pPos.z >= 0.0 ? 1.0 : -1.0) : (pPos.x >= 0.0 ? 1.0 : -1.0);
                 pPos -= hipP;
                 pPos.yz = rot2D(pPos.yz, sin(ph) * 0.56 * legSide * pAmp);
                 pPos += hipP;
               } else if (limbV > 6.5) {
                 vec3 aShP = vec3(0.0, 0.250, 0.055);
                 pPos -= aShP;
                 pPos.yz = rot2D(pPos.yz, 2.55 * pAmp);
                 pPos += aShP;
                 pPos.y += 0.012 * pAmp;
               } else if (limbV > 5.5) {
                 vec3 aGrip = vec3(0.0, 0.205, 0.025);
                 pPos -= aGrip;
                 pPos.yz = rot2D(pPos.yz, -1.45 * pAmp);
                 pPos += aGrip;
                 pPos.y += 0.14 * pAmp;
               } else if (limbV > 4.5) {
                 pPos.y += 0.155 * pAmp;
                 pPos.z -= 0.035 * pAmp;
               } else if (limbV > 2.5) {
                 if (abs(pPos.x) < 0.045) {
                   float sgnZ = limbV < 3.5 ? 1.0 : -1.0;
                   vec3 shP = vec3(sgnZ * 0.012, 0.258, sgnZ * 0.032);
                   pPos -= shP;
                   pPos.yz = rot2D(pPos.yz, -sgnZ * 1.95 * pAmp);
                   pPos += shP;
                 } else {
                   vec3 shP = vec3(0.0, 0.258, 0.015);
                   pPos -= shP;
                   pPos.yz = rot2D(pPos.yz, -2.62 * pAmp);
                   pPos += shP;
                 }
               }
             } else if (limbV > 0.5) {
               if (aAnim.z < 0.5) {
                 // Skier poling: upper-body forward crunch + rhythmic dual arm & pole push
                 float armAng = sin(ph) * 0.68 * pAmp;
                 float torsoLean = (0.12 + 0.22 * max(0.0, cos(ph))) * pAmp;
                 vec3 hipP = vec3(0.0, 0.145, 0.0);
                 if (limbV > 4.5 && limbV < 5.5) {
                   // Standard ski poles follow shoulder swing + subtle wrist kickback + torso lean
                   vec3 wristP = vec3(0.0, 0.175, 0.068);
                   pPos -= wristP;
                   pPos.yz = rot2D(pPos.yz, armAng * 0.18);
                   pPos += wristP;
                   vec3 shP = vec3(0.0, 0.258, 0.015);
                   pPos -= shP;
                   pPos.yz = rot2D(pPos.yz, armAng);
                   pPos += shP;
                   pPos -= hipP;
                   pPos.yz = rot2D(pPos.yz, torsoLean * 0.55);
                   pPos += hipP;
                 } else if (limbV > 5.5 && limbV < 6.5) {
                   // Aero racer poles drop from tucked horizontal pose into active poling
                   vec3 aGrip = vec3(0.0, 0.205, 0.025);
                   pPos -= aGrip;
                   pPos.yz = rot2D(pPos.yz, -1.15 * pAmp + armAng * 0.95);
                   pPos += aGrip;
                   pPos.y -= 0.045 * pAmp;
                   pPos.z += 0.030 * pAmp;
                 } else if (limbV > 6.5) {
                   // Aero racer arms un-tuck smoothly & swing with poles
                   vec3 aShP = vec3(0.0, 0.255, 0.040);
                   pPos -= aShP;
                   pPos.yz = rot2D(pPos.yz, -0.65 * pAmp + armAng + torsoLean * 0.65);
                   pPos += aShP;
                 } else if (limbV > 2.5) {
                   // Standard arms swing from shoulder pivot + follow upper-body crunch
                   vec3 shP = vec3(0.0, 0.258, 0.015);
                   pPos -= shP;
                   pPos.yz = rot2D(pPos.yz, armAng);
                   pPos += shP;
                   pPos -= hipP;
                   pPos.yz = rot2D(pPos.yz, torsoLean * 0.65);
                   pPos += hipP;
                 } else {
                   // Torso & head lean forward into each power stroke
                   pPos -= hipP;
                   pPos.yz = rot2D(pPos.yz, torsoLean);
                   pPos += hipP;
                 }
               } else {
                 // Snowboarder upper-body forward/backward incline pumping + counterbalance arms
                 float sLean = sin(ph) * 0.25 * pAmp;
                 float sFore = cos(ph) * 0.11 * pAmp;
                 float sTwist = -sin(ph) * 0.18 * pAmp;
                 vec3 hipP = vec3(0.0, 0.145, 0.0);
                 if (limbV > 2.5) {
                   float aSign = limbV < 3.5 ? 1.0 : -1.0;
                   vec3 shP = vec3(0.0, 0.240, aSign * 0.032);
                   pPos -= shP;
                   pPos.xy = rot2D(pPos.xy, aSign * sin(ph) * 0.16 * pAmp);
                   pPos.yz = rot2D(pPos.yz, aSign * cos(ph) * 0.12 * pAmp);
                   pPos += shP;
                   pPos -= hipP;
                   pPos.xy = rot2D(pPos.xy, sLean);
                   pPos.yz = rot2D(pPos.yz, sFore);
                   pPos += hipP;
                 } else {
                   vec3 twP = vec3(0.0, 0.20, 0.0);
                   pPos -= twP;
                   pPos.xz = rot2D(pPos.xz, sTwist);
                   pPos += twP;
                   pPos -= hipP;
                   pPos.xy = rot2D(pPos.xy, sLean);
                   pPos.yz = rot2D(pPos.yz, sFore);
                   pPos += hipP;
                 }
               }
             }
           }
           transformed = mix(mix(pPos, aSitPos, sitAmt), aSquatPos, squatAmt);
         #endif`
      )
      .replace(
        '#include <color_pars_vertex>',
        `#include <color_pars_vertex>
         attribute vec3 aHelmetColor;`
      )
      .replace(
        '#include <color_vertex>',
        `#include <color_vertex>
         #ifdef USE_INSTANCING
           if (aPartLimb.x < 0.5) {
             vColor.xyz = vec3(0.012, 0.015, 0.022);
           } else if (aPartLimb.x > 1.5) {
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
  ghostMat = null,
  treeObstacles = null,
  // EXPERIMENTAL CENTER SLEIGHER HOOKS (tree snow strip, hut break, pole black shader) — remove when finished
  expOpts = null,
  houses = [],
  onSkierInjured = null
) {
  const {
    liftSimData,
    getCarrierPoseInto,
    sampleCableInto,
    sampleCableDistInto,
    startRampThrow,
    startGuideRetract,
    startFallRetract,
    triggerLiftFallStop,
  } = liftsController;
  const centerConfig = liftsController.centerConfig || { CENTER_1: true, CENTER_2: false };
  const routes = skiGraph.routes;
  const hutColliders = buildHutColliders(houses);
  const pushOutOfHuts = (pos) => pushOutOfHutsOBB(pos, hutColliders);

  const TBAR_BOARD_OFFSET_U = 0.58; // Base boarding distance past original bottom point
  const MID_WEST_BOARD_OFFSET_U = 0.73; // Mid West: uphill of canopy & hut collider on open -sRight flank
  const LOW_WEST_BOARD_OFFSET_U = 1.35; // Low West: clear uphill past hut 1466215053 collider
  const CENTER_BOARD_OFFSET_U = 1.08; // Center бугель: moved ~2.5 visual m up the line
  const CENTER2_BOARD_OFFSET_U = 0.85; // Center-2 green бугель: clear uphill of bottom bullwheel post
  const NORTH_BOARD_OFFSET_U = 1.05; // North бугель: catch ~5 m past rotating 4-leg station
  const TBAR_DISEMBARK_OFFSET_U = 1.10; // All non-ramp T-bars: stop before top bullwheel for guide-around exit
  const EXIT_RAMP_CLEAR_U = 0.55; // Ramp T-bars: release cleanly before wooden exit ramp
  const CHAIR_DISEMBARK_OFFSET_U = 1.28; // Chairlift: unload right after passing the top station house
  const TBAR_BASE_LAG_U = 0.88;
  const TBAR_MAX_LAG_U = 1.55;
  const TBAR_MAX_ROPE_TAN = Math.tan(THREE.MathUtils.degToRad(53));
  const TBAR_SLOT_OFFSET = 0.085;
  const BABY_BOARD_OFFSET_U = 0.50;
  const BABY_DISEMBARK_OFFSET_U = 0.55;
  const BABY_SLOT_OFFSET = 0.12;
  const TBAR_SOLO_DENOM = 10; // random(10) === 0 => 10% solo cases when queue is 2+
  for (const ls of liftSimData) {
    ls.boardOffsetU = ls.isChair
      ? 0
      : ls.isBabyLift
      ? BABY_BOARD_OFFSET_U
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
    ls.boardU = ls.isChair ? 0 : Math.min(0.10, ls.boardOffsetU / Math.max(1, ls.upCable.totalLen));
    ls.disembarkOffsetU = ls.isChair
      ? CHAIR_DISEMBARK_OFFSET_U
      : ls.isBabyLift
      ? BABY_DISEMBARK_OFFSET_U
      : ls.exitRamp
      ? ls.rampStartOffsetU + EXIT_RAMP_CLEAR_U
      : TBAR_DISEMBARK_OFFSET_U;
    ls.disembarkU = Math.max(
      ls.boardU + 0.02,
      1.0 - ls.disembarkOffsetU / Math.max(1, ls.upCable.totalLen)
    );
    ls.tbarBatch = { riders: [], slots: [], soloLocked: false };
  }

  const getLiftById = new Map(liftSimData.map((l) => [l.id, l]));
  const centerLift = getLiftById.get(1);
  const center2Lift = getLiftById.get(8);
  const center1Enabled = Boolean(centerConfig.CENTER_1 && centerLift);
  const center2Enabled = Boolean(centerConfig.CENTER_2 && center2Lift);
  const isLiftEnabled = (lid) => (lid === 1 ? center1Enabled : lid === 8 ? center2Enabled : lid !== 4 && lid !== 7);
  const activeTbarIds = [...(center1Enabled ? [1] : []), ...(center2Enabled ? [8] : []), 2, 3, 5, 6];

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

  const finalizeRoute = (baseRoute, ptsIn, leftWidthsIn, rightWidthsIn) => {
    const cleared = applyRouteHouseClearance(
      ptsIn,
      leftWidthsIn,
      rightWidthsIn,
      hutColliders,
      sampleTerrainY,
      { protectStart: 1, protectEnd: 1 }
    );
    const pts = cleared.pts;
    const leftWidths = cleared.leftWidths;
    const rightWidths = cleared.rightWidths;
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
      mkCenterBotPt(0.55, 1.45),
      mkCenterBotPt(-0.65, 1.42),
      mkCenterBotPt(-1.55, 1.32),
      mkCenterBotPt(-2.05, 0.92),
      mkCenterBotPt(-2.15, -0.45),
      mkCenterBotPt(-2.10, -1.75),
      mkCenterBotPt(-1.45, -2.50),
      mkCenterBotPt(-1.00, -2.50),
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
      headLW.push(wLA * (1 - blend) + 0.18 * blend);
      headRW.push(wRA * (1 - blend) + 0.18 * blend);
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
  let c17RidgePts = null;
  for (const r of routes) {
    const rawPts = r.points.map((p) => new THREE.Vector3(p[0], p[1], p[2]));
    const rawLW = r.points.map((p) => p[3]);
    const rawRW = r.points.map((p) => (p.length > 4 ? p[4] : p[3]));

    const srcVariants = [];
    if (r.is_rare_connector && r.from_lift === 1) {
      c17RidgePts = rawPts.map((p) => p.clone());
      srcVariants.push({ fromLift: 0, baseRoute: { ...r, from_lift: 0 } });
      if (center1Enabled) srcVariants.push({ fromLift: 1, baseRoute: r });
      if (center2Enabled) srcVariants.push({ fromLift: 8, baseRoute: { ...r, from_lift: 8 } });
      srcVariants.push({ fromLift: 5, baseRoute: { ...r, from_lift: 5 } });
    } else if (r.from_lift === 1) {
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
      if (baseRoute.is_rare_connector && srcLift) {
        const disPt = new THREE.Vector3();
        const disDir = new THREE.Vector3();
        sampleCableInto(srcLift.upCable, srcLift.disembarkU, disPt, disDir);
        disPt.y = sampleTerrainY(disPt.x, disPt.z);
        const mkS = (wx, wz) => new THREE.Vector3(wx, sampleTerrainY(wx, wz), wz);
        if (fromLift === 0) {
          // Chairlift top -> south bypass around Center lift poles & huts -> C1.7 ridge -> High West
          const bridgeWps = [
            mkS(-73.6, 61.7),
            mkS(-76.5, 62.9),
            mkS(-79.2, 62.9),
            mkS(-81.5, 61.5),
            mkS(-82.7, 58.9),
            mkS(-83.5, 56.4),
          ];
          pts = [disPt, ...bridgeWps, ...pts.slice(3)];
          leftWidths = [...new Array(1 + bridgeWps.length).fill(0.26), ...leftWidths.slice(3)];
          rightWidths = [...new Array(1 + bridgeWps.length).fill(0.26), ...rightWidths.slice(3)];
        } else if (fromLift === 8) {
          const bypass = [mkS(-79.2, 62.4), mkS(-81.5, 60.8)];
          pts = [disPt, ...bypass, ...pts.slice(2)];
          leftWidths = [0.24, 0.24, 0.24, ...leftWidths.slice(2)];
          rightWidths = [0.24, 0.24, 0.24, ...rightWidths.slice(2)];
        } else {
          pts = [disPt, ...pts.slice(1)];
          leftWidths = [0.26, ...leftWidths.slice(1)];
          rightWidths = [0.26, ...rightWidths.slice(1)];
        }
      } else if (srcLift && srcLift.isChair && pts.length >= 7) {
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
        if (fromLift === 8 && srcLift.exitRamp && srcLift.rampStartOffsetU < 2.5) {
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

          if (srcLift.exitRamp) {
            const ramp = srcLift.exitRamp;
            const rOriginX = ramp.startPos.x;
            const rOriginZ = ramp.startPos.z;
            const rtx = ramp.tVec.x;
            const rtz = ramp.tVec.z;
            const rrx = ramp.rightVec.x;
            const rrz = ramp.rightVec.z;
            const disAlong = (disPt.x - rOriginX) * rtx + (disPt.z - rOriginZ) * rtz;
            const maxScan = Math.min(pts.length - 3, 25);
            let closestIdx = 0;
            let closestD2 = Infinity;
            for (let k = 0; k <= maxScan; k++) {
              const dkx = pts[k].x - disPt.x;
              const dkz = pts[k].z - disPt.z;
              const d2 = dkx * dkx + dkz * dkz;
              if (d2 < closestD2) {
                closestD2 = d2;
                closestIdx = k;
              }
            }
            const probeIdx = Math.min(pts.length - 2, closestIdx + 5);
            const probeDx = pts[probeIdx].x - rOriginX;
            const probeDz = pts[probeIdx].z - rOriginZ;
            const probeAlong = probeDx * rtx + probeDz * rtz;
            const probeRight = probeDx * rrx + probeDz * rrz;

            if (probeAlong < disAlong - 0.5) {
              // Route turns back downhill along -tVec (e.g., L3 r14/r30, L8 r46/r49)
              const scanStart = Math.max(2, closestIdx);
              const scanEnd = Math.min(pts.length - 2, closestIdx + 12);
              let spliceIdx = -1;
              for (let k = scanStart; k <= scanEnd; k++) {
                const dxs = pts[k].x - rOriginX;
                const dzs = pts[k].z - rOriginZ;
                const alongS = dxs * rtx + dzs * rtz;
                const distFromDis = Math.hypot(pts[k].x - disPt.x, pts[k].z - disPt.z);
                if (alongS < disAlong - 0.75 && distFromDis > 1.35) {
                  spliceIdx = k;
                  break;
                }
              }
              if (spliceIdx < 0) {
                spliceIdx = Math.min(pts.length - 2, Math.max(2, closestIdx + 2));
              }
              const rSplice = (pts[spliceIdx].x - rOriginX) * rrx + (pts[spliceIdx].z - rOriginZ) * rrz;
              const sideThresh = ramp.halfW + 0.25;
              let wpAlong;
              let wpRight;
              if (Math.abs(rSplice) < sideThresh) {
                wpAlong = disAlong - 0.55;
                wpRight = ramp.halfW + 0.28;
              } else if (rSplice > sideThresh) {
                wpAlong = disAlong - 0.25;
                wpRight = ramp.halfW + 0.90;
              } else {
                wpAlong = disAlong - 0.35;
                wpRight = -(ramp.halfW + 0.32);
              }
              const wp = new THREE.Vector3(
                rOriginX + rtx * wpAlong + rrx * wpRight,
                0,
                rOriginZ + rtz * wpAlong + rrz * wpRight
              );
              wp.y = sampleTerrainY(wp.x, wp.z);
              pts = [disPt, wp, ...pts.slice(spliceIdx)];
              leftWidths = [0.24, 0.24, ...leftWidths.slice(spliceIdx)];
              rightWidths = [0.24, 0.24, ...rightWidths.slice(spliceIdx)];
            } else {
              // Route continues forward / across summit ridge (e.g., L8 r7..r12, r40..r42)
              const sideSign = probeRight >= 0 ? 1 : -1;
              const wp1 = new THREE.Vector3(
                rOriginX + rtx * (disAlong + 0.15) + rrx * (sideSign * (ramp.halfW + 0.85)),
                0,
                rOriginZ + rtz * (disAlong + 0.15) + rrz * (sideSign * (ramp.halfW + 0.85))
              );
              wp1.y = sampleTerrainY(wp1.x, wp1.z);
              const scanStart = Math.max(2, closestIdx);
              const scanEnd = Math.min(pts.length - 2, closestIdx + 8);
              let spliceIdx = -1;
              for (let k = scanStart; k <= scanEnd; k++) {
                const dxs = pts[k].x - rOriginX;
                const dzs = pts[k].z - rOriginZ;
                const alongK = dxs * rtx + dzs * rtz;
                const rK = dxs * rrx + dzs * rrz;
                const distFromDis = Math.hypot(pts[k].x - disPt.x, pts[k].z - disPt.z);
                if (distFromDis >= 1.5 && (Math.abs(rK) > ramp.halfW + 0.45 || alongK > ramp.lengthU + 0.8)) {
                  spliceIdx = k;
                  break;
                }
              }
              if (spliceIdx < 0) {
                spliceIdx = Math.min(pts.length - 2, Math.max(4, closestIdx + 4));
              }
              const connPts = [disPt, wp1];
              const pDest = pts[spliceIdx];
              const spanLen = Math.hypot(pDest.x - wp1.x, pDest.z - wp1.z);
              if (spanLen > 1.0) {
                const nSteps = Math.ceil(spanLen / 1.0);
                for (let s = 1; s < nSteps; s++) {
                  const t = s / nSteps;
                  const wx = wp1.x + (pDest.x - wp1.x) * t;
                  const wz = wp1.z + (pDest.z - wp1.z) * t;
                  connPts.push(new THREE.Vector3(wx, sampleTerrainY(wx, wz), wz));
                }
              }
              const connW = new Array(connPts.length).fill(0.24);
              pts = [...connPts, ...pts.slice(spliceIdx)];
              leftWidths = [...connW, ...leftWidths.slice(spliceIdx)];
              rightWidths = [...connW, ...rightWidths.slice(spliceIdx)];
            }
          } else if (baseRoute.from_lift === 6 && along2 > 0.0 && right2 < -0.5) {
            const wp = new THREE.Vector3(
              pylonTopX + upH.x * -1.05 + rightH.x * -0.78,
              0,
              pylonTopZ + upH.z * -1.05 + rightH.z * -0.78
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
      } else if (fromLift === 7 && srcLift?.isBabyLift && pts.length >= 6) {
        // Південний baby lift (id 7): build outer route + 4 extra child descent lines across open meadow
        const disPt = new THREE.Vector3();
        const disDir = new THREE.Vector3();
        sampleCableInto(srcLift.upCable, srcLift.disembarkU, disPt, disDir);
        const upH = new THREE.Vector3(disDir.x, 0, disDir.z).normalize();
        const rightH = new THREE.Vector3(-upH.z, 0, upH.x).normalize();

        const startPt = disPt.clone().addScaledVector(rightH, BABY_SLOT_OFFSET);
        startPt.y = sampleTerrainY(startPt.x, startPt.z);

        const exitWp = startPt.clone().addScaledVector(upH, -0.15).addScaledVector(rightH, 0.60);
        exitWp.y = sampleTerrainY(exitWp.x, exitWp.z);

        const botPt = srcLift.upCable.samples[0];
        const endPt = botPt
          .clone()
          .addScaledVector(upH, srcLift.boardOffsetU - 0.08)
          .addScaledVector(rightH, 0.45);
        endPt.y = sampleTerrainY(endPt.x, endPt.z);

        const pushBabyVariant = (ctrlPts) => {
          const vPts = [startPt.clone()];
          const vLW = [0.22];
          const vRW = [0.22];
          for (const [along, right, lW, rW] of ctrlPts) {
            const p = botPt.clone().addScaledVector(upH, along).addScaledVector(rightH, right);
            p.y = sampleTerrainY(p.x, p.z);
            vPts.push(p);
            vLW.push(lW);
            vRW.push(rW);
          }
          vPts.push(endPt.clone());
          vLW.push(0.22);
          vRW.push(0.22);
          routesByLift.get(fromLift)?.push(finalizeRoute(baseRoute, vPts, vLW, vRW));
        };

        // Inner gentle line near lift
        pushBabyVariant([
          [5.75, 0.78, 0.26, 0.34],
          [4.85, 1.08, 0.34, 0.45],
          [3.75, 1.18, 0.38, 0.50],
          [2.65, 1.12, 0.36, 0.48],
          [1.55, 0.92, 0.30, 0.40],
        ]);
        // Mid-meadow direct line
        pushBabyVariant([
          [5.70, 1.05, 0.32, 0.40],
          [4.75, 1.72, 0.52, 0.62],
          [3.65, 1.98, 0.60, 0.68],
          [2.55, 1.88, 0.55, 0.64],
          [1.45, 1.25, 0.38, 0.45],
        ]);
        // Upper-wide to inner-cut S-line
        pushBabyVariant([
          [5.75, 1.35, 0.36, 0.45],
          [4.95, 2.95, 0.55, 0.55],
          [4.05, 3.02, 0.58, 0.50],
          [3.10, 2.10, 0.55, 0.58],
          [2.15, 1.15, 0.36, 0.48],
          [1.25, 0.82, 0.28, 0.36],
        ]);
        // Inner-top to wide-lower-mid S-line
        pushBabyVariant([
          [5.75, 0.78, 0.28, 0.36],
          [4.90, 1.08, 0.35, 0.45],
          [3.95, 1.68, 0.48, 0.56],
          [3.05, 2.42, 0.55, 0.52],
          [2.15, 2.32, 0.48, 0.46],
          [1.25, 1.48, 0.34, 0.40],
        ]);

        pts = [startPt, exitWp, ...pts.slice(2, pts.length - 2), endPt];
        leftWidths = [0.22, 0.22, ...leftWidths.slice(2, leftWidths.length - 2), 0.22];
        rightWidths = [0.22, 0.22, ...rightWidths.slice(2, rightWidths.length - 2), 0.22];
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
        const isEastApproach = pts[pts.length - 4].x - lowWestBotPt.x > 1.5;
        pts = pts.slice(0, pts.length - 3);
        leftWidths = leftWidths.slice(0, leftWidths.length - 3);
        rightWidths = rightWidths.slice(0, rightWidths.length - 3);
        const row0Pt = new THREE.Vector3()
          .copy(lowWestBotPt)
          .addScaledVector(lowWestBotUp, lowWestLift.boardOffsetU + 0.33)
          .addScaledVector(lowWestBotRight, 0.44);
        row0Pt.y = sampleTerrainY(row0Pt.x, row0Pt.z);
        if (isEastApproach) {
          // Route skiers north around low_west_hut_1 instead of jumping straight across it
          const wpA = new THREE.Vector3(-129.85, sampleTerrainY(-129.85, -127.45), -127.45);
          const wpB = new THREE.Vector3(-130.95, sampleTerrainY(-130.95, -126.80), -126.80);
          pts[pts.length - 1] = wpA;
          pts.push(wpB, row0Pt);
          leftWidths[leftWidths.length - 1] = 0.22;
          rightWidths[rightWidths.length - 1] = 0.22;
          leftWidths.push(0.22, 0.22);
          rightWidths.push(0.22, 0.22);
        } else {
          pts[pts.length - 1] = row0Pt;
        }
        for (let k = Math.max(0, pts.length - 4); k < pts.length; k++) {
          leftWidths[k] = 0.22;
          rightWidths[k] = 0.22;
        }
      }

      // Keep passing downhill routes clear of any lift's wooden exit ramp
      for (const ls of liftSimData) {
        const ramp = ls.exitRamp;
        if (!ramp || baseRoute.from_lift === ls.id) continue;
        const rOx = ramp.startPos.x;
        const rOz = ramp.startPos.z;
        const rtx = ramp.tVec.x;
        const rtz = ramp.tVec.z;
        const rrx = ramp.rightVec.x;
        const rrz = ramp.rightVec.z;
        const clearLat = ramp.halfW + 0.52;
        const leftBound = -(ramp.halfW + 0.25);
        for (let k = 0; k < pts.length; k++) {
          const dxR = pts[k].x - rOx;
          const dzR = pts[k].z - rOz;
          const alongR = dxR * rtx + dzR * rtz;
          if (alongR < -0.25 || alongR > ramp.lengthU + 0.20) continue;
          const rightR = dxR * rrx + dzR * rrz;
          if (rightR >= leftBound && rightR <= clearLat - 0.02) {
            const targetLat = rightR < -0.15 ? -clearLat : clearLat;
            const nx = rOx + rtx * alongR + rrx * targetLat;
            const nz = rOz + rtz * alongR + rrz * targetLat;
            pts[k] = new THREE.Vector3(nx, sampleTerrainY(nx, nz), nz);
            if (targetLat < 0) {
              leftWidths[k] = Math.min(leftWidths[k], 0.18);
            } else {
              rightWidths[k] = Math.min(rightWidths[k], 0.18);
            }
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
  const gearMat = createGearMaterial();
  const effGhostMat = ghostMat || bodyMat;

  // 0.5x balanced crowd: 288 desktop (144 mobile), with Far West (L4) isolated & reduced 2x + 4 baby-lift kids
  const nBabyPeople = 4;
  const N_MAIN = isMobile ? 144 : 288;
  const N_PEOPLE = N_MAIN + nBabyPeople;
  const nGhostPeople = isMobile ? 3 : 6;
  const N_NORMAL = N_MAIN - nGhostPeople;
  const nL0Seed = isMobile ? 9 : 18;
  const nMidRouteSeed = isMobile ? 4 : 6;
  const nMidQueueSeed = 3;
  const ghostRolePattern = isMobile ? ['std', 'snb', 'aero'] : ['std', 'snb', 'aero', 'std', 'snb', 'std'];
  const personRoles = new Array(N_PEOPLE);
  const personIsGhost = new Uint8Array(N_PEOPLE);
  const personIsBaby = new Uint8Array(N_PEOPLE);

  let stdCount = 0;
  let aeroCount = 0;
  let snbCount = 0;
  let ghostStdCount = 0;
  let ghostAeroCount = 0;
  let ghostSnbCount = 0;

  for (let i = 0; i < N_PEOPLE; i++) {
    if (i >= N_MAIN) {
      personIsBaby[i] = 1;
      personIsGhost[i] = 0;
      personRoles[i] = 'std';
      stdCount++;
      continue;
    }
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
      const isBoarder = i < nL0Seed ? mod === 3 || mod === 11 : mod === 3 || mod === 7 || mod === 11;
      role = isBoarder ? 'snb' : mod === 2 || mod === 5 || mod === 9 ? 'aero' : 'std';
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
  const summerHelmetBuf = new Float32Array(summerCount * 3);
  const summerAnimBuf = new Float32Array(summerCount * 4);
  for (let i = 0; i < summerCount; i++) summerAnimBuf[i * 4 + 3] = 1.0;
  summerBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(summerHelmetBuf, 3));
  summerBodyGeo.setAttribute('aAnim', new THREE.InstancedBufferAttribute(summerAnimBuf, 4));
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

  // Winter pedestrians (~10% of Chairlift 0 seats): similar winter gear silhouette, 13-slot packed GPU walk/climb shader
  const pedUpSeatIdxList = ENABLE_PEDESTRIANS
    ? isMobile
      ? [8, 86, 85, 70, 54, 36]
      : [8, 86, 85, 70, 55, 54, 39, 24, 23]
    : [];
  const pedDownSeatIdxList = ENABLE_PEDESTRIANS
    ? isMobile
      ? [12, 13, 28, 44, 45, 62]
      : [12, 13, 28, 43, 44, 60, 75, 76, 90]
    : [];
  const pedSummitSeedCount = ENABLE_PEDESTRIANS ? 1 : 0;
  const N_SLEIGH = ENABLE_PEDESTRIANS ? (ENABLE_CENTER_EXPERIMENT_SLEIGHER ? 7 : 2) : 0;
  const N_PED = pedUpSeatIdxList.length + pedDownSeatIdxList.length + pedSummitSeedCount + N_SLEIGH;
  const pedReservedUpSet = new Set(pedUpSeatIdxList);

  let pedAnimBuf = null;
  let pedHelmetBuf = null;
  let pedAnimAttr = null;
  let pedBodyInst = null;
  let pedRouteMesh = null;
  let sleighInst = null;
  let centerExpRoute = null;
  const MAX_SPARKS = 22;
  let sparkInst = null;
  const MAX_FIRE = 48;
  let fireInst = null;
  // Apocalyptic crimson blast layers (zero overhead when ENABLE_CENTER_EXPERIMENT_SLEIGHER is false)
  const MAX_BLAST_PLUME = 38;
  const MAX_SCORCH = 10;
  let blastPlumeInst = null;
  let blastRingMesh = null;
  let blastCoreMesh = null;
  let scorchInst = null;
  let blastLight = null;
  // EXPERIMENTAL temp_slaigher low-poly plush horns (only for summoned sleighers)
  const N_TEMP_SLEIGH = 5;
  let plushHornsInst = null;
  let flashBodyInst = null;
  const flashNightUniform = { value: 0.0 };
  let flashBeamInst = null;

  if (ENABLE_PEDESTRIANS) {
    const pedBodyMat = createPedestrianBodyMaterial();
    pedAnimBuf = new Float32Array(N_PED * 4);
    pedHelmetBuf = new Float32Array(N_PED * 3);
    pedAnimAttr = new THREE.InstancedBufferAttribute(pedAnimBuf, 4);
    geos.pedBodyGeo.setAttribute('aPedAnim', pedAnimAttr);
    geos.pedBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(pedHelmetBuf, 3));
    pedBodyInst = new THREE.InstancedMesh(geos.pedBodyGeo, pedBodyMat, N_PED);
    pedBodyInst.count = N_PED;
    pedBodyInst.castShadow = true;

    // Lightweight additive spark bolts for rare radio-tower electrocution event
    const sparkGeo = new THREE.BoxGeometry(0.018, 0.24, 0.018);
    const sparkMat = new THREE.MeshBasicMaterial({
      color: 0xe2feff,
      transparent: true,
      opacity: 1.0,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
      toneMapped: false,
    });
    sparkInst = new THREE.InstancedMesh(sparkGeo, sparkMat, MAX_SPARKS);
    sparkInst.count = MAX_SPARKS;
    sparkInst.castShadow = false;
    sparkInst.receiveShadow = false;
    sparkInst.frustumCulled = false;
    for (let si = 0; si < MAX_SPARKS; si++) {
      sparkInst.setMatrixAt(si, HIDDEN_MATRIX);
    }
    sparkInst.instanceMatrix.needsUpdate = true;

    // Lightweight night flashlights (body + soft additive shader cone, 0 SpotLights)
    const flashBodyGeo = new THREE.CylinderGeometry(0.008, 0.006, 0.046, 5);
    flashBodyGeo.rotateX(Math.PI * 0.5);
    const flashBodyMat = new THREE.MeshStandardMaterial({
      color: 0x22262e,
      roughness: 0.4,
      metalness: 0.5,
    });
    flashBodyInst = new THREE.InstancedMesh(flashBodyGeo, flashBodyMat, N_PED);
    flashBodyInst.count = N_PED;
    flashBodyInst.castShadow = false;
    flashBodyInst.visible = false;

    const flashBeamGeo = new THREE.ConeGeometry(0.22, 0.95, 8, 1, true);
    flashBeamGeo.translate(0, -0.475, 0);
    flashBeamGeo.rotateX(-Math.PI * 0.5);
    const flashBeamMat = new THREE.ShaderMaterial({
      uniforms: { uNight: flashNightUniform },
      vertexShader: `
        varying vec2 vUv;
        varying float vViewZ;
        void main() {
          vUv = uv;
          vec4 mvPos = modelViewMatrix * instanceMatrix * vec4(position, 1.0);
          vec3 vNorm = normalize(normalMatrix * mat3(instanceMatrix) * normal);
          vViewZ = abs(vNorm.z);
          gl_Position = projectionMatrix * mvPos;
        }
      `,
      fragmentShader: `
        uniform float uNight;
        varying vec2 vUv;
        varying float vViewZ;
        void main() {
          float along = pow(clamp(vUv.y, 0.0, 1.0), 1.65);
          float rim = smoothstep(0.05, 0.55, vViewZ);
          float alpha = along * rim * 0.28 * uNight;
          if (alpha < 0.004) discard;
          gl_FragColor = vec4(1.0, 0.94, 0.78, alpha);
        }
      `,
      transparent: true,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    flashBeamInst = new THREE.InstancedMesh(flashBeamGeo, flashBeamMat, N_PED);
    flashBeamInst.count = N_PED;
    flashBeamInst.castShadow = false;
    flashBeamInst.receiveShadow = false;
    flashBeamInst.frustumCulled = false;
    flashBeamInst.visible = false;
    for (let fi = 0; fi < N_PED; fi++) {
      flashBodyInst.setMatrixAt(fi, HIDDEN_MATRIX);
      flashBeamInst.setMatrixAt(fi, HIDDEN_MATRIX);
    }
    flashBodyInst.instanceMatrix.needsUpdate = true;
    flashBeamInst.instanceMatrix.needsUpdate = true;

    // Average-sized wooden sleigh mesh: runners + single-parallelepiped deck with bump-mapped planks & crossbars
    const sleighParts = [];
    const pinSolidUv = (geo) => {
      const uv = geo.attributes.uv.array;
      for (let k = 0; k < uv.length; k += 2) {
        uv[k] = 0.16;
        uv[k + 1] = 0.5;
      }
      return geo;
    };
    for (const sx of [-0.042, 0.042]) {
      const runner = pinSolidUv(new THREE.BoxGeometry(0.009, 0.012, 0.26));
      runner.translate(sx, 0.008, -0.01);
      sleighParts.push({ geo: runner, part: 0, limb: 0 });
      const tip = pinSolidUv(new THREE.BoxGeometry(0.009, 0.012, 0.068));
      tip.rotateX(-0.72);
      tip.translate(sx, 0.028, 0.138);
      sleighParts.push({ geo: tip, part: 0, limb: 0 });
      for (const sz of [-0.065, 0.065]) {
        const strut = pinSolidUv(new THREE.BoxGeometry(0.009, 0.032, 0.014));
        strut.translate(sx, 0.028, sz);
        sleighParts.push({ geo: strut, part: 0, limb: 0 });
      }
    }
    // Single parallelepiped deck replacing 3+ planks and 2 perpendicular crossbars (subdivided for displacementMap)
    const sleighDeck = new THREE.BoxGeometry(0.098, 0.015, 0.22, 6, 1, 8);
    sleighDeck.translate(0, 0.0485, -0.01);
    sleighParts.push({ geo: sleighDeck, part: 0, limb: 0 });

    const texW = 128;
    const texH = 64;
    const texData = new Uint8Array(texW * texH * 4);
    const dispData = new Uint8Array(texW * texH);
    for (let y = 0; y < texH; y++) {
      const v = y / (texH - 1);
      const crossDist = Math.min(Math.abs(v - 0.23), Math.abs(v - 0.77));
      const crossN = crossDist / 0.04;
      const crossBump = Math.exp(-crossN * crossN);
      for (let x = 0; x < texW; x++) {
        const u = x / (texW - 1);
        // 3 parallel planks across width with soft muted grey-white snow seams (u = 1/3, 2/3)
        const seamDist = Math.min(Math.abs(u - 0.333), Math.abs(u - 0.667));
        const plankFactor = Math.min(1.0, seamDist / 0.024);
        const grain = 0.96 + 0.04 * Math.sin(u * 42.0 + v * 10.0);
        const woodShade = grain * (0.94 + 0.06 * crossBump);
        const wr = 156 * woodShade;
        const wg = 114 * woodShade;
        const wb = 74 * woodShade;
        const snowR = 188;
        const snowG = 194;
        const snowB = 202;
        const idx = (y * texW + x) * 4;
        texData[idx] = Math.min(255, Math.round(snowR + (wr - snowR) * plankFactor));
        texData[idx + 1] = Math.min(255, Math.round(snowG + (wg - snowG) * plankFactor));
        texData[idx + 2] = Math.min(255, Math.round(snowB + (wb - snowB) * plankFactor));
        texData[idx + 3] = 255;
        dispData[y * texW + x] = Math.round(115 + 140 * plankFactor);
      }
    }
    const sleighWoodTex = new THREE.DataTexture(texData, texW, texH, THREE.RGBAFormat);
    sleighWoodTex.needsUpdate = true;
    sleighWoodTex.magFilter = THREE.LinearFilter;
    sleighWoodTex.minFilter = THREE.LinearMipmapLinearFilter;
    sleighWoodTex.generateMipmaps = true;
    sleighWoodTex.colorSpace = THREE.SRGBColorSpace;

    const sleighDispTex = new THREE.DataTexture(dispData, texW, texH, THREE.RedFormat);
    sleighDispTex.needsUpdate = true;
    sleighDispTex.magFilter = THREE.LinearFilter;
    sleighDispTex.minFilter = THREE.LinearFilter;

    const sleighGeo = mergeBodyPartsWithSit(sleighParts, null, null, false, true);
    const sleighMat = new THREE.MeshStandardMaterial({
      map: sleighWoodTex,
      displacementMap: sleighDispTex,
      displacementScale: 0.006,
      displacementBias: -0.006,
      roughness: 0.68,
      metalness: 0.05,
    });
    sleighInst = new THREE.InstancedMesh(sleighGeo, sleighMat, N_SLEIGH);
    sleighInst.count = N_SLEIGH;
    sleighInst.castShadow = true;
    sleighInst.receiveShadow = false;

    if (ENABLE_CENTER_EXPERIMENT_SLEIGHER) {
      const fireGeo = new THREE.OctahedronGeometry(0.105, 0);
      const fireMat = new THREE.MeshBasicMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.94,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      fireInst = new THREE.InstancedMesh(fireGeo, fireMat, MAX_FIRE);
      fireInst.count = MAX_FIRE;
      fireInst.castShadow = false;
      fireInst.receiveShadow = false;
      fireInst.frustumCulled = false;
      for (let fi = 0; fi < MAX_FIRE; fi++) {
        fireInst.setMatrixAt(fi, HIDDEN_MATRIX);
        fireInst.setColorAt(fi, fi % 2 === 0 ? new THREE.Color(5.5, 0.55, 0.08) : new THREE.Color(4.8, 1.35, 0.14));
      }
      fireInst.instanceMatrix.needsUpdate = true;
      if (fireInst.instanceColor) fireInst.instanceColor.needsUpdate = true;

      // Apocalyptic volcanic mushroom plume & dark-crimson smoke cloud
      const plumeGeo = new THREE.IcosahedronGeometry(0.32, 0);
      const plumeMat = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        roughness: 0.96,
        metalness: 0.02,
        flatShading: true,
      });
      blastPlumeInst = new THREE.InstancedMesh(plumeGeo, plumeMat, MAX_BLAST_PLUME);
      blastPlumeInst.count = MAX_BLAST_PLUME;
      blastPlumeInst.castShadow = true;
      blastPlumeInst.receiveShadow = false;
      blastPlumeInst.frustumCulled = false;
      for (let pi2 = 0; pi2 < MAX_BLAST_PLUME; pi2++) blastPlumeInst.setMatrixAt(pi2, HIDDEN_MATRIX);
      blastPlumeInst.instanceMatrix.needsUpdate = true;

      // Expanding crimson shockwave ring along terrain slope
      const ringGeo = new THREE.TorusGeometry(1.0, 0.075, 5, 22);
      ringGeo.rotateX(Math.PI * 0.5);
      const ringMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(6.2, 0.36, 0.06),
        transparent: true,
        opacity: 0.9,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      blastRingMesh = new THREE.Mesh(ringGeo, ringMat);
      blastRingMesh.visible = false;
      blastRingMesh.frustumCulled = false;

      // Initial blinding crimson fireball core
      const coreGeo = new THREE.IcosahedronGeometry(0.45, 0);
      const coreMat = new THREE.MeshBasicMaterial({
        color: new THREE.Color(7.5, 0.42, 0.08),
        transparent: true,
        opacity: 0.95,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      blastCoreMesh = new THREE.Mesh(coreGeo, coreMat);
      blastCoreMesh.visible = false;
      blastCoreMesh.frustumCulled = false;

      // Persistent charred scorch craters on snow
      const scorchGeo = new THREE.CircleGeometry(1.0, 9);
      scorchGeo.rotateX(-Math.PI * 0.5);
      const scorchMat = new THREE.MeshBasicMaterial({
        color: 0x0f0606,
        transparent: true,
        opacity: 0.84,
        depthWrite: false,
        polygonOffset: true,
        polygonOffsetFactor: -2,
        polygonOffsetUnits: -2,
      });
      scorchInst = new THREE.InstancedMesh(scorchGeo, scorchMat, MAX_SCORCH);
      scorchInst.count = MAX_SCORCH;
      scorchInst.frustumCulled = false;
      for (let sci = 0; sci < MAX_SCORCH; sci++) scorchInst.setMatrixAt(sci, HIDDEN_MATRIX);
      scorchInst.instanceMatrix.needsUpdate = true;

      // Dynamic blood-red terrain/forest flash light during blast
      blastLight = new THREE.PointLight(0xff1808, 0, 60, 1.35);

      // Low-poly plush horns mesh for right-click summoned temp_slaigher (crimson plush)
      const hornParts = [];
      for (const side of [-1, 1]) {
        const baseSeg = new THREE.CylinderGeometry(0.015, 0.021, 0.044, 5);
        baseSeg.rotateZ(-side * 0.62);
        baseSeg.rotateX(0.18);
        baseSeg.translate(side * 0.044, 0.378, 0.006);
        hornParts.push(baseSeg);

        const tipSeg = new THREE.CylinderGeometry(0.009, 0.015, 0.040, 5);
        tipSeg.rotateZ(-side * 0.16);
        tipSeg.rotateX(0.54);
        tipSeg.translate(side * 0.062, 0.408, 0.024);
        hornParts.push(tipSeg);

        const plushBall = new THREE.IcosahedronGeometry(0.013, 0);
        plushBall.translate(side * 0.066, 0.424, 0.036);
        hornParts.push(plushBall);
      }
      const nonIdxHorns = hornParts.map((g) => (g.index ? g.toNonIndexed() : g));
      let totalHornV = 0;
      for (const g of nonIdxHorns) totalHornV += g.attributes.position.count;
      const hornPosArr = new Float32Array(totalHornV * 3);
      const hornNormArr = new Float32Array(totalHornV * 3);
      let hornOff = 0;
      for (const g of nonIdxHorns) {
        hornPosArr.set(g.attributes.position.array, hornOff);
        hornNormArr.set(g.attributes.normal.array, hornOff);
        hornOff += g.attributes.position.array.length;
        g.dispose();
      }
      for (const g of hornParts) g.dispose();
      const plushHornsGeo = new THREE.BufferGeometry();
      plushHornsGeo.setAttribute('position', new THREE.BufferAttribute(hornPosArr, 3));
      plushHornsGeo.setAttribute('normal', new THREE.BufferAttribute(hornNormArr, 3));
      const plushHornsMat = new THREE.MeshStandardMaterial({
        color: 0xe63946,
        roughness: 0.92,
        metalness: 0.0,
      });
      plushHornsInst = new THREE.InstancedMesh(plushHornsGeo, plushHornsMat, N_TEMP_SLEIGH);
      plushHornsInst.count = N_TEMP_SLEIGH;
      plushHornsInst.castShadow = true;
      plushHornsInst.receiveShadow = false;
      plushHornsInst.frustumCulled = false;
      for (let hi = 0; hi < N_TEMP_SLEIGH; hi++) plushHornsInst.setMatrixAt(hi, HIDDEN_MATRIX);
      plushHornsInst.instanceMatrix.needsUpdate = true;
    }
  }

  const group = new THREE.Group();
  group.add(
    skisInst,
    boardInst,
    stdBodyInst,
    aeroBodyInst,
    snbBodyInst,
    ...(ENABLE_PEDESTRIANS
      ? [
          pedBodyInst,
          sleighInst,
          flashBodyInst,
          flashBeamInst,
          sparkInst,
          ...(fireInst ? [fireInst] : []),
          ...(blastPlumeInst ? [blastPlumeInst, blastRingMesh, blastCoreMesh, scorchInst, blastLight] : []),
          ...(plushHornsInst ? [plushHornsInst] : []),
        ]
      : []),
    ghostSkisInst,
    ghostBoardInst,
    ghostStdBodyInst,
    ghostAeroBodyInst,
    ghostSnbBodyInst,
    summerBodyInst
  );
  const helpTextManager = createHelpTextManager(group);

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
  const stdAnimBuf = new Float32Array(stdCount * 4);
  const aeroAnimBuf = new Float32Array(aeroCount * 4);
  const snbAnimBuf = new Float32Array(snbCount * 4);
  const stdAnimAttr = new THREE.InstancedBufferAttribute(stdAnimBuf, 4);
  const aeroAnimAttr = new THREE.InstancedBufferAttribute(aeroAnimBuf, 4);
  const snbAnimAttr = new THREE.InstancedBufferAttribute(snbAnimBuf, 4);
  stdAnimAttr.setUsage(THREE.DynamicDrawUsage);
  aeroAnimAttr.setUsage(THREE.DynamicDrawUsage);
  snbAnimAttr.setUsage(THREE.DynamicDrawUsage);
  geos.stdBodyGeo.setAttribute('aAnim', stdAnimAttr);
  geos.aeroBodyGeo.setAttribute('aAnim', aeroAnimAttr);
  geos.snbBodyGeo.setAttribute('aAnim', snbAnimAttr);

  const skisAnimBuf = new Float32Array(Math.max(1, nSkiers) * 4);
  const boardAnimBuf = new Float32Array(Math.max(1, nBoarders) * 4);
  const skisAnimAttr = new THREE.InstancedBufferAttribute(skisAnimBuf, 4);
  const boardAnimAttr = new THREE.InstancedBufferAttribute(boardAnimBuf, 4);
  skisAnimAttr.setUsage(THREE.DynamicDrawUsage);
  boardAnimAttr.setUsage(THREE.DynamicDrawUsage);
  geos.skisGeo.setAttribute('aGearAnim', skisAnimAttr);
  geos.boardGeo.setAttribute('aGearAnim', boardAnimAttr);

  const liftQueues = liftSimData.map(() => []);
  const midQueues = liftSimData.map(() => []);
  const skiers = [];

  function fall(
    sk,
    {
      injury = 2.5,
      vx = 0,
      vz = 0,
      fallSide = 1,
      spinDir = 0,
      startAngle = 0,
      fromTbarFall = false,
      fromChairFall = false,
      tbarFallLiftId = -1,
      maxSlide = 6.5,
      lyingDur = 2.20,
      rightingDur = 0.65,
    } = {}
  ) {
    const injuryPct = Math.max(0, Math.min(100, Number(injury) || 0));
    sk.isInjured = !sk.isGhost && injuryPct > 0 && Math.random() * 100 < injuryPct;
    sk.helpDismissed = false;
    helpTextManager.hideForSkier(sk);
    sk.state = 'FALLING';
    sk.fallPhase = 'SLIDING';
    sk.fallPhaseT = 0;
    sk.fromTbarFall = fromTbarFall;
    sk.fromChairFall = fromChairFall;
    sk.tbarFallLiftId = tbarFallLiftId;
    sk.rejoiningRoute = false;
    sk.elevSwitchTimer = 0;
    sk.fallMaxSlide = maxSlide;
    sk.fallLyingDur = lyingDur;
    sk.fallRightingDur = rightingDur;
    sk.fallSide = fallSide;
    sk.fallVx = vx;
    sk.fallVz = vz;
    sk.fallSpinDir = spinDir;
    sk.fallStartAngle = startAngle;
    sk.fallLieAngle = startAngle;
    sk.squatAmt = 0;
    sk.standUpTimer = 0;
    sk.hasLastTrail = false;
    sk.hasLastGrade = false;
    sk.posInitialized = true;
  }

  const FALL_GROUP_COUNT = 3;
  const FALL_GROUP_STEP_SEC = 2.0;
  const FALL_CHECK_INTERVAL = FALL_GROUP_COUNT * FALL_GROUP_STEP_SEC;
  const fallHandler = (() => {
    const groups = Array.from({ length: FALL_GROUP_COUNT }, () => []);
    let nextGroupIdx = 0;
    let stepTimer = 0;
    return {
      subscribe(sk) {
        const gIdx = Math.floor(Math.random() * FALL_GROUP_COUNT);
        groups[gIdx].push(sk);
      },
      update(dt) {
        if (dt <= 0) return;
        stepTimer += dt;
        while (stepTimer >= FALL_GROUP_STEP_SEC) {
          stepTimer -= FALL_GROUP_STEP_SEC;
          const group = groups[nextGroupIdx];
          nextGroupIdx = (nextGroupIdx + 1) % FALL_GROUP_COUNT;
          for (let k = 0; k < group.length; k++) {
            const sk = group[k];
            if (
              sk.state !== 'SKIING' ||
              !sk.route ||
              !sk.posInitialized ||
              sk.rejoiningRoute ||
              sk.standUpTimer > 0 ||
              sk.resumeBlend > 0
            ) {
              continue;
            }
            const eligible = sk.isBaby
              ? sk.dist > 1.0 && sk.dist < sk.route.totalLen - 1.2 && sk.lastMoveSpd > 0.20
              : sk.lastHalfW > 0.32 &&
                sk.dist > 4.0 &&
                sk.dist < sk.route.totalLen - 12.0 &&
                sk.lastMoveSpd > 0.45;
            if (!eligible) continue;

            sampleTerrainNormal(sk.pos.x, sk.pos.z, sNormal);
            const slopeMag = Math.hypot(sNormal.x, sNormal.z);
            const steepFactor = sk.isBaby
              ? smoothstep(0.14, 0.42, slopeMag)
              : smoothstep(0.28, 0.47, slopeMag);
            const rate = 0.032 * steepFactor * sk.fallTrait;
            if (rate <= 0) continue;
            const pWindow = 1.0 - Math.exp(-rate * FALL_CHECK_INTERVAL);
            if (Math.random() < pWindow) {
              const fallSide = Math.abs(sk.roll) > 0.05 ? Math.sign(sk.roll) : Math.random() < 0.5 ? -1 : 1;
              const v0 = Math.max(sk.isBaby ? 0.25 : 0.45, sk.lastMoveSpd);
              fall(sk, {
                injury: sk.isBaby ? 0 : 2.5,
                vx: Math.sin(sk.moveYaw) * v0,
                vz: Math.cos(sk.moveYaw) * v0,
                fallSide,
                spinDir: (Math.random() < 0.5 ? -1 : 1) * (1.4 + Math.random() * 2.2),
                startAngle: sk.roll * 0.65,
              });
            }
          }
        }
      },
    };
  })();

  /**
   * Ensures the next T-bar boarding batch takes complementary Left+Right positions
   * whenever 2+ riders are in queue (with a controlled 10% solo chance), while a lone
   * rider randomly chooses Left/Right and pairs with a second arrival unless soloLocked.
   */
  function syncTbarBatch(ls, q) {
    if (ls.isChair) return;
    // Compact out any stale entry no longer in QUEUE state so q[0] can never stall
    let writeIdx = 0;
    for (let readIdx = 0; readIdx < q.length; readIdx++) {
      const entry = q[readIdx];
      if (entry && entry.state === 'QUEUE') {
        q[writeIdx++] = entry;
      }
    }
    if (writeIdx < q.length) q.length = writeIdx;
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
      const isSolo = q[0]?.isMedic && q[1]?.isMedic ? false : Math.floor(Math.random() * TBAR_SOLO_DENOM) === 0;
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

  const pickWeightedRoute = (pool) => {
    let totalW = 0;
    for (let k = 0; k < pool.length; k++) {
      const w = pool[k].weight;
      totalW += w > 0 ? w : 1;
    }
    let roll = Math.random() * totalW;
    for (let k = 0; k < pool.length; k++) {
      const w = pool[k].weight;
      roll -= w > 0 ? w : 1;
      if (roll <= 0) return pool[k];
    }
    return pool[pool.length - 1];
  };

  const pickRoute = (liftId, isSnowboarder = false, isGhost = false) => {
    if (liftId === 7) {
      // Південний baby lift (id 7): pick randomly across all child descent paths
      const l7Opts = routesByLift.get(7) || [];
      if (l7Opts.length > 0) return l7Opts[Math.floor(Math.random() * l7Opts.length)];
    }
    if (isGhost || liftId === 4) {
      const l4Opts = routesByLift.get(4) || [];
      if (l4Opts.length > 0) return l4Opts[Math.floor(Math.random() * l4Opts.length)];
    }
    const opts = (routesByLift.get(liftId) || []).filter(
      (r) => r.to_lift !== 4 && (r.to_mid_station || isLiftEnabled(r.to_lift))
    );
    if (opts.length === 0) return routesByLift.get(5)[0];
    const normalOpts = opts.filter((r) => !r.is_rare_connector);
    const rareOpts = opts.filter((r) => r.is_rare_connector);
    if (rareOpts.length > 0 && (normalOpts.length === 0 || Math.random() < 0.02)) {
      return rareOpts[Math.floor(Math.random() * rareOpts.length)];
    }
    const finalPool = normalOpts.length > 0 ? normalOpts : opts;
    if (liftId === 0) {
      const midOpt = finalPool.find((r) => r.to_mid_station);
      if (midOpt && Math.random() < 0.30) return midOpt;
      const nonMidPool = finalPool.filter((r) => !r.to_mid_station);
      if (nonMidPool.length > 0) return pickWeightedRoute(nonMidPool);
    }
    return pickWeightedRoute(finalPool);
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
    const up = ls.carriers.filter((c) => !c.isBroken && c.side === 'up' && c.baseU >= ls.boardU + 0.015 && c.baseU < ls.disembarkU - 0.015);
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

  const sRejoinHit = { route: null, segIdx: 0, dist: 0, pointX: 0, pointZ: 0, edgeDist: 0 };

  function randomizeRunLine(person) {
    person.laneBias = (Math.random() * 2 - 1) * 0.82;
    person.driftAmp = 0.18 + Math.random() * 0.24;
    person.driftFreq = 0.045 + Math.random() * 0.065;
    person.driftPhase = Math.random() * Math.PI * 2;
  }

  const tbarFallScheduler = createTbarFallScheduler({
    liftSimData,
    routesByLift,
    isLiftEnabled,
    sampleCableDistInto,
    sampleTerrainY,
    sampleTerrainNormal,
    startFallRetract,
    triggerLiftFallStop,
    randomizeRunLine,
    triggerFall: fall,
    clearRouteForHuts: (pts, lw, rw) =>
      applyRouteHouseClearance(pts, lw, rw, hutColliders, sampleTerrainY, {
        protectStart: 1,
        protectEnd: 1,
      }),
  });

  const l4Lift = liftSimData[4];
  const l4UpCarriers = l4Lift
    ? l4Lift.carriers.filter((c) => !c.isBroken && c.side === 'up' && c.baseU >= l4Lift.boardU + 0.015)
    : [];
  const l4SeedCarrier = l4UpCarriers.length > 0 ? l4UpCarriers[Math.floor(l4UpCarriers.length * 0.5)] : null;

  const l7Lift = getLiftById.get(7);
  const l7UpCarriers = l7Lift
    ? l7Lift.carriers.filter(
        (c) => c.side === 'up' && c.baseU >= l7Lift.boardU + 0.04 && c.baseU <= l7Lift.disembarkU - 0.08
      )
    : [];
  const l7SeedCarriers =
    l7UpCarriers.length >= 2
      ? [l7UpCarriers[Math.min(1, l7UpCarriers.length - 1)], l7UpCarriers[Math.min(3, l7UpCarriers.length - 1)]]
      : l7UpCarriers;
  const babyJacketPalette = [
    new THREE.Color('#f2b705'),
    new THREE.Color('#e21d24'),
    new THREE.Color('#239c88'),
    new THREE.Color('#ff5a1f'),
  ];
  const babyScales = [0.60, 0.67, 0.73, 0.80];

  for (let i = 0; i < N_PEOPLE; i++) {
    const isBaby = personIsBaby[i] === 1;
    const isGhost = personIsGhost[i] === 1;
    const role = personRoles[i];
    const isSnowboarder = role === 'snb';
    const isAero = role === 'aero';

    const swivelTrait = isSnowboarder
      ? 0.45 + Math.random() * 0.48
      : isAero
      ? 0.05 + Math.random() * 0.14
      : 0.10 + Math.random() * 0.88;

    const jCol = isBaby ? babyJacketPalette[(i - N_MAIN) % babyJacketPalette.length] : jacketPalette[i % jacketPalette.length];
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
    let fallTrait;
    if (isBaby) {
      // Південний baby lift (id 7): cautious kids with slightly lower desired speed
      desiredSpeed = 0.34 + Math.random() * 0.12;
      turnHold = 0.25 + Math.random() * 0.45;
      turnAgility = 0.72 + Math.random() * 0.25;
      traverseFreq = 0.75 + Math.random() * 0.35;
      maxTraverseRad = 0.72 + Math.random() * 0.16;
      skidFactor = 0.12 + Math.random() * 0.08;
      fallTrait = 10.0 * (0.75 + Math.random() * 0.50);
    } else if (isAero) {
      desiredSpeed = 1.65 + Math.random() * 0.42;
      turnHold = 0.05 + Math.random() * 0.25;
      turnAgility = 0.85 + Math.random() * 0.30;
      traverseFreq = 0.55 + Math.random() * 0.35;
      maxTraverseRad = 0.68 + Math.random() * 0.20;
      skidFactor = 0.03 + Math.random() * 0.04;
      fallTrait = isGhost ? 0 : 0.40 + Math.random() * 0.45;
    } else if (isSnowboarder) {
      desiredSpeed = 0.92 + (1 - swivelTrait) * 0.44 + Math.random() * 0.14;
      turnHold = 0.25 + Math.random() * 0.75;
      turnAgility = 0.58 + Math.random() * 0.36;
      traverseFreq = 0.48 + Math.random() * 0.34;
      maxTraverseRad = 1.10 + Math.random() * 0.16;
      skidFactor = 0.12 + Math.random() * 0.14;
      fallTrait = isGhost ? 0 : 0.65 + Math.random() * 1.05;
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
        fallTrait = isGhost ? 0 : 0.45 + Math.random() * 0.95;
      } else if (styleRoll < 0.70) {
        // Slow smooth carvers: gradual turn initiation, cleaner rail-like conversion to horizontal speed
        desiredSpeed = 0.88 + Math.random() * 0.52;
        turnHold = 0.05 + Math.random() * 0.35;
        turnAgility = 0.46 + Math.random() * 0.26;
        traverseFreq = 0.68 + Math.random() * 0.38;
        maxTraverseRad = 1.12 + Math.random() * 0.12;
        skidFactor = 0.06 + Math.random() * 0.08;
        fallTrait = isGhost ? 0 : 0.45 + Math.random() * 0.95;
      } else {
        // Long-traverse cruisers/noobs: hold long shallow-downhill traverses to bleed speed before turning
        desiredSpeed = 0.64 + Math.random() * 0.28;
        turnHold = 2.6 + Math.random() * 1.4;
        turnAgility = 0.55 + Math.random() * 0.30;
        traverseFreq = 0.38 + Math.random() * 0.24;
        maxTraverseRad = 1.25 + Math.random() * 0.10;
        skidFactor = 0.15 + Math.random() * 0.12;
        fallTrait = isGhost ? 0 : 0.80 + Math.random() * 1.10;
      }
    }

    const person = {
      id: i,
      role,
      isAero,
      isSnowboarder,
      isGhost,
      isBaby,
      scale: isBaby ? babyScales[(i - N_MAIN) % babyScales.length] : 1.0,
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
      fallTrait,
      fallPhase: '',
      fallPhaseT: 0,
      fallSide: 1,
      fallVx: 0,
      fallVz: 0,
      fallSpinDir: 0,
      fallStartAngle: 0,
      fallLieAngle: 0,
      squatAmt: 0,
      standUpTimer: 0,
      standUpDur: 1.15,
      propelPhase: Math.random() * Math.PI * 2,
      propelAmp: 0,
      propelActive: false,
      lastHalfW: 0.5,
      lastMoveSpd: 0,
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
      exitHoldPos: new THREE.Vector3(),
      exitTimer: 0,
      exitSeenReturn: false,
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
      hasLastTrailDir: false,
      lastTrailDirX: 0,
      lastTrailDirZ: 1,
      sprayAccum: Math.random(),
      rescueDispatched: false,
      rescueGearHidden: false,
    };
    initTbarSwayTraits(person);
    initChairHangFields(person);
    randomizeRunLine(person);

    const nLiftEnds = nL0Seed + nMidRouteSeed + nMidQueueSeed;
    const nTbarSeedEnd = nLiftEnds + Math.min(tbarInitialCarriers.length, isMobile ? 42 : 84);
    const nSlopeEnd = N_NORMAL - (isMobile ? 15 : 34);

    if (isBaby) {
      const bIdx = i - N_MAIN;
      if (bIdx < 2 && l7SeedCarriers.length > 0) {
        const car = l7SeedCarriers[Math.min(bIdx, l7SeedCarriers.length - 1)];
        person.state = 'RIDING';
        person.liftId = 7;
        person.carrier = car;
        person.slotOffset = BABY_SLOT_OFFSET;
        car.riders.push(person);
      } else {
        const rt = pickRoute(7);
        person.state = 'SKIING';
        person.liftId = 7;
        person.route = rt;
        person.dist = (bIdx === 2 ? 0.35 : 0.72) * rt.totalLen;
      }
    } else if (isGhost) {
      // Isolated Far West (L4) ghost ecosystem (2x reduced: 6 desktop / 3 mobile)
      const gIdx = i - N_NORMAL;
      const rideCount = isMobile ? 1 : 2;
      const slopeCount = isMobile ? 2 : 3;
      if (gIdx < rideCount && l4SeedCarrier) {
        person.state = 'RIDING';
        person.liftId = 4;
        person.carrier = l4SeedCarrier;
        person.slotOffset = gIdx === 0 ? -TBAR_SLOT_OFFSET : TBAR_SLOT_OFFSET;
        l4SeedCarrier.curLagU = TBAR_BASE_LAG_U;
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
      // Evenly spaced skiers on Chairlift L0 (Динамо-Тростян), skipping seats reserved for pedestrian groups
      const l0 = liftSimData[0];
      const allUpCars = l0.carriers.filter((c) => c.side === 'up');
      const upCars = allUpCars.filter((_, idx) => !pedReservedUpSet.has(idx));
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
      slot.car.curLagU = TBAR_BASE_LAG_U;
    } else if (i < nSlopeEnd) {
      // Spread evenly across active non-ghost slopes & lifts
      const allPool = [0, ...activeTbarIds];
      const srcLift = allPool[i % allPool.length];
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
    if (!person.isGhost && person.fallTrait > 0) {
      fallHandler.subscribe(person);
    }
  }

  for (const ls of liftSimData) {
    syncTbarBatch(ls, liftQueues[ls.id]);
  }
  const bugelLiftMask = new Uint8Array(liftSimData.length);
  for (let li = 0; li < liftSimData.length; li++) {
    const ls = liftSimData[li];
    if (!ls.isChair && !ls.isBabyLift && !ls.isGhost) {
      bugelLiftMask[li] = 1;
    }
  }
  const skierAvoidance = createSkierAvoidance(skiers.length, { bugelLiftMask });

  geos.stdBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(stdHelmetBuf, 3));
  geos.aeroBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(aeroHelmetBuf, 3));
  geos.snbBodyGeo.setAttribute('aHelmetColor', new THREE.InstancedBufferAttribute(snbHelmetBuf, 3));

  for (const inst of [skisInst, boardInst, stdBodyInst, aeroBodyInst, snbBodyInst]) {
    if (inst.instanceColor) inst.instanceColor.needsUpdate = true;
  }

  // --- Winter Pedestrians Setup (Chairlift 0 -> south of Center poles -> C1.7 ridge -> High West view & back) ---
  const pedestrians = [];
  let pedMainPath = null;
  let pedMainCumLens = null;
  let pedMainLen = 0;
  let pedViewPt = null;
  let radioTower = null;
  let radioTowerX = -93.182;
  let radioTowerZ = 50.14;
  let radioTowerY = 59.15;
  let radioTowerH = 5.0;
  let radioTowerBaseHalf = 0.34;
  let radioTowerPlatH = 5.0;
  let radioTowerTopY = 64.16;
  let radioTowerEntryPt = null;
  let towerBranchDist = 0;
  let chairDownStartPt = null;
  let chairDisPt = null;
  let pedSouthBypass = null;
  let pedDownQueuePt = null;
  let pedBotQueuePt = null;
  const shockColor = new THREE.Color(4.5, 6.0, 8.0);
  const shockColorAlt = new THREE.Color(2.2, 3.2, 4.5);

  function samplePolylineInto(pts, cumLens, totalLen, dist, outPos, outDir) {
    const d = Math.max(0, Math.min(totalLen, dist));
    let lo = 0;
    let hi = cumLens.length - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (cumLens[mid] <= d) lo = mid;
      else hi = mid;
    }
    const segLen = Math.max(1e-5, cumLens[hi] - cumLens[lo]);
    const t = Math.max(0, Math.min(1, (d - cumLens[lo]) / segLen));
    outPos.lerpVectors(pts[lo], pts[hi], t);
    outDir.subVectors(pts[hi], pts[lo]).normalize();
  }

  if (ENABLE_PEDESTRIANS) {
    const mkGroundPt = (wx, wz) => new THREE.Vector3(wx, sampleTerrainY(wx, wz), wz);
    chairDisPt = new THREE.Vector3(-72.27, sampleTerrainY(-72.27, 60.97), 60.97);
    if (chairLift) {
      sampleCableInto(chairLift.upCable, chairLift.disembarkU, chairDisPt, new THREE.Vector3());
      chairDisPt.y = sampleTerrainY(chairDisPt.x, chairDisPt.z);
    }
    pedSouthBypass = [
      mkGroundPt(-73.6, 61.7),
      mkGroundPt(-76.5, 62.9),
      mkGroundPt(-79.2, 62.9),
      mkGroundPt(-81.5, 61.5),
      mkGroundPt(-82.7, 58.9),
      mkGroundPt(-83.5, 56.4),
    ];
    const pedRidgeTail =
      c17RidgePts && c17RidgePts.length >= 17
        ? c17RidgePts.slice(3, 17).map((p) => mkGroundPt(p.x, p.z))
        : [
            mkGroundPt(-85.59, 53.76),
            mkGroundPt(-90.16, 51.49),
            mkGroundPt(-93.75, 51.00),
            mkGroundPt(-99.25, 46.75),
            mkGroundPt(-103.25, 35.50),
          ];
    // Viewpoint a few meters uphill from High West top exit (-104.66, 34.93)
    pedViewPt = mkGroundPt(-103.25, 35.50);
    pedMainPath = [chairDisPt.clone(), ...pedSouthBypass, ...pedRidgeTail];
    pedMainCumLens = [0];
    for (let pk = 1; pk < pedMainPath.length; pk++) {
      pedMainLen += pedMainPath[pk - 1].distanceTo(pedMainPath[pk]);
      pedMainCumLens.push(pedMainLen);
    }

    radioTower = landmarksData?.radio_tower || null;
    radioTowerX = radioTower ? radioTower.pos[0] : -93.182;
    radioTowerZ = radioTower ? radioTower.pos[2] : 50.14;
    radioTowerY = radioTower ? sampleTerrainY(radioTowerX, radioTowerZ) : 59.15;
    radioTowerH = radioTower?.height_u || 5.0;
    radioTowerBaseHalf = radioTower?.base_half_u || 0.34;
    radioTowerPlatH = radioTowerH;
    radioTowerTopY = radioTowerY + radioTowerPlatH + 0.01;
    radioTowerEntryPt = mkGroundPt(radioTowerX, radioTowerZ + radioTowerBaseHalf + 0.12);

    // Closest vertex on pedMainPath to the radio tower (where rare climbers branch off C1.7)
    towerBranchDist = pedMainLen * 0.5;
    let bestTowerD2 = Infinity;
    for (let pk = 0; pk < pedMainPath.length; pk++) {
      const p = pedMainPath[pk];
      const d2 = (p.x - radioTowerX) * (p.x - radioTowerX) + (p.z - radioTowerZ) * (p.z - radioTowerZ);
      if (d2 < bestTowerD2) {
        bestTowerD2 = d2;
        towerBranchDist = pedMainCumLens[pk];
      }
    }

    chairDownStartPt = chairLift ? chairLift.downCable.samples[0] : chairDisPt;
    pedDownQueuePt = mkGroundPt(chairDownStartPt.x - 0.16, chairDownStartPt.z + 0.12);
    const chairUpStartPt = chairLift ? chairLift.upCable.samples[0] : mkGroundPt(150.83, 128.04);
    pedBotQueuePt = mkGroundPt(chairUpStartPt.x, chairUpStartPt.z);

    // Ultra-low-cost static walked-snow ribbon along pedMainPath (Chairlift 0 -> High West, excluding tower spur)
    const routeSteps = Math.max(8, Math.ceil(pedMainLen / 0.45));
    const routeVertCount = (routeSteps + 1) * 3;
    const routePos = new Float32Array(routeVertCount * 3);
    const routeUv = new Float32Array(routeVertCount * 2);
    const routeIdx = new Uint16Array(routeSteps * 12);
    const rPt = new THREE.Vector3();
    const rDir = new THREE.Vector3();
    const routeHalfW = 0.34;
    for (let rk = 0; rk <= routeSteps; rk++) {
      const dist = (rk / routeSteps) * pedMainLen;
      samplePolylineInto(pedMainPath, pedMainCumLens, pedMainLen, dist, rPt, rDir);
      const rLen = Math.hypot(-rDir.z, rDir.x) || 1.0;
      const rx = (-rDir.z / rLen) * routeHalfW;
      const rz = (rDir.x / rLen) * routeHalfW;
      const lx = rPt.x - rx;
      const lz = rPt.z - rz;
      const rxp = rPt.x + rx;
      const rzp = rPt.z + rz;
      const vBase = rk * 3;
      routePos[vBase * 3] = lx;
      routePos[vBase * 3 + 1] = sampleTerrainY(lx, lz) + 0.014;
      routePos[vBase * 3 + 2] = lz;
      routePos[(vBase + 1) * 3] = rPt.x;
      routePos[(vBase + 1) * 3 + 1] = sampleTerrainY(rPt.x, rPt.z) + 0.016;
      routePos[(vBase + 1) * 3 + 2] = rPt.z;
      routePos[(vBase + 2) * 3] = rxp;
      routePos[(vBase + 2) * 3 + 1] = sampleTerrainY(rxp, rzp) + 0.014;
      routePos[(vBase + 2) * 3 + 2] = rzp;

      routeUv[vBase * 2] = 0.0;
      routeUv[vBase * 2 + 1] = dist;
      routeUv[(vBase + 1) * 2] = 0.5;
      routeUv[(vBase + 1) * 2 + 1] = dist;
      routeUv[(vBase + 2) * 2] = 1.0;
      routeUv[(vBase + 2) * 2 + 1] = dist;

      if (rk < routeSteps) {
        const iBase = rk * 12;
        const nBase = (rk + 1) * 3;
        routeIdx[iBase] = vBase;
        routeIdx[iBase + 1] = vBase + 1;
        routeIdx[iBase + 2] = nBase + 1;
        routeIdx[iBase + 3] = vBase;
        routeIdx[iBase + 4] = nBase + 1;
        routeIdx[iBase + 5] = nBase;
        routeIdx[iBase + 6] = vBase + 1;
        routeIdx[iBase + 7] = vBase + 2;
        routeIdx[iBase + 8] = nBase + 2;
        routeIdx[iBase + 9] = vBase + 1;
        routeIdx[iBase + 10] = nBase + 2;
        routeIdx[iBase + 11] = nBase + 1;
      }
    }
    const routeGeo = new THREE.BufferGeometry();
    routeGeo.setAttribute('position', new THREE.BufferAttribute(routePos, 3));
    routeGeo.setAttribute('uv', new THREE.BufferAttribute(routeUv, 2));
    routeGeo.setIndex(new THREE.BufferAttribute(routeIdx, 1));
    routeGeo.computeBoundingSphere();

    const routeMat = new THREE.ShaderMaterial({
      uniforms: THREE.UniformsUtils.merge([
        THREE.UniformsLib.fog,
        {
          uNight: flashNightUniform,
          uTotalLen: { value: pedMainLen },
        },
      ]),
      vertexShader: /* glsl */ `
        #include <fog_pars_vertex>
        varying vec2 vUv;
        void main() {
          vUv = uv;
          vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
          gl_Position = projectionMatrix * mvPosition;
          #include <fog_vertex>
        }
      `,
      fragmentShader: /* glsl */ `
        #include <fog_pars_fragment>
        uniform float uNight;
        uniform float uTotalLen;
        varying vec2 vUv;
        void main() {
          float u = vUv.x;
          float d = vUv.y;
          float endFade = smoothstep(0.0, 0.75, d) * smoothstep(uTotalLen, uTotalLen - 0.75, d);
          float edgeFade = smoothstep(0.0, 0.38, u) * smoothstep(1.0, 0.62, u);
          float centerBand = exp(-pow((u - 0.5) / 0.32, 2.0));

          float stepPhase = d * 11.0;
          float stepCell = fract(stepPhase) - 0.5;
          float side = step(0.5, fract(stepPhase * 0.5));
          float footU = mix(0.39, 0.61, side) + 0.04 * sin(d * 5.7);
          float du = (u - footU) / 0.075;
          float dv = stepCell / 0.34;
          float bootPrint = exp(-(du * du + dv * dv));

          float trample = 0.5 + 0.5 * sin(d * 2.7 + sin(u * 17.0)) * cos(u * 11.0 - d * 3.9);
          float track = edgeFade * endFade * clamp(centerBand * (0.46 + 0.28 * trample) + bootPrint * 0.36, 0.0, 1.0);
          if (track < 0.01) discard;

          vec3 snowShade = mix(vec3(0.76, 0.84, 0.94), vec3(0.46, 0.59, 0.76), track);
          snowShade *= mix(vec3(1.0), vec3(0.28, 0.35, 0.50), uNight);
          gl_FragColor = vec4(snowShade, track * 0.154);
          #include <fog_fragment>
        }
      `,
      fog: true,
      transparent: true,
      depthWrite: false,
      polygonOffset: true,
      polygonOffsetFactor: -2,
      polygonOffsetUnits: -2,
    });
    pedRouteMesh = new THREE.Mesh(routeGeo, routeMat);
    pedRouteMesh.renderOrder = 2;
    group.add(pedRouteMesh);

  const l0UpCars = chairLift ? chairLift.carriers.filter((c) => c.side === 'up') : [];
  const l0DownCars = chairLift ? chairLift.carriers.filter((c) => c.side === 'down') : [];
  const nPedUpSeed = pedUpSeatIdxList.length;
  const nPedDownSeed = pedDownSeatIdxList.length;
  // 1 climber spawned near the top (pi=0), plus 1 daredevil on lower chairlift seat 8 (pi=1)
  const daredevilSet = new Set(isMobile ? [0] : [0, 1]);
  const pedDullGrey = new THREE.Color(0x70747a);
  const pedTopPalette = [
    new THREE.Color('#181a20'),
    new THREE.Color('#1e2028'),
    new THREE.Color('#d9232a'),
    new THREE.Color('#1d63dc'),
    new THREE.Color('#239c88'),
    new THREE.Color('#e86a17'),
    new THREE.Color('#8b32b8'),
    new THREE.Color('#2a221b'),
  ];
  const tmpPedDir = new THREE.Vector3();

  for (let pi = 0; pi < N_PED; pi++) {
    const jCol = jacketPalette[(pi * 3 + 1) % jacketPalette.length].clone().lerp(pedDullGrey, 0.10);
    const hCol = pedTopPalette[pi % pedTopPalette.length];
    pedBodyInst.setColorAt(pi, jCol);
    pedHelmetBuf[pi * 3] = hCol.r;
    pedHelmetBuf[pi * 3 + 1] = hCol.g;
    pedHelmetBuf[pi * 3 + 2] = hCol.b;

    const isDaredevil = daredevilSet.has(pi);
    const ped = {
      id: skiers.length + pi,
      slot: pi,
      coatColor: jCol,
      isPedestrian: true,
      isAero: false,
      isSnowboarder: false,
      isGhost: false,
      isBaby: false,
      liftId: 0,
      carrier: null,
      prevU: 0,
      state: 'RIDE_UP',
      walkSpeed: 0.34 + Math.random() * 0.08,
      laneOffset: (Math.random() * 2 - 1) * 0.16,
      viewX: pedViewPt.x + (Math.random() * 2 - 1) * 0.42,
      viewZ: pedViewPt.z + (Math.random() * 2 - 1) * 0.42,
      pathDist: 0,
      climbFrac: 0,
      isDaredevil,
      willClimbTower: false,
      willElectrocute: false,
      electrocuteAt: 0,
      stateTimer: 0,
      getupPhaseT: 0,
      walkPhase: Math.random() * Math.PI * 2,
      walkAmp: 0,
      climbMix: 0,
      squatAmt: 0,
      fallLieAngle: 0,
      fallSide: 1,
      fallVx: 0,
      fallVy: 0,
      fallVz: 0,
      fallSpinDir: 0,
      scale: 1.0,
      sprayAccum: 0,
      skiPitch: 0,
      terrainRoll: 0,
      roll: 0,
      pos: new THREE.Vector3(),
      yaw: 0,
      wasVisible: true,
    };

    if (pi < pedSummitSeedCount) {
      // Spawn 1 climber halfway toward the radio tower from Chairlift 0 top exit
      ped.state = 'WALK_OUT';
      ped.willClimbTower = Boolean(radioTower);
      ped.pathDist = towerBranchDist * 0.5;
      samplePolylineInto(pedMainPath, pedMainCumLens, pedMainLen, ped.pathDist, ped.pos, tmpPedDir);
      ped.yaw = Math.atan2(tmpPedDir.x, tmpPedDir.z);
    } else if (pi < pedSummitSeedCount + nPedUpSeed && l0UpCars.length > 0) {
      const seatIdx = Math.min(l0UpCars.length - 1, Math.max(0, pedUpSeatIdxList[pi - pedSummitSeedCount]));
      const car = l0UpCars[seatIdx];
      ped.state = 'RIDE_UP';
      ped.carrier = car;
      ped.prevU = (car.baseU + chairLift.phase) % 1.0;
      car.riders.push(ped);
    } else if (pi < pedSummitSeedCount + nPedUpSeed + nPedDownSeed && l0DownCars.length > 0) {
      const seatIdx = Math.min(l0DownCars.length - 1, Math.max(0, pedDownSeatIdxList[pi - pedSummitSeedCount - nPedUpSeed]));
      const car = l0DownCars[seatIdx];
      ped.state = 'RIDE_DOWN';
      ped.carrier = car;
      ped.prevU = (car.baseU + chairLift.phase) % 1.0;
      car.riders.push(ped);
    } else if (ENABLE_CENTER_EXPERIMENT_SLEIGHER && pi - (pedSummitSeedCount + nPedUpSeed + nPedDownSeed) >= 2) {
      // Right-click summonable temp_slaigher pool (slots 2..6, all start idle until summoned)
      const expSlotIdx = pi - (pedSummitSeedCount + nPedUpSeed + nPedDownSeed);
      ped.isSleigher = true;
      ped.isCenterExpSleigher = true;
      ped.isSummonedExpSleigher = true;
      ped.isTempSleigher = true;
      ped.tempHornSlot = expSlotIdx - 2;
      ped.name = 'temp_slaigher';
      ped.sleighSlot = expSlotIdx;
      ped.scale = 0.78;
      ped.walkSpeed = 0.56;
      ped.sleighTurnSign = 1;
      ped.sleighVx = 0;
      ped.sleighVz = 0;
      ped.sleighSpeed = 0;
      ped.sleighTravelDist = 0;
      ped.sleighOnFire = false;
      ped.sleighFalling = false;
      ped.sleighTopX = -76.0;
      ped.sleighTopZ = 53.0;
      ped.sleighDirX = 0.69;
      ped.sleighDirZ = -0.73;
      ped.yaw = Math.atan2(ped.sleighDirX, ped.sleighDirZ);
      ped.state = 'SLEIGH_IDLE';
      ped.stateTimer = 0;
      ped.pos.set(0, -100, 0);
    } else {
      // Sleighers: start more to the south in the clearing, ride straight along arrow direction (-X, +Z), sharp 90-deg turn before downhill tumble
      const sIdx = pi - (pedSummitSeedCount + nPedUpSeed + nPedDownSeed);
      ped.isSleigher = true;
      ped.sleighSlot = sIdx;
      ped.scale = sIdx === 0 ? 0.75 : 0.79;
      ped.walkSpeed = 0.52 + sIdx * 0.045;
      ped.sleighTopX = -89.4 - sIdx * 0.6;
      ped.sleighTopZ = 52.4 + sIdx * 0.7;
      // 24 deg clockwise (top-down) from (-0.984, 0.179): aligned with local terrain slope toward open edge before (-95.21, 52.81) & (-95.75, 51.98)
      ped.sleighDirX = -0.970;
      ped.sleighDirZ = -0.242;
      ped.sleighRunDist = sIdx === 0 ? 4.2 : 3.25;
      ped.sleighTurnSign = sIdx === 0 ? -1 : 1;
      ped.sleighBaseYaw = Math.atan2(ped.sleighDirX, ped.sleighDirZ);
      ped.sleighTravelDist = 0;
      ped.sleighVx = 0;
      ped.sleighVz = 0;
      ped.sleighSpeed = 0;
      ped.sleighFalling = false;
      ped.state = 'SLEIGH_MOUNT';
      ped.stateTimer = 0.55;
      ped.pos.set(ped.sleighTopX, sampleTerrainY(ped.sleighTopX, ped.sleighTopZ), ped.sleighTopZ);
      ped.yaw = ped.sleighBaseYaw;
    }
    pedestrians.push(ped);
  }
  if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
  }
  const winterPeople = ENABLE_PEDESTRIANS ? [...skiers, ...pedestrians] : skiers;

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
  const sPropel = { accel: 0, microYaw: 0, microRoll: 0, microMoveYaw: 0 };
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
  const skierScale = new THREE.Vector3(1, 1, 1);
  const dummyMat = new THREE.Matrix4();
  const hornMatA = new THREE.Matrix4();
  const hornMatB = new THREE.Matrix4();
  const hornPivotMat = new THREE.Matrix4();
  const yUpVec = new THREE.Vector3(0, 1, 0);
  const xAxisVec = new THREE.Vector3(1, 0, 0);
  const zAxisVec = new THREE.Vector3(0, 0, 1);
  const slopeQuat = new THREE.Quaternion();
  const yawQuat = new THREE.Quaternion();
  const lieQuat = new THREE.Quaternion();
  const fallBaseQuat = new THREE.Quaternion();
  const fallPos = new THREE.Vector3();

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
      if (tangentYaw !== null && Number.isFinite(tangentYaw)) {
        sk.lastTrailDirX = Math.sin(tangentYaw);
        sk.lastTrailDirZ = Math.cos(tangentYaw);
        sk.hasLastTrailDir = true;
      } else {
        sk.hasLastTrailDir = false;
      }
      return;
    }
    const dx = sk.pos.x - sk.lastTrailPos.x;
    const dz = sk.pos.z - sk.lastTrailPos.z;
    const d2 = dx * dx + dz * dz;
    if (d2 < 0.025) return;

    if (d2 > 3.5 * 3.5) {
      sk.lastTrailPos.copy(sk.pos);
      sk.lastTrailWidth = baseWidth;
      sk.lastTrailSlip = 0;
      sk.lastTrailAlpha = 0;
      sk.lastTrailBirth = nowSec;
      sk.hasLastTrailEdge = false;
      if (tangentYaw !== null && Number.isFinite(tangentYaw)) {
        sk.lastTrailDirX = Math.sin(tangentYaw);
        sk.lastTrailDirZ = Math.cos(tangentYaw);
        sk.hasLastTrailDir = true;
      } else {
        sk.hasLastTrailDir = false;
      }
      return;
    }

    const len = Math.sqrt(d2);
    const invLen = 1 / len;
    const ux = dx * invLen;
    const uz = dz * invLen;

    let t1x = ux;
    let t1z = uz;
    if (tangentYaw !== null && Number.isFinite(tangentYaw)) {
      const tx = Math.sin(tangentYaw);
      const tz = Math.cos(tangentYaw);
      if (tx * ux + tz * uz > 0.35) {
        t1x = tx;
        t1z = tz;
      }
    }
    const t0x = sk.hasLastTrailDir ? sk.lastTrailDirX : ux;
    const t0z = sk.hasLastTrailDir ? sk.lastTrailDirZ : uz;
    const minCos = sk.hasLastTrailDir
      ? Math.min(t0x * t1x + t0z * t1z, t0x * ux + t0z * uz, t1x * ux + t1z * uz)
      : 1.0;

    // Straight glides (< 6 deg bend) stretch to ~0.34u, reallocating quads to curved turns
    if (minCos > 0.9945 && d2 < 0.115) return;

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

    const prevL = sk.hasLastTrailEdge ? sk.lastTrailLeft : null;
    const prevR = sk.hasLastTrailEdge ? sk.lastTrailRight : null;
    const added = trailsController.addTrailCurve
      ? trailsController.addTrailCurve(
          sk.lastTrailPos.x,
          sk.lastTrailPos.y,
          sk.lastTrailPos.z,
          t0x,
          t0z,
          sk.pos.x,
          sk.pos.y,
          sk.pos.z,
          t1x,
          t1z,
          sk.lastTrailWidth,
          dynWidth,
          sk.lastTrailAlpha,
          alpha,
          sk.lastTrailBirth,
          nowSec,
          sk.isSnowboarder,
          sk.lastTrailSlip,
          slipFactor,
          prevL,
          prevR,
          sk.lastTrailLeft,
          sk.lastTrailRight
        )
      : trailsController.addTrailSegment(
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
          prevL,
          prevR,
          sk.lastTrailLeft,
          sk.lastTrailRight,
          tangentYaw
        );
    sk.lastTrailPos.copy(sk.pos);
    sk.lastTrailWidth = dynWidth;
    sk.lastTrailSlip = slipFactor;
    sk.lastTrailAlpha = alpha;
    sk.lastTrailBirth = nowSec;
    sk.lastTrailDirX = t1x;
    sk.lastTrailDirZ = t1z;
    sk.hasLastTrailDir = true;
    sk.hasLastTrailEdge = Boolean(added);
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
    const baseTail = (sk.isSnowboarder ? 0.178 : 0.155) * sk.scale;
    const speedNorm = Math.min(1.6, speedAbs / 1.35);

    for (let k = 0; k < emitCount; k++) {
      const frac = (k + 0.5) / emitCount;
      const stepBack = speedAbs * dt * frac;
      const birthSec = elapsedSec - dt * frac;

      const tailDist = baseTail + Math.random() * 0.018 + stepBack;
      const latJitter = (sk.isSnowboarder
        ? (Math.random() - 0.5) * 0.075
        : ((k & 1) === 0 ? -0.034 : 0.034) + (Math.random() - 0.5) * 0.018) * sk.scale;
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

  function emitFallDust(sk, dt, elapsedSec, camPos, speed) {
    if (!sprayController || !camPos || sk.isGhost || speed <= 0.08) return;
    const dxC = sk.pos.x - camPos.x;
    const dyC = sk.pos.y - camPos.y;
    const dzC = sk.pos.z - camPos.z;
    if (dxC * dxC + dyC * dyC + dzC * dzC > sprayMaxDist2) return;

    const spdNorm = Math.min(1.6, speed / 0.95);
    sk.sprayAccum += dt * (45.0 + 135.0 * spdNorm);
    if (sk.sprayAccum > 14.0) sk.sprayAccum = 14.0;
    const emitCount = Math.floor(sk.sprayAccum);
    if (emitCount <= 0) return;
    sk.sprayAccum -= emitCount;

    const invSpd = 1.0 / Math.max(speed, 1e-4);
    const dirX = sk.fallVx * invSpd;
    const dirZ = sk.fallVz * invSpd;
    const perpX = -dirZ;
    const perpZ = dirX;

    for (let k = 0; k < emitCount; k++) {
      const frac = (k + 0.5) / emitCount;
      const birthSec = elapsedSec - dt * frac;
      const alongOff = (Math.random() - 0.5) * 0.28 * sk.scale - speed * dt * frac;
      const latOff = (Math.random() - 0.5) * 0.28 * sk.scale;
      const px = sk.pos.x + dirX * alongOff + perpX * latOff;
      const pz = sk.pos.z + dirZ * alongOff + perpZ * latOff;
      const py = sampleTerrainY(px, pz) + 0.025 + Math.random() * 0.03;

      const rearSpd = (0.12 + Math.random() * 0.22) * spdNorm;
      const latScat = (Math.random() - 0.5) * 0.28 * spdNorm;
      const vx = -dirX * rearSpd + perpX * latScat;
      const vy = 0.14 + Math.random() * 0.24;
      const vz = -dirZ * rearSpd + perpZ * latScat;

      const size = (0.055 + 0.055 * spdNorm) * sk.scale;
      const life = 0.55 + 0.55 * spdNorm;
      const alpha = Math.min(0.82, 0.36 + 0.42 * spdNorm);
      sprayController.emit(px, py, pz, vx, vy, vz, size, life, alpha, birthSec);
    }
  }

  let currentSeason = 'winter';
  let sparksActivePrev = false;
  let fireActivePrev = false;
  const fireHotColor = new THREE.Color(5.0, 2.2, 0.35);
  const fireOrangeColor = new THREE.Color(4.2, 0.85, 0.12);

  // Lightweight O(1) spatial hash + object collision for experimental Center sleigher only (0 cost when disabled/removed)
  const EXP_BOOM_DURATION = 4.2;
  let expBoomTimer = 0;
  let fireColorsBlastMode = false;
  const expBoomOrigin = new THREE.Vector3();
  const expBoomShards = [];
  const expBlastPlumes = [];
  let nextScorchIdx = 0;
  const blastPlumeColorHot = new THREE.Color(2.4, 0.22, 0.04);
  const blastPlumeColorCrimson = new THREE.Color(0.85, 0.06, 0.04);
  const blastPlumeColorAsh = new THREE.Color(0.11, 0.03, 0.03);
  const blastPlumeTmpColor = new THREE.Color();
  const pendingDustBurstPeds = [];
  let collideExpSleigher = null;
  let updateExpTumblingHouses = null;
  let summonSleigherAt = () => -1;
  let defocusTempSleigher = () => {};
  if (ENABLE_PEDESTRIANS && ENABLE_CENTER_EXPERIMENT_SLEIGHER) {
    const EXP_MIN_X = -180;
    const EXP_MIN_Z = -160;
    const EXP_CELL = 4.0;
    const EXP_COLS = 92;
    const EXP_ROWS = 82;
    let treeHead = null;
    let treeNext = null;
    if (treeObstacles && treeObstacles.length >= 3) {
      const nT = Math.floor(treeObstacles.length / 3);
      treeHead = new Int32Array(EXP_COLS * EXP_ROWS);
      treeHead.fill(-1);
      treeNext = new Int32Array(nT);
      for (let ti = 0; ti < nT; ti++) {
        const tx = treeObstacles[ti * 3];
        const tz = treeObstacles[ti * 3 + 1];
        const cx = Math.max(0, Math.min(EXP_COLS - 1, Math.floor((tx - EXP_MIN_X) / EXP_CELL)));
        const cz = Math.max(0, Math.min(EXP_ROWS - 1, Math.floor((tz - EXP_MIN_Z) / EXP_CELL)));
        const cell = cz * EXP_COLS + cx;
        treeNext[ti] = treeHead[cell];
        treeHead[cell] = ti;
      }
    }
    const expPylons = [];
    for (const ls of liftSimData) {
      for (const py of ls.pylons || []) {
        if (py.pos) expPylons.push({ x: py.pos[0], z: py.pos[2], r: py.is_station ? 0.34 : 0.20 });
      }
    }
    const expHuts = houses || [];
    const brokenHuts = new Set();
    const expTumblingHouses = [];
    const houseBoxGeo = new THREE.BoxGeometry(1, 1, 1);
    const houseWallMat = new THREE.MeshStandardMaterial({ color: 0x6b482e, roughness: 0.88, metalness: 0.04 });
    const houseRoofSnowMat = new THREE.MeshStandardMaterial({ color: 0xeef5fc, roughness: 0.90, metalness: 0.02 });
    const houseBoxMats = [houseWallMat, houseWallMat, houseRoofSnowMat, houseWallMat, houseWallMat, houseWallMat];
    const tmpHouseQuat = new THREE.Quaternion();
    const tmpHouseEuler = new THREE.Euler(0, 0, 0, 'YXZ');

    const spawnExpTumblingHouse = (h, ped, hitNx, hitNz) => {
      const L = h.length || 0.8;
      const H = h.height || 0.45;
      const W = h.width || 0.6;
      const mesh = new THREE.Mesh(houseBoxGeo, houseBoxMats);
      mesh.scale.set(L, H, W);
      mesh.castShadow = true;
      mesh.receiveShadow = true;
      const gy = sampleTerrainY(h.pos[0], h.pos[2]) + (h.groundOffset || 0);
      mesh.position.set(h.pos[0], gy + H * 0.5, h.pos[2]);
      mesh.rotation.order = 'YXZ';
      mesh.rotation.y = h.rotation || 0;
      mesh.updateMatrixWorld();
      group.add(mesh);

      sampleTerrainNormal(h.pos[0], h.pos[2], sNormal);
      const radius = 0.5 * Math.sqrt(L * L + H * H + W * W);
      const vx = ped.sleighVx * 0.68 - hitNx * 0.42 + sNormal.x * 0.55;
      const vz = ped.sleighVz * 0.68 - hitNz * 0.42 + sNormal.z * 0.55;
      const vy = 0.22 + Math.min(1.15, ped.sleighSpeed * 0.14);
      expTumblingHouses.push({
        mesh,
        L,
        H,
        W,
        radius,
        vx,
        vy,
        vz,
        wx: (-vz / Math.max(0.25, radius)) * 1.45,
        wy: (Math.random() - 0.5) * 2.2,
        wz: (vx / Math.max(0.25, radius)) * 1.45,
        dustAccum: 0,
        settled: false,
      });
    };

    updateExpTumblingHouses = (dt, elapsedSec, camPos) => {
      for (let hi = 0; hi < expTumblingHouses.length; hi++) {
        const hb = expTumblingHouses[hi];
        if (hb.settled) continue;
        const m = hb.mesh;
        hb.vy -= 0.981 * dt;
        m.position.x += hb.vx * dt;
        m.position.y += hb.vy * dt;
        m.position.z += hb.vz * dt;

        tmpHouseEuler.set(hb.wx * dt, hb.wy * dt, hb.wz * dt, 'YXZ');
        tmpHouseQuat.setFromEuler(tmpHouseEuler);
        m.quaternion.premultiply(tmpHouseQuat).normalize();
        m.updateMatrix();
        const e = m.matrix.elements;
        // Columns in Matrix4 are scaled by (L, H, W), so e[1], e[5], e[9] already include scale!
        const halfVert = 0.5 * (Math.abs(e[1]) + Math.abs(e[5]) + Math.abs(e[9]));
        const gy = sampleTerrainY(m.position.x, m.position.z);
        if (m.position.y <= gy + halfVert + 0.01) {
          m.position.y = gy + halfVert;
          if (hb.vy < -0.18) {
            hb.vy = -hb.vy * 0.26;
          } else {
            hb.vy = 0;
          }
          sampleTerrainNormal(m.position.x, m.position.z, sNormal);
          hb.vx += sNormal.x * 0.981 * dt;
          hb.vz += sNormal.z * 0.981 * dt;
          const groundDrag = Math.max(0, 1 - dt * 0.34);
          hb.vx *= groundDrag;
          hb.vz *= groundDrag;
          // Rolling torque matching terrain travel
          hb.wx += ((-hb.vz / Math.max(0.25, hb.radius)) * 1.6 - hb.wx) * Math.min(1, dt * 4.5);
          hb.wz += ((hb.vx / Math.max(0.25, hb.radius)) * 1.6 - hb.wz) * Math.min(1, dt * 4.5);
          hb.wy *= Math.max(0, 1 - dt * 1.8);
          const spd = Math.hypot(hb.vx, hb.vz);
          if (spd > 0.22 && sprayController && m.position.distanceToSquared(camPos) < 120 * 120) {
            hb.dustAccum += dt * (4 + spd * 8);
            while (hb.dustAccum >= 1) {
              hb.dustAccum -= 1;
              sprayController.emit(
                m.position.x + (Math.random() - 0.5) * hb.L * 0.7,
                gy + 0.04,
                m.position.z + (Math.random() - 0.5) * hb.W * 0.7,
                (Math.random() - 0.5) * 0.35,
                0.22 + Math.random() * 0.35,
                (Math.random() - 0.5) * 0.35,
                0.10 + Math.random() * 0.08,
                0.6 + Math.random() * 0.5,
                0.75,
                elapsedSec
              );
            }
          }
          if (spd < 0.04 && Math.abs(hb.vy) < 0.02 && Math.hypot(sNormal.x, sNormal.z) < 0.14) {
            hb.settled = true;
          }
        }
        if (Math.abs(m.position.x) > 190 || Math.abs(m.position.z) > 170) {
          hb.settled = true;
        }
      }
    };

    collideExpSleigher = (ped, elapsedSec, camPos) => {
      let hit = false;
      let hitKind = '';
      let hitTreeIdx = -1;
      let hitHouseIdx = -1;
      let hitPole = null;
      let hitNx = 0;
      let hitNz = 0;
      const px = ped.pos.x;
      const pz = ped.pos.z;

      // 1. Nearby trees via O(1) grid lookup
      if (treeHead && treeObstacles) {
        const cx0 = Math.max(0, Math.floor((px - EXP_MIN_X - 1.0) / EXP_CELL));
        const cx1 = Math.min(EXP_COLS - 1, Math.floor((px - EXP_MIN_X + 1.0) / EXP_CELL));
        const cz0 = Math.max(0, Math.floor((pz - EXP_MIN_Z - 1.0) / EXP_CELL));
        const cz1 = Math.min(EXP_ROWS - 1, Math.floor((pz - EXP_MIN_Z + 1.0) / EXP_CELL));
        for (let cz = cz0; cz <= cz1; cz++) {
          for (let cx = cx0; cx <= cx1; cx++) {
            let ti = treeHead[cz * EXP_COLS + cx];
            while (ti !== -1) {
              const tx = treeObstacles[ti * 3];
              const tz = treeObstacles[ti * 3 + 1];
              const tr = Math.max(0.14, treeObstacles[ti * 3 + 2] * 0.28) + 0.11;
              const dx = px - tx;
              const dz = pz - tz;
              const d2 = dx * dx + dz * dz;
              if (d2 < tr * tr && d2 > 1e-6) {
                const d = Math.sqrt(d2);
                hitNx = dx / d;
                hitNz = dz / d;
                ped.pos.x = tx + hitNx * tr;
                ped.pos.z = tz + hitNz * tr;
                hit = true;
                hitKind = 'tree';
                hitTreeIdx = ti;
                break;
              }
              ti = treeNext[ti];
            }
            if (hit) break;
          }
          if (hit) break;
        }
      }

      // 2. Lift pylons (turn pole black shader on contact)
      if (!hit) {
        for (let i = 0; i < expPylons.length; i++) {
          const p = expPylons[i];
          const dx = px - p.x;
          const dz = pz - p.z;
          const r = p.r + 0.11;
          const d2 = dx * dx + dz * dz;
          if (d2 < r * r && d2 > 1e-6) {
            const d = Math.sqrt(d2);
            hitNx = dx / d;
            hitNz = dz / d;
            ped.pos.x = p.x + hitNx * r;
            ped.pos.z = p.z + hitNz * r;
            hit = true;
            hitKind = 'pole';
            hitPole = p;
            break;
          }
        }
      }

      // 3. Huts / lodges (oriented box): remove house & launch tumbling physics house box instead of tumbling sleigher
      if (!hit) {
        for (let i = 0; i < expHuts.length; i++) {
          if (brokenHuts.has(i)) continue;
          const h = expHuts[i];
          const dx = px - h.pos[0];
          const dz = pz - h.pos[2];
          if (dx * dx + dz * dz > 4.0) continue;
          const cy = Math.cos(h.rotation || 0);
          const sy = Math.sin(h.rotation || 0);
          const lx = dx * cy - dz * sy;
          const lz = dx * sy + dz * cy;
          const hx = (h.length || 0.8) * 0.5 + 0.14;
          const hz = (h.width || 0.6) * 0.5 + 0.14;
          if (Math.abs(lx) < hx && Math.abs(lz) < hz) {
            const penX = hx - Math.abs(lx);
            const penZ = hz - Math.abs(lz);
            const lnx = penX < penZ ? (lx >= 0 ? 1 : -1) : 0;
            const lnz = penX < penZ ? 0 : (lz >= 0 ? 1 : -1);
            hitNx = lnx * cy + lnz * sy;
            hitNz = -lnx * sy + lnz * cy;
            const push = Math.min(penX, penZ) + 0.02;
            ped.pos.x += hitNx * push;
            ped.pos.z += hitNz * push;
            hit = true;
            hitKind = 'house';
            hitHouseIdx = i;
            break;
          }
        }
      }

      // 4. >= 180 km/h (5.0 u/s) person collision: annihilate BOTH sleigher and hit person
      if (!hit && ped.sleighSpeed >= 5.0) {
        for (let i = 0; i < winterPeople.length; i++) {
          const other = winterPeople[i];
          if (!other || other === ped) continue;
          if (
            other.state === 'ANNIHILATED' ||
            other.state === 'SLEIGH_ANNIHILATED' ||
            other.state === 'SLEIGH_VANISHED' ||
            other.state === 'SLEIGH_IDLE'
          ) {
            continue;
          }
          const dx = px - other.pos.x;
          const dz = pz - other.pos.z;
          const d2 = dx * dx + dz * dz;
          if (d2 < 0.30 * 0.30 && Math.abs(other.pos.y - ped.pos.y) < 0.45) {
            const d = Math.sqrt(Math.max(1e-6, d2));
            hitNx = dx / d;
            hitNz = dz / d;
            hit = true;
            hitKind = 'person';
            if (other.carrier && other.carrier.riders) {
              other.carrier.riders = other.carrier.riders.filter((r) => r !== other);
              other.carrier = null;
            }
            if (!other.isPedestrian) {
              const q = liftQueues[other.liftId];
              if (q) {
                const qi = q.indexOf(other);
                if (qi !== -1) q.splice(qi, 1);
              }
              other.state = 'ANNIHILATED';
            } else {
              other.state = 'SLEIGH_ANNIHILATED';
              other.sleighOnFire = false;
              pedBodyInst.setColorAt(other.slot, other.coatColor);
              if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
            }
            break;
          }
        }
      }

      if (!hit) return false;
      ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);

      // Side-effects per collided object type
      if (hitKind === 'tree' && hitTreeIdx >= 0) {
        expOpts?.onHitTree?.(hitTreeIdx);
      } else if (hitKind === 'pole' && hitPole) {
        expOpts?.onHitPole?.(hitPole.x, hitPole.z);
      } else if (hitKind === 'house' && hitHouseIdx >= 0 && ped.sleighSpeed >= 5.0) {
        // Only knock off the building at 180+ km/h (5.0 u/s)
        brokenHuts.add(hitHouseIdx);
        expOpts?.onHitHut?.(hitHouseIdx);
        spawnExpTumblingHouse(expHuts[hitHouseIdx], ped, hitNx, hitNz);
      }

      // >= 180 km/h (5.0 u/s): apocalyptic low-poly crimson blast + complete annihilation
      if (ped.sleighSpeed >= 5.0) {
        expBoomTimer = EXP_BOOM_DURATION;
        expBoomOrigin.copy(ped.pos);
        expBoomShards.length = 0;
        expBlastPlumes.length = 0;

        // Place permanent dark crater scar on terrain
        if (scorchInst) {
          sampleTerrainNormal(ped.pos.x, ped.pos.z, sNormal);
          slopeQuat.setFromUnitVectors(yUpVec, sNormal);
          yawQuat.setFromAxisAngle(yUpVec, Math.random() * Math.PI * 2);
          dummyQuat.copy(slopeQuat).multiply(yawQuat);
          sWaitPos.set(ped.pos.x, ped.pos.y + 0.03, ped.pos.z);
          const craterR = 1.9 + Math.random() * 0.7;
          dummyScale.set(craterR, 1, craterR);
          dummyMat.compose(sWaitPos, dummyQuat, dummyScale);
          scorchInst.setMatrixAt(nextScorchIdx % MAX_SCORCH, dummyMat);
          scorchInst.instanceMatrix.needsUpdate = true;
          nextScorchIdx++;
          dummyScale.set(1, 1, 1);
        }

        // Align expanding ground shockwave ring to mountain slope
        if (blastRingMesh && blastCoreMesh) {
          sampleTerrainNormal(ped.pos.x, ped.pos.z, sNormal);
          slopeQuat.setFromUnitVectors(yUpVec, sNormal);
          blastRingMesh.position.set(ped.pos.x, ped.pos.y + 0.08, ped.pos.z);
          blastRingMesh.quaternion.copy(slopeQuat);
          blastRingMesh.scale.set(0.3, 0.3, 0.3);
          blastRingMesh.visible = true;
          blastCoreMesh.position.set(ped.pos.x, ped.pos.y + 0.25, ped.pos.z);
          blastCoreMesh.scale.setScalar(0.5);
          blastCoreMesh.visible = true;
        }

        // Heavy flaming red/crimson debris arcs & meteoric sparks
        const nShards = MAX_FIRE;
        for (let si = 0; si < nShards; si++) {
          const ang = (si / nShards) * Math.PI * 2 + (Math.random() - 0.5) * 0.55;
          const isJet = si % 3 === 0;
          const horiz = isJet ? 0.8 + Math.random() * 2.4 : 2.2 + Math.random() * 4.8;
          const vy = isJet ? 4.5 + Math.random() * 4.2 : 2.0 + Math.random() * 3.8;
          expBoomShards.push({
            x: ped.pos.x,
            y: ped.pos.y + 0.14,
            z: ped.pos.z,
            vx: Math.cos(ang) * horiz + ped.sleighVx * 0.18,
            vy,
            vz: Math.sin(ang) * horiz + ped.sleighVz * 0.18,
            rx: Math.random() * 6,
            ry: Math.random() * 6,
            scale: 1.3 + Math.random() * 2.1,
          });
          if (fireInst) {
            fireInst.setColorAt(
              si,
              si % 4 === 0
                ? new THREE.Color(7.2, 0.45, 0.06)
                : si % 2 === 0
                  ? new THREE.Color(5.8, 0.12, 0.04)
                  : new THREE.Color(4.5, 0.85, 0.08)
            );
          }
        }
        if (fireInst && fireInst.instanceColor) {
          fireInst.instanceColor.needsUpdate = true;
          fireColorsBlastMode = true;
        }

        // Volcanic mushroom cloud (rising stem + towering dark-red/charcoal canopy)
        for (let pi2 = 0; pi2 < MAX_BLAST_PLUME; pi2++) {
          const isStem = pi2 < 10;
          const a = Math.random() * Math.PI * 2;
          const spread = isStem ? 0.15 + Math.random() * 0.45 : 0.75 + Math.random() * 1.95;
          expBlastPlumes.push({
            x: ped.pos.x + Math.cos(a) * spread * 0.25,
            y: ped.pos.y + (isStem ? 0.15 : 0.45),
            z: ped.pos.z + Math.sin(a) * spread * 0.25,
            vx: Math.cos(a) * spread * (isStem ? 0.4 : 1.05),
            vy: isStem ? 1.5 + Math.random() * 1.9 : 2.1 + Math.random() * 1.8,
            vz: Math.sin(a) * spread * (isStem ? 0.4 : 1.05),
            baseScale: isStem ? 1.1 + Math.random() * 0.9 : 1.7 + Math.random() * 1.7,
            seed: Math.random() * 6.28,
            heatBias: isStem ? 0.65 : Math.random() * 0.55,
          });
        }

        // Violent radial snow-dust & shockwave plume around impact
        emitFallDust(ped, 0.42, elapsedSec, camPos, 8.5);
        if (sprayController && ped.pos.distanceToSquared(camPos) < 150 * 150) {
          for (let ri = 0; ri < 20; ri++) {
            const ra = (ri / 20) * Math.PI * 2 + (Math.random() - 0.5) * 0.2;
            const rSpd = 1.2 + Math.random() * 1.8;
            sprayController.emit(
              ped.pos.x + Math.cos(ra) * 0.25,
              ped.pos.y + 0.12,
              ped.pos.z + Math.sin(ra) * 0.25,
              Math.cos(ra) * rSpd,
              0.35 + Math.random() * 0.95,
              Math.sin(ra) * rSpd,
              0.24 + Math.random() * 0.16,
              1.4 + Math.random() * 0.8,
              0.9,
              elapsedSec
            );
          }
        }

        ped.sleighOnFire = false;
        ped.sleighVx = 0;
        ped.sleighVz = 0;
        ped.sleighSpeed = 0;
        ped.state = 'SLEIGH_ANNIHILATED';
        pedBodyInst.setColorAt(ped.slot, ped.coatColor);
        if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
        return true;
      }

      // < 180 km/h: cloud of snow dust + tumble
      const vn = ped.sleighVx * hitNx + ped.sleighVz * hitNz;
      if (vn < 0) {
        ped.sleighVx -= 1.45 * vn * hitNx;
        ped.sleighVz -= 1.45 * vn * hitNz;
      }
      ped.sleighVx *= 0.62;
      ped.sleighVz *= 0.62;
      ped.sleighSpeed = Math.hypot(ped.sleighVx, ped.sleighVz);
      emitFallDust(ped, 0.08, elapsedSec, camPos, Math.max(0.8, ped.sleighSpeed * 2.0));
      if (ped.sleighSpeed >= 0.45 && ped.state !== 'SLEIGH_STOP') {
        ped.state = 'SLEIGH_STOP';
        ped.sleighFalling = true;
        ped.stateTimer = 2.15;
        ped.fallLieAngle = 0;
        ped.roll = 0;
      }
      return true;
    };

    let nextSummonIdx = 0;
    summonSleigherAt = (wx, wz) => {
      const pool = pedestrians.filter((p) => p.isSummonedExpSleigher);
      if (pool.length === 0) return -1;
      let ped =
        pool.find((p) => p.state === 'SLEIGH_IDLE') ||
        pool.find((p) => p.state === 'SLEIGH_VANISHED' || p.state === 'SLEIGH_ANNIHILATED');
      if (!ped) {
        ped = pool[nextSummonIdx % pool.length];
        nextSummonIdx++;
      }
      const gy = sampleTerrainY(wx, wz);
      sampleTerrainNormal(wx, wz, sNormal);
      const nLen = Math.hypot(sNormal.x, sNormal.z);
      const dx = nLen > 0.04 ? sNormal.x / nLen : 0.69;
      const dz = nLen > 0.04 ? sNormal.z / nLen : -0.73;

      ped.sleighTopX = wx;
      ped.sleighTopZ = wz;
      ped.pos.set(wx, gy, wz);
      ped.sleighDirX = dx;
      ped.sleighDirZ = dz;
      ped.yaw = Math.atan2(dx, dz);
      ped.sleighVx = 0;
      ped.sleighVz = 0;
      ped.sleighSpeed = 0;
      ped.sleighTravelDist = 0;
      ped.sleighOnFire = false;
      ped.sleighFalling = false;
      ped.roll = 0;
      ped.fallLieAngle = 0;
      ped.state = 'SLEIGH_MOUNT';
      ped.stateTimer = 0.50;
      pedBodyInst.setColorAt(ped.slot, ped.coatColor);
      if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
      return ped.id;
    };

    defocusTempSleigher = (skierId) => {
      const ped = winterPeople[skierId];
      if (!ped || !ped.isTempSleigher) return;
      if (ped.state === 'SLEIGH_IDLE' || ped.state === 'SLEIGH_VANISHED' || ped.state === 'SLEIGH_ANNIHILATED') {
        return;
      }
      pendingDustBurstPeds.push(ped);
      ped.sleighOnFire = false;
      ped.sleighVx = 0;
      ped.sleighVz = 0;
      ped.sleighSpeed = 0;
      ped.state = 'SLEIGH_VANISHED';
      pedBodyInst.setColorAt(ped.slot, ped.coatColor);
      if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
    };
  }
  let nightGlowLevel = 0.0;
  const pedBodyScale = new THREE.Vector3(0.80, 1.0, 0.80);
  const flashBodyOffset = new THREE.Vector3();
  const flashBodyQuat = new THREE.Quaternion();
  const flashEuler = new THREE.Euler();

  function setNightGlow(emissive) {
    if (!ENABLE_PEDESTRIANS) return;
    // windowEmissive is 0.30-0.95 during daytime and 1.25-2.75 at dusk/night
    nightGlowLevel = THREE.MathUtils.clamp(((emissive || 0) - 1.25) / 1.25, 0, 1);
    flashNightUniform.value = nightGlowLevel;
    const showNightFlash = currentSeason !== 'summer' && nightGlowLevel > 0.05;
    flashBodyInst.visible = showNightFlash;
    flashBeamInst.visible = showNightFlash;
  }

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
    helpTextManager.setSummer(isSummer);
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
    if (ENABLE_PEDESTRIANS) {
      pedBodyInst.visible = !isSummer;
      sparkInst.visible = !isSummer;
      if (fireInst) fireInst.visible = !isSummer;
      if (sleighInst) sleighInst.visible = !isSummer;
      if (pedRouteMesh) pedRouteMesh.visible = !isSummer;
      flashBodyInst.visible = !isSummer && nightGlowLevel > 0.05;
      flashBeamInst.visible = !isSummer && nightGlowLevel > 0.05;
    }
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
      if (ENABLE_PEDESTRIANS) {
        for (let i = 0; i < pedestrians.length; i++) {
          pedestrians[i].wasVisible = false;
        }
      }
    }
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

  const writeGearMatrix = (sk, mat, hangAmp = 0, hangPhase = 0, flush = false) => {
    if (sk.isGhost) {
      if (sk.isSnowboarder) {
        ghostBoardInst.setMatrixAt(sk.gearSlot, mat);
        if (flush) ghostBoardInst.instanceMatrix.needsUpdate = true;
        else ghostBoardsDirty = true;
      } else {
        ghostSkisInst.setMatrixAt(sk.gearSlot, mat);
        if (flush) ghostSkisInst.instanceMatrix.needsUpdate = true;
        else ghostSkisDirty = true;
      }
      return;
    }
    const g4 = sk.gearSlot * 4;
    if (sk.isSnowboarder) {
      boardInst.setMatrixAt(sk.gearSlot, mat);
      boardAnimBuf[g4] = hangPhase;
      boardAnimBuf[g4 + 1] = hangAmp;
      boardAnimBuf[g4 + 2] = 1;
      boardAnimBuf[g4 + 3] = 0;
      if (flush) {
        boardInst.instanceMatrix.needsUpdate = true;
        boardAnimAttr.needsUpdate = true;
      } else {
        boardsDirty = true;
      }
    } else {
      skisInst.setMatrixAt(sk.gearSlot, mat);
      skisAnimBuf[g4] = hangPhase;
      skisAnimBuf[g4 + 1] = hangAmp;
      skisAnimBuf[g4 + 2] = 0;
      skisAnimBuf[g4 + 3] = 0;
      if (flush) {
        skisInst.instanceMatrix.needsUpdate = true;
        skisAnimAttr.needsUpdate = true;
      } else {
        skisDirty = true;
      }
    }
  };

  const writeBodyMatrix = (sk, mat, isSitVal, squatVal = 0, hangAmp = 0, hangPhase = 0, flush = false) => {
    if (sk.isGhost) {
      if (sk.role === 'snb') {
        ghostSnbBodyInst.setMatrixAt(sk.modelSlot, mat);
        if (flush) ghostSnbBodyInst.instanceMatrix.needsUpdate = true;
        else ghostSnbDirty = true;
      } else if (sk.role === 'aero') {
        ghostAeroBodyInst.setMatrixAt(sk.modelSlot, mat);
        if (flush) ghostAeroBodyInst.instanceMatrix.needsUpdate = true;
        else ghostAeroDirty = true;
      } else {
        ghostStdBodyInst.setMatrixAt(sk.modelSlot, mat);
        if (flush) ghostStdBodyInst.instanceMatrix.needsUpdate = true;
        else ghostStdDirty = true;
      }
      return;
    }
    const animW = isSitVal > 0 ? isSitVal : -squatVal;
    const a4 = sk.modelSlot * 4;
    if (sk.role === 'snb') {
      snbBodyInst.setMatrixAt(sk.modelSlot, mat);
      snbAnimBuf[a4] = hangAmp > 0 ? hangPhase : sk.propelPhase;
      snbAnimBuf[a4 + 1] = hangAmp > 0 ? hangAmp : sk.propelAmp;
      snbAnimBuf[a4 + 2] = hangAmp > 0 ? 2 : 1;
      snbAnimBuf[a4 + 3] = animW;
      if (flush) {
        snbBodyInst.instanceMatrix.needsUpdate = true;
        snbAnimAttr.needsUpdate = true;
      } else {
        snbDirty = true;
      }
    } else if (sk.role === 'aero') {
      aeroBodyInst.setMatrixAt(sk.modelSlot, mat);
      aeroAnimBuf[a4] = hangAmp > 0 ? hangPhase : sk.propelPhase;
      aeroAnimBuf[a4 + 1] = hangAmp > 0 ? hangAmp : sk.propelAmp;
      aeroAnimBuf[a4 + 2] = hangAmp > 0 ? 2 : 0;
      aeroAnimBuf[a4 + 3] = animW;
      if (flush) {
        aeroBodyInst.instanceMatrix.needsUpdate = true;
        aeroAnimAttr.needsUpdate = true;
      } else {
        aeroDirty = true;
      }
    } else {
      stdBodyInst.setMatrixAt(sk.modelSlot, mat);
      stdAnimBuf[a4] = hangAmp > 0 ? hangPhase : sk.propelPhase;
      stdAnimBuf[a4 + 1] = hangAmp > 0 ? hangAmp : sk.propelAmp;
      stdAnimBuf[a4 + 2] = hangAmp > 0 ? 2 : 0;
      stdAnimBuf[a4 + 3] = animW;
      if (flush) {
        stdBodyInst.instanceMatrix.needsUpdate = true;
        stdAnimAttr.needsUpdate = true;
      } else {
        stdDirty = true;
      }
    }
  };

  const hideSkierVisuals = (sk, flush = false) => {
    writeGearMatrix(sk, HIDDEN_MATRIX, 0, 0, flush);
    writeBodyMatrix(sk, HIDDEN_MATRIX, 0, 0, 0, 0, flush);
    helpTextManager.hideForSkier(sk);
  };

  const sQueueInfo = { targetYaw: 0, inBatch: false };

  function computeTbarQueueSlotInto(ls, q, sk, outPos, outInfo) {
    const qIdx = Math.max(0, q.indexOf(sk));
    const botPt = ls.upCable.samples[0];
    sUpDir.subVectors(ls.upCable.samples[1], botPt).normalize();
    sRight.set(-sUpDir.z, 0, sUpDir.x).normalize();

    let targetYaw = Math.atan2(sUpDir.x, sUpDir.z);
    const batchIdx = ls.isChair || ls.isBabyLift ? -1 : ls.tbarBatch.riders.indexOf(sk);
    if (ls.isChair) {
      outPos
        .copy(botPt)
        .addScaledVector(sUpDir, -0.35 - qIdx * 0.22)
        .addScaledVector(sRight, qIdx % 2 === 0 ? -0.07 : 0.07);
    } else if (ls.isBabyLift) {
      if (qIdx === 0) {
        outPos
          .copy(botPt)
          .addScaledVector(sUpDir, ls.boardOffsetU)
          .addScaledVector(sRight, BABY_SLOT_OFFSET);
      } else {
        const sUpOff = ls.boardOffsetU - 0.08 - (qIdx - 1) * 0.16;
        const sRightOff = 0.38 + (qIdx - 1) * 0.22;
        outPos
          .copy(botPt)
          .addScaledVector(sUpDir, sUpOff)
          .addScaledVector(sRight, sRightOff);
        targetYaw = Math.atan2(sUpDir.x * 0.75 - sRight.x * 0.66, sUpDir.z * 0.75 - sRight.z * 0.66);
      }
    } else if (batchIdx >= 0) {
      // Active boarding gate: next 1 or 2 people straddling upCable (botPt) in complementary slots
      outPos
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
        outPos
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
        outPos
          .copy(botPt)
          .addScaledVector(sUpDir, sUpOff)
          .addScaledVector(sRight, sRightOff);
        targetYaw =
          row === 0
            ? Math.atan2(sUpDir.x * 0.55 + sRight.x * 0.84, sUpDir.z * 0.55 + sRight.z * 0.84)
            : Math.atan2(sUpDir.x * 0.22 + sRight.x * 0.97, sUpDir.z * 0.22 + sRight.z * 0.97);
      } else if (ls.id === 8) {
        // Center-2 green lift: 2-wide queue on the South (-sRight) flank reached around behind the station house
        const qRawX = sUpDir.x * 0.68 + sRight.x * 0.73;
        const qRawZ = sUpDir.z * 0.68 + sRight.z * 0.73;
        const qLen = Math.hypot(qRawX, qRawZ) || 1.0;
        const qFwdX = qRawX / qLen;
        const qFwdZ = qRawZ / qLen;
        const qSideX = -qFwdZ;
        const qSideZ = qFwdX;
        const row = Math.floor(qi / 2);
        const col = qi % 2;
        const sideOff = col === 0 ? 0.16 : -0.16;
        const backDist = 0.50 + row * 0.36;
        outPos.copy(botPt).addScaledVector(sUpDir, ls.boardOffsetU);
        outPos.x += -qFwdX * backDist + qSideX * sideOff;
        outPos.z += -qFwdZ * backDist + qSideZ * sideOff;
        targetYaw = Math.atan2(qFwdX, qFwdZ);
      } else if (ls.id === 6) {
        // High West: keep waiting rows centered in the alley between above_high_west and below_high_west huts
        const row = Math.floor(qi / 2);
        const col = qi % 2;
        const sRightOff = 0.52 + row * 0.25;
        const sUpOff = ls.boardOffsetU - 0.16 - row * 0.08 + (col === 0 ? 0.09 : -0.09);
        outPos
          .copy(botPt)
          .addScaledVector(sUpDir, sUpOff)
          .addScaledVector(sRight, sRightOff);
        targetYaw = Math.atan2(
          sUpDir.x * 0.88 - sRight.x * 0.48,
          sUpDir.z * 0.88 - sRight.z * 0.48
        );
      } else {
        const isNorth = ls.id === 5;
        const approachSign = isNorth ? -1 : 1;
        const gapOffset = isNorth ? 0.68 : 0.52;
        const row = Math.floor(qi / 2);
        const col = qi % 2;
        const sRightOff = approachSign * (gapOffset + row * 0.24);
        const sUpOff = ls.boardOffsetU + (col === 0 ? 0.09 : -0.09) - row * 0.025;
        outPos
          .copy(botPt)
          .addScaledVector(sUpDir, sUpOff)
          .addScaledVector(sRight, sRightOff);
        targetYaw = Math.atan2(
          sUpDir.x * 0.88 - approachSign * sRight.x * 0.48,
          sUpDir.z * 0.88 - approachSign * sRight.z * 0.48
        );
      }
    }
    if (outInfo) {
      outInfo.targetYaw = targetYaw;
      outInfo.inBatch = batchIdx >= 0;
    }
    return targetYaw;
  }

  function updateSkiers(dt, elapsedSec = 0, camPos = null, culler = null, forceVisibleId = -1, updateVisuals = true) {
    if (currentSeason === 'summer') {
      if (updateVisuals) updateSummerRiders(culler, forceVisibleId);
      return;
    }

    skierAvoidance.update(skiers, camPos, dt);

    skisDirty = false;
    boardsDirty = false;
    stdDirty = false;
    aeroDirty = false;
    snbDirty = false;
    ghostSkisDirty = false;
    ghostBoardsDirty = false;
    ghostStdDirty = false;
    ghostAeroDirty = false;
    ghostSnbDirty = false;

    for (const ls of liftSimData) {
      for (const car of ls.carriers) {
        car.isOccupied = false;
        car.isGuiding = false;
      }
    }

    function releaseTbarSkierToSkiing(sk, ls, { fromStop = false } = {}) {
      if (sk.isMedic) {
        sk.carrier = null;
        sk.state = 'MEDIC_DISEMBARKED';
        return;
      }
      sk.carrier = null;
      sk.state = 'SKIING';
      sk.route = pickRoute(sk.isGhost ? 4 : ls.id, sk.isSnowboarder, sk.isGhost);
      sk.centerDecided = false;
      sk.dist = 0;
      sk.segIdx = 0;
      sk.slalomPhase = Math.random() * Math.PI * 2;
      sk.carvePhase = Math.random() * Math.PI * 2;
      sk.carveEffort = 0;
      sk.pauseCooldown = 10 + Math.random() * 20;
      sk.squatAmt = 0;
      sk.standUpTimer = 0;
      sk.fallLieAngle = 0;
      sk.hasLastTrail = false;
      sk.hasLastGrade = false;
      sk.tbarSwayLat = 0;
      sk.tbarSwayVelLat = 0;
      sk.tbarSwayBlend = 0;
      sk.fromTbarFall = false;
      sk.rejoiningRoute = false;
      sk.tbarFallLiftId = -1;
      randomizeRunLine(sk);
      sk.moveYaw = sk.yaw;
      sk.posInitialized = true;
      sk.resumeBlend = 0.9;
      if (fromStop) {
        sk.curSpeed = sk.desiredSpeed * 0.24;
        sk.accelStart = 0.18;
        sk.accelDuration = 1.6;
        sk.accelTimer = 1.6;
      } else {
        sk.curSpeed = sk.desiredSpeed * 0.55;
        sk.accelStart = 0.45;
        sk.accelDuration = 1.4;
        sk.accelTimer = 1.0;
      }
    }

    // 1. Pair waiting skiers & snowboarders onto passing empty uphill carriers
    for (const ls of liftSimData) {
      if (!ls.active || ls.speedU < 0.05) continue;
      const q = liftQueues[ls.id];
      const mq = midQueues[ls.id];
      const midU = ls.midCableU;
      if (q.length === 0 && mq.length === 0) continue;

      for (const car of ls.carriers) {
        if (car.isBroken || car.side !== 'up' || car.riders.length > 0 || car.guideRider) continue;
        const u = getCarrierPoseInto(ls, car, sCarPos, sCarDir);
        const boardWin = Math.min(
          0.08,
          (ls.isChair ? 0.85 : ls.isBabyLift ? 0.35 : 0.28) / Math.max(1, ls.upCable.totalLen)
        );
        if (q.length > 0 && (ls.isChair ? u < 0.045 : u >= ls.boardU && u <= ls.boardU + boardWin)) {
          if (ls.isChair) {
            const sk = q.shift();
            sk.state = 'RIDING';
            sk.liftId = ls.id;
            sk.carrier = car;
            sk.slotOffset = 0.0;
            sk.chairHang = false;
            sk.posInitialized = false;
            sk.hasLastTrail = false;
            sk.queueSnap = false;
            car.riders.push(sk);
          } else if (ls.isBabyLift) {
            const headSk = q[0];
            getTbarGatePosInto(ls, BABY_SLOT_OFFSET, sWaitPos);
            const dist0 = Math.hypot(headSk.pos.x - sWaitPos.x, headSk.pos.z - sWaitPos.z);
            if (headSk.queueSnap || dist0 < 0.12) {
              const sk = q.shift();
              sk.state = 'RIDING';
              sk.liftId = ls.id;
              sk.carrier = car;
              sk.slotOffset = BABY_SLOT_OFFSET;
              sk.posInitialized = false;
              sk.hasLastTrail = false;
              sk.queueSnap = false;
              car.riders.push(sk);
            }
          } else {
            syncTbarBatch(ls, q);
            if (ls.tbarBatch.riders.length > 0) {
              const r0 = ls.tbarBatch.riders[0];
              getTbarGatePosInto(ls, ls.tbarBatch.slots[0], sWaitPos);
              const dist0 = Math.hypot(r0.pos.x - sWaitPos.x, r0.pos.z - sWaitPos.z);
              const r0Ready = r0.queueSnap || dist0 < 0.12;
              if (r0Ready) {
                let count = 1;
                if (ls.tbarBatch.riders.length === 2 && q.length >= 2) {
                  const r1 = ls.tbarBatch.riders[1];
                  getTbarGatePosInto(ls, ls.tbarBatch.slots[1], sWaitPos);
                  const dist1 = Math.hypot(r1.pos.x - sWaitPos.x, r1.pos.z - sWaitPos.z);
                  const r1Ready = r1.queueSnap || dist1 < 0.16;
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
                  resetTbarSwayOnBoard(sk);
                  car.riders.push(sk);
                }
                car.curLagU = 0;
                car.anim = null;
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
            maybeStartMidStationChairHang(sk, ls);
            car.riders.push(sk);
          }
        }
        if (q.length === 0 && mq.length === 0) break;
      }
    }

    // 1b. Update occupied T-bar / baby-lift carrier lag and synchronized disembark
    for (const ls of liftSimData) {
      if (!ls.active || ls.isChair || !ls.isClosedLoop) continue;
      const upLen = ls.upCable.totalLen;
      const disembarkS = upLen - ls.disembarkOffsetU;
      for (const car of ls.carriers) {
        if (car.riders.length === 0) continue;
        getCarrierPoseInto(ls, car, sCarPos, sCarDir);
        if (ls.isBabyLift) {
          car.riderS = car.loopS;
          if (car.side !== 'up' || car.loopS >= disembarkS) {
            const hLen = Math.hypot(sCarDir.x, sCarDir.z) || 1.0;
            const dirHx = sCarDir.x / hLen;
            const dirHz = sCarDir.z / hLen;
            const rx = -dirHz;
            const rz = dirHx;
            const riderYaw = Math.atan2(dirHx, dirHz);
            for (let ri = 0; ri < car.riders.length; ri++) {
              const rsk = car.riders[ri];
              if (!rsk.wasVisible || !rsk.posInitialized) {
                const px = sCarPos.x + rx * BABY_SLOT_OFFSET + dirHx * 0.035;
                const pz = sCarPos.z + rz * BABY_SLOT_OFFSET + dirHz * 0.035;
                rsk.pos.set(px, sampleTerrainY(px, pz) + 0.010, pz);
                rsk.yaw = riderYaw;
                rsk.bodyYaw = riderYaw;
              }
              releaseTbarSkierToSkiing(rsk, ls);
              rsk.curSpeed = rsk.desiredSpeed * 0.65;
            }
            car.riders.length = 0;
          }
          continue;
        }
        const sCarUp = car.side === 'up' || car.side === 'top_turn' ? car.loopS : upLen + ls.topArcLen;
        const boardFrac = smoothstep(ls.boardU, ls.boardU + 0.032, sCarUp / Math.max(1e-4, upLen));

        let targetLag = TBAR_BASE_LAG_U;
        if (ls.speedU > 0.01) {
          for (let iter = 0; iter < 2; iter++) {
            sampleCableDistInto(ls.upCable, Math.max(0, sCarUp - targetLag), sRiderPos, sRiderDir);
            const hLen = Math.hypot(sRiderDir.x, sRiderDir.z) || 1.0;
            const bx = sRiderPos.x - (sRiderDir.x / hLen) * 0.055;
            const bz = sRiderPos.z - (sRiderDir.z / hLen) * 0.055;
            const by = sampleTerrainY(bx, bz) + 0.19;
            const dy = sCarPos.y - by;
            const dh = Math.hypot(sCarPos.x - bx, sCarPos.z - bz);
            if (dy > dh * TBAR_MAX_ROPE_TAN) {
              const denom = Math.max(0.25, hLen - Math.max(0, sRiderDir.y) / TBAR_MAX_ROPE_TAN);
              targetLag = Math.min(TBAR_MAX_LAG_U, targetLag + (dy / TBAR_MAX_ROPE_TAN - dh) / denom);
            }
          }
          targetLag = (targetLag + (ls.fallStop?.jolt || 0) * 0.035) * boardFrac;
          car.curLagU += (targetLag - car.curLagU) * Math.min(1, dt * 5.0);
          car.riderS = Math.max(0, Math.min(upLen, sCarUp - car.curLagU));
        }
        const sRider = car.riderS;

        if (sRider >= disembarkS || car.side === 'down' || car.side === 'bot_turn') {
          sampleCableDistInto(ls.upCable, Math.min(sRider, disembarkS), sRiderPos, sRiderDir);
          const hLen = Math.hypot(sRiderDir.x, sRiderDir.z) || 1.0;
          const dirHx = sRiderDir.x / hLen;
          const dirHz = sRiderDir.z / hLen;
          const rx = -dirHz;
          const rz = dirHx;
          const riderYaw = Math.atan2(dirHx, dirHz);

          for (let ri = 0; ri < car.riders.length; ri++) {
            const rsk = car.riders[ri];
            if (!rsk.wasVisible || !rsk.posInitialized) {
              const px = sRiderPos.x + rx * rsk.slotOffset;
              const pz = sRiderPos.z + rz * rsk.slotOffset;
              rsk.pos.set(px, sampleTerrainY(px, pz) + 0.016, pz);
              rsk.yaw = riderYaw;
              rsk.bodyYaw = riderYaw;
            }
          }

          const barX = sRiderPos.x - dirHx * 0.055;
          const barZ = sRiderPos.z - dirHz * 0.055;
          const barGroundY = sampleTerrainY(barX, barZ);
          sWaitPos.set(barX, barGroundY + 0.19, barZ);

          if (ls.exitRamp) {
            for (let ri = 0; ri < car.riders.length; ri++) {
              releaseTbarSkierToSkiing(car.riders[ri], ls);
            }
            car.riders.length = 0;
            startRampThrow(ls, car, sWaitPos, riderYaw);
          } else {
            let guideRider = car.riders[0];
            if (car.riders.length > 1) {
              const r0 = car.riders[0];
              const r1 = car.riders[1];
              if (Boolean(r0.isMedic) !== Boolean(r1.isMedic)) {
                guideRider = r0.isMedic ? r1 : r0;
              } else {
                guideRider = ls.isReversed
                  ? r1.slotOffset > r0.slotOffset
                    ? r1
                    : r0
                  : r1.slotOffset < r0.slotOffset
                  ? r1
                  : r0;
              }
            }
            for (let ri = 0; ri < car.riders.length; ri++) {
              const rsk = car.riders[ri];
              if (rsk !== guideRider) {
                releaseTbarSkierToSkiing(rsk, ls);
              }
            }
            guideRider.state = 'EXIT_GUIDE';
            guideRider.carrier = car;
            guideRider.exitTimer = 0;
            guideRider.exitSeenReturn = car.side === 'down';
            guideRider.hasLastTrail = false;
            const upSideSign = ls.isReversed ? -1 : 1;
            const holdLat = -upSideSign * (ls.crossHalf + 0.04);
            const hx = sRiderPos.x + rx * holdLat;
            const hz = sRiderPos.z + rz * holdLat;
            guideRider.exitHoldPos.set(hx, sampleTerrainY(hx, hz) + 0.016, hz);
            car.guideRider = guideRider;
            car.riders.length = 0;
          }
        }
      }
    }

    fallHandler.update(dt);
    tbarFallScheduler.update(dt);

    // 2. Advance every person
    for (let i = 0; i < skiers.length; i++) {
      const sk = skiers[i];
      if (sk.state === 'ANNIHILATED' || sk.state === 'EVACUATED') {
        if (sk.wasVisible) {
          hideSkierVisuals(sk);
          sk.wasVisible = false;
        }
        continue;
      }
      if (sk.state === 'RESCUED') {
        decaySkierPropulsion(sk, dt);
        helpTextManager.hideForSkier(sk);
        continue;
      }
      if (sk.state !== 'SKIING') decaySkierPropulsion(sk, dt);
      const forceVis = sk.id === forceVisibleId;
      let inVisual = true;
      let bodyYOff = 0;
      let gearYaw = sk.yaw;
      let isSitting = 0;
      let useChairBodyPos = false;
      let hangAmp = 0;
      let gearHangAmp = 0;
      let hangPhase = 0;

      if (sk.state === 'QUEUE') {
        const ls = liftSimData[sk.liftId];
        const q = liftQueues[sk.liftId];
        if (!ls.isBabyLift) syncTbarBatch(ls, q);
        computeTbarQueueSlotInto(ls, q, sk, sWaitPos, sQueueInfo);
        const targetYaw = sQueueInfo.targetYaw;
        const inBatch = sQueueInfo.inBatch;

        const dxQ = sWaitPos.x - sk.pos.x;
        const dzQ = sWaitPos.z - sk.pos.z;
        const distQ = Math.hypot(dxQ, dzQ);
        if (sk.queueSnap) {
          sk.pos.copy(sWaitPos);
          sk.yaw = targetYaw;
          sk.queueSnap = false;
        } else if (ls.isChair) {
          if (distQ < 0.012) {
            sk.pos.copy(sWaitPos);
            sk.yaw = targetYaw;
          } else {
            const stepAlpha = Math.min(1, dt * 6.0);
            sk.pos.lerp(sWaitPos, stepAlpha);
            sk.yaw = lerpAngle(sk.yaw, targetYaw, stepAlpha);
          }
        } else {
          const arriveEps = 0.035;
          if (distQ > arriveEps) {
            const walkSpeed = ls.isBabyLift
              ? 0.65
              : inBatch
                ? ls.id === 8
                  ? 1.65
                  : 1.45
                : ls.id === 8
                  ? 1.45
                  : 1.15;
            const step = Math.min(distQ, dt * walkSpeed);
            const prevQX = sk.pos.x;
            const prevQZ = sk.pos.z;
            stepTowardClearOfHuts(sk.pos, sWaitPos.x, sWaitPos.z, step, hutColliders);
            const movedX = sk.pos.x - prevQX;
            const movedZ = sk.pos.z - prevQZ;
            const moveYaw = movedX * movedX + movedZ * movedZ > 1e-8 ? Math.atan2(movedX, movedZ) : Math.atan2(dxQ, dzQ);
            sk.yaw = lerpAngle(sk.yaw, moveYaw, Math.min(1, dt * 14.0));
          } else {
            sk.pos.x = sWaitPos.x;
            sk.pos.z = sWaitPos.z;
            sk.yaw = lerpAngle(sk.yaw, targetYaw, Math.min(1, dt * 16.0));
          }
        }
        sk.bodyYaw = sk.yaw;
        sk.roll = 0;
        sk.hasLastTrail = false;
        inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.2);
        if (inVisual) {
          sampleSkiSurface(sk.pos.x, sk.pos.z, sk.yaw);
          sk.pos.y = sSkiSurf.y - (1 - sk.scale) * 0.010;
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
        if (!car) {
          releaseTbarSkierToSkiing(sk, ls);
          continue;
        }

        if (ls.isChair) {
          const uCable = getCarrierPoseInto(ls, car, sCarPos, sCarDir);
          if (sk.chairHang) {
            sk.chairHangTimer -= dt;
            sk.chairHangElapsed += dt;
            if (sk.chairHangTimer <= 0 || uCable >= ls.disembarkU - 0.02) {
              startChairFallFromHang(sk, ls, car, sCarPos, sCarDir, sampleTerrainY);
              continue;
            }
            inVisual = forceVis || !culler || culler.isInForestView(sCarPos, 2.5);
            if (!inVisual) {
              sk.pos.copy(sCarPos);
              sk.hasLastTrail = false;
            } else {
              const chairYaw = Math.atan2(sCarDir.x, sCarDir.z);
              const dirHx = Math.sin(chairYaw);
              const dirHz = Math.cos(chairYaw);
              const seatGearX = sCarPos.x + dirHx * 0.072;
              const seatGearY = sCarPos.y - 0.635;
              const seatGearZ = sCarPos.z + dirHz * 0.072;
              const seatBodyX = sCarPos.x;
              const seatBodyY = sCarPos.y - 0.688;
              const seatBodyZ = sCarPos.z;
              const hangX = sCarPos.x + dirHx * 0.060;
              const hangY = sCarPos.y - 0.574 - 0.374 * sk.scale;
              const hangZ = sCarPos.z + dirHz * 0.060;

              sk.yaw = chairYaw;
              sk.bodyYaw = chairYaw;
              sk.roll = 0;
              sk.hasLastTrail = false;

              if (sk.chairHangElapsed < sk.chairHangDelay) {
                isSitting = 1;
                useChairBodyPos = true;
                hangAmp = 0;
                gearHangAmp = 0;
                gearYaw = sk.isSnowboarder ? chairYaw + Math.PI * 0.47 : chairYaw;
                sk.skiPitch = sk.isSnowboarder ? 0.05 : 0.18;
                sk.terrainRoll = sk.isSnowboarder ? 0.22 : 0;
                sk.pos.set(seatGearX, seatGearY, seatGearZ);
                sChairBodyPos.set(seatBodyX, seatBodyY, seatBodyZ);
              } else {
                const slipElapsed = sk.chairHangElapsed - sk.chairHangDelay;
                const slipT = Math.min(1, slipElapsed / Math.max(0.05, sk.chairSlipDur || 0.45));
                hangPhase = slipElapsed * 6.8 + sk.chairHangPhase;
                if (slipT < 1) {
                  const dropP = slipT * slipT;
                  isSitting = 1 - smoothstep(0, 0.55, slipT);
                  useChairBodyPos = true;
                  hangAmp = smoothstep(0.15, 0.95, slipT);
                  gearHangAmp = smoothstep(0.35, 1.0, slipT);
                  gearYaw = sk.isSnowboarder ? lerpAngle(chairYaw + Math.PI * 0.47, chairYaw, slipT) : chairYaw;
                  const fade = 1 - slipT;
                  sk.skiPitch = (sk.isSnowboarder ? 0.05 : 0.18) * fade;
                  sk.terrainRoll = (sk.isSnowboarder ? 0.22 : 0) * fade;
                  sk.pos.set(
                    seatGearX + (hangX - seatGearX) * dropP,
                    seatGearY + (hangY - seatGearY) * dropP,
                    seatGearZ + (hangZ - seatGearZ) * dropP
                  );
                  sChairBodyPos.set(
                    seatBodyX + (hangX - seatBodyX) * dropP,
                    seatBodyY + (hangY - seatBodyY) * dropP,
                    seatBodyZ + (hangZ - seatBodyZ) * dropP
                  );
                } else {
                  isSitting = 0;
                  useChairBodyPos = false;
                  hangAmp = 1.0;
                  gearHangAmp = 1.0;
                  gearYaw = chairYaw;
                  sk.skiPitch = 0;
                  sk.terrainRoll = 0;
                  sk.pos.set(hangX, hangY, hangZ);
                }
              }
              sk.posInitialized = true;
            }
          } else if (uCable > ls.disembarkU) {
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
            sk.curSpeed = sk.desiredSpeed * 0.25;
            sk.pauseCooldown = 10 + Math.random() * 20;
            sk.squatAmt = 0;
            sk.standUpTimer = 0;
            sk.fallLieAngle = 0;
            sk.hasLastTrail = false;
            sk.hasLastGrade = false;
            randomizeRunLine(sk);
            sk.pos.set(sCarPos.x, sampleTerrainY(sCarPos.x, sCarPos.z), sCarPos.z);
            sk.moveYaw = Math.atan2(sCarDir.x, sCarDir.z);
            sk.yaw = sk.moveYaw;
            sk.bodyYaw = sk.moveYaw;
            sk.posInitialized = true;
            sk.accelStart = 0.25;
            sk.accelDuration = 1.8;
            sk.accelTimer = 1.8;
            sk.resumeBlend = 0.85;
            inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.2);
          } else {
            inVisual = forceVis || !culler || culler.isInForestView(sCarPos, 2.5);
            if (!inVisual) {
              sk.pos.copy(sCarPos);
              sk.hasLastTrail = false;
            } else {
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
            }
          }
        } else if (ls.isBabyLift) {
          getCarrierPoseInto(ls, car, sCarPos, sCarDir);
          inVisual = forceVis || !culler || culler.isInVisualView(sCarPos, 1.8);
          if (!inVisual) {
            sk.pos.copy(sCarPos);
            sk.hasLastTrail = false;
          } else {
            const hLen = Math.hypot(sCarDir.x, sCarDir.z) || 1.0;
            const dirHx = sCarDir.x / hLen;
            const dirHz = sCarDir.z / hLen;
            const rx = -dirHz;
            const rz = dirHx;

            const px = sCarPos.x + rx * BABY_SLOT_OFFSET + dirHx * 0.035;
            const pz = sCarPos.z + rz * BABY_SLOT_OFFSET + dirHz * 0.035;
            sk.yaw = Math.atan2(dirHx, dirHz);
            sk.bodyYaw = sk.yaw;
            sampleSkiSurface(px, pz, sk.yaw);
            sk.pos.set(px, sSkiSurf.y - (1 - sk.scale) * 0.010, pz);
            sk.skiPitch = sSkiSurf.pitch;
            sk.terrainRoll = sSkiSurf.terrainRoll;
            sk.roll = 0;

            if (!car.isOccupied) {
              car.barPos.set(px - dirHx * 0.035, sk.pos.y + 0.16 * sk.scale, pz - dirHz * 0.035);
              car.barYaw = sk.yaw;
              car.isOccupied = true;
            }
          }
        } else {
          updateTbarRiderSway(sk, ls, car, dt);
          sampleCableDistInto(ls.upCable, car.riderS, sRiderPos, sRiderDir);
          inVisual = forceVis || !culler || culler.isInVisualView(sRiderPos, 1.8);
          if (!inVisual) {
            sk.pos.copy(sRiderPos);
            sk.hasLastTrail = false;
          } else {
            const hLen = Math.hypot(sRiderDir.x, sRiderDir.z) || 1.0;
            const dirHx = sRiderDir.x / hLen;
            const dirHz = sRiderDir.z / hLen;
            const rx = -dirHz;
            const rz = dirHx;

            const latOff = sk.slotOffset + sk.tbarSwayLat;
            const px = sRiderPos.x + rx * latOff;
            const pz = sRiderPos.z + rz * latOff;
            const swayYaw = ls.speedU > 0.05 ? THREE.MathUtils.clamp(sk.tbarSwayVelLat * 1.15, -0.28, 0.28) : 0;
            sk.yaw = wrapAngle(Math.atan2(dirHx, dirHz) + swayYaw);
            sk.bodyYaw = sk.yaw;
            sampleSkiSurface(px, pz, sk.yaw);
            sk.pos.set(px, sSkiSurf.y, pz);
            sk.skiPitch = sSkiSurf.pitch;
            sk.terrainRoll = sSkiSurf.terrainRoll;
            sk.roll = ls.speedU > 0.05 ? THREE.MathUtils.clamp(-sk.tbarSwayVelLat * 0.45, -0.16, 0.16) : 0;
            sk.posInitialized = true;

            if (!car.isOccupied) {
              let barLat = 0;
              if (car.riders.length === 1) {
                barLat = car.riders[0].tbarSwayLat * 0.85;
              } else if (car.riders.length >= 2) {
                const r0 = car.riders[0];
                const r1 = car.riders[1];
                barLat = 0.5 * (r0.slotOffset + r0.tbarSwayLat + r1.slotOffset + r1.tbarSwayLat);
              }
              const barX = sRiderPos.x - dirHx * 0.055 + rx * barLat;
              const barZ = sRiderPos.z - dirHz * 0.055 + rz * barLat;
              const barGroundY = sampleTerrainY(barX, barZ);
              car.barPos.set(barX, barGroundY + 0.19, barZ);
              car.barYaw = Math.atan2(dirHx, dirHz);
              car.isOccupied = true;
            }
          }
        }
      } else if (sk.state === 'EXIT_GUIDE') {
        const ls = liftSimData[sk.liftId];
        const car = sk.carrier;
        if (!ls || !ls.active || !car || car.guideRider !== sk) {
          releaseTbarSkierToSkiing(sk, ls || liftSimData[1], { fromStop: true });
          continue;
        }

        if (ls.speedU > 0.05) sk.exitTimer += dt;
        getCarrierPoseInto(ls, car, sCarPos, sCarDir);

        const moveAlpha = Math.min(1, dt * 3.8);
        sk.pos.x += (sk.exitHoldPos.x - sk.pos.x) * moveAlpha;
        sk.pos.z += (sk.exitHoldPos.z - sk.pos.z) * moveAlpha;

        if (car.side === 'down') sk.exitSeenReturn = true;
        const downDist = car.side === 'down' ? car.segU * ls.downCable.totalLen : 0;

        const toCarYaw = Math.atan2(sCarPos.x - sk.pos.x, sCarPos.z - sk.pos.z);
        sk.yaw = lerpAngle(sk.yaw, toCarYaw, Math.min(1, dt * 4.5));
        sk.bodyYaw = lerpAngle(sk.bodyYaw, toCarYaw, Math.min(1, dt * 7.0));
        sk.hasLastTrail = false;

        inVisual = forceVis || !culler || culler.isInVisualView(sCarPos, 2.2);
        if (inVisual) {
          sampleSkiSurface(sk.pos.x, sk.pos.z, sk.yaw);
          sk.pos.y = sSkiSurf.y;
          sk.skiPitch = sSkiSurf.pitch;
          sk.terrainRoll = sSkiSurf.terrainRoll;
          sk.roll = 0;
        } else {
          sk.pos.y = sampleTerrainY(sk.pos.x, sk.pos.z) + 0.016;
        }

        const returnFrac = car.side === 'down' ? Math.min(1, downDist / Math.max(0.2, ls.disembarkOffsetU)) : 0;
        const handX = sk.pos.x + Math.sin(sk.bodyYaw) * 0.085;
        const handZ = sk.pos.z + Math.cos(sk.bodyYaw) * 0.085;
        const handY = sk.pos.y + 0.23 + returnFrac * 0.06;
        const hdx = sCarPos.x - handX;
        const hdy = sCarPos.y - handY;
        const hdz = sCarPos.z - handZ;
        const hLen3 = Math.max(0.15, Math.hypot(hdx, hdy, hdz));
        const ux = hdx / hLen3;
        const uy = hdy / hLen3;
        const uz = hdz / hLen3;
        const bx = handX - ux * 0.14;
        const bz = handZ - uz * 0.14;
        const by = Math.max(handY - uy * 0.14, sampleTerrainY(bx, bz) + 0.05);
        car.barPos.set(bx, by, bz);
        car.barYaw = Math.atan2(hdx, hdz);
        car.isOccupied = true;
        car.isGuiding = true;

        const shouldRelease =
          (car.side === 'down' && downDist >= ls.disembarkOffsetU - 0.18) ||
          (sk.exitSeenReturn && car.side !== 'down') ||
          car.side === 'bot_turn' ||
          sk.exitTimer > 6.0;
        if (shouldRelease) {
          startGuideRetract(car, car.barPos, car.barYaw);
          car.guideRider = null;
          car.isOccupied = false;
          car.isGuiding = false;
          releaseTbarSkierToSkiing(sk, ls, { fromStop: true });
          continue;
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
        const avX = skierAvoidance.pushX[i];
        const avZ = skierAvoidance.pushZ[i];
        if (avX !== 0 || avZ !== 0) {
          sk.pos.x += avX;
          sk.pos.z += avZ;
          pushOutOfHuts(sk.pos);
        }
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
            if (updateVisuals && culler) culler.stats.skiersTrailOnly++;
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
      } else if (sk.state === 'FALLING') {
        const rt = sk.route;
        if (!rt) {
          sk.state = 'SKIING';
          sk.fallPhase = '';
          sk.fallLieAngle = 0;
          sk.squatAmt = 0;
          continue;
        }
        sk.fallPhaseT += dt;
        sampleTerrainNormal(sk.pos.x, sk.pos.z, sNormal);

        if (sk.fallPhase === 'SLIDING') {
          const tipT = smoothstep(0, 0.28, sk.fallPhaseT);
          sk.fallLieAngle = THREE.MathUtils.lerp(sk.fallStartAngle, sk.fallSide * 1.48, tipT);

          const gPull = sk.fromTbarFall ? 1.45 : 2.55;
          sk.fallVx += sNormal.x * gPull * dt;
          sk.fallVz += sNormal.z * gPull * dt;
          const spd = Math.hypot(sk.fallVx, sk.fallVz);
          const extraStopBrake = sk.fromTbarFall
            ? sk.fallPhaseT > 0.32
              ? (sk.fallPhaseT - 0.32) * 3.8
              : 0
            : sk.fallPhaseT > 4.2
              ? (sk.fallPhaseT - 4.2) * 1.4
              : 0;
          const decel = (1.38 + 0.34 * spd + extraStopBrake) * dt;
          if (spd <= decel || spd < 0.04) {
            sk.fallVx = 0;
            sk.fallVz = 0;
          } else {
            const scale = (spd - decel) / spd;
            sk.fallVx *= scale;
            sk.fallVz *= scale;
          }

          sk.pos.x += sk.fallVx * dt;
          sk.pos.z += sk.fallVz * dt;
          if (!sk.fromTbarFall && !sk.fromChairFall) {
            projectOntoRouteInto(rt, sk.pos.x, sk.pos.z, sk.segIdx, sProj);
            sk.segIdx = sProj.segIdx;
            sk.dist = Math.min(rt.totalLen - 1.0, Math.max(0, Math.max(sk.dist, sProj.dist)));

            const gk = sk.segIdx;
            const gt = sProj.t;
            const gpx = rt.pts[gk].x + (rt.pts[gk + 1].x - rt.pts[gk].x) * gt;
            const gpz = rt.pts[gk].z + (rt.pts[gk + 1].z - rt.pts[gk].z) * gt;
            const grx = rt.rightX[gk] + (rt.rightX[gk + 1] - rt.rightX[gk]) * gt;
            const grz = rt.rightZ[gk] + (rt.rightZ[gk + 1] - rt.rightZ[gk]) * gt;
            const gLW = rt.leftWidths[gk] + (rt.leftWidths[gk + 1] - rt.leftWidths[gk]) * gt;
            const gRW = rt.rightWidths[gk] + (rt.rightWidths[gk + 1] - rt.rightWidths[gk]) * gt;
            const latErr = (sk.pos.x - gpx) * grx + (sk.pos.z - gpz) * grz;
            const minLat = -(gLW + 0.35);
            const maxLat = gRW + 0.35;
            if (latErr < minLat || latErr > maxLat) {
              const clampedLat = THREE.MathUtils.clamp(latErr, minLat, maxLat);
              const corr = clampedLat - latErr;
              sk.pos.x += grx * corr;
              sk.pos.z += grz * corr;
            }
          }
          pushOutOfHuts(sk.pos);

          const curSpdF = Math.hypot(sk.fallVx, sk.fallVz);
          const spinFactor = smoothstep(0.08, 0.75, curSpdF);
          sk.yaw = wrapAngle(sk.yaw + sk.fallSpinDir * spinFactor * dt);
          sk.bodyYaw = sk.yaw;
          sk.pos.y = sampleTerrainY(sk.pos.x, sk.pos.z) + 0.016 - (1 - sk.scale) * 0.010;

          inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.4);
          const inTrail = inVisual || !culler || culler.isInTrailView(sk.pos, 1.5);
          if (inVisual || inTrail) {
            const slideYaw = curSpdF > 0.08 ? Math.atan2(sk.fallVx, sk.fallVz) : sk.yaw;
            emitTrailIfMoved(sk, 0.34 * sk.scale, 0.85, elapsedSec, slideYaw);
            if (inVisual && curSpdF > 0.08) {
              emitFallDust(sk, dt, elapsedSec, camPos, curSpdF);
            }
          } else {
            sk.hasLastTrail = false;
          }

          const maxSlideDur = sk.fallMaxSlide || 6.5;
          const minSlideDur = sk.fromTbarFall || sk.fromChairFall ? 0.35 : 0.40;
          if ((curSpdF <= 0.05 && sk.fallPhaseT >= minSlideDur) || sk.fallPhaseT >= maxSlideDur) {
            sk.fallVx = 0;
            sk.fallVz = 0;
            sk.fallLieAngle = sk.fallSide * 1.48;
            sk.squatAmt = 0;
            sk.fallPhase = sk.isInjured ? 'INJURED' : 'SQUAT_LYING';
            sk.fallPhaseT = 0;
            sk.hasLastTrail = false;
            if (sk.isInjured) {
              onSkierInjured?.(sk);
            }
          }
        } else if (sk.fallPhase === 'INJURED') {
          sk.fallVx = 0;
          sk.fallVz = 0;
          sk.fallLieAngle = sk.fallSide * 1.48;
          sk.squatAmt = 0;
          sk.pos.y = sampleTerrainY(sk.pos.x, sk.pos.z) + 0.016 - (1 - sk.scale) * 0.010;
          inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.4);
          helpTextManager.updateForSkier(sk, elapsedSec, inVisual);
        } else if (sk.fallPhase === 'SQUAT_LYING') {
          sk.fallVx = 0;
          sk.fallVz = 0;
          sk.fallLieAngle = sk.fallSide * 1.48;
          const lyingDur = sk.fallLyingDur || 2.20;
          const squatStart = Math.max(0.08, lyingDur - 0.55);
          sk.squatAmt = smoothstep(squatStart, lyingDur, sk.fallPhaseT);
          sk.pos.y = sampleTerrainY(sk.pos.x, sk.pos.z) + 0.016 - (1 - sk.scale) * 0.010;
          inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.4);
          if (sk.fallPhaseT >= lyingDur) {
            sk.squatAmt = 1.0;
            sk.fallPhase = 'RIGHTING';
            sk.fallPhaseT = 0;
          }
        } else {
          // RIGHTING: smoothly rotate from lying on side to upright while staying in squat
          sk.fallVx = 0;
          sk.fallVz = 0;
          sk.squatAmt = 1.0;
          const rightDur = sk.fallRightingDur || 0.65;
          const rightT = smoothstep(0, rightDur, sk.fallPhaseT);
          sk.fallLieAngle = sk.fallSide * 1.48 * (1.0 - rightT);
          sk.pos.y = sampleTerrainY(sk.pos.x, sk.pos.z) + 0.016 - (1 - sk.scale) * 0.010;
          inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.4);
          if (sk.fallPhaseT >= rightDur) {
            sk.state = 'SKIING';
            sk.fallPhase = '';
            sk.fallLieAngle = 0;
            sk.squatAmt = 1.0;
            sk.posInitialized = true;
            if (sk.fromTbarFall || sk.fromChairFall) {
              let choseElev = false;
              if (sk.fromTbarFall) {
                choseElev = tbarFallScheduler.choosePostTbarFallRouteInto(sk, sRejoinHit);
              } else {
                tbarFallScheduler.findNearestGraphPathInto(sk.pos.x, sk.pos.y, sk.pos.z, sk.isSnowboarder, sRejoinHit);
              }
              if (sRejoinHit.route) {
                sk.route = sRejoinHit.route;
                sk.segIdx = sRejoinHit.segIdx;
                sk.dist = sRejoinHit.dist;
                sk.centerDecided = false;
                randomizeRunLine(sk);
              }
              sk.rejoiningRoute = !choseElev;
              sk.elevSwitchTimer = 0.25;
              sk.fromTbarFall = false;
              sk.fromChairFall = false;
              sk.tbarFallLiftId = -1;
              sk.standUpDur = 0.55;
              sk.standUpTimer = 0.55;
              const dxR = sRejoinHit.pointX - sk.pos.x;
              const dzR = sRejoinHit.pointZ - sk.pos.z;
              sk.moveYaw = dxR * dxR + dzR * dzR > 0.0064 ? Math.atan2(dxR, dzR) : sk.yaw;
              sk.curSpeed = sk.desiredSpeed * 0.32;
              sk.accelStart = 0.35;
              sk.accelDuration = 1.1;
              sk.accelTimer = 1.1;
            } else {
              sk.standUpDur = 1.15;
              sk.standUpTimer = 1.15;
              sk.moveYaw = sk.yaw;
              sk.curSpeed = sk.desiredSpeed * 0.18;
              sk.accelStart = 0.20;
              sk.accelDuration = 1.6;
              sk.accelTimer = 1.6;
            }
            sk.resumeBlend = 1.2;
            sk.pauseCooldown = 14 + Math.random() * 18;
            sk.hasLastTrail = false;
            sk.hasLastGrade = false;
          }
        }
      } else if (sk.state === 'CHAIR_FALL') {
        sk.fallVy -= 3.8 * dt;
        sk.pos.x += sk.fallVx * dt;
        sk.pos.y += sk.fallVy * dt;
        sk.pos.z += sk.fallVz * dt;
        sk.yaw = wrapAngle(sk.yaw + sk.fallSpinDir * dt);
        sk.bodyYaw = sk.yaw;
        sk.fallLieAngle = THREE.MathUtils.clamp(sk.fallLieAngle + sk.fallPitchVel * dt, -1.35, 1.35);
        sk.roll = THREE.MathUtils.clamp(sk.roll + sk.fallRollVel * dt, -1.10, 1.10);
        const groundY = sampleTerrainY(sk.pos.x, sk.pos.z);
        if (sk.pos.y <= groundY + 0.016) {
          sk.pos.y = groundY + 0.016 - (1 - sk.scale) * 0.010;
          pushOutOfHuts(sk.pos);
          sampleTerrainNormal(sk.pos.x, sk.pos.z, sNormal);
          if (sprayController) {
            emitFallDust(sk, 0.20, elapsedSec, camPos, 1.6);
          }
          tbarFallScheduler.findNearestGraphPathInto(sk.pos.x, sk.pos.y, sk.pos.z, sk.isSnowboarder, sRejoinHit);
          if (sRejoinHit.route) {
            sk.route = sRejoinHit.route;
            sk.segIdx = sRejoinHit.segIdx;
            sk.dist = sRejoinHit.dist;
            sk.centerDecided = false;
            randomizeRunLine(sk);
          }
          const sideSign = Math.abs(sk.roll) > 0.05 ? Math.sign(sk.roll) : Math.random() < 0.5 ? -1 : 1;
          fall(sk, {
            injury: 50,
            vx: sk.fallVx * 0.42,
            vz: sk.fallVz * 0.42,
            fallSide: sideSign,
            spinDir: sk.fallSpinDir * 0.8,
            startAngle: sideSign * 1.15,
            fromChairFall: true,
            maxSlide: 0.55,
            lyingDur: 2.20,
            rightingDur: 0.65,
          });
        } else {
          hangAmp = 0.65;
          gearHangAmp = 0.65;
          hangPhase = elapsedSec * 7.5 + sk.id;
        }
        inVisual = forceVis || !culler || culler.isInVisualView(sk.pos, 1.8);
      } else {
        // SKIING / SNOWBOARDING via desired-speed slope-carving physics along corridor graph
        if (sk.standUpTimer > 0) {
          sk.standUpTimer = Math.max(0, sk.standUpTimer - dt);
          sk.squatAmt = smoothstep(0, 1, sk.standUpTimer / Math.max(0.01, sk.standUpDur));
        } else {
          sk.squatAmt = 0;
        }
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
        let rt = sk.route;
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
        if (rt.isElevatorReturn) {
          sk.elevSwitchTimer -= dt;
          if (sk.elevSwitchTimer <= 0 && rt.totalLen - sk.dist > 6.0) {
            sk.elevSwitchTimer = 0.25;
            if (tbarFallScheduler.findNearbyNonElevatorRouteInto(sk.pos.x, sk.pos.y, sk.pos.z, sk.isSnowboarder, sRejoinHit)) {
              rt = sRejoinHit.route;
              sk.route = rt;
              sk.segIdx = sRejoinHit.segIdx;
              sk.dist = sRejoinHit.dist;
              sk.centerDecided = false;
              randomizeRunLine(sk);
              sk.rejoiningRoute = sRejoinHit.edgeDist > 0.05;
            }
          }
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

        const onCenter2Tail =
          rt.to_lift === 8 && rt.centerDecisionDist != null && sk.dist >= rt.centerDecisionDist - 0.5;
        const startFade = Math.min(1.0, sk.dist / 3.2);
        const endCarveFade = Math.min(1.0, (rt.totalLen - sk.dist) / 5.5);
        const roomScale = onCenter2Tail ? 0 : smoothstep(0.26, 0.72, curHalfW) * startFade * endCarveFade;

        const lookAhead = sk.rejoiningRoute
          ? Math.max(1.5, Math.min(4.5, Math.abs(curLatErr) * 0.45))
          : onCenter2Tail
          ? 0.55
          : curHalfW < 0.28 || rt.totalLen - sk.dist < 4.5
            ? 0.85
            : Math.min(3.1, 1.45 + curHalfW * 0.38 + sk.turnHold * 0.18);
        const dLook = Math.min(rt.totalLen, sk.dist + lookAhead);
        const lookHalfW = sampleRouteInto(rt, dLook, sLookPos, sLookDir, sWidths, sLookRight, sk.segIdx);
        const safeLeftW = Math.min(curLeftW, sWidths.leftW);
        const safeRightW = Math.min(curRightW, sWidths.rightW);
        const latInfo = computeCorridorLatInto(sk, rt, dLook, lookHalfW, sWidths, sLatInfo);
        let latTarget = latInfo.lat;
        if (sk.avoidLiftTrack && !rt.isElevatorReturn && dLook > 2.8 && rt.totalLen - dLook > 2.8 && curHalfW > 0.35) {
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
          roomScale *
          (sk.rejoiningRoute ? 0.35 : 1.0);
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

        sk.pos.y = sk.rejoiningRoute ? sampleTerrainY(sk.pos.x, sk.pos.z) + 0.016 : curPosY;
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
        const effUpSlope = onCenter2Tail ? 0 : grade > 0 ? grade : 0;

        const gAccel = 4.4 * effDownSlope;
        const upBrake = 6.5 * effUpSlope;
        const crossFactor = 1.0 - Math.max(0, horizAlign);
        const edgeDrag =
          ((0.72 + sk.skidFactor * 1.05) * crossFactor + (0.14 + sk.skidFactor * 0.95) * Math.min(2.6, turnRateAbs)) *
          sk.curSpeed;
        const glideDrag = (0.34 + 0.17 * sk.curSpeed) * sk.curSpeed;
        const baseFlatTarget =
          effUpSlope > 0.01
            ? sk.desiredSpeed * Math.max(0.24, 1.0 - smoothstep(0.01, 0.20, effUpSlope) * 0.76)
            : sk.desiredSpeed * 0.62 * (1.0 - crossFactor * 0.45);
        const flatTarget = onCenter2Tail
          ? Math.max(baseFlatTarget, sk.desiredSpeed * 0.90)
          : sk.rejoiningRoute
          ? Math.max(baseFlatTarget, sk.desiredSpeed * 0.65)
          : baseFlatTarget;
        updateSkierPropulsion(sk, {
          dt,
          curSpeed: sk.curSpeed,
          effDownSlope,
          effUpSlope,
          out: sPropel,
        });
        const basePolePush =
          sk.curSpeed < flatTarget ? (flatTarget - sk.curSpeed) * (onCenter2Tail ? 2.4 : 1.4) : 0;
        const polePush = sk.propelActive
          ? (onCenter2Tail ? Math.max(sPropel.accel, basePolePush) : sPropel.accel)
          : basePolePush;

        sk.curSpeed = THREE.MathUtils.clamp(sk.curSpeed + (gAccel + polePush - upBrake - glideDrag - edgeDrag) * dt, 0.20, 2.40);

        const yawSlow = onCenter2Tail
          ? Math.max(0.78, 1.0 - smoothstep(0.95, 1.80, absYawErr) * 0.22)
          : Math.max(0.25, 1.0 - smoothstep(0.58, 1.48, absYawErr) * 0.75);
        const l3WaitRows = rt.to_lift === 3 ? Math.floor(Math.max(0, liftQueues[3].length - 2) / 2) : 0;
        const stopDist = rt.to_mid_station
          ? Math.max(
              rt.totalLen - 4.2,
              rt.totalLen - (midQueues[rt.to_lift].length > 0 ? 0.35 + (midQueues[rt.to_lift].length - 1) * 0.32 : 0.0)
            )
          : !rt.isElevatorReturn && rt.to_lift === 3
          ? Math.max(rt.totalLen - 4.0, rt.totalLen - l3WaitRows * 0.30)
          : rt.totalLen;
        const endSlow = onCenter2Tail
          ? 0.84 + 0.16 * smoothstep(0.0, 0.9, stopDist - sk.dist)
          : 0.5 + 0.5 * smoothstep(0.0, 2.4, stopDist - sk.dist);

        let accelFactor = 1.0;
        if (sk.accelTimer > 0) {
          sk.accelTimer = Math.max(0, sk.accelTimer - dt);
          const accelT = 1.0 - sk.accelTimer / Math.max(0.01, sk.accelDuration);
          accelFactor = sk.accelStart + (1.0 - sk.accelStart) * smoothstep(0, 1, accelT);
        }
        const curSpd = sk.curSpeed * yawSlow * endSlow * accelFactor * skierAvoidance.speedScale[i];
        sk.lastHalfW = curHalfW;
        sk.lastMoveSpd = curSpd;

        const propelMoveYaw = sPropel.microMoveYaw !== 0 ? sk.moveYaw + sPropel.microMoveYaw : sk.moveYaw;
        const moveStepX = sPropel.microMoveYaw !== 0 ? Math.sin(propelMoveYaw) : fwdX;
        const moveStepZ = sPropel.microMoveYaw !== 0 ? Math.cos(propelMoveYaw) : fwdZ;
        sk.pos.x += moveStepX * curSpd * dt;
        sk.pos.z += moveStepZ * curSpd * dt;
        const avX = skierAvoidance.pushX[i];
        const avZ = skierAvoidance.pushZ[i];
        if (avX !== 0 || avZ !== 0) {
          sk.pos.x += avX;
          sk.pos.z += avZ;
        }
        projectOntoRouteInto(rt, sk.pos.x, sk.pos.z, sk.segIdx, sProj);
        sk.segIdx = sProj.segIdx;
        if (sk.rejoiningRoute) {
          sk.dist = Math.min(rt.totalLen, Math.max(sk.dist, sProj.dist));
          const rk = sk.segIdx;
          const rtT = sProj.t;
          const rpx = rt.pts[rk].x + (rt.pts[rk + 1].x - rt.pts[rk].x) * rtT;
          const rpz = rt.pts[rk].z + (rt.pts[rk + 1].z - rt.pts[rk].z) * rtT;
          const rrx = rt.rightX[rk] + (rt.rightX[rk + 1] - rt.rightX[rk]) * rtT;
          const rrz = rt.rightZ[rk] + (rt.rightZ[rk + 1] - rt.rightZ[rk]) * rtT;
          const rLW = rt.leftWidths[rk] + (rt.leftWidths[rk + 1] - rt.leftWidths[rk]) * rtT;
          const rRW = rt.rightWidths[rk] + (rt.rightWidths[rk + 1] - rt.rightWidths[rk]) * rtT;
          const rLatErr = (sk.pos.x - rpx) * rrx + (sk.pos.z - rpz) * rrz;
          if ((rLatErr >= -rLW && rLatErr <= rRW) || sk.dist >= rt.totalLen - 2.0) {
            sk.rejoiningRoute = false;
          }
        } else {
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
          rt.to_lift === 7
            ? sk.dist > stopDist - 0.9 && distToLast < 0.45
            : !rt.to_mid_station &&
              rt.to_lift !== 3 &&
              rt.to_lift !== 8 &&
              sk.dist > stopDist - 1.6 &&
              (distToLast < 0.95 || (distToLast < 1.8 && pastEndPlane));

        if (sk.dist >= stopDist || nearRouteEnd) {
          sk.hasLastTrail = false;
          sk.hasLastGrade = false;
          sk.posInitialized = false;
          sk.rejoiningRoute = false;
          sk.fromTbarFall = false;
          sk.squatAmt = 0;
          sk.standUpTimer = 0;
          sk.fallLieAngle = 0;
          if (rt.isElevatorReturn) {
            const nextLift = rt.to_lift;
            sk.state = 'QUEUE';
            sk.liftId = nextLift;
            sk.queueSnap = false;
            liftQueues[nextLift].unshift(sk);
            syncTbarBatch(liftSimData[nextLift], liftQueues[nextLift]);
            continue;
          }
          if (rt.continue_from_lift != null && !sk.isBaby && !sk.isGhost) {
            const contRt = pickRoute(rt.continue_from_lift, sk.isSnowboarder, false);
            if (contRt) {
              sk.state = 'SKIING';
              sk.route = contRt;
              sk.centerDecided = false;
              sk.dist = 0;
              sk.segIdx = 0;
              sk.posInitialized = true;
              sk.resumeBlend = 0.7;
              randomizeRunLine(sk);
              sk.curSpeed = Math.max(sk.curSpeed, sk.desiredSpeed * 0.45);
              continue;
            }
          }
          if (sk.isBaby) {
            sk.state = 'QUEUE';
            sk.liftId = 7;
            sk.queueSnap = false;
            liftQueues[7].push(sk);
            continue;
          }
          if (sk.isGhost) {
            sk.state = 'QUEUE';
            sk.liftId = 4;
            sk.queueSnap = false;
            liftQueues[4].push(sk);
            syncTbarBatch(liftSimData[4], liftQueues[4]);
            continue;
          }
          if (rt.to_mid_station && liftSimData[rt.to_lift]?.midStation) {
            sk.state = 'QUEUE_MID';
            sk.liftId = rt.to_lift;
            sk.queueSnap = false;
            midQueues[rt.to_lift].push(sk);
            continue;
          }
          let nextLift = rt.to_lift;
          if (nextLift === 4 || nextLift === 7) {
            nextLift = activeTbarIds[i % activeTbarIds.length];
          } else if (sk.id < nL0Seed) {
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
          const targetSkiYaw = wrapAngle(sk.moveYaw + leadYaw + sPropel.microYaw);
          sk.yaw = lerpAngle(sk.yaw, targetSkiYaw, Math.min(1, dt * 10.0));
          sk.bodyYaw = sk.isSnowboarder ? sk.yaw : lerpAngle(sk.moveYaw, sk.yaw, 0.58);

          const signedTurnRate = stepYaw / Math.max(dt, 1e-4);
          const targetRoll = THREE.MathUtils.clamp((-signedTurnRate * 0.55 - carveAngle * 0.65) * sk.rollGain + sPropel.microRoll, -0.50, 0.50);
          sk.roll += (targetRoll - sk.roll) * Math.min(1, dt * 9.0);

          const slipAngle = Math.abs(wrapAngle(sk.yaw - sk.moveYaw));
          const carveIntensity = Math.min(1.0, Math.sin(Math.min(slipAngle, Math.PI * 0.5)) * 1.4 + Math.abs(sk.roll) * 1.6);

          if (inVisual) {
            if (curHalfW < 0.10 && !sk.rejoiningRoute) {
              const groundY = sampleTerrainY(px, pz);
              sk.pos.y = Math.max(groundY + 0.014, curPosY);
              const curDirY = (rt.pts[kCur + 1].y - rt.pts[kCur].y) / segLenCur;
              sk.skiPitch = -Math.asin(THREE.MathUtils.clamp(curDirY, -0.5, 0.5));
              sk.terrainRoll = 0;
            } else {
              sampleSkiSurface(px, pz, sk.yaw);
              sk.pos.y = sSkiSurf.y - (1 - sk.scale) * 0.010;
              sk.skiPitch = sSkiSurf.pitch;
              sk.terrainRoll = sSkiSurf.terrainRoll;
            }
            emitTrailIfMoved(sk, sk.isBaby ? 0.11 * sk.scale : sk.isSnowboarder ? 0.15 : 0.11, 0.34 + carveIntensity * 0.35, elapsedSec, sk.moveYaw);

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
            sk.pos.y = curHalfW < 0.10 ? Math.max(sampleTerrainY(px, pz) + 0.014, curPosY) : sampleTerrainY(px, pz) + 0.016 - (1 - sk.scale) * 0.010;
            emitTrailIfMoved(sk, sk.isBaby ? 0.11 * sk.scale : sk.isSnowboarder ? 0.15 : 0.11, 0.34 + carveIntensity * 0.35, elapsedSec, sk.moveYaw);
            if (updateVisuals && culler) culler.stats.skiersTrailOnly++;
          }
        } else {
          sk.hasLastGrade = false;
          sk.hasLastTrail = false;
        }

        sk.pauseCooldown -= dt;
        if (
          !sk.isBaby &&
          !sk.rejoiningRoute &&
          !rt.isElevatorReturn &&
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

      if (!updateVisuals) continue;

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

      skierScale.setScalar(sk.scale);

      if (sk.state === 'CHAIR_FALL') {
        euler.set(sk.fallLieAngle, sk.yaw, sk.roll, 'YXZ');
        dummyQuat.setFromEuler(euler);
        const pivotY = 0.18 * sk.scale;
        fallPos.set(0, -pivotY, 0).applyQuaternion(dummyQuat).add(sk.pos);
        fallPos.y += pivotY;
        dummyMat.compose(fallPos, dummyQuat, skierScale);
        writeGearMatrix(sk, dummyMat, hangAmp, hangPhase);
        writeBodyMatrix(sk, dummyMat, 0, 0, hangAmp, hangPhase);
      } else if (sk.state === 'FALLING') {
        const lieT = Math.min(1, Math.abs(sk.fallLieAngle) / 1.48);
        slopeQuat.setFromUnitVectors(yUpVec, sNormal);
        fallBaseQuat.identity().slerp(slopeQuat, lieT);
        yawQuat.setFromAxisAngle(yUpVec, sk.yaw);
        lieQuat.setFromAxisAngle(zAxisVec, sk.fallLieAngle);
        dummyQuat.copy(fallBaseQuat).multiply(yawQuat).multiply(lieQuat);
        fallPos.copy(sk.pos).addScaledVector(sNormal, 0.048 * lieT * sk.scale);
        dummyMat.compose(fallPos, dummyQuat, skierScale);
        writeGearMatrix(sk, dummyMat);
        writeBodyMatrix(sk, dummyMat, 0, sk.squatAmt);
      } else {
        // 1) Skis or Snowboard matrix: rotated by skiPitch + terrainRoll so both tips and edges stay above snow
        euler.set(sk.skiPitch, isSitting > 0 || useChairBodyPos ? gearYaw : sk.yaw, sk.terrainRoll + sk.roll * 0.25, 'YXZ');
        dummyQuat.setFromEuler(euler);
        dummyMat.compose(sk.pos, dummyQuat, skierScale);
        writeGearMatrix(sk, dummyMat, gearHangAmp, hangPhase);

        // 2) Body matrix: kept upright (pitch = 0), morphing to seated pose when on chairlift or squat when recovering
        euler.set(0, sk.bodyYaw, sk.roll * 0.65, 'YXZ');
        dummyQuat.setFromEuler(euler);
        if (isSitting > 0 || useChairBodyPos) {
          dummyMat.compose(sChairBodyPos, dummyQuat, skierScale);
        } else {
          sWaitPos.set(sk.pos.x, sk.pos.y + bodyYOff * sk.scale, sk.pos.z);
          dummyMat.compose(sWaitPos, dummyQuat, skierScale);
        }
        writeBodyMatrix(sk, dummyMat, isSitting, sk.squatAmt, hangAmp, hangPhase);
      }
    }

    if (skisDirty) {
      skisInst.instanceMatrix.needsUpdate = true;
      skisAnimAttr.needsUpdate = true;
    }
    if (boardsDirty) {
      boardInst.instanceMatrix.needsUpdate = true;
      boardAnimAttr.needsUpdate = true;
    }
    if (stdDirty) {
      stdBodyInst.instanceMatrix.needsUpdate = true;
      stdAnimAttr.needsUpdate = true;
    }
    if (aeroDirty) {
      aeroBodyInst.instanceMatrix.needsUpdate = true;
      aeroAnimAttr.needsUpdate = true;
    }
    if (snbDirty) {
      snbBodyInst.instanceMatrix.needsUpdate = true;
      snbAnimAttr.needsUpdate = true;
    }
    if (ghostSkisDirty) ghostSkisInst.instanceMatrix.needsUpdate = true;
    if (ghostBoardsDirty) ghostBoardInst.instanceMatrix.needsUpdate = true;
    if (ghostStdDirty) ghostStdBodyInst.instanceMatrix.needsUpdate = true;
    if (ghostAeroDirty) ghostAeroBodyInst.instanceMatrix.needsUpdate = true;
    if (ghostSnbDirty) ghostSnbBodyInst.instanceMatrix.needsUpdate = true;

    // --- Update Winter Pedestrians & Radio Tower Electrocution Sparks ---
    if (ENABLE_PEDESTRIANS) {
    let pedDirty = false;
    let activeSparkPed = null;
    let activeFirePed = null;
    while (pendingDustBurstPeds.length > 0) {
      const vp = pendingDustBurstPeds.pop();
      emitFallDust(vp, 0.36, elapsedSec, camPos, 3.8);
      if (sprayController && vp.pos.distanceToSquared(camPos) < 120 * 120) {
        for (let di = 0; di < 10; di++) {
          const a = (di / 10) * Math.PI * 2;
          sprayController.emit(
            vp.pos.x + Math.cos(a) * 0.08,
            vp.pos.y + 0.08,
            vp.pos.z + Math.sin(a) * 0.08,
            Math.cos(a) * 0.38,
            0.22 + Math.random() * 0.28,
            Math.sin(a) * 0.38,
            0.14,
            0.85,
            0.82,
            elapsedSec
          );
        }
      }
    }
    for (let pi = 0; pi < pedestrians.length; pi++) {
      const ped = pedestrians[pi];
      let isSit = 0;
      let wantWalkAmp = 0;
      let wantClimbMix = 0;
      let inVisual = false;

      if (ped.state === 'RIDE_UP' && chairLift && ped.carrier) {
        const u = getCarrierPoseInto(chairLift, ped.carrier, sCarPos, sCarDir);
        const wrapped = u < ped.prevU;
        ped.prevU = u;
        if (u > chairLift.disembarkU || wrapped) {
          ped.carrier.riders = ped.carrier.riders.filter((r) => r !== ped);
          ped.carrier = null;
          ped.state = 'WALK_OUT';
          ped.pathDist = 0;
          ped.willClimbTower = ped.isDaredevil && Boolean(radioTower);
          ped.pos.copy(chairDisPt);
          ped.yaw = Math.atan2(pedSouthBypass[0].x - chairDisPt.x, pedSouthBypass[0].z - chairDisPt.z);
          inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.2);
        } else {
          isSit = 1;
          ped.yaw = Math.atan2(sCarDir.x, sCarDir.z);
          ped.pos.set(sCarPos.x, sCarPos.y - 0.688, sCarPos.z);
          inVisual = ped.id === forceVisibleId || !culler || culler.isInForestView(sCarPos, 2.5);
        }
      } else if (ped.state === 'WALK_OUT') {
        wantWalkAmp = 1;
        ped.walkPhase += dt * (ped.walkSpeed * 11.34);
        ped.pathDist += ped.walkSpeed * dt;
        if (ped.willClimbTower && ped.pathDist >= towerBranchDist && radioTower) {
          ped.state = 'TOWER_WALK_IN';
        } else if (ped.pathDist >= pedMainLen) {
          ped.pathDist = pedMainLen;
          ped.state = 'VIEWING';
          ped.stateTimer = 12 + Math.random() * 14;
        }
        samplePolylineInto(pedMainPath, pedMainCumLens, pedMainLen, ped.pathDist, sCurPos, sCurDir);
        const rx = -sCurDir.z;
        const rz = sCurDir.x;
        const tx = sCurPos.x + rx * ped.laneOffset;
        const tz = sCurPos.z + rz * ped.laneOffset;
        ped.pos.set(tx, sampleTerrainY(tx, tz), tz);
        pushOutOfHuts(ped.pos);
        ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
        ped.yaw = lerpAngle(ped.yaw, Math.atan2(sCurDir.x, sCurDir.z), Math.min(1, dt * 8.0));
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.2);
      } else if (ped.state === 'VIEWING') {
        const dxV = ped.viewX - ped.pos.x;
        const dzV = ped.viewZ - ped.pos.z;
        const dV = Math.hypot(dxV, dzV);
        if (dV > 0.04) {
          wantWalkAmp = 1;
          ped.walkPhase += dt * (ped.walkSpeed * 11.34);
          const step = Math.min(dV, ped.walkSpeed * dt);
          ped.pos.x += (dxV / dV) * step;
          ped.pos.z += (dzV / dV) * step;
          ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
          ped.yaw = lerpAngle(ped.yaw, Math.atan2(dxV, dzV), Math.min(1, dt * 8.0));
        } else {
          // Stand admiring High West view & west mountains with subtle gaze sway
          const viewYaw = -1.15 + Math.sin(elapsedSec * 0.45 + pi) * 0.35;
          ped.yaw = lerpAngle(ped.yaw, viewYaw, Math.min(1, dt * 3.0));
          ped.stateTimer -= dt;
          if (ped.stateTimer <= 0) {
            ped.state = 'WALK_BACK';
            ped.pathDist = pedMainLen;
          }
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.2);
      } else if (ped.state === 'TOWER_WALK_IN') {
        const dxT = radioTowerEntryPt.x - ped.pos.x;
        const dzT = radioTowerEntryPt.z - ped.pos.z;
        const dT = Math.hypot(dxT, dzT);
        if (dT > 0.06) {
          wantWalkAmp = 1;
          ped.walkPhase += dt * (ped.walkSpeed * 12.5);
          const step = Math.min(dT, ped.walkSpeed * 1.1 * dt);
          ped.pos.x += (dxT / dT) * step;
          ped.pos.z += (dzT / dT) * step;
          ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
          ped.yaw = lerpAngle(ped.yaw, Math.atan2(dxT, dzT), Math.min(1, dt * 9.0));
        } else {
          ped.state = 'CLIMB_UP';
          ped.climbFrac = 0;
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.4);
      } else if (ped.state === 'CLIMB_UP') {
        wantWalkAmp = 1;
        wantClimbMix = 1;
        ped.walkPhase += dt * 7.5;
        ped.climbFrac = Math.min(1.0, ped.climbFrac + (0.42 / Math.max(1.0, radioTowerPlatH)) * dt);
        // Climb outside the +Z lattice face & outside the 0.78 platform
        const faceHalf = THREE.MathUtils.lerp(radioTowerBaseHalf, 0.09, ped.climbFrac) + 0.068;
        ped.pos.set(
          radioTowerX,
          radioTowerY + ped.climbFrac * radioTowerPlatH + 0.015,
          radioTowerZ + faceHalf
        );
        ped.yaw = Math.PI;
        if (ped.climbFrac >= 1.0) {
          ped.state = 'TOWER_WATCH';
          ped.stateTimer = 10.0;
          ped.willElectrocute = Math.random() < 0.50;
          ped.electrocuteAt = ped.willElectrocute ? 3.5 + Math.random() * 5.0 : 99.0;
          ped.pos.set(radioTowerX, radioTowerTopY, radioTowerZ + 0.072);
          ped.yaw = -Math.PI * 0.5;
          ped.walkAmp = 0;
          ped.climbMix = 1;
          wantWalkAmp = 0;
          wantClimbMix = 1;
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.6);
      } else if (ped.state === 'TOWER_WATCH') {
        // Side-on stickman pose rotated 90 deg CW: feet on +Z edge of top cage ring, left hand grasping central needle
        wantWalkAmp = 0;
        wantClimbMix = 1;
        ped.walkAmp = 0;
        ped.climbMix = 1;
        ped.pos.set(radioTowerX, radioTowerTopY, radioTowerZ + 0.072);
        ped.yaw = -Math.PI * 0.5;
        const watched = 10.0 - ped.stateTimer;
        ped.stateTimer -= dt;
        if (ped.willElectrocute && watched >= ped.electrocuteAt) {
          ped.state = 'ELECTROCUTED';
          ped.stateTimer = 0.85;
        } else if (ped.stateTimer <= 0) {
          ped.state = 'CLIMB_DOWN';
          ped.climbFrac = 1.0;
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.6);
      } else if (ped.state === 'ELECTROCUTED') {
        ped.stateTimer -= dt;
        const jitX = Math.sin(elapsedSec * 73.0) * 0.04;
        const jitZ = Math.cos(elapsedSec * 61.0) * 0.04;
        ped.pos.set(radioTowerX + jitX, radioTowerTopY + 0.02, radioTowerZ + 0.072 + jitZ);
        ped.yaw = wrapAngle(ped.yaw + dt * 9.5);
        ped.roll = Math.sin(elapsedSec * 55.0) * 0.42;
        activeSparkPed = ped;
        pedBodyInst.setColorAt(ped.slot, Math.sin(elapsedSec * 52.0) > 0 ? shockColor : shockColorAlt);
        if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
        if (ped.stateTimer <= 0) {
          pedBodyInst.setColorAt(ped.slot, ped.coatColor);
          if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
          ped.roll = 0;
          ped.state = 'TOWER_FALL';
          ped.fallLieAngle = 0;
          ped.fallVx = -0.38 - Math.random() * 0.12;
          ped.fallVz = 0.38 + Math.random() * 0.12;
          ped.fallVy = 0.45;
          ped.fallSpinDir = (Math.random() < 0.5 ? -1 : 1) * (3.5 + Math.random() * 2.5);
          ped.fallPitchVel = (Math.random() < 0.5 ? -1 : 1) * (3.2 + Math.random() * 2.4);
          ped.fallRollVel = (Math.random() < 0.5 ? -1 : 1) * (2.6 + Math.random() * 2.2);
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.8);
      } else if (ped.state === 'TOWER_FALL') {
        wantWalkAmp = 0;
        wantClimbMix = 2;
        ped.walkAmp = 0;
        ped.climbMix = 2;
        ped.fallVy -= 3.8 * dt;
        ped.pos.x += ped.fallVx * dt;
        ped.pos.y += ped.fallVy * dt;
        ped.pos.z += ped.fallVz * dt;
        ped.yaw = wrapAngle(ped.yaw + ped.fallSpinDir * dt);
        ped.fallLieAngle = wrapAngle(ped.fallLieAngle + (ped.fallPitchVel || -2.8) * dt);
        ped.roll = wrapAngle(ped.roll + (ped.fallRollVel || 2.4) * dt);
        const groundY = sampleTerrainY(ped.pos.x, ped.pos.z);
        if (ped.pos.y <= groundY + 0.016) {
          ped.pos.y = groundY + 0.016;
          ped.roll = 0;
          ped.fallLieAngle = -1.48;
          ped.squatAmt = 0;
          ped.walkAmp = 0;
          ped.climbMix = 0;
          wantClimbMix = 0;
          ped.state = 'TOWER_LYING';
          ped.stateTimer = 15.0;
          if (sprayController) {
            emitFallDust(ped, 0.20, elapsedSec, camPos, 1.6);
          }
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.8);
      } else if (ped.state === 'TOWER_LYING') {
        ped.walkAmp = 0;
        ped.climbMix = 0;
        ped.fallLieAngle = -1.48;
        ped.squatAmt = 0;
        ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z) + 0.016;
        ped.stateTimer -= dt;
        if (ped.stateTimer <= 0) {
          ped.state = 'TOWER_GETUP';
          ped.getupPhaseT = 0;
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.4);
      } else if (ped.state === 'TOWER_GETUP') {
        ped.getupPhaseT += dt;
        ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z) + 0.016;
        if (ped.getupPhaseT < 0.55) {
          ped.fallLieAngle = -1.48;
          ped.squatAmt = smoothstep(0, 0.55, ped.getupPhaseT);
        } else if (ped.getupPhaseT < 1.20) {
          const rT = smoothstep(0.55, 1.20, ped.getupPhaseT);
          ped.fallLieAngle = -1.48 * (1.0 - rT);
          ped.squatAmt = 1.0;
        } else if (ped.getupPhaseT < 2.10) {
          ped.fallLieAngle = 0;
          ped.squatAmt = 1.0 - smoothstep(1.20, 2.10, ped.getupPhaseT);
        } else {
          ped.fallLieAngle = 0;
          ped.squatAmt = 0;
          ped.state = 'WALK_BACK';
          ped.pathDist = towerBranchDist;
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.4);
      } else if (ped.state === 'CLIMB_DOWN') {
        wantWalkAmp = 1;
        wantClimbMix = 1;
        ped.walkPhase -= dt * 7.5;
        ped.climbFrac = Math.max(0.0, ped.climbFrac - (0.46 / Math.max(1.0, radioTowerPlatH)) * dt);
        const faceHalf = THREE.MathUtils.lerp(radioTowerBaseHalf, 0.09, ped.climbFrac) + 0.068;
        ped.pos.set(
          radioTowerX,
          radioTowerY + ped.climbFrac * radioTowerPlatH + 0.015,
          radioTowerZ + faceHalf
        );
        ped.yaw = Math.PI;
        if (ped.climbFrac <= 0.0) {
          ped.state = 'WALK_BACK';
          ped.pathDist = towerBranchDist;
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.6);
      } else if (ped.state === 'WALK_BACK') {
        wantWalkAmp = 1;
        ped.walkPhase += dt * (ped.walkSpeed * 11.34);
        samplePolylineInto(pedMainPath, pedMainCumLens, pedMainLen, ped.pathDist, sCurPos, sCurDir);
        const rx = -sCurDir.z;
        const rz = sCurDir.x;
        const laneX = sCurPos.x - rx * ped.laneOffset;
        const laneZ = sCurPos.z - rz * ped.laneOffset;
        const dOff = Math.hypot(laneX - ped.pos.x, laneZ - ped.pos.z);
        if (dOff > 0.14) {
          // Walk cleanly back from tower/fall spot onto main path
          const step = Math.min(dOff, ped.walkSpeed * dt);
          ped.pos.x += ((laneX - ped.pos.x) / dOff) * step;
          ped.pos.z += ((laneZ - ped.pos.z) / dOff) * step;
          ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
          ped.yaw = lerpAngle(ped.yaw, Math.atan2(laneX - ped.pos.x, laneZ - ped.pos.z), Math.min(1, dt * 8.0));
        } else {
          ped.pathDist = Math.max(0, ped.pathDist - ped.walkSpeed * dt);
          samplePolylineInto(pedMainPath, pedMainCumLens, pedMainLen, ped.pathDist, sCurPos, sCurDir);
          const tx = sCurPos.x - (-sCurDir.z) * ped.laneOffset;
          const tz = sCurPos.z - sCurDir.x * ped.laneOffset;
          ped.pos.x += (tx - ped.pos.x) * Math.min(1, dt * 10.0);
          ped.pos.z += (tz - ped.pos.z) * Math.min(1, dt * 10.0);
          pushOutOfHuts(ped.pos);
          ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
          ped.yaw = lerpAngle(ped.yaw, Math.atan2(-sCurDir.x, -sCurDir.z), Math.min(1, dt * 8.0));
          if (ped.pathDist <= 0) {
            ped.state = 'QUEUE_DOWN';
          }
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.2);
      } else if (ped.state === 'QUEUE_DOWN') {
        const dxQ = pedDownQueuePt.x - ped.pos.x;
        const dzQ = pedDownQueuePt.z - ped.pos.z;
        const dQ = Math.hypot(dxQ, dzQ);
        if (dQ > 0.05) {
          wantWalkAmp = 1;
          ped.walkPhase += dt * (ped.walkSpeed * 11.34);
          const step = Math.min(dQ, ped.walkSpeed * dt);
          ped.pos.x += (dxQ / dQ) * step;
          ped.pos.z += (dzQ / dQ) * step;
          ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
          ped.yaw = lerpAngle(ped.yaw, Math.atan2(dxQ, dzQ), Math.min(1, dt * 8.0));
        } else {
          ped.pos.copy(pedDownQueuePt);
          ped.yaw = lerpAngle(ped.yaw, 2.2, Math.min(1, dt * 6.0));
          if (chairLift && chairLift.active) {
            for (const car of chairLift.carriers) {
              if (car.side !== 'down' || car.riders.length > 0) continue;
              const u = getCarrierPoseInto(chairLift, car, sCarPos, sCarDir);
              if (u < 0.0045) {
                car.riders.push(ped);
                ped.carrier = car;
                ped.prevU = u;
                ped.state = 'RIDE_DOWN';
                break;
              }
            }
          }
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.2);
      } else if (ped.state === 'RIDE_DOWN' && chairLift && ped.carrier) {
        const u = getCarrierPoseInto(chairLift, ped.carrier, sCarPos, sCarDir);
        const wrapped = u < ped.prevU;
        ped.prevU = u;
        if (u > 0.985 || wrapped) {
          ped.carrier.riders = ped.carrier.riders.filter((r) => r !== ped);
          ped.carrier = null;
          ped.state = 'VALLEY_WAIT';
          ped.stateTimer = 18.0;
          ped.pos.copy(pedBotQueuePt);
        } else {
          isSit = 1;
          ped.yaw = Math.atan2(sCarDir.x, sCarDir.z);
          ped.pos.set(sCarPos.x, sCarPos.y - 0.688, sCarPos.z);
          inVisual = ped.id === forceVisibleId || !culler || culler.isInForestView(sCarPos, 2.5);
        }
      } else if (ped.state === 'VALLEY_WAIT') {
        ped.pos.copy(pedBotQueuePt);
        ped.stateTimer -= dt;
        if (ped.stateTimer <= 0) {
          ped.state = 'QUEUE_UP';
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.2);
      } else if (ped.state === 'SLEIGH_WALK_UP') {
        wantWalkAmp = 1;
        ped.walkPhase += dt * (ped.walkSpeed * 17.5);
        const dx = ped.sleighTopX - ped.pos.x;
        const dz = ped.sleighTopZ - ped.pos.z;
        const dist = Math.hypot(dx, dz);
        if (dist < 0.25) {
          ped.state = 'SLEIGH_MOUNT';
          ped.stateTimer = 0.55;
          ped.yaw = Math.atan2(ped.sleighDirX, ped.sleighDirZ);
        } else {
          const step = Math.min(dist, ped.walkSpeed * dt);
          ped.pos.x += (dx / dist) * step;
          ped.pos.z += (dz / dist) * step;
          const jumpHop = Math.abs(Math.sin(ped.walkPhase)) * 0.032 * (ped.scale || 1.0);
          ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z) + jumpHop;
          ped.yaw = lerpAngle(ped.yaw, Math.atan2(dx, dz), Math.min(1, dt * 8.0));
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.4);
      } else if (ped.state === 'SLEIGH_MOUNT') {
        isSit = 2;
        ped.stateTimer -= dt;
        ped.yaw = lerpAngle(ped.yaw, Math.atan2(ped.sleighDirX, ped.sleighDirZ), Math.min(1, dt * 8.0));
        ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
        if (ped.stateTimer <= 0) {
          ped.state = 'SLEIGH_RIDE_DOWN';
          ped.sleighSpeed = ped.isCenterExpSleigher ? 0.72 : 0.48;
          ped.sleighVx = ped.sleighDirX * ped.sleighSpeed;
          ped.sleighVz = ped.sleighDirZ * ped.sleighSpeed;
          ped.sleighTravelDist = 0;
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.4);
      } else if (ped.state === 'SLEIGH_RIDE_DOWN' && ped.isCenterExpSleigher) {
        sampleTerrainNormal(ped.pos.x, ped.pos.z, sNormal);
        // Unconstrained 1g terrain-normal physics: almost uncontrollable at high speed (drifts & fishtails with inertia)
        ped.sleighVx += sNormal.x * 0.981 * dt;
        ped.sleighVz += sNormal.z * 0.981 * dt;
        const spd = Math.hypot(ped.sleighVx, ped.sleighVz);
        if (spd > 1e-4) {
          const drag = (0.0005 * spd * spd + 0.003) * dt;
          const newSpd = Math.max(0.25, Math.min(8.6, spd - drag));
          // Tiny bit of steering toward downhill fall line that fades rapidly at high speeds
          let vx = (ped.sleighVx / spd) * newSpd;
          let vz = (ped.sleighVz / spd) * newSpd;
          const nLen = Math.hypot(sNormal.x, sNormal.z);
          if (nLen > 0.05) {
            const steer = Math.max(0.06, 0.30 - newSpd * 0.04) * dt;
            const curX = vx / newSpd;
            const curZ = vz / newSpd;
            const tgtX = sNormal.x / nLen;
            const tgtZ = sNormal.z / nLen;
            const mx = curX + (tgtX - curX) * steer;
            const mz = curZ + (tgtZ - curZ) * steer;
            const ml = Math.hypot(mx, mz) || 1;
            vx = (mx / ml) * newSpd;
            vz = (mz / ml) * newSpd;
          }
          const wobble = spd > 2.2 ? Math.sin(elapsedSec * 13.0) * 0.16 * Math.min(1, (spd - 2.2) / 3.5) : 0;
          ped.sleighVx = vx;
          ped.sleighVz = vz;
          ped.sleighSpeed = newSpd;
          const moveYaw = Math.atan2(ped.sleighVx, ped.sleighVz) + wobble;
          ped.yaw = lerpAngle(ped.yaw, moveYaw, Math.min(1, Math.max(1.2, 4.5 - spd * 0.45) * dt));
        }
        ped.pos.x += ped.sleighVx * dt;
        ped.pos.z += ped.sleighVz * dt;
        ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
        ped.sleighTravelDist += ped.sleighSpeed * dt;
        if (collideExpSleigher) collideExpSleigher(ped, elapsedSec, camPos);
        isSit = 2 + THREE.MathUtils.clamp(ped.sleighSpeed / 2.778, 0, 1);

        // Ignite into flames above 180 km/h (5.0 u/s)
        if (ped.sleighSpeed >= 5.0) {
          activeFirePed = ped;
          ped.sleighOnFire = true;
          pedBodyInst.setColorAt(ped.slot, Math.sin(elapsedSec * 48.0) > 0 ? fireHotColor : fireOrangeColor);
          if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
          emitFallDust(ped, dt, elapsedSec, camPos, ped.sleighSpeed * 0.75);
        } else if (ped.sleighOnFire) {
          ped.sleighOnFire = false;
          pedBodyInst.setColorAt(ped.slot, ped.coatColor);
          if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
        }

        if (ped.sleighSpeed >= 8.333 || ped.pos.x >= 45.0 || Math.abs(ped.pos.z) >= 120.0 || ped.sleighTravelDist >= 115.0) {
          ped.state = 'SLEIGH_SHARP_TURN';
          ped.stateTimer = 0.28;
          ped.sleighTurnStartYaw = ped.yaw;
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.8);
      } else if (ped.state === 'SLEIGH_RIDE_DOWN') {
        sampleTerrainNormal(ped.pos.x, ped.pos.z, sNormal);
        // Low-drag downhill acceleration straight along the open clearing direction (no turning)
        const alongSlope = Math.max(0.10, sNormal.x * ped.sleighDirX + sNormal.z * ped.sleighDirZ);
        const accel = alongSlope * 1.75 - (0.014 * ped.sleighSpeed * ped.sleighSpeed + 0.010);
        ped.sleighSpeed = Math.max(0.25, Math.min(2.8, ped.sleighSpeed + accel * dt));
        // Aerodynamic tuck scales smoothly up to fully lying at ~100 km/h (2.778 units/s)
        isSit = 2 + THREE.MathUtils.clamp(ped.sleighSpeed / 2.778, 0, 1);
        ped.sleighVx = ped.sleighDirX * ped.sleighSpeed;
        ped.sleighVz = ped.sleighDirZ * ped.sleighSpeed;
        ped.pos.x += ped.sleighVx * dt;
        ped.pos.z += ped.sleighVz * dt;
        ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
        ped.sleighTravelDist += ped.sleighSpeed * dt;
        ped.yaw = Math.atan2(ped.sleighDirX, ped.sleighDirZ);

        if (ped.sleighTravelDist >= ped.sleighRunDist) {
          if (ped.sleighSpeed > 0.55) {
            ped.state = 'SLEIGH_SHARP_TURN';
            ped.stateTimer = 0.28;
            ped.sleighTurnStartYaw = ped.yaw;
          } else {
            ped.state = 'SLEIGH_STOP';
            ped.sleighFalling = false;
            ped.stateTimer = 0.75;
            ped.fallLieAngle = 0;
            ped.roll = 0;
          }
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.5);
      } else if (ped.state === 'SLEIGH_SHARP_TURN') {
        // Whip sleigh 90 degrees sideways right before tumbling downhill
        isSit = 2 + THREE.MathUtils.clamp(ped.sleighSpeed / 2.778, 0, 1);
        ped.stateTimer -= dt;
        const turnT = Math.min(1, Math.max(0, 1.0 - ped.stateTimer / 0.28));
        ped.yaw = wrapAngle(ped.sleighTurnStartYaw + ped.sleighTurnSign * (Math.PI * 0.5) * turnT);
        ped.pos.x += ped.sleighVx * dt;
        ped.pos.z += ped.sleighVz * dt;
        ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
        emitFallDust(ped, dt, elapsedSec, camPos, ped.sleighSpeed * 1.4);
        if (ped.isCenterExpSleigher) {
          if (collideExpSleigher) collideExpSleigher(ped, elapsedSec, camPos);
          if (ped.state === 'SLEIGH_SHARP_TURN' && ped.sleighSpeed >= 5.0) {
            activeFirePed = ped;
          }
        }
        if (ENABLE_CENTER_EXPERIMENT_SLEIGHER && ped.isCenterExpSleigher && (ped.state === 'SLEIGH_SHARP_TURN' || ped.state === 'SLEIGH_ANNIHILATED')) {
          // Skip extra state flip if annihilated inside collideExpSleigher
        } else if (ped.state === 'SLEIGH_SHARP_TURN' && ped.stateTimer <= 0) {
          ped.state = 'SLEIGH_STOP';
          ped.sleighFalling = true;
          ped.stateTimer = 2.15;
          ped.fallLieAngle = 0;
          ped.roll = 0;
          // Nudge tumble velocity slightly downhill toward the turned/downhill slope direction
          sampleTerrainNormal(ped.pos.x, ped.pos.z, sNormal);
          ped.sleighVx = ped.sleighVx * 0.72 + sNormal.x * ped.sleighSpeed * 0.45;
          ped.sleighVz = ped.sleighVz * 0.72 + sNormal.z * ped.sleighSpeed * 0.45;
        }
        if (ped.state === 'SLEIGH_SHARP_TURN') {
          inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.5);
        }
      } else if (ped.state === 'SLEIGH_IDLE' || ped.state === 'SLEIGH_ANNIHILATED' || ped.state === 'SLEIGH_VANISHED') {
        inVisual = false;
      } else if (ped.state === 'SLEIGH_STOP') {
        ped.stateTimer -= dt;
        // Slow rolling deceleration so sleigher visibly tumbles downhill with sleigh before trees
        const decelRate = ped.sleighFalling ? 1.10 : 3.5;
        ped.sleighVx *= Math.max(0, 1 - dt * decelRate);
        ped.sleighVz *= Math.max(0, 1 - dt * decelRate);
        ped.sleighSpeed = Math.hypot(ped.sleighVx, ped.sleighVz);
        if (ped.sleighSpeed > 0.02) {
          const nextX = ped.pos.x + ped.sleighVx * dt;
          const nextZ = ped.pos.z + ped.sleighVz * dt;
          // Exact forest-edge tree guard ((-95.21, 52.81), (-95.75, 51.98), (-96.22, 50.48), (-96.49, 51.31))
          const nearEdgeTree =
            Math.hypot(nextX - -95.21, nextZ - 52.81) < 0.85 ||
            Math.hypot(nextX - -95.75, nextZ - 51.98) < 0.85 ||
            Math.hypot(nextX - -96.22, nextZ - 50.48) < 0.85 ||
            Math.hypot(nextX - -96.49, nextZ - 51.31) < 0.85;
          if (nearEdgeTree) {
            ped.sleighVx = 0;
            ped.sleighVz = 0;
            ped.sleighSpeed = 0;
          } else {
            ped.pos.x = nextX;
            ped.pos.z = nextZ;
            ped.pos.y = sampleTerrainY(ped.pos.x, ped.pos.z);
          }
        }
        if (ped.sleighFalling) {
          isSit = ped.stateTimer > 0.55 ? 2 + THREE.MathUtils.clamp(ped.sleighSpeed / 2.778, 0, 1) * 0.4 : 0;
          if (ped.stateTimer > 0.45) {
            ped.roll = wrapAngle(ped.roll + (ped.sleighTurnSign || 1) * dt * (2.6 + ped.sleighSpeed * 7.2));
            ped.fallLieAngle = Math.min(1.25, ped.fallLieAngle + dt * 3.8);
          } else {
            ped.roll *= Math.max(0, 1 - dt * 7.5);
            ped.fallLieAngle *= Math.max(0, 1 - dt * 7.5);
          }
          if (ped.sleighSpeed > 0.10) {
            emitFallDust(ped, dt, elapsedSec, camPos, ped.sleighSpeed * 1.65);
          }
          if (ped.isCenterExpSleigher && ped.sleighSpeed >= 5.0) {
            activeFirePed = ped;
          } else if (ped.sleighOnFire) {
            ped.sleighOnFire = false;
            pedBodyInst.setColorAt(ped.slot, ped.coatColor);
            if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
          }
        } else {
          isSit = ped.stateTimer > 0.35 ? 2 : 0;
        }
        if (ped.stateTimer <= 0) {
          ped.sleighFalling = false;
          ped.roll = 0;
          ped.fallLieAngle = 0;
          if (ped.sleighOnFire) {
            ped.sleighOnFire = false;
            pedBodyInst.setColorAt(ped.slot, ped.coatColor);
            if (pedBodyInst.instanceColor) pedBodyInst.instanceColor.needsUpdate = true;
          }
          if (ped.isCenterExpSleigher) {
            if (ped.isSummonedExpSleigher && (Math.abs(ped.pos.x) > 155 || Math.abs(ped.pos.z) > 135)) {
              ped.state = 'SLEIGH_VANISHED';
              inVisual = false;
            } else {
              if (Math.abs(ped.pos.x) > 155 || Math.abs(ped.pos.z) > 135) {
                ped.sleighTravelDist = 0;
                ped.pos.set(ped.sleighTopX, sampleTerrainY(ped.sleighTopX, ped.sleighTopZ), ped.sleighTopZ);
                ped.sleighDirX = 0.69;
                ped.sleighDirZ = -0.73;
              } else {
                // Resume downhill right from crash spot (no respawn back to top)
                sampleTerrainNormal(ped.pos.x, ped.pos.z, sNormal);
                const nl = Math.hypot(sNormal.x, sNormal.z);
                if (nl > 0.05) {
                  ped.sleighDirX = sNormal.x / nl;
                  ped.sleighDirZ = sNormal.z / nl;
                }
              }
              ped.yaw = Math.atan2(ped.sleighDirX, ped.sleighDirZ);
              ped.state = 'SLEIGH_MOUNT';
              ped.stateTimer = 0.50;
            }
          } else {
            ped.state = 'SLEIGH_WALK_UP';
            ped.yaw = Math.atan2(ped.sleighTopX - ped.pos.x, ped.sleighTopZ - ped.pos.z);
          }
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.4);
      } else if (ped.state === 'QUEUE_UP') {
        ped.pos.copy(pedBotQueuePt);
        if (chairLift && chairLift.active) {
          for (const car of chairLift.carriers) {
            if (car.side !== 'up' || car.riders.length > 0) continue;
            const u = getCarrierPoseInto(chairLift, car, sCarPos, sCarDir);
            if (u < 0.0045) {
              car.riders.push(ped);
              ped.carrier = car;
              ped.prevU = u;
              ped.state = 'RIDE_UP';
              break;
            }
          }
        }
        inVisual = ped.id === forceVisibleId || !culler || culler.isInVisualView(ped.pos, 1.2);
      }

      ped.walkAmp += (wantWalkAmp - ped.walkAmp) * Math.min(1, dt * 10.0);
      ped.climbMix += (wantClimbMix - ped.climbMix) * Math.min(1, dt * 10.0);

      if (!updateVisuals) continue;

      if (!inVisual) {
        if (ped.wasVisible) {
          pedBodyInst.setMatrixAt(ped.slot, HIDDEN_MATRIX);
          if (ped.isSleigher && sleighInst) {
            sleighInst.setMatrixAt(ped.sleighSlot, HIDDEN_MATRIX);
          }
          if (ped.isTempSleigher && plushHornsInst) {
            plushHornsInst.setMatrixAt(ped.tempHornSlot, HIDDEN_MATRIX);
          }
          if (flashBodyInst.visible) {
            flashBodyInst.setMatrixAt(ped.slot, HIDDEN_MATRIX);
            flashBeamInst.setMatrixAt(ped.slot, HIDDEN_MATRIX);
          }
          ped.wasVisible = false;
          pedDirty = true;
        }
        continue;
      }

      ped.wasVisible = true;
      pedDirty = true;
      pedAnimBuf[ped.slot * 4] = ped.walkPhase;
      pedAnimBuf[ped.slot * 4 + 1] = ped.walkAmp;
      pedAnimBuf[ped.slot * 4 + 2] = ped.isSleigher && ped.state === 'SLEIGH_WALK_UP' ? -1.0 : ped.climbMix;
      pedAnimBuf[ped.slot * 4 + 3] = isSit > 0 ? isSit : -ped.squatAmt;

      const pScale = ped.scale || 1.0;
      dummyScale.set(0.80 * pScale, pScale, 0.80 * pScale);

      if (ped.state === 'TOWER_FALL') {
        euler.set(ped.fallLieAngle, ped.yaw, ped.roll, 'YXZ');
        dummyQuat.setFromEuler(euler);
        // Pivot ragdoll tumble around torso center of mass (local y = 0.18) rather than feet
        fallPos.set(0, -0.18, 0).applyQuaternion(dummyQuat).add(ped.pos);
        fallPos.y += 0.18;
        dummyMat.compose(fallPos, dummyQuat, dummyScale);
      } else if (ped.state === 'TOWER_LYING' || (ped.state === 'TOWER_GETUP' && ped.fallLieAngle !== 0)) {
        sampleTerrainNormal(ped.pos.x, ped.pos.z, sNormal);
        const lieT = Math.min(1, Math.abs(ped.fallLieAngle) / 1.48);
        slopeQuat.setFromUnitVectors(yUpVec, sNormal);
        fallBaseQuat.identity().slerp(slopeQuat, lieT);
        yawQuat.setFromAxisAngle(yUpVec, ped.yaw);
        lieQuat.setFromAxisAngle(xAxisVec, ped.fallLieAngle);
        dummyQuat.copy(fallBaseQuat).multiply(yawQuat).multiply(lieQuat);
        fallPos.copy(ped.pos).addScaledVector(sNormal, 0.048 * lieT);
        dummyMat.compose(fallPos, dummyQuat, dummyScale);
      } else if (ped.isSleigher && (ped.state === 'SLEIGH_RIDE_DOWN' || ped.state === 'SLEIGH_SHARP_TURN' || ped.state === 'SLEIGH_MOUNT' || (ped.state === 'SLEIGH_STOP' && isSit > 0))) {
        sampleTerrainNormal(ped.pos.x, ped.pos.z, sNormal);
        slopeQuat.setFromUnitVectors(yUpVec, sNormal);
        yawQuat.setFromAxisAngle(yUpVec, ped.yaw);
        dummyQuat.copy(slopeQuat).multiply(yawQuat);
        if (ped.state === 'SLEIGH_STOP' && ped.sleighFalling) {
          euler.set(ped.fallLieAngle * 0.45, 0, ped.roll, 'YXZ');
          lieQuat.setFromEuler(euler);
          dummyQuat.multiply(lieQuat);
        }
        // Place uniformly scaled wooden sleigh on snow and rider firmly on slats (no air gap)
        if (sleighInst) {
          sWaitPos.set(0.864, 0.864, 0.864);
          dummyMat.compose(ped.pos, dummyQuat, sWaitPos);
          sleighInst.setMatrixAt(ped.sleighSlot, dummyMat);
        }
        fallPos.copy(ped.pos).addScaledVector(sNormal, 0.046);
        dummyMat.compose(fallPos, dummyQuat, dummyScale);
      } else {
        const hangRoll = ped.state === 'TOWER_WATCH' ? -0.32 : ped.roll;
        euler.set(0, ped.yaw, hangRoll, 'YXZ');
        dummyQuat.setFromEuler(euler);
        dummyMat.compose(ped.pos, dummyQuat, dummyScale);
        if (ped.isSleigher && sleighInst) {
          // Held upside down above tilted head to avoid any clipping
          flashBodyOffset
            .set(0, 0.458 * pScale, 0.023 * pScale)
            .applyQuaternion(dummyQuat)
            .add(ped.pos);
          flashEuler.set(0, ped.yaw, Math.PI, 'YXZ');
          flashBodyQuat.setFromEuler(flashEuler);
          sWaitPos.set(0.864, 0.864, 0.864);
          dummyMat.compose(flashBodyOffset, flashBodyQuat, sWaitPos);
          sleighInst.setMatrixAt(ped.sleighSlot, dummyMat);
          dummyMat.compose(ped.pos, dummyQuat, dummyScale);
        }
      }
      pedBodyInst.setMatrixAt(ped.slot, dummyMat);
      if (ped.isTempSleigher && plushHornsInst) {
        if (isSit >= 1.5) {
          const aeroT = THREE.MathUtils.clamp(isSit - 2.0, 0.0, 1.0);
          hornPivotMat.makeRotationX(-aeroT * 1.32);
          hornMatA.makeTranslation(0, 0.019, 0).multiply(hornPivotMat).multiply(hornMatB.makeTranslation(0, -0.152, 0));
          hornMatA.premultiply(dummyMat);
          plushHornsInst.setMatrixAt(ped.tempHornSlot, hornMatA);
        } else {
          plushHornsInst.setMatrixAt(ped.tempHornSlot, dummyMat);
        }
      }
      dummyScale.set(1, 1, 1);

      if (flashBodyInst.visible) {
        const isClimbing = ped.state === 'CLIMB_UP' || ped.state === 'CLIMB_DOWN';
        const isWalkingLight =
          ped.state === 'WALK_OUT' ||
          ped.state === 'VIEWING' ||
          ped.state === 'TOWER_WALK_IN' ||
          ped.state === 'WALK_BACK' ||
          ped.state === 'QUEUE_DOWN' ||
          ped.state === 'QUEUE_UP' ||
          ped.state === 'SLEIGH_WALK_UP';
        const isHangingLight = ped.state === 'TOWER_WATCH' || ped.state === 'ELECTROCUTED';

        if (isClimbing) {
          // Held in teeth while climbing, beam disabled
          flashBodyOffset.set(0, 0.315 * pScale, 0.045 * pScale).applyQuaternion(dummyQuat).add(ped.pos);
          flashEuler.set(0.05, ped.yaw, 0, 'YXZ');
          flashBodyQuat.setFromEuler(flashEuler);
          dummyMat.compose(flashBodyOffset, flashBodyQuat, dummyScale);
          flashBodyInst.setMatrixAt(ped.slot, dummyMat);
          flashBeamInst.setMatrixAt(ped.slot, HIDDEN_MATRIX);
        } else if (isWalkingLight || isHangingLight) {
          const armAngR = isWalkingLight ? Math.sin(ped.walkPhase) * 0.48 * ped.walkAmp : 0.32;
          const handX = (isHangingLight ? 0.093 : 0.058) * pScale;
          const handY = (isHangingLight ? 0.148 : 0.258 - 0.125 * Math.cos(armAngR)) * pScale;
          const handZ = (isHangingLight ? 0.018 : -0.125 * Math.sin(armAngR)) * pScale;
          flashBodyOffset.set(handX, handY, handZ).applyQuaternion(dummyQuat).add(ped.pos);
          const beamPitch = isHangingLight ? 0.04 : 0.20 - armAngR * 0.45;
          const flashYaw = isHangingLight ? 0.0 : ped.yaw;
          flashEuler.set(beamPitch, flashYaw, 0, 'YXZ');
          flashBodyQuat.setFromEuler(flashEuler);
          dummyMat.compose(flashBodyOffset, flashBodyQuat, dummyScale);
          flashBodyInst.setMatrixAt(ped.slot, dummyMat);
          flashBodyOffset.add(sCarDir.set(0, 0, 0.022).applyQuaternion(flashBodyQuat));
          dummyMat.compose(flashBodyOffset, flashBodyQuat, dummyScale);
          flashBeamInst.setMatrixAt(ped.slot, dummyMat);
        } else {
          flashBodyInst.setMatrixAt(ped.slot, HIDDEN_MATRIX);
          flashBeamInst.setMatrixAt(ped.slot, HIDDEN_MATRIX);
        }
      }
    }

    if (pedDirty) {
      pedBodyInst.instanceMatrix.needsUpdate = true;
      pedAnimAttr.needsUpdate = true;
      if (sleighInst) sleighInst.instanceMatrix.needsUpdate = true;
      if (plushHornsInst) plushHornsInst.instanceMatrix.needsUpdate = true;
      if (flashBodyInst.visible) {
        flashBodyInst.instanceMatrix.needsUpdate = true;
        flashBeamInst.instanceMatrix.needsUpdate = true;
      }
    }

    if (updateExpTumblingHouses) updateExpTumblingHouses(dt, elapsedSec, camPos);

    if (activeSparkPed) {
      for (let si = 0; si < MAX_SPARKS; si++) {
        const a = elapsedSec * 28.0 + si * 1.73;
        const r = 0.08 + ((si * 0.37) % 0.16);
        const h = 0.10 + ((si * 0.29) % 0.26);
        sWaitPos.set(
          activeSparkPed.pos.x + Math.cos(a) * r,
          activeSparkPed.pos.y + h + Math.sin(a * 1.7) * 0.06,
          activeSparkPed.pos.z + Math.sin(a) * r
        );
        euler.set(Math.sin(a * 2.1) * 1.2, a, Math.cos(a * 1.9) * 1.2, 'YXZ');
        dummyQuat.setFromEuler(euler);
        dummyScale.setScalar(1.0 + 0.75 * Math.sin(elapsedSec * 40.0 + si));
        dummyMat.compose(sWaitPos, dummyQuat, dummyScale);
        sparkInst.setMatrixAt(si, dummyMat);
      }
      dummyScale.setScalar(1);
      sparkInst.instanceMatrix.needsUpdate = true;
      sparksActivePrev = true;
    } else if (sparksActivePrev) {
      for (let si = 0; si < MAX_SPARKS; si++) sparkInst.setMatrixAt(si, HIDDEN_MATRIX);
      sparkInst.instanceMatrix.needsUpdate = true;
      sparksActivePrev = false;
    }

    if (fireInst && expBoomTimer > 0) {
      expBoomTimer = Math.max(0, expBoomTimer - dt);
      const tSince = EXP_BOOM_DURATION - expBoomTimer;
      const lifeFrac = expBoomTimer / EXP_BOOM_DURATION;

      // 1. Dynamic crimson flash light illuminates surrounding terrain & forest
      if (blastLight) {
        blastLight.position.set(expBoomOrigin.x, expBoomOrigin.y + 1.8, expBoomOrigin.z);
        const flashBurst = Math.exp(-tSince * 4.5) * 44.0;
        const emberGlow = lifeFrac * (10.0 + 4.5 * Math.sin(elapsedSec * 29.0));
        blastLight.intensity = flashBurst + emberGlow;
      }

      // 2. Expanding crimson shockwave ring along terrain + blinding magma core
      if (blastRingMesh) {
        if (tSince < 1.35) {
          const ringT = tSince / 1.35;
          const rScale = 0.4 + Math.pow(ringT, 0.65) * 11.5;
          blastRingMesh.scale.set(rScale, 1.0 - ringT * 0.55, rScale);
          blastRingMesh.material.opacity = Math.max(0, (1.0 - ringT) * 0.92);
          blastRingMesh.visible = true;
        } else {
          blastRingMesh.visible = false;
        }
      }
      if (blastCoreMesh) {
        if (tSince < 0.78) {
          const coreT = tSince / 0.78;
          const cScale = coreT < 0.18 ? 0.8 + (coreT / 0.18) * 3.8 : 4.6 * (1.0 - (coreT - 0.18) / 0.82);
          blastCoreMesh.scale.setScalar(Math.max(0.05, cScale));
          blastCoreMesh.rotation.y += dt * 4.5;
          blastCoreMesh.material.opacity = Math.max(0, 1.0 - coreT * coreT);
          blastCoreMesh.visible = true;
        } else {
          blastCoreMesh.visible = false;
        }
      }

      // 3. Roiling volcanic crimson-ash mushroom plume
      if (blastPlumeInst) {
        for (let pi2 = 0; pi2 < expBlastPlumes.length; pi2++) {
          const pl = expBlastPlumes[pi2];
          pl.vx *= Math.max(0, 1 - dt * 0.72);
          pl.vz *= Math.max(0, 1 - dt * 0.72);
          pl.vy = pl.vy * Math.max(0, 1 - dt * 0.45) + 0.18 * dt;
          pl.x += pl.vx * dt;
          pl.y += pl.vy * dt;
          pl.z += pl.vz * dt;
          const grow = Math.min(1.0, tSince * 2.8);
          const fade = Math.min(1.0, lifeFrac * 2.2);
          sWaitPos.set(pl.x, pl.y, pl.z);
          euler.set(elapsedSec * 0.8 + pl.seed, elapsedSec * 1.1 + pl.seed * 1.7, pl.seed, 'YXZ');
          dummyQuat.setFromEuler(euler);
          dummyScale.setScalar(Math.max(0.02, pl.baseScale * grow * fade * (1.0 + tSince * 0.22)));
          dummyMat.compose(sWaitPos, dummyQuat, dummyScale);
          blastPlumeInst.setMatrixAt(pi2, dummyMat);

          // Shift cloud from blazing molten crimson -> dark blood-red -> charred apocalyptic ash
          const coolT = Math.min(1.0, (tSince + (1.0 - pl.heatBias) * 0.6) / 2.3);
          if (coolT < 0.42) {
            blastPlumeTmpColor.lerpColors(blastPlumeColorHot, blastPlumeColorCrimson, coolT / 0.42);
          } else {
            blastPlumeTmpColor.lerpColors(blastPlumeColorCrimson, blastPlumeColorAsh, (coolT - 0.42) / 0.58);
          }
          blastPlumeInst.setColorAt(pi2, blastPlumeTmpColor);
        }
        dummyScale.setScalar(1);
        blastPlumeInst.instanceMatrix.needsUpdate = true;
        if (blastPlumeInst.instanceColor) blastPlumeInst.instanceColor.needsUpdate = true;
      }

      // 4. Heavy molten red debris shards with terrain bounce
      for (let fi = 0; fi < expBoomShards.length; fi++) {
        const sh = expBoomShards[fi];
        sh.vy -= 4.2 * dt;
        sh.x += sh.vx * dt;
        sh.y += sh.vy * dt;
        sh.z += sh.vz * dt;
        const gy = sampleTerrainY(sh.x, sh.z);
        if (sh.y < gy + 0.05) {
          sh.y = gy + 0.05;
          sh.vx *= 0.62;
          sh.vz *= 0.62;
          sh.vy = Math.abs(sh.vy) * 0.36;
        }
        sh.rx += dt * 10.0;
        sh.ry += dt * 8.5;
        sWaitPos.set(sh.x, sh.y, sh.z);
        euler.set(sh.rx, sh.ry, sh.rx * 0.7, 'YXZ');
        dummyQuat.setFromEuler(euler);
        dummyScale.setScalar(sh.scale * Math.min(1.0, lifeFrac * 1.9));
        dummyMat.compose(sWaitPos, dummyQuat, dummyScale);
        fireInst.setMatrixAt(fi, dummyMat);
      }
      dummyScale.setScalar(1);
      fireInst.instanceMatrix.needsUpdate = true;
      fireActivePrev = true;
    } else if (fireInst && activeFirePed) {
      if (blastLight) blastLight.intensity = 0;
      if (blastRingMesh) blastRingMesh.visible = false;
      if (blastCoreMesh) blastCoreMesh.visible = false;
      if (fireColorsBlastMode) {
        for (let fi = 0; fi < MAX_FIRE; fi++) {
          fireInst.setColorAt(fi, fi % 2 === 0 ? new THREE.Color(5.5, 0.55, 0.08) : new THREE.Color(4.8, 1.35, 0.14));
        }
        if (fireInst.instanceColor) fireInst.instanceColor.needsUpdate = true;
        if (blastPlumeInst) {
          for (let pi2 = 0; pi2 < MAX_BLAST_PLUME; pi2++) blastPlumeInst.setMatrixAt(pi2, HIDDEN_MATRIX);
          blastPlumeInst.instanceMatrix.needsUpdate = true;
        }
        fireColorsBlastMode = false;
      }
      const fBackX = -Math.sin(activeFirePed.yaw);
      const fBackZ = -Math.cos(activeFirePed.yaw);
      const fRightX = -fBackZ;
      const fRightZ = fBackX;
      const fireIntensity = Math.min(2.2, 0.8 + (activeFirePed.sleighSpeed - 5.0) * 0.45);
      for (let fi = 0; fi < MAX_FIRE; fi++) {
        const phase = ((elapsedSec * 7.5 + fi * 0.31) % 1.0);
        const trail = phase * 0.85 * fireIntensity;
        const side = Math.sin(elapsedSec * 36.0 + fi * 2.1) * (0.04 + phase * 0.10);
        const lift = 0.04 + phase * 0.24 * fireIntensity;
        sWaitPos.set(
          activeFirePed.pos.x + fBackX * trail + fRightX * side,
          activeFirePed.pos.y + lift,
          activeFirePed.pos.z + fBackZ * trail + fRightZ * side
        );
        euler.set(elapsedSec * 9.0 + fi, fi * 1.3, elapsedSec * 7.0, 'YXZ');
        dummyQuat.setFromEuler(euler);
        dummyScale.setScalar((1.1 - phase * 0.85) * (0.85 + 0.35 * fireIntensity) * 0.65);
        dummyMat.compose(sWaitPos, dummyQuat, dummyScale);
        fireInst.setMatrixAt(fi, dummyMat);
      }
      dummyScale.setScalar(1);
      fireInst.instanceMatrix.needsUpdate = true;
      fireActivePrev = true;
    } else if (fireInst && fireActivePrev) {
      for (let fi = 0; fi < MAX_FIRE; fi++) fireInst.setMatrixAt(fi, HIDDEN_MATRIX);
      fireInst.instanceMatrix.needsUpdate = true;
      if (blastPlumeInst) {
        for (let pi2 = 0; pi2 < MAX_BLAST_PLUME; pi2++) blastPlumeInst.setMatrixAt(pi2, HIDDEN_MATRIX);
        blastPlumeInst.instanceMatrix.needsUpdate = true;
      }
      if (blastRingMesh) blastRingMesh.visible = false;
      if (blastCoreMesh) blastCoreMesh.visible = false;
      if (blastLight) blastLight.intensity = 0;
      fireActivePrev = false;
    }
    }
  }

  const worldBounds = new THREE.Sphere(new THREE.Vector3(0, 35, 0), 320);
  for (const inst of [
    skisInst,
    boardInst,
    stdBodyInst,
    aeroBodyInst,
    snbBodyInst,
    ...(ENABLE_PEDESTRIANS ? [pedBodyInst, sleighInst, flashBodyInst] : []),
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
    ...(ENABLE_PEDESTRIANS ? [pedBodyInst] : []),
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
    if (ENABLE_PEDESTRIANS && mesh === pedBodyInst) return instanceId < pedestrians.length ? skiers.length + instanceId : -1;
    if (mesh === ghostStdBodyInst) return ghostBodySlotToId.std[instanceId] ?? -1;
    if (mesh === ghostAeroBodyInst) return ghostBodySlotToId.aero[instanceId] ?? -1;
    if (mesh === ghostSnbBodyInst) return ghostBodySlotToId.snb[instanceId] ?? -1;
    if (mesh === ghostSkisInst) return ghostSkiSlotToId[instanceId] ?? -1;
    if (mesh === ghostBoardInst) return ghostBoardSlotToId[instanceId] ?? -1;
    return -1;
  }

  function getActivePeople() {
    return currentSeason === 'summer' ? summerRiders : winterPeople;
  }

  function getSkierStatus(skierId) {
    if (currentSeason === 'summer') {
      const r = summerRiders[skierId];
      return r ? `Riding ${liftSimData[0]?.name || 'Lift'}` : '';
    }
    const sk = winterPeople[skierId];
    if (!sk) return '';
    if (ENABLE_PEDESTRIANS && sk.isPedestrian) {
      if (sk.state === 'RIDE_UP' || sk.state === 'RIDE_DOWN') return `Riding ${liftSimData[0]?.name || 'Chairlift'}`;
      if (sk.state === 'WALK_OUT') return 'Walking to High West';
      if (sk.state === 'VIEWING') return 'Enjoying High West view';
      if (sk.state === 'TOWER_WALK_IN') return 'Approaching Radio Tower';
      if (sk.state === 'CLIMB_UP' || sk.state === 'CLIMB_DOWN') return 'Climbing Radio Tower';
      if (sk.state === 'TOWER_WATCH') return 'Watching horizon from tower';
      if (sk.state === 'ELECTROCUTED') return 'Electrocuted on tower!';
      if (sk.state === 'TOWER_FALL') return 'Falling from Radio Tower';
      if (sk.state === 'TOWER_LYING' || sk.state === 'TOWER_GETUP') return 'Recovering on snow';
      if (sk.state === 'WALK_BACK') return 'Walking back to Chairlift';
      if (sk.state === 'QUEUE_DOWN' || sk.state === 'QUEUE_UP' || sk.state === 'VALLEY_WAIT') {
        return 'Waiting for Chairlift';
      }
      if (sk.state === 'SLEIGH_WALK_UP') return 'Carrying sleigh to summit';
      if (sk.state === 'SLEIGH_MOUNT') return sk.isTempSleigher ? 'temp_slaigher mounting' : 'Getting on sleigh';
      if (sk.state === 'SLEIGH_RIDE_DOWN' || sk.state === 'SLEIGH_SHARP_TURN') {
        const kmh = Math.round((sk.sleighSpeed || 0) * 36);
        if (sk.isTempSleigher) return `temp_slaigher (${kmh} km/h)`;
        return sk.isCenterExpSleigher ? `Center sleigh experiment (${kmh} km/h)` : `Sledding down slope (${kmh} km/h)`;
      }
      if (sk.state === 'SLEIGH_ANNIHILATED') return 'Annihilated at 180+ km/h!';
      if (sk.state === 'SLEIGH_VANISHED') return sk.isTempSleigher ? 'temp_slaigher vanished in snow dust' : 'Vanished in snow dust';
      if (sk.state === 'SLEIGH_IDLE') return 'Idle sleigher';
      if (sk.state === 'SLEIGH_STOP') return sk.isTempSleigher ? 'temp_slaigher tumbling' : 'Stopping near forest';
      return 'Walking';
    }
    if (sk.state === 'ANNIHILATED') {
      return 'Annihilated by 180+ km/h sleigh!';
    }
    if (sk.state === 'EVACUATED') {
      return 'Evacuated by Medics';
    }
    if (sk.state === 'RESCUED') {
      return 'Being evacuated by Medics';
    }
    if (sk.state === 'RIDING') {
      if (sk.chairHang && sk.chairHangElapsed >= sk.chairHangDelay) return 'Hanging from Chairlift!';
      return `Riding ${liftSimData[sk.liftId]?.name || 'Lift'}`;
    }
    if (sk.state === 'CHAIR_FALL') {
      return 'Falling from Chairlift!';
    }
    if (sk.state === 'EXIT_GUIDE') {
      return `Exiting ${liftSimData[sk.liftId]?.name || 'Lift'}`;
    }
    if (sk.state === 'QUEUE_MID') {
      return 'Waiting at 12-та станція';
    }
    if (sk.state === 'QUEUE') {
      return `Queuing at ${liftSimData[sk.liftId]?.name || 'Lift'}`;
    }
    if (sk.state === 'FALLING') {
      if (sk.isInjured) return 'Injured — Help!';
      return sk.fallPhase === 'SQUAT_LYING' || sk.fallPhase === 'RIGHTING' ? 'Getting up' : 'Fallen';
    }
    if (sk.state === 'BRAKING') {
      return 'Braking';
    }
    if (sk.state === 'RESTING') {
      return 'Resting';
    }
    return sk.isSnowboarder ? 'Snowboarding' : 'Skiing';
  }

  function beginSkierRescue(sk) {
    if (!sk) return;
    if (sk.carrier && Array.isArray(sk.carrier.riders)) {
      const idx = sk.carrier.riders.indexOf(sk);
      if (idx >= 0) sk.carrier.riders.splice(idx, 1);
    }
    sk.carrier = null;
    for (let li = 0; li < liftQueues.length; li++) {
      const qIdx = liftQueues[li].indexOf(sk);
      if (qIdx >= 0) liftQueues[li].splice(qIdx, 1);
      const mqIdx = midQueues[li].indexOf(sk);
      if (mqIdx >= 0) midQueues[li].splice(mqIdx, 1);
    }
    sk.state = 'RESCUED';
    sk.fallPhase = '';
    sk.fallVx = 0;
    sk.fallVz = 0;
    sk.fallVy = 0;
    sk.helpDismissed = true;
    sk.hasLastTrail = false;
    sk.rescueGearHidden = true;
    helpTextManager.dismissForSkier(sk);
    writeGearMatrix(sk, HIDDEN_MATRIX, 0, 0, true);
  }

  function syncRescuedSkier(sk, pos, bodyMat, visible) {
    if (!sk || sk.state !== 'RESCUED') return;
    sk.pos.copy(pos);
    if (!visible) {
      if (sk.wasVisible) {
        hideSkierVisuals(sk, true);
        sk.wasVisible = false;
      }
      return;
    }
    if (!sk.rescueGearHidden) {
      writeGearMatrix(sk, HIDDEN_MATRIX, 0, 0, true);
      sk.rescueGearHidden = true;
    }
    sk.propelAmp = 0;
    writeBodyMatrix(sk, bodyMat, 0, 0, 0, 0, true);
    sk.wasVisible = true;
  }

  function finishSkierRescue(sk) {
    if (!sk) return;
    hideSkierVisuals(sk, true);
    sk.wasVisible = false;
    sk.isInjured = false;
    sk.helpDismissed = true;
    sk.rescueDispatched = true;
    sk.rescueGearHidden = false;
    sk.carrier = null;
    sk.fromChairFall = false;
    sk.fromTbarFall = false;
    sk.tbarFallLiftId = -1;
    sk.rejoiningRoute = false;
    sk.fallPhase = '';
    sk.fallPhaseT = 0;
    sk.fallLieAngle = 0;
    sk.squatAmt = 0;
    sk.roll = 0;
    sk.skiPitch = 0;
    sk.terrainRoll = 0;
    sk.hasLastTrail = false;
    sk.hasLastGrade = false;
    sk.posInitialized = false;
    sk.state = 'EVACUATED';
    helpTextManager.dismissForSkier(sk);
  }

  function removeMedicFromLifts(medic) {
    if (!medic) return;
    if (medic.carrier) {
      if (Array.isArray(medic.carrier.riders)) {
        const ri = medic.carrier.riders.indexOf(medic);
        if (ri >= 0) medic.carrier.riders.splice(ri, 1);
      }
      if (medic.carrier.guideRider === medic) {
        medic.carrier.guideRider = null;
        medic.carrier.isGuiding = false;
      }
      medic.carrier = null;
    }
    for (let li = 0; li < liftQueues.length; li++) {
      const q = liftQueues[li];
      const idx = q.indexOf(medic);
      if (idx >= 0) {
        q.splice(idx, 1);
        const ls = liftSimData[li];
        if (ls && !ls.isChair && !ls.isBabyLift) syncTbarBatch(ls, q);
      }
    }
  }

  function enqueueMedicsPriority(liftId, leadMedic, rearMedic) {
    const ls = liftSimData[liftId];
    if (!ls || !ls.active) return false;
    removeMedicFromLifts(leadMedic);
    removeMedicFromLifts(rearMedic);
    const list = [leadMedic, rearMedic];
    for (let k = 0; k < list.length; k++) {
      const m = list[k];
      m.state = 'QUEUE';
      m.liftId = liftId;
      m.queueSnap = false;
      m.carrier = null;
      m.tbarSwayLat = 0;
      m.tbarSwayVelLat = 0;
      m.tbarSwayBlend = 0;
      m.tbarSwayTrait = false;
    }
    let insertIdx = 0;
    const q = liftQueues[liftId];
    while (insertIdx < q.length && q[insertIdx]?.isMedic) {
      insertIdx++;
    }
    q.splice(insertIdx, 0, leadMedic, rearMedic);
    syncTbarBatch(ls, q);
    return true;
  }

  function getTbarQueueTargetInto(liftId, rider, outPos, outInfo) {
    const ls = liftSimData[liftId];
    const q = liftQueues[liftId];
    if (!ls || !q) return 0;
    if (!ls.isBabyLift) syncTbarBatch(ls, q);
    return computeTbarQueueSlotInto(ls, q, rider, outPos, outInfo);
  }

  return {
    group,
    updateSkiers,
    skiers,
    pedestrians,
    summerRiders,
    getActivePeople,
    setSeason,
    setNightGlow,
    pickableMeshes,
    resolveSkierId,
    getSkierStatus,
    pickHelpAtClientXY: (cx, cy, cam, domEl, maxPx) => helpTextManager.pickHelpAtClientXY(cx, cy, cam, domEl, maxPx),
    dismissHelpForSkier: (sk) => helpTextManager.dismissForSkier(sk),
    beginSkierRescue,
    syncRescuedSkier,
    finishSkierRescue,
    enqueueMedicsPriority,
    removeMedicFromLifts,
    getTbarQueueTargetInto,
    summonSleigherAt,
    defocusTempSleigher,
  };
}
