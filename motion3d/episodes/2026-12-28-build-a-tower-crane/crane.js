// The ONE crane of the video. Long arm points to +x when yaw = 0. Gains parts and keeps them.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, toon} from '../../lib/core.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

export const H = 1.15, HALF = 0.42, JIB = 8, YEL = 0xffc53a, DARK = 0x343150, CONC = 0xb4bbc9, RED = 0xe2574c, STEEL = 0xb9c2d3;
const V = (a) => new THREE.Vector3(...a), UP = new THREE.Vector3(0, 1, 0);
export const strut = (a, b, w = 0.09) => { const A = V(a), B = V(b), d = B.clone().sub(A), g = new THREE.BoxGeometry(w, d.length(), w); g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(UP, d.clone().normalize())); const m = A.add(B).multiplyScalar(0.5); return g.translate(m.x, m.y, m.z); };
export const lattice = (parts) => mergeGeometries(parts.map((p) => strut(...p)));
/** One square tower piece, base at y = 0. */
export const sectionGeo = (h = H, r = HALF, w = 0.12, wd = 0.075) => {
  const p = [], c = [[-r, -r], [r, -r], [r, r], [-r, r]];
  c.forEach(([x, z], i) => { const [u, v] = c[(i + 1) % 4]; p.push([[x, 0, z], [x, h, z], w], [[x, h - 0.04, z], [u, h - 0.04, v], wd], [[x, 0.04, z], [u, 0.04, v], wd], i % 2 ? [[x, 0, z], [u, h, v], wd] : [[u, 0, v], [x, h, z], wd]); });
  return lattice(p);
};
/** Triangular arm along +x from x0 to x1. */
const armGeo = (x0, x1, n, r = 0.3, h = 0.62) => {
  const p = [[[x0, 0, r], [x1, 0, r], 0.1], [[x0, 0, -r], [x1, 0, -r], 0.1], [[x0, h, 0], [x1 - 0.3, h, 0], 0.1]], d = (x1 - x0) / n;
  for (let i = 0; i < n; i++) { const a = x0 + i * d, m = a + d / 2, b = a + d; for (const s of [r, -r]) p.push([[a, 0, s], [m, h, 0], 0.06], [[m, h, 0], [b, 0, s], 0.06]); p.push([[a, 0, r], [a, 0, -r], 0.06]); }
  p.push([[x1, 0, r], [x1, 0, -r], 0.1]);
  return lattice(p);
};
export const makeCrane = (scene, col = YEL) => {
  const T = group(scene), secG = sectionGeo(), secs = [...Array(16)].map(() => mesh(secG, col, {parent: T, line: 3}));
  const foot = group(T); mesh(box(3.6, 0.7, 3.6, 0.05), CONC, {parent: foot, p: [0, -0.35, 0]}); mesh(box(1.5, 0.1, 1.5, 0.03), DARK, {parent: foot, p: [0, 0.04, 0], line: 4});
  for (const x of [-0.6, 0.6]) for (const z of [-0.6, 0.6]) mesh(cyl(0.09, 0.09, 0.26, 8), STEEL, {parent: foot, p: [x, 0.16, z], line: 3});
  const top = group(T), ring = group(top);
  { const s = new THREE.Shape(); for (let i = 0; i < 72; i++) { const a = (i / 72) * Math.PI * 2, r = i % 4 < 2 ? 0.86 : 0.74; s[i ? 'lineTo' : 'moveTo'](Math.cos(a) * r, Math.sin(a) * r); } s.closePath(); mesh(extrude(s, 0.16, 0.015), STEEL, {parent: ring, r: [-Math.PI / 2, 0, 0], p: [0, 0.02, 0], line: 4}); }
  const pinion = group(ring, {p: [1.0, 0.1, 0]});
  const slew = group(top, {p: [0, 0.22, 0]});
  const table = mesh(cyl(0.7, 0.7, 0.2, 32), DARK, {parent: slew, p: [0, 0.1, 0], line: 4});
  const pin = group(slew, {p: [0.98, -0.1, 0]}); mesh(cyl(0.17, 0.17, 0.24, 10), RED, {parent: pin, line: 3}); mesh(box(0.34, 0.4, 0.34, 0.05), RED, {parent: slew, p: [0.88, 0.24, 0], line: 3});
  const head = group(slew, {p: [0, 0.2, 0]});
  mesh(lattice([[[-0.42, 0, 0.36], [0, 2.7, 0], 0.13], [[-0.42, 0, -0.36], [0, 2.7, 0], 0.13], [[0.42, 0, 0.36], [0, 2.7, 0], 0.13], [[0.42, 0, -0.36], [0, 2.7, 0], 0.13], [[-0.3, 0.8, 0.26], [0.3, 0.8, 0.26], 0.08], [[-0.3, 0.8, -0.26], [0.3, 0.8, -0.26], 0.08], [[-0.18, 1.6, 0], [0.18, 1.6, 0], 0.1]]), col, {parent: head, line: 3});
  const jib = group(slew, {p: [0, 0.36, 0]}); mesh(armGeo(0.45, JIB, 9), col, {parent: jib, line: 3}); mesh(lattice([[[0, 2.5, 0], [5.6, 0.62, 0], 0.05], [[0, 2.5, 0], [2.7, 0.62, 0], 0.05]]), DARK, {parent: jib, line: 0});
  const tip = mesh(ball(0.12, 12, 8), 0xff4b4b, {parent: jib, p: [JIB + 0.05, 0.1, 0], glow: 0.9, line: 3});
  const back = group(slew, {p: [0, 0.36, 0]}); mesh(armGeo(0.45, 3.5, 4, 0.36, 0.3), col, {parent: back, r: [0, Math.PI, 0], line: 3}); mesh(lattice([[[0, 2.5, 0], [-3.2, 0.3, 0], 0.05]]), DARK, {parent: back, line: 0}); mesh(box(0.8, 0.5, 0.6, 0.06), RED, {parent: back, p: [-1.5, 0.55, 0], line: 4});
  const slabs = [0, 1, 2, 3].map((i) => { const g = group(back, {p: [-3.35 + i * 0.36, -0.15, 0]}); mesh(box(0.3, 1.5, 1.05, 0.04), CONC, {parent: g, p: [0, -0.25, 0], line: 4}); return g; });
  const cab = group(slew, {p: [0.75, 0.1, 0.78]}); mesh(box(0.95, 0.95, 0.75, 0.08), 0xf7f3ea, {parent: cab}); mesh(box(0.06, 0.6, 0.6, 0.03), 0x9fdcff, {parent: cab, p: [0.48, 0.08, 0], line: 3, glow: 0.3}); mesh(box(0.6, 0.52, 0.06, 0.03), 0x9fdcff, {parent: cab, p: [0.08, 0.12, 0.38], line: 3, glow: 0.3});
  const cart = group(jib), cartB = group(cart); mesh(box(0.72, 0.14, 0.84, 0.04), RED, {parent: cartB, p: [0, -0.12, 0], line: 4}); const wh = []; for (const x of [-0.24, 0.24]) for (const z of [-0.36, 0.36]) wh.push(mesh(cyl(0.11, 0.11, 0.08, 14), DARK, {parent: cartB, p: [x, 0.02, z], r: [Math.PI / 2, 0, 0], line: 3}));
  const hang = group(cart); const rope = mesh(cyl(0.035, 0.035, 1, 8), DARK, {parent: hang, line: 2}); const block = group(hang); mesh(box(0.36, 0.34, 0.24, 0.06), RED, {parent: block, line: 4}); mesh(ringGeo(0.14, 0.045, 18, 4.5), DARK, {parent: block, p: [0, -0.3, 0], r: [0, 0, 2.4], line: 3});
  const loads = {}, load = group(block, {p: [0, -0.4, 0]});
  const sling = (g, w, h) => mesh(lattice([[[0, 0, 0], [-w, -h, 0], 0.04], [[0, 0, 0], [w, -h, 0], 0.04]]), DARK, {parent: g, line: 0});
  { const g = loads.beams = group(load); sling(g, 0.8, 0.6); for (const [x, y] of [[0, 0], [0, 0.2], [0, 0.4]]) mesh(box(2.4, 0.16, 0.5, 0.02), [RED, 0xd84c45, 0xea6a58][Math.round(y * 5)], {parent: g, p: [x, -1.05 + y, 0], line: 4}); }
  { const g = loads.block = group(load); sling(g, 0.45, 0.55); mesh(box(1.3, 1.3, 1.3, 0.06), CONC, {parent: g, p: [0, -1.2, 0]}); }
  { const g = loads.sec = group(load); sling(g, 0.4, 0.5); mesh(secG, 0xffe07a, {parent: g, p: [0, -0.5 - H, 0], line: 3}); }
  const lim = group(jib, {p: [1.5, 0.95, 0.32]}); mesh(box(0.5, 0.42, 0.26, 0.05), 0x3b3a78, {parent: lim, line: 4}); const lampOff = mesh(ball(0.13, 14, 10), 0x35c26b, {parent: lim, p: [0, 0.3, 0], glow: 0.9, line: 3}), lampOn = mesh(ball(0.17, 14, 10), 0xff4b4b, {parent: lim, p: [0, 0.3, 0], glow: 1, line: 3});
  const cage = group(top); mesh(sectionGeo(2.3, 0.66, 0.13, 0.08), 0x57a6f2, {parent: cage, p: [0, -2.35, 0], line: 3}); const jacks = [-1, 1].map((s) => { const g = group(cage, {p: [0.0, -0.1, s * 0.8]}); mesh(cyl(0.12, 0.12, 1.0, 14), RED, {parent: g, p: [0, -0.5, 0], line: 3}); const rod = mesh(cyl(0.065, 0.065, 1, 12), 0xe9edf5, {parent: g, line: 3}); return rod; });
  const lock = group(slew, {p: [0, 0.5, 0.95]}); mesh(box(1.0, 0.85, 0.26, 0.1), 0xffd23f, {parent: lock}); mesh(ringGeo(0.32, 0.09, 24, Math.PI), STEEL, {parent: lock, p: [0, 0.42, 0]}); mesh(cyl(0.1, 0.1, 0.05, 16), DARK, {parent: lock, p: [0, 0.03, 0.14], r: [Math.PI / 2, 0, 0], line: 0}); mesh(box(0.08, 0.24, 0.05, 0.01), DARK, {parent: lock, p: [0, -0.12, 0.14], line: 0});
  const tie = group(T); mesh(sectionGeo(0.22, 0.6, 0.14, 0.1), RED, {parent: tie, p: [0, -0.11, 0], line: 4}); const tieArms = mesh(lattice([[[-0.55, 0, -0.5], [-1.0, 0, -2.6], 0.14], [[0.55, 0, -0.5], [1.0, 0, -2.6], 0.14], [[0.5, 0, -0.5], [-0.9, 0, -2.6], 0.1]]), RED, {parent: tie, line: 4});
  const api = {
    root: T, top, slew, jib, back, slabs, cab, cart, cartB, hang, rope, block, load, loads, ring, pin, lim, cage, tie, tieArms, lock, foot, secs, tip, head, n: 6,
    /** p: 0 tower + arm, 1 foundation, 2 counterweight, 3 slewing ring, 4 trolley, 5 limiter, 6 climbing frame, 7 tie-in */
    parts(p, n = 6) {
      T.visible = true; T.position.set(0, p >= 1 ? 0.25 : 0, 0); T.rotation.set(0, 0, 0); T.scale.setScalar(1); foot.visible = p >= 1; back.visible = p >= 2; ring.visible = pin.visible = cab.visible = p >= 3; pinion.visible = false; cartB.visible = p >= 4; lim.visible = p >= 5; cage.visible = p >= 6; tie.visible = p >= 7; lock.visible = false;
      slabs.forEach((s, i) => { s.visible = true; s.position.set(-3.35 + i * 0.36, -0.15, 0); s.scale.setScalar(1); }); back.rotation.set(0, 0, 0); back.scale.setScalar(1); jib.position.set(0, 0.36, 0); jib.rotation.set(0, 0, 0); cab.scale.setScalar(1); lim.scale.setScalar(1); foot.position.set(0, 0, 0); cage.position.set(0, 0, 0); tieArms.scale.set(1, 1, 1); jacks.forEach((r) => (r.visible = false));
      slew.position.set(0, p >= 3 ? 0.22 : 0, 0); slew.rotation.set(0, 0, 0); ring.position.set(0, 0, 0); load.scale.setScalar(1); api.yaw(0.5); api.hook(5.4, 3, null); api.lamp(false); api.stack(n, 0, 0); tie.position.y = Math.max(2, n - 3) * H;
    },
    /** n sections, bent by a (radians at the top, + = toward +x), gap = the top lifted off the tower. */
    stack(n, a = 0, gap = 0) {
      let x = 0, y = 0; api.n = n; secs.forEach((s, i) => { s.visible = i < n; if (i >= n) return; const r = a * (i / n); s.position.set(x, y, 0); s.rotation.set(0, 0, -r); x += Math.sin(r) * H; y += Math.cos(r) * H; });
      top.position.set(x + Math.sin(a) * gap, y + Math.cos(a) * gap, 0); top.rotation.set(0, 0, -a);
    },
    yaw(a) { slew.rotation.y = a; pin.rotation.y = -a * 5; api._y = a; },
    /** cart at x = r on the arm, rope length l, what hangs there; the rope always hangs straight down. */
    hook(r, l, what, swing = 0) {
      cart.position.set(r, 0, 0); rope.scale.y = l; rope.position.y = -0.15 - l / 2; block.position.y = -0.15 - l; Object.entries(loads).forEach(([k, g]) => (g.visible = k === what)); hang.rotation.set(0, 0, top.rotation.z ? -top.rotation.z : 0); hang.rotation.z += swing;
    },
    lamp(on) { lampOn.visible = on; lampOff.visible = !on; },
    jack(g) { jacks.forEach((r) => { r.visible = g > 0.01; r.scale.y = Math.max(0.01, g + 0.1); r.position.y = -1.0 - g / 2; }); },
  };
  api.parts(0); return api;
};
