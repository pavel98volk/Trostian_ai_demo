import * as THREE from 'three';

function createBilberryBushGeometry(isMobile) {
  // Open-bottom 2-tier rounded low-poly cushion dome (15 tris desktop, 12 tris mobile)
  const sides = isMobile ? 4 : 5;
  const positions = [];
  const indices = [];

  // Ring 0: ground-tucked skirt (y = -0.18), Ring 1: rounded belly (y = 0.50), Top: apex (y = 1.0)
  for (let i = 0; i < sides; i++) {
    const ang = (i / sides) * Math.PI * 2.0;
    const jitter = 0.90 + 0.20 * (0.5 + 0.5 * Math.sin(i * 2.3 + 0.7));
    const r0 = 0.86 * jitter;
    positions.push(Math.sin(ang) * r0, -0.18, Math.cos(ang) * r0);
  }
  for (let i = 0; i < sides; i++) {
    const ang = (i / sides) * Math.PI * 2.0 + 0.22;
    const jitter = 0.92 + 0.16 * (0.5 + 0.5 * Math.cos(i * 2.7 + 1.1));
    const r1 = 1.0 * jitter;
    positions.push(Math.sin(ang) * r1, 0.50, Math.cos(ang) * r1);
  }
  const apexIdx = sides * 2;
  positions.push(0.0, 1.0, 0.0);

  for (let i = 0; i < sides; i++) {
    const next = (i + 1) % sides;
    const b0 = i;
    const b1 = next;
    const m0 = sides + i;
    const m1 = sides + next;
    indices.push(b0, b1, m1);
    indices.push(b0, m1, m0);
    indices.push(m0, m1, apexIdx);
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

function createBilberryMaterial() {
  const scaleUniform = { value: 0.0 };
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.86,
    metalness: 0.01,
    flatShading: true,
  });
  mat.userData.shrubScaleUniform = scaleUniform;
  mat.customProgramCacheKey = () => 'bilberry_shrub_v2';
  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uShrubScale = scaleUniform;
    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uShrubScale;
        varying float vShrubLocalY;
        varying vec3 vShrubWorldPos;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vShrubLocalY = position.y;
        #ifdef USE_INSTANCING
          float shHash = fract(sin(dot(instanceMatrix[3].xz, vec2(12.9898, 78.233))) * 43758.5453);
          float shGrow = clamp((uShrubScale - shHash * 0.35) / 0.65, 0.0, 1.0);
          transformed *= shGrow;
          vec4 shW = modelMatrix * (instanceMatrix * vec4(transformed, 1.0));
        #else
          vec4 shW = modelMatrix * vec4(transformed, 1.0);
        #endif
        vShrubWorldPos = shW.xyz;`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        varying float vShrubLocalY;
        varying vec3 vShrubWorldPos;

        float berryHash3(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        // Soft grounded dome shading (darker skirt, sunlit crown)
        diffuseColor.rgb *= mix(0.68, 1.08, smoothstep(0.0, 0.85, vShrubLocalY));
        // Subtle close-up dark blue-indigo bilberries (чорниці) on upper crown
        float berryFade = smoothstep(30.0, 9.0, length(vViewPosition));
        if (berryFade > 0.01 && vShrubLocalY > 0.32) {
          float bh = berryHash3(floor(vShrubWorldPos * 38.0));
          float isBerry = step(0.86, bh);
          vec3 berryCol = mix(vec3(0.035, 0.055, 0.15), vec3(0.06, 0.09, 0.22), fract(bh * 13.7));
          diffuseColor.rgb = mix(diffuseColor.rgb, berryCol, isBerry * berryFade * 0.85);
        }`
      );
  };
  return mat;
}

function readImagePixels(img, w, h) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.drawImage(img, 0, 0, w, h);
  return ctx.getImageData(0, 0, w, h).data;
}

function hash2(ix, iz) {
  const n = Math.sin(ix * 127.1 + iz * 311.7) * 43758.5453123;
  return n - Math.floor(n);
}

function distSqPointToSegXZ(px, pz, ax, az, bx, bz) {
  const vx = bx - ax;
  const vz = bz - az;
  const len2 = vx * vx + vz * vz;
  if (len2 < 1e-8) {
    const dx = px - ax;
    const dz = pz - az;
    return dx * dx + dz * dz;
  }
  const t = Math.max(0, Math.min(1, ((px - ax) * vx + (pz - az) * vz) / len2));
  const cx = ax + vx * t;
  const cz = az + vz * t;
  const dx = px - cx;
  const dz = pz - cz;
  return dx * dx + dz * dz;
}

