import * as THREE from 'three';

const SKIRT_DROP_U = 0.45;
const LOD_ENTER_HIGH_U = 105;
const LOD_EXIT_HIGH_U = 125;

function computeEvenStops(totalCells, nChunks) {
  const rawStep = Math.ceil(totalCells / nChunks);
  const evenStep = rawStep + (rawStep & 1);
  const stops = [0];
  for (let i = 1; i < nChunks; i++) {
    const v = Math.min(totalCells, i * evenStep);
    if (v > stops[stops.length - 1]) stops.push(v);
  }
  if (stops[stops.length - 1] !== totalCells) {
    stops.push(totalCells);
  }
  return stops;
}

function appendPerimeterSkirt({
  positions,
  uvs,
  normals,
  blends,
  baseVertCount,
  edgeTopIndices,
  indices,
  idxCursor,
}) {
  // Append duplicated dropped vertices for each perimeter loop edge, skipping duplicated corner work cleanly
  const nPerimeter = edgeTopIndices.length;
  let vCursor = baseVertCount;
  for (let k = 0; k < nPerimeter; k++) {
    const src = edgeTopIndices[k];
    positions[vCursor * 3 + 0] = positions[src * 3 + 0];
    positions[vCursor * 3 + 1] = positions[src * 3 + 1] - SKIRT_DROP_U;
    positions[vCursor * 3 + 2] = positions[src * 3 + 2];
    uvs[vCursor * 2 + 0] = uvs[src * 2 + 0];
    uvs[vCursor * 2 + 1] = uvs[src * 2 + 1];
    normals[vCursor * 3 + 0] = normals[src * 3 + 0];
    normals[vCursor * 3 + 1] = normals[src * 3 + 1];
    normals[vCursor * 3 + 2] = normals[src * 3 + 2];
    blends[vCursor] = blends[src];
    vCursor++;
  }

  for (let k = 0; k < nPerimeter; k++) {
    const kNext = (k + 1) % nPerimeter;
    const t0 = edgeTopIndices[k];
    const t1 = edgeTopIndices[kNext];
    const b0 = baseVertCount + k;
    const b1 = baseVertCount + kNext;
    indices[idxCursor++] = t0;
    indices[idxCursor++] = t1;
    indices[idxCursor++] = b0;
    indices[idxCursor++] = t1;
    indices[idxCursor++] = b1;
    indices[idxCursor++] = b0;
  }
  return idxCursor;
}

