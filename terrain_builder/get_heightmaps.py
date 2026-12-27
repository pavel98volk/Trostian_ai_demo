#!/usr/bin/env python3
"""Location-agnostic pipeline to build 3 m terrain heightmap and forest rasters:
  1. OpenStreetMap vector layers & UTM ROI -> <data-dir>/raw/osm/
  2. GEM-15 v1.1.0 DTM + 5-band DSM COG stream-crop (15 m) -> <data-dir>/_tmp_build/
  3. Esri World Imagery + Sentinel-2 L2A Summer (NDVI) & Winter Snow (SfS)
  4. Mass-conserving 15 m -> 3 m DTM upscaling (Bicubic -> Guided -> Open-Snow SfS)
     + optional contour-following traverse U-bench sculpting -> <data-dir>/processed/dtm_3m.tif
  5. Slope-corrected vegetation roughness + multi-cue 3 m tree mask, canopy height,
     and canopy density -> <data-dir>/processed/{tree_mask,canopy_height,canopy_density}_3m.tif
"""

from __future__ import annotations

import argparse
from concurrent.futures import ThreadPoolExecutor, as_completed
from io import BytesIO
import json
import math
from pathlib import Path
import shutil
import time
from typing import Any

import geopandas as gpd
import numpy as np
from PIL import Image
from pystac_client import Client
from pyproj import Transformer
import rasterio
from rasterio.features import rasterize
from rasterio.transform import from_bounds
from rasterio.warp import Resampling, reproject
from rasterio.windows import Window, from_bounds as win_from_bounds
import requests
from scipy.ndimage import (
    binary_closing,
    binary_opening,
    gaussian_filter,
    gaussian_filter1d,
    uniform_filter,
)
from scipy.spatial import cKDTree
from shapely.geometry import LineString, MultiLineString, Point, Polygon, box
from shapely.ops import unary_union
import yaml


DEFAULT_DATA_DIR = Path(__file__).resolve().parent / "data"
OVERPASS_ENDPOINTS = [
    "https://overpass-api.de/api/interpreter",
    "https://overpass.kumi.systems/api/interpreter",
    "https://overpass.private.coffee/api/interpreter",
]
ESRI_TILE_URL = (
    "https://server.arcgisonline.com/ArcGIS/rest/services/"
    "World_Imagery/MapServer/tile/{z}/{y}/{x}"
)
WEBMERCATOR_HALF_CIRCUMFERENCE = 20037508.342789244
EARTH_SEARCH_URL = "https://earth-search.aws.element84.com/v1"


def load_config(path: Path) -> dict[str, Any]:
    with path.open("r", encoding="utf-8") as f:
        return yaml.safe_load(f)


def save_config(cfg: dict[str, Any], path: Path) -> None:
    with path.open("w", encoding="utf-8") as f:
        yaml.safe_dump(cfg, f, sort_keys=False, allow_unicode=True)


def write_tif(
    path: Path,
    arr: np.ndarray,
    transform: rasterio.Affine,
    crs: Any,
    dtype: str,
    nodata: float | int | None = None,
) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    data = arr[np.newaxis, ...] if arr.ndim == 2 else arr
    profile: dict[str, Any] = {
        "driver": "GTiff",
        "height": data.shape[1],
        "width": data.shape[2],
        "count": data.shape[0],
        "dtype": dtype,
        "crs": crs,
        "transform": transform,
        "compress": "lzw",
        "tiled": True,
    }
    if nodata is not None:
        profile["nodata"] = nodata
    with rasterio.open(path, "w", **profile) as dst:
        dst.write(data.astype(dtype))


def warp_grid(
    src_arr: np.ndarray,
    src_tf: rasterio.Affine,
    src_crs: Any,
    dst_shape: tuple[int, int],
    dst_tf: rasterio.Affine,
    dst_crs: Any,
    resampling: Resampling = Resampling.bilinear,
) -> np.ndarray:
    is_2d = src_arr.ndim == 2
    src = src_arr[np.newaxis, ...] if is_2d else src_arr
    dst = np.zeros((src.shape[0], dst_shape[0], dst_shape[1]), dtype=src.dtype)
    for b in range(src.shape[0]):
        reproject(
            source=src[b],
            destination=dst[b],
            src_transform=src_tf,
            src_crs=src_crs,
            dst_transform=dst_tf,
            dst_crs=dst_crs,
            resampling=resampling,
        )
    return dst[0] if is_2d else dst


def rasterize_geoms(
    gdf: gpd.GeoDataFrame,
    buffer_m: float,
    shape: tuple[int, int],
    transform: rasterio.Affine,
) -> np.ndarray:
    if gdf.empty:
        return np.zeros(shape, dtype=bool)
    geoms = [
        g.buffer(buffer_m) if buffer_m > 0 else g
        for g in gdf.geometry
        if g is not None and not g.is_empty
    ]
    if not geoms:
        return np.zeros(shape, dtype=bool)
    return (
        rasterize(
            [(g, 1) for g in geoms],
            out_shape=shape,
            transform=transform,
            fill=0,
            dtype="uint8",
            all_touched=True,
        )
        > 0
    )


def fetch_overpass(
    bbox_swne: list[float],
    cache_path: Path,
    user_agent: str = "TerrainBuilder/1.0",
    refresh: bool = False,
) -> dict[str, Any]:
    if cache_path.exists() and not refresh:
        print(f"[OSM] Using cached Overpass JSON: {cache_path}")
        return json.loads(cache_path.read_text(encoding="utf-8"))

    s, w, n, e = bbox_swne
    query = f"""
    [out:json][timeout:90];
    (
      way["aerialway"]({s},{w},{n},{e});
      node["aerialway"]({s},{w},{n},{e});
      way["piste:type"]({s},{w},{n},{e});
      relation["piste:type"]({s},{w},{n},{e});
      node["natural"="peak"]({s},{w},{n},{e});
      way["building"]({s},{w},{n},{e});
      way["highway"]({s},{w},{n},{e});
      way["waterway"]({s},{w},{n},{e});
    );
    out body;
    >;
    out skel qt;
    """.strip()

    last_err: Exception | None = None
    for endpoint in OVERPASS_ENDPOINTS:
        try:
            print(f"[OSM] Querying Overpass endpoint: {endpoint}")
            resp = requests.post(
                endpoint,
                data={"data": query},
                headers={"User-Agent": user_agent},
                timeout=95,
            )
            resp.raise_for_status()
            data = resp.json()
            if "elements" in data:
                cache_path.parent.mkdir(parents=True, exist_ok=True)
                cache_path.write_text(json.dumps(data, ensure_ascii=False), encoding="utf-8")
                return data
        except Exception as exc:
            print(f"[OSM] Endpoint failed ({endpoint}): {exc}")
            last_err = exc
            time.sleep(1.5)
    raise RuntimeError(f"All Overpass endpoints failed: {last_err}")


