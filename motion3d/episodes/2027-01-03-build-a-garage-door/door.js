// The ONE garage door of the video: a wall with an opening, seen from inside the garage (+z) or from the driveway (-z).
// parts(n): 0 one solid panel · 1 four hinged sections · 2 rollers and tracks · 3 torsion spring on a shaft · 4 drums and lift cables
//           5 opener (motor, rail, trolley, arm) · 6 photo eyes · 7 red emergency cord.  set({open: 0..1, ...}) moves it.
import {THREE, mesh, group, box, cyl, ball, extrude, tube, clamp, lerp} from '../../lib/core.js';
export const DW = 6, DH = 5, V = 3.9, R = 1.2, ARC = R * Math.PI / 2, Z0 = 0.2, TRAVEL = 5.45, SH = DH / 4, SHAFT_Y = 5.95, SHAFT_Z = 0.42, RAIL_Y = 6.55;
export const DOORC = 0xf4f1ea, WALLC = 0xf3d9a4, STEEL = 0xb9c2d0, DARK = 0x3a3f55, RED = 0xe2574c, SPRINGC = 0x2f3550, CABLE = 0x7a8499, MOTOR = 0x4f8fe0;
const HALF = Math.PI / 2, UP = new THREE.Vector3(0, 1, 0);
/** point on the track s units from the floor: [y, z] */
export const P = (s) => { if (s <= V) return [s, Z0]; if (s <= V + ARC) { const a = (s - V) / R; return [V + R * Math.sin(a), Z0 + R * (1 - Math.cos(a))]; } return [V + R, Z0 + R + (s - V - ARC)]; };
/** stretch a unit-height cylinder between two points of the same parent */
export const span = (m, a, b) => { const d = b.clone().sub(a), l = d.length() || 0.001; m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.y = l; };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

