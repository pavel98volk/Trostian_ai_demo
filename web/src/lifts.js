import * as THREE from 'three';
import { HIDDEN_MATRIX } from './culling.js';
import { attachSnowSquaresShader, createTbarTrackMaterial } from './materials.js';
import { resolveLiftExitRamp, resolveLiftPylons, WEST_TBAR_IDS } from './liftPylonsConfig.js';

export const CENTER_LIFT_CONFIG = {
  CENTER_1: false,
  CENTER_2: true,
};

function addExitRampPrism(rampWoodGeos, rampSpec, sampleTerrainY) {
  const startX = rampSpec.startPos[0];
  const startZ = rampSpec.startPos[2];
  const endX = rampSpec.endPos[0];
  const endZ = rampSpec.endPos[2];
  const rx = rampSpec.rx;
  const rz = rampSpec.rz;
  const halfW = rampSpec.halfW;

  const sLx = startX - rx * halfW;
  const sLz = startZ - rz * halfW;
  const sRx = startX + rx * halfW;
  const sRz = startZ + rz * halfW;
  const eLx = endX - rx * halfW;
  const eLz = endZ - rz * halfW;
  const eRx = endX + rx * halfW;
  const eRz = endZ + rz * halfW;

  const fallbackY = rampSpec.startPos[1] ?? 0;
  const ySL = sampleTerrainY ? sampleTerrainY(sLx, sLz) : fallbackY;
  const ySR = sampleTerrainY ? sampleTerrainY(sRx, sRz) : fallbackY;
  const yEL = sampleTerrainY ? sampleTerrainY(eLx, eLz) : fallbackY;
  const yER = sampleTerrainY ? sampleTerrainY(eRx, eRz) : fallbackY;

  const yStart = Math.min(ySL, ySR) - 0.02;
  const yEndTop = 0.5 * (yEL + yER) + 0.36;
  const yEndBot = Math.min(yEL, yER) - 0.26;

  const sL = [sLx, yStart, sLz];
  const sR = [sRx, yStart, sRz];
  const eTopL = [eLx, yEndTop, eLz];
  const eTopR = [eRx, yEndTop, eRz];
  const eBotL = [eLx, yEndBot, eLz];
  const eBotR = [eRx, yEndBot, eRz];

  const prismPos = new Float32Array([
    ...sL, ...sR, ...eTopR,
    ...sL, ...eTopR, ...eTopL,
    ...eBotL, ...eTopL, ...eTopR,
    ...eBotL, ...eTopR, ...eBotR,
    ...sL, ...eTopL, ...eBotL,
    ...sR, ...eBotR, ...eTopR,
    ...sL, ...eBotR, ...sR,
    ...sL, ...eBotL, ...eBotR,
  ]);
  const prismGeo = new THREE.BufferGeometry();
  prismGeo.setAttribute('position', new THREE.BufferAttribute(prismPos, 3));
  prismGeo.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(24 * 2), 2));
  prismGeo.computeVertexNormals();
  rampWoodGeos.push(prismGeo);
  return {
    u: rampSpec.u,
    startPos: new THREE.Vector3(startX, yStart, startZ),
    centerPos: new THREE.Vector3(rampSpec.centerPos[0], rampSpec.centerPos[1], rampSpec.centerPos[2]),
    tVec: new THREE.Vector3(rampSpec.tx, 0, rampSpec.tz),
    rightVec: new THREE.Vector3(rx, 0, rz),
    lengthU: rampSpec.lengthU,
    halfW,
    width: rampSpec.width,
    lat: rampSpec.lat,
    yStart,
    yEndTop,
    startCableS: 0,
    startOffsetU: 0,
  };
}

function projectXZToCableS(cable, x, z) {
  const samples = cable?.samples;
  const cumLens = cable?.cumLens;
  if (!samples || samples.length < 2 || !cumLens) return 0;
  let bestDistSq = Infinity;
  let bestS = 0;
  for (let i = 0; i < samples.length - 1; i++) {
    const a = samples[i];
    const b = samples[i + 1];
    const dx = b.x - a.x;
    const dz = b.z - a.z;
    const lenSq = dx * dx + dz * dz;
    let t = 0;
    if (lenSq > 1e-8) {
      t = ((x - a.x) * dx + (z - a.z) * dz) / lenSq;
      if (t < 0) t = 0;
      else if (t > 1) t = 1;
    }
    const px = a.x + dx * t - x;
    const pz = a.z + dz * t - z;
    const dSq = px * px + pz * pz;
    if (dSq < bestDistSq) {
      bestDistSq = dSq;
      bestS = cumLens[i] + (cumLens[i + 1] - cumLens[i]) * t;
    }
  }
  return bestS;
}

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

