// The ONE kart of the video. Nose points to +x, the driver's right is +z. Gains parts and keeps them.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, toon, clamp, lerp} from '../../lib/core.js';

export const STEEL = 0xb9c2d3, GREY = 0x8b93a7, DARK = 0x343150, TIRE = 0x2b2940, RED = 0xe2574c, YELL = 0xffc53a, TEAL = 0x2ec4b6, ORANGE = 0xff8a3d, WHITE = 0xf7f3ea, BLUE = 0x3f7fd8;
export const RX = -1.25, FX = 1.25, RZ = 1.05, FZ = 0.82, KZ = 0.56, RR = 0.42, FR = 0.36, CASTER = 0.4;
const PI = Math.PI, X = new THREE.Vector3(1, 0, 0), V = new THREE.Vector3(), V2 = new THREE.Vector3();

/** A bar of unit length along x that can be stretched between two points of its parent. */
export const bar = (parent, geo, color, o = {}) => mesh(geo, color, {parent, ...o});
export const setBar = (m, a, b) => { V.set(...a); V2.set(...b).sub(V); const l = V2.length(); m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2); m.quaternion.setFromUnitVectors(X, V2.normalize()); m.scale.set(l, 1, 1); };

export const wheel = (parent, r, w, hub, p) => {
  const g = group(parent, {p}), rot = group(g);
  const tire = mesh(cyl(r, r, w, 40), TIRE, {parent: rot, r: [PI / 2, 0, 0], line: 5});
  mesh(cyl(r * 0.56, r * 0.56, w + 0.05, 28), hub, {parent: rot, r: [PI / 2, 0, 0], line: 3});
  mesh(cyl(r * 0.2, r * 0.2, w + 0.1, 16), DARK, {parent: rot, r: [PI / 2, 0, 0], line: 0});
  for (let i = 0; i < 3; i++) mesh(box(r * 0.2, r * 0.42, w + 0.07, 0.02), WHITE, {parent: rot, p: [Math.cos(i * 2.094) * r * 0.3, Math.sin(i * 2.094) * r * 0.3, 0], r: [0, 0, i * 2.094 - PI / 2], line: 0});
  const tread = group(rot), n = 13, blocks = [];
  for (let i = 0; i < n; i++) for (const s of [-1, 1]) { const a = (i + (s > 0 ? 0.5 : 0)) * 2 * PI / n; const b = mesh(box(0.13, 0.1, w * 0.4, 0.02), 0x403d5e, {parent: tread, p: [Math.cos(a) * (r + 0.02), Math.sin(a) * (r + 0.02), s * w * 0.26], r: [0, 0, a - PI / 2], line: 3}); b.userData = {a, r: r + 0.02}; blocks.push(b); }
  g.userData = {rot, tread, tire, r, blocks}; return g;
};

