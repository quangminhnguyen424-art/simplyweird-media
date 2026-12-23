// "If you build a water heater, don't forget the sacrifice": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, mesh, group, box, ball, cyl} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {studio, tap, bucket, clipboard} from '../2027-01-01-build-a-toilet/sets.js';
import {makeCut, makeHero, X0, X1, Y0, Y1, TOP, COLD, HOT} from './heater.js';
import {room, house, rod} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, GREEN = '#7dff9a', YEL = '#ffd23f', REDC = '#ff6b6b', INKS = '#1b1830', BLUEC = '#8fd0ff', ORC = '#ffb27a';
  /* ---------- sets ---------- */
  const rm = st.scene('#f3e2b8', '#f3e2b8', {area: 12}); room(rm);
  const S = (a, b) => studio(st, a, b);
  const cols = [['#2a9d9a', '#1f7f86'], ['#3b4a8c', '#2a356b'], ['#ffd76a', '#f2b93a'], ['#aab4c8', '#8792aa'], ['#7ad0e6', '#4aa7c9'], ['#f08db4', '#d96a98'], ['#6a5acd', '#4b3fa6'], ['#57c08a', '#3a9d6c'], ['#f6a24a', '#e2832f'], ['#ef7b6c', '#d65a4f'],
    ['#38b0c9', '#2590aa'], ['#b6e06a', '#8fc24a'], ['#44506e', '#2f3850'], ['#bfe9ff', '#8fcdf0'], ['#7a5fb0', '#5a4390'], ['#4ab8a8', '#2f9888'], ['#e86aa0', '#c94f86'], ['#ffb85a', '#f09a3a'], ['#f6ecd2', '#e3cfa2'], ['#6aa8f0', '#4886d6'], ['#b05a7a', '#8c4160'], ['#8fe0c0', '#5cc09c'], ['#ff9f6b', '#f07f4a'], ['#8a6fe0', '#6a52c4']];
  const SS = {}; const sc = (name) => { if (!SS[name]) { const c = cols[Object.keys(SS).length % cols.length]; SS[name] = S(c[0], c[1]); } return SS[name]; };
  const sky = st.scene('#7ec8f5', '#d8f2ff', {area: 16}); mesh(new THREE.PlaneGeometry(300, 300), 0x74c86a, {parent: sky, p: [0, 0, 0], r: [-PI / 2, 0, 0], line: 0}); for (let i = 0; i < 5; i++) cloud(sky, [-9 + i * 5, 13 + (i % 2) * 3, -8], 1.4);
  const HS = house(sky);

  const K = makeCut(sc('first')), Hr = makeHero(rm);
  const C = makeCamper(rm, {hat: 0xe2574c, coat: 0x3f8fe0}), D = makeCamper(rm, {hat: 0xf4f1ea, coat: 0x35b06a});
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const at = (o, scene, x, y, z, s = 1) => { if (o.parent !== scene) scene.add(o); o.visible = true; o.position.set(x, y, z); o.scale.setScalar(s); return o; };
  const who = (c, scene, x, z = 0, ry = 0) => { if (c.root.parent !== scene) scene.add(c.root); c.root.visible = true; c.root.position.set(x, 0, z); c.root.rotation.set(0, ry, 0); };
  /** the cut heater with parts n on a scene */
  const cut = (scene, n, o = {}) => { const {x = 0, y = 2.6, k = 1} = o; if (K.root.parent !== scene) scene.add(K.root); K.root.visible = true; K.parts(n); K.root.position.set(x, y, 0); K.root.scale.setScalar(k); st.sunAt(scene, x, 3, 0); };
  /** camera on a point of the cut heater (its own coordinates) from distance d */
  const camC = (lx, ly, d, k, sx = 0.8) => { const s = K.root.scale.x, x = K.root.position.x + lx * s, y = K.root.position.y + ly * s; st.move({p: [x + sx, y + 0.5, d], q: [x, y, 0], fov: 30}, {p: [x + sx * 0.25, y + 0.2, d - 0.8], q: [x, y, 0]}, k); };
  const WHOLE = (k) => camC(0.15, 2.9, 23, k);
  const hero = (scene, n, o = {}) => { const {x = 0, y = 0, z = 0, ry = 0.3, k = 1} = o; if (Hr.root.parent !== scene) scene.add(Hr.root); Hr.root.visible = true; Hr.parts(n); Hr.root.position.set(x, y, z); Hr.root.rotation.set(0, ry, 0); Hr.root.scale.setScalar(k); st.sunAt(scene, x, 0, z); };
  const camH = (k, y = 3.0, d = 21, x = 0) => st.move({p: [x + 1.8, y + 1.6, d], q: [x, y, 0], fov: 32}, {p: [x + 0.9, y + 1.1, d - 1.2], q: [x, y, 0]}, k);

  /* ---------- extras ---------- */
  const tp = keep(tap(rm)), bk = keep(bucket(rm)), cb = keep(clipboard(rm)), rd = keep(rod(rm));
  const stream = keep(mesh(cyl(1, 1, 1, 12), COLD, {parent: rm, line: 0, glow: 0.6, shadow: false}));
  const dots = [...Array(14)].map(() => keep(mesh(ball(0.16, 14, 10), 0xffffff, {parent: rm, line: 3, shadow: false})));
  const ghosts = [...Array(7)].map(() => keep(mesh(ball(0.34, 14, 10), 0xffffff, {parent: rm, opacity: 0.3})));
  const UPV = new THREE.Vector3(0, 1, 0);
  const pourTo = (scene, a, b, r = 0.1, col = COLD) => { if (stream.parent !== scene) scene.add(stream); stream.visible = true; stream.material.color.set(col); const d = b.clone().sub(a), l = d.length(); stream.position.copy(a).addScaledVector(d, 0.5); stream.quaternion.setFromUnitVectors(UPV, d.normalize()); stream.scale.set(r, l, r); };
  const dot = (i, scene, v, s = 1, col = 0xffffff) => { const p = dots[i]; if (p.parent !== scene) scene.add(p); p.visible = s > 0.02; p.position.copy(v); p.scale.setScalar(s); p.material.color.set(col); };
  const ghost = (i, scene, v, s = 1) => { const p = ghosts[i]; if (p.parent !== scene) scene.add(p); p.visible = s > 0.02; p.position.copy(v); p.scale.setScalar(s); };
  const V = (x, y, z) => new THREE.Vector3(x, y, z);

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => {
    ex.forEach((x) => (x.visible = false)); K.root.visible = false; Hr.root.visible = false; if (Hr.root.parent !== rm) rm.add(Hr.root); Hr.root.rotation.set(0, 0.3, 0);
    HS.userData.roofL.rotation.set(0, 0, 0); HS.userData.roofR.rotation.set(0, 0, 0); HS.userData.roofL.position.set(0, 6.1, 0); HS.userData.roofR.position.set(0, 6.1, 0); rd.rotation.set(0, 0, 0); bk.rotation.set(0, 0, 0);
    for (const c of [C, D]) { c.root.visible = false; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(1); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0); c.stand(); c.arms(0.15, 0.15); c.head.mood(0.4); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, 0, 0); c.head.chill(0); }
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (s) => { K.sync(); st.draw(s); st.vignette(); };
  const arr = (a, b, col, w = 16) => { if (!a || !b) return; const g = Math.atan2(b[1] - a[1], b[0] - a[0]), cx = Math.cos(g), sy = Math.sin(g); ctx.save(); ctx.lineCap = ctx.lineJoin = 'round';
    for (const [e, c] of [[7, INKS], [0, col]]) { ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = w + e * 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] - cx * w * 2, b[1] - sy * w * 2); ctx.stroke();
      const h = w * 2.6 + e; ctx.lineWidth = e * 2 || 1; ctx.beginPath(); ctx.moveTo(b[0] + cx * e, b[1] + sy * e); ctx.lineTo(b[0] - cx * h * 1.3 - sy * h * 0.75, b[1] - sy * h * 1.3 + cx * h * 0.75); ctx.lineTo(b[0] - cx * h * 1.3 + sy * h * 0.75, b[1] - sy * h * 1.3 - cx * h * 0.75); ctx.closePath(); ctx.fill(); if (e) ctx.stroke(); }
    ctx.restore(); };
  const flow = (a, b, col, t, w = 14) => { if (!a || !b) return; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, o = 16 * Math.sin(t * 7); arr([a[0] + (dx / l) * o, a[1] + (dy / l) * o], [b[0] + (dx / l) * o, b[1] + (dy / l) * o], col, w); };
  const px = (x, y) => st.px(K.at(x, y));
  /** thermometer: f 0..1 of the tube, with the reading above it */
  const thermo = (x, y, h, f, txt, col = '#ff4b4b', k = 1) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k);
    ctx.fillStyle = INKS; ctx.beginPath(); ctx.roundRect(-34, -h - 8, 68, h + 30, 34); ctx.fill(); ctx.beginPath(); ctx.arc(0, 40, 62, 0, 7); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(-24, -h, 48, h + 20, 24); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, 40, 50, 0, 7); ctx.fill(); ctx.fillRect(-13, -h * clamp(f) + 4, 26, h * clamp(f) + 10);
    ctx.restore(); O.text(txt, x, y - (h + 70) * k, 84 * k, {color: col === '#ff4b4b' ? '#ffd0c8' : '#fff'}); };
  /** pressure gauge with a needle, f 0..1 */
  const gauge = (x, y, r, f, txt, k = 1) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = INKS; ctx.beginPath(); ctx.arc(0, 0, r + 12, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill();
    ctx.lineWidth = 20; ctx.strokeStyle = '#35c26b'; ctx.beginPath(); ctx.arc(0, 0, r - 22, PI * 0.8, PI * 1.75); ctx.stroke(); ctx.strokeStyle = '#ff4b4b'; ctx.beginPath(); ctx.arc(0, 0, r - 22, PI * 1.75, PI * 2.2); ctx.stroke();
    const g = PI * 0.8 + PI * 1.4 * clamp(f); ctx.strokeStyle = INKS; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(g) * (r - 36), Math.sin(g) * (r - 36)); ctx.stroke(); ctx.fillStyle = INKS; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.restore();
    O.text(txt, x, y + (r + 80) * k, 92 * k, {color: YEL}); };
  const mark = (ok, p, r, t, a) => { if (p) O.mark(ok, p[0], p[1], r, clamp(spring(t, a, 2.4, 8), 0, 1.2)); };
  /** bubbles rising in the tank water */
  const bubbles = (scene, t, n = 6, x0 = X0 + 0.3, x1 = X1 - 0.3, y0 = Y0 + 0.2, y1 = Y1 - 0.3, s = 0.5) => { for (let i = 0; i < n; i++) { const u = (t * 0.5 + i / n) % 1; dot(i, scene, K.at(lerp(x0, x1, (i * 0.37) % 1) + 0.08 * Math.sin(t * 5 + i), lerp(y0, y1, u), 0.2), s * (0.6 + 0.4 * Math.sin(u * PI)), 0xeaf6ff); } };
  /** exhaust puffs along a list of heater points */
  const along = (pts, u) => { const k = clamp(u) * (pts.length - 1), i = Math.min(pts.length - 2, Math.floor(k)), f = k - i; return [lerp(pts[i][0], pts[i + 1][0], f), lerp(pts[i][1], pts[i + 1][1], f)]; };
  const smoke = (scene, pts, t, n = 7, col = 0x9aa3b5, s = 1, i0 = 0) => { for (let i = 0; i < n; i++) { const u = (t * 0.4 + i / n) % 1, q = along(pts, u); dot(i0 + i, scene, K.at(q[0] + 0.07 * Math.sin(t * 6 + i * 1.7), q[1], 0.3), s * (0.6 + 0.5 * Math.sin(u * PI)), col); } };
  const FLUEP = [[0, 1.0], [0, 3.5], [0, TOP + 0.6], [0, TOP + 3.6]];
  const tapSet = (scene, t, a, col, on = true) => { at(tp, scene, 0.6, 3.6, 0, 1.5); if (on) pourTo(scene, V(1.42, 3.3, 0), V(1.42, 0.05, 0), 0.11, col); };

  /* ================= 0 hook ================= */
  const tFill = L(0, 'with') - 0.25, tLight = L(0, 'light') - 0.1, tHave = L(0, 'have') - 0.1;
  shot('hook', 0, (t) => { const d = drop(t, 0.3, 0.4); hero(rm, 0, {y: d * 7}); Hr.flame(0, t); Hr.tank.scale.y = 1 - squash(t, 0.7, 0.08); camH(smooth(prog(t, 0, tFill)), 3.2, 21); end(rm);
    O.text('IF YOU BUILD A', 540, 230, 76); O.text('WATER HEATER', 540, 350, 112, {color: YEL, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the sacrifice", 540, 470, 58, 0.45, t, {color: GREEN}); });
  fx(0.1, 'pop', 0.5); fx(0.7, 'thud', 0.8);
  shot('fill', tFill, (t, a) => { cut(sc('fill'), 0); K.set({fill: lerp(Y0, Y1, ease(t, a + 0.1, 0.95)), hot: 99, flame: 0}); WHOLE(prog(t, a, 1.4)); end(sc('fill')); badge('FILL IT', 540, 300, 110, a + 0.1, t); flow(px(-0.85, TOP + 2.0), px(-0.85, TOP + 0.9), BLUEC, t); });
  fx(tFill + 0.05, 'fill', 0.7);
  shot('light', tLight, (t, a) => { cut(sc('light'), 0); const f = clamp(spring(t, a + 0.35, 2.6, 6), 0, 1.4); K.set({hot: 99, flame: f, ft: t}); camC(0, 1.3, 10.5, prog(t, a, 1.8)); end(sc('light')); badge('LIGHT IT', 540, 300, 110, a + 0.3, t, {color: ORC}); });
  fx(tLight + 0.3, 'ignite', 0.8); hum.push({name: 'flamehum', a: tLight + 0.6, b: L(1) - 0.2, gain: 0.5});
  shot('have', tHave, (t, a) => { hero(rm, 0, {x: 0.9}); Hr.flame(1, t); who(C, rm, -2.3, 1.4, 0.5); C.arms(2.6, 2.6); C.head.mood(1, 0.5); C.body.position.y = 0.12 * Math.abs(Math.sin((t - a) * 7)); camH(prog(t, a, 1.6), 3.0, 21, -0.2); end(rm); badge('A WATER HEATER!', 540, 300, 96, a + 0.15, t, {color: GREEN}); });
  fx(tHave + 0.2, 'ding', 0.6);

  /* ================= 1 hot floats, cold lands on top ================= */
  const tEvery = L(1, 'and') - 0.05, tCold = L(1, 'cold') - 0.1, tRight = L(1, 'right') - 0.1;
  shot('floats', L(1) - 0.05, (t, a) => { cut(sc('floats'), 0); K.set({hot: lerp(Y1, 3.9, ease(t, a + 0.1, 1.6)), ft: t}); WHOLE(prog(t, a, 2)); bubbles(sc('floats'), t, 5); end(sc('floats')); badge('HOT RISES', 540, 300, 110, a + 0.2, t, {color: ORC}); for (const x of [-0.5, 0.6]) flow(px(x, 3.2), px(x, 4.6), ORC, t); });
  hum.push({name: 'boilhum', a: L(1), b: tEvery, gain: 0.5});
  shot('tap', tEvery, (t, a) => { const on = t > a + 0.75; tapSet(rm, t, a, HOT, on); who(C, rm, -0.9, 0.4, 0.9); C.arms(0.15, 1.9, 0, 0.9); C.head.mood(0.8); st.move({p: [1.2, 3.4, 12], q: [0.4, 2.4, 0], fov: 32}, {p: [0.9, 3.1, 11], q: [0.4, 2.4, 0]}, prog(t, a, 1.5)); end(rm); badge('OPEN A TAP', 540, 300, 100, a + 0.1, t); });
  fx(tEvery + 0.35, 'squeak', 0.6); hum.push({name: 'showerhum', a: tEvery + 0.75, b: L(2) - 0.1, gain: 0.45});
  shot('coldtop', tCold, (t, a) => { cut(sc('coldtop'), 0); K.set({hot: 3.9, mix: ease(t, a + 0.5, 1.4), ft: t}); camC(0, 5.0, 12, prog(t, a, 2.2)); for (let i = 0; i < 6; i++) { const u = (t * 0.9 + i / 6) % 1; dot(i, sc('coldtop'), K.at(-0.85 + u * 0.9 * Math.sin(i * 2.4), Y1 - 0.1 - u * 1.5, 0.2), 0.8 * (1 - u * 0.5), COLD); }
    end(sc('coldtop')); badge('COLD LANDS ON TOP', 540, 300, 78, a + 0.15, t, {color: BLUEC}); flow(px(-0.85, TOP + 1.9), px(-0.85, TOP + 0.3), BLUEC, t); });
  shot('lukewarm', tRight, (t, a) => { tapSet(rm, t, a, 0xb98adf); who(C, rm, -0.9, 0.4, 0.9); C.arms(0.15, 1.9, 0, 0.9); C.head.mood(-1, 0.2); C.head.chill(1); C.body.position.x = 0.04 * Math.sin(t * 40); st.move({p: [0.4, 3.6, 10], q: [-0.2, 2.6, 0], fov: 32}, {p: [0.2, 3.4, 9.2], q: [-0.2, 2.6, 0]}, prog(t, a, 1.5)); end(rm); badge('LUKEWARM!', 540, 300, 110, a + 0.1, t, {color: REDC}); O.mark(false, 860, 470, 56, clamp(spring(t, a + 0.4, 2.4, 8), 0, 1.2)); });
  fx(tRight + 0.3, 'buzz', 0.6);

  /* ================= 2 dip tube ================= */
  const tDown = L(2, 'down') - 0.1, tThat2 = L(2, "that's") - 0.05;
  shot('tube', L(2) - 0.05, (t, a) => { cut(sc('tube'), 1); K.G.dip.position.y = 6 * (1 - ease(t, a + 0.15, 0.7)); K.set({hot: 3.9, ft: t}); WHOLE(prog(t, a, 1.2)); end(sc('tube')); badge('A LONG TUBE', 540, 300, 100, a + 0.1, t); });
  fx(L(2) + 0.2, 'slide', 0.7); fx(L(2) + 0.85, 'pipe', 0.6);
  shot('down', tDown, (t, a) => { cut(sc('down'), 1); K.set({hot: lerp(3.9, 3.0, ease(t, a, 2)), dipflow: true, ft: t}); camC(-0.3, 3.0, 17, prog(t, a, 2)); for (let i = 0; i < 5; i++) { const u = (t * 0.8 + i / 5) % 1; dot(i, sc('down'), K.at(-0.85 + u * 1.4, 1.75 + 0.15 * Math.sin(u * 9), 0.2), 0.7 * (1 - u * 0.6), COLD); }
    end(sc('down')); flow(px(-0.85, 5.6), px(-0.85, 3.4), BLUEC, t); flow(px(0.85, TOP + 0.4), px(0.85, TOP + 1.9), ORC, t); badge('COLD TO THE BOTTOM', 540, 300, 76, a + 0.1, t, {color: BLUEC}); });
  shot('diptube', tThat2, (t, a) => { cut(sc('diptube'), 1); K.set({hot: 3.0, dipflow: true, ft: t}); camC(-0.5, 3.8, 14, prog(t, a, 1.3)); end(sc('diptube')); label('THE DIP TUBE', a + 0.1, t, 300, K.A.dip, [0, 0, 0], 78); });
  fx(tThat2 + 0.1, 'ding', 0.7);

  /* ================= 3 too hot ================= */
  const tAnd3 = L(3, 'and') - 0.05, tBurn = L(3, 'water') - 0.15;
  shot('nostop', L(3) - 0.05, (t, a) => { cut(sc('nostop'), 1); const k = ease(t, a, 2.0); K.set({hot: lerp(3.0, Y0, k), flame: 1.3, ft: t}); WHOLE(prog(t, a, 2.2)); bubbles(sc('nostop'), t, 7); end(sc('nostop')); badge('STILL BURNING', 540, 300, 96, a + 0.15, t, {color: ORC}); thermo(900, 760, 300, 0.3 + 0.3 * k, Math.round(lerp(100, 135, k)) + '°', '#ff4b4b', clamp(spring(t, a + 0.3, 2.4, 8), 0, 1.1)); });
  hum.push({name: 'flamehum', a: L(3), b: L(4, 'shuts') + 0.5, gain: 0.5}); hum.push({name: 'boilhum', a: L(3) + 0.4, b: tBurn, gain: 0.5});
  shot('140', tAnd3, (t, a) => { cut(sc('140'), 1); K.set({hot: Y0, flame: 1.3, ft: t}); camC(0, 4.6, 14, prog(t, a, 1.6)); bubbles(sc('140'), t, 8, X0 + 0.3, X1 - 0.3, Y0 + 0.2, Y1 - 0.2, 0.6); end(sc('140')); thermo(540, 640, 330, 0.72 + 0.01 * Math.sin(t * 20), '140°F', '#ff4b4b', clamp(spring(t, a + 0.05, 2.4, 8), 0, 1.15)); });
  fx(tAnd3 + 0.1, 'buzz', 0.5);
  shot('burn', tBurn, (t, a) => { tapSet(rm, t, a, HOT); who(C, rm, -0.9, 0.4, 0.9); const j = t > a + 0.55; C.arms(0.15, j ? 2.7 : 1.9, 0, j ? 0.2 : 0.9); C.head.mood(-1, 0.6); C.body.position.y = j ? 0.5 * Math.max(0, Math.sin((t - a - 0.55) * 6)) * Math.exp(-(t - a - 0.55) * 2) : 0;
    for (let i = 0; i < 5; i++) { const u = (t * 0.6 + i / 5) % 1; ghost(i, rm, V(1.42 + 0.3 * Math.sin(i * 2 + t * 2), 0.4 + u * 2.6, 0.3), 0.5 + u * 0.7); }
    st.move({p: [0.6, 3.4, 10.5], q: [0, 2.4, 0], fov: 32}, {p: [0.3, 3.2, 9.6], q: [0, 2.4, 0]}, prog(t, a, 2)); end(rm); badge('5 SECONDS', 540, 300, 116, a + 1.2, t, {color: REDC}); badge('to burn skin', 540, 420, 62, a + 1.5, t); });
  fx(tBurn + 0.55, 'ouch', 0.7); hum.push({name: 'showerhum', a: tBurn, b: L(4) - 0.2, gain: 0.4});

  /* ================= 4 thermostat ================= */
  const tShuts = L(4, 'shuts') - 0.1, tThat4 = L(4, "that's") - 0.05;
  shot('control', L(4) - 0.05, (t, a) => { hero(rm, 2, {ry: 0.15}); Hr.flame(1.2, t); Hr.ctl.scale.setScalar(clamp(spring(t, a + 0.25, 2.6, 7), 0, 1.25)); st.move({p: [1.6, 2.6, 11.5], q: [0.4, 1.9, 0.8], fov: 32}, {p: [1.2, 2.4, 10.2], q: [0.4, 1.9, 0.8]}, prog(t, a, 1.4)); end(rm); badge('ADD A CONTROL', 540, 300, 92, a + 0.1, t); });
  fx(L(4) + 0.25, 'pop', 0.7);
  shot('shuts', tShuts, (t, a) => { cut(sc('shuts'), 2); const off = t > a + 0.75; K.set({hot: Y0, flame: off ? Math.max(0, 1 - (t - a - 0.75) * 6) : 1.1, dial: off ? 1 : 0, ft: t}); camC(0.5, 1.5, 11.5, prog(t, a, 2.4)); end(sc('shuts')); thermo(190, 700, 280, 0.6, '120°F', off ? '#35c26b' : '#ff4b4b', clamp(spring(t, a + 0.1, 2.4, 8), 0, 1.05)); if (off) { badge('BURNER OFF', 600, 300, 96, a + 0.8, t, {color: GREEN}); mark(true, st.px(K.A.burner), 50, t, a + 0.9); } });
  fx(tShuts + 0.75, 'click', 0.9);
  shot('thermostat', tThat4, (t, a) => { cut(sc('thermostat'), 2); K.set({hot: Y0, flame: 0, dial: 1}); camC(1.2, 2.0, 9.5, prog(t, a, 1.2)); end(sc('thermostat')); label('THE THERMOSTAT', a + 0.1, t, 300, K.A.probe, [0, 0, 0], 74); });
  fx(tThat4 + 0.1, 'ding', 0.7);

  /* ================= 5 fumes and the flue ================= */
  const tYou5 = L(5, 'you') - 0.1, tSo5 = L(5, 'so') - 0.1, tIt5 = L(5, 'it', 3) - 0.1, tHeats = L(5, 'heats') - 0.25, tThat5 = L(5, "that's") - 0.05;
  shot('fumes', L(5) - 0.05, (t, a) => { hero(rm, 2, {x: 0.8}); Hr.flame(1.1, t); who(D, rm, -2.4, 1.3, 0.6); D.head.mood(-0.4); for (let i = 0; i < 9; i++) { const u = (t * 0.35 + i / 9) % 1, g = i * 0.7; dot(i, rm, V(0.8 + (1.5 + u * 2.6) * Math.cos(g + 2.4), 0.5 + u * 3.0, 0.6 + (1.5 + u * 1.2) * Math.abs(Math.sin(g))), 1.1 * (0.5 + u), 0xb9bfcc); }
    camH(prog(t, a, 2.4), 2.6, 20, -0.4); end(rm); badge('BURNING GAS', 540, 280, 88, a + 0.1, t); badge('makes exhaust', 540, 390, 62, a + 0.5, t, {color: YEL}); });
  hum.push({name: 'flamehum', a: L(5), b: tThat5, gain: 0.4});
  shot('co', tYou5, (t, a) => { hero(rm, 2, {x: 1.6}); Hr.flame(1.1, t); who(D, rm, -1.2, 1.6, 0.3); D.head.mood(-1, 0.3); D.head.g.rotation.z = 0.25 * Math.sin(t * 3); D.body.rotation.z = 0.1 * Math.sin(t * 3); D.arms(0.3, 0.3);
    for (let i = 0; i < 7; i++) { const u = (t * 0.3 + i / 7) % 1; ghost(i, rm, V(1.2 - u * 3.2 + 0.3 * Math.sin(i * 3), 1.0 + u * 2.6 + 0.3 * Math.sin(t * 2 + i), 1.6 + 0.4 * Math.sin(i * 1.3)), 0.8 + u); }
    st.move({p: [-0.2, 3.2, 11.5], q: [-0.6, 2.3, 1], fov: 32}, {p: [-0.5, 3.0, 10.4], q: [-0.6, 2.3, 1]}, prog(t, a, 1.8)); end(rm); badge('CARBON MONOXIDE', 540, 280, 80, a + 0.05, t, {color: REDC}); badge('no colour. no smell.', 540, 390, 60, a + 0.5, t); });
  fx(tYou5 + 0.7, 'cough', 0.6);
  shot('pipein', tSo5, (t, a) => { cut(sc('pipein'), 3); K.G.flue.position.y = 8 * (1 - ease(t, a + 1.2, 1.0)); K.set({hot: 3.6, ft: t}); WHOLE(prog(t, a, 3)); end(sc('pipein')); badge('A PIPE UP THE MIDDLE', 540, 300, 76, a + 0.2, t); });
  fx(tSo5 + 1.3, 'slide', 0.7); fx(tSo5 + 2.2, 'pipe', 0.7);
  shot('exhaust', tIt5, (t, a) => { cut(sc('exhaust'), 3, {y: 1.6}); K.set({hot: 3.6, ft: t}); smoke(sc('exhaust'), FLUEP, t, 8, 0x8d94a6, 1.1); camC(0, 5.2, 19, prog(t, a, 1.4)); end(sc('exhaust')); flow(px(0.75, TOP + 1.6), px(0.75, TOP + 3.2), GREEN, t); badge('EXHAUST GOES OUT', 540, 300, 80, a + 0.1, t, {color: GREEN}); });
  fx(tIt5 + 0.2, 'whoosh', 0.5);
  shot('heats', tHeats, (t, a) => { cut(sc('heats'), 3); K.set({hot: lerp(3.6, 2.4, ease(t, a, 1.6)), ft: t}); smoke(sc('heats'), FLUEP, t, 8, 0x8d94a6, 0.9); camC(0, 3.7, 10.5, prog(t, a, 1.7)); end(sc('heats')); for (const [y, s] of [[3.0, 1], [4.0, -1], [4.9, 1]]) { flow(px(0.3 * s, y), px(1.0 * s, y), ORC, t + y, 12); } badge('FREE HEAT', 540, 300, 100, a + 0.15, t, {color: ORC}); });
  shot('flue', tThat5, (t, a) => { hero(rm, 3, {x: 0.3}); Hr.flame(1, t); camH(prog(t, a, 1), 4.6, 22, 0); end(rm); label('THE FLUE', a + 0.1, t, 300, Hr.flue, [0, 1.2, 0], 84); });
  fx(tThat5 + 0.1, 'ding', 0.7);

  /* ================= 6 rust and glass ================= */
  const tSo6 = L(6, 'so') - 0.1, tAnd6 = L(6, 'and', 2) - 0.1;
  shot('rust', L(6) - 0.05, (t, a) => { cut(sc('rust'), 3); K.set({hot: 3.6, flame: 0, rust: 1.5 * ease(t, a + 0.3, 1.8)}); camC(0.9, 3.4, 10, prog(t, a, 2.6)); end(sc('rust')); badge('RUST', 540, 300, 150, a + 1.7, t, {color: '#ff9a5a'}); label('bare steel', a + 0.5, t, 480, K.A.wall, [0.1, 0.9, 0], 60); });
  fx(L(6) + 0.5, 'crunch', 0.5); fx(L(6) + 1.3, 'crunch', 0.5);
  shot('glass', tSo6, (t, a) => { const on = t > a + 0.5; cut(sc('glass'), on ? 4 : 3); K.set({hot: 3.6, flame: 0, rust: on ? 0 : 1.5}); WHOLE(prog(t, a, 2)); end(sc('glass')); if (on) { ctx.save(); ctx.globalAlpha = clamp(1 - (t - a - 0.5) * 2.5); ctx.fillStyle = '#eaffff'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); } badge('A GLASS LINING', 540, 300, 92, a + 0.6, t, {color: '#8ff4ff'}); });
  fx(tSo6 + 0.5, 'sparkle', 0.7);
  shot('spots', tAnd6, (t, a) => { cut(sc('spots'), 4); K.set({hot: 3.6, flame: 0, rust: 0.75 * ease(t, a + 0.4, 1.2)}); camC(-0.75, 3.3, 9.5, prog(t, a, 2.8), -0.6); end(sc('spots'));
    for (const y of [2.3, 4.4]) { const p = px(X0, y), q = clamp(spring(t, a + 0.9, 2.4, 8), 0, 1.2); if (p) { ctx.save(); ctx.strokeStyle = INKS; ctx.lineWidth = 20; ctx.beginPath(); ctx.arc(p[0], p[1], 88 * q, 0, 7); ctx.stroke(); ctx.strokeStyle = YEL; ctx.lineWidth = 9; ctx.beginPath(); ctx.arc(p[0], p[1], 88 * q, 0, 7); ctx.stroke(); ctx.restore(); } }
    badge('TINY BARE SPOTS', 540, 300, 86, a + 0.3, t, {color: REDC}); });

  /* ================= 7 the question ================= */
  shot('question', L(7) - 0.05, (t, a) => { hero(rm, 3, {x: 1.0}); Hr.flame(0, t); who(C, rm, -2.2, 1.4, 0.6); C.arms(0.15, 2.5, 0, 2.2); C.head.mood(-0.2); C.head.g.rotation.z = 0.15; C.head.gaze(0.5, 0.4); camH(prog(t, a, 2.8), 3.0, 21, -0.3); end(rm); badge('HOW DO YOU', 540, 270, 84, a + 0.1, t); badge('STOP THE RUST?', 540, 380, 96, a + 0.5, t, {color: YEL}); });
  fx(L(7) + 0.1, 'whoosh', 0.4);

  /* ================= 8 the sacrifice ================= */
  const tNot = L(8, 'not') - 0.1, tRod = L(8, 'a') - 0.1, tHang = L(8, 'you', 2) - 0.1, tCorr = L(8, 'and') - 0.1, tThat8 = L(8, "that's") - 0.05, tReal = L(8, "that's", 2) - 0.05;
  shot('else', L(8) - 0.05, (t, a) => { cut(sc('else'), 4); K.set({hot: 3.6, flame: 0, rust: 0.75}); WHOLE(prog(t, a, 2.2)); end(sc('else')); badge('LET SOMETHING ELSE', 540, 270, 80, a + 0.1, t); badge('GET EATEN FIRST', 540, 380, 92, a + 0.8, t, {color: YEL}); });
  shot('nottank', tNot, (t, a) => { hero(rm, 3, {x: 0}); Hr.flame(0, t); camH(prog(t, a, 1), 3.2, 19, 0); end(rm); O.mark(false, 540, 800, 150, clamp(spring(t, a + 0.15, 2.4, 8), 0, 1.2)); badge('NOT THE TANK', 540, 300, 100, a + 0.05, t, {color: REDC}); });
  fx(tNot + 0.15, 'buzz', 0.6);
  shot('rod', tRod, (t, a) => { const s = sc('rod'), q = clamp(spring(t, a + 0.05, 2.6, 6), 0, 1.3); at(rd, s, 0, 5.0, 0, 1.25 * q); rd.rotation.y = (t - a) * 2.5; rd.rotation.z = 0.25; st.sunAt(s, 0, 3, 0); st.move({p: [0.6, 3.6, 12], q: [0, 3.0, 0], fov: 30}, {p: [0.3, 3.4, 11], q: [0, 3.0, 0]}, prog(t, a, 1)); end(s); badge('A ROD!', 540, 300, 150, a + 0.1, t, {color: GREEN}); });
  fx(tRod + 0.05, 'pop', 0.8); fx(tRod + 0.15, 'ding', 0.6);
  shot('hang', tHang, (t, a) => { cut(sc('hang'), 5); K.G.an.position.y = 4.6 * (1 - ease(t, a + 0.2, 1.1)); K.set({hot: 3.6, flame: 0, rust: 0.75}); camC(0.4, 4.4, 15, prog(t, a, 1.9)); end(sc('hang')); badge('MAGNESIUM', 540, 300, 100, a + 0.7, t); });
  fx(tHang + 0.3, 'slide', 0.6); fx(tHang + 1.3, 'pipe', 0.5);
  shot('eaten', tCorr, (t, a) => { cut(sc('eaten'), 5); const k = ease(t, a + 0.2, 1.8); K.set({hot: 3.6, flame: 0, rust: 0.75 * (1 - k), anode: 1 - 0.42 * k}); camC(0.3, 4.0, 10.5, prog(t, a, 2.2)); end(sc('eaten')); flow(px(X1 - 0.1, 3.1), px(0.85, 3.5), REDC, t, 11); flow(px(X0 + 0.2, 4.4), px(0.4, 4.4), REDC, t + 1, 11); badge('IT GETS EATEN', 540, 300, 90, a + 0.2, t, {color: GREEN}); badge('the tank does not', 540, 410, 60, a + 1.0, t); });
  fx(tCorr + 0.4, 'crunch', 0.6); fx(tCorr + 1.0, 'crunch', 0.6); fx(tCorr + 1.6, 'crunch', 0.6);
  shot('anode', tThat8, (t, a) => { cut(sc('anode'), 5); K.set({hot: 3.6, flame: 0, anode: 0.58}); camC(0.4, 4.3, 13, prog(t, a, 2)); end(sc('anode')); label('SACRIFICIAL ANODE', a + 0.1, t, 300, K.A.anode, [0, 0, 0], 70); });
  fx(tThat8 + 0.1, 'ding', 0.7);
  shot('realname', tReal, (t, a) => { at(rd, rm, 0.9, 4.6, 0.6, 1.1); rd.rotation.z = 0.12 * Math.sin(t * 3); who(D, rm, -0.9, 0.8, 0.5); D.arms(0.15, 2.2, 0, 1.4); D.head.mood(1, 0.4); D.head.g.rotation.x = 0.12 * Math.sin(t * 9); at(cb, rm, -0.42, 1.25, 1.15, 1); st.sunAt(rm, 0, 0, 0); st.move({p: [0.6, 3.2, 11], q: [0, 2.5, 0.6], fov: 32}, {p: [0.3, 3.0, 10], q: [0, 2.5, 0.6]}, prog(t, a, 1.2)); end(rm); badge('REAL NAME.', 540, 300, 104, a + 0.15, t, {color: YEL}); });

  /* ================= 9 rocket ================= */
  const tSuper = L(9, 'water') - 0.15, tTank9 = L(9, 'and', 2) - 0.1, tLaunch = L(9, 'launch');
  shot('stuck', L(9) - 0.05, (t, a) => { cut(sc('stuck'), 5); K.set({hot: Y0, flame: 1.7, anode: 0.6, ft: t}); camC(0.7, 1.5, 11, prog(t, a, 3)); end(sc('stuck')); badge('BURNER STUCK ON', 540, 280, 84, a + 0.2, t, {color: REDC}); mark(false, st.px(K.A.ctl), 56, t, a + 1.7); badge('controls fail', 540, 390, 62, a + 1.8, t); });
  hum.push({name: 'flamehum', a: L(9), b: tTank9, gain: 0.7}); fx(L(9) + 1.7, 'buzz', 0.7);
  shot('super', tSuper, (t, a) => { cut(sc('super'), 5); const k = ease(t, a, 1.3); K.set({hot: Y0, flame: 1.7, anode: 0.6, ft: t}); K.root.scale.x = 1 + 0.07 * k + 0.02 * Math.sin(t * 34) * k; K.root.position.x = 0.05 * Math.sin(t * 47) * k; bubbles(sc('super'), t * 2.2, 12, X0 + 0.2, X1 - 0.2, Y0 + 0.1, Y1 - 0.1, 0.7); WHOLE(prog(t, a, 1.4)); end(sc('super')); thermo(900, 800, 320, 0.55 + 0.45 * k, Math.round(lerp(150, 300, k)) + '°', '#ff4b4b', 1.05); badge('SUPERHEATED', 540, 300, 96, a + 0.15, t, {color: REDC}); });
  hum.push({name: 'boilhum', a: tSuper, b: tTank9 + 0.6, gain: 0.9});
  shot('rocket', tTank9, (t, a) => { const u = Math.max(0, t - tLaunch), y = 1.6 + 28 * u * u; hero(sky, 5, {y, k: 0.55, ry: 0.3}); Hr.root.rotation.z = 0.18 * Math.sin(u * 5) * clamp(u * 2); Hr.flame(0, t); const o = clamp(u * 5);
    HS.userData.roofL.rotation.z = 0.9 * o; HS.userData.roofR.rotation.z = -0.9 * o; HS.userData.roofL.position.x = -1.2 * o; HS.userData.roofR.position.x = 1.2 * o; if (u <= 0) HS.position.x = 0.06 * Math.sin(t * 50); else HS.position.x = 0;
    if (u > 0) for (let i = 0; i < 12; i++) { const w = i / 12; dot(i, sky, V(0.5 * Math.sin(i * 2.3), lerp(5, y, w) - 0.4, 0.5 * Math.cos(i * 1.7)), 2.6 * (1 - w * 0.6), 0xffffff); }
    const cy = Math.min(13, 4 + y * 0.45); st.move({p: [3, 5, 30], q: [0, 4.5, 0], fov: 34}, {p: [3, 6, 31], q: [0, cy, 0]}, clamp(u * 1.4)); st.sunAt(sky, 0, 4, 0); end(sky); if (u > 0.15) badge('LIKE A ROCKET', 540, 300, 100, tLaunch + 0.2, t, {color: REDC}); });
  fx(tLaunch - 0.02, 'crash', 0.9); fx(tLaunch, 'rocket', 0.9);

  /* ================= 10 relief valve ================= */
  const tOpens = L(10, 'opens') - 0.1, tOr = L(10, 'or') - 0.1, tThat10 = L(10, "that's") - 0.05, tNever = L(10, 'never') - 0.25;
  shot('valve', L(10) - 0.05, (t, a) => { hero(rm, 6, {ry: -0.5}); Hr.flame(1, t); Hr.tp.scale.setScalar(1); const q = clamp(spring(t, a + 0.25, 2.6, 7), 0, 1.2); Hr.tp.position.x = 3 * (1 - clamp(q)); st.move({p: [3.2, 5.6, 12], q: [1.0, 4.8, 0.4], fov: 32}, {p: [2.8, 5.4, 10.8], q: [1.0, 4.8, 0.4]}, prog(t, a, 1.3)); end(rm); badge('ADD A VALVE', 540, 300, 100, a + 0.1, t, {color: GREEN}); });
  fx(L(10) + 0.3, 'pop', 0.7);
  shot('psi', tOpens, (t, a) => { cut(sc('psi'), 6); K.set({hot: Y0, flame: 1.3, anode: 0.6, ft: t}); camC(1.2, 5.2, 11, prog(t, a, 2)); end(sc('psi')); gauge(330, 800, 170, ease(t, a + 0.1, 1.0) * 0.78, '150 PSI', clamp(spring(t, a + 0.05, 2.4, 8), 0, 1.05)); });
  shot('210', tOr, (t, a) => { cut(sc('210'), 6); K.set({hot: Y0, flame: 1.3, anode: 0.6, ft: t}); camC(1.3, 4.6, 12.5, prog(t, a, 1.9), -0.5); end(sc('210')); thermo(260, 820, 300, ease(t, a + 0.1, 0.9) * 0.9, '210°F', '#ff4b4b', clamp(spring(t, a + 0.05, 2.4, 8), 0, 1.05)); badge('OR', 260, 300, 110, a + 0.05, t, {color: YEL}); });
  shot('relief', tThat10, (t, a) => { cut(sc('relief'), 6, {y: 3.0}); const o = ease(t, a + 0.3, 0.4); K.set({hot: Y0, flame: 0, anode: 0.6, tp: o}); if (o > 0.5) for (let i = 0; i < 6; i++) { const u = (t * 1.6 + i / 6) % 1; dot(i, sc('relief'), K.at(2.1 + (i % 2 ? 1 : -1) * u * 0.8, 0.05 + 0.25 * Math.sin(u * PI), 0.3), 0.7 * (1 - u), COLD); }
    camC(0.9, 3.0, 20, prog(t, a, 2.5)); end(sc('relief')); label('T&P RELIEF VALVE', a + 0.1, t, 300, K.A.tp, [0, 0, 0], 70); if (o > 0.5) flow(px(2.75, 3.6), px(2.75, 1.6), BLUEC, t); });
  fx(tThat10 + 0.35, 'hiss', 0.8); fx(tThat10 + 0.1, 'ding', 0.5);
  shot('plug', tNever, (t, a) => { cut(sc('plug'), 6, {y: 3.2}); K.set({hot: Y0, flame: 0, anode: 0.6, plug: true}); camC(1.9, 1.0, 9, prog(t, a, 2), -0.4); end(sc('plug')); mark(false, px(2.1, 0.7), 80, t, a + 0.5); badge('NEVER PLUG IT', 540, 300, 96, a + 0.2, t, {color: REDC}); });
  fx(tNever + 0.5, 'buzz', 0.7);

  /* ================= 11 sediment and the drain valve ================= */
  const tPop = L(11, 'that') - 0.1, tSo11 = L(11, 'so') - 0.1, tFlush = L(11, 'flush') - 0.3, tThat11 = L(11, "that's") - 0.05;
  shot('minerals', L(11) - 0.05, (t, a) => { cut(sc('minerals'), 6, {y: 3.4}); const k = ease(t, a + 0.3, 2.4); K.set({hot: 3.0, flame: 1, anode: 0.6, sed: 0.34 * k, ft: t}); for (let i = 0; i < 12; i++) { const u = (t * 0.45 + i / 12) % 1; dot(i, sc('minerals'), K.at(lerp(X0 + 0.2, X1 - 0.2, (i * 0.61) % 1), lerp(3.6, Y0 + 0.2, u), 0.2), 0.42, 0xe6d2a4); }
    camC(0, 2.2, 10, prog(t, a, 3)); end(sc('minerals')); badge('MINERALS SETTLE', 540, 300, 84, a + 0.2, t); });
  fx(L(11) + 0.6, 'grit', 0.6); hum.push({name: 'flamehum', a: L(11), b: tSo11, gain: 0.4});
  shot('popping', tPop, (t, a) => { cut(sc('popping'), 6, {y: 3.6}); K.set({hot: 3.0, flame: 1.2, anode: 0.6, sed: 0.34 + 0.02 * Math.sin(t * 30), ft: t}); for (let i = 0; i < 6; i++) { const u = (t * 1.5 + i * 0.37) % 1; dot(i, sc('popping'), K.at(lerp(-0.9, 0.9, (i * 0.37) % 1), Y0 + 0.4 + u * 0.9, 0.25), 0.9 * Math.sin(u * PI), 0xffffff); }
    camC(0, 1.6, 7.6, prog(t, a, 3)); end(sc('popping')); const b = Math.floor((t - a) * 3.3); badge('POP!', b % 2 ? 300 : 760, b % 2 ? 330 : 280, 120, a + b / 3.3, t, {color: YEL, rot: b % 2 ? -0.12 : 0.12}); label('water boiling under it', a + 1.2, t, 520, K.A.bottom, [0, 0, 0], 54); });
  for (let i = 0; i < 9; i++) fx(tPop + 0.1 + i * 0.3, 'bubblepop', 0.7);
  shot('faucet', tSo11, (t, a) => { hero(rm, 7, {ry: 0.2}); Hr.flame(0, t); Hr.dv.scale.setScalar(clamp(spring(t, a + 0.3, 2.6, 7), 0, 1.25)); st.move({p: [-0.4, 2.3, 10.5], q: [-0.5, 1.5, 1], fov: 32}, {p: [-0.5, 2.0, 9.2], q: [-0.5, 1.5, 1]}, prog(t, a, 1.6)); end(rm); badge('A FAUCET', 540, 280, 100, a + 0.1, t); badge('at the bottom', 540, 390, 64, a + 0.5, t, {color: YEL}); });
  fx(tSo11 + 0.3, 'pop', 0.7);
  shot('flushout', tFlush, (t, a) => { const s = sc('flushout'); cut(s, 7, {y: 3.4}); const k = ease(t, a + 0.25, 0.3); K.set({hot: 3.0, flame: 0, anode: 0.6, sed: 0.34 * (1 - ease(t, a + 0.4, 1.0)), drain: k}); const b = K.at(-1.94, -1.55, 0.25); at(bk, s, b.x, 2.05, b.z, 1.0); bk.userData.water.visible = k > 0.5; if (k > 0.5) for (let i = 0; i < 5; i++) { const u = (t * 1.8 + i / 5) % 1; dot(i, s, K.at(-1.94 + 0.05 * Math.sin(i * 3), 1.1 - u * 1.4, 0.3), 0.45, 0xe6d2a4); }
    camC(-1.2, 0.9, 10.5, prog(t, a, 1.2), -0.5); end(s); badge('FLUSH IT OUT', 540, 300, 96, a + 0.2, t, {color: GREEN}); });
  fx(tFlush + 0.25, 'squeak', 0.5); fx(tFlush + 0.4, 'spray', 0.7);
  shot('drainvalve', tThat11, (t, a) => { cut(sc('drainvalve'), 7, {y: 3.4}); K.set({hot: 3.0, flame: 0, anode: 0.6}); camC(-1.3, 1.7, 8.6, prog(t, a, 1.3), -0.5); end(sc('drainvalve')); label('THE DRAIN VALVE', a + 0.1, t, 300, K.A.dv, [0, 0, 0], 74); });
  fx(tThat11 + 0.1, 'ding', 0.7);

  /* ================= 12 recap ================= */
  const tA2 = L(12, 'a', 2) - 0.1, tA3 = L(12, 'a', 3) - 0.1, tJob = L(12, "that's") - 0.05;
  shot('recap1', L(12) - 0.05, (t, a) => { cut(sc('recap1'), 7); K.set({hot: 3.2, flame: 1, anode: 0.6, dipflow: true, ft: t}); camC(-0.4, 3.6, 15, prog(t, a, 2.2)); end(sc('recap1')); flow(px(-0.85, 5.4), px(-0.85, 3.2), BLUEC, t); label('A TUBE THAT SENDS COLD DOWN', a + 0.1, t, 300, K.A.dip, [0, 0.9, 0], 54); });
  shot('recap2', tA2, (t, a) => { hero(rm, 7, {ry: -0.5}); Hr.flame(1, t); st.move({p: [3.6, 5.2, 13.5], q: [0.9, 4.2, 0.4], fov: 32}, {p: [3.2, 5.0, 12.4], q: [0.9, 4.2, 0.4]}, prog(t, a, 1.6)); end(rm); label('A VALVE THAT SAVES YOUR ROOF', a + 0.1, t, 300, Hr.tp, [1.76, 5.5, 0.3], 54); });
  shot('recap3', tA3, (t, a) => { cut(sc('recap3'), 7); K.set({hot: 3.2, flame: 0, anode: 0.6 - 0.2 * ease(t, a, 2.4)}); camC(0.5, 4.3, 10, prog(t, a, 2.7)); end(sc('recap3')); label('A ROD THAT GETS EATEN', a + 0.1, t, 300, K.A.anode, [0, 0.4, 0], 60); });
  fx(tA3 + 0.8, 'crunch', 0.6); fx(tA3 + 1.5, 'crunch', 0.6);
  shot('job', tJob, (t, a) => { at(rd, rm, 1.0, 4.4, 0.6, 1.1); who(D, rm, -0.9, 0.8, 0.6); D.arms(0.15, 2.9, 0, 0.3); D.head.mood(1, 0.6); st.sunAt(rm, 0, 0, 0); st.move({p: [0.6, 3.2, 11.5], q: [0, 2.5, 0.6], fov: 32}, {p: [0.3, 3.0, 10.5], q: [0, 2.5, 0.6]}, prog(t, a, 1.6)); end(rm); badge("THAT'S A REAL JOB", 540, 300, 88, a + 0.1, t, {color: GREEN}); });
  fx(tJob + 0.15, 'ding', 0.7);

  /* ================= 13 when the rod is gone ================= */
  const tThe13 = L(13, 'the') - 0.1, tSo13 = L(13, 'so') - 0.1;
  shot('gone', L(13) - 0.05, (t, a) => { cut(sc('gone'), 7); K.set({hot: 3.2, flame: 0, anode: lerp(0.4, 0.02, ease(t, a, 0.9))}); camC(0.5, 4.3, 11, prog(t, a, 1.2)); end(sc('gone')); badge('ROD GONE', 540, 300, 110, a + 0.45, t, {color: REDC}); });
  fx(L(13) + 0.3, 'crunch', 0.6);
  shot('next', tThe13, (t, a) => { cut(sc('next'), 7); K.set({hot: 3.2, flame: 0, anode: 0.02, rust: 1.7 * ease(t, a + 0.1, 1.1)}); camC(-0.7, 3.4, 10.5, prog(t, a, 1.5), -0.6); end(sc('next')); badge('THE STEEL IS NEXT', 540, 300, 80, a + 0.2, t, {color: '#ff9a5a'}); });
  fx(tThe13 + 0.4, 'crunch', 0.5);
  shot('check', tSo13, (t, a) => { hero(rm, 7, {x: 0.6, ry: 0.3}); Hr.flame(1, t); const up = ease(t, a + 0.3, 1.0); at(rd, rm, 0.6 + 0.55 * Math.cos(0.3) + 0.75 * Math.sin(0.3), TOP + 0.3 + 3.0 * up, 0.75 * Math.cos(0.3) - 0.55 * Math.sin(0.3), 0.9); camH(prog(t, a, 1.7), 5.6, 19, 0.4); end(rm); badge('CHECK IT', 540, 280, 110, a + 0.1, t, {color: GREEN}); badge('every few years', 540, 395, 64, a + 0.5, t); });
  fx(tSo13 + 0.3, 'ratchet', 0.6);

  /* ================= 14 no pump ================= */
  const tCold14 = L(14, 'cold') - 0.1;
  shot('nopump', L(14) - 0.05, (t, a) => { hero(rm, 7, {x: 0}); Hr.flame(1, t); camH(prog(t, a, 1.2), 3.4, 21, 0); end(rm); O.mark(false, 540, 520, 80, clamp(spring(t, a + 0.3, 2.4, 8), 0, 1.2)); badge('NO PUMP', 540, 300, 130, a + 0.1, t); });
  fx(L(14) + 0.3, 'buzz', 0.5);
  shot('pressure', tCold14, (t, a) => { cut(sc('pressure'), 7); K.set({hot: 3.2, flame: 1, anode: 0.6, dipflow: true, ft: t}); WHOLE(prog(t, a, 2.8)); end(sc('pressure')); flow(px(-0.85, TOP + 2.1), px(-0.85, TOP + 0.9), BLUEC, t); flow(px(-0.85, 5.4), px(-0.85, 3.4), BLUEC, t); flow(px(0.85, TOP + 0.9), px(0.85, TOP + 2.1), ORC, t); badge('COLD PUSHES IN', 320, 250, 56, a + 0.1, t, {color: BLUEC}); badge('HOT COMES OUT', 760, 250, 56, a + 1.3, t, {color: ORC}); });
  hum.push({name: 'showerhum', a: tCold14, b: L(15), gain: 0.4});

  /* ================= 15 loop ================= */
  shot('loop', L(15) - 0.05, (t, a) => { const n = Math.max(0, 7 - Math.floor((t - a) / 0.16)); hero(rm, n === 4 ? 3 : n); Hr.flame(n > 0 ? 1 : 0, t); camH(1 - smooth(prog(t, a, duration - a)), 3.2, 21); end(rm); });
  for (let i = 0; i < 6; i++) fx(L(15) + 0.1 + i * 0.16, 'pop', 0.45);
  return film.done();
};
