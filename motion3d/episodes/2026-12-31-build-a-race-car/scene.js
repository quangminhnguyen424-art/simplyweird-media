// "If you build a race car, don't forget the plank": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, rnd, mesh, box, ball, cyl, toon} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeCar, WOOD} from './car.js';
import {track, pad, garage, brakeCut, desk, tyreWall, sheets, weight, gauge} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, ctx = st.c, GRN = '#35c26b', REDC = '#ff4b4b', YEL = '#FFD23F', SKY = ['#58b7f5', '#c9ecff'];
  /* ---------- sets ---------- */
  const trk = st.scene(...SKY, {area: 12}), TK = track(trk).userData, gar = st.scene('#dfe6f2', '#aab3c8', {area: 10}); garage(gar);
  const plain = (a, b, padCol, o = {}) => { const sc = st.scene(a, b, {area: 9, ...o}); if (padCol !== null) pad(sc, padCol); return sc; };
  const purple = plain('#7a5fd6', '#4c3a9c', 0x3f2f8a), teal = plain('#2aa7a0', '#176f78', 0x14606a), navy = plain('#3a4fa8', '#232e70', null), rose = plain('#e06c7c', '#a83a55', null);
  const orange = plain('#ffb45e', '#e07a2f', 0xc9621f), violet = plain('#9a7be6', '#5f48b0', null), dteal = plain('#2f8f9e', '#1d5f70', 0x17505f), sand = plain('#f2d9a0', '#d9a860', null), gold = plain('#ffd76a', '#e0a030', 0xc98a1f);

  const c = makeCar(trk);
  const ex = [], keep = (o) => { ex.push(o); o.visible = false; return o; };
  const put = (scene, x, y, z, ry = 0, sc = 1, roll = 0) => { if (c.root.parent !== scene) scene.add(c.root); c.root.position.set(x, y, z); c.root.rotation.set(roll, ry, 0); c.root.scale.setScalar(sc); st.sunAt(scene, x, 0, z); };
  const into = (o, scene) => { if (o.parent !== scene) scene.add(o); o.visible = true; return o; };
  const bc = keep(brakeCut(rose)), BC = bc.userData, dk = keep(desk(sand)), DK = dk.userData, wall = keep(tyreWall(trk, [0, 0, 0])), sh = keep(sheets(orange)), SH = sh.userData, wt = keep(weight(gold)), gg = keep(gauge(violet)), GG = gg.userData;
  const bigPlank = keep(mesh(box(5.2, 1, 1.7, 0.05), WOOD, {parent: violet}));
  const film = makeFilm(st, words, {z0: 1, reset: () => { ex.forEach((o) => (o.visible = false)); c.root.visible = true; c.dr.position.y = 0.46; c.fw.position.y = 0.24; c.rw.position.y = 1.12; c.plank.position.y = 0.145; c.halo.position.y = 1.16; c.hans.position.y = 0.3; bc.position.set(0, 0, 0); }});
  const {O, L, duration, shot, fx, hum, label, badge} = film;
  const end = (sc) => { st.draw(sc); st.vignette(); };

  /* ---------- helpers ---------- */
  const puffMat = (c) => new THREE.MeshToonMaterial({color: c, transparent: true, opacity: 0.7, depthWrite: false, gradientMap: toon(1).gradientMap});
  const pool = (scene, n = 10, c = 0xffffff) => [...Array(n)].map(() => keep(mesh(ball(0.26, 12, 8), c, {parent: scene, mat: puffMat(c), line: 0, shadow: false})));
  const puff = (list, t, p, on, dir = [-2.6, 0.5, 0], rate = 2.4, size = 1) => list.forEach((m, i) => { const u = (t * rate + i / list.length) % 1; m.visible = on; m.position.set(p[0] + dir[0] * u + (rnd(i) - 0.5) * 0.3, Math.max(0.05, p[1] + dir[1] * u * (1.6 - u)), p[2] + dir[2] * u + (rnd(i + 4) - 0.5) * 0.5); m.scale.setScalar((0.4 + u * 1.0) * size); m.material.opacity = 0.8 * (1 - u); });
  const splash = (list, t, t0, p, size = 1) => list.forEach((m, i) => { const u = (t - t0) * 1.5; m.visible = u > 0 && u < 1; const a = (i / list.length) * 2 * PI; m.position.set(p[0] + Math.cos(a) * u * 1.3 * size, p[1] + 3.2 * u * (1 - u) * size + 0.05, p[2] + Math.sin(a) * u * 1.3 * size); m.scale.setScalar(size * (0.5 + u * 0.8)); m.material.opacity = 0.85 * (1 - u); });
  const V = new THREE.Vector3(), wp = (obj, off = [0, 0, 0]) => { V.set(...off); obj.localToWorld(V); return [V.x, V.y, V.z]; };
  const P3 = (x, y, z = 0) => st.px(new THREE.Vector3(x, y, z));
  const arr2 = (a, b, col, q = 1, w = 26) => { q = clamp(q); if (q < 0.02) return; const c = ctx, ex2 = lerp(a[0], b[0], q), ey = lerp(a[1], b[1], q), dx = ex2 - a[0], dy = ey - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, h = Math.min(l * 0.6, w * 2.4), hw = w * 1.5, bx = ex2 - ux * h, bY = ey - uy * h;
    c.save(); c.lineJoin = 'round'; c.beginPath(); c.moveTo(a[0] + nx * w / 2, a[1] + ny * w / 2); c.lineTo(bx + nx * w / 2, bY + ny * w / 2); c.lineTo(bx + nx * hw, bY + ny * hw); c.lineTo(ex2, ey); c.lineTo(bx - nx * hw, bY - ny * hw); c.lineTo(bx - nx * w / 2, bY - ny * w / 2); c.lineTo(a[0] - nx * w / 2, a[1] - ny * w / 2); c.closePath(); c.strokeStyle = '#1b1830'; c.lineWidth = 14; c.stroke(); c.fillStyle = col; c.fill(); c.restore(); };
  const arc2 = (x, y, r, a0, a1, col, q) => { q = clamp(q); if (q < 0.02) return; const c = ctx, a = lerp(a0, a1, q), dir = a1 > a0 ? 1 : -1; c.save(); c.lineCap = 'round'; for (const [w, cl] of [[44, '#1b1830'], [26, col]]) { c.strokeStyle = cl; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, a0, a, dir < 0); c.stroke(); }
    const hx = x + r * Math.cos(a), hy = y + r * Math.sin(a), tx = -Math.sin(a) * dir, tY = Math.cos(a) * dir; c.beginPath(); c.moveTo(hx + tx * 70, hy + tY * 70); c.lineTo(hx + Math.cos(a) * 48, hy + Math.sin(a) * 48); c.lineTo(hx - Math.cos(a) * 48, hy - Math.sin(a) * 48); c.closePath(); c.fillStyle = col; c.strokeStyle = '#1b1830'; c.lineWidth = 14; c.lineJoin = 'round'; c.stroke(); c.fill(); c.restore(); };
  const pop = (t, a) => clamp(spring(t, a, 2.4, 8), 0, 1.25);
  const mark = (ok, x, y, r, t, a) => O.mark(ok, x, y, r, pop(t, a));
  const pill = (str, x, y, size, t, a, o = {}) => O.pill(str, x, y, size, {scale: pop(t, a), ...o});
  const burst = (x, y, r, q, col = YEL) => { if (q < 0.02) return; const c = ctx; c.save(); c.translate(x, y); c.scale(q, q); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, rr = i % 2 ? r * 0.5 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.lineJoin = 'round'; c.strokeStyle = '#1b1830'; c.lineWidth = 12; c.stroke(); c.fillStyle = col; c.fill(); c.restore(); };
  const strike = (str, y, size, t, a) => { const q = pop(t, a); if (q < 0.02) return; O.text(str, 540, y, size, {scale: q}); ctx.font = `800 ${size}px Baloo`; const w = ctx.measureText(str).width * q / 2 + 20, e = prog(t, a + 0.15, 0.2); ctx.save(); ctx.lineCap = 'round'; for (const [lw, col] of [[18, '#1b1830'], [9, REDC]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(540 - w, y + 16); ctx.lineTo(540 - w + 2 * w * e, y - 16); ctx.stroke(); } ctx.restore(); };
  const top = (cx, cz, h = 18) => st.look([cx, h, cz], [cx, 0, cz], 30, PI / 2);

  const dust = pool(trk, 12, 0xe8e2d4), sparks = pool(trk, 10, 0xffd23f), steam = pool(rose, 8, 0xffb070);
  /** camera on a circle round q: az 0 = from the front, 90 = from the driver's right */
  const view = (az, el, dist, q = [0, 0.6, 0], fov = 32) => { const a = az * PI / 180, e = el * PI / 180; return {p: [q[0] + dist * Math.cos(e) * Math.cos(a), q[1] + dist * Math.sin(e), q[2] + dist * Math.cos(e) * Math.sin(a)], q, fov}; };
  const ride = (d, o = {}) => { put(trk, o.x || 0, o.y || 0, o.z || 0, o.ry || 0, 1, o.roll || 0); TK.scroll(d); };
  const down = (obj, off, len, col, q, w = 26) => { const b = st.px(obj, off); arr2([b[0], b[1] - len - 30], [b[0], b[1] - 30], col, q, w); };

  /* ---------- 0 hook ---------- */
  const tEng = L(0, 'engine'), tWh = L(0, 'wheels'), tAnd = L(0, 'and'), hookCam = [view(42, 16, 17.5, [0, 0.9, 0], 32), view(34, 13, 16, [0, 0.8, 0], 32)];
  const hookPose = (t) => {
    c.parts(0); put(gar, 0, 0, 0); c.pose(); c.eng.position.y = 0.62 + 4 * drop(t, tEng - 0.14, 0.36);
    c.wheels.forEach((w, i) => w.scale.setScalar(Math.max(0.001, clamp(spring(t, tWh - 0.5 + i * 0.09, 2.6, 8), 0, 1.2))));
    c.dr.visible = t > tAnd - 0.12; c.dr.position.y = 0.46 + 2.6 * drop(t, tAnd - 0.12, 0.32);
  };
  shot('hook', 0, (t) => {
    hookPose(t); st.move(...hookCam, smooth(prog(t, 0, tAnd + 0.3))); end(gar);
    O.text('IF YOU BUILD A', 540, 250, 78); O.text('RACE CAR', 540, 376, 150, {color: YEL, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the plank", 540, 500, 60, 0.9, t);
  });
  fx(tEng + 0.2, 'clunk', 0.9); for (let i = 0; i < 4; i++) fx(tWh - 0.5 + i * 0.09, 'pop', 0.5); fx(tAnd + 0.18, 'thud', 0.6);
  shot('go', tAnd + 0.3, (t, a) => {
    c.parts(0); const u = t - a, d = u * 8 + 9 * u * u; ride(d, {x: -1.5 + u * 1.6}); c.pose({spin: d}); puff(dust, t, [-2.6, 0.2, 0], true, [-3, 0.6, 0], 2.4, 0.8);
    st.move(view(48, 10, 17, [0, 0.9, 0]), view(60, 8, 16, [0.5, 0.9, 0]), prog(t, a, 1.5)); end(trk); badge('VROOM!', 540, 390, 140, a + 0.12, t, {rot: -0.05});
  });
  fx(tAnd + 0.3, 'rev', 0.8);

  /* ---------- 1 wings and downforce ---------- */
  const tLift = L(1, 'lift');
  shot('lift', L(1) - 0.05, (t, a) => {
    c.parts(0); const d = 60 + (t - a) * 30, k = ease(t, tLift - 0.1, 0.7); ride(d, {y: 0.9 * k}); c.pose({spin: d, pitch: 0.2 * k}); puff(dust, t, [-2.6, 0.2, 0], k < 0.5, [-3, 0.6, 0], 2.4, 0.8);
    st.move(view(72, 4, 17.5, [0, 1.0, 0]), view(66, 3, 16.5, [0, 1.2, 0]), prog(t, a, 3.4)); end(trk);
    badge('200 MPH', 540, 340, 120, L(1, 'two'), t); badge('THE AIR LIFTS IT', 540, 470, 84, tLift, t, {color: '#ff6b6b'});
    for (let i = 0; i < 3; i++) { const q = st.px(c.B, [1.6 - i * 1.4, 0.1, 0.4]); arr2([q[0] + 30, q[1] + 210], [q[0], q[1] + 40], REDC, prog(t, tLift + i * 0.08, 0.25), 24); }
  });
  fx(L(1), 'whoosh', 0.6); fx(tLift, 'boing', 0.6);
  const tWings = L(1, 'wings');
  shot('wings', L(1, 'so') - 0.05, (t, a) => {
    c.parts(1); put(purple, 0, 0, 0, 0); c.pose({wings: 0}); c.fw.position.y = 0.24 + 3.5 * drop(t, tWings - 0.6, 0.3); c.rw.position.y = 1.12 + 3.5 * drop(t, tWings - 0.38, 0.3); c.fw.visible = t > tWings - 0.6; c.rw.visible = t > tWings - 0.38;
    st.move(view(40, 16, 18, [0, 0.9, 0]), view(48, 14, 16.5, [0, 0.9, 0]), prog(t, a, 1.7)); end(purple); badge('WINGS', 540, 380, 150, tWings, t, {color: YEL});
  });
  fx(tWings - 0.35, 'clunk', 0.8); fx(tWings - 0.13, 'clunk', 0.8); fx(L(1, 'bolt'), 'ratchet', 0.6);
  shot('notlike', L(1, 'not') - 0.1, (t, a) => {
    c.parts(1); const u = t - a, d = 200 + u * 26, k = ease(t, a, 1.0); ride(d, {y: 4.2 * k * k, x: -0.5}); c.pose({wings: 0, spin: d, pitch: 0.32 * Math.min(1, k * 2)});
    st.move(view(70, 3, 18, [0, 1.6, 0]), view(64, 2, 18, [0, 2.6, 0]), prog(t, a, 1.2)); end(trk);
    badge('NOT LIKE THAT!', 540, 400, 110, a + 0.1, t, {color: '#ff6b6b', rot: -0.04}); const q = st.px(c.rw); mark(false, 880, 620, 90, t, a + 0.35);
  });
  fx(L(1, 'not') - 0.05, 'bendup', 0.7); fx(L(1, 'not') + 0.3, 'scream', 0.5);
  const tUp = L(1, 'upside');
  shot('upside', tUp - 0.1, (t, a) => {
    c.parts(1); put(purple, 0, 0, 0, 0); const k = ease(t, a + 0.12, 0.5); c.pose({wings: k});
    st.move(view(128, 14, 10.5, [-1.6, 1.0, 0]), view(136, 12, 9.5, [-1.7, 1.0, 0]), prog(t, a, 1.3)); end(purple);
    badge('UPSIDE DOWN', 540, 380, 120, a + 0.15, t, {color: '#7dffb0'}); const q = st.px(c.rw); arc2(q[0], q[1], 230, -PI * 0.9, -PI * 0.1, GRN, prog(t, a + 0.1, 0.45)); mark(true, q[0] + 250, q[1] + 120, 80, t, a + 0.65);
  });
  fx(tUp + 0.05, 'whoosh', 0.7); fx(tUp + 0.55, 'ding', 0.6);
  shot('pushes', L(1, 'now') - 0.05, (t, a) => {
    c.parts(1); const d = 300 + (t - a) * 28, k = ease(t, L(1, 'pushes') - 0.1, 0.4); ride(d); c.pose({spin: d, ride: 0.05 * k}); puff(dust, t, [-2.7, 0.2, 0], true, [-3, 0.5, 0], 2.4, 0.7);
    st.move(view(58, 9, 17, [0, 0.9, 0]), view(50, 8, 16, [0, 0.9, 0]), prog(t, a, 2.8)); end(trk);
    down(c.rw, [0, 0.35, 0], 240, GRN, prog(t, L(1, 'pushes'), 0.25), 34); down(c.fw, [0, 0.25, 0.3], 200, GRN, prog(t, L(1, 'pushes') + 0.12, 0.25), 30); badge('AIR PUSHES DOWN', 540, 330, 96, L(1, 'pushes'), t, {color: '#7dffb0'});
  });
  fx(L(1, 'pushes'), 'thud', 0.6); fx(L(1, 'now'), 'rev', 0.5);
  shot('downforce', L(1, "that's") - 0.05, (t, a) => {
    c.parts(1); const d = 400 + (t - a) * 28; ride(d); c.pose({spin: d, ride: 0.05}); puff(dust, t, [-2.7, 0.2, 0], true, [-3, 0.5, 0], 2.4, 0.7);
    st.move(view(140, 12, 13, [-0.8, 0.9, 0]), view(146, 10, 12, [-0.8, 0.9, 0]), prog(t, a, 1.5)); end(trk); label('DOWNFORCE', a + 0.3, t, 400, c.rw, [0, 0.1, 0], 100);
  });
  fx(L(1, 'downforce'), 'tick', 0.6);

  /* ---------- 2 slicks ---------- */
  shot('slide', L(2) - 0.05, (t, a) => {
    c.parts(1); const u = t - a, k = ease(t, L(2, 'slide') - 0.2, 1.2); put(trk, -3 + u * 2.4, 0, -1.5 + 4.6 * k, -0.25 - 0.7 * k); TK.scroll(500); c.pose({spin: u * 20, steer: 0.5});
    c.root.updateMatrixWorld(true); const p = wp(c.B, [-1.6, 0, 0]); puff(dust, t, [p[0], 0.2, p[2]], k > 0.05, [-0.6, 0.5, -2.2], 2.6, 1.0);
    top(0, 1.6, 25); end(trk); badge('SLIDING!', 540, 360, 130, L(2, 'slide'), t, {color: '#ff6b6b', rot: -0.05});
  });
  fx(L(2, 'slide') - 0.1, 'squeal', 0.8);
  const tNo = L(2, 'no');
  shot('nogrooves', L(2, 'so') - 0.05, (t, a) => {
    c.parts(1); put(teal, 1.2, 0, -0.6, 0.5); c.pose();
    c.wheels[2].userData.blocks.forEach((b, i) => b.scale.setScalar(Math.max(0.001, 1 - ease(t, tNo - 0.35 + i * 0.03, 0.14))));
    c.root.updateMatrixWorld(true); const w = wp(c.wheels[2]); st.move({p: [w[0] - 0.6, 1.5, w[2] + 5.2], q: [w[0], 0.42, w[2]], fov: 26}, {p: [w[0] - 0.3, 1.2, w[2] + 4.4], q: [w[0], 0.42, w[2]]}, prog(t, a, 3)); end(teal);
    badge('DRY TRACK', 540, 330, 90, L(2, 'dry'), t); badge('NO GROOVES', 540, 450, 110, tNo, t, {color: YEL});
  });
  for (let i = 0; i < 5; i++) fx(tNo - 0.3 + i * 0.13, 'pop', 0.4); fx(L(2, 'so'), 'whoosh', 0.5);
  const patch = (x, y, w, h, slick, q) => { if (q < 0.02) return; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.lineJoin = 'round'; ctx.fillStyle = '#1b1830'; ctx.beginPath(); ctx.roundRect(-w / 2 - 14, -h / 2 - 14, w + 28, h + 28, 40); ctx.fill(); ctx.fillStyle = '#4a4860'; ctx.beginPath(); ctx.roundRect(-w / 2, -h / 2, w, h, 30); ctx.fill();
    if (!slick) { ctx.fillStyle = '#c9ecff'; for (let i = 1; i < 4; i++) ctx.fillRect(-w / 2 + i * w / 4 - 14, -h / 2, 28, h); for (let j = 1; j < 3; j++) ctx.fillRect(-w / 2, -h / 2 + j * h / 3 - 12, w, 24); } ctx.restore(); };
  shot('morerubber', L(2, 'more') - 0.05, (t, a) => {
    c.root.visible = false; st.look([0, 3, 12], [0, 0.5, 0], 30); end(teal);
    patch(290, 760, 360, 420, false, pop(t, a + 0.05)); patch(790, 760, 360, 420, true, pop(t, a + 0.25)); pill('GROOVES', 290, 480, 60, t, a + 0.1, {bg: '#fff'}); pill('SLICK', 790, 480, 60, t, a + 0.3, {bg: '#7dffb0'});
    badge('MORE RUBBER', 540, 300, 110, L(2, 'rubber') - 0.1, t, {color: '#7dffb0'}); mark(true, 930, 560, 70, t, L(2, 'touches'));
  });
  fx(L(2, 'more'), 'pop', 0.6); fx(L(2, 'more') + 0.22, 'pop', 0.6); fx(L(2, 'touches'), 'ding', 0.6);
  shot('slicks', L(2, 'those') - 0.05, (t, a) => {
    c.parts(2); const d = 600 + (t - a) * 24; ride(d); c.pose({spin: d, ride: 0.05});
    st.move(view(112, 5, 9, [-1.3, 0.6, 0.4]), view(118, 4, 8.2, [-1.4, 0.6, 0.4]), prog(t, a, 1.4)); end(trk); label('SLICKS', a + 0.3, t, 400, c.wheels[2], [0, 0.3, 0.3], 110);
  });
  fx(L(2, 'slicks'), 'tick', 0.6); fx(L(2, 'those'), 'rev', 0.4);
  const tGrip = L(2, 'gripping');
  shot('eraser', L(2, 'like') - 0.05, (t, a) => {
    c.root.visible = false; into(dk, sand); const u = t - a - 0.3, x = -1.6 + Math.max(0, Math.floor(u * 6) / 6 + ease(t, a + 0.3 + Math.floor(Math.max(0, u) * 6) / 6, 0.06) / 6) * 1.5; DK.set(Math.min(x, 1.4), 0.75 + 0.05 * Math.sin(t * 40) * (u > 0 ? 1 : 0));
    st.move({p: [0.6, 6.5, 8.5], q: [-0.2, 1.3, 0], fov: 30}, {p: [0.4, 5.6, 7.6], q: [-0.2, 1.3, 0]}, prog(t, a, 2.2)); end(sand);
    badge('LIKE AN ERASER', 540, 300, 100, a + 0.15, t); badge('GRIP!', 540, 430, 130, tGrip, t, {color: YEL, rot: -0.04});
  });
  for (let i = 0; i < 5; i++) fx(L(2, 'like') + 0.35 + i * 0.3, 'squeak', 0.5);

  /* ---------- 3 tire warmers ---------- */
  shot('cold', L(3) - 0.05, (t, a) => {
    c.parts(2); const u = t - a; put(trk, -2.5 + u * 2.2, 0, 0.4 * Math.sin(u * 2), -u * 4.2); TK.scroll(700 + u * 6); c.pose({cold: true, steer: 0.5});
    c.root.updateMatrixWorld(true); const p = wp(c.B, [-1.4, 0, 0]); puff(dust, t, [p[0], 0.2, p[2]], true, [-0.4, 0.6, 0.4], 2.6, 0.9);
    st.move(view(60, 24, 19, [0, 0.6, 0]), view(60, 22, 17.5, [0, 0.6, 0]), prog(t, a, 1.9)); end(trk); badge('COLD TIRES', 540, 330, 110, L(3, 'cold'), t, {color: '#9fd8ff'}); badge('SLIPPERY!', 540, 460, 110, L(3, 'slippery'), t, {color: '#ff6b6b'});
  });
  fx(L(3, 'cold'), 'shiver', 0.6); fx(L(3, 'slippery') - 0.1, 'squeal', 0.7);
  const tBl = L(3, 'electric');
  shot('blankets', L(3, 'so') - 0.05, (t, a) => {
    c.parts(2); put(gar, 0, 0, 0); const h = ease(t, L(3, 'before'), 0.9); c.pose({blanket: clamp(spring(t, tBl - 0.2, 2.4, 8), 0, 1.15), heat: h, cold: t < tBl});
    st.move(view(40, 15, 17.5, [0, 0.8, 0]), view(30, 12, 16, [0, 0.8, 0]), prog(t, a, 3.5)); end(gar);
    badge('ELECTRIC BLANKETS', 540, 340, 92, tBl, t, {color: YEL}); badge('BEFORE THE RACE', 540, 460, 72, L(3, 'before'), t);
    for (let i = 0; i < 2; i++) { const q = st.px(c.wheels[i], [0, 0.6, 0]); for (let j = 0; j < 3; j++) { const w = (t * 0.9 + j / 3) % 1; ctx.save(); ctx.globalAlpha = h * (1 - w); ctx.strokeStyle = '#ff7a3d'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); const x0 = q[0] - 50 + j * 50; ctx.moveTo(x0, q[1] - w * 110); ctx.quadraticCurveTo(x0 + 26, q[1] - w * 110 - 30, x0, q[1] - w * 110 - 60); ctx.stroke(); ctx.restore(); } }
  });
  for (let i = 0; i < 4; i++) fx(tBl - 0.2 + i * 0.06, 'zip', 0.5); fx(L(3, 'before'), 'hiss', 0.4);
  shot('warmers', L(3, 'those') - 0.05, (t, a) => {
    c.parts(2); put(gar, 0, 0, 0); c.pose({blanket: 1, heat: 1});
    st.move(view(24, 8, 9.5, [1.4, 0.6, 0.5]), view(18, 7, 8.6, [1.4, 0.6, 0.5]), prog(t, a, 1.7)); end(gar); label('TIRE WARMERS', a + 0.3, t, 400, c.wheels[0], [0, 0.35, 0.2], 96);
  });
  fx(L(3, 'tire'), 'tick', 0.6);

  /* ---------- 4 carbon brakes ---------- */
  shot('slow', L(4) - 0.05, (t, a) => {
    c.parts(2); const u = t - a, d = 900 + u * 34; ride(d); c.pose({spin: d, ride: 0.05}); wall.visible = true; wall.position.set(26 - u * 7, 0, 0); wall.rotation.y = 0; puff(dust, t, [-2.7, 0.2, 0], true, [-3, 0.5, 0], 2.4, 0.7);
    st.move(view(150, 12, 16, [1.5, 1.0, 0]), view(158, 10, 15, [2.5, 1.0, 0]), prog(t, a, 2.4)); end(trk); badge('200 MPH', 540, 330, 120, L(4, 'two') - 0.4, t); badge('STOP?!', 540, 470, 130, L(4, 'slow'), t, {color: '#ff6b6b', rot: 0.04});
  });
  fx(L(4), 'rev', 0.7); fx(L(4, 'slow'), 'huh', 0.6);
  const tDisc = L(4, 'brake'), tCarb = L(4, 'carbon');
  shot('carbon', L(4, 'so') - 0.05, (t, a) => {
    c.root.visible = false; into(bc, rose); bc.position.y = 7 * drop(t, a + 0.2, 0.36); BC.spin.rotation.z = -t * 7; BC.glow(0); BC.pads.forEach((m, i) => (m.position.z = (i ? -1 : 1) * 0.24));
    st.move({p: [1.2, 0.2, 17], q: [0, -0.9, 0], fov: 30}, {p: [2.6, 0.5, 15.5], q: [0, -0.9, 0]}, prog(t, a, 3.1)); end(rose);
    badge('BRAKE DISC', 540, 330, 100, tDisc, t); badge('MADE OF CARBON', 540, 455, 96, tCarb - 0.15, t, {color: YEL});
  });
  fx(L(4, 'so') + 0.4, 'clang', 0.8); fx(L(4, 'so') + 0.6, 'whirl', 0.5); fx(tCarb, 'ding', 0.5);
  const tGlow = L(4, 'glow'), tThou = L(4, 'thousand');
  shot('glow', L(4, 'they') - 0.05, (t, a) => {
    c.root.visible = false; into(bc, rose); const k = ease(t, tGlow - 0.2, 1.4), w = 7 - 5.5 * k; BC.spin.rotation.z = -(a * 7 + (t - a) * (7 + w) / 2); BC.glow(k); BC.pads.forEach((m, i) => (m.position.z = (i ? -1 : 1) * (0.24 - 0.1 * Math.min(1, k * 4))));
    puff(steam, t, [0.95, 0.75, 0.4], k > 0.3, [1.2, 2.2, 0.6], 1.6, 0.7 * k);
    st.move({p: [2.6, 0.5, 15.5], q: [0, -0.9, 0], fov: 30}, {p: [1.6, 0, 14.2], q: [0, -0.9, 0]}, prog(t, a, 4)); end(rose);
    badge('GLOWS ORANGE', 540, 310, 96, tGlow, t, {color: '#ffb070'}); badge('1,000 °C', 540, 440, 130, tThou - 0.1, t, {color: YEL}); badge('STILL WORKS', 540, 570, 90, L(4, 'still'), t, {color: '#7dffb0'});
  });
  fx(tGlow - 0.2, 'squeal', 0.6); fx(tGlow, 'hiss', 0.6); fx(tThou, 'tick', 0.6); fx(L(4, 'work'), 'ding', 0.6);
  shot('brakes', L(4, 'those') - 0.05, (t, a) => {
    c.parts(4); const u = t - a, v = 30 * Math.exp(-u * 2.2), d = 1200 + 30 / 2.2 * (1 - Math.exp(-u * 2.2)); ride(d); c.pose({spin: d, glow: Math.min(1, u * 3) * Math.exp(-Math.max(0, u - 1) * 0.8), pitch: -0.035 * Math.exp(-u * 1.5), steer: 0.45});
    wall.visible = true; wall.position.set(5.4 + 13.6 * Math.exp(-u * 2.2), 0, 0);
    st.move(view(-62, 7, 10.5, [1.2, 0.6, -0.4]), view(-54, 6, 9.5, [1.2, 0.6, -0.4]), prog(t, a, 1.6)); end(trk); label('CARBON BRAKES', a + 0.3, t, 400, c.discs[1], [0, 0, 0.05], 92);
  });
  fx(L(4, 'those'), 'squeal', 0.7); fx(L(4, 'brakes'), 'tick', 0.6);

  /* ---------- 5 the plank ---------- */
  shot('lower', L(5) - 0.05, (t, a) => {
    c.parts(4); const d = 1300 + (t - a) * 26, k = ease(t, L(5, 'lower') - 0.1, 2.2); ride(d); c.pose({spin: d, ride: 0.1 * k});
    st.move(view(84, 3, 18, [0, 0.9, 0]), view(80, 2, 17, [0, 0.8, 0]), prog(t, a, 3.4)); end(trk);
    badge('LOWER', 540, 330, 120, L(5, 'lower'), t); badge('= MORE DOWNFORCE', 540, 455, 84, L(5, 'harder'), t, {color: '#7dffb0'});
    down(c.rw, [0, 0.35, 0], 120 + 220 * k, GRN, prog(t, a + 0.3, 0.25), 30); down(c.fw, [0, 0.25, 0], 100 + 200 * k, GRN, prog(t, a + 0.4, 0.25), 30); down(c.B, [0, 1.0, 0], 90 + 180 * k, GRN, prog(t, a + 0.5, 0.25), 30);
  });
  fx(L(5, 'lower'), 'slide', 0.6); fx(L(5, 'pull'), 'thud', 0.5);
  const scrape = (t, on = true) => puff(sparks, t, [-1.6, 0.12, 0], on, [-3.4, 1.1, 0], 3.2, 0.42);
  shot('reallylow', L(5, 'so') - 0.05, (t, a) => {
    c.parts(4); const d = 1400 + (t - a) * 30; ride(d); c.pose({spin: d, ride: 0.13}); scrape(t);
    st.move(view(150, 5, 13, [-1.2, 0.5, 0]), view(156, 4, 12, [-1.2, 0.5, 0]), prog(t, a, 2)); end(trk); badge('REALLY LOW', 540, 360, 120, L(5, 'really'), t, {color: YEL});
  });
  fx(L(5, 'so') + 0.1, 'gravel', 0.7); fx(L(5, 'really'), 'buzz', 0.4);
  shot('stopthem', L(5, 'so', 2) - 0.05, (t, a) => {
    c.parts(4); const d = 1500 + (t - a) * 30; ride(d); c.pose({spin: d, ride: 0.13}); scrape(t);
    st.move(view(24, 6, 14, [0.6, 0.8, 0]), view(18, 5, 13, [0.6, 0.8, 0]), prog(t, a, 1.7)); end(trk); badge('?', 540, 400, 260, L(5, 'how'), t, {color: YEL});
  });
  fx(L(5, 'how'), 'huh', 0.6);
  const tPlank = L(5, 'plank'), under = (t, a) => put(navy, 0, 2.4, 0, 0.25 + 0.2 * prog(t, a, 3), 1.0, -2.05);
  shot('plank', L(5, 'in') - 0.05, (t, a) => {
    c.parts(5); under(t, a); c.pose(); c.plank.visible = t > tPlank - 0.2; c.plank.position.y = 0.145 - 3 * drop(t, tPlank - 0.2, 0.32);
    st.move({p: [0, 2.6, 17], q: [0, 2.4, 0], fov: 30}, {p: [0, 2.6, 15.5], q: [0, 2.4, 0]}, prog(t, a, 3.3)); end(navy);
    badge('THE RULES SAY:', 540, 300, 80, L(5, 'rules'), t); badge('A PLANK', 540, 425, 130, tPlank, t, {color: YEL}); badge('UNDER THE FLOOR', 540, 1180, 84, L(5, 'under'), t);
  });
  fx(tPlank + 0.1, 'clunk', 0.9); for (let i = 0; i < 3; i++) fx(tPlank + 0.35 + i * 0.22, 'ratchet', 0.5);
  const tMeas = L(5, 'measured'), tDQ = L(5, 'disqualified');
  const meas = (t, thin) => { c.root.visible = false; into(bigPlank, violet); into(gg, violet); bigPlank.position.set(-0.6, 0, 0); bigPlank.scale.set(1, thin, 1); gg.position.set(2.0, 0, 0.2); };
  shot('measured', L(5, 'after') - 0.05, (t, a) => {
    meas(t, 1); GG.set(2.4 - 1.4 * ease(t, tMeas - 0.3, 0.4));
    st.move({p: [1.2, 2.6, 16.5], q: [0.4, -0.9, 0], fov: 30}, {p: [1.5, 2.2, 15], q: [0.5, -0.9, 0]}, prog(t, a, 1.8)); end(violet); badge('AFTER THE RACE', 540, 320, 84, a + 0.1, t); badge('MEASURED', 540, 440, 110, tMeas, t, {color: YEL});
  });
  fx(tMeas - 0.05, 'clack', 0.8);
  shot('thin', L(5, 'worn') - 0.05, (t, a) => {
    const k = ease(t, a + 0.05, 0.5); meas(t, 1 - 0.6 * k); GG.set(1.0 - 0.6 * k);
    st.move({p: [1.5, 2.2, 15], q: [0.5, -0.9, 0], fov: 30}, {p: [1.7, 1.8, 13.6], q: [0.6, -0.9, 0]}, prog(t, a, 2.4)); end(violet);
    badge('TOO THIN?', 540, 330, 110, L(5, 'too') - 0.1, t); const q = pop(t, tDQ);
    if (q > 0.02) { ctx.save(); ctx.translate(540, 1120); ctx.rotate(-0.1); ctx.scale(q, q); ctx.strokeStyle = REDC; ctx.lineWidth = 16; ctx.lineJoin = 'round'; ctx.fillStyle = 'rgba(255,255,255,.92)'; ctx.beginPath(); ctx.roundRect(-470, -95, 940, 190, 26); ctx.fill(); ctx.stroke(); ctx.font = '800 118px Baloo'; ctx.fillStyle = REDC; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText('DISQUALIFIED', 0, 8); ctx.restore(); }
  });
  fx(L(5, 'worn'), 'gravel', 0.5); fx(tDQ, 'stamp', 1.0); fx(tDQ + 0.3, 'buzz', 0.6);
  shot('skidblock', L(5, "that's") - 0.05, (t, a) => {
    c.parts(5); under(t, a); c.pose(); st.move({p: [0.5, 2.6, 14], q: [0, 2.4, 0], fov: 30}, {p: [0.5, 2.6, 13], q: [0, 2.4, 0]}, prog(t, a, 1.5)); end(navy); label('SKID BLOCK', a + 0.3, t, 420, c.plank, [0.3, -0.04, 0], 100);
  });
  fx(L(5, 'skid'), 'tick', 0.6); fx(L(5, "that's"), 'whoosh', 0.4);
  shot('wood', L(5, 'for') - 0.05, (t, a) => {
    c.root.visible = false; into(sh, orange); SH.sheets.forEach((m, i) => { const t0 = a + 0.25 + i * 0.26; m.visible = t > t0; m.position.y = 0.1 + i * 0.17 + 5 * drop(t, t0, 0.26); });
    st.move(view(52, 26, 16, [0, -0.6, 0], 30), view(44, 22, 14.5, [0, -0.6, 0]), prog(t, a, 2.7)); end(orange); badge('LAYERS OF WOOD', 540, 340, 100, L(5, 'layers') - 0.2, t, {color: YEL}); badge('FOR YEARS', 540, 230, 70, a + 0.1, t);
  });
  for (let i = 0; i < 6; i++) fx(L(5, 'for') + 0.4 + i * 0.26, 'clack', 0.6);

  /* ---------- 6 wheel tethers ---------- */
  const tBreak = L(6, 'breaks');
  shot('wheeloff', L(6) - 0.05, (t, a) => {
    c.parts(5); const d = 1700 + (t - a) * 24, u = Math.max(0, t - tBreak); ride(d); const off = u > 0 ? [0, [-u * 1.5, Math.abs(Math.sin(u * 5)) * 1.3 * Math.exp(-u * 0.8), u * 6.5], u * 9] : null;
    c.pose({spin: d, ride: 0.05, off, roll: u > 0 ? 0.05 : 0, steer: u > 0 ? 0.3 * Math.sin(u * 9) : 0}); scrape(t, u > 0);
    st.move(view(50, 10, 17, [0.4, 0.9, 1]), view(58, 9, 17.5, [0.2, 0.9, 2]), prog(t, a, 1.9)); end(trk); badge('WHEEL OFF!', 540, 360, 120, tBreak, t, {color: '#ff6b6b', rot: -0.04});
  });
  fx(tBreak, 'crack', 0.9); fx(tBreak + 0.1, 'boing', 0.6); fx(tBreak + 0.5, 'boing', 0.4); fx(tBreak + 0.2, 'scream', 0.4);
  const tTie = L(6, 'tie');
  shot('cables', L(6, 'so') - 0.05, (t, a) => {
    c.parts(6); put(dteal, -0.8, 0, 0, 0.15); const u = Math.max(0, t - tTie), sw = 0.25 * Math.sin(u * 7) * Math.exp(-u * 1.5); c.pose({off: u > 0 ? [0, [0.2 + sw, -0.05, 0.55], 0.5 + sw] : null});
    st.move(view(40, 14, 9.5, [0.9, 0.5, 0.8]), view(32, 12, 8.6, [0.9, 0.5, 0.8]), prog(t, a, 2.7)); end(dteal);
    badge('STRONG CABLES', 540, 340, 100, L(6, 'strong'), t, {color: YEL}); c.root.updateMatrixWorld(true); const q = st.px(c.teth[0]); mark(true, q[0] + 190, q[1] - 150, 80, t, tTie + 0.5);
  });
  fx(tTie, 'crack', 0.7); fx(tTie + 0.12, 'twang', 0.8); fx(tTie + 0.5, 'ding', 0.6);
  shot('tethers', L(6, 'those') - 0.05, (t, a) => {
    c.parts(6); const u = t - a, d = 1900 + 20 / 1.2 * (1 - Math.exp(-u * 1.2)); ride(d); c.pose({spin: d, off: [0, [0.15 + 0.1 * Math.sin(t * 9), -0.08, 0.5], 0.6], ride: 0.05, roll: 0.05}); scrape(t, u < 1.2);
    st.move(view(34, 9, 11, [0.9, 0.6, 0.6]), view(28, 8, 10, [0.9, 0.6, 0.6]), prog(t, a, 1.6)); end(trk); label('WHEEL TETHERS', a + 0.3, t, 400, c.teth[0], [0, 0, 0], 92);
  });
  fx(L(6, 'those'), 'gravel', 0.6); fx(L(6, 'tethers'), 'tick', 0.6);

  /* ---------- 7 halo ---------- */
  const tDown = L(7, 'upside');
  const flipPose = (t, a, n) => { const k = ease(t, a + 0.25, tDown - a - 0.25), d = 2000 + (t - a) * 14; ride(d, {roll: PI * k, y: 1.3 * k + 1.6 * Math.sin(PI * k)}); c.pose({spin: d}); return k; };
  shot('flip', L(7) - 0.05, (t, a) => {
    c.parts(6); const k = flipPose(t, a); scrape(t, k >= 1);
    st.move(view(62, 6, 18, [0, 1.4, 0]), view(54, 5, 16.5, [0, 1.2, 0]), prog(t, a, 2.3)); end(trk); badge('UPSIDE DOWN?!', 540, 360, 110, tDown, t, {color: '#ff6b6b', rot: 0.04});
  });
  fx(L(7) + 0.3, 'whoosh', 0.7); fx(tDown + 0.1, 'crash', 0.9); fx(tDown - 0.3, 'scream', 0.4);
  const tHoop = L(7, 'hoop');
  shot('hoop', L(7, 'so') - 0.05, (t, a) => {
    c.parts(7); put(rose, 0, 0, 0, 0); c.pose(); c.halo.visible = t > tHoop - 0.3; c.halo.position.y = 1.16 + 3 * drop(t, tHoop - 0.3, 0.32);
    st.move(view(36, 18, 9.5, [0.5, 1.0, 0]), view(26, 15, 8.2, [0.5, 1.0, 0]), prog(t, a, 3.2)); end(rose); badge('TITANIUM HOOP', 540, 340, 100, tHoop - 0.5, t, {color: YEL}); badge('OVER YOUR HEAD', 540, 1180, 80, L(7, 'over'), t);
  });
  fx(tHoop - 0.1, 'clang', 0.9); fx(tHoop + 0.2, 'ratchet', 0.5);
  const tTons = L(7, 'twelve');
  shot('twelve', L(7, "it's") - 0.05, (t, a) => {
    c.parts(7); put(gold, 0, 0, 0, 0); c.pose({ride: 0.03 * ease(t, a + 0.75, 0.2)}); into(wt, gold); wt.position.set(0.55, 1.22 + 6 * (1 - ease(t, a + 0.1, 0.7)) - 0.03 * ease(t, a + 0.75, 0.2), 0);
    st.move(view(38, 8, 15.5, [0.4, 1.6, 0]), view(30, 7, 14.5, [0.4, 1.6, 0]), prog(t, a, 2.7)); end(gold);
    const q = st.px(wt, [0, 0.85, 1.0]); badge('12 TONS', q[0], q[1], 110, tTons - 0.1, t, {color: YEL}); mark(true, 860, 620, 80, t, L(7, 'tons') + 0.2); badge('TESTED', 540, 300, 100, L(7, 'tested'), t);
  });
  fx(L(7, "it's") + 0.75, 'thud', 1.0); fx(L(7, "it's") + 0.8, 'creak', 0.6); fx(L(7, 'tons') + 0.2, 'ding', 0.6);
  shot('halo', L(7, "that's") - 0.05, (t, a) => {
    c.parts(7); put(rose, 0, 0, 0, 0); c.pose(); st.move(view(60, 12, 8.4, [0.5, 1.0, 0]), view(70, 10, 7.6, [0.5, 1.0, 0]), prog(t, a, 1.4)); end(rose); label('HALO', a + 0.3, t, 400, c.halo, [0.1, 0.05, 0.3], 120);
  });
  fx(L(7, 'halo'), 'tick', 0.6);

  /* ---------- 8 head and neck restraint ---------- */
  const crash = (t, a, tStop, held) => { const u = t - tStop, d = 2300 + (u < 0 ? (t - a) * 20 : (tStop - a) * 20); ride(d); wall.visible = true; wall.position.set(3.1 + Math.max(0, -u) * 20, 0, 0); const wob = u > 0 ? Math.exp(-u * 3) * Math.cos(u * 9) : 0; c.pose({spin: d, head: u > 0 ? (held ? 0.1 : 0.95) * wob : 0, pitch: u > 0 ? -0.05 * wob : 0, ride: 0.05}); splash(dust, t, tStop, [2.8, 0.3, 0], 1.3); };
  const tStop = L(8, 'stops') + 0.15;
  shot('headmoves', L(8) - 0.05, (t, a) => {
    c.parts(7); crash(t, a, tStop, false); st.move(view(82, 6, 9, [0.6, 1.0, 0]), view(78, 5, 8.2, [0.7, 1.0, 0]), prog(t, a, 3)); end(trk);
    badge('STOP!', 540, 330, 130, tStop, t, {color: '#ff6b6b'}); badge('HEAD KEEPS MOVING', 540, 460, 84, L(8, 'head'), t); const q = st.px(c.head, [0.5, 0.2, 0]); arr2([q[0] - 40, q[1] - 90], [q[0] + 150, q[1] - 90], REDC, prog(t, L(8, 'keeps'), 0.25), 26);
  });
  fx(tStop, 'crash', 1.0); fx(tStop + 0.1, 'bonk', 0.7); fx(L(8), 'rev', 0.5);
  const tCol = L(8, 'collar');
  shot('collar', L(8, 'so') - 0.05, (t, a) => {
    c.parts(8); put(teal, 0, 0, 0, 0); c.pose(); c.hans.visible = t > tCol - 0.3; c.hans.position.y = 0.3 + 2.5 * drop(t, tCol - 0.3, 0.3);
    st.move(view(118, 20, 6.4, [0.3, 1.0, 0], 30), view(128, 17, 5.6, [0.3, 1.0, 0]), prog(t, a, 2.8)); end(teal); badge('HELMET', 540, 300, 90, L(8, 'helmet'), t); badge('STRAPPED TO A COLLAR', 540, 420, 80, L(8, 'strapped'), t, {color: YEL});
  });
  fx(tCol - 0.1, 'clunk', 0.8); fx(L(8, 'strapped'), 'zip', 0.6); fx(tCol + 0.25, 'clack', 0.6);
  const tStop2 = L(8, 'head', 2) + 0.1;
  shot('restraint', L(8, "that's") - 0.05, (t, a) => {
    c.parts(8); crash(t, a, tStop2, true); st.move(view(82, 6, 9, [0.6, 1.0, 0]), view(88, 5, 8.2, [0.6, 1.0, 0]), prog(t, a, 2)); end(trk); label('HEAD AND NECK RESTRAINT', a + 0.25, t, 380, c.hans, [-0.2, 0.1, 0.2], 66); const q = st.px(c.head, [0, 0.5, 0]); mark(true, q[0] + 170, q[1] - 60, 70, t, tStop2 + 0.25);
  });
  fx(tStop2, 'crash', 0.9); fx(tStop2 + 0.25, 'ding', 0.6);

  /* ---------- 9 recap + loop ---------- */
  shot('recapW', L(9) - 0.05, (t, a) => {
    c.parts(8); const d = 2600 + (t - a) * 30; ride(d); c.pose({spin: d, ride: 0.06}); puff(dust, t, [-2.7, 0.2, 0], true, [-3, 0.5, 0], 2.4, 0.7);
    st.move(view(140, 10, 14, [-0.6, 0.9, 0]), view(132, 9, 13, [-0.6, 0.9, 0]), prog(t, a, 1.6)); end(trk); badge('WINGS', 540, 330, 120, a + 0.05, t); badge('UPSIDE DOWN', 540, 460, 100, L(9, 'upside'), t, {color: YEL});
  });
  fx(L(9), 'rev', 0.6); fx(L(9), 'pop', 0.5);
  shot('recapT', L(9, 'tires') - 0.05, (t, a) => {
    c.parts(8); const d = 2700 + (t - a) * 30; ride(d); c.pose({spin: d, ride: 0.06});
    st.move(view(100, 5, 8.5, [-1.3, 0.6, 0.4]), view(94, 4, 8, [-1.3, 0.6, 0.4]), prog(t, a, 1.3)); end(trk); badge('TIRES', 540, 330, 120, a + 0.05, t); badge('NO GROOVES', 540, 460, 100, L(9, 'no'), t, {color: YEL});
  });
  fx(L(9, 'tires'), 'pop', 0.5);
  shot('recapP', L(9, 'a') - 0.05, (t, a) => {
    c.parts(8); under(t, a - 1); c.pose(); st.move({p: [0.5, 2.6, 15], q: [0, 2.4, 0], fov: 30}, {p: [0.5, 2.6, 14], q: [0, 2.4, 0]}, prog(t, a, 1.2)); end(navy); badge('A PLANK', 540, 330, 130, a + 0.05, t, {color: YEL}); badge('UNDERNEATH', 540, 460, 90, L(9, 'underneath'), t);
  });
  fx(L(9, 'a'), 'pop', 0.5);
  const tLoop = L(9, 'and') - 0.05;
  shot('loop', tLoop, (t) => { hookPose(0); c.eng.visible = true; st.move(view(60, 24, 21, [0, 0.9, 0]), hookCam[0], smooth(prog(t, tLoop, duration - tLoop))); end(gar); });
  fx(tLoop, 'whoosh', 0.5);

  const out = film.done(), riding = new Set(['go', 'lift', 'notlike', 'pushes', 'downforce', 'slicks', 'slow', 'lower', 'reallylow', 'stopthem', 'wheeloff', 'recapW', 'recapT']);
  out.shots.forEach((q, i) => { if (riding.has(q.name)) hum.push({name: 'carrun', a: q.at, b: out.shots[i + 1]?.at ?? duration, gain: 0.7}); });
  return out;
};