def step1_osm_roi(
    cfg: dict[str, Any],
    cfg_path: Path | None,
    data_dir: Path,
    refresh_osm: bool,
) -> dict[str, gpd.GeoDataFrame]:
    target_crs = cfg["project"]["crs"]
    gem_res = float(cfg["project"]["gem15_resolution_m"])
    target_res = float(cfg["project"]["target_resolution_m"])
    margin_m = float(cfg["osm"]["roi_margin_m"])
    max_lift_dist = float(cfg["osm"]["max_lift_dist_from_summit_m"])
    user_agent = f"{cfg['project'].get('name', 'TerrainBuilder')}/1.0"

    osm_dir = data_dir / "raw" / "osm"
    raw = fetch_overpass(
        cfg["osm"]["search_bbox_wgs84"],
        osm_dir / "overpass_raw.json",
        user_agent=user_agent,
        refresh=refresh_osm,
    )

    nodes: dict[int, tuple[float, float, dict[str, Any]]] = {}
    ways: dict[int, dict[str, Any]] = {}
    relations: list[dict[str, Any]] = []
    for el in raw.get("elements", []):
        et = el.get("type")
        if et == "node":
            nodes[el["id"]] = (el["lon"], el["lat"], el.get("tags", {}))
        elif et == "way":
            ways[el["id"]] = el
        elif et == "relation":
            relations.append(el)

    def way_coords(way_el: dict[str, Any]) -> list[tuple[float, float]]:
        return [(nodes[nid][0], nodes[nid][1]) for nid in way_el.get("nodes", []) if nid in nodes]

    def make_gdf(records: list[dict[str, Any]]) -> gpd.GeoDataFrame:
        if not records:
            return gpd.GeoDataFrame({"geometry": []}, geometry="geometry", crs="EPSG:4326").to_crs(target_crs)
        return gpd.GeoDataFrame(records, geometry="geometry", crs="EPSG:4326").to_crs(target_crs)

    lift_lines, pistes, peaks, buildings, roads, waterways = [], [], [], [], [], []
    piste_ids_seen: set[int] = set()

    for nid, (lon, lat, tags) in nodes.items():
        if tags.get("natural") == "peak":
            peaks.append({
                "osm_id": nid,
                "name": tags.get("name", tags.get("name:en", "")),
                "ele": tags.get("ele", ""),
                "geometry": Point(lon, lat),
            })

    for wid, way_el in ways.items():
        tags = way_el.get("tags", {})
        if not tags:
            continue
        coords = way_coords(way_el)
        if len(coords) < 2:
            continue
        is_closed = len(coords) >= 4 and coords[0] == coords[-1]
        if "aerialway" in tags and tags["aerialway"] not in {"pylon", "station"}:
            lift_lines.append({
                "osm_id": wid,
                "aerialway": tags["aerialway"],
                "name": tags.get("name", tags.get("name:uk", tags.get("name:en", ""))),
                "ref": tags.get("ref", ""),
                "geometry": LineString(coords),
            })
        if "piste:type" in tags:
            geom = Polygon(coords) if (is_closed and tags.get("area") == "yes") else LineString(coords)
            pistes.append({
                "osm_id": wid,
                "piste_type": tags["piste:type"],
                "difficulty": tags.get("piste:difficulty", ""),
                "name": tags.get("name", tags.get("piste:name", "")),
                "ref": tags.get("ref", ""),
                "geometry": geom,
            })
            piste_ids_seen.add(wid)
        if "building" in tags and is_closed:
            buildings.append({
                "osm_id": wid,
                "building": tags["building"],
                "name": tags.get("name", ""),
                "geometry": Polygon(coords),
            })
        if "highway" in tags:
            roads.append({
                "osm_id": wid,
                "highway": tags["highway"],
                "name": tags.get("name", ""),
                "surface": tags.get("surface", ""),
                "geometry": LineString(coords),
            })
        if "waterway" in tags:
            waterways.append({
                "osm_id": wid,
                "waterway": tags["waterway"],
                "name": tags.get("name", ""),
                "geometry": LineString(coords),
            })

    for rel in relations:
        tags = rel.get("tags", {})
        if "piste:type" not in tags:
            continue
        mlines = []
        for m in rel.get("members", []):
            if m.get("type") == "way" and m.get("ref") in ways and m["ref"] not in piste_ids_seen:
                c = way_coords(ways[m["ref"]])
                if len(c) >= 2:
                    mlines.append(LineString(c))
                    piste_ids_seen.add(m["ref"])
        if mlines:
            pistes.append({
                "osm_id": rel["id"],
                "piste_type": tags["piste:type"],
                "difficulty": tags.get("piste:difficulty", ""),
                "name": tags.get("name", tags.get("piste:name", "")),
                "ref": tags.get("ref", ""),
                "geometry": mlines[0] if len(mlines) == 1 else MultiLineString(mlines),
            })

    g_lifts = make_gdf(lift_lines)
    g_pistes = make_gdf(pistes)
    g_peaks = make_gdf(peaks)
    g_blds = make_gdf(buildings)
    g_roads = make_gdf(roads)
    g_water = make_gdf(waterways)

    to_utm = Transformer.from_crs("EPSG:4326", target_crs, always_xy=True)
    sx, sy = to_utm.transform(cfg["osm"]["summit_wgs84"][1], cfg["osm"]["summit_wgs84"][0])
    summit_pt = Point(sx, sy)
    if not g_peaks.empty:
        d_pk = g_peaks.geometry.distance(summit_pt)
        if d_pk.min() < 300.0:
            summit_pt = g_peaks.loc[d_pk.idxmin()].geometry

    g_lifts["min_dist_summit_m"] = g_lifts.geometry.distance(summit_pt)
    lifts_resort = g_lifts[g_lifts["min_dist_summit_m"] <= max_lift_dist].copy()
    if not lifts_resort.empty:
        lifts_union = unary_union(lifts_resort.geometry.values)
        g_pistes["is_in_resort"] = (
            (g_pistes.geometry.distance(lifts_union) <= 400.0)
            | (g_pistes.geometry.distance(summit_pt) <= 1800.0)
        )
    else:
        g_pistes["is_in_resort"] = g_pistes.geometry.distance(summit_pt) <= 1800.0
    pistes_resort = g_pistes[g_pistes["is_in_resort"]]

    geom_pool = list(lifts_resort.geometry.values) + [summit_pt] + list(pistes_resort.geometry.values)
    if cfg.get("roi", {}).get("utm_bbox") and cfg["osm"].get("use_fixed_roi_bbox", False):
        rminx, rminy, rmaxx, rmaxy = [float(v) for v in cfg["roi"]["utm_bbox"]]
    else:
        b = unary_union(geom_pool).bounds
        rminx = math.floor((b[0] - margin_m) / gem_res) * gem_res
        rminy = math.floor((b[1] - margin_m) / gem_res) * gem_res
        rmaxx = math.ceil((b[2] + margin_m) / gem_res) * gem_res
        rmaxy = math.ceil((b[3] + margin_m) / gem_res) * gem_res
    w_m, h_m = rmaxx - rminx, rmaxy - rminy

    to_wgs = Transformer.from_crs(target_crs, "EPSG:4326", always_xy=True)
    w_lon, s_lat = to_wgs.transform(rminx, rminy)
    e_lon, n_lat = to_wgs.transform(rmaxx, rmaxy)
    cfg["roi"] = {
        "utm_bbox": [float(rminx), float(rminy), float(rmaxx), float(rmaxy)],
        "wgs84_bbox": [round(s_lat, 6), round(w_lon, 6), round(n_lat, 6), round(e_lon, 6)],
        "width_m": float(w_m),
        "height_m": float(h_m),
        "grid_3m_shape": [int(round(h_m / target_res)), int(round(w_m / target_res))],
    }
    if cfg_path is not None:
        save_config(cfg, cfg_path)

    osm_dir.mkdir(parents=True, exist_ok=True)
    roi_name = f"{cfg['project'].get('name', 'terrain').lower()}_roi"
    lifts_resort.to_file(osm_dir / "lifts.geojson", driver="GeoJSON")
    g_pistes.to_file(osm_dir / "pistes.geojson", driver="GeoJSON")
    g_peaks.to_file(osm_dir / "peaks.geojson", driver="GeoJSON")
    g_blds.to_file(osm_dir / "buildings.geojson", driver="GeoJSON")
    g_roads.to_file(osm_dir / "roads.geojson", driver="GeoJSON")
    g_water.to_file(osm_dir / "waterways.geojson", driver="GeoJSON")
    g_roi = gpd.GeoDataFrame(
        [{"name": roi_name, "width_m": w_m, "height_m": h_m, "geometry": box(rminx, rminy, rmaxx, rmaxy)}],
        crs=target_crs,
    )
    g_roi.to_file(osm_dir / "roi.geojson", driver="GeoJSON")

    print(f"[OSM] ROI {w_m:.0f}x{h_m:.0f} m ({cfg['roi']['grid_3m_shape'][1]}x{cfg['roi']['grid_3m_shape'][0]} px @ 3m), {len(lifts_resort)} lifts")
    return {
        "lifts": lifts_resort,
        "pistes": pistes_resort,
        "buildings": g_blds,
        "roads": g_roads,
        "waterways": g_water,
    }


