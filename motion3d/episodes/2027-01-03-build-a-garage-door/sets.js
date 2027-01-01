// Sets and props for the garage door film: the yard (driveway outside at -z, garage slab inside at +z), a car, a kid's bike.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, tube} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
const HALF = Math.PI / 2;
const plane = (g, w, d, c, p) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-HALF, 0, 0], line: 0});

/** Lawn, driveway, garage slab, gable above the wall, clouds on both sides. */
export const yard = (scene) => {
  const g = group(scene); plane(g, 400, 400, 0x74c86a, [0, -0.03, 0]); plane(g, 7.4, 40, 0xb9bfcc, [0, -0.01, -20.3]); plane(g, 9.2, 12.5, 0xd5d9e2, [0, -0.01, 6.25]);
  mesh(extrude(poly([[-5.0, 0], [5.0, 0], [0, 2.4]]), 0.3, 0.02), 0xe2574c, {parent: g, p: [0, 7.3, -0.3]});
  for (let i = 0; i < 5; i++) { cloud(g, [-12 + i * 6, 12 + (i % 2) * 3, 26], 1.5); cloud(g, [-12 + i * 6, 11 + (i % 2) * 3, -34], 1.5); }
  for (const x of [-7.5, 7.5]) { mesh(cyl(0.25, 0.3, 1.6, 10), 0x8a5a3a, {parent: g, p: [x, 0.8, -6]}); mesh(ball(1.5, 16, 12), 0x3f9d58, {parent: g, p: [x, 2.8, -6]}); }
  return g;
};
/** A small car, nose toward +z, wheels on y 0. */
export const car = (parent, color = 0x4f8fe0) => {
  const g = group(parent); mesh(box(2.5, 0.85, 4.4, 0.25), color, {parent: g, p: [0, 0.85, 0]}); mesh(box(2.1, 0.75, 2.2, 0.3), 0xcfeaff, {parent: g, p: [0, 1.55, -0.2]});
  for (const x of [-1.2, 1.2]) for (const z of [-1.4, 1.4]) mesh(cyl(0.45, 0.45, 0.3, 18), 0x23212f, {parent: g, p: [x, 0.45, z], r: [0, 0, HALF], line: 3});
  for (const x of [-0.8, 0.8]) mesh(ball(0.17, 12, 8), 0xfff3b0, {parent: g, p: [x, 0.95, 2.18], line: 2, glow: 0.8}); return g;
};
/** A kid's bike, along x, wheels on y 0. */
export const bike = (parent) => {
  const g = group(parent), C = 0xe86aa0; for (const x of [-0.6, 0.6]) mesh(ringGeo(0.4, 0.06, 24), 0x23212f, {parent: g, p: [x, 0.46, 0], line: 3});
  mesh(tube([[-0.6, 0.46, 0], [-0.15, 0.95, 0], [0.45, 0.95, 0], [0.6, 0.46, 0]], 0.05, 20), C, {parent: g, line: 3}); mesh(tube([[-0.15, 0.95, 0], [0.1, 0.5, 0], [-0.6, 0.46, 0]], 0.05, 16), C, {parent: g, line: 3});
  mesh(cyl(0.04, 0.04, 0.5, 8), C, {parent: g, p: [0.5, 1.15, 0], line: 3}); mesh(cyl(0.04, 0.04, 0.6, 8), 0x23212f, {parent: g, p: [0.5, 1.4, 0], r: [HALF, 0, 0], line: 3}); mesh(box(0.34, 0.08, 0.2, 0.04), 0x23212f, {parent: g, p: [-0.2, 1.05, 0], line: 3}); return g;
};
