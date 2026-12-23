// "If you build a ski lift, don't forget it wants to go backwards": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, rnd, mesh, group, box, ball, cyl, arrow} from '../../lib/core.js';
import {cloud} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {studio} from '../2027-01-01-build-a-helicopter/sets.js';
import {makeLift, bigLine, bigWheel, bigSplice, puffs, lineSeg, A, LN, H0, RW, NCH, P} from './lift.js';

export const build = (st, words) => {
  const PI = Math.PI, HALF = PI / 2, G = '#8ef06a', Y = '#FFD23F', RD = '#ff6b6b', V = 1.5;
  /* ---------- sets ---------- */
  const mt = st.scene('#3f9cf0', '#d9f0ff', {area: 15}); [[-9, 15, -30, 2.6], [7, 17, -34, 3.2], [-2, 19, -40, 3], [12, 11, -30, 2.2], [3, 13.5, -28, 1.8]].forEach(([x, y, z, s]) => cloud(mt, [x, y, z], s));
  const S = (a, b, o) => studio(st, a, b, o);
  const sTeal = S('#2a9d9a', '#1f7f86'), sPurple = S('#6a5acd', '#4b3fa6'), sOrange = S('#f6a24a', '#e2832f'), sPink = S('#f08db4', '#d96a98'), sNavy = S('#3b4a8c', '#2a356b'), sGreen = S('#57c08a', '#3a9d6c'), sR2 = S('#6fd08f', '#48b06c'), sR3 = S('#6aa8f0', '#4886d6');
  const lf = makeLift(mt), R = makeCamper(mt, {hat: 0xffd23f, coat: 0x3f8fe0}), T = makeCamper(mt, {hat: 0xe2574c, coat: 0x35c26b});
  const BL = bigLine(sTeal), BS = bigLine(sPurple), BW = bigWheel(sNavy), SP = bigSplice(sPink), bl = BL.userData, bs = BS.userData, bw = BW.userData, sp = SP.userData;
  bl.rail.visible = false; bs.train.visible = false; BL.position.y = BS.position.y = 5.7; BW.position.y = 5; SP.position.y = 1.7;
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const smoke = puffs(mt, 6, 0x6f6a85).map(keep), snow = puffs(mt, 6, 0xffffff).map(keep), ln1 = keep(lineSeg(mt)), ln2 = keep(lineSeg(mt));
  const redA = keep(arrow(mt, 3, 0xff4b4b, {t: 0.16})), blkA = keep(arrow(sNavy, 2.2, 0xff4b4b, {t: 0.14}));
  const spike = mesh(new THREE.ConeGeometry(0.07, 0.7, 10), 0xc3cad8, {line: 3});
  const into = (scene, o) => { if (o.parent !== scene) scene.add(o); st.sunAt(scene, 0, 4, 0); };

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => {
    ex.forEach((x) => (x.visible = false)); lf.parts(0); lf.towers.forEach((t) => (t.position.y = 0)); lf.diesel.position.y = 0.95; lf.chairs.forEach((c) => c.g.scale.setScalar(1)); st.sunAt(mt, 0, 5, 0);
    for (const w of [R, T]) { mt.add(w.root); w.root.visible = false; w.root.rotation.set(0, 0, 0); w.root.scale.setScalar(1); w.body.rotation.set(0, 0, 0); w.body.position.set(0, 0, 0); w.stand(); w.arms(0.15, 0.15); w.head.mood(0.4); w.head.gaze(0, 0); w.head.blink(0); w.head.chill(0); w.head.g.rotation.set(0, 0, 0); w.head.pom.visible = true; }
    bl.car.position.set(0, 0, 0); bs.car.position.set(0, 0, 0); into(sNavy, BW); BW.rotation.set(0, 0, 0); bw.back.position.set(0, 0, 0); bw.back.rotation.set(0, 0, 0); R.hands[1].remove(spike);
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (sc) => { st.draw(sc); st.vignette(); };
  const add = (a, b) => a.map((x, i) => x + b[i]), pop = (t, a, f = 2.6, d = 8) => clamp(spring(t, a, f, d), 0.01, 1.25);
  const blinky = (w, t) => w.head.blink(Math.max(0, 1 - Math.abs((t % 2.7) - 2.5) / 0.09));
  /** camera looking at world point q from q + d0, drifting to q + d1 */
  const cw = (q, d0, d1, k, shake = 0, t = 0) => st.move({p: add(q, d0), q, fov: 34}, {p: add(q, d1), q}, k, shake, t);
  const wide = (t, a, o = [0, 0, 0]) => cw([0, 4.5, 0], add([0.6, 1.2, 37], o), add([0, 0.8, 35.5], o), prog(t, a, 3));
  /** bird's-eye view, square to the snow */
  const topv = (t, a, d = 30) => { lf.station.visible = false; const q = lf.W(LN / 2 - 1.5, 0, 0), p = lf.W(LN / 2 - 1.5, d - prog(t, a, 3) * 1.5, 0); st.look(p, q, 34, -A + HALF); };
  const chairW = (i, off = [0, -1.1, 0]) => { const p = lf.chairs[i].g.position; return add(lf.W(p.x, p.y, p.z), off); };
  /** the hero rides chair i */
  const hero = (i = 0, who = R, z = 0.3, k = 0.3) => { const c = lf.chairs[i]; c.peeps.forEach((p) => (p.visible = false)); c.seat.add(who.root); who.root.visible = true; who.root.position.set(0.04, 0.05 - 0.55 * k, z); who.root.rotation.set(0, HALF, 0); who.root.scale.setScalar(k); who.legs.forEach((l) => (l.rotation.x = -1.45)); who.arms(0.2, 0.2, 0.9, 0.9); };
  /** stand on the snow at lift coordinates (x, z) */
  const stand = (who, x, z, ry = 0, k = 0.34, lift = 0) => { const p = lf.W(x, 0, z); mt.add(who.root); who.root.visible = true; who.root.position.set(p[0], p[1] + lift, p[2]); who.root.rotation.set(0, ry, 0); who.root.scale.setScalar(k); };
  const lines = (t, k = 1, dir = -1) => { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineCap = 'round'; ctx.lineWidth = 7; for (let i = 0; i < 9; i++) { const u = (t * (1.6 + rnd(i)) + rnd(i + 9)) % 1, x0 = lerp(-200, 1080, rnd(i + 3)), y0 = lerp(300, 1300, rnd(i + 5)), w = 160 + rnd(i + 7) * 200, s = (dir < 0 ? 1 - u : u) * 500; ctx.globalAlpha = 0.7 * k * Math.sin(u * PI); ctx.beginPath(); ctx.moveTo(x0 + s * 0.73, y0 - s * 0.68); ctx.lineTo(x0 + (s + w) * 0.73, y0 - (s + w) * 0.68); ctx.stroke(); } ctx.restore(); };
  const dark = (k) => { ctx.fillStyle = `rgba(20,24,70,${0.38 * k})`; ctx.fillRect(0, 0, 1080, 1920); };
  const cross = (x, y, k, r = 60) => O.mark(false, x, y, r, clamp(k, 0, 1.2)), tickm = (x, y, k, r = 60) => O.mark(true, x, y, r, clamp(k, 0, 1.2));

  /* ================= 0 hook: one rope, one chair ================= */
  const tPull = L(0, 'pull') - 0.05, tAnd0 = L(0, 'and') - 0.05;
  const naive = (x) => { lf.parts(0); lf.naive(x); hero(0); };
  shot('hook', 0, (t) => { naive(0.7); R.head.mood(0.8, 0.2); blinky(R, t); lf.chairs[0].sw.rotation.z = 0.12 * Math.sin(t * 3) * Math.exp(-t); cw(lf.W(2.6, H0 - 0.4, RW), [1.5, 1.6, 23], [0.8, 1.2, 20.5], smooth(prog(t, 0, tPull)));
    end(mt); O.text('IF YOU BUILD A', 540, 240, 76); O.text('SKI LIFT', 540, 356, 132, {color: Y, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget it wants to go backwards", 540, 480, 50, 0.9, t); });
  fx(0.3, 'clunk', 0.9); fx(0.1, 'whoosh', 0.5);
  shot('drag', tPull, (t, a) => { const k = ease(t, a + 0.1, tAnd0 - a + 0.2); naive(lerp(0.7, LN - 1.3, k)); R.head.mood(1, 0.5); R.arms(2.6, 2.6); lf.chairs[0].sw.rotation.z = -0.25 * Math.sin(k * PI); wide(t, a); end(mt); lines(t, 0.5 * Math.sin(k * PI), 1); });
  fx(tPull + 0.1, 'motorup', 0.7); fx(tPull + 0.3, 'whee', 0.5);
  shot('itworks', tAnd0, (t, a) => { naive(LN - 1.3); R.head.mood(1, 0.6); R.arms(2.7, 2.7); blinky(R, t); cw(lf.W(LN - 1.3, H0 - 1, RW), [2.5, 1.2, 15], [1.8, 0.9, 13.5], prog(t, a, 2)); end(mt); badge('A SKI LIFT!', 540, 380, 120, a + 0.35, t, {color: G}); });
  fx(tAnd0 + 0.4, 'ding', 0.7);

  /* ================= 1 the rope has to come back: loop + bullwheels ================= */
  const tSo1 = L(1, 'so') - 0.05, tAround = L(1, 'around') - 0.05, tThose = L(1, 'those') - 0.05;
  shot('next', L(1) - 0.05, (t, a) => { naive(LN - 1.3); R.head.mood(-0.3); stand(T, 0.8, RW + 0.2, 0.3, 0.42); T.head.mood(-0.7, 0.2); T.arms(2.4 + 0.3 * Math.sin(t * 9), 0.2); T.head.gaze(0.8, 0.8); T.head.g.rotation.x = -0.4;
    cw(lf.W(2.2, 1.6, 0), [0.5, 1.5, 17], [0, 1.2, 15.5], prog(t, a, 2.5)); end(mt); badge('ROPE IS ALL UP THERE', 540, 330, 70, a + 0.3, t, {color: RD}); cross(540, 480, spring(t, a + 0.7, 2.6, 8)); });
  fx(L(1) + 0.4, 'buzz', 0.7);
  const loopRun = (t, n = 1, sag = 0, load) => { lf.parts(n); lf.run(t * V, sag, load); };
  shot('loop', tSo1, (t, a) => { loopRun(t); lf.chairs.forEach((c, i) => c.g.scale.setScalar(pop(t, a + 0.15 + i * 0.07))); wide(t, a); end(mt); badge('ONE GIANT LOOP', 540, 300, 96, L(1, 'one') - 0.05, t, {color: Y}); });
  fx(tSo1 + 0.15, 'pop', 0.8); fx(tSo1 + 0.5, 'whoosh', 0.6); hum.push({name: 'whir', a: tSo1 + 0.3, b: L(2, 'sags'), gain: 0.7});
  shot('around', tAround, (t, a) => { loopRun(t); cw(lf.W(0, H0, 0), [2.5, 4.5, 9], [1.8, 4, 8], prog(t, a, 2)); end(mt); });
  shot('bullname', tThose, (t, a) => { loopRun(t); cw(lf.W(LN, H0, 0), [-2.5, 4, 9.5], [-2, 3.5, 8.5], prog(t, a, 2)); end(mt); label('BULLWHEEL', L(1, 'bullwheels') - 0.05, t, 380, lf.w1, [0, 0.1, 0.6], 96); });
  fx(L(1, 'bullwheels'), 'ding', 0.55);

  /* ================= 2 sag: tension carriage ================= */
  const tSteel = L(2, 'and') - 0.05, tSo2 = L(2, 'so') - 0.05, tPulled = L(2, 'pulled') - 0.05, tKeep = L(2, 'to') - 0.05, tThat2 = L(2, "that's") - 0.05;
  const allUp = (i, s) => s < LN + 2;
  shot('sag', L(2) - 0.05, (t, a) => { const k = ease(t, a + 0.15, 0.9) * 1.15 + squash(t, a + 0.9, 0.1); loopRun(t * 0.4 + 2, 1, k, allUp); wide(t, a, [0, -0.5, -4]); end(mt); badge('SAG!', 540, 330, 150, L(2, 'sags') - 0.05, t, {color: RD, rot: -0.05}); });
  fx(L(2) + 0.3, 'creak', 0.9); fx(L(2, 'sags'), 'boing', 0.6);
  shot('drags', tSteel, (t, a) => { loopRun(0, 1, 1.2, allUp); lf.run(LN / 2 - 0.6 + (t - a) * 0.5, 1.2, allUp); hero(0); R.head.mood(-0.8, 0.3); R.head.gaze(0, -0.8); const q = chairW(0, [0, -1.7, 0]); snow.forEach((s, i) => { const u = ((t * 1.7 + i / 6) % 1); s.visible = true; s.position.set(q[0] - 0.3 - u * 1.4, q[1] - 0.25 + u * 0.5 - u * u * 0.3, q[2] + (rnd(i) - 0.5) * 0.9); s.scale.setScalar(0.5 + u * 0.8); });
    cw(chairW(0, [0, -1.2, 0]), [1.5, 1.2, 9], [1, 0.9, 8], prog(t, a, 2)); end(mt); badge('STEEL STRETCHES', 540, 330, 80, L(2, 'steel') - 0.05, t, {color: RD}); });
  fx(tSteel + 0.1, 'slide', 0.6); fx(tSteel + 0.7, 'creak', 0.6);
  shot('carriage', tSo2, (t, a) => { const k = 0.25 * ease(t, L(2, 'sliding') - 0.05, 0.6); lf.parts(2); lf.tens(k + 0.04 * Math.sin(t * 5) * k); lf.run(3, 1.15 * (1 - k * 0.3), allUp); cw(lf.W(-1.1, H0 - 0.2, 0), [3.5, 4, 9], [3, 3.6, 8.2], prog(t, a, 2.5)); end(mt); badge('ON A SLIDING CARRIAGE', 540, 320, 70, L(2, 'sliding') - 0.05, t); });
  fx(tSo2 + 0.15, 'clunk', 0.8); fx(L(2, 'sliding'), 'slide', 0.6);
  shot('weight', tPulled, (t, a) => { const k = 0.25 + 0.75 * ease(t, a + 0.15, 1.1); lf.parts(2); lf.tens(k); lf.run(3, 1.15 * (1 - k), allUp); cw(lf.W(-2.6, H0 - 1.9, 0), [-1.5, 1, 9.5], [-1, 0.6, 8.5], prog(t, a, 1.6)); end(mt); badge('HUGE WEIGHT', 540, 330, 96, L(2, 'huge') - 0.05, t, {color: Y}); });
  fx(tPulled + 0.2, 'ratchet', 0.6); fx(tPulled + 1.2, 'thud', 0.8);
  shot('tight', tKeep, (t, a) => { loopRun(t, 2, 0); wide(t, a); end(mt); badge('TIGHT', 540, 320, 130, tKeep + 0.5, t, {color: G}); tickm(540, 490, spring(t, tKeep + 0.8, 2.6, 8)); });
  fx(tKeep + 0.5, 'twang', 0.6); fx(tKeep + 0.85, 'ding', 0.6); hum.push({name: 'whir', a: tKeep, b: L(4), gain: 0.6});
  shot('tensname', tThat2, (t, a) => { loopRun(t, 2, 0); cw(lf.W(-1.2, H0 - 0.6, 0), [2, 2.4, 13], [1.4, 2, 12], prog(t, a, 2)); end(mt); label('TENSION CARRIAGE', L(2, 'tension') - 0.05, t, 360, lf.bw0, [0, -0.25, 0.5], 76); });
  fx(L(2, 'tension'), 'ding', 0.55);

  /* ================= 3 towers, and a clamp on the rope ================= */
  const tAndCh = L(3, 'and') - 0.05, tSoHow = L(3, 'so') - 0.05;
  shot('towers', L(3) - 0.05, (t, a) => { loopRun(t, 3); lf.towers.forEach((w, i) => (w.position.y = drop(t, a + 0.35 + i * 0.4, 0.4) * 9)); wide(t, a, [0, 0, -3]); end(mt); badge('TOWERS', 540, 310, 110, L(3, 'towers') - 0.05, t, {color: Y}); });
  fx(L(3) + 0.75, 'thud', 0.9); fx(L(3) + 1.15, 'thud', 0.9);
  shot('clamped', tAndCh, (t, a) => { lf.parts(3); lf.run(1.5 + (t - a) * 0.9); hero(0); blinky(R, t); R.head.gaze(0, 0.8); R.head.g.rotation.x = -0.35; cw(chairW(0, [0, -0.5, 0]), [1.2, 0.8, 6.5], [0.8, 0.6, 5.6], prog(t, a, 2.3)); end(mt); label('CLAMPED ON', L(3, 'clamped') - 0.05, t, 360, lf.chairs[0].grip, [0, 0, 0.1], 84); });
  fx(L(3, 'clamped'), 'click', 0.9);
  shot('howpast', tSoHow, (t, a) => { lf.parts(3); const x = LN / 3 - 2.6 + 1.9 * (1 - Math.exp(-(t - a) * 1.1)); lf.run(x); hero(0); R.head.mood(-0.5, 0.4); R.head.gaze(0.6, 0.8); cw(lf.W(LN / 3 - 0.4, H0 - 0.3, RW), [-0.5, 0.9, 6.5], [0, 0.6, 5.5], prog(t, a, 3)); end(mt); badge('?', 540, 380, 260, L(3, 'how') - 0.05, t, {color: Y, rot: 0.08}); });
  fx(tSoHow + 0.4, 'bendup', 0.6);

  /* ================= 4 sheaves under, grip on top ================= */
  const tClamp = L(4, 'the', 3) - 0.05, tArm = L(4, 'and') - 0.05, tThoseW = L(4, 'those') - 0.05, tThatC = L(4, 'that') - 0.05;
  const big = (t, x, jaw = 0, scene = sTeal, B = BL, b = bl) => { into(scene, B); b.car.position.x = x; b.set(t * 3, jaw); };
  shot('under', L(4) - 0.05, (t, a) => { big(t, -14); bl.wheels.forEach((w, i) => w.scale.setScalar(1 + 0.12 * Math.max(0, Math.sin((t - a) * 6 - i * 0.7)))); st.move({p: [1.5, 5.6, 13], q: [0, 5.1, 0], fov: 34}, {p: [1, 5.4, 12], q: [0, 5.1, 0]}, prog(t, a, 2)); end(sTeal); label('WHEELS UNDER THE ROPE', L(4, 'under') - 0.05, t, 380, bl.wheels[1], [0, 0, 0.3], 66); });
  fx(L(4) + 0.15, 'whoosh', 0.6); fx(L(4, 'under'), 'tick', 0.8);
  shot('above', tClamp, (t, a) => { const x = lerp(-7, -3.2, ease(t, a, 1.5)); big(t, x); st.move({p: [x + 1.5, 7.2, 10], q: [x, 5.9, 0], fov: 34}, {p: [x + 1, 6.9, 9], q: [x, 5.9, 0]}, prog(t, a, 1.6)); end(sTeal); label('GRABS FROM ABOVE', L(4, 'grabs') - 0.05, t, 380, bl.body, [0, 0.3, 0.3], 70); });
  fx(L(4, 'grabs'), 'click', 0.9);
  shot('bends', tArm, (t, a) => { const x = lerp(-3.2, 3.4, prog(t, a, tThoseW - a)); big(t, x); st.move({p: [8, 4.6, 11.5], q: [0.3, 4.3, 0.4], fov: 34}, {p: [7, 4.2, 11], q: [0.3, 4.3, 0.4]}, prog(t, a, 2)); end(sTeal); badge('THE ARM BENDS AROUND', 540, 330, 70, L(4, 'bends') - 0.05, t, {color: G}); tickm(540, 470, spring(t, tThoseW - 0.5, 2.6, 8), 54); });
  fx(tArm + 0.2, 'slide', 0.5); fx(tThoseW - 0.5, 'ding', 0.5);
  shot('sheaves', tThoseW, (t, a) => { big(t, 3.4 + (t - a) * 2.5); bl.wheels.forEach((w, i) => w.scale.setScalar(1 + 0.1 * Math.max(0, Math.sin((t - a) * 7 - i)))); st.move({p: [-2, 5.5, 9.5], q: [-0.4, 4.9, 0], fov: 34}, {p: [-1.6, 5.3, 8.6], q: [-0.4, 4.9, 0]}, prog(t, a, 2)); end(sTeal); label('SHEAVES', L(4, 'sheaves') - 0.05, t, 380, bl.wheels[1], [0, 0.2, 0.3], 100); });
  fx(L(4, 'sheaves'), 'ding', 0.55);
  shot('gripname', tThatC, (t, a) => { big(t, 0); st.move({p: [2.5, 7, 8.5], q: [0, 5.7, 0.2], fov: 34}, {p: [2, 6.7, 7.6], q: [0, 5.7, 0.2]}, prog(t, a, 2)); end(sTeal); label('GRIP', L(4, 'grip') - 0.05, t, 380, bl.body, [0, 0.3, 0.3], 110); });
  fx(L(4, 'grip'), 'ding', 0.55);

  /* ================= 5 fast rope = tackle ================= */
  const tLoading = L(5, 'and') - 0.05, tIts = L(5, "it's") - 0.05, tHit = tIts - 0.2;
  shot('fast', L(5) - 0.05, (t, a) => { loopRun(t * 3.2, 3); wide(t, a, [0, 0, -5]); end(mt); lines(t, 0.8, 1); badge('FASTER!', 540, 320, 120, L(5, 'fast') - 0.05, t, {color: Y}); });
  fx(L(5) + 0.1, 'motorup', 0.7); hum.push({name: 'whir', a: L(5), b: tHit, gain: 1});
  const tackle = (t) => { lf.parts(3); const s = 1.3 + (t - tHit) * 6.5; lf.run(s, 0, (i) => i !== 0); const hit = t > tHit; stand(T, 1.3, RW + 0.27, HALF, 0.34); T.head.mood(hit ? -1 : 0.3, hit ? 0.9 : 0); T.head.pom.visible = false;
    if (hit) { const c = lf.chairs[0]; c.seat.add(T.root); T.root.position.set(0.3, 0.15, 0); T.root.rotation.set(0, HALF, (t - tHit) * 7); T.arms(2.6, 2.6); c.sw.rotation.z = -0.4 * Math.exp(-(t - tHit) * 2) * Math.cos((t - tHit) * 9); } else T.head.gaze(-0.8, 0); return s; };
  shot('loading', tLoading, (t, a) => { tackle(t); cw(lf.W(1.6, 1.4, RW), [1.5, 1, 10.5], [1, 0.8, 9.5], prog(t, a, 2), t > tHit ? 0.08 : 0, t); end(mt); if (t < tHit) badge('LOADING...', 540, 330, 84, a + 0.15, t); else { badge('NOT A RIDE', 540, 330, 96, tHit, t, {color: RD}); } });
  fx(tHit, 'thud', 1); fx(tHit + 0.05, 'scream', 0.7);
  shot('tackle', tIts, (t, a) => { tackle(t); cw(chairW(0, [0, -1, 0]), [-2, 0.8, 8.5], [-2.5, 0.6, 8], prog(t, a, 1.2), 0.05, t); end(mt); lines(t, 0.7, 1); badge('TACKLE!', 540, 360, 170, L(5, 'tackle') - 0.05, t, {color: RD, rot: -0.06}); });
  fx(L(5, 'tackle'), 'boing', 0.7);

  /* ================= 6 detachable grip ================= */
  const tLets = L(6, 'lets') - 0.1, tSlow = L(6, 'and') - 0.05, tThen = L(6, 'then') - 0.05, tThat6 = L(6, "that's") - 0.05, tGrab = L(6, 'grabs');
  const stn = (t) => { const xin = -3.6, x = t < tLets ? xin - (tLets - t) * 9 + 4 * Math.max(0, 0.6 - (tLets - t)) ** 2 * 6.9 : t < tThen ? xin + (t - tLets) * 1.15 : xin + (tThen - tLets) * 1.15 + (t - tThen) * 1.15 + 5 * Math.max(0, t - tGrab) ** 2;
    const jaw = t < tLets ? 0 : t < tGrab ? ease(t, tLets, 0.3) : 1 - ease(t, tGrab, 0.25); big(t * 3, x, jaw, sPurple, BS, bs); bs.car.position.y = 0.14 * jaw; bs.tires.forEach((w) => (w.rotation.z = -t * 2.6));
    const tSit = tSlow + 1.35, xs = xin + (tSit - tLets) * 1.15; if (t < tSit) { sPurple.add(R.root); R.root.visible = true; R.root.position.set(xs + 0.5, 0, 0.3); R.root.rotation.set(0, 0.5, 0); R.root.scale.setScalar(1.45); R.head.gaze(-0.8, 0.3); R.head.mood(0.6); blinky(R, t); }
    else { bs.seat.add(R.root); R.root.visible = true; R.root.position.set(0.1, 0.1 - 0.55 * 1.45 + 0.05, 0.5); R.root.rotation.set(0, HALF, 0); R.root.scale.setScalar(1.45); R.legs.forEach((l) => (l.rotation.x = -1.45)); R.head.mood(1, 0.3); R.arms(0.3, 0.3, 0.8, 0.8); } return x; };
  shot('station', L(6) - 0.05, (t, a) => { stn(t); st.move({p: [-1, 4.6, 23], q: [-1.5, 3.3, 0], fov: 34}, {p: [-1.5, 4.3, 21.5], q: [-1.5, 3.3, 0]}, prog(t, a, 2)); end(sPurple); badge('IN THE STATION', 540, 300, 84, a + 0.25, t); });
  fx(L(6) + 0.2, 'whoosh', 0.7); hum.push({name: 'whir', a: L(6), b: tThat6, gain: 0.5});
  shot('letsgo', tLets, (t, a) => { const x = stn(t); st.move({p: [x + 2, 7.3, 8], q: [x + 0.3, 6.1, 0], fov: 34}, {p: [x + 1.6, 7, 7.2], q: [x + 0.3, 6.1, 0]}, prog(t, a, 1.5)); end(sPurple); label('LETS GO', L(6, 'lets') - 0.02, t, 380, bs.jaws[1], [0, -0.2, 0.1], 100); });
  fx(tLets + 0.1, 'click', 1); fx(tLets + 0.2, 'motordown', 0.6);
  shot('tires', tSlow, (t, a) => { stn(t); st.move({p: [1.5, 4.2, 22], q: [-1.2, 3.1, 0], fov: 34}, {p: [1, 4, 20.5], q: [-1.2, 3.1, 0]}, prog(t, a, 3)); end(sPurple); label('SLOW TIRES', L(6, 'slow') - 0.05, t, 300, bs.tires[3], [0, 0.2, 0.3], 84); });
  fx(L(6, 'tires'), 'squeak', 0.5); fx(tSlow + 1.35, 'pop', 0.7);
  shot('grabs', tThen, (t, a) => { const x = stn(t); st.move({p: [3, 4.6, 22], q: [Math.min(x, 3) * 0.5 + 0.5, 3.2, 0], fov: 34}, {p: [3.5, 4.2, 21], q: [Math.min(x, 4) * 0.5 + 0.8, 3.2, 0]}, prog(t, a, 1.6)); end(sPurple); if (t > tGrab) lines(t, 0.6, 1); badge('GRABS ON AGAIN', 540, 320, 84, tGrab - 0.05, t, {color: G}); });
  fx(tGrab, 'click', 1); fx(tGrab + 0.1, 'zip', 0.7);
  shot('detname', tThat6, (t, a) => { loopRun(t, 4); cw(lf.W(0.8, H0 - 0.3, 0), [1.5, 2.2, 13.5], [1, 1.9, 12.5], prog(t, a, 2)); end(mt); label('DETACHABLE GRIP', L(6, 'detachable') - 0.05, t, 330, lf.tires[3], [0, 0, 0.1], 80); });
  fx(L(6, 'detachable'), 'ding', 0.55); hum.push({name: 'whir', a: tThat6, b: L(7, 'out'), gain: 0.7});

  /* ================= 7 power out ================= */
  const tOut = L(7, 'out') - 0.05, tSoW = L(7, 'so') - 0.05, S0 = 12.5, tRolls = L(8, 'rolls') - 0.1;
  const sAt = (t) => (t < tOut ? S0 - (tOut - t) * V : t < tRolls ? S0 : S0 - 0.82 * (t - tRolls) ** 2);
  const full = (i, s) => s < LN + 0.5;
  const stopped = (t, n = 4) => { lf.parts(n); lf.run(sAt(t), 0, full); hero(0); if (t > tOut) lf.lamp.material.color.set(0xff4b4b); };
  shot('power', L(7) - 0.05, (t, a) => { stopped(t); R.head.mood(t > tOut ? -0.4 : 0.6); wide(t, a); end(mt); if (t > tOut) { dark(ease(t, tOut, 0.3)); badge('POWER OUT', 540, 330, 120, tOut + 0.05, t, {color: RD}); } });
  fx(tOut, 'lowbat', 0.9); fx(tOut + 0.05, 'motordown', 0.8);
  shot('which', tSoW, (t, a) => { stopped(t); cw([0.5, 4.6, 0], [-4, 3, 30], [-3, 2.5, 28.5], prog(t, a, 2.3)); end(mt); dark(1); const k = pop(t, L(7, 'which') - 0.05), w = 0.5 + 0.5 * Math.sin(t * 6); O.text('UP?', 300, 380, 110, {color: G, scale: k * (1 + 0.08 * w)}); O.text('DOWN?', 760, 380, 110, {color: RD, scale: k * (1.08 - 0.08 * w)}); });
  fx(L(7, 'which'), 'bendup', 0.6); fx(tSoW + 0.9, 'tick', 0.7); fx(tSoW + 1.3, 'tick', 0.7);

  /* ================= 8 one side full, one side empty: rollback ================= */
  const tOther = L(8, 'other') - 0.25, tSo8 = L(8, 'so') - 0.05, tFaster = L(8, 'faster') - 0.1;
  shot('full', L(8) - 0.05, (t, a) => { stopped(t); const x = lerp(4.5, 8.5, ease(t, a, tOther - a)); cw(lf.W(x, H0 - 1.2, RW), [0.5, 0.6, 9.5], [0.5, 0.6, 9.5], 0); end(mt); dark(0.5); badge('FULL OF PEOPLE', 540, 330, 90, L(8, 'full') - 0.05, t, {color: Y}); });
  fx(L(8, 'full'), 'pop', 0.8);
  shot('empty', tOther, (t, a) => { stopped(t); topv(t, a, 27); end(mt); dark(0.4); const p1 = st.px(new THREE.Vector3(...lf.W(LN / 2 - 1.5, H0, RW))), p2 = st.px(new THREE.Vector3(...lf.W(LN / 2 - 1.5, H0, -RW))); O.pill('FULL', p1[0] + 190, 560, 76, {scale: pop(t, a + 0.05), bg: '#ffd23f'}); O.pill('EMPTY', p2[0] - 200, 560, 76, {scale: pop(t, L(8, 'empty') - 0.05), bg: '#fff'}); });
  fx(L(8, 'empty'), 'pop', 0.8);
  shot('rollback', tSo8, (t, a) => { stopped(t); R.head.mood(-0.9, 0.5); wide(t, a, [0, 0, -3]); const sh = t > tRolls ? 0.04 : 0; st.cam.position.x += Math.sin(t * 70) * sh; end(mt); dark(0.5); if (t > tRolls) lines(t, clamp((t - tRolls) * 0.6), -1);
    badge('IT ROLLS BACKWARDS', 540, 320, 84, tRolls, t, {color: RD}); const k = pop(t, tRolls + 0.1); if (t > tRolls) { ctx.save(); ctx.translate(820, 560); ctx.rotate(PI - 0.75); ctx.scale(k, k); ctx.fillStyle = '#1b1830'; ctx.strokeStyle = '#1b1830'; ctx.lineWidth = 18; ctx.lineJoin = 'round'; const sh2 = () => { ctx.beginPath(); ctx.moveTo(-130, -22); ctx.lineTo(40, -22); ctx.lineTo(40, -60); ctx.lineTo(130, 0); ctx.lineTo(40, 60); ctx.lineTo(40, 22); ctx.lineTo(-130, 22); ctx.closePath(); }; sh2(); ctx.stroke(); ctx.fillStyle = '#ff4b4b'; sh2(); ctx.fill(); ctx.restore(); } });
  fx(tRolls, 'creak', 0.9); fx(tRolls + 0.3, 'rewind', 0.8); hum.push({name: 'rumble', a: tRolls, b: L(9), gain: 1.2});
  shot('faster', tFaster, (t, a) => { stopped(t); R.head.mood(-1, 1); R.arms(2.7, 2.7); R.head.g.rotation.z = 0.15 * Math.sin(t * 22); lf.chairs[0].sw.rotation.z = 0.35; cw(chairW(0, [0, -1.2, 0]), [1.5, 0.8, 7.5], [1.2, 0.6, 7], prog(t, a, 1.5), 0.06, t); end(mt); dark(0.5); lines(t, 1, -1); badge('FASTER AND FASTER', 540, 320, 84, a + 0.1, t, {color: RD, rot: -0.04}); });
  fx(tFaster, 'scream', 0.8); fx(tFaster + 0.2, 'wind', 0.6);

  /* ================= 9 anti-rollback ================= */
  const tOnly = L(9, 'only') - 0.05, tThat9 = L(9, "that's") - 0.05, TOOTH = PI / 6;
  shot('catch', L(9) - 0.05, (t, a) => { into(sNavy, BW); bw.set((t - a) * 2.4, 1, 0); st.move({p: [1.5, 6, 21], q: [0, 4.6, 0], fov: 34}, {p: [1, 5.6, 19.5], q: [0, 4.6, 0]}, prog(t, a, 2)); end(sNavy); label('A CATCH', L(9, 'catch') - 0.05, t, 330, bw.dog, [0.6, 0, 0.2], 96); });
  fx(L(9) + 0.05, 'whoosh', 0.5); hum.push({name: 'ticks', a: L(9), b: tOnly, gain: 1.2});
  const held = (t, a) => { const f = (tOnly - L(9) + 0.05) * 2.4, base = Math.ceil(f / TOOTH) * TOOTH, back = Math.min(TOOTH * 0.92, (t - a) * 2.2); return base - back + (back >= TOOTH * 0.92 ? 0.012 * Math.sin(t * 40) : 0); };
  shot('oneway', tOnly, (t, a) => { into(sNavy, BW); bw.set(held(t, a), 1, 0); const hit = (t - a) * 2.2 >= TOOTH * 0.92; blkA.visible = true; blkA.position.set(3.2, 6.2, 0.6); blkA.rotation.set(0, 0, 0.5); blkA.scale.setScalar(pop(t, a + 0.05) * (hit ? 0.8 : 1));
    st.move({p: [0.5, 6.4, 17], q: [0.3, 5.4, 0], fov: 34}, {p: [0.5, 6.2, 16], q: [0.3, 5.4, 0]}, prog(t, a, 2), hit && t - a < 0.5 ? 0.05 : 0, t); end(sNavy); badge('ONE WAY ONLY', 540, 300, 100, L(9, 'one') - 0.05, t, {color: G}); tickm(540, 450, spring(t, L(9, 'one') + 0.3, 2.6, 8), 54); });
  fx(tOnly + 0.2, 'clunk', 1); fx(L(9, 'one') + 0.3, 'ding', 0.6);
  shot('arname', tThat9, (t, a) => { into(sNavy, BW); bw.set(held(t, tOnly), 1, 0); st.move({p: [-3, 7.6, 10], q: [-1, 6.4, 0], fov: 34}, {p: [-2.6, 7.3, 9.2], q: [-1, 6.4, 0]}, prog(t, a, 2)); end(sNavy); label('ANTI-ROLLBACK DEVICE', L(9, 'anti-rollback') - 0.05, t, 330, bw.dog, [0.6, 0, 0.2], 70); });
  fx(L(9, 'anti-rollback'), 'ding', 0.55);

  /* ================= 10 emergency brake on the wheel itself ================= */
  const tNot = L(10, 'not') - 0.05, tShaft = L(10, 'in') - 0.05, tBreaks = L(10, 'breaks') - 0.02, tHas = L(10, 'that') - 0.05, tThat10 = L(10, "that's") - 0.05, tGrabs = L(10, 'grabs');
  shot('brake', L(10) - 0.05, (t, a) => { into(sOrange, BW); const b = ease(t, tGrabs, 0.25); bw.set((Math.min(t, tGrabs + 0.2) - a) * 2 - 0, 0, b); st.move({p: [-3.2, 5.8, 17], q: [-2.2, 5, 0], fov: 34}, {p: [-3.5, 5.5, 15.5], q: [-2.4, 5, 0]}, prog(t, a, 2.2), t > tGrabs && t < tGrabs + 0.4 ? 0.04 : 0, t); end(sOrange); badge('GRABS THE WHEEL ITSELF', 540, 320, 66, tGrabs, t, {color: G}); });
  fx(L(10) + 0.05, 'whoosh', 0.5); fx(tGrabs, 'brake', 0.9); fx(tGrabs + 0.15, 'clunk', 0.8);
  const side = (t, a) => { into(sOrange, BW); BW.rotation.y = -1.05; const br = t > tBreaks; if (br) { bw.back.position.set(0, -0.25 * ease(t, tBreaks, 0.3), -0.45 * ease(t, tBreaks, 0.2)); bw.back.rotation.x = 0.06 * ease(t, tBreaks, 0.3); } bw.set(br ? (tBreaks - a) * 2 - 1.4 * (t - tBreaks) ** 2 : (t - a) * 2, 0, 0); bw.scal.scale.setScalar(1 + 0.1 * Math.sin(t * 8)); };
  shot('motor', tNot, (t, a) => { side(t, tNot); st.move({p: [1, 6.6, 22], q: [2.6, 5, 0], fov: 34}, {p: [1.4, 6.2, 20.5], q: [2.8, 5, 0]}, prog(t, a, 2.2)); end(sOrange); label('MOTOR', a + 0.1, t, 300, bw.back, [0, 1, -6], 84); });
  fx(tNot + 0.1, 'pop', 0.7);
  shot('snap', tShaft, (t, a) => { side(t, tNot); st.move({p: [2.5, 6.2, 16], q: [2.3, 5, 0], fov: 34}, {p: [2.6, 6, 14.5], q: [2.3, 5, 0]}, prog(t, a, 2), t > tBreaks && t < tBreaks + 0.4 ? 0.07 : 0, t); end(sOrange); if (t < tBreaks) label('SHAFT', L(10, 'shaft') - 0.05, t, 320, bw.shaftA, [0, 0.9, 0], 84); else { const p = st.px(bw.shaftA, [0, -1.25, 0]); cross(p[0], p[1], spring(t, tBreaks + 0.05, 2.6, 8), 70); badge('SNAP!', 540, 330, 140, tBreaks, t, {color: RD, rot: -0.06}); } });
  fx(tBreaks, 'crack', 1); fx(tBreaks + 0.1, 'snap', 0.8);
  shot('happened', tHas, (t, a) => { into(sOrange, BW); bw.back.position.set(0, -0.25, -0.45); const b = ease(t, a + 0.75, 0.25), tg = a + 0.9; bw.set(-1.6 * (Math.min(t, tg) - a) - 0.9 * (Math.min(t, tg) - a) ** 2, 0, b); st.move({p: [-1, 6, 20.5], q: [-0.6, 4.8, 0], fov: 34}, {p: [-1, 5.8, 19.5], q: [-0.6, 4.8, 0]}, prog(t, a, 1.6), t > tg && t < tg + 0.35 ? 0.05 : 0, t); end(sOrange); O.pill('IT HAPPENED: MAINE, 2015', 540, 320, 60, {scale: pop(t, L(10, 'happened') - 0.1), bg: '#ffd23f', rot: -0.03}); });
  fx(tHas + 0.1, 'rewind', 0.6); fx(tHas + 0.8, 'brake', 0.9); fx(tHas + 0.95, 'clunk', 0.9);
  shot('ebname', tThat10, (t, a) => { into(sOrange, BW); bw.back.position.set(0, -0.25, -0.45); bw.set(0.3, 0, 1); st.move({p: [-4.5, 6, 11.5], q: [-2.5, 5, 0], fov: 34}, {p: [-4.2, 5.7, 10.5], q: [-2.5, 5, 0]}, prog(t, a, 2)); end(sOrange); label('EMERGENCY BRAKE', L(10, 'emergency') - 0.05, t, 330, bw.cal, [0, 0.5, 0.5], 80); });
  fx(L(10, 'emergency'), 'ding', 0.55);

  /* ================= 11 backup engine ================= */
  const tSo11 = L(11, 'so') - 0.05, tJust = L(11, 'just') - 0.05, SM = 7.2;
  const stuckAt = (s, n = 4) => { lf.parts(n); lf.run(s, 0, full); hero(0); lf.lamp.material.color.set(0xff4b4b); };
  shot('stuck', L(11) - 0.05, (t, a) => { stuckAt(SM); lf.chairs[0].sw.rotation.z = 0.1 * Math.sin(t * 2.2); R.head.mood(-0.6); R.head.gaze(0, -0.7); R.head.chill(0.6); R.body.position.x = 0.03 * Math.sin(t * 30); blinky(R, t); cw(chairW(0, [0, -1.1, 0]), [1.5, 0.6, 8], [1, 0.4, 7.2], prog(t, a, 2.2)); end(mt); dark(0.6); badge('STILL STUCK', 540, 330, 100, L(11, 'stuck') - 0.05, t, {color: RD}); });
  fx(L(11) + 0.2, 'wind', 0.7); fx(L(11, 'stuck'), 'shiver', 0.6);
  const chug = (t, a, col = 1) => smoke.forEach((s, i) => { const u = ((t - a) * 0.9 + i / 6) % 1, q = lf.W(LN + 1.5, H0 + 1.75, 0.2); s.visible = t > a; s.position.set(q[0] + u * 0.8, q[1] + u * 2.2, q[2]); s.scale.setScalar((0.5 + u * 1.2) * col); });
  shot('diesel', tSo11, (t, a) => { stuckAt(SM, 5); R.head.chill(0.6); lf.diesel.position.y = 0.95 + drop(t, a + 0.35, 0.4) * 5; chug(t, L(11, 'diesel') - 0.1); cw(lf.W(LN + 0.6, H0 + 0.6, 0), [-2, 1.6, 11], [-1.5, 1.3, 10], prog(t, a, 2.4)); end(mt); dark(0.45); label('BACKUP ENGINE', L(11, 'backup') - 0.05, t, 330, lf.diesel, [0, 0.2, 0.5], 84); });
  fx(tSo11 + 0.75, 'thud', 0.9); fx(L(11, 'diesel'), 'sputter', 0.8);
  shot('home', tJust, (t, a) => { stuckAt(SM + (t - a) * 1.1, 5); R.head.mood(0.8); chug(t, a); wide(t, a, [0, 0, -2]); end(mt); dark(0.3); badge('SLOWLY... HOME', 540, 320, 84, a + 0.2, t, {color: G}); });
  hum.push({name: 'engine', a: L(11, 'diesel') + 0.3, b: L(12, 'fails') + 0.2, gain: 1.1});

  /* ================= 12 rope evacuation ================= */
  const tSki = L(12, 'ski') - 0.05, tLowers = L(12, 'lowers') - 0.1, tOne = L(12, 'one') - 0.05;
  shot('fails', L(12) - 0.05, (t, a) => { stuckAt(SM, 5); const d = t > L(12, 'fails'); chug(t, a, d ? 1.7 : 1); lf.diesel.rotation.z = d ? 0.05 * Math.sin(t * 40) * Math.exp(-(t - L(12, 'fails')) * 3) : 0; cw(lf.W(LN + 0.9, H0 + 0.7, 0), [-1.5, 1.4, 9.5], [-1.2, 1.2, 9], prog(t, a, 1.4)); end(mt); dark(0.5); const p = st.px(lf.diesel, [0, 0, 0.5]); cross(p[0], p[1], spring(t, L(12, 'fails'), 2.6, 8), 80); });
  fx(L(12, 'fails'), 'sputter', 0.9); fx(L(12, 'fails') + 0.2, 'buzz', 0.7);
  const evac = (t) => { stuckAt(SM, 5); const c = lf.chairs[0], top = chairW(0, [0, 0.05, 0]), seat = chairW(0, [0.1, -1.75, 0.3]), gx = seat[0], gy = lf.G.position.y + (gx - lf.G.position.x) * Math.tan(A);
    stand(T, 0, 0, -0.6, 0.36); T.root.position.set(gx + 2.3, lf.G.position.y + (gx + 2.3 - lf.G.position.x) * Math.tan(A) - 0.05, RW + 1.3); T.head.gaze(-0.6, 0.9); T.head.g.rotation.x = -0.4; T.head.mood(0.2);
    const hand = [T.root.position.x - 0.15, T.root.position.y + 0.62, T.root.position.z], kt = ease(t, L(12, 'throws'), 0.5), kd = ease(t, tLowers + 0.15, 2.6); T.arms(2.5 - 0.6 * Math.sin(kd * 12), 2.5 + 0.6 * Math.sin(kd * 12), 0.5, 0.5);
    if (kt > 0.01) { ln1.visible = true; ln1.userData.set(hand, hand.map((v, i) => lerp(v, top[i], kt))); }
    if (kd > 0.001) { const y = lerp(seat[1], gy + 0.02, kd); mt.add(R.root); R.root.visible = true; R.root.position.set(gx + 0.25, y, RW + 0.75); R.root.rotation.set(0, 0.4 + Math.sin(t * 2) * 0.3, 0); R.root.scale.setScalar(0.3); R.stand(); R.arms(2.9, 2.9); R.head.mood(kd > 0.95 ? 1 : -0.2, 0.3); ln2.visible = true; ln2.userData.set(top, [gx + 0.25, y + 0.62, RW + 0.75]); }
    else { R.head.mood(0.3); R.head.gaze(0.8, -0.5); R.head.chill(0.5); } return seat; };
  shot('throws', tSki, (t, a) => { const q = evac(t); cw([q[0] + 0.8, q[1] - 0.4, RW], [1, 0.8, 11.5], [0.5, 0.6, 10.5], prog(t, a, 2)); end(mt); dark(0.4); badge('SKI PATROL', 540, 300, 96, a + 0.2, t, {color: Y}); });
  fx(L(12, 'throws'), 'whoosh', 0.8); fx(L(12, 'throws') + 0.5, 'click', 0.8);
  shot('lowers', tLowers, (t, a) => { const q = evac(t); cw([q[0] + 0.6, q[1] - 0.9, RW], [-1.5, 0.5, 9], [-1.2, 0.3, 8.4], prog(t, a, 1.6)); end(mt); dark(0.4); label('HARNESS', L(12, 'harness') - 0.05, t, 330, R.body, [0, 1.2, 0], 84); });
  fx(tLowers + 0.2, 'ratchet', 0.6);
  shot('onechair', tOne, (t, a) => { evac(t); wide(t, a, [0, 0, -6]); end(mt); dark(0.4); badge('ONE CHAIR AT A TIME', 540, 320, 76, a + 0.1, t); });
  fx(tOne + 0.9, 'thud', 0.5); fx(tOne + 1, 'ding', 0.6);

  /* ================= 13 the splice ================= */
  const tNo = L(13, 'no') - 0.05, tSome = L(13, 'somebody') - 0.05, tOver = L(13, 'over') - 0.05, tThat13 = L(13, "that's") - 0.05;
  shot('loopq', L(13) - 0.05, (t, a) => { loopRun(t, 5); topv(t, a, 32); end(mt); badge('ONE LOOP. NO ENDS?', 540, 320, 84, L(13, 'giant') - 0.05, t, {color: Y}); });
  fx(L(13) + 0.1, 'whoosh', 0.5); fx(L(13, 'loop'), 'bendup', 0.6);
  shot('noknot', tNo, (t, a) => { sp.set(0); st.sunAt(sPink, 0, 3, 0); st.move({p: [0, 3.2, 15], q: [0, 2.2, 0], fov: 34}, {p: [0, 2.9, 13.5], q: [0, 2.2, 0]}, prog(t, a, 2)); end(sPink); const k1 = pop(t, L(13, 'knot') - 0.05), k2 = pop(t, L(13, 'clamp') - 0.05); if (t > L(13, 'knot') - 0.05) { O.text('NO KNOT', 300, 420, 84, {color: RD, scale: k1}); cross(300, 560, k1, 54); } if (t > L(13, 'clamp') - 0.05) { O.text('NO CLAMP', 780, 420, 84, {color: RD, scale: k2}); cross(780, 560, k2, 54); } });
  fx(L(13, 'knot'), 'buzz', 0.6); fx(L(13, 'clamp'), 'buzz', 0.6);
  const splicer = (t, x = 2.2, k = 1.25) => { sPink.add(R.root); R.root.visible = true; R.root.position.set(x, 0, -1.6); R.root.scale.setScalar(k); R.root.rotation.set(0, -0.2, 0); R.head.pom.visible = false; R.hands[1].add(spike); spike.position.set(0, -0.3, 0); spike.rotation.set(PI, 0, 0); R.arms(0.5, 0.9 + 0.3 * Math.sin(t * 9), 1.1, 1.3 + 0.2 * Math.sin(t * 9)); R.head.gaze(-0.5, -0.4); R.head.mood(0.5); blinky(R, t); };
  shot('weave', tSome, (t, a) => { sp.set(ease(t, a + 0.2, tOver - a - 0.3)); splicer(t); st.sunAt(sPink, 0, 2, 0); st.move({p: [-1, 4.4, 14.5], q: [0.3, 2.2, 0], fov: 34}, {p: [1, 4, 13], q: [0.5, 2.2, 0]}, prog(t, a, tOver - a)); end(sPink); badge('WOVEN BY HAND', 540, 300, 90, L(13, 'weaves') - 0.05, t, {color: Y}); });
  fx(tSome + 0.3, 'ratchet', 0.5); fx(tSome + 1.3, 'slide', 0.5); fx(tSome + 2, 'click', 0.7);
  shot('field', tOver, (t, a) => { sp.set(1); st.sunAt(sPink, 0, 2, 0); st.move({p: [0, 3.6, 19], q: [0, 1.4, 0], fov: 34}, {p: [0, 3.4, 18], q: [0, 1.4, 0]}, prog(t, a, 3)); end(sPink);
    const k = pop(t, L(13, 'half') - 0.1), c = ctx; if (t > L(13, 'half') - 0.1) { c.save(); c.translate(540, 470); c.scale(k, k); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(-452, -132, 904, 264, 26); c.fill(); c.fillStyle = '#3aa655'; c.beginPath(); c.roundRect(-440, -120, 880, 240, 16); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 5; for (let i = 0; i <= 10; i++) { c.beginPath(); c.moveTo(-400 + i * 80, -120); c.lineTo(-400 + i * 80, 120); c.stroke(); } c.lineWidth = 9; c.beginPath(); c.moveTo(0, -120); c.lineTo(0, 120); c.stroke();
      const w = 472 * ease(t, L(13, 'half'), 0.7); c.lineCap = 'round'; c.strokeStyle = '#1b1830'; c.lineWidth = 34; c.beginPath(); c.moveTo(-400, 0); c.lineTo(-400 + w, 0); c.stroke(); c.strokeStyle = '#ffd23f'; c.lineWidth = 20; c.beginPath(); c.moveTo(-400, 0); c.lineTo(-400 + w, 0); c.stroke(); c.restore(); O.text('ONE SPLICE', 540, 270, 70, {scale: k}); O.pill('54 M FOR A 45 MM ROPE', 540, 670, 52, {scale: pop(t, L(13, 'field') - 0.1)}); } });
  fx(L(13, 'half'), 'slide', 0.7); fx(L(13, 'field'), 'ding', 0.5);
  shot('job', tThat13, (t, a) => { sp.set(1); splicer(t, 0.4, 1.5); R.root.position.z = 1.6; R.arms(0.3, 2.6, 0.2, 0.3); R.head.gaze(0, 0); R.head.mood(1, 0.4); R.root.rotation.y = 0; st.sunAt(sPink, 0, 2, 0); st.move({p: [1, 3.6, 12], q: [0.4, 2.9, 0], fov: 34}, {p: [0.8, 3.4, 11.2], q: [0.4, 2.9, 0]}, prog(t, a, 2)); end(sPink); O.pill('ROPE SPLICER', 540, 320, 96, {scale: pop(t, L(13, 'real') - 0.05), rot: -0.03}); });
  fx(L(13, 'real'), 'stamp', 1); fx(L(13, 'real') + 0.15, 'ding', 0.6);

  /* ================= 14 recap + loop ================= */
  const tB = L(14, 'a', 2) - 0.05, tC = L(14, 'a', 3) - 0.05, tD = L(14, 'and') - 0.05, tLoop = L(14, 'and', 2) - 0.05;
  shot('recap1', L(14) - 0.05, (t, a) => { lf.parts(5); lf.tens(0.6 + 0.4 * Math.sin((t - a) * 4)); lf.run(t * V); cw(lf.W(-1.2, H0 - 0.5, 0), [2.5, 2, 11.5], [2, 1.7, 10.5], prog(t, a, 2)); end(mt); label('A WHEEL THAT SLIDES', a + 0.1, t, 340, lf.bw0, [0, -0.25, 0.5], 70); });
  shot('recap2', tB, (t, a) => { big(t * 3, 0, 0.5 + 0.5 * Math.sin((t - a) * 7 - 1.2), sR2, BS, bs); st.move({p: [2, 7.2, 8.5], q: [0.2, 5.9, 0], fov: 34}, {p: [1.6, 6.9, 7.6], q: [0.2, 5.9, 0]}, prog(t, a, 2)); end(sR2); badge('A CLAMP THAT LETS GO', 540, 330, 76, a + 0.1, t, {color: Y}); });
  shot('recap3', tC, (t, a) => { into(sR3, BW); bw.set((t - a) * 2.2, 1, 0); st.move({p: [-2.5, 7, 15], q: [-0.6, 5.6, 0], fov: 34}, {p: [-2, 6.7, 14], q: [-0.6, 5.6, 0]}, prog(t, a, 2)); end(sR3); label("WON'T ROLL BACK", a + 0.1, t, 320, bw.dog, [0.6, 0, 0.2], 84); });
  shot('recap4', tD, (t, a) => { loopRun(t, 5); topv(t, a, 30); end(mt); badge('A ROPE WITH NO END', 540, 320, 84, a + 0.1, t, {color: Y}); });
  fx(L(14) + 0.1, 'slide', 0.6); fx(tB + 0.1, 'click', 0.9); fx(tC + 0.05, 'ratchet', 0.6); fx(tD + 0.1, 'whoosh', 0.5); hum.push({name: 'whir', a: tD, b: tLoop, gain: 0.6});
  shot('again', tLoop, (t, a) => { naive(0.7); R.head.mood(0.8, 0.2); const k = ease(t, a, duration - a - 0.05); cw(lf.W(2.6, H0 - 0.4, RW), [2.6, 2.2, 26], [1.5, 1.6, 23], k); end(mt); });
  fx(tLoop + 0.1, 'whoosh', 0.5);
  return film.done();
};
