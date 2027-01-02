// The kitchen: island cooktop in front, wall behind, plus every prop the story needs.
import {THREE, mesh, group, box, cyl, ball, ringGeo, lathe, extrude, poly, tube, paint, flat, rnd, toon} from '../../lib/core.js';
const tm = (map) => new THREE.MeshToonMaterial({map, gradientMap: toon(1).gradientMap});
const DK = 0x343150;
export const TOP = 1.5, PAN = [0, TOP + 0.1, 0.45];

export const kitchen = (scene) => {
  const g = group(scene);
  const floor = paint(512, 512, (c) => { c.fillStyle = '#f3e2c4'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#d98f6a'; c.fillRect(0, 0, 256, 256); c.fillRect(256, 256, 256, 256); }, [9, 6]);
  mesh(new THREE.PlaneGeometry(26, 17), 0xffffff, {parent: g, r: [-Math.PI / 2, 0, 0], p: [0, 0, 3], mat: tm(floor), line: 0});
  const tile = paint(512, 512, (c) => { c.fillStyle = '#58b7b0'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#8fd8d0'; c.lineWidth = 8; for (let r = 0; r < 4; r++) for (let i = -1; i < 3; i++) c.strokeRect(i * 256 + (r % 2) * 128, r * 128, 256, 128); }, [7, 5]);
  mesh(new THREE.PlaneGeometry(26, 14), 0xffffff, {parent: g, p: [0, 7, -3.4], mat: tm(tile), line: 0});
  // counter and cupboards along the wall
  mesh(box(17, 1.5, 1.6, 0.06), 0xf2ead9, {parent: g, p: [2.4, 0.75, -2.6]}); mesh(box(17.2, 0.16, 1.75, 0.05), 0x8a5a3a, {parent: g, p: [2.4, 1.56, -2.55]});
  for (let i = 0; i < 6; i++) { mesh(box(1.25, 1.15, 0.06, 0.04), 0xffd9a0, {parent: g, p: [-1.7 + i * 1.4, 0.75, -1.79], line: 3}); mesh(ball(0.06, 12, 8), DK, {parent: g, p: [-1.2 + i * 1.4, 0.95, -1.72], line: 0}); }
  for (const x of [-3.9, 3.9]) { mesh(box(3.0, 2.2, 1.0, 0.06), 0xf07f5a, {parent: g, p: [x, 5.9, -2.95]}); for (const s of [-0.75, 0.75]) { mesh(box(1.3, 1.95, 0.06, 0.05), 0xff9d76, {parent: g, p: [x + s, 5.9, -2.42], line: 3}); mesh(ball(0.07, 12, 8), 0xfff3d6, {parent: g, p: [x + s * 0.3, 5.2, -2.36], line: 0}); } }
  // window with day / night sky
  const win = group(g, {p: [0, 4.9, -3.3]}); const sky = mesh(new THREE.PlaneGeometry(2.7, 2.9), 0x8fdcff, {parent: win, mat: flat(0x8fdcff), line: 0}); const sun = mesh(ball(0.32, 20, 14), 0xfff0a0, {parent: win, mat: flat(0xfff0a0), line: 0, p: [0, 0, 0.05], s: [1, 1, 0.1]});
  for (const [w, h, x, y] of [[3.1, 0.2, 0, 1.5], [3.1, 0.24, 0, -1.5], [0.2, 3.1, -1.45, 0], [0.2, 3.1, 1.45, 0], [0.12, 2.9, 0, 0], [2.8, 0.12, 0, 0]]) mesh(box(w, h, 0.18, 0.04), 0xfffaf0, {parent: win, p: [x, y, 0.08], line: 4});
  // shelf clutter
  [[-1.9, 0x5fc25a, 0.3], [2.1, 0xf5c33b, 0.34], [2.9, 0xe2574c, 0.28]].forEach(([x, c, r]) => { mesh(cyl(r, r, r * 2), c, {parent: g, p: [x, 1.64 + r, -2.7]}); mesh(cyl(r * 1.06, r * 1.06, 0.1), 0xfff3d6, {parent: g, p: [x, 1.68 + r * 2, -2.7]}); });
  const pot = group(g, {p: [-2.75, 1.64, -2.7]}); mesh(cyl(0.3, 0.22, 0.45), 0xe07a4f, {parent: pot, p: [0, 0.22, 0]}); for (let i = 0; i < 6; i++) mesh(ball(0.26, 14, 10), i % 2 ? 0x4fae4e : 0x6cc75f, {parent: pot, p: [Math.cos(i) * 0.25, 0.7 + (i % 3) * 0.16, Math.sin(i) * 0.2], s: [0.5, 1.2, 0.4], r: [0, 0, -Math.cos(i) * 0.6], line: 4});
  // island + cooktop
  const isl = group(g); mesh(box(6.6, 1.36, 2.2, 0.08), 0xfff3dc, {parent: isl, p: [0, 0.68, 0.4]}); mesh(box(6.9, 0.16, 2.5, 0.06), 0x9c6238, {parent: isl, p: [0, 1.42, 0.4]});
  for (let i = 0; i < 4; i++) mesh(box(1.42, 1.02, 0.06, 0.05), 0xf07f5a, {parent: isl, p: [-2.4 + i * 1.6, 0.68, 1.51], line: 3});
  mesh(box(3.5, 0.08, 1.95, 0.1), 0x25223c, {parent: isl, p: [0.15, 1.53, 0.45]});
  const coil = [0.78, 0.6, 0.42].map((r) => mesh(ringGeo(r, 0.035, 48), 0xff4326, {parent: isl, p: [0, 1.585, 0.45], r: [Math.PI / 2, 0, 0], line: 0, mat: flat(0xff4326), shadow: false}));
  const knob = group(isl, {p: [1.5, 1.57, 1.02]}); mesh(cyl(0.17, 0.19, 0.13, 28), 0xf4f1ea, {parent: knob, p: [0, 0.07, 0], line: 4}); mesh(box(0.06, 0.05, 0.26, 0.02), 0xff4326, {parent: knob, p: [0, 0.15, -0.05], line: 0}); const led = mesh(ball(0.06, 14, 10), 0xff2a1a, {parent: isl, p: [1.5, 1.58, 0.68], line: 3, mat: flat(0xff2a1a), shadow: false});
  // ceiling + soot patch
  const ceil = mesh(new THREE.PlaneGeometry(26, 9), 0xfff5e2, {parent: g, p: [0, 9.2, 0.6], r: [Math.PI / 2, 0, 0], line: 0, shadow: false}); void ceil;
  const lamp = group(g, {p: [-2.35, 6.9, 0.2]}); mesh(cyl(0.03, 0.03, 2.4), DK, {parent: lamp, p: [0, 1.3, 0], line: 0}); mesh(lathe([[0.1, 0.4], [0.2, 0.36], [0.62, -0.12], [0.58, -0.14], [0.16, 0.3], [0, 0.32]]), 0xf5c33b, {parent: lamp, mat: toon(0xf5c33b, {side: 2}), shadow: false}); mesh(ball(0.17), 0xfff3c4, {parent: lamp, p: [0, -0.02, 0], glow: 0.9, shadow: false, line: 0});
  const u = {sky, sun, coil, knob, led, island: isl, burner(on) { coil.forEach((m) => m.material.color.set(on ? 0xff4326 : 0x55506e)); led.material.color.set(on ? 0xff2a1a : 0x4a4560); knob.rotation.y = on ? -1.35 : 0; }};
  g.userData = u; return g;
};
/** Frying pan, centre of the base at the origin, handle along -x+z. */
export const fryingPan = (parent) => {
  const g = group(parent); mesh(lathe([[0, 0], [0.72, 0], [0.92, 0.34], [0.86, 0.36], [0.68, 0.07], [0, 0.07]], 56), 0x3d3a58, {parent: g, mat: toon(0x3d3a58, {side: 2})});
  const oil = mesh(cyl(0.79, 0.74, 0.1, 48), 0xf7b32b, {parent: g, p: [0, 0.14, 0], line: 0, glow: 0.35, shadow: false});
  const h = group(g, {p: [0.86, 0.3, 0]}); mesh(box(1.25, 0.12, 0.24, 0.06), 0x3d3a58, {parent: h, p: [0.55, 0.04, 0], r: [0, 0, 0.1]}); mesh(box(0.78, 0.17, 0.29, 0.08), 0xe2574c, {parent: h, p: [0.85, 0.075, 0], r: [0, 0, 0.1]});
  g.userData = {oil, handle: h}; return g;
};
export const LIDR = 1.0;
export const potLid = (parent) => {
  const g = group(parent); mesh(lathe([[LIDR, 0], [LIDR, 0.07], [0.93, 0.09], [0.72, 0.2], [0.4, 0.29], [0, 0.32]], 56), 0xcfd8e6, {parent: g, mat: toon(0xcfd8e6, {side: 2})}); mesh(ringGeo(LIDR, 0.045, 56), 0x9fabc0, {parent: g, p: [0, 0.03, 0], r: [Math.PI / 2, 0, 0], line: 4});
  mesh(cyl(0.07, 0.09, 0.14, 20), DK, {parent: g, p: [0, 0.38, 0], line: 4}); mesh(ball(0.15, 24, 16), 0xe2574c, {parent: g, p: [0, 0.52, 0], s: [1, 0.75, 1]});
  for (const [a, r, w] of [[0.6, 0.62, 0.5], [0.95, 0.45, 0.22]]) mesh(new THREE.TorusGeometry(r, 0.022, 6, 20, w), 0xffffff, {parent: g, p: [0, 0.315 - r * 0.13, 0], r: [-Math.PI / 2, 0, -a], line: 0, mat: flat(0xffffff), shadow: false});
  return g;
};
export const comb = (parent) => { const g = group(parent); mesh(box(0.52, 0.11, 0.05, 0.02), 0x2fb7a8, {parent: g, line: 4}); for (let i = 0; i < 9; i++) mesh(box(0.028, 0.15, 0.04, 0.01), 0x2fb7a8, {parent: g, p: [-0.22 + i * 0.055, -0.11, 0], line: 2}); return g; };
export const waterGlass = (parent) => { const g = group(parent); const w = mesh(cyl(0.27, 0.23, 0.56, 28), 0x4fb4f5, {parent: g, p: [0, 0.33, 0], line: 0, glow: 0.2}); mesh(cyl(0.32, 0.26, 0.8, 28), 0xdff4ff, {parent: g, p: [0, 0.4, 0], mat: toon(0xdff4ff, {opacity: 0.35}), line: 0}); mesh(ringGeo(0.32, 0.022, 32), 0xffffff, {parent: g, p: [0, 0.8, 0], r: [Math.PI / 2, 0, 0], line: 3}); mesh(cyl(0.26, 0.26, 0.05, 28), 0xdff4ff, {parent: g, p: [0, 0.02, 0], line: 4}); g.userData = {w}; return g; };
export const flourBag = (parent) => { const g = group(parent); mesh(box(0.95, 1.25, 0.55, 0.14), 0xfbf3e2, {parent: g, p: [0, 0.62, 0]}); mesh(box(0.98, 0.5, 0.57, 0.06), 0x57a8e0, {parent: g, p: [0, 0.6, 0.0], line: 0});
  const lab = paint(256, 128, (c) => { c.fillStyle = '#57a8e0'; c.fillRect(0, 0, 256, 128); c.fillStyle = '#fff'; c.font = '800 74px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('FLOUR', 128, 70); }); mesh(new THREE.PlaneGeometry(0.86, 0.43), 0xffffff, {parent: g, p: [0, 0.6, 0.292], mat: new THREE.MeshBasicMaterial({map: lab}), line: 0}); mesh(box(0.8, 0.12, 0.4, 0.05), 0xffffff, {parent: g, p: [0, 1.25, 0], line: 4}); return g; };
export const mitt = (parent) => { const g = group(parent); mesh(ball(0.15, 20, 14), 0xf25f8b, {parent: g, s: [1, 1.2, 0.8], line: 4}); mesh(cyl(0.125, 0.14, 0.12, 20), 0xfff3dc, {parent: g, p: [0, 0.17, 0], line: 4}); mesh(ball(0.06, 14, 10), 0xf25f8b, {parent: g, p: [0.13, 0.03, 0.02], s: [1, 1.4, 0.9], line: 3}); return g; };
export const fridge = (parent) => {
  const g = group(parent); mesh(box(2.2, 4.2, 0.16, 0.05), 0xdff0f5, {parent: g, p: [0, 2.2, -0.85]}); for (const x of [-1.05, 1.05]) mesh(box(0.16, 4.2, 1.7, 0.05), 0xf4f8fb, {parent: g, p: [x, 2.2, 0]}); for (const y of [0.15, 4.25]) mesh(box(2.26, 0.16, 1.7, 0.05), 0xf4f8fb, {parent: g, p: [0, y, 0]});
  for (const y of [1.3, 2.3, 3.3]) mesh(box(1.95, 0.05, 1.4, 0.02), 0xb9dfee, {parent: g, p: [0, y, -0.05], line: 3});
  const door = group(g, {p: [1.12, 2.2, 0.86]}); mesh(box(2.2, 4.2, 0.22, 0.1), 0x57c0d8, {parent: door, p: [-1.1, 0, 0.1]}); mesh(box(0.1, 1.3, 0.14, 0.05), 0xf4f1ea, {parent: door, p: [-1.95, 0.2, 0.28]}); door.rotation.y = 1.9; g.userData = {door}; return g;
};
export const phone = (parent) => { const g = group(parent); mesh(box(0.34, 0.62, 0.06, 0.05), DK, {parent: g, line: 4}); const s = paint(128, 240, (c) => { c.fillStyle = '#e8413a'; c.fillRect(0, 0, 128, 240); c.fillStyle = '#fff'; c.font = '800 62px Baloo'; c.textAlign = 'center'; c.fillText('911', 64, 140); }); mesh(new THREE.PlaneGeometry(0.29, 0.54), 0xffffff, {parent: g, p: [0, 0, 0.032], mat: new THREE.MeshBasicMaterial({map: s}), line: 0}); return g; };
