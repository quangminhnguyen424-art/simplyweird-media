// "If you build a space suit, don't forget the underwear": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, rnd, mesh, group, box, ball, cyl, ringGeo, toon, flat, arrow} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeAstro} from './suit.js';
import {space, link, potato, straw, layers, rock, bullet, plateBig, thermo} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI;
  /* ---------- sets ---------- */
  const sp = st.scene('#0c1440', '#02030c', {area: 10, hemi: 1.6, sky: 0xdfe8ff, ground: 0x6f8fd0, power: 2.2}), SP = space(sp);
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 9});
  const labFloor = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, p: [0, -1.74, 0], r: [-PI / 2, 0, 0], line: 0}); labFloor.material = labFloor.material.clone();
  const MOOD = Object.fromEntries(Object.entries({boil: ['#8a2f45', '#e0707f', 0xb04f62], pump: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], gauge: ['#23408f', '#6f9cf0', 0x3558b5], pleat: ['#23796b', '#63c7a6', 0x36947f], straw: ['#c0702a', '#ffc46b', 0xe08f3c], layers: ['#5a4fa8', '#8f7be0', 0x6a5fc0], potato: ['#8a4a20', '#f0a860', 0xb86a34], under: ['#1f5f9e', '#8fd0f2', 0x3f86c7], ice: ['#16335f', '#5f9fe0', 0x2a4f8f], diaper: ['#8a3560', '#e07a8f', 0xb04f72], recap: ['#23796b', '#63c7a6', 0x36947f]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labFloor.material.color.set(MOOD[n].f); };
  const k = makeAstro(sp);
  const put = (scene, x = 0, y = 0, z = 0) => { if (k.root.parent !== scene) scene.add(k.root); k.root.position.set(x, y, z); st.sunAt(scene, x, y + 1, z); };
  const orb = (c, d, az, el = 0.08, fov = 30) => ({p: [c[0] + d * Math.sin(az) * Math.cos(el), c[1] + d * Math.sin(el), c[2] + d * Math.cos(az) * Math.cos(el)], q: c, fov});

  /* ---------- extras ---------- */
  const ex = [], keep = (o) => { ex.push(o); return o; };
  const teth = keep(link(sp));
  const puffsOf = (scene, n, col, r = 0.12) => [...Array(n)].map(() => keep(mesh(ball(r, 10, 8), col, {parent: scene, mat: toon(col, {opacity: 0.8}).clone(), line: 0, shadow: false})));
  const boilB = puffsOf(lab, 12, 0xffffff, 0.07), o2 = puffsOf(lab, 10, 0x9fe3ff, 0.1), spVap = puffsOf(sp, 8, 0xffffff, 0.2), sparks = puffsOf(sp, 10, 0xfff3a0, 0.08);
  const arrowsOf = (scene, n, col, len = 1.2, t = 0.11) => [...Array(n)].map(() => keep(arrow(scene, len, col, {t})));
  const redS = arrowsOf(sp, 4, 0xff4b4b, 0.8, 0.09), yelS = arrowsOf(sp, 3, 0xffd23f, 1.4, 0.12), redL = arrowsOf(lab, 3, 0xff4b4b, 1.3, 0.12), bluL = arrowsOf(lab, 3, 0x6fd0ff, 1.0, 0.1);
  const pot = keep(potato(lab)), strw = keep(straw(lab)), LY = keep(layers(lab)), rk = keep(rock(sp)), rkL = keep(rock(lab, 0.2)), bul = keep(bullet(sp)), plb = keep(plateBig(lab)), therm = keep(thermo(sp));
  const trail = keep(mesh(box(2.2, 0.05, 0.05, 0.02), 0xffffff, {parent: sp, mat: flat(0xffffff, 0.6), line: 0, shadow: false}));

  const film = makeFilm(st, words, {z0: 1.15, zoom: {hook: 1.3, loop: 1.3, outside: 1.2, stiff: 1.25, specks: 1.25, perfect: 1.2, pack: 1.1}, reset: () => {
    ex.forEach((x) => (x.visible = false)); k.parts(0); k.bag.scale.setScalar(1); [k.aL, k.aR, k.lL, k.lR].forEach((l) => l.pleats.scale.setScalar(1)); k.root.rotation.set(0, 0, 0);
  }});
  const {O, L, duration, shot, fx, label, badge} = film, ctx = O.c;
  const end = (s) => { st.draw(s); st.vignette(); };
  const wash = (col, a, add = false) => { if (a > 0.005) { if (add) { const g = ctx.createRadialGradient(920, 160, 40, 920, 160, 1700); g.addColorStop(0, col.replace('A', Math.min(1, a * 2.4).toFixed(3))); g.addColorStop(0.35, col.replace('A', (a * 0.9).toFixed(3))); g.addColorStop(1, col.replace('A', (a * 0.12).toFixed(3))); ctx.fillStyle = g; } else ctx.fillStyle = col.replace('A', a.toFixed(3)); ctx.fillRect(0, 0, 1080, 1920); } };
  const bob = (t, a = 0.12) => a * Math.sin(t * 1.3);
  const HATCH = [-2.25, 0.75, -0.3];
  /** Astronaut floating outside the station on the tether. */
  const out = (t, n, x = 0.9, y = 0.3, pose = 'float') => { k.parts(n); SP.update(t); put(sp, x, y + bob(t), 0); k.pose(pose, t); k.body.rotation.z = 0.07 * Math.sin(t * 0.9); teth.visible = true; teth.userData.set(HATCH, [x - 0.35, y + bob(t) + 0.25, -0.35]); k.blink(t); };
  const inLab = (t, n, under = false, x = 0, m) => { if (m) mood(m); k.parts(n, under); put(lab, x, 0, 0); k.blink(t); };
  const body = (x = 0.9, y = 0.3) => [x, y + 0.45, 0], headAt = (x = 0, y = 0) => [x, y + 1.78, 0];
  const clock2d = (x, y, r, turns) => { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#1b1830'; ctx.beginPath(); ctx.arc(0, 0, r + 12, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); ctx.strokeStyle = '#1b1830'; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(Math.sin(i * PI / 6) * r * 0.82, -Math.cos(i * PI / 6) * r * 0.82); ctx.lineTo(Math.sin(i * PI / 6) * r * 0.92, -Math.cos(i * PI / 6) * r * 0.92); ctx.stroke(); } const hand = (a, len, w, col) => { ctx.strokeStyle = col; ctx.lineWidth = w; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(a) * len, -Math.cos(a) * len); ctx.stroke(); }; hand(turns * PI * 2 / 12, r * 0.5, 16, '#1b1830'); hand(turns * PI * 2, r * 0.76, 10, '#ff4b4b'); ctx.restore(); };
  /** Pressure dial: v = 1 is normal air (14.7 psi), the green mark sits at 4.3. */
  const gauge2d = (x, y, r, psi, q = 1) => { if (q < 0.02) return; ctx.save(); ctx.translate(x, y); ctx.scale(q, q); ctx.fillStyle = '#1b1830'; ctx.beginPath(); ctx.arc(0, 0, r + 14, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fill(); const ang = (p) => PI * 0.8 + (p / 16) * PI * 1.4; ctx.lineWidth = 26; ctx.lineCap = 'butt'; ctx.strokeStyle = '#ff6b6b'; ctx.beginPath(); ctx.arc(0, 0, r * 0.78, ang(6), ang(16)); ctx.stroke(); ctx.strokeStyle = '#35c26b'; ctx.beginPath(); ctx.arc(0, 0, r * 0.78, ang(3), ang(6)); ctx.stroke(); ctx.strokeStyle = '#c9d2e2'; ctx.beginPath(); ctx.arc(0, 0, r * 0.78, ang(0), ang(3)); ctx.stroke(); const a = ang(psi); ctx.strokeStyle = '#1b1830'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.7, Math.sin(a) * r * 0.7); ctx.stroke(); ctx.fillStyle = '#1b1830'; ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fill(); ctx.restore(); O.text(psi.toFixed(1) + ' psi', x, y + r + 70, 64, {scale: q}); };

  /* ---------- 0 hook: zip yourself into a bag of air ---------- */
  const tStep = L(0, 'step');
  const hookShot = (t, u) => { const x = lerp(-1.7, 0.9, smooth(clamp(u / 2.6))); out(t, 0, x, 0.3, u > 2.0 ? 'wave' : 'float'); k.face('happy'); st.move(orb([-0.5, 0.9, 0], 14.5, 0.22, 0.05), orb([-0.2, 0.8, 0], 13, 0.1, 0.03), smooth(clamp(u / 4))); end(sp); };
  shot('hook', 0, (t) => { hookShot(t, t); O.text('IF YOU BUILD A', 540, 250, 78); O.text('SPACE SUIT', 540, 372, 132, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the underwear", 540, 492, 58, 0.9, t); });
  fx(0.05, 'zip', 0.8); fx(tStep, 'whoosh', 0.6);
  shot('outside', tStep - 0.05, (t) => { hookShot(t, t); badge('A BAG OF AIR?', 540, 380, 104, L(0, 'space') - 0.1, t, {rot: -0.04}); });
  fx(L(0, 'space'), 'ding', 0.6);

  /* ---------- 1 no pressure: spit boils; so airtight and pumped up ---------- */
  const tWithout = L(1, 'without'), tSo1 = L(1, 'so'), tPumped = L(1, 'pumped');
  shot('noair', L(1) - 0.05, (t) => { out(t, 0, 0.6, 0.3); k.face('wow'); const s = 1 + 0.22 * ease(t, L(1, 'no'), 1.2); k.bag.scale.set(s, 1 + (s - 1) * 0.4, s); redS.forEach((a, i) => { a.visible = t > L(1, 'no'); const an = i * PI / 2 + PI / 4, r = 1.6 + 0.25 * ((t * 1.5) % 1); a.position.set(0.6 + Math.cos(an) * r, 0.9 + Math.sin(an) * r * 1.3, 0.4); a.rotation.set(0, 0, an - PI / 2); });
    st.move(orb(body(0.6), 12.5, 0.2), orb(body(0.6), 11.5, 0.08), prog(t, L(1), tWithout - L(1))); end(sp); badge('NO AIR PRESSING ON YOU', 540, 330, 76, L(1, 'no') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(1, 'no'), 'strain', 0.6);
  shot('spit', tWithout - 0.05, (t) => { inLab(t, 0, false, 0, 'boil'); k.bag.visible = false; const on = t > L(1, 'spit') - 0.1; k.face(on ? 'tongue' : 'wow', t); const tb = L(1, 'boil');
    boilB.forEach((b, i) => { const u = ((t - tb) * 1.6 + rnd(i) * 3) % 1; b.visible = t > tb - 0.3; b.position.set((rnd(i + 1) - 0.5) * 0.2, 1.47 + u * 0.35, 0.45 + (rnd(i + 2) - 0.5) * 0.12); b.scale.setScalar(0.5 + u * 1.3); });
    st.move(orb([0, 1.62, 0], 4.6, 0.3, 0.02), orb([0, 1.58, 0], 3.9, 0.12, 0.02), prog(t, tWithout, tSo1 - tWithout)); end(lab); badge('SPIT BOILS', 540, 330, 124, tb - 0.1, t, {color: '#ff8a8a', rot: -0.04}); badge('with no pressure', 540, 440, 60, tb + 0.2, t); });
  fx(L(1, 'spit'), 'pop', 0.6); fx(L(1, 'boil'), 'hiss', 0.7); fx(L(1, 'boil') + 0.4, 'pop', 0.6);
  shot('airtight', tSo1 - 0.05, (t) => { inLab(t, 1, false, 0, 'pump'); const p = ease(t, tPumped - 0.1, 0.7); k.puff(p * (1 + 0.05 * Math.sin(t * 14))); k.arms(lerp(0.22, 1.15, p), 0, lerp(0.22, 1.15, p), 0); k.legs(lerp(0.06, 0.38, p)); k.face(p > 0.5 ? 'wow' : 'happy');
    st.move(orb([0, 0.5, 0], 12.5, 0.3), orb([0, 0.5, 0], 11.5, 0.12), prog(t, tSo1, L(2) - tSo1)); end(lab); badge('AIRTIGHT', 540, 300, 112, L(1, 'airtight') - 0.1, t, {color: '#9BE564'}); badge('+ PUMPED UP', 540, 410, 76, tPumped - 0.1, t); });
  fx(L(1, 'airtight'), 'click', 0.8); fx(tPumped - 0.1, 'inflate', 0.9);

  /* ---------- 2 stiff as a balloon ---------- */
  const tBend = L(2, 'bending');
  shot('stiff', L(2) - 0.05, (t) => { out(t, 1, 0.5, 0.3, 'star'); k.face('wow'); k.body.rotation.z = 0.5 * Math.sin((t - L(2)) * 1.1);
    st.move(orb(body(0.5), 13.5, 0.15), orb(body(0.5), 12.5, 0.02), prog(t, L(2), tBend - L(2))); end(sp); badge('STIFF', 540, 300, 140, L(2, 'stiff') - 0.1, t, {color: '#ff8a8a'}); badge('as a balloon', 540, 420, 70, L(2, 'balloon') - 0.1, t); });
  fx(L(2, 'pump'), 'inflate', 0.6); fx(L(2, 'stiff'), 'squeak', 0.8); fx(L(2, 'balloon'), 'boing', 0.6);
  shot('bend', tBend - 0.05, (t) => { out(t, 1, 0.5, 0.3, 'star'); k.body.rotation.z = 0; const u = t - tBend, e = 0.55 * Math.abs(Math.sin(u * 5)) * Math.exp(-u * 0.5); k.arms(1.15, 0, 1.15, e); k.face('squint');
    st.move(orb([1.0, 1.35, 0], 7.0, 0.25, 0.05), orb([1.0, 1.35, 0], 6.4, 0.1, 0.03), prog(t, tBend, L(3) - tBend)); end(sp); badge("CAN'T BEND", 540, 330, 104, L(2, 'really') - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 540, 470, 62, clamp(spring(t, L(2, 'hard'), 2.4, 8), 0, 1.2)); });
  fx(tBend, 'strain', 0.8); fx(tBend + 0.65, 'boing', 0.6); fx(L(2, 'hard'), 'buzz', 0.5);

  /* ---------- 3 pure oxygen at low pressure ---------- */
  const tLess = L(3, 'less'), tThats3 = L(3, "that's");
  shot('oxygen', L(3) - 0.05, (t) => { inLab(t, 1, false, 0, 'gauge'); const d = ease(t, tLess, 1.3); k.puff(1 - d); k.arms(lerp(1.15, 0.3, d), 0.15 * d, lerp(1.15, 0.3, d), 0.15 * d); k.legs(lerp(0.38, 0.08, d)); k.face(d > 0.7 ? 'happy' : 'ok');
    o2.forEach((b, i) => { const u = ((t - L(3)) * 0.8 + i / 10) % 1; b.visible = t > L(3, 'pure') - 0.2 && t < tLess + 0.4; b.position.set(-2.6 + u * 2.4, 1.0 + 0.3 * Math.sin(i * 2 + t * 3), 0.5); b.scale.setScalar(1.2 - u * 0.6); });
    st.move(orb([0, 1.5, 0], 15, 0.25), orb([0, 1.5, 0], 14, 0.08), prog(t, L(3), tThats3 - L(3))); end(lab); badge('PURE OXYGEN', 540, 190, 92, L(3, 'pure') - 0.1, t, {color: '#9fe3ff'}); gauge2d(540, 470, 150, lerp(14.7, 4.3, d), clamp(spring(t, tLess - 0.3, 2.4, 8), 0, 1.1)); badge('less than 1/3', 860, 420, 50, L(3, 'third') - 0.1, t, {color: '#9BE564', rot: 0.08}); });
  fx(L(3, 'pure'), 'hiss', 0.5); fx(tLess, 'bendup', 0.4); fx(L(3, 'third'), 'ding', 0.6);
  shot('breathe', tThats3 - 0.05, (t) => { inLab(t, 1, false, 0, 'gauge'); k.puff(0); k.face('happy'); k.head.rotation.z = 0.08 * Math.sin(t * 3);
    k.root.position.y = 0.03 * Math.sin(t * 4);
    st.move(orb([0, 1.72, 0], 5.2, 0.2, 0.02), orb([0, 1.72, 0], 4.6, 0.05, 0.02), prog(t, tThats3, L(4) - tThats3)); end(lab); badge('ENOUGH TO BREATHE', 540, 330, 80, L(3, 'enough') - 0.1, t, {color: '#9BE564'}); O.mark(true, 540, 460, 60, clamp(spring(t, L(3, 'breathe'), 2.4, 8), 0, 1.2)); });
  fx(L(3, 'breathe'), 'ding', 0.8);

  /* ---------- 4 bends fight the pressure: pleats ---------- */
  const tSo4 = L(4, 'so'), tLike = L(4, 'like'), tEng = L(4, 'engineers');
  shot('fights', L(4) - 0.05, (t) => { out(t, 2, 0.7, 0.3, 'rest'); const u = t - L(4), e = 0.7 * Math.abs(Math.sin(u * 4)); k.arms(0.9, 0.1, 0.9, e); k.legs(0.2, 0, 0); k.face('squint'); redS.slice(0, 2).forEach((a, i) => { a.visible = true; a.position.set(2.5 + i * 0.3, 1.0 - i * 0.7 + 0.1 * Math.sin(t * 10), 0.4); a.rotation.set(0, 0, PI / 2 + (i ? 0.5 : -0.5)); });
    st.move(orb([1.0, 0.9, 0], 9.5, 0.2), orb([1.0, 0.9, 0], 8.8, 0.06), prog(t, L(4), tSo4 - L(4))); end(sp); badge('EVERY BEND', 540, 300, 96, L(4, 'bend') - 0.1, t); badge('fights the pressure', 540, 400, 62, L(4, 'fights') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(4, 'bend'), 'strain', 0.7); fx(L(4, 'fights'), 'boing', 0.5);
  shot('pleats', tSo4 - 0.05, (t) => { inLab(t, 3, false, 0, 'pleat'); const a = clamp(spring(t, L(4, 'elbows'), 2.6, 7), 0, 1.3), b = clamp(spring(t, L(4, 'knees'), 2.6, 7), 0, 1.3); k.aL.pleats.scale.setScalar(Math.max(0.01, a)); k.aR.pleats.scale.setScalar(Math.max(0.01, a)); k.lL.pleats.scale.setScalar(Math.max(0.01, b)); k.lR.pleats.scale.setScalar(Math.max(0.01, b)); k.arms(0.7, 0.3, 0.7, 0.3); k.legs(0.2); k.face('happy');
    st.move(orb([0, 0.3, 0], 11.5, 0.3), orb([0, 0.2, 0], 10.2, 0.12), prog(t, tSo4, tLike - tSo4)); end(lab); badge('PLEATS', 540, 300, 128, L(4, 'pleats') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(4, 'elbows'), 'pop', 0.8); fx(L(4, 'knees'), 'pop', 0.8); fx(L(4, 'pleats'), 'ding', 0.6);
  shot('straw', tLike - 0.05, (t) => { mood('straw'); k.root.visible = false; strw.visible = true; strw.position.set(0, 0.6, 0); strw.userData.bend(0.5 + 0.5 * Math.sin((t - tLike) * 6));
    st.move(orb([0.5, 0.5, 0], 8.5, 0.2), orb([0.5, 0.5, 0], 7.8, 0.05), prog(t, tLike, tEng - tLike)); end(lab); k.root.visible = true; badge('LIKE A BENDY STRAW', 540, 330, 80, tLike, t); });
  fx(tLike + 0.1, 'squeak', 0.7); fx(tLike + 0.6, 'squeak', 0.6);
  shot('convolute', tEng - 0.05, (t) => { out(t, 3, 0.7, 0.3, 'wave'); k.legs(0.15, 0.5 + 0.4 * Math.sin(t * 5), 0.5 - 0.4 * Math.sin(t * 5)); k.face('happy');
    st.move(orb([0.9, 0.7, 0], 11, 0.25), orb([0.9, 0.7, 0], 10, 0.08), prog(t, tEng, L(5) - tEng)); end(sp); label('CONVOLUTES', L(4, 'convolutes') - 0.1, t, 330, k.aR.j2, [0, 0, 0.2]); });
  fx(tEng, 'whoosh', 0.5); fx(L(4, 'convolutes'), 'ding', 0.8);

  /* ---------- 5 specks of rock: layers ---------- */
  const tSo5 = L(5, 'so'), tCoat = L(5, 'coated'), tTough = L(5, 'tough'), tShiny = L(5, 'shiny');
  shot('specks', L(5) - 0.05, (t) => { out(t, 3, 0.9, 0.5); k.face('wow'); const u = t - L(5, 'specks') + 0.2, x = -7 + ((u * 16) % 13); rk.visible = trail.visible = u > 0; rk.position.set(x, 2.3, 0.6); rk.rotation.set(t * 9, t * 7, 0); trail.position.set(x - 1.3, 2.3, 0.6); bul.visible = t > L(5, 'bullet') - 0.6; bul.position.set(-4.5 + (t - L(5, 'bullet') + 0.6) * 1.6, -1.5, 0.6);
    st.move(orb([0.2, 0.6, 0], 14, 0.12), orb([0.2, 0.6, 0], 13.2, 0.02), prog(t, L(5), tSo5 - L(5))); end(sp); badge('FASTER THAN A BULLET', 540, 250, 76, L(5, 'faster') - 0.1, t, {color: '#ff8a8a'}); if (bul.visible) { const p = st.px(bul, [0, 0.45, 0]); O.text('bullet', p[0], p[1], 44); } });
  fx(L(5, 'specks'), 'whoosh', 0.8); fx(L(5, 'fly'), 'whoosh', 0.8); fx(L(5, 'bullet'), 'whoosh', 0.7);
  const stack = (t, sp_, shown, hi, az = 0.5) => { mood('layers'); k.root.visible = false; LY.visible = true; LY.position.set(0, -0.6, 0); LY.userData.set(sp_, shown, hi); return az; };
  shot('layers', tSo5 - 0.05, (t) => { const n = Math.round(lerp(1, 14, ease(t, L(5, 'add'), L(5, 'fourteen') + 0.3 - L(5, 'add')))); stack(t, ease(t, L(5, 'up') - 0.2, 1.0), n);
    st.move(orb([0, 1.0, 0], 10.5, 0.7, 0.3), orb([0, 1.3, 0], 9.5, 0.45, 0.25), prog(t, tSo5, tCoat - tSo5)); end(lab); k.root.visible = true; O.text(String(n), 540, 300, 170, {color: '#FFD23F'}); badge('LAYERS', 540, 430, 80, L(5, 'layers') - 0.1, t); badge('up to', 330, 250, 50, L(5, 'up') - 0.1, t, {rot: -0.1}); });
  for (let i = 0; i < 5; i++) fx(L(5, 'add') + i * 0.28, 'tick', 0.7); fx(L(5, 'fourteen'), 'ding', 0.8);
  shot('holds', tCoat - 0.05, (t) => { stack(t, 1, 14, [0, 1]);
    st.move(orb([0, 1.3, 0], 13.5, 0.5, 0.25), orb([0, 1.1, 0], 12.5, 0.4, 0.2), prog(t, tCoat, tTough - tCoat)); end(lab); k.root.visible = true; badge('HOLDS THE AIR', 540, 330, 88, L(5, 'holds') - 0.1, t, {color: '#ffc27a'}); });
  fx(L(5, 'holds'), 'hiss', 0.4);
  shot('tough', tTough - 0.05, (t) => { stack(t, 1, 14, [10, 13]); const th = L(5, 'stop'), u = t - th; rkL.visible = true; if (u < 0) rkL.position.set(-3 - u * 9, 3.7 - u * 4, 0); else rkL.position.set(-3 - u * 4 + 0, 3.7 + u * 3 - u * u * 3, 0); rkL.position.x = u < 0 ? 0.2 + u * 9 : 0.2 + u * 3; rkL.rotation.set(t * 8, t * 6, 0);
    st.move(orb([0, 1.5, 0], 13.5, 0.45, 0.25), orb([0, 1.7, 0], 12.5, 0.35, 0.2), prog(t, tTough, tShiny - tTough)); end(lab); k.root.visible = true; badge('STOPS THE SPECKS', 540, 330, 84, th - 0.1, t, {color: '#9BE564'}); });
  fx(L(5, 'stop'), 'thud', 0.9); fx(L(5, 'stop') + 0.1, 'boing', 0.5);
  shot('shiny', tShiny - 0.05, (t) => { stack(t, 1, 14, [3, 9]); redL.forEach((a, i) => { a.visible = true; const u = ((t - tShiny) * 0.9 + i / 3) % 1; a.position.set(2.6 - u * 1.3, 1.6 + (i - 1) * 0.5 + Math.abs(u - 0.5) * 0.0, (i - 1) * 0.5); a.rotation.set(0, 0, u < 0.5 ? PI / 2 : -PI / 2); a.position.x = u < 0.5 ? 3.4 - u * 3 : 1.9 + (u - 0.5) * 3; a.scale.setScalar(0.7); });
    st.move(orb([0.3, 1.4, 0], 13.5, 0.35, 0.25), orb([0.3, 1.4, 0], 12.5, 0.25, 0.2), prog(t, tShiny, L(6) - tShiny)); end(lab); k.root.visible = true; badge('SLOWS THE HEAT', 540, 330, 88, L(5, 'slow') - 0.1, t, {color: '#ff8a8a'}); });
  fx(tShiny, 'ding', 0.5); fx(L(5, 'slow'), 'boing', 0.5);

  /* ---------- 6 hot sun, cold shade: white outside ---------- */
  const tShade = L(6, 'in', 2), tSo6 = L(6, 'so');
  const SILVER = 0xaab3c5;
  const tempShot = (t, hot) => { out(t, 4, 0.2, 0.3); k.tint(SILVER); therm.visible = true; therm.position.set(2.2, -0.9, 0.4); therm.userData.set(hot); k.face(hot > 0.6 ? 'hot' : hot < 0.3 ? 'squint' : 'ok', t); };
  shot('sun', L(6) - 0.05, (t) => { const h = lerp(0.5, 1, ease(t, L(6, 'sun') - 0.2, 1.0)); tempShot(t, h);
    st.move(orb([0.9, 0.5, 0], 13, 0.2), orb([0.9, 0.5, 0], 12, 0.08), prog(t, L(6), tShade - L(6))); end(sp); wash('rgba(255,170,60,A)', 0.22 * (h - 0.5) * 2, true); badge('250°F', 540, 300, 150, L(6, 'two') - 0.1, t, {color: '#ff8a8a'}); badge('in the sun', 540, 420, 62, L(6, 'two') + 0.2, t); });
  fx(L(6, 'sun'), 'bendup', 0.5); fx(L(6, 'two'), 'hiss', 0.6);
  shot('shade', tShade - 0.05, (t) => { const c = ease(t, tShade, 0.9); tempShot(t, 1 - c); k.root.position.x += 0.02 * Math.sin(t * 40) * c;
    st.move(orb([0.9, 0.5, 0], 12, 0.08), orb([0.9, 0.5, 0], 12.6, -0.08), prog(t, tShade, tSo6 - tShade)); end(sp); wash('rgba(10,20,80,A)', 0.45 * c); badge('−250°F', 540, 300, 150, L(6, 'two', 2) - 0.1, t, {color: '#9fe3ff'}); badge('in the shade', 540, 420, 62, L(6, 'two', 2) + 0.2, t); });
  fx(tShade, 'whoosh', 0.5); fx(L(6, 'two', 2), 'shiver', 0.6);
  shot('white', tSo6 - 0.05, (t) => { out(t, 4, 0.7, 0.3, 'rest'); const tw = L(6, 'white') - 0.1, w = t > tw; k.tint(w ? 0xf4f6fb : SILVER); k.face('happy'); const s = 1 + 0.12 * Math.exp(-(t - tw) * 5) * (w ? 1 : 0); k.body.scale.setScalar(s);
    yelS.forEach((a, i) => { const u = ((t - L(6, 'bounce')) * 1.1 + i / 3) % 1; a.visible = t > L(6, 'bounce') - 0.1; const an = 0.5 + i * 0.35; if (u < 0.5) { a.position.set(0.7 + Math.cos(an) * (4.2 - u * 5), 0.8 + Math.sin(an) * (4.2 - u * 5), 0.6); a.rotation.set(0, 0, an + PI / 2); } else { a.position.set(0.7 + Math.cos(an + 0.5) * (1.0 + (u - 0.5) * 5), 0.8 + Math.sin(an + 0.5) * (1.0 + (u - 0.5) * 5), 0.6); a.rotation.set(0, 0, an + 0.5 - PI / 2); } });
    st.move(orb([1.0, 1.0, 0], 13.5, 0.2), orb([1.0, 1.0, 0], 12.5, 0.05), prog(t, tSo6, L(7) - tSo6)); end(sp); k.body.scale.setScalar(1); badge('WHITE', 540, 250, 130, tw, t); badge('bounces the sunlight', 540, 360, 60, L(6, 'bounce') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(6, 'white') - 0.1, 'ding', 0.9); fx(L(6, 'bounce'), 'boing', 0.6);

  /* ---------- 7 nothing gets in, but body heat is trapped ---------- */
  const tBut7 = L(7, 'but'), tYoure = L(7, "you're");
  shot('perfect', L(7) - 0.05, (t) => { out(t, 4, 0.5, 0.3, 'cheer'); k.face('happy'); const u = t - L(7);
    st.move(orb(body(0.5), 13.5, 0.5 - u * 0.2), orb(body(0.5), 13.5, 0.5 - u * 0.2), 0); end(sp); badge('PERFECT.', 540, 300, 130, L(7), t, {color: '#9BE564'}); badge('nothing gets in', 540, 420, 64, L(7, 'nothing') - 0.1, t); O.mark(true, 540, 540, 60, clamp(spring(t, L(7, 'in'), 2.4, 8), 0, 1.2)); });
  fx(L(7), 'ding', 1);
  shot('heat', tBut7 - 0.05, (t) => { out(t, 4, 0.5, 0.3, 'rest'); const h = ease(t, L(7, 'body') - 0.2, 1.0); k.face(h > 0.3 ? 'hot' : 'ok', t); redS.forEach((a, i) => { a.visible = h > 0.2; const an = [0.6, 2.5, 3.8, 5.6][i], r = 0.55 + 0.25 * Math.abs(Math.sin(t * 5 + i)); a.position.set(0.5 + Math.cos(an) * r, 0.95 + Math.sin(an) * r, 0.75); a.rotation.set(0, 0, an - PI / 2); a.scale.setScalar(0.55); });
    st.move(orb([0.5, 1.15, 0], 7.5, 0.2, 0.03), orb([0.5, 1.2, 0], 6.6, 0.05, 0.03), prog(t, tBut7, tYoure - tBut7)); end(sp); wash('rgba(255,80,40,A)', 0.14 * h); badge('BODY HEAT', 540, 270, 104, L(7, 'body') - 0.1, t, {color: '#ff8a8a'}); badge("can't get out", 540, 380, 64, L(7, 'barely') - 0.1, t); });
  fx(L(7, 'body'), 'hiss', 0.6); fx(L(7, 'out'), 'buzz', 0.5);
  shot('potato', tYoure - 0.05, (t) => { mood('potato'); k.root.visible = false; pot.visible = true; pot.position.set(0, -0.6, 0); pot.rotation.y = 0.3 + 0.1 * Math.sin(t * 2); pot.scale.setScalar(clamp(spring(t, tYoure, 2.4, 7), 0, 1.3) * 0.85); pot.userData.update(t);
    st.move(orb([0, 0.5, 0], 11.5, 0.2, 0.25), orb([0, 0.5, 0], 10.6, 0.05, 0.2), prog(t, tYoure, L(8) - tYoure)); end(lab); k.root.visible = true; badge('BAKED POTATO', 540, 300, 100, L(7, 'baked') - 0.1, t, {color: '#FFD23F'}); badge('in foil', 540, 400, 64, L(7, 'foil') - 0.1, t); });
  fx(tYoure, 'boing', 0.7); fx(L(7, 'baked'), 'hiss', 0.7);

  /* ---------- 8 the question ---------- */
  shot('question', L(8) - 0.05, (t) => { out(t, 4, 0.6, 0.1, 'rest'); k.face('hot', t); k.arms(0.3, 0.2, 2.2, 1.2); k.head.rotation.z = 0.12 * Math.sin(t * 2);
    st.move(orb([0.6, 0.9, 0], 12.5, 0.3), orb([0.6, 0.9, 0], 11, 0.1), prog(t, L(8), L(9) - L(8))); end(sp); wash('rgba(255,80,40,A)', 0.1); const q = clamp(spring(t, L(8, 'how') - 0.1, 2.2, 6), 0, 1.3); O.text('?', 540, 330, 300, {color: '#FFD23F', scale: q, rot: 0.1 * Math.sin(t * 3)}); badge('NO AIR TO COOL YOU', 540, 540, 66, L(8, 'no') - 0.1, t); });
  fx(L(8, 'how'), 'cricket', 0.5); fx(L(8, 'no'), 'bendup', 0.5);

  /* ---------- 9 the cooling underwear ---------- */
  const tUnder = L(9, 'underwear'), tAbout = L(9, 'about'), tThats9 = L(9, "that's"), tYour9 = L(9, 'your');
  const underShot = (t, pose = 'rest') => { k.under(true, false); k.flow(t); k.pose(pose, t); };
  shot('underwear', L(9) - 0.05, (t) => { const u = t > tUnder - 0.15; inLab(t, 4, u, 0, 'under'); if (u) { underShot(t); k.arms(0.5, 0.2, 0.5, 0.2); k.face('happy'); const s = 1 + 0.15 * Math.exp(-(t - tUnder + 0.15) * 6); k.body.scale.setScalar(s); } else k.face('hot', t);
    st.move(orb([0, 0.4, 0], 12.5, 0.3), orb([0, 0.4, 0], 11, 0.1), prog(t, L(9), tAbout - L(9))); end(lab); k.body.scale.setScalar(1); badge('LONG UNDERWEAR', 540, 290, 92, tUnder - 0.15, t, {color: '#FFD23F'}); badge('with tubes of cold water', 540, 395, 58, L(9, 'tubes') - 0.1, t, {color: '#9fe3ff'}); });
  fx(tUnder - 0.15, 'pop', 1); fx(tUnder, 'boing', 0.6); fx(L(9, 'cold'), 'trickle', 0.7);
  shot('feet', tAbout - 0.05, (t) => { inLab(t, 4, true, 0, 'under'); underShot(t); k.arms(0.9, 0.1, 0.9, 0.1);
    st.move(orb([0, 0.1, 0], 6.4, 0.45, 0.1), orb([0, 0.1, 0], 5.8, 0.15, 0.06), prog(t, tAbout, tThats9 - tAbout)); end(lab); badge('300 FEET', 540, 280, 132, L(9, 'three') - 0.1, t, {color: '#9fe3ff'}); badge('of tubes', 540, 400, 66, L(9, 'feet') + 0.1, t); });
  fx(tAbout, 'trickle', 0.6); fx(L(9, 'three'), 'ding', 0.6);
  shot('garment', tThats9 - 0.05, (t) => { inLab(t, 4, true, 0, 'under'); underShot(t); k.arms(0.5, 0.2, 0.5, 0.2); k.face('happy');
    st.move(orb([0, 0.4, 0], 11.5, -0.15), orb([0, 0.4, 0], 10.8, -0.3), prog(t, tThats9, tYour9 - tThats9)); end(lab); label('COOLING GARMENT', L(9, 'cooling') - 0.1, t, 300, k.person, [0.2, 0.9, 0.3]); });
  fx(L(9, 'cooling'), 'ding', 0.9);
  shot('aircon', tYour9 - 0.05, (t) => { inLab(t, 4, true, 0, 'under'); underShot(t, 'cheer'); k.face('happy'); k.root.position.y = 0.15 * Math.abs(Math.sin((t - tYour9) * 5)); bluL.forEach((a, i) => { a.visible = true; const u = ((t - tYour9) * 0.8 + i / 3) % 1; a.position.set((i - 1) * 1.7, 2.6 + u * 1.2, 0); a.rotation.set(0, 0, 0); a.scale.setScalar(0.8 * (1 - u)); });
    st.move(orb([0, 0.7, 0], 12, 0.15), orb([0, 0.7, 0], 11.2, -0.05), prog(t, tYour9, L(10) - tYour9)); end(lab); badge('AIR CONDITIONER', 540, 290, 86, L(9, 'air') - 0.1, t, {color: '#9fe3ff'}); badge('= your underwear', 540, 390, 60, L(9, 'air') + 0.2, t); });
  fx(tYour9, 'boing', 0.6); fx(L(9, 'air'), 'shiver', 0.5);

  /* ---------- 10 the sublimator ---------- */
  const tSo10 = L(10, 'so'), tIt = L(10, 'it'), tThats10 = L(10, "that's"), tFrz = L(10, 'freezes'), tVap = L(10, 'vapor');
  shot('warm', L(10) - 0.05, (t) => { inLab(t, 4, true, 0, 'under'); underShot(t); const w = ease(t, L(10, 'water') - 0.2, 0.8); k.tubeColor(w > 0.5 ? 0xffa066 : 0xbff3ff); k.face(w > 0.5 ? 'wow' : 'ok'); k.arms(0.4, 0.2, 0.4, 0.2);
    st.move(orb([0, 0.6, 0], 9, 0.3), orb([0, 0.6, 0], 8.2, 0.12), prog(t, L(10), tSo10 - L(10))); end(lab); badge('NOW THE WATER IS WARM', 540, 310, 70, L(10, 'warm') - 0.2, t, {color: '#ffb27a'}); });
  fx(L(10, 'warm'), 'bendup', 0.5);
  const packShot = (t) => { out(t, 5, 0.6, 0.3, 'float'); k.body.rotation.set(0, -1.15, 0.05 * Math.sin(t)); };
  shot('pack', tSo10 - 0.05, (t) => { packShot(t);
    st.move(orb([0.6, 0.9, 0], 11, 0.25), orb([0.5, 1.1, 0], 8.2, 0.1), prog(t, tSo10, tIt - tSo10)); end(sp); label('BACKPACK', L(10, 'backpack') - 0.1, t, 300, k.pack, [0, 0.9, 0]); badge('metal plate, open to space', 540, 480, 54, L(10, 'metal') - 0.1, t); });
  fx(L(10, 'backpack'), 'clunk', 0.8); fx(L(10, 'little'), 'trickle', 0.7);
  shot('freeze', tIt - 0.05, (t) => { mood('ice'); k.root.visible = false; plb.visible = true; plb.position.set(0, 0.8, 0); const ph = t < tFrz ? 0 : t < tVap - 0.6 ? clamp((t - tFrz) / 0.8) : 1 + clamp((t - tVap + 0.6) / 1.0); plb.userData.update(t, ph);
    redL.forEach((a, i) => { const u = ((t - L(10, 'takes')) * 0.8 + i / 3) % 1; a.visible = t > L(10, 'takes') - 0.1; a.position.set(0.4 + u * 3.6, 0.8 + (i - 1) * 1.0, 1.0); a.rotation.set(0, 0, -PI / 2); a.scale.setScalar(0.8); });
    st.move(orb([1.0, 0.8, 0], 15.5, 0.6, 0.2), orb([1.2, 0.8, 0], 14.5, 0.4, 0.15), prog(t, tIt, tThats10 - tIt)); end(lab); k.root.visible = true; badge('FREEZES', 540, 250, 110, tFrz - 0.1, t, {color: '#9fe3ff'}); badge('ice turns straight to vapor', 540, 360, 56, L(10, 'straight') - 0.1, t); badge('heat leaves with it', 540, 440, 56, L(10, 'heat') - 0.1, t, {color: '#ff8a8a'}); });
  fx(tIt, 'trickle', 0.7); fx(tFrz, 'crack', 0.7); fx(tVap - 0.3, 'hiss', 0.9); fx(L(10, 'takes'), 'whoosh', 0.5);
  shot('sublimator', tThats10 - 0.05, (t) => { packShot(t); spVap.forEach((v, i) => { const u = ((t - tThats10) * 0.6 + i / 8) % 1; v.visible = true; v.position.set(0.9 + u * 0.4, 1.35 + (rnd(i) - 0.5) * 0.3 + u * 0.4, 0.75 + u * 2.2); v.scale.setScalar(0.4 + u); v.material.opacity = 0.7 * (1 - u); });
    st.move(orb([0.5, 1.1, 0], 8.2, 0.1), orb([0.5, 1.1, 0], 7.8, 0.0), prog(t, tThats10, L(11) - tThats10)); end(sp); label('SUBLIMATOR', L(10, 'sublimator') - 0.1, t, 300, k.plate, [0, 0, 0.1]); });
  fx(tThats10, 'hiss', 0.5); fx(L(10, 'sublimator'), 'ding', 0.9);

  /* ---------- 11 the gold visor ---------- */
  const tSo11 = L(11, 'so'), tThin = L(11, 'thin');
  shot('blind', L(11) - 0.05, (t) => { out(t, 5, 0.3, 0.2, 'rest'); k.face('squint'); k.arms(0.3, 0.2, 1.9, 1.3); const g = ease(t, L(11, 'sun') - 0.1, 0.5);
    st.move(orb(headAt(0.3, 0.2), 6.5, 0.25, 0.03), orb(headAt(0.3, 0.2), 5.6, 0.1, 0.03), prog(t, L(11), tSo11 - L(11))); end(sp); wash('rgba(255,240,190,A)', g * (0.4 + 0.08 * Math.sin(t * 9)), true); badge('BLINDING', 540, 300, 120, L(11, 'blinding') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(11, 'sun'), 'bendup', 0.6);
  shot('gold', tSo11 - 0.05, (t) => { out(t, 6, 0.3, 0.2, 'rest'); const tv = L(11, 'visor') + 0.2, d = ease(t, tv, 0.45); k.visorUp(1 - d); k.face(d > 0.9 ? 'happy' : 'squint');
    sparks.forEach((s, i) => { const u = (t - tv - 0.45) * 1.6; s.visible = u > 0 && u < 1; const an = i * 0.63; s.position.set(0.3 + Math.cos(an) * u * 1.3, 2.0 + Math.sin(an) * u * 1.3, 0.8); s.scale.setScalar(1.5 * (1 - u)); });
    st.move(orb(headAt(0.3, 0.2), 5.6, 0.1, 0.03), orb(headAt(0.3, 0.1), 6.2, -0.2, 0.03), prog(t, tSo11, tThin - tSo11)); end(sp); wash('rgba(255,240,190,A)', 0.4 * (1 - d), true); badge('REAL GOLD', 540, 300, 120, L(11, 'real') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(11, 'visor') + 0.2, 'slide', 0.8); fx(L(11, 'visor') + 0.65, 'click', 0.9); fx(L(11, 'gold'), 'ding', 0.9);
  shot('thin', tThin - 0.05, (t) => { out(t, 6, 0.6, 0.3, 'cheer'); const u = t - tThin;
    st.move(orb(body(0.6), 12.5, -0.3 + u * 0.25), orb(body(0.6), 12.5, -0.3 + u * 0.25), 0); end(sp); badge('thin enough to see through', 540, 330, 60, tThin, t); });
  fx(tThin, 'whoosh', 0.5);

  /* ---------- 12 seven hours and an itchy nose ---------- */
  const tAnd12 = L(12, 'and'), tYou12 = L(12, 'you'), tSo12 = L(12, 'so'), tAstro = L(12, 'astronauts'), tClunk = L(12, 'clunk');
  const faceCam = (t, a, b, d0 = 5.0, d1 = 4.4, x = 0.3) => st.move(orb(headAt(x, 0.25), d0, 0.28, 0.02), orb(headAt(x, 0.25), d1, 0.1, 0.02), prog(t, a, b - a));
  shot('seven', L(12) - 0.05, (t) => { out(t, 6, 0.8, 0.0); k.arms(0.9, 0.9 + 0.2 * Math.sin(t * 6), 0.9, 0.9 - 0.2 * Math.sin(t * 6), -0.5, -0.5);
    st.move(orb([0.6, 1.2, 0], 13.5, 0.2), orb([0.6, 1.2, 0], 12.8, 0.05), prog(t, L(12), tAnd12 - L(12))); end(sp); clock2d(540, 330, 120, clamp((t - L(12, 'lasts')) / 1.0) * 7); badge('7 HOURS', 540, 540, 100, L(12, 'seven') - 0.1, t, {color: '#FFD23F'}); });
  for (let i = 0; i < 5; i++) fx(L(12, 'lasts') + i * 0.2, 'tick', 0.7);
  shot('itch', tAnd12 - 0.05, (t) => { out(t, 6, 0.3, 0.2, 'rest'); k.visorUp(1); k.face('itch', t); k.head.rotation.z = 0.06 * Math.sin(t * 12);
    faceCam(t, tAnd12, tYou12); end(sp); badge('ITCH!', 540, 320, 130, L(12, 'itch') - 0.15, t, {color: '#ff8a8a', rot: -0.06}); });
  fx(L(12, 'nose'), 'squeak', 0.5); fx(L(12, 'itch') - 0.1, 'buzz', 0.4);
  shot('reach', tYou12 - 0.05, (t) => { out(t, 6, 0.3, 0.2, 'rest'); k.visorUp(1); const r = ease(t, L(12, 'reach'), tClunk - L(12, 'reach') - 0.05), hit = t > tClunk, sh = hit ? 0.06 * Math.exp(-(t - tClunk) * 6) * Math.sin(t * 50) : 0; k.arms(0.22, 0.15, lerp(0.22, 1.95, r), lerp(0.15, 1.75, r), 0, -0.5 * r); k.face(hit ? 'wow' : 'itch', t); k.body.rotation.z += sh;
    st.move(orb([0.5, 1.75, 0], 7.6, 0.25, 0.02), orb([0.5, 1.75, 0], 6.8, 0.05, 0.02), prog(t, tYou12, tSo12 - tYou12)); end(sp); badge('CLUNK.', 540, 300, 130, tClunk, t, {color: '#ff8a8a', rot: 0.05}); O.mark(false, 780, 420, 56, clamp(spring(t, tClunk + 0.2, 2.4, 8), 0, 1.2)); badge('helmet.', 540, 420, 70, L(12, 'helmet'), t); });
  fx(L(12, 'reach'), 'whoosh', 0.5); fx(tClunk, 'clunk', 1); fx(L(12, 'helmet'), 'cricket', 0.4);
  const scratch = (t, t0) => { const u = t - t0; if (u > 0) { const d = clamp(u / 0.3); k.head.position.set(0, 1.72 - 0.09 * d, 0.1 * d); k.head.rotation.set(0.12 * d + 0.06 * Math.sin(u * 18), 0.14 * Math.sin(u * 18), 0); } };
  shot('block', tSo12 - 0.05, (t) => { out(t, 7, 0.3, 0.2, 'rest'); k.visorUp(1); k.face('itch', t); const s = clamp(spring(t, L(12, 'foam') - 0.1, 2.6, 7), 0, 1.3); k.block.scale.setScalar(Math.max(0.01, s));
    faceCam(t, tSo12, tAstro, 4.6, 4.0); end(sp); label('FOAM BLOCK', L(12, 'foam') - 0.1, t, 300, k.block, [0, 0, 0.06]); badge('for popping your ears', 540, 480, 56, L(12, 'popping') - 0.1, t); });
  fx(L(12, 'foam') - 0.1, 'pop', 0.9); fx(L(12, 'popping'), 'pop', 0.6); fx(L(12, 'ears'), 'pop', 0.6);
  shot('scratch', tAstro - 0.05, (t) => { out(t, 7, 0.3, 0.2, 'rest'); k.visorUp(1); const ts = L(12, 'scratch') - 0.3; k.face(t > ts + 0.3 ? 'happy' : 'itch', t); scratch(t, ts);
    faceCam(t, tAstro, L(13), 4.4, 4.0); end(sp); badge('AHHH.', 540, 320, 120, ts + 0.4, t, {color: '#9BE564'}); O.mark(true, 540, 450, 56, clamp(spring(t, L(12, 'too'), 2.4, 8), 0, 1.2)); });
  fx(L(12, 'scratch') - 0.2, 'squeak', 0.7); fx(L(12, 'scratch') + 0.1, 'squeak', 0.6); fx(L(12, 'too'), 'ding', 0.8);

  /* ---------- 13 seven hours, no bathroom ---------- */
  const tYes = L(13, 'yes'), tThats13 = L(13, "that's");
  shot('bathroom', L(13) - 0.05, (t) => { out(t, 7, 0.6, 0.2, 'rest'); k.visorUp(1); k.face('wow'); k.legs(-0.12, 0, 0); k.arms(0.35, 0.6, 0.35, 0.6, -0.4, -0.4); k.root.position.x += 0.05 * Math.sin(t * 16);
    st.move(orb([0.6, 0.5, 0], 12.5, 0.2), orb([0.6, 0.3, 0], 11.2, 0.05), prog(t, L(13), tYes - L(13))); end(sp); badge('NO BATHROOM?', 540, 320, 96, L(13, 'no') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(13, 'no'), 'wobble', 0.6); fx(L(13, 'bathroom'), 'cricket', 0.5);
  shot('diaper', tYes - 0.05, (t) => { inLab(t, 7, true, 0, 'diaper'); k.under(true, true); k.flow(t); const td = L(13, 'diaper') - 0.1; k.diaper.scale.setScalar(Math.max(0.01, clamp(spring(t, td, 2.6, 7), 0, 1.3))); k.arms(0.9, 0.3, 0.9, 0.3); k.legs(0.25); k.face(t > td ? 'happy' : 'ok');
    st.move(orb([0, 0.9, 0], 13, 0.3), orb([0, 0.8, 0], 11.8, 0.1), prog(t, tYes, tThats13 - tYes)); end(lab); badge('YES.', 540, 230, 100, tYes, t); badge('A DIAPER', 540, 345, 104, td, t, {color: '#FFD23F'}); });
  fx(tYes, 'click', 0.6); fx(L(13, 'diaper') - 0.1, 'boing', 0.9);
  shot('nasa', tThats13 - 0.05, (t) => { inLab(t, 7, true, 0, 'diaper'); k.under(true, true); k.flow(t); k.pose('cheer', t); k.face('happy');
    st.move(orb([0, 0.4, 0], 10.5, -0.1), orb([0, 0.4, 0], 10, -0.25), prog(t, tThats13, L(14) - tThats13)); end(lab); label('REAL NASA GEAR', L(13, 'real') - 0.1, t, 300, k.diaper, [0.2, 0.1, 0.3]); badge('"Maximum Absorbency Garment"', 540, 470, 48, L(13, 'nasa'), t); });
  fx(L(13, 'real'), 'ding', 0.9);

  /* ---------- 14 recap and loop ---------- */
  const tAdd = L(14, 'add'), tWear = L(14, 'wear'), tAnd14 = L(14, 'and'), tBefore = L(14, 'before');
  shot('r-pump', L(14) - 0.05, (t) => { inLab(t, 7, false, 0, 'recap'); k.pose('wave', t); k.face('happy');
    st.move(orb([0, 1.3, 0], 14, 0.3), orb([0, 1.3, 0], 13, 0.12), prog(t, L(14), tAdd - L(14))); end(lab); badge('PUMP IT UP', 540, 200, 96, L(14, 'pump') - 0.1, t, {color: '#9BE564'}); gauge2d(540, 440, 120, 4.3, clamp(spring(t, L(14, 'only') - 0.1, 2.4, 8), 0, 1.1)); });
  fx(L(14, 'pump'), 'inflate', 0.6); fx(L(14, 'only'), 'ding', 0.5);
  shot('r-layers', tAdd - 0.05, (t) => { stack(t, ease(t, tAdd, 0.5), 14);
    st.move(orb([0, 1.3, 0], 10, 0.6, 0.3), orb([0, 1.3, 0], 9.6, 0.5, 0.28), prog(t, tAdd, tWear - tAdd)); end(lab); k.root.visible = true; badge('ADD THE LAYERS', 540, 320, 88, tAdd, t, {color: '#FFD23F'}); });
  fx(tAdd, 'tick', 0.8); fx(tAdd + 0.2, 'tick', 0.8); fx(tAdd + 0.4, 'tick', 0.8);
  shot('r-under', tWear - 0.05, (t) => { inLab(t, 7, true, 0, 'under'); underShot(t, 'cheer'); k.face('happy');
    st.move(orb([0, 0.6, 0], 11.5, 0.2), orb([0, 0.6, 0], 11, 0.1), prog(t, tWear, tAnd14 - tWear)); end(lab); badge('COLD UNDERWEAR', 540, 300, 88, L(14, 'cold') - 0.1, t, {color: '#9fe3ff'}); });
  fx(tWear, 'trickle', 0.6); fx(L(14, 'cold'), 'shiver', 0.4);
  shot('r-scratch', tAnd14 - 0.05, (t) => { out(t, 7, 0.3, 0.2, 'rest'); k.visorUp(1); k.face('happy'); scratch(t, L(14, 'scratch') - 0.2);
    faceCam(t, tAnd14, tBefore, 4.6, 4.2); end(sp); badge('SCRATCH YOUR NOSE', 540, 320, 78, L(14, 'scratch') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(14, 'scratch'), 'squeak', 0.7);
  shot('loop', tBefore - 0.05, (t) => { hookShot(t, t - tBefore - 0.2); });
  fx(tBefore, 'rewind', 0.7); fx(duration - 0.35, 'zip', 0.6);

  return film.done();
};
