# Trostian Extension Framework — Guide & Contract

In-repo **mutually exclusive mode extensions** that lazy-load via Vite code-splitting on demand, mount and unmount cleanly in-place without losing the loaded 3D scene, and add **zero baseline bundle/runtime overhead** when inactive.

## Core vs. Extensions Layout

| Kind | Source Code & CSS | Runtime Static Assets | Loaded When |
|---|---|---|---|
| **Core diorama** | `web/src/*.js`, `web/src/styles.css` | `web/public/assets/*` | Initial page load |
| **Extension `<id>`** | `web/src/extensions/<id>/` | `web/public/assets/extensions/<id>/` | Only when activated (menu, right-click, URL) |

Framework files (part of core):
- `registry.js` — Lightweight static manifest array + URL matcher. **Zero static imports from `./<id>/`.**
- `host.js` — Exclusive-mode FSM (`activate`, `deactivate`, serialized transitions, error rollback, fast-path getters).
- `types.js` — Zero-runtime JSDoc `@typedef` contract for `ExtensionManifest`, `ExtensionInstance`, and `ExtensionContext`.

## Adding a New Extension (3 Steps)

1. **Create `web/src/extensions/<id>/index.js`** exporting `createExtension(ctx)` returning an `ExtensionInstance`.
   - Split logic across multiple `.js`/`.css` files inside `web/src/extensions/<id>/` as needed; Vite fuses them into lazy chunk(s) automatically (and keeps inner dynamic `import()` calls sub-split, like Quill inside `editor`).
   - Put any extension-only GLBs/textures/audio under `web/public/assets/extensions/<id>/` and fetch them inside `mount()` using `ctx.assets.extensionUrl('<id>', 'file.ext')`.
2. **Add 1 manifest entry to `web/src/extensions/registry.js`** using `load: () => import('./<id>/index.js')`.
   - Use `menu` to appear in the `More Options` dropdown.
   - Use `contextMenuEntries` to appear in the 3D terrain right-click `#ctx-menu`.
   - Use `urlParams` (in addition to canonical `?ext=<id>`) for deep-links like `?fpv` or `?skier`.
3. **Verify isolation:**
   ```bash
   cd web && npm run build && npm run check-extensions
   ```

## `ExtensionInstance` Lifecycle & Hooks

| Property / Hook | Default | Purpose |
|---|---|---|
| `cameraOwnership` | `'core'` | `'extension'` disables OrbitControls/mountCam and delegates camera to `onCameraUpdate(dt, simTimeSec)`. |
| `simMode` | `'running'` | `'static'` pauses & hides skiers/dog/medics while keeping landmarks & lifts ticking. |
| `controlsOverride` | `null` | `{ enablePan, minDistance }` when `cameraOwnership === 'core'`. |
| `disallowedViewModes` | `[]` | Block core view modes (e.g. `['follow']`). |
| `blocksCoreShortcuts` | `false` | Suppress core `1-9`, `M`, `Esc` hotkeys while active. |
| `handlesContextMenu` | `false` | Boolean or `(isMapMode) => boolean` to suppress core right-click menus. |
| `handlesCanvasClick` | `false` | Suppress core canvas hover cursor & click-to-follow/open-bubble. |
| `preventMapIdleSleep` | `false` | Disable map idle sleep while active. |
| `uiPolicy` | `null` | `{ hide: [...], keepDofInMap, dofButtonOverride: { ariaLabel, title, iconSvg, onClick } }`. Automatically reversed on unmount. |
| `mount(ctx, payload)` | required | Initialize extension state, DOM UI (in `ctx.ui.topBarSlot` / `ctx.ui.root`), meshes, listeners. |
| `canUnmount()` | `() => true` | Return `false` to cancel exit (e.g. unsaved changes confirmation). |
| `unmount()` | optional | Dispose **all** geometries, materials, DOM nodes, timers, and listeners. |
| `onBeforeSimStep(stepDt, simTimeSec)` | optional | Runs per simulation substep when sim is running. |
| `onFrame(dt, simTimeSec, now)` | optional | Runs once per rendered frame. |
| `onCameraUpdate(dt, simTimeSec)` | optional | Runs when `cameraOwnership === 'extension'`. |
| `getShadowFocus(outFocus, outOpts)` | optional | Return `true` to steer dynamic shadow frustum; mutate `outFocus` and optional `outOpts.halfSizeOverride`. |
| `onRender(renderCtx)` | optional | Override rendering (`{ renderer, scene, camera, dt, defaultRender }`). Call `renderCtx.defaultRender()` to wrap normal DoF/scene pass. |
| `onMapModeChange(mapActive)` | optional | React to map mode toggling. |
| `onTimeOfDayChange(tod, hours)` | optional | React to lighting/time-of-day updates. |
| `onSeasonVisualsChange(snowMix, progress)` | optional | React to winter/summer transition updates. |
| `onResize()` | optional | React to viewport resize. |
| `isModalOpen()` | optional | Return `true` to block core controls/shortcuts while an extension modal is open. |
| `getUrlParams()` | optional | Return `{ key: value }` map to persist extension sub-state in URL via `ctx.url.sync()`. |