function buildLowChunkGeometry({
  mr0,
  mr1,
  mc0,
  mc1,
  nCellRows,
  nCellCols,
  widthU,
  heightU,
  rows,
  cols,
  meshStep,
  terrainHiY,
  springCarve,
  boundsOut,
}) {
  // Build sample row & col lists at step=2, always landing cleanly on mr1/mc1
  const rSamples = [];
  for (let mr = mr0; mr < mr1; mr += 2) rSamples.push(mr);
  rSamples.push(mr1);

  const cSamples = [];
  for (let mc = mc0; mc < mc1; mc += 2) cSamples.push(mc);
  cSamples.push(mc1);

  const lRows = rSamples.length;
  const lCols = cSamples.length;
  const baseV = lRows * lCols;
  const perimCount = 2 * (lRows - 1) + 2 * (lCols - 1);
  const vCount = baseV + perimCount;
  const triCount = (lRows - 1) * (lCols - 1) * 2 + perimCount * 2;

  const vPos = new Float32Array(vCount * 3);
  const vUv = new Float32Array(vCount * 2);
  const vNorm = new Float32Array(vCount * 3);
  const vBlend = new Float32Array(vCount);
  const indices = vCount <= 65535 ? new Uint16Array(triCount * 3) : new Uint32Array(triCount * 3);

  const cellSpanX = widthU / nCellCols;
  const normEpsU = cellSpanX * 1.1;

  for (let lr = 0; lr < lRows; lr++) {
    const mr = rSamples[lr];
    const zU = (mr / nCellRows - 0.5) * heightU;
    const vTex = 0.5 - zU / heightU;
    const sr = Math.min(rows - 1, mr * meshStep);

    for (let lc = 0; lc < lCols; lc++) {
      const mc = cSamples[lc];
      const xU = (mc / nCellCols - 0.5) * widthU;
      const uTex = xU / widthU + 0.5;
      const sc = Math.min(cols - 1, mc * meshStep);

      let y = terrainHiY[sr * cols + sc];
      let wBlend = 0;
      let nx = 0;
      let ny = 1;
      let nz = 0;

      if (springCarve && springCarve.swappedCount > 0) {
        const b = springCarve.boundaryBlendAt(mc, mr);
        if (b > 0.0001) {
          wBlend = b;
          y = springCarve.evalContinuousY(xU, zU);
          const yL = springCarve.evalContinuousY(xU - normEpsU, zU);
          const yR = springCarve.evalContinuousY(xU + normEpsU, zU);
          const yU = springCarve.evalContinuousY(xU, zU - normEpsU);
          const yD = springCarve.evalContinuousY(xU, zU + normEpsU);
          nx = yL - yR;
          ny = 2 * normEpsU;
          nz = yU - yD;
          const invL = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
          nx *= invL;
          ny *= invL;
          nz *= invL;
        }
      }

      const vi = lr * lCols + lc;
      vPos[vi * 3 + 0] = xU;
      vPos[vi * 3 + 1] = y;
      vPos[vi * 3 + 2] = zU;
      vUv[vi * 2 + 0] = uTex;
      vUv[vi * 2 + 1] = vTex;
      vNorm[vi * 3 + 0] = nx;
      vNorm[vi * 3 + 1] = ny;
      vNorm[vi * 3 + 2] = nz;
      vBlend[vi] = wBlend;

      boundsOut.min.x = Math.min(boundsOut.min.x, xU);
      boundsOut.min.y = Math.min(boundsOut.min.y, y);
      boundsOut.min.z = Math.min(boundsOut.min.z, zU);
      boundsOut.max.x = Math.max(boundsOut.max.x, xU);
      boundsOut.max.y = Math.max(boundsOut.max.y, y);
      boundsOut.max.z = Math.max(boundsOut.max.z, zU);
    }
  }

  let iPtr = 0;
  for (let lr = 0; lr < lRows - 1; lr++) {
    for (let lc = 0; lc < lCols - 1; lc++) {
      const a = lr * lCols + lc;
      const b = (lr + 1) * lCols + lc;
      const c = (lr + 1) * lCols + (lc + 1);
      const d = lr * lCols + (lc + 1);
      indices[iPtr++] = a;
      indices[iPtr++] = b;
      indices[iPtr++] = d;
      indices[iPtr++] = b;
      indices[iPtr++] = c;
      indices[iPtr++] = d;
    }
  }

  // CCW perimeter loop (top -> right -> bottom -> left) so skirts face outward
  const edgeTop = [];
  for (let lc = 0; lc < lCols - 1; lc++) edgeTop.push(lc);
  for (let lr = 0; lr < lRows - 1; lr++) edgeTop.push(lr * lCols + (lCols - 1));
  for (let lc = lCols - 1; lc > 0; lc--) edgeTop.push((lRows - 1) * lCols + lc);
  for (let lr = lRows - 1; lr > 0; lr--) edgeTop.push(lr * lCols);

  appendPerimeterSkirt({
    positions: vPos,
    uvs: vUv,
    normals: vNorm,
    blends: vBlend,
    baseVertCount: baseV,
    edgeTopIndices: edgeTop,
    indices,
    idxCursor: iPtr,
  });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(vPos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(vUv, 2));
  geo.setAttribute('normal', new THREE.BufferAttribute(vNorm, 3));
  geo.setAttribute('aValleyBlend', new THREE.BufferAttribute(vBlend, 1));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return { geo, triCount };
}

