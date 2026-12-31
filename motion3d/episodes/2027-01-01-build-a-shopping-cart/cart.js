// Shopping cart, the 1937 folding-chair cart, and the one place: a supermarket that opens onto its parking lot.
import {THREE, mesh, group, box, cyl, ball, ringGeo, paint, toon, rnd, tube} from '../../lib/core.js';
const PI = Math.PI, STEEL = 0xc7d0de, RED = 0xe2574c, DARK = 0x343150;

/** Wire-mesh material: grid lines on a see-through canvas. */
const wireMat = (() => { let m; return () => m ??= new THREE.MeshToonMaterial({color: 0xffffff, map: paint(256, 256, (c) => { c.clearRect(0, 0, 256, 256); c.strokeStyle = '#b9c2d3'; c.lineWidth = 14; for (let i = 0; i <= 256; i += 42.6) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 256); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(256, i); c.stroke(); } }), transparent: true, alphaTest: 0.4, side: THREE.DoubleSide}); })();
const panel = (parent, w, h, o = {}) => { const g = new THREE.PlaneGeometry(w, h); const tex = wireMat(); const m = new THREE.Mesh(g, tex); m.castShadow = true; if (o.p) m.position.set(...o.p); if (o.r) m.rotation.set(...o.r); parent.add(m); return m; };
const rod = (parent, a, b, r = 0.022, col = STEEL) => { const va = new THREE.Vector3(...a), vb = new THREE.Vector3(...b), len = va.distanceTo(vb); const m = mesh(cyl(r, r, len, 10), col, {parent, line: 2}); m.position.copy(va).add(vb).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), vb.clone().sub(va).normalize()); return m; };

/** One wheel on a fork. yaw group turns for a caster; hub colour shows a lock wheel. */
const wheelAt = (parent, x, z) => {
  const yaw = group(parent, {p: [x, 0.2, z]});
  rod(yaw, [0, 0, 0], [0, -0.06, 0], 0.03, DARK);
  const spin = group(yaw, {p: [0, -0.115, 0]});
  mesh(cyl(0.085, 0.085, 0.06, 20), 0x2b2940, {parent: spin, r: [0, 0, PI / 2], line: 2});
  const hub = mesh(cyl(0.045, 0.045, 0.066, 14), 0x8b93a7, {parent: spin, r: [0, 0, PI / 2], line: 0}); hub.material = hub.material.clone();
  return {yaw, spin, hub};
};

