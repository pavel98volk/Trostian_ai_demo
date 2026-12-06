import * as THREE from 'three';

function createSoftCircleTexture(innerAlpha = 1.0) {
  const size = 64;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0.0, `rgba(255,255,255,${innerAlpha})`);
  g.addColorStop(0.45, `rgba(244,248,255,${innerAlpha * 0.55})`);
  g.addColorStop(1.0, 'rgba(244,248,255,0.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function buildWinterAtmosphere(widthU, heightU, isMobile = false) {
  const group = new THREE.Group();

  const mistTex = createSoftCircleTexture(0.24);
  const mistGroup = new THREE.Group();
  const mistPuffs = [];
  const mistMat = new THREE.SpriteMaterial({
    map: mistTex,
    color: 0xe3edf7,
    transparent: true,
    opacity: 0.34,
    depthWrite: false,
  });

  const nMist = isMobile ? 14 : 28;
  for (let i = 0; i < nMist; i++) {
    const ang = (i / nMist) * Math.PI * 2.0 + (i % 3) * 0.19;
    const rad = 165.0 + (i % 5) * 45.0;
    const sp = new THREE.Sprite(mistMat);
    const scale = 90 + (i % 4) * 35;
    sp.scale.set(scale * 1.8, scale * 0.55, 1);
    const x0 = Math.cos(ang) * rad;
    const z0 = Math.sin(ang) * rad;
    const y0 = 6.0 + (i % 4) * 3.5;
    sp.position.set(x0, y0, z0);
    mistGroup.add(sp);
    mistPuffs.push({ sp, x0, z0, phase: i * 0.7, speed: 0.14 + (i % 3) * 0.04 });
  }
  group.add(mistGroup);

  const nFlakes = isMobile ? 900 : 2200;
  const fPos = new Float32Array(nFlakes * 3);
  const fVel = new Float32Array(nFlakes);
  const fPhase = new Float32Array(nFlakes);
  const spanX = widthU * 1.15;
  const spanZ = heightU * 1.15;
  for (let i = 0; i < nFlakes; i++) {
    fPos[i * 3 + 0] = (Math.random() - 0.5) * spanX;
    fPos[i * 3 + 1] = 2.0 + Math.random() * 88.0;
    fPos[i * 3 + 2] = (Math.random() - 0.5) * spanZ;
    fVel[i] = 1.8 + Math.random() * 1.6;
    fPhase[i] = Math.random() * Math.PI * 2;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
  snowGeo.setAttribute('aVel', new THREE.BufferAttribute(fVel, 1));
  snowGeo.setAttribute('aPhase', new THREE.BufferAttribute(fPhase, 1));

  const snowTimeUniform = { value: 0 };
  const snowSpanUniform = { value: new THREE.Vector3(spanX, 90.0, spanZ) };
  const snowMat = new THREE.PointsMaterial({
    map: createSoftCircleTexture(0.92),
    color: 0xffffff,
    size: isMobile ? 0.82 : 0.72,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    sizeAttenuation: true,
  });
  snowMat.customProgramCacheKey = () => 'winter_snow_gpu_v1';
  snowMat.onBeforeCompile = (shader) => {
    shader.uniforms.uTime = snowTimeUniform;
    shader.uniforms.uSnowSpan = snowSpanUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uTime;
        uniform vec3 uSnowSpan;
        attribute float aVel;
        attribute float aPhase;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        float sx = position.x + uTime * 0.85 + sin(uTime * 0.6 + aPhase) * 0.58;
        float sy = position.y - uTime * aVel;
        float sz = position.z + uTime * 0.35;
        transformed.x = mod(sx + uSnowSpan.x * 0.5, uSnowSpan.x) - uSnowSpan.x * 0.5;
        transformed.y = mod(sy, uSnowSpan.y);
        transformed.z = mod(sz + uSnowSpan.z * 0.5, uSnowSpan.z) - uSnowSpan.z * 0.5;`
      );
  };

  const snowPoints = new THREE.Points(snowGeo, snowMat);
  snowPoints.frustumCulled = false;
  group.add(snowPoints);

  let elapsed = 0;
  function updateAtmosphere(dt) {
    elapsed += dt;
    for (const m of mistPuffs) {
      m.sp.position.x = m.x0 + Math.sin(elapsed * m.speed + m.phase) * 14.0;
      m.sp.position.z = m.z0 + Math.cos(elapsed * m.speed * 0.8 + m.phase) * 10.0;
    }
    snowTimeUniform.value = elapsed;
  }

  function setTimeColors(mistColor, snowColor, mistOpacity) {
    if (mistColor) mistMat.color.copy(mistColor);
    if (typeof mistOpacity === 'number') mistMat.opacity = mistOpacity;
    if (snowColor) snowMat.color.copy(snowColor);
  }

  function setSnowOpacity(factor) {
    const f = Math.max(0, Math.min(1, factor));
    snowMat.opacity = 0.78 * f;
    snowPoints.visible = f > 0.005;
  }

  return { group, updateAtmosphere, setTimeColors, setSnowOpacity };
}
