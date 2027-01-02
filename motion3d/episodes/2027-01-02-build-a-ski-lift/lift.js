// The ski lift that gains parts, and the big cutaway props. The whole lift lives in a tilted group G:
// local x runs up the rope (0 = bottom wheel, LN = top wheel), local y is square to the snow, the rope sits at y = H0, strands at z = +RW (up) and -RW (down).
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, tube, rnd, clamp} from '../../lib/core.js';
export const A = 0.75, LN = 14, H0 = 2.7, RW = 1.0, NCH = 10, P = 2 * LN + 2 * Math.PI * RW;
const PI = Math.PI, HALF = PI / 2, STEEL = 0x7f88a6, ROPE = 0x4a4f6b, DK = 0x343150, RED = 0xe2574c, YEL = 0xffd23f, CREAM = 0xf4f1ea, BLUE = 0x3f8fe0, ORG = 0xff8a3d, GRN = 0x35c26b;
const COL = [0xe2574c, 0x3f8fe0, 0x35c26b, 0xff8a3d, 0x9a6fe0, 0xffd23f];

/** Chair hanging from a grip. Front = +x, the hanger sits on the chair's right (+z), which is always the outside of the loop. */
export const makeChair = (parent, col = RED, k = 1) => {
  const g = group(parent), v = group(g), y = group(v); g.scale.setScalar(k);
  const grip = mesh(box(0.36, 0.2, 0.2, 0.05), DK, {parent: y, p: [0, 0.05, 0], line: 3});
  const jaw = mesh(box(0.3, 0.12, 0.07, 0.02), YEL, {parent: y, p: [0, -0.06, -0.1], line: 3});
  mesh(cyl(0.05, 0.05, 0.3, 10), DK, {parent: y, p: [0, 0.05, 0.14], r: [HALF, 0, 0], line: 3});
  const sw = group(y, {p: [0, 0.05, 0.27]});
  mesh(tube([[0, 0, 0], [0, -0.45, 0.02], [0, -0.8, -0.2], [0, -1.05, -0.27], [0, -1.35, -0.27]], 0.05, 24), STEEL, {parent: sw, line: 4});
  const seat = group(sw, {p: [0, -1.55, -0.27]});
  mesh(box(0.44, 0.08, 1.3, 0.03), col, {parent: seat}); mesh(box(0.08, 0.5, 1.3, 0.03), col, {parent: seat, p: [-0.22, 0.28, 0]});
  for (const z of [-0.65, 0.65]) mesh(box(0.42, 0.06, 0.05, 0.02), STEEL, {parent: seat, p: [0, 0.22, z], line: 3});
  mesh(box(0.06, 0.06, 0.5, 0.02), STEEL, {parent: seat, p: [-0.2, 0.52, 0], line: 0});
  return {g, v, y, sw, seat, grip, jaw};
};
/** Small skier sitting on a chair, facing +x. */
export const makePeep = (parent, i = 0) => {
  const g = group(parent), c = COL[i % 6];
  mesh(cyl(0.15, 0.17, 0.36, 14), c, {parent: g, p: [0, 0.24, 0], line: 3}); mesh(ball(0.15, 14, 10), 0xf2b98a, {parent: g, p: [0, 0.55, 0], line: 3});
  mesh(ball(0.158, 14, 10), COL[(i + 3) % 6], {parent: g, p: [-0.01, 0.6, 0], s: [1, 0.72, 1], line: 3});
  mesh(box(0.36, 0.12, 0.26, 0.04), DK, {parent: g, p: [0.18, 0.1, 0], line: 3}); mesh(box(0.1, 0.34, 0.24, 0.03), DK, {parent: g, p: [0.34, -0.08, 0], line: 3});
  for (const z of [-0.07, 0.07]) mesh(box(0.95, 0.03, 0.07, 0.01), COL[(i + 1) % 6], {parent: g, p: [0.5, -0.27, z], line: 3});
  return g;
};
const wheel = (parent, r, col = ORG) => {   // flat wheel, axis = y
  const g = group(parent); mesh(cyl(r - 0.08, r - 0.08, 0.1, 40), col, {parent: g}); mesh(ringGeo(r, 0.07, 48), DK, {parent: g, r: [HALF, 0, 0], line: 3});
  for (let i = 0; i < 4; i++) mesh(box(r * 1.7, 0.08, 0.14, 0.03), CREAM, {parent: g, p: [0, 0.07, 0], r: [0, i * PI / 4, 0], line: 0}); mesh(cyl(0.2, 0.2, 0.26, 16), DK, {parent: g, p: [0, 0.05, 0], line: 3}); return g;
};
export const pine = (parent, p, s = 1) => { const g = group(parent, {p, s}); mesh(cyl(0.12, 0.16, 0.6, 8), 0x8a5a3a, {parent: g, p: [0, 0.3, 0], line: 3}); [[0.75, 0.5, 1.0], [0.58, 1.05, 0.9], [0.4, 1.55, 0.8]].forEach(([r, y, h], i) => mesh(new THREE.ConeGeometry(r, h, 10), i % 2 ? 0x2f9a5c : 0x38ad68, {parent: g, p: [0, y + 0.3, 0], line: 4})); mesh(new THREE.ConeGeometry(0.3, 0.3, 10), 0xffffff, {parent: g, p: [0, 2.2, 0], line: 0}); return g; };

