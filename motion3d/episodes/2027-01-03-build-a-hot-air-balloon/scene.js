// "If you build a hot-air balloon, don't forget the hole in the top": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, squash, rnd, mesh, group, box, ball, cyl, arrow} from '../../lib/core.js';
import {cloud, tree, landingPad, pin, steeringWheel} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {studio, skyset} from '../2027-01-01-build-a-helicopter/sets.js';
import {makeBalloon, makeFlame, campfire, field, building, fan, truck, clipBall, bigTop, bigBasket, puffs, MOUTH, TOP} from './balloon.js';

export const build = (st, words) => {
  const PI = Math.PI, HALF = PI / 2, G = '#8ef06a', Y = '#FFD23F', RD = '#ff6b6b', BLU = '#9fd8ff';
  /* ---------- sets ---------- */
  const fd = field(st); [[-14, -12, 2.2], [-8, -18, 2.8], [-2, -14, 2], [5, -20, 3], [11, -13, 2.3], [17, -17, 2.6], [24, -12, 2.1], [30, -19, 2.9], [-21, -15, 2.5], [-28, -11, 2], [37, -14, 2.4], [44, -18, 2.7], [-36, -17, 2.6]].forEach(([x, z, s]) => tree(fd, [x, 0, z], s));
  [[-10, 17, -40, 3], [8, 20, -44, 3.4], [-1, 24, -50, 3], [16, 14, -40, 2.4], [-18, 22, -46, 2.6]].forEach(([x, y, z, s]) => cloud(fd, [x, y, z], s));
  const sk = st.scene('#3f9cf0', '#d9f0ff', {area: 16}), SK = skyset(sk).userData;
  const S = (a, b, o) => studio(st, a, b, o);
  const sTeal = S('#2a9d9a', '#1f7f86'), sPurple = S('#6a5acd', '#4b3fa6'), sOrange = S('#f6a24a', '#e2832f'), sGreen = S('#57c08a', '#3a9d6c'), sBlue = S('#6aa8f0', '#4886d6');
  const B = makeBalloon(fd), R = makeCamper(fd, {hat: 0xffd23f, coat: 0x3f8fe0}), T = makeCamper(fd, {hat: 0x35c26b, coat: 0xff8a3d}), F = makeCamper(sOrange, {hat: 0xe2574c, coat: 0x8a7a45});
  const CB = clipBall(sTeal), BT = bigTop(sPurple), BB = bigBasket(sGreen), bt = BT.userData; BT.position.y = 8.2;
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const CF = keep(campfire(fd)), BD = keep(building(fd)), FN = keep(fan(fd)), TR = keep(truck(fd)), PD = keep(landingPad(fd, [0, 0.03, 0], 2.6)), PIN = keep(pin(fd)), SW = keep(steeringWheel(fd)), MT = keep(makeFlame(fd, 0.55)), FL = keep(makeFlame(sOrange, 1.5));
  const smoke = puffs(fd, 6, 0x6f6a85).map(keep), dust = puffs(fd, 7, 0xd9c7a0).map(keep), hot = puffs(fd, 8, 0xffd9a0).map(keep);
  const upA = keep(arrow(sk, 5, 0x35c26b, {t: 0.3})), dnA = keep(arrow(sk, 5, 0x35c26b, {t: 0.3, r: [0, 0, PI]}));
  const hiA = [0, 1].map(() => keep(arrow(sk, 12, 0xffd23f, {t: 0.5, r: [0, 0, -HALF]}))), loA = [0, 1].map(() => keep(arrow(sk, 12, 0xb58cff, {t: 0.5, r: [0, 0, HALF]})));
  const into = (scene, o) => { if (o.parent !== scene) scene.add(o); };
  const campers = [R, T], CAPY = B.cap.position.y;

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => {
    ex.forEach((x) => (x.visible = false)); B.parts(4); B.size(1); B.vent(0); B.lay(1, 0); B.fire(0); B.dark.visible = false; into(fd, B.G); B.G.position.set(0, 0, 0); B.G.rotation.set(0, 0, 0); B.G.scale.setScalar(1); B.basket.rotation.set(0, 0, 0); B.basket.scale.setScalar(1); B.basket.visible = true; B.cables.forEach((c) => (c.visible = true)); B.skirt.scale.setScalar(1); B.burner.scale.setScalar(1); B.cap.position.set(0, CAPY, 0); B.cap.rotation.set(0, 0, 0); B.tanks.forEach((x) => x.scale.setScalar(1));
    for (const w of [R, T, F]) { w.root.visible = false; w.root.rotation.set(0, 0, 0); w.root.scale.setScalar(1); w.body.rotation.set(0, 0, 0); w.body.position.set(0, 0, 0); w.stand(); w.arms(0.15, 0.15); w.head.mood(0.4); w.head.gaze(0, 0); w.head.blink(0); w.head.chill(0); w.head.g.rotation.set(0, 0, 0); }
    campers.forEach((w) => fd.add(w.root)); sOrange.add(F.root); SK.scroll(0, 0); st.sunAt(fd, 0, 4, 0); st.sunAt(sk, 0, 0, 0); CB.position.set(0, 0, 0); BB.position.set(0, 0, 0); BB.scale.set(1, 1, 1); bt.set(0); bt.ups.forEach((u) => (u.visible = false)); bt.puffs.forEach((p) => (p.visible = false)); CF.position.set(0, 0, 0); CF.userData.f.userData.set(1, 0);
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (sc) => { st.draw(sc); st.vignette(); };
  const add = (a, b) => a.map((x, i) => x + b[i]), pop = (t, a, f = 2.6, d = 8) => clamp(spring(t, a, f, d), 0.01, 1.25);
  const blinky = (w, t) => w.head.blink(Math.max(0, 1 - Math.abs((t % 2.7) - 2.5) / 0.09));
  const cw = (q, d0, d1, k, shake = 0, t = 0) => st.move({p: add(q, d0), q, fov: 34}, {p: add(q, d1), q}, k, shake, t);
  /** the balloon in a scene at (x, y), leaning rz */
  const put = (scene, x, y, rz = 0) => { into(scene, B.G); B.G.position.set(x, y, 0); B.G.rotation.z = rz; st.sunAt(scene, x, y + 5, 0); };
  const full = (t, a, x, y, dist = 38, dy = 6) => cw([x, y + dy, 0], [1.5, 0.5, dist + 1.5], [1, 0.3, dist], prog(t, a, 3));
  const close = (t, a, x, y, dist = 9.5, dy = 1.75) => cw([x, y + dy, 0], [1.4, 0.9, dist + 1], [1, 0.6, dist], prog(t, a, 2.5));
  const ride = (who = R, k = 0.62, x = -0.12) => { B.basket.add(who.root); who.root.visible = true; who.root.position.set(x, 0.34, 0.12); who.root.rotation.set(0, 0, 0); who.root.scale.setScalar(k); };
  const stand = (who, x, z = 0, ry = 0, k = 0.62, scene = fd) => { scene.add(who.root); who.root.visible = true; who.root.position.set(x, 0, z); who.root.rotation.set(0, ry, 0); who.root.scale.setScalar(k); };
  const SKY = -6, sky = (dx = 0, dy = 0, x = 0, y = SKY) => { put(sk, x, y); SK.scroll(dx, dy); ride(); };
  const burn = (t, on, off, k = 1.25) => B.fire(k * clamp(Math.min((t - on) * 9, (off - t) * 6), 0, 1), t);
  const lines = (t, k = 1, ang = 0, dir = 1) => { ctx.save(); ctx.translate(540, 800); ctx.rotate(ang); ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineCap = 'round'; ctx.lineWidth = 7; for (let i = 0; i < 9; i++) { const u = (t * (1.3 + rnd(i)) + rnd(i + 9)) % 1, y0 = lerp(-560, 520, rnd(i + 5)), w = 150 + rnd(i + 7) * 200, s = lerp(-760, 760, dir > 0 ? u : 1 - u); ctx.globalAlpha = 0.7 * k * Math.sin(u * PI); ctx.beginPath(); ctx.moveTo(s, y0); ctx.lineTo(s + w, y0); ctx.stroke(); } ctx.restore(); };
  const cross = (x, y, k, r = 60) => O.mark(false, x, y, r, clamp(k, 0, 1.2)), tickm = (x, y, k, r = 60) => O.mark(true, x, y, r, clamp(k, 0, 1.2));
  const cloudOf = (arr, scene, t, at, n = 1, rise = 1.6, spread = 0.5, sc = 1) => arr.forEach((s, i) => { into(scene, s); const u = ((t * n + i / arr.length) % 1); s.visible = true; s.position.set(at[0] + (rnd(i) - 0.5) * spread * (1 + u), at[1] + u * rise, at[2] + (rnd(i + 4) - 0.5) * spread); s.scale.setScalar(sc * (0.5 + u)); s.material.opacity = 0.8 * (1 - u); });
  const topW = () => { const v = new THREE.Vector3(0, TOP, 0); B.G.updateMatrixWorld(true); return B.env.localToWorld(v).toArray(); };
  const hotOut = (scene, t, n = 1.2) => cloudOf(hot, scene, t, add(topW(), [0, 0.2, 0]), n, 3.2, 1.2, 1.5);
  const above = (t, a, y) => cw([0, y + 13.8, 0], [5, 21, 17], [4, 20, 15.5], prog(t, a, 3));

  /* ================= 0 hook: a bag over a fire ================= */
  const tTie = L(0, 'tie') - 0.05, tAnd0 = L(0, 'and') - 0.05;
  const bagOnly = (t, y = -0.55) => { B.parts(0); put(fd, 0, y); B.basket.visible = false; B.cables.forEach((c) => (c.visible = false)); CF.visible = true; CF.userData.f.userData.set(1.3, t); };
  const holders = (t, k = 1) => { stand(R, -1.45, 0.3, 0.5); stand(T, 1.45, 0.3, -0.5); R.arms(2.5 * k, 0.3, 0, 0); T.arms(0.3, 2.5 * k); R.head.mood(0.7, 0.2); T.head.mood(0.6); R.head.gaze(0.5, 0.7); T.head.gaze(-0.5, 0.7); blinky(R, t); };
  const hookShot = (t, a) => { bagOnly(t); B.size(0.3 + 0.045 * clamp(spring(t, a + 0.3, 1.2, 3), 0, 1.3) + 0.006 * Math.sin(t * 5)); holders(t); cw([0, 2.3, 0], [1.2, 1.1, 15.5], [0.6, 0.8, 13.5], smooth(prog(t, a, 3))); end(fd); };
  shot('hook', 0, (t) => { hookShot(t, 0); O.text('IF YOU BUILD A', 540, 230, 76); O.text('HOT-AIR BALLOON', 540, 346, 112, {color: Y, scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the hole in the top", 540, 466, 52, 0.9, t); });
  fx(0.15, 'whoosh', 0.5); hum.push({name: 'fire', a: 0, b: L(1, 'enough'), gain: 0.7});
  shot('tie', tTie, (t, a) => { B.parts(0); const y = lerp(0.9, 1.5, ease(t, a + 0.5, 1)); put(fd, 0, y); B.basket.scale.setScalar(pop(t, a + 0.1)); CF.visible = true; CF.userData.f.userData.set(1.2, t); ride(); R.head.mood(0.8, 0.3); R.arms(0.5, 0.5); stand(T, 2.1, 0.4, -0.5); T.arms(0.3, 2.6 + 0.3 * Math.sin(t * 10)); T.head.gaze(-0.6, 0.4); cw([0, 3.4, 0], [1, 1, 17], [0.6, 0.8, 16], prog(t, a, 2)); end(fd); });
  fx(tTie + 0.1, 'pop', 0.8); fx(tTie + 0.15, 'creak', 0.7);
  shot('itworks', tAnd0, (t, a) => { B.parts(0); const y = lerp(1.5, 4.2, ease(t, a, 2.2)); put(fd, 0, y); CF.visible = true; CF.userData.f.userData.set(1.2, t); ride(); R.head.mood(1, 0.6); R.arms(2.6, 2.6); blinky(R, t); stand(T, 2.1, 0.4, -0.5); T.arms(2.6, 2.6); T.head.gaze(-0.4, 0.9); T.head.mood(1, 0.4); cw([0, 4.6, 0], [1, 0.8, 20], [0.5, 0.5, 21.5], prog(t, a, 2)); end(fd); badge('A HOT-AIR BALLOON!', 540, 330, 88, a + 0.4, t, {color: G}); });
  fx(tAnd0 + 0.45, 'ding', 0.7);

  /* ================= 1 hot air is weak: the envelope ================= */
  const tEnough = L(1, 'enough') - 0.05, tSo1 = L(1, 'so') - 0.05, tOften = L(1, 'often') - 0.05, tThat1 = L(1, "that's") - 0.05;
  shot('barely', L(1) - 0.05, (t, a) => { B.parts(0); const y = lerp(4.2, 1.45, ease(t, a + 0.1, 1.3)) + 0.12 * Math.sin(t * 4); put(fd, 0, y); CF.visible = true; CF.userData.f.userData.set(1.2, t); ride(); R.head.mood(-0.7, 0.2); R.head.gaze(0, -0.8); R.arms(0.2, 0.2); stand(T, 2.1, 0.4, -0.5); T.head.mood(-0.5); T.head.gaze(-0.5, 0.3); cw([0, 4.2, 0], [0.8, 0.8, 21.5], [0.5, 0.5, 20], prog(t, a, 2)); end(fd); badge('BARELY LIFTS', 540, 320, 96, a + 0.4, t, {color: RD}); cross(540, 470, spring(t, a + 0.8, 2.6, 8)); });
  fx(L(1) + 0.3, 'slide', 0.6); fx(L(1) + 0.8, 'buzz', 0.6);
  const tTwo = L(1, 'two') - 0.05;
  shot('bball', tEnough, (t, a) => { CB.position.y = 6.2 + 0.25 * Math.sin(t * 2.2) + 0.5 * ease(t, a, 3); CB.rotation.y = 0.4 * Math.sin(t * 0.8); CB.userData.clips.forEach((c, i) => { c.scale.setScalar(pop(t, tTwo + i * 0.22)); c.rotation.z = (i ? -0.3 : 0.25) + 0.15 * Math.sin(t * 3 + i); }); st.sunAt(sTeal, 0, 5, 0); cw([0, 5.2, 0], [1, 0.6, 15], [0.6, 0.4, 14], prog(t, a, 3)); end(sTeal); badge('A BASKETBALL OF HOT AIR', 540, 300, 66, a + 0.25, t); badge('LIFTS 2 PAPER CLIPS', 540, 400, 78, tTwo, t, {color: Y}); });
  fx(tEnough + 0.2, 'whoosh', 0.45); fx(tTwo, 'clips', 0.8); fx(tTwo + 0.22, 'clips', 0.7);
  const hover = (t) => 1.6 + 0.12 * Math.sin(t * 2);
  shot('enormous', tSo1, (t, a) => { const k = ease(t, a + 0.2, 1.5); B.parts(1); B.size(lerp(0.34, 1, k) * (1 + squash(t, a + 1.7, 0.04))); put(fd, 0, hover(t)); CF.visible = true; CF.userData.f.userData.set(1.3, t); ride(); R.head.mood(1, 0.6); R.head.gaze(0, 1); R.arms(2.5, 2.5); const d = lerp(15, 37, k); cw([0, lerp(3, 6.8, k), 0], [1.5, 0.5, d + 1], [1, 0.3, d], prog(t, a, 3)); end(fd); badge('ENORMOUS', 540, 300, 130, L(1, 'enormous') - 0.05, t, {color: Y}); });
  fx(tSo1 + 0.25, 'inflate', 0.8); fx(tSo1 + 0.5, 'flap', 0.6);
  shot('building', tOften, (t, a) => { B.parts(1); put(fd, 3.2, 0.4); ride(); R.head.mood(0.8); BD.visible = true; BD.position.set(-4.6, 0, -1.5); BD.scale.set(1, clamp(spring(t, a + 0.1, 1.6, 5), 0.01, 1.1), 1); cw([-0.6, 6.4, 0], [-2, 0.5, 46], [-1.2, 0.3, 44], prog(t, a, 3)); end(fd); label('7 STORIES', L(1, 'seven-story') - 0.05, t, 300, BD, [0, 11, 2], 92); });
  fx(tOften + 0.15, 'thump', 0.8); fx(L(1, 'seven-story'), 'ding', 0.5);
  shot('envname', tThat1, (t, a) => { B.parts(1); put(fd, 0, hover(t)); CF.visible = true; CF.userData.f.userData.set(1.3, t); ride(); blinky(R, t); R.head.mood(0.8); full(t, a, 0, 1.6, 35, 5.6); end(fd); label('ENVELOPE', L(1, 'envelope') - 0.05, t, 300, B.env, [0, 5.5, 4.2], 96); });
  fx(L(1, 'envelope'), 'ding', 0.55);

  /* ================= 2 the fire stays behind: burner ================= */
  const tAnd2 = L(2, 'and') - 0.05, tSo2 = L(2, 'so') - 0.05, tFeed = L(2, 'and', 2) - 0.05, tThat2 = L(2, "that's") - 0.05;
  shot('firestays', L(2) - 0.05, (t, a) => { B.parts(1); const y = lerp(1.6, 8.5, ease(t, a, tAnd2 - a + 0.3)); put(fd, 0, y); CF.visible = true; CF.userData.f.userData.set(1.2, t); ride(); R.head.gaze(0, -1); R.head.mood(-0.5, 0.3); stand(T, 2.3, 0.4, -0.4); T.arms(0.3, 2.6 + 0.3 * Math.sin(t * 9)); T.head.gaze(-0.3, 1); cw([0, 2.6, 0], [1.5, 0.3, 19], [1, 0.2, 21], prog(t, a, 2.2)); end(fd); label('FIRE STAYS HERE', a + 0.35, t, 300, CF, [0, 0.9, 0.4], 76); });
  fx(L(2) + 0.2, 'whoosh', 0.5); hum.push({name: 'fire', a: L(2) - 0.05, b: tAnd2 + 0.2, gain: 0.7});
  shot('cools', tAnd2, (t, a) => { B.parts(1); const k = ease(t, a + 0.2, tSo2 - a); put(fd, 0, lerp(8.5, 3, k)); ride(); R.head.mood(-0.8, 0.2); R.head.chill(0.7 * k); R.body.rotation.z = 0.04 * Math.sin(t * 40); R.arms(0.6, 0.6, 1, 1); full(t, a, 0, 5, 37); end(fd); badge('AIR COOLS OFF', 540, 300, 96, a + 0.3, t, {color: BLU}); lines(t, 0.4 * k, -HALF, 1); });
  fx(tAnd2 + 0.3, 'shiver', 0.6); fx(tAnd2 + 0.5, 'slide', 0.5);
  const tFire2 = L(2, 'fire', 2) - 0.05;
  shot('bring', tSo2, (t, a) => { B.parts(2); B.tanks.forEach((x) => (x.visible = false)); put(fd, 0, 2); B.burner.scale.setScalar(pop(t, a + 0.15)); burn(t, tFire2, tFeed + 1); ride(); R.head.gaze(0.2, 1); R.head.mood(0.9, 0.4); R.arms(0.3, 2.7); close(t, a, 0, 2, 10.5, 2.1); end(fd); badge('BRING THE FIRE', 540, 300, 96, tFire2, t, {color: Y}); });
  fx(tSo2 + 0.15, 'snap', 0.8); fx(tFire2, 'lighter', 0.8); fx(tFire2 + 0.08, 'burner', 0.8);
  shot('propane', tFeed, (t, a) => { B.parts(2); put(fd, 0, 2); B.tanks.forEach((x, i) => x.scale.setScalar(pop(t, a + 0.15 + i * 0.2))); burn(t, L(2, 'propane') + 0.1, tThat2 + 1, 1); ride(R, 0.62, 0); R.head.mood(0.8); blinky(R, t); cw([0, 2.9, 0], [2.6, 1.8, 8.5], [2.1, 1.5, 7.8], prog(t, a, 2)); end(fd); label('PROPANE', L(2, 'propane') - 0.05, t, 300, B.tanks[1], [0, 0.6, 0], 92); });
  fx(tFeed + 0.15, 'snap', 0.7); fx(tFeed + 0.35, 'snap', 0.6); fx(L(2, 'propane') + 0.1, 'burner', 0.6);
  shot('burnername', tThat2, (t, a) => { B.parts(2); put(fd, 0, lerp(3, 6, ease(t, a, 2.5))); burn(t, a + 0.1, a + 1.5); ride(); R.head.mood(1, 0.4); R.arms(2.5, 2.5); close(t, a, 0, B.G.position.y, 12, 2.4); end(fd); label('BURNER', L(2, 'burner') - 0.05, t, 300, B.burner, [0, 0.3, 0.3], 100); });
  fx(tThat2 + 0.1, 'burner', 0.85); fx(L(2, 'burner'), 'ding', 0.5);

  /* ================= 3 flame under nylon: skirt ================= */
  const tSo3 = L(3, 'so') - 0.05, tFf = L(3, 'firefighters') - 0.25, tThat3 = L(3, "that's", 2) - 0.05;
  const mouthCam = (t, a, y) => cw([0, y + 3.5, 0], [2.4, -1.6, 11.5], [1.9, -1.3, 10.6], prog(t, a, 2.5));
  shot('flame', L(3) - 0.05, (t, a) => { B.parts(2); put(fd, 0, 5); B.fire(1.7 + 0.2 * Math.sin(t * 9), t); ride(); R.head.gaze(0, 1); R.head.mood(-0.8, 0.5); mouthCam(t, a, 5); cloudOf(smoke, fd, t, [0.9, 5 + MOUTH + 0.1, 0.5], 1.4, 1.4, 0.3, 0.8); end(fd); badge('THIN NYLON!', 540, 300, 100, L(3, 'thin') - 0.05, t, {color: RD}); cross(540, 450, spring(t, L(3, 'nylon'), 2.6, 8)); });
  fx(L(3) + 0.1, 'burner', 0.9); fx(L(3, 'nylon'), 'buzz', 0.6);
  shot('ring', tSo3, (t, a) => { B.parts(3); put(fd, 0, 5); const tr = L(3, 'ring') - 0.05; B.skirt.scale.setScalar(pop(t, tr)); B.skirt.visible = t > tr; B.lay(1, 0); burn(t, tr + 0.5, tFf + 1, 1.5); ride(); R.head.gaze(0, 1); R.head.mood(0.8); mouthCam(t, a, 5); end(fd); tickm(540, 420, spring(t, tr + 0.6, 2.6, 8)); });
  fx(L(3, 'ring') - 0.05, 'pop', 0.8); fx(L(3, 'ring') + 0.5, 'burner', 0.7);
  shot('ffighter', tFf, (t, a) => { stand(F, 0.5, 0, -0.25, 1.9, sOrange); F.arms(0.5, 0.5, 1.2, 1.2); F.head.mood(0.9); blinky(F, t); F.head.gaze(-0.6, 0); FL.visible = true; FL.position.set(-2.4, 0.2, 0.8); FL.rotation.z = -0.5; FL.userData.set(1.2 + 0.15 * Math.sin(t * 8), t); st.sunAt(sOrange, 0, 3, 0); cw([-0.3, 2.7, 0], [0.8, 0.5, 13.5], [0.4, 0.3, 12.5], prog(t, a, 2.5)); end(sOrange); badge('FIREFIGHTER FABRIC', 540, 300, 80, a + 0.3, t, {color: Y}); tickm(840, 700, spring(t, a + 0.9, 2.6, 8), 50); });
  fx(tFf + 0.2, 'burner', 0.5); fx(tFf + 0.9, 'ding', 0.5);
  shot('skirtname', tThat3, (t, a) => { B.parts(3); put(fd, 0, 5); burn(t, a + 0.2, a + 1.4, 1.4); ride(); R.head.mood(1, 0.3); R.arms(2.5, 0.3); cw([0, 8.3, 0], [3, -0.6, 13], [2.4, -0.4, 12], prog(t, a, 2.5)); end(fd); label('SKIRT', L(3, 'skirt') - 0.05, t, 300, B.skirt, [0, -0.45, 1.05], 104); });
  fx(L(3, 'skirt'), 'ding', 0.55);

  /* ================= 4 cold inflation ================= */
  const tNot = L(4, 'not') - 0.05, tWith = L(4, 'with', 2) - 0.05, tYou4 = L(4, 'you', 2) - 0.05, tThat4 = L(4, "that's") - 0.05, tThen = L(4, 'then') - 0.05, tUp4 = L(4, 'and', 2) - 0.05;
  const LX = -5.5, laid = (k) => { B.parts(3); put(fd, LX, 0.75, -HALF); B.lay(k, 1); };
  const layCam = (t, a) => cw([1, 2, 0], [1, 9, 36], [0.5, 8, 34], prog(t, a, 3));
  shot('howfill', L(4) - 0.05, (t, a) => { laid(0.07); stand(R, -8.2, 1.2, 0.6, 0.8); R.arms(0.2, 2.9, 0, 0.4); R.head.mood(-0.4); R.head.g.rotation.z = 0.2; R.head.gaze(0.7, 0); layCam(t, a); end(fd); badge('?', 540, 330, 190, a + 0.5, t, {color: Y}); });
  fx(L(4) + 0.1, 'flap', 0.6); fx(L(4) + 0.5, 'pop', 0.6);
  shot('notfire', tNot, (t, a) => { laid(0.07); stand(R, -1.4, 1.6, -0.7, 0.8); R.arms(0.2, 1.4, 0, 1.2); R.head.mood(-0.6, 0.3); MT.visible = true; MT.position.set(-2.15, 0.9, 1.55); MT.userData.set(1 + 0.2 * Math.sin(t * 9), t); cw([-2.6, 1.2, 0], [1.5, 3, 12.5], [1, 2.6, 11.5], prog(t, a, 2)); end(fd); badge('NOT WITH FIRE', 540, 300, 96, a + 0.15, t, {color: RD}); cross(540, 450, spring(t, a + 0.5, 2.6, 8)); });
  fx(tNot + 0.5, 'buzz', 0.7);
  const fanOn = (t) => { FN.visible = true; FN.position.set(LX - 1.2, 0, 1.9); FN.rotation.y = -0.45; FN.userData.rot.rotation.x = t * 30; };
  shot('fanin', tWith, (t, a) => { laid(0.07); fanOn(t); FN.scale.setScalar(pop(t, a + 0.1)); stand(R, LX - 2.6, 2.6, 0.9, 0.8); R.arms(2.6, 2.6); R.head.mood(1, 0.6); cw([LX + 0.3, 1.3, 0.8], [-0.5, 2.6, 12], [-0.2, 2.2, 11], prog(t, a, 2)); end(fd); badge('A FAN!', 540, 300, 150, a + 0.3, t, {color: G}); });
  fx(tWith + 0.1, 'pop', 0.9); hum.push({name: 'fan', a: tWith + 0.2, b: tThen + 0.3, gain: 0.55});
  const blowK = (t) => lerp(0.07, 0.92, ease(t, tYou4 + 0.9, tThat4 - tYou4 - 0.2));
  shot('blow', tYou4, (t, a) => { laid(blowK(t) * (1 + 0.02 * Math.sin(t * 7))); fanOn(t); stand(R, LX - 2.6, 2.6, 0.9, 0.8); R.head.mood(0.8); blinky(R, t); layCam(t, a); end(fd); lines(t, 0.45, 0, 1); badge('BLOW IT UP COLD', 540, 300, 84, L(4, 'blow') - 0.05, t, {color: BLU}); });
  fx(tYou4 + 0.9, 'inflate', 0.7); fx(tYou4 + 1.2, 'flap', 0.7);
  shot('coldname', tThat4, (t, a) => { laid(lerp(blowK(t), 1, ease(t, a, 1)) * (1 + 0.015 * Math.sin(t * 7))); fanOn(t); stand(R, LX - 2.6, 2.6, 0.9, 0.8); R.arms(0.3, 2.5); R.head.mood(1, 0.3); cw([2, 3, 0], [-9, 5, 31], [-8, 4.5, 30], prog(t, a, 2.5)); end(fd); label('COLD INFLATION', L(4, 'cold', 2) - 0.05, t, 300, B.env, [0, 6, 2], 84); });
  fx(L(4, 'cold', 2), 'ding', 0.55);
  shot('stands', tThen, (t, a) => { const k = ease(t, tUp4, 1.3), tl = L(4, 'light') - 0.05; B.parts(3); put(fd, lerp(LX, -1, k), lerp(0.75, 0, k), -HALF * (1 - k)); B.lay(1, 1 - k); burn(t, tl, tl + 2.6, 1.5); stand(R, LX - 2.6, 2.6, 0.9, 0.8); R.arms(2.6, 2.6); R.head.mood(1, 0.5); R.head.gaze(0.5, lerp(0, 1, k)); cw([lerp(1, -1, k), lerp(2, 6, k), 0], [1, lerp(9, 1, k), 37], [0.5, lerp(8, 0.6, k), 36], prog(t, a, 3)); end(fd); badge('IT STANDS UP', 540, 300, 96, tUp4 + 0.5, t, {color: G}); });
  fx(L(4, 'light') - 0.05, 'lighter', 0.8); fx(L(4, 'light'), 'burner', 0.9); fx(tUp4 + 0.2, 'flap', 0.6); fx(tUp4 + 1.2, 'ding', 0.5);

  /* ================= 5 flying; how do you come down? ================= */
  const tHeat = L(5, 'heat') - 0.05, tSo5 = L(5, 'so') - 0.05;
  hum.push({name: 'wind', a: L(5) - 0.05, b: L(6, 'but'), gain: 0.5});
  shot('flying', L(5) - 0.05, (t, a) => { B.parts(3); sky((t - a) * 2.5, 0); R.head.mood(1, 0.3); R.arms(2.4, 2.4); blinky(R, t); B.G.position.y = SKY + 0.25 * Math.sin(t * 1.6); full(t, a, 0, SKY, 37); end(sk); badge("YOU'RE FLYING!", 540, 300, 96, a + 0.3, t, {color: G}); });
  fx(L(5), 'whoosh', 0.5);
  shot('climb', tHeat, (t, a) => { B.parts(3); const k = ease(t, a + 0.5, 2.2); sky((t - a) * 2.5 + 6, k * 13); burn(t, a + 0.1, tSo5 - 0.3, 1.5); R.head.mood(1, 0.5); R.head.gaze(0, 1); upA.visible = true; upA.position.set(5.3, SKY + 3 + 1.2 * Math.sin(t * 5), 0); full(t, a, 0, SKY, 38); end(sk); badge('CLIMB', 540, 300, 130, L(5, 'climb') - 0.05, t, {color: G}); });
  fx(tHeat + 0.1, 'burner', 0.9);
  shot('howdown', tSo5, (t, a) => { B.parts(3); sky(30 + (t - a) * 2, 13); R.head.mood(-0.5, 0.2); R.head.gaze(0.3, -1); R.head.g.rotation.x = 0.35; R.arms(0.3, 0.3); close(t, a, 0, SKY, 9.5); end(sk); badge('HOW DO YOU', 540, 270, 80, a + 0.2, t); badge('COME DOWN?', 540, 380, 116, L(5, 'come') - 0.05, t, {color: Y}); });
  fx(tSo5 + 0.3, 'pop', 0.6);

  /* ================= 6 waiting is too slow ================= */
  const tBut6 = L(6, 'but') - 0.05, tAnd6 = L(6, 'and') - 0.05;
  const clock = (x, y, r, k, t) => { if (k < 0.02) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.fillStyle = '#fff'; ctx.strokeStyle = '#343150'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.stroke(); ctx.lineCap = 'round'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(t * 5) * r * 0.75, -Math.cos(t * 5) * r * 0.75); ctx.stroke(); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(t * 0.6) * r * 0.5, -Math.cos(t * 0.6) * r * 0.5); ctx.stroke(); ctx.restore(); };
  shot('wait', L(6) - 0.05, (t, a) => { B.parts(3); sky(36 + (t - a) * 2, 13); R.head.mood(-0.2); R.head.blink(0.55); R.head.g.rotation.z = 0.25; R.arms(0.2, 1.9, 0, 1.3); cw([0, SKY + 1.75, 0], [-1.6, 0.9, 10.5], [-1.2, 0.6, 9.5], prog(t, a, 2.5)); end(sk); clock(540, 340, 120, pop(t, a + 0.3), t); badge('WAIT...', 540, 540, 80, a + 0.5, t); });
  fx(L(6) + 0.3, 'tick', 0.6); fx(L(6) + 0.8, 'tick', 0.6); fx(L(6) + 1.3, 'tick', 0.6);
  shot('sliding', tBut6, (t, a) => { B.parts(3); const x = lerp(-9, 12, prog(t, a, 4.6)); put(fd, x, 9); ride(); R.head.mood(-0.8, 0.5); R.head.gaze(-0.8, -0.8); R.arms(2.2, 0.3); PD.visible = true; PD.position.set(0, 0.03, 0); cw([x * 0.6, 5, 0], [-3, 16, 40], [-3, 15, 39], prog(t, a, 3)); end(fd); label('LANDING FIELD', tAnd6, t, 300, PD, [0, 0.2, 0], 80); badge('TOO SLOW!', 540, 520, 96, L(6, 'right') - 0.05, t, {color: RD}); lines(t, 0.35, 0, -1); });
  fx(tBut6 + 0.2, 'whoosh', 0.6); fx(L(6, 'right'), 'buzz', 0.6); hum.push({name: 'wind', a: tBut6, b: L(7, 'yes'), gain: 0.5});

  /* ================= 7 the hole in the top ================= */
  const tHole = L(7, 'hole') - 0.05, tYes = L(7, 'yes') - 0.05, tAnd7 = L(7, 'and') - 0.05, tAir7 = L(7, 'air') - 0.3;
  shot('hole', L(7) - 0.05, (t, a) => { B.parts(3); sky(50 + (t - a) * 2, 13); const k = prog(t, tHole, 0.6); B.dark.visible = t > tHole; B.cap.position.x = k * 6; B.cap.position.y = CAPY + k * (3 - k * 5); B.cap.rotation.z = -k * 3; B.cap.visible = k < 1; above(t, a, SKY); end(sk); label('A HOLE', tHole + 0.15, t, 300, B.dark, [0, 0, 0], 110); });
  fx(tHole, 'pop', 0.9); fx(tHole + 0.05, 'tear', 0.7);
  shot('yestop', tYes, (t, a) => { B.parts(3); sky(56 + (t - a) * 2, 13); R.head.mood(-0.6, 0.8); R.head.gaze(0, 1); R.head.g.rotation.x = -0.45; R.arms(2.2, 2.2, 0.6, 0.6); close(t, a, 0, SKY, 8.5); end(sk); badge('IN THE TOP?!', 540, 310, 110, a + 0.2, t, {color: Y, rot: -0.04}); });
  fx(tYes + 0.2, 'boing', 0.6);
  const topCam = (t, a, o = [0, 0, 0]) => { st.sunAt(sPurple, 0, 7, 0); cw([0, 6.9, 0], add([1.5, 1.5, 19], o), add([1, 1.2, 18], o), prog(t, a, 3)); };
  shot('plug', tAnd7, (t, a) => { const tc = L(7, 'circle') - 0.2; bt.set(1.7 * (1 - ease(t, a + 0.3, tc - a + 0.2)) - squash(t, tc + 0.3, 0.08)); topCam(t, a); end(sPurple); label('CIRCLE OF FABRIC', tc, t, 300, bt.d, [0, 0.3, 1.2], 80); });
  fx(tAnd7 + 0.4, 'flap', 0.6); fx(L(7, 'circle') + 0.25, 'thump', 0.7);
  shot('pressure', tAir7, (t, a) => { bt.set(-0.05 * Math.abs(Math.sin(t * 6))); bt.ups.forEach((u, i) => { u.visible = true; u.scale.setScalar(pop(t, a + 0.15 + i * 0.1)); u.position.y = -3.6 + 0.35 * Math.sin(t * 6 + i); }); topCam(t, a, [-2.5, -0.5, -1]); end(sPurple); badge('AIR PRESSURE', 540, 270, 92, a + 0.3, t, {color: G}); badge('HOLDS IT SHUT', 540, 380, 92, L(7, 'holds') - 0.05, t); tickm(540, 520, spring(t, L(7, 'shut'), 2.6, 8)); });
  fx(tAir7 + 0.2, 'whoosh', 0.5); fx(L(7, 'shut'), 'ding', 0.6);

  /* ================= 8 the parachute valve ================= */
  const tThe8 = L(8, 'the') - 0.05, tHot8 = L(8, 'hot') - 0.05, tAnd8 = L(8, 'and') - 0.05, tLet = L(8, 'let') - 0.05, tThat8 = L(8, "that's") - 0.05;
  shot('pull', L(8) - 0.05, (t, a) => { B.parts(4); sky(60 + (t - a) * 2, 13); const k = ease(t, a + 0.35, 0.4); B.vent(k); R.root.position.x = 0; R.arms(0.2, lerp(2.7, 1.3, k), 0, 0.5); R.head.gaze(0.6, 0.6); R.head.mood(0.5, 0.2); cw([0.2, SKY + 2, 0], [1.6, 0.6, 9], [1.2, 0.4, 8.2], prog(t, a, 2)); end(sk); badge('PULL!', 540, 310, 140, a + 0.35, t, {color: Y}); });
  fx(L(8) + 0.3, 'rope', 0.9);
  shot('drops', tThe8, (t, a) => { bt.set(ease(t, L(8, 'drops') - 0.15, 0.4)); topCam(t, a, [2, 0, 0]); end(sPurple); badge('THE CIRCLE DROPS', 540, 300, 84, L(8, 'drops') - 0.1, t); });
  fx(L(8, 'drops') - 0.1, 'slide', 0.6);
  const escape = (t) => bt.puffs.forEach((p, i) => { const u = (t * 0.9 + i / 7) % 1, s = i % 2 ? 1 : -1; p.visible = true; p.position.set(s * lerp(1.6, 1.25, Math.min(1, u * 2)) + s * Math.max(0, u - 0.5) * 2.4, lerp(-2.6, 3.4, u), 0.6); p.scale.setScalar(0.9 + u * 1.3); p.material.opacity = 0.85 * (1 - u * u); });
  shot('escapes', tHot8, (t, a) => { bt.set(1); escape(t); topCam(t, a, [-1.5, 1.5, 2]); end(sPurple); badge('HOT AIR OUT', 540, 300, 100, a + 0.15, t, {color: Y}); });
  hum.push({name: 'hissout', a: tHot8, b: tLet, gain: 0.7});
  shot('sink', tAnd8, (t, a) => { B.parts(4); const k = ease(t, a + 0.2, 2); sky(64 + (t - a) * 2, 13 - k * 11); B.vent(1); hotOut(sk, t); R.head.mood(0.9, 0.3); R.head.gaze(0, -0.6); dnA.visible = true; dnA.position.set(5.3, SKY + 8 - 1.2 * Math.sin(t * 5), 0); full(t, a, 0, SKY, 38); end(sk); badge('SINK', 540, 300, 140, L(8, 'sink') - 0.05, t, {color: G}); });
  shot('seals', tLet, (t, a) => { const ts = L(8, 'seals') - 0.15; bt.set(1 - clamp(spring(t, ts, 2.2, 7), 0, 1.08)); topCam(t, a, [0, -1, -1]); end(sPurple); badge('LET GO', 540, 300, 100, a + 0.1, t); tickm(540, 450, spring(t, ts + 0.3, 2.6, 8)); });
  fx(L(8, 'seals') - 0.1, 'thump', 0.7); fx(L(8, 'seals') + 0.2, 'ding', 0.5);
  shot('valvename', tThat8, (t, a) => { B.parts(4); sky(70 + (t - a) * 2, 2); B.vent(0.5 + 0.5 * Math.sin((t - a) * 4)); above(t, a, SKY); end(sk); label('PARACHUTE VALVE', L(8, 'parachute') - 0.05, t, 300, B.disc, [0, 0.2, 0], 84); });
  fx(L(8, 'parachute'), 'ding', 0.6);

  /* ================= 9 no steering wheel ================= */
  const tA9 = L(9, 'a') - 0.05, tSo9 = L(9, 'so') - 0.05;
  hum.push({name: 'wind', a: L(9) - 0.05, b: L(11, 'so'), gain: 0.5});
  shot('nowheel', L(9) - 0.05, (t, a) => { B.parts(4); sky(76 + (t - a) * 2, 2); const tn = L(9, 'no') + 0.2, k = prog(t, tn, 0.8); B.basket.add(SW); SW.visible = true; SW.scale.setScalar(0.6); SW.position.set(0, 0.95 + k * 1.2 - k * k * 4, 0.85 + k * 1.5); SW.rotation.set(-0.35 - k * 4, 0, k * 2); R.root.position.x = 0; R.arms(0.9, 0.9, 1.3, 1.3); R.head.mood(k > 0 ? -0.7 : 0.6, k > 0 ? 0.5 : 0); R.head.gaze(0, k > 0 ? -0.8 : 0); close(t, a, 0, SKY, 8.5); end(sk); badge('NO STEERING WHEEL', 540, 300, 80, tn - 0.2, t, {color: RD}); cross(540, 440, spring(t, tn + 0.2, 2.6, 8)); });
  fx(L(9, 'no') + 0.2, 'snap', 0.8); fx(L(9, 'no') + 0.45, 'buzz', 0.6);
  shot('windgoes', tA9, (t, a) => { B.parts(4); sky(80 + (t - a) * 9, 2); B.G.rotation.z = -0.05 + 0.02 * Math.sin(t * 2); R.head.mood(-0.2); R.arms(0.3, 0.3); full(t, a, 0, SKY, 39); end(sk); lines(t, 0.6, 0, 1); badge('GOES WHERE', 540, 260, 84, a + 0.5, t); badge('THE WIND GOES', 540, 370, 96, L(9, 'wind') - 0.05, t, {color: Y}); });
  fx(tA9 + 0.3, 'whoosh', 0.6);
  shot('howturn', tSo9, (t, a) => { B.parts(4); sky(110 + (t - a) * 9, 2); R.root.position.x = 0; R.arms(0.3, 1.7 + 0.2 * Math.sin(t * 9)); R.head.gaze(-0.9, 0); R.head.mood(-0.5, 0.3); close(t, a, 0, SKY, 9); end(sk); lines(t, 0.4, 0, 1); badge('HOW DO YOU TURN?', 540, 310, 88, a + 0.25, t, {color: Y}); });
  fx(tSo9 + 0.3, 'pop', 0.6);

  /* ================= 10 wind layers ================= */
  const tSo10 = L(10, 'so') - 0.05, tAnd10 = L(10, 'and') - 0.05, HI = 2.5, LO = -9, MID = -3;
  const layers = (t, k1 = 1, k2 = 1) => { hiA.forEach((h, i) => { h.visible = true; h.scale.setScalar(Math.max(0.01, k1)); h.position.set(((t * 5 + i * 21) % 42) - 27, HI + 7 + (i ? 3.4 : -3.4), -7); }); loA.forEach((h, i) => { h.visible = true; h.scale.setScalar(Math.max(0.01, k2)); h.position.set(27 - ((t * 5 + i * 21) % 42), LO + 7 + (i ? 3.4 : -3.4), -7); }); };
  const farCam = (t, a) => cw([0, 1.5, 0], [0, 0, 82], [0, 0, 80], prog(t, a, 4));
  shot('layers', L(10) - 0.05, (t, a) => { B.parts(4); sky(0, 2, 0, MID); const t1 = L(10, 'different') - 0.05, t2 = L(10, 'different', 2) - 0.05; layers(t, pop(t, t1), pop(t, t2)); farCam(t, a); end(sk); badge('WIND UP HIGH', 540, 215, 76, t1, t, {color: Y}); if (t > t2) O.pill('WIND DOWN LOW', 540, 1210, 60, {scale: pop(t, t2)}); });
  fx(L(10, 'different') - 0.05, 'whoosh', 0.6); fx(L(10, 'different', 2) - 0.05, 'whoosh', 0.6);
  shot('climbway', tSo10, (t, a) => { B.parts(4); const k = ease(t, a + 0.1, 1.1), tw = L(10, 'to') - 0.05, x = 8 * ease(t, tw, tAnd10 - tw + 0.3); sky(0, 2, x, lerp(MID, HI, k)); burn(t, a + 0.1, a + 1.1, 1.5); layers(t); farCam(t, a); end(sk); badge('CLIMB', 540, 215, 110, a + 0.2, t, {color: Y}); });
  fx(tSo10 + 0.1, 'burner', 0.8);
  shot('sinkway', tAnd10, (t, a) => { B.parts(4); const k = ease(t, a + 0.1, 1.2), tw = L(10, 'to', 2) - 0.05, x = lerp(8, -6, ease(t, tw, 1.8)); sky(0, 2, x, lerp(HI, LO, k)); B.vent(k < 1 ? 1 : 0); layers(t); farCam(t, a); end(sk); badge('SINK', 540, 215, 110, a + 0.2, t, {color: '#d9c4ff'}); });
  fx(tAnd10 + 0.1, 'hissout', 0.6);

  /* ================= 11 chase crew ================= */
  const tSo11 = L(11, 'so') - 0.05, tTo11 = L(11, 'to') - 0.05, tCrew = L(11, "that's") - 0.05, tJob = L(11, "that's", 2) - 0.05;
  shot('noback', L(11) - 0.05, (t, a) => { B.parts(4); const x = 4 + (t - a) * 1.6; put(fd, x, 9); ride(); R.head.gaze(-1, -0.4); R.head.mood(-0.4); PIN.visible = true; PIN.position.set(-13, 0, 0); PIN.scale.setScalar(1.6); cw([-3, 6.5, 0], [0, 2, 52], [0, 1.6, 50], prog(t, a, 3)); end(fd); label('START', a + 0.2, t, 300, PIN, [0, 3.7, 0], 80); lines(t, 0.4, 0, 1); badge("CAN'T FLY BACK", 540, 520, 80, L(11, 'flying') - 0.05, t, {color: RD}); });
  fx(L(11, 'flying'), 'buzz', 0.6);
  const trX = (t) => -8 + (t - tSo11) * 6.5;
  const trk = (x, t) => { TR.visible = true; TR.position.set(x, 0, 5.2); TR.userData.roll(x / 0.36); TR.position.y = 0.03 * Math.sin(t * 30); };
  shot('truck', tSo11, (t, a) => { B.parts(4); const x = trX(t); put(fd, x + 3.5, 6.5 + 0.3 * Math.sin(t * 2)); B.G.position.z = -6; ride(); trk(x, t); cloudOf(dust, fd, t, [x - 5.4, 0.2, 5.2], 2.2, 1, 0.6, 1.1); cw([x + 1.5, 6.5, 2], [3, -1, 30], [2.4, -0.8, 29], prog(t, a, 2.5)); end(fd); lines(t, 0.35, 0, -1); badge('A TRUCK CHASES YOU', 540, 300, 80, L(11, 'truck') - 0.05, t, {color: Y}); });
  hum.push({name: 'truck', a: tSo11, b: tTo11 + 0.4, gain: 0.7}); fx(L(11, 'truck') + 0.3, 'horn', 0.5);
  const parked = (t) => { const x = trX(tTo11); trk(x, 0); TR.position.y = 0; stand(T, x + 3, 6.4, 0.3, 0.8); T.arms(2.6 + 0.25 * Math.sin(t * 9), 2.6 - 0.25 * Math.sin(t * 9)); T.head.gaze(0.2, 1); T.head.g.rotation.x = -0.4; T.head.mood(1, 0.5); return x; };
  shot('pickup', tTo11, (t, a) => { B.parts(4); const x = parked(t); put(fd, x + 4, lerp(9, 6, ease(t, a, 3))); B.G.position.z = -4; ride(); R.arms(2.6, 0.3); R.head.gaze(-0.5, -0.8); cw([x + 2, 3.6, 3], [-3, -1.6, 19], [-2.4, -1.3, 18], prog(t, a, 2.5)); end(fd); });
  fx(tTo11 + 0.1, 'brake', 0.6);
  shot('crewname', tCrew, (t, a) => { B.parts(4); const x = parked(t); put(fd, x + 4, 5.5); B.G.position.z = -4; ride(); cw([x + 0.5, 2.2, 5.5], [3.5, 1.6, 15], [3, 1.3, 14], prog(t, a, 2.5)); end(fd); label('CHASE CREW', L(11, 'chase') - 0.05, t, 300, TR, [0.4, 1.8, 0.6], 96); });
  fx(L(11, 'chase'), 'ding', 0.55);
  shot('job', tJob, (t, a) => { stand(T, 0, 0, 0, 2.1, sBlue); T.arms(0.3, 2.3, 0, 0.6); T.head.mood(1, 0.4); T.head.blink(t > a + 0.9 && t < a + 1.15 ? 1 : 0); st.sunAt(sBlue, 0, 3, 0); cw([0, 3.4, 0], [0.6, 0.4, 12], [0.3, 0.3, 11], prog(t, a, 2)); end(sBlue); O.pill('REAL JOB', 540, 320, 100, {scale: pop(t, L(11, 'real') - 0.05), rot: -0.04}); });
  fx(L(11, 'real') - 0.05, 'thump', 0.8);

  /* ================= 12 landing: wicker ================= */
  const tIn = L(12, 'in') - 0.05, tHit = L(12, 'hit'), tTip = L(12, 'tip'), tDrag = L(12, 'drag'), tSo12 = L(12, 'so') - 0.05, tWhich = L(12, 'which') - 0.05;
  const lx = (t) => -16 + (t - L(12)) * 5 - 6 * ease(t, tTip, 3) * 0.6;
  shot('nobrakes', L(12) - 0.05, (t, a) => { B.parts(4); const x = lx(t), y = lerp(3.2, 0.9, prog(t, a, tHit - a)); put(fd, x, y, -0.06); ride(); R.head.mood(-0.9, 0.6); R.arms(1.2, 1.2, 1.2, 1.2); R.head.gaze(0.8, -0.5); cw([x + 1.5, 2.6, 0], [2, 1, 17], [1.6, 0.8, 16], prog(t, a, 2)); end(fd); lines(t, 0.6, 0, -1); badge('NO BRAKES', 540, 300, 110, L(12, 'no') - 0.05, t, {color: RD}); });
  hum.push({name: 'wind', a: L(12) - 0.05, b: tSo12, gain: 0.6});
  shot('hit', tIn, (t, a) => { B.parts(4); const x = lx(t), k = ease(t, tTip - 0.1, 0.5), y = t < tHit ? lerp(3.2, 0, prog(t, L(12) - 0.05, tHit - L(12) + 0.05)) : Math.abs(squash(t, tHit, 0.5)); put(fd, x, y + 0.42 * k, -0.06 - 0.5 * k); B.basket.rotation.z = -0.35 * k; ride(); R.head.mood(-1, 0.8); R.arms(2.7, 2.7); R.body.rotation.z = 0.2 * k; if (t > tDrag - 0.1) cloudOf(dust, fd, t, [x - 0.6, 0.2, 0.6], 2.4, 1.2, 1.2, 1.3); cw([x + 1, 2.6, 0], [1, 1.6, 18], [0.6, 1.3, 17], prog(t, a, 3), t > tHit && t < tHit + 0.3 ? 0.12 : 0, t); end(fd); badge('HIT', 300, 300, 100, tHit - 0.05, t, {color: RD, rot: -0.08}); badge('TIP', 540, 300, 100, tTip - 0.05, t, {color: RD}); badge('DRAG', 800, 300, 100, tDrag - 0.05, t, {color: RD, rot: 0.08}); });
  fx(tHit, 'thud', 0.9); fx(tTip, 'creak', 0.8); hum.push({name: 'scrape', a: tDrag - 0.05, b: tSo12 + 0.1, gain: 0.8});
  shot('wicker', tSo12, (t, a) => { BB.position.y = 0.6 + 0.1 * Math.sin(t * 2); BB.rotation.y = -0.5 + 0.25 * ease(t, a, 3); st.sunAt(sGreen, 0, 2, 0); cw([0, 3.2, 0], [1, 2.2, 22], [0.6, 1.8, 21], prog(t, a, 2.5)); end(sGreen); label('WICKER', L(12, 'wicker') - 0.05, t, 300, BB.userData.b, [0, 0.4, 1.7], 110); });
  fx(tSo12 + 0.2, 'creak', 0.7); fx(L(12, 'wicker'), 'ding', 0.55);
  const bump = (t, ts) => ts.reduce((s, x) => s + squash(t, x, 0.22), 0);
  shot('flexes', tWhich, (t, a) => { const t1 = L(12, 'flexes'), t2 = L(12, 'bumps'), s = bump(t, [t1, t2]); const y = t < t1 ? lerp(3, 0, prog(t, a, t1 - a) ** 2) : t < t2 ? 1.6 * Math.sin(PI * prog(t, t1, t2 - t1)) : 0; BB.position.y = y; BB.rotation.y = -0.25; BB.scale.set(1 + s, 1 - s, 1 + s); BB.rotation.z = 0.2 * s; st.sunAt(sGreen, 0, 2, 0); cw([0, 3.6, 0], [-1, 1.8, 23], [-0.6, 1.5, 22], prog(t, a, 2.5)); end(sGreen); badge('IT FLEXES', 540, 300, 110, t1 - 0.05, t, {color: G}); tickm(540, 450, spring(t, t2 + 0.1, 2.6, 8)); });
  fx(L(12, 'flexes'), 'thud', 0.7); fx(L(12, 'flexes') + 0.05, 'creak', 0.8); fx(L(12, 'bumps'), 'thud', 0.6); fx(L(12, 'bumps') + 0.05, 'boing', 0.5);

  /* ================= 13 pull it all the way ================= */
  const tThe13 = L(13, 'the', 2) - 0.05, tAnd13 = L(13, 'and', 2) - 0.05, tPull13 = L(13, 'pull') - 0.05;
  shot('touchdown', L(13) - 0.05, (t, a) => { B.parts(4); const y = Math.max(0, lerp(1.2, 0, prog(t, a, 0.6))) + Math.abs(squash(t, a + 0.6, 0.15)); put(fd, 0, y); const k = ease(t, tPull13, 0.5); B.vent(k); ride(R, 0.62, 0); R.arms(0.2, lerp(2.7, 1.0, k), 0, 0.5); R.head.mood(0.8, 0.3); R.head.gaze(0.5, 0.8); cw([0.2, 2.2, 0], [1.8, 0.8, 11], [1.3, 0.5, 10], prog(t, a, 2.5)); end(fd); badge('ALL THE WAY', 540, 300, 100, L(13, 'all') - 0.05, t, {color: Y}); });
  fx(L(13) + 0.55, 'thud', 0.6); fx(tPull13, 'rope', 0.9);
  shot('opens', tThe13, (t, a) => { B.parts(4); put(fd, 0, 0); B.vent(1 + 0.8 * ease(t, a, 0.6)); hotOut(fd, t, 1.6); cw([0, 13.8, 0], [5, 19, 17], [4, 18, 15.5], prog(t, a, 3)); end(fd); badge('OPENS WIDE', 540, 300, 100, L(13, 'opens') - 0.05, t, {color: Y}); });
  hum.push({name: 'hissout', a: tThe13, b: tAnd13 + 1.2, gain: 0.8});
  shot('liesdown', tAnd13, (t, a) => { B.parts(4); const tl = L(13, 'lies') - 0.2, k = ease(t, tl, 1.4); put(fd, -3, 0.75 * k, -HALF * k); B.vent(1.8); B.lay(lerp(1, 0.14, ease(t, tl + 0.5, 1.4)), k); stand(R, -5.4, 1.6, 0.5, 0.8); R.arms(2.6, 2.6); R.head.mood(1, 0.5); const x = lerp(-22, -9.5, ease(t, a, 1.6)); trk(x, t); TR.position.z = 4; cw([1, 2.5, 0], [1, 8, 37], [0.5, 7, 35.5], prog(t, a, 3)); end(fd); tickm(540, 380, spring(t, tl + 1.5, 2.6, 8)); });
  fx(L(13, 'lies') - 0.1, 'flap', 0.8); fx(L(13, 'lies') + 1.1, 'thud', 0.5); fx(L(13, 'lies') + 1.4, 'ding', 0.5);

  /* ================= 14 recap + loop ================= */
  const tR2 = L(14, 'fire') - 0.35, tR3 = L(14, 'basket') - 0.35, tR4 = L(14, 'and') - 0.05, tAgain = L(14, 'and', 2) - 0.05;
  shot('recap1', L(14) - 0.05, (t, a) => { B.parts(4); put(fd, 3.4, 0.5); ride(); BD.visible = true; BD.position.set(-4.4, 0, -1.5); BD.scale.set(1, 1, 1); cw([-0.4, 6, 0], [4, -3, 45], [3, -2.6, 44], prog(t, a, 2)); end(fd); O.pill('A BAG AS TALL AS A BUILDING', 540, 290, 58, {scale: pop(t, a + 0.1)}); });
  fx(L(14), 'pop', 0.7);
  shot('recap2', tR2, (t, a) => { B.parts(4); sky(140 + (t - a) * 3, 6); burn(t, a + 0.15, a + 1.4, 1.5); R.head.gaze(0, 1); R.head.mood(1, 0.4); R.arms(0.3, 2.6); close(t, a, 0, SKY, 11, 2.3); end(sk); O.pill('A FIRE YOU CARRY', 540, 290, 72, {scale: pop(t, a + 0.1)}); });
  fx(tR2 + 0.15, 'burner', 0.8);
  shot('recap3', tR3, (t, a) => { const s = bump(t, [a + 0.35]); BB.position.y = t < a + 0.35 ? lerp(2.4, 0, prog(t, a, 0.35) ** 2) : 0; BB.rotation.y = 0.35; BB.scale.set(1 + s, 1 - s, 1 + s); st.sunAt(sGreen, 0, 2, 0); cw([0, 3.4, 0], [1.4, 2, 22], [1, 1.7, 21], prog(t, a, 2)); end(sGreen); O.pill('A BASKET THAT BENDS', 540, 290, 68, {scale: pop(t, a + 0.1)}); });
  fx(tR3 + 0.35, 'thud', 0.6); fx(tR3 + 0.4, 'creak', 0.7);
  shot('recap4', tR4, (t, a) => { B.parts(4); sky(150 + (t - a) * 2, 6); B.vent(0.5 - 0.5 * Math.cos((t - a) * 5)); above(t, a, SKY); end(sk); O.pill('A HOLE IN THE TOP', 540, 290, 84, {scale: pop(t, L(14, 'hole') - 0.1)}); });
  fx(L(14, 'hole'), 'ding', 0.7);
  shot('again', tAgain, (t, a) => { hookShot(t - a, 0); });
  fx(tAgain + 0.1, 'whoosh', 0.5); hum.push({name: 'fire', a: tAgain, b: duration, gain: 0.6});
  return film.done();
};
