// EPSG:32634 (UTM Zone 34N) ROI origin matching prepare_web_sim.py
const UTM_ORIGIN_E_M = 676125.0;
const UTM_ORIGIN_N_M = 5414857.5;
const M_PER_UNIT = 10.0;

// WGS84 ellipsoid constants & UTM Zone 34N central meridian
const WGS84_A = 6378137.0;
const WGS84_F = 1 / 298.257223563;
const WGS84_E2 = WGS84_F * (2 - WGS84_F);
const WGS84_EP2 = WGS84_E2 / (1 - WGS84_E2);
const UTM_K0 = 0.9996;
const UTM_FALSE_EASTING = 500000.0;
const UTM_ZONE34_LON0_RAD = (21.0 * Math.PI) / 180.0;

/**
 * Converts Three.js world (x, z) to WGS84 decimal degrees { lat, lon } via EPSG:32634.
 */
export function worldXZToLatLon(x, z) {
  const easting = UTM_ORIGIN_E_M + x * M_PER_UNIT;
  const northing = UTM_ORIGIN_N_M - z * M_PER_UNIT;

  const xm = easting - UTM_FALSE_EASTING;
  const ym = northing;

  const m = ym / UTM_K0;
  const e2 = WGS84_E2;
  const e4 = e2 * e2;
  const e6 = e4 * e2;
  const mu = m / (WGS84_A * (1 - e2 / 4 - (3 * e4) / 64 - (5 * e6) / 256));

  const sqrt1MinusE2 = Math.sqrt(1 - e2);
  const e1 = (1 - sqrt1MinusE2) / (1 + sqrt1MinusE2);
  const e1_2 = e1 * e1;
  const e1_3 = e1_2 * e1;
  const e1_4 = e1_2 * e1_2;

  const phi1 =
    mu +
    ((3 * e1) / 2 - (27 * e1_3) / 32) * Math.sin(2 * mu) +
    ((21 * e1_2) / 16 - (55 * e1_4) / 32) * Math.sin(4 * mu) +
    ((151 * e1_3) / 96) * Math.sin(6 * mu) +
    ((1097 * e1_4) / 512) * Math.sin(8 * mu);

  const sinPhi1 = Math.sin(phi1);
  const cosPhi1 = Math.cos(phi1);
  const tanPhi1 = Math.tan(phi1);

  const n1 = WGS84_A / Math.sqrt(1 - e2 * sinPhi1 * sinPhi1);
  const t1 = tanPhi1 * tanPhi1;
  const c1 = WGS84_EP2 * cosPhi1 * cosPhi1;
  const r1 = (WGS84_A * (1 - e2)) / Math.pow(1 - e2 * sinPhi1 * sinPhi1, 1.5);
  const d = xm / (n1 * UTM_K0);
  const d2 = d * d;
  const d3 = d2 * d;
  const d4 = d2 * d2;
  const d5 = d4 * d;
  const d6 = d4 * d2;

  const latRad =
    phi1 -
    ((n1 * tanPhi1) / r1) *
      (d2 / 2 -
        ((5 + 3 * t1 + 10 * c1 - 4 * c1 * c1 - 9 * WGS84_EP2) * d4) / 24 +
        ((61 + 90 * t1 + 298 * c1 + 45 * t1 * t1 - 252 * WGS84_EP2 - 3 * c1 * c1) * d6) / 720);

  const lonRad =
    UTM_ZONE34_LON0_RAD +
    (d -
      ((1 + 2 * t1 + c1) * d3) / 6 +
      ((5 - 2 * c1 + 28 * t1 - 3 * c1 * c1 + 8 * WGS84_EP2 + 24 * t1 * t1) * d5) / 120) /
      cosPhi1;

  return {
    lat: (latRad * 180) / Math.PI,
    lon: (lonRad * 180) / Math.PI,
  };
}

const MAP_SHARE_KEYS = ['map_mode', 'mx', 'mz', 'md', 'ma'];
const VIEW_SHARE_KEYS = ['mode', 'west', 'cx', 'cy', 'cz', 'tx', 'ty', 'tz', 'yaw', 'pitch'];
const VALID_VIEW_MODES = new Set(['mount', 'top', 'seat', 'center', 'north', 'west', 'fly', 'orbit']);
const VALID_WEST_VARIANTS = new Set(['high', 'mid', 'low']);

/**
 * Builds a shareable site URL locked into Map Mode at the given world XZ, distance, and azimuth.
 */
