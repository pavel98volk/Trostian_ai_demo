import * as THREE from 'three';

const SPRAY_VERTEX_SHADER = /* glsl */ `
  attribute vec3 aVel;
  attribute float aBirth;
  attribute float aLife;
  attribute float aSize;
  attribute float aAlpha;

  uniform float uTime;
  uniform float uViewportH;
  uniform float uFadeStart;
  uniform float uMaxDist;

  varying float vLifeT;
  varying float vAlpha;
  varying float vViewDist;

  void main() {
    float age = uTime - aBirth;
    if (age < 0.0 || age > aLife || aAlpha <= 0.001) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vLifeT = 1.0;
      vAlpha = 0.0;
      vViewDist = 1000.0;
      return;
    }

    float t = clamp(age / max(aLife, 0.01), 0.0, 1.0);
    // Air-dragged snow powder puff arc
    vec3 worldPos = position + aVel * (age * (1.0 - 0.35 * t)) + vec3(0.0, -0.18 * age * age, 0.0);
    vec4 mvPos = modelViewMatrix * vec4(worldPos, 1.0);
    float dist = -mvPos.z;
    vViewDist = dist;

    float distFade = 1.0 - smoothstep(uFadeStart, uMaxDist, dist);
    if (dist <= 0.4 || distFade <= 0.01) {
      gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
      gl_PointSize = 0.0;
      vLifeT = 1.0;
      vAlpha = 0.0;
      return;
    }

    vLifeT = t;
    vAlpha = aAlpha * distFade;
    gl_Position = projectionMatrix * mvPos;
    // Perspective screen-space point size scaled by drawing-buffer height
    gl_PointSize = clamp((aSize * mix(0.65, 1.85, t) * uViewportH) / max(dist, 1.5), 1.5, 42.0);
  }
`;

const SPRAY_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uFogColor;
  uniform float uFogDensity;

  varying float vLifeT;
  varying float vAlpha;
  varying float vViewDist;

  void main() {
    if (vAlpha <= 0.002) discard;
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r = length(c);
    if (r > 1.0) discard;

    float soft = smoothstep(1.0, 0.14, r);
    float env = smoothstep(0.0, 0.14, vLifeT) * (1.0 - smoothstep(0.28, 1.0, vLifeT));
    float alpha = soft * env * vAlpha;
    if (alpha < 0.01) discard;

    vec3 dustCol = mix(vec3(0.97, 0.99, 1.0), vec3(0.86, 0.92, 0.98), vLifeT * 0.65);
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(dustCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, alpha * (1.0 - 0.85 * fogFactor));
  }
`;

export function buildSnowSpray(isMobile = false) {
  const maxParticles = isMobile ? 900 : 2200;
  const maxDist = isMobile ? 68.0 : 98.0;
  const fadeStart = 55.0;

  const positions = new Float32Array(maxParticles * 3);
  const vels = new Float32Array(maxParticles * 3);
  const births = new Float32Array(maxParticles);
  const lifes = new Float32Array(maxParticles);
  const sizes = new Float32Array(maxParticles);
  const alphas = new Float32Array(maxParticles);
  births.fill(-1000.0);
  lifes.fill(0.5);

  const geo = new THREE.BufferGeometry();
  const makeDynAttr = (arr, itemSize) => {
    const attr = new THREE.BufferAttribute(arr, itemSize);
    attr.setUsage(THREE.DynamicDrawUsage);
    return attr;
  };

  const posAttr = makeDynAttr(positions, 3);
  const velAttr = makeDynAttr(vels, 3);
  const birthAttr = makeDynAttr(births, 1);
  const lifeAttr = makeDynAttr(lifes, 1);
  const sizeAttr = makeDynAttr(sizes, 1);
  const alphaAttr = makeDynAttr(alphas, 1);

  geo.setAttribute('position', posAttr);
  geo.setAttribute('aVel', velAttr);
  geo.setAttribute('aBirth', birthAttr);
  geo.setAttribute('aLife', lifeAttr);
  geo.setAttribute('aSize', sizeAttr);
  geo.setAttribute('aAlpha', alphaAttr);
  geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(0, 35, 0), 340);

  const mat = new THREE.ShaderMaterial({
    vertexShader: SPRAY_VERTEX_SHADER,
    fragmentShader: SPRAY_FRAGMENT_SHADER,
    uniforms: {
      uTime: { value: 0 },
      uViewportH: { value: 800 },
      uFadeStart: { value: fadeStart },
      uMaxDist: { value: maxDist },
      uFogColor: { value: new THREE.Color('#d6e3ef') },
      uFogDensity: { value: 0.00072 },
    },
    transparent: true,
    depthWrite: false,
  });

  const points = new THREE.Points(geo, mat);
  points.name = 'SnowSprayParticles';
  points.frustumCulled = false;
  points.renderOrder = 3;

  let cursor = 0;
  let dirty = false;

  function emit(x, y, z, vx, vy, vz, size, life, alpha, nowSec) {
    const i = cursor;
    const i3 = i * 3;
    positions[i3] = x;
    positions[i3 + 1] = y;
    positions[i3 + 2] = z;
    vels[i3] = vx;
    vels[i3 + 1] = vy;
    vels[i3 + 2] = vz;
    births[i] = nowSec;
    lifes[i] = life;
    sizes[i] = size;
    alphas[i] = alpha;
    cursor = (cursor + 1) % maxParticles;
    dirty = true;
  }

  function update(elapsedSec, viewportH) {
    mat.uniforms.uTime.value = elapsedSec;
    if (viewportH > 0) mat.uniforms.uViewportH.value = viewportH;
    if (dirty) {
      posAttr.needsUpdate = true;
      velAttr.needsUpdate = true;
      birthAttr.needsUpdate = true;
      lifeAttr.needsUpdate = true;
      sizeAttr.needsUpdate = true;
      alphaAttr.needsUpdate = true;
      dirty = false;
    }
  }

  return { points, emit, update, maxDist };
}
