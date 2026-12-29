# Trostian — AGENTS.md

Real-time Three.js WebGL diorama of Mount Trostian (Slavsko, Ukraine) with Python/GIS asset preprocessing, hosted on GitHub Pages (`base: './'`) for both desktop and constrained mobile devices.

## Commands

- **Dev server:** `cd web && npm run dev` (`predev` runs `validate-configs` + `chunk-trees`)
- **Production build:** `cd web && npm run build` (`prebuild` runs `validate-configs` + `chunk-trees`, outputs `web/dist/`)
- **Extension isolation check:** `cd web && npm run check-extensions` (run after `npm run build` when touching extensions or core seams)
- **Deploy (GitHub Pages):** `cd web && npm run deploy` (manual `gh-pages` CLI deploy to `gh-pages` branch)
- **Rebuild terrain & stage into `web/`:** `.venv/bin/python build_terrain.py --resort Trostian` (uses `config/Trostian/` + location-agnostic `terrain_builder/`; pass `--rebuild-sim` to also run `web/sim_builder/` + `chunk-trees`)
- **Rebuild terrain stages directly:** `.venv/bin/python terrain_builder/build.py --config config/Trostian/terrain.yaml --stages heightmaps,horizon,summer,trees`
- **Rebuild web sim assets:** `.venv/bin/python web/sim_builder/prepare_web_sim.py` (writes `web/public/assets/` terrain, lifts, ski graph, meta)
- **Rebuild trees:** `.venv/bin/python web/sim_builder/generate_tree_layers.py && cd web && npm run chunk-trees`
- **Re-apply path tree clearing after map path edits:** `cd web && npm run chunk-trees` (filters pristine `web/assets_src/trees/` against `paths__fused/routes.json`, skipping `freeride`; also runs automatically on `predev`/`prebuild`)
- **Validation & health tests:** `python3 web/test/run.py --validation` (`success` on pass) | `python3 web/test/run.py --health` (see [web/AGENTS.md](web/AGENTS.md) and [web/test/AGENTS.md](web/test/AGENTS.md); **never run `--performance` without explicit user OK**)

## Performance KPIs & Optimization

- Treat desktop and low-end mobile performance as a first-class KPI alongside feature correctness.
- Measure performance with **process-independent in-app frame metrics**, not wall-clock FPS or OS CPU/GPU %:
  - **CPU:** per-frame JS work (`performance.now()` over update + render, split by subsystem where hot).
  - **GPU:** frame GPU time via `EXT_disjoint_timer_query_webgl2` (when supported) + `renderer.info.render` (`calls`, `triangles`) and `renderer.info.memory` (`geometries`, `textures`).
  - **Culling:** `web/src/culling.js` visible vs. culled counts.
- Avoid per-frame heap allocations (`new THREE.Vector3()`, temp arrays/objects) inside `requestAnimationFrame` loops; reuse scratch objects, instanced meshes, and existing `isMobile` quality/budget paths.
- Keep asset payloads lean for static GitHub Pages delivery and verify `cd web && npm run build` after web changes.

## Maintainability & Resort Authenticity

- **Preserve real resort quirks and details:** The app reflects long iterative work modeling Mount Trostian's real details (chairlift + `12-та станція` mid-station, active/broken/ghost T-bars, spring & snow bridge, landmarks, mountain dog, sleighers, pedestrians, tower climber, seasonal/time-of-day modes). Optimize *how* they run; never drop or dumb down resort details/behaviors unless explicitly asked.
- **Stop code rot:** Actively remove dead/unused code and redundant work in areas you touch. Do not expand large monoliths (`web/src/skiers.js` ~6.5k LOC, `main.js` / `lifts.js` ~2k LOC each) indiscriminately—extract focused, readable helpers/modules when adding non-trivial logic.
- **Core vs. Extensions boundary:** Core code/assets live in `web/src/*.js` and `web/public/assets/*`; lazy-loaded exclusive-mode extensions live in `web/src/extensions/<id>/` and `web/public/assets/extensions/<id>/` (registered via dynamic `import()` in `web/src/extensions/registry.js`). Read [web/src/extensions/README.md](web/src/extensions/README.md) before touching extensions.

## Collaboration & Escalation

- **Clarify early (planning):** For non-trivial or ambiguous requests, do a quick context pass and ask focused clarifying questions (intent, trade-offs, resort details) before deep exploration or code edits—unless told to proceed autonomously.
- **Exhaust local sources (execution):** Once aligned, thoroughly check the codebase, GIS/asset files, git history, and available tools before asking for facts already in the repo or claiming you are blocked.
- **Escalate cleanly:** Hand off specific manual tests, unexpected trade-off decisions, missing external data, or tasks stuck after 2–3 attempts / excessive complexity. Always ask before adding npm/Python dependencies or making broad out-of-scope refactors.
- **Visual/3D verification & rapid iteration:** Default to handing visual, camera, and feel tweaks back to the user right after `npm run build` (skip heavy simulations and browser runs unless explicitly requested or diagnosing a complex/multi-fix visual bug). Note: the built-in browser subagent has no `page.evaluate` access to `window.__TROSTIAN_SIM__`.

## Coordinate System (`config/<resort>/terrain.yaml` / `terrain_builder/` / `web/sim_builder/`)

- **GIS CRS:** `EPSG:32634` (UTM Zone 34N, meters); ROI center `xc, yc = [676125.0, 5414857.5]` from `terrain_builder/data/processed/dtm_3m.tif`.
- **Three.js units:** `UNIT_PER_M = 0.1` (1 unit = 10 m), `Z_REF_M = 630.0` (`Y = 0` at 630 m a.s.l.).
- **Transform:** `x = (easting_m - xc) * 0.1`, `y = (elevation_m - 630.0) * 0.1`, `z = -(northing_m - yc) * 0.1`.

## Project Quirks & Reference Data

- Lift `id: 7` (`"Мультиліфт 2"`, type `rope_tow`) is modeled as the **Південний baby lift** (`isBabyLift`) in `web/src/lifts.js` and `web/src/skiers.js`.
- Extracted Google My Maps route/lift data (50 Trostian features, CRS, URLs, and folder metadata) lives in `web/assets_src/mymaps/trostian_routes.json` and `trostian_routes.geojson` — read on demand rather than duplicating in context.
- Raw/processed GIS data in `terrain_builder/data/` and test logs in `web/test/logs/` are gitignored.