/**
 * Spatially chunked low-poly bilberry bushes (кущі чорниці) clustered organically
 * over treeless green satellite pixels, sRGB-matched to the underlying summer texture.
 */
export function buildBilberryShrubs({
  summerImg,
  surfaceImg,
  roadImg,
  landmarksData,
  widthU,
  heightU,
  sampleTerrainY,
  sampleTerrainNormal = null,
  isMobile = false,
}) {
  const w = summerImg.naturalWidth || summerImg.width || 1180;
  const h = summerImg.naturalHeight || summerImg.height || 1025;

  const summerPx = readImagePixels(summerImg, w, h);
  const surfacePx = readImagePixels(surfaceImg, w, h);
  const roadPx = readImagePixels(roadImg, w, h);

  const hutExclusions = (landmarksData?.huts || []).map((hut) => ({
    x: hut.pos[0],
    z: hut.pos[2],
    r2: Math.pow(Math.hypot(hut.length_u || 1.0, hut.width_u || 0.7) * 0.56 + 0.18, 2),
  }));

  const streamPts = landmarksData?.stream?.points || [];
  const streamClearR2 = Math.pow((landmarksData?.stream?.width_u || 0.28) * 0.5 + 0.18, 2);

  const isExcluded = (x, z) => {
    for (let i = 0; i < hutExclusions.length; i++) {
      const hu = hutExclusions[i];
      const dx = x - hu.x;
      const dz = z - hu.z;
      if (dx * dx + dz * dz < hu.r2) return true;
    }
    for (let i = 0; i < streamPts.length - 1; i++) {
      const a = streamPts[i];
      const b = streamPts[i + 1];
      if (distSqPointToSegXZ(x, z, a[0], a[2], b[0], b[2]) < streamClearR2) return true;
    }
    return false;
  };

  const GRID_COLS = 8;
  const GRID_ROWS = 8;
  const halfW = widthU * 0.5;
  const halfH = heightU * 0.5;
  const cellW = widthU / GRID_COLS;
  const cellH = heightU / GRID_ROWS;

  const buckets = Array.from({ length: GRID_COLS * GRID_ROWS }, (_, idx) => ({
    id: `shrub_chunk_${idx % GRID_COLS}_${Math.floor(idx / GRID_COLS)}`,
    items: [],
    bounds: new THREE.Box3(),
  }));

  const step = isMobile ? 1.80 : 1.25;
  const cols = Math.floor((widthU - 2.0) / step);
  const rows = Math.floor((heightU - 2.0) / step);

  for (let rz = 0; rz < rows; rz++) {
    for (let cx = 0; cx < cols; cx++) {
      const jx = (hash2(cx, rz) - 0.5) * step * 0.90;
      const jz = (hash2(cx + 97, rz + 53) - 0.5) * step * 0.90;
      const x = -halfW + 1.0 + (cx + 0.5) * step + jx;
      const z = -halfH + 1.0 + (rz + 0.5) * step + jz;

      const px = Math.max(0, Math.min(w - 1, Math.round((x / widthU + 0.5) * (w - 1))));
      const py = Math.max(0, Math.min(h - 1, Math.round((z / heightU + 0.5) * (h - 1))));
      const pIdx = (py * w + px) * 4;

      // Exclude forest floor, steep cliffs, and roads
      if (surfacePx[pIdx + 1] > 71) continue; // forest_soft > 0.28
      if (surfacePx[pIdx + 2] > 199) continue; // slope > 0.78
      if (roadPx[pIdx] > 20) continue; // road > 0.08

      // Require genuine greenness on July satellite imagery so brown earth/roads stay bare
      const r = summerPx[pIdx];
      const g = summerPx[pIdx + 1];
      const b = summerPx[pIdx + 2];
      const exg = (2 * g - r - b) / (r + g + b + 1e-3);
      if (exg <= 0.12 || g <= r + 14) continue;

      // Organic bilberry colony patches (favoring slightly deeper green areas)
      const patch =
        0.5 +
        0.25 * Math.sin(x * 0.23 + z * 0.17) +
        0.25 * Math.cos(x * 0.37 - z * 0.29 + 1.4);
      const deepBonus = Math.max(-0.08, Math.min(0.12, (0.45 - (r + g + b) / 765.0) * 0.4));
      if (patch + deepBonus <= 0.46) continue;

      if (isExcluded(x, z)) continue;

      const gx = Math.max(0, Math.min(GRID_COLS - 1, Math.floor((x + halfW) / cellW)));
      const gz = Math.max(0, Math.min(GRID_ROWS - 1, Math.floor((z + halfH) / cellH)));
      const y = sampleTerrainY(x, z);

      const hRand = hash2(cx * 3 + 11, rz * 5 + 17);
      const rRand = hash2(cx * 7 + 29, rz * 2 + 41);
      const cRand = hash2(cx * 5 + 61, rz * 11 + 73);
      const yaw = hash2(cx * 13 + 3, rz * 17 + 9) * Math.PI * 2;

      const rad = 0.165 + rRand * 0.12;
      const ht = 0.082 + hRand * 0.06;

      const bucket = buckets[gz * GRID_COLS + gx];
      bucket.items.push({ x, y, z, rad, ht, yaw, r, g, b, cRand });
      bucket.bounds.expandByPoint(new THREE.Vector3(x - rad, y - 0.05, z - rad));
      bucket.bounds.expandByPoint(new THREE.Vector3(x + rad, y + ht + 0.05, z + rad));
    }
  }

  const shrubGeo = createBilberryBushGeometry(isMobile);
  const shrubMat = createBilberryMaterial();
  const group = new THREE.Group();
  group.name = 'BilberryShrubs';
  group.visible = false;

  const dummy = new THREE.Object3D();
  const UP = new THREE.Vector3(0, 1, 0);
  const sNormal = new THREE.Vector3(0, 1, 0);
  const qSlope = new THREE.Quaternion();
  const qYaw = new THREE.Quaternion();
  const cShrub = new THREE.Color();
  const cBilberryLeaf = new THREE.Color('#234729');
  const chunks = [];
  let totalShrubs = 0;

  for (const bucket of buckets) {
    const count = bucket.items.length;
    if (count === 0) continue;
    totalShrubs += count;

    const mesh = new THREE.InstancedMesh(shrubGeo, shrubMat, count);
    mesh.name = bucket.id;
    mesh.castShadow = false;
    mesh.receiveShadow = true;
    mesh.frustumCulled = false;

    for (let i = 0; i < count; i++) {
      const it = bucket.items[i];
      dummy.position.set(it.x, it.y - 0.008, it.z);
      if (sampleTerrainNormal) {
        sampleTerrainNormal(it.x, it.z, sNormal);
        qSlope.setFromUnitVectors(UP, sNormal);
        qYaw.setFromAxisAngle(UP, it.yaw);
        dummy.quaternion.copy(qSlope).multiply(qYaw);
      } else {
        dummy.rotation.set(0, it.yaw, 0);
      }
      dummy.scale.set(it.rad, it.ht, it.rad * (0.86 + it.cRand * 0.28));
      dummy.updateMatrix();
      mesh.setMatrixAt(i, dummy.matrix);

      // Convert sRGB JPEG pixel accurately to linear space so bushes harmonize with the terrain
      cShrub.setRGB(it.r / 255, it.g / 255, it.b / 255, THREE.SRGBColorSpace);
      cShrub.lerp(cBilberryLeaf, 0.10 + it.cRand * 0.08);
      cShrub.multiplyScalar(0.84 + it.cRand * 0.14);
      mesh.setColorAt(i, cShrub);
    }

    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    group.add(mesh);

    chunks.push({
      id: bucket.id,
      mesh,
      count,
      bounds: bucket.bounds.clone().expandByScalar(0.25),
    });
  }

  function setGrowth(t) {
    const clamped = Math.max(0, Math.min(1, t));
    shrubMat.userData.shrubScaleUniform.value = clamped;
    group.visible = clamped > 0.001;
  }

  function updateVisibility(viewCuller) {
    if (!group.visible) return;
    for (let i = 0; i < chunks.length; i++) {
      const ch = chunks[i];
      ch.mesh.visible = viewCuller.isBoxInVisualView(ch.bounds);
    }
  }

  return {
    group,
    shrubMat,
    chunks,
    totalShrubs,
    setGrowth,
    updateVisibility,
  };
}
