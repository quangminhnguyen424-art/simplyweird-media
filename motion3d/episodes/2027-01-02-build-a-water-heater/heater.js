// The ONE water heater of the video, twice: `makeCut` is a gas storage-tank heater cut in half (flat layers on the cut face),
// `makeHero` is the same heater from outside. Both gain parts with parts(n). Floor at y 0, tank axis at x 0.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, tube, clamp, lerp} from '../../lib/core.js';
import {band, layer, shapeGeo} from '../2027-01-01-build-a-toilet/toilet.js';
export const JACKET = 0xe8edf4, STEELC = 0x6b7488, FOAM = 0xffe39a, COLD = 0x3fa9ff, HOT = 0xff6a3d, WARM = 0xb98adf, DARK = 0x2c3454, INK = 0x1b1830, BRASS = 0xe0a83a, GLASS = 0x8ff4ff, RUST = 0xb5541f, MAG = 0xc9d2e0, RED = 0xe2574c, FLAME = 0x3f8cff, SED = 0xe6d2a4;
const HALF = Math.PI / 2;
const rect = (x0, y0, x1, y1) => [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
/** inside of the tank */
export const X0 = -1.26, X1 = 1.26, Y0 = 1.34, Y1 = 6.06, TOP = 6.4;
const SPOTS = [[-1.26, 2.3], [1.26, 3.1], [-1.26, 4.4], [1.26, 5.2], [-0.6, 1.34], [0.75, 1.34], [-1.26, 5.5], [1.26, 1.9], [0.2, 6.06], [-0.4, 6.06]];

export const makeCut = (scene) => {
  const root = group(scene), Z = 0.03, st = {};
  const cHot = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0), cFill = new THREE.Plane(new THREE.Vector3(0, -1, 0), 0);
  /* back half of the jacket, legs, burner chamber */
  mesh(new THREE.CylinderGeometry(1.5, 1.5, TOP - 0.9, 40, 1, false, HALF, Math.PI), JACKET, {parent: root, p: [0, (TOP + 0.9) / 2, 0], mat: undefined});
  for (const x of [-1.15, 1.15]) mesh(box(0.22, 0.9, 0.22, 0.04), 0x3a3f55, {parent: root, p: [x, 0.45, -0.3]});
  layer(band(rect(-1.5, 0.9, 1.5, TOP), 0.1, true), INK, Z, root); layer(shapeGeo(rect(-1.5, 0.9, 1.5, TOP)), FOAM, Z + 0.004, root);
  layer(shapeGeo(rect(-1.5, 0.3, 1.5, 1.2)), 0x3a3f55, Z + 0.006, root); layer(shapeGeo(rect(-1.32, 0.42, 1.32, 1.2)), DARK, Z + 0.008, root);
  layer(shapeGeo(rect(X0 - 0.1, Y0 - 0.1, X1 + 0.1, Y1 + 0.1)), STEELC, Z + 0.01, root);
  const glass = layer(band(rect(X0 + 0.03, Y0 + 0.03, X1 - 0.03, Y1 - 0.03), 0.09, true), GLASS, Z + 0.03, root);
  const air = layer(shapeGeo(rect(X0, Y0, X1, Y1)), 0xdfe9f5, Z + 0.012, root);
  const cold = layer(shapeGeo(rect(X0, Y0, X1, Y1)), COLD, Z + 0.016, root, [cFill]);
  const hot = layer(shapeGeo(rect(X0, Y0, X1, Y1)), HOT, Z + 0.02, root, [cHot, cFill]);
  const sed = layer(shapeGeo(rect(X0, 0, X1, 1)), SED, Z + 0.024, root); sed.position.y = Y0;
  const spots = SPOTS.map(([x, y]) => { const m = layer(new THREE.CircleGeometry(0.16, 16), RUST, Z + 0.034, root); m.position.x = x; m.position.y = y; return m; });
  /* burner and flame */
  const burner = group(root, {p: [0, 0.62, 0.25]}); mesh(cyl(0.55, 0.62, 0.14, 24), 0x55607a, {parent: burner, line: 3}); mesh(cyl(0.07, 0.07, 0.4, 10), 0x55607a, {parent: burner, p: [0, -0.2, 0], line: 3});
  const flames = [-0.36, -0.12, 0.12, 0.36].map((x, i) => mesh(lathe([[0, 0], [0.11, 0.08], [0.09, 0.3], [0, 0.55]], 12), i % 2 ? 0x6fb4ff : FLAME, {parent: burner, p: [x, 0.07, 0.1], line: 0, glow: 0.9, shadow: false}));
  const gas = group(root); mesh(tube([[0, 0.42, 0.25], [0.9, 0.36, 0.3], [1.72, 0.4, 0.3], [1.9, 0.9, 0.3], [1.9, 1.45, 0.3]], 0.05, 30), 0xd9b23a, {parent: gas, line: 3});
  /* pipes on top: cold in (left), hot out (right) */
  const pipes = group(root);
  for (const [x, c] of [[-0.85, COLD], [0.85, HOT]]) { mesh(cyl(0.13, 0.13, 1.0, 14), 0xc77b3a, {parent: pipes, p: [x, TOP + 0.5, 0.14], line: 3}); mesh(cyl(0.17, 0.17, 0.16, 14), c, {parent: pipes, p: [x, TOP + 0.75, 0.14], line: 3});
    layer(shapeGeo(rect(x - 0.1, Y1 - 0.02, x + 0.1, TOP + 0.02)), 0xdfe9f5, Z + 0.013, root); }
  /* 1 dip tube */
  const dip = group(root), DT = [[-0.85, TOP], [-0.85, 2.0]]; layer(band(DT, 0.3), INK, Z + 0.04, dip); layer(band(DT, 0.2), 0xd8f1ff, Z + 0.044, dip); const dipW = layer(band(DT, 0.12), COLD, Z + 0.048, dip);
  /* 2 gas control with thermostat probe */
  const ctl = group(root); mesh(box(0.62, 0.8, 0.5, 0.08), 0x8792aa, {parent: ctl, p: [1.86, 1.85, 0.3], line: 4}); const dial = mesh(cyl(0.2, 0.2, 0.1, 20), RED, {parent: ctl, p: [1.86, 1.9, 0.58], r: [HALF, 0, 0], line: 3}); mesh(box(0.05, 0.16, 0.04, 0.01), 0xffffff, {parent: dial, p: [0, 0.06, -0.07], line: 0});
  layer(band([[1.5, 1.85], [0.7, 1.85]], 0.17), INK, Z + 0.04, ctl); const probe = layer(band([[1.5, 1.85], [0.72, 1.85]], 0.09), 0xffd23f, Z + 0.044, ctl);
  /* 3 flue, draft hood, vent */
  const flue = group(root), FL = [[0, 1.2], [0, TOP + 0.3]]; layer(band(FL, 0.58), INK, Z + 0.036, flue); layer(band(FL, 0.48), 0x9aa3b5, Z + 0.04, flue); layer(band(FL, 0.34), DARK, Z + 0.044, flue);
  const hood = group(flue, {p: [0, TOP + 0.3, 0]}); mesh(lathe([[0.62, 0.12], [0.26, 0.5], [0.26, 0.56], [0.7, 0.14]], 28), 0x9aa3b5, {parent: hood, line: 3}); for (const x of [-0.5, 0.5]) mesh(cyl(0.03, 0.03, 0.3, 6), 0x55607a, {parent: hood, p: [x, 0.02, 0], line: 2});
  const vent = mesh(cyl(0.26, 0.26, 3.2, 20), 0xaab4c8, {parent: flue, p: [0, TOP + 2.4, 0], line: 3});
  /* 5 anode rod */
  const an = group(root), AX = 0.62, ALEN = 3.5; layer(band([[AX, TOP + 0.02], [AX, Y1 - ALEN - 0.05]], 0.05), 0x55607a, Z + 0.05, an);
  const rodI = layer(shapeGeo(rect(-0.2, -ALEN, 0.2, 0)), INK, Z + 0.054, an), rodM = layer(shapeGeo(rect(-0.14, -ALEN + 0.05, 0.14, 0)), 0xf2f5fa, Z + 0.058, an); for (const m of [rodI, rodM]) { m.position.x = AX; m.position.y = Y1; }
  const bites = [0.35, 0.9, 1.5, 2.1, 2.7, 3.2].map((d, i) => { const m = layer(new THREE.CircleGeometry(0.13, 12), INK, Z + 0.062, an); m.position.x = AX + (i % 2 ? 0.15 : -0.15); m.position.y = Y1 - d; return m; });
  mesh(cyl(0.16, 0.16, 0.14, 6), 0x55607a, {parent: an, p: [AX, TOP + 0.08, 0.14], line: 3});
  /* 6 temperature and pressure relief valve + discharge pipe */
  const tp = group(root); mesh(box(0.5, 0.42, 0.4, 0.06), BRASS, {parent: tp, p: [1.78, 5.5, 0.25], line: 4}); const lever = group(tp, {p: [1.62, 5.74, 0.25]}); mesh(box(0.6, 0.07, 0.14, 0.02), 0xc3cad8, {parent: lever, p: [0.26, 0.02, 0], line: 3});
  mesh(tube([[1.9, 5.3, 0.25], [2.08, 5.1, 0.25], [2.1, 4.0, 0.25], [2.1, 0.75, 0.25]], 0.085, 30), 0xc77b3a, {parent: tp, line: 3});
  layer(band([[1.5, 5.5], [0.95, 5.5]], 0.17), INK, Z + 0.04, tp); layer(band([[1.5, 5.5], [0.97, 5.5]], 0.09), BRASS, Z + 0.044, tp);
  const jet = mesh(cyl(0.07, 0.11, 0.7, 10), COLD, {parent: tp, p: [2.1, 0.38, 0.25], line: 0, glow: 0.7, shadow: false});
  const plug = mesh(cyl(0.15, 0.15, 0.2, 12), 0x3a3f55, {parent: tp, p: [2.1, 0.7, 0.25], line: 3});
  /* 7 drain valve */
  const dv = group(root); mesh(cyl(0.11, 0.11, 0.5, 12), BRASS, {parent: dv, p: [-1.72, 1.56, 0.25], r: [0, 0, HALF], line: 3}); mesh(cyl(0.09, 0.09, 0.3, 12), BRASS, {parent: dv, p: [-1.94, 1.44, 0.25], line: 3});
  const knob = mesh(box(0.34, 0.08, 0.14, 0.03), RED, {parent: dv, p: [-1.78, 1.76, 0.25], line: 3}); layer(shapeGeo(rect(-1.5, 1.48, X0 + 0.02, 1.64)), 0xdfe9f5, Z + 0.013, dv);
  const dj = mesh(cyl(0.07, 0.1, 1, 10), SED, {parent: dv, p: [-1.94, 0.8, 0.25], line: 0, glow: 0.4, shadow: false});
  const anchor = (x, y) => group(root, {p: [x, y, 0.2]});
  const A = {top: anchor(0, Y1), dip: anchor(-0.85, 3.4), ctl: anchor(1.86, 1.9), probe: anchor(1.0, 1.85), flue: anchor(0, 4.2), hood: anchor(0, TOP + 0.75), wall: anchor(X1, 3.6), anode: anchor(AX, 4.2), tp: anchor(1.78, 5.5), pipe: anchor(2.1, 2.4), dv: anchor(-1.8, 1.56), burner: anchor(0, 0.8), cold: anchor(-0.85, TOP + 0.8), hot: anchor(0.85, TOP + 0.8), bottom: anchor(0, Y0 + 0.15)};
  const cHotC = new THREE.Color(HOT), cWarmC = new THREE.Color(WARM);
  const api = {root, A, st, n: 0, G: {dip, ctl, flue, an, tp, dv, pipes, gas, hood, vent},
    /** 0 tank, burner, two pipes · 1 dip tube · 2 gas control (thermostat) · 3 flue · 4 glass lining · 5 anode · 6 relief valve · 7 drain valve */
    parts(n) { api.n = n; dip.visible = n >= 1; ctl.visible = n >= 2; flue.visible = n >= 3; glass.visible = n >= 4; an.visible = n >= 5; tp.visible = n >= 6; dv.visible = n >= 7;
      for (const q of [dip, ctl, flue, an, tp, dv]) { q.position.set(0, 0, 0); q.scale.setScalar(1); }
      Object.assign(st, {fill: Y1, hot: 4.2, mix: 0, flame: 1, rust: 0, anode: 1, sed: 0, tp: 0, plug: false, dipflow: false, drain: 0, dial: 0}); root.scale.set(1, 1, 1); api.apply(); },
    set(o) { Object.assign(st, o); api.apply(); },
    apply() {
      hot.material.color.copy(cHotC).lerp(cWarmC, clamp(st.mix)); flames.forEach((f, i) => { f.visible = st.flame > 0.03; f.scale.set(1, st.flame * (1 + 0.25 * Math.sin(i * 2.1 + (st.ft || 0) * 19)), 1); });
      spots.forEach((m, i) => m.scale.setScalar(Math.max(0.001, i < 3 || api.n < 4 ? st.rust : 0))); sed.scale.y = Math.max(0.001, st.sed); sed.visible = st.sed > 0.005;
      const a = clamp(st.anode); rodM.scale.set(0.25 + 0.75 * a, 1, 1); rodI.scale.set(0.3 + 0.7 * a, 1, 1); bites.forEach((b, i) => b.scale.setScalar(a > 0.98 || a < 0.05 ? 0.001 : clamp((1 - a) * 2.2 - i * 0.12, 0, 1.25)));
      lever.rotation.z = 1.1 * st.tp; jet.visible = st.tp > 0.5 && !st.plug; plug.visible = !!st.plug; dipW.visible = !!st.dipflow; dj.visible = st.drain > 0.02; dj.scale.y = Math.max(0.01, st.drain * 1.3); dj.position.y = 1.3 - st.drain * 0.65; knob.rotation.y = st.drain * 1.4; dial.rotation.y = st.dial; probe.material.color.set(st.dial ? 0x7dff9a : 0xffd23f);
    },
    /** call after placing the model and before drawing: water levels into world space */
    sync() { root.updateMatrixWorld(true); const s = root.scale.y, y = root.position.y; cHot.constant = -(y + s * st.hot); cFill.constant = y + s * st.fill; },
    at(x, y, z = 0.3) { return root.localToWorld(new THREE.Vector3(x, y, z)); }};
  air.visible = true; api.parts(0); return api;
};

