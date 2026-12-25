// Sets and extras for the go-kart film.
import {THREE, mesh, group, box, cyl, ball, ringGeo, extrude, poly, tube, paint, flat, toon, rnd} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';

const PI = Math.PI, DK = 0x2c2a40, ASPH = 0x7b8198;
const plane = (g, w, d, c, p, o = {}) => mesh(new THREE.PlaneGeometry(w, d), c, {parent: g, p, r: [-PI / 2, 0, 0], line: 0, ...o});
const hills = (g, z, n = 9, y = -4) => { for (let i = 0; i < n; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, y, z - rnd(i) * 10], s: [1.5, 0.75 + rnd(i + 3) * 0.5, 0.6], line: 0, shadow: false}); };
const clouds = (g, list = [[-9, 15, -34, 2.6], [10, 18, -38, 3.2], [1, 23, -44, 3.6], [-19, 21, -44, 3], [22, 14, -40, 2.4]]) => list.forEach(([x, y, z, s]) => cloud(g, [x, y, z], s));
export const tyre = (parent, p, col = DK, s = 1) => mesh(new THREE.TorusGeometry(0.34, 0.17, 10, 22), col, {parent, p, r: [PI / 2, 0, 0], s, line: 4});
export const tyreStack = (parent, p, n = 3, cols = [DK, 0xe2574c, 0xf7f3ea]) => { const g = group(parent, {p}); for (let i = 0; i < n; i++) tyre(g, [0, 0.17 + i * 0.33, 0], cols[i % cols.length]); return g; };
export const cone = (parent, p) => { const c = group(parent, {p}); mesh(box(0.6, 0.07, 0.6, 0.02), 0xff8a3d, {parent: c, p: [0, 0.04, 0], line: 4}); mesh(cyl(0.06, 0.22, 0.75), 0xff8a3d, {parent: c, p: [0, 0.44, 0], line: 4}); mesh(cyl(0.125, 0.17, 0.2), 0xffffff, {parent: c, p: [0, 0.46, 0], line: 0}); return c; };
const kerbTex = () => paint(256, 32, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? '#f7f3ea' : '#e2574c'; c.fillRect(i * 32, 0, 32, 32); } });

