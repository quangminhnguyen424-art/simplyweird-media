// Sets and cutaway props for the race car film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, paint, toon, rnd} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';
import {DARK, STEEL, RED, WOOD, WHITE, YELL, GREY} from './car.js';

const PI = Math.PI;
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-PI / 2, 0, 0], line: 0, ...o});
const tmat = (map) => new THREE.MeshToonMaterial({map, gradientMap: toon(1).gradientMap});

/** Race track: the car runs along +x at z = 0. scroll(d) moves the world backwards by d. */
export const track = (scene) => {
  const g = group(scene), mv = [], L = 80, REP = 30;
  const road = paint(256, 256, (c, w, h) => { c.fillStyle = '#5b5d70'; c.fillRect(0, 0, w, h); c.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 40; i++) c.fillRect(rnd(i) * w, rnd(i + 3) * h, 26, 3); c.fillStyle = '#f7f3ea'; c.fillRect(0, 8, w, 7); c.fillRect(0, h - 15, w, 7); }, [REP, 1]);
  const kerb = paint(64, 16, (c, w, h) => { c.fillStyle = '#e2574c'; c.fillRect(0, 0, w / 2, h); c.fillStyle = '#f7f3ea'; c.fillRect(w / 2, 0, w / 2, h); }, [100, 1]);
  plane(g, 300, 300, 0x6cc063, [0, 0, 0]); plane(g, 300, 10, 0x5b5d70, [0, 0.01, 0], {mat: tmat(road)});
  for (const s of [1, -1]) plane(g, 300, 0.7, 0xe2574c, [0, 0.02, s * 5.3], {mat: tmat(kerb)});
  const wallT = paint(64, 16, (c, w, h) => { c.fillStyle = '#f7f3ea'; c.fillRect(0, 0, w, h); c.fillStyle = '#3f7fd8'; c.fillRect(0, 0, w / 2, h); }, [60, 1]);
  mesh(box(300, 0.9, 0.3, 0.02), 0xf7f3ea, {parent: g, p: [0, 0.45, -8.2], line: 0, mat: tmat(wallT)});
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -4, -52 - rnd(i) * 10], s: [1.5, 0.75 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false});
  [[-9, 15, -40, 2.6], [10, 18, -44, 3.2], [1, 23, -50, 3.6], [-19, 21, -50, 3], [22, 14, -46, 2.4]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  const add = (x, m) => { m.userData.x = x; mv.push(m); return m; };
  for (let i = 0; i < 10; i++) add(i * 8 - 38, tree(g, [0, 0, -19 - rnd(i) * 8], 1.5 + rnd(i) * 0.8));
  for (let i = 0; i < 2; i++) { const s = add(i * 40 - 20, group(g, {p: [0, 0, -13]})); for (let k = 0; k < 4; k++) mesh(box(9, 0.7, 1.1, 0.05), k % 2 ? 0x3f7fd8 : 0xf7f3ea, {parent: s, p: [0, 0.6 + k * 0.7, -k * 1.0]}); mesh(box(9.4, 0.2, 4.6, 0.05), RED, {parent: s, p: [0, 4.4, -1.4]}); for (const x of [-4.5, 4.5]) mesh(box(0.2, 4.4, 0.2, 0.03), DARK, {parent: s, p: [x, 2.2, 0.6], line: 3}); }
  for (let i = 0; i < 4; i++) { const b = add(i * 20 - 30, group(g, {p: [0, 0, 6.6]})); mesh(box(0.12, 1.2, 0.12, 0.02), DARK, {parent: b, p: [0, 0.6, 0], line: 3}); mesh(box(0.9, 0.5, 0.08, 0.02), YELL, {parent: b, p: [0, 1.2, 0], line: 3}); }
  g.userData.scroll = (d) => { mv.forEach((m) => { m.position.x = ((((m.userData.x - d + 40) % L) + L) % L) - 40; }); road.offset.x = (d / (300 / REP)) % 1; kerb.offset.x = (d / 3) % 1; wallT.offset.x = (d / 5) % 1; };
  g.userData.scroll(0); return g;
};
export const pad = (scene, col, r = 7.5) => mesh(cyl(r, r, 0.3, 64), col, {parent: scene, p: [0, -0.15, 0], line: 0, shadow: false});
/** Garage: floor, back wall, tool chest, a jack stand each side */
export const garage = (scene) => {
  const g = group(scene); plane(g, 60, 60, 0x8b8fa3, [0, 0, 0]); plane(g, 60, 0.3, 0xffc53a, [0, 0.01, 4.2]);
  mesh(box(40, 9, 0.4, 0.02), 0xf0e4cf, {parent: g, p: [0, 4.5, -4.2], line: 0}); for (let i = 0; i < 5; i++) mesh(box(5.4, 3.4, 0.1, 0.02), 0x58a9e0, {parent: g, p: [-12 + i * 6, 2.6, -3.95], line: 3});
  const ch = group(g, {p: [-4.6, 0, -3.1]}); mesh(box(1.9, 1.5, 0.9, 0.06), RED, {parent: ch, p: [0, 0.85, 0]}); for (let i = 0; i < 3; i++) { mesh(box(1.6, 0.34, 0.06, 0.02), 0xc7463c, {parent: ch, p: [0, 0.42 + i * 0.44, 0.46], line: 3}); mesh(box(0.6, 0.06, 0.06, 0.02), WHITE, {parent: ch, p: [0, 0.46 + i * 0.44, 0.5], line: 0}); }
  const stack = group(g, {p: [5.2, 0, -3.0]}); for (let i = 0; i < 3; i++) mesh(cyl(0.5, 0.5, 0.42, 24), 0x2b2940, {parent: stack, p: [0, 0.22 + i * 0.44, 0], line: 4});
  return g;
};
/** Big brake, cut out of the wheel: userData.spin, glow(k) */
export const brakeCut = (parent) => {
  const g = group(parent), mat = new THREE.MeshToonMaterial({color: 0x4a4860, emissive: 0, gradientMap: toon(1).gradientMap}), spin = group(g);
  mesh(ringGeo(1.75, 0.34, 40), 0x2b2940, {parent: g, p: [0, 0, -0.5], line: 5});
  mesh(cyl(1.25, 1.25, 0.16, 48), 0x4a4860, {parent: spin, r: [PI / 2, 0, 0], line: 5, mat});
  for (let i = 0; i < 14; i++) mesh(cyl(0.055, 0.055, 0.18, 10), DARK, {parent: spin, p: [Math.cos(i * 0.449) * 1.0, Math.sin(i * 0.449) * 1.0, 0], r: [PI / 2, 0, 0], line: 0});
  mesh(cyl(0.5, 0.5, 0.3, 24), STEEL, {parent: spin, r: [PI / 2, 0, 0], line: 4}); for (let i = 0; i < 5; i++) mesh(cyl(0.07, 0.07, 0.34, 8), DARK, {parent: spin, p: [Math.cos(i * 1.257) * 0.3, Math.sin(i * 1.257) * 0.3, 0], r: [PI / 2, 0, 0], line: 0});
  const cal = group(g, {p: [0.95, 0.75, 0], r: [0, 0, -0.9]}); mesh(box(1.0, 0.5, 0.5, 0.1), RED, {parent: cal}); const pads = [1, -1].map((s) => mesh(box(0.8, 0.34, 0.1, 0.03), GREY, {parent: cal, p: [0, -0.1, s * 0.24], line: 3}));
  const c0 = new THREE.Color(0x4a4860), c1 = new THREE.Color(0xffa040);
  g.userData = {spin, pads, glow: (k) => { mat.emissive.setRGB(1, 0.32, 0.04).multiplyScalar(k); mat.color.copy(c0).lerp(c1, k); }}; return g;
};
/** Desk with a pencil: the eraser end is pushed along the desk. userData.set(x, tilt) */
export const desk = (parent) => {
  const g = group(parent); mesh(box(9, 0.3, 6, 0.08), 0xd9a066, {parent: g, p: [0, -0.15, 0]}); mesh(box(2.6, 0.02, 3.4, 0.01), WHITE, {parent: g, p: [-1.6, 0.02, 0.2], r: [0, 0.2, 0], line: 3});
  const pen = group(g), pv = group(pen, {r: [0, 0, 0.75]}); mesh(cyl(0.16, 0.16, 0.5, 16), 0xf48fb1, {parent: pv, p: [0, 0.25, 0], line: 4}); mesh(cyl(0.17, 0.17, 0.22, 16), STEEL, {parent: pv, p: [0, 0.6, 0], line: 3}); mesh(cyl(0.15, 0.15, 2.6, 6), YELL, {parent: pv, p: [0, 2.0, 0], line: 4}); mesh(cyl(0.15, 0.02, 0.4, 6), 0xf2c29b, {parent: pv, p: [0, 3.5, 0], line: 3});
  const crumbs = [...Array(6)].map((_, i) => mesh(box(0.1, 0.05, 0.06, 0.02), 0xf48fb1, {parent: g, p: [0, 0.03, 0], line: 0}));
  g.userData = {pen, pv, crumbs, set: (x, tilt = 0.75) => { pen.position.set(x, 0, 0); pv.rotation.z = tilt; crumbs.forEach((m, i) => { m.visible = x - 0.4 - i * 0.35 > -1.6; m.position.set(-1.6 + i * 0.36 + rnd(i) * 0.1, 0.03, (rnd(i + 2) - 0.5) * 0.3); }); }};
  g.userData.set(-1.6); return g;
};
/** Tyre wall to crash into */
export const tyreWall = (parent, p) => { const g = group(parent, {p}); for (let k = 0; k < 3; k++) for (let i = 0; i < 6; i++) mesh(cyl(0.42, 0.42, 0.4, 20), k % 2 ? 0x2b2940 : (i % 2 ? RED : WHITE), {parent: g, p: [k % 2 ? 0.1 : 0, 0.2 + k * 0.4, -2.1 + i * 0.84], line: 4}); return g; };
/** A stack of thin wood sheets: userData.sheets */
export const sheets = (parent) => { const g = group(parent), list = [...Array(6)].map((_, i) => mesh(box(4.2, 0.16, 1.5, 0.03), i % 2 ? 0xc98a4e : 0xe2b27a, {parent: g, p: [0, 0.1 + i * 0.17, 0]})); g.userData = {sheets: list}; return g; };
/** Heavy test block */
export const weight = (parent) => { const g = group(parent); mesh(box(2.6, 1.7, 2.0, 0.12), 0x4a4860, {parent: g, p: [0, 0.85, 0]}); mesh(ringGeo(0.3, 0.07, 20), STEEL, {parent: g, p: [0, 1.85, 0], line: 4}); mesh(box(0.06, 6, 0.06, 0.02), DARK, {parent: g, p: [0, 5.1, 0], line: 0}); return g; };
/** Measuring gauge: two jaws that close. userData.set(gap) */
export const gauge = (parent) => { const g = group(parent); mesh(box(0.22, 2.2, 0.3, 0.04), STEEL, {parent: g, p: [0.5, 0, 0]}); const a = mesh(box(0.9, 0.16, 0.3, 0.03), STEEL, {parent: g, p: [0.1, 0.5, 0]}), b = mesh(box(0.9, 0.16, 0.3, 0.03), YELL, {parent: g, p: [0.1, -0.5, 0]}); g.userData = {set: (gap) => { a.position.y = gap / 2 + 0.08; b.position.y = -gap / 2 - 0.08; }}; return g; };
