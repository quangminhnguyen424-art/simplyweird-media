// "If you build a skyscraper, don't forget the giant ball": every shot is keyed to a spoken word.
import {THREE, clamp, lerp, prog, smooth, ease, spring, rnd, mesh, group, box, ball, cyl, arrow} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {worker} from '../2026-12-24-build-a-concrete-truck/sets.js';
import {studio} from '../2026-12-31-build-an-excavator/sets.js';
import {makeTower, city, N, FH, TW, TD, HT, BALLY, RED, GRN} from './tower.js';
import {rigs} from './rigs.js';

export const build = (st, words) => {
  const PI = Math.PI, V = (x, y, z) => new THREE.Vector3(x, y, z);
  /* ---------- places ---------- */
  const town = st.scene('#58b6f5', '#e6f6ff', {horizon: 0.6, area: 16}); city(town);
  const storm = st.scene('#2f3750', '#8791ab', {horizon: 0.75, area: 16, sun: 0xaab4d0, power: 1.1, hemi: 1.0, sky: 0xc6cde0}); city(storm, {ground: 0x6f9a68, cloud: 0x59617a});
  const lab = (a, b, c, fy = 0) => studio(st, a, b, c, fy);
  const labA = lab('#c9772b', '#ffc46b', 0xe08f3c), labB = lab('#1f6f8b', '#4fb3bf', 0x2f8a9c), labC = lab('#3f2f5c', '#7b62b8', 0x54407c, -9), labD = lab('#23796b', '#63c7a6', 0x36947f), labE = lab('#2b4f9e', '#6fa0ea', 0x3f6cc0), labF = lab('#8a3560', '#e07a8f', 0xb04f72), labG = lab('#12586e', '#3fa0b5', 0x1f7088), labH = lab('#5a4fa8', '#8f7be0', 0x6a5fc0), labI = lab('#7a4a22', '#e0a060', 0xa8703a);
  const T = makeTower(town), ex = [], keep = (o) => { ex.push(o); return o; };
  const put = (scene = town) => { if (T.root.parent !== scene) scene.add(T.root); T.root.visible = true; st.sunAt(scene, 0, 5, 0); };
  const use = (g, scene, y = 2) => { if (g.parent !== scene) scene.add(g); g.visible = true; st.sunAt(scene, 0, y, 0); return g; };
  const F = makeFilm(st, words, {z0: 1, reset: () => { ex.forEach((o) => (o.visible = false)); T.root.visible = false; }});
  const {O, L, shot, fx, label, badge} = F;
  const end = (s) => { st.draw(s); st.vignette(); };
  const mark = (ok, x, y, k0, t, r = 70) => O.mark(ok, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.2));
  const pill = (s, x, y, size, k0, t, o = {}) => O.pill(s, x, y, size, {...o, scale: clamp(spring(t, k0, 2.4, 8), 0, 1.15)});
  const cam = (a, b, t, s, e) => st.move(a, b, smooth(prog(t, s, e - s)), 0, t);
  const R = rigs(keep);

  /* ---------- cast and props ---------- */
  const you = keep(worker(town));
  const pose = (w) => { const u = w.userData; u.top.position.y = 0.6; u.top.rotation.set(0, 0, 0); u.head.rotation.set(0, 0, 0); u.armL.rotation.set(0, 0, -0.12); u.armR.rotation.set(0, 0, 0.12); return u; };
  const stand = (scene, x, y, z, ry = 0, s = 1, w = you) => { if (w.parent !== scene) scene.add(w); w.visible = true; w.position.set(x, y, z); w.rotation.set(0, ry, 0); w.scale.setScalar(s); return pose(w); };
  const cheer = (u, t) => { u.armL.rotation.z = -2.6; u.armR.rotation.z = 2.6; return 0.16 * Math.abs(Math.sin(t * 9)); };
  const minis = [0x4f9be8, 0x35c26b, 0xe07a8f, 0xffd23f].map((c) => keep(worker(town, c)));
  const streaks = [...Array(24)].map((_, i) => keep(mesh(box(1.6 + rnd(i) * 1.6, 0.05, 0.05, 0.02), 0xffffff, {parent: town, line: 0, shadow: false, glow: 0.5})));
  const wind = (t, scene, on = 1) => streaks.forEach((m, i) => { if (m.parent !== scene) scene.add(m); m.visible = i < 24 * on; m.position.set(-11 + ((t * 16 + rnd(i * 7) * 22) % 22), 3.5 + rnd(i * 5) * 8.5, -2 + rnd(i * 3) * 5); });
  const rain = (t) => { const c = O.c; c.save(); c.strokeStyle = 'rgba(220,235,255,.5)'; c.lineWidth = 4; c.lineCap = 'round'; for (let i = 0; i < 70; i++) { const x = (rnd(i) * 1500 + t * 500) % 1300 - 100, y = (rnd(i * 3) * 2100 + t * 2600) % 2100 - 100; c.beginPath(); c.moveTo(x, y); c.lineTo(x + 22, y + 80); c.stroke(); } c.restore(); };
  /** Yellow measuring line between two world points, with a pill. */
  const dim = (a, b, txt, k, dy = -90, size = 70) => { if (k <= 0.01) return; const c = O.c, pa = st.px(a), pb = st.px(b), e = clamp(k), bx = lerp(pa[0], pb[0], e), by = lerp(pa[1], pb[1], e); c.save(); c.lineCap = 'round'; for (const [w, col] of [[20, '#1b1830'], [9, '#FFD23F']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(pa[0], pa[1]); c.lineTo(bx, by); c.moveTo(pa[0], pa[1] - 30); c.lineTo(pa[0], pa[1] + 30); c.moveTo(bx, by - 30); c.lineTo(bx, by + 30); c.stroke(); } c.restore(); O.pill(txt, (pa[0] + pb[0]) / 2, (pa[1] + pb[1]) / 2 + dy, size, {scale: clamp(k * 1.2, 0, 1)}); };
  const FRONT = {p: [0, 5.6, 26], q: [0, 5.5, 0], fov: 30}, EXT = {p: [14, 6.5, 27], q: [0, 5.3, 0], fov: 31}, EXT2 = {p: [11, 5.5, 25], q: [0, 5.1, 0], fov: 31};

  /* 0. stack a hundred floors */
  shot('hook', 0, (t, a, b) => {
    put(); T.parts(0).set({floors: 0.01 + N * prog(t, 0.1, L(0, 'and') - 0.3)}); cam(EXT, EXT2, t, 0, b); end(town);
    O.text('IF YOU BUILD A', 540, 250, 78); O.text('SKYSCRAPER', 540, 370, 132, {scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2), color: '#FFD23F'}); badge("don't forget the giant ball", 540, 500, 60, 0.9, t);
  });
  fx(0.1, 'whoosh', 0.5); for (let i = 0; i < 8; i++) fx(0.25 + i * 0.26, 'brick', 0.4);
  shot('hero0', L(0, 'and') - 0.05, (t, a, b) => {
    put(); T.parts(0); const u = stand(town, 3.2, 0, 3.4, -0.4, 1.3); you.position.y = cheer(u, t); st.move({p: [9, 2.2, 17], q: [0.8, 4.6, 0], fov: 42}, {p: [8, 2, 16], q: [0.8, 4.8, 0], fov: 42}, smooth(prog(t, a, b - a))); end(town); badge('DONE?', 540, 330, 130, L(0, 'skyscraper') - 0.1, t);
  });
  fx(L(0, 'skyscraper') + 0.2, 'ding', 0.5);

  /* 1. brick walls -> steel skeleton + curtain wall */
  shot('brick', L(1) - 0.06, (t, a, b) => {
    use(R.wall.g, labA, 4); R.wall.set(16, ease(t, a + 0.5, 1.4)); R.wall.man.visible = false; cam({p: [0, 4.4, 25], q: [0, 4.2, 0], fov: 30}, {p: [0, 4, 22.5], q: [0, 3.8, 0], fov: 30}, t, a, b); end(labA);
    badge('OLD BRICK TOWER', 540, 300, 92, a + 0.3, t); label('WALLS CARRY IT ALL', L(1, 'walls') - 0.1, t, 1180, V(-1.7, 1.2, 0.4));
  });
  fx(L(1), 'whoosh', 0.45); fx(L(1, 'bottom'), 'strain', 0.4); fx(L(1, 'carry'), 'groan', 0.4);
  shot('chicago', L(1, 'in', 2) - 0.05, (t, a, b) => {
    put(); T.parts(0).set({floors: 16}); cam({p: [12, 5, 24], q: [0, 4.2, 0], fov: 32}, {p: [10.5, 4.6, 22.5], q: [0, 4.2, 0], fov: 32}, t, a, b); end(town); pill('CHICAGO, 1891', 540, 300, 84, a + 0.15, t); pill('16 FLOORS OF BRICK', 540, 1180, 68, L(1, 'sixteen') - 0.05, t);
  });
  fx(L(1, 'in', 2), 'pop', 0.4); fx(L(1, 'sixteen'), 'tick', 0.4);
  shot('sixfeet', L(1, 'walls', 2) - 0.05, (t, a, b) => {
    use(R.wall.g, labA, 1); R.wall.set(16, 0); R.wall.man.visible = true; cam({p: [-1.2, 1.5, 9.5], q: [-1.45, 0.9, 0], fov: 34}, {p: [-1.3, 1.2, 7.6], q: [-1.5, 0.75, 0], fov: 34}, t, a, b); end(labA);
    dim(V(-2.1, 0.25, 0.4), V(-1.1, 0.25, 0.4), '6 FT THICK', prog(t, L(1, 'six') - 0.1, 0.4), -150, 78);
  });
  fx(L(1, 'six'), 'thump', 0.6); fx(L(1, 'base'), 'brick', 0.4);
  shot('skeleton', L(1, 'so') - 0.05, (t, a, b) => {
    put(); T.parts(1).set({roof: false, floors: 0.01 + N * prog(t, a + 0.15, b - a - 0.7)}); cam(EXT, EXT2, t, a, b); end(town); label('STEEL SKELETON', L(1, 'skeleton') - 0.25, t, 1200, T.fl[4].g, [1.5, 0.3, 1.1]);
  });
  for (let i = 0; i < 6; i++) fx(L(1, 'so') + 0.2 + i * 0.36, 'clang', 0.4);
  shot('curtain', L(1, 'hang') - 0.3, (t, a, b) => {
    put(); T.parts(1).set({glass: prog(t, a + 0.25, b - a - 0.6)}); cam({p: [9, 3.5, 20], q: [0, 4.4, 0], fov: 36}, {p: [10.5, 5.5, 23], q: [0, 5.1, 0], fov: 34}, t, a, b); end(town); badge('LIKE CURTAINS', 540, 300, 100, L(1, 'curtains') - 0.2, t);
  });
  fx(L(1, 'hang'), 'whoosh', 0.45); fx(L(1, 'thin'), 'tick', 0.3); fx(L(1, 'curtains'), 'whoosh', 0.35);
  shot('cwall', L(1, "that's") - 0.05, (t, a, b) => {
    put(); T.parts(2); const u = stand(town, 3.4, 0, 3.4, -0.5, 1.2); you.position.y = cheer(u, t); cam(EXT2, EXT, t, a, b); end(town); label('CURTAIN WALL', L(1, 'curtain') - 0.1, t, 1230, T.fl[9].g, [0.6, 0.3, 1.15]);
  });
  fx(L(1, 'curtain'), 'ding', 0.5);

  /* 2. soft ground -> piles */
  shot('weight', L(2) - 0.06, (t, a, b) => {
    put(); const k = ease(t, a + 0.5, 1.6); T.parts(2).set({sink: 0.5 * k, tilt: 0.035 * k}); cam({p: [8, 1.4, 15], q: [0, 4.6, 0], fov: 46}, {p: [7, 1.2, 13.5], q: [0, 4.4, 0], fov: 46}, t, a, b); end(town); badge('ALL THAT WEIGHT', 540, 300, 94, a + 0.35, t); if (t > a + 0.5) O.text('↓', 540, 520 + 60 * Math.abs(Math.sin(t * 6)), 240, {color: '#ff6b6b'}); mark(false, 800, 1150, L(2, 'patch') - 0.1, t, 84);
  });
  fx(L(2), 'whoosh', 0.4); fx(L(2, 'weight'), 'rumble', 0.5); fx(L(2, 'patch'), 'groan', 0.5);
  shot('sponge', L(2, 'and') - 0.05, (t, a, b) => {
    use(R.sponge.g, labB, 1); const hit = L(2, 'squeezes') - 0.05, f = 5 * (1 - prog(t, a + 0.1, hit - a - 0.1)) ** 2, k = clamp(spring(t, hit, 2.2, 5), 0, 1.15); R.sponge.set(k, f); cam({p: [1.5, 3.2, 13], q: [0, 1.5, 0], fov: 34}, {p: [1, 2.8, 11.5], q: [0, 1.4, 0], fov: 34}, t, a, b); end(labB); badge('LIKE A SPONGE', 540, 320, 100, L(2, 'sponge') - 0.25, t); pill('SOFT SOIL', 540, 1190, 70, a + 0.2, t);
  });
  fx(L(2, 'squeezes'), 'thump', 0.6); fx(L(2, 'squeezes') + 0.05, 'boing', 0.35);
  shot('piles', L(2, 'so') - 0.05, (t, a, b) => {
    use(R.soil.g, labC, 0); const k = prog(t, a + 0.35, b - a - 0.6); R.soil.set({len: [4.7 * k]}); cam({p: [0, -0.2, 26], q: [0, -0.6, 0], fov: 30}, {p: [0, -0.8, 24], q: [0, -1.1, 0], fov: 30}, t, a, b); end(labC); label('PILES', L(2, 'piles') - 0.1, t, 1210, V(-1.35, -1.6, 0.6)); pill('SOFT SOIL', 250, st.px(V(-4, -1.9, 0.4))[1], 54, a + 0.2, t, {bg: '#fff'});
  });
  for (let i = 0; i < 5; i++) fx(L(2, 'so') + 0.35 + i * 0.42, 'pile', 0.55);
  shot('rock', L(2, 'down') - 0.05, (t, a, b) => {
    use(R.soil.g, labC, -3); R.soil.set({len: [4.7]}); cam({p: [0, -3.2, 13], q: [0, -3.8, 0], fov: 36}, {p: [0, -3.5, 11.5], q: [0, -4, 0], fov: 36}, t, a, b); end(labC); label('ROCK', L(2, 'rock') - 0.1, t, 1230, V(2.6, -5, 0.4)); mark(true, 820, 420, L(2, 'rock') + 0.15, t, 84);
  });
  fx(L(2, 'rock'), 'clang', 0.5); fx(L(2, 'rock') + 0.15, 'ding', 0.4);
  shot('grip', L(2, 'or') - 0.05, (t, a, b) => {
    use(R.soil.g, labC, -1); R.soil.set({len: [2.9], grip: ease(t, L(2, 'soil', 2) - 0.2, 0.4) * (0.85 + 0.15 * Math.sin(t * 10))}); cam({p: [0, -0.8, 17], q: [0, -1.4, 0], fov: 34}, {p: [0, -1, 15.5], q: [0, -1.5, 0], fov: 34}, t, a, b); end(labC); badge('OR THE SOIL GRIPS THEM', 540, 300, 76, L(2, 'grip') - 0.3, t);
  });
  fx(L(2, 'or'), 'whoosh', 0.4); fx(L(2, 'grip'), 'tick', 0.35);

  /* 3. wind -> core */
  shot('wind', L(3) - 0.06, (t, a, b) => {
    put(); T.parts(2).set({sway: 0.55 * ease(t, a + 0.4, 0.8) * (0.75 + 0.25 * Math.sin(t * 5))}); wind(t, town); cam(EXT, EXT2, t, a, b); end(town); badge('WIND', 300, 420, 130, L(3, 'wind') - 0.1, t);
  });
  fx(L(3), 'wind', 0.6); fx(L(3, 'sideways'), 'groan', 0.45);
  shot('ruler', L(3, 'and') - 0.05, (t, a, b) => {
    use(R.ruler.g, labD, 5); const k = ease(t, a + 0.25, 0.7); R.ruler.set(2.6 * k * (0.85 + 0.15 * Math.sin(t * 7)), k); cam({p: [0.9, 5.4, 26], q: [0.9, 5.2, 0], fov: 30}, {p: [1.1, 5.2, 24], q: [1.1, 5, 0], fov: 30}, t, a, b); end(labD); badge('LIKE A RULER', 540, 300, 100, L(3, 'ruler') - 0.2, t);
  });
  fx(L(3, 'bends'), 'wobble', 0.5); fx(L(3, 'ruler'), 'twang', 0.4);
  shot('tube', L(3, 'so') - 0.05, (t, a, b) => {
    put(labE); T.parts(2).set({front: false, core: prog(t, a + 0.3, b - a - 0.6)}); cam(FRONT, {p: [0, 5.6, 24], q: [0, 5.5, 0], fov: 30}, t, a, b); end(labE); badge('CONCRETE TUBE', 540, 290, 92, L(3, 'concrete') - 0.1, t);
  });
  fx(L(3, 'so'), 'whoosh', 0.4); fx(L(3, 'thick'), 'slosh', 0.5); fx(L(3, 'tube'), 'slosh', 0.4);
  shot('tied', L(3, 'with') - 0.05, (t, a, b) => {
    put(labE); T.parts(3).set({front: false}); cam({p: [3.5, 6.6, 11], q: [0.2, 5.9, 0], fov: 38}, {p: [3, 6.2, 9.5], q: [0.2, 5.8, 0], fov: 38}, t, a, b); end(labE); label('EVERY FLOOR TIED IN', L(3, 'every') - 0.1, t, 1220, T.fl[10].g, [0.75, 0.06, 0.6]);
  });
  fx(L(3, 'tied'), 'clang', 0.45); fx(L(3, 'tied') + 0.25, 'clang', 0.35);
  shot('core', L(3, "that's") - 0.05, (t, a, b) => {
    put(labE); T.parts(3).set({front: false}); cam({p: [0, 6.5, 22], q: [0, 6, 0], fov: 30}, {p: [0, 6.2, 20], q: [0, 5.8, 0], fov: 30}, t, a, b); end(labE); label('CORE', L(3, 'core') - 0.1, t, 1220, T.fl[9].g, [0, 0.3, 0.5], 80);
  });
  fx(L(3, 'core'), 'ding', 0.5);
  shot('spine', L(3, 'spine') - 0.25, (t, a, b) => {
    put(); T.parts(3).set({sway: 0.06 * Math.sin(t * 5)}); wind(t, town); cam(EXT2, EXT, t, a, b); end(town); badge('THE SPINE', 540, 300, 110, L(3, 'spine') - 0.05, t); mark(true, 830, 520, L(3, 'building') - 0.1, t, 84);
  });
  fx(L(3, 'spine') - 0.2, 'wind', 0.4);

  /* 4. elevators and sky lobbies */
  shot('how', L(4) - 0.06, (t, a, b) => {
    put(); T.parts(3); minis.forEach((m, i) => { const u = stand(town, 1.6 + i * 0.9, 0, 3.4 + (i % 2) * 0.7, -0.5, 0.75, m); u.head.rotation.x = -0.6; });
    cam({p: [6.5, 1.6, 12], q: [0.8, 3.6, 0], fov: 52}, {p: [6, 1.4, 11], q: [0.8, 4.4, 0], fov: 52}, t, a, b); end(town); const p = st.px(T.fl[18].g, [0, 0, 1.1]); pill('FLOOR 90?', clamp(p[0] + 200, 300, 800), clamp(p[1], 260, 700), 84, L(4, 'floor') - 0.1, t);
  });
  fx(L(4), 'whoosh', 0.4); fx(L(4, 'floor'), 'pop', 0.45);
  shot('stairs', L(4, 'not') - 0.05, (t, a, b) => {
    use(R.stairs.g, labF, 3); const s = R.stairs.at(0.12 + 0.45 * prog(t, a, b - a)), u = stand(labF, s[0], s[1] + 0.05 * Math.abs(Math.sin(t * 9)), s[2], s[3], 0.62); u.top.rotation.x = 0.35; u.armL.rotation.x = 0.7 * Math.sin(t * 9); u.armR.rotation.x = -0.7 * Math.sin(t * 9);
    st.look([0.6, s[1] + 2.2, 13], [0, s[1] + 1.4, 0], 36); end(labF); badge('1,800 STEPS', 540, 300, 104, a + 0.25, t); mark(false, 840, 470, L(4, 'stairs') - 0.05, t, 80);
  });
  for (let i = 0; i < 4; i++) fx(L(4, 'not') + 0.1 + i * 0.3, 'tick', 0.4); fx(L(4, 'stairs'), 'wobble', 0.35);
  shot('elev', L(4, 'put') - 0.3, (t, a, b) => {
    put(labE); const k = ease(t, a + 0.3, b - a - 0.6); T.parts(4).set({front: false, car: [0.15 + (HT - 1.2) * k, 0, 0]}); cam(FRONT, {p: [0, 5.6, 23], q: [0, 5.5, 0], fov: 30}, t, a, b); end(labE); label('ELEVATORS', L(4, 'elevators') - 0.1, t, 1230, T.cars[0], [0, 0, 0.1]);
  });
  fx(L(4, 'put'), 'whoosh', 0.4); fx(L(4, 'core') - 0.1, 'elevator', 0.55);
  shot('eat', L(4, 'but') - 0.05, (t, a, b) => {
    put(labE); const k = ease(t, a + 0.4, b - a - 1.4); T.parts(4).set({front: false, eat: k, car: [0.2 + 4 * ((t * 0.6) % 1), 0.2 + 6 * ((t * 0.5 + 0.4) % 1), 0.2 + 5 * ((t * 0.7 + 0.7) % 1)]}); cam({p: [0, 5.6, 23], q: [0, 5.5, 0], fov: 30}, FRONT, t, a, b); end(labE); badge('HALF THE BUILDING?', 540, 290, 86, L(4, 'eat') - 0.15, t); mark(false, 840, 450, L(4, 'half') + 0.1, t, 80);
  });
  fx(L(4, 'enough'), 'strain', 0.4); fx(L(4, 'eat'), 'thump', 0.4); fx(L(4, 'half') + 0.1, 'wobble', 0.35);
  const LOB = 10 * FH + 0.1;
  shot('express', L(4, 'so', 2) - 0.05, (t, a, b) => {
    put(labE); const k = ease(t, L(4, 'express') - 0.15, 0.9); T.parts(4).set({front: false, car: [0.15 + (LOB - 0.15) * k, LOB, 0]}); cam({p: [0, 4, 22], q: [0, 3.6, 0], fov: 32}, {p: [0, 5.2, 20], q: [0, 4.9, 0], fov: 32}, t, a, b); end(labE); pill('EXPRESS', 250, 330, 84, L(4, 'express') - 0.1, t); label('SKY LOBBY', L(4, 'sky') - 0.1, t, 1230, T.fl[10].g, [-1, 0.1, 1.1]);
  });
  fx(L(4, 'express') - 0.1, 'whoosh', 0.6); fx(L(4, 'sky'), 'elevator', 0.5);
  shot('change', L(4, 'then') - 0.05, (t, a, b) => {
    put(labE); const k = ease(t, a + 0.35, b - a - 0.6); T.parts(4).set({front: false, car: [LOB - (LOB - 0.15) * k, LOB + (HT - 1.2 - LOB) * k, 0]}); cam({p: [0, 6.6, 22], q: [0, 6.3, 0], fov: 32}, {p: [0, 7.4, 21], q: [0, 7.2, 0], fov: 32}, t, a, b); end(labE); pill('LOCAL', 800, 330, 84, a + 0.2, t, {bg: '#7be39c'}); badge('LIKE CHANGING TRAINS', 540, 1200, 74, L(4, 'like') - 0.1, t);
  });
  fx(L(4, 'then'), 'pop', 0.4); fx(L(4, 'trains'), 'ding', 0.45);

  /* 5. water in pressure zones */
  shot('water', L(5) - 0.06, (t, a, b) => {
    put(labG); const k = ease(t, a + 0.3, 1.0); T.parts(4).set({front: false, pipe: true, pumps: 0, water: 2.7 * k + 0.12 * Math.sin(t * 9) * k}); cam(FRONT, {p: [0.5, 5.4, 23], q: [0.5, 5.3, 0], fov: 30}, t, a, b); end(labG); label('CITY PRESSURE', L(5, 'pressure') - 0.3, t, 1250, V(0.75, 2.7, 0.7)); badge("CAN'T REACH THE TOP", 540, 290, 82, L(5, "can't") - 0.1, t); mark(false, 850, 440, L(5, 'top') - 0.05, t, 76);
  });
  fx(L(5), 'whoosh', 0.4); fx(L(5, 'water'), 'trickle', 0.5); fx(L(5, 'top'), 'wobble', 0.35);
  const P5 = [L(5, 'pumps') - 0.1, L(5, 'water', 2) - 0.1, L(5, 'steps') - 0.2];
  shot('pumps', L(5, 'so') - 0.05, (t, a, b) => {
    put(labG); const lv = 2.7 + (6.4 - 2.7) * ease(t, P5[0] + 0.1, 0.5) + (HT - 0.4 - 6.4) * ease(t, P5[2], 0.6); T.parts(4).set({front: false, pipe: true, pumps: t > P5[0] ? (t > P5[1] ? (t > P5[2] ? 3 : 2) : 1) : 0, water: lv}); cam({p: [0.5, 5.4, 23], q: [0.5, 5.3, 0], fov: 30}, {p: [3, 5.8, 21], q: [0.5, 5.5, 0], fov: 32}, t, a, b); end(labG); label('PUMPS', P5[0] + 0.1, t, 1240, T.pumps[1], [0.2, 0, 0.2], 76);
  });
  fx(P5[0], 'pump', 0.55); fx(P5[1], 'pop', 0.4); fx(P5[2], 'pump', 0.5);
  shot('zone', L(5, 'one') - 0.05, (t, a, b) => {
    put(labG); T.parts(5).set({front: false}); cam({p: [1.5, 5.8, 23], q: [-0.2, 5.5, 0], fov: 30}, {p: [1.5, 5.8, 25], q: [-0.2, 5.5, 0], fov: 30}, t, a, b); end(labG);
    [[3, 'ZONE 1', '#bfe6ff'], [10, 'ZONE 2', '#8fd0ff'], [17, 'ZONE 3', '#5fb4f5']].forEach(([f, s, bg], i) => { const p = st.px(T.fl[f].g, [-1.9, 0.2, 1.1]); pill(s, 190, p[1], 62, a + 0.15 + i * 0.35, t, {bg}); });
  });
  for (let i = 0; i < 3; i++) fx(L(5, 'one') + 0.15 + i * 0.35, 'pop', 0.4);

  /* 6. fire: sprinklers and pressurised stairs */
  shot('ladder', L(6) - 0.06, (t, a, b) => {
    put(); T.parts(5); const g = use(R.truck.g, town, 3); g.position.set(-3.2, 0, 3.4); g.rotation.y = 0.2; const k = ease(t, a + 0.4, 1.5); R.truck.set(1.15 * k, 0.5 + 1.9 * k);
    cam({p: [-2.6, 2, 13], q: [-2.6, 2, 2], fov: 44}, {p: [-1.5, 2.6, 18], q: [-1.6, 3.6, 1], fov: 44}, t, a, b); end(town); pill('ONLY ABOUT 100 FT', 540, 300, 76, L(6, 'only') - 0.05, t); mark(false, 300, 520, L(6, 'hundred') + 0.2, t, 76);
  });
  fx(L(6), 'whoosh', 0.4); fx(L(6, 'ladder') - 0.2, 'strain', 0.45); fx(L(6, 'hundred') + 0.2, 'wobble', 0.3);
  shot('sprinklers', L(6, 'so') - 0.05, (t, a, b) => {
    use(R.room.g, labI, 1.5); const on = L(6, 'sprinklers') - 0.25; R.room.set({fire: true, spray: t > on ? t - on : undefined, smoke: Math.max(0, t - on)}); cam({p: [0.3, 1.7, 8.5], q: [0, 1.6, 0], fov: 40}, {p: [0, 1.6, 7.6], q: [0, 1.6, 0], fov: 40}, t, a, b); end(labI); label('SPRINKLER', on + 0.15, t, 1230, V(0, 2.6, 0.4)); badge('EVERY FLOOR', 540, 290, 100, a + 0.2, t);
  });
  fx(L(6, 'sprinklers') - 0.25, 'sprinkler', 0.6);
  shot('fans', L(6, 'and', 2) - 0.05, (t, a, b) => {
    use(R.shaft.g, labH, 5); R.shaft.set(t, ease(t, a + 0.25, 0.8)); cam({p: [1.3, 6.4, 31], q: [1.3, 6.4, 0], fov: 30}, {p: [1.3, 6.2, 29], q: [1.3, 6.2, 0], fov: 30}, t, a, b); end(labH); label('STAIR FAN', a + 0.3, t, 1230, V(0, 10.2, 0.9)); pill('SMOKE STAYS OUT', 540, 300, 72, L(6, 'smoke') - 0.2, t);
  });
  fx(L(6, 'and', 2), 'fan', 0.55);

  /* 7. it still sways */
  shot('sways', L(7) - 0.06, (t, a, b) => {
    put(); T.parts(5).set({sway: 0.3 * Math.sin((t - a) * 2.6)}); wind(t, town, 0.6); cam(EXT, EXT2, t, a, b); end(town); badge('STILL SWAYS', 540, 300, 104, L(7, 'still') - 0.1, t);
  });
  fx(L(7), 'wind', 0.45); fx(L(7, 'sways'), 'groan', 0.5);
  shot('storm', L(7, 'in') - 0.05, (t, a, b) => {
    put(storm); const s = 0.6 * Math.sin((t - a) * 2.4); T.parts(5).set({sway: s}); wind(t, storm); cam({p: [9, 8, 22], q: [0, 7.2, 0], fov: 34}, {p: [7, 9, 19], q: [0, 8.2, 0], fov: 34}, t, a, b); end(storm); rain(t); put(town);
    pill('SEVERAL FEET', 540, 300, 84, L(7, 'several') - 0.1, t); const p = st.px(V(s, HT + 0.5, 1.1)); if (t > L(7, 'top')) { O.text(s > 0 ? '→' : '←', p[0], p[1] - 40, 120, {color: '#ff6b6b'}); }
  });
  fx(L(7, 'in'), 'thunder', 0.6); fx(L(7, 'in') + 0.2, 'wind', 0.6); fx(L(7, 'top'), 'groan', 0.5);
  shot('slowly', L(7, 'slowly') - 0.05, (t, a, b) => {
    use(R.room.g, labB, 1.5); R.room.set({tilt: 0.055 * Math.sin((t - a) * 2.4)}); const u = stand(labB, -0.2, 0, -0.35, 0.15, 0.85); u.head.rotation.z = 0.15 * Math.sin((t - a) * 2.4); u.armL.rotation.z = -0.9; u.armR.rotation.z = 0.9; R.room.sh.add(you);
    cam({p: [0.1, 1.7, 9.5], q: [0, 1.5, 0], fov: 40}, {p: [0.2, 1.6, 8.6], q: [0.1, 1.4, 0], fov: 40}, t, a, b); end(labB); badge('BACK AND FORTH', 540, 300, 90, L(7, 'back') - 0.1, t);
  });
  fx(L(7, 'slowly'), 'groan', 0.45); fx(L(7, 'back'), 'tick', 0.3);
  shot('coffee', L(7, 'why') - 0.05, (t, a, b) => {
    use(R.coffee.g, labD, 1); R.coffee.set(0.16 * Math.sin((t - a) * 2.6 + 0.6)); cam({p: [0, 2.6, 11], q: [0, 1.1, 0], fov: 34}, {p: [0, 2.4, 9.8], q: [0, 1.1, 0], fov: 34}, t, a, b); end(labD); badge('?!', 800, 420, 170, L(7, 'coffee') - 0.05, t, {color: '#FFD23F'});
  });
  fx(L(7, 'why'), 'cup', 0.6); fx(L(7, 'leaning'), 'wobble', 0.4);

  /* 8. the giant ball */
  shot('taipei', L(8) - 0.06, (t, a, b) => {
    put(); T.parts(5); cam(EXT, {p: [8, 11.5, 17], q: [0, 9.6, 0], fov: 34}, t, a, b); end(town); pill('TAIPEI 101', 540, 300, 96, L(8, 'taipei') - 0.1, t);
  });
  fx(L(8), 'whoosh', 0.5); fx(L(8, 'taipei'), 'pop', 0.4);
  const TOPC = {p: [0, 9.7, 10.5], q: [0, 9.6, 0], fov: 40};
  shot('ball', L(8, 'they') - 0.05, (t, a, b) => {
    put(labF); const k = clamp(spring(t, a + 0.25, 1.6, 5), 0, 1.1); T.parts(6).set({front: false, pist: false, ballY: 0.9 * (1 - k)}); T.ball.scale.setScalar(Math.max(0.01, clamp(k * 1.2)));
    cam({p: [0, 9.9, 12.5], q: [0, 9.7, 0], fov: 40}, TOPC, t, a, b); end(labF); T.ball.scale.setScalar(1); label('STEEL BALL', L(8, 'steel') - 0.1, t, 1240, T.ball, [0, -0.3, 0.6], 76);
  });
  fx(L(8, 'they'), 'swing', 0.5); fx(L(8, 'ball'), 'clang', 0.55);
  shot('tons', L(8, 'it') - 0.05, (t, a, b) => {
    put(labF); T.parts(6).set({front: false}); stand(labF, -1.15, 16 * FH + 0.09, 0.75, 0.6, 0.21); T.root.add(you); cam(TOPC, {p: [-0.3, 9.6, 8.2], q: [-0.2, 9.55, 0], fov: 40}, t, a, b); end(labF);
    pill('660 TONNES', 540, 290, 92, L(8, 'weighs') - 0.1, t); pill('= 728 US TONS', 540, 420, 70, L(8, 'seven') - 0.1, t, {bg: '#fff'});
  });
  fx(L(8, 'weighs'), 'thump', 0.6); fx(L(8, 'seven'), 'ding', 0.4);
  const W8 = 2.6, sw = (t, a, amp = 0.5) => amp * Math.sin((t - a) * W8), bs = (t, a, amp = 0.34) => -amp * Math.sin((t - a) * W8 - 0.5);
  shot('outstep', L(8, 'as') - 0.05, (t, a, b) => {
    put(labE); const s = sw(t, a), bx = bs(t, a); T.parts(6).set({front: false, sway: s, ballX: bx - s * 0.35}); cam({p: [0, 8.2, 18], q: [0, 8.3, 0], fov: 36}, {p: [0, 8.6, 16], q: [0, 8.7, 0], fov: 36}, t, a, b); end(labE);
    const pt = st.px(V(s, HT + 0.9, 0)), pb = st.px(T.ball, [0, 0, 0]); O.text(s > 0 ? 'TOWER →' : '← TOWER', 540, 300, 84, {color: '#ff8f8f'}); if (t > L(8, 'ball', 2) - 0.1) O.text(bx - s * 0.35 > 0 ? 'BALL →' : '← BALL', 540, 1200, 84, {color: '#7be39c'});
  });
  fx(L(8, 'as'), 'groan', 0.45); fx(L(8, 'swings'), 'swing', 0.55);
  shot('absorb', L(8, 'and') - 0.05, (t, a, b) => {
    put(labE); const s = sw(t, a, 0.3), bx = bs(t, a, 0.3); T.parts(6).set({front: false, sway: s, ballX: bx}); cam({p: [2.2, 9.3, 7.5], q: [0.5, 9.2, 0.2], fov: 38}, {p: [1.9, 9.2, 6.6], q: [0.5, 9.15, 0.2], fov: 38}, t, a, b); end(labE); label('SHOCK ABSORBERS', L(8, 'shock') - 0.1, t, 1240, V(s + 1.0, 9.05, 0.45), undefined, 60);
  });
  fx(L(8, 'giant'), 'hiss', 0.4); fx(L(8, 'soak'), 'hiss', 0.4);
  shot('tmd', L(8, "that's") - 0.05, (t, a, b) => {
    put(labE); const s = sw(t, a, 0.25), bx = bs(t, a, 0.25); T.parts(6).set({front: false, sway: s, ballX: bx}); cam({p: [0, 9.2, 13], q: [0, 9.2, 0], fov: 38}, {p: [0, 9.2, 14.5], q: [0, 9.2, 0], fov: 38}, t, a, b); end(labE); label('TUNED MASS DAMPER', L(8, 'tuned') - 0.1, t, 1250, T.ball, [0, -0.3, 0.6], 60);
  });
  fx(L(8, 'tuned'), 'ding', 0.5);
  shot('typhoon', L(8, 'in') - 0.05, (t, a, b) => {
    put(storm); const s = sw(t, a, 0.6), bx = bs(t, a, 0.3); T.parts(6).set({front: false, sway: s, ballX: bx}); wind(t, storm); cam({p: [5, 8.5, 22], q: [0, 7.8, 0], fov: 34}, {p: [3.5, 9, 18], q: [0, 8.6, 0], fov: 34}, t, a, b); end(storm); rain(t); put(town); pill('TYPHOON, 2015', 540, 300, 88, L(8, 'twenty') - 0.05, t);
  });
  fx(L(8, 'in'), 'thunder', 0.6); fx(L(8, 'in') + 0.1, 'wind', 0.6);
  shot('three', L(8, 'that') - 0.05, (t, a, b) => {
    put(storm); const bx = 0.1 * Math.sin((t - a) * 3.2); T.parts(6).set({front: false, ballX: bx}); cam({p: [0, 9.5, 8.5], q: [0, 9.45, 0], fov: 38}, {p: [0, 9.4, 7.4], q: [0, 9.4, 0], fov: 38}, t, a, b); end(storm); rain(t); put(town);
    dim(V(-0.1, BALLY - 0.78, 0.5), V(0.1, BALLY - 0.78, 0.5), 'ABOUT 3 FT', prog(t, L(8, 'about') - 0.1, 0.3), 110, 78);
  });
  fx(L(8, 'that'), 'swing', 0.5); fx(L(8, 'three'), 'ding', 0.4);

  /* 9. yes, a pendulum, and you can visit */
  shot('yes', L(9) - 0.06, (t, a, b) => {
    const u = stand(labA, 0, 0, 0, 0, 1.5); u.armR.rotation.z = 2.5; u.head.rotation.z = 0.1 * Math.sin(t * 8); st.look([0.3, 2.2, 7.5], [0, 2.0, 0], 36); st.sunAt(labA, 0, 2, 0); end(labA); badge('YES.', 300, 330, 170, a + 0.05, t);
  });
  fx(L(9), 'pop', 0.5);
  shot('pendulum', L(9, 'that') - 0.05, (t, a, b) => {
    put(); const s = sw(t, a, 0.2), bx = bs(t, a, 0.25); T.parts(6).set({front: false, sway: s, ballX: bx}); cam({p: [6, 7, 24], q: [0, 6.2, 0], fov: 32}, {p: [4, 8.5, 17], q: [0, 8.4, 0], fov: 34}, t, a, b); end(town); label('GIANT PENDULUM', L(9, 'giant') - 0.1, t, 1240, T.ball, [0, -0.3, 0.6], 66);
  });
  fx(L(9, 'that'), 'swing', 0.5); fx(L(9, 'pendulum'), 'ding', 0.45);
  shot('watch', L(9, 'and') - 0.05, (t, a, b) => {
    put(labF); const bx = 0.12 * Math.sin((t - a) * 2.4); T.parts(6).set({front: false, ballX: bx}); minis.slice(0, 3).forEach((m, i) => { const u = stand(labF, -1.3 + i * 0.32, 16 * FH + 0.09, 0.8 + (i % 2) * 0.12, 0.7, 0.2, m); T.root.add(m); u.head.rotation.x = -0.3; if (i === 1) u.armR.rotation.z = 2.4; });
    cam({p: [-0.6, 9.5, 8], q: [-0.3, 9.4, 0], fov: 40}, {p: [-0.8, 9.3, 6.8], q: [-0.4, 9.3, 0], fov: 40}, t, a, b); end(labF); badge('YOU CAN VISIT IT', 540, 290, 90, L(9, 'go') - 0.1, t);
  });
  fx(L(9, 'and'), 'elevator', 0.45); fx(L(9, 'watch'), 'shutter', 0.5);

  /* 10. rewind into the loop */
  shot('rewind', L(10) - 0.06, (t, a, b) => {
    put(); const k = prog(t, a + 0.1, b - a - 0.25), n = Math.max(0, Math.round(6 * (1 - k * 1.3))); T.parts(n); if (n === 0) T.set({floors: 0.01 + N * (1 - clamp((k - 0.77) / 0.23))});
    cam(EXT2, EXT, t, a, b); end(town); const c = O.c; c.fillStyle = 'rgba(255,255,255,.08)'; for (let i = 0; i < 5; i++) c.fillRect(0, ((t * 900 + i * 400) % 2100) - 100, 1080, 26);
  });
  fx(L(10) + 0.1, 'rewind', 0.7);
  return F.done();
};
