// Sets and extras for the concrete truck film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, extrude, poly, tube, paint, flat, toon, rnd} from '../../lib/core.js';
import {tree, house, cloud} from '../../lib/props.js';

const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-Math.PI / 2, 0, 0], line: 0, ...o});
/** Road along x at z=0. scroll(d) moves the world backwards by d metres. */
export const highway = (scene, o = {}) => {
  const g = group(scene), mv = [], L = 72;
  plane(g, 260, 200, 0x7ccc62, [0, -0.03, -40]); plane(g, 260, 5.4, 0x8d93a8, [0, 0, 0.1]);
  for (const z of [-2.5, 2.7]) plane(g, 260, 0.14, 0xffffff, [0, 0.012, z]);
  const add = (x, m) => { m.userData.x = x; mv.push(m); };
  for (let i = 0; i < 18; i++) add(i * 4 - 36, plane(g, 1.7, 0.16, 0xffe08a, [0, 0.014, -1.75]));
  const cols = [0xf2c9a0, 0xbfe0f2, 0xf7e3a1, 0xe9c1d4], roofs = [0xd8574a, 0x4f73b8, 0xa8683a, 0x7a5fb0];
  if (o.houses !== false) for (let i = 0; i < 8; i++) add(i * 9 - 36, house(g, [0, 0, -13 - (i % 2) * 3], cols[i % 4], roofs[(i * 3) % 4], 1.5, 0.1 * (i % 3 - 1)));
  for (let i = 0; i < 9; i++) add(i * 8 - 33, tree(g, [0, 0, -7.5 - rnd(i) * 3], 0.9 + rnd(i) * 0.5));
  for (let i = 0; i < 12; i++) add(i * 6 - 36, mesh(box(0.14, 0.8, 0.14, 0.03), 0xffffff, {parent: g, p: [0, 0.4, -3.4], line: 3}));
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -4, -60 - rnd(i) * 12], s: [1.5, 0.75 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false});
  [[-9, 15, -34, 2.6], [10, 18, -38, 3.2], [1, 23, -44, 3.6], [-19, 21, -44, 3], [22, 14, -40, 2.4]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  g.userData.scroll = (d) => mv.forEach((m) => { m.position.x = ((((m.userData.x - d + 36) % L) + L) % L) - 36; });
  g.userData.scroll(0); return g;
};
/** Building site: dirt, a wooden house frame, cones, and a square hole at (-7.2, 0, 1.4). */
export const site = (scene) => {
  const g = group(scene); plane(g, 260, 200, 0xd9a066, [0, -0.02, -40]);
  for (let i = 0; i < 26; i++) mesh(cyl(1, 1, 0.01, 20), i % 2 ? 0xcf945a : 0xe2ad74, {parent: g, p: [(rnd(i) - 0.5) * 34, -0.01, 5 - rnd(i + 9) * 20], s: [1 + rnd(i + 4) * 2, 1, 0.6 + rnd(i + 5)], line: 0, shadow: false});
  const hole = group(g, {p: [-7.2, 0, 1.2]}); plane(hole, 4.2, 3.2, 0x7a4b2c, [0, 0.005, 0]);
  for (const z of [-1.65, 1.65]) mesh(box(4.6, 0.34, 0.16, 0.03), 0xe8b16b, {parent: hole, p: [0, 0.17, z]}); for (const x of [-2.2, 2.2]) mesh(box(0.16, 0.34, 3.4, 0.03), 0xe8b16b, {parent: hole, p: [x, 0.17, 0]});
  for (let i = 0; i < 5; i++) mesh(cyl(0.035, 0.035, 4.2, 8), 0xb0553a, {parent: hole, p: [0, 0.1, -1.2 + i * 0.6], r: [0, 0, Math.PI / 2], line: 2}); for (let i = 0; i < 6; i++) mesh(cyl(0.035, 0.035, 3.1, 8), 0xb0553a, {parent: hole, p: [-1.7 + i * 0.68, 0.14, 0], r: [Math.PI / 2, 0, 0], line: 2});
  const slab = mesh(box(4.15, 0.3, 3.05, 0.03), 0x9aa1b1, {parent: hole, p: [0, 0.14, 0], line: 0}); slab.visible = false; g.userData.slab = slab; g.userData.hole = hole;
  const f = group(g, {p: [-1, 0, -9]}); const W = 0xe8b16b;
  for (let i = 0; i < 8; i++) mesh(box(0.2, 3.2, 0.2, 0.02), W, {parent: f, p: [-4.2 + i * 1.2, 1.6, 0], line: 4}); for (const y of [0.1, 3.3]) mesh(box(8.8, 0.2, 0.24, 0.02), W, {parent: f, p: [0, y, 0], line: 4});
  for (let i = 0; i < 5; i++) { const t = group(f, {p: [-4 + i * 2, 3.4, 0]}); for (const s of [-1, 1]) mesh(box(0.18, 2.5, 0.2, 0.02), W, {parent: t, p: [s * 0.95, 0.8, 0], r: [0, 0, s * 0.86], line: 4}); }
  for (const [x, z] of [[4.8, 3], [6.2, 2.4], [-4, 4.4], [-10.6, -1.6]]) { const c = group(g, {p: [x, 0, z]}); mesh(box(0.6, 0.07, 0.6, 0.02), 0xff8a3d, {parent: c, p: [0, 0.04, 0], line: 4}); mesh(cyl(0.06, 0.22, 0.75), 0xff8a3d, {parent: c, p: [0, 0.44, 0], line: 4}); mesh(cyl(0.125, 0.17, 0.2), 0xffffff, {parent: c, p: [0, 0.46, 0], line: 0}); }
  mesh(ball(2.2, 24, 14), 0xc98d52, {parent: g, p: [8.5, 0, -7], s: [1.6, 0.8, 1], line: 4}); for (let i = 0; i < 8; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-56 + i * 16, -4, -60], s: [1.5, 0.8 + rnd(i) * 0.4, 0.6], line: 0, shadow: false});
  [[-9, 15, -34, 2.6], [10, 18, -38, 3.2], [1, 23, -44, 3.6], [-19, 21, -44, 3]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  return g;
};
/** A river and one bridge; deck top at y=0 along x. */
export const bridge = (scene) => {
  const g = group(scene); plane(g, 300, 200, 0x4fb8ee, [0, -5, -30]);
  for (const s of [-1, 1]) { mesh(box(60, 6, 40, 0.4), 0x7ccc62, {parent: g, p: [s * 37.5 + 1.5, -3.02, -8]}); mesh(new THREE.PlaneGeometry(60, 5.4), 0x8d93a8, {parent: g, p: [s * 37.5 + 1.5, 0.0, 0.1], r: [-Math.PI / 2, 0, 0], line: 0}); }
  const deck = group(g, {p: [1.5, 0, 0]}); mesh(box(15.4, 0.45, 5.6, 0.05), 0xb9774a, {parent: deck, p: [0, -0.23, 0.1]}); for (let i = 0; i < 12; i++) mesh(box(0.06, 0.03, 5.5, 0.01), 0x7a4b2c, {parent: deck, p: [-7 + i * 1.27, 0.01, 0.1], line: 0});
  for (const z of [-2.6, 2.8]) { mesh(box(15.4, 0.14, 0.14, 0.03), 0xe2574c, {parent: deck, p: [0, 0.95, z], line: 4}); for (let i = 0; i < 9; i++) mesh(box(0.14, 1, 0.14, 0.03), 0xe2574c, {parent: deck, p: [-7.5 + i * 1.87, 0.45, z], line: 4}); }
  for (const x of [-3, 3]) mesh(box(0.7, 5, 4.6, 0.1), 0xc7ccd8, {parent: deck, p: [x, -2.9, 0.1]});
  for (let i = 0; i < 7; i++) tree(g, [(i < 4 ? -1 : 1) * (12 + (i % 4) * 5), 0, -8 - rnd(i) * 5], 1.2 + rnd(i) * 0.5); for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -7, -66], s: [1.5, 0.9 + rnd(i) * 0.4, 0.6], line: 0, shadow: false});
  [[-9, 15, -34, 2.6], [10, 18, -38, 3.2], [1, 23, -44, 3.6]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  g.userData.deck = deck; return g;
};
/** Toy builder, feet at y=0, faces +z. armL/armR hang from the shoulders. */
export const worker = (parent, vest = 0xff8a3d) => {
  const g = group(parent); for (const s of [-1, 1]) { mesh(box(0.2, 0.55, 0.24, 0.08), 0x3b5a9a, {parent: g, p: [s * 0.14, 0.32, 0], line: 4}); mesh(box(0.23, 0.14, 0.36, 0.06), DK, {parent: g, p: [s * 0.14, 0.07, 0.05], line: 4}); }
  const top = group(g, {p: [0, 0.6, 0]}); mesh(box(0.6, 0.66, 0.4, 0.14), vest, {parent: top, p: [0, 0.3, 0], line: 4}); mesh(box(0.62, 0.1, 0.42, 0.03), 0xf6ff8a, {parent: top, p: [0, 0.2, 0], line: 0, glow: 0.3});
  const head = group(top, {p: [0, 0.92, 0]}); mesh(ball(0.33, 24, 16), 0xf2c29b, {parent: head, line: 4}); mesh(new THREE.SphereGeometry(0.37, 24, 12, 0, 6.3, 0, 1.5), 0xffd23f, {parent: head, p: [0, 0.05, 0], line: 4, mat: toon(0xffd23f, {side: 2})}); mesh(cyl(0.44, 0.44, 0.05), 0xffd23f, {parent: head, p: [0, 0.07, 0.06], line: 3});
  for (const s of [-1, 1]) mesh(ball(0.045, 10, 8), DK, {parent: head, p: [s * 0.12, -0.03, 0.31], line: 0}); const mouth = mesh(box(0.14, 0.035, 0.03, 0.01), DK, {parent: head, p: [0, -0.16, 0.29], line: 0});
  const arms = [-1, 1].map((s) => { const a = group(top, {p: [s * 0.36, 0.52, 0]}); mesh(box(0.17, 0.55, 0.19, 0.08), vest, {parent: a, p: [0, -0.22, 0], line: 4}); mesh(ball(0.12, 14, 10), 0xf2c29b, {parent: a, p: [0, -0.54, 0], line: 4}); return a; });
  g.userData = {top, head, armL: arms[0], armR: arms[1], mouth}; return g;
};
const DK = 0x2c2a40;
export const jackhammer = (parent) => { const g = group(parent); mesh(box(0.7, 0.1, 0.12, 0.05), DK, {parent: g, p: [0, 1.1, 0], line: 4}); mesh(cyl(0.15, 0.17, 0.6), 0xffc53a, {parent: g, p: [0, 0.75, 0], line: 4}); mesh(cyl(0.05, 0.02, 0.6), 0xc7d0de, {parent: g, p: [0, 0.2, 0], line: 4}); return g; };
export const car = (parent, col, p) => { const g = group(parent, {p}); mesh(box(2.5, 0.6, 1.4, 0.2), col, {parent: g, p: [0, 0.62, 0]}); mesh(box(1.35, 0.6, 1.25, 0.2), 0xbfe9ff, {parent: g, p: [-0.1, 1.1, 0], glow: 0.2}); mesh(box(1.2, 0.1, 1.2, 0.05), col, {parent: g, p: [-0.1, 1.42, 0]}); for (const x of [-0.8, 0.8]) for (const z of [-0.68, 0.68]) mesh(cyl(0.3, 0.3, 0.2), DK, {parent: g, p: [x, 0.3, z], r: [Math.PI / 2, 0, 0], line: 4}); for (const z of [-0.45, 0.45]) mesh(box(0.06, 0.16, 0.26, 0.03), 0xff3b3b, {parent: g, p: [-1.25, 0.72, z], line: 0, glow: 0.9}); return g; };
/** Tumble dryer, door toward +z at height 1.6; userData.sock */
export const dryer = (parent) => {
  const g = group(parent); mesh(box(3.6, 4.2, 2.4, 0.2), 0xf4f6fb, {parent: g, p: [0, 2.1, -1.2]}); mesh(box(3.2, 0.5, 0.1, 0.05), 0x57a6f2, {parent: g, p: [0, 3.75, 0.03], line: 4}); mesh(cyl(0.17, 0.17, 0.14), 0xffd23f, {parent: g, p: [1.15, 3.75, 0.1], r: [Math.PI / 2, 0, 0], line: 4});
  const d = group(g, {p: [0, 1.85, 0.04]}); mesh(cyl(1.3, 1.3, 0.06, 48), 0x57557a, {parent: d, r: [Math.PI / 2, 0, 0], line: 0}); mesh(ringGeo(1.36, 0.16, 56), 0xc7d0de, {parent: d, p: [0, 0, 0.1]});
  const rot = group(d); for (let i = 0; i < 24; i++) mesh(cyl(0.05, 0.05, 0.02, 10), 0x3e3c5c, {parent: rot, p: [Math.cos(i * 2.4) * (0.35 + 0.035 * i), Math.sin(i * 2.4) * (0.35 + 0.035 * i), 0.04], r: [Math.PI / 2, 0, 0], line: 0});
  const sock = group(d); const s = new THREE.Shape(); s.moveTo(-0.17, 0.5); s.lineTo(0.17, 0.5); s.lineTo(0.19, -0.05); s.quadraticCurveTo(0.6, -0.08, 0.62, -0.28); s.quadraticCurveTo(0.6, -0.46, 0.3, -0.44); s.lineTo(0, -0.42); s.quadraticCurveTo(-0.24, -0.38, -0.2, -0.1); s.closePath(); mesh(extrude(s, 0.12, 0.05), 0xff7fb0, {parent: sock, p: [0, 0, 0.1]}); mesh(box(0.42, 0.13, 0.24, 0.04), 0xffffff, {parent: sock, p: [0, 0.44, 0.16], line: 3});
  mesh(new THREE.CircleGeometry(1.28, 48), 0xbfe9ff, {parent: d, p: [0, 0, 0.34], mat: flat(0xcdf0ff, 0.2), line: 0, shadow: false}); g.userData = {rot, sock}; return g;
};
/** Ancient water screw: wooden trough + screw, lifting blobs of water. Axis along x, tilted by the caller. */
export const oldScrew = (parent) => {
  const g = group(parent), rot = group(g); mesh(cyl(0.12, 0.12, 6.4), 0x8a5a3a, {parent: rot, r: [0, 0, Math.PI / 2]});
  const pos = [], idx = [], n = 200; for (let i = 0; i <= n; i++) { const x = -2.9 + (5.8 * i) / n, a = (-2 * Math.PI * x) / 1.15; for (const r of [0.12, 0.72]) pos.push(x, Math.cos(a) * r, Math.sin(a) * r); if (i < n) { const k = i * 2; idx.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } }
  const s = new THREE.BufferGeometry(); s.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); s.setIndex(idx); s.computeVertexNormals(); mesh(s, 0xe0a050, {parent: rot, mat: toon(0xe0a050, {side: 2}), line: 0}); mesh(s, 0, {parent: rot, mat: flat(0x5a3a22), line: 0, s: [1, 1.03, 1.03], shadow: false}).visible = false;
  const tr = new THREE.Shape(); tr.absarc(0, 0, 0.92, Math.PI, Math.PI * 2, false); tr.absarc(0, 0, 0.78, Math.PI * 2, Math.PI, true); mesh(extrude(tr, 5.9, 0.01), 0xb87a45, {parent: g, p: [2.95, 0, 0], r: [0, -Math.PI / 2, 0], mat: toon(0xb87a45, {side: 2})});
  const water = [...Array(5)].map(() => mesh(ball(0.5, 20, 12), 0x46a9ee, {parent: g, s: [0.75, 0.5, 1.1], line: 3})); g.userData = {rot, water}; return g;
};
