// "If you build a smartwatch, don't forget the green light": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, mesh, group, box, ball, cyl, ringGeo, W, H} from '../../lib/core.js';
import {workshop, pin} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {makeWatch, ORANGE} from './watch.js';
import {studio, park, phone, accelChip, gyroChip, skinCut, puck, spkCut, pump, dinner, sofa} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, UP = PI / 2 - 0.18;
  /* ---------- sets ---------- */
  const shop = st.scene('#4d8f9e', '#4d8f9e'); workshop(shop);
  const pk = st.scene('#7ec8f5', '#d8f2ff', {area: 13}); park(pk);
  const S = (a, b, o) => studio(st, a, b, o);
  const sTeal = S('#2a9d9a', '#1f7f86'), sGold = S('#ffd76a', '#f2b93a'), sOrange = S('#f6a24a', '#e2832f'), sNavy = S('#3b4a8c', '#2a356b'), sSky = S('#7ad0e6', '#4aa7c9'), sGreen = S('#57c08a', '#3a9d6c');
  const sPurple = S('#6a5acd', '#4b3fa6'), sPink = S('#f08db4', '#d96a98'), sWine = S('#b05a7a', '#8c4160', {area: 10}), sNavy2 = S('#44506e', '#2f3850'), sDark = S('#2c2547', '#1f1a36', {hemi: 1.2});
  const sCream = S('#f6ecd2', '#e3cfa2'), sMint = S('#8fe0c0', '#5cc09c'), sLime = S('#b6e06a', '#8fc24a'), sVio = S('#8a6fe0', '#6a52c4'), sDark2 = S('#2f3f5e', '#223049', {hemi: 1.2}), sTeal2 = S('#38b0c9', '#2590aa');
  const sRed = S('#ef7b6c', '#d65a4f'), sBlue = S('#6aa8f0', '#4886d6'), sGrey = S('#aab4c8', '#8792aa'), sAmber = S('#ffb85a', '#f09a3a'), sDesk = S('#f3e3c2', '#d9b98a', {area: 10}), sMag = S('#e86aa0', '#c94f86');
  const sPool = S('#3aa0e0', '#1f6fb8'), sGrey2 = S('#9aa6c0', '#77839f'), sDark3 = S('#3a2f5e', '#2a2147', {hemi: 1.2}), sOr2 = S('#ff9f6b', '#f07f4a'), sTeal3 = S('#4ab8a8', '#2f9888'), sAlarm = S('#e0655a', '#b8463f');
  const sR1 = S('#44506e', '#2f3850'), sR2 = S('#2c2547', '#1f1a36', {hemi: 1.2}), sR3 = S('#6aa8f0', '#4886d6'), sJob = S('#ffd76a', '#f2b93a'), sCream2 = S('#f3e3c2', '#d9b98a'), sLime2 = S('#a6d86a', '#7fb84a');

  const Wt = makeWatch(shop);
  const C = makeCamper(pk, {hat: 0xe2574c, coat: 0x3f8fe0}), D = makeCamper(sWine, {hat: 0x9a7fe8, coat: 0x22b8a6});
  mesh(cyl(0.145, 0.145, 0.13, 14), ORANGE, {parent: C.hands[0].parent, p: [0, -0.58, 0], line: 2});
  const cstrap = mesh(cyl(0.51, 0.5, 0.16, 28), 0x23212f, {parent: C.body, p: [0, 1.12, 0], line: 2}); mesh(box(0.3, 0.2, 0.1, 0.04), 0xe2574c, {parent: cstrap, p: [0, 0, 0.5], line: 2});
  /** the watch: x y z, rotation, scale */
  const put = (scene, x, y, z, rx = 0, ry = 0, rz = 0, k = 1.7) => { if (Wt.root.parent !== scene) scene.add(Wt.root); Wt.root.visible = true; Wt.root.position.set(x, y, z); Wt.root.rotation.set(rx, ry, rz); Wt.root.scale.setScalar(k); st.sunAt(scene, x, 0, z); };
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const at = (o, scene, x, y, z, s = 1) => { if (o.parent !== scene) scene.add(o); o.visible = true; o.position.set(x, y, z); o.scale.setScalar(s); return o; };
  const hero = (c, scene, x, z = 0, ry = 0) => { if (c.root.parent !== scene) scene.add(c.root); c.root.visible = true; c.root.position.set(x, 0, z); c.root.rotation.set(0, ry, 0); };

  /* ---------- extras ---------- */
  const ph = keep(phone(shop)), ac = keep(accelChip(sGreen)), gy = keep(gyroChip(sTeal3)), sk = keep(skinCut(sCream)), pu = keep(puck(sAmber)), sp = keep(spkCut(sGrey)), pm = keep(pump(sCream2));
  const tbl = keep(dinner(sWine)), sf = keep(sofa(sDesk)), pn = keep(pin(pk));
  const rings = [...Array(4)].map(() => keep(mesh(ringGeo(0.5, 0.04, 40), 0xffe14d, {parent: sAmber, r: [PI / 2, 0, 0], line: 0, glow: 2, shadow: false})));
  const bub = [...Array(12)].map(() => keep(mesh(ball(0.14, 12, 8), 0xd8f2ff, {parent: sPool, line: 2, shadow: false})));
  const spit = [...Array(10)].map(() => keep(mesh(ball(0.1, 10, 8), 0x8fd0ff, {parent: sBlue, line: 2, shadow: false})));
  const wdrop = keep(mesh(ball(0.2, 14, 10), 0x4aa8ff, {parent: sSky, s: [1, 1.3, 1], line: 3, shadow: false}));
  const SK = sk.userData, SP = sp.userData;

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => {
    ex.forEach((x) => (x.visible = false)); Wt.parts(0); Wt.root.visible = false; Wt.band.scale.set(1, 1, 7); cstrap.visible = false;
    for (const c of [C, D]) { c.root.visible = false; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(1); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0); c.stand(); c.arms(0.15, 0.15); c.head.mood(0.4); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, 0, 0); }
    SK.rayIn.visible = SK.rayOut.visible = SK.rayStop.visible = SK.ink.visible = false; SK.pulse(0); sk.rotation.set(0, 0, 0);
    SP.water.forEach((m) => { m.position.copy(m.userData.h); m.scale.setScalar(1); m.visible = true; }); SP.drops.forEach((m) => (m.visible = false)); SP.dia.position.x = -1.05;
    ph.rotation.set(0, 0, 0); ac.rotation.set(0, 0, 0); gy.rotation.set(0, 0, 0); ac.userData.slide(0); sf.userData.cushion.rotation.set(0, 0, 0); sf.userData.cushion.position.set(0.4, 1.2, 0.2);
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (sc) => { st.draw(sc); st.vignette(); };
  const INK = '#1b1830';
  const panel = (x, y, w, h, col = 'rgba(27,24,48,.88)') => { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore(); };
  /** a sensor trace: f(u) in -1..1 for u in 0..1, drawn up to k */
  const wave = (y, f, k, col = '#7dff9a') => { panel(90, y, 900, 260); ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 11; ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); const n = 160, m = Math.round(n * clamp(k)); for (let i = 0; i <= m; i++) { const u = i / n, X = 130 + u * 820, Y = y + 130 - f(u) * 95; if (i) ctx.lineTo(X, Y); else ctx.moveTo(X, Y); } ctx.stroke(); ctx.restore(); };
  const heart = (x, y, s, col = '#ff4b6b') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.strokeStyle = INK; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(0, 62); ctx.bezierCurveTo(-120, -20, -80, -120, 0, -56); ctx.bezierCurveTo(80, -120, 120, -20, 0, 62); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore(); };
  /** battery icon: v 0..1 */
  const batt = (x, y, v, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-190, -80, 380, 160, 34); ctx.fill(); ctx.beginPath(); ctx.roundRect(190, -34, 30, 68, 12); ctx.fill(); ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.roundRect(-166, -56, 332, 112, 20); ctx.fill();
    ctx.fillStyle = v > 0.5 ? '#35c26b' : v > 0.2 ? '#ffd23f' : '#ff4b4b'; if (v > 0.01) { ctx.beginPath(); ctx.roundRect(-158, -48, Math.max(18, 316 * clamp(v)), 96, 14); ctx.fill(); } ctx.restore(); };
  const bar = (y, v, name, col = '#35c26b') => { panel(120, y, 840, 150); O.text(name, 310, y + 75, 46, {stroke: 0}); ctx.save(); ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.roundRect(500, y + 45, 400, 60, 24); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(500, y + 45, Math.max(24, 400 * clamp(v)), 60, 24); ctx.fill(); ctx.restore(); };
  /** sound arcs coming out of a screen point */
  const arcs = (c, t, dir = -1, col = '#fff') => { if (!c) return; ctx.save(); ctx.strokeStyle = col; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const u = ((t * 2.2 + i / 3) % 1); ctx.globalAlpha = 1 - u; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(c[0], c[1], 50 + u * 170, dir < 0 ? PI * 0.75 : -PI * 0.25, dir < 0 ? PI * 1.25 : PI * 0.25); ctx.stroke(); } ctx.restore(); };
  const bt = (t) => Math.pow(Math.max(0, Math.sin(t * 7.5)), 3);
  const walkC = (t, k = 0.6) => { C.walk(t * 9, k); C.arms(0.15, 0.15, Math.sin(t * 9) * 0.5, -Math.sin(t * 9) * 0.5); C.body.position.y = Math.abs(Math.sin(t * 9)) * 0.05; };
  const skin = (scene, s = 0.68, y = 1.5) => at(sk, scene, 0, y, 0, s);
  const camSkin = (k, y = 2.5, d = 12.5) => st.move({p: [0.5, y + 0.9, d], q: [0, y, 0], fov: 34}, {p: [0, y + 0.6, d - 0.8], q: [0, y, 0]}, k);
  const lie = () => { C.root.rotation.set(0, PI / 2, -PI / 2); C.root.position.y = 0.5; C.head.blink(1); C.head.mood(-0.6, 0.2); };

  /* ================= 0 hook ================= */
  const tStrap = L(0, 'strap'), tHave = L(0, 'have');
  const bench = (k) => { at(ph, shop, 0, 0.35, 0.9, lerp(1.1, 0.45, k)); ph.rotation.set(-1.15, 0.25, 0); st.sunAt(shop, 0, 0, 0.9); };
  shot('hook', 0, (t) => {
    const k = ease(t, 0.5, tStrap - 0.7); bench(k); st.move({p: [1.2, 6.2, 9.5], q: [0, 1.6, 0.2], fov: 34}, {p: [0.3, 4.6, 7.2], q: [0, 0.9, 0.5]}, smooth(prog(t, 0, tStrap))); end(shop);
    O.text('IF YOU BUILD A', 540, 240, 76); O.text('SMARTWATCH', 540, 356, 112, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the green light", 540, 470, 58, 0.8, t, {color: '#7dff9a'});
  });
  fx(0.5, 'shiver', 0.5); fx(0.15, 'pop', 0.5);
  shot('strap', tStrap - 0.05, (t, a) => {
    put(sTeal, 0, 3.3, 0, 0, -0.2, UP, 1.15); Wt.wear(true); const q = clamp(spring(t, a + 0.1, 2.6, 7), 0.01, 1.3); Wt.head.position.z = (1 - clamp(q)) * 2; Wt.band.scale.set(q, q, 7);
    st.move({p: [0.8, 3.9, 11.8], q: [0, 3.1, 0], fov: 34}, {p: [0.2, 3.6, 10.8], q: [0, 3.2, 0]}, prog(t, a, 2)); end(sTeal); badge('STRAP IT ON', 540, 330, 96, a + 0.2, t);
  });
  fx(tStrap + 0.15, 'snap', 0.8);
  shot('have', tHave - 0.05, (t, a) => {
    put(sGold, 0, 3.3, 0, 0, 0.35 * Math.sin((t - a) * 5) * Math.exp(-(t - a) * 1.2), UP, 1.2); Wt.wear(true); st.move({p: [0.3, 3.7, 11], q: [0, 3.2, 0], fov: 34}, {p: [0, 3.6, 10.2], q: [0, 3.3, 0]}, prog(t, a, 2)); end(sGold); badge('IT WORKS!', 540, 330, 120, a + 0.25, t, {color: '#7dff9a'});
  });
  fx(tHave + 0.25, 'ding', 0.7);

  /* ================= 1 battery, raise to wake ================= */
  const tAnd1 = L(1, 'and'), tSo1 = L(1, 'so'), tUntil = L(1, 'until'), tRaise = L(1, 'raise'), tThat1 = L(1, "that's");
  shot('batt', L(1) - 0.05, (t, a) => {
    put(sOrange, 0, 2.6, 0, 0, 0.25, 0, 1.6); st.move({p: [0.6, 3.3, 11.4], q: [0, 3.0, 0], fov: 34}, {p: [0, 3.2, 10.6], q: [0, 3.0, 0]}, prog(t, a, 2)); end(sOrange);
    const q = clamp(spring(t, a + 0.3, 2.4, 8), 0, 1.2); batt(540, 400, 1, 0.42 * q + 0.001); badge('TINY BATTERY', 540, 250, 84, a + 0.2, t);
  });
  fx(L(1) + 0.3, 'pop', 0.7);
  shot('drain', tAnd1 - 0.05, (t, a) => {
    const v = 1 - ease(t, a + 0.3, tSo1 - a - 0.9), dead = v < 0.04; put(sRed, 0, 2.7, 0, 0, -0.2, 0, 1.9); Wt.screen(dead ? 0 : 1); st.move({p: [-0.4, 3.2, 10.6], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.1, 9.8], q: [0, 3.1, 0]}, prog(t, a, 3)); end(sRed);
    batt(540, 330, v, 0.9); O.text(`${Math.round(v * 100)}%`, 540, 520, 96, {color: dead ? '#ff6b6b' : '#fff'});
  });
  fx(tAnd1 + 0.3, 'trickle', 0.5); fx(tSo1 - 0.55, 'lowbat', 0.7);
  const armDown = [-0.5, 0.7, -0.45], armUp = [0, -0.15, UP];
  shot('sleeps', tSo1 - 0.05, (t, a) => {
    put(sNavy, 0.2, 3.2, 0, ...armDown, 1.1); Wt.wear(true); Wt.screen(0); st.move({p: [0.6, 3.8, 11.8], q: [0, 3.0, 0], fov: 34}, {p: [0, 3.6, 11], q: [0, 3.0, 0]}, prog(t, a, 3)); end(sNavy);
    for (let i = 0; i < 3; i++) { const u = ((t - a) * 0.6 + i / 3) % 1; O.text('z', 700 + u * 160, 520 - u * 260, 70 + u * 70, {alpha: Math.sin(u * PI)}); } badge('SCREEN OFF', 540, 300, 90, a + 0.3, t);
  });
  fx(tSo1 + 0.3, 'blink', 0.6);
  shot('raise', tUntil - 0.05, (t, a) => {
    const k = ease(t, tRaise - 0.25, 0.6); put(sSky, 0.2 * (1 - k), 3.2, 0, lerp(armDown[0], armUp[0], k), lerp(armDown[1], armUp[1], k), lerp(armDown[2], armUp[2], k), 1.1); Wt.wear(true); Wt.screen(k > 0.85 ? 1 : 0);
    st.move({p: [0.4, 3.7, 11.6], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.6, 10.6], q: [0, 3.2, 0]}, prog(t, a, 3)); end(sSky); badge('MOTION SENSOR', 540, 300, 84, a + 0.5, t); if (k > 0.85) badge('WAKE UP!', 540, 420, 96, tRaise + 0.3, t, {color: '#ffd23f'});
  });
  fx(tRaise - 0.2, 'whoosh', 0.6); fx(tRaise + 0.3, 'ding', 0.7);
  const chipCam = (k) => st.move({p: [0.6, 7.6, 7.4], q: [0, 0.5, 0], fov: 34}, {p: [0, 7.0, 6.6], q: [0, 0.5, 0]}, k);
  shot('accel', tThat1 - 0.05, (t, a) => {
    at(ac, sGreen, 0, 0, 0, clamp(spring(t, a + 0.05, 2.6, 7), 0.01, 1.2)); ac.userData.slide(Math.sin((t - a) * 7) * Math.exp(-((t - a) % 1.4) * 1.5)); st.sunAt(sGreen, 0, 0, 0); chipCam(prog(t, a, 3)); end(sGreen);
    label('ACCELEROMETER', a + 0.25, t, 400, ac.userData.mass, [0, 0.2, 0], 80); O.text('a tiny weight on springs', 540, 1260, 50, {alpha: clamp((t - a - 0.8) * 3)});
  });
  fx(tThat1, 'pop', 0.7); fx(tThat1 + 0.4, 'boing', 0.5);

  /* ================= 2 steps ================= */
  const tWaving = L(2, 'waving'), tYou2 = L(2, 'you'), tAnd2 = L(2, 'and');
  const pcam = (x, k, d = 11) => st.move({p: [x + 0.5, 2.6, d], q: [x, 1.5, 0], fov: 34}, {p: [x, 2.4, d - 0.8], q: [x, 1.5, 0]}, k);
  const stepF = (u) => Math.abs(Math.sin(u * PI * 6)) * 1.5 - 0.75, waveF = (u) => 0.8 * Math.sin(u * 41) * Math.sin(u * 13 + 1) + 0.2 * Math.sin(u * 90);
  shot('walkq', L(2) - 0.05, (t, a) => {
    hero(C, pk, -1 + (t - a) * 0.8, 0, PI / 2); walkC(t); st.sunAt(pk, 0, 0, 0); pcam(-1 + (t - a) * 0.8, prog(t, a, 3)); end(pk); wave(230, stepF, (t - a) / 1.4); badge('WALKING', 540, 560, 80, a + 0.3, t, {color: '#7dff9a'});
  });
  hum.push({name: 'steps', a: L(2), b: tWaving, gain: 0.8});
  shot('waveq', tWaving - 0.05, (t, a) => {
    hero(C, pk, 4, 0, 0.1); C.arms(2.5 + 0.35 * Math.sin(t * 13), 0.15); C.head.mood(1, 0.5); st.sunAt(pk, 4, 0, 0); pcam(4, prog(t, a, 3), 10); end(pk); wave(230, waveF, (t - a) / 1.0, '#ffb347'); badge('WAVING?', 540, 560, 80, a + 0.2, t, {color: '#ffb347'});
  });
  fx(tWaving, 'wobble', 0.5);
  shot('rhythm', tYou2 - 0.05, (t, a) => {
    at(ac, sPurple, 0, 0, 0, 1); ac.userData.slide(Math.sin(t * 9) * 0.7); st.sunAt(sPurple, 0, 0, 0); st.move({p: [0.5, 6.4, 9.4], q: [0, 1.6, 0], fov: 34}, {p: [0, 6.0, 8.8], q: [0, 1.6, 0]}, prog(t, a, 3)); end(sPurple);
    const k = (t - a) / 1.6; wave(230, stepF, k); for (let i = 0; i < 6; i++) O.mark(true, 130 + (i + 0.5) / 6 * 820, 240, 30, clamp(spring(t, a + (i + 0.5) / 6 * 1.6, 2.4, 8), 0, 1.2)); badge('STEP, STEP, STEP', 540, 560, 76, a + 0.5, t, {color: '#7dff9a'});
  });
  for (let i = 0; i < 6; i++) fx(tYou2 + (i + 0.5) / 6 * 1.6, 'tick', 0.5);
  shot('counts', tAnd2 - 0.05, (t, a) => {
    const x = -1.5 + (t - a) * 1.3; hero(C, pk, x, 0, PI / 2); walkC(t); C.head.mood(1, 0.3); st.sunAt(pk, x, 0, 0); pcam(x + 0.3, prog(t, a, 3), 9.5); end(pk);
    const n = 4812 + Math.floor((t - a) * 3); O.pill(`STEPS: ${n.toLocaleString('en-US')}`, 540, 330, 90, {bg: '#ffd23f', scale: 1 + 0.1 * Math.exp(-(((t - a) * 3) % 1) * 4)});
  });
  hum.push({name: 'steps', a: tAnd2, b: L(3) - 0.1, gain: 0.9}); for (let i = 0; i < 5; i++) fx(tAnd2 + i / 3, 'tick', 0.45);

  /* ================= 3 green light ================= */
  const tAnd3 = L(3, 'and'), tSo3 = L(3, 'so'), tGreen = L(3, 'green');
  shot('heart', L(3) - 0.05, (t, a) => {
    hero(C, sPink, 0, 0, 0); C.head.gaze(0, -0.6); C.head.mood(0.2, 0.3); C.arms(0.15, 0.9, 0, 1.2); st.sunAt(sPink, 0, 0, 0); st.move({p: [0.4, 2.6, 8.6], q: [0, 1.5, 0], fov: 34}, {p: [0, 2.4, 7.8], q: [0, 1.5, 0]}, prog(t, a, 3)); end(sPink);
    const c = st.px(C.body, [0.12, 1.15, 0.5]); if (c) heart(c[0], c[1], 0.55 + 0.25 * bt(t)); badge('HEARTBEAT?', 540, 330, 96, a + 0.2, t);
  });
  hum.push({name: 'hearthum', a: L(3), b: tAnd3, gain: 1});
  shot('dinner', tAnd3 - 0.05, (t, a) => {
    at(tbl, sWine, 0, 0, 1.3, 0.6); hero(C, sWine, -1.1, -0.4, 0.25); hero(D, sWine, 1.1, -0.4, -0.35); cstrap.visible = true; C.head.mood(-0.8, 0.3); C.head.gaze(0.5, 0); D.head.gaze(-0.9, -0.2); D.head.mood(-0.6, 0.2); C.body.rotation.z = 0.03 * Math.sin(t * 18);
    st.sunAt(sWine, 0, 0, 0); st.move({p: [0.4, 3.4, 10.4], q: [0, 1.8, 0], fov: 34}, {p: [-0.3, 3.0, 8.8], q: [-0.4, 1.8, 0]}, prog(t, a, 3)); end(sWine); label('CHEST STRAP', a + 0.9, t, 400, cstrap, [0, 0, 0.5], 80);
  });
  fx(tAnd3 + 0.9, 'pop', 0.6); fx(tAnd3 + 1.5, 'cricket', 0.6);
  shot('back', tSo3 - 0.05, (t, a) => {
    Wt.parts(3); const k = ease(t, a + 0.1, 0.7); put(sNavy2, 0, 3.1, 0, 0, PI * k, 0, 1.9); Wt.led.scale.setScalar(clamp(spring(t, a + 1.0, 2.6, 7), 0.01, 1.4)); st.move({p: [0.5, 3.6, 10.8], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.3, 9.8], q: [0, 3.1, 0]}, prog(t, a, 3)); end(sNavy2);
    label('A LIGHT ON THE BACK', a + 1.1, t, 400, Wt.led, [0, 0, 0], 70);
  });
  fx(tSo3 + 0.15, 'whoosh', 0.5); fx(tSo3 + 1.0, 'pop', 0.7);
  shot('green', tGreen - 0.3, (t, a) => {
    Wt.parts(3); put(sDark, 0, 3.1, 0, 0.1, PI - 0.25, 0, 2.6); Wt.green(0.6 + 0.4 * Math.sin(t * 10)); st.move({p: [0.3, 3.5, 10], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.3, 9.2], q: [0, 3.1, 0]}, prog(t, a, 2)); end(sDark);
    const c = st.px(Wt.led, [0, 0, 0]); if (c) { ctx.save(); const g = ctx.createRadialGradient(c[0], c[1], 10, c[0], c[1], 420); g.addColorStop(0, 'rgba(125,255,154,.75)'); g.addColorStop(1, 'rgba(125,255,154,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.restore(); } badge('GREEN', 540, 330, 150, a + 0.25, t, {color: '#7dff9a'});
  });
  fx(tGreen - 0.05, 'chargeup', 0.6);

  /* ================= 4 blood absorbs green ================= */
  const tAbs = L(4, 'absorbs'), tSo4 = L(4, 'so');
  shot('vessels', L(4) - 0.05, (t, a) => {
    skin(sCream); SK.pulse(bt(t)); st.sunAt(sCream, 0, 0, 0); camSkin(prog(t, a, 3)); end(sCream); heart(540, 330, 0.7 + 0.3 * bt(t)); label('BLOOD VESSELS', a + 1.0, t, 560, SK.vessels[2], [0.6, 0, 0], 70);
    O.text('WATCH', 540, 0, 1, {alpha: 0}); const c = st.px(SK.mod, [-1.5, 0.1, 0.7]); if (c) O.text('WATCH', c[0] + 130, c[1], 44, {alpha: clamp((t - a - 0.3) * 3)}); const d = st.px(sk, [-2.6, 1.2, 0.7]); if (d) O.text('SKIN', d[0] + 110, d[1], 44, {alpha: clamp((t - a - 0.5) * 3)});
  });
  hum.push({name: 'hearthum', a: L(4), b: tAbs, gain: 1.1});
  shot('absorb', tAbs - 0.35, (t, a) => {
    skin(sDark2, 0.8, 1.2); SK.pulse(bt(t)); SK.rayIn.visible = true; SK.rayIn.scale.y = 1 + 0.2 * Math.sin(t * 30); st.sunAt(sDark2, 0, 0, 0); camSkin(prog(t, a, 3), 2.4, 12); end(sDark2);
    label('GREEN LIGHT GOES IN', a + 0.3, t, 420, SK.rayIn, [0, 0, 0], 66); badge('BLOOD SOAKS IT UP', 540, 1240, 64, tAbs + 0.5, t, {color: '#ff8f8f'});
  });
  fx(tAbs - 0.3, 'beep', 0.4); hum.push({name: 'hearthum', a: tAbs, b: L(5), gain: 0.8});
  shot('less', tSo4 - 0.05, (t, a) => {
    skin(sLime2, 0.74, 1.3); const b = bt(t); SK.pulse(b); SK.rayIn.visible = SK.rayOut.visible = true; st.sunAt(sLime2, 0, 0, 0); camSkin(prog(t, a, 3), 2.3, 12.2); end(sLime2);
    bar(260, 1 - 0.72 * b, 'LIGHT BACK'); badge(b > 0.3 ? 'BEAT: LESS LIGHT' : 'BETWEEN BEATS: MORE', 540, 500, 56, a + 0.2, t, {color: b > 0.3 ? '#ffd23f' : '#fff'});
  });

  /* ================= 5 photodiode ================= */
  const tAdd = L(5, 'add'), tThat5 = L(5, "that's"), tIt5 = L(5, 'it'), tAnd5 = L(5, 'and');
  shot('detector', L(5) - 0.05, (t, a) => {
    Wt.parts(5); put(sVio, 0, 3.1, 0, 0, PI + 0.2, 0, 2.5); Wt.green(0.7 + 0.3 * Math.sin(t * 10)); Wt.pd.scale.setScalar(clamp(spring(t, tAdd, 2.6, 7), 0.01, 1.4)); st.move({p: [0.4, 3.5, 10], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.3, 9.2], q: [0, 3.1, 0]}, prog(t, a, 3)); end(sVio);
    label('LIGHT DETECTOR', tAdd + 0.2, t, 400, Wt.pd, [0, 0, 0], 76);
  });
  fx(tAdd, 'pop', 0.8);
  shot('photodiode', tThat5 - 0.05, (t, a) => {
    skin(sTeal2, 1.0, 0.2); SK.pulse(bt(t)); SK.rayIn.visible = SK.rayOut.visible = true; st.sunAt(sTeal2, 0, 0, 0); st.move({p: [1.4, 2.9, 10], q: [0.6, 2.0, 0], fov: 34}, {p: [1.0, 2.7, 9.2], q: [0.6, 2.0, 0]}, prog(t, a, 2)); end(sTeal2); label('PHOTODIODE', a + 0.15, t, 400, SK.pd, [0, 0, 0.3], 90);
  });
  fx(tThat5 + 0.15, 'ding', 0.6);
  const dipF = (u) => 0.55 - 1.3 * Math.pow(Math.max(0, Math.sin(u * PI * 5)), 6);
  shot('dips', tIt5 - 0.05, (t, a) => {
    skin(sNavy, 0.66, 0.4); SK.pulse(bt(t)); SK.rayIn.visible = SK.rayOut.visible = true; st.sunAt(sNavy, 0, 0, 0); camSkin(prog(t, a, 3), 1.2, 12.5); end(sNavy);
    const k = (t - a) / (tAnd5 - a + 0.6); wave(230, dipF, k); O.pill(`DIPS: ${Math.floor(clamp(k) * 5)}`, 540, 570, 76, {bg: '#ffd23f'});
  });
  for (let i = 0; i < 4; i++) fx(tIt5 + 0.25 + i * 0.4, 'blink', 0.5);
  shot('pulse', tAnd5 - 0.05, (t, a) => {
    Wt.parts(5); put(sMag, 0, 3.0, 0, 0, -0.15, UP, 1.2); Wt.wear(true); st.move({p: [0.4, 3.5, 11], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.4, 10.2], q: [0, 3.2, 0]}, prog(t, a, 2)); end(sMag);
    heart(390, 350, 0.6 + 0.22 * bt(t)); badge('72 BPM', 640, 350, 96, a + 0.2, t); badge("THAT'S YOUR PULSE", 540, 520, 60, a + 0.5, t, {color: '#ffd23f'});
  });
  hum.push({name: 'hearthum', a: tAnd5, b: L(6), gain: 1.1});

  /* ================= 6 tattoo ================= */
  const tFine = L(6, "you're"), tIt6 = L(6, 'it'), tLose = L(6, 'lose');
  shot('tattoo', L(6) - 0.05, (t, a) => {
    skin(sGrey2, 0.74, 1.3); SK.ink.visible = true; SK.pulse(bt(t)); SK.rayStop.visible = true; st.sunAt(sGrey2, 0, 0, 0); camSkin(prog(t, a, 3), 2.3, 12.2); end(sGrey2);
    label('TATTOO INK', a + 0.7, t, 420, SK.ink, [-1.6, 0, 0.7], 80); if (t > tLose) { O.pill('-- BPM', 540, 600, 84, {bg: '#ff6b6b', color: '#fff', scale: clamp(spring(t, tLose, 2.4, 8), 0, 1.2)}); }
  });
  fx(L(6) + 0.7, 'pop', 0.6); fx(tLose, 'buzz', 0.6);
  shot('fine', tFine - 0.05, (t, a) => {
    hero(C, pk, 0, 0, 0); C.arms(0.15, 2.7); C.head.mood(1, 0.6); st.sunAt(pk, 0, 0, 0); pcam(0, prog(t, a, 2), 8.6); end(pk); badge("I'M FINE!", 540, 330, 120, a + 0.1, t, {color: '#7dff9a'});
  });
  fx(tFine + 0.1, 'pop', 0.7);
  shot('lost', tIt6 - 0.05, (t, a) => {
    Wt.parts(5); put(sNavy2, -0.3, 3.0, 0, 0, -0.1, UP, 1.15); Wt.wear(true); Wt.tat.visible = true; st.move({p: [0.2, 3.0, 11.6], q: [-0.2, 2.6, 0], fov: 34}, {p: [0, 2.8, 10.8], q: [-0.2, 2.6, 0]}, prog(t, a, 2)); end(sNavy2);
    heart(400, 350, 0.6, '#8792aa'); badge('?', 620, 350, 130, a + 0.1, t); if (Math.sin(t * 10) > -0.3) O.pill('NO SIGNAL', 540, 540, 70, {bg: '#ff6b6b', color: '#fff'});
  });
  fx(tIt6 + 0.2, 'lowbat', 0.5);

  /* ================= 7 wireless charging ================= */
  const tAnd7 = L(7, 'and'), tSo7 = L(7, 'so'), tAnother = L(7, 'another'), tPower = L(7, 'power'), tThat7 = L(7, "that's");
  shot('port', L(7) - 0.05, (t, a) => {
    Wt.parts(5); put(sSky, 0, 2.9, 0, -1.0, 0.3, 0, 2.3); st.move({p: [0.5, 3.4, 10.6], q: [0, 2.6, 0.5], fov: 34}, {p: [0, 3.1, 9.6], q: [0, 2.5, 0.5]}, prog(t, a, 3)); end(sSky); label('CHARGING PORT', a + 0.4, t, 400, Wt.port, [0, 0, 0], 76);
  });
  fx(L(7) + 0.4, 'pop', 0.6);
  shot('leak', tAnd7 - 0.05, (t, a) => {
    Wt.parts(5); put(sSky, 0, 2.9, 0, -1.0, -0.2, 0, 2.9); Wt.root.updateMatrixWorld(true); const v = Wt.port.getWorldPosition(new THREE.Vector3()), d = drop(t, a + 0.15, 0.5); at(wdrop, sSky, v.x, v.y + 0.25 + d * 3, v.z + 0.4, clamp(1.2 - ease(t, a + 0.7, 0.4), 0.01, 1.2));
    st.move({p: [0.2, 3.3, 9.6], q: [0, 2.5, 0.6], fov: 34}, {p: [0, 3.1, 9], q: [0, 2.4, 0.6]}, prog(t, a, 2)); end(sSky); const c = st.px(Wt.port, [0, 0, 0]); if (c) O.mark(false, c[0] + 150, c[1] - 90, 64, clamp(spring(t, a + 0.9, 2.4, 8), 0, 1.2)); badge('HOLES LEAK', 540, 330, 100, a + 0.75, t, {color: '#ff6b6b'});
  });
  fx(tAnd7 + 0.65, 'plop', 0.8); fx(tAnd7 + 0.9, 'buzz', 0.5);
  shot('coil', tSo7 - 0.05, (t, a) => {
    Wt.parts(7); put(sOr2, 0, 3.1, 0, 0, PI + 0.2, 0, 2.4); Wt.coil.scale.setScalar(clamp(spring(t, a + 0.7, 2.6, 7), 0.01, 1.3)); st.move({p: [0.4, 3.5, 10], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.3, 9.2], q: [0, 3.1, 0]}, prog(t, a, 3)); end(sOr2); label('COIL', a + 0.9, t, 400, Wt.coil, [0.36, 0, 0], 90);
  });
  fx(tSo7 + 0.7, 'pop', 0.8);
  const dock = (scene, y, k = 1.25) => { at(pu, scene, 0, 0, 0, 1.3); put(scene, 0, y, 0, -PI / 2, 0, 0, k); Wt.parts(7); st.sunAt(scene, 0, 0, 0); };
  shot('charger', tAnother - 0.05, (t, a) => {
    dock(sAmber, 2.3 - 0.5 * ease(t, a + 0.2, 1.2)); pu.scale.setScalar(1.3 * clamp(spring(t, a + 0.1, 2.6, 7), 0.01, 1.2)); st.move({p: [1.0, 3.6, 9.4], q: [0, 1.1, 0], fov: 34}, {p: [0.4, 3.0, 8.6], q: [0, 1.1, 0]}, prog(t, a, 3)); end(sAmber); label('ANOTHER COIL', a + 0.5, t, 400, pu.userData.coil, [0.5, 0, 0], 76);
  });
  fx(tAnother + 0.1, 'pop', 0.7);
  shot('jumps', tPower - 0.05, (t, a) => {
    dock(sDark3, 1.8); rings.forEach((r, i) => { const u = ((t - a) * 1.1 + i / 4) % 1; at(r, sDark3, 0, 0.45 + u * 1.1, 0, 1.3 + 0.5 * Math.sin(u * PI)); r.rotation.x = PI / 2; });
    st.move({p: [0.6, 2.2, 9], q: [0, 1.2, 0], fov: 34}, {p: [0.2, 1.9, 8.2], q: [0, 1.2, 0]}, prog(t, a, 3)); end(sDark3); badge('MAGNETIC FIELD', 540, 330, 84, a + 0.9, t, {color: '#ffe14d'}); batt(540, 520, 0.1 + 0.6 * prog(t, a, tThat7 - a), 0.5);
  });
  hum.push({name: 'fieldhum', a: tPower, b: tThat7, gain: 0.8});
  shot('wireless', tThat7 - 0.05, (t, a) => {
    dock(sGreen, 0.72); st.move({p: [0.8, 4.4, 8.6], q: [0, 0.6, 0], fov: 34}, {p: [0.2, 4.0, 7.8], q: [0, 0.6, 0]}, prog(t, a, 2)); end(sGreen); label('WIRELESS CHARGING', a + 0.12, t, 400, Wt.head, [0, 0, 0.2], 70); batt(540, 1240, 1, 0.45 * clamp(spring(t, a + 0.4, 2.4, 8), 0, 1.2) + 0.001);
  });
  fx(tThat7 + 0.12, 'chargeup', 0.7);

  /* ================= 8 speaker and water ================= */
  const tAnd8 = L(8, 'and'), tWater8 = L(8, 'water');
  const side = (scene, k = 2.3, ry = 1.15) => { put(scene, 0.3, 3.0, 0, 0, ry, 0, k); Wt.parts(7); };
  shot('speaker', L(8) - 0.05, (t, a) => {
    side(sBlue); st.move({p: [0.5, 3.5, 10.4], q: [0, 3.0, 0], fov: 34}, {p: [0, 3.2, 9.6], q: [0, 3.0, 0]}, prog(t, a, 3)); end(sBlue); const c = st.px(Wt.slots[0], [0, -0.13, 0]); arcs(c, t, -1); label('SPEAKER OPENING', a + 0.5, t, 400, Wt.slots[0], [0, 0, 0], 70);
  });
  fx(L(8) + 0.5, 'beep', 0.5); fx(L(8) + 0.9, 'beep', 0.4);
  shot('swim', tAnd8 - 0.05, (t, a) => {
    put(sPool, 0.3 * Math.sin(t * 3), 3.0 + 0.3 * Math.sin(t * 3 + 1), 0, 0.2 * Math.sin(t * 3), -0.2, UP + 0.25 * Math.sin(t * 3), 1.1); Wt.parts(7); Wt.wear(true); bub.forEach((b, i) => { const u = ((t - a) * 0.5 + i * 0.37) % 1; at(b, sPool, -1.6 + (i * 0.61 % 1) * 3.2 + 0.1 * Math.sin(t * 5 + i), u * 6.5, 0.8 + (i % 3) * 0.4, 0.6 + (i % 4) * 0.3); });
    st.move({p: [0.3, 3.5, 11.4], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.4, 10.6], q: [0, 3.2, 0]}, prog(t, a, 2)); end(sPool); ctx.save(); ctx.fillStyle = 'rgba(40,120,220,.22)'; ctx.fillRect(0, 0, W, H); ctx.restore(); badge('SPLASH', 540, 330, 110, a + 0.2, t);
  });
  fx(tAnd8 + 0.2, 'splash', 0.8); hum.push({name: 'poolhum', a: tAnd8, b: tWater8, gain: 0.9});
  const spk = (scene, s = 0.95, y = 3.0) => { at(sp, scene, 0, y, 0, s); st.sunAt(scene, 0, 0, 0); };
  const wob = (t, k = 0.04) => SP.water.forEach((m, i) => { m.position.y = m.userData.h.y + Math.sin(t * 5 + i) * k; });
  shot('trapped', tWater8 - 0.05, (t, a) => {
    spk(sGrey); wob(t); st.move({p: [0.5, 3.5, 11.6], q: [0, 3.0, 0], fov: 34}, {p: [0, 3.2, 10.8], q: [0, 3.0, 0]}, prog(t, a, 3)); end(sGrey); label('TRAPPED WATER', a + 0.3, t, 400, SP.water[7], [0, 0, 0.4], 76); const c = st.px(SP.dia, [0, 1.0, 0.5]); if (c) O.text('SPEAKER', c[0] + 40, c[1] - 150, 40, {alpha: clamp((t - a - 0.6) * 3)});
  });
  fx(tWater8 + 0.1, 'slosh', 0.7);

  /* ================= 9 the question ================= */
  shot('how', L(9) - 0.05, (t, a) => {
    spk(sDark2, 1.1, 2.6); wob(t); st.move({p: [1.0, 3.0, 10.4], q: [0.3, 2.6, 0], fov: 34}, {p: [0.5, 2.8, 9.2], q: [0.3, 2.6, 0]}, prog(t, a, 3)); end(sDark2); badge('?', 540, 380, 300, a + 0.5, t, {color: '#ffd23f', rot: 0.1 * Math.sin(t * 3)});
  });
  fx(L(9) + 0.5, 'twang', 0.6);

  /* ================= 10 spit it out ================= */
  const tYou10 = L(10, 'you'), tAnd10 = L(10, 'and'), tSpit = L(10, 'spit'), tNot = L(10, 'not'), tSound = L(10, 'sound');
  shot('withspk', L(10) - 0.05, (t, a) => {
    spk(sMag, 0.95, 2.8); wob(t); SP.dia.scale.x = 1 + 0.6 * Math.abs(Math.sin(t * 12)); st.move({p: [0.3, 3.2, 11.4], q: [0, 2.9, 0], fov: 34}, {p: [0, 3.0, 10.8], q: [0, 2.9, 0]}, prog(t, a, 2)); end(sMag); SP.dia.scale.x = 1;
    badge('WITH THE', 540, 270, 80, a + 0.05, t); badge('SPEAKER!', 540, 390, 130, a + 0.2, t, {color: '#ffd23f'});
  });
  fx(L(10) + 0.1, 'ding', 0.8);
  shot('tone', tYou10 - 0.05, (t, a) => {
    Wt.parts(7); put(sTeal, 0, 3.0, 0, 0, -0.15, UP, 1.2); Wt.wear(true); Wt.head.position.x = Math.sin(t * 70) * 0.012; st.move({p: [0.4, 3.5, 11], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.4, 10.2], q: [0, 3.2, 0]}, prog(t, a, 2)); end(sTeal);
    wave(230, (u) => 0.8 * Math.sin(u * 60 - t * 20), 1, '#7ad0ff'); badge('SPECIAL TONE', 540, 560, 76, a + 0.3, t, {color: '#7ad0ff'});
  });
  hum.push({name: 'tonehum', a: tYou10 + 0.2, b: tNot - 0.1, gain: 1.1});
  const eject = (t, t0) => { SP.dia.position.x = -1.05 + Math.sin(t * 80) * 0.1; const k = clamp((t - t0) / 1.6);
    SP.water.forEach((m, i) => { const mine = clamp(k * 9 - (8 - i)); m.position.x = m.userData.h.x + Math.sin(t * 40 + i) * 0.04 + mine * 0.4; m.position.y = m.userData.h.y + Math.sin(t * 33 + i * 2) * 0.05; m.scale.setScalar(clamp(1 - mine, 0.01, 1)); });
    SP.drops.forEach((d, i) => { const u = ((t - t0) * 1.5 + i / 12) % 1; d.visible = t > t0 && k < 0.98; d.position.set(1.7 + u * 2.6, (i % 3 - 1) * 0.2 + u * (i % 4 - 1.5) * 0.5 - u * u * 1.4, 0.2); d.scale.setScalar(0.7 + (i % 3) * 0.3); }); };
  shot('shake', tAnd10 - 0.05, (t, a) => {
    spk(sNavy, 0.8, 3.0); sp.position.x = -0.5; eject(t, tSpit - 0.1); st.move({p: [0.2, 3.4, 12], q: [0, 3.0, 0], fov: 34}, {p: [0.2, 3.2, 11.4], q: [0, 3.0, 0]}, prog(t, a, 3), 0.03, t); end(sNavy); badge('SHAKE', 540, 330, 120, a + 0.15, t); if (t > tSpit) badge('SPIT!', 540, 470, 110, tSpit, t, {color: '#7ad0ff'});
  });
  for (let i = 0; i < 5; i++) fx(tSpit + i * 0.22, 'plop', 0.6);
  const spout = (scene, t, t0) => { Wt.root.updateMatrixWorld(true); const v = Wt.slots[0].getWorldPosition(new THREE.Vector3()); spit.forEach((d, i) => { const u = ((t - t0) * 1.6 + i / 10) % 1; at(d, scene, v.x - 0.1 - u * 2.2, v.y - 0.3 + (i % 3 - 1) * 0.12 + u * (i % 4 - 1) * 0.5 - u * u * 1.5, v.z + 0.4 + u * 0.8, 0.8 + (i % 3) * 0.4); }); };
  shot('notpump', tNot - 0.05, (t, a) => {
    at(pm, sCream2, 0, 0, 0, 1.25); st.sunAt(sCream2, 0, 0, 0); st.move({p: [0.6, 3.0, 10.6], q: [0, 2.2, 0], fov: 34}, {p: [0, 2.8, 9.8], q: [0, 2.2, 0]}, prog(t, a, 2)); end(sCream2); O.mark(false, 540, 820, 150, clamp(spring(t, a + 0.25, 2.4, 8), 0, 1.2)); badge('NOT A PUMP', 540, 330, 96, a + 0.05, t);
  });
  fx(tNot + 0.25, 'buzz', 0.7);
  shot('sound', tSound - 0.3, (t, a) => {
    side(sBlue, 2.3, 1.0); Wt.head.position.x = Math.sin(t * 70) * 0.012; spout(sBlue, t, a); st.move({p: [-0.3, 3.4, 10.4], q: [-0.3, 2.9, 0], fov: 34}, {p: [-0.4, 3.2, 9.8], q: [-0.3, 2.9, 0]}, prog(t, a, 2)); end(sBlue); arcs(st.px(Wt.slots[0], [0, -0.13, 0]), t, -1, '#7ad0ff'); badge('A SOUND!', 540, 330, 130, a + 0.2, t, {color: '#ffd23f'});
  });
  hum.push({name: 'tonehum', a: tSound - 0.3, b: L(11) - 0.1, gain: 1}); fx(tSound, 'plop', 0.6); fx(tSound + 0.3, 'plop', 0.5);

  /* ================= 11 hard fall ================= */
  const tJolt = L(11, 'jolt'), tAnd11 = L(11, 'and'), tYou11 = L(11, 'you'), tThat11 = L(11, "that's"), tTog = L(11, 'together');
  const joltF = (t0) => (u) => { const d = u - 0.62; return 0.12 * Math.sin(u * 50) * (u < 0.62 ? 1 : 0) + 1.2 * Math.exp(-d * d * 900) * Math.sin(d * 150 + 1.5); };
  shot('jolt', L(11) - 0.05, (t, a) => {
    const k = ease(t, tJolt - 0.25, 0.35), x = -3.4 + Math.min(t, tJolt - 0.25) * 0 + (Math.min(t, tJolt - 0.2) - a) * 1.5; hero(C, pk, x + k * 0.7, 0, PI / 2); if (k < 0.05) walkC(t); else { C.root.rotation.z = -PI / 2 * k; C.root.position.y = 0.5 * k; C.arms(2.6, 2.6); C.head.mood(-1, 0.8); }
    st.sunAt(pk, 0, 0, 0); pcam(x + 0.6, prog(t, a, 3), 10.5); end(pk); wave(230, joltF(), clamp((t - a) / (tJolt - a + 0.15)) * 0.72, '#ff8f8f'); if (t > tJolt - 0.1) badge('BIG JOLT', 540, 560, 96, tJolt - 0.1, t, {color: '#ff6b6b'});
  });
  hum.push({name: 'steps', a: L(11), b: tJolt - 0.25, gain: 0.8}); fx(tJolt - 0.25, 'scuff', 0.7); fx(tJolt + 0.05, 'thud', 1);
  shot('nothing', tAnd11 - 0.05, (t, a) => {
    hero(C, pk, 0, 0, PI / 2); lie(); st.sunAt(pk, 0, 0, 0); st.move({p: [0.8, 2.2, 8.4], q: [0.4, 0.7, 0], fov: 34}, {p: [0.5, 1.9, 7.4], q: [0.4, 0.7, 0]}, prog(t, a, 3)); end(pk); wave(230, (u) => (u < 0.2 ? joltF()(u + 0.5) : 0), 0.3 + (t - a) / 2.2, '#ff8f8f'); badge('THEN NOTHING', 540, 560, 84, a + 0.5, t);
  });
  fx(tAnd11 + 0.6, 'cricket', 0.7);
  shot('gyro', tYou11 - 0.05, (t, a) => {
    at(ac, sTeal3, 0, 0, -2.0, 0.9); at(gy, sTeal3, 0, 0, 1.7, 0.9 * clamp(spring(t, a + 0.5, 2.6, 7), 0.01, 1.2)); ac.userData.slide(Math.sin(t * 8) * 0.6); gy.userData.disc.rotation.y = t * 7; st.sunAt(sTeal3, 0, 0, 0);
    st.move({p: [0.6, 9.6, 8.6], q: [0, 0.4, 0], fov: 34}, {p: [0, 9.0, 7.8], q: [0, 0.4, 0]}, prog(t, a, 4)); end(sTeal3); if (t > tThat11) label('GYROSCOPE', tThat11 + 0.05, t, 980, gy.userData.disc, [0, 0.2, 0], 84); else label('MEASURES ROTATION', a + 1.6, t, 980, gy.userData.disc, [0, 0.2, 0], 64);
  });
  fx(tYou11 + 0.5, 'pop', 0.8); fx(tThat11 + 0.05, 'ding', 0.6);
  shot('together', tTog - 0.05, (t, a) => {
    Wt.parts(7); put(sAlarm, Math.sin(t * 50) * 0.03, 3.0, 0, 0, 0.2, 0, 2.2); Wt.alarm.visible = true; Wt.screen(0); st.move({p: [0.4, 3.4, 10.6], q: [0, 3.0, 0], fov: 34}, {p: [0, 3.2, 9.8], q: [0, 3.0, 0]}, prog(t, a, 3)); end(sAlarm); badge('HARD FALL', 540, 300, 120, a + 0.6, t); badge('DETECTED', 540, 420, 96, a + 0.75, t, {color: '#ffd23f'});
  });
  hum.push({name: 'alarmhum', a: tTog + 0.5, b: L(12) + 1.6, gain: 0.8});

  /* ================= 12 call for help ================= */
  const tSome = L(12, 'some'), tShare = L(12, 'share');
  shot('alarm', L(12) - 0.05, (t, a) => {
    Wt.parts(7); put(sDark, 0.1 + Math.sin(t * 50) * 0.02, 2.9, 0, 0, -0.1, 0.5, 1.5); Wt.wear(true); Wt.alarm.visible = true; Wt.screen(0); st.move({p: [0.4, 3.3, 11], q: [0, 2.9, 0], fov: 34}, {p: [0, 3.1, 10.2], q: [0, 2.9, 0]}, prog(t, a, 3)); end(sDark);
    O.pill('ARE YOU OK?', 540, 330, 96, {bg: '#fff', scale: 1 + 0.06 * Math.sin(t * 12)}); badge('no answer...', 540, 1240, 64, a + 0.9, t);
  });
  shot('call', tSome - 0.05, (t, a) => {
    hero(C, pk, 0, 0, PI / 2); lie(); st.sunAt(pk, 0, 0, 0); st.move({p: [1.5, 4.2, 11.5], q: [0.4, 1.0, 0], fov: 34}, {p: [1.0, 3.6, 10], q: [0.4, 1.0, 0]}, prog(t, a, 3)); end(pk);
    const c = st.px(C.body, [0, 1.2, 0]); arcs(c, t, 1, '#7dff9a'); arcs(c, t, -1, '#7dff9a'); O.pill('CALLING FOR HELP', 540, 330, 84, {bg: '#35c26b', color: '#fff', scale: clamp(spring(t, a + 0.15, 2.4, 8), 0, 1.2) * (1 + 0.04 * Math.sin(t * 10))});
  });
  hum.push({name: 'ringhum', a: tSome + 0.1, b: tShare + 0.3, gain: 0.8});
  shot('share', tShare - 0.05, (t, a) => {
    hero(C, pk, 0, 0, PI / 2); lie(); const d = drop(t, a + 0.1, 0.45); at(pn, pk, 0.2, 1.3 + d * 6, -0.2, 1.0); st.sunAt(pk, 0, 0, 0); st.move({p: [0.8, 6.5, 11], q: [0.3, 1.4, 0], fov: 34}, {p: [0.5, 6.0, 10], q: [0.3, 1.4, 0]}, prog(t, a, 2)); end(pk); O.pill('LOCATION SENT', 540, 330, 84, {bg: '#ffd23f', scale: clamp(spring(t, a + 0.55, 2.4, 8), 0, 1.2)});
  });
  fx(tShare + 0.55, 'thump', 0.7); fx(tShare + 0.65, 'ding', 0.7);

  /* ================= 13 recap ================= */
  const tR2 = L(13, 'a', 2), tR3 = L(13, 'a', 3);
  shot('recap1', L(13) - 0.05, (t, a) => {
    Wt.parts(7); put(sR1, 0, 3.0, 0, 0, 0.25, UP, 1.2); Wt.wear(true); Wt.screen(0); st.move({p: [0.5, 3.5, 11], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.4, 10.2], q: [0, 3.2, 0]}, prog(t, a, 2)); end(sR1); label('A SCREEN THAT SLEEPS', a + 0.1, t, 400, Wt.head, [0, 0, 0.2], 64);
  });
  shot('recap2', tR2 - 0.05, (t, a) => {
    Wt.parts(7); put(sR2, 0, 3.1, 0, 0.1, PI + 0.3, 0, 2.4); Wt.green(0.6 + 0.4 * bt(t)); st.move({p: [0.5, 3.5, 10], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.3, 9.2], q: [0, 3.1, 0]}, prog(t, a, 2)); end(sR2); label('A LIGHT THAT READS YOUR PULSE', a + 0.1, t, 400, Wt.led, [0, 0, 0], 54);
  });
  shot('recap3', tR3 - 0.05, (t, a) => {
    put(sR3, 0.3, 3.0, 0, 0, 1.0, 0, 2.3); Wt.parts(7); if (spit[0].parent !== sR3) spit.forEach((d) => sR3.add(d)); spout(sR3, t, a); st.move({p: [-0.3, 3.4, 10.4], q: [-0.3, 2.9, 0], fov: 34}, {p: [-0.4, 3.2, 9.8], q: [-0.3, 2.9, 0]}, prog(t, a, 2)); end(sR3); label('A SPEAKER THAT SPITS', a + 0.1, t, 400, Wt.slots[0], [0, 0, 0], 64);
  });
  fx(L(13), 'pop', 0.6); fx(tR2, 'pop', 0.6); fx(tR3, 'pop', 0.6); fx(tR3 + 0.3, 'plop', 0.5);

  /* ================= 14 the joke ================= */
  const tFind = L(14, 'finding');
  shot('job', L(14) - 0.05, (t, a) => {
    Wt.parts(7); put(sJob, 0, 3.0, 0, 0, 0.2 * Math.sin(t * 2), 0, 2.2); st.move({p: [0.4, 3.4, 10.6], q: [0, 3.0, 0], fov: 34}, {p: [0, 3.2, 9.8], q: [0, 3.0, 0]}, prog(t, a, 2)); end(sJob); badge('MOST POPULAR JOB?', 540, 330, 80, a + 0.15, t);
  });
  fx(L(14) + 0.15, 'twang', 0.5);
  shot('find', tFind - 0.05, (t, a) => {
    at(sf, sDesk, 0, 0, 0, 1); const k = ease(t, a + 0.5, 0.5), cu = sf.userData.cushion; cu.rotation.z = k * 0.9; cu.position.set(0.4 + k * 0.5, 1.2 + k * 0.7, 0.2); at(ph, sDesk, 0.2 + Math.sin(t * 60) * 0.03, 1.12, 0.3, 0.6); ph.rotation.set(-PI / 2, 0, 0.3);
    hero(C, sDesk, -1.6, 1.6, 0.6); C.head.gaze(0.7, -0.6); C.head.mood(k > 0.5 ? 1 : -0.3, 0.5); C.arms(0.15, 0.15); st.sunAt(sDesk, 0, 0, 0); st.move({p: [0.4, 4.8, 14.5], q: [-0.3, 1.5, 0.4], fov: 34}, {p: [0.2, 4.2, 13], q: [-0.3, 1.4, 0.4]}, prog(t, a, 3)); end(sDesk);
    arcs(st.px(ph, [0, 0, 0.3]), t, 1, '#ffd23f'); badge('PING!', 540, 330, 130, a + 0.2, t, {color: '#ffd23f', rot: -0.06}); badge('found the phone', 540, 470, 60, a + 1.0, t);
  });
  hum.push({name: 'ringhum', a: tFind + 0.1, b: L(15) - 0.05, gain: 1});

  /* ================= 15 loop ================= */
  shot('loop', L(15) - 0.05, (t, a) => {
    const d = drop(t, a + 0.05, 0.4); bench(0); ph.position.y = 0.35 + d * 4; st.move({p: [1.6, 6.6, 10], q: [0, 1.7, 0.2], fov: 34}, {p: [1.2, 6.2, 9.5], q: [0, 1.6, 0.2]}, prog(t, a, duration - a)); end(shop);
  });
  fx(L(15) + 0.4, 'thump', 0.6);
  return film.done();
};
