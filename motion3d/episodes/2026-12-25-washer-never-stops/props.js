// Laundry-room toys: washer with a see-through front, sock with a face, clothes, elephant, lab spinner.
import {THREE, INK, mesh, group, box, cyl, ball, ringGeo, extrude, poly, tube, paint, toon, flat, clamp, lerp, rnd} from '../../lib/core.js';
const PI = Math.PI, DS = THREE.DoubleSide;
export const DR = 1.12;                       // drum radius on screen (0.25 m in real life)

const steel = (hot) => paint(1024, 512, (c, w, h) => {
  c.fillStyle = hot ? '#e8b64a' : '#c3ccdc'; c.fillRect(0, 0, w, h);
  for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? 'rgba(255,255,255,.22)' : 'rgba(60,70,110,.12)'; c.fillRect(i * 128, 0, 128, h); }
  c.fillStyle = hot ? '#8a5a12' : '#5b6582'; for (let i = 0; i < 32; i++) for (let j = 0; j < 10; j++) { c.beginPath(); c.arc(16 + i * 32, 26 + j * 51 + (i % 2) * 25, 7, 0, 7); c.fill(); }
});
/** Open steel drum, axis along z, centre at the origin. */
export const makeDrum = (parent, gold) => {
  const g = group(parent), D = 1.5, tx = steel(gold);
  mesh(new THREE.CylinderGeometry(DR, DR, D, 64, 1, true), 0xffffff, {parent: g, r: [PI / 2, 0, 0], line: 0, mat: new THREE.MeshToonMaterial({map: tx, gradientMap: toon(1).gradientMap, side: DS})});
  mesh(ringGeo(DR, 0.045, 64), gold ? 0xffd23f : 0xdfe5f0, {parent: g, p: [0, 0, D / 2], line: 4}); mesh(ringGeo(DR, 0.045, 64), gold ? 0xffd23f : 0xdfe5f0, {parent: g, p: [0, 0, -D / 2], line: 4});
  const back = group(g, {p: [0, 0, -D / 2 + 0.02]}); mesh(new THREE.CircleGeometry(DR, 64), gold ? 0xd9a032 : 0x98a3bb, {parent: back, line: 0});
  for (let i = 0; i < 3; i++) { const a = group(back, {r: [0, 0, i * 2.094]}); mesh(box(0.2, 0.86, 0.05, 0.03), gold ? 0xf4c64e : 0xb4bed2, {parent: a, p: [0, 0.52, 0.03], line: 3}); mesh(box(0.2, 0.17, D * 0.86, 0.07), gold ? 0xffe08a : 0xe4e9f3, {parent: a, p: [0, DR - 0.09, D / 2], line: 3}); }
  mesh(cyl(0.2, 0.2, 0.1, 24), 0x6d7894, {parent: back, r: [PI / 2, 0, 0], p: [0, 0, 0.05], line: 3});
  return g;
};
/** The sock: white with red stripes, eyes on the leg. Sole down along -y, centre near the ankle. */
export const makeSock = (parent, s = 1) => {
  const g = group(parent, {s}), b = group(g), W = 0xfdfbf4, R = 0xff4457;
  const cap = (r, l) => new THREE.CapsuleGeometry(r, l, 8, 24);
  mesh(cap(0.2, 0.42), W, {parent: b, p: [0, 0.2, 0], s: [1, 1, 0.72], line: 5});
  mesh(cap(0.2, 0.32), W, {parent: b, p: [0.19, -0.13, 0], r: [0, 0, PI / 2 - 0.12], s: [1, 1, 0.72], line: 5});
  mesh(cap(0.2, 0.42), W, {parent: b, p: [0, 0.2, 0], s: [0.985, 0.99, 0.715], line: 0}); mesh(ball(0.202, 24, 16), R, {parent: b, p: [0.4, -0.107, 0], s: [0.82, 1, 0.74], line: 0}); mesh(ball(0.205, 24, 16), R, {parent: b, p: [-0.03, -0.11, 0], s: [0.8, 0.8, 0.73], line: 0});
  for (const y of [0.2, 0.31]) mesh(cyl(0.204, 0.204, 0.055, 32), R, {parent: b, p: [0, y - 0.12, 0], s: [1, 1, 0.73], line: 0});
  mesh(cyl(0.225, 0.215, 0.17, 32), W, {parent: b, p: [0, 0.6, 0], s: [1, 1, 0.76], line: 5}); mesh(cyl(0.18, 0.18, 0.02, 32), 0x4a2c3a, {parent: b, p: [0, 0.685, 0], s: [1, 1, 0.76], line: 0});
  const eyes = [-1, 1].map((q) => { const e = group(b, {p: [q * 0.088, 0.4, 0.135]}); mesh(ball(0.082, 20, 14), 0xffffff, {parent: e, s: [0.95, 1.1, 0.35], line: 3, glow: 0.3, shadow: false}); const p = mesh(ball(0.045, 16, 12), 0x17142a, {parent: e, p: [0, 0, 0.022], s: [1, 1.1, 0.3], line: 0, shadow: false}); return {e, p}; });
  const mouth = mesh(ball(0.034, 14, 10), 0x3a1420, {parent: b, p: [0, 0.275, 0.148], s: [1, 0.9, 0.25], line: 0, shadow: false});
  g.userData = {b, face(o = {}) { eyes.forEach(({e, p}) => { const w = o.wide ?? 1; e.scale.set(w, o.blink ? 0.12 : w, 1); const l = o.look || [0, 0]; p.position.set(l[0] * 0.03, l[1] * 0.035, 0.022); }); mouth.scale.set(o.mouth ?? 1, (o.mouth ?? 1) * 0.9, 0.25); }, squash(k) { b.scale.set(1 + k * 0.45, 1 - k * 0.62, 1 + k * 0.3); b.position.y = -0.33 * k * 0.62 * 1; }};
  return g;
};
const lump = (seed) => { const q = new THREE.SphereGeometry(1, 26, 18), p = q.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), k = 1 + 0.13 * Math.sin(x * 4 + seed) * Math.sin(y * 5 + seed * 2) + 0.09 * Math.sin(z * 7 + x * 6 + seed); p.setXYZ(i, x * k, y * k, z * k); } q.computeVertexNormals(); return q; };
export const COLS = [0x3f8cff, 0xffb52e, 0x39b980, 0xff7fb0, 0x8a63e6, 0xff7a3d, 0x37b8d6];
/** A shirt lying flat (faces +z), about 1 unit wide. */
export const makeShirt = (parent, col, s = 1) => { const g = group(parent, {s}); mesh(extrude(poly([[-0.3, -0.5], [0.3, -0.5], [0.31, 0.2], [0.52, 0.0], [0.68, 0.2], [0.34, 0.5], [0.14, 0.52], [0, 0.43], [-0.14, 0.52], [-0.34, 0.5], [-0.68, 0.2], [-0.52, 0.0], [-0.31, 0.2]]), 0.06, 0.035), col, {parent: g, p: [0, 0, -0.03], line: 4}); return g; };
/** Clothes that live in the drum. items[0] is the sock. */
export const makeLoad = (parent) => {
  const g = group(parent), items = [];
  for (let i = 0; i < 9; i++) { const q = group(g), sock = i === 0; let u; if (sock) { u = makeSock(q, 0.62); } else { u = mesh(lump(i * 1.7), COLS[(i - 1) % 7], {parent: q, s: [0.34 + 0.05 * rnd(i), 0.22, 0.4], line: 4}); } items.push({q, u, sock, z: sock ? 0.55 : -0.42 + 0.22 * ((i * 3) % 5)}); }
  g.userData = {items}; return g;
};
/* real tumble at 50 rpm in a 0.25 m drum: ride the wall, leave it when gravity wins, fall free, land */
const wT = 50 * 2 * PI / 60, Gm = 9.81 / 0.25, up = Math.asin(wT * wT / Gm);
const fly = (s) => [Math.cos(up) - wT * Math.sin(up) * s, Math.sin(up) + wT * Math.cos(up) * s - 0.5 * Gm * s * s];
let tf = 0.02; while (Math.hypot(...fly(tf)) < 1) tf += 0.001;
const [lx, ly] = fly(tf); let land = Math.atan2(ly, lx); if (land > up) land -= 2 * PI; const ride = (up - land) / wT, PER = tf + ride;
export const tumble = (t, k) => { const u = (((t + k * PER) % PER) + PER) % PER; if (u < ride) { const a = land + wT * u; return {x: Math.cos(a), y: Math.sin(a), a, air: 0}; } const [x, y] = fly(u - ride); return {x, y, a: up + wT * (u - ride) * 1.2, air: (u - ride) / tf}; };

