// "If you build a game controller, don't forget the dead zone": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, toon, W, H} from '../../lib/core.js';
import {workshop} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {makePad, BTN, DPAD, STICK} from './pad.js';
import {studio, gameWorld, raceTrack, contacts, chip, crossCut, potCut, hallCut, rumbleMotor, consoleSet, rope, battery, bin} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, K = 1.25;
  /* ---------- sets ---------- */
  const shop = st.scene('#4d8f9e', '#4d8f9e'); workshop(shop);
  const game = st.scene('#7ec8f5', '#d8f2ff', {area: 13}), GW = gameWorld(game).userData;
  const track = st.scene('#7ec8f5', '#d8f2ff', {area: 13}), TR = raceTrack(track).userData;
  const S = (a, b, o) => studio(st, a, b, o);
  const room = S('#f3d9a6', '#c78a5a', {area: 11}), CS = consoleSet(room).userData;
  const sTeal = S('#2a9d9a', '#1f7f86'), sGold = S('#ffd76a', '#f2b93a'), sPurple = S('#6a5acd', '#4b3fa6'), sNavy = S('#3b4a8c', '#2a356b'), sGreen = S('#57c08a', '#3a9d6c'), sTeal2 = S('#38b0c9', '#2590aa');
  const sOrange = S('#f6a24a', '#e2832f'), sVio = S('#8a6fe0', '#6a52c4'), sSky = S('#7ad0e6', '#4aa7c9'), sGrey = S('#aab4c8', '#8792aa'), sDesk = S('#f3e3c2', '#d9b98a'), sMag = S('#e86aa0', '#c94f86'), sAmber = S('#ffb85a', '#f09a3a');
  const sRed = S('#ef7b6c', '#d65a4f'), sPink = S('#f08db4', '#d96a98'), sMint = S('#8fe0c0', '#5cc09c'), sBlue = S('#6aa8f0', '#4886d6'), sCream = S('#f6ecd2', '#e3cfa2'), sNavy2 = S('#44506e', '#2f3850'), sLime = S('#b6e06a', '#8fc24a');
  const sOr2 = S('#ff9f6b', '#f07f4a'), sDark = S('#3a2f5e', '#2a2147', {hemi: 1.2}), sWine = S('#b05a7a', '#8c4160'), sDark2 = S('#2f3f5e', '#223049', {hemi: 1.2}), sDark3 = S('#4a3a6e', '#352a52', {hemi: 1.2}), sBrown = S('#c99a6a', '#a87a4a');
  const sTeal3 = S('#4ab8a8', '#2f9888'), sVio2 = S('#7a8af0', '#5a68d0'), sClose = S('#66c2e0', '#46a2c4'), sCount = S('#5fd08f', '#3fb06c'), sHall = S('#f7c95a', '#e0a93a'), sRetro = S('#5a4a8c', '#3f336b'), sTime = S('#d98a5a', '#b96a3f'), sCheap = S('#6fc0a0', '#4fa080');
  const sR1 = S('#ff8f7a', '#e86f5a'), sR2 = S('#6fd08f', '#48b06c'), sR3 = S('#6aa8f0', '#4886d6');

  const P = makePad(shop);
  const G = makeCamper(game, {hat: 0xe2574c, coat: 0x3f8fe0}); G.head.pom.visible = false;
  const PL = makeCamper(room, {hat: 0x35c26b, coat: 0xff8a3d}), WK = makeCamper(room, {hat: 0x9a7fe8, coat: 0x22b8a6});
  /** the pad, face toward the camera, tilted back by rx */
  const put = (scene, x, y, z, rx = -0.3, ry = 0, k = K) => { if (P.root.parent !== scene) scene.add(P.root); P.root.visible = true; P.root.position.set(x, y, z); P.root.rotation.set(rx, ry, 0); P.root.scale.setScalar(k); st.sunAt(scene, x, 0, z); };
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const at = (o, scene, x, y, z, s = 1) => { if (o.parent !== scene) scene.add(o); o.visible = true; o.position.set(x, y, z); o.scale.setScalar(s); return o; };
  const hero = (x, y = 0, face = 1) => { G.root.visible = true; G.root.position.set(x, y, 0); G.root.rotation.set(0, face * PI / 2, 0); };

  /* ---------- extras ---------- */
  const sw = keep(contacts(sPurple)), ch = keep(chip(sNavy)), cc = keep(crossCut(sOrange));
  const pot = keep(potCut(sCream)), pot2 = keep(potCut(sCream)), hl = keep(hallCut(sVio2)), mBig = keep(rumbleMotor(sVio, true)), mSm = keep(rumbleMotor(sVio, false));
  const rp1 = keep(rope(room)), rp2 = keep(rope(room)), cell = keep(battery(sSky)), trash = keep(bin(sTeal3));
  const sparks = [...Array(10)].map(() => keep(mesh(new THREE.OctahedronGeometry(0.1, 0), 0xffe14d, {parent: sGold, line: 2, shadow: false, glow: 1})));
  const sweat = [...Array(3)].map(() => keep(mesh(ball(0.1, 10, 8), 0x8fe3ff, {parent: game, line: 2, shadow: false, glow: 0.4})));

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => {
    ex.forEach((x) => (x.visible = false)); P.parts(0); P.root.visible = false;
    for (const c of [G, PL, WK]) { c.root.visible = false; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(1); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0); c.stand(); c.arms(0.15, 0.15); c.head.mood(0.4); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, 0, 0); }
    GW.coin.visible = true; GW.coin.scale.setScalar(1); TR.bricks.forEach((b) => { b.position.copy(b.userData.h); b.rotation.set(0, 0, 0); b.visible = true; }); TR.car.position.set(-20, 0, 0); TR.car.rotation.set(0, 0, 0);
    CS.con.position.copy(CS.home); CS.con.rotation.set(0, 0, 0); pot.userData.pit.forEach((m) => (m.visible = false)); pot2.userData.pit.forEach((m) => (m.visible = false)); pot.rotation.set(0, 0, 0); pot2.rotation.set(0, 0, 0); hl.rotation.set(0, 0, 0);
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (sc) => { st.draw(sc); st.vignette(); };
  const blinky = (c, t) => c.head.blink(Math.max(0, 1 - Math.abs((t % 2.7) - 2.5) / 0.09));
  const INK = '#1b1830';
  /** TV frame around the game shots */
  const bezel = (coins = 0) => { ctx.save(); ctx.strokeStyle = INK; ctx.lineWidth = 60; ctx.beginPath(); ctx.roundRect(30, 30, W - 60, H - 60, 80); ctx.stroke(); ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.roundRect(64, 64, W - 128, H - 128, 52); ctx.stroke(); ctx.restore();
    for (let i = 0; i < 3; i++) { ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(140 + i * 74, 150, 32, 0, 7); ctx.fill(); ctx.fillStyle = '#ff4b6b'; ctx.beginPath(); ctx.arc(140 + i * 74, 150, 23, 0, 7); ctx.fill(); }
    O.pill(`COINS ${coins}`, 860, 150, 44, {bg: '#fff'}); };
  const panel = (x, y, w, h, col = 'rgba(27,24,48,.88)') => { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x, y, w, h, 36); ctx.fill(); ctx.restore(); };
  /** what the chip sees on the wire: a press that bounces (or a clean one). k: how much is drawn. Returns how many rising edges are drawn. */
  const EDGES = [0.2, 0.25, 0.3, 0.335, 0.38, 0.41, 0.455, 0.48, 0.52];
  const trace = (y, k, o = {}) => {
    const x0 = 130, x1 = 950, lo = y + 210, hi = y + 50, X = (u) => lerp(x0, x1, u); panel(90, y, 900, 260);
    if (o.shade > 0) { ctx.save(); ctx.fillStyle = 'rgba(255,210,63,.4)'; ctx.fillRect(X(0.2), y + 20, (X(0.56) - X(0.2)) * o.shade, 220); ctx.restore(); }
    ctx.save(); ctx.strokeStyle = o.col || '#7dff9a'; ctx.lineWidth = 12; ctx.lineJoin = ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(x0, lo); let lvl = 0, n = 0; const ed = o.clean ? [0.56] : EDGES;
    for (const e of ed) { if (e > k) break; ctx.lineTo(X(e), lvl ? hi : lo); lvl = 1 - lvl; ctx.lineTo(X(e), lvl ? hi : lo); if (lvl) n++; }
    ctx.lineTo(X(Math.min(k, 1)), lvl ? hi : lo); ctx.stroke(); ctx.restore(); return n;
  };
  /** where the chip thinks the stick is: centre cross, optional dead zone, the dot */
  const plot = (cx, cy, r, dx, dy, dz = 0, k = 1) => {
    ctx.save(); ctx.translate(cx, cy); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(0, 0, r + 22, 0, 7); ctx.fill(); ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
    ctx.strokeStyle = 'rgba(27,24,48,.35)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-r, 0); ctx.lineTo(r, 0); ctx.moveTo(0, -r); ctx.lineTo(0, r); ctx.stroke();
    if (dz > 0) { ctx.fillStyle = 'rgba(53,194,107,.45)'; ctx.strokeStyle = '#1f9e55'; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(0, 0, r * dz, 0, 7); ctx.fill(); ctx.stroke(); }
    const out = Math.hypot(dx, dy) > dz; ctx.fillStyle = INK; ctx.beginPath(); ctx.arc(dx * r, -dy * r, 34, 0, 7); ctx.fill(); ctx.fillStyle = out ? '#ff4b4b' : '#ffd23f'; ctx.beginPath(); ctx.arc(dx * r, -dy * r, 24, 0, 7); ctx.fill(); ctx.restore(); return out;
  };
  const bar = (y, v, name) => { panel(140, y, 800, 150); O.text(name, 300, y + 75, 50, {stroke: 0}); ctx.save(); ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.roundRect(440, y + 45, 440, 60, 24); ctx.fill(); ctx.fillStyle = '#35c26b'; ctx.beginPath(); ctx.roundRect(440, y + 45, Math.max(24, 440 * clamp(v)), 60, 24); ctx.fill(); ctx.restore(); };
  const hop = (t, t0, d = 0.6, h = 2.2) => { const u = (t - t0) / d; return u > 0 && u < 1 ? 4 * h * u * (1 - u) : 0; };
  const gcam = (x, y = 2.2, d = 15) => ({p: [x, y + 1.2, d], q: [x, y, 0], fov: 34});

  /* ================= 0 hook ================= */
  const tPress = L(0, 'press'), tChar = L(0, 'your', 2), tAnd0 = L(0, 'and');
  shot('hook', 0, (t) => {
    P.parts(0); const d = drop(t, 0.05, 0.4); put(shop, 0, 0.3 + d * 4, 0.9, -1.15, 0.25, 1.5); const q = squash(t, 0.45, 0.1); P.root.scale.set(1.5 * (1 + q), 1.5 * (1 - q), 1.5);
    st.move({p: [1.2, 6.2, 9.5], q: [0, 1.6, 0.2], fov: 34}, {p: [0.4, 5.4, 8.6], q: [0, 1.3, 0.3]}, smooth(prog(t, 0, tPress))); end(shop);
    O.text('IF YOU BUILD A', 540, 240, 76); O.text('GAME CONTROLLER', 540, 356, 100, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the dead zone", 540, 470, 60, 0.9, t);
  });
  fx(0.42, 'clunk', 0.8); fx(0.9, 'pop', 0.5);
  shot('press', tPress - 0.05, (t, a) => {
    P.parts(0); const k = clamp(1 - Math.abs(t - (tPress + 0.28)) / 0.14); put(sTeal, -BTN[0] * 2.3 + 0.2, 3, 0, -0.35, -0.3, 2.3); P.press(k); P.thumbAt(BTN[0], BTN[1], 0.45 * (1 - ease(t, a, 0.28)) + 0.0);
    st.move({p: [0.6, 3.9, 10], q: [0, 2.9, 0], fov: 34}, {p: [0.3, 3.7, 9], q: [0, 2.9, 0]}, prog(t, a, 1.2)); end(sTeal); badge('PRESS', 540, 420, 130, tPress + 0.22, t, {color: '#ffd23f'});
  });
  fx(tPress + 0.24, 'click', 0.9);
  shot('jump', tChar - 0.05, (t, a) => {
    const y = hop(t, tChar + 0.2, 0.7, 2.4); hero(0, y); G.arms(0.3 + y * 0.9, 0.3 + y * 0.9); G.head.mood(1, y > 0.1 ? 0.7 : 0.1); blinky(G, t);
    st.move(gcam(0.3), gcam(0), prog(t, a, 1.5)); st.sunAt(game, 0, 0, 0); end(game); bezel(); badge('JUMP!', 540, 430, 150, tChar + 0.22, t, {color: '#7dff9a'});
  });
  fx(tChar + 0.2, 'boing', 0.8); fx(tChar + 0.9, 'thump', 0.4);
  shot('have', tAnd0 - 0.05, (t, a) => {
    P.parts(0); put(sGold, 0, 3, 0, -0.3, 0.5 * Math.sin((t - a) * 1.6 + 0.6), K * (0.6 + 0.4 * clamp(spring(t, a, 2.6, 7), 0, 1.3)));
    sparks.forEach((m, i) => { const u = prog(t, a + 0.1 + i * 0.03, 0.9), an = i * 0.63; at(m, sGold, Math.cos(an) * (1.4 + u * 1.8), 3 + Math.sin(an) * (1 + u * 1.6), 0.5, (1 - u) * 1.6 + 0.01); m.rotation.z = t * 5 + i; });
    st.move({p: [0, 3.6, 11.5], q: [0, 2.7, 0], fov: 34}, {p: [0, 3.5, 10.6], q: [0, 2.7, 0]}, prog(t, a, 2)); end(sGold); badge('IT WORKS!', 540, 400, 120, a + 0.15, t, {color: '#7dff9a'});
  });
  fx(tAnd0 + 0.1, 'ding', 0.7);

  /* ================= 1 bounce, debounce ================= */
  const tYou1 = L(1, 'you'), tNot = L(1, 'not'), tFive2 = L(1, 'five', 2), tSo1 = L(1, 'so'), tFor = L(1, 'for'), tThat1 = L(1, "that's");
  const bnc = (u) => (u < 0 ? 0 : u > 1 ? 1 : 1 - Math.abs(Math.cos(u * PI * 4.5)) * (1 - u) ** 1.3);
  shot('bounce', L(1) - 0.05, (t, a) => {
    at(sw, sPurple, 0, 2.2, 0); const k = bnc((t - a - 0.55) / 1.3) * ease(t, a + 0.3, 0.25); sw.userData.set(k); sw.userData.spark.visible = k > 0.9 && t < a + 1.9; sw.userData.spark.rotation.y = t * 9; st.sunAt(sPurple, 0, 0, 0);
    st.move({p: [2.5, 4.4, 10.5], q: [0.2, 2.5, 0], fov: 34}, {p: [1.6, 3.8, 8.8], q: [0.5, 2.6, 0]}, prog(t, a, tYou1 - a)); end(sPurple); badge('INSIDE THE BUTTON', 540, 330, 76, a + 0.1, t); badge('BOING', 540, 470, 110, a + 0.9, t, {color: '#ff6b6b', rot: -0.05});
  });
  for (let i = 0; i < 5; i++) fx(L(1) + 0.55 + (i + 0.5) * 1.3 / 4.5, 'tick', 0.9 - i * 0.12);
  shot('five', tYou1 - 0.05, (t, a) => {
    at(ch, sNavy, 0, 0.6, 0, 1.2); ch.userData.look(Math.sin(t * 5) * 0.5, -1); ch.rotation.y = 0.2; st.sunAt(sNavy, 0, 0, 0);
    st.move({p: [0, 6.5, 9.5], q: [0, 3.2, 0], fov: 34}, {p: [0, 6.0, 8.6], q: [0, 3.1, 0]}, prog(t, a, 3)); end(sNavy);
    const n = trace(430, prog(t, a + 0.5, tNot - a - 0.9)); O.text('WHAT THE CHIP SEES', 540, 360, 58); O.pill(`PRESSES: ${n}`, 540, 790, 84, {bg: n > 1 ? '#ff6b6b' : '#ffd23f', color: n > 1 ? '#fff' : INK, scale: 1 + 0.12 * Math.exp(-((t * 6) % 1) * 3) * (n > 0 && n < 5 ? 1 : 0)});
  });
  for (let i = 0; i < 5; i++) fx(tYou1 + 0.45 + (tNot - tYou1 - 0.9) * (0.2 + i * 0.08), 'beep', 0.5);
  shot('notone', tNot - 0.05, (t, a) => {
    let y = 0, n = 0; for (let i = 0; i < 5; i++) { const t0 = tNot + 0.12 + i * 0.36; y += hop(t, t0, 0.34, 1.5); if (t > t0) n = i + 1; }
    hero(0, y); G.arms(1.2, 1.2); G.head.mood(-0.6, 0.8); G.head.gaze(0, 0.6);
    st.move(gcam(0, 2.4, 14), gcam(0, 2.4, 14.5), prog(t, a, 2), 0.03, t); st.sunAt(game, 0, 0, 0); end(game); bezel(); if (n) O.text(`x${n}`, 540, 420, 190, {color: n > 1 ? '#ff6b6b' : '#fff', scale: 1 + 0.25 * Math.exp(-(((t - tNot - 0.12) / 0.36) % 1) * 4)});
  });
  for (let i = 0; i < 5; i++) fx(tNot + 0.12 + i * 0.36, 'boing', 0.75);
  shot('waits', tSo1 - 0.05, (t, a) => {
    at(ch, sGreen, 0, 0.6, 0, 1.2); ch.rotation.y = -0.2; ch.userData.look(0, t < tFor ? -1 : 0); st.sunAt(sGreen, 0, 0, 0);
    st.move({p: [0.6, 6.2, 9.2], q: [0, 3.2, 0], fov: 34}, {p: [0, 6.0, 8.6], q: [0, 3.1, 0]}, prog(t, a, 3)); end(sGreen);
    const sh = prog(t, a + 0.5, tFor - a - 0.5); trace(430, t < tFor ? 0.19 + sh * 0.36 : 1, {clean: true, shade: sh}); O.text('WAIT...', 540, 360, 70, {color: '#ffd23f'}); O.pill(`${Math.round(sh * 5)} ms`, 540, 790, 84);
    if (t > tFor + 0.15) O.mark(true, 850, 500, 60, clamp(spring(t, tFor + 0.15, 2.4, 8), 0, 1.2));
  });
  for (let i = 0; i < 4; i++) fx(tSo1 + 0.6 + i * 0.4, 'tick', 0.35); fx(tFor + 0.15, 'ding', 0.6);
  shot('debounce', tThat1 - 0.05, (t, a) => {
    P.parts(0); const k = clamp(1 - Math.abs(t - (a + 0.75)) / 0.14); put(sTeal2, 0, 3, 0, -0.3, 0.25, K); P.press(k); P.thumbAt(BTN[0], BTN[1], 0.4 * (1 - ease(t, a + 0.3, 0.3)));
    st.move({p: [0.8, 3.7, 11.5], q: [0, 2.7, 0], fov: 34}, {p: [0.3, 3.5, 10.8], q: [0, 2.7, 0]}, prog(t, a, 2)); end(sTeal2); label('DEBOUNCING', a + 0.12, t, 400, P.cap, [0, 0, 0.1], 84);
  });
  fx(tThat1 + 0.72, 'click', 0.7); fx(tThat1 + 0.08, 'pop', 0.6);

  /* ================= 2 D-pad ================= */
  const tSo2 = L(2, 'so'), tFour = L(2, 'four'), tUnder = L(2, 'under'), tThat2 = L(2, "that's");
  shot('walk', L(2) - 0.05, (t, a) => {
    const y = hop((t - a) % 0.7, 0.05, 0.6, 1.0); hero(-1.6, y); G.head.gaze(1, 0.2); G.head.mood(-0.4, 0.2); G.arms(0.3, 1.6, 0, 0.4); GW.coin.rotation.z = t * 3;
    st.move(gcam(0.4, 2.2, 15), gcam(0.9, 2.2, 14.4), prog(t, a, 3)); st.sunAt(game, 0, 0, 0); end(game); bezel(); badge('ONLY UP AND DOWN', 540, 420, 74, a + 0.3, t, {color: '#ff6b6b'});
  });
  for (let i = 0; i < 3; i++) fx(L(2) + 0.05 + i * 0.7, 'boing', 0.45);
  shot('four', tSo2 - 0.05, (t, a) => {
    at(cc, sOrange, 0, 0, 0); cc.userData.domes.forEach((m, i) => m.scale.set(1, 0.55, 1).multiplyScalar(clamp(spring(t, tFour - 0.1 + i * 0.16, 2.6, 8), 0.01, 1.25)));
    const d = drop(t, tUnder, 0.45); cc.userData.cross.position.y = 0.72 + d * 5; cc.userData.cross.visible = t > tUnder; const rk = t > tUnder + 0.6 ? Math.sin((t - tUnder - 0.6) * 7) * 0.12 : 0; cc.userData.cross.rotation.set(rk, 0, rk * 0.6); st.sunAt(sOrange, 0, 0, 0);
    st.move({p: [0, 8.5, 8.5], q: [0, -1.4, 0.6], fov: 34}, {p: [0, 7.5, 7.8], q: [0, -1.2, 0.6]}, prog(t, a, 3)); end(sOrange); badge('4 BUTTONS', 540, 360, 96, tFour, t); badge('1 CROSS', 540, 480, 96, tUnder + 0.4, t, {color: '#ffd23f'});
  });
  for (let i = 0; i < 4; i++) fx(tFour - 0.1 + i * 0.16, 'pop', 0.6); fx(tUnder + 0.42, 'clunk', 0.7);
  shot('dpad', tThat2 - 0.05, (t, a) => {
    P.parts(2); put(sPurple, 0, 3, 0, -0.3, 0.3, K); P.dpad.scale.setScalar(clamp(spring(t, a, 2.6, 7), 0.01, 1.3)); const r = t > a + 0.7 ? Math.sin((t - a - 0.7) * 6) : 0; P.rock(r, 0); if (t > a + 0.5) P.thumbAt(DPAD[0] + r * 0.14, DPAD[1], 0.02);
    st.move({p: [-1.4, 3.8, 11], q: [-0.3, 2.8, 0], fov: 34}, {p: [-0.9, 3.6, 10.2], q: [-0.3, 2.8, 0]}, prog(t, a, 2)); end(sPurple); label('D-PAD', a + 0.12, t, 400, P.cross, [0, 0, 0.1], 90);
  });
  fx(tThat2, 'pop', 0.7); fx(tThat2 + 0.8, 'click', 0.5); fx(tThat2 + 1.3, 'click', 0.5);

  /* ================= 3 wireless ================= */
  const tSome = L(3, 'someone'), tTrips = L(3, 'trips'), tFlies = L(3, 'flies'), tSo3 = L(3, 'so'), tRadio = L(3, 'radio'), tBatt = L(3, 'battery'), tNow = L(3, 'now');
  const HAND = [-2.9, 1.5, 1.3], PORT = [1.8, 2.6, -3.4];
  const roomBase = (t) => { PL.root.visible = true; PL.root.position.set(-2.9, 0, 2.0); PL.root.rotation.y = PI - 0.25; PL.arms(0.3, 0.3, 1.2, 1.2); st.sunAt(room, 0, 0, 0); };
  shot('cable', L(3) - 0.05, (t, a) => {
    roomBase(t); at(rp1, room, 0, 0, 0); at(rp2, room, 0, 0, 0); const mid = [-0.4, 0.55 + 0.04 * Math.sin(t * 5), -1.0]; rp1.userData.link(PORT, mid); rp2.userData.link(mid, HAND);
    const k = smooth(prog(t, a, tSome - a)); st.move({p: [3.2, 3.6, 5], q: [2.0, 2.5, -3.4], fov: 34}, {p: [0.2, 4.2, 12.5], q: [-0.4, 2.0, -1], fov: 36}, k); end(room); badge('THE CABLE', 540, 400, 110, a + 0.2, t, {color: '#ff6b6b'});
  });
  shot('trip', tSome - 0.05, (t, a) => {
    roomBase(t); at(rp1, room, 0, 0, 0); at(rp2, room, 0, 0, 0); const k = prog(t, a, tTrips + 0.15 - a), fall = ease(t, tTrips + 0.15, 0.4), wx = lerp(5.2, -0.2, k) - fall * 1.6;
    WK.root.visible = true; WK.root.position.set(wx, 0.05 + fall * 0.5, -1.0); WK.root.rotation.set(0, -PI / 2, 0); WK.body.rotation.x = fall * 1.35; WK.walk((t - a) * 11 * (1 - fall), 0.7); WK.arms(0.4 + fall * 2, 0.4 + fall * 2, fall, fall); WK.head.mood(fall ? -1 : 0.6, fall ? 0.9 : 0);
    const fl = prog(t, tFlies - 0.1, 0.75), mid = [lerp(-0.4, -1.6, fall), 0.55 + fall * 0.3, -1.0]; const cx = lerp(2.4, 0.4, fl), cy = 2.39 + 2.2 * 4 * fl * (1 - fl) * 0.5 - 2.3 * fl * fl, cz = lerp(-3.9, 0.2, fl);
    CS.con.position.set(cx, Math.max(0.05, cy), cz); CS.con.rotation.set(fl * 5, fl * 2, fl * 3); rp1.userData.link([cx - 0.6, Math.max(0.1, cy) + 0.2, cz + 0.5], mid); rp2.userData.link(mid, HAND);
    PL.head.g.rotation.y = fl > 0 ? 0.9 : 0; st.move({p: [0.6, 4.4, 13.5], q: [0.2, 2.1, -1], fov: 36}, {p: [0.2, 4.0, 12.5], q: [0, 1.9, -1]}, prog(t, a, 3), fl >= 1 ? 0.08 * Math.exp(-5 * (t - tFlies - 0.65)) : 0, t); end(room);
    badge('OOPS', 540, 420, 150, tTrips + 0.15, t, {color: '#ff6b6b', rot: 0.06});
  });
  for (let i = 0; i < 4; i++) fx(tSome + i * 0.28, 'scuff', 0.35); fx(tTrips + 0.15, 'twang', 0.8); fx(tFlies - 0.1, 'whoosh', 0.7); fx(tFlies + 0.62, 'thud', 1); fx(tFlies + 0.7, 'rattle', 0.6);
  shot('radio', tSo3 - 0.05, (t, a) => {
    P.parts(t > tRadio ? 3 : 2); put(sSky, 0, 3, 0, -0.3, 0.35 - 0.7 * ease(t, tBatt - 0.2, 0.5), K); if (t < tRadio) { P.cable.position.y = (t > a + 0.5 ? (t - a - 0.5) * 9 : 0); } else P.cable.position.y = 0;
    const d = drop(t, tBatt, 0.4); at(cell, sSky, 0, 3.2 + d * 4, -0.6, t > tBatt + 0.42 ? 0.01 : 1.6); cell.visible = t > tBatt - 0.05 && t < tBatt + 0.42; P.led.scale.setScalar(1 + 0.6 * Math.abs(Math.sin(t * 8)));
    st.move({p: [0.8, 3.8, 11.5], q: [0, 2.9, 0], fov: 34}, {p: [0, 3.6, 10.6], q: [0, 2.9, 0]}, prog(t, a, 3)); end(sSky);
    if (t > tRadio) { const c = st.px(P.led); ctx.save(); ctx.strokeStyle = '#fff'; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const u = ((t - tRadio) * 1.2 + i / 3) % 1; ctx.globalAlpha = 1 - u; ctx.lineWidth = 12; ctx.beginPath(); ctx.arc(c[0], c[1], 40 + u * 260, -PI * 0.8, -PI * 0.2); ctx.stroke(); } ctx.restore(); }
    badge('NO WIRE', 540, 420, 110, a + 0.6, t, {color: '#ffd23f'});
  });
  fx(tSo3 + 0.5, 'snap', 0.8); fx(tRadio, 'blink', 0.7); fx(tRadio + 0.4, 'blink', 0.5); fx(tBatt + 0.4, 'clunk', 0.7);
  shot('wireless', tNow - 0.05, (t, a) => {
    P.parts(3); st.sunAt(room, 0, 0, 0); put(room, -1.4, 2.6, 3.4, -0.2, 0.5, 1.1); WK.root.visible = true; WK.root.position.set(lerp(5.5, -5.5, prog(t, a, 2.6)), 0, -1.0); WK.root.rotation.y = -PI / 2; WK.walk((t - a) * 10, 0.6); WK.arms(0.3, 0.3, Math.sin((t - a) * 10) * 0.5, -Math.sin((t - a) * 10) * 0.5); WK.head.mood(1, 0.3);
    st.move({p: [0, 4.0, 13], q: [0, 2.4, -1], fov: 36}, {p: [0.4, 3.8, 12.2], q: [0.2, 2.3, -1]}, prog(t, a, 2.4)); end(room);
    const c = st.px(P.led), e = st.px(CS.con, [0, 0.3, 0.5]); ctx.save(); ctx.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { const u = ((t - a) * 0.9 + i / 6) % 1; ctx.globalAlpha = Math.sin(u * PI); ctx.beginPath(); ctx.arc(lerp(c[0], e[0], u), lerp(c[1], e[1], u) - Math.sin(u * PI) * 120, 13, 0, 7); ctx.fill(); } ctx.restore();
    label('WIRELESS', a + 0.12, t, 400, P.led, [0, 0, 0], 90);
  });
  fx(tNow + 0.05, 'pop', 0.7); fx(tNow + 0.5, 'ding', 0.5);

  /* ================= 4 rumble ================= */
  const tCrash = L(4, 'crash'), tAnd4 = L(4, 'and'), tSo4 = L(4, 'so'), tWith = L(4, 'with'), tBig = L(4, 'a', 2), tSmall = L(4, 'a', 3), tThat4 = L(4, "that's");
  const tHit = Math.min(tCrash + 0.7, tAnd4 - 0.3);
  shot('nothing', L(4) - 0.05, (t, a) => {
    P.parts(3); put(sGrey, 0, 3, 0, -0.3, -0.25, K); P.thumbAt(DPAD[0], DPAD[1], 0.02);
    st.move({p: [-0.6, 3.7, 11.2], q: [0, 2.8, 0], fov: 34}, {p: [0, 3.6, 10.6], q: [0, 2.8, 0]}, prog(t, a, 2)); end(sGrey); badge('FEELS LIKE... NOTHING', 540, 420, 70, a + 0.4, t);
  });
  shot('crash', tCrash - 0.05, (t, a) => {
    const u = t - tHit, x = u < 0 ? -1.25 + u * 13 : -1.25 - 0.5 * (1 - Math.exp(-u * 5)); TR.car.position.set(x, 0, 0); TR.car.rotation.z = u > 0 ? 0.12 * Math.exp(-u * 4) : 0; TR.wh.forEach((w) => (w.rotation.y = x * 3));
    if (u > 0) TR.bricks.forEach((b, i) => { const h = b.userData.h, vx = 3 + rnd(i) * 6, vy = 2 + rnd(i + 7) * 5 + b.userData.r, vz = (rnd(i + 3) - 0.5) * 5; b.position.set(h.x + vx * u, Math.max(0.2, h.y + vy * u - 9 * u * u), h.z + vz * u); b.rotation.set(u * (3 + i), u * 2, u * (2 + i % 3)); });
    st.move({p: [x * 0.4 - 1, 3.2, 13], q: [x * 0.4, 1.4, 0], fov: 34}, {p: [0.6, 3.0, 12], q: [0.3, 1.4, 0]}, prog(t, a, 1.2), u > 0 ? 0.25 * Math.exp(-u * 5) : 0, t); st.sunAt(track, 0, 0, 0); end(track); bezel(); badge('CRASH!', 540, 430, 170, tHit, t, {color: '#ff6b6b', rot: -0.05});
  });
  hum.push({name: 'engine', a: tCrash - 0.05, b: tHit, gain: 1.2}); fx(tHit, 'crash', 1); fx(tHit + 0.15, 'rattle', 0.6);
  shot('sits', tAnd4 + 0.05, (t, a) => {
    P.parts(3); put(sDesk, 0, 0.32, 0.5, -1.35, 0.3, 1.3); st.move({p: [0.5, 5.2, 9], q: [0, 0.8, 0.3], fov: 34}, {p: [0.2, 4.8, 8.4], q: [0, 0.8, 0.3]}, prog(t, a, 3)); end(sDesk);
    O.text('. . .', 540, 420, 150, {alpha: clamp((t - a - 0.3) * 3)});
  });
  fx(tAnd4 + 0.5, 'cricket', 0.7);
  shot('motors', tSo4 - 0.05, (t, a) => {
    at(mBig, sVio, -0.9, 3.6, 0, clamp(spring(t, a + 0.25, 2.6, 7), 0.01, 1.3)); at(mSm, sVio, 0.5, 1.7, 0.4, clamp(spring(t, a + 0.5, 2.6, 7), 0.01, 1.3)); mBig.rotation.y = mSm.rotation.y = -0.9; const sp = ease(t, a + 0.7, 0.8); mBig.userData.rot.rotation.x = t * 9 * sp; mSm.userData.rot.rotation.x = t * 26 * sp; st.sunAt(sVio, 0, 0, 0);
    st.move({p: [1.5, 3.6, 11], q: [0, 2.7, 0], fov: 34}, {p: [0.8, 3.4, 10], q: [0, 2.7, 0]}, prog(t, a, 3)); end(sVio); label('LOPSIDED WEIGHT', tWith, t, 400, mBig.userData.rot, [0, 0.3, 0], 70);
  });
  fx(tSo4 + 0.25, 'pop', 0.7); fx(tSo4 + 0.5, 'pop', 0.6); hum.push({name: 'buzzhum', a: tSo4 + 0.7, b: tBig, gain: 0.7});
  shot('bigsmall', tBig - 0.05, (t, a) => {
    const two = t > tSmall; at(mBig, sAmber, -0.2, 3.9, 0, 1.15); at(mSm, sAmber, 0.3, 1.75, 0.3, 1.25); mBig.rotation.y = mSm.rotation.y = -1.25; mBig.userData.rot.rotation.x = t * 10; mSm.userData.rot.rotation.x = t * 34;
    if (!two) { mBig.position.x += Math.sin(t * 20) * 0.16; mBig.position.y += Math.cos(t * 20) * 0.16; } else { mSm.position.x += Math.sin(t * 90) * 0.045; mSm.position.y += Math.cos(t * 90) * 0.045; } st.sunAt(sAmber, 0, 0, 0);
    st.move({p: [0, 3.5, 11], q: [0, 2.8, 0], fov: 34}, {p: [0, 3.4, 10.4], q: [0, 2.8, 0]}, prog(t, a, 3), two ? 0.02 : 0.06, t); end(sAmber); badge('DEEP SHAKE', 540, 330, 100, a + 0.2, t, {color: two ? '#fff' : '#ffd23f'}); badge('BUZZ', 540, 1180, 110, tSmall + 0.15, t, {color: '#ffd23f'});
  });
  hum.push({name: 'rumblehum', a: tBig, b: tSmall, gain: 1.4}); hum.push({name: 'buzzhum', a: tSmall, b: tThat4, gain: 1.1});
  shot('rumble', tThat4 - 0.05, (t, a) => {
    P.parts(4); put(sMag, 0, 3.1, 0, -0.3, 0.2, K); P.grips.forEach((g, i) => g.scale.setScalar(clamp(spring(t, a + i * 0.12, 2.6, 7), 0.01, 1.3))); if (t > a + 0.55) P.shake(t, 0.05, 34);
    st.move({p: [0.5, 3.7, 11.6], q: [0, 2.7, 0], fov: 34}, {p: [0, 3.5, 10.8], q: [0, 2.7, 0]}, prog(t, a, 2), t > a + 0.55 ? 0.03 : 0, t); end(sMag); label('RUMBLE', a + 0.12, t, 400, P.grips[1], [0, -0.3, 0.2], 90);
  });
  fx(tThat4, 'pop', 0.7); hum.push({name: 'rumblehum', a: tThat4 + 0.55, b: L(5), gain: 1.3});

  /* ================= 5 analog stick ================= */
  const tSprint = L(5, 'sprint'), tStand = L(5, 'stand'), tNever = L(5, 'never'), tSo5 = L(5, 'so'), tMeas = L(5, 'measures'), tThat5 = L(5, "that's");
  shot('hard', L(5) - 0.05, (t, a) => {
    P.parts(4); const u = t - a, push = 0.5 + 0.5 * Math.sin(u * 9); put(sRed, -DPAD[0] * 2.1 - 0.3, 3, 0, -0.35, 0.3, 2.1); P.rock(1, 0); P.thumbAt(DPAD[0] + 0.16, DPAD[1], 0.02 - 0.03 * push); P.body.position.z = -0.05 * push * prog(t, a, 1.5); P.body.rotation.y = 0.05 * push * prog(t, a, 1.5);
    st.move({p: [0.4, 3.9, 10.5], q: [0, 2.9, 0], fov: 34}, {p: [0.1, 3.7, 9.6], q: [0, 2.9, 0]}, prog(t, a, 3), 0.015 * prog(t, a, 1.5), t); end(sRed); O.pill('ON', 540, 400, 130, {bg: '#35c26b', color: '#fff'}); badge('HARDER? STILL JUST "ON"', 540, 560, 58, a + 1.0, t);
  });
  for (let i = 0; i < 3; i++) fx(L(5) + 0.3 + i * 0.7, 'strain', 0.4);
  shot('sprint', tSprint - 0.05, (t, a) => {
    const v = 8.5, d1 = (tStand - tSprint) * v, run1 = t < tStand, stop = t >= tStand && t < tNever, x = -7 + (run1 ? (t - tSprint) * v : stop ? d1 : d1 + (t - tNever) * v);
    hero(Math.min(x, 4.8), 0); if (!stop && x < 4.8) { G.walk(t * 22, 0.9); G.arms(0.3, 0.3, Math.sin(t * 22), -Math.sin(t * 22)); G.body.rotation.x = 0.3; } GW.coin.rotation.z = t * 3; G.head.mood(stop ? 0 : 0.5, stop ? 0 : 0.5);
    const cx = clamp(G.root.position.x + 1, -6, 3.4); st.move(gcam(cx, 2.2, 15), gcam(cx, 2.2, 15), 0); st.sunAt(game, cx, 0, 0); end(game); bezel(); O.pill(stop ? 'SPEED 0%' : 'SPEED 100%', 540, 420, 90, {bg: stop ? '#fff' : '#ff6b6b', color: stop ? INK : '#fff'}); badge('TIPTOE? NOPE', 540, 560, 70, tNever + 0.3, t, {color: '#ffd23f'});
  });
  hum.push({name: 'steps', a: tSprint, b: tStand, gain: 1}); fx(tStand, 'brake', 0.6); hum.push({name: 'steps', a: tNever, b: tSo5 - 0.1, gain: 1});
  shot('lever', tSo5 - 0.05, (t, a) => {
    P.parts(5); put(sMint, -STICK[0] * 1.9, 3.3, 0, -0.5, 0.1, 1.9); P.stick.scale.setScalar(clamp(spring(t, a + 0.35, 2.6, 7), 0.01, 1.3)); const v = t > tMeas ? 0.5 - 0.5 * Math.cos((t - tMeas) * 2.6) : 0; P.tilt(v, 0); if (t > a + 0.9) P.thumbAt(STICK[0] + v * 0.16, STICK[1], 0.03 + 0.4 * (1 - ease(t, a + 0.9, 0.3)), 0.52);
    st.move({p: [0.5, 4.2, 10.5], q: [0, 3.1, 0], fov: 34}, {p: [0, 4.0, 9.6], q: [0, 3.1, 0]}, prog(t, a, 3)); end(sMint); if (t > tMeas - 0.2) { bar(330, v, 'TILT'); O.text(`${Math.round(v * 100)}%`, 540, 560, 100, {color: '#ffd23f'}); }
  });
  fx(tSo5 + 0.35, 'pop', 0.8); fx(tMeas, 'slide', 0.4); fx(tMeas + 1.2, 'slide', 0.3);
  shot('stick', tThat5 - 0.05, (t, a) => {
    P.parts(5); put(sBlue, 0, 3, 0, -0.35, -0.3, K); const an = (t - a) * 4; P.tilt(Math.cos(an) * 0.8, Math.sin(an) * 0.8); P.thumbAt(STICK[0] + Math.cos(an) * 0.13, STICK[1] + Math.sin(an) * 0.13, 0.03, 0.52);
    st.move({p: [-0.6, 3.8, 11.2], q: [0, 2.7, 0], fov: 34}, {p: [0, 3.6, 10.6], q: [0, 2.7, 0]}, prog(t, a, 2)); end(sBlue); label('ANALOG STICK', a + 0.12, t, 400, P.lever, [0, 0, 0.3], 84);
  });
  fx(tThat5, 'ding', 0.6);

  /* ================= 6 inside: the carbon track ================= */
  const tAnd6 = L(6, 'and'), tLike6 = L(6, 'like'), tWip = L(6, 'wipers'), tCarb = L(6, 'carbon');
  shot('inside', L(6) - 0.05, (t, a) => {
    at(pot, sCream, -1.05, 4.3, 0, 0.62 * clamp(spring(t, a + 0.1, 2.6, 7), 0.01, 1.2)); at(pot2, sCream, 0.95, 1.6, 0.3, 0.62 * clamp(spring(t, a + 0.3, 2.6, 7), 0.01, 1.2)); pot.userData.wipe(Math.sin(t * 2.4) * 1.5); pot2.userData.wipe(Math.cos(t * 3.1) * 1.3); st.sunAt(sCream, 0, 0, 0);
    st.move({p: [0.8, 3.6, 11.5], q: [0, 2.9, 0], fov: 34}, {p: [0.2, 3.4, 10.6], q: [0, 2.9, 0]}, prog(t, a, 3)); end(sCream); label('WIPER', tWip, t, 330, pot.userData.w, [0, 1.2, 0.1], 76); if (t > tCarb) O.callout('CARBON TRACK', 620, 1210, st.px(pot2, [-0.95, 0.95, 0.2]), clamp(spring(t, tCarb, 2.3, 9), 0, 1.2), 66);
    O.text('LEFT / RIGHT', 760, 640, 46, {alpha: clamp((t - a - 0.6) * 3)}); O.text('UP / DOWN', 330, 1060, 46, {alpha: clamp((t - a - 0.8) * 3)});
  });
  fx(L(6) + 0.1, 'pop', 0.6); fx(L(6) + 0.3, 'pop', 0.5); hum.push({name: 'scrapehum', a: L(6) + 0.5, b: tLike6, gain: 0.5});
  shot('volt', tAnd6 - 0.05, (t, a) => {
    const an = Math.sin((t - a) * 2.2) * 1.5; at(pot, sNavy2, 0, 3.6, 0, 1); pot.userData.wipe(an); at(ch, sNavy2, 0, 0.3, 1.2, 0.6); ch.userData.look(an / 1.5, -1); st.sunAt(sNavy2, 0, 0, 0);
    st.move({p: [0.4, 3.9, 11.5], q: [0, 2.6, 0], fov: 34}, {p: [0, 3.7, 10.8], q: [0, 2.6, 0]}, prog(t, a, 3)); end(sNavy2); const tp = st.px(pot, [pot.userData.tip(an)[0], pot.userData.tip(an)[1], 0.3]); O.pill(`${(1.65 + an * 0.9).toFixed(1)} V`, clamp(tp[0], 220, 860), tp[1] - 120, 70);
  });
  shot('ruler', tLike6 - 0.05, (t, a) => {
    const an = Math.sin((t - a) * 2.6 + 0.4) * 1.5; at(pot, sLime, 0, 3.0, 0, 0.9); pot.userData.wipe(an); st.sunAt(sLime, 0, 0, 0);
    st.move({p: [-0.4, 3.6, 11.5], q: [0, 3.4, 0], fov: 34}, {p: [0, 3.5, 11], q: [0, 3.4, 0]}, prog(t, a, 2)); end(sLime);
    const k = clamp(spring(t, a + 0.1, 2.4, 8), 0, 1.15); ctx.save(); ctx.translate(540, 420); ctx.scale(k, k); ctx.fillStyle = INK; ctx.beginPath(); ctx.roundRect(-420, -70, 840, 140, 20); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(-406, -56, 812, 112, 12); ctx.fill(); ctx.fillStyle = INK;
    for (let i = 0; i <= 20; i++) ctx.fillRect(-380 + i * 38 - 3, -56, 6, i % 5 ? 34 : 60); const mx = (an / 1.5) * 380; ctx.fillStyle = '#ff4b4b'; ctx.beginPath(); ctx.moveTo(mx, 10); ctx.lineTo(mx - 30, 96); ctx.lineTo(mx + 30, 96); ctx.closePath(); ctx.fill(); ctx.strokeStyle = INK; ctx.lineWidth = 8; ctx.stroke(); ctx.restore();
  });
  fx(tLike6 + 0.1, 'pop', 0.6);

  /* ================= 7 never quite centred ================= */
  const tIt7 = L(7, 'it', 2), tAnd7 = L(7, 'and'), tOff = L(7, 'off'), tLike7 = L(7, 'like'), tWhen = L(7, 'when');
  const OFFC = 0.07;
  shot('spring', L(7) - 0.05, (t, a) => {
    P.parts(5); const rel = a + 0.9, u = t - rel, v = u < 0 ? 0.95 * ease(t, a + 0.1, 0.4) : OFFC + (0.95 - OFFC) * Math.exp(-u * 7) * Math.cos(u * 24); put(sOr2, -STICK[0] * 2.2, 3.3, 0, -0.55, -0.1, 2.2); P.tilt(v, 0);
    P.thumbAt(STICK[0] + Math.min(v, 0.95) * 0.16 * (u < 0 ? 1 : 0) + (u > 0 ? 0.16 : 0), STICK[1] - (u > 0 ? u * 1.2 : 0), 0.03 + (u > 0 ? u * 2 : 0), 0.52); P.thumb.visible = u < 0.45;
    st.move({p: [0.4, 4.2, 10.5], q: [0, 3.1, 0], fov: 34}, {p: [0, 4.0, 9.4], q: [0, 3.1, 0]}, prog(t, a, 3)); end(sOr2); badge('LET GO...', 540, 400, 96, rel - 0.1, t); badge('ALMOST', 540, 520, 80, rel + 0.9, t, {color: '#ffd23f'});
  });
  fx(L(7) + 0.9, 'twang', 0.7);
  shot('hair', tIt7 - 0.05, (t, a) => {
    P.parts(5); put(sDark, 0, 1.7, 0, -0.45, 0, 0.95); P.tilt(OFFC * 3, 0); st.move({p: [0, 4.4, 11.5], q: [0, 3.4, 0], fov: 34}, {p: [0, 4.3, 11], q: [0, 3.4, 0]}, prog(t, a, 2)); end(sDark);
    const k = clamp(spring(t, a + 0.05, 2.4, 8), 0, 1.1); plot(540, 640, 250, OFFC + 0.004 * Math.sin(t * 30), 0, 0, k); O.text('WHAT THE CHIP SEES', 540, 300, 58); O.pill('RIGHT: 7%', 540, 990, 76, {bg: '#ff6b6b', color: '#fff', scale: clamp(spring(t, a + 0.6, 2.4, 8), 0, 1.15)});
  });
  fx(tIt7 + 0.05, 'pop', 0.6); fx(tIt7 + 0.6, 'beep', 0.5);
  shot('cliff', tAnd7 - 0.05, (t, a) => {
    const edge = tOff + 0.15, x = Math.min(6.1, lerp(3.4, 6.1, prog(t, a, edge - a))), f = Math.max(0, t - edge); hero(x + f * 1.2, -9 * f * f); G.walk(t * 5, 0.25); G.head.gaze(f ? 0 : -1, f ? 1 : 0); G.head.g.rotation.y = f ? 0 : -1.0; G.head.mood(f ? -1 : 0.2, f ? 1 : 0); G.arms(f ? 2.6 : 0.2, f ? 2.6 : 0.2); G.root.rotation.z = -f * 1.5; GW.coin.visible = false;
    st.move(gcam(5.2, 1.6, 15), gcam(5.6, 1.2, 14), prog(t, a, 3)); st.sunAt(game, 5, 0, 0); end(game); bezel(); O.pill('SPEED 7%', 540, 420, 80, {bg: '#fff'}); badge('NO NO NO', 540, 560, 110, edge - 0.5, t, {color: '#ff6b6b'});
  });
  hum.push({name: 'steps', a: tAnd7, b: tOff + 0.15, gain: 0.5}); fx(tOff + 0.15, 'slide', 0.8); fx(tOff + 0.75, 'splat', 0.7);
  shot('car', tLike7 - 0.05, (t, a) => {
    TR.bricks.forEach((b) => (b.visible = false)); const x = -14 + (t - a) * 9, k = ease(t, tWhen, 1.6); TR.car.position.set(x, 0, 0.9 - k * 2.9); TR.car.rotation.y = k * 0.3; TR.wh.forEach((w) => (w.rotation.y = x * 3));
    st.move({p: [x - 9, 5.5, 0.6], q: [x + 2, 0.6, 0], fov: 36}, {p: [x - 9, 5.5, 0.6], q: [x + 2, 0.6, 0]}, 0); st.sunAt(track, x, 0, 0); end(track); badge('HANDS OFF...', 540, 400, 84, a + 0.2, t); badge('PULLS LEFT', 540, 520, 96, tWhen + 0.5, t, {color: '#ff6b6b'});
  });
  hum.push({name: 'engine', a: tLike7, b: L(8) - 0.1, gain: 0.9}); fx(tWhen + 0.9, 'brake', 0.5);

  /* ================= 8 the question ================= */
  const tWithout = L(8, 'without');
  shot('how', L(8) - 0.05, (t, a) => {
    const x = 4.6 + (t - a) * 0.3; hero(x, 0); G.walk(t * 5, 0.25); G.head.g.rotation.y = -1.2; G.head.gaze(0, 0); G.head.mood(-0.8, 0.5); G.arms(0.5, 0.5); GW.coin.visible = false;
    sweat.forEach((m, i) => { const u = ((t - a) * 1.2 + i / 3) % 1; at(m, game, x - 0.3 + i * 0.3, 2.5 - u * 1.2, 0.7, 1 - u); });
    st.move(gcam(5.0, 1.9, 11), gcam(5.3, 1.9, 9.5), prog(t, a, 3)); st.sunAt(game, 5, 0, 0); end(game); bezel(); O.text('?', 540, 440, 300, {color: '#ffd23f', rot: 0.12 * Math.sin(t * 3), scale: clamp(spring(t, a + 0.25, 2.4, 7), 0, 1.25)});
  });
  fx(L(8) + 0.25, 'pop', 0.8); hum.push({name: 'steps', a: L(8), b: tWithout, gain: 0.4});
  shot('nofix', tWithout - 0.05, (t, a) => {
    P.parts(5); put(sWine, -STICK[0] * 2.0, 3.2, 0, -0.5, 0.25, 2.0); P.tilt(OFFC * 3 + 0.01 * Math.sin(t * 20), 0); st.move({p: [-0.5, 4.1, 10.5], q: [0, 3.0, 0], fov: 34}, {p: [0, 3.9, 9.8], q: [0, 3.0, 0]}, prog(t, a, 2)); end(sWine);
    badge('THE STICK STAYS CROOKED', 540, 420, 64, a + 0.15, t);
  });

  /* ================= 9 THE DEAD ZONE ================= */
  const tClose = L(9, 'close'), tZero = L(9, 'zero'), tThat9 = L(9, "that's");
  shot('zero', L(9) - 0.05, (t, a) => {
    at(ch, sDark2, 0, 0.5, 0.8, 0.8); ch.userData.look(0.3, -1); st.sunAt(sDark2, 0, 0, 0); st.move({p: [0, 6.0, 10], q: [0, 3.6, 0], fov: 34}, {p: [0, 5.8, 9.6], q: [0, 3.6, 0]}, prog(t, a, 3)); end(sDark2);
    const dz = 0.24 * clamp(spring(t, tClose - 0.1, 2.2, 8), 0, 1.2); plot(540, 660, 260, OFFC + 0.004 * Math.sin(t * 30), 0, dz); const z = t > tZero;
    O.pill(z ? 'OUTPUT: 0' : 'OUTPUT: 7%', 540, 300, 84, {bg: z ? '#35c26b' : '#ff6b6b', color: '#fff', scale: 1 + (z ? 0.25 * Math.exp(-(t - tZero) * 6) : 0)}); if (t > tClose) O.text('CLOSE ENOUGH', 540, 1030, 60, {color: '#7dff9a', alpha: clamp((t - tClose) * 4)});
  });
  fx(tClose - 0.1, 'chargeup', 0.7); fx(tZero, 'ding', 0.9);
  shot('deadzone', tThat9 - 0.05, (t, a) => {
    P.parts(9); put(sLime, -STICK[0] * 1.7, 3.2, 0, -0.55, 0.15, 1.7); P.dz.scale.setScalar(clamp(spring(t, a + 0.05, 2.4, 6), 0.01, 1.4) * (1 + 0.06 * Math.sin(t * 8))); P.tilt(OFFC * 3, 0);
    st.move({p: [0.5, 4.2, 11], q: [0, 3.0, 0], fov: 34}, {p: [0, 4.0, 10], q: [0, 3.0, 0]}, prog(t, a, 2.4)); end(sLime); label('DEAD ZONE', a + 0.12, t, 400, P.dz, [0.3, 0.1, 0], 96);
  });
  fx(tThat9 + 0.05, 'pop', 0.9); fx(tThat9 + 0.3, 'ding', 0.6);

  /* ================= 10 stick drift ================= */
  const tOver = L(10, 'over'), tOutside = L(10, 'outside'), tAnd10 = L(10, 'and', 2), tThat10 = L(10, "that's");
  shot('scrape', L(10) - 0.05, (t, a) => {
    const an = Math.sin((t - a) * 9) * 0.7; at(pot, sBrown, 0, 2.2, 0, 1.5); pot.userData.wipe(an); const k = prog(t, a, tOver - a); pot.userData.pit.forEach((m, i) => (m.visible = k > (i + 1) / 8));
    const tip = pot.userData.tip(an); pot.userData.dust.forEach((m, i) => { const u = ((t - a) * 1.6 + rnd(i)) % 1; m.visible = true; m.position.set(tip[0] + (rnd(i + 4) - 0.5) * 1.6 * u, tip[1] + u * (1.2 + rnd(i + 2)) - 2.2 * u * u, 0.4 + u * 0.6); m.scale.setScalar(1 - u * 0.6); }); st.sunAt(sBrown, 0, 0, 0);
    st.move({p: [0.6, 4.8, 9], q: [0, 4.0, 0], fov: 34}, {p: [0, 4.6, 7.6], q: [0, 4.1, 0]}, prog(t, a, 3), 0.015, t); end(sBrown); badge('SCRAPE', 540, 380, 120, a + 0.3, t, {color: '#ff6b6b', rot: -0.04});
  });
  hum.push({name: 'scrapehum', a: L(10), b: tOver, gain: 1.4});
  shot('wear', tOver - 0.05, (t, a) => {
    at(ch, sDark3, 0, 0.5, 0.8, 0.8); st.sunAt(sDark3, 0, 0, 0); st.move({p: [0, 6.0, 10], q: [0, 3.6, 0], fov: 34}, {p: [0, 5.8, 9.6], q: [0, 3.6, 0]}, prog(t, a, 3)); end(sDark3);
    const k = smooth(prog(t, a + 0.2, tOutside + 0.3 - a - 0.2)), dx = OFFC + k * 0.33 + noise(t * 9, 1) * 0.05 * (0.3 + k), dy = noise(t * 8, 5) * 0.05 * (0.3 + k), out = plot(540, 660, 260, dx, dy, 0.24); ch.userData.look(dx * 2, -1);
    O.pill(`PUSHES: ${Math.round(k * k * 900) * 1000 + 12000}`.replace(/\B(?=(\d{3})+(?!\d))/g, ','), 540, 300, 64, {bg: '#fff'}); if (out) O.pill('OUTPUT: ' + Math.round(dx * 100) + '%', 540, 1030, 76, {bg: '#ff6b6b', color: '#fff'});
  });
  fx(tOutside + 0.1, 'buzz', 0.8);
  shot('moves', tAnd10 - 0.05, (t, a) => {
    const x = -5 + (t - a) * 2.4; hero(x, 0); G.walk(t * 9, 0.5); G.head.g.rotation.y = -1.3; G.head.mood(-0.7, 0.6); G.arms(1.5, 1.5); GW.coin.rotation.z = t * 3;
    st.move(gcam(x + 0.6, 2.2, 14), gcam(x + 0.6, 2.2, 14), 0); st.sunAt(game, x, 0, 0); end(game); bezel(); badge('NOBODY IS TOUCHING IT', 540, 420, 64, a + 0.3, t, {color: '#ff6b6b'});
  });
  hum.push({name: 'steps', a: tAnd10, b: tThat10, gain: 0.8});
  shot('drift', tThat10 - 0.05, (t, a) => {
    P.parts(9); put(sRed, -STICK[0] * 1.7, 3.2, 0, -0.55, -0.2, 1.7); P.tilt(0.45 + 0.08 * Math.sin(t * 17), 0.1 * Math.sin(t * 11)); st.move({p: [-0.5, 4.2, 11], q: [0, 3.0, 0], fov: 34}, {p: [0, 4.0, 10], q: [0, 3.0, 0]}, prog(t, a, 2.4)); end(sRed);
    label('STICK DRIFT', a + 0.12, t, 400, P.lever, [0, 0, 0.3], 90); const c = st.px(P.lever, [0.5, 0.5, 0.3]); O.mark(false, c[0] + 120, c[1] - 60, 64, clamp(spring(t, a + 0.5, 2.4, 8), 0, 1.2));
  });
  fx(tThat10 + 0.1, 'pop', 0.6); fx(tThat10 + 0.5, 'buzz', 0.9);

  /* ================= 11 Hall effect ================= */
  const tA11 = L(11, 'a'), tAnd11 = L(11, 'and'), tWo11 = L(11, 'without'), tSo11 = L(11, 'so', 2), tThat11 = L(11, "that's");
  shot('throw', L(11) - 0.05, (t, a) => {
    at(trash, sTeal3, 1.9, 0, 0, 1.3); const t0 = a + 0.55, u = prog(t, t0, 0.8); at(pot, sTeal3, lerp(-1.4, 1.9, u), lerp(3.4, 2.4, u) + 2.6 * 4 * u * (1 - u) * 0.5, 0, 0.6 * (1 - 0.5 * u)); pot.rotation.z = -u * 7; pot.visible = u < 1; st.sunAt(sTeal3, 0, 0, 0);
    st.move({p: [0, 3.8, 12], q: [0.2, 2.6, 0], fov: 34}, {p: [0.6, 3.6, 11], q: [0.5, 2.4, 0]}, prog(t, a, 2), u >= 1 ? 0.05 * Math.exp(-6 * (t - t0 - 0.8)) : 0, t); end(sTeal3); badge('BYE', 540, 400, 130, t0 + 0.8, t, {color: '#ffd23f'});
  });
  fx(L(11) + 0.55, 'whoosh', 0.7); fx(L(11) + 1.35, 'clunk', 0.9);
  shot('magnet', tA11 - 0.05, (t, a) => {
    at(hl, sVio2, 0, 0.9, 0, 1); hl.userData.swing(Math.sin((t - a) * 3.2) * 0.42); hl.userData.arcs.forEach((m) => (m.visible = false)); st.sunAt(sVio2, 0, 0, 0);
    st.move({p: [1.4, 4.0, 12], q: [0, 3.1, 0], fov: 34}, {p: [0.6, 3.6, 10.8], q: [0, 2.9, 0]}, prog(t, a, 3)); end(sVio2); label('MAGNET', a + 0.25, t, 360, hl.userData.mag, [0, 0, 0.4], 90);
  });
  fx(tA11 + 0.2, 'pop', 0.7);
  shot('sensor', tAnd11 - 0.05, (t, a) => {
    at(hl, sClose, 0, 1.6, 0, 1.3); hl.userData.swing(Math.sin((t - a) * 3.2 + 1) * 0.3); hl.userData.arcs.forEach((m, i) => { m.visible = true; m.scale.setScalar(1 + 0.08 * Math.sin(t * 6 - i)); m.scale.y *= 0.75; }); st.sunAt(sClose, 0, 0, 0);
    st.move({p: [-1.2, 3.6, 10], q: [0, 2.9, 0], fov: 34}, {p: [-0.5, 3.3, 8.6], q: [0, 2.8, 0]}, prog(t, a, 3)); end(sClose); label('SENSOR', a + 0.2, t, 1230, hl.userData.sensor, [0.4, 0.3, 0.4], 84); badge('NO TOUCHING', 540, 380, 96, tWo11, t, {color: '#7dff9a'});
  });
  fx(tAnd11 + 0.2, 'pop', 0.6); fx(tWo11, 'ding', 0.6); hum.push({name: 'fieldhum', a: tAnd11, b: tThat11, gain: 0.6});
  shot('nowear', tSo11 - 0.05, (t, a) => {
    at(hl, sCount, 0, 1.0, 0, 1); hl.rotation.y = -0.5; hl.userData.swing(Math.sin((t - a) * 16) * 0.42); hl.userData.arcs.forEach((m) => (m.visible = true)); st.sunAt(sCount, 0, 0, 0);
    st.move({p: [0.5, 3.9, 12], q: [0, 3.0, 0], fov: 34}, {p: [0, 3.7, 11.2], q: [0, 3.0, 0]}, prog(t, a, 3)); end(sCount); const n = Math.round(12000 + ((t - a) / 2.6) ** 2 * 2000) * 1000;
    O.pill(`PUSHES: ${String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}`, 540, 320, 64, {bg: '#fff'}); O.mark(true, 540, 470, 60, clamp(spring(t, a + 0.9, 2.4, 8), 0, 1.2));
  });
  fx(tSo11 + 0.9, 'ding', 0.7);
  shot('hall', tThat11 - 0.05, (t, a) => {
    P.parts(11); put(sHall, -STICK[0] * 1.7, 3.2, 0, -0.55, 0.2, 1.7); P.hall.scale.setScalar(clamp(spring(t, a + 0.05, 2.4, 6), 0.01, 1.4)); const an = (t - a) * 3; P.tilt(Math.cos(an) * 0.6, Math.sin(an) * 0.6);
    st.move({p: [0.5, 4.2, 11], q: [0, 3.0, 0], fov: 34}, {p: [0, 4.0, 10], q: [0, 3.0, 0]}, prog(t, a, 2.4)); end(sHall); label('HALL EFFECT SENSOR', a + 0.12, t, 400, P.lever, [0, 0, 0.3], 66);
  });
  fx(tThat11 + 0.05, 'pop', 0.9); fx(tThat11 + 0.35, 'ding', 0.7);

  /* ================= 12 the surprise: 1996 ================= */
  const tBack = L(12, 'back'), tCarbon = L(12, 'carbon'), tThey = L(12, 'they');
  shot('y1996', L(12) - 0.05, (t, a) => {
    at(hl, sRetro, 0, 0.8, 0, 0.9); hl.rotation.y = 0.6; hl.userData.swing(Math.sin((t - a) * 3) * 0.4); hl.userData.arcs.forEach((m) => (m.visible = true)); st.sunAt(sRetro, 0, 0, 0);
    st.move({p: [0, 4.6, 12.5], q: [0, 3.6, 0], fov: 34}, {p: [0, 4.4, 11.5], q: [0, 3.6, 0]}, prog(t, a, 3)); end(sRetro); badge('1996', 540, 400, 230, tBack + 0.25, t, {color: '#ffd23f'}); badge('ALREADY DONE IN', 540, 240, 60, a + 0.4, t);
  });
  fx(tBack + 0.25, 'stamp', 0.9);
  shot('decades', tCarbon - 0.05, (t, a) => {
    at(pot, sTime, 0, 2.6, 0, 1.0); pot.userData.wipe(Math.sin(t * 3) * 1.4); st.sunAt(sTime, 0, 0, 0); st.move({p: [0.5, 3.9, 12], q: [0, 3.4, 0], fov: 34}, {p: [0, 3.8, 11.4], q: [0, 3.4, 0]}, prog(t, a, 3)); end(sTime);
    const k = smooth(prog(t, a + 0.2, tThey - a - 0.5)), yr = Math.round(lerp(1996, 2020, k)); panel(120, 300, 840, 200); ctx.save(); ctx.fillStyle = '#f4f1ea'; ctx.beginPath(); ctx.roundRect(170, 440, 740, 24, 12); ctx.fill(); ctx.fillStyle = '#ffd23f'; ctx.beginPath(); ctx.roundRect(170, 440, Math.max(24, 740 * k), 24, 12); ctx.fill(); ctx.restore(); O.text(String(yr), 540, 380, 100, {color: '#ffd23f'}); badge('STILL CARBON', 540, 600, 70, a + 0.9, t);
  });
  for (let i = 0; i < 6; i++) fx(tCarbon + 0.2 + i * 0.25, 'tick', 0.4);
  shot('cheap', tThey - 0.05, (t, a) => {
    at(pot, sCheap, -1.0, 3.9, 0, 0.55); at(hl, sCheap, 0.9, 0.9, 0, 0.6); hl.userData.arcs.forEach((m) => (m.visible = false)); pot.userData.wipe(0.4); st.sunAt(sCheap, 0, 0, 0);
    st.move({p: [0, 3.6, 12], q: [0, 2.9, 0], fov: 34}, {p: [0, 3.5, 11.4], q: [0, 2.9, 0]}, prog(t, a, 2)); end(sCheap); O.pill('CHEAPER', 700, 560, 76, {bg: '#35c26b', color: '#fff', scale: clamp(spring(t, a + 0.15, 2.4, 8), 0, 1.2)}); O.pill('COSTS MORE', 330, 1160, 64, {bg: '#fff', scale: clamp(spring(t, a + 0.45, 2.4, 8), 0, 1.2)});
  });
  fx(tThey + 0.15, 'coins', 0.8);

  /* ================= 13 recap ================= */
  const tR2 = L(13, 'a', 2), tR3 = L(13, 'a', 4);
  shot('recap1', L(13) - 0.05, (t, a) => {
    at(ch, sR1, 0, 2.0, 0, 1.3); ch.rotation.set(0.5, 0.3, 0); ch.userData.look(Math.sin(t * 3) * 0.6, 0); st.sunAt(sR1, 0, 0, 0); st.move({p: [0, 4.6, 10.5], q: [0, 2.8, 0], fov: 34}, {p: [0, 4.4, 9.8], q: [0, 2.8, 0]}, prog(t, a, 2)); end(sR1); label('A CHIP THAT WAITS', a + 0.1, t, 400, null, null, 76);
  });
  shot('recap2', tR2 - 0.05, (t, a) => {
    P.parts(11); put(sR2, -STICK[0] * 1.7, 3.2, 0, -0.55, -0.25, 1.7); P.tilt(OFFC * 3, 0); P.dz.scale.setScalar(1 + 0.08 * Math.sin(t * 8)); st.move({p: [-0.5, 4.2, 11], q: [0, 3.0, 0], fov: 34}, {p: [0, 4.0, 10.2], q: [0, 3.0, 0]}, prog(t, a, 2)); end(sR2); label('A STICK THAT IGNORES YOU', a + 0.1, t, 400, P.dz, [0.3, 0.1, 0], 60);
  });
  shot('recap3', tR3 - 0.05, (t, a) => {
    at(hl, sR3, 0, 1.2, 0, 1.1); hl.rotation.y = -0.4; hl.userData.swing(Math.sin((t - a) * 4) * 0.4); hl.userData.arcs.forEach((m) => (m.visible = true)); st.sunAt(sR3, 0, 0, 0); st.move({p: [0.6, 3.9, 11.5], q: [0, 3.1, 0], fov: 34}, {p: [0, 3.7, 10.6], q: [0, 3.1, 0]}, prog(t, a, 2)); end(sR3); label('A MAGNET THAT NEVER TOUCHES', a + 0.1, t, 400, hl.userData.mag, [0, 0, 0.4], 56);
  });
  fx(L(13), 'pop', 0.6); fx(tR2, 'pop', 0.6); fx(tR3, 'pop', 0.6);

  /* ================= 14 blamed ================= */
  const tEvery = L(14, 'every');
  shot('over', L(14) - 0.05, (t, a) => {
    hero(2, 0); G.root.rotation.z = -PI / 2; G.root.position.y = 0.5; G.head.mood(-1, 0.3); G.head.blink(1); GW.coin.visible = false; st.move(gcam(1.2, 1.6, 13), gcam(1.2, 1.6, 12.4), prog(t, a, 2)); st.sunAt(game, 1, 0, 0); end(game); bezel();
    ctx.save(); ctx.fillStyle = 'rgba(27,24,48,.45)'; ctx.fillRect(60, 60, W - 120, H - 120); ctx.restore(); badge('GAME OVER', 540, 480, 150, a + 0.1, t, {color: '#ff4b4b'});
  });
  fx(L(14) + 0.1, 'fail', 0.45);
  shot('fault', tEvery - 0.05, (t, a) => {
    st.sunAt(room, 0, 0, 0); PL.root.visible = true; PL.root.position.set(-1.1, 0, 1.6); PL.root.rotation.y = 0.25; PL.head.mood(-1, 0.6); PL.head.gaze(0.9, -0.4); PL.arms(0.3, 1.9, 0, 0.9); PL.body.rotation.z = 0.05 * Math.sin(t * 20);
    put(room, 1.3, 2.3 + 0.05 * Math.sin(t * 25), 2.6, -0.25, -0.5, 0.95); P.parts(11); st.move({p: [0, 3.4, 11.5], q: [0, 2.1, 1.5], fov: 34}, {p: [0, 3.2, 10.6], q: [0.1, 2.1, 1.5]}, prog(t, a, 2)); end(room); badge('YOUR FAULT!', 540, 400, 120, a + 0.15, t, {color: '#ff6b6b', rot: -0.05});
  });
  fx(tEvery + 0.15, 'buzz', 0.7);

  /* ================= 15 loop ================= */
  const tLoop = L(15);
  shot('loop', tLoop - 0.05, (t, a) => {
    P.parts(0); const k = ease(t, a + 0.25, duration - a - 0.3); put(shop, 0, 0.3 + k * k * 4, 0.9, -1.15, 0.25, 1.5); st.move({p: [0.4, 5.4, 8.6], q: [0, 1.3, 0.3], fov: 34}, {p: [1.2, 6.2, 9.5], q: [0, 1.6, 0.2]}, k); end(shop);
  });
  fx(tLoop + 0.3, 'whoosh', 0.5);
  return film.done();
};
