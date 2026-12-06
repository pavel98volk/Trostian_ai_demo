# Mount Trostian — Interactive 3D Ski Diorama

Real-time Three.js WebGL simulation of **Mount Trostian (1,232 m)** near Slavsko, Ukraine, built from 3 m upscaled elevation data, satellite-derived spruce forests, and OpenStreetMap lift/piste geometry.

---

## Features

- **3 m Alpine Terrain & 26 × 26 km Horizon:** GEM-15 terrain upscaled to 3 m (`terrain_hi_u16.bin`, world-space normals, compacted T-bar uptracks, and the Slavsko gravel road `вулиця Августина Волошина` with waiting cars).
- **Lifts & Landmarks:** Single-chair lift (*Динамо-Тростян*, S-bar yellow/blue/red chairs, blue/red towers, `12-та станція` mid-station, mountain spring & snow bridge), 4-leg snow-roofed T-bar stations with spinning bullwheels and trapezoidal blue П-pillars, summit huts with chimney smoke, and 50 m radio tower.
- **67,000+ Snow-Dotted Spruces:** Spatially chunked `base` + `extra` instanced spruce layers with procedural branch snow and semi-baked static tree shadows.
- **Live Skier, Snowboarder & Dog Simulation:** Carving trails, dynamic chair/T-bar boarding & queues, wide-slope line selection, braking/resting behavior, a mountain dog patrolling and chasing skiers (selectable via the HUD menu), Time-of-Day lighting (`06:00`–`21:00`), optional Macro DoF mode, and click-to-follow / 7-mode camera switcher (`mount`, `top`, `seat`, `center`, `north`, `west`, `follow`).

---

## Repository Structure

```text
Trostian/
├── README.md
├── GET_HEIGHTMAPS.md          # Heightmap & forest raster pipeline documentation
├── config.yaml                # Shared ROI bounds, CRS (EPSG:32634), & dataset URLs
├── requirements.txt           # Python dependencies for terrain & asset scripts
├── get_heightmaps.py          # Consolidated GIS fetch, 3 m DTM upscaling & forest mask script
├── generate_tree_layers.py    # Generates base & gap-filling extra tree layers in web/assets_src/trees/
├── prepare_web_sim.py         # Exports Three.js binary/JSON/PNG assets to web/public/assets/
├── data/
│   ├── raw/osm/               # OpenStreetMap GeoJSON layers & Overpass cache
│   └── processed/             # Required 3 m inputs (dtm_3m, tree_mask, canopy_height/density)
└── web/
    ├── index.html             # Responsive HUD, DoF & Time-of-Day controls, camera switcher, & options menu
    ├── package.json
    ├── assets_src/trees/      # Quantized base + extra tree layers chunked during predev/prebuild
    ├── scripts/               # Build-time spatial tree chunker (chunk-trees.mjs)
    ├── public/assets/         # Runtime terrain, horizon, lift, trail, landmark, & chunked tree assets
    └── src/                   # Three.js scene, shaders, lifts, skiers, dog, trails, & landmarks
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

1. **Automatic (GitHub Actions):** Pushing to `main` triggers [deploy-gh-pages.yml](.github/workflows/deploy-gh-pages.yml), which builds `web/dist` and publishes it to the `gh-pages` branch. In repository **Settings → Pages**, set **Source** to *Deploy from a branch* → `gh-pages` / `(root)`.
2. **Manual (`gh-pages` CLI):**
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

- **Rebuild web simulation assets** (`web/public/assets/` and `web/assets_src/trees/`) from `data/`:
  ```bash
  .venv/bin/python prepare_web_sim.py
  .venv/bin/python generate_tree_layers.py
  cd web && npm run chunk-trees
  ```
- **Regenerate heightmap & forest GeoTIFFs** (`data/processed/*.tif`) from GEM-15, Sentinel-2, Esri imagery, and OSM: see [GET_HEIGHTMAPS.md](GET_HEIGHTMAPS.md).
