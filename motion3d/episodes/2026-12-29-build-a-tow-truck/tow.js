// The ONE tow truck of the video plus its props. Cab points to +x, curb side is +z. Ground y = 0, 1 unit is about 1 metre.
// parts(n): 0 hook-and-chain boom, 1 + wheel-lift fork, 2 flatbed (boom hidden), 3 rotator crane + outriggers (bed hidden), 4 + light bar.
import {THREE, mesh, group, box, cyl, ball, ringGeo, flat} from '../../lib/core.js';
import {truckBase, wheel, DARK, STEEL} from '../../lib/truckbase.js';
import {car} from '../2026-12-24-build-a-concrete-truck/sets.js';
export const RED = 0xe2574c, AMBER = 0xffa52a, CHAIN = 0x4a4766;
const PI = Math.PI, V = (a) => new THREE.Vector3(...a);

/** A stretched cylinder from a to b (world coordinates of the given scene). */
export const rope = (r = 0.04, col = CHAIN) => { const m = mesh(cyl(r, r, 1, 8), col, {line: 2, shadow: false}); m.userData.set = (s, a, b) => { if (m.parent !== s) s.add(m); m.visible = true; const A = V(a), D = V(b).sub(A), l = Math.max(0.01, D.length()); m.position.copy(A).addScaledVector(D, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); m.scale.set(1, l, 1); }; return m; };
const hookMesh = (parent) => { const g = group(parent); mesh(ringGeo(0.16, 0.05, 20, PI * 1.3), STEEL, {parent: g, p: [0, -0.16, 0], r: [0, 0, PI * 0.85], line: 3}); mesh(ball(0.07, 10, 8), STEEL, {parent: g, line: 3}); return g; };

/** A car whose root sits under its REAR wheel, so tilt(a) lifts the nose. Front = +x. */
export const tiltCar = (parent, col) => { const root = group(parent), c = car(root, col, [0.8, 0, 0]); return {root, c, tilt(a) { root.rotation.z = a; }, front: () => c.localToWorld(V([1.3, 0.55, 0]))}; };