export const makeDoor = (scene) => {
  const root = group(scene), st = {};
  /* wall with the opening (outside face at z -0.3) */
  const sh = new THREE.Shape(); sh.moveTo(-4.6, 0); sh.lineTo(-DW / 2, 0); sh.lineTo(-DW / 2, DH); sh.lineTo(DW / 2, DH); sh.lineTo(DW / 2, 0); sh.lineTo(4.6, 0); sh.lineTo(4.6, 7.3); sh.lineTo(-4.6, 7.3); sh.closePath();
  const wall = mesh(extrude(sh, 0.3, 0.02), WALLC, {parent: root, p: [0, 0, -0.3]});
  for (const x of [-DW / 2 - 0.12, DW / 2 + 0.12]) mesh(box(0.24, DH + 0.2, 0.42, 0.03), 0xffffff, {parent: root, p: [x, DH / 2 + 0.1, -0.15], line: 3}); mesh(box(DW + 0.48, 0.24, 0.42, 0.03), 0xffffff, {parent: root, p: [0, DH + 0.12, -0.15], line: 3});
  /* 0: one solid panel */
  const slab = group(root); const slabM = mesh(box(DW - 0.06, DH, 0.16, 0.04), DOORC, {parent: slab}); for (const y of [-1.25, 0, 1.25]) mesh(box(DW - 0.5, 0.05, 0.02, 0.01), 0xd9d4c8, {parent: slab, p: [0, y, -0.09], line: 0}); const knob = mesh(box(0.7, 0.14, 0.14, 0.05), DARK, {parent: slab, p: [0, -1.9, 0.14], line: 3});
  /* 1+: four sections */
  const secs = [...Array(4)].map((_, i) => { const g = group(root); mesh(box(DW - 0.06, SH - 0.03, 0.14, 0.03), DOORC, {parent: g}); for (const x of [-1.5, 1.5]) mesh(box(2.3, SH - 0.5, 0.02, 0.01), 0xe6e1d6, {parent: g, p: [x, 0, -0.08], line: 0});
    if (i === 3) for (const x of [-1.5, 1.5]) mesh(box(1.6, 0.5, 0.03, 0.01), 0x9fdcff, {parent: g, p: [x, 0, -0.085], line: 0, glow: 0.3});
    const hinges = group(g); if (i < 3) for (const x of [-2.2, 0, 2.2]) mesh(box(0.3, 0.26, 0.06, 0.02), STEEL, {parent: hinges, p: [x, SH / 2, 0.1], line: 3});
    const rollers = group(g); for (const x of [-DW / 2 - 0.02, DW / 2 + 0.02]) for (const y of i === 0 ? [-SH / 2 + 0.1, SH / 2] : [SH / 2]) mesh(cyl(0.11, 0.11, 0.1, 14), DARK, {parent: rollers, p: [x, y, 0.06], r: [0, 0, HALF], line: 3});
    if (i === 0) mesh(box(DW - 0.06, 0.1, 0.2, 0.04), DARK, {parent: g, p: [0, -SH / 2 + 0.03, 0], line: 0});
    return {g, hinges, rollers}; });
  /* 2: tracks */
  const tracks = group(root); const pts = (x) => [...Array(41)].map((_, i) => { const p = P((i / 40) * (V + ARC + 5.7)); return [x, p[0], p[1] + 0.06]; });
  for (const x of [-DW / 2 - 0.1, DW / 2 + 0.1]) { mesh(tube(pts(x), 0.075, 80), STEEL, {parent: tracks, line: 3}); for (const z of [3.5, 6.6]) mesh(cyl(0.035, 0.035, 7.3 - V - R, 6), STEEL, {parent: tracks, p: [x, (7.3 + V + R) / 2, z], line: 2}); }
  /* 3: shaft and torsion spring */
  const sp = group(root); const shaft = group(sp, {p: [0, SHAFT_Y, SHAFT_Z]}); mesh(cyl(0.07, 0.07, DW + 0.9, 10), STEEL, {parent: shaft, r: [0, 0, HALF], line: 3}); mesh(box(0.1, 0.02, 0.16, 0.005), RED, {parent: shaft, p: [2.2, 0, 0], line: 0}); mesh(box(0.1, 0.02, 0.16, 0.005), RED, {parent: shaft, p: [-2.2, 0, 0], line: 0});
  const helix = (len, turns) => { const p = []; for (let i = 0; i <= turns * 16; i++) { const u = i / (turns * 16), a = u * turns * Math.PI * 2; p.push([(u - 0.5) * len, 0.21 * Math.cos(a), 0.21 * Math.sin(a)]); } return tube(p, 0.055, turns * 20); };
  const coilL = mesh(helix(1.7, 15), SPRINGC, {parent: shaft, p: [-0.95, 0, 0], line: 2}), coilR = mesh(helix(1.7, 15), SPRINGC, {parent: shaft, p: [0.95, 0, 0], line: 2});
  const cone = mesh(cyl(0.3, 0.3, 0.18, 14), 0xd9a441, {parent: shaft, p: [1.9, 0, 0], r: [0, 0, HALF], line: 3}); mesh(cyl(0.3, 0.3, 0.18, 14), 0xd9a441, {parent: shaft, p: [-1.9, 0, 0], r: [0, 0, HALF], line: 3});
  mesh(box(0.3, 0.75, 0.4, 0.04), DARK, {parent: sp, p: [0, SHAFT_Y, 0.2], line: 3});
  const bars = group(shaft, {p: [1.9, 0, 0]}); for (const a of [0, HALF]) { const b = group(bars); b.rotation.x = a; mesh(cyl(0.05, 0.05, 1.5, 8), 0xdfe4ee, {parent: b, p: [0, 0.75, 0], line: 3}); }
  /* 4: drums and cables */
  const dr = group(root); const drums = [-1, 1].map((s) => { const d = group(dr, {p: [s * (DW / 2 + 0.25), SHAFT_Y, SHAFT_Z]}); mesh(cyl(0.3, 0.3, 0.22, 20), 0x8792aa, {parent: d, r: [0, 0, HALF], line: 3}); mesh(box(0.24, 0.5, 0.04, 0.01), DARK, {parent: d, line: 0}); return d; });
  const cables = [-1, 1].map(() => mesh(cyl(0.028, 0.028, 1, 6), CABLE, {parent: dr, line: 2}));
  /* 5: opener */
  const op = group(root); mesh(box(0.14, 0.12, 8.6, 0.03), STEEL, {parent: op, p: [0, RAIL_Y, 4.5], line: 3}); const motor = group(op, {p: [0, RAIL_Y - 0.05, 9.0]}); mesh(box(1.5, 0.7, 1.1, 0.1), MOTOR, {parent: motor}); const bulb = mesh(box(0.7, 0.14, 0.5, 0.05), 0xfff3b0, {parent: motor, p: [0, -0.4, 0], line: 2, glow: 0.8});
  for (const x of [-0.6, 0.6]) mesh(cyl(0.035, 0.035, 0.6, 6), STEEL, {parent: motor, p: [x, 0.6, 0], line: 2});
  const trolley = group(op); mesh(box(0.34, 0.26, 0.5, 0.05), DARK, {parent: trolley, line: 3}); const arm = mesh(cyl(0.05, 0.05, 1, 8), STEEL, {parent: op, line: 3});
  /* 6: photo eyes */
  const eyes = group(root); for (const s of [-1, 1]) { mesh(box(0.2, 0.26, 0.22, 0.04), DARK, {parent: eyes, p: [s * (DW / 2 - 0.02), 0.42, 0.75], line: 3}); mesh(cyl(0.05, 0.05, 0.04, 10), s < 0 ? 0x7dff9a : 0xffd23f, {parent: eyes, p: [s * (DW / 2 - 0.13), 0.42, 0.75], r: [0, 0, HALF], line: 0, glow: 1}); }
  const beam = mesh(cyl(0.03, 0.03, DW - 0.3, 6), 0xff4b4b, {parent: eyes, p: [0, 0.42, 0.75], r: [0, 0, HALF], line: 0, glow: 1, shadow: false});
  /* 7: emergency cord */
  const cord = group(trolley, {p: [0, -0.13, 0]}); mesh(cyl(0.02, 0.02, 0.9, 6), RED, {parent: cord, p: [0, -0.45, 0], line: 0}); mesh(cyl(0.1, 0.06, 0.2, 10), RED, {parent: cord, p: [0, -0.98, 0], line: 3});
  const A = {spring: group(root, {p: [0.95, SHAFT_Y, SHAFT_Z + 0.2]}), drum: group(root, {p: [DW / 2 + 0.25, SHAFT_Y, SHAFT_Z + 0.2]}), track: group(root, {p: [DW / 2 + 0.1, V + R, 2.4]}), eye: group(root, {p: [DW / 2 - 0.1, 0.42, 0.8]}), motor: group(root, {p: [0, RAIL_Y - 0.1, 9.0]}), cable: group(root, {p: [DW / 2 + 0.25, 2.6, Z0 + 0.1]}), hinge: group(root, {p: [0, SH, Z0 + 0.15]})};
  const api = {root, A, st, wall, slab, secs, trolley, cord, motor, bulb, bars, coilL, coilR, shaft, drums, G: {tracks, sp, dr, op, eyes},
    parts(n) { api.n = n; slab.visible = n < 1; secs.forEach((s) => { s.g.visible = n >= 1; s.rollers.visible = n >= 2; }); tracks.visible = n >= 2; sp.visible = n >= 3; dr.visible = n >= 4; op.visible = n >= 5; eyes.visible = n >= 6; cord.visible = n >= 7;
      for (const q of [tracks, sp, dr, op, eyes]) { q.position.set(0, 0, 0); q.scale.setScalar(1); }
      Object.assign(st, {open: 0, lift: 0, swing: 0, flop: 0, beam: false, snap: 0, bars: false, wind: 0, pulled: 0, light: 1}); root.scale.setScalar(1); api.apply(); },
    set(o) { Object.assign(st, o); api.apply(); },
    /** world position of the bottom edge middle of the door */
    bottom() { const p = P(st.open * TRAVEL); return root.localToWorld(V3(0, p[0], p[1])); },
    apply() {
      slab.position.set(0, DH / 2 + st.lift + st.swing * 2.45, Z0 - st.swing * 0.2); slab.rotation.x = st.swing * 1.45;
      if (api.n === 1) { let y = 0, z = Z0; secs.forEach((s, i) => { const th = st.flop * (i % 2 ? -1 : 1) * 1.05 + st.flop * 0.25, dy = Math.cos(th), dz = Math.sin(th); s.g.position.set(0, y + dy * SH / 2 + st.lift * (1 - st.flop), z + dz * SH / 2); s.g.rotation.x = th; y += dy * SH; z += dz * SH; }); }
      else secs.forEach((s, i) => { const a = P(i * SH + st.open * TRAVEL), b = P((i + 1) * SH + st.open * TRAVEL); s.g.position.set(0, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2); s.g.rotation.x = Math.atan2(b[1] - a[1], b[0] - a[0]); });
      const turn = st.open * 7.2 + st.wind; shaft.rotation.x = -turn; drums.forEach((d) => (d.rotation.x = -turn));
      const tight = 1 - st.open; coilL.material.color.setHex(st.snap ? 0x8a2f2f : SPRINGC); coilL.scale.x = coilR.scale.x = 1 - 0.07 * tight; coilR.position.x = 0.95 + st.snap * 0.25; coilR.rotation.z = st.snap * 0.12; coilR.scale.x *= 1 - st.snap * 0.3; bars.visible = !!st.bars;
      const bp = P(st.open * TRAVEL + 0.08); cables.forEach((c, i) => { const s = i ? 1 : -1; c.visible = st.snap < 0.5; span(c, V3(s * (DW / 2 + 0.25), SHAFT_Y - 0.28, SHAFT_Z - 0.05), V3(s * (DW / 2 + 0.25), bp[0], bp[1] + 0.05)); });
      const tp = P(4 * SH + st.open * TRAVEL - 0.1), tz = lerp(1.9, 7.6, st.pulled ? 0 : st.open); trolley.position.set(0, RAIL_Y - 0.18, tz); arm.visible = st.pulled < 0.5; span(arm, V3(0, RAIL_Y - 0.3, tz), V3(0, tp[0], tp[1] + 0.1));
      beam.visible = !!st.beam; bulb.visible = st.light > 0.5; cord.rotation.x = st.pulled * 0.5;
    }};
  api.parts(0); return api;
};
