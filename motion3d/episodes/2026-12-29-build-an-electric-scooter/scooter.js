// The ONE scooter of the video. Front = +x, the camera side = +z (the rider's right hand), ground = y 0. Gains parts and keeps them.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube, toon} from '../../lib/core.js';
export const TEAL = 0x22b8a6, DARK = 0x343150, STEEL = 0xc3cad8, ORANGE = 0xff8a3d, YEL = 0xffd23f, RED = 0xe2574c, GREEN = 0x35c26b;
export const R0 = 0.17, R1 = 0.28, AX = 0.78;      // small hard wheel, big air tyre, half the wheelbase
const HALF = Math.PI / 2;

const wheel = (parent, r, air) => {
  const g = group(parent), rot = group(g);
  mesh(cyl(r, r, air ? 0.2 : 0.13, 32), air ? 0x2b2940 : 0x8b93a7, {parent: rot, r: [HALF, 0, 0], line: 4});
  if (air) { mesh(ringGeo(r - 0.035, 0.05, 32), 0x3d3a57, {parent: rot, p: [0, 0, 0.1], line: 0}); mesh(ringGeo(r - 0.035, 0.05, 32), 0x3d3a57, {parent: rot, p: [0, 0, -0.1], line: 0}); for (let i = 0; i < 10; i++) mesh(box(0.035, 0.05, 0.21, 0.01), 0x4a4668, {parent: rot, p: [Math.cos(i * 0.628) * r, Math.sin(i * 0.628) * r, 0], r: [0, 0, i * 0.628], line: 0}); }
  mesh(cyl(r * 0.58, r * 0.58, air ? 0.22 : 0.15, 24), air ? 0xf4f1ea : 0xe9edf5, {parent: rot, r: [HALF, 0, 0], line: 3});
  for (let i = 0; i < 5; i++) mesh(cyl(r * 0.09, r * 0.09, air ? 0.24 : 0.17, 8), DARK, {parent: rot, p: [Math.cos(i * 1.257) * r * 0.36, Math.sin(i * 1.257) * r * 0.36, 0], r: [HALF, 0, 0], line: 0});
  g.userData.rot = rot; return g;
};

