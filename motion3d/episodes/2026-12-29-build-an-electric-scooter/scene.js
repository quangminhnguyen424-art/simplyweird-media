// "If you build an electric scooter, don't forget the second brake": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, outCubic, inCubic, spring, drop, squash, noise, rnd, mesh, group, box, ball, cyl, flat, toon, arrow, W, H} from '../../lib/core.js';
import {workshop} from '../../lib/props.js';
import {makeFilm} from '../../lib/film.js';
import {makeCamper} from '../../lib/camper.js';
import {makeScooter, R0, R1, AX} from './scooter.js';
import {studio, city, puddle, pothole, trafficLight, cart, bike, hubCut, cellPack, flame, charger, desk, hill, HILL, duck, miniScooter, pump} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI, K = 1.7, RS = 0.68;
  /* ---------- sets ---------- */
  const shop = st.scene('#4d8f9e', '#4d8f9e'); workshop(shop);
  const town = st.scene('#58b7f5', '#cfeeff', {area: 13}), C = city(town).userData;
  const S = (a, b, o) => studio(st, a, b, o);
  const sTeal = S('#2a9d9a', '#1f7f86'), sPurple = S('#6a5acd', '#4b3fa6'), sOrange = S('#f6a24a', '#e2832f'), sPink = S('#f08db4', '#d96a98'), sNavy = S('#3b4a8c', '#2a356b'), sGreen = S('#57c08a', '#3a9d6c');
  const sYellow = S('#f7d35a', '#e9b93a'), sLot = S('#9fc7e8', '#8d93a8'), sSky = S('#7ad0e6', '#4aa7c9'), sDark = S('#3a2f5e', '#2a2147', {hemi: 1.2}), sFire = S('#51305f', '#3a2248', {hemi: 1.1}), sMint = S('#8fe0c0', '#5cc09c');
  const sVio = S('#8a6fe0', '#6a52c4'), sGold = S('#ffd76a', '#f2b93a'), sRed = S('#ef7b6c', '#d65a4f'), sRed2 = S('#f39a5a', '#de7a3a'), sLaw = S('#44506e', '#2f3850'), sOffice = S('#f3e3c2', '#d9b98a'), sLatch = S('#5fb6e8', '#3f93cc'), sR1 = S('#ff9f6b', '#f07f4a'), sR2 = S('#6fd08f', '#48b06c'), sR3 = S('#6aa8f0', '#4886d6');
  const hillS = st.scene('#58b7f5', '#cfeeff', {area: 13}); hill(hillS);
  // lot lines for the shopping cart
  for (let i = 0; i < 7; i++) mesh(new THREE.PlaneGeometry(0.16, 5), 0xffffff, {parent: sLot, p: [-9 + i * 3, 0.01, -3.4], r: [-PI / 2, 0, 0], line: 0});

  const s = makeScooter(shop), R = makeCamper(shop, {hat: 0xffd23f, coat: 0xe2574c}); R.head.pom.visible = false;
  const put = (scene, x, y, z, ry = 0, k = K) => { if (s.root.parent !== scene) scene.add(s.root); s.root.position.set(x, y, z); s.root.rotation.set(0, ry, 0); s.root.scale.setScalar(k); st.sunAt(scene, x, 0, z); };
  /** rider on the deck, hands on the bar */
  const mount = (lean = 0.12, bob = 0) => { s.root.add(R.root); R.root.visible = true; R.root.position.set(0.0, s.deckTop() + bob, 0); R.root.rotation.set(0, PI / 2, 0); R.root.scale.setScalar(RS); R.body.rotation.x = lean; R.arms(0.3, 0.3, 1.35, 1.35); };
  /** close-up helper: puts the middle of the handlebar at (0, y, 0) */
  const closeBar = (scene, ry, k, y = 3) => { const [bx, by] = s.barAt(); put(scene, -bx * k * Math.cos(ry), y - by * k, bx * k * Math.sin(ry), ry, k); };
  const loose = (scene, x, y, z, ry = PI / 2, k = RS * K) => { scene.add(R.root); R.root.visible = true; R.root.position.set(x, y, z); R.root.rotation.set(0, ry, 0); R.root.scale.setScalar(k); };
  const ex = [], keep = (o) => { ex.push(o); return o; };

  /* ---------- extras ---------- */
  const pud = keep(puddle(town)), hole = keep(pothole(town)), light = keep(trafficLight(town)), drops = [...Array(14)].map(() => keep(mesh(ball(0.09, 10, 8), 0x8fe3ff, {parent: town, line: 2, shadow: false, glow: 0.4})));
  const ducks = [...Array(4)].map((_, i) => keep(duck(town, i ? 0.55 : 1, i ? 0xffe98a : 0xf4f1ea)));
  const motor = keep(hubCut(sPurple)), motor2 = keep(hubCut(sVio)), bolts = [...Array(6)].map(() => keep(mesh(new THREE.OctahedronGeometry(0.2, 0), 0xffe14d, {parent: sVio, line: 3, shadow: false, glow: 1})));
  const pack = keep(cellPack(sDark)), packF = keep(cellPack(sFire)), fl = [...Array(9)].map(() => keep(flame(sFire, 1.2))), packB = keep(cellPack(sMint));
  const trolley = keep(cart(sLot)), pebble = keep(mesh(ball(0.12, 10, 8), 0x6f7488, {parent: sLot, s: [1.2, 0.8, 1], line: 3}));
  const bk = keep(bike(town)), air = keep(pump(sSky)), table = keep(desk(sOffice)), plug = keep(charger(hillS));
  const dots = (scene, n, col = 0xffe14d, r = 0.07) => [...Array(n)].map(() => keep(mesh(ball(r, 10, 8), col, {parent: scene, line: 2, shadow: false, glow: 1})));
  const dNavy = dots(sNavy, 8), dGold = dots(sGold, 10), dMint = dots(sMint, 8, 0xffe14d, 0.16), coins = [...Array(7)].map(() => keep(mesh(cyl(0.16, 0.16, 0.05, 16), 0xffd23f, {parent: sGold, line: 3, shadow: false, glow: 0.5})));
  const dragA = keep(arrow(town, 1.6, 0xff4b4b, {t: 0.1})), sparks = [...Array(10)].map(() => keep(mesh(new THREE.OctahedronGeometry(0.07, 0), 0xffe14d, {parent: sRed2, line: 2, shadow: false, glow: 1})));
  const crowd = keep(group(sLaw)); { const cc = [0x22b8a6, 0xe2574c, 0x3f8fe0, 0xffd23f, 0xff8a3d, 0x9a7fe8]; for (let i = 0; i < 84; i++) { const m = miniScooter(crowd, cc[(i * 5) % 6]); m.position.set((i % 12 - 5.5) * 1.5, 0, -Math.floor(i / 12) * 2.2); m.rotation.y = 0.5; m.userData.i = i; } }
  const puffs = [...Array(8)].map(() => keep(mesh(ball(0.3, 12, 8), 0xffffff, {parent: town, mat: toon(0xffffff, {opacity: 0.75}), line: 0})));

  const film = makeFilm(st, words, {z0: 1, zoom: {}, reset: () => { ex.forEach((x) => (x.visible = false)); s.parts(0); R.root.visible = false; R.body.rotation.set(0, 0, 0); R.body.position.set(0, 0, 0); R.stand(); R.arms(0.15, 0.15); R.head.mood(0.4); R.head.gaze(0, 0); R.head.blink(0); R.head.g.rotation.set(0, 0, 0); C.scroll(0); light.userData.set(0); }});
  const {O, L, duration, shot, fx, hum, label, badge} = film, ctx = O.c;
  const end = (sc) => { st.draw(sc); st.vignette(); };
  const blinky = (t) => R.head.blink(Math.max(0, 1 - Math.abs((t % 2.7) - 2.5) / 0.09));
  const speedo = (v, y = 300, col) => O.pill(`${Math.round(v)} MPH`, 540, y, 84, col ? {bg: col} : {});
  const lines = (t, k = 1, y0 = 500, y1 = 1300) => { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const u = (t * (1.6 + rnd(i)) + rnd(i + 9)) % 1, y = lerp(y0, y1, rnd(i + 3)), x = lerp(1200, -300, u), w = 150 + rnd(i + 5) * 220; ctx.lineWidth = 7 * k; ctx.globalAlpha = 0.7 * k; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + w, y); ctx.stroke(); } ctx.restore(); };
  const battery = (x, y, v, col = '#35c26b', sc = 1) => { const c = ctx, w = 300 * sc, h = 120 * sc; c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(x - w / 2 - 12, y - h / 2 - 12, w + 24, h + 24, 30); c.fill(); c.beginPath(); c.roundRect(x + w / 2 + 8, y - 26, 28, 52, 10); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x - w / 2, y - h / 2, w, h, 20); c.fill(); c.fillStyle = col; c.beginPath(); c.roundRect(x - w / 2 + 10, y - h / 2 + 10, (w - 20) * clamp(v, 0.03, 1), h - 20, 12); c.fill(); O.text(`${Math.round(v * 100)}%`, x, y, 78 * sc); };
  const cruise = (t, v = 5, n = 0) => { s.roll(t * v + n); C.scroll(t * v * K + n); };
  const side = {p: [0.6, 2.9, 12.5], q: [0.2, 2.0, 0], fov: 34};

  /* ================= 0 hook ================= */
  const tSo = L(0, 'so'), tAnd0 = L(0, 'and');
  shot('hook', 0, (t) => {
    s.parts(0); put(shop, 0.2, 0, 0.8, -0.75, 2.0); const d = drop(t, 0.05, 0.38); s.drill.position.y = d * 3.2; s.drill.rotation.z = d * 0.6; s.straps.forEach((m, i) => m.scale.setScalar(clamp(spring(t, 0.5 + i * 0.2, 2.6, 9), 0.01, 1.2)));
    const q = squash(t, 0.43, 0.1); s.body.position.y += -q * 0.1; st.move({p: [1.2, 5.6, 13.5], q: [0.1, 1.5, 0.6], fov: 34}, {p: [0.4, 4.6, 12.4], q: [0, 1.3, 0.6]}, smooth(prog(t, 0, tSo))); end(shop);
    O.text('IF YOU BUILD AN', 540, 240, 76); O.text('ELECTRIC SCOOTER', 540, 356, 104, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the second brake", 540, 470, 58, 0.9, t);
  });
  fx(0.43, 'clunk', 0.9); fx(0.55, 'zip', 0.7); fx(0.75, 'zip', 0.7);
  shot('spin', tSo - 0.05, (t, a) => {
    s.parts(0); put(shop, 0.9, 0, 0.4, 0.5, 2.8); const u = t - a, sp = u * u * 9; s.roll(0, sp); s.drill.position.z = 0.006 * Math.sin(t * 60); s.trig.position.x = -0.02 + 0.02;
    st.move({p: [-1.2, 2.8, 9.2], q: [-0.7, 0.9, 1.6], fov: 34}, {p: [-1.0, 2.3, 8.2], q: [-0.7, 0.9, 1.6]}, prog(u, 0, 2)); end(shop); badge('VRRRR!', 540, 400, 130, a + 0.25, t, {rot: -0.05, color: '#FFD23F'});
  });
  fx(tSo, 'drill', 0.75);
  shot('go', tAnd0 - 0.05, (t, a) => {
    s.parts(0); const u = t - a, d = u * u * 1.6 + u * 2; put(town, -0.3 + ease(t, a, 1.2) * 0.6, 0, 0); s.roll(d); C.scroll(d * K); mount(0.1, 0.01 * Math.sin(t * 30)); R.head.mood(1, 0.6); blinky(t);
    st.move({p: [4.5, 3.4, 12.5], q: [0.3, 2.1, 0], fov: 34}, {p: [2.5, 3.0, 13], q: [0.3, 2.1, 0]}, prog(u, 0, 2.4)); end(town); lines(t, clamp(u * 0.4, 0, 0.6)); badge('IT WORKS!', 540, 380, 120, a + 0.5, t, {color: '#8ef06a'});
  });
  fx(tAnd0 + 0.1, 'whee', 0.5);
  hum.push({name: 'drillhum', a: tAnd0, b: L(1, 'wet') + 0.4, gain: 0.9});

  /* ================= 1 puddle + hub motor ================= */
  const tWet = L(1, 'wet') - 0.05, tSlip = L(1, 'slips'), tSo1 = L(1, 'so'), tNo = L(1, 'no'), tBelt = L(1, 'belt'), tHub = L(1, "that's");
  shot('puddle', L(1) - 0.05, (t, a) => {
    s.parts(0); const v = 5.5, k = clamp((t - tWet) / 1.3), d = (t - a) * v - (t > tWet ? v * 1.3 * (k * k / 2) : 0) - (t > tWet + 1.3 ? (t - tWet - 1.3) * v : 0); put(town, 0, 0, 0); s.roll(d, t > tWet ? (t - tWet) * 7 : 0); C.scroll(d * K); mount(0.1); R.head.mood(t > tWet ? -0.8 : 0.6, t > tWet ? 0.5 : 0); if (t > tWet) R.head.gaze(-0.6, -0.8);
    const px = (tWet - a) * v * K - d * K - AX * K; pud.visible = true; pud.position.set(px, 0.005, 0); pud.scale.setScalar(1.5);
    drops.forEach((m, i) => { const u = ((t - tWet) * 1.6 + i / drops.length) % 1; m.visible = t > tWet && t < tWet + 2.2; m.position.set(-AX * K - 0.2 - u * (1 + rnd(i) * 1.6), 0.3 + 2.4 * u * (1 - u) * (0.6 + rnd(i + 2)), (rnd(i + 5) - 0.5) * 1.6); m.scale.setScalar(1 - u * 0.5); });
    st.move({p: [1.5, 2.6, 12.5], q: [-0.2, 1.7, 0], fov: 34}, {p: [-2.4, 1.9, 10], q: [-1.0, 1.1, 0]}, ease(t, tWet - 0.5, 1.0)); end(town); badge('SLIP!', 540, 400, 170, tSlip - 0.1, t, {color: '#8fe3ff', rot: -0.06});
  });
  fx(tWet, 'splash', 0.9); fx(tSlip - 0.1, 'spinout', 0.7);
  shot('hide', tSo1 - 0.05, (t, a) => {
    const tIn = L(1, 'inside') - 0.1; s.parts(1); put(sTeal, 0.7, 0, 0, -0.35, 2.6); const off = ease(t, a + 0.15, 0.5); s.drill.visible = off < 1; s.drill.position.set(-AX - off * 1.5, off * 2.6, off * 1.2); s.drill.rotation.z = off * 2.5; s.sw.visible = false;
    s.hub.scale.setScalar(clamp(spring(t, tIn, 2.6, 8), 0.01, 1.3)); s.pack.scale.setScalar(clamp(spring(t, tIn + 0.3, 2.6, 9), 0.01, 1.2)); s.roll((t - tIn) * (t > tIn ? 1.2 : 0));
    st.move({p: [-0.6, 2.6, 10], q: [-0.6, 1.0, 0], fov: 34}, {p: [-1.0, 1.9, 8.4], q: [-1.0, 0.8, 0.4]}, ease(t, a, 2)); end(sTeal); badge('MOTOR INSIDE', 540, 330, 92, tIn, t, {color: '#FFD23F'});
  });
  fx(tSo1 + 0.2, 'whoosh', 0.6); fx(L(1, 'inside') - 0.1, 'pop', 0.9); fx(L(1, 'inside') + 0.2, 'pop', 0.6);
  shot('nochain', tNo - 0.08, (t, a) => {
    s.root.visible = false; motor.visible = true; motor.position.set(0, 3.3, 0); motor.rotation.set(0, -0.35, 0); motor.userData.rot.rotation.z = -(t - a) * 2.4; motor.userData.coils.forEach((m, i) => (m.material.emissiveIntensity = 0.9 * Math.max(0, Math.sin((t - a) * 14 - i * 2.09)))); st.sunAt(sPurple, 0, 0, 0);
    st.move({p: [2.5, 4.2, 15], q: [0, 3.2, 0], fov: 34}, {p: [0.5, 3.6, 12.5], q: [0, 3.3, 0]}, prog(t, a, tHub - a)); end(sPurple);
    const two = t > tBelt - 0.05; badge(two ? 'NO BELT' : 'NO CHAIN', 540, 330, 120, two ? tBelt - 0.05 : tNo, t); O.mark(false, 540, 520, 60, clamp(spring(t, two ? tBelt : tNo + 0.05, 2.6, 8), 0, 1.2)); 
  });
  fx(tNo + 0.05, 'buzz', 0.5); fx(tBelt, 'buzz', 0.5); hum.push({name: 'motorhum', a: tNo, b: tHub, gain: 0.8});
  shot('hub', tHub - 0.05, (t, a) => {
    s.parts(1); put(town, 0, 0, 0); cruise(t, 5); mount(0.1); R.head.mood(0.8); blinky(t);
    st.move({p: [-4.0, 2.6, 12], q: [-0.2, 1.7, 0], fov: 34}, {p: [-3.2, 2.3, 11.2], q: [-0.2, 1.6, 0]}, prog(t, a, 2)); end(town); label('HUB MOTOR', a + 0.12, t, 420, s.hub, [0, 0, 0.12], 84);
  });
  fx(tHub + 0.1, 'ding', 0.55);

  /* ================= 2 all or nothing ================= */
  const tAll = L(2, 'all'), tNth = L(2, 'nothing'), tYou = L(2, 'you'), tTakes = L(2, 'takes') - 0.05, tNot = L(2, 'not'), tJust = L(2, 'just');
  shot('switch', L(2) - 0.05, (t, a) => {
    s.parts(1); closeBar(sOrange, -1.25, 5); const on = t > tAll && t < tNth; s.swLever.rotation.z = lerp(0.6, -0.6, ease(t, tAll - 0.06, 0.1) - ease(t, tNth - 0.06, 0.1));
    st.move({p: [0.6, 3.9, 9.5], q: [0, 3.0, 0], fov: 34}, {p: [0.2, 3.6, 8.6], q: [0, 3.1, 0]}, prog(t, a, 2.4)); end(sOrange);
    if (t > tAll - 0.05) badge(t < tNth - 0.05 ? 'ALL' : 'NOTHING', 540, 420, 150, t < tNth - 0.05 ? tAll - 0.05 : tNth - 0.05, t, {color: t < tNth - 0.05 ? '#8ef06a' : '#ff6b6b'}); else badge('ON / OFF', 540, 420, 110, a + 0.15, t);
  });
  fx(tAll - 0.05, 'click', 0.9); fx(tNth - 0.05, 'click', 0.9);
  const tFlip = L(2, 'flip');
  shot('launch', tYou - 0.05, (t, a) => {
    s.parts(1); const u = Math.max(0, t - tTakes), x = -1.5 + u * u * 34; put(town, x, 0, 0); s.roll(x, u * 4); s.swLever.rotation.z = lerp(0.6, -0.6, ease(t, tFlip - 0.05, 0.1));
    if (t < tTakes) { mount(0.05); R.arms(0.2, 0.2, 1.0, lerp(1.0, 1.5, ease(t, tFlip - 0.25, 0.2) - ease(t, tFlip + 0.1, 0.2))); R.head.mood(0.6); }
    else { const h = Math.min(u, 0.55); loose(town, -1.5 - 0.2, (s.deckTop()) * K + 0.2 - 4.5 * Math.max(0, u - 0.3) ** 2 * 0 + 0.5 * Math.sin(Math.min(1, u / 0.5) * PI) * 0.4, 0); R.arms(1.3, 1.3, 0.6, 0.6); R.head.mood(-1, 1); R.head.gaze(0.8, 0); R.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 30 + i * PI) * 0.7)); }
    st.move({p: [0.5, 3.0, 13], q: [-0.8, 2.1, 0], fov: 34}, {p: [1.5, 3.0, 14.5], q: [0.5, 2.1, 0]}, ease(t, tTakes, 0.6), t > tTakes ? 0.08 * Math.exp(-4 * u) : 0, t); end(town); if (t > tTakes) lines(t, 0.8);
    badge('ZOOM!', 540, 400, 170, tTakes, t, {rot: 0.05, color: '#FFD23F'});
  });
  fx(tFlip - 0.05, 'click', 0.9); fx(tTakes, 'zoom', 0.9);
  shot('notyou', tNot - 0.05, (t, a) => {
    s.parts(1); const u = t - a; put(town, 9 + u * 9, 0, -0.3, 0, K); s.roll(u * 9); const f = drop(t, a - 0.1, 0.3); loose(town, -1.6, f * 1.6, 0.6, PI / 2 - 0.5); const q = squash(t, a + 0.2, 0.25); R.root.scale.set(RS * K * (1 + q * 0.4), RS * K * (1 - q), RS * K * (1 + q * 0.4));
    R.legs.forEach((l) => (l.rotation.x = -1.45)); R.body.rotation.x = -0.15; R.root.position.y -= 0.45; R.arms(0.5, 0.5, 0.2, 0.2); R.head.mood(-0.8, 0.3); R.head.gaze(0.9, 0.1); blinky(t + 1);
    puffs.forEach((m, i) => { const k = (u * 1.5 + i / 8) % 1; m.visible = true; m.position.set(s.root.position.x - 1.6 - k * 1.5, 0.3 + k * 0.8, (rnd(i) - 0.5) * 1.2 - 0.3); m.scale.setScalar(0.4 + k); m.material.opacity = 0.7 * (1 - k); });
    st.move({p: [-1, 2.6, 12], q: [0.5, 1.5, 0], fov: 36}, {p: [0.5, 2.6, 14], q: [2.2, 1.5, 0], fov: 38}, ease(t, tJust - 0.2, 1.2)); end(town);
    if (t < tJust - 0.05) badge('NOT YOU', 540, 420, 150, a + 0.05, t, {color: '#ff6b6b'}); else badge('JUST THE SCOOTER', 540, 420, 96, tJust - 0.05, t);
  });
  fx(tNot + 0.2, 'thud', 0.9); fx(tJust, 'whee', 0.35);

  /* ================= 3 controller ================= */
  const tThumb = L(3, 'thumb') - 0.05, tAnd3 = L(3, 'and'), tComp = L(3, 'computer') - 0.1, tGen = L(3, 'gently'), tCtl = L(3, "that's");
  shot('thumb', L(3) - 0.05, (t, a) => {
    s.parts(2); s.ctrl.visible = false; closeBar(sPink, 1.95, 5); const d = drop(t, tThumb - 0.25, 0.28); s.thumb.position.y = -0.01 + d * 0.6; s.thumb.visible = t > tThumb - 0.25; const pr = 0.5 + 0.5 * Math.sin((t - tThumb) * 7); if (t > tThumb + 0.3) s.throttle(pr);
    st.move({p: [1.4, 4.2, 9], q: [0.5, 3.0, 0], fov: 34}, {p: [1.3, 3.9, 7.8], q: [0.8, 3.0, 0]}, prog(t, a, 2)); end(sPink); badge('THUMB LEVER', 540, 430, 96, tThumb, t, {color: '#8ef06a'});
  });
  fx(tThumb + 0.03, 'snap', 0.9);
  shot('computer', tAnd3 - 0.05, (t, a) => {
    s.parts(2); put(sNavy, 0.1, 0, 0, -0.3, 2.2); const d = drop(t, tComp - 0.25, 0.3); s.ctrl.position.x = 0.07 + d * 1.2; s.ctrl.visible = t > tComp - 0.25; const k = ease(t, tGen - 1.3, 2.0); s.throttle(1); s.roll(k * k * 6);
    const A = s.ctrl.localToWorld(new THREE.Vector3()), B = s.hub.localToWorld(new THREE.Vector3()), M = s.pack.localToWorld(new THREE.Vector3(0.3, 0, 0)); dNavy.forEach((m, i) => { const u = ((t - tComp) * (0.4 + k) + i / 8) % 1; m.visible = t > tComp + 0.1 && i < 2 + k * 6; const p = u < 0.5 ? A.clone().lerp(M, u * 2) : M.clone().lerp(B, u * 2 - 1); m.position.copy(p); m.position.z += 0.55; m.scale.setScalar(1.6); });
    st.move({p: [1.2, 3.2, 12], q: [0.1, 2.2, 0], fov: 34}, {p: [0.4, 2.8, 11], q: [0.1, 2.1, 0]}, prog(t, a, tCtl - a)); end(sNavy);
    // power dial: fills gently
    const c = ctx, x0 = 250, y0 = 420, w = 580; c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(x0 - 12, y0 - 12, w + 24, 84, 30); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.roundRect(x0, y0, w, 60, 20); c.fill(); c.fillStyle = '#35c26b'; c.beginPath(); c.roundRect(x0 + 8, y0 + 8, (w - 16) * Math.max(0.03, k), 44, 14); c.fill(); O.text('POWER', 540, 340, 78);
  });
  fx(tComp + 0.05, 'clunk', 0.8); fx(tGen - 1.2, 'motorup', 0.6);
  shot('controller', tCtl - 0.05, (t, a) => {
    s.parts(2); put(town, 0, 0, 0); cruise(t, 4.5); mount(0.1); s.throttle(0.6); R.head.mood(1); blinky(t);
    st.move({p: [4.6, 3.0, 12], q: [0.5, 1.8, 0], fov: 34}, {p: [3.8, 2.7, 11.4], q: [0.5, 1.7, 0]}, prog(t, a, 2)); end(town); label('CONTROLLER', a + 0.12, t, 400, s.ctrl, [0.06, 0, 0], 84);
  });
  fx(tCtl + 0.1, 'ding', 0.55); hum.push({name: 'motorhum', a: tCtl, b: L(4), gain: 0.6});

  /* ================= 4 kick to start ================= */
  const tBump = L(4, 'lever'), tGone = L(4, "it's") - 0.05, tSo4 = L(4, 'so'), tUntil = L(4, 'until'), tKick = L(4, 'kick'), tKts = L(4, "that's");
  shot('redlight', L(4) - 0.05, (t, a) => {
    s.parts(2); const u = Math.max(0, t - tGone), x = -0.6 + u * u * 30; put(town, x, 0, -0.5); s.roll(x, u * 3); light.visible = true; light.position.set(3.0, 0.22, -3.0); light.rotation.y = -0.4; light.scale.setScalar(0.9); light.userData.set(0); s.throttle(t > tBump && t < tBump + 0.3 || t > tGone ? 1 : 0);
    loose(town, -0.9, 0, 1.0, PI / 2 - 0.4); const el = ease(t, tBump - 0.15, 0.15) - ease(t, tBump + 0.15, 0.2); R.arms(0.2, 0.3, 0.2, t < tGone ? 1.1 + el * 0.3 : 1.5); R.head.mood(t > tGone ? -1 : 0.2, t > tGone ? 1 : 0); R.head.gaze(t > tGone ? 0.9 : 0.4, 0.3); if (t > tGone) R.body.rotation.x = 0.3;
    st.move({p: [0.8, 3.4, 15], q: [0.9, 2.9, 0], fov: 36}, {p: [1.5, 3.4, 16], q: [1.6, 2.9, 0], fov: 37}, ease(t, tGone, 0.8)); end(town); badge('OOPS', 540, 380, 130, tBump, t, {color: '#ff6b6b'}); if (t > tGone) lines(t, 0.6);
  });
  fx(tBump, 'beep', 0.5); fx(tGone, 'zoom', 0.8);
  shot('sleep', tSo4 - 0.05, (t, a) => {
    s.parts(2); put(sGreen, 0.1, 0, 0, -0.45, 2.2); const pr = ease(t, a + 0.5, 0.15); s.throttle(pr); s.body.rotation.z = 0.01 * Math.sin(t * 2);
    st.move({p: [1.5, 3.4, 12], q: [0.1, 2.2, 0], fov: 34}, {p: [0.8, 3.0, 11], q: [0, 2.1, 0]}, prog(t, a, 2.2)); end(sGreen);
    const [hx, hy] = st.px(s.hub); for (let i = 0; i < 3; i++) { const u = ((t - a) * 0.5 + i / 3) % 1; O.text('Z', hx - 40 + u * 150 + 30 * Math.sin(u * 6), hy - 80 - u * 330, 60 + u * 70, {alpha: Math.sin(u * PI), color: '#cfe8ff', rot: 0.25}); }
    O.mark(false, 760, 520, 54, clamp(spring(t, a + 0.75, 2.6, 8), 0, 1.2)); badge('MOTOR: ASLEEP', 540, 330, 86, a + 0.2, t);
  });
  fx(tSo4 + 0.55, 'click', 0.7); fx(tSo4 + 0.8, 'buzz', 0.5); fx(tSo4 + 0.2, 'snore', 0.5);
  shot('kick', tUntil - 0.05, (t, a) => {
    s.parts(2); const u = t - tKick, v = u < 0 ? 0 : Math.min(4.5, u * 3.2), d = u < 0 ? 0 : (u < 1.4 ? u * u * 1.6 : 1.4 * 1.4 * 1.6 + (u - 1.4) * 4.5); put(town, 0, 0, 0); s.roll(d); C.scroll(d * K); mount(0.2); R.legs[0].rotation.x = u > -0.3 && u < 1.2 ? 0.9 * Math.sin((u + 0.3) * 6.5) : 0; R.head.mood(0.8); const awake = v >= 3; s.throttle(awake ? 0.7 : 0);
    st.move({p: [-1.5, 2.6, 12.5], q: [0, 1.9, 0], fov: 34}, {p: [0.5, 2.8, 12], q: [0.2, 2.0, 0]}, prog(t, a, 2.6)); end(town); speedo(v, 330, awake ? '#8ef06a' : undefined); if (awake) O.mark(true, 800, 330, 52, clamp(spring(t, tKick + 0.94, 2.6, 8), 0, 1.2));
  });
  fx(tKick, 'scuff', 0.8); fx(tKick + 0.48, 'scuff', 0.7); fx(tKick + 0.94, 'ding', 0.6); fx(tKick + 0.94, 'motorup', 0.5);
  shot('kts', tKts - 0.05, (t, a) => {
    s.parts(2); put(town, 0, 0, 0); cruise(t, 5); mount(0.1); R.head.mood(1); blinky(t); R.arms(0.2, 1.6, 1.0, 0.3 + 0.3 * Math.sin(t * 9));
    st.move({p: [-5, 3.4, 10.5], q: [-0.2, 2.1, 0], fov: 34}, {p: [-4, 3.0, 10.5], q: [-0.2, 2.0, 0]}, prog(t, a, 2)); end(town); label('KICK TO START', a + 0.12, t, 400, null, null, 84);
  });
  fx(tKts + 0.1, 'ding', 0.55);

  /* ================= 5 tiny wheels + pothole ================= */
  const tBike = L(5, 'a'), tCan = L(5, 'can'), tThrow = L(5, 'throw') - 0.02, tLike = L(5, 'like'), tHit = L(5, 'hitting') + 0.12;
  shot('tiny', L(5) - 0.05, (t, a) => {
    s.parts(2); put(town, 0, 0, 0); cruise(t, 4); mount(0.1); st.move({p: [3.2, 0.9, 5.2], q: [AX * K, 0.35, 0], fov: 30}, {p: [2.8, 0.7, 4.2], q: [AX * K, 0.3, 0], fov: 30}, prog(t, a, 1.6)); end(town);
    badge('TINY', 540, 420, 180, L(5, 'tiny') - 0.05, t, {color: '#FFD23F'});
  });
  shot('bike', tBike - 0.05, (t, a) => {
    s.root.visible = false; bk.visible = true; const X = lerp(-4.5, 4.5, prog(t, a, tCan - a)); hole.visible = true; hole.position.set(0.3, 0.004, 0); hole.scale.setScalar(1.0); const dip = Math.max(0, 1 - Math.abs(X + 0.95 * 1.6 - 0.3) / 0.5) + Math.max(0, 1 - Math.abs(X - 0.95 * 1.6 - 0.3) / 0.5);
    bk.position.set(X, -0.05 * dip, 0); bk.scale.setScalar(1.6); bk.userData.roll(X / 1.6); st.sunAt(town, 0, 0, 0);
    st.move({p: [0.5, 1.6, 9.5], q: [0.3, 1.1, 0], fov: 34}, {p: [0.8, 1.4, 9], q: [0.5, 1.1, 0]}, prog(t, a, 2)); end(town); O.mark(true, 540, 520, 64, clamp(spring(t, L(5, 'over') - 0.1, 2.6, 8), 0, 1.2)); badge('BIKE WHEEL', 540, 380, 96, a + 0.1, t);
  });
  fx(L(5, 'over') - 0.15, 'thump', 0.5); fx(L(5, 'over') - 0.1, 'ding', 0.4);
  shot('throw', tCan - 0.05, (t, a) => {
    s.parts(2); const HX = 1.2, k = prog(t, a, tThrow - a), u = Math.max(0, t - tThrow), x = lerp(-3.8, HX - AX * K, k); hole.visible = true; hole.position.set(HX, 0.004, 0); hole.scale.setScalar(0.95);
    put(town, x, 0, 0); s.roll(x); const tip = Math.min(1.15, u * 5.5); s.root.rotation.z = 0; if (u > 0) { s.root.position.set(HX - AX * K * Math.cos(tip) , AX * K * Math.sin(tip) * 0 , 0); s.root.rotation.z = -tip * 0 ; s.body.rotation.z = 0; s.root.position.y = -0.16; s.root.rotation.set(0, 0, 0); const piv = AX; s.root.position.x = HX - piv * K * Math.cos(tip); s.root.position.y = piv * K * Math.sin(tip) - 0.16; s.root.rotation.z = -tip; }
    if (u <= 0) { mount(0.1); R.head.mood(0.4); } else { const fx0 = x + 0.4, vy = 6.5, y = 1.6 + vy * u - 9 * u * u, land = y < 0.5; loose(town, fx0 + u * 6.2, Math.max(0.5, y), 0.2, PI / 2); R.root.rotation.z = -Math.min(u * 4.2, land ? 1.57 : 9); R.arms(2.4, 2.4, 0.5, 0.5); R.head.mood(-1, 1); R.legs.forEach((l, i) => (l.rotation.x = Math.sin(t * 26 + i * PI) * 0.6)); }
    st.move({p: [0.5, 2.6, 13], q: [0.2, 1.8, 0], fov: 34}, {p: [3.2, 2.8, 14], q: [2.6, 1.8, 0], fov: 36}, ease(t, tThrow, 0.7), u > 0 ? 0.12 * Math.exp(-5 * u) : 0, t); end(town); badge('WHOA!', 540, 380, 170, tThrow + 0.02, t, {color: '#ff6b6b', rot: -0.06});
  });
  fx(tThrow, 'thud', 1); fx(tThrow + 0.15, 'slide', 0.5); fx(tThrow + 1.0, 'thump', 0.8);
  shot('cart', tLike - 0.05, (t, a) => {
    s.root.visible = false; trolley.visible = pebble.visible = true; const PX = 1.6, k = prog(t, a, tHit - a), u = Math.max(0, t - tHit), x = lerp(-5, PX - 0.75 * 1.5, k); pebble.position.set(PX, 0.08, 0.5); trolley.scale.setScalar(1.5); trolley.position.set(x, 0, 0); const tip = u > 0 ? 0.45 * Math.exp(-3 * u) * Math.abs(Math.cos(u * 9)) + 0.0 : 0; trolley.rotation.z = -tip; trolley.userData.wh.forEach((w) => (w.rotation.y = 0));
    trolley.userData.food.forEach((m, i) => { const bx = -0.4 + (i % 4) * 0.28, bz = (i % 2 ? 0.2 : -0.2), by = 1.05 + Math.floor(i / 4) * 0.34; if (u <= 0) m.position.set(bx, by, bz); else { const vx = 2.2 + rnd(i) * 2.6, vy = 2.6 + rnd(i + 3) * 2.2, y = by + vy * u - 6 * u * u; m.position.set(bx + vx * u, Math.max(-0.0 + 0.15, y), bz + (rnd(i + 7) - 0.5) * 2 * u); m.rotation.set(u * (3 + i), u * 2, 0); } });
    st.sunAt(sLot, 0, 0, 0); st.move({p: [1.5, 3.4, 13.5], q: [0.3, 1.6, 0], fov: 34}, {p: [2.5, 2.4, 11], q: [1.6, 1.3, 0]}, ease(t, tHit - 0.5, 1.0), u > 0 ? 0.1 * Math.exp(-5 * u) : 0, t); end(sLot); badge('ONE PEBBLE', 540, 380, 110, tHit, t, {color: '#FFD23F'});
  });
  fx(tLike, 'rattle', 0.6); fx(tHit, 'clunk', 1); fx(tHit + 0.3, 'scatter', 0.7);

  /* ================= 6 pneumatic tyres ================= */
  const tBig = L(6, 'bigger') - 0.1, tFill = L(6, 'and'), tTires = L(6, 'those');
  shot('bigger', L(6) - 0.05, (t, a) => {
    const big = t > tBig; s.parts(big ? 4 : 2); put(sSky, 0.1, 0, 0, -0.25, 2.2); const q = big ? clamp(spring(t, tBig, 2.6, 7), 0.4, 1.3) : 1; s.rear.scale.setScalar(q); s.front.scale.setScalar(q);
    st.move({p: [1.6, 3.2, 12], q: [0.1, 2.0, 0], fov: 34}, {p: [0.8, 2.8, 11], q: [0.1, 1.9, 0]}, prog(t, a, 2)); end(sSky); badge('BIGGER', 540, 420, 150, tBig, t, {color: '#FFD23F'});
  });
  fx(tBig, 'popout', 0.9);
  shot('air', tFill - 0.05, (t, a) => {
    s.parts(4); put(sSky, -1.2, 0, 0, -0.5, 3.4); air.visible = true; air.position.set(2.9, 0, 1.3); air.scale.setScalar(1.3); const ph = (t - a) * 2.3 * PI, st2 = 0.5 + 0.5 * Math.sin(ph); air.userData.h.position.y = 1.6 - st2 * 0.5; const pul = 1 + 0.05 * Math.max(0, Math.sin(ph + 1)); s.front.scale.setScalar(pul); s.rear.scale.setScalar(pul);
    st.move({p: [2.6, 2.6, 10], q: [1.7, 1.5, 0.4], fov: 34}, {p: [2.4, 2.2, 9], q: [1.7, 1.4, 0.4]}, prog(t, a, 2)); end(sSky); badge('+ AIR', 540, 420, 150, L(6, 'air') - 0.08, t, {color: '#bfe9ff'});
  });
  [0, 1, 2].forEach((i) => fx(tFill + 0.15 + i * 0.87 / 1, 'inflate1', 0.6));
  shot('tires', tTires - 0.05, (t, a) => {
    s.parts(4); const v = 5, d = (t - a) * v; put(town, 0, 0, 0); s.roll(d); C.scroll(d * K); const hx = 5.2 - d * K; hole.visible = true; hole.position.set(hx, 0.004, 0); hole.scale.setScalar(0.95); const bump = Math.max(0, 1 - Math.abs(hx - AX * K) / 0.5) + Math.max(0, 1 - Math.abs(hx + AX * K) / 0.5);
    s.root.position.y = -0.05 * bump; mount(0.1, 0.02 * bump); R.head.mood(1); blinky(t);
    st.move({p: [4.2, 1.9, 9.5], q: [0.6, 1.3, 0], fov: 34}, {p: [3.6, 1.7, 9], q: [0.6, 1.2, 0]}, prog(t, a, 2)); end(town); label('PNEUMATIC TIRES', a + 0.12, t, 400, s.front, [0, 0.2, 0.1], 74);
  });
  fx(tTires + 0.1, 'ding', 0.55); fx(tTires + 0.55, 'thump', 0.35);

  /* ================= 7 cells + fire ================= */
  const tDoz = L(7, 'dozens') - 0.05, tOver = L(7, 'overcharge'), tFire = L(7, 'fire') - 0.05, tAnd7 = L(7, 'and', 2), BAD = 14;
  const showPack = (P, sc) => { s.root.visible = false; P.visible = true; P.position.set(0, 0, 0); P.rotation.y = 1.05; P.userData.cells.forEach((c) => { c.visible = true; c.scale.setScalar(1); c.userData.m.emissiveIntensity = 0; c.userData.m.color.set(0x35c26b); c.position.y = 0.3; }); P.userData.board.visible = false; P.userData.arm.rotation.set(0, 0, 0); st.sunAt(sc, 0, 0, 0); };
  shot('cells', L(7) - 0.05, (t, a) => {
    showPack(pack, sDark); pack.userData.cells.forEach((c, i) => { const k = clamp(spring(t, tDoz - 0.2 + (i % 10) * 0.05 + Math.floor(i / 10) * 0.12, 2.6, 8), 0, 1.2); c.visible = k > 0.02; c.scale.setScalar(Math.max(0.01, k)); });
    st.move({p: [2.5, 9.5, 13], q: [0, 0.2, 0], fov: 34}, {p: [1.5, 8.5, 12], q: [0, 0.2, 0]}, prog(t, a, tOver - a)); end(sDark); badge('30 LITTLE CELLS', 540, 400, 92, tDoz + 0.3, t, {color: '#8ef06a'}); O.text('INSIDE THE DECK', 540, 300, 60, {alpha: clamp((t - a) * 4)});
  });
  [0, 1, 2, 3, 4, 5].forEach((i) => fx(tDoz - 0.15 + i * 0.1, 'tick', 0.5 + i * 0.05));
  const burn = (t, n) => { packF.userData.cells.forEach((c, i) => { const col = i % 10, row = Math.floor(i / 10), dist = Math.abs(col - 4) + Math.abs(row - 1), lit = dist < n; c.userData.m.emissiveIntensity = lit ? 0.9 : i === BAD ? 0.5 : 0; if (lit) c.userData.m.color.set(0x5a3030); }); let k = 0; packF.userData.cells.forEach((c, i) => { const col = i % 10, row = Math.floor(i / 10), dist = Math.abs(col - 4) + Math.abs(row - 1); if (dist < n && k < fl.length && (i + row) % 2 === 0) { const f = fl[k++]; f.visible = true; f.position.set(c.position.x, 1.85, c.position.z); f.scale.setScalar(0.85 * clamp(n - dist, 0.3, 1.3)); f.userData.flick(t, i); } }); };
  shot('overcharge', tOver - 0.05, (t, a) => {
    showPack(packF, sFire); const k = prog(t, a, tFire - a), c = packF.userData.cells[BAD]; c.userData.m.emissiveIntensity = k * 0.9; c.scale.set(1 + 0.25 * k, 1 + 0.06 * k * Math.sin(t * 30), 1 + 0.25 * k); if (t > tFire) burn(t, 0.6 + (t - tFire) * 0.6);
    st.move({p: [2.5, 7.5, 11], q: [-0.1, 0.6, 0], fov: 34}, {p: [1.8, 6.5, 9.6], q: [-0.2, 0.8, 0]}, prog(t, a, 2.4), t > tFire ? 0.04 : 0, t); end(sFire);
    battery(540, 380, 1 + k * 0.4 > 1.39 ? 1 : 1, '#ff4b4b'); ctx.save(); O.text(`${Math.round(100 + k * 40)}%`, 540, 380, 78); ctx.restore(); badge('TOO MUCH', 540, 540, 84, a + 0.4, t, {color: '#ff6b6b'});
  });
  fx(tOver, 'strain', 0.6); fx(tFire, 'ignite', 0.9);
  shot('feeds', tAnd7 - 0.05, (t, a) => {
    showPack(packF, sFire); burn(t, 1.2 + (t - a) * 2.2); st.move({p: [-2.5, 8.5, 12.5], q: [0, 0.8, 0], fov: 34}, {p: [-2.0, 9.5, 14], q: [0, 0.8, 0]}, prog(t, a, 2.6), 0.04, t); end(sFire); badge('FEEDS ITSELF', 540, 360, 104, L(7, 'feeds') - 0.05, t, {color: '#ffb14d'});
  });
  hum.push({name: 'firehum', a: tFire, b: L(8), gain: 1.2});

  /* ================= 8 battery management system ================= */
  const tBoard = L(8, 'board') - 0.1, tAnd8 = L(8, 'and'), tStops = L(8, 'stops'), tBms = L(8, "that's");
  shot('board', L(8) - 0.05, (t, a) => {
    showPack(packB, sMint); const B = packB.userData; B.board.visible = t > tBoard - 0.3; B.board.position.y = 0.3 + drop(t, tBoard - 0.3, 0.3) * 3; B.eye.position.x = 2.4 * Math.sin((t - tBoard) * 2.2); B.eye.position.y = 0.3;
    st.move({p: [4.5, 9, 12.5], q: [0.6, 0.2, 0], fov: 34}, {p: [3.6, 8, 11.5], q: [0.6, 0.2, 0]}, prog(t, a, tAnd8 - a)); end(sMint);
    if (t > L(8, 'watches')) for (let i = 0; i < 10; i += 3) { const [x, y] = st.px(B.cells[i + 10], [0, 1.9, 0]); O.pill(`${(4.05 + 0.03 * Math.sin(t * 3 + i)).toFixed(2)}V`, x, y - 60 - (i % 2) * 70, 54, {scale: clamp(spring(t, L(8, 'watches') + i * 0.04, 2.6, 9), 0, 1.15), bg: '#fff'}); }
    badge('TINY BOARD', 540, 330, 96, tBoard, t);
  });
  fx(tBoard, 'clunk', 0.8); fx(L(8, 'watches'), 'blink', 0.5); fx(L(8, 'watches') + 0.3, 'blink', 0.4);
  shot('stops', tAnd8 - 0.05, (t, a) => {
    showPack(packB, sMint); const B = packB.userData; B.board.visible = true; B.eye.position.set(1.1, 0.24, 0); const full = prog(t, a, tStops - a + 0.1), open = ease(t, tStops + 0.1, 0.15); B.arm.rotation.z = open * 0.9;
    dMint.forEach((m, i) => { const u = ((t - a) * 0.9 + i / 8) % 1; m.visible = open < 0.5; m.position.set(lerp(7, 2.3, u), 0.75, 1.75); });
    st.move({p: [5.5, 5.5, 8.5], q: [1.6, 0.5, -0.4], fov: 34}, {p: [5.0, 4.8, 7.6], q: [1.7, 0.5, -0.5]}, prog(t, a, 2.4)); end(sMint); battery(540, 380, 0.8 + 0.2 * full); badge('CHARGING: OFF', 540, 540, 84, tStops + 0.1, t, {color: '#FFD23F'});
  });
  fx(tAnd8 + 0.1, 'chargeup', 0.5); fx(tStops + 0.1, 'click', 1);
  shot('bms', tBms - 0.05, (t, a) => {
    s.parts(7); put(sNavy, 0.3, 0.9, 0, -0.2, 3.4); s.bms.scale.setScalar(clamp(spring(t, a + 0.05, 2.6, 8), 0.01, 1.3)); s.led.material.emissiveIntensity = 0.5 + 0.5 * Math.sin(t * 9);
    st.move({p: [1.2, 2.6, 9.5], q: [0.4, 1.6, 0], fov: 34}, {p: [1.0, 2.2, 8.2], q: [0.6, 1.6, 0]}, prog(t, a, 2.6)); end(sNavy); label('BATTERY MANAGEMENT', a + 0.15, t, 420, s.bms, [0, 0, 0.03], 62); badge('SYSTEM', 540, 530, 84, L(8, 'system') - 0.08, t, {color: '#FFD23F'});
  });
  fx(tBms + 0.05, 'pop', 0.8); fx(tBms + 0.2, 'ding', 0.55);

  /* ================= 9 how do you stop ================= */
  const tStand = L(9, 'standing'), tPlank = L(9, 'on'), tSo9 = L(9, 'so');
  shot('fast', L(9) - 0.05, (t, a) => {
    s.parts(7); put(town, 0, 0, 0); cruise(t, 9); mount(0.2, 0.008 * Math.sin(t * 40)); R.head.mood(1, 0.5); s.throttle(1);
    st.move({p: [6.5, 1.5, 8.5], q: [0.2, 2.0, 0], fov: 36}, {p: [5.5, 1.3, 8], q: [0.2, 2.0, 0], fov: 36}, prog(t, a, 2), 0.02, t); end(town); lines(t, 1); speedo(lerp(9, 15, ease(t, a, 1.2)), 330, '#FFD23F');
  });
  hum.push({name: 'motorhum', a: L(9), b: L(10), gain: 1}); fx(L(9), 'whoosh', 0.6);
  shot('plank', tStand - 0.05, (t, a) => {
    s.parts(7); put(town, 0, 0, 0); cruise(t, 9); mount(0.15, 0.008 * Math.sin(t * 40)); R.head.gaze(0, -1); R.head.mood(-0.5, 0.3); R.head.g.rotation.x = 0.35;
    const lo = t > tPlank - 0.1; st.move(lo ? {p: [1.4, 1.5, 4.8], q: [-0.2, 0.75, 0], fov: 34} : {p: [-0.5, 4.6, 9.5], q: [0, 2.6, 0], fov: 34}, lo ? {p: [1.0, 1.3, 4.4], q: [-0.2, 0.7, 0]} : {p: [-0.3, 4.2, 9], q: [0, 2.5, 0]}, prog(t, lo ? tPlank : a, 1.5), 0.015, t); end(town); lines(t, 0.9, 300, 1500);
    if (lo) badge('ON A PLANK', 540, 380, 120, tPlank, t, {color: '#FFD23F'}); else badge('STANDING UP', 540, 380, 110, a + 0.05, t);
  });
  const duckWalk = (t, x0, z0, v = 0.9) => ducks.forEach((m, i) => { m.visible = true; m.position.set(x0 + (i ? 0.25 * Math.sin(i * 2) : 0), 0.02 + 0.06 * Math.abs(Math.sin(t * 9 + i)), z0 + t * v - i * 0.85 - (i ? 0.3 : 0)); m.rotation.set(0.0, -PI / 2, 0.12 * Math.sin(t * 9 + i)); });
  shot('how', tSo9 - 0.05, (t, a) => {
    s.parts(7); put(town, 0, 0, 0); cruise(t, 9); mount(0.05); R.head.mood(-1, 1); R.head.gaze(0, 0); R.arms(0.3, 0.3, 1.0, 1.0); duckWalk(t - a, 9, -1.5);
    st.move({p: [12.5, 2.2, 1.6], q: [0, 2.2, 0], fov: 30}, {p: [10.5, 2.4, 1.2], q: [0, 2.4, 0], fov: 26}, ease(t, a, 1.6), 0.02, t); end(town); O.text('HOW DO YOU', 540, 300, 110, {scale: clamp(spring(t, a + 0.1, 2.4, 8), 0, 1.2)}); O.text('STOP?', 540, 440, 190, {color: '#ff6b6b', scale: clamp(spring(t, L(9, 'stop') - 0.05, 2.4, 7), 0, 1.25)});
  });
  fx(tSo9 + 0.1, 'quack', 0.7); fx(L(9, 'stop'), 'brake', 0.5);

  /* ================= 10 regenerative braking ================= */
  const tNow = L(10, 'now'), tIt = L(10, 'it'), tAnd10 = L(10, 'and'), tRegen = L(10, "that's");
  const gen = (t, a) => { s.root.visible = false; motor2.visible = true; motor2.position.set(0, 3.3, 0); motor2.userData.rot.rotation.z = -(t - a) * 3 - 1; motor2.userData.coils.forEach((m, i) => { const ang = i * 0.698 + (t - a) * 3 + 1; m.material.emissiveIntensity = 0.5 + 0.5 * Math.sin(ang * 8); }); st.sunAt(sVio, 0, 0, 0); };
  shot('letspin', L(10) - 0.05, (t, a) => {
    gen(t, a); motor2.rotation.set(0, 0.45, 0); st.move({p: [-2.5, 4.5, 14.5], q: [0, 3.2, 0], fov: 34}, {p: [-1.5, 3.8, 13], q: [0, 3.3, 0]}, prog(t, a, 2.2)); end(sVio); badge('WHEEL SPINS MOTOR', 540, 330, 80, L(10, 'wheel') - 0.05, t);
  });
  fx(L(10) + 0.1, 'rewind', 0.6);
  shot('generator', tNow - 0.05, (t, a) => {
    gen(t, a + 2); motor2.rotation.set(0, -0.2, 0); bolts.forEach((m, i) => { const u = ((t - a) * 1.4 + i / 6) % 1, an = i * 1.047 + 0.4; m.visible = t > L(10, 'generator') - 0.1; m.position.set(Math.cos(an) * (1 + u * 3.2), 3.3 + Math.sin(an) * (1 + u * 3.2), 1.2); m.scale.setScalar(1.6 * (1 - u * 0.6)); m.rotation.set(t * 5, t * 3, 0); });
    st.move({p: [0.6, 3.4, 11.5], q: [0, 3.3, 0], fov: 34}, {p: [0, 3.3, 10.4], q: [0, 3.3, 0]}, prog(t, a, 2)); end(sVio); badge('GENERATOR', 540, 330, 124, L(10, 'generator') - 0.08, t, {color: '#FFD23F'});
  });
  fx(L(10, 'generator') - 0.05, 'zap', 0.8);
  shot('drag', tIt - 0.05, (t, a) => {
    s.parts(7); const k = prog(t, a, tAnd10 - a), v = lerp(9, 4.5, k), d = (t - a) * 9 - 2.25 * k * (t - a); put(town, 0, 0, 0); s.roll(d); C.scroll(L(10) + d * K); mount(-0.12); R.head.mood(0.5); s.throttle(0);
    dragA.visible = true; dragA.position.set(-AX * K + 0.4, 1.3, 1.2); dragA.rotation.set(0, 0, PI / 2); dragA.scale.setScalar(1.2 + 0.5 * clamp(spring(t, a + 0.15, 2.4, 8), 0, 1.2) + 0.08 * Math.sin(t * 12));
    st.move({p: [-3.5, 2.4, 11.5], q: [-0.6, 1.7, 0], fov: 34}, {p: [-2.5, 2.2, 11], q: [-0.6, 1.6, 0]}, prog(t, a, 2)); end(town); lines(t, 0.8 * (1 - k)); speedo(lerp(15, 8, k), 330, '#ffb14d');
  });
  fx(tIt, 'motordown', 0.7);
  shot('power', tAnd10 - 0.05, (t, a) => {
    s.parts(7); put(sGold, 0.5, 1.0, 0, -0.25, 3.6); s.roll((t - a) * 3); const A = s.hub.localToWorld(new THREE.Vector3()), B = s.pack.localToWorld(new THREE.Vector3(0.1, -0.04, 0));
    dGold.forEach((m, i) => { const u = ((t - a) * 1.1 + i / 10) % 1; m.visible = true; m.position.copy(A.clone().lerp(B, u)); m.position.z += 0.75; m.position.y += 0.25 * Math.sin(u * PI); m.scale.setScalar(2.2 * (0.6 + 0.4 * Math.sin(u * PI))); });
    st.move({p: [-1.6, 2.4, 9.5], q: [-0.6, 1.5, 0], fov: 34}, {p: [-1.0, 2.2, 8.6], q: [-0.4, 1.5, 0]}, prog(t, a, 2.2)); end(sGold); battery(540, 380, 0.62 + 0.03 * prog(t, a, tRegen - a)); badge('POWER BACK IN', 540, 540, 80, L(10, 'back') - 0.1, t, {color: '#8ef06a'});
  });
  fx(tAnd10 + 0.15, 'chargeup', 0.6);
  shot('regen', tRegen - 0.05, (t, a) => {
    s.parts(7); const k = ease(t, a, 1.1), d = k * 2.2; put(town, -1.2 + d, 0, 0); s.roll(d); mount(-0.1 * (1 - k)); R.head.mood(0.9); blinky(t); duckWalk(t - a + 1.6, 4.0, -1.8);
    st.move({p: [3.2, 2.8, 13], q: [1.3, 1.7, 0], fov: 34}, {p: [2.6, 2.5, 12.4], q: [1.2, 1.6, 0]}, prog(t, a, 2.4)); end(town); label('REGENERATIVE BRAKING', a + 0.12, t, 400, s.hub, [0, 0, 0.12], 62);
  });
  fx(tRegen + 0.1, 'ding', 0.55); fx(tRegen + 0.6, 'quack', 0.6); fx(tRegen + 1.2, 'quack', 0.45);

  /* ================= 11 a full battery ================= */
  const tBut11 = L(11, 'but'), tFull = L(11, 'a', 2), tSo11 = L(11, 'so'), tOn = L(11, 'on'), tDis = L(11, 'disappear') - 0.05;
  shot('pays', L(11) - 0.05, (t, a) => {
    s.parts(7); put(sGold, 0.4, 0, 0, -0.4, 3.0); s.roll((t - a) * 3); const A = s.hub.localToWorld(new THREE.Vector3());
    coins.forEach((m, i) => { const u = (t - a) * 1.5 - i * 0.14; m.visible = u > 0 && u < 1.4; m.position.set(A.x + (rnd(i) - 0.3) * 2.4 * u, A.y + 3.6 * u - 2.6 * u * u, A.z + 0.9 + rnd(i + 4) * 0.6); m.rotation.set(PI / 2 + u * 9, u * 5, 0); m.scale.setScalar(1.6); });
    st.move({p: [0.5, 3.0, 11.5], q: [-0.2, 1.6, 0], fov: 34}, {p: [0, 2.6, 10.5], q: [-0.3, 1.5, 0]}, prog(t, a, 2)); end(sGold); badge('IT PAYS YOU!', 540, 400, 124, L(11, 'pays') - 0.1, t, {color: '#8ef06a', rot: -0.04});
  });
  fx(L(11, 'pays') - 0.05, 'coins', 0.8);
  shot('remember', tBut11 - 0.05, (t, a) => {
    showPack(packB, sMint); const B = packB.userData; B.board.visible = true; B.eye.position.set(1.1 + 0.3 * Math.sin(t * 5), 0.24, 0); B.eye.scale.setScalar(1 + 0.3 * Math.sin(t * 10));
    st.move({p: [6.5, 4.0, 7.5], q: [1.4, 0.6, -0.2], fov: 34}, {p: [5.6, 3.2, 6.2], q: [1.5, 0.6, -0.4]}, prog(t, a, 2)); end(sMint); badge('REMEMBER ME?', 540, 380, 104, L(11, 'remember') - 0.05, t);
  });
  fx(L(11, 'remember'), 'blink', 0.5);
  shot('full', tFull - 0.05, (t, a) => {
    showPack(packB, sMint); const B = packB.userData; B.board.visible = true; B.arm.rotation.z = 0.9; B.eye.material.color.set(0xff4b4b); B.eye.material.emissive.set(0xff4b4b);
    dMint.forEach((m, i) => { const u = ((t - a) * 0.8 + i / 8) % 1; m.visible = true; const bounce = u > 0.5; m.position.set(bounce ? lerp(2.9, 6.5, (u - 0.5) * 2) : lerp(7, 2.9, u * 2), 0.75 + (bounce ? 2.2 * Math.sin((u - 0.5) * 2 * PI) : 0), 1.75 + (bounce ? (u - 0.5) * 2.5 : 0)); });
    st.move({p: [7.5, 6.5, 9.5], q: [2.2, 0.6, 0], fov: 34}, {p: [7.0, 5.8, 8.6], q: [2.3, 0.6, -0.1]}, prog(t, a, 2.4)); end(sMint); battery(540, 360, 1); badge('NO ROOM', 540, 520, 110, L(11, "can't") - 0.05, t, {color: '#ff6b6b'});
  });
  fx(L(11, "can't"), 'buzz', 0.6); fx(tFull + 0.4, 'boing', 0.4); fx(tFull + 1.1, 'boing', 0.4);
  const TH = Math.tan(HILL), slope = (x, k = K) => { s.root.position.set(x * Math.cos(HILL), -x * Math.sin(HILL), 0); s.root.rotation.set(0, 0, -HILL); s.root.scale.setScalar(k); if (s.root.parent !== hillS) hillS.add(s.root); st.sunAt(hillS, s.root.position.x, s.root.position.y, 0); };
  const hillCam = (x, dz = 13, up = 2.4, lead = 0.5) => { const cx = x * Math.cos(HILL), cy = -x * Math.sin(HILL); return {p: [cx + lead + 0.8, cy + up + 0.6, dz], q: [cx + lead, cy + up - 0.5, 0], fov: 34}; };
  shot('charged', tSo11 - 0.05, (t, a) => {
    s.parts(7); slope(-9); plug.visible = true; plug.position.set(s.root.position.x - 2.4, s.root.position.y + 0.75, -1.6); plug.rotation.z = -HILL; mount(0.05); R.head.mood(1); blinky(t); s.root.rotation.z = -HILL;
    st.move(hillCam(-9, 13, 1.9, 0.6), hillCam(-9, 12, 1.8, 0.8), prog(t, a, 1.6)); end(hillS); battery(540, 360, 1); badge('FRESHLY CHARGED', 540, 520, 78, a + 0.1, t, {color: '#8ef06a'});
  });
  fx(tSo11 + 0.05, 'ding', 0.5);
  shot('hill', tOn - 0.05, (t, a) => {
    s.parts(7); const u = t - a, x = -9 + u * 2.5 + u * u * 2.6; slope(x); s.roll(x + 9); mount(-0.2, 0.01 * Math.sin(t * 40)); const pan = t > tDis - 0.6; R.head.mood(pan ? -1 : 0.3, pan ? 1 : 0); R.arms(0.2, 0.2, 1.0, 1.0); s.throttle(0);
    st.move(hillCam(x, 13, 2.4, 1.5), hillCam(x, 11, 2.2, 2.2), prog(t, a, 3.2), pan ? 0.04 : 0, t); end(hillS); lines(t, clamp(u * 0.3, 0, 1)); speedo(lerp(8, 27, clamp(u / 3.4)), 330, pan ? '#ff6b6b' : undefined); badge('NO BRAKE!', 540, 500, 150, tDis, t, {color: '#ff6b6b', rot: -0.05});
  });
  fx(tOn + 0.2, 'whoosh', 0.5); fx(tDis, 'slide', 0.6); hum.push({name: 'wind', a: tOn, b: L(12), gain: 1.3});

  /* ================= 12 the second brake ================= */
  const tSec = L(12, 'second') - 0.08, tOne = L(12, 'one'), tSq = L(12, 'squeezes'), tDisc = L(12, "that's"), tIn = L(12, 'in'), tTwo = L(12, 'two');
  shot('second', L(12) - 0.05, (t, a) => {
    s.parts(6); put(sRed, -2.33, 0, 0, -0.5, 3.4); const d = drop(t, tSec - 0.28, 0.3); s.disc.visible = t > tSec - 0.28; s.disc.position.z = d * 1.6; s.disc.position.y = d * 0.5; s.lever.scale.setScalar(clamp(spring(t, tSec + 0.3, 2.6, 8), 0.01, 1.3));
    st.move({p: [1.6, 2.6, 9.5], q: [-0.2, 1.5, 1.2], fov: 34}, {p: [1.2, 2.2, 8.4], q: [-0.2, 1.4, 1.2]}, prog(t, a, 2)); end(sRed); badge('BRAKE No. 2', 540, 400, 124, tSec, t, {color: '#FFD23F'});
  });
  fx(tSec + 0.02, 'clunk', 0.9); fx(tSec + 0.3, 'snap', 0.7);
  shot('squeeze', tOne - 0.05, (t, a) => {
    s.parts(6); put(sRed2, -3.73, 0.3, 0, -0.3, 5); const g = ease(t, tSq - 0.05, 0.15), w = t < tSq ? (t - a) * 9 : (tSq - a) * 9 + 9 * (1 - Math.exp(-(t - tSq) * 2.5)) / 2.5; s.roll(w * R1); s.caliper.position.z = 0.135 - 0.012 * g; s.caliper.scale.set(1, 1, 1 - 0.25 * g);
    const P = s.caliper.localToWorld(new THREE.Vector3()); sparks.forEach((m, i) => { const u = ((t - tSq) * 3 + i / 10) % 1; m.visible = t > tSq && t < tSq + 1.2; m.position.set(P.x - u * (1 + rnd(i) * 2), P.y + (rnd(i + 3) - 0.3) * 1.6 * u - u * u, P.z + 0.6 + rnd(i + 5)); m.scale.setScalar(2.2 * (1 - u)); });
    st.move({p: [1.0, 3.0, 9.5], q: [0, 2.2, 1.2], fov: 34}, {p: [0.8, 2.8, 8.6], q: [0, 2.2, 1.2]}, prog(t, a, 2.4), t > tSq ? 0.02 * Math.exp(-3 * (t - tSq)) : 0, t); end(sRed2); badge('SQUEEZE', 540, 380, 140, tSq - 0.05, t);
  });
  fx(tSq, 'brake', 0.9); fx(tSq + 0.1, 'squeak', 0.5);
  shot('discbrake', tDisc - 0.05, (t, a) => {
    s.parts(6); const k = 1 - Math.exp(-(t - a) * 2.6), x = 2 + k * 2.2; slope(x); s.roll(x); s.brake(1); mount(-0.25 * (1 - k)); R.head.mood(0.9, 0.4 * (1 - k)); blinky(t);
    st.move(hillCam(4.2, 10.5, 1.9, 0.6), hillCam(4.2, 9.6, 1.7, 0.7), prog(t, a, 2)); end(hillS); label('DISC BRAKE', a + 0.12, t, 420, s.disc, [0, 0.1, 0.14], 84);
  });
  fx(tDisc, 'brake', 0.6); fx(tDisc + 0.12, 'ding', 0.55);
  shot('law', tIn - 0.05, (t, a) => {
    s.parts(6); put(sLaw, 0, 0, 0, -0.35 + (t - a) * 0.12, 2.2); st.move({p: [1.5, 3.4, 12.5], q: [0.1, 2.3, 0], fov: 34}, {p: [0.8, 3.0, 11.6], q: [0.1, 2.2, 0]}, prog(t, a, 3)); end(sLaw);
    const k = clamp(spring(t, a + 0.1, 2.4, 8), 0, 1.15), c = ctx; c.save(); c.translate(540, 330); c.scale(k, k); c.fillStyle = '#1b1830'; c.beginPath(); c.roundRect(-330, -112, 660, 224, 36); c.fill(); ['#2b2b2b', '#e2574c', '#ffd23f'].forEach((col, i) => { c.fillStyle = col; c.beginPath(); c.roundRect(-316, -98 + i * 65.3, 632, 65.4, i === 0 ? [24, 24, 0, 0] : i === 2 ? [0, 0, 24, 24] : 0); c.fill(); }); c.restore();
    O.text('GERMANY: 2 BRAKES', 540, 330, 62, {scale: k}); label('1', tTwo, t, 620, s.hub, [0, 0, 0.12], 90); const q = clamp(spring(t, tTwo + 0.25, 2.3, 9), 0, 1.2); if (q > 0.01) O.callout('2', 800, 760, st.px(s.disc, [0, 0.1, 0.14]), q, 90);
  });
  fx(tIn + 0.1, 'stamp', 0.8); fx(tTwo, 'tick', 0.8); fx(tTwo + 0.25, 'tick', 0.8);

  /* ================= 13 hinge + recall ================= */
  const tSo13 = L(13, 'so'), tHinge = L(13, 'hinge') - 0.08, tBut13 = L(13, 'but', 2), tMid = L(13, 'fold') - 0.02, tIn13 = L(13, 'in'), tRec = L(13, 'recalled');
  shot('desk', L(13) - 0.05, (t, a) => {
    s.parts(7); s.disc.visible = s.lever.visible = true; table.visible = true; table.position.set(2.6, 0, 0); table.scale.setScalar(1.25); const hitT = L(13, 'fit'), k = prog(t, a, hitT - a), b = t > hitT ? 0.5 * (1 - Math.exp(-(t - hitT) * 5)) : 0; put(sOffice, lerp(-5, -1.55, k * (2 - k)) - b, 0, 0.4, 0, K); s.roll(s.root.position.x); if (t > hitT) s.root.rotation.z = 0.05 * Math.exp(-6 * (t - hitT)) * Math.cos((t - hitT) * 30);
    st.move({p: [-2.4, 3.4, 14.5], q: [-1.2, 1.7, 0], fov: 34}, {p: [-0.6, 3.0, 13.5], q: [0.2, 1.6, 0]}, prog(t, a, 2), t > hitT ? 0.06 * Math.exp(-6 * (t - hitT)) : 0, t); end(sOffice); badge('BONK', 540, 400, 170, hitT, t, {color: '#ff6b6b', rot: 0.05});
  });
  fx(L(13, 'fit'), 'thud', 0.9);
  shot('hinge', tSo13 - 0.05, (t, a) => {
    s.parts(8); table.visible = true; table.position.set(2.6, 0, 0); table.scale.setScalar(1.25); const f = ease(t, tHinge + 0.25, 0.5), sl = ease(t, tHinge + 0.85, 0.7); s.hinge.scale.setScalar(clamp(spring(t, tHinge - 0.1, 2.6, 8), 0.01, 1.3)); s.fold(f); put(sOffice, -2.05 + sl * 4.2, 0, 0.4, 0, K); s.roll(sl * 4.2);
    st.move({p: [-1.6, 2.8, 12], q: [-1.2, 1.5, 0], fov: 34}, {p: [0.8, 2.4, 12], q: [1.0, 1.2, 0]}, ease(t, tHinge + 0.6, 1.2)); end(sOffice); label('HINGE', tHinge, t, 420, s.hinge, [0, 0.06, 0.1]);
  });
  fx(tHinge - 0.08, 'pop', 0.8); fx(tHinge + 0.3, 'creak', 0.6); fx(tHinge + 0.75, 'clunk', 0.7); fx(tHinge + 0.9, 'slide', 0.4);
  shot('midride', tBut13 - 0.05, (t, a) => {
    s.parts(8); const u = Math.max(0, t - tMid), v = 6, d = (t - a) * v - (u > 0 ? v * (u - (1 - Math.exp(-u * 3)) / 3) : 0); put(town, 0, 0, 0); s.roll(d); C.scroll(d * K); s.fold(Math.min(1, u * 6) * 0.95);
    if (u <= 0) { mount(0.1); R.head.mood(0.8); blinky(t); } else { const k = Math.min(1, u * 3.2); mount(0.1 + k * 1.2); R.body.position.set(0, -0.2 * k, 0.5 * k); R.arms(0.6, 0.6, 2.2, 2.2); R.head.mood(-1, 1); R.root.position.y -= 0; }
    st.move({p: [4.6, 3.0, 11.5], q: [0.4, 2.0, 0], fov: 34}, {p: [3.6, 2.4, 10.5], q: [0.8, 1.5, 0]}, ease(t, tMid, 0.6), u > 0 ? 0.1 * Math.exp(-5 * u) : 0, t); end(town); badge('MID-RIDE?!', 540, 380, 130, tMid + 0.05, t, {color: '#ff6b6b', rot: -0.05});
  });
  fx(tMid, 'crack', 0.9); fx(tMid + 0.25, 'thud', 0.9); fx(tMid + 0.4, 'slide', 0.5);
  shot('recall', tIn13 - 0.05, (t, a) => {
    s.root.visible = false; crowd.visible = true; crowd.position.set(0, 0, 3); crowd.children.forEach((m) => { const i = m.userData.i, k = clamp(spring(t, a + 0.05 + (i % 12) * 0.03 + Math.floor(i / 12) * 0.08, 2.6, 8), 0, 1.15); m.scale.setScalar(Math.max(0.01, k)); m.rotation.y = 0.5; });
    st.sunAt(sLaw, 0, 0, 0); st.move({p: [2, 6.5, 17], q: [0, 0.6, -3], fov: 36}, {p: [1, 9.5, 19], q: [0, 0, -4], fov: 38}, ease(t, a, 4)); end(sLaw);
    const n = Math.round(220000 * ease(t, L(13, 'over') - 0.2, 1.0) / 1000) * 1000; O.text(n.toLocaleString('en-US'), 540, 330, 150, {color: '#FFD23F'}); O.text('SCOOTERS', 540, 460, 80); const k = clamp(spring(t, tRec - 0.05, 2.4, 7), 0, 1.25); if (k > 0.01) O.pill('RECALLED · 2025', 540, 610, 84, {scale: k, bg: '#ff4b4b', color: '#fff', rot: -0.06});
  });
  [0, 1, 2, 3, 4, 5, 6].forEach((i) => fx(tIn13 + 0.1 + i * 0.09, 'tick', 0.5)); fx(tRec - 0.05, 'stamp', 1);

  /* ================= 14 safety latch ================= */
  const tLock = L(14, 'second') - 0.1, tLatch = L(14, "that's");
  shot('latch', L(14) - 0.05, (t, a) => {
    s.parts(9); put(sLatch, -2.1, 0, -1.96, -0.75, 4); const d = drop(t, tLock - 0.28, 0.28); s.latch.visible = t > tLock - 0.28; s.latch.position.y = 0.18 + d * 0.8; const j = t > tLatch + 0.5 ? 0.03 * Math.sin((t - tLatch) * 34) * Math.exp(-(t - tLatch - 0.5) * 3) : 0; s.stem.rotation.z = j;
    st.move({p: [1.2, 3.6, 8.5], q: [0, 2.4, 0], fov: 34}, {p: [0.9, 3.2, 7.4], q: [0, 2.5, 0]}, prog(t, a, 3)); end(sLatch); if (t < tLatch) badge('LOCK No. 2', 540, 400, 120, tLock, t, {color: '#FFD23F'}); label('SAFETY LATCH', tLatch + 0.05, t, 420, s.latch, [0.05, 0, 0.08], 84);
  });
  fx(tLock + 0.02, 'snap', 1); fx(tLatch + 0.12, 'ding', 0.55); fx(tLatch + 0.5, 'rattle', 0.4);

  /* ================= 15 recap + loop ================= */
  const tA2 = L(15, 'a', 2), tA3 = L(15, 'a', 3), tAnd15 = L(15, 'and'), tLoop = L(15, 'and', 2), tStill = L(15, 'still');
  shot('recap1', L(15) - 0.05, (t, a) => { s.parts(9); put(sR1, 1.6, 0, 0, -0.5 + (t - a) * 0.2, 3.4); s.roll((t - a) * 3); st.move({p: [-2.2, 2.2, 9], q: [-0.8, 1.0, 0], fov: 34}, {p: [-2.0, 1.8, 8], q: [-0.8, 0.9, 0]}, prog(t, a, 2)); end(sR1); label('MOTOR IN THE WHEEL', a + 0.1, t, 400, s.hub, [0, 0, 0.12], 70); });
  shot('recap2', tA2 - 0.05, (t, a) => { s.parts(9); put(sR2, 0.1, 0, 0, 0.35, 2.2); s.roll((t - a) * 3); const A = s.hub.localToWorld(new THREE.Vector3()); st.move({p: [1.0, 3.2, 12], q: [0, 2.2, 0], fov: 34}, {p: [0.6, 2.9, 11.2], q: [0, 2.1, 0]}, prog(t, a, 2)); end(sR2); const [x, y] = st.px(s.hub); for (let i = 0; i < 3; i++) { const u = ((t - a) * 1.3 + i / 3) % 1; O.text('⚡', x + 40 + u * 120, y - 60 - u * 220, 90, {alpha: Math.sin(u * PI), color: '#FFD23F'}); } label('BRAKE THAT MAKES POWER', a + 0.1, t, 400, null, null, 62); });
  shot('recap3', tA3 - 0.05, (t, a) => { s.parts(9); put(sR3, 0.2, 1.0, 0, -0.15, 3.8); s.led.material.emissiveIntensity = 0.5 + 0.5 * Math.sin(t * 10); st.move({p: [1.6, 2.8, 9], q: [0.6, 1.7, 0], fov: 34}, {p: [1.2, 2.4, 8], q: [0.7, 1.7, 0]}, prog(t, a, 2)); end(sR3); label('BATTERY THAT KNOWS', a + 0.1, t, 400, s.bms, [0, 0, 0.03], 66); badge('WHEN TO STOP', 540, 510, 80, L(15, 'when') - 0.05, t, {color: '#FFD23F'}); });
  fx(L(15) + 0.1, 'tick', 0.8); fx(tA2 + 0.05, 'zap', 0.5); fx(tA3 + 0.05, 'blink', 0.6);
  shot('afraid', tAnd15 - 0.05, (t, a) => {
    s.parts(9); const k = 1 - Math.exp(-(t - a) * 3.2), x = -3.2 + k * 2.6; put(town, x, 0, 0); s.roll(x); s.brake(1); hole.visible = true; hole.position.set(2.6, 0.004, 0); hole.scale.setScalar(1.1); const sh = t > tStill ? 0.02 * Math.sin(t * 55) : 0; s.root.position.x += sh; mount(-0.2 * (1 - k)); R.head.mood(-1, 0.8); R.head.gaze(0.7, -0.8);
    st.move({p: [2.5, 2.6, 12.5], q: [0.6, 1.5, 0], fov: 34}, {p: [2.8, 1.8, 10.5], q: [1.0, 1.1, 0]}, ease(t, a, 2.4)); end(town); badge('NOPE', 540, 400, 170, tStill + 0.1, t, {color: '#ff6b6b', rot: -0.05});
  });
  fx(tAnd15 + 0.1, 'brake', 0.7); fx(tStill + 0.1, 'shiver', 0.5);
  shot('loop', tLoop - 0.05, (t, a) => {
    s.parts(0); put(shop, 0.1, 0, 0.6, -0.5, 2.3); const k = ease(t, a, duration - a - 0.05); s.drill.position.y = 3.2 * (1 - k * 0.25) + 0.08 * Math.sin(t * 6); s.drill.rotation.z = 0.6; s.straps.forEach((m) => (m.visible = false));
    st.move({p: [2.6, 5.8, 13.5], q: [0.2, 1.6, 0.4], fov: 34}, {p: [1.5, 5.2, 12.5], q: [0.2, 1.3, 0.4]}, k); end(shop);
  });
  fx(tLoop + 0.1, 'whoosh', 0.5);
  return film.done();
};
