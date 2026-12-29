import * as THREE from 'three';
import { resolveLocalizedText, sanitizeBubbleHtml } from './infoBubblesConfig.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

// Pre-allocated scratch objects and pools for zero per-frame / per-click allocations
const _projVec = new THREE.Vector3();
const _poleBaseVec = new THREE.Vector3();
const _camVec = new THREE.Vector3();
const _pickRaycaster = new THREE.Raycaster();
const _pickNdc = new THREE.Vector2();
const _segPtRay = new THREE.Vector3();
const _segPtSeg = new THREE.Vector3();
const _localRay = new THREE.Ray();
const _boxHitPt = new THREE.Vector3();
const _candidates = Array.from({ length: 10 }, () => ({ x: 0, y: 0 }));
const _placedPool = Array.from({ length: 16 }, () => ({ x: 0, y: 0, r: 0 }));

function hash2d(x, y) {
  const n = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function seededRand(seed) {
  let s = (seed | 0) || 1;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/**
 * Generates vertices for a slightly irregular low-poly regular polygon (e.g. 9-gon or 7-gon).
 */
function buildIrregularPolygon(cx, cy, radius, sides, seed, jitterR = 0.085, jitterA = 0.09) {
  const rand = seededRand(seed);
  const pts = [];
  const step = (Math.PI * 2) / sides;
  const startAngle = -Math.PI * 0.5 + (rand() - 0.5) * 0.14;
  for (let i = 0; i < sides; i++) {
    const angle = startAngle + i * step + (rand() - 0.5) * step * jitterA;
    const r = radius * (1 + (rand() - 0.5) * 2 * jitterR);
    pts.push({
      x: cx + Math.cos(angle) * r,
      y: cy + Math.sin(angle) * r,
    });
  }
  return pts;
}

function pointsToSvgString(pts) {
  return pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ');
}

/**
 * Clips a convex/star-shaped polygon to keep vertices with y >= cutY,
 * giving an exact horizontal top edge for the bottom-third 'More' slice.
 */
function clipPolygonBelowY(pts, cutY) {
  const out = [];
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const a = pts[i];
    const b = pts[(i + 1) % n];
    const aIn = a.y >= cutY;
    const bIn = b.y >= cutY;
    if (aIn && bIn) {
      out.push(b);
    } else if (aIn && !bIn) {
      const t = (cutY - a.y) / (b.y - a.y || 1e-6);
      out.push({ x: a.x + (b.x - a.x) * t, y: cutY });
    } else if (!aIn && bIn) {
      const t = (cutY - a.y) / (b.y - a.y || 1e-6);
      out.push({ x: a.x + (b.x - a.x) * t, y: cutY });
      out.push(b);
    }
  }
  return out;
}

/**
 * Scales a polygon toward its centroid and shifts vertically to form an inset cutout shape.
 */
function insetPolygon(pts, scaleX = 0.76, scaleY = 0.7, dy = 1.5) {
  let mx = 0;
  let my = 0;
  for (let i = 0; i < pts.length; i++) {
    mx += pts[i].x;
    my += pts[i].y;
  }
  const n = pts.length || 1;
  mx /= n;
  my /= n;
  return {
    pts: pts.map((p) => ({
      x: mx + (p.x - mx) * scaleX,
      y: my + (p.y - my) * scaleY + dy,
    })),
    cx: mx,
    cy: my + dy,
  };
}

/**
 * Finds the point on a 2D polygon perimeter intersected by a ray from center (cx, cy) toward (tx, ty).
 */
function intersectRayWithPolygon(cx, cy, tx, ty, pts) {
  const dx = tx - cx;
  const dy = ty - cy;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-4) return { x: cx, y: cy };

  let bestT = Infinity;
  const n = pts.length;
  for (let i = 0; i < n; i++) {
    const ax = pts[i].x;
    const ay = pts[i].y;
    const bx = pts[(i + 1) % n].x;
    const by = pts[(i + 1) % n].y;
    const sx = bx - ax;
    const sy = by - ay;
    const denom = dx * sy - dy * sx;
    if (Math.abs(denom) < 1e-7) continue;
    const qpx = ax - cx;
    const qpy = ay - cy;
    const t = (qpx * sy - qpy * sx) / denom;
    const u = (qpx * dy - qpy * dx) / denom;
    if (t > 0 && u >= -1e-4 && u <= 1.0001 && t < bestT) {
      bestT = t;
    }
  }
  if (!Number.isFinite(bestT)) return { x: cx, y: cy };
  return { x: cx + dx * bestT, y: cy + dy * bestT };
}

/**
 * Generates seamless-looking burned-wood canvas data URLs once at module/system initialization.
 */
