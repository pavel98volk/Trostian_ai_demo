import * as THREE from 'three';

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
        sky += uSunGlow * pow(sunAmt, 10.0) * 0.34;
        sky += vec3(1.0, 0.97, 0.9) * smoothstep(0.9985, 0.9997, sunAmt) * 1.4;
        if (uStarAlpha > 0.01 && d.y > 0.06) {
          vec3 sc = floor(d * 210.0);
          float sh = starHash(sc);
          float star = smoothstep(0.994, 0.9995, sh);
          vec3 center = (sc + 0.5) / 210.0;
          float dist = length(d - normalize(center)) * 210.0;
          float dotMask = smoothstep(0.42, 0.12, dist);
          float elevFade = smoothstep(0.06, 0.28, d.y);
          sky += vec3(0.88, 0.93, 1.0) * star * dotMask * elevFade * uStarAlpha * 0.95;
        }
        gl_FragColor = vec4(sky, 1.0);
      }
    `,
  });
  return new THREE.Mesh(geo, mat);
}

export function createSnowTerrainMaterial(normalTex, surfaceTex, roadTex, sunDir) {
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

  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    normalMap: normalTex,
    normalMapType: THREE.ObjectSpaceNormalMap,
    normalScale: new THREE.Vector2(1.0, 1.0),
    roughness: 0.58,
    metalness: 0.02,
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uSurfaceMap = { value: surfaceTex };
    shader.uniforms.uRoadMap = { value: roadTex };
    shader.uniforms.uSunDir = { value: sunDir.clone().normalize() };
    mat.userData.sunDirUniform = shader.uniforms.uSunDir;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform vec3 uSunDir;
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vSurfUv = uv;
        vSnowWorldPos = (modelMatrix * vec4(transformed, 1.0)).xyz;
        vSunDirView = normalize((viewMatrix * vec4(uSunDir, 0.0)).xyz);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform sampler2D uSurfaceMap;
        uniform sampler2D uRoadMap;
        varying vec3 vSnowWorldPos;
        varying vec3 vSunDirView;
        varying vec2 vSurfUv;

        float snowHash(vec3 p) {
          p = fract(p * 0.3183099 + 0.1);
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        vec4 surf = texture2D(uSurfaceMap, vSurfUv);
        float roadSdf = texture2D(uRoadMap, vSurfUv).r;
        float roadActive = smoothstep(0.01, 0.05, roadSdf);
        float roadDistM = (1.0 - roadSdf) * 6.0;
        float roadMask = smoothstep(3.8, 1.9, roadDistM) * roadActive;
        float tireRut = exp(-pow((roadDistM - 1.1) / 0.52, 2.0)) * roadActive;
        float roadCenter = exp(-pow(roadDistM / 0.62, 2.0)) * roadActive;

        float pisteMask = surf.r;
        float forestFloor = surf.g;
        float slopeAmt = surf.b;
        float tbarSdf = clamp((surf.a - 0.502) * 2.0, 0.0, 1.0);
        float tbarDistM = (1.0 - tbarSdf) * 4.5;
        float tbarTrack = smoothstep(1.85, 0.95, tbarDistM) * smoothstep(0.02, 0.08, tbarSdf);

        // Pure crisp alpine snow with subtle cool shadow under forest, icy compacted T-bar tracks, & granite cliffs
        vec3 snowClean = vec3(0.96, 0.98, 1.0);
        vec3 snowForest = vec3(0.76, 0.83, 0.89);
        vec3 rockTint = vec3(0.50, 0.54, 0.59);
        float corduroy = 0.03 * sin((vSnowWorldPos.x * 1.4 - vSnowWorldPos.z * 0.9) * 18.0);
        vec3 trackCol = vec3(0.56, 0.67, 0.80) + vec3(corduroy);

        vec3 baseCol = mix(snowClean, snowForest, forestFloor * 0.52 * (1.0 - tbarTrack));
        baseCol = mix(baseCol, snowClean * 1.02, pisteMask * 0.75 * (1.0 - tbarTrack));
        baseCol = mix(baseCol, trackCol, tbarTrack * 0.92);
        float cliff = smoothstep(0.68, 0.95, slopeAmt) * (1.0 - max(pisteMask, tbarTrack) * 0.85);
        baseCol = mix(baseCol, rockTint, cliff * 0.55);

        // Mountain dirt & crushed gravel road (вулиця Августина Волошина toward Slavsko) with damp wheel ruts
        float pebbleNoise = snowHash(floor(vSnowWorldPos * 26.0));
        vec3 gravelDry = mix(vec3(0.42, 0.37, 0.32), vec3(0.52, 0.48, 0.44), pebbleNoise);
        vec3 gravelRut = vec3(0.24, 0.20, 0.16);
        vec3 roadCol = mix(gravelDry, gravelRut, tireRut * 0.78);
        roadCol = mix(roadCol, vec3(0.66, 0.67, 0.68), roadCenter * (0.28 + 0.18 * pebbleNoise));
        baseCol = mix(baseCol, roadCol, roadMask * 0.94);

        diffuseColor.rgb *= baseCol;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        vec4 surfR = texture2D(uSurfaceMap, vSurfUv);
        float roadSdfR = texture2D(uRoadMap, vSurfUv).r;
        float roadMaskR = smoothstep(3.8, 1.9, (1.0 - roadSdfR) * 6.0) * smoothstep(0.01, 0.05, roadSdfR);
        float tbarSdfR = clamp((surfR.a - 0.502) * 2.0, 0.0, 1.0);
        float tbarR = smoothstep(1.85, 0.95, (1.0 - tbarSdfR) * 4.5) * smoothstep(0.02, 0.08, tbarSdfR);
        roughnessFactor = mix(0.62, 0.34, surfR.r);
        roughnessFactor = mix(roughnessFactor, 0.78, surfR.g * 0.4 * (1.0 - tbarR));
        roughnessFactor = mix(roughnessFactor, 0.46, tbarR * 0.85);
        roughnessFactor = mix(roughnessFactor, 0.90, roadMaskR);`
      )
      .replace(
        '#include <dithering_fragment>',
        `// Subtle view-dependent snow crystal micro-sparkle glints on sunlit slopes
        float roadSdfG = texture2D(uRoadMap, vSurfUv).r;
        float roadMaskG = smoothstep(3.8, 1.9, (1.0 - roadSdfG) * 6.0) * smoothstep(0.01, 0.05, roadSdfG);
        vec3 halfVecView = normalize(normalize(vSunDirView) + normalize(vViewPosition));
        float glintCell = snowHash(floor(vSnowWorldPos * 14.0));
        float glintMask = smoothstep(0.965, 0.998, glintCell);
        float specAlign = pow(max(dot(normalize(normal), halfVecView), 0.0), 36.0);
        gl_FragColor.rgb += vec3(0.32, 0.35, 0.40) * glintMask * specAlign * (1.0 - roadMaskG);
        #include <dithering_fragment>`
      );
  };

  return mat;
}

