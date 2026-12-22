// Sets and extras for the electric scooter film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, tube, paint, flat, toon, rnd} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';
const HALF = Math.PI / 2, DK = 0x343150;
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-HALF, 0, 0], line: 0, ...o});

/** Plain studio for cutaway shots: one colour, soft floor. */
export const studio = (st, top, bottom, o = {}) => { const s = st.scene(top, bottom, {area: 8, ...o}); plane(s, 200, 200, new THREE.Color(bottom).getHex(), [0, 0, 0]); return s; };

const shopTex = (wall, win) => paint(256, 512, (c, w, h) => {
  c.fillStyle = wall; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(0,0,0,.08)'; c.fillRect(0, 0, w, 14);
  for (let r = 0; r < 3; r++) for (let k = 0; k < 2; k++) { c.fillStyle = '#1b1830'; c.fillRect(28 + k * 112, 40 + r * 110, 88, 78); c.fillStyle = win; c.fillRect(34 + k * 112, 46 + r * 110, 76, 66); c.fillStyle = 'rgba(255,255,255,.35)'; c.fillRect(34 + k * 112, 46 + r * 110, 76, 18); }
  c.fillStyle = '#1b1830'; c.fillRect(22, 380, 212, 132); c.fillStyle = '#cdeeff'; c.fillRect(30, 388, 120, 124); c.fillStyle = '#8a5a3a'; c.fillRect(160, 388, 66, 124);
});
/** City street along x. Bike lane at z 0, sidewalk and shops behind. scroll(d) moves the world backwards by d. */
export const city = (scene) => {
  const g = group(scene), mv = [], L = 72, add = (x, m) => { m.userData.x = x; mv.push(m); return m; };
  plane(g, 260, 200, 0x7ccc62, [0, -0.04, -60]); plane(g, 260, 30, 0x8d93a8, [0, -0.02, 8]);
  plane(g, 260, 4.6, 0x5fb8a8, [0, 0, 0]);                                         // bike lane
  for (const z of [-2.3, 2.3]) plane(g, 260, 0.14, 0xffffff, [0, 0.012, z]);
  mesh(box(260, 0.22, 0.3, 0.04), 0xd6dbe6, {parent: g, p: [0, 0.11, -2.75], line: 3}); plane(g, 260, 3.6, 0xe9dcc4, [0, 0.22, -4.7]);
  for (let i = 0; i < 18; i++) add(i * 4 - 36, plane(g, 1.6, 0.16, 0xffffff, [0, 0.014, 4.2]));
  for (let i = 0; i < 24; i++) add(i * 3 - 36, plane(g, 0.06, 3.6, 0xcdbf9f, [0, 0.225, -4.7]));
  const cols = [['#f2c9a0', '#bfe9ff'], ['#bfe0f2', '#fff3b0'], ['#f7b8c4', '#bfe9ff'], ['#f7e3a1', '#cdeeff'], ['#c9b6f0', '#fff3b0'], ['#b9e6c0', '#bfe9ff']], aw = [0xe2574c, 0x3f8fe0, 0xffd23f, 0x35c26b, 0xff8a3d, 0x7a5fb0];
  for (let i = 0; i < 9; i++) { const h = 7 + (i * 5 % 3) * 1.6, b = group(g, {p: [0, 0.22, -9.2]}); add(i * 8 - 36, b);
    mesh(box(7.4, h, 5, 0.06), 0xffffff, {parent: b, p: [0, h / 2, 0], mat: new THREE.MeshToonMaterial({map: shopTex(...cols[i % 6]), gradientMap: toon(1).gradientMap}), line: 4});
    mesh(box(7.6, 0.3, 5.2, 0.05), 0xfaf3e4, {parent: b, p: [0, h + 0.1, 0], line: 4}); mesh(box(6.6, 0.18, 1.5, 0.04), aw[i % 6], {parent: b, p: [0, 2.75, 2.9], r: [0.35, 0, 0], line: 4}); }
  for (let i = 0; i < 6; i++) add(i * 12 - 33, tree(g, [0, 0.22, -3.9], 1.0 + rnd(i) * 0.25));
  for (let i = 0; i < 6; i++) { const p = group(g, {p: [0, 0.22, -3.4]}); add(i * 12 - 27, p); mesh(cyl(0.07, 0.09, 4.4, 10), DK, {parent: p, p: [0, 2.2, 0], line: 3}); mesh(box(0.2, 0.14, 1.0, 0.04), DK, {parent: p, p: [0, 4.4, 0.4], line: 3}); mesh(ball(0.2, 14, 10), 0xfff3b0, {parent: p, p: [0, 4.25, 0.82], line: 3, glow: 0.7}); }
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -3, -70 - rnd(i) * 10], s: [1.5, 0.9 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false});
  [[-9, 17, -40, 2.8], [10, 20, -44, 3.4], [1, 25, -50, 3.8], [-20, 23, -50, 3.2], [22, 16, -46, 2.6]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  g.userData.scroll = (d) => mv.forEach((m) => { m.position.x = ((((m.userData.x - d + 36) % L) + L) % L) - 36; }); g.userData.scroll(0); return g;
};
export const puddle = (parent) => { const g = group(parent); mesh(cyl(1, 1, 0.012, 28), 0x6fd0ff, {parent: g, p: [0, 0.012, 0], s: [1.7, 1, 0.95], line: 0, shadow: false, glow: 0.25}); mesh(cyl(1, 1, 0.014, 20), 0xc9f0ff, {parent: g, p: [0.3, 0.014, -0.15], s: [0.7, 1, 0.3], line: 0, shadow: false, glow: 0.3}); return g; };
/** A real hole: only sensible on a raised road built with roadWithHole(). */
export const pothole = (parent) => { const g = group(parent); mesh(cyl(1, 1, 0.012, 24), 0x3a3550, {parent: g, p: [0, 0.012, 0], s: [0.62, 1, 0.5], line: 0, shadow: false}); mesh(ringGeo(1, 0.07, 24), 0x6f7488, {parent: g, p: [0, 0.02, 0], r: [HALF, 0, 0], s: [0.62, 0.5, 1], line: 0, shadow: false}); for (let i = 0; i < 6; i++) mesh(box(0.14, 0.07, 0.1, 0.02), 0x6f7488, {parent: g, p: [Math.cos(i * 1.1) * 0.78, 0.035, Math.sin(i * 1.1) * 0.62], r: [0, i, 0], line: 3}); return g; };
export const trafficLight = (parent) => { const g = group(parent); mesh(cyl(0.09, 0.11, 4.2, 12), DK, {parent: g, p: [0, 2.1, 0], line: 3}); mesh(box(0.62, 1.7, 0.5, 0.1), DK, {parent: g, p: [0, 4.6, 0]}); const l = [0xff4b4b, 0xffd23f, 0x35c26b].map((c, i) => mesh(ball(0.2, 16, 12), c, {parent: g, p: [0, 5.1 - i * 0.5, 0.24], line: 0, mat: new THREE.MeshToonMaterial({color: c, gradientMap: toon(1).gradientMap, emissive: c, emissiveIntensity: 0.1})})); g.userData.set = (k) => l.forEach((m, i) => (m.material.emissiveIntensity = i === k ? 1.1 : 0.03, m.material.color.set(i === k ? [0xff4b4b, 0xffd23f, 0x35c26b][i] : 0x4a4668))); g.userData.set(0); return g; };
export const cart = (parent) => {
  const g = group(parent), b = group(g), W = 0xc3cad8;
  for (const z of [-0.42, 0.42]) { mesh(box(1.5, 0.05, 0.05, 0.02), W, {parent: b, p: [0, 1.5, z], line: 3}); mesh(box(1.3, 0.05, 0.05, 0.02), W, {parent: b, p: [-0.05, 0.85, z], line: 3}); for (let i = 0; i < 6; i++) mesh(box(0.04, 0.68, 0.04, 0.01), W, {parent: b, p: [-0.68 + i * 0.27, 1.17, z], line: 0}); }
  for (const x of [-0.72, 0.72]) for (let i = 0; i < 4; i++) mesh(box(0.04, 0.68, 0.04, 0.01), W, {parent: b, p: [x, 1.17, -0.3 + i * 0.2], line: 0}); mesh(box(1.34, 0.05, 0.84, 0.02), W, {parent: b, p: [-0.03, 0.84, 0], line: 3});
  mesh(box(1.3, 0.05, 0.7, 0.02), W, {parent: b, p: [0, 0.3, 0], line: 3}); for (const z of [-0.34, 0.34]) { mesh(box(0.05, 0.6, 0.05, 0.02), W, {parent: b, p: [-0.55, 0.57, z], line: 0}); mesh(box(0.05, 1.5, 0.05, 0.02), W, {parent: b, p: [-0.9, 1.0, z], r: [0, 0, -0.3], line: 3}); }
  mesh(cyl(0.05, 0.05, 0.9, 10), 0xe2574c, {parent: b, p: [-1.1, 1.66, 0], r: [HALF, 0, 0], line: 3});
  const wh = [[-0.5, -0.34], [-0.5, 0.34], [0.55, -0.34], [0.55, 0.34]].map(([x, z]) => mesh(cyl(0.13, 0.13, 0.08, 16), DK, {parent: g, p: [x, 0.13, z], r: [HALF, 0, 0], line: 3}));
  const cols = [0xff8a3d, 0x35c26b, 0xffd23f, 0xe2574c, 0x3f8fe0, 0xf4f1ea, 0xc98a4e], food = cols.map((c, i) => mesh(i % 3 === 0 ? ball(0.2, 14, 10) : i % 3 === 1 ? box(0.3, 0.42, 0.22, 0.04) : cyl(0.14, 0.14, 0.36, 14), c, {parent: g, line: 3}));
  g.userData = {b, wh, food}; return g;
};
/** Bicycle seen from the side, front = +x. Wheels turn with roll(d). */
export const bike = (parent, col = 0x3f8fe0) => {
  const g = group(parent), R = 0.62, wh = [-0.95, 0.95].map((x) => { const w = group(g, {p: [x, R, 0]}); mesh(ringGeo(R - 0.05, 0.055, 40), DK, {parent: w, line: 3}); for (let i = 0; i < 8; i++) mesh(cyl(0.012, 0.012, R * 2 - 0.12, 6), 0xc3cad8, {parent: w, r: [0, 0, i * 0.3927 * 2 / 2], line: 0}); mesh(cyl(0.07, 0.07, 0.1, 10), 0xc3cad8, {parent: w, r: [HALF, 0, 0], line: 0}); return w; });
  const bar = (a, b, r = 0.04) => mesh(tube([a, b], r, 2), col, {parent: g, line: 3}); bar([-0.95, R, 0], [-0.25, R + 0.75, 0]); bar([-0.25, R + 0.75, 0], [0.62, R + 0.8, 0]); bar([0.62, R + 0.8, 0], [0.95, R, 0]); bar([-0.25, R + 0.75, 0], [0, R, 0]); bar([0, R, 0], [-0.95, R, 0]); bar([0, R, 0], [0.62, R + 0.8, 0]);
  mesh(box(0.34, 0.07, 0.16, 0.03), DK, {parent: g, p: [-0.3, R + 0.86, 0], line: 3}); mesh(cyl(0.03, 0.03, 0.6, 8), DK, {parent: g, p: [0.6, R + 0.98, 0], r: [HALF, 0, 0], line: 3}); mesh(cyl(0.03, 0.03, 0.22, 8), DK, {parent: g, p: [0.61, R + 0.88, 0], line: 0});
  g.userData.roll = (d) => wh.forEach((w) => (w.rotation.z = -d / R)); return g;
};
/** Hub motor opened up: coils fixed on the axle, a ring of magnets in the wheel turning around them. Axis = z. */
export const hubCut = (parent) => {
  const g = group(parent), rot = group(g);
  mesh(ringGeo(2.0, 0.32, 56), 0x2b2940, {parent: rot}); mesh(ringGeo(1.62, 0.09, 56), 0xf4f1ea, {parent: rot, line: 0});
  const mags = [...Array(16)].map((_, i) => mesh(box(0.5, 0.2, 0.5, 0.04), i % 2 ? 0xe2574c : 0x3f8fe0, {parent: rot, p: [Math.cos(i * 0.3927) * 1.42, Math.sin(i * 0.3927) * 1.42, 0], r: [0, 0, i * 0.3927 + HALF], line: 3}));
  const stat = group(g); mesh(cyl(0.5, 0.5, 0.5, 24), 0x8b93a7, {parent: stat, r: [HALF, 0, 0]});
  const coils = [...Array(9)].map((_, i) => { const a = i * 0.698, c = group(stat, {p: [Math.cos(a) * 0.86, Math.sin(a) * 0.86, 0], r: [0, 0, a]}); mesh(box(0.62, 0.2, 0.36, 0.03), 0x8b93a7, {parent: c, line: 0}); const m = mesh(box(0.42, 0.36, 0.5, 0.1), 0xff9a3d, {parent: c, mat: new THREE.MeshToonMaterial({color: 0xff9a3d, gradientMap: toon(1).gradientMap, emissive: 0xffd23f, emissiveIntensity: 0}), line: 3}); mesh(box(0.1, 0.44, 0.46, 0.03), 0x8b93a7, {parent: c, p: [0.3, 0, 0], line: 0}); return m; });
  const axle = mesh(cyl(0.16, 0.16, 2.4, 14), 0xc3cad8, {parent: g, r: [HALF, 0, 0]});
  g.userData = {rot, coils, mags, axle, stat}; return g;
};
/** Battery pack opened: 30 cells in 10 groups of 3, standing up, plus the board. */
export const cellPack = (parent) => {
  const g = group(parent); mesh(box(7.4, 0.3, 2.6, 0.1), DK, {parent: g, p: [0, 0.15, 0]});
  const cells = [...Array(30)].map((_, i) => { const c = group(g, {p: [-3.15 + (i % 10) * 0.7, 0.3, -0.75 + Math.floor(i / 10) * 0.75]}); const m = new THREE.MeshToonMaterial({color: 0x35c26b, gradientMap: toon(1).gradientMap, emissive: 0xff3b1f, emissiveIntensity: 0}); mesh(cyl(0.29, 0.29, 1.5, 20), 0x35c26b, {parent: c, p: [0, 0.75, 0], mat: m}); mesh(cyl(0.3, 0.3, 0.14, 20), 0xf4f1ea, {parent: c, p: [0, 1.4, 0], line: 0}); mesh(cyl(0.12, 0.12, 0.1, 12), 0xc3cad8, {parent: c, p: [0, 1.54, 0], line: 3}); c.userData.m = m; return c; });
  const board = group(g, {p: [0, 0.3, 1.75]}); mesh(box(5.6, 0.12, 0.9, 0.04), 0x35c26b, {parent: board, p: [0, 0.06, 0]}); mesh(box(0.9, 0.16, 0.5, 0.03), DK, {parent: board, p: [-0.4, 0.18, 0], line: 3}); for (let i = 0; i < 10; i++) mesh(box(0.1, 0.06, 0.2, 0.01), 0xffd23f, {parent: board, p: [-2.5 + i * 0.55, 0.14, -0.3], line: 0});
  const sw = group(board, {p: [2.0, 0.14, 0]}); for (const x of [-0.3, 0.3]) mesh(cyl(0.1, 0.1, 0.12, 12), 0xc3cad8, {parent: sw, p: [x, 0.04, 0], line: 3}); const arm = group(sw, {p: [-0.3, 0.12, 0]}); mesh(box(0.64, 0.07, 0.12, 0.02), 0xffd23f, {parent: arm, p: [0.3, 0, 0], line: 3});
  const eye = mesh(ball(0.2, 16, 12), 0x8ef06a, {parent: board, p: [1.1, 0.24, 0], line: 3, mat: new THREE.MeshToonMaterial({color: 0x8ef06a, gradientMap: toon(1).gradientMap, emissive: 0x8ef06a, emissiveIntensity: 0.8})});
  g.userData = {cells, board, arm, eye}; return g;
};
export const flame = (parent, s = 1) => { const g = group(parent, {s}); const a = mesh(lathe([[0, 0], [0.3, 0.1], [0.42, 0.4], [0.3, 0.85], [0.1, 1.25], [0, 1.5]], 16), 0xff7a1f, {parent: g, line: 4, shadow: false, glow: 0.8}); const b = mesh(lathe([[0, 0], [0.18, 0.1], [0.24, 0.35], [0.14, 0.7], [0, 0.95]], 14), 0xffe14d, {parent: g, p: [0, 0.03, 0.08], line: 0, shadow: false, glow: 1}); g.userData.flick = (t, i = 0) => { const k = 1 + 0.16 * Math.sin(t * 19 + i * 2.1); a.scale.set(1 / k, k, 1 / k); b.scale.set(1, 1 + 0.25 * Math.sin(t * 27 + i), 1); g.rotation.z = 0.1 * Math.sin(t * 11 + i * 3); }; return g; };
/** Wall plug + cable end; the charger brick sits on the floor. */
export const charger = (parent) => { const g = group(parent); mesh(box(0.9, 0.5, 0.6, 0.1), DK, {parent: g, p: [0, 0.25, 0]}); mesh(ball(0.06, 8, 6), 0xff4b4b, {parent: g, p: [0.3, 0.5, 0.2], line: 0, glow: 1}); return g; };
export const desk = (parent) => { const g = group(parent), wood = 0xd99a5b; mesh(box(5.2, 0.2, 2.4, 0.05), wood, {parent: g, p: [0, 2.0, 0]}); for (const x of [-2.4, 2.4]) mesh(box(0.2, 1.9, 2.2, 0.04), 0xa8683a, {parent: g, p: [x, 0.95, 0]}); mesh(box(5, 1.0, 0.1, 0.03), 0xa8683a, {parent: g, p: [0, 1.4, -1.1], line: 3});
  mesh(box(1.5, 1.0, 0.1, 0.05), DK, {parent: g, p: [0.5, 2.9, -0.5]}); mesh(box(1.34, 0.84, 0.02, 0.02), 0x8fe3ff, {parent: g, p: [0.5, 2.9, -0.44], line: 0, glow: 0.4}); mesh(box(0.14, 0.4, 0.1, 0.03), DK, {parent: g, p: [0.5, 2.3, -0.5], line: 3}); mesh(box(0.6, 0.06, 0.4, 0.02), DK, {parent: g, p: [0.5, 2.13, -0.5], line: 3});
  mesh(cyl(0.16, 0.13, 0.3, 16), 0xe2574c, {parent: g, p: [-1.5, 2.25, 0.3], line: 3}); mesh(box(0.9, 0.05, 0.4, 0.02), 0xf4f1ea, {parent: g, p: [0.5, 2.13, 0.4], line: 3}); return g; };
