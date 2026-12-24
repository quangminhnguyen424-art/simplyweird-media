// Chicago in 1860: masonry blocks, jackscrews, street section, wooden houses on rollers.
import {THREE, group, rnd, clamp, lerp, smooth, paint, box, cyl, ball, lathe} from '/motion3d/lib/core.js';
import {std, M, inst, put, fbm, worker} from './kit.js';
const EARTH = 0x6f5140, wood = () => std(0x9b7146, {g: 'soft', k: 1.2}), iron = () => std(0x3b4148, {rough: 0.45, metal: 0.55}), steel = () => std(0xb9c2cb, {rough: 0.35, metal: 0.55});
const earth = (o = {}) => std(EARTH, {g: 'rock', k: 0.35, strata: 0.8, ...o}), mud = () => std(0x7a6248, {g: 'soft', k: 0.8}), stone = () => std(0xb3a994, {g: 'rock', k: 0.8});
export const waterMat = (op = 0.86, tint = 0x3a7f98) => std(tint, {opacity: op, rough: 0.2, metal: 0.1, dw: true, g: 'soft', k: 0.5});
export const person = (parent, p, o = {}) => {
  const w = worker(parent, p, o); if (!o.fancy) return w;
  const dk = std(o.coat ?? 0x2f3440); w.hat.visible = false;
  if (o.fancy === 'man') { M(cyl(0.085, 0.09, 0.17, 20), dk, w, [0, 1.03, 0]); M(cyl(0.15, 0.15, 0.015, 20), dk, w, [0, 0.95, 0]); M(cyl(0.14, 0.17, 0.42, 16), dk, w, [0, 0.56, 0]); }
  else { M(cyl(0.1, 0.27, 0.52, 20), std(o.coat ?? 0x8a3f52), w, [0, 0.27, 0]); M(new THREE.SphereGeometry(0.115, 16, 10), std(0xd9c39a), w, [0, 0.95, -0.03]).scale.set(1, 0.9, 0.9); }
  return w;
};
const SIGN = ['BOOKS', 'DRY GOODS', 'HATS', 'PRINTING', 'BOOTS', 'TEA & COFFEE', 'HARDWARE', 'CLOTHING'];
const BR = ['#a4503a', '#b98a5c', '#8d4334', '#c3b08d', '#96573f', '#a89a86', '#a9614a', '#7f3b31'];
const wall = (w, h, col, draw) => paint(Math.round(w * 110), Math.round(h * 110), (c, W, H) => {
  c.fillStyle = col; c.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 9) for (let x = (y / 9 % 2) * 11 - 11; x < W; x += 22) { c.fillStyle = `rgba(${rnd(x + y * 3) > 0.5 ? '255,220,190' : '30,10,5'},${0.16 * rnd(x * 7 + y)})`; c.fillRect(x, y, 21, 8); }
  draw && draw(c, W, H);
});
/** Brick building, 1 unit = 10 ft. Front face at z=0, base y=0, centred on x. */
export const building = (parent, x, w, floors, i, o = {}) => {
  const g = group(parent, {p: [x, 0, 0]}), D = o.d ?? 8, fh = 1.02, h = floors * fh + 0.25, n = Math.max(2, Math.round(w / 0.78)), col = BR[i % 8];
  const tex = wall(w, h, col, (c, W, H) => {
    const u = 110, bw = W / n;
    for (let f = 1; f < floors; f++) for (let b = 0; b < n; b++) { const cx = (b + 0.5) * bw, y = H - (f + 0.86) * fh * u, ww = 0.36 * u, hh = 0.62 * u; c.fillStyle = '#e6dcc6'; c.beginPath(); c.roundRect(cx - ww / 2 - 6, y - 9, ww + 12, hh + 15, i % 2 ? [22, 22, 0, 0] : 2); c.fill(); c.fillStyle = rnd(f * 7 + b + i * 3) > 0.62 ? '#ffd98a' : '#24384a'; c.beginPath(); c.roundRect(cx - ww / 2, y, ww, hh, i % 2 ? [18, 18, 0, 0] : 1); c.fill(); c.fillStyle = '#efe8d8'; c.fillRect(cx - 1.5, y, 3, hh); c.fillRect(cx - ww / 2, y + hh / 2, ww, 3); }
    const sy = H - 0.97 * u; c.fillStyle = '#26352f'; c.fillRect(0, sy, W, H - sy);
    if (o.hotel) { c.fillStyle = col; c.fillRect(0, sy, W, H - sy); for (let b = 0; b < n; b++) { const cx = (b + 0.5) * bw; if (Math.abs(cx - W / 2) < 0.7 * u) continue; c.fillStyle = '#e6dcc6'; c.fillRect(cx - 24, sy + 14, 48, 72); c.fillStyle = '#ffd98a'; c.fillRect(cx - 18, sy + 20, 36, 60); } c.fillStyle = '#e6dcc6'; c.fillRect(W / 2 - 52, sy + 2, 104, 110); c.fillStyle = '#3a2418'; c.fillRect(W / 2 - 38, sy + 14, 76, 96); c.fillStyle = '#ffd98a'; c.fillRect(W / 2 - 30, sy + 22, 27, 40); c.fillRect(W / 2 + 3, sy + 22, 27, 40); }
    else { const m = Math.max(2, Math.round(w / 1.1)); for (let b = 0; b < m; b++) { const x0 = (b + 0.08) * W / m, ww = W / m * 0.84, door = b === Math.floor(m / 2); c.fillStyle = door ? '#5b3422' : '#ffe2a0'; c.fillRect(x0, sy + 0.27 * u, ww, 0.6 * u); if (door) { c.fillStyle = '#ffe2a0'; c.fillRect(x0 + ww * 0.25, sy + 0.32 * u, ww * 0.5, 0.26 * u); } else { c.fillStyle = '#26352f'; c.fillRect(x0 + ww / 2 - 2, sy + 0.27 * u, 4, 0.6 * u); for (let k = 0; k < 5; k++) { c.fillStyle = ['#8a3f52', '#3d5573', '#7a6a3a'][k % 3]; c.fillRect(x0 + 6 + k * ww / 5.4, sy + (0.66 + 0.07 * (k % 2)) * u, ww / 8, 0.2 * u); } } } }
    c.fillStyle = o.hotel ? '#f0e6cc' : '#e9dfc4'; if (!o.hotel) { c.fillRect(6, sy + 3, W - 12, 0.2 * u); c.fillStyle = '#4a2418'; let z = 21; c.font = `800 ${z}px BC`; const s = SIGN[i % 8]; const q = c.measureText(s).width; if (q > W - 30) c.font = `800 ${z * (W - 30) / q}px BC`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, W / 2, sy + 0.115 * u); }
  });
  const side = std(new THREE.Color(col).getHex(), {g: 'soft', k: 1.5}); const b = M(new THREE.BoxGeometry(w - 0.02, h, D), [side, side, std(0x4d4a48), side, std(0xffffff, {map: tex, rough: 0.8}), side], g, [0, h / 2, -D / 2]); b.castShadow = true;
  const trim = std(new THREE.Color(o.hotel ? '#e9dfc4' : ['#d9ccb0', '#7a5a3c', '#cbbfa6'][i % 3]).getHex(), {g: 'soft', k: 1.5}); M(box(w + 0.06, 0.16, 0.3, 0.02), trim, g, [0, h + 0.02, 0.05]); M(box(w - 0.02, 0.1, 0.16, 0.02), trim, g, [0, h - 0.16, 0.05]); M(box(w - 0.02, 0.06, 0.1, 0.01), trim, g, [0, 1.0, 0.04]);
  const s = inst(box(0.46, 0.05, 0.1, 0.01), trim, n * (floors - 1), g), q = inst(box(0.1, 0.13, 0.14, 0.01), trim, n * 2, g); let k = 0; for (let f = 1; f < floors; f++) for (let a = 0; a < n; a++) put(s, k++, -w / 2 + (a + 0.5) * w / n, (f + 0.2) * fh, 0.04); for (let a = 0; a < n * 2; a++) put(q, a, -w / 2 + (a + 0.5) * w / n / 2, h - 0.09, 0.09);
  M(box(0.35, 0.6, 0.5, 0.02), side, g, [w * 0.3, h + 0.3, -D * 0.6]); g.h = h; return g;
};
/** Block of buildings over an open jacking pit. set({h: lift, tilt, jacks 0..1, walls 0..1, t, men}) */
export const blockSet = (scene, defs, o = {}) => {
  const g = group(scene), L = defs.reduce((a, d) => a + d[0], 0), P = -0.85, D = o.d ?? 8; g.L = L;
  M(new THREE.BoxGeometry(L + 7, 1.4, D + 5.5), earth({top: 0x8a7253}), g, [0, P - 0.7, -D / 2 + 0.4]);
  for (const s of [-1, 1]) M(new THREE.BoxGeometry(3, 0.85, D + 5.5), earth({top: 0x8f7a5a}), g, [s * (L / 2 + 2), P / 2 - 0.002, -D / 2 + 0.4]); M(new THREE.BoxGeometry(L + 7, 0.85, 1.6), earth({top: 0x8f7a5a}), g, [0, P / 2 - 0.004, -D - 1.5]);
  const up = g.up = group(g); let x = -L / 2; g.b = defs.map(([w, f, i]) => { const b = building(up, x + w / 2, w, f, i, {d: D, hotel: o.hotel}); x += w; return b; });
  const plank = wood(); if (!o.hotel) { M(box(L, 0.08, 1.0, 0.01), std(0xa98d68, {g: 'soft', k: 2}), up, [0, -0.02, 0.52]); M(box(L, 0.09, 0.09, 0.01), plank, up, [0, -0.1, 0.95]); }
  M(box(L, 0.16, 0.24, 0.01), plank, up, [0, -0.13, -0.14]); M(box(L, 0.16, 0.24, 0.01), plank, up, [0, -0.13, -D + 0.2]); const nb = Math.round(L / 1.1), bm = inst(new THREE.BoxGeometry(0.2, 0.15, D + 1), plank, nb, up); for (let i = 0; i < nb; i++) put(bm, i, -L / 2 + (i + 0.5) * L / nb, -0.28, -D / 2 + 0.5);
  const Z = [0.82, -0.14, -2.1, -4.2, -6.2], n = Math.round(L / 0.4), N = n * Z.length, base = inst(lathe([[0, 0], [0.13, 0], [0.13, 0.04], [0.075, 0.1], [0.06, 0.24], [0.085, 0.27], [0, 0.27]], 14), iron(), N, g), scr = inst(cyl(0.035, 0.035, 1, 8), steel(), N, g), head = inst(cyl(0.075, 0.075, 0.07, 12), iron(), N, g), bar = inst(new THREE.BoxGeometry(0.34, 0.025, 0.025), steel(), N, g); g.N = N; const ord = [...Array(N).keys()].sort((a, b) => (a % n) - (b % n) || a - b);
  const wl = inst(box(0.44, 0.2, 0.3, 0.03), stone(), Math.ceil(L / 0.46) * 7, g), nw = Math.ceil(L / 0.46);
  g.hy = (x, h, tilt = 0) => h + x * Math.sin(tilt);
  g.set = ({h = 0, tilt = 0, jacks = 1, walls = 0, turn = 0} = {}) => {
    up.position.y = h; up.rotation.z = tilt; const c = Math.round(clamp(jacks) * N); for (const m of [base, scr, head, bar]) { m.count = c; m.visible = c > 0; }
    for (let k = 0; k < c; k++) { const j = ord[k], X = -L / 2 + (j % n + 0.5) * 0.4 * L / (n * 0.4), z = Z[Math.floor(j / n)], top = g.hy(X, h, tilt) - 0.36, len = Math.max(0.06, top - (P + 0.2)); put(base, k, X, P, z); put(scr, k, X, P + 0.2 + len / 2, z, [1, len, 1]); put(head, k, X, top - 0.02, z); put(bar, k, X, top - 0.03, z, 1, 0, turn + j); }
    const q = Math.round(clamp(walls) * nw * 7); wl.count = q; wl.visible = q > 0; for (let i = 0; i < q; i++) { const r = Math.floor(i / nw); put(wl, i, -L / 2 + 0.23 + (i % nw + (r % 2) * 0.5) * 0.46, P + 0.1 + r * 0.205, -0.14); }
  };
  g.P = P; g.set({}); return g;
};
export const crowdIn = (parent, n, f, o = {}) => [...Array(n)].map((_, i) => person(parent, f(i), {s: o.s ?? 0.57, ry: rnd(i + 4) * 6.3, fancy: o.fancy === false ? undefined : i % 3 ? (i % 3 === 1 ? 'man' : 'lady') : undefined, coat: [0x2f3440, 0x8a3f52, 0x4a5f4a, 0x5a4636, 0x3d5573][i % 5]}));

