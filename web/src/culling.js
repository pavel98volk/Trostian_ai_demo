import * as THREE from 'three';

/**
 * Shared zero-scale transform written once when an instanced entity exits the view frustum
 * so stale matrices never linger as frozen ghosts when the camera pans back.
 */
export const HIDDEN_MATRIX = new THREE.Matrix4().makeScale(0, 0, 0);

/**
 * Reusable widened-frustum + distance culler for simulation subsystems.
 * Uses pre-allocated scratch math objects (zero per-frame heap allocations).
 */
export function createViewCuller({
  fovPaddingDeg = 22,
  trailPaddingDeg = 32,
  forestPaddingDeg = 36,
  forestNearDist = 16,
} = {}) {
  const visualFrustum = new THREE.Frustum();
  const trailFrustum = new THREE.Frustum();
  const forestFrustum = new THREE.Frustum();
  const projMat = new THREE.Matrix4();
  const viewProjMat = new THREE.Matrix4();
  const camPos = new THREE.Vector3();
  const sSphere = new THREE.Sphere();

  const stats = {
    skiersVisible: 0,
    skiersCulled: 0,
    skiersTrailOnly: 0,
    carriersVisible: 0,
    carriersCulled: 0,
    wheelsVisible: 0,
    wheelsCulled: 0,
    treeChunksVisible: 0,
    treeChunksCulled: 0,
    treesVisible: 0,
    treesCulled: 0,
  };

  /**
   * Recomputes widened visual, trail, and shadow-aware forest frustums from the active
   * PerspectiveCamera and resets per-frame culling telemetry.
   */
  function updateFromCamera(camera) {
    camera.updateMatrixWorld();
    camera.matrixWorldInverse.copy(camera.matrixWorld).invert();
    camPos.setFromMatrixPosition(camera.matrixWorld);

    const buildWithFov = (extraDeg, maxFov, targetFrustum) => {
      const fovDeg = Math.min(maxFov, camera.fov + extraDeg);
      const top = (camera.near * Math.tan(THREE.MathUtils.degToRad(0.5 * fovDeg))) / camera.zoom;
      const height = 2 * top;
      const width = camera.aspect * height;
      const left = -0.5 * width;
      projMat.makePerspective(left, left + width, top, top - height, camera.near, camera.far);
      viewProjMat.multiplyMatrices(projMat, camera.matrixWorldInverse);
      targetFrustum.setFromProjectionMatrix(viewProjMat);
    };

    buildWithFov(fovPaddingDeg, 135, visualFrustum);
    buildWithFov(trailPaddingDeg, 145, trailFrustum);
    buildWithFov(forestPaddingDeg, 162, forestFrustum);

    stats.skiersVisible = 0;
    stats.skiersCulled = 0;
    stats.skiersTrailOnly = 0;
    stats.carriersVisible = 0;
    stats.carriersCulled = 0;
    stats.wheelsVisible = 0;
    stats.wheelsCulled = 0;
    stats.treeChunksVisible = 0;
    stats.treeChunksCulled = 0;
    stats.treesVisible = 0;
    stats.treesCulled = 0;
  }

  function isInVisualView(pos, radius = 0.6) {
    sSphere.set(pos, radius);
    return visualFrustum.intersectsSphere(sSphere);
  }

  function isInTrailView(pos, radius = 1.2) {
    sSphere.set(pos, radius);
    return trailFrustum.intersectsSphere(sSphere);
  }

  function isBoxInVisualView(box3) {
    return visualFrustum.intersectsBox(box3);
  }

  function isBoxInForestView(box3) {
    return forestFrustum.intersectsBox(box3) || box3.distanceToPoint(camPos) <= forestNearDist;
  }

  function isInForestView(pos, radius = 1.4) {
    sSphere.set(pos, radius);
    return forestFrustum.intersectsSphere(sSphere) || isWithinDist(pos, forestNearDist + radius);
  }

  function isWithinDist(pos, maxDist) {
    const dx = pos.x - camPos.x;
    const dy = pos.y - camPos.y;
    const dz = pos.z - camPos.z;
    return dx * dx + dy * dy + dz * dz <= maxDist * maxDist;
  }

  function getStats() {
    return { ...stats };
  }

  return {
    camPos,
    stats,
    updateFromCamera,
    isInVisualView,
    isInTrailView,
    isBoxInVisualView,
    isBoxInForestView,
    isInForestView,
    isWithinDist,
    getStats,
  };
}
