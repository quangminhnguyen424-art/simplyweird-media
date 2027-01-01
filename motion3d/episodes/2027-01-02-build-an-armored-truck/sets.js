// Sets and props for the armored truck film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, extrude, poly, toon, flat, clamp, lerp, rnd} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';
import {sign, PLATE, GOLD, WOOD, bills} from './truck.js';
const PI = Math.PI, DK = 0x2c2a40;
const plane = (g, w, d, c, p) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-PI / 2, 0, 0], line: 0});

/** Bank street. Road along x (z 0.2..5.4), sidewalk z -0.2..-5, bank front at z -5.4 with its door at x = doorX. */
export const street = (scene, doorX = 2.6) => {
  const g = group(scene); plane(g, 260, 200, 0x7ccc62, [0, -0.03, -40]); plane(g, 260, 5.6, 0x8d93a8, [0, 0, 2.8]);
  for (let i = 0; i < 16; i++) plane(g, 1.7, 0.14, 0xffe08a, [i * 4 - 30, 0.014, 5.0]);
  mesh(box(120, 0.16, 5.0, 0.03), 0xd9d4c8, {parent: g, p: [0, 0.06, -2.6], line: 0}); mesh(box(120, 0.2, 0.2, 0.03), 0xb9b3a6, {parent: g, p: [0, 0.07, -0.1], line: 3});
  for (let i = 0; i < 30; i++) plane(g, 0.05, 4.8, 0xb9b3a6, [i * 2.2 - 32, 0.15, -2.6]);
  const b = group(g, {p: [doorX, 0, -8.6]});
  mesh(box(11, 6.2, 6, 0.1), 0xf2e6cf, {parent: b, p: [0, 3.1, 0]}); mesh(box(11.8, 0.5, 6.8, 0.1), 0x8a6a48, {parent: b, p: [0, 6.4, 0]}); mesh(extrude(poly([[-4.6, 0], [4.6, 0], [0, 1.5]]), 0.4, 0.05), 0xe6d6b8, {parent: b, p: [0, 6.65, 2.7]});
  sign(b, 'BANK', 4.6, 1.0, {p: [0, 5.2, 3.06], bg: '#2c2a40', fg: '#ffd23f'});
  for (const x of [-4.2, -2.1, 2.1, 4.2]) mesh(cyl(0.34, 0.38, 4.4, 20), 0xfaf3e4, {parent: b, p: [x, 2.2, 3.3]});
  mesh(box(1.9, 3.0, 0.14, 0.05), 0x7a4b34, {parent: b, p: [0, 1.5, 3.04]}); mesh(box(0.06, 3.0, 0.18, 0.02), DK, {parent: b, p: [0, 1.5, 3.06], line: 0}); for (const x of [-0.4, 0.4]) mesh(ball(0.09, 10, 8), GOLD, {parent: b, p: [x * 0.4, 1.5, 3.16], line: 0});
  mesh(box(10.6, 0.3, 1.4, 0.04), 0xcfc8ba, {parent: b, p: [0, 0.15, 3.5]});
  for (const [x, z, s] of [[-7, -3.6, 1.1], [10.5, -3.8, 1.2], [-15, -6, 1.3], [17, -7, 1.2]]) tree(g, [x, 0.1, z], s);
  for (let i = 0; i < 8; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-56 + i * 16, -4, -62], s: [1.5, 0.9, 0.6], line: 0, shadow: false});
  [[-9, 17, -34, 2.6], [10, 20, -38, 3.2]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s)); return g;
};

/** Brass bullet pointing +x, about 0.9 long. */
export const bullet = (parent, s = 1) => { const g = group(parent, {s}); mesh(cyl(0.14, 0.14, 0.5, 18), 0xe0a84a, {parent: g, r: [0, 0, PI / 2], line: 4}); mesh(lathe([[0, 0.34], [0.08, 0.26], [0.13, 0.1], [0.14, 0], [0, 0]], 18), 0xd98a4f, {parent: g, p: [0.25, 0, 0], r: [0, 0, -PI / 2], line: 4}); return g; };

/** Window sandwich: layers stacked along x, the bullet comes from -x. userData.set(gap, bulge) */
export const sandwich = (parent) => {
  const g = group(parent), ls = [];
  [0xbfe9ff, 0xffe08a, 0xbfe9ff, 0xffe08a, 0xbfe9ff, 0xffb86b].forEach((c, i) => ls.push(mesh(box(i % 2 ? 0.2 : 0.3, 3.0, 2.6, 0.05), c, {parent: g, mat: toon(c, {glow: 0.12}).clone()})));
  const cracks = group(ls[0], {p: [-0.16, 0, 0]}); for (let i = 0; i < 9; i++) { const a = i * 0.7 + rnd(i), l = 0.5 + rnd(i + 3) * 0.7; mesh(box(0.03, l, 0.045, 0.01), 0xffffff, {parent: cracks, p: [0, Math.cos(a) * l / 2, Math.sin(a) * l / 2], r: [a, 0, 0], line: 0, shadow: false}); }
  g.userData = {ls, cracks, set: (gap = 0, bulge = 0) => { let x = -((ls.length - 1) * (0.26 + gap)) / 2; ls.forEach((l, i) => { l.position.x = x; x += 0.26 + gap; }); ls[5].scale.x = 1 + bulge * 1.6; ls[5].position.x += bulge * 0.14; }}; g.userData.set(); return g;
};

