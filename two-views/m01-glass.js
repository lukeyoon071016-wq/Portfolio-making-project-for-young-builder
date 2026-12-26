// m01-glass.js — M01: 세 겹 광학 유리 프레임 (상·하단 45° 베벨 + 코너 챔퍼, 면/테두리 분리)
function normalize3(v) {
  const len = Math.hypot(v[0], v[1], v[2]) || 1;
  return [v[0] / len, v[1] / len, v[2] / len];
}

function triNormal(a, b, c) {
  const ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2];
  const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
  return normalize3([
    uy * vz - uz * vy,
    uz * vx - ux * vz,
    ux * vy - uy * vx
  ]);
}

function octagonRing(half, chamfer, y) {
  const h = half;
  const c = chamfer;
  // +Y에서 내려다볼 때 반시계 방향 (외향 법선 보장)
  return [
    [h, y, -h + c],
    [h - c, y, -h],
    [-h + c, y, -h],
    [-h, y, -h + c],
    [-h, y, h - c],
    [-h + c, y, h],
    [h - c, y, h],
    [h, y, h - c]
  ];
}

/**
 * 한 변 2.4, 두께 0.056(0.045~0.065 범위), 상·하단 45° 베벨 및 코너 챔퍼를 가진 정사각 유리판 3장
 * 중심 높이: [+1.05, 0, -1.05]
 */
export function buildGlassPlatesGeometry({
  half = 1.2,
  thickness = 0.056,
  bevelInset = 0.014,
  bevelHeight = 0.011,
  cornerChamfer = 0.032,
  heights = [1.05, 0.0, -1.05]
} = {}) {
  const halfT = thickness * 0.5;
  const facePos = [];
  const faceNor = [];
  const edgePos = [];
  const edgeNor = [];
  const edgeMeta = []; // [sweepCoord, frontWeight, bevelStrength]

  const pushFaceTri = (a, b, c, n) => {
    facePos.push(...a, ...b, ...c);
    faceNor.push(...n, ...n, ...n);
  };

  const pushEdgeQuad = (a, b, c, d, bevelStrength) => {
    const n = triNormal(a, b, c);
    // (+X, +Z) 전방 모서리에 밝은 반사 가중치 부여
    const frontDot = n[0] * 0.7071 + n[2] * 0.7071;
    const frontWeight = Math.max(0.28, Math.min(1.15, 0.55 + frontDot * 0.6));
    const tris = [a, b, c, a, c, d];
    for (const v of tris) {
      edgePos.push(...v);
      edgeNor.push(...n);
      edgeMeta.push((v[0] + v[2]) * 0.42, frontWeight, bevelStrength);
    }
  };

  for (const cy of heights) {
    const topInner = octagonRing(half - bevelInset, cornerChamfer, cy + halfT);
    const topOuter = octagonRing(half, cornerChamfer, cy + halfT - bevelHeight);
    const botOuter = octagonRing(half, cornerChamfer, cy - halfT + bevelHeight);
    const botInner = octagonRing(half - bevelInset, cornerChamfer, cy - halfT);

    const topCenter = [0, cy + halfT, 0];
    const botCenter = [0, cy - halfT, 0];

    for (let i = 0; i < 8; i++) {
      const j = (i + 1) % 8;

      // 평면(면 분리 패스): 윗면(+Y), 아랫면(-Y)
      pushFaceTri(topCenter, topInner[i], topInner[j], [0, 1, 0]);
      pushFaceTri(botCenter, botInner[j], botInner[i], [0, -1, 0]);

      // 베벨 및 측면 테두리(테두리 분리 패스)
      // 1) 상단 45° 베벨 (빛 분산·밝은 선형 하이라이트 강조)
      pushEdgeQuad(topInner[i], topOuter[i], topOuter[j], topInner[j], 1.0);
      // 2) 수직 유리 두께 단면
      pushEdgeQuad(topOuter[i], botOuter[i], botOuter[j], topOuter[j], 0.45);
      // 3) 하단 45° 베벨
      pushEdgeQuad(botOuter[i], botInner[i], botInner[j], botOuter[j], 0.85);
    }
  }

  return {
    facePos: new Float32Array(facePos),
    faceNor: new Float32Array(faceNor),
    edgePos: new Float32Array(edgePos),
    edgeNor: new Float32Array(edgeNor),
    edgeMeta: new Float32Array(edgeMeta),
    heights
  };
}
