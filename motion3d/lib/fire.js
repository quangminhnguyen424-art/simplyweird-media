// Cartoon fire, smoke and splashes for the 3D kit. Everything is a function of time, no state.
import {THREE, mesh, group, ball, flat, rnd, clamp, lerp, smooth, noise, toon} from './core.js';

const LAYERS = [{c: 0xff5a26, n: 34, r: 0.30, h: 1, line: 6}, {c: 0xff9d1f, n: 26, r: 0.235, h: 0.8, line: 0}, {c: 0xffe04a, n: 20, r: 0.18, h: 0.58, line: 0}, {c: 0xfffbd6, n: 12, r: 0.12, h: 0.34, line: 0}];
// painter's order: every outline first, then red, orange, yellow, white; solids in front still hide them all
const ordered = (m, li) => { m.material.transparent = true; m.material.depthWrite = false; m.renderOrder = 20 + li; const e = m.children[0]; if (e) { if (!ordered.line) { ordered.line = e.material.clone(); ordered.line.transparent = true; ordered.line.depthWrite = false; } e.material = ordered.line; e.renderOrder = 19; } return m; };
/** Flame on a round base. set(t, cam, {p, size, w, lean:[x,z], calm}) ; size 0 hides it. */
export const makeFire = (parent, o = {}) => {
  const g = group(parent), geo = ball(1, 18, 12), k = o.n || 1, sets = LAYERS.map((L, i) => [...Array(Math.round(L.n * k))].map((_, j) => ordered(mesh(geo, L.c, {parent: g, mat: flat(L.c), line: L.line, shadow: false, receive: false}), i)));
  const emb = [...Array(12)].map((_, i) => mesh(geo, 0xffd23f, {parent: g, mat: flat(i % 2 ? 0xffd23f : 0xff8a2b), line: 0, shadow: false}));
  g.userData.set = (t, cam, {p = [0, 0, 0], size = 1, w = 0.6, lean = [0, 0], speed = 1, embers = 1} = {}) => {
    g.visible = size > 0.02; if (!g.visible) return; g.position.set(...p);
    sets.forEach((set, li) => { const L = LAYERS[li]; set.forEach((m, j) => {
      const s = j * 7.3 + li * 31, u = (t * speed * (0.95 + rnd(s) * 0.7) + rnd(s + 1)) % 1, a = rnd(s + 2) * 6.283, rb = Math.sqrt(rnd(s + 3)) * w * (1 - li * 0.17);
      const nar = (1 - u) ** 0.75, wob = Math.sin(t * 7 * speed + u * 6 + s) * 0.10 * u * size;
      const y = u * L.h * size * (0.75 + 0.5 * rnd(s + 4)), q = L.r * (0.35 + 0.65 * Math.min(1, u * 5)) * (1 - u) ** 0.6 * (0.45 + 0.55 * Math.min(1.6, size)) * (0.7 + w * 0.5);
      const bend = (y / Math.max(0.6, size)) ** 1.35;
      m.position.set(Math.cos(a) * rb * nar + wob + lean[0] * bend, y, Math.sin(a) * rb * nar * 0.8 + lean[1] * bend); m.scale.set(q, q * (1.35 + 0.5 * u), q); m.visible = q > 0.015; }); });
    emb.forEach((m, j) => { const u = (t * 0.7 + rnd(j + 90)) % 1; m.visible = embers > 0; m.scale.setScalar(0.035 * (1 - u) * (0.7 + size * 0.4)); m.position.set((rnd(j) - 0.5) * w * 1.6 + Math.sin(t * 5 + j) * 0.12 + lean[0] * u * 1.4, u * size * 1.7, (rnd(j + 5) - 0.5) * w + lean[1] * u * 1.4); });
  };
  return g;
};
/** Rising puffs (smoke, steam). set(t, {p, rate, h, r, spread, amt, drift}) */
export const makePuffs = (parent, n, color, o = {}) => {
  const g = group(parent), geo = ball(1, 18, 12), ms = [...Array(n)].map(() => mesh(geo, color, {parent: g, line: o.line ?? 4, shadow: false, receive: false, ...(o.opacity ? {opacity: o.opacity} : {})}));
  g.userData.set = (t, {p = [0, 0, 0], rate = 0.5, h = 2, r = 0.3, spread = 0.3, amt = 1, drift = [0, 0], grow = 1.4} = {}) => { g.position.set(...p); ms.forEach((m, i) => { const u = (t * rate * (0.8 + 0.4 * rnd(i)) + rnd(i + 3)) % 1; m.visible = i < n * amt; const q = r * (0.35 + u * grow) * Math.min(1, u * 6) * Math.min(1, (1 - u) * 3.2) * (0.7 + 0.6 * rnd(i + 8)); m.scale.setScalar(Math.max(0.001, q)); m.position.set((rnd(i + 11) - 0.5) * spread * (1 + u) + Math.sin(t * 1.3 + i) * 0.12 * u + drift[0] * u, u * h, (rnd(i + 17) - 0.5) * spread * (1 + u) + drift[1] * u); }); };
  return g;
};
/** One-off burst of blobs from a point: set(t - t0). */
export const makeBurst = (parent, n, color, o = {}) => {
  const g = group(parent), geo = ball(1, 14, 10), ms = [...Array(n)].map((_, i) => mesh(geo, color, {parent: g, line: o.line ?? 3, shadow: false, ...(o.flat ? {mat: flat(color)} : {}), ...(o.opacity ? {opacity: o.opacity} : {})}));
  g.userData.set = (x, {p = [0, 0, 0], v = 4, up = 5, g: gr = 12, r = 0.12, life = 1, floor = -99, wide = 1} = {}) => { g.visible = x > 0 && x < life; if (!g.visible) return; g.position.set(...p); ms.forEach((m, i) => { const a = rnd(i) * 6.283, q = (0.35 + 0.65 * rnd(i + 5)) * v * wide, y = (0.5 + 0.6 * rnd(i + 9)) * up * x - gr * x * x / 2; m.position.set(Math.cos(a) * q * x, Math.max(floor, y), Math.sin(a) * q * x * 0.7); m.scale.setScalar(Math.max(0.001, r * (0.6 + 0.8 * rnd(i + 2)) * Math.min(1, (life - x) / life * 3))); }); };
  return g;
};
