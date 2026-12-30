import * as THREE from 'three';
import { createSnowCarveUniforms, getSnowCarveCommonGlsl } from './snowCarveShader.js';
import { HORIZON_ATMO_UNIFORMS_GLSL, HORIZON_ATMO_COMMON_GLSL } from './horizonAtmosphere.js';

export function createWinterSkyDome(sunDir) {
  const geo = new THREE.SphereGeometry(2200, 32, 24);
  const mat = new THREE.ShaderMaterial({
    side: THREE.BackSide,
    depthWrite: false,
    fog: false,
    uniforms: {
      uSunDir: { value: sunDir.clone().normalize() },
      uZenith: { value: new THREE.Color('#2e61ad') },
      uHorizon: { value: new THREE.Color('#d2e2f2') },
      uSunGlow: { value: new THREE.Color('#fff5df') },
      uStarAlpha: { value: 0.0 },
      uOvercast: { value: 0.0 },
      uOvercastColor: { value: new THREE.Color('#cfdbe6') },
    },
    vertexShader: /* glsl */ `
      varying vec3 vDir;
      void main() {
        vDir = normalize(position);
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir;
      uniform vec3 uZenith;
      uniform vec3 uHorizon;
      uniform vec3 uSunGlow;
      uniform float uStarAlpha;
      uniform float uOvercast;
      uniform vec3 uOvercastColor;
      varying vec3 vDir;

      float starHash(vec3 p) {
        p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
        p *= 17.0;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }

      void main() {
        vec3 d = normalize(vDir);
        float h = clamp(d.y, 0.0, 1.0);
        vec3 sky = mix(uHorizon, uZenith, pow(h, 0.58));
        float sunAmt = max(dot(d, uSunDir), 0.0);
        float clearDiscFade = 1.0 - smoothstep(0.15, 0.75, uOvercast);
        sky += uSunGlow * pow(sunAmt, 10.0) * 0.34;
        sky += vec3(1.0, 0.97, 0.9) * smoothstep(0.9985, 0.9997, sunAmt) * 1.4 * clearDiscFade;
        if (uStarAlpha > 0.01 && clearDiscFade > 0.005 && d.y > 0.06) {
          vec3 sc = floor(d * 210.0);
          float sh = starHash(sc);
          float star = smoothstep(0.994, 0.9995, sh);
          vec3 center = (sc + 0.5) / 210.0;
          float dist = length(d - normalize(center)) * 210.0;
          float dotMask = smoothstep(0.42, 0.12, dist);
          float elevFade = smoothstep(0.06, 0.28, d.y);
          sky += vec3(0.88, 0.93, 1.0) * star * dotMask * elevFade * uStarAlpha * clearDiscFade * 0.95;
        }
        if (uOvercast > 0.001) {
          vec3 overcastDome = mix(uOvercastColor, uOvercastColor * 0.90, pow(h, 0.65));
          overcastDome += uSunGlow * pow(sunAmt, 3.0) * 0.16 * (1.0 - 0.5 * uStarAlpha);
          sky = mix(sky, overcastDome, clamp(uOvercast, 0.0, 1.0));
        }
        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
  return new THREE.Mesh(geo, mat);
}

export function createSnowTerrainMaterial(normalTex, surfaceTex, roadTex, summerTex, sunDir, opts = {}) {
  normalTex.colorSpace = THREE.NoColorSpace;
  normalTex.wrapS = THREE.ClampToEdgeWrapping;
  normalTex.wrapT = THREE.ClampToEdgeWrapping;
  surfaceTex.colorSpace = THREE.NoColorSpace;
  surfaceTex.wrapS = THREE.ClampToEdgeWrapping;
  surfaceTex.wrapT = THREE.ClampToEdgeWrapping;
  if (roadTex) {
    roadTex.colorSpace = THREE.NoColorSpace;
    roadTex.wrapS = THREE.ClampToEdgeWrapping;
    roadTex.wrapT = THREE.ClampToEdgeWrapping;
  }
  const streamTex = opts.streamTex || null;
  if (streamTex) {
    streamTex.colorSpace = THREE.NoColorSpace;
    streamTex.wrapS = THREE.ClampToEdgeWrapping;
    streamTex.wrapT = THREE.ClampToEdgeWrapping;
    streamTex.minFilter = THREE.LinearFilter;
    streamTex.magFilter = THREE.LinearFilter;
  }
  let fallbackSummerTex = null;
  if (summerTex) {
    summerTex.colorSpace = THREE.SRGBColorSpace;
    summerTex.wrapS = THREE.ClampToEdgeWrapping;
    summerTex.wrapT = THREE.ClampToEdgeWrapping;
  } else {
    fallbackSummerTex = new THREE.DataTexture(new Uint8Array([79, 112, 57, 255]), 1, 1);
    fallbackSummerTex.colorSpace = THREE.SRGBColorSpace;
    fallbackSummerTex.needsUpdate = true;
  }

  const sunDirUniform = opts.sharedUniforms?.sunDirUniform || { value: sunDir.clone().normalize() };
  const snowMixUniform = opts.sharedUniforms?.snowMixUniform || { value: 1.0 };
  const summerMapUniform = { value: summerTex || fallbackSummerTex };
  const surfUvTransform = opts.surfUvTransform || new THREE.Vector4(1, 1, 0, 0);
  const useValleyNormalBlend = Boolean(opts.useValleyNormalBlend);
  let snowCarveCompiled = Boolean(opts.enableSnowCarve);
  const snowCarveUniforms = createSnowCarveUniforms({
    strength: 0.0,
  });

  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    normalMap: normalTex,
    normalMapType: THREE.ObjectSpaceNormalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughness: 0.58,
    metalness: 0.02,
  });
  mat.userData.sunDirUniform = sunDirUniform;
  mat.userData.snowMixUniform = snowMixUniform;
  mat.userData.summerMapUniform = summerMapUniform;
  mat.userData.snowCarveUniforms = snowCarveUniforms;
  mat.userData.setSnowCarveEnabled = (enabled) => {
    const next = Boolean(enabled);
    if (next !== snowCarveCompiled) {
      snowCarveCompiled = next;
      mat.needsUpdate = true;
    }
  };
  mat.userData.isSnowCarveCompiled = () => snowCarveCompiled;
  mat.userData.setSnowCarveConfig = ({ strength, hills, scale } = {}) => {
    if (Number.isFinite(strength)) {
      snowCarveUniforms.uSnowCarveStrength.value = THREE.MathUtils.clamp(strength, 0.0, 3.0);
    }
    if (Number.isFinite(hills)) {
      snowCarveUniforms.uSnowCarveHills.value = THREE.MathUtils.clamp(hills, 0.0, 3.0);
    }
    if (Number.isFinite(scale)) {
      snowCarveUniforms.uSnowCarveScale.value = THREE.MathUtils.clamp(scale, 0.25, 4.0);
    }
  };
  mat.userData.setSnowCarveTextures = ({ maskTex, tracksTex, detailTex, grainTex } = {}) => {
    if (maskTex) snowCarveUniforms.uCarveMaskMap.value = maskTex;
    if (tracksTex) snowCarveUniforms.uCarveTracksMap.value = tracksTex;
    if (detailTex) snowCarveUniforms.uSnowDetailMap.value = detailTex;
    if (grainTex) snowCarveUniforms.uSnowGrainMap.value = grainTex;
  };
  mat.userData.setSummerTexture = (tex) => {
    if (!tex) return;
    tex.colorSpace = THREE.SRGBColorSpace;
    tex.wrapS = THREE.ClampToEdgeWrapping;
    tex.wrapT = THREE.ClampToEdgeWrapping;
    summerMapUniform.value = tex;
  };
  mat.customProgramCacheKey = () => {
    const base = useValleyNormalBlend ? 'snow_terrain_season_v10_valley' : 'snow_terrain_season_v10';
    return snowCarveCompiled ? `${base}_carve` : base;
  };

  mat.onBeforeCompile = (shader) => {
    const enableCarve = snowCarveCompiled;
    shader.uniforms.uSurfaceMap = { value: surfaceTex };
    shader.uniforms.uRoadMap = { value: roadTex };
    shader.uniforms.uStreamMap = { value: streamTex || roadTex };
    shader.uniforms.uStreamEnabled = { value: streamTex ? 1.0 : 0.0 };
    shader.uniforms.uSummerMap = summerMapUniform;
    shader.uniforms.uSunDir = sunDirUniform;
    shader.uniforms.uSnowMix = snowMixUniform;
    shader.uniforms.uSurfUvTransform = { value: surfUvTransform };
    // Always attach snow-carve uniforms even on non-carve variants: Three.js shares a single
    // `materialProperties.uniforms` map across all cached program variants of `mat`, so omitting
    // them when compiling a low/normal/fogBlur variant drops them for cached high-carve programs
    // and causes sampler2D/sampler2DShadow unit collisions (GL_INVALID_OPERATION).
    shader.uniforms.uSnowCarveStrength = snowCarveUniforms.uSnowCarveStrength;
    shader.uniforms.uSnowCarveHills = snowCarveUniforms.uSnowCarveHills;
    shader.uniforms.uSnowCarveScale = snowCarveUniforms.uSnowCarveScale;
    shader.uniforms.uCarveMaskMap = snowCarveUniforms.uCarveMaskMap;
    shader.uniforms.uCarveTracksMap = snowCarveUniforms.uCarveTracksMap;
    shader.uniforms.uSnowDetailMap = snowCarveUniforms.uSnowDetailMap;
    shader.uniforms.uSnowGrainMap = snowCarveUniforms.uSnowGrainMap;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uSunDir;
        uniform vec4 uSurfUvTransform;
        ${useValleyNormalBlend ? 'attribute float aValleyBlend;\nvarying float vValleyBlend;\nvarying vec3 vValleyObjNormal;' : ''}
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vSurfUv = uv * uSurfUvTransform.xy + uSurfUvTransform.zw;
        vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vSunDirView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);
        ${useValleyNormalBlend ? 'vValleyBlend = aValleyBlend;\nvValleyObjNormal = normal;' : ''}`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uSurfaceMap;
        uniform sampler2D uRoadMap;
        uniform sampler2D uStreamMap;
        uniform float uStreamEnabled;
        uniform sampler2D uSummerMap;
        uniform float uSnowMix;${
          enableCarve
            ? `
        uniform float uSnowCarveStrength;
        uniform float uSnowCarveHills;
        uniform float uSnowCarveScale;
        uniform sampler2D uCarveMaskMap;
        uniform sampler2D uCarveTracksMap;
        uniform sampler2D uSnowDetailMap;
        uniform sampler2D uSnowGrainMap;`
            : ''
        }
        ${useValleyNormalBlend ? 'varying float vValleyBlend;\nvarying vec3 vValleyObjNormal;' : ''}
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;

        float snowHash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        vec2 perlinGrad(vec2 p) {
          float h = fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453) * 6.2831853;
          return vec2(cos(h), sin(h));
        }

        float perlinNoise(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          float a = dot(perlinGrad(i), f);
          float b = dot(perlinGrad(i + vec2(1.0, 0.0)), f - vec2(1.0, 0.0));
          float c = dot(perlinGrad(i + vec2(0.0, 1.0)), f - vec2(0.0, 1.0));
          float d = dot(perlinGrad(i + vec2(1.0, 1.0)), f - vec2(1.0, 1.0));
          return mix(mix(a, b, u.x), mix(c, d, u.x), u.y) * 0.5 + 0.5;
        }

        float perlinFbm(vec2 p) {
          return perlinNoise(p) * 0.65 + perlinNoise(p * 2.13 + vec2(17.3, 9.1)) * 0.35;
        }

        vec2 cellHash2(vec2 p) {
          vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973));
          p3 += dot(p3, p3.yzx + 33.33);
          return fract((p3.xx + p3.yz) * p3.zy);
        }

        // Returns vec3(moundHeight [0..1], dHdx, dHdz) for packed bilberry cushions
        vec3 bilberryCells(vec2 p) {
          vec2 ip = floor(p);
          vec2 fp = fract(p);
          float minD2 = 4.0;
          vec2 minDelta = vec2(0.0);
          for (int j = -1; j <= 1; j++) {
            for (int i = -1; i <= 1; i++) {
              vec2 g = vec2(float(i), float(j));
              vec2 o = 0.18 + 0.64 * cellHash2(ip + g);
              vec2 d = g + o - fp;
              float d2 = dot(d, d);
              if (d2 < minD2) {
                minD2 = d2;
                minDelta = d;
              }
            }
          }
          float h = clamp(1.0 - minD2 * 1.45, 0.0, 1.0);
          vec2 grad = (minD2 < 0.689) ? (2.90 * minDelta) : vec2(0.0);
          return vec3(h, grad);
        }

        // Value noise with analytical derivatives -> vec3(h [0..1], dHdx, dHdz)
        vec3 valueNoiseGrad(vec2 p) {
          vec2 i = floor(p);
          vec2 f = fract(p);
          vec2 u = f * f * (3.0 - 2.0 * f);
          vec2 du = 6.0 * f * (1.0 - f);
          float a = cellHash2(i).x;
          float b = cellHash2(i + vec2(1.0, 0.0)).x;
          float c = cellHash2(i + vec2(0.0, 1.0)).x;
          float d = cellHash2(i + vec2(1.0, 1.0)).x;
          float k0 = a;
          float k1 = b - a;
          float k2 = c - a;
          float k3 = a - b - c + d;
          float h = k0 + k1 * u.x + k2 * u.y + k3 * u.x * u.y;
          vec2 grad = du * vec2(k1 + k3 * u.y, k2 + k3 * u.x);
          return vec3(h, grad);
        }

        // Anisotropic fibrous grass + gritty soil micro-grain -> vec3(height [0..1], dHdx, dHdz)
        vec3 grassSoilGrain(vec2 p, float grassFactor) {
          vec2 pGrass = vec2(p.x * 1.45 + p.y * 0.35, p.y * 1.45 - p.x * 0.35);
          vec3 g1 = valueNoiseGrad(pGrass);
          vec3 g2 = valueNoiseGrad(p * 2.15 + vec2(11.3, 5.7));
          float h = mix(g2.x, g1.x * 0.58 + g2.x * 0.42, grassFactor);
          float hSharp = smoothstep(0.18, 0.86, h);
          vec2 grad = mix(g2.yz * 2.15, g1.yz * 0.85 + g2.yz * 1.05, grassFactor);
          return vec3(hSharp, grad);
        }${enableCarve ? `\n\n${getSnowCarveCommonGlsl()}` : ''}`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float snowCoverage = uSnowMix;
        if (uSnowMix > 0.001 && uSnowMix < 0.999) {
          float nMelt = perlinFbm(vSnowWorldPos.xz * 0.045);
          float elevBias = smoothstep(5.0, 58.0, vSnowWorldPos.y) * 0.22;
          float meltField = clamp(nMelt + elevBias - 0.11, 0.0, 1.0);
          float thresh = mix(1.18, -0.18, uSnowMix);
          snowCoverage = smoothstep(thresh - 0.14, thresh + 0.14, meltField);
        }

        vec4 surf = texture2D(uSurfaceMap, vSurfUv);
        vec3 roadTex3 = texture2D(uRoadMap, vSurfUv).rgb;
        float mainActive = smoothstep(0.01, 0.05, roadTex3.r);
        float mainDistM = (1.0 - roadTex3.r) * 6.0;
        float mainMask = smoothstep(3.8, 1.9, mainDistM) * mainActive;

        float resActive = smoothstep(0.01, 0.05, roadTex3.g);
        float resDistM = (1.0 - roadTex3.g) * 5.5;
        float resMask = smoothstep(3.15, 1.55, resDistM) * resActive;

        float svcActive = smoothstep(0.01, 0.05, roadTex3.b);
        float svcDistM = (1.0 - roadTex3.b) * 4.5;
        float svcMask = smoothstep(2.45, 1.15, svcDistM) * svcActive;

        float villageMask = max(resMask, svcMask * 0.90) * (1.0 - mainMask * 0.85);
        float anyRoadMask = max(mainMask, villageMask);
        bool useResTrack = resMask >= svcMask * 0.90;
        float vDistM = useResTrack ? resDistM : svcDistM;
        float rutOff = useResTrack ? 0.92 : 0.72;
        vec3 winterCol = vec3(0.0);
        float snowSurfMask = 0.0;
        float snowViewDist = 999.0;
        float snowGlintBoost = 1.0;

        if (snowCoverage > 0.001) {
          float tireRut = exp(-pow((mainDistM - 1.1) / 0.52, 2.0)) * mainActive;
          float roadCenter = exp(-pow(mainDistM / 0.62, 2.0)) * mainActive;

          float pisteMask = surf.r;
          float forestFloor = surf.g;
          float slopeAmt = surf.b;

          // Neutral crisp alpine snow so shadow hue comes naturally from sky/bounce ambient rather than baked blue albedo
          vec3 snowClean = vec3(0.985, 0.99, 1.0);
          vec3 snowForest = vec3(0.84, 0.87, 0.91);
          vec3 rockTint = vec3(0.50, 0.54, 0.59);

          winterCol = mix(snowClean, snowForest, forestFloor * 0.52);
          winterCol = mix(winterCol, snowClean * 1.02, pisteMask * 0.75);
          float cliff = smoothstep(0.68, 0.95, slopeAmt) * (1.0 - pisteMask * 0.85);
          winterCol = mix(winterCol, rockTint, cliff * 0.55);
          snowSurfMask = (1.0 - anyRoadMask) * (1.0 - cliff * 0.85) * snowCoverage;

          // Mountain dirt & crushed gravel road (вулиця Августина Волошина toward Slavsko) with damp wheel ruts
          if (mainMask > 0.005) {
            float pebbleNoise = snowHash(floor(vSnowWorldPos * 26.0));
            vec3 gravelDry = mix(vec3(0.42, 0.37, 0.32), vec3(0.52, 0.48, 0.44), pebbleNoise);
            vec3 gravelRut = vec3(0.24, 0.20, 0.16);
            vec3 roadCol = mix(gravelDry, gravelRut, tireRut * 0.78);
            roadCol = mix(roadCol, vec3(0.66, 0.67, 0.68), roadCenter * (0.28 + 0.18 * pebbleNoise));
            winterCol = mix(winterCol, roadCol, mainMask * 0.94);
          }

          // Residential, unclassified & service Carpathian village streets: compacted slate/snow + damp ruts + frosted crown
          if (villageMask > 0.005) {
            float vMacro = perlinFbm(vSnowWorldPos.xz * 0.14);
            float vGrain = snowHash(floor(vSnowWorldPos * 30.0));
            vec3 vBase = mix(vec3(0.48, 0.46, 0.43), vec3(0.66, 0.67, 0.68), 0.35 + 0.42 * vMacro + 0.23 * vGrain);
            float vRut = exp(-pow((vDistM - rutOff) / 0.42, 2.0));
            float rutWeight = useResTrack ? 0.68 : 0.52;
            vec3 vRutCol = mix(vec3(0.28, 0.25, 0.21), vec3(0.35, 0.31, 0.27), vGrain);
            vec3 vCol = mix(vBase, vRutCol, vRut * rutWeight);
            float vCrown = exp(-pow(vDistM / 0.48, 2.0));
            vCol = mix(vCol, vec3(0.79, 0.81, 0.83), vCrown * (0.45 + 0.18 * vGrain));
            winterCol = mix(winterCol, vCol, villageMask * 0.90);
          }

          float resShoulder = exp(-pow((resDistM - 3.35) / 0.55, 2.0)) * resActive * (1.0 - anyRoadMask);
          winterCol = mix(winterCol, vec3(0.87, 0.89, 0.92), resShoulder * 0.35);
        }

        vec3 summerCol = vec3(0.0);
        float summerWeight = 0.0;
        float summerReliefH = 0.5;
        vec2 summerGrad = vec2(0.0);
        if (snowCoverage < 0.999) {
          summerCol = texture2D(uSummerMap, vSurfUv).rgb;
          summerWeight = 1.0 - snowCoverage;
          float sumSum = max(summerCol.r + summerCol.g + summerCol.b, 0.001);
          float exg = (2.0 * summerCol.g - summerCol.r - summerCol.b) / sumSum;
          float grassFactor = smoothstep(0.06, 0.20, exg) * (1.0 - anyRoadMask);

          float viewDist = length(vViewPosition);
          float midFade = smoothstep(140.0, 26.0, viewDist);
          float fineFade = smoothstep(58.0, 9.0, viewDist);

          vec3 c1 = bilberryCells(vSnowWorldPos.xz * 9.5);
          vec3 c2 = midFade > 0.01 ? bilberryCells(vSnowWorldPos.xz * 28.0 + vec2(3.7, 9.2)) : vec3(0.5, 0.0, 0.0);
          vec3 g3 = fineFade > 0.01 ? grassSoilGrain(vSnowWorldPos.xz * 64.0, grassFactor) : vec3(0.5, 0.0, 0.0);

          float bumpH = c1.x * 0.52 + mix(0.24, c2.x * 0.48, midFade);
          summerReliefH = clamp(mix(bumpH, g3.x, 0.36 * fineFade), 0.0, 1.0);

          float normalStrength = mix(0.52, 0.72, grassFactor);
          summerGrad = (c1.yz * 0.50 + c2.yz * (0.42 * midFade) + g3.yz * (0.34 * fineFade)) * normalStrength;

          float ao = mix(0.82, 1.12, summerReliefH);
          vec3 grassVar = mix(vec3(0.92, 0.96, 0.88), vec3(1.06, 1.08, 0.94), g3.x);
          vec3 soilVar = mix(vec3(0.88, 0.85, 0.82), vec3(1.10, 1.06, 1.00), g3.x);
          vec3 fineTint = mix(vec3(1.0), mix(soilVar, grassVar, grassFactor), 0.55 * fineFade + 0.25);
          summerCol *= mix(1.0, ao, summerWeight) * mix(vec3(1.0), fineTint, summerWeight);

          if (anyRoadMask > 0.005) {
            float sGrain = snowHash(floor(vSnowWorldPos * 28.0));
            float sMacro = perlinFbm(vSnowWorldPos.xz * 0.16);
            vec3 crushedStone = mix(vec3(0.46, 0.44, 0.40), vec3(0.58, 0.55, 0.50), 0.55 * sGrain + 0.45 * sMacro);
            float dSum = mainMask >= villageMask ? mainDistM : vDistM;
            float sRutOff = mainMask >= villageMask ? 1.1 : rutOff;
            float sRut = exp(-pow((dSum - sRutOff) / 0.45, 2.0));
            vec3 laneCol = mix(crushedStone, vec3(0.32, 0.28, 0.23), sRut * 0.55);
            float grassMedian = exp(-pow(vDistM / 0.42, 2.0)) * villageMask * (useResTrack ? 0.28 : 0.42);
            laneCol = mix(laneCol, vec3(0.33, 0.39, 0.24), grassMedian);
            float sumBlend = max(mainMask * 0.78, villageMask * 0.72);
            summerCol = mix(summerCol, laneCol, sumBlend);
            summerGrad *= (1.0 - anyRoadMask * 0.72);
          }
        }

        vec3 baseCol = mix(summerCol, winterCol, snowCoverage);
        float streamWaterMask = 0.0;
        float streamStoneMask = 0.0;
        if (uStreamEnabled > 0.5) {
          vec3 streamSdf = texture2D(uStreamMap, vSurfUv).rgb;
          if (streamSdf.r > 0.10) {
            float waterCov = smoothstep(0.32, 0.62, streamSdf.r) * (1.0 - anyRoadMask * 0.90);
            float bankCov = smoothstep(0.12, 0.36, streamSdf.r) * (1.0 - waterCov) * (1.0 - anyRoadMask * 0.90);
            float streamProg = streamSdf.g;

            // Wider, softer, ~15% lighter terrain bed under-color to seal LOD seams cleanly without stripes
            vec3 winterWater = mix(vec3(0.145, 0.285, 0.525), vec3(0.118, 0.252, 0.490), streamProg);
            vec3 summerWater = mix(vec3(0.092, 0.210, 0.420), vec3(0.074, 0.180, 0.380), streamProg);
            vec3 riverCol = mix(summerWater, winterWater, snowCoverage);

            // Subtle Carpathian wet slate stones (grey dots) on bed/bank
            float sDist = length(vViewPosition);
            float sDetail = smoothstep(130.0, 14.0, sDist);
            float cobbleCluster = smoothstep(0.32, 0.76, perlinNoise(vSnowWorldPos.xz * 3.2));

            vec2 stCell1 = vSnowWorldPos.xz * 22.0;
            vec2 ip1 = floor(stCell1);
            vec2 fp1 = fract(stCell1);
            vec2 rnd1 = cellHash2(ip1);
            float d1 = length(fp1 - (0.24 + 0.52 * rnd1));
            float keep1 = step(0.56 - 0.20 * cobbleCluster - 0.12 * (1.0 - waterCov), rnd1.x);
            float stone1 = smoothstep(0.22, 0.10, d1) * keep1;

            vec2 stCell2 = vSnowWorldPos.xz * 46.0 + vec2(7.3, 4.1);
            vec2 ip2 = floor(stCell2);
            vec2 fp2 = fract(stCell2);
            vec2 rnd2 = cellHash2(ip2);
            float d2 = length(fp2 - (0.24 + 0.52 * rnd2));
            float keep2 = step(0.60 - 0.20 * cobbleCluster, rnd2.y);
            float stone2 = smoothstep(0.20, 0.09, d2) * keep2;

            float stoneAmt = clamp(stone1 + stone2 * 0.75, 0.0, 1.0) * sDetail;
            float stoneTone = fract(rnd1.y * 5.7 + rnd2.x * 3.1);
            vec3 stoneCol = mix(vec3(0.24, 0.26, 0.29), vec3(0.45, 0.47, 0.50), stoneTone);
            riverCol = mix(riverCol, stoneCol, stoneAmt * 0.65);

            if (bankCov > 0.005) {
              vec3 winterBank = mix(vec3(0.80, 0.85, 0.90), stoneCol * 1.15, stoneAmt * 0.40);
              vec3 summerBank = mix(vec3(0.22, 0.26, 0.20), stoneCol * 0.95, stoneAmt * 0.45);
              vec3 bankCol = mix(summerBank, winterBank, snowCoverage);
              baseCol = mix(baseCol, bankCol, bankCov * mix(0.26, 0.18, snowCoverage));
            }

            float bedStrength = waterCov * mix(0.78, 0.72, snowCoverage);
            baseCol = mix(baseCol, riverCol, bedStrength);
            streamWaterMask = bedStrength;
            streamStoneMask = clamp(stoneAmt * bedStrength + bankCov * stoneAmt * 0.35, 0.0, 1.0);
          }
        }
        if (streamWaterMask > 0.001) {
          snowSurfMask *= (1.0 - streamWaterMask);
        }
        diffuseColor.rgb *= baseCol;`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `vec3 terrObjN = vec3(0.0, 1.0, 0.0);
        #ifdef USE_NORMALMAP_OBJECTSPACE
          terrObjN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
          normal = terrObjN;
          #ifdef FLIP_SIDED
            normal = - normal;
          #endif
          #ifdef DOUBLE_SIDED
            normal = normal * faceDirection;
          #endif
          normal = normalize( normalMatrix * normal );
        #endif
        ${useValleyNormalBlend ? 'if (vValleyBlend > 0.001) { normal = normalize(mix(normal, normalize(normalMatrix * normalize(vValleyObjNormal)), vValleyBlend)); }' : ''}
        if (summerWeight > 0.01) {
          normal = normalize(normal + (normalMatrix * vec3(-summerGrad.x, 0.0, -summerGrad.y)) * summerWeight);
        }${
          enableCarve
            ? `
        // Single-pass skied-out snow + moguls + granular flock reusing terrObjN (zero duplicate normalMap fetch)
        snowViewDist = length(vViewPosition);
        if (uSnowCarveStrength > 0.005 && snowViewDist < 68.0 && snowSurfMask > 0.005) {
          vec3 maskRgb = texture2D(uCarveMaskMap, vSurfUv).rgb;
          float slopeLen = length(terrObjN.xz);
          vec2 fallDir = slopeLen > 0.001 ? (terrObjN.xz / slopeLen) : vec2(0.0, 1.0);
          vec2 carveGrad;
          float carveScraped;
          float carveCrud;
          float carveRelief;
          float carveCrest;
          evalSnowCarveField(
            vSnowWorldPos.xz,
            fallDir,
            maskRgb,
            snowViewDist,
            uSnowCarveStrength,
            uSnowCarveHills,
            uSnowCarveScale,
            carveGrad,
            carveScraped,
            carveCrud,
            carveRelief,
            carveCrest
          );
          float subtleShade = clamp(carveScraped * 0.35 + max(-carveRelief, 0.0) * 0.28, 0.0, 1.0) * snowSurfMask;
          float crownBright = clamp(max(carveRelief, 0.0) * 0.45 + carveCrud * 0.25 + carveCrest * 0.35, 0.0, 1.0) * snowSurfMask;
          diffuseColor.rgb *= mix(vec3(1.0), vec3(0.94, 0.96, 0.99), subtleShade * 0.42);
          diffuseColor.rgb *= (1.0 + crownBright * 0.022);

          float carveRough = mix(roughnessFactor, 0.82, clamp(carveCrud * 0.85, 0.0, 1.0));
          carveRough = mix(carveRough, 0.50, carveCrest * 0.48);
          carveRough = mix(carveRough, 0.34, clamp(carveScraped * 0.78, 0.0, 1.0));
          roughnessFactor = mix(roughnessFactor, carveRough, snowSurfMask);

          normal = normalize(normal + (normalMatrix * vec3(-carveGrad.x, 0.0, -carveGrad.y)) * snowSurfMask);
          snowGlintBoost = 1.0 + carveScraped * 0.35 + carveCrest * 0.25 + carveCrud * 0.15;
        }`
            : ''
        }`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        float winterRough = 0.62;
        if (snowCoverage > 0.001) {
          winterRough = mix(0.62, 0.34, surf.r);
          winterRough = mix(winterRough, 0.78, surf.g * 0.4);
          winterRough = mix(winterRough, 0.86, villageMask);
          winterRough = mix(winterRough, 0.90, mainMask);
        }
        float summerRough = mix(0.92, 0.80, summerReliefH);
        summerRough = mix(summerRough, 0.91, anyRoadMask);
        roughnessFactor = mix(summerRough, winterRough, snowCoverage);
        if (streamWaterMask > 0.01) {
          float riverRough = mix(mix(0.22, 0.32, snowCoverage), 0.74, streamStoneMask);
          roughnessFactor = mix(roughnessFactor, riverRough, streamWaterMask);
        }`
      )
      .replace(
        '#include <dithering_fragment>',
        `// Subtle view-dependent snow crystal micro-sparkle glints (distance-gated, squaring-chain pow)
        if (snowCoverage > 0.01) {
          float gDist = ${enableCarve ? 'snowViewDist' : 'length(vViewPosition)'};
          if (gDist < 68.0) {
            float glintFade = smoothstep(68.0, 24.0, gDist);
            vec3 halfVecView = normalize(normalize(vSunDirView) + normalize(vViewPosition));
            float glintCell = snowHash(floor(vSnowWorldPos * 34.0));
            float glintMask = smoothstep(0.965, 0.998, glintCell);
            float ndh = max(dot(normal, halfVecView), 0.0);
            float ndh2 = ndh * ndh;
            float ndh4 = ndh2 * ndh2;
            float ndh8 = ndh4 * ndh4;
            float ndh16 = ndh8 * ndh8;
            float specAlign = ndh16 * ndh16;
            gl_FragColor.rgb += vec3(0.24, 0.27, 0.32) * glintMask * specAlign * glintFade * snowGlintBoost * (1.0 - anyRoadMask) * (1.0 - streamWaterMask) * snowCoverage;
          }
        }
        #include <dithering_fragment>`
      );
  };

  return mat;
}

