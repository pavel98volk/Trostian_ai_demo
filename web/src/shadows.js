import * as THREE from 'three';

const BIAS_MATRIX = new THREE.Matrix4().set(
  0.5, 0.0, 0.0, 0.5,
  0.0, 0.5, 0.0, 0.5,
  0.0, 0.0, 0.5, 0.5,
  0.0, 0.0, 0.0, 1.0
);

const DIR_SHADOW_CALL_NEEDLE =
  'directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;';

const DIR_SHADOW_CALL_REPLACEMENT =
  'directLight.color *= ( directLight.visible && receiveShadow ) ? ( getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) * ( UNROLLED_LOOP_INDEX == 0 ? getStaticTreeShadow( vStaticTreeShadowCoord ) : 1.0 ) ) : 1.0;';

const WORLD_UP = new THREE.Vector3(0, 1, 0);
const ALT_UP = new THREE.Vector3(0, 0, 1);

/**
 * Dual-layer shadow architecture for alpine mountain terrain:
 * 1. Semi-baked static forest shadow map (baked once at startup and on sun/Time-of-Day changes),
 *    rendering spruces with FrontSide depth to eliminate open-cone base detachment.
 * 2. Texel-snapped, zoom-adaptive dynamic shadow map for skiers, lifts, dog, and buildings.
 */
