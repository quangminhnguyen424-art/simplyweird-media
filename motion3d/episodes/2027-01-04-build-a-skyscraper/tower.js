// Toy skyscraper for "If you build a skyscraper": 20 floors stand in for 100. Every part is driven by set({...}).
import {THREE, clamp, lerp, rnd, mesh, group, box, ball, cyl, arrow} from '../../lib/core.js';
import {plane} from '../2026-12-31-build-an-excavator/sets.js';

export const N = 20, FH = 0.55, TW = 3.2, TD = 2.2, CW = 1.1, CD = 0.9, HT = N * FH, BALLY = 17.6 * FH;
export const STEEL = 0xe8573a, GLASS = 0x8fd3f4, CONC = 0xb9bec9, SLAB = 0xeef0f5, BRICK = 0xb5523a, GOLD = 0xffc53a, DARK = 0x2c2a40, RED = 0xff4b4b, GRN = 0x35c26b, BLUE = 0x3fa4ee;
const UP = new THREE.Vector3(0, 1, 0);
/** Stretch a unit-height cylinder (or box) between two points. */
export const link = (m, a, b) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), d = vb.clone().sub(va), len = d.length(); m.position.copy(va).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(UP, d.normalize()); m.scale.set(1, Math.max(0.001, len), 1); };

