// The ONE excavator of the video. It is modelled facing +x inside `m`, and `m` is turned half a turn,
// so on screen it digs to the left (-x) with the cab on the camera side (the cab of a real one is left of the boom).
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, toon, clamp, rnd} from '../../lib/core.js';

export const YEL = 0xffc53a, YEL2 = 0xf0a91f, DARK = 0x343150, STEEL = 0xb9c2d3, GLASS = 0xbfe9ff, DIRT = 0x9a6238, IRON = 0x5a5f7a;
export const LB = 4.0, LS = 2.3, HY = 1.12, PIV = [1.0, 0.68, 0.28];     // boom, stick, deck height, boom foot (house coords)
const UP = new THREE.Vector3(0, 1, 0), V = (x, y, z = 0) => new THREE.Vector3(x, y, z);
const rot = (a, u, v) => [Math.cos(a) * u - Math.sin(a) * v, Math.sin(a) * u + Math.cos(a) * v];

/** Hydraulic cylinder between two points of one parent: dark barrel fixed at a, shiny rod reaching b. */
export const ram = (parent, r = 0.13, rodCol = 0xe9edf5) => {
  const g = group(parent), barrel = mesh(cyl(r, r, 1, 20), DARK, {parent: g, line: 4}), rod = mesh(cyl(r * 0.52, r * 0.52, 1, 14), rodCol, {parent: g, line: 3});
  const eye = [0, 1].map(() => mesh(cyl(r * 0.95, r * 0.95, r * 2.4, 14), DARK, {parent: g, r: [Math.PI / 2, 0, 0], line: 3}));
  g.userData.set = (a, b, bl) => { const d = b.clone().sub(a), L = d.length(); g.position.copy(a); g.quaternion.setFromUnitVectors(UP, d.normalize()); barrel.scale.y = bl; barrel.position.y = bl / 2; const rl = Math.max(0.05, L - bl * 0.6); rod.scale.y = rl; rod.position.y = bl * 0.6 + rl / 2; eye[1].position.y = L; };
  return g;
};

const wheel = (parent, p, r) => {
  const g = group(parent, {p}), spin = group(g);
  mesh(cyl(r, r, 0.56, 28), 0x2b2940, {parent: spin, r: [Math.PI / 2, 0, 0], line: 4}); mesh(cyl(r * 0.52, r * 0.52, 0.6, 20), YEL2, {parent: spin, r: [Math.PI / 2, 0, 0], line: 3});
  for (let i = 0; i < 10; i++) { const a = i * 0.628; mesh(box(0.2, 0.12, 0.58, 0.03), 0x2b2940, {parent: spin, p: [Math.cos(a) * r, Math.sin(a) * r, 0], r: [0, 0, a + Math.PI / 2], line: 3}); }
  g.userData.spin = spin; return g;
};

/* crawler track: a stadium loop; pads ride around it */
const TA = 1.55, TR = 0.42, PER = 4 * TA + 2 * Math.PI * TR, NP = 26;
const loop = (s) => { s = ((s % PER) + PER) % PER; if (s < 2 * TA) return [-TA + s, 0, 0]; s -= 2 * TA; if (s < Math.PI * TR) { const a = s / TR; return [TA + Math.sin(a) * TR, TR - Math.cos(a) * TR, a]; } s -= Math.PI * TR; if (s < 2 * TA) return [TA - s, 2 * TR, Math.PI]; s -= 2 * TA; const a = s / TR; return [-TA - Math.sin(a) * TR, TR + Math.cos(a) * TR, Math.PI + a]; };
const track = (parent, z) => {
  const g = group(parent, {p: [0, 0.06, z]}), sh = new THREE.Shape(); sh.absarc(TA, TR, TR - 0.05, -Math.PI / 2, Math.PI / 2, false); sh.absarc(-TA, TR, TR - 0.05, Math.PI / 2, Math.PI * 1.5, false);
  mesh(extrude(sh, 0.5, 0.02), 0x2b2940, {parent: g, p: [0, 0, -0.25], line: 4});
  for (const x of [-TA, TA]) mesh(cyl(0.3, 0.3, 0.62, 20), IRON, {parent: g, p: [x, TR, 0], r: [Math.PI / 2, 0, 0], line: 3}); for (let i = 0; i < 4; i++) mesh(cyl(0.15, 0.15, 0.6, 12), IRON, {parent: g, p: [-0.95 + i * 0.63, 0.2, 0], r: [Math.PI / 2, 0, 0], line: 3});
  mesh(box(2.6, 0.34, 0.56, 0.06), YEL2, {parent: g, p: [0, TR + 0.02, 0], line: 3});
  const pads = [...Array(NP)].map(() => mesh(box(0.3, 0.1, 0.66, 0.02), 0x4a4866, {parent: g, line: 3}));
  g.userData.move = (d) => pads.forEach((m, i) => { const [x, y, a] = loop(d + (i * PER) / NP); m.position.set(x, y, 0); m.rotation.z = a; });
  g.userData.move(0); return g;
};

