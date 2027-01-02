// "If you build a concrete pump, don't forget the sponge ball": first half, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, ringGeo, flat, toon, tube} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {worker} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {site, studio} from '../2026-12-31-build-an-excavator/sets.js';
import {makePumper, FOLD, SEG, RED, WHITE, STEEL, DARK, GREY, CONC, YEL} from './pumper.js';
import {part2} from './scene2.js';

export const build = (st, words) => {
  const PI = Math.PI, sky = ['#3fa4ee', '#dff5ff'];
  /* ---------- places ---------- */
  const job = st.scene(...sky, {horizon: 0.55, area: 22}); site(job, {cones: [[5.5, 3.6], [7, 2.8]], pilePos: [13, 0, -7]});
  const town = st.scene('#58b0e8', '#e6f4fb', {horizon: 0.55, area: 22}); site(town, {trees: false, pile: false, cones: [[6, 3.4]]});
  const labA = studio(st, '#c9772b', '#ffc46b', 0xe08f3c), labB = studio(st, '#1f6f8b', '#4fb3bf', 0x2f8a9c), labC = studio(st, '#5a4fa8', '#8f7be0', 0x6a5fc0), labD = studio(st, '#23796b', '#63c7a6', 0x36947f), labE = studio(st, '#8a3560', '#e07a8f', 0xb04f72), labF = studio(st, '#2b4f9e', '#6fa0ea', 0x3f6cc0);
  const k = makePumper(job);
  const put = (scene, x = 0, y = 0, z = 0) => { if (k.root.parent !== scene) scene.add(k.root); k.root.visible = true; k.root.position.set(x, y, z); st.sunAt(scene, x - 1.5, 1, z); };
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const F = makeFilm(st, words, {z0: 1, reset: () => { ex.forEach((o) => (o.visible = false)); k.root.visible = true; }});
  const {O, L, shot, fx, label, badge} = F;
  const end = (s) => { st.draw(s); st.vignette(); };
  const mark = (ok, x, y, k0, t, r = 70) => O.mark(ok, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.2));
  const blobs = (scene, n, col, r = 0.16) => [...Array(n)].map((_, i) => keep(mesh(ball(r * (0.7 + rnd(i) * 0.6), 10, 8), Array.isArray(col) ? col[i % col.length] : col, {parent: scene, line: 3, shadow: false})));
  const spray = (list, a, t, on, v = [2, 4, 0], sp = 1.2, cyc = 0.9, floor = 0.02) => list.forEach((m, i) => { const u = (((t / cyc + rnd(i * 7)) % 1) + 1) % 1 * cyc, born = t - u; m.visible = on(born); m.position.set(a.x + (v[0] + (rnd(i) - 0.5) * sp) * u, a.y + (v[1] + (rnd(i + 3) - 0.5) * sp) * u - 6 * u * u, a.z + (v[2] + (rnd(i + 5) - 0.5) * sp) * u); if (m.position.y < floor) m.visible = false; });
  const pose = (u, P, lag = 0.18) => k.boom(...P.map((a, i) => lerp(FOLD[i], a, smooth(clamp((u - i * lag) / (1 - 3 * lag))))));
  const UP = [1.38, -0.45, -0.6, -0.6], SIDE = [0.3, -0.12, -0.08, -0.08];

  /* ---------- cast and props ---------- */
  const you = keep(worker(job)), mate = keep(worker(job, 0x4f9be8));
  const stand = (w, scene, x, y, z, ry = 0, s = 1) => { if (w.parent !== scene) scene.add(w); w.visible = true; w.position.set(x, y, z); w.rotation.set(0, ry, 0); w.scale.setScalar(s); const u = w.userData; u.top.position.y = 0.6; u.top.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.armL.rotation.set(0, 0, -0.12); u.armR.rotation.set(0, 0, 0.12); return u; };
  const cheer = (u, t, on = true) => { const j = on ? Math.abs(Math.sin(t * 9)) : 0; u.armL.rotation.z = -0.12 - 2.5 * (on ? 1 : 0); u.armR.rotation.z = 0.12 + 2.5 * (on ? 1 : 0); return 0.18 * j; };
  /** Building frame: four slabs, the top one (fifth floor) at y = 6.8, with fresh concrete that can grow. */
  const tower = (scene) => { const g = group(scene, {p: [-10.8, 0, -1.2]}); mesh(box(6.2, 0.2, 5.6, 0.04), 0xc9ccd6, {parent: g, p: [0, 0.1, 0]}); for (let i = 1; i <= 4; i++) { mesh(box(5.8, 0.26, 5.2, 0.05), 0xd7dae3, {parent: g, p: [0, 1.7 * i - 0.13, 0]}); for (const x of [-2.5, 2.5]) for (const z of [-2.2, 2.2]) mesh(box(0.34, 1.45, 0.34, 0.04), 0xbfc3cf, {parent: g, p: [x, 1.7 * i - 0.98, z], line: 4}); }
    for (const s of [1, -1]) { mesh(box(5.9, 0.34, 0.1, 0.03), 0xe0a34f, {parent: g, p: [0, 6.97, s * 2.6], line: 3}); mesh(box(0.1, 0.34, 5.3, 0.03), 0xe0a34f, {parent: g, p: [s * 2.9, 6.97, 0], line: 3}); }
    const wet = mesh(cyl(1, 1, 0.12, 30), CONC, {parent: g, p: [2.0, 6.86, 1.0], line: 3}); g.userData.wet = wet; return g; };
  const twr = tower(job), wet = twr.userData.wet;
  const pourB = blobs(job, 16, [CONC, 0x9a9eaa, 0xb9bdc8], 0.15);
  /** Concrete falling from the end hose onto the fifth floor. */
  const pour = (t, on) => { const p = k.hoseEnd(); spray(pourB, p, t, on, [0, -1.5, 0], 0.5, 0.45, 6.9); };

  /* 0. hook: a fat hose lands on a tub of wet concrete */
  const hookCam = [{p: [-17, 7.2, 24], q: [-1.4, 1.3, 0], fov: 34}, {p: [-15.5, 6, 22.5], q: [-1.6, 1.2, 0], fov: 33}];
  const hook = (t) => { k.parts(0); put(job); const h = L(0, 'hose') - 0.1, d = drop(t, h - 0.45, 0.45); k.hose0.position.y = 8 * d; const q = squash(t, h, 0.1); k.hop.scale.set(1 + q * 0.3, 1 - q, 1 + q * 0.3); k.conc.position.y = 0.7 + 0.05 * Math.sin(t * 7) * Math.exp(-2 * Math.max(0, t - h)); const u = stand(you, job, -8.6, 0, 2.6, 0.9); u.head.rotation.x = t < h ? -0.4 : 0.1; you.position.y = cheer(u, t, t > h && t < h + 1.0) * Math.exp(-2 * Math.max(0, t - h)); twr.visible = false; };
  shot('hook', 0, (t) => {
    hook(t); const h = L(0, 'hose') - 0.1; st.move(...hookCam, smooth(prog(t, 0, L(0, 'and'))), 0.07 * Math.exp(-5 * Math.max(0, t - h)) * (t > h ? 1 : 0), t); end(job);
    O.text('IF YOU BUILD A', 540, 250, 78); O.text('CONCRETE PUMP', 540, 365, 124, {scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2), color: '#FFD23F'}); badge("don't forget the sponge ball", 540, 480, 60, 0.9, t);
  });
  fx(L(0, 'hose') - 0.55, 'whoosh', 0.5); fx(L(0, 'hose') - 0.1, 'thump', 0.9); fx(L(0, 'wet'), 'slosh', 0.5);
  shot('hero', L(0, 'and') - 0.05, (t, a) => { hook(t); const u = stand(you, job, -8.9, 0, 2.4, 1.2); u.armR.rotation.set(-1.2, 0, 0.3); u.armL.rotation.set(-1.2, 0, -0.3); u.head.rotation.x = 0.3; st.move({p: [-12.5, 2.2, 9.5], q: [-7.2, 0.9, 1.4], fov: 34}, {p: [-11.6, 1.9, 8.4], q: [-7.4, 0.8, 1.6], fov: 34}, smooth(prog(t, a, 2))); end(job); });
  fx(L(0, 'and'), 'engine', 0.5); fx(L(0, 'pump') + 0.1, 'ding', 0.4);

  /* 1. concrete is not water */
  const sad = blobs(job, 3, CONC, 0.2);
  shot('noflow', L(1) - 0.06, (t, a) => {
    hook(t); const u = stand(you, job, -9.4, 0, 2.2, 1.35); u.head.rotation.x = 0.45; u.top.rotation.x = 0.25; const e = {x: -8.25, y: 0.3, z: 1.5}; sad.forEach((m, i) => { const b0 = a + 0.9 + i * 0.9, v = t - b0; m.visible = v > 0; m.position.set(e.x - 0.25 - 0.1 * i, Math.max(0.1, e.y - 2.5 * v * v), e.z + 0.1 * i); m.scale.set(0.8, v > 0.3 ? 0.45 : 0.7, 0.8); });
    st.move({p: [-12.5, 2.4, 9.5], q: [-8.9, 1.0, 1.6], fov: 34}, {p: [-12, 2.1, 8.6], q: [-8.9, 0.9, 1.6], fov: 34}, smooth(prog(t, a, 2.4))); end(job); mark(false, 800, 900, L(1, 'water') - 0.1, t, 80); badge('NOT WATER', 540, 250, 110, L(1, 'flow') - 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(1) + 0.9, 'plop', 0.6); fx(L(1) + 1.8, 'plop', 0.5); fx(L(1, 'water') - 0.1, 'buzz', 0.5);
  const paste = keep(group(labB)); mesh(box(3.0, 1.0, 1.5, 0.3), 0xf7f3ea, {parent: paste, p: [0.6, 0, 0]}); mesh(box(0.25, 1.1, 1.6, 0.05), 0xd7dae3, {parent: paste, p: [2.15, 0, 0]}); mesh(box(1.2, 0.5, 1.52, 0.1), 0x4f9be8, {parent: paste, p: [0.2, 0, 0], line: 0}); mesh(cyl(0.2, 0.42, 0.6, 20), 0xf7f3ea, {parent: paste, p: [-1.2, 0, 0], r: [0, 0, PI / 2]}); const worm = mesh(cyl(0.17, 0.17, 1, 16), 0xe9f7ff, {parent: paste, r: [0, 0, PI / 2], line: 4}), thumb = mesh(ball(0.42, 16, 12), 0xf2c29b, {parent: paste, p: [1.3, 0.75, 0]});
  shot('paste', L(1, 'it') - 0.05, (t, a) => {
    k.root.visible = false; paste.visible = true; paste.position.set(-0.3, 3.4, 0); paste.rotation.set(0, 0.25, 0.08 * Math.sin(t * 3)); const sq = 0.5 + 0.5 * Math.sin((t - a) * 7), len = 0.05 + 1.7 * ease(t, L(1, 'cold') - 0.2, 1.6); worm.scale.y = len; worm.position.set(-1.5 - len / 2, 0, 0); thumb.position.y = 0.75 - 0.2 * sq; st.sunAt(labB, 0, 2, 0);
    st.move({p: [0, 4.4, 15], q: [-0.4, 3.3, 0], fov: 30}, {p: [-0.6, 4.0, 13], q: [-0.6, 3.3, 0], fov: 30}, smooth(prog(t, a, 2.2))); end(labB); badge('COLD TOOTHPASTE', 540, 330, 96, L(1, 'cold') - 0.1, t);
  });
  fx(L(1, 'it'), 'whoosh', 0.4); fx(L(1, 'cold'), 'slide', 0.5); fx(L(1, 'toothpaste'), 'pop', 0.5);
  shot('push', L(1, 'it', 2) - 0.05, (t, a) => {
    hook(t); const u = stand(you, job, -6.6, 0, 1.75, PI / 2, 1.3); const w = 0.5 + 0.5 * Math.sin((t - a) * 14); u.armL.rotation.set(-1.4, 0, -0.1); u.armR.rotation.set(-1.4, 0, 0.1); u.top.rotation.x = 0.35 + 0.05 * w; k.root.position.x = 0.015 * w;
    st.move({p: [-10.5, 2.6, 9], q: [-5.6, 1.3, 0.6], fov: 34}, {p: [-9.6, 2.3, 7.8], q: [-5.6, 1.2, 0.6], fov: 34}, smooth(prog(t, a, 1.6)), 0.01, t); end(job); badge('NEEDS A PUSH', 540, 400, 112, L(1, 'push') - 0.12, t);
  });
  fx(L(1, 'it', 2), 'strain', 0.7); fx(L(1, 'push'), 'pop', 0.5);

  /* 2. one piston in a steel cylinder (cutaway) */
  const half = (r, len, col = 0x6f6c96) => { const sh = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 40, 1, true, PI / 2, PI).rotateZ(PI / 2), new THREE.MeshToonMaterial({color: col, gradientMap: toon(1).gradientMap, side: THREE.DoubleSide})); return sh; };
  const syr = keep(group(labA)); syr.add(half(0.95, 5.2)); for (const s of [1, -1]) mesh(box(5.3, 0.14, 0.14, 0.03), DARK, {parent: syr, p: [0, s * 0.98, 0], line: 4}); mesh(ringGeo(0.72, 0.3, 36), DARK, {parent: syr, p: [2.7, 0, 0], r: [0, PI / 2, 0]}); mesh(cyl(0.5, 0.98, 0.7, 30), DARK, {parent: syr, p: [-2.95, 0, 0], r: [0, 0, PI / 2]});
  const sSlug = mesh(cyl(0.86, 0.86, 1, 30), CONC, {parent: syr, r: [0, 0, PI / 2], line: 0}), sPis = mesh(cyl(0.9, 0.9, 0.36, 30), YEL, {parent: syr, r: [0, 0, PI / 2]}), sRod = mesh(cyl(0.3, 0.3, 4.6, 20), 0xe9edf5, {parent: syr, r: [0, 0, PI / 2]}), sOut = mesh(cyl(0.4, 0.4, 1, 20), CONC, {parent: syr, r: [0, 0, PI / 2], line: 4}); const sPeb = [...Array(9)].map((_, i) => mesh(ball(0.13 + 0.06 * rnd(i), 8, 6), [0x7d8090, 0x8f7a66, 0x6f7384][i % 3], {parent: syr, line: 3, shadow: false}));
  /** x = piston travel 0 (pulled back) .. 1 (pushed), out = length of concrete squeezed out. */
  const stroke = (x, out) => { const px = 2.2 - 4.3 * x; sPis.position.x = px; sSlug.scale.y = Math.max(0.01, px + 2.6 - 0.18); sSlug.position.x = (-2.6 + px - 0.18) / 2; sRod.position.x = px + 2.3; sOut.scale.y = Math.max(0.01, out); sOut.position.x = -3.3 - out / 2; sOut.visible = out > 0.02; sPeb.forEach((b, i) => { const u = rnd(i * 3); b.position.set(lerp(-2.5, px - 0.4, u), -0.55 + 0.7 * rnd(i + 5), 0.45 + 0.3 * rnd(i + 2)); b.visible = px - 0.4 > -2.3; }); };
  const gauge = (x, y, r, v, kk) => { if (kk < 0.02) return; const c = st.c; c.save(); c.translate(x, y); c.scale(kk, kk); c.lineWidth = 16; c.strokeStyle = '#1b1830'; c.fillStyle = '#fffaf0'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill(); c.stroke(); for (let i = 0; i <= 8; i++) { const a = PI * 0.8 + i * PI * 1.4 / 8; c.beginPath(); c.moveTo(Math.cos(a) * r * 0.72, Math.sin(a) * r * 0.72); c.lineTo(Math.cos(a) * r * 0.88, Math.sin(a) * r * 0.88); c.lineWidth = 9; c.strokeStyle = i > 5 ? '#ff4b4b' : '#1b1830'; c.stroke(); } const a = PI * 0.8 + clamp(v) * PI * 1.4; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7); c.lineWidth = 14; c.strokeStyle = '#ff4b4b'; c.lineCap = 'round'; c.stroke(); c.beginPath(); c.arc(0, 0, 16, 0, 7); c.fillStyle = '#1b1830'; c.fill(); c.restore(); };
  shot('piston', L(2) - 0.06, (t, a) => {
    k.root.visible = false; syr.visible = true; syr.position.set(0.2, 3.6, 0); syr.rotation.set(0, 0, 0); const x = 0.75 * ease(t, L(2, 'drive') - 0.1, 2.4); stroke(x, 2.4 * x); st.sunAt(labA, 0, 2, 0);
    st.move({p: [0.2, 4.6, 33], q: [-0.1, 3.5, 0], fov: 28}, {p: [-0.2, 4.4, 31], q: [-0.2, 3.5, 0], fov: 28}, smooth(prog(t, a, 2.6))); end(labA); label('PISTON', L(2, 'piston') - 0.1, t, 420, sPis, [0, 0.5, 0.9]);
  });
  fx(L(2, 'drive'), 'hyd', 0.7); fx(L(2, 'piston'), 'pop', 0.4);
  shot('psi', L(2, 'hard') - 0.05, (t, a) => {
    k.root.visible = false; syr.visible = true; syr.position.set(0.2, 2.4, 0); syr.rotation.set(0, 0, 0); const x = 0.75 + 0.2 * ease(t, a, 2.4); stroke(x, 2.4 * x + 0.4 * Math.sin(t * 30) * 0.02); syr.position.x = 0.2 + 0.02 * Math.sin(t * 50); st.sunAt(labA, 0, 2, 0);
    st.move({p: [-0.1, 3.9, 32], q: [-0.1, 3.9, 0], fov: 28}, {p: [-0.2, 3.8, 30], q: [-0.2, 3.8, 0], fov: 28}, smooth(prog(t, a, 2.6)), 0.012, t); end(labA);
    const q = clamp(spring(t, a + 0.1, 2.4, 8), 0, 1.2); gauge(540, 470, 190, 0.15 + 0.75 * ease(t, L(2, 'over') - 0.3, 0.9) + 0.01 * Math.sin(t * 40), q); badge('1,000+ PSI', 540, 760, 120, L(2, 'thousand') - 0.12, t, {color: '#FFD23F'});
  });
  fx(L(2, 'hard'), 'strain', 0.6); fx(L(2, 'thousand') - 0.1, 'ding', 0.6);
  shot('cyl', L(2, "that's") - 0.05, (t, a) => {
    k.parts(1); put(job); twr.visible = false; const s = clamp(spring(t, a + 0.05, 2.6, 7), 0, 1.3); k.cyls[0].scale.setScalar(Math.max(0.01, s)); k.cyls[0].position.y = 1.55 + 2 * (1 - Math.min(1, s));
    st.move({p: [-7.5, 4.4, 10.5], q: [-2.2, 1.5, 0], fov: 34}, {p: [-6.6, 3.9, 9.4], q: [-2.2, 1.5, 0], fov: 34}, smooth(prog(t, a, 2))); end(job); label('PUMPING CYLINDER', L(2, 'pumping') - 0.1, t, 400, k.cyls[0], [0.2, 0.3, 0.3]); mark(true, 860, 620, L(2, 'cylinder', 2) + 0.15, t, 60);
  });
  fx(L(2, "that's"), 'clang', 0.7); fx(L(2, 'cylinder', 2), 'pop', 0.5);

  /* 3. it has to pull back: run two */
  shot('refill', L(3) - 0.06, (t, a) => {
    k.root.visible = false; syr.visible = true; syr.position.set(0.2, 3.2, 0); syr.rotation.set(0, 0, 0); const back = ease(t, L(3, 'pull') - 0.1, 1.5), x = 0.95 - 0.95 * back; stroke(x, 2.4 * 0.95); sOut.position.y = -0.0; st.sunAt(labA, 0, 2, 0);
    st.move({p: [-3.5, 5.2, 29], q: [-0.2, 3.3, 0], fov: 28}, {p: [-2.5, 4.8, 31], q: [-0.1, 3.3, 0], fov: 28}, smooth(prog(t, a, 4))); end(labA); badge('FLOW STOPS', 540, 380, 110, L(3, 'flow') - 0.1, t, {color: '#ff8a8a'}); mark(false, 300, 800, L(3, 'stops') - 0.05, t, 80);
  });
  fx(L(3, 'pull'), 'hyd', 0.5); fx(L(3, 'stops'), 'buzz', 0.5);
  /* the pump rig: hopper, two cylinders, S-tube, outlet */
  const rig = keep(group(labC)), hopG = group(rig); mesh(box(3.2, 0.16, 3.4, 0.04), DARK, {parent: hopG, p: [0, 0.0, 0]}); mesh(box(3.2, 2.6, 0.14, 0.04), WHITE, {parent: hopG, p: [0, 1.3, -1.7]}); for (const x of [-1.6, 1.6]) mesh(box(0.14, 2.6, 3.4, 0.04), WHITE, {parent: hopG, p: [x, 1.3, 0], mat: flat(0xf7f3ea, 0.35), line: 0, shadow: false});
  const soup = mesh(box(3.0, 1.9, 3.2, 0.05), CONC, {parent: hopG, p: [0, 1.0, 0], mat: flat(0xa9adb8, 0.32), line: 0, shadow: false});
  const rc = [-1, 1].map((s) => { const g = group(rig, {p: [3.5, 0.9, s * 0.75]}); const sw = group(g); sw.rotation.x = -PI / 3; sw.add(half(0.52, 3.6)); mesh(ringGeo(0.52, 0.07, 30), DARK, {parent: g, p: [-1.8, 0, 0], r: [0, PI / 2, 0], line: 3}); mesh(ringGeo(0.52, 0.07, 30), DARK, {parent: g, p: [1.8, 0, 0], r: [0, PI / 2, 0], line: 3}); const slug = mesh(cyl(0.46, 0.46, 1, 24), CONC, {parent: g, r: [0, 0, PI / 2], line: 0}), pis = mesh(cyl(0.5, 0.5, 0.3, 24), YEL, {parent: g, r: [0, 0, PI / 2]}), rod = mesh(cyl(0.16, 0.16, 3.2, 14), 0xe9edf5, {parent: g, r: [0, 0, PI / 2], line: 3}); return {g, slug, pis, rod}; });
  const sT = group(rig, {p: [0, 1.75, 0]}); mesh(tube([[-1.7, 0, 0], [-0.7, 0, 0], [0.5, -1.13, 0], [1.5, -1.13, 0]], 0.44, 40), 0xff8a3d, {parent: sT}); mesh(ringGeo(0.46, 0.08, 30), DARK, {parent: sT, p: [1.5, -1.13, 0], r: [0, PI / 2, 0], line: 3});
  const outP = group(rig, {p: [-1.7, 1.75, 0]}); mesh(cyl(0.42, 0.42, 3.4, 24), GREY, {parent: outP, p: [-1.7, 0, 0], r: [0, 0, PI / 2], mat: flat(0xc9d2e3, 0.4), line: 0, shadow: false}); for (const x of [0, -1.7, -3.4]) mesh(ringGeo(0.44, 0.06, 26), DARK, {parent: outP, p: [x, 0, 0], r: [0, PI / 2, 0], line: 3}); const oSl = [...Array(4)].map(() => mesh(cyl(0.36, 0.36, 0.7, 18), CONC, {parent: outP, r: [0, 0, PI / 2], line: 3}));
  const spill = blobs(labC, 14, [CONC, 0x9a9eaa], 0.2);
  /** ph = cycles; opts: two cylinders, S-tube (0 none, 1 on), hopper shown. Returns which cylinder pushes (0/1). */
  const pump = (ph, o = {}) => { const f = ((ph % 1) + 1) % 1, who = f < 0.5 ? 0 : 1, u = (f % 0.5) / 0.5, s = smooth(clamp(u * 1.15)); rc.forEach((c, i) => { c.g.visible = i === 0 || o.two; const x = i === who ? s : 1 - s, px = 1.45 - 2.9 * x; c.pis.position.x = px; c.slug.scale.y = Math.max(0.01, px + 1.8 - 0.15); c.slug.position.x = (-1.8 + px - 0.15) / 2; c.rod.position.x = px + 1.75; });
    hopG.visible = !!o.hop; sT.visible = !!o.s; outP.visible = o.out !== false; if (o.s) { const sw = smooth(clamp(u * 8)), from = who === 0 ? 1 : -1; sT.rotation.x = 0.72 * lerp(from, -from, sw) * -1; }
    const cum = Math.floor(ph * 2) + s; oSl.forEach((m, i) => { const d = (((i * 0.85 + (o.flow === false ? 0 : cum * 0.85)) % 3.4) + 3.4) % 3.4; m.position.x = -d; m.scale.y = d < 0.3 || d > 3.1 ? 0.01 : 0.8; m.visible = o.flow !== false; }); return who; };
  shot('two', L(3, 'so') - 0.05, (t, a) => {
    k.root.visible = false; rig.visible = true; rig.position.set(-2.6, 2.6, 0); rig.rotation.set(0, -0.75, 0); pump((t - a) * 0.55, {two: true, out: false, flow: false}); const s = clamp(spring(t, L(3, 'two') - 0.15, 2.6, 7), 0, 1.2); rc[1].g.scale.setScalar(Math.max(0.01, s)); st.sunAt(labC, 0, 2, 0);
    st.move({p: [1.5, 9.5, 23.5], q: [0.6, 3.6, 2.6], fov: 30}, {p: [1, 8.8, 22], q: [0.6, 3.6, 2.6], fov: 30}, smooth(prog(t, a, 3))); end(labC); badge('RUN TWO', 540, 330, 120, L(3, 'two') - 0.1, t);
  });
  fx(L(3, 'so'), 'whoosh', 0.4); fx(L(3, 'two') - 0.1, 'clang', 0.6);
  shot('turns', L(3, 'one') - 0.05, (t, a) => {
    k.root.visible = false; rig.visible = true; rig.position.set(-2.6, 2.6, 0); rig.rotation.set(0, -0.75, 0); rc[1].g.scale.setScalar(1); const who = pump((t - a) * 0.55 + 0.02, {two: true, out: false, flow: false}); st.sunAt(labC, 0, 2, 0);
    st.move({p: [-6, 12, 19], q: [0.6, 3.2, 2.8], fov: 30}, {p: [-5, 13, 18], q: [0.6, 3.2, 2.8], fov: 30}, smooth(prog(t, a, 3))); end(labC);
    const pa = st.px(rc[who].pis, [0, 0, 0]), pb = st.px(rc[1 - who].pis, [0, 0, 0]); O.pill('PUSH', pa[0], pa[1] - 120, 62, {bg: '#7CFC8A'}); O.pill('LOAD', pb[0], pb[1] + 130, 62, {bg: '#8fd0ff'});
  });
  for (let i = 0; i < 3; i++) fx(L(3, 'one') + i * 0.9, 'hyd', 0.45);

  /* 4. two cylinders, one pipe */
  shot('onepipe', L(4) - 0.06, (t, a) => {
    k.root.visible = false; rig.visible = true; rig.position.set(-0.6, 2.6, 1.5); rig.rotation.set(0, -0.75, 0); rc[1].g.scale.setScalar(1); const who = pump((t - a) * 0.55, {two: true, flow: false}); outP.position.set(0.9 - 4 * (1 - ease(t, L(4, 'one') - 0.3, 0.6)), 0.9, 0); const m = rc[who].g.localToWorld(new THREE.Vector3(-1.9, 0, 0)); spray(spill, m, t, () => true, [-1.6, 1.2, 0], 1.4, 0.7, 2.0); st.sunAt(labC, 0, 2, 0);
    st.move({p: [1.2, 10.5, 26], q: [1.0, 3.6, 2.3], fov: 30}, {p: [1.6, 11.5, 24.5], q: [1.0, 3.6, 2.3], fov: 30}, smooth(prog(t, a, 3))); end(labC); badge('2 CYLINDERS', 540, 300, 100, L(4, 'two') - 0.1, t); badge('1 PIPE', 540, 410, 100, L(4, 'one') - 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(4, 'two'), 'pop', 0.5); fx(L(4, 'one'), 'pop', 0.5); fx(L(4, 'pipe'), 'splash', 0.4);
  shot('question', L(4, 'so') - 0.05, (t, a) => {
    k.root.visible = false; rig.visible = true; rig.position.set(-0.6, 2.6, 1.5); rig.rotation.set(0, -0.75, 0); const who = pump((t - a) * 0.55 + 0.3, {two: true, flow: false}); outP.position.set(0.9, 0.9, 0.9 * Math.sin((t - a) * 4)); const m = rc[who].g.localToWorld(new THREE.Vector3(-1.9, 0, 0)); spray(spill, m, t, () => true, [-1.6, 1.2, 0], 1.4, 0.7, 2.0); st.sunAt(labC, 0, 2, 0);
    st.move({p: [-7, 8, 23], q: [0.3, 4.1, 2.3], fov: 30}, {p: [-6, 7.4, 21.5], q: [0.3, 4.1, 2.3], fov: 30}, smooth(prog(t, a, 3))); end(labC); const q = clamp(spring(t, L(4, 'how') - 0.1, 2, 6), 0, 1.25); if (q > 0.02) O.text('?', 540, 440, 380, {scale: q, color: '#FFD23F', rot: 0.12 * Math.sin(t * 4)});
  });
  fx(L(4, 'so'), 'question', 0.5);

  /* 5. the S-tube */
  shot('tub', L(5) - 0.06, (t, a) => {
    k.root.visible = false; rig.visible = true; rig.position.set(-1.2, 2.6, 0); rig.rotation.set(0, 0, 0); outP.position.set(-1.7, 1.75, 0); pump(0.2, {two: true, hop: true, flow: false}); const d = drop(t, a, 0.4); hopG.position.y = 6 * d; soup.visible = false; const s = clamp(spring(t, L(5, 'bent') - 0.25, 2.4, 7), 0, 1.2); sT.visible = s > 0.02; sT.scale.setScalar(Math.max(0.01, s)); sT.rotation.x = -0.72; st.sunAt(labC, 0, 2, 0);
    st.move({p: [-8, 9, 20], q: [-0.7, 3.4, 0], fov: 30}, {p: [-6.5, 8, 18.5], q: [-0.7, 3.6, 0], fov: 30}, smooth(prog(t, a, 3.2))); end(labC); label('THE TUB = HOPPER', L(5, 'tub') - 0.1, t, 330, hopG, [0, 2.6, -1.7], 56); badge('BENT LIKE AN S', 540, 470, 96, L(5, 'bent') - 0.05, t, {color: '#ffb36b'});
  });
  fx(L(5) + 0.35, 'thump', 0.7); fx(L(5, 'bent') - 0.25, 'clang', 0.6); fx(L(5, 's'), 'pop', 0.5);
  shot('swing', L(5, 'and') - 0.05, (t, a) => {
    k.root.visible = false; rig.visible = true; rig.position.set(-1.2, 2.6, 0); rig.rotation.set(0, 0, 0); hopG.position.y = 0; soup.visible = true; sT.scale.setScalar(1); outP.position.set(-1.7, 1.75, 0); pump((t - a) * 0.5, {two: true, hop: true, s: 1}); st.sunAt(labC, 0, 2, 0);
    st.move({p: [-5, 9.5, 18], q: [-1, 3.5, 0], fov: 30}, {p: [-1, 10.5, 17.5], q: [-1, 3.5, 0], fov: 30}, smooth(prog(t, a, 4))); end(labC); badge('EVERY 2 SECONDS', 540, 330, 92, L(5, 'every') - 0.1, t);
  });
  for (let i = 0; i < 4; i++) fx(L(5, 'and') + 0.1 + i * 1.0, 'clunk2', 0.6);
  shot('stube', L(5, "that's") - 0.05, (t, a) => {
    k.root.visible = false; rig.visible = true; rig.position.set(-1.2, 2.6, 0); rig.rotation.set(0, 0, 0); hopG.position.y = 0; soup.visible = true; sT.scale.setScalar(1); outP.position.set(-1.7, 1.75, 0); pump((t - L(5, 'and')) * 0.5, {two: true, hop: true, s: 1}); st.sunAt(labC, 0, 2, 0);
    st.move({p: [-9, 6.5, 14], q: [-0.8, 4.0, 0], fov: 30}, {p: [-8, 6, 13], q: [-0.8, 4.0, 0], fov: 30}, smooth(prog(t, a, 2))); end(labC); label('S-TUBE', L(5, 's-tube') - 0.1, t, 400, sT, [0, -0.5, 0.4]); mark(true, 860, 640, L(5, 's-tube') + 0.2, t, 60);
  });
  fx(L(5, "that's"), 'clunk2', 0.6); fx(L(5, 's-tube'), 'ding', 0.5);

  part2({st, F, k, put, keep, mark, blobs, spray, stand, cheer, you, mate, end, hook, hookCam, pose, UP, SIDE, twr, wet, pour, half, job, town, labA, labB, labD, labE, labF, rig, pump, sT, hopG, soup, outP, rc});
  return F.done();
};
