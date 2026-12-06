import * as THREE from 'three';

const TRAIL_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aUv;
  attribute float aBirth;
  attribute float aAlpha;
  attribute float aMode;
  attribute float aSlip;

  varying vec2 vUv;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying float vViewDist;

  void main() {
    vUv = aUv;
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

  varying vec2 vUv;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vSlip;
  varying float vViewDist;

  void main() {
    float age = uTime - vBirth;
    if (age < 0.0 || age > uLife || vAlpha <= 0.001) {
      discard;
    }

    float fade = 1.0 - smoothstep(0.8, uLife, age);
    float s = clamp(vSlip, 0.0, 1.0);

    // Ski mode (vMode < 0.5): crisp twin grooves when straight -> widened skidded swath when canted
    float skiSep = mix(0.26, 0.17, s);
    float skiSigma = mix(0.105, 0.25, s);
    float dL = (vUv.x - (0.5 - skiSep)) / skiSigma;
    float dR = (vUv.x - (0.5 + skiSep)) / skiSigma;
    float skiEdges = max(exp(-dL * dL), exp(-dR * dR));
    float dSwath = (vUv.x - 0.5) / mix(0.18, 0.38, s);
    float skiSwath = exp(-dSwath * dSwath) * smoothstep(0.12, 0.68, s) * 0.78;
    float skiTracks = max(skiEdges, skiSwath);

    // Snowboard mode (vMode >= 0.5): single crisp carve straight -> wide canted/skidded swath
    float snbSigma = mix(0.22, 0.39, s);
    float dSingle = (vUv.x - 0.50) / snbSigma;
    float snbTrack = exp(-dSingle * dSingle);
    float tracks = mix(skiTracks, snbTrack, step(0.5, vMode));

    // Soft longitudinal ends inside each quad segment
    float endFade = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    float alpha = tracks * fade * vAlpha * (0.48 + 0.52 * endFade);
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

export function buildSkiTrails(isMobile = false) {
  const maxQuads = isMobile ? 2200 : 5200;
  const maxVerts = maxQuads * 4;
  const maxIndices = maxQuads * 6;

  const positions = new Float32Array(maxVerts * 3);
  const uvs = new Float32Array(maxVerts * 2);
  const births = new Float32Array(maxVerts);
  const alphas = new Float32Array(maxVerts);
  const modes = new Float32Array(maxVerts);
  const slips = new Float32Array(maxVerts);
  births.fill(-1000.0);

  const indices = new Uint16Array(maxIndices);
  for (let q = 0; q < maxQuads; q++) {
    const v = q * 4;
    const uBase = q * 8;
    uvs[uBase] = 0;
    uvs[uBase + 1] = 0;
    uvs[uBase + 2] = 1;
    uvs[uBase + 3] = 0;
    uvs[uBase + 4] = 1;
    uvs[uBase + 5] = 1;
    uvs[uBase + 6] = 0;
    uvs[uBase + 7] = 1;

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
  const uvAttr = new THREE.BufferAttribute(uvs, 2);
  const birthAttr = new THREE.BufferAttribute(births, 1);
  birthAttr.setUsage(THREE.DynamicDrawUsage);
  const alphaAttr = new THREE.BufferAttribute(alphas, 1);
  alphaAttr.setUsage(THREE.DynamicDrawUsage);
  const modeAttr = new THREE.BufferAttribute(modes, 1);
  modeAttr.setUsage(THREE.DynamicDrawUsage);
  const slipAttr = new THREE.BufferAttribute(slips, 1);
  slipAttr.setUsage(THREE.DynamicDrawUsage);

  geo.setAttribute('position', posAttr);
  geo.setAttribute('aUv', uvAttr);
  geo.setAttribute('aBirth', birthAttr);
  geo.setAttribute('aAlpha', alphaAttr);
  geo.setAttribute('aMode', modeAttr);
  geo.setAttribute('aSlip', slipAttr);
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 30, 0), 340);

  const mat = new THREE.ShaderMaterial({
    vertexShader: TRAIL_VERTEX_SHADER,
    fragmentShader: TRAIL_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uLife: { value: 6.5 },
      uFogColor: { value: new THREE.Color('#d6e3ef') },
      uFogDensity: { value: 0.00072 },
      uTint: { value: new THREE.Color('#ffffff') },
    },
    transparent: true,
    depthWrite: false,
    side: THREE.DoubleSide,
    polygonOffset: true,
    polygonOffsetFactor: -2,
    polygonOffsetUnits: -2,
  });

  const mesh = new THREE.Mesh(geo, mat);
  mesh.name = 'CarvedSkiTrails';
  mesh.frustumCulled = false;
  mesh.renderOrder = 1;

  let cursor = 0;
  let dirtyStart = -1;
  let dirtyCount = 0;
  const dynamicAttrs = [posAttr, birthAttr, alphaAttr, modeAttr, slipAttr];

  function addTrailSegment(x0, y0, z0, x1, y1, z1, width0, width1, alpha, nowSec, isSnowboard = false, slip0 = 0, slip1 = 0) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 0.02 || len > 3.5) return;

    const invLen = 1 / len;
    const rx = -dz * invLen;
    const rz = dx * invLen;
    const hw0 = width0 * 0.5;
    const hw1 = width1 * 0.5;
    const yOff0 = y0 + 0.028;
    const yOff1 = y1 + 0.028;

    const vBase = cursor * 4;
    const pBase = vBase * 3;

    // v0: start-left, v1: start-right, v2: end-right, v3: end-left (smoothly tapered widths)
    positions[pBase] = x0 - rx * hw0;
    positions[pBase + 1] = yOff0;
    positions[pBase + 2] = z0 - rz * hw0;

    positions[pBase + 3] = x0 + rx * hw0;
    positions[pBase + 4] = yOff0;
    positions[pBase + 5] = z0 + rz * hw0;

    positions[pBase + 6] = x1 + rx * hw1;
    positions[pBase + 7] = yOff1;
    positions[pBase + 8] = z1 + rz * hw1;

    positions[pBase + 9] = x1 - rx * hw1;
    positions[pBase + 10] = yOff1;
    positions[pBase + 11] = z1 - rz * hw1;

    births[vBase] = nowSec;
    births[vBase + 1] = nowSec;
    births[vBase + 2] = nowSec;
    births[vBase + 3] = nowSec;

    alphas[vBase] = alpha;
    alphas[vBase + 1] = alpha;
    alphas[vBase + 2] = alpha;
    alphas[vBase + 3] = alpha;

    const modeVal = isSnowboard ? 1.0 : 0.0;
    modes[vBase] = modeVal;
    modes[vBase + 1] = modeVal;
    modes[vBase + 2] = modeVal;
    modes[vBase + 3] = modeVal;

    slips[vBase] = slip0;
    slips[vBase + 1] = slip0;
    slips[vBase + 2] = slip1;
    slips[vBase + 3] = slip1;

    if (dirtyCount === 0) dirtyStart = cursor;
    dirtyCount = Math.min(maxQuads, dirtyCount + 1);
    cursor = (cursor + 1) % maxQuads;
  }

  function update(nowSec) {
    mat.uniforms.uTime.value = nowSec;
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

  return { mesh, addTrailSegment, update, setTimeColors };
}