export function createHorizonMaterial(horizonAtmo = null) {
  const summerTUniform = { value: 0.0 };
  const mat = new THREE.MeshLambertMaterial({
    vertexColors: true,
    dithering: true,
    fog: true,
  });
  mat.userData.summerTUniform = summerTUniform;
  mat.customProgramCacheKey = () => (horizonAtmo ? 'horizon_lambert_canopy_v5' : 'horizon_lambert_v1');
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSummerT = summerTUniform;
    if (horizonAtmo) {
      Object.assign(shader.uniforms, horizonAtmo.uniforms);
    }
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <color_pars_vertex>',
        `#include <color_pars_vertex>
        uniform float uSummerT;
        attribute vec3 aSummerColor;${
          horizonAtmo
            ? `
        attribute float aForest;
        uniform vec2 uAtmoCoreHalf;
        uniform float uAtmoMapWash;
        uniform float uAtmoNormalFlatten;
        varying vec3 vHorWorldPos;
        varying float vHorForest;`
            : ''
        }`
      )
      .replace(
        '#include <color_vertex>',
        `#include <color_vertex>
        vColor.xyz = mix(vColor.xyz, aSummerColor, uSummerT);${
          horizonAtmo
            ? `
        vHorForest = aForest;`
            : ''
        }`
      );
    if (horizonAtmo) {
      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <beginnormal_vertex>',
          `#include <beginnormal_vertex>
          vec3 horVWorld = (modelMatrix * vec4(position, 1.0)).xyz;
          float horVBorderDist = max(0.0, max(abs(horVWorld.x) - uAtmoCoreHalf.x, abs(horVWorld.z) - uAtmoCoreHalf.y));
          float horFlatAmt = smoothstep(55.0, 280.0, horVBorderDist) * uAtmoNormalFlatten * (1.0 - 0.92 * uAtmoMapWash);
          objectNormal = normalize(mix(objectNormal, vec3(0.0, 1.0, 0.0), horFlatAmt));`
        )
        .replace(
          '#include <begin_vertex>',
          `#include <begin_vertex>
          vHorWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;`
        );
      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform float uSummerT;
          uniform sampler2D uAtmoCanopyTex;
          varying vec3 vHorWorldPos;
          varying float vHorForest;
          ${HORIZON_ATMO_UNIFORMS_GLSL}
          ${HORIZON_ATMO_COMMON_GLSL}`
        )
        .replace(
          '#include <color_fragment>',
          `#include <color_fragment>
          vec3 horAlbedo = diffuseColor.rgb;
          float horTreeMask = 0.0;
          float horForestPatch = 0.0;
          float horSideView = 0.0;
          float horSunBacklit = 0.0;
          if (uAtmoFakeForest > 0.001) {
            vec3 horRayDir = normalize(vHorWorldPos - cameraPosition);
            horSideView = 1.0 - smoothstep(0.38, 0.80, abs(horRayDir.y));
            vec2 horRayH = normalize(horRayDir.xz + vec2(1e-5));
            vec3 horConeN = vec3(-horRayH.x * 0.94, 0.34, -horRayH.y * 0.94);
            horSunBacklit = (1.0 - smoothstep(0.0, 0.52, max(dot(horConeN, uAtmoLightDir), 0.0))) * horSideView;

            vec2 wxz = vHorWorldPos.xz;
            // 2 rotated non-repeating macro lookups for organic forest patches, clearings & corridors
            vec2 rotXz = vec2(wxz.x * 0.7071 - wxz.y * 0.7071, wxz.x * 0.7071 + wxz.y * 0.7071);
            float m1 = texture2D(uAtmoCanopyTex, wxz * 0.0038).b;
            float m2 = texture2D(uAtmoCanopyTex, rotXz * 0.0023 + vec2(0.37, 0.71)).b;
            float nMacro = m1 * 0.62 + m2 * 0.38;

            // Airy meadow-and-spruce cover matching Trostian's inner square balance
            float coverField = mix(nMacro, clamp(vHorForest * 0.72 + nMacro * 0.44, 0.0, 1.0), 0.56);
            float routeClear = 1.0 - smoothstep(0.016, 0.046, abs(m2 - 0.50));
            float forestDensity = coverField * (1.0 - routeClear * 0.80);
            float forestPatch = smoothstep(0.24, 0.52, forestDensity);

            // Poisson-scattered snow-speckled 5-sided pentagon canopy matched to forest.js world scale
            vec2 canopyUv = wxz * 0.0365 + vec2(m1 - 0.5, m2 - 0.5) * 0.14;
            vec4 canopy = texture2D(uAtmoCanopyTex, canopyUv);
            float facetShade = mix(0.62, 1.24, canopy.a);
            float treeMask = canopy.r * smoothstep(0.08, 0.34, forestPatch);

            // Linear RGB palettes matching terrain_hi snow floor & forest.js flat-shaded pine contrast
            vec3 snowGround = mix(vec3(0.985, 0.99, 1.0), vec3(0.84, 0.87, 0.91), forestPatch * 0.52);
            vec3 summerGround = mix(vec3(0.072, 0.148, 0.038), vec3(0.095, 0.185, 0.052), m1);
            vec3 groundCol = mix(snowGround, summerGround, uSummerT);

            vec3 winterSpruce = mix(vec3(0.008, 0.036, 0.015), vec3(0.058, 0.172, 0.072), canopy.a) * facetShade;
            float elevT = smoothstep(4.0, 56.0, vHorWorldPos.y);
            float snowDust = canopy.g * (0.42 + 0.48 * elevT) * (1.0 - uSummerT);
            snowDust *= (1.0 - 0.52 * horSunBacklit);
            winterSpruce = mix(winterSpruce, vec3(0.92, 0.96, 0.995), snowDust);

            vec3 summerSpruce = mix(vec3(0.006, 0.028, 0.010), vec3(0.044, 0.135, 0.046), canopy.a) * facetShade;
            vec3 spruceCol = mix(winterSpruce, summerSpruce, uSummerT);

            vec3 fakeForestCol = mix(groundCol, spruceCol, treeMask);
            horAlbedo = mix(horAlbedo, fakeForestCol, uAtmoFakeForest);
            horTreeMask = treeMask;
            horForestPatch = forestPatch;
          }
          diffuseColor.rgb = horAlbedo;`
        )
        .replace(
          '#include <lights_fragment_end>',
          `#include <lights_fragment_end>
          if (uAtmoFakeForest > 0.001 && horSideView > 0.001) {
            float horCanopyShadow = horTreeMask * horSunBacklit;
            float horFloorShade = horForestPatch * horSideView * (0.24 + 0.44 * horSunBacklit);
            float horDirOcc = clamp(max(0.90 * horCanopyShadow, horFloorShade), 0.0, 0.92);
            float horIndOcc = clamp(max(0.58 * horCanopyShadow, horFloorShade * 0.52), 0.0, 0.64);
            reflectedLight.directDiffuse *= (1.0 - horDirOcc);
            reflectedLight.indirectDiffuse *= (1.0 - horIndOcc);
          }`
        )
        .replace(
          '#include <fog_fragment>',
          `#ifdef USE_FOG
            float horBorderDist = computeHorizonBorderDist(vHorWorldPos.xz, uAtmoCoreHalf);
            gl_FragColor.rgb = applyHorizonAtmosphere(
              gl_FragColor.rgb,
              vHorWorldPos,
              cameraPosition,
              vFogDepth,
              fogColor,
              fogDensity,
              horBorderDist,
              1.0
            );
          #endif`
        );
    }
  };
  return mat;
}

