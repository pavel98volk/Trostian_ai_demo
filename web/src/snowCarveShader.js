import * as THREE from 'three';

export const SNOW_CARVE_DEFAULTS = Object.freeze({
  strength: 1.0,
  hills: 1.0,
  scale: 1.0,
});

function createFallbackMaskTexture() {
  // Neutral RGB: R = 0 (unskied), G/B = 128 (0.0 direction)
  const tex = new THREE.DataTexture(
    new Uint8Array([0, 128, 128, 255]),
    1,
    1,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = true;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function createFallbackCarveRgbaTexture() {
  // Neutral derivative (128, 128 = 0.0 slope), neutral state/height (128)
  const tex = new THREE.DataTexture(
    new Uint8Array([128, 128, 128, 255]),
    1,
    1,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = false;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

const FALLBACK_MASK_TEX = createFallbackMaskTexture();
const FALLBACK_CARVE_RGBA_TEX = createFallbackCarveRgbaTexture();

export function createSnowCarveUniforms({
  strength = 0.0,
  hills = SNOW_CARVE_DEFAULTS.hills,
  scale = SNOW_CARVE_DEFAULTS.scale,
  maskTex = FALLBACK_MASK_TEX,
  tracksTex = FALLBACK_CARVE_RGBA_TEX,
  detailTex = FALLBACK_CARVE_RGBA_TEX,
  grainTex = FALLBACK_CARVE_RGBA_TEX,
} = {}) {
  return {
    uSnowCarveStrength: { value: strength },
    uSnowCarveHills: { value: hills },
    uSnowCarveScale: { value: scale },
    uCarveMaskMap: { value: maskTex },
    uCarveTracksMap: { value: tracksTex },
    uSnowDetailMap: { value: detailTex },
    uSnowGrainMap: { value: grainTex },
  };
}

/**
 * Configures the pre-feathered RGB carve mask (`R` = ski corridor weight, `GB` = downhill dir).
 * `flipY = true` aligns with `vSurfUv` and `terrain_surface_3m.png`.
 */
export function configureCarveMaskTexture(tex) {
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = true;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Configures pre-baked linear derivative/relief snow textures.
 * `flipY = false` preserves Python row-0-top derivative sign (`G` = dH/dv_tex).
 */
export function configureCarveDetailTexture(tex, maxAnisotropy = 2, anisoCap = 2) {
  tex.colorSpace = THREE.NoColorSpace;
  tex.flipY = false;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.min(anisoCap, maxAnisotropy || anisoCap);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Compact, cache-friendly GLSL for High-graphics Mount Trostian skied-out snow:
 * - Layer A: 1 tap of `uSnowDetailMap` for gentle broad ungroomed Carpathian moguls/drifts
 * - Layer B: Route-only skied-out swaths & pushed-crud state from `uCarveTracksMap` aligned to
 *            baked downhill route direction (`uCarveMaskMap.gb`). Completely skipped when
 *            `uCarveMaskMap.r <= 0.005` (~94% of terrain).
 * - Layer C: 1 tap (< 34u) of `uSnowGrainMap` for crisp granular snow / diorama flock,
 *            boosted on pushed crud berms and suppressed inside smooth scraped skidded swaths.
 */
export function getSnowCarveCommonGlsl() {
  return /* glsl */ `
        // Exact neutral center (128 / 255) so undisturbed flat snow yields 0.0 slope/state
        const float CARVE_ZERO = 0.5019608;
        const float HILL_SLOPE_GAIN = 0.22;
        const float GRAIN_SLOPE_GAIN = 0.24;
        const float TRACK_SLOPE_GAIN = 0.56;
        // 1 / 3.2u = 32m physical tile span
        const float TRACK_INV_TILE_U = 0.3125;
        // 1 / 0.75u = 7.5m physical tile span
        const float GRAIN_INV_TILE_U = 1.333333;

        // Deadzone strips +/-2 lsb compression drift so flat snow stays strictly 0.0 slope
        vec2 decodeSlope(vec2 rg) {
          vec2 v = (rg - CARVE_ZERO) * 2.007874;
          return max(vec2(0.0), abs(v) - 0.018) * sign(v);
        }

        // Single hardware-mipmapped skied-swath + scraped/crud state sample rotated into world XZ
        vec4 sampleTrackSector(vec2 p, float sectorIdx, float scale, float invSqrtS) {
          float ang = sectorIdx * 0.52359878;
          vec2 dir = vec2(cos(ang), sin(ang));
          vec2 perp = vec2(-dir.y, dir.x);
          float u = dot(p, dir);
          float v = dot(p, perp);

          float tileFreq = TRACK_INV_TILE_U * scale;
          vec2 uv1 = vec2(v, u) * tileFreq + vec2(sectorIdx * 0.17, sectorIdx * 0.29);
          vec3 t1 = texture2D(uCarveTracksMap, uv1).rgb;

          vec2 d1 = decodeSlope(t1.rg) * (TRACK_SLOPE_GAIN * invSqrtS);
          vec2 g = perp * d1.x + dir * d1.y;
          // Signed state: < 0 smooth scraped lane, > 0 pushed loose crud berm
          float state = (t1.b - CARVE_ZERO) * 2.007874;
          state = max(0.0, abs(state) - 0.016) * sign(state);

          return vec4(state, g.x, g.y, abs(state));
        }

        // Broad moguls + route-aligned skied swaths + crisp granular snow / diorama flock
        void evalSnowCarveField(
          vec2 p,
          vec2 fallDir,
          vec3 maskRgb,
          float viewDist,
          float strength,
          float hillsAmt,
          float scale,
          out vec2 outGradXZ,
          out float outScraped,
          out float outCrud,
          out float outRelief,
          out float outCrest
        ) {
          float s = max(scale, 0.25);
          float invSqrtS = inversesqrt(s);
          float trackZoneMask = maskRgb.r;
          float hillFade = smoothstep(66.0, 18.0, viewDist) * hillsAmt;
          float carveFade = smoothstep(58.0, 12.0, viewDist) * trackZoneMask;
          float grainFade = smoothstep(34.0, 8.0, viewDist);

          vec2 gradXZ = vec2(0.0);
          float reliefH = 0.0;
          float hillH = 0.5;
          float crestMask = 0.0;
          float scrapedAmt = 0.0;
          float crudAmt = 0.0;

          // Layer A: Gentle broad rounded ungroomed moguls/drifts (1 tap everywhere on snow)
          if (hillFade > 0.005) {
            vec3 hill = texture2D(uSnowDetailMap, p * (0.112 * s)).rgb;
            vec2 hd = decodeSlope(hill.rg) * (HILL_SLOPE_GAIN * invSqrtS * hillFade);
            hillH = hill.b;
            gradXZ += hd;
            reliefH += (hillH - 0.5) * 0.42 * hillFade;
            crestMask = smoothstep(0.56, 0.90, hillH) * hillFade;
          }

          // Layer B: Route-only skied-out swaths & pushed crud (~88% of skied pixels run 1 tap; 0 taps off-piste)
          if (carveFade > 0.005) {
            vec2 rawDir = (maskRgb.gb - CARVE_ZERO) * 2.007874;
            float dLen = length(rawDir);
            vec2 skiDir = dLen > 0.15 ? (rawDir / dLen) : fallDir;

            float mogulMod = mix(1.08, 0.68, smoothstep(0.58, 0.92, hillH));
            float ang = atan(skiDir.y, skiDir.x);
            if (ang < 0.0) ang += 3.14159265;
            float sector = ang * 1.9098593;
            float i0 = floor(sector);
            float i1 = mod(i0 + 1.0, 6.0);
            float t = smoothstep(0.44, 0.56, fract(sector));
            float w0 = 1.0 - t;
            float w1 = t;
            float kBase = carveFade * mogulMod;
            float trackState = 0.0;

            if (w0 > 0.01) {
              vec4 tr0 = sampleTrackSector(p, i0, s, invSqrtS);
              float kw0 = w0 * kBase;
              trackState += tr0.x * kw0;
              gradXZ += tr0.yz * kw0;
            }
            if (w1 > 0.01) {
              vec4 tr1 = sampleTrackSector(p, i1, s, invSqrtS);
              float kw1 = w1 * kBase;
              trackState += tr1.x * kw1;
              gradXZ += tr1.yz * kw1;
            }
            scrapedAmt = clamp(-trackState, 0.0, 1.0);
            crudAmt = clamp(trackState, 0.0, 1.0);
            reliefH += clamp(trackState, -1.0, 1.0) * 0.28 * carveFade;
          }

          // Layer C: Close-up crisp granular snow / diorama flock (1 tap only within 34u)
          if (grainFade > 0.005) {
            vec3 grain = texture2D(uSnowGrainMap, p * (GRAIN_INV_TILE_U * s)).rgb;
            float grainBase = 0.28 * hillsAmt;
            float grainWeight = (grainBase + 0.38 * trackZoneMask + 1.05 * crudAmt) * mix(1.0, 0.30, scrapedAmt);
            vec2 gd = decodeSlope(grain.rg) * (GRAIN_SLOPE_GAIN * grainWeight * invSqrtS * grainFade);
            gradXZ += gd;
            reliefH += (grain.b - 0.5) * 0.18 * grainWeight * grainFade;
          }

          gradXZ *= strength;
          float gLen = length(gradXZ);
          if (gLen > 0.0001) {
            gradXZ *= 1.0 / (1.0 + 0.50 * gLen);
          }

          outGradXZ = gradXZ;
          outScraped = clamp(scrapedAmt * strength, 0.0, 1.0);
          outCrud = clamp(crudAmt * strength, 0.0, 1.0);
          outRelief = clamp(reliefH * strength, -1.0, 1.0);
          outCrest = clamp(crestMask, 0.0, 1.0);
        }`;
}
