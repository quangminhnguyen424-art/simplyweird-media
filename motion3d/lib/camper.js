// The camper who lives in every wrong version of the tent. Front = +z, ground = y 0, about 2.3 high.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, clamp, toon} from './core.js';
const SKIN = 0xf2b98a, DARK = 0x23213a, HAT0 = 0xe2574c, COAT0 = 0x3f8fe0, CREAM = 0xf4f1ea;

/** Head with face controls. gaze(x,y), mood(-1..1), open(0..1) mouth, blink(0..1), chill(0..1) */
export const makeHead = (parent, look = {}) => {
  const HAT = look.hat || HAT0;
  const g = group(parent), skin = new THREE.MeshToonMaterial({color: SKIN, gradientMap: toon(1).gradientMap});
  mesh(ball(0.56, 36, 24), SKIN, {parent: g, s: [1, 0.95, 0.95], mat: skin});
  for (const x of [-0.55, 0.55]) mesh(ball(0.13, 14, 10), SKIN, {parent: g, p: [x, -0.05, 0], mat: skin});
  mesh(lathe([[0.6, 0], [0.61, 0.16], [0.55, 0.36], [0.4, 0.56], [0.2, 0.68], [0, 0.71]], 36), HAT, {parent: g, p: [0, 0.1, -0.02], r: [-0.12, 0, 0]});
  mesh(cyl(0.625, 0.625, 0.2, 36), CREAM, {parent: g, p: [0, 0.18, -0.03], r: [-0.12, 0, 0]});
  const pom = mesh(ball(0.17, 18, 12), CREAM, {parent: g, p: [0, 0.84, -0.12]});
  const nose = mesh(ball(0.115, 18, 12), 0xe99a72, {parent: g, p: [0, -0.1, 0.56], line: 3});
  const eyes = [-0.21, 0.21].map((x) => { const e = group(g, {p: [x, 0.03, 0.47]}); mesh(ball(0.15, 22, 14), 0xffffff, {parent: e, s: [1, 1.12, 0.5], line: 3}); const p = mesh(ball(0.075, 16, 10), DARK, {parent: e, p: [0, 0, 0.06], line: 0}); const lid = mesh(ball(0.165, 22, 14), SKIN, {parent: e, s: [1, 1.12, 0.62], line: 0, mat: skin}); const brow = mesh(box(0.27, 0.07, 0.07, 0.03), 0x6b3f26, {parent: g, p: [x, 0.19, 0.54], line: 0}); return {e, p, lid, brow, s: Math.sign(x)}; });
  const mouth = mesh(ball(0.15, 22, 14), 0x7a2f3a, {parent: g, p: [0, -0.31, 0.45], line: 3, shadow: false});
  const smile = mesh(ringGeo(0.17, 0.028, 22, Math.PI), DARK, {parent: g, p: [0, -0.24, 0.49], r: [0.15, 0, Math.PI], line: 0, shadow: false});
  const cold = new THREE.Color(0x9fc8f0), warm = new THREE.Color(SKIN);
  const api = {g, pom, nose, mouthAt: [0, -0.31, 0.6],
    gaze: (x = 0, y = 0) => eyes.forEach((e) => e.p.position.set(x * 0.07, y * 0.08, 0.06)),
    mood: (m = 0, open = 0) => { eyes.forEach((e) => { e.brow.rotation.z = e.s * (m < 0 ? 0.5 * m : -0.16 * m); e.brow.position.y = 0.2 + 0.07 * Math.abs(m); }); mouth.visible = open > 0.03; mouth.scale.set(0.75 + 0.2 * open, Math.max(0.08, open), 0.4); smile.visible = !mouth.visible; smile.rotation.z = m < -0.1 ? 0 : Math.PI; smile.position.y = m < -0.1 ? -0.38 : -0.24; smile.scale.set(1, clamp(Math.abs(m), 0.12, 1), 1); },
    blink: (k = 0) => eyes.forEach((e) => { e.lid.visible = k > 0.02; e.lid.scale.set(1, 1.12 * Math.max(0.02, k), 0.62); e.lid.position.y = 0.16 * (1 - k); }),
    chill: (k = 0) => skin.color.copy(warm).lerp(cold, k)};
  api.gaze(); api.mood(); api.blink(); return api;
};
/** Standing camper. arms(l, r): angle in radians, 0 = down, PI = straight up; fwd swings them forward. */
export const makeCamper = (parent, look = {}) => {
  const COAT = look.coat || COAT0;
  const root = group(parent), body = group(root);
  mesh(lathe([[0, 0.55], [0.42, 0.55], [0.5, 0.7], [0.48, 1.05], [0.36, 1.4], [0.18, 1.5], [0, 1.5]], 32), COAT, {parent: body});
  mesh(cyl(0.505, 0.505, 0.1, 32), 0xffd23f, {parent: body, p: [0, 0.76, 0], line: 0});
  const legs = [-0.22, 0.22].map((x) => { const l = group(root, {p: [x, 0.62, 0]}); mesh(cyl(0.17, 0.16, 0.5, 18), 0x4a4668, {parent: l, p: [0, -0.25, 0]}); mesh(box(0.34, 0.24, 0.52, 0.11), 0x8a5a3a, {parent: l, p: [0, -0.5, 0.08]}); return l; });
  const arms = [-1, 1].map((s) => { const a = group(body, {p: [s * 0.36, 1.3, 0]}); a.rotation.order = 'YXZ'; mesh(cyl(0.12, 0.13, 0.72, 16), COAT, {parent: a, p: [0, -0.36, 0]}); mesh(ball(0.12, 14, 10), COAT, {parent: a, line: 3}); const h = mesh(ball(0.15, 18, 12), 0xffd23f, {parent: a, p: [0, -0.76, 0]}); return {a, h, s}; });
  const head = makeHead(body, look); head.g.position.set(0, 1.92, 0);
  return {root, body, legs, head, hands: arms.map((x) => x.h),
    arms: (l = 0.15, r = 0.15, fl = 0, fr = 0) => arms.forEach((x, i) => x.a.rotation.set(-(i ? fr : fl), 0, x.s * (i ? r : l))),
    walk: (ph, k = 0.6) => legs.forEach((l, i) => (l.rotation.x = Math.sin(ph + i * Math.PI) * k)), stand: () => legs.forEach((l) => l.rotation.set(0, 0, 0))};
};
/** Camper in a sleeping bag, lying along x with the head at -x. Back on the ground at y 0. */
export const makeSleeper = (parent) => {
  const root = group(parent), bag = group(root);
  const prof = [[0, -1.55], [0.3, -1.5], [0.42, -1.3], [0.5, -0.6], [0.56, 0.3], [0.58, 0.9], [0.5, 1.15], [0.4, 1.2], [0, 1.2]];
  const tubeM = mesh(lathe(prof, 36), 0x6a4fb8, {parent: bag, r: [0, 0, Math.PI / 2], p: [0.35, 0.42, 0]});
  for (const [x, r] of [[-0.35, 0.585], [0.15, 0.555], [0.65, 0.53], [1.15, 0.49]]) mesh(ringGeo(r, 0.022, 32), 0x503a96, {parent: bag, p: [x, 0.42, 0], r: [0, Math.PI / 2, 0], line: 0});
  mesh(ringGeo(0.52, 0.09, 30), 0xffd23f, {parent: bag, p: [-0.82, 0.44, 0], r: [0, Math.PI / 2, 0]});
  const pillow = mesh(box(0.95, 0.3, 1.2, 0.14), CREAM, {parent: root, p: [-1.45, 0.14, 0]});
  const head = makeHead(root); head.g.position.set(-1.38, 0.66, 0.05); head.g.scale.setScalar(0.92);
  const face = (turn = 0.62, sit = 0) => { head.g.rotation.order = 'YXZ'; const z = new THREE.Vector3(0.1 + sit * 0.3, Math.cos(turn), Math.sin(turn)).normalize(), y = new THREE.Vector3(-1, 0, 0), x = new THREE.Vector3().crossVectors(y, z).normalize(); y.crossVectors(z, x); head.g.setRotationFromMatrix(new THREE.Matrix4().makeBasis(x, y, z)); };
  face();
  return {root, bag, tubeM, pillow, head, face};
};
