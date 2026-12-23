// "If you build an icebreaker, don't forget to wiggle": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, tube, toon, flat, arrow} from '../../lib/core.js';
import {workshop} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeShip, halfBeam, WL, H, RED, YEL, STEEL, DARK} from './ship.js';
import {arctic, harbor, hook, openSea, hullSlice, cracker, nutcracker, apple, barrel, kitchenScale, gasPump, northPole, towTruck, bear, mug, spoon, ridge, sandBlock} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI;
  /* ---------- sets ---------- */
  const arc = st.scene('#4aa8f0', '#e6f7ff', {horizon: 0.55, area: 12}), A = arctic(arc);
  const dusk = st.scene('#ff9a5c', '#ffe3a8', {horizon: 0.6, area: 12, sun: 0xffd9a0, sky: 0xffe6c8, ground: 0xd9a7c8}), A2 = arctic(dusk, {water: 0x3a6fb5, deep: 0x2b4f8f, clouds: false, floes: 26});
  mesh(ball(3, 30, 20), 0xfff3c4, {parent: dusk, p: [-9, 9, -70], line: 0, glow: 1, shadow: false});
  const har = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.55, area: 12}), HB = harbor(har), hk = hook(har);
  const shop = st.scene('#4d8f9e', '#4d8f9e'); workshop(shop);
  const sea = st.scene('#5f7fb0', '#c9d8ec', {horizon: 0.6, area: 12, hemi: 1.35}), S = openSea(sea);
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 9});
  const labFloor = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, p: [0, -3.4, 0], r: [-PI / 2, 0, 0], line: 0}); labFloor.material = labFloor.material.clone(); labFloor.receiveShadow = false;
  const MOOD = Object.fromEntries(Object.entries({carve: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], bubbles: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], squeeze: ['#8a3560', '#e07a8f', 0xb04f72], round: ['#23796b', '#63c7a6', 0x36947f], lift: ['#23796b', '#63c7a6', 0x36947f], tanks: ['#3b3a78', '#7774c8', 0x504fa0], heel: ['#5a4fa8', '#8f7be0', 0x6a5fc0], grams: ['#c0702a', '#ffc46b', 0xe08f3c], apple: ['#c0702a', '#ffc46b', 0xe08f3c], remember: ['#5b4a63', '#b48a86', 0x7f6675]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labFloor.material.color.set(MOOD[n].f); };
  const deep = st.scene('#3aa0dc', '#124a86', {area: 9, hemi: 1.7, sky: 0xffffff, ground: 0x9cc8f0});
  const k = makeShip(arc);
  const put = (scene, x = 0, y = 0, z = 0) => { if (k.root.parent !== scene) scene.add(k.root); k.root.position.set(x, y, z); st.sunAt(scene, x, 1, z); };
  const hb = (n) => (x) => halfBeam(x, WL, n >= 1 ? 1 : 0, n >= 3 ? 1 : 0);

  /* ---------- extras ---------- */
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const teddy = keep(bear(arc)), TB = teddy.userData;
  const puffsOf = (scene, n, col = 0x4a4660) => [...Array(n)].map(() => keep(mesh(ball(0.3, 12, 8), col, {parent: scene, mat: toon(col, {opacity: 0.8}).clone(), line: 0, shadow: false})));
  const smokeA = puffsOf(arc, 10), smokeH = puffsOf(har, 10), steamD = puffsOf(dusk, 8, 0xffffff);
  const smoke = (list, t, on = true, v = 1, x0 = 0) => list.forEach((m, i) => { const u = (t * 0.8 + i / list.length) % 1; m.visible = on; m.position.set(k.root.position.x - 2.75 + x0 - u * 3.2 * v, k.root.position.y + 3.25 + u * 2.4, k.root.position.z + (rnd(i) - 0.5) * 0.5 * u); m.scale.setScalar(0.5 + u * 1.5); m.material.opacity = 0.75 * (1 - u); });
  const chipsOf = (scene, n, col = 0xf2f9ff) => [...Array(n)].map((_, i) => keep(mesh(box(0.14 + rnd(i) * 0.1, 0.1, 0.12, 0.02), i % 2 ? col : 0xbfe3fb, {parent: scene, line: 3, shadow: false})));
  const burst = (list, t, t0, at, pw = 3, g = 9) => list.forEach((m, i) => { const u = t - t0; m.visible = u > 0 && u < 1.2; if (!m.visible) return; const a = rnd(i) * 6.28, v = pw * (0.4 + rnd(i + 5)); m.position.set(at[0] + Math.cos(a) * v * u * 0.6, at[1] + v * u - g * 0.5 * u * u, at[2] + Math.sin(a) * v * u * 0.6); m.rotation.set(u * 9 + i, u * 7, i); });
  const chipA = chipsOf(arc, 16), chipL = chipsOf(lab, 14, RED), chipS = chipsOf(shop, 12, 0xf2c887), chipD = chipsOf(deep, 22);
  // workshop props
  const crk = keep(cracker(shop)), jaws = [-1, 1].map((s) => keep(mesh(box(1.2, 1.1, 2.6, 0.08), 0x8b93a7, {parent: shop}))), posts = [-1, 1].map((s) => keep(mesh(box(0.5, 0.7, 2.4, 0.06), 0xb87a45, {parent: shop, p: [s * 0.85, 0.35, 0]}))), pusher = keep(group(shop)); mesh(cyl(0.12, 0.12, 2.2, 14), STEEL, {parent: pusher, p: [0, 1.25, 0]}); mesh(ball(0.3, 18, 12), 0xe2473c, {parent: pusher, p: [0, 0.2, 0]});
  const sand = keep(sandBlock(shop)), nutc = keep(nutcracker(shop)), NU = nutc.userData;
  const scratches = [...Array(7)].map((_, i) => keep(mesh(box(1.6, 0.015, 0.04, 0.005), 0xffffff, {parent: shop, line: 0, shadow: false})));
  // lab props
  const SL = hullSlice(lab), slice = keep(SL.g), labWater = keep(mesh(box(14, 3.2, 1.2, 0.02), 0x3f9fe0, {parent: lab, p: [0, -1.6, 0.6], mat: toon(0x3f9fe0, {opacity: 0.55}), line: 0}));
  const labIce = [-1, 1].map((s) => keep(mesh(box(5, 0.4, 1.2, 0.06), 0xf2f9ff, {parent: lab})));
  const labBub = [...Array(26)].map(() => keep(mesh(ball(0.07, 10, 8), 0xffffff, {parent: lab, line: 2, shadow: false, glow: 0.5})));
  const labChunk = [-1, 1].map((s) => keep(mesh(box(0.8, 0.36, 1.0, 0.06), 0xf2f9ff, {parent: lab})));
  const sqArrow = [-1, 1].map((s) => keep(arrow(lab, 1.5, 0xff4b4b, {t: 0.13, r: [0, 0, s * PI / 2]}))), upArrow = [-1, 1].map((s) => keep(arrow(lab, 1.3, 0x35c26b, {t: 0.12})));
  const dents = [-1, 1].map((s) => keep(mesh(tube([[s * 1.06, 0.5, 1.25], [s * 0.9, 0.25, 1.25], [s * 1.02, 0.02, 1.25], [s * 0.86, -0.22, 1.25], [s * 0.98, -0.5, 1.25]], 0.035, 20), 0x1b1830, {parent: slice, line: 0, shadow: false})));
  const barrels = [...Array(30)].map((_, i) => keep(barrel(lab, {col: [0x4f8fe0, 0x5fc25a, 0xe2473c][i % 3]}))), scale = keep(kitchenScale(lab)), pellet = keep(mesh(cyl(0.16, 0.16, 0.2, 16), 0x7dffd9, {parent: lab, glow: 0.7})), app = keep(apple(lab));
  const spoonP = keep(spoon(lab));
  // arctic props
  const wArrow = keep(arrow(arc, 2.2, 0xffd23f, {t: 0.2, r: [0, 0, PI]}));
  const dragArrows = [...Array(3)].map(() => keep(arrow(arc, 1.3, 0xff4b4b, {t: 0.11, r: [0, 0, PI / 2]})));
  const bubA = [...Array(60)].map(() => keep(mesh(ball(0.07, 8, 6), 0xffffff, {parent: arc, line: 0, shadow: false, glow: 0.4})));
  const windA = [...Array(8)].map(() => keep(mesh(box(2.6, 0.03, 0.07, 0.01), 0xffffff, {parent: arc, mat: flat(0xffffff, 0.85), line: 0, shadow: false})));
  const pushA = [...Array(4)].map(() => keep(arrow(arc, 1.6, 0xff4b4b, {t: 0.14})));
  const pole = keep(northPole(arc)), pumpG = keep(gasPump(arc)), truck = keep(towTruck(arc)), hole = keep(mesh(cyl(1.25, 1.25, 0.03, 9), 0x2f86c9, {parent: arc, line: 4}));
  const sparks = [...Array(10)].map(() => keep(mesh(new THREE.OctahedronGeometry(0.12, 0), 0xfff3a0, {parent: arc, line: 3, shadow: false, glow: 1})));
  const rdg = keep(ridge(arc)), RD = rdg.userData, hk2 = keep(hook(arc)), oldFuel = [-0.42, 0.42].map((z) => keep(mesh(cyl(0.3, 0.3, 0.8, 22), 0x8b93a7, {parent: arc, r: [0, 0, PI / 2]})));
  // under water
  const dSurf = mesh(new THREE.PlaneGeometry(200, 200), 0xbfe9ff, {parent: deep, r: [Math.PI / 2, 0, 0], mat: new THREE.MeshBasicMaterial({color: 0x9fdcff, transparent: true, opacity: 0.72, side: THREE.DoubleSide, depthWrite: false}), line: 0}); dSurf.renderOrder = 5;
  const ceil = [...Array(9)].map((_, i) => keep(mesh(box(4 + rnd(i) * 3, 0.5, 5 + rnd(i + 3) * 4, 0.1), 0xdff2ff, {parent: deep, p: [-14 + i * 4.2, 0.2, (rnd(i + 5) - 0.5) * 6], line: 5})));
  const dBub = [...Array(40)].map(() => keep(mesh(ball(0.07, 8, 6), 0xffffff, {parent: deep, line: 0, shadow: false, glow: 0.5})));
  const dBlocks = [...Array(14)].map((_, i) => keep(mesh(box(0.6 + rnd(i) * 0.5, 0.4, 0.6 + rnd(i + 3) * 0.4, 0.05), i % 2 ? 0xf2f9ff : 0xbfe3fb, {parent: deep, line: 4})));
  const oldProp = keep(group(deep)); mesh(ball(0.14, 12, 8), YEL, {parent: oldProp}); for (let i = 0; i < 4; i++) mesh(new THREE.SphereGeometry(0.2, 12, 8).scale(0.16, 1.1, 0.62), YEL, {parent: group(oldProp, {r: [(i * PI) / 2, 0, 0]}), p: [0, 0.26, 0], r: [0, 0.6, 0], line: 4});
  const finG = [-1, 1].map((s) => keep(mesh(box(3.2, 0.06, 0.5, 0.02), 0xffffff, {parent: deep, mat: flat(0xffffff, 0.45), line: 0, shadow: false})));
  // open sea
  const cup = keep(mug(sea)), teddy2 = keep(bear(sea));

  const film = makeFilm(st, words, {z0: 1.15, zoom: {hook: 1.3, loop: 1.3, ram: 1.25, drag: 1.3, holes: 1.5, pods: 0.95, chew: 1.05, nofins: 1.25, bubbles: 1.4, 'recap-wiggle': 1.55, wind: 1.3, tow: 1.35, clamp: 1.35, bubbler: 1.3, grams: 1.25, apple: 1.5, ride: 1.3, carve: 1.35, squeeze: 1.25, lift: 1.25, tanks: 1.2, top: 1, nuclear: 1.25, turn: 1.25, back: 1.25, weight: 1.2, toothick: 1.3, ridge: 1.2, perfect: 1.3, question: 1.3}, reset: () => {
    ex.forEach((x) => (x.visible = false)); k.parts(0); A.layout(); A2.layout(); A.water.material.opacity = 0.86; A.water.visible = true; SL.tanks.visible = false; slice.position.set(0, 0, 0); slice.rotation.set(0, 0, 0); slice.scale.setScalar(1); TB.b.rotation.set(0, 0, 0); TB.b.position.set(0, 0, 0); teddy.rotation.set(0, 0, 0); teddy.scale.setScalar(1); hk.visible = false;
  }});
  const {O, L, duration, shot, fx, label, badge} = film, ctx = O.c;
  const end = (s) => { st.draw(s); st.vignette(); };

  /** Ship-centred cruise in the ice. */
  const cruise = (t, n, o = {}) => {
    const AA = o.A || A, v = o.v ?? 3, d = (o.d ?? t * v), half = o.half ?? 1.75; put(o.scene || arc); AA.scroll(d); let edge = o.edge ?? 40;
    if (o.brk !== false) { const ph = (((d / 1.7) % 1) + 1) % 1; edge = 2.9 - 0.8 * ph; const up = ph < 0.8 ? ph / 0.8 : 1 - (ph - 0.8) / 0.2; k.body.rotation.z = 0.05 * smooth(up); k.body.position.y = 0.08 * smooth(up); AA.layout({edge, half, near: o.near, far: o.far}); AA.crack(clamp((ph - 0.4) / 0.3), edge + 0.3); }
    else AA.layout({edge, half, near: o.near, far: o.far, ice: o.ice});
    AA.stream(d, {beam: hb(n), half, t, push: o.push || 0, gap: o.gap ?? 0.3}); AA.wake(t, -3.9, v > 0.2); k.spin(t * 5 * v); return edge;
  };
  const bub = (list, t, on = () => true, rise = 0.55) => list.forEach((m, i) => { const nz = i % 18, w = k.nozzle(nz), u = (t * 1.3 + rnd(i) * 3) % 1, s = nz < 9 ? 1 : -1; m.visible = on(i); m.position.set(w.x - u * 0.5 + (rnd(i + 2) - 0.5) * 0.2, w.y + u * rise, w.z + s * (0.06 + u * 0.14)); m.scale.setScalar(0.6 + rnd(i) * 0.9); });
  const bearAt = (x, y, z, ry = 0, s = 1) => { teddy.visible = true; teddy.position.set(x, y, z); teddy.rotation.y = ry; teddy.scale.setScalar(s); };
  const hop = (t, t0, h = 0.5) => { const u = t - t0; TB.b.position.y = u > 0 && u < 0.5 ? h * Math.sin((u / 0.5) * PI) : 0; };

  /* ---------- 0 hook: a giant engine drops into a cargo ship ---------- */
  const hookCam = [{p: [10.5, 6.6, 17], q: [0.3, 2.3, 0], fov: 34}, {p: [9, 4.6, 16.5], q: [1.4, 1.3, 0], fov: 33}];
  const tAnd = L(0, 'and'), eng = (t) => { const d = drop(t, -0.02, 0.4); k.engine.position.y = 0.12 + 5.2 * d; hk.visible = true; hk.userData.set(-0.55, 9.6, Math.max(H - WL + 1.25 + 5.2 * d, 4.4 * clamp(t * 1.4))); const q = squash(t, 0.38, 0.16); k.body.position.y = -0.3 * Math.exp(-5 * Math.max(0, t - 0.38)) * Math.cos(9 * Math.max(0, t - 0.38)) * (t > 0.38 ? 1 : 0); k.engine.scale.set(1 + q, 1 - q, 1 + q); };
  shot('hook', 0, (t) => {
    k.parts(0); const go = ease(t, tAnd - 0.1, 2.2); put(har, go * 2.2, 0, 0); eng(t); k.spin(go * 30 + Math.max(0, t - tAnd) * 20); smoke(smokeH, t, t > 0.5, 1); k.body.rotation.z = 0.02 * Math.sin(t * 2.1);
    st.move(...hookCam, smooth(prog(t, 0, L(1))), 0.06 * Math.exp(-3 * Math.abs(t - 0.4)) * (t > 0.38 ? 1 : 0), t); end(har);
    O.text('IF YOU BUILD AN', 540, 250, 78); O.text('ICEBREAKER', 540, 372, 138, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget to wiggle", 540, 494, 68, 0.9, t);
  });
  fx(0.38, 'clunk', 1); fx(0.42, 'splash', 0.7); fx(0.9, 'engine', 0.6); fx(tAnd, 'horn', 0.55);

  /* ---------- 1 sharp bow: bonk. ice is a cracker ---------- */
  const tHit = L(1, 'hits') + 0.12, tIce = L(1, 'ice', 2);
  shot('ram', L(1) - 0.05, (t) => {
    k.parts(0); const a = L(1) - 0.05, kk = clamp((t - a) / (tHit - a)), u = Math.max(0, t - tHit), back = 0.45 * (1 - Math.exp(-3 * u)) - 0.0; const edge = lerp(9.5, 3.66, kk * kk * 0.4 + kk * 0.6) + back;
    put(arc); A.scroll(t < tHit ? t * 4 : tHit * 4); A.layout({edge, half: 30, sides: false}); A.wake(t, -3.9, t < tHit); k.spin(t * 16); k.body.rotation.z = -0.05 * Math.exp(-4 * u) * Math.sin(13 * u) * (u > 0 ? 1 : 0); smoke(smokeA, t);
    bearAt(edge + 2.3, 0.15, -1.6, PI + 0.5); hop(t, tHit, 0.6); burst(chipA, t, tHit, [3.6, 0.4, 0], 2.2);
    st.move({p: [12, 4.2, 15], q: [3, 0.9, 0], fov: 34}, {p: [10, 2.6, 11.5], q: [3.7, 0.7, 0], fov: 34}, ease(t, a, tHit - a + 0.4), u > 0 ? 0.12 * Math.exp(-6 * u) : 0, t); end(arc);
    badge('BONK!', 540, 400, 170, tHit, t, {rot: -0.06}); O.mark(false, 540, 620, 70, clamp(spring(t, L(1, 'stops'), 2.4, 8), 0, 1.2));
  });
  fx(tHit, 'thud', 1); fx(tHit + 0.05, 'crack', 0.5); fx(L(1, 'stops'), 'buzz', 0.4);
  const tHard = L(1, 'hard'), tEasy = L(1, 'easy');
  shot('cracker', tIce - 0.05, (t) => {
    k.root.visible = false; crk.visible = true; const d0 = drop(t, tIce - 0.05, 0.3); crk.position.set(0, 0.6 + d0 * 3, 0); crk.rotation.set(0.5, t * 0.8, 0.12); crk.userData.a.rotation.z = crk.userData.b.rotation.z = 0;
    st.move({p: [0, 3.6, 8.5], q: [0, 0.9, 0], fov: 32}, {p: [0.6, 2.8, 7], q: [0, 0.8, 0]}, prog(t, tIce, tHard - tIce)); end(shop); badge('ICE = CRACKER', 540, 400, 104, L(1, 'cracker') - 0.1, t);
  });
  fx(tIce + 0.25, 'tick', 0.9); fx(L(1, 'cracker'), 'pop', 0.6);
  shot('crush', tHard - 0.05, (t) => {
    k.root.visible = false; crk.visible = true; crk.position.set(0, 0.45, 0); crk.rotation.set(0, 0, 0); const sq = ease(t, tHard, 0.35), sh = sq > 0.95 ? 0.02 * Math.sin(t * 60) : 0; jaws.forEach((j, i) => { const s = i ? 1 : -1; j.visible = true; j.position.set(s * (1.7 + 1.6 * (1 - sq)) + sh, 0.55, 0); });
    st.move({p: [0, 4.4, 8.6], q: [0, 0.5, 0], fov: 32}, {p: [0, 3.6, 7.6], q: [0, 0.5, 0]}, prog(t, tHard, 1.2)); end(shop); badge('HARD TO CRUSH', 540, 400, 104, tHard + 0.05, t, {color: '#ff8a8a'});
  });
  fx(tHard + 0.3, 'clunk', 0.8); fx(tHard + 0.45, 'strain', 0.6);
  const tSnap = L(1, 'snap');
  shot('snap', tEasy - 0.05, (t) => {
    k.root.visible = false; crk.visible = true; posts.forEach((p) => (p.visible = true)); pusher.visible = true; const u = Math.max(0, t - tSnap), th = u > 0 ? 0.55 * (1 - Math.exp(-9 * u)) : 0.03 * ease(t, tEasy, tSnap - tEasy);
    crk.rotation.set(0, 0, 0); crk.position.set(0, 0.78 - Math.sin(th) * 0.85, 0); crk.userData.a.rotation.z = -th; crk.userData.b.rotation.z = th; pusher.position.set(0, lerp(2.2, 0.62, ease(t, tEasy, tSnap - tEasy)) - Math.sin(th) * 0.85, 0); burst(chipS, t, tSnap, [0, 0.6, 0], 2.4);
    st.move({p: [2.5, 3.4, 7.8], q: [0, 0.7, 0], fov: 32}, {p: [1.2, 2.6, 6.8], q: [0, 0.6, 0]}, prog(t, tEasy, 1.3), u > 0 ? 0.05 * Math.exp(-8 * u) : 0, t); end(shop); badge('EASY TO SNAP', 540, 400, 104, tSnap, t, {color: '#8ef06a'});
  });
  fx(tSnap, 'crack', 1); fx(tSnap + 0.1, 'tick', 0.5);

  /* ---------- 2 the spoon bow ---------- */
  const tNow2 = L(2, 'now'), tAnd2 = L(2, 'and'), tThat2 = L(2, "that's");
  shot('carve', L(2) - 0.05, (t) => {
    mood('carve'); k.parts(0); const c = ease(t, L(2, 'carve') - 0.05, L(2, 'spoon') - L(2, 'carve')); k.shape(c, 0); put(lab, -1.6, 0.4, 0); k.root.rotation.y = -0.15; burst(chipL, t, L(2, 'carve') + 0.1, [1.7, 0.2, 0.6], 2.6); burst(chipL.slice(7), t, L(2, 'bow'), [1.5, 0, 0.7], 2.2);
    spoonP.visible = t > L(2, 'spoon') - 0.2; const q = clamp(spring(t, L(2, 'spoon') - 0.2, 2.2, 8), 0, 1.2); spoonP.position.set(2.9, -0.75, 1.8); spoonP.scale.setScalar(Math.max(0.01, q * 1.15)); spoonP.rotation.set(0.5, 0.3 + 0.2 * Math.sin(t * 2), 0.25);
    st.move({p: [7.5, 1.8, 11], q: [0.9, 0.55, 0], fov: 30}, {p: [8.2, 1.3, 9.8], q: [1.1, 0.5, 0], fov: 30}, smooth(prog(t, L(2), tNow2 - L(2)))); end(lab); badge('SPOON BOW', 540, 380, 120, L(2, 'spoon') - 0.1, t);
  });
  fx(L(2, 'carve'), 'chisel', 0.8); fx(L(2, 'spoon') - 0.15, 'pop', 0.7);
  const rideK = (t) => ease(t, tNow2 + 0.1, tAnd2 - tNow2 - 0.2);
  const onIce = (rk, edge0 = 3.75) => { const edge = edge0 - 1.55 * rk; k.body.rotation.z = 0.075 * rk; k.body.position.y = 0.2 * rk; return edge; };
  shot('ride', tNow2 - 0.05, (t) => {
    k.parts(1); put(arc); const rk = rideK(t), edge = onIce(rk); A.scroll(rk * 1.5); A.layout({edge, half: 30, sides: false, near: 1.5}); A.water.material.opacity = 0.5; k.spin(t * 12); A.wake(t, -3.9);
    st.move({p: [3.2, 1.4, 14], q: [2.4, 0.3, 0], fov: 30}, {p: [2.4, 1.0, 12.5], q: [2.2, 0.4, 0], fov: 30}, smooth(prog(t, tNow2, tAnd2 - tNow2))); end(arc); badge('SLIDES UP', 540, 400, 120, L(2, 'slides'), t, {color: '#8ef06a'});
  });
  fx(L(2, 'slides'), 'slide', 0.6); fx(L(2, 'up'), 'creak', 0.6);
  const tSn2 = L(2, 'snaps');
  shot('weight', tAnd2 - 0.05, (t) => {
    k.parts(1); put(arc); const u = Math.max(0, t - tSn2), fall = u > 0 ? Math.exp(-5 * u) * Math.cos(10 * u) : 1; const edge = onIce(fall > 0 ? fall : fall, 3.75); k.body.position.y = 0.2 * fall; k.body.rotation.z = 0.075 * fall;
    A.layout({edge: u > 0 ? 2.95 : 2.2, half: 30, sides: false}); if (u > 0) { A.floes.slice(0, 8).forEach((f, i) => { f.visible = true; const a = (i / 8) * 6.28; f.position.set(2.2 + Math.cos(a) * (0.5 + u * 0.8) * 0.7 + 0.3, -0.12 * Math.min(1, u * 5) + 0.05 * Math.sin(t * 5 + i), Math.sin(a) * (0.7 + u * 0.9)); f.rotation.set(0.5 * Math.exp(-3 * u) * Math.sin(i), i, 0.5 * Math.exp(-3 * u) * Math.cos(i)); f.scale.setScalar(1.3); }); } else A.crack(ease(t, tAnd2 + 0.2, tSn2 - tAnd2 - 0.2), 2.3);
    wArrow.visible = t < tSn2 + 0.5; wArrow.position.set(1.9, 5.2 - 0.3 * Math.abs(Math.sin(t * 6)), 0); wArrow.scale.setScalar(clamp(spring(t, L(2, 'weight') - 0.15, 2.4, 9), 0.01, 1.15)); burst(chipA, t, tSn2, [2.4, 0.3, 0], 3); void edge;
    st.move({p: [10.5, 3.6, 10], q: [2.0, 1.3, 0], fov: 34}, {p: [9.6, 3.0, 9], q: [2.1, 1.0, 0], fov: 34}, prog(t, tAnd2, tThat2 - tAnd2), u > 0 ? 0.12 * Math.exp(-6 * u) : 0, t); end(arc);
    badge('ITS OWN WEIGHT', 540, 330, 96, L(2, 'weight') - 0.1, t < tSn2 ? t : 0); badge('SNAP!', 540, 360, 170, tSn2, t, {rot: 0.05, color: '#8ef06a'});
  });
  fx(L(2, 'weight'), 'strain', 0.5); fx(tSn2, 'crack', 1); fx(tSn2 + 0.12, 'splash', 0.8);
  shot('bowlabel', tThat2 - 0.05, (t) => {
    k.parts(1); cruise(t, 1, {v: 3.4}); smoke(smokeA, t);
    st.move({p: [12.5, 5.4, 13.5], q: [0.8, 0.9, 0], fov: 36}, {p: [11, 4.4, 12.5], q: [1, 0.9, 0], fov: 36}, prog(t, tThat2, 2.6), 0.03, t); end(arc); label('ICEBREAKING BOW', tThat2 + 0.08, t, 430, k.hullG, [2.9, 1.25, 0], 76);
  });
  fx(tThat2 + 0.1, 'ding', 0.55); fx(tThat2 + 0.5, 'crack', 0.5); fx(tThat2 + 1.3, 'crack', 0.45);

  /* ---------- 3 drag ---------- */
  const tLike3 = L(3, 'like');
  shot('drag', L(3) - 0.05, (t) => {
    k.parts(1); const slow = 1 - 0.75 * ease(t, L(3, 'drag') - 0.2, 1.2), d = 0; void d; cruise(t, 1, {d: 3.2 * (t - 0.35 * ease(t, L(3, 'drag') - 0.2, 1.2) * (t - L(3, 'drag'))), v: 3.2 * slow, gap: 0.02, half: 1.6});
    k.body.position.x = 0.02 * Math.sin(t * 55); dragArrows.forEach((a, i) => { a.visible = t > L(3, 'drag') - 0.1; a.position.set(1.6 - i * 1.5 + 0.25 * Math.sin(t * 7), 0.75, 1.75); a.scale.setScalar(clamp(spring(t, L(3, 'drag') - 0.1 + i * 0.1, 2.4, 9), 0.01, 1.1)); });
    st.move({p: [2.5, 2.3, 9.5], q: [0, 0.3, 0.8], fov: 34}, {p: [0.5, 1.8, 8.5], q: [-0.2, 0.3, 0.8], fov: 34}, prog(t, L(3), tLike3 - L(3)), 0.04, t); end(arc); badge('DRAG', 540, 380, 170, L(3, 'drag'), t, {color: '#ff8a8a'});
  });
  fx(L(3, 'chunks'), 'gravel', 0.6); fx(L(3, 'drag'), 'grind', 0.8);
  shot('sandpaper', tLike3 - 0.05, (t) => {
    k.root.visible = false; sand.visible = true; const x = 1.3 * Math.sin((t - tLike3) * 7); sand.userData.blk.position.set(x, 0, 0.2); sand.userData.blk.rotation.y = 0.1; scratches.forEach((m, i) => { m.visible = true; m.position.set(x - Math.sign(Math.cos((t - tLike3) * 7)) * (0.9 + rnd(i) * 0.5), 0.08, -0.25 + i * 0.15); m.scale.x = 0.4 + rnd(i + 2) * 0.6; });
    st.move({p: [1.5, 3.8, 7.5], q: [0, 0.3, 0], fov: 32}, {p: [0.5, 3.2, 6.6], q: [0, 0.3, 0]}, prog(t, tLike3, 1.4), 0.02, t); end(shop); badge('LIKE SANDPAPER', 540, 400, 100, L(3, 'sandpaper') - 0.1, t, {color: '#ffc27a'});
  });
  fx(tLike3 + 0.05, 'sand', 0.8);

  /* ---------- 4 the bubbler ---------- */
  const tBub = L(4, 'bubbles'), tThat4 = L(4, "that's");
  shot('holes', L(4) - 0.05, (t) => {
    k.parts(2); put(deep, 0, 0, 0); ceil.forEach((c, i) => { c.visible = i % 2 === 0; c.position.z = -9 - (i % 3) * 2; }); const t0 = L(4, 'air') - 0.5;
    k.noz.forEach((n, i) => { const q = clamp(spring(t, t0 + (i % 9) * 0.07, 2.6, 9), 0, 1.2); n.scale.setScalar(Math.max(0.01, q)); }); bub(dBub, t, (i) => t > L(4, 'air') + (i % 9) * 0.05, 0.9);
    st.move({p: [-2.5, -1.9, 7.5], q: [0, -0.35, 0.6], fov: 34}, {p: [1.5, -1.5, 6.5], q: [0.3, -0.3, 0.6], fov: 34}, smooth(prog(t, L(4), tBub - L(4)))); end(deep); badge('AIR HOLES', 540, 380, 120, L(4, 'holes') - 0.1, t, {color: '#8fe3ff'});
  });
  [0, 1, 2, 3].forEach((i) => fx(L(4, 'air') - 0.5 + i * 0.14, 'pop', 0.45)); fx(L(4, 'air') + 0.1, 'bubbles', 0.8);
  shot('bubbles', tBub - 0.05, (t) => {
    mood('bubbles'); k.root.visible = false; slice.visible = true; SL.set(0); labWater.visible = true; const q = ease(t, L(4, 'let') - 0.2, 0.9);
    labChunk.forEach((c, i) => { const s = i ? 1 : -1; c.visible = true; c.position.set(s * (1.62 + 0.55 * q + 0.04 * Math.sin(t * 5 + i)), 0.0 + 0.03 * Math.sin(t * 4 + i), 0.6); c.rotation.z = s * 0.05 * Math.sin(t * 3); });
    labBub.forEach((m, i) => { const s = i % 2 ? 1 : -1, u = (t * 1.1 + rnd(i) * 5) % 1; m.visible = true; m.position.set(s * (1.2 + 0.12 * u + rnd(i + 1) * 0.12), -0.55 + u * 0.6, 0.2 + rnd(i + 4) * 0.9); m.scale.setScalar(0.7 + rnd(i) * 1.2); });
    upArrow.forEach((a, i) => { const s = i ? 1 : -1; a.visible = q > 0.05; a.rotation.z = -s * PI / 2; a.position.set(s * 1.5, 0.75, 1.3); a.scale.setScalar(Math.max(0.01, q * 0.8)); });
    st.move({p: [0.8, 1.4, 11], q: [0, -0.1, 0.6], fov: 30}, {p: [-0.4, 0.9, 9.6], q: [0, -0.1, 0.6], fov: 30}, prog(t, tBub, tThat4 - tBub)); end(lab); badge('ICE SLIPS PAST', 540, 400, 100, L(4, 'slip') - 0.1, t, {color: '#8ef06a'});
  });
  fx(tBub, 'bubbles', 0.8); fx(L(4, 'slip'), 'slide', 0.5);
  shot('bubbler', tThat4 - 0.05, (t) => {
    k.parts(2); cruise(t, 2, {v: 3.6, push: 0.22}); A.water.material.opacity = 0.6; bub(bubA, t, () => true, 0.5); smoke(smokeA, t);
    st.move({p: [5.5, 2.6, 12.5], q: [0.2, 0.2, 0.5], fov: 34}, {p: [7, 2.2, 11.5], q: [0.6, 0.2, 0.5], fov: 34}, prog(t, tThat4, 2.4), 0.02, t); end(arc); label('THE BUBBLER', tThat4 + 0.08, t, 430, k.noz[4], [0, 0, 0], 84);
  });
  fx(tThat4 + 0.1, 'ding', 0.55); fx(tThat4 + 0.3, 'bubbles', 0.5);

  /* ---------- 5 squeezed ---------- */
  const tAnd5 = L(5, 'and'), tLike5 = L(5, 'like');
  shot('wind', L(5) - 0.05, (t) => {
    k.parts(2); const cl = ease(t, L(5, 'packs') - 0.2, 1.1), half = lerp(2.6, 1.22, cl); cruise(t, 2, {v: 0.4 * (1 - cl), brk: false, edge: 3.2, half}); A.stream(t * 0.4, {beam: hb(2), half, t, n: 18});
    windA.forEach((m, i) => { const u = (t * 1.6 + i / 8) % 1, s = i % 2 ? 1 : -1; m.visible = true; m.position.set(-4 + (i % 4) * 2.6, 0.6, s * lerp(9, 2.5, u)); m.rotation.y = PI / 2; m.material.opacity = 0.85 * Math.sin(u * PI); });
    pushA.forEach((a, i) => { const s = i % 2 ? 1 : -1; a.visible = cl > 0.15; a.rotation.set(-s * PI / 2, 0, 0); a.position.set(i < 2 ? -1.2 : 1.2, 0.5, s * (half + 2.4 - 0.2 * Math.sin(t * 8))); a.scale.setScalar(Math.max(0.01, clamp(cl * 2))); });
    st.move({p: [0, 19, 4.5], q: [0, 0, 0.3], fov: 34}, {p: [0, 16, 4], q: [0, 0, 0.3], fov: 34}, prog(t, L(5), tAnd5 - L(5))); end(arc); badge('WIND', 540, 330, 150, L(5, 'wind') - 0.1, t, {color: '#bfe9ff'});
  });
  fx(L(5, 'wind') - 0.1, 'wind', 0.8); fx(L(5, 'packs'), 'creak', 0.7);
  const sqz = (t, t0, egg) => { slice.visible = true; labWater.visible = true; const q = ease(t, t0, 0.8); labIce.forEach((m, i) => { const s = i ? 1 : -1; m.visible = true; m.position.set(s * (lerp(4.9, 3.62, q) + (egg ? 0.06 : 0.05) - (egg ? 0.5 * q : 0.12 * q)), egg ? -0.02 - 0.1 * q : 0.0, 0.6); m.rotation.z = egg ? s * 0.1 * q : 0; }); sqArrow.forEach((a, i) => { const s = i ? 1 : -1; a.visible = true; a.position.set(s * (5.2 - 0.3 * q + 0.1 * Math.sin(t * 9)), 0.75, 1.3); }); return q; };
  shot('squeeze', tAnd5 - 0.05, (t) => {
    mood('squeeze'); k.root.visible = false; SL.set(0); const t0 = L(5, 'squeezes') - 0.25, q = sqz(t, t0, 0), c = ease(t, t0 + 0.5, 0.5); slice.scale.set(1 - 0.13 * c, 1 + 0.05 * c, 1); slice.position.x = 0.02 * Math.sin(t * 50) * c; dents.forEach((d) => (d.visible = c > 0.3));
    st.move({p: [0, 1.6, 13], q: [0, 0, 0.6], fov: 30}, {p: [0.6, 1.1, 11.2], q: [0, 0, 0.6], fov: 30}, prog(t, tAnd5, tLike5 - tAnd5), 0.05 * c, t); end(lab); O.mark(false, 540, 430, 74, clamp(spring(t, L(5, 'hull'), 2.4, 8), 0, 1.2)); void q;
  });
  fx(L(5, 'squeezes') - 0.1, 'strain', 0.6); fx(L(5, 'hull'), 'crunch', 0.9);
  const tNut = L(5, 'nutcracker');
  shot('nut', tLike5 - 0.05, (t) => {
    k.root.visible = false; nutc.visible = true; nutc.position.set(0.3, 1.0, 0); nutc.rotation.set(0.25, -0.3, 0); const u = Math.max(0, t - tNut - 0.12), cl = ease(t, tLike5, tNut + 0.12 - tLike5), a = lerp(0.3, 0.115, cl) - (u > 0 ? 0.05 : 0); NU.up.rotation.z = a; NU.dn.rotation.z = -a;
    NU.halves.forEach((h, i) => { const s = i ? 1 : -1; h.position.set(0, 0, u > 0 ? s * (0.25 + u * 1.5) : 0); h.rotation.x = u > 0 ? s * u * 4 : 0; h.position.y = u > 0 ? u * 1.2 - 3 * u * u : 0; }); burst(chipS, t, tNut + 0.12, [-0.5, 1.2, 0], 2.2);
    st.move({p: [1.5, 3.4, 8.8], q: [0.2, 1.0, 0], fov: 32}, {p: [0.6, 2.8, 7.6], q: [0, 1.0, 0]}, prog(t, tLike5, 1.5), u > 0 ? 0.05 * Math.exp(-8 * u) : 0, t); end(shop); badge('CRUNCH', 540, 400, 150, tNut + 0.12, t, {color: '#ff8a8a', rot: -0.05});
  });
  fx(tLike5, 'squeak', 0.4); fx(tNut + 0.12, 'nutcrack', 1);

  /* ---------- 6 egg hull + ice belt ---------- */
  const tNow6 = L(6, 'now'), tThen6 = L(6, 'then'), tThat6 = L(6, "that's");
  shot('round', L(6) - 0.05, (t) => {
    mood('round'); k.root.visible = false; slice.visible = true; const e = ease(t, L(6, 'round') - 0.1, 0.8); SL.set(Math.round(e * 12) / 12); slice.rotation.y = 0.5 * Math.sin((t - L(6)) * 1.3) - 0.2; const q = squash(t, L(6, 'round') + 0.7, 0.1); slice.scale.set(1 + q, 1 - q, 1);
    st.move({p: [1, 1.6, 9.5], q: [0, 0.1, 0.6], fov: 30}, {p: [-0.5, 1.0, 8.4], q: [0, 0.1, 0.6], fov: 30}, prog(t, L(6), tNow6 - L(6))); end(lab); badge('LIKE AN EGG', 540, 380, 116, L(6, 'egg') - 0.15, t);
  });
  fx(L(6, 'round'), 'bendup', 0.7); fx(L(6, 'egg') - 0.1, 'pop', 0.6);
  shot('lift', tNow6 - 0.05, (t) => {
    mood('lift'); k.root.visible = false; SL.set(1); const t0 = L(6, 'squeeze') - 0.2, q = sqz(t, t0, 1), up = clamp(spring(t, L(6, 'lifts') - 0.15, 1.6, 5), 0, 1.3); slice.position.y = 0.55 * up * q; slice.rotation.z = 0.04 * Math.sin(t * 5) * up;
    upArrow.forEach((a, i) => { const s = i ? 1 : -1; a.visible = up > 0.05; a.rotation.z = 0; a.position.set(s * 0.55, 1.2 + 0.55 * up + 0.1 * Math.sin(t * 8), 1.3); a.scale.setScalar(Math.max(0.01, Math.min(1, up))); });
    st.move({p: [-0.6, 1.5, 13], q: [0, 0.2, 0.6], fov: 30}, {p: [0.4, 1.9, 11.6], q: [0, 0.4, 0.6], fov: 30}, prog(t, tNow6, tThen6 - tNow6)); end(lab); badge('LIFTS', 540, 330, 150, L(6, 'lifts') - 0.05, t, {color: '#8ef06a'}); O.mark(true, 540, 500, 64, clamp(spring(t, L(6, 'instead'), 2.4, 8), 0, 1.2));
  });
  fx(L(6, 'squeeze'), 'creak', 0.6); fx(L(6, 'lifts') - 0.1, 'slide', 0.8); fx(L(6, 'instead'), 'ding', 0.4);
  const clipP = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
  shot('belt', tThen6 - 0.05, (t) => {
    k.parts(3); put(arc); A.layout({ice: false}); A.water.material.opacity = 0.55; const w = ease(t, L(6, 'wrap') - 0.15, L(6, 'steel') - L(6, 'wrap') + 0.4), xr = lerp(3.8, -3.8, w); clipP.constant = -xr; k.belt.material.clippingPlanes = w < 1 ? [clipP] : null; k.body.rotation.x = 0.02 * Math.sin(t * 2);
    sparks.forEach((m, i) => { const s = i % 2 ? 1 : -1, u = (t * 4 + i * 0.37) % 1; m.visible = w > 0.01 && w < 0.99; m.position.set(xr + (rnd(i) - 0.5) * 0.2, 0.1 + u * 0.9 * rnd(i + 3), s * (halfBeam(clamp(xr, -3.5, 3.5), WL, 1, 1) + 0.1 + u * 0.4)); m.scale.setScalar(1 - u); m.rotation.set(t * 9, i, 0); });
    st.move({p: [9.5, 3.4, 14.5], q: [0.6, 0.4, 0], fov: 34}, {p: [6, 2.6, 15], q: [0, 0.4, 0], fov: 34}, smooth(prog(t, tThen6, tThat6 - tThen6))); end(arc); badge('EXTRA-THICK STEEL', 540, 400, 88, L(6, 'extra-thick') - 0.1, t);
  });
  fx(L(6, 'wrap') - 0.1, 'weld', 0.8); fx(L(6, 'steel'), 'clunk', 0.8);
  shot('beltlabel', tThat6 - 0.05, (t) => {
    k.parts(3); cruise(t, 3, {v: 3.4, push: 0.2}); bub(bubA, t, () => true, 0.5); smoke(smokeA, t);
    st.move({p: [-9.5, 3.8, 14], q: [0, 0.5, 0], fov: 35}, {p: [-8, 3.2, 14.6], q: [0.3, 0.5, 0], fov: 35}, prog(t, tThat6, 2.5), 0.02, t); end(arc); label('THE ICE BELT', tThat6 + 0.08, t, 430, k.hullG, [0.6, WL + 0.05, 1.3], 84);
  });
  fx(tThat6 + 0.1, 'ding', 0.55); fx(tThat6 + 0.6, 'crack', 0.45);

  /* ---------- 7 stuck ---------- */
  const tUnt = L(7, 'until'), tNow7 = L(7, 'now'), tNo7 = L(7, 'no'), tSo7 = L(7, 'so');
  shot('perfect', L(7) - 0.05, (t) => {
    k.parts(3); cruise(t, 3, {v: 3.6, push: 0.2}); bub(bubA, t, () => true, 0.5); smoke(smokeA, t);
    st.move({p: [13, 2.2, 7], q: [1.5, 1.2, 0], fov: 36}, {p: [12, 2.0, 5.5], q: [1.5, 1.2, 0], fov: 36}, prog(t, L(7), tUnt - L(7)), 0.03, t); end(arc); badge('PERFECT.', 540, 400, 140, L(7), t, {color: '#8ef06a'});
  });
  fx(L(7), 'ding', 0.5); fx(L(7) + 0.3, 'crack', 0.4);
  const stuck = (t, o = {}) => { put(arc); A.scroll(77); A.layout({edge: 2.3, half: 1.1}); k.body.rotation.z = 0.03; k.spin(t * (o.spin ?? 3)); k.body.position.x = (o.shake ?? 0.012) * Math.sin(t * 58); };
  shot('clamp', tUnt - 0.05, (t) => {
    k.parts(3); const c = ease(t, L(7, 'clamps') - 0.25, 0.5), u = Math.max(0, t - L(7, 'clamps') - 0.2); put(arc); A.scroll(77 - 3 * (1 - c) * (L(7, 'clamps') - t)); A.layout({edge: 2.3 + 2 * (1 - c), half: lerp(1.9, 1.1, c)}); k.body.rotation.z = 0.03 * c; k.spin(t * 12); k.root.position.x = u > 0 ? -0.1 * Math.exp(-5 * u) * Math.sin(20 * u) : 0; smoke(smokeA, t);
    st.move({p: [4, 9, 12], q: [0, 0.3, 0], fov: 34}, {p: [3, 7.5, 11], q: [0, 0.3, 0], fov: 34}, prog(t, tUnt, tNow7 - tUnt), u > 0 ? 0.08 * Math.exp(-6 * u) : 0, t); end(arc); badge('CLAMP!', 540, 380, 150, L(7, 'clamps') + 0.15, t, {color: '#ff8a8a', rot: -0.04});
  });
  fx(L(7, 'clamps') + 0.15, 'thud', 1); fx(L(7, 'clamps') + 0.2, 'creak', 0.7);
  shot('top', tNow7 - 0.05, (t) => {
    k.parts(3); stuck(t); pole.visible = true; pole.position.set(7, 0.15, -6); pole.scale.setScalar(1.8); smoke(smokeA, t);
    st.move({p: [6, 9, 20], q: [1.5, 1, -1], fov: 36}, {p: [16, 34, 46], q: [3, 1, -3], fov: 36}, outCubic(prog(t, tNow7, tNo7 - tNow7))); end(arc); badge('STUCK', 540, 330, 190, L(7, 'stuck') - 0.05, t, {color: '#ff8a8a'}); badge('top of the world', 540, 500, 72, L(7, 'top') - 0.1, t);
  });
  fx(L(7, 'stuck'), 'buzz', 0.45); fx(L(7, 'top'), 'wind', 0.7);
  const tComing = L(7, 'coming');
  shot('tow', tNo7 - 0.05, (t) => {
    k.parts(3); stuck(t); const a = tNo7 - 0.05, tf = tComing - 0.15, kk = clamp((t - a) / (tf - a)), u = Math.max(0, t - tf); truck.visible = true; hole.visible = u > 0; hole.position.set(7.5, 0.16, 3.2);
    truck.position.set(lerp(15, 7.5, kk), 0.15 - (u > 0 ? Math.min(2.2, 6 * u * u) : 0), 3.2); truck.rotation.set(0, PI, u > 0 ? -Math.min(0.9, u * 3) : 0); truck.userData.wheels.forEach((w) => (w.rotation.z = t * 12)); burst(chipA, t, tf, [7.5, 0.3, 3.2], 3);
    bearAt(6.2, 0.15, 5.2, -0.4); hop(t, tf + 0.15, 0.5);
    st.move({p: [12, 3.4, 13], q: [7, 0.8, 2.4], fov: 34}, {p: [11, 2.8, 11.5], q: [7.2, 0.5, 2.6], fov: 34}, prog(t, a, tSo7 - a), u > 0 ? 0.08 * Math.exp(-6 * u) : 0, t); end(arc); badge('NO TOW TRUCK', 540, 400, 104, tComing - 0.1, t, {color: '#ff8a8a'});
  });
  fx(tNo7, 'engine', 0.5); fx(tComing - 0.15, 'crack', 1); fx(tComing - 0.02, 'splash', 1);
  shot('question', tSo7 - 0.05, (t) => {
    k.parts(3); stuck(t, {spin: 14, shake: 0.02}); smoke(smokeA, t, true, 0.4);
    st.move({p: [10.5, 1.3, 4.5], q: [0.5, 1.6, 0], fov: 36}, {p: [8.5, 1.1, 3.2], q: [0.5, 1.9, 0], fov: 36}, smooth(prog(t, tSo7, 1.8))); end(arc); badge('?', 540, 420, 330, L(7, 'how'), t, {rot: 0.08 * Math.sin(t * 5)});
  });
  fx(tSo7, 'strain', 0.5); fx(L(7, 'how'), 'pop', 0.6);

  /* ---------- 8 wiggle: heeling tanks ---------- */
  const tOne = L(8, 'one'), tThe8 = L(8, 'the'), tThose = L(8, 'those');
  const rock = (t, t0, per = 1.0, amp = 0.16) => (t > t0 ? amp * Math.sin(((t - t0) / per) * 2 * PI) * Math.min(1, (t - t0) * 2) : 0);
  shot('wiggle', L(8) - 0.05, (t) => {
    k.parts(4); stuck(t, {shake: 0}); k.body.rotation.x = rock(t, L(8, 'wiggle') - 0.15, 0.7, 0.2); bearAt(2.4, 0.15, 3.2, PI / 2 + 0.3); TB.head.rotation.z = -k.body.rotation.x * 1.5;
    st.move({p: [15, 3.2, 0.01], q: [0, 1.3, 0], fov: 34}, {p: [13, 2.6, 0.01], q: [0, 1.3, 0], fov: 34}, prog(t, L(8), tOne - L(8))); end(arc); badge('WIGGLE!', 540, 360, 170, L(8, 'wiggle'), t, {rot: 0.5 * k.body.rotation.x});
  });
  fx(L(8, 'wiggle'), 'boing', 0.8); fx(L(8, 'wiggle') + 0.35, 'slosh', 0.6);
  shot('tanks', tOne - 0.05, (t) => {
    mood('tanks'); k.root.visible = false; SL.set(1); slice.visible = true; SL.tanks.visible = true; labWater.visible = true; const t0 = L(8, 'throws') - 0.1, ph = Math.max(0, t - t0) / 1.25, a = 0.5 + 0.46 * Math.sin(ph * 2 * PI) * Math.min(1, ph * 3); SL.fill(a, t * 14); slice.rotation.z = (a - 0.5) * 0.42;
    labIce.forEach((m, i) => { const s = i ? 1 : -1; m.visible = true; m.position.set(s * 3.72, -0.05, 0.6); m.rotation.z = 0; });
    st.move({p: [0.8, 1.3, 9.8], q: [0, 0.15, 0.6], fov: 30}, {p: [-0.6, 1.0, 8.8], q: [0, 0.15, 0.6], fov: 30}, prog(t, tOne, tThe8 - tOne)); end(lab);
    badge('400 TONS', 540, 320, 140, L(8, 'four') - 0.05, t, {color: '#8fdcff'}); badge('IN 15 SECONDS', 540, 470, 88, L(8, 'fifteen') - 0.05, t);
  });
  fx(L(8, 'throws'), 'pour', 0.7); fx(L(8, 'four'), 'slosh', 0.9); fx(L(8, 'side'), 'slosh', 0.8); fx(L(8, 'fifteen'), 'tick', 0.8); fx(L(8, 'fifteen') + 0.25, 'tick', 0.8);
  const tLoose = L(8, 'loose');
  shot('rocks', tThe8 - 0.05, (t) => {
    k.parts(4); const u = Math.max(0, t - tLoose + 0.1), free = ease(t, tLoose - 0.1, 0.8); put(arc); A.scroll(77 + free * 3 + u * 2.5); const half = lerp(1.1, 1.75, ease(t, L(8, 'rocks') - 0.1, 1.2)); A.layout({edge: 2.3 + 0.6 * (1 - free), half}); k.body.rotation.x = rock(t, tThe8, 0.8, 0.2) * (1 - 0.7 * free); k.body.rotation.z = 0.03 * (1 - free); k.spin(t * 14);
    A.stream(u * 3, {beam: hb(4), half, t, n: 16}); A.crack(1, 2.6); A.wake(t, -3.9, free > 0.3); smoke(smokeA, t); burst(chipA, t, L(8, 'rocks') + 0.2, [0, 0.3, 1.3], 2.5);
    st.move({p: [-7, 6.5, 12], q: [0, 0.6, 0], fov: 36}, {p: [-5.5, 5.4, 11.5], q: [0.5, 0.6, 0], fov: 36}, prog(t, tThe8, tThose - tThe8), 0.03, t); end(arc); badge('SHAKES LOOSE', 540, 400, 104, L(8, 'shakes'), t, {color: '#8ef06a'});
  });
  fx(L(8, 'rocks'), 'creak', 0.7); fx(L(8, 'rocks') + 0.2, 'crack', 0.9); fx(L(8, 'shakes'), 'crack', 0.7); fx(tLoose, 'splash', 0.7);
  shot('heel', tThose - 0.05, (t) => {
    mood('heel'); k.root.visible = false; SL.set(1); slice.visible = true; SL.tanks.visible = true; const a = 0.5 + 0.4 * Math.sin((t - tThose) * 4); SL.fill(a, t * 14); slice.rotation.set(0, -0.55, (a - 0.5) * 0.3);
    st.move({p: [1.8, 1.5, 8], q: [0, 0.15, 0.4], fov: 30}, {p: [1.2, 1.2, 7.2], q: [0, 0.15, 0.4], fov: 30}, prog(t, tThose, 2.2)); end(lab); label('HEELING TANKS', tThose + 0.1, t, 400, SL.tk[1].t, [0, 0.3, 0], 80);
  });
  fx(tThose + 0.1, 'ding', 0.55); fx(tThose + 0.4, 'slosh', 0.5);

  /* ---------- 9 diesel ---------- */
  const tAnd9 = L(9, 'and');
  const gauge = (x, y, v) => { const c = ctx; c.save(); c.translate(x, y); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 0, 150, PI, 0); c.lineTo(150, 30); c.lineTo(-150, 30); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 132, PI, 0); c.fill(); c.fillStyle = '#ff4b4b'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 132, PI, PI * 1.25); c.fill(); c.strokeStyle = '#1b1830'; c.lineWidth = 14; c.lineCap = 'round'; const a = PI + PI * clamp(v); c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 108, Math.sin(a) * 108); c.stroke(); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 0, 20, 0, 7); c.fill(); c.restore(); O.text('E', x - 104, y - 30, 44, {color: '#1b1830', stroke: 0}); O.text('F', x + 104, y - 30, 44, {color: '#1b1830', stroke: 0}); };
  shot('diesel', L(9) - 0.05, (t) => {
    k.parts(4); cruise(t, 4, {v: 3.8, push: 0.2}); bub(bubA, t, () => true, 0.5); smoke(smokeA, t, true, 1.6);
    st.move({p: [-11, 5.5, 11], q: [-1.2, 1.9, 0], fov: 36}, {p: [-9.5, 4.6, 10.5], q: [-1.2, 1.9, 0], fov: 36}, prog(t, L(9), tAnd9 - L(9)), 0.03, t); end(arc);
    const g = clamp(spring(t, L(9, 'burn') - 0.15, 2.4, 9), 0, 1.1); if (g > 0.02) { ctx.save(); ctx.translate(540, 560); ctx.scale(g, g); ctx.translate(-540, -560); gauge(540, 600, 0.95 - 0.8 * ease(t, L(9, 'burn'), tAnd9 - L(9, 'burn') - 0.2)); ctx.restore(); } badge('70+ TONS A DAY', 540, 300, 100, L(9, 'seventy') - 0.05, t, {color: '#ffc27a'});
  });
  fx(L(9), 'crack', 0.6); fx(L(9, 'burn'), 'engine', 0.7); fx(L(9, 'seventy'), 'gulp', 0.9);
  shot('pump', tAnd9 - 0.05, (t) => {
    k.root.visible = false; A.layout({edge: -40, half: 30, sides: false}); A.scroll(31); pole.visible = true; pole.position.set(-1.7, 0.15, -0.5); pole.scale.setScalar(1.25); pumpG.visible = true; const q = clamp(spring(t, L(9, 'gas') - 0.2, 2, 6), 0, 1.2); pumpG.position.set(1.1, 0.15, 0); pumpG.scale.setScalar(Math.max(0.01, 1.4 * q)); pumpG.rotation.y = -0.3; pumpG.material; const x = L(9, 'north') - 0.15, u = Math.max(0, t - x); pumpG.scale.y = 1.4 * q * (u > 0 ? Math.max(0.001, 1 - u * 6) : 1);
    bearAt(3.6, 0.15, 1.2, PI + 0.6, 1.3); TB.head.rotation.z = 0.25 * Math.sin(t * 3); st.sunAt(arc, 0, 1, 0);
    st.move({p: [1.5, 3.2, 12], q: [0.6, 1.6, 0], fov: 34}, {p: [0.8, 2.6, 10.5], q: [0.6, 1.6, 0], fov: 34}, prog(t, tAnd9, 2.6)); end(arc); badge('NO GAS STATION', 540, 380, 100, L(9, 'no'), t, {color: '#ff8a8a'}); O.mark(false, 760, 760, 70, clamp(spring(t, x, 2.4, 8), 0, 1.2));
  });
  fx(L(9, 'gas') - 0.15, 'pop', 0.7); fx(L(9, 'north') - 0.15, 'plop', 0.9); fx(L(9, 'pole'), 'wind', 0.6);

  /* ---------- 10 nuclear ---------- */
  const tNow10 = L(10, 'now'), tThat10 = L(10, "that's"), tThat10b = L(10, "that's", 2);
  shot('nuclear', L(10) - 0.05, (t) => {
    k.parts(5); put(arc); A.layout({ice: false}); const t0 = L(10, 'nuclear') - 0.3, d = drop(t, t0, 0.4), u = Math.max(0, t - t0 + 0.25); k.reactor.position.y = 5 * d; const q = squash(t, t0 + 0.4, 0.14); k.reactor.scale.set(1 + q, 1 - q, 1 + q); k.body.position.y = -0.2 * (t > t0 + 0.4 ? Math.exp(-5 * (t - t0 - 0.4)) * Math.cos(9 * (t - t0 - 0.4)) : 0);
    hk2.visible = true; hk2.userData.set(0.55, 12, Math.max(H - WL + 1.25 + 5 * d, lerp(2.1, 8, clamp((t - t0 - 0.4) * 1.2)))); oldFuel.forEach((f, i) => { const s = i ? 1 : -1; f.visible = u < 1.5; f.position.set(0.55 + u * 1.5, H - WL + 0.32 + (u > 0 ? 5 * u - 7 * u * u : 0), s * (0.42 + u * 3.5)); f.rotation.set(u * 5, 0, PI / 2 + u * 3); });
    k.glow.scale.set(1 + 0.3 * Math.sin(t * 8), 0.5, 1 + 0.3 * Math.sin(t * 8));
    st.move({p: [7.5, 5, 13], q: [0.6, 1.6, 0], fov: 34}, {p: [6, 3.8, 11], q: [0.6, 1.3, 0], fov: 34}, smooth(prog(t, L(10), tNow10 - L(10))), t > t0 + 0.4 ? 0.08 * Math.exp(-6 * (t - t0 - 0.4)) : 0, t); end(arc); badge('GO NUCLEAR', 540, 380, 124, L(10, 'nuclear') - 0.05, t, {color: '#7dffd9'});
  });
  fx(L(10, 'go'), 'whoosh', 0.7); fx(L(10, 'nuclear') + 0.1, 'thud', 1); fx(L(10, 'nuclear') + 0.25, 'hum', 0.6);
  const compare = (t, t0) => { k.root.visible = false; barrels.forEach((b, i) => { const row = Math.floor(i / 5), c = i % 5, lay = row < 3 ? 0 : row < 5 ? 1 : 2, q = clamp(spring(t, t0 + i * 0.02, 2.6, 9), 0, 1.15); b.visible = true; b.position.set(-3.6 + c * 0.75 + (lay ? 0.37 * lay : 0), -3.4 + lay * 0.92, -1 + (row % 3) * 0.75); b.scale.setScalar(Math.max(0.01, q)); }); scale.visible = true; scale.position.set(2.2, -3.4, 0.8); scale.scale.setScalar(1.25); };
  shot('grams', tNow10 - 0.05, (t) => {
    mood('grams'); compare(t, tNow10); const tp = L(10, 'two') - 0.2, d = drop(t, tp, 0.3); pellet.visible = t > tp; pellet.position.set(2.2, -2.42 + d * 3, 0.8); pellet.scale.setScalar(1.3);
    st.move({p: [0, 0.4, 15], q: [-0.3, -2.2, 0], fov: 32}, {p: [1.2, -0.6, 12], q: [1.0, -2.4, 0], fov: 32}, smooth(prog(t, tNow10, tThat10 - tNow10))); end(lab); badge('70 TONS', 300, 560, 92, tNow10 + 0.15, t, {color: '#ffc27a'}); badge('200 g', 800, 700, 120, L(10, 'two'), t, {color: '#7dffd9'}); badge('ONE DAY OF ICE', 540, 300, 84, L(10, 'day') - 0.1, t);
  });
  fx(tNow10 + 0.1, 'rattle', 0.6); fx(L(10, 'two') + 0.1, 'tick', 1);
  shot('apple', tThat10 - 0.05, (t) => {
    mood('apple'); compare(t, tNow10); pellet.visible = false; const d = drop(t, tThat10, 0.32), q = squash(t, tThat10 + 0.32, 0.2); app.visible = true; app.position.set(2.2, -2.56 + d * 4, 0.8); app.scale.set(0.7 * (1 + q), 0.7 * (1 - q), 0.7 * (1 + q)); app.rotation.y = t * 0.6;
    st.move({p: [3.4, -0.6, 7.5], q: [2.2, -2.2, 0.6], fov: 32}, {p: [3.0, -1.0, 6.4], q: [2.2, -2.1, 0.6], fov: 32}, prog(t, tThat10, tThat10b - tThat10)); end(lab); badge('ONE APPLE', 540, 380, 130, L(10, 'one') - 0.05, t, {color: '#ff8a8a'});
  });
  fx(tThat10 + 0.3, 'thump', 0.9); fx(L(10, 'apple'), 'crunchbite', 0.8);
  shot('real', tThat10b - 0.05, (t) => {
    k.parts(5); cruise(t, 5, {A: A2, scene: dusk, v: 3.6, push: 0.2}); smoke(steamD, t, true, 0.7); k.glow.scale.set(1 + 0.3 * Math.sin(t * 8), 0.5, 1 + 0.3 * Math.sin(t * 8));
    st.move({p: [13, 3, 10], q: [0.6, 1.3, 0], fov: 36}, {p: [11.5, 2.4, 9], q: [0.8, 1.3, 0], fov: 36}, prog(t, tThat10b, 2.4), 0.03, t); end(dusk); badge('REAL SHIP', 540, 380, 150, L(10, 'real') - 0.05, t, {rot: -0.05}); badge('nuclear icebreakers, since 1959', 540, 520, 56, L(10, 'ship'), t);
  });
  fx(tThat10b, 'horn', 0.7); fx(tThat10b + 0.5, 'crack', 0.5);

  /* ---------- 11 ridges ---------- */
  const tFar = L(11, 'far');
  shot('ridge', L(11) - 0.05, (t) => {
    k.parts(5); const kk = prog(t, L(11) - 0.05, tFar - L(11) + 0.4), X = lerp(15, 5.3, outCubic(kk)); cruise(t, 5, {d: kk * 9, v: 3 * (1 - kk), brk: false, edge: 3.2, half: 1.75}); rdg.visible = true; rdg.position.set(X, 0.15, 0); smoke(steamD.map(() => smokeA[0]).slice(0, 0), t);
    st.move({p: [-6, 5, 13], q: [3, 1, 0], fov: 36}, {p: [-2, 3.6, 12], q: [4, 1.2, 0], fov: 36}, prog(t, L(11), tFar - L(11))); end(arc); badge('ICE RIDGE', 540, 380, 130, L(11, 'ridges') - 0.1, t, {color: '#bfe9ff'});
  });
  fx(L(11, 'piles'), 'gravel', 0.7); fx(L(11, 'ridges'), 'thud', 0.8);
  shot('toothick', tFar - 0.05, (t) => {
    k.parts(5); put(arc); A.scroll(40); A.layout({edge: 3.3, half: 1.75}); rdg.visible = true; rdg.position.set(5.3, 0.15, 0); const cy = ((t - tFar) / 1.1) % 1, up = Math.sin(clamp(cy * 1.4) * PI); k.body.rotation.z = 0.09 * up; k.body.position.y = 0.2 * up; k.root.position.x = 0.9 * up - 0.5; k.spin(t * 16);
    st.move({p: [3, 1.6, 12.5], q: [3.6, 1.2, 0], fov: 34}, {p: [4.4, 1.3, 11], q: [3.9, 1.3, 0], fov: 34}, prog(t, tFar, 2), 0.04 * up, t); end(arc); badge('TOO THICK', 540, 380, 130, L(11, 'thick') - 0.05, t, {color: '#ff8a8a'}); O.mark(false, 540, 560, 70, clamp(spring(t, L(11, 'bow') - 0.1, 2.4, 8), 0, 1.2));
  });
  fx(tFar + 0.2, 'thud', 0.8); fx(L(11, 'thick'), 'strain', 0.6); fx(L(11, 'bow'), 'buzz', 0.45);

  /* ---------- 12 pods, and backwards ---------- */
  const tThen12 = L(12, 'then'), tAnd12 = L(12, 'and'), tThe12 = L(12, 'the', 4), tThat12 = L(12, "that's");
  const under = (t) => { put(deep, 0, 0, 0); ceil.forEach((c, i) => { c.visible = true; c.position.z = (i % 2 ? 1 : -1) * (9 + (i % 3)); }); };
  shot('pods', L(12) - 0.05, (t) => {
    const t0 = L(12, 'hang') - 0.1, u = Math.max(0, t - t0); k.parts(6); under(t); oldProp.visible = u < 1.2; oldProp.position.set(-3.0 - u * 0.5, 0.3 - WL - 3 * u * u, 0); oldProp.rotation.set(u * 6, 0, u * 2);
    k.pods.forEach((p, i) => { const q = clamp(spring(t, L(12, 'pods') - 0.3 + i * 0.12, 2.4, 8), 0, 1.2); p.g.scale.setScalar(Math.max(0.01, q)); p.turn.rotation.y = 2 * PI * ease(t, L(12, 'spin') - 0.1, tThen12 - L(12, 'spin')) * (i ? 1 : -1); }); k.spin(t * 12);
    st.move({p: [-7.5, -2.3, 5.5], q: [-2.7, -0.7, 0], fov: 34}, {p: [-6.4, -1.9, 3.6], q: [-2.8, -0.7, 0], fov: 34}, smooth(prog(t, L(12), tThen12 - L(12)))); end(deep); badge('360°', 540, 380, 170, L(12, 'all') - 0.05, t, {color: '#8fe3ff'});
  });
  fx(L(12, 'hang') - 0.05, 'clunk', 0.7); fx(L(12, 'pods') - 0.25, 'pop', 0.7); fx(L(12, 'pods') - 0.1, 'pop', 0.7); fx(L(12, 'spin'), 'servo', 0.8);
  shot('turn', tThen12 - 0.05, (t) => {
    k.parts(6); put(arc); A.scroll(40); A.layout({edge: 9.5, half: 5.2}); rdg.visible = true; rdg.position.set(10.6, 0.15, 0); const a = ease(t, L(12, 'turn') - 0.15, tAnd12 - L(12, 'turn') + 0.1); k.root.rotation.y = PI * a; k.root.position.x = 2; A.wake(t, 30, false); k.spin(t * 12);
    A.foam.forEach((f, i) => { const u = (t * 0.9 + i / 14) % 1, ang = PI * a + PI + (rnd(i) - 0.5) * 1.2; f.visible = a > 0.02 && a < 0.98; f.position.set(2 + Math.cos(ang) * (3.6 + u * 1.5), 0.03, -Math.sin(ang) * (3.6 + u * 1.5)); f.scale.set(0.8 + u, 0.25, 0.8 + u); f.material.opacity = 0.8 * (1 - u); });
    st.move({p: [3, 22, 5], q: [3, 0, 0.3], fov: 34}, {p: [3, 19, 4.5], q: [3, 0, 0.3], fov: 34}, prog(t, tThen12, tAnd12 - tThen12)); end(arc); badge('TURN AROUND', 540, 330, 110, L(12, 'turn') - 0.05, t);
  });
  fx(L(12, 'turn'), 'whoosh', 0.6); fx(L(12, 'turn') + 0.2, 'slosh', 0.6);
  const chew = (t, t0) => RD.bl.concat(RD.keel).forEach((m, i) => { const p = m.userData.p, hit = t0 + 0.25 + (p.x + 1.6) * 0.45 + rnd(i) * 0.3, u = t - hit; if (u > 0 && Math.abs(p.z) < 1.7) { m.position.set(p.x + u * (1 + rnd(i) * 2), p.y + (p.y > 0 ? 2.5 * u - 5 * u * u : -u * 0.6), p.z + Math.sign(p.z || 1) * u * (1.5 + rnd(i + 2) * 2)); m.rotation.x += 0.3; m.visible = u < 1.4; } else { m.position.copy(p); m.visible = true; } });
  shot('back', tAnd12 - 0.05, (t) => {
    k.parts(6); put(arc); A.scroll(40); const go = ease(t, L(12, 'attack') - 0.1, 2.4); A.layout({edge: 6.4, half: 1.75}); rdg.visible = true; rdg.position.set(7.5, 0.15, 0); chew(t, L(12, 'backwards')); k.root.rotation.y = PI; k.root.position.x = lerp(-1.5, 3.2, go); k.spin(t * 22); k.body.rotation.z = -0.02 * Math.sin(t * 9); smoke(smokeA, t, false);
    burst(chipA, t, L(12, 'backwards') + 0.2, [6.6, 0.3, 0], 3.4);
    st.move({p: [13.5, 4.2, 9.5], q: [4.5, 1, 0], fov: 36}, {p: [12.5, 3.4, 8.5], q: [5, 1, 0], fov: 36}, prog(t, tAnd12, tThe12 - tAnd12), 0.04 * go, t); end(arc); badge('BACKWARDS', 540, 380, 124, L(12, 'backwards') - 0.05, t, {color: '#FFD23F', rot: 0.04});
  });
  fx(L(12, 'attack'), 'engine', 0.7); fx(L(12, 'backwards'), 'beep', 0.5); fx(L(12, 'backwards') + 0.35, 'beep', 0.45); fx(L(12, 'backwards') + 0.5, 'grind', 0.8);
  shot('chew', tThe12 - 0.05, (t) => {
    k.parts(6); under(t); k.spin(t * 26); k.root.rotation.y = 0;
    dBlocks.forEach((m, i) => { const u = (((t - tThe12) * 0.55 + i / 14) % 1), x = -7.2 + u * 4.6, hitx = -3.35; m.visible = x < hitx; m.position.set(x, -0.5 - 0.55 * rnd(i) + 0.3 * Math.sin(i), (rnd(i + 3) - 0.5) * 1.7); m.rotation.set(t * 2 + i, i, t * 1.5); });
    chipD.forEach((m, i) => { const u = ((t * 1.7 + rnd(i) * 3) % 1), a = rnd(i + 1) * 6.28; m.visible = true; m.position.set(-3.1 + u * (1.5 + rnd(i) * 2.5), -0.75 + Math.sin(a) * u * 1.4, (i % 2 ? 0.42 : -0.42) + Math.cos(a) * u * 1.1); m.rotation.set(t * 9 + i, i, t * 7); m.scale.setScalar(1.2 - u * 0.7); });
    dBub.forEach((m, i) => { const u = (t * 1.5 + rnd(i) * 4) % 1; m.visible = true; m.position.set(-3.1 + u * 4, -0.75 + (rnd(i + 2) - 0.5) * 0.9 + u * 0.5, (rnd(i + 5) - 0.5) * 1.6); });
    st.move({p: [-7.6, -1.6, 5.2], q: [-3.2, -0.7, 0], fov: 34}, {p: [-6.6, -1.3, 4.4], q: [-3.2, -0.7, 0], fov: 34}, prog(t, tThe12, tThat12 - tThe12), 0.05, t); end(deep); badge('CHEW', 540, 380, 170, L(12, 'chew') - 0.05, t, {color: '#8ef06a'});
  });
  fx(L(12, 'chew') - 0.1, 'grind', 1); fx(L(12, 'ridge'), 'crack', 0.7); fx(L(12, 'apart'), 'gravel', 0.7);
  shot('das', tThat12 - 0.05, (t) => {
    k.parts(6); put(arc); A.scroll(40 + t); A.layout({edge: -40, half: 30, sides: false}); A.sideL.visible = A.sideR.visible = true; A.sideL.position.set(0, 0, 16.8); A.sideR.position.set(0, 0, -16.8); k.root.rotation.y = PI; k.spin(t * 22); A.stream(-t * 3, {beam: () => 1.25, half: 1.75, t, bow: 9, L: 14});
    rdg.visible = true; rdg.position.set(5.0, 0.15, 0); RD.bl.concat(RD.keel).forEach((m) => { m.position.copy(m.userData.p); m.visible = Math.abs(m.userData.p.z) > 1.9; }); burst(chipA, t, tThat12 + ((t - tThat12) > 0.6 ? 0.6 : 0), [3.9, 0.3, 0], 3);
    st.move({p: [-8, 6, 13.5], q: [0.5, 0.8, 0], fov: 36}, {p: [-6, 5, 13.5], q: [1, 0.8, 0], fov: 36}, prog(t, tThat12, 2.6), 0.03, t); end(arc); label('DOUBLE-ACTING SHIP', tThat12 + 0.1, t, 400, k.hullG, [-2, H + 0.2, 0], 70);
  });
  fx(tThat12 + 0.1, 'ding', 0.55); fx(tThat12 + 0.3, 'grind', 0.5);

  /* ---------- 13 the polar roller ---------- */
  const tNo13 = L(13, 'no'), tIn13 = L(13, 'in'), tOne13 = L(13, 'one');
  shot('remember', L(13) - 0.05, (t) => {
    mood('remember'); k.root.visible = false; SL.set(1); slice.visible = true; slice.rotation.set(0.15, (t - L(13)) * 1.6 + 0.4, 0);
    st.move({p: [0, 2.4, 9], q: [0, 0.1, 0.5], fov: 30}, {p: [0, 1.6, 7.6], q: [0, 0.1, 0.5], fov: 30}, prog(t, L(13), tNo13 - L(13))); st.draw(lab); ctx.fillStyle = 'rgba(70,40,120,0.25)'; ctx.fillRect(0, 0, 1080, 1920); st.vignette(); badge('REMEMBER?', 540, 360, 120, L(13, 'remember') - 0.05, t);
  });
  fx(L(13, 'remember'), 'rewind', 0.6);
  shot('nofins', tNo13 - 0.05, (t) => {
    k.parts(6); under(t); k.root.rotation.y = 0; k.body.rotation.x = 0.12 * Math.sin((t - tNo13) * 4); finG.forEach((f, i) => { const s = i ? 1 : -1; f.visible = true; f.position.set(0, -0.62, s * 1.02); f.rotation.x = s * 0.85; f.material.opacity = 0.3 + 0.2 * Math.sin(t * 10); });
    st.move({p: [10, -2.2, 3.4], q: [0, -0.5, 0], fov: 34}, {p: [8.6, -1.9, 2.6], q: [0, -0.5, 0], fov: 34}, prog(t, tNo13, tIn13 - tNo13)); end(deep); badge('NO FINS', 540, 380, 140, L(13, 'fins') - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 540, 560, 64, clamp(spring(t, L(13, 'steady'), 2.4, 8), 0, 1.2));
  });
  fx(L(13, 'fins'), 'buzz', 0.4); fx(L(13, 'steady'), 'wobble', 0.6);
  const roll = (t, amp = 1) => { put(sea); S.update(t, 0.75); k.root.position.y = S.h(0, 0, t, 0.6); k.body.rotation.x = amp * 0.52 * Math.sin(t * 2.3); k.body.rotation.z = 0.06 * Math.sin(t * 1.7 + 1); k.spin(t * 12); };
  shot('waves', tIn13 - 0.05, (t) => {
    k.parts(6); roll(t);
    st.move({p: [14, 4.5, 2], q: [0, 1.2, 0], fov: 36}, {p: [12.5, 3.6, 3.5], q: [0, 1.2, 0], fov: 36}, prog(t, tIn13, tOne13 - tIn13)); end(sea); badge('ROLLS LIKE A BARREL', 540, 380, 84, L(13, 'rolls') - 0.05, t, {rot: 0.4 * k.body.rotation.x});
  });
  fx(tIn13, 'wave', 0.8); fx(L(13, 'rolls'), 'creak', 0.7); fx(L(13, 'barrel'), 'wave', 0.7);
  shot('roller', tOne13 - 0.05, (t) => {
    k.parts(6); roll(t); const r = k.body.rotation.x; cup.visible = true; k.body.add(cup); cup.position.set(1.95, H - WL + 0.96, clamp(-Math.sin(t * 2.3 - 0.5) * 0.5, -0.5, 0.5)); cup.scale.setScalar(0.6); teddy2.visible = true; k.body.add(teddy2); teddy2.position.set(-0.55, H - WL + 1.15, 0); teddy2.rotation.y = PI / 2; teddy2.scale.setScalar(0.62); teddy2.userData.head.rotation.z = -r;
    st.move({p: [-9, 4.6, 10], q: [0, 1.4, 0], fov: 36}, {p: [-7.5, 3.8, 9.5], q: [0.3, 1.4, 0], fov: 36}, prog(t, tOne13, 2.6), 0, t); st.cam.up.set(Math.sin(-r * 0.25), Math.cos(r * 0.25), 0); st.cam.lookAt(0.2, 1.4, 0); st.cam.updateMatrixWorld(); end(sea); label('"POLAR ROLLER"', L(13, 'polar') - 0.05, t, 400, k.house, [0, 1.7, 0], 80);
  });
  fx(tOne13, 'wave', 0.7); fx(L(13, 'polar'), 'ding', 0.55); fx(L(13, 'roller'), 'slide', 0.5);

  /* ---------- 14 recap + loop ---------- */
  const tWig = L(14, 'wiggle'), tAnd14 = L(14, 'and'), tFrom = L(14, 'from');
  shot('recap-snap', L(14) - 0.05, (t) => {
    k.parts(6); const edge = cruise(t, 6, {v: 3.8, push: 0.2}); bub(bubA, t, () => true, 0.5); bearAt(edge + 3.2, 0.15, 3.4, PI + 0.4, 1.2); hop(t, L(14, 'snap'), 0.4); void edge;
    st.move({p: [10.5, 0.9, 0.9], q: [0, 1.5, 0], fov: 40}, {p: [9, 0.8, 0.6], q: [0, 1.7, 0], fov: 40}, prog(t, L(14), tWig - L(14)), 0.04, t); end(arc); badge('SNAP IT', 540, 330, 130, L(14, 'snap') - 0.05, t, {color: '#8ef06a'}); badge("DON'T CUT IT", 540, 480, 80, L(14, "don't") - 0.05, t);
  });
  fx(L(14, 'snap'), 'crack', 0.9); fx(L(14, "don't"), 'crack', 0.5);
  shot('recap-wiggle', tWig - 0.05, (t) => {
    k.parts(6); stuck(t, {shake: 0}); k.body.rotation.x = rock(t, tWig - 0.1, 0.6, 0.22); A.crack(1, 2.6);
    st.move({p: [0.5, 17, 5], q: [0, 0, 0.2], fov: 30}, {p: [0.5, 14.5, 4.5], q: [0, 0, 0.2], fov: 30}, prog(t, tWig, tAnd14 - tWig)); end(arc); badge('WIGGLE', 540, 360, 150, tWig, t, {rot: 0.5 * k.body.rotation.x});
  });
  fx(tWig, 'boing', 0.7); fx(tWig + 0.3, 'slosh', 0.6);
  shot('recap-hold', tAnd14 - 0.05, (t) => {
    k.parts(6); roll(t, 0.85); st.move({p: [10, 6.5, 12], q: [0, 1, 0], fov: 36}, {p: [9, 5.5, 11.5], q: [0, 1, 0], fov: 36}, prog(t, tAnd14, tFrom - tAnd14)); end(sea); badge('HOLD ON TIGHT', 540, 380, 104, L(14, 'hold') - 0.05, t);
  });
  fx(tAnd14, 'wave', 0.8);
  shot('loop', tFrom - 0.05, (t) => {
    k.parts(0); put(har); k.engine.position.y = 0.12 + 5.2; hk.visible = true; hk.userData.set(-0.55, 9.6, H - WL + 1.25 + 5.2); k.body.rotation.z = 0.02 * Math.sin(t * 2.1);
    st.move({p: [13, 8.5, 19], q: [0.3, 2.6, 0], fov: 34}, hookCam[0], smooth(prog(t, tFrom - 0.05, duration - tFrom + 0.05))); end(har);
  });
  fx(tFrom, 'whoosh', 0.6); fx(duration - 0.45, 'creak', 0.5);
  return film.done();
};
