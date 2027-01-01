// Reusable toy props and sets for the Simply Weird 3D kit.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, extrude, poly, tube, paint, flat, rnd, toon} from './core.js';

/* ---------- textures ---------- */
const planks = (base, line, n = 5) => paint(1024, 1024, (c, w, h) => {
  c.fillStyle = base; c.fillRect(0, 0, w, h);
  for (let i = 0; i < n; i++) {
    c.fillStyle = `rgba(${i % 2 ? '255,240,210' : '90,40,10'},.09)`; c.fillRect(0, (i * h) / n, w, h / n);
    c.strokeStyle = line; c.lineWidth = 7; c.beginPath(); c.moveTo(0, (i * h) / n); c.lineTo(w, (i * h) / n); c.stroke();
    c.lineWidth = 3; c.globalAlpha = 0.35;
    for (let j = 0; j < 5; j++) { const y = ((i + 0.15 + rnd(i * 9 + j) * 0.7) * h) / n, x = rnd(i * 5 + j * 3) * w * 0.7; c.beginPath(); c.moveTo(x, y); c.bezierCurveTo(x + 90, y - 12, x + 180, y + 12, x + 280, y); c.stroke(); }
    c.globalAlpha = 1;
  }
});

export const lettuceLeaf = (parent, s = 1, o = {}) => {
  const g = new THREE.PlaneGeometry(1, 1.15, 14, 14), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    let x = p.getX(i) * 2, y = p.getY(i) / 0.575; const r = Math.hypot(x, y), a = Math.atan2(y, x), m = Math.max(Math.abs(x), Math.abs(y)) / (r || 1);
    const k = m * (1 + 0.07 * Math.sin(a * 11)); x *= k; y *= k;
    p.setXYZ(i, x * 0.42, y * 0.5, 0.18 * r * r * m * m + 0.07 * Math.sin(a * 9) * r * m);
  }
  g.computeVertexNormals();
  const l = group(parent, o);
  mesh(g, 0x7ed957, {parent: l, s, mat: toon(0x7ed957, {side: THREE.DoubleSide}), line: 0});
  mesh(tube([[0, -0.5, 0.06], [0, 0, 0.03], [0, 0.36, 0.09]], 0.022), 0xdff7c4, {parent: l, s, line: 0});
  return l;
};

export const cloud = (parent, p, s = 1) => {
  const g = group(parent, {p, s});
  [[0, 0, 0, 1], [1, -0.2, 0.1, 0.72], [-1.05, -0.18, 0, 0.78], [0.45, 0.42, -0.1, 0.72], [-0.5, 0.35, 0, 0.66]].forEach(([x, y, z, r]) => mesh(ball(r, 20, 14), 0xffffff, {parent: g, p: [x, y, z], s: [1, 0.72, 0.8], line: 0, shadow: false, receive: false, glow: 0.16}));
  return g;
};
export const tree = (parent, p, s = 1, col = 0x4fae4e) => {
  const g = group(parent, {p, s});
  mesh(cyl(0.2, 0.32, 1.7, 14), 0x8a5a3a, {parent: g, p: [0, 0.85, 0]});
  const top = group(g, {p: [0, 2.2, 0]}); g.userData.top = top;
  [[0, 0.5, 0, 1.15], [0.8, -0.1, 0.15, 0.8], [-0.8, -0.05, 0.1, 0.84], [0.1, -0.15, 0.75, 0.78], [0, 0, -0.7, 0.85]].forEach(([x, y, z, r], i) => mesh(ball(r, 20, 14), i % 2 ? col : 0x5fc25a, {parent: top, p: [x, y, z], line: 4}));
  return g;
};
export const house = (parent, p, col = 0xf2c9a0, roof = 0xd8574a, s = 1, ry = 0) => {
  const g = group(parent, {p, s, r: [0, ry, 0]});
  mesh(box(2.6, 1.7, 2.2, 0.04), col, {parent: g, p: [0, 0.85, 0], line: 4});
  mesh(extrude(poly([[-1.62, 0], [1.62, 0], [0, 1.25]]), 2.5, 0.05), roof, {parent: g, p: [0, 1.68, -1.25], line: 4});
  mesh(box(0.5, 0.95, 0.08), 0x7a4b34, {parent: g, p: [0, 0.48, 1.12], line: 3});
  for (const x of [-0.8, 0.8]) mesh(box(0.5, 0.5, 0.08), 0xbfe9ff, {parent: g, p: [x, 0.95, 1.12], line: 3, glow: 0.25});
  mesh(box(0.3, 0.8, 0.3), 0xb5604b, {parent: g, p: [0.8, 2.6, -0.4], line: 3});
  return g;
};
export const feather = (parent) => { const g = group(parent); mesh(ball(0.12, 12, 8), 0xffffff, {parent: g, s: [0.45, 1.5, 0.12], line: 3, shadow: false}); return g; };

