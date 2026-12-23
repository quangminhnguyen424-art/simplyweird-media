// The house: one model that starts as a box with a triangle on it and gains parts until it stands on poles.
// Front = +z. Main box 4 wide, 3.4 deep, walls 2.3 high; the garage sits on its right side.
import {THREE, mesh, group, box, cyl, ball, extrude, poly, paint, toon, clamp, lerp, rnd} from '../../lib/core.js';
const PI = Math.PI;
export const HW = 2, HD = 1.7, WH = 2.3, RISE = 1.7, OV = 0.38, FL = 0.24;
const WALL = 0xfff0d2, TRIM = 0xffffff, STEEL = 0xc9d3e2, CONC = 0xb9bac8, WOOD = 0xe2ad68, RED = 0xe2574c;

/* ---------- textures of the roof slopes: shingles, bare boards, tape. Redrawn only when something changed ---------- */
const COLS = 11, ROWS = 9;
const roofTex = () => {
  const c = document.createElement('canvas'); c.width = 704; c.height = 576; const x = c.getContext('2d'), t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; let key = '';
  const cw = 64, rh = 64;
  /** peel 0..1 share of shingles gone, tape 0..1 share of seams taped */
  const set = (peel = 0, tape = 0) => {
    const k = peel.toFixed(3) + '|' + tape.toFixed(3); if (k === key) return; key = k;
    x.fillStyle = '#dca45e'; x.fillRect(0, 0, 704, 576);
    for (let r = 0; r < 5; r++) { const y = r * 116; x.fillStyle = r % 2 ? '#d49a54' : '#e6b26c'; x.fillRect(0, y, 704, 110); x.fillStyle = '#3a2418'; x.fillRect(0, y + 108, 704, 9); x.strokeStyle = 'rgba(120,70,30,.35)'; x.lineWidth = 3; for (let j = 0; j < 3; j++) { x.beginPath(); x.moveTo(0, y + 22 + j * 30); x.bezierCurveTo(200, y + 10 + j * 34, 460, y + 40 + j * 26, 704, y + 20 + j * 30); x.stroke(); } x.fillStyle = '#3a2418'; x.fillRect(((r % 2) * 0.33 + 0.3) * 704, y, 8, 110); }
    for (let r = 0; r < 5; r++) { const q = clamp(tape * 5.6 - r); if (q > 0) { x.fillStyle = '#3fd0c0'; x.fillRect(0, r * 116 + 92, 704 * q, 40); x.fillStyle = 'rgba(255,255,255,.4)'; x.fillRect(0, r * 116 + 98, 704 * q, 6); } if (q >= 1) { x.fillStyle = '#3fd0c0'; x.fillRect(((r % 2) * 0.33 + 0.3) * 704 - 16, r * 116, 40, 110); } }
    for (let r = ROWS - 1; r >= 0; r--) for (let i = -1; i < COLS; i++) { const id = (i + 1) * 13 + r * 31, gone = rnd(id) * 0.75 + 0.25 * (r / ROWS) < peel * 1.02; if (gone) continue; const X = i * cw + (r % 2 ? cw / 2 : 0), Y = 576 - (r + 1) * rh; x.fillStyle = '#7d2b34'; x.beginPath(); x.roundRect(X + 1, Y, cw - 2, rh + 12, 12); x.fill(); x.fillStyle = ['#e2574c', '#d84c45', '#ea6a58'][Math.floor(rnd(id + 5) * 3)]; x.beginPath(); x.roundRect(X + 3, Y - 2, cw - 6, rh + 6, 10); x.fill(); }
    t.needsUpdate = true;
  };
  set(0, 0); return {t, set, key: () => key};
};
/* ---------- roof solid. hip 0 = gable (upright triangle at the front), 1 = sloped on all four sides ---------- */
const roofGeo = () => {
  const g = new THREE.BufferGeometry(), nV = 3 * 2 + 3 * 2 + 3 + 3 + 6; // left quad, right quad, front, back, bottom
  for (const [n, s] of [['position', 3], ['sn', 3], ['uv', 2]]) g.setAttribute(n, new THREE.BufferAttribute(new Float32Array(nV * s), s));
  g.addGroup(0, 12, 0); g.addGroup(12, 6, 1); g.addGroup(18, 6, 2);
  const set = (hip) => {
    const x = HW + OV, z = HD + OV, y = RISE, rz = lerp(z, 0.45, hip), e = -0.02, A = [-x, e, z], B = [x, e, z], C = [x, e, -z], D = [-x, e, -z], F = [0, y, rz], K = [0, y, -rz];
    const q = 0.5 - rz / z / 2, q2 = 1 - q, P = [], U = [], p = (v, u) => { P.push(...v); U.push(...u); };
    p(D, [0, 0]); p(A, [1, 0]); p(F, [q2, 1]); p(D, [0, 0]); p(F, [q2, 1]); p(K, [q, 1]);
    p(B, [0, 0]); p(C, [1, 0]); p(K, [q2, 1]); p(B, [0, 0]); p(K, [q2, 1]); p(F, [q, 1]);
    p(A, [0, 0]); p(B, [1, 0]); p(F, [0.5, 1]); p(C, [0, 0]); p(D, [1, 0]); p(K, [0.5, 1]);
    p(A, [0, 0]); p(D, [0, 0]); p(C, [0, 0]); p(A, [0, 0]); p(C, [0, 0]); p(B, [0, 0]);
    g.attributes.position.array.set(P); g.attributes.uv.array.set(U); const N = []; for (let i = 0; i < P.length; i += 3) { const v = [P[i] / x, (P[i + 1] - y * 0.4) / y, P[i + 2] / z], l = Math.hypot(...v); N.push(v[0] / l, v[1] / l, v[2] / l); } g.attributes.sn.array.set(N);
    for (const n of ['position', 'sn', 'uv']) g.attributes[n].needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere();
  };
  set(0); return {g, set};
};
/* ---------- wall shell that can swell like a balloon ---------- */
const shell = (w, d, h, t = 0.13, col = WALL) => {
  const line = (a, b, n) => [...Array(n)].map((_, i) => [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]), ring = (x, z) => [...line([-x, -z], [x, -z], 12), ...line([x, -z], [x, z], 12), ...line([x, z], [-x, z], 12), ...line([-x, z], [-x, -z], 12)];
  const s = poly(ring(w, d)); s.holes.push(new THREE.Path(ring(w - t, d - t).reverse().map(([a, b]) => new THREE.Vector2(a, b))));
  const g = new THREE.ExtrudeGeometry(s, {depth: h, bevelEnabled: false, steps: 10}); g.rotateX(-PI / 2); g.computeVertexNormals(); const m = mesh(g, col), base = g.attributes.position.array.slice(); let last = 0;
  m.userData.swell = (k) => { if (k === last) return; last = k; const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const o = swellAt(base[i * 3], base[i * 3 + 1], base[i * 3 + 2], k); p.setXYZ(i, ...o); } p.needsUpdate = true; g.computeVertexNormals(); }; return m;
};
/** Where a point of the wall goes when the house is blown up by k. */
export const swellAt = (x, y, z, k) => { const v = Math.sin(clamp(y / WH) * PI) ** 0.8, bx = Math.cos((clamp(z / HD, -1, 1) * PI) / 2) * v, bz = Math.cos((clamp(x / HW, -1, 1) * PI) / 2) * v; return [x + Math.sign(x) * (Math.abs(x) > HW - 0.3 ? 1 : Math.abs(x) / HW) * bx * k * 0.75, y, z + Math.sign(z) * (Math.abs(z) > HD - 0.3 ? 1 : Math.abs(z) / HD) * bz * k * 0.75]; };

