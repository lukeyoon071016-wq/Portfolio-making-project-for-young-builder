// math.js — 정사영 행렬, 결정적 PRNG 및 보간 유틸리티
export const DEG = Math.PI / 180;
export const Y_LIMIT = 0.93;

export function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function mat4Ortho(l, r, b, t, n, f) {
  const out = new Float32Array(16);
  out[0] = 2 / (r - l);
  out[5] = 2 / (t - b);
  out[10] = -2 / (f - n);
  out[12] = -(r + l) / (r - l);
  out[13] = -(t + b) / (t - b);
  out[14] = -(f + n) / (f - n);
  out[15] = 1;
  return out;
}

export function mat4LookAt(eye, target, up) {
  const zx = eye[0] - target[0];
  const zy = eye[1] - target[1];
  const zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz) || 1;
  const fz0 = zx / len, fz1 = zy / len, fz2 = zz / len;

  const rx = up[1] * fz2 - up[2] * fz1;
  const ry = up[2] * fz0 - up[0] * fz2;
  const rz = up[0] * fz1 - up[1] * fz0;
  len = Math.hypot(rx, ry, rz) || 1;
  const fx0 = rx / len, fx1 = ry / len, fx2 = rz / len;

  const fy0 = fz1 * fx2 - fz2 * fx1;
  const fy1 = fz2 * fx0 - fz0 * fx2;
  const fy2 = fz0 * fx1 - fz1 * fx0;

  const out = new Float32Array(16);
  out[0] = fx0; out[4] = fx1; out[8] = fx2;
  out[1] = fy0; out[5] = fy1; out[9] = fy2;
  out[2] = fz0; out[6] = fz1; out[10] = fz2;
  out[12] = -(fx0 * eye[0] + fx1 * eye[1] + fx2 * eye[2]);
  out[13] = -(fy0 * eye[0] + fy1 * eye[1] + fy2 * eye[2]);
  out[14] = -(fz0 * eye[0] + fz1 * eye[1] + fz2 * eye[2]);
  out[15] = 1;
  return out;
}

export function mat4Mul(a, b) {
  const out = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      out[c * 4 + r] =
        a[0 * 4 + r] * b[c * 4 + 0] +
        a[1 * 4 + r] * b[c * 4 + 1] +
        a[2 * 4 + r] * b[c * 4 + 2] +
        a[3 * 4 + r] * b[c * 4 + 3];
    }
  }
  return out;
}

export function easeInOutCubic(x) {
  const t = Math.max(0, Math.min(1, x));
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

export function lerp(a, b, t) {
  return a + (b - a) * t;
}
