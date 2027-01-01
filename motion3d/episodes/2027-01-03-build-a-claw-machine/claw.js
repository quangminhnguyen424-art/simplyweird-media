// Claw machine that grows a part per round. Front faces +z. Glass box y 0.95..2.25, gantry at the top.
import {THREE, clamp, lerp, mesh, group, box, cyl, ball, ringGeo} from '../../lib/core.js';
export const FLOOR = 0.97, TOPY = 2.2, HX = 0.56, HZ = 0.46, CH = [-0.36, 0.26]; // chute hole x,z
export const bear = (parent, col = 0xb0703a, s = 1) => {
  const g = group(parent, {s}); const c2 = 0xe8c49a;
  mesh(ball(0.15, 20, 14), col, {parent: g, p: [0, 0.15, 0], s: [1, 1.05, 0.9]});
  mesh(ball(0.055, 12, 8), c2, {parent: g, p: [0, 0.14, 0.12], s: [1, 1.2, 0.5], line: 0});
  const hd = group(g, {p: [0, 0.36, 0]}); mesh(ball(0.12, 20, 14), col, {parent: hd});
  for (const x of [-0.085, 0.085]) { mesh(ball(0.045, 12, 8), col, {parent: hd, p: [x, 0.095, 0]}); mesh(ball(0.016, 8, 6), 0x1b1830, {parent: hd, p: [x * 0.5, 0.02, 0.11], line: 0}); }
  mesh(ball(0.045, 12, 8), c2, {parent: hd, p: [0, -0.03, 0.1], s: [1, 0.8, 0.7], line: 0}); mesh(ball(0.014, 8, 6), 0x1b1830, {parent: hd, p: [0, -0.015, 0.14], line: 0});
  for (const x of [-0.13, 0.13]) mesh(ball(0.05, 10, 8), col, {parent: g, p: [x, 0.2, 0.04]});
  for (const x of [-0.07, 0.07]) mesh(ball(0.055, 10, 8), col, {parent: g, p: [x, 0.03, 0.06]});
  return g;
};
/** Salad tongs hanging from a ring at y 0, arms down to y -0.57. */
export const makeTongs = (parent) => { const g = group(parent); const tarm = [-1, 1].map((s) => { const a = group(g); mesh(box(0.035, 0.5, 0.07, 0.01), 0xd8d0c0, {parent: a, p: [0, -0.25, 0]}); mesh(box(0.09, 0.11, 0.1, 0.03), 0x35c26b, {parent: a, p: [s * -0.025, -0.52, 0]}); return {a, s}; });
  mesh(ringGeo(0.05, 0.015, 16), 0xc0c8d8, {parent: g, p: [0, 0.01, 0]});
  return {g, open: (k) => tarm.forEach(({a, s}) => (a.rotation.z = s * lerp(0.05, 0.42, k)))}; };