export const makeScooter = (scene) => {
  const root = group(scene), body = group(root); root.rotation.order = 'YZX';
  /* wheels: two sizes of each, only one pair shown */
  const rear = group(root), front = group(body);           // front wheel steers with the stem
  const rS = wheel(rear, R0), rB = wheel(rear, R1, true);
  /* deck */
  const deck = group(body);
  mesh(box(1.12, 0.1, 0.42, 0.04), TEAL, {parent: deck, p: [-0.02, 0.07, 0]});
  mesh(box(0.96, 0.02, 0.34, 0.008), DARK, {parent: deck, p: [-0.04, 0.125, 0], line: 0});          // grip tape
  for (const s of [1, -1]) mesh(box(0.34, 0.07, 0.04, 0.015), TEAL, {parent: deck, p: [-0.66, 0.04, 0.15 * s], line: 4}); // rear fork
  const fender = mesh(ringGeo(1, 0.05, 20, 1.5), DARK, {parent: deck, p: [-AX, 0, 0], r: [0, 0, 0.75], line: 3}); fender.scale.set(1, 1, 3.2);
  mesh(box(0.3, 0.2, 0.1, 0.04), TEAL, {parent: deck, p: [0.6, 0.16, 0], r: [0, 0, 0.55], line: 4});  // neck up to the stem
  /* stem: pivots at the hinge to fold */
  const steer = group(body, {p: [0.72, 0.22, 0]}), stem = group(steer); stem.rotation.order = 'ZYX';
  const LEAN = 0.2, SH = 0.8;
  const col = group(stem, {r: [0, 0, LEAN]});
  mesh(cyl(0.05, 0.055, SH, 18), STEEL, {parent: col, p: [0, SH / 2, 0]});
  const bar = group(col, {p: [0, SH, 0]});
  mesh(cyl(0.04, 0.04, 0.92, 14), DARK, {parent: bar, r: [HALF, 0, 0]});
  for (const s of [1, -1]) mesh(cyl(0.058, 0.058, 0.24, 14), ORANGE, {parent: bar, p: [0, 0, 0.37 * s], r: [HALF, 0, 0], line: 4});
  // fork down to the front axle (does not fold)
  const fork = group(steer);
  for (const s of [1, -1]) mesh(box(0.07, 0.36, 0.04, 0.015), STEEL, {parent: fork, p: [0.03, -0.12, 0.13 * s], r: [0, 0, 0.25], line: 4});
  mesh(cyl(0.075, 0.075, 0.14, 18), DARK, {parent: fork, p: [0, 0.03, 0], line: 4});
  front.position.set(AX, 0, 0); const fS = wheel(front, R0), fB = wheel(front, R1, true);

  /* 0: cordless drill strapped on the back, a rubber roller on the tyre */
  const drill = group(body, {p: [-AX, 0, 0]});
  const roller = mesh(cyl(0.085, 0.085, 0.2, 20), 0x23213a, {parent: drill, p: [0, R0 + 0.085, 0], r: [HALF, 0, 0], line: 4});
  mesh(cyl(0.05, 0.07, 0.16, 16), STEEL, {parent: drill, p: [0, R0 + 0.085, 0.18], r: [HALF, 0, 0], line: 3});            // chuck
  mesh(cyl(0.12, 0.12, 0.42, 22), YEL, {parent: drill, p: [0, R0 + 0.085, 0.46], r: [HALF, 0, 0]});                       // motor body
  mesh(cyl(0.125, 0.125, 0.07, 22), DARK, {parent: drill, p: [0, R0 + 0.085, 0.3], r: [HALF, 0, 0], line: 0});
  mesh(box(0.13, 0.36, 0.14, 0.05), YEL, {parent: drill, p: [0.06, R0 + 0.3, 0.55], r: [0, 0, -0.2]});                      // handle, pointing up
  mesh(box(0.24, 0.13, 0.2, 0.04), DARK, {parent: drill, p: [0.1, R0 + 0.52, 0.55], line: 4});                              // its battery
  const trig = mesh(box(0.05, 0.09, 0.06, 0.02), RED, {parent: drill, p: [-0.02, R0 + 0.22, 0.55], line: 3});
  const straps = [0.38, 0.62].map((z) => mesh(ringGeo(0.135, 0.022, 20), STEEL, {parent: drill, p: [0, R0 + 0.085, z], line: 3}));
  mesh(box(0.1, 0.16, 0.5, 0.02), STEEL, {parent: drill, p: [0.14, R0 - 0.02, 0.3], line: 4});                               // bracket to the deck
  /* 1: hub motor in the back wheel + battery under the deck + a big switch */
  const hub = group(rear); const hubS = mesh(cyl(1, 1, 0.19, 28), ORANGE, {parent: hub, r: [HALF, 0, 0], line: 4}); const hubRot = group(hub);
  for (let i = 0; i < 6; i++) mesh(cyl(0.12, 0.12, 0.21, 8), DARK, {parent: hubRot, p: [Math.cos(i * 1.047) * 0.68, Math.sin(i * 1.047) * 0.68, 0], r: [HALF, 0, 0], line: 0});
  mesh(cyl(0.2, 0.2, 0.24, 12), STEEL, {parent: hub, r: [HALF, 0, 0], line: 3});
  const pack = group(body); mesh(box(0.9, 0.13, 0.36, 0.04), DARK, {parent: pack, p: [-0.03, -0.045, 0]});
  mesh(box(0.2, 0.07, 0.02, 0.01), YEL, {parent: pack, p: [-0.2, -0.045, 0.185], line: 0, glow: 0.3});                      // warning sticker
  const sw = group(bar, {p: [0, 0.06, 0]}); mesh(box(0.14, 0.07, 0.16, 0.02), DARK, {parent: sw, line: 4}); const swLever = group(sw, {p: [0, 0.03, 0]}); mesh(cyl(0.022, 0.022, 0.16, 10), RED, {parent: swLever, p: [0, 0.08, 0], line: 3}); mesh(ball(0.045, 12, 8), RED, {parent: swLever, p: [0, 0.17, 0], line: 3});
  /* 2: controller box on the stem + thumb lever on the right grip */
  const ctrl = group(col, {p: [0.07, 0.36, 0]}); mesh(box(0.1, 0.26, 0.2, 0.03), GREEN, {parent: ctrl}); mesh(box(0.03, 0.08, 0.08, 0.01), DARK, {parent: ctrl, p: [0.055, 0.04, 0], line: 0}); for (const y of [-0.08, -0.04]) mesh(ball(0.018, 8, 6), YEL, {parent: ctrl, p: [0.055, y, 0.05], line: 0, glow: 1});
  const thumb = group(bar, {p: [-0.03, -0.01, 0.22]}); mesh(box(0.07, 0.07, 0.08, 0.02), DARK, {parent: thumb, line: 3}); const thumbLever = group(thumb, {p: [-0.02, -0.02, 0]}); mesh(box(0.13, 0.035, 0.07, 0.015), GREEN, {parent: thumbLever, p: [-0.06, 0, 0], line: 3});
  /* 6: disc brake on the front wheel + lever on the left grip */
  const disc = group(front); const discRot = group(disc); mesh(cyl(0.2, 0.2, 0.02, 28), 0xe9edf5, {parent: discRot, p: [0, 0, 0.135], r: [HALF, 0, 0], line: 3}); for (let i = 0; i < 8; i++) mesh(cyl(0.022, 0.022, 0.03, 8), 0x8b93a7, {parent: discRot, p: [Math.cos(i * 0.785) * 0.14, Math.sin(i * 0.785) * 0.14, 0.135], r: [HALF, 0, 0], line: 0});
  const caliper = mesh(box(0.11, 0.13, 0.09, 0.03), RED, {parent: disc, p: [-0.09, 0.15, 0.135], r: [0, 0, 0.5], line: 4});
  const lever = group(bar, {p: [0.02, 0, -0.22]}); mesh(box(0.06, 0.06, 0.07, 0.02), DARK, {parent: lever, line: 3}); const leverArm = group(lever); mesh(box(0.035, 0.035, 0.26, 0.012), STEEL, {parent: leverArm, p: [0.06, 0, -0.12], line: 3});
  /* 7: battery management board on the side of the pack */
  const bms = group(pack, {p: [0.2, -0.045, 0.19]}); mesh(box(0.26, 0.1, 0.03, 0.01), GREEN, {parent: bms, line: 3}); mesh(box(0.07, 0.05, 0.02, 0.005), DARK, {parent: bms, p: [-0.04, 0, 0.02], line: 0}); const led = mesh(ball(0.02, 8, 6), 0x8ef06a, {parent: bms, p: [0.08, 0.01, 0.02], line: 0, glow: 1});
  /* 8: folding hinge   9: safety latch */
  const hinge = group(steer); mesh(box(0.17, 0.13, 0.17, 0.03), YEL, {parent: hinge, p: [0, 0.06, 0]}); mesh(cyl(0.035, 0.035, 0.22, 10), DARK, {parent: hinge, p: [-0.03, 0.08, 0], r: [HALF, 0, 0], line: 3});
  const hLever = mesh(box(0.05, 0.2, 0.06, 0.02), YEL, {parent: stem, p: [0.1, 0.22, 0], r: [0, 0, 0.12], line: 3});
  const latch = group(stem, {p: [-0.02, 0.18, 0]}); mesh(ringGeo(0.075, 0.028, 18), RED, {parent: latch, r: [HALF, 0, 0], line: 3}); mesh(box(0.07, 0.07, 0.05, 0.015), RED, {parent: latch, p: [0.1, 0, 0], line: 3});

  let rad = R0, dist = 0;
  const api = {
    root, body, rear, front, deck, steer, stem, col, bar, drill, roller, trig, straps, hub, pack, sw, swLever, ctrl, thumb, thumbLever, disc, caliper, lever, leverArm, bms, led, hinge, hLever, latch,
    get r() { return rad; },
    /** n = parts fitted: 0 drill, 1 hub motor + switch, 2 controller + thumb lever, 4 air tyres, 6 disc brake, 7 battery board, 8 hinge, 9 safety latch */
    parts(n) {
      const big = n >= 4; rad = big ? R1 : R0;
      rS.visible = fS.visible = !big; rB.visible = fB.visible = big; rear.position.set(-AX, rad, 0); body.position.set(0, rad, 0); body.rotation.set(0, 0, 0); fender.scale.set(rad + 0.06, rad + 0.06, 3.2);
      drill.visible = n === 0; drill.position.set(-AX, 0, 0); drill.rotation.set(0, 0, 0); drill.scale.setScalar(1);
      hub.visible = pack.visible = n >= 1; hub.scale.setScalar(1); hubS.scale.set(rad * 0.74, 1.45, rad * 0.74); hubRot.scale.set(rad * 0.74, rad * 0.74, 1.45); pack.position.set(0, 0, 0); pack.scale.setScalar(1);
      sw.visible = n === 1; swLever.rotation.set(0, 0, 0.6); ctrl.visible = thumb.visible = n >= 2; ctrl.scale.setScalar(1); ctrl.position.set(0.07, 0.36, 0); thumb.scale.setScalar(1); thumbLever.rotation.set(0, 0, 0);
      disc.visible = lever.visible = n >= 6; disc.scale.setScalar(1); disc.position.set(0, 0, 0); caliper.position.set(-0.09, 0.15, 0.135); leverArm.rotation.set(0, 0, 0); lever.scale.setScalar(1);
      bms.visible = n >= 7; bms.scale.setScalar(1); bms.position.set(0.2, -0.045, 0.19); led.material.color.set(0x8ef06a); led.material.emissive.set(0x8ef06a);
      hinge.visible = hLever.visible = n >= 8; hinge.scale.setScalar(1); latch.visible = n >= 9; latch.scale.setScalar(1); latch.position.set(-0.02, 0.18, 0);
      stem.rotation.set(0, 0, 0); stem.position.set(0, 0, 0); steer.rotation.set(0, 0, 0); front.rotation.set(0, 0, 0); front.position.set(AX, 0, 0);
      root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); root.scale.setScalar(1); root.visible = true; api.roll(0);
    },
    /** distance rolled (both wheels); spin(turns) adds extra turns to the back wheel only (wheelspin, roller) */
    roll(d, extra = 0) { dist = d; for (const w of [rS, rB]) w.userData.rot.rotation.z = -d / rad - extra; for (const w of [fS, fB]) w.userData.rot.rotation.z = -d / rad; hubRot.rotation.z = -d / rad - extra; discRot.rotation.z = -d / rad; roller.rotation.y = (d / 0.085 + extra * rad / 0.085); },
    /** k 0..1: stem folds back onto the deck */
    fold(k) { stem.rotation.z = k * 1.36; },
    turn(a) { steer.rotation.y = a; front.position.set(AX * Math.cos(a) + 0.72 * (1 - Math.cos(a)), 0, -Math.sin(a) * (AX - 0.72)); front.rotation.y = a; },
    throttle(k) { thumbLever.rotation.z = -0.5 * k; }, brake(k) { leverArm.rotation.y = -0.35 * k; },
    /** world point on the handlebar, s = +1 right grip, -1 left */
    grip(s, v = new THREE.Vector3()) { return bar.localToWorld(v.set(0, 0.02, 0.37 * s)); },
    deckTop() { return rad + 0.135; },
    /** where the middle of the handlebar is, in scooter units from the ground point under the deck centre */
    barAt() { return [0.72 - Math.sin(LEAN) * SH, rad + 0.22 + Math.cos(LEAN) * SH]; },
  };
  api.parts(0); return api;
};
