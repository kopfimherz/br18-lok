import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { CSS2DRenderer, CSS2DObject } from 'three/addons/renderers/CSS2DRenderer.js';
import { buildModel } from './model.js';
import { PARTS, CATEGORIES, SPEC } from './data.js';

const partById = new Map(PARTS.map((p) => [p.id, p]));
const catName = (id) => CATEGORIES.find((c) => c.id === id)?.name ?? '';

const $ = (id) => document.getElementById(id);

const container = $('scene');
const renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.ACESFilmicToneMapping;
renderer.toneMappingExposure = 1.25;
container.appendChild(renderer.domElement);

const labelRenderer = new CSS2DRenderer();
labelRenderer.setSize(window.innerWidth, window.innerHeight);
labelRenderer.domElement.id = 'labels';
container.appendChild(labelRenderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x222c3e);
scene.fog = new THREE.Fog(0x222c3e, 45, 110);

const camera = new THREE.PerspectiveCamera(42, window.innerWidth / window.innerHeight, 0.1, 300);

const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.08;
controls.minDistance = 2.5;
controls.maxDistance = 70;
controls.maxPolarAngle = Math.PI * 0.495;

scene.add(new THREE.HemisphereLight(0xcddfff, 0x20242c, 1.0));
const key = new THREE.DirectionalLight(0xfff2e0, 2.0);
key.position.set(12, 18, 10);
scene.add(key);
const fill = new THREE.DirectionalLight(0x9db4ff, 0.55);
fill.position.set(-14, 8, -12);
scene.add(fill);
const rim = new THREE.DirectionalLight(0xffffff, 0.7);
rim.position.set(-6, 10, 14);
scene.add(rim);
const rim2 = new THREE.DirectionalLight(0xbfd4ff, 0.5);
rim2.position.set(-14, 6, -10);
scene.add(rim2);

const { root, explodeGroups, labels } = buildModel();
scene.add(root);

const meshesByPart = new Map();
const shells = [];
const pickables = [];
root.updateMatrixWorld(true);
root.traverse((o) => {
  if (!o.isMesh) return;
  let p = o;
  while (p && !p.userData.partId) p = p.parent;
  if (!p) return;
  const id = p.userData.partId;
  o.userData.partId = id;
  o.material = o.material.clone();
  o.userData.baseEmissive = o.material.emissive ? o.material.emissive.getHex() : 0;
  o.userData.baseEmissiveIntensity = o.material.emissiveIntensity ?? 1;
  if (!meshesByPart.has(id)) meshesByPart.set(id, []);
  meshesByPart.get(id).push(o);
  pickables.push(o);
  if (o.userData.shell) shells.push(o);
});

const labelObjects = [];
for (const L of labels) {
  const div = document.createElement('button');
  div.className = 'label' + (L.interior ? ' interior' : '');
  div.textContent = L.text;
  div.addEventListener('click', (e) => {
    e.stopPropagation();
    selectPart(L.id, { focus: false });
  });
  const obj = new CSS2DObject(div);
  obj.position.set(L.pos[0], L.pos[1], L.pos[2]);
  root.add(obj);
  labelObjects.push({ ...L, obj });
}

const state = { selected: null, xray: false, explode: 0, labelsOn: false };

const VIEWS = {
  '3/4': { pos: [16, 9.5, 18], target: [-3, 1.8, 0] },
  side: { pos: [-3, 3.5, 26], target: [-3, 2.0, 0] },
  front: { pos: [26, 5, 0.01], target: [1, 2.2, 0] },
  top: { pos: [-3, 34, 0.01], target: [-3, 0, 0] },
  cab: { pos: [-12.5, 5.5, 7], target: [-5.6, 2.7, 0] },
};

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
let camAnim = null;

function animateCamera(toPos, toTarget, dur = 0.8) {
  if (reduceMotion.matches) {
    camera.position.copy(toPos);
    controls.target.copy(toTarget);
    controls.update();
    camAnim = null;
    return;
  }
  camAnim = {
    t: 0,
    dur,
    fromPos: camera.position.clone(),
    toPos: toPos.clone(),
    fromTarget: controls.target.clone(),
    toTarget: toTarget.clone(),
  };
}

function setView(name) {
  const v = VIEWS[name];
  if (!v) return;
  animateCamera(new THREE.Vector3(...v.pos), new THREE.Vector3(...v.target));
}

controls.addEventListener('start', () => {
  camAnim = null;
});

function focusPart(id) {
  const meshes = meshesByPart.get(id);
  if (!meshes || !meshes.length) return;
  root.updateMatrixWorld(true);
  const box3 = new THREE.Box3();
  for (const m of meshes) box3.expandByObject(m);
  if (box3.isEmpty()) return;
  const center = box3.getCenter(new THREE.Vector3());
  const size = box3.getSize(new THREE.Vector3());
  const radius = Math.max(size.length() * 0.5, 0.6);
  const dir = camera.position.clone().sub(controls.target);
  if (dir.lengthSq() < 0.0001) dir.set(1, 0.5, 1);
  dir.normalize();
  const dist = Math.min(Math.max(radius * 2.6, 2.2), 30);
  animateCamera(center.clone().addScaledVector(dir, dist), center);
}

