import { createEditableHousesManager } from './editableHouses.js';

const INFO_ICON_SVG = `
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="9" />
    <line x1="12" y1="11" x2="12" y2="16" />
    <circle cx="12" cy="7.5" r="0.7" fill="currentColor" stroke="none" />
  </svg>
`;

/**
 * Mountable Trostian Editor Extension (`houses` & `popups` sub-editors).
 *
 * Supports:
 * - Live mount/unmount without reloading the diorama
 * - Live in-place switching between `houses` and `popups` (Quill stays lazy sub-split)
 * - Clean cold-boot from `?editor`, `?editor=houses`, or `?editor=popups`
 * - Reversible HUD policy (hides sim-only controls, swaps aperture icon for instructions)
 */
export function createExtension(ctx) {
  let kind = null;
  let editableHouses = null;
  let subEditor = null;
  let chooserActive = false;
  let chooserAbort = null;
  let disposed = false;

  const refreshBubblesForEditable = () => {
    if (!editableHouses || disposed) return;
    ctx.world.refreshInfoBubbles(editableHouses.getResolvedByIdMap());
  };

  function createFreshEditableHouses() {
    if (editableHouses) {
      editableHouses.dispose();
      editableHouses = null;
    }
    editableHouses = createEditableHousesManager({
      housesConfig: ctx.world.housesConfig,
      sampleTerrainY: ctx.terrain.sampleY,
      shadowCtrl: ctx.world.shadowCtrl,
    });
    editableHouses.setSnowVisible(ctx.environment.getSnowMix() > 0.35);
    const tod = ctx.environment.getLastTod();
    if (tod) {
      editableHouses.setNightGlow(tod.windowEmissive, tod.hours);
    }
    ctx.scene.add(editableHouses.group);
    refreshBubblesForEditable();
  }

  async function pickKindWithChooser() {
    chooserActive = true;
    const ctrl = new AbortController();
    chooserAbort = ctrl;
    try {
      const { showEditorChooser } = await import('./editorChooser.js');
      if (disposed || ctrl.signal.aborted) return null;
      return await showEditorChooser({ allowCancel: true, signal: ctrl.signal });
    } finally {
      if (chooserAbort === ctrl) chooserAbort = null;
      chooserActive = false;
    }
  }

  async function mountSubEditor(targetKind) {
    if (disposed || !editableHouses) return;
    if (subEditor) {
      subEditor.dispose?.();
      subEditor = null;
    }
    ctx.cameraCtrl.setGizmoDragging(false);

    const nextKind = targetKind === 'popups' ? 'popups' : 'houses';
    kind = nextKind;
    ctx.url.sync();

    if (nextKind === 'houses') {
      const { initHouseEditor } = await import('./houseEditor.js');
      if (disposed || !editableHouses || kind !== nextKind) return;
      subEditor = initHouseEditor({
        scene: ctx.scene,
        camera: ctx.camera,
        renderer: ctx.renderer,
        terrainCtrl: ctx.terrain.ctrl,
        editableHouses,
        liftsData: ctx.world.liftsData,
        getLiftsCtrl: ctx.world.getLiftsCtrl,
        rebuildLifts: () =>
          ctx.world.rebuildLifts({ housesById: editableHouses.getResolvedByIdMap() }),
        sampleTerrainY: ctx.terrain.sampleY,
        hud: ctx.hud,
        focusOnWorldPos: ctx.cameraCtrl.focusOnWorldPos,
        setGizmoDragging: ctx.cameraCtrl.setGizmoDragging,
        isMapMode: ctx.cameraCtrl.isMapMode,
        isExternalModalOpen: () => ctx.world.infoBubbles.isModalOpen(),
        onSwitchEditor: handleSwitchEditor,
        onExit: () => ctx.exit(),
        onHousesChanged: () => {
          ctx.environment.wakeMapRender();
          refreshBubblesForEditable();
        },
      });
    } else {
      const { initPopupEditor } = await import('./popupEditor.js');
      if (disposed || !editableHouses || kind !== nextKind) return;
      subEditor = initPopupEditor({
        camera: ctx.camera,
        renderer: ctx.renderer,
        terrainCtrl: ctx.terrain.ctrl,
        editableHouses,
        infoBubbles: ctx.world.infoBubbles,
        infoBubblesConfig: ctx.world.infoBubblesConfig,
        landmarksData: ctx.world.landmarksData,
        liftsData: ctx.world.liftsData,
        liftsCtrl: ctx.world.getLiftsCtrl(),
        sampleTerrainY: ctx.terrain.sampleY,
        hud: ctx.hud,
        isExternalModalOpen: () => false,
        onSwitchEditor: handleSwitchEditor,
        onExit: () => ctx.exit(),
      });
    }
  }

  async function handleSwitchEditor() {
    if (disposed) return;
    if (
      subEditor?.isDirty?.() &&
      !window.confirm('Switch editor? Any unexported changes will be lost.')
    ) {
      return;
    }

    if (subEditor) {
      subEditor.dispose?.();
      subEditor = null;
    }
    ctx.cameraCtrl.setGizmoDragging(false);
    kind = null;

    const nextKind = await pickKindWithChooser();
    if (disposed) return;

    if (!nextKind) {
      await ctx.exit({ force: true });
      return;
    }

    // Rebuild fresh editableHouses so confirmed "unexported changes will be lost" matches reality
    createFreshEditableHouses();
    await mountSubEditor(nextKind);
    if (!disposed && ctx.cameraCtrl.isMapMode()) {
      subEditor?.onMapModeChange?.(true);
    }
  }

  return {
    id: 'editor',
    cameraOwnership: 'core',
    simMode: 'static',
    controlsOverride: { enablePan: true, minDistance: 2.0 },
    disallowedViewModes: ['follow'],
    blocksCoreShortcuts: false,
    handlesContextMenu: true,
    handlesCanvasClick: false,
    preventMapIdleSleep: true,
    uiPolicy: {
      hide: ['speed', 'mode-follow', 'menu-dog', 'menu-medic'],
      keepDofInMap: true,
      dofButtonOverride: {
        ariaLabel: 'Editor Instructions',
        title: 'Editor Instructions',
        iconSvg: INFO_ICON_SVG,
        onClick: () => subEditor?.toggleInstructions?.(),
      },
    },

    async mount(mountCtx, payload = {}) {
      disposed = false;
      let chosenKind =
        payload?.kind === 'houses' || payload?.kind === 'popups' ? payload.kind : null;

      if (!chosenKind) {
        chosenKind = await pickKindWithChooser();
        if (disposed) return;
        if (!chosenKind) {
          await mountCtx.exit({ force: true });
          return;
        }
      }

      mountCtx.world.setStaticHousesVisible(false);
      createFreshEditableHouses();
      await mountSubEditor(chosenKind);
      if (!disposed && mountCtx.cameraCtrl.isMapMode()) {
        subEditor?.onMapModeChange?.(true);
      }
    },

    canUnmount() {
      if (subEditor?.isDirty?.()) {
        return window.confirm('Exit editor? Any unexported changes will be lost.');
      }
      return true;
    },

    unmount() {
      disposed = true;
      if (chooserAbort) {
        chooserAbort.abort();
        chooserAbort = null;
      }
      chooserActive = false;

      if (subEditor) {
        subEditor.dispose?.();
        subEditor = null;
      }
      ctx.cameraCtrl.setGizmoDragging(false);

      if (editableHouses) {
        editableHouses.dispose();
        editableHouses = null;
      }

      ctx.world.setStaticHousesVisible(true);
      ctx.world.refreshInfoBubbles(null);
      kind = null;
    },

    isModalOpen: () => chooserActive || Boolean(subEditor?.isModalOpen?.()),
    onMapModeChange: (mapActive) => subEditor?.onMapModeChange?.(mapActive),
    onTimeOfDayChange: (tod) => editableHouses?.setNightGlow(tod.windowEmissive, tod.hours),
    onSeasonVisualsChange: (snowMix) => editableHouses?.setSnowVisible(snowMix > 0.35),
    getUrlParams: () => (kind ? { editor: kind } : null),
  };
}
