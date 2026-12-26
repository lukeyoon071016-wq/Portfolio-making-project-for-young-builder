// m04-point-cloud.js — M04: 두 투영을 동시에 만족하는 고정 점 조각 P = (u, y, -v)
import { Y_LIMIT, mulberry32 } from './math.js';
import { buildNeumannRing } from './m02-neumann.js';
import { buildHalForgeDiagram } from './m03-hal-forge.js';

function sampleSegmentsByHeight(segments, targetTotal, bins, rng) {
  const weighted = segments.map((s) => {
    const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1);
    return { ...s, score: len * (s.weight || 1.0) };
  });
  const totalScore = weighted.reduce((acc, s) => acc + s.score, 0);
  const buckets = Array.from({ length: bins }, () => []);

  for (const s of weighted) {
    const count = Math.max(2, Math.round((s.score / totalScore) * targetTotal));
    for (let i = 0; i < count; i++) {
      const f = (i + rng()) / count;
      const x = s.x1 + (s.x2 - s.x1) * f;
      const y = s.y1 + (s.y2 - s.y1) * f;
      const normY = (y + Y_LIMIT) / (2 * Y_LIMIT);
      const b = Math.max(0, Math.min(bins - 1, Math.floor(normY * bins)));
      buckets[b].push({ coord: x, y, group: s.group });
    }
  }
  return buckets;
}

export function buildDualPointCloud({
  pointCount = 12000,
  bins = 200,
  seed = 20260710,
  ring = null,
  diagram = null
} = {}) {
  const rng = mulberry32(seed);
  const ringData = ring || buildNeumannRing(64, 28);
  const diagData = diagram || buildHalForgeDiagram();

  const uBuckets = sampleSegmentsByHeight(ringData.segments, pointCount * 1.35, bins, rng);
  const vBuckets = sampleSegmentsByHeight(diagData.segments, pointCount * 1.35, bins, rng);

  const fillEmpty = (buckets) => {
    for (let b = 0; b < bins; b++) {
      if (buckets[b].length > 0) continue;
      for (let d = 1; d < bins; d++) {
        if (b - d >= 0 && buckets[b - d].length > 0) {
          buckets[b] = buckets[b - d];
          break;
        }
        if (b + d < bins && buckets[b + d].length > 0) {
          buckets[b] = buckets[b + d];
          break;
        }
      }
    }
  };
  fillEmpty(uBuckets);
  fillEmpty(vBuckets);

  const rawWeights = [];
  let weightSum = 0;
  for (let b = 0; b < bins; b++) {
    const w = Math.max(uBuckets[b].length, vBuckets[b].length, 4);
    rawWeights.push(w);
    weightSum += w;
  }

  const positions = [];
  const roles = [];
  const layerIds = [];

  const LAYER_COUNT = 4;

  for (let b = 0; b < bins; b++) {
    const n = Math.max(4, Math.round((rawWeights[b] / weightSum) * pointCount));
    const uSrc = uBuckets[b];
    const vSrc = vBuckets[b];
    const yCenter = -Y_LIMIT + ((b + 0.5) / bins) * (2 * Y_LIMIT);
    const yStep = (2 * Y_LIMIT) / bins;

    const uList = [];
    const vList = [];
    for (let i = 0; i < n; i++) {
      const ui = uSrc[Math.floor((i / n) * uSrc.length)];
      const vi = vSrc[Math.floor((i / n) * vSrc.length)];
      uList.push({
        coord: ui.coord + (rng() - 0.5) * 0.0015,
        group: ui.group
      });
      vList.push({
        coord: vi.coord + (rng() - 0.5) * 0.0015,
        group: vi.group
      });
    }

    uList.sort((a, b2) => a.coord - b2.coord);
    vList.sort((a, b2) => a.coord - b2.coord);

    const phase = Math.floor(
      (n / LAYER_COUNT) * 0.12 * Math.sin((b / bins) * Math.PI * 2)
    );

    for (let k = 0; k < LAYER_COUNT; k++) {
      const start = Math.floor((k * n) / LAYER_COUNT);
      const end = Math.floor(((k + 1) * n) / LAYER_COUNT);
      const len = end - start;
      if (len <= 0) continue;

      for (let i = 0; i < len; i++) {
        const uItem = uList[start + i];
        const baseIdx = k % 2 === 0 ? i : len - 1 - i;
        const shifted = ((baseIdx + phase) % len + len) % len;
        const vItem = vList[start + shifted];

        const y = yCenter + ((i + 0.5) / len - 0.5) * yStep * 0.92;
        positions.push(uItem.coord, y, -vItem.coord);

        let role = 0;
        if (vItem.group === 'cube') role = 1;
        else if (vItem.group === 'verify-frame') role = 2;
        else if (Math.abs(uItem.coord) > 0.62) role = 3;

        roles.push(role);
        layerIds.push(k / (LAYER_COUNT - 1));
      }
    }
  }

  return {
    positions: new Float32Array(positions),
    roles: new Float32Array(roles),
    layers: new Float32Array(layerIds),
    count: positions.length / 3,
    ring: ringData,
    diagram: diagData
  };
}
