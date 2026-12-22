// "Your pan is on fire. Now what?": every shot, cut to the voice. Wrong tries really play backwards on "Rewind".
import {THREE, W, H, clamp, lerp, prog, smooth, ease, outCubic, inCubic, spring, squash, noise, rnd, mesh, group, box, ball, cyl, lathe, flat, toon, extrude, poly, arrow, chunkWords, tube, ringGeo, paint} from '../../lib/core.js';
import {tree, cloud} from '../../lib/props.js';
import {makeYou, makeGus} from '../../lib/people.js';
import {makeFire, makePuffs, makeBurst} from '../../lib/fire.js';
import * as K from './kitchen.js';

const RED = '#ff6b6b', GRN = '#8ef06a', YEL = '#FFD23F', V = (...a) => new THREE.Vector3(...a);
export const build = (st, words) => {
  const O = st.o, chunks = chunkWords(words), norm = (s) => s.toLowerCase().replace(/[^a-z'-]/g, '');
  const L = (l, w, n = 1) => { const m = words.filter((x) => x.l === l && (!w || norm(x.w) === w)); if (!m[n - 1]) throw new Error(`line ${l}: word not found: ${w} #${n}`); return m[n - 1].s; };
  const last = words[words.length - 1].e, duration = +(last + 0.9).toFixed(2);

  /* ---------- kitchen ---------- */
  const kit = st.scene('#ffe7c2', '#ffd09a', {area: 8}), ku = K.kitchen(kit).userData, S = 2.45, PS = 0.86;
  const you = makeYou(kit, S), gus = makeGus(kit, S), Y = you.userData, G = gus.userData;
  const pan = K.fryingPan(kit), lid = K.potLid(kit), cmb = K.comb(kit), glass = K.waterGlass(kit), flour = K.flourBag(kit), ph = K.phone(kit), mit = K.mitt(Y.arms[1].userData.hand), mit2 = K.mitt(kit); mit.scale.setScalar(0.62); mit2.scale.setScalar(0.62);
  pan.scale.setScalar(PS); lid.scale.setScalar(PS); const fire = makeFire(kit), smoke = makePuffs(kit, 16, 0xb9b6c6, {line: 4}), pour = [...Array(16)].map((_, i) => mesh(ball(0.1 + rnd(i) * 0.05, 14, 10), 0x4fb4f5, {parent: kit, line: 3, shadow: false}));
  const dust = makePuffs(kit, 30, 0xfffaf0, {line: 3}), boomB = makeBurst(kit, 34, 0xffb02e, {flat: true, line: 4}), squirt = makeBurst(kit, 26, 0xffa62e, {flat: true, line: 4});
  const glow = new THREE.PointLight(0xff8a3a, 0, 9, 1.6); kit.add(glow); const steak = group(kit); mesh(ball(0.3, 24, 14), 0xa5583c, {parent: steak, s: [1.15, 0.3, 0.8], line: 4}); mesh(ball(0.1, 14, 10), 0xffe7cf, {parent: steak, p: [0.1, 0.07, 0.04], s: [1, 0.3, 1], line: 0});
  const sootC = mesh(new THREE.CircleGeometry(1, 40), 0x4a4048, {parent: kit, p: [0, 9.15, 0.4], r: [Math.PI / 2, 0, 0], line: 0, shadow: false}); const zz = [];
  const PX = 0, PY = K.TOP + 0.1, PZ = 0.45, FY = PY + 0.14;
  const onStove = () => { pan.position.set(PX, PY, PZ); pan.rotation.set(0, -0.45, 0); };
  const holdLid = (p, r) => { lid.position.set(...p); lid.rotation.set(...r); };
  const GL = [1.0, 1.98, 0.0], GR = [0.95, 0, 0.12], GX = 1.38, YX = -1.4;
  /** Gus grooming behind the island: lid as a mirror in his right hand, comb in the left. */
  const groom = (t, o = {}) => {
    const c = o.still ? 0 : Math.sin(t * 7); gus.position.set(GX, 0, -1.0); gus.rotation.y = -0.12; G.pose({lid: 0.45, tilt: -0.35, nod: 0.12, turn: -0.28, look: [-0.7, -0.35], roll: o.still ? 0 : 0.05 * c, ...o});
    holdLid(GL, GR); G.arms[0].userData.reach(V(GL[0] - 0.15, GL[1] - 0.1, GL[2] - 0.35)); const cp = [1.42 + 0.2 * c, 2.7 + 0.02 * Math.cos(t * 14), -0.14]; cmb.position.set(...cp); cmb.rotation.set(0.1, -0.1, 0.12 + 0.08 * c); G.arms[1].userData.reach(V(cp[0] + 0.28, cp[1] - 0.02, cp[2] - 0.05)); };
  const panic = (t, o = {}) => { you.position.set(YX, 0, -1.0); you.rotation.y = 0.22; const h = Math.sin(t * 17); Y.pose({wide: 1.25, mouth: 'o', brow: 1, tilt: 0.7, look: [0.5, -0.2], y: 0.012 * Math.abs(h), roll: 0.05 * h, ...o}); Y.arms[0].userData.swing(-0.3, 2.2 + 0.35 * h); Y.arms[1].userData.swing(-0.3, 2.2 - 0.35 * h); };
  const reset = (t) => {
    [glass, flour, ph, mit, mit2, steak, sootC, dust, boomB, squirt, smoke, ...pour].forEach((x) => (x.visible = false)); [you, gus, pan, lid, cmb].forEach((x) => { x.visible = true; }); you.rotation.y = gus.rotation.y = 0; Y.soot.forEach((m) => (m.visible = false)); Y.arms[0].userData.palm.visible = Y.arms[1].userData.palm.visible = true;
    onStove(); pan.userData.oil.visible = true; ku.burner(true); ku.sky.material.color.set(0x8fdcff); ku.sun.position.set(0.55, 0.75, 0.05); ku.sun.material.color.set(0xfff0a0); kit.userData.sun.intensity = 2.1; kit.children[0].intensity = 1.55; fire.visible = false; glow.intensity = 0;
    st.sunAt(kit, 0, 1, 0); void t;
  };
  const burn = (t, size = 1.6, o = {}) => { const p = o.p || [pan.position.x, pan.position.y + 0.14 * PS + 0.05, pan.position.z]; fire.userData.set(t, st.cam, {p, size, w: o.w || 0.58, lean: o.lean || [0, 0], speed: o.speed || 1.1}); glow.position.set(p[0], p[1] + size * 0.5, p[2] + 0.5); glow.intensity = (5 + 1.4 * noise(t * 5)) * size; };

  /* ---------- cut-open pan ---------- */
  const lab = st.scene('#3b3a78', '#8a6bd0', {area: 9}); const cut = group(lab, {p: [0, 0, 0]});
  mesh(new THREE.PlaneGeometry(90, 60), 0x5a4fa8, {parent: lab, p: [0, -1.3, 0], r: [-Math.PI / 2, 0, 0], line: 0});
  const prof = [[-2.35, 1.5], [-2.08, 1.5], [-1.72, 0.26], [1.72, 0.26], [2.08, 1.5], [2.35, 1.5], [1.95, 0], [-1.95, 0]];
  mesh(extrude(poly(prof), 1.1, 0.03), 0x4a4668, {parent: cut, p: [0, 0, -0.9], line: 6}); mesh(extrude(poly(prof), 0.05, 0.01), 0x7f7aa8, {parent: cut, p: [0, 0, 0.24], line: 0}); mesh(box(1.5, 0.3, 0.5, 0.14), 0xe2574c, {parent: cut, p: [3.0, 1.32, -0.35], r: [0, 0, 0.1]});
  const oilS = poly([[-1.98, 1.02], [-1.74, 0.27], [1.74, 0.27], [1.98, 1.02]]); const oilM = mesh(extrude(oilS, 0.9, 0.0), 0xf9b52e, {parent: cut, p: [0, 0, -0.72], glow: 0.25, line: 0}); void oilM;
  const heat = [...Array(7)].map((_, i) => mesh(ball(0.16, 16, 12), 0xff4326, {parent: cut, p: [-1.8 + i * 0.6, -0.42, 0], s: [1.25, 0.8, 1], mat: flat(0xff4326), line: 4}));
  const wd = [...Array(9)].map((_, i) => mesh(ball(0.24 + rnd(i) * 0.08, 20, 14), 0x46a9ee, {parent: cut, line: 4, shadow: false, glow: 0.25})), steamC = [...Array(26)].map((_, i) => mesh(ball(1, 20, 14), 0xf4fbff, {parent: cut, line: 4, shadow: false, glow: 0.25}));
  const cFire = makeFire(lab, {n: 1.5}), oilUp = makeBurst(lab, 30, 0xffb02e, {flat: true, line: 4}), cLid = group(lab); mesh(extrude(poly([[-2.5, 0], [-2.5, 0.16], [-1.9, 0.42], [-1.0, 0.66], [0, 0.74], [1.0, 0.66], [1.9, 0.42], [2.5, 0.16], [2.5, 0], [2.3, 0], [1.75, 0.24], [0.9, 0.48], [0, 0.55], [-0.9, 0.48], [-1.75, 0.24], [-2.3, 0]]), 1.1, 0.03), 0xcfd8e6, {parent: cLid, p: [0, 0, -0.9], line: 6}); mesh(ball(0.26, 24, 16), 0xe2574c, {parent: cLid, p: [0, 0.98, -0.3]});
  const airD = [...Array(22)].map((_, i) => mesh(ball(0.09, 14, 10), 0x9fe6ff, {parent: lab, line: 3, shadow: false, glow: 0.5})), cSmoke = makePuffs(lab, 9, 0xb9b6c6);
  /* fridge of steam */
  const frS = st.scene('#1f6f8b', '#6cc7cf', {area: 9}); mesh(new THREE.PlaneGeometry(90, 60), 0x3f93a3, {parent: frS, r: [-Math.PI / 2, 0, 0], line: 0}); const fr = K.fridge(frS); const cup = K.waterGlass(frS), frP = [...Array(34)].map((_, i) => mesh(ball(1, 20, 14), 0xf4fbff, {parent: frS, line: 4, shadow: false, glow: 0.2}));
  /* hallway */
  const hall = st.scene('#ffe7c2', '#ffd09a', {area: 9}); { const wal = paint(512, 512, (c) => { c.fillStyle = '#ffd98c'; c.fillRect(0, 0, 512, 512); c.fillStyle = '#ffcb6b'; for (let i = 0; i < 8; i += 2) c.fillRect(i * 64, 0, 64, 512); }, [10, 1]); mesh(new THREE.PlaneGeometry(50, 14), 0xffffff, {parent: hall, p: [4, 7, -2.4], mat: new THREE.MeshToonMaterial({map: wal, gradientMap: toon(1).gradientMap}), line: 0}); mesh(new THREE.PlaneGeometry(50, 14), 0xb9764a, {parent: hall, p: [4, 0, 3], r: [-Math.PI / 2, 0, 0], line: 0}); for (let i = 0; i < 7; i++) mesh(box(50, 0.02, 0.05, 0.01), 0x8f5630, {parent: hall, p: [4, 0.01, -1.6 + i * 1.1], line: 0}); mesh(box(50, 0.5, 0.14, 0.03), 0xfffaf0, {parent: hall, p: [4, 0.25, -2.32], line: 3}); }
  [[-5, 0x57b8e8], [-1.2, 0xe86fa8], [2.6, 0x5fc25a], [6.4, 0xf28b50]].forEach(([x, c], i) => { mesh(box(1.7, 2, 0.12, 0.05), 0x7a4b34, {parent: hall, p: [x, 5, -2.3]}); mesh(box(1.4, 1.7, 0.1, 0.03), c, {parent: hall, p: [x, 5, -2.25], line: 0}); mesh(ball(0.42, 20, 14), [0xffd23f, 0xfffaf0, 0xffd23f, 0x7a5fb0][i], {parent: hall, p: [x + 0.1, 4.8, -2.18], s: [1, 1, 0.08], line: 0}); });
  const exitD = group(hall, {p: [10.4, 0, -2.25]}); mesh(box(2.7, 5, 0.1, 0.03), 0x9fe0ff, {parent: exitD, p: [0, 2.5, 0], glow: 0.4}); mesh(box(2.7, 1.3, 0.12, 0.03), 0x6cc063, {parent: exitD, p: [0, 0.65, 0.01], line: 0});
  const hYou = makeYou(hall, S), hp = K.fryingPan(hall), hF = makeFire(hall), hFl = [0, 1, 2, 3, 4].map(() => makeFire(hall, {n: 0.45})), drips = [...Array(9)].map(() => makeFire(hall, {n: 0.16})), wind = [...Array(7)].map(() => mesh(box(1.3, 0.05, 0.05, 0.02), 0xffffff, {parent: hall, line: 0, mat: flat(0xffffff, 0.75), shadow: false})), pud = mesh(ball(1, 36, 12), 0xf9b52e, {parent: hall, s: [1, 0.03, 1], line: 4, shadow: false, glow: 0.3}); hp.scale.setScalar(PS);
  const hGlow = new THREE.PointLight(0xff8a3a, 0, 9, 1.6); hall.add(hGlow);
  /* heat, fuel, air */
  const tri = st.scene('#2b4f9e', '#6fa0ea', {area: 9}); mesh(new THREE.PlaneGeometry(90, 60), 0x3f6cc0, {parent: tri, r: [-Math.PI / 2, 0, 0], line: 0});
  const ped = [[-1.75, 0xff8a5a], [1.75, 0xffd23f], [0, 0x9fe6ff]].map(([x, c], i) => { const g = group(tri, {p: [x, i === 2 ? 3.35 : 0, i === 2 ? -1.6 : 0]}); mesh(cyl(1.05, 1.15, i === 2 ? 0.3 : 0.7, 40), 0xf4f1ea, {parent: g, p: [0, i === 2 ? 0 : 0.35, 0]}); mesh(cyl(0.95, 0.95, 0.06, 40), c, {parent: g, p: [0, i === 2 ? 0.17 : 0.72, 0], line: 3}); const it = group(g, {p: [0, i === 2 ? 0.2 : 0.75, 0]}); return {g, it}; });
  { const h = ped[0].it; [0.62, 0.42, 0.2].forEach((r) => mesh(ringGeo(r, 0.075, 40), 0xff4326, {parent: h, p: [0, 0.95, 0], line: 4, mat: flat(0xff4326)})); const f = ped[1].it; mesh(cyl(0.42, 0.42, 1.0, 30), 0xffc23a, {parent: f, p: [0, 0.55, 0]}); mesh(cyl(0.14, 0.4, 0.35, 30), 0xffc23a, {parent: f, p: [0, 1.22, 0]}); mesh(cyl(0.15, 0.15, 0.3, 20), 0x3fa35a, {parent: f, p: [0, 1.52, 0]}); const lb = paint(128, 96, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 128, 96); c.fillStyle = '#d8572a'; c.font = '800 60px Baloo'; c.textAlign = 'center'; c.fillText('OIL', 64, 70); }); mesh(new THREE.CylinderGeometry(0.43, 0.43, 0.5, 30, 1, true, -0.8, 1.6), 0xffffff, {parent: f, p: [0, 0.55, 0], line: 0, mat: new THREE.MeshBasicMaterial({map: lb})}); cloud(ped[2].it, [0, 0.95, 0], 0.62); }
  const triAir = [0, 1, 2].map((i) => mesh(tube([[-1.2, 0, 0], [-0.4, 0.16, 0], [0.3, -0.1, 0], [0.9, 0.1, 0], [1.1, 0.35, 0], [0.85, 0.42, 0]], 0.05), 0xffffff, {parent: ped[2].it, p: [0.1, 0.55 + i * 0.42, 0.75], line: 3, s: 0.8, mat: flat(0xffffff)}));
  /* outside */
  const out = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.6, area: 11}); mesh(new THREE.PlaneGeometry(200, 120), 0x7ccc62, {parent: out, p: [0, 0, -20], r: [-Math.PI / 2, 0, 0], line: 0}); mesh(box(2.2, 0.06, 12, 0.03), 0xd9cdb8, {parent: out, p: [0, 0.02, 5], line: 0});
  const hs = group(out, {p: [0, 0, -3]}); { mesh(box(3.6, 5, 4, 0.06), 0xffd98c, {parent: hs, p: [-2.95, 2.5, -2]}); mesh(box(3.6, 5, 4, 0.06), 0xffd98c, {parent: hs, p: [2.95, 2.5, -2]}); mesh(box(2.4, 1.4, 4, 0.03), 0xffd98c, {parent: hs, p: [0, 4.3, -2], line: 0}); mesh(extrude(poly([[-5.6, 0], [5.6, 0], [0, 3.6]]), 4.8, 0.06), 0xd8574a, {parent: hs, p: [0, 4.95, -4.4]}); mesh(box(2.2, 3.7, 0.1, 0.02), 0x2a1d2e, {parent: hs, p: [0, 1.85, -1.6], line: 0}); mesh(new THREE.PlaneGeometry(2.1, 2.2), 0xff8a3a, {parent: hs, p: [0, 1.6, -1.5], line: 0, mat: flat(0xffa040)}); for (const x of [-1.15, 1.15]) mesh(box(0.2, 3.8, 0.3, 0.04), 0xfffaf0, {parent: hs, p: [x, 1.9, 0.02]}); mesh(box(2.5, 0.24, 0.3, 0.04), 0xfffaf0, {parent: hs, p: [0, 3.8, 0.02]}); for (const x of [-3, 3]) { mesh(box(1.7, 1.7, 0.1, 0.04), 0xfffaf0, {parent: hs, p: [x, 2.6, 0.03]}); mesh(box(1.4, 1.4, 0.06, 0.02), x > 0 ? 0xffb35a : 0x9fe0ff, {parent: hs, p: [x, 2.6, 0.08], line: 3, glow: 0.4}); mesh(box(1.4, 0.09, 0.08, 0.02), 0xfffaf0, {parent: hs, p: [x, 2.6, 0.13], line: 0}); mesh(box(0.09, 1.4, 0.08, 0.02), 0xfffaf0, {parent: hs, p: [x, 2.6, 0.13], line: 0}); } }
  const door = group(hs, {p: [-1.05, 0, 0.02]}); mesh(box(2.1, 3.66, 0.14, 0.05), 0x3f8fb0, {parent: door, p: [1.05, 1.86, 0]}); for (const y of [1.0, 2.7]) mesh(box(1.4, 1.2, 0.05, 0.04), 0x57abcc, {parent: door, p: [1.05, y, 0.08], line: 3}); mesh(ball(0.11, 16, 12), 0xffd23f, {parent: door, p: [1.85, 1.8, 0.14], line: 4});
  tree(out, [-6.5, 0, -5], 1.7); tree(out, [6.8, 0, -4.5], 1.5); cloud(out, [-5, 13, -22], 2.4); cloud(out, [6, 15, -26], 2.8); const oSm = makePuffs(out, 16, 0x8f8a9c), oY = makeYou(out, S), oG = makeGus(out, S), oP = K.phone(out), oC = K.comb(out);

  /* ---------- helpers ---------- */
  // portrait frames are narrow: widen the shots that hold two people
  const ZOOM = {hook: 1.2, nohelp: 1.24, gus: 1.12, water: 1.22, cross: 1.12, fridge: 1.14, fireball: 1.08, bend: 1.14, slosh: 1.16, flour: 1.2, cloud: 1.12, slide: 1.27, off: 1.2, peek: 1.3, back: 1.06, cool: 1.14, spread: 1.24, run: 1.28, call: 1.36, fight: 1.25, air: 1.22, mirror: 1.12, burner: 1.08, stops: 1.12, inside: 1.18}, mv0 = st.move.bind(st); let Z = 1;
  st.move = (a, b, k0, shake, t) => mv0({...a, fov: (a.fov || 36) * Z}, {...b, fov: (b.fov || a.fov || 36) * Z}, k0, shake, t);
  const shots = [], sfx = [], hum = [], shot = (name, start, run) => shots.push({name, at: start, run}), fx = (t, name, gain = 0.6) => sfx.push({t: Math.max(0, +t.toFixed(3)), name, gain});
  const badge = (s, x, y, size, k0, t, o = {}) => { const q = clamp(spring(t, k0, 2.4, 8), 0, 1.25); if (q > 0.01) O.text(s, x, y, size, {...o, scale: q}); };
  const label = (s, k0, t, y, obj, off, size, x = 540) => { const q = clamp(spring(t, k0, 2.3, 9), 0, 1.2); if (q > 0.01) O.callout(s, x, y, obj && st.px(obj, off), q, size); };
  const cross = (k0, t, x = 540, y = 620, r = 120) => O.mark(false, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.25)); const tick = (k0, t, x = 540, y = 620, r = 90) => O.mark(true, x, y, r, clamp(spring(t, k0, 2.4, 8), 0, 1.25));
  const end = (n) => { st.draw(n); st.vignette(); };
  const kick = (t, a, amt = 0.1) => (t < a ? 0 : amt * Math.exp(-6 * (t - a)));

  /* 0. hook */
  const cam0 = {p: [0, 4.0, 15.5], q: [0, 3.3, 0], fov: 33};
  shot('hook', 0, (t) => {
    panic(t + 3); groom(t); burn(t + 2, 1.7 + 0.25 * Math.exp(-3 * t)); st.move(cam0, {p: [0, 3.8, 13.6], q: [0, 3.25, 0], fov: 33}, smooth(prog(t, 0, L(0, 'not'))), 0.06 * Math.exp(-3 * t), t); end(kit);
    O.text('YOUR PAN IS', 540, 270, 104); O.text('ON FIRE', 540, 415, 190, {color: '#ff7a3c', scale: 1 + 0.03 * Math.sin(t * 9)}); badge('now what?', 540, 560, 92, L(0, 'fire') - 0.1, t, {color: YEL, rot: -0.03});
  });
  fx(0.02, 'fireball', 0.8);
  shot('oil', L(0, 'not') - 0.05, (t) => {
    you.visible = gus.visible = lid.visible = cmb.visible = false; steak.visible = true; steak.position.set(0.1, 1.85 + 0.02 * Math.sin(t * 5), 0.75); steak.rotation.y = 0.4 + t * 0.2; steak.scale.setScalar(Math.max(0.001, 1 - prog(t, L(0, 'oil') - 0.2, 0.15))); burn(t + 2, 1.25, {w: 0.52, p: [0, 1.82, 0.2]});
    st.move({p: [1.4, 5.2, 7.2], q: [0, 2.0, 0.4], fov: 32}, {p: [0.6, 5.0, 6.2], q: [0, 1.95, 0.4], fov: 32}, smooth(prog(t, L(0, 'not'), 2.2))); end(kit); const o = L(0, 'oil') - 0.12;
    if (t < o) { label('FOOD', L(0, 'food') - 0.1, t, 1180, steak, [0, 0, 0.2], 84); cross(L(0, 'food') + 0.12, t, 800, 1180, 62); } else label('THE OIL', o, t, 1180, V(-0.35, 1.78, 0.95), null, 110);
  });
  fx(L(0, 'food'), 'wrong', 0.5); fx(L(0, 'oil') - 0.08, 'pop2', 0.7); fx(L(0, 'oil'), 'fireball', 0.4);

  /* 1. one minute earlier */
  const back = (t) => { panic(t, {}); you.rotation.y = -0.55; Y.pose({mouth: 'smile', look: [-0.5, -0.7], turn: -0.2, nod: 0.12, blink: (t % 2.1) < 0.1}); ph.visible = true; ph.position.set(-1.85, 2.15, -0.15); ph.rotation.set(-0.5, 2.7, 0); Y.arms[0].userData.reach(V(-1.95, 2.0, -0.2)); Y.arms[1].userData.reach(V(-1.7, 2.02, -0.15)); };
  const sm = L(1, 'it') - 0.05, wn = L(1, 'warning');
  shot('away', L(1) - 0.05, (t) => {
    back(t); groom(t); smoke.visible = true; smoke.userData.set(t, {p: [0, 1.95, 0.45], rate: 0.3, h: 1.4, r: 0.12, amt: 0.35 + 0.4 * prog(t, L(1), 2)}); st.move({p: [-1.2, 4.0, 13], q: [-0.4, 2.9, 0], fov: 32}, {p: [-0.8, 3.8, 12], q: [-0.4, 2.8, 0], fov: 32}, prog(t, L(1), 2)); end(kit); badge('1 MINUTE EARLIER', 540, 300, 92, L(1), t, {color: YEL});
  });
  fx(L(1) - 0.05, 'rewind2', 0.35);
  shot('smoked', sm, (t) => {
    you.visible = gus.visible = lid.visible = cmb.visible = false; smoke.visible = true; smoke.userData.set(t + 4, {p: [0, 1.85, 0.4], rate: 0.55, h: 2.2, r: 0.2, spread: 0.6}); const w = wn + 0.18; if (t > w) burn(t, 1.9 * outCubic(prog(t, w, 0.22)) * (1 + 0.5 * kick(t, w, 1)), {w: 0.6});
    st.move({p: [1.6, 4.2, 8], q: [0, 2.3, 0.3], fov: 33}, {p: [0.6, 3.8, 6.8], q: [0, 2.45, 0.3], fov: 33}, smooth(prog(t, sm, 2.3)), kick(t, w, 0.09), t); end(kit); badge('SMOKE = WARNING', 540, 330, 100, L(1, 'smoked'), t < w ? t : 0, {color: '#e6e9f2'});
  });
  fx(L(1, 'smoked') - 0.1, 'sizzle', 0.5); fx(wn + 0.2, 'fireball', 0.9);

  /* 2. Gus */
  shot('gus', L(2) - 0.05, (t) => {
    groom(t); you.visible = false; pan.visible = true; burn(t, 1.5); st.move({p: [2.2, 3.6, 8.2], q: [1.1, 2.6, -0.8], fov: 33}, {p: [1.6, 3.5, 7.2], q: [1.15, 2.55, -0.8], fov: 33}, smooth(prog(t, L(2), 3.6))); end(kit);
    if (t < L(2, "he's")) label('GUS', L(2, 'gus') - 0.05, t, 400, G.head, [0, 0.5, 0.1], 110); else label('A POT LID', L(2, 'pot') - 0.1, t, 1220, lid, [-0.2, 0.2, 0.65], 92, 400);
  });
  fx(L(2, 'gus') - 0.05, 'pop2', 0.6); fx(L(2, 'combing') - 0.1, 'comb', 0.9); fx(L(2, 'pot') - 0.05, 'ding2', 0.35);
  shot('nohelp', L(2, 'he') - 0.05, (t) => {
    panic(t, {look: [0.9, 0.1], turn: 0.5}); groom(t); burn(t, 1.75); st.move({p: [0, 4.2, 15], q: [0, 3.0, 0], fov: 32}, {p: [0, 4.0, 14], q: [0, 3.0, 0], fov: 32}, prog(t, L(2, 'he'), 1.4)); end(kit); badge('NO HELP', 540, 340, 150, L(2, 'no') - 0.05, t, {color: RED});
  });
  fx(L(2, 'help'), 'comb', 0.6);

  /* tries counter */
  const TRY = [['WATER', L(3), L(4, 'rewind')], ['OUTSIDE', L(5), L(5, 'rewind')], ['FLOUR', L(6), L(6, 'rewind')]];
  const hud = (t) => { if (t < L(3) - 0.05 || t > L(8) - 0.05) return; TRY.forEach(([n, a, b], i) => { const x = 215 + i * 325, q = clamp(spring(t, a + 0.1, 2.4, 9), 0, 1.15), c = O.c; if (q > 0.01) { const w = O.pill(n, x, 200, 56, {scale: q, bg: t > b ? '#ff8f86' : YEL}); if (t > b) O.mark(false, x + w.w / 2 - 6, 165, 34, clamp(spring(t, b, 2.4, 9), 0, 1.2)); } else { c.save(); c.globalAlpha = 0.4; c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(x - 125, 165, 250, 70, 26); c.fill(); c.restore(); } }); };

  /* 3. water */
  const wb = L(3, 'bad') - 0.05, wh = L(3, 'water', 2) - 0.05;
  shot('water', L(3) - 0.05, (t) => {
    groom(t); you.position.set(-1.78, 0, -0.95); you.rotation.y = 0.35; Y.pose({wide: 1.15, mouth: 'grit', brow: 0.6, tilt: -0.5, look: [0.6, -0.3], bend: 0.08}); const k = ease(t, L(3, 'grab') - 0.05, 0.75), tip = ease(t, L(3, 'water') - 0.05, 0.4), tt = Math.min(t, wb + 0.12);
    glass.visible = true; const gp = [lerp(-1.9, -0.72, k), lerp(1.7, 3.0, k), lerp(0.2, 0.3, k)]; glass.position.set(...gp); glass.rotation.z = -1.75 * tip; glass.scale.setScalar(1.15); glass.userData.w.scale.y = 1 - 0.6 * tip; Y.arms[1].userData.reach(V(gp[0] - 0.12, gp[1] + 0.3, gp[2] - 0.2)); Y.arms[0].userData.swing(-0.4, 0.6);
    pour.forEach((m, i) => { const u = ((tt * 2.1 + i / 16) % 1), a = L(3, 'water') + 0.1; m.visible = tt - u / 2.1 > a; m.position.set(-0.36 + 0.45 * u + (rnd(i) - 0.5) * 0.12, 3.02 - 1.15 * u * u, 0.32 + (rnd(i + 4) - 0.5) * 0.12); });
    burn(tt, 1.45); st.move({p: [-0.6, 4.4, 12], q: [-0.35, 2.95, 0], fov: 31}, {p: [-0.5, 4.0, 9.8], q: [-0.35, 2.8, 0], fov: 31}, smooth(prog(t, L(3), 1.9))); end(kit); cross(wb, t, 540, 480, 130); badge('BAD IDEA', 540, 690, 120, wb + 0.12, t, {color: RED});
  });
  fx(L(3, 'grab'), 'whoosh2', 0.5); fx(L(3, 'water') + 0.05, 'splash', 0.5); fx(wb, 'wrong', 0.6);
  // the cut-open pan
  const bub = {sink: L(3, 'sinks') - 0.15, hit: L(3, 'hit'), boom: L(3, 'explodes') - 0.02};
  shot('cross', wh, (t) => {
    cLid.visible = cSmoke.visible = false; airD.forEach((m) => (m.visible = false)); cut.visible = true; const x = t - bub.boom, b = clamp(x / 0.7);
    heat.forEach((m, i) => m.scale.setScalar(1 + 0.12 * Math.sin(t * 9 + i)));
    wd.forEach((m, i) => { const gx = -0.75 + (i % 5) * 0.38 + (rnd(i) - 0.5) * 0.12, fall = prog(t, wh + 0.02 + i * 0.03, 0.34), y0 = lerp(4.6, 1.12, fall * fall), sk = smooth(prog(t, bub.sink + (i % 3) * 0.07, 0.6)), y = lerp(y0, 0.46 + (i > 4 ? 0.22 : 0), sk); m.visible = x < 0.05; const jit = t > bub.hit ? 0.03 * Math.sin(t * 60 + i) : 0; m.position.set(gx + jit, y + (sk < 0.05 && fall >= 1 ? 0.06 * Math.sin(t * 8 + i) : 0), 0.42); m.scale.set(1.1, sk > 0.9 ? 0.75 : 1, 0.8); });
    steamC.forEach((m, i) => { m.visible = x > 0; const a = rnd(i) * 6.28, q = outCubic(b), R = (0.25 + 0.75 * rnd(i + 7)); m.position.set(Math.cos(a) * R * 1.55 * q, 0.5 + Math.abs(Math.sin(a)) * R * 2.6 * q, 0.5 + 0.25 * rnd(i + 3)); m.scale.setScalar(Math.max(0.01, (0.16 + 0.42 * rnd(i + 9)) * (0.3 + q) * (1 + 0.05 * Math.sin(t * 9 + i)))); });
    oilUp.userData.set(x, {p: [0, 1.2, 0.4], v: 2.1, up: 9, g: 9, r: 0.17, life: 1.6}); cFire.userData.set(t, st.cam, {p: [0, 1.05, -0.3], size: 1.5 + 2.2 * outCubic(clamp(x / 0.5)), w: 1.25 + 0.3 * b});
    st.move({p: [0, 2.4, 17], q: [0, 1.15, 0], fov: 32}, {p: [0, 2.0, 14.8], q: [0, 1.2, 0], fov: 32}, smooth(prog(t, wh, 4)), kick(t, bub.boom, 0.16), t); end(lab);
    if (x < 0) { label('WATER', L(3, 'heavier') - 0.3, t, 1250, wd[1], [0, 0, 0.2], 84, 330); label('OIL', L(3, 'oil') - 0.05, t, 1250, V(1.3, 0.8, 0.2), null, 84, 800); } else badge('STEAM!', 540, 420, 200, bub.boom, t, {color: '#e8faff', rot: -0.04});
  });
  fx(wh + 0.3, 'splash', 0.5); fx(bub.sink + 0.1, 'drop', 0.45); fx(bub.hit, 'sizzle', 0.7); fx(bub.boom, 'bigburst', 0.9); fx(bub.boom, 'thump', 0.8);
  shot('fridge', L(4) - 0.05, (t) => {
    const a = L(4, 'whole') - 0.35, x = clamp((t - a) / 1.15); fr.position.set(0.15, 0, -0.6); fr.rotation.y = -0.12; fr.userData.door.rotation.y = 1.75; cup.position.set(-1.35, 0, 1.5); cup.scale.setScalar(1.25 * clamp(spring(t, L(4), 2.4, 8), 0.01, 1.15)); cup.userData.w.scale.y = 1 - 0.97 * x; cup.userData.w.position.y = 0.33 - 0.26 * x;
    frP.forEach((m, i) => { const k = clamp(x * 1.5 - (i / 34) * 0.5), q = smooth(k); m.visible = k > 0.01; const gx = -0.7 + (i % 4) * 0.47, gy = 0.55 + Math.floor(i / 4) * 0.44; m.position.set(lerp(-1.35, gx + 0.1, q), lerp(0.7, gy, q) + 0.5 * Math.sin(q * Math.PI) + 0.03 * Math.sin(t * 3 + i), lerp(1.5, -0.35 + 0.35 * rnd(i), q)); m.scale.setScalar(0.08 + (0.3 + 0.1 * rnd(i)) * q); });
    st.sunAt(frS, 0, 1, 0); st.move({p: [-2.2, 3.4, 13], q: [0.1, 1.9, 0], fov: 32}, {p: [-1.2, 3.2, 12], q: [0.1, 1.9, 0], fov: 32}, smooth(prog(t, L(4), 3))); end(frS); badge('1 CUP', 200, 1235, 88, L(4, 'cup') - 0.1, t, {color: '#8fdcff'}); badge('1 FRIDGE OF STEAM', 540, 380, 96, L(4, 'fridge') - 0.1, t, {color: '#e8faff'});
  });
  fx(L(4, 'cup'), 'pop2', 0.5); fx(L(4, 'whole') - 0.2, 'hiss', 0.6); fx(L(4, 'fridge') + 0.2, 'poof', 0.5);
  const fb = L(4, 'throws') - 0.05;
  shot('fireball', L(4, 'and') - 0.05, (t) => {
    const x = t - fb, k = outCubic(clamp(x / 0.35)); groom(t, x > 0.5 ? {wide: 1.1, lid: 0, look: [-0.8, 0.5]} : {}); panic(t, x > 0 ? {mouth: 'o', wide: 1.4, look: [0.5, 0.8], bend: -0.15} : {}); Y.soot.forEach((m) => (m.visible = x > 0.3)); glass.visible = x < 0.25; glass.position.set(-0.9, 2.7 + x, 0.2); glass.rotation.z = -1.6;
    burn(t * 1.3, 1.5 + 6.2 * k, {w: 0.6 + 0.45 * k}); boomB.visible = true; boomB.userData.set(x, {p: [0, 2.2, 0.5], v: 2.6, up: 10, g: 10, r: 0.15, life: 1.8}); sootC.visible = x > 0.35; sootC.scale.setScalar(2.2 * clamp((x - 0.35) / 0.5));
    st.move({p: [0, 4.6, 15], q: [0, 3.6, 0], fov: 33}, {p: [0, 3.6, 17.5], q: [0, 5.0, 0], fov: 34}, outCubic(prog(t, fb, 0.6)), kick(t, fb, 0.2), t); end(kit); badge('OIL + FIRE, UP', 540, 1260, 104, L(4, 'straight') - 0.05, t, {color: '#ffb02e'});
  });
  fx(fb, 'bigburst', 1); fx(fb, 'fireball', 0.9); fx(fb + 0.02, 'thump', 0.9);

  /* 5. carry it outside */
  const wk = L(5, 'carry') - 0.05, bd = L(5, 'and') - 0.05, sl = L(5, 'the', 2) - 0.05, fl = L(5, 'now') - 0.05;
  const pace = (t) => 1.5 * Math.max(0, t - wk), xAt = (t) => -4.5 + pace(Math.min(t, fl)) * 1.05;
  const walkBody = (t, o = {}) => { const x = xAt(t); hYou.position.set(x, 0, 0); hYou.rotation.y = Math.PI / 2 - 0.25; const U = hYou.userData, go = t > wk && t < fl; U.pose({mouth: 'grit', wide: 1.2, brow: 0.7, tilt: 0.5, look: [0, -0.3], bend: 0.05, ...o}); U.walk(pace(t) * 4.2, go ? 0.6 : 0); const bob = go ? 0.05 * Math.sin(pace(t) * 8.4) : 0; hp.position.set(x + 1.72, 2.0 + bob, 0.32); hp.rotation.set(0, Math.PI + 0.1, 0.06 * Math.sin(pace(t) * 4.2)); U.arms.forEach((a, i) => a.userData.reach(V(x + 0.72 + i * 0.14, 2.24 + bob, 0.3 - i * 0.06), 0.7)); return x; };
  const carry = (t, o = {}) => {
    const x = walkBody(t, o), m = clamp((t - wk) * 1.6), off = prog(t, fl, 0.25); hF.userData.set(t, st.cam, {p: [hp.position.x, hp.position.y + 0.17, hp.position.z], size: 1.5 + 0.2 * m, w: 0.55, lean: [-1.05 * m * (1 - off), 0]}); hGlow.position.set(x + 1.5, 3, 1.2); hGlow.intensity = 8;
    wind.forEach((w, i) => { const u = (t * 1.5 + i / 7) % 1; w.visible = m > 0.4 && off < 0.2; w.position.set(x + 4 - 7 * u, 1.4 + ((i * 1.7) % 4.2), -1.2 + (i % 3) * 0.3); w.scale.x = 0.4 + Math.sin(u * Math.PI); });
    drips.forEach((d, i) => { const T = sl + 0.15 + i * 0.13, y = t - T; const px = xAt(T) + 1.72 + 0.5; if (y > 0 && y < 0.6) d.userData.set(t, st.cam, {p: [px + 0.4 * y, 2.1 + 0.9 * y - 5.2 * y * y, 0.65], size: 0.35, w: 0.12, embers: 0}); else d.visible = false; });
    const F = outCubic(prog(t, fl - 0.1, 0.5)); pud.visible = F > 0; const fx0 = xAt(fl) + 2.1; pud.position.set(fx0, 0.03, 0.8); pud.scale.set(1.9 * F + 0.01, 0.03, 0.9 * F + 0.01); hFl.forEach((f, i) => f.userData.set(t + i, st.cam, {p: [fx0 - 1.3 + i * 0.65, 0.05, 0.7 + (i % 2) * 0.35], size: F * (1.0 + 0.5 * rnd(i)), w: 0.34, embers: 0})); return x; };
  shot('carry', L(5) - 0.05, (t) => { const x = carry(t); st.sunAt(hall, x, 1, 0); st.move({p: [x + 1, 3.6, 13], q: [x + 0.9, 2.7, 0], fov: 32}, {p: [x + 1, 3.3, 12.4], q: [x + 0.9, 2.7, 0], fov: 32}, prog(t, L(5), 3)); end(hall); badge('WALKING = WIND', 540, 400, 104, L(5, 'wind') - 0.25, t, {color: '#e8faff'}); });
  fx(L(5, 'carry'), 'whoosh2', 0.4); for (let i = 0; i < 6; i++) fx(wk + 0.35 + i * 0.5, 'thump', 0.28); fx(L(5, 'wind') - 0.05, 'whoosh2', 0.6);
  shot('bend', bd, (t) => { const x = carry(t, {wide: 1.45, look: [0.3, -0.5], mouth: 'o'}); st.sunAt(hall, x, 1, 0); st.move({p: [x + 2.6, 3.6, 7.4], q: [x + 1.0, 2.75, 0], fov: 34}, {p: [x + 1.8, 3.5, 6.4], q: [x + 0.95, 2.75, 0], fov: 34}, smooth(prog(t, bd, 2)), 0.012, t); end(hall); label('YOUR HANDS', L(5, 'hands') - 0.35, t, 1190, V(hp.position.x - 0.95, 2.24, 0.45), null, 92, 400); });
  fx(L(5, 'flames'), 'fireball', 0.6);
  shot('slosh', sl, (t) => { const x = carry(t, {wide: 1.4, mouth: 'o', nod: 0.25, look: [0, -0.9]}); st.sunAt(hall, x, 1, 0); st.move({p: [x + 2, 3.8, 11.5], q: [x + 1.3, 1.9, 0], fov: 33}, {p: [x + 2, 3.5, 11.5], q: [x + 1.6, 1.8, 0], fov: 33}, smooth(prog(t, sl, 2)), kick(t, fl, 0.12), t); end(hall); badge('FLOOR: ON FIRE', 540, 400, 112, L(5, 'floor') - 0.05, t, {color: '#ffb02e'}); });
  fx(L(5, 'sloshes') - 0.05, 'slosh', 0.8); fx(fl + 0.05, 'fireball', 0.9);

  /* 6. flour */
  const fa = L(6, 'in') - 0.05, bn = L(6, 'burns', 2) - 0.02;
  const bagPour = (t) => { you.position.set(-1.78, 0, -0.95); you.rotation.y = 0.35; const k = ease(t, L(6) + 0.1, 0.6), tip = ease(t, fa, 0.35); flour.visible = true; const p = [lerp(-2.6, -0.95, k), lerp(1.5, 3.15, k), 0.35]; flour.position.set(...p); flour.rotation.set(0, 0.2, -2.0 * tip); flour.scale.setScalar(0.8); Y.arms[1].userData.reach(V(p[0] + 0.02, p[1] + 0.28, 0.0)); Y.arms[0].userData.reach(V(p[0] - 0.36, p[1] + 0.45, 0.0)); };
  shot('flour', L(6) - 0.05, (t) => {
    groom(t); Y.pose({wide: 1.1, mouth: 'grit', tilt: -0.6, look: [0.6, -0.2]}); bagPour(t); const x = t - fa - 0.2, tt = t; pour.forEach((m, i) => (m.visible = false)); dust.visible = x > 0; dust.userData.set(-t * 1.0 + 60, {p: [-0.05, 1.95, 0.45], rate: 1.1, h: 1.3, r: 0.26, spread: 0.45, amt: clamp(x / 0.4)}); burn(tt, 1.45);
    st.move({p: [-0.5, 4.3, 12], q: [-0.35, 3.0, 0], fov: 31}, {p: [-0.4, 4.0, 10.4], q: [-0.35, 2.9, 0], fov: 31}, smooth(prog(t, L(6), 2.2))); end(kit); badge('FLOUR', 540, 420, 150, L(6, 'flour') - 0.05, t < L(6, 'but') ? t : 0); badge('IT BURNS TOO', 540, 420, 120, L(6, 'burns') - 0.1, t, {color: RED});
  });
  fx(L(6, 'in'), 'poof', 0.6); fx(L(6, 'burns'), 'wrong', 0.5);
  shot('cloud', L(6, 'and') - 0.05, (t) => {
    const x = t - bn, k = outCubic(clamp(x / 0.25)), fade2 = clamp(1 - (x - 1.0) * 1.1, 0.35, 1); groom(t, x > 0.3 ? {wide: 1.15, lid: 0, look: [-0.8, 0.3]} : {}); panic(t, x > 0 ? {wide: 1.45, look: [0.4, 0.3], bend: -0.18} : {}); Y.soot.forEach((m) => (m.visible = x > 0.25));
    dust.visible = x < 0.12; dust.userData.set(t * 0.5 + 9, {p: [0, 1.9, 0.5], rate: 0.45, h: 3.0, r: 0.5, spread: 2.1, grow: 1.1}); burn(t * 1.2, x < 0 ? 1.4 : (1.5 + 3.1 * k) * fade2, {w: x < 0 ? 0.55 : 0.6 + 1.35 * k * fade2}); boomB.visible = x > 0; boomB.userData.set(x, {p: [0, 2.8, 0.6], v: 5, up: 6, g: 5, r: 0.17, life: 1.2});
    st.move({p: [0, 4.4, 14], q: [0, 3.2, 0], fov: 33}, {p: [0, 4.2, 16], q: [0, 3.5, 0], fov: 33}, outCubic(prog(t, bn, 0.5)), kick(t, bn, 0.2), t); end(kit); if (x > 0 && x < 0.12) { O.c.fillStyle = `rgba(255,240,190,${0.75 * (1 - x / 0.12)})`; O.c.fillRect(0, 0, W, H); } badge('ALL AT ONCE', 540, 1180, 120, L(6, 'all') - 0.05, t, {color: '#ffb02e'});
  });
  fx(L(6, 'cloud') - 0.1, 'poof', 0.5); fx(bn, 'bigburst', 1); fx(bn, 'thump', 0.9);

  /* 7. three tries, one thing nobody touched */
  let strip = null; const still = [() => L(4, 'oil') + 0.25, () => fl + 0.55, () => bn + 0.35];
  const buildStrip = () => { strip = still.map((f) => { const c = document.createElement('canvas'); c.width = 1000; c.height = 460; paintShot(f(), true); c.getContext('2d').drawImage(st.out, 0, [560, 760, 700][still.indexOf(f)], 1080, 497, 0, 0, 1000, 460); return c; }); };
  shot('three', L(7) - 0.05, (t) => {
    const c = O.c; const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3b2a68'); g.addColorStop(1, '#6b3f86'); c.fillStyle = g; c.fillRect(0, 0, W, H);
    strip.forEach((im, i) => { const q = clamp(spring(t, L(7) + i * 0.16, 2.2, 9), 0, 1.1); if (q < 0.01) return; c.save(); c.translate(540 + (i % 2 ? 1 : -1) * (1 - q) * 900, 480 + i * 385); c.rotate((i - 1) * 0.02 + 0.006 * Math.sin(t * 4 + i)); const z = 1 + 0.04 * prog(t, L(7), 3); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(-420, -170, 840, 340, 40); c.fill(); c.beginPath(); c.roundRect(-406, -156, 812, 312, 30); c.clip(); c.drawImage(im, -406 * z, -187 * z, 812 * z, 374 * z); c.restore(); O.mark(false, 880, 380 + i * 385, 62, clamp(spring(t, L(7, 'three', 2) + i * 0.16, 2.4, 9), 0, 1.2)); });
  });
  [0, 1, 2].forEach((i) => { fx(L(7) + i * 0.16, 'whoosh2', 0.35); fx(L(7, 'three', 2) + i * 0.16, 'thump', 0.5); });
  shot('burner', L(7, 'and') - 0.05, (t) => {
    groom(t); panic(t, {look: [0.6, -0.6]}); burn(t, 1.6); st.move({p: [0.4, 4.4, 12], q: [0.2, 2.6, 0], fov: 32}, {p: [1.7, 3.3, 5.2], q: [1.2, 1.75, 0.6], fov: 32}, smooth(prog(t, L(7, 'and'), 1.0))); end(kit); label('STILL ON', L(7, 'still') - 0.1, t, 560, ku.knob, [0, 0.16, 0], 120); const q = prog(t, L(7, 'on') - 0.1, 0.1); if (q > 0) { const [x, y] = st.px(ku.led), c = O.c; for (let i = 0; i < 2; i++) { const u = ((t * 1.6 + i / 2) % 1); c.strokeStyle = `rgba(255,70,50,${1 - u})`; c.lineWidth = 12; c.beginPath(); c.arc(x, y, 30 + 120 * u, 0, 7); c.stroke(); } }
  });
  fx(L(7, 'look'), 'whoosh2', 0.5); fx(L(7, 'still'), 'phonekeys', 0.4); fx(L(7, 'on'), 'phonekeys', 0.4);

  /* 8. heat, fuel, air */
  const T8 = [L(8, 'heat'), L(8, 'fuel'), L(8, 'air')], NM = ['HEAT', 'FUEL', 'AIR'];
  shot('tri', L(8) - 0.05, (t) => {
    const ask = L(8, 'so') - 0.05, z = ease(t, ask, 0.9); st.sunAt(tri, 0, 2, 0); ped.forEach((p, i) => { const q = clamp(spring(t, T8[i] - 0.12, 2.3, 8), 0.001, 1.15); p.it.scale.setScalar(q * (i === 2 ? 1 + 0.12 * z * (1 + 0.4 * Math.sin(t * 7)) : 1)); p.it.rotation.y = i === 2 ? 0.1 * Math.sin(t * 2) : 0.35 * Math.sin(t * 1.4 + i); }); triAir.forEach((m, i) => { m.position.x = 0.1 + 0.35 * Math.sin(t * 2.2 + i * 2); });
    st.move({p: [0, 4.4, 17], q: [0, 2.35, 0], fov: 32}, {p: [0, 5.2, 14.5], q: [0, 2.1, -0.4], fov: 32}, z); end(tri);
    const pt = [V(-1.75, 2.75, 0.3), V(1.75, 2.75, 0.3), V(0, 5.6, -1.6)]; NM.forEach((n, i) => { const [x, y] = st.px(pt[i]); badge(n, x, i === 2 ? y - 40 : y - 30, 96, T8[i] - 0.05, t, {color: ['#ff9a7a', YEL, '#c9f3ff'][i]}); });
    [[0, L(8, 'hot')], [1, L(8, 'burning')]].forEach(([i, a]) => { const [x, y] = st.px(ped[i].it, [0, 0.8, 0.6]); O.mark(false, x, y, 92, clamp(spring(t, a - 0.1, 2.4, 8), 0, 1.2)); }); badge('?', 800, 520, 230, L(8, 'what') - 0.05, t, {rot: 0.1 * Math.sin(t * 5), color: '#fff'});
  });
  T8.forEach((a) => fx(a - 0.1, 'pop2', 0.6)); fx(L(8, 'hot') - 0.1, 'wrong', 0.5); fx(L(8, 'burning') - 0.1, 'wrong', 0.5); fx(L(8, 'so'), 'whoosh2', 0.4);

  /* 9-10. the lid */
  shot('stops', L(9) - 0.05, (t) => {
    const a = L(9, 'stops') - 0.05, b = ease(t, a + 0.35, 0.25); you.visible = false; groom(Math.min(t, a) , t > a ? {wide: 1.0 + 0.25 * b, lid: lerp(0.45, 0.02, b), look: [lerp(-0.7, -0.1, b), lerp(-0.35, -0.75, b)], turn: lerp(-0.28, 0.02, b), nod: 0, brow: b, tilt: 0.25 * b} : {}); burn(t, 1.4); st.move({p: [1.5, 3.4, 6.8], q: [1.25, 2.6, -0.8], fov: 32}, {p: [1.4, 3.2, 5.0], q: [1.32, 2.7, -0.8], fov: 32}, smooth(prog(t, L(9), 1.4))); end(kit);
  });
  fx(L(9), 'comb', 0.6);
  const l1 = L(10, "don't") - 0.05, l2 = L(10, 'slide') - 0.05, l3 = L(10, 'then') - 0.05;
  shot('thelid', L(10) - 0.05, (t) => {
    const c = O.c; [you, gus, cmb, pan].forEach((x) => (x.visible = false)); const q = clamp(spring(t, L(10) - 0.02, 2, 7), 0, 1.15); holdLid([0, 3.2, 1.2], [1.1, 0.35 * Math.sin(t * 2.6), 0]); lid.scale.setScalar(PS * 1.7 * q + 0.001); st.look([0, 3.6, 10], [0, 3.1, 0], 32); end(kit);
    c.save(); c.globalCompositeOperation = 'multiply'; c.fillStyle = 'rgba(70,50,130,.55)'; c.fillRect(0, 0, W, H); c.restore(); c.save(); c.translate(540, 900); c.rotate(t * 0.5); c.fillStyle = 'rgba(255,214,63,.5)'; for (let i = 0; i < 12; i++) { c.rotate(Math.PI / 6); c.beginPath(); c.moveTo(0, 0); c.lineTo(-90, -1300); c.lineTo(90, -1300); c.fill(); } c.restore(); lidOnly(); badge('THE LID', 540, 400, 190, L(10, 'lid') - 0.1, t < L(10, 'metal') - 0.1 ? t : 0, {color: YEL}); badge('METAL LID', 540, 400, 170, L(10, 'metal') - 0.1, t >= L(10, 'metal') - 0.1 ? t : 0, {color: YEL});
  });
  // draws the lid again, alone, over the painted rays
  const lidOnly = () => { const bg = kit.background, vis = kit.children.map((x) => x.visible); kit.children.forEach((x) => { x.visible = x === lid || x.isLight || !!x.isObject3D && x.type.includes('Light'); }); kit.background = null; const a = st.r.getClearAlpha(); st.r.setClearAlpha(0); st.r.render(kit, st.cam); O.c.drawImage(st.r.domElement, 0, 0); st.r.setClearAlpha(a); kit.background = bg; kit.children.forEach((x, i) => (x.visible = vis[i])); };
  fx(L(10, 'lid') - 0.08, 'ding2', 0.8); fx(L(10), 'whoosh2', 0.5);
  shot('drop', l1, (t) => {
    const h = L(10, 'drop'), x = t - h - 0.12; you.visible = gus.visible = cmb.visible = false; holdLid([0, 2.0 + 3.2 * (1 - inCubic(clamp((t - l1 + 0.1) / (h + 0.12 - l1 + 0.1)))), 0.45], [0, 0, 0]); burn(t, x < 0 ? 1.4 : 0.25, {w: 0.55}); squirt.visible = true; squirt.userData.set(x, {p: [0, 2.0, 0.5], v: 4.5, up: 3.4, g: 8, r: 0.075, life: 0.8}); st.move({p: [0.6, 3.8, 9], q: [0, 2.5, 0.3], fov: 32}, {p: [0.4, 3.6, 8.4], q: [0, 2.4, 0.3], fov: 32}, prog(t, l1, 1), kick(t, h + 0.12, 0.1), t); end(kit); cross(h + 0.2, t, 540, 460, 115);
  });
  fx(L(10, 'drop') + 0.12, 'lidclose', 0.9); fx(L(10, 'drop') + 0.14, 'fireball', 0.6); fx(L(10, 'drop') + 0.25, 'wrong', 0.5);
  const LX = (t, a, d) => lerp(-2.7, 0, smooth(clamp((t - a) / d)));
  const slideOn = (t, a, d, base = 1.5) => { const x = LX(t, a, d), cov = clamp((x + 1.75) / 1.75); holdLid([x, 1.98 + 0.12 * clamp(-x), 0.45], [0, 0, 0.12 * clamp(-x)]); const s = base * (1 - cov) ** 0.8; if (s > 0.05) burn(t, s, {w: 0.5 * (1 - cov) + 0.08, p: [0.62 * cov, 1.86, 0.45]}); mit.visible = true; you.position.set(-1.6, 0, -0.95); you.rotation.y = 0.3; Y.arms[1].userData.reach(V(x - 0.12, 2.56 + 0.12 * clamp(-x), 0.42), 0.95); Y.arms[1].userData.palm.visible = false; return cov; };
  shot('slide', l2, (t) => {
    gus.position.set(GX, 0, -1.0); G.pose({lid: 0.1, look: [-0.7, -0.4], turn: -0.3, brow: 0.5}); cmb.visible = false; Y.pose({mouth: 'flat', wide: 1.1, tilt: -0.3, look: [0.5, -0.6], nod: 0.12, bend: 0.06}); slideOn(t, l2 + 0.05, L(10, 'side') + 0.25 - l2);
    st.move({p: [-1.4, 4.0, 11], q: [-0.35, 2.6, 0.2], fov: 32}, {p: [-0.5, 3.6, 9.4], q: [-0.15, 2.45, 0.2], fov: 32}, smooth(prog(t, l2, 1.8))); end(kit); badge('FROM THE SIDE', 540, 400, 116, L(10, 'from') - 0.05, t, {color: GRN}); tick(L(10, 'side') + 0.3, t, 540, 590, 84);
  });
  fx(l2 + 0.1, 'scrape', 0.8); fx(L(10, 'side') + 0.22, 'lidclose', 0.8); fx(L(10, 'side') + 0.32, 'ding2', 0.5);
  const offT = L(10, 'off') + 0.05;
  shot('off', l3, (t) => {
    holdLid([0, 1.98, 0.45], [0, 0, 0]); cmb.visible = false; gus.position.set(GX, 0, -1.0); G.pose({lid: 0.2, look: [-0.5, -0.8], nod: 0.2, turn: -0.1}); you.visible = false; const q = smooth(prog(t, offT - 0.25, 0.3)); G.arms[0].userData.reach(V(1.44, 1.86, 0.78), 0.9); ku.burner(q < 0.6); ku.knob.rotation.y = -1.35 * (1 - q);
    st.move({p: [2.6, 3.7, 6.4], q: [1.0, 2.0, 0.3], fov: 32}, {p: [2.1, 3.4, 5.4], q: [1.1, 1.9, 0.4], fov: 32}, smooth(prog(t, l3, 1.4))); end(kit); badge('BURNER OFF', 540, 290, 130, L(10, 'off') - 0.05, t, {color: GRN});
  });
  fx(offT, 'knob', 0.9); fx(offT + 0.1, 'ding2', 0.4);

  /* 11. inside the tiny room */
  const outT = L(11, 'out') - 0.05;
  shot('inside', L(11) - 0.05, (t) => {
    cut.visible = cLid.visible = true; oilUp.visible = false; cLid.position.set(0, 1.5, 0.02); wd.concat(steamC).forEach((m) => (m.visible = false)); heat.forEach((m) => { m.scale.setScalar(1); }); const e = L(11, 'eats') - 0.1, k = prog(t, e, outT - e), sz = 0.95 * (1 - k) ** 0.7;
    cFire.userData.set(t, st.cam, {p: [0, 1.22, -0.1], size: t < outT ? Math.max(0.12, sz) : 0, w: 1.3 * (1 - 0.75 * k), embers: 0}); airD.forEach((m, i) => { const go = i / 22 * 0.92, live = k < go + 0.04; m.visible = live && t < outT; const a = rnd(i) * 6.28, x = (rnd(i + 4) - 0.5) * 3.2, y = 1.35 + rnd(i + 8) * 0.42; const pull = clamp((k - go + 0.1) / 0.12); m.position.set(lerp(x + 0.12 * Math.sin(t * 2 + a), 0, pull), lerp(y + 0.05 * Math.cos(t * 2.4 + a), 1.3, pull), 0.35); });
    cSmoke.visible = t > outT; cSmoke.userData.set(t, {p: [0, 1.1, 0.2], rate: 0.8, h: 0.75, r: 0.2, spread: 1.6}); heat.forEach((m) => m.material.color.set(0x7a3a48)); st.move({p: [0, 2.6, 15.5], q: [0, 1.1, 0], fov: 32}, {p: [0, 2.1, 12.6], q: [0, 1.1, 0], fov: 32}, smooth(prog(t, L(11), 4))); end(lab); heat.forEach((m) => m.material.color.set(0xff4326));
    // air gauge
    const c = O.c, q = clamp(spring(t, L(11, 'fire'), 2.2, 9), 0, 1.1); if (q > 0.01) { c.save(); c.translate(540, 470); c.scale(q, q); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(-330, -52, 660, 104, 40); c.fill(); c.fillStyle = '#463f70'; c.beginPath(); c.roundRect(-314, -36, 628, 72, 28); c.fill(); const w = 628 * (1 - k); if (w > 30) { c.fillStyle = k > 0.65 ? '#ff6b6b' : '#7fe0ff'; c.beginPath(); c.roundRect(-314, -36, w, 72, 28); c.fill(); } c.restore(); O.text('AIR', 540, 345, 110, {scale: q, color: '#c9f3ff'}); } badge('OUT.', 540, 1190, 200, outT, t, {color: GRN});
  });
  fx(outT, 'hiss', 0.7); fx(outT + 0.05, 'ding2', 0.6); fx(L(11, 'locked'), 'lidclose', 0.5);

  /* 12. don't peek */
  const no = L(12, 'no') - 0.02, bk = L(12, 'back') - 0.25;
  shot('peek', L(12) - 0.05, (t) => {
    const u = ease(t, L(12, 'peek') - 0.25, 0.4); ku.burner(false); gus.position.set(GX, 0, -1.0); G.pose({lid: t > no ? 0 : 0.3, wide: t > no ? 1.25 : 1, look: [-0.8, -0.2], turn: -0.35, brow: t > no ? 1 : 0}); cmb.visible = false; you.position.set(-1.6, 0, -0.95); you.rotation.y = 0.3; Y.pose({mouth: t > no ? 'o' : 'smile', wide: t > no ? 1.35 : 1, look: [0.6, -0.7], nod: 0.18, bend: 0.12}); mit.visible = true; holdLid([-0.12 * u, 1.98 + 0.5 * u, 0.45], [0, 0, 0.5 * u]); Y.arms[1].userData.reach(V(-0.12 - 0.3 * u, 2.56 + 0.42 * u, 0.42), 0.95); Y.arms[1].userData.palm.visible = false;
    st.move({p: [0.8, 3.8, 9.8], q: [-0.15, 2.65, 0], fov: 32}, {p: [0.4, 3.5, 9.2], q: [-0.15, 2.55, 0], fov: 32}, smooth(prog(t, L(12), 1.4)), kick(t, no, 0.05), t); end(kit); badge('NO!', 540, 420, 230, no, t, {color: RED});
  });
  fx(L(12, 'peek') - 0.1, 'scrape', 0.4); fx(no, 'wrong', 0.8);
  shot('back', L(12, 'the') - 0.05, (t) => {
    ku.burner(false); you.visible = gus.visible = cmb.visible = false; const x = t - bk, u = 1 + 0.25 * ease(t, L(12, 'let') - 0.05, 0.4); holdLid([-0.25 * u, 1.98 + 0.55 * u, 0.45], [0, 0, 0.55 * u]); mit2.visible = true; lid.updateMatrixWorld(true); mit2.position.copy(lid.localToWorld(V(0, 0.62, 0))); mit2.rotation.set(0, 0, 0.5 * u); smoke.visible = x < 0; smoke.userData.set(t, {p: [0.1, 1.9, 0.5], rate: 0.7, h: 1.6, r: 0.18, spread: 0.6, amt: 0.6}); if (x > 0) burn(t, 1.9 * outCubic(clamp(x / 0.2)), {w: 0.6, p: [0.1, 1.84, 0.55]});
    airD.forEach((m) => (m.visible = false)); const pull = prog(t, L(12, 'let'), bk - L(12, 'let')); st.move({p: [2.2, 3.0, 7.6], q: [0.1, 2.3, 0.4], fov: 32}, {p: [1.6, 2.9, 6.8], q: [0.1, 2.4, 0.4], fov: 32}, smooth(prog(t, L(12, 'the'), 4)), kick(t, bk, 0.12), t); end(kit);
    if (pull > 0 && x < 0) for (let i = 0; i < 9; i++) { const k = (pull * 1.6 + i / 9) % 1, X = lerp(1050, 640, k), Yy = lerp(420 + ((i * 197) % 640), 900, k); O.c.fillStyle = '#1b1830'; O.c.beginPath(); O.c.arc(X, Yy, 21, 0, 7); O.c.fill(); O.c.fillStyle = '#9fe6ff'; O.c.beginPath(); O.c.arc(X, Yy, 14, 0, 7); O.c.fill(); } label('STILL THAT HOT', L(12, 'hot') - 0.1, t < L(12, 'let') ? t : 0, 1190, V(0.3, 1.78, 0.95), null, 92); badge('AIR', 880, 440, 110, L(12, 'air') - 0.1, t, {color: '#c9f3ff'}); badge("IT'S BACK", 460, 420, 0, 0, 0);
  });
  fx(L(12, 'let'), 'whoosh2', 0.6); fx(bk, 'fireball', 1); fx(bk, 'thump', 0.7);

  /* 13. leave it alone */
  const tC = L(13);
  shot('cool', tC - 0.05, (t) => {
    ku.burner(false); const a = L(13, 'until') - 0.1, d = Math.max(1.2, L(14) - a), k = smooth(prog(t, a, d * 0.85)); const cov = slideOn(t, tC - 0.35, 0.75, 1.4); if (cov > 0.98) fire.visible = false; mit.visible = t < a; const c1 = new THREE.Color(0x8fdcff), c2 = new THREE.Color(0xff9a5a), c3 = new THREE.Color(0x26305e); ku.sky.material.color.copy(k < 0.5 ? c1.lerp(c2, k * 2) : c2.lerp(c3, k * 2 - 1)); ku.sun.position.set(0.55 - 0.9 * k, 0.75 - 2.4 * Math.sin(Math.min(1, k * 1.6) * Math.PI / 2) + (k > 0.7 ? 3 * (k - 0.6) * 2 : 0), 0.05); ku.sun.visible = Math.abs(ku.sun.position.y) < 1.15; ku.sun.material.color.set(k > 0.7 ? 0xf4f6ff : 0xfff0a0); kit.userData.sun.intensity = lerp(2.1, 1.0, k); kit.children[0].intensity = lerp(1.55, 0.95, k);
    gus.position.set(GX, 0, -1.0); G.pose({blink: k > 0.35, lid: 0.6, roll: -0.25 * k, tilt2: 0, tilt: 0.1, nod: 0.12 + 0.05 * Math.sin(t * 3) * k}); cmb.visible = false; Y.pose({mouth: 'flat', look: [0.6, -0.5], blink: k > 0.55, roll: 0.25 * clamp((k - 0.3) * 2), nod: 0.1}); if (t < a) { Y.arms[1].userData.reach(V(LX(t, tC - 0.35, 0.75) - 0.12, 2.56, 0.42), 0.95); Y.arms[1].userData.palm.visible = false; } you.position.set(-1.4, 0, -0.95);
    st.move({p: [0, 4.2, 13.5], q: [0, 3.2, 0], fov: 33}, {p: [0, 4.0, 12.3], q: [0, 3.2, 0], fov: 33}, prog(t, tC, 3)); end(kit); badge('LEAVE IT COVERED', 540, 330, 106, L(13, 'covered') - 0.2, t, {color: GRN}); if (k > 0.4) for (let i = 0; i < 3; i++) { const [x, y] = st.px(G.head, [0.2, 0.55, 0]), u = ((t * 0.7 + i / 3) % 1); O.text('z', x + 30 + u * 70, y - u * 150, 50 + u * 40, {alpha: Math.sin(u * Math.PI)}); }
  });
  fx(tC - 0.1, 'scrape', 0.6); fx(tC + 0.38, 'lidclose', 0.8); fx(L(13, 'cool') - 0.1, 'ding2', 0.4);

  /* 14. get out */
  const g1 = L(14, 'forget') - 0.05, g2 = L(14, 'everybody') - 0.05, g3 = L(14, 'close') - 0.05, g4 = L(14, 'call') - 0.05;
  shot('spread', L(14) - 0.05, (t) => {
    panic(t, {look: [0.4, 0.4]}); lid.visible = cmb.visible = false; gus.position.set(GX, 0, -1.0); G.pose({wide: 1.3, lid: 0, look: [-0.8, 0.2], turn: -0.3, brow: 1, tilt: 0.5}); G.arms[0].userData.swing(-0.3, 1.9); G.arms[1].userData.swing(-0.3, 1.9); burn(t, 2 + 1.6 * prog(t, L(14), 2), {w: 0.6 + 0.35 * prog(t, L(14, 'or'), 1)}); st.move({p: [0, 4.4, 14], q: [0, 3.2, 0], fov: 33}, {p: [0, 4.2, 12.6], q: [0, 3.3, 0], fov: 33}, prog(t, L(14), 2), 0.02, t); end(kit); badge('NO LID?', 540, 280, 120, L(14, 'lid') - 0.2, t < L(14, 'or') ? t : 0, {color: YEL}); badge('SPREADING?', 540, 280, 130, L(14, 'spreading') - 0.15, t < L(14, 'or', 2) ? t : 0, {color: RED}); badge('NOT SURE?', 540, 280, 130, L(14, 'not') - 0.15, t < g1 && t >= L(14, 'or', 2) ? t : 0, {color: YEL}); badge('FORGET THE PAN', 540, 280, 104, g1, t, {color: '#fff'});
  });
  fx(L(14, 'spreading') - 0.05, 'fireball', 0.7); fx(g1 + 0.05, 'thump', 0.6);
  const yard = (t) => { const r = (a, d) => prog(t, a, d); st.sunAt(out, 0, 1, 0); oSm.userData.set(t, {p: [3, 3.6, -2.7], rate: 0.45, h: 5, r: 0.55, spread: 0.6, drift: [1.5, 0]}); const shut = smooth(r(L(14, 'close'), 0.45)); door.rotation.y = -1.9 * (1 - shut);
    const run = (o, a, x0, x1, z1) => { const k = clamp((t - a) / 1.15); o.position.set(lerp(x0 * 0.4, x1, k), 0, lerp(-4.6, z1, k)); o.userData.pose({wide: 1.2, lid: 0, mouth: 'o', brow: 0.8, tilt: 0.5}); o.rotation.y = k < 1 ? 0.25 * Math.sign(x1) : -0.25 * Math.sign(x1); o.userData.walk(t * 13, k < 1 ? 0.8 : 0); o.userData.arms.forEach((m, i) => m.userData.swing(k < 1 ? Math.sin(t * 13 + i * Math.PI) * 1.1 : 0, 0.3)); }; run(oG, g2 - 0.35, 0.3, 1.45, 1.4); run(oY, g2 - 0.05, -0.3, -1.35, 1.9); oP.visible = oC.visible = false; if (t > g3 - 0.6) { /* safe: keep together */ } };
  shot('run', g2, (t) => { yard(t); st.move({p: [0, 4.6, 15], q: [0, 3.0, -2], fov: 34}, {p: [0, 4.2, 14], q: [0, 2.9, -2], fov: 34}, prog(t, g2, 2.4)); end(out); badge('EVERYBODY OUT', 540, 280, 120, g2, t < g3 ? t : 0, {color: YEL}); badge('CLOSE THE DOOR', 540, 280, 116, g3 + 0.02, t, {color: YEL}); });
  fx(g2, 'whoosh2', 0.5); fx(L(14, 'close') + 0.42, 'doorshut', 0.9); fx(L(14, 'close') + 0.44, 'thump', 0.5);
  shot('call', g4, (t) => { yard(t); oY.rotation.y = 0.2; oY.userData.pose({mouth: 'o', look: [-0.3, 0], brow: 0.5, tilt: 0.4, wide: 1.1, turn: -0.15}); oY.userData.arms[0].userData.reach(V(-2.15, 2.62, 2.75), 0.8); oP.visible = true; oP.scale.setScalar(2.1); oP.position.set(-2.1, 3.05, 2.85); oP.rotation.set(0, 0.25, 0.06 * Math.sin(t * 22)); oG.userData.pose({lid: 0.1, look: [-0.7, 0], turn: -0.2}); st.move({p: [0.2, 4.0, 13], q: [-0.4, 2.8, 0], fov: 32}, {p: [-0.3, 3.7, 12.2], q: [-0.5, 2.75, 0], fov: 32}, smooth(prog(t, g4, 2))); end(out); badge('9 1 1', 540, 290, 190, L(14, 'nine') - 0.05, t, {color: RED}); badge('FROM OUTSIDE', 540, 440, 88, L(14, 'outside') - 0.15, t); });
  ['nine', 'one'].forEach((w) => fx(L(14, w), 'phonekeys', 0.35)); fx(L(14, 'one', 2), 'phonekeys', 0.35); fx(L(14, 'from') - 0.3, 'siren', 0.35);

  /* 15. close */
  const q1 = L(15, 'you', 2) - 0.05, q2 = L(15, 'and') - 0.05;
  const calm = (t) => { ku.burner(false); holdLid([0, 1.98, 0.45], [0, 0, 0]); };
  shot('fight', L(15) - 0.05, (t) => { calm(t); you.position.set(-1.45, 0, -0.95); you.rotation.y = 0.2; lid.visible = false; burn(t, 1.7); const j = Math.sin(t * 15); Y.pose({mouth: 'grit', tilt: -1, wide: 1.05, look: [0.6, -0.2], bend: 0.06}); Y.arms[0].userData.reach(V(-1.35 + 0.25 * Math.max(0, j), 2.35, 0.1)); Y.arms[1].userData.reach(V(-0.95 + 0.25 * Math.max(0, -j), 2.4, 0.1)); gus.position.set(GX, 0, -1.0); G.pose({lid: 0.6, look: [-0.8, 0]}); cmb.visible = false; st.move({p: [-0.4, 4.0, 12.5], q: [-0.2, 3.0, 0], fov: 32}, {p: [-0.3, 3.8, 11.5], q: [-0.2, 3.0, 0], fov: 32}, prog(t, L(15), 1.8)); end(kit); cross(L(15, 'fight') - 0.05, t, 540, 440, 120); });
  fx(L(15, 'fight'), 'wrong', 0.45);
  shot('air', q1, (t) => { calm(t); you.position.set(-1.6, 0, -0.95); you.rotation.y = 0.2; const h = ease(t, q1, 0.5); slideOn(t, q1 - 0.25, 0.7, 1.4); Y.pose({mouth: 'smile', look: [0.5, -0.4], roll: 0.06 * Math.sin(t * 5)}); Y.arms[1].userData.reach(V(LX(t, q1 - 0.25, 0.7) - 0.12, 2.56, 0.42), 0.95); Y.arms[1].userData.palm.visible = false; void h; gus.position.set(GX, 0, -1.0); G.pose({lid: 0.4, look: [-0.7, -0.6], turn: -0.2}); cmb.visible = false; st.move({p: [0, 3.8, 12], q: [0, 2.8, 0], fov: 32}, {p: [0, 3.5, 10.4], q: [0, 2.7, 0], fov: 32}, smooth(prog(t, q1, 1.6))); end(kit); badge('TAKE AWAY', 540, 300, 116, q1 + 0.1, t); badge('ITS AIR', 540, 450, 170, L(15, 'air') - 0.1, t, {color: '#c9f3ff'}); });
  fx(q1, 'scrape', 0.6); fx(q1 + 0.42, 'lidclose', 0.8); fx(L(15, 'air'), 'ding2', 0.5);
  shot('mirror', q2, (t) => {
    ku.burner(false); const m = L(15, 'he') - 0.15, b = ease(t, m, 0.45); you.position.set(-1.45, 0, -1); you.rotation.y = 0.35; Y.pose({mouth: 'smile', look: [0.8, 0], turn: 0.2, blink: (t % 1.9) < 0.1}); if (t > m) groom(t, {tilt: -0.2, lid: 0.35}); else { gus.position.set(GX, 0, -1.0); G.pose({lid: 0.5, look: [-0.7, -0.5], turn: -0.3, tilt: -0.7}); cmb.visible = false; } const p = [lerp(0, GL[0], b), 1.98 + 0.5 * Math.sin(b * Math.PI), lerp(0.45, GL[2], b)]; holdLid(p, GR.map((q) => q * b)); if (b > 0) G.arms[0].userData.reach(V(p[0] - 0.15, p[1] - 0.1, p[2] - 0.35), 0.8);
    st.move({p: [0.6, 3.8, 12], q: [0.3, 2.95, 0], fov: 32}, {p: [1.3, 3.5, 7.8], q: [1.1, 2.65, -0.5], fov: 32}, smooth(prog(t, q2, 2.2))); end(kit); badge('NEXT DAY', 540, 330, 120, q2 + 0.05, t < L(15, 'mirror') + 0.2 ? t : 0, {color: YEL}); if (t > L(15, 'mirror')) { const [x, y] = st.px(lid, [-0.45, 0.25, -0.35]), k = Math.sin(clamp((t - L(15, 'mirror')) / 0.7) * Math.PI); star(x, y, 120 * k); }
  });
  const star = (x, y, r) => { if (r < 2) return; const c = O.c; c.save(); c.translate(x, y); c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * 6.283, q = i % 2 ? r * 0.18 : r; c.lineTo(Math.cos(a) * q, Math.sin(a) * q); } c.fill(); c.restore(); };
  fx(L(15, 'he'), 'whoosh2', 0.5); fx(L(15, 'mirror'), 'ding2', 0.6); fx(L(15, 'back'), 'comb', 0.8);

  /* ---------- rewinds ---------- */
  const RW = [[L(4, 'rewind') - 0.08, L(5) - 0.05, L(3) + 0.05], [L(5, 'rewind') - 0.08, L(6) - 0.05, L(5) + 0.05], [L(6, 'rewind') - 0.08, L(7) - 0.05, L(6) + 0.05]];
  RW.forEach(([a]) => fx(a, 'rewind2', 0.85));
  const vhs = (t, a) => { const c = O.c; c.save(); c.fillStyle = 'rgba(30,60,160,.22)'; c.fillRect(0, 0, W, H); for (let i = 0; i < 7; i++) { const y = ((rnd(Math.floor(t * 30) + i * 13) * H) | 0), h = 12 + rnd(i + Math.floor(t * 30)) * 46; c.drawImage(st.out, 0, y, W, h, 40 * (rnd(i * 3 + Math.floor(t * 30)) - 0.5) * 3, y, W, h); c.fillStyle = 'rgba(255,255,255,.16)'; c.fillRect(0, y, W, 5); } c.restore(); const q = clamp(spring(t, a, 2.6, 9), 0, 1.15); c.save(); c.translate(540, 900); c.scale(q, q); c.fillStyle = '#1b1830'; for (const [e, col] of [[16, '#1b1830'], [0, '#fff']]) for (const x of [-40, 110]) { c.fillStyle = c.strokeStyle = col; c.lineJoin = 'round'; c.lineWidth = e * 2; c.beginPath(); c.moveTo(x + 20, -90); c.lineTo(x - 120, 0); c.lineTo(x + 20, 90); c.closePath(); c.fill(); if (e) c.stroke(); } c.restore(); };
  hum.push({name: 'fire', a: 0, b: L(1) - 0.05, gain: 1.4}, {name: 'fire', a: wn + 0.2, b: L(8) - 0.05, gain: 1.3}, {name: 'fire', a: L(9) - 0.05, b: L(10, 'side') + 0.2, gain: 1.0}, {name: 'fire', a: L(11), b: outT, gain: 0.8}, {name: 'fire', a: bk, b: tC + 0.35, gain: 1.4}, {name: 'fire', a: L(14), b: g2, gain: 1.8}, {name: 'fire', a: L(15), b: q1 + 0.4, gain: 1.2});

  shots.sort((a, b) => a.at - b.at);
  const paintShot = (t) => { let i = shots.length - 1; while (i > 0 && shots[i].at > t) i--; reset(t); lid.scale.setScalar(PS); Z = ZOOM[shots[i].name] || 1; shots[i].run(t); };
  const frame = (t) => { if (!strip) buildStrip(); const r = RW.find(([a, b]) => t >= a && t < b); if (r) { const [a, b, to] = r; paintShot(lerp(a - 0.02, to, prog(t, a, b - a))); vhs(t, a); } else paintShot(t); hud(t); O.captions(words, chunks, t, 1440); };
  return {duration, shots, sfx, hum, frame};
};
