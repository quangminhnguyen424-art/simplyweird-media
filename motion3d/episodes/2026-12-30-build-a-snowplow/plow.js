// The ONE snowplow of the video: the dump truck of the concrete film plus everything a plow needs. Front is +x; snow leaves on the +z side.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, tube, toon, clamp, lerp, rnd} from '../../lib/core.js';
import {makeTruck} from '../2026-12-24-build-a-concrete-truck/truck.js';
const PI = Math.PI;
export const ORG = 0xff8a2a, DARK = 0x343150, STEEL = 0xb9c2d3, GOLD = 0xffd84a, BEET = 0xa8256a, BLUE = 0x46a9ee, BX = 4.75, ANG = -0.52, BW = 3.5;

/** Side profile of the board from y0 to y1; k = 0 flat wall, 1 full curve (concave side faces +x). */
const face = (y, k) => k * (-0.95 * Math.sin(clamp(y / 1.75) * PI * 0.86) + 0.42 * clamp((y - 0.9) / 0.85) ** 2);
const profile = (k, y0, y1) => { const a = [], b = [], n = 14; for (let i = 0; i <= n; i++) { const y = lerp(y0, y1, i / n), x = face(y, k); a.push([x, y]); b.unshift([x - 0.12, y]); } return poly([...a, ...b]); };
export const HINGE = 0.42;
/** One blade, w wide along z and centred. userData: board(k), lower (hinged edge), bits (carbide), springs, ribs */
export const blade = (parent, w = BW, col = ORG) => {
  const g = group(parent), N = 6;
  const boards = [...Array(N + 1)].map((_, i) => mesh(extrude(profile(i / N, HINGE, 1.75), w, 0.02), col, {parent: g, p: [0, 0, -w / 2]}));
  const hinge = group(g), lows = [...Array(N + 1)].map((_, i) => mesh(extrude(profile(i / N, 0.03, HINGE), w, 0.02), col, {parent: hinge, p: [0, -HINGE, -w / 2]}));
  const edge = mesh(box(0.16, 0.2, w + 0.02, 0.02), STEEL, {parent: hinge, p: [0.0, -HINGE + 0.12, 0], line: 4});
  const bits = group(hinge), nb = Math.round(w / 0.29); for (let i = 0; i < nb; i++) mesh(box(0.24, 0.2, w / nb - 0.05, 0.03), GOLD, {parent: bits, p: [0.02, -HINGE + 0.1, -w / 2 + (i + 0.5) * (w / nb)], line: 3, glow: 0.35});
  const ribs = group(g); for (const z of [-w * 0.36, 0, w * 0.36]) mesh(box(0.14, 1.1, 0.12, 0.03), DARK, {parent: ribs, p: [-0.95, 0.95, z], line: 4});
  const springs = group(g); for (const z of [-w * 0.3, w * 0.3]) { const pts = []; for (let i = 0; i <= 70; i++) { const u = i / 70, a = u * PI * 2 * 6; pts.push([Math.cos(a) * 0.15, u * 0.85, Math.sin(a) * 0.15]); } const s = group(springs, {p: [-0.75, 0.3, z], r: [0, 0, 0.3]}); mesh(tube(pts, 0.045, 260), 0x35c26b, {parent: s, line: 3, glow: 0.2}); }
  g.userData = {hinge, bits, springs, edge, ribs, lows, board: (k) => { const n = Math.round(clamp(k) * N); boards.forEach((m, i) => (m.visible = i === n)); lows.forEach((m, i) => (m.visible = i === n)); hinge.position.set(0, HINGE, 0); ribs.children.forEach((m) => (m.position.x = -0.18 + face(0.95, n / N))); springs.children.forEach((s) => (s.position.x = -0.3 + face(0.6, n / N) * 0.75)); edge.position.x = bits.position.x = face(0.12, n / N) + 0.0; },
    /** fold the hinged edge backwards by a (radians), the springs squeeze */
    trip: (a) => { hinge.rotation.z = -a; springs.scale.set(1 + 0.15 * a, 1 - 0.35 * a, 1); springs.position.y = 0.2 * a; }}; g.userData.board(1); return g;
};
/** Spreader: hopper chute + spinning plate. userData.disc, .noz */
export const spreader = (parent) => {
  const g = group(parent); mesh(extrude(poly([[-0.42, 0.62], [0.42, 0.62], [0.2, 0], [-0.2, 0]]), 0.6, 0.02), DARK, {parent: g, p: [0, 0.3, -0.3]}); const disc = group(g, {p: [0, 0.08, 0]}); mesh(cyl(0.62, 0.62, 0.08, 36), STEEL, {parent: disc}); for (let i = 0; i < 4; i++) mesh(box(0.5, 0.16, 0.06, 0.02), 0xe2574c, {parent: group(disc, {r: [0, i * PI / 2, 0]}), p: [0.33, 0.1, 0], line: 3}); mesh(cyl(0.12, 0.12, 0.22, 16), 0xe2574c, {parent: disc, p: [0, 0.08, 0], line: 3});
  const noz = group(g); for (const s of [-1, 1]) { mesh(tube([[0.35, 1.0, s * 0.62], [0.1, 0.85, s * 0.66], [0, 0.62, s * 0.55]], 0.05), BLUE, {parent: noz, line: 3}); mesh(cyl(0.09, 0.05, 0.2, 14), 0xf7f3ea, {parent: noz, p: [0, 0.55, s * 0.5], r: [s * 0.6, 0, 0], line: 3}); } g.userData = {disc, noz}; return g;
};