function buildHighChunkGeometry({
  mr0,
  mr1,
  mc0,
  mc1,
  nCellRows,
  nCellCols,
  widthU,
  heightU,
  rows,
  cols,
  meshStep,
  terrainHiY,
  springCarve,
  boundsOut,
}) {
  const vSub = springCarve && springCarve.swappedCount > 0 ? springCarve.vSub : 1;
  const fRows = (mr1 - mr0) * vSub + 1;
  const fCols = (mc1 - mc0) * vSub + 1;
  const needed = new Uint8Array(fRows * fCols);

  let surfaceTris = 0;
  for (let mr = mr0; mr < mr1; mr++) {
    for (let mc = mc0; mc < mc1; mc++) {
      const frB = (mr - mr0) * vSub;
      const fcB = (mc - mc0) * vSub;
      const swapped = vSub > 1 && springCarve.isSwappedCell(mr, mc);
      if (swapped) {
        surfaceTris += vSub * vSub * 2;
        for (let sr = 0; sr <= vSub; sr++) {
          const rOff = (frB + sr) * fCols + fcB;
          for (let sc = 0; sc <= vSub; sc++) needed[rOff + sc] = 1;
        }
      } else {
        surfaceTris += 2;
        needed[frB * fCols + fcB] = 1;
        needed[frB * fCols + fcB + vSub] = 1;
        needed[(frB + vSub) * fCols + fcB] = 1;
        needed[(frB + vSub) * fCols + fcB + vSub] = 1;
      }
    }
  }

  const vertMap = new Int32Array(fRows * fCols).fill(-1);
  let baseV = 0;
  for (let i = 0; i < needed.length; i++) {
    if (needed[i]) vertMap[i] = baseV++;
  }

  // Collect exact ordered perimeter vertex indices along outer edges (including subdivided edge verts where swapped)
  const edgeTop = [];
  for (let fc = 0; fc < fCols - 1; fc++) {
    const v = vertMap[fc];
    if (v >= 0) edgeTop.push(v);
  }
  for (let fr = 0; fr < fRows - 1; fr++) {
    const v = vertMap[fr * fCols + (fCols - 1)];
    if (v >= 0) edgeTop.push(v);
  }
  for (let fc = fCols - 1; fc > 0; fc--) {
    const v = vertMap[(fRows - 1) * fCols + fc];
    if (v >= 0) edgeTop.push(v);
  }
  for (let fr = fRows - 1; fr > 0; fr--) {
    const v = vertMap[fr * fCols];
    if (v >= 0) edgeTop.push(v);
  }

  const perimCount = edgeTop.length;
  const vCount = baseV + perimCount;
  const triCount = surfaceTris + perimCount * 2;

  const vPos = new Float32Array(vCount * 3);
  const vUv = new Float32Array(vCount * 2);
  const vNorm = new Float32Array(vCount * 3);
  const vBlend = new Float32Array(vCount);
  const indices = vCount <= 65535 ? new Uint16Array(triCount * 3) : new Uint32Array(triCount * 3);

  const cellSpanX = widthU / nCellCols;
  const normEpsU = (cellSpanX / vSub) * 0.85;
  const tC = 1.0 / vSub;

  const getCoarseY = (mr, mc) => {
    const sr = Math.min(rows - 1, Math.max(0, mr) * meshStep);
    const sc = Math.min(cols - 1, Math.max(0, mc) * meshStep);
    return terrainHiY[sr * cols + sc];
  };

  for (let fr = 0; fr < fRows; fr++) {
    const mrF = mr0 + fr / vSub;
    const zU = (mrF / nCellRows - 0.5) * heightU;
    const vTex = 0.5 - zU / heightU;
    const onHoriz = fr % vSub === 0;
    const mrEdge = mr0 + Math.floor(fr / vSub);

    for (let fc = 0; fc < fCols; fc++) {
      const fIdx = fr * fCols + fc;
      const vIdx = vertMap[fIdx];
      if (vIdx < 0) continue;

      const mcF = mc0 + fc / vSub;
      const xU = (mcF / nCellCols - 0.5) * widthU;
      const uTex = xU / widthU + 0.5;
      const onVert = fc % vSub === 0;
      const mcEdge = mc0 + Math.floor(fc / vSub);

      let y;
      let wBlend = 0;

      if (!springCarve || springCarve.swappedCount === 0) {
        y = getCoarseY(mrEdge, mcEdge);
      } else if (onHoriz && onVert) {
        const allFour =
          springCarve.isSwappedCell(mrEdge - 1, mcEdge - 1) &&
          springCarve.isSwappedCell(mrEdge - 1, mcEdge) &&
          springCarve.isSwappedCell(mrEdge, mcEdge - 1) &&
          springCarve.isSwappedCell(mrEdge, mcEdge);
        if (!allFour) {
          y = getCoarseY(mrEdge, mcEdge);
          wBlend = 0;
        } else {
          wBlend = springCarve.boundaryBlendAt(mcF, mrF);
          y = springCarve.evalContinuousY(xU, zU);
        }
      } else if (onHoriz && springCarve.isSwappedCell(mrEdge - 1, mcEdge) !== springCarve.isSwappedCell(mrEdge, mcEdge)) {
        const fracC = (fc % vSub) * tC;
        y = getCoarseY(mrEdge, mcEdge) * (1 - fracC) + getCoarseY(mrEdge, mcEdge + 1) * fracC;
        wBlend = 0;
      } else if (onVert && springCarve.isSwappedCell(mrEdge, mcEdge - 1) !== springCarve.isSwappedCell(mrEdge, mcEdge)) {
        const fracR = (fr % vSub) * tC;
        y = getCoarseY(mrEdge, mcEdge) * (1 - fracR) + getCoarseY(mrEdge + 1, mcEdge) * fracR;
        wBlend = 0;
      } else {
        wBlend = springCarve.boundaryBlendAt(mcF, mrF);
        y = springCarve.evalContinuousY(xU, zU);
      }

      vPos[vIdx * 3 + 0] = xU;
      vPos[vIdx * 3 + 1] = y;
      vPos[vIdx * 3 + 2] = zU;
      vUv[vIdx * 2 + 0] = uTex;
      vUv[vIdx * 2 + 1] = vTex;
      vBlend[vIdx] = wBlend;

      if (wBlend > 0.0001) {
        const yL = springCarve.evalContinuousY(xU - normEpsU, zU);
        const yR = springCarve.evalContinuousY(xU + normEpsU, zU);
        const yU = springCarve.evalContinuousY(xU, zU - normEpsU);
        const yD = springCarve.evalContinuousY(xU, zU + normEpsU);
        const nx = yL - yR;
        const ny = 2 * normEpsU;
        const nz = yU - yD;
        const invL = 1.0 / Math.sqrt(nx * nx + ny * ny + nz * nz);
        vNorm[vIdx * 3 + 0] = nx * invL;
        vNorm[vIdx * 3 + 1] = ny * invL;
        vNorm[vIdx * 3 + 2] = nz * invL;
      } else {
        vNorm[vIdx * 3 + 1] = 1.0;
      }

      boundsOut.min.x = Math.min(boundsOut.min.x, xU);
      boundsOut.min.y = Math.min(boundsOut.min.y, y);
      boundsOut.min.z = Math.min(boundsOut.min.z, zU);
      boundsOut.max.x = Math.max(boundsOut.max.x, xU);
      boundsOut.max.y = Math.max(boundsOut.max.y, y);
      boundsOut.max.z = Math.max(boundsOut.max.z, zU);
    }
  }

  let iPtr = 0;
  for (let mr = mr0; mr < mr1; mr++) {
    for (let mc = mc0; mc < mc1; mc++) {
      const frB = (mr - mr0) * vSub;
      const fcB = (mc - mc0) * vSub;
      const swapped = vSub > 1 && springCarve.isSwappedCell(mr, mc);
      if (swapped) {
        for (let sr = 0; sr < vSub; sr++) {
          const frA = frB + sr;
          const frB1 = frA + 1;
          for (let sc = 0; sc < vSub; sc++) {
            const fcA = fcB + sc;
            const fcB1 = fcA + 1;
            const a = vertMap[frA * fCols + fcA];
            const b = vertMap[frB1 * fCols + fcA];
            const c = vertMap[frB1 * fCols + fcB1];
            const d = vertMap[frA * fCols + fcB1];
            indices[iPtr++] = a;
            indices[iPtr++] = b;
            indices[iPtr++] = d;
            indices[iPtr++] = b;
            indices[iPtr++] = c;
            indices[iPtr++] = d;
          }
        }
      } else {
        const a = vertMap[frB * fCols + fcB];
        const b = vertMap[(frB + vSub) * fCols + fcB];
        const c = vertMap[(frB + vSub) * fCols + (fcB + vSub)];
        const d = vertMap[frB * fCols + (fcB + vSub)];
        indices[iPtr++] = a;
        indices[iPtr++] = b;
        indices[iPtr++] = d;
        indices[iPtr++] = b;
        indices[iPtr++] = c;
        indices[iPtr++] = d;
      }
    }
  }

  appendPerimeterSkirt({
    positions: vPos,
    uvs: vUv,
    normals: vNorm,
    blends: vBlend,
    baseVertCount: baseV,
    edgeTopIndices: edgeTop,
    indices,
    idxCursor: iPtr,
  });

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(vPos, 3));
  geo.setAttribute('uv', new THREE.BufferAttribute(vUv, 2));
  geo.setAttribute('normal', new THREE.BufferAttribute(vNorm, 3));
  geo.setAttribute('aValleyBlend', new THREE.BufferAttribute(vBlend, 1));
  geo.setIndex(new THREE.BufferAttribute(indices, 1));
  geo.computeBoundingBox();
  geo.computeBoundingSphere();
  return { geo, triCount };
}

