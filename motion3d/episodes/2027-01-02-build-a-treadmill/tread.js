// Treadmill that grows a part per round. Long axis z, front (motor) at +z, belt top moves toward -z.
import {THREE, mesh, group, box, cyl, ball, ringGeo, tube, paint, toon} from '../../lib/core.js';
import {rugTexture} from '../../lib/props.js';
const LEN = 2.4, WID = 0.95, RY = 0.30, RR = 0.12, ZF = 1.2, ZB = -1.2;
export const TOP0 = RY + RR + 0.005;
const rugMat = (rep) => { const t = rugTexture(); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(1, rep); return new THREE.MeshToonMaterial({map: t, gradientMap: toon(1).gradientMap, side: THREE.DoubleSide}); };
export const makeTread = (parent) => {
  const root = group(parent), belt = group(root);
  const wood = 0xd9a066, PI = Math.PI;
  // rolling pins (axis x)
  const pins = [ZF, ZB].map((z) => { const g = group(root, {p: [0, RY, z]}); g.rotation.order = 'ZYX'; const s = group(g); mesh(cyl(RR, RR, 1.05, 28), wood, {parent: s, r: [0, 0, PI / 2]}); for (const x of [-0.68, 0.68]) mesh(cyl(0.045, 0.05, 0.3, 14), 0xb7834e, {parent: s, p: [x, 0, 0], r: [0, 0, PI / 2]}); for (const x of [-0.53, 0.53]) mesh(cyl(0.06, 0.06, 0.03, 16), 0x8a5a3a, {parent: s, p: [x, 0, 0], r: [0, 0, PI / 2], line: 0}); return {g, s}; });
  // rug loop
  const topGeo = new THREE.PlaneGeometry(WID, LEN, 1, 40), topMat = rugMat(2.6);
  const top = mesh(topGeo, 0xffffff, {parent: belt, p: [0, TOP0, 0], r: [-PI / 2, 0, 0], mat: topMat, line: 0});
  const base = topGeo.attributes.position.array.slice();
  const botMat = rugMat(2.6); const bot = mesh(new THREE.PlaneGeometry(WID, LEN), 0xffffff, {parent: belt, p: [0, RY - RR - 0.005, 0], r: [PI / 2, 0, 0], mat: botMat, line: 0});
  const wraps = [ZF, ZB].map((z) => mesh(new THREE.CylinderGeometry(RR + 0.006, RR + 0.006, WID, 28, 1, true), 0xc94f5d, {parent: belt, p: [0, RY, z], r: [0, 0, PI / 2], line: 0}));
  // edge trims so the rug reads as a strip from the side
  const edges = [-1, 1].map((s) => mesh(box(0.02, 0.012, LEN, 0.005), 0xf6d9a8, {parent: belt, p: [s * WID / 2, TOP0 + 0.004, 0], line: 0}));
  // motor + hood (1)
  const motor = group(root, {p: [0, 0, ZF + 0.42]});
  mesh(box(1.15, 0.5, 0.55, 0.1), 0x3a3f5c, {parent: motor, p: [0, 0.28, 0]}); mesh(box(1.18, 0.08, 0.58, 0.04), 0x2b2940, {parent: motor, p: [0, 0.56, 0], line: 3});
  const pulley = group(motor, {p: [0.62, 0.28, 0]}); mesh(cyl(0.11, 0.11, 0.06, 22), 0xb8c0d0, {parent: pulley, r: [0, 0, PI / 2]}); mesh(box(0.03, 0.2, 0.03, 0.01), 0x2b2940, {parent: pulley, p: [0.035, 0, 0], line: 0});
  const vbelt = mesh(box(0.035, 0.05, 0.48, 0.02), 0x1b1830, {parent: root, p: [0.64, RY - 0.01, ZF + 0.2], r: [0.03, 0, 0], line: 0});
  // dial (2)
  const dial = group(motor, {p: [0.32, 0.62, 0.05]}); mesh(cyl(0.12, 0.13, 0.07, 26), 0xffd23f, {parent: dial}); const needle = mesh(box(0.03, 0.03, 0.12, 0.01), 0xd8574a, {parent: dial, p: [0, 0.045, 0], line: 0}); needle.geometry.translate(0, 0, 0.05);
  const ticks = group(motor, {p: [0.32, 0.605, 0.05]}); for (let i = 0; i < 7; i++) { const a = -2.2 + i * 0.73; mesh(box(0.018, 0.01, 0.05, 0.004), 0xffffff, {parent: ticks, p: [Math.sin(a) * 0.19, 0, Math.cos(a) * 0.19], r: [0, a, 0], line: 0}); }
  // frame + deck (3)
  const frame = group(root); for (const s of [-1, 1]) mesh(box(0.1, 0.22, LEN + 0.4, 0.04), 0x8b93a7, {parent: frame, p: [s * (WID / 2 + 0.1), 0.2, 0]});
  const deck = group(root); mesh(box(WID - 0.04, 0.05, LEN - 0.3, 0.02), 0xe8c48a, {parent: deck, p: [0, TOP0 - 0.035, 0]});
  const shine = mesh(new THREE.PlaneGeometry(WID - 0.1, LEN - 0.4), 0xffffff, {parent: deck, p: [0, TOP0 - 0.008, 0], r: [-PI / 2, 0, 0], opacity: 0.55, glow: 0.6});
  // bumpers (4)
  const bumpers = group(root); for (const s of [-1, 1]) for (const z of [-0.8, 0, 0.8]) mesh(cyl(0.07, 0.07, 0.07, 16), 0x2b2940, {parent: bumpers, p: [s * (WID / 2 - 0.08), TOP0 - 0.095, z]});
  // tracking bolt (5) on the back roller, right side
  const bolt = group(root, {p: [WID / 2 + 0.2, RY, ZB]}); mesh(cyl(0.07, 0.07, 0.07, 6), 0xffd23f, {parent: bolt, r: [0, 0, PI / 2]}); const boltMark = mesh(box(0.012, 0.1, 0.02, 0.004), 0x1b1830, {parent: bolt, p: [0.04, 0, 0], line: 0});
  // handrails (6)
  const rails = group(root);
  for (const s of [-1, 1]) { mesh(cyl(0.045, 0.045, 1.35, 14), 0xb8c0d0, {parent: rails, p: [s * 0.62, 0.95, ZF + 0.3]}); mesh(tube([[s * 0.62, 1.42, ZF + 0.3], [s * 0.62, 1.32, ZF - 0.3], [s * 0.62, 1.28, -0.2]], 0.04, 20), 0xb8c0d0, {parent: rails}); }
  mesh(box(1.32, 0.18, 0.28, 0.06), 0x3a3f5c, {parent: rails, p: [0, 1.6, ZF + 0.32]});
  // safety key (7): red clip on the hood + cord
  const key = group(root, {p: [-0.3, 0.64, ZF + 0.42]}); mesh(cyl(0.075, 0.075, 0.05, 20), 0xd8574a, {parent: key}); mesh(box(0.05, 0.05, 0.1, 0.01), 0xffd23f, {parent: key, p: [0, -0.04, 0], line: 0});
  const keyBase = mesh(box(0.2, 0.04, 0.2, 0.02), 0x1b1830, {parent: motor, p: [-0.3, 0.6, 0], line: 0});
  const cord = mesh(tube([[0, 0, 0], [0, 0.1, -0.1], [0, 0.2, -0.2]], 0.012, 24), 0xd8574a, {parent: root, line: 0});
  const cordTo = (w) => { // w: world point on the shirt
    root.updateMatrixWorld(true); const a = key.getWorldPosition(new THREE.Vector3()), b = w.clone(); const m = a.clone().lerp(b, 0.5); m.y -= 0.15 + 0.1 * Math.max(0, 1 - a.distanceTo(b));
    const inv = root.matrixWorld.clone().invert(); const P = [a, m, b].map((p) => p.applyMatrix4(inv));
    cord.geometry.dispose(); cord.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(P), 24, 0.012, 8); cord.visible = true;
  };
  const S = [motor, dial, ticks, frame, deck, bumpers, bolt, rails, key, keyBase, vbelt, cord];
  const parts = (n) => { root.userData.n = n; motor.visible = vbelt.visible = n >= 1; dial.visible = ticks.visible = n >= 2; frame.visible = deck.visible = n >= 3; bumpers.visible = n >= 4; bolt.visible = n >= 5; rails.visible = n >= 6; key.visible = keyBase.visible = n >= 7; cord.visible = false; shine.visible = false; deck.position.y = n >= 4 ? 0 : -0.0; sag(0); drift(0); key.position.set(-0.3, 0.64, ZF + 0.42); key.rotation.set(0, 0, 0); };
  /** distance the belt has moved (top surface toward -z). */
  const run = (d) => { topMat.map.offset.y = -d / LEN * 2.6; botMat.map.offset.y = d / LEN * 2.6; pins.forEach((p) => (p.s.rotation.x = -d / RR)); pulley.rotation.x = -d / 0.11; };
  /** sag the rug top by k at local z = zc */
  const sag = (k, zc = 0) => { const a = topGeo.attributes.position; for (let i = 0; i < a.count; i++) { const y0 = base[i * 3 + 1]; const z = -y0; const u = 1 - (Math.abs(z) / (LEN / 2)) ** 2; a.setZ(i, -k * Math.max(0, u) * (0.6 + 0.4 * Math.exp(-(((z - zc) / 0.6) ** 2)))); } a.needsUpdate = true; topGeo.computeVertexNormals(); };
  /** belt slides sideways by dx */
  const drift = (dx) => { belt.position.x = dx; };
  const setDial = (k) => { dial.rotation.y = 2.2 - k * 4.4; };
  parts(7); setDial(0.2);
  return {root, belt, pins, vbelt, motor, pulley, dial, needle, deck, shine, bumpers, bolt, boltMark, rails, key, cord, cordTo, parts, run, sag, drift, setDial, top, frame};
};
export const bottle = (parent) => { const g = group(parent); mesh(cyl(0.09, 0.09, 0.32, 18), 0x4fb3bf, {parent: g, p: [0, 0.16, 0]}); mesh(cyl(0.05, 0.06, 0.08, 14), 0xffffff, {parent: g, p: [0, 0.36, 0]}); return g; };
export const rag = (parent) => mesh(box(0.3, 0.04, 0.22, 0.02), 0xffffff, {parent});