export function createShadowSystem({ renderer, scene, sun, sunDir, isMobile }) {
  const maxTexSize = renderer.capabilities?.maxTextureSize || 4096;
  const resolveTierMetrics = (tier) => {
    const isHigh = tier === 'high';
    const rawDynamic = isHigh ? (isMobile ? 1024 : 2048) : (isMobile ? 512 : 1024);
    const rawStatic = isHigh ? (isMobile ? 2048 : 3072) : (isMobile ? 1536 : 2048);
    return {
      dynamic: Math.min(maxTexSize, rawDynamic),
      staticSize: Math.min(maxTexSize, rawStatic),
      blurSamples: isHigh ? (isMobile ? 8 : 12) : (isMobile ? 6 : 8),
    };
  };

  let qualityTier = 'normal';
  let staticNeedsBake = false;
  const initMetrics = resolveTierMetrics(qualityTier);
  let staticRes = initMetrics.staticSize;
  let dynamicRes = initMetrics.dynamic;

  const currentSunDir = sunDir.clone().normalize();
  const shadowSunDir = new THREE.Vector3();

  function updateClampedShadowSunDir(dir) {
    shadowSunDir.copy(dir).normalize();
    // Clamp minimum elevation (~13 deg) so grazing sunset angles don't break shadow projection
    if (shadowSunDir.y < 0.22) {
      const horizLen = Math.hypot(shadowSunDir.x, shadowSunDir.z) || 1e-5;
      const targetHoriz = Math.sqrt(1.0 - 0.22 * 0.22);
      shadowSunDir.x = (shadowSunDir.x / horizLen) * targetHoriz;
      shadowSunDir.z = (shadowSunDir.z / horizLen) * targetHoriz;
      shadowSunDir.y = 0.22;
    }
  }
  updateClampedShadowSunDir(currentSunDir);

  // NearestFilter is mandatory for 4-byte RGBADepthPacking; bilinear PCF happens after unpacking
  const staticShadowRT = new THREE.WebGLRenderTarget(staticRes, staticRes, {
    format: THREE.RGBAFormat,
    type: THREE.UnsignedByteType,
    minFilter: THREE.NearestFilter,
    magFilter: THREE.NearestFilter,
    generateMipmaps: false,
    depthBuffer: true,
    stencilBuffer: false,
  });
  staticShadowRT.texture.name = 'StaticTreeShadowMap';

  // FrontSide fixes open-cone shadow detachment by capturing front spruce base silhouettes flush to ground
  const treeDepthMat = new THREE.MeshDepthMaterial({
    depthPacking: THREE.RGBADepthPacking,
    side: THREE.FrontSide,
  });

  const staticCam = new THREE.OrthographicCamera(-200, 200, 200, -200, 10, 500);

  const sharedUniforms = {
    uStaticTreeShadowMap: { value: staticShadowRT.texture },
    uStaticTreeShadowMatrix: { value: new THREE.Matrix4() },
    uStaticTreeShadowMapSize: { value: new THREE.Vector2(staticRes, staticRes) },
    uStaticTreeShadowStrength: { value: 1.0 },
  };

  const patchedMaterials = new WeakSet();
  const sCenter = new THREE.Vector3();
  const sCorner = new THREE.Vector3();
  const sAnchor = new THREE.Vector3();
  const sMtCenter = new THREE.Vector3(0, 26, 0);
  const sLightRight = new THREE.Vector3();
  const sLightUp = new THREE.Vector3();
  const sSavedClearCol = new THREE.Color();

  const stats = {
    staticRes,
    dynamicRes,
    bakeCount: 0,
    lastBakeMs: 0,
    staticNear: 0,
    staticFar: 0,
    staticSpan: 0,
    dynamicHalfSize: 185,
    dynamicTexelU: 0,
    dynamicNear: 20,
    dynamicFar: 520,
    sunDir: currentSunDir.toArray(),
  };

  function attachToMaterial(mat, { normalBias = 0.02, depthBias = -0.00025 } = {}) {
    if (!mat || !mat.isMeshStandardMaterial || patchedMaterials.has(mat)) return;
    patchedMaterials.add(mat);

    const prevCompile = mat.onBeforeCompile;
    const hasCustomKey =
      typeof mat.customProgramCacheKey === 'function' &&
      mat.customProgramCacheKey !== THREE.Material.prototype.customProgramCacheKey;
    const prevCustomKeyFn = hasCustomKey ? mat.customProgramCacheKey : null;
    const prevCompileTag = prevCompile ? prevCompile.toString() : 'std';

    mat.customProgramCacheKey = function () {
      const baseKey = prevCustomKeyFn ? prevCustomKeyFn.call(this) : prevCompileTag;
      return `${baseKey}|static_tree_shadow_v1`;
    };

    mat.onBeforeCompile = function (shader, r) {
      if (prevCompile) {
        prevCompile.call(this, shader, r);
      }

      shader.uniforms.uStaticTreeShadowMap = sharedUniforms.uStaticTreeShadowMap;
      shader.uniforms.uStaticTreeShadowMatrix = sharedUniforms.uStaticTreeShadowMatrix;
      shader.uniforms.uStaticTreeShadowMapSize = sharedUniforms.uStaticTreeShadowMapSize;
      shader.uniforms.uStaticTreeShadowStrength = sharedUniforms.uStaticTreeShadowStrength;
      shader.uniforms.uStaticTreeNormalBias = { value: normalBias };
      shader.uniforms.uStaticTreeShadowBias = { value: depthBias };

      shader.vertexShader = shader.vertexShader
        .replace(
          '#include <common>',
          `#include <common>
          uniform mat4 uStaticTreeShadowMatrix;
          uniform float uStaticTreeNormalBias;
          varying vec4 vStaticTreeShadowCoord;`
        )
        .replace(
          '#include <shadowmap_vertex>',
          `#include <shadowmap_vertex>
          #if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
            vStaticTreeShadowCoord = uStaticTreeShadowMatrix * ( worldPosition + vec4( shadowWorldNormal * uStaticTreeNormalBias, 0.0 ) );
          #else
            vStaticTreeShadowCoord = vec4( 0.0 );
          #endif`
        );

      const expandedLightsBegin = THREE.ShaderChunk.lights_fragment_begin.replace(
        DIR_SHADOW_CALL_NEEDLE,
        DIR_SHADOW_CALL_REPLACEMENT
      );

      shader.fragmentShader = shader.fragmentShader
        .replace(
          '#include <shadowmap_pars_fragment>',
          `#include <shadowmap_pars_fragment>
          uniform sampler2D uStaticTreeShadowMap;
          uniform vec2 uStaticTreeShadowMapSize;
          uniform float uStaticTreeShadowStrength;
          uniform float uStaticTreeShadowBias;
          varying vec4 vStaticTreeShadowCoord;

          float sampleStaticTreeDepth( vec2 uv, float compareZ ) {
            float packedZ = unpackRGBAToDepth( texture2D( uStaticTreeShadowMap, uv ) );
            return step( compareZ, packedZ );
          }

          float getStaticTreeShadow( vec4 shadowCoord ) {
            if ( shadowCoord.w <= 0.0 || uStaticTreeShadowStrength <= 0.001 ) return 1.0;
            vec3 coord = shadowCoord.xyz / shadowCoord.w;
            if ( coord.x < 0.0 || coord.x > 1.0 || coord.y < 0.0 || coord.y > 1.0 || coord.z > 1.0 ) {
              return 1.0;
            }
            float compareZ = coord.z + uStaticTreeShadowBias;
            vec2 invSize = 1.0 / uStaticTreeShadowMapSize;
            // Smooth 4-tap bilinear depth-compare PCF (eliminates texel stripes while keeping 2.25x fewer fetches)
            vec2 texelPos = coord.xy * uStaticTreeShadowMapSize - 0.5;
            vec2 baseIdx = floor( texelPos );
            vec2 f = texelPos - baseIdx;
            vec2 baseUv = ( baseIdx + 0.5 ) * invSize;
            vec2 uvMin = invSize * 0.5;
            vec2 uvMax = 1.0 - uvMin;

            float s00 = sampleStaticTreeDepth( clamp( baseUv,                          uvMin, uvMax ), compareZ );
            float s10 = sampleStaticTreeDepth( clamp( baseUv + vec2( invSize.x, 0.0 ), uvMin, uvMax ), compareZ );
            float s01 = sampleStaticTreeDepth( clamp( baseUv + vec2( 0.0, invSize.y ), uvMin, uvMax ), compareZ );
            float s11 = sampleStaticTreeDepth( clamp( baseUv + invSize,                uvMin, uvMax ), compareZ );
            float s = mix( mix( s00, s10, f.x ), mix( s01, s11, f.x ), f.y );

            return mix( 1.0, s, uStaticTreeShadowStrength );
          }`
        )
        .replace('#include <lights_fragment_begin>', expandedLightsBegin);
    };

    mat.needsUpdate = true;
  }

  function attachToScene(root, { skipObjects = [], spruceMat = null } = {}) {
    const skipSet = new Set(skipObjects.filter(Boolean));
    const visit = (obj) => {
      if (skipSet.has(obj)) return;
      if (obj.material) {
        const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
        for (let i = 0; i < mats.length; i++) {
          const m = mats[i];
          if (!m) continue;
          const opts =
            m === spruceMat
              ? { normalBias: 0.22, depthBias: -0.0014 }
              : { normalBias: 0.015, depthBias: -0.00010 };
          attachToMaterial(m, opts);
        }
      }
      for (let i = 0; i < obj.children.length; i++) {
        visit(obj.children[i]);
      }
    };
    visit(root);
  }

  function bakeForestShadows(forestCtrl) {
    if (!forestCtrl || !forestCtrl.forestBounds) return;
    const t0 = performance.now();

    const fb = forestCtrl.forestBounds;
    fb.getCenter(sCenter);

    staticCam.position.copy(sCenter).addScaledVector(shadowSunDir, 320);
    staticCam.up.set(0, 1, 0);
    staticCam.lookAt(sCenter);
    staticCam.updateMatrixWorld();
    staticCam.matrixWorldInverse.copy(staticCam.matrixWorld).invert();

    let minX = Infinity;
    let maxX = -Infinity;
    let minY = Infinity;
    let maxY = -Infinity;
    let minZ = Infinity;
    let maxZ = -Infinity;

    for (let ix = 0; ix < 2; ix++) {
      for (let iy = 0; iy < 2; iy++) {
        for (let iz = 0; iz < 2; iz++) {
          sCorner.set(
            ix ? fb.max.x : fb.min.x,
            iy ? fb.max.y : fb.min.y,
            iz ? fb.max.z : fb.min.z
          );
          sCorner.applyMatrix4(staticCam.matrixWorldInverse);
          if (sCorner.x < minX) minX = sCorner.x;
          if (sCorner.x > maxX) maxX = sCorner.x;
          if (sCorner.y < minY) minY = sCorner.y;
          if (sCorner.y > maxY) maxY = sCorner.y;
          if (sCorner.z < minZ) minZ = sCorner.z;
          if (sCorner.z > maxZ) maxZ = sCorner.z;
        }
      }
    }

    staticCam.left = minX - 4.0;
    staticCam.right = maxX + 4.0;
    staticCam.bottom = minY - 4.0;
    staticCam.top = maxY + 4.0;
    staticCam.near = Math.max(5.0, -maxZ - 6.0);
    staticCam.far = -minZ + 6.0;
    staticCam.updateProjectionMatrix();

    sharedUniforms.uStaticTreeShadowMatrix.value
      .copy(BIAS_MATRIX)
      .multiply(staticCam.projectionMatrix)
      .multiply(staticCam.matrixWorldInverse);

    stats.staticNear = Number(staticCam.near.toFixed(2));
    stats.staticFar = Number(staticCam.far.toFixed(2));
    stats.staticSpan = Number(Math.max(staticCam.right - staticCam.left, staticCam.top - staticCam.bottom).toFixed(2));

    // Save renderer & scene state before rendering depth-only static forest pass
    const prevTarget = renderer.getRenderTarget();
    renderer.getClearColor(sSavedClearCol);
    const prevClearAlpha = renderer.getClearAlpha();
    const prevShadowEnabled = renderer.shadowMap.enabled;
    const prevAutoClear = renderer.autoClear;
    const prevOverride = scene.overrideMaterial;

    const savedChildVis = new Array(scene.children.length);
    for (let i = 0; i < scene.children.length; i++) {
      savedChildVis[i] = scene.children[i].visible;
      scene.children[i].visible = scene.children[i] === forestCtrl.group;
    }

    const decidActive = typeof forestCtrl.isDeciduousEnabled === 'function' && forestCtrl.isDeciduousEnabled();
    const savedChunkVis = new Array(forestCtrl.chunks.length);
    const savedChunkGeo = new Array(forestCtrl.chunks.length);
    const savedDecidVis = new Array(forestCtrl.chunks.length);
    const savedDecidGeo = new Array(forestCtrl.chunks.length);
    for (let i = 0; i < forestCtrl.chunks.length; i++) {
      const ch = forestCtrl.chunks[i];
      savedChunkVis[i] = ch.mesh.visible;
      savedChunkGeo[i] = ch.mesh.geometry;
      ch.mesh.visible = ch.mesh.count > 0;
      if (forestCtrl.treeGeoLow) ch.mesh.geometry = forestCtrl.treeGeoLow;
      if (decidActive && ch.decidMesh) {
        savedDecidVis[i] = ch.decidMesh.visible;
        savedDecidGeo[i] = ch.decidMesh.geometry;
        ch.decidMesh.visible = true;
        if (forestCtrl.decidGeoLow) ch.decidMesh.geometry = forestCtrl.decidGeoLow;
      }
    }

    try {
      renderer.shadowMap.enabled = false;
      renderer.autoClear = false;
      scene.overrideMaterial = treeDepthMat;

      renderer.setRenderTarget(staticShadowRT);
      renderer.setClearColor(0xffffff, 1.0);
      renderer.clear(true, true, false);
      renderer.render(scene, staticCam);
    } finally {
      scene.overrideMaterial = prevOverride;
      for (let i = 0; i < scene.children.length; i++) {
        scene.children[i].visible = savedChildVis[i];
      }
      for (let i = 0; i < forestCtrl.chunks.length; i++) {
        const ch = forestCtrl.chunks[i];
        ch.mesh.visible = savedChunkVis[i];
        ch.mesh.geometry = savedChunkGeo[i];
        if (decidActive && ch.decidMesh) {
          ch.decidMesh.visible = savedDecidVis[i];
          ch.decidMesh.geometry = savedDecidGeo[i];
        }
      }
      renderer.setRenderTarget(prevTarget);
      renderer.setClearColor(sSavedClearCol, prevClearAlpha);
      renderer.shadowMap.enabled = prevShadowEnabled;
      renderer.autoClear = prevAutoClear;
    }

    stats.bakeCount += 1;
    stats.lastBakeMs = Number((performance.now() - t0).toFixed(2));
    staticNeedsBake = false;
  }

  let stableHalfSize = -1;

  function updateDynamicShadow(camera, focusTarget, opts = null) {
    const camDist = camera.position.distanceTo(focusTarget);
    const rawHalfSize =
      opts && Number.isFinite(opts.halfSizeOverride)
        ? THREE.MathUtils.clamp(opts.halfSizeOverride, 22.0, 185.0)
        : THREE.MathUtils.clamp(camDist * 0.72, 22.0, 185.0);
    if (stableHalfSize < 0) {
      stableHalfSize = THREE.MathUtils.clamp(Math.round(rawHalfSize / 2.0) * 2.0, 22.0, 185.0);
    } else if (Math.abs(rawHalfSize - stableHalfSize) > 1.5) {
      stableHalfSize = THREE.MathUtils.clamp(Math.round(rawHalfSize / 2.0) * 2.0, 22.0, 185.0);
    }
    const halfSize = stableHalfSize;
    const texelSize = (2.0 * halfSize) / dynamicRes;

    // Smoothly center on focusTarget when zoomed in, or mountain center in Mount View
    const wideT = THREE.MathUtils.smoothstep(halfSize, 115.0, 170.0);
    sAnchor.lerpVectors(focusTarget, sMtCenter, wideT);

    // Texel-snap light target in light-space axes to prevent shadow shimmering while orbiting/following
    const refUp = Math.abs(shadowSunDir.y) > 0.98 ? ALT_UP : WORLD_UP;
    sLightRight.crossVectors(refUp, shadowSunDir).normalize();
    sLightUp.crossVectors(shadowSunDir, sLightRight).normalize();

    const rCoord = sAnchor.dot(sLightRight);
    const uCoord = sAnchor.dot(sLightUp);
    const rSnap = Math.round(rCoord / texelSize) * texelSize - rCoord;
    const uSnap = Math.round(uCoord / texelSize) * texelSize - uCoord;
    sAnchor.addScaledVector(sLightRight, rSnap).addScaledVector(sLightUp, uSnap);

    sun.target.position.copy(sAnchor);
    sun.position.copy(sAnchor).addScaledVector(shadowSunDir, 300.0);
    sun.target.updateMatrixWorld();

    const halfDepth = Math.min(210.0, halfSize * 1.1 + 75.0);
    const sCam = sun.shadow.camera;
    sCam.left = -halfSize;
    sCam.right = halfSize;
    sCam.top = halfSize;
    sCam.bottom = -halfSize;
    sCam.near = Math.max(15.0, 300.0 - halfDepth);
    sCam.far = 300.0 + halfDepth;
    sCam.updateProjectionMatrix();

    // Small bias + VSM soft penumbra keep dynamic shadows anchored flush to skiers without detachment
    sun.shadow.bias = -0.0004;
    sun.shadow.normalBias = 0.008;

    stats.dynamicHalfSize = Number(halfSize.toFixed(2));
    stats.dynamicTexelU = Number(texelSize.toFixed(4));
    stats.dynamicNear = Number(sCam.near.toFixed(2));
    stats.dynamicFar = Number(sCam.far.toFixed(2));
  }

  const prevBakedSunDir = new THREE.Vector3();

  function setSunDirection(newDir, { forestCtrl = null, skyDome = null, terrainMat = null } = {}) {
    currentSunDir.copy(newDir).normalize();
    updateClampedShadowSunDir(currentSunDir);
    stats.sunDir = currentSunDir.toArray();

    if (skyDome?.material?.uniforms?.uSunDir) {
      skyDome.material.uniforms.uSunDir.value.copy(currentSunDir);
    }
    if (terrainMat?.userData?.sunDirUniform) {
      terrainMat.userData.sunDirUniform.value.copy(currentSunDir);
    }
    if (forestCtrl) {
      const dirChanged =
        stats.bakeCount === 0 || staticNeedsBake || prevBakedSunDir.angleTo(shadowSunDir) >= 0.003;
      if (dirChanged) {
        bakeForestShadows(forestCtrl);
        prevBakedSunDir.copy(shadowSunDir);
      }
    }
  }

  function setQuality(nextQuality, { forestCtrl = null, rebake = false } = {}) {
    const nextTier = nextQuality === 'high' ? 'high' : 'normal';
    if (nextTier !== qualityTier) {
      qualityTier = nextTier;
      const m = resolveTierMetrics(qualityTier);
      dynamicRes = m.dynamic;
      staticRes = m.staticSize;
      stats.dynamicRes = dynamicRes;
      stats.staticRes = staticRes;

      sun.shadow.dispose();
      sun.shadow.map = null;
      sun.shadow.mapPass = null;
      sun.shadow.mapSize.set(dynamicRes, dynamicRes);
      sun.shadow.blurSamples = m.blurSamples;

      staticShadowRT.setSize(staticRes, staticRes);
      sharedUniforms.uStaticTreeShadowMapSize.value.set(staticRes, staticRes);
      staticNeedsBake = true;
    }

    if (rebake && staticNeedsBake && forestCtrl) {
      bakeForestShadows(forestCtrl);
      prevBakedSunDir.copy(shadowSunDir);
    }
  }

  function setStaticShadowStrength(strength) {
    sharedUniforms.uStaticTreeShadowStrength.value = THREE.MathUtils.clamp(strength, 0.0, 1.0);
  }

  function getStats() {
    return {
      ...stats,
      qualityTier,
      staticTreeShadowStrength: sharedUniforms.uStaticTreeShadowStrength.value,
    };
  }

  return {
    attachToMaterial,
    attachToScene,
    bakeForestShadows,
    updateDynamicShadow,
    setSunDirection,
    setQuality,
    setStaticShadowStrength,
    getStats,
  };
}
