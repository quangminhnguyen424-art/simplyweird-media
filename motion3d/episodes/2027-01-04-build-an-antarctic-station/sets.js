// Sets and props for the Antarctic station film. The station runs along x; the camera lives on the +z side.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, toon, flat, clamp, rnd} from '../../lib/core.js';
const PI = Math.PI, DK = 0x2c2a40, SNOW = 0xf6f9ff, STEEL = 0x9aa3b8, WARM = 0xffe08a;
const plane = (g, w, d, c, p) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-PI / 2, 0, 0], line: 0});

/** Flat white ice to the horizon, with pale ridges far away. */
export const icefield = (scene, dark = false) => {
  const g = group(scene); plane(g, 500, 400, dark ? 0x5f79b8 : SNOW, [0, 0, -60]);
  for (let i = 0; i < 10; i++) mesh(ball(14, 20, 12), dark ? 0x4a62a0 : i % 2 ? 0xd3e6f8 : 0xc2dbf3, {parent: g, p: [-90 + i * 20, -5, -95 - (i % 3) * 6], s: [1.6, 0.75 + rnd(i) * 0.5, 0.6], line: 0, shadow: false});
  for (let i = 0; i < 44; i++) mesh(ball(1, 12, 8), dark ? 0x6f88c4 : 0xdde9f8, {parent: g, p: [(rnd(i) - 0.5) * 70, -0.02, 16 - rnd(i + 9) * 60], s: [1.6 + rnd(i + 3) * 2, 0.07, 0.5], line: 0, shadow: false});
  return g;
};

/** A thick layer of new snow. set(h) puts its top at height h. */
export const snowpack = (parent) => {
  const m = mesh(box(160, 1, 90, 0.01), SNOW, {parent, line: 0, shadow: false});
  m.userData.set = (h) => { m.visible = h > 0.005; m.scale.y = Math.max(h, 0.005); m.position.set(0, h / 2, -20); };
  return m;
};

/** Striped snow stake, 4.5 tall, to read the snow depth. */
export const stake = (parent) => {
  const g = group(parent); for (let i = 0; i < 9; i++) mesh(cyl(0.07, 0.07, 0.5, 10), i % 2 ? 0xf4f6fb : 0xe2473c, {parent: g, p: [0, 0.25 + i * 0.5, 0], line: 3});
  mesh(box(0.5, 0.3, 0.04, 0.02), 0xff7a2e, {parent: g, p: [0.28, 4.3, 0], line: 3}); return g;
};

/**
 * One station building. Origin on the ice under its middle. parts(n):
 * 0 wooden cabin on the ice, 1 fixed legs, 2 hydraulic legs, 4 insulated shell, 8 skis.
 * pose(lift, feet): floor height and the height of each of the four feet.
 */