/** Hill: a straight road going down toward +x at slope A. Scooter y = -tan(A) * x. */
export const HILL = 0.3;
export const hill = (scene) => { const g = group(scene), s = group(g, {r: [0, 0, -HILL]});
  mesh(box(120, 30, 200, 0.2), 0x7ccc62, {parent: s, p: [0, -15.03, -60], line: 0}); plane(s, 120, 4.6, 0x5fb8a8, [0, 0, 0]); for (const z of [-2.3, 2.3]) plane(s, 120, 0.14, 0xffffff, [0, 0.012, z]);
  for (let i = 0; i < 9; i++) { const x = -32 + i * 8, t = tree(g, [x * Math.cos(HILL) + 0.5, -x * Math.sin(HILL) - 0.2, -5 - rnd(i) * 4], 1 + rnd(i) * 0.4); }
  for (let i = 0; i < 6; i++) mesh(box(0.14, 0.9, 0.14, 0.03), 0xffffff, {parent: s, p: [-20 + i * 8, 0.45, -2.9], line: 3});
  [[-9, 12, -34, 2.6], [8, 16, -38, 3.2], [-2, 4, -40, 3.0], [16, 2, -36, 2.4], [-18, 20, -44, 3]].forEach(([x, y, z, k]) => cloud(g, [x, y, z], k)); return g; };
