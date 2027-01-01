// "If you build a garage door, don't forget the spring": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, mesh, group, box, ball, cyl} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {studio} from '../2027-01-01-build-a-toilet/sets.js';
import {makeDoor, P, DW, DH, SH, TRAVEL, SHAFT_Y, SHAFT_Z, RAIL_Y, MOTOR} from './door.js';
import {yard, car, bike} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, GREEN = '#7dff9a', YEL = '#ffd23f', REDC = '#ff6b6b', INKS = '#1b1830';
  const G = st.scene('#7ec8f5', '#d8f2ff', {area: 16}); yard(G);
  const cols = [['#2a9d9a', '#1f7f86'], ['#3b4a8c', '#2a356b'], ['#ffd76a', '#f2b93a'], ['#7ad0e6', '#4aa7c9'], ['#f08db4', '#d96a98'], ['#6a5acd', '#4b3fa6'], ['#57c08a', '#3a9d6c'], ['#f6a24a', '#e2832f'], ['#ef7b6c', '#d65a4f'], ['#38b0c9', '#2590aa'], ['#b6e06a', '#8fc24a'], ['#44506e', '#2f3850'],
    ['#7a5fb0', '#5a4390'], ['#4ab8a8', '#2f9888'], ['#e86aa0', '#c94f86'], ['#ffb85a', '#f09a3a'], ['#6aa8f0', '#4886d6'], ['#b05a7a', '#8c4160'], ['#8fe0c0', '#5cc09c'], ['#ff9f6b', '#f07f4a'], ['#8a6fe0', '#6a52c4']];
  const SS = {}; const sc = (name) => { if (!SS[name]) { const c = cols[Object.keys(SS).length % cols.length]; SS[name] = studio(st, c[0], c[1], {area: 16}); } return SS[name]; };
  const M = makeDoor(G), C = makeCamper(G, {hat: 0xe2574c, coat: 0x3f8fe0}), D = makeCamper(G, {hat: 0xf4f1ea, coat: 0xf6a24a});
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const cr = keep(car(G)), bk = keep(bike(G)), mot = keep(group(G)); mesh(box(1.5, 0.7, 1.1, 0.1), MOTOR, {parent: mot}); mesh(box(0.7, 0.14, 0.5, 0.05), 0xfff3b0, {parent: mot, p: [0, -0.4, 0], line: 2, glow: 0.8});
  const at = (o, scene, x, y, z, s = 1) => { if (o.parent !== scene) scene.add(o); o.visible = true; o.position.set(x, y, z); o.scale.setScalar(s); return o; };
  const who = (c, scene, x, z = 0, ry = 0, s = 1.5) => { if (c.root.parent !== scene) scene.add(c.root); c.root.visible = true; c.root.position.set(x, 0, z); c.root.rotation.set(0, ry, 0); c.root.scale.setScalar(s); };
  /** the door with parts n on a scene */
  const door = (scene, n, o = {}) => { if (M.root.parent !== scene) scene.add(M.root); M.root.visible = true; M.parts(n); M.set(o); st.sunAt(scene, 0, 3, 2); };
  const cam = (p, q, k, fov = 32, push = 0.07) => st.move({p, q, fov}, {p: [lerp(p[0], q[0], push), lerp(p[1], q[1], push), lerp(p[2], q[2], push)], q}, k);
  const OUT = (k, y = 3.6) => cam([2.5, 4.2, -25], [0, y, 0], k, 34);
  const IN = (k, y = 3.9) => cam([2.2, 4.4, 26], [0, y, 1.5], k, 34);
  const SIDE = (k) => cam([24, 4.6, 3.2], [0, 3.7, 3.0], k, 30);
  const SPR = (k, x = 0.9) => cam([x + 1.6, 6.9, 7.2], [x, SHAFT_Y - 0.1, 0.4], k, 30);

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => {
    ex.forEach((x) => (x.visible = false)); M.root.visible = false; cr.rotation.set(0, 0, 0); bk.rotation.set(0, 0, 0);
    for (const c of [C, D]) { c.root.visible = false; c.root.rotation.set(0, 0, 0); c.root.scale.setScalar(1.5); c.body.rotation.set(0, 0, 0); c.body.position.set(0, 0, 0); c.stand(); c.arms(0.15, 0.15); c.head.mood(0.4); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, 0, 0); c.head.chill(0); }
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (s) => { st.draw(s); st.vignette(); };
  const arr = (a, b, col, w = 16) => { if (!a || !b) return; const g = Math.atan2(b[1] - a[1], b[0] - a[0]), cx = Math.cos(g), sy = Math.sin(g); ctx.save(); ctx.lineCap = ctx.lineJoin = 'round';
    for (const [e, c] of [[7, INKS], [0, col]]) { ctx.strokeStyle = ctx.fillStyle = c; ctx.lineWidth = w + e * 2; ctx.beginPath(); ctx.moveTo(a[0], a[1]); ctx.lineTo(b[0] - cx * w * 2, b[1] - sy * w * 2); ctx.stroke();
      const h = w * 2.6 + e; ctx.lineWidth = e * 2 || 1; ctx.beginPath(); ctx.moveTo(b[0] + cx * e, b[1] + sy * e); ctx.lineTo(b[0] - cx * h * 1.3 - sy * h * 0.75, b[1] - sy * h * 1.3 + cx * h * 0.75); ctx.lineTo(b[0] - cx * h * 1.3 + sy * h * 0.75, b[1] - sy * h * 1.3 - cx * h * 0.75); ctx.closePath(); ctx.fill(); if (e) ctx.stroke(); }
    ctx.restore(); };
  const flow = (a, b, col, t, w = 14) => { if (!a || !b) return; const dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1, o = 16 * Math.sin(t * 7); arr([a[0] + (dx / l) * o, a[1] + (dy / l) * o], [b[0] + (dx / l) * o, b[1] + (dy / l) * o], col, w); };
  const px = (x, y, z) => st.px(M.root.localToWorld(new THREE.Vector3(x, y, z)));
  const mark = (ok, p, r, t, a) => { if (p) O.mark(ok, p[0], p[1], r, clamp(spring(t, a, 2.4, 8), 0, 1.2)); };
  /** a scale weight with a number on it */
  const weight = (x, y, s, txt, k = 1) => { if (k <= 0.01) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); ctx.lineJoin = 'round'; ctx.strokeStyle = INKS; ctx.lineWidth = 16; ctx.fillStyle = '#55607a';
    ctx.beginPath(); ctx.arc(0, -108, 34, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-90, -80); ctx.lineTo(90, -80); ctx.lineTo(140, 90); ctx.lineTo(-140, 90); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.restore(); O.text(txt, x, y + 8 * s * k, 78 * s * k, {color: '#fff'}); };
  /** horizontal meter f 0..1 with a caption */
  const meter = (x, y, f, txt, col) => { ctx.save(); ctx.fillStyle = INKS; ctx.beginPath(); ctx.roundRect(x - 268, y - 34, 536, 68, 34); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.roundRect(x - 256, y - 22, 512, 44, 22); ctx.fill(); ctx.fillStyle = col; ctx.beginPath(); ctx.roundRect(x - 256, y - 22, Math.max(44, 512 * clamp(f)), 44, 22); ctx.fill(); ctx.restore(); O.text(txt, x, y - 84, 60, {color: col}); };
  const dim = (k) => { ctx.save(); ctx.fillStyle = `rgba(8,12,40,${k})`; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); };
  const flash = (k) => { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, 1080, 1920); ctx.restore(); };
  const lifter = (c, x, z, up, ry = PI) => { who(c, c.root.parent || G, x, z, ry); c.arms(2.6 - 0.2 * up, 2.6 - 0.2 * up); };

  /* ================= 0 hook ================= */
  const tLift = L(0, 'lift') - 0.15, tHave = L(0, 'have') - 0.1;
  shot('hook', 0, (t) => { const d = drop(t, 0.35, 0.45); door(G, 0, {lift: d * 8}); OUT(smooth(prog(t, 0, tLift))); end(G); O.text('IF YOU BUILD A', 540, 230, 76); O.text('GARAGE DOOR', 540, 350, 116, {color: YEL, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the spring", 540, 470, 62, 0.5, t, {color: GREEN}); });
  fx(0.1, 'pop', 0.5); fx(0.8, 'thud', 0.9);
  shot('lift', tLift, (t, a) => { const u = ease(t, a + 0.15, 0.7); door(G, 0, {lift: 4.7 * u}); who(C, G, 0, -1.2, 0); C.arms(2.9, 2.9); C.body.position.y = 0.25 * u; cam([3.5, 3.4, -22], [0, 4.4, 0], prog(t, a, 1.2), 36); end(G); badge('LIFT IT UP', 540, 300, 104, a + 0.1, t); });
  fx(tLift + 0.2, 'slideup', 0.7);
  shot('have', tHave, (t, a) => { door(G, 0, {lift: 4.7}); who(C, G, 1.2, -3.2, PI); C.arms(2.6, 2.6); C.head.mood(1, 0.5); C.body.position.y = 0.12 * Math.abs(Math.sin((t - a) * 7)); cam([3, 3.6, -24], [0, 4.2, 0], prog(t, a, 1.5), 36); end(G); badge('A GARAGE DOOR!', 540, 300, 96, a + 0.1, t, {color: GREEN}); });
  fx(tHave + 0.15, 'ding', 0.6);

  /* ================= 1 swing, sections, hinges ================= */
  const tSo1 = L(1, 'so') - 0.1, tJoin = L(1, 'and') - 0.1, tNow = L(1, 'now') - 0.1;
  shot('swing', L(1) - 0.05, (t, a) => { const u = ease(t, a + 0.5, 0.8), hit = clamp((u - 0.25) * 3); door(G, 0, {swing: u}); at(cr, G, 0, 0, -3.4 - 2.0 * smooth(hit), 1); cr.rotation.x = 0.1 * Math.sin(hit * PI); cam([-22, 4.5, -3.5], [0, 3.4, -2.2], prog(t, a, 2.4), 30); end(G); badge('IT SWINGS OUT', 540, 300, 96, a + 0.1, t, {color: REDC}); mark(false, st.px(cr, [0, 1.6, 2.2]), 70, t, a + 0.95); });
  fx(L(1) + 0.5, 'whoosh', 0.6); fx(L(1) + 0.9, 'bonk', 0.9);
  shot('split', tSo1, (t, a) => { const on = t > a + 0.6, s = sc('split'); door(s, on ? 1 : 0); cam([3, 3.4, 23], [0, 2.9, 0], prog(t, a, 1.8), 30); end(s); flash(on ? 1 - (t - a - 0.6) * 4 : 0); badge('FOUR SECTIONS', 540, 300, 96, a + 0.65, t); if (on) for (let i = 1; i < 4; i++) { const p = px(0, i * SH, 0.3), q = clamp(spring(t, a + 0.7 + i * 0.12, 2.4, 8), 0, 1.1); if (p) { ctx.save(); ctx.strokeStyle = YEL; ctx.lineWidth = 10 * q; ctx.setLineDash([26, 18]); ctx.beginPath(); ctx.moveTo(p[0] - 330, p[1]); ctx.lineTo(p[0] + 330, p[1]); ctx.stroke(); ctx.restore(); } } });
  fx(tSo1 + 0.6, 'saw', 0.7);
  shot('hinges', tJoin, (t, a) => { const s = sc('hinges'); door(s, 1); M.secs.forEach((x) => x.hinges.scale.setScalar(clamp(spring(t, a + 0.3, 2.6, 7), 0, 1.3))); cam([2.6, 2.2, 7.5], [0.6, 1.5, 0.2], prog(t, a, 1.6), 30); end(s); label('HINGES', a + 0.5, t, 300, M.A.hinge, [0, 0, 0], 84); });
  fx(tJoin + 0.3, 'click', 0.8); fx(tJoin + 0.5, 'click', 0.8);
  shot('bend', tNow, (t, a) => { const s = sc('bend'); door(s, 1, {flop: 0.55 * ease(t, a + 0.2, 0.9) + 0.06 * Math.sin(t * 5)}); cam([22, 3.6, 2], [0, 2.6, 1.2], prog(t, a, 1.5), 30); end(s); badge('NOW IT BENDS', 540, 300, 100, a + 0.1, t, {color: GREEN}); });
  fx(tNow + 0.3, 'creak', 0.6);

  /* ================= 2 rollers and tracks ================= */
  const tSo2 = L(2, 'so') - 0.1, tRun = L(2, 'and') - 0.1, tCurve = L(2, 'that') - 0.1, tThat2 = L(2, "that's") - 0.05;
  shot('path', L(2) - 0.05, (t, a) => { door(G, 1, {flop: lerp(0.55, 1, ease(t, a, 0.7))}); who(C, G, 2.6, 4.6, PI + 0.4); C.arms(0.15, 2.7, 0, 2.4); C.head.mood(-1, 0.3); C.head.g.rotation.x = 0.25; cam([5, 4, 20], [0.6, 2.2, 1.5], prog(t, a, 2.3), 32); end(G); badge('IT NEEDS A PATH', 540, 300, 92, a + 0.6, t, {color: REDC}); });
  fx(L(2) + 0.35, 'crashdoor', 0.8);
  shot('rollers', tSo2, (t, a) => { const s = sc('rollers'); door(s, 2); M.G.tracks.visible = false; M.secs.forEach((x, i) => x.rollers.scale.setScalar(clamp(spring(t, a + 0.3 + i * 0.12, 2.6, 7), 0, 1.4))); cam([6.2, 3.2, 7], [2.7, 2.6, 0.2], prog(t, a, 1.7), 30); end(s); badge('ROLLERS', 540, 300, 120, a + 0.3, t); });
  for (let i = 0; i < 4; i++) fx(tSo2 + 0.3 + i * 0.12, 'pop', 0.6);
  shot('tracks', tRun, (t, a) => { const s = sc('tracks'); door(s, 2); M.G.tracks.position.y = 9 * (1 - ease(t, a + 0.1, 0.7)); cam([12, 6.5, 17], [1.2, 3.6, 2.5], prog(t, a, 1.4), 32); end(s); badge('STEEL TRACKS', 540, 300, 100, a + 0.2, t); });
  fx(tRun + 0.2, 'slide', 0.6); fx(tRun + 0.8, 'clank', 0.8);
  shot('curve', tCurve, (t, a) => { const s = sc('curve'), u = ease(t, a + 0.2, 2.2); door(s, 2, {open: u}); SIDE(prog(t, a, 2.6)); end(s); const b = P(4 * SH + u * TRAVEL - 0.3), p = px(DW / 2 + 0.4, b[0], b[1]); if (p && u < 0.95) arr([p[0] - 40, p[1] + 60], [p[0] + (b[0] > 4.9 ? 90 : 10), p[1] - (b[0] > 4.9 ? 0 : 90)], GREEN, 15); badge('UP', 300, 300, 110, a + 0.25, t, {color: GREEN}); badge('AND BACK', 660, 300, 110, a + 0.9, t, {color: GREEN}); });
  hum.push({name: 'rollhum', a: tCurve + 0.2, b: tThat2 - 0.1, gain: 0.8});
  shot('sectional', tThat2, (t, a) => { door(G, 2, {open: 1 - ease(t, a + 0.1, 1.3)}); IN(prog(t, a, 1.6)); end(G); label('A SECTIONAL DOOR', a + 0.1, t, 300, M.secs[2].g, [0, 0, 0.2], 74); });
  fx(tThat2 + 0.1, 'ding', 0.7); hum.push({name: 'rollhum', a: tThat2 + 0.1, b: tThat2 + 1.4, gain: 0.7}); fx(tThat2 + 1.4, 'thud', 0.6);

  /* ================= 3 the weight ================= */
  const tAnd3 = L(3, 'and', 2) - 0.1, tEvery = L(3, 'every') - 0.1;
  shot('weighs', L(3) - 0.05, (t, a) => { const s = sc('weighs'); door(s, 2); cam([3, 3.6, 24], [0, 3.0, 0], prog(t, a, 2.6), 32); end(s); weight(540, 760, 1.5, '150', clamp(spring(t, a + 0.9, 2.4, 7), 0, 1.15)); badge('POUNDS', 540, 1010, 90, a + 1.6, t, {color: YEL}); });
  fx(L(3) + 0.9, 'thud', 1);
  shot('strain', tAnd3, (t, a) => { const j = 0.05 + 0.03 * Math.sin(t * 22); door(G, 2, {open: j}); who(C, G, 0, 1.5, PI); C.arms(2.3, 2.3); C.head.mood(-1, 0.7); C.body.position.y = -0.12 + 0.03 * Math.sin(t * 22); C.body.rotation.x = -0.15; cam([3, 2.4, 13], [0, 1.9, 0.5], prog(t, a, 1.4), 32); end(G); badge('LIFT IT', 540, 300, 120, a + 0.15, t, {color: REDC}); });
  fx(tAnd3 + 0.2, 'grunt', 0.8);
  shot('every', tEvery, (t, a) => { door(G, 2, {open: 0.04}); who(C, G, 1.0, 2.6, PI - 0.5); C.arms(0.5, 0.5); C.head.mood(-1, 0.2); C.body.rotation.x = 0.5; C.body.position.y = 0.05 * Math.sin(t * 8); cam([-2, 2.6, 11], [0.6, 1.8, 2], prog(t, a, 1.2), 32); end(G); ['MON', 'TUE', 'WED', 'THU', 'FRI'].forEach((d, i) => badge(d, 180 + i * 180, 300, 64, a + 0.05 + i * 0.16, t, {color: i % 2 ? YEL : '#fff'})); });
  for (let i = 0; i < 5; i++) fx(tEvery + 0.05 + i * 0.16, 'pop', 0.45);

  /* ================= 4 the question ================= */
  shot('question', L(4) - 0.05, (t, a) => { const s = sc('question'); door(s, 2); who(C, s, 2.4, 3.2, 0.4); C.arms(2.9, 0.15); C.head.mood(-0.2); C.head.g.rotation.z = -0.15; C.head.gaze(-0.4, 0.5); cam([3.5, 3.6, 21], [0.8, 2.8, 1], prog(t, a, 3), 32); end(s); badge('150 POUNDS', 540, 270, 96, a + 0.9, t); badge('WITH ONE HAND?', 540, 385, 92, a + 2.0, t, {color: YEL}); });
  fx(L(4) + 0.1, 'whoosh', 0.4);

  /* ================= 5 the spring ================= */
  const tNot = L(5, 'not') - 0.1, tWith2 = L(5, 'with', 2) - 0.1, tYou5 = L(5, 'you') - 0.1, tWhen = L(5, 'when') - 0.1, tWhen2 = L(5, 'when', 2) - 0.1, tThat5 = L(5, "that's") - 0.05;
  shot('motorq', L(5) - 0.05, (t, a) => { const s = sc('motorq'); at(mot, s, 0, 3.0, 0, 1.25 * clamp(spring(t, a + 0.05, 2.6, 7), 0, 1.2)); mot.rotation.y = 0.5 + 0.2 * Math.sin(t * 2); st.sunAt(s, 0, 2, 0); cam([0.8, 3.8, 13], [0, 3.0, 0], prog(t, a, 1.8), 30); end(s); badge('A MOTOR?', 540, 300, 120, a + 0.1, t); if (t > tNot) { O.mark(false, 540, 900, 150, clamp(spring(t, tNot + 0.05, 2.4, 8), 0, 1.2)); badge('NOT YET', 540, 440, 90, tNot + 0.1, t, {color: REDC}); } });
  fx(L(5) + 0.05, 'pop', 0.6); fx(tNot + 0.1, 'buzz', 0.7);
  shot('aspring', tWith2, (t, a) => { const s = sc('aspring'); door(s, 3); M.G.sp.scale.setScalar(clamp(spring(t, a + 0.1, 2.6, 6), 0.01, 1.25)); M.set({wind: (t - a) * 3}); SPR(prog(t, a, 1.2), 0); end(s); badge('A SPRING!', 540, 300, 140, a + 0.15, t, {color: GREEN}); });
  fx(tWith2 + 0.1, 'boing', 0.9);
  shot('mount', tYou5, (t, a) => { door(G, 3); M.G.sp.position.y = 3.5 * (1 - ease(t, a + 0.3, 0.9)); cam([3, 5.6, 14], [0, 5.0, 0.3], prog(t, a, 3.1), 32); end(G); badge('ON A SHAFT', 540, 280, 96, a + 0.3, t); badge('above the door', 540, 390, 62, a + 1.9, t, {color: YEL}); });
  fx(tYou5 + 0.4, 'slide', 0.6); fx(tYou5 + 1.2, 'clank', 0.8);
  shot('winds', tWhen, (t, a) => { const s = sc('winds'), u = ease(t, a + 0.3, 1.9); door(s, 3, {open: 1 - u}); cam([7, 6.6, 11.5], [0.6, 4.7, 0.6], prog(t, a, 2.7), 34); end(s); meter(540, 330, 0.12 + 0.88 * u, 'SPRING WINDS TIGHTER', '#ff6b6b'); flow(px(-2.2, 4.6, 0.6), px(-2.2, 3.0, 0.6), REDC, t); });
  hum.push({name: 'rollhum', a: tWhen + 0.3, b: tWhen + 2.2, gain: 0.7}); hum.push({name: 'ratchethum', a: tWhen + 0.3, b: tWhen + 2.2, gain: 0.6});
  shot('unwinds', tWhen2, (t, a) => { const s = sc('unwinds'), u = ease(t, a + 0.3, 2.4); door(s, 3, {open: u}); cam([-6, 6.9, 10], [-0.6, 5.3, 0.5], prog(t, a, 3.4), 32); end(s); meter(540, 330, 1 - 0.88 * u, 'SPRING UNWINDS', '#7dff9a'); const p = st.px(M.A.spring); if (p) { ctx.save(); ctx.strokeStyle = INKS; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(p[0] + 60, p[1], 110, -1.2 - t * 3, 1.6 - t * 3); ctx.stroke(); ctx.strokeStyle = GREEN; ctx.lineWidth = 10; ctx.stroke(); ctx.restore(); } });
  hum.push({name: 'rollhum', a: tWhen2 + 0.3, b: tWhen2 + 2.7, gain: 0.7});
  shot('torsion', tThat5, (t, a) => { const s = sc('torsion'); door(s, 3, {open: 1}); SPR(prog(t, a, 1.7)); end(s); label('THE TORSION SPRING', a + 0.2, t, 300, M.A.spring, [0, 0, 0], 70); });
  fx(tThat5 + 0.3, 'ding', 0.7);

  /* ================= 6 drums and cables ================= */
  const tYou6 = L(6, 'you') - 0.1, tEach = L(6, 'each', 2) - 0.1, tHooked = L(6, 'hooked') - 0.1, tThose6 = L(6, 'those') - 0.05;
  shot('spins', L(6) - 0.05, (t, a) => { door(G, 3, {wind: (t - a) * 5}); who(C, G, 2.6, 4.2, PI + 0.4); C.arms(0.15, 2.5, 0, 2.2); C.head.mood(-0.3); C.head.gaze(-0.2, 0.7); cam([4, 4.6, 17], [0.4, 4.0, 0.6], prog(t, a, 2.9), 32); end(G); badge('THE SHAFT SPINS', 540, 280, 88, a + 0.4, t); badge('the door just sits', 540, 390, 62, a + 1.6, t, {color: REDC}); });
  hum.push({name: 'ratchethum', a: L(6), b: tYou6, gain: 0.5});
  shot('drums', tYou6, (t, a) => { const s = sc('drums'); door(s, 4); M.G.dr.children.forEach((d, i) => { if (i < 2) d.scale.setScalar(clamp(spring(t, a + 0.35 + i * 0.5, 2.6, 7), 0.01, 1.3)); }); M.G.dr.children[2].visible = M.G.dr.children[3].visible = false; cam([3, 7.2, 12], [0, 5.6, 0.4], prog(t, a, 1.9), 34); end(s); badge('A DRUM', 540, 280, 110, a + 0.3, t); badge('at each end', 540, 390, 64, a + 0.9, t, {color: YEL}); });
  fx(tYou6 + 0.35, 'pop', 0.7); fx(tYou6 + 0.85, 'pop', 0.7);
  shot('reels', tEach, (t, a) => { const s = sc('reels'), u = 0.45 * ease(t, a + 0.3, 1.6); door(s, 4, {open: u}); cam([6.6, 6.4, 6.5], [3.2, 5.0, 0.5], prog(t, a, 2), 32); end(s); label('REELS IN A CABLE', a + 0.4, t, 300, M.A.drum, [0, -0.6, 0], 66); flow(px(DW / 2 + 0.9, 3.6, 0.4), px(DW / 2 + 0.9, 4.9, 0.4), GREEN, t); });
  hum.push({name: 'ratchethum', a: tEach + 0.3, b: tHooked, gain: 0.7});
  shot('corner', tHooked, (t, a) => { const s = sc('corner'), u = 0.3 * ease(t, a + 0.9, 1.0); door(s, 4, {open: u}); cam([6.4, 1.8, 6], [2.9, 1.1 + u * 3, 0.3], prog(t, a, 2), 32); end(s); const p = px(DW / 2 + 0.25, P(u * TRAVEL)[0] + 0.1, 0.4); if (p) label('BOTTOM CORNER', a + 0.2, t, 300, null, null, 66), arr([540, 350], [p[0] - 20, p[1] - 30], YEL, 10); });
  shot('cables', tThose6, (t, a) => { door(G, 4, {open: 0.3 + 0.7 * ease(t, a + 0.1, 1.4)}); IN(prog(t, a, 1.7)); end(G); label('THE LIFT CABLES', a + 0.1, t, 300, M.A.cable, [0, 0, 0], 74); });
  fx(tThose6 + 0.1, 'ding', 0.7); hum.push({name: 'rollhum', a: tThose6 + 0.1, b: tThose6 + 1.5, gain: 0.7});

  /* ================= 7 the opener ================= */
  const tSo7 = L(7, 'so') - 0.1, tTrolley = L(7, 'trolley') - 0.3, tAnd7 = L(7, 'and') - 0.1, tThat7 = L(7, "that's") - 0.05, tSpring7 = L(7, 'spring') - 0.2, tMotor7 = L(7, 'motor', 2) - 0.15;
  shot('easy', L(7) - 0.05, (t, a) => { const u = 0.5 + 0.4 * Math.sin((t - a) * 2.2 - 1.2); door(G, 4, {open: clamp(u)}); who(C, G, 1.8, 2.6, PI); C.arms(0.15, 2.95); C.head.mood(1, 0.4); cam([4.5, 3.6, 17], [0.6, 3.2, 1], prog(t, a, 2.9), 32); end(G); badge('ALMOST NO EFFORT', 540, 300, 84, a + 0.4, t, {color: GREEN}); weight(880, 520, 0.6, '≈0', clamp(spring(t, a + 1.2, 2.4, 8), 0, 1.1)); });
  hum.push({name: 'rollhum', a: L(7), b: tSo7, gain: 0.6});
  shot('motor', tSo7, (t, a) => { const s = sc('motor'); door(s, 5); M.G.op.position.y = 3 * (1 - ease(t, a + 0.15, 0.6)); cam([5.5, 5.6, 19], [0, 6.0, 6.5], prog(t, a, 1.3), 34); end(s); badge('A SMALL MOTOR', 540, 300, 96, a + 0.2, t); });
  fx(tSo7 + 0.2, 'slide', 0.6); fx(tSo7 + 0.75, 'clank', 0.8);
  shot('trolley', tTrolley, (t, a) => { const s = sc('trolley'), u = 0.5 * ease(t, a + 0.4, 1.2); door(s, 5, {open: u}); cam([7.5, 7.6, 6], [0, 6.0, 3.4], prog(t, a, 1.6), 34); end(s); label('TROLLEY', a + 0.25, t, 300, M.trolley, [0, 0, 0], 80); });
  hum.push({name: 'motorhum', a: tTrolley + 0.4, b: tThat7, gain: 0.8});
  shot('pulls', tAnd7, (t, a) => { door(G, 5, {open: 0.5 + 0.5 * ease(t, a, 1.2)}); IN(prog(t, a, 1.4), 4.4); end(G); badge('PULLS IT OPEN', 540, 300, 96, a + 0.1, t, {color: GREEN}); });
  shot('opener', tThat7, (t, a) => { const s = sc('opener'); door(s, 5, {open: 1}); cam([5, 5.2, 18], [0, 6.2, 8], prog(t, a, 2), 32); end(s); label('THE OPENER', a + 0.25, t, 300, M.A.motor, [0, 0, 0], 84); });
  fx(tThat7 + 0.3, 'ding', 0.7);
  shot('carries', tSpring7, (t, a) => { const s = sc('carries'); door(s, 5, {open: 0.3 + 0.1 * Math.sin((t - a) * 2)}); SPR(prog(t, a, 1.6)); end(s); weight(300, 560, 0.9, '150', clamp(spring(t, a + 0.15, 2.4, 8), 0, 1.1)); mark(true, [470, 640], 50, t, a + 0.6); badge('THE SPRING', 620, 300, 84, a + 0.1, t, {color: GREEN}); });
  shot('nudge', tMotor7, (t, a) => { door(G, 5, {open: 0.2 + 0.6 * ease(t, a + 0.2, 1.3)}); cam([4.5, 4.6, 19], [0, 6.0, 8], prog(t, a, 1.7), 32); end(G); badge('JUST GETS IT MOVING', 540, 300, 74, a + 0.2, t); });
  hum.push({name: 'motorhum', a: tMotor7 + 0.2, b: L(8) - 0.1, gain: 0.8});

  /* ================= 8 photo eyes ================= */
  const tSo8 = L(8, 'so') - 0.1, tNo8 = L(8, 'no') - 0.1, tBreak = L(8, 'break') - 0.1, tAnd8 = L(8, 'and') - 0.1, tThose8 = L(8, 'those') - 0.05;
  shot('bike', L(8) - 0.05, (t, a) => { door(G, 5, {open: 1 - 0.55 * ease(t, a + 0.9, 1.9)}); at(bk, G, 0.2, 0, 0.4, 1.5); cam([2.5, 2.6, -15], [0, 2.4, 0], prog(t, a, 2.8), 36); end(G); badge("KID'S BIKE", 540, 300, 100, a + 0.3, t, {color: REDC}); const p = px(0, 2.6, 0.2); flow(p && [p[0] + 300, p[1] - 160], p && [p[0] + 300, p[1] + 40], REDC, t); });
  hum.push({name: 'motorhum', a: L(8) + 0.9, b: tSo8, gain: 0.8});
  shot('beam', tSo8, (t, a) => { const s = sc('beam'); door(s, 6, {open: 0.62, beam: t > a + 0.9}); M.G.eyes.scale.setScalar(1); cam([3.5, 2.6, 15], [0, 1.5, 0.7], prog(t, a, 2.7), 34); end(s); badge('AN INVISIBLE BEAM', 540, 300, 80, a + 0.6, t); badge('(drawn in red)', 540, 400, 54, a + 1.2, t, {color: REDC}); });
  fx(tSo8 + 0.9, 'beep', 0.6);
  shot('six', tNo8, (t, a) => { const s = sc('six'); door(s, 6, {open: 1, beam: true}); cam([5.2, 0.9, 4.6], [2.7, 0.45, 0.75], prog(t, a, 2.2), 30); end(s); const p0 = px(DW / 2 - 0.5, 0, 0.75), p1 = px(DW / 2 - 0.5, 0.42, 0.75); if (p0 && p1) { ctx.save(); ctx.lineCap = 'round'; for (const [w, c] of [[20, INKS], [9, YEL]]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(p0[0] - 30, p0[1]); ctx.lineTo(p0[0] + 30, p0[1]); ctx.moveTo(p0[0], p0[1]); ctx.lineTo(p1[0], p1[1]); ctx.moveTo(p1[0] - 30, p1[1]); ctx.lineTo(p1[0] + 30, p1[1]); ctx.stroke(); } ctx.restore(); }
    badge('6 INCHES', 540, 290, 116, a + 0.4, t, {color: YEL}); badge('or lower', 540, 405, 62, a + 0.9, t); });
  shot('break', tBreak, (t, a) => { const u = 1 - 0.5 * ease(t, a, tAnd8 - a); door(G, 6, {open: u, beam: Math.sin(t * 40) > 0}); at(bk, G, 0.2, 0, 0.75, 1.5); cam([3.5, 2.6, 13], [0, 2.0, 0.6], prog(t, a, 1.4), 34); end(G); badge('BEAM BROKEN', 540, 300, 96, a + 0.2, t, {color: REDC}); });
  hum.push({name: 'motorhum', a: tBreak, b: tAnd8, gain: 0.8}); fx(tBreak + 0.3, 'beep', 0.7); fx(tBreak + 0.7, 'beep', 0.7);
  shot('backup', tAnd8, (t, a) => { door(G, 6, {open: 0.5 + 0.5 * ease(t, a + 0.25, 1.1), beam: false}); at(bk, G, 0.2, 0, 0.75, 1.5); IN(prog(t, a, 1.6)); end(G); badge('BACK UP!', 540, 300, 120, a + 0.2, t, {color: GREEN}); const p = px(2.2, 2.6, 0.4); flow(p && [p[0], p[1] + 120], p && [p[0], p[1] - 80], GREEN, t); });
  fx(tAnd8 + 0.2, 'clank', 0.6); hum.push({name: 'motorhum', a: tAnd8 + 0.25, b: tThose8, gain: 0.8});
  shot('eyes', tThose8, (t, a) => { const s = sc('eyes'); door(s, 6, {open: 1, beam: true}); cam([5.4, 1.3, 5.2], [2.4, 0.5, 0.75], prog(t, a, 1.7), 30); end(s); label('THE PHOTO EYES', a + 0.2, t, 300, M.A.eye, [0, 0, 0], 76); });
  fx(tThose8 + 0.3, 'ding', 0.7);

  /* ================= 9 power out, red cord ================= */
  const tSo9 = L(9, 'so') - 0.1, tThat9 = L(9, 'that') - 0.1, tAnd9 = L(9, 'and') - 0.1, tRel = L(9, "that's") - 0.05;
  shot('power', L(9) - 0.05, (t, a) => { const off = t > a + 0.9; door(G, 6, {light: off ? 0 : 1}); at(cr, G, 0, 0, 4.6, 1); cr.rotation.y = PI; who(C, G, 2.9, 3.0, 0.5); C.head.mood(off ? -1 : 0.4, 0.3); C.arms(0.15, off ? 2.6 : 0.15); cam([4, 4.4, 22], [0, 3.2, 2.5], prog(t, a, 2.5), 34); end(G); dim(off ? 0.55 : 0); badge('POWER OUT', 540, 300, 110, a + 1.0, t, {color: YEL}); });
  fx(L(9) + 0.9, 'powerdown', 0.9);
  shot('cord', tSo9, (t, a) => { const s = sc('cord'); door(s, 7, {light: 0}); M.cord.scale.setScalar(clamp(spring(t, a + 0.3, 2.6, 6), 0.01, 1.3)); M.cord.rotation.z = 0.25 * Math.sin((t - a) * 5) * Math.exp(-(t - a)); cam([4.5, 5.6, 7], [0, 5.8, 2.0], prog(t, a, 1.3), 32); end(s); badge('A RED CORD', 540, 300, 110, a + 0.3, t, {color: REDC}); });
  fx(tSo9 + 0.3, 'pop', 0.7);
  shot('unhook', tThat9, (t, a) => { const s = sc('unhook'), k = ease(t, a + 0.35, 0.3); door(s, 7, {light: 0, pulled: k}); who(C, s, -2.3, 1.2, PI - 0.3, 1.25); C.arms(0.15, 3.0); C.body.position.y = -0.1 * k; cam([4.8, 5.2, 9], [0.2, 4.8, 2.0], prog(t, a, 1.4), 34); end(s); badge('UNHOOK THE TROLLEY', 540, 300, 76, a + 0.4, t); });
  fx(tThat9 + 0.4, 'click', 1);
  shot('byhand', tAnd9, (t, a) => { const u = 0.85 * ease(t, a + 0.2, 1.2); door(G, 7, {light: 0, pulled: 1, open: u}); at(cr, G, 0, 0, 4.6, 1); cr.rotation.y = PI; who(C, G, 2.4, 1.6, PI); C.arms(2.9, 2.9); C.head.mood(1, 0.3); IN(prog(t, a, 1.6)); end(G); dim(0.3 * (1 - u)); badge('BY HAND', 540, 300, 120, a + 0.2, t, {color: GREEN}); });
  hum.push({name: 'rollhum', a: tAnd9 + 0.2, b: tRel, gain: 0.7});
  shot('release', tRel, (t, a) => { const s = sc('release'); door(s, 7, {open: 0}); cam([4.2, 5.4, 7.5], [0, 5.6, 2.0], prog(t, a, 1.8), 32); end(s); label('EMERGENCY RELEASE', a + 0.2, t, 300, M.cord, [0, -0.9, 0], 70); });
  fx(tRel + 0.3, 'ding', 0.7);

  /* ================= 10 ten thousand cycles, snap, winding bars ================= */
  const tIts = L(10, "it's") - 0.1, tOne = L(10, 'one') - 0.1, tSnap = L(10, 'snap'), tThen = L(10, 'then') - 0.1, tWinds = L(10, 'winds') - 0.15, tWithB = L(10, 'with', 2) - 0.1, tJob = L(10, "that's") - 0.05;
  shot('thatspring', L(10) - 0.05, (t, a) => { const s = sc('thatspring'); door(s, 7); SPR(prog(t, a, 1)); end(s); badge('AND THAT SPRING?', 540, 300, 88, a + 0.05, t); });
  shot('cycles', tIts, (t, a) => { const u = prog(t, a + 0.2, 1.7), n = Math.round(10000 * smooth(u)); door(G, 7, {open: 0.5 - 0.5 * Math.cos((t - a) * (4 + 14 * u))}); IN(prog(t, a, 2.6)); end(G); O.text(n.toLocaleString('en-US'), 540, 290, 150, {color: YEL}); badge('CYCLES', 540, 430, 84, a + 0.3, t); badge('up + down = 1', 540, 530, 54, a + 0.9, t); });
  hum.push({name: 'rollhum', a: tIts + 0.2, b: tOne, gain: 0.8}); hum.push({name: 'motorhum', a: tIts + 0.2, b: tOne, gain: 0.6});
  shot('snap', tOne, (t, a) => { const s = sc('snap'), sn = t > tSnap ? 1 : 0, j = sn ? 0 : 0.02 * Math.sin(t * 60) * prog(t, a, tSnap - a); door(s, 7, {snap: sn}); M.root.position.x = j; SPR(prog(t, a, 2.7)); end(s); M.root.position.x = 0; if (sn) { flash(1 - (t - tSnap) * 5); badge('BANG!', 540, 320, 170, tSnap, t, {color: REDC, rot: -0.08}); } else badge('one day...', 540, 300, 80, a + 0.1, t); });
  fx(tSnap, 'bang', 1); fx(tSnap + 0.05, 'boing', 0.6);
  shot('tech', tThen, (t, a) => { door(G, 7, {snap: 1}); const w = ease(t, a, 1.1); who(D, G, lerp(6, 2.2, w), 3.2, -0.6); D.walk((t - a) * 9 * (1 - w) + 0.01, 0.6 * (1 - w)); D.arms(0.15, 2.6); D.head.mood(1, 0.3); cam([4.5, 4.4, 19], [0.8, 3.6, 1], prog(t, a, 1.3), 34); end(G); badge('A TRAINED TECHNICIAN', 540, 300, 72, a + 0.25, t); });
  shot('winding', tWinds, (t, a) => { const s = sc('winding'), q = Math.floor((t - a) * 2.4), f = (t - a) * 2.4 - q; door(s, 7, {bars: true, wind: -(q + smooth(clamp(f * 1.6))) * (PI / 2)}); cam([1.2, 7.4, 8.2], [1.5, 5.8, 0.5], prog(t, a, 3.5), 30); end(s); if (t < tWithB) badge('WINDS A NEW ONE', 540, 300, 84, a + 0.1, t); else label('TWO WINDING BARS', tWithB + 0.1, t, 300, M.A.spring, [0.95, 0.8, 0], 70); O.text('quarter turn ' + (q + 1), 540, 430, 54, {color: YEL}); });
  for (let i = 0; i < 8; i++) fx(tWinds + 0.2 + i / 2.4, 'ratchet1', 0.7);
  shot('job', tJob, (t, a) => { door(G, 7, {open: 0.6 * ease(t, a + 0.3, 1.0)}); who(D, G, 2.0, 3.4, 0.35); D.arms(2.9, 0.15, 0.3, 0); D.head.mood(1, 0.6); D.body.position.y = 0.1 * Math.abs(Math.sin((t - a) * 6)); cam([4, 3.6, 15], [1.2, 2.9, 2], prog(t, a, 1.6), 32); end(G); badge("THAT'S A REAL JOB", 540, 300, 88, a + 0.1, t, {color: GREEN}); });
  fx(tJob + 0.15, 'ding', 0.7);

  /* ================= 11 recap ================= */
  const tA11 = L(11, 'a') - 0.1, tA11b = L(11, 'a', 2) - 0.1;
  shot('recap1', L(11) - 0.05, (t, a) => { const s = sc('recap1'); door(s, 7, {open: 0.25 + 0.5 * ease(t, a, 1.5)}); SIDE(prog(t, a, 1.5)); end(s); badge('HINGES THAT LET IT BEND', 540, 300, 68, a + 0.05, t); });
  hum.push({name: 'rollhum', a: L(11), b: tA11, gain: 0.7});
  shot('recap2', tA11, (t, a) => { const s = sc('recap2'); door(s, 7, {open: 0.62, beam: true}); cam([-3.5, 2.6, 15], [0, 1.5, 0.7], prog(t, a, 1.5), 34); end(s); badge('A BEAM THAT WATCHES', 540, 300, 74, a + 0.05, t); });
  fx(tA11 + 0.2, 'beep', 0.5);
  shot('recap3', tA11b, (t, a) => { const s = sc('recap3'); door(s, 7, {open: 0.5 + 0.5 * Math.sin((t - a) * 2.5)}); SPR(prog(t, a, 1.8), 0.5); end(s); badge('A SPRING THAT CARRIES', 540, 280, 70, a + 0.05, t, {color: GREEN}); weight(540, 480, 0.75, '150', clamp(spring(t, a + 0.6, 2.4, 8), 0, 1.1)); });

  /* ================= 12 the credit ================= */
  shot('credit', L(12) - 0.05, (t, a) => { const s = sc('credit'); door(s, 7, {open: 1}); cam([4.2, 5.0, 16], [0, 6.2, 8.4], prog(t, a, 1.9), 30); end(s); const p = st.px(M.A.motor, [0, -0.9, 0.6]), q = clamp(spring(t, a + 0.5, 2.4, 7), 0, 1.15); if (p) { ctx.save(); ctx.translate(p[0], p[1] + 60); ctx.scale(q, q); ctx.fillStyle = '#e2574c'; ctx.strokeStyle = INKS; ctx.lineWidth = 12; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-50, -150); ctx.lineTo(50, -150); ctx.lineTo(20, -20); ctx.lineTo(-20, -20); ctx.closePath(); ctx.stroke(); ctx.fill(); ctx.fillStyle = YEL; ctx.beginPath(); ctx.arc(0, 40, 84, 0, 7); ctx.stroke(); ctx.fill(); ctx.restore(); O.text('#1', p[0], p[1] + 100, 80 * q, {color: INKS, stroke: 0}); }
    badge('TAKES ALL THE CREDIT', 540, 300, 74, a + 0.4, t, {color: YEL}); });
  fx(L(12) + 0.5, 'tada', 0.8);

  /* ================= 13 loop ================= */
  shot('loop', L(13) - 0.05, (t, a) => { door(G, 0, {lift: 8 * ease(t, a + 0.2, 1.0)}); OUT(0); end(G); });
  fx(L(13) + 0.25, 'whoosh', 0.5);
  return film.done();
};
