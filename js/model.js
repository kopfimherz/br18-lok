import * as THREE from 'three';

const DRIVER_R = 1.905 / 2;
const LEAD_R = 1.065 / 2;
const CRANK_R = 0.63 / 2;
const BOILER_Y = 2.75;
const ROD_Z = 1.02;
const WHEEL_Z = 0.73;

const X = {
  lead1: 6.0, lead2: 3.9,
  c1: 1.85, c2: -0.2, c3: -2.25,
  trail: -5.38,
  smokeboxRear: 3.6, smokeboxFront: 6.2,
  boilerRear: -2.6,
  fireboxRear: -4.9,
  cabRear: -6.94,
  tenderFront: -7.7, tenderRear: -15.4,
};

const std = (color, roughness, metalness) =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness });

const M = {
  boiler: std(0x383e47, 0.5, 0.45),
  smokebox: std(0x2b2f36, 0.6, 0.4),
  frame: std(0x1e2126, 0.7, 0.3),
  wheel: std(0x8a2a2a, 0.55, 0.35),
  tire: std(0x9a9da3, 0.4, 0.7),
  rod: std(0xb9bcc2, 0.35, 0.75),
  brass: std(0xb08d3e, 0.35, 0.8),
  copper: std(0x8a5a33, 0.5, 0.6),
  steelDark: std(0x4a4f57, 0.5, 0.6),
  roof: std(0x1a1c20, 0.8, 0.2),
  coal: std(0x0e0e10, 0.95, 0.05),
  grate: std(0x2e3136, 0.6, 0.5),
  rail: std(0x6b6f76, 0.4, 0.8),
  sleeper: std(0x33261d, 0.9, 0.05),
  ballast: std(0x4d5158, 1, 0),
  ground: std(0x1e2634, 1, 0),
  glass: new THREE.MeshStandardMaterial({ color: 0xbfe3ff, emissive: 0x6fb7ff, emissiveIntensity: 0.7, roughness: 0.2 }),
  fire: new THREE.MeshStandardMaterial({ color: 0x2a0d00, emissive: 0xff5a00, emissiveIntensity: 1.4, roughness: 1 }),
  water: new THREE.MeshStandardMaterial({ color: 0x2f6fb2, transparent: true, opacity: 0.35, roughness: 0.3, metalness: 0.1, depthWrite: false }),
  gaugeFace: new THREE.MeshStandardMaterial({ color: 0xf2ead8, roughness: 0.6, metalness: 0.1 }),
};