export const duck = (parent, s = 1, col = 0xffd23f) => { const g = group(parent, {s}); mesh(ball(0.3, 18, 12), col, {parent: g, p: [0, 0.3, 0], s: [1.25, 1, 1]}); mesh(ball(0.2, 16, 12), col, {parent: g, p: [0.26, 0.66, 0]}); mesh(box(0.2, 0.07, 0.16, 0.03), 0xff8a3d, {parent: g, p: [0.47, 0.63, 0], line: 3}); for (const z of [-0.1, 0.1]) mesh(ball(0.035, 8, 6), DK, {parent: g, p: [0.38, 0.72, z], line: 0}); mesh(box(0.2, 0.2, 0.05, 0.02), col, {parent: g, p: [-0.38, 0.42, 0], r: [0, 0, 0.6], line: 3}); return g; };
/** Tiny scooter shape for the crowd of recalled ones. */
export const miniScooter = (parent, col) => { const g = group(parent); mesh(box(1.0, 0.1, 0.3, 0.03), col, {parent: g, p: [0, 0.22, 0], line: 3}); mesh(box(0.08, 1.1, 0.08, 0.02), 0xc3cad8, {parent: g, p: [0.52, 0.72, 0], r: [0, 0, -0.12], line: 3}); mesh(box(0.08, 0.08, 0.6, 0.02), DK, {parent: g, p: [0.45, 1.28, 0], line: 3}); for (const x of [-0.5, 0.6]) mesh(cyl(0.16, 0.16, 0.1, 12), DK, {parent: g, p: [x, 0.16, 0], r: [HALF, 0, 0], line: 3}); return g; };
export const pump = (parent) => { const g = group(parent); mesh(box(0.9, 0.1, 0.4, 0.03), DK, {parent: g, p: [0, 0.05, 0]}); mesh(cyl(0.16, 0.16, 1.5, 16), 0xe2574c, {parent: g, p: [0, 0.85, 0]}); const h = group(g, {p: [0, 1.6, 0]}); mesh(cyl(0.035, 0.035, 0.9, 8), 0xc3cad8, {parent: h, p: [0, 0.2, 0], line: 3}); mesh(cyl(0.06, 0.06, 0.9, 10), DK, {parent: h, p: [0, 0.66, 0], r: [HALF, 0, 0], line: 3}); g.userData.h = h; return g; };
