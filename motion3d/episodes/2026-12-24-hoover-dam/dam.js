// Black Canyon and Hoover Dam at 1 unit = 100 ft. River runs along z (upstream = -z). y=0 is foundation rock.
import {THREE, group, rnd, clamp, lerp, smooth, paint, box, cyl} from '/motion3d/lib/core.js';
import {std, M, inst, put, fbm, rockGeo, BLUE} from './kit.js';
export const TOP = 7.26, RIVER = 1.39, LAKE = 6.75;
export const hw = (y) => 1.5 + 4.3 * Math.pow(Math.max(y, 0) / 8.2, 1.33);
const mid = (z) => 0.5 * Math.sin(z * 0.6 + 1) * smooth(clamp((Math.abs(z - 2.6) - 5.2) / 3));
export const ground = (x, z) => {
  const a = Math.abs(x - mid(z)); let y = a < 1.5 ? 0 : 8.2 * Math.pow(Math.min(1, (a - 1.5) / 4.3), 0.75);
  const wall = clamp((a - 1.4) / 0.8), rim = clamp((a - 5.3) / 1.5);
  y += wall * (fbm(x * 0.9, z * 0.9, 3) * 0.75 + fbm(x * 2.6 + 9, z * 2.6, 5) * 0.28) * (1 - rim * 0.5) + rim * fbm(x * 0.35, z * 0.35, 8) * 1.4;
  return Math.max(0, y);
};
export const zu = (y) => -0.25 * (1 - y / TOP), thick = (y) => 0.45 + 6.15 * Math.pow(clamp(1 - y / TOP), 1.3);
export const face = (x, y, down) => zu(y) + 0.12 * x * x + (down ? thick(y) - (0.1 * (1 - y / TOP)) * x * x : 0);
export const ROCK = {g: 'rock', k: 0.42, strata: 0.75, top: 0xb99a72};
export const rockMat = () => std(0x9a6c50, ROCK);

