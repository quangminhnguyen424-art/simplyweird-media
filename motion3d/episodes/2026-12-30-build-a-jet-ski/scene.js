// "If you build a jet ski, don't forget it needs gas to turn": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, rnd, mesh, box, ball, cyl, toon} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeSki, rotor, setBar} from './jetski.js';
import {lake, dock, buoy, pad, pumpCut, rock, stick, hose, engineCut, swimmer, tyre, chip} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, ctx = st.c, GRN = '#35c26b', REDC = '#ff4b4b', YEL = '#FFD23F', SKY = ['#58b7f5', '#c9ecff'];
  /* ---------- sets ---------- */
  const lakeS = st.scene(...SKY, {area: 12}), LK = lake(lakeS).userData;
  const plain = (a, b, padCol, o = {}) => { const sc = st.scene(a, b, {area: 9, ...o}); if (padCol !== null) pad(sc, padCol); return sc; };
  const purple = plain('#7a5fd6', '#4c3a9c', null), teal = plain('#2aa7a0', '#176f78', null), lawn = plain('#9fe07a', '#58b356', 0x5fbf4f), navy = plain('#3a4fa8', '#232e70', 0x1c2560);
  const rose = plain('#e06c7c', '#a83a55', null), dteal = plain('#2f8f9e', '#1d5f70', 0x17505f), violet = plain('#9a7be6', '#5f48b0', null);

  const s = makeSki(lakeS);
  const ex = [], keep = (o) => { ex.push(o); o.visible = false; return o; };
  const put = (scene, x, y, z, ry = 0, sc = 1, roll = 0) => { if (s.root.parent !== scene) scene.add(s.root); s.root.position.set(x, y, z); s.root.rotation.set(roll, ry, 0); s.root.scale.setScalar(sc); st.sunAt(scene, x, 0, z); };
  const into = (o, scene) => { if (o.parent !== scene) scene.add(o); o.visible = true; return o; };
  const dk = keep(dock(lakeS, [8, 0, 0], 5)), by = keep(buoy(lakeS, [0, 0, 0], 0xe2574c));
  const pc = keep(pumpCut(purple)), PC = pc.userData, ec = keep(engineCut(rose)), EC = ec.userData, hs = keep(hose(lawn)), HS = hs.userData;
  const oldProp = keep(rotor(purple, 0.9, 3, 0xffc53a)), junk = [0, 1, 2].map((i) => keep(i === 1 ? stick(teal, 1.4) : rock(teal, 1.25)));
  const sw = keep(swimmer(lakeS)), SW = sw.userData, ty = keep(tyre(lakeS, [0, 0, 0])), cp = keep(chip(navy, [0, 0, 0]));
  const cord2 = keep(mesh(box(1, 0.045, 0.045, 0.015), 0xe2574c, {parent: lakeS, line: 0})), key2 = keep(mesh(cyl(0.06, 0.06, 0.12, 12), 0xe2574c, {parent: lakeS, line: 3}));
  const film = makeFilm(st, words, {z0: 1, reset: () => { ex.forEach((o) => (o.visible = false)); s.root.visible = true; s.out.position.y = 0; s.prop.scale.setScalar(1); s.sticker.scale.setScalar(1); PC.shell.position.y = 0; PC.imp.scale.setScalar(1); PC.bars.visible = true; PC.bars.position.set(3.07, -2.0, 0); EC.pipe.visible = false; ec.rotation.z = 0; ec.position.set(0, 0, 0); pc.position.set(0, 0, 0); }});
  const {O, L, duration, shot, fx, hum, label, badge} = film;
  const end = (sc) => { st.draw(sc); st.vignette(); };

  /* ---------- helpers ---------- */
  const puffMat = (c) => new THREE.MeshToonMaterial({color: c, transparent: true, opacity: 0.7, depthWrite: false, gradientMap: toon(1).gradientMap});
  const pool = (scene, n = 10, c = 0xffffff) => [...Array(n)].map(() => keep(mesh(ball(0.26, 12, 8), c, {parent: scene, mat: puffMat(c), line: 0, shadow: false})));
  const spray = pool(lakeS, 12), sprayB = pool(lakeS, 10), sprayC = pool(lakeS, 10), steam = pool(rose, 8), sparks = pool(teal, 8, 0xffd23f);
  /** puffs streaming from a world point; dir = drift per unit of age */
  const puff = (list, t, p, on, dir = [-2.6, 0.5, 0], rate = 2.4, size = 1) => list.forEach((m, i) => { const u = (t * rate + i / list.length) % 1; m.visible = on; m.position.set(p[0] + dir[0] * u + (rnd(i) - 0.5) * 0.3, Math.max(0.05, p[1] + dir[1] * u * (1.6 - u)), p[2] + dir[2] * u + (rnd(i + 4) - 0.5) * 0.5); m.scale.setScalar((0.4 + u * 1.0) * size); m.material.opacity = 0.8 * (1 - u); });
  /** one burst of droplets, starting at t0 */
  const splash = (list, t, t0, p, size = 1) => list.forEach((m, i) => { const u = (t - t0) * 1.5; m.visible = u > 0 && u < 1; const a = (i / list.length) * 2 * PI; m.position.set(p[0] + Math.cos(a) * u * 1.3 * size, p[1] + 3.2 * u * (1 - u) * size + 0.05, p[2] + Math.sin(a) * u * 1.3 * size); m.scale.setScalar(size * (0.5 + u * 0.8)); m.material.opacity = 0.85 * (1 - u); });
  const V = new THREE.Vector3(), wp = (obj, off = [0, 0, 0]) => { V.set(...off); obj.localToWorld(V); return [V.x, V.y, V.z]; };
  const P3 = (x, y, z = 0) => st.px(new THREE.Vector3(x, y, z));
  /** foam behind the craft, pointing away from its heading */
  const wake = (t, on = true, size = 1) => { s.root.updateMatrixWorld(true); const p = wp(s.noz, [-0.5, 0, 0]), ry = s.root.rotation.y; puff(spray, t, [p[0], 0.1, p[2]], on, [-3 * Math.cos(ry), 0.5, 3 * Math.sin(ry)], 2.4, size); };
  const ride = (d, o = {}) => { put(lakeS, o.x || 0, o.y ?? 0.1, o.z || 0, o.ry || 0, 1, o.roll || 0); LK.scroll(d); };
  const arr2 = (a, b, col, q = 1, w = 26) => { q = clamp(q); if (q < 0.02) return; const c = ctx, ex2 = lerp(a[0], b[0], q), ey = lerp(a[1], b[1], q), dx = ex2 - a[0], dy = ey - a[1], l = Math.hypot(dx, dy) || 1, ux = dx / l, uy = dy / l, nx = -uy, ny = ux, h = Math.min(l * 0.6, w * 2.4), hw = w * 1.5, bx = ex2 - ux * h, bY = ey - uy * h;
    c.save(); c.lineJoin = 'round'; c.beginPath(); c.moveTo(a[0] + nx * w / 2, a[1] + ny * w / 2); c.lineTo(bx + nx * w / 2, bY + ny * w / 2); c.lineTo(bx + nx * hw, bY + ny * hw); c.lineTo(ex2, ey); c.lineTo(bx - nx * hw, bY - ny * hw); c.lineTo(bx - nx * w / 2, bY - ny * w / 2); c.lineTo(a[0] - nx * w / 2, a[1] - ny * w / 2); c.closePath(); c.strokeStyle = '#1b1830'; c.lineWidth = 14; c.stroke(); c.fillStyle = col; c.fill(); c.restore(); };
  /** curved arrow around (x, y) from angle a0 to a1 */
  const arc2 = (x, y, r, a0, a1, col, q) => { q = clamp(q); if (q < 0.02) return; const c = ctx, a = lerp(a0, a1, q), dir = a1 > a0 ? 1 : -1; c.save(); c.lineCap = 'round'; for (const [w, cl] of [[44, '#1b1830'], [26, col]]) { c.strokeStyle = cl; c.lineWidth = w; c.beginPath(); c.arc(x, y, r, a0, a, dir < 0); c.stroke(); }
    const hx = x + r * Math.cos(a), hy = y + r * Math.sin(a), tx = -Math.sin(a) * dir, tY = Math.cos(a) * dir; c.beginPath(); c.moveTo(hx + tx * 70, hy + tY * 70); c.lineTo(hx + Math.cos(a) * 48, hy + Math.sin(a) * 48); c.lineTo(hx - Math.cos(a) * 48, hy - Math.sin(a) * 48); c.closePath(); c.fillStyle = col; c.strokeStyle = '#1b1830'; c.lineWidth = 14; c.lineJoin = 'round'; c.stroke(); c.fill(); c.restore(); };
  const pop = (t, a) => clamp(spring(t, a, 2.4, 8), 0, 1.25);
  const mark = (ok, x, y, r, t, a) => O.mark(ok, x, y, r, pop(t, a));
  const pill = (str, x, y, size, t, a, o = {}) => O.pill(str, x, y, size, {scale: pop(t, a), ...o});
  const burst = (x, y, r, q, col = YEL) => { if (q < 0.02) return; const c = ctx; c.save(); c.translate(x, y); c.scale(q, q); c.beginPath(); for (let i = 0; i < 16; i++) { const a = i * PI / 8, rr = i % 2 ? r * 0.5 : r; c.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } c.closePath(); c.lineJoin = 'round'; c.strokeStyle = '#1b1830'; c.lineWidth = 12; c.stroke(); c.fillStyle = col; c.fill(); c.restore(); };
  const strike = (str, y, size, t, a) => { const q = pop(t, a); if (q < 0.02) return; O.text(str, 540, y, size, {scale: q}); ctx.font = `800 ${size}px Baloo`; const w = ctx.measureText(str).width * q / 2 + 20, e = prog(t, a + 0.15, 0.2); ctx.save(); ctx.lineCap = 'round'; for (const [lw, col] of [[18, '#1b1830'], [9, REDC]]) { ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.moveTo(540 - w, y + 16); ctx.lineTo(540 - w + 2 * w * e, y - 16); ctx.stroke(); } ctx.restore(); };
  /** camera straight down, +x (forward) is up the screen, +z (right) is right */
  const top = (cx, cz, h = 18) => st.look([cx, h, cz], [cx, 0, cz], 30, PI / 2);
  const swim = (x, z, t, ry = 0, wave = 1) => { sw.visible = true; sw.position.set(x, -0.22 + 0.06 * Math.sin(t * 5), z); sw.rotation.y = ry; SW.arms.forEach((m, i) => (m.rotation.x = (i ? -1 : 1) * (0.35 + wave * 0.45 * (0.5 + 0.5 * Math.sin(t * 11 + i * 2))))); };

  /* ---------- 0 hook ---------- */
  const tEng = L(0, 'engine'), tProp = L(0, 'propeller'), tAnd = L(0, 'and', 2), hookCam = [{p: [5, 4.4, 13], q: [-0.4, 1.3, 0], fov: 34}, {p: [3.6, 3.2, 11.8], q: [-0.3, 1.2, 0]}];
  const hookPose = (t) => {
    s.parts(0); put(lakeS, 0, 0, 0); LK.scroll(0); dk.visible = true; dk.position.set(-0.4, 0, -2.4); dk.rotation.y = PI / 2;
    s.pose({bob: t, spin: t > tProp ? (t - tProp) * 16 : 0}); s.rd.visible = t > tAnd - 0.12; s.rd.position.y = 2.6 * drop(t, tAnd - 0.12, 0.32);
    s.out.position.y = 3.4 * drop(t, tEng - 0.12, 0.36); s.prop.scale.setScalar(Math.max(0.001, clamp(spring(t, tProp, 2.6, 8), 0, 1.2)));
  };
  shot('hook', 0, (t) => {
    hookPose(t); st.move(...hookCam, smooth(prog(t, 0, tAnd + 0.4))); end(lakeS);
    O.text('IF YOU BUILD A', 540, 250, 78); O.text('JET SKI', 540, 376, 160, {color: YEL, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget it needs gas to turn", 540, 500, 56, 0.9, t);
  });
  fx(tEng + 0.22, 'clunk', 0.9); fx(tProp, 'pop', 0.6); fx(tProp + 0.2, 'whirl', 0.5); fx(tAnd + 0.18, 'thump', 0.6);
  shot('go', tAnd + 0.32, (t, a) => {
    s.parts(0); const u = t - a, d = u * 6 + 5 * u * u; ride(d, {x: -1.2 + u * 1.3}); s.pose({bob: t * 3, spin: t * 30, pitch: 0.07}); wake(t);
    st.move({p: [4.5, 2.8, 13.5], q: [0, 0.9, 0], fov: 34}, {p: [2.5, 2.4, 13], q: [0.6, 0.9, 0]}, prog(t, a, 1.3)); end(lakeS); badge('VROOM!', 540, 390, 140, a + 0.12, t, {rot: -0.05});
  });
  fx(tAnd + 0.3, 'rev', 0.7); fx(tAnd + 0.45, 'splash', 0.5);

  /* ---------- 1 open propeller, then the jet pump ---------- */
  const tOff = L(1, 'off') + 0.1;
  shot('fall', L(1) - 0.05, (t, a) => {
    s.parts(0); ride(60 + (t - a) * 1.2, {y: 0}); const f = t > tOff; s.pose({bob: t, spin: t * 26}); s.rd.visible = !f;
    if (!f) { const k = ease(t, a + 0.05, tOff - a - 0.05); s.rd.rotation.z = k * 1.2; s.rd.position.set(-k * 0.9, k * 0.3, 0); } else swim(-3.25, 0.2, t, 0, 1);
    splash(sprayB, t, tOff, [-3.2, 0, 0.2], 1.1);
    st.move({p: [-8, 2.8, 7], q: [-2.1, 0.4, 0], fov: 30}, {p: [-7, 1.9, 5.6], q: [-2.4, 0.1, 0]}, prog(t, a, 3.2)); end(lakeS);
    badge('SPINNING BLADE', 540, 350, 100, L(1, 'spinning'), t, {color: '#ff6b6b'}); const q = st.px(s.prop); mark(false, q[0], q[1], 95, t, L(1, 'legs') - 0.1);
  });
  fx(tOff, 'splash', 0.9); fx(tOff - 0.25, 'scream', 0.5); fx(L(1, 'spinning'), 'whirl', 0.6); fx(L(1, 'legs'), 'buzz', 0.6);
  const tImp = L(1, 'impeller'), tIn = L(1, 'inside');
  shot('swap', L(1, 'so') - 0.05, (t, a) => {
    s.root.visible = false; into(pc, purple); PC.bars.visible = false; PC.flow(t, 1, false); PC.imp.rotation.x = t * 9; PC.imp.scale.setScalar(Math.max(0.001, pop(t, tImp)));
    oldProp.visible = t < tImp + 0.12; oldProp.position.set(0.2, 0, 0); oldProp.rotation.x = t * 9; oldProp.scale.setScalar(Math.max(0.001, 1 - ease(t, tImp - 0.1, 0.22)));
    PC.shell.position.y = 6 * drop(t, tIn - 0.12, 0.34); PC.shell.visible = t > tIn - 0.12;
    st.move({p: [0.3, 0.2, 17], q: [0.3, 0, 0], fov: 30}, {p: [0.8, -0.3, 30], q: [0.8, -0.5, 0]}, ease(t, tIn - 0.3, 0.8)); end(purple);
    if (t < tImp) strike('PROPELLER', 420, 110, t, L(1, 'propeller', 1) - 0.1); else label('IMPELLER', tImp + 0.1, t, 430, PC.imp, [0, 0.5, 0.2], 84);
    badge('INSIDE A PUMP', 540, 1130, 84, tIn + 0.25, t, {color: YEL});
  });
  fx(L(1, 'swap'), 'whoosh', 0.5); fx(tImp + 0.05, 'pop', 0.7); fx(tIn + 0.2, 'clang', 0.8);
  const tPull = L(1, 'pulls'), tShoot = L(1, 'shoots');
  shot('flow', tPull - 0.1, (t, a) => {
    s.root.visible = false; into(pc, purple); PC.bars.visible = false; PC.imp.rotation.x = t * 16; PC.flow(t, 1.5, true);
    st.move({p: [1.2, -0.6, 28], q: [1.2, -0.9, 0], fov: 30}, {p: [-0.3, -0.4, 30], q: [-0.3, -0.7, 0]}, ease(t, tShoot - 0.3, 1)); end(purple);
    arr2(P3(4.6, -4.4, 0.9), P3(3.9, -2.5, 0.9), GRN, prog(t, a + 0.25, 0.3), 30); badge('WATER IN', 760, 1330, 70, a + 0.3, t);
    arr2(P3(-2.2, 1.7, 0.9), P3(-4.2, 1.7, 0.9), GRN, prog(t, tShoot, 0.3), 30); badge('OUT THE BACK', 330, 560, 70, tShoot + 0.1, t);
  });
  fx(tPull, 'suck', 0.7); fx(tShoot, 'hiss', 0.6); fx(tPull + 0.1, 'whirl', 0.5);
  shot('jetpump', L(1, "that's") - 0.05, (t, a) => {
    s.parts(1); const d = 100 + (t - a) * 13; ride(d); s.pose({bob: t * 3, thrust: 1.7 + 0.15 * Math.sin(t * 30), pitch: 0.05}); wake(t, true, 0.8);
    st.move({p: [-7.5, 2.6, 6.5], q: [-1.4, 0.5, 0], fov: 30}, {p: [-6.6, 2.0, 5.6], q: [-1.6, 0.4, 0]}, prog(t, a, 1.6)); end(lakeS); label('JET PUMP', a + 0.3, t, 420, s.pump, [0, 0.1, 0.2], 96);
  });
  fx(L(1, "that's"), 'rev', 0.6);

  /* ---------- 2 intake grate ---------- */
  const tSuck = L(2, 'suck'), tJam = L(2, 'sticks') + 0.25, tBars = L(2, 'bars'), tKeep = L(2, 'they');
  const junkAt = (i, u) => { const A = [3.7 + i * 0.45, -3.3 - i * 0.3], B1 = [2.7, -1.2], C = [0.55 + i * 0.12, 0.05 * (i - 1)]; const k = clamp(u) * 2; return k < 1 ? [lerp(A[0], B1[0], k), lerp(A[1], B1[1], k)] : [lerp(B1[0], C[0], k - 1), lerp(B1[1], C[1], k - 1)]; };
  shot('suck', L(2) - 0.05, (t, a) => {
    s.root.visible = false; into(pc, teal); PC.bars.visible = false; const jam = t > tJam, u0 = jam ? tJam : t; PC.imp.rotation.x = u0 * 16 + (jam ? 0.08 * Math.sin(t * 60) : 0); PC.flow(u0, 1.5, true);
    junk.forEach((m, i) => { const u = prog(t, tSuck + i * 0.22, tJam - tSuck - 0.44 + 0.0001); const [x, y] = junkAt(i, u); m.visible = true; m.position.set(x, y, 0.3); m.rotation.set(t * 3 + i, t * 2, i + (jam ? 0 : t * 4)); });
    if (jam) pc.position.x = 0.04 * Math.sin(t * 70) * Math.exp(-(t - tJam) * 3);
    splash(sparks, t, tJam, [0.5, -0.2, 0.9], 0.8);
    st.move({p: [1.4, -1.0, 29], q: [1.4, -1.2, 0], fov: 30}, {p: [1.0, -0.6, 24], q: [1.0, -0.8, 0]}, prog(t, a, 2.2)); end(teal);
    const q = P3(0.4, 0, 0.6); burst(q[0], q[1], 150, jam ? Math.max(0, 1 - (t - tJam) * 3) : 0); mark(false, q[0], q[1] - 20, 110, t, tJam + 0.12); badge('CRUNCH!', 540, 420, 130, tJam, t, {color: '#ff6b6b', rot: -0.05});
  });
  fx(tSuck, 'suck', 0.6); fx(tJam, 'crash', 0.8); fx(tJam + 0.15, 'buzz', 0.6);
  shot('bars', L(2, 'so') - 0.05, (t, a) => {
    s.root.visible = false; into(pc, teal); PC.imp.rotation.x = t * 3; PC.flow(t, 0.6, true); PC.bars.position.set(3.07, -2.0 - 4 * drop(t, tBars - 0.15, 0.3), 0);
    st.move({p: [3.6, -3.4, 17], q: [2.6, -1.6, 0], fov: 30}, {p: [3.6, -3.6, 14.5], q: [2.8, -1.7, 0]}, prog(t, a, 2)); end(teal);
    badge('BARS', 540, 430, 130, tBars + 0.1, t, {color: YEL}); badge('ACROSS THE HOLE', 540, 560, 70, L(2, 'across'), t);
  });
  fx(tBars + 0.15, 'clang', 0.8); fx(tBars + 0.3, 'ratchet', 0.6);
  shot('keepout', tKeep - 0.05, (t, a) => {
    s.root.visible = false; into(pc, teal); PC.imp.rotation.x = t * 16; PC.flow(t, 1.5, true); PC.bars.position.set(3.07, -2.0, 0);
    junk.forEach((m, i) => { const u = (t - a - 0.1 - i * 0.2) * 1.5, k = clamp(u), b = Math.max(0, u - 1); m.visible = true; m.position.set(lerp(4.8 + i * 0.4, 2.55 + i * 0.5, k) + b * 0.9, lerp(-5.2, -2.4, k) - b * 1.8, 0.3); m.rotation.set(t * 3 + i, t * 2, i + t * 3); });
    st.move({p: [3.4, -3.6, 16], q: [2.7, -1.8, 0], fov: 30}, {p: [3.2, -3.4, 19], q: [2.4, -1.6, 0]}, prog(t, a, 1.4)); end(teal);
    const q = P3(3.0, -0.9, 0.8); mark(true, q[0], q[1], 90, t, L(2, 'out') - 0.1); badge('BIG STUFF: OUT', 540, 430, 90, L(2, 'big'), t, {color: '#7dffb0'});
  });
  for (let i = 0; i < 3; i++) fx(tKeep + 0.75 + i * 0.14, 'clack', 0.6); fx(L(2, 'out'), 'ding', 0.6);
  shot('grate', L(2, "that's") - 0.05, (t, a) => {
    s.parts(2); put(dteal, 0.5, 1.5, 0, 0.25 + 0.2 * prog(t, a, 1.6), 1.5, -2.0); s.pose(); s.rd.visible = false;
    st.move({p: [-0.4, 2.4, 10], q: [-0.3, 1.5, 0], fov: 30}, {p: [-0.4, 2.2, 8.8], q: [-0.3, 1.5, 0]}, prog(t, a, 1.6)); end(dteal); label('INTAKE GRATE', a + 0.25, t, 400, s.grate, [0, 0, 0], 92);
  });
  fx(L(2, "that's"), 'whoosh', 0.5); fx(L(2, 'intake'), 'tick', 0.6);

  /* ---------- 3 steering nozzle ---------- */
  shot('norudder', L(3) - 0.05, (t, a) => {
    s.parts(2); const d = 200 + (t - a) * 10; ride(d); s.pose({bob: t * 3, thrust: 1.5, pitch: 0.04}); wake(t);
    st.move({p: [-8.5, 4.2, 3.2], q: [0, 0.4, 0], fov: 30}, {p: [-7.5, 3.6, 2.8], q: [0, 0.4, 0]}, prog(t, a, 1.4)); end(lakeS); strike('RUDDER', 400, 130, t, L(3, 'no') - 0.1);
  });
  fx(L(3, 'rudder'), 'slash', 0.6);
  shot('question', L(3, 'so') - 0.05, (t, a) => {
    s.parts(2); const d = 230 + (t - a) * 6; ride(d); by.visible = true; by.position.set(7 - (t - a) * 2.4, 0, 0.2); s.pose({bob: t * 3, thrust: 1.0}); s.head.rotation.z = 0.25 * Math.sin((t - a) * 5); wake(t, true, 0.7);
    st.move({p: [7.5, 2.6, 6.5], q: [0.2, 1.1, 0], fov: 30}, {p: [6.6, 2.4, 5.6], q: [0.2, 1.1, 0]}, prog(t, a, 1.6)); end(lakeS); const q = st.px(s.head, [0, 0.75, 0]); badge('?', q[0], q[1], 230, L(3, 'how'), t, {color: YEL});
  });
  fx(L(3, 'how'), 'huh', 0.6);
  shot('aim', L(3, 'you', 2) - 0.05, (t, a) => {
    s.parts(2); const d = 260 + (t - a) * 10; ride(d); s.pose({bob: t * 3, thrust: 1.6 + 0.1 * Math.sin(t * 30), steer: 0.25 * Math.sin((t - a) * 4)}); wake(t, true, 0.6);
    st.move({p: [-5.4, 3.2, 3.0], q: [-2.2, 0.1, 0], fov: 28}, {p: [-5.0, 2.8, 2.6], q: [-2.2, 0.1, 0]}, prog(t, a, 1.3)); end(lakeS); badge('AIM THE JET', 540, 380, 110, L(3, 'aim'), t, {color: YEL});
  });
  fx(L(3, 'aim'), 'hiss', 0.6);
  const tBars3 = L(3, 'handlebars'), turnPath = (u, w, v = 4) => { const psi = w * Math.max(0, u), R = v / w; return psi > 0 ? [R * Math.sin(psi), R * (1 - Math.cos(psi)), psi] : [v * u, 0, 0]; };
  shot('swing', L(3, 'turn') - 0.05, (t, a) => {
    s.parts(2); const k = ease(t, tBars3, 0.4), u = t - tBars3 - 0.2, [x, z, psi] = turnPath(u, 0.55, 3.2); put(lakeS, -2.2 + x + Math.min(0, u) * 0, 0.1, -0.6 + z, -psi); LK.scroll(300);
    s.pose({bob: t * 3, thrust: 1.5, steer: k}); wake(t, true, 0.7); top(0.2, 0.4, 16); end(lakeS);
    s.root.updateMatrixWorld(true); const n = st.px(s.noz, [-0.2, 0, 0]), n2 = st.px(s.noz, [-2.2, 0, 0]), b = st.px(s.bars, [1.6, 0, 0]), b2 = st.px(s.bars, [2.2, 0, 1.5]);
    arr2(n, n2, '#ffffff', prog(t, L(3, 'nozzle'), 0.25), 26); arr2(b, b2, GRN, prog(t, L(3, 'swings') + 0.1, 0.25), 30); badge('TURN RIGHT', 540, 330, 100, tBars3, t); pill('JET', n2[0] - 90, n2[1] + 40, 56, t, L(3, 'nozzle') + 0.1, {bg: '#fff'});
  });
  fx(tBars3, 'creak', 0.6); fx(L(3, 'swings'), 'whoosh', 0.6);
  shot('nozzle', L(3, "that's") - 0.05, (t, a) => {
    s.parts(2); const d = 330 + (t - a) * 9; ride(d); s.pose({bob: t * 3, thrust: 1.4, steer: Math.sin((t - a) * 4.2)}); wake(t, true, 0.6);
    st.move({p: [-6.2, 3.4, 1.4], q: [-1.6, 0.2, 0], fov: 28}, {p: [-5.6, 3.0, 1.2], q: [-1.6, 0.2, 0]}, prog(t, a, 1.4)); end(lakeS); label('STEERING NOZZLE', a + 0.3, t, 400, s.noz, [-0.15, 0.12, 0], 84);
  });
  fx(L(3, 'steering'), 'tick', 0.6);
  shot('hose', L(3, 'like') - 0.05, (t, a) => {
    s.root.visible = false; hs.visible = true; const on = t > a + 0.35, ang = on ? 0.62 * Math.sin((t - a - 0.35) * 7.5) : 0.2; HS.set(ang, on);
    top(0.8, 0.1, 15 - 1.2 * prog(t, a, 2.2)); end(lawn);
    badge('GARDEN HOSE', 540, 230, 96, a + 0.15, t); badge('KICKS BACK', 540, 350, 96, L(3, 'kicks'), t, {color: YEL});
  });
  fx(L(3, 'like') + 0.3, 'hiss', 0.7); fx(L(3, 'kicks'), 'boing', 0.6); fx(L(3, 'kicks') + 0.4, 'boing', 0.4);

  /* ---------- 4 no gas, no steering ---------- */
  const T1 = L(4, 'let'), tHit = T1 + 2.57, dockX = (t) => { if (t < T1) return -2.2 - 4.5 * (T1 - t); const u = Math.min(t, tHit) - T1; return -2.2 + 4.5 * u - 0.6 * u * u - (t > tHit ? 0.35 * (1 - Math.exp(-(t - tHit) * 5)) : 0); };
  const atDock = (t, steer, thrust) => { const k = clamp((t - T1) / 2.57); put(lakeS, dockX(t), 0.08, 0.3 * k * k, -0.12 * k); LK.scroll(400); dk.visible = true; dk.position.set(8, 0, 0); dk.rotation.y = 0; s.pose({bob: t * 3, steer, thrust, pitch: t > tHit ? -0.1 * Math.exp(-(t - tHit) * 4) : 0.03}); };
  shot('dock', L(4) - 0.05, (t, a) => {
    s.parts(2); atDock(t, 0, 1.6); wake(t); const x = dockX(t);
    st.move({p: [x - 7.5, 3.4, 2.4], q: [x + 3, 0.6, 0], fov: 32}, {p: [x - 6.5, 3.0, 2.0], q: [x + 3, 0.6, 0]}, prog(t, a, 2)); end(lakeS); badge('DOCK!', 540, 380, 150, L(4, 'dock'), t, {color: '#ff6b6b', rot: -0.04});
  });
  fx(L(4, 'dock'), 'beep', 0.6); fx(L(4, 'dock') + 0.25, 'beep', 0.6);
  const tGas = L(4, 'gas'), tTurn4 = L(4, 'turn');
  shot('letgo', L(4, 'so') - 0.05, (t, a) => {
    s.parts(2); const th = 1.6 * (1 - ease(t, T1 + 0.15, 0.5)); atDock(t, ease(t, tTurn4 - 0.1, 0.3), th); wake(t, th > 0.3, 0.7); const x = dockX(t);
    st.move({p: [x - 5.6, 4.4, 1.6], q: [x + 1.5, 0.3, 0], fov: 30}, {p: [x - 5.0, 4.0, 1.4], q: [x + 1.5, 0.3, 0]}, prog(t, a, 2.2)); end(lakeS);
    badge('NO GAS', 540, 360, 120, tGas - 0.1, t, {color: '#ff6b6b'}); badge('TURN!', 540, 500, 110, tTurn4, t);
  });
  fx(T1 + 0.2, 'sputter', 0.6); fx(tTurn4, 'creak', 0.6);
  shot('barely', L(4, 'you', 2) - 0.1, (t, a) => {
    s.parts(2); atDock(t, 1, 0.12); if (t > tHit) { s.torso.rotation.z -= 0.5 * Math.exp(-(t - tHit) * 5); } top(3.4, 0.2, 17); end(lakeS);
    const q = st.px(s.bars, [1.9, 0, 0]); burst(q[0], q[1], 120, t > tHit ? Math.max(0, 1 - (t - tHit) * 3.5) : 0); badge('BARELY TURNS', 540, 1160, 100, L(4, 'barely'), t, {color: '#ff6b6b'}); mark(false, 540, 1010, 90, t, tHit + 0.1);
  });
  fx(tHit, 'bonk', 0.9); fx(tHit + 0.05, 'thud', 0.7); fx(tHit + 0.3, 'buzz', 0.5);
  shot('less', L(4, 'less') - 0.05, (t, a) => {
    s.parts(2); atDock(tHit + 2, 1, 0.22 + 0.05 * Math.sin(t * 20)); s.pose({bob: t * 2, steer: 1, thrust: 0.22 + 0.05 * Math.sin(t * 20)}); const x = dockX(tHit + 2);
    st.move({p: [x - 6.2, 2.8, 2.6], q: [x - 1.9, 0.2, 0.2], fov: 28}, {p: [x - 5.6, 2.4, 2.2], q: [x - 1.9, 0.2, 0.2]}, prog(t, a, 1.6)); end(lakeS);
    badge('LESS JET', 540, 350, 120, a + 0.1, t); badge('= LESS STEERING', 540, 490, 96, L(4, 'less', 2), t, {color: '#ff6b6b'});
  });
  fx(L(4, 'less'), 'trickle', 0.7); fx(L(4, 'less', 2), 'thump', 0.6);

  /* ---------- 5 thrust turns it: off-throttle steering ---------- */
  const dockSet = () => { LK.scroll(400); dk.visible = true; dk.position.set(8, 0, 0); dk.rotation.y = 0; };
  shot('thrust', L(5) - 0.05, (t, a) => {
    s.parts(2); const u = t - a - 0.35, [x, z, psi] = turnPath(u, 0.7, 4.5); put(lakeS, -1.2 + x, 0.1, z, -psi); dockSet(); s.pose({bob: t * 3, steer: ease(t, a + 0.15, 0.3), thrust: 1.6}); wake(t); top(3.0, 1.2, 18); end(lakeS);
    badge('THRUST = TURN', 540, 1160, 104, L(5, 'thrust'), t, {color: '#7dffb0'}); mark(true, 540, 1010, 90, t, L(5, 'turn') - 0.1);
  });
  fx(L(5), 'rev', 0.6); fx(L(5, 'turn'), 'ding', 0.6);
  shot('cheat', L(5, 'so') - 0.05, (t, a) => {
    s.parts(2); put(navy, 0, 0.35, 0, 0.55 + 0.2 * prog(t, a, 1.8)); s.pose(); cp.visible = true; cp.position.set(0.2, 2.35 + 0.12 * Math.sin(t * 4) + 3 * drop(t, a + 0.1, 0.3), 0); cp.rotation.set(0.5, t * 1.5, 0.2); cp.scale.setScalar(1.3);
    st.move({p: [3.5, 3.6, 11], q: [0, 1.5, 0], fov: 30}, {p: [3.0, 3.2, 10], q: [0, 1.5, 0]}, prog(t, a, 1.8)); end(navy);
    badge('NEWER ONES', 540, 250, 100, L(5, 'newer'), t); badge('CHEAT', 540, 380, 130, L(5, 'cheat'), t, {color: YEL, rot: -0.04});
  });
  fx(L(5, 'so') + 0.4, 'beep', 0.6); fx(L(5, 'cheat'), 'pop', 0.6);
  const tAdds = L(5, 'adds'), a5 = L(5, 'turn', 2) - 0.05;
  shot('adds', a5, (t) => {
    s.parts(2); const u = t - tAdds, [x, z, psi] = turnPath(u, 0.75, 3.2); put(lakeS, 2.4 + x, 0.1, z, -psi); dockSet(); const th = u > 0 ? 0.75 + 0.1 * Math.sin(t * 30) : 0; s.pose({bob: t * 3, steer: ease(t, L(5, 'hard') - 0.1, 0.3), thrust: th}); wake(t, th > 0, 0.7); top(3.2, 1.0, 18); end(lakeS);
    badge('NO GAS', 800, 620, 84, L(5, 'no') - 0.1, t, {color: '#ff6b6b'}); badge('+ A LITTLE THRUST', 540, 330, 84, tAdds, t, {color: '#7dffb0'});
    if (u > 0) { s.root.updateMatrixWorld(true); const n = st.px(s.noz, [-0.2, 0, 0]), n2 = st.px(s.noz, [-1.6, 0, 0]); arr2(n, n2, GRN, prog(t, tAdds, 0.25), 24); }
  });
  fx(L(5, 'hard'), 'creak', 0.6); fx(tAdds, 'beep', 0.7); fx(tAdds + 0.1, 'rev', 0.5);
  shot('ots', L(5, "that's") - 0.05, (t, a) => {
    s.parts(2); const d = 430 + (t - a) * 9; ride(d, {ry: -0.25}); dk.visible = true; dk.position.set(-3 - (t - a) * 3, 0, -4.5); dk.rotation.y = 0.4; s.pose({bob: t * 3, steer: 0.6, thrust: 1.3, roll: 0.12}); wake(t);
    st.move({p: [5.5, 2.4, 9], q: [0, 0.9, 0], fov: 30}, {p: [4.8, 2.2, 8.2], q: [0, 0.9, 0]}, prog(t, a, 1.5)); end(lakeS); label('OFF-THROTTLE STEERING', a + 0.3, t, 380, s.noz, [0, 0.1, 0], 70);
  });
  fx(L(5, 'off-throttle'), 'tick', 0.6);

  /* ---------- 6 reverse bucket ---------- */
  shot('stop', L(6) - 0.05, (t, a) => {
    s.parts(2); const d = 500 + (t - a) * 15; ride(d); by.visible = true; by.position.set(16 - (t - a) * 6, 0, 0); s.pose({bob: t * 4, thrust: 1.9, pitch: 0.06}); wake(t, true, 1.2);
    st.move({p: [-8, 3.2, 2.2], q: [3, 0.6, 0], fov: 32}, {p: [-7, 2.8, 1.8], q: [3, 0.6, 0]}, prog(t, a, 1.8)); end(lakeS); badge('STOP?!', 540, 380, 150, L(6, 'stop'), t, {color: YEL, rot: -0.04});
  });
  fx(L(6, 'stop'), 'huh', 0.6);
  shot('noroad', L(6, "there's") - 0.05, (t, a) => {
    s.parts(2); const d = 540 + (t - a) * 13; ride(d); s.pose({bob: t * 4, thrust: 1.6, pitch: 0.05}); wake(t, true, 0.8); ty.visible = true; ty.position.set(0.3, 0.42 + 0.06 * Math.abs(Math.sin(t * 12)), 1.5); ty.rotation.z = -t * 14;
    puff(sprayB, t, [0.1, 0.1, 1.5], true, [-2.2, 0.9, 0.3], 3, 0.6);
    st.move({p: [3.6, 2.2, 8.5], q: [-0.2, 0.6, 0.6], fov: 30}, {p: [3.2, 2.0, 7.8], q: [-0.2, 0.6, 0.6]}, prog(t, a, 1.4)); end(lakeS); const q = st.px(ty); mark(false, q[0], q[1], 100, t, L(6, 'grab') - 0.1); badge('NO ROAD TO GRAB', 540, 380, 96, L(6, 'no'), t, {color: '#ff6b6b'});
  });
  fx(L(6, 'road'), 'squeal', 0.5); fx(L(6, 'grab'), 'buzz', 0.6);
  const tDrop = L(6, 'drops');
  shot('bucket', L(6, 'so') - 0.05, (t, a) => {
    s.parts(5); const k = ease(t, tDrop, 0.22), d = 580 + (t - a) * 12; ride(d); s.pose({bob: t * 3, thrust: k > 0.5 ? 0 : 1.5, bucket: k}); wake(t, k < 0.5, 0.6); s.root.updateMatrixWorld(true);
    const p = wp(s.noz, [-0.5, 0, 0]); [sprayB, sprayC].forEach((l, i) => puff(l, t + i * 0.2, [p[0], 0.25, p[2]], k > 0.5, [2.4, 0.5, (i ? -1 : 1) * 1.5], 3, 0.7));
    st.move({p: [-6.4, 2.6, 4.4], q: [-1.9, 0.3, 0], fov: 28}, {p: [-5.6, 2.1, 3.6], q: [-2.0, 0.2, 0]}, prog(t, a, 2.4)); end(lakeS);
    badge('NEWER ONES', 540, 330, 84, L(6, 'newer'), t); badge('A BUCKET DROPS', 540, 450, 96, L(6, 'bucket') - 0.05, t, {color: YEL});
  });
  fx(tDrop + 0.2, 'clang', 0.9); fx(tDrop + 0.3, 'splash', 0.7);
  shot('forward', L(6, 'it') - 0.05, (t, a) => {
    s.parts(5); const u = t - a, d = 620 + 9 * (1 - Math.exp(-u * 1.1)) / 1.1; ride(d, {y: 0.08}); const v = Math.exp(-u * 1.1); s.pose({bob: t * 3, bucket: 1, pitch: -0.09 * v}); s.root.updateMatrixWorld(true);
    const p = wp(s.noz, [-0.5, 0, 0]); [sprayB, sprayC].forEach((l, i) => puff(l, t + i * 0.2, [p[0], 0.25, p[2]], true, [3.2, 0.6, (i ? -1 : 1) * 1.3], 3, 0.9));
    st.move({p: [0.5, 2.6, 13.5], q: [-0.3, 0.8, 0], fov: 34}, {p: [0.2, 2.3, 12.5], q: [-0.4, 0.8, 0]}, prog(t, a, 2.4)); end(lakeS);
    const n = st.px(s.noz, [-0.6, 0.1, 0.9]), n2 = st.px(s.noz, [1.6, 0.1, 0.9]); arr2(n, n2, '#ffffff', prog(t, L(6, 'water') - 0.1, 0.3), 30); pill('WATER', n[0] + 150, n[1] + 110, 56, t, L(6, 'forward'), {bg: '#fff'});
    const b = st.px(s.bars, [0.9, 0.9, 0]), b2 = st.px(s.bars, [-1.5, 0.9, 0]); arr2(b, b2, GRN, prog(t, L(6, 'slows') - 0.05, 0.3), 34); badge('SLOWS DOWN', 540, 380, 110, L(6, 'slows'), t, {color: '#7dffb0'});
  });
  fx(L(6, 'throws'), 'pour', 0.7); fx(L(6, 'slows'), 'brake', 0.5);
  shot('revbucket', L(6, "that's") - 0.05, (t, a) => {
    s.parts(5); ride(640 + (t - a) * 1.5, {y: 0.06}); s.pose({bob: t * 2, bucket: 0.5 + 0.5 * Math.cos((t - a) * 4)});
    st.move({p: [-6, 2.2, 3.6], q: [-1.9, 0.3, 0], fov: 26}, {p: [-5.4, 1.9, 3.1], q: [-2.0, 0.25, 0]}, prog(t, a, 1.5)); end(lakeS); label('REVERSE BUCKET', a + 0.3, t, 420, s.bucket, [-0.2, -0.15, 0], 88);
  });
  fx(L(6, 'reverse'), 'tick', 0.6); fx(L(6, "that's") + 0.5, 'clack', 0.5);

  /* ---------- 7 lanyard ---------- */
  const tOff7 = L(7, 'off') - 0.05;
  shot('falloff', L(7) - 0.05, (t, a) => {
    s.parts(5); const f = t > tOff7, u = Math.max(0, t - tOff7); put(lakeS, -1.2 + (t - a) * 0.6 + u * u * 7, 0.1, 0); LK.scroll(660); s.pose({bob: t * 3, thrust: 1.5, pitch: 0.04}); s.rd.visible = !f; if (!f) { const k = ease(t, tOff7 - 0.4, 0.4); s.rd.rotation.x = k * 1.1; s.rd.position.set(0, k * 0.3, k * 0.8); }
    wake(t, true, 0.8); if (f) swim(-0.6, 1.5, t, 0, 1.4); splash(sprayB, t, tOff7, [-0.6, 0, 1.5], 1.1);
    st.move({p: [1, 2.8, 13.5], q: [0.6, 0.8, 0], fov: 34}, {p: [0.6, 2.4, 12.5], q: [0.4, 0.6, 0]}, prog(t, a, 2.3)); end(lakeS);
    badge('HEY!', 380, 620, 120, tOff7 + 0.35, t, {color: YEL, rot: -0.06}); badge('IT KEEPS GOING', 540, 360, 96, L(7, 'keeps'), t, {color: '#ff6b6b'});
  });
  fx(tOff7, 'splash', 0.9); fx(tOff7 - 0.2, 'scream', 0.5); fx(L(7, 'keeps'), 'whoosh', 0.6);
  shot('clip', L(7, 'so') - 0.05, (t, a) => {
    s.parts(6); ride(700 + (t - a) * 1.2, {y: 0.02}); const tc = L(7, 'clip'); s.pose({bob: t * 2, cord: t > tc});
    st.move({p: [3.4, 2.7, 4.2], q: [0, 1.25, 0.15], fov: 26}, {p: [3.0, 2.5, 3.6], q: [0, 1.25, 0.15]}, prog(t, a, 2)); end(lakeS);
    badge('CLIP!', 540, 360, 140, tc, t, {color: YEL}); s.root.updateMatrixWorld(true); label('LIFE JACKET', L(7, 'life'), t, 560, s.torso, [0.18, 0.36, 0.2], 66);
  });
  fx(L(7, 'clip'), 'click', 0.9); fx(L(7, 'clip') + 0.12, 'clack', 0.5);
  const tFall7 = L(7, 'fall', 2), tFree = L(7, 'free'), skiX7 = (t) => (t < tFall7 ? -1.5 + (t - tFall7) * 1.6 : t < tFree ? -1.5 + (t - tFall7) * 1.7 : -1.5 + (tFree - tFall7) * 1.7 + 1.0 * (1 - Math.exp(-(t - tFree) * 2.2)));
  const lanyard = (t, free) => { s.root.updateMatrixWorld(true); sw.updateMatrixWorld(true); const v = wp(sw, [0.18, 0.2, 0.2]), k = free ? [v[0] + 0.5, 0.12 + 0.05 * Math.sin(t * 6), v[2] + 0.35] : wp(s.key, [0, 0, 0]); cord2.visible = key2.visible = true; setBar(cord2, v, k); key2.position.set(...k); };
  shot('pull', L(7, 'you', 3) - 0.08, (t, a) => {
    s.parts(6); const f = t > tFall7, free = t > tFree; put(lakeS, skiX7(t), 0.08, 0); LK.scroll(720); s.pose({bob: t * 3, thrust: free ? 0 : 1.2, cord: f ? false : true, key: !free}); s.rd.visible = !f; wake(t, !free, 0.6);
    if (f) { swim(-3.6, 0.9, t, 0, free ? 0.4 : 1.2); lanyard(t, free); } splash(sprayB, t, tFall7, [-3.4, 0, 0.9], 1);
    st.move({p: [-9.5, 4.2, 7.5], q: [-1.4, 0.3, 0.3], fov: 30}, {p: [-9, 3.6, 6.8], q: [-1.2, 0.3, 0.3]}, prog(t, a, 3)); end(lakeS);
    if (free) { const q = st.px(key2); burst(q[0], q[1], 80, Math.max(0, 1 - (t - tFree) * 4)); } badge('ENGINE OFF', 540, 360, 110, L(7, 'shuts'), t, {color: '#7dffb0'}); mark(true, 540, 510, 80, t, L(7, 'off', 2));
  });
  fx(tFall7, 'splash', 0.9); fx(tFree, 'pop', 0.9); fx(tFree + 0.1, 'sputter', 0.7); fx(L(7, 'off', 2), 'ding', 0.6);
  shot('lanyard', L(7, "that's") - 0.05, (t, a) => {
    s.parts(6); put(lakeS, skiX7(t), 0.06, 0); LK.scroll(720); s.pose({bob: t * 2, cord: false, key: false}); s.rd.visible = false; swim(-3.6 + (t - a) * 0.5, 0.9, t, 0, 0.3); lanyard(t, true);
    st.move({p: [-7.5, 2.4, 5.2], q: [-3.0, 0.2, 0.9], fov: 26}, {p: [-7, 2.1, 4.6], q: [-2.9, 0.2, 0.9]}, prog(t, a, 1.5)); end(lakeS); label('SAFETY LANYARD', a + 0.3, t, 420, cord2, [0, 0, 0], 88);
  });
  fx(L(7, 'safety'), 'tick', 0.6);

  /* ---------- 8 cooling ---------- */
  shot('hot', L(8) - 0.05, (t, a) => {
    s.root.visible = false; into(ec, rose); const k = ease(t, a + 0.2, 1.4); EC.hot(k); EC.flow(t, false); ec.position.x = 0.03 * k * Math.sin(t * 50);
    steam.forEach((m, i) => { const u = (t * 0.9 + i / steam.length) % 1; m.visible = k > 0.4; m.position.set(-0.9 + (i % 3) * 0.9 + (rnd(i) - 0.5) * 0.3, 1.6 + u * 2.2, 0.3); m.scale.setScalar(0.6 + u * 1.2); m.material.opacity = 0.7 * (1 - u) * k; });
    st.move({p: [0, 1.2, 15], q: [0, 0.7, 0], fov: 30}, {p: [0, 1.0, 13.5], q: [0, 0.7, 0]}, prog(t, a, 2.4)); end(rose);
    badge('ENGINE', 540, 330, 96, L(8, 'engine') - 0.05, t); badge('HOT!', 540, 470, 150, L(8, 'hot'), t, {color: '#ffd23f', rot: -0.04});
  });
  fx(L(8, 'hot'), 'hiss', 0.8); fx(L(8, 'engine'), 'rumble', 0.4);
  shot('borrow', L(8, 'so') - 0.05, (t, a) => {
    s.parts(6); ride(760 + (t - a) * 3, {y: 0.06}); s.pose({bob: t * 2, thrust: 0.5});
    st.move({p: [-0.6, 2.2, 12.5], q: [-0.4, 0.5, 0], fov: 32}, {p: [-0.6, 1.9, 11.5], q: [-0.4, 0.4, 0]}, prog(t, a, 1.8)); end(lakeS);
    const b0 = P3(-0.6, -0.9, 0.7), b1 = P3(-0.6, 0.45, 0.7); arr2([b0[0], b0[1] + 60], b1, '#7fd3f7', prog(t, L(8, 'borrow'), 0.3), 34); badge('BORROW THE LAKE', 540, 380, 100, L(8, 'borrow') - 0.05, t, {color: YEL});
  });
  fx(L(8, 'borrow'), 'gulp', 0.8); fx(L(8, 'lake'), 'trickle', 0.6);
  shot('passages', L(8, 'cold') - 0.05, (t, a) => {
    s.root.visible = false; into(ec, rose); EC.hot(1 - ease(t, a + 0.6, 2.2)); EC.flow(t, true);
    st.move({p: [-0.3, 0.6, 23], q: [-0.3, -0.2, 0], fov: 30}, {p: [-0.3, 0.4, 21.5], q: [-0.3, -0.2, 0]}, prog(t, a, 3)); end(rose);
    const i0 = P3(3.2, -1.9, 0.9), o0 = P3(-3.9, -1.2, 1.1); pill('COLD IN', i0[0] - 40, i0[1] + 110, 62, t, a + 0.15, {bg: '#bfe9ff'}); pill('WARM OUT', o0[0] + 60, o0[1] + 110, 62, t, L(8, 'back'), {bg: '#ffc08a'});
  });
  fx(L(8, 'cold'), 'pour', 0.6); fx(L(8, 'around'), 'trickle', 0.6); fx(L(8, 'back'), 'trickle', 0.6);
  shot('openloop', L(8, "that's") - 0.05, (t, a) => {
    s.root.visible = false; into(ec, rose); EC.hot(0); EC.flow(t, true);
    st.move({p: [-0.3, 0.4, 21.5], q: [-0.3, -0.2, 0], fov: 30}, {p: [-0.3, 0.3, 19.5], q: [-0.3, -0.1, 0]}, prog(t, a, 1.8)); end(rose); badge('OPEN-LOOP', 540, 330, 110, a + 0.3, t, {color: YEL}); badge('COOLING', 540, 460, 110, L(8, 'cooling'), t, {color: YEL});
  });
  fx(L(8, 'open-loop'), 'tick', 0.6); fx(L(8, 'cooling'), 'ding', 0.5);
  shot('stream', L(8, 'see') - 0.05, (t, a) => {
    s.parts(7); ride(800 + (t - a) * 7, {y: 0.1}); s.pose({bob: t * 3, thrust: 1.1, spout: 0.9 + 0.12 * Math.sin(t * 22)}); wake(t, true, 0.6);
    st.move({p: [-0.4, 1.9, 7.6], q: [-1.0, 0.45, 0.4], fov: 28}, {p: [-0.7, 1.6, 6.6], q: [-1.1, 0.4, 0.4]}, prog(t, a, 2.4)); end(lakeS);
    s.root.updateMatrixWorld(true); label('WATER IS FLOWING', L(8, 'it'), t, 400, s.spout, [-0.1, 0.03, 0.3], 76); const q = st.px(s.spout, [-0.1, 0.03, 0.3]); mark(true, q[0] + 150, q[1] - 30, 60, t, L(8, 'flowing'));
  });
  fx(L(8, 'see'), 'trickle', 0.8); fx(L(8, 'see') + 1.1, 'trickle', 0.7); fx(L(8, 'flowing'), 'ding', 0.6);

  /* ---------- 9 capsized: roll it the right way ---------- */
  const tFlip = L(9, 'flip'), CAP = 0.42;
  shot('flip', L(9) - 0.05, (t, a) => {
    s.parts(7); const k = ease(t, tFlip, 0.7), hop = Math.sin(PI * clamp((t - tFlip) / 0.7)); put(lakeS, 0, 0.1 + hop * 1.0 + k * (CAP - 0.1), 0, 0, 1, k * PI); LK.scroll(840 + Math.min(t, tFlip) * 6 - a * 6); s.pose({bob: k > 0.9 ? t * 2 : t * 3, thrust: k > 0.1 ? 0 : 1.4, spout: 1 - k}); s.rd.visible = k < 0.3; s.bucket.visible = k < 0.5;
    wake(t, k < 0.1, 0.7); if (k > 0.3) swim(-0.4, 2.0, t, -0.6, 1.2); splash(sprayB, t, tFlip + 0.45, [0, 0, 0.4], 1.6);
    st.move({p: [-6.5, 3.4, 8.5], q: [0, 0.5, 0.6], fov: 30}, {p: [-5.6, 2.8, 7.6], q: [0, 0.4, 0.6]}, prog(t, a, 3)); end(lakeS);
    badge('FLIPPED!', 540, 370, 130, tFlip + 0.5, t, {color: '#ff6b6b', rot: -0.05}); badge('ONE MORE TRAP', 540, 520, 84, L(9, 'one'), t);
  });
  fx(tFlip, 'whoosh', 0.7); fx(tFlip + 0.5, 'splash', 1); fx(tFlip + 0.2, 'scream', 0.5);
  const capsized = (t, roll) => { put(lakeS, 0, CAP, 0, 0, 1, roll); LK.scroll(900); s.pose({bob: t * 2, spout: 0}); s.rd.visible = false; s.bucket.visible = false; };
  shot('wrong', L(9, 'roll') - 0.05, (t, a) => {
    s.parts(7); const k = ease(t, a + 0.25, 0.9); capsized(t, PI + k * 1.25); swim(-0.2, 1.75, t, -1.4, 0.2); SW.arms.forEach((m) => (m.rotation.z = 0.9));
    st.move({p: [-7.4, 2.8, 2.4], q: [-0.6, 0.4, 0.5], fov: 30}, {p: [-6.8, 2.5, 2.2], q: [-0.6, 0.4, 0.5]}, prog(t, a, 1.5)); end(lakeS);
    const q = st.px(s.root, [-1.6, 0, 0]); arc2(q[0], q[1] - 20, 300, -PI * 0.15, -PI * 0.85, REDC, prog(t, a + 0.25, 0.6)); badge('WRONG WAY', 540, 330, 110, L(9, 'wrong'), t, {color: '#ff6b6b'});
  });
  fx(L(9, 'roll'), 'creak', 0.7); fx(L(9, 'wrong'), 'buzz', 0.6);
  const tEngine9 = L(9, 'engine') ;
  shot('exhaust', L(9, 'and', 2) - 0.05, (t, a) => {
    s.root.visible = false; into(ec, violet); EC.pipe.visible = true; EC.hot(0); EC.flow(t, false); ec.rotation.z = 0.35; ec.position.set(1.2, 0.2, 0); EC.back(t, clamp((t - a) / (tEngine9 - a)));
    st.move({p: [-0.6, 0.4, 23], q: [-0.6, -0.1, 0], fov: 30}, {p: [-0.3, 0.4, 21], q: [-0.3, 0, 0]}, prog(t, a, 3)); end(violet);
    ec.updateMatrixWorld(true); label('EXHAUST', L(9, 'exhaust') - 0.1, t, 420, EC.pipe, [-3.3, 0.6, 0.2], 84);
    const q = st.px(ec, [0, 0.3, 0.8]); mark(false, q[0], q[1], 120, t, tEngine9 + 0.1); badge('WATER IN THE ENGINE', 540, 1180, 80, L(9, 'into'), t, {color: '#ff6b6b'});
  });
  fx(L(9, 'water'), 'pour', 0.7); fx(L(9, 'into'), 'gulp', 0.8); fx(tEngine9 + 0.1, 'buzz', 0.7);
  const tStk = L(9, 'sticker');
  shot('sticker', L(9, 'so') - 0.05, (t, a) => {
    s.parts(8); capsized(t, PI); s.sticker.scale.setScalar(Math.max(0.001, pop(t, tStk))); swim(-0.2, -1.9, t, 1.4, 0.2);
    st.move({p: [-6.2, 1.5, -1.6], q: [-1.6, 0.55, -0.3], fov: 24}, {p: [-5.2, 1.3, -1.3], q: [-1.6, 0.55, -0.3]}, prog(t, a, 2.2)); end(lakeS);
    s.root.updateMatrixWorld(true); label('STICKER', tStk + 0.1, t, 400, s.sticker, [0, 0, 0], 92); badge('WITH AN ARROW', 540, 1180, 84, L(9, 'arrow') - 0.1, t, {color: YEL});
  });
  fx(tStk, 'pop', 0.8); fx(L(9, 'arrow'), 'tick', 0.6);
  shot('rollright', L(9, 'roll', 2) - 0.05, (t, a) => {
    s.parts(8); const k = ease(t, a + 0.25, 0.8); put(lakeS, 0, lerp(CAP, 0.06, k), 0, 0, 1, PI * (1 - k)); LK.scroll(900); s.pose({bob: t * 2, spout: 0}); s.rd.visible = false; swim(-0.2, 1.75, t, -1.4, k > 0.9 ? 1 : 0.2);
    splash(sprayB, t, a + 0.85, [0, 0, 0], 1.3);
    st.move({p: [-7.4, 2.8, 2.4], q: [-0.6, 0.4, 0.5], fov: 30}, {p: [-6.8, 2.5, 2.2], q: [-0.6, 0.4, 0.5]}, prog(t, a, 1.5)); end(lakeS);
    const q = st.px(s.root, [-1.6, 0, 0]); arc2(q[0], q[1] - 20, 300, -PI * 0.85, -PI * 0.15, GRN, prog(t, a + 0.25, 0.6)); badge('THIS WAY', 540, 330, 120, L(9, 'this'), t, {color: '#7dffb0'}); mark(true, 540, 480, 80, t, L(9, 'way', 2) + 0.15);
  });
  fx(L(9, 'roll', 2) + 0.3, 'creak', 0.6); fx(L(9, 'roll', 2) + 0.85, 'splash', 0.9); fx(L(9, 'way', 2) + 0.15, 'ding', 0.7);
  shot('label', L(9, "that's") - 0.05, (t, a) => {
    s.parts(8); put(lakeS, 0, 0.1, 0); LK.scroll(900); s.pose({bob: t * 2, spout: 1}); s.rd.visible = false;
    st.move({p: [-5.2, 1.3, 1.9], q: [-1.6, 0.26, 0.36], fov: 16}, {p: [-4.6, 1.1, 1.7], q: [-1.6, 0.26, 0.36]}, prog(t, a, 2)); end(lakeS);
    badge('REAL', 540, 330, 120, L(9, 'real'), t); badge('WARNING LABEL', 540, 470, 100, L(9, 'warning'), t, {color: YEL});
  });
  fx(L(9, 'real'), 'ding', 0.6); fx(L(9, "that's"), 'whoosh', 0.4);

  /* ---------- 10 recap + loop ---------- */
  shot('recap1', L(10) - 0.05, (t, a) => {
    s.parts(8); const d = 960 + (t - a) * 14; ride(d); s.pose({bob: t * 4, thrust: 1.8, pitch: 0.06}); wake(t, true, 1.1);
    st.move({p: [-3.5, 2.6, 13.5], q: [0, 0.9, 0], fov: 34}, {p: [-2, 2.3, 12.5], q: [0.2, 0.9, 0]}, prog(t, a, 1.8)); end(lakeS); strike('RUDDER', 310, 130, t, a + 0.1); strike('BRAKE PADS', 470, 110, t, L(10, 'no', 2) - 0.05);
  });
  fx(L(10) + 0.25, 'slash', 0.6); fx(L(10, 'no', 2) + 0.1, 'slash', 0.6); fx(L(10), 'rev', 0.5);
  shot('recap2', L(10, 'no', 3) - 0.05, (t, a) => {
    s.parts(8); const u = t - a, d = 1000 + u * 14, hop = Math.max(0, Math.sin(PI * clamp((u - 0.1) / 0.6))); ride(d, {y: 0.1 + hop * 0.8}); s.pose({bob: t * 4, thrust: 1.8, pitch: 0.06 + hop * 0.2, steer: 0.3}); wake(t, hop < 0.2, 1.1);
    st.move({p: [5.5, 2.2, 9.5], q: [0, 1.0, 0], fov: 30}, {p: [5, 2.0, 8.8], q: [0, 1.0, 0]}, prog(t, a, 1)); end(lakeS); strike('ROAD', 380, 150, t, a + 0.05);
  });
  fx(L(10, 'no', 3) + 0.2, 'slash', 0.6); fx(L(10, 'no', 3) + 0.75, 'splash', 0.7);
  const tLoop = L(10, 'and') - 0.05;
  shot('loop', tLoop, (t) => { hookPose(0); s.out.visible = false; st.move({p: [8, 7, 17], q: [0, 1.6, 0], fov: 34}, hookCam[0], smooth(prog(t, tLoop, duration - tLoop))); end(lakeS); });
  fx(tLoop, 'whoosh', 0.5);

  const out = film.done(), riding = new Set(['go', 'jetpump', 'norudder', 'question', 'aim', 'swing', 'nozzle', 'dock', 'thrust', 'adds', 'ots', 'stop', 'noroad', 'bucket', 'falloff', 'stream', 'recap1', 'recap2']);
  out.shots.forEach((q, i) => { if (riding.has(q.name)) hum.push({name: 'skirun', a: q.at, b: out.shots[i + 1]?.at ?? duration, gain: q.name === 'question' ? 0.5 : 0.8}); });
  hum.push({name: 'skirun', a: L(7, 'you', 3), b: tFree, gain: 0.6}); hum.push({name: 'skirun', a: L(9), b: tFlip, gain: 0.7});
  return out;
};