export const makeKart = (scene, C = {}) => {
  const body = C.body ?? ORANGE, tubeCol = C.tube ?? TEAL, suit = C.suit ?? BLUE, hubCol = C.hub ?? YELL;
  const T = group(scene); T.rotation.order = 'YXZ'; const F = group(T), R = group(T), M = group(T);
  /* ---- rear: axle, wheels, engine, chain, clutch, brake ---- */
  mesh(cyl(0.07, 0.07, 2.25, 16), STEEL, {parent: R, p: [RX, RR, 0], r: [PI / 2, 0, 0], line: 4});
  const rw = [1, -1].map((s) => wheel(R, RR, 0.5, hubCol, [RX, RR, s * RZ]));          // [right, left]
  const thickR = mesh(box(0.2, 0.2, 1.1, 0.04), GREY, {parent: R, p: [-1.0, 0.32, 0]}), thinR = mesh(cyl(0.06, 0.06, 1.0, 14), tubeCol, {parent: R, p: [-1.0, 0.32, 0], r: [PI / 2, 0, 0], line: 4});
  for (const s of [1, -1]) mesh(box(0.16, 0.22, 0.12, 0.03), DARK, {parent: R, p: [RX, 0.37, s * 0.5], line: 3});   // axle bearings
  const engine = group(R, {p: [-0.55, 0.42, 0.76]});
  mesh(box(0.6, 0.1, 0.5, 0.03), DARK, {parent: engine, p: [0, 0.02, 0], line: 3});
  mesh(box(0.5, 0.4, 0.42, 0.06), GREY, {parent: engine, p: [0, 0.27, 0]});
  const head = group(engine, {p: [0.2, 0.5, 0], r: [0, 0, -0.5]}); for (let i = 0; i < 4; i++) mesh(box(0.34, 0.045, 0.36, 0.01), STEEL, {parent: head, p: [0, i * 0.075, 0], line: 3});
  mesh(box(0.42, 0.2, 0.4, 0.09), RED, {parent: engine, p: [-0.08, 0.62, 0]}); mesh(cyl(0.05, 0.05, 0.05), DARK, {parent: engine, p: [-0.12, 0.74, 0.06], line: 3});   // fuel tank + cap
  mesh(cyl(0.2, 0.2, 0.1, 24), RED, {parent: engine, p: [0, 0.28, 0.25], r: [PI / 2, 0, 0], line: 4}); mesh(box(0.2, 0.05, 0.05, 0.02), DARK, {parent: engine, p: [0.02, 0.3, 0.32], line: 0});   // pull start
  mesh(cyl(0.1, 0.1, 0.42, 16), STEEL, {parent: engine, p: [-0.42, 0.36, 0], r: [0, 0, 0.2], line: 4}); mesh(cyl(0.035, 0.035, 0.25, 10), DARK, {parent: engine, p: [-0.5, 0.62, 0], line: 3});   // muffler
  const shaftZ = -0.36, es = [0, 0.27, shaftZ];                                           // engine sprocket, in engine space
  mesh(cyl(0.035, 0.035, 0.22, 10), STEEL, {parent: engine, p: [0, 0.27, -0.28], r: [PI / 2, 0, 0], line: 0});
  const plainSp = mesh(cyl(0.085, 0.085, 0.05, 14), DARK, {parent: engine, p: es, r: [PI / 2, 0, 0], line: 3});
  const clutch = group(engine, {p: es}); const drum = group(clutch); mesh(cyl(0.2, 0.2, 0.13, 28), YELL, {parent: drum, r: [PI / 2, 0, 0], line: 4}); mesh(cyl(0.09, 0.09, 0.2, 14), DARK, {parent: drum, r: [PI / 2, 0, 0], line: 3}); for (let i = 0; i < 3; i++) mesh(cyl(0.03, 0.03, 0.15, 8), DARK, {parent: drum, p: [Math.cos(i * 2.094) * 0.12, Math.sin(i * 2.094) * 0.12, 0], r: [PI / 2, 0, 0], line: 0});
  const axSp = group(R, {p: [RX, RR, 0.4]}); mesh(cyl(0.27, 0.27, 0.04, 28), STEEL, {parent: axSp, r: [PI / 2, 0, 0], line: 4}); for (let i = 0; i < 5; i++) mesh(cyl(0.045, 0.045, 0.06, 10), DARK, {parent: axSp, p: [Math.cos(i * 1.257) * 0.16, Math.sin(i * 1.257) * 0.16, 0], r: [PI / 2, 0, 0], line: 0});
  const chain = [1, -1].map((s) => { const m = bar(R, box(1, 0.05, 0.05, 0.01), DARK, {line: 3}); setBar(m, [-0.55, 0.69 + s * 0.085, 0.4], [RX, RR + s * 0.27, 0.4]); return m; });
  const disc = group(R, {p: [RX, RR, -0.42]}); mesh(cyl(0.3, 0.3, 0.035, 32), 0xd9dfeb, {parent: disc, r: [PI / 2, 0, 0], line: 4}); for (let i = 0; i < 8; i++) mesh(cyl(0.03, 0.03, 0.05, 8), DARK, {parent: disc, p: [Math.cos(i * 0.785) * 0.2, Math.sin(i * 0.785) * 0.2, 0], r: [PI / 2, 0, 0], line: 0});
  const caliper = group(R, {p: [RX + 0.26, RR + 0.16, -0.42]}); const pads = [1, -1].map((s) => mesh(box(0.2, 0.2, 0.07, 0.03), RED, {parent: caliper, p: [0, 0, s * 0.07], line: 4})); mesh(box(0.22, 0.08, 0.24, 0.03), RED, {parent: caliper, p: [0, 0.12, 0], line: 4});
  const rearBump = group(R); mesh(box(0.12, 0.3, 2.5, 0.06), body, {parent: rearBump, p: [RX - 0.62, 0.42, 0]}); for (const s of [1, -1]) mesh(cyl(0.04, 0.04, 0.5, 8), DARK, {parent: rearBump, p: [RX - 0.38, 0.36, s * 0.45], r: [0, 0, PI / 2], line: 3});
  /* ---- front: cross bar, kingpins, wheels, steering ---- */
  const thickF = mesh(box(0.2, 0.2, 1.3, 0.04), GREY, {parent: F, p: [FX, 0.32, 0]}), thinF = mesh(cyl(0.06, 0.06, 1.25, 14), tubeCol, {parent: F, p: [FX, 0.32, 0], r: [PI / 2, 0, 0], line: 4});
  const kp = [1, -1].map((s) => {
    const k = group(F, {p: [FX, FR, s * KZ]}), pin = mesh(cyl(0.045, 0.045, 0.56, 10), DARK, {parent: k, line: 3}); mesh(box(0.14, 0.1, 0.16, 0.03), STEEL, {parent: k, p: [0, 0.22, 0], line: 3}); mesh(box(0.14, 0.1, 0.16, 0.03), STEEL, {parent: k, p: [0, -0.2, 0], line: 3});
    const st = group(k); mesh(cyl(0.04, 0.04, FZ - KZ, 8), STEEL, {parent: st, p: [0, 0, s * (FZ - KZ) / 2], r: [PI / 2, 0, 0], line: 3}); mesh(box(0.3, 0.05, 0.06, 0.02), STEEL, {parent: st, p: [-0.15, -0.08, 0], line: 3});
    const w = wheel(st, FR, 0.34, hubCol, [0, 0, s * (FZ - KZ)]); return {k, st, w, pin};
  });
  const tie = mesh(box(0.05, 0.05, 2 * KZ, 0.02), STEEL, {parent: F, p: [FX - 0.3, FR - 0.08, 0], line: 3});
  const col = bar(T, cyl(0.035, 0.035, 1, 10), DARK, {line: 3}); col.geometry = col.geometry.clone().rotateZ(PI / 2); col.children[0] && (col.children[0].geometry = col.geometry);
  const sw = group(M); const swRot = group(sw); mesh(ringGeo(0.24, 0.045, 28), DARK, {parent: swRot, line: 4}); mesh(box(0.42, 0.07, 0.03, 0.02), STEEL, {parent: swRot, line: 0}); mesh(cyl(0.07, 0.07, 0.06, 12), RED, {parent: swRot, r: [PI / 2, 0, 0], line: 3});
  const nose = group(F); mesh(box(0.42, 0.3, 1.5, 0.14), body, {parent: nose, p: [FX + 0.62, 0.36, 0]}); mesh(box(0.2, 0.16, 0.5, 0.06), WHITE, {parent: nose, p: [FX + 0.8, 0.4, 0], line: 3}); for (const s of [1, -1]) mesh(cyl(0.04, 0.04, 0.4, 8), DARK, {parent: nose, p: [FX + 0.3, 0.32, s * 0.3], r: [0, 0, PI / 2], line: 3});
  /* ---- middle: floor, seats, pods, driver ---- */
  mesh(box(1.0, 0.04, 0.8, 0.01), 0xd9dfeb, {parent: M, p: [0.62, 0.24, 0], line: 3});
  const chair = group(M, {p: [-0.5, 0, 0]}); mesh(box(0.66, 0.09, 0.6, 0.03), 0xc98a4e, {parent: chair, p: [0, 1.0, 0]}); mesh(box(0.09, 0.8, 0.6, 0.03), 0xc98a4e, {parent: chair, p: [-0.34, 1.45, 0]}); for (const x of [-0.27, 0.27]) for (const z of [-0.24, 0.24]) mesh(box(0.08, 0.7, 0.08, 0.02), 0xa8683a, {parent: chair, p: [x, 0.64, z], line: 3});
  const seat = group(M, {p: [-0.5, 0, 0]}); mesh(box(0.72, 0.1, 0.74, 0.05), DARK, {parent: seat, p: [0.02, 0.13, 0]}); mesh(box(0.14, 0.72, 0.74, 0.06), DARK, {parent: seat, p: [-0.36, 0.48, 0], r: [0, 0, 0.22]}); for (const s of [1, -1]) mesh(box(0.56, 0.36, 0.08, 0.04), DARK, {parent: seat, p: [-0.06, 0.34, s * 0.37], r: [0, 0, 0.1], line: 4});
  const pods = group(M); for (const s of [1, -1]) { mesh(box(1.25, 0.34, 0.4, 0.15), body, {parent: pods, p: [0.02, 0.4, s * 1.0]}); mesh(box(0.7, 0.05, 0.3, 0.02), WHITE, {parent: pods, p: [0.02, 0.58, s * 1.0], line: 0}); for (const x of [-0.35, 0.4]) mesh(cyl(0.04, 0.04, 0.5, 8), DARK, {parent: pods, p: [x, 0.34, s * 0.66], r: [PI / 2, 0, 0], line: 3}); }
  const fair = mesh(box(0.1, 0.42, 0.56, 0.05), body, {parent: M, p: [0.72, 0.82, 0], r: [0, 0, -0.5]});
  const drv = group(M), torso = group(drv, {p: [0, 0.1, 0]});
  mesh(box(0.42, 0.62, 0.56, 0.16), suit, {parent: torso, p: [0, 0.3, 0]}); mesh(box(0.44, 0.1, 0.58, 0.03), WHITE, {parent: torso, p: [0, 0.42, 0], line: 0});
  const vest = group(torso); mesh(box(0.5, 0.46, 0.64, 0.14), 0x2c2a40, {parent: vest, p: [0, 0.22, 0], line: 4}); for (const s of [1, -1]) mesh(box(0.34, 0.3, 0.06, 0.03), YELL, {parent: vest, p: [0.02, 0.22, s * 0.31], line: 3});
  const headG = group(torso, {p: [0.03, 0.9, 0]}); mesh(ball(0.32, 28, 18), WHITE, {parent: headG, line: 5}); mesh(new THREE.SphereGeometry(0.325, 24, 12, -0.95, 1.9, 1.15, 0.6), 0x2c2a40, {parent: headG, r: [0, PI / 2, 0], line: 0, mat: toon(0x2c2a40, {side: 2})}); mesh(box(0.5, 0.08, 0.12, 0.03), RED, {parent: headG, p: [-0.03, 0.27, 0], line: 0}); mesh(box(0.2, 0.14, 0.3, 0.05), WHITE, {parent: headG, p: [0.24, -0.2, 0], line: 3});
  const legs = [1, -1].map((s) => { const a = bar(M, box(1, 0.17, 0.19, 0.05), suit, {line: 4}), b = bar(M, box(1, 0.15, 0.17, 0.05), suit, {line: 4}), sh = mesh(box(0.26, 0.14, 0.16, 0.05), DARK, {parent: M, line: 3}); return {a, b, sh, s}; });
  const arms = [1, -1].map((s) => { const a = bar(T, box(1, 0.15, 0.16, 0.05), suit, {line: 4}), h = mesh(ball(0.085, 12, 8), DARK, {parent: T, line: 3}); return {a, h, s}; });
  /* ---- main rails: stretched between the front and rear halves so the frame can twist ---- */
  const thickRail = [1, -1].map(() => bar(T, box(1, 0.2, 0.2, 0.04), GREY)), thinRail = [1, -1].flatMap(() => [bar(T, box(1, 0.11, 0.11, 0.05), tubeCol, {line: 4}), bar(T, box(1, 0.1, 0.1, 0.05), tubeCol, {line: 4})]);

  const S = {n: 0, steer: 0, hi: true};
  const loc = (obj, p) => { V.set(...p); obj.localToWorld(V); T.worldToLocal(V); return [V.x, V.y, V.z]; };
  const api = {
    root: T, F, R, M, rw, fw: kp.map((q) => q.w), kp, engine, clutch, drum, disc, caliper, pads, chair, seat, pods, nose, rearBump, fair, drv, torso, headG, vest, sw, chain, axSp, plainSp,
    /** n: 0 frame+engine+wheels, 1 clutch, 2 disc brake, 3 caster, 4 bendy tube frame, 5 low seat, 6 slicks, 7 side pods, 8 rib protector */
    parts(n) {
      S.n = n; clutch.visible = n >= 1; plainSp.visible = n < 1; disc.visible = caliper.visible = n >= 2; kp.forEach((q) => { q.k.rotation.set(0, 0, n >= 3 ? CASTER : 0); q.k.scale.setScalar(1); q.pin.material = toon(n >= 3 ? RED : DARK); });
      const thin = n >= 4; thickR.visible = thickF.visible = !thin; thinR.visible = thinF.visible = thin; thickRail.forEach((m) => (m.visible = !thin)); thinRail.forEach((m) => (m.visible = thin));
      S.hi = n < 5; chair.visible = S.hi; seat.visible = !S.hi; [...rw, ...kp.map((q) => q.w)].forEach((w) => { w.userData.tread.visible = n < 6; w.userData.tire.scale.set(1, 1, 1); w.scale.setScalar(1); w.visible = true; });
      pods.visible = nose.visible = rearBump.visible = fair.visible = n >= 7; vest.visible = n >= 8; drv.visible = true; legs.forEach((l) => (l.a.visible = l.b.visible = l.sh.visible = true)); arms.forEach((a) => (a.a.visible = a.h.visible = true));
      for (const g of [T, F, R, M, engine, clutch, disc, caliper, chair, seat, pods, nose, rearBump, drv, torso, headG, vest, fair]) g.scale.setScalar(1); for (const g of [chair, seat, pods, nose, rearBump, vest, caliper]) g.rotation.set(0, 0, 0);
      engine.position.set(-0.55, 0.42, 0.76); engine.rotation.set(0, 0, 0); disc.position.set(RX, RR, -0.42); caliper.position.set(RX + 0.26, RR + 0.16, -0.42); pads.forEach((p, i) => (p.position.z = (i ? -1 : 1) * 0.07)); chair.position.set(-0.5, 0, 0); seat.position.set(-0.5, 0, 0); pods.position.set(0, 0, 0); nose.position.set(0, 0, 0); rearBump.position.set(0, 0, 0); clutch.position.set(...es); vest.position.set(0, 0, 0);
      T.position.set(0, 0, 0); T.rotation.set(0, 0, 0); T.visible = engine.visible = true; torso.rotation.set(0, 0, 0); headG.rotation.set(0, 0, 0); api.pose();
    },
    /** steer: + turns right (+z). lift: 0..1 raises the inside rear wheel (needs steer for the side, or side given). twist: extra frame twist. drvY: move the driver up */
    pose(o = {}) {
      const {steer = 0, lift = 0, side = Math.sign(steer) || 1, jack = S.n >= 3, drvY = 0, lean = 0} = o; S.steer = steer;
      F.rotation.set(0, 0, 0); F.position.set(0, 0, 0); R.rotation.set(0, 0, 0); R.position.set(0, 0, 0); M.rotation.set(0, 0, 0); M.position.set(0, 0, 0);
      kp.forEach((q) => (q.st.rotation.y = -steer)); tie.position.z = steer * 0.22; swRot.rotation.z = -steer * 2.2;
      T.updateMatrixWorld(true);
      if (jack) { const y = kp.map((q) => loc(q.w, [0, 0, 0])[1]); F.rotation.x = (y[0] - y[1]) / (2 * FZ); F.position.y = FR - (y[0] + y[1]) / 2; }   // both front tyres stay on the road: the low one lifts its corner
      const a = -side * lift * 0.17 + (o.twist || 0); R.rotation.x = a; R.position.y = RZ * Math.abs(Math.sin(a)) * (o.twist ? 0 : 1); if (o.twist) F.rotation.x -= o.twist;
      M.rotation.x = (F.rotation.x + R.rotation.x) / 2; M.position.y = (F.position.y + R.position.y) / 2;
      const hip = [-0.42, (S.hi ? 1.05 : 0.2) + drvY, 0]; drv.position.set(...hip); drv.rotation.x = lean; sw.position.set(...(S.hi ? [0.3, 1.72, 0] : [0.34, 0.98, 0])); sw.rotation.set(0, PI / 2, 0); sw.rotation.order = 'YXZ'; sw.rotation.x = -0.5;
      T.updateMatrixWorld(true);
      [1, -1].forEach((s, i) => { const z = s * 0.45; setBar(thickRail[i], loc(R, [-1.38, 0.32, z]), loc(F, [FX + 0.1, 0.32, z])); const mid = loc(M, [0, 0.32, z * 1.5]), a0 = loc(R, [-1.35, 0.32, z]), b0 = loc(F, [FX, 0.32, z * 1.15]); setBar(thinRail[i * 2], a0, mid); setBar(thinRail[i * 2 + 1], mid, b0); });
      setBar(col, loc(F, [FX - 0.1, 0.34, 0]), loc(sw, [0, 0, 0]));
      legs.forEach((l) => { const h = [hip[0] + 0.12, hip[1] + 0.16, l.s * 0.16], knee = [0.42, hip[1] + (S.hi ? -0.1 : 0.34), l.s * 0.2], foot = S.hi ? [0.5, 0.36, l.s * 0.2] : [1.0, 0.36, l.s * 0.2]; setBar(l.a, h, knee); setBar(l.b, knee, foot); l.sh.position.set(foot[0] + 0.05, foot[1], foot[2]); });
      arms.forEach((q) => { const sh = loc(torso, [0.06, 0.5, q.s * 0.3]), hand = loc(swRot, [q.s * 0.24, 0, 0]); setBar(q.a, sh, hand); q.h.position.set(...hand); });
    },
    roll(d) { rw.forEach((w) => (w.userData.rot.rotation.z = -d / RR)); kp.forEach((q) => (q.w.userData.rot.rotation.z = -d / FR)); axSp.rotation.z = disc.rotation.z = -d / RR; drum.rotation.z = -d / RR * 3; },
    /** hide the driver (and the limbs that live outside the driver group) */
    crew(on) { drv.visible = on; legs.forEach((l) => (l.a.visible = l.b.visible = l.sh.visible = on)); arms.forEach((a) => (a.a.visible = a.h.visible = on)); },
    loc,
  };
  api.parts(0); return api;
};
