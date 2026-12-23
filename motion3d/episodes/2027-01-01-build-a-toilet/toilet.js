// The ONE toilet of the video, twice: `makeSlice` is the toilet cut in half from the side (bowl front at -x, tank at +x),
// `makeHero` is the same toilet from outside (front at +z). Both gain parts with parts(n).
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, extrude, poly, tube, clamp, lerp, smooth} from '../../lib/core.js';
export const PORC = 0xf7f4ee, WATER = 0x45b6ff, AIR = 0x2c3454, INK = 0x1b1830, RED = 0xe2574c, STEEL = 0xc3cad8, ORANGE = 0xff9a3d, WAX = 0xffc93f, PVC = 0x8792aa, WOOD = 0xc78a5a;
const HALF = Math.PI / 2;

/* ---------- flat layers on a cut face ---------- */
export const samp = (pts, n = 48) => new THREE.CatmullRomCurve3(pts.map(([x, y]) => new THREE.Vector3(x, y, 0)), false, 'catmullrom', 0.5).getPoints(n).map((v) => [v.x, v.y]);
/** Ribbon of width w along a list of [x, y] points. */
export const band = (pts, w, closed = false) => {
  const g = new THREE.BufferGeometry(), pos = [], idx = [], n = pts.length;
  pts.forEach(([x, y], i) => {
    const a = pts[closed ? (i - 1 + n) % n : Math.max(0, i - 1)], b = pts[closed ? (i + 1) % n : Math.min(n - 1, i + 1)];
    let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy) || 1; dx /= l; dy /= l;
    pos.push(x - dy * w / 2, y + dx * w / 2, 0, x + dy * w / 2, y - dx * w / 2, 0);
    if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k - 1, k + 1, k); }
  });
  if (closed) { const k = n * 2; idx.push(k - 2, k - 1, 0, k - 1, 1, 0); }
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); return g;
};
/** Part of a point list between fractions a and b (by index). */
export const sub = (pts, a, b) => { const n = pts.length - 1, i0 = Math.floor(clamp(a) * n), i1 = Math.ceil(clamp(b) * n); return pts.slice(i0, Math.max(i0 + 2, i1 + 1)); };
export const layer = (geo, color, z, parent, clips) => {
  const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({color, side: THREE.DoubleSide})); if (clips) m.material.clippingPlanes = clips;
  m.position.z = z; parent.add(m); return m;
};
export const shapeGeo = (pts) => new THREE.ShapeGeometry(poly(pts));
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** Stretch a unit-height cylinder mesh between two local points. */
const link = (m, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1]; m.position.set((a[0] + b[0]) / 2, (a[1] + b[1]) / 2, m.position.z); m.scale.y = Math.hypot(dx, dy); m.rotation.z = Math.atan2(dy, dx) - HALF; };

/* ---------- geometry of the cut ---------- */
const OUT = [[-1.15, 0], [-1.25, 0.5], [-1.75, 1.0], [-2.1, 1.6], [-2.2, 2.25], [-2.1, 2.45], [2.55, 2.45], [2.55, 2.0], [2.2, 1.3], [1.95, 0]];
const BOWL = [[-1.95, 2.46], [-1.9, 1.8], [-1.55, 1.1], [-1.0, 0.62], [-0.5, 0.5], [0.0, 0.5], [0.3, 0.75], [0.3, 2.46]];
export const TRAP = samp([[-0.3, 0.72], [0.25, 0.64], [0.62, 0.95], [0.9, 1.45], [1.2, 1.72], [1.5, 1.5], [1.6, 1.0], [1.6, 0.4], [1.6, -0.02]], 60), TW = 0.42;
const iCrown = TRAP.reduce((b, p, i) => (p[1] > TRAP[b][1] ? i : b), 0);
export const WEIR = +(TRAP[iCrown][1] - TW / 2).toFixed(2);                 // resting water level
const UPLEG = TRAP.slice(0, iCrown + 1), DOWNLEG = TRAP.slice(iCrown);
const PASS = samp([[1.3, 2.76], [1.3, 2.4], [1.0, 2.22], [0.55, 2.15], [0.26, 2.12]], 24);
const TANK = rect(0.8, 2.72, 2.4, 4.5);
export const FULL = 3.95, EMPTY = 2.92, OVF = 4.12;