export const makeLift = (scene) => {
  const G = group(scene, {p: [-Math.cos(A) * LN / 2, 5.2 - Math.sin(A) * LN / 2 - Math.cos(A) * H0, 0], r: [0, 0, A]});
  mesh(new THREE.BoxGeometry(400, 100, 400), 0xf6f9ff, {parent: G, p: [0, -50, 0], line: 0, shadow: false});
  const up = (x, y = 0, z = 0) => group(G, {p: [x, y, z], r: [0, 0, -A]});      // a group that stands vertical in the world
  for (let i = 0; i < 26; i++) { const x = -8 + rnd(i) * 34, z = -4 - rnd(i + 30) * 26; pine(up(x, 0, z), [0, 0, 0], 1 + rnd(i + 60) * 0.9); }
  const HV = H0 / Math.cos(A);
  /* rope */
  const strand = [1, -1].map((s) => mesh(cyl(0.05, 0.05, 1, 10), ROPE, {parent: G, p: [0, H0, s * RW], r: [0, 0, HALF], line: 3}));
  const span = (i, a, b) => { strand[i].position.x = (a + b) / 2; strand[i].scale.y = Math.max(0.01, b - a); };
  const ends = [0, 1].map((i) => mesh(ringGeo(RW, 0.05, 40, PI), ROPE, {parent: G, p: [i ? LN : 0, H0, 0], r: [HALF, 0, i ? -HALF : HALF], line: 3}));
  const sagPts = [...Array(15)].map((_, i) => [i / 14 * LN, -4 * (i / 14) * (1 - i / 14), 0]);
  const sagM = [1, -1].map((s) => mesh(tube(sagPts, 0.05, 40), ROPE, {parent: G, p: [0, H0, s * RW], line: 3}));
  /* wheels and stations */
  const bw0 = group(G, {p: [0, H0, 0]}), bw1 = group(G, {p: [LN, H0, 0]}), w0 = wheel(bw0, RW), w1 = wheel(bw1, RW);
  const post0 = up(0, H0, 0); mesh(cyl(0.14, 0.2, HV, 12), STEEL, {parent: post0, p: [0, -HV / 2 - 0.1, 0]});
  const post1 = up(LN, H0, 0); mesh(cyl(0.14, 0.2, HV, 12), STEEL, {parent: post1, p: [0, -HV / 2 - 0.1, 0]});
  const motor = group(bw1); mesh(cyl(0.1, 0.1, 0.7, 10), STEEL, {parent: motor, p: [0, 0.4, 0]}); mesh(box(1.2, 0.6, 1.0, 0.1), BLUE, {parent: motor, p: [0, 0.95, 0]}); const lamp = mesh(ball(0.12, 12, 8), GRN, {parent: motor, p: [0.3, 1.3, 0.3], line: 3, mat: new THREE.MeshBasicMaterial({color: GRN})});
  const diesel = group(bw1, {p: [1.25, 0.95, 0]}); mesh(box(1.0, 0.7, 0.9, 0.1), YEL, {parent: diesel}); mesh(cyl(0.07, 0.07, 0.7, 10), DK, {parent: diesel, p: [0.25, 0.65, 0.2]}); mesh(box(0.5, 0.3, 0.06, 0.02), DK, {parent: diesel, p: [0, 0, 0.46], line: 0});
  const drum = group(G, {p: [LN, H0 - 0.42, RW]}); mesh(cyl(0.42, 0.42, 0.7, 24), ORG, {parent: drum, r: [HALF, 0, 0]}); for (const z of [-0.38, 0.38]) mesh(cyl(0.6, 0.6, 0.08, 24), 0xc3cad8, {parent: drum, p: [0, 0, z], r: [HALF, 0, 0]});
  const coil = mesh(cyl(0.5, 0.5, 0.6, 24), ROPE, {parent: drum, r: [HALF, 0, 0], line: 0}); const dpost = up(LN, H0 - 0.42, RW); mesh(cyl(0.12, 0.18, HV, 12), STEEL, {parent: dpost, p: [0, -HV / 2, 0]});
  /* tension carriage */
  const car = group(G); for (const z of [-0.4, 0.4]) mesh(box(3.4, 0.1, 0.1, 0.02), DK, {parent: car, p: [-0.9, H0 - 0.32, z], line: 3});
  const cpost = up(-2.5, H0 - 0.3, 0); mesh(cyl(0.12, 0.18, HV, 12), STEEL, {parent: cpost, p: [0, -HV / 2, 0]}); car.add(cpost);
  const plate = mesh(box(1.0, 0.14, 1.0, 0.04), BLUE, {parent: bw0, p: [0, -0.2, 0]}); const cab = mesh(cyl(0.03, 0.03, 1, 8), DK, {parent: car, p: [0, H0 - 0.2, 0], r: [0, 0, HALF], line: 3});
  const wg = up(-2.6, H0 - 0.2, 0); car.add(wg); mesh(cyl(0.24, 0.24, 0.14, 20), ORG, {parent: wg, r: [HALF, 0, 0]}); const wcab = mesh(cyl(0.03, 0.03, 1, 8), DK, {parent: wg, line: 3}), wt = mesh(box(0.8, 1.0, 0.8, 0.08), 0x9aa0b5, {parent: wg});
  /* towers */
  const towers = [LN / 3, 2 * LN / 3].map((x) => { const g = group(G), t = up(x, H0, 0); g.add(t); mesh(cyl(0.15, 0.22, HV + 0.5, 12), STEEL, {parent: t, p: [0, -HV / 2 + 0.2, 0]}); mesh(box(0.16, 0.16, 2.3, 0.04), STEEL, {parent: t, p: [0, -0.45, 0]});
    for (const z of [-RW, RW]) { mesh(box(1.3, 0.08, 0.1, 0.02), DK, {parent: g, p: [x, H0 - 0.32, z], line: 3}); for (let i = 0; i < 4; i++) mesh(cyl(0.14, 0.14, 0.1, 14), ORG, {parent: g, p: [x - 0.48 + i * 0.32, H0 - 0.19, z], r: [HALF, 0, 0], line: 3}); } return g; });
  /* detachable station */
  const station = group(G), tires = []; mesh(box(3.6, 0.22, 3.4, 0.08), GRN, {parent: station, p: [0.5, H0 + 0.95, 0]}); for (const z of [-RW, RW]) { mesh(box(2.4, 0.08, 0.1, 0.02), DK, {parent: station, p: [1.0, H0 + 0.62, z], line: 0}); for (let i = 0; i < 6; i++) tires.push(mesh(cyl(0.17, 0.17, 0.12, 14), DK, {parent: station, p: [0.1 + i * 0.38, H0 + 0.4, z], r: [HALF, 0, 0], line: 3})); }
  /* chairs */
  const chairs = [...Array(NCH)].map((_, i) => { const c = makeChair(G, RED); c.v.rotation.z = -A; c.peeps = [0, 1].map((j) => { const p = makePeep(c.seat, i * 2 + j); p.position.set(0.02, 0.04, j ? 0.3 : -0.32); return p; }); return c; });
  const pos = (s, sag = 0) => { s = ((s % P) + P) % P; const d = (x) => -sag * 4 * (x / LN) * (1 - x / LN), q = PI * RW;
    if (s < LN) return [s, H0 + d(s), RW, 0]; if (s < LN + q) { const f = (s - LN) / RW; return [LN + RW * Math.sin(f), H0, RW * Math.cos(f), f]; }
    if (s < 2 * LN + q) { const x = LN - (s - LN - q); return [x, H0 + d(x), -RW, PI]; } const f = (s - 2 * LN - q) / RW; return [-RW * Math.sin(f), H0, -RW * Math.cos(f), PI + f]; };
  let n = 0, xb = 0;
  const api = {G, up, chairs, bw0, bw1, w0, w1, motor, lamp, diesel, drum, coil, car, wt, towers, station, tires, pos, strand,
    /** world coordinates of a point given in the lift's own frame */
    W: (x, y = 0, z = 0) => [G.position.x + x * Math.cos(A) - y * Math.sin(A), G.position.y + x * Math.sin(A) + y * Math.cos(A), z],
    /** 0 one rope and a winch, 1 loop + bullwheels, 2 tension carriage, 3 towers, 4 detachable station, 5 diesel */
    parts: (k) => { n = k; drum.visible = dpost.visible = k < 1; bw0.visible = bw1.visible = post0.visible = post1.visible = ends[0].visible = ends[1].visible = strand[1].visible = k >= 1; motor.visible = k >= 1; car.visible = plate.visible = k >= 2; towers.forEach((t) => (t.visible = k >= 3)); station.visible = k >= 4; diesel.visible = k >= 5; chairs.forEach((c, i) => (c.g.visible = k >= 1 || i === 0)); sagM.forEach((m) => (m.visible = false)); strand[0].visible = true; api.tens(k >= 2 ? 1 : 0); lamp.material.color.set(GRN); },
    /** carriage pulled back by the weight (k 0..1) */
    tens: (k) => { xb = -0.6 * k; bw0.position.x = xb; ends[0].position.x = xb; span(0, xb, LN); span(1, xb, LN); cab.position.x = (xb - 2.6) / 2 - 0.2; cab.scale.y = Math.max(0.01, 2.6 + xb - 0.4); const h = 0.9 + 0.9 * k; wt.position.y = -h - 0.5; wcab.position.y = -h / 2; wcab.scale.y = h; },
    /** naive version: one rope from the chair up to the winch */
    naive: (x) => { span(0, x, LN); const c = chairs[0]; c.g.position.set(x, H0, RW); c.y.rotation.y = 0; coil.scale.set(0.6 + 0.4 * x / LN, 1, 0.6 + 0.4 * x / LN); drum.rotation.z = -x * 2; },
    /** move the loop: s0 = how far the rope has run; sag 0..1.2; load(i, s) says whether chair i carries riders */
    run: (s0, sag = 0, load = (i, s) => s < LN + 2) => { chairs.forEach((c, i) => { const s = (((s0 + i * P / NCH) % P) + P) % P, q = pos(s, sag); c.g.position.set(q[0] + (q[0] < 0.01 && n >= 2 ? 0 : 0), q[1], q[2]); if (s > 2 * LN + PI * RW || s < 0.001) c.g.position.x += xb; c.y.rotation.y = q[3]; const on = load(i, s); c.peeps.forEach((p) => (p.visible = on)); c.sw.rotation.z = 0; });
      w0.rotation.y = w1.rotation.y = s0 / RW; tires.forEach((t) => (t.rotation.y = s0 * 3)); const sg = sag > 0.02; sagM.forEach((m) => { m.visible = sg && n >= 1; m.scale.y = Math.max(0.02, sag); }); strand[0].visible = !sg; strand[1].visible = !sg && n >= 1; }};
  api.parts(0); return api;
};

