import * as THREE from 'three';

const METRIC_KEYS = [
  'cullForest',
  'lifts',
  'skiers',
  'dogTrailsSpray',
  'landmarks',
  'streamsWater',
  'atmosphere',
  'controls',
  'mapOverlay',
  'shadowUpdate',
  'renderCpu',
  'totalCpu',
  'frameInterval',
  'gpuMs',
];

function summarize(ring, count) {
  const n = Math.min(count, ring.length);
  if (n === 0) return { avg: 0, med: 0, p95: 0, n: 0 };
  const tmp = new Float64Array(n);
  let sum = 0;
  for (let i = 0; i < n; i++) {
    const v = ring[i];
    tmp[i] = v;
    sum += v;
  }
  tmp.sort();
  const med = tmp[Math.floor(n * 0.5)];
  const p95 = tmp[Math.min(n - 1, Math.floor(n * 0.95))];
  return {
    avg: Number((sum / n).toFixed(3)),
    med: Number(med.toFixed(3)),
    p95: Number(p95.toFixed(3)),
    n,
  };
}

/**
 * Zero-allocation runtime profiler measuring per-subsystem CPU times (performance.now)
 * and GPU frame times (EXT_disjoint_timer_query_webgl2) into fixed Float64Array rings.
 */
export function createPerfProfiler(renderer, { windowSize = 240 } = {}) {
  const rings = {};
  const counts = {};
  const cursors = {};
  for (const k of METRIC_KEYS) {
    rings[k] = new Float64Array(windowSize);
    counts[k] = 0;
    cursors[k] = 0;
  }

  const gl = renderer.getContext();
  const isWebGL2 = Boolean(renderer.capabilities?.isWebGL2);
  const timerExt = isWebGL2 ? gl.getExtension('EXT_disjoint_timer_query_webgl2') : null;
  const debugExt = gl.getExtension('WEBGL_debug_renderer_info');
  const glRenderer = debugExt
    ? gl.getParameter(debugExt.UNMASKED_RENDERER_WEBGL)
    : gl.getParameter(gl.RENDERER);

  // Pre-allocated ring of in-flight WebGL2 timer queries (avoid per-frame object allocs)
  const MAX_INFLIGHT = 16;
  const inflightQueries = new Array(MAX_INFLIGHT).fill(null);
  let qHead = 0;
  let qTail = 0;
  let qCount = 0;
  let activeQuery = null;
  let gpuDisjointCount = 0;

  const drawSize = new THREE.Vector2();

  function record(key, ms) {
    const ring = rings[key];
    ring[cursors[key]] = ms;
    cursors[key] = (cursors[key] + 1) % windowSize;
    if (counts[key] < windowSize) counts[key]++;
  }

  function pollGpuQueries() {
    if (!timerExt) return;
    if (gl.getParameter(timerExt.GPU_DISJOINT_EXT)) {
      gpuDisjointCount++;
      while (qCount > 0) {
        const q = inflightQueries[qHead];
        inflightQueries[qHead] = null;
        if (q) gl.deleteQuery(q);
        qHead = (qHead + 1) % MAX_INFLIGHT;
        qCount--;
      }
      return;
    }
    while (qCount > 0) {
      const q = inflightQueries[qHead];
      if (!q || !gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) break;
      const ns = gl.getQueryParameter(q, gl.QUERY_RESULT);
      gl.deleteQuery(q);
      inflightQueries[qHead] = null;
      qHead = (qHead + 1) % MAX_INFLIGHT;
      qCount--;
      record('gpuMs', ns * 1e-6);
    }
  }

  function beginGpuFrame() {
    pollGpuQueries();
    if (!timerExt || qCount >= MAX_INFLIGHT - 1) return;
    const q = gl.createQuery();
    if (!q) return;
    gl.beginQuery(timerExt.TIME_ELAPSED_EXT, q);
    activeQuery = q;
  }

  function endGpuFrame() {
    if (!timerExt || !activeQuery) return;
    gl.endQuery(timerExt.TIME_ELAPSED_EXT);
    inflightQueries[qTail] = activeQuery;
    qTail = (qTail + 1) % MAX_INFLIGHT;
    qCount++;
    activeQuery = null;
  }

  function reset() {
    for (const k of METRIC_KEYS) {
      counts[k] = 0;
      cursors[k] = 0;
    }
    gpuDisjointCount = 0;
  }

  function snapshot({ riversMode, mapMode, valleyStats, terrainLod, treeLod, cullingStats }) {
    pollGpuQueries();
    renderer.getDrawingBufferSize(drawSize);
    const metrics = {};
    for (const k of METRIC_KEYS) {
      metrics[k] = summarize(rings[k], counts[k]);
    }
    const cpuMed = metrics.totalCpu.med || 0;
    const gpuMed = metrics.gpuMs.med || 0;
    const bottleneckMed = Math.max(cpuMed, gpuMed, 0.001);
    const intervalMed = metrics.frameInterval.med || 0;
    return {
      glRenderer,
      hasTimerQuery: Boolean(timerExt),
      gpuDisjointCount,
      pixelRatio: renderer.getPixelRatio(),
      drawingBuffer: [drawSize.x, drawSize.y],
      riversMode,
      mapMode,
      valleyStats: valleyStats || null,
      terrainLod: terrainLod || null,
      treeLod: treeLod || null,
      cullingStats: cullingStats || null,
      renderInfo: {
        calls: renderer.info.render.calls,
        triangles: renderer.info.render.triangles,
        geometries: renderer.info.memory.geometries,
        textures: renderer.info.memory.textures,
        programs: renderer.info.programs ? renderer.info.programs.length : null,
      },
      impliedFps: Number((1000 / bottleneckMed).toFixed(1)),
      measuredDisplayFps: intervalMed > 0 ? Number((1000 / intervalMed).toFixed(1)) : 0,
      metrics,
    };
  }

  return {
    record,
    beginGpuFrame,
    endGpuFrame,
    reset,
    snapshot,
  };
}
