// fx01-overlay.js — FX01: 고정 정사영 양옆 도면, 극세 투영 가이드, 접지 그림자, 디버그 선화 중첩
export function createSvgEl(tag, attrs = {}) {
  const el = document.createElementNS('http://www.w3.org/2000/svg', tag);
  for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, String(v));
  return el;
}

// Each section is an ellipse. Interpolate its two axes and center, including
// the last-to-first span, so the blue loops stay on the wireframe at any FPS.
function buildRingSweep(parent, sections, scale) {
  const sections3D = sections.map(({ pts, t }) => {
    const half = (pts.length - 1) / 2;
    const [ax, ay] = pts[0];
    const [bx, by] = pts[half / 2];
    const x = (ax + pts[half][0]) / 2;
    const y = (ay + pts[half][1]) / 2;
    const radius = scale * Math.hypot(ax - x, ay - y);
    const depth = 22 * Math.sin(2 * t + .45) + 12 * Math.cos(t);
    const loop = createSvgEl('circle', {
      r: 1, 'vector-effect': 'non-scaling-stroke', fill: '#d5e4ff'
    });
    parent.appendChild(loop);
    return { loop, x: x * scale, y: -y * scale, depth,
      ax: (ax - x) * scale, ay: (y - ay) * scale, az: radius * .18 * Math.cos(2*t),
      bx: (bx - x) * scale, by: (y - by) * scale, bz: radius * .88 };
  });
  const frames = [];
  const distance = [0];
  function turn(yaw, pitch) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    for (const [i, p] of sections3D.entries()) {
      const z = p.depth * c - p.x * s;
      const k = 1 / (1 - z / 510);
      const light = Math.max(0, Math.min(1, .5 + z / 95));
      const m = [
        p.ax * c + p.az * s, p.ay + pitch * (p.az * c - p.ax * s),
        p.bx * c + p.bz * s, p.by + pitch * (p.bz * c - p.bx * s),
        p.x * c + p.depth * s, p.y + pitch * z
      ].map(v => v * k);
      frames[i] = m;
      p.loop.setAttribute('transform', `matrix(${m.join(' ')})`);
      p.loop.setAttribute('stroke-width', .48 + .47 * light);
      p.loop.setAttribute('stroke-opacity', .28 + .52 * light);
      p.loop.setAttribute('fill-opacity', .012 + .055 * light);
    }
    frames[sections.length] = frames[0];
    for (let i = 1; i < frames.length; i++) {
      const a = frames[i - 1], b = frames[i];
      distance[i] = distance[i - 1] + Math.hypot(b[4] - a[4], b[5] - a[5]);
    }
  }
  const group = createSvgEl('g', { id: 'ring-sweep', stroke: '#2449F5', 'stroke-opacity': 1 });
  parent.appendChild(group);
  const loops = [1, .76, .5, .29, .13].map((opacity, i) => {
    const circle = createSvgEl('circle', {
      r: 1, opacity, 'vector-effect': 'non-scaling-stroke', 'stroke-width': i ? 1.12 : 1.65
    });
    group.appendChild(circle);
    return circle;
  });
  function sweep(phase, intensity) {
    group.setAttribute('opacity', intensity);
    if (!intensity) return;
    loops.forEach((loop, i) => {
      const at = ((phase - i / 64 + 1) % 1) * distance.at(-1);
      let j = 0;
      while (distance[j + 1] < at) j++;
      const t = (at - distance[j]) / (distance[j + 1] - distance[j]);
      const matrix = frames[j].map((v, k) => v + (frames[j + 1][k] - v) * t);
      loop.setAttribute('transform', `matrix(${matrix.join(' ')})`);
    });
  }
  return { turn, sweep };
}

