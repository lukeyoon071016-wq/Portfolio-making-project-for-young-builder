const body = document.body;
const canvas = document.querySelector('#world');
const toggle = document.querySelector('#toggle');
const reset = document.querySelector('#reset');
const pause = document.querySelector('#pause');
const preview = document.querySelector('#preview');
const links = new Map([...document.querySelectorAll('.project')].map(a => [a.dataset.project, a]));
const mobile = matchMedia('(max-width: 800px)');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
const capture = Boolean(window.CAPTURE);
const clamp = (v, min = 0, max = 1) => Math.max(min, Math.min(max, v));
const mix = (a, b, t) => a + (b - a) * t;
const ease = t => t * t * (3 - 2 * t);
const shortest = radians => Math.atan2(Math.sin(radians), Math.cos(radians));

// nx and ny locate the origin inside the close-up frame, independently of orientation.
const front = { yaw:0, pitch:0, spin:null, zoom:0, orbit:0, nx:.30, ny:.30 };
const pose = { ...front };
let saved = { ...front };
let active = null, near = false, orbited = false, displaced = false;
let renderer, loading, drag, pending, flight, fit, glide, glint;
const returnDelay = 1500;
let returnTimer = 0, touching = false;
let paused = false, suspended = document.hidden || !!document.querySelector('dialog[open]');
let request = 0, dirty = false, clock = 0, last = 0, previousZoom = -1, latest;
let contextLost = false;
window.planetReady = false;
window.planetState = () => ({ ...latest, spin:latest?.spin?.slice() ?? null });
body.classList.toggle('capture', capture);

function layout() {
  if (pose.zoom !== previousZoom) {
    previousZoom = pose.zoom;
    const expand = ease(clamp((pose.zoom - .14) / .69));
    body.style.setProperty('--zoom', pose.zoom);
    body.style.setProperty('--expand', expand);
    body.style.setProperty('--rows', `${expand}fr`);
  }
  const { width, height } = canvas.getBoundingClientRect();
  const { yaw, pitch, zoom, orbit, nx, ny } = pose;
  const phone = mobile.matches;
  const side = phone ? width : Math.min(width * .64, height);
  const base = phone ? Math.min(width, height) : Math.min(width * .5983, height * 1.064);
  const fitSize = phone ? base : Math.min(width * .56, height * .865);
  const x = width * (phone ? .5 : .66113);
  const y = height * (phone ? .5 : mix(.55266, .5, orbit));
  // The desktop poster is right-aligned and vertically centered. On a phone the
  // local canvas itself becomes the 1170:720 frame as the camera approaches.
  const targetX = phone ? (nx + .01) * width : width - side + nx * side;
  const targetY = phone ? ny * height : (height - side) / 2 + ny * side;
  return {
    yaw, pitch, spin:pose.spin, zoom, orbit, active, time:clock / 1000, width, height,
    cx:mix(x, targetX, zoom), cy:mix(y, targetY, zoom),
    restDiameter:phone ? width*.84 : base,
    diameter:mix(mix(base, fitSize, orbit), side * (phone ? 1.76 : 2.62), zoom),
    emphasis:active ? glint?.value ?? .32 : 0
  };
}

function paint() {
  dirty = false;
  latest = layout();
  if (!renderer || suspended || !latest.width || !latest.height) return;
  try {
    // The canvas can span the page. Only the visible globe owns single-finger
    // drags, so swiping its empty margins still scrolls the document.
    const clip=`circle(${latest.diameter/2+6}px at ${latest.cx}px ${latest.cy}px)`;
    if (canvas._clip !== clip) {
      canvas.style.setProperty('--globe', clip);
      canvas._clip = clip;
    }
    renderer.draw(latest);
    if (!body.classList.contains('live')) {
      body.classList.add('live');
      canvas.tabIndex = 0;
      updateTools();
    }
  } catch (error) {
    fallback(error);
  }
}

