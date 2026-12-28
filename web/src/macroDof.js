import * as THREE from 'three';

const GOLDEN_ANGLE = 2.39996323;

const FULLSCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

function buildDofFragment(numTaps) {
  return /* glsl */ `
    #include <packing>
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uMaxBlurUv;
    uniform float uCameraNear;
    uniform float uCameraFar;
    uniform float uFocusDist;
    uniform float uFocusRange;
    uniform float uStrength;
    varying vec2 vUv;

    float ign(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    float getLinearDepth(vec2 uv) {
      float fragCoordZ = texture2D(tDepth, uv).x;
      float viewZ = perspectiveDepthToViewZ(fragCoordZ, uCameraNear, uCameraFar);
      return clamp(-viewZ, uCameraNear, uCameraFar);
    }

    // Gradual bit-by-bit CoC curve starting smoothly from 0 around uFocusDist
    float computeCoC(float d) {
      float rel = (d - uFocusDist) / max(d, 0.25);
      float mag = clamp((abs(rel) - 0.025) / max(uFocusRange, 0.05), 0.0, 1.0);
      float smoothMag = pow(mag, 1.35);
      return sign(rel) * smoothMag;
    }

    void main() {
      vec3 centerCol = texture2D(tDiffuse, vUv).rgb;
      float centerDepth = getLinearDepth(vUv);
      float centerCoc = computeCoC(centerDepth);
      float absCenterCoc = abs(centerCoc);

      // Probe diagonal neighborhood to detect near-foreground bokeh overlapping background
      float minNearDepth = centerDepth;
      minNearDepth = min(minNearDepth, getLinearDepth(clamp(vUv + vec2( 0.65,  0.65) * uMaxBlurUv, vec2(0.001), vec2(0.999))));
      minNearDepth = min(minNearDepth, getLinearDepth(clamp(vUv + vec2(-0.65,  0.65) * uMaxBlurUv, vec2(0.001), vec2(0.999))));
      minNearDepth = min(minNearDepth, getLinearDepth(clamp(vUv + vec2( 0.65, -0.65) * uMaxBlurUv, vec2(0.001), vec2(0.999))));
      minNearDepth = min(minNearDepth, getLinearDepth(clamp(vUv + vec2(-0.65, -0.65) * uMaxBlurUv, vec2(0.001), vec2(0.999))));
      float nearFgBlur = max(0.0, -computeCoC(minNearDepth));
      float localRadius = max(absCenterCoc, nearFgBlur);

      vec3 col = centerCol;
      if (localRadius >= 0.008) {
        float baseAngle = ign(gl_FragCoord.xy) * 6.2831853;
        vec3 accum = centerCol * 0.6;
        float weightSum = 0.6;

        for (int i = 0; i < ${numTaps}; i++) {
          float fi = float(i);
          float rNorm = sqrt((fi + 0.5) / ${numTaps}.0);
          float r = rNorm * localRadius;
          float ang = baseAngle + fi * ${GOLDEN_ANGLE};
          vec2 tapUv = clamp(vUv + vec2(cos(ang), sin(ang)) * r * uMaxBlurUv, vec2(0.001), vec2(0.999));

          vec3 tapCol = texture2D(tDiffuse, tapUv).rgb;
          float tapDepth = getLinearDepth(tapUv);
          float tapCoc = computeCoC(tapDepth);
          float absTapCoc = abs(tapCoc);

          // Prevent out-of-focus background from bleeding onto sharper foreground silhouettes
          float effectiveBlur = (tapDepth > centerDepth)
            ? min(absTapCoc, absCenterCoc)
            : ((tapCoc < -0.02) ? -tapCoc : absTapCoc);

          if (effectiveBlur > 0.001) {
            float luma = dot(tapCol, vec3(0.2126, 0.7152, 0.0722));
            float w = smoothstep(r - 0.08, r + 0.08, effectiveBlur);
            w *= 1.0 + 0.20 * max(0.0, luma - 0.9) * effectiveBlur;
            accum += tapCol * w;
            weightSum += w;
          }
        }
        col = accum / max(weightSum, 1e-4);
      }

      // Very subtle diorama vignette
      vec2 dv = vUv - 0.5;
      col *= 1.0 - 0.05 * dot(dv, dv) * 4.0 * uStrength;

      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `;
}

