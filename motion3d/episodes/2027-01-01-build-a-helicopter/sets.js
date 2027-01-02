// Sets and extras for the helicopter film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, paint, toon, rnd} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
const HALF = Math.PI / 2, DK = 0x343150, own = (c, o = {}) => new THREE.MeshToonMaterial({color: c, gradientMap: toon(1).gradientMap, ...o});
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-HALF, 0, 0], line: 0, ...o});

/** Plain studio for cutaway shots: one colour, soft floor. */
export const studio = (st, top, bottom, o = {}) => { const s = st.scene(top, bottom, {area: 9, ...o}); plane(s, 200, 200, new THREE.Color(bottom).getHex(), [0, 0, 0]); return s; };

/** Open sky: clouds that wrap around and a patchwork of fields far below. scroll(dx, dy) moves the world past the helicopter. */
export const skyset = (scene) => {
  const g = group(scene), tex = paint(512, 512, (c) => { const cols = ['#7ccc62', '#8fd46a', '#6cbf5a', '#c9d86a', '#9bd97a', '#e2cf7a']; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = cols[Math.floor(rnd(i * 8 + j) * 6)]; c.fillRect(i * 64, j * 64, 64, 64); } c.strokeStyle = '#5aa64e'; c.lineWidth = 5; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 512); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke(); } c.strokeStyle = '#8d93a8'; c.lineWidth = 12; c.beginPath(); c.moveTo(0, 200); c.bezierCurveTo(180, 150, 330, 290, 512, 200); c.stroke(); }, [10, 10]);
  const ground = mesh(new THREE.PlaneGeometry(900, 900), 0xffffff, {parent: g, p: [0, -30, -200], r: [-HALF, 0, 0], mat: own(0xffffff, {map: tex}), line: 0, shadow: false});
  const cl = [...Array(14)].map((_, i) => { const c = cloud(g, [0, 0, 0], 1.6 + rnd(i) * 2.2); c.userData = {x: (rnd(i + 20) - 0.5) * 70, y: (rnd(i + 40) - 0.5) * 44, z: -14 - rnd(i + 60) * 36}; return c; });
  g.userData = {ground, scroll: (dx = 0, dy = 0, gy = -30) => { cl.forEach((c) => { const u = c.userData; c.position.set(((((u.x - dx + 35) % 70) + 70) % 70) - 35, ((((u.y - dy + 22) % 44) + 44) % 44) - 22, u.z); }); tex.offset.x = dx / 90; ground.position.y = gy; }};
  g.userData.scroll(); return g;
};
export const rock = (parent) => { const g = group(parent); mesh(new THREE.DodecahedronGeometry(0.7, 0), 0x8b8fa3, {parent: g, s: [1.1, 0.85, 1], line: 5}); mesh(new THREE.DodecahedronGeometry(0.3, 0), 0x9da2b6, {parent: g, p: [0.4, 0.35, 0.3], line: 3}); return g; };
/** Maple seed: the heavy end hangs, the wing sweeps round it. */
export const mapleSeed = (parent) => { const g = group(parent), w = group(g); mesh(ball(0.22, 14, 10), 0x9a6a3a, {parent: w, s: [1.2, 0.8, 0.9], line: 4}); mesh(extrude(poly([[0.1, -0.1], [0.6, -0.26], [1.3, -0.24], [1.75, 0.02], [1.3, 0.2], [0.5, 0.12]]), 0.03, 0.01), 0xd8b45a, {parent: w, r: [HALF, 0, 0], p: [0, 0.02, 0], mat: own(0xd8b45a, {side: THREE.DoubleSide}), line: 4}); g.userData = {w}; return g; };
/** Swashplate, big: the blue plate tilts but never turns, the orange plate rides on it and turns with the rotor. Axis = y. */
export const swashBig = (parent) => {
  const g = group(parent), mast = group(g); mesh(cyl(0.22, 0.22, 7, 16), 0xc3cad8, {parent: mast, p: [0, 0.6, 0]});
  const tiltG = group(g), low = group(tiltG), up = group(tiltG, {p: [0, 0.42, 0]});
  mesh(cyl(1.75, 1.75, 0.3, 40), 0x3f8fe0, {parent: low}); for (let i = 0; i < 14; i++) mesh(ball(0.13, 10, 8), 0xf4f1ea, {parent: tiltG, p: [Math.cos(i * 0.449) * 1.3, 0.21, Math.sin(i * 0.449) * 1.3], line: 0});
  const rods = [[1.5, 0.6], [1.5, -0.6], [-1.6, 0]].map(([x, z]) => mesh(cyl(0.07, 0.07, 2.6, 8), DK, {parent: g, p: [x, -1.5, z], line: 3}));
  mesh(cyl(1.45, 1.45, 0.3, 40), 0xff8a3d, {parent: up}); const mark = mesh(box(0.5, 0.32, 0.3, 0.05), 0xffd23f, {parent: up, p: [1.2, 0, 0], line: 3});
  const links = [0, 1, 2].map((i) => { const a = group(up, {r: [0, i * 2.0944, 0]}); mesh(cyl(0.06, 0.06, 2.2, 8), DK, {parent: a, p: [1.15, 1.2, 0], line: 3}); mesh(ball(0.14, 10, 8), 0xf4f1ea, {parent: a, p: [1.15, 0.2, 0], line: 3}); return a; });
  g.userData = {tiltG, low, up, rods, links, mast}; return g;
};
/** One-way clutch, big: the green ring (rotor side) can run ahead of the red hub (engine side), never the other way. Axis = z. */
export const clutchBig = (parent) => {
  const g = group(parent), outer = group(g), inner = group(g);
  mesh(ringGeo(2.0, 0.34, 56), 0x35c26b, {parent: outer}); for (let i = 0; i < 6; i++) mesh(box(0.3, 0.3, 0.5, 0.05), 0x2aa35a, {parent: outer, p: [Math.cos(i * 1.047) * 2.38, Math.sin(i * 1.047) * 2.38, 0], r: [0, 0, i * 1.047], line: 3});
  mesh(cyl(1.0, 1.0, 0.5, 8), 0xe2574c, {parent: inner, r: [HALF, 0, 0]}); mesh(cyl(0.3, 0.3, 1.6, 14), 0xc3cad8, {parent: inner, r: [HALF, 0, 0]}); mesh(box(0.3, 0.5, 0.52, 0.04), 0xffd23f, {parent: inner, p: [0, 0.62, 0], line: 3});
  const sprags = [...Array(8)].map((_, i) => { const a = group(g, {r: [0, 0, i * 0.785]}); const s = mesh(box(0.34, 0.6, 0.42, 0.12), 0xc3cad8, {parent: a, p: [1.36, 0, 0], line: 3}); return {a, s}; });
  g.userData = {outer, inner, sprags}; return g;
};
/** Puffs with their own material (each fades on its own). */
export const puffs = (parent, n, col = 0xffffff) => [...Array(n)].map(() => mesh(ball(0.3, 12, 8), col, {parent, mat: own(col, {transparent: true, opacity: 0.8, depthWrite: false}), line: 0, shadow: false}));
/** A second folding chair for the instructor, bolted on the back. */
export const jumpSeat = (parent) => { const g = group(parent); mesh(box(0.6, 0.07, 0.6, 0.03), 0xff8a3d, {parent: g, p: [0, 0, 0]}); mesh(box(0.07, 0.7, 0.6, 0.03), 0xff8a3d, {parent: g, p: [-0.3, 0.36, 0], r: [0, 0, 0.15]}); return g; };
