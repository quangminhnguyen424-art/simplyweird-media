// A toy cab-over-frame truck: wheels, chassis, cab. Cab points to +x, right-hand (curb) side is +z.
import {mesh, group, box, cyl, ball} from './core.js';
export const DARK = 0x343150, STEEL = 0xb9c2d3, WINDOW = 0xbfe9ff;
export const wheel = (parent, p, r = 0.52, w = 0.92) => {
  const g = group(parent, {p}), rot = group(g);
  for (const s of [1, -1]) {
    mesh(cyl(r, r, 0.4, 36), 0x2b2940, {parent: rot, p: [0, 0, s * w], r: [Math.PI / 2, 0, 0], line: 4});
    mesh(cyl(r * 0.56, r * 0.56, 0.44, 24), 0xe9edf5, {parent: rot, p: [0, 0, s * w], r: [Math.PI / 2, 0, 0], line: 3});
    for (let i = 0; i < 5; i++) mesh(cyl(0.045, 0.045, 0.48, 8), 0x6b7288, {parent: rot, p: [Math.cos(i * 1.257) * r * 0.36, Math.sin(i * 1.257) * r * 0.36, s * w], r: [Math.PI / 2, 0, 0], line: 0});
  }
  g.userData.rot = rot; return g;
};
/** Returns {root, body, cab, wheels, roll(d)}; body can bounce on the wheels. */
export const truckBase = (scene, col = 0xe2574c) => {
  const root = group(scene), body = group(root), wheels = [2.75, -0.95, -2.05].map((x) => wheel(root, [x, 0.52, 0]));
  for (const s of [1, -1]) mesh(box(6.6, 0.24, 0.16, 0.03), DARK, {parent: body, p: [0.1, 0.95, 0.45 * s]});
  for (const x of [-3, -1.5, 1]) mesh(box(0.16, 0.2, 0.9, 0.03), DARK, {parent: body, p: [x, 0.95, 0], line: 3});
  mesh(box(0.2, 0.34, 1.9, 0.05), 0xd9dfeb, {parent: body, p: [3.62, 0.72, 0]}); mesh(box(0.18, 0.26, 1.9, 0.05), DARK, {parent: body, p: [-3.22, 0.86, 0]});
  const cab = group(body, {p: [2.7, 0, 0]});
  mesh(box(1.55, 0.95, 1.95, 0.14), col, {parent: cab, p: [0.05, 1.4, 0]}); mesh(box(1.25, 1.05, 1.85, 0.16), col, {parent: cab, p: [-0.1, 2.2, 0]});
  mesh(box(0.1, 0.62, 1.5, 0.04), WINDOW, {parent: cab, p: [0.52, 2.25, 0], glow: 0.25, line: 4});
  for (const s of [1, -1]) {
    mesh(box(0.72, 0.58, 0.08, 0.04), WINDOW, {parent: cab, p: [-0.05, 2.28, 0.93 * s], glow: 0.25, line: 4}); mesh(box(0.2, 0.06, 0.07, 0.02), DARK, {parent: cab, p: [-0.4, 1.72, 0.98 * s], line: 0});
    mesh(box(0.1, 0.22, 0.34, 0.05), 0xfff1b0, {parent: cab, p: [0.84, 1.2, 0.62 * s], glow: 0.7, line: 3}); mesh(box(0.08, 0.5, 0.2, 0.04), DARK, {parent: cab, p: [0.62, 2.1, 1.14 * s], line: 3});
  }
  mesh(box(0.1, 0.4, 0.85, 0.03), DARK, {parent: cab, p: [0.84, 1.55, 0], line: 3}); for (const x of [-0.25, 0, 0.25]) mesh(ball(0.07, 10, 8), 0xffa52a, {parent: cab, p: [0.25, 2.78, x * 2], line: 3, glow: 0.6});
  return {root, body, cab, wheels, roll(d) { wheels.forEach((w) => (w.userData.rot.rotation.z = -d / 0.52)); }};
};