/** Cross-section of the bottom of a wheel: rim, tyre walls and tread, the run-flat ring. userData.set(air 0..1, ring on) */
export const tireCut = (parent) => {
  const g = group(parent), TY = 0x343150;
  mesh(box(7, 0.3, 3, 0.04), 0x8d93a8, {parent: g, p: [0, -0.15, 0]});
  const tread = mesh(box(2.5, 0.34, 1.2, 0.1), TY, {parent: g}), walls = [-1, 1].map((s) => mesh(box(0.3, 1, 1.2, 0.1), TY, {parent: g})), rim = group(g);
  mesh(box(2.1, 0.26, 1.24, 0.06), 0xd9dfeb, {parent: rim}); for (const s of [-1, 1]) mesh(box(0.22, 0.5, 1.24, 0.06), 0xd9dfeb, {parent: rim, p: [s * 1.02, -0.14, 0]}); mesh(cyl(0.3, 0.3, 1.6, 20), 0x6b7288, {parent: rim, p: [0, 1.0, 0]}); mesh(box(3.2, 0.5, 1.5, 0.1), 0x3f6fb5, {parent: rim, p: [0, 1.9, 0]});
  const ring = mesh(box(1.3, 1.0, 1.22, 0.14), GOLD, {parent: rim, p: [0, -0.62, 0]}), air = mesh(box(1.9, 1, 1.1, 0.05), 0x9fe3ff, {parent: g, mat: flat(0x9fe3ff, 0.55), line: 0, shadow: false});
  g.userData = {ring, rim, set: (a, on = true) => { const flatH = on ? 1.46 : 0.62, H = lerp(flatH, 2.0, a); ring.visible = on; rim.position.y = H; tread.position.y = 0.17; const h = H - 0.34 - 0.2; walls.forEach((w, i) => { w.scale.set(1 + (1 - a) * 0.9, h, 1); w.position.set((i ? 1 : -1) * (1.1 + (1 - a) * 0.22), 0.34 + h / 2, 0); }); air.visible = a > 0.04; air.scale.set(1, Math.max(0.01, h * a), 1); air.position.y = 0.34 + h / 2; }}; g.userData.set(1); return g;
};

/** A slab of road cut open, with a crate buried in it. Top of the road at y 0. */
export const roadCut = (parent) => {
  const g = group(parent); mesh(box(9, 2.6, 3.2, 0.05), 0xa8794c, {parent: g, p: [0, -1.3, 0]}); mesh(box(9, 0.3, 3.22, 0.04), 0x8d93a8, {parent: g, p: [0, -0.14, 0]}); mesh(box(9, 0.14, 3.24, 0.03), 0x7ccc62, {parent: g, p: [0, -2.66, 0], line: 0});
  for (let i = 0; i < 5; i++) plane(g, 1.0, 0.12, 0xffe08a, [-3.6 + i * 1.8, 0.02, 0]);
  const hole = mesh(box(1.9, 1.2, 0.2, 0.05), 0x6e4a2a, {parent: g, p: [0, -1.1, 1.56], line: 3}), crate = group(g, {p: [0, -1.1, 1.72]});
  mesh(box(1.3, 0.8, 0.3, 0.05), WOOD, {parent: crate}); for (const x of [-0.4, 0, 0.4]) mesh(cyl(0.13, 0.13, 0.62, 14), 0xe8483f, {parent: crate, p: [x, 0, 0.16], line: 3}); mesh(box(1.34, 0.1, 0.34, 0.02), DK, {parent: crate, p: [0, 0.1, 0.17], line: 0});
  const wire = mesh(box(4.2, 0.07, 0.07, 0.02), DK, {parent: g, p: [2.6, -1.1, 1.66], line: 0}), box2 = group(g, {p: [5.1, -0.6, 1.6]}); mesh(box(0.8, 0.9, 0.6, 0.06), 0xe8483f, {parent: box2}); const plunger = group(box2); mesh(cyl(0.05, 0.05, 0.8, 10), DK, {parent: plunger, p: [0, 0.75, 0], line: 0}); mesh(box(0.7, 0.1, 0.14, 0.04), DK, {parent: plunger, p: [0, 1.15, 0], line: 3});
  void hole; void wire; g.userData = {crate, plunger}; return g;
};

/** Cartoon blast: userData.set(k 0..1) */
export const blast = (parent, n = 12) => {
  const g = group(parent), ps = [...Array(n)].map((_, i) => mesh(ball(1, 14, 10), [0xffe066, 0xff9a2e, 0xff5a36, 0x76728c][i % 4], {parent: g, line: 3, shadow: false, mat: toon([0xffe066, 0xff9a2e, 0xff5a36, 0x76728c][i % 4], {glow: i % 4 < 3 ? 0.7 : 0}).clone()}));
  g.userData.set = (k) => ps.forEach((m, i) => { const a = i * 2.4, e = 1 - (1 - clamp(k)) ** 3, r = e * (1.2 + rnd(i) * 2.2); m.visible = k > 0 && k < 1; m.position.set(Math.cos(a) * r, 0.4 + Math.abs(Math.sin(a * 1.7)) * r * 1.2, Math.sin(a) * r * 0.5); m.scale.setScalar(Math.max(0.01, Math.sin(PI * clamp(k)) * (0.7 + rnd(i + 5)))); }); g.userData.set(0); return g;
};

