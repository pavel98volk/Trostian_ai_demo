import * as THREE from 'three';
import { HIDDEN_MATRIX } from './culling.js';

function mergeGeometriesSimple(geos) {
  let totalVerts = 0;
  let totalIdx = 0;
  for (const g of geos) {
    totalVerts += g.attributes.position.count;
    totalIdx += g.index ? g.index.count : g.attributes.position.count;
  }
  const pos = new Float32Array(totalVerts * 3);
  const norm = new Float32Array(totalVerts * 3);
  const uv = new Float32Array(totalVerts * 2);
  const idx = new Uint32Array(totalIdx);

  let vOff = 0;
  let iOff = 0;
  for (const g of geos) {
    const p = g.attributes.position.array;
    const n = g.attributes.normal.array;
    const u = g.attributes.uv ? g.attributes.uv.array : null;
    const count = g.attributes.position.count;
    pos.set(p, vOff * 3);
    norm.set(n, vOff * 3);
    if (u) uv.set(u, vOff * 2);
    if (g.index) {
      const gi = g.index.array;
      for (let k = 0; k < gi.length; k++) idx[iOff + k] = gi[k] + vOff;
      iOff += gi.length;
    } else {
      for (let k = 0; k < count; k++) idx[iOff + k] = vOff + k;
      iOff += count;
    }
    vOff += count;
  }
  const merged = new THREE.BufferGeometry();
  merged.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  merged.setAttribute('normal', new THREE.BufferAttribute(norm, 3));
  merged.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
  merged.setIndex(new THREE.BufferAttribute(idx, 1));
  return merged;
}

function addCylinderBetween(geos, a, b, rBot, rTop, segs = 6) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 1e-4) return;
  const g = new THREE.CylinderGeometry(rTop, rBot, len, segs);
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const quat = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.clone().normalize());
  const mat = new THREE.Matrix4().compose(mid, quat, new THREE.Vector3(1, 1, 1));
  g.applyMatrix4(mat);
  geos.push(g);
}

function addBoxInFrame(geos, frameMat, lx, ly, lz, w, h, d, rz = 0) {
  const g = new THREE.BoxGeometry(w, h, d);
  if (rz !== 0) g.rotateZ(rz);
  g.translate(lx, ly, lz);
  g.applyMatrix4(frameMat);
  geos.push(g);
}

function addTrapezoidPortal(geos, cx, cz, fallbackY, topY, rightVec, topHalf, botHalf, sampleTerrainY, withBraces = true) {
  const lxTop = cx - rightVec.x * topHalf;
  const lzTop = cz - rightVec.z * topHalf;
  const rxTop = cx + rightVec.x * topHalf;
  const rzTop = cz + rightVec.z * topHalf;
  const lxBot = cx - rightVec.x * botHalf;
  const lzBot = cz - rightVec.z * botHalf;
  const rxBot = cx + rightVec.x * botHalf;
  const rzBot = cz + rightVec.z * botHalf;

  const yL = sampleTerrainY ? sampleTerrainY(lxBot, lzBot) : fallbackY;
  const yR = sampleTerrainY ? sampleTerrainY(rxBot, rzBot) : fallbackY;

  const lTop = new THREE.Vector3(lxTop, topY, lzTop);
  const rTop = new THREE.Vector3(rxTop, topY, rzTop);
  const lBot = new THREE.Vector3(lxBot, yL - 0.32, lzBot);
  const rBot = new THREE.Vector3(rxBot, yR - 0.32, rzBot);

  addCylinderBetween(geos, lBot, lTop, 0.056, 0.042, 4);
  addCylinderBetween(geos, rBot, rTop, 0.056, 0.042, 4);
  addCylinderBetween(geos, lTop, rTop, 0.044, 0.044, 4);

  if (withBraces) {
    const lIn = lTop.clone().lerp(rTop, 0.28);
    const rIn = rTop.clone().lerp(lTop, 0.28);
    const lLo = lTop.clone().lerp(lBot, Math.min(0.45, 0.26 / Math.max(0.4, lTop.y - lBot.y)));
    const rLo = rTop.clone().lerp(rBot, Math.min(0.45, 0.26 / Math.max(0.4, rTop.y - rBot.y)));
    addCylinderBetween(geos, lLo, lIn, 0.020, 0.020, 4);
    addCylinderBetween(geos, rLo, rIn, 0.020, 0.020, 4);
  }
  return { lTop, rTop };
}

