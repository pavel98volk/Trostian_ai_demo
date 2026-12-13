import * as THREE from 'three';
import {
  addBoxTransformed,
  colorizeGeo,
  mergeColoredGeometriesList,
  mergeGeometriesList,
} from './houseMeshes.js';

/**
 * Procedural Carpathian fieldstone + winter rime frost material.
 * Uses local coordinates and world normals, with unique cache key and `vMon*` varyings
 * so `shadows.js` static tree shadow injection chains cleanly without collisions.
 */
function createMonumentStoneMaterial(snowMixUniform, widthU, heightU) {
  const snowUniform = snowMixUniform || { value: 1.0 };
  const mat = new THREE.MeshStandardMaterial({
    color: 0xffffff,
    roughness: 0.88,
    metalness: 0.04,
    flatShading: true,
  });
  mat.userData.snowMixUniform = snowUniform;
  mat.customProgramCacheKey = () => 'arhangelskiy_stone_v1';

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uMonSnow = snowUniform;
    shader.uniforms.uMonW = { value: widthU };
    shader.uniforms.uMonH = { value: heightU };

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        varying vec3 vMonLocalPos;
        varying vec3 vMonLocalNormal;
        varying vec3 vMonWorldNormal;`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        vMonLocalPos = position;
        vMonLocalNormal = normalize(objectNormal);
        vMonWorldNormal = normalize(mat3(modelMatrix) * objectNormal);`
      );

    shader.fragmentShader = shader.fragmentShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uMonSnow;
        uniform float uMonW;
        uniform float uMonH;
        varying vec3 vMonLocalPos;
        varying vec3 vMonLocalNormal;
        varying vec3 vMonWorldNormal;

        vec2 monHash2(vec2 p) {
          p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3)));
          return fract(sin(p) * 43758.5453123);
        }

        float monHash1(vec3 p) {
          p = fract(p * 0.3183099 + vec3(0.11, 0.17, 0.13));
          p *= 17.0;
          return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
        }

        // Single-pass 2D Voronoi returning vec3(cellIdHash, f1, f2 - f1)
        vec3 monVoronoiStone(vec2 uv) {
          vec2 i = floor(uv);
          vec2 f = fract(uv);
          float f1 = 8.0;
          float f2 = 8.0;
          vec2 bestCell = vec2(0.0);
          for (int y = -1; y <= 1; y++) {
            for (int x = -1; x <= 1; x++) {
              vec2 neighbor = vec2(float(x), float(y));
              vec2 rnd = monHash2(i + neighbor);
              vec2 pt = neighbor + 0.14 + 0.72 * rnd - f;
              float d = dot(pt, pt);
              if (d < f1) {
                f2 = f1;
                f1 = d;
                bestCell = i + neighbor;
              } else if (d < f2) {
                f2 = d;
              }
            }
          }
          float d1 = sqrt(f1);
          float d2 = sqrt(f2);
          float cellId = fract(sin(dot(bestCell, vec2(41.3, 289.1))) * 43758.5453);
          return vec3(cellId, d1, d2 - d1);
        }

        vec3 monStonePalette(float id) {
          if (id < 0.22) return vec3(0.30, 0.23, 0.17); // dark umber
          if (id < 0.44) return vec3(0.42, 0.28, 0.18); // warm rust-brown
          if (id < 0.66) return vec3(0.32, 0.33, 0.36); // slate grey
          if (id < 0.84) return vec3(0.22, 0.21, 0.21); // charcoal quarry stone
          return vec3(0.45, 0.40, 0.34);                // pale ochre-tan
        }`
      )
      .replace(
        '#include <color_fragment>',
        `#include <color_fragment>
        float monIsSide = step(0.72, abs(vMonLocalNormal.x));
        vec2 monProj = mix(
          vec2(vMonLocalPos.x, (uMonH - vMonLocalPos.y) - vMonLocalPos.z),
          vec2(vMonLocalPos.z, vMonLocalPos.y),
          monIsSide
        );
        vec2 monQProj = floor(monProj * 52.0) / 52.0;
        vec3 monVor = monVoronoiStone(monQProj * 16.0);
        float monStoneMask = smoothstep(0.03, 0.06, monVor.z);

        // Subtle stone variation and micro-grain inside each rubble block
        float monGrain = monHash1(floor(vMonLocalPos * 52.0));
        vec3 monStoneCol = monStonePalette(monVor.x) * (0.86 + 0.26 * monGrain);
        vec3 monMortarSummer = vec3(0.48, 0.47, 0.45);
        vec3 monMortarWinter = vec3(0.66, 0.70, 0.75);
        vec3 monMortarCol = mix(monMortarSummer, monMortarWinter, uMonSnow);
        vec3 monBaseCol = mix(monMortarCol, monStoneCol, monStoneMask);

        float monFrostMask = 0.0;
        if (uMonSnow > 0.001) {
          float upFace = smoothstep(0.28, 0.82, vMonWorldNormal.y);
          float upperZone = smoothstep(uMonH * 0.34, uMonH * 0.98, vMonLocalPos.y);
          float edgeX = smoothstep(uMonW * 0.24, uMonW * 0.50, abs(vMonLocalPos.x));
          float frontEdge = smoothstep(-0.08, 0.0, vMonLocalPos.z);
          float rimeGrain = monHash1(floor(vMonLocalPos * 52.0));
          float edgeRime = upperZone * clamp(edgeX * 0.75 + frontEdge * 0.45, 0.0, 1.0);
          float mortarFrost = (1.0 - monStoneMask) * smoothstep(0.18, 0.85, vMonLocalPos.y / uMonH) * 0.55;
          float rawFrost = clamp(upFace * 0.88 + edgeRime * (0.55 + 0.45 * rimeGrain) + mortarFrost, 0.0, 1.0);
          monFrostMask = smoothstep(0.24, 0.86, rawFrost) * uMonSnow;
          vec3 frostCol = mix(vec3(0.84, 0.89, 0.95), vec3(0.96, 0.98, 1.0), rimeGrain);
          monBaseCol = mix(monBaseCol, frostCol, monFrostMask);
        }
        diffuseColor.rgb *= monBaseCol;`
      )
      .replace(
        '#include <roughnessmap_fragment>',
        `#include <roughnessmap_fragment>
        roughnessFactor = mix(roughnessFactor, 0.50, monFrostMask);`
      );
  };

  return mat;
}

/**
 * Generates procedural dark gabbro granite plaque texture with subtle engraved inscription lines.
 */
function createGranitePlaqueTexture() {
  const w = 24;
  const h = 36;
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#1b1d20';
  ctx.fillRect(0, 0, w, h);

  // Low-res granite mineral speckles
  let seed = 1337;
  const rnd = () => {
    seed = (seed * 1664525 + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  for (let i = 0; i < 110; i++) {
    const px = Math.floor(rnd() * w);
    const py = Math.floor(rnd() * h);
    const v = 22 + Math.floor(rnd() * 44);
    ctx.fillStyle = `rgb(${v},${v + 2},${v + 5})`;
    ctx.fillRect(px, py, 1, 1);
  }

  // Subtle recessed inner bevel shadow
  const gradTop = ctx.createLinearGradient(0, 0, 0, 4);
  gradTop.addColorStop(0, 'rgba(0,0,0,0.55)');
  gradTop.addColorStop(1, 'rgba(0,0,0,0)');
  ctx.fillStyle = gradTop;
  ctx.fillRect(0, 0, w, 4);

  // Subtle engraved inscription lines below portrait medallion
  ctx.fillStyle = 'rgba(182, 188, 196, 0.34)';
  ctx.fillRect(5, 22, 14, 1);
  ctx.fillRect(6, 24, 12, 1);
  ctx.fillRect(4, 26, 16, 1);
  ctx.fillRect(7, 28, 10, 1);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.magFilter = THREE.NearestFilter;
  tex.minFilter = THREE.NearestFilter;
  tex.generateMipmaps = false;
  tex.needsUpdate = true;
  return tex;
}

/**
 * Generates paired albedo and bump CanvasTextures for the circular bronze/pewter portrait medallion.
 */
function createPortraitMedallionTextures() {
  const size = 128;
  const colorCanvas = document.createElement('canvas');
  colorCanvas.width = size;
  colorCanvas.height = size;
  const cCtx = colorCanvas.getContext('2d');

  const bumpCanvas = document.createElement('canvas');
  bumpCanvas.width = size;
  bumpCanvas.height = size;
  const bCtx = bumpCanvas.getContext('2d');

  const cx = size * 0.5;
  const cy = size * 0.5;
  const rOuter = size * 0.47;

  // Base dark bronze background
  cCtx.fillStyle = '#332f2b';
  cCtx.fillRect(0, 0, size, size);
  bCtx.fillStyle = '#202020';
  bCtx.fillRect(0, 0, size, size);

  // Recessed circular dish
  const dishGrad = cCtx.createRadialGradient(cx - 8, cy - 10, 6, cx, cy, rOuter);
  dishGrad.addColorStop(0, '#5a534c');
  dishGrad.addColorStop(0.72, '#3c3733');
  dishGrad.addColorStop(1, '#262320');
  cCtx.fillStyle = dishGrad;
  cCtx.beginPath();
  cCtx.arc(cx, cy, rOuter - 5, 0, Math.PI * 2);
  cCtx.fill();

  // Raised metallic rim
  cCtx.strokeStyle = '#9b9389';
  cCtx.lineWidth = 6;
  cCtx.beginPath();
  cCtx.arc(cx, cy, rOuter - 3, 0, Math.PI * 2);
  cCtx.stroke();

  bCtx.strokeStyle = '#ececec';
  bCtx.lineWidth = 7;
  bCtx.beginPath();
  bCtx.arc(cx, cy, rOuter - 3, 0, Math.PI * 2);
  bCtx.stroke();

  // Bas-relief shoulders & jacket lapels
  cCtx.save();
  cCtx.beginPath();
  cCtx.arc(cx, cy, rOuter - 6, 0, Math.PI * 2);
  cCtx.clip();

  const drawBust = (ctx, isBump) => {
    // Shoulders
    ctx.fillStyle = isBump ? '#989898' : '#7b7369';
    ctx.beginPath();
    ctx.moveTo(cx - 38, cy + 54);
    ctx.quadraticCurveTo(cx - 28, cy + 20, cx - 10, cy + 16);
    ctx.lineTo(cx + 10, cy + 16);
    ctx.quadraticCurveTo(cx + 28, cy + 20, cx + 38, cy + 54);
    ctx.closePath();
    ctx.fill();

    // Suit lapels & shirt V
    ctx.fillStyle = isBump ? '#c8c8c8' : '#9c9388';
    ctx.beginPath();
    ctx.moveTo(cx - 12, cy + 16);
    ctx.lineTo(cx - 3, cy + 44);
    ctx.lineTo(cx - 18, cy + 36);
    ctx.closePath();
    ctx.fill();

    ctx.beginPath();
    ctx.moveTo(cx + 12, cy + 16);
    ctx.lineTo(cx + 3, cy + 44);
    ctx.lineTo(cx + 18, cy + 36);
    ctx.closePath();
    ctx.fill();

    // Neck
    ctx.fillStyle = isBump ? '#a6a6a6' : '#7f776d';
    ctx.fillRect(cx - 8, cy + 4, 16, 16);

    // Head oval
    ctx.fillStyle = isBump ? '#d4d4d4' : '#8f877d';
    ctx.beginPath();
    ctx.ellipse(cx, cy - 11, 16, 21, 0, 0, Math.PI * 2);
    ctx.fill();

    // Side-parted hair
    ctx.fillStyle = isBump ? '#bbbbbb' : '#655e55';
    ctx.beginPath();
    ctx.ellipse(cx - 2, cy - 25, 16, 9, -0.12, Math.PI, Math.PI * 2);
    ctx.fill();

    // Brow, nose bridge & cheekbone highlights
    ctx.fillStyle = isBump ? '#efefef' : '#aba297';
    ctx.fillRect(cx - 10, cy - 16, 20, 3);
    ctx.fillRect(cx - 2, cy - 14, 4, 10);
    ctx.beginPath();
    ctx.ellipse(cx - 6, cy - 7, 4, 3, 0, 0, Math.PI * 2);
    ctx.ellipse(cx + 6, cy - 7, 4, 3, 0, 0, Math.PI * 2);
    ctx.fill();
  };

  drawBust(cCtx, false);
  cCtx.restore();

  bCtx.save();
  bCtx.beginPath();
  bCtx.arc(cx, cy, rOuter - 6, 0, Math.PI * 2);
  bCtx.clip();
  drawBust(bCtx, true);
  bCtx.restore();

  const outSize = 24;
  const lowColorCanvas = document.createElement('canvas');
  lowColorCanvas.width = outSize;
  lowColorCanvas.height = outSize;
  const lcCtx = lowColorCanvas.getContext('2d');
  lcCtx.imageSmoothingEnabled = true;
  lcCtx.drawImage(colorCanvas, 0, 0, outSize, outSize);

  const lowBumpCanvas = document.createElement('canvas');
  lowBumpCanvas.width = outSize;
  lowBumpCanvas.height = outSize;
  const lbCtx = lowBumpCanvas.getContext('2d');
  lbCtx.imageSmoothingEnabled = true;
  lbCtx.drawImage(bumpCanvas, 0, 0, outSize, outSize);

  const map = new THREE.CanvasTexture(lowColorCanvas);
  map.colorSpace = THREE.SRGBColorSpace;
  map.magFilter = THREE.NearestFilter;
  map.minFilter = THREE.NearestFilter;
  map.generateMipmaps = false;
  map.needsUpdate = true;

  const bumpMap = new THREE.CanvasTexture(lowBumpCanvas);
  bumpMap.colorSpace = THREE.NoColorSpace;
  bumpMap.magFilter = THREE.NearestFilter;
  bumpMap.minFilter = THREE.NearestFilter;
  bumpMap.generateMipmaps = false;
  bumpMap.needsUpdate = true;

  return { map, bumpMap };
}

/**
 * Builds a low-poly twin-tip snowboard geometry along X with upturned nose & tail tips.
 */
function buildSnowboardGeo(totalLen, boardW, thickness) {
  const straightHalf = Math.max(0.02, totalLen * 0.5 - boardW * 0.55);
  const r = boardW * 0.5;
  const tipArcPts = 2;

  const shape = new THREE.Shape();
  shape.moveTo(-straightHalf, -r);
  shape.lineTo(straightHalf, -r);
  for (let i = 1; i <= tipArcPts; i++) {
    const a = -Math.PI * 0.5 + (i / tipArcPts) * Math.PI;
    shape.lineTo(straightHalf + Math.cos(a) * r * 1.1, Math.sin(a) * r);
  }
  shape.lineTo(-straightHalf, r);
  for (let i = 1; i < tipArcPts; i++) {
    const a = Math.PI * 0.5 + (i / tipArcPts) * Math.PI;
    shape.lineTo(-straightHalf + Math.cos(a) * r * 1.1, Math.sin(a) * r);
  }
  shape.closePath();

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: thickness,
    bevelEnabled: false,
    curveSegments: 1,
  });
  geo.translate(0, 0, -thickness * 0.5);
  geo.rotateX(-Math.PI * 0.5);

  // Bend nose/tail tips gently upward in +Y
  const pos = geo.attributes.position;
  const tipStart = straightHalf * 0.85;
  const tipSpan = Math.max(0.01, totalLen * 0.5 - tipStart);
  for (let i = 0; i < pos.count; i++) {
    const ax = Math.abs(pos.getX(i));
    if (ax > tipStart) {
      const t = Math.min(1.0, (ax - tipStart) / tipSpan);
      pos.setY(i, pos.getY(i) + t * t * 0.014);
    }
  }
  geo.computeVertexNormals();
  return geo;
}

/**
 * Builds the Anatoliy Arhangelskiy memorial monument near the Trostian summit:
 * - Elongated quarter-ellipse Carpathian stone monolith embedded in ground
 * - Recessed front niche with projecting stone sill, dark granite tablet & portrait medallion
 * - Two snowboards embedded horizontally through both sides
 * - Winter snow caps on the sill, snowboard tips, and upper shoulder
 */
export function buildArhangelskiyMonument(monumentData, sampleTerrainY, snowMixUniform = null) {
  const group = new THREE.Group();
  group.name = 'ArhangelskiyMonument';

  const W = monumentData?.width_u ?? 0.21;
  const H = monumentData?.height_u ?? 0.47;
  const D = monumentData?.depth_u ?? 0.31;
  const embedY = 0.16;

  const nicheDepth = 0.048;
  const frameSide = 0.036;
  const frameTop = 0.042;
  const sillY = 0.245;
  const sillH = 0.022;
  const sillProtrude = 0.030;
  const topFlat = 0.068;

  // --- 1. Carpathian Stone Monolith (rear quarter-ellipse + front niche frame) ---
  const stoneGeos = [];

  const bodyShape = new THREE.Shape();
  bodyShape.moveTo(nicheDepth, -embedY);
  bodyShape.lineTo(D, -embedY);
  bodyShape.lineTo(D, 0);
  const curveSteps = 3;
  for (let i = 1; i <= curveSteps; i++) {
    const ang = (i / curveSteps) * (Math.PI * 0.5);
    const sx = topFlat + (D - topFlat) * Math.cos(ang);
    const sy = H * Math.sin(ang);
    bodyShape.lineTo(sx, sy);
  }
  bodyShape.lineTo(nicheDepth, H);
  bodyShape.closePath();

  const backGeo = new THREE.ExtrudeGeometry(bodyShape, {
    depth: W,
    bevelEnabled: false,
    curveSegments: 1,
  });
  backGeo.translate(0, 0, -W * 0.5);
  backGeo.rotateY(Math.PI * 0.5);
  backGeo.computeVertexNormals();
  stoneGeos.push(backGeo);

  const mTmp = new THREE.Matrix4();
  // Lower solid pedestal
  mTmp.makeTranslation(0, (sillY - embedY) * 0.5, -nicheDepth * 0.5);
  addBoxTransformed(stoneGeos, W, sillY + embedY, nicheDepth, mTmp);

  // Projecting stone sill under the niche
  mTmp.makeTranslation(0, sillY + sillH * 0.5, (-nicheDepth + sillProtrude) * 0.5);
  addBoxTransformed(stoneGeos, W * 0.84, sillH, nicheDepth + sillProtrude, mTmp);

  // Left & right piers flanking the recessed niche
  const pierH = H - sillY;
  for (const sx of [-1, 1]) {
    mTmp.makeTranslation(sx * (W * 0.5 - frameSide * 0.5), sillY + pierH * 0.5, -nicheDepth * 0.5);
    addBoxTransformed(stoneGeos, frameSide, pierH, nicheDepth, mTmp);
  }

  // Top lintel above the niche
  mTmp.makeTranslation(0, H - frameTop * 0.5, -nicheDepth * 0.5);
  addBoxTransformed(stoneGeos, W - 2 * frameSide, frameTop, nicheDepth, mTmp);

  const stoneMat = createMonumentStoneMaterial(snowMixUniform, W, H);
  const stoneMesh = new THREE.Mesh(mergeGeometriesList(stoneGeos), stoneMat);
  stoneMesh.name = 'MonumentStoneBody';
  stoneMesh.castShadow = true;
  stoneMesh.receiveShadow = true;
  group.add(stoneMesh);

  // --- 2. Recessed Dark Granite Tablet + Circular Bronze Portrait Medallion ---
  const nicheInnerW = W - 2 * frameSide + 0.004;
  const nicheBotY = sillY + sillH;
  const nicheTopY = H - frameTop;
  const nicheInnerH = nicheTopY - nicheBotY + 0.004;

  const plaqueTex = createGranitePlaqueTexture();
  const plaqueGeo = new THREE.PlaneGeometry(nicheInnerW, nicheInnerH);
  const plaqueMat = new THREE.MeshStandardMaterial({
    map: plaqueTex,
    roughness: 0.38,
    metalness: 0.14,
  });
  const plaqueMesh = new THREE.Mesh(plaqueGeo, plaqueMat);
  plaqueMesh.name = 'MonumentGraniteTablet';
  plaqueMesh.position.set(0, (nicheBotY + nicheTopY) * 0.5, -nicheDepth + 0.004);
  plaqueMesh.receiveShadow = true;
  group.add(plaqueMesh);

  const { map: portraitMap, bumpMap: portraitBump } = createPortraitMedallionTextures();
  const medRadius = 0.042;
  const medDepth = 0.011;
  const medGeo = new THREE.CylinderGeometry(medRadius, medRadius * 1.04, medDepth, 6);
  medGeo.rotateX(Math.PI * 0.5);
  medGeo.rotateZ(Math.PI * 0.5);
  const medMat = new THREE.MeshStandardMaterial({
    map: portraitMap,
    bumpMap: portraitBump,
    bumpScale: 0.004,
    roughness: 0.42,
    metalness: 0.52,
    flatShading: true,
  });
  const medMesh = new THREE.Mesh(medGeo, medMat);
  medMesh.name = 'MonumentPortraitMedallion';
  medMesh.position.set(0, nicheTopY - 0.056, -nicheDepth + 0.010);
  medMesh.castShadow = true;
  medMesh.receiveShadow = true;
  group.add(medMesh);

  // --- 3. Two Embedded Snowboards Protruding Horizontally from Both Sides ---
  const boardSpecs = [
    { y: 0.295, z: -0.145, len: W + 0.175, wid: 0.052, rotZ: 0.025, color: '#2e445a' },
    { y: 0.205, z: -0.160, len: W + 0.185, wid: 0.054, rotZ: -0.020, color: '#5a3236' },
  ];
  const boardGeos = [];
  const boardCol = new THREE.Color();
  const qTmp = new THREE.Quaternion();
  const sOne = new THREE.Vector3(1, 1, 1);

  for (const spec of boardSpecs) {
    const bGeo = buildSnowboardGeo(spec.len, spec.wid, 0.010);
    mTmp.compose(
      new THREE.Vector3(0, spec.y, spec.z),
      qTmp.setFromAxisAngle(new THREE.Vector3(0, 0, 1), spec.rotZ),
      sOne
    );
    bGeo.applyMatrix4(mTmp);
    boardCol.set(spec.color);
    colorizeGeo(bGeo, boardCol);
    boardGeos.push(bGeo);
  }
  const boardMat = new THREE.MeshStandardMaterial({
    vertexColors: true,
    roughness: 0.45,
    metalness: 0.18,
    flatShading: true,
  });
  const boardsMesh = new THREE.Mesh(mergeColoredGeometriesList(boardGeos), boardMat);
  boardsMesh.name = 'MonumentEmbeddedSnowboards';
  boardsMesh.castShadow = true;
  boardsMesh.receiveShadow = true;
  group.add(boardsMesh);

  // --- 4. Winter Snow Caps (low-poly snow cushions on the protruding snowboard tips) ---
  const snowGeos = [];

  for (const spec of boardSpecs) {
    const overhang = (spec.len - W) * 0.5;
    const tipX = W * 0.5 + overhang * 0.48;
    for (const sx of [-1, 1]) {
      const cap = new THREE.SphereGeometry(1, 5, 3);
      cap.scale(overhang * 0.62, 0.021, spec.wid * 0.62);
      const yOff = Math.sin(spec.rotZ) * (sx * tipX) + 0.015;
      cap.translate(sx * tipX, spec.y + yOff, spec.z);
      snowGeos.push(cap);
    }
  }

  const snowCapMat = new THREE.MeshStandardMaterial({
    color: 0xf1f6fc,
    roughness: 0.60,
    metalness: 0.02,
    flatShading: true,
  });
  const snowCapMesh = new THREE.Mesh(mergeGeometriesList(snowGeos), snowCapMat);
  snowCapMesh.name = 'MonumentSnowCaps';
  snowCapMesh.castShadow = true;
  snowCapMesh.receiveShadow = true;
  group.add(snowCapMesh);

  // --- 5. World Placement ---
  const [mx, my, mz] = monumentData?.pos || [-67.35, 58.36, 61.03];
  const groundY = typeof sampleTerrainY === 'function' ? sampleTerrainY(mx, mz) : my;
  group.position.set(mx, groundY, mz);
  group.rotation.y = monumentData?.yaw ?? -1.802;

  function setSnowVisible(visible) {
    snowCapMesh.visible = Boolean(visible);
  }

  return { group, setSnowVisible };
}
