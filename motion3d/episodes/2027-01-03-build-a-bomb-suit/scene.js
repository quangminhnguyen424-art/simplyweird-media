// "If you build a bomb suit, don't forget the hands": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, noise, rnd, mesh, group, box, ball, cyl, toon, flat, arrow} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {makeTech, PLATE} from './tech.js';
import {lot, bomb, blast, wave, layers, scale, thermo, robot, jet} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI;
  /* ---------- sets ---------- */
  const yard = st.scene('#4bb0ee', '#e6f7ff', {horizon: 0.55, area: 16}); lot(yard);
  const lab = st.scene('#5a4fa8', '#8f7be0', {area: 10}), labF = mesh(new THREE.PlaneGeometry(90, 60), 0x6a5fc0, {parent: lab, r: [-PI / 2, 0, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], rose: ['#8a3560', '#e07a8f', 0xb04f72], green: ['#23796b', '#63c7a6', 0x36947f], sand: ['#c0702a', '#ffc46b', 0xe08f3c], dark: ['#2a2348', '#6a4a7a', 0x3d3260], sky: ['#3f8fd0', '#bfe6ff', 0x5aa6dc]}).map(([n, [a, b, f]]) => [n, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); };
  const orb = (c, d, az, el = 0.12, fov = 30) => ({p: [c[0] + d * Math.sin(az) * Math.cos(el), c[1] + d * Math.sin(el), c[2] + d * Math.cos(az) * Math.cos(el)], q: c, fov});

  /* ---------- cast ---------- */
  const hold = group(lab), te = makeTech(hold);
  const lungs = group(te.body, {p: [0, 0.86, 0.5]}); for (const s of [1, -1]) mesh(ball(0.2, 16, 12), 0xff8fa8, {parent: lungs, p: [0.2 * s, 0, 0], s: [0.85, 1.25, 0.5], line: 3, shadow: false, glow: 0.3});
  const ex = [], keep = (o) => { ex.push(o.root || o); return o; };
  const at = (o, s) => { const r = o.root || o; if (r.parent !== s) s.add(r); r.visible = true; return o; };
  /** Stand the technician somewhere. n = how far the suit is built. ry 0 faces the camera side (+z), -PI/2 faces the bomb (-x). */
  const T = (s, x, z, ry = 0, n = 0, under = false) => { if (hold.parent !== s) s.add(hold); hold.visible = true; hold.position.set(x, 0, z); hold.rotation.set(0, 0, 0); hold.scale.setScalar(1); te.root.rotation.set(0, ry, 0); te.parts(n, under); lungs.visible = false; st.sunAt(s, x, 1, z); return te; };
  const bm = keep(bomb(yard)), bm2 = keep(bomb(lab)), bl = keep(blast(yard)), wv = keep(wave(yard)), wv2 = keep(wave(lab)), ly = keep(layers(lab)), sc = keep(scale(lab)), th = keep(thermo(lab));
  const rb = keep(robot(yard)), rb2 = keep(robot(yard)), jt = keep(jet(yard));
  const frags = [...Array(8)].map((_, i) => keep(mesh(box(0.16, 0.1, 0.05, 0.01), 0x5b6480, {parent: lab, line: 3, shadow: false})));
  const debris = [...Array(7)].map((_, i) => keep(i < 3 ? mesh(cyl(0.13, 0.13, 0.9, 12), 0xe2473c, {parent: yard, line: 3}) : mesh(box(0.5, 0.3, 0.4, 0.04), i === 6 ? 0xf4f6fb : 0xc79a63, {parent: yard, line: 3})));
  const redA = [...Array(3)].map(() => keep(arrow(lab, 1.3, 0xff4b4b, {t: 0.12}))), grnA = [...Array(3)].map(() => keep(arrow(lab, 1.4, 0x35c26b, {t: 0.12})));
  const puffs = [...Array(8)].map(() => keep(mesh(ball(0.22, 10, 8), 0xffffff, {parent: lab, mat: toon(0xffffff, {opacity: 0.85}).clone(), line: 0, shadow: false})));
  const feathers = [...Array(8)].map(() => keep(mesh(ball(0.1, 8, 6), 0xffffff, {parent: yard, s: [1.6, 0.4, 0.8], line: 3, shadow: false})));
  const remote = mesh(box(0.34, 0.24, 0.1, 0.04), 0x2c2a40, {parent: te.aR.j2, p: [0, -0.74, 0.12]}); mesh(cyl(0.015, 0.015, 0.3, 6), 0x2c2a40, {parent: remote, p: [0.1, 0.25, 0], line: 0});

  const ZOOM = {hook: 1.05, have: 1.05, frag: 1.25, fast: 1.1, kevlar: 1.0, plates: 1.0, armor: 1.1, wall: 1.3, lungs: 0.85, stiff: 1.15, gap: 0.75, collar: 0.8, thrown: 1.35, spine: 0.95, spinelabel: 0.8, weigh: 1.1, heat: 1.05, cooking: 0.8, vest: 0.95, pump: 0.8, cooling: 1.0, fog: 0.7, fan: 0.7, perfect: 1.1, c1: 0.7, c2: 0.7, c3: 0.7, c4: 0.8, every: 1.15, almost: 0.6, how: 1.2, fingers: 1.0, gloves: 1.0, noarmor: 0.65, closest: 1.1, upclose: 1.0, name: 1.3, lonely: 1.45, stop: 1.2, robot: 1.15, rolls: 1.1, camera: 0.8, jet: 1.05, apart: 1.0, disruptor: 0.8, noback: 1.2, another: 1.2, r1: 1.05, r2: 1.15, r3: 0.9, r4: 0.85, r5: 0.65, r6: 1.1, loop: 1.05};
  const F = makeFilm(st, words, {zoom: ZOOM, reset: () => {
    ex.forEach((x) => (x.visible = false)); hold.visible = false; remote.visible = false; bm.position.set(0, 0, 0); bm.rotation.set(0, 0, 0); bm.scale.setScalar(1); bm.userData.b.rotation.set(0, 0, 0); te.head.visible = true;
    [rb, rb2].forEach((r) => { r.root.rotation.set(0, 0, 0); r.root.scale.setScalar(1); r.arm(0.5, -0.9); });
  }});
  const {O, L, duration, shot, fx, hum, label, badge} = F, end = (s) => { st.draw(s); st.vignette(); }, mv = (a, b, u, sh = 0, t = 0) => st.move(a, b, u, sh, t);
  const hp = (o, dy = 0) => { hold.parent.updateMatrixWorld(true); const v = new THREE.Vector3(); o.getWorldPosition(v); return [v.x, v.y + dy, v.z]; };
  const pop = (t, a) => clamp(spring(t, a, 2.4, 8), 0, 1.2);
  const say = (s, obj, off, k, size = 60, bg = '#fff') => { if (k > 0.02) { const p = st.px(obj, off); O.pill(s, clamp(p[0], 200, 880), p[1], size, {scale: k, bg}); } };
  /** Bomb on the lot at the origin, ticking. */
  const B = (t, s = 1) => { at(bm, yard); bm.scale.setScalar(s); bm.userData.tick(t); };
  /** Fragments fly from (x0) to the technician's chest and either stick (k < 0) or bounce. */
  const shards = (s, t, a, from, to, bounce) => frags.forEach((f, i) => { at(f, s); const u = (t - a - i * 0.03) / 0.22, y = to[1] + (i - 3.5) * 0.2, z = to[2] + (rnd(i) - 0.5) * 0.7; f.visible = u > 0; if (u < 1) f.position.set(lerp(from[0], to[0], clamp(u)), lerp(from[1], y, clamp(u)), lerp(from[2], z, clamp(u))); else if (bounce) { const v = u - 1; f.position.set(to[0] - v * 0.7 * (0.6 + rnd(i)), y + v * 0.5 * (i % 2 ? 1 : -0.4) - v * v * 0.12, z + v * (rnd(i + 3) - 0.5)); f.visible = v < 4; } else f.position.set(to[0], y, z); f.rotation.set(t * 14 * (u < 1 || bounce ? 1 : 0) + i, i, t * 9 * (u < 1 || bounce ? 1 : 0)); });

  /* ---------- 0 hook: padding + a helmet ---------- */
  const tPad = L(0, 'padding') - 0.25, tPot = L(0, 'helmet') - 0.1, tAnd0 = L(0, 'and');
  const dress = (t, a, b) => { const k = pop(t, a); te.naive.visible = k > 0.02; te.naive.scale.setScalar(Math.max(0.01, k)); te.pads.forEach((p) => { p.visible = k > 0.02; p.scale.setScalar(Math.max(0.01, k)); }); const d = drop(t, b, 0.3); te.pot.visible = t > b - 0.3; te.pot.position.y = 2.06 + d * 3; };
  shot('hook', 0, (t) => { mood('sky'); T(lab, 0, 0, 0, 0); dress(t, tPad, tPot); te.face(t > tPad ? 'happy' : 'ok'); te.arms(0.5 + 0.2 * pop(t, tPad), 0.2, 0.5 + 0.2 * pop(t, tPad), 0.2); te.blink(t);
    mv(orb([0, 1.9, 0], 12.5, 0.45, 0.14), orb([0, 1.9, 0], 11.5, 0.25, 0.1), smooth(prog(t, 0, tAnd0))); end(lab); O.text('IF YOU BUILD A', 540, 225, 76); O.text('BOMB SUIT', 540, 345, 128, {color: '#FFD23F', scale: 1 + 0.05 * Math.sin(t * 6) * Math.exp(-t * 2)}); badge("don't forget the hands", 540, 462, 64, 0.7, t, {color: '#8fe3ff'}); });
  fx(tPad, 'inflate', 0.6); fx(tPad + 0.1, 'plop', 0.6); fx(tPot + 0.3, 'clank', 0.8);
  shot('have', tAnd0 - 0.05, (t) => { mood('sky'); T(lab, 0, 0, 0, 0); te.face('happy'); te.arms(0.4, 0.2, 2.4, 0.5 + 0.3 * Math.sin(t * 10)); te.body.rotation.z = 0.05 * Math.sin(t * 5);
    mv(orb([0, 1.9, 0], 11.5, -0.2, 0.1), orb([0, 1.9, 0], 10.5, -0.4, 0.08), smooth(prog(t, tAnd0, L(1) - tAnd0))); end(lab); badge('A BOMB SUIT!', 540, 330, 104, L(0, 'bomb') - 0.2, t, {color: '#FFD23F', rot: -0.03}); });
  fx(L(0, 'bomb') - 0.2, 'ding', 0.6);

  /* ---------- 1 fragments: Kevlar and plates ---------- */
  const tThrow = L(1, 'throw'), tFast = L(1, 'fast') - 0.1, tSo1 = L(1, 'so'), tAnd1 = L(1, 'and'), tThats1 = L(1, "that's");
  shot('frag', L(1) - 0.05, (t) => { B(t); T(yard, 3.4, 0, -PI / 2, 0); te.face(t > tThrow ? 'wow' : 'ok'); at(bl, yard); bl.position.set(0, 0.2, 0); bl.scale.setScalar(0.7); bl.userData.set(clamp((t - tThrow) / 0.8)); bm.visible = t < tThrow + 0.1;
    shards(yard, t, tThrow + 0.05, [0.3, 0.8, 0], [2.85, 2.2, 0], false); feathers.forEach((f, i) => { const u = (t - tThrow - 0.3) / 1.2; at(f, yard); f.visible = u > 0 && u < 1.4; f.position.set(3.0 + rnd(i) * 1.2, 2.4 + u * (0.6 + rnd(i + 2)) - u * u * 0.5 + (i % 3) * 0.3, (rnd(i + 4) - 0.5) * 1.6); f.rotation.set(u * 4 + i, 0, u * 3); });
    mv(orb([1.7, 1.7, 0], 14, 0.25, 0.12), orb([1.9, 1.7, 0], 13, 0.1, 0.1), smooth(prog(t, L(1), tFast - L(1))), t > tThrow && t < tThrow + 0.3 ? 0.1 : 0, t); end(yard); badge('FRAGMENTS', 540, 320, 104, tThrow, t, {color: '#ff8a8a'}); });
  fx(tThrow, 'boom', 0.9); fx(tThrow + 0.2, 'tear', 0.7);
  shot('fast', tFast - 0.05, (t) => { T(yard, 3.4, 0, -PI / 2, 0); te.face('wow'); shards(yard, t, tFast - 5, [0.3, 0.8, 0], [2.85, 2.2, 0], false); te.body.rotation.z = 0.03 * Math.sin(t * 30) * Math.exp(-(t - tFast) * 3);
    mv(orb([3.2, 2.3, 0], 7.5, -0.7, 0.1), orb([3.2, 2.3, 0], 6.8, -0.85, 0.08), smooth(prog(t, tFast, tSo1 - tFast))); end(yard); badge('PILLOWS: NOPE', 540, 320, 88, tFast, t, {color: '#ff8a8a'}); O.mark(false, 540, 450, 60, pop(t, tFast + 0.15)); });
  fx(tFast, 'buzz', 0.5);
  shot('kevlar', tSo1 - 0.05, (t) => { mood('teal'); at(ly, lab); ly.position.set(0, 0.6, 0); ly.userData.set(prog(t, L(1, 'sew') - 0.1, L(1, 'fabric') + 0.3 - L(1, 'sew')));
    mv(orb([0, 1.0, 0], 8.5, 0.6, 0.4), orb([0, 1.0, 0], 7.8, 0.35, 0.32), smooth(prog(t, tSo1, tAnd1 - tSo1))); end(lab); badge('LAYERS OF TOUGH FABRIC', 540, 310, 72, L(1, 'layers') - 0.1, t); label('KEVLAR', L(1, 'kevlar') - 0.1, t, 430, ly, [0, 0.7, 0.6], 76); });
  for (let i = 0; i < 6; i++) fx(L(1, 'sew') + i * 0.2, 'slide', 0.45); fx(L(1, 'kevlar'), 'ding', 0.6);
  shot('plates', tAnd1 - 0.05, (t) => { mood('teal'); T(lab, 0, 0, 0, 2); const d = 1 - ease(t, L(1, 'slide') - 0.05, 0.7); te.chest.position.x = -4 * d; te.chest.rotation.z = d * 1.5; te.groin.visible = t > L(1, 'chest') - 0.2; te.arms(0.9, 0.2, 0.9, 0.2);
    mv(orb([0, 2.1, 0], 10.5, 0.5, 0.12), orb([0, 2.2, 0], 9.5, 0.3, 0.1), smooth(prog(t, tAnd1, tThats1 - tAnd1))); end(lab); badge('HARD PLATES', 540, 310, 96, L(1, 'hard') - 0.1, t, {color: '#cfd6e6'}); });
  fx(L(1, 'slide'), 'whoosh', 0.5); fx(L(1, 'slide') + 0.65, 'clank', 0.9); fx(L(1, 'chest'), 'clank', 0.6);
  shot('armor', tThats1 - 0.05, (t) => { mood('teal'); T(lab, 0.6, 0, -PI / 2, 2); te.face('happy'); shards(lab, t, tThats1 + 0.1, [-5, 1.4, 0], [0.05, 2.3, 0], true);
    mv(orb([0, 2.0, 0], 11.5, 0.5, 0.1), orb([0, 2.0, 0], 10.5, 0.3, 0.08), smooth(prog(t, tThats1, L(2) - tThats1))); end(lab); label('THE ARMOR', L(1, 'armor') - 0.1, t, 330, te.chest, [0, 0.1, 0.12], 76); });
  for (let i = 0; i < 3; i++) fx(tThats1 + 0.3 + i * 0.12, 'ricochet', 0.7); fx(L(1, 'armor'), 'ding', 0.6);

  /* ---------- 2 the wall of air ---------- */
  const tWall = L(2, 'wall') - 0.3, tIt = L(2, 'it'), tSo2 = L(2, 'so'), tTurn = L(2, 'turn');
  shot('wall', L(2) - 0.05, (t) => { B(t); bm.visible = t < tWall; T(yard, 5.2, 0, -PI / 2, 2); at(bl, yard); bl.position.set(0, 0.2, 0); bl.scale.setScalar(0.8); bl.userData.set(clamp((t - tWall) / 0.9)); at(wv, yard); wv.position.set(0, 0, 0); const u = (t - tWall) / 1.5; wv.userData.set(u > 0 ? 0.5 + u * 6 : 0, 0.55 * (1 - clamp(u - 0.3)));
    const hit = tWall + 1.1; te.body.rotation.x = t > hit ? -0.2 * Math.exp(-(t - hit) * 3) : 0; te.face(t > hit ? 'squint' : 'ok');
    mv(orb([2.6, 1.8, 0], 16, 0.2, 0.14), orb([2.8, 1.8, 0], 15, 0.05, 0.12), smooth(prog(t, L(2), tIt - L(2))), t > tWall && t < tWall + 0.4 ? 0.1 : 0, t); end(yard); badge('A WALL OF AIR', 540, 320, 96, L(2, 'wall') - 0.1, t, {color: '#bfe9ff'}); });
  fx(tWall, 'boom', 0.9); fx(tWall + 0.3, 'whoosh', 0.9); fx(tWall + 1.1, 'thump', 0.8);
  shot('lungs', tIt - 0.05, (t) => { mood('rose'); T(lab, 0, 0, 0, 1); lungs.visible = true; const k = 0.1 * Math.sin((t - tIt) * 14) * clamp((t - L(2, 'injure')) * 3); lungs.scale.set(1 + k, 1 - k, 1); te.face('squint');
    mv(orb([0, 2.35, 0], 6.8, 0.2, 0.06), orb([0, 2.35, 0], 6.2, 0.05, 0.04), smooth(prog(t, tIt, tSo2 - tIt))); end(lab); badge('YOUR LUNGS', 540, 320, 92, L(2, 'lungs') - 0.15, t, {color: '#ffb3c4'}); badge('without a mark', 540, 425, 64, L(2, 'without') - 0.1, t); });
  fx(L(2, 'injure'), 'wobble', 0.7); fx(L(2, 'lungs'), 'thump', 0.7); fx(L(2, 'lungs') + 0.4, 'thump', 0.6);
  shot('stiff', tSo2 - 0.05, (t) => { mood('blue'); T(lab, 1.2, 0, -PI / 2, 2); at(wv2, lab); wv2.position.set(-6, 0, 0); const u = (t - tTurn + 0.6) / 1.0, r = u > 0 ? 1 + Math.min(u, 1) * 5.6 : 0; wv2.userData.set(r, u < 1 ? 0.5 : 0.5 * (1 - clamp((u - 1) * 3)));
    grnA.slice(0, 2).forEach((a, i) => { at(a, lab); const k = pop(t, tTurn + 0.4); a.visible = k > 0.02; a.position.set(0.5, 2.5 + (i ? 0.5 : -0.6), 0.9); a.rotation.set(0, 0, i ? 0.9 : 2.3); a.scale.setScalar(k); }); te.face('happy');
    mv(orb([0.2, 2.0, 0], 13, 0.25, 0.1), orb([0.5, 2.0, 0], 12, 0.1, 0.08), smooth(prog(t, tSo2, L(3) - tSo2))); end(lab); label('STIFF CHEST PLATE', L(2, 'stiff') - 0.1, t, 330, te.chest, [0, 0.2, 0.12]); });
  fx(L(2, 'stiff'), 'ding', 0.6); fx(tTurn - 0.5, 'whoosh', 0.8); fx(tTurn + 0.4, 'boing', 0.6);

  /* ---------- 3 the gap under the helmet: collar ---------- */
  const tSo3 = L(3, 'so'), tCol = L(3, 'collar') - 0.2;
  shot('gap', L(3) - 0.05, (t) => { mood('dark'); T(lab, 0, 0, -PI / 2 + 0.5, 2); te.face('wow'); const a = at(redA[0], lab), k = pop(t, L(3, 'gap') - 0.15); a.visible = k > 0.02; a.position.set(-1.9 + 0.12 * Math.sin(t * 9), 3.0, 0.75); a.rotation.set(0, 0, -PI / 2); a.scale.setScalar(k);
    mv(orb([0, 3.0, 0], 6.5, 0.25, 0.05), orb([0, 3.0, 0], 5.8, 0.1, 0.03), smooth(prog(t, L(3), tSo3 - L(3)))); end(lab); badge('THE GAP', 540, 320, 110, L(3, 'gap') - 0.15, t, {color: '#ff8a8a'}); });
  fx(L(3, 'gap') - 0.15, 'beep', 0.6); fx(L(3, 'helmet'), 'whoosh', 0.5);
  shot('collar', tSo3 - 0.05, (t) => { mood('dark'); T(lab, 0, 0, -PI / 2 + 0.5, 3); const d = drop(t, tCol, 0.3); te.collar.visible = te.chin.visible = t > tCol - 0.3; te.collar.position.y = 1.4 + d * 2.6; te.chin.position.y = 1.27 + d * 2.6; te.helmet.position.y = 1.8 + 0.45 * Math.sin(PI * clamp((t - tCol + 0.5) / 0.9)); te.face('happy');
    mv(orb([0, 3.0, 0], 6.8, 0.3, 0.08), orb([0, 3.0, 0], 7.4, 0.55, 0.1), smooth(prog(t, tSo3, L(4) - tSo3)), t > tCol + 0.3 && t < tCol + 0.45 ? 0.04 : 0, t); end(lab); label('TALL, STIFF COLLAR', L(3, 'collar') + 0.15, t, 330, te.collar, [0, 0.1, 0.7]); });
  fx(tCol + 0.3, 'clank', 0.9); fx(tCol + 0.35, 'thud', 0.6); fx(L(3, 'neck'), 'ding', 0.6);

  /* ---------- 4 thrown on your back: spine protector ---------- */
  const tThr = L(4, 'throw'), tSo4 = L(4, 'so'), tThats4 = L(4, "that's");
  shot('thrown', L(4) - 0.05, (t) => { B(t); bm.visible = t < tThr; T(yard, 4.2, 0, -PI / 2, 3); at(bl, yard); bl.position.set(0, 0.2, 0); bl.scale.setScalar(0.9); bl.userData.set(clamp((t - tThr) / 0.9)); const u = clamp((t - tThr - 0.15) / 0.7), e = smooth(u); hold.position.set(4.2 + e * 4.2, Math.sin(PI * u) * 1.6 + e * 0.45, 0); hold.rotation.z = -e * PI / 2; te.arms(0.3 + e, 0.2, 0.3 + e, 0.2); te.face(u > 0 ? 'wow' : 'ok');
    const land = tThr + 0.85, q = t > land ? 0.08 * Math.exp(-(t - land) * 7) * Math.abs(Math.cos((t - land) * 20)) : 0; hold.position.y += q;
    mv(orb([4.5, 1.6, 0], 17, 0.2, 0.14), orb([5.5, 1.4, 0], 15.5, 0.05, 0.12), smooth(prog(t, L(4), tSo4 - L(4))), t > tThr && t < tThr + 0.3 ? 0.1 : t > land && t < land + 0.2 ? 0.06 : 0, t); end(yard); badge('ON YOUR BACK', 540, 320, 96, L(4, 'on') - 0.1, t, {color: '#ff8a8a'}); });
  fx(tThr, 'boom', 0.9); fx(tThr + 0.85, 'thud', 1); fx(tThr + 0.9, 'clank', 0.5);
  const back = (t, k) => { T(lab, 0, 0, PI - 0.35, 4); te.spine.children.forEach((m, i) => { const a = L(4, 'run') + i * 0.2, d = drop(t, a, 0.2); m.visible = k || t > a - 0.2; m.position.z = (i === 6 ? 0.04 : 0) - (k ? 0 : d * 2); }); };
  shot('spine', tSo4 - 0.05, (t) => { mood('green'); back(t, false);
    mv(orb([0, 2.2, 0], 9.5, 0.45, 0.12), orb([0, 2.3, 0], 8.8, 0.2, 0.1), smooth(prog(t, tSo4, tThats4 - tSo4))); end(lab); badge('A HARD GUARD', 540, 310, 92, L(4, 'hard') - 0.1, t, {color: '#cfd6e6'}); badge('down the spine', 540, 410, 64, L(4, 'down') - 0.1, t); });
  for (let i = 0; i < 7; i++) fx(L(4, 'run') + i * 0.2 + 0.2, 'click', 0.7);
  shot('spinelabel', tThats4 - 0.05, (t) => { mood('green'); back(t, true); te.body.rotation.x = 0.12 * Math.sin((t - tThats4) * 3);
    mv(orb([0, 2.3, 0], 7.5, -0.1, 0.1), orb([0, 2.3, 0], 7.0, -0.3, 0.08), smooth(prog(t, tThats4, L(5) - tThats4))); end(lab); label('SPINE PROTECTOR', L(4, 'spine', 2) - 0.1, t, 330, te.spine, [0, 0.75, -0.1]); });
  fx(L(4, 'spine', 2), 'ding', 0.7);

  /* ---------- 5 eighty pounds, heat: cooling suit ---------- */
  const tAnd5 = L(5, 'and'), tIn = L(5, 'in'), tSo5 = L(5, 'so'), tAnd5b = L(5, 'and', 2), tThats5 = L(5, "that's"), tEighty = L(5, 'eighty');
  shot('weigh', L(5) - 0.05, (t) => { mood('violet'); at(sc, lab); sc.position.set(0, 0, 0); T(lab, 0, 0, 0, 4); hold.position.y = 0.3; const k = ease(t, L(5, 'weigh') - 0.2, tEighty + 0.4 - L(5, 'weigh') + 0.2); sc.userData.set(k); te.legs(0.06 + 0.1 * k, 0.25 * k, 0.25 * k); te.body.position.y = 1.5 - 0.12 * k + 0.02 * k * Math.sin(t * 22); te.arms(0.3 + 0.15 * k, 0.1, 0.3 + 0.15 * k, 0.1); te.face(k > 0.6 ? 'squint' : 'ok');
    mv(orb([0, 2.0, 0], 12.5, 0.35, 0.14), orb([0, 1.9, 0], 11.5, 0.15, 0.12), smooth(prog(t, L(5), tAnd5 - L(5)))); end(lab); O.text(`${Math.round(lerp(0, 80, k))} LB`, 540, 300, 150, {color: '#ff8a8a'}); badge('some weigh even more', 540, 420, 56, tEighty + 0.3, t); });
  fx(L(5, 'weigh'), 'strain', 0.8); fx(tEighty + 0.2, 'creak', 0.8); fx(tEighty + 0.4, 'thud', 0.6);
  const hot = (t, k) => { T(lab, -0.5, 0, 0.15, 4); te.face(k > 0.4 ? 'hot' : 'ok', t); at(th, lab); th.position.set(1.9, 0.3, 0.4); th.userData.set(k); };
  shot('heat', tAnd5 - 0.05, (t) => { mood('sand'); hot(t, ease(t, tAnd5, tIn - tAnd5 + 0.5) * 0.7); redA.forEach((a, i) => { at(a, lab); a.visible = true; a.scale.setScalar(0.6); a.position.set(-1.6 + i * 1.1, 0.9 + ((t * 0.9 + i * 0.3) % 1) * 0.7, 1.0); a.rotation.set(0, 0, 0); });
    mv(orb([0.3, 2.0, 0], 12, 0.3, 0.12), orb([0.3, 2.0, 0], 11, 0.15, 0.1), smooth(prog(t, tAnd5, tIn - tAnd5))); end(lab); badge('TRAPS YOUR HEAT', 540, 320, 92, L(5, 'traps') - 0.1, t, {color: '#ffb347'}); });
  fx(L(5, 'traps'), 'hiss', 0.5);
  shot('cooking', tIn - 0.05, (t) => { mood('sand'); hot(t, 0.7 + 0.3 * ease(t, tIn, 1.0)); te.body.rotation.z = 0.06 * Math.sin(t * 3); puffs.forEach((p, i) => { at(p, lab); const u = ((t - tIn) * 0.8 + i / 8) % 1; p.visible = true; p.position.set(-0.5 + (rnd(i) - 0.5) * 1.2, 3.9 + u * 1.5, 0.2); p.scale.setScalar(0.5 + u); p.material.opacity = 0.7 * (1 - u); });
    mv(orb([-0.3, 3.0, 0], 7.5, 0.2, 0.06), orb([-0.3, 3.1, 0], 6.8, 0.05, 0.04), smooth(prog(t, tIn, tSo5 - tIn))); end(lab); badge("YOU'RE COOKING", 540, 320, 96, L(5, "you're") - 0.1, t, {color: '#ff8a8a'}); });
  fx(tIn, 'hiss', 0.7); fx(L(5, 'cooking'), 'buzz', 0.4);
  shot('vest', tSo5 - 0.05, (t) => { mood('blue'); T(lab, 0, 0, 0, 4, true); te.flow(t); te.pump.visible = t > tAnd5b; te.arms(0.8, 0.15, 0.8, 0.15); te.face('ok'); te.blink(t);
    mv(orb([0, 2.1, 0], 10.5, 0.5, 0.12), orb([0, 2.1, 0], 9.5, 0.25, 0.1), smooth(prog(t, tSo5, tAnd5b - tSo5))); end(lab); badge('UNDERNEATH', 540, 310, 88, L(5, 'underneath') - 0.1, t); label('THIN TUBES', L(5, 'thin') - 0.1, t, 430, te.tubes, [0.3, 0.9, 0.3], 72); });
  fx(tSo5, 'whoosh', 0.5); fx(L(5, 'thin'), 'ding', 0.6);
  shot('pump', tAnd5b - 0.05, (t) => { mood('blue'); T(lab, 0, 0, PI - 0.5, 4, true); te.flow(t * 2.2); te.pump.scale.setScalar(1 + 0.08 * Math.sin(t * 16)); te.arms(0.8, 0.15, 0.8, 0.15);
    mv(orb([0, 2.2, 0], 7.4, 0.3, 0.1), orb([0, 2.2, 0], 6.8, 0.1, 0.08), smooth(prog(t, tAnd5b, tThats5 - tAnd5b))); end(lab); label('PUMP', L(5, 'pump') - 0.1, t, 330, te.pump, [0, 0, -0.12], 72); badge('ICE WATER', 540, 1180, 96, L(5, 'ice') - 0.1, t, {color: '#9fe3ff'}); });
  fx(L(5, 'pump'), 'click', 0.7); fx(L(5, 'ice'), 'trickle', 0.8); fx(L(5, 'ice') + 0.3, 'shiver', 0.5);
  shot('cooling', tThats5 - 0.05, (t) => { mood('blue'); T(lab, 0, 0, 0, 4); te.face('happy'); te.arms(2.5, 0.2, 2.5, 0.2); te.body.position.y = 1.5 + 0.08 * Math.abs(Math.sin(t * 7));
    mv(orb([0, 2.0, 0], 12, 0.3, 0.1), orb([0, 2.0, 0], 11.2, 0.1, 0.08), smooth(prog(t, tThats5, L(6) - tThats5))); end(lab); badge('COOLING SUIT', 540, 320, 100, L(5, 'cooling') - 0.1, t, {color: '#9fe3ff'}); O.mark(true, 540, 450, 60, pop(t, L(5, 'suit', 2))); });
  fx(L(5, 'cooling'), 'ding', 0.8);

  /* ---------- 6 fogged visor: helmet fan ---------- */
  const tSo6 = L(6, 'so');
  shot('fog', L(6) - 0.05, (t) => { mood('dark'); T(lab, 0, 0, 0.2, 4); te.fog(ease(t, L(6, 'breath'), L(6, 'visor') - L(6, 'breath') + 0.3)); te.face('squint'); te.head.rotation.y = 0.3 * Math.sin((t - L(6)) * 4);
    mv(orb([0, 3.25, 0], 5.4, 0.3, 0.04), orb([0, 3.25, 0], 4.9, 0.1, 0.02), smooth(prog(t, L(6), tSo6 - L(6)))); end(lab); badge('FOG!', 540, 330, 130, L(6, 'fogs') - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(6, 'breath'), 'hiss', 0.6);
  shot('fan', tSo6 - 0.05, (t) => { mood('dark'); T(lab, 0, 0, -0.5, 5); te.spin(t); const k = pop(t, L(6, 'fan') - 0.15); te.fan.scale.setScalar(Math.max(0.01, k)); te.fog(1 - ease(t, L(6, 'blow') - 0.1, 0.7)); te.face(t > L(6, 'clear') ? 'happy' : 'squint');
    mv(orb([0, 3.25, 0], 5.6, 0.75, 0.04), orb([0, 3.25, 0], 5.2, 0.5, 0.02), smooth(prog(t, tSo6, L(7) - tSo6))); end(lab); label('LITTLE FAN', L(6, 'fan') - 0.05, t, 330, te.fan, [0, 0, 0.1], 72); O.mark(true, 860, 470, 54, pop(t, L(6, 'clear'))); });
  fx(L(6, 'fan') - 0.15, 'pop', 0.6); fx(L(6, 'fan'), 'fan', 0.7); fx(L(6, 'clear'), 'ding', 0.6);

  /* ---------- 7 perfect... almost ---------- */
  const tK = L(7, 'kevlar'), tP = L(7, 'plates'), tC = L(7, 'collar'), tI = L(7, 'ice'), tA = L(7, 'armor'), tAl = L(7, 'almost') - 0.25;
  shot('perfect', L(7) - 0.05, (t) => { mood('violet'); T(lab, 0, 0, 0, 5); te.spin(t); te.root.rotation.y = (t - L(7)) * 1.4 - 0.4; te.arms(0.7, 0.2, 0.7, 0.2); te.face('happy');
    mv(orb([0, 2.0, 0], 12.5, 0.2, 0.1), orb([0, 2.0, 0], 11.5, 0.1, 0.08), smooth(prog(t, L(7), tK - L(7)))); end(lab); badge('PERFECT.', 540, 320, 120, L(7), t, {color: '#9BE564'}); });
  fx(L(7), 'ding', 0.8);
  const chk = (name, t0, t1, s, c, az, m, n = 5, under = false) => shot(name, t0 - 0.05, (t) => { mood(m); T(lab, 0, 0, under ? 0 : az > 2 ? PI : 0, n, under); te.spin(t); if (under) te.flow(t * 2); te.arms(0.8, 0.15, 0.8, 0.15); te.face('happy');
    mv(orb(c, 6.4, az > 2 ? 0.3 : az, 0.08), orb(c, 5.8, (az > 2 ? 0.3 : az) - 0.15, 0.06), smooth(prog(t, t0, t1 - t0))); end(lab); badge(s, 540, 320, 96, t0 - 0.05, t); O.mark(true, 540, 450, 58, pop(t, t0 + 0.12)); });
  chk('c1', tK, tP, 'KEVLAR', [0, 2.2, 0], 0.5, 'teal', 1); chk('c2', tP, tC, 'PLATES', [0, 2.2, 0], 0.2, 'green'); chk('c3', tC, tI, 'COLLAR', [0, 3.0, 0], 0.6, 'dark'); chk('c4', tI, tA, 'ICE WATER', [0, 2.2, 0], 0.3, 'blue', 4, true);
  [tK, tP, tC, tI].forEach((a, i) => fx(a + 0.12, 'tick', 0.7 + i * 0.05));
  shot('every', tA - 0.05, (t) => { mood('violet'); T(lab, 0, 0, 0, 5); te.spin(t); te.arms(1.2, 0.1, 1.2, 0.1); te.legs(0.2); te.face('happy');
    mv(orb([0, 2.0, 0], 12.5, 0.15, 0.1), orb([0, 1.9, 0], 11.8, 0, 0.08), smooth(prog(t, tA, tAl - tA))); end(lab); badge('ARMOR EVERYWHERE', 540, 320, 86, tA, t, {color: '#9BE564'}); });
  fx(tA, 'ding', 0.7);
  shot('almost', tAl - 0.05, (t) => { mood('dark'); T(lab, 0, 0, 0, 5); te.arms(1.2, 0.1, 1.2, 0.1); te.legs(0.2); te.face('wow'); te.aL.hand.rotation.z = 0.5 * Math.sin((t - tAl) * 9);
    const H = hp(te.aL.hand); mv(orb(H, 5.2, 0.25, 0.06), orb(H, 4.2, 0.1, 0.04), smooth(prog(t, tAl, L(8) - tAl))); end(lab); badge('ALMOST.', 540, 330, 130, L(7, 'almost') - 0.05, t, {color: '#ff8a8a'}); });
  fx(tAl, 'rewind', 0.5); fx(L(7, 'almost'), 'twang', 0.6);

  /* ---------- 8-9 how do you touch the bomb? with your fingers ---------- */
  const tAnd9 = L(9, 'and'), tSo9 = L(9, 'so'), tThe9 = L(9, 'the', 2);
  /** Kneeling at the bomb, hands reaching for it. */
  const kneel = (t, reach = 1) => { B(t); T(yard, 1.55, 0, -PI / 2, 5); te.spin(t); te.legs(0.06, 1.5, 1.5); te.lL.j1.rotation.x = te.lR.j1.rotation.x = -1.2; te.body.position.y = 0.95; te.body.rotation.x = 0.3; te.arms(0.25, 0.3, 0.25, 0.3, 0.9 * reach, 0.9 * reach); };
  shot('how', L(8) - 0.05, (t) => { B(t); T(yard, lerp(5, 2.6, ease(t, L(8), 1.3)), 0, -PI / 2, 5); te.spin(t); if (t < L(8) + 1.3) te.walk(t * 7, 0.8);
    mv(orb([1.2, 1.6, 0], 15, 0.3, 0.16), orb([1.0, 1.5, 0], 13.5, 0.15, 0.13), smooth(prog(t, L(8), L(9) - L(8)))); end(yard); badge('HOW DO YOU', 540, 270, 80, L(8, 'how') - 0.1, t); badge('TOUCH THE BOMB?', 540, 380, 104, L(8, 'touch') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(8), 'steps', 0.6); fx(L(8, 'bomb'), 'tick', 0.8); fx(L(8, 'bomb') + 0.3, 'tick', 0.8);
  shot('fingers', L(9) - 0.05, (t) => { kneel(t); [te.aL, te.aR].forEach((a, i) => (a.hand.rotation.x = 0.4 * Math.sin((t - L(9)) * 8 + i)));
    mv(orb([0.7, 1.3, 0], 9.5, 0.35, 0.2), orb([0.6, 1.2, 0], 8.6, 0.15, 0.16), smooth(prog(t, L(9), tAnd9 - L(9)))); end(yard); badge('WITH YOUR FINGERS', 540, 320, 84, L(9, 'with') - 0.05, t, {color: '#FFD23F'}); });
  fx(L(9, 'fingers'), 'click', 0.6); fx(L(9, 'fingers') + 0.25, 'tick', 0.7);
  shot('gloves', tAnd9 - 0.05, (t) => { kneel(t); te.gloves(true); te.arms(0.25 + 0.2 * Math.sin(t * 13), 0.3, 0.25 + 0.2 * Math.cos(t * 11), 0.3, 0.9, 0.9); bm.userData.b.rotation.z = 0.12 * Math.sin(t * 13); te.face('squint');
    mv(orb([0.7, 1.3, 0], 9.2, -0.15, 0.22), orb([0.6, 1.2, 0], 8.4, -0.35, 0.18), smooth(prog(t, tAnd9, tSo9 - tAnd9))); end(yard); badge('THICK GLOVES', 540, 310, 88, L(9, 'thick') - 0.1, t); badge('CLUMSY!', 540, 420, 100, L(9, 'clumsy') - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 860, 440, 54, pop(t, L(9, 'clumsy') + 0.1)); });
  fx(L(9, 'gloves'), 'thump', 0.6); fx(L(9, 'fingers', 2), 'wobble', 0.7); fx(L(9, 'clumsy'), 'buzz', 0.5);
  shot('noarmor', tSo9 - 0.05, (t) => { kneel(t, 0.6); const off = t > L(9, 'hands') - 0.1; te.gloves(!off); [te.aL, te.aR].forEach((a, i) => { a.hand.scale.setScalar(off ? 1 + 0.3 * Math.exp(-(t - L(9, 'hands')) * 5) : 1); a.hand.rotation.x = 0.3 * Math.sin(t * 7 + i); });
    const H = hp(te.aR.hand); mv(orb(H, 5.4, 0.5, 0.25), orb(H, 4.6, 0.3, 0.2), smooth(prog(t, tSo9, tThe9 - tSo9))); end(yard); label('NO ARMOR AT ALL', L(9, 'no') - 0.1, t, 330, te.aR.hand, [0, 0, 0], 72); });
  fx(L(9, 'hands') - 0.1, 'pop', 0.8); fx(L(9, 'no'), 'ding', 0.6);
  shot('closest', tThe9 - 0.05, (t) => { kneel(t); const k = pop(t, L(9, 'closest'));
    mv(orb([0.9, 1.3, 0], 11, 0.05, 0.1), orb([0.9, 1.3, 0], 10.2, -0.1, 0.08), smooth(prog(t, tThe9, L(10) - tThe9))); end(yard); const a = st.px(te.aL.hand), b = st.px(bm, [0, 0.6, 0]), c = st.c || O.c; c.save(); c.lineCap = 'round'; for (const [w, col] of [[26, '#1b1830'], [14, '#ff4b4b']]) { c.strokeStyle = col; c.lineWidth = w * k; c.beginPath(); c.moveTo(a[0], a[1]); c.lineTo(b[0], b[1]); c.stroke(); } c.restore();
    badge('CLOSEST TO THE BOMB', 540, 300, 76, L(9, 'closest') - 0.1, t, {color: '#ff8a8a'}); badge('least protection', 540, 400, 68, L(9, 'least') - 0.1, t); });
  fx(L(9, 'closest'), 'beep', 0.6); fx(L(9, 'least'), 'thump', 0.7);

  /* ---------- 10 the lonely walk ---------- */
  const tTech = L(10, 'technicians'), tThe10 = L(10, 'the') - 0.1;
  shot('upclose', L(10) - 0.05, (t) => { kneel(t, 0.3); te.face('wow'); te.head.rotation.y = 0.25 * Math.sin((t - L(10)) * 3); bm.scale.setScalar(1 + 0.6 * ease(t, L(10), tTech - L(10)));
    mv(orb([0.2, 1.0, 0], 7.5, -0.9, 0.12), orb([0.1, 0.9, 0], 5.6, -1.1, 0.1), smooth(prog(t, L(10), tTech - L(10)))); end(yard); badge('UP CLOSE:', 540, 290, 80, L(10, 'up') - 0.05, t); badge('NO PROMISES', 540, 400, 104, L(10, 'no') - 0.1, t, {color: '#ff8a8a'}); });
  for (let i = 0; i < 6; i++) fx(L(10) + 0.3 + i * 0.42, 'tick', 0.5 + i * 0.08); hum.push({name: 'heart', a: L(10), b: L(11), gain: 0.7});
  const walkIn = (t, a, b, x0, x1) => { B(t, 0.9); const u = prog(t, a, b - a); T(yard, lerp(x0, x1, u), 0, -PI / 2, 5); te.spin(t); te.walk(t * 5.5, 0.8); };
  shot('name', tTech - 0.05, (t) => { walkIn(t, tTech, L(11), 8.6, 3.4);
    mv(orb([5, 1.8, 0], 15, 1.05, 0.14), orb([4.4, 1.8, 0], 14, 0.9, 0.12), smooth(prog(t, tTech, tThe10 - tTech))); end(yard); badge('they have a name for it', 540, 320, 64, L(10, 'name') - 0.1, t); });
  fx(tTech, 'steps', 0.7);
  shot('lonely', tThe10 - 0.05, (t) => { walkIn(t, tTech, L(11), 8.6, 3.4);
    mv(orb([3.5, 0.5, 0], 26, 0.35, 0.5), orb([3.2, 0.5, 0], 23.5, 0.25, 0.46), smooth(prog(t, tThe10, L(11) - tThe10))); end(yard); badge('THE LONELY WALK', 540, 320, 96, L(10, 'lonely') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(10, 'lonely'), 'ding', 0.5);

  /* ---------- 11 send a robot: the disruptor ---------- */
  const tYou = L(11, 'you', 3), tIt11 = L(11, 'it'), tLooks = L(11, 'looks'), tAnd11 = L(11, 'and'), tApart = L(11, 'apart') - 0.15, tThats11 = L(11, "that's"), tShot = L(11, 'water') - 0.1;
  /** Technician safe behind the tape with the remote. */
  const safe = (t, m = 'ok', z = -2.4) => { T(yard, 11.4, z, -PI / 2, 5); te.spin(t); remote.visible = true; te.arms(0.2, 0.2, 0.3, 1.2, 0, 0.9); te.face(m); };
  const R = (r, x, d = x) => { at(r, yard); r.root.position.set(x, 0, 0); r.roll(d); st.sunAt(yard, x, 1, 0); return r; };
  shot('stop', L(11) - 0.05, (t) => { B(t, 0.9); const u = ease(t, L(11, 'stop') - 0.2, 1.3); T(yard, lerp(3.4, 7.5, u), 0, -PI / 2, 5); te.spin(t); if (u > 0 && u < 1) te.walk(-t * 8, 0.8); te.arms(0.3, 0.2, 0.3, 0.2); te.face('ok');
    mv(orb([3.4, 1.7, 0], 16, 0.25, 0.14), orb([4.2, 1.7, 0], 15, 0.1, 0.12), smooth(prog(t, L(11), tYou - L(11)))); end(yard); badge('STOP SENDING HANDS', 540, 320, 80, L(11, 'stop') - 0.1, t, {color: '#9BE564'}); });
  fx(L(11, 'stop'), 'brake', 0.5); fx(L(11, 'stop') + 0.2, 'steps', 0.6);
  shot('robot', tYou - 0.05, (t) => { safe(t, 'happy'); const x = lerp(13, 8.2, ease(t, tYou, 1.0)); R(rb, x);
    mv(orb([9.4, 1.4, 0], 11.5, 0.5, 0.14), orb([9.2, 1.3, 0], 10.5, 0.3, 0.12), smooth(prog(t, tYou, tIt11 - tYou))); end(yard); badge('SEND A ROBOT', 540, 320, 100, L(11, 'send') - 0.1, t, {color: '#FFD23F'}); });
  fx(tYou, 'motor', 0.7); fx(L(11, 'robot'), 'beep', 0.6);
  shot('rolls', tIt11 - 0.05, (t) => { B(t, 0.9); const x = lerp(8.2, 2.9, ease(t, tIt11, tLooks - tIt11 + 0.1)); R(rb, x);
    mv(orb([5.0, 1.2, 0], 14.5, -0.45, 0.12), orb([4.2, 1.2, 0], 13.5, -0.3, 0.1), smooth(prog(t, tIt11, tLooks - tIt11))); end(yard); badge('ROLLS UP', 540, 320, 96, L(11, 'rolls') - 0.1, t); });
  fx(tIt11, 'motor', 0.8);
  shot('camera', tLooks - 0.05, (t) => { B(t, 0.9); R(rb, 2.9); rb.arm(0.5 + 0.35 * ease(t, tLooks, 0.6), -0.9 - 0.25 * ease(t, tLooks, 0.6)); rb.head.rotation.y = 0.25 * Math.sin((t - tLooks) * 5);
    mv(orb([1.7, 1.4, 0], 9.6, 0.5, 0.14), orb([1.6, 1.3, 0], 8.8, 0.3, 0.12), smooth(prog(t, tLooks, tAnd11 - tLooks))); end(yard); label('CAMERA', L(11, 'camera') - 0.1, t, 330, rb.lens, [0, 0, 0], 72); });
  fx(tLooks, 'servo', 0.7); fx(L(11, 'camera'), 'shutter', 0.6);
  const scatter = (t, a) => { const u = clamp((t - a) / 0.7), e = 1 - (1 - u) ** 3; bm.visible = t < a; debris.forEach((d, i) => { at(d, yard); d.visible = t >= a; const an = -2.4 + i * 0.75; d.position.set(Math.cos(an) * e * (1.2 + rnd(i) * 1.6) - e * 0.8, 0.3 + Math.sin(PI * u) * (0.8 + rnd(i + 2)) * (u < 1 ? 1 : 0) + 0.0, Math.sin(an) * e * (0.8 + rnd(i + 1))); d.rotation.set(e * (3 + i), i, PI / 2 + e * (2 + i * 0.7)); }); };
  const aim = () => { R(rb, 2.9); rb.arm(0.85, -1.15); };
  shot('jet', tAnd11 - 0.05, (t) => { B(t, 0.9); aim(); at(jt, yard); jt.position.set(1.35, 0.72, 0); jt.userData.set(clamp((t - tShot) / 0.9)); scatter(t, tShot + 0.18); rb.root.position.x = 2.9 + (t > tShot ? 0.25 * Math.exp(-(t - tShot) * 6) : 0);
    mv(orb([1.1, 1.1, 0], 12.5, 0.2, 0.14), orb([0.9, 1.0, 0], 11.8, 0.05, 0.12), smooth(prog(t, tAnd11, tApart - tAnd11)), t > tShot && t < tShot + 0.25 ? 0.08 : 0, t); end(yard); badge('A JET OF WATER', 540, 320, 92, L(11, 'jet') - 0.1, t, {color: '#9fe3ff'}); });
  fx(tShot, 'waterblast', 1); fx(tShot + 0.18, 'crack', 0.7); fx(tShot + 0.3, 'splash', 0.8);
  shot('apart', tApart - 0.05, (t) => { aim(); scatter(t, tShot + 0.18); puffs.slice(0, 4).forEach((p, i) => { at(p, yard); p.visible = true; const u = ((t - tApart) * 0.6 + i / 4) % 1; p.position.set(-0.4 + i * 0.5, 0.3 + u, 0.3); p.scale.setScalar(0.4 + u * 0.6); p.material.opacity = 0.6 * (1 - u); });
    mv(orb([0.6, 0.7, 0], 11.5, -0.4, 0.3), orb([0.6, 0.7, 0], 10.5, -0.6, 0.26), smooth(prog(t, tApart, tThats11 - tApart))); end(yard); badge('BEFORE IT GOES OFF', 540, 320, 80, L(11, 'before') - 0.1, t, {color: '#9BE564'}); O.mark(true, 540, 440, 58, pop(t, L(11, 'off'))); });
  fx(L(11, 'off'), 'ding', 0.8); fx(tApart, 'trickle', 0.5);
  shot('disruptor', tThats11 - 0.05, (t) => { aim(); scatter(t, 0); rb.gun.scale.setScalar(1 + 0.12 * Math.exp(-(t - L(11, 'disruptor')) * 4) * (t > L(11, 'disruptor') ? 1 : 0));
    const G = hp(rb.gun); mv(orb(G, 7.2, 0.6, 0.12), orb(G, 6.4, 0.4, 0.1), smooth(prog(t, tThats11, L(12) - tThats11))); end(yard); label('DISRUPTOR', L(11, 'disruptor') - 0.1, t, 330, rb.gun, [-0.2, 0, 0], 76); });
  fx(L(11, 'disruptor'), 'ding', 0.8);

  /* ---------- 12 and if the robot doesn't come back? ---------- */
  const tBoom = L(12, 'back') + 0.25, tYou12 = L(12, 'you');
  shot('noback', L(12) - 0.05, (t) => { B(t, 0.9); bm.visible = t < tBoom; safe(t, t > tBoom ? 'wow' : 'ok'); R(rb, lerp(5.5, 2.9, ease(t, L(12), 1.0))); rb.root.visible = t < tBoom + 0.05; at(bl, yard); bl.position.set(1.2, 0.2, 0); bl.scale.setScalar(1.1); bl.userData.set(clamp((t - tBoom) / 1.0));
    debris.slice(3).forEach((d, i) => { at(d, yard); const u = (t - tBoom) / 0.9; d.visible = u > 0; d.material.color.set(0xf2b134); d.position.set(2.9 + i * 0.5 * clamp(u) + clamp(u) * 1.5, 0.2 + Math.sin(PI * clamp(u)) * (2 + i), (i - 1.5) * clamp(u)); d.rotation.set(u * 5, i, u * 4); });
    mv(orb([3.0, 1.5, 0], 14, 0.3, 0.14), orb([2.8, 1.5, 0], 13, 0.15, 0.12), smooth(prog(t, L(12), tYou12 - L(12))), t > tBoom && t < tBoom + 0.3 ? 0.12 : 0, t); end(yard); badge("DOESN'T COME BACK?", 540, 320, 80, L(12, "doesn't") - 0.1, t, {color: '#ff8a8a'}); });
  fx(L(12), 'motor', 0.6); fx(tBoom, 'boom', 1); fx(tBoom + 0.9, 'clank', 0.6);
  shot('another', tYou12 - 0.05, (t) => { debris.slice(3).forEach((d) => d.material.color.set(0xc79a63)); debris[6].material.color.set(0xf4f6fb); safe(t, 'happy'); te.arms(0.2, 0.2, 2.4, 0.4 + 0.3 * Math.sin(t * 9), 0, 0); const x = lerp(15, 8.6, ease(t, tYou12 + 0.1, 0.9)); R(rb2, x); rb2.arm(0.3, -0.6 + 0.3 * Math.sin(t * 8));
    mv(orb([9.8, 1.5, 0], 12.5, 0.45, 0.14), orb([9.8, 1.5, 0], 11.5, 0.25, 0.12), smooth(prog(t, tYou12, L(13) - tYou12))); end(yard); badge('BUILD ANOTHER ROBOT', 540, 320, 80, L(12, 'build') - 0.1, t, {color: '#FFD23F'}); O.mark(true, 540, 440, 58, pop(t, L(12, 'robot', 2))); });
  fx(tYou12 + 0.1, 'motor', 0.7); fx(L(12, 'robot', 2), 'ding', 0.8); fx(L(12, 'robot', 2) + 0.2, 'beep', 0.5);

  /* ---------- 13 recap + loop ---------- */
  const tR2 = L(13, 'turn'), tR3 = L(13, 'guard'), tR4 = L(13, 'pump'), tR5 = L(13, 'and'), tR6 = L(13, 'by'), tBec = L(13, 'because'), tJust = L(13, 'just');
  shot('r1', L(13) - 0.05, (t) => { mood('teal'); T(lab, 0.6, 0, -PI / 2, 5); te.spin(t); shards(lab, t, L(13) + 0.25, [-5, 1.4, 0], [0.05, 2.3, 0], true);
    mv(orb([0, 2.0, 0], 11.5, -0.4, 0.1), orb([0, 2.0, 0], 10.8, -0.25, 0.08), smooth(prog(t, L(13), tR2 - L(13)))); end(lab); badge('STOP THE FRAGMENTS', 540, 310, 80, L(13, 'stop') - 0.1, t, {color: '#cfd6e6'}); });
  fx(L(13) + 0.45, 'ricochet', 0.6);
  shot('r2', tR2 - 0.05, (t) => { mood('blue'); T(lab, 1.2, 0, -PI / 2, 5); te.spin(t); at(wv2, lab); wv2.position.set(-6, 0, 0); const u = (t - tR2) / 0.7; wv2.userData.set(1 + clamp(u) * 5.6, u < 1 ? 0.5 : 0.5 * (1 - clamp((u - 1) * 3)));
    mv(orb([0.3, 2.0, 0], 12.5, -0.2, 0.1), orb([0.5, 2.0, 0], 11.8, -0.05, 0.08), smooth(prog(t, tR2, tR3 - tR2))); end(lab); badge('TURN THE WAVE', 540, 310, 88, tR2, t, {color: '#bfe9ff'}); });
  fx(tR2, 'whoosh', 0.7);
  shot('r3', tR3 - 0.05, (t) => { mood('green'); T(lab, 0, 0, PI + 0.4, 5); te.spin(t); te.arms(0.6, 0.2, 0.6, 0.2);
    mv(orb([0, 2.2, 0], 8.5, 0.1, 0.1), orb([0, 2.3, 0], 8.0, -0.1, 0.08), smooth(prog(t, tR3, tR4 - tR3))); end(lab); badge('GUARD THE SPINE', 540, 310, 88, tR3, t, {color: '#9BE564'}); });
  fx(tR3, 'click', 0.7);
  shot('r4', tR4 - 0.05, (t) => { mood('blue'); T(lab, 0, 0, 0, 4, true); te.flow(t * 2.5); te.arms(0.8, 0.15, 0.8, 0.15); te.face('happy');
    mv(orb([0, 2.2, 0], 8.2, -0.3, 0.1), orb([0, 2.2, 0], 7.6, -0.15, 0.08), smooth(prog(t, tR4, tR5 - tR4))); end(lab); badge('PUMP THE ICE WATER', 540, 310, 80, tR4, t, {color: '#9fe3ff'}); });
  fx(tR4, 'trickle', 0.6);
  shot('r5', tR5 - 0.05, (t) => { mood('dark'); T(lab, 0, 0, 0, 5); te.arms(1.2, 0.1, 1.2, 0.1); te.legs(0.2); [te.aL, te.aR].forEach((a, i) => (a.hand.rotation.z = 0.5 * Math.sin((t - tR5) * 9 + i)));
    const H = hp(te.aR.hand); mv(orb(H, 4.8, -0.25, 0.06), orb(H, 4.2, -0.1, 0.04), smooth(prog(t, tR5, tR6 - tR5))); end(lab); badge('PROTECT THE HANDS', 540, 320, 84, L(13, 'protect') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(13, 'hands'), 'ding', 0.6);
  shot('r6', tR6 - 0.05, (t) => { B(t, 0.9); safe(t, 'happy', -1.2); R(rb, 2.9); rb.arm(0.7 + 0.1 * Math.sin(t * 4), -1.0);
    mv(orb([6.6, 1.6, -0.4], 21, 1.15, 0.2), orb([6.6, 1.6, -0.4], 20, 1.05, 0.17), smooth(prog(t, tR6, tBec - tR6))); end(yard); const a = st.px(te.aR.hand), b = st.px(bm, [0, 0.6, 0]), c = O.c, k = pop(t, L(13, 'far') - 0.1); c.save(); c.lineCap = 'round'; c.setLineDash([4, 40]); for (const [w, col] of [[30, '#1b1830'], [18, '#9BE564']]) { c.strokeStyle = col; c.lineWidth = w * Math.min(1, k); c.beginPath(); c.moveTo(a[0], a[1] - 60); c.lineTo(b[0], b[1] - 60); c.stroke(); } c.restore();
    badge('FAR AWAY', 540, 320, 120, L(13, 'far') - 0.1, t, {color: '#9BE564'}); });
  fx(L(13, 'far'), 'ding', 0.8); fx(tR6, 'motor', 0.4);
  shot('loop', tBec - 0.05, (t) => { mood('sky'); T(lab, 0, 0, 0, 0); dress(t, tJust + 0.25, 999); te.face('ok'); te.arms(0.5, 0.2, 0.5, 0.2); te.blink(t);
    mv(orb([0, 1.9, 0], 13.5, 0.65, 0.16), orb([0, 1.9, 0], 12.5, 0.45, 0.14), smooth(prog(t, tBec, duration - tBec))); end(lab); badge('...when you just', 540, 330, 76, tJust - 0.1, t); });
  fx(tJust + 0.25, 'inflate', 0.5);

  return F.done();
};
