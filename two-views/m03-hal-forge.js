// m03-hal-forge.js — M03: HAL Forge의 분해도
import { Y_LIMIT } from './math.js';

/**
 * 기준 좌표 480×300, 판 중심 (240,83), (240,146), (240,208)
 * 마름모 반폭 113, 반높이 57, 두께 9
 * 큐브 윗면 중심 (240,111), 반폭 46, 반높이 23, 몸체 높이 31
 */
export function buildHalForgeDiagram() {
  const rawSegments = [];

  // Retain the height of each endpoint's horizontal plane. This lets the
  // side view orbit the original drawing without changing the point targets.
  let plane = 83;
  const addLine = (x1, y1, x2, y2, group = 'plate', weight = 1.0, drop1 = 0, drop2 = 0) => {
    const z1 = (y1 - plane - drop1) * 113 / 57;
    const z2 = (y2 - plane - drop2) * 113 / 57;
    rawSegments.push({ x1, y1, x2, y2, z1, z2, group, weight });
  };

  const addDiamond = (cx, cy, rx, ry, group = 'plate', weight = 1.0) => {
    addLine(cx, cy - ry, cx + rx, cy, group, weight);
    addLine(cx + rx, cy, cx, cy + ry, group, weight);
    addLine(cx, cy + ry, cx - rx, cy, group, weight);
    addLine(cx - rx, cy, cx, cy - ry, group, weight);
  };

  const addPlate = (cx, cy, rx, ry, thickness, group = 'plate') => {
    plane = cy;
    addDiamond(cx, cy, rx, ry, group, 1.4);
    addLine(cx - rx, cy + thickness, cx, cy + ry + thickness, group, 1.1, thickness, thickness);
    addLine(cx, cy + ry + thickness, cx + rx, cy + thickness, group, 1.1, thickness, thickness);
    addLine(cx - rx, cy, cx - rx, cy + thickness, group, 0.8, 0, thickness);
    addLine(cx, cy + ry, cx, cy + ry + thickness, group, 0.8, 0, thickness);
    addLine(cx + rx, cy, cx + rx, cy + thickness, group, 0.8, 0, thickness);
  };

  const isoLerp = (cx, cy, rx, ry, a, b) => [
    cx + (a - b) * rx,
    cy + (a + b - 1) * ry
  ];

  // 1) 윗판: 사각 창 + 네 모서리 기준점
  addPlate(240, 83, 113, 57, 9, 'plate-top');
  addDiamond(240, 83, 113 * 0.44, 57 * 0.44, 'top-window', 0.85);
  const fiducials = [
    [0.2, 0.2],
    [0.8, 0.2],
    [0.8, 0.8],
    [0.2, 0.8]
  ];
  for (const [fa, fb] of fiducials) {
    const [fx, fy] = isoLerp(240, 83, 113, 57, fa, fb);
    addLine(fx - 4, fy, fx + 4, fy, 'fiducial', 0.5);
    addLine(fx, fy - 2.5, fx, fy + 2.5, 'fiducial', 0.5);
  }

  // 2) 중간 판: 얇은 사각 검증 프레임 (큐브와 별도 점등)
  addPlate(240, 146, 113, 57, 9, 'plate-mid');
  addDiamond(240, 146, 113 * 0.52, 57 * 0.52, 'verify-frame', 1.25);

  // 3) 아랫판: 3×3 셀 + 강조된 중앙 셀
  addPlate(240, 208, 113, 57, 9, 'plate-bottom');
  const gScale = 0.72;
  const grx = 113 * gScale;
  const gry = 57 * gScale;
  for (let i = 0; i <= 3; i++) {
    const f = i / 3;
    const p1 = isoLerp(240, 208, grx, gry, f, 0);
    const p2 = isoLerp(240, 208, grx, gry, f, 1);
    addLine(p1[0], p1[1], p2[0], p2[1], 'grid', 0.65);

    const q1 = isoLerp(240, 208, grx, gry, 0, f);
    const q2 = isoLerp(240, 208, grx, gry, 1, f);
    addLine(q1[0], q1[1], q2[0], q2[1], 'grid', 0.65);
  }
  addDiamond(240, 208, grx / 3, gry / 3, 'grid-center', 1.1);

  // 4) 파란 정육면체 (윗판과 중간 판 사이)
  const qx = 240;
  const qy = 111;
  const qrx = 46;
  const qry = 23;
  const qh = 31;
  plane = qy;
  addDiamond(qx, qy, qrx, qry, 'cube', 2.2);
  addLine(qx - qrx, qy + qh, qx, qy + qry + qh, 'cube', 2.0, qh, qh);
  addLine(qx, qy + qry + qh, qx + qrx, qy + qh, 'cube', 2.0, qh, qh);
  addLine(qx - qrx, qy, qx - qrx, qy + qh, 'cube', 1.9, 0, qh);
  addLine(qx, qy + qry, qx, qy + qry + qh, 'cube', 2.2, 0, qh);
  addLine(qx + qrx, qy, qx + qrx, qy + qh, 'cube', 1.9, 0, qh);

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;
  for (const s of rawSegments) {
    minX = Math.min(minX, s.x1, s.x2);
    maxX = Math.max(maxX, s.x1, s.x2);
    minY = Math.min(minY, s.y1, s.y2);
    maxY = Math.max(maxY, s.y1, s.y2);
  }

  const midX = (minX + maxX) * 0.5;
  const midY = (minY + maxY) * 0.5;
  const scale = (Y_LIMIT * 2) / (maxY - minY);

  const segments = rawSegments.map((s) => ({
    x1: (s.x1 - midX) * scale,
    y1: -(s.y1 - midY) * scale,
    x2: (s.x2 - midX) * scale,
    y2: -(s.y2 - midY) * scale,
    z1: s.z1 * scale,
    z2: s.z2 * scale,
    group: s.group,
    weight: s.weight
  }));

  return {
    segments,
    aspect: (maxX - minX) / (maxY - minY)
  };
}