export const makeUnit = (parent, col = 0x2f7fd6) => {
  const root = group(parent), body = group(root), cabin = group(body), shell = group(body);
  mesh(box(3.6, 2.0, 2.6, 0.06), 0xc08045, {parent: cabin, p: [0, 1.0, 0]});
  for (let i = 0; i < 3; i++) mesh(box(3.63, 0.04, 2.63, 0.01), 0x8f5a2d, {parent: cabin, p: [0, 0.5 + i * 0.5, 0], line: 0, shadow: false});
  mesh(extrude(poly([[-2.1, 0], [2.1, 0], [0, 1.0]]), 2.9, 0.04), 0x8a3f32, {parent: cabin, p: [0, 2.0, -1.45]});
  mesh(box(0.42, 0.95, 0.42, 0.04), 0x7a7f96, {parent: cabin, p: [1.0, 2.7, 0.3]});
  mesh(box(0.72, 1.3, 0.08, 0.03), 0x6b3f22, {parent: cabin, p: [-0.9, 0.67, 1.31], line: 3});
  mesh(box(0.95, 0.72, 0.08, 0.05), WARM, {parent: cabin, p: [0.75, 1.15, 1.31], line: 3, glow: 0.7});
  const hull = mesh(box(4.7, 2.7, 3.3, 0.75), col, {parent: shell, p: [0, 1.37, 0]});
  mesh(box(4.74, 0.16, 3.34, 0.05), 0xf4f6fb, {parent: shell, p: [0, 0.72, 0], line: 0, shadow: false});
  for (const z of [1, -1]) for (let i = -1; i <= 1; i++) mesh(box(0.72, 0.62, 0.1, 0.14), WARM, {parent: shell, p: [i * 1.25, 1.65, 1.63 * z], line: 3, glow: 0.7});
  mesh(box(3.5, 0.3, 2.5, 0.1), 0x3a4468, {parent: shell, p: [0, 0.08, 0], line: 0});
  const legs = [[-1.55, 1.05], [1.55, 1.05], [-1.55, -1.05], [1.55, -1.05]].map(([x, z]) => {
    const g = group(root, {p: [x, 0, z]}), rod = mesh(cyl(0.11, 0.11, 1, 12), STEEL, {parent: g, line: 3});
    const sleeve = mesh(cyl(0.21, 0.21, 0.95, 14), 0xffc93c, {parent: g}), pad = mesh(cyl(0.3, 0.36, 0.14, 16), DK, {parent: g, line: 3});
    const ski = group(g); mesh(box(2.5, 0.13, 0.62, 0.05), 0x3a4468, {parent: ski, p: [0, 0.07, 0]}); mesh(box(0.6, 0.13, 0.62, 0.05), 0x3a4468, {parent: ski, p: [1.45, 0.2, 0], r: [0, 0, 0.5]});
    mesh(box(0.5, 0.2, 0.5, 0.04), 0xe2473c, {parent: ski, p: [0, 0.22, 0], line: 3});
    return {g, rod, sleeve, pad, ski};
  });
  const api = {root, body, cabin, shell, hull, legs, n: 0, lift: 0,
    pose(lift = 1.7, feet = [0, 0, 0, 0]) { api.lift = lift; body.position.y = lift; legs.forEach((l, i) => { const f = feet[i] || 0, top = lift + 0.1, sk = l.ski.visible ? 0.3 : 0; l.pad.position.y = f + 0.07 + sk; l.ski.position.y = f;
      l.rod.scale.y = Math.max(0.01, top - f - sk); l.rod.position.y = (top + f + sk) / 2; l.sleeve.position.y = lift - 0.42; }); },
    parts(n) { api.n = n; cabin.visible = n < 4; shell.visible = n >= 4; legs.forEach((l) => { l.g.visible = n >= 1; l.sleeve.visible = n >= 2; l.ski.visible = n >= 8; l.ski.scale.setScalar(1); l.ski.position.x = 0; }); api.pose(n >= 1 ? 1.7 : 0); body.rotation.set(0, 0, 0); body.scale.setScalar(1); body.position.x = 0; root.rotation.set(0, 0, 0); root.scale.setScalar(1); }};
  api.parts(0); return api;
};

/** Penguin, about 1.5 tall, faces +z. */
export const penguin = (parent) => {
  const g = group(parent), b = group(g);
  mesh(ball(0.42, 18, 14), 0x23233a, {parent: b, p: [0, 0.6, 0], s: [1, 1.35, 0.95]}); mesh(ball(0.34, 16, 12), 0xf6f9ff, {parent: b, p: [0, 0.54, 0.17], s: [0.9, 1.25, 0.6], line: 0, shadow: false});
  const head = group(b, {p: [0, 1.25, 0]}); mesh(ball(0.27, 16, 12), 0x23233a, {parent: head});
  for (const s of [1, -1]) { mesh(ball(0.075, 10, 8), 0xffffff, {parent: head, p: [0.1 * s, 0.05, 0.22], line: 0, shadow: false}); mesh(ball(0.035, 8, 6), DK, {parent: head, p: [0.1 * s, 0.05, 0.285], line: 0, shadow: false}); mesh(ball(0.14, 10, 8), 0xff9a2e, {parent: b, p: [0.2 * s, 0.05, 0.16], s: [1, 0.35, 1.5], line: 3}); }
  mesh(new THREE.ConeGeometry(0.09, 0.26, 10), 0xff9a2e, {parent: head, p: [0, -0.04, 0.33], r: [PI / 2, 0, 0], line: 3});
  const wings = [1, -1].map((s) => { const w = group(b, {p: [0.4 * s, 0.95, 0]}); mesh(ball(0.3, 12, 8), 0x23233a, {parent: w, p: [0, -0.3, 0], s: [0.28, 1.15, 0.6], line: 3}); w.userData.s = s; return w; });
  g.userData = {b, head, wings: (a, c = a) => { wings[0].rotation.z = a; wings[1].rotation.z = -c; }};
  return g;
};

