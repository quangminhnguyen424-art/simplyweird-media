// "If you build a drone, don't forget the spin": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, lathe, flat, toon, spinArrow, arrow, chunkWords} from '../../lib/core.js';
import {workshop, living, suburb, blocks, landingPad, pin, steeringWheel, tailFin, mouse, lettuceLeaf, feather, tree} from '../../lib/props.js';
import {makeDrone, CW, CCW} from './drone.js';

export const build = (st, words) => {
  const O = st.o, chunks = chunkWords(words);
  /* word lookup: at('fans') = start of the word; at('tray', 2) = 2nd time it is said; end() = its end */
  const norm = (s) => s.toLowerCase().replace(/[^a-z'-]/g, '');
  const find = (w, n = 1) => { const m = words.filter((x) => norm(x.w) === w); if (!m[n - 1]) throw new Error(`word not found: ${w} #${n}`); return m[n - 1]; };
  const at = (w, n) => find(w, n).s, end = (w, n) => find(w, n).e;

  /* ---------- sets ---------- */
  const shop = st.scene('#4d8f9e', '#4d8f9e'); workshop(shop);
  const room = st.scene('#f3d9a6', '#f3d9a6', {area: 8}); const roomG = living(room);
  const park = st.scene('#3fa4ee', '#dff5ff', {horizon: 0.55, area: 12}); suburb(park);
  const town = st.scene('#3fa4ee', '#e3f6ff', {horizon: 0.42, area: 26, dir: [12, 24, 10]}); blocks(town);
  const dusk = st.scene('#5b4bb5', '#ffb37a', {horizon: 0.55, area: 12, sun: 0xffb27a, hemi: 1.3, ground: 0xc78ab0, dir: [-7, 7, 6]}); suburb(dusk);
  const d = makeDrone(shop); d.root.rotation.order = 'YXZ'; d.body.rotation.order = 'YXZ';
  const put = (scene, x, y, z) => { if (d.root.parent !== scene) scene.add(d.root); d.root.position.set(x, y, z); st.sunAt(scene, x, Math.min(y, 3), z); };

  /* ---------- extras ---------- */
  // spin arrows riding on each fan + big body arrow
  const fanArrows = d.mounts.map((m, i) => ({cw: spinArrow(m, 0.5, 0xff7a1f, -1, {p: [0, 0.75, 0], t: 0.075}), ccw: spinArrow(m, 0.5, 0x18c9b3, 1, {p: [0, 0.75, 0], t: 0.075}), i}));
  const bodyArrow = spinArrow(d.root, 2.6, 0xff4b4b, 1, {t: 0.13, arc: Math.PI * 0.95, p: [0, -0.75, 0]}), aimArrow = () => bodyArrow.userData.turn(-0.75 - d.root.rotation.y);
  const arrows = (k, teal, kT = k) => fanArrows.forEach(({cw, ccw, i}) => { const isT = teal && i % 2 === 1; cw.visible = !isT && k > 0.02; ccw.visible = isT && kT > 0.02; cw.scale.setScalar(Math.max(k, 0.01)); ccw.scale.setScalar(Math.max(kT, 0.01)); });
  const arrowTurn = (t) => fanArrows.forEach(({cw, ccw}) => { cw.userData.turn(-t * 3.2); ccw.userData.turn(t * 3.2); });
  // salad bowl
  const bowl = group(shop); mesh(lathe([[0, 0.1], [1.6, 0.12], [2.75, 1.0], [3.0, 2.0], [3.08, 2.0], [2.85, 0.95], [1.7, 0], [0, 0]], 64), 0xbdf3ff, {parent: bowl, mat: new THREE.MeshToonMaterial({color: 0xcdf6ff, transparent: true, opacity: 0.38, side: THREE.DoubleSide, depthWrite: false}), line: 0, shadow: false});
  mesh(new THREE.TorusGeometry(3.04, 0.09, 10, 64), 0xffffff, {parent: bowl, p: [0, 2, 0], r: [Math.PI / 2, 0, 0], line: 4, shadow: false});
  const salad = [...Array(16)].map((_, i) => { const g = group(shop); lettuceLeaf(g, 0.75 + rnd(i) * 0.35); return g; });
  // couch crash feathers
  const fluff = [...Array(18)].map(() => feather(room));
  // wind streaks
  const wind = (scene) => [...Array(12)].map((_, i) => { const m = new THREE.Mesh(new THREE.CapsuleGeometry(0.045, 1.5 + rnd(i) * 1.5, 4, 8), flat(0xffffff, 0.85)); m.rotation.z = Math.PI / 2; scene.add(m); return m; });
  const gustP = wind(park);
  const gust = (list, t, k, y) => list.forEach((m, i) => { const u = (t * (0.9 + rnd(i) * 0.5) + rnd(i + 9)) % 1; m.visible = k > 0.02; m.position.set(lerp(-9, 9, u), y + (rnd(i + 20) - 0.45) * 4.2, (rnd(i + 40) - 0.35) * 4); m.material.opacity = 0.85 * k * Math.sin(u * Math.PI); });
  // soap on a wet counter
  const soapG = group(shop), soap = group(soapG); mesh(box(1.7, 0.6, 1.1, 0.26), 0xff9ec7, {parent: soap, p: [0, 0.33, 0]}); mesh(box(1.0, 0.08, 0.5, 0.04), 0xffc4dd, {parent: soap, p: [0, 0.62, 0], line: 0});
  [[0, 0, 5.2, 1.5], [1.6, 0.6, 2.2, 0.8], [-1.9, -0.5, 1.9, 0.8]].forEach(([x, z, a, b]) => mesh(cyl(1, 1, 0.02, 48), 0xa8e6ff, {parent: soapG, p: [x, 0.012, z], s: [a / 1.6, 1, b], line: 0, shadow: false}));
  const suds = [...Array(14)].map((_, i) => mesh(ball(0.1 + rnd(i) * 0.13, 16, 10), 0xffffff, {parent: soapG, line: 3, shadow: false}));
  // GPS: satellites and signal rings
  const sats = [[-3.1, 9.6, -6], [0.2, 11.2, -7], [3.3, 9.3, -6]].map(([x, y, z], i) => { const g = group(park, {p: [x, y, z], r: [0.3, 0.4 - i * 0.4, 0.2], s: 0.75}); mesh(box(0.7, 0.7, 0.7), 0xf4f1ea, {parent: g}); for (const s of [-1, 1]) mesh(box(1.3, 0.06, 0.7, 0.02), 0x3f6fd0, {parent: g, p: [s * 1.1, 0, 0]}); mesh(cyl(0.3, 0.08, 0.22), 0xffd23f, {parent: g, p: [0, -0.45, 0]}); return g; });
  const dots = (scene, n, col = 0xffd23f, r = 0.09) => [...Array(n)].map(() => mesh(ball(r, 10, 8), col, {parent: scene, line: 3, shadow: false, glow: 0.5}));
  const beam = dots(park, 30), spot = group(park); mesh(new THREE.TorusGeometry(1.5, 0.08, 10, 48), 0xffd23f, {parent: spot, r: [Math.PI / 2, 0, 0], line: 4, glow: 0.4}); mesh(new THREE.TorusGeometry(0.35, 0.07, 10, 32), 0xffd23f, {parent: spot, r: [Math.PI / 2, 0, 0], line: 4, glow: 0.4});
  const along = (list, a, b, t, k = 1, spd = 0.7) => list.forEach((m, i) => { const u = (i / list.length + t * spd) % 1; m.visible = k > 0.02; m.scale.setScalar(k * Math.min(1, Math.sin(u * Math.PI) * 3)); m.position.set(lerp(a[0], b[0], u), lerp(a[1], b[1], u), lerp(a[2], b[2], u)); });
  // roof over the living room (cutaway)
  const roof = group(room); for (const s of [-1, 1]) { mesh(box(9.4, 0.5, 6, 0.08), 0xd8574a, {parent: roof, p: [s * 3.75, 9.0, -1.6], r: [0, 0, -s * 0.5]}); mesh(box(0.5, 6.9, 6), 0xf4e8d0, {parent: roof, p: [s * 6.6, 3.45, -1.6]}); }
  const skyBack = mesh(new THREE.PlaneGeometry(60, 40), 0x7cc9f7, {parent: roof, p: [0, 12, -8], mat: flat(0x7cc9f7), line: 0}); void skyBack;
  const roomSats = [-2.4, 2.4].map((x) => { const g = group(roof, {p: [x, 14.6, -3], r: [0.3, 0, -x * 0.1], s: 0.95}); mesh(box(0.7, 0.7, 0.7), 0xf4f1ea, {parent: g}); for (const s of [-1, 1]) mesh(box(1.3, 0.06, 0.7, 0.02), 0x3f6fd0, {parent: g, p: [s * 1.1, 0, 0]}); mesh(cyl(0.3, 0.08, 0.22), 0xffd23f, {parent: g, p: [0, -0.45, 0]}); return g; });
  const roomBeam = roomSats.map(() => dots(roof, 10));
  const cone = mesh(new THREE.ConeGeometry(1.25, 2.6, 40, 1, true), 0x64c8ff, {parent: room, mat: flat(0x9fe2ff, 0.38), line: 0, shadow: false});
  const mus = group(shop); mouse(mus); const glow = mesh(new THREE.CircleGeometry(0.9, 32), 0xff3b3b, {parent: mus, p: [0, 0.02, 0], r: [-Math.PI / 2, 0, 0], mat: flat(0xff3b3b, 0.55), line: 0, shadow: false});
  const pad = landingPad(town, [0, 0, -37]), padPin = pin(town), route = dots(town, 26, 0xffd23f, 0.16);
  const pad2 = landingPad(park, [0, 0, 0]), pin2 = pin(park);
  // the tree in the way
  const wood = group(park); const big = tree(wood, [0, 0, 0], 2.15, 0x3f9b46); const path = dots(wood, 26, 0xffd23f, 0.12);
  const leaves = [...Array(26)].map((_, i) => mesh(ball(0.2, 10, 6), i % 2 ? 0x5fc25a : 0x3f9b46, {parent: wood, s: [1, 0.25, 0.6], line: 3, shadow: false}));
  const rays = [0, 1].map(() => dots(wood, 12, 0xff6b6b, 0.075));
  const wheel = group(park); steeringWheel(wheel); const fin = group(park); tailFin(fin);
  const extras = [bowl, ...salad, ...fluff, ...gustP, soapG, ...sats, ...beam, spot, roof, cone, mus, ...route, padPin, pad2, pin2, wood, wheel, fin, bodyArrow];
  const hide = () => { extras.forEach((x) => (x.visible = false)); arrows(0, false); };
  roomG.userData.cushions.forEach((c) => (c.userData.y = c.position.y));

  /* ---------- shots ---------- */
  const shots = [], sfx = [];
  // per-shot zoom-out so the fans never touch the frame edge
  const ZOOM = {'carpet-pov': 1, mouse: 1, 'three-blocks': 1, 'takeoff-spot': 1, roof: 1, salad: 1, 'fly-home': 1.25, depth: 1.22, 'tree-crash': 1.15, 'no-wheel': 1.18, 'fc-label': 1.15}, mv0 = st.move.bind(st); let Z = 1;
  st.move = (a, b, k, shake, t) => mv0({...a, fov: (a.fov || 36) * Z}, {...b, fov: (b.fov || a.fov || 36) * Z}, k, shake, t);
  const shot = (name, start, run) => shots.push({name, at: start, run});
  const fx = (t, name, gain = 0.6) => sfx.push({t: Math.max(0, +t.toFixed(3)), name, gain});
  const hover = (t, a = 0.07) => noise(t * 1.3) * a;
  const label = (s, k0, t, y, obj, off, size) => { const k = clamp(spring(t, k0, 2.3, 9), 0, 1.2); if (k > 0.01) O.callout(s, 540, y, obj && st.px(obj, off), k, size); };
  const badge = (s, x, y, size, k0, t, o = {}) => { const k = clamp(spring(t, k0, 2.4, 8), 0, 1.25); if (k > 0.01) O.text(s, x, y, size, {...o, scale: k}); };

  /* 1. hook: fans drop on the tray, it lifts off */
  const fansIn = (t, order = [3, 2, 0, 1], t0 = 0.0, gap = 0.27) => order.forEach((i, n) => { const a = t0 + n * gap, h = drop(t, a - 0.12, 0.34); d.mounts[i].position.y = 0.1 + h * 3.4; d.mounts[i].rotation.z = h * 0.5 * (i % 2 ? 1 : -1); d.tape[i].visible = t > a + 0.3; const q = squash(t, a + 0.22); d.mounts[i].scale.set(1 + q * 0.6, 1 - q, 1 + q * 0.6); });
  const hookCam = [{p: [5.2, 7.6, 13.4], q: [0, 0.15, 0], fov: 34}, {p: [3.6, 5.4, 13.2], q: [0, 0.75, 0], fov: 32}];
  const hookBase = (t) => { d.parts(0); put(shop, 0, 0.12, 0); fansIn(t); };
  shot('hook', 0, (t) => {
    hookBase(t); const up = ease(t, at('drone') - 0.45, 0.9), v = 6 * prog(t, at('and') - 0.1, 0.7);
    d.blades(t, v, v); d.root.position.y = 0.12 + up * 1.35 + up * hover(t); d.root.rotation.z = up * noise(t * 2) * 0.05;
    st.move(...hookCam, smooth(prog(t, 0, at('but'))), 0, t); st.draw(shop); st.vignette();
    const k = 1; O.text('IF YOU BUILD A', 540, 262, 78, {scale: k}); O.text('DRONE', 540, 392, 190, {scale: k + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2), color: '#FFD23F'});
    badge("don't forget the spin", 540, 520, 66, 0.9, t);
  });
  [0.1, 0.37, 0.64, 0.91].forEach((x, i) => fx(x, i % 2 ? 'snap' : 'clunk', 0.75)); fx(at('and') - 0.05, 'motorup', 0.55);

  /* 2. all four spin one way, tray spins the other */
  const tB = at('but'), tSo = at('so'), tSur = at('surprise');
  shot('same-way', tB - 0.1, (t) => {
    d.parts(0); put(shop, 0, 1.4 + hover(t), 0); d.blades(t, 3, 3); arrows(clamp(spring(t, tB + 0.25, 2.4, 9), 0, 1.15), false); arrowTurn(t);
    st.move({p: [0.6, 14.6, 7.6], q: [0, 0.8, 0.15], fov: 34}, {p: [0, 13.4, 6.8], q: [0, 0.8, 0.1]}, prog(t, tB, tSo - tB)); st.draw(shop); st.vignette();
    badge('ALL 4: SAME WAY', 540, 400, 88, at('same'), t, {color: '#ff9b57'});
  });
  fx(tB + 0.25, 'pop', 0.5);
  shot('tray-spins', tSo - 0.05, (t) => {
    const x = t - tSo; d.parts(0); put(shop, 0, 1.5 + hover(t), 0); d.root.rotation.y = 0.9 * x * x + 0.3 * x; d.root.rotation.z = Math.sin(t * 9) * 0.03 * clamp(x); d.blades(t, 5, 5); arrows(0.9, false); arrowTurn(t);
    bodyArrow.visible = true; bodyArrow.scale.setScalar(Math.max(0.01, clamp(spring(t, at('tray', 2), 2.2, 8), 0, 1.1) * 0.95)); aimArrow();
    st.move({p: [0, 9.4, 13.6], q: [0, 1.2, 0], fov: 32}, {p: [0, 8.2, 13.2], q: [0, 1.2, 0]}, prog(t, tSo, 2)); st.draw(shop); st.vignette();
    badge('TRAY: OTHER WAY', 540, 400, 88, at('other'), t, {color: '#ff6b6b'});
  });
  fx(tSo + 0.3, 'whirl', 0.6);
  const saladShot = (t, t0, cam, lift = 0) => {
    d.parts(0); put(shop, 0, 1.0, 0); const x = t - t0; d.root.rotation.y = 7 + 11 * x; d.blades(t, 5, 5); bowl.visible = true; bowl.position.y = lerp(-0.1, 0, 1);
    salad.forEach((g, i) => {
      g.visible = true; const out = t0 + 0.75 + (i % 8) * 0.16, a = i * 2.4 + 9 * x;
      if (t < out || i > 11) { const r = 1.5 + rnd(i) * 0.95; g.position.set(Math.cos(a) * r, 1.35 + rnd(i + 3) * 1.1 + 0.15 * Math.sin(t * 9 + i), -Math.sin(a) * r); g.rotation.set(t * 5 + i, a, i); }
      else { const y = t - out, dir = i * 2.4 + 9 * (out - t0), v = i === 3 ? 0 : 5.2; g.position.set(Math.cos(dir) * (2.3 + v * y), 2.2 + 4.2 * y - 7 * y * y, -Math.sin(dir) * (2.3 + v * y)); if (i === 3) { const k = outCubic(clamp(y / 0.42)); const c = st.cam.position; g.position.set(lerp(0.6, c.x + 0.35, k), lerp(2.2, c.y - 0.95, k), lerp(2.6, c.z - 3.1, k)); if (k >= 1) g.position.y -= 0.35 * (y - 0.42); g.rotation.set(-0.3, 0, 0.5 + 2 * (1 - k)); } else g.rotation.set(y * 8, y * 6, i); }
    });
    st.move(cam[0], cam[1], prog(t, t0, 2.2), 0.02, t); st.draw(shop); st.vignette();
  };
  shot('salad', tSur - 0.12, (t) => {
    saladShot(t, tSur - 0.12, [{p: [0, 7.2, 17], q: [0, 1.3, 0], fov: 32}, {p: [0, 5.6, 15.4], q: [0, 1.5, 0]}]);
    badge('SURPRISE!', 540, 330, 130, tSur, t, {rot: -0.05}); badge('salad spinner', 540, 480, 104, at('salad'), t, {color: '#8ef06a'});
  });
  fx(tSur, 'ding', 0.5); fx(tSur, 'salad', 0.75); fx(tSur + 1.0, 'splat', 0.7);

  /* 3. mirror-image fans */
  const tSw = at('so', 2), tTwo = at('two', 2), tCan = at('and', 2), tThose = at('those');
  shot('swap', tSw - 0.05, (t) => {
    d.parts(1); put(shop, 0, 0.12, 0); d.blades(0, 0, 0);
    const out = at('swap'), inn = at('mirror-image') - 0.05;
    [1, 3].forEach((i, n) => {
      const a = out + n * 0.12, b = inn + n * 0.22, y = t - a;
      const old = t < b; d.cw[i].visible = old; d.ccw[i].visible = !old; const m = d.mounts[i];
      if (old && y > 0) { m.position.y = 0.1 + 7.5 * y; m.position.x = d.spots[i][0] * (1 + 1.6 * y); m.rotation.z = -y * 5 * Math.sign(d.spots[i][0]); }
      if (!old) { m.position.y = 0.1 + drop(t, b, 0.34) * 4; const q = squash(t, b + 0.34); m.scale.set(1 + q * 0.6, 1 - q, 1 + q * 0.6); }
    });
    st.move({p: [4.6, 8.2, 13], q: [0, 0.3, 0], fov: 33}, {p: [2.6, 8.6, 12.6], q: [0, 0.3, 0]}, prog(t, tSw, tTwo - tSw)); st.draw(shop); st.vignette();
    badge('MIRROR-IMAGE FANS', 540, 400, 84, inn + 0.3, t, {color: '#5ff0dd'});
  });
  fx(at('swap'), 'whoosh', 0.55); fx(at('mirror-image') + 0.29, 'clunk', 0.8); fx(at('mirror-image') + 0.51, 'snap', 0.75);
  shot('opposite', tTwo - 0.05, (t) => {
    d.parts(1); put(shop, 0, 1.4 + hover(t), 0); d.blades(t, 3, 3);
    arrows(clamp(spring(t, tTwo, 2.4, 9), 0, 1.15), true, clamp(spring(t, at('two', 3), 2.4, 9), 0, 1.15)); arrowTurn(t);
    st.move({p: [0, 14.6, 7.2], q: [0, 0.8, 0.1], fov: 34}, {p: [0, 13.6, 6.6], q: [0, 0.8, 0.1]}, prog(t, tTwo, tCan - tTwo)); st.draw(shop); st.vignette();
    badge('2 THIS WAY', 300, 400, 76, tTwo + 0.1, t, {color: '#ff9b57'}); badge('2 THAT WAY', 780, 400, 76, at('two', 3) + 0.1, t, {color: '#5ff0dd'});
  });
  fx(tTwo, 'pop', 0.5); fx(at('two', 3), 'pop', 0.5);
  shot('cancel', tCan - 0.05, (t) => {
    d.parts(1); put(shop, 0, 1.45 + hover(t), 0); d.root.rotation.y = 0.5 * Math.exp(-3 * (t - tCan)) * Math.cos(7 * (t - tCan)); d.blades(t); arrows(0.85, true); arrowTurn(t);
    st.move({p: [2.8, 5.6, 14.6], q: [0, 1.35, 0], fov: 32}, {p: [-1.6, 5.2, 13.8], q: [0, 1.35, 0]}, smooth(prog(t, tCan, at('but', 2) - tCan))); st.draw(shop); st.vignette();
    if (t < tThose) { badge('TWIST = 0', 540, 400, 110, at('cancel'), t); }
    label('COUNTER-ROTATING PROPS', tThose + 0.15, t, 400, d.mounts[1], [0, 0.4, 0], 58);
  });
  fx(at('cancel'), 'ding', 0.6); fx(tThose + 0.15, 'pop', 0.5);

  /* 4. one strong motor, couch */
  const tM = at('but', 2), tT = at('so', 3), tF = at('flies');
  shot('strong-motor', tM - 0.05, (t) => {
    const k = ease(t, at('always'), 0.8); d.parts(1); put(room, 0, 2.6 + hover(t), 2.2); d.root.rotation.z = -0.16 * k; d.root.rotation.x = -0.1 * k; d.blades(t, 5, 5);
    d.cw[0].userData.blur.material.opacity = 0.32 + 0.3 * k;
    st.move({p: [-2.6, 6.8, 15.6], q: [-0.5, 2.6, 2.2], fov: 32}, {p: [-3.0, 6.0, 12.2], q: [-0.9, 2.7, 2.5]}, prog(t, tM, tT - tM)); st.draw(room); st.vignette();
    const p = st.px(d.mounts[0], [0, 0.5, 0]); badge('+1%', p[0] + 60, p[1] - 190, 120, at('tiny'), t, {color: '#ff6b6b', rot: -0.06});
  });
  fx(at('always'), 'strain', 0.5);
  const hit = tF + 0.62;
  shot('couch', tT - 0.05, (t) => {
    const a = ease(t, tT, 0.6), k = clamp((t - tF) / (hit - tF)), g = k * k, aft = Math.max(0, t - hit);
    d.parts(1); put(room, lerp(0, 0.95, g), lerp(2.9, 1.95, g) + hover(t) * (1 - k), lerp(1.4, -2.3, g)); const v = t < hit ? 6 : 0; d.blades(t < hit ? t : hit, v || 1, v || 1);
    d.root.rotation.z = -0.3 * a - 0.45 * g; d.root.rotation.x = -0.35 * a - 0.75 * g + (t > hit ? 0.12 * Math.exp(-5 * aft) * Math.sin(22 * aft) : 0);
    roomG.userData.cushions.forEach((c, i) => { c.position.y = c.userData.y + (t > hit ? 0.5 * Math.exp(-4 * aft) * Math.abs(Math.sin(9 * aft + i)) : 0); c.rotation.z = t > hit ? (i ? -1 : 1) * 0.25 * Math.exp(-4 * aft) * Math.sin(9 * aft) : 0; });
    roomG.userData.pillow.position.y = 1.85 + (t > hit ? Math.max(0, 5 * aft - 7 * aft * aft) : 0);
    fluff.forEach((f, i) => { f.visible = t > hit; const an = i * 2.1, sp = 1.4 + rnd(i) * 1.6, q = 1 - Math.exp(-3 * aft); f.position.set(0.8 + Math.cos(an) * sp * q, 2.3 + (1 + rnd(i + 5) * 2.4) * q - 0.5 * aft, -1.7 + Math.abs(Math.sin(an)) * sp * q); f.rotation.set(an + aft * 2, aft, an + Math.sin(aft * 4 + i)); });
    st.move({p: [-1.2, 5.2, 15.5], q: [0.2, 2.6, 0], fov: 34}, {p: [-0.6, 4.6, 12.5], q: [0.6, 2.4, -1]}, ease(t, tF, 0.7), t > hit ? 0.12 * Math.exp(-6 * aft) : 0, t); st.draw(room); st.vignette();
    if (t > hit) badge('WHUMP!', 560, 470, 170, hit, t, {rot: -0.08, color: '#FFD23F'});
  });
  fx(tF, 'whoosh', 0.7); fx(hit, 'thud', 1); fx(hit + 0.05, 'boing', 0.4);

  /* 5. flight controller */
  const tC = at('so', 4), tFe = at('feels'), tCo = at('corrects'), tFC = at("that's");
  shot('chip', tC - 0.05, (t) => {
    const a = at('chip') - 0.2; d.parts(2); put(shop, 0, 0.12, 0); d.blades(0, 0, 0); const h = drop(t, a, 0.36); d.chip.visible = t > a - 0.05; d.chip.position.y = 0.13 + h * 3; d.chip.rotation.y = h * 2.4; const q = squash(t, a + 0.36, 0.3); d.chip.scale.set(1 + q * 0.4, 1 - q, 1 + q * 0.4);
    d.led.visible = t > a + 0.5 && Math.sin(t * 22) > -0.3;
    st.move({p: [2.8, 7.4, 11.4], q: [0, 0.3, 0], fov: 34}, {p: [1.2, 6.2, 9.0], q: [0, 0.2, 0.05]}, ease(t, tC, 1.6)); st.draw(shop); st.vignette();
  });
  fx(at('chip') + 0.16, 'snap', 0.9); fx(at('chip') + 0.45, 'beep', 0.45);
  shot('feels-tilt', tFe - 0.05, (t) => {
    const x = t - tFe, w = Math.sin(x * 7.5) * 0.34 * (1 - ease(t, tCo, 0.7)) + noise(t * 9) * 0.012; d.parts(2); d.chip.rotation.y = 0; put(shop, 0, 1.7, 0); d.root.rotation.z = w; d.blades(t);
    st.move({p: [0, 3.9, 14.6], q: [0, 1.5, 0], fov: 32}, {p: [0, 3.6, 13.4], q: [0, 1.5, 0]}, prog(t, tFe, tFC - tFe)); st.draw(shop); st.vignette();
    // live motor bars above each side
    const c = O.c; [[-1.42, -1], [1.42, 1]].forEach(([x0, s]) => { const p = st.px(d.root, [x0, 1.05, 0.9]), v = clamp(0.5 - s * w * 1.5 + noise(t * 30, s) * 0.07, 0.08, 1); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(p[0] - 36, p[1] - 236, 72, 236, 20); c.fill(); c.fillStyle = s * w > 0.05 ? '#ff6b6b' : '#5ff0a0'; c.beginPath(); c.roundRect(p[0] - 24, p[1] - 12 - 212 * v, 48, 212 * v, 12); c.fill(); });
    if (t > at('hundreds') - 0.1) { badge('100s OF FIXES', 540, 340, 104, at('hundreds'), t); badge('every second', 540, 450, 74, at('second'), t, {color: '#fff'}); } else badge('TILT!', 540, 390, 130, at('tilt'), t, {color: '#ff6b6b'});
  });
  fx(tFe, 'wobble', 0.5); [0, 0.12, 0.24, 0.36, 0.48].forEach((x) => fx(at('hundreds') + x, 'tick', 0.45));
  const tNow = at('now'), tLv = at('but', 3), tOne = at('one', 3);
  shot('fc-label', tFC - 0.05, (t) => {
    d.parts(2); put(shop, 0, 1.5 + hover(t, 0.03), 0); d.blades(t); st.move({p: [3.6, 8.6, 12.4], q: [0, 1.25, 0], fov: 33}, {p: [2.2, 8.2, 11.8], q: [0, 1.25, 0]}, prog(t, tFC, 1.6)); st.draw(shop); st.vignette();
    label('FLIGHT CONTROLLER', tFC + 0.1, t, 400, d.chip, [0, 0.12, 0]);
  });
  fx(tFC + 0.1, 'ding', 0.55);

  /* 6. level is not still */
  shot('level', tNow - 0.05, (t) => {
    d.parts(2); put(park, 0, 4.6 + hover(t, 0.04), 0); d.blades(t); st.move({p: [0, 4.9, 17], q: [0, 4.3, 0], fov: 34}, {p: [0, 4.8, 15], q: [0, 4.4, 0]}, prog(t, tNow, tOne - tNow)); st.draw(park); st.vignette();
    const y = st.px(d.root, [0, -0.35, 0])[1], k = ease(t, at('perfectly'), 0.4), c = O.c; c.strokeStyle = '#1b1830'; c.lineWidth = 18; c.lineCap = 'round'; const half = 470 * k; if (k > 0.02) { c.beginPath(); c.moveTo(540 - half, y + 120); c.lineTo(540 + half, y + 120); c.stroke(); c.strokeStyle = '#5ff0a0'; c.lineWidth = 8; c.stroke(); }
    badge('LEVEL', 540, y + 215, 100, at('level'), t, {color: '#5ff0a0'}); if (t > at('still') - 0.3) badge('≠ STILL', 540, 420, 130, at('still') - 0.1, t, {color: '#ff6b6b'});
  });
  fx(at('level'), 'ding', 0.45);
  const tSoap = at('soap') - 0.25;
  shot('breeze', tOne - 0.05, (t) => {
    const x = Math.max(0, t - at('breeze')); d.parts(2); put(park, 0.2 + 3.1 * x * x, 4.6 + hover(t, 0.04), 0); d.blades(t); gust(gustP, t * 1.6, ease(t, tOne, 0.3), 4.6);
    st.move({p: [-0.5, 5.0, 15.5], q: [0.3, 4.4, 0], fov: 34}, {p: [0.4, 5.0, 15], q: [0.8, 4.4, 0]}, prog(t, tOne, 2)); st.draw(park); st.vignette();
    if (t > at('slides') - 0.1) badge('STILL LEVEL. STILL LEAVING.', 540, 420, 62, at('slides'), t);
  });
  fx(tOne, 'wind', 0.8);
  shot('soap', tSoap, (t) => {
    const x = t - tSoap; d.root.visible = false; d.parts(2); d.root.visible = false; soapG.visible = true; soap.position.set(-2.3 + 2.4 * x, 0, 0.1 * Math.sin(x * 5)); soap.rotation.y = 0.5 - x * 1.1;
    suds.forEach((s, i) => { const u = rnd(i) * 1.4; s.visible = x > u * 0.7; s.position.set(-3.6 + 4.3 * u * 0.7 + (rnd(i + 4) - 0.5) * 0.6, 0.1, (rnd(i + 8) - 0.5) * 1.6); });
    st.sunAt(shop, 0, 0, 0); st.move({p: [0, 4.4, 9.8], q: [0, 0.2, 0], fov: 34}, {p: [0.4, 4.0, 9.2], q: [0.2, 0.2, 0]}, prog(t, tSoap, 1.4)); st.draw(shop); st.vignette();
  });
  fx(tSoap, 'squeak', 0.55);

  /* 7. GPS */
  const tG = at('so', 5), tW = at('wind'), tPH = at("that's", 2);
  shot('gps', tG - 0.05, (t) => {
    const a = at('gps') - 0.28; d.parts(3); put(park, 0, 4.4 + hover(t, 0.04), 0); d.blades(t); d.gps.visible = t > a; d.gps.position.y = 0.42 + drop(t, a, 0.32) * 3.4; const q = squash(t, a + 0.32, 0.35); d.gps.scale.set(1 + q * 0.5, 1 - q, 1 + q * 0.5);
    const k = ease(t, at('gps') + 0.25, 0.3); sats.forEach((s, i) => { s.visible = true; s.scale.setScalar(0.75 * clamp(spring(t, at('gps') + 0.1 + i * 0.08, 2.4, 8), 0.01, 1.2)); });
    [0, 1, 2].forEach((i) => along(beam.slice(i * 10, i * 10 + 10), sats[i].position.toArray(), [0, 5.35, -0.6], t, k, 0.9));
    st.move({p: [0.6, 4.2, 17.5], q: [0, 6.1, 0], fov: 38}, {p: [0, 3.9, 17], q: [0, 6.2, 0]}, prog(t, tG, tW - tG)); st.draw(park); st.vignette();
    badge('GPS', 540, 360, 150, at('gps') + 0.1, t);
  });
  fx(at('gps') + 0.04, 'snap', 0.9); fx(at('gps') + 0.3, 'beep', 0.5);
  shot('hold', tW - 0.05, (t) => {
    const sh = at('shoves'), bk = at('leans'); const out = 2.1 * ease(t, sh, 0.5) * (1 - ease(t, bk, 0.9)); d.parts(3); put(park, out, 4.5 + hover(t, 0.04), 0);
    d.root.rotation.z = 0.36 * ease(t, bk - 0.2, 0.35) * (1 - ease(t, bk + 0.65, 0.4)) + 0.07 * ease(t, bk + 0.7, 0.4); d.blades(t);
    gust(gustP, t * 1.7, ease(t, tW, 0.3), 4.6); spot.visible = true; spot.position.set(0, 3.6, 0);
    st.move({p: [0, 6.6, 16.5], q: [0.35, 4.1, 0], fov: 34}, {p: [0, 6.2, 15.5], q: [0.2, 4.1, 0]}, prog(t, tW, tPH - tW)); st.draw(park); st.vignette();
    if (t < tPH) badge(t < bk ? 'HEY!' : 'NOPE.', 540, 420, 130, t < bk ? sh + 0.1 : bk, t, {color: t < bk ? '#ff6b6b' : '#5ff0a0'}); label('POSITION HOLD', tPH + 0.08, t, 420, d.gps, [0, 0.5, 0], 76);
  });
  fx(at('shoves') - 0.1, 'wind', 0.9); fx(at('leans'), 'motorup', 0.4); fx(tPH + 0.08, 'ding', 0.55);

  /* 8. optical flow */
  const tI = at('but', 4), tP = at('so', 6), tIf = at('if'), tOF = at("that's", 3), tMs = at('same', 2);
  shot('roof', tI - 0.05, (t) => {
    d.parts(3); put(room, noise(t * 0.8) * 0.8, 3.1 + hover(t), 0.8); d.blades(t); roof.visible = true;
    roomSats.forEach((s, i) => along(roomBeam[i], s.position.toArray(), [i ? 2 : -2, 9.9, 0.2], t, ease(t, at('roof') - 0.6, 0.3), 1.1));
    st.move({p: [0, 7.4, 33], q: [0, 7.4, 0], fov: 38}, {p: [0, 7.4, 30], q: [0, 7.4, 0]}, prog(t, tI, tP - tI)); st.draw(room); st.vignette();
    const k = clamp(spring(t, at('blocks'), 2.4, 8), 0, 1.2); [-2, 2].forEach((x) => { const p = st.px(new THREE.Vector3(x, 9.9, 0.6)); O.mark(false, p[0], p[1], 58, k); }); badge('NO SIGNAL', 540, 330, 104, at('satellites'), t, {color: '#ff6b6b'});
  });
  fx(tI, 'whoosh', 0.45); fx(at('blocks'), 'buzz', 0.6);
  shot('floor-cam', tP - 0.05, (t) => {
    const a = at('camera') - 0.25; d.parts(4); put(room, 0, 3.4 + hover(t, 0.04), 1.2); d.blades(t); d.down.visible = t > a - 0.05; d.down.position.y = -0.06 - drop(t, a, 0.32) * 2.6; const q = squash(t, a + 0.32, 0.3); d.down.scale.set(1 + q * 0.4, 1 - q, 1 + q * 0.4);
    const k = ease(t, at('floor') - 0.2, 0.35); cone.visible = k > 0.02; cone.scale.set(Math.max(k, 0.01), Math.max(k, 0.01), Math.max(k, 0.01)); cone.position.set(0, 2.95 - 1.32 * k, 1.2);
    st.move({p: [2.8, 1.9, 16], q: [0, 2.7, 1], fov: 34}, {p: [1.2, 2.1, 15], q: [0, 2.5, 1]}, prog(t, tP, tIf - tP)); st.draw(room); st.vignette(); badge('LOOK DOWN', 540, 400, 104, at('floor') - 0.1, t);
  });
  fx(at('camera') + 0.07, 'snap', 0.9); fx(at('floor'), 'beep', 0.4);
  shot('carpet-pov', tIf - 0.05, (t) => {
    const m = at('moves'), back = at('knows'); const x = 1.5 * ease(t, m - 0.3, 0.9) * (1 - ease(t, back + 0.25, 0.8)); d.parts(4); put(room, x, 40, 1.2);
    st.look([x, 6.4, 1.2 + 0.001], [x, 0, 1.2], 36, 0); st.cam.up.set(0, 0, -1); st.cam.lookAt(x, 0, 1.2); st.cam.updateMatrixWorld(); d.root.visible = false; st.sunAt(room, 0, 0, 0); st.draw(room);
    const c = O.c; c.fillStyle = 'rgba(10,40,60,.22)'; c.fillRect(0, 0, 1080, 1920); c.strokeStyle = '#fff'; c.lineWidth = 12; c.lineCap = 'round'; const [L, T, R, B] = [90, 520, 990, 1290], q = 90;
    [[L, T, 1, 1], [R, T, -1, 1], [L, B, 1, -1], [R, B, -1, -1]].forEach(([X, Y, a, b]) => { c.beginPath(); c.moveTo(X + a * q, Y); c.lineTo(X, Y); c.lineTo(X, Y + b * q); c.stroke(); });
    const v = (1.5 * (ease(t + 0.03, m - 0.3, 0.9) * (1 - ease(t + 0.03, back + 0.25, 0.8))) - x) / 0.03, len = clamp(-v * 60, -130, 130);
    if (Math.abs(len) > 8) for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { const X = 210 + i * 220, Y = 630 + j * 180, s = Math.sign(len); for (const [w, col] of [[22, '#1b1830'], [10, '#FFD23F']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(X - len / 2, Y); c.lineTo(X + len / 2, Y); c.moveTo(X + len / 2 - s * 26, Y - 24); c.lineTo(X + len / 2, Y); c.lineTo(X + len / 2 - s * 26, Y + 24); c.stroke(); } }
    st.vignette(); O.text('DRONE CAM', 540, 455, 56); if (Math.sin(t * 8) > -0.2) { c.fillStyle = '#ff4b4b'; c.beginPath(); c.arc(345, 455, 17, 0, 7); c.fill(); }
    if (t < back) badge('CARPET MOVING?', 540, 340, 92, m, t); else badge('NO. YOU ARE!', 540, 340, 100, back, t, {color: '#ff6b6b'});
  });
  fx(tIf, 'shutter', 0.6); fx(at('moves'), 'whoosh', 0.4); fx(at('knows'), 'beep', 0.45);
  shot('of-label', tOF - 0.05, (t) => {
    d.parts(4); put(room, 0, 3.4 + hover(t, 0.03), 1.2); d.blades(t); cone.visible = true; cone.scale.setScalar(1); cone.position.set(0, 1.63, 1.2);
    st.move({p: [-4.0, 2.8, 14.6], q: [0, 2.6, 1], fov: 34}, {p: [-2.8, 2.6, 14.2], q: [0, 2.6, 1]}, prog(t, tOF, 1.5)); st.draw(room); st.vignette(); label('OPTICAL FLOW', tOF + 0.08, t, 400, d.down, [0, -0.3, 0], 80);
  });
  fx(tOF + 0.08, 'ding', 0.55);
  shot('mouse', tMs - 0.05, (t) => {
    const x = t - tMs; d.parts(4); put(shop, 0, 0, 0); d.root.visible = false; mus.visible = true; mus.position.set(Math.sin(x * 3.4) * 1.15, 0, 0.6 + Math.sin(x * 2.1) * 0.3); mus.rotation.y = -0.45 + Math.sin(x * 3.4) * 0.12; mus.scale.setScalar(1.25); glow.material.opacity = 0.5 + 0.25 * Math.sin(t * 14); glow.scale.set(1.15, 1.5, 1);
    st.move({p: [0, 6.8, 12.6], q: [0, 0.4, 0.8], fov: 34}, {p: [0, 6.2, 11.6], q: [0, 0.5, 0.4]}, prog(t, tMs, 1.6)); st.draw(shop); st.vignette(); badge('SAME TRICK!', 540, 420, 110, tMs + 0.1, t);
  });
  fx(tMs + 0.1, 'pop', 0.45); fx(at('mouse'), 'click', 0.8);

  /* 9. return to home */
  const tH = at('now', 2), tA = at('and', 8), tR = at('so', 8), tSv = at('and', 9), tRH = at("that's", 4);
  const battery = (x, y, v, t, warn, s = 1) => { const c = O.c, w = 330 * s, h = 128 * s, bl = warn && Math.sin(t * 12) > 0; c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(x - w / 2 - 14, y - h / 2 - 14, w + 28, h + 28, 34); c.fill(); c.beginPath(); c.roundRect(x + w / 2 + 8, y - 28, 30, 56, 12); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 22); c.fill(); c.fillStyle = v < 0.3 ? (bl ? '#ff9a9a' : '#ff4b4b') : '#35c26b'; c.beginPath(); c.roundRect(x - w / 2 + 10, y - h / 2 + 10, (w - 20) * v, h - 20, 14); c.fill(); };
  shot('battery', tH - 0.05, (t) => {
    const x = t - tH; d.parts(4); put(park, Math.sin(x * 2.3) * 1.3, 4.7 + Math.sin(x * 4.6) * 0.7, 0); d.root.rotation.z = -Math.cos(x * 2.3) * 0.35; d.root.rotation.x = 0.15 * Math.sin(x * 5); d.blades(t);
    st.move({p: [0, 4.2, 17], q: [0, 4.6, 0], fov: 34}, {p: [0, 4.2, 16], q: [0, 4.6, 0]}, prog(t, tH, tA - tH)); st.draw(park); st.vignette();
    const v = lerp(0.72, 0.2, ease(t, tH + 0.2, tA - tH - 0.5)); battery(540, 400, v, t, v < 0.3, 1.15); O.text(`${Math.round(v * 100)}%`, 540, 400, 92, {color: '#fff'});
  });
  fx(tH + 0.2, 'whirl', 0.35); fx(at('battery') + 0.1, 'lowbat', 0.65);
  const townPos = (k) => [lerp(0, 0, k), lerp(11, 8.2, k), lerp(3, -30, k)];
  shot('three-blocks', tA - 0.05, (t) => {
    d.parts(4); put(town, 0, 11 + hover(t), 3); d.root.rotation.y = Math.PI; d.blades(t); pad.visible = true; st.sunAt(town, 0, 0, -18);
    st.move({p: [0, 17.6, 17], q: [0, 6.2, -9], fov: 40}, {p: [0, 18, 16], q: [0, 5.6, -10]}, prog(t, tA, tR - tA)); st.draw(town); st.vignette();
    const p = st.px(pad, [0, 0.5, 0]), k = clamp(spring(t, at('three'), 2.3, 8), 0, 1.2); if (k > 0.01) O.pill('HOME', p[0], p[1] + 95, 50, {scale: k}); battery(540, 400, 0.18, t, true, 0.9); badge('3 BLOCKS AWAY', 540, 545, 88, at('three'), t);
  });
  fx(tA, 'lowbat', 0.5);
  shot('takeoff-spot', tR - 0.05, (t) => {
    const a = at('remembers') - 0.1; d.parts(4); pad2.visible = true; pad2.scale.setScalar(1.35); pin2.visible = t > a; pin2.position.set(0, 1.25 + drop(t, a, 0.34) * 6 + 0.12 * Math.sin(t * 4), 0); const q = squash(t, a + 0.34, 0.3); pin2.scale.set(1.3 * (1 + q * 0.5), 1.3 * (1 - q), 1.3 * (1 + q * 0.5)); pin2.rotation.y = t * 1.2; put(park, 0, 0, 0); d.root.visible = false;
    st.move({p: [0, 7.4, 16.5], q: [0, 1.7, 0], fov: 34}, {p: [0, 6.8, 15], q: [0, 1.8, 0]}, prog(t, tR, tSv - tR)); st.draw(park); st.vignette(); badge('TAKEOFF SPOT: SAVED', 540, 420, 76, at('took'), t);
  });
  fx(at('remembers') + 0.24, 'thump', 0.8); fx(at('took'), 'ding', 0.5);
  shot('fly-home', tSv - 0.05, (t) => {
    const k = smooth(prog(t, tSv, at('but', 5) - tSv)), p = townPos(k * 0.86); d.parts(4); put(town, ...p); d.root.position.y += hover(t); d.root.rotation.y = Math.PI; d.root.rotation.x = 0.26 * Math.sin(Math.PI * clamp(k * 1.05)); d.blades(t); st.sunAt(town, 0, 0, -18);
    pad.visible = true; padPin.visible = true; padPin.position.set(0, 0.2 + 0.4 * Math.abs(Math.sin(t * 4)), -37); padPin.scale.setScalar(1.6); along(route, [p[0], p[1] - 0.4, p[2] - 2], [0, 2.5, -36.5], t, 1, 0.35);
    st.move({p: [0, 17.6, 17], q: [0, 6.4, -9], fov: 38}, {p: [6.5, 15.6, -13], q: [0.4, 4.4, -34]}, k); st.draw(town); st.vignette();
    if (t < tRH) { battery(540, 400, 0.18, t, false, 0.9); badge('TURNS BACK IN TIME', 540, 545, 84, at('enough'), t, {color: '#5ff0a0'}); } label('RETURN TO HOME', tRH + 0.08, t, 420, null, null, 84);
  });
  fx(tSv + 0.1, 'whoosh', 0.45); fx(tRH + 0.08, 'ding', 0.55);

  /* 10. eyes */
  const tTr = at('but', 5), tE = at('so', 9), tD = at('two', 6), tOS = at("that's", 5);
  const treeX = 5.2, crash = at('through') + 0.12;
  const burst = (t, t0, x) => leaves.forEach((l, i) => { const y = t - t0; l.visible = y > 0; const a = i * 2.4, s = 2 + rnd(i) * 3.4, q = 1 - Math.exp(-3.2 * y); l.position.set(x + Math.cos(a) * s * q, 5.8 + Math.sin(a) * s * q * 0.8 - 1.6 * y * y, 1.2 + rnd(i + 3) * 2 * q); l.rotation.set(a + y * 4, y * 3, a); });
  shot('tree-crash', tTr - 0.05, (t) => {
    wood.visible = true; wood.position.set(0, 0, 0); big.position.set(treeX - 1.4, 0, 0); const k = clamp((t - tTr) / (crash - tTr)), g = k * k; d.parts(4); const aft = Math.max(0, t - crash);
    put(park, lerp(-4.6, 2.2, g), 5.9 - 2.4 * aft * aft * (aft > 0.35 ? 1 : 0.2), 0); d.root.rotation.y = Math.PI / 2; d.root.rotation.x = 0.28 + (aft ? 0.5 * clamp(aft * 4) : 0); d.root.rotation.z = aft ? 0.3 * Math.sin(aft * 18) * Math.exp(-3 * aft) : 0; d.blades(t, aft ? 1 : 5, aft ? 1 : 5);
    big.userData.top.rotation.z = aft ? -0.12 * Math.exp(-3 * aft) * Math.cos(16 * aft) : 0; burst(t, crash, 2.6); path.forEach((m, i) => { const x = -4 + i * 0.52; m.position.set(x, 5.9, 0); m.visible = x > d.root.position.x + 2.2; m.scale.setScalar(1); });
    rays.flat().forEach((m) => (m.visible = false)); st.move({p: [-0.6, 5.2, 22], q: [0.2, 4.9, 0], fov: 34}, {p: [0.8, 5.2, 20], q: [0.9, 4.9, 0]}, k, aft ? 0.14 * Math.exp(-6 * aft) : 0, t); st.draw(park); st.vignette();
    if (aft) badge('CRUNCH!', 540, 420, 160, crash, t, {rot: -0.06}); else badge('STRAIGHT HOME', 540, 420, 90, at('straight') - 0.1, t);
  });
  fx(tTr, 'whoosh', 0.5); fx(crash, 'crunch', 1);
  const e1 = at('eyes') - 0.12;
  shot('eyes', tE - 0.05, (t) => {
    d.parts(5); put(shop, 0, 1.15 + hover(t, 0.03), 0); d.blades(t); d.eyes.visible = t > e1 - 0.32; d.eyes.position.z = 1.24 + drop(t, e1 - 0.32, 0.32) * 4; const q = squash(t, e1, 0.3); d.eyes.scale.set(1 + q * 0.6, 1 - q * 0.6, 1);
    const b1 = at('front') + 0.05; d.blink(t < b1 - 0.25 ? 1 : 1 - ease(t, b1 - 0.25, 0.16) + Math.max(0, 1 - Math.abs(t - b1 - 0.32) / 0.09)); d.gaze(t > b1 + 0.1 ? Math.sin((t - b1) * 7) * 0.8 : 0, 0);
    st.move({p: [0.8, 2.6, 13.6], q: [0, 1.15, 0], fov: 32}, {p: [0, 1.9, 9.4], q: [0, 1.3, 0.6]}, ease(t, e1, 0.7)); st.draw(shop); st.vignette(); badge('HI.', 760, 560, 130, b1 + 0.1, t, {rot: 0.08});
  });
  fx(e1, 'snap', 0.95); fx(at('front') - 0.2, 'blink', 0.6);
  const stop = at('stops');
  shot('depth', tD - 0.05, (t) => {
    wood.visible = true; big.position.set(treeX - 1.2, 0, 0); big.userData.top.rotation.z = 0; const x0 = -7.2, x1 = -2.9, k = clamp((t - tD) / (stop - tD)); d.parts(5); put(park, lerp(x0, x1, 1 - (1 - k) ** 2.2), 5.6 + hover(t, 0.04), 0); d.root.rotation.y = Math.PI / 2;
    d.root.rotation.x = 0.2 * (1 - ease(t, stop - 0.5, 0.3)) - 0.2 * ease(t, stop - 0.35, 0.2) * (1 - ease(t, stop + 0.05, 0.3)); d.blades(t);
    leaves.forEach((l) => (l.visible = false)); path.forEach((m) => (m.visible = false)); d.root.updateMatrixWorld(true);
    rays.forEach((r, s) => { const e = d.lids[s].e.getWorldPosition(new THREE.Vector3()); along(r, e.toArray(), [1.75, 5.7, 0.6], t, ease(t, at('see') - 0.4, 0.3), 1.2); });
    st.move({p: [-7.5, 9.6, 21], q: [-1.6, 5.0, 0], fov: 34}, {p: [-5, 8.4, 20], q: [-0.7, 5.0, 0]}, prog(t, tD, tOS - tD)); st.draw(park); st.vignette();
    if (t < stop - 0.1) badge('2 VIEWS = DEPTH', 540, 420, 88, at('depth'), t); else if (t < tOS) badge('STOP!', 540, 420, 160, stop, t, {color: '#ff6b6b'}); label('OBSTACLE SENSING', tOS + 0.08, t, 420, d.eyes, [0, 0, 0.1], 76);
  });
  fx(at('see') - 0.3, 'sonar', 0.55); fx(stop, 'brake', 0.7); fx(tOS + 0.08, 'ding', 0.55);

  /* 11. how it turns */
  const tQ = at('but', 6), tRm = at('remember'), tSp = at('speed'), tSl = at('slow'), tAnd = at('and', 11);
  shot('no-wheel', tQ - 0.05, (t) => {
    d.parts(5); put(park, 0, 5.6 + hover(t), 0); d.blades(t); d.blink(Math.max(0, 1 - Math.abs(t - tQ - 0.8) / 0.09));
    const a = at('rudder') - 0.15, b = at('steering') - 0.05, k1 = clamp(spring(t, a, 2.4, 8), 0, 1.2), k2 = clamp(spring(t, b, 2.4, 8), 0, 1.2); d.gaze(t > b ? 0.9 : t > a ? -0.9 : 0, t > a ? -0.9 : 0.4);
    fin.visible = k1 > 0.01; fin.position.set(-1.45, 3.2, 2); fin.scale.setScalar(Math.max(0.01, k1 * 1.05)); fin.rotation.set(0, 0.5 + Math.sin(t * 2) * 0.3, 0); wheel.visible = k2 > 0.01; wheel.position.set(1.45, 3.2, 2); wheel.scale.setScalar(Math.max(0.01, k2 * 1.15)); wheel.rotation.set(-0.2, -0.3, Math.sin(t * 5) * 0.7);
    st.move({p: [0, 5.6, 17], q: [0, 4.6, 0], fov: 34}, {p: [0, 5.4, 15.4], q: [0, 4.5, 0]}, prog(t, tQ, tRm - tQ)); st.draw(park); st.vignette();
    const m1 = st.px(fin), m2 = st.px(wheel); O.mark(false, m1[0], m1[1], 74, clamp(spring(t, a + 0.35, 2.4, 9), 0, 1.2)); O.mark(false, m2[0], m2[1], 74, clamp(spring(t, b + 0.4, 2.4, 9), 0, 1.2)); badge('HOW DO YOU TURN?', 540, 420, 84, tQ + 0.15, t);
  });
  fx(at('rudder') - 0.15, 'pop', 0.5); fx(at('rudder') + 0.2, 'buzz', 0.4); fx(at('steering'), 'pop', 0.5); fx(at('steering') + 0.35, 'buzz', 0.4);
  shot('flashback', tRm - 0.05, (t) => {
    saladShot(t, tRm - 0.3, [{p: [0, 17.5, 8], q: [0, 0.8, 0.1], fov: 34}, {p: [0, 15.5, 6.6], q: [0, 0.8, 0.1]}]);
    const c = O.c; c.fillStyle = 'rgba(255,214,120,.16)'; c.fillRect(0, 0, 1080, 1920); badge('REMEMBER THIS?', 540, 400, 96, tRm + 0.05, t);
  });
  fx(tRm - 0.05, 'rewind', 0.6); fx(tRm + 0.3, 'salad', 0.5);
  shot('yaw', tSp - 0.05, (t) => {
    const f = ease(t, tSp, 0.4), s = ease(t, tSl, 0.4), go = Math.max(0, t - tSl - 0.1), end2 = at('purpose') - tSl; d.parts(5); put(park, 0, 5.2 + hover(t, 0.04), 0);
    d.root.rotation.y = -0.5 + 6.283 * smooth(clamp(go / (end2 + 0.55))) * 1 + 0.5 * smooth(clamp(go / (end2 + 0.55))); d.blades(t, 5, 5);
    arrows(0.75 + 0.6 * f, true, 0.75 - 0.4 * s); arrowTurn(t); bodyArrow.visible = go > 0; bodyArrow.scale.setScalar(Math.max(0.01, 0.95 * clamp(spring(t, tSl + 0.2, 2.2, 8), 0, 1.1))); aimArrow();
    st.move({p: [0, 12.6, 14.2], q: [0, 4.9, 0], fov: 33}, {p: [0, 10.2, 15], q: [0, 5, 0]}, prog(t, tSp, at('purpose') - tSp)); st.draw(park); st.vignette();
    if (t < tAnd) { badge('ORANGE: FASTER', 540, 340, 80, tSp + 0.1, t, {color: '#ff9b57'}); badge('TEAL: SLOWER', 540, 450, 80, tSl + 0.05, t, {color: '#5ff0dd'}); } else badge('ON PURPOSE!', 540, 390, 124, at('purpose') - 0.1, t);
  });
  fx(tSp, 'motorup', 0.55); fx(tSl, 'motordown', 0.5); fx(at('purpose'), 'ding', 0.6);

  /* 12. hero + loop back to frame 0 */
  const tHero = at('thing') - 0.18, tLoop = at('and', 12), last = words[words.length - 1].e, duration = +(last + 0.12).toFixed(2);
  shot('hero', tHero, (t) => {
    const x = t - tHero, len = tLoop - tHero; d.parts(5); put(dusk, lerp(-1.6, 0, ease(t, tHero, 1.4)), 5.0 + hover(t), lerp(-4, 1.5, ease(t, tHero, 1.6))); d.root.rotation.y = lerp(-1.5, 0, ease(t, tHero + 0.2, 1.6)); d.root.rotation.z = 0.25 * (1 - ease(t, tHero + 0.6, 1)); d.blades(t);
    const w = at('steering', 2) + 0.35; d.blink(Math.max(0, 1 - Math.abs(t - w) / 0.1)); const f = Math.max(0, t - at('flight', 2)); if (f > 0) { d.leaf.position.set(-0.7 - 0.9 * Math.min(1, f * 1.6), 0.24 + 0.5 * Math.min(1, f * 3) - 1.6 * f * f * 0.9, 0.1 + 1.6 * Math.min(1, f * 1.6)); d.leaf.rotation.set(-1.35 + Math.sin(f * 5), f * 2, 0.7 + f * 3); }
    st.move({p: [0.8, 4.0, 17], q: [0, 4.7, 0], fov: 34}, {p: [0, 4.6, 14], q: [0, 4.8, 1]}, smooth(clamp(x / len))); st.draw(dusk); st.vignette(); badge('THE SPIN = THE STEERING', 540, 420, 76, at('steering', 2), t);
  });
  fx(tHero, 'whoosh', 0.5); fx(at('steering', 2) + 0.3, 'blink', 0.5);
  shot('loop', tLoop - 0.05, (t) => {
    const x = t - duration; d.parts(0); put(shop, 0, 0.12, 0); d.blades(0, 0, 0); [3, 2, 0, 1].forEach((i) => { d.mounts[i].position.y = 0.1 + 3.4 + 0.12 * Math.sin(x * 6 + i) * clamp(-x * 3); d.mounts[i].rotation.z = 0.5 * (i % 2 ? 1 : -1); d.tape[i].visible = false; });
    st.move({p: [1.5, 8.8, 17], q: [0, 0.8, 0], fov: 34}, hookCam[0], smooth(prog(t, tLoop, duration - tLoop))); st.draw(shop); st.vignette();
  });
  fx(tLoop, 'whoosh', 0.45);

  shots.sort((a, b) => a.at - b.at);
  const frame = (t) => {
    let i = shots.length - 1; while (i > 0 && shots[i].at > t) i--;
    hide(); roomG.userData.cushions.forEach((c) => { c.position.y = c.userData.y; c.rotation.z = 0; }); roomG.userData.pillow.position.y = 1.85;
    st.cam.up.set(0, 1, 0); Z = ZOOM[shots[i].name] || 1.12; shots[i].run(t);
    // quick white flash-free zoom on each cut keeps the rhythm; captions stay on top
    O.captions(words, chunks, t, 1440);
  };
  return {duration, shots, sfx, frame};
};