def fetch_gem15_buffered(cfg: dict[str, Any]) -> dict[str, Any]:
    rminx, rminy, rmaxx, rmaxy = [float(v) for v in cfg["roi"]["utm_bbox"]]
    buf_m = float(cfg["project"]["buffer_m"])
    gem_res = float(cfg["project"]["gem15_resolution_m"])
    buf_bbox = (rminx - buf_m, rminy - buf_m, rmaxx + buf_m, rmaxy + buf_m)

    env_opts = {
        "GDAL_DISABLE_READDIR_ON_OPEN": "EMPTY_DIR",
        "CPL_VSIL_CURL_ALLOWED_EXTENSIONS": ".tif",
        "GDAL_HTTP_MULTIRANGE": "YES",
        "GDAL_HTTP_MERGE_CONSECUTIVE_RANGES": "YES",
    }
    with rasterio.Env(**env_opts):
        with rasterio.open(f"/vsicurl/{cfg['gem15']['dtm_url']}") as dtm_ds, \
             rasterio.open(f"/vsicurl/{cfg['gem15']['dsm_url']}") as dsm_ds:
            win: Window = win_from_bounds(*buf_bbox, transform=dtm_ds.transform).round_offsets().round_lengths()
            tf_buf = dtm_ds.window_transform(win)
            buf_bounds = rasterio.windows.bounds(win, dtm_ds.transform)
            dtm_b = dtm_ds.read(1, window=win).astype(np.float32)
            dsm_all = dsm_ds.read([1, 2, 3, 4, 5], window=win).astype(np.float32)
            crs = dtm_ds.crs

    pad_15 = int(round(buf_m / gem_res))
    roi_win = Window(pad_15, pad_15, win.width - 2 * pad_15, win.height - 2 * pad_15)
    tf_roi = rasterio.windows.transform(roi_win, tf_buf)
    roi_bounds = rasterio.windows.bounds(roi_win, tf_buf)
    print(f"[GEM-15] Cropped 15m buffered={dtm_b.shape}, ROI={roi_win.height}x{roi_win.width}")
    return {
        "dtm_b": dtm_b,
        "dsm_b": dsm_all[0],
        "p5_b": dsm_all[1],
        "p50_b": dsm_all[2],
        "p95_b": dsm_all[3],
        "std_b": dsm_all[4],
        "dtm_roi": dtm_b[pad_15:win.height - pad_15, pad_15:win.width - pad_15],
        "tf_buf": tf_buf,
        "tf_roi": tf_roi,
        "buf_bounds": buf_bounds,
        "roi_bounds": roi_bounds,
        "crs": crs,
        "h15_roi": roi_win.height,
        "w15_roi": roi_win.width,
    }


def _deg2num(lat_deg: float, lon_deg: float, zoom: int) -> tuple[int, int]:
    lat_r = math.radians(lat_deg)
    n = 2.0 ** zoom
    return int((lon_deg + 180.0) / 360.0 * n), int((1.0 - math.asinh(math.tan(lat_r)) / math.pi) / 2.0 * n)


def _tile_bounds_3857(xtile: int, ytile: int, zoom: int) -> tuple[float, float, float, float]:
    ts = (2.0 * WEBMERCATOR_HALF_CIRCUMFERENCE) / (2.0 ** zoom)
    minx = -WEBMERCATOR_HALF_CIRCUMFERENCE + xtile * ts
    maxy = WEBMERCATOR_HALF_CIRCUMFERENCE - ytile * ts
    return minx, maxy - ts, minx + ts, maxy


