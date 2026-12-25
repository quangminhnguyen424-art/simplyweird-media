// Sets and props for the excavator film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, tube, flat, toon, rnd} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';

const PI = Math.PI, DK = 0x2c2a40;
export const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-PI / 2, 0, 0], line: 0, ...o});
const backdrop = (g, hill = [0x5fb457, 0x6cc063]) => {
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), hill[i % 2], {parent: g, p: [-64 + i * 16, -4, -62 - rnd(i) * 10], s: [1.5, 0.75 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false});
  [[-9, 15, -34, 2.6], [10, 18, -38, 3.2], [1, 23, -44, 3.6], [-19, 21, -44, 3], [22, 14, -40, 2.4]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
};
const cone = (g, x, z) => { const c = group(g, {p: [x, 0, z]}); mesh(box(0.6, 0.07, 0.6, 0.02), 0xff8a3d, {parent: c, p: [0, 0.04, 0], line: 4}); mesh(cyl(0.06, 0.22, 0.75), 0xff8a3d, {parent: c, p: [0, 0.44, 0], line: 4}); mesh(cyl(0.125, 0.17, 0.2), 0xffffff, {parent: c, p: [0, 0.46, 0], line: 0}); return c; };
/** Building site. o.ground / o.patch colours, o.pit = [x, z] dark dug patch, o.fence. */
export const site = (scene, o = {}) => {
  const g = group(scene), [c0, c1, c2] = o.cols || [0xd9a066, 0xcf945a, 0xe2ad74]; plane(g, 260, 200, c0, [0, -0.02, -40]);
  for (let i = 0; i < 28; i++) mesh(cyl(1, 1, 0.01, 20), i % 2 ? c1 : c2, {parent: g, p: [(rnd(i) - 0.5) * 40, -0.01, 6 - rnd(i + 9) * 22], s: [1 + rnd(i + 4) * 2, 1, 0.6 + rnd(i + 5)], line: 0, shadow: false});
  if (o.pit) { const pit = mesh(cyl(1, 1, 0.012, 28), o.pitCol || 0x6e4526, {parent: g, p: [o.pit[0], 0.0, o.pit[1]], s: [1.5, 1, 1.15], line: 0, shadow: false}); g.userData.pit = pit; }
  if (o.fence !== false) for (let i = 0; i < 14; i++) { const x = -19.5 + i * 3; mesh(box(0.14, 1.5, 0.14, 0.03), 0xf5f1e6, {parent: g, p: [x, 0.75, -9.5], line: 3}); mesh(box(3, 0.9, 0.06, 0.02), i % 2 ? 0xff8a3d : 0xf5f1e6, {parent: g, p: [x + 1.5, 0.85, -9.5], line: 3}); }
  for (const [x, z] of o.cones || [[4.6, 3.2], [6, 2.5], [-9.5, -3.4]]) cone(g, x, z);
  if (o.trees !== false) for (let i = 0; i < 6; i++) tree(g, [-17 + i * 7 + rnd(i) * 2, 0, -13 - rnd(i + 2) * 3], 1.2 + rnd(i) * 0.5);
  if (o.pile !== false) mesh(ball(2.2, 24, 14), o.pileCol || 0xb9793f, {parent: g, p: o.pilePos || [8.5, 0, -6], s: [1.6, 0.8, 1], line: 4});
  backdrop(g, o.hill); return g;
};
/** Plain studio: floor at y = fy, used for cutaway shots. */
export const studio = (st, top, bot, floor, fy = 0) => { const s = st.scene(top, bot, {area: 10}); const f = plane(s, 120, 80, floor, [0, fy, -10]); f.material = f.material.clone(); s.userData.floor = f; return s; };