export const makeDigger = (scene) => {
  const root = group(scene), tilt = group(root), m = group(tilt, {r: [0, Math.PI, 0]});
  /* ----- undercarriage ----- */
  const under = group(m);
  const wheels = group(under), ws = [[1.35, 0.62], [-1.35, 0.78]].flatMap(([x, r]) => [1, -1].map((s) => wheel(wheels, [x, r, s * 1.12], r)));
  mesh(box(3.3, 0.3, 1.5, 0.08), DARK, {parent: wheels, p: [0, 0.72, 0]}); for (const x of [1.35, -1.35]) mesh(cyl(0.11, 0.11, 2.2, 12), IRON, {parent: wheels, p: [x, x > 0 ? 0.62 : 0.78, 0], r: [Math.PI / 2, 0, 0], line: 3});
  const tracks = group(under), tr = [1, -1].map((s) => track(tracks, s * 1.08)); mesh(box(1.9, 0.36, 2.0, 0.08), DARK, {parent: tracks, p: [0, 0.56, 0]});
  const post = mesh(cyl(0.5, 0.62, 0.36, 28), DARK, {parent: under, p: [0, 0.93, 0]});          // fixed pedestal under the deck
  const ring = group(under, {p: [0, 1.04, 0]}); mesh(ringGeo(0.86, 0.09, 48), STEEL, {parent: ring, r: [Math.PI / 2, 0, 0], line: 4});
  /* ----- house (turns on the ring) ----- */
  const house = group(m, {p: [0, HY, 0]});
  mesh(box(3.5, 0.26, 2.3, 0.08), DARK, {parent: house, p: [-0.3, 0.13, 0]});
  const hood = mesh(box(1.9, 1.05, 2.2, 0.16), YEL, {parent: house, p: [-1.05, 0.78, 0]}); mesh(box(1.5, 0.5, 0.04, 0.02), DARK, {parent: house, p: [-1.05, 0.78, -1.11], line: 0}); for (let i = 0; i < 5; i++) mesh(box(1.3, 0.05, 0.05, 0.01), YEL2, {parent: house, p: [-1.05, 0.6 + i * 0.09, -1.13], line: 0});
  mesh(cyl(0.09, 0.09, 0.7, 12), DARK, {parent: house, p: [-1.5, 1.6, 0.55], line: 3}); mesh(box(1.0, 0.7, 0.9, 0.1), YEL2, {parent: house, p: [0.4, 0.6, 0.62]});   // exhaust, tool box (right side)
  const cab = group(house, {p: [0.72, 0.26, -0.62]}); mesh(box(1.3, 1.75, 1.0, 0.14), YEL, {parent: cab, p: [0, 0.88, 0]});
  mesh(box(0.06, 1.2, 0.8, 0.04), GLASS, {parent: cab, p: [0.66, 1.0, 0], glow: 0.25, line: 4}); mesh(box(0.95, 0.85, 0.06, 0.04), GLASS, {parent: cab, p: [0.05, 1.18, -0.51], glow: 0.25, line: 4}); mesh(box(0.95, 0.85, 0.06, 0.04), GLASS, {parent: cab, p: [0.05, 1.18, 0.51], glow: 0.25, line: 4});
  mesh(box(1.36, 0.1, 1.06, 0.04), DARK, {parent: cab, p: [0, 1.78, 0], line: 3}); mesh(ball(0.09, 10, 8), 0xffa52a, {parent: cab, p: [-0.4, 1.9, 0], glow: 0.7, line: 3});
  const cw = group(house, {p: [-2.42, 0.72, 0]}); mesh(box(0.95, 1.2, 2.3, 0.3), IRON, {parent: cw}); for (const z of [-0.6, 0.6]) mesh(box(0.06, 0.5, 0.5, 0.02), YEL, {parent: cw, p: [-0.48, 0, z], line: 0});
  /* ----- digging arm ----- */
  const armG = group(house, {p: PIV}); for (const z of [-0.3, 0.3]) mesh(box(0.7, 0.9, 0.1, 0.04), DARK, {parent: armG, p: [0.05, -0.2, z], line: 3});
  // 0-1: a giant garden shovel
  const shovel = group(armG); mesh(cyl(0.13, 0.13, 3.6, 14), 0xc98a4b, {parent: shovel, p: [1.7, 0, 0], r: [0, 0, Math.PI / 2]});
  { const s = new THREE.Shape(); s.moveTo(0, -0.55); s.lineTo(0.75, -0.55); s.quadraticCurveTo(1.35, -0.5, 1.5, 0); s.quadraticCurveTo(1.35, 0.5, 0.75, 0.55); s.lineTo(0, 0.55); s.closePath(); mesh(extrude(s, 0.07, 0.02), STEEL, {parent: shovel, p: [3.4, 0.0, 0], r: [Math.PI / 2, 0, 0]}); mesh(cyl(0.17, 0.2, 0.5, 14), STEEL, {parent: shovel, p: [3.3, 0, 0], r: [0, 0, Math.PI / 2], line: 3}); }
  const bolts = [...Array(4)].map((_, i) => mesh(cyl(0.09, 0.09, 0.14, 6), STEEL, {parent: shovel, p: [-0.12 + (i % 2) * 0.42, 0.18 - (i >> 1) * 0.36, 0.2], r: [Math.PI / 2, 0, 0], line: 3})); mesh(box(0.8, 0.7, 0.3, 0.05), DARK, {parent: shovel, p: [0.1, 0, 0], line: 3});
  const ram0 = ram(armG, 0.15);
  // 2+: boom, stick, bucket
  const boom = group(armG); mesh(extrude(poly([[-0.2, -0.26], [0.05, 0.3], [1.75, 0.82], [2.3, 0.78], [LB + 0.1, 0.2], [LB + 0.12, -0.2], [2.1, 0.22], [1.6, 0.2]]), 0.44, 0.04), YEL, {parent: boom, p: [0, 0, -0.22]});
  const stick = group(boom, {p: [LB, 0, 0]}); mesh(extrude(poly([[-0.62, 0.02], [-0.3, 0.3], [0.25, 0.3], [LS + 0.08, 0.15], [LS + 0.08, -0.15], [0.0, -0.24]]), 0.34, 0.04), YEL, {parent: stick, p: [0, 0, -0.17]}); mesh(cyl(0.14, 0.14, 0.6, 14), DARK, {parent: stick, r: [Math.PI / 2, 0, 0], line: 3});
  const bucket = group(stick, {p: [LS, 0, 0]}), BW = 1.05, BP = [[-0.05, 0.38], [0.55, 0.52], [1.0, 0.32], [1.17, -0.15], [1.05, -0.66]];
  for (const z of [-BW / 2, BW / 2 - 0.07]) mesh(extrude(poly([...BP, [0.0, -0.22]]), 0.07, 0.01), IRON, {parent: bucket, p: [0, 0, z], line: 4});
  for (let i = 0; i < BP.length - 1; i++) { const [a, b] = [BP[i], BP[i + 1]], L = Math.hypot(b[0] - a[0], b[1] - a[1]); mesh(box(L + 0.06, 0.08, BW, 0.02), IRON, {parent: bucket, p: [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, 0], r: [0, 0, Math.atan2(b[1] - a[1], b[0] - a[0])], line: 4}); }
  mesh(cyl(0.13, 0.13, BW * 0.7, 14), DARK, {parent: bucket, r: [Math.PI / 2, 0, 0], line: 3});
  const edgeA = Math.atan2(-0.51, -0.12), teeth = [...Array(5)].map((_, i) => { const t = group(bucket, {p: [1.05, -0.66, -0.42 + i * 0.21], r: [0, 0, edgeA]}); mesh(new THREE.ConeGeometry(0.085, 0.36, 4), 0xe9edf5, {parent: t, p: [0.14, 0, 0], r: [0, 0, -Math.PI / 2], s: [1, 1, 0.8], line: 4}); mesh(box(0.14, 0.15, 0.15, 0.02), DARK, {parent: t, p: [-0.03, 0, 0], line: 3}); return t; });
  const dirt = group(bucket, {p: [0.6, -0.12, 0]}); [...Array(9)].map((_, i) => mesh(ball(0.3 + rnd(i) * 0.14, 12, 9), i % 3 ? DIRT : 0x7f4f2c, {parent: dirt, p: [(rnd(i + 3) - 0.5) * 0.7, (rnd(i + 7) - 0.5) * 0.3 - 0.05, (rnd(i + 11) - 0.5) * 0.6], line: 3}));
  const rams = {b1: ram(armG, 0.15), b2: ram(armG, 0.15), s: ram(armG, 0.14), k: ram(armG, 0.12)};
  const st = {A: 0, B: 0, C: 0, n: 0};
  const api = {
    root, tilt, m, under, wheels, tracks, ring, post, house, hood, cab, cw, armG, shovel, bolts, boom, stick, bucket, teeth, dirt, rams, ram0, st,
    /** n: 0 shovel bolted on, 1 + one cylinder, 2 boom/stick/bucket, 3 teeth, 4 counterweight, 5 tracks, 6 swing bearing, 7 swivel joint */
    parts(n) {
      st.n = n; shovel.visible = n < 2; ram0.visible = n === 1; boom.visible = n >= 2; Object.values(rams).forEach((r) => (r.visible = n >= 2)); cw.visible = n >= 4; wheels.visible = n < 5; tracks.visible = n >= 5; ring.visible = n >= 6; teeth.forEach((t) => { t.visible = n >= 3; t.scale.setScalar(1); });
      for (const g of [root, tilt, under, bucket, boom, stick, cw, shovel, cab, hood]) g.scale.setScalar(1); root.position.set(0, 0, 0); root.rotation.set(0, 0, 0); tilt.position.set(0, 0, 0); tilt.rotation.set(0, 0, 0); m.position.set(0, 0, 0); under.position.set(0, 0, 0); house.position.set(0, HY, 0); house.rotation.set(0, 0, 0); cw.position.set(-2.42, 0.72, 0); root.visible = house.visible = under.visible = true; shovel.position.set(0, 0, 0); boom.position.set(0, 0, 0);
      bolts.forEach((b) => (b.visible = true)); api.load(0); api.arm(0.42, -1.25, -2.3); api.crawl(0);
    },
    /** Arm angles in the machine's side view (radians, 0 = straight ahead, + = up): boom, stick, bucket. Before stage 2, A aims the shovel. */
    arm(A, B = st.B, C = st.C) {
      Object.assign(st, {A, B, C}); shovel.rotation.z = A; boom.rotation.z = A; stick.rotation.z = B - A; bucket.rotation.z = C - B;
      const pb = (u, v, z = 0) => V(...rot(A, u, v), z), T1 = rot(A, LB, 0), ps = (u, v) => { const q = rot(B, u, v); return V(T1[0] + q[0], T1[1] + q[1], 0); }, q2 = rot(B, LS, 0), pk = (u, v) => { const q = rot(C, u, v); return V(T1[0] + q2[0] + q[0], T1[1] + q2[1] + q[1], 0); };
      ram0.userData.set(V(0.95, -0.52, 0), pb(1.7, -0.13), 0.9);
      rams.b1.userData.set(V(0.95, -0.52, 0.36), pb(1.85, 0.2, 0.36), 1.0); rams.b2.userData.set(V(0.95, -0.52, -0.36), pb(1.85, 0.2, -0.36), 1.0);
      rams.s.userData.set(pb(1.9, 0.92), ps(-0.55, 0.1), 1.3); rams.k.userData.set(ps(0.3, 0.36), pk(0.22, 0.56), 1.15);
    },
    load(k) { dirt.visible = k > 0.02; dirt.scale.setScalar(Math.max(0.01, k)); },
    swing(a) { house.rotation.y = a; },
    /** Wheels roll / track pads move for d metres of travel (forward = toward the bucket). */
    crawl(d) { ws.forEach((w) => (w.userData.spin.rotation.z = -d / w.position.y)); tr.forEach((t) => t.userData.move(d)); },
    /** Tip about the front contact line: + lifts the back end. */
    tip(a) { const x = st.n >= 5 ? -1.9 : -1.35; tilt.position.set(x, 0, 0); m.position.set(-x, 0, 0); tilt.rotation.z = -a; },
    /** World position of a point given in bucket coordinates (the cutting edge by default). */
    edge(u = 1.05, v = -0.66, z = 0) { root.updateMatrixWorld(true); return bucket.localToWorld(V(u, v, z)); },
    at(obj, u, v, z = 0) { root.updateMatrixWorld(true); return obj.localToWorld(V(u, v, z)); },
  };
  api.parts(0); return api;
};