### `uiPolicy.hide` Keys
`'dof'`, `'speed'`, `'mode-slider'`, `'time-slider'`, `'follow-pill'`, `'menu'`, `'mode-follow'`, `'menu-dog'`, `'menu-medic'`, `'menu-season'`, `'info-bubbles'`.

### Key `ctx` Namespaces
See [types.js](./types.js) for the exact JSDoc contract:
`scene`, `camera`, `renderer`, `domElement`, `isMobile`, `terrain`, `world`, `sim`, `cameraCtrl` (includes `focusOnWorldPos`, `followPosition`, `getCameraPose`/`setCameraPose`), `environment`, `hud`, `ui` (`topBarSlot`, `root`, `createTouchJoysticks`), `assets` (`url`, `extensionUrl`), `url.sync()`, `exit(opts)`.

### Reusable Touch Joysticks (`ctx.ui.createTouchJoysticks`)
Behavior-agnostic mobile joystick/slider overlay implemented in `web/src/touchJoysticks.js` (also used by core free-camera mode). Supports configurable control layouts (`'stick'`, `'vertical'`, `'horizontal'`), positions (`'left'`, `'center'`, `'right'`), custom dimensions (`size` / `width` / `height` / `knobSize`), per-axis spring-to-rest options (`spring`, `springX`, `springY`, `restX`, `restY`, `restValue`), optional edge-collapse toggle (`collapsible: { side: 'left' | 'right' }`), callbacks (`onStart`, `onChange`, `onEnd`), and zero-allocation polling via `pad.values[id]`. Call `pad.destroy()` in `unmount()`.

Example twin-stick configuration:
```js
const pads = ctx.ui.createTouchJoysticks({
  bottom: 96,
  landscapeBottom: 24,
  collapsible: { side: 'left' },
  controls: [
    { id: 'left', type: 'stick', position: 'left', size: 120, springY: false, restY: -1 },
    { id: 'right', type: 'stick', position: 'right', size: 120 },
  ],
});
// In onFrame/onCameraUpdate: const { x, y } = pads.values.left;
// In unmount: pads.destroy();
```

## Zero-Overhead & Cleanup Rules

1. **Never** statically import from `./<id>/` inside `registry.js` or core files (`web/src/*.js`).
2. **Always** avoid per-frame allocations inside `onFrame`, `onBeforeSimStep`, `onCameraUpdate`, `getShadowFocus`, and `onRender` — pre-allocate scratch `THREE.Vector3` / `Matrix4` / options objects.
3. **Always** remove every event listener, DOM element, animation frame, and call `.dispose()` on geometries/materials/textures in `unmount()`.
4. Keep `main.js` untouched when adding an extension unless the core truly lacks a generic reusable hook.

## Blueprints for Planned Extensions

### 1. FPV Drone (`web/src/extensions/fpv/`)
- Manifest: `id: 'fpv'`, `urlParams: ['fpv']`, `menu: { label: 'FPV Drone', iconSvg }`, `load: () => import('./fpv/index.js')`.
- Instance: `cameraOwnership: 'extension'`, `simMode: 'running'`, `blocksCoreShortcuts: true`, `handlesContextMenu: true`, `handlesCanvasClick: true`.
- `uiPolicy: { hide: ['mode-slider', 'dof', 'speed', 'follow-pill', 'info-bubbles'] }` (keeps `time-slider` and `menu`).
- Mounts Angle/Acro mode selector inside `ctx.ui.topBarSlot`, gamepad axis config UI inside `ctx.ui.root`.
- Reads `ctx.terrain.sampleY` / `ctx.terrain.bounds`, updates drone physics & camera in `onCameraUpdate(dt)`, steers shadows via `getShadowFocus`, and optionally layers flyby/speed effects in `onRender(renderCtx)` calling `renderCtx.defaultRender()`.

### 2. Player Skier / Snowboarder (`web/src/extensions/skier/`)
- Manifest: `id: 'skier'`, `urlParams: ['skier']`, `contextMenuEntries: [{ id: 'spawn-skier', label: 'Spawn as Skier', payload: { kind: 'ski' }, when: (info) => info.season === 'winter' && Boolean(info.hitPoint) }, ...]`.
- Instance: `cameraOwnership: 'extension'`, `simMode: 'running'`, `blocksCoreShortcuts: true`, `handlesContextMenu: true`, `handlesCanvasClick: true`.
- `uiPolicy: { hide: ['mode-slider', 'dof', 'speed', 'follow-pill', 'info-bubbles'] }`.
- Mounts control switcher (keyboard/joystick/gyro) in `ctx.ui.topBarSlot` and T-bar balance gauge / touch joystick in `ctx.ui.root`.
- Reuses `ctx.cameraCtrl.followPosition(...)` for chase camera (or first-person POV). When ready to add NPC bump reactions / player-NPC collision overrides, add a single optional zero-cost `skiersCtrl.setPlayerHook(hook | null)` seam in `skiers.js` rather than bloating core.