function buildFogBlurFragment(numTaps) {
  return /* glsl */ `
    #include <packing>
    uniform sampler2D tDiffuse;
    uniform sampler2D tDepth;
    uniform vec2 uMaxBlurUv;
    uniform float uCameraNear;
    uniform float uCameraFar;
    uniform float uFogBlurNear;
    uniform float uFogBlurFar;
    uniform float uFogBlurStrength;
    varying vec2 vUv;

    float ign(vec2 p) {
      return fract(52.9829189 * fract(dot(p, vec2(0.06711056, 0.00583715))));
    }

    float getLinearDepth(vec2 uv) {
      float fragCoordZ = texture2D(tDepth, uv).x;
      float viewZ = perspectiveDepthToViewZ(fragCoordZ, uCameraNear, uCameraFar);
      return clamp(-viewZ, uCameraNear, uCameraFar);
    }

    void main() {
      vec3 centerCol = texture2D(tDiffuse, vUv).rgb;
      float centerDepth = getLinearDepth(vUv);
      float blur = smoothstep(uFogBlurNear, uFogBlurFar, centerDepth) * uFogBlurStrength;

      vec3 col = centerCol;
      // Fast early-out: skip tap loop on sharp foreground or solid sky
      if (blur >= 0.01 && centerDepth <= uCameraFar * 0.92) {
        float baseAngle = ign(gl_FragCoord.xy) * 6.2831853;
        vec3 accum = centerCol * 0.75;
        float weightSum = 0.75;
        float nearEdge = uFogBlurNear * 0.85;

        for (int i = 0; i < ${numTaps}; i++) {
          float fi = float(i);
          float rNorm = sqrt((fi + 0.5) / ${numTaps}.0);
          float ang = baseAngle + fi * ${GOLDEN_ANGLE};
          vec2 tapUv = clamp(vUv + vec2(cos(ang), sin(ang)) * rNorm * blur * uMaxBlurUv, vec2(0.001), vec2(0.999));

          float tapDepth = getLinearDepth(tapUv);
          // Reject sharper foreground silhouettes so edges never bleed into background fog
          if (tapDepth < centerDepth - 0.6) continue;
          float w = smoothstep(nearEdge, uFogBlurFar, tapDepth);
          if (w > 0.001) {
            accum += texture2D(tDiffuse, tapUv).rgb * w;
            weightSum += w;
          }
        }
        col = accum / max(weightSum, 1e-4);
      }

      gl_FragColor = vec4(col, 1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }
  `;
}

/**
 * Single-pass variable-radius linear HDR Macro Diorama Depth-of-Field effect.
 * Produces gradual bit-by-bit optical defocus from 0 px outward and bypasses
 * with zero extra passes when disabled.
 */
