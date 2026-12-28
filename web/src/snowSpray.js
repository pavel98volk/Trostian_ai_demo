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
    // Air-dragged wake strictly along rear-face normal so terrain clips lower half
    float dragAge = age / (1.0 + 1.8 * age);
    vec3 worldPos = position + aVel * dragAge;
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
    float growT = pow(t, 0.68);
    float sizeScale = mix(0.50, 12.5, growT);
    float maxPx = clamp(uViewportH * 0.16, 48.0, 140.0);
    gl_PointSize = clamp((aSize * sizeScale * uViewportH) / max(dist, 1.5), 1.6, maxPx);
  }
`;

const SPRAY_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uFogColor;
  uniform float uFogDensity;
  uniform vec3 uTint;

  varying float vLifeT;
  varying float vAlpha;
  varying float vViewDist;

  void main() {
    if (vAlpha <= 0.002) discard;
    vec2 c = gl_PointCoord * 2.0 - 1.0;
    float r = length(c);
    if (r > 1.0) discard;

    float edgeInner = mix(0.45, 0.04, pow(vLifeT, 0.65));
    float soft = smoothstep(1.0, edgeInner, r);
    float env = smoothstep(0.0, 0.05, vLifeT) * pow(1.0 - vLifeT, 2.75);
    float alpha = soft * env * vAlpha;
    if (alpha < 0.008) discard;

    // Stylized two-tone snow powder shading: bright sunlit top, cool glacial-blue underside/rim
    float topLight = clamp(0.56 - c.y * 0.52 - r * 0.16, 0.0, 1.0);
    vec3 highlightCol = vec3(1.0, 1.0, 1.0);
    vec3 shadowCol = vec3(0.68, 0.82, 0.95);
    vec3 dustCol = mix(shadowCol, highlightCol, smoothstep(0.15, 0.76, topLight));
    dustCol = mix(dustCol, vec3(0.84, 0.92, 0.98), pow(vLifeT, 0.7) * 0.55);
    dustCol *= uTint;
    float fogFactor = 1.0 - exp(-uFogDensity * uFogDensity * vViewDist * vViewDist);
    vec3 finalCol = mix(dustCol, uFogColor, clamp(fogFactor, 0.0, 1.0));
    gl_FragColor = vec4(finalCol, alpha * (1.0 - 0.85 * fogFactor));
  }
`;

export function buildSnowSpray(isMobile = false) {
  const maxParticles = isMobile ? 1600 : 4000;
  const maxDist = isMobile ? 8.2 : 11.8;
  const fadeStart = isMobile ? 5.8 : 8.6;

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
      uFogDensity: { value: 0.00112 },
      uTint: { value: new THREE.Color('#ffffff') },
    },
    transparent: true,
    depthWrite: false,
  });

  const points = new THREE.Points(geo, mat);
  points.name = 'SnowSprayParticles';
  points.frustumCulled = false;
  points.renderOrder = 3;

  let cursor = 0;
  let dirtyStart = -1;
  let dirtyCount = 0;
  const dynamicAttrs = [posAttr, velAttr, birthAttr, lifeAttr, sizeAttr, alphaAttr];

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
    if (dirtyCount === 0) dirtyStart = cursor;
    dirtyCount = Math.min(maxParticles, dirtyCount + 1);
    cursor = (cursor + 1) % maxParticles;
  }

  function update(elapsedSec, viewportH) {
    mat.uniforms.uTime.value = elapsedSec;
    if (viewportH > 0) mat.uniforms.uViewportH.value = viewportH;
    if (dirtyCount > 0) {
      const fullWrap = dirtyCount >= maxParticles;
      const startA = fullWrap ? 0 : dirtyStart;
      const countA = fullWrap ? maxParticles : Math.min(dirtyCount, maxParticles - dirtyStart);
      const countB = fullWrap ? 0 : dirtyCount - countA;

      for (let i = 0; i < dynamicAttrs.length; i++) {
        const attr = dynamicAttrs[i];
        const stride = attr.itemSize;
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

  function setFogDensity(density) {
    if (Number.isFinite(density)) mat.uniforms.uFogDensity.value = density;
  }

  return { points, emit, update, setTimeColors, setFogDensity, maxDist };
}
