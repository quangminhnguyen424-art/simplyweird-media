// "If you build a helicopter, don't forget how to fall": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, rnd, mesh, group, box, ball, cyl, arrow, spinArrow} from '../../lib/core.js';
import {suburb} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {bike} from '../2026-12-29-build-an-electric-scooter/sets.js';
import {makeHeli, RR, MAST, MX, SEAT} from './heli.js';
import {studio, skyset, rock, mapleSeed, swashBig, clutchBig, puffs, jumpSeat} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, HALF = PI / 2, RS = 0.6, ROT = 9.42, G = '#8ef06a', Y = '#FFD23F', RD = '#ff6b6b';
  /* ---------- sets ---------- */
  const yard = st.scene('#58b7f5', '#cfeeff', {area: 9}); suburb(yard);
  const sky = st.scene('#3d9df2', '#d8f1ff', {area: 9}), SK = skyset(sky).userData;
  const S = (a, b, o) => studio(st, a, b, o);
  const sTeal = S('#2a9d9a', '#1f7f86'), sPurple = S('#6a5acd', '#4b3fa6'), sOrange = S('#f6a24a', '#e2832f'), sPink = S('#f08db4', '#d96a98'), sNavy = S('#3b4a8c', '#2a356b'), sGreen = S('#57c08a', '#3a9d6c');
  const sYellow = S('#f7d35a', '#e9b93a'), sMint = S('#8fe0c0', '#5cc09c'), sVio = S('#8a6fe0', '#6a52c4'), sRed = S('#ef7b6c', '#d65a4f'), sBlue = S('#5fb6e8', '#3f93cc'), sDark = S('#3a2f5e', '#2a2147', {hemi: 1.25});
  const sR1 = S('#ff9f6b', '#f07f4a'), sR2 = S('#6fd08f', '#48b06c'), sR3 = S('#6aa8f0', '#4886d6'), sR4 = S('#b08af0', '#8a62d8'), sLot = S('#9fc7e8', '#8d93a8');

  const h = makeHeli(yard), R = makeCamper(yard, {hat: 0xffd23f, coat: 0x3f8fe0}), T = makeCamper(yard, {hat: 0x35c26b, coat: 0xff8a3d}); R.head.pom.visible = T.head.pom.visible = false;
  const put = (scene, x, y, z, ry = 0, k = 1) => { if (h.root.parent !== scene) scene.add(h.root); h.root.position.set(x, y, z); h.root.rotation.set(0, ry, 0); h.root.scale.setScalar(k); st.sunAt(scene, x, Math.max(0, y), z); };
  /** someone sitting in the lawn chair (or on the jump seat behind) */
  const sit = (who = R, x = 0.5, y = SEAT - 0.3) => { h.body.add(who.root); who.root.visible = true; who.root.position.set(x, y, 0); who.root.rotation.set(0, HALF, 0); who.root.scale.setScalar(RS); who.legs.forEach((l) => (l.rotation.x = -1.45)); who.body.rotation.x = -0.1; who.arms(0.2, 0.2, 0.9, 0.9); };
  const ex = [], keep = (o) => { ex.push(o); return o; };

  /* ---------- extras ---------- */
  const tqA = keep(spinArrow(sTeal, 1.9, 0x35c26b, 1, {t: 0.11})), tqB = keep(spinArrow(sTeal, 1.5, 0xff4b4b, -1, {t: 0.11}));
  const pushA = keep(arrow(sPurple, 1.5, 0x35c26b, {t: 0.1})), twA = keep(spinArrow(sPurple, 1.4, 0xff4b4b, -1, {t: 0.1}));
  const liftA = [sVio, sVio, sMint, sMint].map((s, i) => keep(arrow(s, 1, i % 2 ? 0xff4b4b : 0x35c26b, {t: 0.12})));
  const upA = [...Array(5)].map(() => keep(arrow(sky, 1.6, 0x8fe3ff, {t: 0.09})));
  const stone = keep(rock(sky)), seed = keep(mapleSeed(sGreen)), sw = keep(swashBig(sNavy)), cl = keep(clutchBig(sDark)), bk = keep(bike(sLot)), js = keep(jumpSeat(yard));
  const smoke = puffs(sky, 7, 0x6f6a85).map(keep), dust = puffs(yard, 8, 0xf4f1ea).map(keep);
  const windA = [...Array(3)].map(() => keep(arrow(sOrange, 2.4, 0xffffff, {t: 0.16})));

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => {
    ex.forEach((x) => (x.visible = false)); h.parts(0); SK.scroll(0, 0, -30);
    for (const w of [R, T]) { w.root.visible = false; w.body.rotation.set(0, 0, 0); w.body.position.set(0, 0, 0); w.stand(); w.arms(0.15, 0.15); w.head.mood(0.4); w.head.gaze(0, 0); w.head.blink(0); w.head.g.rotation.set(0, 0, 0); }
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (sc) => { st.draw(sc); st.vignette(); };
  const blinky = (w, t) => w.head.blink(Math.max(0, 1 - Math.abs((t % 2.7) - 2.5) / 0.09));
  const lines = (t, k = 1, y0 = 520, y1 = 1300, up = false) => { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.8)'; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const u = (t * (1.6 + rnd(i)) + rnd(i + 9)) % 1, w = 150 + rnd(i + 5) * 220; ctx.lineWidth = 7 * k; ctx.globalAlpha = 0.7 * k; ctx.beginPath(); if (up) { const x = lerp(120, 960, rnd(i + 3)), y = lerp(1500, 200, u); ctx.moveTo(x, y); ctx.lineTo(x, y - w); } else { const y = lerp(y0, y1, rnd(i + 3)), x = lerp(1200, -300, u); ctx.moveTo(x, y); ctx.lineTo(x + w, y); } ctx.stroke(); } ctx.restore(); };
  const pop = (t, a, f = 2.6, d = 8) => clamp(spring(t, a, f, d), 0.01, 1.25);
  /** flying in the sky set: helicopter near the origin, the world scrolls by */
  const air = (t, {x = 0, y = 0, z = 0, ry = 0, k = 1, dx = 0, dy = 0, gy = -30, rot = ROT} = {}) => { put(sky, x, y, z, ry, k); h.spin(t * rot); h.tspin(t * 31); SK.scroll(dx, dy, gy); };
  const gauge = (v, y = 330, txt = 'ROTOR SPEED') => { O.text(txt, 540, y - 80, 60); const w = 560, c = ctx; c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(540 - w / 2 - 12, y - 42, w + 24, 84, 30); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(540 - w / 2, y - 30, w, 60, 20); c.fill(); c.fillStyle = v > 0.9 ? '#35c26b' : v > 0.6 ? '#ffd23f' : '#ff4b4b'; c.beginPath(); c.roundRect(540 - w / 2 + 8, y - 22, (w - 16) * clamp(v, 0.03, 1), 44, 14); c.fill(); O.text(`${Math.round(v * 100)}%`, 540, y, 56); };
  const alt = (ft, y = 300) => O.pill(`${Math.max(0, Math.round(ft))} FT`, 540, y, 90, ft < 60 ? {bg: '#ff4b4b', color: '#fff'} : {});
  /** world position of a point on a part, and a camera that looks at it from q + d0 -> q + d1 */
  const at = (obj, off = [0, 0, 0]) => { h.root.updateMatrixWorld(true); const v = obj.localToWorld(new THREE.Vector3(...off)); return [v.x, v.y, v.z]; };
  const cam = (q, d0, d1, k, shake = 0, t = 0) => st.move({p: q.map((x, i) => x + d0[i]), q, fov: 34}, {p: q.map((x, i) => x + d1[i]), q}, k, shake, t);

  /* ================= 0 hook ================= */
  const tSpin = L(0, 'spin') - 0.05, tAnd0 = L(0, 'and') - 0.05;
  shot('hook', 0, (t) => {
    put(yard, 0.3, 0, 0, -0.5, 1.25); const d = drop(t, 0.1, 0.4); h.rotor.position.y = MAST + d * 3.4; h.tilt.rotation.z = d * 0.5; h.spin(0.6 + t * 0.3); h.body.position.y = -squash(t, 0.5, 0.12) * 0.3;
    st.move({p: [2.5, 6.2, 17], q: [0, 2.8, 0], fov: 34}, {p: [1.2, 5.0, 15.5], q: [0, 2.4, 0]}, smooth(prog(t, 0, tSpin))); end(yard);
    O.text('IF YOU BUILD A', 540, 240, 76); O.text('HELICOPTER', 540, 356, 124, {color: Y, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget how to fall", 540, 480, 62, 0.9, t);
  });
  fx(0.5, 'clunk', 0.9); fx(0.1, 'whoosh', 0.5);
  shot('spinup', tSpin, (t, a) => {
    const u = t - a; put(yard, 0, 0, 0, -0.3, 1.5); h.spin(u * u * 5); sit(R); R.head.mood(0.8, 0.4); R.head.gaze(0, 1); R.arms(0.3, 0.3, 1.2, 1.2);
    st.move({p: [1, 6.5, 12], q: [0, 3.6, 0], fov: 34}, {p: [0.4, 5.6, 11], q: [0, 3.5, 0]}, prog(u, 0, 2)); end(yard); badge('WHUP WHUP WHUP', 540, 400, 96, a + 0.3, t, {rot: -0.04, color: Y});
  });
  shot('fly', tAnd0, (t, a) => {
    const u = t - a, y = ease(t, a + 0.1, 1.6) * 3.2; put(yard, 0, y, 0, -0.35, 1.2); h.spin(t * ROT); sit(R); R.head.mood(1, 0.7); R.arms(2.4, 2.4, 0.2, 0.2); blinky(R, t); h.body.rotation.z = 0.03 * Math.sin(t * 5);
    dust.forEach((m, i) => { const k = (u * 0.9 + i / 8) % 1, an = i * 0.785; m.visible = true; m.position.set(Math.cos(an) * (1 + k * 3.5), 0.2 + k * 0.5, Math.sin(an) * (1 + k * 3.5)); m.scale.setScalar(0.5 + k * 1.4); m.material.opacity = 0.6 * (1 - k) * clamp(1.6 - y / 2); });
    st.move({p: [2, 3.2, 19], q: [0, 2.4, 0], fov: 34}, {p: [1, 4.2, 19], q: [0, 4.6, 0]}, ease(t, a, 2)); end(yard); badge('IT FLIES!', 540, 390, 124, a + 0.6, t, {color: G});
  });
  hum.push({name: 'chop', a: tSpin + 0.3, b: L(1, 'so'), gain: 1}); fx(tAnd0 + 0.5, 'whee', 0.5);

  /* ================= 1 torque ================= */
  const tSo1 = L(1, 'so') - 0.05, tNow = L(1, 'now') - 0.05, tNot = L(1, 'not') - 0.05, tYou = L(1, 'you') - 0.06;
  shot('twist', L(1) - 0.05, (t, a) => {
    put(sTeal, 0, 0, 0, HALF, 1.15); h.spin(t * 5); sit(R); tqA.visible = true; tqA.position.set(0, MAST * 1.15 + 0.5, 0); tqA.userData.turn(t * 2.5); tqA.scale.setScalar(pop(t, a + 0.3));
    st.move({p: [0.01, 22, 7], q: [0, 2, -0.4], fov: 34}, {p: [0.01, 20, 6], q: [0, 2, -0.4]}, prog(t, a, 3)); end(sTeal); badge('ENGINE TWISTS THE FAN', 540, 360, 74, a + 0.25, t, {color: G});
  });
  shot('twistback', tSo1, (t, a) => {
    put(sTeal, 0, 0, 0, HALF - (t - a) * 0.5, 1.15); h.spin(t * 5); sit(R); R.head.mood(-0.6, 0.3); tqA.visible = tqB.visible = true; tqA.position.set(0, MAST * 1.15 + 0.5, 0); tqA.userData.turn(t * 2.5); tqB.position.set(0, 2.2, 0); tqB.userData.turn(-t * 2.5); tqB.scale.setScalar(pop(t, a + 0.1));
    st.move({p: [0.01, 20, 6], q: [0, 2, -0.4], fov: 34}, {p: [0.01, 19, 6], q: [0, 2, -0.4]}, prog(t, a, 2)); end(sTeal); badge('THE FAN TWISTS BACK', 540, 360, 78, a + 0.1, t, {color: RD});
  });
  fx(L(1) + 0.3, 'whoosh', 0.5); fx(tSo1 + 0.1, 'rewind', 0.6);
  shot('something', tNow, (t, a) => {
    air(t, {ry: -0.3, dx: t * 2}); sit(R); R.head.mood(-0.3); R.head.gaze(Math.sin(t * 7), 0.6); blinky(R, t);
    st.move({p: [2.5, 5.2, 14], q: [0, 2.6, 0], fov: 34}, {p: [1.5, 4.8, 12.5], q: [0, 2.7, 0]}, prog(t, a, 2)); end(sky);
    if (t < tNot) badge('SOMETHING IS SPINNING...', 540, 380, 70, a + 0.1, t); else { badge('NOT THE FAN', 540, 380, 120, tNot, t, {color: RD}); const p = st.px(h.rotor); O.mark(false, p[0], p[1] - 40, 70, clamp(spring(t, tNot + 0.1, 2.6, 8), 0, 1.2)); }
  });
  fx(tNot + 0.1, 'buzz', 0.6);
  shot('you', tYou, (t, a) => {
    const u = t - a; air(t, {ry: -u * 11, dx: t * 2, rot: 3}); sit(R); R.head.mood(-1, 1); R.arms(2.2, 2.2, 0.3, 0.3); R.head.gaze(1, 0);
    st.move({p: [1, 3.4, 17], q: [0, 2, 0], fov: 34}, {p: [0.5, 3, 15], q: [0, 2, 0]}, prog(u, 0, 1.5), 0.05, t); end(sky); lines(t, 0.5); badge('YOU!', 540, 400, 210, a + 0.02, t, {color: Y, rot: -0.06});
  });
  fx(tYou, 'whirl', 0.9); fx(tYou + 0.2, 'scream', 0.6);

  /* ================= 2 tail rotor ================= */
  const tSmall = L(2, 'small') - 0.05, tPush = L(2, 'pushing') - 0.05, tTail = L(2, "that's") - 0.05;
  shot('tail', L(2) - 0.05, (t, a) => {
    h.parts(1); put(sOrange, 1.6, 0, 0, 0.35, 1.35); h.spin(t * 2); const k = ease(t, tSmall - 0.15, 0.45); h.tail.position.x = -0.85 - (1 - k) * 4; h.tail.scale.setScalar(Math.max(0.01, clamp(k * 3))); h.tspin(t > tSmall + 0.4 ? (t - tSmall) * 20 : 0);
    st.move({p: [-1.5, 3.4, 15], q: [-0.8, 1.8, 0], fov: 34}, {p: [-2.8, 3.0, 12.5], q: [-1.6, 1.9, 0]}, ease(t, a, 2.2)); end(sOrange); badge('A SMALL FAN', 540, 360, 96, tSmall, t, {color: Y}); badge('ON A LONG TAIL', 540, 470, 72, L(2, 'long') - 0.05, t);
  });
  fx(tSmall + 0.3, 'clunk', 0.9); fx(tSmall + 0.5, 'zip', 0.6);
  shot('push', tPush, (t, a) => {
    h.parts(1); put(sPurple, 0, 0, 0, HALF, 1.0); h.spin(t * ROT); h.tspin(t * 31); sit(R); R.head.mood(0.8);
    twA.visible = true; twA.position.set(0, 1.3, 0); twA.userData.turn(-t * 2.5);
    pushA.visible = true; pushA.position.set(0.25, 1.6, 3.55); pushA.rotation.set(0, 0, -HALF); pushA.scale.setScalar(1.8 * pop(t, a + 0.1) * (1 + 0.1 * Math.sin(t * 14)));
    st.move({p: [0.01, 24, 7], q: [0, 2, 0.9], fov: 34}, {p: [0.01, 22, 6.5], q: [0, 2, 0.9]}, prog(t, a, 2)); end(sPurple); badge('PUSHES SIDEWAYS', 540, 360, 90, a + 0.1, t, {color: G});
  });
  shot('tailname', tTail, (t, a) => {
    h.parts(1); air(t, {ry: 0.55, dx: t * 4}); sit(R); R.head.mood(0.9); blinky(R, t);
    st.move({p: [-2.5, 3, 15], q: [-1.2, 1.8, 0.5], fov: 34}, {p: [-3, 2.6, 13.5], q: [-1.4, 1.8, 0.5]}, prog(t, a, 2)); end(sky); label('TAIL ROTOR', a + 0.12, t, 400, h.trot, [0, 0, 0], 90);
  });
  fx(tTail + 0.12, 'ding', 0.55); hum.push({name: 'chop', a: tPush, b: L(3, 'so') - 0.1, gain: 0.8});

  /* ================= 3 collective ================= */
  const tSo3 = L(3, 'so') - 0.05, tTw = L(3, 'you', 2) - 0.05, tFor = L(3, 'for') - 0.05, tLev = L(3, 'that') - 0.05;
  shot('onespeed', L(3) - 0.05, (t, a) => {
    h.parts(1); air(t, {ry: -0.4, dx: t * 2, k: 1.3}); sit(R);
    st.move({p: [1.5, 6.4, 11], q: [0, 4.0, 0], fov: 34}, {p: [1, 6, 10], q: [0, 4.0, 0]}, prog(t, a, 2.5)); end(sky); gauge(0.99 + 0.01 * Math.sin(t * 9), 350); badge('ALMOST ONE SPEED', 540, 500, 64, L(3, 'almost') - 0.05, t, {color: Y});
  });
  shot('howclimb', tSo3, (t, a) => {
    h.parts(1); air(t, {ry: -0.3, dx: t * 2, y: 0.15 * Math.sin(t * 2.5)}); sit(R); R.head.mood(-0.3); R.head.gaze(0, 1); R.head.g.rotation.x = -0.3;
    st.move({p: [1, 1.5, 19], q: [-0.4, 3.4, 0], fov: 34}, {p: [1, 1.2, 18], q: [-0.4, 3.6, 0]}, prog(t, a, 2)); end(sky); badge('HOW DO YOU CLIMB?', 540, 380, 86, a + 0.15, t); O.text('?', 540, 560, 170, {color: Y, scale: clamp(spring(t, a + 0.4, 2.4, 7), 0, 1.2), rot: 0.1 * Math.sin(t * 5)});
  });
  fx(tSo3 + 0.4, 'boing', 0.5);
  shot('twistall', tTw, (t, a) => {
    h.parts(2); put(sPink, 0, -MAST * 2.4 + 2.5, 0, 0.5, 2.4); h.spin(0.5 + (t - a) * 0.5); const k = ease(t, L(3, 'twist') - 0.05, 0.4) - ease(t, tFor + 1.4, 0.3) * 0; h.pitch(0.05 + k * 0.45);
    st.move({p: [3, 5.4, 15], q: [0, 2.7, 0], fov: 34}, {p: [2.2, 4.6, 13.5], q: [0, 2.7, 0]}, prog(t, a, 3)); end(sPink);
    if (t < tFor) badge('TWIST EVERY BLADE', 540, 380, 84, a + 0.1, t, {color: Y}); else badge('BIGGER BITE OF AIR', 540, 380, 84, tFor, t, {color: G});
  });
  fx(L(3, 'twist'), 'ratchet', 0.8); fx(tFor + 0.1, 'whoosh', 0.6);
  shot('collective', tLev, (t, a) => {
    h.parts(2); const k = ease(t, a + 0.25, 0.5), y = (t > a + 0.4 ? (t - a - 0.4) ** 2 * 1.2 : 0); air(t, {ry: PI + 0.55, k: 1.7, y: y * 0.1, dy: y * 3, dx: 0}); h.lever(0.1 + k * 0.9); h.pitch(0.05 + k * 0.3); sit(R); R.arms(0.2, 0.2, 1.3 + k * 0.4, 0.9); R.head.mood(0.9); R.head.gaze(0, 0.5);
    cam(at(h.coll, [0.5, 0.25, 0]), [1.2, 1.6, 8.5], [0.8, 1.3, 7.5], prog(t, a, 2.5)); end(sky); lines(t, k * 0.5, 0, 0, true); label('COLLECTIVE', L(3, 'collective') - 0.05, t, 400, h.collArm, [0.5, 0, 0], 90);
  });
  fx(tLev + 0.3, 'click', 0.9); fx(L(3, 'collective') + 0.1, 'ding', 0.55); hum.push({name: 'chop', a: tLev, b: L(4, 'so'), gain: 0.8});

  /* ================= 4 only up and down ================= */
  const tSo4 = L(4, 'so') - 0.05;
  shot('updown', L(4) - 0.05, (t, a) => {
    h.parts(2); const y = Math.sin((t - a) * 3.2) * 2.2; air(t, {ry: -0.3, y, dy: 0}); h.lever(0.5 + 0.4 * Math.cos((t - a) * 3.2)); sit(R); R.head.mood(-0.4); blinky(R, t);
    st.move({p: [1, 2.5, 22], q: [-0.4, 1.9, 0], fov: 34}, {p: [1, 2.5, 21], q: [-0.4, 1.9, 0]}, prog(t, a, 2)); end(sky); badge('UP', 300, 380, 120, a + 0.2, t, {color: G}); badge('AND DOWN', 700, 380, 100, L(4, 'and') - 0.05, t, {color: RD});
  });
  shot('howfwd', tSo4, (t, a) => {
    h.parts(2); air(t, {ry: -0.9, dx: 0}); sit(R); R.head.mood(-0.3); R.arms(0.2, 1.6, 0.2, 1.4); R.head.gaze(1, 0);
    st.move({p: [3, 3.2, 17], q: [0.6, 2, 0], fov: 34}, {p: [3.6, 3, 16], q: [1, 2, 0]}, prog(t, a, 2)); end(sky); badge('FORWARD?', 540, 380, 130, L(4, 'forward') - 0.1, t, {color: Y});
  });
  fx(tSo4 + 0.2, 'boing', 0.5);

  /* ================= 5 swashplate ================= */
  const tBite = L(5, 'biting') - 0.05, tSo5 = L(5, 'so') - 0.05, tTwo = L(5, 'two') - 0.05, tOne2 = L(5, 'one', 2) - 0.05, tOne3 = L(5, 'one', 3) - 0.05, tSw = L(5, "that's") - 0.05;
  const around = (t, a) => {
    h.parts(3); put(sYellow, 0, -MAST * 2.2 + 2.0, 0, -HALF + 0.5, 2.2); h.spin((t - L(5)) * 2.4); h.pitch(0.12, 0.38, PI); h.lean(0, 0); h.swT.rotation.set(0, 0, 0.22);
    h.blades.forEach((b, i) => { const c = Math.cos(h.az(i) - PI); h.tint(i, c > 0.3 ? 0x35c26b : 0xffd23f, c > 0.3 ? 0.25 : 0); });
    if (t < tBite) st.move({p: [1, 4.4, 15], q: [0, 2.5, 0], fov: 34}, {p: [0.6, 4, 13.5], q: [0, 2.5, 0]}, prog(t, a, 2.2)); else st.move({p: [-2, 9, 13], q: [0, 2.4, 0], fov: 34}, {p: [-1.4, 8, 12], q: [0, 2.4, 0]}, prog(t, a, 2.2));
    end(sYellow); if (t < tBite) badge('TWIST AS IT GOES AROUND', 540, 380, 68, L(5) + 0.1, t); else badge('BITES HARDER ON ONE SIDE', 540, 380, 66, tBite, t, {color: G});
  };
  shot('around', L(5) - 0.05, around); shot('bite', tBite, around);
  fx(L(5) + 0.3, 'ratchet', 0.6); fx(tBite + 0.1, 'whoosh', 0.5);
  shot('leans', tSo5, (t, a) => {
    h.parts(3); const k = ease(t, a + 0.2, 0.7), u = Math.max(0, t - a - 0.5); air(t, {ry: -0.25, dx: u * u * 5, x: -0.6 + k * 0.6}); h.lean(k * 0.2); h.pitch(0.12, 0.2, PI); h.body.rotation.z = -k * 0.14; h.cyclic(k); sit(R); R.head.mood(1, 0.5); R.arms(0.2, 0.2, 1.2, 1.2);
    st.move({p: [1, 3.4, 19], q: [-0.4, 2.2, 0], fov: 34}, {p: [0.5, 3.2, 18], q: [-0.2, 2.2, 0]}, prog(t, a, 2)); end(sky); lines(t, k * 0.5); badge('THE DISC LEANS', 540, 380, 96, L(5, 'disc') - 0.05, t, {color: Y});
  });
  fx(tSo5 + 0.3, 'whoosh', 0.7); hum.push({name: 'chop', a: tSo5, b: tTwo, gain: 0.8});
  shot('plates', tTwo, (t, a) => {
    h.root.visible = false; sw.visible = true; sw.position.set(0, 3.4, 0); st.sunAt(sNavy, 0, 0, 0); const U = sw.userData, tl = 0.2 * Math.sin((t - a) * 1.6) * ease(t, a + 0.3, 0.6); U.tiltG.rotation.set(tl * 0.5, 0, tl); U.up.rotation.y = (t - tTwo) * 3; U.mast.rotation.y = (t - tTwo) * 3;
    st.move({p: [3, 7.5, 15], q: [0, 3.4, 0], fov: 34}, {p: [2, 6.4, 13], q: [0, 3.6, 0]}, prog(t, a, 4.5)); end(sNavy);
    if (t < tOne2) badge('TWO PLATES', 540, 360, 110, a + 0.1, t, {color: Y}); else { const p = st.px(U.up, [1.2, 0.2, 0]), q = st.px(U.low, [-1.6, 0, 0.6]); O.pill('SPINS', 800, 470, 72, {scale: clamp(spring(t, tOne2, 2.4, 8), 0, 1.2), bg: '#ff8a3d'}); O.pill("DOESN'T", 260, 1180, 72, {scale: clamp(spring(t, tOne3, 2.4, 8), 0, 1.2), bg: '#3f8fe0', color: '#fff'}); }
  });
  fx(tTwo + 0.1, 'pop', 0.8); fx(tOne2, 'tick', 0.9); fx(tOne3, 'tick', 0.9); hum.push({name: 'whir', a: tTwo + 0.2, b: tSw, gain: 0.7});
  shot('swash', tSw, (t, a) => {
    h.parts(3); air(t, {ry: -0.5, k: 1.8, y: -3.2, dx: t * 6}); h.lean(0.16); h.pitch(0.12, 0.2, PI); h.body.rotation.z = -0.1; sit(R); R.head.mood(0.9);
    st.move({p: [1.5, 2.2, 11], q: [0, 0.9, 0], fov: 34}, {p: [1, 1.9, 10], q: [0, 1.0, 0]}, prog(t, a, 2)); end(sky); label('SWASHPLATE', a + 0.12, t, 400, h.swT, [0, 0.05, 0.3], 90);
  });
  fx(tSw + 0.12, 'ding', 0.55); hum.push({name: 'chop', a: tSw, b: L(6, 'one', 2), gain: 0.8});

  /* ================= 6 one side lifts more ================= */
  const tAnd6 = L(6, 'and') - 0.05, tWhile = L(6, 'while') - 0.05, tOne6 = L(6, 'one', 2) - 0.05, tTips = L(6, 'and', 2) - 0.05;
  const topFwd = (t, n) => { h.parts(n); put(sOrange, 0, 0, 0, HALF, 1.0); h.spin(t * 2.6); h.tspin(t * 31); sit(R); h.blades.forEach((b, i) => { const s = -Math.sin(h.az(i)); h.tint(i, s > 0.35 ? 0x35c26b : s < -0.35 ? 0xff4b4b : 0xffd23f, Math.abs(s) > 0.35 ? 0.3 : 0); }); windA.forEach((m, i) => { m.visible = true; const u = ((t * 0.9 + i / 3) % 1); m.position.set(-2.6 + i * 2.6, 3.6, -8 + u * 3.2); m.rotation.set(HALF, 0, 0); m.scale.setScalar(Math.sin(u * PI)); }); };
  const races = (t, a) => {
    topFwd(t, 3); if (t < tWhile) st.move({p: [0.01, 23, 6], q: [0, 2, -0.6], fov: 34}, {p: [0.01, 21, 6], q: [0.6, 2, -0.6]}, prog(t, a, 3)); else st.move({p: [-1.5, 17, 9], q: [-0.8, 2, -0.4], fov: 34}, {p: [-1.5, 16, 8.5], q: [-0.8, 2, -0.4]}, prog(t, tWhile, 2)); end(sOrange);
    badge('WIND', 540, 330, 90, a + 0.3, t); if (t > tAnd6) O.pill('INTO THE WIND', 760, 560, 56, {scale: clamp(spring(t, L(6, 'races') - 0.05, 2.4, 8), 0, 1.2), bg: '#35c26b', color: '#fff'}); if (t > tWhile) O.pill('RUNS AWAY', 290, 560, 56, {scale: clamp(spring(t, L(6, 'runs') - 0.05, 2.4, 8), 0, 1.2), bg: '#ff4b4b', color: '#fff'});
  };
  shot('races', L(6) - 0.05, races); shot('runs', tWhile, races);
  fx(L(6) + 0.3, 'wind', 0.5); fx(L(6, 'races'), 'zip', 0.6); fx(L(6, 'runs'), 'slide', 0.4);
  shot('liftmore', tOne6, (t, a) => {
    h.parts(3); put(sVio, 0, 0.6, 0, -HALF, 1.25); h.spin(t * ROT); h.tspin(t * 31); sit(R); R.head.mood(-0.5); const k = pop(t, a + 0.15);
    liftA[0].visible = liftA[1].visible = true; liftA[0].position.set(-2.4, 4.7, 0); liftA[0].scale.set(1, 2.6 * k, 1); liftA[1].position.set(2.4, 4.7, 0); liftA[1].scale.set(1, 1.0 * k, 1);
    st.move({p: [0, 5, 21], q: [0, 3.6, 0], fov: 34}, {p: [0, 4.6, 19.5], q: [0, 3.6, 0]}, prog(t, a, 2)); end(sVio); badge('MORE LIFT', 270, 400, 70, a + 0.2, t, {color: G}); badge('LESS', 810, 400, 70, a + 0.4, t, {color: RD});
  });
  fx(tOne6 + 0.15, 'slide', 0.6);
  shot('tips', tTips, (t, a) => {
    h.parts(3); const u = t - a, r = Math.min(2.4, u * u * 2.4); air(t, {ry: -HALF, dx: 0, dy: -u * u * 4, y: 1.2}); h.body.position.y = 1.8; h.body.rotation.x = -r; h.body.position.y = 1.8 * (1 - Math.cos(r)); h.body.position.z = -1.8 * Math.sin(-r) * 0; sit(R); R.head.mood(-1, 1); R.arms(2.4, 2.4, 0.3, 0.3);
    st.move({p: [0, 4, 22], q: [0, 2.6, 0], fov: 34}, {p: [0, 3.6, 21], q: [0, 2.6, 0]}, prog(t, a, 2), 0.05, t); end(sky); badge('TIPS OVER!', 540, 380, 130, a + 0.25, t, {color: RD, rot: -0.05}); O.mark(false, 540, 560, 64, clamp(spring(t, a + 0.6, 2.6, 8), 0, 1.2));
  });
  fx(tTips + 0.2, 'scream', 0.6); fx(tTips + 0.1, 'creak', 0.7); fx(tTips + 0.6, 'buzz', 0.5);

  /* ================= 7 flapping hinge ================= */
  const tOn7 = L(7, 'on') - 0.05, tEven = L(7, 'and', 2) - 0.05, tFlap = L(7, "that's") - 0.05, flapF = (k) => (az) => 0.03 + k * 0.2 * Math.cos(az + 0.9);
  shot('flaplet', L(7) - 0.05, (t, a) => {
    h.parts(4); h.blades.forEach((b) => (b.hinge.visible = false)); put(sMint, 0, 0.4, 0, -HALF + 0.25, 1.25); h.spin(t * 3.4); h.tspin(t * 31); h.flap(flapF(ease(t, a + 0.2, 0.5))); sit(R); R.head.mood(0.3); R.head.gaze(0, 1);
    st.move({p: [0, 5, 21], q: [0, 3.4, 0], fov: 34}, {p: [0, 4.6, 19], q: [0, 3.5, 0]}, prog(t, a, 2.5)); end(sMint); badge('LET IT FLAP', 540, 370, 100, L(7, 'flap') - 0.05, t, {color: Y});
  });
  fx(L(7, 'flap'), 'wobble', 0.6);
  shot('hinge', tOn7, (t, a) => {
    h.parts(4); put(sBlue, 0, -MAST * 3.2 + 2.6, 0, 0.5, 3.2); h.spin(-0.5 + (t - a) * 0.12); const tH = L(7, 'hinge') - 0.05; h.blades.forEach((b, i) => { const d = drop(t, tH - 0.25 + i * 0.1, 0.28); b.hinge.visible = t > tH - 0.25 + i * 0.1; b.hinge.position.y = d * 1.4; }); h.flap((az, i) => (t > tH + 0.4 ? 0.22 * Math.sin((t - tH) * 7 + i * 2) * Math.exp(-(t - tH - 0.4) * 1.2) : 0));
    st.move({p: [1, 5.2, 12], q: [0, 2.7, 0], fov: 34}, {p: [0.6, 4.6, 10.5], q: [0, 2.7, 0]}, prog(t, a, 2.5)); end(sBlue); badge('A HINGE AT THE ROOT', 540, 380, 78, tH, t, {color: G});
  });
  [0, 1, 2].forEach((i) => fx(L(7, 'hinge') + 0.03 + i * 0.1, 'snap', 0.8));
  shot('evens', tEven, (t, a) => {
    h.parts(4); air(t, {ry: -HALF + 0.2, dx: 0, y: 0.5}); h.flap(flapF(1)); sit(R); R.head.mood(0.9); blinky(R, t); const k = pop(t, a + 0.15);
    liftA[2].visible = liftA[3].visible = true; sky.add(liftA[2], liftA[3]); liftA[2].material; liftA[2].position.set(2.3, 4.6, 0); liftA[2].scale.set(1, 1.7 * k, 1); liftA[3].position.set(-2.3, 4.6, 0); liftA[3].scale.set(1, 1.7 * k, 1);
    st.move({p: [0, 4.2, 21], q: [0, 3.4, 0], fov: 34}, {p: [0, 4, 20], q: [0, 3.4, 0]}, prog(t, a, 2)); end(sky); badge('LIFT EVENS OUT', 540, 370, 88, a + 0.2, t, {color: G}); O.mark(true, 540, 530, 60, clamp(spring(t, a + 0.5, 2.6, 8), 0, 1.2));
  });
  fx(tEven + 0.5, 'ding', 0.5); hum.push({name: 'chop', a: tEven, b: L(8, "that's"), gain: 0.8});
  shot('flapname', tFlap, (t, a) => {
    h.parts(4); air(t, {ry: 0.5, k: 2.6, y: -MAST * 2.6 + 2.4, x: -0.6, dx: t * 6, rot: 1.2}); h.flap((az) => 0.04 + 0.16 * Math.cos(az + 0.9));
    st.move({p: [1, 3.6, 11], q: [0, 2.4, 0], fov: 34}, {p: [0.6, 3.2, 10], q: [0, 2.4, 0]}, prog(t, a, 2)); end(sky); const i = [0, 1, 2].sort((x, y) => Math.cos(h.az(y) - 0.5 + HALF) - Math.cos(h.az(x) - 0.5 + HALF))[0]; label('FLAPPING HINGE', a + 0.12, t, 400, h.blades[i].hinge, [0, 0, 0], 84);
  });
  fx(tFlap + 0.12, 'ding', 0.55);

  /* ================= 8 speed limit ================= */
  const tAnd8 = L(8, 'and') - 0.05, tCant = L(8, "can't") - 0.05, tRec = L(8, "that's") - 0.05, tStuck = L(8, 'stuck') - 0.05, tSince = L(8, 'since') - 0.05;
  shot('fast', L(8) - 0.05, (t, a) => {
    h.parts(4); const u = t - a; air(t, {ry: -0.2, dx: u * u * 9 + u * 6}); h.lean(0.22); h.body.rotation.z = -0.2; h.flap(flapF(1)); sit(R); R.head.mood(1, 0.6); R.body.rotation.x = 0.15;
    st.move({p: [2, 3, 20], q: [-0.4, 2.2, 0], fov: 34}, {p: [0, 3, 19], q: [-0.4, 2.2, 0]}, prog(t, a, 2)); end(sky); lines(t, 0.9); O.pill(`${Math.round(60 + u * 90)} MPH`, 540, 330, 92);
  });
  fx(L(8) + 0.2, 'whoosh', 0.8);
  shot('stall', tAnd8, (t, a) => {
    topFwd(t, 4); const bad = t > tCant; h.blades.forEach((b, i) => { const s = -Math.sin(h.az(i)); h.tint(i, s < -0.25 ? 0xff4b4b : 0xffd23f, s < -0.25 ? 0.4 : 0); }); if (bad) h.root.position.x = 0.08 * Math.sin(t * 40);
    st.move({p: [0.01, 24, 6], q: [0, 2, -0.6], fov: 34}, {p: [0.01, 21, 6], q: [-1, 2, -0.6]}, prog(t, a, 3.5)); end(sOrange); badge('RUNNING AWAY', 290, 520, 60, a + 0.3, t, {color: RD}); badge("CAN'T GRAB ENOUGH AIR", 540, 360, 74, tCant, t, {color: RD});
  });
  fx(tCant + 0.1, 'shiver', 0.6); fx(tCant + 0.3, 'buzz', 0.5);
  const record = (t, a) => {
    h.parts(4); air(t, {ry: -0.2, dx: t * 30, k: 0.9, y: -2.5, x: 0.07 * Math.sin(t * 38)}); h.lean(0.22); h.body.rotation.z = -0.2; h.flap(flapF(1)); sit(R); R.head.mood(-0.4); R.body.rotation.x = 0.15;
    if (t < tStuck) st.move({p: [1, 1.5, 21], q: [-0.4, 2.6, 0], fov: 34}, {p: [0, 1.5, 20], q: [-0.4, 2.6, 0]}, prog(t, a, 3)); else st.move({p: [6, 1, 13], q: [0, 1.2, 0], fov: 34}, {p: [5, 1, 12], q: [0, 1.2, 0]}, prog(t, tStuck, 4)); end(sky); lines(t, 1, 900, 1350);
    // speed dial stuck at the record
    const c = ctx, cx = 540, cy = 520, r = 250; c.save(); c.lineCap = 'round'; c.strokeStyle = '#1b1830'; c.lineWidth = 62; c.beginPath(); c.arc(cx, cy, r, PI, 2 * PI); c.stroke(); c.strokeStyle = '#fff'; c.lineWidth = 42; c.beginPath(); c.arc(cx, cy, r, PI, 2 * PI); c.stroke(); c.strokeStyle = '#ff4b4b'; c.beginPath(); c.arc(cx, cy, r, PI * 1.83, 2 * PI); c.stroke();
    const v = Math.min(1, ease(t, tRec, 1.2)) * 0.83 + (t > tStuck ? 0.012 * Math.sin(t * 30) : 0), an = PI + PI * v; c.strokeStyle = '#1b1830'; c.lineWidth = 22; c.beginPath(); c.moveTo(cx, cy); c.lineTo(cx + Math.cos(an) * (r - 30), cy + Math.sin(an) * (r - 30)); c.stroke(); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(cx, cy, 30, 0, 7); c.fill(); c.restore();
    O.text(`${Math.round(Math.min(1, ease(t, tRec, 1.2)) * 249)}`, 540, 400, 120, {color: Y}); O.text('MPH', 540, 600, 60); badge('STUCK', 540, 720, 110, tStuck, t, {color: RD, rot: -0.05}); const k = clamp(spring(t, tSince, 2.4, 7), 0, 1.25); if (k > 0.01) O.pill('SINCE 1986', 540, 860, 84, {scale: k, bg: '#ffd23f', rot: 0.04});
  };
  shot('record', tRec, record); shot('stuck', tStuck, record);
  fx(tRec + 0.2, 'motorup', 0.6); fx(tStuck, 'stamp', 1); fx(tSince, 'stamp', 0.9); hum.push({name: 'chop', a: tRec, b: L(9, 'quits'), gain: 0.7});

  /* ================= 9 the engine quits ================= */
  const tQuit = L(9, 'quits') - 0.05, tSo9 = L(9, 'so') - 0.05, tDrop = L(9, 'drop') - 0.05;
  shot('quits', L(9) - 0.05, (t, a) => {
    h.parts(4); const q = t > tQuit, u = Math.max(0, t - tQuit); air(t, {ry: 0.75, k: 1.5, dx: t * 3, rot: q ? 2 : ROT}); sit(R); R.head.mood(q ? -1 : 0.6, q ? 0.7 : 0); R.head.g.rotation.y = q ? -1.2 * ease(t, tQuit + 0.15, 0.25) : 0; if (q) { h.lamp.material.color.set(0xff4b4b); h.lamp.material.emissive.set(0xff4b4b); h.engine.position.x = -0.55; } else h.engine.position.y = 0.63 + 0.012 * Math.sin(t * 60);
    smoke.forEach((m, i) => { const k = (u * 0.8 + i / 7) % 1; m.visible = q; const p = h.pipe.localToWorld(new THREE.Vector3(-0.7, 0.6, 0.2)); m.position.set(p.x + (rnd(i) - 0.5) * 0.5 - k * 0.8, p.y + k * 2.6, p.z + (rnd(i + 3) - 0.5) * 0.5); m.scale.setScalar(0.5 + k * 1.3); m.material.opacity = 0.75 * (1 - k); });
    cam(at(h.engine, [0.2, 0.75, 0]), [-0.5, 1.6, 9.5], [-0.3, 1.2, 8.5], prog(t, a, 2), q ? 0.06 * Math.exp(-u * 4) : 0, t); end(sky); badge(q ? 'ENGINE: OFF' : 'ENGINE: ON', 540, 380, 100, q ? tQuit : a + 0.1, t, {color: q ? RD : G});
  });
  fx(tQuit, 'sputter', 1); fx(tQuit + 0.5, 'lowbat', 0.6);
  shot('rockq', tSo9, (t, a) => {
    h.parts(4); const u = Math.max(0, t - tDrop), f = u * u * 3; air(t, {ry: -0.3, x: -1.6, y: 0.4, dx: 0, dy: -f * 2, rot: 2.5}); sit(R); R.head.mood(-1, 0.8); R.head.gaze(1, -0.6); R.arms(1.2, 1.2, 0.8, 0.8);
    stone.visible = true; stone.position.set(3.4, 2.2 + 0.2 * Math.sin(t * 3) - (t > tDrop ? 0 : 0), 0); stone.rotation.set(t, t * 0.7, 0); stone.scale.setScalar(pop(t, a + 0.3) * 1.3);
    st.move({p: [1, 3, 21], q: [0.6, 2.2, 0], fov: 34}, {p: [1, 3, 20], q: [0.6, 2.2, 0]}, prog(t, a, 2), t > tDrop ? 0.05 : 0, t); end(sky); if (t > tDrop) lines(t, 0.8, 0, 0, true); badge('LIKE A ROCK?', 540, 380, 110, L(9, 'like') - 0.05, t, {color: RD});
  });
  fx(tDrop, 'fall', 0.8);

  /* ================= 10 freewheel ================= */
  const tLets = L(10, 'lets') - 0.05, tWay = L(10, 'the', 3) - 0.05, tFw = L(10, "that's") - 0.05, tDead = L(10, 'without') - 0.05;
  const clutch = (t, a) => {
    h.root.visible = false; cl.visible = true; cl.position.set(0, 3.3, 0); st.sunAt(sDark, 0, 0, 0); const U = cl.userData, tStop = tLets, a0 = L(10) - 0.05; const ei = t < tStop ? (t - a0) * 3 : (tStop - a0) * 3 + (1 - Math.exp(-(t - tStop) * 3)) * 1; U.inner.rotation.z = -ei; U.outer.rotation.z = -(t - a0) * 3; const free = t > tStop;
    U.sprags.forEach(({a: g, s}, i) => { g.rotation.z = i * 0.785 - (free ? ei + (t - tStop) * 0.4 : (t - a0) * 3); s.rotation.z = free ? 0.1 : 0.55; });
    if (t < tLets) st.move({p: [1.5, 4, 17], q: [0, 3.3, 0], fov: 34}, {p: [1, 3.8, 15.5], q: [0, 3.3, 0]}, prog(t, a, 2)); else st.move({p: [-2.5, 5, 14], q: [0, 3.3, 0], fov: 34}, {p: [-1.5, 4.4, 13], q: [0, 3.3, 0]}, prog(t, tLets, 3)); end(sDark);
    badge('ONE-WAY CLUTCH', 540, 330, 86, L(10, 'one-way') - 0.05, t, {color: Y}); if (free) { O.pill('ROTOR: STILL SPINNING', 540, 1130, 54, {scale: clamp(spring(t, tLets + 0.3, 2.4, 8), 0, 1.2), bg: '#35c26b', color: '#fff'}); O.pill('ENGINE: DEAD', 540, 1240, 54, {scale: clamp(spring(t, tDead, 2.4, 8), 0, 1.2), bg: '#ff4b4b', color: '#fff'}); }
  };
  shot('clutch', L(10) - 0.05, clutch); shot('letsgo', tLets, clutch);
  fx(tLets, 'click', 0.9); hum.push({name: 'ticks', a: tLets + 0.1, b: tFw, gain: 1});
  shot('coast', tWay, (t, a) => {
    h.root.visible = false; bk.visible = true; const d = (t - a) * 5; bk.position.set(-0.4, 0, 0); bk.scale.setScalar(1.7); bk.userData.roll(d); bk.add(T.root); T.root.visible = true; T.root.position.set(-0.28, 1.36, 0); T.root.rotation.set(0, HALF, 0); T.root.scale.setScalar(0.62); T.legs.forEach((l, i) => (l.rotation.x = i ? -0.5 : -0.2)); T.body.rotation.x = 0.35; T.arms(0.2, 0.2, 1.2, 1.2); T.head.mood(1, 0.5); blinky(T, t); st.sunAt(sLot, 0, 0, 0);
    st.move({p: [1, 3.4, 15], q: [0, 2.2, 0], fov: 34}, {p: [0.5, 3.2, 14], q: [0, 2.2, 0]}, prog(t, a, 2)); end(sLot); lines(t, 0.6, 700, 1250); badge('NO PEDALLING', 540, 380, 92, a + 0.15, t, {color: G});
  });
  shot('fwname', tFw, (t, a) => {
    h.parts(5); air(t, {ry: 0.5, k: 2.2, dx: t * 3, rot: 7}); h.fw.scale.setScalar(pop(t, a + 0.05)); h.lamp.material.color.set(0xff4b4b); h.lamp.material.emissive.set(0xff4b4b);
    cam(at(h.fw, [0, 0.3, 0]), [-2.5, 1.5, 8.5], [-2, 1.2, 7.5], prog(t, a, 2)); end(sky); label('FREEWHEEL', a + 0.12, t, 400, h.fw, [0, 0, 0.1], 90);
  });
  fx(tFw + 0.05, 'pop', 0.8); fx(tFw + 0.14, 'ding', 0.55);

  /* ================= 11 fall on purpose ================= */
  const tDown = L(11, 'down') - 0.1, tAnd11 = L(11, 'and') - 0.05, tAir = L(11, 'the', 2) - 0.05, tLike = L(11, 'like') - 0.05, tAuto = L(11, "that's") - 0.05;
  shot('leverdown', L(11) - 0.05, (t, a) => {
    h.parts(5); const k = ease(t, tDown, 0.25); air(t, {ry: PI + 0.55, k: 1.7, dy: -(t - a) * 6, rot: 6}); h.lever(0.9 - k * 0.85); h.pitch(0.3 - k * 0.28); sit(R); R.arms(0.2, 0.2, 1.7 - k * 0.5, 0.9); R.head.mood(-0.6); R.head.gaze(0, -0.5);
    cam(at(h.coll, [0.5, 0.25, 0]), [1.2, 1.6, 8.5], [0.8, 1.3, 7.5], prog(t, a, 2.5)); end(sky); badge('LEVER DOWN', 540, 370, 104, tDown, t, {color: Y}); badge('RIGHT AWAY!', 540, 490, 76, L(11, 'right') - 0.05, t, {color: RD});
  });
  fx(tDown + 0.05, 'click', 1);
  shot('purpose', tAnd11, (t, a) => {
    h.parts(5); const u = t - a; air(t, {ry: -0.3, dy: -u * 9 - 4, rot: 7, y: 0.2 * Math.sin(t * 3)}); h.pitch(0.02); h.lever(0.05); sit(R); R.head.mood(0.2); R.head.gaze(0, -1); R.arms(0.2, 0.2, 1.0, 1.0); blinky(R, t);
    st.move({p: [1, 4.4, 21], q: [-0.4, 2.0, 0], fov: 34}, {p: [1, 4, 20], q: [-0.4, 2.0, 0]}, prog(t, a, 2)); end(sky); lines(t, 0.7, 0, 0, true); badge('FALL ON PURPOSE', 540, 380, 88, a + 0.25, t, {color: Y});
  });
  fx(tAnd11 + 0.1, 'wind', 0.6);
  shot('airup', tAir, (t, a) => {
    h.parts(5); const u = t - a; air(t, {ry: -0.5, k: 1.5, y: -2.6, dy: -u * 9 - 20, rot: 5 + clamp(u * 3, 0, 5)}); h.pitch(0.02); sit(R);
    upA.forEach((m, i) => { const k = ((u * 1.1 + i / 5) % 1), an = i * 1.257 + 0.4; m.visible = true; m.position.set(Math.cos(an) * 2.6, -1 + k * 4.5 - 2.6 + 1.6, Math.sin(an) * 1.6 + 0.5); m.scale.set(1, Math.sin(k * PI) * 1.2 + 0.01, 1); });
    st.move({p: [1.5, 4.2, 16], q: [0, 1.6, 0], fov: 34}, {p: [1, 3.8, 14.5], q: [0, 1.7, 0]}, prog(t, a, 2.5)); end(sky); badge('AIR RUSHING UP', 540, 360, 88, a + 0.15, t, {color: '#8fe3ff'}); badge('KEEPS IT SPINNING', 540, 470, 70, L(11, 'keeps') - 0.05, t, {color: G});
  });
  fx(tAir + 0.1, 'whoosh', 0.7); hum.push({name: 'chop', a: tAir, b: tLike, gain: 0.6});
  shot('maple', tLike, (t, a) => {
    h.root.visible = false; seed.visible = true; const u = t - a; seed.position.set(Math.sin(u * 1.4) * 0.4, 4.6 - u * 1.2, 0); seed.rotation.set(0.3, 0, 0.15); seed.userData.w.rotation.y = -u * 9; seed.scale.setScalar(1.5); st.sunAt(sGreen, 0, 0, 0);
    st.move({p: [0.5, 6.5, 13], q: [0, 3.9, 0], fov: 34}, {p: [0.5, 5.5, 12], q: [0, 3.5, 0]}, prog(t, a, 2)); end(sGreen); badge('LIKE A MAPLE SEED', 540, 380, 82, a + 0.12, t, {color: Y});
  });
  fx(tLike + 0.1, 'flutter', 0.8);
  shot('auto', tAuto, (t, a) => {
    h.parts(5); const u = t - a; air(t, {ry: -0.35, dy: -u * 9 - 40, dx: u * 5, rot: 8}); h.pitch(0.02); h.body.rotation.z = -0.08; sit(R); R.head.mood(0.6); R.arms(0.2, 0.2, 1.0, 1.0);
    st.move({p: [1, 3.6, 21], q: [-0.4, 2.2, 0], fov: 34}, {p: [0.6, 3.2, 19.5], q: [-0.4, 2.2, 0]}, prog(t, a, 2)); end(sky); lines(t, 0.5, 0, 0, true); label('AUTOROTATION', a + 0.12, t, 400, h.rotor, [0, 0.1, 0], 90);
  });
  fx(tAuto + 0.12, 'ding', 0.55); hum.push({name: 'chop', a: tAuto, b: L(12, 'cushion') + 0.6, gain: 0.7});

  /* ================= 12 flare and cushion ================= */
  const tYou12 = L(12, 'you') - 0.05, tThen = L(12, 'then') - 0.05, tTrade = L(12, 'and') - 0.05, tCush = L(12, 'cushion') - 0.05, tLand = tCush + 0.55;
  shot('ground', L(12) - 0.05, (t, a) => {
    h.parts(5); const u = t - a, y = 7 - u * 2.6; put(yard, 0, y, 0, -0.3, 1); h.spin(t * 8); h.tspin(t * 31); h.pitch(0.02); h.body.rotation.z = -0.08; sit(R); R.head.mood(-0.5, 0.3); R.head.gaze(0, -1);
    st.move({p: [2, 5, 24], q: [0, 4.4, 0], fov: 34}, {p: [1.5, 4, 23], q: [0, 4, 0]}, prog(t, a, 2)); end(yard); lines(t, 0.6, 0, 0, true); alt(200 - u * 75, 1180);
  });
  shot('flare', tYou12, (t, a) => {
    h.parts(5); const k = ease(t, a + 0.1, 0.5), u = t - a, y = 4.6 - u * 1.2; put(yard, -1 + u * 0.8, y, 0, -0.15, 1.1); h.spin(t * 8); h.tspin(t * 31); h.body.rotation.z = k * 0.3; h.lean(-k * 0.1); h.cyclic(-k); sit(R); R.head.mood(-0.3); R.body.rotation.x = -0.25;
    st.move({p: [2, 4, 21], q: [0, 3.4, 0], fov: 34}, {p: [1.5, 3.4, 20], q: [0, 3, 0]}, prog(t, a, 2)); end(yard); badge('NOSE UP', 540, 370, 110, L(12, 'nose') - 0.05, t, {color: Y}); badge('SLOW DOWN', 540, 490, 80, L(12, 'slow') - 0.05, t); alt(60 - u * 14, 1180);
  });
  fx(tYou12 + 0.2, 'whoosh', 0.6);
  shot('pull', tThen, (t, a) => {
    h.parts(5); const k = ease(t, L(12, 'pull') - 0.05, 0.3); put(yard, 0, 1.2, 0, PI + 0.55, 1.7); h.spin(t * 8); h.tspin(t * 31); h.lever(0.05 + k * 0.95); h.pitch(0.02 + k * 0.4); sit(R); R.arms(0.2, 0.2, 1.2 + k * 0.5, 0.9); R.head.mood(-0.2); R.head.gaze(0, -0.6);
    cam(at(h.coll, [0.5, 0.25, 0]), [-1.4, 1.2, 8.5], [-1, 1, 7.5], prog(t, a, 2.5)); end(yard); badge('PULL THE LEVER', 540, 370, 92, L(12, 'pull') - 0.05, t, {color: G});
  });
  fx(L(12, 'pull'), 'click', 1);
  shot('cushion', tTrade, (t, a) => {
    h.parts(5); const y = 2.0 * (1 - ease(t, a, tLand - a)), on = t > tLand, u = Math.max(0, t - tLand), rs = on ? 8 * Math.exp(-u * 0.9) : 8 - 3 * prog(t, a, tLand - a); put(yard, 0, y, 0, -0.35, 1.2); h.spin(a * 8 + (t - a) * rs * 0.8); h.pitch(0.4); h.lever(1); h.body.position.y = -squash(t, tLand, 0.1) * 0.4; sit(R); R.head.mood(on ? 1 : -0.4, on ? 0.6 : 0); if (on) R.arms(2.5, 2.5, 0.2, 0.2); blinky(R, t);
    dust.forEach((m, i) => { const k = (((t - a) * 1.1 + i / 8) % 1), an = i * 0.785; m.visible = t > a + 0.3; m.position.set(Math.cos(an) * (1 + k * 3.5), 0.2 + k * 0.5, Math.sin(an) * (1 + k * 3.5)); m.scale.setScalar(0.5 + k * 1.4); m.material.opacity = 0.65 * (1 - k); });
    st.move({p: [2, 3.4, 20], q: [0, 2.6, 0], fov: 34}, {p: [1, 3.0, 18.5], q: [0, 2.2, 0]}, ease(t, a, 2.4)); end(yard);
    if (!on) gauge(1 - 0.45 * prog(t, a, tLand - a), 350, 'ROTOR SPIN'); else { badge('SOFT LANDING', 540, 370, 100, tLand, t, {color: G}); O.mark(true, 540, 530, 64, clamp(spring(t, tLand + 0.15, 2.6, 8), 0, 1.2)); }
  });
  fx(tTrade + 0.1, 'motordown', 0.7); fx(tLand, 'thud', 0.6); fx(tLand + 0.2, 'ding', 0.5);

  /* ================= 13 a real job ================= */
  const tAll = L(13, 'all') - 0.05, tWith = L(13, 'with') - 0.05, tJob = L(13, "that's") - 0.05;
  const duo = (t) => { js.visible = true; h.body.add(js); js.position.set(-1.25, 1.42, 0); sit(R); sit(T, -1.2, 1.42 - 0.26); R.head.mood(-1, 0.8); R.arms(0.2, 0.2, 1.1, 1.1); T.arms(0.6, 0.6, 0.7, 0.7); T.head.mood(0.9); blinky(T, t); };
  shot('instructor', L(13) - 0.05, (t, a) => {
    h.parts(5); const u = t - a; air(t, {ry: -0.5, dy: -u * 9, rot: 8, k: 1.15}); h.pitch(0.02); duo(t);
    st.move({p: [1, 3.6, 19], q: [-0.6, 2.4, 0], fov: 34}, {p: [0, 3.2, 15], q: [-0.6, 2.2, 0]}, ease(t, a, 2.2)); end(sky); lines(t, 0.6, 0, 0, true); badge('ON PURPOSE', 540, 380, 110, L(13, 'on') - 0.05, t, {color: Y});
  });
  shot('allday', tAll, (t, a) => {
    h.parts(5); const u = t - a, n = 1 + Math.floor(clamp(u / 1.1) * 8); air(t, {ry: 0.75, dy: -u * 9, rot: 8, k: 1.4}); h.pitch(0.02); duo(t); T.head.gaze(0.6, 0); T.arms(0.2, 2.6, 0.2, 0.4);
    cam(at(h.body, [-0.4, 2.1, 0]), [0.5, 0.8, 11], [0.3, 0.6, 10], prog(t, a, 2.5)); end(sky); lines(t, 0.6, 0, 0, true);
    if (t < tWith) O.pill(`FALL No. ${n} TODAY`, 540, 370, 78, {scale: clamp(spring(t, a + 0.05, 2.4, 8), 0, 1.2)}); else badge('STUDENT FLYING', 540, 370, 86, tWith, t, {color: RD});
  });
  [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => fx(tAll + 0.1 + i * 0.13, 'tick', 0.6)); fx(tWith + 0.2, 'gulp', 0.7);
  shot('job', tJob, (t, a) => {
    h.parts(5); put(yard, 0, 0, 0, -0.9, 1.5); h.spin(a * 8 + (t - a) * 2); duo(t); R.head.mood(-0.8, 0.4); T.arms(0.2, 2.7, 0.2, 0.3); T.head.mood(1, 0.6);
    st.move({p: [1, 3.6, 14], q: [-0.6, 2.4, 0], fov: 34}, {p: [0.6, 3.2, 12.5], q: [-0.8, 2.5, 0]}, prog(t, a, 2)); end(yard); badge("THAT'S A REAL JOB", 540, 380, 96, a + 0.1, t, {color: Y, rot: -0.03});
  });
  fx(tJob + 0.1, 'ding', 0.6); hum.push({name: 'chop', a: L(13), b: tJob, gain: 0.6});

  /* ================= 14 recap + loop ================= */
  const tB = L(14, 'blades') - 0.05, tC = L(14, 'a', 2) - 0.05, tD = L(14, 'and') - 0.05, tLoop = L(14, 'and', 2) - 0.05;
  shot('recap1', L(14) - 0.05, (t, a) => { h.parts(5); put(sR1, 2.6, 0.2, 0, 0.5 + (t - a) * 0.15, 1.6); h.spin(t * 4); h.tspin(t * 31); st.sunAt(sR1, 0, 0, 0); st.move({p: [-1, 3.6, 12], q: [-1.2, 2.5, 0.4], fov: 34}, {p: [-1.4, 3.2, 11], q: [-1.4, 2.5, 0.4]}, prog(t, a, 2)); end(sR1); label('A TAIL THAT PUSHES BACK', a + 0.1, t, 400, h.trot, [0, 0, 0], 62); });
  shot('recap2', tB, (t, a) => { h.parts(5); put(sR2, 0, -MAST * 2 + 2.2, 0, -HALF + 0.3, 2); h.spin(t * 3.4); h.flap(flapF(1.2)); st.sunAt(sR2, 0, 0, 0); st.move({p: [0, 4.2, 16], q: [0, 2.6, 0], fov: 34}, {p: [0, 3.8, 15], q: [0, 2.6, 0]}, prog(t, a, 2)); end(sR2); badge('BLADES THAT FLAP', 540, 400, 84, a + 0.1, t, {color: Y}); });
  shot('recap3', tC, (t, a) => { h.parts(5); put(sR3, 0, 0, 0, 0.5, 2.2); h.spin(t * 7); h.fw.scale.setScalar(1 + 0.12 * Math.sin(t * 12)); cam(at(h.fw, [0, 0.3, 0]), [-2.5, 1.5, 8.5], [-2, 1.2, 7.5], prog(t, a, 2)); end(sR3); label('A CLUTCH THAT LETS GO', a + 0.1, t, 400, h.fw, [0, 0, 0.1], 64); });
  shot('recap4', tD, (t, a) => { h.parts(5); const u = t - a; air(t, {ry: -0.3, dy: -u * 9, rot: 8}); h.pitch(0.02); sit(R); R.head.mood(1, 0.4); R.arms(2.4, 0.3, 0.2, 1); blinky(R, t); st.move({p: [1, 3.4, 20], q: [-0.4, 2.2, 0], fov: 34}, {p: [0.6, 3.2, 19], q: [-0.4, 2.2, 0]}, prog(t, a, 2)); end(sky); lines(t, 0.6, 0, 0, true); badge('A PLAN FOR FALLING', 540, 390, 84, a + 0.1, t, {color: Y}); });
  fx(L(14) + 0.1, 'tick', 0.8); fx(tB + 0.05, 'wobble', 0.5); fx(tC + 0.05, 'click', 0.8); fx(tD + 0.1, 'wind', 0.4);
  shot('loop', tLoop, (t, a) => {
    put(yard, 0.3, 0, 0, -0.5, 1.25); const k = ease(t, a, duration - a - 0.05); h.rotor.position.y = MAST + 3.4 * (1 - k * 0.2) + 0.08 * Math.sin(t * 6); h.tilt.rotation.z = 0.5; h.spin(0.6 + (t - duration) * 0.3);
    st.move({p: [3.6, 7, 18], q: [0, 3.2, 0], fov: 34}, {p: [2.5, 6.2, 17], q: [0, 2.8, 0]}, k); end(yard);
  });
  fx(tLoop + 0.1, 'whoosh', 0.5);
  return film.done();
};