function createWoodPatternDataUrl({
  size = 128,
  baseRgb,
  grainRgb,
  burnRgb,
  grainStrength = 0.24,
  vignetteStrength = 0.5,
  speckleStrength = 0.14,
}) {
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const d = img.data;
  const half = size * 0.5;

  for (let y = 0; y < size; y++) {
    const ny = (y - half) / half;
    for (let x = 0; x < size; x++) {
      const nx = (x - half) / half;
      const dist = Math.min(1, Math.hypot(nx, ny));

      // Wavy wood grain + knots
      const wave =
        Math.sin(y * 0.34 + Math.sin(x * 0.085) * 2.1) * 0.5 +
        Math.sin(y * 0.79 + x * 0.04) * 0.35 +
        Math.sin(x * 0.12 + y * 0.18) * 0.15;
      const grain = Math.max(0, Math.min(1, 0.5 + wave * 0.45));
      const speckle = (hash2d(x, y) - 0.5) * speckleStrength;
      const burn = Math.pow(dist, 1.75) * vignetteStrength;

      const idx = (y * size + x) * 4;
      for (let c = 0; c < 3; c++) {
        let val = baseRgb[c] + (grainRgb[c] - baseRgb[c]) * grain * grainStrength;
        val = val + (burnRgb[c] - val) * burn + speckle * 255;
        d[idx + c] = Math.max(0, Math.min(255, Math.round(val)));
      }
      d[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);
  return canvas.toDataURL('image/png');
}

function svgEl(tag, attrs) {
  const el = document.createElementNS(SVG_NS, tag);
  if (attrs) {
    for (const [k, v] of Object.entries(attrs)) {
      el.setAttribute(k, String(v));
    }
  }
  return el;
}

function wrapTitleLines(text, maxCharsPerLine = 11) {
  const words = String(text || '').trim().split(/\s+/).filter(Boolean);
  if (words.length <= 1) return words;
  const lines = [];
  let cur = '';
  for (const w of words) {
    const candidate = cur ? `${cur} ${w}` : w;
    if (candidate.length <= maxCharsPerLine || !cur) {
      cur = candidate;
    } else {
      lines.push(cur);
      cur = w;
    }
  }
  if (cur) lines.push(cur);
  return lines.slice(0, 3);
}

function createBadgeIconGroup(type) {
  const g = svgEl('g', {
    fill: '#141414',
    stroke: '#141414',
    'stroke-linejoin': 'round',
    'stroke-linecap': 'round',
  });

  if (type === 'pass' || type === 'skipass') {
    // Tilted ski-pass card with top lanyard slot, diagonal stripe, and mountain emblem
    const inner = svgEl('g', { transform: 'rotate(-14)' });
    inner.appendChild(
      svgEl('rect', {
        x: -7.5,
        y: -5.4,
        width: 15,
        height: 10.8,
        rx: 1.8,
        fill: 'none',
        'stroke-width': 1.85,
      })
    );
    // Lanyard loop arc at top
    inner.appendChild(
      svgEl('path', {
        d: 'M-2.2,-5.4 L-2.2,-7.6 L2.2,-7.6 L2.2,-5.4',
        fill: 'none',
        'stroke-width': 1.5,
      })
    );
    // Pass barcode / chip bars + alpine chevron
    inner.appendChild(
      svgEl('path', {
        d: 'M-4.6,2.2 L-1.4,-1.8 L1.2,1.2 L3.1,-0.9 L5.0,2.2 Z',
        'stroke-width': 0.8,
      })
    );
    inner.appendChild(
      svgEl('line', {
        x1: -4.4,
        y1: -2.4,
        x2: -1.4,
        y2: -2.4,
        'stroke-width': 1.5,
      })
    );
    g.appendChild(inner);
  } else if (type === 'food') {
    // Fork (left) + Knife (right)
    g.appendChild(
      svgEl('path', {
        d: 'M-4.2,-7.2 L-4.2,-1.6 M-2.3,-7.2 L-2.3,-1.6 M-0.4,-7.2 L-0.4,-1.6 M-4.2,-1.6 Q-2.3,0.4 -0.4,-1.6 M-2.3,-1.4 L-2.3,7.2',
        fill: 'none',
        'stroke-width': 1.6,
      })
    );
    g.appendChild(
      svgEl('path', {
        d: 'M3.6,7.2 L3.6,-6.8 C5.5,-5.2 5.6,-0.4 3.6,1.1',
        fill: '#141414',
        'stroke-width': 1.3,
      })
    );
  } else if (type === 'equipment' || type === 'rental') {
    // Bold 80°-crossed silhouette: snowboard with curled upper nose + two parallel vintage curled-tip skis
    const boardG = svgEl('g', { transform: 'rotate(-40)' });
    boardG.appendChild(
      svgEl('path', {
        d: 'M-1.9,6.2 L-1.7,-2.8 Q-1.8,-6.0 -3.8,-7.5 Q-1.8,-9.1 0.5,-7.3 Q1.9,-5.6 1.7,-2.8 L1.9,6.2 Q1.9,8.2 0,8.2 Q-1.9,8.2 -1.9,6.2 Z',
        fill: '#141414',
        stroke: 'none',
      })
    );
    g.appendChild(boardG);

    const skisG = svgEl('g', { transform: 'rotate(40)' });
    skisG.appendChild(
      svgEl('path', {
        d: 'M-2.5,8.0 L-2.5,-5.0 Q-2.5,-8.5 0.0,-7.4 M1.7,8.0 L1.7,-5.0 Q1.7,-8.5 4.2,-7.4',
        fill: 'none',
        'stroke-width': 1.85,
      })
    );
    g.appendChild(skisG);
  } else if (type === 'sleep') {
    // Bed silhouette: headboard, footboard, mattress, pillow
    g.appendChild(
      svgEl('path', {
        d: 'M-7.4,-5.0 L-7.4,5.4 M7.4,-1.2 L7.4,5.4 M-7.4,2.8 L7.4,2.8',
        fill: 'none',
        'stroke-width': 1.85,
      })
    );
    g.appendChild(
      svgEl('rect', {
        x: -6.2,
        y: -0.6,
        width: 12.6,
        height: 3.1,
        rx: 1.0,
        fill: '#141414',
        stroke: 'none',
      })
    );
    g.appendChild(
      svgEl('rect', {
        x: -5.8,
        y: -3.2,
        width: 4.1,
        height: 2.2,
        rx: 1.0,
        fill: '#141414',
        stroke: 'none',
      })
    );
  } else if (type === 'snowmobile') {
    // Snowmobile silhouette: track, front ski, sloped hood + windshield, handlebar, seat
    g.appendChild(
      svgEl('path', {
        d: 'M-7.2,4.8 L0.2,4.8 M2.4,4.8 L6.6,4.8 Q7.8,4.7 8.1,3.5',
        fill: 'none',
        'stroke-width': 2.0,
      })
    );
    g.appendChild(
      svgEl('path', {
        d: 'M-6.8,3.6 L-5.8,0.8 L-1.6,0.8 L0.4,-2.4 L3.8,-2.0 L6.8,1.8 L2.6,2.8 L-0.4,3.6 Z',
        fill: '#141414',
        'stroke-width': 1.0,
      })
    );
    g.appendChild(
      svgEl('path', {
        d: 'M0.6,-2.4 L1.9,-5.2 L0.5,-5.8 M2.1,-2.3 L3.6,-4.8',
        fill: 'none',
        'stroke-width': 1.6,
      })
    );
  }

  return g;
}

export function createWoodBadgeSvg(badgeType, seed = 97, size = 38) {
  const bSvg = svgEl('svg', { viewBox: '-22 -22 44 44', width: size, height: size });
  bSvg.appendChild(
    svgEl('polygon', {
      points: pointsToSvgString(buildIrregularPolygon(0, 0, 18.5, 7, seed, 0.08, 0.08)),
      fill: 'url(#info-wood-badge)',
      stroke: 'none',
    })
  );
  const iconG = createBadgeIconGroup(badgeType);
  iconG.setAttribute('transform', 'scale(1.12)');
  bSvg.appendChild(iconG);
  return bSvg;
}

export function createWoodCloseSvg(size = 46) {
  const closeSvg = svgEl('svg', { viewBox: '-24 -24 48 48', width: size, height: size });
  closeSvg.appendChild(
    svgEl('polygon', {
      points: pointsToSvgString(buildIrregularPolygon(0, 0, 20, 7, 777, 0.08, 0.08)),
      fill: 'url(#info-wood-badge)',
      stroke: 'none',
    })
  );
  closeSvg.appendChild(
    svgEl('path', {
      d: 'M-6.5,-6.5 L6.5,6.5 M6.5,-6.5 L-6.5,6.5',
      stroke: '#141414',
      'stroke-width': 3.2,
      'stroke-linecap': 'round',
    })
  );
  return closeSvg;
}

function pointToSegmentDist(px, py, ax, ay, bx, by) {
  const dx = bx - ax;
  const dy = by - ay;
  const lenSq = dx * dx + dy * dy;
  if (lenSq < 1e-4) return Math.hypot(px - ax, py - ay);
  const t = Math.max(0, Math.min(1, ((px - ax) * dx + (py - ay) * dy) / lenSq));
  return Math.hypot(px - (ax + dx * t), py - (ay + dy * t));
}

function scoreCandidate(
  cx,
  cy,
  bRadius,
  avoidBox,
  anchorX,
  anchorY,
  viewW,
  viewH,
  isCurrentSlot,
  placedPool,
  placedCount
) {
  const padScreen = 18;
  const topHudClear = 94;
  const clampedX = Math.max(bRadius + padScreen, Math.min(viewW - bRadius - padScreen, cx));
  const clampedY = Math.max(bRadius + topHudClear, Math.min(viewH - bRadius - padScreen, cy));

  const clampPenalty = Math.hypot(cx - clampedX, cy - clampedY) * 8;

  // Circle-vs-expanded-AABB distance test so the bubble never covers the house or pole
  const nearestX = Math.max(avoidBox.minX, Math.min(clampedX, avoidBox.maxX));
  const nearestY = Math.max(avoidBox.minY, Math.min(clampedY, avoidBox.maxY));
  const distToBox = Math.hypot(clampedX - nearestX, clampedY - nearestY);
  const minClearDist = bRadius + 10;
  const overlapPenalty = distToBox < minClearDist ? (minClearDist - distToBox) * 5000 + 25000 : 0;

  // Circle-vs-circle de-overlap against bubbles already placed this frame
  let bubbleOverlapPenalty = 0;
  for (let i = 0; i < placedCount; i++) {
    const other = placedPool[i];
    const minSep = bRadius + other.r + 14;
    const d = Math.hypot(clampedX - other.x, clampedY - other.y);
    if (d < minSep) {
      bubbleOverlapPenalty += (minSep - d) * 4000 + 20000;
    }
  }

  // Prefer bubbles positioned above the building/pole; apply strong slot hysteresis against perspective jitter
  const stemDist = Math.hypot(clampedX - anchorX, clampedY - anchorY);
  const lowPenalty = clampedY > anchorY - bRadius * 0.35 ? 115 : 0;
  const slotBonus = isCurrentSlot ? -65 : 0;

  return {
    x: clampedX,
    y: clampedY,
    score: overlapPenalty + bubbleOverlapPenalty + clampPenalty + stemDist + lowPenalty + slotBonus,
  };
}

/**
 * Creates the screen-space 2D Info Bubble framework for buildings and POIs.
 */
export function createInfoBubbleSystem({
  container = document.body,
  isMobile = false,
  locale = 'uk',
  defaultLocale = 'uk',
  onModalChange = null,
} = {}) {
  let enabled = true;
  let currentLocale = locale || defaultLocale || 'uk';
  let fallbackLocale = defaultLocale || 'uk';
  let modalChangeHandler = typeof onModalChange === 'function' ? onModalChange : null;
  let bubbleContextMenuHandler = null;
  const root = document.createElement('div');
  root.className = 'info-bubbles-layer';

  // Shared full-screen SVG overlay for stem lines + wood texture <defs>
  const stemSvg = svgEl('svg', {
    class: 'info-bubbles-stems',
    'aria-hidden': 'true',
  });
  const defs = svgEl('defs');

  const slateGrainUrl = createWoodPatternDataUrl({
    baseRgb: [34, 46, 60],
    grainRgb: [26, 36, 48],
    burnRgb: [18, 26, 36],
    grainStrength: 0.3,
    vignetteStrength: 0.42,
    speckleStrength: 0.06,
  });
  const woodBadgeUrl = createWoodPatternDataUrl({
    baseRgb: [234, 214, 176],
    grainRgb: [198, 170, 128],
    burnRgb: [164, 134, 92],
    grainStrength: 0.28,
    vignetteStrength: 0.28,
    speckleStrength: 0.16,
  });

  const makePattern = (id, url) => {
    const p = svgEl('pattern', {
      id,
      patternUnits: 'userSpaceOnUse',
      width: 128,
      height: 128,
    });
    p.appendChild(
      svgEl('image', {
        href: url,
        x: 0,
        y: 0,
        width: 128,
        height: 128,
      })
    );
    return p;
  };

  defs.appendChild(makePattern('info-slate-grain', slateGrainUrl));
  defs.appendChild(makePattern('info-wood-badge', woodBadgeUrl));
  stemSvg.appendChild(defs);
  root.appendChild(stemSvg);
  container.appendChild(root);

  const bubbles = new Map();
  const radius = isMobile ? 48 : 56;
  const pad = 28;
  const svgSize = (radius + pad) * 2;
  const center = radius + pad;

  function spawnDismissPuff(x, y, { isLift = false, puffRadius = radius } = {}) {
    const puff = document.createElement('div');
    puff.className = 'info-bubble-puff';
    puff.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;

    // Central frosted-glass flash with hairline fracture lines
    const flashDia = Math.round(puffRadius * 1.95);
    const flashHalf = flashDia * 0.5;
    const flashSvg = svgEl('svg', {
      class: 'info-puff-flash',
      viewBox: `${-flashHalf} ${-flashHalf} ${flashDia} ${flashDia}`,
      width: flashDia,
      height: flashDia,
    });
    flashSvg.style.marginLeft = `${-flashHalf}px`;
    flashSvg.style.marginTop = `${-flashHalf}px`;
    const flashPts = buildIrregularPolygon(0, 0, puffRadius * 0.86, 9, 307, 0.14, 0.12);
    flashSvg.appendChild(
      svgEl('polygon', {
        points: pointsToSvgString(flashPts),
        fill: isLift ? 'rgba(174, 212, 242, 0.52)' : 'rgba(155, 174, 194, 0.56)',
        stroke: isLift ? 'rgba(235, 246, 255, 0.45)' : 'rgba(255, 255, 255, 0.45)',
        'stroke-width': 1.2,
      })
    );
    const rCrack = puffRadius * 0.78;
    for (const [x1, y1, x2, y2] of [
      [-rCrack * 0.85, -rCrack * 0.45, rCrack * 0.8, rCrack * 0.52],
      [-rCrack * 0.3, rCrack * 0.82, rCrack * 0.45, -rCrack * 0.78],
      [-rCrack * 0.15, -rCrack * 0.05, rCrack * 0.88, -rCrack * 0.18],
    ]) {
      flashSvg.appendChild(
        svgEl('line', {
          x1: x1.toFixed(1),
          y1: y1.toFixed(1),
          x2: x2.toFixed(1),
          y2: y2.toFixed(1),
          stroke: 'rgba(255, 255, 255, 0.72)',
          'stroke-width': 1.1,
          'stroke-linecap': 'round',
        })
      );
    }
    puff.appendChild(flashSvg);

    // 14 sharp irregular 3- and 4-sided frosted glass shards flying outward
    const shardFills = isLift
      ? ['rgba(68, 128, 178, 0.85)', 'rgba(118, 174, 218, 0.84)', 'rgba(198, 228, 250, 0.8)']
      : ['rgba(54, 70, 88, 0.86)', 'rgba(104, 124, 144, 0.84)', 'rgba(176, 192, 208, 0.8)'];
    for (let i = 0; i < 14; i++) {
      const a = (i / 14) * Math.PI * 2 + (i % 2 ? 0.14 : -0.11);
      const dist = puffRadius * (0.85 + ((i * 37) % 100) / 125);
      const shardSize = (isLift ? 13 : 16) + ((i * 5) % 15);
      const half = shardSize * 0.5;
      const shardSvg = svgEl('svg', {
        class: 'info-puff-shard-poly',
        viewBox: '-16 -16 32 32',
        width: shardSize,
        height: shardSize,
      });
      shardSvg.style.marginLeft = `${-half}px`;
      shardSvg.style.marginTop = `${-half}px`;
      shardSvg.style.setProperty('--tx', `${(Math.cos(a) * dist).toFixed(1)}px`);
      shardSvg.style.setProperty('--ty', `${(Math.sin(a) * dist).toFixed(1)}px`);
      shardSvg.style.setProperty('--rot', `${(i % 2 ? 1 : -1) * (90 + ((i * 29) % 130))}deg`);
      shardSvg.style.setProperty('--sc', `${(0.95 + (i % 3) * 0.18).toFixed(2)}`);

      const sides = i % 2 === 0 ? 3 : 4;
      const pts = buildIrregularPolygon(0, 0, 12.5, sides, 503 + i * 41, 0.34, 0.28);
      shardSvg.appendChild(
        svgEl('polygon', {
          points: pointsToSvgString(pts),
          fill: shardFills[i % shardFills.length],
          stroke: 'rgba(255, 255, 255, 0.52)',
          'stroke-width': 1,
          'stroke-linejoin': 'miter',
        })
      );
      puff.appendChild(shardSvg);
    }

    // 10 small splinter chips
    for (let i = 0; i < 10; i++) {
      const a = (i / 10) * Math.PI * 2 + 0.27;
      const dist = puffRadius * (1.2 + (i % 4) * 0.24);
      const chip = document.createElement('span');
      chip.className = 'info-puff-shard';
      chip.style.setProperty('--tx', `${(Math.cos(a) * dist).toFixed(1)}px`);
      chip.style.setProperty('--ty', `${(Math.sin(a) * dist).toFixed(1)}px`);
      chip.style.setProperty('--rot', `${((a * 180) / Math.PI + i * 37).toFixed(1)}deg`);
      if (i === 1 || i === 6) {
        chip.style.backgroundColor = 'rgba(226, 206, 170, 0.88)';
      } else if (i % 2 === 0) {
        chip.style.backgroundColor = isLift ? 'rgba(198, 228, 250, 0.88)' : 'rgba(176, 192, 208, 0.88)';
      } else {
        chip.style.backgroundColor = isLift ? 'rgba(84, 146, 196, 0.9)' : 'rgba(84, 102, 122, 0.9)';
      }
      puff.appendChild(chip);
    }

    // 6 snappy light-grey radial impact ticks
    for (let i = 0; i < 6; i++) {
      const a = (i / 6) * Math.PI * 2 + 0.21;
      const tick = document.createElement('span');
      tick.className = 'info-puff-tick';
      tick.style.setProperty('--tx', `${(Math.cos(a) * puffRadius * 1.48).toFixed(1)}px`);
      tick.style.setProperty('--ty', `${(Math.sin(a) * puffRadius * 1.48).toFixed(1)}px`);
      tick.style.setProperty('--ang', `${((a * 180) / Math.PI).toFixed(1)}deg`);
      puff.appendChild(tick);
    }

    root.appendChild(puff);
    window.setTimeout(() => {
      puff.remove();
    }, 300);
  }

  // Shared top-half detail modal opened by 3D 'More' button or Map Mode badge
  let activeModalId = null;
  const modalBackdrop = document.createElement('div');
  modalBackdrop.className = 'info-modal-backdrop';
  modalBackdrop.style.display = 'none';

  const modalCard = document.createElement('div');
  modalCard.className = 'info-modal';
  modalCard.setAttribute('role', 'dialog');
  modalCard.setAttribute('aria-modal', 'true');
  modalCard.tabIndex = -1;

  const modalCloseBtn = document.createElement('button');
  modalCloseBtn.type = 'button';
  modalCloseBtn.className = 'info-modal-close';
  modalCloseBtn.setAttribute('aria-label', 'Close');
  const closeSvg = svgEl('svg', { viewBox: '-24 -24 48 48', width: 46, height: 46 });
  closeSvg.appendChild(
    svgEl('polygon', {
      points: pointsToSvgString(buildIrregularPolygon(0, 0, 20, 7, 777, 0.08, 0.08)),
      fill: 'url(#info-wood-badge)',
      stroke: 'none',
    })
  );
  closeSvg.appendChild(
    svgEl('path', {
      d: 'M-6.5,-6.5 L6.5,6.5 M6.5,-6.5 L-6.5,6.5',
      stroke: '#141414',
      'stroke-width': 3.2,
      'stroke-linecap': 'round',
    })
  );
  modalCloseBtn.appendChild(closeSvg);

  const modalHeader = document.createElement('div');
  modalHeader.className = 'info-modal-header';
  const modalBadgesWrap = document.createElement('div');
  modalBadgesWrap.className = 'info-modal-badges';
  const modalTitle = document.createElement('h2');
  modalTitle.className = 'info-modal-title';
  modalHeader.appendChild(modalBadgesWrap);
  modalHeader.appendChild(modalTitle);

  const modalBody = document.createElement('div');
  modalBody.className = 'info-modal-body';
  const modalContent = document.createElement('div');
  modalContent.className = 'info-modal-content';
  modalBody.appendChild(modalContent);

  modalCard.appendChild(modalCloseBtn);
  modalCard.appendChild(modalHeader);
  modalCard.appendChild(modalBody);
  modalBackdrop.appendChild(modalCard);
  container.appendChild(modalBackdrop);

  function closeModal() {
    if (activeModalId === null) return false;
    activeModalId = null;
    modalBackdrop.classList.remove('is-open');
    modalBackdrop.style.display = 'none';
    document.body.classList.remove('is-info-modal-open');
    if ('inert' in root) root.inert = false;
    modalChangeHandler?.(false);
    return true;
  }

  function openModal(id) {
    const entry = bubbles.get(id);
    if (!entry) return false;
    const wasOpen = activeModalId !== null;
    activeModalId = id;
    const title = resolveLocalizedText(entry.nameMap, currentLocale, fallbackLocale);
    const descHtml = resolveLocalizedText(entry.descriptionMap, currentLocale, fallbackLocale);
    modalTitle.textContent = title;

    modalBadgesWrap.innerHTML = '';
    for (let i = 0; i < entry.badges.length; i++) {
      const bSvg = svgEl('svg', { viewBox: '-22 -22 44 44', width: 38, height: 38 });
      bSvg.appendChild(
        svgEl('polygon', {
          points: pointsToSvgString(
            buildIrregularPolygon(0, 0, 18.5, 7, entry.seed + 131 + i * 19, 0.08, 0.08)
          ),
          fill: 'url(#info-wood-badge)',
          stroke: 'none',
        })
      );
      const iconG = createBadgeIconGroup(entry.badges[i]);
      iconG.setAttribute('transform', 'scale(1.12)');
      bSvg.appendChild(iconG);
      modalBadgesWrap.appendChild(bSvg);
    }

    modalContent.innerHTML = '';
    if (descHtml) {
      modalContent.appendChild(sanitizeBubbleHtml(descHtml));
    }
    modalContent.style.display = modalContent.childNodes.length ? '' : 'none';
    modalBody.scrollTop = 0;

    modalBackdrop.style.display = 'flex';
    modalBackdrop.classList.remove('is-open');
    void modalCard.offsetWidth;
    modalBackdrop.classList.add('is-open');
    document.body.classList.add('is-info-modal-open');
    if ('inert' in root) root.inert = true;
    if (
      document.activeElement &&
      !modalBackdrop.contains(document.activeElement) &&
      typeof document.activeElement.blur === 'function'
    ) {
      document.activeElement.blur();
    }
    modalCard.focus({ preventScroll: true });
    if (!wasOpen) {
      modalChangeHandler?.(true);
    }
    return true;
  }

  let pointerDownOnBackdrop = false;
  modalCloseBtn.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
  });
  modalCloseBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    closeModal();
  });
  modalBackdrop.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    pointerDownOnBackdrop = e.target === modalBackdrop;
  });
  modalBackdrop.addEventListener('pointerup', (e) => {
    e.stopPropagation();
  });
  modalBackdrop.addEventListener('click', (e) => {
    e.stopPropagation();
    if (e.target === modalBackdrop && pointerDownOnBackdrop) {
      closeModal();
    }
    pointerDownOnBackdrop = false;
  });
  modalBackdrop.addEventListener('contextmenu', (e) => {
    e.preventDefault();
    e.stopPropagation();
  });
  modalCard.addEventListener('pointerdown', (e) => {
    e.stopPropagation();
    pointerDownOnBackdrop = false;
  });
  modalCard.addEventListener('click', (e) => {
    e.stopPropagation();
  });
  window.addEventListener(
    'keydown',
    (e) => {
      if (e.key === 'Escape' && activeModalId !== null) {
        e.preventDefault();
        e.stopImmediatePropagation();
        closeModal();
      }
    },
    true
  );

  function updateBubbleTitleSvg(titleText, text, isLift, bCenter, bRadius) {
    const lines = wrapTitleLines(text, isLift ? (isMobile ? 7 : 8) : isMobile ? 8 : 10);
    const maxLineLen = lines.reduce((m, l) => Math.max(m, l.length), 0);
    const baseSize = isLift ? (isMobile ? 9.8 : 11) : isMobile ? 14.5 : 17;
    let fontSize = baseSize;
    if (isLift) {
      if (maxLineLen >= 10) fontSize = baseSize * 0.78;
      else if (maxLineLen >= 8 || lines.length >= 3) fontSize = baseSize * 0.86;
    } else {
      if (maxLineLen >= 12) fontSize = baseSize * 0.76;
      else if (maxLineLen >= 9 || lines.length >= 3) fontSize = baseSize * 0.86;
    }
    const lineHeight = fontSize * 1.12;
    const textCenterY = bCenter - bRadius * 0.21;
    const firstLineY = textCenterY - ((lines.length - 1) * lineHeight) * 0.5;

    titleText.setAttribute('x', String(bCenter));
    titleText.setAttribute('y', String(firstLineY));
    titleText.setAttribute('font-size', String(fontSize));
    titleText.innerHTML = '';
    for (let i = 0; i < lines.length; i++) {
      const tspan = svgEl('tspan', {
        x: bCenter,
        dy: i === 0 ? 0 : lineHeight,
      });
      tspan.textContent = lines[i];
      titleText.appendChild(tspan);
    }
  }

  function registerBubble({
    id,
    type = null,
    name,
    description = null,
    anchorPos = null,
    anchorPts = null,
    poleData = null,
    avoidPts = [],
    hitVolume = null,
    badges = [],
    details = null,
    variant = 'building',
    showInMapMode = true,
    initiallyOpen = true,
    maxDistance = 160,
    seed = 17,
    onMore = null,
  }) {
    if (!id || bubbles.has(id)) return bubbles.get(id);

    const resolvedType = type || (variant === 'lift' ? 'lift' : 'house');
    const resolvedVariant = resolvedType === 'lift' ? 'lift' : 'building';
    const isLift = resolvedVariant === 'lift';
    const nameMap = typeof name === 'string' ? { [fallbackLocale]: name } : name || { [fallbackLocale]: id };
    const descriptionMap =
      typeof description === 'string'
        ? { [fallbackLocale]: description }
        : description || (details?.text ? { [fallbackLocale]: details.text } : {});
    const resolvedName = resolveLocalizedText(nameMap, currentLocale, fallbackLocale);

    const bRadius = isLift ? (isMobile ? 30 : 34) : radius;
    const bPad = isLift ? 14 : pad;
    const bCenter = bRadius + bPad;
    const bSvgSize = bCenter * 2;

    const el = document.createElement('div');
    el.className = isLift ? 'info-bubble info-bubble-lift' : 'info-bubble';
    el.dataset.bubbleId = id;
    el.dataset.bubbleType = resolvedType;
    el.style.display = 'none';
    el.style.width = `${bSvgSize}px`;
    el.style.height = `${bSvgSize}px`;
    el.style.marginLeft = `${-bCenter}px`;
    el.style.marginTop = `${-bCenter}px`;

    const svg = svgEl('svg', {
      class: 'info-bubble-svg',
      viewBox: `0 0 ${bSvgSize} ${bSvgSize}`,
      width: bSvgSize,
      height: bSvgSize,
    });

    const polyPts = buildIrregularPolygon(bCenter, bCenter, bRadius, 9, seed, 0.08, 0.085);
    const polyStr = pointsToSvgString(polyPts);
    const rawMorePts = clipPolygonBelowY(polyPts, bCenter + bRadius * 0.21);
    const { pts: morePts, cx: moreCx, cy: moreCy } = insetPolygon(rawMorePts, 0.78, 0.72, 1.2);
    const morePolyStr = pointsToSvgString(morePts);

    // Interior fill: lighter transparent cool-blue for lifts vs frosted slate for buildings
    const bodyGroup = svgEl('g', { class: 'info-bubble-body' });
    if (isLift) {
      bodyGroup.appendChild(
        svgEl('polygon', {
          points: polyStr,
          fill: 'rgba(68, 128, 178, 0.52)',
        })
      );
      bodyGroup.appendChild(
        svgEl('polygon', {
          points: polyStr,
          fill: 'rgba(195, 228, 250, 0.14)',
        })
      );
    } else {
      bodyGroup.appendChild(
        svgEl('polygon', {
          points: polyStr,
          fill: 'rgba(22, 31, 42, 0.78)',
        })
      );
      bodyGroup.appendChild(
        svgEl('polygon', {
          points: polyStr,
          fill: 'url(#info-slate-grain)',
          'fill-opacity': 0.34,
        })
      );
    }

    // Name centered inside upper two-thirds, shrinking cleanly for multi-word titles
    const titleText = svgEl('text', {
      class: 'info-bubble-title',
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
    });
    updateBubbleTitleSvg(titleText, resolvedName, isLift, bCenter, bRadius);
    bodyGroup.appendChild(titleText);
    svg.appendChild(bodyGroup);

    // Inset cutout 'More' button inside bottom third
    const moreGroup = svgEl('g', {
      class: 'info-bubble-more',
      role: 'button',
      tabindex: '0',
      'aria-label': `${resolvedName}: More`,
    });
    moreGroup.appendChild(
      svgEl('polygon', {
        points: morePolyStr,
        transform: isLift ? 'translate(0, 1.6)' : 'translate(0, 2.2)',
        fill: isLift ? 'rgba(14, 34, 56, 0.34)' : 'rgba(6, 12, 20, 0.48)',
      })
    );
    moreGroup.appendChild(
      svgEl('polygon', {
        class: 'info-bubble-more-bg',
        points: morePolyStr,
        fill: isLift ? 'rgba(255, 255, 255, 0.22)' : 'rgba(56, 78, 98, 0.9)',
        stroke: isLift ? 'none' : 'rgba(255, 255, 255, 0.36)',
        'stroke-width': isLift ? 0 : 1.25,
        'stroke-linejoin': 'round',
      })
    );
    const moreLabel = svgEl('text', {
      class: 'info-bubble-more-label',
      x: moreCx,
      y: moreCy,
      'text-anchor': 'middle',
      'dominant-baseline': 'central',
      'font-size': isLift ? (isMobile ? 7.5 : 8.5) : isMobile ? 10 : 11.5,
    });
    moreLabel.textContent = 'More';
    moreGroup.appendChild(moreLabel);
    svg.appendChild(moreGroup);

    // Semi-transparent white 9-gon border on buildings; borderless for lift badges
    svg.appendChild(
      svgEl('polygon', {
        class: 'info-bubble-outline',
        points: polyStr,
        fill: 'none',
        stroke: isLift ? 'none' : 'rgba(255, 255, 255, 0.62)',
        'stroke-width': isLift ? 0 : 2.2,
        'stroke-linejoin': 'round',
      })
    );

    // Top-left 7-segment light wooden badge(s), borderless & locked inside the SVG
    const singleBadgeR = isLift ? (isMobile ? 13 : 15.5) : isMobile ? 18 : 21.5;
    const badgeR = badges.length > 1 ? singleBadgeR * 0.84 : singleBadgeR;
    const iconScale = isLift ? (badges.length > 1 ? 0.78 : 0.92) : badges.length > 1 ? 1.02 : 1.22;
    for (let i = 0; i < badges.length; i++) {
      const badgeAngle = (isLift ? -Math.PI * 0.78 : -Math.PI * 0.77) + i * 0.48;
      const bx = bCenter + Math.cos(badgeAngle) * (bRadius * (isLift ? 1.03 : 0.94));
      const by = bCenter + Math.sin(badgeAngle) * (bRadius * (isLift ? 1.03 : 0.94));
      const badgeGroup = svgEl('g', {
        class: 'info-bubble-badge',
        transform: `translate(${bx.toFixed(1)}, ${by.toFixed(1)})`,
      });
      const bPts = buildIrregularPolygon(0, 0, badgeR, 7, seed + 97 + i * 29, 0.09, 0.08);
      badgeGroup.appendChild(
        svgEl('polygon', {
          points: pointsToSvgString(bPts),
          fill: 'url(#info-wood-badge)',
          stroke: 'none',
        })
      );
      const iconGroup = createBadgeIconGroup(badges[i]);
      iconGroup.setAttribute('transform', `scale(${iconScale})`);
      badgeGroup.appendChild(iconGroup);
      svg.appendChild(badgeGroup);
    }

    el.appendChild(svg);
    root.appendChild(el);

    // Stem line + anchor point inside shared viewport SVG
    const stemGroup = svgEl('g', { class: 'info-bubble-stem-group' });
    stemGroup.style.display = 'none';
    const stemLine = svgEl('line', {
      class: 'info-bubble-stem',
      stroke: isLift ? 'rgba(225, 242, 255, 0.55)' : 'rgba(255, 255, 255, 0.68)',
      'stroke-width': isLift ? 1.6 : 2,
      'stroke-linecap': 'round',
    });
    const stemDot = svgEl('circle', {
      class: 'info-bubble-stem-dot',
      r: isLift ? 2.8 : 3.6,
      fill: isLift ? 'rgba(225, 242, 255, 0.78)' : 'rgba(255, 255, 255, 0.88)',
      stroke: isLift ? 'rgba(30, 68, 108, 0.35)' : 'rgba(28, 45, 58, 0.45)',
      'stroke-width': 1.2,
    });
    stemGroup.appendChild(stemLine);
    stemGroup.appendChild(stemDot);
    stemSvg.appendChild(stemGroup);

    // Clickable Map Mode badge marker(s)
    let mapBadgeEl = null;
    if (showInMapMode && badges.length > 0) {
      const mapR = isMobile ? 16 : 18;
      const mapIconScale = isMobile ? 0.96 : 1.08;
      const gap = mapR * 1.45;
      const w = Math.ceil(mapR * 2 + gap * Math.max(0, badges.length - 1) + 6);
      const h = Math.ceil(mapR * 2 + 6);
      mapBadgeEl = document.createElement('button');
      mapBadgeEl.type = 'button';
      mapBadgeEl.className = 'info-map-badge';
      mapBadgeEl.dataset.bubbleId = id;
      mapBadgeEl.setAttribute('aria-label', resolvedName);
      mapBadgeEl.style.display = 'none';
      mapBadgeEl.style.width = `${w}px`;
      mapBadgeEl.style.height = `${h}px`;
      mapBadgeEl.style.marginLeft = `${-w * 0.5}px`;
      mapBadgeEl.style.marginTop = `${-h * 0.5}px`;

      const mapSvg = svgEl('svg', { viewBox: `0 0 ${w} ${h}`, width: w, height: h });
      const startX = w * 0.5 - gap * (badges.length - 1) * 0.5;
      for (let i = 0; i < badges.length; i++) {
        const g = svgEl('g', {
          transform: `translate(${(startX + i * gap).toFixed(1)}, ${(h * 0.5).toFixed(1)})`,
        });
        g.appendChild(
          svgEl('polygon', {
            points: pointsToSvgString(
              buildIrregularPolygon(0, 0, mapR, 7, seed + 157 + i * 29, 0.08, 0.08)
            ),
            fill: 'url(#info-wood-badge)',
            stroke: 'none',
          })
        );
        const iconG = createBadgeIconGroup(badges[i]);
        iconG.setAttribute('transform', `scale(${mapIconScale})`);
        g.appendChild(iconG);
        mapSvg.appendChild(g);
      }
      mapBadgeEl.appendChild(mapSvg);
      root.appendChild(mapBadgeEl);
    }

    const normPoles =
      Array.isArray(poleData) && poleData.length > 0
        ? poleData.map((p) => ({
            base: p.base instanceof THREE.Vector3 ? p.base.clone() : new THREE.Vector3(...p.base),
            top: p.top instanceof THREE.Vector3 ? p.top.clone() : new THREE.Vector3(...p.top),
            segments: (p.segments || []).map(([a, b, r]) => ({
              a: a instanceof THREE.Vector3 ? a.clone() : new THREE.Vector3(...a),
              b: b instanceof THREE.Vector3 ? b.clone() : new THREE.Vector3(...b),
              r: r || 0.13,
            })),
          }))
        : null;
    const anchorVecs = normPoles
      ? normPoles.map((p) => p.top.clone())
      : Array.isArray(anchorPts) && anchorPts.length > 0
        ? anchorPts.map((p) => (p instanceof THREE.Vector3 ? p.clone() : new THREE.Vector3(...p)))
        : null;
    const baseAnchor =
      anchorPos instanceof THREE.Vector3
        ? anchorPos.clone()
        : Array.isArray(anchorPos)
          ? new THREE.Vector3(...anchorPos)
          : anchorVecs
            ? anchorVecs[0].clone()
            : new THREE.Vector3();

    const normHitVolume =
      hitVolume && Array.isArray(hitVolume.boxes) && hitVolume.boxes.length > 0
        ? {
            px: Number(hitVolume.pos?.[0]) || 0,
            py: Number(hitVolume.pos?.[1]) || 0,
            pz: Number(hitVolume.pos?.[2]) || 0,
            cosYaw: Math.cos(hitVolume.rotation || 0),
            sinYaw: Math.sin(hitVolume.rotation || 0),
            boxes: hitVolume.boxes.map(
              (b) =>
                new THREE.Box3(
                  new THREE.Vector3(b.min[0], b.min[1], b.min[2]),
                  new THREE.Vector3(b.max[0], b.max[1], b.max[2])
                )
            ),
          }
        : null;

    const entry = {
      id,
      type: resolvedType,
      name: resolvedName,
      nameMap,
      descriptionMap,
      variant: resolvedVariant,
      isLift,
      bCenter,
      bRadius,
      titleText,
      moreGroup,
      radius: bRadius,
      badges: [...badges],
      details,
      seed,
      anchorPos: baseAnchor,
      anchorPts: anchorVecs,
      poleData: normPoles,
      avoidPts: avoidPts.map((p) => (p instanceof THREE.Vector3 ? p.clone() : new THREE.Vector3(...p))),
      hitVolume: normHitVolume,
      maxDistance,
      el,
      mapBadgeEl,
      stemGroup,
      stemLine,
      stemDot,
      polyLocalPts: polyPts.map((p) => ({ x: p.x - bCenter, y: p.y - bCenter })),
      isOpen: Boolean(initiallyOpen),
      visible: false,
      mapBadgeVisible: false,
      hasPos: false,
      slotIdx: -1,
      activePoleIdx: -1,
      preferredPoleIdx: -1,
      offX: 0,
      offY: 0,
      curX: 0,
      curY: 0,
      lastRenderX: -9999,
      lastRenderY: -9999,
      lastMapX: -9999,
      lastMapY: -9999,
      lastAnchorX: -9999,
      lastAnchorY: -9999,
      lastStemX1: -9999,
      lastStemY1: -9999,
      onMore,
    };

    // Click 'More' or Map badge -> opens top-half modal + optional callback
    const triggerMore = (e) => {
      e.stopPropagation();
      openModal(id);
      if (typeof entry.onMore === 'function') entry.onMore(entry);
    };
    moreGroup.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
    });
    moreGroup.addEventListener('click', triggerMore);
    if (mapBadgeEl) {
      mapBadgeEl.addEventListener('pointerdown', (e) => {
        e.stopPropagation();
      });
      mapBadgeEl.addEventListener('click', triggerMore);
      mapBadgeEl.addEventListener('contextmenu', (e) => {
        if (!bubbleContextMenuHandler) return;
        e.preventDefault();
        e.stopPropagation();
        bubbleContextMenuHandler(id, e);
      });
    }

    // Click anywhere else on bubble -> dismiss with cartoonish puff
    el.addEventListener('pointerdown', (e) => {
      e.stopPropagation();
    });
    el.addEventListener('click', (e) => {
      e.stopPropagation();
      dismiss(id, true);
    });
    el.addEventListener('contextmenu', (e) => {
      if (!bubbleContextMenuHandler) return;
      e.preventDefault();
      e.stopPropagation();
      bubbleContextMenuHandler(id, e);
    });

    bubbles.set(id, entry);
    return entry;
  }

  function setDomVisible(entry, show) {
    if (entry.visible === show) return;
    entry.visible = show;
    entry.el.style.display = show ? 'block' : 'none';
    entry.stemGroup.style.display = show ? '' : 'none';
  }

  function setMapBadgeVisible(entry, show) {
    if (!entry.mapBadgeEl || entry.mapBadgeVisible === show) return;
    entry.mapBadgeVisible = show;
    entry.mapBadgeEl.style.display = show ? 'block' : 'none';
  }

  function open(id) {
    const entry = bubbles.get(id);
    if (!entry) return false;
    if (!entry.isOpen) {
      entry.isOpen = true;
      entry.hasPos = false;
      entry.slotIdx = -1;
      entry.activePoleIdx = -1;
      entry.el.classList.remove('is-opening');
      // Force CSS reflow once on user click so pop-in animation replays cleanly
      void entry.el.offsetWidth;
      entry.el.classList.add('is-opening');
    }
    return true;
  }

  function dismiss(id, withPuff = true) {
    const entry = bubbles.get(id);
    if (!entry || !entry.isOpen) return false;
    entry.isOpen = false;
    entry.el.classList.remove('is-opening');

    const snapX = entry.curX;
    const snapY = entry.curY;
    const hadPos = entry.hasPos;
    setDomVisible(entry, false);

    if (withPuff && hadPos) {
      spawnDismissPuff(snapX, snapY, {
        isLift: entry.variant === 'lift',
        puffRadius: entry.radius,
      });
    }
    return true;
  }

  function setEnabled(next) {
    const flag = Boolean(next);
    if (flag === enabled) return;
    enabled = flag;
    if (!enabled) {
      closeModal();
      for (const entry of bubbles.values()) {
        if (entry.isOpen) {
          entry.isOpen = false;
          entry.el.classList.remove('is-opening');
        }
        setDomVisible(entry, false);
        setMapBadgeVisible(entry, false);
      }
      root.style.display = 'none';
    } else {
      root.style.display = '';
    }
  }

  function update(camera, { hidden = false, mapMode = false, dt = 1 / 60 } = {}) {
    if (!enabled) return;
    camera.updateMatrixWorld();
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;
    const halfW = viewW * 0.5;
    const halfH = viewH * 0.5;
    const smooth = 1 - Math.exp(-7 * Math.min(Math.max(dt, 0.001), 0.05));
    _camVec.copy(camera.position);
    let placedCount = 0;

    for (const entry of bubbles.values()) {
      if (hidden) {
        setDomVisible(entry, false);
        setMapBadgeVisible(entry, false);
        continue;
      }

      if (mapMode) {
        setDomVisible(entry, false);
        if (!entry.mapBadgeEl) continue;
        _projVec.copy(entry.anchorPos).project(camera);
        if (_projVec.z < -1 || _projVec.z > 1) {
          setMapBadgeVisible(entry, false);
          continue;
        }
        const mx = (_projVec.x * 0.5 + 0.5) * viewW;
        const my = (-_projVec.y * 0.5 + 0.5) * viewH;
        if (mx < -40 || mx > viewW + 40 || my < -40 || my > viewH + 40) {
          setMapBadgeVisible(entry, false);
          continue;
        }
        setMapBadgeVisible(entry, true);
        if (Math.abs(mx - entry.lastMapX) > 0.04 || Math.abs(my - entry.lastMapY) > 0.04) {
          entry.lastMapX = mx;
          entry.lastMapY = my;
          entry.mapBadgeEl.style.transform = `translate3d(${mx.toFixed(2)}px, ${my.toFixed(2)}px, 0)`;
        }
        continue;
      }

      setMapBadgeVisible(entry, false);

      if (!entry.isOpen) {
        setDomVisible(entry, false);
        continue;
      }

      let dist = 0;
      let anchorX = 0;
      let anchorY = 0;
      let minX = 0;
      let maxX = 0;
      let minY = 0;
      let maxY = 0;

      if (entry.anchorPts && entry.anchorPts.length > 0) {
        // Multi-pole snapping: find best visible pole in range for this lift
        let bestIdx = -1;
        let bestPoleScore = Infinity;
        let bestDist = Infinity;
        let bestSx = 0;
        let bestSy = 0;
        const targetIdx = entry.preferredPoleIdx >= 0 ? entry.preferredPoleIdx : entry.activePoleIdx;

        for (let i = 0; i < entry.anchorPts.length; i++) {
          const p = entry.anchorPts[i];
          const pDist = _camVec.distanceTo(p);
          if (pDist > entry.maxDistance) continue;
          _projVec.copy(p).project(camera);
          if (_projVec.z < -1 || _projVec.z > 1) continue;
          const sx = (_projVec.x * 0.5 + 0.5) * viewW;
          const sy = (-_projVec.y * 0.5 + 0.5) * viewH;
          if (sx < 24 || sx > viewW - 24 || sy < 76 || sy > viewH - 24) continue;

          const pScore =
            pDist * 1.4 +
            Math.hypot(sx - halfW, sy - halfH) * 0.015 +
            (i === entry.preferredPoleIdx ? -1000 : i === targetIdx ? -5.5 : 0);
          if (pScore < bestPoleScore) {
            bestPoleScore = pScore;
            bestIdx = i;
            bestDist = pDist;
            bestSx = sx;
            bestSy = sy;
          }
        }
        entry.preferredPoleIdx = -1;

        if (bestIdx < 0) {
          entry.hasPos = false;
          entry.slotIdx = -1;
          entry.activePoleIdx = -1;
          setDomVisible(entry, false);
          continue;
        }

        const poleVec = entry.anchorPts[bestIdx];
        if (entry.activePoleIdx !== bestIdx) {
          entry.activePoleIdx = bestIdx;
          entry.hasPos = false;
          entry.slotIdx = -1;
        }
        entry.anchorPos.copy(poleVec);
        dist = bestDist;
        anchorX = bestSx;
        anchorY = bestSy;

        const baseWorld = entry.poleData?.[bestIdx]?.base;
        if (baseWorld) {
          _poleBaseVec.copy(baseWorld).project(camera);
        } else {
          _poleBaseVec.set(poleVec.x, poleVec.y - 1.2, poleVec.z).project(camera);
        }
        const baseX = (_poleBaseVec.x * 0.5 + 0.5) * viewW;
        const baseY = (-_poleBaseVec.y * 0.5 + 0.5) * viewH;
        minX = Math.min(anchorX, baseX) - 16;
        maxX = Math.max(anchorX, baseX) + 16;
        minY = Math.min(anchorY - 12, baseY) - 10;
        maxY = Math.max(anchorY, baseY) + 12;
      } else {
        dist = _camVec.distanceTo(entry.anchorPos);
        if (dist > entry.maxDistance) {
          entry.hasPos = false;
          entry.slotIdx = -1;
          setDomVisible(entry, false);
          continue;
        }

        _projVec.copy(entry.anchorPos).project(camera);
        if (_projVec.z < -1 || _projVec.z > 1) {
          setDomVisible(entry, false);
          continue;
        }

        anchorX = (_projVec.x * 0.5 + 0.5) * viewW;
        anchorY = (-_projVec.y * 0.5 + 0.5) * viewH;

        // Skip if anchor itself is far outside screen
        if (anchorX < -120 || anchorX > viewW + 120 || anchorY < -120 || anchorY > viewH + 120) {
          setDomVisible(entry, false);
          continue;
        }

        // Compute projected bounding box of house + adjacent elevator avoidPts
        minX = anchorX - 18;
        maxX = anchorX + 18;
        minY = anchorY - 14;
        maxY = anchorY + 14;
        const pts = entry.avoidPts;
        for (let i = 0; i < pts.length; i++) {
          _projVec.copy(pts[i]).project(camera);
          if (_projVec.z >= -1 && _projVec.z <= 1) {
            const sx = (_projVec.x * 0.5 + 0.5) * viewW;
            const sy = (-_projVec.y * 0.5 + 0.5) * viewH;
            if (sx < minX) minX = sx;
            if (sx > maxX) maxX = sx;
            if (sy < minY) minY = sy;
            if (sy > maxY) maxY = sy;
          }
        }
      }

      const bR = entry.radius;
      const avoidBox = { minX, maxX, minY, maxY };
      const clearR = bR + (entry.variant === 'lift' ? 12 : 24);
      const midX = (minX + maxX) * 0.5;
      const midY = (minY + maxY) * 0.5;

      // Candidate positions cleanly outside the building/pole AABB
      _candidates[0].x = midX;
      _candidates[0].y = minY - clearR - 14; // Directly above
      _candidates[1].x = maxX + clearR;
      _candidates[1].y = minY - bR * 0.65; // Upper-right
      _candidates[2].x = minX - clearR;
      _candidates[2].y = minY - bR * 0.65; // Upper-left
      _candidates[3].x = maxX + clearR + 14;
      _candidates[3].y = midY - bR * 0.15; // Right
      _candidates[4].x = minX - clearR - 14;
      _candidates[4].y = midY - bR * 0.15; // Left
      _candidates[5].x = maxX + clearR;
      _candidates[5].y = minY - clearR - 26; // High upper-right
      _candidates[6].x = minX - clearR;
      _candidates[6].y = minY - clearR - 26; // High upper-left
      _candidates[7].x = midX + (midX < halfW ? bR * 1.4 : -bR * 1.4);
      _candidates[7].y = minY - clearR - 36; // Top offset away from edge
      _candidates[8].x = maxX + clearR;
      _candidates[8].y = maxY + clearR; // Lower-right fallback
      _candidates[9].x = minX - clearR;
      _candidates[9].y = maxY + clearR; // Lower-left fallback

      let bestX = _candidates[0].x;
      let bestY = _candidates[0].y;
      let bestSlot = 0;
      let bestScore = Infinity;
      for (let i = 0; i < _candidates.length; i++) {
        const res = scoreCandidate(
          _candidates[i].x,
          _candidates[i].y,
          bR,
          avoidBox,
          anchorX,
          anchorY,
          viewW,
          viewH,
          entry.slotIdx === i,
          _placedPool,
          placedCount
        );
        if (res.score < bestScore) {
          bestScore = res.score;
          bestX = res.x;
          bestY = res.y;
          bestSlot = i;
        }
      }
      entry.slotIdx = bestSlot;

      // Lock anchor 1:1 to projected 3D house/pole; smooth only the relative offset for weighted motion
      const targetOffX = bestX - anchorX;
      const targetOffY = bestY - anchorY;
      if (!entry.hasPos) {
        entry.offX = targetOffX;
        entry.offY = targetOffY;
        entry.hasPos = true;
      } else {
        entry.offX += (targetOffX - entry.offX) * smooth;
        entry.offY += (targetOffY - entry.offY) * smooth;
      }
      entry.curX = anchorX + entry.offX;
      entry.curY = anchorY + entry.offY;

      if (placedCount < _placedPool.length) {
        _placedPool[placedCount].x = entry.curX;
        _placedPool[placedCount].y = entry.curY;
        _placedPool[placedCount].r = bR;
        placedCount++;
      }

      setDomVisible(entry, true);

      // Subpixel-smooth bubble transform (no Math.round stepping; badge is locked in the same SVG)
      if (
        Math.abs(entry.curX - entry.lastRenderX) > 0.04 ||
        Math.abs(entry.curY - entry.lastRenderY) > 0.04
      ) {
        entry.lastRenderX = entry.curX;
        entry.lastRenderY = entry.curY;
        entry.el.style.transform = `translate3d(${entry.curX.toFixed(2)}px, ${entry.curY.toFixed(2)}px, 0)`;
      }

      // Compute perimeter intersection from bubble center to 3D building anchor
      const dx = anchorX - entry.curX;
      const dy = anchorY - entry.curY;
      const edgePt = intersectRayWithPolygon(0, 0, dx, dy, entry.polyLocalPts);
      const sx1 = entry.curX + edgePt.x;
      const sy1 = entry.curY + edgePt.y;

      if (
        Math.abs(sx1 - entry.lastStemX1) > 0.05 ||
        Math.abs(sy1 - entry.lastStemY1) > 0.05 ||
        Math.abs(anchorX - entry.lastAnchorX) > 0.05 ||
        Math.abs(anchorY - entry.lastAnchorY) > 0.05
      ) {
        entry.lastStemX1 = sx1;
        entry.lastStemY1 = sy1;
        entry.lastAnchorX = anchorX;
        entry.lastAnchorY = anchorY;
        entry.stemLine.setAttribute('x1', sx1.toFixed(2));
        entry.stemLine.setAttribute('y1', sy1.toFixed(2));
        entry.stemLine.setAttribute('x2', anchorX.toFixed(2));
        entry.stemLine.setAttribute('y2', anchorY.toFixed(2));
        entry.stemDot.setAttribute('cx', anchorX.toFixed(2));
        entry.stemDot.setAttribute('cy', anchorY.toFixed(2));
      }

      // Fade opacity gently only near the outer 12% of maxDistance
      const distAlpha = dist > entry.maxDistance * 0.88
        ? Math.max(0.18, 1 - (dist - entry.maxDistance * 0.88) / (entry.maxDistance * 0.12))
        : 1;
      const alphaStr = distAlpha.toFixed(2);
      if (entry.el.style.opacity !== alphaStr) {
        entry.el.style.opacity = alphaStr;
        entry.stemGroup.style.opacity = alphaStr;
      }
    }
  }

  /**
   * Picks dismissed buildings (exact 3D ray-vs-OBB with screen-space fallback) or dismissed lift poles (exact 3D ray-vs-segment hit).
   */
  function pickBuildingAtClientXY(clientX, clientY, camera, maxPx = 42) {
    if (!enabled) return null;
    const viewW = window.innerWidth;
    const viewH = window.innerHeight;
    _pickNdc.set((clientX / viewW) * 2 - 1, -(clientY / viewH) * 2 + 1);
    _pickRaycaster.setFromCamera(_pickNdc, camera);

    const ro = _pickRaycaster.ray.origin;
    const rd = _pickRaycaster.ray.direction;

    let bestRayId = null;
    let bestRayPoleIdx = -1;
    let bestRayDist = Infinity;

    let bestScreenId = null;
    let bestScreenPoleIdx = -1;
    let bestScreenDist = maxPx;

    for (const entry of bubbles.values()) {
      if (entry.isOpen) continue;

      if (entry.poleData && entry.poleData.length > 0) {
        for (let i = 0; i < entry.poleData.length; i++) {
          const pole = entry.poleData[i];
          if (camera.position.distanceTo(pole.top) > entry.maxDistance) continue;
          const segs = pole.segments;
          for (let s = 0; s < segs.length; s++) {
            const seg = segs[s];
            const distSq = _pickRaycaster.ray.distanceSqToSegment(
              seg.a,
              seg.b,
              _segPtRay,
              _segPtSeg
            );
            if (distSq <= seg.r * seg.r) {
              const hitDist = camera.position.distanceTo(_segPtRay);
              if (hitDist < bestRayDist) {
                bestRayDist = hitDist;
                bestRayId = entry.id;
                bestRayPoleIdx = i;
              }
            }
          }
        }
      } else if (entry.anchorPts && entry.anchorPts.length > 0) {
        for (let i = 0; i < entry.anchorPts.length; i++) {
          const p = entry.anchorPts[i];
          if (camera.position.distanceTo(p) > entry.maxDistance) continue;
          _projVec.copy(p).project(camera);
          if (_projVec.z < -1 || _projVec.z > 1) continue;
          const tx = (_projVec.x * 0.5 + 0.5) * viewW;
          const ty = (-_projVec.y * 0.5 + 0.5) * viewH;

          _poleBaseVec.set(p.x, p.y - 1.2, p.z).project(camera);
          const bx = (_poleBaseVec.x * 0.5 + 0.5) * viewW;
          const by = (-_poleBaseVec.y * 0.5 + 0.5) * viewH;

          const d = pointToSegmentDist(clientX, clientY, tx, ty, bx, by);
          if (d < bestScreenDist) {
            bestScreenDist = d;
            bestScreenId = entry.id;
            bestScreenPoleIdx = i;
          }
        }
      } else {
        if (camera.position.distanceTo(entry.anchorPos) > entry.maxDistance) continue;

        const hv = entry.hitVolume;
        if (hv) {
          const ox = ro.x - hv.px;
          const oy = ro.y - hv.py;
          const oz = ro.z - hv.pz;
          _localRay.origin.set(
            ox * hv.cosYaw - oz * hv.sinYaw,
            oy,
            ox * hv.sinYaw + oz * hv.cosYaw
          );
          _localRay.direction.set(
            rd.x * hv.cosYaw - rd.z * hv.sinYaw,
            rd.y,
            rd.x * hv.sinYaw + rd.z * hv.cosYaw
          );
          for (let b = 0; b < hv.boxes.length; b++) {
            if (_localRay.intersectBox(hv.boxes[b], _boxHitPt)) {
              const hitDist = _localRay.origin.distanceTo(_boxHitPt);
              if (hitDist < bestRayDist) {
                bestRayDist = hitDist;
                bestRayId = entry.id;
                bestRayPoleIdx = -1;
              }
            }
          }
        }

        _projVec.copy(entry.anchorPos).project(camera);
        if (_projVec.z < -1 || _projVec.z > 1) continue;

        const anchorX = (_projVec.x * 0.5 + 0.5) * viewW;
        const anchorY = (-_projVec.y * 0.5 + 0.5) * viewH;
        const d = Math.hypot(clientX - anchorX, clientY - anchorY);
        if (d < bestScreenDist) {
          bestScreenDist = d;
          bestScreenId = entry.id;
          bestScreenPoleIdx = -1;
        }
      }
    }

    if (bestRayId !== null) {
      const hitEntry = bubbles.get(bestRayId);
      if (hitEntry && bestRayPoleIdx >= 0) hitEntry.preferredPoleIdx = bestRayPoleIdx;
      return bestRayId;
    }
    if (bestScreenId !== null) {
      const hitEntry = bubbles.get(bestScreenId);
      if (hitEntry && bestScreenPoleIdx >= 0) hitEntry.preferredPoleIdx = bestScreenPoleIdx;
    }
    return bestScreenId;
  }

  function refreshLocalizedLabels() {
    for (const entry of bubbles.values()) {
      const nextName = resolveLocalizedText(entry.nameMap, currentLocale, fallbackLocale);
      entry.name = nextName;
      updateBubbleTitleSvg(entry.titleText, nextName, entry.isLift, entry.bCenter, entry.bRadius);
      entry.moreGroup.setAttribute('aria-label', `${nextName}: More`);
      if (entry.mapBadgeEl) {
        entry.mapBadgeEl.setAttribute('aria-label', nextName);
      }
    }
    if (activeModalId !== null) {
      openModal(activeModalId);
    }
  }

  function setLocale(nextLocale) {
    if (!nextLocale || typeof nextLocale !== 'string' || nextLocale === currentLocale) return;
    currentLocale = nextLocale;
    refreshLocalizedLabels();
  }

  function setDefaultLocale(nextDefaultLocale) {
    if (!nextDefaultLocale || typeof nextDefaultLocale !== 'string') return;
    fallbackLocale = nextDefaultLocale;
    refreshLocalizedLabels();
  }

  function getBubbleState(id) {
    const entry = bubbles.get(id);
    if (!entry) return null;
    return {
      id: entry.id,
      type: entry.type,
      name: entry.name,
      variant: entry.variant,
      badges: [...entry.badges],
      isOpen: entry.isOpen,
      visible: entry.visible,
      mapBadgeVisible: entry.mapBadgeVisible,
      activePoleIdx: entry.activePoleIdx,
      screenX: entry.curX,
      screenY: entry.curY,
      anchorX: entry.lastAnchorX,
      anchorY: entry.lastAnchorY,
    };
  }

  function list() {
    return Array.from(bubbles.keys()).map((id) => getBubbleState(id));
  }

  function unregisterBubble(id) {
    const entry = bubbles.get(id);
    if (!entry) return false;
    if (activeModalId === id) closeModal();
    entry.el.remove();
    entry.stemGroup.remove();
    if (entry.mapBadgeEl) entry.mapBadgeEl.remove();
    bubbles.delete(id);
    return true;
  }

  function clearAll() {
    for (const id of Array.from(bubbles.keys())) {
      unregisterBubble(id);
    }
  }

  return {
    registerBubble,
    unregisterBubble,
    clearAll,
    setOnBubbleContextMenu: (fn) => {
      bubbleContextMenuHandler = typeof fn === 'function' ? fn : null;
    },
    open,
    dismiss,
    openModal,
    closeModal,
    isModalOpen: () => activeModalId !== null,
    setOnModalChange: (fn) => {
      modalChangeHandler = typeof fn === 'function' ? fn : null;
    },
    setLocale,
    getLocale: () => currentLocale,
    setDefaultLocale,
    setEnabled,
    isEnabled: () => enabled,
    update,
    pickBuildingAtClientXY,
    getBubbleState,
    list,
  };
}
