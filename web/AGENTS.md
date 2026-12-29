# `web/` — AGENTS.md

Mount Trostian Three.js WebGL simulator (`src/`), runtime assets (`public/assets/`), Trostian-specific Python sim builders (`sim_builder/`), shared schemas (`schemas/`), build scripts (`scripts/`), and standardized tests (`test/`).

## Commands

- **Dev server:** `npm run dev` (runs `validate-configs` + `chunk-trees` first)
- **Production build:** `npm run build` (runs `validate-configs` + `chunk-trees` + Vite build to `dist/`)
- **Config validation only:** `npm run validate-configs`
- **Extension isolation check:** `npm run check-extensions` (verifies zero static imports in `src/extensions/registry.js` and no leaked extension code in `dist/assets/index-*.js`)
- **Validation suite:** `python3 test/run.py --validation` (must print `success`)
- **Health report:** `python3 test/run.py --health`
- **Deploy (GitHub Pages):** `npm run deploy` (manual `gh-pages` CLI deploy to `gh-pages` branch)

## Core vs. Extensions

| Kind | Code & CSS | Runtime Assets | Loaded When |
|---|---|---|---|
| **Core diorama** | `src/*.js`, `src/styles.css` | `public/assets/*` | Initial page load |
| **Extension `<id>`** | `src/extensions/<id>/` | `public/assets/extensions/<id>/` | Lazy-loaded on activation only |

- Read [src/extensions/README.md](src/extensions/README.md) before creating or editing any extension.
- **Never** statically import extension implementation modules from `src/extensions/registry.js` or core `src/*.js` files — always use dynamic `() => import('./<id>/index.js')`.
- Run `npm run check-extensions` after `npm run build` whenever touching `src/extensions/` or core seams.

## Testing Rules

- **Always run validation** (`python3 test/run.py --validation`) after changing configs, schemas, or asset JSONs, and verify `npm run build` after web changes.
- **Performance tests require explicit user approval:** Do NOT run `python3 test/run.py --performance --confirm-perf` or `node test/performance/run.mjs` until the user explicitly gives the OK (so they can close other apps for reproducible measurements).
- See [test/AGENTS.md](test/AGENTS.md) for `run.py` flags, `--gpu integrated|discrete|both`, `--commit` worktrees, and log locations (`web/test/logs/`).

## Schemas & Assets

- `schemas/` (`configs.manifest.json`, `houses.schema.json`, `info_bubbles.schema.json`, `sim_config.schema.json`) is the shared runtime/build/validation source of truth — keep it in `web/schemas/`.
- `assets_src/mymaps/` holds curated Google My Maps routes (tracked in git).
- Canonical resort configs live in `config/<resort>/` (`terrain.yaml`, `tree_edits.json`, `sim.json`) and are staged into `assets_src/trees/manual_tree_edits.json` and `public/assets/sim_config.json` (both gitignored) by `build_terrain.py`.
- `sim_builder/` contains Trostian-specific Python asset prep scripts consuming `terrain_builder/data/`.
- `sim_builder/prepare_web_sim.py` writes raw OSM lifts to `terrain_builder/data/output/lifts_raw.json` (never overwrites `public/assets/lifts_sim.json` or `public/assets/houses.json`); run `sim_builder/convert_lifts.py` to convert `lifts_raw.json` → `public/assets/lifts_sim.json` (fails with exit code `2` if `lifts_sim.json` already exists unless `--force` is passed).
