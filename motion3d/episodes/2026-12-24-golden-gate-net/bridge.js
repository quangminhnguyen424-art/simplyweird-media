// Golden Gate at 1 unit = 100 ft. x runs along the bridge (south = -x), water surface y = 0.
import {THREE, group, rnd, clamp, lerp, smooth, paint, box, cyl} from '/motion3d/lib/core.js';
import {std, M, inst, put, fbm, rockGeo} from './kit.js';
export const TX = 21, TOP = 7.46, DECK = 2.45, HZ = 0.45, END = 32.25, RED = 0xc8402a;
export const steelRed = () => std(RED, {rough: 0.55, metal: 0.1});
export const conc = () => std(0xc4baa8, {g: 'soft', k: 0.9});
/** Main cable height at x. */
export const cy = (x) => { const a = Math.abs(x); if (a <= TX) return TOP - 4.7 * (1 - (a / TX) ** 2); const u = (a - TX) / (END - TX); return lerp(TOP, DECK + 0.1, u) - 0.55 * 4 * u * (1 - u) * 0.5; };
export const ground = (x, z) => {
  const s = -32 + 1.1 * fbm(z * 0.18, 2, 5), n = 21.6 + 1.6 * fbm(z * 0.2, 5, 8); let y;
  if (x < s) y = 0.12 + 2.3 * smooth(clamp((s - x) / 9)); else if (x > n) y = 0.15 + 5.4 * smooth(clamp((x - n) / 15)) * (0.65 + 0.35 * Math.cos(z * 0.16)); else { const d = Math.min((x - s) / 12, (n - x) / 5.5); y = -3.3 * smooth(clamp(d)) ; if (x < -14) y = Math.max(y, lerp(0, -1.15, smooth(clamp((x - s) / 5)))) ; }
  return y + fbm(x * 0.5, z * 0.5, 3) * (y > 0.1 ? 0.55 * clamp(Math.abs(y)) + 0.1 : 0.22) + (y > 0.1 ? fbm(x * 1.6, z * 1.6, 9) * 0.18 : 0);
};
const waterTex = () => paint(512, 512, (c) => { c.fillStyle = '#2b7296'; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 1500; i++) { const x = rnd(i) * 512, y = rnd(i + 3000) * 512, w = 8 + 30 * rnd(i + 700); c.strokeStyle = rnd(i + 5) > 0.55 ? 'rgba(170,220,240,.20)' : 'rgba(10,50,85,.22)'; c.lineWidth = 1.5; for (const [a, b] of [[0, 0], [512, 0], [-512, 0]]) { c.beginPath(); c.moveTo(x + a, y + b); c.quadraticCurveTo(x + a + w / 2, y + b - 4, x + a + w, y + b); c.stroke(); } } }, [1, 1]);
export const water = (w, d, o = {}) => { const t = waterTex(); t.repeat.set(w / (o.k || 9), d / (o.k || 9)); const m = std(0xffffff, {map: t, rough: 0.28, metal: 0.1, opacity: o.op ?? 0.9, dw: true}); return {m, t, geo: new THREE.PlaneGeometry(w, d).rotateX(-Math.PI / 2)}; };
export const cloudTex = () => paint(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.8)'); r.addColorStop(0.5, 'rgba(255,255,255,.36)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 128, 128); });
export const fog = (parent, n, color = 0xdfe9f2) => { const m = inst(new THREE.PlaneGeometry(1, 1), new THREE.MeshBasicMaterial({color, map: cloudTex(), transparent: true, depthWrite: false}), n, parent); m.castShadow = m.receiveShadow = false; m.renderOrder = 9; return m; };

