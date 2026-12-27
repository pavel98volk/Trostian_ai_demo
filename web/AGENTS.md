# `web/` — AGENTS.md

Mount Trostian Three.js WebGL simulator (`src/`), runtime assets (`public/assets/`), Trostian-specific Python sim builders (`sim_builder/`), shared schemas (`schemas/`), build scripts (`scripts/`), and standardized tests (`test/`).

## Commands

- **Dev server:** `npm run dev` (runs `validate-configs` + `chunk-trees` first)
- **Production build:** `npm run build` (runs `validate-configs` + `chunk-trees` + Vite build to `dist/`)
- **Config validation only:** `npm run validate-configs`
- **Validation suite:** `python3 test/run.py --validation` (must print `success`)
- **Health report:** `python3 test/run.py --health`
- **Deploy (GitHub Pages):** `npm run deploy` (manual `gh-pages` CLI deploy to `gh-pages` branch)

## Testing Rules

- **Always run validation** (`python3 test/run.py --validation`) after changing configs, schemas, or asset JSONs, and verify `npm run build` after web changes.
- **Performance tests require explicit user approval:** Do NOT run `python3 test/run.py --performance --confirm-perf` or `node test/performance/run.mjs` until the user explicitly gives the OK (so they can close other apps for reproducible measurements).
- See [test/AGENTS.md](test/AGENTS.md) for `run.py` flags, `--gpu integrated|discrete|both`, `--commit` worktrees, and log locations (`web/test/logs/`).

## Schemas & Assets

- `schemas/` (`configs.manifest.json`, `houses.schema.json`, `info_bubbles.schema.json`) is the shared runtime/build/validation source of truth — keep it in `web/schemas/`.
- `assets_src/mymaps/` holds curated Google My Maps routes (tracked in git).
- `assets_src/trees/manual_tree_edits.json` is hand-maintained (never overwritten by `build_terrain.py`).
- `sim_builder/` contains Trostian-specific Python asset prep scripts consuming `terrain_builder/data/`.