const SNOW_ELEV_MIN_Y = 4.0;
const SNOW_ELEV_MAX_Y = 58.0;

const SNOW_SQ_HASH_GLSL = /* glsl */ `float snowSqHash3(vec3 p) {
  p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
  p *= 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}`;

const fmtGlslFloat = (v) => (Number.isInteger(v) ? `${v}.0` : `${v}`);

export function createSpruceMaterial(enableExpSnowStrip = false) {
  const treeSnowUniform = { value: 1.0 };
  const treeScaleUniform = { value: 1.0 };
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.78,
    metalness: 0.02,
    flatShading: true,
    shadowSide: THREE.FrontSide,
  });
  mat.userData.treeSnowUniform = treeSnowUniform;
  mat.userData.treeScaleUniform = treeScaleUniform;
  mat.customProgramCacheKey = () => (enableExpSnowStrip ? 'spruce_season_exp_v4' : 'spruce_season_v4');

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uTreeSnow = treeSnowUniform;
    shader.uniforms.uTreeScale = treeScaleUniform;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTreeScale;
        varying float vTreeLocalY;
        varying vec3 vTreeWorldPos;
        ${enableExpSnowStrip ? 'varying float vTreeSnowKeep;' : ''}`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vTreeLocalY = position.y;
        transformed *= uTreeScale;
        vec4 treeWorld = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          treeWorld = instanceMatrix * treeWorld;
        #endif
        treeWorld = modelMatrix * treeWorld;
        vTreeWorldPos = treeWorld.xyz;`
      );

    if (enableExpSnowStrip) {
      shader.vertexShader = shader.vertexShader.replace(
        '#include <color_vertex>',
        `#include <color_vertex>
        vTreeSnowKeep = 1.0;
        #ifdef USE_INSTANCING_COLOR
          if (vColor.b > 0.45) {
            vColor.b -= 0.50;
            vTreeSnowKeep = 0.0;
          }
        #endif`
      );
    }

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTreeSnow;
        varying float vTreeLocalY;
        varying vec3 vTreeWorldPos;
        ${enableExpSnowStrip ? 'varying float vTreeSnowKeep;' : ''}

        ${SNOW_SQ_HASH_GLSL}`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // Crisp world-space snow squares: elevation scales square density while keeping each square solid white
        if (uTreeSnow > 0.001) {
          vec3 sqCell = floor(vTreeWorldPos * 13.5);
          float sqH = snowSqHash3(sqCell);
          float elevT = smoothstep(${fmtGlslFloat(SNOW_ELEV_MIN_Y)}, ${fmtGlslFloat(SNOW_ELEV_MAX_Y)}, vTreeWorldPos.y);
          float snowElev = elevT * elevT;
          float crown = smoothstep(0.08, 0.85, vTreeLocalY);
          float baseThresh = vTreeLocalY > 0.88 ? 0.955 : mix(0.994, 0.97, crown);
          float summitThresh = vTreeLocalY > 0.88 ? 0.14 : mix(0.57, 0.26, crown);
          float thresh = mix(baseThresh, summitThresh, snowElev);
          float isSnow = step(thresh, sqH);
          float sqAlpha = mix(0.68, 1.0, snowSqHash3(sqCell + vec3(19.3, 7.1, 31.7)));
          vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, isSnow * sqAlpha * uTreeSnow${enableExpSnowStrip ? ' * vTreeSnowKeep' : ''});
        }
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocalY));`
      );
  };

  return mat;
}

