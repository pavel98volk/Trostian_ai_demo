# Trostian — Developer & Agent Notes

## Project Overview & Key Commands

Real-time Three.js WebGL diorama of **Mount Trostian** (Slavsko, Ukraine) with Python/GIS asset preprocessing.

- **Dev server (WebGL app):** `cd web && npm run dev`
- **Production build:** `cd web && npm run build` (runs `npm run chunk-trees` via `prebuild`, outputs to `web/dist/`)
- **Rebuild web simulation assets:** `.venv/bin/python prepare_web_sim.py` (writes `web/public/assets/` including `lifts_sim.json`, `ski_graph.json`, `sim_meta.json`, terrain binaries)
- **Rebuild tree layers:** `.venv/bin/python generate_tree_layers.py` then `cd web && npm run chunk-trees`

---

## Coordinate System Convention

- **GIS CRS:** `EPSG:32634` (UTM Zone 34N, meters)
- **Three.js world units** (defined in `prepare_web_sim.py`):
  - `UNIT_PER_M = 0.1` (1 Three.js unit = 10 meters)
  - `Z_REF_M = 630.0` (world `Y = 0` at 630 m a.s.l.)
  - ROI center `xc, yc` from `data/processed/dtm_3m.tif` bounds (`[676125.0, 5414857.5]` m)
  - Conversion: `x = (easting_m - xc) * 0.1`, `y = (elevation_m - 630.0) * 0.1`, `z = -(northing_m - yc) * 0.1`

---

## Extracted Google My Maps Route Data (Map View & Skier Graph Redesign)

Extracted from Google My Maps:
- **Viewer URL:** <https://www.google.com/maps/d/u/0/viewer?mid=1kqsztmHaUr5vggpmMGENrauVQXo&ll=48.85867846057742%2C23.390420855772945&z=17>
- **Map ID (`mid`):** `1kqsztmHaUr5vggpmMGENrauVQXo`

Saved under [`data/raw/mymaps/`](data/raw/mymaps/):
1. [`data/raw/mymaps/slavske_trostian_mymaps.kml`](data/raw/mymaps/slavske_trostian_mymaps.kml) — Raw KML XML downloaded verbatim from the My Maps KML endpoint (contains all Slavsko mountains in the source map).
2. [`data/raw/mymaps/trostian_routes.json`](data/raw/mymaps/trostian_routes.json) — Extracted **50 Trostian features** (Folders 0–4) with precomputed projections and cleaned metadata:
   - `source` & `crs`: source URLs and exact projection parameters matching `prepare_web_sim.py`.
   - `folders`: summary of the 5 Trostian folders (`lift`, `beginner`, `intermediate`, `pro`, `freeride`).
   - `features[]`: each entry has `id`, `folder_index`, `folder`, `category`, `name`, `geometry_type` (`LineString` or `Point`), `style` (`kml_color`, `#rrggbb` `color_hex`, `width`), `length_m`, `in_roi` (`"all"`, `"partial"`, or `"none"`), `coords_wgs84` (`[lon, lat]`), `coords_utm` (`[easting_m, northing_m]`), `elevation_m` (`null` outside `dtm_3m.tif`), `coords_three` (`[x, y, z]`, `y: null` outside ROI), `description_text`, and `youtube_urls`.
3. [`data/raw/mymaps/trostian_routes.geojson`](data/raw/mymaps/trostian_routes.geojson) — Standard WGS84 RFC 7946 `FeatureCollection` of the same 50 Trostian features for GIS inspection or 2D map-view rendering.

### Trostian Folder Breakdown (`50` features)
- **Folder 0 (`lift`, 9):** `Крісельний витяг`, `Підсадка` (`Point`), `Бугель "Верхній Захід"`, `Бугель "Нижній Захід"`, `Бугель "Центральний" 2шт.`, `Бугель "Північний"`, `Бугель "Середній Захід"`, `Навчальний витяг #1`, `Навчальний витяг #2`
- **Folder 1 (`beginner`, 13, `#4186f0`):** `"Чайник Штрассе" (С1)`, `Траса (C2)`, `Траса (C3)`, `Спуск "До підсадки"`, plus 9 thin blue `width: 1.2` connector trails: `Від опори #16 до центру`, `С1.1`–`С1.8`.
  - **Notable connector:** `С1.7` (`id: 20`, `482.3 m`, `width: 1.2`) runs along the upper ridge from near the summit/Central top (`[-77.49, 60.13, 58.52]`) to the upper section of High West / `Бугель "Верхній Захід"` (`[-101.36, 55.56, 25.10]`).
- **Folder 2 (`intermediate`, 8, `#3f5ba9`):** `Швейцарія (K1)`, `Траса (K2)`, `Траса (K3)`, `Траса (K4)`, `"Долина казок" (К4)`, `К1.1`, `К1.2`, `К4.1`
- **Folder 3 (`pro`, 15, `#000000`):** `Траса (Ч1)`–`Траса (Ч4)` plus steep `Ч*` variants (`Ч1.1`, `Ч1.2`, `Ч1.3`, `Ч1.3.1` ×2, `Ч1.3.2`, `Ч1.4`, `Ч1.5`, `Ч1.5.1`, `Ч1.5.2`, `Ч3.1`)
- **Folder 4 (`freeride`, 5, `#f4b400`):** `Trail #5 (K5)`, `To Ternavka` (partially outside `dtm_3m.tif` ROI), `Казковий Ліс`, `Казковий Ліс #2`, `Midl West - Wild West`

---

## Runtime Lifts Naming Note

- Lift `id: 7` (`"Мультиліфт 2"`, type `rope_tow`) is modeled as the **Південний baby lift** (`isBabyLift`) in `web/src/lifts.js` and `web/src/skiers.js`.
