// Close-up sets. 1 unit = 10 ft unless noted.
import {THREE, group, rnd, clamp, lerp, smooth, paint, box, cyl, ball, tube, ease, poly, extrude} from '/motion3d/lib/core.js';
import {std, M, inst, put, fbm, rockGeo, worker, BLUE} from './kit.js';
const steel = () => std(0x9aa3ad, {rough: 0.45, metal: 0.5}), wood = () => std(0x8a6238), con = () => std(0xbdb3a2, {g: 'soft', k: 0.6});
export const smoke = (parent, n, color = 0xb7a890) => { const tx = paint(128, 128, (c) => { const r = c.createRadialGradient(64, 64, 4, 64, 64, 64); r.addColorStop(0, 'rgba(255,255,255,.75)'); r.addColorStop(0.5, 'rgba(255,255,255,.38)'); r.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = r; c.fillRect(0, 0, 128, 128); }); const m = inst(new THREE.PlaneGeometry(2.6, 2.6), new THREE.MeshBasicMaterial({color, map: tx, transparent: true, depthWrite: false}), n, parent); m.castShadow = false; return m; };

/* rough 56 ft bore: radius 2.8, face at z=-9 */
export const tunnelSet = (scene) => {
  const g = group(scene), geo = new THREE.CylinderGeometry(2.8, 2.8, 24, 72, 90, true); geo.rotateX(Math.PI / 2); geo.translate(0, 0, 3);
  const p = geo.attributes.position; for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(y, x), k = 1 + 0.09 * fbm(Math.cos(a) * 3 + 5, z * 0.9 + Math.sin(a) * 3, 2); p.setXYZ(i, x * k, y * k, z); } geo.computeVertexNormals();
  const rock = std(0x8a6450, {g: 'rock', k: 0.5, side: THREE.DoubleSide}); M(geo, rock, g);
  const fg = new THREE.CircleGeometry(3, 60); { const q = new THREE.PlaneGeometry(6.4, 6.4, 70, 70), r = q.attributes.position; for (let i = 0; i < r.count; i++) r.setZ(i, 0.35 * fbm(r.getX(i) * 1.1, r.getY(i) * 1.1, 6)); q.computeVertexNormals(); g.face = M(q, rock, g, [0, 0, -8.8]); }
  M(new THREE.PlaneGeometry(5.6, 24).rotateX(-Math.PI / 2), std(0x6e5847, {g: 'rock', k: 0.9}), g, [0, -1.95, 3]);
  const lamp = std(0xffd890, {glow: 1.6}); for (let i = 0; i < 6; i++) for (const s of [-1, 1]) M(ball(0.07, 10, 8), lamp, g, [s * 2.25, 1.15, -7 + i * 2.6]);
  const L = [[0, 1.2, -4], [0, 1.4, 2]].map(([x, y, z]) => { const l = new THREE.PointLight(0xffc98a, 26, 14, 1.6); l.position.set(x, y, z); g.add(l); return l; }); g.lamps = L;
  // drill jumbo
  const j = group(g, {p: [0, -1.95, -4.6]}), red = std(0x8c2f24, {rough: 0.6}), dk = std(0x23211f), S = steel();
  M(box(1.0, 0.18, 3.0, 0.03), dk, j, [0, 0.42, 0.3]); M(box(0.92, 0.72, 0.8, 0.08), red, j, [0, 0.86, 1.55]); M(box(0.7, 0.4, 0.7, 0.06), red, j, [0, 0.72, 2.2]); M(box(0.8, 0.28, 0.03, 0.01), std(0x9fc4d8, {rough: 0.2}), j, [0, 1.02, 1.14]);
  for (const x of [-0.5, 0.5]) for (const z of [-0.75, -0.25, 1.9]) M(cyl(0.26, 0.26, 0.18, 20), dk, j, [x, 0.26, z], [0, 0, Math.PI / 2]);
  for (let f = 0; f < 4; f++) M(box(3.3, 0.06, 1.5, 0.01), wood(), j, [0, 0.62 + f * 0.92, -0.75]);
  for (const x of [-1.6, 0, 1.6]) for (const z of [-1.45, -0.05]) M(cyl(0.035, 0.035, 3.0, 8), S, j, [x, 1.95, z]);
  j.drills = []; for (let f = 0; f < 3; f++) for (let r = 0; r < 2; r++) for (let i = 0; i < 5; i++) { const d = group(j, {p: [-1.44 + i * 0.72, 0.9 + f * 0.92 + r * 0.38, -1.5]}); M(cyl(0.075, 0.075, 0.55, 12).rotateX(Math.PI / 2), std(0xd9a52b, {rough: 0.5}), d, [0, 0, 0.1]); M(cyl(0.022, 0.022, 2.4, 8).rotateX(Math.PI / 2), S, d, [0, 0, -1.2]); j.drills.push(d); }
  for (let f = 0; f < 3; f++) for (const x of [-1.1, 0.35, 1.2]) worker(j, [x, 0.65 + f * 0.92, -0.75], {ry: Math.PI}).pose(1.4, 1.4); g.jumbo = j;
  g.rocks = inst(rockGeo(2), rock, 130, g); g.smoke = smoke(g, 40); g.smoke.visible = g.rocks.visible = false;
  g.drill = (t) => { L[0].intensity = 26; j.drills.forEach((d, i) => { d.position.z = -1.5 + 0.09 * Math.sin(t * 38 + i * 2.1); }); };
  g.blast = (k, t) => { const on = k > 0; g.rocks.visible = g.smoke.visible = on; if (!on) return; L[0].intensity = 26 + 700 * Math.exp(-k * 9); for (let i = 0; i < 130; i++) { const a = rnd(i) * 6.3, r = Math.sqrt(rnd(i + 40)) * 2.3, v = 3 + 7 * rnd(i + 80), x = Math.cos(a) * r, y0 = Math.sin(a) * r, y = Math.max(-1.85, y0 + 3 * k * rnd(i + 9) - 7 * k * k); put(g.rocks, i, x * (1 + k * 0.3), y, -8.6 + v * (1 - Math.exp(-k * 2.2)), 0.1 + 0.22 * rnd(i + 3), k * 5 * rnd(i), k * 6 * rnd(i + 1)); } for (let i = 0; i < 40; i++) put(g.smoke, i, (rnd(i) - 0.5) * 4, (rnd(i + 60) - 0.5) * 3.6, -8.4 + (3 + 6 * rnd(i + 20)) * (1 - Math.exp(-k * 1.6)), (0.4 + 0.9 * rnd(i + 5)) * Math.min(1.4, k * 2.4) * Math.max(0, 1 - k * 0.32)); }; return g;
};
/* 56 ft ring with a five-story building in it */
export const ringSet = (scene) => {
  const g = group(scene), s = new THREE.Shape(); s.moveTo(-4.4, -4.4); s.lineTo(4.4, -4.4); s.lineTo(4.4, 4.4); s.lineTo(-4.4, 4.4); s.closePath(); const h = new THREE.Path(); for (let i = 0; i <= 90; i++) { const a = -i / 90 * Math.PI * 2, r = 2.8 * (1 + 0.012 * fbm(Math.cos(a) * 4 + 7, Math.sin(a) * 4, 3)); i ? h.lineTo(Math.cos(a) * r, Math.sin(a) * r) : h.moveTo(Math.cos(a) * r, Math.sin(a) * r); } s.holes.push(h);
  M(extrude(s, 5, 0), std(0x8a6450, {g: 'rock', k: 0.3, strata: 0.6}), g, [0, 0, -5]);
  const b = group(g, {p: [0, -2.25, -1.6]}), brick = std(0xa8553d, {g: 'soft', k: 1.4}), trim = std(0xe3d7bf), win = std(0xffdf9a, {glow: 0.55}); M(box(3.0, 4.5, 2.2, 0.03), brick, b, [0, 2.25, 0]); M(box(3.16, 0.14, 2.34, 0.02), trim, b, [0, 4.5, 0]);
  for (let f = 0; f < 5; f++) { M(box(3.06, 0.05, 2.26, 0.01), trim, b, [0, f * 0.9 + 0.02, 0]); for (let i = 0; i < 5; i++) if (f || i !== 2) { M(box(0.36, 0.54, 0.04, 0.01), trim, b, [-1.16 + i * 0.58, f * 0.9 + 0.5, 1.1]); M(box(0.28, 0.46, 0.05, 0.01), win, b, [-1.16 + i * 0.58, f * 0.9 + 0.5, 1.11]); } } M(box(0.42, 0.7, 0.06, 0.02), std(0x4a2f22), b, [0, 0.36, 1.11]);
  M(box(5, 0.5, 4.9, 0.02), std(0x6e5847, {g: 'rock', k: 0.8}), g, [0, -2.5, -2.45]); worker(g, [2.0, -2.25, -0.5]); worker(g, [-1.95, -2.25, -0.4]); g.b = b; return g;
};
/* cliff with rope men */
export const cliffSet = (scene) => {
  const g = group(scene), q = new THREE.PlaneGeometry(26, 40, 150, 230), p = q.attributes.position; const dz = (x, y) => 1.5 * fbm(x * 0.32, y * 0.22, 4) + 0.45 * fbm(x * 1.2, y * 0.9, 7) + y * -0.06 - 0.3 * Math.abs(fbm(x * 0.8 + 3, y * 0.35, 11)) + 0.12 * fbm(x * 3.1, y * 2.6, 13);
  for (let i = 0; i < p.count; i++) p.setZ(i, dz(p.getX(i), p.getY(i))); q.computeVertexNormals(); M(q, std(0x9a6c50, {g: 'rock', k: 0.8, strata: 0.5}), g);
  const rope = std(0xe2cd9a); g.men = [[-1.9, 1.4], [0.7, -0.6], [2.5, 2.6], [-0.7, 4.3], [-3.2, -2.6], [2.2, -4.0]].map(([x, y], i) => { const piv = group(g, {p: [x, y + 14, dz(x, y) + 0.75]}); M(cyl(0.022, 0.022, 14.0, 6), rope, piv, [0, -7, 0]); const w = worker(piv, [0, -14.6, 0], {s: 0.85, ry: Math.PI}); w.pose(2.0, 1.6, 0.5); const jh = group(w, {p: [0, 0.62, 0.3], r: [-0.3, 0, 0]}); M(cyl(0.05, 0.05, 0.4, 10).rotateX(Math.PI / 2), std(0x55606b, {rough: 0.4, metal: 0.4}), jh); M(cyl(0.018, 0.018, 0.4, 6).rotateX(Math.PI / 2), steel(), jh, [0, 0, 0.36]); piv.w = w; piv.jh = jh; return piv; });
  g.rocks = inst(rockGeo(9), std(0x8a5e45, {g: 'rock', k: 1}), 60, g);
  g.run = (t) => { g.men.forEach((m, i) => { m.rotation.z = 0.045 * Math.sin(t * 1.3 + i * 1.9); m.rotation.x = -0.02 * Math.abs(Math.sin(t * 0.9 + i)); m.jh.position.z = 0.3 + 0.025 * Math.sin(t * 45 + i); }); for (let i = 0; i < 60; i++) { const c = 2.1, k = ((t + rnd(i) * c) % c), a = i % 6, m = g.men[a]; put(g.rocks, i, m.position.x + (rnd(i + 4) - 0.5) * 0.8 + 0.4 * k * (rnd(i + 7) - 0.5), m.position.y - 14.1 - 5.2 * k * k, m.position.z + 0.1 + 0.5 * k, 0.05 + 0.13 * rnd(i + 2), k * 5, k * 4 + i); } }; return g;
};
/* hat dipped in tar; 1 unit = about 1 ft */
export const hatSet = (scene) => {
  const g = group(scene); M(box(9, 0.3, 5, 0.03), wood(), g, [0, -0.15, 0]); for (let i = -4; i <= 4; i++) M(box(0.03, 0.02, 5, 0.005), std(0x4d3520), g, [i, 0.005, 0]);
  const b = group(g, {p: [0, 0, 0]}); M(new THREE.CylinderGeometry(1.15, 1.0, 1.5, 40, 1, true), std(0x6f7a80, {rough: 0.4, metal: 0.5, side: THREE.DoubleSide}), b, [0, 0.75, 0]); for (const y of [0.35, 1.15]) M(new THREE.TorusGeometry(1.1, 0.04, 8, 48).rotateX(Math.PI / 2), steel(), b, [0, y, 0]); M(new THREE.CircleGeometry(1.1, 48).rotateX(-Math.PI / 2), std(0x0c0a0a, {rough: 0.12}), b, [0, 1.2, 0]);
  const h = group(g), m = std(0xb79a68, {g: 'soft', k: 2}); h.m = m; M(new THREE.SphereGeometry(0.62, 40, 20, 0, 7, 0, Math.PI / 2), m, h).scale.set(1, 0.95, 1.12); M(cyl(0.95, 0.98, 0.05, 48), m, h, [0, 0.01, 0]).scale.z = 1.08; M(new THREE.TorusGeometry(0.625, 0.03, 8, 48).rotateX(Math.PI / 2), std(0x5a4024), h, [0, 0.08, 0]).scale.z = 1.12; g.hat = h; g.barrel = b;
  g.rock = M(rockGeo(3), std(0x9a6c50, {g: 'rock', k: 1}), g); g.rock.scale.setScalar(0.42); g.rock.visible = false;
  g.head = group(g); M(ball(0.56, 30, 22), std(0xc58f6a), g.head, [0, -0.28, 0]).scale.set(0.95, 1.12, 1); for (const s of [-1, 1]) { M(ball(0.075, 14, 10), std(0x1c1512, {rough: 0.3}), g.head, [s * 0.2, -0.2, 0.5]); M(box(0.2, 0.035, 0.05, 0.01), std(0x3b2618), g.head, [s * 0.2, -0.06, 0.54]); M(ball(0.12, 14, 10), std(0xc58f6a), g.head, [s * 0.55, -0.28, 0]); } M(ball(0.095, 14, 10), std(0xb97f5c), g.head, [0, -0.33, 0.56]); M(box(0.24, 0.04, 0.05, 0.015), std(0x7a4334), g.head, [0, -0.56, 0.47]); M(new THREE.CapsuleGeometry(0.62, 0.8, 6, 24), std(0x9fb0bd), g.head, [0, -1.7, 0]).scale.z = 0.7; g.head.visible = false; return g;
};
/* giant block heating from the inside; k = 0..1 heat, c = cracks */
export const heatSet = (scene) => {
  const g = group(scene), glow = paint(256, 256, (c) => { const r = c.createRadialGradient(128, 128, 5, 128, 128, 170); r.addColorStop(0, '#fff2b0'); r.addColorStop(0.3, '#ff9a2a'); r.addColorStop(0.7, '#b8260a'); r.addColorStop(1, '#200400'); c.fillStyle = r; c.fillRect(0, 0, 256, 256); });
  const m = std(0xc9bfae, {g: 'soft', k: 0.5}); m.emissive = new THREE.Color(0xffffff); m.emissiveMap = glow; const b = new THREE.BoxGeometry(5.4, 5.4, 5.4); M(b, m, g, [0, 2.7, 0]);
  const seg = []; const walk = (x, y, a, n, s) => { for (let i = 0; i < n; i++) { const L = 0.32, nx = x + Math.cos(a) * L, ny = y + Math.sin(a) * L; if (Math.abs(nx) > 2.7 || ny < 0 || ny > 5.4) return; seg.push([x, y, nx, ny, i]); x = nx; y = ny; a += (rnd(seg.length * 3 + s) - 0.5) * 1.3; if (rnd(seg.length + s * 9) > 0.8) walk(x, y, a + (rnd(seg.length) > 0.5 ? 1 : -1), 6, s + 1); } }; walk(0.2, 2.9, 1.2, 14, 1); walk(0.2, 2.9, 3.4, 14, 2); walk(0.2, 2.9, 5.3, 14, 3); walk(0.2, 2.9, 0.1, 14, 4); walk(0.2, 2.9, 2.3, 14, 6);
  const cm = std(0x160c08), cr = [0, Math.PI / 2].map((ry) => { const q = group(g, {r: [0, ry, 0]}), im = inst(new THREE.BoxGeometry(1, 1, 0.03), cm, seg.length, q); return im; });
  g.run = (k, c) => { m.emissiveIntensity = 0.95 * k; m.color.setRGB(0.55 - 0.3 * k, 0.51 - 0.4 * k, 0.45 - 0.4 * k); cr.forEach((im) => { seg.forEach(([x, y, u, v, i], n) => { const w = clamp(c * 16 - i) * (0.12 - i * 0.004); put(im, n, (x + u) / 2, (y + v) / 2, 2.71, w > 0 ? [Math.hypot(u - x, v - y) * 1.15, w, 1] : 0.0001, 0, 0, Math.atan2(v - y, u - x)); }); }); }; return g;
};
/* 3 x 3 columns: grow, pipes, gaps, grout. Column pitch 2.6 */
export const colSet = (scene) => {
  const g = group(scene), P = 2.6, H = 0.5, N = 14, cols = [], hot = new THREE.Color(0xe07a3a), cold = new THREE.Color(0xb9b0a0), C = new THREE.Color();
  for (let i = -1; i <= 1; i++) for (let k = -1; k <= 1; k++) { const c = group(g, {p: [i * P, 0, k * P]}); c.i = i; c.k = k; c.L = []; for (let n = 0; n < N; n++) { const m = std(0xbdb3a2, {g: 'soft', k: 0.6}), l = group(c, {p: [0, n * H, 0]}); M(box(P - 0.3, H - 0.02, P - 0.3, 0.02), m, l, [0, H / 2, 0]); for (let q = -2; q <= 2; q++) { M(box(0.2, H - 0.02, 0.15, 0.01), m, l, [q * 0.44, H / 2, P / 2 - 0.12]); M(box(0.15, H - 0.02, 0.2, 0.01), m, l, [P / 2 - 0.12, H / 2, q * 0.44]); } l.m = m; c.L.push(l); } cols.push(c); }
  const pts = []; for (let r = 0; r < 6; r++) { const z = -0.95 + r * 0.38; (r % 2 ? [1, -1] : [-1, 1]).forEach((s) => pts.push([s * 0.95, 0, z])); } const cv = new THREE.CurvePath(); for (let i = 1; i < pts.length; i++) cv.add(new THREE.LineCurve3(new THREE.Vector3(...pts[i - 1]), new THREE.Vector3(...pts[i])));
  const pg = new THREE.TubeGeometry(cv, 220, 0.05, 10), tex = paint(64, 8, (c) => { c.fillStyle = '#1f84d6'; c.fillRect(0, 0, 64, 8); c.fillStyle = '#d6f3ff'; c.fillRect(0, 0, 18, 8); }, [26, 1]), stl = steel(), wat = new THREE.MeshBasicMaterial({map: tex});
  g.pipes = cols.map((c) => { const m = M(pg, stl, c); return m; });
  const gm = std(0xf0e6cf, {glow: 0.12}); g.grout = []; for (const s of [-0.5, 0.5]) { const a = M(new THREE.BoxGeometry(0.34, 1, P * 3 - 0.35), gm, g, [s * P, 0, 0]), b = M(new THREE.BoxGeometry(P * 3 - 0.35, 1, 0.34), gm, g, [0, 0, s * P]); g.grout.push(a, b); }
  M(box(9, 0.6, 9, 0.02), std(0x7d5a47, {g: 'rock', k: 0.5}), g, [0, -0.32, 0]);
  /** h(c) layers per column, heat(c,n) 0..1, gap 0..1, grout 0..1, water on */
  g.set = ({h = () => 6, heat = () => 0, gap = 0, grout = 0, pipes = 0, t = 0, top = 6}) => {
    tex.offset.x = -t * 1.2; cols.forEach((c, i) => { const n = h(c); c.L.forEach((l, j) => { const k = clamp(n - j); l.visible = k > 0.01; l.scale.y = Math.max(k, 0.01); l.m.color.copy(C.copy(cold).lerp(hot, heat(c, j))); l.m.emissive.setRGB(1, 0.28, 0.05); l.m.emissiveIntensity = heat(c, j) * 0.45; }); const s = 1.11 - 0.11 * gap; c.scale.set(s, 1, s); const p = g.pipes[i]; p.visible = pipes > 0; p.geometry.setDrawRange(0, Math.floor(clamp(pipes) * pg.index.count / 6) * 6); p.position.y = Math.floor(n) * H + 0.06; p.material = pipes > 1 ? wat : stl; });
    g.grout.forEach((m) => { m.visible = grout > 0.01; m.scale.y = Math.max(0.01, grout * top * H + 0.015); m.position.y = m.scale.y / 2; }); }; g.set({}); return g;
};
/* one block being filled by a bucket. 1 unit = 10 ft, block 5 x 5 */
export const pourSet = (scene) => {
  const g = group(scene), form = wood(); M(box(5, 1, 5, 0.02), con(), g, [0, -0.5, 0]); for (const s of [-1, 1]) { M(box(5.3, 1.0, 0.1, 0.01), form, g, [0, 0.35, s * 2.55]).visible = s < 0; M(box(0.1, 1.0, 5.2, 0.01), form, g, [s * 2.55, 0.35, 0]); } M(box(5.3, 0.55, 0.1, 0.01), form, g, [0, -0.1, 2.55]);
  g.wet = M(box(4.98, 0.2, 4.98, 0.02), std(0x8f8a80, {g: 'soft', k: 1.5, rough: 0.6}), g, [0, 0, 0]); g.men = [[-1.6, -0.6], [1.5, 0.5], [-0.9, 1.4], [1.0, -1.4], [-1.9, 0.6]].map(([x, z], i) => { const w = worker(g, [x, 0.1, z], {s: 0.6, ry: Math.atan2(-x, -z)}); M(cyl(0.02, 0.02, 0.9, 6), wood(), w, [0, 0.45, 0.32]); return w; });
  const b = g.bucket = group(g); M(cyl(0.55, 0.5, 0.9, 28), std(0x6c7680, {rough: 0.45, metal: 0.5}), b, [0, 0.45, 0]); M(new THREE.TorusGeometry(0.55, 0.04, 8, 36).rotateX(Math.PI / 2), std(0xd9a52b), b, [0, 0.9, 0]); M(cyl(0.025, 0.025, 14, 6), std(0x222222), b, [0, 8.2, 0]); for (const s of [-1, 1]) { const q = M(cyl(0.02, 0.02, 0.62, 6), std(0x222222), b, [s * 0.27, 1.13, 0]); q.rotation.z = s * 0.9; }
  g.blob = M(ball(1, 28, 16), g.wet.material, g); g.stream = inst(rockGeo(6), g.wet.material, 60, g);
  g.run = (k, t) => { const y = lerp(4.2, 1.5, smooth(clamp(k * 3))) + 2.6 * smooth(clamp((k - 0.8) * 4)); b.position.set(0, y, 0); const f = clamp((k - 0.34) * 3.2); g.stream.visible = f > 0 && f < 1; for (let i = 0; i < 60; i++) { const q = (t * 2.2 + rnd(i)) % 1; put(g.stream, i, (rnd(i + 3) - 0.5) * 0.7, y - q * (y - 0.1), (rnd(i + 8) - 0.5) * 0.7, 0.1 + 0.08 * rnd(i)); } const s = Math.sin(clamp(f) * Math.PI * 0.5) * (1 - 0.75 * smooth(clamp((k - 0.66) * 3.4))); g.blob.visible = f > 0; g.blob.scale.set(0.3 + 1.5 * f, 0.02 + 0.7 * s, 0.3 + 1.5 * f); g.wet.position.y = 0.32 * f; g.men.forEach((m, i) => { m.position.y = 0.1 + 0.32 * f; m.pose(1.1 + 0.3 * Math.sin(t * 9 + i), 1.1 + 0.3 * Math.sin(t * 9 + i), 0.25 * Math.sin(t * 9 + i)); }); }; return g;
};
/* slice through the dam, 1 unit = 100 ft, upstream = -x */
export const profileSet = (scene) => {
  const g = group(scene), D = 1.6, pts = [[0, 0]], T = (y) => 0.45 + 6.15 * Math.pow(1 - y / 7.26, 1.45); for (let i = 0; i <= 40; i++) pts.push([T(7.26 * i / 40), 7.26 * i / 40]); const P = pts; P.push([0, 7.26]);
  g.dam = M(extrude(poly(P), D, 0), std(0xcfc5b3, {g: 'soft', k: 0.7, side: THREE.DoubleSide}), g, [0, 0, -D]); g.T = T; const ln = std(0x9c9282); for (let j = 1; j < 14; j++) M(box(T(j * 0.52), 0.012, 0.012, 0.002), ln, g, [T(j * 0.52) / 2, j * 0.52, 0.006]);
  for (let i = 1; i < 12; i++) { const x = i * 0.52; let h = 0; while (h < 7.2 && T(h) > x) h += 0.05; M(box(0.012, h, 0.012, 0.002), ln, g, [x, h / 2, 0.006]); }
  M(box(16, 1.6, D + 2.2, 0.02), std(0x7d5a47, {g: 'rock', k: 0.3, strata: 0.7}), g, [1.5, -0.82, -D / 2 + 1.1]); M(new THREE.BoxGeometry(5.5, 6.75, D - 0.02), std(0x2f86bb, {opacity: 0.82, rough: 0.15, dw: true}), g, [-2.76, 3.375, -D / 2]); M(new THREE.BoxGeometry(2.8, 0.7, D - 0.02), std(0x2f86bb, {opacity: 0.82, rough: 0.15, dw: true}), g, [8.0, 0.35, -D / 2]);
  const turf = paint(600, 320, (c) => { for (let i = 0; i < 10; i++) { c.fillStyle = i % 2 ? '#2f8f46' : '#3ba455'; c.fillRect(i * 60, 0, 60, 320); } c.strokeStyle = '#fff'; c.lineWidth = 5; c.strokeRect(3, 3, 594, 314); for (let i = 1; i < 10; i++) { c.beginPath(); c.moveTo(i * 60, 0); c.lineTo(i * 60, 320); c.stroke(); } }); g.fields = [0, 1].map((i) => { const f = group(g, {p: [1.5 + i * 3.0, 0.03, 1.0]}); M(box(2.98, 0.08, 1.6, 0.01), std(0xffffff, {map: turf}), f); return f; }); return g;
};
/* 60-story tower, 1 unit = 100 ft */
export const tower = (parent, p) => { const g = group(parent, {p}), tex = paint(256, 1024, (c) => { c.fillStyle = '#6f87a0'; c.fillRect(0, 0, 256, 1024); for (let f = 0; f < 60; f++) for (let i = 0; i < 12; i++) { c.fillStyle = rnd(f * 13 + i) > 0.55 ? '#ffe0a0' : '#2b3f57'; c.fillRect(i * 21.3 + 4, f * 17.07 + 4, 14, 10); } }); M(box(1.5, 7.26, 1.5, 0.02), std(0xffffff, {map: tex, rough: 0.5}), g, [0, 3.63, 0]); return g; };
