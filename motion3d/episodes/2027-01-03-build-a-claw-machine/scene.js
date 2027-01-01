// "If you build a claw machine, don't forget the weak grip": one playroom, you and your little brother, the machine grows a part each round.
import {THREE, clamp, lerp, prog, ease, spring, drop, rnd, mesh, group, box, cyl, ball} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {living} from '../../lib/props.js';
import {makeClaw, makeTongs, bear, FLOOR, TOPY, CH} from './claw.js';

export const build = (st, words) => {
  const PI = Math.PI;
  const pl = st.scene('#ffd23f', '#fff1d6', {area: 9, dir: [4, 10, 7]}), R = living(pl); R.userData.rug.visible = true;
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 6}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], green: ['#2f7a4a', '#8fd18a', 0x4f9a5c], red: ['#7a1f2a', '#d8574a', 0x9a2f3a], rose: ['#8a3560', '#e07a8f', 0xb04f72]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); };

  const TZ = 0.3, K = makeClaw(pl), kr = K.root; kr.position.set(0, 0, TZ);
  // toys: a pile plus the star bear B, all children of the machine root (local coords)
  const pile = group(kr), B = bear(kr, 0xb0703a, 1);
  const TOYC = [0xff6fa8, 0x4fb3ff, 0x35c26b, 0xffd23f, 0xa06cf0, 0xff8a3a];
  const pileSpots = [[0.32, -0.2], [0.05, -0.28], [-0.2, -0.22], [0.36, 0.12], [-0.05, 0.05], [0.22, 0.3], [-0.32, -0.02], [0.42, -0.34], [0.12, 0.18], [-0.12, -0.36]];
  const balls = pileSpots.map(([x, z], i) => i % 3 === 0 ? (() => { const b = bear(pile, TOYC[i % 6], 0.75); b.position.set(x, 0, z); b.rotation.y = rnd(i) * 2 - 1; return b; })() : mesh(ball(0.09, 18, 12), TOYC[i % 6], {parent: pile, p: [x, 0.09, z]}));
  const extra = [0, 1].map((i) => mesh(ball(0.09, 18, 12), TOYC[i + 2], {parent: kr}));
  const loot = group(pl); [0, 1, 2, 3, 4, 5, 6, 7].forEach((i) => { if (i % 2) mesh(ball(0.09, 18, 12), TOYC[i % 6], {parent: loot, p: [(i % 4) * 0.2 - 0.3, 0.09 + Math.floor(i / 4) * 0.16, Math.floor(i / 4) * 0.05]}); else { const b = bear(loot, TOYC[i % 6], 0.7); b.position.set((i % 4) * 0.2 - 0.3, Math.floor(i / 4) * 0.16, Math.floor(i / 4) * 0.05); } });
  const me = makeCamper(pl, {coat: 0x3f8fe0, hat: 0xd8574a}), md = me.root; md.scale.setScalar(0.66);
  const bro = makeCamper(pl, {coat: 0x35c26b, hat: 0xffd23f}), bd = bro.root; bd.scale.setScalar(0.5);
  const queue = [0xff6fa8, 0xa06cf0, 0xff8a3a, 0x4fb3ff, 0xe8433f].map((c, i) => { const q = makeCamper(pl, {coat: c, hat: TOYC[(i + 3) % 6]}); q.root.scale.setScalar(0.44 + 0.04 * rnd(i)); return q; });
  const stool = group(pl); mesh(cyl(0.28, 0.28, 0.07, 22), 0x8a5a3a, {parent: stool, p: [0, 0.42, 0]}); for (const a of [0, 2.1, 4.2]) mesh(cyl(0.035, 0.035, 0.42, 10), 0x6b4229, {parent: stool, p: [Math.cos(a) * 0.18, 0.21, Math.sin(a) * 0.18]});
  const T2 = makeTongs(pl), tStr = mesh(cyl(0.007, 0.007, 1, 6), 0xfaf3e4, {parent: pl, line: 0});
  const coins = group(pl); for (let i = 0; i < 10; i++) mesh(cyl(0.09, 0.09, 0.025, 20), 0xffd23f, {parent: coins, p: [rnd(i) * 0.02, 0.013 + i * 0.027, rnd(i + 3) * 0.02]});
  const ex = [md, bd, ...queue.map((q) => q.root), stool, T2.g, tStr, loot, coins, ...extra];

  const put = (s) => { if (kr.parent !== s) s.add(kr); kr.visible = true; };
  const atRoom = () => { put(pl); kr.position.set(0, 0, TZ); kr.rotation.set(0, 0, 0); st.sunAt(pl, 0, 1, TZ); };
  const atLab = (ry = 0.6) => { put(lab); kr.position.set(0, 0, 0); kr.rotation.set(0, ry, 0); st.sunAt(lab, 0, 1, 0); };
  const pose = (c, x, z, ry, o = {}) => { c.root.visible = true; c.root.position.set(x, o.y || 0, z); c.root.rotation.set(0, ry, 0); c.body.rotation.set(o.lean || 0, 0, o.tilt || 0); c.stand(); c.arms(o.l ?? 0.15, o.r ?? 0.15, o.fl || 0, o.fr || 0); c.head.mood(o.m || 0, o.open || 0); c.head.gaze(0, 0); c.head.blink(0); c.head.g.rotation.set(0, o.hy || 0, 0); };
  /** brother on the stool at the joystick, facing the machine (-z) */
  const atStick = (o = {}) => { stool.visible = true; stool.position.set(0.32, 0, TZ + 0.95); pose(bro, 0.32, TZ + 0.95, PI, {y: 0.45, fr: 1.15, r: 0.1, l: 0.3, ...o}); };
  const toyAt = (o, x, y, z) => { o.visible = true; if (o.parent !== kr) kr.add(o); o.position.set(x, y, z); };
  const W = (o, off = [0, 0, 0]) => { o.updateMatrixWorld(true); return o.localToWorld(new THREE.Vector3(...off)); };
  const GR = 0.66; // claw head height above the bear's feet when gripping
  const ZOOM = {hook: 1.9};
  const F = makeFilm(st, words, {zoom: ZOOM, z0: 1.6, reset: () => {
    ex.forEach((x) => (x.visible = false)); K.parts(7); K.at(0.15, -0.05, 1.9); K.open(1); K.power(0); K.beam.material.opacity = 1; K.knob.rotation.z = 0; kr.visible = false; K.glass.position.y = 0; K.base.scale.set(1, 1, 1); [K.rails, K.bridge, K.coil, K.timer, K.board].forEach((o) => o.scale.setScalar(1)); K.head.rotation.set(0, 0, 0); K.beam.scale.set(1, 1, 1); K.shaft.rotation.set(0, 0, 0); fld.forEach((r) => (r.visible = false)); K.panes.forEach((m) => (m.visible = true));
    pile.visible = true; pile.position.y = FLOOR; B.visible = true; if (B.parent !== kr) kr.add(B); B.position.set(0.12, FLOOR, -0.02); B.rotation.set(0, 0.3, 0); B.scale.setScalar(1);
  }});
  const {L, shot, fx, hum, label, badge, O} = F, mv = (a, b, u, sh = 0, t = 0) => st.move({fov: 30, ...a}, {fov: 30, ...b}, u, sh, t);
  const pop = (o, t, a) => { const q = clamp(spring(t, a, 2.4, 8), 0, 1.2); o.visible = q > 0.02; o.scale.setScalar(Math.max(0.01, q)); };
  const mark = (ok, x, y, a, t) => O.mark(ok, x, y, 70, clamp(spring(t, a, 2.4, 8), 0, 1.2));
  const playCam = {p: [-2.4, 2.2, TZ + 2.6], q: [0, 1.3, TZ]};
  const sideCam = (t, a, d = 3) => mv(playCam, {...playCam, p: [-2.2, 2.1, TZ + 2.4]}, prog(t, a, d));
  /** grip meter HUD (right edge) */
  const meter = (k, t, a, txt) => { if (t < a) return; const c = O.c, q = clamp(spring(t, a, 2.4, 8), 0, 1.15); c.save(); c.translate(960, 900); c.scale(q, q); c.fillStyle = '#1b1830'; c.fillRect(-48, -260, 96, 520); c.fillStyle = '#3a3660'; c.fillRect(-36, -248, 72, 496); c.fillStyle = k > 0.6 ? '#35c26b' : k > 0.3 ? '#ffd23f' : '#ff4b4b'; c.fillRect(-36, 248 - 496 * k, 72, 496 * k); c.restore(); O.text(txt, 960, 1200, 54, {color: '#ffffff', scale: q}); O.text('GRIP', 960, 600, 54, {color: '#ffd23f', scale: q}); };

  /* ---------- parts strip ---------- */
  const U = [L(1, 'gantry'), L(2, 'claw'), L(3, 'timer'), L(4, 'prize', 2), L(5, 'payout'), L(6, 'weak')];
  const icon = (c, i) => {
    c.lineWidth = 7; c.lineCap = c.lineJoin = 'round'; c.strokeStyle = '#1b1830'; c.fillStyle = '#1b1830';
    if (i === 0) { c.beginPath(); c.moveTo(-24, -14); c.lineTo(24, -14); c.moveTo(-24, -22); c.lineTo(-24, -6); c.moveTo(24, -22); c.lineTo(24, -6); c.moveTo(0, -14); c.lineTo(0, 10); c.stroke(); c.beginPath(); c.moveTo(-10, 22); c.lineTo(0, 10); c.lineTo(10, 22); c.stroke(); }
    else if (i === 1) { c.fillStyle = '#c87a3a'; c.fillRect(-12, -24, 24, 22); c.beginPath(); c.moveTo(0, -2); c.lineTo(-16, 22); c.moveTo(0, -2); c.lineTo(0, 24); c.moveTo(0, -2); c.lineTo(16, 22); c.stroke(); }
    else if (i === 2) { c.beginPath(); c.arc(0, 2, 22, 0, 7); c.stroke(); c.beginPath(); c.moveTo(0, 2); c.lineTo(0, -12); c.moveTo(0, 2); c.lineTo(10, 8); c.stroke(); }
    else if (i === 3) { c.fillRect(-26, -12, 8, 24); c.fillRect(18, -12, 8, 24); c.strokeStyle = '#ff3030'; c.beginPath(); c.moveTo(-18, 0); c.lineTo(18, 0); c.stroke(); }
    else if (i === 4) { c.font = '800 34px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('1/10', 0, 3); }
    else { c.beginPath(); c.moveTo(-12, -20); c.lineTo(-20, 14); c.moveTo(12, -20); c.lineTo(20, 14); c.stroke(); c.fillStyle = '#b0703a'; c.beginPath(); c.arc(0, 18, 9, 0, 7); c.fill(); }
  };
  const strip = (t) => {
    const c = O.c;
    U.forEach((u, i) => {
      const x = 540 + (i - 2.5) * 150, y = 168, on = t >= u, k = on ? clamp(spring(t, u, 2.4, 8), 0, 1.25) : 1;
      c.save(); c.translate(x, y); c.scale(on ? 0.85 + 0.2 * k : 0.85, on ? 0.85 + 0.2 * k : 0.85);
      c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 4, 58, 0, 7); c.fill();
      c.fillStyle = on ? '#ffd23f' : '#8f8ab0'; c.beginPath(); c.arc(0, 0, 52, 0, 7); c.fill();
      if (!on) c.filter = 'blur(7px)'; icon(c, i); c.filter = 'none';
      if (!on) { c.font = '800 54px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('?', 0, 4); }
      c.restore();
    });
  };
  let curT = 0;
  const end = (s) => { st.draw(s); st.vignette(); strip(curT); };

  /* ---------- 0 salad tongs on a string ---------- */
  shot('hook', 0, (t) => { atRoom(); K.parts(0); pile.position.y = 0; B.position.set(0.12, 0, -0.02);
    const d = ease(t, 0, 0.9), y = lerp(1.15, GR + 0.04, d), sw = 0.18 * Math.sin(t * 6) * Math.exp(-1.5 * t), x = lerp(-0.12, 0.12, d) + sw; K.hang(x, 4.2, -0.02, y); K.head.rotation.z = lerp(-0.6, 0, d) + sw; K.open(t < L(0, 'claw') ? 1 : 1 - ease(t, L(0, 'claw'), 0.25));
    if (t > L(0, 'machine')) { const u = ease(t, L(0, 'machine'), 0.6); K.hang(0.12, 4.2, -0.02, GR + 0.04 + 0.5 * u); B.position.set(0.12, 0.5 * u, -0.02); }
    pose(bro, 0.78, TZ + 0.5, -0.45, {m: t > 0.35 ? -1 : 0.2, open: t > 0.35 ? 0.9 : 0.3, l: 2.5, r: 2.5, fl: 0.3, fr: 0.3});
    mv({p: [0.15, 1.0, TZ + 2.4], q: [0.4, 0.68, TZ + 0.1]}, {p: [0.15, 0.97, TZ + 2.2], q: [0.4, 0.68, TZ + 0.1]}, prog(t, 0, 3.5)); end(pl);
    badge('CLAW MACHINE?', 540, 400, 104, L(0, 'claw'), t, {color: '#ffd23f'}); });
  fx(0.05, 'whoosh', 0.7); fx(0.45, 'clank', 0.5); fx(L(0, 'claw'), 'snap', 0.5); fx(L(0, 'machine') + 0.2, 'ding', 0.5);

  /* ---------- 1 brother yanks it out -> glass box + two rails = gantry ---------- */
  const t1 = L(1), t1f = L(1, 'free'), t1s = L(1, 'so'), t1h = L(1, 'hang'), t1w = L(1, 'forward'), t1t = L(1, "that's");
  shot('yank', t1 - 0.05, (t) => { atRoom(); K.parts(0); pile.position.y = 0; const lw = ease(t, L(1, 'lowers') - 0.2, 0.7); K.hang(0.12, 4.2, -0.02, lerp(1.6, GR + 0.02, lw)); K.open(1 - 0.5 * lw);
    const yk = ease(t, L(1, 'yanks') - 0.1, 0.35); B.position.set(lerp(0.12, 0.5, yk), lerp(0, 0.75, yk), lerp(-0.02, 0.45, yk));
    pose(bro, 0.55, TZ + 0.7, -0.6 + 0.2 * yk, {m: yk > 0.5 ? 1 : 0.4, l: 0.2, r: 0.3, fr: 0.9 + 0.7 * (1 - yk), fl: 0.2}); pose(me, -1.05, TZ + 0.4, 0.5, {m: yk > 0.5 ? -0.8 : 0.3, open: yk > 0.5 ? 0.5 : 0});
    mv({p: [-0.6, 1.3, TZ + 2.8], q: [0.25, 0.55, TZ + 0.2]}, {p: [-0.5, 1.25, TZ + 2.5], q: [0.25, 0.55, TZ + 0.2]}, prog(t, t1, 4)); end(pl); if (t > L(1, 'yanks')) badge('YANK!', 700, 520, 100, L(1, 'yanks'), t, {color: '#ffffff'}); });
  fx(L(1, 'lowers'), 'slide', 0.4); fx(L(1, 'yanks'), 'whoosh', 0.6); fx(L(1, 'out'), 'pop', 0.5);
  shot('free', t1f - 0.05, (t) => { atRoom(); K.parts(0); pile.position.y = 0; K.hang(0.12, 4.2, -0.02, GR + 0.3); K.open(0.6); B.visible = false;
    pose(bro, 0.45, TZ + 0.95, 0.15, {m: 1, open: 0.5, l: 0.5, r: 0.5, fl: 1.3, fr: 1.3}); B.visible = true; pl.add(B); B.position.set(0.45, 0.32, TZ + 1.18); B.rotation.set(0, 0, 0);
    mv({p: [0.7, 0.85, TZ + 2.7], q: [0.4, 0.55, TZ + 0.95]}, {p: [0.65, 0.8, TZ + 2.5], q: [0.4, 0.55, TZ + 0.95]}, prog(t, t1f, 1.4)); end(pl); badge('FREE TOY', 540, 420, 110, L(1, 'free'), t, {color: '#ffd23f'}); mark(false, 540, 580, L(1, 'toy'), t); });
  fx(L(1, 'free'), 'boing', 0.4); fx(L(1, 'toy'), 'buzzer', 0.45);
  shot('box', t1s - 0.05, (t) => { atRoom(); K.parts(1); K.rails.visible = K.bridge.visible = false; K.str.visible = false; K.head.visible = false; K.base.visible = false; K.stick.visible = K.btn.visible = false; K.chute.visible = false; pile.position.y = 0; B.position.set(0.12, 0, -0.02);
    const bb = ease(t, L(1, 'lock') - 0.1, 0.5), g = drop(t, L(1, 'glass') - 0.3, 0.4); K.base.visible = bb > 0.01; K.base.scale.set(1, Math.max(0.01, bb), 1); pile.position.y = FLOOR * bb; B.position.y = FLOOR * bb;
    K.glass.visible = t > L(1, 'glass') - 0.35; K.glass.position.y = lerp(3.0, 0, g); K.chute.visible = g > 0.99;
    pose(me, -1.05, TZ + 0.4, 0.5, {m: 0.6, r: 0.6, fr: 1.0}); mv({p: [2.6, 2.2, TZ + 3.4], q: [0, 1.0, TZ]}, {p: [2.4, 2.1, TZ + 3.1], q: [0, 1.0, TZ]}, prog(t, t1s, 2.4)); end(pl); badge('GLASS BOX', 540, 400, 100, L(1, 'glass'), t, {color: '#ffffff'}); });
  fx(L(1, 'lock'), 'click', 0.5); fx(L(1, 'glass') + 0.05, 'thud', 0.6); fx(L(1, 'box') + 0.4, 'clank', 0.5);
  shot('rails', t1h - 0.05, (t) => { mood('violet'); atLab(-0.5); K.parts(1); K.base.scale.set(1, 1, 1); K.glass.position.y = 0; pop(K.rails, t, L(1, 'two') - 0.1); pop(K.bridge, t, L(1, 'rails') - 0.1); K.bridge.scale.setScalar(1); K.bridge.visible = t > L(1, 'rails') - 0.1; K.rails.scale.setScalar(1);
    K.at(0.15, -0.05, lerp(2.0, 1.85, ease(t, L(1, 'tongs'), 0.4))); K.open(1); K.str.visible = K.head.visible = t > L(1, 'tongs') - 0.1;
    mv({p: [-2.2, 3.4, 2.6], q: [0, 2.0, 0]}, {p: [-2.0, 3.2, 2.4], q: [0, 2.0, 0]}, prog(t, t1h, 2.2)); end(lab); badge('TWO RAILS', 540, 400, 100, L(1, 'rails'), t, {color: '#ffd23f'}); });
  fx(L(1, 'two'), 'clank', 0.6); fx(L(1, 'rails'), 'clank', 0.6); fx(L(1, 'tongs'), 'tink', 0.4);
  const gp = (t) => { const w = [L(1, 'forward'), L(1, 'back'), L(1, 'left'), L(1, 'right')], v = [[0.1, 0.3], [0.1, -0.3], [-0.35, -0.3], [0.35, -0.3]]; let x = 0.1, z = 0; w.forEach((a, i) => { const k = ease(t, a - 0.1, 0.45); const px = i ? v[i - 1][0] : 0.1, pz = i ? v[i - 1][1] : 0; if (t > a - 0.1) { x = lerp(px, v[i][0], k); z = lerp(pz, v[i][1], k); } }); return [x, z]; };
  shot('fblr', t1w - 0.05, (t) => { atRoom(); K.parts(1); const [x, z] = gp(t); K.at(x, z, 1.9); K.open(1); atStick({fr: 1.15 + 0.2 * Math.sin(t * 6)}); K.shaft.rotation.set(0.3 * Math.sin(t * 6), 0, 0);
    mv({p: [-1.6, 4.0, TZ + 2.4], q: [0, 1.6, TZ - 0.1]}, {p: [-1.5, 3.8, TZ + 2.2], q: [0, 1.6, TZ - 0.1]}, prog(t, t1w, 2.6)); end(pl);
    [['FORWARD', 'forward'], ['BACK', 'back'], ['LEFT', 'left'], ['RIGHT', 'right']].forEach(([s, w], i) => { const a = L(1, w), b = [L(1, 'back'), L(1, 'left'), L(1, 'right'), t1t][i]; if (t > a && t < b + 0.05) badge(s, 540, 400, 110, a, t, {color: '#ffd23f'}); }); });
  hum.push({name: 'hum', a: t1w, b: t1t, gain: 0.22}); for (const w of ['forward', 'back', 'left', 'right']) fx(L(1, w), 'ratchet', 0.35);
  shot('gantry', t1t - 0.05, (t) => { atRoom(); K.parts(1); K.at(0.35, -0.3, 1.9); K.open(1); atStick({m: 0.9}); const p = W(K.bridge); mv({p: [-2.0, p.y + 1.1, p.z + 2.4], q: [0, p.y - 0.4, p.z]}, {p: [-1.85, p.y + 1.0, p.z + 2.2], q: [0, p.y - 0.4, p.z]}, prog(t, t1t, 1.3)); end(pl); label('GANTRY', L(1, 'gantry'), t, 1250, K.cart, [0, 0, 0], 92); });
  fx(L(1, 'gantry'), 'pop', 0.6);

  /* ---------- 2 nobody can squeeze the tongs -> claw coil ---------- */
  const t2 = L(2), t2s = L(2, 'so'), t2e = L(2, 'electricity'), t2p = L(2, 'it', 2), t2t = L(2, "that's");
  shot('squeeze', t2 - 0.05, (t) => { atRoom(); K.parts(1); const d = ease(t, t2 + 0.1, 0.6), up = ease(t, L(2, 'squeeze'), 0.6); K.at(0.12, -0.02, lerp(1.9, FLOOR + 0.6, d) + up * 0.6); K.open(1); atStick({m: t > L(2, 'tongs') ? -0.9 : 0.3, open: t > L(2, 'tongs') ? 0.5 : 0}); K.btn.position.y = 0.99 - (t > L(2, 'squeeze') && t < L(2, 'squeeze') + 0.2 ? 0.02 : 0);
    sideCam(t, t2, 2.6); end(pl); badge('NOTHING SQUEEZES', 540, 400, 90, L(2, 'squeeze'), t, {color: '#ffffff'}); if (t > L(2, 'tongs')) mark(false, 540, 540, L(2, 'tongs'), t); });
  fx(t2 + 0.2, 'slide', 0.4); fx(L(2, 'squeeze'), 'click', 0.5); fx(L(2, 'tongs'), 'buzzer', 0.45);
  shot('coil', t2s - 0.05, (t) => { mood('teal'); atLab(0.3); K.parts(2); K.at(0, 0, 1.75); K.open(1); pile.visible = false; B.visible = false; K.glass.visible = false; K.base.visible = false; K.stick.visible = K.btn.visible = false; K.chute.visible = false; K.rails.visible = false; pop(K.coil, t, L(2, 'coil') - 0.15); K.rod.visible = K.fingers[0].parent.visible = true;
    const p = W(K.head, [0, -0.15, 0]); mv({p: [p.x + 0.35, p.y + 0.15, p.z + 1.2], q: p.toArray()}, {p: [p.x + 0.3, p.y + 0.12, p.z + 1.05], q: p.toArray()}, prog(t, t2s, 1.6)); end(lab); badge('COIL', 540, 400, 120, L(2, 'coil'), t, {color: '#ffd23f'}); });
  fx(L(2, 'add'), 'whoosh', 0.3); fx(L(2, 'coil'), 'pop', 0.6);
  const fld = []; for (let i = 0; i < 6; i++) { const r = mesh(new THREE.TorusGeometry(0.16 + i * 0.05, 0.006, 6, 40), 0x7ff0ff, {parent: lab, line: 0, opacity: 0.0, glow: 1}); r.material = r.material.clone(); fld.push(r); }
  shot('magnet', t2e - 0.05, (t) => { mood('teal'); atLab(0.3); K.parts(2); K.at(0, 0, 1.75); pile.visible = false; B.visible = false; K.glass.visible = false; K.base.visible = false; K.stick.visible = K.btn.visible = false; K.chute.visible = false; K.rails.visible = false;
    const on = ease(t, L(2, 'electricity'), 0.4), snap = ease(t, L(2, 'snap') - 0.05, 0.12), pull = ease(t, L(2, 'pulls'), 0.3); K.power(on * (0.6 + 0.4 * Math.sin(t * 30) ** 2)); K.open(1 - Math.max(snap, 0.15 * pull));
    K.rod.position.y += 0.05 * pull; const hp = W(K.coil); fld.forEach((r, i) => { r.visible = t > L(2, 'magnet') - 0.2; r.position.copy(hp); r.rotation.set(PI / 2, 0, 0); r.scale.set(1, 1, 1 + i * 0.6); r.material.opacity = 0.55 * on * (0.5 + 0.5 * Math.sin(t * 8 - i)); });
    const p = W(K.head, [0, -0.2, 0]); mv({p: [p.x + 0.45, p.y + 0.55, p.z + 1.2], q: p.toArray()}, {p: [p.x + 0.38, p.y + 0.45, p.z + 1.0], q: p.toArray()}, prog(t, t2e, 4.5)); end(lab);
    if (t < L(2, 'it', 2)) badge('MAGNET', 540, 400, 110, L(2, 'magnet'), t, {color: '#7ff0ff'}); else if (t < L(2, 'three')) badge('PULLS THE ROD', 540, 400, 90, L(2, 'pulls'), t, {color: '#ffffff'}); else badge('SNAP!', 540, 400, 120, L(2, 'snap'), t, {color: '#ffd23f'}); });
  hum.push({name: 'buzz', a: t2e, b: t2t, gain: 0.18}); fx(L(2, 'electricity'), 'zap', 0.5); fx(L(2, 'pulls'), 'slide', 0.4); fx(L(2, 'snap'), 'snap', 0.7); fx(L(2, 'shut'), 'clank', 0.5);
  shot('clawcoil', t2t - 0.05, (t) => { atRoom(); K.parts(2); const g = ease(t, t2t + 0.05, 0.3), up = ease(t, L(2, 'claw') + 0.1, 0.6); K.at(0.12, -0.02, FLOOR + GR + 0.5 * up); K.open(1 - g); K.power(g); B.position.set(0.12, FLOOR + 0.5 * up, -0.02); atStick({m: 1, l: 1.2, fl: 2.2}); const p = W(K.head); mv({p: [p.x - 1.1, p.y + 0.2, p.z + 1.3], q: [p.x, p.y - 0.4, p.z]}, {p: [p.x - 1.0, p.y + 0.2, p.z + 1.2], q: [p.x, p.y - 0.4, p.z]}, prog(t, t2t, 1.4)); end(pl); label('CLAW COIL', L(2, 'claw'), t, 1250, K.coil, [0, 0, 0], 90); });
  fx(L(2, 'claw'), 'pop', 0.6); fx(t2t + 0.1, 'clank', 0.4);

  /* ---------- 3 ten minutes per grab -> line out the door -> 20 s timer ---------- */
  const t3 = L(3), t3l = L(3, 'and'), t3s = L(3, 'so'), t3t = L(3, "that's");
  shot('tenmin', t3 - 0.05, (t) => { atRoom(); K.parts(2); K.at(0.12 + 0.04 * Math.sin(t * 2.3), -0.02 + 0.04 * Math.sin(t * 1.7), 1.9); K.open(1); atStick({m: 0.1, fr: 1.15 + 0.08 * Math.sin(t * 9), hy: 0}); K.shaft.rotation.set(0.15 * Math.sin(t * 9), 0, 0.1 * Math.sin(t * 5));
    sideCam(t, t3, 3); end(pl); const mins = Math.min(10, Math.floor(ease(t, L(3, 'ten'), 1.2) * 10)); if (t > L(3, 'ten')) badge(`${mins} MIN`, 540, 400, 120, L(3, 'ten'), t, {color: '#ffd23f'}); });
  for (let i = 0; i < 6; i++) fx(L(3, 'ten') + i * 0.25, 'tick', 0.3); fx(L(3, 'grab'), 'ratchet', 0.3);
  shot('queue', t3l - 0.05, (t) => { atRoom(); K.parts(2); K.at(0.12, -0.02, 1.9); atStick({m: 0.2}); queue.forEach((q, i) => pose(q, 1.1 + i * 0.75, TZ + 1.2 + i * 0.08, -PI / 2 + 0.3, {m: -0.7 - 0.05 * i, l: i % 2 ? 0.6 : 0.2, tilt: 0.05 * Math.sin(t * 3 + i)}));
    mv({p: [0.6, 1.9, TZ + 6.4], q: [1.6, 0.9, TZ + 0.9]}, {p: [1.6, 1.9, TZ + 6.2], q: [2.4, 0.85, TZ + 0.9]}, prog(t, t3l, 2.4)); end(pl); badge('OUT THE DOOR', 540, 400, 100, L(3, 'door'), t, {color: '#ffffff'}); });
  hum.push({name: 'kids', a: t3l, b: t3s, gain: 0.25}); fx(L(3, 'door'), 'groan', 0.4);
  const tLeft = (t, a) => Math.max(0, 20 - Math.floor((t - a) * 4));
  shot('timer', t3s - 0.05, (t) => { mood('red'); atLab(0); K.parts(3); pile.visible = B.visible = false; K.at(0, 0, 1.9); pop(K.timer, t, L(3, 'coin') - 0.15); const p = W(K.timer); mv({p: [p.x + 0.35, p.y + 0.05, p.z + 1.1], q: p.toArray()}, {p: [p.x + 0.3, p.y + 0.05, p.z + 0.95], q: p.toArray()}, prog(t, t3s, 2.4)); end(lab);
    if (t > L(3, 'twenty')) { const c = st.px(K.tfc); O.text(String(tLeft(t, L(3, 'twenty'))), c[0], c[1], 170, {color: '#ff4b4b'}); } badge('20 SECONDS', 540, 400, 100, L(3, 'seconds'), t, {color: '#ffd23f'}); });
  fx(L(3, 'coin'), 'coin', 0.6); fx(L(3, 'twenty'), 'beep', 0.4); fx(L(3, 'seconds'), 'beep', 0.4);
  shot('timerlbl', t3t - 0.05, (t) => { atRoom(); K.parts(3); K.at(0.12 + 0.2 * Math.sin(t * 3), -0.02, 1.9); atStick({m: -0.5, open: 0.4, fr: 1.15 + 0.2 * Math.sin(t * 14)}); queue.forEach((q, i) => pose(q, 1.1 + i * 0.75, TZ + 1.2 + i * 0.08, -PI / 2 + 0.3, {m: 0.6})); const p = W(K.timer); mv({p: [p.x + 1.6, p.y - 0.2, p.z + 1.8], q: [p.x - 0.3, p.y - 0.5, p.z]}, {p: [p.x + 1.5, p.y - 0.2, p.z + 1.65], q: [p.x - 0.3, p.y - 0.5, p.z]}, prog(t, t3t, 1.3)); end(pl);
    const c = st.px(K.tfc); O.text(String(Math.max(0, 14 - Math.floor((t - t3t) * 4))), c[0], c[1], 64, {color: '#ff4b4b'}); label('TIMER', L(3, 'timer'), t, 1250, K.timer, [0, 0, 0], 96); });
  fx(L(3, 'timer'), 'pop', 0.6);

  /* ---------- 4 reaches up the hole -> chute past a light -> prize sensor ---------- */
  const t4 = L(4), t4r = L(4, 'he', 2), t4s = L(4, 'so'), t4e = L(4, 'every'), t4t = L(4, "that's");
  const dropAt = (t, a) => { // carried bear over the chute hole, then falls through and out the door
    const k = prog(t, a, 0.5); if (k <= 0) return; if (k < 0.65) { const y = lerp(FLOOR + 0.45, FLOOR - 0.5, (k / 0.65) ** 2); toyAt(B, CH[0], y, CH[1]); } else { const u = (k - 0.65) / 0.35; toyAt(B, CH[0], lerp(0.2, 0.0, u), lerp(0.62, 0.95, u)); } };
  shot('wins', t4 - 0.05, (t) => { atRoom(); K.parts(3); const mvk = ease(t, t4, 0.35); K.at(lerp(0.12, CH[0], mvk), lerp(-0.02, CH[1], mvk), FLOOR + GR + 0.45); K.power(1); const rel = L(4, 'wins') - 0.15; K.open(t > rel ? 1 : 0); B.position.set(K.pos.gx, FLOOR + 0.45, K.pos.gz); dropAt(t, rel);
    atStick({m: t > L(4, 'wins') ? 1 : 0.3, l: t > L(4, 'wins') ? 2.4 : 0.3, fl: 0.5}); mv({p: [-0.2, 1.5, TZ + 3.0], q: [-0.2, 0.9, TZ]}, {p: [-0.25, 1.45, TZ + 2.8], q: [-0.2, 0.9, TZ]}, prog(t, t4, 1)); end(pl); badge('WIN!', 540, 400, 120, L(4, 'wins'), t, {color: '#35c26b'}); });
  fx(L(4, 'wins') - 0.1, 'clank', 0.4); fx(L(4, 'wins') + 0.2, 'thud', 0.4); fx(L(4, 'wins') + 0.3, 'ding', 0.5);
  shot('reach', t4r - 0.05, (t) => { atRoom(); K.parts(3); K.at(CH[0], CH[1], 1.9); stool.visible = false; const rch = ease(t, L(4, 'reaches') - 0.1, 0.4), out = ease(t, L(4, 'grabs'), 0.4);
    pose(bro, CH[0] + 0.05, TZ + 0.92, PI, {lean: 0.35 * rch, r: 0.2, fr: lerp(0.2, 2.0, rch) - 0.9 * out, m: 0.9}); toyAt(B, 0.35, 0, 0.95); B.rotation.set(0, -0.4, 0);
    extra.forEach((e, i) => { const k = ease(t, L(4, 'two') + i * 0.2, 0.35); e.visible = k > 0; toyAt(e, CH[0] + (i - 0.5) * 0.25 * k, 0.09 + 0.2 * Math.sin(k * PI), lerp(0.5, 0.9, k)); });
    mv({p: [0.9, 0.9, TZ + 2.6], q: [CH[0] + 0.2, 0.4, TZ + 0.7]}, {p: [0.8, 0.85, TZ + 2.4], q: [CH[0] + 0.2, 0.4, TZ + 0.7]}, prog(t, t4r, 2.4)); end(pl); badge('+2 MORE', 540, 400, 110, L(4, 'two'), t, {color: '#ff4b4b'}); });
  fx(L(4, 'reaches'), 'slide', 0.4); fx(L(4, 'grabs'), 'pop', 0.5); fx(L(4, 'two'), 'pop', 0.5); fx(L(4, 'more'), 'buzzer', 0.4);
  const fallDown = (t, a) => { const k = prog(t, a, 0.9); toyAt(B, CH[0], lerp(FLOOR + 0.1, 0.02, k * k), CH[1] + 0.02); B.scale.setScalar(0.62); B.visible = k < 1; return k; };
  shot('chute', t4s - 0.05, (t) => { atRoom(); K.parts(4); K.cut(true); K.at(CH[0], CH[1], 1.95); const k = fallDown(t, L(4, 'falls') - 0.2); const lit = t > L(4, 'light') - 0.3; K.beam.visible = lit; K.sens.visible = true;
    const p = W(K.tubeG.children[0]); mv({p: [p.x + 1.4, p.y + 0.5, p.z + 1.9], q: p.toArray()}, {p: [p.x + 1.25, p.y + 0.45, p.z + 1.7], q: p.toArray()}, prog(t, t4s, 3)); end(pl); badge('CHUTE', 540, 400, 110, L(4, 'chute'), t, {color: '#ffd23f'}); if (lit) badge('LIGHT', 300, 540, 80, L(4, 'light'), t, {color: '#ff6b6b'}); });
  fx(L(4, 'falls'), 'whoosh', 0.5); fx(L(4, 'chute'), 'thud', 0.4); fx(L(4, 'light'), 'beep', 0.4);
  let cnt = 0;
  shot('beam', t4e - 0.05, (t) => { atRoom(); K.parts(4); K.cut(true); K.at(CH[0], CH[1], 1.95); const a = L(4, 'breaks') - 0.45; const k = fallDown(t, a); const s0 = W(K.sens); const by = W(B).y; const brk = Math.abs(by + 0.12 - s0.y) < 0.14 && k > 0 && k < 1; K.beam.material.opacity = brk ? 0.15 : 1; K.beam.scale.set(1, brk ? 0.3 : 1, 1);
    const p = s0; mv({p: [p.x + 0.9, p.y + 0.25, p.z + 1.1], q: p.toArray()}, {p: [p.x + 0.8, p.y + 0.22, p.z + 0.95], q: p.toArray()}, prog(t, t4e, 2.4)); end(pl); if (t > L(4, 'counted')) O.text('+1', 540, 560, 150, {color: '#35c26b', scale: clamp(spring(t, L(4, 'counted'), 2.4, 8), 0, 1.2)}); badge('BEAM', 540, 400, 110, L(4, 'beam'), t, {color: '#ff6b6b'}); });
  fx(L(4, 'breaks'), 'beep', 0.6); fx(L(4, 'counted'), 'register', 0.5);
  shot('sensor', t4t - 0.05, (t) => { atRoom(); K.parts(4); K.cut(true); K.at(CH[0], CH[1], 1.95); B.visible = false; K.beam.material.opacity = 1; const p = W(K.sens); mv({p: [p.x + 1.5, p.y + 0.7, p.z + 1.8], q: [p.x, p.y + 0.2, p.z]}, {p: [p.x + 1.4, p.y + 0.65, p.z + 1.65], q: [p.x, p.y + 0.2, p.z]}, prog(t, t4t, 1.4)); end(pl); label('PRIZE SENSOR', L(4, 'prize', 2), t, 1250, K.sens, [0, 0, 0], 86); });
  fx(L(4, 'prize', 2), 'pop', 0.6);

  /* ---------- 5 ten coins, eight toys -> payout setting 1 in 10 ---------- */
  const t5 = L(5), t5c = L(5, 'and'), t5s = L(5, 'so'), t5o = L(5, 'on'), t5t = L(5, "that's");
  shot('good', t5 - 0.05, (t) => { atRoom(); K.parts(4); K.at(0.12, -0.02, 1.9); pose(bro, 0.9, TZ + 1.1, -0.35, {m: 1, open: 0.4, l: 0.5, r: 0.5, fl: 0.6}); loot.visible = true; loot.position.set(0.95, 0, TZ + 1.55); loot.rotation.y = -0.3; const n8 = Math.round(8 * ease(t, L(5, 'eight'), 0.6)); loot.children.forEach((c, i) => (c.visible = t < L(5, 'eight') ? i < 3 : i < Math.max(3, n8)));
    mv({p: [1.2, 1.2, TZ + 3.6], q: [0.7, 0.6, TZ + 1.2]}, {p: [1.1, 1.15, TZ + 3.3], q: [0.7, 0.6, TZ + 1.2]}, prog(t, t5, 2.9)); end(pl); if (t > L(5, 'ten')) badge('10 COINS', 300, 420, 92, L(5, 'ten'), t, {color: '#ffd23f'}); if (t > L(5, 'eight')) badge('8 TOYS', 780, 420, 92, L(5, 'eight'), t, {color: '#35c26b'}); });
  fx(L(5, 'good'), 'ding', 0.3); fx(L(5, 'ten'), 'coins', 0.5); for (let i = 0; i < 5; i++) fx(L(5, 'eight') + i * 0.12, 'pop', 0.3);
  shot('cost', t5c - 0.05, (t) => { atRoom(); K.parts(4); pose(me, -0.9, TZ + 1.1, 0.35, {m: -0.9, open: 0.5, l: 0.6, r: 0.6, tilt: 0.05 * Math.sin(t * 3)}); coins.visible = true; coins.position.set(-0.45, 0.97, TZ + 0.75); coins.children.forEach((c, i) => (c.visible = i < 3));
    mv({p: [-0.5, 1.5, TZ + 3.1], q: [-0.7, 0.95, TZ + 0.9]}, {p: [-0.55, 1.45, TZ + 2.8], q: [-0.7, 0.95, TZ + 0.9]}, prog(t, t5c, 2.6)); end(pl); badge('1 TOY  >  1 COIN', 540, 420, 92, L(5, 'more'), t, {color: '#ff6b6b'}); });
  fx(L(5, 'cost'), 'register', 0.4); fx(L(5, 'coin'), 'groan', 0.4);
  shot('tell', t5s - 0.05, (t) => { mood('green'); atLab(PI - 0.35); K.parts(5); pile.visible = B.visible = false; pop(K.board, t, L(5, 'machine') - 0.1); K.knob.rotation.z = -1.8 * ease(t, L(5, 'often'), 0.6);
    const p = W(K.board); mv({p: [p.x + 0.5, p.y + 0.5, p.z + 1.5], q: p.toArray()}, {p: [p.x + 0.4, p.y + 0.42, p.z + 1.3], q: p.toArray()}, prog(t, t5s, 2.8)); end(lab); badge('HOW OFTEN?', 540, 400, 100, L(5, 'often'), t, {color: '#ffd23f'}); });
  fx(L(5, 'machine'), 'pop', 0.5); fx(L(5, 'often'), 'ratchet', 0.5); fx(L(5, 'win'), 'tick', 0.4);
  shot('onein10', t5o - 0.05, (t) => { mood('green'); atLab(PI - 0.35 + (t - t5o) * 0.05); K.parts(5); pile.visible = B.visible = false; K.knob.rotation.z = -1.8; const p = W(K.board); mv({p: [p.x + 0.9, p.y + 1.6, p.z + 2.6], q: [p.x, p.y + 0.6, p.z]}, {p: [p.x + 0.8, p.y + 1.5, p.z + 2.4], q: [p.x, p.y + 0.6, p.z]}, prog(t, t5o, 4.5)); end(lab);
    badge('FACTORY SETTING', 540, 400, 84, L(5, 'factory'), t, {color: '#ffffff'}); const a = L(5, 'one', 2), c = O.c;
    if (t > a - 0.3) for (let i = 0; i < 10; i++) { const q = clamp(spring(t, a - 0.3 + i * 0.06, 2.4, 8), 0, 1.2); const x = 120 + i * 93, y = 620, win = i === 9 && t > L(5, 'ten'); c.save(); c.translate(x, y); c.scale(q, q); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 0, 40, 0, 7); c.fill(); c.fillStyle = win ? '#ffd23f' : '#8f8ab0'; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); c.restore(); }
    if (t > L(5, 'ten')) badge('1 WIN IN 10 PLAYS', 540, 760, 88, L(5, 'ten'), t, {color: '#ffd23f'}); });
  fx(L(5, 'factory'), 'stamp', 0.4); for (let i = 0; i < 10; i++) fx(L(5, 'one', 2) - 0.3 + i * 0.06, 'tick', 0.2); fx(L(5, 'ten'), 'ding', 0.6);
  shot('payout', t5t - 0.05, (t) => { mood('green'); atLab(PI - 0.35); K.parts(5); pile.visible = B.visible = false; K.knob.rotation.z = -1.8; const p = W(K.knob); mv({p: [p.x + 0.35, p.y + 0.35, p.z + 0.95], q: p.toArray()}, {p: [p.x + 0.3, p.y + 0.3, p.z + 0.85], q: p.toArray()}, prog(t, t5t, 1.6)); end(lab); label('PAYOUT SETTING', L(5, 'payout'), t, 1250, K.knob, [0, 0, 0], 82); });
  fx(L(5, 'payout'), 'pop', 0.6);

  /* ---------- 6 how does it lose on purpose? -> strong grab, weak carry, slip ---------- */
  const t6 = L(6), t6c = L(6, 'the'), t6p = L(6, 'then'), t6b = L(6, 'the', 4), t6o = L(6, 'on', 2);
  shot('purpose', t6 - 0.05, (t) => { atRoom(); K.parts(5); K.at(0.12, -0.02, 1.9); pose(bro, 0.2, TZ + 1.2, 0.1, {m: -0.3, open: 0.3, tilt: 0.15, r: 0.7, fr: 1.9, l: 0.2}); bro.head.g.rotation.z = 0.2;
    mv({p: [0.35, 1.0, TZ + 2.6], q: [0.15, 1.0, TZ + 0.6]}, {p: [0.32, 0.98, TZ + 2.35], q: [0.15, 1.0, TZ + 0.6]}, prog(t, t6, 2.8)); end(pl); badge('LOSE ON PURPOSE?', 540, 400, 92, L(6, 'lose'), t, {color: '#ffd23f'}); });
  fx(L(6, 'lose'), 'sting', 0.5);
  const clCam = (t, a, d) => { const p = W(K.head, [0, -0.35, 0]); mv({p: [p.x - 1.0, p.y + 0.25, p.z + 1.2], q: p.toArray()}, {p: [p.x - 0.9, p.y + 0.22, p.z + 1.05], q: p.toArray()}, prog(t, a, d)); };
  shot('hard', t6c - 0.05, (t) => { atRoom(); K.parts(5); const g = ease(t, L(6, 'squeezes') - 0.1, 0.25), up = ease(t, L(6, 'pick') - 0.05, 0.6); K.at(0.12, -0.02, FLOOR + GR + 0.5 * up); K.open(1 - g); K.power(g); B.position.set(0.12, FLOOR + 0.5 * up, -0.02); atStick({m: 0.7}); clCam(t, t6c, 2.6); end(pl); meter(g, t, L(6, 'coil'), 'STRONG'); badge('HARD', 540, 400, 110, L(6, 'hard'), t, {color: '#35c26b'}); });
  fx(L(6, 'squeezes'), 'snap', 0.6); fx(L(6, 'pick'), 'ratchet', 0.4);
  const carry = (t) => ease(t, t6p, 2.2);
  shot('drops', t6p - 0.05, (t) => { atRoom(); K.parts(5); const c = carry(t), w = ease(t, L(6, 'drops') - 0.1, 0.35); K.at(lerp(0.12, -0.1, c), lerp(-0.02, 0.1, c), FLOOR + GR + 0.5); K.open(0.22 * w); K.power(1 - 0.75 * w); B.position.set(K.pos.gx, FLOOR + 0.5 - 0.06 * w, K.pos.gz); B.rotation.z = 0.15 * w * Math.sin(t * 7); atStick({m: 0.5}); clCam(t, t6p, 2.4); end(pl); meter(1 - 0.75 * w, t, t6p - 0.1, w > 0.5 ? 'WEAK' : 'STRONG'); badge('POWER DROPS', 540, 400, 96, L(6, 'drops'), t, {color: '#ff6b6b'}); });
  fx(L(6, 'drops'), 'powerdown', 0.6); hum.push({name: 'hum', a: t6p, b: t6b, gain: 0.2});
  shot('slips', t6b - 0.05, (t) => { atRoom(); K.parts(5); const c = carry(t); K.at(lerp(0.12, -0.1, c), lerp(-0.02, 0.1, c), FLOOR + GR + 0.5); K.open(0.22); K.power(0.25); const s = prog(t, L(6, 'slips') - 0.1, 0.45); B.position.set(K.pos.gx, lerp(FLOOR + 0.44, FLOOR, s * s), K.pos.gz); B.rotation.z = 0.8 * s;
    atStick({m: s > 0.8 ? -1 : 0.3, open: s > 0.8 ? 0.8 : 0, l: s > 0.8 ? 1.4 : 0.3, fl: s > 0.8 ? 1.6 : 0}); clCam(t, t6b, 1.6); end(pl); meter(0.25, t, t6b - 0.1, 'WEAK'); badge('SLIPS!', 540, 400, 120, L(6, 'slips'), t, {color: '#ff4b4b'}); });
  fx(L(6, 'slips'), 'whoosh', 0.5); fx(L(6, 'slips') + 0.4, 'thud', 0.6); fx(L(6, 'slips') + 0.5, 'groan', 0.4);
  shot('weak', t6o - 0.05, (t) => { atRoom(); K.parts(5); K.at(-0.1, 0.1, FLOOR + GR + 0.5); K.open(0.22); K.power(0.25); B.position.set(-0.1, FLOOR, 0.1); B.rotation.z = 0.8; atStick({m: -0.8}); const p = W(K.head); mv({p: [p.x - 1.3, p.y + 0.1, p.z + 1.6], q: [p.x, p.y - 0.45, p.z]}, {p: [p.x - 1.2, p.y + 0.1, p.z + 1.45], q: [p.x, p.y - 0.45, p.z]}, prog(t, t6o, 2.4)); end(pl); meter(0.25, t, t6o - 0.5, 'WEAK'); label('WEAK GRIP', L(6, 'weak'), t, 1250, K.fingers[0], [0, -0.3, 0.05], 96); });
  fx(L(6, 'weak'), 'pop', 0.6);

  /* ---------- 7 tenth play, full power -> he wins -> ten coins -> loop ---------- */
  const t7 = L(7), t7i = L(7, 'it'), t7s = L(7, 'so');
  shot('tenth', t7 - 0.05, (t) => { atRoom(); K.parts(5); const g = ease(t, L(7, 'full') - 0.1, 0.25), up = ease(t, L(7, 'power') - 0.1, 0.4), mvk = ease(t, L(7, 'he') - 0.2, 0.4), rel = L(7, 'wins') - 0.35;
    K.at(lerp(0.12, CH[0], mvk), lerp(-0.02, CH[1], mvk), FLOOR + GR + 0.45 * up); K.open(t > rel ? 1 : 1 - g); K.power(t > rel ? 0 : g); if (t < rel) B.position.set(K.pos.gx, FLOOR + 0.45 * up, K.pos.gz); else dropAt(t, rel); atStick({m: t > L(7, 'wins') ? 1 : 0.4, l: t > L(7, 'wins') ? 2.4 : 0.3, fl: 0.5});
    mv({p: [-1.9, 1.9, TZ + 2.5], q: [-0.1, 1.2, TZ]}, {p: [-1.75, 1.85, TZ + 2.3], q: [-0.1, 1.2, TZ]}, prog(t, t7, 3.5)); end(pl); meter(g, t, L(7, 'full') - 0.1, 'FULL'); badge('PLAY #10', 540, 400, 104, L(7, 'tenth'), t, {color: '#ffd23f'}); if (t > L(7, 'wins')) badge('WIN!', 540, 540, 120, L(7, 'wins'), t, {color: '#35c26b'}); });
  fx(L(7, 'tenth'), 'coin', 0.5); fx(L(7, 'full'), 'zap', 0.5); fx(L(7, 'power'), 'ratchet', 0.4); fx(L(7, 'wins') - 0.3, 'clank', 0.4); fx(L(7, 'wins'), 'ding', 0.6); fx(L(7, 'bear'), 'kids', 0.3);
  shot('tencoins', t7i - 0.05, (t) => { atRoom(); K.parts(5); K.at(CH[0], CH[1], 1.9); pose(bro, 0.5, TZ + 1.25, -0.2, {m: 1, l: 0.5, r: 0.5, fl: 1.3, fr: 1.3}); pl.add(B); B.visible = true; B.position.set(0.52, 0.29, TZ + 1.48); B.rotation.set(0, -0.2, 0); pose(me, -0.6, TZ + 1.2, 0.3, {m: 0.9, r: 0.4, fr: 1.0}); coins.visible = true; coins.position.set(-0.2, 0.97, TZ + 0.75); coins.children.forEach((c, i) => (c.visible = i < Math.round(10 * ease(t, L(7, 'ten') - 0.4, 0.5))));
    mv({p: [0.0, 1.35, TZ + 4.3], q: [0.0, 0.9, TZ + 1.0]}, {p: [0.0, 1.3, TZ + 4.0], q: [0.0, 0.9, TZ + 1.0]}, prog(t, t7i, 2)); end(pl); badge('10 COINS', 540, 400, 110, L(7, 'ten'), t, {color: '#ffd23f'}); });
  for (let i = 0; i < 6; i++) fx(L(7, 'ten') - 0.4 + i * 0.08, 'coin', 0.25); fx(L(7, 'coins'), 'register', 0.5);
  shot('end', t7s - 0.05, (t) => { atRoom(); K.parts(5); K.at(0.12, -0.02, 1.9); B.visible = false; pose(bro, -1.2, TZ + 1.3, 0.5, {m: 0.9, r: 1.6, fr: 2.6, l: 0.3}); const h = W(bro.hands[1]); const y = lerp(h.y - 0.1, 0.62, ease(t, L(7, 'ties') + 0.2, 0.7)); T2.g.visible = tStr.visible = true; T2.g.position.set(h.x, y, h.z + 0.1); T2.open(0.8); tStr.position.set(h.x, (h.y + y) / 2, h.z + 0.1); tStr.scale.set(1, Math.max(0.01, h.y - y), 1);
    loot.visible = true; loot.position.set(h.x, 0, h.z + 0.15); loot.children.forEach((c, i) => (c.visible = i < 4)); mv({p: [-0.4, 1.4, TZ + 3.6], q: [-1.0, 0.75, TZ + 1.3]}, {p: [-0.5, 1.35, TZ + 3.3], q: [-1.0, 0.75, TZ + 1.3]}, prog(t, t7s, 2.5)); end(pl); });
  fx(L(7, 'ties'), 'pluck', 0.5); fx(L(7, 'tongs') + 0.1, 'tink', 0.5); fx(L(7, 'string') + 0.3, 'whoosh', 0.4);

  // cover still only (after the end of the film): claw gripping the bear, facing the camera
  shot('cover', 200, () => { atRoom(); K.parts(5); K.panes.forEach((m) => (m.visible = false)); K.at(0, 0, FLOOR + GR + 0.35); K.open(0); K.power(1); K.head.rotation.y = PI; pile.visible = false; B.position.set(0, FLOOR + 0.35, 0); B.rotation.set(0, -0.15, 0.05); mv({p: [0.35, 1.75, TZ + 1.6], q: [0, 1.55, TZ]}, {p: [0.35, 1.75, TZ + 1.6], q: [0, 1.55, TZ]}, 0); st.draw(pl); });
  hum.push({name: 'musicA', a: 0, b: F.duration, gain: 1});
  const film = F.done(), fr0 = film.frame;
  film.frame = (t) => { curT = t; fr0(t); };
  return film;
};
