// "If you build an Antarctic station, don't forget the skis": all shots, cut to the voice.
import {THREE, clamp, lerp, prog, smooth, ease, spring, drop, noise, rnd, mesh, group, box, ball, cyl, toon, flat, arrow} from '../../lib/core.js';
import {makeFilm} from '../../lib/film.js';
import {icefield, snowpack, stake, makeUnit, penguin, tractor, tank, fire, shelf, mini, wall} from './sets.js';

export const build = (st, words) => {
  const PI = Math.PI;
  /* ---------- sets ---------- */
  const out = st.scene('#3f9be8', '#eef8ff', {horizon: 0.5, area: 22, ground: 0xcfe2ff}); icefield(out);
  const night = st.scene('#0b1238', '#2c4a8e', {horizon: 0.6, area: 22, hemi: 1.3, power: 1.5, sun: 0xe6ecff, sky: 0xaebcff, ground: 0x4a5fa8}); icefield(night, true);
  for (let i = 0; i < 40; i++) mesh(ball(0.22, 6, 4), 0xffffff, {parent: night, p: [(rnd(i) - 0.5) * 150, 14 + rnd(i + 7) * 55, -110], line: 0, shadow: false, mat: flat(0xffffff)});
  for (let i = 0; i < 5; i++) mesh(new THREE.PlaneGeometry(26, 34), 0, {parent: night, p: [-44 + i * 22, 34 + (i % 2) * 5, -108], r: [0, 0, 0.25 - i * 0.1], line: 0, shadow: false, mat: flat(0x5dffb0, 0.16 + 0.05 * (i % 2))});
  const lab = st.scene('#2b4f9e', '#6fa0ea', {area: 16}), labF = mesh(new THREE.PlaneGeometry(120, 80), 0x3f6cc0, {parent: lab, r: [-PI / 2, 0, 0], p: [0, -0.01, 0], line: 0}); labF.material = labF.material.clone();
  const MOOD = Object.fromEntries(Object.entries({blue: ['#2b4f9e', '#6fa0ea', 0x3f6cc0], teal: ['#1f6f8b', '#4fb3bf', 0x2f8a9c], violet: ['#5a4fa8', '#8f7be0', 0x6a5fc0], rose: ['#8a3560', '#e07a8f', 0xb04f72], deep: ['#10224f', '#2d5fa8', 0x1d3f7c]})
    .map(([k, [a, b, f]]) => [k, {bg: st.scene(a, b).background, f}]));
  const mood = (n) => { lab.background = MOOD[n].bg; labF.material.color.set(MOOD[n].f); labF.visible = n !== 'deep'; };
  const orb = (c, d, az, el = 0.12, fov = 30) => ({p: [c[0] + d * Math.sin(az) * Math.cos(el), c[1] + d * Math.sin(el), c[2] + d * Math.cos(az) * Math.cos(el)], q: c, fov});

  /* ---------- cast ---------- */
  const ex = [], keep = (o) => { ex.push(o.root || o); return o; };
  const at = (o, s) => { const r = o.root || o; if (r.parent !== s) s.add(r); r.visible = true; return o; };
  const u = [0x2f7fd6, 0x2f7fd6, 0xe2473c, 0x2f7fd6].map((c) => keep(makeUnit(out, c)));
  const links = [0, 1, 2].map(() => keep(mesh(box(1.9, 0.9, 1.0, 0.2), 0x9aa3b8, {parent: out})));
  const sp = keep(snowpack(out)), sp2 = keep(snowpack(lab)), stk = keep(stake(out)), pg = keep(penguin(out)), pg2 = keep(penguin(out));
  const tr = keep(tractor(out)), tr2 = keep(tractor(out)), tk = keep(tank(out)), fr = keep(fire(out)), sh = keep(shelf(lab)), mn = keep(mini(lab)), wl = keep(wall(lab));
  const crate = keep(mesh(box(3.4, 2.4, 2.6, 0.08), 0xff8a3c, {parent: out})), drift = keep(mesh(ball(1, 20, 12), 0xffffff, {parent: out, line: 3, shadow: false}));
  const load = keep(mesh(box(9, 1, 5, 0.3), 0xf6f9ff, {parent: lab, line: 3}));
  const flakes = [...Array(34)].map(() => keep(mesh(ball(0.09, 6, 4), 0xffffff, {parent: out, line: 0, shadow: false, mat: flat(0xffffff)})));
  const gusts = [...Array(12)].map(() => keep(mesh(box(2.2, 0.05, 0.05, 0.02), 0xffffff, {parent: out, line: 0, shadow: false, mat: flat(0xffffff, 0.85)})));
  const lumps = [...Array(8)].map(() => keep(mesh(ball(0.26, 10, 8), 0xffffff, {parent: out, line: 3, shadow: false})));
  const drops = [...Array(10)].map(() => keep(mesh(ball(0.07, 8, 6), 0x7fd0ff, {parent: out, line: 0, shadow: false, s: [1, 1.8, 1]})));
  const redA = [...Array(3)].map(() => keep(arrow(lab, 1.5, 0xff4b4b, {t: 0.13}))), bluA = [...Array(3)].map(() => keep(arrow(lab, 1.3, 0x7fd0ff, {t: 0.11}))), grnA = keep(arrow(out, 2.2, 0x35c26b, {t: 0.14})), seaA = keep(arrow(lab, 3.2, 0xff4b4b, {t: 0.16}));
  const ropes = [...Array(4)].map(() => keep(mesh(cyl(0.035, 0.035, 1, 6), 0xd9b98a, {parent: out, line: 0}))), pegs = [...Array(4)].map(() => keep(mesh(cyl(0.08, 0.05, 0.7, 8), 0x8a5a2f, {parent: out, line: 3})));
  const showerH = keep(group(out)); mesh(cyl(0.05, 0.05, 2.6, 8), 0x9aa3b8, {parent: showerH, p: [0, 1.3, 0], line: 3}); mesh(cyl(0.05, 0.05, 0.8, 8), 0x9aa3b8, {parent: showerH, p: [0, 2.6, 0.38], r: [PI / 2, 0, 0], line: 3}); mesh(cyl(0.12, 0.3, 0.22, 14), 0x9aa3b8, {parent: showerH, p: [0, 2.5, 0.78], line: 3});
  const flag = keep(group(lab)); mesh(cyl(0.03, 0.03, 1.1, 6), 0x2c2a40, {parent: flag, p: [0, 0.55, 0], line: 0}); mesh(box(0.5, 0.3, 0.03, 0.01), 0xff7a2e, {parent: flag, p: [0.27, 0.95, 0], line: 3});
  const bar = keep(mesh(cyl(0.05, 0.05, 1, 6), 0x2c2a40, {parent: out, line: 0})), bar2 = keep(mesh(cyl(0.05, 0.05, 1, 6), 0x2c2a40, {parent: out, line: 0}));
  const X4 = [-9.9, -3.3, 3.3, 9.9];

  const ZOOM = {hook: 1.3, have: 1.3, snow: 1.35, piles: 1.35, buried: 1.4, crush: 1.35, legs: 1.4, rising: 1.4, hydro: 1.1, climbs: 1.5, jack: 1.2, wind: 1.4, open: 1.4, sweep: 1.15, cold: 1.35, wrap: 1.4, panels: 1.1, nopipe: 1.5, shovel: 1.35, melt: 1.0, shower: 1.0,
    fire: 1.5, notruck: 1.3, split: 1.5, onefire: 1.5, dark: 1.5, red: 1.45, living: 1.2, perfect: 1.5, c1: 1.0, c2: 1.2, c3: 1.0, c4: 1.5, finished: 1.5, almost: 1.3, how: 1.5, floating: 1.3, shelfwide: 1.7, slides: 1.7, quarter: 1.7, cracks: 1.2,
    tie: 1.4, towhat: 1.0, leaving: 1.6, ski: 1.0, towed: 1.45, bymodule: 1.6, miles: 1.7, halley: 1.5, later: 1.6, berg: 1.3, safe: 1.6, r1: 1.4, r2: 1.1, r3: 1.0, r4: 1.5, r5: 1.0, loop: 1.4};
  const F = makeFilm(st, words, {zoom: ZOOM, reset: () => { ex.forEach((x) => (x.visible = false)); sh.userData.set(0, 0); mn.scale.setScalar(1); mn.rotation.set(0, 0, 0); [pg, pg2].forEach((p) => { p.rotation.set(0, 0, 0); p.scale.setScalar(1); p.userData.b.rotation.set(0, 0, 0); p.userData.b.scale.setScalar(1); p.userData.b.position.set(0, 0, 0); p.userData.head.rotation.set(0, 0, 0); p.userData.wings(0.15); });
    crate.rotation.set(0, 0, 0); tk.scale.setScalar(1); [tr, tr2].forEach((x) => { x.bucket.rotation.set(0, 0, 0); x.bucket.position.y = 0.5; x.root.rotation.set(0, 0, 0); }); st.sunAt(out, 0, 0, 0); st.sunAt(night, 0, 0, 0); }});
  const {O, L, duration, shot, fx, hum, label, badge} = F, end = (s) => { st.draw(s); st.vignette(); }, mv = (a, b, k, shk = 0, t = 0) => st.move(a, b, k, shk, t);
  const pop = (t, a) => clamp(spring(t, a, 2.4, 8), 0, 1.2);
  /** Place building i. n = how much of the station is built so far. */
  const U = (s, i, x, n, z = 0) => { const q = at(u[i], s); q.root.position.set(x, 0, z); q.parts(n); if (i === 2) q.root.scale.setScalar(1.18); return q; };
  /** The whole four-building station at the origin. */
  const STN = (s, n, lift = 1.7, gap = 1, red = true) => { const xs = X4.map((x) => lerp(x * 0.71, x, gap)); xs.forEach((x, i) => { U(s, i, x, n).pose(lift * (i === 2 ? 1 / 1.18 : 1) + (i === 2 ? -0.2 : 0)); });
    links.forEach((l, i) => { at(l, s); l.position.set((xs[i] + xs[i + 1]) / 2, lift + 1.25, 0); l.scale.set(clamp(gap * 1.0 + 0.2, 0.2, 1), 1, 1); l.visible = gap > 0.3; }); if (!red) { u[2].root.visible = false; u[3].root.position.x = xs[2]; u[3].pose(lift); links[2].visible = false; } return xs; };
  const P = (s, p, x, z, ry = 0) => { at(p, s); p.position.set(x, 0, z); p.rotation.y = ry; return p.userData; };
  const SN = (h, s = out) => { const q = s === out ? sp : sp2; at(q, s); q.userData.set(h); };
  const snowfall = (s, t, cx, top = 9, wide = 12) => flakes.forEach((f, i) => { at(f, s); const ph = (t * (0.18 + rnd(i) * 0.12) + rnd(i + 3)) % 1; f.position.set(cx + (rnd(i + 1) - 0.5) * wide + Math.sin(t * 2 + i) * 0.3, top * (1 - ph), (rnd(i + 2) - 0.5) * 8); });
  const windy = (s, t, y0, y1, x0 = -10, x1 = 10, z0 = -1.5, z1 = 1.5) => gusts.forEach((g, i) => { at(g, s); const ph = (t * (0.9 + rnd(i) * 0.5) + rnd(i + 4)) % 1; g.position.set(lerp(x0, x1, ph), lerp(y0, y1, rnd(i + 2)) + 0.1 * Math.sin(t * 5 + i), lerp(z0, z1, rnd(i + 6))); g.scale.x = 0.6 + rnd(i + 8); });
  const year = (n) => O.pill(`YEAR ${n}`, 540, 470, 60, {bg: '#fff'});

  /* ---------- 0 hook: a warm cabin on the ice ---------- */
  const tCab = L(0, 'cabin') - 0.3, tAnd0 = L(0, 'and');
  shot('hook', 0, (t) => { const c = U(out, 0, 0, 0), d = drop(t, tCab, 0.3); c.root.position.y = d * 9; c.root.visible = t > tCab - 0.05; c.body.scale.y = 1 - 0.12 * Math.max(0, Math.sin((t - tCab - 0.3) * 20)) * Math.exp(-(t - tCab - 0.3) * 8) * (t > tCab + 0.3);
    const p = P(out, pg, 3.6, 1.6, -0.6); p.wings(0.15 + 0.5 * pop(t, tCab + 0.3)); p.head.rotation.y = -0.4;
    mv(orb([0, 1.8, 0], 17, 0.5, 0.14), orb([0, 1.8, 0], 15.5, 0.3, 0.1), smooth(prog(t, 0, tAnd0))); end(out); O.text('IF YOU BUILD AN', 540, 215, 76); O.text('ANTARCTIC', 540, 325, 120, {color: '#FFD23F'}); O.text('STATION', 540, 440, 120, {color: '#FFD23F'}); });
  fx(tCab + 0.3, 'thump', 0.8); fx(tCab + 0.45, 'plop', 0.5);
  shot('have', tAnd0 - 0.05, (t) => { U(out, 0, 0, 0); const p = P(out, pg, 3.2, 1.8, -0.7); p.wings(0.9 + 0.4 * Math.sin(t * 12)); p.b.position.y = 0.15 * Math.abs(Math.sin(t * 8));
    mv(orb([0.6, 1.6, 0], 15, -0.25, 0.1), orb([0.6, 1.6, 0], 13.8, -0.4, 0.08), smooth(prog(t, tAnd0, L(1) - tAnd0))); end(out); badge('A STATION!', 540, 330, 110, L(0, 'antarctic') - 0.2, t, {color: '#FFD23F', rot: -0.03}); });
  fx(L(0, 'antarctic') - 0.2, 'ding', 0.6);

  /* ---------- 1 snow buries it, legs ---------- */
  const tIt1 = L(1, 'it'), tSoon = L(1, 'soon'), tAnd1 = L(1, 'and'), tSo1 = L(1, 'so');
  shot('snow', L(1) - 0.05, (t) => { U(out, 0, 0, 0); at(stk, out).position.set(-3.2, 0, 1.2); snowfall(out, t, 0); SN(0.25 * prog(t, L(1), tIt1 - L(1))); const p = P(out, pg, 3.4, 1.8, -0.7); p.head.rotation.x = -0.4;
    mv(orb([0, 2.2, 0], 16, 0.35, 0.1), orb([0, 2.4, 0], 15, 0.15, 0.08), smooth(prog(t, L(1), tIt1 - L(1)))); end(out); badge('THE SNOW STAYS', 540, 320, 96, L(1, 'hardly') - 0.1, t); });
  shot('piles', tIt1 - 0.05, (t) => { U(out, 0, 0, 0); at(stk, out).position.set(-3.2, 0, 1.2); snowfall(out, t * 2, 0); const k = prog(t, tIt1, tSoon - tIt1); SN(0.25 + 0.75 * k);
    mv(orb([-1.4, 1.2, 0.6], 11, 0.2, 0.08), orb([-1.4, 1.4, 0.6], 10.2, 0.05, 0.06), smooth(k)); end(out); badge('3 FEET A YEAR', 540, 320, 104, L(1, 'three') - 0.1, t, {color: '#9fe3ff'}); year(1); });
  for (let i = 0; i < 3; i++) fx(tIt1 + 0.2 + i * 0.5, 'plop', 0.45);
  shot('buried', tSoon - 0.05, (t) => { U(out, 0, 0, 0); at(stk, out).position.set(-3.2, 0, 1.2); snowfall(out, t * 3, 0); const k = smooth(prog(t, tSoon, tAnd1 - tSoon - 0.2)); SN(1 + 2.3 * k);
    const p = P(out, pg, 3.4, 1.8, -0.7); p.b.position.y = 1 + 2.3 * k; p.wings(1.2 + 0.3 * Math.sin(t * 14));
    mv(orb([0, 2.0, 0], 16, -0.2, 0.14), orb([0, 2.6, 0], 15, -0.35, 0.18), k); end(out); badge('BURIED', 540, 320, 120, L(1, 'buried') - 0.1, t, {color: '#ff8a8a'}); year(1 + Math.round(k * 3)); });
  fx(tSoon, 'rumble', 0.5); fx(L(1, 'buried'), 'thump', 0.7);
  shot('crush', tAnd1 - 0.05, (t) => { mood('deep'); const c = U(lab, 0, 0, 0), k = ease(t, L(1, 'crushes') - 0.15, 0.5); c.body.scale.y = 1 - 0.5 * k; c.body.scale.x = 1 + 0.12 * k; c.body.rotation.z = 0.06 * k;
    at(load, lab); load.position.set(0, 4.3 - 1.35 * k, 0); load.scale.set(1, 2.4, 1); redA.forEach((a, i) => { at(a, lab); a.position.set((i - 1) * 2.2, 8.4 - 0.5 * Math.abs(Math.sin(t * 6)), 2.6); a.rotation.z = PI; });
    mv(orb([0, 3.4, 0], 19, 0.3, 0.06), orb([0, 3.0, 0], 17.5, 0.12, 0.04), smooth(prog(t, tAnd1, tSo1 - tAnd1)), k > 0.05 && k < 0.95 ? 0.06 : 0, t); end(lab); badge('THE WEIGHT', 540, 320, 104, L(1, 'weight') - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 540, 455, 60, pop(t, L(1, 'crushes') + 0.3)); });
  fx(L(1, 'crushes') - 0.1, 'creak', 0.8); fx(L(1, 'crushes') + 0.2, 'crack', 0.8);
  shot('legs', tSo1 - 0.05, (t) => { const c = U(out, 0, 0, 1), k = ease(t, L(1, 'lift') - 0.15, 0.7); c.pose(0.02 + 1.68 * k); c.legs.forEach((l) => (l.g.visible = k > 0.02)); const p = P(out, pg, 3.6, 1.8, -0.7); p.head.rotation.x = -0.35 * k; p.wings(0.15 + 0.6 * k);
    mv(orb([0, 2.2, 0], 16.5, 0.45, 0.08), orb([0, 2.4, 0], 15.2, 0.25, 0.05), smooth(prog(t, tSo1, L(2) - tSo1))); end(out); badge('UP ON LEGS', 540, 320, 110, L(1, 'legs') - 0.15, t, {color: '#9BE564'}); O.mark(true, 540, 455, 56, pop(t, L(1, 'legs') + 0.2)); });
  fx(L(1, 'lift') - 0.1, 'bendup', 0.6); fx(L(1, 'legs'), 'ding', 0.6);

  /* ---------- 2 hydraulic legs ---------- */
  const tSo2 = L(2, 'so'), tEvery = L(2, 'every'), tThose = L(2, 'those');
  shot('rising', L(2) - 0.05, (t) => { U(out, 0, 0, 1); at(stk, out).position.set(-3.4, 0, 1.4); snowfall(out, t * 2.5, 0); const k = smooth(prog(t, L(2), tSo2 - L(2))); SN(1.55 * k); const p = P(out, pg, 3.6, 1.8, -0.7); p.b.position.y = 1.55 * k; p.head.rotation.y = -0.5; p.wings(0.2 + 0.2 * Math.sin(t * 10));
    mv(orb([0, 2.2, 0], 16.5, -0.3, 0.08), orb([0, 2.2, 0], 15.5, -0.15, 0.06), k); end(out); badge('STILL RISING', 540, 320, 100, L(2, 'keeps') - 0.1, t, {color: '#ff8a8a'}); year(2 + Math.round(k * 2)); });
  fx(L(2), 'rumble', 0.4);
  shot('hydro', tSo2 - 0.05, (t) => { mood('teal'); const c = U(lab, 0, 0, 2); c.pose(2.3); const k = pop(t, L(2, 'hydraulic') - 0.2); c.legs.forEach((l) => { l.sleeve.visible = k > 0.02; l.sleeve.scale.set(1, clamp(k), 1); });
    mv(orb([0.9, 1.5, 0.6], 10.5, 0.75, 0.04), orb([1.1, 1.5, 0.8], 9.4, 0.5, 0.03), smooth(prog(t, tSo2, tEvery - tSo2))); end(lab); label('HYDRAULIC', L(2, 'hydraulic') - 0.1, t, 330, c.legs[1].sleeve, [0, 0, 0.2], 76); });
  fx(L(2, 'hydraulic') - 0.2, 'hiss', 0.6); fx(L(2, 'hydraulic'), 'ding', 0.5);
  shot('climbs', tEvery - 0.05, (t) => { const c = U(out, 0, 0, 2); at(stk, out).position.set(-3.4, 0, 1.4); SN(1.55); const a = L(2, 'jack') - 0.5, feet = [0, 1, 2, 3].map((i) => { const k = ease(t, a + i * 0.22, 0.3); return 1.55 * k + 0.35 * Math.sin(PI * k); }), kb = ease(t, a + 1.1, 0.8);
    c.pose(1.7 + 1.55 * kb, feet); const p = P(out, pg, 3.6, 1.8, -0.7); p.b.position.y = 1.55; p.head.rotation.x = -0.4 * kb; p.wings(0.15 + 0.7 * kb);
    mv(orb([0, 3.0, 0], 17.5, 0.4, 0.06), orb([0, 3.4, 0], 16.5, 0.2, 0.04), smooth(prog(t, tEvery, tThose - tEvery))); end(out); badge('JACK IT BACK UP', 540, 320, 100, L(2, 'jack') - 0.1, t, {color: '#9BE564'}); });
  for (let i = 0; i < 4; i++) fx(L(2, 'jack') - 0.5 + i * 0.22, 'click', 0.6); fx(L(2, 'jack') + 0.6, 'bendup', 0.6);
  shot('jack', tThose - 0.05, (t) => { const c = U(out, 0, 0, 2); SN(1.55); c.pose(3.25, [1.55, 1.55, 1.55, 1.55]); const b = 0.06 * Math.sin((t - tThose) * 7) * Math.exp(-(t - tThose) * 2); c.body.position.y += b;
    mv(orb([0.6, 2.6, 0.5], 10.5, 0.75, 0.02), orb([0.6, 2.7, 0.5], 9.6, 0.55, 0.0), smooth(prog(t, tThose, L(3) - tThose))); end(out); label('JACKING LEGS', L(2, 'jacking') - 0.1, t, 330, c.legs[1].sleeve, [0, -0.2, 0.2], 72); });
  fx(L(2, 'jacking'), 'ding', 0.6);

  /* ---------- 3 wind and drifts ---------- */
  const tSo3 = L(3, 'so'), tAnd3 = L(3, 'and');
  shot('wind', L(3) - 0.05, (t) => { at(crate, out).position.set(0, 1.2, 0); windy(out, t, 0.3, 3.4, -11, 3); const k = smooth(prog(t, L(3, 'piles') - 0.2, 1.6)); at(drift, out).position.set(2.3, 0, 0); drift.scale.set(0.3 + 3.2 * k, 0.1 + 2.2 * k, 2.2);
    const p = P(out, pg, 3.9, 2.4, -0.9); p.b.rotation.z = -0.25; p.wings(1.4, 0.3);
    mv(orb([0.6, 1.6, 0], 17.5, 0.1, 0.1), orb([0.8, 1.6, 0], 16.5, -0.05, 0.08), smooth(prog(t, L(3), tSo3 - L(3)))); end(out); badge('SNOW DRIFTS', 540, 320, 104, L(3, 'piles') - 0.1, t, {color: '#ff8a8a'}); });
  hum.push({name: 'wind', a: L(3), b: L(4), gain: 0.35});
  shot('open', tSo3 - 0.05, (t) => { const c = U(out, 0, 0, 2); c.pose(2.3); at(grnA, out); grnA.position.set(-5.6 + 0.4 * Math.sin(t * 6), 1.15, 1.2); grnA.rotation.z = -PI / 2; grnA.visible = t > L(3, 'gap') - 0.2;
    mv(orb([0, 1.9, 0], 16.5, 0.15, 0.03), orb([0, 1.9, 0], 15.5, 0.0, 0.02), smooth(prog(t, tSo3, tAnd3 - tSo3))); end(out); badge('A GAP UNDERNEATH', 540, 320, 88, L(3, 'gap') - 0.15, t, {color: '#9BE564'}); });
  fx(L(3, 'gap'), 'pop', 0.6);
  shot('sweep', tAnd3 - 0.05, (t) => { const c = U(out, 0, 0, 2); c.pose(2.3); windy(out, t * 1.3, 0.25, 2.0, -9, 9, -1.2, 1.2); lumps.forEach((m, i) => { at(m, out); const ph = (t * 0.8 + i / 8) % 1; m.position.set(lerp(-8, 8, ph), 0.3 + 0.5 * Math.abs(Math.sin(ph * 9 + i)), (rnd(i) - 0.5) * 1.6); m.scale.setScalar(0.6); });
    const p = P(out, pg, 4.6, 2.6, -1.0); p.wings(0.5);
    mv(orb([0, 1.3, 0], 12, 0.55, 0.0), orb([0, 1.4, 0], 11, 0.35, 0.0), smooth(prog(t, tAnd3, L(4) - tAnd3))); end(out); badge('RIGHT UNDER THE FLOOR', 540, 320, 76, L(3, 'under') - 0.2, t); O.mark(true, 540, 440, 54, pop(t, L(3, 'floor'))); });
  fx(tAnd3, 'whoosh', 0.5); fx(L(3, 'floor'), 'ding', 0.5);

  /* ---------- 4 cold: insulated panels ---------- */
  const tSo4 = L(4, 'so'), tThick = L(4, 'thick');
  shot('cold', L(4) - 0.05, (t) => { const c = U(out, 0, 0, 2); c.pose(2.3); c.body.position.x = 0.05 * Math.sin(t * 40); const p = P(out, pg, 3.9, 2.0, -0.7); p.b.position.x = 0.05 * Math.sin(t * 44); p.wings(0.05); snowfall(out, t, 0);
    mv(orb([0, 2.6, 0], 16.5, -0.3, 0.06), orb([0, 2.6, 0], 15.5, -0.15, 0.05), smooth(prog(t, L(4), tSo4 - L(4)))); end(out); badge('−69°F', 540, 330, 170, L(4, 'sixty-nine') - 0.15, t, {color: '#9fe3ff'}); O.c.fillStyle = `rgba(150,200,255,${0.16 * prog(t, L(4), 1)})`; O.c.fillRect(0, 0, 1080, 1920); });
  fx(L(4), 'shiver', 0.7); fx(L(4, 'sixty-nine'), 'thump', 0.6);
  shot('wrap', tSo4 - 0.05, (t) => { const c = U(out, 0, 0, 2); c.pose(2.3); const a = L(4, 'wrap') - 0.2, d = drop(t, a, 0.35); c.shell.visible = t > a - 0.02; c.shell.position.y = d * 8; c.cabin.visible = t < a + 0.35; const p = P(out, pg, 3.9, 2.0, -0.7); p.wings(0.15 + 0.8 * pop(t, a + 0.35)); p.head.rotation.x = -0.3;
    mv(orb([0, 2.8, 0], 17, 0.45, 0.08), orb([0, 2.8, 0], 15.8, 0.25, 0.06), smooth(prog(t, tSo4, tThick - tSo4))); end(out); c.shell.position.y = 0; badge('WRAP IT', 540, 320, 110, a + 0.3, t, {color: '#9BE564'}); });
  fx(L(4, 'wrap') - 0.2, 'whoosh', 0.5); fx(L(4, 'wrap') + 0.15, 'thump', 0.8);
  shot('panels', tThick - 0.05, (t) => { mood('violet'); at(wl, lab); bluA.forEach((a, i) => { at(a, lab); const ph = (t * 1.2 + i * 0.33) % 1; a.position.set(-3.6 + 1.9 * Math.min(ph * 1.6, 1) - (ph > 0.62 ? (ph - 0.62) * 3 : 0), 0.9 + i * 0.95, 1.2); a.rotation.z = ph > 0.62 ? PI / 2 : -PI / 2; });
    mv(orb([-1.2, 1.8, 0], 12, 0.5, 0.12), orb([-1.2, 1.8, 0], 11, 0.3, 0.1), smooth(prog(t, tThick, L(5) - tThick))); end(lab); label('INSULATED PANEL', L(4, 'insulated') - 0.1, t, 320, wl.userData.foam, [0, 0.6, 1.5], 68); O.text('COLD', 250, 600, 64, {color: '#9fe3ff', alpha: prog(t, tThick, 0.3)}); O.text('WARM', 850, 600, 64, {color: '#ffb36b', alpha: prog(t, tThick, 0.3)}); });
  fx(L(4, 'insulated'), 'ding', 0.6);

  /* ---------- 5 water: the melt tank ---------- */
  const tSo5 = L(5, 'so'), tTh5a = L(5, "that's"), tTh5b = L(5, "that's", 2);
  shot('nopipe', L(5) - 0.05, (t) => { U(out, 0, 0, 4).pose(2.3); const p = P(out, pg, 3.9, 2.0, -0.4); p.head.rotation.y = 0.6 * Math.sin(t * 3);
    mv(orb([0, 3, 0], 30, 0.3, 0.12), orb([0, 3.5, 0], 42, 0.15, 0.16), smooth(prog(t, L(5), tSo5 - L(5)))); end(out); badge('NO WATER PIPE', 540, 320, 96, L(5, 'no') - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 540, 445, 56, pop(t, L(5, 'pipe'))); });
  fx(L(5, 'pipe'), 'buzz', 0.5);
  shot('shovel', tSo5 - 0.05, (t) => { U(out, 0, -4.6, 4).pose(2.3); at(tk, out).position.set(1.6, 0, 1.6); tk.userData.set(0.25, t); const a = L(5, 'scoop') - 0.2, k = ease(t, a, 0.8), tip = ease(t, a + 0.8, 0.35); at(tr, out); tr.root.position.set(-4.4 + 2.9 * k, 0, 1.6); tr.bucket.position.y = 0.5 + 1.75 * k; tr.bucket.rotation.z = -1.0 * tip;
    lumps.forEach((m, i) => { at(m, out); const f = clamp((t - a - 0.95 - i * 0.05) / 0.4); m.scale.setScalar(1); m.position.set(lerp(tr.root.position.x + 1.9, 1.6 + (rnd(i) - 0.5) * 1.0, f), lerp(tr.bucket.position.y + 0.55 + (i % 3) * 0.14, 0.5, f * f), 1.6 + (rnd(i + 3) - 0.5) * 1.0); m.visible = f < 1; });
    mv(orb([-0.9, 1.6, 1.6], 15, 0.35, 0.14), orb([-0.5, 1.5, 1.6], 14, 0.15, 0.12), smooth(prog(t, tSo5, tTh5a - tSo5))); end(out); badge('SNOW IN', 540, 320, 110, L(5, 'snow') - 0.1, t); });
  fx(tSo5, 'motor', 0.5); fx(L(5, 'scoop') + 0.75, 'gravel', 0.6); fx(L(5, 'scoop') + 1.2, 'plop', 0.6);
  shot('melt', tTh5a - 0.05, (t) => { at(tk, out).position.set(0, 0, 0); const k = prog(t, tTh5a, tTh5b - tTh5a); tk.userData.set(0.25 + 0.6 * k, t); lumps.forEach((m, i) => { at(m, out); const s = 1 - clamp(k * 1.5 - i * 0.08); m.visible = s > 0.05; m.scale.setScalar(s); m.position.set((rnd(i) - 0.5) * 1.3, 0.42 + 0.9 * k + 0.05 * Math.sin(t * 4 + i), (rnd(i + 3) - 0.5) * 1.1); });
    mv(orb([0, 1.1, 0], 12, 0.45, 0.2), orb([0, 1.1, 0], 10.8, 0.25, 0.16), smooth(k)); end(out); label('MELT TANK', L(5, 'melt') - 0.1, t, 330, tk, [0, 1.5, 1.0], 80); });
  fx(tTh5a, 'hiss', 0.5); fx(L(5, 'melt'), 'ding', 0.6); fx(tTh5a + 0.3, 'trickle', 0.5);
  shot('shower', tTh5b - 0.05, (t) => { at(showerH, out).position.set(0, 0, -0.9); const p = P(out, pg, 0, 0, 0.15); p.wings(0.9 + 0.5 * Math.sin(t * 9)); p.b.rotation.z = 0.12 * Math.sin(t * 6); p.head.rotation.x = -0.25;
    drops.forEach((d, i) => { at(d, out); const ph = (t * 1.6 + i / 10) % 1; d.position.set((rnd(i) - 0.5) * 0.5, 2.35 - 2.0 * ph, -0.12 + (rnd(i + 2) - 0.5) * 0.5); });
    mv(orb([0, 1.3, 0], 8, -0.4, 0.1), orb([0, 1.3, 0], 7.2, -0.2, 0.08), smooth(prog(t, tTh5b, L(6) - tTh5b))); end(out); badge('YOUR SHOWER', 540, 320, 104, L(5, 'shower') - 0.15, t, {color: '#9fe3ff'}); });
  fx(tTh5b, 'trickle', 0.7); fx(L(5, 'shower'), 'ding', 0.5);

  /* ---------- 6 fire: separate modules ---------- */
  const tAnd6 = L(6, 'and'), tSo6 = L(6, 'so'), tSo6b = L(6, 'so', 2);
  const burn = (s, t, x, y, k) => { at(fr, s).position.set(x, y, 0); fr.userData.set(t, k); };
  shot('fire', L(6) - 0.05, (t) => { const xs = STN(out, 4, 2.3, 0, false); const k = prog(t, L(6, 'dry') - 0.3, 1.2); burn(out, t, xs[1], 4.9, 0.6 + 1.0 * k); windy(out, t, 3, 6, -12, 10);
    mv(orb([-2.3, 3.4, 0], 22, 0.5, 0.1), orb([-2.3, 3.4, 0], 20.5, 0.3, 0.08), smooth(prog(t, L(6), tAnd6 - L(6)))); end(out); badge('DRY AIR', 540, 300, 100, L(6, 'dry') - 0.1, t, {color: '#ff8a8a'}); badge('+ STRONG WIND', 540, 410, 84, L(6, 'wind') - 0.1, t, {color: '#ff8a8a'}); });
  hum.push({name: 'fire', a: L(6), b: tSo6, gain: 0.4}); fx(L(6, 'dry') - 0.3, 'whoosh', 0.5);
  shot('notruck', tAnd6 - 0.05, (t) => { const xs = STN(out, 4, 2.3, 0, false); const k = prog(t, tAnd6, tSo6 - tAnd6); burn(out, t, xs[1] + 2.0 * k, 4.9, 1.7 + 0.5 * k); const p = P(out, pg, -1.5, 4.4, 0.2); p.wings(1.5 + 0.3 * Math.sin(t * 20)); p.b.position.x = 0.6 * Math.sin(t * 9); p.b.position.y = 0.12 * Math.abs(Math.sin(t * 18));
    mv(orb([-2.0, 3.2, 1], 21, -0.1, 0.06), orb([-1.6, 3.2, 1], 20, 0.05, 0.05), smooth(k), 0.03, t); end(out); badge('NO FIRE TRUCK', 540, 320, 100, L(6, 'no') - 0.1, t, {color: '#ff8a8a'}); O.mark(false, 540, 445, 58, pop(t, L(6, 'truck'))); });
  fx(L(6, 'truck'), 'buzz', 0.5); fx(tAnd6, 'horn', 0.3);
  shot('split', tSo6 - 0.05, (t) => { const k = ease(t, L(6, 'split') - 0.15, 0.9); STN(out, 4, 2.3, k, false);
    mv(orb([0, 3.0, 0], 30, 0.75, 0.16), orb([0, 3.0, 0], 28, 0.55, 0.13), smooth(prog(t, tSo6, tSo6b - tSo6))); end(out); badge('SEPARATE MODULES', 540, 320, 84, L(6, 'separate') - 0.1, t, {color: '#9BE564'}); });
  fx(L(6, 'split') - 0.1, 'slide', 0.7); fx(L(6, 'split') + 0.7, 'click', 0.7); fx(L(6, 'separate'), 'ding', 0.5);
  shot('onefire', tSo6b - 0.05, (t) => { const xs = STN(out, 4, 2.3, 1, false); burn(out, t, xs[2], 4.9, 1.7); windy(out, t, 3, 6, -6, 12);
    mv(orb([-1.5, 3.0, 0], 27, -0.55, 0.12), orb([-1.5, 3.0, 0], 25.5, -0.4, 0.1), smooth(prog(t, tSo6b, L(7) - tSo6b))); end(out); badge('HARDER FOR ONE FIRE', 540, 300, 76, L(6, 'one') - 0.1, t); badge('TO TAKE THEM ALL', 540, 395, 76, L(6, 'take') - 0.1, t); O.mark(true, 540, 520, 54, pop(t, L(6, 'all'))); });
  hum.push({name: 'fire', a: tSo6b, b: L(7), gain: 0.3});

  /* ---------- 7 the dark: the red module ---------- */
  const tSo7 = L(7, 'so'), tThe7 = L(7, 'the', 2);
  shot('dark', L(7) - 0.05, (t) => { const xs = STN(night, 4, 2.3, 1, false);
    mv(orb([-2, 4, 0], 30, 0.5, 0.06), orb([-2, 4.6, 0], 28.5, 0.35, 0.05), smooth(prog(t, L(7), tSo7 - L(7)))); end(night); badge('105 DAYS', 540, 300, 130, L(7, 'hundred') - 0.15, t, {color: '#9fe3ff'}); badge('NO SUNRISE', 540, 425, 88, L(7, 'days') - 0.1, t); });
  fx(L(7), 'cricket', 0.25); fx(L(7, 'hundred'), 'thump', 0.6);
  shot('red', tSo7 - 0.05, (t) => { const a = L(7, 'place') - 0.25, k = pop(t, a), e = ease(t, a - 0.5, 0.4), xs = STN(night, 4, 2.3, 1); u[3].root.position.x = lerp(xs[2], xs[3], e); u[2].root.visible = k > 0.02; u[2].root.scale.setScalar(Math.max(0.01, 1.18 * k)); links[1].visible = links[2].visible = t > a + 0.3;
    mv(orb([1.5, 3.2, 0], 26, -0.35, 0.08), orb([2.5, 3.2, 0], 22, -0.2, 0.06), smooth(prog(t, tSo7, tThe7 - tSo7))); end(night); badge('A PLACE TO GATHER', 540, 300, 84, a + 0.1, t); badge('BRIGHT RED', 540, 405, 110, L(7, 'bright') - 0.1, t, {color: '#ff6b5e'}); });
  fx(L(7, 'place') - 0.25, 'pop', 0.7); fx(L(7, 'bright'), 'ding', 0.5);
  shot('living', tThe7 - 0.05, (t) => { STN(night, 4, 2.3, 1); P(night, pg, 2.2, 4.2, PI + 0.2).head.rotation.x = -0.4; const q = P(night, pg2, 4.4, 4.6, PI - 0.2); q.head.rotation.x = -0.4; q.wings(0.15 + 0.5 * Math.abs(Math.sin(t * 5)));
    mv(orb([3.3, 2.6, 0], 21, 0.25, 0.02), orb([3.3, 2.8, 0], 19.5, 0.1, 0.02), smooth(prog(t, tThe7, L(8) - tThe7))); end(night); label('THE LIVING ROOM', L(7, 'living') - 0.1, t, 330, u[2].hull, [0, 0.4, 1.7], 70); });
  fx(L(7, 'living'), 'ding', 0.6);

  /* ---------- 8 "Perfect. ... Almost." ---------- */
  const w8 = ['perfect', 'legs', 'panels', 'melt', 'modules', 'finished', 'almost'].map((w) => L(8, w));
  shot('perfect', w8[0] - 0.05, (t) => { STN(out, 4, 2.3, 1); P(out, pg, 0, 5, 0.3).wings(1.0 + 0.3 * Math.sin(t * 10));
    mv(orb([0, 3, 0], 32, 0.95, 0.14), orb([0, 3, 0], 30, 0.75, 0.12), smooth(prog(t, w8[0], w8[1] - w8[0]))); end(out); badge('PERFECT.', 540, 320, 130, w8[0], t, {color: '#9BE564'}); });
  fx(w8[0], 'ding', 0.7);
  const quick = (name, i, s, cam) => { shot(name, w8[i] - 0.05, (t) => { const xs = STN(out, 4, 2.3, 1); at(tk, out).position.set(xs[1], 0, 5.5); tk.userData.set(0.8, t); const [c, d, az, el] = cam(xs);
      mv(orb(c, d, az, el), orb(c, d * 0.93, az - 0.15, el), smooth(prog(t, w8[i], w8[i + 1] - w8[i]))); end(out); badge(s, 540, 320, 100, w8[i] - 0.05, t); O.mark(true, 540, 445, 56, pop(t, w8[i] + 0.1)); }); fx(w8[i], 'click', 0.7); };
  quick('c1', 1, 'LEGS', (xs) => [[xs[1] + 0.8, 1.6, 1.05], 11, 0.7, 0.02]); quick('c2', 2, 'PANELS', (xs) => [[xs[1], 3.4, 0], 14, 0.45, 0.08]); quick('c3', 3, 'MELT TANK', (xs) => [[xs[1], 1.0, 5.5], 11, 0.25, 0.22]); quick('c4', 4, 'MODULES', () => [[0, 3, 0], 30, -0.7, 0.12]);
  shot('finished', w8[5] - 0.05, (t) => { STN(out, 4, 2.3, 1); const p = P(out, pg, 0, 5, 0.2); p.wings(1.6); p.b.position.y = 0.3 * Math.abs(Math.sin(t * 9));
    mv(orb([0, 3, 0], 31, 0.4, 0.1), orb([0, 3, 0], 30, 0.3, 0.09), smooth(prog(t, w8[5], w8[6] - w8[5]))); end(out); badge('FINISHED!', 540, 320, 130, w8[5], t, {color: '#FFD23F', rot: -0.03}); });
  fx(w8[5], 'ding', 0.8);
  shot('almost', w8[6] - 0.05, (t) => { STN(out, 4, 2.3, 1); const p = P(out, pg, 0, 5, 0.2); p.head.rotation.x = 0.5; p.wings(0.1); const k = smooth(prog(t, w8[6], L(9) - w8[6]));
    mv(orb([0, 3, 0], 30, 0.3, 0.09), orb([0, 0.6, 4], 9, 0.1, 0.3), k, 0.03, t); end(out); badge('ALMOST…', 540, 320, 120, w8[6], t, {color: '#ff8a8a'}); });
  fx(w8[6], 'creak', 0.8);

  /* ---------- 9-10 what is it standing on ---------- */
  const SH = (slide, crack, mx = -1.5, onB = false, ms = 1.5) => { mood('deep'); at(sh, lab); sh.userData.set(slide, crack); at(mn, onB ? sh.userData.B : sh.userData.A); mn.position.set(mx, 0.6, 0); mn.scale.setScalar(ms); return sh.userData; };
  const tAn = L(10, 'an'), tAnd10 = L(10, 'and'), tAbout = L(10, 'about'), tAnd10b = L(10, 'and', 2);
  shot('how', L(9) - 0.05, (t) => { SH(0, 0); const k = smooth(prog(t, L(9), L(10) - L(9)));
    mv(orb([-1.5, 1.2, 0], 12, 0.15, 0.25), orb([-1.5, -0.6, 0], 17, 0.0, 0.03), k); end(lab); badge('STANDING ON…?', 540, 320, 96, L(9, 'standing') - 0.1, t, {color: '#FFD23F'}); });
  fx(L(9), 'bendup', 0.5);
  shot('floating', L(10) - 0.05, (t) => { const s = SH(0, 0); s.A.position.y = 0.06 * Math.sin(t * 2.2); s.B.position.y = 0.06 * Math.sin(t * 2.2);
    mv(orb([-0.5, -0.8, 0], 17, 0.0, 0.03), orb([0.5, -0.8, 0], 16, 0.1, 0.03), smooth(prog(t, L(10), tAn - L(10)))); end(lab); badge('FLOATING ICE', 540, 320, 110, L(10) + 0.05, t, {color: '#9fe3ff'}); O.text('SEA', 540, 1230, 70, {color: '#cfeaff', alpha: prog(t, L(10) + 0.3, 0.3)}); });
  fx(L(10), 'slosh', 0.6);
  shot('shelfwide', tAn - 0.05, (t) => { SH(0, 0);
    mv(orb([-5, 0, 0], 32, 0.0, 0.05), orb([-5, 0, 0], 34, 0.0, 0.05), smooth(prog(t, tAn, tAnd10 - tAn))); end(lab); label('ICE SHELF', L(10, 'ice', 2) - 0.1, t, 330, sh.userData.A, [-4, 0.6, 2.5], 84); O.text('LAND', 180, 760, 60, {alpha: prog(t, tAn, 0.3)}); O.text('SEA', 930, 1000, 60, {color: '#cfeaff', alpha: prog(t, tAn, 0.3)}); });
  fx(L(10, 'ice', 2), 'ding', 0.5);
  const slideAt = (t) => 2.2 * prog(t, tAnd10, tAnd10b - tAnd10);
  shot('slides', tAnd10 - 0.05, (t) => { SH(slideAt(t), 0); at(seaA, lab); seaA.position.set(-2 + slideAt(t), 2.6, 2.6); seaA.rotation.z = -PI / 2;
    mv(orb([-5, 0, 0], 34, 0.0, 0.05), orb([-4, 0, 0], 33, 0.0, 0.05), smooth(prog(t, tAnd10, tAbout - tAnd10))); end(lab); badge('SLIDING TO THE SEA', 540, 320, 84, L(10, 'slides') - 0.1, t, {color: '#ff8a8a'}); });
  fx(tAnd10, 'strain', 0.5);
  shot('quarter', tAbout - 0.05, (t) => { SH(slideAt(t), 0); at(seaA, lab); seaA.position.set(-2 + slideAt(t), 2.6, 2.6); seaA.rotation.z = -PI / 2;
    mv(orb([-4, 0, 0], 33, 0.0, 0.05), orb([-2, 0.2, 0], 28, 0.05, 0.05), smooth(prog(t, tAbout, tAnd10b - tAbout))); end(lab); badge('¼ MILE', 540, 300, 140, L(10, 'quarter') - 0.1, t, {color: '#FFD23F'}); badge('EVERY YEAR', 540, 425, 88, L(10, 'every') - 0.1, t); });
  fx(L(10, 'quarter'), 'thump', 0.6);
  shot('cracks', tAnd10b - 0.05, (t) => { const a = L(10, 'crack') - 0.2, k = ease(t, a, 0.5); SH(2.2, 0.16 * k, 1.6, false, 1);
    mv(orb([4.6, 0.4, 0], 15, 0.1, 0.1), orb([4.9, 0.4, 0], 13.5, 0.2, 0.1), smooth(prog(t, tAnd10b, L(11) - tAnd10b)), t > a && t < a + 0.5 ? 0.1 : 0, t); end(lab); badge('CRACK!', 540, 320, 140, a + 0.05, t, {color: '#ff8a8a', rot: -0.04}); });
  fx(L(10, 'crack') - 0.2, 'crack', 0.8); fx(L(10, 'crack') - 0.2, 'icecrack', 0.9); fx(L(10, 'crack') - 0.1, 'thunder', 0.5);

  /* ---------- 11 tie it down? ---------- */
  const tTo = L(11, 'to'), tThe11 = L(11, 'the', 2);
  const tied = (s, c, k) => { const lift = c.lift, R = [[-3.9, 2.4], [3.9, 2.4], [-3.9, -2.4], [3.9, -2.4]]; R.forEach(([x, z], i) => { const a = new THREE.Vector3(c.root.position.x + Math.sign(x) * 2.2, lift + 1.4, Math.sign(z) * 1.5), b = new THREE.Vector3(c.root.position.x + x, 0.2, z), r = at(ropes[i], s), q = pop(k, i * 0.12);
      r.visible = q > 0.02; r.position.copy(a).lerp(b, 0.5); r.scale.set(1, a.distanceTo(b) * clamp(q), 1); r.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), b.clone().sub(a).normalize()); const g = at(pegs[i], s); g.visible = q > 0.02; g.position.set(b.x, 0.25, b.z); }); };
  shot('tie', L(11) - 0.05, (t) => { const c = U(out, 0, 0, 4); c.pose(2.3); tied(out, c, t - (L(11, 'tie') - 0.2)); const p = P(out, pg, 4.6, 3.2, -0.9); p.wings(0.9, 0.2);
    mv(orb([0, 2.4, 0], 17.5, 0.5, 0.14), orb([0, 2.4, 0], 16.5, 0.3, 0.12), smooth(prog(t, L(11), tTo - L(11)))); end(out); badge('TIE IT DOWN?', 540, 320, 104, L(11, 'tie') - 0.1, t, {color: '#FFD23F'}); });
  for (let i = 0; i < 4; i++) fx(L(11, 'tie') - 0.2 + i * 0.12, 'twang', 0.5);
  shot('towhat', tTo - 0.05, (t) => { const c = U(out, 0, 0, 4); c.pose(2.3); tied(out, c, 9); const p = P(out, pg, 4.2, 3.4, -0.3); p.wings(1.3); p.head.rotation.z = 0.3 * Math.sin(t * 4); p.b.position.y = 0.08 * Math.abs(Math.sin(t * 6));
    mv(orb([4.2, 1.0, 3.4], 6.5, 0.2, 0.08), orb([4.2, 1.0, 3.4], 6.0, 0.05, 0.06), smooth(prog(t, tTo, tThe11 - tTo))); end(out); badge('TO WHAT?', 540, 330, 130, tTo, t, {color: '#FFD23F', rot: 0.03}); });
  fx(tTo, 'boing', 0.6);
  shot('leaving', tThe11 - 0.05, (t) => { const k = prog(t, tThe11, L(12) - tThe11), s = SH(2.2, 0.16 + 1.0 * smooth(k), 0.2, true, 1); for (let i = 0; i < 2; i++) { const r = at(ropes[i], s.B); r.position.set(0.2 + (i ? 2.1 : -2.1), 0.85, 0.3); r.scale.set(1, 0.9, 1); r.rotation.set(0, 0, i ? 0.9 : -0.9); r.quaternion.setFromEuler(r.rotation); }
    const p = at(pg, s.B); p.position.set(-1.9, 0.6, 1.2); p.scale.setScalar(0.5); p.rotation.y = -0.6; p.userData.wings(1.4 + 0.3 * Math.sin(t * 16));
    mv(orb([6, 0.2, 0], 22, 0.0, 0.08), orb([8, 0.2, 0], 22, 0.0, 0.08), smooth(k)); end(lab); badge('THE GROUND', 540, 300, 96, L(11, 'ground') - 0.1, t, {color: '#ff8a8a'}); badge('IS LEAVING', 540, 410, 110, L(11, 'leaving') - 0.1, t, {color: '#ff8a8a'}); });
  fx(tThe11, 'splash', 0.6); fx(L(11, 'leaving'), 'slide', 0.6);

  /* ---------- 12 the skis, the tow ---------- */
  const tIn = L(12, 'by'), tMod = L(12, 'module'), tFour = L(12, 'fourteen'), tIts = L(12, "it's");
  shot('ski', L(12) - 0.05, (t) => { const c = U(out, 0, 0, 8); c.pose(2.3); const a = L(12, 'bolt') - 0.25; c.legs.forEach((l, i) => { const k = ease(t, a + i * 0.08, 0.4); l.ski.position.x = -5 * (1 - k); l.ski.visible = t > a - 0.3; }); c.pose(2.3 + 0.4 * (1 - ease(t, a + 0.35, 0.3)));
    mv(orb([0.6, 1.2, 0.6], 13, 0.8, 0.14), orb([0.5, 1.2, 0.6], 12, 0.55, 0.12), smooth(prog(t, L(12), tIn - L(12)))); end(out); label('GIANT SKI', L(12, 'giant') - 0.1, t, 330, c.legs[1].ski, [0.4, 0.15, 0.3], 84); });
  fx(L(12, 'bolt') - 0.2, 'slide', 0.7); fx(L(12, 'bolt') + 0.4, 'click', 0.8); fx(L(12, 'giant'), 'ding', 0.6);
  const tow = (s, T, bq, c, x) => { at(T, s); T.root.position.set(x + 6.2, 0, c.root.position.z); c.root.position.x = x; const r = at(bq, s); r.position.set(x + 3.9, 0.75, c.root.position.z); r.rotation.set(0, 0, PI / 2); r.scale.set(1, 2.6, 1); };
  shot('towed', tIn - 0.05, (t) => { const c = U(out, 0, 0, 8); c.pose(2.3); const x = -6 + 3.2 * (t - tIn); tow(out, tr, bar, c, x); st.sunAt(out, x, 0, 0); lumps.forEach((m, i) => { at(m, out); const ph = (t * 2 + i / 8) % 1; m.position.set(x - 2.6 - ph * 2.5, 0.2 + 0.7 * Math.sin(ph * PI), (i % 2 ? 1.05 : -1.05) + (rnd(i) - 0.5) * 0.5); m.scale.setScalar(0.7 * (1 - ph)); });
    const p = P(out, pg, x - 0.3, 0, 0.6); p.b.position.y = c.lift + 2.85; p.wings(1.5); p.b.rotation.z = 0.1 * Math.sin(t * 8);
    mv(orb([x + 3.4, 2.4, 0], 22, 0.55, 0.1), orb([x + 3.4, 2.4, 0], 21, 0.35, 0.08), smooth(prog(t, tIn, tMod - tIn))); end(out); badge('2017', 540, 300, 140, tIn + 0.15, t, {color: '#FFD23F'}); badge('A REAL STATION', 540, 425, 84, L(12, 'real') - 0.1, t); });
  hum.push({name: 'tractor', a: tIn, b: tFour, gain: 0.35});
  shot('bymodule', tMod - 0.05, (t) => { const x = -4 + 2.6 * (t - tMod), c = U(out, 2, 0, 8, 2.6), c2 = U(out, 1, 0, 8, -3.4); c.pose(1.75); c2.pose(2.3); tow(out, tr, bar, c, x + 5); tow(out, tr2, bar2, c2, x - 8); tr.root.position.x += 0.6; st.sunAt(out, x, 0, 0);
    mv(orb([x + 1, 2.6, 0], 30, 0.95, 0.16), orb([x + 1, 2.6, 0], 28, 0.8, 0.14), smooth(prog(t, tMod, tFour - tMod))); end(out); badge('MODULE BY MODULE', 540, 320, 84, tMod + 0.05, t); });
  shot('miles', tFour - 0.05, (t) => { const k = smooth(prog(t, tFour + 0.2, tIts - tFour - 0.5)), s = SH(2.2, 0.3, lerp(1.9, -9.5, k)); at(flag, s.A).position.set(1.9, 0.6, 0.6);
    mv(orb([-4, 0.3, 0], 30, 0.0, 0.06), orb([-5, 0.3, 0], 30, 0.0, 0.06), k); end(lab); const a = st.px(flag, [0, 0.3, 0]), b = st.px(mn, [1.8, 0.5, 0]), c = O.c; c.save(); c.lineCap = 'round'; c.setLineDash([4, 36]); for (const [w, col] of [[26, '#1b1830'], [15, '#9BE564']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(a[0], a[1] - 60); c.lineTo(b[0], b[1] - 60); c.stroke(); } c.restore();
    badge('14 MILES', 540, 320, 130, L(12, 'fourteen') - 0.1, t, {color: '#9BE564'}); O.text('AWAY FROM THE CRACK', 540, 440, 60, {alpha: prog(t, L(12, 'across') - 0.1, 0.3)}); });
  fx(tFour, 'slide', 0.5); fx(L(12, 'fourteen'), 'ding', 0.6);
  shot('halley', tIts - 0.05, (t) => { STN(out, 8, 2.3, 1); const p = P(out, pg, 0, 5, 0.2); p.wings(1.0 + 0.4 * Math.sin(t * 9));
    mv(orb([0, 3, 0], 32, -0.9, 0.12), orb([0, 3, 0], 30, -0.7, 0.1), smooth(prog(t, tIts, L(13) - tIts))); end(out); badge('HALLEY VI', 540, 310, 140, L(12, 'halley') - 0.1, t, {color: '#FFD23F'}); O.text('UK RESEARCH STATION', 540, 440, 60, {alpha: prog(t, L(12, 'halley') + 0.2, 0.3)}); });
  fx(L(12, 'halley'), 'ding', 0.8);

  /* ---------- 13 the iceberg ---------- */
  const tA13 = L(13, 'a'), tThe13 = L(13, 'the', 2);
  const berg = (t, k) => { const s = SH(2.2, 0.3 + 2.4 * k, -9.5); at(flag, s.B).position.set(-1.6, 0.6, 0.6); s.B.rotation.z = -0.05 - 0.06 * Math.sin(t * 2) * k; return s; };
  shot('later', L(13) - 0.05, (t) => { const a = L(13, 'break') - 0.2, k = ease(t, a, 1.2) * 0.45; berg(t, k);
    mv(orb([3, 0.3, 0], 28, 0.0, 0.07), orb([5, 0.3, 0], 26, 0.05, 0.07), smooth(prog(t, L(13), tA13 - L(13))), t > a && t < a + 0.4 ? 0.1 : 0, t); end(lab); badge('YEARS LATER', 540, 320, 100, L(13, 'years') - 0.1, t); });
  fx(L(13, 'break') - 0.2, 'crack', 0.8); fx(L(13, 'break') - 0.2, 'icecrack', 0.9); fx(L(13, 'break') + 0.1, 'splash', 0.8);
  shot('berg', tA13 - 0.05, (t) => { const k = 0.45 + 0.4 * prog(t, tA13, tThe13 - tA13), s = berg(t, k); const p = at(pg, s.B); p.position.set(0.6, 0.6, 1.0); p.scale.setScalar(0.55); p.rotation.y = 0.5; p.userData.wings(1.3 + 0.3 * Math.sin(t * 10));
    const x = s.B.position.x; mv(orb([x, 0.4, 0], 13, 0.15, 0.1), orb([x, 0.4, 0], 12, 0.05, 0.1), 0.5); end(lab); badge('A GIANT ICEBERG', 540, 320, 96, L(13, 'giant') - 0.1, t, {color: '#9fe3ff'}); });
  fx(tA13, 'slosh', 0.7);
  shot('safe', tThe13 - 0.05, (t) => { berg(t, 0.9);
    mv(orb([-6, 0.3, 0], 26, 0.0, 0.07), orb([-8, 0.5, 0], 20, 0.05, 0.08), smooth(prog(t, tThe13, L(14) - tThe13))); end(lab); badge('NOT ON IT', 540, 320, 130, L(13, "wasn't") - 0.1, t, {color: '#9BE564'}); O.mark(true, 540, 460, 62, pop(t, L(13, "wasn't") + 0.2)); });
  fx(L(13, "wasn't"), 'ding', 0.8);

  /* ---------- 14 recap + loop ---------- */
  const tR = ['so', 'jack', 'melt', 'split', 'and', 'because'].map((w) => L(14, w)), tJust = L(14, 'just');
  shot('r1', tR[0] - 0.05, (t) => { const c = U(out, 0, 0, 1), k = ease(t, tR[0], 0.5); c.pose(0.02 + 1.68 * k);
    mv(orb([0, 2.2, 0], 16, 0.4, 0.08), orb([0, 2.3, 0], 15, 0.25, 0.06), smooth(prog(t, tR[0], tR[1] - tR[0]))); end(out); badge('LIFT IT UP', 540, 320, 110, tR[0], t, {color: '#9BE564'}); });
  fx(tR[0], 'click', 0.7);
  shot('r2', tR[1] - 0.05, (t) => { const c = U(out, 0, 0, 2); SN(1.55); const k = ease(t, tR[1], 0.6); c.pose(1.7 + 1.55 * k, [0, 0, 0, 0].map(() => 1.55 * clamp(k * 2)));
    mv(orb([0.6, 2.6, 0.5], 11.5, 0.7, 0.03), orb([0.6, 2.7, 0.5], 10.5, 0.5, 0.02), smooth(prog(t, tR[1], tR[2] - tR[1]))); end(out); badge('JACK THE LEGS', 540, 320, 100, tR[1], t, {color: '#FFD23F'}); });
  fx(tR[1], 'click', 0.7);
  shot('r3', tR[2] - 0.05, (t) => { at(tk, out).position.set(0, 0, 0); tk.userData.set(0.5 + 0.4 * prog(t, tR[2], tR[3] - tR[2]), t); lumps.forEach((m, i) => { at(m, out); const f = ((t - tR[2]) * 1.6 + i / 8) % 1; m.scale.setScalar(0.8); m.position.set((rnd(i) - 0.5) * 1.2, 3.2 - 2.4 * f, (rnd(i + 3) - 0.5) * 1.0); });
    mv(orb([0, 1.2, 0], 8.6, -0.35, 0.16), orb([0, 1.2, 0], 7.8, -0.2, 0.13), smooth(prog(t, tR[2], tR[3] - tR[2]))); end(out); badge('MELT THE SNOW', 540, 320, 100, tR[2], t, {color: '#9fe3ff'}); });
  fx(tR[2], 'click', 0.7); fx(tR[2] + 0.1, 'trickle', 0.5);
  shot('r4', tR[3] - 0.05, (t) => { STN(out, 8, 2.3, ease(t, tR[3], 0.6));
    mv(orb([0, 3, 0], 31, 0.8, 0.14), orb([0, 3, 0], 29.5, 0.65, 0.12), smooth(prog(t, tR[3], tR[4] - tR[3]))); end(out); badge('SPLIT THE MODULES', 540, 320, 84, tR[3], t, {color: '#9BE564'}); });
  fx(tR[3], 'click', 0.7);
  shot('r5', tR[4] - 0.05, (t) => { const c = U(out, 0, 0, 8); c.pose(2.3); const x = 2.2 * (t - tR[4]); c.root.position.x = x; st.sunAt(out, x, 0, 0);
    mv(orb([x + 0.6, 1.3, 0.6], 14, 0.75, 0.14), orb([x + 0.6, 1.3, 0.6], 13, 0.55, 0.12), smooth(prog(t, tR[4], tR[5] - tR[4]))); end(out); badge("DON'T FORGET", 540, 300, 88, L(14, "don't") - 0.1, t); badge('THE SKIS', 540, 415, 130, L(14, 'skis') - 0.15, t, {color: '#FFD23F'}); });
  fx(L(14, 'skis'), 'ding', 0.8); fx(tR[4], 'slide', 0.5);
  shot('loop', tR[5] - 0.05, (t) => { U(out, 0, 0, 0); snowfall(out, t * 2, 0); SN(0.9 * prog(t, tR[5], duration - tR[5])); const p = P(out, pg, 3.4, 1.8, -0.7); p.b.position.y = 0.9 * prog(t, tR[5], duration - tR[5]); p.wings(0.1); p.head.rotation.x = 0.35;
    mv(orb([0, 1.8, 0], 18, 0.7, 0.16), orb([0, 1.8, 0], 17, 0.5, 0.14), smooth(prog(t, tR[5], duration - tR[5]))); end(out); badge('...when you just', 540, 330, 76, tJust - 0.1, t); });
  fx(tJust, 'plop', 0.5);

  return F.done();
};