/** The same heater from outside. Front at +z. */
export const makeHero = (scene) => {
  const root = group(scene), tank = group(root);
  mesh(cyl(1.5, 1.5, TOP - 0.9, 40), JACKET, {parent: tank, p: [0, (TOP + 0.9) / 2, 0]}); mesh(cyl(1.53, 1.53, 0.14, 40), 0xaab4c8, {parent: tank, p: [0, TOP, 0], line: 3}); mesh(cyl(1.53, 1.53, 0.14, 40), 0xaab4c8, {parent: tank, p: [0, 0.97, 0], line: 3});
  mesh(box(1.0, 1.3, 0.05, 0.04), 0xffd23f, {parent: tank, p: [-0.3, 4.3, 1.47], r: [0, -0.2, 0], line: 3}); mesh(box(0.7, 0.16, 0.06, 0.02), INK, {parent: tank, p: [-0.3, 4.65, 1.49], r: [0, -0.2, 0], line: 0}); mesh(box(0.7, 0.4, 0.06, 0.02), 0xffffff, {parent: tank, p: [-0.3, 4.1, 1.49], r: [0, -0.2, 0], line: 0});
  for (let i = 0; i < 3; i++) { const a = i * 2.094 + 0.5; mesh(box(0.24, 0.9, 0.24, 0.04), 0x3a3f55, {parent: root, p: [1.2 * Math.sin(a), 0.45, 1.2 * Math.cos(a)]}); }
  const burner = group(root, {p: [0, 0.5, 0]}); mesh(cyl(0.6, 0.66, 0.14, 24), 0x55607a, {parent: burner, line: 3});
  const flames = [...Array(6)].map((_, i) => mesh(lathe([[0, 0], [0.11, 0.08], [0.09, 0.26], [0, 0.44]], 12), i % 2 ? 0x6fb4ff : FLAME, {parent: burner, p: [0.38 * Math.sin(i * 1.047), 0.07, 0.38 * Math.cos(i * 1.047)], line: 0, glow: 0.9, shadow: false}));
  const pipes = group(root); for (const [x, c] of [[-0.85, COLD], [0.85, HOT]]) { mesh(cyl(0.13, 0.13, 1.1, 14), 0xc77b3a, {parent: pipes, p: [x, TOP + 0.55, 0], line: 3}); mesh(cyl(0.17, 0.17, 0.16, 14), c, {parent: pipes, p: [x, TOP + 0.8, 0], line: 3}); }
  const ctl = group(root); mesh(box(0.7, 0.85, 0.5, 0.08), 0x8792aa, {parent: ctl, p: [0.55, 1.75, 1.55], line: 4}); mesh(cyl(0.22, 0.22, 0.1, 20), RED, {parent: ctl, p: [0.55, 1.8, 1.84], r: [HALF, 0, 0], line: 3}); mesh(tube([[0.55, 1.3, 1.55], [0.5, 0.7, 1.3], [0.2, 0.42, 0.6], [0, 0.42, 0]], 0.05, 20), 0xd9b23a, {parent: ctl, line: 3});
  const flue = group(root, {p: [0, TOP, 0]}); mesh(lathe([[0.62, 0.12], [0.26, 0.5], [0.26, 0.56], [0.7, 0.14]], 28), 0x9aa3b5, {parent: flue, line: 3}); mesh(cyl(0.26, 0.26, 0.2, 20), DARK, {parent: flue, p: [0, 0.08, 0], line: 0}); const vent = mesh(cyl(0.26, 0.26, 5, 20), 0xaab4c8, {parent: flue, p: [0, 3.0, 0], line: 3});
  const an = mesh(cyl(0.16, 0.16, 0.14, 6), 0x55607a, {parent: root, p: [0.55, TOP + 0.12, 0.75], line: 3});
  const tp = group(root); mesh(box(0.5, 0.42, 0.4, 0.06), BRASS, {parent: tp, p: [1.76, 5.5, 0.3], line: 4}); mesh(box(0.6, 0.07, 0.14, 0.02), 0xc3cad8, {parent: tp, p: [1.86, 5.78, 0.3], line: 3}); mesh(tube([[1.9, 5.3, 0.3], [2.08, 5.1, 0.3], [2.1, 4.0, 0.3], [2.1, 0.6, 0.3]], 0.085, 30), 0xc77b3a, {parent: tp, line: 3});
  const dv = group(root); mesh(cyl(0.11, 0.11, 0.5, 12), BRASS, {parent: dv, p: [-0.7, 1.45, 1.55], r: [HALF, 0, 0], line: 3}); mesh(box(0.34, 0.08, 0.14, 0.03), RED, {parent: dv, p: [-0.7, 1.64, 1.7], line: 3});
  const api = {root, tank, burner, flames, pipes, ctl, flue, vent, an, tp, dv,
    parts(n) { ctl.visible = n >= 2; flue.visible = n >= 3; an.visible = n >= 5; tp.visible = n >= 6; dv.visible = n >= 7; root.scale.set(1, 1, 1); tank.scale.set(1, 1, 1); for (const q of [ctl, tp, dv]) { q.position.set(0, 0, 0); q.scale.setScalar(1); } flue.position.set(0, TOP, 0); flue.scale.setScalar(1); api.flame(1, 0); },
    flame(k, t) { flames.forEach((f, i) => { f.visible = k > 0.03; f.scale.set(1, k * (1 + 0.25 * Math.sin(i * 2.1 + t * 19)), 1); }); }};
  api.parts(0); return api;
};