export function buildShareMapUrl({ x, z, dist, azimDeg }, baseHref = window.location.href) {
  const url = new URL(baseHref);
  for (const k of VIEW_SHARE_KEYS) url.searchParams.delete(k);
  url.searchParams.set('map_mode', '1');
  url.searchParams.set('mx', x.toFixed(1));
  url.searchParams.set('mz', z.toFixed(1));
  url.searchParams.set('md', dist.toFixed(1));
  url.searchParams.set('ma', azimDeg.toFixed(1));
  return url.toString();
}

/**
 * Builds a shareable site URL capturing the current 3D view mode, camera position, and orientation.
 */
export function buildShareViewUrl(state, baseHref = window.location.href) {
  const url = new URL(baseHref);
  for (const k of MAP_SHARE_KEYS) url.searchParams.delete(k);
  for (const k of VIEW_SHARE_KEYS) url.searchParams.delete(k);

  const mode = VALID_VIEW_MODES.has(state?.mode) ? state.mode : 'mount';
  url.searchParams.set('mode', mode);
  url.searchParams.set('cx', state.cx.toFixed(2));
  url.searchParams.set('cy', state.cy.toFixed(2));
  url.searchParams.set('cz', state.cz.toFixed(2));

  if (mode === 'fly') {
    url.searchParams.set('yaw', state.yaw.toFixed(2));
    url.searchParams.set('pitch', state.pitch.toFixed(2));
  } else {
    if (Number.isFinite(state.tx) && Number.isFinite(state.ty) && Number.isFinite(state.tz)) {
      url.searchParams.set('tx', state.tx.toFixed(2));
      url.searchParams.set('ty', state.ty.toFixed(2));
      url.searchParams.set('tz', state.tz.toFixed(2));
    }
    if (mode === 'west' && VALID_WEST_VARIANTS.has(state.west)) {
      url.searchParams.set('west', state.west);
    }
  }
  return url.toString();
}

function parseFiniteParam(searchParams, key) {
  const raw = searchParams.get(key);
  if (!raw) return null;
  const n = Number(raw);
  return Number.isFinite(n) ? n : null;
}

/**
 * Parses shared 3D view mode, camera position, and target/angles from URL searchParams.
 */
export function parseViewShareParams(searchParams) {
  if (!searchParams) return null;
  const mode = searchParams.get('mode');
  if (!mode || !VALID_VIEW_MODES.has(mode)) return null;

  const cx = parseFiniteParam(searchParams, 'cx');
  const cy = parseFiniteParam(searchParams, 'cy');
  const cz = parseFiniteParam(searchParams, 'cz');
  if (cx === null || cy === null || cz === null) return null;

  if (mode === 'fly') {
    const yawDeg = parseFiniteParam(searchParams, 'yaw');
    const pitchDeg = parseFiniteParam(searchParams, 'pitch');
    if (yawDeg === null || pitchDeg === null) return null;
    return {
      mode,
      cx,
      cy,
      cz,
      yaw: (yawDeg * Math.PI) / 180,
      pitch: (pitchDeg * Math.PI) / 180,
    };
  }

  if (mode === 'mount') {
    const tx = parseFiniteParam(searchParams, 'tx');
    const ty = parseFiniteParam(searchParams, 'ty');
    const tz = parseFiniteParam(searchParams, 'tz');
    if (tx !== null && ty !== null && tz !== null) {
      return { mode, cx, cy, cz, tx, ty, tz };
    }
    return { mode, cx, cy, cz };
  }

  const tx = parseFiniteParam(searchParams, 'tx');
  const ty = parseFiniteParam(searchParams, 'ty');
  const tz = parseFiniteParam(searchParams, 'tz');
  if (tx === null || ty === null || tz === null) return null;
  const westRaw = searchParams.get('west');
  const west = VALID_WEST_VARIANTS.has(westRaw) ? westRaw : 'high';
  return { mode, west, cx, cy, cz, tx, ty, tz };
}

/**
 * Parses shared map coordinates/zoom/rotation from URL searchParams.
 */
export function parseMapShareParams(searchParams) {
  if (!searchParams) return null;
  const rawMx = searchParams.get('mx');
  const rawMz = searchParams.get('mz');
  const rawMd = searchParams.get('md');
  const rawMa = searchParams.get('ma');
  if (!rawMx || !rawMz || !rawMd || !rawMa) return null;
  const mx = Number(rawMx);
  const mz = Number(rawMz);
  const md = Number(rawMd);
  const ma = Number(rawMa);
  if (!Number.isFinite(mx) || !Number.isFinite(mz) || !Number.isFinite(md) || !Number.isFinite(ma)) {
    return null;
  }
  return {
    x: mx,
    z: mz,
    dist: md,
    azimRad: (ma * Math.PI) / 180,
  };
}

