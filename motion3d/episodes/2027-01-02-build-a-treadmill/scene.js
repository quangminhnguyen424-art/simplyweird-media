// "If you build a treadmill, don't forget the red clip": one living room, dad and his son, the treadmill grows a part each round.
import {THREE, clamp, lerp, prog, ease, spring, drop, rnd, mesh, group, box, cyl, ball} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {living} from '../../lib/props.js';
import {makeTread, bottle, rag, TOP0} from './tread.js';

export const build = (st, words) => {
  const PI = Math.PI;
  const pl = st.scene('#f3d9a6', '#fff1d6', {area: 9, dir: [4, 10, 7]}), R = living(pl); R.userData.rug.visible = false;
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 6}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], sepia: ['#8a6a48', '#e6cfa0', 0xb89468], rose: ['#8a3560', '#e07a8f', 0xb04f72], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], green: ['#2f7a4a', '#8fd18a', 0x4f9a5c], red: ['#7a1f2a', '#d8574a', 0x9a2f3a]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); };

  const T = makeTread(pl), tr = T.root, TZ = 0.5;
  const T2 = makeTread(pl); T2.parts(0); T2.root.scale.setScalar(0.42);
  const dad = makeCamper(pl, {coat: 0x3f8fe0, hat: 0xd8574a}), dd = dad.root; dd.scale.setScalar(0.78);
  const kid = makeCamper(pl, {coat: 0x35c26b, hat: 0xffd23f}), kd = kid.root; kd.scale.setScalar(0.46);
  const stool = group(pl, {p: [-1.35, 0, TZ + 0.9]}); mesh(cyl(0.3, 0.3, 0.08, 22), 0x8a5a3a, {parent: stool, p: [0, 0.9, 0]}); for (const a of [0, 2.1, 4.2]) mesh(cyl(0.035, 0.035, 0.9, 10), 0x6b4229, {parent: stool, p: [Math.cos(a) * 0.2, 0.45, Math.sin(a) * 0.2]});
  const btl = bottle(pl), wipe = rag(pl);
  const heat = mesh(new THREE.PlaneGeometry(0.9, 2.1), 0xff5a2a, {parent: tr, p: [0, TOP0 + 0.012, 0], r: [-PI / 2, 0, 0], opacity: 0.0, glow: 1}); heat.material = heat.material.clone();
  const sparks = []; for (let i = 0; i < 14; i++) sparks.push(mesh(ball(0.025, 8, 6), 0xffd23f, {parent: pl, glow: 1, line: 0, shadow: false}));
  const ex = [dd, kd, btl, wipe, T2.root, stool, ...sparks];

  const put = (s) => { if (tr.parent !== s) s.add(tr); tr.visible = true; };
  const atRoom = () => { put(pl); tr.position.set(0, 0, TZ); tr.rotation.set(0, 0, 0); st.sunAt(pl, 0, 1, TZ); };
  const atLab = (ry = 0.6) => { put(lab); tr.position.set(0, 0, 0); tr.rotation.set(0, ry, 0); st.sunAt(lab, 0, 1, 0); };
  const pose = (c, x, z, ry, o = {}) => { c.root.visible = true; c.root.position.set(x, o.y || 0, z); c.root.rotation.set(0, ry, 0); c.body.rotation.set(o.lean || 0, 0, o.tilt || 0); c.stand(); c.arms(o.l ?? 0.15, o.r ?? 0.15, o.fl || 0, o.fr || 0); c.head.mood(o.m || 0, o.open || 0); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, 0, 0); };
  /** dad on the belt at local z, running with phase ph (k = stride). */
  const onBelt = (ph, k, o = {}) => { const bob = k > 0 ? Math.abs(Math.sin(ph)) * 0.05 * k / 0.6 : 0; pose(dad, (o.x || 0), TZ + (o.z ?? -0.15), (o.ry || 0), {y: TOP0 + bob + (o.y || 0), fl: 0.9 * k * Math.sin(ph), fr: -0.9 * k * Math.sin(ph), l: 0.2, r: 0.2, lean: 0.12 * k, ...o}); if (k > 0) dad.walk(ph, k); };
  /** dad flies off the back into the couch, u 0..1 */
  const flyBack = (u, o = {}) => { const z = lerp(TZ - 0.15, -2.35, u), y = lerp(TOP0, 0.95, u) + 1.0 * Math.sin(u * PI) * 0.6; pose(dad, 0, z, 0, {y, lean: -0.5 - 0.8 * u, l: 1.2, r: 1.2, fl: 1.6, fr: 1.6, m: -1, open: 0.8, ...o}); dad.legs.forEach((l) => (l.rotation.x = -0.8 - 0.6 * u)); };
  const ZOOM = {};
  const F = makeFilm(st, words, {zoom: ZOOM, z0: 1.7, reset: () => {
    ex.forEach((x) => (x.visible = false)); T.parts(7); T.run(0); T.setDial(0.25); T.bolt.rotation.x = 0; heat.material.opacity = 0; tr.visible = false; T.pins.forEach((p) => p.g.position.y = 0.3); T.belt.visible = true; T.belt.position.y = 0; T.deck.position.y = 0; T.motor.position.x = 0; T.deck.position.x = 0;
    R.userData.couch.position.set(0, 0, -2.7);
  }});
  const {L, shot, fx, hum, label, badge, O} = F, mv = (a, b, u, sh = 0, t = 0) => st.move({fov: 30, ...a}, {fov: 30, ...b}, u, sh, t);
  const pop = (o, t, a) => { const q = clamp(spring(t, a, 2.4, 8), 0, 1.2); o.visible = q > 0.02; o.scale.setScalar(Math.max(0.01, q)); };
  const mark = (ok, x, y, a, t) => O.mark(ok, x, y, 70, clamp(spring(t, a, 2.4, 8), 0, 1.2));
  const W = (o, off = [0, 0, 0]) => { o.updateMatrixWorld(true); return o.localToWorld(new THREE.Vector3(...off)); };
  const roomCam = {p: [3.6, 2.3, 4.9], q: [0, 0.85, TZ - 0.2]};

  /* ---------- parts strip ---------- */
  const U = [L(1, 'drive'), L(2, 'speed', 2), L(3, 'slick'), L(4, 'cushioning'), L(5, 'belt'), L(6, 'handrails'), L(7, 'safety')];
  const icon = (c, i) => {
    c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#1b1830'; c.fillStyle = '#1b1830';
    if (i === 0) { c.beginPath(); c.arc(-12, 6, 14, 0, 7); c.stroke(); c.beginPath(); c.arc(16, -8, 8, 0, 7); c.stroke(); c.beginPath(); c.moveTo(-12, -8); c.lineTo(16, -16); c.moveTo(-12, 20); c.lineTo(16, 0); c.stroke(); }
    else if (i === 1) { c.beginPath(); c.arc(0, 6, 22, PI, 0); c.stroke(); c.beginPath(); c.moveTo(0, 6); c.lineTo(14, -10); c.stroke(); }
    else if (i === 2) { c.fillRect(-26, 2, 52, 10); for (const x of [-14, 4, 18]) { c.beginPath(); c.moveTo(x, -18); c.lineTo(x + 4, -8); c.stroke(); } }
    else if (i === 3) { c.fillRect(-26, -14, 52, 8); for (const x of [-16, 16]) { c.beginPath(); c.arc(x, 8, 8, 0, 7); c.fill(); } }
    else if (i === 4) { c.beginPath(); for (let k = 0; k < 6; k++) { const a = k / 6 * PI * 2; c.lineTo(Math.cos(a) * 18, Math.sin(a) * 18); } c.closePath(); c.stroke(); c.fillRect(-3, -10, 6, 20); }
    else if (i === 5) { c.beginPath(); c.moveTo(-24, 18); c.lineTo(-24, -14); c.lineTo(20, -14); c.moveTo(20, -20); c.lineTo(20, 18); c.stroke(); }
    else { c.fillStyle = '#d8574a'; c.beginPath(); c.arc(-6, -4, 15, 0, 7); c.fill(); c.strokeStyle = '#d8574a'; c.beginPath(); c.moveTo(4, 6); c.quadraticCurveTo(18, 22, 26, 4); c.stroke(); }
  };
  const strip = (t) => {
    const c = O.c;
    U.forEach((u, i) => {
      const x = 540 + (i - 3) * 132, y = 168, on = t >= u, k = on ? clamp(spring(t, u, 2.4, 8), 0, 1.25) : 1;
      c.save(); c.translate(x, y); c.scale(on ? 0.8 + 0.2 * k : 0.8, on ? 0.8 + 0.2 * k : 0.8);
      c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 4, 58, 0, 7); c.fill();
      c.fillStyle = on ? '#ffd23f' : '#8f8ab0'; c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fill();
      if (!on) c.filter = 'blur(7px)'; icon(c, i); c.filter = 'none';
      if (!on) { c.font = '800 54px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('?', 0, 4); }
      c.restore();
    });
  };
  let curT = 0;
  const end = (s) => { st.draw(s); st.vignette(); strip(curT); };

  /* ---------- 0 a rug over two rolling pins ---------- */
  const c0 = {p: [3.0, 2.4, 4.6], q: [0, 0.35, TZ]};
  const hook = (t, a, b) => { atRoom(); T.parts(0); T.pins.forEach((p, i) => { p.g.position.y = 0.3 + 1.6 * drop(t, a + i * 0.15, 0.35); }); T.belt.position.y = 1.8 * drop(t, b, 0.4); };
  shot('hook', 0, (t) => { hook(t, L(0, 'two') - 0.2, L(0, 'lay') + 0.15); mv(c0, {...c0, p: [2.7, 2.2, 4.2]}, prog(t, 0, 3.4)); end(pl); badge('TREADMILL?', 540, 380, 110, L(0, 'treadmill'), t, {color: '#ffd23f'}); });
  fx(L(0, 'lay') + 0.5, 'slide', 0.5); fx(L(0, 'two') + 0.15, 'tink', 0.5); fx(L(0, 'rolling') + 0.1, 'tink', 0.5); fx(L(0, 'treadmill'), 'ding', 0.5);

  /* ---------- 1 nothing moves -> motor on the front roller ---------- */
  const t1 = L(1), t1a = L(1, 'a'), t1s = L(1, 'so'), t1d = L(1, 'and', 2), t1t = L(1, "that's");
  shot('stepon', t1 - 0.05, (t) => { atRoom(); T.parts(0); const u = ease(t, t1 + 0.2, 0.7); const x = lerp(1.6, 0, u), y = TOP0 * clamp((u - 0.4) / 0.4) + 0.25 * Math.sin(clamp((u - 0.3) / 0.6) * PI); pose(dad, x, TZ - 0.15, -PI / 2, {y, m: 0.5}); if (u < 0.99) dad.walk(t * 10, 0.5); if (t > L(1, 'nothing')) pose(dad, 0, TZ - 0.15, 0, {y: TOP0, m: -0.4, l: 0.5, r: 0.5, open: 0.3}); mv(roomCam, {...roomCam, p: [3.3, 2.1, 4.5]}, prog(t, t1, 3)); end(pl); badge('NOTHING MOVES', 540, 380, 96, L(1, 'nothing'), t, {color: '#ffffff'}); if (t > L(1, 'moves')) mark(false, 540, 520, L(1, 'moves'), t); });
  fx(L(1, 'steps'), 'thud', 0.5); fx(L(1, 'moves'), 'buzzer', 0.4);
  shot('push', t1a - 0.05, (t) => { atRoom(); T.parts(0); onBelt(t * 6, 0.35, {m: -0.6, lean: 0.25}); T.run(0.02 * Math.sin(t * 6)); const p = W(T.pins[0].g); mv({p: [2.6, 1.3, TZ + 2.4], q: [0, 0.6, TZ - 0.2]}, {p: [2.4, 1.25, TZ + 2.2], q: [0, 0.6, TZ - 0.2]}, prog(t, t1a, 2)); end(pl); badge("DOESN'T PULL ITSELF", 540, 380, 78, L(1, 'pull'), t, {color: '#ffffff'}); });
  fx(L(1, 'pull'), 'squeak', 0.4);
  shot('motor', t1s - 0.05, (t) => { mood('violet'); atLab(-0.9); T.parts(1); pop(T.motor, t, L(1, 'motor') - 0.1); T.vbelt.visible = t > L(1, 'front'); T.run(t > L(1, 'front') ? (t - L(1, 'front')) * 1.2 : 0); const p = W(T.motor); mv({p: [p.x - 2.6, 1.7, p.z + 1.6], q: [p.x * 0.5, 0.35, p.z * 0.6]}, {p: [p.x - 2.3, 1.6, p.z + 1.4], q: [p.x * 0.5, 0.35, p.z * 0.6]}, prog(t, t1s, 2.6)); end(lab); badge('MOTOR', 540, 380, 110, L(1, 'motor'), t, {color: '#ffd23f'}); badge('FRONT ROLLER', 540, 490, 84, L(1, 'front'), t, {color: '#ffffff'}); });
  fx(L(1, 'hook'), 'clank', 0.6); fx(L(1, 'motor'), 'pop', 0.5); hum.push({name: 'hum', a: L(1, 'front'), b: t1d, gain: 0.25});
  shot('drags', t1d - 0.05, (t) => { atRoom(); T.parts(1); T.run((t - t1d) * 1.1); onBelt(t * 7, 0.45, {m: 0.7}); mv(roomCam, {...roomCam, p: [3.4, 2.2, 4.6]}, prog(t, t1d, 3)); end(pl); badge('BACKWARDS', 540, 380, 100, L(1, 'backwards'), t, {color: '#ffd23f'}); });
  hum.push({name: 'hum', a: t1d, b: L(1, 'roller', 2) + 0.6, gain: 0.2}); fx(L(1, 'drags'), 'whoosh', 0.4);
  shot('drive', t1t - 0.05, (t) => { atRoom(); T.parts(1); T.run((t - t1d) * 1.1); onBelt(t * 7, 0.45, {m: 0.7}); const p = W(T.pulley); mv({p: [p.x + 1.9, 0.9, p.z + 0.9], q: [p.x - 0.5, 0.35, p.z - 0.5]}, {p: [p.x + 1.75, 0.86, p.z + 0.8], q: [p.x - 0.5, 0.35, p.z - 0.5]}, prog(t, t1t, 1.4)); end(pl); label('DRIVE ROLLER', L(1, 'drive'), t, 1250, T.pins[0].g, [0.3, 0, 0], 82); });
  fx(L(1, 'drive'), 'pop', 0.6);

  /* ---------- 2 one speed: everything -> dial ---------- */
  const t2 = L(2), t2d = L(2, 'dad'), t2s = L(2, 'so'), t2t = L(2, "that's");
  shot('onespeed', t2 - 0.05, (t) => { atRoom(); T.parts(1); T.run((t - t2) * 4); onBelt(t * 16, 0.8, {m: -0.9, open: 0.6, lean: 0.35}); const p = W(T.motor); mv({p: [3.2, 2.3, TZ + 4.4], q: [0.1, 1.0, TZ + 0.1]}, {p: [3.0, 2.25, TZ + 4.1], q: [0.1, 1.0, TZ + 0.1]}, prog(t, t2, 2), t > L(2, 'everything') ? 0.02 : 0, t); end(pl); badge('ONE SPEED:', 540, 380, 92, L(2, 'one'), t, {color: '#ffffff'}); badge('EVERYTHING', 540, 490, 110, L(2, 'everything'), t, {color: '#ff5a5a'}); });
  hum.push({name: 'jet', a: t2, b: t2s, gain: 0.25}); fx(L(2, 'everything'), 'sting', 0.5);
  const flyA = L(2, 'shoots');
  shot('shoots', t2d - 0.05, (t) => { atRoom(); T.parts(1); T.run((t - t2) * 4); const u = ease(t, flyA - 0.1, 0.8); if (t < flyA - 0.1) onBelt(t * 16, 0.8, {m: -0.9, open: 0.6, lean: -0.2}); else flyBack(u); mv({p: [4.6, 2.0, 2.2], q: [0, 0.9, -0.9]}, {p: [4.4, 2.0, 1.8], q: [0, 0.9, -1.2]}, prog(t, t2d, 2), t > flyA + 0.7 && t < flyA + 1 ? 0.03 : 0, t); end(pl); });
  fx(flyA, 'whoosh', 0.7); fx(flyA + 0.7, 'thud', 0.8); fx(flyA + 0.75, 'boing', 0.4);
  shot('dial', t2s - 0.05, (t) => { mood('teal'); atLab(-0.5); T.parts(2); pop(T.dial, t, L(2, 'dial') - 0.1); T.setDial(lerp(0.05, 0.95, ease(t, L(2, 'sprint') - 0.4, 0.6)) * (t > L(2, 'slow') - 0.1 ? 1 : 0.05)); const p = W(T.dial); mv({p: [p.x - 0.9, p.y + 1.3, p.z + 1.0], q: p.toArray()}, {p: [p.x - 0.8, p.y + 1.15, p.z + 0.9], q: p.toArray()}, prog(t, t2s, 3)); end(lab); badge('SLOW WALK', 300, 520, 74, L(2, 'slow'), t, {color: '#ffffff'}); badge('SPRINT', 790, 520, 84, L(2, 'sprint'), t, {color: '#ffd23f'}); });
  fx(L(2, 'dial'), 'pop', 0.5); fx(L(2, 'slow'), 'tick', 0.5); fx(L(2, 'sprint') - 0.2, 'ratchet', 0.5);
  shot('speed', t2t - 0.05, (t) => { atRoom(); T.parts(2); T.setDial(0.45); T.run((t - t2t) * 2); onBelt(t * 10, 0.6, {m: 0.8}); const p = W(T.dial); mv({p: [p.x + 2.2, p.y + 1.1, p.z + 2.0], q: [0, 0.8, TZ - 0.1]}, {p: [p.x + 2.0, p.y + 1.05, p.z + 1.8], q: [0, 0.8, TZ - 0.1]}, prog(t, t2t, 1.4)); end(pl); label('SPEED CONTROL', L(2, 'speed', 2), t, 1250, T.dial, [0, 0.05, 0], 80); });
  fx(L(2, 'speed', 2), 'pop', 0.6);

  /* ---------- 3 the rug sags -> board -> heat -> silicone ---------- */
  const t3 = L(3), t3s = L(3, 'so'), t3b = L(3, 'but', 2), t3w = L(3, 'so', 2), t3t = L(3, "that's");
  const lowCam = (t, a) => mv({p: [4.2, 1.4, TZ + 1.8], q: [0, 0.75, TZ - 0.1]}, {p: [4.0, 1.35, TZ + 1.7], q: [0, 0.75, TZ - 0.1]}, prog(t, a, 3));
  shot('sag', t3 - 0.05, (t) => { atRoom(); T.parts(2); T.run((t - t3) * 1.5); const ph = t * 8; onBelt(ph, 0.5, {m: -0.5, y: -0.24 * ease(t, L(3, 'sags') - 0.3, 0.4)}); T.sag(0.26 * ease(t, L(3, 'sags') - 0.3, 0.4), -0.15); lowCam(t, t3); end(pl); badge('SAGS', 540, 380, 110, L(3, 'sags'), t, {color: '#ffd23f'}); if (t > L(3, 'floor')) badge('THUMP', 540, 500, 84, L(3, 'floor'), t, {color: '#ffffff'}); });
  fx(L(3, 'sinks'), 'thud', 0.5); fx(L(3, 'floor'), 'thud', 0.6); fx(L(3, 'floor') + 0.35, 'thud', 0.5);
  shot('board', t3s - 0.05, (t) => { mood('sepia'); atLab(-PI / 2); T.parts(3); T.frame.visible = false; T.deck.position.x = lerp(-2.4, 0, ease(t, L(3, 'slide') - 0.1, 0.6)); mv({p: [0.3, 1.6, 3.4], q: [0, 0.3, 0]}, {p: [0.3, 1.5, 3.1], q: [0, 0.3, 0]}, prog(t, t3s, 2.4)); end(lab); badge('BOARD', 540, 380, 110, L(3, 'board'), t, {color: '#ffd23f'}); });
  fx(L(3, 'slide'), 'slide', 0.6); fx(L(3, 'underneath'), 'clank', 0.4);
  shot('heat', t3b - 0.05, (t) => { atRoom(); T.parts(3); T.shine.visible = false; T.run((t - t3b) * 1.6); onBelt(t * 9, 0.5, {m: -0.3}); heat.material.opacity = 0.55 * ease(t, L(3, 'heats') - 0.2, 0.8); const g = t > L(3, 'groans'); T.motor.position.x = g ? 0.02 * Math.sin(t * 60) : 0; const p = W(T.motor); mv({p: [2.8, 2.0, TZ + 3.8], q: [0.1, 0.75, TZ + 0.2]}, {p: [2.6, 1.95, TZ + 3.5], q: [0.1, 0.75, TZ + 0.2]}, prog(t, t3b, 3)); end(pl); badge('RUB', 540, 380, 100, L(3, 'rubs'), t, {color: '#ffffff'}); badge('HOT!', 540, 490, 110, L(3, 'heats'), t, {color: '#ff5a5a'}); });
  hum.push({name: 'scrape', a: L(3, 'rubs'), b: t3w, gain: 0.25}); fx(L(3, 'heats'), 'sizzle', 0.5); fx(L(3, 'groans'), 'groan', 0.7);
  shot('wipe', t3w - 0.05, (t) => { mood('sepia'); atLab(-PI / 2); T.parts(3); T.belt.visible = false; T.pins.forEach((p) => (p.g.visible = true)); const k = ease(t, L(3, 'wipe'), 1.2); T.shine.visible = k > 0.02; T.shine.scale.set(1, Math.max(0.01, k), 1); T.shine.position.z = (1 - k) * 0.9; const wz = lerp(0.9, -0.9, k); wipe.visible = true; lab.add(wipe); const w = W(tr, [0.15 * Math.sin(t * 14), TOP0 + 0.02, wz]); wipe.position.copy(w); wipe.rotation.set(0, -1.2, 0); mv({p: [0.3, 1.9, 2.8], q: [0, 0.3, 0]}, {p: [0.3, 1.8, 2.5], q: [0, 0.3, 0]}, prog(t, t3w, 2.4)); end(lab); badge('SILICONE', 540, 380, 104, L(3, 'silicone'), t, {color: '#ffd23f'}); });
  fx(L(3, 'wipe'), 'swipe', 0.5); fx(L(3, 'wipe') + 0.5, 'swipe', 0.4); fx(L(3, 'silicone'), 'ding', 0.4);
  shot('deck', t3t - 0.05, (t) => { atRoom(); T.parts(3); T.run((t - t3t) * 1.8); onBelt(t * 9, 0.55, {m: 0.9}); lowCam(t, t3t); end(pl); label('SLICK DECK', L(3, 'slick'), t, 1250, T.deck, [0, 0.4, 0.3], 86); });
  fx(L(3, 'slick'), 'pop', 0.6);

  /* ---------- 4 knees pop -> rubber bumpers ---------- */
  const t4 = L(4), t4s = L(4, 'so'), t4t = L(4, "that's");
  shot('knees', t4 - 0.05, (t) => { atRoom(); T.parts(3); T.run((t - t4) * 1.8); const ph = t * 9; onBelt(ph, 0.55, {m: -0.8, open: 0.3}); const k = W(dad.legs[0], [0, -0.15, 0.1]); mv({p: [k.x + 2.2, k.y + 0.5, k.z + 2.0], q: k.toArray()}, {p: [k.x + 2.0, k.y + 0.45, k.z + 1.8], q: k.toArray()}, prog(t, t4, 2.4)); end(pl); badge('HARD', 540, 380, 100, L(4, 'hard'), t, {color: '#ffffff'}); for (let i = 0; i < 4; i++) { const a = L(4, 'popping') + i * 0.35 - 0.4; if (t > a && t < a + 0.5) O.text('POP!', 380 + (i % 2) * 320, 760 + (i % 3) * 120, 90, {color: '#ffd23f', scale: clamp(spring(t, a, 2.4, 8), 0, 1.2)}); } });
  for (let i = 0; i < 4; i++) fx(L(4, 'popping') + i * 0.35 - 0.4, 'crack', 0.5); fx(L(4, 'popcorn'), 'pops', 0.5);
  shot('bumpers', t4s - 0.05, (t) => { mood('blue'); atLab(-PI / 2); T.parts(4); T.belt.visible = false; const lift = 0.35 * (1 - ease(t, L(4, 'bumpers') + 0.2, 0.5)); T.deck.position.y = lift; T.bumpers.children.forEach((b, i) => { const q = clamp(spring(t, L(4, 'rubber') + i * 0.07, 2.4, 8), 0, 1.2); b.visible = q > 0.02; b.scale.setScalar(Math.max(0.01, q)); }); mv({p: [0.3, 0.75, 2.9], q: [0, 0.35, 0]}, {p: [0.3, 0.72, 2.6], q: [0, 0.35, 0]}, prog(t, t4s, 2.4)); end(lab); badge('RUBBER BUMPERS', 540, 380, 90, L(4, 'rubber'), t, {color: '#ffd23f'}); });
  for (let i = 0; i < 3; i++) fx(L(4, 'rubber') + i * 0.14, 'pop', 0.4); fx(L(4, 'bumpers') + 0.6, 'squish', 0.6);
  shot('cushion', t4t - 0.05, (t) => { atRoom(); T.parts(4); T.run((t - t4t) * 1.8); const ph = t * 9; T.deck.position.y = -0.02 * Math.abs(Math.sin(ph)); onBelt(ph, 0.55, {m: 1}); lowCam(t, t4t); end(pl); label('CUSHIONING', L(4, 'cushioning'), t, 1250, T.bumpers.children[4], [0, 0, 0], 86); });
  fx(L(4, 'cushioning'), 'pop', 0.6);

  /* ---------- 5 belt walks off -> tracking bolt, quarter turn ---------- */
  const t5 = L(5), t5s = L(5, 'so'), t5q = L(5, 'a', 2), t5t = L(5, "that's");
  const topCam = (t, a) => mv({p: [0.9, 4.4, TZ + 3.2], q: [0, 0.2, TZ - 0.4]}, {p: [0.85, 4.2, TZ + 3.0], q: [0, 0.2, TZ - 0.4]}, prog(t, a, 3));
  const scrapeAt = L(5, 'scrapes');
  shot('drift', t5 - 0.05, (t) => { atRoom(); T.parts(4); T.run((t - t5) * 1.8); const d = 0.14 * ease(t, t5 + 0.3, scrapeAt - t5 - 0.3); T.drift(d); onBelt(t * 9, 0.55, {m: t > scrapeAt ? -0.7 : 0.4}); if (t > scrapeAt) sparks.forEach((s, i) => { const v = ((t - scrapeAt) * 2 + rnd(i)) % 1; s.visible = true; s.position.set(0.62 + v * 0.3, TOP0 + v * 0.3 * (1 - v) * 2, TZ - 1 + rnd(i + 5) * 2); }); topCam(t, t5); end(pl); badge('WALKS OFF', 540, 380, 96, L(5, 'walks'), t, {color: '#ffffff'}); badge('SCRAPE!', 540, 490, 104, scrapeAt, t, {color: '#ff5a5a'}); });
  hum.push({name: 'scrape', a: scrapeAt, b: t5s, gain: 0.3});
  shot('bolt', t5s - 0.05, (t) => { mood('green'); atLab(PI); T.parts(5); pop(T.bolt, t, L(5, 'bolt') - 0.1); const p = W(T.bolt); mv({p: [p.x - 1.8, p.y + 1.0, p.z + 1.7], q: p.toArray()}, {p: [p.x - 1.6, p.y + 0.9, p.z + 1.5], q: p.toArray()}, prog(t, t5s, 2.4)); end(lab); badge('BACK ROLLER', 540, 380, 92, L(5, 'back'), t, {color: '#ffd23f'}); });
  fx(L(5, 'bolt'), 'pop', 0.5); fx(L(5, 'back') + 0.2, 'clank', 0.4);
  shot('quarter', t5q - 0.05, (t) => { atRoom(); T.parts(5); T.run((t - t5) * 1.8); const k = ease(t, L(5, 'turn') - 0.15, 0.4); T.bolt.rotation.x = -k * PI / 2; T.drift(0.14 * (1 - ease(t, L(5, 'steers'), L(5, 'middle') - L(5, 'steers') + 0.3))); onBelt(t * 9, 0.55, {m: 0.6}); const p = W(T.bolt); const u = prog(t, t5q, L(5, 'steers') - t5q); mv({p: [p.x + 1.6, p.y + 0.9, p.z - 1.4], q: p.toArray()}, {p: [0.9, 4.4, TZ + 3.2], q: [0, 0.2, TZ - 0.4]}, ease(u, 0.6, 0.4)); end(pl); badge('1/4 TURN', 540, 380, 110, L(5, 'quarter'), t, {color: '#ffd23f'}); badge('BACK TO THE MIDDLE', 540, 490, 76, L(5, 'middle'), t, {color: '#ffffff'}); });
  fx(L(5, 'turn'), 'ratchet', 0.6); fx(L(5, 'middle'), 'ding', 0.5);
  shot('tracking', t5t - 0.05, (t) => { atRoom(); T.parts(5); T.run((t - t5) * 1.8); onBelt(t * 9, 0.55, {m: 0.9}); topCam(t, t5t); end(pl); label('BELT TRACKING', L(5, 'belt'), t, 1250, T.bolt, [0, 0, 0], 80); });
  fx(L(5, 'belt'), 'pop', 0.6);

  /* ---------- 6 water bottle wobble -> handrails ---------- */
  const t6 = L(6), t6s = L(6, 'so'), t6g = L(6, 'something'), wob = L(6, 'wobbles');
  const btlAt = (x, y, z) => { btl.visible = true; btl.position.set(x, y, z); btl.rotation.set(0, 0, 0); };
  shot('reach', t6 - 0.05, (t) => { atRoom(); T.parts(5); T.rails.visible = false; T.run((t - t6) * 1.8); const r = ease(t, L(6, 'reaches') - 0.1, 0.6), w = t > wob ? Math.sin((t - wob) * 14) * 0.25 * Math.exp(-0.8 * (t - wob)) : 0; stool.visible = true; onBelt(t * 9, 0.55, {x: -0.12 * r, tilt: -0.35 * r + w, l: 0.2 + 1.1 * r, fl: 1.2 * r, m: t > wob ? -0.9 : 0.3, open: t > wob ? 0.6 : 0}); btlAt(-1.35, 0.94, TZ + 0.9); mv({p: [2.4, 2.3, 4.8], q: [-0.5, 0.9, TZ]}, {p: [2.2, 2.2, 4.5], q: [-0.5, 0.9, TZ]}, prog(t, t6, 2.4)); end(pl); badge('WOBBLE', 540, 380, 104, wob, t, {color: '#ff5a5a'}); });
  fx(L(6, 'bottle'), 'slide', 0.3); fx(wob, 'boing', 0.5); fx(wob + 0.4, 'squeak', 0.4);
  shot('rails', t6s - 0.05, (t) => { mood('rose'); atLab(-0.6); T.parts(6); pop(T.rails, t, L(6, 'rails') - 0.1); mv({p: [-3.4, 2.8, 4.0], q: [0, 0.7, 0]}, {p: [-3.1, 2.6, 3.7], q: [0, 0.7, 0]}, prog(t, t6s, 2.4)); end(lab); badge('BOTH SIDES', 540, 380, 100, L(6, 'both'), t, {color: '#ffd23f'}); });
  fx(L(6, 'rails'), 'clank', 0.6); fx(L(6, 'sides'), 'clank', 0.5);
  shot('grab', t6g - 0.05, (t) => { atRoom(); T.parts(6); T.run((t - t6) * 1.8); onBelt(t * 9, 0.4, {r: 0.5, fr: 0.7, l: 0.2, fl: 2.4, m: 1}); btlAt(-0.25, TOP0 + 1.25, TZ + 0.05); mv({p: [3.0, 2.2, 4.2], q: [0.2, 1.0, TZ]}, {p: [2.8, 2.1, 3.9], q: [0.2, 1.0, TZ]}, prog(t, t6g, 2)); end(pl); label('HANDRAILS', L(6, 'handrails'), t, 1250, T.rails.children[0], [0, 0.4, 0], 86); });
  fx(L(6, 'grab'), 'gulp', 0.5); fx(L(6, 'handrails'), 'pop', 0.6);

  /* ---------- 7 trip -> 22,000 ER visits -> safety key ---------- */
  const t7 = L(7), t7a = L(7, 'and'), t7i = L(7, 'in'), t7s = L(7, 'so'), t7o = L(7, 'one', 3), t7h = L(7, 'he', 2), t7t = L(7, "that's");
  const tripA = L(7, 'trips'), throwA = L(7, 'throws');
  shot('trip', t7 - 0.05, (t) => { atRoom(); T.parts(6); T.run((t - t7) * 2.4); if (t < tripA) onBelt(t * 11, 0.6, {m: 0.6}); else { const k = ease(t, tripA, 0.3); pose(dad, 0, TZ - 0.15 - 0.4 * k, 0, {y: TOP0, lean: 0.7 * k, l: 1, r: 1, fl: 1.8, fr: 1.8, m: -0.9, open: 0.7}); dad.legs[0].rotation.x = -0.9 * k; } mv(roomCam, {...roomCam, p: [3.2, 2.1, 4.4]}, prog(t, t7, 2.6)); end(pl); badge('TRIP!', 540, 380, 110, tripA, t, {color: '#ff5a5a'}); });
  fx(tripA, 'thud', 0.6); fx(tripA + 0.1, 'squeak', 0.4);
  shot('keepsgoing', t7a - 0.05, (t) => { atRoom(); T.parts(6); T.run((t - t7) * 2.4); if (t < throwA) { const k = ease(t, t7a, throwA - t7a); pose(dad, 0, TZ - 0.55 - 0.4 * k, 0, {y: TOP0 + 0.05, lean: -0.3, l: 1, r: 1, fl: 1.8, fr: 1.8, m: -1, open: 0.8}); dad.legs.forEach((l) => (l.rotation.x = -0.6)); } else flyBack(ease(t, throwA, 0.7)); mv({p: [4.6, 2.0, 2.2], q: [0, 0.9, -0.9]}, {p: [4.4, 2.0, 1.8], q: [0, 0.9, -1.2]}, prog(t, t7a, 2.5), t > throwA + 0.6 && t < throwA + 0.9 ? 0.03 : 0, t); end(pl); badge('KEEPS GOING', 540, 380, 96, L(7, 'keeps'), t, {color: '#ffffff'}); });
  hum.push({name: 'hum', a: t7a, b: t7i, gain: 0.3}); fx(throwA, 'whoosh', 0.7); fx(throwA + 0.6, 'thud', 0.8); fx(throwA + 0.65, 'crash' in {} ? 'crash' : 'bang', 0.5);
  const n22 = (t) => Math.round(22000 * ease(t, L(7, 'twenty-two'), L(7, 'people') - L(7, 'twenty-two')));
  shot('stat', t7i - 0.05, (t) => { mood('red'); atLab(-0.6 + (t - t7i) * 0.15); T.parts(6); mv({p: [-2.8, 2.6, 3.6], q: [0, 0.6, 0]}, {p: [-2.5, 2.4, 3.2], q: [0, 0.6, 0]}, prog(t, t7i, 5)); end(lab); badge('IN ONE YEAR (USA)', 540, 380, 74, L(7, 'year'), t, {color: '#ffffff'}); if (t > L(7, 'twenty-two')) O.text((n22(t) >= 22000 ? '22,000+' : n22(t).toLocaleString('en-US')), 540, 560, 150, {color: '#ffd23f'}); badge('ER VISITS', 540, 700, 96, L(7, 'er'), t, {color: '#ffffff'}); badge('CPSC, 2019', 540, 1560, 52, L(7, 'treadmill'), t, {color: '#ffffff'}); });
  fx(L(7, 'twenty-two'), 'tick', 0.4); for (let i = 1; i < 6; i++) fx(L(7, 'twenty-two') + i * 0.18, 'tick', 0.3); fx(L(7, 'people'), 'stamp', 0.6); fx(L(7, 'er'), 'siren', 0.35);
  shot('clip', t7s - 0.05, (t) => { mood('rose'); atLab(-0.3); T.parts(7); pop(T.key, t, L(7, 'clip') - 0.1); const p = W(T.key); if (t > L(7, 'string')) { T.cordTo(p.clone().add(new THREE.Vector3(0.1, -0.05 - 0.6 * ease(t, L(7, 'string'), 0.5), 0.5 * ease(t, L(7, 'string'), 0.5)))); } mv({p: [p.x - 1.0, p.y + 0.7, p.z + 1.0], q: p.toArray()}, {p: [p.x - 0.9, p.y + 0.62, p.z + 0.88], q: p.toArray()}, prog(t, t7s, 2)); end(lab); badge('RED CLIP', 540, 380, 104, L(7, 'red'), t, {color: '#ff5a5a'}); badge('ON A STRING', 540, 490, 84, L(7, 'string'), t, {color: '#ffffff'}); });
  fx(L(7, 'clip'), 'clip', 0.6); fx(L(7, 'string'), 'pluck', 0.4);
  const shirt = () => W(dad.body, [0, 0.85, 0.42]);
  shot('shirt', t7o - 0.05, (t) => { atRoom(); T.parts(7); T.run((t - t7o) * 2); onBelt(t * 10, 0.5, {m: 0.7}); T.cordTo(shirt()); const p = W(T.key); mv({p: [p.x + 2.2, p.y + 1.0, p.z + 2.0], q: [0, p.y + 0.3, p.z - 0.8]}, {p: [p.x + 2.0, p.y + 0.95, p.z + 1.8], q: [0, p.y + 0.3, p.z - 0.8]}, prog(t, t7o, 2.4)); end(pl); badge('SHIRT', 300, 520, 84, L(7, 'shirt'), t, {color: '#ffffff'}); badge('KEY', 780, 520, 90, L(7, 'key'), t, {color: '#ffd23f'}); });
  fx(L(7, 'shirt'), 'clip', 0.5); fx(L(7, 'key'), 'click', 0.5);
  const fallA = L(7, 'falls'), popA = L(7, 'pops'), stopA = L(7, 'stops');
  const vAt = (t) => t < popA ? 2 : 2 * Math.max(0, 1 - (t - popA) / 0.5);
  const dist = (t) => { let d = 0; for (let x = t7h; x < t; x += 0.02) d += vAt(x) * 0.02; return d; };
  shot('falls', t7h - 0.05, (t) => { atRoom(); T.parts(7); T.run(dist(t)); const k = ease(t, fallA - 0.1, 0.5); if (k <= 0) onBelt(t * 10, 0.5, {m: 0.5}); else { pose(dad, 0, TZ - 0.15 - 0.6 * k, 0, {y: TOP0 + 0.05 * (1 - k), lean: -0.4 * k, l: 0.9, r: 0.9, fl: 1.4, fr: 1.4, m: -0.8, open: 0.6}); dad.legs.forEach((l) => (l.rotation.x = -0.5 * k)); } if (t > popA) { const v = t - popA; T.key.position.set(-0.3 + 0.0, 0.64 + 0.5 * v - 2 * v * v * 0, 0.9 + 0.42 - 0.9 * clamp(v * 2)); const s = shirt(); T.cordTo(s); } else T.cordTo(shirt()); if (t > stopA) T.key.visible = false; mv({p: [3.4, 1.9, 3.6], q: [0, 0.8, TZ - 0.3]}, {p: [3.2, 1.85, 3.3], q: [0, 0.8, TZ - 0.3]}, prog(t, t7h, 2.6)); end(pl); badge('POP', 540, 380, 104, popA, t, {color: '#ffd23f'}); badge('STOP', 540, 490, 110, stopA, t, {color: '#ff5a5a'}); });
  fx(fallA, 'thud', 0.5); fx(popA, 'pop', 0.8); fx(stopA, 'powerdown', 0.7); hum.push({name: 'hum', a: t7h, b: popA + 0.3, gain: 0.25});
  shot('safety', t7t - 0.05, (t) => { mood('rose'); atLab(-0.3); T.parts(7); const p = W(T.key); T.cordTo(p.clone().add(new THREE.Vector3(0.1, -0.6, 0.5))); mv({p: [p.x - 0.9, p.y + 0.6, p.z + 0.9], q: p.toArray()}, {p: [p.x - 0.8, p.y + 0.55, p.z + 0.8], q: p.toArray()}, prog(t, t7t, 1.4)); end(lab); label('SAFETY KEY', L(7, 'safety'), t, 1250, T.key, [0, 0.05, 0], 88); });
  fx(L(7, 'safety'), 'pop', 0.6);

  /* ---------- 8 dad takes the key, the son can't start it -> loop ---------- */
  const t8 = L(8), t8b = L(8, 'because'), t8s = L(8, 'so');
  shot('takes', t8 - 0.05, (t) => { atRoom(); T.parts(7); const k = ease(t, L(8, 'takes') - 0.1, 0.5); pose(dad, 0.75, TZ + 1.25, -1.23, {r: 0.3, fr: 1.4 * (1 - k * 0.5), m: 0.9}); const h = W(dad.hands[1]), k0 = W(tr, [-0.3, 0.64, 1.62]); btl.visible = false; const keyP = k0.clone().lerp(h, k); T.key.visible = true; T.key.position.copy(tr.worldToLocal(keyP)); T.cord.visible = false; mv({p: [-2.0, 1.9, 4.9], q: [0.3, 0.9, TZ + 1.0]}, {p: [-1.8, 1.85, 4.6], q: [0.3, 0.9, TZ + 1.0]}, prog(t, t8, 2.4)); end(pl); badge('TAKES THE KEY', 540, 380, 92, L(8, 'takes'), t, {color: '#ffd23f'}); });
  fx(L(8, 'takes'), 'click', 0.6); fx(L(8, 'him'), 'coin', 0.4);
  shot('son', t8b - 0.05, (t) => { atRoom(); T.parts(7); T.key.visible = false; T.cord.visible = false; pose(kid, 0, TZ - 0.1, 0, {y: TOP0, m: t > L(8, 'start') ? -0.8 : 0.9, l: 0.3, r: 0.3, fr: t > L(8, 'without') ? 1.7 : 0.4}); pose(dad, -1.5, TZ + 1.2, 2.28, {m: 0.9, r: 0.5, fr: 1.3}); mv({p: [2.4, 1.7, 4.4], q: [-0.5, 0.7, TZ + 0.3]}, {p: [2.2, 1.6, 4.1], q: [-0.5, 0.7, TZ + 0.3]}, prog(t, t8b, 3)); end(pl); badge('NO KEY', 540, 380, 104, L(8, 'without'), t, {color: '#ffffff'}); badge("WON'T START", 540, 490, 100, L(8, 'start'), t, {color: '#ff5a5a'}); if (t > L(8, 'start') + 0.2) mark(false, 540, 620, L(8, 'start') + 0.2, t); });
  fx(L(8, 'without') + 0.2, 'click', 0.5); fx(L(8, 'without') + 0.5, 'click', 0.5); fx(L(8, 'start'), 'buzzer', 0.5);
  shot('end', t8s - 0.05, (t) => { atRoom(); T.parts(7); T.key.visible = false; T.cord.visible = false; const m = T2.root; m.visible = true; m.position.set(-1.9, 0, TZ + 1.5); m.rotation.set(0, 0.4, 0); T2.parts(0); T2.pins.forEach((p, i) => (p.g.position.y = 0.3 + 1.8 * drop(t, L(8, 'two') - 0.2 + i * 0.15, 0.35))); T2.belt.position.y = 2.2 * drop(t, L(8, 'rug') + 0.1, 0.4); pose(kid, -2.6, TZ + 1.1, 0.64, {m: 1, l: 0.5, r: 0.5, fl: 1.0, fr: 1.0}); mv({p: [0.6, 1.4, 4.4], q: [-1.6, 0.3, TZ + 1.5]}, {p: [0.2, 1.2, 3.9], q: [-1.8, 0.2, TZ + 1.5]}, prog(t, t8s, F.duration - t8s)); end(pl); });
  fx(L(8, 'lays') + 0.4, 'slide', 0.5); fx(L(8, 'two') + 0.15, 'tink', 0.5); fx(L(8, 'rolling') + 0.1, 'tink', 0.5);

  hum.push({name: 'musicA', a: 0, b: F.duration, gain: 1});
  const film = F.done(), fr0 = film.frame;
  film.frame = (t) => { curT = t; fr0(t); };
  return film;
};
