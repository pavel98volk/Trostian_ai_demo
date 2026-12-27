# Generating Heightmaps & Forest Rasters (`terrain_builder/get_heightmaps.py`)

[terrain_builder/get_heightmaps.py](terrain_builder/get_heightmaps.py) consolidates all GIS acquisition, 15 m → 3 m bare-earth DTM upscaling, horizontal traverse sculpting, and 3 m forest segmentation into a single stage invoked via [build_terrain.py](build_terrain.py) or [terrain_builder/build.py](terrain_builder/build.py).

---

## Usage

```bash
# Full clean ground-up rebuild (OSM, GEM-15, horizon, summer, trees, Trostian web sim & carve assets)
.venv/bin/python build_terrain.py --resort Trostian --clean --refresh-osm --rebuild-sim

# Run only the heightmaps stage via terrain_builder/build.py
.venv/bin/python terrain_builder/build.py --config config/Trostian/terrain.yaml --stages heightmaps

# Or run terrain_builder/get_heightmaps.py directly
.venv/bin/python terrain_builder/get_heightmaps.py --config config/Trostian/terrain.yaml --refresh-osm
```

Flags (`build_terrain.py`):
- `--resort NAME`: Resort folder under `config/` (default: `Trostian`), staging `terrain.yaml`, `tree_edits.json`, and `sim.json`.
- `--config PATH`: Explicit terrain YAML path (overrides `config/<resort>/terrain.yaml`).
- `--clean`: Delete `terrain_builder/data/` and generated/staged web assets first while preserving curated editor files (`houses.json`, `info_bubbles.json`, `lifts_sim.json`, `paths__original/AGENTS.md`). Canonical `tree_edits.json` and `sim.json` live in `config/<resort>/`.
- `--stages LIST`: Comma-separated `terrain_builder` stages (`heightmaps,horizon,summer,trees`).
- `--refresh-osm`: Ignore cached `terrain_builder/data/raw/osm/overpass_raw.json` and re-fetch vector features from Overpass.
- `--keep-interim`: Keep temporary imagery/intermediate rasters in `terrain_builder/data/_tmp_build/` (deleted automatically by default).
- `--rebuild-sim`: After staging `terrain_builder` outputs into `web/`, run `prepare_web_sim.py` (writes raw lifts to `terrain_builder/data/output/lifts_raw.json`) → `convert_lifts.py` (exits `2` if `lifts_sim.json` already exists, which `build_terrain.py` accepts and continues past) → `fuse_map_paths.py` → `prepare_web_sim.py` → `generate_tree_layers.py --refresh-base` → `npm run chunk-trees` → `generate_tree_layers.py --refresh-ski-widths --all-routes` → `generate_carve_assets.py`.

---

## Data Sources

1. **Google Research GEM-15 v1.1.0** (`15 m`, no authentication required):
   - Bare-earth `dtm` + 5-band `dsm` (`dsm`, `dsm_p5`, `dsm_p50`, `dsm_p95`, `dsm_std`) streamed directly over HTTPS via `/vsicurl/` COG range requests (configured GEM-15 tile cropped to the ROI + `buffer_m`).
2. **OpenStreetMap (Overpass API)**:
   - Aerialways (lifts), pistes, buildings, roads/mountain tracks, peaks, and waterways snapped to `EPSG:32634` (UTM Zone 34N).
3. **Esri World Imagery (`zoom=16`) & Sentinel-2 L2A (Earth Search STAC)**:
   - Summer Sentinel-2 NDVI (`cloud < 12%`) for conifer/vegetation boundaries.
   - Winter snow Sentinel-2 (`NDSI > 0.35`) + high-resolution Esri RGB luminance for open-slope micro-relief and sub-3 m canopy texture.

---

## Pipeline Stages

1. **ROI & OSM Vector Layers (`terrain_builder/data/raw/osm/`)**:
   - Filters resort lifts within `max_lift_dist_from_summit_m`, defines the snapped UTM ROI, updates `config/<resort>/terrain.yaml`, and exports `lifts.geojson`, `pistes.geojson`, `buildings.geojson`, `roads.geojson`, `waterways.geojson`, `peaks.geojson`, and `roi.geojson`.
2. **Mass-Conserving 15 m → 3 m Bare-Earth DTM (`terrain_builder/data/processed/dtm_3m.tif`)**:
   - **Baseline:** Bicubic interpolation projected iteratively so every `5 × 5` block (`15 m`) preserves the true GEM-15 mean elevation.
   - **Imagery & OSM Guidance:** Joint bilateral high-frequency transfer from Esri luminance on un-forested ground + flat-pad smoothing on buildings/roads + subtle waterway incising.
   - **Open-Snow Shape-from-Shading (SfS):** Uses winter snow Sentinel-2 shading + sun azimuth/elevation (`Frankot–Chellappa` FFT integration) strictly on treeless snow slopes.
   - **Horizontal Traverse Sculpting (`Труба`):** Detects gentle cross-slope contour tracks along pistes and tracks (`osm_id` `187785546`, `190913108`) and carves clean flat-floored U-benches (`±3 m` floor, `0.65 m` cup depth).
3. **3 m Forest Input Rasters (`terrain_builder/data/processed/`)**:
   - Slope-corrects sub-pixel vegetation roughness:
     $$\sigma_{\text{veg}} = \sqrt{\max\left(0,\; \text{dsm\_std}^2 - \left(\frac{15}{\sqrt{12}} |\nabla \text{dtm}|\right)^2\right)}$$
     preventing steep bare ski slopes from producing false trees.
   - Blends `CHM_95`, `CHM_mean`, $\sigma_{\text{veg}}$, summer NDVI, `1 m` Esri canopy texture, and winter snow openness, then hard-excludes OSM buildings, lift corridors, pistes, and roads to output:
     - `tree_mask_3m.tif` (`uint8` binary mask)
     - `canopy_height_3m.tif` (`float32`, meters)
     - `canopy_density_3m.tif` (`float32`, `[0.15..1.0]`)