/** Tracked tractor with a front bucket, faces +x. */
export const tractor = (parent) => {
  const g = group(parent); for (const z of [0.75, -0.75]) mesh(box(2.7, 0.62, 0.5, 0.28), DK, {parent: g, p: [0, 0.32, z]});
  mesh(box(2.2, 0.7, 1.2, 0.1), 0xe2473c, {parent: g, p: [0.1, 0.95, 0]}); mesh(box(1.05, 0.95, 1.1, 0.14), 0xe2473c, {parent: g, p: [-0.45, 1.72, 0]});
  mesh(box(0.7, 0.55, 1.14, 0.08), 0x9fd6ff, {parent: g, p: [-0.25, 1.8, 0], line: 0}); mesh(cyl(0.07, 0.07, 0.7, 8), DK, {parent: g, p: [0.85, 1.6, 0.35], line: 3});
  const bucket = group(g, {p: [1.5, 0.5, 0]}); mesh(box(0.5, 0.75, 1.7, 0.12), 0xffc93c, {parent: bucket, p: [0.25, 0, 0]}); mesh(box(0.5, 0.1, 0.16, 0.03), STEEL, {parent: bucket, p: [-0.1, 0.1, 0.5], line: 0}); mesh(box(0.5, 0.1, 0.16, 0.03), STEEL, {parent: bucket, p: [-0.1, 0.1, -0.5], line: 0});
  return {root: g, bucket};
};

/** Melt tank: open steel box with a glass front, a glowing heater coil and water. set(k) fills it. */
export const tank = (parent) => {
  const g = group(parent), W = 2.0, Hh = 1.7;
  for (const [x, z, w, d] of [[-W / 2, 0, 0.1, W], [W / 2, 0, 0.1, W], [0, -W / 2, W, 0.1]]) mesh(box(w, Hh, d, 0.03), 0xaab3c8, {parent: g, p: [x, Hh / 2, z]});
  mesh(box(W, 0.12, W, 0.03), 0x7a7f96, {parent: g, p: [0, 0.06, 0]}); mesh(box(W, Hh, 0.06, 0.02), 0xd6ecff, {parent: g, p: [0, Hh / 2, W / 2], opacity: 0.22});
  const coil = mesh(ringGeo(0.55, 0.07, 32), 0xff5a36, {parent: g, p: [0, 0.3, 0], r: [PI / 2, 0, 0], line: 0, shadow: false, mat: toon(0xff5a36, {glow: 1}).clone()});
  const water = mesh(box(W - 0.14, 1, W - 0.14, 0.02), 0x4fb3ff, {parent: g, opacity: 0.7});
  g.userData = {coil, set: (k, t = 0) => { water.visible = k > 0.01; water.scale.y = Math.max(0.01, k * 1.3); water.position.y = 0.13 + k * 0.65; coil.material.emissiveIntensity = 0.8 + 0.5 * Math.sin(t * 9); }};
  g.userData.set(0); return g;
};

/** Flames: a flickering clump about 1.6 tall. set(t, k). */
export const fire = (parent) => {
  const g = group(parent), C = [0xff5a36, 0xff9a2e, 0xffe066];
  const fs = [...Array(7)].map((_, i) => mesh(new THREE.ConeGeometry(0.34, 1.2, 10), C[i % 3], {parent: g, line: 3, shadow: false, mat: toon(C[i % 3], {glow: 0.9}).clone(), p: [(rnd(i) - 0.5) * 1.5, 0.5, (rnd(i + 5) - 0.5) * 1.0]}));
  g.userData.set = (t, k = 1) => { g.visible = k > 0.02; fs.forEach((f, i) => { const s = k * (0.7 + 0.45 * Math.sin(t * (9 + i * 1.7) + i)); f.scale.set(s, s * (1 + 0.3 * Math.sin(t * 13 + i * 2)), s); f.position.y = 0.6 * s; f.rotation.z = 0.25 * Math.sin(t * 7 + i); }); };
  return g;
};