export function buildModel() {
  const root = new THREE.Group();
  const explodeGroups = [];

  function P(id, parent = root) {
    const g = new THREE.Group();
    g.userData.partId = id;
    parent.add(g);
    return g;
  }

  function EX(group, dir, dist) {
    explodeGroups.push({ object: group, dir: new THREE.Vector3(...dir).normalize(), dist });
  }

  function S(mesh) {
    mesh.userData.shell = true;
    return mesh;
  }

  function box(w, h, d, mat, x, y, z, parent) {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  function cyl(rt, rb, h, seg, mat, x, y, z, parent) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat);
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  function cylX(rt, rb, h, seg, mat, x, y, z, parent) {
    const m = cyl(rt, rb, h, seg, mat, x, y, z, parent);
    m.rotation.z = -Math.PI / 2;
    return m;
  }

  function cylZ(r, h, seg, mat, x, y, z, parent) {
    const m = cyl(r, r, h, seg, mat, x, y, z, parent);
    m.rotation.x = Math.PI / 2;
    return m;
  }

  function halfTopCylX(r, h, seg, mat, x, y, z, parent) {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, seg, 1, true, Math.PI, Math.PI), mat);
    m.rotation.z = -Math.PI / 2;
    m.position.set(x, y, z);
    parent.add(m);
    return m;
  }

  function rod(p1, p2, r, mat, parent, seg = 10) {
    const a = new THREE.Vector3(...p1);
    const b = new THREE.Vector3(...p2);
    const dir = new THREE.Vector3().subVectors(b, a);
    const len = dir.length();
    const m = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, seg), mat);
    m.position.copy(a).addScaledVector(dir, 0.5);
    m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir.normalize());
    parent.add(m);
    return m;
  }

  function textPlane(text, w, h) {
    const c = document.createElement('canvas');
    c.width = 256; c.height = 64;
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#1a1c1f';
    ctx.fillRect(0, 0, 256, 64);
    ctx.strokeStyle = '#c9a227';
    ctx.lineWidth = 4;
    ctx.strokeRect(4, 4, 248, 56);
    ctx.fillStyle = '#f0e6c8';
    ctx.font = 'bold 38px sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 128, 34);
    const tex = new THREE.CanvasTexture(c);
    tex.anisotropy = 4;
    return new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, metalness: 0.2 })
    );
  }

  function makeWheel(radius, width, opts = {}) {
    const g = new THREE.Group();
    const tire = cylZ(radius, width, 28, M.tire, 0, 0, 0, g);
    tire.material = M.tire;
    cylZ(radius * 0.86, width * 1.02, 28, M.wheel, 0, 0, 0, g);
    cylZ(radius * 0.16, width * 1.5, 16, M.wheel, 0, 0, 0, g);
    const spokes = opts.spokes ?? 14;
    for (let i = 0; i < spokes; i++) {
      const s = box(radius * 0.09, radius * 1.62, width * 0.55, M.wheel, 0, 0, 0, g);
      s.rotation.z = (i / spokes) * Math.PI * 2;
    }
    if (opts.counterweight) {
      const a = opts.cwAngle ?? 0;
      const cw = box(radius * 0.5, radius * 0.22, width * 0.9, M.wheel, 0, 0, 0, g);
      cw.position.set(Math.cos(a) * radius * 0.6, Math.sin(a) * radius * 0.6, 0);
      cw.rotation.z = a + Math.PI / 2;
    }
    return g;
  }

  const crankPin = (axleX, angleDeg, side) => {
    const a = (angleDeg * Math.PI) / 180;
    return [axleX + CRANK_R * Math.cos(a), DRIVER_R + CRANK_R * Math.sin(a), side * ROD_Z];
  };

  // ---------- Fahrwerk: Rahmen, Umlauf, Puffer ----------
  const gFrameR = P('rahmen'); EX(gFrameR, [0, 0, 1], 1.6);
  const gFrameL = P('rahmen'); EX(gFrameL, [0, 0, -1], 1.6);
  box(10.8, 0.9, 0.08, M.frame, -0.2, 1.3, 0.55, gFrameR);
  box(10.8, 0.9, 0.08, M.frame, -0.2, 1.3, -0.55, gFrameL);
  box(1.5, 0.22, 0.1, M.frame, 5.95, 1.1, 0.45, gFrameR);
  box(1.5, 0.22, 0.1, M.frame, 5.95, 1.1, -0.45, gFrameL);

  const gFrameMid = P('rahmen');
  for (const cx of [-4.5, 0, 4.5]) box(0.2, 0.3, 1.1, M.frame, cx, 1.2, 0, gFrameMid);
  box(0.15, 0.35, 2.6, M.wheel, 6.85, 1.05, 0, gFrameMid);
  for (const s of [1, -1]) {
    cylX(0.11, 0.11, 0.25, 12, M.steelDark, 7.0, 1.05, s * 0.85, gFrameMid);
    cylX(0.17, 0.17, 0.06, 16, M.rod, 7.14, 1.05, s * 0.85, gFrameMid);
  }
  box(0.3, 0.12, 0.12, M.steelDark, 7.0, 1.05, 0, gFrameMid);
  for (const ax of [X.c1, X.c2, X.c3]) {
    for (const s of [1, -1]) {
      box(0.28, 0.22, 0.12, M.steelDark, ax, DRIVER_R + 0.3, s * 0.62, gFrameMid);
      for (let i = 0; i < 3; i++) box(0.7 - i * 0.12, 0.04, 0.1, M.steelDark, ax, DRIVER_R + 0.45 + i * 0.05, s * 0.62, gFrameMid);
    }
  }

  const gUmlaufR = P('rahmen'); EX(gUmlaufR, [0, 0.35, 1], 2.0);
  const gUmlaufL = P('rahmen'); EX(gUmlaufL, [0, 0.35, -1], 2.0);
  S(box(13.2, 0.06, 0.42, M.frame, -0.2, 2.02, 1.13, gUmlaufR));
  S(box(13.2, 0.06, 0.42, M.frame, -0.2, 2.02, -1.13, gUmlaufL));
  S(box(0.8, 0.06, 2.3, M.frame, 6.5, 2.02, 0, gUmlaufR));

  // ---------- Fahrwerk: Radsätze ----------
  const gAxles = P('treibraeder');
  const gWheelsR = P('treibraeder'); EX(gWheelsR, [0, 0, 1], 1.5);
  const gWheelsL = P('treibraeder'); EX(gWheelsL, [0, 0, -1], 1.5);
  const crankAngles = { 1: 0, '-1': 240 };
  for (const ax of [X.c1, X.c2, X.c3]) {
    cylZ(0.09, 1.46, 12, M.steelDark, ax, DRIVER_R, 0, gAxles);
    for (const s of [1, -1]) {
      const g = s === 1 ? gWheelsR : gWheelsL;
      const a = crankAngles[s];
      const w = makeWheel(DRIVER_R, 0.15, { spokes: 16, counterweight: true, cwAngle: ((a + 180) * Math.PI) / 180 });
      w.position.set(ax, DRIVER_R, s * WHEEL_Z);
      g.add(w);
      const pin = crankPin(ax, a, s);
      const boss = cylZ(0.1, 0.08, 12, M.rod, pin[0], pin[1], s * 0.84, g);
      boss.material = M.rod;
      cylZ(0.055, 0.3, 12, M.rod, pin[0], pin[1], s * 0.93, g);
    }
  }

  const gBogie = P('drehgestell'); EX(gBogie, [0.6, -0.4, 0], 1.4);
  for (const ax of [X.lead1, X.lead2]) {
    cylZ(0.07, 1.46, 12, M.steelDark, ax, LEAD_R, 0, gBogie);
    for (const s of [1, -1]) {
      const w = makeWheel(LEAD_R, 0.12, { spokes: 10 });
      w.position.set(ax, LEAD_R, s * WHEEL_Z);
      gBogie.add(w);
    }
  }
  for (const s of [1, -1]) box(2.6, 0.3, 0.08, M.frame, 4.95, 0.62, s * 0.52, gBogie);
  cyl(0.15, 0.15, 0.5, 12, M.steelDark, 4.95, 1.0, 0, gBogie);

  const gTrail = P('nachlaufachse'); EX(gTrail, [-0.4, -1, 0], 1.1);
  cylZ(0.07, 1.46, 12, M.steelDark, X.trail, LEAD_R, 0, gTrail);
  for (const s of [1, -1]) {
    const w = makeWheel(LEAD_R, 0.12, { spokes: 10 });
    w.position.set(X.trail, LEAD_R, s * WHEEL_Z);
    gTrail.add(w);
    rod([X.trail, LEAD_R, s * 0.5], [X.trail + 1.0, 1.35, s * 0.55], 0.04, M.steelDark, gTrail);
  }

  // ---------- Kessel ----------
  const gBoiler = P('langkessel'); EX(gBoiler, [0, 1, 0], 3.0);
  S(cylX(0.95, 0.95, 2.2, 32, M.boiler, 2.5, BOILER_Y, 0, gBoiler));
  S(cylX(0.95, 0.95, 2.0, 32, M.boiler, 0.4, BOILER_Y, 0, gBoiler));
  S(cylX(0.95, 1.02, 2.0, 32, M.boiler, -1.6, BOILER_Y, 0, gBoiler));
  for (const [bx, br] of [[3.55, 0.975], [1.4, 0.975], [-0.6, 0.975], [-2.55, 1.04]]) S(cylX(br, br, 0.06, 32, M.brass, bx, BOILER_Y, 0, gBoiler));
  for (const s of [1, -1]) {
    rod([-2.4, 3.18, s * 1.04], [6.0, 3.18, s * 1.04], 0.022, M.brass, gBoiler, 8);
    for (const sx of [-2.0, 0.5, 3.0, 5.5]) rod([sx, 3.18, s * 1.04], [sx, 2.98, s * 0.92], 0.018, M.brass, gBoiler, 6);
  }

  const gSmokebox = P('rauchkammer'); EX(gSmokebox, [1, 0.1, 0], 3.2);
  S(cylX(1.0, 1.0, 2.6, 32, M.smokebox, 4.9, BOILER_Y, 0, gSmokebox));
  S(cylX(0.99, 0.99, 0.1, 32, M.smokebox, 6.25, BOILER_Y, 0, gSmokebox));
  box(2.2, 0.5, 1.2, M.frame, 4.9, 1.55, 0, gSmokebox);
  const doorWheel = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 8, 20), M.rod);
  doorWheel.rotation.y = Math.PI / 2;
  doorWheel.position.set(6.34, BOILER_Y, 0);
  gSmokebox.add(doorWheel);
  rod([6.34, BOILER_Y - 0.17, 0], [6.34, BOILER_Y + 0.17, 0], 0.02, M.rod, gSmokebox, 6);
  rod([6.34, BOILER_Y, -0.17], [6.34, BOILER_Y, 0.17], 0.02, M.rod, gSmokebox, 6);
  cylX(0.12, 0.12, 0.12, 12, M.rod, 6.33, BOILER_Y, 0, gSmokebox);
  for (const hy of [3.3, 2.2]) box(0.12, 0.18, 0.1, M.steelDark, 6.28, hy, 0.85, gSmokebox);
  const doorPlate = textPlane('18 001', 0.8, 0.2);
  doorPlate.rotation.y = Math.PI / 2;
  doorPlate.position.set(6.31, 3.4, 0);
  gSmokebox.add(S(doorPlate));

  const gChimney = P('schornstein'); EX(gChimney, [0.2, 1, 0], 2.6);
  cyl(0.38, 0.38, 0.12, 20, M.smokebox, 5.5, 3.72, 0, gChimney);
  cyl(0.3, 0.34, 0.85, 20, M.smokebox, 5.5, 4.2, 0, gChimney);
  cyl(0.36, 0.36, 0.08, 20, M.smokebox, 5.5, 4.65, 0, gChimney);

  const gDome = P('dampfdom'); EX(gDome, [0, 1, 0], 4.0);
  cyl(0.44, 0.44, 0.15, 20, M.boiler, 0.6, 3.62, 0, gDome);
  cyl(0.42, 0.42, 0.42, 20, M.brass, 0.6, 3.9, 0, gDome);
  const domeCap = new THREE.Mesh(new THREE.SphereGeometry(0.42, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.brass);
  domeCap.scale.y = 0.6;
  domeCap.position.set(0.6, 4.11, 0);
  gDome.add(domeCap);
  cyl(0.05, 0.05, 0.25, 8, M.brass, -2.2, 3.85, 0.3, gDome);

  const gRegler = P('regler');
  cyl(0.1, 0.1, 0.9, 10, M.copper, 0.6, 3.45, 0, gRegler);
  box(0.35, 0.3, 0.35, M.copper, 0.6, 3.3, 0, gRegler);
  rod([0.6, 3.3, 0], [-4.8, 3.2, 0.3], 0.03, M.rod, gRegler, 8);

  const gSand = P('sandkasten'); EX(gSand, [0, 1, 0], 4.0);
  cyl(0.36, 0.36, 0.4, 20, M.boiler, 2.3, 3.85, 0, gSand);
  cyl(0.05, 0.38, 0.15, 20, M.boiler, 2.3, 4.12, 0, gSand);
  cyl(0.08, 0.08, 0.08, 10, M.brass, 2.3, 4.22, 0, gSand);
  for (const s of [1, -1]) {
    rod([2.3, 3.7, s * 0.36], [2.3, 3.3, s * 0.98], 0.025, M.steelDark, gSand, 6);
    rod([2.3, 3.3, s * 0.98], [1.2, 1.6, s * 1.0], 0.025, M.steelDark, gSand, 6);
    rod([1.2, 1.6, s * 1.0], [0.85, 0.35, s * 0.8], 0.025, M.steelDark, gSand, 6);
  }

  const gValves = P('sicherheitsventile'); EX(gValves, [0, 1, 0], 3.8);
  cyl(0.16, 0.16, 0.12, 12, M.brass, -1.6, 3.72, 0, gValves);
  for (const s of [1, -1]) cyl(0.09, 0.09, 0.28, 12, M.brass, -1.6, 3.9, s * 0.12, gValves);
  box(0.5, 0.05, 0.08, M.rod, -1.6, 4.08, 0, gValves);
  cyl(0.03, 0.03, 0.2, 8, M.rod, -1.6, 4.18, 0, gValves);

  // ---------- Feuerbüchse & Inneres ----------
  const gFbWrapper = P('feuerbuechse'); EX(gFbWrapper, [0, 1, 0], 3.0);
  S(box(2.3, 0.8, 2.1, M.boiler, -3.75, 2.35, 0, gFbWrapper));
  S(halfTopCylX(1.05, 2.3, 24, M.boiler, -3.75, BOILER_Y, 0, gFbWrapper));

  const gFbInner = P('feuerbuechse');
  box(2.1, 0.7, 1.9, M.copper, -3.75, 2.4, 0, gFbInner);
  halfTopCylX(0.95, 2.1, 20, M.copper, -3.75, BOILER_Y, 0, gFbInner);

  const gRost = P('rost');
  const fire = box(1.8, 0.25, 1.6, M.fire, -3.75, 2.14, 0, gRost);
  fire.material = M.fire;
  for (let i = 0; i < 9; i++) box(0.05, 0.05, 1.7, M.grate, -4.7 + i * 0.22, 2.0, 0, gRost);
  for (const s of [1, -1]) box(2.0, 0.05, 0.05, M.grate, -3.75, 2.0, s * 0.6, gRost);

  const gAsh = P('aschkasten');
  box(2.2, 0.45, 1.0, M.steelDark, -3.75, 1.72, 0, gAsh);
  for (const s of [1, -1]) box(0.5, 0.08, 0.3, M.grate, -3.75, 1.48, s * 0.35, gAsh);

  const gTubes = P('heizrohre');
  const tubePos = [];
  for (let ring = 0; ring < 3; ring++) {
    const rr = 0.28 + ring * 0.24;
    const n = 6 + ring * 6;
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2;
      tubePos.push([BOILER_Y + Math.sin(a) * rr, Math.cos(a) * rr]);
    }
  }
  for (const [ty, tz] of tubePos) cylX(0.035, 0.035, 6.2, 8, M.steelDark, 0.5, ty, tz, gTubes);

  const gSuper = P('ueberhitzer');
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const sy = BOILER_Y + Math.sin(a) * 0.5;
    const sz = Math.cos(a) * 0.5;
    cylX(0.09, 0.09, 6.2, 10, M.copper, 0.5, sy, sz, gSuper);
    rod([2.2, sy - 0.06, sz], [3.5, sy - 0.06, sz], 0.03, M.brass, gSuper, 6);
    rod([2.2, sy + 0.06, sz], [3.5, sy + 0.06, sz], 0.03, M.brass, gSuper, 6);
    box(0.08, 0.16, 0.08, M.brass, 2.2, sy, sz, gSuper);
  }
  box(0.5, 0.9, 0.9, M.copper, 3.95, BOILER_Y, 0, gSuper);
  rod([3.95, BOILER_Y + 0.45, 0], [0.6, 3.3, 0], 0.05, M.copper, gSuper, 8);

  const gBlast = P('blasrohr');
  cyl(0.07, 0.07, 1.3, 10, M.steelDark, 5.5, 2.85, 0, gBlast);
  cyl(0.12, 0.07, 0.2, 10, M.steelDark, 5.5, 3.55, 0, gBlast);
  rod([1.2, 1.3, 0], [5.4, 2.15, 0], 0.06, M.steelDark, gBlast, 8);

  // ---------- Triebwerk ----------
  function outsideCylinder(side) {
    const gCyl = P('aussenzylinder'); EX(gCyl, [0, 0, side], 1.8);
    const gCross = P('kreuzkopf'); EX(gCross, [0, 0, side], 1.8);
    const gGear = P('steuerung'); EX(gGear, [0, 0, side], 2.4);
    const gRods = P('stangen'); EX(gRods, [0, 0, side], 2.6);
    const z = side * ROD_Z;
    const a = crankAngles[side];

    cylX(0.34, 0.34, 1.1, 20, M.steelDark, 2.9, 1.15, z, gCyl);
    cylX(0.36, 0.36, 0.08, 20, M.steelDark, 3.45, 1.15, z, gCyl);
    cylX(0.36, 0.36, 0.08, 20, M.steelDark, 2.35, 1.15, z, gCyl);
    box(1.1, 0.35, 0.5, M.steelDark, 2.9, 1.62, z, gCyl);
    box(0.5, 0.5, 0.4, M.frame, 2.9, 0.85, z, gCyl);

    for (const dy of [-0.14, 0.14]) box(1.8, 0.06, 0.1, M.rod, 1.45, 1.15 + dy, z, gCross);
    box(0.35, 0.26, 0.16, M.rod, 1.45, 1.15, z, gCross);
    rod([1.45, 1.15, z], [2.9, 1.15, z], 0.045, M.rod, gCross, 8);

    const pin2 = crankPin(X.c2, a, side);
    rod([1.45, 1.15, z], pin2, 0.055, M.rod, gRods, 10);
    const pin1 = crankPin(X.c1, a, side);
    const pin3 = crankPin(X.c3, a, side);
    rod(pin1, pin3, 0.05, M.rod, gRods, 10);

    const eccA = ((a + 90) * Math.PI) / 180;
    const ecc = [X.c2 + 0.2 * Math.cos(eccA), DRIVER_R + 0.2 * Math.sin(eccA), z];
    rod([X.c2, DRIVER_R, z], ecc, 0.04, M.rod, gGear, 8);
    rod(ecc, [0.55, 1.45, z], 0.035, M.rod, gGear, 8);
    const kulisse = box(0.12, 0.7, 0.06, M.rod, 0.55, 1.8, z, gGear);
    kulisse.rotation.z = 0.35;
    rod([0.55, 2.15, z], [0.55, 2.02, z], 0.03, M.steelDark, gGear, 6);
    rod([0.62, 1.85, z], [2.05, 1.75, z], 0.035, M.rod, gGear, 8);
    rod([2.05, 1.15, z], [2.05, 1.8, z], 0.04, M.rod, gGear, 8);
    rod([1.45, 1.15, z], [2.05, 1.2, z], 0.03, M.rod, gGear, 6);
    rod([2.05, 1.62, z], [2.9, 1.62, z], 0.03, M.rod, gGear, 6);
  }
  outsideCylinder(1);
  outsideCylinder(-1);

  const gInCyl = P('innenzylinder');
  const inFront = [2.6, 1.85, 0];
  const inRear = [1.0, 1.45, 0];
  rod(inFront, inRear, 0.3, M.steelDark, gInCyl, 20);
  rod([2.66, 1.865, 0], [2.6, 1.85, 0], 0.32, M.steelDark, gInCyl, 20);
  rod([1.0, 1.45, 0], [0.94, 1.435, 0], 0.32, M.steelDark, gInCyl, 20);
  box(0.5, 0.3, 0.5, M.steelDark, 1.8, 2.05, 0, gInCyl);
  rod(inRear, [0.35, 1.38, 0], 0.05, M.rod, gInCyl, 8);
  for (const dy of [-0.12, 0.12]) rod([1.0, 1.36 + dy, 0], [-0.3, 1.3 + dy, 0], 0.035, M.rod, gInCyl, 6);
  box(0.3, 0.22, 0.14, M.rod, 0.35, 1.38, 0, gInCyl);
  const gInRod = P('stangen');
  const inPin = crankPin(X.c2, 120, 0);
  rod([0.35, 1.38, 0], [inPin[0], inPin[1], 0], 0.05, M.rod, gInRod, 8);
  cylZ(0.055, 0.24, 12, M.rod, inPin[0], inPin[1], 0, gAxles);

  const gGearMid = P('steuerung');
  rod([0.75, 1.85, -ROD_Z], [0.75, 1.9, -0.62], 0.035, M.rod, gGearMid, 6);
  rod([0.75, 1.9, -0.62], [2.0, 1.9, -0.62], 0.035, M.rod, gGearMid, 8);
  rod([2.0, 1.9, -0.62], [1.8, 2.0, 0], 0.035, M.rod, gGearMid, 6);
  rod([-5.2, 2.3, 0.75], [-5.0, 3.0, 0.75], 0.035, M.rod, gGearMid, 6);
  box(0.1, 0.5, 0.15, M.steelDark, -5.25, 2.6, 0.75, gGearMid);

  // ---------- Führerhaus ----------
  const gCabShell = P('fuehrerhaus'); EX(gCabShell, [-0.3, 1, 0], 2.8);
  for (const s of [1, -1]) {
    S(box(2.04, 0.75, 0.06, M.boiler, -5.92, 2.55, s * 1.35, gCabShell));
    S(box(2.04, 0.35, 0.06, M.boiler, -5.92, 3.53, s * 1.35, gCabShell));
    S(box(0.5, 1.52, 0.06, M.boiler, -5.15, 2.94, s * 1.35, gCabShell));
    S(box(0.5, 1.52, 0.06, M.boiler, -6.69, 2.94, s * 1.35, gCabShell));
    S(box(0.06, 1.52, 0.35, M.boiler, -4.93, 2.94, s * 1.175, gCabShell));
    const plate = textPlane('18 001', 0.9, 0.22);
    plate.position.set(-5.92, 2.62, s * 1.385);
    if (s === -1) plate.rotation.y = Math.PI;
    gCabShell.add(S(plate));
  }
  S(box(0.06, 1.52, 0.85, M.boiler, -6.91, 2.94, 0.925, gCabShell));
  S(box(0.06, 1.52, 0.85, M.boiler, -6.91, 2.94, -0.925, gCabShell));
  S(box(0.06, 0.35, 2.7, M.boiler, -6.91, 3.53, 0, gCabShell));
  const roof = halfTopCylX(1.42, 2.3, 24, M.roof, -5.92, 3.68, 0, gCabShell);
  roof.scale.x = 0.22;
  S(roof);
  for (const s of [1, -1]) S(box(2.3, 0.05, 0.08, M.roof, -5.92, 3.7, s * 1.38, gCabShell));

  const gCabBase = P('fuehrerhaus');
  box(2.04, 0.08, 2.7, M.frame, -5.92, 2.14, 0, gCabBase);
  for (const s of [1, -1]) {
    box(0.4, 0.08, 0.4, M.steelDark, -5.6, 2.55, s * 0.75, gCabBase);
    box(0.08, 0.4, 0.4, M.steelDark, -5.8, 2.75, s * 0.75, gCabBase);
    box(0.5, 0.06, 0.3, M.steelDark, -6.7, 1.7, s * 0.9, gCabBase);
  }

  const gBack = P('rueckwand');
  box(0.12, 1.7, 2.0, M.boiler, -4.96, 2.85, 0, gBack);
  for (const s of [1, -1]) {
    cyl(0.035, 0.035, 0.5, 8, M.glass, -5.06, 2.9, s * 0.35, gBack);
    for (const dz of [-0.07, 0.07]) rod([-5.06, 2.62, s * 0.35 + dz], [-5.06, 3.18, s * 0.35 + dz], 0.012, M.rod, gBack, 6);
    box(0.08, 0.06, 0.12, M.brass, -5.06, 3.2, s * 0.35, gBack);
    box(0.08, 0.06, 0.12, M.brass, -5.06, 2.6, s * 0.35, gBack);
  }
  cylX(0.11, 0.11, 0.06, 16, M.brass, -5.08, 3.35, 0, gBack);
  const gauge = new THREE.Mesh(new THREE.CircleGeometry(0.09, 20), M.gaugeFace);
  gauge.rotation.y = -Math.PI / 2;
  gauge.position.set(-5.12, 3.35, 0);
  gBack.add(gauge);
  box(0.08, 0.08, 0.5, M.rod, -5.1, 3.1, 0.55, gBack);
  cyl(0.05, 0.05, 0.12, 8, M.brass, -5.1, 3.1, 0.82, gBack).rotation.x = Math.PI / 2;
  box(0.15, 0.25, 0.2, M.steelDark, -5.1, 2.6, -0.55, gBack);
  rod([-5.1, 2.6, -0.55], [-5.1, 2.85, -0.75], 0.025, M.rod, gBack, 6);
  box(0.06, 0.55, 0.7, M.steelDark, -5.02, 2.35, 0, gBack);
  box(0.04, 0.08, 0.2, M.rod, -5.06, 2.35, 0.28, gBack);

  // ---------- Ausrüstung ----------
  const gFeed = P('speisepumpe'); EX(gFeed, [0, 0.4, -1], 1.5);
  cyl(0.13, 0.13, 0.55, 12, M.steelDark, -2.2, 2.35, -1.12, gFeed);
  box(0.25, 0.2, 0.25, M.brass, -2.2, 2.7, -1.12, gFeed);
  box(0.55, 0.35, 0.26, M.steelDark, -3.0, 2.25, -1.2, gFeed);
  rod([-2.2, 2.6, -1.12], [-2.2, 2.9, -0.95], 0.03, M.copper, gFeed, 6);
  rod([-3.0, 2.25, -1.2], [-3.0, 1.6, -0.9], 0.03, M.copper, gFeed, 6);

  const gInjectR = P('injektoren'); EX(gInjectR, [0, 0.3, 1], 1.3);
  const gInjectL = P('injektoren'); EX(gInjectL, [0, 0.3, -1], 1.3);
  for (const [g, s] of [[gInjectR, 1], [gInjectL, -1]]) {
    box(0.3, 0.35, 0.25, M.brass, -3.8, 2.0, s * 1.22, g);
    cyl(0.06, 0.06, 0.3, 8, M.copper, -3.8, 2.25, s * 1.22, g);
    rod([-3.8, 1.85, s * 1.22], [-3.8, 1.5, s * 0.95], 0.03, M.copper, g, 6);
    rod([-3.8, 2.1, s * 1.22], [-3.4, 2.6, s * 1.0], 0.03, M.copper, g, 6);
  }

  const gPump = P('bremse'); EX(gPump, [0, 0.3, -1], 1.6);
  cyl(0.12, 0.12, 0.5, 12, M.steelDark, 4.7, 1.45, -1.12, gPump);
  cyl(0.09, 0.09, 0.35, 12, M.brass, 4.7, 1.8, -1.12, gPump);
  box(0.3, 0.15, 0.3, M.frame, 4.7, 1.15, -1.12, gPump);
  rod([4.7, 1.15, -1.12], [4.7, 1.15, -0.6], 0.04, M.frame, gPump, 6);
  rod([4.7, 1.95, -1.12], [5.3, 2.5, -0.85], 0.03, M.copper, gPump, 6);

  const gRes = P('bremse'); EX(gRes, [0, 0, -1], 1.4);
  cylX(0.2, 0.2, 1.3, 16, M.steelDark, 3.3, 1.72, -0.92, gRes);
  for (const bx of [2.8, 3.8]) cylX(0.22, 0.22, 0.06, 16, M.rod, bx, 1.72, -0.92, gRes);

  const gBrakeCyl = P('bremse');
  for (const [bx, s] of [[1.2, 1], [-3.4, -1]]) {
    cylX(0.13, 0.13, 0.35, 12, M.steelDark, bx, 0.8, s * 0.5, gBrakeCyl);
    rod([bx, 0.8, s * 0.5], [bx + 0.6, 0.7, s * 0.72], 0.025, M.rod, gBrakeCyl, 6);
  }

  // ---------- Tender ----------
  const gTenderShell = P('tenderkasten'); EX(gTenderShell, [0, 1, 0], 2.8);
  S(box(7.2, 1.6, 2.76, M.boiler, -11.6, 1.95, 0, gTenderShell));
  S(box(7.3, 0.08, 2.86, M.frame, -11.6, 2.79, 0, gTenderShell));
  for (const s of [1, -1]) {
    S(box(1.6, 0.55, 0.08, M.boiler, -8.8, 3.02, s * 1.34, gTenderShell));
    const plate = textPlane('18 001', 1.1, 0.27);
    plate.position.set(-11.6, 2.15, s * 1.395);
    if (s === -1) plate.rotation.y = Math.PI;
    gTenderShell.add(S(plate));
    rod([-8.2, 2.5, s * 1.42], [-15.0, 2.5, s * 1.42], 0.02, M.brass, gTenderShell, 6);
    for (const hx of [-9.0, -11.0, -13.0, -14.8]) rod([hx, 2.5, s * 1.42], [hx, 2.75, s * 1.38], 0.015, M.brass, gTenderShell, 6);
  }
  S(box(0.08, 0.55, 2.76, M.boiler, -8.04, 3.02, 0, gTenderShell));
  cyl(0.34, 0.34, 0.1, 16, M.frame, -13.6, 2.84, 0, gTenderShell);
  for (const s of [1, -1]) rod([-15.25, 1.2, s * 0.25], [-15.25, 2.8, s * 0.25], 0.025, M.rod, gTenderShell, 6);
  for (let i = 0; i < 4; i++) rod([-15.25, 1.4 + i * 0.4, -0.25], [-15.25, 1.4 + i * 0.4, 0.25], 0.02, M.rod, gTenderShell, 6);

  const gTenderMid = P('tenderkasten');
  box(7.7, 0.25, 2.4, M.frame, -11.55, 1.02, 0, gTenderMid);
  box(0.15, 0.35, 2.6, M.wheel, -15.45, 1.05, 0, gTenderMid);
  for (const s of [1, -1]) {
    cylX(0.11, 0.11, 0.25, 12, M.steelDark, -15.6, 1.05, s * 0.85, gTenderMid);
    cylX(0.17, 0.17, 0.06, 16, M.rod, -15.74, 1.05, s * 0.85, gTenderMid);
  }
  box(0.76, 0.12, 0.12, M.steelDark, -7.32, 1.05, 0, gTenderMid);

  const gWater = P('wasserraum');
  box(5.4, 1.45, 2.6, M.water, -12.45, 1.93, 0, gWater);

  const gCoal = P('kohlenkasten');
  box(1.4, 0.35, 2.5, M.coal, -8.8, 2.95, 0, gCoal);
  const lumps = [[-8.4, 3.18, 0.6], [-8.9, 3.2, -0.4], [-9.2, 3.15, 0.8], [-8.6, 3.22, -0.9], [-9.1, 3.18, 0.1], [-8.3, 3.16, -0.2]];
  for (const [lx, ly, lz] of lumps) {
    const lump = new THREE.Mesh(new THREE.DodecahedronGeometry(0.17, 0), M.coal);
    lump.position.set(lx, ly, lz);
    lump.rotation.set(lx * 3, ly * 5, lz * 7);
    gCoal.add(lump);
  }

  for (const bx of [-9.3, -13.9]) {
    const gTb = P('tenderdrehgestelle'); EX(gTb, [0, -1, 0], 0.9);
    for (const s of [1, -1]) box(2.3, 0.3, 0.08, M.frame, bx, 0.72, s * 0.95, gTb);
    box(0.3, 0.2, 1.8, M.frame, bx, 0.95, 0, gTb);
    for (const ax of [bx - 0.65, bx + 0.65]) {
      cylZ(0.07, 1.46, 12, M.steelDark, ax, 0.475, 0, gTb);
      for (const s of [1, -1]) {
        const w = makeWheel(0.475, 0.12, { spokes: 10 });
        w.position.set(ax, 0.475, s * WHEEL_Z);
        gTb.add(w);
      }
    }
  }

  // ---------- Gleis & Boden (nicht antippbar) ----------
  const track = new THREE.Group();
  for (const s of [1, -1]) box(24.5, 0.14, 0.09, M.rail, -4.25, -0.07, s * 0.7175, track);
  for (let sx = -16; sx <= 7.5; sx += 0.7) box(0.26, 0.1, 2.5, M.sleeper, sx, -0.19, 0, track);
  box(26, 0.12, 3.4, M.ballast, -4.25, -0.3, 0, track);
  const ground = new THREE.Mesh(new THREE.CircleGeometry(45, 48), M.ground);
  ground.rotation.x = -Math.PI / 2;
  ground.position.y = -0.37;
  track.add(ground);
  root.add(track);

  const labels = [
    { id: 'langkessel', text: 'Langkessel', pos: [0.4, 4.05, 0], interior: false, shell: true },
    { id: 'rauchkammer', text: 'Rauchkammer', pos: [4.9, 4.15, 0], interior: false, shell: true },
    { id: 'schornstein', text: 'Schornstein', pos: [5.5, 5.05, 0], interior: false, shell: false },
    { id: 'dampfdom', text: 'Dampfdom', pos: [0.6, 4.75, 0], interior: false, shell: false },
    { id: 'sandkasten', text: 'Sandkasten', pos: [2.3, 4.65, 0], interior: false, shell: false },
    { id: 'feuerbuechse', text: 'Feuerbüchse', pos: [-3.75, 4.35, 0], interior: false, shell: true },
    { id: 'fuehrerhaus', text: 'Führerhaus', pos: [-5.92, 4.55, 0], interior: false, shell: true },
    { id: 'aussenzylinder', text: 'Außenzylinder', pos: [2.9, 0.55, 1.7], interior: false, shell: false },
    { id: 'steuerung', text: 'Heusinger-Steuerung', pos: [0.9, 2.45, 1.6], interior: false, shell: false },
    { id: 'stangen', text: 'Treib- & Kuppelstangen', pos: [-0.2, 0.35, 1.5], interior: false, shell: false },
    { id: 'treibraeder', text: 'Treibräder · 1.905 m', pos: [0.6, 0.25, 1.4], interior: false, shell: false },
    { id: 'drehgestell', text: 'Drehgestell', pos: [4.95, 0.2, 1.3], interior: false, shell: false },
    { id: 'nachlaufachse', text: 'Adamsachse', pos: [-5.38, 0.2, 1.3], interior: false, shell: false },
    { id: 'bremse', text: 'Westinghouse-Bremse', pos: [3.9, 1.3, -1.5], interior: false, shell: false },
    { id: 'speisepumpe', text: 'Speisepumpe & Vorwärmer', pos: [-2.6, 2.95, -1.4], interior: false, shell: false },
    { id: 'tenderkasten', text: "Tender sä 2'2'T 31", pos: [-11.6, 3.35, 0], interior: false, shell: true },
    { id: 'kohlenkasten', text: 'Kohlenkasten · 7 t', pos: [-8.8, 3.55, 0], interior: false, shell: false },
    { id: 'tenderdrehgestelle', text: 'Tenderdrehgestelle', pos: [-13.9, 0.2, 1.3], interior: false, shell: false },
    { id: 'innenzylinder', text: 'Innenzylinder', pos: [1.8, 1.1, 0], interior: true, shell: false },
    { id: 'regler', text: 'Regulator', pos: [0.6, 3.3, 0], interior: true, shell: false },
    { id: 'heizrohre', text: 'Heizrohre', pos: [-0.8, 2.3, 0], interior: true, shell: false },
    { id: 'ueberhitzer', text: 'Überhitzer', pos: [3.2, 3.35, 0], interior: true, shell: false },
    { id: 'blasrohr', text: 'Blasrohr', pos: [5.5, 3.0, 0], interior: true, shell: false },
    { id: 'rost', text: 'Rost & Feuer', pos: [-3.75, 1.75, 0], interior: true, shell: false },
    { id: 'wasserraum', text: 'Wasserraum · 31 m³', pos: [-12.4, 2.0, 0], interior: true, shell: false },
  ];

  return { root, explodeGroups, labels };
}
