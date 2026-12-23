// A jet ski that gains its parts. +x is forward, y is up, +z is the rider's right. The waterline is y = 0.
import {THREE, mesh, group, box, ball, cyl, extrude, poly, tube, paint, toon} from '../../lib/core.js';

const PI = Math.PI, X = new THREE.Vector3(1, 0, 0), V = new THREE.Vector3(), V2 = new THREE.Vector3();
export const DK = 0x343150, WHITE = 0xf7f3ea, STEEL = 0xb9c2d3, SKIN = 0xf2c29b, WATER = 0x7fd3f7;
/** stretch a unit-long bar (along x) from point a to point b, both in the bar's parent space */
export const setBar = (m, a, b) => { V.set(...a); V2.set(...b).sub(V); const l = V2.length() || 0.001; m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(X, V2.normalize()); m.scale.set(l, 1, 1); };
const limb = (parent, w, col) => mesh(box(1, w, w, w * 0.45), col, {parent, line: 4});
const outline = (x0, x1, w) => poly([[x0, -w * 0.88], [x1 * 0.35, -w], [x1 * 0.72, -w * 0.72], [x1 * 0.93, -w * 0.3], [x1, 0], [x1 * 0.93, w * 0.3], [x1 * 0.72, w * 0.72], [x1 * 0.35, w], [x0, w * 0.88]]);

/** propeller or impeller: hub with n twisted blades, spins about x */
export const rotor = (parent, r, n, col, o = {}) => {
  const g = group(parent, o); mesh(cyl(r * 0.3, r * 0.3, r * 0.6, 14), DK, {parent: g, r: [0, 0, PI / 2], line: 3});
  for (let i = 0; i < n; i++) { const b = group(g, {r: [i * 2 * PI / n, 0, 0]}); mesh(box(r * 0.16, r * 0.8, r * 0.46, r * 0.06), col, {parent: b, p: [0, r * 0.58, 0], r: [0, 0.6, 0], line: 3}); }
  return g;
};

