import { computeHouseAvoidPts, computeHouseHitBoxes } from './housesConfig.js';

const ALLOWED_HTML_TAGS = new Set([
  'P',
  'BR',
  'STRONG',
  'B',
  'EM',
  'I',
  'U',
  'S',
  'SMALL',
  'SPAN',
  'DIV',
  'H1',
  'H2',
  'H3',
  'H4',
  'UL',
  'OL',
  'LI',
  'A',
  'IMG',
  'FIGURE',
  'FIGCAPTION',
  'BLOCKQUOTE',
  'HR',
  'CODE',
]);

const ALLOWED_SAFE_ATTRS = new Set(['alt', 'title', 'width', 'height', 'loading', 'class']);
const SAFE_URL_PROTOCOLS = new Set(['http:', 'https:', 'mailto:', 'tel:']);

function isSafeUrl(rawUrl, allowMailTel = true) {
  if (typeof rawUrl !== 'string') return false;
  const trimmed = rawUrl.trim();
  if (!trimmed) return false;
  try {
    const parsed = new URL(trimmed, 'https://trostian.local');
    if (allowMailTel) return SAFE_URL_PROTOCOLS.has(parsed.protocol);
    return parsed.protocol === 'http:' || parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

/**
 * Resolves a localized value from a `{ uk: "...", en: "..." }` map or plain string.
 */
export function resolveLocalizedText(value, locale = 'uk', fallbackLocale = 'uk') {
  if (typeof value === 'string') return value;
  if (!value || typeof value !== 'object') return '';

  const candidates = [];
  if (locale) {
    candidates.push(locale);
    const base = String(locale).split('-')[0];
    if (base && base !== locale) candidates.push(base);
  }
  if (fallbackLocale) {
    candidates.push(fallbackLocale);
    const base = String(fallbackLocale).split('-')[0];
    if (base && base !== fallbackLocale) candidates.push(base);
  }
  candidates.push('uk', 'en');

  for (const key of candidates) {
    if (typeof value[key] === 'string' && value[key].length > 0) {
      return value[key];
    }
  }
  for (const key of Object.keys(value)) {
    if (typeof value[key] === 'string') return value[key];
  }
  return '';
}

/**
 * Sanitizes configured bubble HTML into a safe DOM DocumentFragment using an inert DOMParser.
 */
export function sanitizeBubbleHtml(html) {
  const frag = document.createDocumentFragment();
  if (!html || typeof html !== 'string') return frag;

  const doc = new DOMParser().parseFromString(html, 'text/html');

  function cloneSafeNode(node) {
    if (node.nodeType === Node.TEXT_NODE) {
      return document.createTextNode(node.textContent || '');
    }
    if (node.nodeType !== Node.ELEMENT_NODE) {
      return null;
    }

    const tag = node.tagName.toUpperCase();
    if (!ALLOWED_HTML_TAGS.has(tag)) {
      if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IFRAME' || tag === 'OBJECT' || tag === 'EMBED') {
        return null;
      }
      const wrapper = document.createDocumentFragment();
      for (const child of node.childNodes) {
        const cloned = cloneSafeNode(child);
        if (cloned) wrapper.appendChild(cloned);
      }
      return wrapper;
    }

    const el = document.createElement(tag.toLowerCase());
    for (const attr of node.attributes) {
      const attrName = attr.name.toLowerCase();
      if (attrName.startsWith('on') || attrName === 'style') continue;
      if (attrName === 'href' && tag === 'A') {
        if (isSafeUrl(attr.value, true)) {
          el.setAttribute('href', attr.value.trim());
        }
      } else if (attrName === 'src' && tag === 'IMG') {
        if (isSafeUrl(attr.value, false)) {
          el.setAttribute('src', attr.value.trim());
        }
      } else if (ALLOWED_SAFE_ATTRS.has(attrName)) {
        el.setAttribute(attrName, attr.value);
      }
    }

    if (tag === 'A') {
      if (!el.hasAttribute('href')) el.setAttribute('href', '#');
      el.setAttribute('target', '_blank');
      el.setAttribute('rel', 'noopener noreferrer');
    } else if (tag === 'IMG') {
      if (!el.hasAttribute('src')) return null;
      if (!el.hasAttribute('loading')) el.setAttribute('loading', 'lazy');
      el.setAttribute('referrerpolicy', 'no-referrer');
    }

    for (const child of node.childNodes) {
      const cloned = cloneSafeNode(child);
      if (cloned) el.appendChild(cloned);
    }
    return el;
  }

  for (const child of doc.body.childNodes) {
    const cloned = cloneSafeNode(child);
    if (cloned) frag.appendChild(cloned);
  }
  return frag;
}

export function hashStringSeed(str) {
  let h = 2166136261;
  const s = String(str || '');
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) || 17;
}

function applyOffsets(pos, heightOffset = 0, anchorOffset = null) {
  const dx = Array.isArray(anchorOffset) ? Number(anchorOffset[0]) || 0 : 0;
  const dy = (Array.isArray(anchorOffset) ? Number(anchorOffset[1]) || 0 : 0) + (Number(heightOffset) || 0);
  const dz = Array.isArray(anchorOffset) ? Number(anchorOffset[2]) || 0 : 0;
  return [pos[0] + dx, pos[1] + dy, pos[2] + dz];
}

