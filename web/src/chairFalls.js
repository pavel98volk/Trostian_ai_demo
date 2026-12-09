import * as THREE from 'three';

/**
 * Initialize chairlift mid-station hang/fall and injury fields on a skier.
 */
export function initChairHangFields(person) {
  person.chairHang = false;
  person.chairHangTimer = 0;
  person.chairHangElapsed = 0;
  person.chairHangDelay = 0;
  person.chairSlipDur = 0.45;
  person.chairHangPhase = 0;
  person.fallVy = 0;
  person.fallPitchVel = 0;
  person.fallRollVel = 0;
  person.fromChairFall = false;
  person.isInjured = false;
  person.helpSprite = null;
  person.helpDismissed = false;
}

const MID_STATION_CHAIR_HANG_PROB = 0.10;

/**
 * Chance on boarding Chairlift 0 at mid-station (12-та станція) that the rider
 * slips and hangs by their hands, falling after 20%-80% of the remaining ascent.
 */
export function maybeStartMidStationChairHang(sk, ls) {
  if (!ls || !ls.isChair || !(ls.midCableU > 0) || Math.random() >= MID_STATION_CHAIR_HANG_PROB) {
    sk.chairHang = false;
    return false;
  }
  sk.chairHang = true;
  sk.chairHangElapsed = 0;
  sk.chairHangDelay = 1.6 + Math.random() * 1.4;
  sk.chairSlipDur = 0.45;
  sk.chairHangPhase = Math.random() * Math.PI * 2;
  const remDist = Math.max(1.0, (ls.disembarkU - ls.midCableU) * ls.upCable.totalLen);
  const remRideSec = remDist / Math.max(0.1, ls.activeSpeedU);
  sk.chairHangTimer = remRideSec * (0.20 + Math.random() * 0.60);
  return true;
}

/**
 * Detach a hanging rider from the chairlift carrier into a natural, low-rotation fall.
 */
export function startChairFallFromHang(sk, ls, car, sCarPos, sCarDir, sampleTerrainY) {
  const idx = car.riders.indexOf(sk);
  if (idx >= 0) car.riders.splice(idx, 1);
  sk.carrier = null;
  sk.chairHang = false;

  const hLen = Math.hypot(sCarDir.x, sCarDir.z) || 1.0;
  const dirHx = sCarDir.x / hLen;
  const dirHz = sCarDir.z / hLen;

  const gripX = sCarPos.x + dirHx * 0.060;
  const gripY = sCarPos.y - 0.574;
  const gripZ = sCarPos.z + dirHz * 0.060;
  const startY = Math.max(sampleTerrainY(gripX, gripZ) + 0.04, gripY - 0.374 * sk.scale);

  sk.pos.set(gripX, startY, gripZ);
  sk.state = 'CHAIR_FALL';
  sk.fromChairFall = true;
  sk.posInitialized = true;
  sk.hasLastTrail = false;
  sk.hasLastGrade = false;

  const fwdSpd = ls.activeSpeedU * 0.65;
  const sideDrift = (Math.random() - 0.5) * 0.16;
  sk.fallVx = dirHx * fwdSpd - dirHz * sideDrift;
  sk.fallVz = dirHz * fwdSpd + dirHx * sideDrift;
  sk.fallVy = 0;
  sk.fallLieAngle = 0;
  sk.fallSpinDir = (Math.random() < 0.5 ? -1 : 1) * (0.35 + Math.random() * 0.45);
  sk.fallPitchVel = (Math.random() < 0.5 ? -1 : 1) * (0.45 + Math.random() * 0.50);
  sk.fallRollVel = (Math.random() < 0.5 ? -1 : 1) * (0.30 + Math.random() * 0.45);
}

function buildHeptagonPts(cx, cy, r) {
  const pts = [];
  const step = (Math.PI * 2) / 7;
  const start = -Math.PI * 0.5 + 0.12;
  for (let i = 0; i < 7; i++) {
    const a = start + i * step;
    pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
  }
  return pts;
}

