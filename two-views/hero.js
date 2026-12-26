// hero.js — WebGL2 히어로 엔트리 모듈 (M01~M04 + FX01 조합 및 파트별 단독 검수 지원)
import { DEG, mat4Ortho, mat4LookAt, mat4Mul, easeInOutCubic, lerp } from './math.js';
import { buildGlassPlatesGeometry } from './m01-glass.js';
import { buildNeumannRing } from './m02-neumann.js';
import { buildHalForgeDiagram } from './m03-hal-forge.js';
import { buildDualPointCloud } from './m04-point-cloud.js';
import { buildOverlaySvg, layoutOverlay, updateOverlayHighlights, createSvgEl } from './fx01-overlay.js';
import { GLASS_VS, GLASS_FACE_FS, GLASS_EDGE_FS, POINT_VS, POINT_FS, createProgram } from './shaders.js';
import { NEUTRAL_AZ, NEUTRAL_EL, CYCLE_DURATION, evaluateCycle } from './motion.js';

export async function mountHero(stageElement, options = {}) {
  if (!stageElement) {
    return { mode: 'unavailable', setFocus() {}, setSuspended() {}, destroy() {} };
  }

  const prefersReduced =
    options.motion === 'reduce' ||
    (options.motion !== 'full' &&
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);

  const posterWideUrl = new URL('./poster-wide.webp', import.meta.url).href;
  const posterMobileUrl = new URL('./poster-mobile.webp', import.meta.url).href;
  const compact = matchMedia('(max-width: 700px)');

  const root = document.createElement('div');
  Object.assign(root.style, {
    position: 'relative',
    width: '100%',
    height: '100%',
    background: '#FFFFFF',
    overflow: 'hidden',
    touchAction: 'pan-y',
    userSelect: 'none',
    webkitUserSelect: 'none',
    cursor: 'grab'
  });
  stageElement.appendChild(root);

  const posterImg = document.createElement('img');
  posterImg.alt = '';
  posterImg.setAttribute('aria-hidden', 'true');
  Object.assign(posterImg.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    objectFit: 'contain',
    background: '#FFFFFF',
    transition: 'opacity 320ms ease',
    pointerEvents: 'none',
    opacity: '0'
  });

  const loadPoster = () =>
    new Promise((resolve) => {
      const mobile = compact.matches;
      posterImg.onload = () => {
        posterImg.style.opacity = '1';
        resolve(true);
      };
      posterImg.onerror = () => resolve(false);
      posterImg.src = mobile ? posterMobileUrl : posterWideUrl;
    });
  root.appendChild(posterImg);

  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  Object.assign(canvas.style, {
    position: 'absolute',
    inset: '0',
    width: '100%',
    height: '100%',
    display: 'block'
  });

  let gl = null;
  if (!prefersReduced) {
    try {
      gl = canvas.getContext('webgl2', {
        alpha: false,
        antialias: true,
        preserveDrawingBuffer: Boolean(options.debug)
      });
    } catch {
      gl = null;
    }
  }

  if (!gl) {
    const posterOk = await loadPoster();
    if (!posterOk) {
      root.remove();
      return { mode: 'unavailable', setFocus() {}, setSuspended() {}, destroy() {} };
    }
    return {
      mode: 'poster',
      setFocus() {},
      setSuspended() {},
      destroy() {
        root.remove();
      }
    };
  }

  root.appendChild(canvas);

  const isCompact = compact.matches;
  const pointCount =
    options.quality === 'low' ? 11000 : isCompact ? 15000 : options.quality === 'high' ? 24000 : 21000;
  const ringSections = isCompact ? 52 : 64;

  const ring = buildNeumannRing(ringSections, 28);
  const diagram = buildHalForgeDiagram();
  const cloud = buildDualPointCloud({ pointCount, bins: 260, seed: 20260710, ring, diagram });
  const glass = buildGlassPlatesGeometry({ thickness: .072, bevelInset: .021, bevelHeight: .016 });

  const overlay = buildOverlaySvg(ring, diagram);
  root.appendChild(overlay.svg);

  const faceProg = createProgram(gl, GLASS_VS, GLASS_FACE_FS);
  const edgeProg = createProgram(gl, GLASS_VS, GLASS_EDGE_FS);
  const pointProg = createProgram(gl, POINT_VS, POINT_FS);

  const buffers = [];
  const vaos = [];
  const makeBuf = (data) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW);
    buffers.push(b);
    return b;
  };

  const faceVao = gl.createVertexArray();
  vaos.push(faceVao);
  gl.bindVertexArray(faceVao);
  const facePosB = makeBuf(glass.facePos);
  gl.enableVertexAttribArray(0);
  gl.bindBuffer(gl.ARRAY_BUFFER, facePosB);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  const faceNorB = makeBuf(glass.faceNor);
  gl.enableVertexAttribArray(1);
  gl.bindBuffer(gl.ARRAY_BUFFER, faceNorB);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);

  const edgeVao = gl.createVertexArray();
  vaos.push(edgeVao);
  gl.bindVertexArray(edgeVao);
  const edgePosB = makeBuf(glass.edgePos);
  gl.enableVertexAttribArray(0);
  gl.bindBuffer(gl.ARRAY_BUFFER, edgePosB);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  const edgeNorB = makeBuf(glass.edgeNor);
  gl.enableVertexAttribArray(1);
  gl.bindBuffer(gl.ARRAY_BUFFER, edgeNorB);
  gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, 0);
  const edgeMetaB = makeBuf(glass.edgeMeta);
  gl.enableVertexAttribArray(2);
  gl.bindBuffer(gl.ARRAY_BUFFER, edgeMetaB);
  gl.vertexAttribPointer(2, 3, gl.FLOAT, false, 0, 0);

  const pointVao = gl.createVertexArray();
  vaos.push(pointVao);
  gl.bindVertexArray(pointVao);
  const ptPosB = makeBuf(cloud.positions);
  gl.enableVertexAttribArray(0);
  gl.bindBuffer(gl.ARRAY_BUFFER, ptPosB);
  gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
  const ptRoleB = makeBuf(cloud.roles);
  gl.enableVertexAttribArray(1);
  gl.bindBuffer(gl.ARRAY_BUFFER, ptRoleB);
  gl.vertexAttribPointer(1, 1, gl.FLOAT, false, 0, 0);
  const ptLayerB = makeBuf(cloud.layers);
  gl.enableVertexAttribArray(2);
  gl.bindBuffer(gl.ARRAY_BUFFER, ptLayerB);
  gl.vertexAttribPointer(2, 1, gl.FLOAT, false, 0, 0);
  gl.bindVertexArray(null);

  let destroyed = false;
  let currentMode = 'webgl';
  let rafId = 0;
  let lastTs = 0;
  let cycleTime = 0;
  let suspended = false;
  let inViewport = true;
  let tabVisible = !document.hidden;

  let focusTarget = null;
  let focusReleaseTimer = 0;
  let swipeResumeTimer = 0;
  let transActive = false;
  let transitionMs = 0;
  let transDuration = 720;
  let fromAz = NEUTRAL_AZ;
  let fromEl = NEUTRAL_EL;
  let curAz = NEUTRAL_AZ;
  let curEl = NEUTRAL_EL;

  let dragPointerId = null;
  let dragActive = false;
  let dragStartX = 0;
  let dragStartY = 0;
  let dragStartAz = NEUTRAL_AZ;
  let dragTargetAz = NEUTRAL_AZ;
  let dragLastX = 0;
  let dragLastTs = 0;
  let dragVelX = 0;

  let parallaxTargetX = 0;
  let parallaxTargetY = 0;
  let parallaxX = 0;
  let parallaxY = 0;

  const debugState = {
    showOnly: 'all', // 'all' | 'm01' | 'm02' | 'm03' | 'm04' | 'fx01'
    hideGlass: false,
    hideSides: false,
    lockAngleDeg: null,
    lockTimeSec: null,
    showTargetWire: false
  };

  let width = 1120;
  let height = 340;
  let dpr = 1;
  let lastFrame = evaluateCycle(0);
  let fromFrame = lastFrame;
  // The diagram loop keeps its place even when the camera changes modes.
  const sweepSeconds = 3;
  let sweepPhase = 0;

  function applyVisibilityFlags() {
    const mode = debugState.showOnly;
    const isWide = !compact.matches;
    const showLeft = mode === 'm02' || (mode === 'all' && !debugState.hideSides);
    const showRight = mode === 'm03' || (mode === 'all' && !debugState.hideSides);
    const showGuides = mode === 'fx01' || (mode === 'all' && isWide && !debugState.hideSides);
    const showShadow = mode === 'fx01' || (mode === 'all' && !debugState.hideSides);

    overlay.leftGroup.style.display = showLeft ? '' : 'none';
    overlay.rightGroup.style.display = showRight ? '' : 'none';
    overlay.guidesGroup.style.display = showGuides ? '' : 'none';
    overlay.shadowEl.style.display = showShadow ? '' : 'none';
  }

  function resize() {
    if (destroyed || currentMode !== 'webgl') return;
    const rect = stageElement.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    const maxDpr = compact.matches ? 1.5 : 1.75;
    dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    gl.viewport(0, 0, canvas.width, canvas.height);
    applyVisibilityFlags();
  }

  function renderFrame(az, el, state) {
    lastFrame = state;
    gl.clearColor(1, 1, 1, 1);
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);

    const mode = debugState.showOnly;
    const drawGlass = (mode === 'all' && !debugState.hideGlass) || mode === 'm01';
    const drawPoints = mode === 'all' || mode === 'm04';

    const aspect = width / height;
    const mobileScene = compact.matches && mode === 'all' && !debugState.hideSides;
    const distToAxis = Math.min(Math.abs(az), Math.abs(Math.PI * 0.5 - az));
    const oblique = Math.sin(2 * distToAxis) ** 2;
    const tall = Math.min(1, Math.max(0, (1.65 - aspect) / 0.55));
    const orthoHalfH = mobileScene ? Math.max(2.42 + .18 * oblique, 2.95 / aspect) : 2.38;
    const orthoHalfW = orthoHalfH * aspect;
    const proj = mat4Ortho(-orthoHalfW, orthoHalfW, -orthoHalfH, orthoHalfH, -10, 10);
    // Eye space at the sculpture's center is z = -5. Let nearby surfaces
    // grow in the diagonal view, returning to exact orthographic endpoints.
    const perspective = .123 * oblique;
    const offsetX = mobileScene ? .20 * (state.ringAccent - state.cubeAccent) : 0;
    const offsetY = mobileScene ? -.01 - .06 * tall + .03 * oblique : .11 + .03 * oblique;
    proj[11] = -perspective;
    proj[15] = 1 - 5 * perspective;
    proj[14] = -.5;
    proj[8] = offsetX * proj[11];
    proj[9] = offsetY * proj[11];
    proj[12] = offsetX * proj[15];
    proj[13] = offsetY * proj[15];

    const camDir = [
      Math.sin(az) * Math.cos(el),
      Math.sin(el),
      Math.cos(az) * Math.cos(el)
    ];
    const eye = [camDir[0] * 5.0, camDir[1] * 5.0, camDir[2] * 5.0];
    const view = mat4LookAt(eye, [0, 0, 0], [0, 1, 0]);
    const mvp = mat4Mul(proj, view);

    // Project the lowest glass plate's corners so the ground shadow always sits cleanly beneath it.
    let minNdcY = 1;
    for (const sx of [-1.2, 1.2]) {
      for (const sz of [-1.2, 1.2]) {
        const py = mvp[1] * sx + mvp[5] * -1.086 + mvp[9] * sz + mvp[13];
        const pw = mvp[3] * sx + mvp[7] * -1.086 + mvp[11] * sz + mvp[15];
        const ndcY = py / pw;
        if (ndcY < minNdcY) minNdcY = ndcY;
      }
    }
    layoutOverlay(overlay, mobileScene, width, height, state, oblique, offsetX, minNdcY);

    const glassAtten = Math.min(1, Math.max(0.14, (distToAxis - 0.04) / 0.34));
    const alignSharpness = 1 - Math.min(1, distToAxis / 0.22);

    gl.enable(gl.BLEND);
    gl.blendFunc(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA);

    if (drawGlass) {
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(false);
      gl.useProgram(faceProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(faceProg, 'uMVP'), false, mvp);
      gl.uniform3fv(gl.getUniformLocation(faceProg, 'uCamDir'), camDir);
      gl.uniform1f(gl.getUniformLocation(faceProg, 'uAtten'), glassAtten);
      gl.bindVertexArray(faceVao);
      gl.drawArrays(gl.TRIANGLES, 0, glass.facePos.length / 3);
    }

    if (drawPoints) {
      gl.enable(gl.DEPTH_TEST);
      gl.depthMask(true);
      gl.useProgram(pointProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(pointProg, 'uMVP'), false, mvp);
      gl.uniform3fv(gl.getUniformLocation(pointProg, 'uCamDir'), camDir);
      gl.uniform1f(gl.getUniformLocation(pointProg, 'uPointSize'), width <= 700 ? 1.65 : 1.80);
      gl.uniform1f(gl.getUniformLocation(pointProg, 'uDpr'), dpr);
      gl.uniform1f(gl.getUniformLocation(pointProg, 'uRingFocus'), state.ringAccent);
      gl.uniform1f(gl.getUniformLocation(pointProg, 'uCubeFocus'), state.cubeAccent);
      gl.uniform1f(gl.getUniformLocation(pointProg, 'uVerifyFocus'), state.verifyAccent);
      gl.uniform1f(gl.getUniformLocation(pointProg, 'uAlignSharpness'), alignSharpness);
      gl.bindVertexArray(pointVao);
      gl.drawArrays(gl.POINTS, 0, cloud.count);
    }

    if (drawGlass) {
      gl.depthMask(false);
      gl.useProgram(edgeProg);
      gl.uniformMatrix4fv(gl.getUniformLocation(edgeProg, 'uMVP'), false, mvp);
      gl.uniform3fv(gl.getUniformLocation(edgeProg, 'uCamDir'), camDir);
      gl.uniform1f(gl.getUniformLocation(edgeProg, 'uAtten'), glassAtten);
      gl.uniform1f(gl.getUniformLocation(edgeProg, 'uSweep'), state.glassSweep);
      gl.bindVertexArray(edgeVao);
      gl.drawArrays(gl.TRIANGLES, 0, glass.edgePos.length / 3);
    }
    gl.depthMask(true);
    gl.bindVertexArray(null);

    updateOverlayHighlights(overlay, state, sweepPhase);
  }

  function shouldRun() {
    return !destroyed && currentMode === 'webgl' && !suspended && inViewport && tabVisible;
  }

  function schedule() {
    if (!rafId && shouldRun()) {
      lastTs = 0;
      rafId = requestAnimationFrame(tick);
    }
  }

  function stopLoop() {
    if (rafId) {
      cancelAnimationFrame(rafId);
      rafId = 0;
    }
    lastTs = 0;
  }

  function tick(ts) {
    rafId = 0;
    if (!shouldRun()) return;

    const dt = lastTs ? Math.min(0.05, (ts - lastTs) / 1000) : 0;
    lastTs = ts;
    sweepPhase = (sweepPhase + dt / sweepSeconds) % 1;

    // With the camera aligned, only the SVG changes. Leave the WebGL frame intact.
    if (focusTarget && !transActive && !dragActive && debugState.lockAngleDeg === null) {
      updateOverlayHighlights(overlay, lastFrame, sweepPhase);
      rafId = requestAnimationFrame(tick);
      return;
    }

    let state;
    if (debugState.lockAngleDeg !== null) {
      const a = debugState.lockAngleDeg * DEG;
      const e = debugState.lockAngleDeg === 45 ? NEUTRAL_EL : 0;
      curAz = a;
      curEl = e;
      state = {
        ringAccent: debugState.lockAngleDeg === 0 ? 1 : 0,
        cubeAccent: debugState.lockAngleDeg === 90 ? 1 : 0,
        verifyAccent: debugState.lockAngleDeg === 90 ? 1 : 0,
        glassSweep: -2.2
      };
    } else if (dragActive) {
      curAz += (dragTargetAz - curAz) * 0.36;
      state = stateForAzimuth(curAz);
      curEl = state.el;
    } else if (focusTarget || transActive) {
      const targetAz = focusTarget === 'project-1' ? 0 : focusTarget === 'project-2' ? Math.PI * 0.5 : NEUTRAL_AZ;
      const targetEl = focusTarget ? 0 : NEUTRAL_EL;
      transitionMs += dt * 1000;
      const k = easeInOutCubic(Math.min(transitionMs / transDuration, 1));
      curAz = lerp(fromAz, targetAz, k);
      curEl = lerp(fromEl, targetEl, k);
      if (transitionMs >= transDuration) {
        curAz = targetAz;
        curEl = targetEl;
        transActive = false;
        if (!focusTarget) cycleTime = 0;
      }
      state = {
        ringAccent: lerp(fromFrame.ringAccent, focusTarget === 'project-1' ? 1 : 0, k),
        cubeAccent: lerp(fromFrame.cubeAccent, focusTarget === 'project-2' ? 1 : 0, k),
        verifyAccent: focusTarget === 'project-2'
          ? lerp(fromFrame.verifyAccent, 1, Math.max(0, (k - .5) * 2))
          : lerp(fromFrame.verifyAccent, 0, k),
        glassSweep: -2.2
      };
    } else {
      cycleTime = (cycleTime + dt) % CYCLE_DURATION;
      state = evaluateCycle(cycleTime);

      const pxGoal = state.isNeutralRest ? parallaxTargetX * 2 * DEG : 0;
      const pyGoal = state.isNeutralRest ? parallaxTargetY * 2 * DEG : 0;
      parallaxX += (pxGoal - parallaxX) * 0.1;
      parallaxY += (pyGoal - parallaxY) * 0.1;

      curAz = state.az + parallaxX;
      curEl = state.el + parallaxY;
    }

    renderFrame(curAz, curEl, state);

    if (shouldRun()) {
      rafId = requestAnimationFrame(tick);
    }
  }

  function stateForAzimuth(az) {
    const u = Math.max(0, Math.min(1, az / (Math.PI * 0.5)));
    const ringAccent = Math.max(0, Math.min(1, (0.5 - u) / 0.5));
    const cubeAccent = Math.max(0, Math.min(1, (u - 0.5) / 0.5));
    const verifyAccent = Math.max(0, Math.min(1, (cubeAccent - 0.55) / 0.45));
    const el = NEUTRAL_EL * Math.sin(u * Math.PI);
    return { az, el, ringAccent, cubeAccent, verifyAccent, glassSweep: -2.2, isNeutralRest: false };
  }

  function dragSpan() {
    return Math.max(150, Math.min(260, width * 0.55));
  }

  const onPointerDown = (e) => {
    if (destroyed || currentMode !== 'webgl') return;
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    dragPointerId = e.pointerId;
    dragActive = false;
    dragStartX = e.clientX;
    dragStartY = e.clientY;
    dragStartAz = curAz;
    dragTargetAz = curAz;
    dragLastX = e.clientX;
    dragLastTs = performance.now();
    dragVelX = 0;
  };

  const onPointerMove = (e) => {
    if (dragPointerId !== null && e.pointerId === dragPointerId) {
      const dx = e.clientX - dragStartX;
      const dy = e.clientY - dragStartY;
      if (!dragActive) {
        if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
          dragPointerId = null;
          return;
        }
        if (Math.abs(dx) > 6 && Math.abs(dx) >= Math.abs(dy)) {
          dragActive = true;
          clearTimeout(swipeResumeTimer);
          clearTimeout(focusReleaseTimer);
          focusTarget = null;
          transActive = false;
          parallaxX = parallaxY = 0;
          root.style.cursor = 'grabbing';
          try { stageElement.setPointerCapture(e.pointerId); } catch {}
          schedule();
        }
      }
      if (dragActive) {
        const now = performance.now();
        const dtMs = Math.max(4, now - dragLastTs);
        dragVelX = dragVelX * 0.4 + ((e.clientX - dragLastX) / dtMs) * 0.6;
        dragLastX = e.clientX;
        dragLastTs = now;
        dragTargetAz = Math.max(0, Math.min(Math.PI * 0.5, dragStartAz - (dx / dragSpan()) * (Math.PI * 0.5)));
        schedule();
      }
      return;
    }
    if (focusTarget || e.pointerType === 'touch') return;
    const rect = stageElement.getBoundingClientRect();
    parallaxTargetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
    parallaxTargetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
  };

  const onPointerUp = (e) => {
    if (dragPointerId === null || e.pointerId !== dragPointerId) return;
    const wasDragging = dragActive;
    dragPointerId = null;
    dragActive = false;
    root.style.cursor = 'grab';
    try { stageElement.releasePointerCapture(e.pointerId); } catch {}
    if (!wasDragging) return;

    const projectedAz = curAz - ((dragVelX * 180) / dragSpan()) * (Math.PI * 0.5);
    const snapId = projectedAz < 27 * DEG ? 'project-1' : projectedAz > 63 * DEG ? 'project-2' : null;
    transitionTo(snapId, 480);
    clearTimeout(swipeResumeTimer);
    if (snapId) {
      swipeResumeTimer = setTimeout(() => {
        if (destroyed || dragActive) return;
        focusTarget = null;
        transActive = false;
        cycleTime = snapId === 'project-1' ? 4.2 : 12.2;
        schedule();
      }, 2400);
    }
  };

  const onPointerLeave = () => {
    parallaxTargetX = 0;
    parallaxTargetY = 0;
  };
  function transitionTo(id, duration = 720) {
    if (destroyed || currentMode !== 'webgl') return;
    focusTarget = id;
    fromFrame = lastFrame;
    fromAz = curAz;
    fromEl = curEl;
    transitionMs = 0;
    transDuration = duration;
    transActive = true;
    parallaxX = parallaxY = 0;
    schedule();
  }
  const onVisibility = () => {
    tabVisible = !document.hidden;
    if (!tabVisible) stopLoop();
    else schedule();
  };
  const onContextLost = async (e) => {
    e.preventDefault();
    stopLoop();
    currentMode = 'poster';
    canvas.style.display = 'none';
    overlay.svg.style.display = 'none';
    const posterOk = await loadPoster();
    if (!posterOk) currentMode = 'unavailable';
  };

  stageElement.addEventListener('pointerdown', onPointerDown);
  stageElement.addEventListener('pointermove', onPointerMove, { passive: true });
  stageElement.addEventListener('pointerup', onPointerUp);
  stageElement.addEventListener('pointercancel', onPointerUp);
  stageElement.addEventListener('pointerleave', onPointerLeave);
  document.addEventListener('visibilitychange', onVisibility);
  canvas.addEventListener('webglcontextlost', onContextLost);

  const ro = new ResizeObserver(() => {
    resize();
    if (currentMode === 'webgl' && (!rafId || (focusTarget && !transActive))) {
      renderFrame(curAz, curEl, lastFrame);
      schedule();
    }
  });
  ro.observe(stageElement);

  const io = new IntersectionObserver(
    (entries) => {
      inViewport = entries[0]?.isIntersecting ?? true;
      if (!inViewport) stopLoop();
      else schedule();
    },
    { threshold: 0.01 }
  );
  io.observe(stageElement);

  resize();
  renderFrame(NEUTRAL_AZ, NEUTRAL_EL, lastFrame);
  posterImg.style.opacity = '0';
  schedule();

  return {
    get mode() {
      return currentMode;
    },
    setFocus(id) {
      if (destroyed || currentMode !== 'webgl') return;
      clearTimeout(focusReleaseTimer);
      clearTimeout(swipeResumeTimer);
      if (dragActive) return;

      if (id === 'project-1' || id === 'project-2') {
        transitionTo(id);
      } else {
        focusReleaseTimer = setTimeout(() => transitionTo(null), 400);
      }
    },
    setSuspended(flag) {
      suspended = Boolean(flag);
      if (suspended) stopLoop();
      else schedule();
    },
    destroy() {
      if (destroyed) return;
      destroyed = true;
      stopLoop();
      clearTimeout(focusReleaseTimer);
      clearTimeout(swipeResumeTimer);
      ro.disconnect();
      io.disconnect();
      stageElement.removeEventListener('pointerdown', onPointerDown);
      stageElement.removeEventListener('pointermove', onPointerMove);
      stageElement.removeEventListener('pointerup', onPointerUp);
      stageElement.removeEventListener('pointercancel', onPointerUp);
      stageElement.removeEventListener('pointerleave', onPointerLeave);
      document.removeEventListener('visibilitychange', onVisibility);
      canvas.removeEventListener('webglcontextlost', onContextLost);

      for (const b of buffers) gl.deleteBuffer(b);
      for (const v of vaos) gl.deleteVertexArray(v);
      gl.deleteProgram(faceProg);
      gl.deleteProgram(edgeProg);
      gl.deleteProgram(pointProg);
      root.remove();
    },
    _debug(patch = {}) {
      Object.assign(debugState, patch);
      resize();
      overlay.debugGroup.innerHTML = '';
      if (debugState.showTargetWire && (debugState.lockAngleDeg === 0 || debugState.lockAngleDeg === 90)) {
        overlay.debugGroup.setAttribute('display', '');
        const scale = 380 / (2 * 2.38);
        const segs = debugState.lockAngleDeg === 0 ? ring.segments : diagram.segments;
        for (const s of segs) {
          overlay.debugGroup.appendChild(
            createSvgEl('line', {
              x1: (s.x1 * scale).toFixed(1),
              y1: (-s.y1 * scale).toFixed(1),
              x2: (s.x2 * scale).toFixed(1),
              y2: (-s.y2 * scale).toFixed(1)
            })
          );
        }
      } else {
        overlay.debugGroup.setAttribute('display', 'none');
      }
      if (typeof debugState.lockTimeSec === 'number') {
        cycleTime = ((debugState.lockTimeSec % CYCLE_DURATION) + CYCLE_DURATION) % CYCLE_DURATION;
        sweepPhase = (cycleTime / sweepSeconds) % 1;
        const st = evaluateCycle(cycleTime);
        curAz = st.az;
        curEl = st.el;
        renderFrame(curAz, curEl, st);
        return canvas;
      }
      const lockedState =
        debugState.lockAngleDeg !== null
          ? {
              ringAccent: debugState.lockAngleDeg === 0 ? 1 : 0,
              cubeAccent: debugState.lockAngleDeg === 90 ? 1 : 0,
              verifyAccent: debugState.lockAngleDeg === 90 ? 1 : 0,
              glassSweep: debugState.lockAngleDeg === 45 ? 0.18 : -2.2
            }
          : evaluateCycle(cycleTime);
      renderFrame(
        debugState.lockAngleDeg !== null ? debugState.lockAngleDeg * DEG : curAz,
        debugState.lockAngleDeg === 45 ? NEUTRAL_EL : debugState.lockAngleDeg !== null ? 0 : curEl,
        lockedState
      );
      return canvas;
    }
  };
}