// Trace each plate's closed top contour, with a short delay between layers.
function buildPlateSweep(parent, layers) {
  const group = createSvgEl('g', {
    id: 'plate-sweep', stroke: '#2449F5', 'stroke-opacity': 1,
    'stroke-linecap': 'round', 'stroke-linejoin': 'round'
  });
  parent.appendChild(group);
  const traces = layers.map(layer => {
    return [[.31, .2, 1.6], [.20, .43, 1.9], [.095, .94, 2.25], [.001, 1, 4.6]]
      .map(([length, opacity, width]) => {
        const path = createSvgEl('path', {
          pathLength: 1, opacity, 'stroke-width': width,
          'stroke-dasharray': `${length} ${1 - length}`
        });
        group.appendChild(path);
        layer.traces.push(path);
        return { path, length };
      });
  });
  return (phase, intensity) => {
    group.setAttribute('opacity', intensity);
    if (!intensity) return;
    traces.forEach((trace, i) => {
      const head = phase - i * .09;
      for (const { path, length } of trace) {
        path.setAttribute('stroke-dashoffset', length - head);
      }
    });
  };
}

// The drawing and its moving outline use the same projected vertices.
function buildAssembly(parent, diagram, scale) {
  const groups = new Map();
  for (const segment of diagram.segments) {
    if (!groups.has(segment.group)) groups.set(segment.group, []);
    groups.get(segment.group).push(segment);
  }
  const layers = [];
  const lines = [];
  const makeLayer = (name, details, colors) => {
    const top = createSvgEl('path', { stroke: 'none', fill: colors[0] });
    const left = createSvgEl('path', { stroke: 'none', fill: colors[1] });
    const right = createSvgEl('path', { stroke: 'none', fill: colors[2] });
    parent.append(top, left, right);
    const edges = [];
    for (const key of [name, ...details]) {
      for (const segment of groups.get(key)) {
        const line = createSvgEl('line');
        const entry = { segment, line };
        if (key === name) edges.push(entry);
        if (key === 'cube') line.setAttribute('stroke', '#2449F5');
        if (key === 'grid' || key === 'fiducial') line.setAttribute('stroke-opacity', .41);
        parent.appendChild(line);
        lines.push(entry);
      }
    }
    const layer = { top, left, right, edges, traces: [] };
    layers.push(layer);
    return layer;
  };
  const glass = ['#ecf3ffad','#b0c4e9bf','#7b95caa1'];
  const bottom = makeLayer('plate-bottom', ['grid', 'grid-center'], glass);
  const mid = makeLayer('plate-mid', ['verify-frame'], glass);
  makeLayer('cube', [], ['#dce8ff','#a9c5ff','#6289fa']);
  const top = makeLayer('plate-top', ['top-window', 'fiducial'], ['#f4f8ff6b', glass[1], glass[2]]);
  const sweep = buildPlateSweep(parent, [top, mid, bottom]);

  function turn(yaw, pitch) {
    const c = Math.cos(yaw), s = Math.sin(yaw);
    function project(x, y, z) {
      const depth = z * c - x * s;
      const k = scale / (1 - depth * scale / 650);
      return [(x * c + z * s) * k, (-y - z * 57 / 113 + depth * pitch) * k];
    }
    for (const entry of lines) {
      const { x1, x2, y1, y2, z1, z2 } = entry.segment;
      const a = entry.a = project(x1, y1, z1);
      const b = entry.b = project(x2, y2, z2);
      entry.line.setAttribute('x1', a[0]);
      entry.line.setAttribute('y1', a[1]);
      entry.line.setAttribute('x2', b[0]);
      entry.line.setAttribute('y2', b[1]);
    }
    for (const layer of layers) {
      const e = layer.edges;
      const d = `M${e[0].a}L${e[1].a}L${e[2].a}L${e[3].a}Z`;
      layer.top.setAttribute('d', d);
      layer.left.setAttribute('d', `M${e[3].a}L${e[2].a}L${e[4].b}L${e[4].a}Z`);
      layer.right.setAttribute('d', `M${e[2].a}L${e[1].a}L${e[5].b}L${e[5].a}Z`);
      for (const trace of layer.traces) trace.setAttribute('d', d);
    }
  }
  const byGroup = name => lines.filter(l => l.segment.group === name).map(l => l.line);
  return { turn, sweep, cubeLines: byGroup('cube'), verifyLines: byGroup('verify-frame') };
}

