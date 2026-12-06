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
  const spanX = widthU * 1.15;
  const spanZ = heightU * 1.15;
  for (let i = 0; i < nFlakes; i++) {
    fPos[i * 3 + 0] = (Math.random() - 0.5) * spanX;
    fPos[i * 3 + 1] = 2.0 + Math.random() * 88.0;
    fPos[i * 3 + 2] = (Math.random() - 0.5) * spanZ;
    fVel[i] = 1.8 + Math.random() * 1.6;
  }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(fPos, 3));
  const snowMat = new THREE.PointsMaterial({
    map: createSoftCircleTexture(0.92),
    color: 0xffffff,
    size: isMobile ? 0.82 : 0.72,
    transparent: true,
    opacity: 0.78,
    depthWrite: false,
    sizeAttenuation: true,
  });
  const snowPoints = new THREE.Points(snowGeo, snowMat);
  group.add(snowPoints);

  let elapsed = 0;
  function updateAtmosphere(dt) {
    elapsed += dt;
    for (const m of mistPuffs) {
      m.sp.position.x = m.x0 + Math.sin(elapsed * m.speed + m.phase) * 14.0;
      m.sp.position.z = m.z0 + Math.cos(elapsed * m.speed * 0.8 + m.phase) * 10.0;
    }

    const arr = snowGeo.attributes.position.array;
    for (let i = 0; i < nFlakes; i++) {
      const idx = i * 3;
      arr[idx + 0] += dt * (0.85 + 0.35 * Math.sin(elapsed * 0.6 + i));
      arr[idx + 1] -= dt * fVel[i];
      arr[idx + 2] += dt * 0.35;
      if (arr[idx + 1] < 0.0) arr[idx + 1] = 90.0;
      if (arr[idx + 0] > spanX * 0.5) arr[idx + 0] -= spanX;
      if (arr[idx + 2] > spanZ * 0.5) arr[idx + 2] -= spanZ;
    }
    snowGeo.attributes.position.needsUpdate = true;
  }

  function setTimeColors(mistColor, snowColor, mistOpacity) {
    if (mistColor) mistMat.color.copy(mistColor);
    if (typeof mistOpacity === 'number') mistMat.opacity = mistOpacity;
    if (snowColor) snowMat.color.copy(snowColor);
  }

  return { group, updateAtmosphere, setTimeColors };
}