const HELP_GLYPHS = [
  {
    x: 87,
    t: -1.0,
    scale: 1.12,
    yJitter: 2,
    rotJitter: -0.03,
    polys: [
      [[-20, -30], [-6, -30], [-6, -7], [6, -7], [6, -30], [20, -30], [21, 30], [7, 30], [7, 6], [-7, 6], [-7, 30], [-21, 30]],
    ],
    facets: [
      [[-20, -30], [-6, -30], [-6, -15], [-20, -11]],
      [[6, -30], [20, -30], [20, -17], [6, -21]],
    ],
  },
  {
    x: 137,
    t: -0.5,
    scale: 0.86,
    yJitter: -3,
    rotJitter: 0.04,
    polys: [
      [[-11, -24], [10, -26], [21, -13], [21, 3], [-7, 3], [-7, 12], [9, 12], [17, 6], [20, 17], [9, 25], [-11, 25], [-21, 12], [-21, -11]],
      [[-7, -5], [9, -5], [9, -12], [3, -16], [-7, -14]],
    ],
    facets: [
      [[-11, -24], [10, -26], [21, -13], [9, -12], [3, -16], [-7, -14], [-21, -11]],
    ],
  },
  {
    x: 173,
    t: 0.0,
    scale: 1.04,
    yJitter: 1,
    rotJitter: -0.02,
    polys: [
      [[-8, -32], [7, -31], [9, 27], [-7, 28]],
    ],
    facets: [
      [[-8, -32], [7, -31], [8, -10], [-8, -6]],
    ],
  },
  {
    x: 207,
    t: 0.5,
    scale: 0.90,
    yJitter: -2,
    rotJitter: 0.03,
    polys: [
      [[-19, -21], [-6, -21], [-6, -16], [1, -21], [13, -20], [21, -9], [21, 7], [12, 17], [-1, 17], [-6, 12], [-6, 34], [-19, 34]],
      [[-5, -10], [5, -11], [10, -5], [10, 2], [5, 7], [-5, 6]],
    ],
    facets: [
      [[-19, -21], [-6, -21], [-6, -16], [1, -21], [13, -20], [5, -11], [-5, -10], [-19, -6]],
    ],
  },
  {
    x: 245,
    t: 1.0,
    scale: 1.08,
    yJitter: 2,
    rotJitter: -0.03,
    polys: [
      [[-10, -32], [11, -31], [7, 7], [-5, 8]],
      buildHeptagonPts(1, 21, 8.5),
    ],
    facets: [
      [[-10, -32], [11, -31], [9, -14], [-8, -11]],
    ],
  },
];

function tracePolyPaths(ctx, polys) {
  ctx.beginPath();
  for (let p = 0; p < polys.length; p++) {
    const pts = polys[p];
    ctx.moveTo(pts[0][0], pts[0][1]);
    for (let k = 1; k < pts.length; k++) {
      ctx.lineTo(pts[k][0], pts[k][1]);
    }
    ctx.closePath();
  }
}

/**
 * Shared-texture red-orange low-poly "Help!" sprite manager for injured skiers.
 */
