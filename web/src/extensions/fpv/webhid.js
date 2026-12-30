/**
 * Lightweight WebHID controller bridge for Chromium browsers.
 * Allows connecting USB HID joysticks, gamepads, and RC controllers directly
 * when the browser's Gamepad API does not enumerate them (e.g. missing buttons,
 * non-standard HID usages, or Linux HID descriptor quirks).
 *
 * Zero per-report heap allocations once a device is opened.
 */

const JOYSTICK_FILTERS = [
  { usagePage: 0x01, usage: 0x04 }, // Generic Desktop: Joystick
  { usagePage: 0x01, usage: 0x05 }, // Generic Desktop: Game Pad
  { usagePage: 0x01, usage: 0x08 }, // Generic Desktop: Multi-axis Controller
  { usagePage: 0x02 },              // Simulation Controls
];

const activeDevices = new Map(); // HIDDevice -> entry
const listeners = new Set();
let nextVirtualIndex = 100;
let hidEventsBound = false;
let hidSessionGen = 0;

export function isWebHidSupported() {
  return typeof navigator !== 'undefined' && Boolean(navigator.hid) && typeof navigator.hid.requestDevice === 'function';
}

function notifyChange() {
  for (const cb of listeners) {
    try {
      cb();
    } catch {
      // Ignore subscriber errors
    }
  }
}