function resolveObjectTarget(bubble, landmarksData, sampleTerrainY) {
  if (bubble.objectId === 'radio_tower' && landmarksData?.radio_tower?.pos) {
    const rt = landmarksData.radio_tower;
    const [tx, ty, tz] = rt.pos;
    const h = rt.height_u || 5.0;
    const r = rt.base_half_u || 0.34;
    return {
      anchorPos: applyOffsets([tx, ty + h * 0.72, tz], bubble.heightOffset, bubble.anchorOffset),
      avoidPts: [
        [tx - r, ty, tz - r],
        [tx + r, ty, tz + r],
        [tx, ty + h + 0.3, tz],
      ],
    };
  }

  if (bubble.objectId === 'mid_station' && (landmarksData?.mid_station?.platform_pos || landmarksData?.mid_station?.board_pos)) {
    const ms = landmarksData.mid_station;
    const p = ms.platform_pos || ms.board_pos;
    const py = typeof sampleTerrainY === 'function' ? sampleTerrainY(p[0], p[2]) : p[1];
    return {
      anchorPos: applyOffsets([p[0], py + 0.65, p[2]], bubble.heightOffset, bubble.anchorOffset),
      avoidPts: [[p[0], py, p[2]], [p[0], py + 0.6, p[2]]],
    };
  }

  if (bubble.objectId === 'bridge' && landmarksData?.bridge?.p0 && landmarksData?.bridge?.p1) {
    const { p0, p1 } = landmarksData.bridge;
    const mx = (p0[0] + p1[0]) * 0.5;
    const my = Math.max(p0[1], p1[1]);
    const mz = (p0[2] + p1[2]) * 0.5;
    return {
      anchorPos: applyOffsets([mx, my + 0.5, mz], bubble.heightOffset, bubble.anchorOffset),
      avoidPts: [p0, p1],
    };
  }

  if (bubble.objectId === 'arhangelskiy_monument' && landmarksData?.arhangelskiy_monument?.pos) {
    const mon = landmarksData.arhangelskiy_monument;
    const p = mon.pos;
    const py = typeof sampleTerrainY === 'function' ? sampleTerrainY(p[0], p[2]) : p[1];
    const h = mon.height_u || 0.47;
    return {
      anchorPos: applyOffsets([p[0], py + h * 0.92, p[2]], bubble.heightOffset, bubble.anchorOffset),
      avoidPts: [
        [p[0], py, p[2]],
        [p[0], py + h + 0.15, p[2]],
      ],
    };
  }

  if (Array.isArray(bubble.pos) && bubble.pos.length >= 2) {
    const x = Number(bubble.pos[0]) || 0;
    const z = Number(bubble.pos[1]) || 0;
    const y = typeof sampleTerrainY === 'function' ? sampleTerrainY(x, z) : 0;
    return {
      anchorPos: applyOffsets([x, y + 0.6, z], bubble.heightOffset, bubble.anchorOffset),
      avoidPts: [[x, y, z]],
    };
  }

  return null;
}

/**
 * Registers all configured info bubbles from `info_bubbles.json`.
 */
export function registerConfiguredBubbles({
  infoBubbles,
  bubblesConfig,
  housesById,
  landmarksData,
  liftsData,
  liftsCtrl,
  sampleTerrainY,
}) {
  if (!infoBubbles || !bubblesConfig) return;

  if (bubblesConfig.defaultLocale && typeof infoBubbles.setDefaultLocale === 'function') {
    infoBubbles.setDefaultLocale(bubblesConfig.defaultLocale);
  }

  const list = Array.isArray(bubblesConfig.bubbles) ? bubblesConfig.bubbles : [];
  for (const b of list) {
    if (!b || b.disabled) continue;

    const seed = Number.isInteger(b.seed) ? b.seed : hashStringSeed(b.id);
    const initiallyOpen = b.initiallyOpen !== undefined ? Boolean(b.initiallyOpen) : true;

    if (b.type === 'house') {
      const house = housesById?.get(b.houseId);
      if (!house || house.disabled) continue;
      const [hx, hy, hz] = house.pos;
      const hh = house.height + 0.25;
      const anchorPos = applyOffsets([hx, hy + hh * 0.85, hz], b.heightOffset, b.anchorOffset);
      const avoidPts = computeHouseAvoidPts(house, b.avoidLiftIds, liftsData);
      const hitVolume = computeHouseHitBoxes(house);

      infoBubbles.registerBubble({
        id: b.id,
        type: 'house',
        name: b.name,
        description: b.description,
        anchorPos,
        avoidPts,
        hitVolume,
        badges: Array.isArray(b.badges) ? b.badges : [],
        showInMapMode: b.showInMapMode !== undefined ? Boolean(b.showInMapMode) : true,
        initiallyOpen,
        maxDistance: b.maxDistance ?? 86,
        seed,
      });
    } else if (b.type === 'lift') {
      const poles = liftsCtrl?.liftPolesById?.get(b.liftId);
      if (!poles || poles.length === 0) continue;

      infoBubbles.registerBubble({
        id: b.id,
        type: 'lift',
        name: b.name,
        description: b.description,
        poleData: poles,
        badges: [],
        showInMapMode: b.showInMapMode !== undefined ? Boolean(b.showInMapMode) : false,
        initiallyOpen,
        maxDistance: b.maxDistance ?? 28,
        seed,
      });
    } else if (b.type === 'object') {
      const target = resolveObjectTarget(b, landmarksData, sampleTerrainY);
      if (!target) continue;

      infoBubbles.registerBubble({
        id: b.id,
        type: 'object',
        name: b.name,
        description: b.description,
        anchorPos: target.anchorPos,
        avoidPts: target.avoidPts,
        badges: [],
        showInMapMode: b.showInMapMode !== undefined ? Boolean(b.showInMapMode) : false,
        initiallyOpen,
        maxDistance: b.maxDistance ?? 96,
        seed,
      });
    }
  }
}