export function createSnowPlatformMaterial(snowMixUniform = null) {
  const platSnowUniform = snowMixUniform || { value: 1.0 };
  const mat = new THREE.MeshStandardMaterial({
    color: 0x704b30,
    roughness: 0.82,
    metalness: 0.04,
  });
  mat.userData.snowMixUniform = platSnowUniform;
  mat.customProgramCacheKey = () => 'snow_platform_v2';

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uPlatSnow = platSnowUniform;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vPlatWorldPos;
        varying float vPlatWorldNormalY;
        varying float vPlatLocalX;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vPlatLocalX = position.x;
        vPlatWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vPlatWorldNormalY = normalize(mat3(modelMatrix) * objectNormal).y;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uPlatSnow;
        varying vec3 vPlatWorldPos;
        varying float vPlatWorldNormalY;
        varying float vPlatLocalX;

        ${SNOW_SQ_HASH_GLSL}`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float platSnowMask = 0.0;
        if (uPlatSnow > 0.001 && vPlatWorldNormalY > 0.5) {
          vec3 sqCell = floor(vPlatWorldPos * 16.0);
          float sqH = snowSqHash3(sqCell);
          float inBoardingLane = step(abs(vPlatLocalX - 0.27), 0.14);
          float thresh = mix(0.42, 0.62, inBoardingLane);
          float isSnow = step(thresh, sqH);
          float sqAlpha = mix(0.68, 1.0, snowSqHash3(sqCell + vec3(19.3, 7.1, 31.7)));
          vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
          platSnowMask = isSnow * sqAlpha * uPlatSnow;
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, platSnowMask);
        }`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.52, platSnowMask);`
      );
  };

  return mat;
}

/**
 * Attaches a concise procedural world-space snow-squares overlay to a MeshStandardMaterial.
 * Safely chains onto any existing onBeforeCompile / customProgramCacheKey hooks.
 */
export function attachSnowSquaresShader(
  mat,
  {
    tag,
    snowMixUniform = null,
    cellScale = 26.0,
    elevMinY = null,
    elevMaxY = null,
    baseThreshSide = 1.01,
    baseThreshTop = 1.01,
    summitThreshSide = 0.56,
    summitThreshTop = 0.34,
    upBiasMin = -0.15,
    upBiasMax = 0.75,
    topShade = 1.0,
    snowRoughness = 0.58,
    snowMetalness = 0.02,
  } = {}
) {
  if (!mat || !mat.isMeshStandardMaterial) return mat;
  const snowUniform = snowMixUniform || { value: 1.0 };
  mat.userData.snowMixUniform = snowUniform;

  const hasElev = elevMinY !== null && elevMaxY !== null;
  const needsUpBias = baseThreshSide !== baseThreshTop || (hasElev && summitThreshSide !== summitThreshTop);
  const needsNormalY = topShade !== 1.0 || needsUpBias;

  const baseExpr =
    baseThreshSide === baseThreshTop
      ? fmtGlslFloat(baseThreshSide)
      : `mix(${fmtGlslFloat(baseThreshSide)}, ${fmtGlslFloat(baseThreshTop)}, upBias)`;
  const summitExpr =
    summitThreshSide === summitThreshTop
      ? fmtGlslFloat(summitThreshSide)
      : `mix(${fmtGlslFloat(summitThreshSide)}, ${fmtGlslFloat(summitThreshTop)}, upBias)`;

  const threshGlsl = hasElev
    ? `float sElevT = smoothstep(${fmtGlslFloat(elevMinY)}, ${fmtGlslFloat(elevMaxY)}, vSnowSqPos.y);
          float sElev = sElevT * sElevT;
          float snowSqThresh = mix(${baseExpr}, ${summitExpr}, sElev);`
    : `float snowSqThresh = ${baseExpr};`;

  const prevCompile = mat.onBeforeCompile;
  const hasCustomKey =
    typeof mat.customProgramCacheKey === 'function' &&
    mat.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey;
  const prevCustomKeyFn = hasCustomKey ? mat.customProgramCacheKey : null;
  const cacheSuffix = `snow_sq_${tag}_v1`;

  mat.customProgramCacheKey = function () {
    const baseKey = prevCustomKeyFn ? prevCustomKeyFn.call(this) : 'std';
    return `${baseKey}|${cacheSuffix}`;
  };

  mat.onBeforeCompile = function (shader, renderer) {
    if (prevCompile) {
      prevCompile.call(this, shader, renderer);
    }
    shader.uniforms.uSnowSq = snowUniform;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vSnowSqPos;${needsNormalY ? '\n        varying float vSnowSqNormY;' : ''}`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vSnowSqPos = (modelMatrix * vec4(transformed, 1.0)).xyz;${
          needsNormalY ? '\n        vSnowSqNormY = normalize(mat3(modelMatrix) * objectNormal).y;' : ''
        }`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uSnowSq;
        varying vec3 vSnowSqPos;${needsNormalY ? '\n        varying float vSnowSqNormY;' : ''}

        ${SNOW_SQ_HASH_GLSL}`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>${
          topShade !== 1.0 ? `\n        if (vSnowSqNormY > 0.35) diffuseColor.rgb *= ${fmtGlslFloat(topShade)};` : ''
        }
        float snowSqMask = 0.0;
        if (uSnowSq > 0.001) {
          vec3 sqCell = floor(vSnowSqPos * ${fmtGlslFloat(cellScale)});
          float sqH = snowSqHash3(sqCell);${
            needsUpBias
              ? `\n          float upBias = smoothstep(${fmtGlslFloat(upBiasMin)}, ${fmtGlslFloat(upBiasMax)}, vSnowSqNormY);`
              : ''
          }
          ${threshGlsl}
          float isSnow = step(snowSqThresh, sqH);
          float sqAlpha = mix(0.68, 1.0, snowSqHash3(sqCell + vec3(19.3, 7.1, 31.7)));
          snowSqMask = isSnow * sqAlpha * uSnowSq;
          vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
          diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, snowSqMask);
        }`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, ${fmtGlslFloat(snowRoughness)}, snowSqMask);`
      )
      .replace(
        '#include <metalnessmap_fragment>',
        `#include <metalnessmap_fragment>
        metalnessFactor = mix(metalnessFactor, ${fmtGlslFloat(snowMetalness)}, snowSqMask);`
      );
  };

  return mat;
}