function closeUp() {
  const target = { ...front, zoom:1 };
  if (!renderer || !active) return target;
  const aim = renderer.aim(active);
  // Only partly face a front plate. The rest of the pan frames the rim and
  // leaves the spiral in shot. A future back plate needs the full rotation.
  const frontPlate = Math.cos(aim.yaw) * Math.cos(aim.pitch) > 0;
  target.yaw = frontPlate ? aim.yaw * .42 : aim.yaw;
  target.pitch = frontPlate ? aim.pitch * .42 : aim.pitch;
  target.nx = clamp(.5 + 1.1 * Math.sin(aim.yaw - target.yaw), .15, .90);
  target.ny = clamp(.5 + 1.14 * Math.sin(aim.pitch - target.pitch), .14, .86);
  return target;
}

function travel(to, duration, approach = false) {
  flight = fit = glide = null;
  if (!renderer || paused || duration <= 0) {
    Object.assign(pose, to);
  } else {
    const arc = !active && !pose.spin && !to.spin && pose.yaw === 0 && pose.pitch === 0 && to.yaw === 0 && to.pitch === 0
      && Math.abs(pose.zoom - to.zoom) === 1;
    flight = { from:{ ...pose }, to, duration, start:clock, approach, arc };
  }
  invalidate();
}

// Leave the GPU idle while waiting. A new grab, including one halfway
// through a return, takes over at the exact orientation currently on screen.
function cancelReturn() {
  clearTimeout(returnTimer);
  if (flight?.automatic) flight = null;
}
function canReturn() {
  return renderer && !drag && !touching && !paused && !suspended && !flight?.automatic
    && (near ? displaced : orbited);
}
function armReturn() {
  clearTimeout(returnTimer);
  if (!canReturn()) return;
  returnTimer = setTimeout(() => {
    if (!canReturn()) return;
    // Keep an intentional close-up open. Only undo the manual rotation.
    if (!near) {
      glint = null;
      mark(null);
    }
    travel(near ? closeUp() : front, 820);
    flight.automatic = true;
  }, returnDelay);
}

function advance() {
  if (flight) {
    const { from, to, start, duration, approach } = flight;
    const t = clamp((clock - start) / duration);
    const amount = ease(t);
    const turn = approach ? ease(clamp((t - .22) / .78)) : amount;
    for (const key of Object.keys(to)) {
      if (key === 'spin') pose.spin = from.spin || to.spin ? renderer.between(from,to,turn) : null;
      else if (key === 'yaw') pose.yaw = from.yaw + shortest(to.yaw - from.yaw) * turn;
      else pose[key] = mix(from[key], to[key], key === 'pitch' ? turn : amount);
    }
    if (flight.arc) {
      const offset = Math.sin(Math.PI * ease(clamp(((approach ? t : 1 - t) - .22) / .78)));
      pose.yaw = -.05 * offset;
      pose.pitch = -.023 * offset;
    }
    if (t === 1) {
      Object.assign(pose, to);
      if (flight.automatic) {
        displaced = false;
        if (!near) {
          orbited = false;
          saved = { ...front };
        }
        updateTools();
      }
      flight = null;
    }
  }
  if (fit) {
    const t = clamp((clock - fit.start) / 330);
    pose.orbit = mix(fit.from, 1, ease(t));
    if (t === 1) fit = null;
  }
  if (glide) {
    const t = clamp((clock - glide.start) / 240);
    const f = 1 - (1 - t) ** 3;
    Object.assign(pose,renderer.turn(glide.from,glide.dx*f,glide.dy*f));
    if (t === 1) glide = null;
  }
  if (glint) {
    const t = clamp((clock - glint.start) / 750);
    glint.value = t < .36 ? ease(t / .36) : mix(1, .32, ease((t - .36) / .64));
    if (t === 1) glint = null;
  }
}

