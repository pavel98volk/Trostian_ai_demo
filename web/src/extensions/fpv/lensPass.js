import * as THREE from 'three';

const FULLSCREEN_VERT = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position.xy, 0.0, 1.0);
  }
`;

const LENS_FRAG = /* glsl */ `
  uniform sampler2D tDiffuse;
  uniform float uAspect;
  uniform float uDistortion;
  uniform float uChroma;
  varying vec2 vUv;

  void main() {
    vec2 c = vUv - 0.5;
    vec2 asp = vec2(c.x * uAspect, c.y);
    float r2 = dot(asp, asp);

    // Corner-safe auto-zoom accounting for both barrel distortion and lateral CA
    float r2Corner = 0.25 * (uAspect * uAspect + 1.0);
    float zoom = 1.0 / (1.0 + (uDistortion + uChroma) * r2Corner);

    // 5-inch action-cam barrel (fisheye) distortion
    vec2 uvG = c * (1.0 + uDistortion * r2) * zoom + 0.5;

    // Subtle radial lateral chromatic aberration: 0 at center, mild RGB split near corners
    vec2 caOff = c * (uChroma * r2);
    vec2 uvR = clamp(uvG + caOff, vec2(0.001), vec2(0.999));
    uvG = clamp(uvG, vec2(0.001), vec2(0.999));
    vec2 uvB = clamp(uvG - caOff, vec2(0.001), vec2(0.999));

    vec3 col = vec3(
      texture2D(tDiffuse, uvR).r,
      texture2D(tDiffuse, uvG).g,
      texture2D(tDiffuse, uvB).b
    );

    // Subtle 5-inch optical corner vignette (~11%)
    col *= 1.0 - 0.11 * smoothstep(0.22, 1.35, r2);

    gl_FragColor = vec4(col, 1.0);
    #include <tonemapping_fragment>
    #include <colorspace_fragment>
  }
`;

const BASE_CHROMA = 0.0085;
const IMPACT_CHROMA_BOOST = 0.016;
const DISABLE_DOF_OPTS = { disableDof: true };

/**
 * Lightweight extension-only 5-inch FPV lens post-pass (3 texture taps):
 * barrel curvature (fisheye), edge-weighted chromatic aberration, impact RGB split,
 * and subtle corner vignette. Zero GPU/VRAM cost when disabled.
 */
export function createFpvLensPass({ renderer, isMobile = false }) {
  const sizeVec = new THREE.Vector2();
  renderer.getDrawingBufferSize(sizeVec);
  let drawW = Math.max(1, sizeVec.x);
  let drawH = Math.max(1, sizeVec.y);

  let lensRT = null;
  let triGeo = null;
  let orthoCam = null;
  let lensMat = null;
  let lensScene = null;

  function ensureResources() {
    if (lensRT) return;
    lensRT = new THREE.WebGLRenderTarget(drawW, drawH, {
      type: THREE.HalfFloatType,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      depthBuffer: true,
      stencilBuffer: false,
      samples: isMobile ? 0 : 2,
    });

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

    lensMat = new THREE.ShaderMaterial({
      vertexShader: FULLSCREEN_VERT,
      fragmentShader: LENS_FRAG,
      uniforms: {
        tDiffuse: { value: lensRT.texture },
        uAspect: { value: 16 / 9 },
        uDistortion: { value: 0.38 },
        uChroma: { value: BASE_CHROMA },
      },
      depthTest: false,
      depthWrite: false,
      toneMapped: true,
    });

    lensScene = new THREE.Scene();
    lensScene.add(new THREE.Mesh(triGeo, lensMat));
  }

  function releaseTarget() {
    if (lensRT) {
      lensRT.dispose();
      lensRT = null;
    }
    if (triGeo) {
      triGeo.dispose();
      triGeo = null;
    }
    if (lensMat) {
      lensMat.dispose();
      lensMat = null;
    }
    lensScene = null;
    orthoCam = null;
  }

  function resize() {
    renderer.getDrawingBufferSize(sizeVec);
    drawW = Math.max(1, sizeVec.x);
    drawH = Math.max(1, sizeVec.y);
    if (lensRT) {
      lensRT.setSize(drawW, drawH);
    }
  }

  function render(defaultRender, enabled = true, aspect = 16 / 9, impactBoost = 0) {
    if (!enabled) {
      if (lensRT) releaseTarget();
      defaultRender(DISABLE_DOF_OPTS);
      return;
    }

    ensureResources();
    lensMat.uniforms.uAspect.value = Number.isFinite(aspect) && aspect > 0.2 ? aspect : 16 / 9;
    lensMat.uniforms.uChroma.value =
      BASE_CHROMA + Math.max(0, Math.min(1, impactBoost)) * IMPACT_CHROMA_BOOST;

    const prevTarget = renderer.getRenderTarget();
    try {
      renderer.setRenderTarget(lensRT);
      renderer.clear(true, true, false);
      defaultRender(DISABLE_DOF_OPTS);

      renderer.setRenderTarget(prevTarget);
      renderer.render(lensScene, orthoCam);
    } finally {
      if (renderer.getRenderTarget() !== prevTarget) {
        renderer.setRenderTarget(prevTarget);
      }
    }
  }

  function dispose() {
    releaseTarget();
  }

  return {
    resize,
    render,
    dispose,
  };
}
