// Sets and props for the water heater film: utility room, the house the tank leaves, the anode rod.
import {THREE, mesh, group, box, cyl, ball, paint, toon, extrude, poly} from '../../lib/core.js';
const HALF = Math.PI / 2;
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-HALF, 0, 0], line: 0, ...o});

/** Utility room: concrete floor at y 0, back wall at z -2.8. */
export const room = (scene) => {
  const g = group(scene);
  plane(g, 60, 40, 0xb9bfcc, [0, 0, 4]);
  mesh(new THREE.PlaneGeometry(60, 30), 0xf3e2b8, {parent: g, p: [0, 15, -2.8], line: 0});
  mesh(box(60, 1.1, 0.16, 0.04), 0xd9c08a, {parent: g, p: [0, 0.55, -2.72], line: 3});
  const sh = group(g, {p: [-3.6, 5.2, -2.3]}); mesh(box(3.0, 0.16, 0.9, 0.04), 0xa8683a, {parent: sh});
  mesh(box(0.8, 0.8, 0.6, 0.06), 0x4f8fe0, {parent: sh, p: [-0.8, 0.5, 0]}); mesh(box(0.6, 1.1, 0.6, 0.06), 0xe2574c, {parent: sh, p: [0.1, 0.63, 0]}); mesh(cyl(0.3, 0.3, 0.7, 16), 0x57c08a, {parent: sh, p: [0.95, 0.43, 0]});
  const win = group(g, {p: [4.0, 6.4, -2.74]}); mesh(box(2.4, 2.0, 0.16, 0.06), 0xf7f4ee, {parent: win}); mesh(box(2.0, 1.6, 0.18, 0.03), 0x9fdcff, {parent: win, line: 0, glow: 0.4}); mesh(box(0.1, 1.6, 0.2, 0.02), 0xf7f4ee, {parent: win, line: 0});
  return g;
};
/** A small house with a roof that can burst open. Ground at y 0. userData: roofL, roofR */
export const house = (scene) => {
  const g = group(scene); mesh(box(7, 4, 5, 0.08), 0xfff0cf, {parent: g, p: [0, 2, 0]});
  mesh(box(1.1, 2.1, 0.1, 0.04), 0xa8683a, {parent: g, p: [-1.8, 1.05, 2.52]}); for (const x of [0.4, 2.2]) mesh(box(1.2, 1.2, 0.1, 0.04), 0x9fdcff, {parent: g, p: [x, 2.3, 2.52], glow: 0.3});
  const side = (s) => { const r = group(g, {p: [0, 6.1, 0]}); mesh(box(4.6, 0.3, 5.6, 0.06), 0xe2574c, {parent: r, p: [s * 2.0, -1.05, 0], r: [0, 0, -s * 0.52]}); return r; };
  mesh(extrude(poly([[-3.5, 0], [3.5, 0], [0, 2.0]]), 4.9, 0.02), 0xfff0cf, {parent: g, p: [0, 4, -2.45]});
  g.userData = {roofL: side(-1), roofR: side(1)}; return g;
};
/** The anode rod as a prop: hex head at the top (y 0), rod hanging down. */
export const rod = (parent, len = 3.2) => { const g = group(parent); mesh(cyl(0.17, 0.17, len, 16), 0xc9d2e0, {parent: g, p: [0, -len / 2 - 0.1, 0]}); mesh(cyl(0.3, 0.3, 0.26, 6), 0x55607a, {parent: g, p: [0, 0.03, 0], line: 4}); mesh(cyl(0.2, 0.2, 0.2, 12), 0x55607a, {parent: g, p: [0, -0.18, 0], line: 3}); return g; };
