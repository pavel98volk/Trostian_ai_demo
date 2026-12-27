import * as THREE from 'three';
import { CENTER_LIFT_CONFIG } from './lifts.js';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function wrapAngle(a) {
  while (a > Math.PI) a -= Math.PI * 2;
  while (a < -Math.PI) a += Math.PI * 2;
  return a;
}

function lerpAngle(a, b, t) {
  return a + wrapAngle(b - a) * t;
}

function createLegRig(coatMat, accentMat, sideX, hipZ, hipY, isFront) {
  const hip = new THREE.Group();
  hip.position.set(sideX, hipY, hipZ);

  const upperLen = isFront ? 0.054 : 0.058;
  const upperGeo = new THREE.BoxGeometry(0.028, upperLen, isFront ? 0.030 : 0.038);
  upperGeo.translate(0, -upperLen * 0.5, 0);
  const upperMesh = new THREE.Mesh(upperGeo, coatMat);
  upperMesh.castShadow = true;
  upperMesh.receiveShadow = true;
  hip.add(upperMesh);

  const knee = new THREE.Group();
  knee.position.set(0, -upperLen, isFront ? 0.0 : -0.004);
  hip.add(knee);

  const lowerLen = isFront ? 0.048 : 0.050;
  const lowerGeo = new THREE.BoxGeometry(0.022, lowerLen, 0.024);
  lowerGeo.translate(0, -lowerLen * 0.5, 0);
  const lowerMesh = new THREE.Mesh(lowerGeo, accentMat);
  lowerMesh.castShadow = true;
  lowerMesh.receiveShadow = true;
  knee.add(lowerMesh);

  const pawGeo = new THREE.BoxGeometry(0.025, 0.016, 0.034);
  pawGeo.translate(0, -lowerLen - 0.004, 0.008);
  const pawMesh = new THREE.Mesh(pawGeo, accentMat);
  pawMesh.castShadow = true;
  knee.add(pawMesh);

  return { hip, knee, meshes: [upperMesh, lowerMesh, pawMesh] };
}