/* Jackscrew close-up. 1 unit = 1 ft, pit floor y=0. */
export const jackSet = (scene, o = {}) => {
  const g = group(scene), N = o.n ?? 5, GAP = o.gap ?? 2.6, X = (i) => (i - (N - 1) / 2) * GAP, L = N * GAP + 1, T0 = 2.5; g.X = X; g.T0 = T0; const iro = iron(), stl = steel(), wd = wood();
  M(new THREE.BoxGeometry(L + 8, 2, 14), earth({k: 0.22, top: 0x80684c}), g, [0, -1, -2]); M(new THREE.BoxGeometry(L + 8, 9, 1), earth({k: 0.22}), g, [0, 4.5, -8]);
  g.jacks = [...Array(N)].map((_, i) => { const j = group(g, {p: [X(i), 0, 0.9]}); M(lathe([[0, 0], [0.8, 0], [0.8, 0.16], [0.52, 0.42], [0.36, 1.15], [0.46, 1.22], [0.46, 1.4], [0, 1.4]], 28), iro, j); const s = j.s = group(j); M(cyl(0.2, 0.2, 3, 20), stl, s, [0, -0.6, 0]); for (let k = 0; k < 24; k++) M(new THREE.TorusGeometry(0.215, 0.035, 6, 20).rotateX(Math.PI / 2 + 0.09), stl, s, [0, -1.9 + k * 0.12, 0]); M(cyl(0.4, 0.4, 0.34, 24), iro, s, [0, 0.98, 0]); M(cyl(0.5, 0.5, 0.1, 24), stl, j.pl = group(j), [0, 0, 0]); j.bar = M(cyl(0.065, 0.065, 2.5, 10).rotateZ(Math.PI / 2), stl, s, [0.75, 0.98, 0]); return j; });
  g.beam = group(g); M(box(L, 0.95, 0.95, 0.04), wd, g.beam, [0, T0 + 0.47, 0.9]); g.cross = [...Array(N + 1)].map((_, i) => M(box(0.8, 0.8, 7, 0.04), std(0x8a6038, {g: 'soft', k: 1.2}), group(g), [X(i) - GAP / 2, T0 + 1.35, -1.2]));
  const bt = paint(512, 512, (c) => { c.fillStyle = '#c9b79c'; c.fillRect(0, 0, 512, 512); for (let y = 0; y < 16; y++) for (let x = -1; x < 6; x++) { const q = rnd(x * 3 + y * 17); c.fillStyle = `hsl(${10 + 8 * q},${38 + 12 * q}%,${30 + 11 * rnd(y * 7 + x + 6)}%)`; c.fillRect(x * 85.33 + (y % 2) * 42.6 + 2, y * 32 + 2, 81, 28); } }, [1 / 4, 1 / 4]);
  const B = T0 + 1.75, H = 9, zig = [[0, 0], [0.5, 1.1], [-0.35, 2.3], [0.55, 3.6], [-0.25, 5], [0.6, 6.4], [0.1, 7.7], [0.5, H]], half = (s) => { const q = new THREE.Shape(); q.moveTo(s * L / 2, 0); zig.forEach(([x, y]) => q.lineTo(x, y)); q.lineTo(s * L / 2, H); q.closePath(); return new THREE.ExtrudeGeometry(q, {depth: 1.3, bevelEnabled: false}); }; const bm = std(0xffffff, {map: bt, rough: 0.9}); g.wall = [-1, 1].map((s) => { const p = group(g, {p: [0, B, 0]}); M(half(s), bm, p, [0, 0, -0.9]); return p; }); g.B = B;
  g.found = [...Array(N * 3)].map((_, i) => M(box(L / (N * 3 / 3) - 0.08, 1.35, 1.6, 0.06), stone(), g, [-L / 2 + (i % N + 0.5) * L / N, 0.7 + Math.floor(i / N) * 1.42, -0.3]));
  g.men = [...Array(o.men ?? 2)].map((_, i) => worker(g, [0, 0, 2.7], {s: 5.2, ry: Math.PI}));
  /** h lift; tm timbers in 0..1; jk jacks in 0..1; f old foundation shown; turn angle; crack 0..1 */
  g.set = ({h = 0, tm = 1, jk = 1, f = 0, turn = 0, crack = 0, nw = 0}) => {
    g.cross.forEach((m, i) => { const k = smooth(clamp(tm * 1.6 - i * 0.1)); m.position.y = T0 + 1.35 + h; m.position.z = lerp(14, -1.2, k); m.visible = k > 0.01; }); g.beam.visible = tm >= 0.99; g.beam.position.y = h; g.found.forEach((m, i) => { m.visible = f ? true : i < nw * g.found.length; m.position.z = -0.3 + (f ? 0 : 0); });
    g.jacks.forEach((j, i) => { const k = smooth(clamp(jk * 1.6 - i * 0.12)); j.visible = k > 0.01; j.position.z = lerp(9, 0.9, k); j.s.position.y = T0 - 1.2 + h; j.pl.position.y = T0 - 0.02 + h; j.s.rotation.y = turn + i * 0.6; });
    g.wall[0].position.y = B + h; g.wall[1].position.y = B + h; g.wall[0].rotation.z = 0.012 * crack; g.wall[1].rotation.z = -0.075 * crack; g.wall[1].position.x = 0.1 * crack; g.wall[1].position.y -= 0; };
  g.set({}); return g;
};
/* Street in section. 1 unit = 4 ft: old street y=0, cut face z=6. */
export const streetSet = (scene) => {
  const g = group(scene), X = 13, F = 6; M(new THREE.BoxGeometry(2 * X, 3, 20), earth({top: 0x7d674c}), g, [0, -1.5, F - 10]);
  g.old = group(g, {s: 2.5}); [[2.8, 3, 1], [2.9, 4, 0], [2.7, 3, 4], [2.4, 4, 2]].reduce((x, [w, f, i]) => { building(g.old, x + w / 2, w, f, i, {d: 3}); return x + w; }, -5.3);
  { const q = new THREE.PlaneGeometry(2 * X, 6, 130, 30).rotateX(-Math.PI / 2), p = q.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, 0.12 * fbm(p.getX(i) * 0.7, p.getZ(i) * 0.9, 3)); q.computeVertexNormals(); M(q, mud(), g, [0, 0.04, 3]); }
  g.wat = M(new THREE.BoxGeometry(2 * X - 0.02, 1, 5.96), waterMat(0.82, 0x6b7650), g, [0, 0, 3]);
  const br = std(0x9a5a43, {g: 'soft', k: 1.4, side: THREE.DoubleSide}); g.pipe = group(g, {p: [0, 0.85, F - 0.55]}); g.seg = [...Array(13)].map((_, i) => { const s = group(g.pipe, {p: [-X + 1 + i * 2, 0, 0]}); M(new THREE.CylinderGeometry(0.75, 0.75, 1.96, 32, 1, true).rotateZ(Math.PI / 2), br, s); M(new THREE.CylinderGeometry(0.62, 0.62, 1.96, 32, 1, true).rotateZ(Math.PI / 2), std(0x5a3024, {side: THREE.BackSide}), s); M(new THREE.TorusGeometry(0.75, 0.07, 8, 32).rotateY(Math.PI / 2), std(0x7f4634), s, [0.95, 0, 0]); return s; });
  g.fill = M(new THREE.BoxGeometry(2 * X, 1, F - 1.9), std(0x9a7a55, {g: 'rock', k: 0.5, strata: 0.7, top: 0xa58c68}), g, [0, 0, 1.45 + (F - 1.9) / 2]); g.curb = M(new THREE.BoxGeometry(2 * X, 0.12, 0.3), stone(), g, [0, 0, 1.5]); g.fence = group(g); for (let i = -6; i <= 6; i++) M(box(0.09, 0.8, 0.09, 0.01), wood(), g.fence, [i * 2, 0.4, 1.55]); M(box(2 * X, 0.08, 0.06, 0.01), wood(), g.fence, [0, 0.75, 1.55]);
  g.men = [...Array(6)].map((_, i) => person(g, [-7 + i * 2.8, 0, 3.2], {s: 1.42, ry: i, fancy: i % 2 ? (i % 4 === 1 ? 'man' : 'lady') : undefined, coat: [0x2f3440, 0x8a3f52, 0x4a5f4a][i % 3]}));
  // modern street
  g.mod = group(g); const gl = (w, h, col, s) => paint(256, 512, (c) => { c.fillStyle = col; c.fillRect(0, 0, 256, 512); for (let y = 0; y < 32; y++) for (let x = 0; x < 10; x++) { c.fillStyle = rnd(x + y * 11 + s) > 0.75 ? '#ffe9b0' : `rgba(190,225,250,${0.25 + 0.4 * rnd(x * 5 + y + s)})`; c.fillRect(x * 25.6 + 2, y * 16 + 2, 21, 11); } });
  [[-9.5, 6, 26, '#2f5674'], [-3.2, 5.6, 19, '#55626e'], [3.4, 6.4, 30, '#24445f'], [9.8, 5.4, 22, '#6b7f8c']].forEach(([x, w, h, c], i) => { M(new THREE.BoxGeometry(w, h, 4), std(0xffffff, {map: gl(w, h, c, i * 9), rough: 0.35, metal: 0.2}), g.mod, [x, 2.4 + h / 2, -2]); M(new THREE.BoxGeometry(w, 2.4, 3.8), stone(), g.mod, [x, 1.2, -2.05]); });
  M(new THREE.BoxGeometry(2 * X, 0.3, F - 1.4 + 0.02), std(0x3a3d42, {g: 'soft', k: 1.2}), g.mod, [0, 2.3, 1.4 + (F - 1.4) / 2]); M(new THREE.BoxGeometry(2 * X, 0.42, 1.6), std(0xaeb2b5, {g: 'soft', k: 1.2}), g.mod, [0, 2.3, 0.75]); M(new THREE.BoxGeometry(2 * X, 2.1, 1.6), earth(), g.mod, [0, 1.05, 0.7]); for (let i = -6; i < 7; i++) M(new THREE.BoxGeometry(1, 0.02, 0.12), std(0xf4d35e), g.mod, [i * 2, 2.462, 3.9]);
  g.cars = [0xf2b632, 0xb9442e].map((col, i) => { const c = group(g.mod, {p: [0, 2.46, i ? 5 : 3]}); M(box(3.6, 0.62, 1.4, 0.18), std(col, {rough: 0.35}), c, [0, 0.62, 0]); M(box(2, 0.55, 1.2, 0.2), std(0x22303c, {rough: 0.2}), c, [-0.1, 1.12, 0]); for (const a of [-1.1, 1.1]) for (const b of [-0.6, 0.6]) M(cyl(0.34, 0.34, 0.2, 18).rotateX(Math.PI / 2), std(0x1b1b1d), c, [a, 0.34, b]); return c; });
  g.set = ({w = 0, pipe = 0, fill = 0, mod = 0, men = 1, t = 0}) => { g.old.visible = !mod; g.mod.visible = !!mod; g.wat.visible = w > 0; g.wat.scale.y = Math.max(0.01, w); g.wat.position.y = w / 2 + 0.03 * Math.sin(t * 2); g.seg.forEach((s, i) => { const k = clamp(pipe * 14 - i); s.visible = k > 0; s.position.y = 3 * (1 - k) * (1 - k); }); const f = Math.max(0.01, fill); g.fill.visible = fill > 0; g.fill.scale.y = f; g.fill.position.y = f / 2; g.curb.visible = fill > 1; g.curb.position.y = f; g.fence.visible = fill > 1.5 && !mod; g.fence.position.y = f; g.men.forEach((m, i) => { m.visible = !!men; }); };
  g.set({}); return g;
};
/* Flat city beside the lake, stylised. */
export const citySet = (scene) => {
  const g = group(scene), X = 15, Z = 9, SH = 4; M(new THREE.BoxGeometry(X + SH, 3, 2 * Z), earth({top: 0x7f8b56}), g, [(-X + SH) / 2, -1.5, 0]); M(new THREE.BoxGeometry(X - SH, 1.4, 2 * Z), earth(), g, [(X + SH) / 2, -2.3, 0]); g.lake = M(new THREE.BoxGeometry(X - SH, 1.4, 2 * Z - 0.02), waterMat(0.88), g, [(X + SH) / 2, -0.88, 0]);
  const P = []; for (let i = -9; i < 3; i++) for (let j = -5; j <= 4; j++) { if (i % 4 === 0) continue; P.push([i * 1.45 + 0.5, j * 1.65, rnd(i * 9 + j)]); } const bd = inst(new THREE.BoxGeometry(1, 1, 1), std(0xffffff), P.length, g), rf = inst(new THREE.CylinderGeometry(0.01, 0.75, 1, 4, 1).rotateY(Math.PI / 4), std(0x5a4a44), P.length, g), C = new THREE.Color(); P.forEach(([x, z, r], i) => { const h = 0.45 + 0.7 * r; put(bd, i, x, h / 2, z, [0.9, h, 0.95]); bd.setColorAt(i, C.set(['#b98a5c', '#d9ccb0', '#a4503a', '#c3b08d', '#8d9aa0'][i % 5])); put(rf, i, x, h + 0.19, z, [0.94, 0.38, 1]); });
  g.pud = inst(cyl(1, 1, 0.03, 28), waterMat(0.95, 0x4f86a0), 26, g); g.pud.receiveShadow = true; g.pipe = M(cyl(0.22, 0.22, 17, 20).rotateZ(Math.PI / 2), std(0xc96a4a), g, [-3, -1.05, Z + 0.05]);
  g.set = ({pud = 0, pipe = 0}) => { for (let i = 0; i < 26; i++) { const k = smooth(clamp(pud * 1.8 - rnd(i))) * (0.5 + 0.8 * rnd(i + 30)); put(g.pud, i, -13.5 + 16.5 * rnd(i + 60), 0.012 + i * 0.0004, -8 + 16 * rnd(i + 90), [Math.max(0.01, k * 1.9), 1, Math.max(0.01, k * 0.95)]); } g.pipe.visible = pipe > 0; g.pipe.scale.x = Math.max(0.01, pipe); g.pipe.position.x = -11.5 + 8.5 * pipe; }; g.set({}); return g;
};
export const crowdSet = (scene) => {
  const g = group(scene); g.men = []; [6, 5, 6].forEach((n, r) => { for (let i = 0; i < n; i++) g.men.push(person(g, [(i - (n - 1) / 2) * 1.15, 0, -r * 1.35], {s: 1.5, fancy: (i + r) % 3 ? ((i + r) % 3 === 1 ? 'man' : 'lady') : undefined, coat: [0x5a6478, 0x8a3f52, 0x4a5f4a, 0x7a5a40][(i * 3 + r) % 4]})); });
  const q = std(0x26364a, {rough: 1}); g.dim = (w, k) => w.traverse((m) => { if (!m.isMesh) return; m.m0 ||= m.material; m.material = k ? q : m.m0; }); return g;
};
/* Elephants standing on jacks. 1 unit = 1 ft */
export const elephant = (parent, p) => {
  const g = group(parent, {p}), sk = std(0x8b8f95, {g: 'rock', k: 0.35}), dk = std(0x74787e, {g: 'rock', k: 0.35}), S = (r, q, s) => { const m = M(ball(r, 32, 24), sk, g, q); m.scale.set(...s); return m; };
  S(3, [0, 7.2, 0], [1.35, 1, 0.92]); S(2.3, [2.4, 7.5, 0], [1, 1.05, 0.95]); S(1.75, [5.0, 8.6, 0], [1, 1.12, 0.9]);
  for (const [x, z] of [[-2.4, 1.3], [-2.4, -1.3], [2.3, 1.3], [2.3, -1.3]]) { M(cyl(0.95, 0.8, 5.6, 20), sk, g, [x, 2.8, z]); M(cyl(0.88, 0.92, 0.35, 20), dk, g, [x, 0.18, z]); }
  g.ears = [-1, 1].map((s) => { const e = group(g, {p: [4.2, 9.1, s * 1.35]}); const q = new THREE.Shape(); q.moveTo(0, 0.6); q.quadraticCurveTo(-2.4, 1.6, -2.9, -0.8); q.quadraticCurveTo(-2.2, -3.4, -0.6, -2.6); q.quadraticCurveTo(0.2, -1.4, 0, 0.6); M(new THREE.ExtrudeGeometry(q, {depth: 0.12, bevelEnabled: true, bevelSize: 0.1, bevelThickness: 0.08, bevelSegments: 2}), dk, e); return e; });
  const tr = new THREE.CatmullRomCurve3([[6.2, 8.2, 0], [7.3, 6.6, 0], [7.4, 4.4, 0], [7.2, 2.6, 0], [8.0, 1.8, 0]].map((v) => new THREE.Vector3(...v))); for (let i = 0; i < 26; i++) { const u = i / 25, v = tr.getPoint(u); M(ball(lerp(0.8, 0.32, u), 16, 12), sk, g, [v.x, v.y, v.z]); } const iv = std(0xf2ead6, {rough: 0.5}); for (const s of [-1, 1]) { const c = new THREE.CatmullRomCurve3([[5.9, 7.7, s * 0.85], [6.9, 6.2, s * 1.1], [8.2, 6.0, s * 1.05]].map((v) => new THREE.Vector3(...v))); M(new THREE.TubeGeometry(c, 16, 0.2, 10), iv, g); M(ball(0.15, 10, 8), std(0x111111), g, [6.35, 9.1, s * 1.05]); }
  M(cyl(0.1, 0.16, 3.4, 8), dk, g, [-4.2, 6.2, 0], [0, 0, -0.18]); return g;
};
export const elephantSet = (scene) => {
  const g = group(scene), J = 17; g.e = [-2, -1, 0, 1, 2].map((i) => { const u = group(g, {p: [i * J, 0, 0]}); M(lathe([[0, 0], [2.3, 0], [2.3, 0.5], [1.4, 1.3], [1.0, 3.2], [1.35, 3.4], [1.35, 3.9], [0, 3.9]], 36), iron(), u); M(cyl(0.6, 0.6, 3, 20), steel(), u, [0, 4.5, 0]); for (let k = 0; k < 7; k++) M(new THREE.TorusGeometry(0.63, 0.1, 6, 24).rotateX(Math.PI / 2 + 0.08), steel(), u, [0, 4.05 + k * 0.3, 0]); M(box(9, 0.7, 5, 0.1), wood(), u, [0, 6.2, 0]); u.a = elephant(u, [0, 6.55, 0]); return u; }); return g;
};
/* Hotel with front steps. 1 unit = 10 ft */
export const hotelSet = (scene) => {
  const g = group(scene); M(new THREE.BoxGeometry(26, 1.4, 18), earth({top: 0x8f7a5a}), g, [0, -0.7, -1]); g.pitw = M(new THREE.BoxGeometry(14.2, 0.95, 0.1), wood(), g, [0, 0.2, 0.02]);
  g.up = group(g); building(g.up, 0, 14, 6, 3, {d: 6, hotel: true}); { const t = paint(1024, 128, (c) => { c.fillStyle = '#2c3a30'; c.fillRect(0, 0, 1024, 128); c.strokeStyle = '#d9b45a'; c.lineWidth = 8; c.strokeRect(8, 8, 1008, 112); c.fillStyle = '#f0d79a'; c.font = '800 92px BC'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('TREMONT HOUSE', 512, 70); }); M(new THREE.BoxGeometry(4.8, 0.6, 0.12), [...Array(4).fill(std(0x2c3a30)), std(0xffffff, {map: t}), std(0x2c3a30)], g.up, [0, 1.42, 0.12]); }
  const st = stone(), N = 7; g.st = [...Array(N)].map(() => M(new THREE.BoxGeometry(1.5, 1, 1), st, g)); g.rail = [-1, 1].map(() => M(cyl(0.03, 0.03, 1, 8), iron(), g));
  g.man = person(g, [1.15, 0, 2.5], {s: 0.6, fancy: 'man', ry: Math.PI * 0.85}); g.others = crowdIn(g, 6, (i) => [-5 + i * 2.1 + (i > 2 ? 1.5 : 0), 0, 1.6 + 2.2 * rnd(i + 3)]);
  g.set = (h) => { g.up.position.y = 0.15 + h; const T = 0.17 + h, run = 1.35; g.st.forEach((m, i) => { const y = T * (i + 1) / N, d = run / N; m.scale.set(1, y, d); m.position.set(0, y / 2, run - (i + 0.5) * d); }); g.rail.forEach((m, i) => { const len = Math.hypot(run, T); m.scale.y = len; m.position.set((i ? 1 : -1) * 0.72, T / 2 + 0.36, run / 2); m.rotation.x = -Math.atan2(run, T); }); g.pitw.position.y = (0.15 + h) / 2; g.pitw.scale.y = (0.15 + h) / 0.95; }; g.set(0); return g;
};
/* Wooden house on rollers. 1 unit = 5 ft */
export const cottage = (parent, i = 0) => {
  const g = group(parent), c = [0xd8cfb8, 0x9fb3b8, 0xc9a878, 0xb8c0a0, 0xc98f7a][i % 5], tex = paint(512, 512, (q) => { q.fillStyle = '#' + new THREE.Color(c).getHexString(); q.fillRect(0, 0, 512, 512); q.fillStyle = 'rgba(40,25,15,.22)'; for (let y = 0; y < 512; y += 18) q.fillRect(0, y, 512, 3); const win = (x, y) => { q.fillStyle = '#f3ecdb'; q.fillRect(x - 8, y - 8, 86, 116); q.fillStyle = '#ffd98a'; q.fillRect(x, y, 70, 100); q.fillStyle = '#f3ecdb'; q.fillRect(x + 32, y, 6, 100); q.fillRect(x, y + 47, 70, 6); }; win(50, 60); win(221, 60); win(392, 60); win(50, 300); win(392, 300); q.fillStyle = '#f3ecdb'; q.fillRect(205, 290, 102, 222); q.fillStyle = '#5b3422'; q.fillRect(215, 300, 82, 212); });
  const f = std(0xffffff, {map: tex}), s = std(c, {g: 'soft', k: 1.5}); M(new THREE.BoxGeometry(5, 4, 4), [s, s, s, s, f, s], g, [0, 2, 0]); const r = new THREE.Shape(); r.moveTo(-2.35, 0); r.lineTo(0, 1.7); r.lineTo(2.35, 0); r.closePath(); M(new THREE.ExtrudeGeometry(r, {depth: 5.4, bevelEnabled: false}).rotateY(Math.PI / 2), std(0x5a4a44, {g: 'soft', k: 1.5}), g, [-2.7, 4, 0]); M(box(0.6, 1.6, 0.6, 0.02), std(0x9a5a43, {g: 'soft'}), g, [1.4, 5.4, -0.6]); M(box(5.6, 0.3, 0.35, 0.02), wood(), g, [0, -0.1, 1.6]); M(box(5.6, 0.3, 0.35, 0.02), wood(), g, [0, -0.1, -1.6]); return g;
};
export const rollSet = (scene) => {
  const g = group(scene); M(new THREE.BoxGeometry(90, 2, 26), earth({top: 0x8f7a5a}), g, [0, -1, -4]); const bk = group(g, {p: [0, 0, -9], s: 2}); let x = -20; for (let i = 0; i < 14; i++) { const w = 2.4 + rnd(i) * 0.9; building(bk, x + w / 2, w, 3 + (i % 2), i, {d: 3}); x += w; }
  g.h = [...Array(9)].map((_, i) => cottage(g, i)); g.logs = inst(cyl(0.24, 0.24, 4.6, 14).rotateX(Math.PI / 2), std(0x8a6038, {g: 'soft'}), 90, g); g.men = [0, 1, 2, 3].map((i) => worker(g, [0, 0, 0], {s: 1.12, ry: Math.PI / 2})); g.lady = person(g, [0, 0, 0], {s: 1.0, fancy: 'lady'}); g.lady.children.forEach((m) => { if (m.position.y < 0.5 && m.position.y > 0.1) m.visible = false; }); g.rope = [-1, 1].map(() => M(cyl(0.05, 0.05, 1, 6), std(0xd9bd84), g));
  /** place(n houses, x of the first, spacing, t) */
  g.place = (n, x0, gap, z = 0) => { let k = 0; g.h.forEach((h, i) => { h.visible = i < n; h.position.set(x0 - i * gap, 0.73, z); if (i < n) for (let j = 0; j < 10; j++) { const X = Math.floor((x0 - i * gap - 3) / 0.75) * 0.75 + j * 0.75 - ((x0 / 2) % 0.375); put(g.logs, k++, X, 0.24, z, 1, 0, 0, -x0 / 0.24); } }); g.logs.count = k; }; return g;
};