export const dumpTruck = (parent) => {
  const g = group(parent); mesh(box(4.8, 0.3, 1.7, 0.06), DK, {parent: g, p: [0, 0.85, 0]});
  mesh(box(1.4, 1.5, 2.0, 0.16), 0x4f9be8, {parent: g, p: [1.75, 1.7, 0]}); mesh(box(0.08, 0.6, 1.5, 0.03), 0xbfe9ff, {parent: g, p: [2.46, 2.0, 0], glow: 0.25, line: 4}); for (const s of [1, -1]) mesh(box(0.7, 0.55, 0.06, 0.03), 0xbfe9ff, {parent: g, p: [1.8, 2.0, s * 1.01], glow: 0.25, line: 4});
  const bed = group(g, {p: [-0.75, 1.0, 0]}); mesh(box(3.3, 0.14, 2.1, 0.04), 0xff8a3d, {parent: bed, p: [0, 0.07, 0]}); for (const s of [1, -1]) mesh(box(3.3, 1.0, 0.12, 0.04), 0xff8a3d, {parent: bed, p: [0, 0.57, s * 1.0]}); for (const x of [-1.6, 1.6]) mesh(box(0.12, 1.0, 2.0, 0.04), 0xff8a3d, {parent: bed, p: [x, 0.57, 0]});
  const heap = mesh(ball(1, 20, 12), 0x9a6238, {parent: bed, p: [0, 0.75, 0], s: [1.45, 0.6, 0.9], line: 4}); for (const x of [1.75, -0.6, -1.7]) for (const s of [1, -1]) { mesh(cyl(0.5, 0.5, 0.4, 24), 0x2b2940, {parent: g, p: [x, 0.5, s * 0.92], r: [PI / 2, 0, 0], line: 4}); mesh(cyl(0.26, 0.26, 0.44, 16), 0xe9edf5, {parent: g, p: [x, 0.5, s * 0.92], r: [PI / 2, 0, 0], line: 3}); }
  g.userData = {heap, bed}; return g;
};
/** Work boot, sole at y=0, toe toward -x. */
export const boot = (parent) => { const g = group(parent); mesh(box(1.5, 0.22, 0.6, 0.08), DK, {parent: g, p: [-0.1, 0.11, 0]}); mesh(box(1.0, 0.5, 0.56, 0.2), 0xc98a4b, {parent: g, p: [-0.3, 0.45, 0]}); mesh(box(0.6, 1.2, 0.56, 0.18), 0xc98a4b, {parent: g, p: [0.3, 0.8, 0]}); mesh(box(0.64, 0.5, 0.6, 0.12), 0x3b5a9a, {parent: g, p: [0.3, 1.55, 0]}); for (let i = 0; i < 3; i++) mesh(box(0.3, 0.05, 0.4, 0.02), 0xffe08a, {parent: g, p: [-0.15, 0.55 + i * 0.16, 0], r: [0, 0, 0.5], line: 0}); return g; };
/** Phone showing a number. */
export const phone = (parent, txt, paint) => { const g = group(parent); mesh(box(2.2, 4.2, 0.24, 0.3), DK, {parent: g}); const scr = paint(256, 480, (c) => { c.fillStyle = '#35c26b'; c.fillRect(0, 0, 256, 480); c.fillStyle = '#fff'; c.font = '800 110px Baloo'; c.textAlign = 'center'; c.fillText(txt, 128, 215); c.font = '800 34px Baloo'; c.fillText('CALLING...', 128, 300); c.beginPath(); c.arc(128, 395, 40, 0, 7); c.fillStyle = '#ff4b4b'; c.fill(); }); mesh(new THREE.PlaneGeometry(1.9, 3.7), 0xffffff, {parent: g, p: [0, 0, 0.13], mat: new THREE.MeshBasicMaterial({map: scr}), line: 0, shadow: false}); return g; };
export const flag = (parent, col) => { const g = group(parent); mesh(cyl(0.025, 0.025, 0.9, 6), 0xdfe5ef, {parent: g, p: [0, 0.45, 0], line: 2}); mesh(box(0.36, 0.26, 0.02, 0.01), col, {parent: g, p: [0.19, 0.76, 0], line: 3, glow: 0.3}); return g; };
/** Garden shovel for a toy worker: handle along +y, blade at the bottom. */
export const spade = (parent) => { const g = group(parent); mesh(cyl(0.035, 0.035, 1.3, 8), 0xc98a4b, {parent: g, p: [0, 0.2, 0], line: 3}); mesh(box(0.3, 0.4, 0.05, 0.05), 0xc7d0de, {parent: g, p: [0, -0.62, 0], line: 4}); mesh(box(0.24, 0.06, 0.06, 0.02), 0xc98a4b, {parent: g, p: [0, 0.86, 0], line: 3}); return g; };
/** Gear wheel lying flat (axis y). */
export const gear = (parent, r, n, col, h = 0.3) => { const g = group(parent); mesh(cyl(r, r, h, 28), col, {parent: g, line: 4}); for (let i = 0; i < n; i++) { const a = (i / n) * PI * 2; mesh(box(r * 0.34, h, (r * 3.4) / n, 0.02), col, {parent: g, p: [Math.cos(a) * r * 1.08, 0, Math.sin(a) * r * 1.08], r: [0, -a, 0], line: 3}); } return g; };
export {cone, tube, ringGeo, extrude, poly, flat, toon};
