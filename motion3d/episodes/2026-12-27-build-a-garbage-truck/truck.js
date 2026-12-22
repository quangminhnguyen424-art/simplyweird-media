// The ONE garbage truck. Gains parts and keeps them. Cab at +x, tailgate at -x, curb side +z.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, toon, clamp, lerp, rnd} from '../../lib/core.js';
import {truckBase, DARK, STEEL} from '../../lib/truckbase.js';
export const ORANGE = 0xff8a3d, CREAM = 0xf7f3ea, GREEN = 0x3fae7a, YELL = 0xffc53a;
export const FLOOR = 1.22, X0 = -3.15, X1 = 1.72, TOP = 3.55, HW = 0.98;   // body: back, front, roof, half width
const BAGC = [0x3b3a52, 0x4a4868, 0xf4f1ea, 0x5f8f5a, 0x2f3047];

/** One lumpy piece of trash, about 0.5 across. */
export const junk = (parent, i, o = {}) => {
  const g = group(parent), k = i % 8, ln = o.line ?? 3;
  if (k === 2 || k === 6) { mesh(box(0.5, 0.36, 0.42, 0.03), 0xd39b5f, {parent: g, line: ln}); mesh(box(0.1, 0.37, 0.43, 0.02), 0xf0d3a0, {parent: g, line: 0}); }
  else if (k === 4) { mesh(cyl(0.13, 0.13, 0.4, 16), 0xe2574c, {parent: g, line: ln}); mesh(cyl(0.135, 0.135, 0.12, 16), 0xffffff, {parent: g, line: 0}); }
  else if (k === 7) { mesh(box(0.3, 0.52, 0.3, 0.05), 0x57b8e8, {parent: g, line: ln}); mesh(cyl(0.08, 0.08, 0.14, 12), 0xffffff, {parent: g, p: [0, 0.32, 0], line: ln}); }
  else { const c = BAGC[(i * 3) % 5]; mesh(ball(0.3, 14, 10), c, {parent: g, s: [1.05, 0.9, 1], line: ln}); mesh(new THREE.ConeGeometry(0.1, 0.18, 8), c, {parent: g, p: [0, 0.32, 0], r: [Math.PI, 0, 0], line: ln}); }
  return g;
};
/** Wheeled cart; lid opens. Origin at the ground, front (lid opening) toward -z. */
export const cart = (parent, col = GREEN, p = [0, 0, 0]) => {
  const g = group(parent, {p}); const b = mesh(new THREE.CylinderGeometry(0.46, 0.36, 1.15, 4, 1), col, {parent: g, p: [0, 0.68, 0], r: [0, Math.PI / 4, 0]}); void b;
  mesh(box(0.72, 0.1, 0.72, 0.03), col, {parent: g, p: [0, 1.24, 0], line: 4}); for (const s of [-1, 1]) mesh(cyl(0.13, 0.13, 0.1, 18), 0x2b2940, {parent: g, p: [s * 0.32, 0.13, 0.26], r: [0, 0, Math.PI / 2], line: 3});
  const lid = group(g, {p: [0, 1.3, 0.34]}); mesh(box(0.76, 0.09, 0.78, 0.04), DARK, {parent: lid, p: [0, 0.03, -0.36], line: 4}); mesh(cyl(0.04, 0.04, 0.6, 10), DARK, {parent: g, p: [0, 1.2, 0.44], r: [0, 0, Math.PI / 2], line: 3});
  g.userData.lid = lid; return g;
};

