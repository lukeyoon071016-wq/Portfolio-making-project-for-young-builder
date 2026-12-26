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
void main() {
  vec4 clip = uMVP * vec4(aPos, 1.0);
  gl_Position = clip;
  vRole = aRole;
  vLayer = aLayer;
  vDepth = smoothstep(-.72, .68, dot(aPos, uCamDir));
  float boost = (aRole > 0.5 && aRole < 1.5) ? 1.15 : 1.0;
  gl_PointSize = uPointSize * uDpr * boost * mix(.76 + .52 * vDepth, 1., uAlignSharpness);
}`;

export const POINT_FS = `#version 300 es
precision highp float;
in float vRole;
in float vLayer;
in float vDepth;
uniform float uRingFocus;
uniform float uCubeFocus;
uniform float uVerifyFocus;
uniform float uAlignSharpness;
out vec4 outColor;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  float alpha = 1.0 - smoothstep(0.16, 0.5, r);

  vec3 baseCobalt = vec3(0.141, 0.286, 0.961);
  vec3 deepInk = vec3(0.11, 0.18, 0.56);
  vec3 brightCobalt = vec3(0.20, 0.39, 1.0);

  vec3 col = mix(vec3(.45,.66,1.), mix(baseCobalt,deepInk,.39), vDepth);
  col = mix(col,baseCobalt,.80 * uAlignSharpness);

  if (vRole > 0.5 && vRole < 1.5) {
    col = mix(col, brightCobalt, 0.35 + 0.65 * uCubeFocus);
    alpha *= (0.92 + 0.18 * uCubeFocus);
  } else if (vRole >= 1.5 && vRole < 2.5) {
    col = mix(col, brightCobalt, uVerifyFocus * 0.85);
    alpha *= (0.78 + 0.28 * uVerifyFocus);
  } else if (vRole >= 2.5) {
    col = mix(col, brightCobalt, uRingFocus * 0.55);
  }

  float densityComp = mix(.43 + .53 * vDepth, .95, uAlignSharpness);
  outColor = vec4(col, alpha * densityComp);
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
