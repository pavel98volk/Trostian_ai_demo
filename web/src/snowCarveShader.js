import * as THREE from 'three';

export const SNOW_CARVE_DEFAULTS = Object.freeze({
  strength: 1.0,
  hills: 1.0,
  scale: 1.0,
});

function createFallbackMaskTexture() {
  const tex = new THREE.DataTexture(new Uint8Array([0]), 1, 1, THREE.RedFormat, THREE.UnsignedByteType);
  tex.colorSpace = THREE.NoColorSpace;
  tex.unpackAlignment = 1;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

function createFallbackSdfTexture() {
  // s = +1.0 (encoded as 255) = outside every groove so zero phantom lines appear before async load
  const tex = new THREE.DataTexture(
    new Uint8Array([255, 255, 255, 255]),
    1,
    1,
    THREE.RGBAFormat,
    THREE.UnsignedByteType
  );
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

const FALLBACK_MASK_TEX = createFallbackMaskTexture();
const FALLBACK_SDF_TEX = createFallbackSdfTexture();

export function createSnowCarveUniforms({
  strength = 0.0,
  hills = SNOW_CARVE_DEFAULTS.hills,
  scale = SNOW_CARVE_DEFAULTS.scale,
  maskTex = FALLBACK_MASK_TEX,
  sdfTex = FALLBACK_SDF_TEX,
} = {}) {
  return {
    uSnowCarveStrength: { value: strength },
    uSnowCarveHills: { value: hills },
    uSnowCarveScale: { value: scale },
    uCarveMaskMap: { value: maskTex },
    uCarveSdfMap: { value: sdfTex },
  };
}

/**
 * Decodes the 3-value (`0, 128, 255`) carve mask image into a single-channel R8 Uint8Array,
 * runs a fast separable box blur on the client (~3.2 m feather), and returns a DataTexture.
 */
export function createBlurredCarveMaskTexture(image, { passes = 2, radius = 2 } = {}) {
  const w = image.naturalWidth || image.width;
  const h = image.naturalHeight || image.height;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(image, 0, 0, w, h);
  const rgba = ctx.getImageData(0, 0, w, h).data;

  let src = new Uint8Array(w * h);
  let dst = new Uint8Array(w * h);
  for (let i = 0; i < w * h; i++) {
    src[i] = rgba[i * 4];
  }

  const kSize = radius * 2 + 1;
  const invK = 1.0 / kSize;

  for (let p = 0; p < passes; p++) {
    // Horizontal box pass
    for (let y = 0; y < h; y++) {
      const rowOff = y * w;
      let sum = 0;
      for (let x = -radius; x <= radius; x++) {
        const cx = x < 0 ? 0 : x >= w ? w - 1 : x;
        sum += src[rowOff + cx];
      }
      dst[rowOff] = Math.round(sum * invK);
      for (let x = 1; x < w; x++) {
        const addX = x + radius < w ? x + radius : w - 1;
        const subX = x - radius - 1 >= 0 ? x - radius - 1 : 0;
        sum += src[rowOff + addX] - src[rowOff + subX];
        dst[rowOff + x] = Math.round(sum * invK);
      }
    }

    // Vertical box pass (swap back into src)
    for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let y = -radius; y <= radius; y++) {
        const cy = y < 0 ? 0 : y >= h ? h - 1 : y;
        sum += dst[cy * w + x];
      }
      src[x] = Math.round(sum * invK);
      for (let y = 1; y < h; y++) {
        const addY = y + radius < h ? y + radius : h - 1;
        const subY = y - radius - 1 >= 0 ? y - radius - 1 : 0;
        sum += dst[addY * w + x] - dst[subY * w + x];
        src[y * w + x] = Math.round(sum * invK);
      }
    }
  }

  const tex = new THREE.DataTexture(src, w, h, THREE.RedFormat, THREE.UnsignedByteType);
  tex.flipY = true;
  tex.unpackAlignment = 1; // Critical: 1-byte RedFormat texture width may not be a multiple of 4
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.ClampToEdgeWrapping;
  tex.wrapT = THREE.ClampToEdgeWrapping;
  tex.minFilter = THREE.LinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

export function configureCarveSdfTexture(tex, maxAnisotropy = 4) {
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter;
  tex.anisotropy = Math.min(4, maxAnisotropy || 4);
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates compact GLSL helpers for High graphics carved snow:
 * - Layer A: Broad rounded snow hills (applied equally everywhere on snow)
 * - Layer B: Seamless 3-channel continuous SDF tile sampled at dual incommensurate scales
 *   (1.0x and 0.618x mirrored/rotated) for 6 chaotic, crossing, vector-sharp ski & snowboard layers
 * Expects `valueNoiseGrad(vec2)` to already be declared in `#include <common>`.
 */
export function getSnowCarveCommonGlsl() {
  return /* glsl */ `
        // Compact-support polynomial groove-and-berm profile for a single signed distance sM (meters)
        vec4 evalSingleSdfGroove(float sM, float hwM, float pxFootprintM, float ampW, float depthScale, vec2 gradDirXZ) {
          float hwEff = max(hwM, pxFootprintM * 0.60);
          float d = sM / hwEff;
          float d2 = d * d;
          float u2 = d2 * 0.3333333;
          if (u2 >= 1.0) return vec4(0.0);

          float aaAtten = clamp(hwM / hwEff, 0.20, 1.0);
          float w = ampW * aaAtten;
          float q = 1.0 - u2;
          float prof = (4.5 * u2 - 1.0) * q * q;
          float dProf_ds = q * (6.5 - 13.5 * u2) * (2.0 * d) / (3.0 * hwEff);
          float gq = max(0.0, 1.0 - d2 * 0.85);
          float groove = gq * gq;

          vec2 gXZ = gradDirXZ * (dProf_ds * depthScale * w);
          return vec4(prof * w, gXZ.x, gXZ.y, groove * w);
        }

        // Twin-ski (close up) smoothly merging into a crisp single groove at medium distance
        vec4 evalSdfTrackProfile(
          float sM,
          float hwM,
          float pxFootprintM,
          bool isTwinSki,
          float ampW,
          float depthScale,
          vec2 gradDirXZ
        ) {
          if (!isTwinSki) {
            return evalSingleSdfGroove(sM, hwM, pxFootprintM, ampW, depthScale, gradDirXZ);
          }
          float twinMix = smoothstep(0.45, 0.14, pxFootprintM);
          if (twinMix > 0.02) {
            vec4 gL = evalSingleSdfGroove(sM - 0.14, hwM * 0.72, pxFootprintM, ampW, depthScale, gradDirXZ);
            vec4 gR = evalSingleSdfGroove(sM + 0.14, hwM * 0.72, pxFootprintM, ampW, depthScale, gradDirXZ);
            vec4 pairRes = vec4(gL.x + gR.x, gL.y + gR.y, gL.z + gR.z, max(gL.w, gR.w));
            if (twinMix > 0.98) return pairRes;
            vec4 singleRes = evalSingleSdfGroove(sM, hwM * 1.15, pxFootprintM, ampW, depthScale, gradDirXZ);
            return mix(singleRes, pairRes, twinMix);
          }
          return evalSingleSdfGroove(sM, hwM * 1.15, pxFootprintM, ampW, depthScale, gradDirXZ);
        }

        // Distance-independent UV-to-world gradient direction (eliminates near-camera dFdx underflow)
        vec2 uvGradDirXZ(float dsDu, float dsDv, vec2 axisU, vec2 axisV) {
          vec2 g = axisU * dsDu + axisV * dsDv;
          float gLen2 = dot(g, g);
          if (gLen2 > 1e-8) {
            return g * inversesqrt(gLen2);
          }
          return vec2(0.0);
        }

        // Evaluates 2 incommensurate-scale taps (6 crossing SDF track layers) for one fall-line sector
        vec4 evalSectorSdfTracks(
          vec2 p,
          float sectorIdx,
          float s,
          float invSqrtS,
          float pxFootprintM
        ) {
          float ang = sectorIdx * 0.52359878;
          vec2 dir = vec2(cos(ang), sin(ang));
          vec2 perp = vec2(-dir.y, dir.x);
          float u = dot(p, dir);
          float v = dot(p, perp);

          vec2 uv1 = vec2(v, u) * (s * 0.27777778) + vec2(sectorIdx * 0.17, sectorIdx * 0.29);
          // 0.618x golden-ratio scale, mirrored & rotated -8 deg
          vec2 uvRot = vec2(-v * 0.9903 - u * 0.1392, -v * 0.1392 + u * 0.9903);
          vec2 uv2 = uvRot * (s * 0.17166667) + vec2(0.37 + sectorIdx * 0.23, 0.61 + sectorIdx * 0.11);

          // Mip-matched texel finite-difference steps (L1-cached adjacent fetches, distance-independent)
          float eps1 = max(1.0 / 512.0, pxFootprintM * s * 0.022);
          float eps2 = max(1.0 / 512.0, pxFootprintM * s * 0.014);

          vec3 raw1 = texture2D(uCarveSdfMap, uv1).rgb;
          vec3 gx1 = texture2D(uCarveSdfMap, uv1 + vec2(eps1, 0.0)).rgb - raw1;
          vec3 gy1 = texture2D(uCarveSdfMap, uv1 + vec2(0.0, eps1)).rgb - raw1;

          vec3 raw2 = texture2D(uCarveSdfMap, uv2).rgb;
          vec3 gx2 = texture2D(uCarveSdfMap, uv2 + vec2(eps2, 0.0)).rgb - raw2;
          vec3 gy2 = texture2D(uCarveSdfMap, uv2 + vec2(0.0, eps2)).rgb - raw2;

          // Decode [0..1] -> signed meters in [-0.85, +0.85]
          vec3 s1 = (raw1 - 0.5) * 1.70;
          vec3 s2 = (raw2 - 0.5) * 1.70;

          // Cheap smooth macro freshness modulation so tracks vary organically across the slope
          float f1 = 0.68 + 0.32 * sin(u * 0.23 + v * 0.11 + sectorIdx * 1.9);
          float f2 = 0.68 + 0.32 * sin(u * 0.19 - v * 0.17 + sectorIdx * 3.7 + 1.1);
          float f3 = 0.62 + 0.38 * sin(u * 0.15 + v * 0.21 + sectorIdx * 2.3 + 2.5);

          float depthSki = 0.018 * invSqrtS;
          float depthBoard = 0.024 * invSqrtS;

          vec2 axis2X = -0.9903 * perp - 0.1392 * dir;
          vec2 axis2Y = -0.1392 * perp + 0.9903 * dir;

          vec2 g1R = uvGradDirXZ(gx1.r, gy1.r, perp, dir);
          vec2 g1G = uvGradDirXZ(gx1.g, gy1.g, perp, dir);
          vec2 g1B = uvGradDirXZ(gx1.b, gy1.b, perp, dir);

          vec2 g2R = uvGradDirXZ(gx2.r, gy2.r, axis2X, axis2Y);
          vec2 g2G = uvGradDirXZ(gx2.g, gy2.g, axis2X, axis2Y);
          vec2 g2B = uvGradDirXZ(gx2.b, gy2.b, axis2X, axis2Y);

          // Tap 1 (1.0x): R/G twin-ski, B wider snowboard
          vec4 t1R = evalSdfTrackProfile(s1.r, 0.17, pxFootprintM, true,  1.00 * f1, depthSki,   g1R);
          vec4 t1G = evalSdfTrackProfile(s1.g, 0.18, pxFootprintM, true,  0.90 * f2, depthSki,   g1G);
          vec4 t1B = evalSdfTrackProfile(s1.b, 0.24, pxFootprintM, false, 0.95 * f3, depthBoard, g1B);

          // Tap 2 (0.618x golden-ratio mirrored/rotated): softer background crossing tracks
          vec4 t2R = evalSdfTrackProfile(s2.r, 0.19, pxFootprintM, true,  0.55 * f2, depthSki,   g2R);
          vec4 t2G = evalSdfTrackProfile(s2.g, 0.18, pxFootprintM, true,  0.50 * f3, depthSki,   g2G);
          vec4 t2B = evalSdfTrackProfile(s2.b, 0.26, pxFootprintM, false, 0.52 * f1, depthBoard, g2B);

          float hSum = t1R.x + t1G.x + t1B.x + t2R.x + t2G.x + t2B.x;
          vec2 gSum = t1R.yz + t1G.yz + t1B.yz + t2R.yz + t2G.yz + t2B.yz;
          float gMax = max(max(max(t1R.w, t1G.w), max(t1B.w, t2R.w)), max(t2G.w, t2B.w));
          float gAvg = clamp((t1R.w + t1G.w + t1B.w + t2R.w + t2G.w + t2B.w) * 0.45, 0.0, 1.0);
          return vec4(hSum * 0.42, gSum.x, gSum.y, max(gMax, gAvg * 0.85) * 0.55);
        }

        // Combined broad snow hills (everywhere equally) + masked SDF crossing tracks -> vec4(h, gx, gz, groove)
        vec4 evalSnowCarveField(
          vec2 p,
          vec2 fallDir,
          float slopeLen,
          float viewDist,
          float trackZoneMask,
          float strength,
          float hillsAmt,
          float scale
        ) {
          float s = max(scale, 0.25);
          float invSqrtS = inversesqrt(s);
          float hillFade = smoothstep(66.0, 18.0, viewDist) * hillsAmt;
          float zoneWeight = trackZoneMask * mix(0.45, 1.0, trackZoneMask);
          float carveFade = smoothstep(52.0, 12.0, viewDist) * smoothstep(0.02, 0.08, slopeLen) * zoneWeight;

          // Keep world-space pixel footprint for analytical AA & close-up twin-ski blending
          vec2 dpDx = dFdx(p);
          vec2 dpDy = dFdy(p);
          float pxFootprintM = max(length(dpDx), length(dpDy)) * 10.0;

          float reliefH = 0.0;
          vec2 gradXZ = vec2(0.0);
          float grooveMask = 0.0;

          // Layer A: Broad rounded snow hills (NOT gated by trackZoneMask)
          if (hillFade > 0.005) {
            vec3 m1 = valueNoiseGrad(p * (1.05 * s) + vec2(3.1, 7.4));
            vec2 pRot = vec2(p.x * 0.80 - p.y * 0.60, p.x * 0.60 + p.y * 0.80);
            vec3 m2 = valueNoiseGrad(pRot * (1.55 * s) + vec2(15.7, 2.9));
            float hRaw = m1.x * 0.65 + m2.x * 0.35;
            float ht = clamp((hRaw - 0.20) / 0.62, 0.0, 1.0);
            float hillH = ht * ht * (3.0 - 2.0 * ht);
            float dHill = (6.0 * ht * (1.0 - ht)) / 0.62;
            vec2 gradRaw = m1.yz * (0.65 * 1.05 * s) +
              vec2(m2.y * 0.80 + m2.z * 0.60, -m2.y * 0.60 + m2.z * 0.80) * (0.35 * 1.55 * s);
            gradXZ += gradRaw * (dHill * 0.082 * invSqrtS * hillFade);
            reliefH += (hillH - 0.5) * 0.55 * hillFade;
          }

          // Layer B: Masked SDF crossing carved tracks (80% of pixels run only 1 sector)
          if (carveFade > 0.005) {
            float ang = atan(fallDir.y, fallDir.x);
            if (ang < 0.0) ang += 3.14159265;
            float sector = ang * 1.9098593;
            float i0 = floor(sector);
            float i1 = mod(i0 + 1.0, 6.0);
            float t = smoothstep(0.40, 0.60, fract(sector));
            float w0 = 1.0 - t;
            float w1 = t;

            if (w0 > 0.01) {
              vec4 tr0 = evalSectorSdfTracks(p, i0, s, invSqrtS, pxFootprintM);
              float kw0 = w0 * carveFade;
              reliefH += tr0.x * kw0;
              gradXZ += tr0.yz * kw0;
              grooveMask = max(grooveMask, tr0.w * kw0);
            }
            if (w1 > 0.01) {
              vec4 tr1 = evalSectorSdfTracks(p, i1, s, invSqrtS, pxFootprintM);
              float kw1 = w1 * carveFade;
              reliefH += tr1.x * kw1;
              gradXZ += tr1.yz * kw1;
              grooveMask = max(grooveMask, tr1.w * kw1);
            }
          }

          gradXZ *= strength;
          float gLen = length(gradXZ);
          if (gLen > 0.0001) {
            gradXZ *= 1.0 / (1.0 + 0.55 * gLen);
          }
          return vec4(
            clamp(reliefH * strength, -1.0, 1.0),
            gradXZ.x,
            gradXZ.y,
            clamp(grooveMask * strength, 0.0, 1.0)
          );
        }`;
}
