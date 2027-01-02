// Sets and extras for the tower crane film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, tube, paint, flat, toon, rnd} from '../../lib/core.js';
import {cloud, tree} from '../../lib/props.js';

const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-Math.PI / 2, 0, 0], line: 0, ...o});
const win = (wall, glass, lit, seed) => paint(256, 512, (c, w, h) => { c.fillStyle = wall; c.fillRect(0, 0, w, h); for (let y = 0; y < 9; y++) for (let x = 0; x < 4; x++) { c.fillStyle = lit && rnd(seed + x * 7 + y * 13) > 0.45 ? '#ffe08a' : glass; c.fillRect(22 + x * 58, 22 + y * 55, 38, 34); } });
/** Dirt lot with a skyline behind it. pal: ground, patch, walls[], glass, hill, lit */
export const yard = (scene, pal = {}) => {
  const P = {ground: 0xd9a066, patch: [0xcf945a, 0xe2ad74], walls: ['#f2c9a0', '#bfe0f2', '#f7e3a1', '#e9c1d4', '#c9d8f0'], glass: '#7fb6d8', hill: [0x5fb457, 0x6cc063], lit: false, clouds: true, ...pal};
  const g = group(scene); plane(g, 400, 260, P.ground, [0, -0.02, -60]);
  for (let i = 0; i < 30; i++) mesh(cyl(1, 1, 0.01, 20), P.patch[i % 2], {parent: g, p: [(rnd(i) - 0.5) * 46, -0.01, 9 - rnd(i + 9) * 26], s: [1 + rnd(i + 4) * 2, 1, 0.6 + rnd(i + 5)], line: 0, shadow: false});
  for (let i = 0; i < 13; i++) { const h = 5 + rnd(i * 3) * 10, w = 4 + rnd(i) * 2.5; mesh(box(w, h, 4, 0.05), 0xffffff, {parent: g, p: [-36 + i * 6 + rnd(i + 5) * 2, h / 2, -30 - (i % 3) * 5], line: 4, mat: new THREE.MeshToonMaterial({map: win(P.walls[i % P.walls.length], P.glass, P.lit, i * 31), gradientMap: toon(1).gradientMap}), shadow: false}); }
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), P.hill[i % 2], {parent: g, p: [-72 + i * 18, -5, -66], s: [1.6, 0.8 + rnd(i) * 0.5, 0.6], line: 0, shadow: false});
  for (let i = 0; i < 11; i++) tree(g, [-30 + i * 6 + rnd(i) * 2, 0, -21 - rnd(i + 3) * 3], 1 + rnd(i) * 0.5, P.hill[0]);
  for (let i = 0; i < 26; i++) mesh(box(2.0, 1.1, 0.08, 0.02), i % 2 ? 0xffffff : 0xff8a3d, {parent: g, p: [-27 + i * 2.1, 0.6, -15], line: 3, shadow: false});
  for (const [x, z] of [[5.6, 4], [7, 3.2], [-4.6, 4.6], [-6, -1.2]]) { const c = group(g, {p: [x, 0, z]}); mesh(box(0.6, 0.07, 0.6, 0.02), 0xff8a3d, {parent: c, p: [0, 0.04, 0], line: 4}); mesh(cyl(0.06, 0.22, 0.75), 0xff8a3d, {parent: c, p: [0, 0.44, 0], line: 4}); mesh(cyl(0.125, 0.17, 0.2), 0xffffff, {parent: c, p: [0, 0.46, 0], line: 0}); }
  for (let i = 0; i < 6; i++) mesh(cyl(0.24, 0.24, 3, 18), 0x9aa1b1, {parent: g, p: [-8.4 + (i < 3 ? i * 0.52 : i < 5 ? (i - 2.5) * 0.52 : 0.52), 0.24 + (i < 3 ? 0 : i < 5 ? 0.45 : 0.9), -5], r: [Math.PI / 2, 0, 0], line: 4});
  if (P.clouds) [[-12, 21, -48, 3.4], [13, 25, -50, 4], [0, 31, -54, 4.4], [-24, 28, -54, 3.6], [27, 19, -50, 3]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  return g;
};
/** Concrete frame building behind the crane; front face at z = 0 of its group. set(f) shows f floors (the last one pops in). */
export const FLOOR = 1.5;
export const building = (parent, n = 10, cols = [0xc9d4e8, 0xe6ecf7, 0x9fb4d6], w = 5.6, d = 4) => {
  const g = group(parent), fl = [...Array(n)].map((_, i) => { const f = group(g, {p: [0, i * FLOOR, 0]}); for (const x of [-w / 2 + 0.25, 0, w / 2 - 0.25]) for (const z of [-0.25, -d + 0.25]) mesh(box(0.3, FLOOR - 0.2, 0.3, 0.02), cols[2], {parent: f, p: [x, (FLOOR - 0.2) / 2, z], line: 4}); mesh(box(w, 0.2, d, 0.03), cols[1], {parent: f, p: [0, FLOOR - 0.1, -d / 2], line: 4}); mesh(box(w - 0.6, FLOOR - 0.2, 0.1, 0.02), cols[0], {parent: f, p: [0, (FLOOR - 0.2) / 2, -d + 0.3], line: 0}); return f; });
  g.userData.set = (f) => fl.forEach((m, i) => { const k = Math.min(1, Math.max(0, f - i)); m.visible = k > 0.02; m.scale.set(1, Math.max(0.02, k), 1); }); g.userData.set(3); return g;
};
/** Wooden form for the foundation, square, open top. */
export const form = (parent) => { const g = group(parent); for (const s of [-1, 1]) { mesh(box(4.0, 0.9, 0.16, 0.03), 0xe8b16b, {parent: g, p: [0, 0.35, s * 1.92]}); mesh(box(0.16, 0.9, 3.9, 0.03), 0xe8b16b, {parent: g, p: [s * 1.92, 0.35, 0]}); } for (let i = 0; i < 6; i++) { mesh(cyl(0.045, 0.045, 3.7, 8), 0xb0553a, {parent: g, p: [0, 0.35, -1.5 + i * 0.6], r: [0, 0, Math.PI / 2], line: 2}); mesh(cyl(0.045, 0.045, 3.7, 8), 0xb0553a, {parent: g, p: [-1.5 + i * 0.6, 0.4, 0], r: [Math.PI / 2, 0, 0], line: 2}); } return g; };
export const ladder = (parent) => { const g = group(parent); for (const s of [-1, 1]) mesh(box(0.16, 5.2, 0.12, 0.04), 0xff8a3d, {parent: g, p: [s * 0.5, 2.6, 0]}); for (let i = 0; i < 9; i++) mesh(box(0.95, 0.12, 0.1, 0.03), 0xe9edf5, {parent: g, p: [0, 0.4 + i * 0.55, 0], line: 4}); return g; };
export const fish = (parent) => { const g = group(parent); mesh(ball(0.6, 24, 16), 0x4fb0f0, {parent: g, s: [1.35, 0.85, 0.5]}); mesh(extrude(poly([[0, 0], [0.7, 0.5], [0.55, 0], [0.7, -0.5]]), 0.1, 0.03), 0x2f86d0, {parent: g, p: [0.65, 0, -0.05]}); mesh(extrude(poly([[-0.3, 0], [0.4, 0], [0.3, 0.45]]), 0.08, 0.03), 0x2f86d0, {parent: g, p: [0, 0.4, -0.04], line: 4}); mesh(ball(0.15, 14, 10), 0xffffff, {parent: g, p: [-0.45, 0.14, 0.24], line: 3}); mesh(ball(0.075, 10, 8), 0x1b1830, {parent: g, p: [-0.5, 0.14, 0.36], line: 0}); return g; };
export const milk = (parent) => { const g = group(parent); mesh(box(0.42, 0.55, 0.42, 0.1), 0xffffff, {parent: g, p: [0, -0.32, 0], line: 4}); mesh(cyl(0.1, 0.17, 0.2, 16), 0xffffff, {parent: g, p: [0, 0.02, 0], line: 4}); mesh(cyl(0.11, 0.11, 0.09, 16), 0x3f8df0, {parent: g, p: [0, 0.15, 0], line: 3}); mesh(box(0.43, 0.2, 0.43, 0.02), 0x57b8f0, {parent: g, p: [0, -0.36, 0], line: 0}); mesh(ringGeo(0.13, 0.045, 16, Math.PI), 0xffffff, {parent: g, p: [0, -0.08, -0.2], r: [0, Math.PI / 2, -Math.PI / 2], line: 3}); return g; };
/** Rooster weather vane; userData.turn rotates. Points +x (into the wind = beak). */
export const vane = (parent) => {
  const g = group(parent); mesh(extrude(poly([[-3.2, 0], [3.2, 0], [0, 2.1]]), 3, 0.05), 0xe2574c, {parent: g, p: [0, -2.4, -1.5]}); mesh(cyl(0.07, 0.07, 1.5), 0x343150, {parent: g, p: [0, 0.3, 0], line: 4}); const t = group(g, {p: [0, 1.0, 0]});
  mesh(cyl(0.06, 0.06, 3.4), 0x343150, {parent: t, r: [0, 0, Math.PI / 2], line: 4}); mesh(new THREE.ConeGeometry(0.24, 0.55, 16), 0xffc53a, {parent: t, p: [1.9, 0, 0], r: [0, 0, -Math.PI / 2], line: 4}); mesh(extrude(poly([[-0.3, 0], [0.5, 0.42], [0.5, -0.42], [-0.3, -0.2]]), 0.06, 0.02), 0xffc53a, {parent: t, p: [-1.7, 0, -0.03], line: 4});
  const s = new THREE.Shape(); s.moveTo(-0.95, 0.95); s.quadraticCurveTo(-1.35, 1.7, -0.65, 1.95); s.quadraticCurveTo(-0.75, 1.3, -0.2, 1.05); s.quadraticCurveTo(0.3, 1.0, 0.4, 1.55); s.quadraticCurveTo(0.55, 1.95, 0.85, 1.75); s.lineTo(1.2, 1.6); s.lineTo(0.88, 1.5); s.quadraticCurveTo(0.95, 0.5, 0.15, 0.32); s.quadraticCurveTo(-0.7, 0.3, -0.95, 0.95); mesh(extrude(s, 0.14, 0.03), 0xffc53a, {parent: t, p: [0, 0, -0.07]}); mesh(extrude(poly([[0.45, 1.75], [0.5, 2.1], [0.62, 1.9], [0.72, 2.12], [0.82, 1.8]]), 0.12, 0.02), 0xe2574c, {parent: t, p: [0, 0, -0.06], line: 4}); mesh(ball(0.06, 10, 8), 0x1b1830, {parent: t, p: [0.72, 1.62, 0.12], line: 0}); mesh(cyl(0.04, 0.04, 0.4), 0x343150, {parent: t, p: [0, 0.2, 0], line: 3});
  g.userData.turn = t; return g;
};
export const ghost = (parent) => { const g = group(parent); mesh(ball(0.6, 24, 16), 0xffffff, {parent: g, p: [0, 0.5, 0], glow: 0.35}); mesh(cyl(0.6, 0.72, 0.9, 28), 0xffffff, {parent: g, glow: 0.35}); for (let i = 0; i < 7; i++) { const a = i * 0.9; mesh(ball(0.2, 12, 8), 0xffffff, {parent: g, p: [Math.cos(a) * 0.52, -0.48, Math.sin(a) * 0.52], glow: 0.35, line: 4}); } for (const s of [-1, 1]) mesh(ball(0.1, 12, 8), 0x1b1830, {parent: g, p: [s * 0.2, 0.6, 0.55], s: [1, 1.4, 0.6], line: 0}); mesh(ball(0.12, 12, 8), 0x1b1830, {parent: g, p: [0, 0.28, 0.6], s: [0.8, 1.3, 0.5], line: 0}); return g; };
/** Wind streaks and leaves blowing toward +x in front of and around the crane. */
export const gale = (scene, n = 26, col = 0xffffff) => {
  const l = [...Array(n)].map((_, i) => mesh(box(2.6 + rnd(i) * 2.6, 0.09, 0.09, 0.04), col, {parent: scene, line: 0, shadow: false, mat: toon(col, {opacity: 0.75, glow: 0.5})})), lf = [...Array(14)].map((_, i) => mesh(ball(0.2, 8, 6), [0xf28b50, 0xf5c33b, 0x8fce5a][i % 3], {parent: scene, s: [1.3, 0.25, 0.8], line: 3, shadow: false}));
  return (t, on = true, sp = 20) => { l.forEach((m, i) => { m.visible = on; m.position.set(((t * sp * (0.8 + rnd(i) * 0.5) + rnd(i + 5) * 40) % 40) - 18, 0.8 + rnd(i + 9) * 15, 6 - rnd(i + 2) * 11); }); lf.forEach((m, i) => { m.visible = on; const u = (t * sp * 0.6 * (0.8 + rnd(i) * 0.5) + rnd(i + 15) * 40) % 40; m.position.set(u - 18, 1 + rnd(i + 19) * 10 + Math.sin(t * 5 + i), 7 - rnd(i + 2) * 9); m.rotation.set(t * 9 + i, t * 7, i); }); };
};
