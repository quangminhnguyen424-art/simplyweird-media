// The ONE forklift of the video plus its props. Forks point to +x, driver's right is +z. Ground y = 0, 1 unit is about 1 metre.
// parts(n): 0 bare cart + low forks, 1 + counterweight, 2 + mast and lift cylinder, 3 + chain over a pulley, 4 rear steering shown,
// 5 mast tilt shown, 6 + overhead guard, driver and seat belt.
import {THREE, mesh, group, box, cyl, ball, flat} from '../../lib/core.js';
import {DARK, STEEL} from '../../lib/truckbase.js';
export const YEL = 0xffc53a, IRON = 0x4a4766, WOOD = 0xb07a46, CARD = 0xd99a55, CHAIN = 0x2b2940;
const PI = Math.PI, V = (a) => new THREE.Vector3(...a);
export const XF = 0.55, ZS = 0.62; // front wheel contact (tip-forward pivot), side pivot for a sideways tip

const tyre = (parent, p, r, w = 0.26) => { const g = group(parent, {p}), rot = group(g); mesh(cyl(r, r, w, 30), 0x2b2940, {parent: rot, r: [PI / 2, 0, 0], line: 4}); mesh(cyl(r * 0.55, r * 0.55, w + 0.04, 20), 0xe9edf5, {parent: rot, r: [PI / 2, 0, 0], line: 3}); g.userData.rot = rot; return g; };
/** A stretched cylinder between two world points of a scene. */
export const rope = (r = 0.035, col = CHAIN) => { const m = mesh(cyl(r, r, 1, 8), col, {line: 2, shadow: false}); m.userData.set = (s, a, b) => { if (m.parent !== s) s.add(m); m.visible = true; const A = V(a), D = V(b).sub(A), l = Math.max(0.01, D.length()); m.position.copy(A).addScaledVector(D, 0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), D.normalize()); m.scale.set(1, l, 1); }; return m; };

/** Pallet with n layers of boxes; origin = pallet bottom centre. */
export const pallet = (parent, n = 2, col = CARD) => {
  const g = group(parent); mesh(box(1.2, 0.05, 1.0, 0.01), WOOD, {parent: g, p: [0, 0.125, 0], line: 3});
  for (const z of [-0.42, 0, 0.42]) mesh(box(1.2, 0.1, 0.14, 0.01), 0x8a5a3a, {parent: g, p: [0, 0.05, z], line: 3});
  const boxes = [];
  for (let k = 0; k < n; k++) for (const x of [-0.29, 0.29]) for (const z of [-0.24, 0.24]) { const b = mesh(box(0.55, 0.44, 0.46, 0.04), k % 2 ? 0xc98a4a : col, {parent: g, p: [x, 0.37 + k * 0.45, z], line: 3}); mesh(box(0.56, 0.06, 0.1, 0.01), 0xf2e2b8, {parent: b, p: [0, 0.2, 0], line: 0}); boxes.push(b); }
  return {root: g, boxes, top: 0.15 + n * 0.45};
};