export const makeTower = (scene) => {
  const root = group(scene), fl = [];
  for (let i = 0; i < N; i++) {
    const g = group(root, {p: [0, i * FH, 0]});
    const slab = mesh(box(TW, 0.09, TD, 0.02), SLAB, {parent: g, p: [0, 0.045, 0], line: 3});
    const cols = group(g); for (const x of [-TW / 2 + 0.08, -0.95, 0.95, TW / 2 - 0.08]) for (const z of [-TD / 2 + 0.08, TD / 2 - 0.08]) mesh(box(0.13, FH, 0.13, 0.02), STEEL, {parent: cols, p: [x, FH / 2, z], line: 3});
    const core = mesh(box(CW, FH + 0.02, CD, 0.02), CONC, {parent: g, p: [0, FH / 2 + 0.05, 0], line: 3});
    const gl = group(g), front = mesh(box(TW + 0.06, FH - 0.07, 0.05, 0.01), GLASS, {parent: gl, p: [0, FH / 2 + 0.05, TD / 2 + 0.03], line: 3});
    mesh(box(TW + 0.06, FH - 0.07, 0.05, 0.01), GLASS, {parent: gl, p: [0, FH / 2 + 0.05, -TD / 2 - 0.03], line: 3});
    for (const s of [-1, 1]) mesh(box(0.05, FH - 0.07, TD + 0.06, 0.01), GLASS, {parent: gl, p: [s * (TW / 2 + 0.03), FH / 2 + 0.05, 0], line: 3});
    const brick = mesh(box(TW + 0.1, FH, TD + 0.1, 0.03), i % 2 ? BRICK : 0xa8492f, {parent: g, p: [0, FH / 2, 0], line: 4});
    for (let k = 0; k < 4; k++) mesh(box(0.3, 0.3, 0.04, 0.02), 0x3a3550, {parent: brick, p: [-1.2 + k * 0.8, 0, TD / 2 + 0.06], line: 0});
    fl.push({g, slab, cols, core, gl, front, brick});
  }
  const roof = mesh(box(TW + 0.1, 0.14, TD + 0.1, 0.03), 0xd5d9e2, {parent: root, p: [0, HT + 0.07, 0], line: 3});
  const mast = mesh(cyl(0.05, 0.09, 1.6, 10), 0xd5d9e2, {parent: roof, p: [0, 0.85, 0], line: 3});
  /* elevators */
  const shafts = [-0.33, 0, 0.33].map((x) => mesh(box(0.26, HT - 0.2, 0.03, 0.01), 0x4a4f6a, {parent: root, p: [x, HT / 2, CD / 2 + 0.03], line: 0}));
  const cars = [0xffd23f, 0x35c26b, 0xff8a3d].map((c, i) => mesh(box(0.29, 0.46, 0.14, 0.04), c, {parent: root, p: [-0.33 + i * 0.33, 0.3, CD / 2 + 0.1], line: 3, glow: 0.25}));
  const eat = [-1, 1].map((s) => mesh(box(1, HT - 0.2, 0.06, 0.02), 0xff7b7b, {parent: root, line: 3}));
  /* water */
  const pipe = mesh(cyl(0.045, 0.045, HT, 10), 0x7d8296, {parent: root, p: [0.75, HT / 2, 0.62], line: 3});
  const water = mesh(cyl(0.085, 0.085, 1, 12), BLUE, {parent: root, line: 3, glow: 0.35});
  const pumps = [0, 7, 14].map((f) => { const g = group(root, {p: [0.75, f * FH + 0.3, 0.72]}); mesh(box(0.42, 0.34, 0.3, 0.06), 0x2f6fd0, {parent: g, line: 3}); mesh(cyl(0.1, 0.1, 0.34, 12), 0xdfe5ef, {parent: g, p: [0, 0, 0.12], r: [Math.PI / 2, 0, 0], line: 3}); return g; });
  /* tuned mass damper */
  const tmd = group(root), bl = mesh(ball(0.6, 32, 20), GOLD, {parent: tmd, line: 4});
  for (let k = 0; k < 5; k++) mesh(cyl(0.6 * Math.cos((k - 2) * 0.42) + 0.012, 0.6 * Math.cos((k - 2) * 0.42) + 0.012, 0.03, 32), 0xd99a1f, {parent: bl, p: [0, 0.6 * Math.sin((k - 2) * 0.42), 0], line: 0});
  const cables = [...Array(4)].map(() => mesh(cyl(0.025, 0.025, 1, 8), DARK, {parent: tmd, line: 0}));
  const pist = [...Array(2)].map(() => [mesh(cyl(0.07, 0.07, 1, 10), 0x7d8296, {parent: tmd, line: 3}), mesh(cyl(0.035, 0.035, 1, 10), 0xdfe5ef, {parent: tmd, line: 3})]);

  const S = {};
  const T = {root, fl, roof, cars, ball: bl, pumps, S,
    set(o) { Object.assign(S, o); const sx = (i) => S.sway * ((i + 1) / N) ** 2;
      const n = Math.ceil(S.floors) - 1, fr = S.floors - n;
      fl.forEach((f, i) => { f.g.visible = i < S.floors; f.g.position.set(sx(i), i * FH + (i === n && fr < 1 ? 5 * (1 - fr) ** 2 : 0), 0);
        const atr = S.ball && i >= 16; f.brick.visible = !!S.brick; f.slab.visible = !S.brick && !(S.ball && (i === 17 || i === 18)); f.cols.visible = !S.brick && S.frame > i / N;
        f.core.visible = !S.brick && i < S.core * N && !atr; f.gl.visible = !S.brick && i < S.glass * N; f.front.visible = !!S.front; });
      roof.visible = !S.brick && S.roof && S.floors >= N; roof.position.x = S.sway; mast.visible = true;
      root.position.y = -S.sink; root.rotation.z = S.tilt;
      const showCore = !S.brick && S.core >= 0.99;
      const capH = S.ball ? 16 * FH : HT; shafts.forEach((m) => { m.visible = showCore && S.shafts; m.scale.y = (capH - 0.2) / (HT - 0.2); m.position.y = capH / 2; }); cars.forEach((m, i) => { const c = S.car[i]; m.visible = showCore && !!c; if (c) m.position.set(-0.33 + i * 0.33 + sx(c / FH), c + 0.25, CD / 2 + 0.1); });
      eat.forEach((m, i) => { const s = i ? 1 : -1, w = S.eat * 0.72; m.visible = S.eat > 0.02; m.scale.x = Math.max(0.01, w); m.position.set(s * (0.5 + w / 2), HT / 2, CD / 2 + 0.3); });
      pipe.visible = S.pipe; pipe.scale.y = capH / HT; pipe.position.y = capH / 2; const wl = Math.min(S.water, capH - 0.1); water.visible = S.pipe && wl > 0.02; water.scale.y = Math.max(0.01, wl); water.position.set(0.75, wl / 2, 0.62); pumps.forEach((p, i) => (p.visible = S.pipe && S.pumps > i));
      tmd.visible = !!S.ball; if (S.ball) { const cx = S.sway, bx = cx + S.ballX, by = BALLY + S.ballY; bl.position.set(bx, by, 0);
        cables.forEach((m, i) => { const a = i % 2 ? 1 : -1, b = i < 2 ? 1 : -1; link(m, [cx + a * 0.45, HT, b * 0.35], [bx + a * 0.3, by + 0.5, b * 0.25]); });
        pist.forEach(([o1, i1], i) => { const s = i ? 1 : -1, a = [cx + s * 1.3, 16 * FH + 0.12, 0.45], b = [bx + s * 0.42, by - 0.4, 0.3], m = a.map((v, k) => lerp(v, b[k], 0.55)); link(o1, a, m); link(i1, m, b); o1.visible = i1.visible = S.pist; }); }
      return T; },
    /** Reset to a given build stage: 0 brick stack, 1 steel frame, 2 + glass, 3 + core, 4 + elevators, 5 + water, 6 + ball. */
    parts(k) { return T.set({floors: N, brick: k === 0, frame: 1, glass: k >= 2 ? 1 : 0, core: k >= 3 ? 1 : 0, front: true, roof: k >= 1, sway: 0, sink: 0, tilt: 0, shafts: k >= 4, car: [0, 0, 0], eat: 0, pipe: k >= 5, water: k >= 5 ? HT - 0.3 : 0, pumps: k >= 5 ? 3 : 0, ball: k >= 6, ballX: 0, ballY: 0, pist: true}); },
    top(dy = 0) { return new THREE.Vector3(S.sway + root.position.x, HT + dy - S.sink, 0); },
  };
  T.parts(0); return T;
};

