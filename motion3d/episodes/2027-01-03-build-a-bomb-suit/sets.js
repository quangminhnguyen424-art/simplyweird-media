// Sets and props for the bomb suit film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube, toon, flat, clamp, rnd} from '../../lib/core.js';
import {tree} from '../../lib/props.js';
const PI = Math.PI, DK = 0x2c2a40;
const plane = (g, w, d, c, p) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-PI / 2, 0, 0], line: 0});

/** Empty parking lot, taped off. The suspicious package sits at the origin; the safe side is +x. */
export const lot = (scene) => {
  const g = group(scene); plane(g, 260, 200, 0x7ccc62, [0, -0.03, -40]); plane(g, 70, 16, 0x8d93a8, [4, 0, 0]);
  for (let i = 0; i < 12; i++) plane(g, 0.14, 3.4, 0xf4f6fb, [i * 3.2 - 14, 0.012, -5.6]);
  const w = group(g, {p: [4, 0, -13]}); mesh(box(26, 5.4, 5, 0.1), 0xe9dfc9, {parent: w, p: [0, 2.7, 0]}); mesh(box(26.6, 0.5, 5.6, 0.1), 0x9a6a4a, {parent: w, p: [0, 5.6, 0]});
  for (let i = 0; i < 6; i++) mesh(box(2.2, 1.6, 0.1, 0.04), 0x9fd6ff, {parent: w, p: [-10 + i * 4, 3.2, 2.52], line: 3});
  for (const [x, z, s] of [[-13, -8.6, 1.2], [20, -8.8, 1.3], [-20, -3, 1.1], [26, -2, 1.2]]) tree(g, [x, 0, z], s);
  for (let i = 0; i < 8; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-56 + i * 16, -4, -62], s: [1.5, 0.9, 0.6], line: 0, shadow: false});
  /* police tape across the safe side */
  const tape = group(g, {p: [9.5, 0, 0]}); for (const z of [-5, 0, 5]) { mesh(cyl(0.07, 0.07, 1.3, 10), 0xf4f6fb, {parent: tape, p: [0, 0.65, z]}); mesh(new THREE.ConeGeometry(0.3, 0.2, 14), 0xff7a2e, {parent: tape, p: [0, 0.1, z]}); }
  mesh(box(0.03, 0.22, 10, 0.01), 0xffd23f, {parent: tape, p: [0, 1.1, 0], line: 3});
  return g;
};

/** Cartoon bomb: a parcel with three red sticks, a clock and a blinking light. About 0.9 tall, sits on y 0. */
export const bomb = (parent, s = 1) => {
  const g = group(parent), b = group(g); g.scale.setScalar(s);
  mesh(box(1.2, 0.5, 0.8, 0.06), 0xc79a63, {parent: b, p: [0, 0.25, 0]}); mesh(box(1.24, 0.08, 0.2, 0.02), 0xe8dcc0, {parent: b, p: [0, 0.3, 0], line: 0});
  for (let i = 0; i < 3; i++) mesh(cyl(0.13, 0.13, 0.9, 14), 0xe2473c, {parent: b, p: [(i - 1) * 0.28, 0.63, 0], r: [PI / 2, 0, 0], line: 3});
  mesh(box(0.92, 0.1, 0.16, 0.03), DK, {parent: b, p: [0, 0.74, 0.2], line: 0});
  const clock = group(b, {p: [0, 0.82, -0.12]}); mesh(cyl(0.2, 0.2, 0.08, 20), 0xf4f6fb, {parent: clock, r: [PI / 2, 0, 0], line: 3}); const hand = mesh(box(0.03, 0.16, 0.02, 0.01), DK, {parent: clock, p: [0, 0.06, 0.05], line: 0});
  mesh(tube([[0.3, 0.74, 0.2], [0.55, 1.0, 0.1], [0.2, 0.9, -0.12]], 0.022, 16), 0x35c26b, {parent: b, line: 0}); mesh(tube([[-0.3, 0.74, 0.2], [-0.5, 1.05, 0], [-0.2, 0.9, -0.12]], 0.022, 16), 0x3f8fe0, {parent: b, line: 0});
  const lamp = mesh(ball(0.07, 10, 8), 0xff3a2e, {parent: b, p: [0.5, 0.56, 0.42], mat: toon(0xff3a2e, {glow: 1}).clone(), line: 0, shadow: false});
  g.userData = {b, tick: (t) => { lamp.material.emissiveIntensity = (t * 2) % 1 < 0.5 ? 1.4 : 0.1; hand.rotation.z = -t * 3; b.rotation.z = 0.02 * Math.sin(t * 25); }};
  return g;
};