// The clock only advances on requested frames. No background loop, including
// while a reader covers the planet or a tab is hidden.
function moving() { return !paused && (flight || fit || glide || glint); }
function schedule() {
  if (capture || suspended || request || (!dirty && !moving())) return;
  if (!last) last = performance.now();
  request = requestAnimationFrame(frame);
}
function invalidate() {
  dirty = true;
  if (!renderer) paint();
  else schedule();
}
function frame(ms) {
  request = 0;
  if (suspended) {
    last = ms;
    return;
  }
  if (!paused) clock += Math.max(0, ms - last);
  last = ms;
  if (capture && pending && clock >= pending.at) select(pending.id, pending.at);
  if (moving()) {
    advance();
    dirty = true;
  }
  if (dirty) paint();
  if (!capture && !moving()) last = 0;
  schedule();
}
function stopFrame() {
  cancelAnimationFrame(request);
  request = 0;
  if (!capture) last = 0;
}

function clearPending() {
  clearTimeout(pending?.timer);
  pending = null;
}
function mark(id) {
  active = id;
  for (const [key, link] of links) link.classList.toggle('selected', key === id);
  preview.replaceChildren();
  if (id) preview.append(links.get(id).querySelector('.facts > div').cloneNode(true));
}
function select(id, start = clock) {
  clearPending();
  if (suspended || drag || (active === id && !displaced)) return;
  cancelReturn();
  mark(id);
  displaced = false;
  glint = renderer && !paused ? { start, value:0 } : null;
  if (near) {
    travel(closeUp(), 550);
  } else if (orbited && renderer) {
    const aim = renderer.aim(id);
    const facing = renderer.facing(pose,aim);
    if (facing < .35 || flight || glide) {
      travel({ ...front, orbit:1, yaw:aim.yaw, pitch:aim.pitch }, 550);
    } else invalidate();
  } else invalidate();
  armReturn();
}
function hover(id) {
  if (suspended || drag) return;
  clearPending();
  if (paused || reduced.matches) return select(id);
  pending = { id, at:clock + 120 };
  if (!capture) pending.timer = setTimeout(() => select(id), 120);
}
for (const [id, link] of links) {
  // A row can slide under a stationary pointer as the index expands.
  // Only an actual pointer move or a keyboard focus should select a region.
  link.addEventListener('pointermove', event => {
    if (event.pointerType === 'touch' || link.classList.contains('pointed')) return;
    link.classList.add('pointed');
    hover(id);
  });
  link.addEventListener('focus', () => {
    if (link.matches(':focus-visible')) hover(id);
  });
  for (const type of ['pointerleave', 'blur']) {
    link.addEventListener(type, () => {
      link.classList.remove('pointed');
      if (pending?.id === id) clearPending();
    });
  }
}

function watchPoster(img) {
  const update = () => { img.hidden = img.complete && !img.naturalWidth; };
  img.addEventListener('error', update);
  img.addEventListener('load', update);
  update();
}
watchPoster(document.querySelector('.hero-poster img'));
function loadSurfacePoster() {
  if (document.querySelector('.surface-poster')) return;
  const content = document.querySelector('#surface-poster').content.cloneNode(true);
  const img = content.querySelector('img');
  canvas.before(content);
  watchPoster(img);
}
function updateTools() {
  body.classList.toggle('surface', near);
  body.classList.toggle('orbit', orbited && !near);
  reset.hidden = !renderer || !(orbited || (near && displaced));
  toggle.setAttribute('aria-expanded', String(near));
  toggle.querySelector('span').textContent = near ? '행성으로 돌아가기' : '표면 탐색';
  toggle.querySelector('g circle').style.display = near ? 'none' : '';
  toggle.querySelector('path').setAttribute('d', near ? 'M31 22H13m7-7-7 7 7 7' : 'm25 25 5 5');
  for (const link of links.values()) link.querySelector('.facts').setAttribute('aria-hidden', String(!near));
}
function endDrag() {
  if (!drag) return;
  const id = drag.id;
  drag = null;
  if (canvas.hasPointerCapture(id)) canvas.releasePointerCapture(id);
  canvas.classList.remove('dragging');
  armReturn();
}
toggle.addEventListener('click', () => {
  clearPending();
  endDrag();
  cancelReturn();
  near = !near;
  if (near) {
    // Reversing a retreat should still lead back to the original bearing.
    if (pose.zoom === 0) saved = { ...pose };
    if (!renderer) loadSurfacePoster();
  }
  displaced = !near && orbited;
  updateTools();
  travel(near ? closeUp() : saved, Math.abs(Number(near) - pose.zoom) * 900, near);
  armReturn();
  if (mobile.matches) window.scrollTo({ top:0, behavior:'instant' });
});
function restoreFront() {
  clearPending();
  endDrag();
  cancelReturn();
  if (document.activeElement === reset) canvas.focus({ preventScroll:true });
  near = orbited = displaced = false;
  saved = { ...front };
  glint = null;
  mark(null);
  updateTools();
  travel(front, pose.zoom ? 900 : 550);
}
reset.addEventListener('click', restoreFront);
pause.addEventListener('click', () => {
  paused = !paused;
  if (paused) cancelReturn();
  else armReturn();
  body.classList.toggle('paused', paused);
  pause.title = paused ? '동작 재개' : '동작 정지';
  pause.setAttribute('aria-label', pause.title);
  pause.querySelector('path').setAttribute('d', paused
    ? 'M5 3l12 7-12 7z' : 'M5 4h3v12H5zm7 0h3v12h-3z');
  stopFrame();
  schedule();
});

