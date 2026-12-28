/**
 * Per-texture WebP conversion settings for files in `web/public/assets/`.
 *
 * Options per entry:
 * - `webp` (boolean): When `true`, serve/emit `<name>.webp` and omit the source file from `dist/assets/`.
 * - `lossless` (boolean): Use lossless WebP compression (recommended for crisp SDF/mask thresholds).
 * - `nearLossless` (boolean): Apply near-lossless preprocessing when `lossless` is enabled.
 * - `quality` (number, 1-100): Compression quality (lossy quality or lossless compression level).
 * - `effort` (number, 0-6): CPU effort for encoding (defaults to 6 on build, 4 in dev).
 * - `stripAlpha` (boolean): Drop unused alpha channel via `removeAlpha()` without premultiplying RGB.
 * - `smartSubsample` (boolean): Use high-quality chroma subsampling for lossy WebP.
 */
export default {
  'terrain_normal_3m.png': {
    webp: true,
    lossless: false,
    quality: 90,
    smartSubsample: true,
  },
  'terrain_surface_3m.png': {
    webp: true,
    lossless: false,
    quality: 90,
    stripAlpha: true,
    smartSubsample: true,
  },
  'terrain_road_3m.png': {
    webp: true,
    lossless: true,
    quality: 100,
  },
  'terrain_stream_sdf.png': {
    webp: true,
    lossless: true,
    quality: 100,
  },
  'terrain_carve_mask.png': {
    webp: true,
    lossless: true,
    quality: 100,
  },
  'terrain_carve_tracks.png': {
    webp: true,
    lossless: true,
    nearLossless: true,
    quality: 55,
  },
  'terrain_snow_detail.png': {
    webp: true,
    lossless: true,
    nearLossless: true,
    quality: 70,
  },
  'terrain_snow_grain.png': {
    webp: true,
    lossless: true,
    nearLossless: true,
    quality: 65,
  },
  'terrain_summer_1_5m.jpg': {
    webp: true,
    lossless: false,
    quality: 86,
    smartSubsample: true,
  },
};