function buildDogMesh() {
  const root = new THREE.Group();
  root.name = 'MountainDog';

  // Warm yellow-brown Corgi × German Shepherd mix palette
  const coatMat = new THREE.MeshStandardMaterial({
    color: '#b87c3c',
    roughness: 0.78,
    metalness: 0.03,
  });
  const saddleMat = new THREE.MeshStandardMaterial({
    color: '#4b311d',
    roughness: 0.80,
    metalness: 0.03,
  });
  const accentMat = new THREE.MeshStandardMaterial({
    color: '#e0c294',
    roughness: 0.82,
    metalness: 0.02,
  });
  const noseMat = new THREE.MeshStandardMaterial({
    color: '#121114',
    roughness: 0.45,
    metalness: 0.08,
  });
  const collarMat = new THREE.MeshStandardMaterial({
    color: '#8c1f1f',
    roughness: 0.55,
    metalness: 0.08,
  });
  const hitProxyMat = new THREE.MeshBasicMaterial({
    colorWrite: false,
    depthWrite: false,
  });

  // Base body pivot at y=0.108 so ~0.128 leg drop buries paws ~0.020u (50% less buried)
  const BASE_BODY_Y = 0.108;
  const bodyPivot = new THREE.Group();
  bodyPivot.position.set(0, BASE_BODY_Y, 0);
  root.add(bodyPivot);

  const pickableMeshes = [];
  const reg = (m) => {
    m.castShadow = true;
    m.receiveShadow = true;
    pickableMeshes.push(m);
    return m;
  };

  // Invisible generous click proxy sphere centered on dog body
  const hitProxy = new THREE.Mesh(new THREE.SphereGeometry(0.24, 8, 6), hitProxyMat);
  hitProxy.position.set(0, 0.035, 0.01);
  bodyPivot.add(hitProxy);
  pickableMeshes.push(hitProxy);

  // Corgi × German Shepherd athletic torso, dark sable saddle, cream-tan chest ruff
  const chestGeo = new THREE.BoxGeometry(0.098, 0.086, 0.132);
  const chest = reg(new THREE.Mesh(chestGeo, coatMat));
  chest.position.set(0, 0.006, 0.048);
  bodyPivot.add(chest);

  const ruffGeo = new THREE.BoxGeometry(0.090, 0.070, 0.052);
  const ruff = reg(new THREE.Mesh(ruffGeo, accentMat));
  ruff.position.set(0, -0.005, 0.098);
  bodyPivot.add(ruff);

  const rumpGeo = new THREE.BoxGeometry(0.084, 0.076, 0.122);
  const rump = reg(new THREE.Mesh(rumpGeo, coatMat));
  rump.position.set(0, 0.008, -0.058);
  bodyPivot.add(rump);

  const saddleGeo = new THREE.BoxGeometry(0.092, 0.020, 0.142);
  const saddle = reg(new THREE.Mesh(saddleGeo, saddleMat));
  saddle.position.set(0, 0.044, -0.008);
  bodyPivot.add(saddle);

  // Neck, red collar, head, shepherd muzzle mask, prominent triangular ears
  const headPivot = new THREE.Group();
  headPivot.position.set(0, 0.038, 0.096);
  bodyPivot.add(headPivot);

  const neckGeo = new THREE.CylinderGeometry(0.034, 0.046, 0.068, 6);
  neckGeo.rotateX(0.42);
  const neck = reg(new THREE.Mesh(neckGeo, coatMat));
  neck.position.set(0, 0.022, 0.015);
  headPivot.add(neck);

  const collarGeo = new THREE.CylinderGeometry(0.039, 0.042, 0.018, 7);
  collarGeo.rotateX(0.42);
  const collar = reg(new THREE.Mesh(collarGeo, collarMat));
  collar.position.set(0, 0.020, 0.016);
  headPivot.add(collar);

  const craniumGeo = new THREE.BoxGeometry(0.070, 0.060, 0.072);
  const cranium = reg(new THREE.Mesh(craniumGeo, coatMat));
  cranium.position.set(0, 0.060, 0.038);
  headPivot.add(cranium);

  const snoutLowerGeo = new THREE.BoxGeometry(0.042, 0.022, 0.060);
  const snoutLower = reg(new THREE.Mesh(snoutLowerGeo, accentMat));
  snoutLower.position.set(0, 0.042, 0.088);
  headPivot.add(snoutLower);

  const snoutUpperGeo = new THREE.BoxGeometry(0.040, 0.022, 0.058);
  const snoutUpper = reg(new THREE.Mesh(snoutUpperGeo, saddleMat));
  snoutUpper.position.set(0, 0.056, 0.088);
  headPivot.add(snoutUpper);

  const nose = reg(new THREE.Mesh(new THREE.BoxGeometry(0.021, 0.016, 0.016), noseMat));
  nose.position.set(0, 0.056, 0.118);
  headPivot.add(nose);

  // Prominent triangular Shepherd-Corgi upright ears (3-sided flattened triangular prism)
  const earGeoL = new THREE.ConeGeometry(0.022, 0.056, 3);
  earGeoL.scale(1.0, 1.0, 0.45);
  earGeoL.rotateZ(0.20);
  earGeoL.rotateX(0.14);
  const earL = reg(new THREE.Mesh(earGeoL, coatMat));
  earL.position.set(-0.025, 0.110, 0.030);
  headPivot.add(earL);

  const earTipGeoL = new THREE.ConeGeometry(0.013, 0.026, 3);
  earTipGeoL.scale(1.0, 1.0, 0.45);
  earTipGeoL.rotateZ(0.20);
  earTipGeoL.rotateX(0.14);
  const earTipL = reg(new THREE.Mesh(earTipGeoL, saddleMat));
  earTipL.position.set(-0.029, 0.126, 0.032);
  headPivot.add(earTipL);

  const earGeoR = new THREE.ConeGeometry(0.022, 0.056, 3);
  earGeoR.scale(1.0, 1.0, 0.45);
  earGeoR.rotateZ(-0.20);
  earGeoR.rotateX(0.14);
  const earR = reg(new THREE.Mesh(earGeoR, coatMat));
  earR.position.set(0.025, 0.110, 0.030);
  headPivot.add(earR);

  const earTipGeoR = new THREE.ConeGeometry(0.013, 0.026, 3);
  earTipGeoR.scale(1.0, 1.0, 0.45);
  earTipGeoR.rotateZ(-0.20);
  earTipGeoR.rotateX(0.14);
  const earTipR = reg(new THREE.Mesh(earTipGeoR, saddleMat));
  earTipR.position.set(0.029, 0.126, 0.032);
  headPivot.add(earTipR);

  // Bushy golden-brown tail with dark sable tip
  const tailPivot = new THREE.Group();
  tailPivot.position.set(0, 0.032, -0.112);
  bodyPivot.add(tailPivot);

  const tailBaseGeo = new THREE.ConeGeometry(0.022, 0.105, 5);
  tailBaseGeo.rotateX(-Math.PI * 0.5 + 0.55);
  tailBaseGeo.translate(0, 0.025, -0.042);
  const tailMesh = reg(new THREE.Mesh(tailBaseGeo, coatMat));
  tailPivot.add(tailMesh);

  const tailTipGeo = new THREE.ConeGeometry(0.015, 0.046, 5);
  tailTipGeo.rotateX(-Math.PI * 0.5 + 0.72);
  tailTipGeo.translate(0, 0.052, -0.088);
  const tailTip = reg(new THREE.Mesh(tailTipGeo, saddleMat));
  tailPivot.add(tailTip);

  // Four sturdy Corgi × Shepherd articulated legs
  const legFL = createLegRig(coatMat, accentMat, -0.036, 0.080, -0.012, true);
  const legFR = createLegRig(coatMat, accentMat, 0.036, 0.080, -0.012, true);
  const legBL = createLegRig(coatMat, accentMat, -0.033, -0.084, -0.010, false);
  const legBR = createLegRig(coatMat, accentMat, 0.033, -0.084, -0.010, false);

  for (const leg of [legFL, legFR, legBL, legBR]) {
    bodyPivot.add(leg.hip);
    pickableMeshes.push(...leg.meshes);
  }

  return {
    root,
    bodyPivot,
    headPivot,
    tailPivot,
    legs: { fl: legFL, fr: legFR, bl: legBL, br: legBR },
    pickableMeshes,
    baseBodyY: BASE_BODY_Y,
  };
}