export const makeTow = (scene) => {
  const T = truckBase(scene, RED), {root, body} = T;
  // ---- 0 hook-and-chain boom (A-frame at the back)
  const boom = group(body, {p: [-2.75, 1.07, 0]});
  for (const s of [1, -1]) mesh(box(0.16, 2.2, 0.16, 0.04), DARK, {parent: boom, p: [-0.3, 1.0, s * 0.55], r: [s * 0.22, 0, 0.3], line: 3});
  mesh(box(0.7, 0.5, 1.5, 0.06), DARK, {parent: boom, p: [0.2, 0.25, 0], line: 3}); mesh(cyl(0.22, 0.22, 0.5, 20), STEEL, {parent: boom, p: [0.2, 0.75, 0], r: [PI / 2, 0, 0], line: 3});
  const pulley = mesh(cyl(0.2, 0.2, 0.16, 24), STEEL, {parent: boom, p: [-0.62, 2.05, 0], r: [PI / 2, 0, 0], line: 3});
  const chain = rope(0.045), hook = hookMesh(scene); chain.userData.set(scene, [0, 0, 0], [0, 1, 0]);
  const tip = () => pulley.localToWorld(V([0, 0, 0]));
  // ---- 1 wheel-lift fork (slides out of the rear, then rises)
  const fork = group(body, {p: [-3.3, 0.42, 0]}), arm = group(fork);
  const armM = mesh(box(1, 0.2, 0.34, 0.05), DARK, {parent: arm, p: [-0.5, 0, 0], line: 3}), yoke = group(arm, {p: [-1, 0, 0]});
  mesh(box(0.24, 0.18, 2.0, 0.05), STEEL, {parent: yoke, line: 3}); for (const s of [1, -1]) for (const dx of [-0.32, 0.32]) mesh(box(0.1, 0.12, 0.5, 0.03), 0xffd23f, {parent: yoke, p: [dx, 0.02, s * 0.68], line: 3});
  // ---- 2 flatbed (pivot = rear end of the bed)
  const bed = group(root), BL = 5.3;
  mesh(box(BL, 0.18, 2.15, 0.05), 0x8a93a8, {parent: bed, p: [BL / 2, 0, 0], line: 4}); for (const s of [1, -1]) mesh(box(BL, 0.16, 0.12, 0.03), DARK, {parent: bed, p: [BL / 2, 0.14, s * 1.04], line: 3});
  for (let i = 0; i < 7; i++) mesh(box(0.05, 0.02, 1.9, 0.01), 0x6e7690, {parent: bed, p: [0.4 + i * 0.75, 0.1, 0], line: 0, shadow: false});
  mesh(box(0.16, 1.15, 2.1, 0.05), DARK, {parent: bed, p: [BL - 0.05, 0.6, 0], line: 3}); const winch = mesh(cyl(0.2, 0.2, 0.7, 20), 0xffd23f, {parent: bed, p: [BL - 0.3, 0.35, 0], r: [PI / 2, 0, 0], line: 3});
  const cable = rope(0.03, 0x2b2940); const bedA = {k: 0};
  const bedPose = (k) => { bedA.k = k; const a = 0.205 * k, px = -3.6 - 1.6 * k, py = 1.15 - 1.05 * k; bed.position.set(px, py, 0); bed.rotation.set(0, 0, a); bedA.a = a; bedA.p = [root.position.x + px, py]; };
  /** Car on/behind the bed: u = distance of the car centre from the bed's rear end along the bed (u < 1.3: still on the ground behind). */
  const onBed = (tc, u) => { const {a, p: [px, py]} = bedA, rx = u - 0.8; if (u < 1.3) { tc.root.position.set(px + rx, 0, root.position.z); tc.root.rotation.set(0, 0, 0); tc.tilt(u > 0.3 ? a * (u - 0.3) : 0); } else { tc.root.position.set(px + Math.cos(a) * rx - Math.sin(a) * 0.1, py + Math.sin(a) * rx + Math.cos(a) * 0.1, root.position.z); tc.root.rotation.set(0, 0, a); } };
  // ---- 3 rotator: turret, boom, cable, outriggers
  const turret = group(body, {p: [-0.9, 1.07, 0]}); mesh(cyl(0.85, 0.95, 0.35, 32), DARK, {parent: turret, p: [0, 0.17, 0], line: 3});
  const yaw = group(turret, {p: [0, 0.35, 0]}); mesh(box(1.5, 0.9, 1.3, 0.12), 0xffd23f, {parent: yaw, p: [-0.1, 0.45, 0], line: 4}); mesh(box(0.5, 0.5, 0.6, 0.08), 0xbfe9ff, {parent: yaw, p: [0.5, 0.95, 0.45], glow: 0.2, line: 3});
  const pitch = group(yaw, {p: [0.3, 0.75, 0]}); mesh(box(5.6, 0.5, 0.6, 0.1), 0xffd23f, {parent: pitch, p: [-2.6, 0, 0], line: 4}); mesh(box(5.2, 0.12, 0.66, 0.04), DARK, {parent: pitch, p: [-2.6, -0.2, 0], line: 0});
  const ctip = mesh(cyl(0.22, 0.22, 0.7, 20), STEEL, {parent: pitch, p: [-5.45, 0, 0], r: [PI / 2, 0, 0], line: 3}); const ram = mesh(cyl(0.12, 0.12, 1.6, 12), STEEL, {parent: yaw, p: [-0.7, 0.75, 0], r: [0, 0, 0.6], line: 3});
  const ccable = rope(0.05), chook = hookMesh(scene);
  const outs = [0.9, -2.9].flatMap((x) => [1, -1].map((s) => { const g = group(body, {p: [x, 0.85, 0]}), beam = group(g); mesh(box(0.34, 0.3, 1.3, 0.05), 0xffd23f, {parent: beam, p: [0, 0, s * 0.65], line: 3}); const jack = group(beam, {p: [0, 0, s * 1.25]}); mesh(box(0.26, 0.9, 0.26, 0.04), DARK, {parent: jack, p: [0, -0.45, 0], line: 3}); const pad = mesh(box(0.6, 0.08, 0.6, 0.03), STEEL, {parent: jack, p: [0, -0.9, 0], line: 3}); return {beam, jack, pad, s}; }));
  // ---- 4 light bar
  const lbar = group(T.cab, {p: [-0.1, 2.83, 0]}); mesh(box(0.34, 0.1, 1.7, 0.04), DARK, {parent: lbar, line: 3});
  const lamps = [-0.55, -0.2, 0.2, 0.55].map((z, i) => mesh(box(0.3, 0.2, 0.3, 0.06), i % 2 ? AMBER : 0xffd23f, {parent: lbar, p: [0, 0.14, z], glow: 0.3, line: 3}));
  lamps.forEach((l) => (l.material = l.material.clone()));
  const halos = [0, 1].map((i) => { const m = mesh(ball(0.5, 16, 12), AMBER, {parent: lbar, p: [0, 0.2, i ? 0.4 : -0.4], line: 0, shadow: false}); m.material = flat(AMBER, 0.35); m.renderOrder = 5; return m; });

  const A = Object.assign(T, {boom, fork, bed, turret, yaw, pitch, outs, lbar, chain, hook, cable, ccable, chook, winch,
    /** Boom chain from the pulley down to a world point (or straight down by len). */
    hang(s, to) { const a = tip(); const b = to || [a.x, a.y - 1.2, a.z]; chain.userData.set(s, [a.x, a.y - 0.18, a.z], b); hook.visible = true; if (hook.parent !== s) s.add(hook); hook.position.set(b[0], b[1], b[2]); },
    /** Fork: e = how far it slides out (0..1 -> 0..1.25 m), h = lift (m). Returns the world x of the yoke centre. */
    forkAt(e, h = 0) { armM.scale.x = 0.05 + 1.25 * e; armM.position.x = -(0.05 + 1.25 * e) / 2; yoke.position.x = -(0.05 + 1.25 * e); fork.position.y = 0.42 + h; return root.position.x - 3.3 - (0.05 + 1.25 * e); },
    bedPose, onBed,
    winchTo(s, p) { const w = winch.localToWorld(V([0, 0, 0])); cable.userData.set(s, [w.x - 0.1, w.y, w.z], p); },
    /** Rotator: yaw angle, boom pitch (rad, + = up), cable to a world point. */
    crane(s, y, p, to) { yaw.rotation.y = y; pitch.rotation.z = -p; ram.rotation.z = 0.6 + p * 0.5; const a = ctip.localToWorld(V([0, 0, 0])); const b = to || [a.x, Math.max(0.6, a.y - 2.2), a.z]; ccable.userData.set(s, [a.x, a.y - 0.2, a.z], b); chook.visible = true; if (chook.parent !== s) s.add(chook); chook.position.set(...b); },
    legs(k, d = k) { outs.forEach((o) => { o.beam.position.z = o.s * 1.1 * k; o.jack.position.y = 0.5 * (1 - d); }); },
    flash(t) { const on = t >= 0 && Math.floor(t * 4) % 2 === 0; lamps.forEach((l, i) => l.material.emissive?.setScalar((i % 2 ? on : !on) && t >= 0 ? 0.9 : 0.05)); halos.forEach((h, i) => { h.visible = t >= 0 && (i ? on : !on); h.scale.setScalar(1 + 0.15 * Math.sin(t * 25)); }); },
    parts(n) { boom.visible = n === 0 || n === 1; fork.visible = n === 1 || n >= 3; bed.visible = n === 2; turret.visible = n >= 3; outs.forEach((o) => (o.beam.visible = n >= 3)); lbar.visible = n >= 4;
      chain.visible = hook.visible = cable.visible = ccable.visible = chook.visible = false; A.forkAt(0); A.legs(0); yaw.rotation.y = 0; pitch.rotation.z = -0.35; bedPose(0); A.flash(-1); },
  });
  A.parts(0); return A;
};

