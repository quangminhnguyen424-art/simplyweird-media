// Sets and extras for the garbage truck film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, tube, paint, toon, rnd} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
import {junk} from './truck.js';
const DK = 0x2c2a40;
const plane = (g, w, d, c, p) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-Math.PI / 2, 0, 0], line: 0});
/** Landfill: dirt, hills of trash, gulls. userData.gulls(t) */
export const landfill = (scene) => {
  const g = group(scene); plane(g, 260, 200, 0xc79a63, [0, -0.02, -40]);
  for (let i = 0; i < 22; i++) mesh(cyl(1, 1, 0.01, 20), i % 2 ? 0xb98a55 : 0xd3a872, {parent: g, p: [(rnd(i) - 0.5) * 36, -0.01, 6 - rnd(i + 9) * 20], s: [1 + rnd(i + 4) * 2, 1, 0.6 + rnd(i + 5)], line: 0, shadow: false});
  const hills = group(g);
  for (const [x, z, r] of [[-9, -11, 4.2], [0, -14, 5.6], [9, -12, 4.6], [16, -17, 6]]) { mesh(ball(r, 24, 14), 0xa8794c, {parent: hills, p: [x, -r * 0.35, z], s: [1.3, 0.8, 0.8], line: 4}); for (let i = 0; i < 16; i++) { const a = rnd(i + x) * Math.PI, e = 0.25 + rnd(i * 3 + x) * 0.9, q = junk(hills, i + 3, {line: 3}); q.position.set(x + Math.cos(a) * Math.cos(e) * r * 1.3, -r * 0.35 + Math.sin(e) * r * 0.82, z + Math.sin(a) * Math.cos(e) * r * 0.82); q.scale.setScalar(1.6); q.rotation.set(i, i * 2, i); } }
  for (let i = 0; i < 8; i++) mesh(ball(12, 24, 14), i % 2 ? 0x8fae5b : 0x9dba66, {parent: g, p: [-56 + i * 16, -4, -60], s: [1.5, 0.8 + rnd(i) * 0.4, 0.6], line: 0, shadow: false});
  [[-9, 15, -34, 2.6], [10, 18, -38, 3.2], [1, 23, -44, 3.6]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  const gl = [...Array(5)].map((_, i) => { const b = group(g), wing = [-1, 1].map((s) => { const w = group(b); mesh(box(0.9, 0.06, 0.28, 0.03), 0xffffff, {parent: w, p: [s * 0.45, 0, 0], line: 3, shadow: false}); return w; }); mesh(ball(0.2, 12, 8), 0xffffff, {parent: b, s: [0.8, 0.8, 1.7], line: 3, shadow: false}); return {b, wing, i}; });
  g.userData.lot = (on) => { hills.visible = !on; gl.forEach(({b}) => (b.visible = !on)); };
  g.userData.gulls = (t) => gl.forEach(({b, wing, i}) => { const a = t * 0.8 + i * 1.3; b.position.set(Math.cos(a) * (4 + i), 7 + (i % 3) * 1.1 + 0.3 * Math.sin(t * 3 + i), -6 + Math.sin(a) * 3); b.rotation.y = -a; wing.forEach((w, k) => (w.rotation.z = (k ? 1 : -1) * 0.5 * Math.sin(t * 9 + i))); });
  return g;
};
const FLAME = () => lathe([[0, -0.42], [0.2, -0.38], [0.36, -0.22], [0.42, 0], [0.36, 0.24], [0.22, 0.5], [0.1, 0.74], [0, 0.98]], 16);
/** Cartoon fire, base at y=0, about 1 wide and 1.6 tall. userData.burn(t, k) */
export const fire = (parent, o = {}) => {
  const g = group(parent, o), n = 9, fl = [...Array(n)].map((_, i) => mesh(FLAME(), i % 3 === 0 ? 0xffe066 : i % 3 === 1 ? 0xff9a2e : 0xff5a36, {parent: g, line: i % 3 === 2 ? 3 : 0, glow: 0.9, shadow: false}));
  g.userData.burn = (t, k = 1) => fl.forEach((m, i) => { const u = (t * (1.3 + rnd(i) * 0.5) + rnd(i + 4)) % 1, s = (1 - u) * (0.6 + 0.6 * rnd(i + 8)) * k; m.visible = s > 0.03; m.position.set((rnd(i + 2) - 0.5) * 0.95 * (1 - u * 0.6), 0.1 + u * 1.7 * k, (rnd(i + 6) - 0.5) * 0.7 + (i % 3 === 0 ? 0.2 : 0)); m.scale.set(s, s * 1.25, s); m.rotation.z = 0.22 * Math.sin(t * 9 + i * 2); });
  return g;
};
/** Grey puffs rising from the origin. userData.puff(t, k) */
export const smoke = (parent, n = 10, col = 0x5a5670) => { const g = group(parent), l = [...Array(n)].map((_, i) => mesh(ball(0.5, 14, 10), i % 2 ? col : 0x76728c, {parent: g, line: 3, shadow: false})); g.userData.puff = (t, k = 1) => l.forEach((m, i) => { const u = (t * 0.6 + i / n) % 1; m.visible = k > 0; m.position.set(0.5 * Math.sin(i * 2 + u * 3), u * 4, 0.3 * Math.cos(i * 3)); m.scale.setScalar(Math.max(0.01, Math.sin(Math.PI * u) * (0.5 + 0.7 * u) * k)); }); return g; };
/** Electric toothbrush, 4 tall, standing on its end. userData.cover = front shell half, .cell = battery */
export const toothbrush = (parent) => {
  const g = group(parent), shell = mesh(cyl(0.4, 0.46, 2.3, 32), 0xffffff, {parent: g, p: [0, 1.2, 0]}); mesh(cyl(0.47, 0.47, 0.35, 32), 0x57b8e8, {parent: g, p: [0, 0.18, 0]}); mesh(cyl(0.14, 0.3, 0.5, 24), 0x57b8e8, {parent: g, p: [0, 2.55, 0]}); mesh(cyl(0.1, 0.12, 1.2, 16), 0xffffff, {parent: g, p: [0, 3.3, 0]});
  const head = group(g, {p: [0, 4.0, 0]}); mesh(box(0.42, 0.62, 0.22, 0.1), 0xffffff, {parent: head}); for (let i = 0; i < 12; i++) mesh(box(0.08, 0.08, 0.34, 0.02), i % 2 ? 0x57b8e8 : 0xeaf7ff, {parent: head, p: [-0.12 + (i % 3) * 0.12, -0.2 + Math.floor(i / 3) * 0.13, 0.26], line: 2});
  const btn = mesh(cyl(0.13, 0.13, 0.08, 20), 0x35c26b, {parent: g, p: [0, 1.7, 0.42], r: [Math.PI / 2, 0, 0], line: 4, glow: 0.5}), cell = group(g, {p: [0, 1.05, 0.44]}); mesh(box(0.52, 1.3, 0.1, 0.05), DK, {parent: cell, line: 0}); mesh(cyl(0.19, 0.19, 1.0, 24), 0xffc53a, {parent: cell, p: [0, -0.02, 0.06], line: 4}); mesh(cyl(0.195, 0.195, 0.22, 24), DK, {parent: cell, p: [0, 0.3, 0.06], line: 0}); mesh(cyl(0.07, 0.07, 0.1, 14), STEEL2, {parent: cell, p: [0, 0.53, 0.06], line: 3});
  g.userData = {head, btn, cell, shell}; return g;
};
const STEEL2 = 0xc7d0de;
export const couch = (parent) => { const g = group(parent); mesh(box(1.7, 0.42, 0.9, 0.1), 0x8a6ad0, {parent: g, p: [0, 0.35, 0]}); mesh(box(1.7, 0.85, 0.3, 0.12), 0x7a5bc0, {parent: g, p: [0, 0.72, -0.35]}); for (const s of [-1, 1]) mesh(box(0.28, 0.62, 0.95, 0.12), 0x7a5bc0, {parent: g, p: [s * 0.85, 0.48, 0]}); return g; };
export const battery = (parent, col = 0xffc53a, s = 1) => { const g = group(parent, {s}); mesh(cyl(0.22, 0.22, 0.8, 24), col, {parent: g}); mesh(cyl(0.225, 0.225, 0.2, 24), DK, {parent: g, p: [0, 0.3, 0], line: 0}); mesh(cyl(0.08, 0.08, 0.1, 14), STEEL2, {parent: g, p: [0, 0.45, 0], line: 3}); return g; };
export const dropBox = (parent) => { const g = group(parent); const tex = paint(512, 512, (c) => { c.fillStyle = '#2fa866'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#fff'; c.font = '800 84px Baloo'; c.textAlign = 'center'; c.fillText('BATTERIES', 256, 220); c.fillText('HERE', 256, 320); }); mesh(box(2.6, 2.2, 1.6, 0.12), 0x2fa866, {parent: g, p: [0, 1.1, 0]}); mesh(new THREE.PlaneGeometry(2.3, 1.9), 0xffffff, {parent: g, p: [0, 1.1, 0.83], mat: new THREE.MeshToonMaterial({map: tex, gradientMap: toon(1).gradientMap}), line: 0}); mesh(box(1.5, 0.08, 0.6, 0.03), DK, {parent: g, p: [0, 2.21, 0], line: 0}); return g; };
export const cup = (parent) => { const g = group(parent); mesh(lathe([[0, 0], [0.26, 0], [0.34, 0.8], [0.3, 0.8], [0.24, 0.06], [0, 0.06]], 28), 0xffffff, {parent: g, mat: toon(0xffffff, {side: 2})}); mesh(cyl(0.31, 0.31, 0.05, 24), 0x9bb53c, {parent: g, p: [0, 0.7, 0], line: 0, glow: 0.3}); return g; };
export const hose = (parent, a, b) => { const g = group(parent); mesh(tube([a, [(a[0] + b[0]) / 2, a[1] - 0.3, a[2]], b], 0.12), 0xe2574c, {parent: g}); return g; };
export const phone = (parent) => { const g = group(parent); mesh(box(2.4, 4.6, 0.3, 0.3), DK, {parent: g}); mesh(box(2.1, 4.1, 0.06, 0.2), 0xe2574c, {parent: g, p: [0, 0, 0.15], line: 0, glow: 0.4}); return g; };