def fetch_esri_mosaic_3857(
    utm_bounds: tuple[float, float, float, float],
    crs: Any,
    zoom: int = 16,
    user_agent: str = "TerrainBuilder/1.0",
) -> tuple[np.ndarray, rasterio.Affine]:
    to_wgs = Transformer.from_crs(crs, "EPSG:4326", always_xy=True)
    minx, miny, maxx, maxy = utm_bounds
    corners = [to_wgs.transform(x, y) for x in (minx, maxx) for y in (miny, maxy)]
    lons, lats = [c[0] for c in corners], [c[1] for c in corners]
    x_min, y_max = _deg2num(min(lats), min(lons), zoom)
    x_max, y_min = _deg2num(max(lats), max(lons), zoom)
    nx, ny = x_max - x_min + 1, y_max - y_min + 1
    print(f"[ESRI] Fetching {nx}x{ny} tiles at zoom {zoom}...")

    canvas = np.zeros((ny * 256, nx * 256, 3), dtype=np.uint8)
    sess = requests.Session()
    sess.headers.update({"User-Agent": user_agent})

    def get_tile(ix: int, iy: int, tx: int, ty: int) -> tuple[int, int, np.ndarray]:
        for att in range(3):
            try:
                r = sess.get(ESRI_TILE_URL.format(z=zoom, x=tx, y=ty), timeout=20)
                r.raise_for_status()
                return ix, iy, np.asarray(Image.open(BytesIO(r.content)).convert("RGB"), dtype=np.uint8)
            except Exception:
                if att == 2:
                    raise
        raise RuntimeError("Unreachable")

    with ThreadPoolExecutor(max_workers=8) as ex:
        futs = [
            ex.submit(get_tile, ix, iy, tx, ty)
            for ix, tx in enumerate(range(x_min, x_max + 1))
            for iy, ty in enumerate(range(y_min, y_max + 1))
        ]
        for fut in as_completed(futs):
            ix, iy, arr = fut.result()
            canvas[iy * 256:(iy + 1) * 256, ix * 256:(ix + 1) * 256] = arr

    sminx, _, _, smaxy = _tile_bounds_3857(x_min, y_min, zoom)
    _, sminy, smaxx, _ = _tile_bounds_3857(x_max, y_max, zoom)
    return np.moveaxis(canvas, -1, 0), from_bounds(sminx, sminy, smaxx, smaxy, nx * 256, ny * 256)


def _read_s2_asset(
    href: str,
    dst_shape: tuple[int, int],
    dst_tf: rasterio.Affine,
    dst_crs: Any,
    resampling: Resampling,
    asset_obj: Any = None,
) -> np.ndarray:
    url = f"/vsicurl/{href}" if not href.startswith("/vsicurl/") else href
    scale, offset = 0.0001, 0.0
    if asset_obj is not None:
        rb = asset_obj.extra_fields.get("raster:bands", [])
        if rb and isinstance(rb, list):
            scale = float(rb[0].get("scale", scale))
            offset = float(rb[0].get("offset", offset))
    with rasterio.open(url) as ds:
        b = rasterio.transform.array_bounds(dst_shape[0], dst_shape[1], dst_tf)
        win = win_from_bounds(b[0] - 100.0, b[1] - 100.0, b[2] + 100.0, b[3] + 100.0, transform=ds.transform).round_offsets().round_lengths()
        raw = ds.read(1, window=win)
        src_tf, src_crs = ds.window_transform(win), ds.crs
    if resampling == Resampling.nearest:
        out = np.zeros(dst_shape, dtype=raw.dtype)
        reproject(raw, out, src_transform=src_tf, src_crs=src_crs, dst_transform=dst_tf, dst_crs=dst_crs, resampling=Resampling.nearest)
        return out
    refl = np.where(raw == 0, np.nan, raw.astype(np.float32) * scale + offset)
    if offset < 0 and np.nanpercentile(refl, 10) < 0.0:
        refl = np.where(raw == 0, np.nan, raw.astype(np.float32) * scale)
    refl = np.clip(refl, 0.0, 1.5)
    out = np.full(dst_shape, np.nan, dtype=np.float32)
    reproject(
        refl,
        out,
        src_transform=src_tf,
        src_crs=src_crs,
        dst_transform=dst_tf,
        dst_crs=dst_crs,
        resampling=resampling,
        src_nodata=np.nan,
        dst_nodata=np.nan,
    )
    return out


def fetch_sentinel2_cues(
    wgs_bbox: list[float],
    shape_3_buf: tuple[int, int],
    tf_3_buf: rasterio.Affine,
    crs: Any,
) -> dict[str, Any]:
    s, w, n, e = wgs_bbox
    cat = Client.open(EARTH_SEARCH_URL)
    with rasterio.Env(GDAL_DISABLE_READDIR_ON_OPEN="EMPTY_DIR", CPL_VSIL_CURL_ALLOWED_EXTENSIONS=".tif", GDAL_HTTP_MULTIRANGE="YES"):
        q_sum = cat.search(
            collections=["sentinel-2-l2a"],
            bbox=[w, s, e, n],
            datetime="2024-06-01/2025-09-30",
            query={"eo:cloud_cover": {"lt": 12}},
        )
        sum_items = sorted(
            [it for it in q_sum.items() if it.datetime.month in (6, 7, 8, 9)],
            key=lambda it: (0 if it.datetime.month in (7, 8) else 1, it.properties.get("eo:cloud_cover", 100)),
        )
        sum_item = sum_items[0]
        for it in sum_items[:8]:
            scl = _read_s2_asset(it.assets["scl"].href, shape_3_buf, tf_3_buf, crs, Resampling.nearest)
            if float(np.isin(scl, [0, 3, 8, 9, 10]).mean()) < 0.02:
                sum_item = it
                break
        s2_red = _read_s2_asset(sum_item.assets["red"].href, shape_3_buf, tf_3_buf, crs, Resampling.bilinear, sum_item.assets["red"])
        s2_nir = _read_s2_asset(sum_item.assets["nir"].href, shape_3_buf, tf_3_buf, crs, Resampling.bilinear, sum_item.assets["nir"])
        ndvi_sum = np.nan_to_num((s2_nir - s2_red) / (s2_nir + s2_red + 1e-6), nan=0.0).clip(-1.0, 1.0).astype(np.float32)

        q_win = cat.search(
            collections=["sentinel-2-l2a"],
            bbox=[w, s, e, n],
            datetime="2022-12-01/2026-03-20",
            query={"eo:cloud_cover": {"lt": 20}},
        )
        win_items = sorted(
            [it for it in q_win.items() if it.datetime.month in (12, 1, 2, 3)],
            key=lambda it: (
                round(it.properties.get("eo:cloud_cover", 100) / 3.0),
                -float(it.properties.get("s2:snow_ice_percentage", 0.0)),
            ),
        )
        best_win, best_score = win_items[0], -1.0
        for it in win_items[:12]:
            scl = _read_s2_asset(it.assets["scl"].href, shape_3_buf, tf_3_buf, crs, Resampling.nearest)
            grn = _read_s2_asset(it.assets["green"].href, shape_3_buf, tf_3_buf, crs, Resampling.bilinear, it.assets["green"])
            swir = _read_s2_asset(it.assets["swir16"].href, shape_3_buf, tf_3_buf, crs, Resampling.bilinear, it.assets["swir16"])
            ndsi = (grn - swir) / (grn + swir + 1e-6)
            cf = float(np.isin(scl, [0, 8, 9, 10]).mean())
            sf = float((scl == 3).mean())
            snf = float(((scl == 11) | ((ndsi > 0.35) & (grn > 0.25))).mean())
            if cf < 0.03 and sf < 0.08:
                sc = snf - 2.0 * cf - 0.5 * sf
                if sc > best_score:
                    best_score, best_win = sc, it
        w_r = _read_s2_asset(best_win.assets["red"].href, shape_3_buf, tf_3_buf, crs, Resampling.bilinear, best_win.assets["red"])
        w_g = _read_s2_asset(best_win.assets["green"].href, shape_3_buf, tf_3_buf, crs, Resampling.bilinear, best_win.assets["green"])
        w_b = _read_s2_asset(best_win.assets["blue"].href, shape_3_buf, tf_3_buf, crs, Resampling.bilinear, best_win.assets["blue"])
        snow_lum = np.nan_to_num(0.299 * w_r + 0.587 * w_g + 0.114 * w_b, nan=0.0).astype(np.float32)

    print(f"[S2] Summer={sum_item.id[:24]} | Winter={best_win.id[:24]}")
    return {
        "ndvi_sum": ndvi_sum,
        "snow_lum": snow_lum,
        "sun_azimuth": float(best_win.properties.get("view:sun_azimuth") or 161.2),
        "sun_elevation": float(best_win.properties.get("view:sun_elevation") or 38.0),
    }


