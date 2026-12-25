// The one concrete pump truck of the film. Cab toward +x, hopper at the back (-x). Parts are added by parts(n) and stay on.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube, flat, clamp, lerp} from '../../lib/core.js';

const PI = Math.PI;
export const RED = 0xe2574c, RED2 = 0xc8453c, WHITE = 0xf7f3ea, STEEL = 0xb9c2d3, DARK = 0x2c2a40, GREY = 0x9aa1b1, CONC = 0xa9adb8, YEL = 0xffc53a, GLASS = 0xbfe9ff;
/** Boom section lengths, first is the one on the turret. */
export const SEG = [4.6, 4.2, 3.8, 3.2];
export const TUR = [1.3, 2.0];   // turret pivot x, y

const wheel = (g, x, z) => { const w = group(g, {p: [x, 0.52, z]}); mesh(cyl(0.52, 0.52, 0.42, 24), 0x2b2940, {parent: w, r: [PI / 2, 0, 0], line: 4}); mesh(cyl(0.26, 0.26, 0.46, 16), 0xe9edf5, {parent: w, r: [PI / 2, 0, 0], line: 3}); return w; };

export const makePumper = (scene) => {
  const root = group(scene), tilt = group(root), m = group(tilt), st = {n: -1};
  /* truck */
  mesh(box(8.4, 0.3, 1.5, 0.06), DARK, {parent: m, p: [-0.3, 0.95, 0]});
  const cab = group(m, {p: [3.0, 1.1, 0]}); mesh(box(1.7, 1.7, 2.1, 0.2), RED, {parent: cab, p: [0, 0.85, 0]}); mesh(box(0.08, 0.7, 1.6, 0.03), GLASS, {parent: cab, p: [0.86, 1.15, 0], glow: 0.25, line: 4}); for (const s of [1, -1]) mesh(box(0.8, 0.6, 0.06, 0.03), GLASS, {parent: cab, p: [0.15, 1.15, s * 1.06], glow: 0.25, line: 4});
  mesh(box(0.3, 0.3, 2.2, 0.08), DARK, {parent: cab, p: [0.9, 0.1, 0]}); for (const s of [1, -1]) mesh(ball(0.12, 12, 8), 0xfff3c4, {parent: cab, p: [0.9, 0.45, s * 0.75], glow: 0.7, line: 3});
  const wheels = [[3.0, 1], [3.0, -1], [-1.6, 1], [-1.6, -1], [-2.8, 1], [-2.8, -1]].map(([x, s]) => wheel(m, x, s * 0.95));
  const deck = mesh(box(5.6, 0.25, 2.1, 0.06), RED2, {parent: m, p: [-1.4, 1.22, 0]});
  /* 0: tub of concrete (the hopper) and a fat hose */
  const hop = group(m, {p: [-4.6, 1.0, 0]});
  mesh(box(1.5, 0.12, 1.9, 0.04), DARK, {parent: hop, p: [0, 0.0, 0]}); for (const s of [1, -1]) mesh(box(1.5, 1.1, 0.1, 0.04), WHITE, {parent: hop, p: [0, 0.55, s * 0.92]}); for (const x of [-0.72, 0.72]) mesh(box(0.1, 1.1, 1.8, 0.04), WHITE, {parent: hop, p: [x, 0.55, 0]});
  const conc = mesh(box(1.34, 0.5, 1.72, 0.1), CONC, {parent: hop, p: [0, 0.7, 0], line: 3});
  const grate = group(hop, {p: [0, 1.12, 0]}); for (let i = 0; i < 5; i++) mesh(box(1.5, 0.05, 0.06, 0.02), DARK, {parent: grate, p: [0, 0, -0.72 + i * 0.36], line: 3});
  const hose0 = mesh(tube([[-0.7, 0.5, 0], [-1.3, 0.5, 0], [-1.7, 0.1, 0.3], [-1.9, -0.75, 0.9], [-2.6, -0.82, 1.6], [-3.6, -0.82, 1.5]], 0.2, 40), 0x3a3a52, {parent: hop});
  /* 1-2: pumping cylinders along the deck, 3: S-tube housing */
  const cyls = [-1, 1].map((s) => { const g = group(m, {p: [-2.2, 1.55, s * 0.42]}); mesh(cyl(0.3, 0.3, 3.2, 24), STEEL, {parent: g, r: [0, 0, PI / 2]}); mesh(cyl(0.36, 0.36, 0.3, 24), DARK, {parent: g, p: [1.6, 0, 0], r: [0, 0, PI / 2]}); mesh(cyl(0.2, 0.2, 1.4, 16), 0xe9edf5, {parent: g, p: [2.3, 0, 0], r: [0, 0, PI / 2], line: 3}); mesh(cyl(0.34, 0.34, 0.5, 24), YEL, {parent: g, p: [3.1, 0, 0], r: [0, 0, PI / 2]}); return g; });
  const sbox = group(m, {p: [-4.6, 1.0, 0]}); mesh(cyl(0.24, 0.24, 0.5, 20), YEL, {parent: sbox, p: [-0.95, 0.45, 0], r: [0, 0, PI / 2]}); mesh(box(0.3, 0.5, 0.3, 0.08), YEL, {parent: sbox, p: [0, 1.25, 0.95]});
  /* 4: boom on a turret, pipe along it, end hose */
  const tur = group(m, {p: [TUR[0], 1.35, 0]}); mesh(cyl(0.62, 0.7, 0.65, 28), WHITE, {parent: tur, p: [0, 0.32, 0]}); const slew = group(tur, {p: [0, 0.65, 0]}); mesh(box(0.9, 0.5, 0.9, 0.12), WHITE, {parent: slew, p: [0, 0.15, 0]});
  const segs = [], joints = []; let par = slew;
  SEG.forEach((len, i) => { const j = group(par, {p: [i ? SEG[i - 1] : 0, i ? 0 : 0.3, 0]}); const w = 0.44 - i * 0.06; mesh(box(len, w, w * 0.8, 0.08), WHITE, {parent: j, p: [len / 2, 0, 0]}); mesh(cyl(0.11, 0.11, len - 0.2, 12), GREY, {parent: j, p: [len / 2, 0, w * 0.4 + 0.13], r: [0, 0, PI / 2], line: 3}); mesh(cyl(w * 0.62, w * 0.62, w * 0.8 + 0.3, 16), DARK, {parent: j, r: [PI / 2, 0, 0]}); joints.push(j); segs.push(j); par = j; });
  const tipG = group(joints[3], {p: [SEG[3], 0, 0]}), endHose = group(tipG); mesh(cyl(0.14, 0.14, 2.6, 14), 0x3a3a52, {parent: endHose, p: [0, -1.3, 0]}); mesh(cyl(0.17, 0.17, 0.2, 14), DARK, {parent: endHose, p: [0, -0.1, 0]});
  const riser = mesh(tube([[-5.5, 1.45, 0], [-5.9, 1.45, 0], [-6.0, 1.9, 0], [-5.6, 2.3, 0.75], [-2, 2.3, 0.75], [TUR[0] - 0.5, 2.25, 0.6]], 0.12, 40), GREY, {parent: m});
  /* 5: outriggers: four legs that swing out, feet that go down, pads */
  const legs = [[2.0, 1, 1], [2.0, -1, 1], [-3.4, 1, -1], [-3.4, -1, -1]].map(([x, s, f]) => { const piv = group(m, {p: [x, 1.05, s * 0.8]}); const beam = group(piv); mesh(box(2.7, 0.3, 0.3, 0.06), WHITE, {parent: beam, p: [1.35, 0, 0]}); const foot = group(beam, {p: [2.55, 0, 0]}); mesh(cyl(0.13, 0.13, 1.0, 14), 0xe9edf5, {parent: foot, p: [0, -0.4, 0], line: 3}); mesh(cyl(0.3, 0.34, 0.12, 18), DARK, {parent: foot, p: [0, -0.92, 0]}); const pad = mesh(box(1.3, 0.14, 1.3, 0.04), 0xc98a4b, {parent: piv, line: 4}); return {piv, beam, foot, pad, s, f, x}; });
  const api = {root, tilt, m, cab, wheels, hop, conc, grate, hose0, cyls, sbox, tur, slew, joints, tipG, endHose, riser, legs, st,
    parts(n) { st.n = n; hose0.visible = n < 4; cyls[0].visible = n >= 1; cyls[1].visible = n >= 2; sbox.visible = n >= 3; tur.visible = riser.visible = n >= 4; legs.forEach((l) => (l.piv.visible = n >= 5)); root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); tilt.rotation.set(0, 0, 0); tilt.position.set(0, 0, 0); m.position.set(0, 0, 0); api.boom(...FOLD); api.slewTo(PI); api.out(0, 0, 0); return api; },
    /** Joint angles: first from the horizon (boom points +x at 0 before slewing), others relative. */
    boom(a, b, c, d) { joints[0].rotation.z = a; joints[1].rotation.z = b; joints[2].rotation.z = c; joints[3].rotation.z = d; endHose.rotation.z = -(a + b + c + d); },
    /** Turret yaw: PI = folded over the deck toward the back, PI/2 = out over the -z side, -PI/2 = toward the camera side (+z). */
    slewTo(y) { slew.rotation.y = y; },
    /** Outriggers: swing 0..1, feet down 0..1, pads 0..1. */
    out(u, d = 0, p = 0) { legs.forEach((l) => { l.beam.rotation.y = -l.s * (l.f > 0 ? lerp(PI * 0.98, PI * 0.28, u) : lerp(0.02, PI * 0.72, u)) + (l.f > 0 ? 0 : 0); l.foot.position.y = -0.12 * d; l.foot.scale.y = 1; const a = l.beam.rotation.y, r = 2.55; l.pad.visible = p > 0.02 && st.n >= 5; l.pad.position.set(r * Math.cos(a), -0.98 - 0.12 * d + 0.0, -r * Math.sin(a)); l.pad.scale.set(Math.max(0.01, p), 1, Math.max(0.01, p)); }); },
    /** Roll the whole truck about its camera-side wheels. */
    tip(a) { tilt.position.set(0, 0, 0.95); tilt.rotation.x = a; m.position.z = -0.95; },
    /** World position of a point u along boom section i. */
    at(i, u = 1, v = 0) { root.updateMatrixWorld(true); return joints[i].localToWorld(new THREE.Vector3(SEG[i] * u, v, 0)); },
    hoseEnd() { root.updateMatrixWorld(true); return endHose.localToWorld(new THREE.Vector3(0, -2.6, 0)); },
  };
  return api.parts(0);
};
/** Folded for the road: sections stacked in a Z over the deck. */
export const FOLD = [0.06, PI - 0.1, -(PI - 0.1), PI - 0.1];