export function createHelpTextManager(parentGroup) {
  let sharedMat = null;
  const activeSprites = [];
  const visSprites = [];
  const sRaycaster = new THREE.Raycaster();
  const sPointerNdc = new THREE.Vector2();
  const sProjVec = new THREE.Vector3();
  let isSummer = false;

  function ensureMaterial() {
    if (sharedMat) return sharedMat;
    if (typeof document === 'undefined') {
      sharedMat = new THREE.SpriteMaterial({ color: 0xe8380a, transparent: true, depthWrite: false });
      return sharedMat;
    }
    const canvas = document.createElement('canvas');
    canvas.width = 320;
    canvas.height = 160;
    const ctx = canvas.getContext('2d');
    if (ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      const grad = ctx.createLinearGradient(0, -34, 0, 34);
      grad.addColorStop(0, '#ff5a14');
      grad.addColorStop(0.55, '#e63008');
      grad.addColorStop(1, '#c41e04');

      ctx.lineJoin = 'miter';
      ctx.miterLimit = 3;

      for (let i = 0; i < HELP_GLYPHS.length; i++) {
        const g = HELP_GLYPHS[i];
        const y = 78 + 20 * g.t * g.t + g.yJitter;
        const rot = g.t * 0.25 + g.rotJitter;

        ctx.save();
        ctx.translate(g.x, y);
        ctx.rotate(rot);
        ctx.scale(g.scale, g.scale);

        tracePolyPaths(ctx, g.polys);
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 11;
        ctx.stroke();

        ctx.strokeStyle = '#5c1202';
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.fillStyle = grad;
        ctx.fill('evenodd');

        if (g.facets) {
          tracePolyPaths(ctx, g.facets);
          ctx.fillStyle = 'rgba(255, 190, 130, 0.24)';
          ctx.fill();
        }
        ctx.restore();
      }
    }
    const tex = new THREE.CanvasTexture(canvas);
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.needsUpdate = true;

    sharedMat = new THREE.SpriteMaterial({
      map: tex,
      transparent: true,
      depthTest: true,
      depthWrite: false,
    });
    return sharedMat;
  }

  function updateForSkier(sk, elapsedSec, visible) {
    if (sk.helpDismissed) return;
    if (!sk.helpSprite) {
      const sprite = new THREE.Sprite(ensureMaterial());
      sprite.scale.set(1.05, 0.525, 1);
      sprite.userData.helpSkier = sk;
      sprite.visible = false;
      if (parentGroup) parentGroup.add(sprite);
      activeSprites.push(sprite);
      sk.helpSprite = sprite;
    }
    if (!visible || isSummer) {
      sk.helpSprite.visible = false;
      return;
    }
    sk.helpSprite.visible = true;
    const bob = Math.sin(elapsedSec * 4.5 + sk.id) * 0.025;
    sk.helpSprite.position.set(sk.pos.x, sk.pos.y + 0.50 * sk.scale + bob, sk.pos.z);
  }

  function hideForSkier(sk) {
    if (sk.helpSprite) sk.helpSprite.visible = false;
  }

  function dismissForSkier(sk) {
    if (!sk) return;
    sk.helpDismissed = true;
    const sp = sk.helpSprite;
    if (sp) {
      if (parentGroup) parentGroup.remove(sp);
      const idx = activeSprites.indexOf(sp);
      if (idx >= 0) activeSprites.splice(idx, 1);
      sp.userData.helpSkier = null;
      sk.helpSprite = null;
    }
  }

  function pickHelpAtClientXY(clientX, clientY, camera, domElement, maxScreenPx = 32) {
    if (isSummer || activeSprites.length === 0 || !camera || !domElement) return null;
    visSprites.length = 0;
    for (let i = 0; i < activeSprites.length; i++) {
      if (activeSprites[i].visible) visSprites.push(activeSprites[i]);
    }
    if (visSprites.length === 0) return null;

    const rect = domElement.getBoundingClientRect();
    if (rect.width <= 1 || rect.height <= 1) return null;
    const xPx = clientX - rect.left;
    const yPx = clientY - rect.top;
    sPointerNdc.set((xPx / rect.width) * 2 - 1, -(yPx / rect.height) * 2 + 1);

    sRaycaster.setFromCamera(sPointerNdc, camera);
    const hits = sRaycaster.intersectObjects(visSprites, false);
    if (hits.length > 0 && hits[0].object?.userData?.helpSkier) {
      return hits[0].object.userData.helpSkier;
    }

    const tolX = Math.max(maxScreenPx, 28);
    const tolY = Math.max(maxScreenPx * 0.72, 20);
    let bestSkier = null;
    let bestD2 = Infinity;
    for (let i = 0; i < visSprites.length; i++) {
      const sp = visSprites[i];
      sProjVec.copy(sp.position).project(camera);
      if (sProjVec.z < -1 || sProjVec.z > 1) continue;
      const sx = (sProjVec.x * 0.5 + 0.5) * rect.width;
      const sy = (-sProjVec.y * 0.5 + 0.5) * rect.height;
      const dx = Math.abs(sx - xPx);
      const dy = Math.abs(sy - yPx);
      if (dx <= tolX && dy <= tolY) {
        const d2 = dx * dx + dy * dy;
        if (d2 < bestD2) {
          bestD2 = d2;
          bestSkier = sp.userData.helpSkier || null;
        }
      }
    }
    return bestSkier;
  }

  function setSummer(summer) {
    isSummer = Boolean(summer);
    if (isSummer) {
      for (let i = 0; i < activeSprites.length; i++) {
        activeSprites[i].visible = false;
      }
    }
  }

  return {
    updateForSkier,
    hideForSkier,
    dismissForSkier,
    pickHelpAtClientXY,
    setSummer,
  };
}