export function onWebHidChange(cb) {
  if (typeof cb !== 'function') return () => {};
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function readBits(view, bitOffset, bitLength, isSigned) {
  if (bitLength <= 0 || bitLength > 32) return 0;
  let value = 0;
  const totalBits = view.byteLength * 8;
  if (bitOffset + bitLength > totalBits) return 0;

  let bitsRead = 0;
  while (bitsRead < bitLength) {
    const absBit = bitOffset + bitsRead;
    const byteIdx = absBit >> 3;
    const bitInByte = absBit & 7;
    const take = Math.min(8 - bitInByte, bitLength - bitsRead);
    const mask = (1 << take) - 1;
    const chunk = (view.getUint8(byteIdx) >> bitInByte) & mask;
    value |= chunk << bitsRead;
    bitsRead += take;
  }

  if (isSigned && bitLength < 32) {
    const signBit = 1 << (bitLength - 1);
    if (value & signBit) {
      value -= 1 << bitLength;
    }
    return value;
  }
  return isSigned ? value : value >>> 0;
}

function parseInputReports(device) {
  const reports = new Map(); // reportId -> { axes: [], buttons: [], bitOffset: 0 }
  let totalAxes = 0;
  let totalButtons = 0;

  const collections = device.collections || [];
  for (let c = 0; c < collections.length; c++) {
    const col = collections[c];
    const inReports = col?.inputReports || [];
    for (let r = 0; r < inReports.length; r++) {
      const rep = inReports[r];
      const reportId = rep.reportId || 0;
      let layout = reports.get(reportId);
      if (!layout) {
        layout = { axes: [], buttons: [], bitOffset: 0 };
        reports.set(reportId, layout);
      }

      let bitOffset = layout.bitOffset;
      const items = rep.items || [];
      for (let i = 0; i < items.length; i++) {
        const item = items[i];
        const size = item.reportSize || 0;
        const count = item.reportCount || 0;
        if (size <= 0 || count <= 0) continue;

        if (item.isConstant) {
          bitOffset += size * count;
          continue;
        }

        const usages = Array.isArray(item.usages) ? item.usages : [];
        const hasRange = Number.isFinite(item.usageMinimum);
        const logMin = Number.isFinite(item.logicalMinimum) ? item.logicalMinimum : 0;
        const maxDefault = size >= 31 ? 0x7fffffff : (1 << size) - 1;
        const logMax = Number.isFinite(item.logicalMaximum) ? item.logicalMaximum : maxDefault;
        const isSigned = logMin < 0;

        for (let k = 0; k < count; k++) {
          let usage = 0;
          if (usages.length > 0) {
            usage = usages[Math.min(k, usages.length - 1)] || 0;
          } else if (hasRange) {
            usage = item.usageMinimum + k;
          }
          const usagePage = (usage >>> 16) & 0xffff;
          const usageId = usage & 0xffff;

          const isButton = usagePage === 0x09 || size === 1;
          const isAxis =
            !isButton &&
            ((usagePage === 0x01 && usageId >= 0x30 && usageId <= 0x38) ||
              usagePage === 0x02 ||
              size >= 6);

          if (isButton) {
            layout.buttons.push({
              bitOffset,
              bitSize: size,
              idx: totalButtons++,
            });
          } else if (isAxis) {
            layout.axes.push({
              bitOffset,
              bitSize: size,
              isSigned,
              logMin,
              logMax,
              idx: totalAxes++,
            });
          }
          bitOffset += size;
        }
      }
      layout.bitOffset = bitOffset;
    }
  }

  return { reports, totalAxes, totalButtons };
}

function bindGlobalHidDisconnect() {
  if (hidEventsBound || !isWebHidSupported()) return;
  hidEventsBound = true;
  navigator.hid.addEventListener('disconnect', (e) => {
    const dev = e?.device;
    if (!dev) return;
    const entry = activeDevices.get(dev);
    if (entry) {
      try {
        dev.removeEventListener('inputreport', entry.onReport);
      } catch {
        // Ignore cleanup errors
      }
      activeDevices.delete(dev);
      notifyChange();
    }
  });
}

async function attachDevice(device, sessionGen = hidSessionGen) {
  if (!device) return null;
  if (sessionGen !== hidSessionGen) return null;
  if (activeDevices.has(device)) return activeDevices.get(device).gamepad;

  bindGlobalHidDisconnect();

  if (!device.opened) {
    await device.open();
  }
  if (sessionGen !== hidSessionGen) {
    try {
      device.close?.().catch?.(() => {});
    } catch {
      // Ignore close errors after unmount
    }
    return null;
  }

  const parsed = parseInputReports(device);
  const axisCount = Math.max(0, parsed.totalAxes);
  const btnCount = Math.max(0, parsed.totalButtons);

  const axes = new Array(axisCount).fill(0);
  const buttons = new Array(btnCount);
  for (let i = 0; i < btnCount; i++) {
    buttons[i] = { pressed: false, touched: false, value: 0 };
  }

  const vid = (device.vendorId || 0).toString(16).padStart(4, '0');
  const pid = (device.productId || 0).toString(16).padStart(4, '0');
  const id = `${device.productName || 'USB HID Controller'} (HID ${vid}:${pid})`;

  const gamepad = {
    id,
    index: nextVirtualIndex++,
    connected: true,
    mapping: '',
    axes,
    buttons,
    timestamp: performance.now(),
    source: 'webhid',
  };

  const onReport = (event) => {
    const layout = parsed.reports.get(event.reportId || 0);
    if (!layout || !event.data) return;
    const view = event.data;

    const axList = layout.axes;
    for (let i = 0; i < axList.length; i++) {
      const f = axList[i];
      const raw = readBits(view, f.bitOffset, f.bitSize, f.isSigned);
      const span = f.logMax - f.logMin;
      let norm = span > 0 ? ((raw - f.logMin) / span) * 2 - 1 : 0;
      if (norm < -1) norm = -1;
      else if (norm > 1) norm = 1;
      axes[f.idx] = norm;
    }

    const btnList = layout.buttons;
    for (let i = 0; i < btnList.length; i++) {
      const f = btnList[i];
      const raw = readBits(view, f.bitOffset, f.bitSize, false);
      const pressed = raw !== 0;
      const b = buttons[f.idx];
      b.pressed = pressed;
      b.touched = pressed;
      b.value = pressed ? 1 : 0;
    }
    gamepad.timestamp = performance.now();
  };

  device.addEventListener('inputreport', onReport);
  activeDevices.set(device, { device, gamepad, onReport });
  notifyChange();
  return gamepad;
}

/**
 * Prompts the user via browser WebHID picker to authorize a USB controller.
 * @param {{ showAll?: boolean }} opts
 */
export async function requestWebHidController({ showAll = false } = {}) {
  if (!isWebHidSupported()) return null;
  const devices = await navigator.hid.requestDevice(
    showAll ? { filters: [] } : { filters: JOYSTICK_FILTERS }
  );
  if (!Array.isArray(devices) || devices.length === 0) return null;
  return attachDevice(devices[0]);
}

/**
 * Re-opens previously authorized WebHID controllers silently.
 */
export async function restorePairedWebHidControllers() {
  if (!isWebHidSupported()) return [];
  const gen = hidSessionGen;
  try {
    const devices = await navigator.hid.getDevices();
    if (gen !== hidSessionGen) return [];
    const out = [];
    for (let i = 0; i < devices.length; i++) {
      if (gen !== hidSessionGen) break;
      try {
        const gp = await attachDevice(devices[i], gen);
        if (gp) out.push(gp);
      } catch {
        // Skip devices that fail to reopen (e.g. busy or disconnected)
      }
    }
    return out;
  } catch {
    return [];
  }
}

export function getWebHidGamepads() {
  const out = [];
  for (const entry of activeDevices.values()) {
    if (entry.gamepad && entry.gamepad.connected) {
      out.push(entry.gamepad);
    }
  }
  return out;
}

export function disposeWebHid() {
  hidSessionGen++;
  for (const entry of activeDevices.values()) {
    try {
      entry.device.removeEventListener('inputreport', entry.onReport);
      entry.device.close?.().catch?.(() => {});
    } catch {
      // Ignore cleanup errors
    }
  }
  activeDevices.clear();
  listeners.clear();
}
