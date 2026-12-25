export const SNOW_CARVE_DEFAULTS = Object.freeze({
  strength: 1.0,
  hills: 1.0,
  scale: 1.0,
});

export function createSnowCarveUniforms({
  strength = 0.0,
  hills = SNOW_CARVE_DEFAULTS.hills,
  scale = SNOW_CARVE_DEFAULTS.scale,
} = {}) {
  return {
    uSnowCarveStrength: { value: strength },
    uSnowCarveHills: { value: hills },
    uSnowCarveScale: { value: scale },
  };
}

/**
 * Generates compact, SFU-light procedural GLSL helpers for high graphics:
 * - Single wavy S-curve track layer per fall-line sector (even = ski, odd = snowboard)
 * - Zero exp() / sin() hashes via compact-support polynomial groove-and-berm profile
 * - Broad rounded snow hills (~3 stylized humans wide)
 * Expects `valueNoiseGrad(vec2)` to already be declared in `#include <common>`.
 */
export function getSnowCarveCommonGlsl() {
  return /* glsl */ `
        float snowCarveHash1(float n) {
          float p = fract(n * 0.1031);
          p *= p + 33.33;
          return fract(p * (p + p));
        }

        // Single wavy S-curve track layer along sectorIdx * 30 deg -> vec4(h, gx, gz, groove)
        vec4 wavySlopeTrack(vec2 p, float sectorIdx, float s, float invSqrtS) {
          float ang = sectorIdx * 0.52359878;
          vec2 dir = vec2(cos(ang), sin(ang));
          vec2 perp = vec2(-dir.y, dir.x);
          float u = dot(p, dir);
          float v = dot(p, perp);

          float isWide = mod(sectorIdx, 2.0);
          float seed = sectorIdx * 7.31 + 2.1;
          float wFreqU = 0.42 * s;
          float wFreqV = 0.48 * s;
          vec3 w = valueNoiseGrad(vec2(u * wFreqU, v * wFreqV) + vec2(seed, seed * 1.63));
          float dw_du = w.y * wFreqU;
          float dw_dv = w.z * wFreqV;

          float across = mix(2.90, 2.35, isWide) * s;
          float freqU = mix(3.80, 2.75, isWide) * s;
          float swing = mix(1.05, 1.10, isWide);
          float phaseWarp = mix(3.50, -3.50, isWide);
          float drift = mix(1.25, -1.15, isWide);

          float phase = u * freqU + w.x * phaseWarp + seed;
          float vW = v * across + sin(phase) * swing + (w.x - 0.5) * drift;
          float id = floor(vW);
          float f = fract(vW);

          float h1 = snowCarveHash1(id + seed * 13.7);
          float h2 = snowCarveHash1(id * 1.73 + seed * 29.3 + 5.1);

          // Compact-support polynomial profile (|d| < sqrt(3), zero exp(), C1-zero inside strip)
          float c = 0.30 + 0.40 * h1;
          float hw = mix(0.080, 0.145, h2);
          float d = (f - c) / hw;
          float d2 = d * d;
          float u2 = d2 * 0.3333333;
          if (u2 >= 1.0) return vec4(0.0);

          float q = 1.0 - u2;
          float prof = (4.5 * u2 - 1.0) * q * q;
          float dProf_df = q * (6.5 - 13.5 * u2) * (2.0 * d) / (3.0 * hw);
          float gq = max(0.0, 1.0 - d2 * 0.85);
          float groove = gq * gq;

          float tri = abs(fract(u * (0.22 * s) + h1 * 1.37) - 0.5) * 2.0;
          float env = smoothstep(0.18, 0.62, tri) * mix(0.55, 1.0, h2);

          float cosP = cos(phase) * swing;
          float dPhase_du = freqU + dw_du * phaseWarp;
          float dPhase_dv = dw_dv * phaseWarp;
          float dvW_du = cosP * dPhase_du + dw_du * drift;
          float dvW_dv = across + cosP * dPhase_dv + dw_dv * drift;

          float dh_dvW = dProf_df * env;
          float depthU = mix(0.0064, 0.0074, isWide) * invSqrtS;
          vec2 gradXZ = (dir * (dh_dvW * dvW_du) + perp * (dh_dvW * dvW_dv)) * depthU;
          return vec4(prof * env, gradXZ.x, gradXZ.y, groove * env);
        }

        // Combined short-to-medium range wavy tracks + broad snow hills -> vec4(h, gx, gz, groove)
        vec4 evalSnowCarveField(
          vec2 p,
          vec2 fallDir,
          float slopeLen,
          float viewDist,
          float strength,
          float hillsAmt,
          float scale
        ) {
          float s = max(scale, 0.25);
          float invSqrtS = inversesqrt(s);
          float hillFade = smoothstep(66.0, 18.0, viewDist) * hillsAmt;
          float carveFade = smoothstep(50.0, 12.0, viewDist) * smoothstep(0.02, 0.09, slopeLen);

          float reliefH = 0.0;
          vec2 gradXZ = vec2(0.0);
          float grooveMask = 0.0;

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

          if (carveFade > 0.005) {
            float ang = atan(fallDir.y, fallDir.x);
            if (ang < 0.0) ang += 3.14159265;
            float sector = ang * 1.9098593;
            float i0 = floor(sector);
            float i1 = mod(i0 + 1.0, 6.0);
            // Narrow C1 transition band: 70% of pixels run only 1 sector
            float t = smoothstep(0.35, 0.65, fract(sector));
            float w0 = 1.0 - t;
            float w1 = t;

            if (w0 > 0.01) {
              vec4 tr0 = wavySlopeTrack(p, i0, s, invSqrtS);
              float kw0 = w0 * carveFade;
              reliefH += tr0.x * kw0;
              gradXZ += tr0.yz * kw0;
              grooveMask = max(grooveMask, tr0.w * kw0);
            }
            if (w1 > 0.01) {
              vec4 tr1 = wavySlopeTrack(p, i1, s, invSqrtS);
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
