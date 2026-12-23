// Sets and props for the space suit Short.
import {THREE, mesh, group, box, ball, cyl, ringGeo, tube, toon, flat, rnd, paint} from '../../lib/core.js';
const PI = Math.PI, DARK = 0x23213a;

/** Space: stars, a big Earth below, the sun, and a station module with a hatch (hatch faces +x at x = -2.2). */
export const space = (scene) => {
  for (let i = 0; i < 90; i++) mesh(ball(0.05 + rnd(i) * 0.07, 6, 4), 0xffffff, {parent: scene, p: [(rnd(i + 1) - 0.5) * 60, (rnd(i + 2) - 0.2) * 40, -22 - rnd(i + 3) * 8], mat: flat(0xffffff, 0.5 + 0.5 * rnd(i + 4)), line: 0, shadow: false});
  const tex = paint(1024, 512, (c, w, h) => { c.fillStyle = '#2f7fe0'; c.fillRect(0, 0, w, h); for (let i = 0; i < 26; i++) { c.fillStyle = i % 3 ? '#4fbf6b' : '#7fcf6f'; c.beginPath(); c.ellipse(rnd(i) * w, rnd(i + 9) * h, 30 + rnd(i + 2) * 80, 16 + rnd(i + 5) * 40, rnd(i) * 3, 0, 7); c.fill(); } c.fillStyle = 'rgba(255,255,255,.85)'; for (let i = 0; i < 34; i++) { c.beginPath(); c.ellipse(rnd(i + 40) * w, rnd(i + 50) * h, 40 + rnd(i + 60) * 90, 6 + rnd(i + 70) * 10, 0, 0, 7); c.fill(); } });
  const earth = mesh(ball(30, 64, 40), 0xffffff, {parent: scene, p: [0, -34.5, -8], mat: toon(0xffffff, {map: tex}), line: 0, shadow: false, receive: false}); earth.rotation.x = 1.45;
  mesh(ball(30.5, 64, 40), 0x9fd6ff, {parent: scene, p: [0, -34.5, -8], mat: flat(0x8fd0ff, 0.18), line: 0, shadow: false});
  const sun = group(scene, {p: [9, 13, -20]}); mesh(ball(1.6, 24, 16), 0xfff3a0, {parent: sun, mat: flat(0xfff7c0), line: 0, shadow: false}); mesh(ball(2.6, 24, 16), 0xfff3a0, {parent: sun, mat: flat(0xfff3a0, 0.25), line: 0, shadow: false});
  const st = group(scene, {p: [-5.4, 0.6, -0.4]});
  mesh(cyl(1.9, 1.9, 6.2, 36), 0xdfe4ee, {parent: st, r: [0, 0, PI / 2]}); mesh(ringGeo(1.9, 0.12, 40), 0x9aa3b5, {parent: st, p: [3.1, 0, 0], r: [0, PI / 2, 0], line: 4}); mesh(cyl(1.25, 1.25, 0.1, 32), DARK, {parent: st, p: [3.12, 0, 0], r: [0, 0, PI / 2], line: 0});
  const door = mesh(cyl(1.25, 1.25, 0.12, 32), 0xbcc5d6, {parent: st, p: [3.2, 1.9, 0], r: [0, 0, PI / 2 - 0.5], line: 4});
  for (const z of [-1, 1]) { mesh(box(0.12, 0.12, 5.2, 0.03), 0x9aa3b5, {parent: st, p: [-0.6, 0, z * 4.4], line: 3}); mesh(box(2.4, 0.06, 4.2, 0.02), 0x3558b5, {parent: st, p: [-0.6, 0, z * 4.6], r: [0, 0, 0.3], line: 4}); }
  mesh(tube([[2.2, 1.95, 0.9], [2.6, 2.2, 0.9], [3.0, 1.95, 0.9]], 0.05, 12), 0xffd23f, {parent: st, line: 3});
  return {earth, sun, st, door, update(t) { earth.rotation.z = t * 0.012; }};
};

/** A thin rod stretched between two points each frame (tether). */
export const link = (parent, col = 0xffd23f, r = 0.03) => { const m = mesh(cyl(r, r, 1, 8), col, {parent, line: 0}); const up = new THREE.Vector3(0, 1, 0), a = new THREE.Vector3(), b = new THREE.Vector3(); m.userData.set = (p, q) => { a.set(...p); b.set(...q); const d = b.clone().sub(a), len = d.length(); m.position.copy(a).addScaledVector(d, 0.5); m.quaternion.setFromUnitVectors(up, d.normalize()); m.scale.set(1, len, 1); }; return m; };