/** Straight along x. scroll(d) moves the world backwards by d. */
export const straight = (scene) => {
  const g = group(scene), mv = [], L = 72; plane(g, 260, 200, 0x7ccc62, [0, -0.03, -40]); plane(g, 260, 8, ASPH, [0, 0, 0.4]);
  const kt = kerbTex(); kt.wrapS = THREE.RepeatWrapping; kt.repeat.set(40, 1); const km = new THREE.MeshToonMaterial({map: kt, gradientMap: toon(1).gradientMap});
  const kerbs = [-3.9, 4.7].map((z) => plane(g, 260, 0.7, 0xffffff, [0, 0.015, z], {mat: km}));
  const add = (x, m) => { m.userData.x = x; mv.push(m); return m; };
  for (let i = 0; i < 18; i++) add(i * 4 - 36, plane(g, 1.6, 0.14, 0xffffff, [0, 0.014, 0.4]));
  for (let i = 0; i < 12; i++) add(i * 6 - 36, tyreStack(g, [0, 0, -5.4], 3));
  for (let i = 0; i < 9; i++) add(i * 8 - 33, tree(g, [0, 0, -9 - rnd(i) * 4], 0.9 + rnd(i) * 0.5));
  for (let i = 0; i < 6; i++) { const f = add(i * 12 - 34, group(g, {p: [0, 0, -7]})); mesh(cyl(0.05, 0.05, 2.6, 8), 0xf7f3ea, {parent: f, p: [0, 1.3, 0], line: 3}); mesh(box(0.9, 0.6, 0.04, 0.01), [0xffc53a, 0x57b8e8, 0xe86fa8][i % 3], {parent: f, p: [0.47, 2.25, 0], line: 3}); }
  for (let i = 0; i < 7; i++) add(i * 10 - 34, tree(g, [0, 0, 17 + rnd(i + 2) * 5], 1 + rnd(i) * 0.5)); for (let i = 0; i < 9; i++) add(i * 8 - 36, tyreStack(g, [0, 0, 15.2], 3));
  for (let i = 0; i < 9; i++) mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [-64 + i * 16, -4, 62], s: [1.5, 0.8 + rnd(i) * 0.5, 0.6], line: 0, shadow: false});
  hills(g, -60); clouds(g);
  g.userData.scroll = (d) => { mv.forEach((m) => { m.position.x = ((((m.userData.x - d + 36) % L) + L) % L) - 36; }); kt.offset.x = (d / 6.5) % 1; };
  g.userData.scroll(0); return g;
};
/** Round track: asphalt ring around the origin, kart line at radius 6.6. */
export const ring = (scene) => {
  const g = group(scene); plane(g, 300, 300, 0x7ccc62, [0, -0.03, 0]);
  mesh(new THREE.RingGeometry(3.6, 9.8, 72), ASPH, {parent: g, r: [-PI / 2, 0, 0], line: 0});
  for (let i = 0; i < 44; i++) { const a = i * 2 * PI / 44; mesh(box(0.5, 0.07, 0.48, 0.02), i % 2 ? 0xf7f3ea : 0xe2574c, {parent: g, p: [Math.cos(a) * 3.6, 0.02, Math.sin(a) * 3.6], r: [0, -a + PI / 2, 0], line: 0}); }
  mesh(new THREE.RingGeometry(9.5, 9.66, 72), 0xffffff, {parent: g, p: [0, 0.012, 0], r: [-PI / 2, 0, 0], line: 0});
  for (let i = 0; i < 26; i++) { const a = i * 2 * PI / 26 + 0.1; if (i % 13 > 9) continue; tyreStack(g, [Math.cos(a) * 11.4, 0, Math.sin(a) * 11.4], 3, i % 2 ? [DK, 0xf7f3ea, DK] : [DK, 0xe2574c, DK]); }
  for (let i = 0; i < 16; i++) { const a = i * 2 * PI / 16 + 0.2, r = 17 + rnd(i) * 9; tree(g, [Math.cos(a) * r, 0, Math.sin(a) * r], 1 + rnd(i) * 0.6); }
  for (let i = 0; i < 16; i++) { const a = i * 2 * PI / 16; mesh(ball(12, 24, 14), i % 2 ? 0x5fb457 : 0x6cc063, {parent: g, p: [Math.cos(a) * 62, -4, Math.sin(a) * 62], s: [1.5, 0.8 + rnd(i) * 0.5, 1.2], line: 0, shadow: false}); }
  for (let i = 0; i < 10; i++) { const a = i * 2 * PI / 10 + 0.3; cloud(g, [Math.cos(a) * 40, 15 + rnd(i) * 8, Math.sin(a) * 40], 2.4 + rnd(i)); }
  cone(g, [1.2, 0, 1.6]); cone(g, [-1.8, 0, -0.6]); tyreStack(g, [0, 0, 0], 2); const fl = group(g, {p: [0.6, 0, -1.6]}); mesh(cyl(0.05, 0.05, 3, 8), 0xf7f3ea, {parent: fl, p: [0, 1.5, 0], line: 3}); mesh(box(1, 0.66, 0.04, 0.01), 0xffc53a, {parent: fl, p: [0.52, 2.6, 0], line: 3});
  return g;
};
/** Pit garage: floor at y=0, wall behind at z=-4.6. */
export const pit = (scene, door = 0x57b8e8) => {
  const g = group(scene); plane(g, 80, 40, 0x9aa1b5, [0, 0, 4]);
  for (let i = -3; i < 4; i++) plane(g, 0.12, 9, 0xb9c0d2, [i * 3.2, 0.01, 0.5]);
  plane(g, 80, 0.3, 0xffc53a, [0, 0.012, 3.4]);
  mesh(box(60, 9, 0.5, 0.05), 0xf2e6cf, {parent: g, p: [0, 4.5, -4.9], line: 0}); mesh(box(60, 1.1, 0.6, 0.05), 0xe2574c, {parent: g, p: [0, 7.6, -4.85], line: 3});
  for (const x of [-7, 0, 7]) { mesh(box(5.2, 5.2, 0.2, 0.05), door, {parent: g, p: [x, 2.6, -4.6], line: 4}); for (let i = 0; i < 6; i++) mesh(box(5.2, 0.06, 0.24, 0.01), DK, {parent: g, p: [x, 0.7 + i * 0.85, -4.58], line: 0}); }
  const chest = group(g, {p: [-3.9, 0, -3.3]}); mesh(box(1.6, 1.5, 0.9, 0.06), 0xe2574c, {parent: chest, p: [0, 0.9, 0]}); for (let i = 0; i < 3; i++) { mesh(box(1.4, 0.34, 0.06, 0.02), 0xc9443b, {parent: chest, p: [0, 0.5 + i * 0.42, 0.46], line: 3}); mesh(box(0.5, 0.06, 0.06, 0.02), 0xf7f3ea, {parent: chest, p: [0, 0.5 + i * 0.42, 0.5], line: 0}); } for (const x of [-0.6, 0.6]) mesh(cyl(0.12, 0.12, 0.1), DK, {parent: chest, p: [x, 0.1, 0.3], r: [PI / 2, 0, 0], line: 3});
  tyreStack(g, [3.6, 0, -3.5], 4, [DK]); tyreStack(g, [4.5, 0, -3.3], 2, [DK]); cone(g, [5.6, 0, -2.6]);
  const can = group(g, {p: [-5.4, 0, -3.2]}); mesh(box(0.7, 0.9, 0.45, 0.08), 0xe2574c, {parent: can, p: [0, 0.45, 0]}); mesh(cyl(0.06, 0.06, 0.3), 0xffc53a, {parent: can, p: [0.2, 1.0, 0], line: 3});
  return g;
};
/** Plain backdrop with a round turntable; returns the pad */
export const pad = (scene, col = 0x4a4668, r = 5.2) => { const g = group(scene); mesh(cyl(r, r + 0.15, 0.3, 64), col, {parent: g, p: [0, -0.15, 0], line: 5}); mesh(cyl(r - 0.35, r - 0.35, 0.02, 64), ASPH, {parent: g, p: [0, 0.011, 0], line: 0}); return g; };