/** Canyon block from z0 to z1 with cut faces. */
export const canyon = (scene, {z0 = -9, z1 = 9, X = 9, base = -2.4} = {}) => {
  const g = group(scene), mat = rockMat(), nx = 230, nz = Math.round((z1 - z0) * 12), geo = new THREE.PlaneGeometry(2 * X, z1 - z0, nx, nz); geo.rotateX(-Math.PI / 2); geo.translate(0, 0, (z0 + z1) / 2);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) p.setY(i, ground(p.getX(i), p.getZ(i))); geo.computeVertexNormals(); M(geo, mat, g);
  const cut = std(0x7d5a47, {g: 'rock', k: 0.3, strata: 0.9, side: THREE.DoubleSide});
  const wall = (f, n, place) => { const s = new THREE.Shape(); s.moveTo(-n, base); for (let i = 0; i <= 200; i++) { const u = -n + 2 * n * i / 200; s.lineTo(u, f(u)); } s.lineTo(n, base); s.closePath(); const m = M(new THREE.ShapeGeometry(s), cut, g); place(m); return m; };
  const c = (z0 + z1) / 2, h = (z1 - z0) / 2;
  g.front = wall((x) => ground(x, z1), X, (m) => { m.position.z = z1; }); wall((x) => ground(x, z0), X, (m) => { m.position.z = z0; });
  wall((z) => ground(X, z + c), h, (m) => { m.rotation.y = -Math.PI / 2; m.position.set(X, 0, c); }); wall((z) => ground(-X, z + c), h, (m) => { m.rotation.y = -Math.PI / 2; m.position.set(-X, 0, c); });
  /** Flat fill (gravel, water) between za and zb whose front is flush with the cut at zb. */
  g.fill = (y, za, zb, m, parent = g) => { const e = m.transparent ? 0.03 : 0.012;
    const q = group(parent), n = 60, W = 7; const top = new THREE.PlaneGeometry(2 * W, zb - za, 1, 1); top.rotateX(-Math.PI / 2); top.translate(0, y, (za + zb) / 2); M(top, m, q);
    for (const z of [za, zb]) { const s = new THREE.Shape(); let on = false; for (let i = -n; i <= n; i++) { const x = W * i / n; if (ground(x, z) < y) { on ? s.lineTo(x, y) : s.moveTo(x, y); on = true; } } for (let i = n; i >= -n; i--) { const x = W * i / n; if (ground(x, z) < y) s.lineTo(x, Math.max(ground(x, z), 0)); } if (on) M(new THREE.ShapeGeometry(s), m, q, [0, 0, z + (z === zb ? e : -e)]); }
    return q;
  };
  return g;
};
export const waterMat = (o = 0.86) => std(0x2a7097, {g: 'rock', k: 0.55, rough: 0.22, metal: 0.1, opacity: o, dw: true, side: THREE.DoubleSide});
export const gravelMat = () => std(0x8d7a5e, {g: 'rock', k: 2.2, side: THREE.DoubleSide});
export const lake = (parent, y = LAKE, z0 = -9) => {
  const g = group(parent), nx = 40, geo = new THREE.PlaneGeometry(13, 1, nx, 1); geo.rotateX(-Math.PI / 2); const p = geo.attributes.position;
  for (let i = 0; i < p.count; i++) { const x = p.getX(i); p.setXYZ(i, x, y, p.getZ(i) < 0 ? z0 : 0.12 * x * x + 0.1); } geo.computeVertexNormals(); M(geo, waterMat(0.93), g);
  const s = new THREE.Shape(); s.moveTo(-6.4, 0); s.lineTo(-6.4, y); s.lineTo(6.4, y); s.lineTo(6.4, 0); M(new THREE.ShapeGeometry(s), waterMat(0.93), g, [0, 0, z0 + 0.03]); return g;
};
const conTex = () => paint(1024, 1024, (c) => {
  c.fillStyle = '#d8cfbd'; c.fillRect(0, 0, 1024, 1024);
  for (let i = 0; i < 26; i++) for (let j = 0; j < 36; j++) { const v = Math.floor(200 + 24 * rnd(i * 31 + j * 7)); c.fillStyle = `rgba(${v},${v - 8},${v - 24},.55)`; c.fillRect(i * 40, j * 28.5, 39, 27.5); }
  for (let i = 0; i < 90; i++) { const x = rnd(i) * 1024, h = 150 + 500 * rnd(i + 200); const g = c.createLinearGradient(0, 0, 0, h); g.addColorStop(0, 'rgba(70,55,40,.22)'); g.addColorStop(1, 'rgba(70,55,40,0)'); c.fillStyle = g; c.fillRect(x, rnd(i + 50) * 500, 5 + 14 * rnd(i + 90), h); }
});
let CT; export const concrete = (o = {}) => { const m = std(0xffffff, {rough: 0.86, side: THREE.DoubleSide, map: (CT ||= conTex()), ...o}); m.emissive = new THREE.Color(0xff5a14); m.emissiveIntensity = 0; return m; };
/** Finished dam. extras: towers, road, powerhouse. */
export const dam = (scene, {extras = true, embed = 0.4} = {}) => {
  const g = group(scene), mat = concrete(), N = 60, H = 44; g.mat = mat;
  for (const d of [0, 1]) {
    const pos = [], uv = [], ix = []; for (let j = 0; j <= H; j++) for (let i = 0; i <= N; i++) { const y = TOP * j / H, x = (i / N * 2 - 1) * (hw(y) + embed); pos.push(x, y, face(x, y, d)); uv.push(x / 13 + 0.5, y / TOP); }
    for (let j = 0; j < H; j++) for (let i = 0; i < N; i++) { const a = j * (N + 1) + i, b = a + 1, c = a + N + 1, e = c + 1; d ? ix.push(a, b, c, b, e, c) : ix.push(a, c, b, b, c, e); }
    const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2)); q.setIndex(ix); q.computeVertexNormals(); M(q, mat, g);
  }
  const X = hw(TOP) + embed, strip = (za, zb, y, m, h = 0) => { const pos = [], ix = []; for (let i = 0; i <= N; i++) { const x = (i / N * 2 - 1) * X, z = 0.12 * x * x; pos.push(x, y, z + za, x, y + h, z + zb); } for (let i = 0; i < N; i++) { const a = i * 2; ix.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); } const q = new THREE.BufferGeometry(); q.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); q.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2).fill(0.3), 2)); q.setIndex(ix); q.computeVertexNormals(); return M(q, m, g); };
  strip(0, 0.45, TOP, extras ? std(0x4a4a4e, {side: THREE.DoubleSide}) : mat);
  if (extras) {
    const c2 = concrete(); g.mat2 = c2; for (const z of [0.01, 0.44]) strip(z, z, TOP, c2, 0.09); strip(0.225, 0.235, TOP + 0.004, std(0xf5d36a, {side: THREE.DoubleSide, glow: 0.3}));
    for (const x of [-3.5, -1.5, 1.5, 3.5]) { const z = 0.12 * x * x - 0.75; M(cyl(0.3, 0.34, 7.4, 14), c2, g, [x, 4.2, z]); M(cyl(0.2, 0.3, 0.28, 14), c2, g, [x, 8.04, z]); M(cyl(0.33, 0.33, 0.08, 14), std(0x6b5a48), g, [x, 7.9, z]); M(box(0.12, 0.07, 0.75, 0.01), c2, g, [x, TOP + 0.02, z + 0.4]); }
    for (const x of [-0.55, 0.55]) M(box(0.24, 0.5, 0.24, 0.02), c2, g, [x, TOP + 0.2, 0.52]);
    const ph = group(g), win = std(0xffd98a, {glow: 0.7}); for (const s of [-1, 1]) { M(box(0.75, 1.0, 3.4, 0.03), c2, ph, [s * 1.95, 1.6, 7.1]); for (let i = 0; i < 7; i++) M(box(0.02, 0.5, 0.2, 0.005), win, ph, [s * 1.57, 1.72, 5.6 + i * 0.44]); } M(box(3.3, 0.9, 0.7, 0.03), c2, ph, [0, 1.55, 5.75]); for (let i = 0; i < 6; i++) M(box(0.25, 0.45, 0.02, 0.005), win, ph, [-1.1 + i * 0.44, 1.7, 6.11]); g.ph = ph;
  }
  g.heat = (k) => { for (const m of [mat, g.mat2]) if (m) { m.emissive.setRGB(1, 0.16, 0.015); m.emissiveIntensity = k * 0.62; m.color.setRGB(0.9, 0.9 - 0.62 * k, 0.88 - 0.8 * k); } };
  return g;
};
/** The dam as a stack of columns; .grow(0..1). */
export const blocks = (scene) => {
  const sx = 0.52, sz = 0.52, sy = 0.33, L = []; const nl = Math.floor(TOP / sy);
  for (let j = 0; j < nl; j++) { const y = (j + 0.5) * sy; for (let i = -13; i <= 13; i++) for (let k = -2; k < 18; k++) { const x = i * sx, z = k * sz + 0.12 * x * x * (1 - 0.6 * (1 - y / TOP)); if (Math.abs(x) > hw(y) + 0.25 || z < face(x, y, 0) - 0.1 || z > face(x, y, 1) - 0.05) continue; const lead = [0, 2.2, 1, 3][((i + 40) % 2) * 2 + ((k + 40) % 2)]; L.push([j + 3.2 - lead + rnd(i * 7 + k * 13) * 0.9, x, y, z, i, k]); } }
  L.sort((a, b) => a[0] - b[0]); const mat = std(0xffffff, {g: 'soft', k: 1.2, rough: 0.9}), m = inst(box(sx - 0.03, sy - 0.012, sz - 0.03, 0.015), mat, L.length, scene), c = new THREE.Color();
  L.forEach(([, x, y, z, i, k], n) => { put(m, n, x, y, z); const v = 0.44 + 0.13 * rnd(i * 5 + k * 3 + Math.round(y * 9)); m.setColorAt(n, c.setRGB(v * 1.04, v, v * 0.9)); }); m.mat = mat;
  const span = L[L.length - 1][0]; m.grow = (p) => { const h = p * span; let a = 0, b = L.length; while (a < b) { const q = (a + b) >> 1; L[q][0] < h ? a = q + 1 : b = q; } m.count = a; m.visible = a > 0; return Math.min(TOP, h * sy); }; return m;
};
/** Rock dam across the river at z; .grow(0..1). */
export const rockfill = (scene, z, n = 420, h = 2.5) => {
  const m = inst(rockGeo(4), std(0x86705a, {g: 'rock', k: 1.5}), n, scene), P = []; for (let i = 0; i < n; i++) { const y = Math.pow(i / n, 1.25) * h, w = hw(y) + 0.2, d = (h - y) * 0.95 + 0.25; P.push([(rnd(i) * 2 - 1) * w + mid(z), y, z + (rnd(i + 900) * 2 - 1) * d, 0.16 + 0.16 * rnd(i + 77), rnd(i + 5) * 6]); }
  m.grow = (p) => { const f = p * (n + 30); m.count = Math.min(n, Math.ceil(f)); m.visible = m.count > 0 && p > 0; for (let i = 0; i < m.count; i++) { const k = clamp((f - i) / 30), q = P[i]; put(m, i, q[0], q[1] + (1 - k * k) * 5, q[2], q[3], q[4], q[4] * 2 + (1 - k) * 4); } }; return m;
};
export const tunnelPaths = [[-1, 0], [-1, 1], [1, 0], [1, 1]].map(([s, o]) => new THREE.CatmullRomCurve3([[1.9, -7.9 + o * 0.9], [3.1 + o * 0.9, -6.2], [3.7 + o * 1.15, -2.5], [3.7 + o * 1.15, 3], [3.1 + o * 0.9, 6.6], [1.9, 8.6 - o * 0.7]].map(([x, z]) => new THREE.Vector3(s * x, 1.45, z))));
/** Four tunnels seen through the rock; .grow(k), .flow(t). */
export const tunnels = (scene) => {
  const g = group(scene), tex = paint(64, 8, (c) => { c.fillStyle = '#2f8fd0'; c.fillRect(0, 0, 64, 8); c.fillStyle = '#bfeaff'; c.fillRect(0, 0, 20, 8); }, [16, 1]);
  const a = new THREE.MeshBasicMaterial({color: 0xffa02a, depthTest: false, transparent: true, opacity: 0.95}), b = new THREE.MeshBasicMaterial({map: tex, depthTest: false, transparent: true, opacity: 0.95});
  const T = tunnelPaths.map((c) => { const m = new THREE.Mesh(new THREE.TubeGeometry(c, 90, 0.27, 12), a); m.renderOrder = 5; g.add(m); return m; });
  g.grow = (k) => T.forEach((m, i) => { m.material = a; const n = m.geometry.index.count; m.geometry.setDrawRange(0, Math.floor(clamp(k * 1.3 - i * 0.1) * n / 6) * 6); });
  g.flow = (t) => { tex.offset.x = -t * 1.5; T.forEach((m) => { m.material = b; m.geometry.setDrawRange(0, Infinity); }); }; return g;
};