export function createOldPaintedMetalMaterial() {
  const size = 256;
  const cAlb = document.createElement('canvas');
  cAlb.width = size;
  cAlb.height = size;
  const ctxA = cAlb.getContext('2d');
  ctxA.fillStyle = '#787f87';
  ctxA.fillRect(0, 0, size, size);

  const cRough = document.createElement('canvas');
  cRough.width = size;
  cRough.height = size;
  const ctxR = cRough.getContext('2d');
  ctxR.fillStyle = '#9a9a9a';
  ctxR.fillRect(0, 0, size, size);

  // Procedural paint weathering, dark grime streaks, and subtle rust chips
  let seed = 42;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 650; i++) {
    const x = rand() * size;
    const y = rand() * size;
    const w = 1 + rand() * 5;
    const h = 4 + rand() * 24;
    if (rand() < 0.28) {
      ctxA.fillStyle = 'rgba(104, 82, 66, 0.32)'; // old rust stain
      ctxR.fillStyle = 'rgba(220, 220, 220, 0.45)';
    } else if (rand() < 0.65) {
      ctxA.fillStyle = 'rgba(84, 90, 96, 0.28)'; // darker worn paint
      ctxR.fillStyle = 'rgba(175, 175, 175, 0.35)';
    } else {
      ctxA.fillStyle = 'rgba(155, 162, 168, 0.25)'; // sun-faded chalky grey
      ctxR.fillStyle = 'rgba(140, 140, 140, 0.30)';
    }
    ctxA.fillRect(x, y, w, h);
    ctxR.fillRect(x, y, w, h);
  }

  const map = new THREE.CanvasTexture(cAlb);
  map.wrapS = THREE.RepeatWrapping;
  map.wrapT = THREE.RepeatWrapping;
  map.colorSpace = THREE.SRGBColorSpace;

  const roughnessMap = new THREE.CanvasTexture(cRough);
  roughnessMap.wrapS = THREE.RepeatWrapping;
  roughnessMap.wrapT = THREE.RepeatWrapping;

  return new THREE.MeshStandardMaterial({
    map,
    roughnessMap,
    roughness: 0.72,
    metalness: 0.38,
  });
}