/** Toy person, feet at y=0, faces +x. userData: legs, arms, top, head */
export const person = (parent, suit = 0xe2574c, o = {}) => {
  const g = group(parent), legs = [1, -1].map((s) => { const l = group(g, {p: [0, 0.62, s * 0.14]}); mesh(box(0.22, 0.6, 0.2, 0.08), o.pants ?? 0x3b5a9a, {parent: l, p: [0, -0.3, 0], line: 4}); mesh(box(0.34, 0.13, 0.22, 0.06), DK, {parent: l, p: [0.06, -0.56, 0], line: 4}); return l; });
  const top = group(g, {p: [0, 0.6, 0]}); mesh(box(0.4, 0.66, 0.56, 0.14), suit, {parent: top, p: [0, 0.3, 0], line: 4});
  const head = group(top, {p: [0, 0.94, 0]});
  if (o.helmet) { mesh(ball(0.34, 24, 16), 0xf7f3ea, {parent: head, line: 5}); mesh(new THREE.SphereGeometry(0.345, 24, 12, -0.95, 1.9, 1.15, 0.6), DK, {parent: head, r: [0, PI / 2, 0], line: 0, mat: toon(DK, {side: 2})}); mesh(box(0.5, 0.08, 0.12, 0.03), 0xe2574c, {parent: head, p: [-0.03, 0.29, 0], line: 0}); }
  else { mesh(ball(0.33, 24, 16), 0xf2c29b, {parent: head, line: 4}); mesh(new THREE.SphereGeometry(0.35, 24, 12, 0, 6.3, 0, 1.35), o.hair ?? 0x6b4229, {parent: head, p: [-0.03, 0.03, 0], line: 4, mat: toon(o.hair ?? 0x6b4229, {side: 2})}); for (const s of [-1, 1]) mesh(ball(0.045, 10, 8), DK, {parent: head, p: [0.31, -0.02, s * 0.12], line: 0}); mesh(box(0.03, 0.035, 0.14, 0.01), DK, {parent: head, p: [0.3, -0.16, 0], line: 0}); mesh(box(0.42, 0.07, 0.6, 0.02), 0xf7f3ea, {parent: top, p: [0, 0.34, 0], line: 0}); }
  const arms = [1, -1].map((s) => { const a = group(top, {p: [0, 0.52, s * 0.36]}); mesh(box(0.19, 0.55, 0.17, 0.08), suit, {parent: a, p: [0, -0.22, 0], line: 4}); mesh(ball(0.12, 14, 10), o.helmet ? DK : 0xf2c29b, {parent: a, p: [0, -0.54, 0], line: 4}); return a; });
  g.userData = {legs, arms, top, head}; return g;
};
/** Car axle with a differential: housing cut open, ring gear and little spider gears. userData: wheels, gear, spiders */
export const diffAxle = (parent) => {
  const g = group(parent); for (const s of [1, -1]) mesh(cyl(0.16, 0.16, 1.5, 16), 0xb9c2d3, {parent: g, p: [0, 0, s * 1.35], r: [PI / 2, 0, 0], line: 4});
  mesh(new THREE.SphereGeometry(0.78, 32, 20, 0, PI), 0x8b93a7, {parent: g, r: [0, PI / 2, 0], mat: toon(0x8b93a7, {side: 2}), line: 4}); mesh(ringGeo(0.78, 0.06, 40), DK, {parent: g, r: [0, PI / 2, 0], line: 0}); mesh(cyl(0.2, 0.26, 0.9, 16), 0x8b93a7, {parent: g, p: [1.1, 0, 0], r: [0, 0, PI / 2], line: 4});
  const gear = group(g, {p: [0.1, 0, 0]}); mesh(cyl(0.56, 0.56, 0.12, 30), 0xffc53a, {parent: gear, r: [PI / 2, 0, 0], line: 4}); for (let i = 0; i < 14; i++) mesh(box(0.14, 0.14, 0.16, 0.02), 0xffc53a, {parent: gear, p: [Math.cos(i * 0.449) * 0.6, Math.sin(i * 0.449) * 0.6, 0], r: [0, 0, i * 0.449], line: 3});
  const spiders = [1, -1].map((s) => { const q = group(gear, {p: [0, s * 0.28, 0.2]}); mesh(cyl(0.17, 0.12, 0.16, 12), 0xe2574c, {parent: q, line: 3}); return q; }); for (const s of [1, -1]) mesh(cyl(0.2, 0.15, 0.16, 14), 0x57b8e8, {parent: gear, p: [0, 0, 0.2 + s * 0.2], r: [PI / 2, 0, 0], line: 3});
  mesh(cyl(0.16, 0.1, 0.3, 12), 0x57b8e8, {parent: g, p: [0.55, 0, 0.0], r: [0, 0, PI / 2], line: 3});
  g.userData = {gear, spiders}; return g;
};
export const coil = (parent, col = 0xe2574c) => { const pts = []; for (let i = 0; i <= 90; i++) { const a = i / 90 * PI * 2 * 5; pts.push([Math.cos(a) * 0.34, i / 90 * 1.5, Math.sin(a) * 0.34]); } const g = group(parent); mesh(tube(pts, 0.065, 180), col, {parent: g, p: [0, -0.75, 0], line: 4}); return g; };
export const shock = (parent) => { const g = group(parent); mesh(cyl(0.2, 0.2, 0.8, 20), 0x57b8e8, {parent: g, p: [0, -0.35, 0]}); mesh(cyl(0.08, 0.08, 0.9, 12), 0xd9dfeb, {parent: g, p: [0, 0.45, 0], line: 4}); for (const y of [-0.85, 0.95]) mesh(ringGeo(0.13, 0.06, 18), DK, {parent: g, p: [0, y, 0], line: 3}); return g; };
/** Blown-up centrifugal clutch, axis along z (faces the camera). userData.set(spin, out, drumSpin) */
export const bigClutch = (parent) => {
  const g = group(parent), hub = group(g), drum = group(g);
  mesh(cyl(0.5, 0.5, 0.5, 32), 0x8b93a7, {parent: hub, r: [PI / 2, 0, 0]}); mesh(cyl(0.2, 0.2, 0.9, 16), DK, {parent: hub, r: [PI / 2, 0, 0], line: 3});
  const arc = (r0, r1, a) => { const s = new THREE.Shape(); s.absarc(0, 0, r1, -a, a, false); s.absarc(0, 0, r0, a, -a, true); s.closePath(); return s; };
  const shoes = [0, 1, 2].map((i) => { const arm = group(hub, {r: [0, 0, i * 2.094]}), sh = group(arm); mesh(extrude(arc(1.05, 1.5, 0.82), 0.36, 0.03), 0xe2574c, {parent: sh, p: [0, 0, -0.18]}); mesh(extrude(arc(1.5, 1.6, 0.82), 0.36, 0.02), DK, {parent: sh, p: [0, 0, -0.18], line: 3}); const sp = mesh(cyl(0.07, 0.07, 1, 10), 0xffc53a, {parent: arm, r: [0, 0, PI / 2], line: 3}); return {sh, sp}; });
  mesh(extrude(arc(1.78, 2.0, PI), 0.6, 0.03), 0xffc53a, {parent: drum, p: [0, 0, -0.3]}); mesh(cyl(2.0, 2.0, 0.08, 48), 0xe5a51f, {parent: drum, p: [0, 0, -0.38], r: [PI / 2, 0, 0], line: 4}); for (let i = 0; i < 6; i++) mesh(cyl(0.12, 0.12, 0.1, 12), DK, {parent: drum, p: [Math.cos(i * 1.047) * 1.89, Math.sin(i * 1.047) * 1.89, 0.32], r: [PI / 2, 0, 0], line: 0});
  const sprocket = group(drum, {p: [0, 0, -0.62]}); mesh(cyl(0.7, 0.7, 0.14, 24), 0xb9c2d3, {parent: sprocket, r: [PI / 2, 0, 0], line: 4}); for (let i = 0; i < 12; i++) mesh(box(0.2, 0.2, 0.14, 0.03), 0xb9c2d3, {parent: sprocket, p: [Math.cos(i * 0.5236) * 0.74, Math.sin(i * 0.5236) * 0.74, 0], r: [0, 0, i * 0.5236], line: 3});
  g.userData.set = (spin, out, dspin) => { hub.rotation.z = -spin; drum.rotation.z = -dspin; shoes.forEach((q) => { q.sh.position.x = out * 0.19; q.sp.position.x = 0.55 + (0.5 + out * 0.19) / 2; q.sp.scale.x = 0.55 + out * 0.19; }); };
  g.userData.set(0, 0, 0); return g;
};
/** See-saw scale. userData: beam, L, Rr (pans stay level) */
export const seesaw = (parent) => { const g = group(parent); mesh(extrude(poly([[-0.8, 0], [0.8, 0], [0, 1.3]]), 0.8, 0.04), 0xffc53a, {parent: g, p: [0, 0, -0.4]}); const beam = group(g, {p: [0, 1.36, 0]}); mesh(box(9.4, 0.22, 1.1, 0.06), 0xf7f3ea, {parent: beam}); const pans = [-1, 1].map((s) => { const p = group(beam, {p: [s * 3.3, 0.12, 0]}); mesh(box(2.9, 0.1, 2.2, 0.04), 0x57b8e8, {parent: p, p: [0, 0, 0]}); return p; }); g.userData = {beam, pans}; return g; };
export const stopSign = (parent, p) => { const g = group(parent, {p}); mesh(cyl(0.06, 0.06, 2.6, 8), 0xb9c2d3, {parent: g, p: [0, 1.3, 0], line: 3}); const t = paint(256, 256, (c) => { c.fillStyle = '#e2574c'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#fff'; c.font = '800 92px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('STOP', 128, 136); }); mesh(cyl(0.7, 0.7, 0.08, 8), 0xe2574c, {parent: g, p: [0, 2.7, 0], r: [PI / 2, PI / 8, 0], line: 5}); mesh(new THREE.PlaneGeometry(0.95, 0.95), 0xffffff, {parent: g, p: [0, 2.7, 0.05], mat: new THREE.MeshBasicMaterial({map: t}), line: 0}); return g; };