/** Baked potato in foil with steam. */
export const potato = (parent) => { const g = group(parent); mesh(ball(1, 28, 20), 0xc9d2e2, {parent: g, s: [1.5, 0.95, 1.05], mat: toon(0xd3dbea, {glow: 0.12})}); for (let i = 0; i < 8; i++) mesh(box(0.5, 0.02, 0.3, 0.01), 0xffffff, {parent: g, p: [(rnd(i) - 0.5) * 2.2, 0.5 + rnd(i + 3) * 0.4, (rnd(i + 5) - 0.2) * 0.9], r: [rnd(i), rnd(i + 1), rnd(i + 2)], mat: flat(0xffffff, 0.7), line: 0, shadow: false}); mesh(ball(0.8, 24, 16), 0xc68a4a, {parent: g, p: [0, 0.42, 0], s: [1.35, 0.6, 0.85], line: 4}); mesh(box(1.5, 0.1, 0.12, 0.05), 0xfff1c0, {parent: g, p: [0, 0.86, 0], line: 0, glow: 0.3}); mesh(box(0.34, 0.12, 0.3, 0.04), 0xffd23f, {parent: g, p: [0.1, 0.95, 0], r: [0, 0.4, 0.1], line: 3});
  const eyes = [-0.25, 0.25].map((x) => mesh(ball(0.07, 10, 8), DARK, {parent: g, p: [x - 0.6, 0.5, 0.68], line: 0, shadow: false})); mesh(ball(0.09, 10, 8), 0x7a2f3a, {parent: g, p: [-0.6, 0.32, 0.72], s: [1.3, 0.6, 0.4], line: 0, shadow: false});
  const steam = [...Array(6)].map(() => mesh(ball(0.22, 10, 8), 0xffffff, {parent: g, mat: toon(0xffffff, {opacity: 0.6}).clone(), line: 0, shadow: false})); g.userData = {update(t) { steam.forEach((s, i) => { const u = (t * 0.5 + i / 6) % 1; s.position.set((i - 2.5) * 0.4 + 0.15 * Math.sin(t * 2 + i), 1.1 + u * 1.8, 0); s.scale.setScalar(0.6 + u * 1.2); s.material.opacity = 0.6 * (1 - u); }); }}; return g; };

/** Bendy drinking straw. userData.bend(k) */
export const straw = (parent) => { const g = group(parent), col = 0xff5a6e; mesh(cyl(0.16, 0.16, 2.4, 20), col, {parent: g, p: [0, -1.4, 0]}); for (let i = 0; i < 3; i++) mesh(ringGeo(0.16, 0.035, 20), 0xffffff, {parent: g, p: [0, -2.2 + i * 0.7, 0], r: [PI / 2, 0, 0], line: 0});
  const segs = []; let par = g; for (let i = 0; i < 5; i++) { const s = group(par, {p: [0, i ? 0.13 : -0.16, 0]}); mesh(ringGeo(0.15, 0.075, 20), 0xffffff, {parent: s, r: [PI / 2, 0, 0], line: 3}); segs.push(s); par = s; }
  const top = group(par, {p: [0, 0.1, 0]}); mesh(cyl(0.16, 0.16, 1.3, 20), col, {parent: top, p: [0, 0.65, 0]}); g.userData = {bend(k) { segs.forEach((s) => (s.rotation.z = -k * 0.3)); }}; return g; };

/** Stack of suit layers. userData.set(spread 0..1, n shown, hi index or -1) */
export const layers = (parent, n = 14) => { const g = group(parent), cols = [0xe6a45a, 0xe6a45a, 0xf4f6fb, 0xc9d2e2, 0xc9d2e2, 0xc9d2e2, 0xc9d2e2, 0xc9d2e2, 0xc9d2e2, 0xc9d2e2, 0xdfe4ee, 0xdfe4ee, 0xf4f6fb, 0xf4f6fb]; const list = [...Array(n)].map((_, i) => mesh(box(2.6, 0.07, 1.8, 0.03), cols[i], {parent: g, mat: toon(cols[i], i > 2 && i < 10 ? {glow: 0.15} : {}).clone(), line: 3}));
  g.userData = {list, set(sp, shown = n, hi = null) { list.forEach((m, i) => { m.visible = i < shown; m.position.y = i * (0.075 + 0.2 * sp); const on = !hi || (i >= hi[0] && i <= hi[1]); m.material.color.set(on ? cols[i] : 0x6f7890); m.position.x = hi && on ? 0.25 : 0; }); }}; return g; };