export const makeSki = (scene, o = {}) => {
  const deckC = o.deck ?? 0xffc53a, vestC = o.vest ?? 0xe2574c, hairC = o.hair ?? 0x6b4229;
  const root = group(scene); root.rotation.order = 'YXZ'; const B = group(root);
  /* hull, deck, seat, handlebars */
  mesh(extrude(outline(-1.5, 1.75, 0.62), 0.5, 0.08), WHITE, {parent: B, r: [PI / 2, 0, 0], p: [0, 0.3, 0]});
  mesh(extrude(outline(-1.36, 1.56, 0.5), 0.14, 0.06), deckC, {parent: B, r: [PI / 2, 0, 0], p: [0, 0.5, 0]});
  mesh(box(0.74, 0.34, 0.62, 0.14), deckC, {parent: B, p: [0.62, 0.66, 0]}); mesh(box(0.36, 0.1, 0.5, 0.04), DK, {parent: B, p: [0.66, 0.86, 0], line: 3});
  mesh(box(1.3, 0.24, 0.44, 0.1), DK, {parent: B, p: [-0.5, 0.64, 0]});
  for (const s of [1, -1]) mesh(box(1.9, 0.07, 0.03, 0.01), DK, {parent: B, p: [-0.3, 0.2, s * 0.625], line: 0});
  const bars = group(B, {p: [0.36, 0.86, 0]}); mesh(box(0.1, 0.24, 0.1, 0.03), DK, {parent: bars, p: [0, 0.06, 0], line: 3}); mesh(box(0.08, 0.08, 0.9, 0.03), STEEL, {parent: bars, p: [0, 0.2, 0], line: 3});
  for (const s of [1, -1]) mesh(cyl(0.06, 0.06, 0.22, 12), DK, {parent: bars, p: [0, 0.2, s * 0.42], r: [PI / 2, 0, 0], line: 3});
  /* 0: the naive version, an outboard engine with an open propeller */
  const out = group(B, {p: [-1.62, 0, 0]}); mesh(box(0.44, 0.5, 0.42, 0.1), 0xe2574c, {parent: out, p: [0, 0.82, 0]}); mesh(box(0.36, 0.12, 0.34, 0.04), DK, {parent: out, p: [0, 1.1, 0], line: 3});
  mesh(box(0.14, 1.0, 0.14, 0.04), STEEL, {parent: out, p: [-0.02, 0.16, 0], line: 4}); mesh(box(0.34, 0.14, 0.16, 0.05), STEEL, {parent: out, p: [-0.06, -0.34, 0], line: 4});
  const prop = rotor(out, 0.3, 3, 0xffc53a, {p: [-0.3, -0.34, 0]});
  /* 1: jet pump: the tube under the stern, with its nozzle */
  const pump = group(B, {p: [-1.5, -0.02, 0]}); mesh(cyl(0.21, 0.21, 0.46, 20), STEEL, {parent: pump, p: [-0.05, 0, 0], r: [0, 0, PI / 2]});
  const noz = group(pump, {p: [-0.3, 0, 0]}); mesh(cyl(0.13, 0.2, 0.3, 20), DK, {parent: noz, p: [-0.13, 0, 0], r: [0, 0, PI / 2]});
  const jet = group(noz, {p: [-0.28, 0, 0]}); mesh(cyl(0.34, 0.1, 1, 16), 0xe9f8ff, {parent: jet, p: [-0.5, 0, 0], r: [0, 0, PI / 2], line: 0, shadow: false, mat: toon(0xe9f8ff, {opacity: 0.88})});
  const intake = mesh(box(0.66, 0.04, 0.36, 0.01), 0x15121f, {parent: B, p: [-0.55, -0.29, 0], line: 0});
  /* 2: intake grate */
  const grate = group(B, {p: [-0.55, -0.325, 0]}); for (let i = 0; i < 4; i++) mesh(box(0.7, 0.035, 0.035, 0.01), STEEL, {parent: grate, p: [0, 0, -0.135 + i * 0.09], line: 3});
  /* 5: reverse bucket (the gate), up = out of the way, down = behind the nozzle */
  const bucket = group(B, {p: [-1.86, 0.2, 0]}); mesh(new THREE.SphereGeometry(0.29, 18, 12, 0, PI), 0xe2574c, {parent: bucket, p: [-0.2, -0.22, 0], r: [0, -PI / 2, 0], mat: toon(0xe2574c, {side: 2}), line: 4});
  for (const s of [1, -1]) mesh(box(0.3, 0.05, 0.04, 0.01), DK, {parent: bucket, p: [-0.08, -0.1, s * 0.27], r: [0, 0, 0.9], line: 3});
  /* 7: the little stream of cooling water */
  const spout = group(B, {p: [-1.15, 0.22, 0.6]}); mesh(tube([[0, 0, 0], [-0.06, 0.07, 0.2], [-0.14, 0.0, 0.4], [-0.22, -0.22, 0.55]], 0.03, 16), WATER, {parent: spout, line: 0, shadow: false});
  /* 8: the "roll this way" sticker on the stern */
  const stickerTex = paint(256, 160, (c, w, h) => { c.fillStyle = '#fff'; c.fillRect(0, 0, w, h); c.strokeStyle = '#1b1830'; c.lineWidth = 10; c.strokeRect(5, 5, w - 10, h - 10); c.strokeStyle = c.fillStyle = '#e2574c'; c.lineWidth = 18; c.lineCap = 'round'; c.beginPath(); c.arc(128, 96, 52, PI * 1.05, PI * 1.95); c.stroke(); c.beginPath(); c.moveTo(196, 64); c.lineTo(150, 78); c.lineTo(188, 110); c.closePath(); c.fill(); });
  const sticker = mesh(new THREE.PlaneGeometry(0.38, 0.24), 0xffffff, {parent: B, p: [-1.592, 0.16, 0.33], r: [0, -PI / 2, 0], line: 0, shadow: false, mat: new THREE.MeshBasicMaterial({map: stickerTex})});
  /* rider */
  const rd = group(B), torso = group(rd, {p: [-0.42, 0.78, 0]}); mesh(box(0.34, 0.6, 0.52, 0.14), vestC, {parent: torso, p: [0, 0.3, 0], line: 4}); mesh(box(0.36, 0.08, 0.54, 0.02), WHITE, {parent: torso, p: [0, 0.3, 0], line: 0});
  const head = group(torso, {p: [0.02, 0.86, 0]}); mesh(ball(0.3, 24, 16), SKIN, {parent: head, line: 4}); mesh(new THREE.SphereGeometry(0.32, 24, 12, 0, 6.3, 0, 1.35), hairC, {parent: head, p: [-0.03, 0.03, 0], line: 4, mat: toon(hairC, {side: 2})});
  for (const s of [-1, 1]) mesh(ball(0.042, 10, 8), DK, {parent: head, p: [0.28, -0.02, s * 0.11], line: 0}); const mouth = mesh(box(0.03, 0.035, 0.13, 0.01), DK, {parent: head, p: [0.275, -0.15, 0], line: 0});
  const thigh = [1, -1].map(() => limb(rd, 0.2, 0x3b5a9a)), shin = [1, -1].map(() => limb(rd, 0.17, SKIN)), upper = [1, -1].map(() => limb(rd, 0.15, vestC)), fore = [1, -1].map(() => limb(rd, 0.13, SKIN));
  const hands = [1, -1].map(() => mesh(ball(0.09, 12, 8), SKIN, {parent: rd, line: 4}));
  /* 6: lanyard: a key on the dash, a coiled cord to the wrist */
  const key = mesh(cyl(0.05, 0.05, 0.1, 12), 0xe2574c, {parent: B, p: [0.3, 0.86, 0.2], line: 3}), cord = mesh(box(1, 0.035, 0.035, 0.012), 0xe2574c, {parent: B, line: 0}), keyOff = mesh(cyl(0.05, 0.05, 0.1, 12), 0xe2574c, {parent: B, line: 3});

  let N = 0;
  const parts = (n) => { N = n; out.visible = n < 1; pump.visible = intake.visible = n >= 1; grate.visible = n >= 2; bucket.visible = n >= 5; key.visible = cord.visible = n >= 6; keyOff.visible = false; spout.visible = false; sticker.visible = n >= 8; rd.visible = true; root.visible = true; pose(); };
  /**
   * steer: -1..1 (+ = right). thrust: length of the jet, 0 = none. bucket: 0 up .. 1 down. spin: propeller angle.
   * bob: time for a gentle bobbing, roll / pitch: extra lean. off: null, or {p, r} of a rider who has left the seat (hull space).
   * pulled: the lanyard key has left the dash. spout: 0..1 cooling stream.
   */
  const pose = (q = {}) => {
    const s = q.steer || 0, bob = q.bob ?? null;
    B.position.y = bob === null ? 0 : 0.03 * Math.sin(bob * 2.2); B.rotation.set((q.roll || 0) + (bob === null ? 0 : 0.03 * Math.sin(bob * 1.7)), 0, (q.pitch || 0) + (bob === null ? 0 : 0.02 * Math.sin(bob * 2.6 + 1)));
    bars.rotation.y = -s * 0.6; noz.rotation.y = s * 0.5; prop.rotation.x = q.spin || 0;
    const th = q.thrust || 0; jet.visible = N >= 1 && th > 0.02; jet.scale.set(Math.max(0.02, th), 0.7 + 0.3 * Math.min(1, th), 0.7 + 0.3 * Math.min(1, th));
    bucket.rotation.z = -1.3 * (1 - (q.bucket || 0));
    spout.visible = N >= 7 && (q.spout ?? 1) > 0.02; spout.scale.setScalar(Math.max(0.02, q.spout ?? 1));
    const off = q.off; rd.position.set(...(off ? off.p : [0, 0, 0])); rd.rotation.set(...(off ? off.r || [0, 0, 0] : [0, 0, 0]));
    torso.rotation.z = off ? 0 : -0.22 - 0.1 * Math.abs(s); torso.rotation.x = off ? 0 : s * 0.12; mouth.scale.set(1, off ? 3 : 1, off ? 0.7 : 1);
    [1, -1].forEach((sd, i) => {
      const hip = [-0.42, 0.8, sd * 0.2], knee = [0.02, 0.8, sd * 0.36], foot = off ? [0.1, 0.4, sd * 0.3] : [-0.02, 0.5, sd * 0.47];
      setBar(thigh[i], hip, knee); setBar(shin[i], knee, foot);
      const c = Math.cos(torso.rotation.z), sn = Math.sin(torso.rotation.z), sh = [-0.42 - sn * 0.52, 0.78 + c * 0.52, sd * 0.3];
      const g = bars.rotation.y, grip = off ? [sh[0] + 0.3, sh[1] + 0.42, sd * 0.5] : [0.36 + Math.sin(g) * sd * 0.42, 1.06, sd * 0.42 * Math.cos(g)];
      const el = [(sh[0] + grip[0]) / 2, (sh[1] + grip[1]) / 2 - 0.1, (sh[2] + grip[2]) / 2 + sd * 0.08];
      setBar(upper[i], sh, el); setBar(fore[i], el, grip); hands[i].position.set(...grip);
    });
    if (q.cord === false) { cord.visible = keyOff.visible = false; key.visible = N >= 6 && q.key !== false; }
    else if (N >= 6) {
      const pulled = !!q.pulled; cord.visible = true; key.visible = !pulled; keyOff.visible = pulled; rd.updateMatrix(); V.set(-0.27, 1.14, 0.2).applyMatrix4(rd.matrix); const w = [V.x, V.y, V.z];
      const k0 = pulled ? [lerpN(w[0], 0.3, 0.25), w[1] - 0.25, lerpN(w[2], 0.2, 0.25)] : [0.3, 0.9, 0.2]; setBar(cord, k0, w); keyOff.position.set(...k0);
    }
  };
  const lerpN = (a, b, k) => a + (b - a) * k;
  const api = {root, B, bars, noz, jet, prop, pump, bucket, grate, intake, spout, sticker, rd, torso, head, key, out, parts, pose, hands};
  parts(0); return api;
};