function restorePart(id) {
  for (const m of meshesByPart.get(id) || []) {
    m.material.emissive.setHex(m.userData.baseEmissive);
    m.material.emissiveIntensity = m.userData.baseEmissiveIntensity;
  }
}

function selectPart(id, { focus = false } = {}) {
  const data = partById.get(id);
  if (!data) return;
  if (state.selected) restorePart(state.selected);
  state.selected = id;
  for (const m of meshesByPart.get(id) || []) {
    m.material.emissive.setHex(0xffa526);
    m.material.emissiveIntensity = 0.55;
  }
  $('info-cat').textContent = catName(data.cat);
  $('info-name').textContent = data.name;
  $('info-desc').textContent = data.desc;
  $('info-interior').hidden = !data.interior;
  $('info-facts').replaceChildren(
    ...data.facts.map((f) => {
      const li = document.createElement('li');
      li.textContent = f;
      return li;
    })
  );
  $('info').classList.add('open');
  for (const b of $('parts-list').querySelectorAll('button[data-id]')) {
    b.classList.toggle('active', b.dataset.id === id);
  }
  if (focus) focusPart(id);
}

function clearSelection() {
  if (state.selected) restorePart(state.selected);
  state.selected = null;
  $('info').classList.remove('open');
  for (const b of $('parts-list').querySelectorAll('button[data-id]')) b.classList.remove('active');
}

function updateLabelVisibility() {
  const openMode = state.xray || state.explode > 0.15;
  for (const L of labelObjects) {
    L.obj.visible = state.labelsOn && (L.interior ? openMode : !(openMode && L.shell));
  }
}

function setXray(on) {
  state.xray = on;
  for (const m of shells) {
    const mat = m.material;
    mat.transparent = on;
    mat.opacity = on ? 0.13 : 1;
    mat.depthWrite = !on;
    mat.needsUpdate = true;
    m.renderOrder = on ? 2 : 0;
  }
  $('btn-xray').setAttribute('aria-pressed', String(on));
  updateLabelVisibility();
}

function setExplode(t) {
  state.explode = t;
  for (const g of explodeGroups) {
    g.object.position.copy(g.dir).multiplyScalar(g.dist * t);
  }
  updateLabelVisibility();
}

function setLabels(on) {
  state.labelsOn = on;
  $('btn-labels').setAttribute('aria-pressed', String(on));
  updateLabelVisibility();
}

const ray = new THREE.Raycaster();
const pointer = new THREE.Vector2();
let downInfo = null;

renderer.domElement.addEventListener('contextmenu', (e) => e.preventDefault());
renderer.domElement.addEventListener('pointerdown', (e) => {
  downInfo = { x: e.clientX, y: e.clientY, t: performance.now() };
});
renderer.domElement.addEventListener('pointerup', (e) => {
  if (!downInfo) return;
  const dist = Math.hypot(e.clientX - downInfo.x, e.clientY - downInfo.y);
  const dt = performance.now() - downInfo.t;
  downInfo = null;
  if (dist > 12 || dt > 600) return;
  const r = renderer.domElement.getBoundingClientRect();
  pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(pointer, camera);
  const hits = ray.intersectObjects(pickables, false);
  if (!hits.length) {
    clearSelection();
    return;
  }
  const openMode = state.xray || state.explode > 0.15;
  let hit = hits[0];
  if (openMode) {
    const nonShell = hits.find((h) => !h.object.userData.shell);
    if (nonShell) hit = nonShell;
  }
  selectPart(hit.object.userData.partId, { focus: false });
});

function openModal(id) {
  $(id).hidden = false;
}
function closeModal(id) {
  $(id).hidden = true;
}

const partsList = $('parts-list');
for (const cat of CATEGORIES) {
  const h = document.createElement('h3');
  h.textContent = cat.name;
  partsList.appendChild(h);
  for (const p of PARTS.filter((pp) => pp.cat === cat.id)) {
    const b = document.createElement('button');
    b.dataset.id = p.id;
    b.className = 'part-item';
    const strong = document.createElement('strong');
    strong.textContent = p.name;
    const span = document.createElement('span');
    span.textContent = p.short;
    b.append(strong, span);
    if (p.interior) {
      const badge = document.createElement('em');
      badge.textContent = 'Im Inneren';
      b.appendChild(badge);
    }
    b.addEventListener('click', () => {
      closeModal('modal-parts');
      selectPart(p.id, { focus: true });
    });
    partsList.appendChild(b);
  }
}