export function buildOverlaySvg(ring, diagram) {
  const svg = createSvgEl('svg', {
    viewBox: '0 0 1120 380',
    preserveAspectRatio: 'xMidYMid meet',
    'aria-hidden': 'true'
  });
  Object.assign(svg.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    pointerEvents: 'none'
  });

  const defs = createSvgEl('defs');
  const grad = createSvgEl('radialGradient', { id: 'tv-ground-shadow', cx: '50%', cy: '50%', r: '50%' });
  grad.appendChild(createSvgEl('stop', { offset: '0%', 'stop-color': '#2449F5', 'stop-opacity': '0.10' }));
  grad.appendChild(createSvgEl('stop', { offset: '55%', 'stop-color': '#14161B', 'stop-opacity': '0.05' }));
  grad.appendChild(createSvgEl('stop', { offset: '100%', 'stop-color': '#FFFFFF', 'stop-opacity': '0' }));
  defs.appendChild(grad);
  svg.appendChild(defs);

  const shadowEl = createSvgEl('ellipse', {
    cx: '560', cy: '296', rx: '126', ry: '18', fill: 'url(#tv-ground-shadow)'
  });
  svg.appendChild(shadowEl);
  const rearShadows = [0, 1].map(() => {
    const el = createSvgEl('ellipse', { fill: 'url(#tv-ground-shadow)', rx: 72, ry: 10 });
    svg.appendChild(el);
    return el;
  });

  const guidesGroup = createSvgEl('g', { stroke: '#DCE0E7', 'stroke-width': '1', fill: 'none' });
  const guideY = [118, 170, 222];
  const leftNodes = [];
  const rightNodes = [];
  for (const y of guideY) {
    guidesGroup.appendChild(createSvgEl('line', { x1: '316', y1: y, x2: '404', y2: y, 'stroke-dasharray': '2 4' }));
    guidesGroup.appendChild(createSvgEl('line', { x1: '716', y1: y, x2: '804', y2: y, 'stroke-dasharray': '2 4' }));
    const ln = createSvgEl('circle', { cx: '312', cy: y, r: '1.8', fill: '#9AA2B1', stroke: 'none' });
    const rn = createSvgEl('circle', { cx: '808', cy: y, r: '1.8', fill: '#9AA2B1', stroke: 'none' });
    guidesGroup.appendChild(ln);
    guidesGroup.appendChild(rn);
    leftNodes.push(ln);
    rightNodes.push(rn);
  }
  svg.appendChild(guidesGroup);

  const leftGroup = createSvgEl('g', {
    class: 'tv-side-left',
    transform: 'translate(224, 170)',
    fill: 'none',
    stroke: '#5D6471',
    'stroke-width': '0.78',
    'stroke-opacity': '0.54'
  });
  const ringView = buildRingSweep(leftGroup, ring.sections, 79 / .93);
  svg.appendChild(leftGroup);

  const rightGroup = createSvgEl('g', {
    class: 'tv-side-right',
    transform: 'translate(896, 170)',
    fill: 'none',
    stroke: '#5D6471',
    'stroke-width': '0.85',
    'stroke-opacity': '0.62'
  });
  const assembly = buildAssembly(rightGroup, diagram, 74 / .93);
  svg.appendChild(rightGroup);

  const debugGroup = createSvgEl('g', {
    transform: 'translate(560, 170)',
    fill: 'none',
    stroke: '#E11D48',
    'stroke-width': '0.75',
    'stroke-opacity': '0.65',
    display: 'none'
  });
  svg.appendChild(debugGroup);

  return {
    svg,
    shadowEl,
    rearShadows,
    guidesGroup,
    leftGroup,
    rightGroup,
    ringView,
    assembly,
    leftNodes,
    rightNodes,
    debugGroup
  };
}

