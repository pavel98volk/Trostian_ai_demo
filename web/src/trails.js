import * as THREE from 'three';

const FILL_LIGHT_DIR = new THREE.Vector3(220, 120, -210).normalize();

const TRAIL_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aUvW;
  attribute float aBirth;
  attribute float aAlpha;
  attribute float aMode;
  attribute float aSlip;

  varying vec2 vUvW;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying vec3 vNormalW;
  varying float vViewDist;

  void main() {
    vUvW = aUvW;
    vBirth = aBirth;
    vAlpha = aAlpha;
    vMode = aMode;
    vSlip = aSlip;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const TRAIL_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uLife;
  uniform vec3 uSunDir;
  uniform vec3 uSunLight;
  uniform vec3 uHemiSky;
  uniform vec3 uHemiGnd;
  uniform vec3 uFillDir;
  uniform vec3 uFillLight;
  uniform vec3 uFogColor;
  uniform float uFogDensity;

  varying vec2 vUvW;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying vec3 vNormalW;
  varying float vViewDist;

  void main() {
    float age = uTime - vBirth;
    if (age < -0.01 || age > uLife || vAlpha <= 0.001) {
      discard;
    }

    float fade = 1.0 - smoothstep(0.8, uLife, max(age, 0.0));
    float s = clamp(vSlip, 0.0, 1.0);
    float u = vUvW.x / max(vUvW.y, 1e-4);

    // Ski mode (vMode < 0.5): crisp twin grooves when straight -> widened skidded swath when canted
    float skiSep = mix(0.26, 0.17, s);
    float skiSigma = mix(0.105, 0.25, s);
    float dL = (u - (0.5 - skiSep)) / skiSigma;
    float dR = (u - (0.5 + skiSep)) / skiSigma;
    float skiEdges = max(exp(-dL * dL), exp(-dR * dR));
    float dSwath = (u - 0.5) / mix(0.18, 0.38, s);
    float skiSwath = exp(-dSwath * dSwath) * smoothstep(0.12, 0.68, s) * 0.78;
    float skiTracks = max(skiEdges, skiSwath);

    // Snowboard mode (vMode >= 0.5): single crisp carve straight -> wide canted/skidded swath
    float snbSigma = mix(0.22, 0.39, s);
    float dSingle = (u - 0.50) / snbSigma;
    float snbTrack = exp(-dSingle * dSingle);
    float tracks = mix(skiTracks, snbTrack, step(0.5, vMode));

    float alpha = tracks * fade * vAlpha;
    if (alpha < 0.01) {
      discard;
    }

    // Terrain-matched Lambert diffuse lighting (eliminates dark-blue trails at night)
    vec3 N = normalize(vNormalW);
    vec3 snowAlbedo = mix(vec3(0.89, 0.905, 0.925), vec3(0.74, 0.79, 0.86), tracks);
    vec3 hemiIrr = mix(uHemiGnd, uHemiSky, 0.5 * N.y + 0.5);
    float NdotL = max(dot(N, normalize(uSunDir)), 0.0);
    float NdotF = max(dot(N, uFillDir), 0.0);
    vec3 lit = snowAlbedo * ((hemiIrr + uFillLight * NdotF + uSunLight * NdotL) * 0.3183099);

    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 color = mix(lit, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, alpha * (1.0 - 0.85 * fogFactor));
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const HIGH_TRAIL_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aUvW;
  attribute float aBirth;
  attribute float aAlpha;
  attribute float aMode;
  attribute float aSlip;
  attribute vec2 aRight;

  uniform mat4 uStaticTreeShadowMatrix;

  varying vec2 vUvW;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying vec3 vWorldPos;
  varying vec3 vNormalW;
  varying vec3 vRightW;
  varying float vViewDist;
  varying vec4 vStaticTreeShadowCoord;

  void main() {
    vUvW = aUvW;
    vBirth = aBirth;
    vAlpha = aAlpha;
    vMode = aMode;
    vSlip = aSlip;
    vec4 worldPos = modelMatrix * vec4(position, 1.0);
    vWorldPos = worldPos.xyz;
    vNormalW = normalize(mat3(modelMatrix) * normal);
    vRightW = vec3(aRight.x, 0.0, aRight.y);
    vStaticTreeShadowCoord = uStaticTreeShadowMatrix * vec4(vWorldPos + vNormalW * 0.015, 1.0);
    vec4 mvPos = viewMatrix * worldPos;
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

function buildHighTrailFragmentShader(staticShadowFragGlsl) {
  return /* glsl */ `
    uniform float uTime;
    uniform float uLife;
    uniform vec3 uSunDir;
    uniform vec3 uSunLight;
    uniform vec3 uHemiSky;
    uniform vec3 uHemiGnd;
    uniform vec3 uFillDir;
    uniform vec3 uFillLight;
    uniform vec3 uFogColor;
    uniform float uFogDensity;
    ${staticShadowFragGlsl}

    varying vec2 vUvW;
    varying float vBirth;
    varying float vAlpha;
    varying float vMode;
    varying float vSlip;
    varying vec3 vWorldPos;
    varying vec3 vNormalW;
    varying vec3 vRightW;
    varying float vViewDist;

    // Flat-bottomed trapezoidal rail-edge groove matching terrain tracks -> vec3(prof, dProf_du, groove)
    vec3 evalFlatTrailGroove(float u, float center, float hwFlat, float hwBevel) {
      float s = u - center;
      float a = abs(s);
      float outer = hwFlat + hwBevel;
      float hwRim = hwBevel * 1.15;
      float rimEnd = outer + hwRim;
      if (a >= rimEnd) return vec3(0.0);

      float sgn = s >= 0.0 ? 1.0 : -1.0;
      const float rimH = 0.08;
      if (a <= hwFlat) {
        return vec3(-1.0, 0.0, 1.0);
      }
      if (a < outer) {
        float t = (a - hwFlat) / hwBevel;
        float sm = t * t * (3.0 - 2.0 * t);
        float dsm = 6.0 * t * (1.0 - t) / hwBevel;
        return vec3(-1.0 + (1.0 + rimH) * sm, sgn * (1.0 + rimH) * dsm, 1.0 - sm);
      }
      float r = (a - outer) / hwRim;
      float sm = r * r * (3.0 - 2.0 * r);
      float dsm = 6.0 * r * (1.0 - r) / hwRim;
      return vec3(rimH * (1.0 - sm), -sgn * rimH * dsm, 0.0);
    }

    void main() {
      float age = uTime - vBirth;
      if (age < -0.01 || age > uLife || vAlpha <= 0.001) discard;

      float fade = 1.0 - smoothstep(0.8, uLife, max(age, 0.0));
      float slip = clamp(vSlip, 0.0, 1.0);
      float u = vUvW.x / max(vUvW.y, 1e-4);

      // Ski mode: twin flat-bottomed grooves separated cleanly (no center ridge), widening on skid
      float skiSep = mix(0.22, 0.16, slip);
      float skiFlat = mix(0.055, 0.085, slip);
      float skiBev = mix(0.038, 0.055, slip);
      vec3 gL = evalFlatTrailGroove(u, 0.5 - skiSep, skiFlat, skiBev);
      vec3 gR = evalFlatTrailGroove(u, 0.5 + skiSep, skiFlat, skiBev);
      float skiProf = gL.x + gR.x;
      float skiDProf = gL.y + gR.y;
      float skiGroove = max(gL.z, gR.z);
      float swathW = smoothstep(0.18, 0.72, slip) * 0.65;
      if (swathW > 0.005) {
        vec3 gS = evalFlatTrailGroove(u, 0.5, mix(0.14, 0.22, slip), 0.05);
        skiProf = mix(skiProf, min(skiProf, gS.x * 0.65), swathW);
        skiDProf = mix(skiDProf, gS.y * 0.65, swathW);
        skiGroove = max(skiGroove, gS.z * swathW);
      }

      // Snowboard mode: single flat-bottomed carve ribbon widening on skid
      vec3 snbG = evalFlatTrailGroove(u, 0.5, mix(0.11, 0.20, slip), 0.048);

      float isSnb = step(0.5, vMode);
      float trailProf = mix(skiProf, snbG.x, isSnb);
      float trailDProf = mix(skiDProf, snbG.y, isSnb);
      float trailGroove = mix(skiGroove, snbG.z, isSnb);

      float trailEnv = smoothstep(0.0, 0.28, max(trailGroove, abs(trailProf) * 1.8));
      float distFade = smoothstep(90.0, 14.0, vViewDist);
      float trailAlpha = clamp(trailEnv * fade * min(1.0, vAlpha * 1.35) * mix(0.45, 1.0, distFade), 0.0, 0.78);
      if (trailAlpha < 0.01) discard;

      // Analytical sun + hemi + fill lighting + 1-tap WebGL2 hardware static tree shadow (zero PBR/VSM overhead)
      vec3 N = normalize(vNormalW);
      vec3 R = vRightW - N * dot(vRightW, N);
      float rLen2 = dot(R, R);
      if (rLen2 > 1e-6) {
        R *= inversesqrt(rLen2);
        float rawTilt = trailDProf * 0.017 * clamp(vAlpha * 1.25, 0.35, 1.0) * fade;
        float tilt = rawTilt / (1.0 + 0.55 * abs(rawTilt));
        N = normalize(N - R * tilt);
      }

      float treeShadow = getStaticTreeShadow(vStaticTreeShadowCoord);
      vec3 L = normalize(uSunDir);
      vec3 V = normalize(cameraPosition - vWorldPos);
      vec3 H = normalize(L + V);
      float NdotL = max(dot(N, L), 0.0);
      float NdotF = max(dot(N, uFillDir), 0.0);
      float NdotH = max(dot(N, H), 0.0);
      float h2 = NdotH * NdotH;
      float h4 = h2 * h2;
      float h8 = h4 * h4;
      float spec = (h8 * h8) * mix(0.04, 0.20, trailGroove) * NdotL;

      vec3 snowAlbedo = vec3(0.915, 0.922, 0.935);
      float grooveShade = clamp(trailGroove * 0.55 + max(-trailProf, 0.0) * 0.22, 0.0, 1.0);
      snowAlbedo *= mix(vec3(1.0), vec3(0.84, 0.88, 0.93), grooveShade * 0.48);
      snowAlbedo *= (1.0 + clamp(max(trailProf, 0.0), 0.0, 1.0) * 0.02);

      vec3 hemiIrr = mix(uHemiGnd, uHemiSky, 0.5 * N.y + 0.5);
      vec3 lit = snowAlbedo * ((hemiIrr + uFillLight * NdotF + uSunLight * (NdotL * treeShadow)) * 0.3183099)
               + uSunLight * (spec * treeShadow * 0.3183099);

      float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
      vec3 finalRgb = mix(lit, uFogColor, clamp(fogFactor, 0.0, 1.0));

      gl_FragColor = vec4(finalRgb, trailAlpha * (1.0 - 0.85 * fogFactor));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `;
}

export function buildSkiTrails(isMobile = false, sampleTerrainY = null, sampleTerrainNormal = null, shadowCtrl = null) {
  const maxQuads = isMobile ? 2200 : 5200;
  const maxVerts = maxQuads * 4;
  const maxIndices = maxQuads * 6;

  const positions = new Float32Array(maxVerts * 3);
  const normals = new Float32Array(maxVerts * 3);
  for (let i = 0; i < maxVerts; i++) normals[i * 3 + 1] = 1.0;
  const rights = new Float32Array(maxVerts * 2);
  const uvWs = new Float32Array(maxVerts * 2);
  const births = new Float32Array(maxVerts);
  const alphas = new Float32Array(maxVerts);
  const modes = new Float32Array(maxVerts);
  const slips = new Float32Array(maxVerts);
  births.fill(-1000.0);

  const indices = new Uint16Array(maxIndices);
  for (let q = 0; q < maxQuads; q++) {
    const v = q * 4;
    const idx = q * 6;
    indices[idx] = v;
    indices[idx + 1] = v + 1;
    indices[idx + 2] = v + 2;
    indices[idx + 3] = v;
    indices[idx + 4] = v + 2;
    indices[idx + 5] = v + 3;
  }

  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  const normAttr = new THREE.BufferAttribute(normals, 3);
  normAttr.setUsage(THREE.DynamicDrawUsage);
  const rightAttr = new THREE.BufferAttribute(rights, 2);
  rightAttr.setUsage(THREE.DynamicDrawUsage);
  const uvWAttr = new THREE.BufferAttribute(uvWs, 2);
  uvWAttr.setUsage(THREE.DynamicDrawUsage);
  const birthAttr = new THREE.BufferAttribute(births, 1);
  birthAttr.setUsage(THREE.DynamicDrawUsage);
  const alphaAttr = new THREE.BufferAttribute(alphas, 1);
  alphaAttr.setUsage(THREE.DynamicDrawUsage);
  const modeAttr = new THREE.BufferAttribute(modes, 1);
  modeAttr.setUsage(THREE.DynamicDrawUsage);
  const slipAttr = new THREE.BufferAttribute(slips, 1);
  slipAttr.setUsage(THREE.DynamicDrawUsage);

  geo.setAttribute('position', posAttr);
  geo.setAttribute('normal', normAttr);
  geo.setAttribute('aRight', rightAttr);
  geo.setAttribute('aUvW', uvWAttr);
  geo.setAttribute('aBirth', birthAttr);
  geo.setAttribute('aAlpha', alphaAttr);
  geo.setAttribute('aMode', modeAttr);
  geo.setAttribute('aSlip', slipAttr);
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 30, 0), 340);

  const uTime = { value: 0 };
  const uLife = { value: 6.5 };
  const sharedLightUniforms = {
    uSunDir: { value: new THREE.Vector3(0.4, 0.8, 0.4).normalize() },
    uSunLight: { value: new THREE.Color('#ffefd6').multiplyScalar(2.6) },
    uHemiSky: { value: new THREE.Color('#b8d1eb').multiplyScalar(1.14) },
    uHemiGnd: { value: new THREE.Color('#dfe6ee').multiplyScalar(1.14) },
    uFillDir: { value: FILL_LIGHT_DIR.clone() },
    uFillLight: { value: new THREE.Color('#cfddf0').multiplyScalar(0.40) },
    uFogColor: { value: new THREE.Color('#d2e2f2') },
    uFogDensity: { value: 0.00112 },
  };

  const mat = new THREE.ShaderMaterial({
    vertexShader: TRAIL_VERTEX_SHADER,
    fragmentShader: TRAIL_FRAGMENT_SHADER,
    uniforms: {
      uTime,
      uLife,
      ...sharedLightUniforms,
    },
    transparent: false,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendEquationAlpha: THREE.AddEquation,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    depthTest: true,
    depthWrite: false,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    toneMapped: true,
  });

  const sharedShadowUniforms = shadowCtrl ? shadowCtrl.getSharedUniforms() : null;
  const staticShadowGlsl = shadowCtrl
    ? shadowCtrl.getStaticShadowFragGlsl()
    : `varying vec4 vStaticTreeShadowCoord;\nfloat getStaticTreeShadow(vec4 c) { return 1.0; }`;

  const highCarveMat = new THREE.ShaderMaterial({
    vertexShader: HIGH_TRAIL_VERTEX_SHADER,
    fragmentShader: buildHighTrailFragmentShader(staticShadowGlsl),
    uniforms: {
      uTime,
      uLife,
      ...sharedLightUniforms,
      uStaticTreeShadowMap: sharedShadowUniforms ? sharedShadowUniforms.uStaticTreeShadowMap : { value: null },
      uStaticTreeShadowMatrix: sharedShadowUniforms ? sharedShadowUniforms.uStaticTreeShadowMatrix : { value: new THREE.Matrix4() },
      uStaticTreeShadowStrength: sharedShadowUniforms ? sharedShadowUniforms.uStaticTreeShadowStrength : { value: 0.0 },
      uStaticTreeShadowBias: { value: -0.00015 },
    },
    transparent: false,
    blending: THREE.CustomBlending,
    blendEquation: THREE.AddEquation,
    blendSrc: THREE.SrcAlphaFactor,
    blendDst: THREE.OneMinusSrcAlphaFactor,
    blendEquationAlpha: THREE.AddEquation,
    blendSrcAlpha: THREE.OneFactor,
    blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    depthTest: true,
    depthWrite: false,
    side: THREE.FrontSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
    toneMapped: true,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'CarvedSkiTrails';
  mesh.frustumCulled = false;
  mesh.renderOrder = 2;

  let cursor = 0;
  let dirtyStart = -1;
  let dirtyCount = 0;
  const dynamicAttrs = [posAttr, normAttr, rightAttr, uvWAttr, birthAttr, alphaAttr, modeAttr, slipAttr];
  const sNorm0 = new THREE.Vector3(0, 1, 0);
  const sNorm1 = new THREE.Vector3(0, 1, 0);

  function sampleCornerY(cx, cz, centerGroundY, bridgeLift) {
    if (sampleTerrainY) {
      return sampleTerrainY(cx, cz) + 0.014 + bridgeLift;
    }
    return centerGroundY + 0.014;
  }

  function addTrailSegment(
    x0,
    y0,
    z0,
    x1,
    y1,
    z1,
    width0,
    width1,
    alpha0,
    alpha1,
    birth0,
    birth1,
    isSnowboard = false,
    slip0 = 0,
    slip1 = 0,
    prevLeft = null,
    prevRight = null,
    outEndLeft = null,
    outEndRight = null,
    endTangentYaw = null
  ) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 0.008 || len > 3.5) return false;

    const invLen = 1 / len;
    const dirX = dx * invLen;
    const dirZ = dz * invLen;
    const chordRx = -dirZ;
    const chordRz = dirX;

    let endRx = chordRx;
    let endRz = chordRz;
    if (endTangentYaw !== null && Number.isFinite(endTangentYaw)) {
      const tx = Math.sin(endTangentYaw);
      const tz = Math.cos(endTangentYaw);
      if (tx * dirX + tz * dirZ > 0.70) {
        endRx = -tz;
        endRz = tx;
      }
    }

    const hw1 = width1 * 0.5;
    const endLX = x1 - endRx * hw1;
    const endLZ = z1 - endRz * hw1;
    const endRX = x1 + endRx * hw1;
    const endRZ = z1 + endRz * hw1;

    const groundCenter1 = sampleTerrainY ? sampleTerrainY(x1, z1) : y1;
    const bridgeLift1 = sampleTerrainY ? Math.max(0, y1 - groundCenter1 - 0.016) : 0;
    const endLY = sampleCornerY(endLX, endLZ, y1, bridgeLift1);
    const endRY = sampleCornerY(endRX, endRZ, y1, bridgeLift1);

    // Copy prevLeft / prevRight before writing outEndLeft / outEndRight (callers may alias them)
    let useGlued = Boolean(prevLeft && prevRight);
    let startLX = 0;
    let startLY = 0;
    let startLZ = 0;
    let startRX = 0;
    let startRY = 0;
    let startRZ = 0;

    if (useGlued) {
      startLX = prevLeft.x;
      startLY = prevLeft.y;
      startLZ = prevLeft.z;
      startRX = prevRight.x;
      startRY = prevRight.y;
      startRZ = prevRight.z;

      const progL = (endLX - startLX) * dirX + (endLZ - startLZ) * dirZ;
      const progR = (endRX - startRX) * dirX + (endRZ - startRZ) * dirZ;
      if (progL <= 0.005 || progR <= 0.005) {
        useGlued = false;
      }
    }

    if (!useGlued) {
      const hw0 = width0 * 0.5;
      startLX = x0 - chordRx * hw0;
      startLZ = z0 - chordRz * hw0;
      startRX = x0 + chordRx * hw0;
      startRZ = z0 + chordRz * hw0;

      const groundCenter0 = sampleTerrainY ? sampleTerrainY(x0, z0) : y0;
      const bridgeLift0 = sampleTerrainY ? Math.max(0, y0 - groundCenter0 - 0.016) : 0;
      startLY = sampleCornerY(startLX, startLZ, y0, bridgeLift0);
      startRY = sampleCornerY(startRX, startRZ, y0, bridgeLift0);
    }

    const vBase = cursor * 4;
    const pBase = vBase * 3;
    const uBase = vBase * 2;

    // v0: start-left, v1: start-right, v2: end-right, v3: end-left
    positions[pBase] = startLX;
    positions[pBase + 1] = startLY;
    positions[pBase + 2] = startLZ;

    positions[pBase + 3] = startRX;
    positions[pBase + 4] = startRY;
    positions[pBase + 5] = startRZ;

    positions[pBase + 6] = endRX;
    positions[pBase + 7] = endRY;
    positions[pBase + 8] = endRZ;

    positions[pBase + 9] = endLX;
    positions[pBase + 10] = endLY;
    positions[pBase + 11] = endLZ;

    if (sampleTerrainNormal) {
      sampleTerrainNormal(x0, z0, sNorm0);
      sampleTerrainNormal(x1, z1, sNorm1);
    } else {
      sNorm0.set(0, 1, 0);
      sNorm1.set(0, 1, 0);
    }
    normals[pBase] = sNorm0.x;
    normals[pBase + 1] = sNorm0.y;
    normals[pBase + 2] = sNorm0.z;
    normals[pBase + 3] = sNorm0.x;
    normals[pBase + 4] = sNorm0.y;
    normals[pBase + 5] = sNorm0.z;
    normals[pBase + 6] = sNorm1.x;
    normals[pBase + 7] = sNorm1.y;
    normals[pBase + 8] = sNorm1.z;
    normals[pBase + 9] = sNorm1.x;
    normals[pBase + 10] = sNorm1.y;
    normals[pBase + 11] = sNorm1.z;

    rights[uBase] = chordRx;
    rights[uBase + 1] = chordRz;
    rights[uBase + 2] = chordRx;
    rights[uBase + 3] = chordRz;
    rights[uBase + 4] = endRx;
    rights[uBase + 5] = endRz;
    rights[uBase + 6] = endRx;
    rights[uBase + 7] = endRz;

    const startW = Math.max(0.01, Math.hypot(startRX - startLX, startRZ - startLZ));
    const endW = Math.max(0.01, width1);
    uvWs[uBase] = 0;
    uvWs[uBase + 1] = startW;
    uvWs[uBase + 2] = startW;
    uvWs[uBase + 3] = startW;
    uvWs[uBase + 4] = endW;
    uvWs[uBase + 5] = endW;
    uvWs[uBase + 6] = 0;
    uvWs[uBase + 7] = endW;

    births[vBase] = birth0;
    births[vBase + 1] = birth0;
    births[vBase + 2] = birth1;
    births[vBase + 3] = birth1;

    const startAlpha = useGlued ? alpha0 : 0.0;
    alphas[vBase] = startAlpha;
    alphas[vBase + 1] = startAlpha;
    alphas[vBase + 2] = alpha1;
    alphas[vBase + 3] = alpha1;

    const modeVal = isSnowboard ? 1.0 : 0.0;
    modes[vBase] = modeVal;
    modes[vBase + 1] = modeVal;
    modes[vBase + 2] = modeVal;
    modes[vBase + 3] = modeVal;

    slips[vBase] = slip0;
    slips[vBase + 1] = slip0;
    slips[vBase + 2] = slip1;
    slips[vBase + 3] = slip1;

    if (outEndLeft) outEndLeft.set(endLX, endLY, endLZ);
    if (outEndRight) outEndRight.set(endRX, endRY, endRZ);

    if (dirtyCount === 0) dirtyStart = cursor;
    dirtyCount = Math.min(maxQuads, dirtyCount + 1);
    cursor = (cursor + 1) % maxQuads;
    return true;
  }

  function update(nowSec) {
    uTime.value = nowSec;
    if (dirtyCount > 0) {
      const fullWrap = dirtyCount >= maxQuads;
      const startA = fullWrap ? 0 : dirtyStart;
      const countA = fullWrap ? maxQuads : Math.min(dirtyCount, maxQuads - dirtyStart);
      const countB = fullWrap ? 0 : dirtyCount - countA;

      for (let i = 0; i < dynamicAttrs.length; i++) {
        const attr = dynamicAttrs[i];
        const stride = 4 * attr.itemSize;
        attr.clearUpdateRanges();
        attr.addUpdateRange(startA * stride, countA * stride);
        if (countB > 0) {
          attr.addUpdateRange(0, countB * stride);
        }
        attr.needsUpdate = true;
      }
      dirtyCount = 0;
      dirtyStart = -1;
    }
  }

  function setTimeColors(fogColor) {
    if (fogColor) {
      sharedLightUniforms.uFogColor.value.copy(fogColor);
    }
  }

  function setFogDensity(density) {
    if (Number.isFinite(density)) {
      sharedLightUniforms.uFogDensity.value = density;
    }
  }

  function setLighting(tod) {
    if (!tod) return;
    if (tod.lightDir) sharedLightUniforms.uSunDir.value.copy(tod.lightDir).normalize();
    if (tod.sunColor) {
      sharedLightUniforms.uSunLight.value.copy(tod.sunColor).multiplyScalar(Number.isFinite(tod.sunIntensity) ? tod.sunIntensity : 1.0);
    }
    const hemiI = Number.isFinite(tod.hemiIntensity) ? tod.hemiIntensity : 1.0;
    if (tod.hemiSkyColor) sharedLightUniforms.uHemiSky.value.copy(tod.hemiSkyColor).multiplyScalar(hemiI);
    if (tod.hemiGroundColor) sharedLightUniforms.uHemiGnd.value.copy(tod.hemiGroundColor).multiplyScalar(hemiI);
    if (tod.fillColor) {
      sharedLightUniforms.uFillLight.value.copy(tod.fillColor).multiplyScalar(Number.isFinite(tod.fillIntensity) ? tod.fillIntensity : 0.0);
    }
    if (tod.fogColor) sharedLightUniforms.uFogColor.value.copy(tod.fogColor);
  }

  function setHighGraphics(enabled) {
    const next = Boolean(enabled);
    mesh.material = next ? highCarveMat : mat;
    mesh.receiveShadow = false;
  }

  const sCurveLeft = new THREE.Vector3();
  const sCurveRight = new THREE.Vector3();

  function addTrailCurve(
    x0,
    y0,
    z0,
    t0x,
    t0z,
    x1,
    y1,
    z1,
    t1x,
    t1z,
    width0,
    width1,
    alpha0,
    alpha1,
    birth0,
    birth1,
    isSnowboard = false,
    slip0 = 0,
    slip1 = 0,
    prevLeft = null,
    prevRight = null,
    outEndLeft = null,
    outEndRight = null
  ) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const L = Math.hypot(dx, dz);
    if (L < 0.015 || L > 3.5) return false;

    const invL = 1 / L;
    const cx = dx * invL;
    const cz = dz * invL;

    // Normalize endpoint tangents and fall back to chord when reversed to prevent Hermite loops
    let nt0x = t0x;
    let nt0z = t0z;
    const l0 = Math.hypot(nt0x, nt0z);
    if (l0 > 1e-5) {
      nt0x /= l0;
      nt0z /= l0;
      if (nt0x * cx + nt0z * cz < 0.42) {
        nt0x = cx;
        nt0z = cz;
      }
    } else {
      nt0x = cx;
      nt0z = cz;
    }

    let nt1x = t1x;
    let nt1z = t1z;
    const l1 = Math.hypot(nt1x, nt1z);
    if (l1 > 1e-5) {
      nt1x /= l1;
      nt1z /= l1;
      if (nt1x * cx + nt1z * cz < 0.42) {
        nt1x = cx;
        nt1z = cz;
      }
    } else {
      nt1x = cx;
      nt1z = cz;
    }

    const a0 = Math.acos(THREE.MathUtils.clamp(nt0x * cx + nt0z * cz, -1, 1));
    const a1 = Math.acos(THREE.MathUtils.clamp(nt1x * cx + nt1z * cz, -1, 1));
    const a01 = Math.acos(THREE.MathUtils.clamp(nt0x * nt1x + nt0z * nt1z, -1, 1));
    const bend = Math.max(a01, a0 + a1);

    const nSub = Math.min(
      6,
      Math.max(1, bend > 0.105 ? Math.ceil(bend / 0.105) : 1, L > 0.55 ? Math.ceil(L / 0.55) : 1)
    );

    if (nSub === 1) {
      return addTrailSegment(
        x0,
        y0,
        z0,
        x1,
        y1,
        z1,
        width0,
        width1,
        alpha0,
        alpha1,
        birth0,
        birth1,
        isSnowboard,
        slip0,
        slip1,
        prevLeft,
        prevRight,
        outEndLeft,
        outEndRight,
        Math.atan2(nt1x, nt1z)
      );
    }

    const bLift0 = sampleTerrainY ? Math.max(0, y0 - sampleTerrainY(x0, z0) - 0.016) : 0;
    const bLift1 = sampleTerrainY ? Math.max(0, y1 - sampleTerrainY(x1, z1) - 0.016) : 0;
    const m0x = nt0x * L;
    const m0z = nt0z * L;
    const m1x = nt1x * L;
    const m1z = nt1z * L;

    let px = x0;
    let py = y0;
    let pz = z0;
    let pw = width0;
    let pa = alpha0;
    let pb = birth0;
    let ps = slip0;
    let curPrevL = prevLeft;
    let curPrevR = prevRight;
    let emitted = false;

    for (let k = 1; k <= nSub; k++) {
      const u = k / nSub;
      const isLast = k === nSub;
      let kx;
      let ky;
      let kz;
      let subYaw;
      if (isLast) {
        kx = x1;
        ky = y1;
        kz = z1;
        subYaw = Math.atan2(nt1x, nt1z);
      } else {
        const u2 = u * u;
        const u3 = u2 * u;
        const h00 = 2 * u3 - 3 * u2 + 1;
        const h10 = u3 - 2 * u2 + u;
        const h01 = -2 * u3 + 3 * u2;
        const h11 = u3 - u2;
        kx = h00 * x0 + h10 * m0x + h01 * x1 + h11 * m1x;
        kz = h00 * z0 + h10 * m0z + h01 * z1 + h11 * m1z;
        ky = sampleTerrainY
          ? sampleTerrainY(kx, kz) + 0.016 + bLift0 + (bLift1 - bLift0) * u
          : y0 + (y1 - y0) * u;
        const dh00 = 6 * u2 - 6 * u;
        const dh10 = 3 * u2 - 4 * u + 1;
        const dh01 = -6 * u2 + 6 * u;
        const dh11 = 3 * u2 - 2 * u;
        const tx = dh00 * x0 + dh10 * m0x + dh01 * x1 + dh11 * m1x;
        const tz = dh00 * z0 + dh10 * m0z + dh01 * z1 + dh11 * m1z;
        subYaw = Math.hypot(tx, tz) > 1e-5 ? Math.atan2(tx, tz) : Math.atan2(cx, cz);
      }

      const kw = width0 + (width1 - width0) * u;
      const ka = alpha0 + (alpha1 - alpha0) * u;
      const kb = birth0 + (birth1 - birth0) * u;
      const ks = slip0 + (slip1 - slip0) * u;

      const dstL = isLast ? outEndLeft : sCurveLeft;
      const dstR = isLast ? outEndRight : sCurveRight;
      const ok = addTrailSegment(
        px,
        py,
        pz,
        kx,
        ky,
        kz,
        pw,
        kw,
        pa,
        ka,
        pb,
        kb,
        isSnowboard,
        ps,
        ks,
        curPrevL,
        curPrevR,
        dstL,
        dstR,
        subYaw
      );
      if (ok) {
        emitted = true;
        curPrevL = dstL;
        curPrevR = dstR;
      } else {
        curPrevL = null;
        curPrevR = null;
      }
      px = kx;
      py = ky;
      pz = kz;
      pw = kw;
      pa = ka;
      pb = kb;
      ps = ks;
    }

    return emitted;
  }

  return { mesh, highMaterial: highCarveMat, addTrailSegment, addTrailCurve, update, setTimeColors, setFogDensity, setLighting, setHighGraphics };
}