/** Big rig (cab + box trailer). root = pivot on the ground under its curb-side edge; side(k): 1 = lying on its side, 0 = upright. */
export const bigRig = (scene) => {
  const root = group(scene), inner = group(root, {p: [0, 0, -1.25]}), T = truckBase(inner, 0x3f6cc0);
  const tr = group(inner); mesh(box(8.2, 2.8, 2.4, 0.12), 0xf2f4fa, {parent: tr, p: [-6.6, 2.55, 0], line: 4}); mesh(box(8.2, 0.5, 2.42, 0.05), 0xe2574c, {parent: tr, p: [-6.6, 1.4, 0], line: 0});
  [-8.6, -9.7].forEach((x) => wheel(tr, [x, 0.52, 0]));
  return {root, inner, side(k) { root.rotation.x = (PI / 2) * k; }};
};

/** Model-T-ish old car for the 1910s scene, with optional pole rig. */
export const oldCar = (scene) => {
  const g = group(scene), body = group(g); mesh(box(2.2, 0.5, 1.3, 0.12), 0x2b2940, {parent: body, p: [0.1, 0.85, 0]}); mesh(box(1.0, 0.75, 1.25, 0.1), 0x2b2940, {parent: body, p: [-0.3, 1.45, 0]}); mesh(box(0.9, 0.08, 1.35, 0.03), 0x3a3550, {parent: body, p: [-0.3, 1.85, 0]});
  for (const x of [-0.85, 0.95]) for (const z of [-0.72, 0.72]) { mesh(cyl(0.42, 0.42, 0.12, 24), 0x1b1830, {parent: g, p: [x, 0.42, z], r: [PI / 2, 0, 0], line: 3}); mesh(cyl(0.2, 0.2, 0.14, 12), 0xe8d6a8, {parent: g, p: [x, 0.42, z], r: [PI / 2, 0, 0], line: 2}); }
  const rig = group(g, {p: [-1.0, 1.1, 0]}), poles = [];
  for (const s of [1, -1]) poles.push(mesh(box(0.12, 2.0, 0.12, 0.03), 0xb07a46, {parent: rig, p: [-0.35, 0.9, s * 0.42], r: [s * 0.2, 0, 0.38], line: 3}));
  poles.push(mesh(box(0.12, 1.5, 0.12, 0.03), 0xb07a46, {parent: rig, p: [0.3, 0.65, 0], r: [0, 0, -0.75], line: 3}));
  const pul = mesh(cyl(0.16, 0.16, 0.14, 20), STEEL, {parent: rig, p: [-0.72, 1.8, 0], r: [PI / 2, 0, 0], line: 3});
  return {root: g, rig, poles, pul, tip: () => pul.localToWorld(V([0, 0, 0]))};
};