def project_mass_conserving(
    dtm_3m: np.ndarray,
    dtm_15m: np.ndarray,
    tf15: rasterio.Affine,
    tf3: rasterio.Affine,
    crs: Any,
    passes: int = 3,
) -> np.ndarray:
    out = dtm_3m.astype(np.float32).copy()
    h15, w15 = dtm_15m.shape
    for _ in range(passes):
        blk_mean = out.reshape(h15, 5, w15, 5).mean(axis=(1, 3))
        err_3 = warp_grid((dtm_15m - blk_mean).astype(np.float32), tf15, crs, out.shape, tf3, crs, Resampling.bilinear)
        out += err_3
    return out


def joint_bilateral_filter(
    guide: np.ndarray,
    src: np.ndarray,
    radius: int = 3,
    sigma_s: float = 2.5,
    sigma_r: float = 0.07,
) -> np.ndarray:
    h, w = src.shape
    g_pad, s_pad = np.pad(guide, radius, mode="edge"), np.pad(src, radius, mode="edge")
    num, den = np.zeros((h, w), dtype=np.float32), np.zeros((h, w), dtype=np.float32)
    inv_2s2, inv_2r2 = -0.5 / (sigma_s ** 2), -0.5 / (sigma_r ** 2)
    for dy in range(-radius, radius + 1):
        for dx in range(-radius, radius + 1):
            ws = np.float32(math.exp((dx * dx + dy * dy) * inv_2s2))
            gs = g_pad[radius + dy:radius + dy + h, radius + dx:radius + dx + w]
            ss = s_pad[radius + dy:radius + dy + h, radius + dx:radius + dx + w]
            wt = ws * np.exp(((gs - guide) ** 2) * inv_2r2)
            num += wt * ss
            den += wt
    return num / np.maximum(den, 1e-6)


def frankot_chellappa(
    dx_east: np.ndarray,
    dy_south: np.ndarray,
    res: float = 3.0,
    reg: float = 2e-3,
) -> np.ndarray:
    h, w = dx_east.shape
    pdx, pdy = np.pad(dx_east, ((0, h), (0, w)), mode="reflect"), np.pad(dy_south, ((0, h), (0, w)), mode="reflect")
    ph, pw = pdx.shape
    wx, wy = 2.0 * np.pi * np.fft.fftfreq(pw, d=res)[None, :], 2.0 * np.pi * np.fft.fftfreq(ph, d=res)[:, None]
    f_z = (-1j * wx * np.fft.fft2(pdx) - 1j * wy * np.fft.fft2(pdy)) / (wx ** 2 + wy ** 2 + reg)
    f_z[0, 0] = 0.0
    return np.real(np.fft.ifft2(f_z))[:h, :w].astype(np.float32)