function rotate(dx, dy) {
  clearPending();
  if (!drag) cancelReturn();
  if (flight) {
    // Manual interaction takes over at the current angle. Let the change in
    // distance finish, unless motion has explicitly been stopped.
    const { yaw, pitch, spin, ...distance } = flight.to;
    flight.arc = false;
    if (paused) Object.assign(pose, distance);
    else flight.to = distance;
    if (paused || !Object.keys(distance).length) flight = null;
  }
  glide = null;
  Object.assign(pose,renderer.turn(pose,dx,dy));
  if (!near && pose.orbit < 1) {
    if (flight) delete flight.to.orbit;
    if (paused) {
      pose.orbit = 1;
      fit = null;
    } else fit ??= { start:clock, from:pose.orbit };
  }
  if (!near) orbited = true;
  if (!displaced) {
    displaced = true;
    updateTools();
  }
  invalidate();
  if (!drag) armReturn();
}
canvas.addEventListener('pointerdown', event => {
  if (!event.isPrimary) return endDrag();
  if (!renderer || event.button !== 0 || suspended) return;
  const rect = canvas.getBoundingClientRect();
  const x = event.clientX - rect.left, y = event.clientY - rect.top;
  if (Math.hypot(x - latest.cx, y - latest.cy) > latest.diameter / 2 + 5) return;
  if (near && !mobile.matches && x < rect.width - Math.min(rect.width * .64, rect.height)) return;
  clearPending();
  cancelReturn();
  glide = null;
  if (event.isTrusted) canvas.setPointerCapture(event.pointerId);
  const touch = event.pointerType === 'touch';
  const span = touch ? Math.min(latest.diameter,rect.width) * .78 : latest.diameter * .87;
  drag = { id:event.pointerId, x:event.clientX, y:event.clientY, time:event.timeStamp,
    scale:Math.PI / span, moved:false };
});
canvas.addEventListener('pointermove', event => {
  if (drag?.id !== event.pointerId) return;
  const dx = event.clientX - drag.x, dy = event.clientY - drag.y;
  if (!drag.moved) {
    if (Math.hypot(dx, dy) < 6) return;
    drag.moved = true;
    canvas.classList.add('dragging');
  }
  const yaw = dx * drag.scale;
  const pitch = dy * drag.scale;
  const dt = Math.max(12, event.timeStamp - drag.time);
  drag.dx = clamp(yaw * 75 / dt, -.38, .38);
  drag.dy = clamp(pitch * 75 / dt, -.27, .27);
  drag.x = event.clientX;
  drag.y = event.clientY;
  drag.time = event.timeStamp;
  rotate(yaw, pitch);
});
// A second finger hands control back to native pinch zoom, even when it
// lands outside the clipped globe.
document.addEventListener('pointerdown', event => {
  if (event.pointerType === 'touch' && !event.isPrimary) endDrag();
}, true);
// Native pinch zoom can cancel the pointer long before the fingers lift.
canvas.addEventListener('touchstart', () => {
  touching = true;
  cancelReturn();
}, {passive:true});
for (const type of ['touchend','touchcancel']) {
  document.addEventListener(type, event => {
    if (!touching || event.touches.length) return;
    touching = false;
    armReturn();
  }, {passive:true,capture:true});
}
canvas.addEventListener('pointerup', event => {
  if (drag?.id !== event.pointerId) return;
  const { moved, time, dx, dy, x, y } = drag;
  endDrag();
  if (moved) {
    if (!paused && event.timeStamp - time < 85 && (dx || dy)) {
      glide = { from:{...pose}, dx, dy, start:clock };
      schedule();
    }
    return;
  }
  if (Math.hypot(event.clientX - x, event.clientY - y) >= 6) return;
  const rect = canvas.getBoundingClientRect();
  const id = renderer.pick(event.clientX - rect.left, event.clientY - rect.top);
  if (links.has(id)) {
    if (event.pointerType !== 'touch') canvas.focus({ preventScroll:true });
    location.hash = id;
  }
});
for (const type of ['pointercancel', 'lostpointercapture']) {
  canvas.addEventListener(type, event => { if (drag?.id === event.pointerId) endDrag(); });
}
canvas.addEventListener('keydown', event => {
  if (!renderer || suspended || event.altKey || event.metaKey || event.ctrlKey) return;
  const step = Math.PI / 12;
  const turn = { ArrowLeft:[-step,0], ArrowRight:[step,0], ArrowUp:[0,-step], ArrowDown:[0,step] }[event.key];
  if (turn) rotate(...turn);
  else if (event.key === 'Home') restoreFront();
  else if (event.key === ' ') { if (!event.repeat) pause.click(); }
  else return;
  event.preventDefault();
});