export const makePlow = (scene) => {
  const k = makeTruck(scene), T = k.root, B = k.body;
  k.load.material = toon(0xeaf4ff); k.lumps.forEach((m, i) => (m.material = toon(i % 3 ? 0xffffff : 0xd6e6f7)));
  const mount = group(B, {p: [3.9, 0.7, 0]}); for (const z of [-0.6, 0.6]) mesh(box(0.9, 0.16, 0.16, 0.04), DARK, {parent: mount, p: [-0.1, 0, z], line: 4}); mesh(box(0.2, 0.6, 1.6, 0.05), DARK, {parent: mount, p: [-0.3, 0.1, 0], line: 4});
  const plow = group(T, {p: [BX, 0, 0]}), main = blade(plow);
  for (const z of [-1.55, 1.55]) { const f = group(main, {p: [-0.1, 1.75, z]}); mesh(cyl(0.03, 0.03, 0.8, 8), DARK, {parent: f, p: [0, 0.4, 0], line: 3}); mesh(box(0.05, 0.26, 0.26, 0.02), 0xff4b4b, {parent: f, p: [0, 0.75, 0], line: 3, glow: 0.4}); }
  const wing = group(T, {p: [1.15, 0, 1.25]}), wb = blade(wing, 2.7); wb.position.set(-1.35, 0, 0.35); wb.rotation.y = -PI / 2; const arm = mesh(box(0.18, 0.18, 0.7, 0.04), DARK, {parent: T, p: [1.1, 1.0, 1.15], line: 4});
  const spr = spreader(T); spr.position.set(-3.75, 0.5, 0);
  const tank = group(B, {p: [-0.65, 2.75, 0]}), tk = mesh(cyl(0.55, 0.55, 3.4, 32), BEET, {parent: tank, r: [0, 0, PI / 2]}); for (const x of [-1.1, 0, 1.1]) mesh(ringGeo(0.56, 0.05, 32), STEEL, {parent: tank, p: [x, 0, 0], r: [0, PI / 2, 0], line: 3}); mesh(cyl(0.16, 0.16, 0.2), DARK, {parent: tank, p: [0.5, 0.6, 0], line: 3}); void tk;
  const bcn = group(B, {p: [2.6, 2.95, 0]}); mesh(cyl(0.16, 0.2, 0.28, 18), 0xffa52a, {parent: bcn, line: 4, glow: 0.9});
  const api = {...k, plow, main, wing, wb, arm, spr, tank, mount, bcn, k,
    /** 0 flat wall, 1 angled moldboard, 2 trip edge, 3 carbide, 4 wing, 5 spreader, 6 pre-wet, 7 beet tank */
    parts(n) {
      k.parts(0); k.load.visible = true; k.tank.visible = n >= 6; const u = main.userData, w = wb.userData; plow.position.set(BX, 0, 0); plow.rotation.set(0, n >= 1 ? ANG : 0, 0); plow.scale.setScalar(1); plow.visible = mount.visible = true; main.position.set(0, 0, 0); main.rotation.set(0, 0, 0);
      u.board(n >= 1 ? 1 : 0); u.trip(0); u.springs.visible = n >= 2; u.bits.visible = n >= 3; u.edge.visible = n >= 1; w.board(1); w.trip(0); w.springs.visible = w.bits.visible = true; w.bits.visible = n >= 3;
      wing.visible = arm.visible = n >= 4; wing.scale.setScalar(1); api.fold(1); spr.visible = n >= 5; spr.scale.setScalar(1); spr.userData.noz.visible = n >= 6; tank.visible = n >= 7; tank.scale.setScalar(1); tank.position.set(-0.65, 2.75, 0);
      k.lumps.forEach((m) => (m.visible = n < 7));
    },
    /** wing: 0 folded against the truck, 1 out */
    fold(q) { wing.rotation.y = lerp(0, 0.95, q); },
    drive(t, v = 7) { k.roll(t * v); B.position.y = 0.035 * Math.abs(Math.sin(t * 9)); spr.userData.disc.rotation.y = -t * 13; bcn.scale.setScalar(1 + 0.12 * Math.sin(t * 16)); },
  }; return api;
};
/** Loose snow made of balls. curl(t): snow climbs the angled blade and flies off on the +z side. */
export const spray = (scene, n = 80, col = 0xffffff) => {
  const g = group(scene), m = [...Array(n)].map((_, i) => mesh(ball(0.16 + rnd(i) * 0.2, 12, 8), i % 4 ? col : 0xdcebfb, {parent: g, line: 3, shadow: i % 2 === 0}));
  g.userData = {m, curl: (t, o = {}) => { const {x = BX, v = 1, big = 1, cz = Math.cos(ANG), sz = Math.sin(ANG)} = o; m.forEach((b, i) => { const u = (t * 1.15 * v + rnd(i + 5)) % 1, s0 = rnd(i + 11) * 2 - 1; b.visible = true; let s, y, d; if (u < 0.5) { const q = u / 0.5; s = lerp(s0 * 1.6, 1.75, q); const a = q * 5 + i; y = 0.55 + 0.75 * q + 0.35 * Math.sin(a); d = 0.35 - 0.3 * q + 0.22 * Math.cos(a); } else { const q = (u - 0.5) / 0.5; s = 1.75 + 2.7 * q; y = 1.3 + 1.9 * q - 3.3 * q * q; d = 0.05 - 2.4 * q; } b.position.set(x + sz * s + cz * d, Math.max(0.15, y * big), cz * s - sz * d * 0.4); b.scale.setScalar(u > 0.93 ? (1 - u) / 0.07 + 0.01 : 1); }); },
    /** a heap in front of a straight blade. k = size */
    pile: (t, k, x = BX) => m.forEach((b, i) => { const r = Math.sqrt(rnd(i + 2)), a = rnd(i + 31) * PI * 2, h = (1 - r) * 2.4 * k; b.visible = k > 0.02; b.position.set(x + 0.4 + 1.25 * k + Math.cos(a) * r * 1.35 * k, 0.12 + h * (0.25 + 0.75 * rnd(i + 3)), Math.sin(a) * r * 1.7 * Math.min(1.3, 0.75 + k * 0.4)); b.scale.setScalar(0.9 + 1.6 * k * (1 - r * 0.4)); b.position.y += 0.05 * Math.sin(t * 22 + i); })}; return g;
};
void THREE;