/** What a flush looks like u seconds after the water is let go. */
export const flushState = (u, tank = true) => {
  const e = (a, d) => smooth(clamp((u - a) / d)), S = {};
  S.flap = tank ? e(0, 0.25) - e(2.05, 0.3) : 0; S.tank = lerp(FULL, EMPTY, e(0.1, 2.0)); S.pass = tank && u > 0.15 && u < 2.3;
  S.bowl = lerp(lerp(WEIR, 2.02, e(0.15, 0.5)), 0.86, e(0.95, 1.4));
  S.up = u < 0.6 ? S.bowl : u < 2.35 ? 9 : lerp(1.7, 0.86, e(2.35, 0.3));
  S.da = lerp(2.0, -3, e(0.55, 0.4)); S.db = u < 2.35 ? 9 : lerp(2.0, -3, e(2.35, 0.5)); S.go = e(1.0, 1.25); S.run = u > 0.9 && u < 2.9;
  return S;
};

export const makeSlice = (scene) => {
  const root = group(scene), Z = 0.76, st = {bowl: WEIR, up: WEIR, da: 9, db: -9, tank: FULL, flap: 0, pass: false, straight: false, hand: 0, spill: false, squirt: false, feed: false};
  const P = () => new THREE.Plane(new THREE.Vector3(0, -1, 0), 0), Q = () => new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const cB = P(), cU = P(), cDa = Q(), cDb = P(), cT = P();
  /* floor and drain */
  const floor = mesh(box(7.4, 0.4, 1.4, 0.03), WOOD, {parent: root, p: [0.2, -0.2, 0]});
  const drain = group(root, {p: [1.6, 0, 0]}), DR = [[0, 0.02], [0, -1.75]];
  layer(band(DR, 0.74), INK, Z, drain); layer(band(DR, 0.62), PVC, Z + 0.012, drain); layer(band(DR, 0.42), AIR, Z + 0.024, drain);
  const drainW = layer(band(DR, 0.42), WATER, Z + 0.036, drain);
  const flange = layer(shapeGeo(rect(-0.62, -0.12, 0.62, -0.02)), STEEL, Z + 0.05, drain);
  /* porcelain */
  const body = mesh(extrude(poly(OUT), 1.4, 0.04), PORC, {parent: root, p: [0, 0, -0.7]});
  const inkB = layer(band(BOWL, 0.1), INK, Z, root), airB = layer(shapeGeo(BOWL), AIR, Z + 0.012, root);
  const bowlW = layer(shapeGeo(BOWL), WATER, Z + 0.024, root, [cB]);
  /* v0: straight down */
  const v0 = group(root), ST = [[-0.25, 0.62], [-0.25, -0.02]];
  layer(band(ST, 0.6), INK, Z, v0); layer(band(ST, 0.5), AIR, Z + 0.012, v0); const stW = layer(band(ST, 0.5), WATER, Z + 0.024, v0);
  /* v1: the trapway */
  const v1 = group(root);
  layer(band(TRAP, TW + 0.1), INK, Z, v1); layer(band(TRAP, TW), AIR, Z + 0.012, v1);
  const upW = layer(band(UPLEG, TW), WATER, Z + 0.024, v1, [cU]), downW = layer(band(DOWNLEG, TW), WATER, Z + 0.024, v1, [cDa, cDb]);
  /* tank */
  const tank = group(root);
  mesh(box(1.9, 2.1, 1.4, 0.08), PORC, {parent: tank, p: [1.6, 3.6, 0]});
  const lid = mesh(box(2.1, 0.2, 1.5, 0.08), PORC, {parent: tank, p: [1.6, 4.76, 0]});
  layer(band(TANK, 0.1, true), INK, Z, tank); layer(shapeGeo(TANK), AIR, Z + 0.012, tank); const tankW = layer(shapeGeo(TANK), WATER, Z + 0.024, tank, [cT]);
  layer(band(PASS, 0.3), INK, Z, tank); layer(band(PASS, 0.2), AIR, Z + 0.014, tank); const passW = layer(band(PASS, 0.2), WATER, Z + 0.026, tank);
  /* flapper, handle, chain */
  const fl = group(root), hinge = group(fl, {p: [1.56, 2.8, 0.95]}); mesh(box(0.5, 0.13, 0.5, 0.06), RED, {parent: hinge, p: [-0.27, 0, 0], line: 4});
  mesh(box(0.14, 0.5, 0.16, 0.04), STEEL, {parent: fl, p: [0.6, 4.12, 0.95], line: 3});
  const arm = group(fl, {p: [0.8, 4.12, 0.95]}); mesh(box(0.62, 0.07, 0.07, 0.02), STEEL, {parent: arm, p: [0.31, 0, 0], line: 3});
  const chain = mesh(cyl(0.022, 0.022, 1, 6), 0xdde3ee, {parent: fl, p: [0, 0, 0.95], line: 3});
  /* fill valve with float, supply line */
  const fv = group(root); mesh(cyl(0.09, 0.09, 1.4, 14), 0x55607a, {parent: fv, p: [2.12, 3.42, 0.95], line: 3}); const cap = mesh(box(0.36, 0.2, 0.32, 0.06), 0x3f8fe0, {parent: fv, p: [2.12, 4.2, 0.95], line: 3});
  const float = mesh(box(0.42, 0.3, 0.36, 0.1), ORANGE, {parent: fv, p: [2.12, 3.8, 0.95], line: 3});
  mesh(tube([[2.12, 2.6, 0.75], [2.4, 2.0, 0.8], [2.8, 1.3, 0.6], [3.05, 0.75, 0.5]], 0.06), STEEL, {parent: fv, line: 3}); mesh(cyl(0.09, 0.09, 0.7, 12), STEEL, {parent: fv, p: [3.05, 0.35, 0.5], line: 3}); mesh(box(0.3, 0.2, 0.2, 0.05), 0x3f8fe0, {parent: fv, p: [3.05, 0.72, 0.5], line: 3});
  const feed = mesh(cyl(0.05, 0.05, 1, 8), WATER, {parent: fv, p: [2.36, 3.5, 0.95], line: 0, glow: 0.6, shadow: false});
  /* overflow tube */
  const ov = group(root); mesh(box(0.24, 1.42, 0.24, 0.05), 0xe9edf5, {parent: ov, p: [1.72, 3.42, 0.95], line: 3}); mesh(box(0.14, 0.05, 0.14, 0.01), AIR, {parent: ov, p: [1.72, OVF + 0.02, 0.95], line: 0});
  const spill = mesh(ringGeo(0.17, 0.05, 20), WATER, {parent: ov, p: [1.72, OVF + 0.03, 0.95], r: [HALF, 0, 0], line: 0, glow: 0.7, shadow: false});
  /* refill tube */
  const rf = group(root); mesh(tube([[2.12, 4.3, 0.95], [2.02, 4.44, 0.95], [1.82, 4.44, 0.95], [1.72, 4.22, 0.95]], 0.04, 24), 0x23212f, {parent: rf, line: 3});
  const squirt = mesh(cyl(0.035, 0.035, 0.34, 8), WATER, {parent: rf, p: [1.72, 4.02, 1.09], line: 0, glow: 0.8, shadow: false});
  /* wax ring and the gap it fills */
  const gap = layer(shapeGeo(rect(-1.2, -0.02, 1.98, 0.1)), 0x7a1f2a, Z + 0.05, root);
  const wax = group(root); for (const x of [1.18, 2.02]) layer(shapeGeo(rect(x - 0.2, -0.05, x + 0.2, 0.12)), WAX, Z + 0.06, wax); for (const x of [1.18, 2.02]) layer(band(rect(x - 0.2, -0.05, x + 0.2, 0.12), 0.05, true), INK, Z + 0.07, wax);
  const anchor = (x, y) => group(root, {p: [x, y, 0.8]});
  const A = {trap: anchor(0.55, 0.85), weir: anchor(1.2, 1.72), tank: anchor(1.6, 3.5), flap: anchor(1.3, 2.82), fill: anchor(2.12, 4.2), float: anchor(2.12, 3.8), ovf: anchor(1.72, 4.1), ref: anchor(1.92, 4.44), wax: anchor(1.18, 0.03), bowl: anchor(-0.8, 1.2), hand: anchor(0.6, 4.12), pipe: anchor(1.6, -0.9), rim: anchor(-1.0, 2.4)};
  const api = {root, A, lid, body, st, n: 0, G: {tank, fl, fv, ov, rf, hinge},
    /** 0 bowl over a straight pipe · 1 trap · 2 tank · 3 flapper and handle · 4 fill valve · 5 overflow tube · 6 refill tube. wax(true) adds the wax ring. */
    parts(n) { api.n = n; v0.visible = n < 1; v1.visible = n >= 1; drain.position.x = n < 1 ? -0.25 : 1.6; tank.visible = n >= 2; fl.visible = n >= 3; fv.visible = n >= 4; ov.visible = n >= 5; rf.visible = n >= 6;
      Object.assign(st, {bowl: n < 1 ? 0 : WEIR, up: n < 1 ? 0 : WEIR, da: 9, db: -9, tank: n >= 4 ? FULL : n >= 2 ? FULL : 0, flap: 0, pass: false, straight: false, run: false, hand: 0, spill: false, squirt: false, feed: false});
      wax.visible = false; gap.visible = false; lid.visible = true; lid.position.set(1.6, 4.76, 0); lid.rotation.set(0, 0, 0); tank.position.y = 0; for (const q of [fl, fv, ov, rf]) { q.position.set(0, 0, 0); q.scale.setScalar(1); } api.apply(); },
    wax(on, showGap = false) { wax.visible = on; gap.visible = showGap; },
    set(o) { Object.assign(st, o); api.apply(); },
    apply() {
      stW.visible = st.straight; drainW.visible = st.straight || st.run; passW.visible = st.pass; hinge.rotation.z = -0.95 * st.flap; arm.rotation.z = 0.28 * Math.max(st.hand, st.flap * 0.6);
      const ae = [0.8 + 0.62 * Math.cos(arm.rotation.z), 4.12 + 0.62 * Math.sin(arm.rotation.z)], fe = [1.56 - 0.48 * Math.cos(0.95 * st.flap), 2.84 + 0.48 * Math.sin(0.95 * st.flap)]; link(chain, fe, ae);
      float.position.y = clamp(st.tank - 0.12, 3.0, FULL - 0.12); spill.visible = st.spill; squirt.visible = st.squirt; feed.visible = st.feed;
      if (st.feed) link(feed, [2.34, Math.max(2.75, st.tank)], [2.34, 4.12]);
    },
    /** call after the model is placed and before drawing: puts the water levels into world space */
    sync() { root.updateMatrixWorld(true); const s = root.scale.y, y = root.position.y, L = (v) => y + s * v;
      cB.constant = L(st.bowl); cU.constant = L(st.up); cDa.constant = -L(st.da); cDb.constant = L(st.db); cT.constant = L(st.tank); },
    /** local point u along the way out (0 bowl, 1 below the floor) as a world vector */
    along(u, dz = 0.95) { const k = clamp(u) * (TRAP.length - 1), i = Math.min(TRAP.length - 2, Math.floor(k)), f = k - i; return root.localToWorld(new THREE.Vector3(lerp(TRAP[i][0], TRAP[i + 1][0], f), lerp(TRAP[i][1], TRAP[i + 1][1], f), dz)); },
    at(x, y, z = 0.95) { return root.localToWorld(new THREE.Vector3(x, y, z)); }};
  api.parts(0); return api;
};

