import * as THREE from 'three';

const SNOW_ELEV_MIN_Y = 4.0;
const SNOW_ELEV_MAX_Y = 58.0;

const SNOW_SQ_HASH_GLSL = /* glsl */ `float snowSqHash3(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}`;

const frac = (v) => v - Math.floor(v);
const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
const lerp = (a, b, t) => a + (b - a) * t;
const smoothstep = (e0, e1, x) => {
  const t = clamp01((x - e0) / (e1 - e0));
  return t * t * (3 - 2 * t);
};

function mulberry32(seed) {
  let a = seed >>> 0;
  return function next() {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Deterministic elevation + organic grove-clumping substitution probability.
 * ~82% deciduous near lower bases (y <= 6), ~36% mid-slope, ~5% sparse bushes near summit (y >= 50).
 */
export function shouldSubstituteDeciduous(x, y, z, seed) {
  const t = smoothstep(6.0, 56.0, y);
  const baseProb = 0.045 + 0.775 * Math.pow(1.0 - t, 1.30);
  const clump =
    Math.sin(x * 0.11 + z * 0.08 + 1.3) * Math.cos(x * 0.07 - z * 0.13 + 0.5) * 0.65 +
    Math.sin(x * 0.27 - z * 0.21 + 3.7) * Math.cos(x * 0.19 + z * 0.25 + 2.1) * 0.35;
  const finalProb = clamp(baseProb + clump * (0.22 * (1.0 - 0.65 * t)), 0.015, 0.95);
  const speciesRand = frac(Math.sin(x * 91.317 + z * 213.791 + seed * 51.13) * 43758.5453);
  return speciesRand < finalProb;
}

/**
 * Computes deciduous / summit-bush dimensions relative to the replaced spruce's dimensions.
 */
export function computeDeciduousTransformParams(y, rX, hVar, rZ, seed) {
  const bushT = smoothstep(38.0, 54.0, y);
  const j1 = frac(Math.sin(seed * 127.1 + y * 3.17) * 43758.5453);
  const j2 = frac(Math.sin(seed * 269.5 + y * 7.41) * 24634.6345);
  const hOut = hVar * lerp(0.92, 0.48, bushT) * (0.92 + j1 * 0.16);
  const rScale = lerp(1.14, 0.92, bushT) * (0.92 + j2 * 0.16);
  // Spruces sit at y - 0.16; deciduous sit at y - lerp(0.14, 0.22, bushT)
  const yDelta = lerp(0.02, -0.06, bushT);
  return {
    rX: rX * rScale,
    h: hOut,
    rZ: rZ * rScale,
    yDelta,
    bushT,
  };
}

/**
 * Procedural 512x256 RGBA DataTexture atlas (flipY=false, v=0 base, v=1 apex):
 * - Left tile  (u in [0.0, 0.5]): side-view broad deciduous tree (trunk, boughs, dense twig net).
 * - Right tile (u in [0.5, 1.0]): top-down radial twig/leaf crown rosette for overhead cap.
 * Channels: R=woodMask, G=leafMask, B=topCatch (snow exposure + height/dome), A=barkWeight/shade.
 */
export function createDeciduousAtlasTexture() {
  const W = 512;
  const H = 256;
  const rng = mulberry32(0x7c31b5a9);

  const woodCanvas = document.createElement('canvas');
  woodCanvas.width = W;
  woodCanvas.height = H;
  const wCtx = woodCanvas.getContext('2d', { willReadFrequently: true });
  wCtx.fillStyle = '#000000';
  wCtx.fillRect(0, 0, W, H);
  wCtx.lineCap = 'round';
  wCtx.lineJoin = 'round';

  const leafCanvas = document.createElement('canvas');
  leafCanvas.width = W;
  leafCanvas.height = H;
  const lCtx = leafCanvas.getContext('2d', { willReadFrequently: true });
  lCtx.fillStyle = '#000000';
  lCtx.fillRect(0, 0, W, H);

  const drawWoodStroke = (x0, y0, x1, y1, width, barkWeight, intensity = 255) => {
    const r = Math.max(0, Math.min(255, Math.round(intensity)));
    const g = Math.max(0, Math.min(255, Math.round(barkWeight)));
    wCtx.strokeStyle = `rgb(${r},${g},0)`;
    wCtx.lineWidth = width;
    wCtx.beginPath();
    wCtx.moveTo(x0, y0);
    wCtx.lineTo(x1, y1);
    wCtx.stroke();
  };

  const drawLeafBlob = (cx, cy, rx, ry, rot, maskVal, shadeVal) => {
    const r = Math.max(0, Math.min(255, Math.round(maskVal)));
    const g = Math.max(0, Math.min(255, Math.round(shadeVal)));
    lCtx.fillStyle = `rgb(${r},${g},0)`;
    lCtx.save();
    lCtx.translate(cx, cy);
    lCtx.rotate(rot);
    lCtx.beginPath();
    lCtx.ellipse(0, 0, rx, ry, 0, 0, Math.PI * 2);
    lCtx.fill();
    lCtx.restore();
  };

  // --- LEFT TILE: Side-view broad Carpathian beech/birch/alder ---
  wCtx.save();
  wCtx.beginPath();
  wCtx.rect(0, 0, 256, 256);
  wCtx.clip();

  lCtx.save();
  lCtx.beginPath();
  lCtx.rect(0, 0, 256, 256);
  lCtx.clip();

  const crownCX = 128;
  const crownCY = 108;
  const crownRX = 104;
  const crownRY = 88;

  // Recursive branch helper (3 levels of forks)
  const twigAnchors = [];
  function drawBranch(x, y, ang, len, width, depth, barkW) {
    const midBend = (rng() - 0.5) * 0.28;
    const mx = x + Math.sin(ang + midBend) * (len * 0.5);
    const my = y - Math.cos(ang + midBend) * (len * 0.5);
    const ex = mx + Math.sin(ang) * (len * 0.5);
    const ey = my - Math.cos(ang) * (len * 0.5);

    const cx = clamp(ex, 10, 246);
    const cy = clamp(ey, 12, 248);
    drawWoodStroke(x, y, mx, my, width, barkW, 255);
    drawWoodStroke(mx, my, cx, cy, Math.max(3.2, width * 0.80), barkW * 0.90, 245 + rng() * 10);

    if (depth >= 1) {
      twigAnchors.push([mx, my, ang], [cx, cy, ang]);
    }
    if (depth >= 2 || len < 16) return;

    const nChildren = 2;
    for (let i = 0; i < nChildren; i++) {
      const spread = depth === 0 ? 0.68 : 0.72;
      const fracPos = i - 0.5;
      const childAng = ang + fracPos * spread * 2.0 + (rng() - 0.5) * 0.34;
      const childLen = len * (0.64 + rng() * 0.22);
      const childW = Math.max(3.4, width * (0.64 + rng() * 0.12));
      drawBranch(cx, cy, childAng, childLen, childW, depth + 1, Math.max(55, barkW * 0.72));
    }
  }

  // Root flare + tapering gnarled trunk (base y=255 -> fork y=156..178)
  const trunkBaseX = 128 + (rng() - 0.5) * 6;
  drawWoodStroke(trunkBaseX - 6, 256, trunkBaseX - 1, 232, 8.5, 250, 255);
  drawWoodStroke(trunkBaseX + 6, 256, trunkBaseX + 1, 232, 8.5, 250, 255);
  drawWoodStroke(trunkBaseX, 256, trunkBaseX - 2, 214, 13.5, 252, 255);
  drawWoodStroke(trunkBaseX - 2, 216, trunkBaseX + 2, 174, 10.5, 240, 255);
  drawWoodStroke(trunkBaseX + 2, 176, crownCX - 1, 146, 8.0, 224, 255);

  // Lower shrubby side shoots so silhouette looks full & natural
  drawBranch(trunkBaseX - 1, 206, -0.92 + (rng() - 0.5) * 0.18, 46, 6.2, 1, 180);
  drawBranch(trunkBaseX + 2, 198, 0.96 + (rng() - 0.5) * 0.18, 46, 6.2, 1, 180);

  // 4 main ascending boughs
  const mainBoughs = [
    { x: trunkBaseX - 1, y: 170, ang: -0.78, len: 68, w: 9.5 },
    { x: trunkBaseX + 2, y: 162, ang: 0.74, len: 70, w: 9.5 },
    { x: crownCX - 2, y: 150, ang: -0.26, len: 66, w: 8.5 },
    { x: crownCX + 2, y: 148, ang: 0.30, len: 64, w: 8.2 },
  ];
  for (const b of mainBoughs) {
    drawBranch(b.x, b.y, b.ang + (rng() - 0.5) * 0.14, b.len, b.w, 0, 210);
  }

  // Secondary structural limbs fanning evenly across the broad crown
  for (let i = 0; i < 4; i++) {
    const a = (i / 3 - 0.5) * 2.15 + (rng() - 0.5) * 0.16;
    const sx = crownCX + Math.sin(a) * (10 + rng() * 20);
    const sy = 152 - rng() * 28;
    drawBranch(sx, sy, a, 44 + rng() * 20, 5.8 + rng() * 1.6, 1, 155);
  }

  // Sparse, bold branches/twigs (~42 strokes) with wide open space for snow peek-through
  for (let i = 0; i < 42; i++) {
    let px;
    let py;
    let baseAng;
    if (i < 20 && twigAnchors.length > 0) {
      const anch = twigAnchors[Math.floor(rng() * twigAnchors.length)];
      px = anch[0] + (rng() - 0.5) * 18;
      py = anch[1] + (rng() - 0.5) * 16;
      baseAng = anch[2] + (rng() - 0.5) * 1.7;
    } else {
      const rr = Math.pow(rng(), 0.58);
      const th = rng() * Math.PI * 2;
      px = crownCX + Math.cos(th) * crownRX * rr;
      py = crownCY + Math.sin(th) * crownRY * rr;
      baseAng = th + Math.PI * 0.5 + (rng() - 0.5) * 1.9;
    }
    const normDist = Math.hypot((px - crownCX) / crownRX, (py - crownCY) / crownRY);
    if (normDist > 1.06) continue;
    // Slightly sparser outer rim so silhouettes stay feathery & see-through
    if (normDist > 0.86 && rng() < (normDist - 0.86) * 2.6) continue;

    const len = lerp(34, 20, clamp01(normDist)) * (0.75 + rng() * 0.55);
    const tw = lerp(5.4, 3.4, clamp01(normDist)) * (0.88 + rng() * 0.35);
    const ex = clamp(px + Math.sin(baseAng) * len, 4, 252);
    const ey = clamp(py - Math.cos(baseAng) * len, 6, 232);
    const barkW = 55 + rng() * 55;
    const inten = 175 + rng() * 80;
    drawWoodStroke(px, py, ex, ey, tw, barkW, inten);
    // Occasional fork tick
    if (rng() > 0.65) {
      const fa = baseAng + (rng() > 0.5 ? 0.55 : -0.55) + (rng() - 0.5) * 0.35;
      const fl = len * (0.50 + rng() * 0.28);
      drawWoodStroke(ex, ey, clamp(ex + Math.sin(fa) * fl, 4, 252), clamp(ey - Math.cos(fa) * fl, 6, 232), Math.max(2.6, tw * 0.72), 48 + rng() * 45, 165 + rng() * 85);
    }
  }

  // Summer leaf clusters filling broad oval crown
  for (let i = 0; i < 420; i++) {
    const rr = Math.pow(rng(), 0.55);
    const th = rng() * Math.PI * 2;
    const px = crownCX + Math.cos(th) * (crownRX * 0.98) * rr;
    const py = crownCY + Math.sin(th) * (crownRY * 0.98) * rr;
    const normDist = Math.hypot((px - crownCX) / crownRX, (py - crownCY) / crownRY);
    if (normDist > 1.02) continue;
    const rx = (8 + rng() * 14) * lerp(1.15, 0.72, clamp01(normDist));
    const ry = rx * (0.68 + rng() * 0.42);
    const maskVal = lerp(255, 185, clamp01(normDist)) * (0.86 + rng() * 0.14);
    const shadeVal = clamp(85 + (1.0 - py / 210) * 105 + (rng() - 0.5) * 70, 35, 250);
    drawLeafBlob(px, py, rx, ry, rng() * Math.PI, maskVal, shadeVal);
  }
  // Extra soft outer leaf tufts for natural silhouette
  for (let i = 0; i < 110; i++) {
    const th = rng() * Math.PI * 2;
    const rr = 0.80 + rng() * 0.24;
    const px = crownCX + Math.cos(th) * crownRX * rr;
    const py = crownCY + Math.sin(th) * crownRY * rr;
    const rx = 5 + rng() * 8;
    const ry = rx * (0.7 + rng() * 0.4);
    drawLeafBlob(px, py, rx, ry, rng() * Math.PI, 195 + rng() * 60, 120 + rng() * 95);
  }

  wCtx.restore();
  lCtx.restore();

  // --- RIGHT TILE: Top-down radial twig/leaf crown rosette ---
  wCtx.save();
  wCtx.beginPath();
  wCtx.rect(256, 0, 256, 256);
  wCtx.clip();

  lCtx.save();
  lCtx.beginPath();
  lCtx.rect(256, 0, 256, 256);
  lCtx.clip();

  const rCX = 384;
  const rCY = 128;
  const rMax = 114;

  // Radial boughs from center
  for (let i = 0; i < 5; i++) {
    const ang = (i / 5) * Math.PI * 2 + (rng() - 0.5) * 0.30;
    const len = 48 + rng() * 34;
    const ex = rCX + Math.cos(ang) * len;
    const ey = rCY + Math.sin(ang) * len;
    drawWoodStroke(rCX, rCY, ex, ey, 8.2 + rng() * 1.8, 215, 255);
    for (let j = 0; j < 2; j++) {
      const ca = ang + (j === 0 ? -0.68 : 0.68) + (rng() - 0.5) * 0.30;
      const cl = 28 + rng() * 28;
      const cx = ex + Math.cos(ca) * cl;
      const cy = ey + Math.sin(ca) * cl;
      drawWoodStroke(ex, ey, cx, cy, 5.0 + rng() * 1.4, 130, 240);
      if (rng() > 0.45) {
        const fa = ca + (rng() - 0.5) * 1.0;
        const fl = 16 + rng() * 16;
        drawWoodStroke(cx, cy, cx + Math.cos(fa) * fl, cy + Math.sin(fa) * fl, 3.4, 78, 215);
      }
    }
  }

  // Sparse, bold rosette twigs with open gaps
  for (let i = 0; i < 36; i++) {
    const rr = Math.pow(rng(), 0.56);
    const th = rng() * Math.PI * 2;
    const px = rCX + Math.cos(th) * rMax * rr;
    const py = rCY + Math.sin(th) * rMax * rr;
    const ang = th + (rng() - 0.5) * 2.2;
    const len = lerp(32, 18, rr) * (0.75 + rng() * 0.55);
    const tw = lerp(5.2, 3.4, rr) * (0.88 + rng() * 0.34);
    drawWoodStroke(px, py, px + Math.cos(ang) * len, py + Math.sin(ang) * len, tw, 58 + rng() * 55, 175 + rng() * 80);
  }

  // Top-down leaf rosette
  for (let i = 0; i < 360; i++) {
    const rr = Math.pow(rng(), 0.56);
    const th = rng() * Math.PI * 2;
    const px = rCX + Math.cos(th) * (rMax * 0.98) * rr;
    const py = rCY + Math.sin(th) * (rMax * 0.98) * rr;
    const rx = (8 + rng() * 13) * lerp(1.15, 0.72, rr);
    const ry = rx * (0.72 + rng() * 0.38);
    const maskVal = lerp(255, 185, rr) * (0.85 + rng() * 0.15);
    const shadeVal = clamp(120 + (1.0 - rr) * 90 + (rng() - 0.5) * 65, 45, 250);
    drawLeafBlob(px, py, rx, ry, rng() * Math.PI, maskVal, shadeVal);
  }

  wCtx.restore();
  lCtx.restore();

  // Pack into RGBA Uint8Array with explicit row flip (flipY=false -> v=0 is bottom, v=1 is top)
  const woodPx = wCtx.getImageData(0, 0, W, H).data;
  const leafPx = lCtx.getImageData(0, 0, W, H).data;
  const out = new Uint8Array(W * H * 4);

  for (let py = 0; py < H; py++) {
    const dstY = H - 1 - py;
    for (let px = 0; px < W; px++) {
      const sIdx = (py * W + px) * 4;
      const dIdx = (dstY * W + px) * 4;

      const woodMask = woodPx[sIdx];
      const barkRaw = woodPx[sIdx + 1];
      const leafMask = leafPx[sIdx];
      const leafShade = leafPx[sIdx + 1];

      let topCatch = 0;
      if (px < 256) {
        // Vertical crown height base
        const hNorm = clamp01((230 - py) / 210);
        let baseCatch = Math.pow(hNorm, 1.35) * 145;
        // Upward exposure shelf check: wood present and pixels 2..4px above are open
        if (woodMask > 80) {
          let openCount = 0;
          for (let k = 2; k <= 4; k++) {
            const upY = py - k;
            if (upY < 0 || woodPx[(upY * W + px) * 4] < 60) {
              openCount += 1;
            }
          }
          baseCatch += (openCount / 3) * 115;
        } else if (leafMask > 60) {
          let openCount = 0;
          for (let k = 3; k <= 6; k += 3) {
            const upY = py - k;
            if (upY < 0 || leafPx[(upY * W + px) * 4] < 80) {
              openCount += 1;
            }
          }
          baseCatch += (openCount / 2) * 55;
        }
        topCatch = Math.min(255, Math.round(baseCatch));
      } else {
        // Right tile: radial dome height from center (384, 128)
        const dNorm = Math.hypot((px - 384) / 118, (py - 128) / 118);
        const dome = clamp01(1.0 - dNorm * dNorm * 0.72);
        const shelfBoost = woodMask > 80 ? 48 : leafMask > 80 ? 22 : 0;
        topCatch = Math.min(255, Math.round(dome * 198 + shelfBoost));
      }

      // Alpha stores bark thickness weight on wood pixels, dappled shade on leaf-only pixels
      const alphaVal = woodMask > 32 ? barkRaw : leafMask > 24 ? leafShade : 0;

      out[dIdx] = woodMask;
      out[dIdx + 1] = leafMask;
      out[dIdx + 2] = topCatch;
      out[dIdx + 3] = alphaVal;
    }
  }

  const tex = new THREE.DataTexture(out, W, H, THREE.RGBAFormat, THREE.UnsignedByteType);
  tex.flipY = false;
  tex.colorSpace = THREE.NoColorSpace;
  tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.anisotropy = 4;
  tex.needsUpdate = true;
  return tex;
}

/**
 * 10 tris/tree near geometry:
 * - 3 vertical crossed quads at 0°, 60°, 120° (6 tris) mapped to left atlas tile.
 * - 1 gently domed 4-tri overhead canopy cap (4 tris) mapped to right atlas tile.
 * Outward spherical crown vertex normals prevent crossed-plane lighting seams.
 */
export function createDeciduousNearGeometry() {
  const positions = [];
  const normals = [];
  const uvs = [];
  const indices = [];

  const pushSphericalNormal = (vx, vy, vz) => {
    const nx = vx;
    const ny = (vy - 0.38) * 0.85 + 0.35;
    const nz = vz;
    const inv = 1.0 / (Math.hypot(nx, ny, nz) || 1.0);
    normals.push(nx * inv, ny * inv, nz * inv);
  };

  let vBase = 0;
  const u0 = 0.004;
  const u1 = 0.496;
  const v0 = 0.004;
  const v1 = 0.996;

  // 3 vertical crossed quads
  for (let i = 0; i < 3; i++) {
    const ang = (i * Math.PI) / 3;
    const cx = Math.cos(ang);
    const cz = Math.sin(ang);

    const verts = [
      [-cx, 0.0, -cz, u0, v0],
      [cx, 0.0, cz, u1, v0],
      [cx, 1.0, cz, u1, v1],
      [-cx, 1.0, -cz, u0, v1],
    ];
    for (const [vx, vy, vz, uu, vv] of verts) {
      positions.push(vx, vy, vz);
      pushSphericalNormal(vx, vy, vz);
      uvs.push(uu, vv);
    }
    indices.push(vBase, vBase + 1, vBase + 2);
    indices.push(vBase, vBase + 2, vBase + 3);
    vBase += 4;
  }

  // Gently domed 4-tri overhead canopy cap (right tile [0.504..0.996] x [0.004..0.996])
  const apexIdx = vBase;
  positions.push(0.0, 0.88, 0.0);
  normals.push(0.0, 1.0, 0.0);
  uvs.push(0.75, 0.50);
  vBase += 1;

  const capCorners = [
    { ang: Math.PI * 0.25, u: 0.996, v: 0.996 },
    { ang: Math.PI * 0.75, u: 0.504, v: 0.996 },
    { ang: Math.PI * 1.25, u: 0.504, v: 0.004 },
    { ang: Math.PI * 1.75, u: 0.996, v: 0.004 },
  ];
  const capR = 1.04;
  for (const c of capCorners) {
    const vx = Math.cos(c.ang) * capR;
    const vz = -Math.sin(c.ang) * capR;
    positions.push(vx, 0.60, vz);
    pushSphericalNormal(vx, 0.60, vz);
    uvs.push(c.u, c.v);
  }
  for (let i = 0; i < 4; i++) {
    const c0 = vBase + i;
    const c1 = vBase + ((i + 1) % 4);
    indices.push(c0, c1, apexIdx);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  return geo;
}

/**
 * 8 tris/tree opaque closed broad umbrella bipyramid (far LOD + static shadow bake).
 * Outward CCW winding supports FrontSide depth baking without open-bottom detachment.
 */
export function createDeciduousFarGeometry() {
  const positions = [
    // 0: grounded bottom center
    0.0, -0.04, 0.0,
    // 1..4: wide irregularly jittered shoulder ring (CCW around +Y)
    1.04, 0.54, -0.06,
    0.05, 0.57, -0.99,
    -1.07, 0.52, 0.04,
    -0.03, 0.58, 1.02,
    // 5: low dome apex
    0.0, 1.0, 0.0,
  ];
  const indices = [
    // Upper 4 tris (CCW seen from outside)
    1, 2, 5,
    2, 3, 5,
    3, 4, 5,
    4, 1, 5,
    // Lower 4 tris (CCW seen from outside)
    2, 1, 0,
    3, 2, 0,
    4, 3, 0,
    1, 4, 0,
  ];

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

/**
 * Creates shared near (alpha-tested crossed cards + dome cap) and far (opaque flat-shaded dome)
 * materials sharing seasonal/elevation uniforms.
 */
export function createDeciduousMaterials(atlasTex) {
  const uniforms = {
    uTreeSnow: { value: 1.0 },
    uSummerT: { value: 0.0 },
    uTreeScale: { value: 1.0 },
  };
  const atlasUniform = { value: atlasTex };

  const decidMatHigh = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.01,
    side: THREE.DoubleSide,
    flatShading: false,
  });
  decidMatHigh.customProgramCacheKey = () => 'decid_near_v5';
  decidMatHigh.onBeforeCompile = (shader) => {
    shader.uniforms.uTreeSnow = uniforms.uTreeSnow;
    shader.uniforms.uSummerT = uniforms.uSummerT;
    shader.uniforms.uTreeScale = uniforms.uTreeScale;
    shader.uniforms.uDecidAtlas = atlasUniform;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTreeScale;
        varying vec2 vDecidUv;
        varying float vDecidLocalY;
        varying vec3 vDecidWorldPos;
        varying float vTreeSeed;
        varying float vAlphaThresh;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vDecidUv = uv;
        vDecidLocalY = position.y;
        transformed *= uTreeScale;
        vec4 decidWorld = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          vTreeSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
          decidWorld = instanceMatrix * decidWorld;
        #else
          vTreeSeed = 0.5;
        #endif
        decidWorld = modelMatrix * decidWorld;
        vDecidWorldPos = decidWorld.xyz;
        vAlphaThresh = mix(0.45, 0.34, smoothstep(25.0, 105.0, -(viewMatrix * decidWorld).z));`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uDecidAtlas;
        uniform float uTreeSnow;
        uniform float uSummerT;
        varying vec2 vDecidUv;
        varying float vDecidLocalY;
        varying vec3 vDecidWorldPos;
        varying float vTreeSeed;
        varying float vAlphaThresh;

        ${SNOW_SQ_HASH_GLSL}`
      )
      .replace(
        '#include <normal_fragment_begin>',
        `#include <normal_fragment_begin>
        // Cancel DOUBLE_SIDED flipping so crossed planes share smooth outward crown lighting
        normal = normalize( vNormal );
        nonPerturbedNormal = normal;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec4 dm = texture2D(uDecidAtlas, vDecidUv);
        float leafGrow = smoothstep(0.28, 0.88, uSummerT);
        float coverage = mix(dm.r, max(dm.r, dm.g * leafGrow), leafGrow);
        if (coverage < vAlphaThresh) discard;

        // Winter palette: desaturated, slightly brighter dark grey-brown bark & twigs (~18% birch trunks)
        float isBirch = step(0.82, vTreeSeed);
        vec3 darkTrunk = mix(vec3(0.066, 0.063, 0.060), vec3(0.098, 0.094, 0.090), fract(vTreeSeed * 7.3));
        vec3 birchTrunk = mix(vec3(0.27, 0.27, 0.265), vec3(0.35, 0.35, 0.345), fract(vTreeSeed * 11.7));
        vec3 trunkCol = mix(darkTrunk, birchTrunk, isBirch * smoothstep(0.55, 0.88, dm.a));
        vec3 twigCol = mix(vec3(0.092, 0.088, 0.084), vec3(0.144, 0.139, 0.134), fract(vTreeSeed * 5.9));
        float barkMix = smoothstep(0.26, 0.84, dm.a);
        vec3 winterCol = mix(twigCol, trunkCol, barkMix);

        // Gentle elevation-graded winter frost/snow on upward-exposed branches/twigs
        if (uTreeSnow > 0.001) {
          float elevT = smoothstep(${SNOW_ELEV_MIN_Y}.0, ${SNOW_ELEV_MAX_Y}.0, vDecidWorldPos.y);
          float sqH = snowSqHash3(floor(vDecidWorldPos * 14.0));
          float catchScore = dm.b + elevT * 0.14;
          float frostMask = smoothstep(mix(0.70, 0.54, elevT), mix(0.96, 0.80, elevT), catchScore + (sqH - 0.5) * 0.24);
          vec3 snowCol = mix(vec3(0.83, 0.89, 0.96), vec3(0.97, 0.985, 1.0), fract(sqH * 13.7));
          winterCol = mix(winterCol, snowCol, frostMask * uTreeSnow * mix(0.72, 0.88, elevT));
        }

        // Summer palette: warm beech/birch green from instanceColor over bark
        vec3 summerLeaf = diffuseColor.rgb * mix(0.68, 1.16, dm.b);
        float leafVis = smoothstep(0.20, 0.55, dm.g) * leafGrow;
        vec3 summerCol = mix(mix(twigCol, trunkCol, barkMix), summerLeaf, leafVis);

        diffuseColor.rgb = mix(winterCol, summerCol, leafGrow);
        diffuseColor.rgb *= mix(0.76, 1.0, smoothstep(0.0, 0.16, vDecidLocalY));`
      );
  };

  const decidMatLow = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.02,
    side: THREE.FrontSide,
    flatShading: true,
  });
  decidMatLow.customProgramCacheKey = () => 'decid_far_v5';
  decidMatLow.onBeforeCompile = (shader) => {
    shader.uniforms.uTreeSnow = uniforms.uTreeSnow;
    shader.uniforms.uSummerT = uniforms.uSummerT;
    shader.uniforms.uTreeScale = uniforms.uTreeScale;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTreeScale;
        varying float vDecidLocalY;
        varying vec3 vDecidWorldPos;
        varying float vTreeSeed;
        varying float vElevT;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vDecidLocalY = position.y;
        transformed *= uTreeScale;
        vec4 decidWorld = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          vTreeSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
          decidWorld = instanceMatrix * decidWorld;
        #else
          vTreeSeed = 0.5;
        #endif
        decidWorld = modelMatrix * decidWorld;
        vDecidWorldPos = decidWorld.xyz;
        vElevT = smoothstep(${SNOW_ELEV_MIN_Y}.0, ${SNOW_ELEV_MAX_Y}.0, decidWorld.y);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTreeSnow;
        uniform float uSummerT;
        varying float vDecidLocalY;
        varying vec3 vDecidWorldPos;
        varying float vTreeSeed;
        varying float vElevT;

        ${SNOW_SQ_HASH_GLSL}`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float leafGrow = smoothstep(0.28, 0.88, uSummerT);
        vec3 sqCell = floor(vDecidWorldPos * 10.5);
        float sqH = snowSqHash3(sqCell);
        float crownT = smoothstep(0.16, 0.88, vDecidLocalY);

        // Winter mottled desaturated dark grey-brown matching near card reflectance
        float isBirch = step(0.82, vTreeSeed);
        vec3 baseBark = mix(vec3(0.072, 0.069, 0.066), vec3(0.195, 0.195, 0.192), isBirch * (1.0 - crownT));
        vec3 twigCloud = mix(vec3(0.092, 0.088, 0.084), vec3(0.144, 0.139, 0.134), sqH);
        vec3 winterCol = mix(baseBark, twigCloud, smoothstep(0.10, 0.52, vDecidLocalY));
        winterCol = mix(winterCol, vec3(0.36, 0.37, 0.39), 0.28 * uTreeSnow * crownT);

        if (uTreeSnow > 0.001) {
          float baseThresh = vDecidLocalY > 0.34 ? mix(0.84, 0.66, crownT) : 0.96;
          float summitThresh = vDecidLocalY > 0.34 ? mix(0.68, 0.42, crownT) : 0.88;
          float thresh = mix(baseThresh, summitThresh, vElevT);
          float isSnow = step(thresh, sqH);
          float sqAlpha = mix(0.68, 1.0, snowSqHash3(sqCell + vec3(19.3, 7.1, 31.7)));
          vec3 snowCol = mix(vec3(0.83, 0.89, 0.96), vec3(0.97, 0.985, 1.0), fract(sqH * 11.3));
          winterCol = mix(winterCol, snowCol, isSnow * sqAlpha * uTreeSnow);
        }

        // Summer warm deciduous green crown with darker base bark
        vec3 summerLeaf = diffuseColor.rgb * mix(0.76, 1.12, crownT);
        vec3 summerCol = mix(baseBark, summerLeaf, smoothstep(0.18, 0.34, vDecidLocalY));

        diffuseColor.rgb = mix(winterCol, summerCol, leafGrow);
        diffuseColor.rgb *= mix(0.80, 1.0, smoothstep(0.0, 0.14, vDecidLocalY));`
      );
  };

  return { decidMatHigh, decidMatLow, uniforms };
}