/** Top-down drivetrain diagram: engine, shafts, centre differential, 4 wheels. front = +x. */
export const drivetrain = (scene) => {
  const g = group(scene), front = group(g, {p: [1.6, 0, 0]}), rear = group(g, {p: [-1.6, 0, 0]}), W = [];
  for (const [a, x] of [[front, 0], [rear, 0]]) { mesh(cyl(0.07, 0.07, 2.4, 10), STEEL, {parent: a, p: [x, 0.45, 0], r: [PI / 2, 0, 0], line: 2}); mesh(box(0.4, 0.34, 0.4, 0.06), 0x6e7690, {parent: a, p: [0, 0.45, 0], line: 3}); for (const s of [1, -1]) { const w = group(a, {p: [0, 0.45, s * 1.25]}); mesh(cyl(0.45, 0.45, 0.3, 24), 0x2b2940, {parent: w, r: [PI / 2, 0, 0], line: 4}); mesh(cyl(0.22, 0.22, 0.32, 5), 0xe9edf5, {parent: w, r: [PI / 2, 0, 0], line: 3}); W.push(w); } }
  mesh(cyl(0.07, 0.07, 3.2, 10), STEEL, {parent: g, p: [0, 0.45, 0], r: [0, 0, PI / 2], line: 2});
  const eng = mesh(box(0.8, 0.6, 0.9, 0.1), 0x3f6cc0, {parent: g, p: [2.3, 0.55, 0], line: 3});
  const diff = mesh(box(0.6, 0.5, 0.6, 0.1), 0xffd23f, {parent: g, p: [0, 0.45, 0], line: 4}); diff.material = diff.material.clone();
  return {root: g, front, rear, W, diff, eng};
};