function syncDialogs() {
  suspended = document.hidden || !!document.querySelector('dialog[open]');
  if (suspended) {
    clearPending();
    endDrag();
    cancelReturn();
    stopFrame();
  } else {
    if (renderer && !body.classList.contains('live')) dirty = true;
    armReturn();
    schedule();
  }
}
const dialogs = new MutationObserver(syncDialogs);
for (const dialog of document.querySelectorAll('dialog')) {
  dialogs.observe(dialog, { attributeFilter:['open'] });
}
document.addEventListener('visibilitychange', syncDialogs);
window.addEventListener('resize', invalidate);

function fallback(error) {
  stopFrame();
  endDrag();
  cancelReturn();
  renderer?.dispose?.();
  renderer = flight = fit = glide = glint = null;
  body.classList.remove('live');
  body.classList.add('still');
  pause.hidden = true;
  canvas.tabIndex = -1;
  saved = { ...front };
  orbited = displaced = false;
  if (near) loadSurfacePoster();
  Object.assign(pose, front, { zoom:Number(near) });
  updateTools();
  paint();
  window.planetReady = true;
  if (error) console.warn('정지 화면으로 전환합니다.', error);
}
async function start() {
  if (reduced.matches || contextLost) return fallback();
  if (loading || renderer) return;
  loading = true;
  body.classList.remove('still');
  pause.hidden = false;
  try {
    const {create} = await import('./planet/world.js?v=stamp11');
    if (reduced.matches || contextLost) return fallback();
    renderer=await create(canvas);
    if (reduced.matches || contextLost) return fallback();
    if (near && active) Object.assign(pose, closeUp());
    paint();
    window.planetReady = true;
  } catch (error) {
    fallback(error);
  } finally {
    loading = false;
  }
}
canvas.addEventListener('webglcontextlost', () => {
  contextLost = true;
  fallback();
});
reduced.addEventListener('change', start);
paint();
start().then(() => { if (capture) window.planetFrame = frame; });
