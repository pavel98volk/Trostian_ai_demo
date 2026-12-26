import * as THREE from 'three';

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
  varying float vViewDist;

  void main() {
    vUvW = aUvW;
    vBirth = aBirth;
    vAlpha = aAlpha;
    vMode = aMode;
    vSlip = aSlip;
    vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
    vViewDist = -mvPos.z;
    gl_Position = projectionMatrix * mvPos;
  }
`;

const TRAIL_FRAGMENT_SHADER = /* glsl */ `
  uniform float uTime;
  uniform float uLife;
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying vec2 vUvW;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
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

    // Cool blue-grey shadow in compacted snow grooves
    vec3 grooveColor = mix(vec3(0.83, 0.89, 0.96), vec3(0.45, 0.60, 0.78), tracks) * uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 color = mix(grooveColor, uFogColor, clamp(fogFactor, 0.0, 1.0));

    gl_FragColor = vec4(color, alpha * (1.0 - 0.85 * fogFactor));
  }
`;

export function buildSkiTrails(isMobile = false, sampleTerrainY = null, sampleTerrainNormal = null) {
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

  const mat = new THREE.ShaderMaterial({
    vertexShader: TRAIL_VERTEX_SHADER,
    fragmentShader: TRAIL_FRAGMENT_SHADER,
    uniforms: {
      uTime,
      uLife,
      uFogColor: { value: new THREE.Color('#d6e3ef') },
      uFogDensity: { value: 0.00072 },
      uTint: { value: new THREE.Color('#ffffff') },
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
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const highCarveMat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.42,
    metalness: 0.02,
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
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });
  highCarveMat.customProgramCacheKey = () => 'ski_trail_carve_high_v2';
  highCarveMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = uTime;
    shader.uniforms.uLife = uLife;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        attribute vec2 aUvW;
        attribute float aBirth;
        attribute float aAlpha;
        attribute float aMode;
        attribute float aSlip;
        attribute vec2 aRight;
        varying vec2 vUvW;
        varying float vBirth;
        varying float vAlpha;
        varying float vMode;
        varying float vSlip;
        varying vec3 vRightView;
        varying float vTrailViewDist;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vUvW = aUvW;
        vBirth = aBirth;
        vAlpha = aAlpha;
        vMode = aMode;
        vSlip = aSlip;
        vRightView = normalMatrix * vec3(aRight.x, 0.0, aRight.y);
        vTrailViewDist = -(modelViewMatrix * vec4(transformed, 1.0)).z;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform float uLife;
        varying vec2 vUvW;
        varying float vBirth;
        varying float vAlpha;
        varying float vMode;
        varying float vSlip;
        varying vec3 vRightView;
        varying float vTrailViewDist;

        // Compact-support groove-and-berm polynomial matching snowCarveShader.js -> vec3(prof, dProf_du, groove)
        vec3 evalTrailCarveGroove(float u, float center, float hw) {
          float d = (u - center) / hw;
          float d2 = d * d;
          float u2 = d2 * 0.3333333;
          if (u2 >= 1.0) return vec3(0.0);
          float q = 1.0 - u2;
          float prof = (4.5 * u2 - 1.0) * q * q;
          float dProf = q * (6.5 - 13.5 * u2) * (2.0 * d) / (3.0 * hw);
          float gq = max(0.0, 1.0 - d2 * 0.85);
          return vec3(prof, dProf, gq * gq);
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float age = uTime - vBirth;
        if (age < -0.01 || age > uLife || vAlpha <= 0.001) {
          discard;
        }
        float fade = 1.0 - smoothstep(0.8, uLife, max(age, 0.0));
        float s = clamp(vSlip, 0.0, 1.0);
        float u = vUvW.x / max(vUvW.y, 1e-4);

        // Ski mode (vMode < 0.5): twin grooves + skidded swath when canted
        float skiSep = mix(0.20, 0.14, s);
        float skiHw = mix(0.105, 0.155, s);
        vec3 gL = evalTrailCarveGroove(u, 0.5 - skiSep, skiHw);
        vec3 gR = evalTrailCarveGroove(u, 0.5 + skiSep, skiHw);
        float skiProf = gL.x + gR.x;
        float skiDProf = gL.y + gR.y;
        float skiGroove = max(gL.z, gR.z);
        float swathW = smoothstep(0.12, 0.68, s) * 0.72;
        if (swathW > 0.005) {
          vec3 gS = evalTrailCarveGroove(u, 0.5, mix(0.18, 0.26, s));
          skiProf = mix(skiProf, skiProf + gS.x * 0.55, swathW);
          skiDProf = mix(skiDProf, skiDProf + gS.y * 0.55, swathW);
          skiGroove = max(skiGroove, gS.z * swathW);
        }

        // Snowboard mode (vMode >= 0.5): single carve groove widening on skid
        vec3 snbG = evalTrailCarveGroove(u, 0.5, mix(0.165, 0.26, s));

        float isSnb = step(0.5, vMode);
        float trailProf = mix(skiProf, snbG.x, isSnb);
        float trailDProf = mix(skiDProf, snbG.y, isSnb);
        float trailGroove = mix(skiGroove, snbG.z, isSnb);
        float trailDepthScale = mix(0.018, 0.026, isSnb);

        // Smooth C1 coverage envelope so both grooves and raised berms fade cleanly to 0 at ribbon edges
        float trailEnv = smoothstep(0.0, 0.30, max(trailGroove, abs(trailProf) * 1.9));
        float distFade = smoothstep(85.0, 14.0, vTrailViewDist);
        float trailAlpha = clamp(trailEnv * fade * min(1.0, vAlpha * 1.45) * mix(0.45, 1.0, distFade), 0.0, 0.94);
        if (trailAlpha < 0.01) {
          discard;
        }

        // Exact same snow albedo + cool groove AO + berm crown lift as materials.js
        vec3 snowCol = vec3(0.985, 0.99, 1.0);
        float grooveShade = clamp(trailGroove * 0.65 + max(-trailProf, 0.0) * 0.42, 0.0, 1.0);
        float crownBright = clamp(max(trailProf, 0.0), 0.0, 1.0);
        snowCol *= mix(vec3(1.0), vec3(0.91, 0.94, 0.985), grooveShade * 0.55);
        snowCol *= (1.0 + crownBright * 0.025);
        diffuseColor.rgb = snowCol;
        diffuseColor.a = trailAlpha;`
      )
      .replace(
        '#include <normal_fragment_maps>',
        `#include <normal_fragment_maps>
        vec3 rView = vRightView;
        rView -= normal * dot(rView, normal);
        float rLen2 = dot(rView, rView);
        if (rLen2 > 1e-6) {
          rView *= inversesqrt(rLen2);
          float rawTilt = trailDProf * trailDepthScale * clamp(vAlpha * 1.25, 0.35, 1.0) * fade;
          float tilt = rawTilt / (1.0 + 0.55 * abs(rawTilt));
          normal = normalize(normal - rView * tilt);
        }`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        float winterRough = 0.42;
        float carveRough = mix(winterRough, 0.28, clamp(trailGroove * 0.75, 0.0, 1.0));
        carveRough = mix(carveRough, 0.78, clamp(max(trailProf, 0.0) * 0.65, 0.0, 1.0));
        roughnessFactor = carveRough;`
      )
      .replace(
        '#include <opaque_fragment>',
        `gl_FragColor = vec4( outgoingLight, trailAlpha );`
      );
  };

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'CarvedSkiTrails';
  mesh.frustumCulled = false;
  mesh.renderOrder = -1;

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
    if (len < 0.02 || len > 3.5) return false;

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
      if (tx * dirX + tz * dirZ > 0.85) {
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

  function setTimeColors(fogColor, tintColor) {
    if (fogColor) mat.uniforms.uFogColor.value.copy(fogColor);
    if (tintColor) mat.uniforms.uTint.value.copy(tintColor);
  }

  function setHighGraphics(enabled) {
    const next = Boolean(enabled);
    mesh.material = next ? highCarveMat : mat;
    mesh.receiveShadow = next;
  }

  return { mesh, highMaterial: highCarveMat, addTrailSegment, update, setTimeColors, setHighGraphics };
}