/** Modern cart. Front = +z, handle at -z, ground y = 0. parts(n) shows the parts up to round n. */
export const makeCart = (parent) => {
  const root = group(parent), body = group(root);
  // basket: bottom y .42, top y .95, back z -.42, nose z +.45
  const B = {y0: 0.42, y1: 0.95, zb: -0.42, zf: 0.45, w: 0.62};
  panel(body, B.w, B.zf - B.zb, {p: [0, B.y0, (B.zb + B.zf) / 2], r: [-PI / 2, 0, 0]});
  for (const s of [-1, 1]) panel(body, B.zf - B.zb, B.y1 - B.y0, {p: [s * B.w / 2, (B.y0 + B.y1) / 2, (B.zb + B.zf) / 2], r: [0, PI / 2, 0]});
  panel(body, B.w, B.y1 - B.y0, {p: [0, (B.y0 + B.y1) / 2, B.zf]});
  // top rim + frame rods
  for (const s of [-1, 1]) { rod(body, [s * B.w / 2, B.y1, B.zb], [s * B.w / 2, B.y1, B.zf], 0.028); rod(body, [s * B.w / 2, B.y0, B.zb], [s * B.w / 2, B.y0, B.zf], 0.022); }
  rod(body, [-B.w / 2, B.y1, B.zf], [B.w / 2, B.y1, B.zf], 0.028);
  // handle
  for (const s of [-1, 1]) rod(body, [s * B.w / 2, B.y1, B.zb], [s * B.w / 2, 1.04, B.zb - 0.2], 0.028);
  const handle = mesh(cyl(0.045, 0.045, B.w + 0.08, 16), RED, {parent: body, p: [0, 1.04, B.zb - 0.2], r: [0, 0, PI / 2], line: 3});
  // chassis + legs + lower rack
  for (const s of [-1, 1]) { rod(body, [s * 0.26, 0.2, B.zb - 0.05], [s * 0.26, 0.2, B.zf - 0.02], 0.03); rod(body, [s * 0.26, 0.2, B.zb - 0.05], [s * B.w / 2, B.y0, B.zb], 0.025); rod(body, [s * 0.26, 0.2, B.zf - 0.02], [s * B.w / 2 - 0.02, B.y0, B.zf - 0.02], 0.025); }
  panel(body, 0.5, 0.8, {p: [0, 0.24, 0.0], r: [-PI / 2, 0, 0]});
  // back gate: hinged at the top back edge, swings in (toward +z) for nesting
  const gate = group(body, {p: [0, B.y1, B.zb]});
  panel(gate, B.w - 0.02, B.y1 - B.y0 - 0.02, {p: [0, -(B.y1 - B.y0) / 2, 0]});
  rod(gate, [-B.w / 2 + 0.02, 0, 0], [B.w / 2 - 0.02, 0, 0], 0.026);
  // child seat: red flap that folds down off the gate; two leg holes in the gate
  const seat = group(gate, {p: [0, -0.02, 0.02]});
  const flap = mesh(box(B.w - 0.08, 0.035, 0.3, 0.015), RED, {parent: seat, p: [0, 0, 0.15], line: 3});
  const holes = group(gate); for (const x of [-0.12, 0.12]) mesh(ringGeo(0.07, 0.016, 20), RED, {parent: holes, p: [x, -0.2, 0.0], line: 0});
  // belt: strap across the seat
  const belt = group(body, {p: [0, 1.0, -0.26]});
  mesh(ringGeo(0.25, 0.035, 28), 0xffd23f, {parent: belt, r: [PI / 2, 0, 0], line: 2}); mesh(box(0.1, 0.09, 0.06, 0.02), DARK, {parent: belt, p: [0, 0, -0.25], line: 2});
  // wheels: index 0 front-left, 1 front-right, 2 back-left, 3 back-right
  const wheels = [[-0.24, 0.36], [0.24, 0.36], [-0.24, -0.4], [0.24, -0.4]].map(([x, z]) => wheelAt(root, x, z));
  // coin lock box on the handle + chain
  const coin = group(body, {p: [0, 1.04, B.zb - 0.2]});
  mesh(box(0.16, 0.12, 0.1, 0.03), RED, {parent: coin, p: [0, 0.07, 0.02], line: 3}); mesh(box(0.06, 0.01, 0.02, 0.005), 0x1b1830, {parent: coin, p: [0, 0.135, 0.02], line: 0});
  const chain = mesh(tube([[0.05, 0.02, 0.06], [0.07, -0.12, 0.08], [0.06, -0.26, 0.05]], 0.012, 20), 0xffd23f, {parent: coin, line: 2});
  const quarter = mesh(cyl(0.05, 0.05, 0.012, 24), 0xd9dde6, {parent: coin, p: [0, 0.2, 0.02], r: [0, 0, PI / 2], line: 2}); quarter.visible = false;
  const api = {root, body, gate, seat, flap, holes, belt, wheels, coin, chain, quarter, handle, B,
    parts: (n) => { root.userData.n = n; seat.visible = holes.visible = n >= 2; belt.visible = false; coin.visible = n >= 7; wheels.forEach((w, i) => { w.hub.material.color.set(n >= 5 && i === 0 || n >= 6 && i === 3 ? 0xffd23f : 0x8b93a7); w.yaw.rotation.y = 0; }); seat.rotation.x = 0; gate.rotation.x = 0; },
    seatOpen: (k) => (seat.rotation.x = (PI / 2) * (1 - k)), // 1 = flat seat (default), 0 = folded up against the gate
    swing: (k) => (gate.rotation.x = -1.2 * k),
    lock: (i, on) => wheels[i].hub.material.color.set(on ? 0xff4b4b : 0xffd23f),
    roll: (d) => wheels.forEach((w) => (w.spin.rotation.x = d / 0.085)),
  };
  return api;
};

/** 1937 cart: a wooden folding chair with a basket on the seat, one under it, and four small wheels. */
export const makeChairCart = (parent) => {
  const root = group(parent), WOOD = 0xc78a5a;
  for (const [x, z] of [[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]]) mesh(box(0.05, 0.62, 0.05, 0.015), WOOD, {parent: root, p: [x, 0.43, z], line: 3});
  mesh(box(0.56, 0.05, 0.5, 0.02), WOOD, {parent: root, p: [0, 0.72, 0], line: 3});
  for (const x of [-0.24, 0.24]) mesh(box(0.05, 0.6, 0.05, 0.015), WOOD, {parent: root, p: [x, 1.0, -0.24], line: 3});
  mesh(box(0.54, 0.18, 0.04, 0.02), WOOD, {parent: root, p: [0, 1.2, -0.24], line: 3});
  const basket = group(root, {p: [0, 0.75, 0.02]}), low = group(root, {p: [0, 0.2, 0]});
  for (const g of [basket, low]) { const w = 0.5, d = 0.42, h = 0.26; panel(g, w, d, {p: [0, 0, 0], r: [-PI / 2, 0, 0]}); for (const s of [-1, 1]) { panel(g, d, h, {p: [s * w / 2, h / 2, 0], r: [0, PI / 2, 0]}); panel(g, w, h, {p: [0, h / 2, s * d / 2]}); } rod(g, [-w / 2, h, -d / 2], [w / 2, h, -d / 2], 0.018); rod(g, [-w / 2, h, d / 2], [w / 2, h, d / 2], 0.018); }
  const wheels = [[-0.24, -0.22], [0.24, -0.22], [-0.24, 0.22], [0.24, 0.22]].map(([x, z]) => { const w = mesh(cyl(0.07, 0.07, 0.05, 18), 0x2b2940, {parent: root, p: [x, 0.07, z], r: [0, 0, PI / 2], line: 2}); return w; });
  return {root, basket, low, wheels};
};

