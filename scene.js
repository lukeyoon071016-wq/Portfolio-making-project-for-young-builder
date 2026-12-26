const projects = document.querySelector('#projects');
const stage = document.querySelector('#hero-stage');
const poster = projects.querySelector('picture img');
const links = [...projects.querySelectorAll('.project')];
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let hero;
let generation = 0;
let hovered;
let selected;

function showFallback() {
  projects.dataset.view = poster.complete && !poster.naturalWidth ? 'cards' : 'poster';
}

// Keep the responsive picture available even if loading the WebGL module fails.
for (const type of ['load', 'error']) {
  poster.addEventListener(type, () => {
    if (!hero) showFallback();
  });
}

function syncFocus() {
  const keyboard = links.find(link => link.matches(':focus-visible'));
  const active = keyboard || hovered;
  if (active === selected) return;
  selected = active;
  for (const link of links) link.classList.toggle('selected', link === active);
  hero?.setFocus(active?.hash.slice(1) ?? null);
}

for (const link of links) {
  link.addEventListener('focus', syncFocus);
  link.addEventListener('blur', syncFocus);
  link.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    hovered = link;
    syncFocus();
  });
  link.addEventListener('pointerleave', () => {
    if (hovered === link) hovered = null;
    syncFocus();
  });
}

function syncDialogs() {
  const open = Boolean(document.querySelector('dialog[open]'));
  hero?.setSuspended(open);
  if (open) hovered = null;
  syncFocus();
}
const dialogs = new MutationObserver(syncDialogs);
for (const dialog of document.querySelectorAll('dialog')) {
  dialogs.observe(dialog, { attributeFilter: ['open'] });
}

function resetScene() {
  generation++;
  hero?.destroy();
  hero = null;
  stage.replaceChildren();
  showFallback();
}

async function startScene() {
  resetScene();
  if (reduced.matches) return;
  const current = generation;
  try {
    const { mountHero } = await import('./two-views/hero.js');
    if (generation !== current) return;
    const instance = await mountHero(stage, { motion: 'auto', quality: 'auto' });
    if (generation !== current || instance.mode !== 'webgl') {
      instance.destroy();
      return;
    }
    hero = instance;
    projects.dataset.view = 'webgl';
    stage.querySelector('canvas').addEventListener('webglcontextlost', resetScene, { once: true });
    syncDialogs();
    if (selected) hero.setFocus(selected.hash.slice(1));
  } catch (error) {
    if (generation === current) resetScene();
    console.warn('3D 장면을 불러오지 못해 정지 화면을 표시합니다.', error);
  }
}

reduced.addEventListener('change', startScene);
startScene();