export const makeTruck = (scene) => {
  const B = truckBase(scene, ORANGE), {root, body} = B;
  mesh(cyl(0.08, 0.08, 1.9), STEEL, {parent: body, p: [1.86, 2.1, -0.82], line: 4});
  const len = X1 - X0, mid = (X0 + X1) / 2;
  /* 0 the open dump bed */
  const bed = group(body), low = 1.15;
  mesh(box(len, 0.14, 2.0, 0.04), YELL, {parent: bed, p: [mid, FLOOR, 0]}); mesh(box(len, low, 0.12, 0.04), YELL, {parent: bed, p: [mid, FLOOR + low / 2, -HW]});
  const side = group(bed); mesh(box(len, low, 0.12, 0.04), YELL, {parent: side, p: [mid, FLOOR + low / 2, HW]}); for (let i = 0; i < 5; i++) mesh(box(0.14, low, 0.12, 0.03), 0xe5a51f, {parent: side, p: [X0 + 0.4 + i * 1.02, FLOOR + low / 2, HW + 0.1], line: 4});
  mesh(box(0.12, low, 1.9, 0.04), YELL, {parent: bed, p: [X1, FLOOR + low / 2, 0]}); const bedBack = mesh(box(0.12, low, 1.9, 0.04), YELL, {parent: bed, p: [X0, FLOOR + low / 2, 0]});
  /* 1 packer: steel wall + telescopic piston, anchored to the front */
  const blade = group(body), BH = 1.95;
  mesh(box(0.16, BH, 1.8, 0.04), STEEL, {parent: blade, p: [0, FLOOR + 0.1 + BH / 2, 0]}); for (const y of [0.35, 1.0, 1.65]) mesh(box(0.1, 0.14, 1.7, 0.02), 0x8d97ad, {parent: blade, p: [0.1, FLOOR + 0.1 + y, 0], line: 3}); mesh(box(0.05, BH - 0.1, 0.16, 0.02), YELL, {parent: blade, p: [-0.09, FLOOR + 0.1 + BH / 2, 0.8], line: 0});
  const rods = [[0.2, 0xffc53a], [0.15, 0xdfe5f0], [0.1, 0xf4f7fc]].map(([r, c]) => mesh(cyl(r, r, 1, 22), c, {parent: body, r: [0, 0, Math.PI / 2], line: 4}));
  const mount = mesh(box(0.2, 0.7, 0.7, 0.05), DARK, {parent: body, p: [X1 - 0.02, FLOOR + 0.95, 0]});
  /* 2 closed steel body: roof, two walls, front, tailgate. The near wall can be removed to look inside. */
  const shell = group(body), wallShape = () => box(len - 1.15, TOP - FLOOR, 0.12, 0.05), wx = mid - 0.575;
  mesh(box(len, 0.16, 2.06, 0.04), 0xd9d3c4, {parent: shell, p: [mid, FLOOR, 0]}); mesh(wallShape(), 0xcfc9ba, {parent: shell, p: [wx, (FLOOR + TOP) / 2, -HW - 0.02]});
  const roof = mesh(box(len - 1.15, 0.14, 2.1, 0.06), CREAM, {parent: shell, p: [wx, TOP, 0]});
  const near = group(shell); mesh(wallShape(), CREAM, {parent: near, p: [wx, (FLOOR + TOP) / 2, HW + 0.02]}); mesh(box(len - 1.15, 0.34, 0.05, 0.02), ORANGE, {parent: near, p: [wx, FLOOR + 0.6, HW + 0.08], line: 3}); for (let i = 0; i < 4; i++) mesh(box(0.12, TOP - FLOOR - 0.1, 0.1, 0.03), 0xe4decf, {parent: near, p: [X0 + 0.45 + i * 0.95, (FLOOR + TOP) / 2, HW + 0.1], line: 4});
  // hopper: shorter walls at the front, open on top
  const hopH = 1.75, hx = X1 - 0.575; mesh(box(1.15, hopH, 0.12, 0.04), 0xcfc9ba, {parent: shell, p: [hx, FLOOR + hopH / 2, -HW - 0.02]}); const nearHop = mesh(box(1.15, hopH - 0.35, 0.12, 0.04), ORANGE, {parent: shell, p: [hx, FLOOR + (hopH - 0.35) / 2, HW + 0.02]}); mesh(box(0.12, hopH + 0.35, 2.0, 0.04), CREAM, {parent: shell, p: [X1, FLOOR + (hopH + 0.35) / 2, 0]});
  const gate = group(shell, {p: [X0 - 0.05, TOP, 0]}); mesh(extrude(poly([[0, 0.02], [0, -2.35], [-0.35, -2.2], [-0.5, -0.9], [-0.28, 0]]), 1.96, 0.03), ORANGE, {parent: gate, p: [0, 0, -0.98]}); for (const z of [-0.6, 0.6]) mesh(box(0.06, 0.2, 0.3, 0.03), 0xff4b4b, {parent: gate, p: [-0.45, -1.75, z], glow: 0.7, line: 3});
  /* 3 seal + tank */
  const seal = group(gate); for (const z of [-0.98, 0.98]) mesh(box(0.14, 2.3, 0.1, 0.04), 0x23b5a5, {parent: seal, p: [0.02, -1.15, z], line: 3, glow: 0.25}); mesh(box(0.14, 0.14, 2.0, 0.04), 0x23b5a5, {parent: seal, p: [0.02, -2.32, 0], line: 3, glow: 0.25});
  const sump = group(body, {p: [0.55, 0.78, 0.75]}); mesh(box(1.5, 0.46, 0.62, 0.1), 0x23b5a5, {parent: sump}); mesh(cyl(0.07, 0.07, 0.26, 12), DARK, {parent: sump, p: [0.4, 0.3, 0], line: 3}); const juice = mesh(box(1.1, 0.26, 0.03, 0.02), 0x9bb53c, {parent: sump, p: [0, -0.02, 0.32], line: 3, glow: 0.3});
  /* 4 side loader arm: mast on the hopper, slides out in z, grabs, lifts and tips toward -z */
  const arm = group(body, {p: [hx, 0, HW]}), rail = mesh(box(0.34, 2.6, 0.2, 0.05), DARK, {parent: arm, p: [0, FLOOR + 0.85, 0.16]}); void rail;
  const boom = mesh(box(0.22, 0.22, 1, 0.05), YELL, {parent: arm}), hand = group(arm); mesh(box(0.5, 0.3, 0.16, 0.05), YELL, {parent: hand});
  const claws = [-1, 1].map((s) => { const c = group(hand, {p: [s * 0.24, 0, 0.05]}); mesh(box(0.12, 0.2, 0.7, 0.05), YELL, {parent: c, p: [s * 0.22, 0, 0.4]}); mesh(box(0.3, 0.2, 0.12, 0.04), YELL, {parent: c, p: [s * 0.1, 0, 0.76]}); return c; });
  /* 5 hydraulic hybrid: two pressure tanks along the frame */
  const hyb = group(body, {p: [-1.55, 1.0, 0]}); void hyb; const accu = group(body, {p: [1.93, 0, 0]}), tanks = [-0.42, 0.42].map((z) => { const g = group(accu, {p: [0, 0, z]}); mesh(cyl(0.2, 0.2, 1.5, 24), 0x4d8df0, {parent: g, p: [0, 2.15, 0]}); mesh(ball(0.2, 20, 12), 0x4d8df0, {parent: g, p: [0, 2.9, 0], line: 4}); for (const y of [1.7, 2.5]) mesh(ringGeo(0.21, 0.035, 24), 0xffffff, {parent: g, p: [0, y, 0], r: [Math.PI / 2, 0, 0], line: 0}); return g; });
  /* the load */
  const load = group(body), N = 96, items = [...Array(N)].map((_, i) => { const g = junk(load, i); g.userData = {u: (i + rnd(i)) / N, v: rnd(i * 3 + 1), w: rnd(i * 5 + 2)}; return g; });

  const api = {
    ...B, bed, side, bedBack, blade, shell, near, nearHop, roof, gate, seal, sump, juice, arm, hand, claws, boom, accu, tanks, load, items, mount, rods,
    /** n: 0 dump bed, 1 + packer, 2 closed body, 3 + seal and tank, 4 + arm, 5 + pressure tanks. open = near wall off */
    parts(n, open = false) {
      root.visible = true; for (const g of [root, body]) { g.position.set(0, 0, 0); g.rotation.set(0, 0, 0); g.scale.setScalar(1); }
      bed.visible = n < 2; side.visible = !open; bedBack.visible = true; shell.visible = n >= 2; near.visible = !open; nearHop.visible = !open; shell.scale.setScalar(1); shell.position.set(0, 0, 0); roof.visible = true; roof.position.y = TOP; gate.rotation.z = 0; gate.visible = true;
      blade.visible = mount.visible = n >= 1; rods.forEach((r) => (r.visible = n >= 1)); seal.visible = sump.visible = n >= 3; sump.scale.setScalar(1); juice.scale.set(1, 1, 1); arm.visible = n >= 4; accu.visible = n >= 5; accu.scale.setScalar(1); api.push(X1 - 0.35); api.reach(0, 0, 0); api.trash(0); B.cab.visible = true; B.wheels.forEach((w) => (w.visible = true));
    },
    /** packer wall at x */
    push(x) { blade.position.x = x; const a = X1 - 0.1, b = x + 0.1, L = Math.max(0.05, a - b); rods.forEach((r, i) => { const seg = Math.min(L, 0.9 + (i > 0 ? (L - 0.9) * i / 2 : 0)); r.scale.y = Math.max(0.05, seg); r.position.set(a - seg / 2, FLOOR + 0.95, 0); }); },
    /** fill: n = share of the pieces shown, between xa (back) and xb (front), piled h high; sq = squash 0..1 (flatter, packed along x) */
    trash(n, xa = X0 + 0.25, xb = X1 - 0.6, h = 1.1, o = {}) {
      const {sq = 0, jig = 0, t = 0, heap = 0} = o; items.forEach((g, i) => { const {u, v, w} = g.userData, on = (i * 37 % N) / N < n; g.visible = on; if (!on) return; const x = lerp(xa, xb, u), dome = heap * Math.sin(Math.PI * u) * v; g.position.set(x + jig * Math.sin(t * 31 + i), FLOOR + 0.3 + v * Math.max(0, h - 0.35) + dome + jig * Math.abs(Math.sin(t * 27 + i * 2)), (w - 0.5) * 1.4); g.rotation.set(i, i * 2.1, i * 0.7); g.scale.set(1.12, 1.12, 1.12); g.scale.multiplyScalar(lerp(1, 0.86, sq)); });
    },
    /** arm: out = metres past the side, up 0..1 = lift height, tip 0..1 = turned over the hopper; grip 0..1 */
    reach(out, up, tip, grip = 0) { const y = lerp(0.85, 2.95, up), z = lerp(0.35 + out, 0.4, tip); hand.position.set(0, y, z); hand.rotation.x = -tip * 2.25; boom.position.set(0, y, z / 2); boom.scale.z = Math.max(0.2, z); claws.forEach((c, i) => (c.rotation.y = (i ? 1 : -1) * lerp(0.55, 0.0, grip))); },
  };
  api.parts(0); return api;
};