/** The same toilet from outside. Front at +z, floor at y 0. */
export const makeHero = (scene) => {
  const root = group(scene), bowl = group(root);
  mesh(lathe([[0, 0], [0.58, 0], [0.62, 0.14], [0.5, 0.75], [0.74, 1.3], [1.0, 1.75], [1.06, 1.97], [0.96, 2.03], [0.8, 1.9], [0, 1.9]], 40), PORC, {parent: bowl, s: [1, 1, 1.28]});
  mesh(ringGeo(0.93, 0.13, 40), PORC, {parent: bowl, p: [0, 2.0, 0], r: [HALF, 0, 0], s: [1, 1.28, 1]});
  const water = mesh(cyl(0.8, 0.8, 0.04, 36), WATER, {parent: bowl, p: [0, 1.93, 0], s: [1, 1, 1.28], line: 0, glow: 0.5, shadow: false});
  const hole = mesh(cyl(0.42, 0.42, 0.05, 28), AIR, {parent: bowl, p: [0, 1.935, -0.2], line: 0, shadow: false});
  const back = group(root);
  mesh(box(1.9, 0.4, 0.9, 0.12), PORC, {parent: back, p: [0, 1.83, -1.3]});
  const tank = group(back, {p: [0, 2.0, -1.35]}); mesh(box(2.1, 1.9, 0.85, 0.14), PORC, {parent: tank, p: [0, 0.95, 0]}); const lid = mesh(box(2.26, 0.2, 1.0, 0.08), PORC, {parent: tank, p: [0, 2.0, 0]});
  const handle = group(tank, {p: [-0.72, 1.55, 0.44]}); mesh(cyl(0.09, 0.09, 0.1, 14), STEEL, {parent: handle, r: [HALF, 0, 0], line: 3}); mesh(box(0.5, 0.1, 0.07, 0.03), STEEL, {parent: handle, p: [0.2, 0, 0.07], line: 3});
  const api = {root, bowl, water, hole, tank, lid, handle, back,
    parts(n) { back.visible = n >= 2; handle.visible = n >= 3; water.visible = n >= 1; hole.visible = n < 1; root.scale.setScalar(1); tank.position.set(0, 2.0, -1.35); tank.scale.set(1, 1, 1); lid.position.y = 2.0; bowl.scale.set(1, 1, 1); bowl.position.set(0, 0, 0); water.scale.set(1, 1, 1.28); water.position.y = 1.93; }};
  api.parts(0); return api;
};