/** A friendly city block: plaza, road, low neighbours, clouds. Camera always stays on the +z side. */
export const city = (scene, o = {}) => {
  const g = group(scene), cols = o.cols || [0xf4b6a0, 0xf7d58b, 0xb9d7f0, 0xc9b8ea, 0xa7dcc0, 0xf2a7b8];
  plane(g, 400, 300, o.ground || 0x9fd487, [0, -0.03, -60]); plane(g, 16, 11, 0xd5d9e2, [0, -0.01, 0]); plane(g, 400, 3.2, 0x7d8296, [0, -0.005, 7.4]);
  for (let i = 0; i < 40; i++) plane(g, 1, 0.1, 0xffffff, [-60 + i * 3, 0, 7.4], {shadow: false});
  for (let i = 0; i < 16; i++) { const x = -34 + i * 4.5 + rnd(i) * 1.5, h = 2.5 + rnd(i + 5) * 6.5, z = -13 - rnd(i + 9) * 12; const b = mesh(box(3, h, 3, 0.06), cols[i % cols.length], {parent: g, p: [x, h / 2, z], line: 3});
    for (let r = 0; r < Math.floor(h / 1.1); r++) for (let c = 0; c < 3; c++) mesh(box(0.45, 0.5, 0.04, 0.02), 0xfdfdfd, {parent: b, p: [-0.9 + c * 0.9, -h / 2 + 0.8 + r * 1.1, 1.52], line: 0, shadow: false}); }
  for (const [x, z, h, c] of [[-9.5, -3, 3.2, 0], [9.5, -4, 4.2, 2], [-13, 1, 2.2, 4], [13.5, 0, 2.6, 5]]) mesh(box(3, h, 3, 0.06), cols[c], {parent: g, p: [x, h / 2, z], line: 3});
  for (let i = 0; i < 8; i++) { const x = (i < 4 ? -1 : 1) * (5.6 + (i % 4) * 2.1), z = 3.6 + rnd(i) * 1.2; mesh(cyl(0.09, 0.11, 0.7, 8), 0x8a5a3a, {parent: g, p: [x, 0.35, z], line: 3}); mesh(ball(0.55, 14, 10), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [x, 1.05, z], line: 3}); }
  for (const [x, y, z, s] of [[-12, 17, -40, 3], [11, 21, -44, 3.4], [2, 26, -50, 3.8], [-24, 23, -48, 3], [25, 15, -44, 2.6]]) for (let k = 0; k < 3; k++) mesh(ball(s * (0.8 - Math.abs(k - 1) * 0.2), 16, 10), o.cloud || 0xffffff, {parent: g, p: [x + (k - 1) * s * 0.9, y - Math.abs(k - 1) * 0.3 * s, z], line: 0, shadow: false});
  return g;
};
export {arrow, clamp};
