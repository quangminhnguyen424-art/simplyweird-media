// The ONE mining truck of the video. 1 unit = 4 ft. Front points to +x, driver's cab on its left (-z). Gains parts and keeps them.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, toon, rnd, clamp, lerp} from '../../lib/core.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {lattice} from '../2026-12-28-build-a-tower-crane/crane.js';

export const YEL = 0xffc53a, DARK = 0x343150, TIRE = 0x35324c, STEEL = 0xb9c2d3, RED = 0xe2574c, ROCK = [0x8a6f63, 0xa98a78, 0x6f5a55];
export const R = 1.62, AX = [3.3, -2.7];
const PI = Math.PI;
/** Tyre with chunky tread, axle along z, width w. */
const tireGeo = (r, w, n) => { const a = [new THREE.CylinderGeometry(r * 0.94, r * 0.94, w, 44).rotateX(PI / 2)]; for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const b = new THREE.BoxGeometry(r * 0.2, r * 0.16, w * 0.46); b.translate(0, r * 0.93, s * w * 0.27); b.rotateZ(((i + (s > 0 ? 0.5 : 0)) / n) * 2 * PI); a.push(b.toNonIndexed ? b : b); } return mergeGeometries(a); };
const bigT = tireGeo(R, 1.25, 22), smallT = tireGeo(0.72, 0.5, 14);
export const wheel = (parent, p, o = {}) => {
  const g = group(parent, {p}), rot = group(g), big = group(rot), small = group(rot), side = o.side || 1;
  mesh(bigT, TIRE, {parent: big, line: 4}); mesh(cyl(R * 0.56, R * 0.56, 1.3, 32), YEL, {parent: big, r: [PI / 2, 0, 0], line: 4}); mesh(cyl(R * 0.36, R * 0.42, 1.42, 28), 0xe5a51f, {parent: big, r: [PI / 2, 0, 0], line: 3}); for (let i = 0; i < 10; i++) mesh(cyl(0.055, 0.055, 1.38, 8), DARK, {parent: big, p: [Math.cos(i * 0.628) * R * 0.48, Math.sin(i * 0.628) * R * 0.48, 0], r: [PI / 2, 0, 0], line: 0});
  mesh(smallT, TIRE, {parent: small, line: 4}); mesh(cyl(0.4, 0.4, 0.54, 24), 0xe9edf5, {parent: small, r: [PI / 2, 0, 0], line: 3}); void side;
  g.userData = {rot, big, small}; return g;
};
export const rockPile = (parent, n = 60, col = ROCK) => { const g = group(parent); mesh(ball(1, 28, 16), col[0], {parent: g, s: [3.6, 1.55, 2.6], line: 4}); for (let i = 0; i < n; i++) { const a = i * 2.4, r = Math.sqrt((i + 0.5) / n), x = Math.cos(a) * r * 3.4, z = Math.sin(a) * r * 2.45; mesh(new THREE.DodecahedronGeometry(0.34 + rnd(i) * 0.36), col[i % 3], {parent: g, p: [x, 1.5 * Math.sqrt(Math.max(0, 1 - r * r)) + 0.05, z], r: [i, i * 2, 0], line: 4}); } return g; };
export const makeHauler = (scene) => {
  const T = group(scene), body = group(T);
  const wheels = [wheel(T, [AX[0], R, 2.75]), wheel(T, [AX[0], R, -2.75]), ...[1.35, 2.72, -1.35, -2.72].map((z) => wheel(T, [AX[1], R, z]))];
  /* frame, nose, deck */
  for (const s of [-1, 1]) mesh(box(9.8, 0.7, 0.5, 0.08), DARK, {parent: body, p: [-0.4, 2.0, s * 0.85]});
  mesh(cyl(0.5, 0.5, 4.4, 20), DARK, {parent: body, p: [AX[1], R, 0], r: [PI / 2, 0, 0]}); mesh(cyl(0.3, 0.3, 4.6, 20), DARK, {parent: body, p: [AX[0], R, 0], r: [PI / 2, 0, 0]});
  mesh(box(2.4, 2.6, 3.2, 0.12), YEL, {parent: body, p: [3.9, 2.75, 0]}); mesh(box(0.12, 1.9, 2.5, 0.05), DARK, {parent: body, p: [5.12, 2.9, 0], line: 4}); for (let i = 0; i < 6; i++) mesh(box(0.08, 0.1, 2.3, 0.02), STEEL, {parent: body, p: [5.2, 2.2 + i * 0.28, 0], line: 0});
  mesh(box(0.7, 0.55, 6.6, 0.08), YEL, {parent: body, p: [5.15, 1.5, 0]}); for (const s of [-1, 1]) { mesh(box(0.12, 0.36, 0.7, 0.08), 0xfff1b0, {parent: body, p: [5.54, 1.52, s * 2.3], glow: 0.8, line: 4}); mesh(lattice([[[5.1, 1.7, s * 1.9], [5.1, 4.05, s * 2.9], 0.08], [[5.1, 1.7, s * 2.4], [5.1, 4.05, s * 3.3], 0.08], ...[0, 1, 2, 3, 4, 5].map((i) => [[5.1, 1.9 + i * 0.38, s * (1.95 + i * 0.16)], [5.1, 1.9 + i * 0.38, s * (2.45 + i * 0.16)], 0.08])]), STEEL, {parent: body, line: 3}); }
  mesh(box(3.0, 0.22, 6.9, 0.05), YEL, {parent: body, p: [3.75, 4.15, 0]});
  mesh(lattice([...[-3.3, -2.2, -1.1, 0, 1.1, 2.2, 3.3].map((z) => [[5.15, 4.2, z], [5.15, 4.95, z], 0.07]), [[5.15, 4.95, -3.35], [5.15, 4.95, 3.35], 0.08], [[5.15, 4.6, -3.35], [5.15, 4.6, 3.35], 0.05], [[5.15, 4.95, 3.35], [2.6, 4.95, 3.35], 0.08], [[2.6, 4.2, 3.35], [2.6, 4.95, 3.35], 0.07]]), 0xf7f3ea, {parent: body, line: 3});
  const cab = group(body, {p: [3.9, 4.25, -1.9]}); mesh(box(1.7, 1.55, 1.9, 0.12), 0xf7f3ea, {parent: cab, p: [0, 0.78, 0]}); mesh(box(0.08, 0.85, 1.6, 0.04), 0x9fdcff, {parent: cab, p: [0.86, 0.98, 0], line: 4, glow: 0.3}); for (const s of [-1, 1]) mesh(box(1.2, 0.8, 0.08, 0.04), 0x9fdcff, {parent: cab, p: [0.05, 0.98, s * 0.95], line: 4, glow: 0.3});
  /* resistor grid box (on the right of the deck) + the toaster it pretends to be */
  const grid = group(body, {p: [3.9, 4.26, 1.55]}); mesh(box(1.9, 1.35, 1.9, 0.08), 0x3b3a5c, {parent: grid, p: [0, 0.68, 0]}); const bars = [...Array(7)].map((_, i) => { const m = mesh(box(1.55, 0.09, 0.1, 0.02), 0x8d93a8, {parent: grid, p: [0, 0.2 + i * 0.16, 0.95], line: 0}); return m; }); const barsF = [...Array(7)].map((_, i) => mesh(box(0.1, 0.09, 1.55, 0.02), 0x8d93a8, {parent: grid, p: [0.95, 0.2 + i * 0.16, 0], line: 0}));
  const toast = toaster(body); toast.position.set(3.9, 4.26, 1.4);
  /* dump body, pivots at the back */
  const bed = group(body, {p: [-4.3, 2.75, 0]}); const sidePts = [[-1.6, 0.75], [1.2, 0.25], [6.0, 0.15], [6.6, 0.9], [6.9, 3.45], [-1.8, 2.75]];
  for (const s of [-1, 1]) { mesh(extrude(poly(sidePts), 0.16, 0.03), YEL, {parent: bed, p: [0, 0, s * 3.25 - 0.08]}); for (let i = 0; i < 6; i++) mesh(box(0.2, 2.2, 0.22, 0.04), 0xe5a51f, {parent: bed, p: [-0.8 + i * 1.35, 1.7 + i * 0.05, s * 3.4], line: 4}); mesh(box(8.7, 0.24, 0.32, 0.05), 0xe5a51f, {parent: bed, p: [2.55, 3.1, s * 3.3], r: [0, 0, 0.08], line: 4}); }
  const floorM = mesh(extrude(poly([[-1.6, 0.75], [1.2, 0.25], [6.0, 0.15], [6.6, 0.9], [6.5, 1.05], [5.9, 0.35], [1.2, 0.45], [-1.6, 0.95]]), 6.5, 0.02), YEL, {parent: bed, p: [0, 0, -3.25]}); mesh(box(0.2, 2.8, 6.5, 0.04), YEL, {parent: bed, p: [6.75, 2.2, 0], r: [0, 0, -0.1]}); mesh(box(3.4, 0.2, 6.6, 0.05), YEL, {parent: bed, p: [8.4, 3.62, 0], r: [0, 0, 0.05]});
  const load = rockPile(bed); load.position.set(2.6, 1.9, 0);
  const ram = group(body); const ramO = [-1, 1].map((s) => mesh(cyl(0.22, 0.22, 1, 16), STEEL, {parent: ram, line: 3})); void ramO;
  const glow = [...Array(5)].map((_, i) => mesh(box(6.6, 0.1, 0.5, 0.04), 0xff6a3d, {parent: bed, p: [2.3, 0.12, -2.4 + i * 1.2], line: 3, glow: 0.8, shadow: false}));
  const api = {
    root: T, body, wheels, cab, grid, bars, barsF, toast, bed, load, glow, floorM,
    /** n: 0 small tires, 1 big tires, 2 electric drive, 3 resistor grid, 4 heated body */
    parts(n) {
      T.visible = true; for (const g of [T, body]) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); }
      wheels.forEach((w) => { w.visible = true; w.userData.big.visible = n >= 1; w.userData.small.visible = n < 1; w.scale.setScalar(1); w.position.y = n < 1 ? 0.72 : R; w.userData.rot.scale.setScalar(1); }); body.position.y = n < 1 ? -0.9 : 0; grid.visible = n >= 3; toast.visible = false; glow.forEach((m) => (m.visible = false)); bed.rotation.z = 0; bed.position.set(-4.3, 2.75, 0); load.visible = true; load.scale.setScalar(1); load.position.set(2.6, 1.9, 0); grid.scale.setScalar(1); grid.position.set(3.9, 4.26, 1.55); cab.position.set(3.9, 4.25, -1.9); cab.visible = bed.visible = true; api.heat(0); api.roll(0); api.tip(0);
    },
    roll(d) { wheels.forEach((w) => (w.userData.rot.rotation.z = -d / (w.userData.big.visible ? R : 0.72))); },
    heat(k) { [...bars, ...barsF].forEach((m) => (m.material = k > 0.75 ? hot[2] : k > 0.4 ? hot[1] : k > 0.12 ? hot[0] : cold)); },
    tip(a) { bed.rotation.z = a; ramO.forEach((m, i) => { const s = i ? 1 : -1, A = new THREE.Vector3(0.4, 1.9, s * 0.95), B = new THREE.Vector3(-4.3 + Math.cos(a) * 4.4 - Math.sin(a) * 0.2, 2.75 + Math.sin(a) * 4.4 + Math.cos(a) * 0.2, s * 0.95), d = B.clone().sub(A); m.visible = a > 0.03; m.position.copy(A).add(B).multiplyScalar(0.5); m.scale.y = Math.max(0.01, d.length()); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }); },
  };
  const cold = toon(0x8d93a8), hot = [toon(0xb3402e, {glow: 0.4}), toon(0xff5a2a, {glow: 0.8}), toon(0xffa23a, {glow: 1})];
  api.parts(0); return api;
};
/** A big friendly toaster; userData.push(k) presses the lever, .slice(y) lifts the toast. Base at y = 0, 2.6 wide. */
export function toaster(parent, col = 0xe2574c) {
  const g = group(parent); mesh(box(2.5, 1.6, 1.5, 0.35), col, {parent: g, p: [0, 0.95, 0]}); mesh(box(2.6, 0.22, 1.6, 0.08), DARK, {parent: g, p: [0, 0.14, 0], line: 4}); for (const z of [-0.33, 0.33]) mesh(box(1.8, 0.06, 0.3, 0.02), 0x1b1830, {parent: g, p: [0, 1.76, z], line: 0});
  const sl = [-0.33, 0.33].map((z) => { const s = group(g, {p: [0, 1.2, z]}); mesh(box(1.5, 1.3, 0.2, 0.25), 0xc98642, {parent: s, line: 4}); mesh(box(1.25, 1.05, 0.22, 0.2), 0xf0c98a, {parent: s, line: 0}); return s; }); const lev = mesh(box(0.22, 0.2, 0.6, 0.05), 0xf7f3ea, {parent: g, p: [1.36, 1.3, 0], line: 4}); mesh(cyl(0.16, 0.16, 0.1, 16), 0xf7f3ea, {parent: g, p: [-0.6, 0.75, 0.78], r: [PI / 2, 0, 0], line: 3});
  g.userData = {push: (k) => { lev.position.y = 1.35 - 0.7 * k; }, slice: (y) => sl.forEach((s) => (s.position.y = 1.2 + y))}; return g;
}
/** Wheel seen from the front with the motor inside, axle along z, radius 2.4. */
export const motorWheel = (parent) => {
  const g = group(parent), rot = group(g), ro = 2.4, s = new THREE.Shape(); for (let i = 0; i < 88; i++) { const a = (i / 88) * 2 * PI, r = i % 4 < 2 ? ro : ro * 0.92; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); const h = new THREE.Path(); h.absarc(0, 0, 1.55, 0, 2 * PI, true); s.holes.push(h); mesh(extrude(s, 0.9, 0.04), TIRE, {parent: rot, p: [0, 0, -0.5]});
  const rim = new THREE.Shape(); rim.absarc(0, 0, 1.55, 0, 2 * PI, false); const h2 = new THREE.Path(); h2.absarc(0, 0, 1.32, 0, 2 * PI, true); rim.holes.push(h2); mesh(extrude(rim, 1.0, 0.03), YEL, {parent: rot, p: [0, 0, -0.5]});
  const stat = group(g); const st = new THREE.Shape(); st.absarc(0, 0, 1.26, 0, 2 * PI, false); const h3 = new THREE.Path(); h3.absarc(0, 0, 0.74, 0, 2 * PI, true); st.holes.push(h3); mesh(extrude(st, 0.7, 0.02), 0x57557a, {parent: stat, p: [0, 0, -0.4]}); const coils = [...Array(9)].map((_, i) => mesh(box(0.36, 0.26, 0.4, 0.08), 0xe0873a, {parent: stat, p: [Math.cos(i * 0.698) * 1.0, Math.sin(i * 0.698) * 1.0, 0.36], r: [0, 0, i * 0.698 + PI / 2], line: 4}));
  const rotor = group(g); mesh(cyl(0.66, 0.66, 0.8, 32), STEEL, {parent: rotor, r: [PI / 2, 0, 0], line: 4}); for (let i = 0; i < 6; i++) mesh(box(0.26, 0.16, 0.2, 0.03), i % 2 ? 0x3f8df0 : 0xe2574c, {parent: rotor, p: [Math.cos(i * 1.047) * 0.48, Math.sin(i * 1.047) * 0.48, 0.42], r: [0, 0, i * 1.047 + PI / 2], line: 3}); mesh(cyl(0.16, 0.16, 1.2, 16), DARK, {parent: rotor, r: [PI / 2, 0, 0], line: 3});
  g.userData = {turn: (a) => { rot.rotation.z = a; rotor.rotation.z = a * 1; }, coil: (k, t) => coils.forEach((m, i) => (m.material = k > 0 && Math.sin(t * 14 - i * 1.4) > 0 ? toon(0xffe45a, {glow: 0.9}) : toon(0xe0873a)))}; return g;
};
