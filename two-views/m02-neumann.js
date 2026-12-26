// m02-neumann.js — M02: NEUMANN의 고리
import { Y_LIMIT } from './math.js';

/**
 * 출발값: r(t) = 94 + 15 cos(3t), depth = 37 sin(2t + 0.45), halfWidth = 42 + 13 sin(3t + 0.5)
 * 약 -18° 기울임, 타원 단면 48~80개 생성 후 y ∈ [-0.93, 0.93] 정규화
 */
export function buildNeumannRing(sectionCount = 64, ellipseSteps = 28) {
  const tilt = (-18 * Math.PI) / 180;
  const cosT = Math.cos(tilt);
  const sinT = Math.sin(tilt);

  const rawSections = [];
  let minY = Infinity;
  let maxY = -Infinity;
  let minX = Infinity;
  let maxX = -Infinity;

  for (let i = 0; i < sectionCount; i++) {
    const t = (i / sectionCount) * Math.PI * 2;
    const r = 94 + 15 * Math.cos(3 * t);
    const zDepth = 37 * Math.sin(2 * t + 0.45);
    const hw = 42 + 13 * Math.sin(3 * t + 0.5);
    const hh = hw * 0.34;

    const cx = r * Math.cos(t);
    const cy = r * Math.sin(t) * 0.86 + zDepth * 0.38;

    const twist = t + 0.55 * Math.sin(2 * t) + 0.35;
    const ct = Math.cos(twist);
    const st = Math.sin(twist);

    const pts = [];
    for (let j = 0; j <= ellipseSteps; j++) {
      const a = (j / ellipseSteps) * Math.PI * 2;
      const ex = hw * Math.cos(a);
      const ey = hh * Math.sin(a);

      const rx = cx + ex * ct - ey * st;
      const ry = cy + ex * st + ey * ct;

      const x = rx * cosT - ry * sinT;
      const y = rx * sinT + ry * cosT;

      if (x < minX) minX = x;
      if (x > maxX) maxX = x;
      if (y < minY) minY = y;
      if (y > maxY) maxY = y;
      pts.push([x, y]);
    }
    rawSections.push({ index: i, t, pts });
  }

  const midX = (minX + maxX) * 0.5;
  const midY = (minY + maxY) * 0.5;
  const scale = (Y_LIMIT * 2) / (maxY - minY);

  const sections = rawSections.map((sec) => ({
    index: sec.index,
    t: sec.t,
    pts: sec.pts.map(([x, y]) => [(x - midX) * scale, (y - midY) * scale])
  }));

  const segments = [];
  for (const sec of sections) {
    for (let j = 0; j < sec.pts.length - 1; j++) {
      segments.push({
        x1: sec.pts[j][0],
        y1: sec.pts[j][1],
        x2: sec.pts[j + 1][0],
        y2: sec.pts[j + 1][1],
        group: 'ring',
        weight: 1.0
      });
    }
  }

  return {
    sections,
    segments,
    aspect: (maxX - minX) / (maxY - minY)
  };
}