function addRectBeamBetween(geos, a, b, wAcross, dAlong, alongHint) {
  const dir = new THREE.Vector3().subVectors(b, a);
  const len = dir.length();
  if (len < 1e-4) return;
  const yAxis = dir.normalize();
  const zAxis = alongHint.clone().addScaledVector(yAxis, -alongHint.dot(yAxis));
  if (zAxis.lengthSq() < 1e-6) zAxis.set(0, 0, 1);
  zAxis.normalize();
  const xAxis = new THREE.Vector3().crossVectors(yAxis, zAxis).normalize();
  zAxis.crossVectors(xAxis, yAxis).normalize();
  const mid = new THREE.Vector3().addVectors(a, b).multiplyScalar(0.5);
  const basis = new THREE.Matrix4().makeBasis(xAxis, yAxis, zAxis);
  basis.setPosition(mid);
  const g = new THREE.BoxGeometry(wAcross, len, dAlong);
  g.applyMatrix4(basis);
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

function addThreeLeggedTopStation({
  blueGeos,
  darkGeos,
  p,
  top,
  effPoleH,
  crossHalf,
  structTVec,
  structRightVec,
  sampleTerrainY,
  frameRotMat,
  frameTransMat,
  yUp,
}) {
  const stTopY = top.y + 0.07;
  const topLegHalf = crossHalf * 1.65;
  const botLegHalf = topLegHalf + 0.10;
  const stemHalf = topLegHalf * 0.5;

  const frontCenter = new THREE.Vector3(
    p.pos[0] - structTVec.x * stemHalf,
    stTopY,
    p.pos[2] - structTVec.z * stemHalf
  );
  const lxBot = frontCenter.x - structRightVec.x * botLegHalf;
  const lzBot = frontCenter.z - structRightVec.z * botLegHalf;
  const rxBot = frontCenter.x + structRightVec.x * botLegHalf;
  const rzBot = frontCenter.z + structRightVec.z * botLegHalf;
  const yL = sampleTerrainY ? sampleTerrainY(lxBot, lzBot) : p.pos[1];
  const yR = sampleTerrainY ? sampleTerrainY(rxBot, rzBot) : p.pos[1];

  const lBot = new THREE.Vector3(lxBot, yL - 0.14, lzBot);
  const rBot = new THREE.Vector3(rxBot, yR - 0.14, rzBot);
  const lTop = new THREE.Vector3(
    frontCenter.x - structRightVec.x * topLegHalf,
    stTopY,
    frontCenter.z - structRightVec.z * topLegHalf
  );
  const rTop = new THREE.Vector3(
    frontCenter.x + structRightVec.x * topLegHalf,
    stTopY,
    frontCenter.z + structRightVec.z * topLegHalf
  );

  // Two narrower trapezoidal front box legs rising to the horizontal bar of the T
  addRectBeamBetween(blueGeos, lBot, lTop, 0.068, 0.044, structTVec);
  addRectBeamBetween(blueGeos, rBot, rTop, 0.068, 0.044, structTVec);

  frameRotMat.makeBasis(structRightVec.clone().negate(), yUp, structTVec);
  // Horizontal crossbar of the T (centered at frontCenter)
  frameTransMat.makeTranslation(frontCenter.x, stTopY, frontCenter.z);
  addBoxInFrame(blueGeos, frameTransMat.clone().multiply(frameRotMat), 0, 0, 0, topLegHalf * 2.0 + 0.08, 0.062, 0.044);

  // Vertical stem of the T (equal length, running from frontCenter through p.pos to bTop)
  frameTransMat.makeTranslation(p.pos[0], stTopY, p.pos[2]);
  const midFrame = frameTransMat.clone().multiply(frameRotMat);
  addBoxInFrame(blueGeos, midFrame, 0, 0, 0, 0.056, 0.062, stemHalf * 2.0 + 0.06);

  // Front corner knee braces
  const kneeDrop = Math.min(0.14, effPoleH * 0.22);
  const kneeIn = Math.min(0.14, topLegHalf * 0.45);
  const lKneeLeg = lTop.clone().lerp(lBot, kneeDrop / Math.max(0.2, lTop.distanceTo(lBot)));
  const rKneeLeg = rTop.clone().lerp(rBot, kneeDrop / Math.max(0.2, rTop.distanceTo(rBot)));
  const lKneeTop = new THREE.Vector3(
    frontCenter.x - structRightVec.x * (topLegHalf - kneeIn),
    stTopY - 0.01,
    frontCenter.z - structRightVec.z * (topLegHalf - kneeIn)
  );
  const rKneeTop = new THREE.Vector3(
    frontCenter.x + structRightVec.x * (topLegHalf - kneeIn),
    stTopY - 0.01,
    frontCenter.z + structRightVec.z * (topLegHalf - kneeIn)
  );
  addRectBeamBetween(blueGeos, lKneeLeg, lKneeTop, 0.022, 0.032, structTVec);
  addRectBeamBetween(blueGeos, rKneeLeg, rKneeTop, 0.022, 0.032, structTVec);

  // Bullwheel hanger connected to the middle of the vertical T stem
  const hubPos = new THREE.Vector3(p.pos[0], top.y - 0.05, p.pos[2]);
  const girderCenter = new THREE.Vector3(p.pos[0], stTopY, p.pos[2]);
  addRectBeamBetween(blueGeos, hubPos, girderCenter, 0.048, 0.052, structTVec);
  frameTransMat.makeTranslation(p.pos[0], top.y - 0.075, p.pos[2]);
  addBoxInFrame(darkGeos, frameTransMat.clone().multiply(frameRotMat), 0, 0, 0, 0.11, 0.08, 0.11);

  // Rear 3rd box leg connected to the back end of the vertical T stem
  const backSlopeDist = Math.max(0.50, effPoleH * 0.56);
  const bxBot = p.pos[0] + structTVec.x * (stemHalf + backSlopeDist);
  const bzBot = p.pos[2] + structTVec.z * (stemHalf + backSlopeDist);
  const yB = sampleTerrainY ? sampleTerrainY(bxBot, bzBot) : p.pos[1];
  const bBot = new THREE.Vector3(bxBot, yB - 0.14, bzBot);
  const bTop = new THREE.Vector3(
    p.pos[0] + structTVec.x * stemHalf,
    stTopY,
    p.pos[2] + structTVec.z * stemHalf
  );
  addRectBeamBetween(blueGeos, bBot, bTop, 0.068, 0.044, structTVec);

  // Small rear knee brace connecting rear leg to T stem
  const rearKneeIn = Math.min(kneeIn, stemHalf * 0.75);
  const bKneeLeg = bTop.clone().lerp(bBot, kneeDrop / Math.max(0.2, bTop.distanceTo(bBot)));
  const bKneeStem = new THREE.Vector3(
    p.pos[0] + structTVec.x * (stemHalf - rearKneeIn),
    stTopY - 0.01,
    p.pos[2] + structTVec.z * (stemHalf - rearKneeIn)
  );
  addRectBeamBetween(blueGeos, bKneeLeg, bKneeStem, 0.022, 0.032, structTVec);

  // Dark concrete/steel ground footings for all 3 legs
  for (const [fx, fy, fz] of [
    [lxBot, yL, lzBot],
    [rxBot, yR, rzBot],
    [bxBot, yB, bzBot],
  ]) {
    frameTransMat.makeTranslation(fx, fy - 0.01, fz);
    addBoxInFrame(darkGeos, frameTransMat.clone().multiply(frameRotMat), 0, 0, 0, 0.095, 0.11, 0.095);
  }

  return { stTopY, frontCenter, lBot, rBot, bBot, lTop, rTop, bTop };
}

export function buildSkiLifts(liftsData, metalMat, sampleTerrainY, ghostMat = null, trackOpts = {}) {
  const {
    sampleTerrainNormal = null,
    snowMixUniform = null,
    sunDirUniform = null,
    centerConfig = CENTER_LIFT_CONFIG,
  } = trackOpts;

  const rotateVecY = (vec, yaw) => {
    const c = Math.cos(yaw);
    const s = Math.sin(yaw);
    return new THREE.Vector3(vec.x * c + vec.z * s, vec.y, -vec.x * s + vec.z * c);
  };

  const addStationGableRoof = (woodGeos, snowGeos, cx, cy, cz, stRight, stFwd, topLegHalf, spanHalf, pitch = 0.44, roofThick = 0.028, snowThick = 0.052) => {
    frameRotMat.makeBasis(stRight.clone().negate(), yUp, stFwd);
    frameTransMat.makeTranslation(cx, cy, cz);
    const roofMat = frameTransMat.clone().multiply(frameRotMat);
    const slopeRun = topLegHalf * 1.48;
    const roofLen = spanHalf * 2.0 + 0.30;
    const slopeOffX = Math.cos(pitch) * slopeRun * 0.5;
    const halfRise = Math.sin(pitch) * slopeRun * 0.5;
    addBoxInFrame(woodGeos, roofMat, -slopeOffX, halfRise, 0, slopeRun, roofThick, roofLen, pitch);
    addBoxInFrame(woodGeos, roofMat, slopeOffX, halfRise, 0, slopeRun, roofThick, roofLen, -pitch);
    addBoxInFrame(snowGeos, roofMat, -slopeOffX, halfRise + roofThick * 0.45 + snowThick * 0.45, 0, slopeRun * 1.04, snowThick, roofLen + 0.03, pitch);
    addBoxInFrame(snowGeos, roofMat, slopeOffX, halfRise + roofThick * 0.45 + snowThick * 0.45, 0, slopeRun * 1.04, snowThick, roofLen + 0.03, -pitch);
    addBoxInFrame(snowGeos, roofMat, 0, halfRise * 2.0 + snowThick * 0.85, 0, 0.09, snowThick * 0.92, roofLen + 0.03, 0);
    return halfRise * 2.0 + snowThick;
  };

  const group = new THREE.Group();
  const blueMetalGeos = [];
  const bugelBlueMetalGeos = [];
  const redMetalGeos = [];
  const greenMetalGeos = [];
  const silverMetalGeos = [];
  const bugelSilverMetalGeos = [];
  const stationWoodGeos = [];
  const stationSnowGeos = [];
  const rampWoodGeos = [];
  const darkGeos = [];
  const cableGeos = [];
  const chairCableGeos = [];
  const ghostLiftGeos = [];
  const ghostStationSnowGeos = [];
  const stationWheels = [];
  const silverStationWheels = [];
  const ghostStationWheels = [];

  const bluePillarMat = new THREE.MeshStandardMaterial({
    color: 0x2464a8,
    roughness: 0.60,
    metalness: 0.34,
    roughnessMap: metalMat?.roughnessMap || null,
  });
  const bugelBluePillarMat = new THREE.MeshStandardMaterial({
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
  const greenPillarMat = new THREE.MeshStandardMaterial({
    color: 0x44664a,
    roughness: 0.64,
    metalness: 0.28,
    roughnessMap: metalMat?.roughnessMap || null,
  });
  const silverArmMat = new THREE.MeshStandardMaterial({
    color: 0x949f9a,
    roughness: 0.50,
    metalness: 0.48,
    roughnessMap: metalMat?.roughnessMap || null,
  });
  const bugelSilverArmMat = new THREE.MeshStandardMaterial({
    color: 0x949f9a,
    roughness: 0.50,
    metalness: 0.48,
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
  const stationWheelMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.65,
    metalness: 0.45,
  });

  // Experimental sleigher helper: black shader applied to collided lift poles (0 cost when disabled)
  const MAX_BLACK_POLES = 24;
  const blackPoleUniform = { value: Array.from({ length: MAX_BLACK_POLES }, () => new THREE.Vector2(99999, 99999)) };
  const blackPoleCountUniform = { value: 0 };
  if (trackOpts?.enableExpPoleShader) {
    const attachPoleBlackShader = (mat, tag) => {
      const prevCompile = mat.onBeforeCompile;
      const hasCustomKey =
        typeof mat.customProgramCacheKey === 'function' &&
        mat.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey;
      const prevCustomKeyFn = hasCustomKey ? mat.customProgramCacheKey : null;
      mat.customProgramCacheKey = function () {
        const baseKey = prevCustomKeyFn ? prevCustomKeyFn.call(this) : 'std';
        return `${baseKey}|pole_black_${tag}_v1`;
      };
      mat.onBeforeCompile = (shader, renderer) => {
        if (prevCompile) prevCompile(shader, renderer);
        shader.uniforms.uBlackPoles = blackPoleUniform;
        shader.uniforms.uBlackPoleCount = blackPoleCountUniform;
        shader.vertexShader = shader.vertexShader
          .replace(
            '#include <common>',
            `#include <common>
            varying vec2 vPoleWorldXZ;`
          )
          .replace(
            '#include <begin_vertex>',
            `#include <begin_vertex>
            vec4 poleWPos = vec4(transformed, 1.0);
            #ifdef USE_INSTANCING
              poleWPos = instanceMatrix * poleWPos;
            #endif
            vPoleWorldXZ = (modelMatrix * poleWPos).xz;`
          );
        shader.fragmentShader = shader.fragmentShader
          .replace(
            '#include <common>',
            `#include <common>
            uniform vec2 uBlackPoles[${MAX_BLACK_POLES}];
            uniform int uBlackPoleCount;
            varying vec2 vPoleWorldXZ;`
          )
          .replace(
            '#include <color_fragment>',
            `#include <color_fragment>
            for (int i = 0; i < ${MAX_BLACK_POLES}; i++) {
              if (i >= uBlackPoleCount) break;
              if (distance(vPoleWorldXZ, uBlackPoles[i]) < 0.72) {
                diffuseColor.rgb = vec3(0.015, 0.015, 0.02);
                break;
              }
            }`
          );
      };
    };
    attachPoleBlackShader(bluePillarMat, 'blue');
    attachPoleBlackShader(bugelBluePillarMat, 'bugel_blue');
    attachPoleBlackShader(redTopMat, 'red');
    attachPoleBlackShader(greenPillarMat, 'green');
    attachPoleBlackShader(silverArmMat, 'silver');
    attachPoleBlackShader(bugelSilverArmMat, 'bugel_silver');
    attachPoleBlackShader(darkWheelMat, 'wheel');
    attachPoleBlackShader(stationWheelMat, 'stwheel');
  }

  // Apply elevation-weighted snow (shifted 22u lower than trees) after attachPoleBlackShader so charred poles stay black
  const bugelPillarSnowOpts = {
    snowMixUniform,
    cellScale: 26.0,
    elevMinY: 26.0,
    elevMaxY: 80.0,
    baseThreshSide: 1.01,
    baseThreshTop: 1.01,
    summitThreshSide: 0.56,
    summitThreshTop: 0.34,
  };
  attachSnowSquaresShader(bugelBluePillarMat, { ...bugelPillarSnowOpts, tag: 'bugel_blue' });
  attachSnowSquaresShader(greenPillarMat, { ...bugelPillarSnowOpts, tag: 'bugel_green' });
  attachSnowSquaresShader(bugelSilverArmMat, { ...bugelPillarSnowOpts, tag: 'bugel_silver' });

  function markPoleBlack(px, pz) {
    if (!trackOpts?.enableExpPoleShader) return;
    const count = blackPoleCountUniform.value;
    for (let i = 0; i < count; i++) {
      const v = blackPoleUniform.value[i];
      if ((v.x - px) * (v.x - px) + (v.y - pz) * (v.y - pz) < 0.09) return;
    }
    if (count < MAX_BLACK_POLES) {
      blackPoleUniform.value[count].set(px, pz);
      blackPoleCountUniform.value = count + 1;
    }
  }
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
    color: 0x543c2a,
    roughness: 0.86,
    metalness: 0.03,
  });
  const stationSnowMat = new THREE.MeshStandardMaterial({
    color: 0xf1f6fc,
    roughness: 0.62,
    metalness: 0.02,
  });
  const rampWoodMat = new THREE.MeshStandardMaterial({
    color: 0xc9a97e,
    roughness: 0.84,
    metalness: 0.02,
    flatShading: true,
  });
  attachSnowSquaresShader(rampWoodMat, {
    tag: 'tbar_ramp',
    snowMixUniform,
    cellScale: 19.0,
    baseThreshSide: 0.46,
    baseThreshTop: 0.46,
    topShade: 0.72,
  });
  const liftSimData = [];
  const liftPolesById = new Map();
  const yUp = new THREE.Vector3(0, 1, 0);
  const frameRotMat = new THREE.Matrix4();
  const frameTransMat = new THREE.Matrix4();

  for (const lift of liftsData) {
    const isChair = lift.type === 'chair_lift';
    // Південний baby lift (id 7, "Мультиліфт 2"): super-low rope_tow with grey plastic sticks
    const isRopeTow = lift.type === 'rope_tow';
    const isTiltedGreen = !isChair && !isRopeTow && lift.style === 'tilted_green';
    const isInactiveLift =
      lift.id === 1
        ? !centerConfig.CENTER_1
        : lift.id === 8
        ? !centerConfig.CENTER_2
        : Boolean(lift.inactive);
    const isGhostLift = lift.id === 4;
    const isWestTbar = !isChair && !isRopeTow && WEST_TBAR_IDS.has(lift.id);
    const targetBlueGeos = isGhostLift ? ghostLiftGeos : bugelBlueMetalGeos;
    const targetWoodGeos = isGhostLift ? ghostLiftGeos : stationWoodGeos;
    const targetSnowGeos = isGhostLift ? ghostStationSnowGeos : stationSnowGeos;
    const targetDarkGeos = isGhostLift ? ghostLiftGeos : darkGeos;
    const targetWheelList = isGhostLift ? ghostStationWheels : stationWheels;
    const poleH = isChair ? 1.85 : isRopeTow ? 0.25 : 1.50;
    const crossHalf = isChair ? 0.27 : isRopeTow ? 0.15 : isTiltedGreen ? 0.21 : 0.22;
    const rBot = isChair ? 0.085 : 0.062;
    const rTop = isChair ? 0.055 : 0.040;

    const { pylons, botExtendU } = resolveLiftPylons(lift, sampleTerrainY);
    const poleHitEntries = [];
    liftPolesById.set(lift.id, poleHitEntries);
    const upCablePts = [];
    const downCablePts = [];
    const powerCablePts = [];
    let exitRamp = null;
    let botTurnFwd = null;
    let botTurnRight = null;
    let topTurnFwd = null;
    let topTurnRight = null;

    for (let i = 0; i < pylons.length; i++) {
      const p = pylons[i];
      const isMidChair = isChair && Boolean(p.is_mid_station);
      const isTbar = !isChair && !isRopeTow;
      const effPoleH = p.height;
      const basePosY = isRopeTow && sampleTerrainY ? sampleTerrainY(p.pos[0], p.pos[2]) : p.pos[1];
      const top = new THREE.Vector3(p.pos[0], basePosY + effPoleH, p.pos[2]);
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

      const hasRot = p.isEndpoint && Math.abs(p.rot || 0) > 1e-4;
      const structTVec = hasRot ? rotateVecY(tVec, p.rot) : tVec;
      const structRightVec = hasRot ? rotateVecY(rightVec, p.rot) : rightVec;

      const cLeft = top.clone().addScaledVector(structRightVec, -crossHalf);
      const cRight = top.clone().addScaledVector(structRightVec, crossHalf);
      if (i === 0) {
        botTurnFwd = structTVec.clone();
        botTurnRight = structRightVec.clone();
      }
      if (i === pylons.length - 1) {
        topTurnFwd = structTVec.clone();
        topTurnRight = structRightVec.clone();
      }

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

        let hitTopY = top.y;
        if (p.isEndpoint && p.stationType === 'roofed') {
          const roofY = top.y + 0.18;
          const roofLegHalf = crossHalf + 0.12;
          const spanHalf = 0.24;
          for (const sx of [-1, 1]) {
            for (const sz of [-1, 1]) {
              const sBot = new THREE.Vector3(
                p.pos[0] + structRightVec.x * (sx * (crossHalf * 0.72)),
                collarBot.y,
                p.pos[2] + structRightVec.z * (sx * (crossHalf * 0.72))
              );
              const sTop = new THREE.Vector3(
                p.pos[0] + structRightVec.x * (sx * roofLegHalf) + structTVec.x * (sz * spanHalf * 0.85),
                roofY + 0.02,
                p.pos[2] + structRightVec.z * (sx * roofLegHalf) + structTVec.z * (sz * spanHalf * 0.85)
              );
              addCylinderBetween(redMetalGeos, sBot, sTop, 0.018, 0.018, 4);
            }
          }
          const roofH = addStationGableRoof(
            stationWoodGeos,
            stationSnowGeos,
            p.pos[0],
            roofY,
            p.pos[2],
            structRightVec,
            structTVec,
            roofLegHalf,
            spanHalf
          );
          hitTopY = roofY + roofH;
        }

        const yStBase = sampleTerrainY ? sampleTerrainY(p.pos[0], p.pos[2]) : p.pos[1];
        poleHitEntries.push({
          pylonIdx: i,
          isEndpoint: p.isEndpoint,
          height: effPoleH,
          stationType: p.stationType,
          u: p.u,
          base: [p.pos[0], yStBase, p.pos[2]],
          top: [top.x, hitTopY, top.z],
          segments: [
            [[p.pos[0], yStBase - 0.1, p.pos[2]], [top.x, hitTopY + 0.03, top.z], 0.13],
            [[cLeft.x, cLeft.y, cLeft.z], [cRight.x, cRight.y, cRight.z], 0.11],
          ],
        });
      } else if (isTiltedGreen && p.is_station) {
        const yBase = sampleTerrainY ? sampleTerrainY(p.pos[0], p.pos[2]) : p.pos[1];
        if (p.stationType === 'roofed') {
          const stTopY = top.y + 0.06;
          const spanHalf = 0.24;
          const topLegHalf = crossHalf + 0.13;
          const botLegHalf = topLegHalf + 0.12;
          const fwd = addTrapezoidPortal(
            greenMetalGeos,
            p.pos[0] + structTVec.x * spanHalf,
            p.pos[2] + structTVec.z * spanHalf,
            p.pos[1],
            stTopY,
            structRightVec,
            topLegHalf,
            botLegHalf,
            sampleTerrainY,
            false
          );
          const bck = addTrapezoidPortal(
            greenMetalGeos,
            p.pos[0] - structTVec.x * spanHalf,
            p.pos[2] - structTVec.z * spanHalf,
            p.pos[1],
            stTopY,
            structRightVec,
            topLegHalf,
            botLegHalf,
            sampleTerrainY,
            false
          );
          addCylinderBetween(greenMetalGeos, fwd.lTop, bck.lTop, 0.040, 0.040, 4);
          addCylinderBetween(greenMetalGeos, fwd.rTop, bck.rTop, 0.040, 0.040, 4);
          const roofH = addStationGableRoof(
            stationWoodGeos,
            stationSnowGeos,
            p.pos[0],
            stTopY + 0.03,
            p.pos[2],
            structRightVec,
            structTVec,
            topLegHalf,
            spanHalf
          );
          const roofPeakY = stTopY + 0.03 + roofH;
          poleHitEntries.push({
            pylonIdx: i,
            isEndpoint: p.isEndpoint,
            height: effPoleH,
            stationType: p.stationType,
            u: p.u,
            base: [p.pos[0], yBase, p.pos[2]],
            top: [top.x, roofPeakY, top.z],
            segments: [
              [[p.pos[0] - structRightVec.x * botLegHalf, yBase, p.pos[2] - structRightVec.z * botLegHalf], [fwd.lTop.x, stTopY, fwd.lTop.z], 0.15],
              [[p.pos[0] + structRightVec.x * botLegHalf, yBase, p.pos[2] + structRightVec.z * botLegHalf], [fwd.rTop.x, stTopY, fwd.rTop.z], 0.15],
              [[p.pos[0] - structRightVec.x * topLegHalf, stTopY + 0.06, p.pos[2] - structRightVec.z * topLegHalf], [p.pos[0] + structRightVec.x * topLegHalf, stTopY + 0.06, p.pos[2] + structRightVec.z * topLegHalf], 0.24],
            ],
          });
        } else {
          // Single-post olive-green drive/return terminal (rotating silver bullwheel handled via InstancedMesh)
          const colBot = new THREE.Vector3(p.pos[0], yBase - 0.32, p.pos[2]);
          const colTop = new THREE.Vector3(p.pos[0], top.y - 0.10, p.pos[2]);
          addRectBeamBetween(greenMetalGeos, colBot, colTop, 0.14, 0.14, structTVec);

          frameRotMat.makeBasis(structRightVec.clone().negate(), yUp, structTVec);
          frameTransMat.makeTranslation(p.pos[0], top.y - 0.17, p.pos[2]);
          const stFrame = frameTransMat.clone().multiply(frameRotMat);
          addBoxInFrame(greenMetalGeos, stFrame, 0, 0, 0, 0.26, 0.16, 0.28);

          poleHitEntries.push({
            pylonIdx: i,
            isEndpoint: p.isEndpoint,
            height: effPoleH,
            stationType: p.stationType,
            u: p.u,
            base: [p.pos[0], yBase, p.pos[2]],
            top: [top.x, top.y, top.z],
            segments: [
              [[p.pos[0], yBase - 0.1, p.pos[2]], [top.x, top.y, top.z], 0.22],
              [[cLeft.x, cLeft.y, cLeft.z], [cRight.x, cRight.y, cRight.z], 0.16],
            ],
          });
        }
      } else if (isTiltedGreen) {
        // Tilted green rectangular T-pole + silver-grey horizontal crossarm (Photo 3)
        const baseOff = 0.21;
        const topOff = -0.11;
        const bx = p.pos[0] + rightVec.x * baseOff;
        const bz = p.pos[2] + rightVec.z * baseOff;
        const yBase = sampleTerrainY ? sampleTerrainY(bx, bz) : p.pos[1];
        const basePt = new THREE.Vector3(bx, yBase - 0.30, bz);
        const topAttachPt = new THREE.Vector3(
          p.pos[0] + rightVec.x * topOff,
          top.y - 0.03,
          p.pos[2] + rightVec.z * topOff
        );
        addRectBeamBetween(greenMetalGeos, basePt, topAttachPt, 0.095, 0.125, tVec);

        frameRotMat.makeBasis(rightVec.clone().negate(), yUp, tVec);
        frameTransMat.makeTranslation(bx, yBase + 0.02, bz);
        addBoxInFrame(darkGeos, frameTransMat.clone().multiply(frameRotMat), 0, 0, 0, 0.14, 0.12, 0.16);

        const armExt = crossHalf + 0.055;
        const cArmL = top.clone().addScaledVector(rightVec, -armExt);
        const cArmR = top.clone().addScaledVector(rightVec, armExt);
        addRectBeamBetween(bugelSilverMetalGeos, cArmL, cArmR, 0.052, 0.064, tVec);

        frameTransMat.makeTranslation(topAttachPt.x, top.y + 0.025, topAttachPt.z);
        addBoxInFrame(bugelSilverMetalGeos, frameTransMat.clone().multiply(frameRotMat), 0, 0, 0, 0.15, 0.048, 0.088);
        poleHitEntries.push({
          pylonIdx: i,
          isEndpoint: p.isEndpoint,
          height: effPoleH,
          stationType: p.stationType,
          u: p.u,
          base: [bx, yBase, bz],
          top: [top.x, top.y, top.z],
          segments: [
            [[bx, yBase - 0.05, bz], [topAttachPt.x, topAttachPt.y, topAttachPt.z], 0.13],
            [[cArmL.x, cArmL.y, cArmL.z], [cArmR.x, cArmR.y, cArmR.z], 0.11],
          ],
        });
      } else if (!isRopeTow && p.is_station) {
        const yStBase = sampleTerrainY ? sampleTerrainY(p.pos[0], p.pos[2]) : p.pos[1];
        if (i === pylons.length - 1 && p.stationType === 'unroofed') {
          // Low-poly 3-legged top return station
          const st = addThreeLeggedTopStation({
            blueGeos: targetBlueGeos,
            darkGeos: targetDarkGeos,
            p,
            top,
            effPoleH,
            crossHalf,
            structTVec,
            structRightVec,
            sampleTerrainY,
            frameRotMat,
            frameTransMat,
            yUp,
          });
          poleHitEntries.push({
            pylonIdx: i,
            isEndpoint: p.isEndpoint,
            height: effPoleH,
            stationType: p.stationType,
            u: p.u,
            base: [p.pos[0], yStBase, p.pos[2]],
            top: [top.x, st.stTopY + 0.04, top.z],
            segments: [
              [[st.lBot.x, st.lBot.y + 0.14, st.lBot.z], [st.lTop.x, st.lTop.y, st.lTop.z], 0.14],
              [[st.rBot.x, st.rBot.y + 0.14, st.rBot.z], [st.rTop.x, st.rTop.y, st.rTop.z], 0.14],
              [[st.bBot.x, st.bBot.y + 0.14, st.bBot.z], [st.bTop.x, st.bTop.y, st.bTop.z], 0.14],
              [[st.lTop.x, st.lTop.y, st.lTop.z], [st.rTop.x, st.rTop.y, st.rTop.z], 0.18],
              [[st.frontCenter.x, st.frontCenter.y, st.frontCenter.z], [st.bTop.x, st.bTop.y, st.bTop.z], 0.16],
            ],
          });
        } else {
          // Ultra-low-poly 4-leg trapezoidal double-П бугель station with optional hut-like snow roof
          const stTopY = top.y + 0.06;
          const spanHalf = 0.24;
          const topLegHalf = crossHalf + 0.13;
          const botLegHalf = topLegHalf + 0.12;
          const fwd = addTrapezoidPortal(
            targetBlueGeos,
            p.pos[0] + structTVec.x * spanHalf,
            p.pos[2] + structTVec.z * spanHalf,
            p.pos[1],
            stTopY,
            structRightVec,
            topLegHalf,
            botLegHalf,
            sampleTerrainY,
            false
          );
          const bck = addTrapezoidPortal(
            targetBlueGeos,
            p.pos[0] - structTVec.x * spanHalf,
            p.pos[2] - structTVec.z * spanHalf,
            p.pos[1],
            stTopY,
            structRightVec,
            topLegHalf,
            botLegHalf,
            sampleTerrainY,
            false
          );
          addCylinderBetween(targetBlueGeos, fwd.lTop, bck.lTop, 0.040, 0.040, 4);
          addCylinderBetween(targetBlueGeos, fwd.rTop, bck.rTop, 0.040, 0.040, 4);

          let roofPeakY = stTopY + 0.06;
          if (p.stationType === 'roofed') {
            const roofH = addStationGableRoof(
              targetWoodGeos,
              targetSnowGeos,
              p.pos[0],
              stTopY + 0.03,
              p.pos[2],
              structRightVec,
              structTVec,
              topLegHalf,
              spanHalf
            );
            roofPeakY = stTopY + 0.03 + roofH;
          }

          poleHitEntries.push({
            pylonIdx: i,
            isEndpoint: p.isEndpoint,
            height: effPoleH,
            stationType: p.stationType,
            u: p.u,
            base: [p.pos[0], yStBase, p.pos[2]],
            top: [top.x, roofPeakY, top.z],
            segments: [
              [[p.pos[0] - structRightVec.x * botLegHalf, yStBase, p.pos[2] - structRightVec.z * botLegHalf], [fwd.lTop.x, stTopY, fwd.lTop.z], 0.15],
              [[p.pos[0] + structRightVec.x * botLegHalf, yStBase, p.pos[2] + structRightVec.z * botLegHalf], [fwd.rTop.x, stTopY, fwd.rTop.z], 0.15],
              [[p.pos[0] - structRightVec.x * topLegHalf, stTopY + 0.06, p.pos[2] - structRightVec.z * topLegHalf], [p.pos[0] + structRightVec.x * topLegHalf, stTopY + 0.06, p.pos[2] + structRightVec.z * topLegHalf], 0.24],
            ],
          });
        }
      } else if (!isRopeTow) {
        // Intermediate бугель (T-bar) pillars: slightly trapezoidal blue П-shaped portal frames (1.2x wider)
        const topLegHalf = (crossHalf + 0.12) * 1.2;
        const botLegHalf = topLegHalf + 0.12 * 1.2;
        addTrapezoidPortal(
          targetBlueGeos,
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
        const yStBase = sampleTerrainY ? sampleTerrainY(p.pos[0], p.pos[2]) : p.pos[1];
        const lBot = [p.pos[0] - rightVec.x * botLegHalf, yStBase, p.pos[2] - rightVec.z * botLegHalf];
        const rBot = [p.pos[0] + rightVec.x * botLegHalf, yStBase, p.pos[2] + rightVec.z * botLegHalf];
        const lTop = [top.x - rightVec.x * topLegHalf, top.y, top.z - rightVec.z * topLegHalf];
        const rTop = [top.x + rightVec.x * topLegHalf, top.y, top.z + rightVec.z * topLegHalf];
        poleHitEntries.push({
          pylonIdx: i,
          isEndpoint: p.isEndpoint,
          height: effPoleH,
          stationType: p.stationType,
          u: p.u,
          base: [p.pos[0], yStBase, p.pos[2]],
          top: [top.x, top.y, top.z],
          segments: [
            [lBot, lTop, 0.13],
            [rBot, rTop, 0.13],
            [lTop, rTop, 0.13],
          ],
        });
      } else {
        // Південний baby lift (id 7): snow-seated compact drive/return housing (no wooden platform)
        frameRotMat.makeBasis(structRightVec.clone().negate(), yUp, structTVec);
        frameTransMat.makeTranslation(p.pos[0], basePosY, p.pos[2]);
        const stFrame = frameTransMat.clone().multiply(frameRotMat);
        if (i === 0) {
          addBoxInFrame(blueMetalGeos, stFrame, 0, 0.04, 0.02, 0.22, 0.20, 0.26);
          addBoxInFrame(darkGeos, stFrame, 0, 0.146, 0.02, 0.23, 0.015, 0.27);
          addBoxInFrame(blueMetalGeos, stFrame, 0, 0.05, 0.16, 0.13, 0.20, 0.12);
          addCylinderBetween(
            silverMetalGeos,
            new THREE.Vector3(p.pos[0], basePosY + 0.08, p.pos[2]),
            new THREE.Vector3(p.pos[0], top.y - 0.012, p.pos[2]),
            0.028,
            0.024,
            6
          );
        } else if (p.is_station) {
          addBoxInFrame(blueMetalGeos, stFrame, 0, 0.035, -0.02, 0.19, 0.18, 0.22);
          addCylinderBetween(
            silverMetalGeos,
            new THREE.Vector3(p.pos[0], basePosY + 0.08, p.pos[2]),
            new THREE.Vector3(p.pos[0], top.y - 0.012, p.pos[2]),
            0.028,
            0.024,
            6
          );
        } else {
          // Intermediate rope_tow support post + slim crossarm
          addCylinderBetween(
            silverMetalGeos,
            new THREE.Vector3(p.pos[0], basePosY - 0.04, p.pos[2]),
            new THREE.Vector3(p.pos[0], top.y, p.pos[2]),
            0.022,
            0.018,
            6
          );
          addCylinderBetween(silverMetalGeos, cLeft, cRight, 0.014, 0.014, 5);
        }
        let hitTopY = top.y;
        if (p.isEndpoint && p.stationType === 'roofed') {
          const roofY = top.y + 0.18;
          const postHalf = 0.20;
          for (const sx of [-1, 1]) {
            addCylinderBetween(
              blueMetalGeos,
              new THREE.Vector3(p.pos[0] + structRightVec.x * (sx * postHalf), basePosY - 0.05, p.pos[2] + structRightVec.z * (sx * postHalf)),
              new THREE.Vector3(p.pos[0] + structRightVec.x * (sx * postHalf), roofY + 0.02, p.pos[2] + structRightVec.z * (sx * postHalf)),
              0.02,
              0.02,
              4
            );
          }
          const roofH = addStationGableRoof(
            stationWoodGeos,
            stationSnowGeos,
            p.pos[0],
            roofY,
            p.pos[2],
            structRightVec,
            structTVec,
            0.22,
            0.14,
            0.40,
            0.022,
            0.036
          );
          hitTopY = roofY + roofH;
        }
        poleHitEntries.push({
          pylonIdx: i,
          isEndpoint: p.isEndpoint,
          height: effPoleH,
          stationType: p.stationType,
          u: p.u,
          base: [p.pos[0], basePosY, p.pos[2]],
          top: [top.x, hitTopY, top.z],
          segments: [
            [[p.pos[0], basePosY - 0.05, p.pos[2]], [top.x, hitTopY + 0.05, top.z], 0.22],
          ],
        });
      }

      if (p.is_station && isTiltedGreen) {
        silverStationWheels.push({
          liftIdx: liftSimData.length,
          pos: new THREE.Vector3(top.x, top.y - 0.04, top.z),
          radius: crossHalf * 0.98,
          wasVisible: true,
        });
      } else if (p.is_station && isRopeTow) {
        silverStationWheels.push({
          liftIdx: liftSimData.length,
          pos: new THREE.Vector3(top.x, top.y - 0.012, top.z),
          radius: crossHalf * 0.96,
          wasVisible: true,
        });
      } else if (p.is_station) {
        const isThreeLeggedTop =
          !isChair && !isRopeTow && !isTiltedGreen && i === pylons.length - 1 && p.stationType === 'unroofed';
        targetWheelList.push({
          liftIdx: liftSimData.length,
          pos: new THREE.Vector3(top.x, top.y - 0.07, top.z),
          radius: crossHalf * 0.95,
          color: isThreeLeggedTop ? 0x7c3a38 : 0x33373d,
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
          targetDarkGeos.push(sheave);
        }
      }

      if (!isMidChair) {
        const cableYOff = isChair ? 0.02 : isRopeTow ? 0.0 : -0.02;
        const upPt = isTiltedGreen ? cLeft : cRight;
        const downPt = isTiltedGreen ? cRight : cLeft;
        upCablePts.push(upPt.clone().add(new THREE.Vector3(0, cableYOff, 0)));
        downCablePts.push(downPt.clone().add(new THREE.Vector3(0, cableYOff, 0)));
      }
    }

    const buildCableSamples = (pts, cableR = 0.013, targetGeos = cableGeos, noSag = false) => {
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
          const sagScale = noSag || spanLen < 1.5 ? 0 : 0.14 * Math.min(spanLen / 10, 1.4);
          const sag0 = sagScale * Math.sin(Math.PI * t0);
          const sag1 = sagScale * Math.sin(Math.PI * t1);
          pA.y -= sag0;
          pB.y -= sag1;
          addCylinderBetween(targetGeos, pA, pB, cableR, cableR, 4);
          if (samples.length === 0) samples.push(pA.clone());
          totalLen += pA.distanceTo(pB);
          samples.push(pB.clone());
          cumLens.push(totalLen);
        }
      }
      return { samples, cumLens, totalLen };
    };

    const haulCableR = isChair ? 0.013 / 1.5 : isRopeTow ? 0.0085 : 0.013;
    const targetCableGeos = isChair ? chairCableGeos : isGhostLift ? ghostLiftGeos : cableGeos;
    const upCable = buildCableSamples(upCablePts, haulCableR, targetCableGeos, isRopeTow);
    const downCable = buildCableSamples(downCablePts.slice().reverse(), haulCableR, targetCableGeos, isRopeTow);

    if (!isChair && !isRopeTow) {
      const rampSpec = resolveLiftExitRamp(lift, pylons, sampleTerrainY);
      if (rampSpec) {
        exitRamp = addExitRampPrism(rampWoodGeos, rampSpec, sampleTerrainY);
        exitRamp.startCableS = projectXZToCableS(upCable, rampSpec.centerPos[0], rampSpec.centerPos[2]);
        exitRamp.startOffsetU = Math.max(0.2, upCable.totalLen - exitRamp.startCableS);
      }
    }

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
          addCylinderBetween(chairCableGeos, pA, pB, powerCableR, powerCableR, 4);
        }
      }
    }

    const bounds = new THREE.Box3();
    for (const p of upCable.samples) bounds.expandByPoint(p);
    for (const p of downCable.samples) bounds.expandByPoint(p);
    bounds.expandByScalar(isChair ? 4.0 : 1.8);

    // Overall bugel count 1.5x less (spacing * 1.5 compared to previous 1.65 * 1.5)
    const spacing = isChair ? 2.55 : isRopeTow ? 1.15 : 1.65 * 1.5 * 1.5;
    const nCarriers = Math.max(4, Math.floor(upCable.totalLen / spacing));

    const isClosedLoop = !isChair;
    // Південний baby lift (id 7): short super-low kids rope tow
    const isBabyLift = isRopeTow;
    const topTurnCenter =
      isClosedLoop && upCablePts.length > 0 && downCablePts.length > 0
        ? upCablePts[upCablePts.length - 1].clone().add(downCablePts[downCablePts.length - 1]).multiplyScalar(0.5)
        : null;
    const botTurnCenter =
      isClosedLoop && upCablePts.length > 0 && downCablePts.length > 0
        ? upCablePts[0].clone().add(downCablePts[0]).multiplyScalar(0.5)
        : null;
    const topArcLen = isClosedLoop ? Math.PI * crossHalf : 0;
    const botArcLen = isClosedLoop ? Math.PI * crossHalf : 0;
    const loopLen = isClosedLoop ? upCable.totalLen + topArcLen + downCable.totalLen + botArcLen : 0;

    const activeSpeedU = isChair ? 0.62 : isRopeTow ? 0.38 : 0.72;
    liftSimData.push({
      id: lift.id,
      name: lift.name,
      type: lift.type,
      style: lift.style || null,
      isChair,
      isBabyLift,
      isClosedLoop,
      isGhost: isGhostLift,
      isInactive: isInactiveLift,
      isReversed: isTiltedGreen,
      active: !isInactiveLift,
      activeSpeedU,
      poleH,
      crossHalf,
      upCable,
      downCable,
      topTurnCenter,
      topTurnFwd,
      topTurnRight,
      topArcLen,
      botTurnCenter,
      botTurnFwd,
      botTurnRight,
      botArcLen,
      loopLen,
      loopDist: isClosedLoop && isTiltedGreen ? 0.29 * (loopLen / (nCarriers * 2)) : 0,
      bounds,
      nCarriers,
      speedU: isInactiveLift ? 0 : activeSpeedU,
      phase: isTiltedGreen ? 0.29 / nCarriers : 0,
      carriers: [],
      midStation: lift.mid_station || null,
      botExtendU,
      exitRamp,
      rampStartOffsetU: exitRamp ? exitRamp.startOffsetU : 0,
      fallStop: { state: 'RUN', t: 0, jolt: 0 },
    });
  }

  if (blueMetalGeos.length > 0) {
    const blueMetalMesh = new THREE.Mesh(mergeGeometriesSimple(blueMetalGeos), bluePillarMat);
    blueMetalMesh.castShadow = true;
    blueMetalMesh.receiveShadow = true;
    group.add(blueMetalMesh);
  }

  if (bugelBlueMetalGeos.length > 0) {
    const bugelBlueMetalMesh = new THREE.Mesh(mergeGeometriesSimple(bugelBlueMetalGeos), bugelBluePillarMat);
    bugelBlueMetalMesh.castShadow = true;
    bugelBlueMetalMesh.receiveShadow = true;
    group.add(bugelBlueMetalMesh);
  }

  if (redMetalGeos.length > 0) {
    const redMetalMesh = new THREE.Mesh(mergeGeometriesSimple(redMetalGeos), redTopMat);
    redMetalMesh.castShadow = true;
    redMetalMesh.receiveShadow = true;
    group.add(redMetalMesh);
  }

  if (greenMetalGeos.length > 0) {
    const greenMetalMesh = new THREE.Mesh(mergeGeometriesSimple(greenMetalGeos), greenPillarMat);
    greenMetalMesh.castShadow = true;
    greenMetalMesh.receiveShadow = true;
    group.add(greenMetalMesh);
  }

  if (silverMetalGeos.length > 0) {
    const silverMetalMesh = new THREE.Mesh(mergeGeometriesSimple(silverMetalGeos), silverArmMat);
    silverMetalMesh.castShadow = true;
    silverMetalMesh.receiveShadow = true;
    group.add(silverMetalMesh);
  }

  if (bugelSilverMetalGeos.length > 0) {
    const bugelSilverMetalMesh = new THREE.Mesh(mergeGeometriesSimple(bugelSilverMetalGeos), bugelSilverArmMat);
    bugelSilverMetalMesh.castShadow = true;
    bugelSilverMetalMesh.receiveShadow = true;
    group.add(bugelSilverMetalMesh);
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

  if (darkGeos.length > 0) {
    const darkMesh = new THREE.Mesh(mergeGeometriesSimple(darkGeos), darkWheelMat);
    darkMesh.castShadow = true;
    group.add(darkMesh);
  }

  // Rotating station center bullwheels (shared single InstancedMesh)
  const wheelParts = [
    new THREE.CylinderGeometry(1.0, 1.0, 0.045, 10),
    new THREE.BoxGeometry(1.92, 0.024, 0.14),
    new THREE.BoxGeometry(0.14, 0.024, 1.92),
    new THREE.CylinderGeometry(0.24, 0.24, 0.075, 8),
  ];
  const wheelMergedGeo = mergeGeometriesSimple(wheelParts);
  const stationWheelInst = new THREE.InstancedMesh(wheelMergedGeo, stationWheelMat, Math.max(1, stationWheels.length));
  stationWheelInst.count = stationWheels.length;
  if (stationWheels.length > 0) {
    const sWheelCol = new THREE.Color();
    for (let i = 0; i < stationWheels.length; i++) {
      stationWheelInst.setColorAt(i, sWheelCol.setHex(stationWheels[i].color ?? 0x33373d));
    }
    if (stationWheelInst.instanceColor) stationWheelInst.instanceColor.needsUpdate = true;
  }
  group.add(stationWheelInst);

  const silverStationWheelInst = new THREE.InstancedMesh(
    wheelMergedGeo,
    silverArmMat,
    Math.max(1, silverStationWheels.length)
  );
  silverStationWheelInst.count = silverStationWheels.length;
  group.add(silverStationWheelInst);

  const effGhostMat = ghostMat || bluePillarMat;
  if (ghostLiftGeos.length > 0) {
    const ghostLiftMesh = new THREE.Mesh(mergeGeometriesSimple(ghostLiftGeos), effGhostMat);
    group.add(ghostLiftMesh);
  }
  let ghostStationSnowMesh = null;
  if (ghostStationSnowGeos.length > 0) {
    ghostStationSnowMesh = new THREE.Mesh(mergeGeometriesSimple(ghostStationSnowGeos), effGhostMat);
    group.add(ghostStationSnowMesh);
  }
  const ghostStationWheelInst = new THREE.InstancedMesh(wheelMergedGeo, effGhostMat, Math.max(1, ghostStationWheels.length));
  ghostStationWheelInst.count = ghostStationWheels.length;
  group.add(ghostStationWheelInst);

  if (cableGeos.length > 0) {
    const cableMesh = new THREE.Mesh(mergeGeometriesSimple(cableGeos), cableMat);
    group.add(cableMesh);
  }
  if (chairCableGeos.length > 0) {
    const chairCableMesh = new THREE.Mesh(mergeGeometriesSimple(chairCableGeos), cableMat);
    chairCableMesh.castShadow = true;
    group.add(chairCableMesh);
  }

  let totalTbars = 0;
  let totalGhostTbars = 0;
  let totalBabySticks = 0;
  let totalChairs = 0;
  for (const ls of liftSimData) {
    if (ls.isChair) totalChairs += ls.nCarriers * 2;
    else if (ls.isBabyLift) totalBabySticks += ls.nCarriers * 2;
    else if (ls.isGhost) totalGhostTbars += ls.nCarriers * 2;
    else totalTbars += ls.nCarriers * 2;
  }

  // Baby-lift outward-pointing grey plastic sticks (0.20 u along local +Y from cable clamp)
  const babyStickMat = new THREE.MeshStandardMaterial({
    color: 0x8f969e,
    roughness: 0.58,
    metalness: 0.08,
  });
  const babyStickParts = [];
  const bsCollar = new THREE.CylinderGeometry(0.014, 0.015, 0.026, 6);
  bsCollar.translate(0, 0.012, 0);
  babyStickParts.push(bsCollar);
  const bsRod = new THREE.CylinderGeometry(0.010, 0.011, 0.185, 6);
  bsRod.translate(0, 0.105, 0);
  babyStickParts.push(bsRod);
  const bsCap = new THREE.CylinderGeometry(0.013, 0.014, 0.024, 6);
  bsCap.translate(0, 0.195, 0);
  babyStickParts.push(bsCap);
  const babyStickInst = new THREE.InstancedMesh(
    mergeGeometriesSimple(babyStickParts),
    babyStickMat,
    Math.max(1, totalBabySticks)
  );
  babyStickInst.count = totalBabySticks;
  babyStickInst.castShadow = true;

  // Three-part dynamic T-bar meshes:
  // 1) Retractable dark rope: unit cylinder Y in [0, 1] from orange stem top up to cable
  const cordGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 1.0, 4);
  cordGeo.translate(0, 0.5, 0);
  const tbarCordInst = new THREE.InstancedMesh(cordGeo, darkWheelMat, Math.max(1, totalTbars));
  tbarCordInst.count = totalTbars;
  const ghostTbarCordInst = new THREE.InstancedMesh(cordGeo, effGhostMat, Math.max(1, totalGhostTbars));
  ghostTbarCordInst.count = totalGhostTbars;

  // 2) Orange central handle stem: unit cylinder Y in [0, 1] rising from sitting bar
  const stemGeo = new THREE.CylinderGeometry(0.0145, 0.0145, 1.0, 5);
  stemGeo.translate(0, 0.5, 0);
  const tbarStemInst = new THREE.InstancedMesh(stemGeo, tbarStemMat, Math.max(1, totalTbars));
  tbarStemInst.count = totalTbars;
  const ghostTbarStemInst = new THREE.InstancedMesh(stemGeo, effGhostMat, Math.max(1, totalGhostTbars));
  ghostTbarStemInst.count = totalGhostTbars;

  // 3) Dark horizontal T-bar sitting stick: 0.30 units wide along X
  const stickGeo = new THREE.CylinderGeometry(0.015, 0.015, 0.30, 5);
  stickGeo.rotateZ(Math.PI * 0.5);
  const tbarStickInst = new THREE.InstancedMesh(stickGeo, darkWheelMat, Math.max(1, totalTbars));
  tbarStickInst.count = totalTbars;
  const ghostTbarStickInst = new THREE.InstancedMesh(stickGeo, effGhostMat, Math.max(1, totalGhostTbars));
  ghostTbarStickInst.count = totalGhostTbars;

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
  const chairInst = new THREE.InstancedMesh(mergeGeometriesSimple(hangerParts), chairMat, Math.max(1, totalChairs));
  chairInst.count = totalChairs;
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
    Math.max(1, totalChairs)
  );
  chairShadowInst.count = totalChairs;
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

  group.add(
    tbarCordInst,
    tbarStemInst,
    tbarStickInst,
    ghostTbarCordInst,
    ghostTbarStemInst,
    ghostTbarStickInst,
    babyStickInst,
    chairInst,
    chairShadowInst
  );
  for (const inst of [
    stationWheelInst,
    silverStationWheelInst,
    ghostStationWheelInst,
    tbarCordInst,
    tbarStemInst,
    tbarStickInst,
    ghostTbarCordInst,
    ghostTbarStemInst,
    ghostTbarStickInst,
    babyStickInst,
    chairInst,
    chairShadowInst,
  ]) {
    inst.frustumCulled = false;
  }

  let tIdx = 0;
  let gTIdx = 0;
  let bIdx = 0;
  let cIdx = 0;
  function syncCarrierLoopPos(ls, car) {
    const L = ls.loopLen;
    const s = (((car.baseLoopS + ls.loopDist) % L) + L) % L;
    const upLen = ls.upCable.totalLen;
    const topEnd = upLen + ls.topArcLen;
    const downEnd = topEnd + ls.downCable.totalLen;
    car.loopS = s;
    if (s < upLen) {
      car.side = 'up';
      car.segU = s / Math.max(1e-5, upLen);
    } else if (s < topEnd) {
      car.side = 'top_turn';
      car.segU = (s - upLen) / Math.max(1e-5, ls.topArcLen);
    } else if (s < downEnd) {
      car.side = 'down';
      car.segU = (s - topEnd) / Math.max(1e-5, ls.downCable.totalLen);
    } else {
      car.side = 'bot_turn';
      car.segU = (s - downEnd) / Math.max(1e-5, ls.botArcLen);
    }
  }

  for (const ls of liftSimData) {
    if (ls.isClosedLoop) {
      const totalCount = ls.nCarriers * 2;
      for (let k = 0; k < totalCount; k++) {
        const car = {
          baseLoopS: (k / totalCount) * ls.loopLen,
          loopS: 0,
          segU: 0,
          baseU: 0,
          side: 'up',
          curLagU: 0,
          riderS: 0,
          guideRider: null,
          isGuiding: false,
          anim: null,
          instIdx: ls.isBabyLift ? bIdx++ : ls.isGhost ? gTIdx++ : tIdx++,
          riders: [],
          isOccupied: false,
          barPos: new THREE.Vector3(),
          barYaw: 0,
          wasVisible: true,
        };
        syncCarrierLoopPos(ls, car);
        car.baseU = car.side === 'up' ? car.segU : 0;
        ls.carriers.push(car);
      }
    } else {
      for (let k = 0; k < ls.nCarriers; k++) {
        ls.carriers.push({
          baseU: k / ls.nCarriers,
          side: 'up',
          instIdx: ls.isChair ? cIdx++ : ls.isGhost ? gTIdx++ : tIdx++,
          riders: [],
          isOccupied: false,
          barPos: new THREE.Vector3(),
          barYaw: 0,
          wasVisible: true,
        });
        ls.carriers.push({
          baseU: ls.style === 'tilted_green' ? ((k + 0.41) / ls.nCarriers) % 1.0 : k / ls.nCarriers,
          side: 'down',
          instIdx: ls.isChair ? cIdx++ : ls.isGhost ? gTIdx++ : tIdx++,
          riders: [],
          isOccupied: false,
          barPos: new THREE.Vector3(),
          barYaw: 0,
          wasVisible: true,
        });
      }
    }
  }

  // Randomly mark ~3% of active non-ghost бугелі as broken (either missing orange stem + perpendicular stick, or missing perpendicular stick)
  {
    const bugelPool = [];
    for (const ls of liftSimData) {
      if (ls.isChair || ls.isBabyLift || ls.isGhost || ls.isInactive) continue;
      for (const car of ls.carriers) bugelPool.push(car);
    }
    if (bugelPool.length > 0) {
      const nBroken = Math.max(1, Math.round(bugelPool.length * 0.03));
      for (let i = 0; i < nBroken; i++) {
        const j = i + Math.floor(Math.random() * (bugelPool.length - i));
        const picked = bugelPool[j];
        bugelPool[j] = bugelPool[i];
        picked.isBroken = true;
        picked.brokenType = Math.random() < 0.5 ? 'no_stem_stick' : 'no_stick';
      }
    }
  }

  function sampleCableDistInto(cable, sDist, outPos, outDir) {
    const sTarget = Math.max(0, Math.min(cable.totalLen, sDist));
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

  function sampleCableInto(cable, u, outPos, outDir) {
    const sTarget = (((u % 1) + 1) % 1) * cable.totalLen;
    sampleCableDistInto(cable, sTarget, outPos, outDir);
  }

  function sampleRampOrGroundY(ls, x, z) {
    const groundY = sampleTerrainY ? sampleTerrainY(x, z) : 0;
    const ramp = ls.exitRamp;
    if (!ramp) return groundY;
    const dx = x - ramp.startPos.x;
    const dz = z - ramp.startPos.z;
    const along = dx * ramp.tVec.x + dz * ramp.tVec.z;
    const localLat = dx * ramp.rightVec.x + dz * ramp.rightVec.z;
    const rampT = along / Math.max(1e-4, ramp.lengthU);
    if (rampT >= 0 && rampT <= 1 && Math.abs(localLat) <= ramp.halfW) {
      return Math.max(groundY, ramp.yStart + (ramp.yEndTop - ramp.yStart) * rampT);
    }
    return groundY;
  }

  function startRampThrow(ls, car, barPos, barYaw) {
    const ramp = ls.exitRamp;
    if (!ramp) return;
    const landAlong = ramp.lengthU * 0.42;
    const cableLat = (ls.isReversed ? -1 : 1) * ls.crossHalf * 0.92;
    const maxLocalLat = Math.max(0.05, ramp.halfW - 0.08);
    const localLat = Math.max(-maxLocalLat, Math.min(maxLocalLat, cableLat - ramp.lat));
    const landX = ramp.startPos.x + ramp.tVec.x * landAlong + ramp.rightVec.x * localLat;
    const landZ = ramp.startPos.z + ramp.tVec.z * landAlong + ramp.rightVec.z * localLat;
    const landY = ramp.yStart + (ramp.yEndTop - ramp.yStart) * 0.42 + 0.025;
    car.anim = {
      type: 'ramp_throw',
      t: 0,
      fallDur: 0.36,
      retractDur: 1.0,
      startPos: barPos.clone(),
      landPos: new THREE.Vector3(landX, landY, landZ),
      startYaw: barYaw,
    };
  }

  function startGuideRetract(car, barPos, barYaw) {
    car.anim = {
      type: 'guide_retract',
      t: 0,
      dur: 0.40,
      startPos: barPos.clone(),
      startYaw: barYaw,
    };
  }

  function triggerLiftFallStop(ls) {
    if (!ls || !ls.active || ls.isChair || ls.isBabyLift || ls.isGhost) return;
    if (!ls.fallStop) ls.fallStop = { state: 'RUN', t: 0, jolt: 0 };
    if (ls.fallStop.state === 'RUN') {
      ls.fallStop.state = 'STOP_DELAY';
      ls.fallStop.t = 0;
    }
  }

  function startFallRetract(ls, car, barPos, barYaw) {
    const looseX = barPos.x;
    const looseZ = barPos.z;
    const groundY = sampleTerrainY ? sampleTerrainY(looseX, looseZ) : barPos.y - 0.19;
    const looseY = Math.max(groundY + 0.04, barPos.y - 0.14);
    car.anim = {
      type: 'fall_retract',
      t: 0,
      dropDur: 0.28,
      retractDur: 3.65,
      startPos: barPos.clone(),
      loosePos: new THREE.Vector3(looseX, looseY, looseZ),
      startYaw: barYaw,
    };
  }

  // Static 1-draw-call anisotropic compressed-snow ribbon under non-ghost T-bar uptracks
  let tbarTracksMat = null;
  {
    const smooth01 = (t) => {
      const c = Math.max(0, Math.min(1, t));
      return c * c * (3 - 2 * c);
    };
    const trackPos = [];
    const trackNorm = [];
    const trackUv = [];
    const trackAlong = [];
    const trackFade = [];
    const trackTan = [];
    const trackRight = [];
    const trackIdx = [];
    const sTrackPos = new THREE.Vector3();
    const sTrackDir = new THREE.Vector3();
    const sTrackNorm = new THREE.Vector3(0, 1, 0);
    const halfW = 0.252;
    let vBase = 0;

    for (const ls of liftSimData) {
      if (ls.isChair || ls.type === 'rope_tow' || ls.isGhost || ls.isInactive) continue;
      const trackCenterShift = ls.isReversed ? 0.042 : -0.042;
      const totalLen = ls.upCable.totalLen;
      const startS =
        ls.id === 3
          ? 1.75
          : ls.id === 1 || ls.id === 5
          ? 0.95
          : ls.id === 8
          ? 0.80
          : 0.55 + (ls.botExtendU || 0);
      const endS = totalLen - (ls.rampStartOffsetU > 0 ? ls.rampStartOffsetU + 0.45 : 1.00);
      if (endS <= startS + 0.5) continue;

      const nSteps = Math.max(2, Math.ceil((endS - startS) / 0.65));
      for (let step = 0; step <= nSteps; step++) {
        const s = startS + ((endS - startS) * step) / nSteps;
        sampleCableInto(ls.upCable, s / Math.max(totalLen, 1e-4), sTrackPos, sTrackDir);
        const hLen = Math.hypot(sTrackDir.x, sTrackDir.z) || 1.0;
        const tx = sTrackDir.x / hLen;
        const tz = sTrackDir.z / hLen;
        const rx = -tz;
        const rz = tx;
        const fade = smooth01((s - startS) / 0.75) * smooth01((endS - s) / 0.75);

        for (let col = 0; col < 3; col++) {
          const uFrac = col * 0.5;
          const off = trackCenterShift + (uFrac - 0.5) * 2.0 * halfW;
          const vx = sTrackPos.x + rx * off;
          const vz = sTrackPos.z + rz * off;
          const vy = (sampleTerrainY ? sampleTerrainY(vx, vz) : sTrackPos.y) + 0.015;
          if (sampleTerrainNormal) {
            sampleTerrainNormal(vx, vz, sTrackNorm);
          } else {
            sTrackNorm.set(0, 1, 0);
          }
          trackPos.push(vx, vy, vz);
          trackNorm.push(sTrackNorm.x, sTrackNorm.y, sTrackNorm.z);
          trackUv.push(uFrac, s);
          trackAlong.push(s);
          trackFade.push(fade);
          trackTan.push(tx, 0, tz);
          trackRight.push(rx, 0, rz);
        }

        if (step < nSteps) {
          const row0 = vBase + step * 3;
          const row1 = row0 + 3;
          // CCW upward-facing (+Y) winding: (right x forward) = +Y
          trackIdx.push(row0, row0 + 1, row1 + 1, row0, row1 + 1, row1);
          trackIdx.push(row0 + 1, row0 + 2, row1 + 2, row0 + 1, row1 + 2, row1 + 1);
        }
      }
      vBase += (nSteps + 1) * 3;
    }

    if (trackIdx.length > 0) {
      const trackGeo = new THREE.BufferGeometry();
      trackGeo.setAttribute('position', new THREE.Float32BufferAttribute(trackPos, 3));
      trackGeo.setAttribute('normal', new THREE.Float32BufferAttribute(trackNorm, 3));
      trackGeo.setAttribute('uv', new THREE.Float32BufferAttribute(trackUv, 2));
      trackGeo.setAttribute('aAlong', new THREE.Float32BufferAttribute(trackAlong, 1));
      trackGeo.setAttribute('aFade', new THREE.Float32BufferAttribute(trackFade, 1));
      trackGeo.setAttribute('aTangent', new THREE.Float32BufferAttribute(trackTan, 3));
      trackGeo.setAttribute('aRight', new THREE.Float32BufferAttribute(trackRight, 3));
      trackGeo.setIndex(trackIdx);

      tbarTracksMat = createTbarTrackMaterial({ sunDirUniform, snowMixUniform });
      const tbarTracksMesh = new THREE.Mesh(trackGeo, tbarTracksMat);
      tbarTracksMesh.name = 'TbarCompactedTracks';
      tbarTracksMesh.renderOrder = -1;
      tbarTracksMesh.frustumCulled = false;
      group.add(tbarTracksMesh);
    }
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
    let initSilverWheelsDirty = false;
    let initGhostWheelsDirty = false;
    let initTbarsDirty = false;
    let initGhostTbarsDirty = false;
    let initBabySticksDirty = false;
    let initChairsDirty = false;
    for (let li = 0; li < liftSimData.length; li++) {
      const ls = liftSimData[li];
      if (ls.active) continue;
      for (const car of ls.carriers) {
        if (ls.isInactive && ls.type === 't-bar') {
          car.wasVisible = true;
          writeCarrierPose(ls, car, sPos, sDir);
          initTbarsDirty = true;
          continue;
        }
        car.wasVisible = false;
        if (ls.isChair) {
          setChairMatrix(car.instIdx, HIDDEN_MATRIX);
          initChairsDirty = true;
        } else if (ls.isBabyLift) {
          babyStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          initBabySticksDirty = true;
        } else if (ls.isGhost) {
          ghostTbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          ghostTbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          ghostTbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          initGhostTbarsDirty = true;
        } else {
          tbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          tbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          tbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
          initTbarsDirty = true;
        }
      }
      const initWheelSet = (wheels, inst) => {
        let dirty = false;
        for (let i = 0; i < wheels.length; i++) {
          const sw = wheels[i];
          if (sw.liftIdx !== li) continue;
          sQuat.setFromAxisAngle(yAxis, 0);
          sScale.set(sw.radius, 1, sw.radius);
          sMat.compose(sw.pos, sQuat, sScale);
          inst.setMatrixAt(i, sMat);
          dirty = true;
        }
        return dirty;
      };
      if (initWheelSet(stationWheels, stationWheelInst)) initWheelsDirty = true;
      if (initWheelSet(silverStationWheels, silverStationWheelInst)) initSilverWheelsDirty = true;
      if (initWheelSet(ghostStationWheels, ghostStationWheelInst)) initGhostWheelsDirty = true;
    }
    if (initWheelsDirty) stationWheelInst.instanceMatrix.needsUpdate = true;
    if (initSilverWheelsDirty) silverStationWheelInst.instanceMatrix.needsUpdate = true;
    if (initGhostWheelsDirty) ghostStationWheelInst.instanceMatrix.needsUpdate = true;
    if (initTbarsDirty) {
      tbarCordInst.instanceMatrix.needsUpdate = true;
      tbarStemInst.instanceMatrix.needsUpdate = true;
      tbarStickInst.instanceMatrix.needsUpdate = true;
    }
    if (initGhostTbarsDirty) {
      ghostTbarCordInst.instanceMatrix.needsUpdate = true;
      ghostTbarStemInst.instanceMatrix.needsUpdate = true;
      ghostTbarStickInst.instanceMatrix.needsUpdate = true;
    }
    if (initBabySticksDirty) babyStickInst.instanceMatrix.needsUpdate = true;
    if (initChairsDirty) flushChairMatrices();
  }

  const smooth01Local = (x) => {
    const c = Math.max(0, Math.min(1, x));
    return c * c * (3 - 2 * c);
  };
  const lerpAngleLocal = (a, b, t) => {
    let d = ((b - a + Math.PI) % (Math.PI * 2));
    if (d < 0) d += Math.PI * 2;
    return a + (d - Math.PI) * t;
  };

  function writeCarrierPoseFromSample(ls, car, sPosOut, sDirOut) {
    if (ls.isChair) {
      const yaw = Math.atan2(sDirOut.x, sDirOut.z);
      sQuat.setFromAxisAngle(yAxis, yaw);
      sScale.set(1, 1, 1);
      sMat.compose(sPosOut, sQuat, sScale);
      setChairMatrix(car.instIdx, sMat);
      return 'chair';
    }

    if (ls.isBabyLift) {
      if (car.isOccupied) {
        sDiff.subVectors(car.barPos, sPosOut);
      } else {
        sDiff.set(0, 0, 0);
      }
      if (sDiff.lengthSq() > 1e-6) {
        sDiff.normalize();
      } else {
        const hLen = Math.hypot(sDirOut.x, sDirOut.z) || 1.0;
        const fx = sDirOut.x / hLen;
        const fz = sDirOut.z / hLen;
        const ox = -fz;
        const oz = fx;
        sDiff.set(ox * 0.94 - fx * 0.22, -0.18, oz * 0.94 - fz * 0.22).normalize();
      }
      sQuat.setFromUnitVectors(yAxis, sDiff);
      sScale.set(1, 1, 1);
      sMat.compose(sPosOut, sQuat, sScale);
      babyStickInst.setMatrixAt(car.instIdx, sMat);
      return 'babyStick';
    }

    const cableYaw = Math.atan2(sDirOut.x, sDirOut.z);
    let yaw;
    let stemMax = 0.18;
    let stemFrac = 0.55;
    if (car.isOccupied) {
      sBar.copy(car.barPos);
      yaw = car.barYaw;
      stemMax = 0.28;
      stemFrac = car.isGuiding ? 0.65 : 0.40;
    } else if (car.anim?.type === 'ramp_throw') {
      const a = car.anim;
      if (a.t < a.fallDur) {
        const p = Math.max(0, a.t / a.fallDur);
        const hP = 1 - (1 - p) * (1 - p);
        sBar.x = a.startPos.x + (a.landPos.x - a.startPos.x) * hP;
        sBar.z = a.startPos.z + (a.landPos.z - a.startPos.z) * hP;
        sBar.y = a.startPos.y + (a.landPos.y - a.startPos.y) * (p * p) + Math.sin(p * Math.PI) * 0.06;
        sBar.y = Math.max(sBar.y, sampleRampOrGroundY(ls, sBar.x, sBar.z) + 0.025);
        yaw = a.startYaw + Math.sin(p * Math.PI * 0.5) * 0.35;
        stemMax = 0.28;
      } else {
        const r = Math.min(1, (a.t - a.fallDur) / a.retractDur);
        const ease = smooth01Local(r);
        const retX = sPosOut.x;
        const retY = sPosOut.y - 0.32;
        const retZ = sPosOut.z;
        const swing = Math.sin(r * Math.PI * 2.5) * (1 - r) * r * 0.06;
        sBar.x = a.landPos.x + (retX - a.landPos.x) * ease - sDirOut.x * swing;
        sBar.y = a.landPos.y + (retY - a.landPos.y) * ease;
        sBar.z = a.landPos.z + (retZ - a.landPos.z) * ease - sDirOut.z * swing;
        sBar.y = Math.max(sBar.y, sampleRampOrGroundY(ls, sBar.x, sBar.z) + 0.025);
        yaw = lerpAngleLocal(a.startYaw + 0.35, cableYaw, ease);
        stemMax = 0.28 + (0.18 - 0.28) * ease;
      }
      stemFrac = 0.55;
    } else if (car.anim?.type === 'guide_retract') {
      const a = car.anim;
      const r = Math.min(1, a.t / a.dur);
      const ease = smooth01Local(r);
      sBar.set(
        a.startPos.x + (sPosOut.x - a.startPos.x) * ease,
        a.startPos.y + (sPosOut.y - 0.32 - a.startPos.y) * ease,
        a.startPos.z + (sPosOut.z - a.startPos.z) * ease
      );
      yaw = lerpAngleLocal(a.startYaw, cableYaw, ease);
      stemMax = 0.28 + (0.18 - 0.28) * ease;
      stemFrac = 0.60;
    } else if (car.anim?.type === 'fall_retract') {
      const a = car.anim;
      if (a.t < a.dropDur) {
        const p = Math.max(0, a.t / a.dropDur);
        const dropEase = p * p;
        sBar.lerpVectors(a.startPos, a.loosePos, dropEase);
        const groundY = sampleTerrainY ? sampleTerrainY(sBar.x, sBar.z) : sBar.y - 0.04;
        sBar.y = Math.max(sBar.y, groundY + 0.04);
        yaw = a.startYaw + Math.sin(p * Math.PI * 0.5) * 0.45;
        stemMax = 0.28;
      } else {
        const r = Math.min(1, (a.t - a.dropDur) / a.retractDur);
        const ease = smooth01Local(r);
        const retX = sPosOut.x;
        const retY = sPosOut.y - 0.32;
        const retZ = sPosOut.z;
        const swing = Math.sin(r * Math.PI * 3.5) * (1 - r) * r * 0.11;
        sBar.x = a.loosePos.x + (retX - a.loosePos.x) * ease - sDirOut.x * swing;
        sBar.y = a.loosePos.y + (retY - a.loosePos.y) * ease;
        sBar.z = a.loosePos.z + (retZ - a.loosePos.z) * ease - sDirOut.z * swing;
        const groundY = sampleTerrainY ? sampleTerrainY(sBar.x, sBar.z) : sBar.y - 0.04;
        sBar.y = Math.max(sBar.y, groundY + 0.04);
        yaw = lerpAngleLocal(a.startYaw + 0.45, cableYaw, ease);
        stemMax = 0.28 + (0.18 - 0.28) * ease;
      }
      stemFrac = 0.55;
    } else if (car.isBroken && car.brokenType === 'no_stem_stick') {
      // Broken bugel: dangling cable only (no orange stem, no perpendicular stick)
      sBar.set(sPosOut.x, sPosOut.y - 0.24, sPosOut.z);
      yaw = cableYaw;
    } else {
      // Empty T-bar: spring-reel retracted neatly beneath cable
      sBar.set(sPosOut.x, sPosOut.y - 0.32, sPosOut.z);
      yaw = cableYaw;
    }

    sDiff.subVectors(sPosOut, sBar);
    const totalLen = Math.max(0.05, sDiff.length());
    sDiff.multiplyScalar(1.0 / totalLen);
    const noStem = car.isBroken && car.brokenType === 'no_stem_stick';
    const stemLen = noStem ? 0 : Math.min(stemMax, totalLen * stemFrac);
    const ropeLen = Math.max(0.02, totalLen - stemLen);
    sQuat.setFromUnitVectors(yAxis, sDiff);

    const cordInst = ls.isGhost ? ghostTbarCordInst : tbarCordInst;
    const stemInst = ls.isGhost ? ghostTbarStemInst : tbarStemInst;
    const stickInst = ls.isGhost ? ghostTbarStickInst : tbarStickInst;

    if (noStem) {
      stemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
    } else {
      sScale.set(1, stemLen, 1);
      sMat.compose(sBar, sQuat, sScale);
      stemInst.setMatrixAt(car.instIdx, sMat);
    }

    sStemTop.copy(sBar).addScaledVector(sDiff, stemLen);
    sScale.set(1, ropeLen, 1);
    sMat.compose(sStemTop, sQuat, sScale);
    cordInst.setMatrixAt(car.instIdx, sMat);

    if (car.isBroken) {
      stickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
    } else {
      sQuat.setFromAxisAngle(yAxis, yaw);
      sScale.set(1, 1, 1);
      sMat.compose(sBar, sQuat, sScale);
      stickInst.setMatrixAt(car.instIdx, sMat);
    }
    return ls.isGhost ? 'ghostTbar' : 'tbar';
  }

  function writeCarrierPose(ls, car, sPosOut, sDirOut) {
    getCarrierPoseInto(ls, car, sPosOut, sDirOut);
    return writeCarrierPoseFromSample(ls, car, sPosOut, sDirOut);
  }

  function advanceLifts(dt) {
    for (const ls of liftSimData) {
      if (!ls.active) continue;
      if (ls.fallStop && !ls.isChair && !ls.isBabyLift && !ls.isGhost) {
        const fs = ls.fallStop;
        fs.jolt = Math.max(0, fs.jolt - dt * 4.5);
        if (fs.state === 'STOP_DELAY') {
          fs.t += dt;
          if (fs.t >= 1.0) {
            fs.state = 'STOPPED';
            fs.t = 0;
            ls.speedU = 0;
          } else if (fs.t > 0.55) {
            const brakeFrac = 1.0 - (fs.t - 0.55) / 0.45;
            ls.speedU = ls.activeSpeedU * Math.max(0, brakeFrac);
          } else {
            ls.speedU = ls.activeSpeedU;
          }
        } else if (fs.state === 'STOPPED') {
          fs.t += dt;
          ls.speedU = 0;
          if (fs.t >= 3.2) {
            fs.state = 'RESTART';
            fs.t = 0;
            fs.jolt = 1.0;
            ls.speedU = ls.activeSpeedU * 0.78;
          }
        } else if (fs.state === 'RESTART') {
          fs.t += dt;
          if (fs.t >= 0.14) {
            fs.state = 'RUN';
            fs.t = 0;
            ls.speedU = ls.activeSpeedU;
          } else {
            ls.speedU = ls.activeSpeedU * (0.78 + 0.22 * (fs.t / 0.14));
          }
        }
      }
      if (ls.isClosedLoop) {
        if (ls.speedU > 0) {
          ls.loopDist += dt * ls.speedU;
          ls.phase = (ls.loopDist / ls.upCable.totalLen) % 1.0;
        }
        for (const car of ls.carriers) {
          if (ls.speedU > 0) syncCarrierLoopPos(ls, car);
          if (car.anim) {
            car.anim.t += dt;
            const totalDur =
              car.anim.type === 'ramp_throw'
                ? car.anim.fallDur + car.anim.retractDur
                : car.anim.type === 'fall_retract'
                ? car.anim.dropDur + car.anim.retractDur
                : car.anim.dur;
            if (car.anim.t >= totalDur) {
              car.anim = null;
            }
          }
        }
      } else if (ls.speedU > 0) {
        ls.phase = (ls.phase + (dt * ls.speedU) / ls.upCable.totalLen) % 1.0;
      }
    }
  }

  function setLiftActive(liftId, active, { hideCarriers = true } = {}) {
    const ls = liftSimData.find((l) => l.id === liftId);
    if (!ls) return false;
    const nextActive = Boolean(active);
    if (ls.active === nextActive && (nextActive || !hideCarriers)) return nextActive;
    ls.active = nextActive;
    ls.speedU = nextActive ? ls.activeSpeedU : 0;
    if (ls.fallStop) {
      ls.fallStop.state = 'RUN';
      ls.fallStop.t = 0;
      ls.fallStop.jolt = 0;
    }
    let chairsDirty = false;
    let tbarsDirty = false;
    let ghostTbarsDirty = false;
    let babySticksDirty = false;
    for (const car of ls.carriers) {
      if (!nextActive) {
        car.isOccupied = false;
        car.riders.length = 0;
        car.anim = null;
        car.guideRider = null;
        car.isGuiding = false;
        car.curLagU = 0;
        if (hideCarriers) {
          car.wasVisible = false;
          if (ls.isChair) {
            setChairMatrix(car.instIdx, HIDDEN_MATRIX);
            chairsDirty = true;
          } else if (ls.isBabyLift) {
            babyStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
            babySticksDirty = true;
          } else if (ls.isGhost) {
            ghostTbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
            ghostTbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
            ghostTbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
            ghostTbarsDirty = true;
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
          else if (kind === 'babyStick') babySticksDirty = true;
          else if (kind === 'ghostTbar') ghostTbarsDirty = true;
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
    if (ghostTbarsDirty) {
      ghostTbarCordInst.instanceMatrix.needsUpdate = true;
      ghostTbarStemInst.instanceMatrix.needsUpdate = true;
      ghostTbarStickInst.instanceMatrix.needsUpdate = true;
    }
    if (babySticksDirty) babyStickInst.instanceMatrix.needsUpdate = true;
    return nextActive;
  }

  function setSnowVisible(visible) {
    const show = Boolean(visible);
    if (stationSnowMesh) stationSnowMesh.visible = show;
    if (ghostStationSnowMesh) ghostStationSnowMesh.visible = show;
  }

  function setSeason(season) {
    const isSummer = season === 'summer';
    for (const ls of liftSimData) {
      if (ls.isInactive) continue;
      if (ls.type === 't-bar' || ls.type === 'rope_tow') {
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
    let ghostTbarsDirty = false;
    let babySticksDirty = false;
    let wheelsDirty = false;
    let silverWheelsDirty = false;
    let ghostWheelsDirty = false;
    let visibleChairCount = 0;
    let visibleGhostTbarCount = 0;

    const hideCarrier = (ls, car) => {
      if (ls.isChair) {
        setChairMatrix(car.instIdx, HIDDEN_MATRIX);
        chairsDirty = true;
      } else if (ls.isBabyLift) {
        babyStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        babySticksDirty = true;
      } else if (ls.isGhost) {
        ghostTbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        ghostTbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        ghostTbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        ghostTbarsDirty = true;
      } else {
        tbarCordInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarStemInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarStickInst.setMatrixAt(car.instIdx, HIDDEN_MATRIX);
        tbarsDirty = true;
      }
    };

    for (const ls of liftSimData) {
      if (!ls.active) {
        if (ls.isChair || ls.isGhost) {
          for (const car of ls.carriers) {
            if (car.wasVisible) {
              if (ls.isChair) visibleChairCount++;
              else visibleGhostTbarCount++;
            }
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
        getCarrierPoseInto(ls, car, sPos, sDir);

        const visible = !culler || (ls.isChair ? culler.isInForestView(sPos, 2.5) : culler.isInVisualView(sPos, 2.2));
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
        else if (ls.isGhost) visibleGhostTbarCount++;
        if (culler) culler.stats.carriersVisible++;

        const kind = writeCarrierPoseFromSample(ls, car, sPos, sDir);
        if (kind === 'chair') chairsDirty = true;
        else if (kind === 'babyStick') babySticksDirty = true;
        else if (kind === 'ghostTbar') ghostTbarsDirty = true;
        else tbarsDirty = true;
      }
    }

    const showChairs = visibleChairCount > 0;
    chairInst.visible = showChairs;
    chairShadowInst.visible = showChairs;

    const showGhostTbars = visibleGhostTbarCount > 0;
    ghostTbarCordInst.visible = showGhostTbars;
    ghostTbarStemInst.visible = showGhostTbars;
    ghostTbarStickInst.visible = showGhostTbars;

    const updateWheelsList = (wheels, inst) => {
      let dirty = false;
      for (let i = 0; i < wheels.length; i++) {
        const sw = wheels[i];
        const ls = liftSimData[sw.liftIdx];
        if (!ls || !ls.active) continue;
        const visible = !culler || culler.isInVisualView(sw.pos, 1.0);
        if (!visible) {
          if (sw.wasVisible) {
            inst.setMatrixAt(i, HIDDEN_MATRIX);
            dirty = true;
            sw.wasVisible = false;
          }
          if (culler) culler.stats.wheelsCulled++;
          continue;
        }

        sw.wasVisible = true;
        if (culler) culler.stats.wheelsVisible++;
        const angle = ls.isClosedLoop
          ? ((ls.isReversed ? -1 : 1) * ls.loopDist) / ls.crossHalf
          : ((ls.isReversed ? -1 : 1) * ls.phase * ls.upCable.totalLen) / sw.radius;
        sQuat.setFromAxisAngle(yAxis, angle);
        sScale.set(sw.radius, 1, sw.radius);
        sMat.compose(sw.pos, sQuat, sScale);
        inst.setMatrixAt(i, sMat);
        dirty = true;
      }
      return dirty;
    };
    wheelsDirty = updateWheelsList(stationWheels, stationWheelInst);
    silverWheelsDirty = updateWheelsList(silverStationWheels, silverStationWheelInst);
    ghostWheelsDirty = updateWheelsList(ghostStationWheels, ghostStationWheelInst);

    if (wheelsDirty) stationWheelInst.instanceMatrix.needsUpdate = true;
    if (silverWheelsDirty) silverStationWheelInst.instanceMatrix.needsUpdate = true;
    if (ghostWheelsDirty) ghostStationWheelInst.instanceMatrix.needsUpdate = true;
    if (tbarsDirty) {
      tbarCordInst.instanceMatrix.needsUpdate = true;
      tbarStemInst.instanceMatrix.needsUpdate = true;
      tbarStickInst.instanceMatrix.needsUpdate = true;
    }
    if (ghostTbarsDirty) {
      ghostTbarCordInst.instanceMatrix.needsUpdate = true;
      ghostTbarStemInst.instanceMatrix.needsUpdate = true;
      ghostTbarStickInst.instanceMatrix.needsUpdate = true;
    }
    if (babySticksDirty) babyStickInst.instanceMatrix.needsUpdate = true;
    if (chairsDirty) flushChairMatrices();
  }

  function getCarrierPoseInto(liftState, car, outPos, outDir) {
    if (!liftState.isClosedLoop) {
      const u = (car.baseU + liftState.phase) % 1.0;
      const cable = car.side === 'up' ? liftState.upCable : liftState.downCable;
      sampleCableInto(cable, u, outPos, outDir);
      return u;
    }

    syncCarrierLoopPos(liftState, car);
    const upLen = liftState.upCable.totalLen;
    if (car.side === 'up') {
      sampleCableDistInto(liftState.upCable, car.loopS, outPos, outDir);
    } else if (car.side === 'top_turn') {
      const theta = car.segU * Math.PI;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const sign = liftState.isReversed ? -1 : 1;
      const R = liftState.crossHalf;
      const c = liftState.topTurnCenter;
      const rt = liftState.topTurnRight;
      const fw = liftState.topTurnFwd;
      outPos.set(
        c.x + (cosT * sign * rt.x + sinT * fw.x) * R,
        c.y,
        c.z + (cosT * sign * rt.z + sinT * fw.z) * R
      );
      outDir
        .set(-sinT * sign * rt.x + cosT * fw.x, 0, -sinT * sign * rt.z + cosT * fw.z)
        .normalize();
    } else if (car.side === 'down') {
      sampleCableDistInto(liftState.downCable, car.loopS - upLen - liftState.topArcLen, outPos, outDir);
    } else {
      const theta = car.segU * Math.PI;
      const cosT = Math.cos(theta);
      const sinT = Math.sin(theta);
      const sign = liftState.isReversed ? -1 : 1;
      const R = liftState.crossHalf;
      const c = liftState.botTurnCenter;
      const rt = liftState.botTurnRight;
      const fw = liftState.botTurnFwd;
      outPos.set(
        c.x + (-cosT * sign * rt.x - sinT * fw.x) * R,
        c.y,
        c.z + (-cosT * sign * rt.z - sinT * fw.z) * R
      );
      outDir
        .set(sinT * sign * rt.x - cosT * fw.x, 0, sinT * sign * rt.z - cosT * fw.z)
        .normalize();
    }
    return car.segU;
  }

  function setTimeColors(fogColor, tintColor, sunIntensity) {
    if (!tbarTracksMat) return;
    if (fogColor) tbarTracksMat.uniforms.uFogColor.value.copy(fogColor);
    if (tintColor) tbarTracksMat.uniforms.uTint.value.copy(tintColor);
    if (typeof sunIntensity === 'number') tbarTracksMat.uniforms.uSunIntensity.value = sunIntensity;
  }

  function setFogDensity(density) {
    if (tbarTracksMat && Number.isFinite(density)) {
      tbarTracksMat.uniforms.uFogDensity.value = density;
    }
  }

  function dispose() {
    if (group.parent) group.parent.remove(group);
    const geos = new Set();
    group.traverse((obj) => {
      if (obj.geometry) geos.add(obj.geometry);
    });
    for (const g of geos) g.dispose();
    const ownedMats = [
      bluePillarMat,
      bugelBluePillarMat,
      redTopMat,
      greenPillarMat,
      silverArmMat,
      bugelSilverArmMat,
      cableMat,
      darkWheelMat,
      stationWheelMat,
      tbarStemMat,
      chairMat,
      stationWoodMat,
      stationSnowMat,
      rampWoodMat,
      babyStickMat,
      chairShadowMat,
      tbarTracksMat,
    ];
    for (const m of ownedMats) {
      if (m && typeof m.dispose === 'function') m.dispose();
    }
  }

  return {
    group,
    centerConfig,
    liftSimData,
    liftPolesById,
    advanceLifts,
    updateCarrierVisuals,
    getCarrierPoseInto,
    sampleCableInto,
    sampleCableDistInto,
    startRampThrow,
    startGuideRetract,
    startFallRetract,
    triggerLiftFallStop,
    setLiftActive,
    setSnowVisible,
    setSeason,
    setTimeColors,
    setFogDensity,
    markPoleBlack,
    dispose,
  };
}
