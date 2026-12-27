# `terrain_builder/`

Location-agnostic GIS pipeline that fetches raw OSM + GEM-15 + Sentinel-2/Esri imagery, upscales 15 m DTM to 3 m, extracts forest rasters, builds the surrounding low-poly horizon mesh, generates the summer texture, and emits initial base/extra spruce tree layers.

All raw, temporary, processed, and output files live under `terrain_builder/data/` (gitignored).

## Stages (`terrain_builder/build.py`)

- `heightmaps` (`get_heightmaps.py`) — OSM vector layers (`raw/osm/`), mass-conserving 15 m → 3 m DTM (`processed/dtm_3m.tif`), and forest rasters (`processed/{tree_mask,canopy_height,canopy_density}_3m.tif`).
- `horizon` (`build_horizon.py`) — surrounding low-poly mesh (`output/horizon_lo.bin`, `output/horizon_lo_idx.bin`, `output/horizon_meta.json`).
- `summer` (`generate_summer.py`) — pansharpened peak-summer RGB (`output/terrain_summer_1_5m.jpg`).
- `trees` (`generate_trees.py`) — config-driven OSM-cleared initial tree layers (`output/trees/{base_trees_u16.bin,extra_trees_u16.bin,trees_layers_meta.json}`).

## Usage

From the repository root, prefer the top-level orchestrator (`build_terrain.py`), or call directly:

```bash
.venv/bin/python terrain_builder/build.py --config config/Trostian/terrain.yaml
.venv/bin/python terrain_builder/build.py --config config/Trostian/terrain.yaml --stages horizon,trees
```
