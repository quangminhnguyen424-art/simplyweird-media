// Sets for the ambulance film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, tube, poly, toon} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';
import {sign} from './ambulance.js';
const DK = 0x2c2a40;
const plane = (g, w, d, c, p) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-Math.PI / 2, 0, 0], line: 0});
export const building = (parent, text, col, roof, o = {}) => {
  const g = group(parent, o); mesh(box(9, 4.2, 4, 0.1), col, {parent: g, p: [0, 2.1, 0]}); mesh(box(9.6, 0.4, 4.6, 0.1), roof, {parent: g, p: [0, 4.35, 0]}); sign(g, text, 5.6, 0.95, {p: [0, 3.35, 2.08], bg: '#2c2a40', fg: '#ffffff'});
  mesh(box(1.8, 2.3, 0.1, 0.05), 0xbfe9ff, {parent: g, p: [0, 1.15, 2.04], glow: 0.2}); mesh(box(0.08, 2.3, 0.14, 0.02), DK, {parent: g, p: [0, 1.15, 2.06], line: 0}); for (const x of [-3, 3]) mesh(box(1.4, 1.2, 0.1, 0.05), 0xbfe9ff, {parent: g, p: [x, 1.6, 2.04], glow: 0.2}); return g;
};
/** Town crossing. The ambulance comes along x (toward +x); the other street runs along z at x = 6. */
export const crossing = (scene) => {
  const g = group(scene); plane(g, 260, 200, 0x7ccc62, [0, -0.03, -40]); plane(g, 260, 5.6, 0x8d93a8, [0, 0, 0]); plane(g, 6.4, 200, 0x8d93a8, [7, 0.004, 0]);
  for (let i = 0; i < 9; i++) plane(g, 0.34, 0.42, 0xffffff, [3.2, 0.014, -2.2 + i * 0.55]); for (let i = 0; i < 8; i++) if (i * 4 - 34 < 2) plane(g, 1.7, 0.14, 0xffe08a, [i * 4 - 30, 0.014, 0]);
  for (const [x, z, s] of [[-2, -8, 1.2], [-9, -9, 1], [13, -8, 1.2], [18, -10, 1]]) tree(g, [x, 0, z], s); for (let i = 0; i < 8; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-56 + i * 16, -4, -62], s: [1.5, 0.9, 0.6], line: 0, shadow: false});
  [[-9, 15, -34, 2.6], [10, 18, -38, 3.2]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s)); return g;
};
/** Traffic light on a mast arm with a small sensor on top. Heads face -x. set('r'|'g') */
export const signal = (parent, o = {}) => {
  const g = group(parent, o); mesh(cyl(0.12, 0.16, 6.2, 18), 0x6b7288, {parent: g, p: [0, 3.1, 0]}); mesh(cyl(0.08, 0.1, 3.4, 14), 0x6b7288, {parent: g, p: [0, 5.9, 1.7], r: [Math.PI / 2, 0, 0], line: 4});
  const head = group(g, {p: [-0.1, 5.0, 2.9]}); mesh(box(0.5, 1.9, 0.72, 0.1), 0xffc53a, {parent: head}); const L = [[0.58, 0xff3b3b, 0x5a1c1c], [0, 0xffd23f, 0x5a4a14], [-0.58, 0x3bff7a, 0x14502a]].map(([y, on, off]) => { const a = mesh(cyl(0.24, 0.24, 0.1, 26), on, {parent: head, p: [-0.27, y, 0], r: [0, 0, Math.PI / 2], line: 3, glow: 1}), b = mesh(cyl(0.24, 0.24, 0.1, 26), off, {parent: head, p: [-0.27, y, 0], r: [0, 0, Math.PI / 2], line: 3}); return [a, b]; });
  const sens = group(g, {p: [-0.05, 6.25, 1.6]}); mesh(box(0.5, 0.34, 0.34, 0.1), DK, {parent: sens, line: 4}); mesh(cyl(0.12, 0.12, 0.12, 18), 0xb48cff, {parent: sens, p: [-0.27, 0, 0], r: [0, 0, Math.PI / 2], line: 3, glow: 0.8}); mesh(cyl(0.05, 0.05, 0.3, 10), 0x6b7288, {parent: sens, p: [0, -0.24, 0], line: 0});
  const set = (c) => L.forEach(([a, b], i) => { const on = (c === 'r' && i === 0) || (c === 'g' && i === 2); a.visible = on; b.visible = !on; }); set('r'); return {g, head, sens, set};
};
export const heart = (parent) => { const s = new THREE.Shape(); s.moveTo(0, -1.1); s.bezierCurveTo(-0.5, -0.6, -1.3, -0.1, -1.3, 0.55); s.bezierCurveTo(-1.3, 1.25, -0.4, 1.4, 0, 0.7); s.bezierCurveTo(0.4, 1.4, 1.3, 1.25, 1.3, 0.55); s.bezierCurveTo(1.3, -0.1, 0.5, -0.6, 0, -1.1); const g = group(parent); mesh(extrude(s, 0.5, 0.16), 0xe8483f, {parent: g, p: [0, 0, -0.25]}); mesh(ball(0.2, 16, 10), 0xff9a90, {parent: g, p: [-0.7, 0.75, 0.42], s: [1, 0.7, 0.3], line: 0}); return g; };
export const bolt = (parent, s = 1) => { const g = group(parent, {s}); mesh(extrude(poly([[0.2, 1], [-0.45, -0.1], [-0.05, -0.1], [-0.2, -1], [0.45, 0.15], [0.05, 0.15]]), 0.14, 0.03), 0xffe066, {parent: g, line: 4, glow: 0.8}); return g; };
/** Rear-view mirror frame: a dark panel with a rounded hole, facing +z. */
export const mirrorFrame = (parent) => { const g = group(parent), s = new THREE.Shape(), r = (P, w, h, k) => { P.moveTo(-w + k, -h); P.lineTo(w - k, -h); P.quadraticCurveTo(w, -h, w, -h + k); P.lineTo(w, h - k); P.quadraticCurveTo(w, h, w - k, h); P.lineTo(-w + k, h); P.quadraticCurveTo(-w, h, -w, h - k); P.lineTo(-w, -h + k); P.quadraticCurveTo(-w, -h, -w + k, -h); }; r(s, 1.16, 0.98, 0.3); const hole = new THREE.Path(); r(hole, 1.04, 0.86, 0.24); s.holes.push(hole); mesh(extrude(s, 0.08, 0.03), DK, {parent: g, line: 4}); const o = new THREE.Shape(); r(o, 6, 8, 0.1); const h2 = new THREE.Path(); r(h2, 1.1, 0.92, 0.27); o.holes.push(h2); mesh(extrude(o, 0.02, 0), 0x57b8e8, {parent: g, p: [0, 0, -0.04], line: 0}); mesh(cyl(0.09, 0.09, 1.2, 16), DK, {parent: g, p: [0, 1.55, 0], line: 4}); return g; };
/** Open-top car with room for a driver. Nose at +x. */
export const openCar = (parent, col) => { const g = group(parent); mesh(box(3.2, 0.62, 1.6, 0.22), col, {parent: g, p: [0, 0.7, 0]}); mesh(box(1.2, 0.2, 1.3, 0.08), DK, {parent: g, p: [-0.2, 0.98, 0], line: 0}); mesh(box(0.06, 0.6, 1.3, 0.05), 0xbfe9ff, {parent: g, p: [0.6, 1.25, 0], r: [0, 0, 0.4], line: 4, glow: 0.2}); mesh(box(0.2, 0.6, 1.2, 0.09), 0xf4f1ea, {parent: g, p: [-0.85, 1.15, 0]}); for (const x of [-1, 1]) for (const z of [-0.76, 0.76]) mesh(cyl(0.36, 0.36, 0.22, 26), DK, {parent: g, p: [x, 0.36, z], r: [Math.PI / 2, 0, 0], line: 4}); for (const z of [-0.5, 0.5]) mesh(box(0.06, 0.16, 0.28, 0.03), 0xff3b3b, {parent: g, p: [-1.6, 0.8, z], line: 0, glow: 0.9}); return g; };
export const wave = (parent, col = 0xffffff, r = 1) => { const g = group(parent); mesh(ringGeo(r, 0.055, 40, 1.5), col, {parent: g, r: [0, 0, -0.75], line: 3, shadow: false, glow: 0.5}); return g; };
export const bump = (parent, x) => mesh(cyl(0.55, 0.55, 2.6, 24), 0x767c92, {parent, p: [x, -0.38, 0], r: [Math.PI / 2, 0, 0], line: 3});
void toon; void tube;