/** Side-on slice of an ice shelf: land on the left, sea on the right, floating ice between. set(slide, crack). */
export const shelf = (parent) => {
  const g = group(parent);
  mesh(box(90, 5, 7, 0.02), 0x2f7fc4, {parent: g, p: [0, -2.7, -1.1], line: 0, shadow: false}); mesh(box(90, 0.1, 7, 0.02), 0x6fc0f5, {parent: g, p: [0, -0.2, -1.1], line: 0, shadow: false});
  mesh(box(90, 1.2, 7.2, 0.02), 0x1d4f86, {parent: g, p: [0, -5.6, -1.0], line: 0, shadow: false});
  const land = group(g, {p: [-17, 0, 0]}); mesh(box(16, 6.6, 6.4, 0.3), 0x8a8fa3, {parent: land, p: [0, -2.2, 0.2]}); mesh(box(16.2, 0.9, 6.6, 0.4), SNOW, {parent: land, p: [0, 1.3, 0.2], line: 3});
  const A = group(g), B = group(g); mesh(box(30, 1.8, 5, 0.12), SNOW, {parent: A, p: [-12, -0.3, 0]}); mesh(box(5.4, 1.8, 5, 0.12), SNOW, {parent: B, p: [0, -0.3, 0]});
  mesh(box(30, 0.5, 5.02, 0.1), 0xbfe0fb, {parent: A, p: [-12, -0.95, 0], line: 0, shadow: false}); mesh(box(5.4, 0.5, 5.02, 0.1), 0xbfe0fb, {parent: B, p: [0, -0.95, 0], line: 0, shadow: false});
  g.userData = {A, B, land, set: (slide = 0, crack = 0) => { A.position.x = slide; B.position.set(5.75 + slide + crack * 3.2, -0.12 * clamp(crack), 0); B.rotation.z = -0.05 * clamp(crack); }};
  g.userData.set(); return g;
};

/** Tiny whole station for the slice view, about 4.4 long, feet at y 0. */
export const mini = (parent) => {
  const g = group(parent); [0x2f7fd6, 0x2f7fd6, 0xe2473c, 0x2f7fd6].forEach((c, i) => { const r = i === 2 ? 1.25 : 1, x = (i - 1.5) * 1.12; mesh(box(0.9 * r, 0.5 * r, 0.7, 0.16), c, {parent: g, p: [x, 0.42 + 0.25 * r, 0], line: 3});
    for (const s of [1, -1]) mesh(cyl(0.035, 0.035, 0.44, 6), DK, {parent: g, p: [x + 0.28 * s, 0.22, 0.2], line: 0}); if (i) mesh(box(0.3, 0.14, 0.2, 0.03), STEEL, {parent: g, p: [x - 0.56, 0.62, 0], line: 0}); });
  return g;
};

/** Wall sandwich for the insulation close-up: outer skin, thick foam, inner skin. Cold side is -x. */
export const wall = (parent) => {
  const g = group(parent); mesh(box(0.22, 3.4, 3, 0.04), 0x2f7fd6, {parent: g, p: [-0.75, 1.7, 0]}); const foam = mesh(box(1.25, 3.3, 2.9, 0.04), 0xffe08a, {parent: g, p: [0, 1.7, 0]}); mesh(box(0.2, 3.4, 3, 0.04), 0xf4f6fb, {parent: g, p: [0.74, 1.7, 0]});
  for (let i = 0; i < 16; i++) mesh(ball(0.09, 8, 6), 0xf5c85a, {parent: g, p: [(rnd(i) - 0.5) * 0.9, 0.4 + rnd(i + 4) * 2.7, 1.46], line: 0, shadow: false});
  g.userData = {foam}; return g;
};