/** Blast: fire puffs plus a pale ring of air racing outwards. set(k 0..1). */
export const blast = (parent, n = 12) => {
  const g = group(parent), C = [0xffe066, 0xff9a2e, 0xff5a36, 0x76728c];
  const ps = [...Array(n)].map((_, i) => mesh(ball(1, 14, 10), C[i % 4], {parent: g, line: 3, shadow: false, mat: toon(C[i % 4], {glow: i % 4 < 3 ? 0.7 : 0}).clone()}));
  g.userData.set = (k) => ps.forEach((m, i) => { const a = i * 2.4, e = 1 - (1 - clamp(k)) ** 3, r = e * (1.0 + rnd(i) * 1.8); m.visible = k > 0 && k < 1; m.position.set(Math.cos(a) * r, 0.4 + Math.abs(Math.sin(a * 1.7)) * r * 1.2, Math.sin(a) * r * 0.5); m.scale.setScalar(Math.max(0.01, Math.sin(PI * clamp(k)) * (0.6 + rnd(i + 5) * 0.8))); });
  g.userData.set(0); return g;
};

/** The wall of air: a pale, see-through shell. set(radius, opacity). Only the +x half, so it reads as a wave heading for the technician. */
export const wave = (parent) => {
  const g = group(parent), m = mesh(new THREE.SphereGeometry(1, 40, 20, -PI / 2, PI, 0.15, PI * 0.5 - 0.15), 0xffffff, {parent: g, mat: flat(0xeaf7ff, 0.5), line: 0, shadow: false});
  const rim = mesh(ringGeo(1, 0.035, 48, PI), 0xffffff, {parent: g, r: [PI / 2, 0, -PI / 2], mat: flat(0xffffff, 0.9), line: 0, shadow: false});
  g.userData.set = (r, o = 0.5) => { g.visible = o > 0.01 && r > 0.01; g.scale.setScalar(Math.max(0.01, r)); m.material.opacity = o; rim.material.opacity = Math.min(1, o * 1.8); };
  g.userData.set(0, 0); return g;
};

/** Stack of fabric layers (Kevlar) drawn as thin sheets. set(k): sheets fly in one by one. */
export const layers = (parent, n = 7) => {
  const g = group(parent), L = [...Array(n)].map((_, i) => mesh(box(1.9, 0.07, 1.5, 0.03), i % 2 ? 0xe6c84f : 0xf2dc7a, {parent: g, line: 3}));
  g.userData.set = (k) => L.forEach((m, i) => { const u = clamp(k * (n + 1) - i), e = 1 - (1 - u) ** 3; m.visible = u > 0; m.position.set(0, i * 0.11 + (1 - e) * 3, (1 - e) * 2 * (i % 2 ? 1 : -1)); m.rotation.y = (1 - e) * 1.2; });
  g.userData.set(0); return g;
};

/** Bathroom scale with a dial. set(k 0..1) swings the needle and squashes the top. */
export const scale = (parent) => {
  const g = group(parent); mesh(box(2.0, 0.22, 1.6, 0.08), 0xd9dfeb, {parent: g, p: [0, 0.11, 0]}); const top = mesh(box(1.8, 0.08, 1.4, 0.04), 0x8f99b0, {parent: g, p: [0, 0.26, 0]});
  const dial = group(g, {p: [0, 0.3, 1.0]}); mesh(cyl(0.42, 0.42, 0.1, 28), 0xffffff, {parent: dial, r: [PI / 2 - 0.9, 0, 0]}); const nd = group(dial, {r: [-0.9, 0, 0]}); mesh(box(0.05, 0.34, 0.03, 0.01), 0xe2473c, {parent: nd, p: [0, 0.17, 0.07], line: 0, shadow: false});
  g.userData.set = (k) => { nd.rotation.z = 1.2 - 2.4 * k; top.position.y = 0.26 - 0.05 * k; }; g.userData.set(0); return g;
};

/** Thermometer. set(k 0..1) fills the red column. */
export const thermo = (parent) => {
  const g = group(parent); mesh(box(0.5, 2.4, 0.16, 0.2), 0xffffff, {parent: g, p: [0, 1.4, 0]}); mesh(ball(0.38, 20, 14), 0xffffff, {parent: g, p: [0, 0.3, 0]}); mesh(ball(0.27, 16, 12), 0xe2473c, {parent: g, p: [0, 0.3, 0.1], line: 0, shadow: false, glow: 0.5});
  const col = mesh(box(0.2, 1, 0.06, 0.03), 0xe2473c, {parent: g, p: [0, 0.4, 0.09], line: 0, shadow: false, glow: 0.5});
  g.userData.set = (k) => { const h = 0.2 + 1.9 * clamp(k); col.scale.y = h; col.position.y = 0.4 + h / 2; }; g.userData.set(0); return g;
};