// TODO(mobile-opt): Optimize the dog rig/AI for mobile (merge ~21 body/limb meshes + frustum cull,
// replace the 67k-object tree obstacle Map with a local/typed-array lookup, or disable on low-end phones).
export function buildMountainDog({
  skiGraph,
  liftsData,
  landmarksData,
  houses = [],
  treeObstacles,
  sampleTerrainY,
  sampleTerrainNormal,
  sprayController = null,
  dogConfig = null,
}) {
  const CELL_SIZE = 2.0;
  const grid = new Map();
  const cellKey = (ix, iz) => ((ix + 2048) << 14) ^ (iz + 2048);

  if (treeObstacles && treeObstacles.length >= 3) {
    for (let i = 0; i < treeObstacles.length; i += 3) {
      const x = treeObstacles[i];
      const z = treeObstacles[i + 1];
      const r = Math.max(0.24, treeObstacles[i + 2] * 0.56);
      const ix = Math.floor(x / CELL_SIZE);
      const iz = Math.floor(z / CELL_SIZE);
      const key = cellKey(ix, iz);
      let bucket = grid.get(key);
      if (!bucket) {
        bucket = [];
        grid.set(key, bucket);
      }
      bucket.push({ x, z, r });
    }
  }

  const staticObstacles = [];
  for (const h of houses || []) {
    if (!h.pos) continue;
    const r = Math.hypot(h.length || 1.0, h.width || 0.7) * 0.5 + 0.28;
    staticObstacles.push({ x: h.pos[0], z: h.pos[2], r });
  }
  if (landmarksData?.radio_tower?.pos) {
    const p = landmarksData.radio_tower.pos;
    staticObstacles.push({ x: p[0], z: p[2], r: (landmarksData.radio_tower.base_half_u || 0.34) + 0.30 });
  }
  if (landmarksData?.mid_station?.board_pos) {
    const p = landmarksData.mid_station.board_pos;
    staticObstacles.push({ x: p[0], z: p[2], r: 0.65 });
  }
  if (landmarksData?.arhangelskiy_monument?.pos) {
    const p = landmarksData.arhangelskiy_monument.pos;
    staticObstacles.push({ x: p[0], z: p[2], r: 0.35 });
  }
  if (liftsData) {
    for (const lf of liftsData) {
      for (const py of lf.pylons || []) {
        if (!py.pos) continue;
        staticObstacles.push({ x: py.pos[0], z: py.pos[2], r: py.is_station ? 0.65 : 0.34 });
      }
    }
  }

  function isClearOfObstacles(x, z, extraMargin = 0.20) {
    const ix0 = Math.floor(x / CELL_SIZE);
    const iz0 = Math.floor(z / CELL_SIZE);
    for (let dx = -1; dx <= 1; dx++) {
      for (let dz = -1; dz <= 1; dz++) {
        const bucket = grid.get(cellKey(ix0 + dx, iz0 + dz));
        if (!bucket) continue;
        for (let k = 0; k < bucket.length; k++) {
          const ob = bucket[k];
          const d = Math.hypot(x - ob.x, z - ob.z);
          if (d < ob.r + extraMargin) return false;
        }
      }
    }
    for (let k = 0; k < staticObstacles.length; k++) {
      const ob = staticObstacles[k];
      if (Math.hypot(x - ob.x, z - ob.z) < ob.r + extraMargin) return false;
    }
    return true;
  }

  // Collect bottom-of-mountain trigger locations (T-bar entries & chairlift mid-station)
  const bottomTriggers = [];
  for (const lf of liftsData || []) {
    const isInactive =
      lf.id === 1
        ? !CENTER_LIFT_CONFIG.CENTER_1
        : lf.id === 8
        ? !CENTER_LIFT_CONFIG.CENTER_2
        : Boolean(lf.inactive);
    if (lf.type !== 'chair_lift' && lf.type !== 'rope_tow' && !isInactive && lf.bot_3) {
      bottomTriggers.push(new THREE.Vector3(lf.bot_3[0], lf.bot_3[1], lf.bot_3[2]));
    }
    if (lf.mid_station?.board_pos) {
      const bp = lf.mid_station.board_pos;
      bottomTriggers.push(new THREE.Vector3(bp[0], bp[1], bp[2]));
    }
  }

  // Build patrol waypoints from dogConfig (with Trostian upper-Center defaults)
  const patrolCfg = dogConfig?.patrol || {};
  const patrolLiftIds = new Set(Array.isArray(patrolCfg.liftIds) ? patrolCfg.liftIds : [1]);
  const patrolMinY = Number.isFinite(patrolCfg.minY) ? patrolCfg.minY : 55.5;
  const [bMinX, bMaxX, bMinZ, bMaxZ] = Array.isArray(patrolCfg.boundsXZ) && patrolCfg.boundsXZ.length === 4
    ? patrolCfg.boundsXZ
    : [-80.5, -60.0, 50.0, 63.0];
  const [fbX, fbZ] = Array.isArray(patrolCfg.fallbackXZ) && patrolCfg.fallbackXZ.length === 2
    ? patrolCfg.fallbackXZ
    : [-69.0, 56.8];
  const [spawnTgtX, spawnTgtZ] = Array.isArray(dogConfig?.spawnTargetXZ) && dogConfig.spawnTargetXZ.length === 2
    ? dogConfig.spawnTargetXZ
    : [-71.5, 57.5];

  const patrolPoints = [];
  for (const rt of skiGraph?.routes || []) {
    if (!patrolLiftIds.has(rt.from_lift) && !patrolLiftIds.has(rt.to_lift)) continue;
    const pts = rt.points || [];
    for (let i = 0; i < pts.length; i += 2) {
      const p = pts[i];
      if (p[1] >= patrolMinY && p[0] >= bMinX && p[0] <= bMaxX && p[2] >= bMinZ && p[2] <= bMaxZ) {
        const prev = i > 0 ? pts[i - 1] : pts[Math.min(pts.length - 1, i + 1)];
        const next = i + 1 < pts.length ? pts[i + 1] : p;
        const tx = next[0] - prev[0];
        const tz = next[2] - prev[2];
        const tl = Math.hypot(tx, tz) || 1;
        const rx = -tz / tl;
        const rz = tx / tl;
        const lw = p[3] ?? 0.24;
        const rw = p[4] ?? lw;
        // Sample center + wider lateral offsets on open sections
        const offsets = [0];
        if (lw > 0.6 || rw > 0.6) {
          offsets.push(-Math.min(lw * 0.55, 1.4), Math.min(rw * 0.55, 1.0));
        }
        for (const lat of offsets) {
          const cx = p[0] + rx * lat;
          const cz = p[2] + rz * lat;
          const cy = sampleTerrainY(cx, cz);
          if (cy >= patrolMinY && isClearOfObstacles(cx, cz, 0.25)) {
            patrolPoints.push(new THREE.Vector3(cx, cy, cz));
          }
        }
      }
    }
  }
  if (patrolPoints.length === 0) {
    const sy = sampleTerrainY(fbX, fbZ);
    patrolPoints.push(new THREE.Vector3(fbX, sy, fbZ));
  }

  // Pick initial spawn closest to configured target XZ
  let spawnPt = patrolPoints[0];
  let bestSpawnD2 = Infinity;
  for (const pt of patrolPoints) {
    const d2 = (pt.x - spawnTgtX) * (pt.x - spawnTgtX) + (pt.z - spawnTgtZ) * (pt.z - spawnTgtZ);
    if (d2 < bestSpawnD2) {
      bestSpawnD2 = d2;
      spawnPt = pt;
    }
  }

  const rig = buildDogMesh();
  const pos = spawnPt.clone();
  pos.y = sampleTerrainY(pos.x, pos.z);
  rig.root.position.copy(pos);

  // Speed & distance tuning (skier-relative visual scale: 20m -> 4.0u, 30m -> 6.0u)
  const MAX_SPEED = 1.22; // Slower than average skiing speed (~1.55)
  const PATROL_SPEED = MAX_SPEED * 0.25;
  const RETURN_SPEED = MAX_SPEED * 0.50;
  const DETECT_DIST = 4.0;
  const GIVEUP_DIST = 6.0;
  const BOTTOM_TRIGGER_DIST = 7.5;

  let state = 'PATROLLING'; // 'PATROLLING' | 'CHASING' | 'FORCE_RETURN'
  let curSpeed = PATROL_SPEED;
  let yaw = 1.2;
  let pitch = 0;
  let gaitPhase = 0;
  let gallopBlend = 0;
  let trotBlend = 0;
  let sprayAccum = 0;

  let targetPt = patrolPoints[Math.floor(Math.random() * patrolPoints.length)].clone();
  let waitTimer = 0;
  let waypointTimer = 0;

  let prey = null;

  const sNormal = new THREE.Vector3();

  function findNearestMovingSkier(skiers, maxDist, excludeSkier = null) {
    let best = null;
    let bestD2 = maxDist * maxDist;
    for (let i = 0; i < skiers.length; i++) {
      const sk = skiers[i];
      if (sk === excludeSkier || sk.state !== 'SKIING' || sk.isGhost || sk.isPedestrian) continue;
      const dx = sk.pos.x - pos.x;
      const dz = sk.pos.z - pos.z;
      const d2 = dx * dx + dz * dz;
      if (d2 < bestD2) {
        bestD2 = d2;
        best = sk;
      }
    }
    return best;
  }

  function pickRandomPatrolTarget() {
    let best = patrolPoints[Math.floor(Math.random() * patrolPoints.length)];
    for (let k = 0; k < 6; k++) {
      const cand = patrolPoints[Math.floor(Math.random() * patrolPoints.length)];
      if (cand.distanceToSquared(pos) > 4.0) {
        best = cand;
        break;
      }
    }
    targetPt.copy(best);
    waypointTimer = 0;
  }

  function isNearBottom() {
    if (pos.y < 25.5) return true;
    for (let i = 0; i < bottomTriggers.length; i++) {
      const bt = bottomTriggers[i];
      const dx = pos.x - bt.x;
      const dz = pos.z - bt.z;
      if (dx * dx + dz * dz < BOTTOM_TRIGGER_DIST * BOTTOM_TRIGGER_DIST) {
        return true;
      }
    }
    return false;
  }

  function computeSteeredDirection(goalX, goalZ) {
    let dx = goalX - pos.x;
    let dz = goalZ - pos.z;
    const gLen = Math.hypot(dx, dz) || 1;
    let dirX = dx / gLen;
    let dirZ = dz / gLen;

    let steerX = 0;
    let steerZ = 0;

    const considerObstacle = (ox, oz, orad) => {
      const rx = pos.x - ox;
      const rz = pos.z - oz;
      const d = Math.hypot(rx, rz) || 0.001;
      const safeR = orad + 0.16;
      const detectR = safeR + 0.85;
      if (d < detectR) {
        const nx = rx / d;
        const nz = rz / d;
        const pushW = Math.pow((detectR - d) / (detectR - safeR + 0.25), 1.6) * 2.2;
        // Tangential slide chosen to align with goal direction so dog doesn't dead-stop
        const t1x = -nz;
        const t1z = nx;
        const sideSign = t1x * dirX + t1z * dirZ >= 0 ? 1 : -1;
        steerX += nx * pushW + t1x * sideSign * pushW * 1.15;
        steerZ += nz * pushW + t1z * sideSign * pushW * 1.15;
      }
    };

    const ix0 = Math.floor(pos.x / CELL_SIZE);
    const iz0 = Math.floor(pos.z / CELL_SIZE);
    for (let gx = -1; gx <= 1; gx++) {
      for (let gz = -1; gz <= 1; gz++) {
        const bucket = grid.get(cellKey(ix0 + gx, iz0 + gz));
        if (!bucket) continue;
        for (let k = 0; k < bucket.length; k++) {
          considerObstacle(bucket[k].x, bucket[k].z, bucket[k].r);
        }
      }
    }
    for (let k = 0; k < staticObstacles.length; k++) {
      considerObstacle(staticObstacles[k].x, staticObstacles[k].z, staticObstacles[k].r);
    }

    dirX += steerX;
    dirZ += steerZ;
    const tot = Math.hypot(dirX, dirZ) || 1;
    return [dirX / tot, dirZ / tot];
  }

  function resolveObstacleOverlaps() {
    const pushOut = (ox, oz, orad) => {
      const rx = pos.x - ox;
      const rz = pos.z - oz;
      const d = Math.hypot(rx, rz);
      const minR = orad + 0.12;
      if (d < minR) {
        const nx = d > 1e-4 ? rx / d : 1;
        const nz = d > 1e-4 ? rz / d : 0;
        pos.x = ox + nx * minR;
        pos.z = oz + nz * minR;
      }
    };

    const ix0 = Math.floor(pos.x / CELL_SIZE);
    const iz0 = Math.floor(pos.z / CELL_SIZE);
    for (let gx = -1; gx <= 1; gx++) {
      for (let gz = -1; gz <= 1; gz++) {
        const bucket = grid.get(cellKey(ix0 + gx, iz0 + gz));
        if (!bucket) continue;
        for (let k = 0; k < bucket.length; k++) {
          pushOut(bucket[k].x, bucket[k].z, bucket[k].r);
        }
      }
    }
    for (let k = 0; k < staticObstacles.length; k++) {
      pushOut(staticObstacles[k].x, staticObstacles[k].z, staticObstacles[k].r);
    }
  }

  function emitDogSnowDust(dt, elapsedSec, camPos) {
    if (!sprayController || !camPos) return;
    const dxC = pos.x - camPos.x;
    const dyC = pos.y - camPos.y;
    const dzC = pos.z - camPos.z;
    const maxD = sprayController.maxDist;
    if (dxC * dxC + dyC * dyC + dzC * dzC > maxD * maxD) return;

    // Bigger, energetic snow dust kicked up by galloping paws
    const pulse = 0.72 + 0.72 * Math.max(0, Math.sin(gaitPhase));
    const intensity = Math.min(1.45, (curSpeed / MAX_SPEED) * 1.25 * pulse);
    sprayAccum += dt * (42.0 + 110.0 * intensity);
    if (sprayAccum > 14.0) sprayAccum = 14.0;

    const emitCount = Math.floor(sprayAccum);
    if (emitCount <= 0) return;
    sprayAccum -= emitCount;

    const fwdX = Math.sin(yaw);
    const fwdZ = Math.cos(yaw);
    const rightX = fwdZ;
    const rightZ = -fwdX;
    const cosP = Math.cos(pitch);
    const sinP = Math.sin(pitch);
    const backX = -cosP * fwdX;
    const backY = sinP;
    const backZ = -cosP * fwdZ;

    for (let k = 0; k < emitCount; k++) {
      const frac = (k + 0.5) / emitCount;
      const stepBack = curSpeed * dt * frac;
      const birthSec = elapsedSec - dt * frac;

      const frontOffset = 0.065 + (Math.random() - 0.5) * 0.030;
      const pawSide = (k & 1) === 0 ? -0.045 : 0.045;
      const latJitter = pawSide + (Math.random() - 0.5) * 0.045;
      const px = pos.x + fwdX * frontOffset + backX * stepBack + rightX * latJitter;
      const pz = pos.z + fwdZ * frontOffset + backZ * stepBack + rightZ * latJitter;
      const py = sampleTerrainY(px, pz) + 0.012 + Math.random() * 0.016;

      const rearSpd = 0.24 + Math.random() * 0.22 + 0.24 * intensity;
      const latDrift = (Math.random() - 0.5) * 0.10;
      const vx = backX * rearSpd + rightX * latDrift;
      const vy = backY * rearSpd + 0.060 + Math.random() * 0.050;
      const vz = backZ * rearSpd + rightZ * latDrift;

      const size = 0.058 + 0.048 * Math.min(1.2, intensity);
      const life = 0.36 + 0.36 * Math.min(1.2, intensity);
      const alpha = Math.min(0.56, 0.26 + 0.26 * intensity);
      sprayController.emit(px, py, pz, vx, vy, vz, size, life, alpha, birthSec);
    }
  }

  function applyGaitAnimation(dt, elapsedSec, moveSpeed) {
    const speedRatio = Math.min(1.0, moveSpeed / MAX_SPEED);
    const isMovingChase = state === 'CHASING' && speedRatio > 0.35;
    const targetGallop = isMovingChase ? 1.0 : 0.0;
    const targetTrot = state === 'FORCE_RETURN' ? 1.0 : 0.0;
    gallopBlend += (targetGallop - gallopBlend) * Math.min(1, dt * 7.0);
    trotBlend += (targetTrot - trotBlend) * Math.min(1, dt * 6.0);

    const freq = THREE.MathUtils.lerp(7.5, 16.5, gallopBlend + trotBlend * 0.35);
    if (moveSpeed > 0.02) {
      gaitPhase += dt * freq * (0.45 + 0.75 * speedRatio);
    }

    const moveNorm = smoothstep(0.02, 0.12, moveSpeed);
    const walkAmp = (1.0 - gallopBlend) * Math.min(1, moveSpeed / Math.max(0.05, PATROL_SPEED)) * moveNorm;
    const galAmp = gallopBlend * moveNorm;

    // Snow-buried paws at base (y = baseBodyY) vs higher bounding jump arc during gallop
    const jumpArc = Math.max(0, Math.sin(gaitPhase)) * 0.088 * galAmp;
    const bounceWalk = Math.abs(Math.sin(gaitPhase * 2)) * 0.012 * walkAmp * (1.0 - trotBlend * 0.3);
    const stepTrot = Math.abs(Math.sin(gaitPhase)) * 0.024 * trotBlend * (1.0 - galAmp);
    rig.bodyPivot.position.y = rig.baseBodyY + jumpArc + bounceWalk + stepTrot;

    // Spine pitch rocking strongly during gallop
    const gallopPitch = -Math.cos(gaitPhase) * 0.25 * galAmp;
    rig.bodyPivot.rotation.x = gallopPitch;

    // Head stabilization + alert nod + sniffing slightly during patrol
    const patrolSniff = state === 'PATROLLING' ? 0.16 + Math.sin(elapsedSec * 2.1) * 0.06 : 0;
    rig.headPivot.rotation.x = -gallopPitch * 0.62 + patrolSniff;
    rig.headPivot.rotation.y = state === 'PATROLLING' ? Math.sin(elapsedSec * 1.4) * 0.14 : 0;

    // Tail wag / gallop stream
    const wagFreq = state === 'CHASING' ? 13.0 : 4.5;
    const wagAmp = state === 'CHASING' ? 0.42 : 0.20;
    rig.tailPivot.rotation.y = Math.sin(elapsedSec * wagFreq) * wagAmp;
    rig.tailPivot.rotation.x = THREE.MathUtils.lerp(0.15, -0.28, galAmp) + Math.sin(gaitPhase) * 0.18 * galAmp;

    // Walk / trot leg phases vs paired gallop leg phases
    const walkPhases = {
      fl: gaitPhase,
      br: gaitPhase + 0.35,
      fr: gaitPhase + Math.PI,
      bl: gaitPhase + Math.PI + 0.35,
    };
    const gallopPhases = {
      fl: gaitPhase,
      fr: gaitPhase + 0.48,
      bl: gaitPhase + Math.PI + 0.15,
      br: gaitPhase + Math.PI + 0.62,
    };

    const setLegPose = (leg, key, isFront) => {
      const wP = walkPhases[key];
      const gP = gallopPhases[key];
      const swingW = Math.sin(wP) * (trotBlend > 0.3 ? 0.52 : 0.36) * walkAmp;
      const swingG = Math.sin(gP) * 0.88 * galAmp;
      leg.hip.rotation.x = -(swingW + swingG);

      // Bend knees during swing forward/tuck in gallop & walk
      const wBend = Math.max(0, Math.cos(wP)) * 0.45 * walkAmp;
      const gBend = Math.max(0, Math.cos(gP)) * (isFront ? 0.85 : 0.72) * galAmp;
      leg.knee.rotation.x = isFront ? wBend + gBend : -(wBend * 0.7 + gBend * 0.6);
    };

    setLegPose(rig.legs.fl, 'fl', true);
    setLegPose(rig.legs.fr, 'fr', true);
    setLegPose(rig.legs.bl, 'bl', false);
    setLegPose(rig.legs.br, 'br', false);
  }

  function update(dt, elapsedSec, skiers, camPos = null) {
    let desiredSpeed = PATROL_SPEED;
    let goalX = targetPt.x;
    let goalZ = targetPt.z;
    let accelRate = 2.0;

    if (state === 'PATROLLING') {
      // Scan for any actively skiing/snowboarding human within 20m visual range (4.0u)
      const bestPrey = findNearestMovingSkier(skiers, DETECT_DIST);
      if (bestPrey) {
        prey = bestPrey;
        state = 'CHASING';
        waitTimer = 0;
      } else {
        desiredSpeed = PATROL_SPEED;
        waypointTimer += dt;
        const dToTarget = Math.hypot(targetPt.x - pos.x, targetPt.z - pos.z);
        const maxWpTime = Math.max(18.0, dToTarget / PATROL_SPEED + 10.0);
        if (waitTimer > 0) {
          waitTimer -= dt;
          desiredSpeed = 0;
        } else if (dToTarget < 0.5 || waypointTimer > maxWpTime) {
          waitTimer = 0.4 + Math.random() * 0.9;
          pickRandomPatrolTarget();
          desiredSpeed = 0;
        }
      }
    }

    if (state === 'CHASING') {
      accelRate = 2.8;
      if (isNearBottom()) {
        prey = null;
        state = 'FORCE_RETURN';
        pickRandomPatrolTarget();
      } else if (
        !prey ||
        prey.state === 'RIDING' ||
        prey.state === 'QUEUE' ||
        prey.state === 'QUEUE_MID'
      ) {
        prey = null;
        state = 'PATROLLING';
        pickRandomPatrolTarget();
      } else {
        const dPrey = Math.hypot(prey.pos.x - pos.x, prey.pos.z - pos.z);
        if (dPrey > GIVEUP_DIST) {
          prey = null;
          state = 'PATROLLING';
          pickRandomPatrolTarget();
        } else if (prey.state === 'RESTING' || prey.state === 'BRAKING') {
          // Prey is stationary/stopping: switch to another moving skier if nearby, else wait beside them
          const other = findNearestMovingSkier(skiers, DETECT_DIST, prey);
          if (other) {
            prey = other;
            desiredSpeed = MAX_SPEED;
            goalX = other.pos.x + Math.sin(other.yaw) * 0.35;
            goalZ = other.pos.z + Math.cos(other.yaw) * 0.35;
          } else if (dPrey <= 0.72) {
            desiredSpeed = 0;
            goalX = prey.pos.x;
            goalZ = prey.pos.z;
          } else {
            desiredSpeed = dPrey > 1.2 ? MAX_SPEED * 0.65 : PATROL_SPEED * 1.4;
            goalX = prey.pos.x;
            goalZ = prey.pos.z;
          }
        } else {
          // Actively moving prey: throttle slightly right on their heels, immediately full speed if they pull ahead
          desiredSpeed = dPrey < 0.55 ? MAX_SPEED * 0.55 : MAX_SPEED;
          goalX = prey.pos.x + Math.sin(prey.yaw) * 0.35;
          goalZ = prey.pos.z + Math.cos(prey.yaw) * 0.35;
        }
      }
    }

    if (state === 'FORCE_RETURN') {
      desiredSpeed = RETURN_SPEED;
      accelRate = 2.2;
      const dTop = Math.hypot(targetPt.x - pos.x, targetPt.z - pos.z);
      waypointTimer += dt;
      if (dTop < 1.2 || waypointTimer > 95.0) {
        state = 'PATROLLING';
        pickRandomPatrolTarget();
      }
      goalX = targetPt.x;
      goalZ = targetPt.z;
    }

    // Smooth velocity ramp toward desiredSpeed
    if (curSpeed < desiredSpeed) {
      curSpeed = Math.min(desiredSpeed, curSpeed + dt * accelRate);
    } else {
      curSpeed = Math.max(desiredSpeed, curSpeed - dt * Math.max(accelRate, 3.0));
    }

    if (curSpeed > 0.015) {
      const [dirX, dirZ] = computeSteeredDirection(goalX, goalZ);
      const targetYaw = Math.atan2(dirX, dirZ);
      yaw = lerpAngle(yaw, targetYaw, Math.min(1, dt * (state === 'CHASING' ? 9.5 : 6.0)));
      pos.x += Math.sin(yaw) * curSpeed * dt;
      pos.z += Math.cos(yaw) * curSpeed * dt;
      resolveObstacleOverlaps();
    } else if (state === 'CHASING' && prey) {
      const faceYaw = Math.atan2(prey.pos.x - pos.x, prey.pos.z - pos.z);
      yaw = lerpAngle(yaw, faceYaw, Math.min(1, dt * 6.0));
    }

    pos.y = sampleTerrainY(pos.x, pos.z);

    // Align dog pitch to terrain slope along its heading
    const fwdX = Math.sin(yaw);
    const fwdZ = Math.cos(yaw);
    const yFront = sampleTerrainY(pos.x + fwdX * 0.16, pos.z + fwdZ * 0.16);
    const yBack = sampleTerrainY(pos.x - fwdX * 0.16, pos.z - fwdZ * 0.16);
    const targetPitch = Math.atan2(yBack - yFront, 0.32);
    pitch += (targetPitch - pitch) * Math.min(1, dt * 10.0);

    // Slight banking into turns + subtle normal alignment
    sampleTerrainNormal(pos.x, pos.z, sNormal);
    rig.root.position.copy(pos);
    rig.root.rotation.order = 'YXZ';
    rig.root.rotation.set(pitch, yaw, 0);

    applyGaitAnimation(dt, elapsedSec, curSpeed);

    // Only emit snow dust while actively galloping in CHASING mode
    if (state === 'CHASING' && curSpeed > MAX_SPEED * 0.45) {
      emitDogSnowDust(dt, elapsedSec, camPos);
    }
  }

  function getStatusText() {
    if (state === 'CHASING' && prey) {
      if (prey.state !== 'SKIING' && curSpeed < 0.08) {
        return `Waiting by Skier #${prey.id + 1}`;
      }
      return `Chasing Skier #${prey.id + 1}`;
    }
    if (state === 'FORCE_RETURN') {
      return 'Returning to Top';
    }
    return 'Patrolling Top Center';
  }

  function getStateSummary() {
    return {
      state,
      speed: curSpeed,
      speedPct: Math.round((curSpeed / MAX_SPEED) * 100),
      pos: pos.toArray(),
      preyId: prey ? prey.id : null,
      preyDist: prey ? Math.hypot(prey.pos.x - pos.x, prey.pos.z - pos.z) : null,
    };
  }

  return {
    group: rig.root,
    pos,
    get yaw() {
      return yaw;
    },
    pickableMeshes: rig.pickableMeshes,
    update,
    getStatusText,
    getStateSummary,
  };
}