export const makeClaw = (parent) => {
  const PI = Math.PI, root = group(parent);
  // base cabinet (1)
  const base = group(root);
  const baseBody = mesh(box(1.3, 0.95, 1.1, 0.06), 0xe8433f, {parent: base, p: [0, 0.475, 0]}); baseBody.material = baseBody.material.clone();
  mesh(box(1.34, 0.06, 1.14, 0.02), 0xffd23f, {parent: base, p: [0, 0.95, 0], line: 3});
  const door = mesh(box(0.36, 0.3, 0.03, 0.03), 0x1b1830, {parent: base, p: [CH[0], 0.3, 0.552], line: 0});
  const flap = mesh(box(0.34, 0.14, 0.02, 0.01), 0x8f8ab0, {parent: base, p: [CH[0], 0.38, 0.565], line: 0});
  const slot = group(base, {p: [0.38, 0.55, 0.552]}); mesh(box(0.16, 0.22, 0.03, 0.02), 0xc0c8d8, {parent: slot}); mesh(box(0.025, 0.1, 0.02), 0x1b1830, {parent: slot, p: [0, 0.03, 0.02], line: 0});
  const stick = group(root, {p: [0.3, 0.98, 0.5]}); mesh(cyl(0.07, 0.08, 0.04), 0x1b1830, {parent: stick}); const shaft = group(stick); mesh(cyl(0.018, 0.018, 0.2), 0xc0c8d8, {parent: shaft, p: [0, 0.1, 0]}); mesh(ball(0.06, 16, 10), 0xd8574a, {parent: shaft, p: [0, 0.22, 0]});
  const btn = mesh(cyl(0.05, 0.05, 0.04), 0x35c26b, {parent: root, p: [0.05, 0.99, 0.5]});
  // glass box + frame (1)
  const glass = group(root);
  for (const [x, z] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) mesh(box(0.06, 1.33, 0.06, 0.02), 0xffd23f, {parent: glass, p: [x * 0.62, 1.6, z * 0.52]});
  const panes = [[0, 1.6, 0.52, 1.24, 0], [0, 1.6, -0.52, 1.24, 0], [0.62, 1.6, 0, 1.04, PI / 2], [-0.62, 1.6, 0, 1.04, PI / 2]].map(([x, y, z, w, r]) => mesh(new THREE.PlaneGeometry(w, 1.28), 0xbfe8ff, {parent: glass, p: [x, y, z], r: [0, r, 0], opacity: 0.16}));
  const hood = mesh(box(1.34, 0.28, 1.14, 0.06), 0xe8433f, {parent: glass, p: [0, 2.4, 0]});
  const marq = mesh(box(1.0, 0.16, 0.02, 0.02), 0xfff0c0, {parent: glass, p: [0, 2.4, 0.575], glow: 0.6, line: 0});
  const floor = mesh(box(1.22, 0.02, 1.02, 0.005), 0xf6d9a8, {parent: glass, p: [0, FLOOR - 0.01, 0], line: 0});
  // chute hole + walls (4)
  const chute = group(root); mesh(box(0.34, 0.025, 0.34, 0.005), 0x1b1830, {parent: chute, p: [CH[0], FLOOR + 0.002, CH[1]], line: 0});
  for (const [dx, dz, w, d] of [[0.18, 0, 0.02, 0.36], [-0.18, 0, 0.02, 0.36], [0, 0.18, 0.36, 0.02], [0, -0.18, 0.36, 0.02]]) mesh(box(w, 0.14, d, 0.005), 0xbfe8ff, {parent: chute, p: [CH[0] + dx, FLOOR + 0.07, CH[1] + dz], opacity: 0.35});
  // chute tube inside the base (seen in cutaway) + sensor light beam (4)
  const tubeG = group(root); const tb = mesh(box(0.32, 0.62, 0.32, 0.03), 0x4a4668, {parent: tubeG, p: [CH[0], 0.62, CH[1] + 0.02], opacity: 0.55});
  const sens = group(root, {p: [CH[0], 0.7, CH[1] + 0.02]}); for (const x of [-0.19, 0.19]) mesh(box(0.05, 0.08, 0.08, 0.01), 0x2b2940, {parent: sens, p: [x, 0, 0]});
  const beam = mesh(cyl(0.022, 0.022, 0.38, 10), 0xff3030, {parent: sens, r: [0, 0, PI / 2], glow: 1, line: 0}); beam.material = beam.material.clone();
  // rails + bridge + carriage (1)
  const rails = group(root); for (const x of [-HX, HX]) mesh(box(0.05, 0.05, 1.0, 0.01), 0x8b93a7, {parent: rails, p: [x, TOPY, 0]});
  const bridge = group(root, {p: [0, TOPY - 0.04, 0]}); mesh(box(1.16, 0.05, 0.07, 0.01), 0xc0c8d8, {parent: bridge});
  const cart = group(bridge); mesh(box(0.14, 0.09, 0.12, 0.02), 0x3a3f5c, {parent: cart, p: [0, -0.05, 0]});
  const str = mesh(cyl(0.007, 0.007, 1, 6), 0xfaf3e4, {parent: root, line: 0}); str.material = str.material.clone();
  // claw head: tongs (0) or coil + 3 fingers (2)
  const head = group(root);
  const TG = makeTongs(head), tongs = TG.g;
  const clawG = group(head);
  const coil = mesh(cyl(0.1, 0.1, 0.16, 24), 0xc87a3a, {parent: clawG, p: [0, -0.08, 0]}); coil.material = coil.material.clone();
  mesh(cyl(0.11, 0.11, 0.025, 24), 0x3a3f5c, {parent: clawG, p: [0, 0.005, 0]}); mesh(cyl(0.11, 0.11, 0.025, 24), 0x3a3f5c, {parent: clawG, p: [0, -0.165, 0]});
  const rod = mesh(cyl(0.028, 0.028, 0.24, 12), 0xc0c8d8, {parent: clawG, p: [0, -0.2, 0]});
  const hub = mesh(cyl(0.06, 0.05, 0.05, 16), 0x3a3f5c, {parent: clawG, p: [0, -0.2, 0]});
  const fingers = [0, 1, 2].map((i) => { const a = (i / 3) * PI * 2; const h = group(clawG, {p: [Math.sin(a) * 0.06, -0.2, Math.cos(a) * 0.06], r: [0, a, 0]}); const f = group(h); mesh(box(0.035, 0.26, 0.03, 0.01), 0xc0c8d8, {parent: f, p: [0, -0.13, 0.04], r: [0.3, 0, 0]}); mesh(box(0.035, 0.14, 0.03, 0.01), 0xc0c8d8, {parent: f, p: [0, -0.3, 0.05], r: [-0.45, 0, 0]}); return f; });
  // timer display on the hood (3)
  const timer = group(root, {p: [0.42, 2.4, 0.58]}); mesh(box(0.3, 0.17, 0.03, 0.02), 0x1b1830, {parent: timer}); const tfc = mesh(new THREE.PlaneGeometry(0.26, 0.13), 0x3a0c0c, {parent: timer, p: [0, 0, 0.017], line: 0});
  // payout board behind a service door on the back (5)
  const board = group(root, {p: [0.2, 0.5, -0.56]}); mesh(box(0.55, 0.38, 0.03, 0.01), 0x2f7a4a, {parent: board}); for (let i = 0; i < 5; i++) mesh(box(0.06, 0.04, 0.02, 0.005), 0x1b1830, {parent: board, p: [-0.2 + i * 0.08, 0.12, -0.02], line: 0});
  const knob = group(board, {p: [0.12, -0.05, -0.03]}); mesh(cyl(0.07, 0.07, 0.05, 20), 0xffd23f, {parent: knob, r: [PI / 2, 0, 0]}); mesh(box(0.015, 0.06, 0.02, 0.005), 0xd8574a, {parent: knob, p: [0, 0.03, -0.03], line: 0});
  let gx = 0, gz = 0, hy = 1.8;
  const K = {root, base, glass, chute, tubeG, sens, beam, rails, bridge, cart, str, head, tongs, clawG, coil, rod, fingers, timer, tfc, board, knob, stick, shaft, btn, door, flap, slot, panes, baseBody,
    parts(n) { glass.visible = n >= 1; base.visible = n >= 1; stick.visible = btn.visible = n >= 1; rails.visible = bridge.visible = n >= 1; tongs.visible = n < 2; clawG.visible = n >= 2; timer.visible = n >= 3; chute.visible = n >= 1; tubeG.visible = sens.visible = false; board.visible = n >= 5; K.cut(false); },
    cut(on) { const m = baseBody.material; m.transparent = on; m.opacity = on ? 0.1 : 1; m.depthWrite = !on; m.needsUpdate = true; baseBody.children.forEach((e) => (e.visible = !on)); door.visible = flap.visible = slot.visible = !on; tubeG.visible = sens.visible = on; },
    /** gantry position: x along the bridge, z along the rails, claw head height */
    at(x, z, y) { gx = x; gz = z; hy = y; bridge.position.z = z; cart.position.x = x; head.position.set(x, y, z); const top = TOPY - 0.1; str.visible = true; str.position.set(x, (top + y) / 2, z); str.scale.set(1, Math.max(0.01, top - y), 1); },
    /** hang from a world-ish point (no gantry): string from (x,top,z) */
    hang(x, top, z, y) { head.position.set(x, y, z); str.visible = true; str.position.set(x, (top + y) / 2, z); str.scale.set(1, Math.max(0.01, top - y), 1); },
    open(k) { TG.open(k); fingers.forEach((f) => (f.rotation.x = lerp(-0.05, 0.75, k))); rod.position.y = lerp(-0.13, -0.2, k); },
    power(k) { coil.material.emissive?.setRGB(1.0 * k, 0.5 * k, 0.1 * k); },
    get pos() { return {gx, gz, hy}; }};
  K.parts(7); K.at(0, 0, 1.8); K.open(1); return K;
};