/** Tracked bomb robot. Front = -x (it drives towards the bomb at the origin from +x). arm(a, b): shoulder and elbow angles. */
export const robot = (parent) => {
  const root = group(parent), body = group(root), wheels = [];
  for (const s of [1, -1]) { mesh(box(2.0, 0.5, 0.36, 0.2), DK, {parent: body, p: [0, 0.3, 0.62 * s]}); for (let i = 0; i < 4; i++) wheels.push(mesh(cyl(0.2, 0.2, 0.4, 16), 0x8f99b0, {parent: body, p: [-0.75 + i * 0.5, 0.3, 0.62 * s], r: [PI / 2, 0, 0], line: 3})); }
  mesh(box(1.7, 0.4, 0.9, 0.1), 0xf2b134, {parent: body, p: [0, 0.6, 0]}); mesh(box(0.5, 0.2, 0.5, 0.06), 0x8f99b0, {parent: body, p: [0.4, 0.9, 0]});
  mesh(cyl(0.03, 0.03, 1.1, 8), DK, {parent: body, p: [0.7, 1.3, 0.3], line: 0}); mesh(ball(0.07, 8, 6), 0xff3a2e, {parent: body, p: [0.7, 1.88, 0.3], line: 0, glow: 1});
  const j1 = group(body, {p: [0.3, 0.95, 0]}); mesh(box(0.2, 1.3, 0.2, 0.06), 0x8f99b0, {parent: j1, p: [0, 0.6, 0]});
  const j2 = group(j1, {p: [0, 1.25, 0]}); mesh(ball(0.17, 12, 10), DK, {parent: j2}); mesh(box(1.3, 0.18, 0.18, 0.06), 0x8f99b0, {parent: j2, p: [-0.6, 0, 0]});
  const headG = group(j2, {p: [-1.25, 0, 0]}); mesh(box(0.5, 0.4, 0.46, 0.1), 0xf2b134, {parent: headG}); const lens = mesh(cyl(0.14, 0.14, 0.12, 18), DK, {parent: headG, p: [-0.28, 0.02, 0], r: [0, 0, PI / 2], line: 3}); mesh(ball(0.07, 10, 8), 0x7fd0ff, {parent: headG, p: [-0.34, 0.02, 0], line: 0, glow: 0.9, shadow: false});
  const gun = group(headG, {p: [-0.1, -0.32, 0]}); mesh(cyl(0.09, 0.09, 0.9, 16), 0x5b6480, {parent: gun, r: [0, 0, PI / 2]}); mesh(cyl(0.12, 0.12, 0.14, 16), DK, {parent: gun, p: [-0.45, 0, 0], r: [0, 0, PI / 2], line: 3});
  const api = {root, body, j1, j2, head: headG, lens, gun,
    arm(a, b) { j1.rotation.z = a; j2.rotation.z = b; }, roll(d) { wheels.forEach((w) => (w.rotation.y = d / 0.2)); body.position.y = 0.015 * Math.sin(d * 9); }};
  api.arm(0.5, -0.9); return api;
};

/** Water jet along -x from the origin of the group, length len. set(k 0..1): shoots out, then breaks into drops. */
export const jet = (parent, len = 1.6) => {
  const g = group(parent), core = mesh(cyl(0.07, 0.11, 1, 12), 0x9fe3ff, {parent: g, r: [0, 0, PI / 2], mat: flat(0xbfefff, 0.95), line: 0, shadow: false});
  const ds = [...Array(10)].map(() => mesh(ball(0.09, 8, 6), 0xbfefff, {parent: g, mat: flat(0xd8f6ff, 0.95), line: 0, shadow: false}));
  g.userData.set = (k) => { const a = clamp(k / 0.25), b = clamp((k - 0.25) / 0.75); core.visible = k > 0 && k < 0.6; core.scale.set(1, len * a, 1); core.position.x = -len * a / 2; ds.forEach((d, i) => { d.visible = b > 0 && b < 1; const an = i * 2.1; d.position.set(-len - b * (0.4 + rnd(i) * 1.6), Math.sin(an) * b * 1.2 + b * 0.8 - b * b * 1.4, Math.cos(an) * b * 1.0); d.scale.setScalar(1.2 - b); }); };
  g.userData.set(0); return g;
};
