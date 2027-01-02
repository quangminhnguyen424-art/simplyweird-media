// Everything that is built for "Your car is sliding on ice": the open toy car, the soup, the winter road, the tire bench, the pedals.
import {THREE, clamp, lerp, rnd, mesh, group, box, ball, cyl, lathe, flat, toon, extrude, poly, tube, ringGeo, paint} from '../../lib/core.js';
import {house, cloud} from '../../lib/props.js';

export const WR = 0.62;                       // wheel radius
export const SNOW = 0xf3f8ff, ICE = 0xa9dcf5, YELLOW = 0xffc92e, DARK = 0x343150;
/** Tire with treads, a hub star and one red mark, so any turn can be seen. Axle along x. userData.spin = group to turn. */
export const wheel = (parent, r = WR, w = 0.46) => {
  const g = group(parent), s = group(g); g.userData.spin = s;
  mesh(cyl(r, r, w, 40), DARK, {parent: s, r: [0, 0, Math.PI / 2], line: 4});
  for (let i = 0; i < 14; i++) { const a = (i / 14) * 6.283; mesh(box(w * 1.02, r * 0.13, r * 0.2, 0.02), 0x4a4670, {parent: s, p: [0, Math.cos(a) * r, Math.sin(a) * r], r: [a, 0, 0], line: 0}); }
  for (const x of [-1, 1]) { mesh(cyl(r * 0.6, r * 0.6, 0.05, 32), 0xe9edf5, {parent: s, p: [x * w * 0.5, 0, 0], r: [0, 0, Math.PI / 2], line: 3}); for (let i = 0; i < 5; i++) mesh(box(0.04, r * 0.5, r * 0.15, 0.01), 0x8b93a7, {parent: group(s, {p: [x * (w * 0.5 + 0.03), 0, 0], r: [(i / 5) * 6.283, 0, 0]}), p: [0, r * 0.3, 0], line: 0}); mesh(ball(r * 0.13, 14, 10), DARK, {parent: s, p: [x * (w * 0.5 + 0.03), 0, 0], s: [0.5, 1, 1], line: 0}); }
  return g;
};
/** Bowl of tomato soup. userData.set(level 0..1, tilt [x, z]) */
export const soupBowl = (parent, s = 1) => {
  const g = group(parent, {s});
  mesh(lathe([[0, 0], [0.2, 0], [0.22, 0.05], [0.4, 0.2], [0.47, 0.38], [0.43, 0.38], [0.36, 0.22], [0.18, 0.09], [0, 0.08]]), 0x4aa8e8, {parent: g, line: 4, mat: toon(0x4aa8e8, {side: THREE.DoubleSide})});
  mesh(ringGeo(0.45, 0.03, 44), 0xffffff, {parent: g, p: [0, 0.38, 0], r: [Math.PI / 2, 0, 0], line: 0});
  const so = group(g, {p: [0, 0.33, 0]}); mesh(cyl(0.42, 0.42, 0.03, 40), 0xff7a35, {parent: so, line: 0, glow: 0.25});
  [[0.12, 0.1], [-0.18, 0.05], [0.02, -0.2], [0.22, -0.1], [-0.1, 0.24]].forEach(([x, z], i) => mesh(ball(0.055, 12, 8), i % 2 ? 0x6cc063 : 0xffd27a, {parent: so, p: [x, 0.02, z], s: [1, 0.5, 1], line: 2}));
  const steam = [0, 1, 2].map((i) => mesh(tube([[0, 0, 0], [0.05, 0.13, 0], [-0.05, 0.27, 0], [0.04, 0.42, 0]], 0.018, 16), 0xffffff, {parent: g, p: [-0.16 + i * 0.16, 0.45, 0], line: 0, mat: flat(0xffffff, 0.8), shadow: false}));
  g.userData = {so, steam, set(l, t = 0, tilt = [0, 0]) { so.visible = l > 0.02; so.position.y = lerp(0.12, 0.33, l); const k = lerp(0.5, 1, l); so.scale.set(k, 1, k); so.rotation.set(tilt[0], 0, tilt[1]); steam.forEach((m, i) => { m.visible = l > 0.5; m.position.y = 0.45 + 0.05 * Math.sin(t * 3 + i * 2); m.rotation.y = t * 1.4 + i; }); }};
  g.userData.set(1); return g;
};
/** Open toy car, nose to +z, wheels on y=0. Left (driver) is +x. */
export const car = (parent) => {
  const root = group(parent), g = group(root), c2 = 0xf2a81d;
  mesh(box(2.7, 0.5, 5.0, 0.2), 0x4a4668, {parent: g, p: [0, 0.62, 0]});
  mesh(box(3.0, 0.72, 5.3, 0.26), YELLOW, {parent: g, p: [0, 1.05, 0]});
  mesh(box(2.7, 0.42, 1.8, 0.2), YELLOW, {parent: g, p: [0, 1.5, 1.62]}); mesh(box(0.5, 0.06, 1.7, 0.03), 0xffffff, {parent: g, p: [0, 1.71, 1.62], line: 0});
  mesh(box(2.8, 0.5, 0.95, 0.2), YELLOW, {parent: g, p: [0, 1.5, -2.05]});
  for (const s of [-1, 1]) mesh(box(0.22, 0.34, 2.5, 0.1), c2, {parent: g, p: [s * 1.36, 1.5, -0.4]});
  mesh(box(2.55, 0.08, 2.4, 0.03), 0x5a3a2e, {parent: g, p: [0, 1.4, -0.35], line: 0}); mesh(box(2.4, 0.95, 0.3, 0.12), 0xb5573c, {parent: g, p: [0, 1.8, -1.35]});
  mesh(box(2.6, 0.36, 0.34, 0.12), 0x4a4668, {parent: g, p: [0, 1.72, 0.72]});
  // windshield: low frame, clear pane
  const ws = group(g, {p: [0, 1.72, 0.95], r: [-0.3, 0, 0]}); for (const x of [-1.25, 1.25]) mesh(box(0.1, 0.72, 0.1, 0.04), 0xffffff, {parent: ws, p: [x, 0.34, 0]}); mesh(box(2.6, 0.1, 0.1, 0.04), 0xffffff, {parent: ws, p: [0, 0.7, 0]}); mesh(new THREE.PlaneGeometry(2.45, 0.66), 0xbfe9ff, {parent: ws, p: [0, 0.35, 0], opacity: 0.22, line: 0, side: THREE.DoubleSide});
  const wsSplat = [[-0.75, 0.34, 0.2], [-0.4, 0.48, 0.13], [-0.98, 0.5, 0.1], [-0.15, 0.24, 0.12], [-0.6, 0.12, 0.12], [0.2, 0.42, 0.07]].map(([x, y, r]) => mesh(ball(r, 18, 12), 0xff7a35, {parent: ws, p: [x, y, 0.03], s: [1.15, 1, 0.14], line: 3, shadow: false, glow: 0.2}));
  for (const s of [-1, 1]) { mesh(ball(0.25, 24, 16), 0xfff6cf, {parent: g, p: [s * 1.02, 1.14, 2.62], s: [1, 1, 0.45], glow: 0.35}); mesh(box(0.42, 0.2, 0.1, 0.05), 0xe2574c, {parent: g, p: [s * 1.02, 1.15, -2.66], glow: 0.2}); mesh(new THREE.TorusGeometry(0.76, 0.13, 10, 30, Math.PI), c2, {parent: g, p: [s * 1.42, 0.68, 1.7], r: [0, Math.PI / 2, 0], s: [1, 1, 1.5]}); mesh(new THREE.TorusGeometry(0.76, 0.13, 10, 30, Math.PI), c2, {parent: g, p: [s * 1.42, 0.68, -1.7], r: [0, Math.PI / 2, 0], s: [1, 1, 1.5]}); }
  mesh(box(1.1, 0.24, 0.1, 0.05), DARK, {parent: g, p: [0, 1.06, 2.66]}); mesh(box(2.6, 0.2, 0.24, 0.08), 0xd5dbe8, {parent: g, p: [0, 0.72, 2.66]}); mesh(box(2.6, 0.2, 0.24, 0.08), 0xd5dbe8, {parent: g, p: [0, 0.72, -2.68]});
  const wh = [[1.34, 1.7], [-1.34, 1.7], [1.34, -1.7], [-1.34, -1.7]].map(([x, z]) => { const h = group(root, {p: [x, WR, z]}), w = wheel(h); return {h, spin: w.userData.spin}; });
  const sw = group(g, {p: [0.72, 1.98, 0.5], r: [-0.5, 0, 0]}), rim = group(sw); mesh(ringGeo(0.42, 0.055, 44), DARK, {parent: rim, line: 4}); mesh(cyl(0.12, 0.12, 0.1, 24), 0xe2574c, {parent: rim, r: [Math.PI / 2, 0, 0], line: 3}); for (const a of [0, 2.2, -2.2]) mesh(box(0.07, 0.36, 0.05, 0.02), 0x8b93a7, {parent: group(rim, {r: [0, 0, a]}), p: [0, 0.22, 0], line: 3});
  mesh(ball(0.055, 12, 8), 0xffffff, {parent: rim, p: [0, 0.42, 0.05], line: 2});
  root.userData = {g, wh, rim, ws, wsSplat, sw,
    /** steer: road-wheel angle in rad (+ = left), front/rear: wheel turn angles in rad */
    set({steer = 0, front = 0, rear = 0, pitch = 0, roll = 0, bounce = 0, hand = steer * 3} = {}) { wh.forEach((w, i) => { w.h.rotation.y = i < 2 ? steer : 0; w.spin.rotation.x = i < 2 ? front : rear; }); g.rotation.set(pitch, 0, roll); g.position.y = bounce; rim.rotation.z = -hand; },
    /** point on the wheel rim, seen from the driver's seat: a = 0 top, + clockwise for the driver */
    rimPoint(a) { return rim.parent.localToWorld(new THREE.Vector3(0.42 * Math.sin(-a), 0.42 * Math.cos(a), 0.04)); }};
  return root;
};
export const pine = (parent, p, s = 1) => { const g = group(parent, {p, s}); mesh(cyl(0.16, 0.22, 0.9, 12), 0x8a5a3a, {parent: g, p: [0, 0.4, 0], line: 4}); [[1.25, 1.5, 1.35], [1.0, 1.35, 2.2], [0.7, 1.2, 3.0]].forEach(([r, h, y], i) => { mesh(new THREE.ConeGeometry(r, h, 20), i % 2 ? 0x3f9a6a : 0x358a60, {parent: g, p: [0, y, 0], line: 4}); mesh(new THREE.ConeGeometry(r * 0.62, h * 0.55, 20), SNOW, {parent: g, p: [0, y + h * 0.27, 0], line: 0}); }); return g; };