/**
 * Builds a Google Maps 3D satellite-layer URL matching coordinates, camera distance, and rotation.
 */
export function buildGoogleMapsSatelliteUrl({ x, z, dist, compassDeg }) {
  const { lat, lon } = worldXZToLatLon(x, z);
  const altM = Math.max(80, Math.round(dist * M_PER_UNIT));
  const headingDeg = (((-compassDeg) % 360) + 360) % 360;
  return `https://www.google.com/maps/@${lat.toFixed(6)},${lon.toFixed(6)},${altM}a,35y,${headingDeg.toFixed(1)}h,1t/data=!3m1!1e3`;
}

export async function copyTextToClipboard(text) {
  try {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below when Clipboard API is blocked
  }
  try {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    ta.style.pointerEvents = 'none';
    document.body.appendChild(ta);
    ta.select();
    const ok = document.execCommand('copy');
    ta.remove();
    return ok;
  } catch {
    return false;
  }
}

/**
 * Controller for the Map Mode right-click context menu (Share link + Open in Google Maps).
 */
export function createMapContextMenu({ menuEl, shareBtn, gmapsBtn, getMapState, onCopyShareUrl }) {
  if (!menuEl || !shareBtn || !gmapsBtn) {
    return {
      openAt: () => {},
      close: () => {},
      isOpen: () => false,
    };
  }

  const shareStatusEl = shareBtn.querySelector('.map-ctx-share-status');
  let pendingWorldPt = null;
  let closeTimer = 0;

  function close() {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
    }
    menuEl.classList.remove('is-open');
    shareBtn.classList.remove('is-copied');
    if (shareStatusEl) shareStatusEl.textContent = '';
    pendingWorldPt = null;
  }

  function openAt(clientX, clientY, worldPt) {
    if (closeTimer) {
      window.clearTimeout(closeTimer);
      closeTimer = 0;
    }
    shareBtn.classList.remove('is-copied');
    if (shareStatusEl) shareStatusEl.textContent = '';

    const state = getMapState();
    pendingWorldPt = worldPt ? { x: worldPt.x, z: worldPt.z } : { x: state.x, z: state.z };

    menuEl.classList.add('is-open');
    const menuW = Math.max(menuEl.offsetWidth || 200, 196);
    const menuH = Math.max(menuEl.offsetHeight || 88, 84);
    const left = Math.min(clientX, window.innerWidth - menuW - 8);
    const top = Math.min(clientY, window.innerHeight - menuH - 8);
    menuEl.style.left = `${Math.max(8, left)}px`;
    menuEl.style.top = `${Math.max(8, top)}px`;
  }

  function getActiveCoords() {
    const state = getMapState();
    return {
      x: pendingWorldPt ? pendingWorldPt.x : state.x,
      z: pendingWorldPt ? pendingWorldPt.z : state.z,
      dist: state.dist,
      azimDeg: state.azimDeg,
      compassDeg: state.compassDeg,
    };
  }

  shareBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
  shareBtn.addEventListener('click', async (e) => {
    e.stopPropagation();
    const url = buildShareMapUrl(getActiveCoords());
    await copyTextToClipboard(url);
    onCopyShareUrl?.(url);
    shareBtn.classList.add('is-copied');
    if (shareStatusEl) shareStatusEl.textContent = 'Copied';
    if (closeTimer) window.clearTimeout(closeTimer);
    closeTimer = window.setTimeout(() => {
      closeTimer = 0;
      close();
    }, 650);
  });

  gmapsBtn.addEventListener('pointerdown', (e) => e.stopPropagation());
  gmapsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const url = buildGoogleMapsSatelliteUrl(getActiveCoords());
    close();
    gmapsBtn.blur();
    window.open(url, '_blank', 'noopener,noreferrer');
  });

  window.addEventListener('pointerdown', (e) => {
    if (menuEl.classList.contains('is-open') && !menuEl.contains(e.target)) {
      close();
    }
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && menuEl.classList.contains('is-open')) {
      close();
    }
  });

  return {
    openAt,
    close,
    isOpen: () => menuEl.classList.contains('is-open'),
  };
}