/** Window. state 0 plain glass, 1 smashed (dark hole with shards), 2 impact glass, 3 impact glass cracked */
const starCrack = () => paint(256, 256, (c) => { c.fillStyle = '#bfeaff'; c.fillRect(0, 0, 256, 256); c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.moveTo(30, 256); c.lineTo(120, 0); c.lineTo(170, 0); c.lineTo(80, 256); c.fill(); c.strokeStyle = '#ffffff'; c.lineWidth = 6; c.lineCap = 'round'; for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.28 + rnd(i) * 0.3; let r = 6; c.beginPath(); c.moveTo(128, 128); for (let j = 0; j < 4; j++) { r += 22 + rnd(i * 5 + j) * 18; c.lineTo(128 + Math.cos(a + (rnd(i + j * 7) - 0.5) * 0.3) * r, 128 + Math.sin(a + (rnd(i + j * 7) - 0.5) * 0.3) * r); } c.stroke(); } c.lineWidth = 4; for (const r of [26, 52, 84]) { c.beginPath(); for (let i = 0; i <= 14; i++) { const a = (i / 14) * 6.28, q = r + rnd(i + r) * 12; c.lineTo(128 + Math.cos(a) * q, 128 + Math.sin(a) * q); } c.stroke(); } });
let crackT; export const crackMat = () => { crackT = crackT || starCrack(); return new THREE.MeshToonMaterial({map: crackT, gradientMap: toon(1).gradientMap}); };
export const makeWindow = (parent, w = 0.95, h = 1.0, o = {}) => {
  const g = group(parent, o); mesh(box(w + 0.22, h + 0.22, 0.12, 0.04), TRIM, {parent: g}); mesh(box(w + 0.4, 0.12, 0.26, 0.04), TRIM, {parent: g, p: [0, -h / 2 - 0.12, 0.05]});
  const pane = mesh(box(w, h, 0.14, 0.03), 0x8fd4f7, {parent: g, p: [0, 0, 0.02], line: 3}), hole = mesh(box(w, h, 0.14, 0.03), 0x2a2140, {parent: g, p: [0, 0, 0.02], line: 3}), tough = mesh(box(w, h, 0.16, 0.03), 0xbfeaff, {parent: g, p: [0, 0, 0.02], line: 3}), crk = mesh(box(w, h, 0.16, 0.03), 0xffffff, {parent: g, p: [0, 0, 0.02], line: 3, mat: crackMat()});
  const bars = group(g); mesh(box(0.08, h, 0.2, 0.03), TRIM, {parent: bars, line: 0}); mesh(box(w, 0.08, 0.2, 0.03), TRIM, {parent: bars, line: 0}); const shine = mesh(box(0.1, h * 0.6, 0.02, 0.01), 0xffffff, {parent: g, p: [-w * 0.25, 0.04, 0.1], r: [0, 0, -0.35], line: 0, shadow: false, glow: 0.8});
  const shards = group(g); for (let i = 0; i < 9; i++) { const a = (i / 9) * 6.28, L = 0.2 + rnd(i) * 0.2, ex = Math.cos(a) * w * 0.5, ey = Math.sin(a) * h * 0.5; const s = mesh(new THREE.ConeGeometry(0.1, L, 3), 0xbfeaff, {parent: shards, p: [clamp(ex * 1.2, -w / 2, w / 2) * 0.82, clamp(ey * 1.2, -h / 2, h / 2) * 0.82, 0.11], line: 3}); s.rotation.z = a + PI / 2; s.scale.z = 0.2; }
  const frame = mesh(box(w + 0.1, 0.1, 0.24, 0.03), STEEL, {parent: g, p: [0, h / 2, 0.02], line: 3}); const frame2 = mesh(box(w + 0.1, 0.1, 0.24, 0.03), STEEL, {parent: g, p: [0, -h / 2, 0.02], line: 3});
  g.userData.state = (s) => { pane.visible = s === 0; hole.visible = shards.visible = s === 1; tough.visible = s === 2; crk.visible = s === 3; bars.visible = s === 0; shine.visible = s === 0 || s === 2; frame.visible = frame2.visible = s >= 2; }; g.userData.state(0); return g;
};
/** Sectional garage door, 4 panels hinged to each other. fold(k): 0 shut, 1 folded in. ribs: steel across the back. */
export const makeGarageDoor = (parent, w = 1.9, h = 1.6, o = {}) => {
  const g = group(parent, o), n = 4, ph = h / n, pan = [...Array(n)].map(() => { const p = group(g); mesh(box(w, ph - 0.03, 0.09, 0.03), 0x7fb6d9, {parent: p, line: 4}); for (let j = 0; j < 4; j++) mesh(box(w / 4 - 0.14, ph - 0.18, 0.04, 0.02), 0xa5d2ee, {parent: p, p: [(j - 1.5) * (w / 4), 0, 0.045], line: 0}); return p; });
  const ribs = group(g), rb = pan.map((p) => mesh(box(w, 0.1, 0.13, 0.03), STEEL, {parent: p, p: [0, 0, -0.11], line: 4})), fr = pan.map((p) => mesh(box(w * 1.0, 0.055, 0.05, 0.02), 0xffd23f, {parent: p, p: [0, -ph * 0.4, 0.06], line: 0}));
  const tr = [-1, 1].map((s) => mesh(box(0.12, h + 0.1, 0.2, 0.03), STEEL, {parent: g, p: [s * (w / 2 + 0.05), h / 2, -0.03], line: 4})), bolts = []; for (const s of [-1, 1]) for (let i = 0; i < 5; i++) bolts.push(mesh(cyl(0.05, 0.05, 0.08, 6), 0xffd23f, {parent: g, p: [s * (w / 2 + 0.05), 0.12 + (i * (h - 0.2)) / 4, 0.1], r: [PI / 2, 0, 0], line: 3}));
  g.userData = {pan, rb, fr, tr, bolts, fold: (k, wob = 0) => { let y = 0, z = 0; pan.forEach((p, i) => { const a = k * [1.15, -0.95, 1.05, -1.1][i] + wob * (i % 2 ? 1 : -1); const cy = Math.cos(a) * ph, cz = -Math.sin(a) * ph; p.position.set(0.12 * k * Math.sin(i * 2), y + cy / 2 + ph * 0.02, z + cz / 2 - 0.25 * k); p.rotation.set(-a, 0, 0.12 * k * (i - 1.5)); y += cy; z += cz; }); g.userData.top = y; }, strong: (v) => { rb.forEach((m) => (m.visible = v)); fr.forEach((m) => (m.visible = v)); bolts.forEach((m) => (m.visible = v)); tr.forEach((m) => (m.visible = v)); }};
  g.userData.fold(0); g.userData.strong(false); return g;
};