/**
 * Builds 6x6 spatially chunked terrain sharing one material, with 2-tier distance LOD
 * (LOD0: full coarse grid + vSub=2 river corridors; LOD1: 2x decimated mesh + river depressions)
 * and downward perimeter skirts to prevent cracks across mixed LOD boundaries.
 */
export function buildChunkedTerrain({
  terrainHiY,
  rows,
  cols,
  mRows,
  mCols,
  meshStep,
  widthU,
  heightU,
  terrMat,
  springCarve = null,
}) {
  const nCellRows = mRows - 1;
  const nCellCols = mCols - 1;
  const rowStops = computeEvenStops(nCellRows, 6);
  const colStops = computeEvenStops(nCellCols, 6);

  const group = new THREE.Group();
  group.name = 'ChunkedTerrain';
  const chunks = [];
  const visibleMeshes = [];
  let highTotalTris = 0;
  let lowTotalTris = 0;

  for (let cr = 0; cr < rowStops.length - 1; cr++) {
    const mr0 = rowStops[cr];
    const mr1 = rowStops[cr + 1];
    for (let cc = 0; cc < colStops.length - 1; cc++) {
      const mc0 = colStops[cc];
      const mc1 = colStops[cc + 1];
      const bounds = new THREE.Box3();
      const { geo: geoHigh, triCount: highTris } = buildHighChunkGeometry({
        mr0,
        mr1,
        mc0,
        mc1,
        nCellRows,
        nCellCols,
        widthU,
        heightU,
        rows,
        cols,
        meshStep,
        terrainHiY,
        springCarve,
        boundsOut: bounds,
      });
      const { geo: geoLow, triCount: lowTris } = buildLowChunkGeometry({
        mr0,
        mr1,
        mc0,
        mc1,
        nCellRows,
        nCellCols,
        widthU,
        heightU,
        rows,
        cols,
        meshStep,
        terrainHiY,
        springCarve,
        boundsOut: bounds,
      });
      highTotalTris += highTris;
      lowTotalTris += lowTris;

      const mesh = new THREE.Mesh(geoLow, terrMat);
      mesh.name = `TerrainChunk_${cr}_${cc}`;
      mesh.receiveShadow = true;
      mesh.frustumCulled = false;
      mesh.renderOrder = -2;
      group.add(mesh);

      const cullBounds = bounds.clone().expandByScalar(1.5);
      chunks.push({
        id: `${cr}_${cc}`,
        mesh,
        geoHigh,
        geoLow,
        isHigh: false,
        bounds,
        cullBounds,
      });
    }
  }

  let highCount = 0;
  let lowCount = chunks.length;

  function updateVisibility(viewCuller, { forceLow = false } = {}) {
    visibleMeshes.length = 0;
    highCount = 0;
    lowCount = 0;

    for (let i = 0; i < chunks.length; i++) {
      const ch = chunks[i];
      const vis = viewCuller.isBoxInVisualView(ch.cullBounds);
      ch.mesh.visible = vis;
      if (!vis) continue;

      if (forceLow) {
        if (ch.isHigh) {
          ch.mesh.geometry = ch.geoLow;
          ch.isHigh = false;
        }
      } else {
        const dist = ch.bounds.distanceToPoint(viewCuller.camPos);
        if (ch.isHigh && dist > LOD_EXIT_HIGH_U) {
          ch.mesh.geometry = ch.geoLow;
          ch.isHigh = false;
        } else if (!ch.isHigh && dist < LOD_ENTER_HIGH_U) {
          ch.mesh.geometry = ch.geoHigh;
          ch.isHigh = true;
        }
      }

      if (ch.isHigh) highCount++;
      else lowCount++;
      visibleMeshes.push(ch.mesh);
    }
  }

  function getVisibleMeshes() {
    return visibleMeshes;
  }

  function getLodStats() {
    return {
      totalChunks: chunks.length,
      visibleChunks: visibleMeshes.length,
      highChunks: highCount,
      lowChunks: lowCount,
    };
  }

  return {
    group,
    chunks,
    updateVisibility,
    getVisibleMeshes,
    getLodStats,
    stats: {
      chunks: chunks.length,
      highTris: highTotalTris,
      lowTris: lowTotalTris,
      swappedCells: springCarve?.swappedCount ?? 0,
      vSub: springCarve?.vSub ?? 1,
      resM: springCarve?.resM ?? null,
    },
  };
}
