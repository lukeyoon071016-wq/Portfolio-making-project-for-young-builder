// shaders.js — WebGL2 GLSL 300 es 셰이더 (M01 베벨 유리면/테두리 + M04 고정 점 조각)
export const GLASS_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in vec3 aNor;
layout(location = 2) in vec3 aMeta;
uniform mat4 uMVP;
out vec3 vPos;
out vec3 vNor;
out vec3 vMeta;
void main() {
  vPos = aPos;
  vNor = aNor;
  vMeta = aMeta;
  gl_Position = uMVP * vec4(aPos, 1.0);
}`;

export const GLASS_FACE_FS = `#version 300 es
precision highp float;
in vec3 vPos;
in vec3 vNor;
uniform vec3 uCamDir;
uniform float uAtten;
out vec4 outColor;
void main() {
  vec3 N = normalize(vNor);
  vec3 V = normalize(uCamDir);
  float ndv = abs(dot(N, V));
  float fresnel = pow(1.0 - ndv, 2.2);
  vec3 R = reflect(-normalize(7.8 * V - vPos), N);
  float strip = R.x - .48 * R.z + .38;
  float softbox = 1.0 - smoothstep(.045, .12, abs(strip));
  float rim = smoothstep(.98, 1.19, max(abs(vPos.x), abs(vPos.z)));
  float shade = smoothstep(-1.4, 1.4, vPos.x - vPos.z);
  float contact = exp(-1.8 * dot(vPos.xz, vPos.xz)) * (1.0 - smoothstep(-1.0, .12, vPos.y));
  vec3 tint = mix(vec3(.84,.94,.99), vec3(.52,.65,.85), shade * .62 + .35 * rim);
  tint = mix(tint, vec3(.29,.44,.81), contact * .68);
  tint = mix(tint, vec3(1.), softbox * .81);
  float alpha = (.12 + .20 * fresnel + .17 * rim + .09 * contact) * uAtten;
  outColor = vec4(tint, alpha);
}`;

export const GLASS_EDGE_FS = `#version 300 es
precision highp float;
in vec3 vPos;
in vec3 vNor;
in vec3 vMeta;
uniform vec3 uCamDir;
uniform float uAtten;
uniform float uSweep;
out vec4 outColor;
void main() {
  vec3 N = normalize(vNor);
  vec3 V = normalize(uCamDir);
  float fresnel = pow(1.0 - abs(dot(N, V)), 1.4);
  float nearEdge = smoothstep(-1., 1.2, dot(vPos.xz, V.xz));
  float upper = smoothstep(.1,.7,N.y);
  float lower = smoothstep(.1,.7,-N.y);
  float x = .47 * (vPos.x - vPos.z) + .14 * vPos.y;
  float glint = exp(-90. * (x-uSweep) * (x-uSweep)) * vMeta.y;
  float reflection = 1. - smoothstep(.025,.23,abs(x+.44));
  vec3 edge = mix(vec3(.30,.54,.65), vec3(.39,.44,.71), smoothstep(-.65,.65,x));
  edge = mix(edge, vec3(.76,.89,.98), .30 + .38 * reflection);
  edge *= 1. - .35 * lower;
  edge = mix(edge, vec3(.99,1.,1.), clamp(upper * .95 + .85 * glint + .14 * fresnel,0.,1.));
  float alpha = mix(.42,.91,nearEdge) + .08 * vMeta.z;
  outColor = vec4(edge, alpha * uAtten);
}`;

export const POINT_VS = `#version 300 es
precision highp float;
layout(location = 0) in vec3 aPos;
layout(location = 1) in float aRole;
layout(location = 2) in float aLayer;
uniform mat4 uMVP;
uniform float uPointSize;
uniform float uDpr;
uniform vec3 uCamDir;
uniform float uAlignSharpness;
out float vRole;
out float vLayer;
out float vDepth;
out vec3 vPos;
void main() {
  vec4 clip = uMVP * vec4(aPos, 1.0);
  gl_Position = clip;
  vRole = aRole;
  vLayer = aLayer;
  vPos = aPos;
  vDepth = smoothstep(-0.85, 0.85, dot(aPos, uCamDir));
  float boost = (aRole > 0.5 && aRole < 1.5) ? 1.08 : 1.0;
  gl_PointSize = uPointSize * uDpr * boost * mix(1.04, 0.90, uAlignSharpness);
}`;

export const POINT_FS = `#version 300 es
precision highp float;
in float vRole;
in float vLayer;
in float vDepth;
in vec3 vPos;
uniform float uRingFocus;
uniform float uCubeFocus;
uniform float uVerifyFocus;
uniform float uAlignSharpness;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.47) discard;

  // Harmonized optical cobalt shading on white: keep far pixels solid (never erased),
  // transitioning from airy periwinkle-blue in the back to crisp #2449F5 brand cobalt in front.
  vec3 lightDir = normalize(vec3(0.30, 0.75, 0.58));
  float studioLight = 0.5 + 0.5 * dot(normalize(vPos + vec3(0.0, 0.001, 0.0)), lightDir);
  float frontness = clamp(0.68 * vDepth + 0.22 * (1.0 - studioLight) + 0.10 * vLayer, 0.0, 1.0);

  vec3 farCobalt  = vec3(0.42, 0.57, 0.98);
  vec3 midCobalt  = vec3(0.20, 0.37, 0.96);
  vec3 nearCobalt = vec3(0.13, 0.27, 0.93);
  vec3 accentBlue = vec3(0.141, 0.286, 0.961);

  vec3 col = frontness < 0.5
    ? mix(farCobalt, midCobalt, frontness * 2.0)
    : mix(midCobalt, nearCobalt, (frontness - 0.5) * 2.0);
  col = mix(col, mix(farCobalt, accentBlue, 0.55 + 0.45 * vDepth), 0.72 * uAlignSharpness);

  if (vRole > 0.5 && vRole < 1.5) {
    col = mix(col, accentBlue, 0.35 + 0.55 * uCubeFocus);
  } else if (vRole >= 1.5 && vRole < 2.5) {
    col = mix(col, accentBlue, uVerifyFocus * 0.75);
  } else if (vRole >= 2.5) {
    col = mix(col, accentBlue, uRingFocus * 0.40);
  }

  outColor = vec4(col, 1.0);
}`;

function compileShader(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) {
    const log = gl.getShaderInfoLog(s);
    gl.deleteShader(s);
    throw new Error('Shader compile failed: ' + log);
  }
  return s;
}

export function createProgram(gl, vsSrc, fsSrc) {
  const vs = compileShader(gl, gl.VERTEX_SHADER, vsSrc);
  const fs = compileShader(gl, gl.FRAGMENT_SHADER, fsSrc);
  const p = gl.createProgram();
  gl.attachShader(p, vs);
  gl.attachShader(p, fs);
  gl.linkProgram(p);
  gl.deleteShader(vs);
  gl.deleteShader(fs);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) {
    const log = gl.getProgramInfoLog(p);
    gl.deleteProgram(p);
    throw new Error('Program link failed: ' + log);
  }
  return p;
}
