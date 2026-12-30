/**
 * Zero-runtime JSDoc contract definitions for the Trostian exclusive-mode extension framework.
 *
 * Extensions live under `web/src/extensions/<id>/` (with optional lazy runtime assets under
 * `web/public/assets/extensions/<id>/`) and are registered in `web/src/extensions/registry.js`
 * using metadata + dynamic `() => import('./<id>/index.js')` thunks only.
 */

/**
 * Core HUD element keys that an extension may declaratively hide via `uiPolicy.hide`.
 * @typedef {'dof'|'speed'|'mode-slider'|'time-slider'|'follow-pill'|'menu'|'mode-follow'|'menu-dog'|'menu-medic'|'menu-season'|'info-bubbles'} ExtensionHideableUiKey
 */

/**
 * Optional replacement behavior/icon for the HUD `#dof-toggle-btn` circle button.
 * Snapshotted and restored verbatim by `hud.js` when the extension unmounts.
 * @typedef {Object} ExtensionDofButtonOverride
 * @property {string} ariaLabel
 * @property {string} title
 * @property {string} iconSvg
 * @property {() => void} onClick
 */

/**
 * Declarative HUD visibility policy applied on mount and fully reversed on unmount.
 * @typedef {Object} ExtensionUiPolicy
 * @property {ExtensionHideableUiKey[]} [hide]
 * @property {boolean} [keepDofInMap]
 * @property {ExtensionDofButtonOverride|null} [dofButtonOverride]
 */

/**
 * Optional item rendered inside `#menu-dropdown` by the currently active extension.
 * Automatically cleared when the extension unmounts.
 * @typedef {Object} ExtensionMenuAction
 * @property {string} id
 * @property {string} label
 * @property {string} [iconSvg]
 * @property {() => void} onClick
 */

/**
 * Optional item contributed to the 3D terrain right-click context menu (`#ctx-menu`).
 * @typedef {Object} ExtensionContextMenuEntry
 * @property {string} id
 * @property {string} label
 * @property {Record<string, any>} [payload]
 * @property {(info: { season: string, hitPoint: import('three').Vector3|null, simInitialized: boolean }) => boolean} [when]
 */

/**
 * Metadata entry stored in `web/src/extensions/registry.js`.
 * Must NEVER statically import implementation code from an extension folder.
 * @typedef {Object} ExtensionManifest
 * @property {string} id
 * @property {string} label
 * @property {string[]} [urlParams] URL query aliases (in addition to `?ext=<id>`), e.g. `['editor']`.
 * @property {boolean} [bootSkipSim] Skip loading `ski_graph.json` when booted directly into this extension.
 * @property {boolean} [bootSkipHouses] Skip building merged static houses when booted directly into this extension.
 * @property {boolean} [syncUrl] Whether to sync URL search params on activate/deactivate (default `true`).
 * @property {{ label: string, iconSvg: string }|null} [menu] Optional entry inside the `More Options` dropdown.
 * @property {ExtensionContextMenuEntry[]} [contextMenuEntries] Optional 3D right-click menu entries.
 * @property {(opts: { params: URLSearchParams, loaderEl: HTMLElement|null }) => Promise<object|null>} [beforeBoot]
 *   Optional async hook run before scene boot when matched from URL. Returning `null` cancels boot activation.
 * @property {() => Promise<{ createExtension: (ctx: ExtensionContext) => ExtensionInstance }>} load
 */

/**
 * Optional `OrbitControls` overrides applied when `cameraOwnership === 'core'`.
 * @typedef {Object} ExtensionControlsOverride
 * @property {boolean} [enablePan]
 * @property {number} [minDistance]
 */

/**
 * Active extension instance returned by `createExtension(ctx)`.
 * At most one extension instance is active at any time.
 * @typedef {Object} ExtensionInstance
 * @property {string} [id]
 * @property {'core'|'extension'} [cameraOwnership] Default `'core'`. Use `'extension'` for full camera takeover.
 * @property {'running'|'static'} [simMode] Default `'running'`. Use `'static'` to pause/hide skiers, dog, medics.
 * @property {ExtensionControlsOverride|null} [controlsOverride]
 * @property {string[]} [disallowedViewModes] View mode keys blocked while this extension is active (e.g. `['follow']`).
 * @property {boolean} [blocksCoreShortcuts] Ignore global core keyboard shortcuts (`1-9`, `M`, `Esc`) while active.
 * @property {boolean|((isMapMode: boolean) => boolean)} [handlesContextMenu] Suppress core right-click menus when true.
 * @property {boolean} [handlesCanvasClick] Suppress core canvas hover/click-to-follow/open-bubble when true.
 * @property {boolean} [preventMapIdleSleep] Keep rendering continuously in map mode while active.
 * @property {ExtensionUiPolicy|null} [uiPolicy]
 * @property {(ctx: ExtensionContext, payload?: object) => Promise<void>|void} mount
 * @property {() => boolean} [canUnmount] Return `false` to cancel deactivation (e.g. unsaved changes prompt).
 * @property {() => Promise<void>|void} [unmount] Dispose all Three.js resources, DOM nodes, and listeners.
 * @property {(payload?: object) => Promise<void>|void} [onReactivate] Called if activated again while already active.
 * @property {(dt: number, simTimeSec: number, now: number) => void} [onFrame]
 * @property {(stepDt: number, simTimeSec: number) => void} [onBeforeSimStep]
 * @property {(dt: number, simTimeSec: number) => void} [onCameraUpdate]
 * @property {(outFocus: import('three').Vector3, outOpts: { halfSizeOverride: number|null }) => boolean} [getShadowFocus]
 * @property {(renderCtx: { renderer: import('three').WebGLRenderer, scene: import('three').Scene, camera: import('three').PerspectiveCamera, dt: number, defaultRender: (opts?: { disableDof?: boolean }) => void }) => void} [onRender]
 * @property {(mapActive: boolean) => void} [onMapModeChange]
 * @property {(tod: object, hours: number) => void} [onTimeOfDayChange]
 * @property {(snowMix: number, seasonProgress: number) => void} [onSeasonVisualsChange]
 * @property {() => void} [onResize]
 * @property {() => boolean} [isModalOpen]
 * @property {() => Record<string, string|null>|null} [getUrlParams]
 */