export function createGhostMaterial() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const img = ctx.createImageData(size, size);
  const data = img.data;
  const tau = Math.PI * 2;

  for (let y = 0; y < size; y++) {
    const v = (y / size) * tau;
    for (let x = 0; x < size; x++) {
      const u = (x / size) * tau;
      const w1 = Math.sin(u * 2.0 + Math.sin(v * 2.0) * 1.1);
      const w2 = Math.cos(u * 3.0 - v * 2.0 + 0.7);
      const w3 = Math.sin(v * 4.0 + Math.cos(u * 2.0) * 1.3);
      const val = 0.72 + 0.14 * w1 + 0.08 * w2 + 0.06 * w3;
      const byte = Math.max(0, Math.min(255, Math.round(val * 255)));
      const idx = (y * size + x) * 4;
      data[idx] = byte;
      data[idx + 1] = byte;
      data[idx + 2] = byte;
      data[idx + 3] = 255;
    }
  }
  ctx.putImageData(img, 0, 0);

  const ghostTex = new THREE.CanvasTexture(canvas);
  ghostTex.wrapS = THREE.RepeatWrapping;
  ghostTex.wrapT = THREE.RepeatWrapping;
  ghostTex.colorSpace = THREE.NoColorSpace;
  ghostTex.magFilter = THREE.LinearFilter;
  ghostTex.minFilter = THREE.LinearFilter;

  const timeUniform = { value: 0 };
  const mat = new THREE.MeshBasicMaterial({
    color: 0xffffff,
    transparent: true,
    opacity: 0.62,
    depthWrite: false,
    side: THREE.FrontSide,
    fog: true,
  });
  mat.userData.timeUniform = timeUniform;
  mat.customProgramCacheKey = () => 'ghost_spectral_v1';
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uGhostTex = { value: ghostTex };
    shader.uniforms.uGhostTime = timeUniform;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vGhostViewNormal;
        varying vec3 vGhostViewDir;
        varying vec3 vGhostWorldPos;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vec3 gN = normal;
        vec4 gPos = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          gN = mat3(instanceMatrix) * gN;
          gPos = instanceMatrix * gPos;
        #endif
        vec4 gWorldPos = modelMatrix * gPos;
        vGhostWorldPos = gWorldPos.xyz;
        vGhostViewNormal = normalize(normalMatrix * gN + vec3(0.0, 0.0, 1e-5));
        vGhostViewDir = normalize(-(viewMatrix * gWorldPos).xyz);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uGhostTex;
        uniform float uGhostTime;
        varying vec3 vGhostViewNormal;
        varying vec3 vGhostViewDir;
        varying vec3 vGhostWorldPos;`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec3 gN = normalize(vGhostViewNormal);
        vec3 gV = normalize(vGhostViewDir);
        float gFresnel = pow(1.0 - abs(dot(gN, gV)), 1.65);
        vec2 gUv = vec2(
          (vGhostWorldPos.x + vGhostWorldPos.z) * 0.42,
          vGhostWorldPos.y * 0.75 - uGhostTime * 0.22
        );
        float gWisp = texture2D(uGhostTex, gUv).r;
        float gPulse = 0.92 + 0.08 * sin(uGhostTime * 1.9 + vGhostWorldPos.y * 1.4);
        vec3 gCore = vec3(0.20, 0.72, 0.88);
        vec3 gRim = vec3(0.82, 1.05, 1.05);
        diffuseColor.rgb = mix(gCore * (0.78 + 0.34 * gWisp), gRim, gFresnel * 0.78) * gPulse;
        diffuseColor.a = clamp(opacity * (0.58 + 0.56 * gFresnel) * (0.76 + 0.34 * gWisp), 0.22, 0.84);`
      );
  };
  return mat;
}