export function createHorizonMaterial() {
  return new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.86,
    metalness: 0.02,
    flatShading: true,
  });
}

// Backup of the triangular-facet low-poly spruce snow overlay (swap into #include <color_fragment> if desired)
export const SPRUCE_SNOW_TRIANGLES_BACKUP_GLSL = `#include <color_fragment>
        // Coarse low-poly triangular snow facets wrapped seamlessly around the 5-sided cone
        float ang = atan(vTreeLocal.z, vTreeLocal.x);
        float u = fract((ang + 3.14159265) / 6.2831853 + vTreeSeed * 0.2) * 10.0;
        float v = vTreeLocal.y * 5.5;
        float row = floor(v);
        float fy = fract(v);
        float colPos = mod(u + 0.5 * mod(row, 2.0), 10.0);
        float col = floor(colPos);
        float fx = fract(colPos);
        float diag = mod(row + col, 2.0) < 0.5 ? step(fx, fy) : step(1.0 - fx, fy);

        float h = spruceHash3(vec3(col, row * 2.0 + diag, floor(vTreeSeed * 128.0)));
        float yCell = (row + 0.5) / 5.5;
        float thresh = yCell > 0.78
          ? 0.24
          : yCell > 0.34
          ? mix(0.68, 0.42, (yCell - 0.34) / 0.44)
          : yCell > 0.16
          ? 0.76
          : 1.1;
        float isSnow = step(thresh, h);
        vec3 snowFacetCol = mix(vec3(0.86, 0.93, 0.99), vec3(0.98, 0.99, 1.0), fract(h * 7.31));
        diffuseColor.rgb = mix(diffuseColor.rgb, snowFacetCol, isSnow * 0.92);`;

export function createSpruceMaterial() {
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.78,
    metalness: 0.02,
    flatShading: true,
    shadowSide: THREE.FrontSide,
  });

  mat.onBeforeCompile = (shader) => {
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vTreeLocal;
        varying vec3 vTreeWorldPos;
        varying float vTreeSeed;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vTreeLocal = position;
        vTreeSeed = 0.37;
        vec4 treeWorld = vec4(transformed, 1.0);
        #ifdef USE_INSTANCING
          vTreeSeed = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
          treeWorld = instanceMatrix * treeWorld;
        #endif
        treeWorld = modelMatrix * treeWorld;
        vTreeWorldPos = treeWorld.xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vTreeLocal;
        varying vec3 vTreeWorldPos;
        varying float vTreeSeed;

        float spruceHash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // Crisp world-space white/white-ish snow squares with elevation-scaled opacity & coverage
        vec3 sqCell = floor(vTreeWorldPos * 13.5);
        float sqH = spruceHash3(sqCell);
        float elevT = smoothstep(10.0, 58.0, vTreeWorldPos.y);
        float crown = smoothstep(0.08, 0.85, vTreeLocal.y);
        float thresh = (vTreeLocal.y > 0.88 ? 0.40 : mix(0.88, 0.58, crown)) - mix(0.04, 0.13, elevT);
        float isSnow = step(thresh, sqH);
        float alphaExp = mix(0.50, 0.333, elevT);
        float sqAlpha = pow(max(spruceHash3(sqCell + vec3(19.3, 7.1, 31.7)), 0.0001), alphaExp);
        vec3 snowSqCol = mix(vec3(0.84, 0.91, 0.98), vec3(0.98, 0.99, 1.0), fract(sqH * 11.3));
        diffuseColor.rgb = mix(diffuseColor.rgb, snowSqCol, isSnow * sqAlpha);
        diffuseColor.rgb *= mix(0.84, 1.0, smoothstep(0.0, 0.12, vTreeLocal.y));`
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
