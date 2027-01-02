// "If you build a tower crane, don't forget to let go": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, ringGeo, flat, toon, spinArrow, arrow, tube, W, H as PH} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCrane, H, JIB, YEL, CONC, sectionGeo} from './crane.js';
import {yard, building, FLOOR, form, ladder, fish, milk, vane, ghost, gale} from './sets.js';
import {worker} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {makeTruck} from '../2026-12-24-build-a-concrete-truck/truck.js';

export const build = (st, words) => {
  const PI = Math.PI, GRN = '#8ef06a', PINK = '#ff8a8a', ICE = '#bfe9ff';
  const day = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.6, area: 16}); yard(day);
  const eve = st.scene('#ff8f6b', '#ffe3a8', {horizon: 0.6, area: 16, dir: [-7, 9, 8]}); yard(eve, {ground: 0xc98a5a, patch: [0xbd7d4e, 0xd49a66], walls: ['#e8a07a', '#d98a86', '#f0b880', '#c98098'], glass: '#ffe08a', hill: [0x8d9a45, 0x9aa650]});
  const G = {ground: 0x7f6f78, patch: [0x74656e, 0x8a7a82], walls: ['#5a5f86', '#4f5a7c', '#665f8c'], glass: '#3b4166', hill: [0x44664f, 0x4d7058], clouds: false};
  const storm = st.scene('#2f3450', '#8a8fa8', {horizon: 0.6, area: 16, hemi: 1.35, power: 1.5}); yard(storm, G);
  const night = st.scene('#141a4a', '#4a4f9c', {horizon: 0.65, area: 16, hemi: 1.15, power: 1.3, dir: [6, 12, 6], sun: 0xbfd0ff}); yard(night, {...G, ground: 0x4a4a78, patch: [0x424270, 0x545486], lit: true, walls: ['#2f3470', '#383a7c', '#2a2f66'], glass: '#20265a'});
  for (let i = 0; i < 60; i++) mesh(ball(0.12 + rnd(i) * 0.12, 8, 6), 0xffffff, {parent: night, p: [(rnd(i + 3) - 0.5) * 60, 14 + rnd(i + 8) * 32, -62], line: 0, glow: 1, shadow: false}); mesh(ball(3.2, 28, 18), 0xfff3c4, {parent: night, p: [-9, 26, -58], line: 0, glow: 1, shadow: false});
  const lab = st.scene('#5a4fa8', '#a08fe8', {area: 9}), labB = st.scene('#1f6f8b', '#6fd0cf', {area: 9}), labP = st.scene('#ffb65c', '#ffe9b8', {area: 9});
  for (const [s, c] of [[lab, 0x6a5fc0], [labB, 0x2f8a9c], [labP, 0xe8a04e]]) mesh(new THREE.PlaneGeometry(200, 120), c, {parent: s, r: [-PI / 2, 0, 0], line: 0});

  const k = makeCrane(day), k2 = makeCrane(storm, 0x57a6f2);
  const put = (scene, p, n = 6) => { if (k.root.parent !== scene) scene.add(k.root); k.parts(p, n); st.sunAt(scene, 1, 5, 0); };
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const bA = keep(building(day)), bS = keep(building(storm, 10, [0x565c82, 0x767ca4, 0x474c70])), bE = keep(building(eve, 10, [0xd99a86, 0xf0c0a0, 0xb87a78])), bN = keep(building(night, 10, [0x343a78, 0x4a5096, 0x2a2f66])); for (const b of [bA, bS, bE, bN]) b.position.z = -2.6;
  const mixer = makeTruck(day), frm = keep(form(day)), wet = keep(mesh(box(3.7, 1, 3.7, 0.03), 0x9aa1b1, {parent: day, line: 0})), glob = [...Array(18)].map((_, i) => keep(mesh(ball(0.16 + rnd(i) * 0.08, 12, 8), 0x9aa1b1, {parent: day, line: 4, shadow: false})));
  const bob = worker(day), joe = worker(day, 0x5fc25a), sue = worker(day, 0x57a6f2), crew = [bob, joe, sue]; const man = (w, s, x, z, ry = 0, sc = 1, y = 0) => { if (w.parent !== s) s.add(w); w.visible = true; w.position.set(x, y, z); w.rotation.set(0, ry, 0); w.scale.setScalar(sc); const u = w.userData; u.armL.rotation.set(0, 0, -0.12); u.armR.rotation.set(0, 0, 0.12); u.armR.scale.y = 1; u.head.rotation.set(0, 0, 0); u.top.rotation.set(0, 0, 0); return u; };
  const lad = keep(ladder(labP)), rodG = keep(group(labB)), fsh = keep(fish(labB)), line = keep(mesh(cyl(0.03, 0.03, 1, 8), 0xffffff, {parent: labB, line: 2}));
  const rodSegs = [...Array(12)].map((_, i) => mesh(cyl(0.13 - i * 0.008, 0.14 - i * 0.008, 0.56, 12), i < 3 ? 0x8a5a3a : 0xe2574c, {parent: rodG, line: 4}));
  const jugH = milk(bob.userData.armR); jugH.position.set(0, -0.58, 0); jugH.visible = false; const sweat = [...Array(6)].map(() => keep(mesh(ball(0.07, 10, 8), 0x8fdcff, {parent: lab, line: 3, shadow: false, s: [1, 1.4, 1]})));
  const spot = keep(mesh(ringGeo(5.4, 0.13, 90), 0xff4b4b, {parent: day, r: [PI / 2, 0, 0], p: [0, 0.06, 0], glow: 0.6, line: 3, shadow: false})), dotM = keep(mesh(cyl(0.7, 0.7, 0.08, 32), 0xff4b4b, {parent: day, glow: 0.6, line: 4, shadow: false})), disc = keep(mesh(cyl(7.6, 7.6, 0.03, 80), 0x35c26b, {parent: day, p: [0, 0.03, 0], line: 0, shadow: false, mat: toon(0x35c26b, {opacity: 0.55, glow: 0.4})}));
  const piles = [...Array(12)].map((_, i) => { const a = i * 2.4, r = 2.3 + (i / 12) * 5; return keep(mesh(box(0.9, 0.5 + rnd(i) * 0.6, 0.9, 0.05), [0xe2574c, 0x57a6f2, 0xe8b16b, 0xc9d4e8][i % 4], {parent: day, p: [Math.cos(a) * r, 0.3, Math.sin(a) * r], line: 4})); });
  const pullF = keep(arrow(day, 2.6, 0xff4b4b, {t: 0.2, r: [0, 0, PI]})), pullB = keep(arrow(day, 2.6, 0x35c26b, {t: 0.2, r: [0, 0, PI]}));
  const loose = keep(mesh(sectionGeo(), 0xffe07a, {parent: day, line: 3})), turnA = keep(spinArrow(k.slew, 1.9, 0x35c26b, 1, {t: 0.12, arc: PI * 0.9, p: [0, 0.6, 0]}));
  const big1 = makeCrane(day, 0xe86fa8), big2 = makeCrane(day, 0x57a6f2); const pads = [-1, 1].map((s) => { const g = keep(group(k.top, {p: [0, 0.32, 0], r: [0, s > 0 ? -0.75 : -(PI - 0.75), 0]})); const m = mesh(box(0.42, 0.34, 0.95, 0.05), 0xff4b4b, {parent: g, line: 4, glow: 0.25}); g.userData = {s: 1, m}; return g; });
  const roost = keep(vane(labP)), boo = keep(ghost(night)), windD = gale(day), windS = gale(storm), windP = gale(labP, 16), dust = [...Array(16)].map((_, i) => keep(mesh(ball(0.5, 14, 10), 0xe8c79a, {parent: day, line: 4, shadow: false}))), dustS = [...Array(16)].map((_, i) => keep(mesh(ball(0.5, 14, 10), 0xa99aa4, {parent: storm, line: 4, shadow: false})));
  const puff = (l, t, a, x, spread = 5) => l.forEach((m, i) => { const u = t - a; m.visible = u > 0 && u < 1.1; const an = i * 2.4, q = outCubic(clamp(u / 1.1)); m.position.set(x + Math.cos(an) * spread * q * (0.4 + rnd(i) * 0.6), 0.3 + q * 1.1 * rnd(i + 3), Math.sin(an) * 2.6 * q); m.scale.setScalar(Math.max(0.01, (1.5 - 1.4 * clamp(u / 1.1)) * (0.6 + rnd(i) * 0.8))); });

  const blue = day.background, SKY = {}; for (const [names, a, b] of [[['bend', 'short', 'slabs', 'balance'], '#1fa3a8', '#d2f7e6'], [['onespot', 'ring', 'inside', 'cart'], '#ff9f7a', '#ffeccb'], [['near', 'far', 'sensor', 'stop'], '#7a6fe0', '#f3ddff'], [['itself', 'cage', 'slide'], '#f08fb4', '#ffeadb'], [['climb', 'sway', 'tie', 'tied'], '#2fb0c8', '#e4fbff']]) { const bg = st.scene(a, b, {horizon: 0.6}).background; names.forEach((n) => (SKY[n] = bg)); }
  const F = makeFilm(st, words, {z0: 1, reset: (t, name) => { day.background = SKY[name] || blue; ex.forEach((x) => (x.visible = false)); crew.forEach((w) => (w.visible = false)); for (const c of [k, k2, big1, big2]) c.root.visible = false; mixer.root.visible = false; jugH.visible = false; jugH.scale.setScalar(1); windD(0, false); windS(0, false); windP(0, false); }});
  const {O, L, duration, shot, fx, hum, label, badge} = F, ctx = O.c;
  const end = (s) => { st.draw(s); st.vignette(); };
  /** orbit camera: az angle from the front, d distance, h camera height, q look-at */
  const C = (az, d, h, q0, fov = 36) => { const far = d >= 23, q = far ? [q0[0] + 0.25, q0[1] - 1.1, q0[2]] : q0; return {p: [q[0] + Math.sin(az) * d, h, q[2] + Math.cos(az) * d], q, fov: far ? fov * 1.15 : fov}; };
  const mv = (a, b, t, s, len, shake = 0) => st.move(a, b, smooth(prog(t, s, len)), shake, t);
  const cross = (t, a, x = 540, y = 760, r = 150, ok = false) => O.mark(ok, x, y, r, clamp(spring(t, a, 2.4, 8), 0, 1.2));
  const fall = (c, a, px = 0.42) => { c.root.rotation.z = -a; c.root.position.set(px - px * Math.cos(a), px * Math.sin(a), 0); };
  const Y0 = 0.25 + 6 * H;

  /* 0. tower + arm */
  const HC = [C(0.12, 33, 6.5, [2.0, 4.9, 0]), C(0.02, 30, 6, [2.0, 4.9, 0])];
  const hook = (t) => { put(day, 0); k.yaw(-0.35); k.hook(5.4, 2.2, null); const a = L(0, 'hang') - 0.05, y = t < a ? 1.9 + 0.12 * Math.sin(t * 5) : 1.9 * drop(t, a, 0.3); k.slew.position.y = y; k.slew.rotation.z = t < a ? 0.05 * Math.sin(t * 4) : 0; const q = squash(t, a + 0.3, 0.06); k.root.scale.set(1 + q, 1 - q, 1 + q); };
  shot('hook', 0, (t) => {
    hook(t); mv(HC[0], HC[1], t, 0, 4); end(day);
    O.text('IF YOU BUILD A', 540, 230, 78); O.text('TOWER CRANE', 540, 350, 136, {scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2), color: '#FFD23F'}); badge("don't forget to let go", 540, 470, 66, 0.9, t);
  });
  fx(0.35, 'whoosh', 0.4); fx(L(0, 'hang') + 0.25, 'thud', 1); fx(L(0, 'and'), 'motorup', 0.4);
  shot('up', L(0, 'and') - 0.05, (t) => { put(day, 0); k.yaw(-0.35); k.hook(5.4, 4.2 - 1.2 * ease(t, L(0, 'and'), 1.5), null); mv(C(-0.6, 17, 1.0, [1.2, 5.6, 0], 50), C(-0.35, 17, 1.2, [1.6, 5.8, 0], 50), t, L(0, 'and'), 1.8); end(day); });

  /* 1. it tips over */
  shot('lift', L(1) - 0.05, (t) => {
    const u = ease(t, L(1, 'load') - 0.2, 1.1), lean = 0.05 * u; put(day, 0); k.yaw(0); fall(k, lean); k.hook(5.4, 4.7 - 0.9 * u, 'beams', lean); man(bob, day, -2.4, 2.4, 0.9).armR.rotation.x = -2.6;
    mv(C(0.1, 31, 5.5, [2.4, 4.9, 0]), C(0.0, 27, 4.5, [2.4, 4.7, 0]), t, L(1), 1.5); end(day);
  });
  fx(L(1, 'load'), 'strain', 0.6);
  shot('topple', L(1, 'whole') - 0.1, (t) => {
    const a = L(1, 'tips') - 0.25, u = clamp((t - a) / 0.75), an = 0.05 + 0.73 * u * u + (u >= 1 ? 0.05 * Math.sin((t - a - 0.75) * 22) * Math.exp(-6 * (t - a - 0.75)) : 0); put(day, 0); k.yaw(0); fall(k, an); const y = 7.8 * Math.cos(an) - 5 * Math.sin(an); k.hook(5.4, Math.max(0.2, Math.min(3.8, y - 2.0)), 'beams', an); if (u >= 1) k.loads.beams.visible = false; puff(dust, t, a + 0.72, 9, 6);
    const w = man(bob, day, -2.6, 2.6, 0.8 + PI * 0.0); w.armR.rotation.x = w.armL.rotation.x = -2.8; bob.position.y = 0.2 * Math.abs(Math.sin(t * 9)); mv(C(-0.05, 32, 5, [3.4, 4.6, 0]), C(-0.05, 31, 5, [3.8, 4.4, 0]), t, L(1, 'whole'), 1.5, u >= 1 ? 0.25 * Math.exp(-5 * (t - a - 0.75)) : 0); end(day); badge('NOPE', 540, 420, 170, a + 0.75, t, {color: PINK, rot: -0.05});
  });
  fx(L(1, 'tips') - 0.1, 'whoosh', 0.7); fx(L(1, 'tips') + 0.5, 'thud', 1); fx(L(1, 'tips') + 0.52, 'crunch', 0.8);
  shot('ladder', L(1, 'like') - 0.03, (t) => {
    const a = L(1, 'nobody') - 0.1, u = clamp((t - a) / 0.6), an = 0.08 * Math.sin((t - 8) * 5) * (1 - u) + 1.5 * u * u; lad.visible = true; lad.position.set(-1, 0, 0); lad.rotation.z = -an; const w = man(joe, labP, -3.1, 0.6, 0.9, 1.5); w.armR.rotation.z = 2.2 * (1 - ease(t, a, 0.3)) + 0.12; w.head.rotation.y = 0.5 * u; st.sunAt(labP, 0, 1, 0);
    mv(C(0.1, 21, 4, [-0.3, 2.4, 0]), C(0, 19, 3.4, [0, 2.2, 0]), t, L(1, 'like'), 1.8, u >= 1 ? 0.12 * Math.exp(-6 * (t - a - 0.6)) : 0); end(labP);
  });
  fx(L(1, 'nobody') + 0.5, 'clunk', 0.9);

  /* 2. foundation */
  const pour = (t, a) => { const u = ease(t, a, 1.7); mixer.root.visible = true; mixer.parts(4); mixer.spin(-t * 0.7); mixer.root.position.set(5.9, 0, 0.2); st.sunAt(day, 1, 1, 0); frm.visible = wet.visible = true; wet.scale.y = Math.max(0.04, 0.62 * u); wet.position.set(0, 0.31 * u + 0.02, 0); glob.forEach((m, i) => { const q = (t * 1.6 + i / 18) % 1; m.visible = true; m.position.set(0.15 - 0.4 * q + (rnd(i) - 0.5) * 0.4, 1.0 - 0.75 * q * q, 0.2 + (rnd(i + 5) - 0.5) * 0.5); }); };
  shot('pour', L(2) - 0.05, (t) => { pour(t, L(2) + 0.1); const w = man(sue, day, -2.8, 1.9, 1.2); w.armR.rotation.x = -1.4 + 0.3 * Math.sin(t * 8); mv(C(-0.35, 22, 8.5, [2.4, 0.9, 0], 40), C(-0.2, 20, 7.4, [2.2, 0.8, 0], 40), t, L(2), 2); end(day); });
  fx(L(2) + 0.1, 'slosh', 0.8); fx(L(2, 'bolt'), 'gravel', 0.4);
  shot('wide30', L(2, 'thirty') - 0.45, (t) => {
    const a = L(2, 'thirty') - 0.35; put(day, 1, 4); k.root.position.y = 0.7; k.foot.position.y = 0; const h = drop(t, a, 0.3); k.secs.forEach((s) => (s.position.y += h * 5)); k.top.position.y += h * 5; man(joe, day, 3.0, 1.6, -0.5); mv(C(0.55, 14, 5.2, [0.1, 0.8, 0], 50), C(0.35, 12.5, 4.2, [0.1, 0.7, 0], 50), t, a, 2.4); end(day);
    const kk = clamp(spring(t, L(2, 'thirty'), 2.3, 9), 0, 1.1); if (kk > 0.02) { const A = st.px(k.foot, [-1.8, -0.35, 1.9]), B = st.px(k.foot, [1.8, -0.35, 1.9]); const m = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2]; for (const [w, c] of [[20, '#1b1830'], [9, '#FFD23F']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(lerp(m[0], A[0], kk), lerp(m[1], A[1], kk)); ctx.lineTo(lerp(m[0], B[0], kk), lerp(m[1], B[1], kk)); ctx.stroke(); } O.text('30 FEET', m[0], m[1] + 80, 92, {scale: kk, color: '#FFD23F'}); }
  });
  fx(L(2, 'thirty') - 0.1, 'thud', 1); fx(L(2, 'thirty') + 0.2, 'clunk', 0.6);
  shot('tons', L(2, 'four') - 0.05, (t) => { put(day, 1); k.yaw(-0.5); k.root.position.y = 0.6; const q = squash(t, L(2, 'pounds'), 0.05); k.root.scale.set(1 + q, 1 - q, 1 + q); mv(C(-0.5, 16, 0.7, [0.6, 2.2, 0], 46), C(-0.3, 15, 0.9, [0.6, 2.2, 0], 46), t, L(2, 'four'), 3); end(day); if (t < L(2, "that's")) badge('400,000 LB', 540, 420, 150, L(2, 'four') + 0.1, t); label('THE FOUNDATION', L(2, "that's") + 0.05, t, 440, k.foot, [0, -0.3, 1.85], 84); });
  fx(L(2, 'four') + 0.1, 'thump', 0.9); fx(L(2, "that's") + 0.1, 'ding', 0.5);

  /* 3. it bends */
  const bend = (t, a) => 0.42 * ease(t, a, 1.2) + 0.03 * Math.sin(t * 9) * ease(t, a, 1.2);
  shot('bend', L(3) - 0.05, (t) => { const b = bend(t, L(3, 'pulls') - 0.3); put(day, 1); k.yaw(0); k.stack(6, b); k.hook(5.4, 3.0, 'beams'); mv(C(0, 30, 5, [2.4, 4.9, 0]), C(0, 27, 4.5, [2.8, 4.6, 0]), t, L(3), 2.6); end(day); badge('CREEEAK', 540, 420, 130, L(3, 'bends') - 0.1, t, {rot: 0.05, color: PINK}); });
  fx(L(3, 'pulls'), 'strain', 0.8); fx(L(3, 'bends'), 'squeak', 0.7);
  shot('rod', L(3, 'like') - 0.03, (t) => {
    rodG.visible = fsh.visible = line.visible = true; st.sunAt(labB, 1, 2, 0); let x = -2.6, y = 0.6; const b = 1.7 + 0.12 * Math.sin(t * 11); rodSegs.forEach((m, i) => { const a = 0.15 + b * (i / 11) ** 1.6; m.position.set(x + Math.sin(a) * 0.26, y + Math.cos(a) * 0.26, 0); m.rotation.set(0, 0, -a); x += Math.sin(a) * 0.52; y += Math.cos(a) * 0.52; });
    const fy = 1.35 + 0.25 * Math.sin(t * 11); line.position.set(x, (y + fy + 0.4) / 2, 0); line.scale.y = Math.max(0.1, y - fy - 0.4); fsh.position.set(x, fy, 0); fsh.rotation.set(0, 0, 1.2 + 0.5 * Math.sin(t * 22)); const w = man(joe, labB, -2.9, 0.3, 0.8, 1.35); w.armR.rotation.x = w.armL.rotation.x = -1.2; mv(C(0.05, 19, 4, [-0.7, 2.4, 0]), C(0, 17.5, 3.4, [-0.6, 2.3, 0]), t, L(3, 'like'), 1.3); end(labB);
  });
  fx(L(3, 'fishing'), 'boing', 0.5); fx(L(3, 'rod'), 'splash', 0.5);

  /* 4. counterweight */
  shot('short', L(4) - 0.05, (t) => { const a = L(4, 'build'), q = 1 - outCubic(prog(t, a, 0.7)); put(day, 2); k.yaw(0); k.stack(6, 0.4 * (1 - 0.25 * ease(t, a + 0.5, 0.5))); k.hook(5.4, 3, 'beams'); k.back.position.set(-9 * q, 0.36 + 2 * q, 0); k.back.rotation.z = 0.5 * q; k.slabs.forEach((s) => (s.visible = false)); mv(C(-0.25, 27, 8, [0.2, 6.2, 0]), C(-0.35, 24, 9, [0.2, 6.4, 0]), t, L(4), 2, t > a + 0.7 ? 0.1 * Math.exp(-7 * (t - a - 0.7)) : 0); end(day); });
  fx(L(4, 'build') + 0.1, 'whoosh', 0.6); fx(L(4, 'build') + 0.65, 'clunk', 0.9);
  shot('slabs', L(4, 'and') - 0.05, (t) => { const a = L(4, 'giant') - 0.35; put(day, 2); k.yaw(0); let n = 0; k.slabs.forEach((s, i) => { const h = drop(t, a + i * 0.36, 0.26); s.visible = t > a + i * 0.36 - 0.02; s.position.y = -0.15 + h * 5; n += clamp((t - a - i * 0.36 - 0.26) * 6); }); k.stack(6, 0.3 * (1 - n / 4) + 0.0); k.hook(5.4, 3, 'beams'); const c = k.top.position; mv(C(-0.7, 12, c.y + 3.4, [-1.9, c.y + 0.5, 0], 40), C(-0.45, 11.5, c.y + 2.6, [-1.9, c.y + 0.4, 0], 40), t, L(4, 'and'), 2.2); end(day); });
  [0, 1, 2, 3].forEach((i) => fx(L(4, 'giant') - 0.35 + i * 0.36 + 0.26, 'thud', 0.7));
  shot('balance', L(4, 'their') - 0.05, (t) => { const s = 0.06 * Math.sin((t - L(4, 'their')) * 6) * Math.exp(-1.4 * Math.max(0, t - L(4, 'their'))); put(day, 2); k.yaw(0); k.stack(6, s); k.hook(5.4, 3, 'beams'); const g = 1 + 0.08 * Math.sin(t * 7); pullF.visible = pullB.visible = t < L(4, "that's"); pullB.position.set(-3, 5.9, 1); pullF.position.set(3.4, 5.9, 1.2); pullB.scale.setScalar(Math.max(0.01, clamp(spring(t, L(4, 'weight'), 2.4, 9), 0, 1.1)) * g); pullF.scale.setScalar(Math.max(0.01, clamp(spring(t, L(4, 'opposite'), 2.4, 9), 0, 1.1)) * g); mv(C(0.05, 32, 6, [2.1, 4.8, 0]), C(0, 30, 5.5, [2.1, 4.8, 0]), t, L(4, 'their'), 3); end(day); label('THE COUNTERWEIGHT', L(4, "that's") + 0.05, t, 440, k.back, [-2.8, 0.2, 0.5], 78); });
  fx(L(4, 'weight'), 'pop', 0.5); fx(L(4, 'opposite'), 'pop', 0.5); fx(L(4, "that's") + 0.1, 'ding', 0.5);

  /* 5. one spot, then the ring */
  const TOP = (d = 40) => ({p: [1.0, d, d * 0.42], q: [1.0, 0, 0.6], fov: 34});
  shot('onespot', L(5) - 0.05, (t) => { put(day, 2); k.yaw(-0.5); k.hook(5.4, 5.2, null); dotM.visible = true; dotM.position.set(5.4 * Math.cos(0.5), 0.05, 5.4 * Math.sin(0.5)); const q = clamp(spring(t, L(5, 'one') - 0.1, 2.4, 9), 0.01, 1.2); dotM.scale.set(q, 1, q); piles.forEach((m) => (m.visible = true)); const w = man(bob, day, -4.2, 3.4, 0.6); w.armR.rotation.x = w.armL.rotation.x = -2.6 + 0.3 * Math.sin(t * 12); mv(C(0.3, 33, 17, [1.2, 3.0, 0.6]), C(0.2, 30, 17, [1.2, 2.8, 0.6]), t, L(5), 2.1); end(day); badge('ONE SPOT', 540, 420, 140, L(5, 'one'), t, {color: PINK}); });
  fx(L(5, 'one'), 'buzz', 0.4);
  shot('ring', L(5, 'so') - 0.05, (t) => { const a = L(5, 'ring') - 0.35, h = drop(t, a, 0.3); put(day, 3); k.yaw(0.9 + 0.8 * Math.max(0, t - L(5, 'gears') + 0.1)); const up = t < a ? 1.6 : 1.6 * (1 - clamp((t - a - 0.3) / 0.25)); k.cab.visible = false; k.ring.visible = t > a - 0.02; k.ring.position.y = h * 3; k.slew.position.y = 0.22 + up; mv(C(0.35, 9.5, Y0 + 3.4, [0.2, Y0 + 0.4, 0], 40), C(0.75, 8, Y0 + 2.4, [0.1, Y0 + 0.25, 0], 38), t, L(5, 'so'), 3.4); end(day); label('THE SLEWING RING', L(5, "that's") + 0.05, t, 430, k.ring, [0.3, 0.1, 0.72], 82); });
  fx(L(5, 'ring') - 0.05, 'clunk', 0.9); fx(L(5, 'gears'), 'motorup', 0.5); fx(L(5, "that's") + 0.1, 'ding', 0.5);

  /* 6. circle, then everything inside it */
  shot('circle', L(6) - 0.05, (t) => { put(day, 3); const u = ease(t, L(6), 1.5); k.yaw(-u * 2 * PI); k.hook(5.4, 5.2, null); spot.visible = true; spot.geometry.setDrawRange(0, Math.floor(spot.geometry.index.count * 1)); piles.forEach((m) => (m.visible = true)); st.move(TOP(42), TOP(38), u, 0, t); end(day); badge('A CIRCLE', 540, 400, 130, L(6, 'circle'), t, {color: PINK}); });
  fx(L(6), 'whirl', 0.5);
  shot('inside', L(6, 'but') - 0.05, (t) => { put(day, 3); k.yaw(-0.9 - 0.25 * (t - 37)); k.hook(5.4, 5.6, null); spot.visible = true; piles.forEach((m, i) => { m.visible = true; m.position.y = 0.3 + 0.35 * Math.abs(Math.sin(t * 7 + i)); }); const w = man(joe, day, 1.7, 2.3, 0.2, 1.1); w.armR.rotation.x = w.armL.rotation.x = -2.7 + 0.3 * Math.sin(t * 14); mv(C(0.5, 17, 9, [1.0, 1.2, 1.2], 40), C(0.2, 15, 7.5, [1.0, 1.0, 1.2], 40), t, L(6, 'but'), 2.4); end(day); O.text('?', 830, 520, 300, {scale: clamp(spring(t, L(6, 'everything'), 2.4, 8), 0.01, 1.2), color: '#FFD23F', rot: 0.12}); });
  fx(L(6, 'everything'), 'blink', 0.6);
  shot('cart', L(6, 'so') - 0.05, (t) => { const a = L(6, 'little') - 0.1, h = 1 - outCubic(prog(t, a - 0.5, 0.6)); put(day, 4); k.yaw(-0.35); const r = 3.6 + 1.9 * ease(t, a + 0.2, 0.9) - 2.0 * ease(t, a + 1.15, 0.9); k.hook(r, 2.4, null, 0.12 * Math.sin(t * 5)); k.cart.position.x += 7 * h; const cy = Y0 + 0.5; mv({p: [6.5, cy - 0.6, 10.5], q: [4.3, cy - 0.7, 1.4], fov: 45}, {p: [5.4, cy - 1.4, 10], q: [4.3, cy - 0.8, 1.4], fov: 45}, t, L(6, 'so'), 2.6); end(day); label('THE TROLLEY', L(6, "that's") + 0.05, t, 430, k.cartB, [0, -0.1, 0.4], 88); });
  fx(L(6, 'cart') - 0.4, 'whoosh', 0.5); fx(L(6, 'cart'), 'click', 0.6); fx(L(6, "that's") + 0.1, 'ding', 0.5);
  shot('fill', L(6, 'trolley') + 0.36, (t) => { const a = L(6, 'trolley') + 0.36; put(day, 4); k.yaw(-(t - a) * 5); const u = prog(t, a, 0.6); k.hook(lerp(7.4, 1.6, 0.5 + 0.5 * Math.sin(t * 7)), 5.2, null); disc.visible = true; disc.scale.set(1, 1, 1).multiplyScalar(Math.max(0.05, outCubic(u))); piles.forEach((m) => (m.visible = true)); st.move(TOP(40), TOP(37), u, 0, t); end(day); });
  fx(L(6, 'trolley') + 0.4, 'pop', 0.6);

  /* 7. milk */
  const milkman = (t, arm, trem) => { const w = man(bob, lab, 0, 0, 0.0, 2.0); w.armR.rotation.x = arm + trem * 0.07 * Math.sin(t * 46); w.armL.rotation.x = 0.15; w.head.rotation.x = 0.12; w.top.rotation.x = -0.12 * trem; jugH.visible = true; jugH.rotation.x = -w.armR.rotation.x - w.top.rotation.x; st.sunAt(lab, 0, 1, 0); };
  shot('milk', L(7) - 0.05, (t) => { milkman(t, -1.25, 0); bob.userData.armR.scale.y = 0.62; jugH.scale.setScalar(clamp(spring(t, L(7, 'gallon') - 0.2, 2.4, 9), 0.01, 1.15)); mv(C(1.15, 13, 4, [0.1, 2.1, 0.6], 32), C(1.2, 11.5, 3.6, [0.1, 2.2, 0.7], 32), t, L(7), 3); end(lab); badge('EASY', 540, 420, 180, L(7, 'easy'), t, {color: GRN}); });
  fx(L(7, 'gallon'), 'pop', 0.5); fx(L(7, 'easy'), 'ding', 0.4);
  shot('milkout', L(7, 'now') - 0.05, (t) => { const u = ease(t, L(7, 'straight') - 0.2, 0.5); milkman(t, lerp(-1.25, -1.57, u), u); bob.userData.armR.scale.y = lerp(0.62, 1.15, u); sweat.forEach((m, i) => { const q = (t * 1.3 + i / 6) % 1; m.visible = u > 0.9; m.position.set(0.3, 3.9 + 0.5 * q - 1.4 * q * q, 0.2 - 1.3 * q * (i % 2 ? 1 : 0.6)); }); mv(C(1.45, 13.5, 3.2, [0, 2.1, 1.0]), C(1.5, 11.5, 2.8, [0, 2.2, 1.1]), t, L(7, 'now'), 2.4, 0.015 * u); end(lab); badge('SAME MILK!', 540, 420, 140, L(7, 'same'), t); });
  fx(L(7, 'straight'), 'strain', 0.6); fx(L(7, 'same'), 'wobble', 0.6);

  /* 8. twelve near, three far */
  shot('near', L(8) - 0.05, (t) => { put(day, 4); k.yaw(0); const u = ease(t, L(8, 'lifts') - 0.2, 0.9); k.hook(2.4, 4.6 - 1.6 * u, 'block'); k.stack(6, 0.03); mv(C(0.1, 27, 4, [1.6, 4.9, 0]), C(0.05, 24, 3.6, [1.8, 5.0, 0]), t, L(8), 3.4); end(day); badge('12 TONS', 540, 420, 160, L(8, 'twelve'), t, {color: GRN}); });
  fx(L(8, 'lifts'), 'motorup', 0.5); fx(L(8, 'twelve'), 'thump', 0.8);
  shot('far', L(8, 'but') - 0.05, (t) => { put(day, 4); k.yaw(-0.75); k.hook(7.5, 3.0, 'block', 0.05 * Math.sin(t * 5)); k.load.scale.setScalar(0.63); k.stack(6, 0.05 + 0.02 * Math.sin(t * 6)); mv(C(0.35, 17, 4.2, [3.6, 5.6, 3.2], 40), C(0.25, 14.5, 3.8, [3.9, 5.7, 3.6], 40), t, L(8, 'but'), 1.8); end(day); k.load.scale.setScalar(1); badge('3 TONS', 540, 420, 160, L(8, 'three'), t, {color: PINK}); });
  fx(L(8, 'but'), 'whoosh', 0.4); fx(L(8, 'three'), 'pop', 0.6);

  /* 9. limiter */
  const gauge = (v, kk) => { if (kk < 0.02) return; ctx.save(); ctx.translate(540, 560); ctx.scale(kk, kk); ctx.lineCap = 'butt'; ctx.strokeStyle = '#1b1830'; ctx.lineWidth = 96; ctx.beginPath(); ctx.arc(0, 0, 230, PI * 1.0 - 0.06, PI * 2 + 0.06); ctx.stroke(); [['#35c26b', 0, 0.55], ['#FFD23F', 0.55, 0.8], ['#ff4b4b', 0.8, 1]].forEach(([c, a, b]) => { ctx.strokeStyle = c; ctx.lineWidth = 70; ctx.beginPath(); ctx.arc(0, 0, 230, PI + a * PI, PI + b * PI); ctx.stroke(); }); ctx.rotate(PI + v * PI); ctx.fillStyle = '#1b1830'; ctx.beginPath(); ctx.moveTo(-20, -26); ctx.lineTo(212, 0); ctx.lineTo(-20, 26); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.moveTo(-8, -13); ctx.lineTo(180, 0); ctx.lineTo(-8, 13); ctx.fill(); ctx.fillStyle = '#1b1830'; ctx.beginPath(); ctx.arc(0, 0, 36, 0, 7); ctx.fill(); ctx.restore(); };
  shot('sensor', L(9) - 0.05, (t) => { put(day, 5); k.yaw(-0.35); const a = L(9, 'sensor') - 0.25, h = drop(t, a, 0.3); k.lim.position.y = 0.95 + 4 * h; k.lim.scale.setScalar(1.35); k.hook(2.6 + 1.2 * ease(t, L(9, 'how'), 1), 2.6, 'block'); const c = [1.4, Y0 + 0.9, 0.7]; mv(C(0.15, 8.6, Y0 + 1.8, c, 42), C(0.0, 8, Y0 + 1.3, c, 42), t, L(9), 3.2); end(day); gauge(0.12 + 0.36 * ease(t, L(9, 'weight') - 0.1, 0.4) + 0.22 * ease(t, L(9, 'how'), 0.8) + 0.01 * Math.sin(t * 20), clamp(spring(t, L(9, 'checks') - 0.1, 2.4, 9), 0, 1.1)); });
  fx(L(9, 'sensor') + 0.05, 'clunk', 0.8); fx(L(9, 'checks'), 'beep', 0.4); fx(L(9, 'how'), 'motorup', 0.4);
  shot('stop', L(9, 'and') - 0.02, (t) => { const a = L(9, 'stops') - 0.05, on = t > a; put(day, 5); k.yaw(0); const r = lerp(3.6, 5.0, clamp((t - L(9, 'and') + 0.2) / (a - L(9, 'and') + 0.2))); k.hook(r, 3, 'block', on ? 0.22 * Math.sin((t - a) * 6) * Math.exp(-1.6 * (t - a)) : -0.05); k.stack(6, 0.1); k.lim.scale.setScalar(1.9); k.lamp(on && Math.sin(t * 22) > -0.3); mv(C(-0.05, 27, 4.6, [2.4, 5.2, 0]), C(0, 25, 4.6, [2.4, 5.2, 0]), t, L(9, 'and'), 2.6); end(day); if (t < L(9, "that's")) badge('STOP', 540, 420, 200, a, t, {color: '#ff6b6b'}); label('LOAD MOMENT LIMITER', L(9, "that's") + 0.05, t, 440, k.lim, [0, 0.1, 0.1], 76); });
  fx(L(9, 'stops'), 'buzz', 0.7); fx(L(9, 'stops') + 0.05, 'brake', 0.5); fx(L(9, "that's") + 0.1, 'ding', 0.5);

  /* 10. the building wins */
  shot('grow', L(10) - 0.05, (t) => { put(day, 5); k.yaw(-0.15); k.hook(5, 3, 'beams'); bA.visible = true; const f = 3 + 6 * clamp((t - L(10, 'then')) / 1.7); bA.userData.set(Math.floor(f) + clamp((f % 1) * 1.6)); mv(C(0.25, 33, 6, [1.6, 5.6, 0]), C(0.15, 36, 6.5, [1.6, 6.6, 0]), t, L(10), 2.4); end(day); badge('UH-OH', 540, 330, 150, L(10, 'taller') + 0.15, t, {color: PINK}); });
  [0, 1, 2, 3, 4, 5].forEach((i) => fx(L(10, 'then') + 0.25 + i * 0.285, 'pop', 0.45));
  shot('bigger', L(10, 'so') - 0.05, (t) => { put(day, 5); k.yaw(-0.5); k.root.position.x = -4.5; [[big1, L(10, 'raise') - 0.1, 1.55, 0.6, -7], [big2, L(10, 'raise') + 0.35, 2.3, 9.5, -16]].forEach(([c, a, s, x, z]) => { c.parts(5); c.yaw(-0.5); const h = drop(t, a, 0.3); c.root.visible = t > a - 0.02; c.root.position.set(x, 0.3 + h * 16, z); c.root.scale.setScalar(s); }); mv(C(0, 32, 5, [-0.5, 6, 0]), C(0, 45, 7, [1, 9, 0]), t, L(10, 'so') + 0.2, 1.8); end(day); cross(t, L(10, 'no'), 640, 620, 170); });
  fx(L(10, 'raise') + 0.2, 'thud', 0.8); fx(L(10, 'raise') + 0.65, 'thud', 1); fx(L(10, 'no'), 'buzz', 0.6);

  /* 11. it lifts itself */
  shot('itself', L(11) - 0.05, (t) => { const u = ease(t, L(11, 'lifts') - 0.1, 0.8); put(day, 6); k.yaw(-0.3); k.stack(6, 0, 1.25 * u); k.jack(1.25 * u); k.hook(4.6, 2.6, 'sec'); bA.visible = true; bA.userData.set(9); mv(C(-0.45, 20, 1.6, [1, 7.0, 0], 44), C(-0.3, 18, 1.8, [1, 7.6, 0], 44), t, L(11), 1.4); end(day); badge('IT LIFTS ITSELF!', 540, 330, 104, L(11, 'itself') - 0.1, t, {color: GRN}); });
  fx(L(11, 'lifts'), 'motorup', 0.6); fx(L(11, 'itself'), 'ding', 0.5);
  shot('cage', L(11, 'a') - 0.05, (t) => { const a = L(11, 'grabs') - 0.35, h = 1 - outCubic(prog(t, a - 0.3, 0.6)), g = 1.25 * ease(t, L(11, 'push') - 0.1, 1.0); put(day, 6); k.yaw(-0.3); k.stack(6, 0, g); k.jack(g); k.cage.position.y = -9 * h; const c = [0, Y0 - 0.6, 0]; mv(C(-0.6, 13, Y0 + 1.6, c, 40), C(-0.35, 12, Y0 + 0.6, [0, Y0 - 0.1, 0], 40), t, L(11, 'a'), 3.4); end(day); badge('GOING UP', 540, 400, 120, L(11, 'up') - 0.35, t, {color: GRN}); });
  fx(L(11, 'grabs'), 'clunk', 0.9); fx(L(11, 'push'), 'strain', 0.6); fx(L(11, 'up') - 0.1, 'hiss', 0.5);
  shot('slide', L(11, 'and') - 0.05, (t) => { const a = L(11, 'slide') - 0.1, u = smooth(prog(t, a, L(11, 'gap') - a)), inn = t > L(11, 'gap'); const g = inn ? 1.25 - 1.25 * 1 : 1.25; put(day, 6); k.yaw(-0.3); if (inn) { k.stack(7, 0, 0.1 * (1 - clamp((t - L(11, 'gap')) * 5))); } else { k.stack(6, 0, g); k.jack(g); loose.visible = true; loose.position.set(0, Y0 + 0.05, 5.5 * (1 - u)); } const c = [0, Y0 + 0.3, 0]; mv(C(0.75, 12.5, Y0 + 2.4, c, 40), C(0.6, 11.5, Y0 + 2.0, c, 40), t, L(11, 'and'), 3.4, inn ? 0.08 * Math.exp(-8 * (t - L(11, 'gap'))) : 0); end(day); label('THE CLIMBING FRAME', L(11, "that's") + 0.05, t, 420, k.cage, [0.66, -1.0, 0.66], 78); });
  fx(L(11, 'slide'), 'squeak', 0.4); fx(L(11, 'gap'), 'thud', 0.9); fx(L(11, "that's") + 0.1, 'ding', 0.5);

  /* 12. sway + tie-in */
  shot('climb', L(12) - 0.05, (t) => { const f = 7 + 4 * clamp((t - L(12, 'keep')) / 0.95), n = Math.floor(f); put(day, 6, n); k.yaw(-0.3); k.stack(n, 0, 0); k.top.position.y += (f % 1) * H; k.hook(5, 3, null); bA.visible = true; bA.userData.set(9); mv(C(0.2, 34, 5, [1.6, 6.6, 0]), C(0.1, 39, 6, [1.6, 8.2, 0]), t, L(12), 1.1); end(day); });
  [0, 1, 2, 3].forEach((i) => fx(L(12, 'keep') + 0.22 + i * 0.24, 'click', 0.6));
  shot('sway', L(12, 'and') - 0.05, (t) => { const s = 0.34 * Math.sin((t - L(12, 'and')) * 4.4) * ease(t, L(12, 'and'), 0.5); put(day, 6, 11); k.yaw(-0.3); k.stack(11, s); k.hook(5, 3, null, 0.3 * Math.sin(t * 3)); bA.visible = true; bA.userData.set(8); windD(t, true, 14); mv(C(-0.3, 30, 3, [1.0, 8.6, 0], 42), C(-0.3, 28, 3, [1.0, 8.8, 0], 42), t, L(12, 'and'), 1.8); end(day); badge('WHOA', 540, 330, 170, L(12, 'sway') - 0.1, t, {rot: 0.06, color: PINK}); });
  fx(L(12, 'and'), 'wind', 0.6); fx(L(12, 'sway'), 'wobble', 0.6);
  shot('tie', L(12, 'so') - 0.05, (t) => { put(day, 7, 11); k.yaw(-0.3); bA.visible = true; bA.userData.set(8); const y = 8 * H; k.hook(6.8, 1.2, null); k.tie.position.y = y; const a = L(12, 'strap') - 0.15, u = outCubic(prog(t, a, 0.45)); k.tieArms.scale.z = Math.max(0.05, u); k.tie.scale.setScalar(1); mv(C(1.05, 12, y + 3.4, [0, y + 0.2, -1.2], 40), C(0.8, 11, y + 2.6, [0, y + 0.1, -1.2], 40), t, L(12, 'so'), 2, t > a + 0.45 ? 0.07 * Math.exp(-7 * (t - a - 0.45)) : 0); end(day); });
  fx(L(12, 'strap') + 0.25, 'clunk', 1); fx(L(12, 'building'), 'snap', 0.5);
  shot('tied', L(12, "that's") - 0.05, (t) => { put(day, 7, 11); k.yaw(-0.3); k.tie.position.y = 8 * H; k.hook(5, 3, 'beams'); bA.visible = true; bA.userData.set(8); mv(C(0.45, 38, 9, [1.4, 7.8, 0]), C(0.4, 36, 9, [1.4, 7.8, 0]), t, L(12, "that's"), 1.2); end(day); label('THE TIE-IN', L(12, "that's") + 0.05, t, 400, k.tie, [0.6, 0, 0.6], 92); });
  fx(L(12, "that's") + 0.1, 'ding', 0.5);

  /* 13. storm */
  const full = (scene, b, y = -0.3) => { put(scene, 7, 11); k.yaw(y); k.tie.position.y = 8 * H; b.visible = true; b.userData.set(8); };
  shot('home', L(13) - 0.05, (t) => { full(eve, bE); k.hook(5, 3, null); mv(C(0.3, 37, 7, [1.4, 7.6, 0]), C(0.2, 35, 6.5, [1.4, 7.6, 0]), t, L(13), 1.1); end(eve); badge('PERFECT.', 540, 330, 150, L(13), t, {color: GRN}); });
  fx(L(13), 'ding', 0.5);
  shot('leave', L(13, 'until') - 0.05, (t) => { full(eve, bE); const u = t - L(13, 'until'); [[bob, 0], [joe, 1.5], [sue, 3]].forEach(([w, d], i) => { const x = 1.6 - d * 0.9 + u * 2.6, m = man(w, eve, x, 6 + i * 0.35, PI / 2, 1.15, 0.12 * Math.abs(Math.sin(t * 8 + i))); m.armR.rotation.x = Math.sin(t * 8 + i) * 0.8; m.armL.rotation.x = -Math.sin(t * 8 + i) * 0.8; if (i === 2) m.armL.rotation.set(0, 0, -2.6 + 0.4 * Math.sin(t * 12)); }); mv({p: [2.6, 2.0, 16], q: [2.0, 2.6, 0], fov: 38}, {p: [3.6, 2.0, 15.4], q: [2.9, 2.6, 0], fov: 38}, t, L(13, 'until'), 1.6); end(eve); });
  fx(L(13, 'until') + 0.1, 'tick', 0.4); fx(L(13, 'goes'), 'tick', 0.4); fx(L(13, 'home'), 'click', 0.5);
  shot('storm', L(13, 'and') - 0.05, (t) => { full(storm, bS, -0.2 + 0.02 * Math.sin(t * 13)); k.hook(3, 1.2, null, 0.35 + 0.1 * Math.sin(t * 6)); windS(t, true, 26); mv(C(0.05, 38, 6, [1.8, 7.8, 0]), C(0, 35, 6, [2.0, 8.2, 0]), t, L(13, 'and'), 2.6, 0.05); end(storm); const kk = clamp(spring(t, L(13, 'two') - 0.1, 2.3, 9), 0, 1.1); if (kk > 0.02) { const A = st.px(k.jib, [0, 1.6, 0]), B = st.px(k.jib, [JIB, 1.6, 0]); for (const [w, c] of [[20, '#1b1830'], [9, '#FFD23F']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(...A); ctx.lineTo(lerp(A[0], B[0], kk), lerp(A[1], B[1], kk)); ctx.stroke(); } O.text('200 FEET', 640, Math.min(A[1], B[1]) - 90, 118, {scale: kk, color: '#FFD23F'}); } });
  fx(L(13, 'and'), 'wind', 0.9); fx(L(13, 'hits'), 'thump', 0.8);
  shot('lockq', L(13, 'so') - 0.05, (t) => { full(storm, bS, -0.35); const a = L(13, 'lock') - 0.1, h = drop(t, a, 0.3); k.lock.visible = true; k.lock.scale.setScalar(1.6); k.lock.position.y = 0.5 + h * 5; windS(t, true, 22); const y = k.top.position.y + 0.9; mv(C(-0.3, 10, y + 1.4, [0.3, y, 0], 40), C(-0.2, 9, y + 1.0, [0.3, y, 0], 40), t, L(13, 'so'), 1.6); end(storm); k.lock.scale.setScalar(1); k.lock.position.y = 0.5; badge('LOCK IT?', 540, 400, 150, L(13, 'tight') - 0.1, t); });
  fx(L(13, 'lock') + 0.2, 'clunk', 1); fx(L(13, 'right'), 'blink', 0.5);

  /* 14. let go */
  shot('wrong', L(14) - 0.05, (t) => { full(storm, bS, -1.2); k.lock.visible = true; k.lock.scale.setScalar(2); k.stack(11, 0.05 * Math.sin(t * 16)); windS(t, true, 26); mv(C(-0.1, 25, 6, [1, 10.2, 0]), C(-0.1, 21, 6, [1, 10.6, 0]), t, L(14), 0.8, 0.08); end(storm); k.lock.scale.setScalar(1); cross(t, L(14), 540, 640, 230); });
  fx(L(14) + 0.02, 'buzz', 0.9);
  shot('letgo', L(14, 'you') - 0.05, (t) => { full(storm, bS, -0.2 - 0.5 * ease(t, L(14, 'go'), 1)); const a = L(14, 'let'), u = Math.max(0, t - a); k.lock.visible = true; k.lock.scale.setScalar(1.6); k.lock.position.set(u * 5, 0.5 + u * 5 - 9 * u * u, 0.95 + u * 6); k.lock.rotation.set(u * 6, u * 5, u * 4); windS(t, true, 24); const y = k.top.position.y + 0.9; mv(C(0.5, 11, y + 1.2, [0.2, y, 0], 40), C(0.4, 12.5, y + 1.6, [0.3, y + 0.3, 0], 40), t, L(14, 'you'), 1); end(storm); k.lock.scale.setScalar(1); k.lock.position.set(0, 0.5, 0.95); k.lock.rotation.set(0, 0, 0); badge('LET GO!', 540, 400, 190, L(14, 'go') - 0.1, t, {color: GRN}); });
  fx(L(14, 'let'), 'snap', 0.8); fx(L(14, 'go'), 'ding', 0.6);
  shot('brake', L(14, 'release') - 0.15, (t) => { const a = L(14, 'release') + 0.05, u = clamp(spring(t, a, 2.2, 8), 0, 1.1), y = 0.5 + 1.0 * Math.max(0, t - a - 0.2); full(storm, bS, y); pads.forEach((g) => { g.visible = true; g.userData.m.position.x = g.userData.s * (0.98 + 0.8 * u); g.userData.m.material = toon(u > 0.5 ? 0x35c26b : 0xff4b4b, {glow: 0.3}); }); k.cab.visible = false; const c = k.top.position.y + 0.55; mv(C(-0.05, 7.6, c + 2.6, [0, c, 0], 42), C(0.1, 7, c + 2.2, [0, c, 0], 42), t, a, 1.4); end(storm); k.cab.visible = true; badge('BRAKE OFF', 540, 400, 140, L(14, 'brake') - 0.25, t, {color: GRN}); });
  fx(L(14, 'release') + 0.05, 'hiss', 0.8); fx(L(14, 'release') + 0.1, 'clunk', 0.7);
  shot('vane', L(14, 'and') - 0.05, (t) => { const a = L(14, 'arm') - 0.2, u = t - a, y = u < 0 ? -2.3 : -2.3 * Math.exp(-1.9 * u) * Math.cos(1.9 * u); full(storm, bS, y); k.hook(3, 1.2, null, 0.25); windS(t, true, 24); mv(C(-0.15, 38, 10, [1.6, 7.8, 0]), C(-0.05, 36, 9, [1.8, 7.9, 0]), t, L(14, 'and'), 1.8); end(storm); badge('WITH THE WIND', 540, 330, 112, L(14, 'wind') - 0.2, t, {color: GRN}); });
  fx(L(14, 'arm'), 'whoosh', 0.8); fx(L(14, 'and'), 'wind', 0.7);
  shot('rooster', L(14, 'like') - 0.03, (t) => { roost.visible = true; const u = t - L(14, 'like'); roost.userData.turn.rotation.y = PI + 1.6 * Math.exp(-3 * u) * Math.cos(5 * u); roost.position.set(0, 2.4, 0); windP(t, true, 20); st.sunAt(labP, 0, 2, 0); mv(C(0.15, 14, 4.2, [0, 3.2, 0]), C(0.05, 12.5, 3.8, [0, 3.3, 0]), t, L(14, 'like'), 1.2); end(labP); });
  fx(L(14, 'weather'), 'squeak', 0.5);
  shot('down', L(14, 'locked') - 0.05, (t) => { const a = L(14, 'been') - 0.1, u = clamp((t - a) / 0.75), an = 0.78 * u * u + (u >= 1 ? 0.05 * Math.sin((t - a - 0.75) * 22) * Math.exp(-6 * (t - a - 0.75)) : 0); k2.parts(5, 7); k2.yaw(0.0); k2.lock.visible = true; k2.lock.scale.setScalar(1.8); k2.hook(3, 1, null, an); if (u <= 0) { k2.stack(7, 0.06 * Math.sin(t * 17)); } fall(k2, an, 1.8); puff(dustS, t, a + 0.72, 9, 6); windS(t, true, 28); st.sunAt(storm, 2, 5, 0); mv(C(0.05, 33, 5, [2.8, 5.2, 0]), C(0, 34, 5, [3.4, 4.9, 0]), t, L(14, 'locked'), 1.6, u >= 1 ? 0.3 * Math.exp(-5 * (t - a - 0.75)) : 0.04); end(storm); badge('LOCKED', 540, 400, 170, L(14, 'locked'), t, {color: '#ff6b6b'}); });
  fx(L(14, 'cranes'), 'strain', 0.6); fx(L(14, 'knocked') + 0.35, 'thud', 1); fx(L(14, 'knocked') + 0.38, 'crunch', 0.9);

  /* 15. not haunted */
  shot('night', L(15) - 0.05, (t) => { full(night, bN, -0.4 - 0.5 * (t - 98)); k.hook(3, 1.2, null, 0.05 * Math.sin(t * 2)); mv(C(0.1, 40, 5, [0.6, 8.6, 0]), C(0.05, 37, 5, [0.8, 8.8, 0]), t, L(15), 1.8); end(night); });
  fx(L(15), 'wind', 0.4); fx(L(15, 'crane'), 'squeak', 0.4);
  shot('ghost', L(15, 'with') - 0.05, (t) => { full(night, bN, -0.2); const c = k.cab.getWorldPosition ? null : null; void c; k.root.updateMatrixWorld(true); const p = k.cab.localToWorld(new THREE.Vector3(0.1, 0, 0)), a = L(15, 'inside') + 0.15, u = clamp(spring(t, a, 2.2, 8), 0, 1.15), out = ease(t, L(15, 'haunted') + 0.25, 0.35); boo.visible = u > 0.02 && out < 0.98; boo.position.set(p.x + 0.4, p.y + 1.35 * u + 3 * out, p.z + 0.7); boo.rotation.set(0, 0.25 * Math.sin(t * 5), 0.12 * Math.sin(t * 6)); boo.scale.setScalar(Math.max(0.01, 1.05 * u * (1 - out))); mv(C(0.55, 9, p.y + 0.6, [p.x + 0.2, p.y + 0.7, p.z], 38), C(0.4, 8.2, p.y + 0.5, [p.x + 0.2, p.y + 0.8, p.z], 38), t, L(15, 'with'), 2.3); end(night); badge('NOBODY', 540, 400, 150, L(15, 'nobody'), t < a ? t : 0, {color: ICE}); badge('NOT HAUNTED', 540, 400, 128, L(15, 'not') - 0.05, t); });
  fx(L(15, 'inside') + 0.15, 'wobble', 0.7); fx(L(15, 'not'), 'pop', 0.6);
  shot('job', L(15, "it's", 2) - 0.05, (t) => { full(night, bN, 0.1 - 0.35 * (t - 102.5)); k.hook(3, 1.2, null); mv(C(-0.5, 24, 2.0, [1.6, 9.6, 0], 42), C(-0.42, 23, 2.0, [1.6, 9.9, 0], 42), t, L(15, "it's", 2), 1.4); end(night); badge('DOING ITS JOB', 540, 400, 118, L(15, 'doing'), t, {color: GRN}); });
  fx(L(15, 'job'), 'ding', 0.6);

  /* 16. recap + loop */
  shot('r1', L(16) - 0.05, (t) => { full(day, bA); k.foot.position.y = 0; k.root.position.y = 0.6; mv(C(0.6, 13, 3.4, [0.2, 0.9, 0], 42), C(0.5, 11.5, 2.9, [0.2, 0.8, 0], 42), t, L(16), 1.1); end(day); badge('HOLD THE GROUND', 540, 380, 98, L(16, 'ground') - 0.25, t); });
  fx(L(16, 'ground'), 'thump', 0.7);
  shot('r2', L(16, 'hold', 2) - 0.05, (t) => { full(day, bA); const y = 8 * H; mv(C(-0.9, 11, y + 1.4, [0, y + 0.2, -1.2], 42), C(-0.75, 10, y + 1.2, [0, y + 0.2, -1.2], 42), t, L(16, 'hold', 2), 1.2); end(day); badge('HOLD THE BUILDING', 540, 380, 90, L(16, 'building') - 0.25, t); });
  fx(L(16, 'building'), 'clunk', 0.7);
  shot('r3', L(16, 'and') - 0.05, (t) => { const u = t - L(16, 'and'); full(day, bA, -1.9 * Math.exp(-1.6 * u) * Math.cos(1.4 * u)); windD(t, true, 20); k.hook(3, 1.2, null, 0.15); mv(C(0.1, 37, 12, [1.4, 8, 0]), C(0.1, 35, 11, [1.6, 8, 0]), t, L(16, 'and'), 1.7); end(day); badge('LET GO OF THE WIND', 540, 260, 90, L(16, 'go') - 0.1, t, {color: GRN}); });
  fx(L(16, 'and'), 'whoosh', 0.7);
  const tL = L(16, 'and', 2);
  shot('loop', tL - 0.05, (t) => { hook(0); mv(C(0.35, 42, 9, [2, 5.4, 0]), HC[0], t, tL, duration - tL); end(day); });
  fx(tL, 'whoosh', 0.4);
  hum.push({name: 'wind', a: L(13, 'and'), b: L(15) - 0.1, gain: 0.5});
  return F.done();
};