export const makeHouse = (scene) => {
  const root = group(scene), lift = group(root); // lift = everything that goes up on the poles
  const mats = {tex: roofTex(), end: toon(0xffffff).clone(), endHip: null};
  const deckM = new THREE.MeshToonMaterial({map: mats.tex.t, gradientMap: toon(1).gradientMap}), endM = new THREE.MeshToonMaterial({map: mats.tex.t, gradientMap: toon(1).gradientMap}), gabM = new THREE.MeshToonMaterial({color: WALL, gradientMap: toon(1).gradientMap}), under = new THREE.MeshToonMaterial({color: WOOD, gradientMap: toon(1).gradientMap});
  // ground: slab
  const slab = mesh(box(HW * 2 + 0.5, 0.3, HD * 2 + 0.5, 0.06), CONC, {parent: root, p: [0, 0.02, 0]});
  // floor + walls
  const floor = mesh(box(HW * 2 + 0.16, FL, HD * 2 + 0.16, 0.04), WOOD, {parent: lift, p: [0, 0.17 + FL / 2, 0]});
  const walls = group(lift, {p: [0, 0.17 + FL, 0]}), body = shell(HW, HD, WH); walls.add(body);
  const door = group(walls, {p: [0, 0, HD]}); mesh(box(0.98, 1.72, 0.12, 0.05), TRIM, {parent: door, p: [0, 0.86, 0]}); mesh(box(0.78, 1.6, 0.16, 0.05), 0x3f8fe0, {parent: door, p: [0, 0.8, 0.02]}); mesh(ball(0.06, 12, 8), 0xffd23f, {parent: door, p: [0.26, 0.78, 0.13], line: 2});
  const wins = [-1.25, 1.25].map((x) => makeWindow(walls, 0.8, 0.85, {p: [x, 1.32, HD]})), side = makeWindow(walls, 0.9, 0.85, {p: [-HW, 1.32, 0], r: [0, -PI / 2, 0]});
  const couch = group(walls, {p: [0, 0, -0.7]}); mesh(box(1.8, 0.45, 0.8, 0.12), 0x6a4fb8, {parent: couch, p: [0, 0.28, 0]}); mesh(box(1.8, 0.7, 0.28, 0.12), 0x7a5fc8, {parent: couch, p: [0, 0.65, -0.32]});
  // roof
  const roof = group(lift, {p: [0, 0.17 + FL + WH, 0]}), rg = roofGeo(), rm = new THREE.Mesh(rg.g, [deckM, gabM, under]); rm.castShadow = rm.receiveShadow = true; roof.add(rm); { const e = mesh(rg.g, 0xffffff, {}); rm.add(e.children[0]); }
  const trimF = [-1, 1].map((s) => { const L = Math.hypot(HW + OV, RISE) + 0.1; return mesh(box(L, 0.2, 0.14, 0.04), TRIM, {parent: roof, p: [(s * (HW + OV)) / 2, RISE / 2 + 0.02, HD + OV + 0.02], r: [0, 0, -s * Math.atan2(RISE, HW + OV)]}); });
  const attic = mesh(cyl(0.3, 0.3, 0.1, 28), 0x8fd4f7, {parent: roof, p: [0, 0.75, HD + OV + 0.02], r: [PI / 2, 0, 0]}), chim = mesh(box(0.45, 1.1, 0.45, 0.05), 0xc9705a, {parent: roof, p: [1.15, 1.35, -0.7]});
  const nails = group(roof); for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const n = group(nails, {p: [s * (HW - 0.05), 0, (i - 1) * 1.3], r: [0, 0, s * 0.5 * (i % 2 ? 1 : -0.6)]}); mesh(cyl(0.03, 0.02, 0.42, 8), 0x8c93a8, {parent: n, p: [0, -0.15, 0], line: 3}); }
  // hurricane straps: up the wall, over the eave
  const straps = group(lift, {p: [0, 0.17 + FL + WH, 0]}), strapL = []; for (const s of [-1, 1]) for (let i = 0; i < 4; i++) { const g = group(straps, {p: [s * (HW + 0.03), 0, (i - 1.5) * 0.95]}); mesh(box(0.05, 0.75, 0.2, 0.02), 0xffd23f, {parent: g, p: [0, -0.3, 0], line: 4}); for (const y of [-0.5, -0.25]) mesh(cyl(0.045, 0.045, 0.05, 10), 0x57536e, {parent: g, p: [s * 0.03, y, 0], r: [0, 0, PI / 2], line: 0}); strapL.push(g); }
  for (const s of [-1, 1]) { const g = group(straps, {p: [s * (HW - 0.22), 0, HD + 0.03]}); mesh(box(0.2, 0.75, 0.05, 0.02), 0xffd23f, {parent: g, p: [0, -0.3, 0], line: 4}); for (const y of [-0.5, -0.25]) mesh(cyl(0.045, 0.045, 0.05, 10), 0x57536e, {parent: g, p: [0, y, 0.03], r: [PI / 2, 0, 0], line: 0}); strapL.push(g); }
  // the rest of the load path: wall to floor to concrete
  const path = group(lift, {p: [0, 0.17, 0]}), pathL = []; for (const x of [-HW + 0.22, -0.72, 0.72, HW - 0.22]) { const g = group(path, {p: [x, 0, HD + 0.09]}); mesh(box(0.2, 0.75, 0.05, 0.02), 0xffd23f, {parent: g, p: [0, 0.38, 0], line: 4}); mesh(cyl(0.07, 0.07, 0.42, 8), STEEL, {parent: g, p: [0, -0.02, 0.05], line: 3}); mesh(cyl(0.12, 0.12, 0.09, 6), 0xffd23f, {parent: g, p: [0, 0.2, 0.05], line: 3}); pathL.push(g); }
  // garage
  const gar = group(root, {p: [HW + 1.27, 0.17, 0.25]}), gb = shell(1.2, 1.45, 1.95, 0.12, 0xffe2b0); gar.add(gb); const gRoof = mesh(box(2.66, 0.2, 3.2, 0.06), RED, {parent: gar, p: [0, 2.03, 0.02]}), hole = mesh(box(1.94, 1.64, 0.1, 0.02), 0x2a2140, {parent: gar, p: [0, 0.82, 1.42], line: 0}), jamb = mesh(box(2.12, 1.76, 0.06, 0.03), TRIM, {parent: gar, p: [0, 0.86, 1.43]}), gd = makeGarageDoor(gar, 1.86, 1.6, {p: [0, 0.02, 1.54]}), gSlab = mesh(box(2.7, 0.3, 3.3, 0.06), CONC, {parent: gar, p: [0, -0.15, 0]});
  // poles and the walls that snap off
  const poles = group(root), PH = 2.45, pl = []; for (const x of [-1.75, 0, 1.75]) for (const z of [-1.45, 1.45]) pl.push(mesh(cyl(0.15, 0.17, PH + 1.6, 18), 0x9a6540, {parent: poles, p: [x, (PH - 1.6) / 2 + 0.2, z]}));
  const brace = []; for (const z of [1.5, -1.5]) for (const s of [-1, 1]) brace.push(mesh(box(0.1, 2.5, 0.1, 0.03), 0x7f5030, {parent: poles, p: [-0.88, 1.35, z], r: [0, 0, s * 0.72], line: 4}), mesh(box(0.1, 2.5, 0.1, 0.03), 0x7f5030, {parent: poles, p: [0.88, 1.35, z], r: [0, 0, s * 0.72], line: 4}));
  const bw = group(root), panels = []; const slat = (w) => { const g = group(bw); for (let i = 0; i < 6; i++) mesh(box(w, 0.3, 0.09, 0.03), i % 2 ? 0x8fd6b8 : 0xa8e6cc, {parent: g, p: [0, (i - 2.5) * 0.36, 0], line: 4}); for (const s of [-1, 1]) mesh(box(0.1, 2.15, 0.08, 0.02), 0x5fb898, {parent: g, p: [s * w * 0.4, 0, -0.07], line: 0}); panels.push(g); return g; };
  const homes = [[-0.88, 1.32, 1.68, 0, 1.55], [0.88, 1.32, 1.68, 0, 1.55], [-1.98, 1.32, 0, PI / 2, 2.6], [1.98, 1.32, 0, PI / 2, 2.6]].map(([x, y, z, r, w]) => { const g = slat(w); g.position.set(x, y, z); g.rotation.y = r; return {x, y, z, r}; });
  const stairs = group(root, {p: [0, 0, 1.75]}), st = []; for (let i = 0; i < 9; i++) st.push(mesh(box(1.0, 0.12, 0.34, 0.03), WOOD, {parent: stairs, p: [0, 2.55 - i * 0.28, 0.25 + i * 0.3], line: 4}));

  const P = {root, lift, slab, floor, walls, body, door, wins, side, roof, rm, trimF, attic, chim, nails, straps, strapL, path, pathL, couch, gar, gb, gRoof, gd, hole, jamb, gSlab, poles, bw, panels, homes, stairs, PH, tex: mats.tex, end: endM, gabM};
  P.hip = (k) => { rg.set(k); rm.material = [deckM, k > 0.02 ? (k > 0.55 ? endM : gabM) : gabM, under]; trimF.forEach((m) => (m.visible = k < 0.02)); attic.visible = k < 0.5; attic.position.z = lerp(HD + OV + 0.02, HD * 0.72, k); };
  P.swell = (k) => { body.userData.swell(k); const f = (o, x, y, z) => { const p = swellAt(x, y, z, k); o.position.set(...p); }; wins.forEach((w, i) => f(w, (i ? 1 : -1) * 1.25, 1.32, HD)); f(side, -HW, 1.32, 0); wins.forEach((w, i) => { w.position.z += 0.2 * k; w.rotation.y = (i ? 1 : -1) * 0.42 * k; }); side.position.x -= 0.1 * k; door.position.set(0, 0, HD + 0.78 * k); };
  P.glass = (s) => { wins.forEach((w) => w.userData.state(s)); side.userData.state(s); };
  /** up: 0 on the slab, 1 on the poles. The garage slides under the house. */
  P.raise = (k, g = k) => { lift.position.y = PH * k; poles.visible = k > 0.01; poles.position.y = lerp(-PH, 0, clamp(k)); gar.position.set(lerp(HW + 1.27, 0, g), 0.17, lerp(0.25, -0.1, g)); };
  P.panelHome = () => panels.forEach((g, i) => { const h = homes[i]; g.position.set(h.x, h.y, h.z); g.rotation.set(0, h.r, 0); });
  /** Put the house in the state it has after step n. */
  P.stage = (n) => {
    root.visible = true; root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1); lift.position.set(0, 0, 0); lift.rotation.set(0, 0, 0); straps.position.set(0, 0.17 + FL + WH, 0); couch.position.set(0, 0, -0.7); walls.scale.set(1, 1, 1); walls.position.set(0, 0.17 + FL, 0); walls.rotation.set(0, 0, 0); walls.visible = floor.visible = slab.visible = true; roof.position.set(0, 0.17 + FL + WH, 0); roof.rotation.set(0, 0, 0); roof.scale.setScalar(1); roof.visible = true; gar.rotation.set(0, 0, 0); gar.visible = true; gb.visible = gRoof.visible = hole.visible = jamb.visible = gSlab.visible = gd.visible = true; gRoof.position.set(0, 2.03, 0.02); gRoof.rotation.set(0, 0, 0); chim.visible = true;
    P.hip(n >= 3 ? 1 : 0); P.swell(0); P.glass(n >= 4 ? 2 : 0); nails.visible = n < 1; straps.visible = n >= 1; strapL.forEach((s) => (s.visible = true)); path.visible = n >= 2; pathL.forEach((s) => (s.visible = true)); gd.userData.fold(0); gd.userData.strong(n >= 5); gd.position.set(0, 0.02, 1.54); gd.rotation.set(0, 0, 0); P.tex.set(0, n >= 6 ? 1 : 0); P.panelHome(); bw.visible = n >= 7; panels.forEach((p) => (p.visible = true)); P.raise(n >= 7 ? 1 : 0); stairs.visible = n >= 7; if (n >= 7) { gar.visible = false; slab.visible = true; }
  };
  P.stage(0); return P;
};