/** Strait: seabed, shores, water. */
export const strait = (scene, X = 46, Z = 13, base = -4.4) => {
  const g = group(scene), geo = new THREE.PlaneGeometry(2 * X, 2 * Z, 300, 90).rotateX(-Math.PI / 2), p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, ground(p.getX(i), p.getZ(i))); geo.computeVertexNormals();
  M(geo, std(0x8f7352, {g: 'rock', k: 0.5, strata: 0.3, top: 0x7f8b56}), g); const cut = std(0x7d5a47, {g: 'rock', k: 0.35, strata: 0.9, side: THREE.DoubleSide});
  const wall = (f, n, pl) => { const s = new THREE.Shape(); s.moveTo(-n, base); for (let i = 0; i <= 260; i++) { const u = -n + 2 * n * i / 260; s.lineTo(u, f(u)); } s.lineTo(n, base); s.closePath(); pl(M(new THREE.ShapeGeometry(s), cut, g)); };
  wall((x) => ground(x, Z), X, (m) => m.position.z = Z); wall((x) => ground(x, -Z), X, (m) => m.position.z = -Z); wall((z) => ground(X, -z), Z, (m) => { m.rotation.y = Math.PI / 2; m.position.x = X; }); wall((z) => ground(-X, -z), Z, (m) => { m.rotation.y = Math.PI / 2; m.position.x = -X; });
  const w = water(2 * X - 0.1, 2 * Z - 0.02); g.water = M(w.geo, w.m, g); g.wt = w.t; const f = new THREE.Shape(); let on = false; for (let i = 0; i <= 260; i++) { const x = -X + 2 * X * i / 260; if (ground(x, Z) < 0) { on ? f.lineTo(x, 0) : f.moveTo(x, 0); on = true; } } for (let i = 260; i >= 0; i--) { const x = -X + 2 * X * i / 260; if (ground(x, Z) < 0) f.lineTo(x, ground(x, Z)); }
  M(new THREE.ShapeGeometry(f), std(0x2a7097, {opacity: 0.88, rough: 0.3, dw: true}), g, [0, 0, Z + 0.02]); return g;
};
/** One tower; .grow(k) stacks it, crane platform rides on top. */
export const tower = (parent, x) => {
  const g = group(parent, {p: [x, 0, 0]}), red = steelRed(), L = [], add = (geo, y, p, r) => { const m = M(geo, red, g, p, r); L.push([y, m]); };
  const step = [[0.44, 0.40, 0.6], [2.6, 0.35, 0.54], [4.25, 0.31, 0.48], [5.5, 0.27, 0.42], [6.55, 0.23, 0.36]], dim = (y) => step.filter((q) => q[0] <= y + 0.01).pop();
  const N = 24, h = (TOP - 0.44) / N; for (let i = 0; i < N; i++) { const y = 0.44 + i * h, d = dim(y); for (const s of [-1, 1]) { add(box(d[2], h + 0.004, d[1], 0.012), y, [0, y + h / 2, s * HZ * 1.12]); add(box(d[2] * 0.55, h + 0.004, d[1] + 0.05, 0.008), y, [0, y + h / 2, s * HZ * 1.12]); } }
  for (const [y, q] of [[4.15, 0.36], [5.4, 0.32], [6.45, 0.28], [7.28, 0.3]]) { add(box(0.36, q, 1.0, 0.02), y - 0.1, [0, y, 0]); add(box(0.42, q * 0.4, 0.98, 0.01), y - 0.1, [0, y, 0]); for (const s of [-1, 1]) add(box(0.3, 0.12, 0.12, 0.02), y - 0.1, [0, y - q / 2 - 0.05, s * 0.3]); }
  for (const y0 of [0.5, 1.38]) for (const s of [-1, 1]) add(box(0.16, 1.22, 0.1, 0.01), y0 + 0.3, [0, y0 + 0.44, 0], [s * 0.82, 0, 0]); add(box(0.24, 0.14, 1, 0.02), 1.3, [0, 1.36, 0]);
  g.pier = M(box(1.5, 0.95, 2.6, 0.25), conc(), g, [0, 0.0, 0]); g.saddles = [-1, 1].map((s) => M(box(0.34, 0.16, 0.2, 0.04), std(0x6d747c, {rough: 0.4, metal: 0.4}), g, [0, TOP + 0.06, s * HZ]));
  const c = g.crane = group(g), dk = std(0xf0b429, {rough: 0.6}); M(box(0.75, 0.07, 0.62, 0.01), std(0x34302a), c); c.booms = [-1, 1].map((s) => { const b = group(c, {p: [s * 0.24, 0.05, 0]}); M(cyl(0.025, 0.025, 0.75, 8), dk, b, [0, 0.37, 0]); const k = group(b, {p: [0, 0.1, 0]}); M(cyl(0.02, 0.028, 1.15, 8), dk, k, [0, 0.57, 0]); const l = M(cyl(0.006, 0.006, 1, 5), std(0x222222), b); const ld = M(box(0.3, 0.26, 0.24, 0.01), red, b); b.k = k; b.l = l; b.ld = ld; return b; });
  g.grow = (k, t = 0) => { const y = lerp(0.44, TOP, clamp(k)); L.forEach(([a, m]) => { m.visible = k > 0 && a < y - 0.01 || k >= 1; }); g.saddles.forEach((m) => { m.visible = k >= 1; }); c.visible = k > 0.02 && k < 1; c.position.y = y + 0.05; c.booms.forEach((b, i) => { const s = i ? 1 : -1; b.rotation.y = (s < 0 ? Math.PI : 0) + 0.35 * Math.sin(t * 0.9 + i); b.k.rotation.z = -0.95; const u = (t * 0.6 + i * 0.5) % 1, ln = lerp(Math.min(y, 3.2), 0.35, smooth(u)); b.l.position.set(0.95, 0.75 - ln / 2, 0); b.l.scale.y = ln; b.ld.position.set(0.95, 0.75 - ln, 0); }); };
  g.grow(1); return g;
};
/** Cables, suspenders, deck, net. */
export const span = (parent) => {
  const g = group(parent), red = steelRed();
  class C extends THREE.Curve { constructor(z) { super(); this.z = z; } getPoint(u, v = new THREE.Vector3()) { const x = lerp(-END - 3, END + 3, u), a = Math.abs(x); return v.set(x, a > END ? lerp(DECK + 0.1, 1.5, (a - END) / 3) : cy(x), this.z); } }
  g.cables = [-HZ, HZ].map((z) => M(new THREE.TubeGeometry(new C(z), 320, 0.05, 10), red, g)); g.curves = [new C(-HZ), new C(HZ)];
  g.cable = (k) => g.cables.forEach((m) => { const n = m.geometry.index.count; m.visible = k > 0; m.geometry.setDrawRange(0, Math.floor(clamp(k) * n / 60) * 60); });
  const S = []; for (let i = -64; i <= 64; i++) { const x = i * 0.5; if (Math.abs(Math.abs(x) - TX) < 0.4) continue; S.push(x); } const d2 = (x) => Math.abs(Math.abs(x) - TX); S.sort((a, b) => d2(a) - d2(b)); g.ropes = inst(cyl(0.013, 0.013, 1, 6), red, S.length * 2, g); S.forEach((x, i) => [-1, 1].forEach((s, j) => { const h = Math.max(0.05, cy(x) - DECK); put(g.ropes, i * 2 + j, x, DECK + h / 2, s * HZ, [1, h, 1]); }));
  const D = []; for (let i = -66; i < 66; i++) D.push(i * 0.5 + 0.25); D.sort((a, b) => d2(a) - d2(b)); const n = D.length; g.D = D;
  g.slab = inst(new THREE.BoxGeometry(0.5, 0.03, 0.9), std(0x55585c), n, g); g.curb = inst(new THREE.BoxGeometry(0.5, 0.06, 0.04), red, n * 2, g); g.chord = inst(new THREE.BoxGeometry(0.5, 0.035, 0.035), red, n * 4, g); g.vert = inst(new THREE.BoxGeometry(0.03, 0.25, 0.03), red, n * 2, g); g.diag = inst(new THREE.BoxGeometry(0.03, 0.34, 0.025), red, n * 4, g); g.beam = inst(new THREE.BoxGeometry(0.035, 0.05, 0.9), red, n, g);
  D.forEach((x, i) => { put(g.slab, i, x, DECK, 0); put(g.beam, i, x - 0.25, DECK - 0.22, 0); [-1, 1].forEach((s, j) => { put(g.curb, i * 2 + j, x, DECK + 0.03, s * 0.44); put(g.chord, i * 4 + j, x, DECK - 0.03, s * 0.45); put(g.chord, i * 4 + 2 + j, x, DECK - 0.27, s * 0.45); put(g.vert, i * 2 + j, x - 0.25, DECK - 0.15, s * 0.45); put(g.diag, i * 4 + j * 2, x - 0.125, DECK - 0.15, s * 0.45, 1, 0, 0, 0.78); put(g.diag, i * 4 + j * 2 + 1, x + 0.125, DECK - 0.15, s * 0.45, 1, 0, 0, -0.78); }); });
  const nt = paint(64, 64, (c) => { c.strokeStyle = '#ffe9b8'; c.lineWidth = 7; for (let i = 0; i <= 4; i++) { c.beginPath(); c.moveTo(i * 16, 0); c.lineTo(i * 16, 64); c.moveTo(0, i * 16); c.lineTo(64, i * 16); c.stroke(); } }); const nm = new THREE.MeshBasicMaterial({map: nt, transparent: true, side: THREE.DoubleSide, depthWrite: false}); g.net = inst(new THREE.PlaneGeometry(0.5, 1.25).rotateX(-Math.PI / 2), nm, n, g); g.net.castShadow = false; D.forEach((x, i) => put(g.net, i, x, DECK - 0.42, 0));
  const V = [g.slab, 1, g.curb, 2, g.chord, 4, g.vert, 2, g.diag, 4, g.beam, 1];
  g.deck = (k) => { const c = Math.round(clamp(k) * n); for (let i = 0; i < V.length; i += 2) { V[i].count = c * V[i + 1]; V[i].visible = c > 0; } g.ropes.count = Math.round(clamp(k) * S.length) * 2; g.ropes.visible = c > 0; }; g.netk = (k) => { g.net.count = Math.round(clamp(k) * n); g.net.visible = k > 0.001; };
  const ap = group(g), cn = conc(); for (const s of [-1, 1]) { for (let i = 0; i < 4; i++) { const x = s * (END + 0.9 + i * 1.9), y = Math.max(-0.2, ground(x, 0)); if (y < DECK - 0.4) for (const z of [-0.36, 0.36]) M(box(0.16, DECK - 0.1 - y, 0.16, 0.01), red, ap, [x, (DECK - 0.1 + y) / 2, z]); } M(box(8, 0.12, 0.92, 0.02), std(0x55585c), ap, [s * (END + 4.6), DECK - 0.03, 0]); M(box(8, 0.12, 1.0, 0.02), red, ap, [s * (END + 4.6), DECK - 0.09, 0]); for (const z of [-0.5, 0.5]) M(box(0.8, 3.2, 0.42, 0.04), cn, ap, [s * END, 1.45, z]); } g.ap = ap;
  g.cable(1); g.deck(1); g.netk(0); return g;
};
/** Timber trestle from the south shore to the tower; .grow(k), .wreck(k, from, to) */
export const trestle = (parent) => {
  const g = group(parent), wood = std(0x9b7146, {rough: 0.9}), n = 42, X = (i) => -32.4 + i * 0.262, posts = inst(cyl(0.03, 0.03, 1.9, 7), wood, n * 2, g), top = inst(new THREE.BoxGeometry(0.255, 0.05, 0.42), wood, n, g), br = inst(new THREE.BoxGeometry(0.03, 0.6, 0.03), wood, n * 2, g), rail = inst(new THREE.BoxGeometry(0.262, 0.02, 0.02), std(0x6b4a2a), n * 2, g);
  g.set = ({k = 1, a = 1e9, b = -1e9, w = 0} = {}) => { const c = Math.round(clamp(k) * n); for (const [m, q] of [[posts, 2], [top, 1], [br, 2], [rail, 2]]) { m.count = c * q; m.visible = c > 0; } for (let i = 0; i < c; i++) { const hit = X(i) > a && X(i) < b, u = hit ? w : 0, dy = -0.2 * u - 1.0 * u * u * rnd(i + 3), dz = -u * (0.5 + 1.1 * rnd(i)), rz = u * (rnd(i + 8) - 0.5) * 3, rx = u * (rnd(i + 5) - 0.5) * 3; put(top, i, X(i), 0.4 + dy * 0.6, 0.75 + dz, 1, rx, 0, rz); [-1, 1].forEach((s, j) => { put(posts, i * 2 + j, X(i), -0.55 + dy, 0.75 + s * 0.17 + dz, 1, rx * 0.6, 0, rz * 0.5); put(br, i * 2 + j, X(i), 0.1 + dy, 0.75 + dz, 1, s * 0.55 + rx, 0, rz); put(rail, i * 2 + j, X(i), 0.47 + dy * 0.6, 0.75 + s * 0.19 + dz, 1, rx, 0, rz); }); } }; g.set(); return g;
};
export const ship = (parent) => {
  const g = group(parent), hull = new THREE.Shape(); hull.moveTo(-1.9, 0.42); hull.quadraticCurveTo(-1.85, 0, -1.5, -0.12); hull.lineTo(1.6, -0.12); hull.lineTo(2.05, 0.5); hull.lineTo(1.4, 0.38); hull.lineTo(-1.2, 0.36); hull.closePath(); const q = new THREE.ExtrudeGeometry(hull, {depth: 0.5, bevelEnabled: true, bevelSize: 0.05, bevelThickness: 0.09, bevelSegments: 3}); M(q, std(0x2c3238, {rough: 0.6}), g, [0, 0, -0.25]); M(box(3.2, 0.1, 0.66, 0.02), std(0x8c2f24), g, [0, 0.0, 0]).scale.set(1.02, 1, 1.02); const wh = std(0xe9e3d3); M(box(0.75, 0.38, 0.46, 0.02), wh, g, [-0.35, 0.6, 0]); M(box(0.5, 0.2, 0.4, 0.02), wh, g, [-0.3, 0.88, 0]); M(cyl(0.1, 0.11, 0.55, 18), std(0xd08a2a), g, [-0.55, 1.1, 0]); for (const x of [-1.3, 0.75]) { M(cyl(0.02, 0.025, 1.2, 8), wh, g, [x, 0.95, 0]); } for (let i = 0; i < 6; i++) M(box(0.05, 0.07, 0.02, 0.005), std(0xffdf90, {glow: 0.9}), g, [-0.62 + i * 0.11, 0.66, 0.235]); return g;
};