/* ---- the road: straight along +z, then a left bend (towards +x) of radius R that starts at z = 0 ---- */
export const R = 17, HALF = 3.7, ARC = 1.45;
export const along = (s) => { if (s <= 0) return {x: 0, z: s, a: 0}; const a = s / R; if (a <= ARC) return {x: R - R * Math.cos(a), z: R * Math.sin(a), a}; const e = s - R * ARC; return {x: R - R * Math.cos(ARC) + Math.sin(ARC) * e, z: R * Math.sin(ARC) + Math.cos(ARC) * e, a: ARC}; };
const ribbon = (h, y, s0, s1, off = 0, n = 160) => { const pos = [], uv = [], ix = []; for (let i = 0; i <= n; i++) { const s = lerp(s0, s1, i / n), q = along(s), nx = Math.cos(q.a), nz = -Math.sin(q.a); for (const e of [1, -1]) { pos.push(q.x + nx * (off + e * h), y, q.z + nz * (off + e * h)); uv.push(e > 0 ? 0 : 1, s / 8); } if (i < n) { const k = i * 2; ix.push(k, k + 1, k + 2, k + 1, k + 3, k + 2); } } const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); g.setIndex(ix); g.computeVertexNormals(); return g; };
export const iceTexture = (c, w, h) => { c.fillStyle = '#a6daf4'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.fillStyle = i % 3 ? 'rgba(255,255,255,.34)' : 'rgba(110,180,225,.45)'; const x = rnd(i) * w, y = rnd(i + 40) * h, l = 40 + rnd(i + 9) * 150; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 16 + 14 * rnd(i + 3), y); c.lineTo(x + 16 - l * 0.35, y + l); c.lineTo(x - l * 0.35, y + l); c.fill(); } c.strokeStyle = 'rgba(255,255,255,.7)'; c.lineWidth = 3; for (let i = 0; i < 7; i++) { const x = rnd(i + 70) * w, y = rnd(i + 80) * h, a = 0.9 + rnd(i) * 0.7, l = 40 + 60 * rnd(i + 3); c.beginPath(); c.moveTo(x, y); c.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); c.lineTo(x + Math.cos(a) * l * 1.6 + 14, y + Math.sin(a) * l * 1.5); c.stroke(); } };
/** Winter road. userData.bank = the snowbank that waits straight ahead. */
export const winter = (scene) => {
  const g = group(scene), tx = paint(512, 512, iceTexture, [1, 1]); tx.wrapS = tx.wrapT = THREE.RepeatWrapping; const snowM = toon(SNOW);
  mesh(new THREE.PlaneGeometry(320, 320), SNOW, {parent: g, p: [0, -0.03, 10], r: [-Math.PI / 2, 0, 0], line: 0, mat: snowM});
  mesh(ribbon(HALF + 0.35, 0, -90, 80), 0xd3e6f6, {parent: g, line: 0, shadow: false}); mesh(ribbon(HALF, 0.015, -90, 80), 0xffffff, {parent: g, line: 0, shadow: false, mat: new THREE.MeshToonMaterial({map: tx, gradientMap: toon(1).gradientMap})});
  for (let s = -88; s < 78; s += 5) mesh(ribbon(0.09, 0.03, s, s + 2.2, 0, 6), 0xffe27a, {parent: g, line: 0, shadow: false});
  const lump = (s, off, r, k) => { const q = along(s), nx = Math.cos(q.a), nz = -Math.sin(q.a); return mesh(ball(r, 20, 14), SNOW, {parent: g, p: [q.x + nx * off, r * 0.1, q.z + nz * off], s: [1.15, 0.72 + 0.2 * rnd(k), 1.15], line: 4}); };
  for (let s = -60, k = 0; s < 74; s += 2.1, k++) { lump(s, -(HALF + 1.15 + 0.3 * rnd(k)), 1.0 + 0.45 * rnd(k + 5), k); lump(s, HALF + 1.15 + 0.3 * rnd(k + 2), 0.95 + 0.4 * rnd(k + 7), k); }
  for (let s = -56; s < 70; s += 8) for (const e of [-1, 1]) { const q = along(s), o = e * (HALF + 0.55); const m = group(g, {p: [q.x + Math.cos(q.a) * o, 0, q.z - Math.sin(q.a) * o]}); mesh(cyl(0.07, 0.07, 1.7, 12), 0xff7a35, {parent: m, p: [0, 0.85, 0], line: 3}); mesh(cyl(0.075, 0.075, 0.25, 12), 0xffffff, {parent: m, p: [0, 1.45, 0], line: 0}); }
  const big = pine(g, [0.2, 0, 17.2], 2.3);
  for (let i = 0; i < 34; i++) { const s = -56 + i * 3.9, e = i % 2 ? 1 : -1, q = along(s), o = e * (8 + 9 * rnd(i)); if (e > 0 && s > 4) continue; const x = q.x + Math.cos(q.a) * o, z = q.z - Math.sin(q.a) * o; if (Math.hypot(x - 0.2, z - 17) < 5) continue; pine(g, [x, 0, z], 1.1 + rnd(i + 4) * 0.8); }
  const cols = [0xf2c9a0, 0xe98a7a, 0xf7e3a1, 0xbfe0f2]; [[-14, 27, 2.5], [10, 34, 2.9], [-26, 12, -1.2], [15, -9, 1.6], [-17, -20, -1.4], [17, -32, 1.5]].forEach(([x, z, a], i) => house(g, [x, 0, z], cols[i % 4], 0xf6faff, 1.7, a));
  for (let i = 0; i < 9; i++) mesh(ball(16, 24, 14), i % 2 ? 0xdfecfa : 0xeef5ff, {parent: g, p: [-84 + i * 21, -6, 92 + rnd(i) * 10], s: [1.4, 0.8 + rnd(i + 3) * 0.6, 0.6], line: 0, shadow: false}), mesh(ball(16, 24, 14), i % 2 ? 0xdfecfa : 0xeef5ff, {parent: g, p: [-84 + i * 21, -6, -100 - rnd(i) * 10], s: [1.4, 0.8 + rnd(i + 3) * 0.6, 0.6], line: 0, shadow: false});
  [[-12, 24, 80, 4], [14, 28, 84, 5], [-9, 22, -88, 4], [15, 27, -84, 4.6], [0, 33, 90, 4.4]].forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
  g.userData = {tree: big}; return g;
};
/** Falling snow around a point. */
export const snowfall = (scene, n = 70, box3 = [14, 9, 14]) => { const g = group(scene), geo = ball(1, 8, 6), ms = [...Array(n)].map((_, i) => mesh(geo, 0xffffff, {parent: g, mat: flat(0xffffff), line: 0, shadow: false, s: 0.035 + 0.04 * rnd(i)})); g.userData.set = (t, x, y, z) => ms.forEach((m, i) => { const w = (v, a, b) => ((((v - a) % b) + b) % b) + a; const bx = box3[0], by = box3[1], bz = box3[2]; m.position.set(w(rnd(i) * 99 + 0.5 * Math.sin(t + i), x - bx / 2, bx), w(rnd(i + 7) * 99 - t * (1.2 + rnd(i + 2)), y, by), w(rnd(i + 13) * 99, z - bz / 2, bz)); }); return g; };

