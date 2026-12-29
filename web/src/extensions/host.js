import { getExtensionManifest } from './registry.js';

/**
 * Exclusive-mode extension host FSM.
 *
 * At most one extension is active at any moment. When idle (`active === null`),
 * hot-loop checks reduce to a single falsy reference read with zero allocations.
 */
export function createExtensionHost({
  getContext,
  hud,
  onBeforeActivate,
  onAfterDeactivate,
  onUrlSync,
}) {
  /** @type {{ id: string, manifest: import('./types.js').ExtensionManifest, instance: import('./types.js').ExtensionInstance } | null} */
  let active = null;
  /** @type {Promise<any> | null} */
  let busyPromise = null;

  function clearExtensionSlots() {
    const topBarSlot = hud?.getExtensionTopBarSlot?.();
    if (topBarSlot) topBarSlot.innerHTML = '';
    const uiRoot = hud?.getExtensionUiRoot?.();
    if (uiRoot) uiRoot.innerHTML = '';
  }

  function applyBodyClasses(extId, add) {
    const cls = document.body.classList;
    if (add) {
      cls.add('has-active-extension', `ext-${extId}`);
    } else {
      cls.remove('has-active-extension', `ext-${extId}`);
    }
  }

  async function deactivateInternal({ force = false, restoreUrl = true } = {}) {
    if (!active) return true;
    const prev = active;
    if (!force && prev.instance.canUnmount?.() === false) {
      return false;
    }

    active = null;
    try {
      await prev.instance.unmount?.();
    } catch (err) {
      console.error(`[ExtensionHost] Error while unmounting "${prev.id}":`, err);
    } finally {
      clearExtensionSlots();
      hud?.applyExtensionUiPolicy?.(null);
      hud?.setExtensionMenuActions?.([]);
      hud?.setActiveExtension?.(null);
      applyBodyClasses(prev.id, false);
      try {
        await onAfterDeactivate?.(prev.instance, prev.manifest, { restoreUrl });
      } catch (err) {
        console.error(`[ExtensionHost] Error in onAfterDeactivate for "${prev.id}":`, err);
      }
    }
    return true;
  }

  async function activateInternal(id, payload = {}) {
    const manifest = getExtensionManifest(id);
    if (!manifest) {
      console.warn(`[ExtensionHost] Unknown extension "${id}"`);
      return false;
    }

    if (active) {
      if (active.id === manifest.id) {
        if (typeof active.instance.onReactivate === 'function') {
          await active.instance.onReactivate(payload);
        }
        return true;
      }
      const exited = await deactivateInternal({ force: false, restoreUrl: false });
      if (!exited) return false;
    }

    let loadToastTimer = 0;
    let mod;
    try {
      loadToastTimer = window.setTimeout(() => {
        hud?.showToast?.(`Loading ${manifest.label}...`, 2500);
      }, 250);
      mod = await manifest.load();
    } catch (err) {
      console.error(`[ExtensionHost] Failed to load "${manifest.id}":`, err);
      hud?.showToast?.(`Failed to load ${manifest.label}`, 3500);
      return false;
    } finally {
      if (loadToastTimer) window.clearTimeout(loadToastTimer);
    }

    if (typeof mod?.createExtension !== 'function') {
      console.error(`[ExtensionHost] Extension "${manifest.id}" does not export createExtension(ctx)`);
      hud?.showToast?.(`Invalid extension: ${manifest.label}`, 3500);
      return false;
    }

    const baseCtx = getContext();
    const instance = mod.createExtension(baseCtx);
    if (!instance.id) instance.id = manifest.id;

    // Dedicated per-mount exit function so re-entrant ctx.exit() inside mount() never deadlocks,
    // while external extensionHost.deactivate() calls remain properly serialized.
    let inMount = true;
    const mountCtx = {
      ...baseCtx,
      exit: (opts) => (inMount && active?.instance === instance ? deactivateInternal(opts) : deactivate(opts)),
    };

    active = { id: manifest.id, manifest, instance };

    try {
      applyBodyClasses(manifest.id, true);
      hud?.applyExtensionUiPolicy?.(instance.uiPolicy || null);
      await onBeforeActivate?.(instance, manifest);
      await instance.mount(mountCtx, payload);

      // Extension may have exited or been replaced during mount() (e.g. cancelled live chooser)
      if (!active || active.instance !== instance) {
        return false;
      }

      hud?.setActiveExtension?.({ id: manifest.id, label: manifest.label });
      onUrlSync?.(manifest, instance);
      return true;
    } catch (err) {
      console.error(`[ExtensionHost] Failed to mount "${manifest.id}":`, err);
      if (active && active.instance === instance) {
        await deactivateInternal({ force: true, restoreUrl: true });
      }
      hud?.showToast?.(`Failed to start ${manifest.label}`, 3500);
      return false;
    } finally {
      inMount = false;
    }
  }

  function runSerialized(fn) {
    const next = (busyPromise ? busyPromise.catch(() => {}) : Promise.resolve()).then(fn);
    busyPromise = next.finally(() => {
      if (busyPromise === next) busyPromise = null;
    });
    return next;
  }

  function activate(id, payload = {}) {
    return runSerialized(() => activateInternal(id, payload));
  }

  function deactivate(opts = {}) {
    return runSerialized(() => deactivateInternal(opts));
  }

  return {
    activate,
    deactivate,
    getActive: () => (active ? active.instance : null),
    getActiveId: () => (active ? active.id : null),
    isActive: () => active !== null,
    isModalOpen: () => Boolean(active?.instance.isModalOpen?.()),
    blocksCoreShortcuts: () => Boolean(active?.instance.blocksCoreShortcuts),
    handlesContextMenu: (isMapMode) => {
      const h = active?.instance.handlesContextMenu;
      return typeof h === 'function' ? Boolean(h(isMapMode)) : Boolean(h);
    },
    handlesCanvasClick: () => Boolean(active?.instance.handlesCanvasClick),
    allowsViewMode: (mode) => !(active?.instance.disallowedViewModes?.includes(mode)),
    syncActiveUrl: () => {
      if (active) onUrlSync?.(active.manifest, active.instance);
    },
  };
}