const specBody = $('spec-body');
const specTable = document.createElement('table');
for (const [k, v] of SPEC.rows) {
  const tr = document.createElement('tr');
  const th = document.createElement('th');
  th.textContent = k;
  const td = document.createElement('td');
  td.textContent = v;
  tr.append(th, td);
  specTable.appendChild(tr);
}
specBody.appendChild(specTable);
const specNote = document.createElement('p');
specNote.className = 'note';
specNote.textContent = SPEC.note;
specBody.appendChild(specNote);
$('spec-title').textContent = SPEC.title;

$('btn-parts').addEventListener('click', () => openModal('modal-parts'));
$('btn-spec').addEventListener('click', () => openModal('modal-spec'));
$('btn-help').addEventListener('click', () => openModal('modal-help'));
$('btn-labels').addEventListener('click', () => setLabels(!state.labelsOn));
$('btn-xray').addEventListener('click', () => setXray(!state.xray));
$('btn-reset').addEventListener('click', () => setView('3/4'));
$('btn-explode').addEventListener('click', () => {
  const bar = $('explodebar');
  bar.hidden = !bar.hidden;
  $('btn-explode').setAttribute('aria-pressed', String(!bar.hidden));
  if (bar.hidden) {
    $('explode').value = 0;
    $('explodeval').textContent = '0 %';
    setExplode(0);
  }
});
$('explode').addEventListener('input', (e) => {
  const v = Number(e.target.value);
  $('explodeval').textContent = v + ' %';
  setExplode(v / 100);
});
$('info-close').addEventListener('click', clearSelection);

const grabber = $('info-grabber');
let grabStartY = null;
grabber.addEventListener('pointerdown', (e) => {
  grabStartY = e.clientY;
  grabber.setPointerCapture(e.pointerId);
});
grabber.addEventListener('pointerup', (e) => {
  if (grabStartY !== null && e.clientY - grabStartY > 50) clearSelection();
  grabStartY = null;
});
grabber.addEventListener('pointercancel', () => {
  grabStartY = null;
});
$('info-focus').addEventListener('click', () => {
  if (state.selected) focusPart(state.selected);
});
for (const b of document.querySelectorAll('[data-view]')) {
  b.addEventListener('click', () => setView(b.dataset.view));
}
for (const m of document.querySelectorAll('.modal')) {
  m.addEventListener('click', (e) => {
    if (e.target === m) m.hidden = true;
  });
  m.querySelector('.modal-close').addEventListener('click', () => {
    m.hidden = true;
  });
}
window.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  for (const m of document.querySelectorAll('.modal')) m.hidden = true;
  clearSelection();
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  labelRenderer.setSize(window.innerWidth, window.innerHeight);
});

updateLabelVisibility();
setView('3/4');
camera.position.set(...VIEWS['3/4'].pos);
controls.target.set(...VIEWS['3/4'].target);
controls.update();
camAnim = null;

const clock = new THREE.Clock();
let firstFrame = true;

function animate() {
  requestAnimationFrame(animate);
  const dt = Math.min(clock.getDelta(), 0.1);
  if (camAnim) {
    camAnim.t += dt / camAnim.dur;
    const t = Math.min(camAnim.t, 1);
    const k = t * t * (3 - 2 * t);
    camera.position.lerpVectors(camAnim.fromPos, camAnim.toPos, k);
    controls.target.lerpVectors(camAnim.fromTarget, camAnim.toTarget, k);
    if (t >= 1) camAnim = null;
  }
  controls.update();
  renderer.render(scene, camera);
  labelRenderer.render(scene, camera);
  if (firstFrame) {
    firstFrame = false;
    $('loading').classList.add('hidden');
    window.__br18.ready = true;
  }
}

window.__br18 = {
  ready: false,
  _scene: scene,
  _root: root,
  _camera: camera,
  _controls: controls,
  partIds: PARTS.map((p) => p.id),
  selectPart: (id) => selectPart(id, { focus: false }),
  focusPart,
  clearSelection,
  setXray,
  setExplode: (t) => {
    $('explodebar').hidden = false;
    $('btn-explode').setAttribute('aria-pressed', 'true');
    $('explode').value = String(Math.round(t * 100));
    $('explodeval').textContent = Math.round(t * 100) + ' %';
    setExplode(t);
  },
  setLabels,
  setView,
  getState: () => ({ ...state }),
  debugProject: (id) => {
    const meshes = meshesByPart.get(id);
    if (!meshes || !meshes.length) return null;
    root.updateMatrixWorld(true);
    const box3 = new THREE.Box3();
    for (const m of meshes) box3.expandByObject(m);
    const c = box3.getCenter(new THREE.Vector3()).project(camera);
    const r = renderer.domElement.getBoundingClientRect();
    return { x: r.left + ((c.x + 1) / 2) * r.width, y: r.top + ((1 - c.y) / 2) * r.height };
  },
};

window.addEventListener('error', (e) => {
  const el = $('loading');
  el.classList.remove('hidden');
  el.querySelector('p').textContent = 'Fehler beim Laden: ' + (e.message || 'unbekannt');
});

animate();