/** Tire bench: one big tire on sliding ice, seen from the side. Travel is to the right (+x). userData.set(ground, turn, steer) */
export const bench = (scene, r = 1.9) => {
  const g = group(scene), iceG = group(g), hub = group(g, {p: [0, r, 0]}), st = group(hub, {r: [0, Math.PI / 2, 0]}), w = wheel(st, r, 1.25);
  const tx = paint(512, 512, iceTexture, [10, 1.2]), im = new THREE.MeshToonMaterial({map: tx, gradientMap: toon(1).gradientMap});
  mesh(new THREE.PlaneGeometry(60, 7.2), 0xffffff, {parent: g, p: [0, 0, 0.6], r: [-Math.PI / 2, 0, 0], line: 0, mat: im}); mesh(box(60, 1.6, 0.4, 0.02), 0x7cc4ea, {parent: g, p: [0, -0.82, 4.15], line: 0}); mesh(box(60, 14, 0.4, 0.02), 0x4f9cd0, {parent: g, p: [0, -8.6, 4.1], line: 0});
  const marks = [...Array(12)].map((_, i) => { const m = group(iceG, {p: [0, 0, 0]}); mesh(ball(0.42 + 0.2 * rnd(i), 16, 10), SNOW, {parent: m, p: [0, 0, -2.3 - rnd(i) * 0.4], s: [1.3, 0.6, 1], line: 4}); mesh(box(0.1, 0.03, 0.9, 0.01), 0xffffff, {parent: m, p: [0.9, 0.01, 2.6], r: [0, 0.4, 0], line: 0}); mesh(box(0.22, 0.4, 0.06, 0.02), 0xffffff, {parent: m, p: [0.4, -0.75, 4.37], line: 0}); return m; });
  const dot = mesh(ball(0.17, 18, 12), 0xff4b4b, {parent: w.userData.spin, p: [-0.66, -r + 0.12, 0], line: 4, glow: 0.4, shadow: false});
  const back = [...Array(5)].map((_, i) => pine(g, [0, 0, -6 - (i % 2) * 2.5], 1.5 + 0.5 * rnd(i)));
  g.userData = {hub, st, dot, spin: w.userData.spin, set(x, turn, steer = 0) { tx.offset.x = (x / 6) % 1; marks.forEach((m, i) => { m.position.x = ((((i * 2.4 - x) % 28.8) + 28.8) % 28.8) - 14.4; }); back.forEach((m, i) => { m.position.x = ((((i * 6 - x * 0.45) % 30) + 30) % 30) - 15; }); w.userData.spin.rotation.x = turn; st.rotation.y = Math.PI / 2 + steer; }};
  return g;
};
/** Foot well: brake and gas pedals and your two boots. userData.set({brake, gas 0..1, l, r: boot spots}) */
export const footwell = (scene) => {
  const g = group(scene); mesh(new THREE.PlaneGeometry(40, 40), 0x5a5480, {parent: g, r: [-Math.PI / 2, 0, 0], line: 0}); mesh(new THREE.PlaneGeometry(40, 30), 0x6f689a, {parent: g, p: [0, 10, -2.6], line: 0}); for (let i = 0; i < 7; i++) mesh(box(0.12, 0.05, 6, 0.02), 0x4d4872, {parent: g, p: [-4.5 + i * 1.5, 0.02, 1.4], line: 0});
  const ped = (x, w, h, c, y) => { const p = group(g, {p: [x, y, -2.2]}), a = group(p); mesh(box(0.2, 2.6, 0.18, 0.05), 0xaab2c6, {parent: a, p: [0, -0.2, 0.25], r: [0.3, 0, 0]}); const f = group(a, {p: [0, -1.4, 0.85], r: [-0.55, 0, 0]}); mesh(box(w, h, 0.24, 0.1), c, {parent: f}); for (let i = -1; i <= 1; i++) mesh(box(w * 0.7, 0.09, 0.06, 0.02), 0x2b2742, {parent: f, p: [0, i * h * 0.26, 0.13], line: 0}); return {a, f}; };
  const br = ped(-0.75, 1.5, 1.05, 0xe2574c, 3.1), ga = ped(1.45, 0.85, 1.6, 0x4fb96a, 3.1);
  const boot = () => { const b = group(g); mesh(cyl(0.42, 0.42, 3.4, 24), 0x2c3a72, {parent: b, p: [0, 2.2, 0.75], r: [0.32, 0, 0]}); mesh(box(0.95, 0.62, 1.5, 0.24), 0x4f7bb0, {parent: b, p: [0, 0.36, 0]}); mesh(box(0.98, 0.16, 1.55, 0.07), 0x2c3a72, {parent: b, p: [0, 0.05, 0]}); mesh(cyl(0.48, 0.48, 0.24, 24), 0xf7f5f2, {parent: b, p: [0, 0.8, 0.35], r: [0.32, 0, 0]}); return b; };
  const l = boot(), r = boot();
  g.userData = {br, ga, l, r, set({brake = 0, gas = 0, foot = 'brake', off = 0, left = 0}) { br.a.rotation.x = brake * 0.3; ga.a.rotation.x = gas * 0.3; const x = foot === 'gas' ? 1.45 : -0.75, p = foot === 'gas' ? gas : brake; r.position.set(lerp(x, 0.52, off), lerp(1.72 - 0.5 * p, 0.05, off), lerp(-0.35 - 0.75 * p, 1.7, off)); r.rotation.set(lerp(0.75, 0, off), 0, 0); l.position.set(lerp(-2.5, -2.3, off), 0.05, lerp(1.0, 2.1, off) + left); l.rotation.set(0, 0, 0); }};
  return g;
};
/** Tall cake for the last joke. userData.set(wobble) */
export const cake = (parent, s = 1) => { const g = group(parent, {s}), L = []; let y = 0; mesh(cyl(0.62, 0.62, 0.05, 40), 0xd5dbe8, {parent: g, line: 3}); [[0.52, 0xffb3cf], [0.44, 0xfff3d6], [0.36, 0xffb3cf], [0.28, 0xfff3d6], [0.2, 0xffb3cf]].forEach(([r, c], i) => { const l = group(L[i - 1] || g, {p: [0, i ? 0.34 : 0.03, 0]}); mesh(cyl(r, r, 0.32, 36), c, {parent: l, p: [0, 0.17, 0], line: 4}); for (let k = 0; k < 10; k++) { const a = (k / 10) * 6.283; mesh(ball(0.06, 12, 8), 0xffffff, {parent: l, p: [Math.cos(a) * r, 0.31, Math.sin(a) * r], line: 2}); } L.push(l); y += 0.34; }); mesh(ball(0.1, 16, 12), 0xe2334c, {parent: L[4], p: [0, 0.42, 0], line: 4}); g.userData = {set(t, amt = 1) { L.forEach((l, i) => { if (i) l.rotation.z = 0.045 * amt * Math.sin(t * 4.2 - i * 0.5); }); }}; return g; };