export function buildSkiLifts(liftsData, metalMat, sampleTerrainY) {
  const group = new THREE.Group();
  const blueMetalGeos = [];
  const redMetalGeos = [];
  const stationWoodGeos = [];
  const stationSnowGeos = [];
  const darkGeos = [];
  const cableGeos = [];
  const stationWheels = [];

  const bluePillarMat = new THREE.MeshStandardMaterial({
    color: 0x2464a8,
    roughness: 0.60,
    metalness: 0.34,
    roughnessMap: metalMat?.roughnessMap || null,
  });
  const redTopMat = new THREE.MeshStandardMaterial({
    color: 0xc42b26,
    roughness: 0.56,
    metalness: 0.32,
    roughnessMap: metalMat?.roughnessMap || null,
  });
  const cableMat = new THREE.MeshStandardMaterial({
    color: 0x26292e,
    roughness: 0.55,
    metalness: 0.65,
  });
  const darkWheelMat = new THREE.MeshStandardMaterial({
    color: 0x33373d,
    roughness: 0.65,
    metalness: 0.45,
  });
  const tbarStemMat = new THREE.MeshStandardMaterial({
    color: 0xe86a17,
    roughness: 0.48,
    metalness: 0.12,
  });
  const chairMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.46,
    metalness: 0.24,
  });

  const stationWoodMat = new THREE.MeshStandardMaterial({
    color: 0x5c412b,
    roughness: 0.85,
    metalness: 0.04,
  });
  const stationSnowMat = new THREE.MeshStandardMaterial({
    color: 0xf1f6fc,
    roughness: 0.62,
    metalness: 0.02,
  });
  const liftSimData = [];
  const yUp = new THREE.Vector3(0, 1, 0);
  const frameRotMat = new THREE.Matrix4();
  const frameTransMat = new THREE.Matrix4();

  for (const lift of liftsData) {
    const isChair = lift.type === 'chair_lift';
    const isRopeTow = lift.type === 'rope_tow';
    const poleH = isChair ? 1.85 : isRopeTow ? 0.95 : 1.50;
    const crossHalf = isChair ? 0.27 : isRopeTow ? 0.14 : 0.22;
    const rBot = isChair ? 0.085 : 0.062;
    const rTop = isChair ? 0.055 : 0.040;

    const pylons = lift.pylons;
    const upCablePts = [];
    const downCablePts = [];

    for (let i = 0; i < pylons.length; i++) {
      const p = pylons[i];
      const effPoleH = isChair && p.is_mid_station ? 0.88 : poleH;
      const top = new THREE.Vector3(p.pos[0], p.pos[1] + effPoleH, p.pos[2]);

      const i0 = Math.max(0, i - 1);
      const i1 = Math.min(pylons.length - 1, i + 1);
      const tVec = new THREE.Vector3(
        pylons[i1].pos[0] - pylons[i0].pos[0],
        0,
        pylons[i1].pos[2] - pylons[i0].pos[2]
      ).normalize();
      const rightVec = new THREE.Vector3(-tVec.z, 0, tVec.x);

      const cLeft = top.clone().addScaledVector(rightVec, -crossHalf);
      const cRight = top.clone().addScaledVector(rightVec, crossHalf);

      if (isChair) {
        // Chairlift pillars: painted blue main shaft + red crossarm top assembly
        const base = new THREE.Vector3(p.pos[0], p.pos[1] - 0.18, p.pos[2]);
        const collarBot = top.clone().add(new THREE.Vector3(0, -0.14, 0));
        addCylinderBetween(blueMetalGeos, base, collarBot, rBot, rTop * 1.04, 6);

        const capTop = top.clone().add(new THREE.Vector3(0, 0.03, 0));
        addCylinderBetween(redMetalGeos, collarBot, capTop, rTop * 1.08, rTop * 1.04, 6);
        addCylinderBetween(redMetalGeos, cLeft, cRight, 0.030, 0.030, 5);

        const neck = top.clone().add(new THREE.Vector3(0, -0.35, 0));
        addCylinderBetween(redMetalGeos, neck, cLeft.clone().lerp(top, 0.25), 0.019, 0.019, 4);
        addCylinderBetween(redMetalGeos, neck, cRight.clone().lerp(top, 0.25), 0.019, 0.019, 4);
      } else if (!isRopeTow && p.is_station) {
        // Ultra-low-poly 4-leg trapezoidal double-П бугель station with hut-like snow roof
        const stTopY = top.y + 0.06;
        const spanHalf = 0.24;
        const topLegHalf = crossHalf + 0.13;
        const botLegHalf = topLegHalf + 0.12;
        const fwd = addTrapezoidPortal(
          blueMetalGeos,
          p.pos[0] + tVec.x * spanHalf,
          p.pos[2] + tVec.z * spanHalf,
          p.pos[1],
          stTopY,
          rightVec,
          topLegHalf,
          botLegHalf,
          sampleTerrainY,
          false
        );
        const bck = addTrapezoidPortal(
          blueMetalGeos,
          p.pos[0] - tVec.x * spanHalf,
          p.pos[2] - tVec.z * spanHalf,
          p.pos[1],
          stTopY,
          rightVec,
          topLegHalf,
          botLegHalf,
          sampleTerrainY,
          false
        );
        addCylinderBetween(blueMetalGeos, fwd.lTop, bck.lTop, 0.040, 0.040, 4);
        addCylinderBetween(blueMetalGeos, fwd.rTop, bck.rTop, 0.040, 0.040, 4);

        // Minimal pitched gable hut roof mounted atop the 4-leg blue frame (open ends for cable clearance)
        frameRotMat.makeBasis(rightVec.clone().negate(), yUp, tVec);
        frameTransMat.makeTranslation(p.pos[0], stTopY + 0.03, p.pos[2]);
        const roofMat = frameTransMat.clone().multiply(frameRotMat);
        const pitch = 0.44;
        const slopeRun = topLegHalf * 1.48;
        const roofLen = spanHalf * 2.0 + 0.30;
        const slopeOffX = Math.cos(pitch) * slopeRun * 0.5;
        const halfRise = Math.sin(pitch) * slopeRun * 0.5;
        addBoxInFrame(stationWoodGeos, roofMat, -slopeOffX, halfRise, 0, slopeRun, 0.028, roofLen, pitch);
        addBoxInFrame(stationWoodGeos, roofMat, slopeOffX, halfRise, 0, slopeRun, 0.028, roofLen, -pitch);
        addBoxInFrame(stationSnowGeos, roofMat, -slopeOffX, halfRise + 0.036, 0, slopeRun * 1.04, 0.052, roofLen + 0.03, pitch);
        addBoxInFrame(stationSnowGeos, roofMat, slopeOffX, halfRise + 0.036, 0, slopeRun * 1.04, 0.052, roofLen + 0.03, -pitch);
        addBoxInFrame(stationSnowGeos, roofMat, 0, halfRise * 2.0 + 0.044, 0, 0.09, 0.048, roofLen + 0.03, 0);
      } else if (!isRopeTow) {
        // Intermediate бугель (T-bar) pillars: slightly trapezoidal blue П-shaped portal frames
        const topLegHalf = crossHalf + 0.12;
        const botLegHalf = topLegHalf + 0.12;
        addTrapezoidPortal(
          blueMetalGeos,
          p.pos[0],
          p.pos[2],
          p.pos[1],
          top.y,
          rightVec,
          topLegHalf,
          botLegHalf,
          sampleTerrainY,
          true
        );
      } else {
        // Rope tow T-pole in matching blue
        const base = new THREE.Vector3(p.pos[0], p.pos[1] - 0.18, p.pos[2]);
        addCylinderBetween(blueMetalGeos, base, top, rBot, rTop, 6);
        addCylinderBetween(blueMetalGeos, cLeft, cRight, 0.026, 0.026, 5);
      }

      if (p.is_station) {
        stationWheels.push({
          liftIdx: liftSimData.length,
          pos: new THREE.Vector3(top.x, top.y - 0.07, top.z),
          radius: crossHalf * 0.95,
          wasVisible: true,
        });
      } else {
        for (const endPt of [cLeft, cRight]) {
          const sheave = new THREE.CylinderGeometry(0.055, 0.055, 0.03, 10);
          sheave.rotateZ(Math.PI * 0.5);
          const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), rightVec);
          sheave.applyQuaternion(q);
          sheave.translate(endPt.x, isChair || isRopeTow ? endPt.y : endPt.y - 0.04, endPt.z);
          darkGeos.push(sheave);
        }
      }

      const cableYOff = isChair || isRopeTow ? 0.02 : -0.02;
      upCablePts.push(cRight.clone().add(new THREE.Vector3(0, cableYOff, 0)));
      downCablePts.push(cLeft.clone().add(new THREE.Vector3(0, cableYOff, 0)));
    }

    const buildCableSamples = (pts) => {
      const samples = [];
      let totalLen = 0;
      const cumLens = [0];
      for (let i = 0; i < pts.length - 1; i++) {
        const a = pts[i];
        const b = pts[i + 1];
        const spanLen = a.distanceTo(b);
        const subSegs = 4;
        for (let s = 0; s < subSegs; s++) {
          const t0 = s / subSegs;
          const t1 = (s + 1) / subSegs;
          const pA = new THREE.Vector3().lerpVectors(a, b, t0);
          const pB = new THREE.Vector3().lerpVectors(a, b, t1);
          const sag0 = 0.14 * Math.sin(Math.PI * t0) * Math.min(spanLen / 10, 1.4);
          const sag1 = 0.14 * Math.sin(Math.PI * t1) * Math.min(spanLen / 10, 1.4);
          pA.y -= sag0;
          pB.y -= sag1;
          addCylinderBetween(cableGeos, pA, pB, 0.013, 0.013, 4);
          if (samples.length === 0) samples.push(pA.clone());
          totalLen += pA.distanceTo(pB);
          samples.push(pB.clone());
          cumLens.push(totalLen);
        }
      }
      return { samples, cumLens, totalLen };
    };

    const upCable = buildCableSamples(upCablePts);
    const downCable = buildCableSamples(downCablePts.slice().reverse());

    const bounds = new THREE.Box3();
    for (const p of upCable.samples) bounds.expandByPoint(p);
    for (const p of downCable.samples) bounds.expandByPoint(p);
    bounds.expandByScalar(1.8);

    const spacing = isChair ? 2.55 : isRopeTow ? 1.55 : 1.65;
    const nCarriers = Math.max(4, Math.floor(upCable.totalLen / spacing));

    const activeSpeedU = isChair ? 0.62 : isRopeTow ? 0.55 : 0.72;
    liftSimData.push({
      id: lift.id,
      name: lift.name,
      type: lift.type,
      isChair,
      active: !isRopeTow,
      activeSpeedU,
      poleH,
      crossHalf,
      upCable,
      downCable,
      bounds,
      nCarriers,
      speedU: isRopeTow ? 0 : activeSpeedU,
      phase: 0,
      carriers: [],
      midStation: lift.mid_station || null,
    });
  }

  const blueMetalMesh = new THREE.Mesh(mergeGeometriesSimple(blueMetalGeos), bluePillarMat);
  blueMetalMesh.castShadow = true;
  blueMetalMesh.receiveShadow = true;
  group.add(blueMetalMesh);

  if (redMetalGeos.length > 0) {
    const redMetalMesh = new THREE.Mesh(mergeGeometriesSimple(redMetalGeos), redTopMat);
    redMetalMesh.castShadow = true;
    redMetalMesh.receiveShadow = true;
    group.add(redMetalMesh);
  }

  if (stationWoodGeos.length > 0) {
    const stationWoodMesh = new THREE.Mesh(mergeGeometriesSimple(stationWoodGeos), stationWoodMat);
    stationWoodMesh.castShadow = true;
    stationWoodMesh.receiveShadow = true;
    group.add(stationWoodMesh);
  }

  let stationSnowMesh = null;
  if (stationSnowGeos.length > 0) {
    stationSnowMesh = new THREE.Mesh(mergeGeometriesSimple(stationSnowGeos), stationSnowMat);
    stationSnowMesh.castShadow = true;
    stationSnowMesh.receiveShadow = true;
    group.add(stationSnowMesh);
  }

  const darkMesh = new THREE.Mesh(mergeGeometriesSimple(darkGeos), darkWheelMat);
  darkMesh.castShadow = true;
  group.add(darkMesh);

  // Rotating station center bullwheels (shared single InstancedMesh)
  const wheelParts = [
    new THREE.CylinderGeometry(1.0, 1.0, 0.045, 10),
    new THREE.BoxGeometry(1.92, 0.024, 0.14),
    new THREE.BoxGeometry(0.14, 0.024, 1.92),
    new THREE.CylinderGeometry(0.24, 0.24, 0.075, 8),
  ];
  const stationWheelInst = new THREE.InstancedMesh(mergeGeometriesSimple(wheelParts), darkWheelMat, Math.max(1, stationWheels.length));
  stationWheelInst.count = stationWheels.length;
  group.add(stationWheelInst);

  const cableMesh = new THREE.Mesh(mergeGeometriesSimple(cableGeos), cableMat);
  group.add(cableMesh);

  let totalTbars = 0;
  let totalChairs = 0;
  for (const ls of liftSimData) {
    if (ls.isChair) totalChairs += ls.nCarriers * 2;
    else totalTbars += ls.nCarriers * 2;
  }

  // Three-part dynamic T-bar meshes:
  // 1) Retractable dark rope: unit cylinder Y in [0, 1] from orange stem top up to cable
  const cordGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 1.0, 4);
  cordGeo.translate(0, 0.5, 0);
  const tbarCordInst = new THREE.InstancedMesh(cordGeo, darkWheelMat, totalTbars);

  // 2) Orange central handle stem: unit cylinder Y in [0, 1] rising from sitting bar
  const stemGeo = new THREE.CylinderGeometry(0.0145, 0.0145, 1.0, 5);
  stemGeo.translate(0, 0.5, 0);
  const tbarStemInst = new THREE.InstancedMesh(stemGeo, tbarStemMat, totalTbars);

  // 3) Dark horizontal T-bar sitting stick: 0.30 units wide along X
  const stickGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.30, 5);
  stickGeo.rotateZ(Math.PI * 0.5);
  const tbarStickInst = new THREE.InstancedMesh(stickGeo, darkWheelMat, totalTbars);

  // Authentic Trostian single-chair prototype:
  // Part A: Curved S-shaped metal hanger bar + grip + armrest frame
  const hangerParts = [];
  addCylinderBetween(hangerParts, new THREE.Vector3(0, 0, -0.045), new THREE.Vector3(0, 0, 0.045), 0.015, 0.015, 5);
  addCylinderBetween(hangerParts, new THREE.Vector3(0, -0.025, 0), new THREE.Vector3(0, -0.004, 0), 0.022, 0.022, 6);
  const sBarPts = [
    new THREE.Vector3(0, -0.008, 0),
    new THREE.Vector3(-0.088, -0.042, 0),
    new THREE.Vector3(-0.088, -0.125, 0),
    new THREE.Vector3(0.104, -0.235, 0),
    new THREE.Vector3(0.104, -0.575, 0),
    new THREE.Vector3(0.075, -0.600, 0),
    new THREE.Vector3(-0.082, -0.600, 0),
  ];
  for (let i = 0; i < sBarPts.length - 1; i++) {
    addCylinderBetween(hangerParts, sBarPts[i], sBarPts[i + 1], 0.0115, 0.0115, 5);
  }
  // Thin outer armrest & backrest frame rim
  addCylinderBetween(hangerParts, new THREE.Vector3(-0.088, -0.575, 0.062), new THREE.Vector3(-0.088, -0.495, 0.062), 0.008, 0.008, 4);
  addCylinderBetween(hangerParts, new THREE.Vector3(-0.088, -0.495, 0.062), new THREE.Vector3(-0.088, -0.495, -0.064), 0.008, 0.008, 4);
  addCylinderBetween(hangerParts, new THREE.Vector3(-0.088, -0.575, -0.064), new THREE.Vector3(-0.088, -0.415, -0.064), 0.008, 0.008, 4);
  addCylinderBetween(hangerParts, new THREE.Vector3(0.088, -0.575, -0.064), new THREE.Vector3(0.088, -0.415, -0.064), 0.008, 0.008, 4);
  addCylinderBetween(hangerParts, new THREE.Vector3(-0.088, -0.415, -0.064), new THREE.Vector3(0.088, -0.415, -0.064), 0.008, 0.008, 4);

  // Slatted seat pan & backrest merged into one monochrome chair prototype (grip + S-bar + frame + slats)
  const seatPan = new THREE.BoxGeometry(0.165, 0.026, 0.132);
  seatPan.translate(0, -0.574, 0.0);
  hangerParts.push(seatPan);
  for (const slatY of [-0.528, -0.492, -0.456, -0.424]) {
    const slat = new THREE.BoxGeometry(0.160, 0.022, 0.018);
    slat.translate(0, slatY, -0.062);
    hangerParts.push(slat);
  }
  const chairInst = new THREE.InstancedMesh(mergeGeometriesSimple(hangerParts), chairMat, totalChairs);

  const seatPalette = [
    new THREE.Color('#e6b822'), // Yellow
    new THREE.Color('#266ab8'), // Blue
    new THREE.Color('#c92c28'), // Red
  ];
  for (let i = 0; i < totalChairs; i++) {
    chairInst.setColorAt(i, seatPalette[i % 3]);
  }
  if (chairInst.instanceColor) chairInst.instanceColor.needsUpdate = true;

  group.add(tbarCordInst, tbarStemInst, tbarStickInst, chairInst);
  for (const inst of [stationWheelInst, tbarCordInst, tbarStemInst, tbarStickInst, chairInst]) {
    inst.frustumCulled = false;
  }

  let tIdx = 0;
  let cIdx = 0;
  for (const ls of liftSimData) {
    for (let k = 0; k < ls.nCarriers; k++) {
      ls.carriers.push({
        baseU: k / ls.nCarriers,
        side: 'up',
        instIdx: ls.isChair ? cIdx++ : tIdx++,
        riders: [],
        isOccupied: false,
        barPos: new THREE.Vector3(),
        barYaw: 0,
        wasVisible: true,
      });
      ls.carriers.push({
        baseU: k / ls.nCarriers,
        side: 'down',
        instIdx: ls.isChair ? cIdx++ : tIdx++,
        riders: [],
        isOccupied: false,
        barPos: new THREE.Vector3(),
        barYaw: 0,
        wasVisible: true,
      });
    }
  }

  function sampleCableInto(cable, u, outPos, outDir) {
    const sTarget = (((u % 1) + 1) % 1) * cable.totalLen;
    const cl = cable.cumLens;
    let lo = 0;
    let hi = cl.length - 1;
    while (lo + 1 < hi) {
      const mid = (lo + hi) >> 1;
      if (cl[mid] <= sTarget) lo = mid;
      else hi = mid;
    }
    const segLen = Math.max(cl[hi] - cl[lo], 1e-5);
    const alpha = (sTarget - cl[lo]) / segLen;
    outPos.lerpVectors(cable.samples[lo], cable.samples[hi], alpha);
    outDir.subVectors(cable.samples[hi], cable.samples[lo]).normalize();
  }

  // Reusable scratch math objects (zero per-frame allocations)
  const sPos = new THREE.Vector3();
  const sDir = new THREE.Vector3();
  const sBar = new THREE.Vector3();
  const sStemTop = new THREE.Vector3();
  const sDiff = new THREE.Vector3();
  const sQuat = new THREE.Quaternion();
  const sScale = new THREE.Vector3(1, 1, 1);
  const sMat = new THREE.Matrix4();
  const yAxis = new THREE.Vector3(0, 1, 0);

  // Initialize inactive lifts (e.g. deactivated rope tow) so they can be skipped every frame
  {
    let initWheelsDirty = false;
    let initTbarsDirty = false;
    let initChairsDirty = false;
    for (let li = 0; li < liftSimData.length; li++) {
      const ls = liftSimData[li];
      if (ls.active) continue;
      for (const car of ls.carriers) {
        car.wasVisible = false;
        if (ls.isChair) {
          chairInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          initChairsDirty = true;
        } else {
          tbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          tbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          tbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          initTbarsDirty = true;
        }
      }
      for (let i = 0; i < stationWheels.length; i++) {
        const sw = stationWheels[i];
        if (sw.liftIdx !== li) continue;
        sQuat.setFromAxisAngle(yAxis, 0);
        sScale.set(sw.radius, 1, sw.radius);
        sMat.compose(sw.pos, sQuat, sScale);
        stationWheelInst.setMatrixAt(i, sMat);
        initWheelsDirty = true;
      }
    }
    if (initWheelsDirty) stationWheelInst.instanceMatrix.needsUpdate = true;
    if (initTbarsDirty) {
      tbarCordInst.instanceMatrix.needsUpdate = true;
      tbarStemInst.instanceMatrix.needsUpdate = true;
      tbarStickInst.instanceMatrix.needsUpdate = true;
    }
    if (initChairsDirty) chairInst.instanceMatrix.needsUpdate = true;
  }

  function writeCarrierPose(ls, car, sPosOut, sDirOut) {
    const u = (car.baseU + ls.phase) % 1.0;
    const cable = car.side === 'up' ? ls.upCable : ls.downCable;
    sampleCableInto(cable, u, sPosOut, sDirOut);

    if (ls.isChair) {
      const yaw = Math.atan2(sDirOut.x, sDirOut.z);
      sQuat.setFromAxisAngle(yAxis, yaw);
      sScale.set(1, 1, 1);
      sMat.compose(sPosOut, sQuat, sScale);
      chairInst.setMatrixAt(car.instIdx, sMat);
      return 'chair';
    }

    let yaw;
    if (car.isOccupied) {
      sBar.copy(car.barPos);
      yaw = car.barYaw;
    } else {
      // Empty T-bar: spring-reel retracted neatly beneath cable
      sBar.set(sPosOut.x, sPosOut.y - 0.32, sPosOut.z);
      yaw = Math.atan2(sDirOut.x, sDirOut.z);
    }

    sDiff.subVectors(sPosOut, sBar);
    const totalLen = Math.max(0.05, sDiff.length());
    sDiff.multiplyScalar(1.0 / totalLen);
    const stemLen = car.isOccupied ? Math.min(0.28, totalLen * 0.40) : Math.min(0.18, totalLen * 0.55);
    const ropeLen = Math.max(0.02, totalLen - stemLen);
    sQuat.setFromUnitVectors(yAxis, sDiff);

    sScale.set(1, stemLen, 1);
    sMat.compose(sBar, sQuat, sScale);
    tbarStemInst.setMatrixAt(car.instIdx, sMat);

    sStemTop.copy(sBar).addScaledVector(sDiff, stemLen);
    sScale.set(1, ropeLen, 1);
    sMat.compose(sStemTop, sQuat, sScale);
    tbarCordInst.setMatrixAt(car.instIdx, sMat);

    sQuat.setFromAxisAngle(yAxis, yaw);
    sScale.set(1, 1, 1);
    sMat.compose(sBar, sQuat, sScale);
    tbarStickInst.setMatrixAt(car.instIdx, sMat);
    return 'tbar';
  }

  function advanceLifts(dt) {
    for (const ls of liftSimData) {
      if (!ls.active || ls.speedU === 0) continue;
      ls.phase = (ls.phase + (dt * ls.speedU) / ls.upCable.totalLen) % 1.0;
    }
  }

  function setLiftActive(liftId, active, { hideCarriers = true } = {}) {
    const ls = liftSimData.find((l) => l.id === liftId);
    if (!ls) return false;
    const nextActive = Boolean(active);
    if (ls.active === nextActive && (nextActive || !hideCarriers)) return nextActive;
    ls.active = nextActive;
    ls.speedU = nextActive ? ls.activeSpeedU : 0;
    let chairsDirty = false;
    let tbarsDirty = false;
    for (const car of ls.carriers) {
      if (!nextActive) {
        car.isOccupied = false;
        car.riders.length = 0;
        if (hideCarriers) {
          car.wasVisible = false;
          if (ls.isChair) {
            chairInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
            chairsDirty = true;
          } else {
            tbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
            tbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
            tbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
            tbarsDirty = true;
          }
        } else {
          car.wasVisible = true;
          const kind = writeCarrierPose(ls, car, sPos, sDir);
          if (kind === 'chair') chairsDirty = true;
          else tbarsDirty = true;
        }
      } else {
        car.wasVisible = false;
      }
    }
    if (chairsDirty) chairInst.instanceMatrix.needsUpdate = true;
    if (tbarsDirty) {
      tbarCordInst.instanceMatrix.needsUpdate = true;
      tbarStemInst.instanceMatrix.needsUpdate = true;
      tbarStickInst.instanceMatrix.needsUpdate = true;
    }
    return nextActive;
  }

  function setSnowVisible(visible) {
    if (stationSnowMesh) stationSnowMesh.visible = Boolean(visible);
  }

  function setSeason(season) {
    const isSummer = season === 'summer';
    for (const ls of liftSimData) {
      if (ls.type === 't-bar') {
        if (isSummer) {
          setLiftActive(ls.id, false, { hideCarriers: false });
        } else {
          setLiftActive(ls.id, true);
        }
      }
    }
  }

  function updateCarrierVisuals(culler = null) {
    let chairsDirty = false;
    let tbarsDirty = false;
    let wheelsDirty = false;

    const hideCarrier = (ls, car) => {
      if (ls.isChair) {
        chairInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        chairsDirty = true;
      } else {
        tbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarsDirty = true;
      }
    };

    for (const ls of liftSimData) {
      if (!ls.active) continue;
      const liftVisible = !culler || culler.isBoxInVisualView(ls.bounds);
      if (!liftVisible) {
        for (const car of ls.carriers) {
          if (car.wasVisible) {
            hideCarrier(ls, car);
            car.wasVisible = false;
          }
          if (culler) culler.stats.carriersCulled++;
        }
        continue;
      }

      for (const car of ls.carriers) {
        const u = (car.baseU + ls.phase) % 1.0;
        const cable = car.side === 'up' ? ls.upCable : ls.downCable;
        sampleCableInto(cable, u, sPos, sDir);

        const visible = !culler || culler.isInVisualView(sPos, 1.4);
        if (!visible) {
          if (car.wasVisible) {
            hideCarrier(ls, car);
            car.wasVisible = false;
          }
          if (culler) culler.stats.carriersCulled++;
          continue;
        }

        car.wasVisible = true;
        if (culler) culler.stats.carriersVisible++;

        const kind = writeCarrierPose(ls, car, sPos, sDir);
        if (kind === 'chair') chairsDirty = true;
        else tbarsDirty = true;
      }
    }

    for (let i = 0; i < stationWheels.length; i++) {
      const sw = stationWheels[i];
      const ls = liftSimData[sw.liftIdx];
      if (!ls || !ls.active) continue;
      const visible = !culler || culler.isInVisualView(sw.pos, 1.0);
      if (!visible) {
        if (sw.wasVisible) {
          stationWheelInst.setMatrixAt(i, HIDDEN_MATRIX);
          wheelsDirty = true;
          sw.wasVisible = false;
        }
        if (culler) culler.stats.wheelsCulled++;
        continue;
      }

      sw.wasVisible = true;
      if (culler) culler.stats.wheelsVisible++;
      const angle = (ls.phase * ls.upCable.totalLen) / sw.radius;
      sQuat.setFromAxisAngle(yAxis, -angle);
      sScale.set(sw.radius, 1, sw.radius);
      sMat.compose(sw.pos, sQuat, sScale);
      stationWheelInst.setMatrixAt(i, sMat);
      wheelsDirty = true;
    }

    if (wheelsDirty) stationWheelInst.instanceMatrix.needsUpdate = true;
    if (tbarsDirty) {
      tbarCordInst.instanceMatrix.needsUpdate = true;
      tbarStemInst.instanceMatrix.needsUpdate = true;
      tbarStickInst.instanceMatrix.needsUpdate = true;
    }
    if (chairsDirty) chairInst.instanceMatrix.needsUpdate = true;
  }

  function getCarrierPoseInto(liftState, car, outPos, outDir) {
    const u = (car.baseU + liftState.phase) % 1.0;
    const cable = car.side === 'up' ? liftState.upCable : liftState.downCable;
    sampleCableInto(cable, u, outPos, outDir);
    return u;
  }

  return {
    group,
    liftSimData,
    advanceLifts,
    updateCarrierVisuals,
    getCarrierPoseInto,
    sampleCableInto,
    setLiftActive,
    setSnowVisible,
    setSeason,
  };
}
