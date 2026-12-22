// "Your car is sliding on ice. Now what?": every shot, cut to the voice. Wrong tries really play backwards on "Rewind".
// Motion is worked out from the tires: locked, over-turned or spinning wheels keep the car going straight; only rolling ones follow the bend.
import {THREE, W, H, clamp, lerp, prog, smooth, ease, outCubic, spring, noise, rnd, mesh, group, box, ball, cyl, flat, arrow, chunkWords, paint, toon, tube} from '../../lib/core.js';
import {makeYou, makeGus} from '../../lib/people.js';
import {makePuffs, makeBurst} from '../../lib/fire.js';
import * as K from './car.js';

const RED = '#ff6b6b', GRN = '#8ef06a', YEL = '#FFD23F', SKY = '#c9f3ff', V = (...a) => new THREE.Vector3(...a);
export const build = (st, words) => {
  const O = st.o, chunks = chunkWords(words), norm = (s) => s.toLowerCase().replace(/[^a-z'-]/g, '');
  const L = (l, w, n = 1) => { const m = words.filter((x) => x.l === l && (!w || norm(x.w) === w)); if (!m[n - 1]) throw new Error(`line ${l}: word not found: ${w} #${n}`); return m[n - 1].s; };
  const last = words[words.length - 1].e, duration = +(last + 1.0).toFixed(2);

  /* ---------- winter road with the car ---------- */
  const win = st.scene('#5fb4ef', '#eaf6ff', {horizon: 0.62, area: 10, ground: 0xbcd3f2, hemi: 1.5, dir: [6, 11, 8]}); const wn = K.winter(win).userData, snow = K.snowfall(win);
  const S = 1.72, car = K.car(win), C = car.userData, you = makeYou(C.g, S), gus = makeGus(C.g, S), Y = you.userData, G = gus.userData, bowl = K.soupBowl(C.g, 0.95), B = bowl.userData, cake = K.cake(C.g, 1.0);
  you.position.set(0.72, 0.6, -0.62); gus.position.set(-0.72, 0.6, -0.62); [Y, G].forEach((u) => u.legs.forEach((l) => (l.visible = false)));
  // everybody wears a seat belt
  mesh(tube([[0.25, 0.95, 0.1], [0.1, 0.8, 0.265], [-0.1, 0.6, 0.315], [-0.27, 0.45, 0.2]], 0.032, 24), 0x55506e, {parent: Y.top, line: 3}); mesh(tube([[-0.26, 0.97, 0.12], [-0.1, 0.82, 0.29], [0.1, 0.62, 0.335], [0.29, 0.45, 0.2]], 0.032, 24), 0x55506e, {parent: G.top, line: 3});
  const splatOn = (u, spots) => spots.map(([x, y, r, z = 0.275]) => mesh(ball(r, 18, 12), 0xff7a35, {parent: u.head, p: [x, y, z], s: [1.15, 0.95, 0.16], line: 3, shadow: false, glow: 0.2}));
  const yS = splatOn(Y, [[-0.22, -0.13, 0.08], [0.19, 0.1, 0.07], [0.05, -0.05, 0.05], [0.25, -0.18, 0.06], [-0.08, 0.12, 0.06]]), gS = splatOn(G, [[-0.24, -0.02, 0.07], [0.24, 0.08, 0.06], [0.2, -0.2, 0.07], [-0.12, 0.11, 0.05]]);
  const hatBowl = K.soupBowl(G.hat, 0.95 / S); hatBowl.position.set(0, 0.64, 0); hatBowl.rotation.set(Math.PI, 0, 0.16); hatBowl.userData.set(0);
  const soupB = makeBurst(C.g, 30, 0xff7a35, {line: 4}), snowB = makeBurst(win, 44, 0xffffff, {line: 4}), pile = [...Array(16)].map((_, i) => mesh(ball(0.5 + 0.45 * rnd(i), 18, 12), K.SNOW, {parent: win, line: 4})), spray = makePuffs(win, 16, 0xffffff, {line: 3}), spray2 = makePuffs(win, 16, 0xffffff, {line: 3});
  const arrows = [arrow(win, 3.4, 0xff5a4a), arrow(win, 3.4, 0x35c26b)];

  /* ---------- tire bench, foot well, grip and distance ---------- */
  const ben = st.scene('#4a7fd0', '#dbeeff', {horizon: 0.7, area: 9, ground: 0xbcd3f2, dir: [-4, 11, 8]}), bn = K.bench(ben), T = bn.userData, bSpray = makePuffs(ben, 18, 0xffffff, {line: 4}), trail = [...Array(46)].map(() => mesh(ball(0.085, 12, 8), 0xff4b4b, {parent: ben, mat: flat(0xff4b4b), line: 2, shadow: false})), puck = group(ben); mesh(cyl(0.62, 0.62, 0.36, 40), 0x2b2742, {parent: puck, p: [0, 0.18, 0]}); mesh(cyl(0.63, 0.63, 0.05, 40), 0x5a5480, {parent: puck, p: [0, 0.3, 0], line: 0});
  const ft = st.scene('#5a5490', '#8a80c0', {area: 9, dir: [3, 11, 7]}), F = K.footwell(ft).userData;
  const lab = st.scene('#2b4f9e', '#7fb0ee', {area: 11}); mesh(new THREE.PlaneGeometry(90, 60), 0x3f6cc0, {parent: lab, r: [-Math.PI / 2, 0, 0], line: 0});
  const col = [[-1.4, 0x565a72, 0x6d728c], [1.4, 0x8fd0f2, 0xb5e3fa]].map(([x, c, d], i) => { const g = group(lab, {p: [x, 0, 0]}); mesh(box(2.3, 0.5, 2.3, 0.1), d, {parent: g, p: [0, 0.25, 0]}); const bar = group(g, {p: [0, 0.5, 0]}); const n = i ? 1 : 10, bl = [...Array(n)].map((_, k) => mesh(box(1.5, 0.5, 1.5, 0.1), i ? 0xff6b5a : 0x4fc46a, {parent: bar, p: [0, 0.27 + k * 0.54, 0]})); void c; return {g, bl}; });
  const dis = st.scene('#5fb4ef', '#eaf6ff', {horizon: 0.7, area: 30, dir: [8, 22, 6]}); { mesh(new THREE.PlaneGeometry(200, 200), K.SNOW, {parent: dis, r: [-Math.PI / 2, 0, 0], p: [0, -0.03, 0], line: 0}); const tx = paint(512, 512, K.iceTexture, [1, 5]); mesh(new THREE.PlaneGeometry(3.4, 70), 0x6d728c, {parent: dis, r: [-Math.PI / 2, 0, 0], p: [2.2, 0, 14], line: 0}); mesh(new THREE.PlaneGeometry(3.4, 70), 0xffffff, {parent: dis, r: [-Math.PI / 2, 0, 0], p: [-2.2, 0, 14], line: 0, mat: new THREE.MeshToonMaterial({map: tx, gradientMap: toon(1).gradientMap})}); for (let i = 0; i <= 10; i++) mesh(box(7.8, 0.02, 0.09, 0.01), 0xffffff, {parent: dis, p: [0, 0.02, i * 3], line: 0}); for (let i = 0; i < 14; i++) for (const e of [-1, 1]) mesh(ball(0.8 + 0.5 * rnd(i + e), 18, 12), K.SNOW, {parent: dis, p: [e * 5.2, 0, -8 + i * 3.4], s: [1, 0.7, 1.3], line: 4}); }
  const dc = [0, 1].map((i) => { const c = K.car(dis); c.scale.setScalar(0.52); c.position.x = i ? -2.2 : 2.2; return c; });

  /* ---------- helpers ---------- */
  const ZOOM = {hook: 1.22, turnit: 1.2, nothing: 1.1, gus: 1.16, nolid: 1.12, stomp: 1.12, lock: 1.18, puck: 1.15, bank1: 1.12, crank: 1.18, grip: 1.12, plow: 1.12, bank2: 1.05, floor: 1.12, spin: 1.18, around: 1.05, bank3: 1.15, soup1: 1.1, soup3: 1.15, more: 1.15, one: 1.15, trace: 1.2, grips: 1.15, ask: 1.1, zero: 1.08, roll: 1.15, unwind: 1.18, look: 1.1, turn: 1.2, press: 1.12, pumping: 1.15, noabs: 1.12, moreless: 1.2, less: 1.12, nodrop: 1.15, cake: 1.12}, mv0 = st.move.bind(st); let Z = 1, mute = false;
  st.move = (a, b, k0, shake, t) => mv0({...a, fov: (a.fov || 34) * Z}, {...b, fov: (b.fov || a.fov || 34) * Z}, k0, shake, t);
  const shots = [], sfx = [], hum = [], shot = (name, start, run) => shots.push({name, at: start, run}), fx = (t, name, gain = 0.6) => sfx.push({t: Math.max(0, +t.toFixed(3)), name, gain});
  const badge = (s, x, y, size, k0, t, o = {}) => { if (mute) return; const q = clamp(spring(t, k0, 2.4, 8), 0, 1.15); if (q > 0.01) O.text(s, x, y, size, {...o, scale: q}); };
  const label = (s, k0, t, y, obj, off, size, x = 540) => { const q = clamp(spring(t, k0, 2.3, 9), 0, 1.15); if (q > 0.01) O.callout(s, x, y, obj && st.px(obj, off), q, size); };
  const cross = (k0, t, x = 540, y = 620, r = 120) => O.mark(false, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.2)), tick = (k0, t, x = 540, y = 620, r = 90) => O.mark(true, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.2));
  const near = V(0, 0, 0);  // nothing may sit right in front of the lens: close snowflakes and the big tree step aside
  const clear = () => { const e = st.cam.position; snow.children.forEach((m) => { m.visible = m.position.distanceTo(e) > 3.2; }); wn.tree.getWorldPosition(near); wn.tree.visible = Math.hypot(near.x - e.x, near.z - e.z) > 5; };
  const end = (n) => { if (n === win) clear(); st.draw(n); st.vignette(); }, kick = (t, a, amt = 0.1) => (t < a ? 0 : amt * Math.exp(-6 * (t - a)));

  const VEL = 8.5, ZH = 8.55;                 // speed on the ice, and where the nose (or the tail) meets the bank
  /** mode: slide | brake | crank | gas | good. tb = moment of the hit (or, for good, of entering the bend). */
  const drive = (t, mode, tb) => {
    const x = tb - t, u = Math.max(0, -x), out = {x, u, s: 0}; let z = x > 0 ? ZH - VEL * x : ZH + 0.45 * (1 - Math.exp(-14 * u)), px = 0, yaw = 0, o = {};
    const roll = (-VEL * x) / K.WR, hit = u > 0 ? Math.exp(-5 * u) * Math.sin(u * 16) : 0;
    if (mode === 'good') { const q = K.along(-VEL * x * 0.8); px = q.x; z = q.z; yaw = q.a; o = {steer: 0.24 * clamp((-VEL * x * 0.8 + 3) / 3), front: roll * 0.8, rear: roll * 0.8, bounce: 0.012 * Math.sin(t * 23)}; out.s = -VEL * x * 0.8; }
    else {
      if (mode === 'brake') { yaw = 0.05 * Math.sin(t * 2.2); o = {steer: 0.5, front: 0.6, rear: 0.2, pitch: 0.03}; }
      if (mode === 'slide') { yaw = 0.16 * Math.sin(t * 2.1); px = 0.25 * Math.sin(t * 1.4); o = {steer: 0, front: roll * 0.3, rear: roll * 0.3}; }
      if (mode === 'crank') { const k = ease(t, tb - 5.6, 0.8); yaw = 0.09 * k; px = 0.5 * clamp(1 - x / 3); o = {steer: 0.78 * k, front: roll * 0.5, rear: roll}; }
      if (mode === 'gas') { const k = smooth(clamp(1 - (x - 0.25) / 1.7)); yaw = Math.PI * 0.97 * k; px = 0.9 * Math.sin(k * 3.1); o = {steer: 0.15 - 0.4 * k, front: roll * 0.6, rear: t * 34}; }
      o.bounce = (o.bounce || 0) + 0.22 * Math.abs(hit) + 0.015 * Math.sin(t * 27) * (x > 0); o.pitch = (o.pitch || 0) - (mode === 'gas' ? -0.10 : 0.10) * (u > 0 ? 1 - Math.exp(-12 * u) : 0) + 0.05 * hit;
    }
    car.position.set(px, 0, z); car.rotation.y = yaw; C.set({...o, ...drive.over}); drive.over = null; car.updateMatrixWorld(true);
    const buried = x < 0.06; pile.forEach((m, i) => { m.visible = mode !== 'good'; const X = -2.7 + (i % 8) * 0.78, row = i >= 8; m.position.set(X + 0.3 * rnd(i), row ? 1.05 : 0.35, 11.4 + (row ? 0.75 : 0) + 0.35 * rnd(i + 5) + (buried ? 0.25 : 0)); m.scale.setScalar(buried && row ? 1.12 : 1); });
    snowB.visible = u > 0; snowB.userData.set(u, {p: [px, 0.8, 11.3], v: 5.5, up: 7, g: 11, r: 0.3, life: 1.3});
    st.sunAt(win, px, 0, z); snow.userData.set(t, st.cam.position.x * 0.5 + px * 0.5, 0, st.cam.position.z * 0.5 + z * 0.5); return out;
  };
  const wheelSpray = (t, amt = 1, rear = false) => { [spray, spray2].forEach((s, i) => { s.visible = amt > 0; const p = car.localToWorld(V((i ? -1 : 1) * 1.5, 0.1, rear ? -2.0 : 1.4)); s.userData.set(t + i, {p: [p.x, 0.1, p.z], rate: 1.7, h: 0.9 * amt, r: 0.2 * amt, spread: 0.6, drift: [(i ? -1 : 1) * 1.0, -1.6]}); }); };
  /** hands on the wheel; hand = rim angle (+ left) */
  const hands = (h = 0, o = {}) => { const k = clamp(h, -2.2, 2.2); Y.pose({mouth: 'grit', wide: 1.12, look: [0, -0.1], tilt: 0.4, ...o}); [0, 1].forEach((i) => { const a = (i ? -1 : 1) * 1.35 - k * 0.5; Y.arms[i].userData.reach(C.rimPoint(a), 0.75); }); };
  const hold = (t, level = 1, o = {}, tilt = [0, 0]) => { G.pose({lid: 0.42, look: [0, -0.25], tilt: -0.2, ...o}); bowl.visible = true; bowl.position.set(-0.72, 1.83, 0.12); bowl.rotation.set(0, 0, 0); B.set(level, t, tilt); C.g.updateMatrixWorld(true); [0, 1].forEach((i) => G.arms[i].userData.reach(bowl.localToWorld(V((i ? 1 : -1) * 0.42, 0.2, 0.0)), 0.75)); };
  const reset = () => { [cake, hatBowl, soupB, snowB, spray, spray2, puck, ...arrows, ...yS, ...gS, ...C.wsSplat, ...trail, ...pile].forEach((x) => (x.visible = false)); bowl.visible = true; bSpray.visible = false; win.userData.sun.intensity = 2.1; win.children[0].intensity = 1.5; };
  const rel = (p) => [car.position.x + p[0], p[1], car.position.z + p[2]];
  const follow = (a, b, k, sh = 0, t = 0) => st.move({...a, p: rel(a.p), q: rel(a.q)}, {...b, p: rel(b.p || a.p), q: rel(b.q || a.q)}, k, sh, t);
  /** soup flying after a hit. fwd = +1 towards the nose, -1 into the faces */
  const fly = (u, fwd) => { soupB.visible = u > 0; soupB.userData.set(u, {p: [-0.72, 2.2, 0.15 + 0.2 * fwd], v: 2.2, up: 5.2, g: 11, r: 0.13, life: 0.95}); soupB.position.z += fwd * 3 * u; };
  const lens = (t, a, blobs) => { const c = O.c; blobs.forEach(([x, y, r], i) => { const q = clamp(spring(t, a + i * 0.035, 2.6, 9), 0, 1.12); if (q < 0.02) return; const run = 60 * Math.max(0, t - a - 0.3) * (0.4 + rnd(i)); for (const [e, colr] of [[9, '#1b1830'], [0, '#ff7a35']]) { c.fillStyle = colr; c.beginPath(); for (let k = 0; k <= 40; k++) { const an = (k / 40) * 6.283, rr = (r * q + e) * (1 + 0.13 * Math.sin(an * 5 + i * 2) + 0.07 * Math.sin(an * 3 + i)); c.lineTo(x + Math.cos(an) * rr, y + Math.sin(an) * rr); } c.fill(); c.beginPath(); c.roundRect(x - r * 0.18 - e, y, r * 0.36 + 2 * e, (r + run) * q + r * 0.2 + e, r * 0.18 + e); c.fill(); } c.fillStyle = 'rgba(255,255,255,.55)'; c.beginPath(); c.ellipse(x - r * 0.35 * q, y - r * 0.4 * q, r * 0.2 * q, r * 0.1 * q, -0.6, 0, 7); c.fill(); }); };
  const lines = (t, amt = 1) => { const c = O.c; c.save(); c.strokeStyle = `rgba(255,255,255,${0.55 * amt})`; c.lineCap = 'round'; for (let i = 0; i < 10; i++) { const y = 420 + rnd(i) * 1300, u = (t * (2.2 + rnd(i + 5)) + rnd(i + 9)) % 1; c.lineWidth = 5 + 6 * rnd(i + 2); c.beginPath(); c.moveTo(lerp(1300, -400, u), y); c.lineTo(lerp(1300, -400, u) + 230, y); c.stroke(); } c.restore(); };
  const pointer = (a, x, z, ang, y = 0.2, k = 1) => { a.visible = k > 0.02; a.position.set(x, y, z); a.rotation.set(Math.PI / 2, ang, 0, 'YXZ'); a.scale.setScalar(Math.max(0.01, k)); };

  /* 0. hook */
  const n0 = L(0, 'you') - 0.05, n1 = L(0, 'nothing') - 0.05, H0 = L(1) + 1.6;
  shot('hook', 0, (t) => {
    drive.over = {steer: 0}; drive(t, 'slide', H0); hands(0.3 * Math.sin(t * 7), {mouth: 'o', wide: 1.3, brow: 1, tilt: 0.7}); hold(t, 1, {look: [0.2, -0.3]}, [0, 0.04 * Math.sin(t * 2)]); wheelSpray(t, 0.7);
    follow({p: [2.4, 3.9, 12.8], q: [0, 2.15, 0], fov: 32}, {p: [1.7, 3.6, 11.0], q: [0, 2.05, 0], fov: 32}, smooth(prog(t, 0, n0)), 0.03, t); end(win); lines(t, 0.5);
    O.text('YOUR CAR IS', 540, 265, 104); O.text('SLIDING', 540, 410, 190, {color: SKY, rot: 0.02 * Math.sin(t * 8)}); badge('now what?', 540, 555, 92, L(0, 'ice') - 0.1, t, {color: YEL, rot: -0.03});
  });
  fx(0.02, 'iceskid', 0.8);
  shot('turnit', n0, (t) => {
    const h = 1.9 * ease(t, L(0, 'turn') - 0.05, 0.4) + 0.12 * Math.sin(t * 20); drive.over = {steer: 0.6 * ease(t, L(0, 'turn'), 0.4), hand: h}; drive(t, 'slide', H0); hands(h, {mouth: 'grit', wide: 1.2, look: [0.2, -0.3]}); hold(t, 1, {look: [0.5, 0]});
    follow({p: [1.6, 3.9, 5.2], q: [0.55, 2.2, 0.1], fov: 34}, {p: [1.4, 3.7, 4.5], q: [0.6, 2.2, 0.1], fov: 34}, prog(t, n0, 1), 0.015, t); end(win);
  });
  fx(L(0, 'turn') - 0.05, 'creak', 0.6);
  shot('nothing', n1, (t) => {
    drive.over = {steer: 0.6}; drive(t, 'slide', H0); hands(1.9); hold(t, 1); const {x, z} = car.position, k = clamp(spring(t, n1 + 0.05, 2.2, 8), 0, 1.1), k2 = clamp(spring(t, L(0, 'happens') - 0.1, 2.2, 8), 0, 1.1); pointer(arrows[1], x + 1.0, z + 3.0, 0.8, 0.3, k); pointer(arrows[0], x - 0.7, z + 3.0, 0, 0.3, k2);
    follow({p: [0, 17, -7.5], q: [0, 0, 1.6], fov: 34}, {p: [0, 16, -7.0], q: [0, 0, 1.8], fov: 34}, prog(t, n1, 1.2)); end(win); const A = st.px(V(x + 3.4, 0.4, z + 7.2)), D = st.px(V(x - 1.3, 0.4, z + 8.2)); if (k > 0.02) O.pill('WHEELS', clamp(A[0], 190, 890), A[1] - 30, 64, {scale: k, bg: '#7be495'}); if (k2 > 0.02) O.pill('CAR', clamp(D[0], 160, 920), D[1], 64, {scale: k2, bg: '#ff8f86'});
  });
  fx(n1 + 0.05, 'popS', 0.6); fx(L(0, 'happens') - 0.1, 'wrongS', 0.6);

  /* 1. Gus and the soup */
  const nl = L(1, 'no') - 0.05;
  shot('gus', L(1) - 0.05, (t) => {
    drive(t, 'slide', H0 + 9); hands(0, {look: [-0.8, 0], wide: 1.1, mouth: 'flat', turn: -0.4}); hold(t, 1, {look: [0, -0.5], nod: 0.1, roll: 0.04 * Math.sin(t * 2)}, [0, 0.05 * Math.sin(t * 2.1)]);
    follow({p: [-0.1, 3.7, 7.0], q: [-0.45, 2.4, 0], fov: 33}, {p: [-0.6, 3.5, 5.6], q: [-0.68, 2.35, 0], fov: 33}, smooth(prog(t, L(1), 3)), 0.008, t); end(win); lines(t, 0.35); if (t < L(1, 'he')) label('GUS', L(1, 'gus') - 0.05, t, 350, G.head, [0, 0.45, 0.1], 110); else label('SOUP', L(1, 'soup') - 0.1, t, 1230, bowl, [0, 0.12, 0.45], 100, 330);
  });
  shot('nolid', L(1, 'a') - 0.05, (t) => {
    drive(t, 'slide', H0 + 9); hands(0); hold(t, 1, {look: [0, -0.8], nod: 0.25}, [0.02 * Math.sin(t * 3), 0.07 * Math.sin(t * 2.1)]); follow({p: [-0.75, 4.6, 2.3], q: [-0.72, 2.2, 0.0], fov: 36}, {p: [-0.72, 4.3, 1.8], q: [-0.72, 2.25, 0.0], fov: 36}, smooth(prog(t, L(1, 'a'), 2))); end(win); if (t < nl) badge('FULL', 540, 250, 150, L(1, 'full') - 0.05, t, {color: YEL}); else badge('NO LID', 540, 250, 150, nl + 0.03, t, {color: RED});
  });
  fx(L(1, 'soup') - 0.1, 'popS', 0.6); fx(L(1, 'full'), 'sloshS', 0.6); fx(nl, 'wrongS', 0.4); fx(L(1, 'gus') + 0.25, 'slurp', 0.8);

  /* tries counter */
  const TRY = [['BRAKE', L(2, 'stomp') - 0.1, L(2, 'snowbank')], ['STEER', L(3, 'crank') - 0.1, L(3, 'snowbank')], ['GAS', L(4, 'hit') - 0.1, L(4, 'snowbank')]];
  const hud = (t) => { if (t < L(2) - 0.05 || t > L(6) - 0.05) return; TRY.forEach(([n, a, b], i) => { const x = 215 + i * 325, q = clamp(spring(t, a + 0.1, 2.4, 9), 0, 1.15), c = O.c; if (q > 0.01) { const w = O.pill(n, x, 200, 56, {scale: q, bg: t > b ? '#ff8f86' : YEL}); if (t > b) O.mark(false, x + w.w / 2 - 6, 165, 34, clamp(spring(t, b, 2.4, 9), 0, 1.2)); } else { c.save(); c.globalAlpha = 0.4; c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(x - 125, 165, 250, 70, 26); c.fill(); c.restore(); } }); };

  /* 2. brake */
  const h2 = L(2, 'snowbank') + 0.12, st2 = L(2, 'stomp');
  const pedals = (t, o, a, b, k) => { F.set(o); st.move(a, b, k, 0, t); end(ft); };
  const PC = [{p: [2.6, 6.4, 8.6], q: [0.1, 1.35, -0.9], fov: 34}, {p: [1.6, 5.8, 7.8], q: [0.1, 1.35, -0.9], fov: 34}];
  shot('stomp', L(2) - 0.05, (t) => { const p = outCubic(prog(t, st2, 0.14)); pedals(t, {brake: p}, PC[0], PC[1], smooth(prog(t, L(2), 1.2))); label('BRAKE', L(2, 'brake') - 0.15, t, 520, F.br.f, [0, 0.4, 0.1], 100, 400); });
  fx(st2 + 0.05, 'thump', 1);
  const benchShot = (t, x, turn, steer, a, b, k, sh = 0) => { T.set(x, turn, steer); T.dot.visible = benchShot.dot || false; benchShot.dot = false; st.sunAt(ben, 0, 1, 0); st.move(a, b, k, sh, t); end(ben); };
  const BC = [{p: [2.4, 4.2, 13.5], q: [0, 1.5, 0], fov: 34}, {p: [1.5, 3.9, 12.2], q: [0, 1.5, 0], fov: 34}], lk = L(2, 'lock') - 0.02;
  // before the lock the wheel rolls: turn = distance / radius. After it the ice keeps going and the wheel does not.
  shot('lock', L(2, 'without') - 0.05, (t) => { const x = t * 9, f = lk * 9 / 1.9; if (t > lk) { bSpray.visible = true; bSpray.userData.set(t, {p: [1.4, 0.1, 0.9], rate: 1.6, h: 1.0, r: 0.3, spread: 0.7, drift: [-2.2, 0.4]}); } benchShot(t, x, Math.min(t * 9 / 1.9, f), 0, BC[0], BC[1], smooth(prog(t, L(2, 'without'), 2.6)), 0.05 * (t > lk) * Math.exp(-3 * (t - lk))); badge('NO ANTI-LOCK', 540, 340, 120, L(2, 'anti-lock') - 0.1, t < lk ? t : 0, {color: YEL}); badge('LOCKED', 540, 360, 170, lk, t, {color: RED}); });
  fx(lk, 'clunkS', 0.9); fx(lk + 0.05, 'iceskid', 0.7);
  shot('puck', L(2, 'it') - 0.05, (t) => { const x = t * 9; puck.visible = true; puck.position.set(lerp(-6, 0.7, outCubic(prog(t, L(2, 'like') - 0.25, 0.5))), 0, 2.6); puck.rotation.y = t * 1.5; bSpray.visible = true; bSpray.userData.set(t, {p: [1.0, 0.1, 0.9], rate: 1.6, h: 0.9, r: 0.28, spread: 0.7, drift: [-2.2, 0.4]}); benchShot(t, x, lk * 9 / 1.9, 0.5, {p: [-3.0, 5.2, 13], q: [0.2, 1.3, 0.6], fov: 34}, {p: [-2.0, 4.8, 12], q: [0.3, 1.3, 0.6], fov: 34}, prog(t, L(2, 'it'), 1.8)); label('HOCKEY PUCK', L(2, 'hockey') - 0.1, t, 1180, puck, [0, 0.36, 0], 88, 360); });
  fx(L(2, 'like') - 0.2, 'whooshS', 0.5); fx(L(2, 'hockey') - 0.1, 'popS', 0.6);
  shot('bank1', L(2, 'puck') + 0.36, (t) => {
    const d = drive(t, 'brake', h2); hands(1.6, {mouth: 'o', wide: 1.35, brow: 1}); hold(t, 1 - 0.55 * clamp(d.u / 0.3), {look: [0.3, 0.2]}, [0, 0]); fly(d.u, 1); wheelSpray(t, d.x > 0 ? 1 : 0);
    st.move({p: [9.5, 5.0, 14.5], q: [0, 1.0, 4.5], fov: 36}, {p: [8.0, 4.4, 14.0], q: [0, 1.0, 7.5], fov: 36}, smooth(prog(t, h2 - 0.8, 1.1)), kick(t, h2, 0.25), t); end(win); badge('SNOWBANK', 540, 440, 150, h2, t, {color: SKY});
  });
  fx(h2 - 0.02, 'snowhit', 1); fx(h2, 'thump', 0.9);
  const s2 = L(2, 'soup') - 0.12;
  shot('soup1', s2, (t) => { drive(t, 'brake', h2); snowB.visible = false; C.wsSplat.forEach((m, i) => { const q = clamp(spring(t, s2 + 0.1 + i * 0.03, 2.6, 9), 0.001, 1.1); m.visible = true; m.scale.set(1.15 * q, q * (1 + 0.25 * prog(t, s2 + 0.3, 1)), 0.14); }); hands(1.2, {mouth: 'flat', wide: 1.0, look: [-0.8, -0.2], turn: -0.35}); hold(t, 0.45, {look: [0, -0.6], nod: 0.18, lid: 0.3}); follow({p: [-0.3, 3.5, 7.6], q: [-0.1, 2.15, 0], fov: 34}, {p: [-0.3, 3.4, 7.0], q: [-0.1, 2.15, 0], fov: 34}, prog(t, s2, 1)); end(win); });
  fx(s2 + 0.08, 'splatsoup', 1);

  /* 3. crank the wheel */
  const h3 = L(3, 'snowbank') + 0.12, gr = L(3, 'but') - 0.05, pl = L(3, 'turn') - 0.05;
  shot('crank', L(3) - 0.05, (t) => {
    const a = L(3, 'crank'), h = 5.2 * smooth(clamp((t - a) / 1.7)); drive.over = {steer: 0.13 * h, hand: h}; drive(t, 'crank', h3); Y.pose({}); hands(0, {mouth: 'grit', wide: 1.1, tilt: -1, look: [0.2, -0.4], bend: 0.05, roll: 0.12 * Math.sin(h * 1.2)}); [0, 1].forEach((i) => Y.arms[i].userData.reach(C.rimPoint((i ? -1 : 1) * 1.35 + 0.9 * Math.sin(h * 2 + i * 1.6)), 0.8)); hold(t, 1, {look: [0.8, -0.1], turn: 0.3});
    follow({p: [2.4, 3.9, 6.6], q: [0.35, 2.1, 0], fov: 34}, {p: [1.7, 3.7, 5.4], q: [0.45, 2.15, 0], fov: 34}, smooth(prog(t, L(3), 2.4)), 0.01, t); end(win); badge('ALL THE WAY', 540, 380, 120, L(3, 'all') - 0.05, t, {color: YEL});
  });
  fx(L(3, 'crank'), 'creak', 0.8); fx(L(3, 'all'), 'creak', 0.9);
  shot('grip', gr, (t) => {
    col.forEach(({bl}, i) => bl.forEach((m, k) => { const q = clamp(spring(t, (i ? L(3, 'tenth') - 0.1 : gr + 0.1) + k * 0.05, 2.6, 10), 0.001, 1.1); m.scale.setScalar(q); })); st.sunAt(lab, 0, 2, 0); st.move({p: [1.2, 5.6, 18.6], q: [0, 1.75, 0], fov: 34}, {p: [0.4, 5.2, 17.8], q: [0, 1.75, 0], fov: 34}, smooth(prog(t, gr, 2))); end(lab);
    const a = st.px(V(-1.4, 0.2, 1.3)), b = st.px(V(1.4, 0.2, 1.3)); badge('GRIP', 720, 420, 150, gr + 0.02, t); badge('DRY ROAD', a[0], a[1] + 75, 72, gr + 0.1, t, {color: '#9be88f'}); badge('ICE', b[0], b[1] + 75, 72, L(3, 'ice') - 0.05, t, {color: SKY}); const c = st.px(V(1.4, 1.6, 0.9)); badge('1/10', c[0], c[1] - 80, 120, L(3, 'tenth'), t, {color: RED});
  });
  for (let k = 0; k < 10; k += 3) fx(gr + 0.1 + k * 0.05, 'popS', 0.4); fx(L(3, 'tenth') - 0.08, 'popS', 0.8);
  shot('plow', pl, (t) => {
    const x = t * 8, s = 0.95 * ease(t, pl + 0.05, 0.5); bSpray.visible = true; bSpray.userData.set(t, {p: [1.7, 0.1, 0.6], rate: 1.8, h: 1.3 * s, r: 0.42 * s + 0.01, spread: 1.3, drift: [0.7, 1.2]}); benchShot(t, x, t * 3, s, {p: [5.5, 5.4, 11.5], q: [0.3, 1.45, 0.3], fov: 34}, {p: [4.6, 4.8, 10.8], q: [0.4, 1.45, 0.4], fov: 34}, smooth(prog(t, pl, 2)), 0.02 * s, t); badge('PLOWING', 540, 360, 150, L(3, 'plow') - 0.1, t, {color: RED}); lines(t, 0.6);
  });
  fx(pl + 0.1, 'iceskid', 0.8);
  shot('bank2', L(3, 'plow') + 0.42, (t) => {
    const d = drive(t, 'crank', h3); hands(2, {mouth: 'o', wide: 1.35}); hold(t, 1 - 0.75 * clamp(d.u / 0.3), {look: [0, 0.2]}); fly(d.u, 1); wheelSpray(t, d.x > 0 ? 1.2 : 0);
    st.move({p: [-1.5, 8.2, -6.5], q: [0.2, 0.8, 6], fov: 34}, {p: [-0.8, 7.2, -3.5], q: [0.2, 1.0, 9], fov: 34}, smooth(prog(t, h3 - 0.7, 1.0)), kick(t, h3, 0.25), t); end(win); badge('SNOWBANK', 540, 440, 150, h3, t, {color: SKY});
  });
  fx(h3 - 0.02, 'snowhit', 1); fx(h3, 'thump', 0.9);
  const s3 = L(3, 'more') - 0.05, BL = [[250, 620, 120], [820, 480, 150], [560, 980, 170], [930, 1080, 90], [160, 1130, 80], [430, 420, 70]];
  shot('soup2', s3, (t) => { drive(t, 'crank', h3); snowB.visible = false; hands(1.6, {mouth: 'grit', wide: 1.15, look: [0, 0]}); hold(t, 0.22, {look: [0, 0], lid: 0.5}); follow({p: [0, 3.4, 8.4], q: [0, 2.1, 0], fov: 34}, {p: [0, 3.4, 8.0], q: [0, 2.1, 0], fov: 34}, prog(t, s3, 1)); end(win); lens(t, s3 + 0.12, BL); });
  fx(s3 + 0.1, 'splatsoup', 1); fx(s3 + 0.24, 'splatsoup', 0.7);

  /* 4. gas */
  const h4 = L(4, 'snowbank') + 0.12, g4 = L(4, 'hit');
  shot('floor', L(4) - 0.05, (t) => { const p = outCubic(prog(t, g4 + 0.05, 0.16)); pedals(t, {gas: p, foot: 'gas', left: 0}, {p: [-1.4, 6.4, 8.6], q: [0.3, 1.35, -0.9], fov: 34}, {p: [-0.6, 5.8, 7.8], q: [0.3, 1.35, -0.9], fov: 34}, smooth(prog(t, L(4), 1.6))); label('GAS', L(4, 'gas') - 0.12, t, 520, F.ga.f, [0, 0.6, 0.1], 100, 720); });
  fx(g4 + 0.08, 'thump', 0.9); fx(g4 + 0.12, 'wheelspin', 0.9);
  shot('rwd', L(4, 'this') - 0.05, (t) => {
    const a = L(4, 'this'); drive.over = {rear: t * 10}; drive(t, 'slide', h4 + 1); hands(0.2 * Math.sin(t * 6), {mouth: 'grit', wide: 1.1, tilt: -0.8}); hold(t, 1, {look: [0.6, 0]}); wheelSpray(t, 0.5 * prog(t, a + 0.8, 0.5), true); follow({p: [6.4, 2.6, -7.4], q: [0.4, 1.5, -0.6], fov: 38}, {p: [6.0, 2.2, -6.0], q: [0.5, 1.4, -0.9], fov: 38}, smooth(prog(t, a, 1.8)), 0.015, t); end(win); label('BACK WHEELS PUSH', L(4, 'back') - 0.12, t, 480, C.wh[2].h, [0.25, 0.3, 0], 84);
  });
  fx(L(4, 'back') - 0.12, 'popS', 0.6);
  shot('spin', L(4, 'so') - 0.05, (t) => {
    const x = t * 5; bSpray.visible = true; bSpray.userData.set(t, {p: [-1.1, 0.2, 0.7], rate: 2.4, h: 1.9, r: 0.42, spread: 0.8, drift: [-3.4, 0.3]}); benchShot(t, x, t * 24, 0, {p: [-4.6, 4.2, 12.6], q: [-0.1, 1.5, 0], fov: 34}, {p: [-3.4, 3.8, 11.8], q: [-0.1, 1.5, 0], fov: 34}, smooth(prog(t, L(4, 'so'), 1.6)), 0.03, t); badge('SPINNING', 540, 360, 160, L(4, 'spin') - 0.05, t < L(4, 'they', 2) ? t : 0, {color: YEL}); badge('NO GRIP', 540, 360, 170, L(4, 'let') - 0.05, t, {color: RED});
  });
  fx(L(4, 'let') - 0.05, 'wrongS', 0.6);
  shot('around', L(4, 'and') - 0.05, (t) => {
    const d = drive(t, 'gas', h4 + 0.1); hands(-1, {mouth: 'o', wide: 1.4, brow: 1, tilt: 0.8}); hold(t, 1, {lid: 0.1, look: [0.5, 0], wide: 1.1}); wheelSpray(t, d.x > 0 ? 1.4 : 0, true); st.move({p: [5.5, 11.5, -11], q: [0.2, 0.3, -4], fov: 36}, {p: [5.0, 9.5, -4], q: [0.4, 0.5, 5], fov: 36}, clamp(1 - (d.x) / 1.9), 0.02, t); end(win); badge('THE BACK END', 540, 1270, 118, L(4, 'back', 2) - 0.05, t, {color: YEL});
  });
  fx(L(4, 'back', 2), 'iceskid', 1);
  shot('bank3', L(4, 'around') + 0.5, (t) => {
    const d = drive(t, 'gas', h4); hands(-1, {mouth: 'o', wide: 1.4, brow: 1}); hold(t, 1 - clamp(d.u / 0.25), {lid: 0.05, look: [0, 0.3], wide: 1.2}); fly(d.u, -1); st.move({p: [-9.0, 4.8, 5.5], q: [0.2, 1.2, 5.5], fov: 38}, {p: [-8.4, 4.4, 3.0], q: [0.2, 1.2, 8], fov: 38}, smooth(prog(t, h4 - 0.4, 0.8)), kick(t, h4, 0.28), t); end(win); badge('SNOWBANK', 540, 440, 150, h4, t, {color: SKY});
  });
  fx(h4 - 0.02, 'snowhit', 1); fx(h4, 'thump', 1);
  const s4 = L(4, 'all') - 0.08;
  const mess = (t) => { drive(t, 'gas', h4); snowB.visible = false; [...yS, ...gS].forEach((m) => (m.visible = true)); hatBowl.visible = true; hands(0, {mouth: 'flat', wide: 1, look: [0, 0], blink: (t % 1.6) < 0.12}); hold(t, 0, {lid: 0.55, look: [0, 0]}); bowl.visible = false; G.arms.forEach((a, i) => a.userData.reach(C.g.localToWorld(V(-0.72 + (i ? 0.4 : -0.4), 1.75, 0.0)))); };
  shot('soup3', s4, (t) => { mess(t); const f = car.localToWorld(V(-0.2, 3.5, 8.0)), f2 = car.localToWorld(V(-0.3, 3.4, 7.0)), q = car.localToWorld(V(-0.15, 2.3, 0)); st.move({p: f.toArray(), q: q.toArray(), fov: 34}, {p: f2.toArray(), q: q.toArray(), fov: 34}, prog(t, s4, 1.2)); end(win); });
  fx(s4 + 0.03, 'splatsoup', 1); fx(s4 + 0.3, 'splatsoup', 0.7); fx(L(4, 'soup'), 'boing', 0.5);

  /* 5. three tries */
  let strip = null; const still = [() => h2 + 0.28, () => h3 + 0.26, () => h4 + 0.24];
  const buildStrip = () => { strip = still.map((f, i) => { const c = document.createElement('canvas'); c.width = 1000; c.height = 460; mute = true; paintShot(f()); mute = false; c.getContext('2d').drawImage(st.out, 0, [330, 420, 380][i], 1080, 497, 0, 0, 1000, 460); return c; }); };
  shot('three', L(5) - 0.05, (t) => {
    const c = O.c, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#274a8f'); g.addColorStop(1, '#5b8fd6'); c.fillStyle = g; c.fillRect(0, 0, W, H); if (!strip) return;
    strip.forEach((im, i) => { const q = clamp(spring(t, L(5) + i * 0.16, 2.2, 9), 0, 1.1); if (q < 0.01) return; c.save(); c.translate(540 + (i % 2 ? 1 : -1) * (1 - q) * 900, 480 + i * 385); c.rotate((i - 1) * 0.02 + 0.006 * Math.sin(t * 4 + i)); const z = 1 + 0.04 * prog(t, L(5), 3); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(-420, -170, 840, 340, 40); c.fill(); c.beginPath(); c.roundRect(-406, -156, 812, 312, 30); c.clip(); c.drawImage(im, -406 * z, -187 * z, 812 * z, 374 * z); c.restore(); O.mark(false, 880, 380 + i * 385, 62, clamp(spring(t, L(5, 'same') + i * 0.14, 2.4, 9), 0, 1.2)); });
  });
  [0, 1, 2].forEach((i) => { fx(L(5) + i * 0.16, 'whooshS', 0.4); fx(L(5, 'same') + i * 0.14, 'thump', 0.5); });
  const mo = L(5, 'you') - 0.05;
  shot('more', mo, (t) => {
    // one tire, a grip meter that is already full of demand
    const x = t * 7; const k = [L(5, 'asking'), L(5, 'tires'), L(5, 'more')].reduce((n, a) => n + ease(t, a - 0.1, 0.25), 0) / 3, e = L(5, 'nothing') - 0.1; bSpray.visible = true; bSpray.userData.set(t, {p: [1.2, 0.1, 0.8], rate: 1.4, h: 0.8, r: 0.26, spread: 0.7, drift: [-2, 0.4]}); benchShot(t, x, 1 + 0.02 * Math.sin(t * 60), 0.25, {p: [0.6, 4.4, 14], q: [0, 0.5, 0], fov: 34}, {p: [0.2, 4.1, 13], q: [0, 0.5, 0], fov: 34}, smooth(prog(t, mo, 3)), 0.015 + 0.03 * k, t);
    const c = O.c, q = clamp(spring(t, mo + 0.1, 2.2, 9), 0, 1.08), red = t > e; c.save(); c.translate(540, 520 + (red ? 6 * Math.sin(t * 60) * Math.exp(-3 * (t - e)) : 0)); c.scale(q, q); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(-390, -62, 780, 124, 46); c.fill(); c.fillStyle = '#3a4f86'; c.beginPath(); c.roundRect(-372, -44, 744, 88, 34); c.fill(); const w = 744 * (1 - k); if (w > 34) { c.fillStyle = k > 0.6 ? '#ff6b6b' : k > 0.3 ? '#ffd23f' : '#7be495'; c.beginPath(); c.roundRect(-372, -44, w, 88, 34); c.fill(); } c.restore(); O.text('GRIP LEFT', 540, 385, 104, {scale: q}); badge('ZERO', 540, 520, 96, e, t, {color: RED});
  });
  ['asking', 'tires', 'more'].forEach((w) => fx(L(5, w) - 0.08, 'popS', 0.5)); fx(L(5, 'nothing') - 0.1, 'wrongS', 0.6);

  /* 6. look at one tire */
  const rl = L(6, 'when') - 0.05, a6 = L(6, 'stands');
  // rolling without slipping: the red mark comes to rest on the ice exactly at "stands"; slow motion so the eye can follow it
  const RR = 1.9, dist6 = (t) => { const w = 5.2, slow = 1.15, d = t - a6; return d < -1.0 ? -slow * 1.0 + (d + 1.0) * w * 0.55 : slow * d; };
  shot('one', L(6) - 0.05, (t) => { const x = dist6(t); benchShot.dot = true; benchShot(t, x, x / RR, 0, {p: [0.8, 3.6, 13.5], q: [0, 1.7, 0], fov: 34}, {p: [0.3, 3.2, 12.4], q: [0, 1.7, 0], fov: 34}, smooth(prog(t, L(6), 1.4))); badge('ONE TIRE', 540, 380, 140, L(6, 'one') - 0.05, t, {color: YEL}); });
  shot('trace', rl, (t) => {
    // the camera stays with the ice: the wheel rolls past, and the red mark draws its real path (a cycloid)
    const x = dist6(t), off = x; T.set(x, x / RR); T.dot.visible = true; st.sunAt(ben, 0, 1, 0); st.move({p: [0.2, 3.0, 12.6], q: [0, 1.55, 0], fov: 33}, {p: [0, 2.2, 8.4], q: [0, 1.05, 0.3], fov: 33}, smooth(prog(t, rl + 0.4, 2.6)));
    const a0 = Math.max(rl, t - 2.6); trail.forEach((m, i) => { const tt = lerp(a0, t, i / 45), xx = dist6(tt), th = xx / RR; m.visible = i < 45; const px = xx - (RR - 0.12) * Math.sin(th) - off, py = RR - (RR - 0.12) * Math.cos(th); m.position.set(px, Math.max(0.05, py), 0.95); m.scale.setScalar(0.35 + 0.65 * (i / 45)); }); end(ben);
    label('BARELY SLIDES', L(6, 'barely') - 0.1, t < a6 - 0.12 ? t : 0, 480, V(0, 0.08, 0.95), null, 88); badge('ALMOST STILL', 540, 440, 130, a6 - 0.05, t, {color: GRN}); if (t > a6 - 0.05) { const [X, Yy] = st.px(V(0, 0.08, 0.95)), q = prog(t, a6 - 0.05, 0.6); O.c.strokeStyle = `rgba(142,240,106,${1 - q})`; O.c.lineWidth = 14; O.c.beginPath(); O.c.arc(X, Yy, 40 + 160 * q, 0, 7); O.c.stroke(); }
  });
  const gp = L(6, "that's") - 0.05, gs = L(6, "that's", 2) - 0.05;
  shot('grips', gp, (t) => { const x = 5 + (t - gp) * 6, s = 0.42 * ease(t, gs + 0.1, 0.4); benchShot(t, x, x / RR, s, {p: [4.4, 4.0, 12.2], q: [0, 1.5, 0.2], fov: 34}, {p: [3.8, 3.8, 11.6], q: [0, 1.5, 0.2], fov: 34}, smooth(prog(t, gp, 2))); badge('IT GRIPS', 540, 360, 140, L(6, 'grips') - 0.05, t < gs ? t : 0, {color: GRN}); badge('IT STEERS', 540, 360, 140, L(6, 'steers') - 0.1, t, {color: GRN}); });
  fx(L(6, 'one'), 'popS', 0.6); fx(a6 - 0.03, 'dingS', 0.8); fx(L(6, 'grips'), 'popS', 0.6); fx(L(6, 'steers'), 'dingS', 0.5);

  /* 7-8. feet */
  const no = L(8) - 0.03, bf = L(8, 'ease') - 0.05, un = L(8, 'unwind') - 0.05, wr = L(8, 'the', 4) - 0.05;
  shot('ask', L(7) - 0.05, (t) => {
    if (t < L(7, 'what') - 0.05) { const {x} = drive(t, 'brake', L(7, 'what') + 1.2); void x; hands(0.6, {mouth: 'o', wide: 1.3, brow: 1, look: [-0.2, -0.6], nod: 0.15}); hold(t, 1, {look: [0.8, 0.1], turn: 0.35}); wheelSpray(t, 0.8); follow({p: [4.6, 3.6, 9.4], q: [0, 1.6, 0], fov: 34}, {p: [4.0, 3.4, 8.8], q: [0, 1.6, 0], fov: 34}, prog(t, L(7), 1.6), 0.02, t); end(win); return; }
    const w = Math.sin(t * 9), g = w > 0; pedals(t, {brake: 0, gas: 0, foot: 'brake'}, PC[0], PC[1], prog(t, L(7, 'what'), 1.2)); void g; badge('?', 540, 460, 260, L(7, 'feet') - 0.1, t, {rot: 0.1 * w, color: '#fff'});
  });
  fx(L(7, 'feet') - 0.1, 'popS', 0.7);
  const offF = (t) => ease(t, no + 0.02, 0.5);
  shot('zero', no, (t) => { pedals(t, {off: offF(t)}, {p: [0.8, 6.6, 9.8], q: [0.1, 0.75, -0.2], fov: 34}, {p: [0.8, 7.0, 11.2], q: [0.1, 0.75, 0], fov: 34}, smooth(prog(t, no, 1.6))); if (t < bf) badge('NOTHING.', 540, 460, 190, no, t, {color: GRN}); else { badge('EASE OFF', 540, 400, 150, bf, t, {color: GRN}); const a = st.px(F.ga.f, [0, 0, 0.2]), b = st.px(F.br.f, [0, 0, 0.2]); cross(L(8, 'gas') - 0.08, t, a[0], a[1], 92); cross(L(8, 'brake') - 0.08, t, b[0], b[1], 92); } });
  fx(no, 'dingS', 0.9); fx(L(8, 'gas') - 0.08, 'thump', 0.6); fx(L(8, 'brake') - 0.08, 'thump', 0.6);
  shot('unwind', un, (t) => { const k = ease(t, un + 0.15, 0.7), h = lerp(2.0, 0.35, k); drive.over = {steer: lerp(0.65, 0.12, k), hand: h}; drive(t, 'slide', wr + 3); hands(h, {mouth: 'flat', wide: 1.1, look: [0, -0.4], nod: 0.06}); hold(t, 1, {look: [0.7, 0], turn: 0.25}); follow({p: [2.0, 4.2, 6.0], q: [0.5, 2.0, 0], fov: 34}, {p: [1.7, 4.1, 5.5], q: [0.52, 2.0, 0], fov: 34}, smooth(prog(t, un, 1.4)), 0.008, t); end(win); badge('UNWIND', 540, 340, 150, L(8, 'unwind') + 0.05, t, {color: GRN}); });
  fx(un + 0.15, 'creak', 0.6);
  // the ice pulls the wheel up to speed, then the two match
  const ro = L(8, 'roll') - 0.25;
  shot('roll', wr, (t) => { const v = 8, x = v * (t - wr), k = clamp((t - wr - 0.15) / (ro - wr)), turn = (t < ro ? v * (ro - wr) * 0.42 * k * k : v * (ro - wr) * 0.42 + v * (t - ro)) / RR; if (k < 0.95) { bSpray.visible = true; bSpray.userData.set(t, {p: [1.2, 0.1, 0.8], rate: 1.6, h: 0.9 * (1 - k), r: 0.28 * (1 - k) + 0.01, spread: 0.7, drift: [-2.2, 0.4]}); } const s = 0.4 * ease(t, L(8, 'can') - 0.1, 0.4); benchShot(t, x, turn, s, {p: [2.8, 4.2, 13.2], q: [0, 1.5, 0], fov: 34}, {p: [3.6, 3.8, 11.8], q: [0, 1.5, 0.2], fov: 34}, smooth(prog(t, wr, 2.6))); badge('ROLLING', 540, 360, 150, ro, t < L(8, 'and') ? t : 0, {color: GRN}); badge('STEERING', 540, 360, 150, L(8, 'steer') - 0.2, t, {color: GRN}); });
  fx(ro, 'dingS', 0.6); fx(L(8, 'steer') - 0.15, 'dingS', 0.6);

  /* 9. look where you want to go */
  const nt = L(9, 'not') - 0.05, rd = L(9, 'at', 2) - 0.05, tn = L(9, 'and') - 0.05, fo = L(9, 'the', 3) - 0.05, eB = L(9, 'turn') + 0.9;
  shot('look', L(9) - 0.05, (t) => { const k = ease(t, L(9, 'want') - 0.1, 0.35); drive(t, 'slide', eB + 2); hands(0, {mouth: 'flat', wide: 1.2, look: [lerp(0, 0.95, k), 0], turn: 0.35 * k}); hold(t, 1, {look: [0.4, 0]}); follow({p: [1.4, 3.6, 5.6], q: [0.65, 2.55, 0], fov: 32}, {p: [1.2, 3.4, 4.4], q: [0.7, 2.65, 0], fov: 32}, smooth(prog(t, L(9), 1.2))); end(win); });
  const pov = (t) => { const z = -9 + (t - nt) * 5; return z; };
  const inside = (t, q0, q1, k) => { car.position.set(0, 0, pov(t)); car.rotation.y = 0; C.set({hand: 0.15 * Math.sin(t * 3) + 0.9 * k}); car.updateMatrixWorld(true); st.sunAt(win, 0, 0, pov(t) + 5); you.visible = gus.visible = false; hold(t, 1); const p = [0.45, 3.15, -1.1]; st.move({p: rel(p), q: rel(q0), fov: 50}, {p: rel(p), q: rel(q1), fov: 50}, k, 0.008, t); snow.userData.set(t, 0, 0, pov(t) + 6); you.visible = gus.visible = false; bowl.position.set(-0.72, 1.95, 0.35); end(win); you.visible = gus.visible = true; };
  shot('tree', nt, (t) => { inside(t, [0.2, 2.6, 10], [0.2, 2.7, 10], prog(t, nt, 1)); const [x, y] = st.px(wn.tree, [0, 1.7, 0]); cross(L(9, 'tree') - 0.12, t, x, y, 120); badge('NOT THE TREE', 540, 330, 118, L(9, 'tree') - 0.15, t, {color: RED}); });
  shot('road', rd, (t) => { inside(t, [0.2, 2.6, 10], [6.0, 2.2, 9.5], ease(t, rd, 0.45)); const q = K.along(11), [x, y] = st.px(V(q.x, 0.2, q.z)); tick(L(9, 'road') - 0.12, t, clamp(x, 200, 880), Math.min(y, 1200), 100); badge('THE ROAD', 540, 330, 140, L(9, 'road') - 0.15, t, {color: GRN}); });
  shot('turn', tn, (t) => { const h = 0.75 * ease(t, L(9, 'turn'), 0.9); drive.over = {steer: 0.24 * h / 0.75, hand: h, front: t * 9, rear: t * 9}; drive(t, 'good', eB); hands(h, {mouth: 'flat', wide: 1.05, look: [0.8, 0], turn: 0.3}); hold(t, 1, {look: [0, -0.4], nod: 0.1}); follow({p: [3.4, 3.8, 6.8], q: [0.35, 2.0, 0], fov: 34}, {p: [2.8, 3.7, 6.0], q: [0.4, 2.05, 0], fov: 34}, smooth(prog(t, tn, 1.8))); end(win); badge('GENTLY', 540, 360, 160, L(9, 'gently') - 0.05, t, {color: GRN}); });
  shot('follow', fo, (t) => { const d = drive(t, 'good', eB - 0.6); hands(0.5, {mouth: 'smile', look: [0.5, 0]}); hold(t, 1); const a = car.localToWorld(V(-3.5, 7.0, -11)), b = car.localToWorld(V(0.8, 0.4, 3.4)); void d; st.move({p: a.toArray(), q: b.toArray(), fov: 36}, {p: a.toArray(), q: b.toArray(), fov: 36}, 0); end(win); tick(L(9, 'listen') - 0.05, t, 540, 460, 110); });
  fx(L(9, 'tree') - 0.12, 'wrongS', 0.7); fx(L(9, 'road') - 0.12, 'dingS', 0.7); fx(L(9, 'gently'), 'popS', 0.5); fx(L(9, 'listen'), 'dingS', 0.8); fx(rd, 'whooshS', 0.5);

  /* 10-11. stopping */
  const pr = L(10, 'press') - 0.05, sh = L(10, 'that') - 0.05, pm = L(10, 'the') - 0.05, n11 = L(11) - 0.05, pu = L(11, 'then') - 0.05;
  const dash = (t, on, txt) => { const c = O.c, g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#2b2742'); g.addColorStop(1, '#4a4470'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.save(); c.translate(540, 800); const z = 1 + 0.05 * prog(t, L(10), 2.4); c.scale(z, z); for (const [r, f] of [[390, '#1b1830'], [366, '#38335c'], [340, '#26223f']]) { c.fillStyle = f; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); } c.strokeStyle = '#fff'; c.lineCap = 'round'; for (let i = 0; i <= 10; i++) { const a = 2.36 + (i / 10) * 4.71; c.lineWidth = i % 5 ? 8 : 14; c.beginPath(); c.moveTo(Math.cos(a) * 316, Math.sin(a) * 316); c.lineTo(Math.cos(a) * 276, Math.sin(a) * 276); c.stroke(); } const a = 2.36 + 4.71 * (0.24 + 0.01 * Math.sin(t * 9)); c.strokeStyle = '#ff5a4a'; c.lineWidth = 18; c.beginPath(); c.moveTo(-Math.cos(a) * 50, -Math.sin(a) * 50); c.lineTo(Math.cos(a) * 250, Math.sin(a) * 250); c.stroke(); c.fillStyle = '#ff5a4a'; c.beginPath(); c.arc(0, 0, 34, 0, 7); c.fill(); if (on > 0) { c.save(); c.translate(0, 170); c.scale(on, on); c.shadowColor = '#ffb02e'; c.shadowBlur = 60; c.strokeStyle = c.fillStyle = '#ffb02e'; c.lineWidth = 16; c.beginPath(); c.arc(0, 0, 78, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 112, -0.75, 0.75); c.stroke(); c.beginPath(); c.arc(0, 0, 112, 2.39, 3.89); c.stroke(); c.font = '800 66px Baloo'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('ABS', 0, 6); c.restore(); } c.restore(); void txt; st.vignette(); };
  shot('dash', L(10) - 0.05, (t) => { dash(t, clamp(spring(t, L(10, 'anti-lock') - 0.15, 2.4, 9), 0, 1.1)); badge('HAVE TO STOP?', 540, 300, 108, L(10, 'have'), t < L(10, 'with') ? t : 0, {color: '#fff'}); badge('ABS', 540, 300, 180, L(10, 'with'), t, {color: '#ffb02e'}); });
  shot('press', pr, (t) => { const p = ease(t, pr + 0.05, 0.35), s = t > sh ? 1 : 0; pedals(t, {brake: 0.94 * p + 0.06 * s * Math.sin(t * 75)}, {p: [2.0, 5.6, 7.6], q: [-0.2, 1.4, -0.9], fov: 34}, {p: [1.2, 5.0, 6.6], q: [-0.3, 1.4, -0.9], fov: 34}, smooth(prog(t, pr, 3)), 0); if (t < sh) { badge('PRESS FIRMLY', 540, 330, 124, L(10, 'press'), t, {color: GRN}); badge('AND HOLD', 540, 470, 124, L(10, 'hold') - 0.1, t, {color: GRN}); } else { badge('SHAKING = NORMAL', 540 + 5 * Math.sin(t * 80), 380, 100, sh + 0.05, t, {color: YEL}); } });
  // ABS: the wheel is let go again and again before it can lock, so it keeps turning in little steps
  shot('pumping', pm, (t) => { const x = 6 * (t - pm) - 0.6 * (t - pm) ** 2, f = 7, ph = (t * f) % 1, turn = (x - 0.22 * Math.sin(ph * 6.283)) / RR; benchShot(t, x, turn, 0.3, {p: [3.6, 4.0, 12.4], q: [0, 1.5, 0.1], fov: 34}, {p: [3.2, 3.8, 11.8], q: [0, 1.5, 0.1], fov: 34}, prog(t, pm, 1.8), 0.012, t); const on = ph < 0.5; O.pill(on ? 'BRAKE' : 'LET GO', 540, 360, 110, {bg: on ? '#ff8f86' : '#7be495'}); badge('MANY TIMES A SECOND', 540, 520, 76, L(10, 'pumping'), t); });
  fx(L(10, 'anti-lock') - 0.15, 'dingS', 0.6); fx(pr + 0.2, 'thump', 0.7); fx(sh, 'absbuzz', 0.9); fx(pm, 'absbuzz', 0.8);
  const pump = (t) => { const a = L(11, 'pumping') - 0.3; return t < a ? 0 : 0.5 + 0.5 * Math.sin((t - a) * 7.5 - 1.57); };
  shot('noabs', n11, (t) => { pedals(t, {brake: 0.75 * pump(t)}, {p: [3.6, 6.8, 6.4], q: [-0.3, 1.4, -0.9], fov: 34}, {p: [3.0, 6.4, 6.0], q: [-0.3, 1.4, -0.9], fov: 34}, smooth(prog(t, n11, 2.8))); badge('NO ABS?', 540, 330, 140, L(11, 'no'), t < pu ? t : 0, {color: '#ffb02e'}); if (t > pu) { const p = pump(t); badge('PUMP', 540, 330, 150 + 14 * p, pu + 0.05, t, {color: GRN}); badge('GENTLY', 540, 480, 120, L(11, 'gently') - 0.05, t, {color: GRN}); } });
  [0, 1, 2].forEach((i) => fx(L(11, 'pumping') - 0.3 + 0.42 + i * 0.84, 'softpress', 0.6));

  /* 12. ten times the road */
  const e12 = L(12) - 0.05, stp = L(12, 'on') - 0.05, dur = L(12, 'road') + 0.15 - stp;
  shot('ten', e12, (t) => {
    // both start braking at the same line and speed; constant deceleration, ten times weaker on ice
    const u = Math.max(0, t - stp), v0 = 2 * 30 / dur, tq = dur / 10, dry = u < tq ? v0 * u - (v0 / tq) * u * u / 2 : 3, ice = u < dur ? v0 * u - (v0 / dur) * u * u / 2 : 30, pre = Math.max(-9, (t - stp) * v0 * 0.5); const z = [t < stp ? pre : dry, t < stp ? pre : ice];
    dc.forEach((c, i) => { c.position.z = z[i] - 1.4; c.userData.set({front: i ? 0 : z[i], rear: i ? 0 : z[i], pitch: u > 0 && z[i] < [3, 30][i] ? 0.05 : 0}); }); const m = Math.max(0, z[1]); st.sunAt(dis, 0, 0, 12); const k = smooth(prog(t, stp + 0.2, dur * 0.7)); st.move({p: [0, 9, -10], q: [0, 0, 3.5], fov: 34}, {p: [0, 56, -20], q: [0, 0, 9.6], fov: 34}, k); end(dis); void m;
    badge('BRAKE EARLY', 540, 330, 120, L(12, 'start') - 0.05, t < stp ? t : 0, {color: YEL}); const a = st.px(V(2.2, 0, z[0] + 1.6)), b = st.px(V(-2.2, 0, z[1] + 1.6)); if (t > stp + tq) O.pill('DRY: 1', clamp(a[0] + 150, 0, 880), a[1] + 40, 60, {scale: clamp(spring(t, stp + tq, 2.4, 9), 0, 1.1), bg: '#7be495'}); if (t > L(12, 'ten') - 0.1) O.pill(`ICE: ${Math.max(1, Math.round(z[1] / 3))}`, clamp(b[0] - 60, 190, 880), Math.max(330, b[1] - 60), 72, {scale: clamp(spring(t, L(12, 'ten') - 0.1, 2.4, 9), 0, 1.1), bg: '#ff8f86'});
  });
  fx(stp, 'iceskid', 0.8); fx(stp + 0.2, 'popS', 0.5); fx(L(12, 'road') + 0.1, 'wrongS', 0.5);

  /* 13. less */
  const ls = L(13, 'you', 2) - 0.05, gg = L(13, 'and') - 0.05, ck = L(13, 'so') - 0.05, eC = ls - 0.5;
  const warm = () => { win.userData.sun.intensity = 2.2; };
  shot('moreless', L(13) - 0.05, (t) => { warm(); drive(t, 'good', eC + 3.2); hands(0.1 * Math.sin(t * 2), {mouth: 'smile', wide: 1, look: [0, 0]}); hold(t, 1); follow({p: [7.5, 3.0, 5.5], q: [0, 2.0, 0.5], fov: 36}, {p: [6.8, 2.8, 6.5], q: [0, 2.0, 0.5], fov: 36}, prog(t, L(13), 1.9)); end(win); badge('MORE', 540, 380, 170, L(13, 'more') - 0.1, t, {color: RED}); cross(L(13, 'more') + 0.12, t, 830, 380, 80); });
  shot('less', ls, (t) => { warm(); drive(t, 'good', eC); hands(0.5, {mouth: 'smile', wide: 1, look: [0.4, 0]}); hold(t, 1); const a = car.localToWorld(V(2.6, 4.0, 12)), b = car.localToWorld(V(0, 2.1, 0)); st.move({p: a.toArray(), q: b.toArray(), fov: 32}, {p: a.toArray(), q: b.toArray(), fov: 32}, 0); end(win); badge('LESS', 540, 380, 200, L(13, 'less') - 0.1, t, {color: GRN}); });
  const gcam = (t, a, b, k) => { const w = (v) => car.localToWorld(V(...v)).toArray(); st.move({p: w(a.p), q: w(a.q), fov: a.fov}, {p: w(b.p), q: w(b.q), fov: b.fov || a.fov}, k, 0, t); };
  shot('nodrop', gg, (t) => { warm(); drive(t, 'good', eC); hands(0.3, {mouth: 'smile', look: [-0.8, 0], turn: -0.3}); hold(t, 1, {look: [0, -0.5], nod: 0.1, lid: 0.45}, [0, 0.03 * Math.sin(t * 2)]); gcam(t, {p: [-0.2, 3.6, 6.6], q: [-0.5, 2.3, 0], fov: 33}, {p: [-0.5, 3.5, 5.6], q: [-0.66, 2.3, 0], fov: 33}, smooth(prog(t, gg, 1.6))); end(win); badge('NOT ONE DROP', 540, 340, 124, L(13, 'not') - 0.05, t, {color: GRN}); });
  shot('cake', ck, (t) => { warm(); drive(t, 'good', eC); const q = clamp(spring(t, L(13, 'brought') - 0.05, 1.8, 6), 0, 1.2); hands(0.2, {mouth: 'o', wide: 1.35, brow: 1, look: [-0.9, 0.2], turn: -0.4}); hold(t, 1, {look: [0.2, 0.4], lid: 0.35, brow: 0.6}); bowl.visible = false; cake.visible = q > 0.01; cake.scale.setScalar(0.95 * Math.max(0.01, q)); cake.position.set(-0.88, 1.88, 0.28); cake.userData.set(t, 1.6); G.arms.forEach((a, i) => a.userData.reach(C.g.localToWorld(V(-0.72 + (i ? 0.42 : -0.42), 1.9, 0.2)), 0.8)); gcam(t, {p: [0.2, 3.9, 9.4], q: [0, 2.4, 0], fov: 34}, {p: [0.1, 3.8, 8.6], q: [0, 2.45, 0], fov: 34}, smooth(prog(t, ck, 1.8))); end(win); });
  fx(L(13, 'more') - 0.05, 'wrongS', 0.5); fx(L(13, 'less') - 0.05, 'dingS', 0.7); fx(L(13, 'not'), 'popS', 0.6); fx(L(13, 'brought') - 0.05, 'whooshS', 0.6); fx(L(13, 'cake') + 0.1, 'boing', 0.7);

  /* ---------- rewinds ---------- */
  const RW = [[L(2, 'rewind') - 0.08, L(3) - 0.05, L(2) + 0.05], [L(3, 'rewind') - 0.08, L(4) - 0.05, L(3) + 0.05], [L(4, 'rewind') - 0.08, L(5) - 0.05, L(4) + 0.05]];
  RW.forEach(([a]) => fx(a, 'rewind3', 0.85));
  const vhs = (t, a) => { const c = O.c; c.save(); c.fillStyle = 'rgba(30,60,160,.22)'; c.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) { const y = ((rnd(Math.floor(t * 30) + i * 13) * H) | 0), h = 12 + rnd(i + Math.floor(t * 30)) * 46; c.drawImage(st.out, 0, y, W, h, 40 * (rnd(i * 3 + Math.floor(t * 30)) - 0.5) * 3, y, W, h); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(0, y, W, 5); } c.restore(); const q = clamp(spring(t, a, 2.6, 9), 0, 1.15); c.save(); c.translate(540, 900); c.scale(q, q); for (const [e, colr] of [[16, '#1b1830'], [0, '#fff']]) for (const x of [-40, 110]) { c.fillStyle = c.strokeStyle = colr; c.lineJoin = 'round'; c.lineWidth = e * 2; c.beginPath(); c.moveTo(x + 20, -90); c.lineTo(x - 120, 0); c.lineTo(x + 20, 90); c.closePath(); c.fill(); if (e) c.stroke(); } c.restore(); };
  hum.push({name: 'cabin', a: 0, b: h2, gain: 1.6}, {name: 'cabin', a: L(3), b: h3, gain: 1.5}, {name: 'cabin', a: L(4), b: h4, gain: 1.7}, {name: 'cabin', a: L(6), b: duration, gain: 1.1});

  shots.sort((a, b) => a.at - b.at);
  function paintShot(t) { let i = shots.length - 1; while (i > 0 && shots[i].at > t) i--; reset(); Z = ZOOM[shots[i].name] || 1; shots[i].run(t); }
  const frame = (t) => { if (!strip) buildStrip(); const r = RW.find(([a, b]) => t >= a && t < b); if (r) { const [a, b, to] = r; paintShot(lerp(a - 0.02, to, prog(t, a, b - a))); vhs(t, a); } else paintShot(t); hud(t); O.captions(words, chunks, t, 1440); };
  return {duration, shots, sfx, hum, frame};
};
