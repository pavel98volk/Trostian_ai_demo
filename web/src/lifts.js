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
  const WEST_TBAR_IDS = new Set([2, 3, 4, 6]);
  const WEST_BOT_EXTEND_U = 0.55;
  const LOW_WEST_RAMP_START_OFFSET_U = 1.20;
  const LOW_WEST_RAMP_END_OFFSET_U = 0.30;

  const group = new THREE.Group();
  const blueMetalGeos = [];
  const redMetalGeos = [];
  const stationWoodGeos = [];
  const stationSnowGeos = [];
  const rampWoodGeos = [];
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
  const rampSnowUniform = { value: 1.0 };
  const rampWoodMat = new THREE.MeshStandardMaterial({
    color: 0xc9a97e,
    roughness: 0.84,
    metalness: 0.02,
    flatShading: true,
  });
  rampWoodMat.customProgramCacheKey = () => 'tbar_ramp_wood_snow_v1';
  rampWoodMat.onBeforeCompile = (shader) => {
    shader.uniforms.uRampSnow = rampSnowUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vRampWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vRampWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );
    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uRampSnow;
        varying vec3 vRampWorldPos;
        varying vec3 vRampWorldNormal;

        float rampHash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        if (uRampSnow > 0.001 && vRampWorldNormal.y > 0.35) {
          vec3 sqCell = floor(vRampWorldPos * 19.0);
          float sqH = rampHash3(sqCell);
          float isSnow = step(0.46, sqH);
          float sqAlpha = pow(max(rampHash3(sqCell + vec3(19.3, 7.1, 31.7)), 0.0001), 0.40);
          vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, isSnow * sqAlpha * uRampSnow);
        }`
      );
  };
  const liftSimData = [];
  const yUp = new THREE.Vector3(0, 1, 0);
  const frameRotMat = new THREE.Matrix4();
  const frameTransMat = new THREE.Matrix4();

  for (const lift of liftsData) {
    const isChair = lift.type === 'chair_lift';
    const isRopeTow = lift.type === 'rope_tow';
    const isWestTbar = !isChair && !isRopeTow && WEST_TBAR_IDS.has(lift.id);
    const poleH = isChair ? 1.85 : isRopeTow ? 0.95 : 1.50;
    const crossHalf = isChair ? 0.27 : isRopeTow ? 0.14 : 0.22;
    const rBot = isChair ? 0.085 : 0.062;
    const rTop = isChair ? 0.055 : 0.040;

    const pylons = lift.pylons.map((py) => ({ ...py, pos: [...py.pos] }));
    let botExtendU = 0;
    if (isWestTbar && pylons.length >= 2) {
      const dx0 = pylons[1].pos[0] - pylons[0].pos[0];
      const dz0 = pylons[1].pos[2] - pylons[0].pos[2];
      const len0 = Math.hypot(dx0, dz0) || 1;
      const ux = dx0 / len0;
      const uz = dz0 / len0;
      pylons[0].pos[0] -= ux * WEST_BOT_EXTEND_U;
      pylons[0].pos[2] -= uz * WEST_BOT_EXTEND_U;
      if (sampleTerrainY) {
        pylons[0].pos[1] = sampleTerrainY(pylons[0].pos[0], pylons[0].pos[2]);
      }
      botExtendU = WEST_BOT_EXTEND_U;
    }
    const upCablePts = [];
    const downCablePts = [];
    const powerCablePts = [];

    for (let i = 0; i < pylons.length; i++) {
      const p = pylons[i];
      const isMidChair = isChair && Boolean(p.is_mid_station);
      const effPoleH = isMidChair ? 0.88 : poleH;
      const top = new THREE.Vector3(p.pos[0], p.pos[1] + effPoleH, p.pos[2]);
      if (isChair) {
        powerCablePts.push(new THREE.Vector3(top.x, top.y + 0.035, top.z));
      }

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
        // Chairlift pillars: painted blue main shaft (2x narrower at low mid-station) + red crossarm top assembly
        const rBotEff = isMidChair ? rBot * 0.5 : rBot;
        const rTopEff = isMidChair ? rTop * 0.5 : rTop;
        const base = new THREE.Vector3(p.pos[0], p.pos[1] - 0.18, p.pos[2]);
        const collarBot = top.clone().add(new THREE.Vector3(0, -0.14, 0));
        addCylinderBetween(blueMetalGeos, base, collarBot, rBotEff, rTopEff * 1.04, 6);

        const capTop = top.clone().add(new THREE.Vector3(0, 0.03, 0));
        addCylinderBetween(redMetalGeos, collarBot, capTop, rTopEff * 1.08, rTopEff * 1.04, 6);
        addCylinderBetween(redMetalGeos, cLeft, cRight, isMidChair ? 0.024 : 0.030, isMidChair ? 0.024 : 0.030, 5);

        const neck = top.clone().add(new THREE.Vector3(0, isMidChair ? -0.28 : -0.35, 0));
        const braceR = isMidChair ? 0.015 : 0.019;
        addCylinderBetween(redMetalGeos, neck, cLeft.clone().lerp(top, 0.25), braceR, braceR, 4);
        addCylinderBetween(redMetalGeos, neck, cRight.clone().lerp(top, 0.25), braceR, braceR, 4);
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

        if (lift.id === 3 && i === pylons.length - 1) {
          // Low West top exit wooden ramp directly before the upper rotating station
          const startX = p.pos[0] - tVec.x * LOW_WEST_RAMP_START_OFFSET_U + rightVec.x * crossHalf;
          const startZ = p.pos[2] - tVec.z * LOW_WEST_RAMP_START_OFFSET_U + rightVec.z * crossHalf;
          const endX = p.pos[0] - tVec.x * LOW_WEST_RAMP_END_OFFSET_U + rightVec.x * crossHalf;
          const endZ = p.pos[2] - tVec.z * LOW_WEST_RAMP_END_OFFSET_U + rightVec.z * crossHalf;
          const yStart = (sampleTerrainY ? sampleTerrainY(startX, startZ) : p.pos[1]) + 0.018;
          const yEnd = (sampleTerrainY ? sampleTerrainY(endX, endZ) : p.pos[1]) + 0.34;
          const startPt = new THREE.Vector3(startX, yStart, startZ);
          const endPt = new THREE.Vector3(endX, yEnd, endZ);
          const rampLen = startPt.distanceTo(endPt);
          const rampFwd = endPt.clone().sub(startPt).normalize();
          const rampX = rightVec.clone().negate().normalize();
          const rampUp = new THREE.Vector3().crossVectors(rampFwd, rampX).normalize();
          if (rampUp.y < 0) rampUp.negate();
          const rampMid = startPt.clone().add(endPt).multiplyScalar(0.5);
          frameRotMat.makeBasis(rampX, rampUp, rampFwd);
          frameTransMat.makeTranslation(rampMid.x, rampMid.y, rampMid.z);
          const rampMat = frameTransMat.clone().multiply(frameRotMat);

          const rampW = 0.44;
          addBoxInFrame(rampWoodGeos, rampMat, 0, -0.021, 0, rampW, 0.042, rampLen);
          addBoxInFrame(rampWoodGeos, rampMat, -(rampW * 0.5 - 0.016), 0.008, 0, 0.032, 0.055, rampLen);
          addBoxInFrame(rampWoodGeos, rampMat, rampW * 0.5 - 0.016, 0.008, 0, 0.032, 0.055, rampLen);

          const postLat = rampW * 0.5 - 0.045;
          const bracePts = [];
          for (const tFrac of [0.50, 0.93]) {
            const cx = THREE.MathUtils.lerp(startPt.x, endPt.x, tFrac);
            const cy = THREE.MathUtils.lerp(startPt.y, endPt.y, tFrac);
            const cz = THREE.MathUtils.lerp(startPt.z, endPt.z, tFrac);
            for (const side of [-1, 1]) {
              const px = cx + rampX.x * (side * postLat);
              const pz = cz + rampX.z * (side * postLat);
              const gY = sampleTerrainY ? sampleTerrainY(px, pz) : cy - 0.25;
              const postBot = new THREE.Vector3(px, gY - 0.25, pz);
              const postTop = new THREE.Vector3(px, cy - 0.03, pz);
              addCylinderBetween(rampWoodGeos, postBot, postTop, 0.026, 0.026, 4);
              if (tFrac > 0.9) {
                bracePts.push(new THREE.Vector3(px, gY + (cy - gY) * 0.55, pz));
              }
            }
          }
          if (bracePts.length === 2) {
            addCylinderBetween(rampWoodGeos, bracePts[0], bracePts[1], 0.022, 0.022, 4);
          }
        }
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
      } else if (isMidChair) {
        // 5-roller horizontal depression battery on both sides so chairs glide horizontally over the boarding deck
        const halfTrain = 0.30;
        const cableY = top.y + 0.02;
        const rollerR = 0.050;
        const rollerY = cableY + rollerR;
        const beamY = rollerY + 0.036;
        const sheaveQ = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(1, 0, 0), rightVec);

        for (const endPt of [cLeft, cRight]) {
          const beamA = new THREE.Vector3(endPt.x - tVec.x * halfTrain, beamY, endPt.z - tVec.z * halfTrain);
          const beamB = new THREE.Vector3(endPt.x + tVec.x * halfTrain, beamY, endPt.z + tVec.z * halfTrain);
          const mountBot = new THREE.Vector3(endPt.x, top.y, endPt.z);
          const mountTop = new THREE.Vector3(endPt.x, beamY, endPt.z);
          addCylinderBetween(redMetalGeos, beamA, beamB, 0.017, 0.017, 5);
          addCylinderBetween(redMetalGeos, mountBot, mountTop, 0.016, 0.016, 4);
          addCylinderBetween(
            redMetalGeos,
            mountBot,
            new THREE.Vector3(endPt.x - tVec.x * 0.20, beamY, endPt.z - tVec.z * 0.20),
            0.012,
            0.012,
            4
          );
          addCylinderBetween(
            redMetalGeos,
            mountBot,
            new THREE.Vector3(endPt.x + tVec.x * 0.20, beamY, endPt.z + tVec.z * 0.20),
            0.012,
            0.012,
            4
          );

          for (let k = -2; k <= 2; k++) {
            const off = k * 0.15;
            const roller = new THREE.CylinderGeometry(rollerR, rollerR, 0.028, 10);
            roller.rotateZ(Math.PI * 0.5);
            roller.applyQuaternion(sheaveQ);
            roller.translate(endPt.x + tVec.x * off, rollerY, endPt.z + tVec.z * off);
            darkGeos.push(roller);
          }
        }

        upCablePts.push(new THREE.Vector3(cRight.x - tVec.x * halfTrain, cableY, cRight.z - tVec.z * halfTrain));
        upCablePts.push(new THREE.Vector3(cRight.x + tVec.x * halfTrain, cableY, cRight.z + tVec.z * halfTrain));
        downCablePts.push(new THREE.Vector3(cLeft.x - tVec.x * halfTrain, cableY, cLeft.z - tVec.z * halfTrain));
        downCablePts.push(new THREE.Vector3(cLeft.x + tVec.x * halfTrain, cableY, cLeft.z + tVec.z * halfTrain));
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

      if (!isMidChair) {
        const cableYOff = isChair || isRopeTow ? 0.02 : -0.02;
        upCablePts.push(cRight.clone().add(new THREE.Vector3(0, cableYOff, 0)));
        downCablePts.push(cLeft.clone().add(new THREE.Vector3(0, cableYOff, 0)));
      }
    }

    const buildCableSamples = (pts, cableR = 0.013) => {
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
          const sagScale = spanLen < 1.5 ? 0 : 0.14 * Math.min(spanLen / 10, 1.4);
          const sag0 = sagScale * Math.sin(Math.PI * t0);
          const sag1 = sagScale * Math.sin(Math.PI * t1);
          pA.y -= sag0;
          pB.y -= sag1;
          addCylinderBetween(cableGeos, pA, pB, cableR, cableR, 4);
          if (samples.length === 0) samples.push(pA.clone());
          totalLen += pA.distanceTo(pB);
          samples.push(pB.clone());
          cumLens.push(totalLen);
        }
      }
      return { samples, cumLens, totalLen };
    };

    const haulCableR = isChair ? 0.013 / 1.5 : 0.013;
    const upCable = buildCableSamples(upCablePts, haulCableR);
    const downCable = buildCableSamples(downCablePts.slice().reverse(), haulCableR);

    if (isChair && powerCablePts.length >= 2) {
      const powerSubSegs = 6;
      const powerCableR = 0.013;
      for (let i = 0; i < powerCablePts.length - 1; i++) {
        const a = powerCablePts[i];
        const b = powerCablePts[i + 1];
        const spanLen = a.distanceTo(b);
        const sagScale = spanLen < 1.5 ? 0 : 0.24 * Math.min(spanLen / 10, 1.4);
        for (let s = 0; s < powerSubSegs; s++) {
          const t0 = s / powerSubSegs;
          const t1 = (s + 1) / powerSubSegs;
          const pA = new THREE.Vector3().lerpVectors(a, b, t0);
          const pB = new THREE.Vector3().lerpVectors(a, b, t1);
          pA.y -= sagScale * Math.sin(Math.PI * t0);
          pB.y -= sagScale * Math.sin(Math.PI * t1);
          addCylinderBetween(cableGeos, pA, pB, powerCableR, powerCableR, 4);
        }
      }
    }

    const bounds = new THREE.Box3();
    for (const p of upCable.samples) bounds.expandByPoint(p);
    for (const p of downCable.samples) bounds.expandByPoint(p);
    bounds.expandByScalar(isChair ? 4.0 : 1.8);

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
      botExtendU,
      rampStartOffsetU: lift.id === 3 ? LOW_WEST_RAMP_START_OFFSET_U : 0,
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

  if (rampWoodGeos.length > 0) {
    const rampWoodMesh = new THREE.Mesh(mergeGeometriesSimple(rampWoodGeos), rampWoodMat);
    rampWoodMesh.castShadow = true;
    rampWoodMesh.receiveShadow = true;
    group.add(rampWoodMesh);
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
  chairInst.castShadow = false;

  // Coarse, hole-free solid proxy for crisp, non-dithered chairlift shadows
  const chairShadowParts = [];
  const shadowGrip = new THREE.BoxGeometry(0.05, 0.04, 0.09);
  shadowGrip.translate(0, -0.01, 0);
  chairShadowParts.push(shadowGrip);
  const shadowBarPts = [
    new THREE.Vector3(0, -0.01, 0),
    new THREE.Vector3(-0.088, -0.08, 0),
    new THREE.Vector3(0.104, -0.235, 0),
    new THREE.Vector3(0.104, -0.575, 0),
  ];
  for (let i = 0; i < shadowBarPts.length - 1; i++) {
    addCylinderBetween(chairShadowParts, shadowBarPts[i], shadowBarPts[i + 1], 0.020, 0.020, 4);
  }
  const shadowSeat = new THREE.BoxGeometry(0.175, 0.036, 0.145);
  shadowSeat.translate(0, -0.574, 0.0);
  chairShadowParts.push(shadowSeat);
  const shadowBack = new THREE.BoxGeometry(0.175, 0.145, 0.030);
  shadowBack.translate(0, -0.482, -0.060);
  chairShadowParts.push(shadowBack);

  const chairShadowMat = new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: false,
  });
  const chairShadowInst = new THREE.InstancedMesh(
    mergeGeometriesSimple(chairShadowParts),
    chairShadowMat,
    totalChairs
  );
  chairShadowInst.castShadow = true;
  chairShadowInst.receiveShadow = false;

  const setChairMatrix = (idx, mat) => {
    chairInst.setMatrixAt(idx, mat);
    chairShadowInst.setMatrixAt(idx, mat);
  };
  const flushChairMatrices = () => {
    chairInst.instanceMatrix.needsUpdate = true;
    chairShadowInst.instanceMatrix.needsUpdate = true;
  };

  const seatPalette = [
    new THREE.Color('#c9a83f'), // Yellow (30% desaturated)
    new THREE.Color('#3c6ca2'), // Blue (30% desaturated)
    new THREE.Color('#b14340'), // Red (30% desaturated)
  ];
  for (let i = 0; i < totalChairs; i++) {
    chairInst.setColorAt(i, seatPalette[i % 3]);
  }
  if (chairInst.instanceColor) chairInst.instanceColor.needsUpdate = true;

  group.add(tbarCordInst, tbarStemInst, tbarStickInst, chairInst, chairShadowInst);
  for (const inst of [stationWheelInst, tbarCordInst, tbarStemInst, tbarStickInst, chairInst, chairShadowInst]) {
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
          setChairMatrix(car.instIdx, HIDDEN_MATRIX);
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
    if (initChairsDirty) flushChairMatrices();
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
      setChairMatrix(car.instIdx, sMat);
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
            setChairMatrix(car.instIdx, HIDDEN_MATRIX);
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
    if (chairsDirty) flushChairMatrices();
    if (tbarsDirty) {
      tbarCordInst.instanceMatrix.needsUpdate = true;
      tbarStemInst.instanceMatrix.needsUpdate = true;
      tbarStickInst.instanceMatrix.needsUpdate = true;
    }
    return nextActive;
  }

  function setSnowVisible(visible) {
    const show = Boolean(visible);
    if (stationSnowMesh) stationSnowMesh.visible = show;
    rampSnowUniform.value = show ? 1.0 : 0.0;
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
    let visibleChairCount = 0;

    const hideCarrier = (ls, car) => {
      if (ls.isChair) {
        setChairMatrix(car.instIdx, HIDDEN_MATRIX);
        chairsDirty = true;
      } else {
        tbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarsDirty = true;
      }
    };

    for (const ls of liftSimData) {
      if (!ls.active) {
        if (ls.isChair) {
          for (const car of ls.carriers) {
            if (car.wasVisible) visibleChairCount++;
          }
        }
        continue;
      }
      const liftVisible = !culler || (ls.isChair ? culler.isBoxInForestView(ls.bounds) : culler.isBoxInVisualView(ls.bounds));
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

        const visible = !culler || (ls.isChair ? culler.isInForestView(sPos, 2.5) : culler.isInVisualView(sPos, 1.4));
        if (!visible) {
          if (car.wasVisible) {
            hideCarrier(ls, car);
            car.wasVisible = false;
          }
          if (culler) culler.stats.carriersCulled++;
          continue;
        }

        car.wasVisible = true;
        if (ls.isChair) visibleChairCount++;
        if (culler) culler.stats.carriersVisible++;

        const kind = writeCarrierPose(ls, car, sPos, sDir);
        if (kind === 'chair') chairsDirty = true;
        else tbarsDirty = true;
      }
    }

    const showChairs = visibleChairCount > 0;
    chairInst.visible = showChairs;
    chairShadowInst.visible = showChairs;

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
      sQuat.setFromAxisAngle(yAxis, angle);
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
    if (chairsDirty) flushChairMatrices();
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