/** Cash case that sprays ink. userData.set(open 0..1, ink 0..1) */
export const inkCase = (parent) => {
  const g = group(parent), lid = group(g, {p: [0, 0.62, -0.32]});
  mesh(box(1.5, 0.62, 0.66, 0.08), 0x3b4a78, {parent: g, p: [0, 0.31, 0]}); mesh(box(1.5, 0.14, 0.66, 0.06), 0x2f3c66, {parent: lid, p: [0, 0.07, 0.32]}); mesh(ringGeo(0.2, 0.045, 16, PI), DK, {parent: lid, p: [0, 0.14, 0.32], line: 3});
  for (const x of [-0.5, 0.5]) mesh(box(0.14, 0.2, 0.06, 0.02), GOLD, {parent: g, p: [x, 0.5, 0.34], line: 3});
  const b = bills(g, 2, {p: [-0.2, 0.3, 0]}), cart = mesh(cyl(0.13, 0.13, 0.5, 14), 0x8a3fd0, {parent: g, p: [0.5, 0.48, 0], r: [PI / 2, 0, 0], line: 3, glow: 0.4});
  const drops = [...Array(14)].map((_, i) => mesh(ball(0.16, 10, 8), 0x8a3fd0, {parent: g, line: 3, shadow: false, glow: 0.3}));
  g.userData = {b, cart, set: (open = 0, ink = 0) => { lid.rotation.x = -open * 1.9; b.userData.ink(ink * 1.5); drops.forEach((d, i) => { const a = i * 2.4, u = clamp(ink * 1.6 - rnd(i) * 0.4), r = u * (0.7 + rnd(i + 2) * 1.3); d.visible = ink > 0.02 && u > 0; d.position.set(0.2 + Math.cos(a) * r, 0.6 + u * (1.6 + rnd(i + 7)) - u * u * 1.8, Math.sin(a) * r * 0.7); d.scale.setScalar(0.5 + rnd(i + 4) * 0.9); }); }}; g.userData.set(); return g;
};
/** Purple splats to stick on a character. */
export const splats = (parent, n = 7) => { const g = group(parent); for (let i = 0; i < n; i++) mesh(ball(0.14 + rnd(i) * 0.1, 10, 8), 0x8a3fd0, {parent: g, p: [(rnd(i + 1) - 0.5) * 0.8, 0.7 + rnd(i + 2) * 1.5, 0.36 + rnd(i + 3) * 0.16], s: [1, 1, 0.4], line: 0, shadow: false, glow: 0.3}); return g; };
/** Black eye mask for a camper head. */
export const mask = (head) => mesh(box(1.02, 0.24, 0.3, 0.1), 0x1b1830, {parent: head.g, p: [0, 0.03, 0.37], line: 0, shadow: false});
/** Peaked guard cap to sit over a camper's hat. */
export const cap = (head, col = 0x2d4f8a) => { const g = group(head.g, {p: [0, 0.42, 0]}); mesh(cyl(0.5, 0.56, 0.34, 26), col, {parent: g, p: [0, 0.12, -0.02]}); mesh(cyl(0.42, 0.42, 0.06, 26, ), DK, {parent: g, p: [0, -0.04, 0.34], s: [1, 1, 0.8], line: 3}); mesh(ball(0.09, 10, 8), GOLD, {parent: g, p: [0, 0.14, 0.54], line: 0}); return g; };
/** Ruler lying along y, 3 units = 3 inches. */
export const ruler = (parent) => { const g = group(parent); mesh(box(0.5, 3.2, 0.08, 0.03), GOLD, {parent: g, p: [0, 1.5, 0]}); for (let i = 0; i <= 12; i++) mesh(box(i % 4 ? 0.14 : 0.26, 0.03, 0.1, 0.005), DK, {parent: g, p: [0.25 - (i % 4 ? 0.07 : 0.13), i * 0.25, 0], line: 0, shadow: false}); return g; };
/** Lunch: a sandwich on a plate. */
export const lunch = (parent) => { const g = group(parent); mesh(box(0.7, 0.12, 0.7, 0.05), 0xf0c987, {parent: g, p: [0, 0.06, 0], line: 3}); mesh(box(0.74, 0.07, 0.74, 0.02), 0x7ed957, {parent: g, p: [0, 0.15, 0], line: 0}); mesh(box(0.68, 0.07, 0.68, 0.02), 0xe8483f, {parent: g, p: [0, 0.21, 0], line: 0}); mesh(box(0.7, 0.12, 0.7, 0.05), 0xf0c987, {parent: g, p: [0, 0.3, 0], line: 3}); return g; };
void PLATE;