export const rock = (parent, s = 0.16) => mesh(new THREE.DodecahedronGeometry(s, 0), 0x8a7a6a, {parent, line: 3});
export const bullet = (parent) => { const g = group(parent); mesh(cyl(0.11, 0.11, 0.4, 16), 0xd9a441, {parent: g, r: [0, 0, PI / 2], line: 3}); mesh(new THREE.ConeGeometry(0.11, 0.26, 16), 0xc98a3a, {parent: g, p: [0.33, 0, 0], r: [0, 0, -PI / 2], line: 3}); return g; };

/** Close-up of the sublimator plate: water in, ice on the face, vapor off to space (+x). userData.update(t, k) k: 0 water, 1 ice, 2 vapor */
export const plateBig = (parent) => { const g = group(parent); mesh(box(0.5, 3.2, 3.2, 0.08), 0x8f99b0, {parent: g}); for (let i = 0; i < 25; i++) mesh(cyl(0.12, 0.12, 0.06, 12), DARK, {parent: g, p: [0.26, ((i % 5) - 2) * 0.58, (Math.floor(i / 5) - 2) * 0.58], r: [0, 0, PI / 2], line: 0});
  mesh(tube([[-3.2, -0.6, 0], [-1.8, -0.6, 0], [-1.0, 0, 0], [-0.25, 0, 0]], 0.14, 20), 0x7fb8ff, {parent: g, line: 4});
  const dropsW = [...Array(5)].map(() => mesh(ball(0.12, 10, 8), 0xffffff, {parent: g, mat: flat(0xdff6ff), line: 0, shadow: false}));
  const ice = [...Array(12)].map((_, i) => mesh(new THREE.OctahedronGeometry(0.2 + rnd(i) * 0.12, 0), 0xdff6ff, {parent: g, p: [0.36, ((i % 4) - 1.5) * 0.7 + (rnd(i) - 0.5) * 0.2, (Math.floor(i / 4) - 1) * 0.8 + (rnd(i + 2) - 0.5) * 0.2], r: [rnd(i), rnd(i + 1), 0], line: 3, glow: 0.4, shadow: false}));
  const vap = [...Array(10)].map(() => mesh(ball(0.3, 10, 8), 0xffffff, {parent: g, mat: toon(0xffffff, {opacity: 0.7}).clone(), line: 0, shadow: false}));
  g.userData = {update(t, k) { dropsW.forEach((d, i) => { const u = (t * 0.9 + i / 5) % 1; d.visible = true; d.position.set(-3.2 + u * 2.9, u < 0.5 ? -0.6 : -0.6 + (u - 0.5) * 1.2, 0); }); ice.forEach((m, i) => { const s = Math.min(1, Math.max(0, k * 1.4 - rnd(i) * 0.4)) * (k > 1 ? Math.max(0.35, 1 - (k - 1) * 0.5 * (0.5 + rnd(i))) : 1); m.visible = s > 0.02; m.scale.setScalar(s); }); vap.forEach((v, i) => { const u = (t * 0.55 + i / 10) % 1; v.visible = k > 1.05; v.position.set(0.5 + u * 4.5, ((i % 4) - 1.5) * 0.7 + u * (rnd(i) - 0.5) * 2, ((i % 3) - 1) * 0.8); v.scale.setScalar(0.5 + u * 1.5); v.material.opacity = 0.7 * (1 - u) * Math.min(1, k - 1); }); }}; return g; };

export const thermo = (parent, o = {}) => { const g = group(parent, o); mesh(box(0.5, 2.4, 0.12, 0.1), 0xffffff, {parent: g, p: [0, 1.3, 0]}); const bulb = mesh(ball(0.3, 18, 12), 0x3f8fe0, {parent: g, p: [0, 0.25, 0.06], mat: toon(0x3f8fe0).clone(), line: 4}); const col = mesh(box(0.16, 1, 0.06, 0.03), 0x3f8fe0, {parent: g, p: [0, 0.5, 0.08], mat: bulb.material, line: 0}); for (let i = 0; i < 6; i++) mesh(box(0.14, 0.025, 0.02, 0.005), DARK, {parent: g, p: [0.13, 0.75 + i * 0.3, 0.07], line: 0}); g.userData = {set(k) { col.scale.y = 0.15 + 1.75 * k; col.position.y = 0.4 + (0.15 + 1.75 * k) / 2; bulb.material.color.set(k > 0.5 ? 0xff4b4b : 0x3f8fe0); }}; return g; };