def sculpt_traverses(
    dem: np.ndarray,
    tf: rasterio.Affine,
    pistes: gpd.GeoDataFrame,
    roads: gpd.GeoDataFrame,
    exclude_piste_ids: set[int] | None = None,
    force_piste_ids: set[int] | None = None,
    force_road_ids: set[int] | None = None,
) -> np.ndarray:
    """Identify contour-following horizontal ski traverses and sculpt clean U-benches."""
    excl = exclude_piste_ids or set()
    f_pistes = force_piste_ids or set()
    f_roads = force_road_ids or set()
    h, w = dem.shape
    dy, dx = np.gradient(dem, 3.0, 3.0)
    slope_mag = np.hypot(dx, dy)

    cand_lines: list[tuple[LineString, bool]] = []
    for _, r in pistes.iterrows():
        if r.geometry.geom_type == "LineString":
            oid = int(r["osm_id"])
            if oid in excl or str(r.get("difficulty", "") or "") == "freeride":
                continue
            cand_lines.append((r.geometry, oid in f_pistes))
    for _, r in roads.iterrows():
        if r.geometry.geom_type == "LineString" and int(r["osm_id"]) in f_roads:
            cand_lines.append((r.geometry, True))

    pts_x, pts_y, pts_z, pts_w = [], [], [], []
    ds_step = 1.5
    for line, force_keep in cand_lines:
        if line.length < 35.0:
            continue
        s_vals = np.arange(0.0, line.length + 0.1, ds_step)
        coords = np.array([[p.x, p.y] for p in (line.interpolate(s) for s in s_vals)], dtype=np.float64)
        cc = np.clip(((coords[:, 0] - tf.c) / tf.a).astype(int), 0, w - 1)
        rr = np.clip(((coords[:, 1] - tf.f) / tf.e).astype(int), 0, h - 1)
        z_raw = dem[rr, cc].astype(np.float64)
        dz_ds = np.abs(np.gradient(gaussian_filter1d(z_raw, sigma=8.0, mode="nearest"), ds_step))
        keep = (dz_ds <= (0.21 if force_keep else 0.18)) & (slope_mag[rr, cc] >= 0.14)
        keep_f = gaussian_filter1d(keep.astype(np.float32), sigma=3.0) > 0.45

        idx, n_pts = 0, len(s_vals)
        while idx < n_pts:
            if not keep_f[idx]:
                idx += 1
                continue
            end = idx
            while end < n_pts and keep_f[end]:
                end += 1
            if (end - idx) * ds_step >= 40.0:
                sc = coords[idx:end]
                sz = gaussian_filter1d(z_raw[idx:end], sigma=8.0, mode="nearest")
                n_s = len(sc)
                sw = np.ones(n_s, dtype=np.float32)
                tn = min(10, n_s // 3)
                if tn > 0:
                    ramp = 0.5 * (1.0 - np.cos(np.pi * np.arange(1, tn + 1) / (tn + 1)))
                    sw[:tn] = ramp
                    sw[-tn:] = ramp[::-1]
                pts_x.extend(sc[:, 0].tolist())
                pts_y.extend(sc[:, 1].tolist())
                pts_z.extend(sz.tolist())
                pts_w.extend(sw.tolist())
            idx = end

    if not pts_x:
        return dem.copy()

    ax, ay, az, aw = np.array(pts_x), np.array(pts_y), np.array(pts_z), np.array(pts_w, dtype=np.float32)
    tree = cKDTree(np.column_stack([ax, ay]))
    gx, gy = np.meshgrid(tf.c + (np.arange(w) + 0.5) * tf.a, tf.f + (np.arange(h) + 0.5) * tf.e)
    flat_half_w, outer_half_w, cup_depth = 3.0, 9.0, 0.65
    dists, idxs = tree.query(np.column_stack([gx.ravel(), gy.ravel()]), k=3, distance_upper_bound=outer_half_w)
    d0 = dists[:, 0].reshape(h, w)
    mask = np.isfinite(d0) & (d0 < outer_half_w)
    vflat = mask.ravel()
    ds, isub = dists[vflat], idxs[vflat]
    wk = np.where(np.isfinite(ds), 1.0 / np.maximum(ds, 0.5), 0.0)
    isafe = np.where(np.isfinite(ds), isub, 0)
    zc, ew = np.zeros(len(gx.ravel()), dtype=np.float32), np.zeros(len(gx.ravel()), dtype=np.float32)
    zc[vflat] = (wk * az[isafe]).sum(axis=1) / np.maximum(wk.sum(axis=1), 1e-6)
    ew[vflat] = (wk * aw[isafe]).sum(axis=1) / np.maximum(wk.sum(axis=1), 1e-6)
    z_bench = zc.reshape(h, w) - cup_depth * (1.0 - np.clip(d0 / flat_half_w, 0.0, 1.0) ** 2)
    u = np.clip((d0 - flat_half_w) / (outer_half_w - flat_half_w), 0.0, 1.0)
    bw = np.where(mask, np.where(d0 <= flat_half_w, 1.0, 0.5 * (1.0 + np.cos(np.pi * u))), 0.0) * ew.reshape(h, w)
    return ((1.0 - bw) * dem + bw * z_bench).astype(np.float32)


def run_heightmaps(
    cfg: dict[str, Any],
    cfg_path: Path | None,
    data_dir: Path,
    refresh_osm: bool = False,
    keep_interim: bool = False,
) -> dict[str, Path]:
    gem_res = float(cfg["project"]["gem15_resolution_m"])
    target_res = float(cfg["project"]["target_resolution_m"])
    buf_m = float(cfg["project"]["buffer_m"])
    osm_cfg = cfg.get("osm", {})
    exclude_piste_ids = {int(x) for x in osm_cfg.get("exclude_piste_ids", [])}
    force_piste_ids = {int(x) for x in osm_cfg.get("force_traverse_piste_ids", [])}
    force_road_ids = {int(x) for x in osm_cfg.get("force_traverse_road_ids", [])}
    do_sculpt = bool(osm_cfg.get("sculpt_traverses", True))
    user_agent = f"{cfg['project'].get('name', 'TerrainBuilder')}/1.0"

    tmp_dir = data_dir / "_tmp_build"
    proc_dir = data_dir / "processed"
    tmp_dir.mkdir(parents=True, exist_ok=True)
    proc_dir.mkdir(parents=True, exist_ok=True)

    try:
        osm = step1_osm_roi(cfg, cfg_path, data_dir, refresh_osm)
        if exclude_piste_ids:
            osm["pistes"] = osm["pistes"][~osm["pistes"]["osm_id"].isin(exclude_piste_ids)].copy()
        pistes_cleared = osm["pistes"][osm["pistes"]["difficulty"] != "freeride"].copy()

        gem = fetch_gem15_buffered(cfg)
        crs = gem["crs"]
        scale_r = int(round(gem_res / target_res))
        h15_b, w15_b = gem["dtm_b"].shape
        h3_b, w3_b = h15_b * scale_r, w15_b * scale_r
        tf_3_buf = from_bounds(*gem["buf_bounds"], w3_b, h3_b)
        pad_3 = int(round(buf_m / target_res))
        h3_r, w3_r = h3_b - 2 * pad_3, w3_b - 2 * pad_3
        tf_3_roi = from_bounds(*gem["roi_bounds"], w3_r, h3_r)
        h1_r, w1_r = gem["h15_roi"] * 15, gem["w15_roi"] * 15
        tf_1_roi = from_bounds(*gem["roi_bounds"], w1_r, h1_r)

        esri_src, esri_tf = fetch_esri_mosaic_3857(gem["buf_bounds"], crs, zoom=16, user_agent=user_agent)
        esri_3_buf = warp_grid(esri_src, esri_tf, "EPSG:3857", (h3_b, w3_b), tf_3_buf, crs, Resampling.bilinear)
        esri_1_roi = warp_grid(esri_src, esri_tf, "EPSG:3857", (h1_r, w1_r), tf_1_roi, crs, Resampling.lanczos)
        write_tif(tmp_dir / "esri_rgb_3m_buf.tif", esri_3_buf, tf_3_buf, crs, "uint8")
        s2 = fetch_sentinel2_cues(cfg["roi"]["wgs84_bbox"], (h3_b, w3_b), tf_3_buf, crs)

        dy15, dx15 = np.gradient(gem["dtm_b"], gem_res, gem_res)
        sig_veg_15 = np.sqrt(
            np.maximum(0.0, gem["std_b"] ** 2 - ((gem_res / math.sqrt(12.0)) * np.hypot(dx15, dy15)) ** 2)
        ).astype(np.float32)
        chm95_15 = np.clip(gem["p95_b"] - gem["dtm_b"], 0.0, 40.0).astype(np.float32)
        chm_m_15 = np.clip(gem["dsm_b"] - gem["dtm_b"], 0.0, 35.0).astype(np.float32)
        chm50_15 = np.clip(gem["p50_b"] - gem["dtm_b"], 0.0, 35.0).astype(np.float32)

        chm95_3b = warp_grid(chm95_15, gem["tf_buf"], crs, (h3_b, w3_b), tf_3_buf, crs)
        chm_m_3b = warp_grid(chm_m_15, gem["tf_buf"], crs, (h3_b, w3_b), tf_3_buf, crs)
        sig_3b = warp_grid(sig_veg_15, gem["tf_buf"], crs, (h3_b, w3_b), tf_3_buf, crs)

        rgb_f = esri_3_buf.astype(np.float32) / 255.0
        esri_lum = 0.299 * rgb_f[0] + 0.587 * rgb_f[1] + 0.114 * rgb_f[2]
        esri_tex = np.clip(
            np.sqrt(np.maximum(0.0, uniform_filter(esri_lum ** 2, 5) - uniform_filter(esri_lum, 5) ** 2)) / 0.07,
            0.0,
            1.0,
        )
        s_esri_pre = 0.6 * np.clip((0.46 - esri_lum) / 0.24, 0.0, 1.0) + 0.4 * esri_tex

        m_blds_b = rasterize_geoms(osm["buildings"], 5.0, (h3_b, w3_b), tf_3_buf)
        m_lifts_b = rasterize_geoms(osm["lifts"], 6.0, (h3_b, w3_b), tf_3_buf)
        m_pistes_b = rasterize_geoms(pistes_cleared, 6.0, (h3_b, w3_b), tf_3_buf)
        m_roads_b = rasterize_geoms(osm["roads"], 3.0, (h3_b, w3_b), tf_3_buf)
        m_water_b = rasterize_geoms(osm["waterways"], 3.0, (h3_b, w3_b), tf_3_buf)
        m_flat_b = (m_blds_b | m_roads_b).astype(np.float32)

        fp_pre = (
            0.40 * np.clip((chm95_3b - 2.5) / 5.5, 0.0, 1.0)
            + 0.20 * np.clip((chm_m_3b - 1.0) / 3.5, 0.0, 1.0)
            + 0.15 * np.clip((sig_3b - 0.6) / 1.8, 0.0, 1.0)
            + 0.15 * np.clip((s2["ndvi_sum"] - 0.45) / 0.30, 0.0, 1.0)
            + 0.10 * s_esri_pre
        )
        excl_b = m_blds_b | m_lifts_b | m_pistes_b | m_roads_b
        fm_pre = (fp_pre >= 0.42) & (chm95_3b >= 2.5) & (~excl_b)
        fm_pre = (binary_closing(binary_opening(fm_pre, structure=np.ones((3, 3))), structure=np.ones((3, 3))) & (~excl_b)).astype(np.float32)

        print("[DTM] Running mass-conserving 15m -> 3m upscaling...")
        t1_b = project_mass_conserving(
            warp_grid(gem["dtm_b"], gem["tf_buf"], crs, (h3_b, w3_b), tf_3_buf, crs, Resampling.cubic),
            gem["dtm_b"],
            gem["tf_buf"],
            tf_3_buf,
            crs,
        )
        open_smooth = gaussian_filter(1.0 - fm_pre, sigma=2.0)
        hp1 = t1_b - gaussian_filter(t1_b, sigma=4.0)
        delta_g = (joint_bilateral_filter(esri_lum, hp1) - hp1) * open_smooth * 0.75
        delta_f = (gaussian_filter(t1_b, sigma=2.0) - t1_b) * gaussian_filter(m_flat_b, sigma=1.0) * 0.60
        stream_c = -0.9 * gaussian_filter(m_water_b.astype(np.float32), sigma=1.1)
        t2_b = project_mass_conserving(t1_b + delta_g + delta_f + stream_c, gem["dtm_b"], gem["tf_buf"], tf_3_buf, crs)

        az_r, el_r = math.radians(s2["sun_azimuth"]), math.radians(s2["sun_elevation"])
        sx_s, sy_s, sz_s = math.sin(az_r) * math.cos(el_r), math.cos(az_r) * math.cos(el_r), math.sin(el_r)
        dys, dxe = np.gradient(t2_b, 3.0, 3.0)
        i_sim = np.clip((-dxe * sx_s - (-dys) * sy_s + sz_s) / np.sqrt(1.0 + dxe ** 2 + dys ** 2), 0.05, 1.0)
        i_obs = np.clip(s2["snow_lum"] + 0.15 * (esri_lum - gaussian_filter(esri_lum, sigma=4.0)), 0.0, 1.2)
        snow_mask = gaussian_filter(open_smooth * np.clip((s2["snow_lum"] - 0.30) / 0.25, 0.0, 1.0), sigma=1.5)
        fit = snow_mask > 0.65
        a_alb, b_alb = (
            np.linalg.lstsq(np.vstack([i_sim[fit], np.ones(fit.sum())]).T, i_obs[fit], rcond=None)[0]
            if fit.sum() > 500
            else (0.6, 0.1)
        )
        a_alb = float(np.clip(a_alb, 0.25, 1.5))
        di_hp = (
            np.clip(
                ((i_obs - (a_alb * i_sim + b_alb)) / a_alb)
                - gaussian_filter((i_obs - (a_alb * i_sim + b_alb)) / a_alb, sigma=6.0),
                -0.35,
                0.35,
            )
            * snow_mask
        )
        dz_sfs = frankot_chellappa(0.85 * di_hp * sx_s, -0.85 * di_hp * sy_s, res=3.0, reg=2e-3)
        dz_sfs = np.clip(dz_sfs - gaussian_filter(dz_sfs, sigma=6.0), -2.0, 2.0) * snow_mask
        t3_b = project_mass_conserving(t2_b + dz_sfs, gem["dtm_b"], gem["tf_buf"], tf_3_buf, crs)

        sl_r = slice(pad_3, h3_b - pad_3)
        sl_c = slice(pad_3, w3_b - pad_3)
        dtm_roi_raw = t3_b[sl_r, sl_c]
        dtm_3_roi = (
            sculpt_traverses(
                dtm_roi_raw,
                tf_3_roi,
                osm["pistes"],
                osm["roads"],
                exclude_piste_ids=exclude_piste_ids,
                force_piste_ids=force_piste_ids,
                force_road_ids=force_road_ids,
            )
            if do_sculpt
            else dtm_roi_raw.astype(np.float32)
        )
        dtm_out = proc_dir / "dtm_3m.tif"
        write_tif(dtm_out, dtm_3_roi, tf_3_roi, crs, "float32", nodata=np.nan)
        blk = dtm_3_roi.reshape(gem["h15_roi"], 5, gem["w15_roi"], 5).mean(axis=(1, 3))
        rmse = float(np.sqrt(np.mean((blk - gem["dtm_roi"]) ** 2)))
        print(f"[DTM] Saved {dtm_out} | range={dtm_3_roi.min():.1f}..{dtm_3_roi.max():.1f}m | mass_RMSE={rmse:.4f}m")

        print("[FOREST] Computing 3 m tree_mask, canopy_height, canopy_density...")
        chm95_r = warp_grid(chm95_15, gem["tf_buf"], crs, (h3_r, w3_r), tf_3_roi, crs)
        chm_m_r = warp_grid(chm_m_15, gem["tf_buf"], crs, (h3_r, w3_r), tf_3_roi, crs)
        chm50_r = warp_grid(chm50_15, gem["tf_buf"], crs, (h3_r, w3_r), tf_3_roi, crs)
        sig_r = warp_grid(sig_veg_15, gem["tf_buf"], crs, (h3_r, w3_r), tf_3_roi, crs)

        rgb1 = esri_1_roi.astype(np.float32) / 255.0
        lum_blocks = (0.299 * rgb1[0] + 0.587 * rgb1[1] + 0.114 * rgb1[2]).reshape(h3_r, 3, w3_r, 3)
        e_lum3, e_std3 = lum_blocks.mean(axis=(1, 3)), lum_blocks.std(axis=(1, 3))
        ndvi_r, snow_r = s2["ndvi_sum"][sl_r, sl_c], s2["snow_lum"][sl_r, sl_c]

        s_snow_open = np.clip((snow_r - 0.42) / 0.25, 0.0, 1.0)
        s_esri = 0.65 * np.clip((0.46 - e_lum3) / 0.22, 0.0, 1.0) + 0.35 * np.clip(e_std3 / 0.055, 0.0, 1.0)
        forest_prob = np.clip(
            0.38 * np.clip((chm95_r - 2.5) / 5.5, 0.0, 1.0)
            + 0.18 * np.clip((chm_m_r - 1.0) / 3.5, 0.0, 1.0)
            + 0.14 * np.clip((sig_r - 0.5) / 1.8, 0.0, 1.0)
            + 0.12 * np.clip((ndvi_r - 0.45) / 0.30, 0.0, 1.0)
            + 0.18 * s_esri
            - 0.25 * s_snow_open,
            0.0,
            1.0,
        ).astype(np.float32)

        ski_tracks = (
            osm["roads"][osm["roads"]["osm_id"].isin(force_road_ids)]
            if force_road_ids
            else osm["roads"].iloc[0:0]
        )
        excl_r = (
            rasterize_geoms(osm["buildings"], 4.0, (h3_r, w3_r), tf_3_roi)
            | rasterize_geoms(osm["lifts"], 5.0, (h3_r, w3_r), tf_3_roi)
            | rasterize_geoms(pistes_cleared, 2.5, (h3_r, w3_r), tf_3_roi)
            | rasterize_geoms(ski_tracks, 2.5, (h3_r, w3_r), tf_3_roi)
            | rasterize_geoms(osm["roads"], 2.0, (h3_r, w3_r), tf_3_roi)
        )
        raw_forest = (forest_prob >= 0.38) & (chm95_r >= 2.5) & (~excl_r)
        tree_mask = (binary_opening(binary_closing(raw_forest, structure=np.ones((3, 3))), structure=np.ones((2, 2))) & (~excl_r)).astype(np.uint8)
        canopy_height = np.where(tree_mask > 0, np.clip(chm95_r, 4.0, 32.0), 0.0).astype(np.float32)
        fill_ratio = np.clip((chm50_r + 0.5) / np.maximum(chm95_r, 2.0), 0.1, 1.0)
        dark_dens = np.clip(1.0 - s_snow_open, 0.25, 1.0)
        canopy_density = np.where(tree_mask > 0, np.clip(0.55 * fill_ratio + 0.45 * dark_dens, 0.15, 1.0), 0.0).astype(np.float32)

        tm_out = proc_dir / "tree_mask_3m.tif"
        ch_out = proc_dir / "canopy_height_3m.tif"
        cd_out = proc_dir / "canopy_density_3m.tif"
        write_tif(tm_out, tree_mask, tf_3_roi, crs, "uint8")
        write_tif(ch_out, canopy_height, tf_3_roi, crs, "float32")
        write_tif(cd_out, canopy_density, tf_3_roi, crs, "float32")
        print(f"[FOREST] Forest cover={tree_mask.mean()*100:.1f}% ({int(tree_mask.sum()):,} px @ 3m)")

        return {
            "dtm_3m": dtm_out,
            "tree_mask_3m": tm_out,
            "canopy_height_3m": ch_out,
            "canopy_density_3m": cd_out,
        }
    finally:
        if not keep_interim and tmp_dir.exists():
            shutil.rmtree(tmp_dir, ignore_errors=True)
            print(f"[CLEAN] Removed temporary build directory {tmp_dir}")


def main() -> None:
    parser = argparse.ArgumentParser(description="Build 3 m heightmap and forest rasters from GEM-15 + OSM + imagery.")
    parser.add_argument("--config", type=Path, required=True, help="Path to location YAML config.")
    parser.add_argument("--data-dir", type=Path, default=DEFAULT_DATA_DIR, help="Working/output directory for terrain_builder data.")
    parser.add_argument("--refresh-osm", action="store_true", help="Re-query Overpass API even if cached JSON exists.")
    parser.add_argument("--keep-interim", action="store_true", help="Keep temporary files in <data-dir>/_tmp_build/.")
    args = parser.parse_args()

    cfg = load_config(args.config)
    run_heightmaps(
        cfg=cfg,
        cfg_path=args.config,
        data_dir=args.data_dir,
        refresh_osm=args.refresh_osm,
        keep_interim=args.keep_interim,
    )


if __name__ == "__main__":
    main()
