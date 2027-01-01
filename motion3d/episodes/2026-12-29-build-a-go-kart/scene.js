// "If you build a go-kart, don't forget to lift a wheel": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, rnd, mesh, group, box, ball, cyl, toon} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeKart, wheel, bar, setBar, RX, RR, RZ, FX, FR, FZ, CASTER, YELL, DARK} from './kart.js';
import {straight, ring, pit, pad, person, diffAxle, coil, shock, bigClutch, seesaw, stopSign, tyre} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, ctx = st.c, GRN = '#35c26b', REDC = '#ff4b4b', YEL = '#FFD23F', SKY = ['#58b7f5', '#c9ecff'];
  /* ---------- sets ---------- */
  const pitS = st.scene(...SKY, {area: 9}); pit(pitS);
  const pitB = st.scene(...SKY, {area: 9, dir: [-5, 11, 7]}); pit(pitB, 0xffc53a);
  const strS = st.scene(...SKY, {area: 12}), STR = straight(strS).userData;
  const ringS = st.scene(...SKY, {area: 13}); ring(ringS);
  const plain = (a, b, padCol, o = {}) => { const s = st.scene(a, b, {area: 9, ...o}); if (padCol !== null) pad(s, padCol); return s; };
  const purple = plain('#7a5fd6', '#4c3a9c', null), teal = plain('#2aa7a0', '#176f78', 0x145a63), orange = plain('#ffb05c', '#f08a3c', null), navy = plain('#3a4fa8', '#232e70', null);
  const magenta = plain('#d65f9c', '#9c3a78', 0x7a2c5e), blue = plain('#4f8fe6', '#2c5cb0', 0x234a8f), green = plain('#4fbf8a', '#2c8a66', 0x226e51), violet = plain('#9a7be6', '#5f48b0', 0x4a378c), dteal = plain('#2f8f9e', '#1d5f70', null), amber = plain('#ffcf5c', '#f0a53c', 0xc98424);

  const k = makeKart(pitS), k2 = makeKart(strS, {body: 0x57b8e8, tube: 0xf7f3ea, suit: 0xe2574c, hub: 0xf7f3ea});
  const put = (kk, scene, x, y, z, ry = 0, s = 1, roll = 0) => { if (kk.root.parent !== scene) scene.add(kk.root); kk.root.position.set(x, y, z); kk.root.rotation.set(roll, ry, 0); kk.root.scale.setScalar(s); if (kk === k) st.sunAt(scene, x, 0, z); };
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const film = makeFilm(st, words, {z0: 1, reset: () => { ex.forEach((o) => (o.visible = false)); k2.root.visible = false; k.root.visible = true; }});
  const {O, L, duration, shot, fx, hum, label, badge} = film;
  const end = (s) => { st.draw(s); st.vignette(); };

  /* ---------- helpers ---------- */
  const puffMat = (c) => new THREE.MeshToonMaterial({color: c, transparent: true, opacity: 0.7, depthWrite: false, gradientMap: toon(1).gradientMap});
  const pool = (scene, n = 8, c = 0xffffff) => [...Array(n)].map(() => keep(mesh(ball(0.26, 12, 8), c, {parent: scene, mat: puffMat(c), line: 0, shadow: false})));
  const smoke = {str: pool(strS), ring: pool(ringS, 12), pit: pool(pitS), strD: pool(strS, 6, 0x3a3850), ringG: pool(ringS, 10, 0xd9c08a)};
  /** puffs streaming from a world point; dir = drift per unit of age */
  const puff = (list, t, p, on, dir = [-1.8, 0.8, 0], rate = 2.2, size = 1) => list.forEach((m, i) => { const u = (t * rate + i / list.length) % 1; m.visible = on; m.position.set(p[0] + dir[0] * u + (rnd(i) - 0.5) * 0.3, p[1] + dir[1] * u, p[2] + dir[2] * u + (rnd(i + 4) - 0.5) * 0.4); m.scale.setScalar((0.35 + u * 0.9) * size); m.material.opacity = 0.75 * (1 - u); });
  const V = new THREE.Vector3(), wp = (obj, off = [0, 0, 0]) => { V.set(...off); obj.localToWorld(V); return [V.x, V.y, V.z]; };
  const exhaust = (list, t, on = true, dir) => { k.root.updateMatrixWorld(true); puff(list, t, wp(k.engine, [-0.55, 0.78, 0]), on, dir); };
  const purr = (t, a = 0.012) => { k.engine.position.y = 0.42 + a * Math.sin(t * 70); };
  const arr2 = (a, b, col, q = 1, w = 26) => { q = clamp(q); if (q < 0.02) return; const c = ctx, ex2 = lerp(a[0], b[0], q), ey = lerp(a[1], b[1], q), dx = ex2 - a[0], dy = ey - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, h = Math.min(l * 0.6, w * 2.4), hw = w * 1.5, bx = ex2 - ux * h, by = ey - uy * h;
    c.save(); c.lineJoin = 'round'; c.beginPath(); c.moveTo(a[0] + nx * w / 2, a[1] + ny * w / 2); c.lineTo(bx + nx * w / 2, by + ny * w / 2); c.lineTo(bx + nx * hw, by + ny * hw); c.lineTo(ex2, ey); c.lineTo(bx - nx * hw, by - ny * hw); c.lineTo(bx - nx * w / 2, by - ny * w / 2); c.lineTo(a[0] - nx * w / 2, a[1] - ny * w / 2); c.closePath(); c.strokeStyle = '#1b1830'; c.lineWidth = 14; c.stroke(); c.fillStyle = col; c.fill(); c.restore(); };
  const pop = (t, a) => clamp(spring(t, a, 2.4, 8), 0, 1.25);
  const mark = (ok, x, y, r, t, a) => O.mark(ok, x, y, r, pop(t, a));
  const pill = (s, x, y, size, t, a, o = {}) => O.pill(s, x, y, size, {scale: pop(t, a), ...o});
  const burst = (x, y, r, q, col = YEL) => { if (q < 0.02) return; const c = ctx; c.save(); c.translate(x, y); c.scale(q, q); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, rr = i % 2 ? r * 0.5 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.lineJoin = 'round'; c.strokeStyle = '#1b1830'; c.lineWidth = 12; c.stroke(); c.fillStyle = col; c.fill(); c.restore(); };
  const RK = 6.6;
  const onRing = (kk, th, o = {}) => { const R = o.R ?? RK; put(kk, ringS, R * Math.cos(th), o.y || 0, R * Math.sin(th), -th - PI / 2 + (o.yaw || 0), 1, o.roll || 0); kk.roll(th * RK); };
  /** world point given in the frame of a kart at ring angle th: [ahead, up, right(=toward the centre)] */
  const rel = (th, v, R = RK) => [R * Math.cos(th) - Math.sin(th) * v[0] - Math.cos(th) * v[2], v[1], R * Math.sin(th) + Math.cos(th) * v[0] - Math.sin(th) * v[2]];
  const road = (kk, x, d, z = 0.6) => { put(kk, strS, x, 0, z); if (kk === k) STR.scroll(d); kk.roll(d); };

  /* ---------- 0 hook ---------- */
  const tW = L(0, 'four'), tAnd = L(0, 'and'), hookCam = [{p: [3.6, 4.6, 12.6], q: [-0.75, 1.3, 0.5], fov: 34}, {p: [2.6, 3.4, 11.2], q: [-0.6, 1.25, 0.5]}];
  const hookPose = (t) => {
    k.parts(0); put(k, pitS, 0, 0, 0.6, 0.3); k.crew(t > tAnd - 0.12); k.pose({drvY: 2.6 * drop(t, tAnd - 0.12, 0.32)});
    k.engine.position.y = 0.42 + 3.2 * drop(t, 0.1, 0.4); const q = squash(t, 0.5, 0.22); k.engine.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5);
    [...k.rw, ...k.fw].forEach((w, i) => w.scale.setScalar(Math.max(0.001, clamp(spring(t, tW - 0.3 + i * 0.11, 2.6, 8), 0, 1.2))));
  };
  shot('hook', 0, (t) => {
    hookPose(t); if (t > tAnd + 0.2) purr(t, 0.02); st.move(...hookCam, smooth(prog(t, 0, tAnd + 0.4))); end(pitS);
    O.text('IF YOU BUILD A', 540, 250, 78); O.text('GO-KART', 540, 376, 150, {color: YEL, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget to lift a wheel", 540, 500, 62, 0.9, t);
  });
  fx(0.5, 'clunk', 0.9); fx(0.75, 'ratchet', 0.7); for (let i = 0; i < 4; i++) fx(tW - 0.3 + i * 0.11, 'pop', 0.55); fx(tAnd + 0.18, 'thump', 0.6);
  shot('go', tAnd + 0.34, (t, a) => {
    k.parts(0); const u = t - a, d = u * 7 + 5 * u * u; road(k, -1.2 + u * 1.3, d); k.pose(); purr(t, 0.02); exhaust(smoke.str, t);
    st.move({p: [4.5, 2.8, 12.5], q: [0, 1.0, 0.5], fov: 34}, {p: [2.5, 2.4, 12], q: [0.6, 1.0, 0.5]}, prog(t, a, 1.3)); end(strS); badge('VROOM!', 540, 390, 140, a + 0.12, t, {rot: -0.05});
  });
  fx(tAnd + 0.3, 'rev', 0.7);

  /* ---------- 1 chained + stall ---------- */
  shot('chain', L(1) - 0.05, (t, a) => {
    k.parts(0); const d = (t - a) * 8 + 20; road(k, 0, d); k.pose(); purr(t, 0.02);
    st.move({p: [-3.2, 6.4, 2.6], q: [-0.85, 0.5, 1.05], fov: 26}, {p: [-2.9, 5.6, 2.3], q: [-0.85, 0.5, 1.05]}, prog(t, a, 2.4)); end(strS);
    badge('ENGINE', 400, 330, 84, L(1, 'engine'), t); badge('= WHEELS', 620, 430, 84, L(1, 'chained'), t, {color: YEL}); label('CHAIN', L(1, 'chained') + 0.15, t, 620, k.chain[0], [0, 0.05, 0], 62);
  });
  const tStop = L(1, 'stop') + 0.25, tDie = L(1, 'dies') - 0.05, sign = keep(stopSign(strS, [0, 0, -2.2]));
  shot('stall', L(1, 'so') - 0.05, (t, a) => {
    k.parts(0); const q = prog(t, a, tStop - a), D = 7, d = 40 + D * (1 - (1 - q) ** 2), stopped = t > tStop, dead = t > tDie; road(k, 0.2, d); k.pose();
    sign.visible = true; sign.position.x = 2.4 + (40 + D - d);
    if (!dead) { purr(t, stopped ? 0.05 : 0.02); if (stopped) { k.engine.rotation.z = 0.07 * Math.sin(t * 40); k.root.position.x += 0.03 * Math.sin(t * 43); } exhaust(smoke.str, t, true, stopped ? [-0.4, 1.6, 0] : undefined); }
    else { const u = t - tDie; k.engine.rotation.z = -0.12 * Math.min(1, u * 6); k.root.updateMatrixWorld(true); const e = wp(k.engine, [-0.3, 0.8, 0]); smoke.strD.forEach((m, i) => { const v = clamp(u * 1.4 - i * 0.06); m.visible = v > 0 && v < 1; m.position.set(e[0] - 0.2 + (rnd(i) - 0.5) * 0.7, e[1] + v * 2.2, e[2] + (rnd(i + 3) - 0.5) * 0.5); m.scale.setScalar(0.6 + v * 1.4); m.material.opacity = 0.8 * (1 - v); }); }
    st.move({p: [1.5, 2.6, 13.5], q: [0.2, 1.3, 0.5], fov: 34}, {p: [0.4, 2.2, 11.5], q: [-0.1, 1.1, 0.5]}, ease(t, tStop - 0.3, 1.2)); end(strS);
    if (dead) { const e = st.px(k.engine, [0, 0.5, 0]); mark(false, e[0] + 90, e[1] - 150, 70, t, tDie); badge('STALLED', 540, 380, 130, tDie + 0.05, t, {color: '#ff6b6b', rot: -0.04}); }
  });
  fx(L(1, 'so'), 'brake', 0.5); fx(tStop, 'sputter', 0.8); fx(tDie, 'buzz', 0.6); fx(tDie + 0.1, 'hiss', 0.4);

  /* ---------- 2 centrifugal clutch ---------- */
  const big = keep(bigClutch(purple)); big.position.set(0, 3.3, 0); big.scale.setScalar(0.88);
  const tRev = L(2, 'rev'), tSw = L(2, 'swing'), tGrip = L(2, 'grip') + 0.05;
  const clutchAt = (t) => { big.visible = true; const out = ease(t, tSw, 0.5); big.userData.set(1.5 * t + 9 * Math.max(0, t - tRev) ** 1.7, out, 11 * Math.max(0, t - tGrip) ** 1.6); return out; };
  shot('shoes', L(2) - 0.05, (t, a) => {
    k.root.visible = false; clutchAt(t); st.move({p: [0, 3.6, 13.5], q: [0, 3.5, 0], fov: 34}, {p: [0, 3.4, 12], q: [0, 3.5, 0]}, prog(t, a, 2.4)); end(purple);
    badge('ENGINE IDLING', 540, 330, 82, a + 0.15, t); const s = st.px(big, [1.25 * Math.cos(-1.5 * t), 1.25 * Math.sin(-1.5 * t), 0.3]); O.callout('SHOES', 540, 470, s, pop(t, L(2, 'shoes') - 0.1), 64);
  });
  shot('shoes2', tRev - 0.05, (t, a) => {
    k.root.visible = false; const out = clutchAt(t); st.move({p: [4.5, 4.6, 11.5], q: [0, 3.5, 0], fov: 34}, {p: [3.4, 4.2, 11], q: [0, 3.5, 0]}, prog(t, a, 2.6), t > tGrip ? 0.05 * Math.exp(-5 * (t - tGrip)) : 0, t); end(purple);
    if (t < tGrip) badge('REV!', 540, 340, 150, tRev, t, {color: YEL}); else badge('GRIP!', 540, 340, 150, tGrip, t, {color: '#8ef06a'});
    const c0 = st.px(big, [0, 0, 0.4]); for (let i = 0; i < 3; i++) { const an = i * 2.094 + 0.5, e = st.px(big, [Math.cos(an) * 1.9, Math.sin(an) * 1.9, 0.4]), s0 = [lerp(c0[0], e[0], 0.35), lerp(c0[1], e[1], 0.35)]; if (t < tGrip + 0.5) arr2(s0, e, GRN, prog(t, L(2, 'outward') - 0.1, 0.3) * out, 22); }
    label('DRUM', tGrip + 0.1, t, 520, big, [1.9 * Math.cos(2.4), 1.9 * Math.sin(2.4), 0.3], 62);
  });
  fx(tRev, 'rev', 0.8); fx(tSw + 0.3, 'clack', 0.8); fx(tGrip, 'whirl', 0.6);
  const tCl = L(2, "that's");
  shot('clutchOn', tCl - 0.05, (t, a) => {
    k.parts(1); put(k, pitS, 0, 0, 0.6, 0.25); k.pose(); const dd = drop(t, a + 0.05, 0.3); k.clutch.position.y = 0.27 + 2.2 * dd; k.clutch.scale.setScalar(1 + 0.25 * squash(t, a + 0.35, 1)); if (t > a + 0.5) { purr(t, 0.015); k.drum.rotation.z = -t * 9; }
    st.move({p: [-2.9, 5.6, 2.0], q: [-0.75, 0.6, 1.0], fov: 24}, {p: [-2.6, 5.0, 1.8], q: [-0.75, 0.6, 1.0]}, prog(t, a, 1.8)); end(pitS); label('CENTRIFUGAL CLUTCH', tCl + 0.3, t, 400, k.clutch, [0, 0.1, 0], 62);
  });
  fx(tCl + 0.3, 'clunk', 0.8); fx(tCl + 0.4, 'ding', 0.5);

  /* ---------- 3 brake ---------- */
  const tHit = L(3, 'stop') + 0.05, wall = [...Array(15)].map((_, i) => keep(tyre(strS, [0, 0, 0], [0x2c2a40, 0xe2574c, 0xf7f3ea][i % 3]))), wallAt = (x, u) => wall.forEach((m, i) => { const col = i % 5, row = Math.floor(i / 5), g = Math.max(0, u); m.visible = true; m.position.set(x + (rnd(i) * 8 + 5) * g, Math.max(0.17, 0.17 + row * 0.34 + (3 + rnd(i + 9) * 7) * g - 9 * g * g), -0.9 + col * 0.72 + (rnd(i + 20) - 0.5) * 9 * g); m.rotation.set(PI / 2 + g * (3 + rnd(i) * 8), g * 5 * rnd(i + 2), 0); });
  shot('nostop', L(3) - 0.05, (t, a) => {
    k.parts(1); const v = 13, d = 60 + (t - a) * v; road(k, -0.6, d); k.pose(); purr(t, 0.02); exhaust(smoke.str, t); k.headG.rotation.z = t > L(3, 'and') ? 0.25 : 0; wallAt(-0.6 + 1.9 + v * (tHit - t) * (t < tHit ? 1 : 0), t - tHit);
    st.move({p: [5, 3.0, 14], q: [0.8, 1.1, 0.5], fov: 34}, {p: [3.5, 2.6, 13], q: [0.8, 1.1, 0.5]}, prog(t, a, 2.2), t > tHit ? 0.16 * Math.exp(-5 * (t - tHit)) : 0, t); end(strS);
    if (t < tHit) badge('NO BRAKES!', 540, 380, 120, L(3, "won't") - 0.1, t, {color: '#ff6b6b', rot: -0.04}); else badge('CRASH!', 540, 380, 170, tHit, t, {rot: 0.05});
  });
  fx(tHit, 'crash', 1); fx(L(3) + 0.1, 'rev', 0.6);
  const tDisc = L(3, 'disc') - 0.2, tCal = L(3, 'caliper') - 0.1, tPin = L(3, 'pinches'), sparks = [...Array(8)].map(() => keep(mesh(ball(0.05, 8, 6), 0xffd23f, {parent: pitB, line: 2, shadow: false, glow: 0.9})));
  shot('disc', L(3, 'so') - 0.05, (t, a) => {
    k.parts(2); put(k, pitB, 0, 0, 0.6, -0.15); k.pose(); const dd = drop(t, tDisc, 0.32); k.disc.position.y = RR + 2.4 * dd; k.disc.visible = t > tDisc - 0.02; k.disc.rotation.z = t < tPin ? -t * 7 : -tPin * 7 - (1 - Math.exp(-(t - tPin) * 5)) * 1.2; k.rw.forEach((w) => (w.userData.rot.rotation.z = k.disc.rotation.z));
    const cd = drop(t, tCal, 0.3); k.caliper.visible = t > tCal - 0.02; k.caliper.position.set(RX + 0.26 + 1.2 * cd, RR + 0.16 + 1.8 * cd, -0.42); const pin = ease(t, tPin - 0.05, 0.15); k.pads.forEach((p, i) => (p.position.z = (i ? -1 : 1) * lerp(0.1, 0.045, pin)));
    k.root.updateMatrixWorld(true); const c = wp(k.caliper, [-0.1, -0.05, 0]); sparks.forEach((m, i) => { const u = (t - tPin) * 2.2 - i * 0.04; m.visible = u > 0 && u < 1; m.position.set(c[0] - u * (0.5 + rnd(i)), c[1] + u * (0.6 + rnd(i + 3) * 1.2) - 1.6 * u * u, c[2] + (rnd(i + 6) - 0.5) * 1.6 * u); });
    st.move({p: [-4.6, 3.1, 3.9], q: [-1.2, 0.5, 0.3], fov: 24}, {p: [-4.0, 2.6, 3.3], q: [-1.2, 0.5, 0.25]}, prog(t, a, 3.6)); end(pitB);
    label('DISC', tDisc + 0.35, t, 360, k.disc, [0, 0.2, 0], 64); if (t > tCal + 0.25) label('CALIPER', tCal + 0.3, t, 500, k.caliper, [0, 0.1, 0], 64);
  });
  fx(tDisc + 0.32, 'clang', 0.8); fx(tCal + 0.3, 'clunk', 0.7); fx(tPin, 'squeal', 0.7);
  const tOne = L(3, 'one', 2), tBr = tOne + 0.25, tDB = L(3, "that's");
  shot('brakeStop', tOne - 0.05, (t, a) => {
    k.parts(2); const q = prog(t, tBr, 0.9), D = 6, d = 90 + (t < tBr ? (t - tBr) * 13 : D * (1 - (1 - q) ** 2)); road(k, 0.3, d); k.pose(); purr(t, 0.02); if (t > tBr && q < 1) { k.rw.forEach((w) => (w.userData.rot.rotation.z = 1)); k.root.rotation.z = -0.03 * Math.sin(q * PI); }
    wallAt(0.3 + 2.25 + (90 + D - d), 0); k.root.updateMatrixWorld(true); const r0 = wp(k.rw[0], [0, -0.3, 0]); puff(smoke.str, t, r0, t > tBr && q < 1, [-1.6, 0.7, 0], 3, 0.8);
    st.move({p: [5.5, 2.6, 12.5], q: [1.2, 1.0, 0.5], fov: 34}, {p: [4.2, 2.3, 11.5], q: [1.2, 0.9, 0.5]}, prog(t, a, 2.8)); end(strS);
    if (t < tDB) { badge('ONE BRAKE', 540, 320, 110, tOne, t); badge('BOTH WHEELS', 540, 440, 96, L(3, 'both'), t, {color: YEL}); } label('DISC BRAKE', tDB + 0.1, t, 400, k.disc, [0, 0, 0], 84);
  });
  fx(tBr, 'skid', 0.8); fx(tDB + 0.1, 'ding', 0.55);

  /* ---------- 4 plow ---------- */
  const th0 = 0.85, tPl = L(4, 'plows') - 0.15;
  shot('plow', L(4) - 0.05, (t, a) => {
    k.parts(2); const u = t - a, s = u * 4.6, f = [-Math.sin(th0), Math.cos(th0)], p0 = rel(th0, [-5.5, 0, 0]); put(k, ringS, p0[0] + f[0] * s, 0, p0[2] + f[1] * s, -th0 - PI / 2); k.roll(s);
    k.pose({steer: 0.55 * ease(t, a + 0.5, 0.4), jack: false}); purr(t, 0.02); const off = Math.hypot(k.root.position.x, k.root.position.z) > 9.7; k.root.updateMatrixWorld(true); puff(smoke.ringG, t, wp(k.rw[1], [0, -0.3, 0]), off, [f[0] * -1.5, 0.9, f[1] * -1.5], 2.6, 1.1); if (off) k.root.position.y = 0.04 * Math.abs(Math.sin(t * 30));
    st.move({p: [-1, 12, 22], q: [0.5, 0, 7.4], fov: 34}, {p: [-1, 10, 21], q: [0.5, 0, 8.2]}, prog(t, a, 3.2)); end(ringS);
    // the line the driver wanted, and the one the kart takes
    ctx.save(); ctx.setLineDash([26, 22]); ctx.lineCap = 'round'; for (const [w, col] of [[20, '#1b1830'], [10, GRN]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); for (let i = 0; i <= 24; i++) { const q = st.px(new THREE.Vector3(...rel(th0 + i * 0.05, [0, 0.05, 0]))); i ? ctx.lineTo(...q) : ctx.moveTo(...q); } ctx.stroke(); } ctx.restore();
    const n = st.px(k.root, [1.8, 0.3, 0]), n2 = st.px(k.root, [5, 0.3, 0]); arr2(n, n2, REDC, prog(t, tPl, 0.3), 30); if (t > tPl + 0.5) mark(false, 540, 420, 90, t, tPl + 0.5);
  });
  fx(tPl, "skid", 0.7); fx(tPl + 0.9, 'buzz', 0.5); fx(tPl + 0.6, 'gravel', 0.6);

  /* ---------- 5 solid axle ---------- */
  const stand = keep(mesh(box(1.6, 0.5, 0.9, 0.05), 0xffc53a, {parent: teal, p: [-0.2, 0.25, 0]}));
  shot('axle', L(5) - 0.05, (t, a) => {
    k.parts(2); put(k, teal, 0, 0.36, 0); stand.visible = true; stand.position.set(-0.5, 0.26, 0); k.pose(); k.roll(t * 3); purr(t, 0.012);
    st.move({p: [-10.8, 3.4, 2.4], q: [-1.1, 0.9, 0], fov: 30}, {p: [-10, 2.8, 1.5], q: [-1.1, 0.9, 0]}, prog(t, a, 3)); end(teal);
    badge('ONE SOLID AXLE', 540, 330, 92, L(5, 'one') - 0.1, t, {color: YEL}); const tl = L(5, 'locked'); for (const i of [0, 1]) { const q = st.px(k.rw[i], [0, 0.75, 0]); pill('LOCKED', q[0], q[1] - 40, 50, t, tl + i * 0.12, {bg: '#ff8a8a'}); }
  });
  fx(L(5, 'locked'), 'lock', 0.7);
  const thA = 0.75, arcDraw = (R, col, q, th1) => { ctx.save(); ctx.lineCap = 'round'; for (const [w, cl] of [[22, '#1b1830'], [11, col]]) { ctx.strokeStyle = cl; ctx.lineWidth = w; ctx.beginPath(); const n = 30; for (let i = 0; i <= n; i++) { const th = lerp(thA, th1, i / n), p = st.px(new THREE.Vector3(R * Math.cos(th), 0.03, R * Math.sin(th))); i ? ctx.lineTo(...p) : ctx.moveTo(...p); } ctx.stroke(); } ctx.restore(); };
  shot('arcs', L(5, 'in') - 0.05, (t, a) => {
    k.parts(2); const th = thA + (t - a) * 0.34; onRing(k, th); k.pose({steer: 0.3, jack: false}); st.look([1.2, 24, 11.5], [1.2, 0, 6.4], 23); end(ringS);
    arcDraw(RK + RZ, YEL, 1, th + 0.19); arcDraw(RK - RZ, '#ffffff', 1, th + 0.19);
    const o = st.px(new THREE.Vector3((RK + RZ + 1.5) * Math.cos(thA + 0.5), 0, (RK + RZ + 1.5) * Math.sin(thA + 0.5))), i2 = st.px(new THREE.Vector3((RK - RZ - 1.9) * Math.cos(thA + 0.55), 0, (RK - RZ - 1.9) * Math.sin(thA + 0.55)));
    pill('OUTSIDE: FARTHER', o[0], Math.min(o[1], 1180), 54, t, L(5, 'outside'), {bg: YEL}); pill('INSIDE: SHORTER', i2[0], i2[1], 48, t, L(5, 'farther') - 0.3, {bg: '#ffffff'});
  });
  fx(L(5, 'outside'), 'pop', 0.5); fx(L(5, 'farther') - 0.3, 'pop', 0.5);
  const tSame = L(5, 'same') - 0.1, tSk = L(5, 'skid') - 0.1, marks = [...Array(14)].map(() => keep(mesh(box(0.5, 0.012, 0.3, 0.005), 0x2c2a40, {parent: ringS, line: 0, shadow: false})));
  shot('skid', L(5, 'but') - 0.05, (t, a) => {
    k.parts(2); const th = 2.2 + (t - a) * 0.3; onRing(k, th); k.pose({steer: 0.3, jack: false}); purr(t, 0.015); k.root.updateMatrixWorld(true); const on = t > tSk; puff(smoke.ring, t, wp(k.rw[0], [0, -0.3, 0]), on, [Math.sin(th) * 1.5, 0.9, -Math.cos(th) * 1.5], 3, 0.9);
    marks.forEach((m, i) => { const thm = 2.2 + (tSk - a) * 0.3 + i * 0.022 - 0.19; m.visible = on && thm < th - 0.19; m.position.set((RK - RZ) * Math.cos(thm), 0.012, (RK - RZ) * Math.sin(thm)); m.rotation.y = -thm - PI / 2; });
    const cp = rel(th, [-8.5, 5.2, 0.6]), cq = rel(th, [-0.4, 0.4, 0.1]); st.look(cp, cq, 28); end(ringS);
    if (t < tSk) { badge('SAME SPEED', 540, 340, 110, tSame, t); for (const i of [0, 1]) { const q = st.px(k.rw[i], [0, 0.7, 0]); ctx.save(); ctx.translate(q[0], q[1] - 60); ctx.rotate(-t * 6); O.text('↻', 0, 0, 90, {color: YEL, scale: pop(t, tSame + i * 0.1)}); ctx.restore(); } }
    else { badge('SKID!', 540, 340, 170, tSk, t, {color: '#ff6b6b', rot: -0.05}); const q = st.px(k.rw[0], [0, -0.42, 0]); burst(q[0], q[1], 70, pop(t, tSk) * (0.85 + 0.15 * Math.sin(t * 30)), '#ff8a3d'); }
  });
  fx(tSk, 'skid', 0.9); fx(tSame, 'whirl', 0.4);
  /* runners */
  mesh(new THREE.RingGeometry(2.4, 5.2, 64), 0xd9593a, {parent: orange, r: [-PI / 2, 0, 0], line: 0}); for (const r of [2.4, 3.8, 5.2]) mesh(new THREE.RingGeometry(r - 0.06, r + 0.06, 64), 0xffffff, {parent: orange, p: [0, 0.01, 0], r: [-PI / 2, 0, 0], line: 0}); mesh(cyl(2.3, 2.3, 0.02, 48), 0x6cc063, {parent: orange, p: [0, 0.0, 0], line: 0}); mesh(new THREE.PlaneGeometry(60, 60), 0xf2a25c, {parent: orange, p: [0, -0.02, 0], r: [-PI / 2, 0, 0], line: 0});
  const runA = keep(person(orange, 0x57b8e8)), runB = keep(person(orange, 0xffc53a, {hair: 0x2c2a40})), cuff = keep(bar(orange, box(1, 0.07, 0.07, 0.02), 0xb9c2d3, {line: 3}));
  const runPose = (p, ph, amp, lean) => { const u = p.userData; u.legs.forEach((l, i) => (l.rotation.z = (i ? -1 : 1) * amp * Math.sin(ph))); u.arms.forEach((l, i) => (l.rotation.z = (i ? 1 : -1) * amp * 0.9 * Math.sin(ph))); u.top.rotation.z = lean; };
  shot('runners', L(5, 'like') - 0.05, (t, a) => {
    k.root.visible = false; const ph = 0.95 + (t - a) * 0.26, trip = ease(t, L(5, 'around'), 0.5);
    [[runA, 4.45, 16, 0.55, -0.2], [runB, 3.25, 7, 0.3, 0.25 + 0.35 * trip]].forEach(([p, R, f, amp, lean]) => { p.visible = true; p.position.set(R * Math.cos(ph), Math.abs(Math.sin(t * f)) * 0.1, R * Math.sin(ph)); p.rotation.y = -ph - PI / 2; p.scale.setScalar(1.05); runPose(p, t * f, amp, lean); });
    runA.userData.arms[0].rotation.set(-1.1, 0, 0); runB.userData.arms[1].rotation.set(1.1 + 0.3 * trip, 0, 0); orange.updateMatrixWorld(true);
    cuff.visible = true; setBar(cuff, wp(runA.userData.arms[0], [0, -0.54, 0]), wp(runB.userData.arms[1], [0, -0.54, 0]));
    st.look([3.3 * Math.cos(ph) + 0.8, 5.2, 3.3 * Math.sin(ph) + 10.5], [3.3 * Math.cos(ph), 0.9, 3.3 * Math.sin(ph)], 24); end(orange);
    const pa = st.px(runA.userData.head, [0, 0.6, 0]), pb = st.px(runB.userData.head, [0, 0.6, 0]); pill('SPRINT!', pa[0], pa[1] - 30, 50, t, a + 0.3, {bg: YEL}); pill('WAIT UP!', pb[0], pb[1] - 30, 50, t, L(5, 'handcuffed'), {bg: '#ff8a8a'});
  });
  fx(L(5, 'like'), 'steps', 0.7); fx(L(5, 'handcuffed'), 'chainrattle', 0.7);

  /* ---------- 6 differential ---------- */
  const dif = keep(diffAxle(navy)), dw = [1, -1].map((s) => keep(wheel(dif, 0.9, 0.7, YELL, [0, 0, s * 2.35])));
  const tDf = L(6, 'differential') - 0.1;
  shot('diff', L(6) - 0.05, (t, a) => {
    k.root.visible = false; if (dif.parent !== navy) navy.add(dif); dif.visible = true; dw.forEach((w) => (w.visible = true)); dif.position.set(0, 3.3, 0); dif.rotation.set(0, -0.5, 0); dif.scale.setScalar(0.78);
    dw[0].userData.rot.rotation.z = -t * 6.5; dw[1].userData.rot.rotation.z = -t * 3; dif.userData.gear.rotation.z = -t * 4.7; dif.userData.spiders.forEach((s, i) => (s.rotation.y = (i ? -1 : 1) * t * 4));
    st.move({p: [0.5, 4.6, 14.5], q: [0, 3.2, 0], fov: 34}, {p: [0.5, 4.2, 13], q: [0, 3.2, 0]}, prog(t, a, 3)); end(navy);
    badge('A BOX OF GEARS', 540, 330, 88, L(6, 'box') - 0.1, t); const p0 = st.px(dw[0], [0, 1.1, 0]), p1 = st.px(dw[1], [0, 1.1, 0]); pill('FAST', p0[0], p0[1] - 20, 56, t, a + 0.5, {bg: '#8ef06a'}); pill('SLOW', p1[0], p1[1] - 20, 56, t, a + 0.7, {bg: '#ffffff'});
    label('DIFFERENTIAL', tDf, t, 1180, dif, [0.1, -0.6, 0.3], 76);
  });
  fx(L(6) + 0.1, 'gears', 0.6); fx(tDf, 'ding', 0.5);
  const tEx = L(6, 'extra') - 0.25, tBan = L(6, 'banned');
  shot('banned', L(6, 'but') - 0.05, (t, a) => {
    k.parts(2); put(k, pitS, 0, 0, 0.6, 0.5); k.pose(); if (dif.parent !== pitS) pitS.add(dif); dif.visible = true; dw.forEach((w) => (w.visible = false));
    const dd = drop(t, tEx, 0.32), land = tEx + 0.32, sq = t > land ? 0.16 * (1 - Math.exp(-(t - land) * 14)) : 0, gone = ease(t, tBan + 0.35, 0.45);
    k.root.scale.set(1 + sq * 0.3, 1 - sq * (1 - gone), 1 + sq * 0.3); dif.scale.setScalar(0.62 * (1 - gone * 0.3)); dif.rotation.set(0, 0.5, 0); dif.position.set(-0.9 - gone * 9, 1.55 * (1 - sq) + 4 * dd + gone * 5, 0.6 + 0.5); dif.rotation.z = gone * 4;
    st.move({p: [1.5, 3.4, 12.5], q: [-0.2, 1.1, 0.5], fov: 34}, {p: [0.8, 3.0, 11.5], q: [-0.2, 1.0, 0.5]}, prog(t, a, 3), t > land ? 0.12 * Math.exp(-6 * (t - land)) : 0, t); end(pitS);
    if (t < tBan) badge('+ WEIGHT', 540, 360, 130, land, t, {color: '#ff6b6b'});
    else { const q = pop(t, tBan); ctx.save(); ctx.translate(540, 420); ctx.rotate(-0.12); ctx.scale(q * (1 + 0.5 * Math.exp(-(t - tBan) * 9)), q * (1 + 0.5 * Math.exp(-(t - tBan) * 9))); ctx.lineJoin = 'round'; ctx.strokeStyle = '#1b1830'; ctx.lineWidth = 30; ctx.strokeRect(-330, -105, 660, 210); ctx.strokeStyle = REDC; ctx.lineWidth = 16; ctx.strokeRect(-330, -105, 660, 210); ctx.restore(); O.text('BANNED', 540, 420, 150, {color: REDC, rot: -0.12, scale: q * (1 + 0.5 * Math.exp(-(t - tBan) * 9))}); }
  });
  fx(tEx + 0.32, 'thud', 1); fx(tBan, 'stamp', 1); fx(tBan + 0.4, 'whoosh', 0.5);
  shot('question', L(6, 'so') - 0.05, (t, a) => {
    k.parts(2); const th = 1.15; onRing(k, th); k.pose({steer: 0.45 * Math.sin((t - a) * 5), jack: false}); purr(t, 0.03); k.headG.rotation.y = 0.5 * Math.sin((t - a) * 2.5); exhaust(smoke.ring, t, true, [Math.sin(th) * 0.5, 1.5, -Math.cos(th) * 0.5]);
    st.move({p: rel(th, [9, 3.2, 3.5]), q: rel(th, [0, 1.0, 0]), fov: 34}, {p: rel(th, [7, 2.6, 2.2]), q: rel(th, [0, 1.1, 0])}, prog(t, a, 2)); end(ringS);
    O.text('?', 540, 400, 330, {color: YEL, scale: pop(t, L(6, 'how') - 0.1), rot: 0.12 * Math.sin(t * 5)});
  });
  fx(L(6, 'how') - 0.1, 'huh', 0.6);

  /* ---------- 7 lift a wheel ---------- */
  const cornering = (kk, th, o = {}) => { onRing(kk, th, o); kk.pose({steer: o.steer ?? 0.32, lift: o.lift ?? 1, lean: o.lean || 0}); };
  shot('liftHero', L(7) - 0.05, (t, a) => {
    k.parts(3); const th = 3.6 + (t - a) * 0.75; cornering(k, th, {lift: ease(t, a + 0.05, 0.3)}); purr(t, 0.02);
    st.look(rel(th, [-9, 1.3, 3.6]), rel(th, [-0.4, 0.8, 0.3]), 30); end(ringS);
    badge('LIFT A WHEEL', 540, 360, 118, L(7, 'lift') - 0.05, t, {color: '#8ef06a'}); const w = st.px(k.rw[0], [0, -0.42, 0]); arr2([w[0], w[1] + 170], [w[0], w[1] + 25], GRN, prog(t, a + 0.25, 0.25), 30);
  });
  fx(L(7) + 0.05, 'whoosh', 0.5); fx(L(7, 'lift'), 'boing', 0.6);
  const tBack = L(7, 'back') - 0.35;
  shot('caster', L(7, 'tilt') - 0.05, (t, a) => {
    k.parts(3); put(k, magenta, 0, 0, 0); const c = CASTER * ease(t, tBack, 0.45); k.kp.forEach((q) => (q.k.rotation.z = c)); k.pose({jack: false}); k.fw[1].visible = false;
    st.move({p: [2.6, 1.5, -8], q: [0.9, 0.75, -0.5], fov: 24}, {p: [2.3, 1.3, -7.2], q: [0.9, 0.75, -0.5]}, prog(t, a, 1.6)); end(magenta);
    const b = st.px(k.kp[1].k, [0, -0.3, 0]), up = st.px(k.F, [FX, FR + 1.15, -0.56]), tip = st.px(k.kp[1].k, [0, 1.15, 0]);
    ctx.save(); ctx.lineCap = 'round'; ctx.setLineDash([18, 20]); for (const [w, col] of [[16, '#1b1830'], [7, '#ffffff']]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...b); ctx.lineTo(...up); ctx.stroke(); } ctx.setLineDash([]); for (const [w, col] of [[20, '#1b1830'], [10, YEL]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(...b); ctx.lineTo(...tip); ctx.stroke(); } ctx.restore();
    badge('TILT BACK', 540, 330, 100, a + 0.1, t); label('PIVOT', tBack + 0.2, t, 470, k.kp[1].k, [0, 0.1, 0], 64);
  });
  fx(tBack, 'ratchet', 0.8);
  const tSt = L(7, 'steer') - 0.3, tPd = L(7, 'pushes') - 0.1;
  shot('pushDown', L(7, 'now') - 0.05, (t, a) => {
    k.parts(3); put(k, amber, 0, 0, 0); k.pose({steer: 0.6 * ease(t, tSt, 0.5)});
    st.move({p: [13, 2.4, 0.9], q: [1.2, 0.85, 0], fov: 22}, {p: [12, 1.7, 0.5], q: [1.2, 0.8, 0]}, prog(t, a, 2.6)); end(amber);
    const w = st.px(k.fw[0], [0, 0.4, 0]), w2 = st.px(k.fw[1], [0, 0.4, 0]); if (t < tPd) badge('STEER', 540, 330, 120, tSt, t); else badge('PUSHES DOWN', 540, 330, 100, tPd, t, {color: '#8ef06a'});
    arr2([w[0], w[1] - 210], [w[0], w[1] - 30], GRN, prog(t, tPd, 0.3), 34); pill('INSIDE', w[0], w[1] - 260, 52, t, L(7, 'inside') - 0.1, {bg: '#8ef06a'}); pill('OUTSIDE', w2[0], w2[1] - 90, 46, t, L(7, 'inside') + 0.1, {bg: '#ffffff'});
  });
  fx(tSt, 'creak', 0.6); fx(tPd, 'thump', 0.7);
  const tTw = L(7, 'twists') - 0.2, tLf = L(7, 'lifts') - 0.3;
  shot('twist', L(7, 'frame') - 0.2, (t, a) => {
    k.parts(3); put(k, blue, 0, 0, 0); k.pose({steer: 0.6, lift: 1.35 * ease(t, tLf, 0.5)});
    st.move({p: [-7.8, 4.8, 6.8], q: [-0.3, 0.55, 0.4], fov: 30}, {p: [-7.4, 2.6, 6.4], q: [-0.4, 0.6, 0.4]}, prog(t, a, 3.4)); end(blue);
    if (t < tLf) badge('FRAME TWISTS', 540, 340, 100, tTw, t); else badge('LIFTS OFF!', 540, 340, 120, tLf + 0.1, t, {color: '#8ef06a'});
    const w = st.px(k.rw[0], [0, -0.42, 0]); arr2([w[0], w[1] + 180], [w[0], w[1] + 25], GRN, prog(t, tLf + 0.1, 0.3), 32);
  });
  fx(tTw, 'creak', 0.8); fx(tLf + 0.1, 'boing', 0.6);
  shot('jacking', L(7, "that's") - 0.05, (t, a) => {
    k.parts(3); const th = 5.35 + (t - a) * 0.35; cornering(k, th); purr(t, 0.02); st.look(rel(5.6, [0.6, 2.4, 11.5]), rel(5.6, [-0.2, 0.7, 0]), 32); end(ringS); label('JACKING', a + 0.35, t, 400, k.rw[0], [0, -0.3, 0], 96);
  });
  fx(L(7, "that's") + 0.35, 'ding', 0.6);
  shot('three', L(7, 'in') - 0.05, (t, a) => {
    k.parts(3); const th = 0.2 + (t - a) * 0.62; cornering(k, th); purr(t, 0.02); st.look(rel(th - 0.1, [-6.5, 9, -3.5]), rel(th, [0.3, 0, 0.3]), 28); end(ringS);
    badge('3 WHEELS', 540, 340, 150, L(7, 'three') - 0.1, t, {color: YEL}); [k.fw[0], k.fw[1], k.rw[1]].forEach((w, i) => { const q = st.px(w, [0, -w.userData.r, 0]); O.mark(true, q[0], q[1], 34, pop(t, a + 0.5 + i * 0.14)); }); const q = st.px(k.rw[0], [0, 0.5, 0]); pill('UP', q[0], q[1] - 40, 54, t, a + 1.0, {bg: '#8ef06a'});
  });
  for (let i = 0; i < 3; i++) fx(L(7, 'in') + 0.45 + i * 0.14, 'pop', 0.5);

  /* ---------- 8 the frame is the suspension ---------- */
  const tw2 = (t, col, q, flip = 1) => { const f = st.px(k.fw[0], [0, 0.3, 0]), r = st.px(k.rw[0], [0, 0.4, 0]); arr2([f[0], f[1] - 60 - 70 * flip], [f[0], f[1] - 60 + 70 * flip], col, q, 26); arr2([r[0], r[1] - 60 + 70 * flip], [r[0], r[1] - 60 - 70 * flip], col, q, 26); };
  shot('stiff', L(8) - 0.05, (t, a) => {
    k.parts(3); put(k, green, 0, 0, 0, 0.5); k.crew(false); k.pose({twist: 0.012 * Math.sin(t * 34)});
    st.move({p: [3.5, 8, 9], q: [0, 0.3, 0], fov: 30}, {p: [3, 7, 8.4], q: [0, 0.3, 0]}, prog(t, a, 2.4)); end(green);
    tw2(t, REDC, prog(t, a + 0.3, 0.3)); badge('STIFF FRAME', 540, 330, 104, L(8, 'stiff') - 0.1, t, {color: '#ff8a8a'}); mark(false, 540, 520, 76, t, L(8, 'barely'));
  });
  fx(L(8) + 0.3, 'strain', 0.6); fx(L(8, 'barely'), 'buzz', 0.5);
  const tThin = L(8, 'thin') - 0.2, tBend = L(8, 'bend') - 0.15, tSpr = L(8, 'spring') - 0.05;
  shot('tubes', L(8, 'so') - 0.05, (t, a) => {
    k.parts(t < tThin ? 3 : 4); put(k, green, 0, 0, 0, -0.6, 1 + 0.1 * squash(t, tThin, 1)); k.crew(false); const u = t - tBend; k.pose({twist: u > 0 ? 0.24 * Math.sin(u * 7.5) * Math.exp(-u * 0.9) : 0});
    st.move({p: [-4, 7.5, 9.5], q: [0, 0.3, 0], fov: 30}, {p: [-3.2, 6.4, 8.6], q: [0, 0.3, 0]}, prog(t, a, 3.8)); end(green);
    if (t < tBend) badge('THIN STEEL TUBES', 540, 330, 86, tThin, t, {color: YEL}); else if (t < tSpr) badge('BEND...', 540, 330, 130, tBend, t, {color: '#8ef06a'}); else badge('SPRING BACK!', 540, 330, 110, tSpr, t, {color: '#8ef06a'});
  });
  fx(tThin, 'pop', 0.7); fx(tBend, 'twang', 0.7); fx(tSpr, 'boing', 0.6);
  const rose = plain('#e66f7b', '#a8405a', null), cl = keep(coil(rose)), sh = keep(shock(rose)), tNs = L(8, 'springs') - 0.1, tNk = L(8, 'shocks') - 0.1;
  shot('nosprings', L(8, 'no') - 0.05, (t, a) => {
    k.root.visible = false; cl.visible = sh.visible = true; cl.position.set(-1.15, 3.5 + 0.1 * Math.sin(t * 5), 0); cl.scale.set(1.35, 1.35 * (1 + 0.12 * Math.sin(t * 14) * Math.exp(-(t - a) * 2)), 1.35); cl.rotation.z = 0.15; sh.position.set(1.2, 3.4 + 0.1 * Math.sin(t * 5 + 1), 0); sh.scale.setScalar(1.25); sh.rotation.z = -0.2;
    st.look([0, 3.6, 12.5], [0, 3.4, 0], 34); end(rose); const p = st.px(cl, [0, 0, 0]), q = st.px(sh, [0, 0, 0]);
    mark(false, p[0], p[1], 110, t, tNs); mark(false, q[0], q[1], 110, t, tNk); pill('NO SPRINGS', p[0] + 20, p[1] + 300, 46, t, tNs + 0.1); pill('NO SHOCKS', q[0] - 20, q[1] + 300, 46, t, tNk + 0.1);
  });
  fx(tNs, 'buzz', 0.5); fx(tNk, 'buzz', 0.5); fx(L(8, 'no') - 0.02, 'boing', 0.4);
  const bumps = [...Array(6)].map((_, i) => keep(mesh(cyl(0.16, 0.16, 1.5, 14), i % 2 ? 0xffc53a : 0x2c2a40, {parent: strS, r: [PI / 2, 0, 0], s: [1, 0.5, 1], line: 3})));
  shot('frameSusp', L(8, 'the') - 0.05, (t, a) => {
    k.parts(4); const d = 120 + (t - a) * 8; road(k, 0, d); bumps.forEach((m, i) => { m.visible = true; m.position.set((((i * 2.2 - d) % 13.2) + 13.2) % 13.2 - 6.6, 0.02, 0.6 + (i % 2 ? 0.95 : -0.95)); });
    k.pose({twist: 0.11 * Math.sin(d * 2.86)}); k.root.position.y = 0.03 + 0.03 * Math.sin(d * 5.7); purr(t, 0.02);
    st.move({p: [7.5, 3.2, 9.5], q: [-0.2, 0.7, 0.6], fov: 30}, {p: [6.8, 2.6, 9], q: [-0.2, 0.7, 0.6]}, prog(t, a, 1.8)); end(strS); pill('FRAME = SUSPENSION', 540, 380, 70, t, a + 0.15);
  });
  fx(L(8, 'the'), 'rattle', 0.6); fx(L(8, 'the') + 0.9, 'rattle', 0.5); fx(L(8, 'suspension'), 'ding', 0.55);

  /* ---------- 9 seat ---------- */
  const saw = keep(seesaw(violet)), you = keep(person(violet, 0x3f7fd8, {helmet: true, pants: 0x3f7fd8}));
  shot('scale', L(9) - 0.05, (t, a) => {
    k.parts(4); k.crew(false); saw.visible = you.visible = true; saw.scale.setScalar(0.47); const u = t - a, r = 0.16 * Math.exp(-u * 2.2) * Math.cos(u * 6); saw.userData.beam.rotation.z = r; saw.userData.pans.forEach((p) => (p.rotation.z = -r));
    const py = (s) => 0.47 * (1.36 + s * 3.3 * Math.sin(r) + 0.17); put(k, violet, -1.55 * Math.cos(r) + 0.1, py(-1), 0, 0, 0.45); k.pose(); you.position.set(1.55 * Math.cos(r), py(1), 0); you.scale.setScalar(0.95); you.rotation.y = PI;
    st.move({p: [0, 2.9, 14], q: [0, 1.2, 0], fov: 34}, {p: [0, 2.4, 13], q: [0, 1.15, 0]}, prog(t, a, 2)); end(violet);
    badge('YOU', 800, 400, 120, L(9, 'you') - 0.1, t); badge('≈', 540, 400, 130, L(9, 'weigh'), t, {color: YEL}); badge('KART', 270, 400, 120, L(9, 'kart') - 0.2, t);
  });
  fx(L(9) + 0.05, 'creak', 0.6); fx(L(9, 'kart') - 0.1, 'ding', 0.5);
  const tTip = L(9, 'easy') - 0.15;
  shot('tip', L(9, 'sit') - 0.05, (t, a) => {
    k.parts(4); const u = Math.max(0, t - tTip), th = 2.4 + Math.min(t - a, tTip - a + 0.45) * 0.75, ang = -1.32 * Math.min(1, (u / 0.5) ** 2) - (u > 0.5 ? 0.1 * Math.exp(-(u - 0.5) * 6) * Math.sin((u - 0.5) * 20) : 0), thE = 2.4 + (tTip - a + 0.45) * 0.75;
    onRing(k, th, {roll: ang, y: RZ * Math.abs(Math.sin(ang)) * 0.95}); k.pose({steer: 0.32, lift: 0, jack: false, lean: -0.25 * Math.min(1, u * 3)}); k.root.updateMatrixWorld(true); puff(smoke.ringG, t, wp(k.rw[1], [0, 0, -0.3]), u > 0.5 && u < 1.2, [0, 1.2, 0], 2.5, 1.2);
    st.move({p: rel(thE, [7.5, 2.2, -4.5]), q: rel(thE, [-1.4, 1.0, 0]), fov: 30}, {p: rel(thE, [6.5, 1.8, -4]), q: rel(thE, [-0.4, 1.0, 0])}, prog(t, a, 2), u > 0.5 ? 0.12 * Math.exp(-6 * (u - 0.5)) : 0, t); end(ringS);
    badge('TOO HIGH', 540, 340, 110, L(9, 'high') - 0.15, t); if (u > 0.5) mark(false, 540, 520, 80, t, tTip + 0.5);
  });
  fx(L(9, 'sit'), 'skid', 0.6); fx(tTip + 0.5, 'crash', 0.8);
  const tDrp = L(9, 'drops') - 0.3;
  shot('seatLow', L(9, 'so') - 0.05, (t, a) => {
    k.parts(5); put(k, pitB, 0, 0, 0.6, 0.35); const fly = prog(t, a + 0.08, 0.45); k.chair.visible = fly < 1; k.chair.position.set(-0.5 - fly * 3, fly * 7, -fly * 2); k.chair.rotation.z = fly * 3;
    const sd = drop(t, tDrp, 0.3), q = squash(t, tDrp + 0.3, 0.25); k.seat.visible = t > tDrp - 0.02; k.seat.position.y = 3 * sd; k.seat.scale.set(1 + q, 1 - q, 1 + q); k.crew(t > tDrp + 0.4); k.pose({drvY: 2.4 * drop(t, tDrp + 0.4, 0.3)});
    st.move({p: [2.5, 3.6, 11.5], q: [-0.2, 0.9, 0.6], fov: 30}, {p: [1.8, 2.8, 10.5], q: [-0.2, 0.8, 0.6]}, prog(t, a, 1.8)); end(pitB); badge('SEAT DOWN', 540, 360, 110, tDrp + 0.3, t, {color: '#8ef06a'});
  });
  fx(L(9, 'so') + 0.05, 'whoosh', 0.5); fx(tDrp + 0.3, 'thud', 0.8); fx(tDrp + 0.7, 'thump', 0.6);
  shot('inch', L(9, 'barely') - 0.05, (t, a) => {
    k.parts(5); const d = 150 + (t - a) * 9; road(k, 0, d); k.pose(); purr(t, 0.015); st.look([0.2, 0.55, 8.6], [-0.2, 0.6, 0], 20); end(strS);
    const s0 = st.px(k.seat, [0.1, 0.08, 0.4]), g0 = st.px(k.root, [-0.4, 0, 0.4]), q = pop(t, L(9, 'inch') - 0.2), x = s0[0] + 40; ctx.save(); ctx.lineCap = 'round'; for (const [w, col] of [[18, '#1b1830'], [8, YEL]]) { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); for (const y of [s0[1], g0[1]]) { ctx.moveTo(x - 130 * q, y); ctx.lineTo(x + 130 * q, y); } ctx.stroke(); } ctx.restore();
    pill('1 INCH', 540, 420, 96, t, L(9, 'inch') - 0.1);
  });
  fx(L(9, 'inch') - 0.1, 'tick', 0.8);

  /* ---------- 10 slicks ---------- */
  shot('slide', L(10) - 0.05, (t, a) => {
    k.parts(5); const u = t - a, th = 4.2 + u * 0.75; onRing(k, th, {R: RK + 1.7 * smooth(clamp(u / 1.3)), yaw: -0.5 * smooth(clamp(u / 0.7))}); k.pose({steer: -0.35, lift: 0, jack: false, lean: -0.15}); purr(t, 0.02);
    k.root.updateMatrixWorld(true); puff(smoke.ring, t, wp(k.rw[1], [0, -0.3, 0]), true, [Math.sin(th) * 1.6, 0.9, -Math.cos(th) * 1.6], 3.2, 1.1);
    st.look(rel(4.3 + u * 0.62, [3, 7.5, -10]), rel(4.25 + u * 0.62, [0, 0.3, -1.5]), 30); end(ringS); badge('SLIDING', 540, 360, 130, L(10, 'slide') - 0.2, t, {color: '#ff6b6b', rot: -0.05});
  });
  fx(L(10) + 0.1, 'skid', 0.9);
  const bw = keep(wheel(dteal, 0.42, 0.5, YELL, [0, 0, 0])), tMore = L(10, 'more') - 0.1, tNo = L(10, 'no') - 0.05, tOff = L(10, 'take') - 0.05;
  const bigWheel = (t, grow, off, ry = 0.75) => { bw.visible = true; bw.position.set(0, 3.5, 0); bw.scale.setScalar(4.2); bw.rotation.set(0, ry, 0); bw.userData.rot.rotation.z = -t * 0.9; bw.userData.tread.visible = off < 0.98; bw.userData.blocks.forEach((b, i) => { const R = b.userData.r + off * (0.5 + rnd(i) * 0.9) + grow * 0.03, an = b.userData.a; b.position.x = Math.cos(an) * R; b.position.y = Math.sin(an) * R; b.scale.set(1 - off * 0.7, Math.max(0.05, (1 + grow * 1.5) * (1 - off)), 1 - off * 0.7); }); };
  shot('moreTread', L(10, 'so') - 0.05, (t, a) => {
    k.root.visible = false; bigWheel(t, ease(t, tMore, 0.3) - ease(t, tNo + 0.25, 0.3), ease(t, tOff + 0.15, 0.55)); st.move({p: [0, 3.8, 14.5], q: [0, 3.6, 0], fov: 34}, {p: [0, 3.6, 13.2], q: [0, 3.6, 0]}, prog(t, a, 3.6)); end(dteal);
    if (t < tNo) badge('MORE TREAD?', 540, 330, 104, tMore, t); else if (t < tOff) { badge('NO.', 540, 330, 170, tNo, t, {color: '#ff6b6b'}); mark(false, 540, 960, 150, t, tNo); } else badge('TAKE IT ALL OFF', 540, 330, 92, tOff, t, {color: YEL});
  });
  fx(tMore, 'pop', 0.6); fx(tNo, 'buzz', 0.6); fx(tOff + 0.15, 'tear', 0.8);
  shot('smooth', L(10, 'smooth') - 0.05, (t, a) => {
    k.root.visible = false; bigWheel(t * 2.5, 0, 1, 1.15); st.move({p: [1.5, 2.6, 14.5], q: [0, 3.6, 0], fov: 32}, {p: [1.2, 2.8, 13.5], q: [0, 3.6, 0]}, prog(t, a, 2)); end(dteal);
    badge('SMOOTH TIRES', 540, 320, 104, a + 0.05, t); badge('ON PURPOSE', 540, 440, 96, L(10, 'on') - 0.05, t, {color: YEL});
  });
  fx(L(10, 'smooth'), 'squeak', 0.5);
  const pw = [keep(wheel(amber, 0.42, 0.5, YELL, [0, 0, 0])), keep(wheel(amber, 0.42, 0.5, YELL, [0, 0, 0]))], tMR = L(10, 'more', 2) - 0.1;
  shot('patch', L(10, 'on', 2) - 0.05, (t, a) => {
    k.root.visible = false; pw.forEach((w, i) => { w.visible = true; w.scale.setScalar(1.45); w.position.set(0, 0.42 * 1.45 + 0.9 * drop(t, a - 0.05 + i * 0.15, 0.3), i ? -0.78 : 0.78); w.userData.tread.visible = !i; w.userData.rot.rotation.z = -t * 1.5; });
    st.move({p: [10.5, 2.6, 0.01], q: [0, 1.25, 0], fov: 30}, {p: [9.6, 2.2, 0.01], q: [0, 1.2, 0]}, prog(t, a, 2.4)); end(amber);
    const c = ctx, y0 = 1060, fp = (x, slick, q) => { if (q < 0.02) return; c.save(); c.translate(x, y0 + 110); c.scale(q, q); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(-170, -120, 340, 240, 36); c.fill(); c.fillStyle = '#f7f3ea'; c.beginPath(); c.roundRect(-158, -108, 316, 216, 28); c.fill(); c.fillStyle = '#343150'; if (slick) { c.beginPath(); c.roundRect(-140, -90, 280, 180, 44); c.fill(); } else for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { c.beginPath(); c.roundRect(-136 + i * 72, -86 + j * 62, 50, 44, 10); c.fill(); } c.restore(); };
    const tp = a + 0.5; fp(300, false, pop(t, tp)); fp(780, true, pop(t, tp + 0.15)); pill('TREAD', 300, y0 - 60, 52, t, tp, {bg: '#ffffff'}); pill('SLICK', 780, y0 - 60, 52, t, tp + 0.15, {bg: '#8ef06a'}); badge('MORE RUBBER', 540, 330, 104, tMR, t, {color: '#8ef06a'}); mark(true, 930, y0 + 10, 44, t, tMR + 0.1);
  });
  fx(L(10, 'on', 2) + 0.3, 'thump', 0.6); fx(L(10, 'on', 2) + 0.5, 'pop', 0.5); fx(tMR, 'ding', 0.5);
  shot('slicks', L(10, 'those') - 0.05, (t, a) => {
    k.parts(6); const th = 1.2 + (t - a) * 0.9; cornering(k, th); purr(t, 0.02); st.look(rel(th + 0.3, [6, 1.3, 3.8]), rel(th + 0.05, [0, 0.6, 0]), 28); end(ringS); label('SLICKS', a + 0.2, t, 400, k.fw[0], [0, 0.2, 0], 100);
  });
  fx(L(10, 'those') + 0.2, 'ding', 0.6);

  /* ---------- 11 side pods ---------- */
  const rival = (n, x, d, z, o = {}) => { k2.root.visible = true; k2.parts(n); road(k2, x, d, z); k2.pose(o); };
  const tTo = L(11, 'tires');
  shot('touch', L(11) - 0.05, (t, a) => {
    k.parts(6); const d = 200 + (t - a) * 11, zr = lerp(-3.4, -1.72, ease(t, a + 0.15, tTo - a - 0.15)) - (t > tTo ? 0.12 * Math.abs(Math.sin((t - tTo) * 14)) : 0); road(k, 0, d, 0.6); k.pose({steer: 0.05}); purr(t, 0.02); rival(6, 2.5, d, zr, {steer: -0.05});
    st.move({p: [10.5, 6.5, 4], q: [1.2, 0.4, -0.5], fov: 34}, {p: [9.5, 5.2, 3.4], q: [1.2, 0.4, -0.5]}, prog(t, a, 1.7), t > tTo ? 0.08 * Math.exp(-6 * (t - tTo)) : 0, t); end(strS);
    const q = st.px(k.fw[1], [0, 0.1, -0.25]); burst(q[0], q[1], 90, pop(t, tTo) * (t < tTo + 0.6 ? 1 : 0)); badge('TIRE ON TIRE', 540, 340, 100, tTo, t, {color: '#ff8a8a'});
  });
  fx(tTo, 'clang', 0.8); fx(tTo + 0.1, 'skid', 0.5);
  const tCb = L(11, 'climb') - 0.1;
  shot('climb', L(11, 'and') - 0.05, (t, a) => {
    k.parts(6); const d = 230 + (t - a) * 11, u = Math.max(0, t - tCb), y = 4.3 * u - 1.25 * u * u; put(k, strS, 0.3 + u * 0.9, y, 0.6 + u * 0.25, 0, 1, u * 1.5); k.root.rotation.z = Math.min(0.55, u * 3); STR.scroll(d); k.roll(d); k.pose({lean: 0.2 * Math.sin(t * 9)}); k.headG.rotation.z = 0.3; rival(6, 2.5, d, -1.72);
    st.move({p: [9, 1.4, 9], q: [1.6, 1.4, 0], fov: 36}, {p: [9, 1.2, 9.5], q: [1.6, 3.2, 0]}, ease(t, tCb + 0.2, 1.6)); end(strS);
    badge('FLYING!', 540, 1180, 150, L(11, 'flying') - 0.1, t, {color: YEL, rot: -0.06});
  });
  fx(tCb, 'bendup', 0.7); fx(tCb + 0.25, 'whoosh', 0.6); fx(L(11, 'flying'), 'scream', 0.5);
  const tFill = L(11, 'fill') - 0.1, sp1 = (t, a) => clamp(spring(t, a, 2.2, 7), 0, 1.15);
  shot('pods', L(11, 'so') - 0.05, (t, a) => {
    k.parts(7); put(k, pitS, 0, 0, 0.6, 0.7); k.pose(); k.pods.visible = t > tFill - 0.02; k.pods.scale.z = 1 + 2.4 * (1 - sp1(t, tFill)); k.nose.visible = t > tFill + 0.3; k.nose.position.x = 4 * (1 - sp1(t, tFill + 0.3)); k.rearBump.visible = t > tFill + 0.5; k.rearBump.position.x = -4 * (1 - sp1(t, tFill + 0.5)); k.fair.visible = t > tFill + 0.7; k.fair.scale.setScalar(Math.max(0.01, sp1(t, tFill + 0.7)));
    st.move({p: [2.5, 9, 9.5], q: [0, 0.3, 0.6], fov: 30}, {p: [1.8, 8, 9], q: [0, 0.3, 0.6]}, prog(t, a, 2.4)); end(pitS); badge('FILL THE GAP', 540, 340, 104, tFill, t, {color: YEL});
  });
  fx(tFill + 0.18, 'clunk', 0.8); fx(tFill + 0.48, 'clunk', 0.7); fx(tFill + 0.68, 'clunk', 0.7); fx(tFill + 0.85, 'pop', 0.5);
  const tPo = L(11, 'those');
  shot('podsBump', tPo - 0.05, (t, a) => {
    k.parts(7); const d = 260 + (t - a) * 11, b = Math.abs(Math.sin((t - a) * 5.2 + 0.4)); road(k, 0, d, 0.6); k.pose(); purr(t, 0.02); rival(7, 0.2, d, -1.82 - 0.5 * b); k.root.position.z += 0.06 * (1 - b); k.root.rotation.x = -0.04 * (1 - b);
    st.move({p: [9.5, 5.5, 3.6], q: [0.2, 0.5, -0.6], fov: 34}, {p: [8.8, 4.6, 3.2], q: [0.2, 0.5, -0.6]}, prog(t, a, 1.6)); end(strS);
    const q = st.px(k.pods, [0, 0.45, -1.22]); burst(q[0], q[1], 80, b < 0.25 ? 1 - b * 3 : 0, '#ffffff'); label('SIDE PODS', tPo + 0.2, t, 380, k.pods, [0.3, 0.6, 1.0], 92);
  });
  for (const i of [0, 1, 2]) fx(tPo - 0.05 + (i * PI + PI - 0.4) / 5.2 - PI / 5.2, 'bonk', 0.7); fx(tPo + 0.2, 'ding', 0.5);

  /* ---------- 12 rib protector ---------- */
  const tRib = L(12, 'bruises') - 0.1;
  shot('gforce', L(12) - 0.05, (t, a) => {
    k.parts(7); const th = 3.0 + (t - a) * 0.85; cornering(k, th, {lean: -0.34 - 0.03 * Math.sin(t * 22)}); k.headG.rotation.x = -0.25; purr(t, 0.02);
    st.look(rel(th + 0.32, [6, 2.4, 4.6]), rel(th, [-0.2, 0.8, 0]), 26); end(ringS);
    const p0 = st.px(k.torso, [0, 0.3, -0.1]), p1 = st.px(k.torso, [0, 0.3, -1.7]); arr2(p0, p1, REDC, prog(t, a + 0.5, 0.3), 30); if (t > tRib) { const r = st.px(k.torso, [0.1, 0.25, -0.3]); burst(r[0], r[1], 85, pop(t, tRib) * (0.9 + 0.1 * Math.sin(t * 28)), '#ff8a3d'); badge('OUCH!', 540, 340, 170, tRib, t, {color: '#ff6b6b', rot: -0.05}); } else badge('CORNERING HARD', 540, 340, 88, a + 0.4, t);
  });
  fx(L(12) + 0.1, 'skid', 0.7); fx(tRib, 'punch', 0.8);
  const tArm = L(12, 'strap') - 0.05;
  shot('armor', L(12, 'so') - 0.05, (t, a) => {
    k.parts(8); put(k, pitB, 0, 0, 0.6, 0.9); k.pose(); const dd = drop(t, tArm, 0.3), s = squash(t, tArm + 0.3, 0.22); k.vest.visible = t > tArm - 0.02; k.vest.position.y = 2.4 * dd; k.vest.scale.set(1 + s, 1 - s, 1 + s); k.headG.rotation.x = 0; k.headG.rotation.z = t > tArm + 0.3 ? -0.2 * Math.exp(-(t - tArm - 0.3) * 3) : 0.25;
    st.move({p: [5.6, 3.2, 8.6], q: [-0.2, 0.9, 0.6], fov: 26}, {p: [5, 2.7, 8], q: [-0.2, 0.85, 0.6]}, prog(t, a, 2.8)); end(pitB);
    if (t < L(12, 'just') - 0.1) badge('ARMOR', 540, 340, 150, tArm + 0.3, t, {color: YEL}); else badge('JUST TO SIT DOWN', 540, 340, 86, L(12, 'just') - 0.1, t);
  });
  fx(tArm + 0.3, 'thud', 0.7); fx(tArm + 0.45, 'zip', 0.7);
  const tRP = L(12, "that's"), tReal = L(12, 'real') - 0.08;
  shot('ribLabel', tRP - 0.05, (t, a) => {
    k.parts(8); const th = 0.4 + (t - a) * 0.8; cornering(k, th, {lean: -0.22}); purr(t, 0.02); st.look(rel(th + 0.33, [6.2, 1.9, 3.4]), rel(th, [-0.2, 0.8, 0]), 26); end(ringS);
    if (t < tReal) label('RIB PROTECTOR', tRP + 0.3, t, 380, k.vest, [0.26, 0.25, 0.2], 80); else badge('REAL GEAR.', 540, 380, 140, tReal, t, {color: YEL});
  });
  fx(tRP + 0.3, 'ding', 0.6); fx(tReal, 'stamp', 0.8);

  /* ---------- 13 loop ---------- */
  const strike = (s, y, size, t, a) => { const q = pop(t, a); if (q < 0.02) return; O.text(s, 540, y, size, {scale: q}); ctx.font = `800 ${size}px Baloo`; const w = ctx.measureText(s).width * q / 2 + 20, e = prog(t, a + 0.15, 0.2); ctx.save(); ctx.lineCap = 'round'; for (const [lw, col] of [[16, '#1b1830'], [8, REDC]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(540 - w, y + 14); ctx.lineTo(540 - w + 2 * w * e, y - 14); ctx.stroke(); } ctx.restore(); };
  shot('recap1', L(13) - 0.05, (t, a) => {
    k.parts(8); const d = 300 + (t - a) * 14; road(k, 0, d); k.pose(); purr(t, 0.02); exhaust(smoke.str, t);
    st.move({p: [-4, 2.6, 12.5], q: [0, 0.9, 0.5], fov: 34}, {p: [-2.5, 2.3, 11.5], q: [0.2, 0.9, 0.5]}, prog(t, a, 1.8)); end(strS); strike('SPRINGS', 300, 140, t, a + 0.1); strike('DIFFERENTIAL', 470, 110, t, L(13, 'no', 2) - 0.05);
  });
  fx(L(13) + 0.25, 'slash', 0.6); fx(L(13, 'no', 2) + 0.1, 'slash', 0.6);
  shot('recap2', L(13, 'three') - 0.05, (t, a) => {
    k.parts(8); const th = 2.0 + (t - a) * 0.8; cornering(k, th); purr(t, 0.02); st.look(rel(th + 0.5, [5.2, 0.7, 2.8]), rel(th + 0.1, [0, 0.7, 0.2]), 28); end(ringS); badge('3 WHEELS', 540, 360, 150, a + 0.05, t, {color: YEL});
  });
  fx(L(13, 'three'), 'skid', 0.6);
  const tLoop = L(13, 'and') - 0.05;
  shot('loop', tLoop, (t) => { hookPose(0); st.move({p: [7.5, 7, 16], q: [0, 1.6, 0.5], fov: 34}, hookCam[0], smooth(prog(t, tLoop, duration - tLoop))); end(pitS); });
  fx(tLoop, 'whoosh', 0.5);

  const out = film.done(), driving = new Set(['go', 'chain', 'nostop', 'brakeStop', 'plow', 'skid', 'question', 'liftHero', 'jacking', 'three', 'frameSusp', 'tip', 'inch', 'slide', 'slicks', 'touch', 'climb', 'podsBump', 'gforce', 'ribLabel', 'recap1', 'recap2']);
  out.shots.forEach((s, i) => { if (driving.has(s.name)) hum.push({name: 'kartrun', a: s.at, b: out.shots[i + 1]?.at ?? duration, gain: s.name === 'question' ? 0.5 : 0.8}); });
  hum.push({name: 'kartrun', a: L(1, 'so'), b: tDie, gain: 0.7});
  return out;
};
