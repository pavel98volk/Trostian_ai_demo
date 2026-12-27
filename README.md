# Mount Trostian — Interactive 3D Ski Diorama

Real-time Three.js WebGL simulation of **Mount Trostian (1,232 m)** near Slavsko, Ukraine.

---

## Features

- **3 m Trostian Terrain ** GEM-15 terrain upscaled to 3 m (`terrain_hi_u16.bin`, world-space normals). Upscaling process can be used on other terrain chunks. After it was upscaled, additional fixes were applied using OpenStreetData, forestation map was extracted from both terrain and sattelite images (with optional manual additions).
- **Lifts & Landmarks:** Single-chair lift (*Динамо-Тростян*, S-bar yellow/blue/red chairs, blue/red towers, `12-та станція` mid-station, mountain spring & snow bridge), 4-leg snow-roofed T-bar stations with spinning bullwheels and trapezoidal blue П-pillars, summit huts with chimney smoke, and 50 m radio tower.
- ** Lots of trees:** Spatially chunked `base` + `extra` instanced spruce layers with procedural branch snow and semi-baked static tree shadows.
- **Live Simulation:** Skiers, snowboarders, tourists, sleighers, dynamic chair/T-bar boarding & queues, and a dog.
- **Additional quirks** Time-of-Day lighting (`06:00`–`21:00`), Macro DoF mode, lots of camera modes.

---

## Repository Structure

```text
Trostian/
├── README.md
├── GET_HEIGHTMAPS.md          # Heightmap & forest raster pipeline documentation
├── config.yaml                # Top-level Trostian terrain, surroundings, summer, tree & handoff config
├── build_terrain.py           # Top-level orchestrator calling terrain_builder/ and staging into web/
├── requirements.txt           # Python dependencies for terrain & asset scripts
├── terrain_builder/           # Location-agnostic GIS/DEM/horizon/summer/base-tree builder
│   └── data/                  # Gitignored raw OSM, processed 3 m GeoTIFFs, _tmp_build & outputs
└── web/
    ├── AGENTS.md              # Web simulator commands & testing rules
    ├── index.html             # Responsive HUD, DoF & Time-of-Day controls, camera switcher, & options menu
    ├── package.json
    ├── schemas/               # Shared runtime/build/validation config manifest & JSON schemas
    ├── assets_src/            # Hand-curated mymaps/, manual_tree_edits.json, & staged tree layers
    ├── scripts/               # Build-time tree chunker (chunk-trees.mjs) & Vite plugins
    ├── sim_builder/           # Trostian-specific Python sim asset prep scripts
    ├── public/assets/         # Runtime terrain, horizon, lift, trail, landmark, & chunked tree assets
    ├── src/                   # Three.js scene, shaders, lifts, skiers, dog, trails, & landmarks
    └── test/                  # Standardized test suite (run.py, validation, health, performance, unit)
        └── logs/              # Gitignored test run outputs
```

---

## Quick Start (Web App)

```bash
cd web
npm install
npm run dev
```

Production build:

```bash
cd web && npm run build
```

---

## Deploy to GitHub Pages

Built with `base: './'` so the minified production bundle works both at root (`/`) and on any repository subpath (such as `https://pavel98volk.github.io/Trostian_ai_demo/`):

In repository **Settings → Pages**, set **Source** to *Deploy from a branch* → `gh-pages` / `(root)`.

Deploy manually via the `gh-pages` CLI (runs `predeploy` → `npm run build` and publishes `web/dist`, including `.nojekyll`, to the `gh-pages` branch):

```bash
cd web
npm run deploy
```

---

## Regenerating Terrain & Web Assets

Python environment setup:

```bash
python3 -m venv .venv
.venv/bin/pip install -r requirements.txt
```

- **Rebuild terrain via `terrain_builder/`** and stage outputs into `web/`:
  ```bash
  .venv/bin/python build_terrain.py
  # or include Trostian sim prep + tree chunking:
  .venv/bin/python build_terrain.py --rebuild-sim
  ```
- **Rebuild web simulation assets only** (`web/public/assets/` and `web/assets_src/trees/`):
  ```bash
  .venv/bin/python web/sim_builder/prepare_web_sim.py
  .venv/bin/python web/sim_builder/generate_tree_layers.py
  cd web && npm run chunk-trees
  ```
- **Run web tests** (see [web/test/AGENTS.md](web/test/AGENTS.md)):
  ```bash
  python3 web/test/run.py --validation --equilibrium
  python3 web/test/run.py --health
  ```
- **Regenerate heightmap & forest GeoTIFFs** (`terrain_builder/data/processed/*.tif`): see [GET_HEIGHTMAPS.md](GET_HEIGHTMAPS.md).