export const makeFork = (scene) => {
  const root = group(scene), side = group(root, {p: [0, 0, ZS]}), sideIn = group(side, {p: [0, 0, -ZS]});
  const fwd = group(sideIn, {p: [XF, 0, 0]}), body = group(fwd, {p: [-XF, 0, 0]});
  // ---- 0 the cart: frame, seat, wheel, tyres
  const frame = group(body);
  mesh(box(2.0, 0.42, 1.1, 0.1), YEL, {parent: frame, p: [-0.3, 0.52, 0], line: 4});
  mesh(box(1.7, 0.08, 1.0, 0.03), DARK, {parent: frame, p: [-0.35, 0.76, 0], line: 3});
  const seat = group(frame, {p: [-0.55, 0.8, 0]}); mesh(box(0.5, 0.14, 0.55, 0.06), 0x3a3550, {parent: seat, p: [0, 0.07, 0], line: 3}); mesh(box(0.12, 0.55, 0.55, 0.06), 0x3a3550, {parent: seat, p: [-0.24, 0.38, 0], r: [0, 0, 0.12], line: 3});
  mesh(cyl(0.04, 0.04, 0.7, 10), DARK, {parent: frame, p: [0.18, 1.1, 0], r: [0, 0, 0.45], line: 2});
  mesh(new THREE.TorusGeometry(0.18, 0.03, 8, 24), DARK, {parent: frame, p: [0.05, 1.42, 0], r: [PI / 2 - 0.45, 0, 0], line: 2});
  const FW = [1, -1].map((s) => tyre(body, [XF, 0.36, s * 0.5], 0.36, 0.3));
  const steerG = [1, -1].map((s) => group(body, {p: [-1.05, 0.28, s * 0.42]})), RW = steerG.map((g) => tyre(g, [0, 0, 0], 0.28, 0.22));
  // ---- 1 counterweight (a big curved iron block on the back)
  const cw = group(body); mesh(box(0.75, 0.95, 1.16, 0.22), IRON, {parent: cw, p: [-1.32, 0.98, 0], line: 4}); mesh(box(0.2, 0.3, 1.18, 0.08), 0xffd23f, {parent: cw, p: [-1.62, 1.25, 0], line: 0});
  // ---- 2 mast: pivot at the base so it can tilt; rails, cylinder, ram, carriage with forks
  const mast = group(body, {p: [0.92, 0.18, 0]}), rails = group(mast), RH = 2.5;
  for (const s of [1, -1]) { mesh(box(0.12, RH, 0.1, 0.03), DARK, {parent: rails, p: [0, RH / 2, s * 0.42], line: 3}); }
  mesh(box(0.12, 0.1, 0.94, 0.03), DARK, {parent: rails, p: [0, RH, 0], line: 3}); mesh(box(0.12, 0.1, 0.94, 0.03), DARK, {parent: rails, p: [0, 0.05, 0], line: 3});
  const barrel = mesh(cyl(0.09, 0.09, 1.15, 16), 0xe2574c, {parent: rails, p: [-0.12, 0.62, 0], line: 3}); const BT = 1.2;
  const ram = mesh(cyl(0.05, 0.05, 1, 12), STEEL, {parent: rails, p: [-0.12, BT, 0], line: 2}), cap = group(rails, {p: [-0.12, BT, 0]});
  mesh(box(0.14, 0.1, 0.3, 0.03), DARK, {parent: cap, line: 2});
  const pulley = mesh(cyl(0.12, 0.12, 0.34, 20), STEEL, {parent: cap, p: [0, 0.14, 0], r: [PI / 2, 0, 0], line: 3});
  const carriage = group(mast, {p: [0.1, 0, 0]}); mesh(box(0.1, 0.55, 1.0, 0.03), 0x6e7690, {parent: carriage, p: [0, 0.38, 0], line: 3});
  for (const s of [1, -1]) { mesh(box(0.08, 0.6, 0.12, 0.02), STEEL, {parent: carriage, p: [0.07, 0.34, s * 0.3], line: 3}); mesh(box(1.15, 0.06, 0.12, 0.02), STEEL, {parent: carriage, p: [0.64, 0.05, s * 0.3], line: 3}); }
  const load = group(carriage, {p: [0.72, 0.08, 0]});
  const chainA = rope(0.045, 0xe9edf5), chainB = rope(0.045, 0xe9edf5);
  // ---- 6 overhead guard, driver, belt
  const guard = group(body);
  for (const [x, z] of [[0.45, 0.48], [0.45, -0.48], [-0.95, 0.48], [-0.95, -0.48]]) mesh(box(0.08, 1.4, 0.08, 0.02), DARK, {parent: guard, p: [x, 1.45, z], line: 3});
  const roof = group(guard, {p: [-0.25, 2.15, 0]}); mesh(box(1.55, 0.06, 1.05, 0.02), DARK, {parent: roof, line: 3}); for (let i = 0; i < 5; i++) mesh(box(0.06, 0.08, 1.0, 0.01), 0xffd23f, {parent: roof, p: [-0.6 + i * 0.3, 0.05, 0], line: 0});
  const belt = mesh(box(0.06, 0.08, 0.6, 0.02), 0xff8a1f, {parent: body, p: [-0.38, 1.12, 0], line: 2});

  const st = {n: 0, h: 0};
  const A = {root, side, fwd, body, frame, cw, mast, rails, carriage, load, guard, belt, steerG, FW, RW, pulley,
    /** Lift the forks by h metres. Before the chain (n < 3) the forks ride on the ram; after it they rise twice as far. */
    lift(h) { st.h = h; const r = st.n >= 3 ? h / 2 : h; ram.scale.y = Math.max(0.02, r); ram.position.y = BT + r / 2 - 0.02; cap.position.y = BT + r; carriage.position.y = h; A.chain(); },
    ramLen: () => cap.position.y - BT,
    chain() { if (st.n < 3 || !A.chainOn) { chainA.visible = chainB.visible = false; return; } const s = root.parent, p = pulley.localToWorld(V([0, 0, 0]));
      const Z = 0.15, a = rails.localToWorld(V([-0.24, 0.5, Z])), b = carriage.localToWorld(V([0.0, 0.62, Z])), pa = pulley.parent.localToWorld(V([-0.12, 0.14, Z])), pb = pulley.parent.localToWorld(V([0.12, 0.14, Z]));
      chainA.userData.set(s, a.toArray(), pa.toArray()); chainB.userData.set(s, pb.toArray(), b.toArray()); },
    tilt(a) { mast.rotation.z = a; A.chain(); },
    steer(a) { steerG.forEach((g) => (g.rotation.y = a)); },
    roll(d) { FW.forEach((w) => (w.userData.rot.rotation.z = -d / 0.36)); RW.forEach((w) => (w.userData.rot.rotation.z = -d / 0.28)); },
    tipFwd(a) { fwd.rotation.z = -a; A.chain(); },
    tipSide(a) { side.rotation.x = a; A.chain(); },
    parts(n) { st.n = n; A.chainOn = true; F_pul();  cw.visible = n >= 1; rails.visible = n >= 2; guard.visible = belt.visible = n >= 6; mast.position.y = 0.18; A.tilt(0); A.steer(0); A.tipFwd(0); A.tipSide(0); A.lift(0); },
  };
  function F_pul() { pulley.scale.setScalar(1); pulley.visible = true; }
  A.parts(0); return A;
};