/** Cereal box, soup can, car, coin. */
export const cereal = (parent) => { const g = group(parent); const t = paint(128, 192, (c) => { c.fillStyle = '#ffd23f'; c.fillRect(0, 0, 128, 192); c.fillStyle = '#e2574c'; c.fillRect(0, 0, 128, 56); c.fillStyle = '#fff'; c.font = '800 34px Baloo'; c.textAlign = 'center'; c.fillText('O\'S', 64, 40); c.fillStyle = '#c9853a'; for (let i = 0; i < 9; i++) { c.beginPath(); c.arc(30 + (i % 3) * 34, 90 + Math.floor(i / 3) * 30, 11, 0, 7); c.fill(); } }); mesh(box(0.3, 0.44, 0.1, 0.02), 0xffffff, {parent: g, p: [0, 0.22, 0], mat: new THREE.MeshToonMaterial({map: t, gradientMap: toon(1).gradientMap}), line: 3}); return g; };
export const soupCan = (parent) => { const g = group(parent); mesh(cyl(0.09, 0.09, 0.2, 18), 0xe2574c, {parent: g, p: [0, 0.1, 0], line: 2}); mesh(cyl(0.092, 0.092, 0.07, 18), 0xf4f1ea, {parent: g, p: [0, 0.1, 0], line: 0}); return g; };
export const car = (parent, col = 0x3f8fe0) => {
  const g = group(parent), m = new THREE.MeshToonMaterial({color: col, gradientMap: toon(1).gradientMap});
  const b = mesh(box(1.7, 0.6, 3.4, 0.2), col, {parent: g, p: [0, 0.55, 0], mat: m, line: 4});
  mesh(box(1.5, 0.55, 1.8, 0.2), col, {parent: g, p: [0, 1.1, -0.2], mat: m, line: 4});
  for (const s of [-1, 1]) mesh(box(0.02, 0.38, 1.5, 0.02), 0xbfe9ff, {parent: g, p: [s * 0.76, 1.12, -0.2], line: 0});
  mesh(box(1.3, 0.4, 0.02, 0.02), 0xbfe9ff, {parent: g, p: [0, 1.12, 0.71], line: 0});
  for (const [x, z] of [[-0.85, 1.1], [0.85, 1.1], [-0.85, -1.1], [0.85, -1.1]]) mesh(cyl(0.34, 0.34, 0.26, 22), 0x2b2940, {parent: g, p: [x, 0.34, z], r: [0, 0, PI / 2], line: 3});
  const dent = mesh(ball(0.2, 16, 10), 0x1b1830, {parent: g, p: [0.86, 0.6, 0.3], s: [0.2, 1, 1.3], line: 0, opacity: 0.55}); dent.visible = false;
  return {root: g, mat: m, dent};
};
export const coin = (parent) => { const g = group(parent); mesh(cyl(0.12, 0.12, 0.03, 28), 0xd9dde6, {parent: g, r: [PI / 2, 0, 0], line: 3}); mesh(cyl(0.08, 0.08, 0.034, 28), 0xc7ccd8, {parent: g, r: [PI / 2, 0, 0], line: 0}); return g; };