/** Front loader standing on y=0, front at z=+1.35. userData has the moving parts. */
export const makeWasher = (parent, o = {}) => {
  const g = group(parent), body = group(g), CW = 3.1, CH = 3.6, CD = 2.6, CY = 1.72, col = o.col || 0xf6f4fb;
  const front = new THREE.Shape(); front.moveTo(-CW / 2, 0.12); front.lineTo(CW / 2, 0.12); front.lineTo(CW / 2, CH); front.lineTo(-CW / 2, CH); front.closePath(); const hole = new THREE.Path(); hole.absarc(0, CY, 1.16, 0, PI * 2, true); front.holes.push(hole);
  const shell = group(body); mesh(extrude(front, 0.1, 0.035), col, {parent: shell, p: [0, 0, 1.22], line: 5});
  for (const s of [-1, 1]) mesh(box(0.1, CH - 0.1, CD, 0.03), col, {parent: shell, p: [s * (CW / 2 - 0.02), CH / 2 + 0.06, -0.04], line: 5});
  const back = mesh(box(CW, CH - 0.1, 0.1, 0.03), 0x3a3f5e, {parent: shell, p: [0, CH / 2 + 0.06, -1.3], line: 4}); mesh(box(CW, 0.1, CD, 0.03), 0x4a4f6e, {parent: shell, p: [0, 0.14, 0], line: 4});
  const top = mesh(box(CW + 0.08, 0.14, CD + 0.12, 0.05), 0xffffff, {parent: body, p: [0, CH + 0.05, 0], line: 5});
  const panel = group(body, {p: [0, CH - 0.33, 1.38]}); mesh(box(CW - 0.12, 0.5, 0.08, 0.05), 0x4a5a94, {parent: panel, line: 4}); const dial = group(panel, {p: [0, 0, 0.08]}); mesh(cyl(0.19, 0.21, 0.12, 32), 0xffffff, {parent: dial, r: [PI / 2, 0, 0], line: 4}); mesh(box(0.05, 0.16, 0.05, 0.02), 0xff4f92, {parent: dial, p: [0, 0.09, 0.07], line: 0});
  mesh(box(0.72, 0.3, 0.04, 0.03), 0x142a2c, {parent: panel, p: [0.95, 0, 0.05], line: 3}); const lamp = mesh(ball(0.07, 16, 12), 0x43e08a, {parent: panel, p: [-1.28, 0, 0.06], glow: 0.8, line: 3}); mesh(box(0.72, 0.3, 0.05, 0.04), 0xdfe4f2, {parent: panel, p: [-0.78, 0, 0.05], line: 3});
  const pause = group(panel, {p: [0.42, 0, 0.09]}); mesh(cyl(0.12, 0.12, 0.08, 24), 0xffd23f, {parent: pause, r: [PI / 2, 0, 0], line: 3}); for (const x of [-0.035, 0.035]) mesh(box(0.03, 0.11, 0.03, 0.01), INK, {parent: pause, p: [x, 0, 0.05], line: 0});
  const gasket = group(body, {p: [0, CY, 1.32]}); mesh(ringGeo(1.15, 0.12, 64), 0x6d7590, {parent: gasket, line: 5});
  const door = group(body, {p: [-1.2, CY, 1.44]}); const dc = group(door, {p: [1.2, 0, 0]}); mesh(ringGeo(1.2, 0.13, 64), 0xffffff, {parent: dc, line: 5}); mesh(ringGeo(1.08, 0.04, 64), 0x9aa6c4, {parent: dc, line: 0}); const glass = mesh(new THREE.CircleGeometry(1.1, 48), 0xbfe9ff, {parent: dc, opacity: 0.1, line: 0, shadow: false}); mesh(box(0.14, 0.5, 0.18, 0.06), 0x9aa6c4, {parent: dc, p: [1.24, 0, 0.1], line: 4});
  const shine = group(dc, {p: [0, 0, 0.03]}); mesh(new THREE.RingGeometry(0.86, 0.96, 40, 1, 1.9, 0.75), 0xffffff, {parent: shine, opacity: 0.5, line: 0, shadow: false}); mesh(new THREE.RingGeometry(0.86, 0.96, 40, 1, 2.8, 0.16), 0xffffff, {parent: shine, opacity: 0.5, line: 0, shadow: false});
  const tub = group(body, {p: [0, CY, 0.4]}), drum = makeDrum(tub), gold = makeDrum(tub, true); gold.visible = false; const load = makeLoad(tub);
  const conc = group(body, {p: [0, CH - 0.52, -0.3]}); const ct = paint(256, 128, (c) => { c.fillStyle = '#a9a7a3'; c.fillRect(0, 0, 256, 128); for (let i = 0; i < 160; i++) { c.fillStyle = i % 2 ? '#8d8b88' : '#c4c2bd'; c.beginPath(); c.arc(rnd(i) * 256, rnd(i + 200) * 128, 1.5 + rnd(i + 90) * 4, 0, 7); c.fill(); } });
  mesh(box(2.3, 0.55, 1.4, 0.08), 0xffffff, {parent: conc, line: 5, mat: new THREE.MeshToonMaterial({map: ct, gradientMap: toon(1).gradientMap})});
  const feet = [-1, 1].flatMap((s) => [-1, 1].map((q) => mesh(cyl(0.16, 0.2, 0.18, 20), 0x2c2a40, {parent: body, p: [s * 1.25, 0.05, q * 1.0], line: 4})));
  g.userData = {body, shell, top, panel, dial, lamp, pause, gasket, door, glass, shine, tub, drum, gold, load, conc, feet, CY, CH};
  return g;
};
export const makeElephant = (parent, s = 1) => {
  const g = group(parent, {s}), C = 0x93a0bd, D = 0x7d8aa8;
  mesh(ball(1, 36, 26), C, {parent: g, p: [0, 1.75, 0], s: [1.35, 1.05, 1]}); for (const x of [-0.75, 0.7]) for (const z of [-0.45, 0.45]) { mesh(cyl(0.3, 0.33, 1.3, 24), C, {parent: g, p: [x, 0.65, z]}); for (const q of [-0.13, 0.02, 0.17]) mesh(ball(0.075, 12, 8), 0xf4efe2, {parent: g, p: [x + q, 0.09, z + 0.29], s: [1, 0.9, 0.5], line: 0}); }
  const h = group(g, {p: [1.45, 2.25, 0.15], r: [0, 0.75, 0]}); mesh(ball(0.72, 32, 22), C, {parent: h}); const ears = [-1, 1].map((q) => { const e = group(h, {p: [q * 0.6, 0.15, -0.1]}); mesh(ball(0.62, 26, 18), D, {parent: e, p: [q * 0.42, 0, 0], s: [0.85, 1, 0.16]}); mesh(ball(0.45, 22, 14), 0xf0a9bd, {parent: e, p: [q * 0.42, -0.03, 0.06], s: [0.85, 1, 0.12], line: 0}); return e; });
  mesh(tube([[0, -0.1, 0.6], [0, -0.45, 0.95], [0, -1.0, 1.0], [0, -1.35, 1.15], [0, -1.3, 1.45]], 0.17, 40), C, {parent: h}); for (const q of [-1, 1]) { mesh(ball(0.13, 18, 12), 0xffffff, {parent: h, p: [q * 0.3, 0.17, 0.6], line: 3, glow: 0.3}); mesh(ball(0.075, 14, 10), 0x17142a, {parent: h, p: [q * 0.3, 0.16, 0.7], line: 0}); mesh(new THREE.ConeGeometry(0.08, 0.5, 14), 0xfdf6e0, {parent: h, p: [q * 0.36, -0.4, 0.75], r: [2.2, 0, 0], line: 3}); }
  mesh(tube([[-1.3, 2.0, 0], [-1.55, 1.7, 0], [-1.6, 1.2, 0]], 0.05, 16), D, {parent: g, line: 3}); g.userData = {h, ears}; return g;
};
/** Bench-top lab spinner with an open lid, plus a hand-size titanium rotor. */
export const makeRotor = (parent, s = 1) => {
  const g = group(parent, {s}), sp = group(g); mesh(new THREE.LatheGeometry([[0, 0], [0.62, 0], [0.86, 0.12], [0.9, 0.3], [0.62, 0.78], [0.3, 0.86], [0, 0.86]].map(([x, y]) => new THREE.Vector2(x, y)), 56), 0x8a7ad0, {parent: sp});
  for (let i = 0; i < 8; i++) { const a = i * PI / 4, q = group(sp, {r: [0, -a, 0]}); mesh(cyl(0.085, 0.085, 0.1, 18), 0xffd23f, {parent: q, p: [0.5, 0.71, 0], r: [0, 0, -0.75], line: 3}); } mesh(cyl(0.12, 0.12, 0.16, 20), 0x2c2a40, {parent: sp, p: [0, 0.92, 0], line: 3}); g.userData = {sp}; return g;
};
export const room = (scene) => {
  const g = group(scene), tile = paint(512, 512, (c) => { c.fillStyle = '#f3e7d3'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#8fd3cf'; c.fillRect(0, 0, 256, 256); c.fillRect(256, 256, 256, 256); c.strokeStyle = 'rgba(40,40,80,.22)'; c.lineWidth = 6; c.strokeRect(0, 0, 256, 256); c.strokeRect(256, 256, 256, 256); }, [7, 6]);
  mesh(new THREE.PlaneGeometry(24, 20), 0xffffff, {parent: g, r: [-PI / 2, 0, 0], p: [0, 0, 4], line: 0, mat: new THREE.MeshToonMaterial({map: tile, gradientMap: toon(1).gradientMap})});
  const wall = paint(512, 512, (c) => { c.fillStyle = '#ffc06e'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#ffb457'; for (let i = 0; i < 4; i++) c.fillRect(i * 128, 0, 64, 512); }, [4, 1]);
  mesh(new THREE.PlaneGeometry(26, 14), 0xffffff, {parent: g, p: [0, 7, -2.2], line: 0, mat: new THREE.MeshToonMaterial({map: wall, gradientMap: toon(1).gradientMap})}); mesh(box(26, 0.4, 0.15), 0xfff7ea, {parent: g, p: [0, 0.2, -2.1], line: 3});
  mesh(box(5.6, 0.18, 1.1), 0xb87a45, {parent: g, p: [0.2, 5.6, -1.6], line: 5}); [[-1.9, 0x3f8cff, 1.0], [-0.9, 0xff4f92, 0.8], [1.9, 0x39b980, 0.95]].forEach(([x, c, h]) => { mesh(box(0.62, h, 0.42, 0.1), c, {parent: g, p: [x, 5.7 + h / 2, -1.6], line: 4}); mesh(cyl(0.13, 0.13, 0.16, 18), 0xffffff, {parent: g, p: [x - 0.1, 5.78 + h, -1.6], line: 3}); });
  const bk = group(g, {p: [0.6, 5.7, -1.55]}); mesh(cyl(0.55, 0.45, 0.6, 28), 0xe9d3a4, {parent: bk, p: [0, 0.3, 0], line: 4}); mesh(ball(0.3, 18, 12), 0xffffff, {parent: bk, p: [-0.15, 0.66, 0], line: 4}); mesh(ball(0.28, 18, 12), 0x8fd0f0, {parent: bk, p: [0.22, 0.64, 0.05], line: 4});
  const win = group(g, {p: [-4.2, 5.2, -2.1]}); mesh(box(2.4, 2.8, 0.14), 0xffffff, {parent: win, line: 4}); mesh(box(2.0, 2.4, 0.15), 0x9fdcf7, {parent: win, p: [0, 0, 0.03], line: 0, glow: 0.3}); mesh(box(0.1, 2.4, 0.2), 0xffffff, {parent: win, line: 0});
  mesh(cyl(0.07, 0.07, 3), 0xc0392b, {parent: g, p: [2.6, 3.3, -2.0], line: 3}); mesh(cyl(0.07, 0.07, 3), 0x2f74c0, {parent: g, p: [3.0, 3.3, -2.0], line: 3}); return g;
};
/** Cartoon burst of puffs. set(k 0..1, size) */
export const makePuffs = (parent, n = 14, col = 0xffffff) => { const g = group(parent), q = [...Array(n)].map((_, i) => mesh(ball(0.5, 16, 12), i % 4 === 3 ? 0xd9d6e8 : col, {parent: g, line: 4, shadow: false})); g.userData.set = (k, R = 2) => { g.visible = k > 0 && k < 1; q.forEach((m, i) => { const a = i * 2.39996, r = R * (0.25 + 0.75 * (1 - (1 - k) ** 3)) * (0.55 + 0.45 * rnd(i)); m.position.set(Math.cos(a) * r, Math.sin(a) * r * 0.9 + k * 0.4, (rnd(i + 9) - 0.3) * R * 0.7); m.scale.setScalar(Math.max(0.01, (0.5 + rnd(i + 4) * 0.8) * R * 0.55 * Math.sin(Math.min(1, k * 1.15 + 0.12) * PI))); }); }; return g; };