/** Warehouse: grey floor with yellow lane lines, a back wall, blue racks with orange beams full of pallets. */
export const warehouse = (scene, o = {}) => {
  const g = group(scene);
  mesh(new THREE.PlaneGeometry(140, 90), 0xc3cad8, {parent: g, r: [-PI / 2, 0, 0], line: 0});
  for (const z of [3.2, -2.2]) mesh(new THREE.PlaneGeometry(140, 0.14), 0xffd23f, {parent: g, r: [-PI / 2, 0, 0], p: [0, 0.01, z], line: 0});
  mesh(new THREE.PlaneGeometry(140, 30), 0xdfe4ee, {parent: g, p: [0, 15, -14], line: 0});
  for (let i = -6; i <= 6; i++) mesh(box(0.3, 30, 0.3, 0.02), 0xb9c2d3, {parent: g, p: [i * 7, 15, -13.8], line: 2});
  const racks = [];
  const rack = (x, z, ry = 0, len = 8, lv = 3) => { const r = group(g, {p: [x, 0, z], r: [0, ry, 0]});
    for (let i = 0; i <= len / 2; i++) for (const d of [-0.55, 0.55]) mesh(box(0.1, lv * 1.5 + 0.2, 0.1, 0.02), 0x3f6cc0, {parent: r, p: [-len / 2 + i * 2, (lv * 1.5 + 0.2) / 2, d], line: 3});
    for (let k = 1; k <= lv; k++) for (const d of [-0.55, 0.55]) mesh(box(len, 0.14, 0.08, 0.02), 0xff8a3d, {parent: r, p: [0, k * 1.5 - 0.1, d], line: 3});
    for (let k = 0; k < lv; k++) for (let i = 0; i < len / 2; i++) if ((k * 3 + i) % 4 !== 1) { const p = pallet(r, 1 + ((i + k) % 2), [CARD, 0x8fc0e8, 0x9bd17a][(i + k) % 3]); p.root.position.set(-len / 2 + 1 + i * 2, k ? k * 1.5 - 0.03 : 0.02, 0); p.root.rotation.y = PI / 2; }
    racks.push(r); return r; };
  if (o.racks !== false) { rack(-4, -6.5); rack(5, -6.5); }
  return {root: g, rack, racks};
};

/** A plank seesaw on a triangle, for the "like a seesaw" cutaway. */
export const seesaw = (parent) => { const g = group(parent); mesh(new THREE.ConeGeometry(0.5, 0.8, 3), 0xffd23f, {parent: g, p: [0, 0.4, 0], line: 4});
  const plank = group(g, {p: [0, 0.82, 0]}); mesh(box(5, 0.16, 0.8, 0.04), WOOD, {parent: plank, line: 4});
  const L = mesh(box(0.7, 0.7, 0.7, 0.1), IRON, {parent: plank, p: [-2.1, 0.43, 0], line: 4}), R = mesh(box(0.9, 0.9, 0.8, 0.1), CARD, {parent: plank, p: [2.0, 0.53, 0], line: 4});
  return {root: g, plank, L, R}; };

export const glowMat = (col, op) => flat(col, op);
export {ball};