/* ---------- big cutaway props ---------- */
/** A stretch of rope along x with moving bands, one big grip + hanger + seat, a sheave train under the rope and a tire rail over it. */
export const bigLine = (parent) => {
  const g = group(parent); mesh(cyl(0.16, 0.16, 30, 14), ROPE, {parent: g, r: [0, 0, HALF]});
  const bands = [...Array(12)].map(() => mesh(cyl(0.175, 0.175, 0.22, 14), 0x8a90ad, {parent: g, r: [0, 0, HALF], line: 0}));
  const train = group(g); mesh(box(5.2, 0.3, 0.3, 0.06), DK, {parent: train, p: [0, -1.0, 0]}); const wheels = [...Array(4)].map((_, i) => { const w = group(train, {p: [-1.95 + i * 1.3, -0.72, 0]}); mesh(cyl(0.56, 0.56, 0.34, 24), ORG, {parent: w, r: [HALF, 0, 0]}); mesh(cyl(0.2, 0.2, 0.4, 12), DK, {parent: w, r: [HALF, 0, 0], line: 0}); mesh(box(0.9, 0.1, 0.36, 0.02), CREAM, {parent: w, line: 0}); return w; });
  mesh(box(0.4, 0.4, 3.4, 0.06), STEEL, {parent: train, p: [0, -1.4, -1.6]}); mesh(cyl(0.3, 0.36, 9, 14), STEEL, {parent: train, p: [0, -5, -3.2]});
  const rail = group(g); mesh(box(9, 0.3, 0.5, 0.06), GRN, {parent: rail, p: [0, 2.15, 0]}); const tires = [...Array(7)].map((_, i) => { const w = group(rail, {p: [-3.9 + i * 1.3, 1.45, 0]}); mesh(cyl(0.5, 0.5, 0.4, 24), DK, {parent: w, r: [HALF, 0, 0]}); mesh(cyl(0.22, 0.22, 0.46, 12), YEL, {parent: w, r: [HALF, 0, 0], line: 0}); mesh(box(0.8, 0.08, 0.48, 0.02), 0x6f6a85, {parent: w, line: 0}); return w; });
  const car = group(g), body = mesh(box(1.3, 0.5, 0.56, 0.08), DK, {parent: car, p: [0, 0.3, 0]}); mesh(box(1.1, 0.12, 0.5, 0.03), CREAM, {parent: car, p: [0, 0.6, 0], line: 3});
  const jaws = [-1, 1].map((s) => { const j = group(car, {p: [0, 0.1, s * 0.25]}); mesh(box(1.0, 0.36, 0.1, 0.03), YEL, {parent: j, p: [0, -0.14, 0], line: 3}); return j; });
  const arm = mesh(tube([[0, 0.3, 0.2], [0, 0.3, 1.0], [0, -0.4, 1.25], [0, -1.7, 1.25], [0, -2.5, 0.6], [0, -2.9, 0], [0, -3.7, 0]], 0.13, 40), STEEL, {parent: car});
  const seat = group(car, {p: [0, -4.4, 0]}); mesh(box(1.1, 0.2, 3.0, 0.06), RED, {parent: seat}); mesh(box(0.2, 1.2, 3.0, 0.06), RED, {parent: seat, p: [-0.5, 0.65, 0]}); mesh(box(0.14, 0.14, 0.9, 0.03), STEEL, {parent: seat, p: [-0.45, 1.3, 0], line: 0});
  g.userData = {bands, train, wheels, rail, tires, car, jaws, arm, seat, body,
    /** rope has run s; jaw 0 closed .. 1 open */
    set: (s, jaw = 0) => { bands.forEach((b, i) => (b.position.x = ((((i * 2.5 + s) % 30) + 30) % 30) - 15)); wheels.forEach((w) => (w.rotation.z = -s / 0.56)); jaws.forEach((j, i) => (j.rotation.x = (i ? -1 : 1) * jaw * 1.1)); }};
  return g;
};
/** Bullwheel seen face-on (axis = z): ratchet ring + drop dog, rim caliper, shaft back to the gearbox and motor. */
export const bigWheel = (parent) => {
  const g = group(parent), turn = group(g), R = 2.2;
  mesh(cyl(R - 0.12, R - 0.12, 0.3, 48), ORG, {parent: turn, r: [HALF, 0, 0]}); mesh(ringGeo(R, 0.14, 64), DK, {parent: turn, line: 3}); for (let i = 0; i < 3; i++) mesh(box(R * 1.8, 0.2, 0.36, 0.04), CREAM, {parent: turn, r: [0, 0, i * PI / 3], line: 0});
  const teeth = []; const N = 12; for (let i = 0; i < N; i++) { const a = -i * 2 * PI / N, b = -(i + 1) * 2 * PI / N; teeth.push([Math.cos(a) * 1.3, Math.sin(a) * 1.3], [Math.cos(b) * 0.98, Math.sin(b) * 0.98]); }
  mesh(extrude(poly(teeth), 0.22, 0.02), CREAM, {parent: turn, p: [0, 0, 0.16], line: 4}); mesh(cyl(0.42, 0.42, 0.7, 20), DK, {parent: turn, r: [HALF, 0, 0], p: [0, 0, 0.1]});
  const shaftA = mesh(cyl(0.2, 0.2, 2.4, 14), STEEL, {parent: turn, p: [0, 0, -1.3], r: [HALF, 0, 0]});
  const back = group(g), shaftB = mesh(cyl(0.2, 0.2, 2.4, 14), STEEL, {parent: back, p: [0, 0, -3.9], r: [HALF, 0, 0]}); const sdisc = mesh(cyl(0.8, 0.8, 0.14, 28), CREAM, {parent: back, p: [0, 0, -4.2], r: [HALF, 0, 0]}); const scal = mesh(box(0.5, 0.6, 0.5, 0.06), RED, {parent: back, p: [0, 0.75, -4.2]});
  mesh(box(2.2, 2.0, 1.6, 0.15), BLUE, {parent: back, p: [0, 0, -5.9]}); mesh(box(1.4, 1.2, 1.4, 0.12), 0x6f7fb0, {parent: back, p: [0, 0, -7.3]});
  const rope = group(g); mesh(ringGeo(R, 0.1, 48, PI), ROPE, {parent: rope, p: [0, 0, 0], line: 3}); for (const x of [-R, R]) mesh(cyl(0.1, 0.1, 9, 10), ROPE, {parent: rope, p: [x, -4.5, 0], line: 3});
  const dog = group(g, {p: [-1.55, 1.75, 0.3]}); mesh(box(1.5, 0.26, 0.3, 0.05), RED, {parent: dog, p: [0.62, 0, 0]}); mesh(cyl(0.2, 0.2, 0.4, 14), DK, {parent: dog, r: [HALF, 0, 0]}); mesh(box(0.5, 0.5, 0.2, 0.05), STEEL, {parent: g, p: [-1.7, 1.95, 0.02], line: 3});
  const cal = group(g, {p: [-3.4, 0, 0]}); mesh(box(0.9, 1.1, 0.24, 0.06), RED, {parent: cal, p: [0, 0, 0.36]}); mesh(box(0.9, 1.1, 0.24, 0.06), RED, {parent: cal, p: [0, 0, -0.36]}); mesh(box(0.3, 1.1, 0.96, 0.06), RED, {parent: cal, p: [-0.5, 0, 0]}); mesh(box(1.6, 0.4, 0.4, 0.06), STEEL, {parent: cal, p: [-1.3, 0, 0]});
  g.userData = {turn, shaftA, back, shaftB, sdisc, scal, dog, cal, rope,
    /** wheel angle (forward = clockwise seen from the front), dog 0 lifted .. 1 dropped in, brake 0 open .. 1 on the rim */
    set: (ang, dogK = 1, brake = 0) => { turn.rotation.z = -ang; const ph = ((ang / (2 * PI / N)) % 1 + 1) % 1; dog.rotation.z = -(0.44 - 0.13 * dogK) + (dogK > 0.5 ? 0.11 * ph : 0); cal.position.x = -3.4 + 1.05 * brake; }};
  return g;
};
/** Long splice: tails of each rope end wrap along the other rope. */
export const bigSplice = (parent) => {
  const g = group(parent), CA = 0x6f86c9, CB = 0xf0a24a, helix = (dir, ph) => [...Array(40)].map((_, i) => { const u = i / 39; return [dir * u * 6, Math.cos(u * 22 + ph) * 0.3, Math.sin(u * 22 + ph) * 0.3]; });
  const ra = mesh(cyl(0.2, 0.2, 9, 14), CA, {parent: g, p: [-4.5, 0, 0], r: [0, 0, HALF]}), rb = mesh(cyl(0.2, 0.2, 9, 14), CB, {parent: g, p: [4.5, 0, 0], r: [0, 0, HALF]});
  const a = [0, 1, 2].map((i) => { const h = group(g); mesh(tube(helix(1, i * 2.094), 0.085, 120), CA, {parent: h, line: 3}); return h; }), b = [0, 1, 2].map((i) => { const h = group(g); mesh(tube(helix(-1, i * 2.094 + 1), 0.085, 120), CB, {parent: h, line: 3}); return h; });
  g.userData = {a, b, ra, rb, set: (k) => { a.forEach((h, i) => h.scale.set(clamp(k * 1.5 - i * 0.25, 0.001, 1), 1, 1)); b.forEach((h, i) => h.scale.set(clamp(k * 1.5 - i * 0.25 - 0.1, 0.001, 1), 1, 1)); }};
  return g;
};
export const puffs = (parent, n, col) => [...Array(n)].map(() => mesh(ball(0.3, 12, 8), col, {parent, line: 0, shadow: false, opacity: 0.85}));
/** thin line between two world points (a unit cylinder, stretched) */
export const lineSeg = (parent, col = YEL, r = 0.035) => { const m = mesh(cyl(r, r, 1, 8), col, {parent, line: 3, shadow: false}); m.userData.set = (a, b) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va); m.position.copy(va).addScaledVector(d, 0.5); m.scale.set(1, Math.max(0.001, d.length()), 1); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }; return m; };