export function createTbarTrackMaterial({ sunDirUniform = null, snowMixUniform = null } = {}) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uSunDir: sunDirUniform || { value: new THREE.Vector3(0.5, 0.7, 0.5).normalize() },
      uSunIntensity: { value: 1.4 },
      uSnowMix: snowMixUniform || { value: 1.0 },
      uFogColor: { value: new THREE.Color('#d2e2f2') },
      uFogDensity: { value: 0.00112 },
      uTint: { value: new THREE.Color('#ffffff') },
    },
    vertexShader: /* glsl */ `
      attribute float aAlong;
      attribute float aFade;
      attribute vec3 aTangent;
      attribute vec3 aRight;

      varying vec2 vUv;
      varying float vAlong;
      varying float vFade;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vTangentW;
      varying vec3 vRightW;
      varying float vViewDist;

      void main() {
        vUv = uv;
        vAlong = aAlong;
        vFade = aFade;
        vTangentW = aTangent;
        vRightW = aRight;
        vec4 worldPos = modelMatrix * vec4(position, 1.0);
        vWorldPos = worldPos.xyz;
        vNormalW = normalize(mat3(modelMatrix) * normal);
        vec4 mvPos = viewMatrix * worldPos;
        vViewDist = -mvPos.z;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uSunDir;
      uniform float uSunIntensity;
      uniform float uSnowMix;
      uniform vec3 uFogColor;
      uniform float uFogDensity;
      uniform vec3 uTint;

      varying vec2 vUv;
      varying float vAlong;
      varying float vFade;
      varying vec3 vWorldPos;
      varying vec3 vNormalW;
      varying vec3 vTangentW;
      varying vec3 vRightW;
      varying float vViewDist;

      void main() {
        float snowFade = smoothstep(0.15, 0.65, uSnowMix);
        if (snowFade <= 0.005 || vFade <= 0.005) discard;

        float u = vUv.x;
        float edgeVarL = 0.045 * sin(vAlong * 0.78 + 0.4) + 0.028 * sin(vAlong * 1.95 - 1.2);
        float edgeVarR = 0.045 * sin(vAlong * 0.91 - 0.9) + 0.025 * sin(vAlong * 2.25 + 0.7);
        float edgeMask = smoothstep(0.0 + edgeVarL, 0.25 + edgeVarL, u) * smoothstep(1.0 + edgeVarR, 0.75 + edgeVarR, u);
        if (edgeMask <= 0.005) discard;

        // Subtle organic along-track ski sway
        float sway = 0.026 * sin(vAlong * 1.45) + 0.013 * sin(vAlong * 3.6 + 1.1);
        float uw = u + sway;

        // 4 subtle longitudinal ski-compaction ruts across the uptrack with along-track variation
        float w0 = 0.78 + 0.22 * sin(vAlong * 0.61);
        float w1 = 0.85 + 0.15 * cos(vAlong * 0.83 + 1.3);
        float w2 = 0.85 + 0.15 * sin(vAlong * 0.73 + 2.4);
        float w3 = 0.78 + 0.22 * cos(vAlong * 0.57 + 0.5);
        float d0 = (uw - 0.30) / 0.055;
        float d1 = (uw - 0.43) / 0.055;
        float d2 = (uw - 0.57) / 0.055;
        float d3 = (uw - 0.70) / 0.055;
        float e0 = exp(-d0 * d0) * w0;
        float e1 = exp(-d1 * d1) * w1;
        float e2 = exp(-d2 * d2) * w2;
        float e3 = exp(-d3 * d3) * w3;
        float ruts = clamp(e0 + e1 + e2 + e3, 0.0, 1.0);

        // Analytical cross-track derivative for micro-normal tilt
        float dRutDu =
          -2.0 * (d0 / 0.055) * e0
          -2.0 * (d1 / 0.055) * e1
          -2.0 * (d2 / 0.055) * e2
          -2.0 * (d3 / 0.055) * e3;

        // Low-cost pure-ALU patchy wind-blown snow & fine grain breakup
        float patchVar = 0.62 + 0.38 * (0.5 + 0.5 * sin(vAlong * 0.43 + u * 4.2) * cos(vAlong * 1.17 - u * 3.1));
        float grain = 0.88 + 0.12 * sin(vAlong * 5.7 + u * 31.0) * cos(vAlong * 3.3 - u * 19.0);

        // Distance-faded fine brushed longitudinal ski-edge lines
        float fineDistFade = smoothstep(140.0, 26.0, vViewDist);
        float fineWaveA = sin((uw + 0.008 * sin(vAlong * 2.3)) * 88.0);
        float fineWaveB = sin((u - sway * 0.45) * 145.0);
        float fineLines = (0.55 * fineWaveA + 0.45 * fineWaveB) * fineDistFade;
        float fineDerivative = (0.55 * cos((uw + 0.008 * sin(vAlong * 2.3)) * 88.0) + 0.45 * cos((u - sway * 0.45) * 145.0)) * fineDistFade;

        vec3 N = normalize(vNormalW);
        vec3 T = normalize(vTangentW);
        vec3 R = normalize(vRightW);
        vec3 V = normalize(cameraPosition - vWorldPos);
        vec3 L = normalize(uSunDir);
        vec3 H = normalize(L + V);

        float normalTilt = clamp((-dRutDu * 0.028 + fineDerivative * 0.14) * edgeMask, -0.45, 0.45);
        vec3 Nrut = normalize(N + R * normalTilt);

        // Specular polish & anisotropic side-to-side longitudinal sheen
        float sunVis = smoothstep(0.02, 0.25, uSunIntensity);
        float NdotH = max(dot(Nrut, H), 0.0);
        float broadSheen = pow(NdotH, 16.0) * (0.34 + 0.30 * ruts);
        float aniso = 1.0 - abs(dot(T, H));
        float fineMask = smoothstep(-0.15, 0.85, fineLines);
        float lineGlint = pow(NdotH, 68.0) * fineMask * aniso * 1.15;
        float sideGrazing = pow(1.0 - max(dot(N, V), 0.0), 2.1) * (0.28 + 0.52 * fineMask) * (0.45 + 0.55 * ruts);
        float specTotal = (broadSheen + lineGlint + sideGrazing * 0.42) * sunVis * 0.62 * patchVar;

        // Crisp cool icy-snow compression base + polished specular highlight
        vec3 baseBed = mix(vec3(0.89, 0.94, 0.99), vec3(0.75, 0.84, 0.94), ruts * 0.65) * uTint;
        baseBed += vec3(0.03, 0.04, 0.05) * fineLines * grain * uTint;
        vec3 specCol = vec3(0.95, 0.98, 1.0) * specTotal * (0.45 + 0.45 * min(uSunIntensity, 1.6));
        vec3 trackRgb = baseBed + specCol;

        float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
        vec3 finalRgb = mix(trackRgb, uFogColor, clamp(fogFactor, 0.0, 1.0));

        float baseAlpha = 0.50 * (0.19 + 0.22 * ruts + 0.07 * fineMask + min(0.28, specTotal * 0.40)) * edgeMask * vFade * snowFade * patchVar * grain;
        float finalAlpha = clamp(baseAlpha, 0.0, 0.36) * (1.0 - 0.85 * fogFactor);
        if (finalAlpha < 0.005) discard;

        gl_FragColor = vec4(finalRgb, finalAlpha);
      }
    `,
    transparent: true,
    blending: THREE.NormalBlending,
    depthTest: true,
    depthWrite: false,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
}