/** The one place. Store floor for x < 0 (shelves, cereal, soup display), parking lot for x > 0, buried wire at x = WX. */
export const WX = 8.5;
export const place = (scene) => {
  const g = group(scene);
  const tiles = paint(256, 256, (c) => { c.fillStyle = '#f4efe2'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#e3dcc8'; c.fillRect(0, 0, 128, 128); c.fillRect(128, 128, 128, 128); }, [9, 8]);
  mesh(new THREE.PlaneGeometry(14, 14), 0xffffff, {parent: g, r: [-PI / 2, 0, 0], p: [-7, 0, 0], mat: new THREE.MeshToonMaterial({map: tiles, gradientMap: toon(1).gradientMap}), line: 0});
  const asph = paint(256, 256, (c) => { c.fillStyle = '#5b5f73'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 300; i++) { c.fillStyle = i % 2 ? '#646880' : '#53566a'; c.fillRect(rnd(i) * 256, rnd(i + 9) * 256, 3, 3); } }, [6, 6]);
  mesh(new THREE.PlaneGeometry(WX + 0.6, 14), 0xffffff, {parent: g, r: [-PI / 2, 0, 0], p: [(WX + 0.6) / 2, 0.002, 0], mat: new THREE.MeshToonMaterial({map: asph, gradientMap: toon(1).gradientMap}), line: 0});
  mesh(new THREE.PlaneGeometry(14, 14), 0x7cc36a, {parent: g, r: [-PI / 2, 0, 0], p: [WX + 0.6 + 7, 0.001, 0], line: 0});
  // parking lines
  for (let i = 0; i < 6; i++) mesh(box(0.08, 0.01, 2.6, 0.004), 0xffffff, {parent: g, p: [1.6 + i * 1.6, 0.01, -3.2], line: 0});
  for (let i = 0; i < 6; i++) mesh(box(0.08, 0.01, 2.6, 0.004), 0xffffff, {parent: g, p: [1.6 + i * 1.6, 0.01, 3.4], line: 0});
  // the wire: a thin painted line at the edge of the lot (hidden until named), plus a glow strip
  const wire = mesh(box(0.14, 0.014, 14, 0.004), 0xffd23f, {parent: g, p: [WX, 0.012, 0], line: 0, glow: 0.6}); wire.visible = false;
  const curb = mesh(box(0.25, 0.12, 14, 0.03), 0xd8d2c4, {parent: g, p: [WX + 0.45, 0.06, 0], line: 3});
  // store: back wall, sign, door frame, shelves
  mesh(box(14, 3.6, 0.2, 0.04), 0xf2e2b8, {parent: g, p: [-7, 1.8, -5.4], line: 4});
  const sign = paint(512, 128, (c) => { c.fillStyle = '#e2574c'; c.fillRect(0, 0, 512, 128); c.fillStyle = '#fff'; c.font = '800 76px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('GROCERY', 256, 68); });
  mesh(new THREE.PlaneGeometry(3.4, 0.85), 0xffffff, {parent: g, p: [-4.2, 3.0, -5.28], mat: new THREE.MeshBasicMaterial({map: sign}), line: 0});
  for (const z of [-5.3, 5.3]) mesh(box(0.3, 3.4, 0.3, 0.05), 0xd8574a, {parent: g, p: [0, 1.7, z], line: 4});
  mesh(box(0.3, 0.3, 10.9, 0.05), 0xd8574a, {parent: g, p: [0, 3.4, 0], line: 4});
  const shelf = group(g, {p: [-5.2, 0, -4.6]});
  mesh(box(4.4, 2.2, 0.8, 0.04), 0xa7c7e7, {parent: shelf, p: [0, 1.1, 0], line: 4});
  const boxes = []; for (let r = 0; r < 3; r++) for (let i = 0; i < 9; i++) { const c = cereal(shelf); c.position.set(-1.9 + i * 0.47, 0.25 + r * 0.66, 0.38); c.scale.setScalar(0.9); boxes.push(c); }
  // soup display: a pyramid of cans
  const soup = group(g, {p: [-2.2, 0, 1.2]}); const cans = [];
  for (let r = 0; r < 5; r++) for (let i = 0; i < 5 - r; i++) for (let j = 0; j < 2; j++) { const c = soupCan(soup); const p = new THREE.Vector3((i - (4 - r) / 2) * 0.19, r * 0.2, j * 0.19 - 0.1); c.position.copy(p); c.userData.p0 = p.clone(); c.userData.i = cans.length; cans.push(c); }
  const scatter = (k) => cans.forEach((c) => { const i = c.userData.i, a = rnd(i) * PI * 2, r = 0.4 + rnd(i + 3) * 1.6; const p0 = c.userData.p0; c.position.set(p0.x + Math.cos(a) * r * k, Math.max(0, p0.y * (1 - k) + Math.sin(k * PI) * 0.6 * rnd(i + 5)), p0.z + Math.sin(a) * r * k); c.rotation.set(k * (PI / 2) * (i % 2 ? 1 : 0.6), a * k, 0); });
  // cart corral in the lot
  const corral = group(g, {p: [4.6, 0, 0.0]});
  for (const s of [-1, 1]) { mesh(cyl(0.04, 0.04, 3.4, 10), RED, {parent: corral, p: [s * 0.55, 0.9, 0], r: [PI / 2, 0, 0], line: 2}); for (const z of [-1.7, 1.7]) mesh(cyl(0.04, 0.04, 0.9, 10), RED, {parent: corral, p: [s * 0.55, 0.45, z], line: 2}); }
  // houses beyond the wire
  return {root: g, wire, boxes, soup, cans, scatter, shelf, corral};
};
