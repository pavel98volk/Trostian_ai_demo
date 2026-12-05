import * as THREE from 'three';

const TRAIL_VERTEX_SHADER = /* glsl */ `
  attribute vec2 aUv;
  attribute float aBirth;
  attribute float aAlpha;
  attribute float aMode;

  varying vec2 vUv;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vViewDist;

  void main() {
    vUv = aUv;
    vBirth = aBirth;
    vAlpha = aAlpha;
    vMode = aMode;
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

  varying vec2 vUv;
  varying float vBirth;
  varying float vAlpha;
  varying float vMode;
  varying float vViewDist;

  void main() {
    float age = uTime - vBirth;
    if (age < 0.0 || age > uLife || vAlpha <= 0.001) {
      discard;
    }

    float fade = 1.0 - smoothstep(0.8, uLife, age);

    // Ski mode (vMode < 0.5): twin parallel grooves; Snowboard mode (vMode >= 0.5): single wide carve track
    float dL = (vUv.x - 0.24) / 0.105;
    float dR = (vUv.x - 0.76) / 0.105;
    float skiTracks = max(exp(-dL * dL), exp(-dR * dR));
    float dSingle = (vUv.x - 0.50) / 0.22;
    float snbTrack = exp(-dSingle * dSingle);
    float tracks = mix(skiTracks, snbTrack, step(0.5, vMode));

    // Soft longitudinal ends inside each quad segment
    float endFade = smoothstep(0.0, 0.12, vUv.y) * smoothstep(1.0, 0.88, vUv.y);
    float alpha = tracks * fade * vAlpha * (0.48 + 0.52 * endFade);
    if (alpha < 0.01) {
      discard;
    }

    // Cool blue-grey shadow in compacted snow grooves
    vec3 grooveColor = mix(vec3(0.83, 0.89, 0.96), vec3(0.45, 0.60, 0.78), tracks);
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
  const uvAttr = new THREE.BufferAttribute(uvs, 2);
  uvAttr.setUsage(THREE.DynamicDrawUsage);
  const birthAttr = new THREE.BufferAttribute(births, 1);
  birthAttr.setUsage(THREE.DynamicDrawUsage);
  const alphaAttr = new THREE.BufferAttribute(alphas, 1);
  alphaAttr.setUsage(THREE.DynamicDrawUsage);
  const modeAttr = new THREE.BufferAttribute(modes, 1);
  modeAttr.setUsage(THREE.DynamicDrawUsage);

  geo.setAttribute('position', posAttr);
  geo.setAttribute('aUv', uvAttr);
  geo.setAttribute('aBirth', birthAttr);
  geo.setAttribute('aAlpha', alphaAttr);
  geo.setAttribute('aMode', modeAttr);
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
  let dirty = false;

  function addTrailSegment(x0, y0, z0, x1, y1, z1, width, alpha, nowSec, isSnowboard = false) {
    const dx = x1 - x0;
    const dz = z1 - z0;
    const len = Math.hypot(dx, dz);
    if (len < 0.02 || len > 3.5) return;

    const invLen = 1 / len;
    const rx = -dz * invLen;
    const rz = dx * invLen;
    const hw = width * 0.5;
    const yOff0 = y0 + 0.028;
    const yOff1 = y1 + 0.028;

    const vBase = cursor * 4;
    const pBase = vBase * 3;
    const uBase = vBase * 2;

    // v0: start-left, v1: start-right, v2: end-right, v3: end-left
    positions[pBase] = x0 - rx * hw;
    positions[pBase + 1] = yOff0;
    positions[pBase + 2] = z0 - rz * hw;

    positions[pBase + 3] = x0 + rx * hw;
    positions[pBase + 4] = yOff0;
    positions[pBase + 5] = z0 + rz * hw;

    positions[pBase + 6] = x1 + rx * hw;
    positions[pBase + 7] = yOff1;
    positions[pBase + 8] = z1 + rz * hw;

    positions[pBase + 9] = x1 - rx * hw;
    positions[pBase + 10] = yOff1;
    positions[pBase + 11] = z1 - rz * hw;

    uvs[uBase] = 0;
    uvs[uBase + 1] = 0;
    uvs[uBase + 2] = 1;
    uvs[uBase + 3] = 0;
    uvs[uBase + 4] = 1;
    uvs[uBase + 5] = 1;
    uvs[uBase + 6] = 0;
    uvs[uBase + 7] = 1;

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

    cursor = (cursor + 1) % maxQuads;
    dirty = true;
  }

  function update(nowSec) {
    mat.uniforms.uTime.value = nowSec;
    if (dirty) {
      posAttr.needsUpdate = true;
      uvAttr.needsUpdate = true;
      birthAttr.needsUpdate = true;
      alphaAttr.needsUpdate = true;
      modeAttr.needsUpdate = true;
      dirty = false;
    }
  }

  return { mesh, addTrailSegment, update };
}
