// "If you build a suspension bridge, don't forget the dehumidifier": every shot is keyed to a spoken word.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, squash, rnd, mesh, group, box, ball, cyl, ringGeo, toon, arrow, spinArrow, paint} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {worker, car} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {studio} from '../2026-12-31-build-an-excavator/sets.js';
import {makeBridge, river, ship, chain, TX, TH, WY, DY, CZ, BX, PX, AX, NP, ORG, ORG2, CONC, ROPE, STEEL, DARK, ROAD, GIRD} from './bridge.js';
import {rigs} from './rigs.js';

export const build = (st, words) => {
  const PI = Math.PI, RED = 0xff4b4b, GRN = 0x35c26b;
  /* ---------- places ---------- */
  const riv = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.55, area: 15}); river(riv);
  const dusk = st.scene('#ff8f5a', '#ffe6b8', {horizon: 0.6, area: 15, sun: 0xffc890, sky: 0xffe2c8}); river(dusk, {water: 0x4c8ed0});
  const lab = (a, b, c) => studio(st, a, b, c, -4);
  const labA = lab('#c9772b', '#ffc46b', 0xe08f3c), labB = lab('#1f6f8b', '#4fb3bf', 0x2f8a9c), labC = lab('#5a4fa8', '#8f7be0', 0x6a5fc0), labD = lab('#23796b', '#63c7a6', 0x36947f), labE = lab('#8a3560', '#e07a8f', 0xb04f72), labF = lab('#2b4f9e', '#6fa0ea', 0x3f6cc0), labG = lab('#3a3f5c', '#6b7399', 0x4a5070);
  const B = makeBridge(riv), ex = [], keep = (o) => { ex.push(o); return o; };
  const put = (scene = riv) => { if (B.root.parent !== scene) scene.add(B.root); B.root.visible = true; st.sunAt(scene, 0, 2, 0); };
  const use = (g, scene) => { if (g.parent !== scene) scene.add(g); g.visible = true; st.sunAt(scene, 0, 2, 0); return g; };
  const F = makeFilm(st, words, {z0: 1, reset: () => { ex.forEach((o) => (o.visible = false)); B.root.visible = false; }});
  const {O, L, shot, fx, label, badge} = F;
  const end = (s) => { st.draw(s); st.vignette(); };
  const mark = (ok, x, y, k0, t, r = 70) => O.mark(ok, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.2));
  const R = rigs(keep);

  /* ---------- cast and props ---------- */
  const you = keep(worker(riv));
  const stand = (scene, x, y, z, ry = 0, s = 1) => { if (you.parent !== scene) scene.add(you); you.visible = true; you.position.set(x, y, z); you.rotation.set(0, ry, 0); you.scale.setScalar(s); const u = you.userData; u.top.position.y = 0.6; u.top.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.armL.rotation.set(0, 0, -0.12); u.armR.rotation.set(0, 0, 0.12); return u; };
  const cheer = (u, t) => { u.armL.rotation.z = -2.6; u.armR.rotation.z = 2.6; return 0.16 * Math.abs(Math.sin(t * 9)); };
  const walk = (u, t) => { u.armL.rotation.x = 0.6 * Math.sin(t * 9); u.armR.rotation.x = -0.6 * Math.sin(t * 9); return 0.05 * Math.abs(Math.sin(t * 9)); };
  const boat = keep(ship(riv)), auto = keep(car(riv, 0x57b8e8, [0, 0, 0])), barge = keep(mesh(box(1.5, 0.3, 2.4, 0.08), 0x8a3d3d, {parent: riv}));
  const streaks = [...Array(26)].map((_, i) => keep(mesh(box(0.05, 0.05, 1.6 + rnd(i) * 1.6, 0.02), 0xffffff, {parent: riv, line: 0, shadow: false, glow: 0.5})));
  const wind = (t, on = 1, scene = riv) => streaks.forEach((m, i) => { if (m.parent !== scene) scene.add(m); m.visible = i < 26 * on; m.position.set(-8 + rnd(i * 3) * 16, 0.4 + rnd(i * 5) * 7.5, 9 - ((t * 15 + rnd(i * 7) * 22) % 22)); });
  const drops = [...Array(18)].map((_, i) => keep(mesh(ball(0.1 + rnd(i) * 0.12, 8, 6), i % 3 ? 0xdff3ff : 0x8fd0ff, {parent: riv, line: 3, shadow: false})));
  const splash = (t, t0, x, z = 0, w = 1) => drops.forEach((m, i) => { const u = t - t0 - rnd(i) * 0.25; m.visible = u > 0 && u < 1.0; const a = rnd(i * 3) * 6.28, v = 1 + rnd(i * 7) * 1.6; m.position.set(x + (rnd(i * 5) - 0.5) * 2.4 * w + Math.cos(a) * v * u, WY + 4.2 * v * u - 6.5 * u * u, z + Math.sin(a) * v * u); });
  const arr = (col, n = 4) => [...Array(n)].map(() => keep(arrow(riv, 1, col, {t: 0.09})));
  const redA = arr(RED), grnA = arr(GRN, 6);
  /** Aim arrow m from point a along direction d (in the xy plane), length len. */
  const aim = (m, scene, a, ang, len) => { if (m.parent !== scene) scene.add(m); m.visible = len > 0.05; m.position.set(...a); m.rotation.set(0, 0, ang - PI / 2); m.scale.set(1, Math.max(0.05, len), 1); };
  const dim = (a, b, txt, k, side = 1) => { if (k <= 0.01) return; const c = O.c, e = clamp(k), bx = lerp(a[0], b[0], e), by = lerp(a[1], b[1], e); c.save(); c.lineCap = 'round'; for (const [w, col] of [[20, '#1b1830'], [9, '#FFD23F']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(bx, by); c.moveTo(a[0] - 34, a[1]); c.lineTo(a[0] + 34, a[1]); c.moveTo(bx - 34, by); c.lineTo(bx + 34, by); c.stroke(); } c.restore(); O.pill(txt, (a[0] + b[0]) / 2 + side * 150, (a[1] + b[1]) / 2, 76, {scale: clamp(k * 1.2, 0, 1)}); };
  const WIDE = {p: [23, 8, 23], q: [0, 2.7, 0], fov: 37}, HOOK = [{p: [19, 7.5, 20], q: [0, 0.6, 0], fov: 33}, {p: [16.5, 6, 18], q: [0, 0.4, 0], fov: 31}];

  /* 0. two ropes and a road */
  shot('hook', 0, (t) => {
    put(); B.parts(0).set({draw: ease(t, 0.12, 1.2), plankN: 0}); const u = stand(riv, -6.5, 0, 2.2, 1.2); u.armR.rotation.set(-2.2 + 1.4 * ease(t, 0.1, 0.5), 0, 0.2); st.move(...HOOK, smooth(prog(t, 0, L(0, 'hang'))), 0, t); end(riv);
    O.text('IF YOU BUILD A', 540, 250, 78); O.text('SUSPENSION', 540, 360, 124, {scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2), color: '#FFD23F'}); O.text('BRIDGE', 540, 485, 124, {color: '#FFD23F'}); badge("don't forget the dehumidifier", 540, 600, 58, 0.9, t);
  });
  fx(0.12, 'whoosh', 0.6); fx(0.55, 'whoosh', 0.45); fx(1.3, 'twang', 0.5);
  shot('planks', L(0, 'hang') - 0.05, (t, a, b) => {
    put(); B.parts(0).set({plankN: NP * prog(t, a + 0.1, b - a - 0.5)}); const u = stand(riv, -6.5, 0, 2.2, 1.4); u.head.rotation.x = -0.2;
    st.move({p: [11, 4.2, 13], q: [0, 0.3, 0], fov: 34}, {p: [9.5, 3.6, 12], q: [0.4, 0.3, 0], fov: 34}, smooth(prog(t, a, b - a))); end(riv);
  });
  for (let i = 0; i < 4; i++) fx(L(0, 'hang') + 0.15 + i * 0.32, 'rattle', 0.4);
  shot('hero0', L(0, 'and') - 0.05, (t, a, b) => {
    put(); B.parts(0).set({sag0: 0.45 + 0.04 * Math.sin(t * 8)}); const x = lerp(-5.3, 1.2, prog(t, a, b - a)), u = stand(riv, x, B.cy(x) - 0.85 + walk(you.userData, t), 0, PI / 2); walk(u, t);
    st.move({p: [-2, 2.2, 9.5], q: [-1.5, 0.5, 0], fov: 34}, {p: [1.5, 1.8, 8.5], q: [0.6, 0.5, 0], fov: 34}, smooth(prog(t, a, b - a))); end(riv); badge('DONE?', 540, 330, 130, L(0, 'suspension'), t);
  });
  fx(L(0, 'suspension') + 0.3, 'ding', 0.5); fx(L(0, 'and') + 0.2, 'rope', 0.4);

  /* 1. a straight rope needs a giant pull */
  shot('tight', L(1) - 0.06, (t, a, b) => {
    put(); const k = ease(t, a + 0.25, 1.3); B.parts(0).set({sag0: lerp(0.45, 0.04, k), post: 0.12 * k}); const u = stand(riv, -6.5, 0, 1.9, PI / 2 - 0.6, 1.2); u.armL.rotation.set(-1.3 + 0.5 * Math.sin(t * 12), 0, 0); u.armR.rotation.set(-1.3 - 0.5 * Math.sin(t * 12), 0, 0); u.top.rotation.x = 0.3;
    st.move({p: [-11.5, 3, 8], q: [-3, 0.7, 0], fov: 34}, {p: [-11, 2.6, 7], q: [-2.5, 0.8, 0], fov: 34}, smooth(prog(t, a, b - a))); end(riv); badge('PULL IT STRAIGHT?', 540, 330, 92, L(1, 'rope') - 0.1, t);
  });
  fx(L(1) + 0.25, 'ratchet', 0.6); fx(L(1, 'straight'), 'twang', 0.4);
  shot('load', L(1, 'and') - 0.05, (t, a, b) => {
    const g = use(R.rope.g, labA), w = drop(t, a + 0.05, 0.35); R.rope.set(0.22, ease(t, a + 0.4, 1.0), RED, 6 * w);
    st.move({p: [0, 3.4, 22], q: [0, 3.2, 0], fov: 30}, {p: [0, 3.4, 20], q: [0, 3.2, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labA); badge('SMALL LOAD', 540, 1120, 84, L(1, 'small') - 0.05, t);
  });
  fx(L(1, 'and') + 0.35, 'thump', 0.6); fx(L(1, 'and') + 0.5, 'strain', 0.5);
  shot('rip', L(1, 'takes') - 0.05, (t, a, b) => {
    put(); const t0 = L(1, 'giant') - 0.05, r = clamp((t - t0) / 0.3), f = Math.max(0, t - t0 - 0.15); B.parts(0).set({sag0: 0.04, post: 0.12 + r * 0.8, rip: r, fall: f * 1.3}); splash(t, t0 + 0.75, 0, 0, 3); const u = stand(riv, -6.6, 0, 2.1, 1.2); u.armL.rotation.z = -2.4 * r; u.armR.rotation.z = 2.4 * r; u.head.rotation.x = -0.2;
    st.move({p: [-14, 4, 12], q: [-3.4, 0.2, 0], fov: 34}, {p: [-13, 3.4, 11], q: [-3, -0.1, 0], fov: 34}, smooth(prog(t, a, b - a)), 0.08 * Math.exp(-4 * Math.max(0, t - t0)) * (t > t0 ? 1 : 0), t); end(riv);
    badge('GIANT FORCE', 540, 330, 120, t0, t, {color: '#ff8a8a'}); mark(false, 800, 700, t0 + 0.3, t, 84);
  });
  fx(L(1, 'giant') - 0.05, 'crack', 0.8); fx(L(1, 'giant') + 0.7, 'bigsplash', 0.7); fx(L(1, 'giant') + 0.1, 'buzz', 0.35);
  shot('droop', L(1, 'so') - 0.06, (t, a, b) => {
    use(R.rope.g, labB); const k = ease(t, a + 0.3, 1.3); R.rope.set(lerp(0.22, 2.3, k), 1, k > 0.6 ? GRN : RED);
    st.move({p: [0, 3.2, 21], q: [0, 3.0, 0], fov: 30}, {p: [0, 3, 19.5], q: [0, 2.8, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labB); badge('LET IT DROOP', 540, 300, 110, L(1, 'droop') - 0.1, t); mark(true, 820, 1150, L(1, 'droop') + 0.2, t, 76);
  });
  fx(L(1, 'so') + 0.3, 'slide', 0.4); fx(L(1, 'droop') + 0.2, 'ding', 0.4);
  shot('towers', L(1, 'lift') - 0.05, (t, a, b) => {
    put(); const k = clamp(spring(t, a + 0.05, 1.3, 4.5), 0, 1.15); B.parts(1).set({rise: Math.max(0.03, k), low: 1.35}); stand(riv, -6.6, 0, 2.2, 1.0).head.rotation.x = -0.5 * clamp(k);
    st.move({p: [24, 6, 22], q: [0, 1.8, 0], fov: 37}, {p: [23, 8, 22], q: [0, 2.9, 0], fov: 37}, smooth(prog(t, a, 1.4))); end(riv); label('TOWERS', L(1, 'towers') - 0.1, t, 330, B.towers[1].g, [0, 8.2, 0]);
  });
  fx(L(1, 'lift'), 'whoosh', 0.5); fx(L(1, 'lift') + 0.55, 'clang', 0.6); fx(L(1, 'towers'), 'ding', 0.35);
  shot('gg', L(1, 'golden') - 0.05, (t, a, b) => {
    put(); B.parts(1); st.move({p: [TX - 1.9, -0.9, 7.5], q: [TX, 3.2, 0], fov: 42}, {p: [TX - 1.6, -1.0, 6.8], q: [TX, 4.0, 0], fov: 42}, smooth(prog(t, a, b - a))); end(riv); badge('GOLDEN GATE', 540, 300, 104, a + 0.1, t);
  });
  fx(L(1, 'golden'), 'whoosh', 0.4);
  shot('gg2', L(1, 'seven') - 0.05, (t, a, b) => {
    put(); B.parts(1); boat.visible = true; boat.position.set(0.6, WY + 0.05, lerp(7, -3, prog(t, a, b - a))); boat.rotation.y = PI;
    st.move({p: [15, 2.6, 26], q: [2.2, 2.5, 0], fov: 33}, {p: [14, 2.6, 25], q: [2.2, 2.6, 0], fov: 33}, smooth(prog(t, a, b - a))); end(riv);
    const p0 = st.px(new THREE.Vector3(TX, WY, CZ)), p1 = st.px(new THREE.Vector3(TX, TH + 0.2, CZ)); dim([p0[0] + 120, p0[1]], [p1[0] + 120, p1[1]], '746 FT', prog(t, a + 0.1, 0.7));
  });
  fx(L(1, 'seven') + 0.3, 'shiphorn', 0.45); fx(L(1, 'water') - 0.2, 'ding', 0.35);

  /* 2. soft mud: the caisson */
  const K = R.cais;
  shot('mud', L(2) - 0.06, (t, a, b) => {
    use(K.g, labC); const s = ease(t, a + 0.5, 1.6); K.set({stub: [0.4 * s, 4 - 2.3 * s, -0.22 * s], box: null});
    st.move({p: [0, 2.6, 25], q: [0, 2.3, 0], fov: 30}, {p: [0, 2.4, 23], q: [0, 2.0, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labC); badge('SOFT MUD', 540, 300, 112, L(2, 'soft') - 0.1, t, {color: '#ff8a8a'}); mark(false, 800, 980, L(2, 'mud') - 0.1, t, 80);
  });
  fx(L(2) + 0.6, 'gulp', 0.6); fx(L(2, 'soft'), 'gulp', 0.5); fx(L(2, 'mud'), 'buzz', 0.4);
  shot('box', L(2, 'so') - 0.06, (t, a, b) => {
    use(K.g, labD); const d = drop(t, L(2, 'sink') - 0.3, 0.5); K.set({stub: null, box: 2 + 6 * d, fill: 0, crew: 0});
    st.move({p: [0, 3.4, 25], q: [0, 3.2, 0], fov: 30}, {p: [0, 3, 24], q: [0, 2.8, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labD); label('BOTTOMLESS BOX', L(2, 'bottomless') - 0.1, t, 300, K.box, [0, 4.8, 0.3]);
  });
  fx(L(2, 'sink') - 0.3, 'whoosh', 0.5); fx(L(2, 'sink') + 0.2, 'splash', 0.7);
  shot('dig', L(2, 'and') - 0.05, (t, a, b) => {
    use(K.g, labE); const h = L(2, 'firm') - 0.1, k = prog(t, a + 0.2, h - a - 0.2); K.set({stub: null, box: lerp(2, -0.5, k), fill: 0, crew: 1, dig: t, spoil: k < 1 ? t : -1});
    st.move({p: [0, 1.8, 20], q: [0, 1.6, 0], fov: 30}, {p: [0, 0.6, 17], q: [0, 0.6, 0], fov: 30}, smooth(prog(t, a, b - a)), 0.05 * Math.exp(-6 * Math.max(0, t - h)) * (t > h ? 1 : 0), t); end(labE);
    badge('DIG INSIDE', 540, 300, 104, a + 0.15, t); if (t > h) { O.pill('FIRM GROUND', 540, 1290, 80, {scale: clamp(spring(t, h, 2.4, 8), 0, 1.2), bg: '#35c26b', color: '#fff'}); }
  });
  for (let i = 0; i < 4; i++) fx(L(2, 'and') + 0.3 + i * 0.42, 'chisel', 0.3); fx(L(2, 'firm') - 0.1, 'thump', 0.9); fx(L(2, 'firm'), 'ding', 0.4);
  shot('fill', L(2, 'then') - 0.05, (t, a, b) => {
    use(K.g, labF); K.set({stub: null, box: -0.5, fill: ease(t, a + 0.25, b - a - 0.5), crew: 0});
    st.move({p: [0, 2.2, 21], q: [0, 2.0, 0], fov: 30}, {p: [0, 2.6, 22], q: [0, 2.2, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labF); badge('FILL WITH CONCRETE', 540, 300, 86, L(2, 'fill') - 0.1, t);
  });
  fx(L(2, 'then') + 0.2, 'pour', 0.6);
  shot('caisson', L(2, "that's") - 0.05, (t, a, b) => {
    use(K.g, labC); const d = drop(t, a + 0.1, 0.4); K.set({stub: [0, 4.3 + 7 * d, 0], box: -0.5, fill: 1, crew: 0});
    st.move({p: [0, 3.6, 26], q: [0, 3.2, 0], fov: 30}, {p: [0, 3.8, 27], q: [0, 3.4, 0], fov: 30}, smooth(prog(t, a, b - a)), 0.06 * Math.exp(-6 * Math.max(0, t - a - 0.5)) * (t > a + 0.5 ? 1 : 0), t); end(labC); label('CAISSON', L(2, 'caisson') - 0.12, t, 1280, K.box, [0, 1.6, 0.4]);
  });
  fx(L(2, "that's") + 0.5, 'thump', 0.9); fx(L(2, 'caisson'), 'ding', 0.45);

  /* 3. the cables pull the tower tops together: anchorages */
  const tipArrows = (t, len, col = redA) => [-1, 1].forEach((s, i) => { const [tx, ty] = B.top(s); aim(col[i], riv, [tx, ty + 0.5, CZ + 0.3], s < 0 ? 0 : PI, len); });
  shot('drag', L(3) - 0.06, (t, a, b) => {
    put(); const k = ease(t, a + 0.35, 1.5), ln = 0.075 * k + 0.004 * Math.sin(t * 9) * k; B.parts(2).set({lean: ln, low: 1.35 - ln * 11, dip: ln * 11}); tipArrows(t, 2.2 * k);
    st.move({p: [9, 5.5, 27], q: [0, 3.3, 0], fov: 37}, {p: [7, 5.2, 25], q: [0, 3.3, 0], fov: 37}, smooth(prog(t, a, b - a))); end(riv); badge('PULLED INWARD', 540, 300, 100, L(3, 'drag') - 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(3) + 0.35, 'groan', 0.7); fx(L(3, 'drag'), 'creak', 0.4);
  shot('clothes', L(3, 'like') - 0.05, (t, a, b) => {
    use(R.line.g, labA); R.line.set((t - a) / 0.42, t);
    st.move({p: [0, 2.6, 25], q: [0, 2.3, 0], fov: 30}, {p: [0, 2.6, 23], q: [0, 2.3, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labA); badge('LIKE A CLOTHESLINE', 540, 290, 88, L(3, 'clothesline') - 0.15, t);
  });
  for (let i = 0; i < 4; i++) fx(L(3, 'like') + 0.2 + i * 0.42, 'plop', 0.5); fx(L(3, 'bending'), 'creak', 0.5);
  shot('over', L(3, 'so') - 0.06, (t, a, b) => {
    put(); B.parts(3).set({sdraw: ease(t, a + 0.3, 1.2), adrop: 1}); st.move({p: [16, 7.5, 17], q: [5, 3.6, 0], fov: 37}, {p: [15, 7, 16], q: [5.4, 3.2, 0], fov: 37}, smooth(prog(t, a, b - a))); end(riv); badge('OVER THE TOP', 540, 300, 104, L(3, 'over') - 0.1, t);
  });
  fx(L(3, 'so') + 0.3, 'whoosh', 0.5); fx(L(3, 'over'), 'slide', 0.4);
  const dust = [...Array(10)].map((_, i) => keep(mesh(ball(0.3 + rnd(i) * 0.25, 10, 8), 0xe9e2d2, {parent: riv, line: 3, shadow: false})));
  shot('bury', L(3, 'and') - 0.05, (t, a, b) => {
    put(); const h = a + 0.75, d = drop(t, h - 0.4, 0.4); B.parts(3).set({adrop: Math.min(0.98, d)}); const q = squash(t, h, 0.1); B.anchors[1].scale.set(1 + q * 0.3, 1 - q, 1 + q * 0.3);
    dust.forEach((m, i) => { const u = t - h; m.visible = u > 0 && u < 1.1; const an = (i / 10) * 6.28; m.position.set(AX + 0.75 + Math.cos(an) * (1.4 + 2.2 * u), 0.25 + 0.5 * u, Math.sin(an) * (1.8 + 2.2 * u)); m.scale.setScalar(Math.max(0.01, 1 - u * 0.9)); });
    st.move({p: [15.5, 3.6, 11], q: [7.6, 1.3, 0], fov: 36}, {p: [15, 3.2, 10], q: [7.6, 1.2, 0], fov: 36}, smooth(prog(t, a, b - a)), 0.09 * Math.exp(-5 * Math.max(0, t - h)) * (t > h ? 1 : 0), t); end(riv); B.anchors[1].scale.set(1, 1, 1);
    badge('A MOUNTAIN', 540, 290, 104, L(3, 'mountain') - 0.1, t); badge('OF CONCRETE', 540, 400, 104, L(3, 'concrete') - 0.1, t);
  });
  fx(L(3, 'and') + 0.35, 'whoosh', 0.5); fx(L(3, 'and') + 0.75, 'thump', 1.0); fx(L(3, 'and') + 0.8, 'rumble', 0.4);
  shot('balanced', L(3, 'now', 2) - 0.06, (t, a, b) => {
    put(); B.parts(3); const [tx, ty] = B.top(-1), k = clamp(spring(t, a + 0.2, 2.2, 7), 0, 1.15), z = CZ + 0.35;
    aim(grnA[0], riv, [tx - 0.2, ty + 0.2, z], Math.atan2(1.0 - ty, -(AX - TX)), 1.8 * k); aim(grnA[1], riv, [tx + 0.2, ty + 0.2, z], Math.atan2(-3.9, 2.8), 1.8 * k); aim(grnA[2], riv, [tx, ty - 0.3, z + 0.2], -PI / 2, 2.0 * clamp(spring(t, L(3, 'balanced') - 0.1, 2.2, 7), 0, 1.15));
    st.move({p: [-TX + 2.5, 7.2, 13], q: [-TX, 5.2, 0], fov: 36}, {p: [-TX + 2, 7, 12], q: [-TX, 5, 0], fov: 36}, smooth(prog(t, a, b - a))); end(riv); badge('BALANCED', 540, 300, 120, L(3, 'balanced') - 0.1, t, {color: '#8ff0b0'}); mark(true, 830, 1120, L(3, 'balanced') + 0.15, t, 78);
  });
  fx(L(3, 'now', 2) + 0.2, 'pop', 0.5); fx(L(3, 'balanced'), 'ding', 0.5);
  shot('anchorages', L(3, 'those') - 0.05, (t, a, b) => {
    put(); B.parts(3); stand(riv, 6.3, 0, 2.6, -0.6); st.move({p: [19, 5, 15], q: [5.6, 2.4, 0], fov: 38}, {p: [20, 5.6, 16], q: [5, 2.6, 0], fov: 38}, smooth(prog(t, a, b - a))); end(riv); label('ANCHORAGE', L(3, 'anchorages') - 0.12, t, 1180, B.anchors[1], [0, 1.9, 1.2]);
  });
  fx(L(3, 'anchorages'), 'ding', 0.45);

  /* 4. how do you lift a 3 ft cable? */
  const coil = keep(group(riv)); for (let i = 0; i < 4; i++) mesh(ringGeo(1.0, 0.24, 36), STEEL, {parent: coil, p: [0, 0.26 + i * 0.47, 0], r: [PI / 2, 0, 0]});
  const coilShot = (t, lift) => { put(); B.parts(3); coil.visible = true; coil.scale.setScalar(0.62); coil.position.set(-6.9, 0.12 * lift, 2.7); coil.rotation.z = 0.05 * lift; const u = stand(riv, -8.1, 0, 3.3, PI / 2 - 0.1, 1.15); return u; };
  shot('howlift', L(4) - 0.06, (t, a, b) => {
    const s = 0.5 + 0.5 * Math.sin(t * 13), u = coilShot(t, s * clamp((t - a - 0.4) * 2)); u.armL.rotation.set(-1.2, 0, -0.2); u.armR.rotation.set(-1.2, 0, 0.2); u.top.rotation.x = 0.35 + 0.05 * s; const k = ease(t, L(4, 'up') - 0.2, 0.9);
    st.move({p: [-11.5, 2.0, 10], q: [-7.5, 0.9, 3], fov: 34}, {p: [-13, 1.4, 11.5], q: [-5.6, 4.0, 1], fov: 38}, k); end(riv); badge('3 FEET THICK', 540, 300, 108, L(4, 'three') - 0.1, t); badge('?', 800, 620, 220, L(4, 'up'), t, {rot: 0.2, color: '#FFD23F'});
  });
  fx(L(4) + 0.5, 'strain', 0.6); fx(L(4, 'three'), 'pop', 0.4); fx(L(4, 'up'), 'bendup', 0.5);
  shot('dont', L(4, 'you', 2) - 0.08, (t, a, b) => {
    const u = coilShot(t, 0); u.armL.rotation.z = -1.1; u.armR.rotation.z = 1.1; u.head.rotation.z = 0.2; you.rotation.y = 0.5;
    st.move({p: [-10.6, 2.2, 10], q: [-7.6, 0.9, 3.0], fov: 32}, {p: [-10.3, 2.0, 9.4], q: [-7.6, 0.9, 3.0], fov: 32}, smooth(prog(t, a, b - a))); end(riv); badge("YOU DON'T.", 540, 330, 140, a + 0.08, t); mark(false, 860, 1080, a + 0.25, t, 84);
  });
  fx(L(4, 'you', 2), 'buzz', 0.5); fx(L(4, 'you', 2) + 0.05, 'thump', 0.5);

  /* 5. spin it in the air */
  const wheel = keep(group(riv)), wrim = group(wheel); mesh(ringGeo(0.36, 0.06, 28), 0xffd23f, {parent: wrim}); for (let i = 0; i < 3; i++) mesh(box(0.06, 0.7, 0.05, 0.02), DARK, {parent: wrim, r: [0, 0, (i * PI) / 3], line: 3}); mesh(box(0.08, 0.5, 0.08, 0.02), DARK, {parent: wheel, p: [0, -0.2, 0.12], line: 3});
  const wire = chain(riv, 2, 0xf7f9ff, 2); ex.push(...wire.ms);
  const spin = (t, x, c = 1) => { const p = B.cpt(x, c); wheel.visible = true; wheel.position.set(p[0], p[1] + 0.52, p[2]); wrim.rotation.z = -t * 14; const [tx, ty] = B.top(-1); wire.set([[-tx, ty + 0.15, c * CZ], [p[0], p[1] + 0.2, p[2]], [-tx, ty + 0.05, c * CZ]].slice(0, 2), 0.02); return p; };
  shot('air', L(5) - 0.06, (t, a, b) => {
    put(); B.parts(4).set({thick: 0.03}); spin(t, lerp(-TX + 0.2, -1.4, prog(t, a, b - a))); st.move({p: [14, 9, 24], q: [0, 4, 0], fov: 37}, {p: [12, 8.6, 22], q: [-0.5, 4, 0], fov: 37}, smooth(prog(t, a, b - a))); end(riv); badge('MAKE IT IN THE AIR', 540, 300, 90, L(5, 'air') - 0.25, t);
  });
  fx(L(5), 'whoosh', 0.45);
  shot('wheel', L(5, 'a') - 0.05, (t, a, b) => {
    put(); B.parts(4).set({thick: 0.035}); const p = spin(t, lerp(-1.6, 0.9, prog(t, a, b - a)));
    st.look([p[0] + 2.6, p[1] + 1.6, p[2] + 5], [p[0] + 0.2, p[1] + 0.4, p[2]], 30); end(riv); label('SPINNING WHEEL', L(5, 'wheel') - 0.1, t, 520, wheel, [0, 0.3, 0]);
  });
  fx(L(5, 'a'), 'ratchet', 0.5);
  shot('pencil', L(5, 'thinner') - 0.05, (t, a, b) => {
    use(R.pencil, labF); R.pencil.rotation.y = 0.25 * Math.sin((t - a) * 1.5); st.move({p: [0, 3.2, 17], q: [0, 3, 0], fov: 30}, {p: [0, 3.2, 15.5], q: [0, 3, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labF);
    badge('ONE WIRE', 760, 1120, 70, a + 0.1, t); badge('PENCIL', 320, 1120, 70, L(5, 'pencil') - 0.1, t, {color: '#FFD23F'});
  });
  fx(L(5, 'thinner'), 'pop', 0.5); fx(L(5, 'pencil'), 'pop', 0.4);
  shot('back', L(5, 'across') - 0.05, (t, a, b) => {
    put(); const k = prog(t, a, b - a); B.parts(4).set({thick: lerp(0.035, 0.14, k * k)}); spin(t, (TX - 0.3) * Math.sin(-PI / 2 + (t - a) * 4.2 * (1 + k)));
    st.move({p: [8, 6, 26], q: [0, 3.6, 0], fov: 37}, {p: [10, 6.5, 25], q: [0, 3.6, 0], fov: 37}, smooth(k)); end(riv); const n = Math.round(27572 * k ** 2.2); O.pill('WIRES: ' + n.toLocaleString('en-US'), 540, 320, 84, {});
  });
  fx(L(5, 'across'), 'ratchet', 0.5); fx(L(5, 'again'), 'whoosh', 0.35); fx(L(5, 'again', 2), 'whoosh', 0.35); fx(L(5, 'back'), 'whoosh', 0.35);
  shot('spinning', L(5, "that's") - 0.05, (t, a, b) => {
    put(); B.parts(4).set({thick: 0.14}); const p = spin(t, -2.2 + 0.5 * Math.sin((t - a) * 3)); st.look([p[0] + 3, p[1] + 1.2, 7], [p[0], p[1] + 0.1, CZ], 32); end(riv); label('CABLE SPINNING', L(5, 'cable') - 0.1, t, 400, wheel, [0, 0.2, 0]);
  });
  fx(L(5, 'spinning'), 'ding', 0.45);
  const X = R.xsec;
  shot('squeeze', L(5, 'then') - 0.05, (t, a, b) => {
    use(X.g, labD); const k = ease(t, L(5, 'squeeze') - 0.1, 1.0); X.set({tight: k, ring: 1, rust: 0, wrap: 0}); st.move({p: [0, 3, 17], q: [0, 3, 0], fov: 30}, {p: [0, 3, 15], q: [0, 3, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labD);
    badge('27,572 WIRES', 540, 300, 112, L(5, 'twenty-seven') - 0.1, t); badge('in each cable', 540, 410, 60, L(5, 'thousand'), t);
  });
  fx(L(5, 'squeeze') - 0.1, 'strain', 0.6); fx(L(5, 'twenty-seven'), 'pop', 0.4);
  shot('onecable', L(5, 'into') - 0.05, (t, a, b) => {
    put(); B.parts(4); st.move({p: [-TX - 2.4, 8.0, 3.6], q: [0.5, 2.4, 0.8], fov: 40}, {p: [-TX - 2, 7.7, 3.3], q: [0.5, 2.2, 0.8], fov: 40}, smooth(prog(t, a, b - a))); end(riv); badge('ONE GIANT CABLE', 540, 320, 98, L(5, 'giant') - 0.1, t);
  });
  fx(L(5, 'giant'), 'clang', 0.5); fx(L(5, 'giant') + 0.25, 'ding', 0.4);

  /* 6. hang the road, then the wind */
  const lastX = (kk) => { const i = Math.floor(kk); return i >= 0 && i < 10 ? B.pieces[[3, 12, 4, 11, 5, 10, 6, 9, 7, 8][i]].x : null; };
  shot('hangroad', L(6) - 0.06, (t, a, b) => {
    put(); const kk = 8 * prog(t, a + 0.1, b - a - 0.1); B.parts(5).set({deckK: kk}); const x = lastX(kk); if (x !== null) { barge.visible = true; barge.position.set(x, WY + 0.1, 0); }
    st.move({p: [11, 3.6, 19], q: [0, 1.6, 0], fov: 36}, {p: [9, 3.2, 17.5], q: [0, 1.5, 0], fov: 36}, smooth(prog(t, a, b - a))); end(riv); badge('HANG THE ROAD', 540, 300, 100, L(6, 'hang') - 0.05, t);
  });
  for (let i = 0; i < 5; i++) fx(L(6) + 0.3 + i * 0.5, 'clang', 0.3);
  shot('piece', L(6, 'piece') - 0.05, (t, a, b) => {
    put(); const kk = 8 + 2 * prog(t, a + 0.05, b - a - 0.45); B.parts(5).set({deckK: kk}); const x = lastX(kk); if (x !== null) { barge.visible = true; barge.position.set(x, WY + 0.1, 0); }
    const u = stand(riv, -1.7, DY, 0.3, 1.1, 1.1); if (kk >= 10) you.position.y = DY + cheer(u, t);
    st.move({p: [4.5, 2.2, 8.5], q: [0, 0.2, 0], fov: 34}, {p: [4, 2.0, 7.8], q: [0, 0.4, 0], fov: 34}, smooth(prog(t, a, b - a))); end(riv); mark(true, 810, 560, b - 0.42, t, 80);
  });
  fx(L(6, 'piece') + 0.5, 'clang', 0.5); fx(L(6, 'piece', 2) + 0.25, 'clang', 0.6); fx(L(6, 'piece', 2) + 0.4, 'ding', 0.4);
  shot('wind', L(6, 'and') - 0.05, (t, a, b) => {
    put(); B.parts(5).set({twist: 0.03 * Math.sin(t * 6)}); wind(t, clamp((t - a) * 1.5)); st.move({p: [20, 7, 22], q: [0, 3, 0], fov: 37}, {p: [10, 7, 16], q: [-TX, 5.5, 0], fov: 34}, smooth(prog(t, a, b - a)), 0.03, t); end(riv); badge('WIND!', 540, 320, 150, L(6, 'wind') - 0.1, t);
  });
  fx(L(6, 'and'), 'wind', 0.7);
  shot('nottowers', L(6, 'not') - 0.06, (t, a, b) => {
    put(); B.parts(5).set({twist: 0.06 * Math.sin(t * 6)}); wind(t); st.move({p: [-TX + 5, 6.2, 10], q: [-TX, 5, 0], fov: 36}, {p: [-TX + 4.6, 6, 9.4], q: [-TX, 5, 0], fov: 36}, smooth(prog(t, a, b - a))); end(riv); badge('NOT THE TOWERS', 540, 320, 92, a + 0.05, t); mark(true, 300, 900, a + 0.3, t, 76);
  });
  fx(L(6, 'not') + 0.3, 'pop', 0.4);
  const tw = (t, t0, amp, f = 5.2) => amp * Math.sin((t - t0) * f);
  shot('watch', L(6, 'watch') - 0.06, (t, a, b) => {
    put(); B.parts(5).set({twist: tw(t, a, 0.1 + 0.25 * prog(t, a, b - a))}); auto.visible = true; auto.scale.setScalar(0.42); auto.position.set(-1.2, DY, 0.25 * Math.sin((t - a) * 5.2)); auto.rotation.set(B.S.twist * -0.9, PI, 0);
    st.move({p: [-6.5, 1.9, 0.3], q: [0, 0.3, 0], fov: 40}, {p: [-6.2, 1.7, 0.3], q: [0, 0.3, 0], fov: 40}, smooth(prog(t, a, b - a)), 0.02, t); end(riv); badge('THE ROAD!', 540, 330, 130, L(6, 'road', 2) - 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(6, 'watch'), 'groan', 0.7); fx(L(6, 'watch') + 0.1, 'wind', 0.5);

  /* 7. Tacoma Narrows, 1940 */
  shot('tacoma', L(7) - 0.06, (t, a, b) => {
    put(); B.parts(5).set({twist: tw(t, L(6, 'watch'), 0.42)}); wind(t); st.move({p: [13, 3.6, 15], q: [0, 0.9, 0], fov: 36}, {p: [12, 3.2, 14], q: [0, 0.8, 0], fov: 36}, smooth(prog(t, a, b - a)), 0.02, t); end(riv);
    badge('1940', 540, 290, 170, a + 0.15, t); badge('TACOMA NARROWS', 540, 430, 84, L(7, 'tacoma') - 0.1, t, {color: '#FFD23F'});
  });
  fx(L(7) + 0.1, 'groan', 0.6); fx(L(7, 'tacoma'), 'creak', 0.5);
  const T0 = L(7, 'apart') - 0.25;
  shot('tore', L(7, 'tore') - 0.06, (t, a, b) => {
    put(); B.parts(5).set({twist: tw(t, L(6, 'watch'), 0.42 + 0.3 * prog(t, a, T0 - a)) * (t < T0 ? 1 : Math.exp(-3 * (t - T0))), brk: Math.max(0, t - T0) * 1.25}); wind(t); splash(t, T0 + 0.85, 0, 0, 1.6);
    st.move({p: [18, 6, 20], q: [0, 1.4, 0], fov: 37}, {p: [17, 5.4, 19], q: [0, 0.6, 0], fov: 37}, smooth(prog(t, a, b - a)), 0.1 * Math.exp(-3 * Math.max(0, t - T0)) * (t > T0 ? 1 : 0), t); end(riv); mark(false, 540, 520, T0 + 0.5, t, 100);
  });
  fx(T0, 'crash', 0.9); fx(T0 + 0.8, 'bigsplash', 0.8);
  shot('mph', L(7, 'in', 2) - 0.05, (t, a, b) => {
    put(); B.parts(5).set({brk: 3, twist: 0.05 * Math.sin(t * 5)}); wind(t); st.move({p: [-7.5, 3.2, 9], q: [-0.6, 1.5, 0], fov: 36}, {p: [-7, 3, 8.4], q: [-0.4, 1.4, 0], fov: 36}, smooth(prog(t, a, b - a))); end(riv); badge('40 MPH WIND', 540, 310, 110, L(7, 'forty', 2) - 0.1, t);
  });
  fx(L(7, 'in', 2), 'wind', 0.6);
  shot('months', L(7, 'four') - 0.05, (t, a, b) => {
    put(); B.parts(5).set({brk: 3}); wind(t, 0.5); stand(riv, -6.3, 0, 2.4, 1.0).head.rotation.x = 0.3; st.move({p: [-17, 6, 20], q: [0, 2.2, 0], fov: 37}, {p: [-18, 6.4, 21], q: [0, 2.4, 0], fov: 37}, smooth(prog(t, a, b - a))); end(riv); badge('4 MONTHS OLD', 540, 310, 108, a + 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(7, 'four'), 'thump', 0.5);
  const D = R.deck;
  shot('thin', L(7, 'the', 2) - 0.06, (t, a, b) => {
    use(D.g, labE); D.set({truss: 0, rock: 0.05 * Math.sin((t - a) * 6) * (1 + prog(t, a, b - a)), wind: t, col: RED, through: 0});
    st.move({p: [2.5, 3.8, 22], q: [-0.3, 3.4, 0], fov: 30}, {p: [2, 3.6, 20.5], q: [-0.3, 3.4, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labE); label('SOLID SIDES', L(7, 'solid-sided') - 0.1, t, 1160, D.side, [0, -0.2, 0.7]); badge('THIN ROAD', 540, 300, 100, L(7, 'thin') - 0.1, t);
  });
  fx(L(7, 'the', 2), 'wind', 0.5); fx(L(7, 'twist') - 0.1, 'creak', 0.5);
  const curl = [1, -1].map((d) => keep(spinArrow(labE, 1.5, RED, d, {p: [0, 2.6, 1.4], r: [PI / 2, 0, 0], arc: PI * 0.9, t: 0.09})));
  shot('fed', L(7, 'and') - 0.05, (t, a, b) => {
    use(D.g, labE); const k = prog(t, a, b - a), s = Math.sin((t - a) * 6); D.set({truss: 0, rock: (0.12 + 0.32 * k) * s, wind: t, col: RED, through: 0}); curl.forEach((c, i) => { c.visible = (s > 0) === (i === 0); c.scale.setScalar(0.8 + 0.6 * k); c.userData.turn((t - a) * (i ? -3 : 3)); });
    st.move({p: [-2.6, 3.6, 21], q: [0, 3.0, 0], fov: 30}, {p: [-2, 3.4, 19.5], q: [0, 3.0, 0], fov: 30}, smooth(k), 0.02 * k, t); end(labE); badge('TWIST FEEDS TWIST', 540, 300, 88, L(7, 'fed') - 0.2, t, {color: '#ff8a8a'});
  });
  fx(L(7, 'and'), 'groan', 0.6); fx(L(7, 'fed'), 'creak', 0.5);

  /* 8. stiffening truss */
  shot('frame', L(8) - 0.06, (t, a, b) => {
    use(D.g, labB); const k = clamp(spring(t, L(8, 'deep') - 0.15, 1.8, 6), 0, 1.15); D.set({truss: k, rock: 0.25 * Math.sin((t - a) * 6) * Math.exp(-3 * Math.max(0, t - L(8, 'deep'))), wind: -1, through: 0});
    st.move({p: [3.2, 3.6, 18.5], q: [0, 3.0, 0], fov: 30}, {p: [2.6, 3.3, 17], q: [0, 2.9, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labB); badge('DEEP', 330, 300, 120, L(8, 'deep') - 0.1, t); badge('+ OPEN', 720, 300, 120, L(8, 'open') - 0.1, t, {color: '#FFD23F'});
  });
  fx(L(8, 'deep') - 0.15, 'clang', 0.6); fx(L(8, 'open'), 'pop', 0.4);
  shot('through', L(8, 'and', 2) - 0.05, (t, a, b) => {
    use(D.g, labD); D.set({truss: 1, rock: 0, wind: t, col: GRN, through: 1}); st.move({p: [-3, 3.4, 19.5], q: [0, 3.0, 0], fov: 30}, {p: [-2.4, 3.2, 18.5], q: [0, 3.0, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labD); badge('WIND GOES THROUGH', 540, 300, 84, L(8, 'wind') - 0.15, t); mark(true, 830, 1130, L(8, 'through'), t, 76);
  });
  fx(L(8, 'and', 2), 'wind', 0.4); fx(L(8, 'through') + 0.1, 'ding', 0.4);
  shot('truss', L(8, "that's") - 0.05, (t, a, b) => {
    put(); B.parts(6); wind(t, 0.6); st.move({p: [4.6, -0.5, 10.5], q: [0.3, 0.2, 0], fov: 36}, {p: [4.2, -0.6, 9.6], q: [0.3, 0.3, 0], fov: 36}, smooth(prog(t, a, b - a))); end(riv); label('STIFFENING TRUSS', L(8, 'stiffening') - 0.1, t, 420, B.pieces[9].g, [0, -0.6, 0.85]);
  });
  fx(L(8, 'stiffening'), 'ding', 0.45);

  /* 9. it still has to move */
  shot('move', L(9) - 0.06, (t, a, b) => {
    put(); B.parts(6).set({sway: 0.25 * Math.sin(t * 2.2), bob: 0.12 * Math.sin(t * 3.1)}); auto.visible = true; auto.scale.setScalar(0.42); auto.position.set(lerp(-6, 3, prog(t, a, b - a)), DY, 0.35); auto.rotation.set(0, PI, 0);
    st.move({p: [21, 6.5, 21], q: [0, 2.6, 0], fov: 37}, {p: [19.5, 6, 20], q: [0, 2.5, 0], fov: 37}, smooth(prog(t, a, b - a))); end(riv); badge('IT HAS TO MOVE', 540, 300, 96, L(9, 'still') - 0.1, t);
  });
  fx(L(9), 'creak', 0.4); fx(L(9, 'move'), 'pop', 0.35);
  shot('bend', L(9, 'golden') - 0.06, (t, a, b) => {
    put(); const s = 1.25 * Math.sin((t - a) * 1.7) * ease(t, a, 0.6); B.parts(6).set({sway: s}); wind(t, 0.7); st.look([0, lerp(33, 31, prog(t, a, b - a)), 0.01], [0, 0, 0], 31, PI / 2); end(riv);
    badge('GOLDEN GATE', 540, 260, 92, a + 0.1, t); const k = clamp(spring(t, L(9, 'twenty-eight') - 0.1, 2.4, 8), 0, 1.2); if (k > 0.01) O.pill('UP TO 27.7 FT SIDEWAYS', 540, 1180, 70, {scale: k});
    const m = st.px(new THREE.Vector3(0, DY, s)), m0 = st.px(new THREE.Vector3(0, DY, 0)); if (Math.abs(m[0] - m0[0]) > 12 && t > L(9, 'bend')) { const c = O.c; c.save(); c.strokeStyle = '#FFD23F'; c.lineWidth = 10; c.setLineDash([18, 14]); c.beginPath(); c.moveTo(m0[0], m0[1] - 260); c.lineTo(m0[0], m0[1] + 260); c.stroke(); c.restore(); }
  });
  fx(L(9, 'golden'), 'whoosh', 0.4); fx(L(9, 'bend'), 'groan', 0.5); fx(L(9, 'twenty-eight'), 'pop', 0.4);
  const jt = (t, a, b) => { put(); B.parts(7).set({grow: 0.09 * Math.sin((t - L(9, 'so')) * 2.6)}); auto.visible = true; auto.scale.setScalar(0.42); auto.position.set(lerp(0.5, 6.5, prog(t, L(9, 'so') + 0.3, 3.2)), DY, 0.35); auto.rotation.set(0, PI, 0); };
  shot('bearings', L(9, 'so') - 0.05, (t, a, b) => {
    jt(t, a, b); st.move({p: [TX - 2.6, -1.25, 3.6], q: [TX - 0.3, -0.7, 0], fov: 34}, {p: [TX - 2.3, -1.3, 3.2], q: [TX - 0.3, -0.7, 0], fov: 34}, smooth(prog(t, a, b - a))); end(riv); label('BEARINGS', L(9, 'bearings') - 0.1, t, 1230, B.root, [TX - 0.3, -0.8, 0.75]);
  });
  fx(L(9, 'so') + 0.2, 'slide', 0.4); fx(L(9, 'bearings'), 'click', 0.5);
  shot('joints', L(9, 'and', 2) - 0.05, (t, a, b) => {
    jt(t, a, b); st.move({p: [TX - 3.2, 3.0, 0.25], q: [TX + 0.05, 0.1, 0], fov: 34}, {p: [TX - 2.8, 2.7, 0.2], q: [TX + 0.05, 0.1, 0], fov: 34}, smooth(prog(t, a, b - a))); end(riv); label('SLIDING JOINT', L(9, 'sliding') - 0.1, t, 400, B.root, [TX + 0.05, DY + 0.03, 0.5]);
  });
  fx(L(9, 'sliding'), 'ding', 0.4); fx(L(9, 'and', 2), 'slide', 0.35);

  /* 10. rain gets between the wires */
  shot('rain', L(10) - 0.06, (t, a, b) => {
    use(X.g, labG); X.set({tight: 1, ring: 0, rust: 0, wrap: 0, rain: t - a}); st.move({p: [0, 3.4, 17], q: [0, 3.2, 0], fov: 30}, {p: [0, 3.2, 15], q: [0, 3, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labG); badge('RAIN SNEAKS IN', 540, 300, 96, L(10, 'sneaks') - 0.1, t);
  });
  fx(L(10), 'trickle', 0.6); fx(L(10, 'between'), 'trickle', 0.5);
  shot('rust', L(10, 'and') - 0.05, (t, a, b) => {
    use(X.g, labG); X.set({tight: 1, ring: 0, rust: prog(t, a + 0.2, b - a - 0.4), wrap: 0, rain: 9}); st.move({p: [1.2, 3.2, 12.5], q: [0, 3, 0], fov: 30}, {p: [0.8, 3, 11], q: [0, 3, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labG); badge('RUST FROM INSIDE', 540, 300, 90, L(10, 'rust') - 0.1, t, {color: '#ffb27a'});
  });
  fx(L(10, 'rust'), 'shiver', 0.5); fx(L(10, 'inside'), 'crack', 0.35);
  shot('nobody', L(10, 'where') - 0.05, (t, a, b) => {
    put(); B.parts(7); const u = stand(riv, 0.4, DY, 0.2, 0.5, 1.0); u.head.rotation.x = -0.5; u.armR.rotation.set(-2.4, 0, 0.3);
    st.move({p: [3.6, 2.6, 6.5], q: [0.3, 1.3, 0.8], fov: 34}, {p: [3.2, 2.4, 6], q: [0.3, 1.3, 0.8], fov: 34}, smooth(prog(t, a, b - a))); end(riv); badge('LOOKS FINE...', 540, 300, 100, L(10, 'nobody') - 0.1, t); badge('?', 790, 640, 200, L(10, 'see') - 0.1, t, {rot: 0.2, color: '#FFD23F'});
  });
  fx(L(10, 'nobody'), 'bendup', 0.45);

  /* 11. seal it and pump dry air through */
  shot('seal', L(11) - 0.06, (t, a, b) => {
    use(X.g, labA); X.set({tight: 1, ring: 0, rust: 0.45, wrap: clamp(spring(t, L(11, 'seal') - 0.15, 2, 7), 0, 1.12), rain: 9}); st.move({p: [0, 3.2, 15], q: [0, 3, 0], fov: 30}, {p: [0, 3.2, 16.5], q: [0, 3, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labA);
    badge('NEWER BRIDGES', 540, 300, 92, L(11, 'newer') - 0.1, t); label('SEALED WRAP', L(11, 'seal') + 0.2, t, 1200, X.wrap, [1.4, -1.4, 0.3]);
  });
  fx(L(11, 'seal') - 0.15, 'snap', 0.7); fx(L(11, 'seal'), 'pop', 0.4);
  const A2 = R.air;
  shot('dryair', L(11, 'and') - 0.05, (t, a, b) => {
    use(A2.g, labF); A2.set(t - a); st.move({p: [0, 2.2, 28], q: [0, 1.6, 0], fov: 30}, {p: [0, 2, 26], q: [0, 1.5, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labF); badge('DRY AIR IN', 330, 330, 80, L(11, 'dry') - 0.1, t, {color: '#bfe9ff'}); badge('DAMP AIR OUT', 740, 1150, 70, L(11, 'through') - 0.1, t);
  });
  fx(L(11, 'and'), 'fan', 0.6); fx(L(11, 'dry'), 'hiss', 0.4);
  const G = R.gauge;
  shot('forty', L(11, 'below') - 0.05, (t, a, b) => {
    use(G.g, labC); G.set(lerp(86, 37, ease(t, a + 0.1, 1.3))); st.move({p: [0, 3.2, 19], q: [0, 3.2, 0], fov: 30}, {p: [0, 3.2, 17.5], q: [0, 3.2, 0], fov: 30}, smooth(prog(t, a, b - a))); end(labC);
    badge('BELOW 40% HUMIDITY', 540, 290, 82, L(11, 'forty') - 0.1, t); if (t > L(11, 'steel')) O.pill('STEEL BARELY RUSTS', 540, 1300, 74, {scale: clamp(spring(t, L(11, 'steel'), 2.4, 8), 0, 1.2), bg: '#35c26b', color: '#fff'});
  });
  fx(L(11, 'below'), 'slide', 0.4); fx(L(11, 'steel'), 'ding', 0.45);
  const dryShot = (t) => { put(); B.parts(8).set({fan: t * 12}); };
  shot('yes', L(11, 'yes') - 0.08, (t, a, b) => {
    dryShot(t); const u = stand(riv, -TX + 0.75, WY + 0.7, 1.3, 0.25, 0.9); u.armL.rotation.z = -0.9; u.armR.rotation.z = 0.9; st.move({p: [-TX + 1.6, WY + 1.9, 6.2], q: [-TX + 0.3, WY + 1.2, 1.3], fov: 32}, {p: [-TX + 1.5, WY + 1.8, 5.8], q: [-TX + 0.3, WY + 1.2, 1.3], fov: 32}, smooth(prog(t, a, b - a))); end(riv); badge('YES.', 540, 330, 170, a + 0.08, t);
  });
  fx(L(11, 'yes'), 'pop', 0.5); fx(L(11, 'yes') + 0.1, 'fan', 0.4);
  shot('dehum', L(11, 'your') - 0.05, (t, a, b) => {
    dryShot(t); stand(riv, -TX + 0.75, WY + 0.7, 1.3, 0.25, 0.9); st.move({p: [1.5, 2.6, 13], q: [-TX + 0.4, 1.6, 0.8], fov: 36}, {p: [2.2, 3, 14.5], q: [-TX + 0.5, 2.2, 0.8], fov: 36}, smooth(prog(t, a, b - a))); end(riv); label('DEHUMIDIFIER', L(11, 'dehumidifier') - 0.12, t, 1250, B.dry, [0, 0.4, 0.3]);
  });
  fx(L(11, 'dehumidifier'), 'ding', 0.5);

  /* 12. somebody walks up the cables */
  const onCable = (t, x) => { const p = B.cpt(x, 1), q = B.cpt(x - 0.1, 1); const u = stand(B.root.parent, p[0], p[1] + 0.14 + walk(you.userData, t), p[2], -PI / 2, 0.8); walk(u, t); return p; };
  shot('walk', L(12) - 0.06, (t, a, b) => {
    put(dusk); B.parts(8).set({fan: t * 12}); onCable(t, lerp(-0.6, -1.2, prog(t, a, b - a))); st.move({p: [22, 7, 22], q: [0, 2.8, 0], fov: 37}, {p: [20, 6.6, 20], q: [-0.4, 2.8, 0], fov: 36}, smooth(prog(t, a, b - a))); end(dusk); put(riv);
  });
  fx(L(12), 'whoosh', 0.4);
  shot('walk2', L(12, 'walk') - 0.06, (t, a, b) => {
    put(dusk); B.parts(8); const p = onCable(t, lerp(-1.2, -2.3, prog(t, a, b - a))); st.look([p[0] + 2.6, p[1] + 1.5, p[2] + 5.4], [p[0] - 0.2, p[1] + 0.5, p[2]], 32); end(dusk); put(riv); badge("THAT'S A REAL JOB", 540, 310, 92, L(12, 'check') - 0.25, t);
  });
  fx(L(12, 'walk'), 'tick', 0.4); fx(L(12, 'walk') + 0.35, 'tick', 0.4); fx(L(12, 'walk') + 0.7, 'tick', 0.4); fx(L(12, 'walk') + 1.05, 'tick', 0.4); fx(L(12, 'check'), 'ding', 0.45);

  /* 13. rewind into the loop */
  shot('rewind', L(13) - 0.06, (t, a, b) => {
    put(); const k = prog(t, a + 0.1, b - a - 0.25), n = Math.max(0, Math.round(8 * (1 - k * 1.25))); B.parts(n); if (n === 0) { const e = clamp((k - 0.8) / 0.2); B.set({plankN: NP * (1 - e), draw: 1 - e}); stand(riv, -6.5, 0, 2.2, 1.2); }
    st.move(WIDE, HOOK[0], smooth(k)); end(riv); const c = O.c; c.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 5; i++) c.fillRect(0, ((t * 900 + i * 400) % 2100) - 100, 1080, 26);
  });
  fx(L(13) + 0.1, 'rewind', 0.7);
  return F.done();
};
