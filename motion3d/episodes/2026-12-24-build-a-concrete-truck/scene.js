// "If you build a concrete truck, don't forget reverse": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, inCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, lathe, flat, toon, spinArrow, arrow, chunkWords, tube, ringGeo} from '../../lib/core.js';
import {workshop} from '../../lib/props.js';
import {makeTruck, MOUTH, TILT, GREY, YELL, rad} from './truck.js';
import {highway, site, bridge, worker, jackhammer, car, dryer, oldScrew} from './sets.js';

export const build = (st, words) => {
  const O = st.o, chunks = chunkWords(words);
  const norm = (s) => s.toLowerCase().replace(/[^a-z'-]/g, '');
  /** L(line, 'word', n): start of the n-th time a word is said in that script line; without a word: start of the line. */
  const L = (l, w, n = 1) => { const m = words.filter((x) => x.l === l && (!w || norm(x.w) === w)); if (!m[n - 1]) throw new Error(`line ${l}: word not found: ${w} #${n}`); return m[n - 1].s; };
  const last = words[words.length - 1].e, duration = +(last + 0.12).toFixed(2);

  const sky = ['#3fa4ee', '#dff5ff'];
  const road = st.scene(...sky, {horizon: 0.55, area: 12}), roadG = highway(road);
  const job = st.scene(...sky, {horizon: 0.55, area: 13}), jobG = site(job);
  const riv = st.scene(...sky, {horizon: 0.55, area: 14}); bridge(riv);
  const shop = st.scene('#4d8f9e', '#4d8f9e'); workshop(shop);
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 9});                 // plain backdrop for the cut-open drum
  mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, p: [0, -3.4, 0], r: [-Math.PI / 2, 0, 0], line: 0});
  const labFloor = lab.children[lab.children.length - 1]; labFloor.material = labFloor.material.clone(); labFloor.receiveShadow = false;
  // same stage, new colour for every step, so the cut-open drum never looks like the shot before
  const MOOD = Object.fromEntries(Object.entries({smooth: ['#5a4fa8', '#8f7be0', 0x6a5fc0], weld: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], fold: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], screwdown: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], stuck: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], backwards: ['#8a3560', '#e07a8f', 0xb04f72], sets: ['#3b3a78', '#7774c8', 0x504fa0], cantstop: ['#3b3a78', '#7774c8', 0x504fa0], leftover: ['#23796b', '#63c7a6', 0x36947f], rinse: ['#23796b', '#63c7a6', 0x36947f], rock: ['#5b4a63', '#b48a86', 0x7f6675], jackhammer: ['#5b4a63', '#b48a86', 0x7f6675], realjob: ['#c0702a', '#ffc46b', 0xe08f3c]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const old = st.scene('#ffb65c', '#ffe9b8', {horizon: 0.6, area: 10}); mesh(new THREE.PlaneGeometry(200, 120), 0xe9c079, {parent: old, p: [0, -2.4, -30], r: [-Math.PI / 2, 0, 0], line: 0});
  const k = makeTruck(road);
  const put = (scene, x = 0, y = 0, z = 0) => { if (k.root.parent !== scene) scene.add(k.root); k.root.position.set(x, y, z); st.sunAt(scene, x, 1, z); };

  /* ---------- extras ---------- */
  const ex = []; const keep = (o) => { ex.push(o); return o; };
  const blobs = (scene, n, col = GREY, r = 0.2) => keep(group(scene)).children.length || [...Array(n)].map((_, i) => { const m = mesh(ball(r * (0.7 + rnd(i) * 0.6), 14, 10), i % 5 ? col : 0x7f8698, {parent: scene, line: 4, shadow: false}); return keep(m); });
  const fall = {road: blobs(road, 22), job: blobs(job, 34, GREY, 0.17), lab: blobs(lab, 24, GREY, 0.15)};
  /** Falling chunks from a to y=b.y with sideways speed v. */
  const stream = (list, a, by, t, on, v = [0, 0], rate = 1.5, spread = 0.22) => list.forEach((m, i) => { const T = Math.sqrt(Math.max(0.05, (a[1] - by) * 2 / 9)), u = ((t * rate / T + i / list.length) % 1) * T, born = t - u; m.visible = on(born); m.position.set(a[0] + v[0] * u + (rnd(i) - 0.5) * spread, a[1] - 4.5 * u * u, a[2] + v[1] * u + (rnd(i + 9) - 0.5) * spread); });
  const bed = {water: mesh(box(4.46, 1, 1.76, 0.05), 0x58b9f0, {parent: k.bed, line: 4}), wave: null};
  const stones = [...Array(46)].map((_, i) => mesh(ball(0.12 + rnd(i) * 0.07, 10, 8), [0x6f7689, 0xc9ced9, 0x868da0][i % 3], {parent: k.bed, line: 3, shadow: false}));
  const dry = group(shop); dryer(dry);
  const bowl = group(job); mesh(lathe([[0, 0], [0.9, 0.05], [2.1, 1.1], [2.35, 2], [2.2, 2], [1.95, 1.15], [0.8, 0.2], [0, 0.18]], 56), 0xffffff, {parent: bowl}); mesh(cyl(2.14, 2.1, 0.1, 48), 0xa9c4d6, {parent: bowl, p: [0, 1.72, 0], line: 0}); mesh(ringGeo(2.28, 0.1, 56), 0xe2574c, {parent: bowl, p: [0, 1.95, 0], r: [Math.PI / 2, 0, 0], line: 4});
  const pebbles = [...Array(24)].map((_, i) => { const a = i * 2.4, r = Math.sqrt(i / 24) * 1.7; return mesh(ball(0.26 + rnd(i) * 0.16, 14, 10), [0x7f8698, 0xb7bdc9, 0x9aa1b1][i % 3], {parent: bowl, p: [Math.cos(a) * r, 1.78, Math.sin(a) * r], line: 4}); });
  const spoon = group(bowl, {p: [1.2, 2.0, 0.6], r: [0.1, 0, -0.75]}); mesh(box(0.2, 3, 0.1, 0.05), 0xd5dbe7, {parent: spoon, p: [0, 1.9, 0]}); mesh(ball(0.5, 20, 12), 0xd5dbe7, {parent: spoon, p: [0, 0.2, 0], s: [0.8, 1.1, 0.3]});
  const ramp = group(road); mesh(box(60, 14, 5.6, 0.1), 0x8d93a8, {parent: ramp, p: [0, -7, 0.1]}); for (let i = 0; i < 20; i++) mesh(box(1.7, 0.03, 0.16, 0.01), 0xffe08a, {parent: ramp, p: [-30 + i * 3.4, 0.01, -1.75], line: 0}); mesh(box(60, 13.6, 18, 0.1), 0x7ccc62, {parent: ramp, p: [0, -7, -11.2], line: 0});
  const lever = group(shop); mesh(box(3.6, 0.5, 2.2, 0.15), 0x343150, {parent: lever, p: [0, 0.25, 0]}); mesh(box(2.6, 0.08, 0.34, 0.04), 0x14122a, {parent: lever, p: [0, 0.52, 0.2], line: 0}); const stick = group(lever, {p: [0, 0.4, 0.2]}); mesh(cyl(0.1, 0.12, 2), 0xc7d0de, {parent: stick, p: [0, 1, 0]}); mesh(ball(0.42, 28, 18), 0xe2574c, {parent: stick, p: [0, 2.1, 0]});
  const screw = group(old); oldScrew(screw); const pondA = mesh(cyl(2.6, 2.6, 0.2, 48), 0x46a9ee, {parent: old, p: [-3.2, -2.3, 0], line: 4}), pondB = mesh(box(2.4, 1.0, 2.4, 0.1), 0xb87a45, {parent: old, p: [4.0, 0.3, 0]}); const pondW = mesh(box(2.1, 0.1, 2.1, 0.02), 0x46a9ee, {parent: old, p: [4.0, 0.8, 0], line: 0}); for (const [x, z] of [[3.2, 0.9], [4.8, 0.9], [3.2, -0.9], [4.8, -0.9]]) mesh(box(0.2, 2.4, 0.2, 0.03), 0x8a5a3a, {parent: old, p: [x, -1.3, z], line: 4});
  for (const [x, z, s] of [[-7, -13, 3.6], [1, -18, 5], [8.5, -14, 3.2]]) mesh(new THREE.ConeGeometry(s, s * 1.35, 4), 0xd99a4a, {parent: old, p: [x, -2.4 + s * 0.67, z], r: [0, 0.6, 0], shadow: false}); mesh(ball(1.4, 28, 18), 0xfff3c4, {parent: old, p: [-4, 7.5, -30], line: 0, glow: 1, s: 1.6, shadow: false});
  const sign = group(riv, {p: [-7.4, 0, 3.6]}); mesh(cyl(0.09, 0.09, 3), 0x8b93a7, {parent: sign, p: [0, 1.5, 0]}); mesh(box(1.9, 2.1, 0.12, 0.12), 0xffffff, {parent: sign, p: [0, 3.4, 0.05]}); mesh(box(1.7, 1.9, 0.02, 0.1), 0xe2574c, {parent: sign, p: [0, 3.4, 0.11], line: 0}); mesh(box(1.45, 1.65, 0.02, 0.1), 0xffffff, {parent: sign, p: [0, 3.4, 0.13], line: 0});
  const push = [...Array(4)].map(() => arrow(riv, 1.5, 0xff4b4b, {t: 0.13, r: [Math.PI, 0, 0]}));
  const cars = [[0x57b8e8, 5.9], [0xf5c33b, 8.9], [0x5fc25a, 11.9], [0xe86fa8, -7.4]].map(([c, x]) => car(road, c, [x, 0, 0.1])), cars2 = [[0xe86fa8, 6.9], [0xf4f1ea, 3.7], [0xf28b50, 0.4], [0x57b8e8, -2.8], [0x5fc25a, -6]].map(([c, x]) => car(road, c, [x, 0, -4.9]));
  const jam = group(road); mesh(new THREE.PlaneGeometry(260, 3.4), 0x8d93a8, {parent: jam, p: [0, 0.01, -4.8], r: [-Math.PI / 2, 0, 0], line: 0}); cars.concat(cars2).forEach((c) => jam.add(c));
  const cube = group(lab); const block = mesh(box(3.4, 3.4, 3.4, 0.12), GREY, {parent: cube}); const grit = [...Array(26)].map((_, i) => mesh(ball(0.16 + rnd(i) * 0.14, 14, 10), [0x6f7689, 0xc9ced9, 0x868da0][i % 3], {parent: cube, p: [(rnd(i) - 0.5) * 2.9, (rnd(i + 30) - 0.5) * 2.9, 1.66], s: [1, 1, 0.35], line: 4}));
  const needles = [...Array(90)].map((_, i) => { const g = group(cube, {p: [(rnd(i + 2) - 0.5) * 2.4, (rnd(i + 70) - 0.5) * 2.4, 1.72], r: [0.3 * (rnd(i) - 0.5), 0.3 * (rnd(i + 5) - 0.5), i * 2.4]}); mesh(box(0.05, 0.75, 0.05, 0.01), 0xf2fbff, {parent: g, p: [0, 0.3, 0], line: 2, glow: 0.4, shadow: false}); return g; });
  const jug = group(job); mesh(box(0.95, 1.2, 0.6, 0.16), 0xff8a3d, {parent: jug}); mesh(cyl(0.16, 0.2, 0.3), 0xffffff, {parent: jug, p: [-0.25, 0.72, 0]}); mesh(ringGeo(0.26, 0.08, 20, Math.PI), 0xff8a3d, {parent: jug, p: [0.18, 0.58, 0]}); mesh(box(0.7, 0.6, 0.02, 0.05), 0xffffff, {parent: jug, p: [0, -0.08, 0.31], line: 3}); mesh(box(0.4, 0.08, 0.02, 0.02), 0xe2574c, {parent: jug, p: [0, 0.02, 0.325], line: 0}); mesh(box(0.28, 0.08, 0.02, 0.02), 0xe2574c, {parent: jug, p: [0, -0.16, 0.325], line: 0});
  const drips = [...Array(16)].map((_, i) => mesh(ball(0.1, 12, 8), 0xffd98a, {parent: job, line: 3, shadow: false, s: [1, 1.4, 1]}));
  const bag = group(shop); mesh(box(2.2, 3, 1.1, 0.35), 0xf7f3ea, {parent: bag, p: [0, 1.5, 0]}); mesh(box(2.24, 0.9, 1.12, 0.2), 0xe86fa8, {parent: bag, p: [0, 1.55, 0.01], line: 0}); const lumps = [...Array(26)].map((_, i) => mesh(box(0.28, 0.28, 0.28, 0.04), 0xffffff, {parent: shop, line: 4}));
  const spray = [...Array(40)].map((_, i) => mesh(ball(0.08 + rnd(i) * 0.05, 10, 8), 0x8fdcff, {parent: lab, line: 2, shadow: false, glow: 0.3}));
  const goo = [...Array(26)].map((_, i) => mesh(ball(0.13 + rnd(i) * 0.1, 14, 10), GREY, {parent: k.cut, line: 3, shadow: false, s: [1.2, 0.75, 0.6]}));
  const cracks = [...Array(6)].map((_, i) => mesh(tube([[1.4 - i * 0.55, -0.95, 0.03], [1.25 - i * 0.55, -0.72, 0.03], [1.42 - i * 0.55, -0.5, 0.03], [1.28 - i * 0.55, -0.3, 0.03]], 0.02, 24), 0x4a4e60, {parent: k.cut, line: 0, shadow: false}));
  const bob = worker(lab), jack = jackhammer(lab), chips = [...Array(18)].map((_, i) => mesh(box(0.12, 0.1, 0.1, 0.02), i % 2 ? 0xc9ced9 : 0x7f8698, {parent: lab, line: 3, shadow: false}));
  const joe = worker(job, 0x5fc25a), shovel = group(joe.userData.armR, {p: [0, -0.55, 0]}); mesh(cyl(0.035, 0.035, 1.5), 0x8a5a3a, {parent: shovel, p: [0, 0.1, 0], line: 3}); mesh(box(0.34, 0.42, 0.05, 0.05), 0xc7d0de, {parent: shovel, p: [0, -0.75, 0], line: 4});
  const spinA = spinArrow(k.drum, 1.55, 0x35c26b, -1, {t: 0.12, arc: Math.PI * 0.9, p: [-0.3, 0, 0], r: [0, 0, -Math.PI / 2]}), spinB = spinArrow(k.drum, 1.55, 0xff4b4b, 1, {t: 0.12, arc: Math.PI * 0.9, p: [-0.3, 0, 0], r: [0, 0, -Math.PI / 2]});
  const flowIn = [0, 1].map((i) => arrow(k.cut, 1.5, 0x35c26b, {t: 0.12, p: [-1.2 + i * 1.7, -0.45, 0.25], r: [0, 0, -Math.PI / 2]})), flowOut = [0, 1].map((i) => arrow(k.cut, 1.4, 0xff4b4b, {t: 0.12, p: [1.3 - i * 2, 0.1 + i * 0.15, 0.25], r: [0, 0, Math.PI / 2]}));
  const pile = mesh(ball(0.7, 24, 14), GREY, {parent: job, s: [1.3, 0.5, 1]});
  const dust = [...Array(10)].map((_, i) => mesh(ball(0.3, 12, 8), 0xffffff, {parent: road, mat: toon(0xffffff, {opacity: 0.7}), line: 0}));
  const extras = [...ex, bed.water, ...stones, dry, bowl, ramp, lever, screw, pondA, sign, ...push, jam, cube, jug, ...drips, bag, ...lumps, ...spray, ...goo, ...cracks, bob, jack, ...chips, joe, spinA, spinB, ...flowIn, ...flowOut, pile, ...dust, jobG.userData.slab];
  const hide = () => { extras.forEach((x) => (x.visible = false)); void pondB; void pondW; };

  /* ---------- helpers ---------- */
  // per-shot zoom-out: portrait frames are narrow and the truck is long
  const ZOOM = {'too-close': 1.4, 'wrong-reverse': 1.55, hook: 1.54, loop: 1.54, bump: 1.5, soup: 1.22, sock: 1.12, shovel: 1.12, question: 1.12, archi: 1.42, bumper: 1.18, jug: 1.25, sugar: 1.35, realjob: 1.1, sets: 1.2, sink: 1.5, lever: 1.4, jackhammer: 1.3, leftover: 1.45, cantstop: 1.5, stuck: 1.5, rock: 1.45, bridge: 1.5, booster: 1.42}, mv0 = st.move.bind(st); let Z = 1;
  st.move = (a, b, k0, shake, t) => mv0({...a, fov: (a.fov || 36) * Z}, {...b, fov: (b.fov || a.fov || 36) * Z}, k0, shake, t);
  const shots = [], sfx = [], hum = [];
  const shot = (name, start, run) => shots.push({name, at: start, run});
  const fx = (t, name, gain = 0.6) => sfx.push({t: Math.max(0, +t.toFixed(3)), name, gain});
  const label = (s, k0, t, y, obj, off, size) => { const q = clamp(spring(t, k0, 2.3, 9), 0, 1.2); if (q > 0.01) O.callout(s, 540, y, obj && st.px(obj, off), q, size); };
  const badge = (s, x, y, size, k0, t, o = {}) => { const q = clamp(spring(t, k0, 2.4, 8), 0, 1.25); if (q > 0.01) O.text(s, x, y, size, {...o, scale: q}); };
  const drive = (t, v = 7) => { roadG.userData.scroll(t * v); k.roll(t * v); k.body.position.y = 0.03 * Math.abs(noise(t * 6)); k.body.rotation.z = 0.008 * noise(t * 5, 2); };
  const boil = (t) => { k.body.position.y = 0.012 * Math.sin(t * 40); };
  const end = (n) => { st.draw(n); st.vignette(); };
  // camera on the cut-open drum, standing alone in the lab
  const drumOnly = (scene, y = 0) => { put(scene, 0, y, 0); [k.cab, k.legs].forEach((g) => (g.visible = false)); k.body.children.forEach((c) => { c.userData.v = c.visible; c.visible = c === k.drum; }); k.wheels.forEach((w) => (w.visible = false)); };
  const restore = () => { k.body.children.forEach((c) => { c.visible = true; }); k.wheels.forEach((w) => (w.visible = true)); };
  const smoothCam = (t, a, len) => st.move({p: [-0.75, 3.4, 18], q: [-0.75, 2.15, 0], fov: 23}, {p: [-0.2, 2.0, 12], q: [-0.2, 1.9, 0], fov: 23}, smooth(clamp((t - a) / len)));
  const secCam = (t, a, len, o = {}) => st.move({p: [-0.75 + (o.dx || 0), 2.9, 17], q: [-0.75, 2.15, 0], fov: 23}, {p: [-0.75, 2.6, 15.8], q: [-0.75, 2.15, 0], fov: 23}, smooth(clamp((t - a) / len)), o.shake || 0, t);
  const loadUp = (n) => { k.load.visible = n > 0; k.load.scale.y = Math.max(0.05, n); k.load.position.y = 0.14 + 0.46 * n; k.lumps.forEach((m) => { m.visible = n > 0.5; m.position.y = 0.14 + 0.95 * n; }); };

  /* 0. hook: twenty tons land in a dump truck */
  const hookCam = [{p: [9.6, 6.4, 15.5], q: [0.15, 1.75, 0], fov: 30}, {p: [7.6, 5.0, 15], q: [0.2, 1.7, 0], fov: 29}];
  const hook = (t) => { k.parts(0); put(job, 0, 0, 0); const n = ease(t, 0.12, 1.15); loadUp(n); const q = squash(t, 0.32, 0.12) + squash(t, 0.8, 0.08); k.body.scale.set(1 + q * 0.3, 1 - q, 1 + q * 0.3); k.body.position.y = -0.05 * n; stream(fall.job, [-0.65, 8.6, 0], 1.4 + n * 0.8, t + 5, (b) => b < 5 + 0.75, [0, 0], 1.3, 1.6); };
  shot('hook', 0, (t) => {
    hook(t); const h = L(0, 'concrete', 2), go = Math.max(0, t - L(0, 'and')); { const x = 0.2 * smooth(clamp(go / 2.2)); k.root.position.x = x; k.roll(x); } k.body.rotation.z = 0.02 * Math.exp(-4 * Math.max(0, t - h)) * Math.sin(30 * Math.max(0, t - h));
    st.move(...hookCam, smooth(prog(t, 0, L(1))), 0.05 * Math.exp(-2 * t), t); end(job);
    O.text('IF YOU BUILD A', 540, 250, 78); O.text('CONCRETE TRUCK', 540, 366, 118, {scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2), color: '#FFD23F'}); badge("don't forget reverse", 540, 480, 66, 0.9, t);
  });
  fx(0.3, 'thump', 0.9); fx(0.35, 'gravel', 0.8); fx(0.8, 'splat', 0.5); fx(L(0, 'concrete', 2), 'horn', 0.4);

  /* 1. bumps separate it */
  shot('bump', L(1) - 0.06, (t) => {
    k.parts(0); loadUp(1); put(road); drive(t, 8); const b = (t * 2.6) % 1, j = Math.max(0, Math.sin(b * Math.PI)) * 0.34; k.root.position.y = j * 0.5; k.body.position.y = j * 0.5; k.body.rotation.z = 0.05 * Math.sin(t * 16); k.lumps.forEach((m, i) => { m.position.y = 1.09 + j * (0.6 + rnd(i)); });
    st.move({p: [-7.5, 4.6, 14.5], q: [0, 1.7, 0], fov: 32}, {p: [-6.2, 3.6, 13.6], q: [0, 1.7, 0]}, prog(t, L(1), 2), 0.05, t); end(road);
  });
  fx(L(1, 'bump') , 'thump', 0.8); fx(L(1, 'shakes'), 'gravel', 0.7); fx(L(1, 'shakes') + 0.1, 'thump', 0.7);
  shot('sink', L(1, 'the') - 0.05, (t) => {
    k.parts(0); put(road); drive(t, 8); const s = ease(t, L(1, 'rocks') - 0.1, 1.2), w = ease(t, L(1, 'water') - 0.1, 1.1); k.side.visible = k.ribs.visible = false; k.load.visible = true; k.load.scale.set(1, 0.9 - 0.32 * w, 0.98); k.load.position.y = 0.14 + 0.475 * (0.9 - 0.32 * w); k.lumps.forEach((m) => (m.visible = false)); k.load.position.z = -0.05;
    bed.water.visible = w > 0.02; const h = 0.36 * w; bed.water.scale.set(1, Math.max(0.02, h), 1); bed.water.position.set(0, 0.14 + 0.95 * (0.9 - 0.32 * w) + h / 2, -0.04);
    stones.forEach((m, i) => { m.visible = true; const x = -2.1 + rnd(i) * 4.2, y0 = 0.28 + rnd(i + 40) * 0.72, y1 = 0.24 + (i % 3) * 0.15 + rnd(i) * 0.03; m.position.set(x, lerp(y0, y1, smooth(clamp(s * 1.3 - rnd(i + 8) * 0.3))) + 0.02 * Math.sin(t * 20 + i), 0.86); });
    st.move({p: [-1.5, 2.5, 11], q: [-0.65, 1.85, 0], fov: 31}, {p: [-0.4, 2.3, 10], q: [-0.65, 1.8, 0]}, prog(t, L(1, 'the'), 2.6), 0.03, t); end(road);
    badge('WATER UP', 540, 400, 96, L(1, 'water'), t, {color: '#8fdcff'}); badge('ROCKS DOWN', 540, 1220, 96, L(1, 'rocks'), t, {color: '#e6e9f2'});
  });
  fx(L(1, 'rocks'), 'gravel', 0.6); fx(L(1, 'water'), 'slosh', 0.7);
  shot('soup', L(1, 'and') - 0.05, (t) => {
    const a = L(1, 'and'); bowl.visible = true; bowl.position.set(0, drop(t, a - 0.1, 0.3) * 2, 0); const q = squash(t, a + 0.2, 0.12); bowl.scale.set(1 + q, 1 - q, 1 + q); bowl.rotation.y = t * 0.3; pebbles.forEach((m, i) => (m.position.y = 1.78 + 0.05 * Math.sin(t * 4 + i))); st.sunAt(job, 0, 1, 0);
    k.root.visible = false; st.move({p: [0, 6.2, 11.5], q: [0, 1.7, 0], fov: 33}, {p: [0.8, 5.2, 10.2], q: [0, 1.7, 0]}, prog(t, a, 2)); end(job); badge('GRAVEL SOUP', 540, 380, 128, L(1, 'gravel'), t, {rot: -0.04, color: '#e6e9f2'});
  });
  fx(L(1, 'and') + 0.2, 'clunk', 0.7); fx(L(1, 'gravel'), 'splash', 0.7);

  /* 2. the drum */
  shot('swap', L(2) - 0.05, (t) => {
    const a = L(2, 'swap'), b = L(2, 'barrel') - 0.25, y = Math.max(0, t - a); k.parts(t < b ? 0 : 1); loadUp(0); put(job); k.bed.visible = true; k.bed.position.set(-0.65 - y * 3, 1.12 + 14 * y * y + 1.5 * y, 0); k.bed.rotation.z = y * 1.2; if (y > 1) k.bed.visible = false;
    if (t >= b) { const h = drop(t, b, 0.36); k.drum.position.y = 2.42 + h * 6; const q = squash(t, b + 0.36, 0.14); k.drum.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5); k.body.position.y = -q * 0.6; k.spin(0.5 * Math.max(0, t - L(2, 'turning')) ** 1.4); }
    st.move({p: [8.4, 4.8, 15.5], q: [0, 2, 0], fov: 30}, {p: [6.4, 4.0, 14.8], q: [0, 2, 0], fov: 29}, smooth(prog(t, L(2), 4))); end(job); label('THE DRUM', L(2, "that's") + 0.05, t, 470, k.drum, [0, 1.25, 0], 84);
  });
  fx(L(2, 'swap'), 'whoosh', 0.7); fx(L(2, 'barrel') + 0.11, 'thud', 1); fx(L(2, 'turning'), 'rumble', 0.6); fx(L(2, "that's") + 0.1, 'ding', 0.5);

  /* 3. smooth walls */
  shot('smooth', L(3) - 0.05, (t) => {
    k.parts(1, true); drumOnly(lab); k.spin(t * 0.35); k.fill(t, {lvl: -0.45 + 0.05 * Math.sin(t * 3), wob: 0.05, flow: 0.02}); smoothCam(t, L(3), 4); end(lab);
    badge('NOTHING MIXES', 540, 470, 108, L(3, 'sits'), t, {color: '#ff8a8a'});
  });
  fx(L(3, 'slides'), 'slosh', 0.5);
  shot('sock', L(3, 'like') - 0.05, (t) => {
    k.root.visible = false; dry.visible = true; const u = dry.children[0].userData; void u; const D = dry.children[0].userData; D.rot.rotation.z = -t * 5; const a = -1.35 + 0.32 * Math.sin(t * 6.5); D.sock.position.set(Math.cos(a - 0.2) * 0.72, Math.sin(a - 0.2) * 0.72, 0); D.sock.rotation.z = 0.4 * Math.sin(t * 6.5) + 1.2;
    dry.rotation.z = 0.012 * Math.sin(t * 38); st.move({p: [2.4, 3.4, 10.4], q: [0, 2.2, 0], fov: 32}, {p: [0.8, 2.6, 8.6], q: [0, 2.0, 0]}, smooth(prog(t, L(3, 'like'), 1.8))); end(shop); badge('ONE WET SOCK', 540, 330, 118, L(3, 'sock') - 0.1, t, {color: '#ff9ec7'});
  });
  fx(L(3, 'like'), 'whoosh', 0.45); fx(L(3, 'wet'), 'salad', 0.45); fx(L(3, 'sock'), 'splat', 0.5);

  /* 4. the fins */
  shot('weld', L(4) - 0.05, (t) => {
    k.parts(2, true); drumOnly(lab); const a = L(4, 'weld') - 0.1, q = 1 - outCubic(prog(t, a, 0.8)); k.fins.position.x = -7 * q; k.spin(q * 1.5); k.conc.visible = false; k.rocks.forEach((m) => (m.visible = false)); k.cut.children.forEach((c) => { if (c === k.conc) c.visible = false; }); k.fill(t, {lvl: -3}); k.rocks.forEach((m) => (m.visible = false));
    st.move({p: [2.2, 3.6, 16.6], q: [-0.75, 2.2, 0], fov: 23}, {p: [-2.6, 3.0, 15.8], q: [-0.75, 2.2, 0], fov: 23}, smooth(prog(t, L(4), 2.4)), 0.04 * Math.exp(-6 * Math.max(0, t - a - 0.7)) * (t > a + 0.7 ? 1 : 0), t); end(lab);
  });
  fx(L(4, 'weld'), 'whoosh', 0.6); fx(L(4, 'giant') + 0.15, 'clunk', 0.9); fx(L(4, 'inside'), 'hiss', 0.4);
  shot('fold', L(4, 'every') - 0.05, (t) => {
    k.parts(2, true); drumOnly(lab); k.spin(t * 0.42); k.fill(t, {lvl: -0.1, wob: 0.07, flow: 0.34, x0: -2.2}); secCam(t, L(4, 'every'), 6, {dx: 1}); flowIn.forEach((f, i) => { const q = clamp(spring(t, L(4, 'grabs') + i * 0.2, 2.4, 9), 0, 1.1); f.visible = q > 0.02 && t < L(4, 'those'); f.scale.setScalar(Math.max(0.01, q)); f.position.x = -1.2 + i * 1.7 + 0.15 * Math.sin(t * 5); });
    end(lab); badge('LIFT + FOLD', 540, 470, 112, L(4, 'lifts'), t < L(4, 'those') ? t : 0, {color: '#8ef06a'}); label('THE FINS', L(4, 'those') + 0.05, t, 470, k.drum, [0.2, 1.0, 0.05], 84);
  });
  fx(L(4, 'grabs'), 'slosh', 0.7); fx(L(4, 'lifts'), 'gravel', 0.4); fx(L(4, 'folds'), 'slosh', 0.6); fx(L(4, 'those') + 0.1, 'ding', 0.5);

  /* 5-6. the hill, then the tilt */
  const HILL = 0.2, onHill = (t, v) => { ramp.visible = true; ramp.rotation.z = HILL; ramp.position.set(0, 1.5, 0); put(road, 0, 1.5, 0); k.root.rotation.z = HILL; roadG.userData.scroll(t * v * 0.6); k.roll(t * v); ramp.children.forEach((m, i) => { if (i > 0 && i < 21) m.position.x = -30 + ((((i * 3.4 - t * v) % 68) + 68) % 68); }); };
  shot('hill', L(5) - 0.05, (t) => {
    k.parts(2, true); onHill(t, 3); k.spin(t * 0.1); const p = L(5, 'pouring') - 0.45, e = ease(t, p, 1.6); k.fill(t, {lvl: lerp(-0.3, -0.62, e), hill: HILL, x0: MOUTH, flow: 0.05, xb: -2.2});
    const m = k.mouth(); m.applyMatrix4(new THREE.Matrix4()); stream(fall.road, [m.x - 0.05, m.y - 0.55, 0.1], 0.0, t, (b) => b > p, [-1.0, 0], 1.3, 0.5);
    st.move({p: [1.0, 5.0, 19.5], q: [-0.5, 3.1, 0], fov: 28}, {p: [-3.4, 4.6, 19.5], q: [-1.6, 2.7, 0], fov: 28}, smooth(prog(t, L(5), 2.6))); end(road); badge('OOPS', 540, 400, 170, L(5, 'back') - 0.1, t, {rot: 0.05, color: '#ff8a8a'});
  });
  fx(L(5, 'hill'), 'strain', 0.5); fx(L(5, 'pouring'), 'slosh', 0.9); fx(L(5, 'out'), 'splat', 0.9); fx(L(5, 'back'), 'splat', 0.7);
  shot('tilt', L(6) - 0.05, (t) => {
    const a = L(6, 'tilt') - 0.05, q = clamp(spring(t, a, 1.6, 6), 0, 1.2); k.parts(3); onHill(t, 3); k.drum.rotation.z = -TILT * q; k.spin(t * 0.25); st.move({p: [-7, 5.8, 17], q: [0, 3.5, 0], fov: 30}, {p: [-9, 5.8, 15.5], q: [-0.2, 3.5, 0], fov: 30}, smooth(prog(t, L(6), 2.4))); end(road);
    badge('MOUTH UP', 540, 400, 130, L(6, 'mouth'), t, {color: '#8ef06a'});
  });
  fx(L(6, 'tilt'), 'strain', 0.5); fx(L(6, 'barrel'), 'clunk', 0.8);
  shot('screwdown', L(6, 'now') - 0.05, (t) => {
    k.parts(3, true); drumOnly(lab); k.spin(t * 0.42); k.fill(t, {lvl: 0.0, x0: -2.1, flow: 0.34, xb: -1.7}); secCam(t, L(6, 'now'), 4); flowIn.forEach((f, i) => { f.visible = true; f.scale.setScalar(clamp(spring(t, L(6, 'keeps') + i * 0.2, 2.4, 9), 0.01, 1.1)); f.position.x = -1.2 + i * 1.7 + 0.15 * Math.sin(t * 5); });
    end(lab); badge('PUSHED TO THE BOTTOM', 540, 470, 72, L(6, 'down'), t, {color: '#8ef06a'});
  });
  fx(L(6, 'screwing'), 'slosh', 0.6); fx(L(6, 'door'), 'pop', 0.4);

  /* 7. arrived, stuck */
  shot('arrive', L(7) - 0.05, (t) => {
    const x = lerp(9, 0, outCubic(prog(t, L(7) - 0.1, 1.6))) * -1; k.parts(3); put(job, x, 0, 0); k.roll(x); k.spin(t * 0.2); k.body.rotation.z = -0.03 * Math.exp(-3 * Math.max(0, t - L(7) - 1.2)) * Math.sin(12 * Math.max(0, t - L(7) - 1.2)); boil(t);
    st.move({p: [-9, 5.4, 18], q: [-1.6, 1.8, 0], fov: 31}, {p: [-8, 4.6, 16.5], q: [-1.4, 1.8, 0], fov: 31}, prog(t, L(7), 2.2)); end(job); badge('PERFECT.', 540, 400, 140, L(7), t < L(7, 'until') + 0.5 ? t : 0, {color: '#8ef06a'});
  });
  fx(L(7), 'ding', 0.5); fx(L(7, 'arrive'), 'hiss', 0.7);
  shot('stuck', L(7, 'with') - 0.05, (t) => {
    k.parts(3, true); drumOnly(lab); k.spin(0.1); k.fill(0, {lvl: 0.05, x0: -2.1, wob: 0.0, xb: -1.7}); st.move({p: [-3.2, 4.6, 17], q: [-0.75, 2.2, 0], fov: 23}, {p: [0.2, 2.2, 13], q: [0.1, 2.0, 0], fov: 23}, smooth(prog(t, L(7, 'with'), 2.4))); end(lab); badge('20 TONS', 540, 470, 160, L(7, 'twenty'), t);
  });
  fx(L(7, 'twenty'), 'thump', 0.9);
  shot('tip', L(7, 'no') - 0.05, (t) => {
    k.parts(3); put(job); const a = L(7, 'bed'), q = Math.sin(clamp(prog(t, a - 0.1, 0.9)) * Math.PI) * 0.16; k.body.rotation.z = q + 0.01 * Math.sin(t * 50) * (q > 0.02 ? 1 : 0); k.body.position.set(-q * 0.6, q * 0.5, 0); st.move({p: [5.5, 4.4, 18], q: [-0.2, 2, 0], fov: 29}, {p: [4.5, 4, 17], q: [-0.2, 2, 0], fov: 29}, prog(t, a, 1.4), 0.03 * (q > 0.05 ? 1 : 0), t); end(job);
    O.mark(false, 540, 480, 74, clamp(spring(t, L(7, 'tip'), 2.4, 8), 0, 1.2));
  });
  fx(L(7, 'bed'), 'strain', 0.6); fx(L(7, 'tip') + 0.05, 'buzz', 0.45); fx(L(7, 'tip') + 0.2, 'thud', 0.6);
  shot('shovel', L(7, 'too') - 0.05, (t) => {
    k.parts(3); put(job); joe.visible = true; const m = k.mouth(); joe.position.set(m.x - 1.0, m.y - 1.0, 0.5); joe.scale.setScalar(1.15); joe.rotation.y = 1.2 + 0.1 * Math.sin(t * 3); const sw = Math.sin((t - L(7, 'too')) * 7); joe.userData.armR.rotation.x = -1.3 + 0.5 * sw; joe.userData.armL.rotation.x = -1.1 + 0.4 * sw; joe.userData.head.rotation.x = 0.35;
    crate.visible = true; crate.position.set(m.x - 1.0, 0, 0.5); crate.scale.y = m.y - 1.0; st.move({p: [-8.6, 5.4, 9.5], q: [-3.4, 3.0, 0], fov: 32}, {p: [-7.8, 5.0, 8.6], q: [-3.4, 3.0, 0], fov: 32}, prog(t, L(7, 'too'), 1.5)); end(job); O.mark(false, 540, 420, 74, clamp(spring(t, L(7, 'shovel'), 2.4, 8), 0, 1.2));
  });
  const crate = group(job); mesh(box(1.5, 1, 1.5, 0.03), 0xe8b16b, {parent: crate, p: [0, 0.5, 0]}); extras.push(crate);
  fx(L(7, 'deep'), 'gravel', 0.5); fx(L(7, 'shovel') + 0.05, 'buzz', 0.45);
  shot('question', L(7, 'so') - 0.05, (t) => {
    k.parts(3); put(job); boil(t); const a = L(7, 'so'); st.move({p: [-15, 5.6, 5.5], q: [-1.8, 2.7, 0], fov: 27}, {p: [-11.5, 4.7, 2.8], q: [-1.8, 3.1, 0], fov: 27}, smooth(prog(t, a, 1.8))); end(job); badge('?', 540, 440, 330, L(7, 'how'), t, {rot: 0.08 * Math.sin(t * 5)});
  });
  fx(L(7, 'how'), 'pop', 0.6);

  /* 8. reverse! */
  shot('lever', L(8) - 0.05, (t) => {
    k.root.visible = false; lever.visible = true; const q = clamp(spring(t, L(8, 'reverse') - 0.12, 2.2, 8), 0, 1.15); stick.rotation.z = lerp(-0.5, 0.5, q); st.move({p: [1.6, 4.6, 10], q: [0, 1.4, 0], fov: 32}, {p: [0.4, 3.9, 8.2], q: [0, 1.35, 0]}, smooth(prog(t, L(8), 1.3))); end(shop);
    O.text('POUR', 270, 540, 96, {color: q > 0.5 ? '#ff6b6b' : '#8b88a8'}); O.text('MIX', 820, 540, 96, {color: q > 0.5 ? '#8b88a8' : '#8ef06a'}); badge('REVERSE', 540, 380, 160, L(8, 'reverse'), t);
  });
  fx(L(8, 'reverse') - 0.03, 'clunk', 1); 
  const t8 = L(8, 'same');
  // the gag: the whole truck backs up, brakes, and only then the drum turns
  const tBk = L(8, 'reverse') + 0.42, tNot = L(8, 'not'), tDr = L(8, 'the', 2);
  shot('wrong-reverse', tBk, (t) => {
    const u = Math.min(t, tNot + 0.12) - tBk, x = 1.5 - 2.3 * Math.max(0, u), j = Math.max(0, t - tNot - 0.12), dz = Math.exp(-4 * j) * Math.sin(14 * j) * (j > 0 ? 1 : 0); k.parts(3); put(job, Math.max(-2.2, x), 0, 0); k.roll(Math.max(-2.2, x)); k.body.rotation.z = 0.035 * dz; k.spin(t > tDr ? -(t - tDr) * 0.9 : 0); boil(t);
    st.move({p: [-8.5, 4.8, 17], q: [0, 1.9, 0], fov: 32}, {p: [-7.6, 4.3, 16], q: [-0.4, 2.1, 0], fov: 32}, smooth(prog(t, tBk, 2.4))); end(job);
    if (t < tDr) { badge('BEEP BEEP', 540, 430, 120, tBk + 0.1, t < tNot ? t : 0, {color: '#ffd23f'}); O.mark(false, 540, 480, 74, clamp(spring(t, tNot, 2.4, 8), 0, 1.2)); } else badge('THE DRUM!', 540, 440, 150, tDr, t, {color: '#8ef06a'});
  });
  fx(tBk + 0.1, 'beep', 0.5); fx(tBk + 0.55, 'beep', 0.5); fx(tNot + 0.12, 'squeak', 0.6); fx(tNot, 'buzz', 0.4); fx(tDr, 'clunk', 0.8);
  shot('backwards', t8 - 0.05, (t) => {
    k.parts(3, true); drumOnly(lab); const x = Math.max(0, t - L(8, 'spinning') + 0.1); k.spin(0.8 - 0.55 * x); const q = ease(t, L(8, 'spinning'), 2.2); k.fill(t, {lvl: lerp(0.0, -0.05, q), push: 0.36 * q, x0: lerp(-2.1, MOUTH, clamp(q * 2)), dir: x > 0 ? -1 : 1, flow: x > 0 ? 0.3 : 0, xb: -1.7});
    flowOut.forEach((f, i) => { const g = clamp(spring(t, L(8, 'screws') + i * 0.2, 2.4, 9), 0, 1.1); f.visible = g > 0.02; f.scale.setScalar(Math.max(0.01, g)); });
    const m = k.mouth(); stream(fall.lab, [m.x - 0.05, m.y - 0.45, 0.1], -1.5, t, (b) => b > L(8, 'up') - 0.2, [-1.0, 0], 1.3, 0.35);
    secCam(t, t8, 5, {dx: -1}); end(lab); badge('SAME SPIRAL', 540, 400, 100, t8, t < L(8, 'and') ? t : 0); badge('NOW IT PUSHES OUT', 540, 400, 94, L(8, 'and') + 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(8, 'spinning'), 'rumble', 0.7); fx(L(8, 'screws'), 'slosh', 0.8); fx(L(8, 'out'), 'splat', 0.7);
  shot('archi', L(8, "that's") - 0.05, (t) => {
    k.root.visible = false; screw.visible = pondA.visible = true; screw.rotation.z = 0.42; screw.position.set(-0.2, -0.5, 0); const U = screw.children[0].userData, tr = t * 0.75; U.rot.rotation.x = tr * 2 * Math.PI; U.water.forEach((w, i) => { const x = -2.6 + (((i + tr) % 5) * 1.15); w.position.set(x, -0.5, 0); w.visible = x < 2.95; }); st.sunAt(old, 0, 0, 0);
    st.move({p: [3.5, 4.4, 17.5], q: [0.3, 0.2, 0], fov: 29}, {p: [0.5, 3.4, 16], q: [0.3, 0.2, 0], fov: 29}, smooth(prog(t, L(8, "that's"), 3.6))); end(old); label('ARCHIMEDES SCREW', L(8, "that's") + 0.1, t, 440, screw, [0.6, 0.75, 0], 80); badge('2,000+ YEARS OLD', 540, 600, 84, L(8, 'two'), t);
  });
  fx(L(8, "that's") + 0.15, 'ding', 0.5); fx(L(8, 'screw'), 'squeak', 0.35); fx(L(8, 'two'), 'splash', 0.5);

  /* 9. the chute */
  const pourAt = (t, on, by, v = [-0.9, 0], z = 0) => { const m = k.mouth(); stream(fall.job, [m.x - 0.05, m.y - 0.4, z], by, t, on, v, 1.4, 0.35); };
  shot('bumper', L(9) - 0.05, (t) => {
    k.parts(3); put(job); boil(t); k.spin(-t * 0.5); const a = L(9, 'lands'); pourAt(t, () => true, 0.9, [-0.1, 0]); pile.visible = true; const g = clamp((t - L(9)) / 1.6); pile.position.set(-3.3, 0.9, 0); pile.scale.set(0.7 + g * 0.4, 0.35 + 0.3 * g, 0.9 + g * 0.3);
    st.move({p: [-10.5, 3.8, 8.5], q: [-2.9, 1.9, 0], fov: 30}, {p: [-9.6, 3.2, 7.8], q: [-2.9, 1.8, 0], fov: 30}, prog(t, L(9), 2)); end(job); O.mark(false, 540, 430, 74, clamp(spring(t, L(9, 'bumper'), 2.4, 8), 0, 1.2)); void a;
  });
  fx(L(9, 'lands'), 'splat', 0.9); fx(L(9, 'bumper'), 'buzz', 0.4); fx(L(9, 'bumper') + 0.25, 'splat', 0.6);
  shot('chute', L(9, 'so') - 0.05, (t) => {
    k.parts(4); put(job); boil(t); const a = L(9, 'slide') - 0.2, h = drop(t, a, 0.32), s = ease(t, L(9, 'swings') - 0.1, 0.55), s2 = ease(t, L(9, 'wherever') - 0.1, 0.7); k.chute.position.y = 2.25 + h * 5; k.chute.rotation.y = lerp(lerp(0, -0.95, s), 0.42, s2); const pour = L(9, 'hole') - 0.15; k.spin(t > pour ? -(t - pour) * 0.5 : 0);
    // concrete slides down the chute and drops off its end into the hole
    const e = k.chB.localToWorld(new THREE.Vector3(-1.5, -0.28, 0)), c0 = k.chute.localToWorld(new THREE.Vector3(-0.1, -0.12, 0)); fall.job.forEach((m, i) => { const T = 1.5, u = ((t / T + i / fall.job.length) % 1) * T, born = t - u; m.visible = born > pour; const q = u / 0.95; if (q < 1) { m.position.lerpVectors(c0, e, q); } else { const f = u - 0.95; m.position.set(e.x - 1.5 * f, e.y - 0.8 * f - 4.5 * f * f, e.z + 0.5 * f); if (m.position.y < 0.2) m.visible = false; } });
    const sl = jobG.userData.slab; sl.visible = t > pour + 1.2; sl.scale.y = clamp((t - pour - 1.2) / 2.2, 0.05, 1); sl.position.y = 0.02 + 0.13 * sl.scale.y;
    st.move({p: [-6.5, 7.6, 17.5], q: [-3.9, 1.3, 0.4], fov: 31}, {p: [-9.6, 6.6, 15], q: [-4.4, 1.2, 0.6], fov: 31}, smooth(prog(t, L(9, 'so'), 5))); end(job); label('THE CHUTE', L(9, "that's") + 0.05, t, 470, k.chA, [-1.2, 0.1, 0], 84);
  });
  fx(L(9, 'slide') + 0.1, 'clunk', 0.9); fx(L(9, 'swings'), 'whoosh', 0.5); fx(L(9, 'wherever'), 'squeak', 0.35); fx(L(9, 'hole') + 0.6, 'slosh', 0.8); fx(L(9, 'hole') + 1.2, 'splat', 0.6); fx(L(9, "that's") + 0.1, 'ding', 0.5);

  /* 10. the booster axle */
  const t10 = L(10, 'so');
  shot('bridge', L(10) - 0.05, (t) => {
    const x = lerp(-19, -11.6, outCubic(prog(t, L(10) - 0.3, 2.4))); k.parts(4); put(riv, x, 0, 0); k.roll(x); k.spin(t * 0.2); k.body.rotation.z = -0.03 * Math.exp(-3 * Math.max(0, t - L(10) - 1.8)) * Math.sin(10 * Math.max(0, t - L(10) - 1.8)); sign.visible = true;
    st.move({p: [-4, 6.4, 21], q: [-9.5, 1.6, 0], fov: 31}, {p: [-3.2, 4.8, 17], q: [-8.6, 1.9, 0], fov: 31}, smooth(prog(t, L(10), 3.4))); end(riv); const s = st.px(sign, [0, 3.4, 0.2]), s2 = st.px(sign, [0, 4.2, 0.2]), hpx = Math.abs(s2[1] - s[1]); O.text('NO', s[0], s[1], hpx * 1.05, {color: '#ff4b4b', stroke: 0.12, scale: 1 + 0.35 * Math.max(0, spring(t, L(10, 'close') - 0.05, 2.4, 8))}); badge('30+ TONS', 540, 400, 130, L(10, 'thirty') - 0.1, t);
  });
  fx(L(10, 'thirty'), 'thump', 0.7); fx(L(10, 'bridge'), 'hiss', 0.5); fx(L(10, 'close'), 'buzz', 0.6);
  shot('too-close', L(10, 'says') - 0.05, (t) => {
    const a = L(10, 'says'), w = L(10, 'wheels') - 0.1, q = outCubic(prog(t, w, 0.45)), c = O.c; k.parts(4); put(riv, -11.6, 0, 0); k.spin(t * 0.2); boil(t);
    st.move({p: [-11.6, 2.8, 20], q: [-11.6, 1.5, 0], fov: 30}, {p: [-11.6, 2.6, 18], q: [-11.6, 1.5, 0], fov: 30}, smooth(prog(t, a, 2.6))); end(riv);
    if (q > 0.01) { const l = st.px(k.root, [-2.05, 0, 1.1]), r = st.px(k.root, [2.75, 0, 1.1]), y = Math.max(l[1], r[1]) + 60, m = (l[0] + r[0]) / 2, x0 = lerp(m, l[0], q), x1 = lerp(m, r[0], q);
      for (const [col, lw] of [['#1d1836', 34], ['#ff5a5a', 18]]) { c.save(); c.strokeStyle = col; c.lineWidth = lw; c.lineCap = c.lineJoin = 'round'; c.beginPath(); c.moveTo(x0, y); c.lineTo(x1, y); c.moveTo(x0, y - 38); c.lineTo(x0, y + 38); c.moveTo(x1, y - 38); c.lineTo(x1, y + 38); c.stroke(); c.restore(); } }
    badge('TOO CLOSE', 540, 440, 140, L(10, 'close') - 0.1, t, {color: '#ff6b6b'});
  });
  fx(L(10, 'wheels') - 0.05, 'whoosh', 0.4);
  shot('booster', t10 - 0.05, (t) => {
    k.parts(5); put(riv, -11.6, 0, 0); k.spin(t * 0.2); const a = L(10, 'axle') - 0.25, q = clamp(spring(t, a, 1.7, 7), 0, 1.12), here = clamp((t - t10 + 0.05) / 0.3); k.boost.rotation.z = lerp(-1.35, 0.385, q); k.boost.scale.setScalar(Math.max(0.01, here)); k.body.position.y = 0.05 * Math.exp(-5 * Math.max(0, t - a - 0.2)) * Math.sin(20 * Math.max(0, t - a - 0.2)) + 0;
    const sp = ease(t, L(10, 'spread') - 0.1, 0.7), xs = [2.75, -0.95, -2.05, -4.82]; push.forEach((p, i) => { const on = clamp(spring(t, a + 0.35 + i * 0.05, 2.3, 9), 0, 1.1); p.visible = on > 0.02 && (i < 3 || sp > 0.02); const len = i === 0 ? 0.75 : i === 3 ? 0.85 * sp : lerp(1.45, 0.9, sp); p.scale.set(on, Math.max(0.02, on * len), on); p.position.set(-11.6 + xs[i], 0.62 + 1.5 * len * on * 0.98, 1.5); });
    st.move({p: [-19.5, 5.2, 17.5], q: [-12.7, 1.8, 0], fov: 32}, {p: [-18, 4.2, 17.8], q: [-12.7, 1.8, 0], fov: 32}, smooth(prog(t, t10, 5))); end(riv); label('BOOSTER AXLE', L(10, "that's") + 0.05, t, 470, k.boost, [-1.85, 0.2, 0.9], 84);
  });
  fx(L(10, 'drop'), 'strain', 0.4); fx(L(10, 'axle'), 'thud', 0.8); fx(L(10, 'spread'), 'pop', 0.6); fx(L(10, "that's") + 0.1, 'ding', 0.5);

  /* 11. it sets */
  shot('traffic', L(11) - 0.05, (t) => {
    k.parts(5); put(road, 0.9, 0, 0); roadG.userData.scroll(3); k.spin(t * 0.25); jam.visible = true; boil(t); cars.concat(cars2).forEach((c, i) => { c.position.y = 0.015 * Math.sin(t * 38 + i * 2); });
    st.move({p: [12.5, 7.6, 15.5], q: [1.4, 1.2, -1], fov: 32}, {p: [10, 6.6, 15.5], q: [1.0, 1.4, -1], fov: 32}, prog(t, L(11), 2)); end(road);
  });
  fx(L(11, 'hit'), 'horn', 0.7); fx(L(11, 'traffic') + 0.1, 'horn', 0.5);
  shot('sets', L(11, 'and') - 0.05, (t) => {
    k.root.visible = false; cube.visible = true; st.sunAt(lab, 0, 1, 0); cube.position.set(0, 1.2, 0); cube.scale.setScalar(0.88); cube.rotation.y = lerp(-0.45, 0.35, prog(t, L(11, 'and'), 6)); const g0 = L(11, 'sets') - 0.15; needles.forEach((n, i) => { const q = clamp((t - g0 - rnd(i + 11) * 1.8) / 0.5); n.visible = q > 0; n.scale.set(1, Math.max(0.01, outCubic(q)), 1); }); void grit; void block;
    st.move({p: [0, 2.6, 13], q: [0, 1.45, 0], fov: 32}, {p: [0, 2.0, 9.2], q: [0, 1.45, 0], fov: 32}, smooth(prog(t, L(11, 'and'), 5))); end(lab); badge('IT DOES NOT DRY', 540, 400, 104, L(11, "doesn't"), t < L(11, 'it') ? t : 0, {color: '#ff8a8a'}); badge('IT SETS', 540, 385, 150, L(11, 'sets'), t); badge('a chemical reaction', 540, 545, 72, L(11, 'chemical'), t, {color: '#bfe9ff'});
  });
  fx(L(11, 'dry'), 'buzz', 0.35); fx(L(11, 'sets'), 'crunch', 0.6); fx(L(11, 'chemical'), 'sonar', 0.4);
  shot('cantstop', L(11, 'and', 2) - 0.05, (t) => {
    k.parts(5, true); drumOnly(lab); k.spin(t * 0.42); k.fill(t, {lvl: 0, x0: -2.1, flow: 0.3, xb: -1.7, col: new THREE.Color(GREY).lerp(new THREE.Color(0xd9dde6), ease(t, L(11, 'spinning'), 1.4)).getHex()}); st.move({p: [1.6, 3.4, 13.5], q: [0.1, 2.2, 0], fov: 23}, {p: [0.4, 2.4, 12.5], q: [0.1, 2.1, 0], fov: 23}, prog(t, L(11, 'and', 2), 2)); end(lab);
    const x = clamp(t - L(11, 'and', 2), 0, 3), c = O.c; c.save(); c.translate(540, 470); c.fillStyle = '#1b1830'; c.beginPath(); c.arc(0, 0, 118, 0, 7); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.arc(0, 0, 104, 0, 7); c.fill(); c.fillStyle = '#ff4b4b'; c.beginPath(); c.moveTo(0, 0); c.arc(0, 0, 104, -Math.PI / 2, -Math.PI / 2 + x * 2.2); c.fill(); c.strokeStyle = '#1b1830'; c.lineWidth = 13; c.lineCap = 'round'; c.rotate(x * 2.2); c.beginPath(); c.moveTo(0, 0); c.lineTo(0, -78); c.stroke(); c.restore();
  });
  [0, 0.4, 0.8, 1.2].forEach((d) => fx(L(11, 'and', 2) + d, 'tick', 0.45));

  /* 12. admixture */
  shot('jug', L(12) - 0.05, (t) => {
    k.parts(5); put(job); boil(t); k.boost.rotation.z = -1.35; k.spin(t * 0.3); const m = k.mouth(); jug.visible = true; const a = L(12, 'pour') - 0.15, q = ease(t, a, 0.4); jug.position.set(m.x - 0.75, m.y + 1.75 + 1.8 * (1 - ease(t, L(12) - 0.2, 0.5)), 0); jug.rotation.z = -2.05 * q; jug.scale.setScalar(1.25);
    const lip = jug.localToWorld(new THREE.Vector3(-0.25, 0.86, 0)); drips.forEach((d, i) => { const T = 0.42, u = ((t / T + i / 16) % 1) * T; d.visible = t - u > a + 0.35; d.position.set(lip.x + (rnd(i) - 0.5) * 0.08 + 0.35 * u, lip.y - 4.5 * u * u, lip.z); });
    st.move({p: [-9.5, 6, 11.5], q: [-3.3, 3.7, 0], fov: 31}, {p: [-8.6, 5.4, 10], q: [-3.3, 3.8, 0], fov: 31}, prog(t, L(12), 2.4)); end(job); badge('SLOWS THE CLOCK', 540, 400, 100, L(12, 'slows'), t, {color: '#8ef06a'});
  });
  fx(L(12, 'pour') + 0.2, 'slosh', 0.7); fx(L(12, 'slows'), 'motordown', 0.4);
  shot('sugar', L(12, 'even') - 0.05, (t) => {
    k.root.visible = false; bag.visible = true; const a = L(12, 'little') - 0.15, q = ease(t, a, 0.35); bag.position.set(0.9, drop(t, L(12, 'even') - 0.15, 0.28) * 3 + 1.1 * q, 0); bag.rotation.z = 1.05 * q; lumps.forEach((c, i) => { const f = t - a - 0.25 - i * 0.035; c.visible = f > 0; const X = -1.6 - rnd(i) * 1.5, y = 2.6 + 0.8 * f - 7 * f * f, rest = 0.15 + (i % 3) * 0.27; c.position.set(lerp(-0.7, X + 0.6, clamp(f / 0.6)), Math.max(rest, y), 0.9 + (rnd(i + 5) - 0.5) * 1.6); c.rotation.set(f * 5 * (y > rest ? 1 : 0), i, 0); });
    st.move({p: [1.8, 4.6, 12.5], q: [-0.3, 1.8, 0], fov: 32}, {p: [0.6, 3.8, 11], q: [-0.4, 1.6, 0]}, prog(t, L(12, 'even'), 2)); end(shop); badge('SUGAR WORKS TOO', 540, 380, 104, L(12, 'sugar'), t, {color: '#ff9ec7'}); label('ADMIXTURE', L(12, "that's") + 0.05, t, 540, null, null, 84);
  });
  fx(L(12, 'little'), 'gravel', 0.6); fx(L(12, 'sugar') + 0.2, 'pop', 0.4); fx(L(12, "that's") + 0.1, 'ding', 0.5);

  /* 13. rinse */
  const smear = (n, t = 0) => goo.forEach((g, i) => { const q = clamp(n * 1.25 - rnd(i + 3) * 0.25); g.visible = q > 0.02; const x = 1.7 - rnd(i) * 4, s = i % 3 === 0 ? 1 : -1; g.position.set(x, s * (rad(x) - 0.12 - rnd(i + 8) * 0.18), 0.07); g.scale.set(1.2 * q, 0.75 * q, 0.6 * q); void t; });
  shot('leftover', L(13) - 0.05, (t) => {
    k.parts(5, true); drumOnly(lab); k.spin(0.2); k.fill(0, {lvl: -3}); smear(1); st.move({p: [2, 3.2, 14], q: [0.2, 2.2, 0], fov: 23}, {p: [-0.6, 2.6, 11.5], q: [-0.2, 2.1, 0], fov: 23}, smooth(prog(t, L(13), 2))); end(lab); badge('STUCK ON', 540, 470, 120, L(13, 'stick'), t, {color: '#ff8a8a'});
  });
  fx(L(13, 'stick'), 'splat', 0.8);
  shot('tank', L(13, 'so') - 0.05, (t) => {
    k.parts(6); put(job); boil(t); const a = L(13, 'tank') - 0.3, h = drop(t, a, 0.34), q = squash(t, a + 0.34, 0.2); k.tank.position.y = 1.32 + h * 5; k.tank.scale.set(1 + q, 1 - q, 1 + q); st.move({p: [7.5, 4.6, 15], q: [0.4, 1.8, 0], fov: 29}, {p: [4.6, 3.4, 11.5], q: [0.5, 1.6, 0], fov: 29}, smooth(prog(t, L(13, 'so'), 2))); end(job); label('WATER', L(13, 'water'), t, 470, k.tank, [0, 0.1, 0.3], 84);
  });
  fx(L(13, 'tank') + 0.04, 'clunk', 0.9); fx(L(13, 'water'), 'slosh', 0.5);
  shot('rinse', L(13, 'and') - 0.05, (t) => {
    k.parts(6, true); drumOnly(lab); const a = L(13, 'rinse') - 0.2, w = prog(t, a, 1.5); k.spin(0.2 + (t - a) * 0.5 * (t > a ? 1 : 0)); k.fill(t, {lvl: -0.85 - 0.3 * (1 - w), wob: 0.05, col: 0x9fc4dd, flow: 0.2, x0: -1}); k.rocks.forEach((m) => (m.visible = false)); smear(1 - w); k.drum.updateWorldMatrix(true, false);
    spray.forEach((s, i) => { const T = 0.5, u = ((t / T + i / 40) % 1), on = t - u * T > a; s.visible = on; const y = (rnd(i) - 0.5) * 1.9 * u; const v = k.drum.localToWorld(new THREE.Vector3(MOUTH - 0.4 + 4.2 * u, y, 0.15)); s.position.copy(v); }); secCam(t, L(13, 'and'), 4); end(lab); label('WASH TANK', L(13, "that's") + 0.05, t, 470, null, null, 90);
  });
  fx(L(13, 'rinse'), 'splash', 0.9); fx(L(13, 'all'), 'splash', 0.7); fx(L(13, "that's") + 0.1, 'ding', 0.5);

  /* 14. it turns to rock */
  shot('rock', L(14) - 0.05, (t) => {
    k.parts(6, true); drumOnly(lab); k.spin(0.2); const h = ease(t, L(14, 'turns') - 0.2, 0.8); k.fill(0, {lvl: -0.25, wob: 0, x0: -2.1, col: new THREE.Color(GREY).lerp(new THREE.Color(0xd3d6de), h).getHex()}); k.rocks.forEach((m) => { m.visible = m.visible && h < 0.6; }); cracks.forEach((c, i) => (c.visible = t > L(14, 'rock') - 0.05 + i * 0.05)); st.move({p: [-2, 3.2, 16], q: [-0.4, 2.2, 0], fov: 23}, {p: [0, 2.4, 13], q: [0, 2.0, 0], fov: 23}, smooth(prog(t, L(14), 2.2)), 0.03 * Math.exp(-5 * Math.max(0, t - L(14, 'rock'))) * (t > L(14, 'rock') ? 1 : 0), t); end(lab); badge('ROCK', 540, 470, 190, L(14, 'rock') - 0.03, t);
  });
  fx(L(14, 'skip'), 'boing', 0.35); fx(L(14, 'rock'), 'crunch', 0.8); fx(L(14, 'rock'), 'thump', 0.6);
  const bobIn = (t, on, hit) => { bob.visible = jack.visible = true; const v = k.drum.localToWorld(new THREE.Vector3(-0.15, -0.36, 0.42)); const j = hit ? 0.035 * Math.sin(t * 95) : 0; bob.position.set(v.x - 0.42, v.y - 0.12, v.z - 0.1); bob.scale.setScalar(0.92); bob.rotation.y = 0.75; bob.userData.armL.rotation.set(-1.1, 0, 0.1); bob.userData.armR.rotation.set(-1.1, 0, -0.1); bob.userData.top.position.y = 0.6 + j; bob.userData.head.rotation.x = 0.3; jack.position.set(v.x + 0.05, v.y - 0.22 + j * 1.5, v.z + 0.42); jack.rotation.set(0, 0.6, -0.16); chips.forEach((c, i) => { const T = 0.55, u = ((t / T + i / 18) % 1) * T; c.visible = hit && t - u > on; const a = i * 2.4; c.position.set(jack.position.x + Math.cos(a) * 2.2 * u, jack.position.y + 0.1 + 2.6 * u - 6 * u * u, jack.position.z + 0.2 + 1.2 * u * rnd(i)); c.rotation.set(u * 12, i, 0); }); };
  shot('jackhammer', L(14, 'then') - 0.05, (t) => {
    const s = L(14, 'climb'); k.parts(6, true); drumOnly(lab); k.spin(0.2); k.fill(0, {lvl: -0.42, wob: 0, x0: -2.1, col: 0xd3d6de}); k.rocks.forEach((m) => (m.visible = false)); cracks.forEach((c, i) => (c.visible = i < 5)); k.drum.updateWorldMatrix(true, false); const hit = t > L(14, 'jackhammer') - 0.1; bobIn(t, L(14, 'jackhammer') - 0.1, hit); const en = ease(t, L(14, 'somebody') - 0.1, 0.9); bob.position.x -= 2.6 * (1 - en); bob.position.y += 0.75 * (1 - en) + 0.08 * Math.abs(Math.sin(en * 9)) * (en < 1 ? 1 : 0); jack.position.x -= 2.6 * (1 - en); jack.position.y += 0.75 * (1 - en);
    st.move({p: [-2.5, 3.0, 14.5], q: [-1.2, 2.4, 0], fov: 25}, {p: [-0.6, 2.8, 8.8], q: [-0.35, 2.25, 0], fov: 25}, smooth(prog(t, L(14, 'then'), 3)), hit ? 0.025 : 0, t); end(lab); void s;
  });
  fx(L(14, 'climb'), 'thump', 0.4); fx(L(14, 'jackhammer') - 0.05, 'chisel', 0.9);
  shot('realjob', L(14, "that's") - 0.05, (t) => {
    k.root.visible = false; joe.visible = false; bob.visible = jack.visible = true; bob.position.set(0, -0.6, 0); bob.scale.setScalar(2.3); bob.rotation.y = 0.15 * Math.sin(t * 2); bob.userData.top.position.y = 0.6; bob.userData.head.rotation.x = 0; bob.userData.head.rotation.z = 0.12 * Math.sin(t * 6); const w = clamp(spring(t, L(14, 'real') - 0.15, 2, 8), 0, 1.1); bob.userData.armL.rotation.set(-0.2, 0, -0.15); bob.userData.armR.rotation.set(0, 0, 2.5 * w + 0.25 * Math.sin(t * 14) * w); jack.position.set(-1.15, -0.6, 0.4); jack.rotation.set(0, 0.3, 0); jack.scale.setScalar(2); st.sunAt(lab, 0, 1, 0);
    st.move({p: [0.8, 2.6, 13], q: [0, 1.4, 0], fov: 30}, {p: [0, 2.0, 11], q: [0, 1.5, 0], fov: 30}, smooth(prog(t, L(14, "that's"), 1.4))); end(lab); badge('REAL JOB', 540, 400, 160, L(14, 'real'), t); jack.scale.setScalar(1);
  });
  fx(L(14, 'real'), 'pop', 0.6); fx(L(14, 'job'), 'ding', 0.5);

  /* 15. recap + loop */
  const tLoop = L(15, 'from');
  shot('forward', L(15) - 0.05, (t) => {
    k.parts(6); put(road); k.boost.rotation.z = 0.385; drive(t, 6); k.spin(t * 0.6); spinA.visible = true; spinA.scale.setScalar(clamp(spring(t, L(15, 'mix'), 2.4, 9), 0.01, 1.1)); spinA.userData.turn(-t * 2.5); st.move({p: [-11, 5, 14.5], q: [-0.6, 2, 0], fov: 31}, {p: [-9.6, 4.4, 14.5], q: [-0.6, 2, 0], fov: 31}, prog(t, L(15), 1.4)); end(road); badge('MIX: FORWARD', 540, 400, 112, L(15, 'forward') - 0.1, t, {color: '#8ef06a'});
  });
  fx(L(15, 'mix'), 'rumble', 0.6); fx(L(15, 'forward'), 'pop', 0.5);
  shot('reverse', L(15, 'pour') - 0.05, (t) => {
    k.parts(6); put(job); boil(t); k.spin(-t * 0.6); k.chute.rotation.y = 0.42; spinB.visible = true; spinB.userData.turn(t * 2.5); jobG.userData.slab.visible = true; const e = k.chB.localToWorld(new THREE.Vector3(-1.5, -0.28, 0)), c0 = k.chute.localToWorld(new THREE.Vector3(-0.1, -0.12, 0)); fall.job.forEach((m, i) => { const u = ((t / 1.4 + i / fall.job.length) % 1) * 1.4, q = u / 0.95; m.visible = true; if (q < 1) m.position.lerpVectors(c0, e, q); else { const f = u - 0.95; m.position.set(e.x - 1.5 * f, e.y - 0.8 * f - 4.5 * f * f, e.z + 0.5 * f); if (m.position.y < 0.2) m.visible = false; } });
    st.move({p: [-12, 6.6, 14.5], q: [-3.2, 1.6, 0.3], fov: 32}, {p: [-10.8, 6, 14.5], q: [-3.0, 1.7, 0.3], fov: 32}, prog(t, L(15, 'pour'), 1.4)); end(job); badge('POUR: REVERSE', 540, 400, 112, L(15, 'reverse') - 0.1, t, {color: '#ff8a8a'});
  });
  fx(L(15, 'pour'), 'slosh', 0.7); fx(L(15, 'reverse'), 'clunk', 0.6);
  shot('never', L(15, 'and') - 0.05, (t) => {
    k.parts(6); put(road); k.boost.rotation.z = 0.385; drive(t, 9); k.spin(t * 0.8); st.move({p: [11, 3.2, 14], q: [0.4, 2, 0], fov: 32}, {p: [9, 2.6, 13], q: [0.6, 2, 0], fov: 32}, prog(t, L(15, 'and'), 2)); end(road); badge('NEVER STOP', 540, 400, 140, L(15, 'never'), t);
  });
  fx(L(15, 'and'), 'whoosh', 0.5); fx(L(15, 'stop'), 'horn', 0.4);
  shot('loop', tLoop - 0.05, (t) => { k.parts(0); put(job); loadUp(0); boil(t); st.move({p: [12, 7.6, 18], q: [0.1, 1.8, 0], fov: 31}, hookCam[0], smooth(prog(t, tLoop, duration - tLoop))); fall.job.forEach((m, i) => { m.visible = true; m.position.set(-0.65 + (rnd(i) - 0.5) * 2.6, lerp(9.4, 6.2, prog(t, tLoop, duration - tLoop)) + rnd(i + 9) * 1.4, (rnd(i + 4) - 0.5) * 1.4); }); end(job); });
  fx(tLoop, 'whoosh', 0.45);
  hum.push({name: 'rumble', a: L(2, 'turning'), b: tLoop, gain: 0.5});

  shots.sort((a, b) => a.at - b.at);
  const frame = (t) => { let i = shots.length - 1; while (i > 0 && shots[i].at > t) i--; restore(); hide(); k.root.visible = true; k.load.position.z = 0; k.fins.position.x = 0; k.root.rotation.set(0, 0, 0); const mood = MOOD[shots[i].name]; if (mood) { lab.background = mood.bg; labFloor.material.color.set(mood.f); } Z = ZOOM[shots[i].name] || 1.4; shots[i].run(t); O.captions(words, chunks, t, 1440); };
  return {duration, shots, sfx, hum, frame};
};