/* ---------- sets ---------- */
/** Bench (top surface at y=0) in front of a tool wall. */
export const workshop = (scene) => {
  const g = group(scene);
  const wood = new THREE.MeshToonMaterial({map: planks('#d99a5b', '#9c5f33'), gradientMap: toon(1).gradientMap});
  mesh(box(13, 0.5, 6.4, 0.1), 0xd99a5b, {parent: g, p: [0, -0.25, 0.2], mat: wood});
  mesh(box(13, 0.7, 0.3, 0.05), 0xa8683a, {parent: g, p: [0, -0.75, 3.2]});
  for (const x of [-5.6, 5.6]) mesh(box(0.7, 5, 0.7), 0x8f5630, {parent: g, p: [x, -3, 2.6]});
  mesh(new THREE.PlaneGeometry(60, 40), 0x3b4a72, {parent: g, p: [0, -6, 6], r: [-Math.PI / 2, 0, 0], line: 0});
  const peg = paint(512, 512, (c) => { c.fillStyle = '#4d8f9e'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#397483'; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(32 + i * 64, 32 + j * 64, 7, 0, 7); c.fill(); } }, [5, 4]);
  mesh(new THREE.PlaneGeometry(26, 20), 0xffffff, {parent: g, p: [0, 5, -3.6], mat: new THREE.MeshToonMaterial({map: peg, gradientMap: toon(1).gradientMap}), line: 0});
  // tools hanging on the wall
  const T = (x, y, r = 0) => group(g, {p: [x, y, -3.3], r: [0, 0, r]});
  let t = T(-3.4, 4.4, 0.12); mesh(cyl(0.09, 0.12, 1.7), 0xe0a050, {parent: t, p: [0, -0.7, 0]}); mesh(box(0.95, 0.36, 0.34), 0x8b93a7, {parent: t, p: [0, 0.25, 0]});
  t = T(-1.9, 4.2, -0.1); mesh(box(0.26, 1.7, 0.12), 0xaab4c8, {parent: t}); mesh(ringGeo(0.26, 0.11, 24, 4.4), 0xaab4c8, {parent: t, p: [0, 1, 0], r: [0, 0, 2.5]}); mesh(ringGeo(0.2, 0.1, 24), 0xaab4c8, {parent: t, p: [0, -0.95, 0]});
  t = T(3.3, 4.6, 0); mesh(extrude(poly([[-1.2, 0.3], [0.9, 0.18], [0.9, -0.14], [-1.2, -0.5]]), 0.06, 0.02), 0xc7d0de, {parent: t}); mesh(box(0.7, 0.85, 0.18, 0.09), 0xe2574c, {parent: t, p: [-1.4, -0.1, 0.03]});
  [0xf5c33b, 0xe2574c, 0x57b8e8].forEach((c, i) => { const s = T(0.2 + i * 0.55, 4.5); mesh(cyl(0.13, 0.1, 0.6), c, {parent: s, p: [0, 0.3, 0]}); mesh(cyl(0.045, 0.045, 0.8), 0xc7d0de, {parent: s, p: [0, -0.4, 0]}); });
  mesh(box(9.2, 0.18, 0.9), 0xb87a45, {parent: g, p: [0, 6.3, -3.1]});
  [[-3.4, 0xf28b50, 0.5], [-2.4, 0x5fc25a, 0.42], [-1.2, 0xf5c33b, 0.55], [1.4, 0x57b8e8, 0.48], [2.5, 0xe86fa8, 0.5], [3.6, 0xc7d0de, 0.4]].forEach(([x, c, r]) => { mesh(cyl(r, r, r * 1.8), c, {parent: g, p: [x, 6.4 + r * 0.9, -3]}); mesh(cyl(r * 1.05, r * 1.05, 0.12), 0xf4f1ea, {parent: g, p: [x, 6.4 + r * 1.8, -3]}); });
  // clutter at the back of the bench
  mesh(lathe([[0, 0], [0.42, 0], [0.45, 0.9], [0.4, 0.9], [0.38, 0.1], [0, 0.1]]), 0xf4f1ea, {parent: g, p: [4.2, 0, -1.7]}); mesh(ringGeo(0.24, 0.07, 20), 0xf4f1ea, {parent: g, p: [4.72, 0.45, -1.7]});
  mesh(box(1.5, 0.75, 0.9), 0xe2574c, {parent: g, p: [-4.3, 0.375, -1.8]}); mesh(box(1.55, 0.2, 0.95), 0xc9443b, {parent: g, p: [-4.3, 0.82, -1.8]}); mesh(ringGeo(0.3, 0.06, 20, Math.PI), 0x2c2a40, {parent: g, p: [-4.3, 0.92, -1.8]});
  const lamp = group(g, {p: [0, 9.6, 0.4]}); mesh(cyl(0.04, 0.04, 5), 0x2c2a40, {parent: lamp, p: [0, 2.6, 0], line: 0}); mesh(lathe([[0.15, 0.6], [0.3, 0.55], [1.15, -0.2], [1.1, -0.24], [0.25, 0.45], [0, 0.5]]), 0xf5c33b, {parent: lamp, mat: toon(0xf5c33b, {side: 2}), shadow: false}); mesh(ball(0.32), 0xfff3c4, {parent: lamp, p: [0, -0.02, 0], glow: 0.9, shadow: false, line: 0});
  return g;
};

export const rugTexture = () => paint(1024, 768, (c, w, h) => {
  c.fillStyle = '#c94f5d'; c.fillRect(0, 0, w, h); c.strokeStyle = '#f6d9a8'; c.lineWidth = 26; c.strokeRect(46, 46, w - 92, h - 92); c.lineWidth = 8; c.strokeRect(84, 84, w - 168, h - 168);
  for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { const x = 180 + i * 133, y = 170 + j * 142; c.fillStyle = (i + j) % 2 ? '#f6d9a8' : '#3f6f9e'; c.beginPath(); c.moveTo(x, y - 52); c.lineTo(x + 46, y); c.lineTo(x, y + 52); c.lineTo(x - 46, y); c.fill(); c.fillStyle = '#c94f5d'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); }
});
/** Living room, floor at y=0. userData: couch, cushions. */
export const living = (scene, o = {}) => {
  const g = group(scene), W2 = o.w || 14;
  mesh(new THREE.PlaneGeometry(W2, 12), 0xffffff, {parent: g, p: [0, 0, 1], r: [-Math.PI / 2, 0, 0], mat: new THREE.MeshToonMaterial({map: planks('#c78a5a', '#93603a', 9), gradientMap: toon(1).gradientMap}), line: 0});
  const wall = paint(512, 512, (c) => { c.fillStyle = '#f3d9a6'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#ecc98c'; for (let i = 0; i < 8; i += 2) c.fillRect(i * 64, 0, 64, 512); }, [W2 / 7, 1]);
  mesh(new THREE.PlaneGeometry(W2, o.h || 12), 0xffffff, {parent: g, p: [0, (o.h || 12) / 2, -4.2], mat: new THREE.MeshToonMaterial({map: wall, gradientMap: toon(1).gradientMap}), line: 0});
  mesh(box(W2, 0.45, 0.14), 0xfaf3e4, {parent: g, p: [0, 0.22, -4.1], line: 3});
  const rug = mesh(new THREE.PlaneGeometry(6.6, 4.9), 0xffffff, {parent: g, p: [0, 0.03, 1.2], r: [-Math.PI / 2, 0, 0], mat: new THREE.MeshToonMaterial({map: rugTexture(), gradientMap: toon(1).gradientMap}), line: 0});
  const couch = group(g, {p: [0, 0, -2.7]});
  mesh(box(5.4, 0.8, 1.9, 0.16), 0x4f7fd0, {parent: couch, p: [0, 0.65, 0]}); mesh(box(5.4, 1.7, 0.6, 0.22), 0x4573c2, {parent: couch, p: [0, 1.5, -0.75]});
  for (const x of [-2.75, 2.75]) mesh(box(0.65, 1.4, 1.95, 0.25), 0x4573c2, {parent: couch, p: [x, 0.95, 0]});
  for (const x of [-2.5, 2.5]) for (const z of [-0.7, 0.7]) mesh(cyl(0.09, 0.07, 0.3), 0x6b4229, {parent: couch, p: [x, 0.12, z]});
  const cushions = [-1.25, 1.25].map((x) => mesh(box(2.4, 0.42, 1.55, 0.18), 0x6a9ae6, {parent: couch, p: [x, 1.18, 0.12]}));
  const pillow = mesh(box(1, 0.95, 0.35, 0.17), 0xf5c33b, {parent: couch, p: [1.8, 1.85, -0.2], r: [-0.25, 0, 0.12]});
  mesh(box(1.9, 1.4, 0.1), 0x6b4229, {parent: g, p: [-1.4, 4.6, -4.1]}); mesh(box(1.6, 1.1, 0.1), 0x8fd0f0, {parent: g, p: [-1.4, 4.6, -4.04], line: 0}); mesh(ball(0.5, 20, 12), 0x5fc25a, {parent: g, p: [-1.2, 4.2, -4.05], s: [1.2, 0.6, 0.1], line: 0});
  mesh(box(1.1, 1.4, 0.1), 0x2c2a40, {parent: g, p: [1.2, 4.7, -4.1]}); mesh(box(0.85, 1.15, 0.1), 0xf7a8c4, {parent: g, p: [1.2, 4.7, -4.04], line: 0});
  const lamp = group(g, {p: [4.2, 0, -2.6]}); mesh(cyl(0.45, 0.5, 0.12), 0x2c2a40, {parent: lamp, p: [0, 0.06, 0]}); mesh(cyl(0.05, 0.05, 3.6), 0x2c2a40, {parent: lamp, p: [0, 1.8, 0]}); mesh(cyl(0.42, 0.75, 0.95), 0xfff0c0, {parent: lamp, p: [0, 3.8, 0], glow: 0.35});
  const pot = group(g, {p: [-4.3, 0, -2.6]}); mesh(cyl(0.5, 0.36, 0.8), 0xe07a4f, {parent: pot, p: [0, 0.4, 0]});
  for (let i = 0; i < 7; i++) { const a = (i / 7) * 6.28; mesh(ball(0.5, 14, 10), i % 2 ? 0x4fae4e : 0x6cc75f, {parent: pot, p: [Math.cos(a) * 0.5, 1.6 + (i % 3) * 0.4, Math.sin(a) * 0.4], s: [0.35, 1.25, 0.2], r: [Math.sin(a) * 0.5, 0, -Math.cos(a) * 0.6], line: 4}); }
  g.userData = {couch, cushions, pillow, rug};
  return g;
};

/** Suburb: grass at y=0, streets, houses, hills. */
export const suburb = (scene, o = {}) => {
  const g = group(scene);
  const grass = paint(512, 512, (c) => { c.fillStyle = '#7ccc62'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#71c058'; c.fillRect(0, 0, 256, 512); }, [24, 1]);
  mesh(new THREE.PlaneGeometry(260, 260), 0xffffff, {parent: g, r: [-Math.PI / 2, 0, 0], p: [0, 0, -40], mat: new THREE.MeshToonMaterial({map: grass, gradientMap: toon(1).gradientMap}), line: 0});
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -4, -72 - rnd(i) * 12], s: [1.5, 0.75 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false});
  const cols = [0xf2c9a0, 0xbfe0f2, 0xf7e3a1, 0xe9c1d4, 0xd8ecc4], roofs = [0xd8574a, 0x4f73b8, 0xa8683a, 0x7a5fb0];
  if (o.houses !== false) for (let i = 0; i < 9; i++) house(g, [-32 + i * 8, 0, -22 - (i % 2) * 3], cols[i % 5], roofs[i % 4], 1.55, (rnd(i) - 0.5) * 0.3);
  if (o.houses !== false) for (let i = 0; i < 10; i++) tree(g, [-36 + i * 8 + 0.5, 0, -17 - rnd(i * 7) * 3], 1 + rnd(i) * 0.5);
  mesh(new THREE.PlaneGeometry(200, 3.4), 0x8d93a8, {parent: g, p: [0, 0.02, -13.5], r: [-Math.PI / 2, 0, 0], line: 0});
  for (let i = 0; i < 26; i++) mesh(new THREE.PlaneGeometry(1.4, 0.16), 0xffffff, {parent: g, p: [-40 + i * 3.2, 0.04, -13.5], r: [-Math.PI / 2, 0, 0], line: 0});
  const cl = [[-9, 15, -34, 2.6], [10, 18, -38, 3.2], [1, 23, -44, 3.6], [-19, 21, -44, 3], [22, 14, -40, 2.4]].map(([x, y, z, s]) => cloud(g, [x, y, z], s));
  for (let i = 0; i < 40; i++) { const x = (rnd(i) - 0.5) * 26, z = 3 - rnd(i + 50) * 14; if (Math.abs(z + 13.5) < 2.3) continue; mesh(new THREE.ConeGeometry(0.07, 0.34, 5), 0x4fae4e, {parent: g, p: [x, 0.15, z], line: 0, shadow: false}); if (i % 4 === 0) { mesh(ball(0.1, 10, 8), [0xffffff, 0xf5c33b, 0xf28bb8][i % 3], {parent: g, p: [x + 0.15, 0.34, z], line: 0}); } }
  g.userData = {clouds: cl};
  return g;
};
/** Little town seen from above: three blocks between the drone and the landing pad. */
export const blocks = (scene) => {
  const g = group(scene), flatMesh = (w, d, c, p) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-Math.PI / 2, 0, 0], line: 0});
  flatMesh(260, 260, 0x7ccc62, [0, 0, -40]);
  const cols = [0xf2c9a0, 0xbfe0f2, 0xf7e3a1, 0xe9c1d4, 0xd8ecc4], roofs = [0xd8574a, 0x4f73b8, 0xa8683a, 0x7a5fb0];
  for (let r = 0; r < 4; r++) { flatMesh(260, 2.6, 0x8d93a8, [0, 0.03, -4 - r * 11]); for (let i = 0; i < 14; i++) flatMesh(1.2, 0.14, 0xffffff, [-20 + i * 3, 0.05, -4 - r * 11]); }
  for (const x of [-10.5, 10.5]) flatMesh(2.6, 260, 0x8d93a8, [x, 0.025, -40]);
  let k = 0;
  for (let r = 0; r < 4; r++) for (const x of [-16, -6.2, 6.2, 16]) { k++; house(g, [x, 0, -9.6 - r * 11], cols[k % 5], roofs[(k * 3) % 4], 1.35, x < 0 ? 0.12 : -0.12); tree(g, [x + (k % 2 ? 2.9 : -2.9), 0, -8.4 - r * 11], 0.95 + rnd(k) * 0.4); }
  for (let i = 0; i < 7; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-54 + i * 18, -4, -92], s: [1.6, 0.9 + rnd(i) * 0.4, 0.6], line: 0, shadow: false});
  [[-12, 22, -70, 3], [8, 26, -76, 3.6], [22, 20, -70, 2.8]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  return g;
};
export const landingPad = (parent, p, s = 1) => {
  const g = group(parent, {p, s});
  mesh(cyl(1.5, 1.6, 0.16, 40), 0xff8a3d, {parent: g, p: [0, 0.08, 0]}); mesh(cyl(1.2, 1.2, 0.03, 40), 0xffffff, {parent: g, p: [0, 0.17, 0], line: 0});
  for (const x of [-0.42, 0.42]) mesh(box(0.24, 0.05, 1.25, 0.02), 0x1b1830, {parent: g, p: [x, 0.2, 0], line: 0}); mesh(box(0.8, 0.05, 0.24, 0.02), 0x1b1830, {parent: g, p: [0, 0.2, 0], line: 0});
  return g;
};
export const pin = (parent, col = 0xff4b4b) => { const g = group(parent); mesh(lathe([[0, 0], [0.16, 0.3], [0.42, 0.8], [0.62, 1.2], [0.72, 1.55], [0.7, 1.8], [0.6, 2.03], [0.42, 2.2], [0.2, 2.29], [0, 2.31]]), col, {parent: g}); mesh(ball(0.3, 20, 14), 0xffffff, {parent: g, p: [0, 1.62, 0.6], s: [1, 1, 0.5], line: 0}); return g; };
export const steeringWheel = (parent) => { const g = group(parent); mesh(ringGeo(0.8, 0.12, 48), 0x343150, {parent: g}); mesh(cyl(0.22, 0.22, 0.16), 0xe2574c, {parent: g, r: [Math.PI / 2, 0, 0]}); for (const a of [0, 2.3, -2.3]) mesh(box(0.13, 0.68, 0.1), 0x8b93a7, {parent: group(g, {r: [0, 0, a + Math.PI]}), p: [0, 0.42, 0]}); return g; };
export const tailFin = (parent) => { const g = group(parent); mesh(extrude(poly([[-0.8, -0.6], [0.25, -0.6], [0.35, 0.95], [-0.1, 0.95]]), 0.16, 0.03), 0xf4f1ea, {parent: g}); mesh(extrude(poly([[0.36, -0.6], [0.85, -0.6], [0.78, 0.95], [0.46, 0.95]]), 0.14, 0.03), 0xe2574c, {parent: g}); return g; };
export const mouse = (parent) => {
  const g = group(parent); mesh(ball(1, 36, 22), 0xf4f1ea, {parent: g, p: [0, 0.28, 0], s: [0.72, 0.5, 1.1]}); mesh(tube([[0, 0.79, 0.05], [0, 0.72, 0.55], [0, 0.52, 0.95], [0, 0.3, 1.09]], 0.025), 0x343150, {parent: g, line: 0}); mesh(tube([[-0.71, 0.4, 0.05], [-0.4, 0.71, 0.05], [0, 0.79, 0.05], [0.4, 0.71, 0.05], [0.71, 0.4, 0.05]], 0.025), 0x343150, {parent: g, line: 0}); mesh(cyl(0.16, 0.16, 0.14), 0xff8a3d, {parent: g, p: [0, 0.68, 0.55], r: [0, 0, Math.PI / 2], line: 4});
  mesh(tube([[0, 0.25, 1.05], [0.2, 0.12, 2], [1.4, 0.08, 2.9], [4.5, 0.08, 2.2]], 0.06), 0x343150, {parent: g, line: 3}); return g;
};
export {planks};
