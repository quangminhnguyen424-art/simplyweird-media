// "If you build an excavator, don't forget the swivel": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, ringGeo, flat, toon, arrow, spinArrow, paint, tube} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {worker} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {makeDigger, ram, YEL, YEL2, DARK, STEEL, IRON, DIRT, HY} from './digger.js';
import {site, studio, plane, dumpTruck, boot, phone, flag, spade, gear, cone} from './sets.js';
import {part2} from './scene2.js';

export const build = (st, words) => {
  const PI = Math.PI, V3 = (x, y, z) => new THREE.Vector3(x, y, z), sky = ['#3fa4ee', '#dff5ff'];
  /* ---------- places ---------- */
  const job = st.scene(...sky, {horizon: 0.55, area: 13}); site(job, {pit: [-5.6, 0]});
  const rock = st.scene('#58b0e8', '#e6f4fb', {horizon: 0.55, area: 13}); site(rock, {cols: [0xa9afbd, 0x9aa1b1, 0xb9bfcc], fence: false, pile: false, hill: [0x8d93a8, 0x9aa1b1], trees: false, cones: [[5, 3]]});
  const mud = st.scene('#6aa9d8', '#e9f1f5', {horizon: 0.55, area: 13}); site(mud, {cols: [0x7a5233, 0x6b4529, 0x8a6040], pileCol: 0x6b4529, cones: [[5.5, 3.4]]});
  const yard = st.scene(...sky, {horizon: 0.55, area: 14}); site(yard, {pit: [-5.6, 0], pilePos: [11, 0, -7], cones: [[6.5, 3.2], [-9.5, 3.6]]});
  const labA = studio(st, '#c9772b', '#ffc46b', 0xe08f3c), labB = studio(st, '#1f6f8b', '#4fb3bf', 0x2f8a9c), labC = studio(st, '#5a4fa8', '#8f7be0', 0x6a5fc0), labD = studio(st, '#23796b', '#63c7a6', 0x36947f), labE = studio(st, '#8a3560', '#e07a8f', 0xb04f72), labF = studio(st, '#2b4f9e', '#6fa0ea', 0x3f6cc0);
  const k = makeDigger(job), tip0 = () => k.at(k.shovel, 4.9, 0);
  const put = (scene, x = 0, y = 0, z = 0) => { if (k.root.parent !== scene) scene.add(k.root); k.root.position.set(x, y, z); st.sunAt(scene, x - 1.5, 1, z); };
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const F = makeFilm(st, words, {z0: 1, reset: () => { ex.forEach((o) => (o.visible = false)); }});
  const {O, L, shot, fx, label, badge, duration} = F;
  const end = (s) => { st.draw(s); st.vignette(); };
  const keys = (u, K) => { if (u <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (u <= K[i][0]) { const q = smooth((u - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[i].slice(1).map((v, j) => lerp(K[i - 1][j + 1], v, q)); } return K[K.length - 1].slice(1); };
  const DIG = [[0, 0.5, -0.7, -1.3, 0], [0.3, 0.02, -0.95, -1.5, 0], [0.62, 0.1, -1.55, -3.0, 1], [1, 0.62, -1.45, -3.2, 1]];
  const dig = (u, K = DIG) => { const [A, B, C, l] = keys(u, K); k.arm(A, B, C); k.load(l); };
  const mark = (ok, x, y, k0, t, r = 70) => O.mark(ok, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.2));
  const idle = (t) => { k.house.position.y = HY + 0.012 * Math.sin(t * 38); };
  const blobs = (scene, n, col, r = 0.16) => [...Array(n)].map((_, i) => keep(mesh(ball(r * (0.7 + rnd(i) * 0.6), 10, 8), Array.isArray(col) ? col[i % col.length] : col, {parent: scene, line: 3, shadow: false})));
  /** Fountain of chunks from point a; v = [vx, vy, vz], spread, cycle seconds. */
  const spray = (list, a, t, on, v = [2, 4, 0], sp = 1.2, cyc = 0.9) => list.forEach((m, i) => { const u = (((t / cyc + rnd(i * 7)) % 1) + 1) % 1 * cyc, born = t - u; m.visible = on(born); m.position.set(a.x + (v[0] + (rnd(i) - 0.5) * sp) * u, a.y + (v[1] + (rnd(i + 3) - 0.5) * sp) * u - 6 * u * u, a.z + (v[2] + (rnd(i + 5) - 0.5) * sp) * u); if (m.position.y < 0.02) m.visible = false; });

  /* ---------- cast ---------- */
  const you = keep(worker(job)), gs = spade(you.userData.armR); gs.position.set(0, -0.5, 0.1);
  const stand = (scene, x, z, ry = 0, s = 1) => { if (you.parent !== scene) scene.add(you); you.visible = true; you.position.set(x, 0, z); you.rotation.set(0, ry, 0); you.scale.setScalar(s); const u = you.userData; u.top.position.y = 0.6; u.top.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.armL.rotation.set(0, 0, -0.12); u.armR.rotation.set(0, 0, 0.12); gs.visible = false; return u; };
  const dirtC = [DIRT, 0x7f4f2c, 0xb9793f], chunks = {job: blobs(job, 26, dirtC), mud: blobs(mud, 30, [0x5b3a22, 0x6b4529, 0x4a2f1c], 0.2), rock: blobs(rock, 18, [0xffe08a, 0xfff3c4, 0xffb347], 0.07), yard: blobs(yard, 26, dirtC)};

  /* 0. hook: a giant shovel lands on a tractor */
  const hookCam = [{p: [-12, 7, 29], q: [-1.6, 2.6, 0], fov: 33}, {p: [-10, 5.6, 27.5], q: [-1.6, 2.4, 0], fov: 32}];
  const hook = (t) => { k.parts(0); put(job); const h = L(0, 'shovel') - 0.15, d = drop(t, h - 0.45, 0.45); k.arm(-0.36 + 0.9 * d); k.shovel.position.y = 9 * d; const q = squash(t, h, 0.1); k.house.scale.set(1 + q * 0.3, 1 - q, 1 + q * 0.3); k.bolts.forEach((b, i) => { const s = clamp(spring(t, L(0, 'tractor') - 0.2 + i * 0.09, 3, 9), 0, 1.3); b.visible = s > 0.02; b.scale.setScalar(Math.max(0.01, s)); b.rotation.y = (1 - Math.min(1, s)) * 9; }); const u = stand(job, -3.2, 3.6, -0.5); const j = Math.max(0, Math.sin((t - h) * 9)) * Math.exp(-3 * Math.max(0, t - h)) * (t > h ? 0.5 : 0); you.position.y = j; u.head.rotation.x = t < h ? -0.5 : -0.1; u.armL.rotation.z = -0.12 - 2.4 * (j > 0.02 ? 1 : 0); u.armR.rotation.z = 0.12 + 2.4 * (j > 0.02 ? 1 : 0); };
  shot('hook', 0, (t) => {
    hook(t); const h = L(0, 'shovel') - 0.15; st.move(...hookCam, smooth(prog(t, 0, L(0, 'and'))), 0.07 * Math.exp(-5 * Math.max(0, t - h)) * (t > h ? 1 : 0), t); end(job);
    O.text('IF YOU BUILD AN', 540, 250, 78); O.text('EXCAVATOR', 540, 370, 150, {scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2), color: '#FFD23F'}); badge("don't forget the swivel", 540, 492, 66, 0.9, t);
  });
  fx(L(0, 'shovel') - 0.6, 'whoosh', 0.5); fx(L(0, 'shovel') - 0.15, 'clang', 0.9); for (let i = 0; i < 4; i++) fx(L(0, 'tractor') - 0.2 + i * 0.09, 'ratchet', 0.5);
  shot('hero', L(0, 'and') - 0.05, (t, a) => { hook(t); const d = (t - a) * 1.2; k.root.position.x = -d; k.crawl(d); st.sunAt(job, -d - 1.5, 1, 0); k.house.position.y = HY + 0.03 * Math.abs(noise(t * 7)); st.move({p: [-12 - d, 2.2, 13], q: [-2.6 - d, 1.9, 0], fov: 34}, {p: [-11 - d, 2.6, 15], q: [-2.4 - d, 1.9, 0], fov: 34}, prog(t, a, 2)); end(job); });
  fx(L(0, 'and'), 'engine', 0.6); fx(L(0, 'excavator'), 'horn', 0.35);

  /* 1. a shovel that can't move can't dig */
  shot('stuck', L(1) - 0.06, (t, a) => {
    k.parts(0); put(job); const u = t - a, jab = Math.max(0, Math.sin(u * 5.2)) ** 2, x = -0.55 * jab; k.root.position.x = x; k.crawl(-x); k.arm(-0.36); k.house.rotation.z = 0; k.tilt.rotation.z = 0.02 * jab; const hit = jab > 0.9; const p = tip0(); spray(chunks.job.slice(0, 8), p, t, () => true, [-1.5, 2.2, 0.4], 1.6, 0.6);
    st.move({p: [-7, 2.4, 15], q: [-3.6, 1.2, 0], fov: 34}, {p: [-7.6, 2.0, 12.5], q: [-4.2, 1.0, 0], fov: 34}, smooth(prog(t, a, 2.2)), hit ? 0.03 : 0, t); end(job); mark(false, 540, 420, L(1, 'dig') - 0.1, t, 90);
  });
  for (let i = 0; i < 3; i++) fx(L(1) + 0.3 + i * 0.6, 'clank', 0.6); fx(L(1, 'dig') - 0.1, 'buzz', 0.5);
  shot('muscle', L(1, 'it') - 0.05, (t, a) => {
    k.parts(0); put(job); const u = stand(job, -3.1, 1.1, PI, 1.25); const w = 0.5 + 0.5 * Math.sin((t - a) * 16); u.armL.rotation.set(0, 0, -2.75); u.armR.rotation.set(0, 0, 2.75); you.position.y = 0.02 * w; u.top.rotation.z = 0.04 * Math.sin((t - a) * 31); k.arm(-0.36 - 0.006 * w);
    st.move({p: [-5.4, 2.5, 9.5], q: [-3.1, 1.6, 0.6], fov: 34}, {p: [-4.6, 2.3, 8.2], q: [-3.1, 1.6, 0.6], fov: 34}, smooth(prog(t, a, 1.6)), 0.012, t); end(job); badge('NEEDS MUSCLE', 540, 420, 118, L(1, 'muscle') - 0.1, t);
  });
  fx(L(1, 'it'), 'strain', 0.7); fx(L(1, 'muscle'), 'pop', 0.5);

  /* 2. oil in a steel tube */
  const cut = keep(group(labA)); { const sh = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 5.2, 40, 1, true, 0, PI), new THREE.MeshToonMaterial({color: 0x6f6c96, gradientMap: toon(1).gradientMap, side: THREE.DoubleSide})); sh.rotation.set(0, PI / 2, PI / 2); sh.position.x = 0; cut.add(sh);
    for (const s of [1, -1]) mesh(box(5.3, 0.14, 0.14, 0.03), DARK, {parent: cut, p: [0, s * 0.98, 0], line: 4}); mesh(cyl(1.02, 1.02, 0.22, 36), DARK, {parent: cut, p: [-2.7, 0, 0], r: [0, 0, PI / 2]}); mesh(ringGeo(0.72, 0.3, 36), DARK, {parent: cut, p: [2.7, 0, 0], r: [0, PI / 2, 0]}); }
  const oil = mesh(cyl(0.86, 0.86, 1, 36), 0xff9a2e, {parent: cut, r: [0, 0, PI / 2], glow: 0.35, line: 0}), piston = mesh(cyl(0.9, 0.9, 0.34, 36), STEEL, {parent: cut, r: [0, 0, PI / 2]}), rod = mesh(cyl(0.34, 0.34, 4.6, 24), 0xe9edf5, {parent: cut, r: [0, 0, PI / 2]});
  const hose = mesh(tube([[-2.6, -0.9, 0], [-2.6, -1.6, 0], [-3.3, -2.0, 0], [-4.6, -2.0, 0]], 0.17, 30), DARK, {parent: cut}), bub = [...Array(7)].map(() => mesh(ball(0.11, 10, 8), 0xffd98a, {parent: cut, line: 0, glow: 0.6, shadow: false}));
  const block = keep(group(labA)); mesh(box(3.2, 2.2, 2.6, 0.2), IRON, {parent: block, p: [0, 1.1, 0]}); mesh(ringGeo(0.5, 0.13, 24, PI), IRON, {parent: block, p: [0, 2.2, 0]});
  /** x = piston travel 0..1 */
  const stroke = (x, t = 0) => { const px = -2.3 + 3.9 * x; piston.position.x = px; oil.scale.y = Math.max(0.01, px + 2.6 - 0.17); oil.position.x = (-2.6 + px - 0.17) / 2; rod.position.x = px + 2.3; bub.forEach((b, i) => { const u = (t * 0.9 + i / 7) % 1; b.position.set(lerp(-2.5, px - 0.4, u), -0.5 + 0.6 * rnd(i) + 0.08 * Math.sin(t * 6 + i), 0.3); b.visible = px > -1.9; }); };
  shot('tube', L(2) - 0.06, (t, a) => {
    k.root.visible = false; cut.visible = true; cut.position.set(0, 3.6, 0); cut.rotation.set(0, 0, 0); cut.scale.setScalar(1); stroke(0.62 * ease(t, L(2, 'pump') - 0.1, 2.2), t); st.sunAt(labA, 0, 2, 0);
    st.move({p: [1.5, 4.4, 33], q: [-0.3, 3.2, 0], fov: 28}, {p: [2.5, 4.2, 30], q: [0.1, 3.2, 0], fov: 28}, smooth(prog(t, a, 2.6))); end(labA);
    label('OIL IN', L(2, 'oil') - 0.1, t, 420, cut, [-2.2, -0.2, 0.9]);
  });
  fx(L(2, 'pump'), 'pump', 0.7); fx(L(2, 'tube') - 0.1, 'clank', 0.4);
  const jar = keep(group(labA)); mesh(cyl(1.25, 1.25, 0.2, 36), DARK, {parent: jar, p: [0, 0.1, 0]}); const jo = mesh(cyl(1.1, 1.1, 2.4, 36), 0xff9a2e, {parent: jar, p: [0, 1.4, 0], glow: 0.35, line: 0}); mesh(cyl(1.2, 1.2, 3.6, 36), 0xcdf0ff, {parent: jar, p: [0, 2.0, 0], mat: flat(0xcdf0ff, 0.22), line: 0, shadow: false}); mesh(ringGeo(1.2, 0.06, 40), 0xe9edf5, {parent: jar, p: [0, 3.8, 0], r: [PI / 2, 0, 0], line: 3});
  const plunger = group(jar); mesh(cyl(1.08, 1.08, 0.24, 36), STEEL, {parent: plunger}); mesh(cyl(0.2, 0.2, 1.4, 16), STEEL, {parent: plunger, p: [0, 0.8, 0]}); mesh(cyl(0.8, 0.8, 0.14, 28), STEEL, {parent: plunger, p: [0, 1.5, 0]});
  const anvil = group(jar); mesh(box(2.4, 1.5, 1.8, 0.2), IRON, {parent: anvil, p: [0, 0.75, 0]}); mesh(ringGeo(0.4, 0.11, 20, PI), IRON, {parent: anvil, p: [0, 1.5, 0]});
  shot('squash', L(2, 'oil', 2) - 0.08, (t, a) => {
    k.root.visible = false; jar.visible = true; const h = L(2, 'barely') + 0.05, d = drop(t, h - 0.4, 0.4), q = 0.035 * Math.exp(-7 * Math.max(0, t - h)) * Math.abs(Math.cos(18 * (t - h))) * (t > h ? 1 : 0); jo.scale.y = 1 - q; jo.position.y = 0.2 + 1.2 * (1 - q); plunger.position.y = 2.72 - 2.4 * q; anvil.position.y = 4.3 - 2.4 * q + 6 * d; st.sunAt(labA, 0, 2, 0);
    st.move({p: [3, 4.6, 21], q: [0, 2.9, 0], fov: 30}, {p: [2, 4.2, 18.5], q: [0, 2.9, 0], fov: 30}, smooth(prog(t, a, 2)), 0.06 * Math.exp(-6 * Math.max(0, t - h)) * (t > h ? 1 : 0), t); end(labA); badge('BARELY SQUASHES', 540, 400, 96, L(2, 'squashes') - 0.1, t); O.text('1 TON', ...st.px(anvil, [0, 0.75, 0.95]), 70, {alpha: 0.95});
  });
  fx(L(2, 'barely') - 0.3, 'whoosh', 0.4); fx(L(2, 'barely') + 0.05, 'clang', 0.9); fx(L(2, 'squashes'), 'boing', 0.4);
  shot('force', L(2, 'so', 2) - 0.06, (t, a) => {
    k.root.visible = false; cut.visible = block.visible = true; cut.rotation.set(0, 0, PI / 2); cut.position.set(0, 2.9, 0); cut.scale.setScalar(0.8); const x = 0.08 + 0.62 * outCubic(prog(t, L(2, 'shoves') - 0.05, 0.9)); stroke(x, t); block.position.set(0, 2.9 + 0.8 * (-2.3 + 3.9 * x + 4.6), 0); block.rotation.z = 0.02 * Math.sin(t * 30) * Math.exp(-3 * Math.max(0, t - L(2, 'shoves') - 0.8)); st.sunAt(labA, 0, 3, 0);
    st.move({p: [-3, 4, 33], q: [0, 3.6, 0], fov: 30}, {p: [-2, 4.6, 30], q: [0, 4.0, 0], fov: 30}, smooth(prog(t, a, 2.6))); end(labA); const p = st.px(block, [0, 1.1, 1.35]); const q = clamp(spring(t, L(2, 'forty') - 0.1, 2.4, 8), 0, 1.2); if (q > 0.02) O.text('40 TONS', p[0], p[1], 104, {scale: q, color: '#FFD23F'}); label('PISTON', L(2, 'piston') - 0.1, t, 1180, piston, [0, 0, 0.9], 56);
  });
  fx(L(2, 'shoves') - 0.05, 'hyd', 0.9); fx(L(2, 'forty'), 'thump', 0.7); fx(L(2, 'force'), 'ding', 0.4);
  shot('cyl', L(2, "that's") - 0.06, (t, a) => {
    k.parts(1); put(job); idle(t); const u = t - a; k.arm(-0.36 + 0.75 * (0.5 - 0.5 * Math.cos(u * 2.6)) * Math.exp(-0.0 * u)); const p = tip0(); spray(chunks.job.slice(0, 12), p, t, () => k.st.A < -0.2, [-1, 3, 0.5], 2, 0.7);
    st.move({p: [-8.5, 3.6, 14], q: [-2.6, 1.9, 0], fov: 34}, {p: [-7.4, 3.2, 12.6], q: [-2.4, 1.9, 0], fov: 34}, smooth(prog(t, a, 2.4))); end(job); label('HYDRAULIC CYLINDER', L(2, 'hydraulic') - 0.15, t, 430, k.ram0, [0, 0.6, 0], 58);
  });
  fx(L(2, "that's"), 'hyd', 0.7); fx(L(2, 'hydraulic') + 0.5, 'hyd', 0.6); fx(L(2, 'hydraulic') - 0.1, 'pop', 0.5);

  /* 3. one joint, one arc; then three parts */
  shot('arc', L(3) - 0.06, (t, a) => {
    k.parts(1); put(job); idle(t); const u = t - a, A = -0.36 + 0.55 + 0.55 * Math.sin(u * 3.2 - 1.2); const pts = [...Array(25)].map((_, i) => { k.arm(-0.36 + (1.1 * i) / 24); return tip0(); }); k.arm(A);
    st.move({p: [-4.5, 3.6, 22], q: [-3.4, 2.6, 0], fov: 34}, {p: [-4.2, 3.4, 20.5], q: [-3.4, 2.6, 0], fov: 34}, smooth(prog(t, a, 3))); end(job);
    const c = st.c, n = Math.round(24 * prog(t, a + 0.2, 1.2)); c.save(); c.lineCap = 'round'; c.setLineDash([2, 34]); for (const [w, col] of [[26, '#1b1830'], [14, '#ff4b4b']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.slice(0, n + 1).forEach((p, i) => { const [x, y] = st.px(p); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.stroke(); } c.restore(); badge('ONE ARC', 540, 420, 124, L(3, 'one', 2) - 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(3), 'hyd', 0.6); fx(L(3, 'arc'), 'buzz', 0.45);
  const limb = keep(group(labB)), SK = 0xf2c29b; mesh(ball(0.75, 24, 16), 0xff8a3d, {parent: limb}); const up = group(limb); mesh(box(3.1, 1.0, 1.0, 0.4), 0xff8a3d, {parent: up, p: [1.55, 0, 0]}); const fore = group(up, {p: [3.1, 0, 0]}); mesh(ball(0.6, 20, 14), SK, {parent: fore}); mesh(box(2.6, 0.82, 0.82, 0.36), SK, {parent: fore, p: [1.3, 0, 0]}); const hand = group(fore, {p: [2.6, 0, 0]}); mesh(ball(0.5, 20, 14), SK, {parent: hand}); mesh(box(1.1, 0.85, 0.5, 0.22), SK, {parent: hand, p: [0.6, -0.1, 0]}); mesh(box(0.34, 0.6, 0.3, 0.14), SK, {parent: hand, p: [0.25, 0.5, 0]});
  shot('ownarm', L(3, 'so') - 0.06, (t, a) => {
    k.root.visible = false; limb.visible = true; limb.position.set(2.4, 5.6, 0); limb.rotation.y = PI; const [A, B, C] = keys(((t - a) * 0.42) % 1, [[0, 0.45, -0.6, -0.9], [0.45, 0.1, -1.3, -2.2], [0.8, 0.5, -1.2, -2.6], [1, 0.45, -0.6, -0.9]]); up.rotation.z = A; fore.rotation.z = B - A; hand.rotation.z = C - B; st.sunAt(labB, 0, 4, 0);
    st.move({p: [0, 4.6, 33], q: [-0.6, 3.6, 0], fov: 30}, {p: [0, 4.4, 30], q: [-0.6, 3.6, 0], fov: 30}, smooth(prog(t, a, 2.4))); end(labB);
    [[limb, 'like', 1], [fore, 'your', 1], [hand, 'arm', 1]].forEach(([o, w], i) => { const q = clamp(spring(t, L(3, 'like') - 0.1 + i * 0.22, 2.6, 8), 0, 1.25); if (q > 0.02) { const [x, y] = st.px(o); const c = st.c; c.fillStyle = '#1b1830'; c.beginPath(); c.arc(x, y, 40 * q, 0, 7); c.fill(); c.fillStyle = '#FFD23F'; c.beginPath(); c.arc(x, y, 28 * q, 0, 7); c.fill(); O.text(String(i + 1), x, y, 44 * q, {color: '#1b1830', stroke: 0}); } });
    badge('LIKE YOUR ARM', 540, 400, 110, L(3, 'like') - 0.1, t);
  });
  fx(L(3, 'so'), 'whoosh', 0.4); for (let i = 0; i < 3; i++) fx(L(3, 'like') - 0.1 + i * 0.22, 'pop', 0.5);
  shot('three', L(3, 'in') - 0.06, (t, a) => {
    k.parts(2); put(labB); k.arm(0.55, -0.9, -1.7); const s = [0, 0.3, 0.6].map((d) => clamp(spring(t, a + d, 2.3, 7), 0.001, 1.2)); k.boom.scale.setScalar(s[0]); k.stick.scale.setScalar(s[1] / s[0]); k.bucket.scale.setScalar(s[2] / s[1]); Object.values(k.rams).forEach((r, i) => (r.visible = t > a + [0.15, 0.15, 0.5, 0.8][i]));
    st.move({p: [-6, 5, 24], q: [-2.8, 2.9, 0], fov: 34}, {p: [-5, 4.4, 22], q: [-2.8, 2.9, 0], fov: 34}, smooth(prog(t, a, 1.6))); end(labB); badge('3 PARTS', 540, 400, 130, L(3, 'three') - 0.1, t);
  });
  for (const d of [0, 0.3, 0.6]) fx(L(3, 'in') + d, 'clank', 0.6);
  shot('named', L(3, "that's") - 0.06, (t, a) => {
    k.parts(2); put(job); idle(t); dig(clamp((t - a - 0.2) / 3.2)); const p = k.edge(); spray(chunks.job.slice(0, 10), p, t, () => k.st.C < -1.6 && k.st.C > -2.9, [1, 2.5, 0.6], 2, 0.6);
    st.move({p: [-5, 4.4, 24], q: [-3.2, 2.8, 0], fov: 34}, {p: [-4.4, 3.8, 21.5], q: [-3.2, 2.5, 0], fov: 34}, smooth(prog(t, a, 3))); end(job);
    label('BOOM', L(3, 'boom') - 0.12, t, 330, k.boom, [2.0, 0.5, 0.25]); label('STICK', L(3, 'stick') - 0.12, t, 500, k.stick, [1.1, 0, 0.2]); label('BUCKET', L(3, 'bucket') - 0.12, t, 670, k.bucket, [0.6, 0, 0.55]);
  });
  fx(L(3, "that's"), 'hyd', 0.7); for (const w of ['boom', 'stick', 'bucket']) fx(L(3, w) - 0.12, 'pop', 0.5); fx(L(3, 'bucket') + 0.3, 'dig', 0.7);

  /* 4. teeth */
  const sparks = chunks.rock, SCR = [[0, 0.1, -0.75, -1.9, 0], [1, 0.3, -1.75, -2.9, 0]];
  shot('skid', L(4) - 0.06, (t, a) => {
    k.parts(2); put(rock); idle(t); dig(((t - a) * 0.55) % 1, SCR); const p = k.edge(1.1, -0.6); p.y = 0.05; spray(sparks, p, t, () => true, [2.5, 2.5, 1.2], 3, 0.35);
    st.move({p: [-9.5, 1.5, 9], q: [-5.2, 0.9, 0], fov: 34}, {p: [-8.6, 1.3, 8], q: [-4.8, 0.8, 0], fov: 34}, smooth(prog(t, a, 3)), 0.02, t); end(rock); badge('JUST SKIDS', 540, 420, 118, L(4, 'skids') - 0.1, t, {color: '#ff8a8a'}); mark(false, 880, 560, L(4, 'hard') - 0.1, t, 60);
  });
  fx(L(4, 'wide'), 'scrape', 0.8); fx(L(4, 'skids'), 'scrape', 0.8); fx(L(4, 'hard'), 'buzz', 0.4);
  shot('points', L(4, 'so') - 0.06, (t, a) => {
    k.parts(3); put(labC, 2.2, 0.0, 0); k.arm(0.5, -1.05, -1.25); k.root.updateMatrixWorld(true); k.teeth.forEach((m, i) => { const s = clamp(spring(t, L(4, 'five') - 0.1 + i * 0.13, 2.6, 7), 0, 1.3); m.visible = s > 0.02; m.scale.setScalar(Math.max(0.01, s)); });
    st.move({p: [-0.2, 2.2, 8], q: [-3.3, 1.2, 0], fov: 34}, {p: [-0.7, 1.7, 6], q: [-3.3, 1.0, 0], fov: 34}, smooth(prog(t, a, 3))); end(labC); badge('5 STEEL POINTS', 540, 400, 100, L(4, 'five') - 0.1, t);
  });
  fx(L(4, 'squeeze'), 'whoosh', 0.4); for (let i = 0; i < 5; i++) fx(L(4, 'five') - 0.1 + i * 0.13, 'tick', 0.7);
  const hammer = keep(group(labC)); mesh(cyl(0.07, 0.09, 1.5, 10), 0xc98a4b, {parent: hammer, p: [0, 0.75, 0]}); mesh(box(0.7, 0.36, 0.36, 0.05), IRON, {parent: hammer, p: [0, 1.5, 0]});
  shot('swap', L(4, 'and') - 0.06, (t, a) => {
    k.parts(3); put(labC, 2.2, 0, 0); k.arm(0.5, -1.05, -1.25); const m = k.teeth[2], h = L(4, 'swap') + 0.12, off = t > h ? Math.min(1, (t - h) / 0.35) : 0, on = ease(t, L(4, 'wear') - 0.2, 0.45), worn = t < L(4, 'wear') - 0.2; m.scale.set(worn ? 0.55 : 1, 1, 1); m.position.x = 1.05; m.visible = true; if (worn) { m.position.x += -0.0; m.position.y = -0.66 - 3.5 * off * off; m.rotation.z += off * 3; } else { m.position.y = -0.66; const s = 1 - on; m.position.x = 1.05 - 0.12 * -1 * 0 + 0; m.scale.setScalar(0.4 + 0.6 * on + 0.25 * Math.sin(on * PI)); void s; }
    k.root.updateMatrixWorld(true); const p = k.at(k.bucket, 1.02, -0.4, -0.02); hammer.visible = t < h + 0.25; const sw = clamp((t - (h - 0.3)) / 0.3); hammer.position.set(p.x + 0.1, p.y + 0.55, p.z + 0.5); hammer.rotation.set(0, 0, PI - 1.2 + 1.3 * sw * sw);
    st.move({p: [-1.6, 1.5, 5.6], q: [-3.4, 1.2, 0], fov: 34}, {p: [-1.9, 1.4, 5.0], q: [-3.4, 1.15, 0], fov: 34}, smooth(prog(t, a, 2.4)), t > h && t < h + 0.2 ? 0.03 : 0, t); end(labC); badge('WORN? SWAP IT', 540, 400, 100, L(4, 'wear') - 0.1, t);
  });
  fx(L(4, 'swap') + 0.12, 'clang', 0.8); fx(L(4, 'wear') - 0.2, 'ratchet', 0.6); fx(L(4, 'out'), 'ding', 0.4);
  const cracks = [...Array(7)].map((_, i) => keep(mesh(tube([[0, 0, 0], [0.5, 0, 0.2 * (i % 2 ? 1 : -1)], [1.0, 0, 0.1], [1.6, 0, 0.35 * (i % 2 ? -1 : 1)]], 0.035, 12), 0x4a4e60, {parent: rock, line: 0, shadow: false})));
  shot('teeth', L(4, 'those') - 0.06, (t, a) => {
    k.parts(3); put(rock); idle(t); const u = clamp((t - a) / 2.2); dig(u, [[0, 0.2, -0.75, -1.6, 0], [0.35, 0.02, -0.98, -1.75, 0], [1, 0.15, -1.6, -3.0, 0.8]]); const p = k.edge(); cracks.forEach((c, i) => { c.visible = u > 0.3; c.position.set(-5.55, 0.02, 0); c.rotation.y = (i / 7) * 6.28; c.scale.setScalar(Math.min(1, (u - 0.3) * 4)); }); spray(chunks.rock, p, t, (b) => u > 0.3 && u < 0.9, [0.5, 3, 0.8], 3, 0.5);
    st.move({p: [-10.5, 2.4, 10.5], q: [-4.8, 1.3, 0], fov: 34}, {p: [-9.5, 2.0, 9.2], q: [-4.6, 1.2, 0], fov: 34}, smooth(prog(t, a, 2.6)), u > 0.3 && u < 0.5 ? 0.04 : 0, t); end(rock); label('BUCKET TEETH', L(4, 'bucket') - 0.12, t, 430, k.teeth[2], [0.2, 0, 0]); mark(true, 880, 600, L(4, 'teeth') - 0.05, t, 60);
  });
  fx(L(4, 'those') + 0.75, 'crack', 0.9); fx(L(4, 'those') + 0.9, 'dig', 0.7); fx(L(4, 'bucket') - 0.12, 'pop', 0.5);

  /* 5. reach out, lift: the back end comes up */
  const FAR = [[0, 0.55, -0.6, -1.2, 0], [0.45, 0.2, -0.42, -1.0, 0], [0.75, -0.12, -0.62, -1.5, 0], [1, -0.1, -0.95, -2.7, 1.25]];
  shot('reach', L(5) - 0.06, (t, a) => {
    k.parts(3); put(job); idle(t); dig(clamp((t - a) / (L(5, 'and') - a)), FAR); const p = k.edge(); spray(chunks.job.slice(0, 12), p, t, () => k.st.C < -1.6, [1.2, 2.5, 0.5], 2, 0.6);
    st.move({p: [-6.5, 5.5, 27], q: [-3.4, 2.4, 0], fov: 34}, {p: [-5.5, 4.6, 25], q: [-3.4, 2.2, 0], fov: 34}, smooth(prog(t, a, 3))); end(job); badge('REACH...', 540, 420, 110, L(5, 'reach') - 0.05, t);
  });
  fx(L(5, 'reach'), 'hyd', 0.7); fx(L(5, 'grab'), 'dig', 0.8);
  const tipA = (t) => 0.26 * clamp(spring(t, L(5, 'something') - 0.1, 0.9, 2.2), 0, 1.2) + 0.012 * Math.sin(t * 9);
  shot('lift', L(5, 'and', 2) - 0.06, (t, a) => {
    k.parts(3); put(job); dig(1, FAR); k.tip(tipA(t));
    st.move({p: [7.5, 1.1, 9], q: [1.6, 1.5, 0], fov: 36}, {p: [6.6, 0.9, 8.2], q: [1.3, 1.9, 0], fov: 36}, smooth(prog(t, a, 2))); end(job); badge('LIFT!', 540, 420, 150, L(5, 'lift') - 0.1, t);
  });
  fx(L(5, 'and', 2), 'strain', 0.8); fx(L(5, 'something'), 'creak', 0.8);
  shot('backend', L(5, 'not') - 0.06, (t, a) => {
    k.parts(3); put(job); dig(1, FAR); k.tip(tipA(t)); const u = stand(job, 4.6, 3.2, -0.9); u.armL.rotation.z = -2.6; u.armR.rotation.z = 2.6; you.position.y = 0.15 * Math.abs(Math.sin(t * 9));
    st.move({p: [-2.5, 4.2, 27], q: [-2.2, 2.6, 0], fov: 34}, {p: [-2.2, 3.8, 25], q: [-2.0, 2.6, 0], fov: 34}, smooth(prog(t, a, 2.4))); end(job); mark(false, 300, 1010, L(5, 'not') - 0.05, t, 64); badge('YOUR BACK END!', 540, 400, 100, L(5, 'your') - 0.1, t, {color: '#ff8a8a'}); const q = clamp(spring(t, L(5, 'your') - 0.1, 2, 7), 0, 1.2); if (q > 0.02) { const p = st.px(k.hood, [-0.6, 1.0, 0]); const c = st.c; c.save(); c.strokeStyle = '#1b1830'; c.lineWidth = 20; c.lineCap = 'round'; c.beginPath(); c.moveTo(700, 470); c.lineTo(lerp(700, p[0], q), lerp(470, p[1] - 40, q)); c.stroke(); c.strokeStyle = '#ff8a8a'; c.lineWidth = 9; c.stroke(); c.restore(); }
  });
  fx(L(5, 'not'), 'buzz', 0.5); fx(L(5, 'your'), 'boing', 0.6);

  /* 6. counterweight */
  const chain = keep(mesh(cyl(0.05, 0.05, 12, 8), DARK, {parent: job, line: 3})), hookR = keep(mesh(ringGeo(0.22, 0.06, 18), DARK, {parent: job, line: 3}));
  shot('hang', L(6) - 0.06, (t, a) => {
    k.parts(4); put(job); dig(1, FAR); const h = L(6, 'dead') - 0.1, d = drop(t, h - 0.7, 0.7); k.cw.position.y = 0.72 + 6 * d; k.tip(t < h ? tipA(t) : 0.26 * Math.exp(-9 * (t - h)) * Math.cos(14 * (t - h))); k.root.updateMatrixWorld(true); const p = k.at(k.cw, 0, 0.6, 0); chain.visible = hookR.visible = t < h + 0.5; const up = t > h ? (t - h) * 9 : 0; chain.position.set(p.x, p.y + 6.3 + up, p.z); hookR.position.set(p.x, p.y + 0.2 + up, p.z);
    st.move({p: [10.5, 4.2, 13], q: [1.4, 2.4, 0], fov: 34}, {p: [9.5, 3.4, 12], q: [1.2, 2.0, 0], fov: 34}, smooth(prog(t, a, 2.2)), 0.08 * Math.exp(-6 * Math.max(0, t - h)) * (t > h ? 1 : 0), t); end(job); badge('4 TONS', 540, 420, 150, L(6, 'four') - 0.1, t);
  });
  fx(L(6, 'hang'), 'chain', 0.6); fx(L(6, 'dead') - 0.1, 'clang', 0.9); fx(L(6, 'dead') - 0.05, 'thump', 0.9);
  shot('cw', L(6, "that's") - 0.06, (t, a) => {
    k.parts(4); put(job); idle(t); dig(clamp((t - a) / 1.6), [[0, -0.1, -0.95, -2.7, 1.25], [1, 0.72, -1.3, -3.15, 1.25]]);
    st.move({p: [3, 4.6, 27], q: [-1.6, 2.6, 0], fov: 34}, {p: [2, 4.0, 25], q: [-1.6, 2.6, 0], fov: 34}, smooth(prog(t, a, 2.4))); end(job); label('COUNTERWEIGHT', L(6, 'counterweight') - 0.15, t, 430, k.cw, [0, 0.3, 0.9]); mark(true, 250, 700, L(6, 'counterweight') + 0.3, t, 60);
  });
  fx(L(6, "that's"), 'hyd', 0.7); fx(L(6, 'counterweight') - 0.15, 'pop', 0.5); fx(L(6, 'counterweight') + 0.3, 'ding', 0.5);

  /* 7. twenty tons on wheels in soft ground */
  shot('weigh', L(7) - 0.06, (t, a) => {
    k.parts(4); put(mud); const d = (t - a) * 1.6 - 3; k.root.position.x = -d; k.crawl(d + 3); k.arm(0.75, -1.35, -3.1); k.house.position.y = HY + 0.03 * Math.abs(noise(t * 7)); st.sunAt(mud, -d, 1, 0);
    st.move({p: [-9 - d * 0.6, 3.4, 22], q: [-1 - d * 0.6, 2.4, 0], fov: 34}, {p: [-8 - d * 0.6, 3.0, 20], q: [-1 - d * 0.6, 2.4, 0], fov: 34}, smooth(prog(t, a, 2.4))); end(mud); badge('20+ TONS', 540, 420, 140, L(7, 'twenty') - 0.1, t);
  });
  fx(L(7), 'engine', 0.6); fx(L(7, 'twenty'), 'thump', 0.7);
  const sinkY = (t) => -0.62 * ease(t, L(7, 'wheels') - 0.5, 1.6);
  shot('bury', L(7, 'and') - 0.06, (t, a) => {
    k.parts(4); put(mud); k.arm(0.75, -1.35, -3.1); k.root.position.y = sinkY(t); k.crawl((t - a) * 7); k.house.rotation.z = 0.02 * Math.sin(t * 23); for (const x of [1.35, -1.35]) spray(chunks.mud.slice(x > 0 ? 0 : 15, x > 0 ? 15 : 30), V3(x + 0.5, 0.1, 1.3), t, () => true, [2.6, 4, 0.8], 2.4, 0.7);
    st.move({p: [6.5, 1.6, 10.5], q: [0.4, 0.9, 0.6], fov: 36}, {p: [5.6, 1.3, 9.6], q: [0.4, 0.6, 0.6], fov: 36}, smooth(prog(t, a, 3)), 0.015, t); end(mud); mark(false, 540, 430, L(7, 'bury') - 0.1, t, 90);
  });
  fx(L(7, 'and'), 'spinout', 0.7); fx(L(7, 'wheels'), 'mud', 0.9); fx(L(7, 'bury'), 'mud', 0.8); fx(L(7, 'bury') + 0.3, 'buzz', 0.4);

  /* 8. tracks */
  shot('chains', L(8) - 0.06, (t, a) => {
    k.parts(5); put(labD); k.arm(0.75, -1.35, -3.1); const s = clamp(spring(t, L(8, 'two') - 0.15, 2.2, 6.5), 0, 1.2), w = 1 - ease(t, L(8, 'roll') - 0.1, 0.35); k.wheels.visible = w > 0.02; k.wheels.scale.setScalar(Math.max(0.01, w)); k.tracks.visible = s > 0.02; k.tracks.scale.set(1, 1, Math.max(0.01, s)); k.root.position.y = 0.5 * (1 - Math.min(1, s)) * (w < 0.5 ? 1 : 0); k.crawl((t - a) * 1.8);
    st.move({p: [-7.5, 2.6, 12.5], q: [0.2, 0.9, 0], fov: 34}, {p: [-6.2, 2.0, 11], q: [0.2, 0.8, 0], fov: 34}, smooth(prog(t, a, 3))); end(labD); badge('CHAINS OF STEEL PLATES', 540, 400, 76, L(8, 'chains') - 0.1, t);
  });
  fx(L(8, 'roll'), 'whoosh', 0.4); fx(L(8, 'two') - 0.15, 'clang', 0.8); fx(L(8, 'chains'), 'tracks', 0.7);
  const bt = keep(boot(labD)), pad = keep(group(labD)); mesh(box(3.0, 0.3, 1.6, 0.05), 0x4a4866, {parent: pad, p: [0, 0.15, 0]}); for (let i = 0; i < 3; i++) mesh(box(0.16, 0.2, 1.6, 0.03), 0x4a4866, {parent: pad, p: [-1.1 + i * 1.1, -0.06, 0], line: 3}); mesh(box(1.6, 0.9, 1.2, 0.2), YEL2, {parent: pad, p: [0, 0.75, 0]});
  const dents = [0, 1].map(() => keep(mesh(cyl(1, 1, 0.02, 28), 0x1f6355, {parent: labD, line: 0, shadow: false}))), pA = [keep(arrow(labD, 1.6, 0xff4b4b, {t: 0.16, r: [PI, 0, 0]})), keep(arrow(labD, 1.0, 0x35c26b, {t: 0.16, r: [PI, 0, 0]}))];
  shot('gentle', L(8, 'and') - 0.06, (t, a) => {
    k.root.visible = false; bt.visible = pad.visible = true; const s1 = ease(t, a + 0.1, 0.5), s2 = ease(t, L(8, 'more') - 0.1, 0.5); bt.position.set(1.8, 1.6 * (1 - s1) - 0.3 * ease(t, a + 0.6, 0.3), 0.6); bt.rotation.y = -0.5; bt.scale.setScalar(1.7); pad.position.set(-1.9, 1.6 * (1 - s2) - 0.05 * ease(t, L(8, 'more') + 0.4, 0.3), 0.6); pad.rotation.y = 0.35;
    dents.forEach((d, i) => { d.visible = (i ? s2 : s1) > 0.95; d.position.set(i ? -1.9 : 1.8, 0.012, 0.6); d.scale.set(i ? 2.1 : 1.5, 1, i ? 1.3 : 0.8); }); pA.forEach((m, i) => { m.visible = (i ? s2 : s1) > 0.95; m.position.set(i ? -1.9 : 1.8, (i ? 3.6 : 5.4) + 0.12 * Math.sin(t * 8), 0.6); }); st.sunAt(labD, 0, 1, 0);
    st.move({p: [0, 6, 25], q: [0, 1.6, 0], fov: 32}, {p: [0, 5.4, 22.5], q: [0, 1.6, 0], fov: 32}, smooth(prog(t, a, 3))); end(labD);
    const q1 = clamp(spring(t, L(8, 'press') + 0.2, 2.4, 8), 0, 1.2), q2 = clamp(spring(t, L(8, 'gently') - 0.1, 2.4, 8), 0, 1.2); if (q1 > 0.02) { O.text('FOOTSTEP', 800, 330, 62, {scale: q1}); O.text('60+ kPa', 800, 410, 80, {scale: q1, color: '#ff8a8a'}); } if (q2 > 0.02) { O.text('TRACK', 280, 330, 62, {scale: q2}); O.text('46 kPa', 280, 410, 80, {scale: q2, color: '#8ef06a'}); }
  });
  fx(L(8, 'and') + 0.55, 'mud', 0.6); fx(L(8, 'more') + 0.35, 'thump', 0.5); fx(L(8, 'gently'), 'ding', 0.45);
  shot('tracks', L(8, 'those') - 0.06, (t, a) => {
    k.parts(5); put(mud); const d = (t - a) * 1.5 - 1; k.root.position.x = -d; k.crawl(d + 1); k.arm(0.75, -1.35, -3.1); idle(t); st.sunAt(mud, -d, 1, 0);
    st.move({p: [-10 - d, 2.4, 14], q: [-1 - d, 1.5, 0], fov: 34}, {p: [-9 - d, 2.0, 12.5], q: [-0.6 - d, 1.4, 0], fov: 34}, smooth(prog(t, a, 2.4))); end(mud); label('THE TRACKS', L(8, 'tracks') - 0.15, t, 430, k.tracks, [-1.2, 0.5, -1.4]); mark(true, 880, 620, L(8, 'tracks') + 0.2, t, 60);
  });
  fx(L(8, 'those'), 'tracks', 0.8); fx(L(8, 'tracks') - 0.15, 'pop', 0.5);

  part2({st, F, k, put, keep, keys, dig, mark, idle, blobs, spray, stand, you, gs, chunks, end, hook, hookCam, job, yard, mud, labA, labB, labC, labD, labE, labF, V3});
  return F.done();
};