export function layoutOverlay(overlay, mobile, width, height, state, oblique, offsetX = 0, minNdcY = -0.7) {
  const { svg, leftGroup, rightGroup, shadowEl, rearShadows } = overlay;
  const h = mobile ? 600 * height / width : 380;
  const depth = state.ringAccent - state.cubeAccent;
  if (overlay.height !== h || overlay.mobile !== mobile || overlay.depth !== depth) {
    overlay.height = h;
    overlay.mobile = mobile;
    overlay.depth = depth;
    svg.setAttribute('viewBox', mobile ? `0 0 600 ${h}` : '0 0 1120 380');
    const unit = mobile ? Math.min(1, h / 440) : 1;
    const drawSide = (node, side, shadow) => {
      const z = -side * depth;
      const near = Math.max(0, z);
      const far = Math.max(0, -z);
      const size = mobile ? unit * .93 / (1 - .235 * z) : 1 / (1 - .13 * z);
      // The receding object follows an arc towards the vanishing point.
      const x = mobile ? 300 + side * (192 - 7 * near - 74 * far * far)
                       : 560 + side * (336 + 12 * near - 13 * far);
      const y = mobile ? h * (.205 + .165 * near - .055 * far)
                       : 170 + 7 * near - 24 * far;
      if (side < 0) {
        overlay.ringView.turn(.18 - .28 * near + .51 * far, -.15 + .15 * near - .16 * far);
      } else {
        overlay.assembly.turn(-.17 + .23 * near - .41 * far, .48 + .035 * near - .22 * far);
      }
      node.setAttribute('transform', `translate(${x} ${y}) scale(${size})`);
      node.setAttribute('opacity', .96 + .04 * near - .36 * far);
      shadow.setAttribute('transform', `translate(${x} ${y + size * (side < 0 ? 88 : 83)}) scale(${size})`);
      shadow.setAttribute('opacity', .72 + .22 * near - .42 * far);
    };
    drawSide(leftGroup, -1, rearShadows[0]);
    drawSide(rightGroup, 1, rearShadows[1]);
  }
  const shadowScale = mobile ? Math.min(1, h / 380) : 1;
  const ry = 18 * shadowScale;
  const projectedY = (h * 0.5) * (1 - minNdcY);
  const groundY = Math.min(h - ry - 8, projectedY + (11 - 5 * oblique) * shadowScale);
  const groundX = mobile ? 300 * (1 + offsetX) : 560;
  shadowEl.setAttribute(
    'transform',
    `translate(${groundX} ${groundY}) scale(${shadowScale}) translate(-560 -296)`
  );
  shadowEl.setAttribute('opacity', 1);
}

export function updateOverlayHighlights(overlay, state, phase) {
  const { ringAccent, cubeAccent, verifyAccent } = state;
  overlay.ringView.sweep(phase, ringAccent);
  overlay.assembly.sweep(phase, cubeAccent);
  if (overlay.lastState === state) return;
  overlay.lastState = state;

  for (const l of overlay.assembly.cubeLines) {
    l.setAttribute('stroke-width', String(1.1 + 0.65 * cubeAccent));
    l.setAttribute('stroke-opacity', String(0.68 + 0.32 * cubeAccent));
  }
  for (const l of overlay.assembly.verifyLines) {
    l.setAttribute('stroke', verifyAccent > 0.1 ? '#2449F5' : '#5D6471');
    l.setAttribute('stroke-width', String(0.85 + 0.55 * verifyAccent));
    l.setAttribute('stroke-opacity', String(0.48 + 0.52 * verifyAccent));
  }

  overlay.leftNodes.forEach((c) => c.setAttribute('fill', ringAccent > 0.25 ? '#2449F5' : '#9AA2B1'));
  overlay.rightNodes.forEach((c) => c.setAttribute('fill', cubeAccent > 0.25 ? '#2449F5' : '#9AA2B1'));
}