/**
 * Facade passed to extensions via `createExtension(ctx)` and `mount(ctx, payload)`.
 * @typedef {Object} ExtensionContext
 * @property {import('three').Scene} scene
 * @property {import('three').PerspectiveCamera} camera
 * @property {import('three').WebGLRenderer} renderer
 * @property {HTMLCanvasElement} domElement
 * @property {boolean} isMobile
 * @property {{
 *   sampleY: (x: number, z: number) => number,
 *   sampleNormal: (x: number, z: number, outVec: import('three').Vector3) => import('three').Vector3,
 *   bounds: { widthU: number, heightU: number, zMinU: number, zMaxU: number },
 *   getVisibleMeshes: () => import('three').Object3D[],
 *   ctrl: object,
 * }} terrain
 * @property {{
 *   landmarksData: object,
 *   liftsData: object[],
 *   housesConfig: object,
 *   infoBubblesConfig: object,
 *   mapRoutesData: object,
 *   meta: object,
 *   getLiftsCtrl: () => object,
 *   rebuildLifts: (opts?: { housesById?: Map<string, object> }) => object,
 *   landmarksCtrl: object,
 *   infoBubbles: object,
 *   shadowCtrl: object,
 *   forestCtrl: object,
 *   viewCuller: object,
 *   resolvedHouses: { activeHouses: object[], allHouses: object[], byId: Map<string, object> },
 *   refreshInfoBubbles: (customHousesById?: Map<string, object>|null) => void,
 *   setStaticHousesVisible: (visible: boolean) => void,
 * }} world
 * @property {{
 *   isInitialized: () => boolean,
 *   ensureInitialized: () => Promise<void>,
 *   setPaused: (paused: boolean) => void,
 *   isPaused: () => boolean,
 *   setVisible: (visible: boolean) => void,
 *   getSkiersCtrl: () => object|null,
 *   getDogCtrl: () => object|null,
 *   getMedicsCtrl: () => object|null,
 *   getTrailsCtrl: () => object|null,
 *   getSprayCtrl: () => object|null,
 *   getTimeScale: () => number,
 *   setTimeScale: (scale: number) => void,
 * }} sim
 * @property {{
 *   controls: object,
 *   mountCam: object,
 *   isMapMode: () => boolean,
 *   exitMapMode: (opts?: { keepOverlayForFade?: boolean }) => void,
 *   exitFlyMode: () => void,
 *   selectViewMode: (mode: string, westVariant?: string) => Promise<void>,
 *   returnToMountView: (force?: boolean, opts?: { fromMap?: boolean }) => void,
 *   focusOnWorldPos: (x: number, y: number, z: number, dist?: number) => void,
 *   followPosition: (targetPos: import('three').Vector3, dt: number, opts?: { yOffset?: number, minGroundClearance?: number, rate?: number }) => void,
 *   setGizmoDragging: (dragging: boolean) => void,
 *   syncControlsEnabled: () => void,
 *   getCameraPose: () => { position: [number, number, number], quaternion: [number, number, number, number], fov: number },
 *   setCameraPose: (pose: { position?: number[], quaternion?: number[], fov?: number }) => void,
 * }} cameraCtrl
 * @property {{
 *   getTimeOfDay: () => number,
 *   getLastTod: () => object,
 *   setTimeOfDay: (hours: number, opts?: { immediateBake?: boolean, skipForestBake?: boolean }) => void,
 *   getSeason: () => string,
 *   getSeasonProgress: () => number,
 *   getSnowMix: () => number,
 *   getWeather: () => string,
 *   setWeather: (weather: string) => void,
 *   setWeatherWind: (wind: { x: number, z: number, fallScale?: number } | null) => void,
 *   getGraphicsQuality: () => string,
 *   setGraphicsQuality: (quality: 'low'|'normal'|'high') => void,
 *   wakeMapRender: () => void,
 * }} environment
 * @property {object} hud
 * @property {{
 *   root: HTMLElement|null,
 *   topBarSlot: HTMLElement|null,
 *   createTouchJoysticks: (options?: import('../touchJoysticks.js').TouchJoysticksOptions) => import('../touchJoysticks.js').TouchJoysticksController,
 * }} ui
 * @property {{ url: (name: string) => string, extensionUrl: (extId: string, relPath: string) => string }} assets
 * @property {{ sync: () => void }} url
 * @property {(opts?: { force?: boolean, restoreUrl?: boolean }) => Promise<boolean>} exit
 */

export {};