export function createMacroDofEffect({ renderer, isMobile = false }) {
  const rtType = THREE.HalfFloatType;
  const msaaSamples = isMobile ? 0 : 4;

  const sizeVec = new THREE.Vector2();
  renderer.getDrawingBufferSize(sizeVec);
  let drawW = Math.max(1, sizeVec.x);
  let drawH = Math.max(1, sizeVec.y);

  let depthTex = null;
  let sceneRT = null;
  let triGeo = null;
  let orthoCam = null;
  let dofMat = null;
  let dofScene = null;
  let fogBlurMat = null;
  let fogBlurScene = null;

  function ensureResources() {
    if (sceneRT) return;

    depthTex = new THREE.DepthTexture(drawW, drawH, THREE.UnsignedIntType);
    depthTex.format = THREE.DepthFormat;
    depthTex.minFilter = THREE.NearestFilter;
    depthTex.magFilter = THREE.NearestFilter;

    sceneRT = new THREE.WebGLRenderTarget(drawW, drawH, {
      type: rtType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      samples: msaaSamples,
      resolveDepthBuffer: true,
      depthTexture: depthTex,
    });

    // Fullscreen triangle avoids the diagonal quad seam
    triGeo = new THREE.BufferGeometry();
    triGeo.setAttribute(
      'position',
      new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3)
    );
    triGeo.setAttribute(
      'uv',
      new THREE.BufferAttribute(new Float32Array([0, 0, 2, 0, 0, 2]), 2)
    );
    orthoCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const numTaps = isMobile ? 14 : 24;
    dofMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: buildDofFragment(numTaps),
      uniforms: {
        tDiffuse: { value: sceneRT.texture },
        tDepth: { value: depthTex },
        uMaxBlurUv: { value: new THREE.Vector2(0.005, 0.007) },
        uCameraNear: { value: 0.5 },
        uCameraFar: { value: 4000.0 },
        uFocusDist: { value: 12.0 },
        uFocusRange: { value: 0.78 },
        uStrength: { value: 0.0 },
      },
      depthTest: false,
      depthWrite: false,
      toneMapped: true,
    });

    dofScene = new THREE.Scene();
    dofScene.add(new THREE.Mesh(triGeo, dofMat));
  }

  function ensureFogBlurResources() {
    ensureResources();
    if (fogBlurScene) return;

    const fogTaps = isMobile ? 5 : 8;
    fogBlurMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: buildFogBlurFragment(fogTaps),
      uniforms: {
        tDiffuse: { value: sceneRT.texture },
        tDepth: { value: depthTex },
        uMaxBlurUv: { value: new THREE.Vector2(0.003, 0.004) },
        uCameraNear: { value: 0.5 },
        uCameraFar: { value: 4000.0 },
        uFogBlurNear: { value: 4.0 },
        uFogBlurFar: { value: 45.0 },
        uFogBlurStrength: { value: 0.0 },
      },
      depthTest: false,
      depthWrite: false,
      toneMapped: true,
    });

    fogBlurScene = new THREE.Scene();
    fogBlurScene.add(new THREE.Mesh(triGeo, fogBlurMat));
  }

  let strength = 0.0;
  let fogStrength = 0.0;
  let smoothedFocusDist = 12.0;
  let lastActive = false;
  let lastMaxBlurPx = 0.0;

  function setSize(cssW, cssH) {
    const dpr = renderer.getPixelRatio();
    drawW = Math.max(1, Math.round(cssW * dpr));
    drawH = Math.max(1, Math.round(cssH * dpr));
    if (sceneRT) {
      sceneRT.setSize(drawW, drawH);
    }
  }

  function render(
    scene,
    camera,
    {
      active = false,
      focusDist = 12.0,
      isDog = false,
      fogBlur = 0.0,
      fogBlurNear = 4.0,
      fogBlurFar = 45.0,
      dt = 0.016,
    } = {}
  ) {
    lastActive = Boolean(active);
    const targetStrength = lastActive ? 1.0 : 0.0;
    const prevStrength = strength;
    strength += (targetStrength - strength) * Math.min(1.0, dt * 4.2);
    if (!lastActive && strength < 0.002) {
      strength = 0.0;
    }

    const targetFog = THREE.MathUtils.clamp(fogBlur, 0.0, 1.0);
    fogStrength += (targetFog - fogStrength) * Math.min(1.0, dt * 4.2);
    if (targetFog <= 0.001 && fogStrength < 0.002) {
      fogStrength = 0.0;
    }

    if (lastActive) {
      if (prevStrength <= 0.001) {
        smoothedFocusDist = focusDist;
      } else {
        smoothedFocusDist += (focusDist - smoothedFocusDist) * Math.min(1.0, dt * 14.0);
      }
    }

    if (strength <= 0.001 && fogStrength <= 0.001) {
      lastMaxBlurPx = 0.0;
      renderer.render(scene, camera);
      return;
    }

    if (strength <= 0.001) {
      ensureFogBlurResources();
      const maxBlurPx = (drawH / 800.0) * (isMobile ? 2.8 : 3.8);
      lastMaxBlurPx = maxBlurPx * fogStrength;

      fogBlurMat.uniforms.uCameraNear.value = camera.near;
      fogBlurMat.uniforms.uCameraFar.value = camera.far;
      fogBlurMat.uniforms.uFogBlurNear.value = Math.max(0.5, fogBlurNear);
      fogBlurMat.uniforms.uFogBlurFar.value = Math.max(fogBlurNear + 1.0, fogBlurFar);
      fogBlurMat.uniforms.uMaxBlurUv.value.set(maxBlurPx / drawW, maxBlurPx / drawH);
      fogBlurMat.uniforms.uFogBlurStrength.value = fogStrength;

      const prevTarget = renderer.getRenderTarget();
      try {
        renderer.setRenderTarget(sceneRT);
        renderer.clear(true, true, false);
        renderer.render(scene, camera);

        renderer.setRenderTarget(prevTarget);
        renderer.render(fogBlurScene, orthoCam);
      } finally {
        if (renderer.getRenderTarget() !== prevTarget) {
          renderer.setRenderTarget(prevTarget);
        }
      }
      return;
    }

    ensureResources();

    const focusRange = isDog ? 0.64 : 0.78;
    const maxBlurPx = (drawH / 800.0) * (isMobile ? 4.8 : 6.2) * strength;
    lastMaxBlurPx = maxBlurPx;

    dofMat.uniforms.uCameraNear.value = camera.near;
    dofMat.uniforms.uCameraFar.value = camera.far;
    dofMat.uniforms.uFocusDist.value = Math.max(0.5, smoothedFocusDist);
    dofMat.uniforms.uFocusRange.value = focusRange;
    dofMat.uniforms.uMaxBlurUv.value.set(maxBlurPx / drawW, maxBlurPx / drawH);
    dofMat.uniforms.uStrength.value = strength;

    const prevTarget = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(sceneRT);
      renderer.clear(true, true, false);
      renderer.render(scene, camera);

      renderer.setRenderTarget(prevTarget);
      renderer.render(dofScene, orthoCam);
    } finally {
      if (renderer.getRenderTarget() !== prevTarget) {
        renderer.setRenderTarget(prevTarget);
      }
    }
  }

  function getState() {
    return {
      active: lastActive,
      strength: Number(strength.toFixed(3)),
      fogBlurStrength: Number(fogStrength.toFixed(3)),
      focusDist: Number(smoothedFocusDist.toFixed(2)),
      maxBlurPx: Number(lastMaxBlurPx.toFixed(2)),
    };
  }

  return {
    setSize,
    render,
    getState,
  };
}
