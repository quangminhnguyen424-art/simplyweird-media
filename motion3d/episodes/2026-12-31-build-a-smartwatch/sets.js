// Sets and extras for the smartwatch film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube} from '../../lib/core.js';
import {cloud, tree} from '../../lib/props.js';
const HALF = Math.PI / 2, CASE = 0x3a3852, INK2 = 0x23212f, GOLD = 0xffc93f, STEEL = 0xc3cad8, SKIN = 0xf2b98a, GREEN = 0x35e06b, COPPER = 0xd98a4a;
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-HALF, 0, 0], line: 0, ...o});

/** Plain studio for cutaway shots: one colour, soft floor. */
export const studio = (st, top, bottom, o = {}) => { const s = st.scene(top, bottom, {area: 8, ...o}); plane(s, 200, 200, new THREE.Color(bottom).getHex(), [0, 0, 0]); return s; };

/** A park: grass, a path along x, trees behind. */
export const park = (scene) => {
  const g = group(scene); plane(g, 200, 200, 0x74c86a, [0, -0.02, 0]); plane(g, 200, 3.2, 0xe8d3a2, [0, 0, 0]);
  for (let i = 0; i < 9; i++) tree(g, [-24 + i * 6, 0, -4.5 - (i % 2) * 2.5], 1.1 + (i % 3) * 0.25, i % 2 ? 0x4fae4e : 0x3f9a55);
  for (let i = 0; i < 6; i++) cloud(g, [-20 + i * 8, 8 + (i % 3) * 1.2, -14], 1.1);
  const rock = mesh(ball(0.3, 12, 8), 0x8b93a7, {parent: g, p: [0, 0.12, 0.4], s: [1.3, 0.7, 1]});
  g.userData = {rock}; return g;
};
/** The phone that gets shrunk. Screen faces +z, centre at the origin. */
export const phone = (parent) => {
  const g = group(parent); mesh(box(1.5, 3.0, 0.2, 0.16), CASE, {parent: g}); mesh(box(1.34, 2.82, 0.02, 0.01), 0x2f6fe0, {parent: g, p: [0, 0, 0.105], line: 0, glow: 0.8, shadow: false});
  const cols = [0xff6b6b, 0xffd23f, 0x7dff9a, 0xffffff, 0xff8a3d, 0xb99cff];
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) mesh(box(0.3, 0.3, 0.02, 0.08), cols[(r * 3 + c) % 6], {parent: g, p: [-0.42 + c * 0.42, 1.0 - r * 0.5, 0.12], line: 0, glow: 0.8, shadow: false});
  return g;
};
/** Motion sensor chip, lying flat: a little weight hung on springs. userData.mass slides. */
export const accelChip = (parent) => {
  const g = group(parent); mesh(box(3.0, 0.3, 3.0, 0.08), 0x2f9e6a, {parent: g, p: [0, 0.15, 0]});
  for (const [x, z, w, d] of [[0, -1.25, 2.8, 0.2], [0, 1.25, 2.8, 0.2], [-1.3, 0, 0.2, 2.3], [1.3, 0, 0.2, 2.3]]) mesh(box(w, 0.26, d, 0.04), GOLD, {parent: g, p: [x, 0.43, z], line: 3});
  const springs = [-1, 1].map((s) => { const sp = group(g, {p: [s * 0.88, 0.45, 0]}); for (let i = 0; i < 4; i++) mesh(box(0.06, 0.12, 1.0, 0.02), STEEL, {parent: sp, p: [(i - 1.5) * 0.17, 0, 0], r: [0, (i % 2 ? 1 : -1) * 0.2, 0], line: 0}); return sp; });
  const mass = mesh(box(1.1, 0.3, 1.5, 0.06), STEEL, {parent: g, p: [0, 0.47, 0], line: 3});
  g.userData = {mass, springs, slide(x) { mass.position.x = x * 0.3; springs.forEach((sp, i) => sp.scale.x = 1 + (i ? -1 : 1) * x * 0.5); }}; return g;
};
/** Rotation sensor chip, lying flat: a disc that spins. */
export const gyroChip = (parent) => {
  const g = group(parent); mesh(box(3.0, 0.3, 3.0, 0.08), 0x2a8fb0, {parent: g, p: [0, 0.15, 0]});
  const disc = group(g, {p: [0, 0.48, 0]}); mesh(cyl(1.0, 1.0, 0.2, 36), GOLD, {parent: disc, line: 3}); mesh(box(0.3, 0.22, 1.7, 0.04), 0xe2574c, {parent: disc, line: 0}); mesh(cyl(0.2, 0.2, 0.3, 16), STEEL, {parent: disc, line: 3});
  g.userData = {disc}; return g;
};
/** Skin cut open under the back of the watch: green light in, some of it back out to the detector. Front face at z 0.7. */
export const skinCut = (parent) => {
  const g = group(parent); mesh(box(6, 1.8, 1.4, 0.1), SKIN, {parent: g, p: [0, 0.9, 0]}); mesh(box(6.02, 0.5, 1.42, 0.08), 0xe59a86, {parent: g, p: [0, 0.25, 0], line: 0});
  const vessels = [0, 1, 2].map((i) => mesh(cyl(0.13, 0.13, 4.4 - i * 0.7, 14), 0xe2574c, {parent: g, p: [(i - 1) * 0.35, 0.72 + i * 0.3, 0.7], r: [0, 0, HALF], line: 3}));
  const ink = mesh(box(6.04, 0.2, 1.44, 0.04), 0x2b3a6b, {parent: g, p: [0, 1.7, 0], line: 0});
  const mod = group(g, {p: [0, 2.14, 0]}); mesh(box(3.6, 0.6, 1.4, 0.12), CASE, {parent: mod});
  const led = mesh(box(0.46, 0.16, 0.5, 0.04), GREEN, {parent: mod, p: [-0.9, -0.3, 0.46], line: 2, glow: 2, shadow: false});
  const pd = group(mod, {p: [0.9, -0.3, 0.46]}); mesh(box(0.56, 0.16, 0.5, 0.04), GOLD, {parent: pd, line: 2}); mesh(box(0.4, 0.17, 0.4, 0.03), 0x15131f, {parent: pd, line: 0});
  const beam = (a, b) => { const m = mesh(box(1, 0.16, 0.05, 0.02), 0x7dff9a, {parent: g, line: 0, glow: 2.2, shadow: false}); const dx = b[0] - a[0], dy = b[1] - a[1]; m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0.78); m.rotation.z = Math.atan2(dy, dx); m.scale.x = Math.hypot(dx, dy); return m; };
  const rayIn = beam([-0.9, 1.78], [-0.05, 1.0]), rayOut = beam([0.05, 1.0], [0.9, 1.78]), rayStop = beam([-0.9, 1.84], [-0.82, 1.72]);
  g.userData = {vessels, ink, mod, led, pd, rayIn, rayOut, rayStop,
    /** k 0..1: how full the vessels are; less light comes back when they are full */
    pulse(k) { vessels.forEach((v) => { v.scale.x = v.scale.z = 1 + 0.7 * k; }); rayOut.scale.y = 1.15 - 0.85 * k; }}; return g;
};
/** Charging puck, coil on top. Top at y 0.3. */
export const puck = (parent) => {
  const g = group(parent); mesh(cyl(0.95, 1.0, 0.3, 40), 0xf4f1ea, {parent: g, p: [0, 0.15, 0]});
  const coil = mesh(ringGeo(0.5, 0.06, 40), COPPER, {parent: g, p: [0, 0.31, 0], r: [HALF, 0, 0], line: 0, glow: 0.3});
  mesh(tube([[-0.9, 0.12, 0], [-1.8, 0.08, 0.2], [-2.8, 0.06, -0.3], [-4.5, 0.06, 0.4], [-7, 0.06, 0]], 0.06), 0xf4f1ea, {parent: g, line: 3});
  g.userData = {coil}; return g;
};
/** The speaker cut open, seen from the side: moving plate on the left, opening on the right. Centre at the origin. */
export const spkCut = (parent) => {
  const g = group(parent); mesh(box(3.6, 2.8, 0.1, 0.04), 0x55526e, {parent: g, p: [0, 0, -0.6], line: 0});
  for (const y of [1.25, -1.25]) mesh(box(3.6, 0.3, 1.2, 0.08), CASE, {parent: g, p: [0, y, 0]});
  mesh(box(0.3, 2.8, 1.2, 0.08), CASE, {parent: g, p: [-1.65, 0, 0]}); for (const y of [0.82, -0.82]) mesh(box(0.3, 0.6, 1.2, 0.08), CASE, {parent: g, p: [1.65, y, 0]});
  mesh(box(0.34, 0.9, 0.8, 0.06), GOLD, {parent: g, p: [-1.33, 0, 0], line: 3});
  const dia = mesh(box(0.14, 1.9, 1.0, 0.05), STEEL, {parent: g, p: [-1.05, 0, 0], line: 3});
  const W = [[-0.5, -0.7], [0, -0.75], [0.5, -0.7], [1.0, -0.72], [-0.25, -0.3], [0.3, -0.32], [0.85, -0.3], [0.05, 0.1], [0.6, 0.1]];
  const water = W.map(([x, y]) => { const m = mesh(ball(0.36, 14, 10), 0x4aa8ff, {parent: g, p: [x, y, 0.1], line: 3}); m.userData.h = m.position.clone(); return m; });
  const drops = [...Array(12)].map(() => mesh(ball(0.14, 10, 8), 0x8fd0ff, {parent: g, line: 2, shadow: false}));
  g.userData = {dia, water, drops}; return g;
};
/** A bicycle pump, for the joke. */
export const pump = (parent) => {
  const g = group(parent); mesh(cyl(0.22, 0.22, 2.0, 18), 0xe2574c, {parent: g, p: [0, 1.0, 0]}); mesh(cyl(0.06, 0.06, 1.0, 10), STEEL, {parent: g, p: [0, 2.4, 0], line: 3}); mesh(box(1.0, 0.16, 0.16, 0.06), INK2, {parent: g, p: [0, 2.95, 0], line: 3}); mesh(box(0.9, 0.1, 0.3, 0.04), INK2, {parent: g, p: [0, 0.05, 0], line: 3});
  return g;
};
/** Dinner table with two plates. Top at y 1.5. */
export const dinner = (parent) => {
  const g = group(parent); mesh(cyl(1.9, 1.9, 0.14, 40), 0xf4f1ea, {parent: g, p: [0, 1.43, 0]}); mesh(cyl(0.16, 0.3, 1.4, 14), 0x8a5a3a, {parent: g, p: [0, 0.7, 0]});
  for (const x of [-0.8, 0.8]) { mesh(cyl(0.45, 0.4, 0.05, 24), 0xdfe6f0, {parent: g, p: [x, 1.53, 0.5], line: 3}); mesh(ball(0.22, 12, 8), x < 0 ? 0xe2574c : 0x6fcf5a, {parent: g, p: [x, 1.66, 0.5], s: [1, 0.6, 1], line: 2}); }
  mesh(cyl(0.05, 0.05, 0.5, 8), 0xf4f1ea, {parent: g, p: [0, 1.75, 0], line: 2}); mesh(ball(0.07, 8, 6), 0xffb347, {parent: g, p: [0, 2.06, 0], line: 0, glow: 2, shadow: false});
  return g;
};
/** Sofa with a loose cushion. Seat top at y 1.0. userData.cushion */
export const sofa = (parent) => {
  const g = group(parent), C = 0x7a8af0; mesh(box(5.2, 0.9, 2.0, 0.2), C, {parent: g, p: [0, 0.55, 0]}); mesh(box(5.2, 1.6, 0.6, 0.25), C, {parent: g, p: [0, 1.5, -0.8]});
  for (const x of [-2.7, 2.7]) mesh(box(0.6, 1.5, 2.1, 0.25), 0x6877dd, {parent: g, p: [x, 0.85, 0]});
  const cushion = mesh(box(1.7, 0.4, 1.5, 0.18), 0xffb347, {parent: g, p: [0.4, 1.2, 0.2]});
  g.userData = {cushion}; return g;
};
