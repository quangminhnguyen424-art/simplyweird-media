// A day in the life of a raindrop. Times come from the narration (timing.json), so drawings land on the spoken word.
let WORDS = [], SC = [], DUR = 0, ENV = [];
const norm = w => w.toLowerCase().replace(/[^a-z0-9]/g, '');
function w(word, scene, nth = 0) { const a = SC[scene], b = SC[scene + 1] ?? WORDS.length; for (let i = a; i < b; i++) if (norm(WORDS[i][0]) === word && nth-- === 0) return WORDS[i][1]; throw 'no word ' + word + ' in scene ' + scene; }
const start = i => i === 0 ? -5 : WORDS[SC[i]][1] - .22, loud = () => ENV[Math.floor(T * 30)] || 0;

// Drip: round drop, sleepy eyes, stick limbs. pose: la/ra/ll/rl = [dx,dy] of hand/foot from the joint
function drip(x, y, r, o = {}) {
  const c = o.c || BLUE, body = o.bun ? bun(x, y, r) : ell(x, y, r * (o.sx || 1), r * (o.sy || 1)), dash = o.ghost ? [16, 20] : null, lw = clamp(r * .075, 5, 11), P = { la: [-.75, .5], ra: [.75, .5], ll: [-.12, .75], rl: [.12, .75], ...o };
  const limb = (jx, jy, d, foot) => { const ex = jx + d[0] * r, ey = jy + d[1] * r; stroke(curve([[jx, jy], [(jx + ex) / 2 + d[1] * r * .12, (jy + ey) / 2 + .08 * r], [ex, ey]]), { w: lw, dash }); if (foot) line(ex, ey, ex + foot * r * .22, ey, { w: lw, dash }); };
  const low = o.bun ? .5 : .95;
  if (!o.nolegs) { limb(x - .32 * r, y + low * r, P.ll, -1); limb(x + .32 * r, y + low * r, P.rl, 1); }
  limb(x - .95 * r * (o.sx || 1), y + .1 * r, P.la); limb(x + .95 * r * (o.sx || 1), y + .1 * r, P.ra);
  if (!o.ghost) { paperFill(body); hatch(body, { c, g: clamp(r * .17, 12, 24) }); }
  stroke(body, { c, w: lw * 1.15, dash });
  face(x + (o.look || 0) * r * .12, y - (o.bun ? .08 : .08) * r, r, o);
}
function face(x, y, r, o = {}) {
  const e = r * .3, s = r * .17, blink = (T + 1.3) % 3.7 < .12, lw = clamp(r * .06, 4, 9);
  for (const k of [-1, 1]) {
    const cx = x + k * e, cy = y - r * .08; if (mode === 'draw' && budget > 0) { ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(cx, cy, s, 0, 7); ctx.fill(); }
    oval(cx, cy, s, s, { w: lw, j: 1.2 }); const lid = o.wide ? -s : blink ? s * .7 : -s * .15;
    if (!o.wide) line(cx - s * 1.1, cy + lid, cx + s * 1.1, cy + lid, { w: lw, j: 1 });
    if (!blink) stroke(ell(cx + (o.look || 0) * s * .45, cy + (o.down ? s * .5 : s * .38), s * .2, s * .2), { w: s * .42, j: .5 });
  }
  const m = y + r * .38, a = o.mute ? 0 : loud(); a > .16 ? stroke(ell(x, m, r * .13, r * .05 + r * .14 * a), { w: lw, j: 1 }) : stroke(curve([[x - r * .16, m + (o.sad ? r * .06 : 0)], [x, m - (o.smug ? -r * .07 : o.sad ? r * .03 : 0)], [x + r * .16, m + (o.sad ? r * .06 : o.smug ? -r * .05 : 0)]]), { w: lw, j: 1 });
}
const bun = (x, y, r) => curve([[x - r * 1.12, y + .3 * r], [x - r * 1.05, y - .15 * r], [x - .6 * r, y - .62 * r], [x, y - .75 * r], [x + .6 * r, y - .62 * r], [x + r * 1.05, y - .15 * r], [x + r * 1.12, y + .3 * r], [x + .75 * r, y + .52 * r], [x, y + .5 * r], [x - .75 * r, y + .52 * r]], true);
const tear = (x, y, r) => curve([[x, y - 1.75 * r], [x + .32 * r, y - .95 * r], [x + .92 * r, y + .02 * r], [x + .72 * r, y + .72 * r], [x, y + r], [x - .72 * r, y + .72 * r], [x - .92 * r, y + .02 * r], [x - .32 * r, y - .95 * r]], true);
const cloud = (x, y, s) => curve([[-2.3, .45], [-2.5, -.1], [-1.9, -.5], [-1.5, -1.05], [-.7, -1.05], [-.2, -1.45], [.7, -1.3], [1.1, -.8], [1.8, -.75], [2.3, -.25], [2.2, .4], [1.4, .62], [.4, .5], [-.7, .66], [-1.6, .55]].map(([a, b]) => [x + a * s, y + b * s]), true);
const chute = (x, y, s, o) => { stroke(curve([[x - s, y], [x - .8 * s, y - .7 * s], [x, y - s], [x + .8 * s, y - .7 * s], [x + s, y]]), o); stroke(curve([[x - s, y], [x - .67 * s, y - .16 * s], [x - .33 * s, y], [x, y - .16 * s], [x + .33 * s, y], [x + .67 * s, y - .16 * s], [x + s, y]]), o); for (const k of [-1, -.33, .33, 1]) line(x + k * s, y, x, y + s * 1.05, { ...o, w: 5 }); };
const clock = (t0, s, c = INK) => { draw(t0, .45, () => { const wd = text(s, 90, 330, 150, { c }); stroke(curve([[90, 362], [90 + wd * .5, 372], [90 + wd, 356]]), { c: RED, w: 11 }); }); };
const label = (t0, s, x, y, z = 74, o = {}) => draw(t0, o.d || .35, () => text(s, x, y, z, { al: 'c', ...o }));

const S = [
  () => { // hook: same picture as the ending
    draw(-5, 1, () => { text('a day in the life of', 540, 262, 88, { al: 'c' }); text('A RAINDROP', 540, 400, 150, { al: 'c', c: BLUE }); });
    const c = cloud(400, 760, 120); draw(-4, 1, () => { stroke(c, { w: 11 }); });
    const lean = ease(at(w('fall', 0), .4)); draw(-4, 1, () => drip(545, 590, 88, { look: lean * 1.2, down: lean > .3, la: [-.7, .45], ra: [.75, -.1 + .5 * (1 - lean)] }));
    draw(-3, 1, () => { stroke(curve([[60, 1392], [260, 1380], [540, 1396], [800, 1382], [1020, 1392]]), { w: 10 }); for (const [x, h] of [[150, 90], [250, 140], [345, 70]]) rect(x, 1382 - h, 74, h, { w: 7 }); stroke([[640, 1382], [640, 1310], [690, 1262], [740, 1310], [740, 1382]], { w: 7 }); });
    draw(w('fall', 0) - .1, .7, () => arrow(850, 735, 850, 1340, { c: RED, w: 13, bend: 26, h: 46 })); label(w('two', 0) - .1, '2 miles', 640, 1060, 120, { c: RED });
    const p = w('parachute', 0); draw(p - .3, .45, () => chute(545, 480, 0.1, { w: 1, a: 0 })); draw(p - .25, .5, () => chute(880, 575, 92, { c: INK, w: 8 })); draw(p + .35, .3, () => cross(880, 590, 95));
  },
  () => { const s = start(1); clock(s + .15, '6:00 am'); // vapor
    const fl = Math.sin(T * 1.6) * 16; draw(s + .5, .7, () => drip(540, 800 + fl, 165, { ghost: 1, c: '#6aa0dd', la: [-.75, -.15 + Math.sin(T * 3) * .08], ra: [.75, -.15 - Math.sin(T * 3) * .08] }));
    draw(w('water', 1) - .1, .6, () => { for (const k of [-1, 1]) for (let i = 0; i < 3; i++) stroke(curve(Array.from({ length: 6 }, (_, j) => [540 + k * (330 + i * 48) + Math.sin(j * 1.6 + T * 4 + i) * 16, 640 + j * 62 - (T * 30 + i * 20) % 40])), { c: BLUE, w: 7, a: .8 }); });
    draw(w('nobody', 1) - .2, .5, () => { ctx.translate(790, 545); ctx.rotate(.09); rect(-165, -75, 330, 160, { c: RED, w: 8 }); text('my name is:', 0, -15, 52, { al: 'c', c: RED }); line(-110, 55, 110, 55, { w: 6 }); });
    draw(w('body', 1) - .15, .5, () => { text('no body', 210, 1150, 84, { al: 'c' }); arrow(250, 1075, 375, 945, { w: 8 }); });
    draw(w('plans', 1) - .3, .6, () => { text('plans', 760, 1105, 72, { c: INK }); for (let i = 0; i < 3; i++) { rect(740, 1140 + i * 72, 44, 44, { w: 7 }); line(810, 1175 + i * 72, 960, 1175 + i * 72, { w: 6, a: .4 }); } }); },
  () => { const s = start(2); clock(s + .15, '7:00 am'); // dust
    const cold = ease(at(w('gets', 2), .7)); draw(s + .3, .5, () => { stroke(curve([[130, 1080], [130, 560], [160, 525], [190, 560], [190, 1080], [225, 1140], [160, 1215], [95, 1140], [130, 1080]]), { w: 9 }); stroke(ell(160, 1140, 26), { c: RED, w: 46 }); });
    if (T > s + .8) stroke([[160, 1130], [160, lerp(640, 1010, cold)]], { c: RED, w: 22 }); label(w('cold', 2) - .1, 'brr.', 325, 640, 92, { c: BLUE });
    const g = w('grab', 2), h = ease(at(g - .1, .5)), full = ease(at(w('thats', 2), .5)), sh = cold * (1 - h) * Math.sin(T * 60) * 5, y = 860;
    const sx = lerp(1150, 735, ease(at(w('gets', 2), 1.5))), sy = lerp(620, y + 10, ease(at(w('gets', 2), 1.5))) + Math.sin(T * 5) * 12 * (1 - h);
    draw(s + .35, .5, () => drip(540 + sh + h * 25, y, 150, { ghost: full < .5, c: full < .5 ? '#6aa0dd' : BLUE, look: 1, la: h ? [.6 + .3 * h, .5] : [-.75, .5], ra: h ? [.45, -.25] : [.75, .5] }));
    draw(w('gets', 2), .4, () => { for (let i = 0; i < 3; i++) stroke(curve(Array.from({ length: 9 }, (_, k) => [sx + Math.cos(k * 2.1 + i) * (52 - i * 13), sy + Math.sin(k * 2.7 + i * 2) * (46 - i * 12)])), { w: 12, c: '#6b5a48' }); });
    draw(w('speck', 2) - .1, .5, () => { text('dust', 850, 640, 100, { al: 'c', c: '#6b5a48' }); arrow(850, 670, 785, 780, { w: 8, bend: 20 }); });
    draw(w('nearly', 2), .6, () => text('dirt + cold air', 590, 1235, 92, { al: 'c' })); draw(w('raindrop', 2), .4, () => text('= me', 590, 1335, 104, { al: 'c', c: BLUE })); },
  () => { const s = start(3); clock(s + .15, '9:00 am'); // droplets merge
    const b1 = w('bump', 3), m1 = w('merge', 3), b2 = w('bump', 3, 1), m2 = w('merge', 3, 1), big = b1 - .55, zoom = ease(at(big, .45));
    if (zoom < 1) { ctx.save(); ctx.translate(540, 860); ctx.scale(1 - zoom * .999, 1 - zoom * .999); ctx.translate(-540, -860);
      draw(s + .4, .4, () => drip(540, 860, 62, {})); draw(w('tiny', 3) - .1, .4, () => { text('me (actual size: silly)', 540, 1030, 60, { al: 'c' }); });
      const mt = w('takes', 3); for (let i = 0; i < 70; i++) { const a = i * 2.4, R = 165 + Math.sqrt(i) * 43, x = 540 + Math.cos(a) * R * .98, y = 860 + Math.sin(a) * R * 1.15; if (y < 440 || y > 1360 || x < 60 || x > 1020 || (y > 960 && y < 1070 && x > 220 && x < 860)) continue; draw(mt + i * .018, .12, () => { oval(x, y + Math.sin(T * 3 + i) * 5, 24, 24, { c: BLUE, w: 6 }); }); }
      draw(w('million', 3) - .1, .35, () => { paperFill([[250, 590], [830, 590], [830, 745], [250, 745]]); text('x 1,000,000', 540, 705, 130, { al: 'c', c: RED }); }); ctx.restore(); }
    if (T > big + .2) { const hit = b => T >= b && T < b + .25 ? Math.sin((T - b) * 70) * 9 : 0, r0 = 105, r1 = lerp(r0, 150, back(at(m1, .3))), r = T > m2 ? lerp(150, 215, back(at(m2, .3))) : r1;
      const side = (b, m, dir, rr) => { if (T > m + .05 || T < b - .5) return; const d = lerp(620, r + rr - 14, ease(at(b - .4, .4))) * (1 - ease(at(m - .1, .15)) * .75); drip(540 + dir * d, 810, rr, { mute: 1, wide: T > b - .05, look: -dir, nolegs: rr < 90 }); };
      drip(540 + hit(b1) + hit(b2), 810, r, { look: T < m1 ? 1 : T < m2 ? -1 : 0, wide: (T > b1 && T < b1 + .3) || (T > b2 && T < b2 + .3) }); side(b1, m1, 1, 95); side(b2, m2, -1, 125);
      const pow = (b, x) => { if (T > b && T < b + .5) { for (let i = 0; i < 8; i++) { const a = i * .785 + .3; line(x + Math.cos(a) * 70, 610 + Math.sin(a) * 46, x + Math.cos(a) * 120, 610 + Math.sin(a) * 84, { c: ORANGE, w: 11 }); } text('bonk', x, 632, 76, { al: 'c', c: RED }); } }; pow(b1, 670); pow(b2, 400);
      label(m1, 'bigger', 250, 1350, 92, { c: BLUE }); draw(m2, .4, () => { arrow(420, 1322, 560, 1322, { w: 9 }); text('BIGGER', 780, 1360, 130, { al: 'c', c: BLUE }); }); } },
  () => { const s = start(4); clock(s + .1, '12:00 pm'); // jump
    const hv = ease(at(w('heavy', 4) - .1, .4)), j = w('jump', 4), jp = at(j - .05, .55), sag = hv * 60 * (1 - ease(at(j, .3)));
    const c = cloud(540, 1010, 175).map(([x, y]) => [x, y + sag * Math.exp(-(((x - 540) / 230) ** 2)) * (y < 1010 ? 1 : .8)]); const up = ease(at(j - .3, .25));
    const dy = jp > 0 ? -420 * jp + 1900 * jp * jp : up * 24, x = 540 + jp * 330;
    const guy = () => drip(x, 640 + sag + dy, 170 * (1 + .04 * Math.sin(T * 4)), { sx: 1.05, sy: jp > 0 ? 1.08 : .96, down: 1, look: jp > 0 ? 0 : up, wide: jp > 0, la: jp > 0 ? [-.6, -.7] : [-.75, .45], ra: jp > 0 ? [.6, -.7] : [.75, .45] });
    if (jp < .28) draw(s + .3, .6, guy); draw(s + .2, .5, () => { paperFill(c); stroke(c, { w: 12 }); }); if (jp >= .28) guy();
    draw(w('air', 4) - .1, .6, () => { for (const k of [-1, 0, 1]) { const q = Math.sin(T * 9 + k) * 8; arrow(540 + k * 190, 1310 + q, 540 + k * 190, 1180 + q + (k ? 0 : 20), { c: GREEN, w: 11 }); } text('air, trying its best', 540, 1385, 70, { al: 'c', c: GREEN }); });
    if (jp > 0) for (let i = 0; i < 4; i++) line(x - 90 + i * 60, 560 + dy - 60, x - 90 + i * 60, 560 + dy - 190, { w: 8, a: .6 }); },
  () => { const s = start(5), t = w('this', 5); draw(s + .1, .4, () => { text('quick note:', 90, 330, 140, { c: RED }); }); // shape
    const up = ease(at(w('small', 5) - .35, .4)); ctx.save(); ctx.translate(540, lerp(960, 610, up)); ctx.scale(lerp(1, .5, up), lerp(1, .5, up));
    draw(s + .35, .7, () => { const p = tear(0, 0, 215); paperFill(p); hatch(p, { c: BLUE, g: 26 }); stroke(p, { c: BLUE, w: 14 }); face(0, 20, 190, { sad: 1 }); }); draw(t - .1, .4, () => cross(0, -40, 300, { w: 30 })); ctx.restore();
    draw(t + .05, .3, () => { if (up < .2) text('nope.', 830, 640, 130, { al: 'c', c: RED }); });
    draw(w('small', 5) - .1, .5, () => { drip(265, 960, 95, { mute: 1 }); text('small: round', 280, 1235, 78, { al: 'c' }); });
    draw(w('big', 5) - .1, .6, () => { drip(745, 950, 152, { bun: 1 }); text('big: ...bun?', 765, 1235, 78, { al: 'c' }); });
    draw(w('hamburger', 5) - .1, .5, () => { const x = 540, y = 1340; stroke(curve([[x - 85, y - 12], [x - 70, y - 62], [x, y - 84], [x + 70, y - 62], [x + 85, y - 12], [x - 85, y - 12]]), { c: ORANGE, w: 9 }); stroke(curve([[x - 95, y + 4], [x - 50, y + 16], [x, y + 2], [x + 50, y + 16], [x + 95, y + 4]]), { c: GREEN, w: 11 }); line(x - 85, y + 24, x + 85, y + 24, { c: '#6b4226', w: 16 }); stroke(curve([[x - 85, y + 42], [x - 60, y + 68], [x + 60, y + 68], [x + 85, y + 42], [x - 85, y + 42]]), { c: ORANGE, w: 9 }); }); },
  () => { const s = start(6); clock(s + .1, '12:02 pm'); // neighbor
    for (let i = 0; i < 16; i++) { const x = 60 + (i * 397 % 960), y = 1420 - ((T * 1500 + i * 311) % 1060); if (y > 420 && y < 1400) line(x, y, x, Math.min(1410, y + 90 + (i % 3) * 40), { w: 6, a: .28, c: BLUE }); }
    const bob = Math.sin(T * 7) * 10, n = ease(at(w('my', 6) - .1, .4)), meX = lerp(540, 250, n);
    draw(s + .25, .5, () => drip(meX, lerp(850, 1130, n) + bob, lerp(180, 118, n), { bun: 1, look: n, la: [-.35, -.85 + Math.sin(T * 22) * .07], ra: [.35, -.85 - Math.sin(T * 22) * .07], ll: [-.2, -.05 + .5], rl: [.2, .5] }));
    if (n < .5) draw(w('twenty', 6) - .15, .5, () => { rect(705, 500, 250, 300, { w: 10 }); text('SPEED', 830, 580, 66, { al: 'c' }); text('20', 830, 710, 140, { al: 'c', c: RED }); text('mph', 830, 775, 60, { al: 'c' }); line(830, 805, 830, 1000, { w: 12 }); });
    if (T > w('my', 6) - .1) { const gr = ease(at(w('greedy', 6), 1.1)), op = ease(at(w('blew', 6), .5)), ex = w('exploded', 6) + .12, R = lerp(105, 215, gr), X = 690, Y = 790 + Math.sin(T * 6) * 9;
      if (T < ex) { if (op < .12) draw(w('my', 6) - .1, .35, () => drip(X, Y, R, { bun: 1, smug: 1, mute: 1, nolegs: 1, la: [-.3, -.75], ra: [.3, -.75] }));
        else { const k = back(op), q = T > ex - .5 ? Math.sin(T * 90) * 8 : 0, dome = curve([[X - 250, Y + 130], [X - 255 * k, Y - 60 * k], [X - 150, Y - 260 * k], [X + q, Y - 330 * k], [X + 150, Y - 260 * k], [X + 255 * k, Y - 60 * k], [X + 250, Y + 130]]); const ring = ell(X, Y + 135, 255, 58); paperFill(dome); hatch(dome, { c: BLUE, g: 34, a: .3 }); stroke(dome, { c: BLUE, w: 11 }); paperFill(ring); stroke(ring, { c: BLUE, w: 24 }); face(X + q, Y - 90, 190, { wide: 1, mute: 1, sad: 1 }); }
        draw(w('greedy', 6) + .1, .5, () => { if (op < .12) text('mine. mine. mine.', X, 520, 70, { al: 'c' }); }); if (op > .12) draw(w('blew', 6), .4, () => { for (const k of [-1, 0, 1]) arrow(X + k * 110, 1130 + bob, X + k * 110, 1010 + bob, { c: GREEN, w: 11 }); text('air', X + 215, 1110, 70, { al: 'c', c: GREEN }); });
      } else { const p = at(ex, .7), e = 1 - (1 - p) ** 3; for (let i = 0; i < 22; i++) { const a = i * 2.399, d = e * (170 + (i % 5) * 62), r = 13 + (i % 4) * 8, x = X + Math.cos(a) * d * .8, y = Y + Math.sin(a) * d + p * p * 120; if (x < 1040 && y > 400) oval(x, y, r, r, { c: BLUE, w: 7 }); } if (p < .8) for (let i = 0; i < 10; i++) { const a = i * .628; line(X + Math.cos(a) * (60 + 180 * e), Y + Math.sin(a) * (60 + 180 * e), X + Math.cos(a) * (120 + 230 * e), Y + Math.sin(a) * (120 + 230 * e), { c: RED, w: 13 }); } text('POP', X, Y + 40, 190 * back(at(ex, .22)) + 1, { al: 'c', c: RED }); } } },
  () => { const s = start(7); clock(s + .1, '12:06 pm'); // window race
    draw(s + .25, .5, () => { rect(110, 440, 700, 900, { w: 14 }); line(80, 1362, 845, 1362, { w: 16 }); }); draw(s + .5, .4, () => { line(120, 1255, 800, 1255, { c: RED, w: 9, dash: [30, 26] }); text('finish', 332, 1238, 58, { al: 'c', c: RED }); });
    const go = at(w('picks', 7), w('lose', 7) - w('picks', 7) + .2), lanes = [[230, 1.12, 52], [430, .42, 66], [610, 1.3, 46]]; lanes.forEach(([x, v, r], i) => { const y = Math.min(1190 - (i === 0 ? 0 : 0), 560 + 640 * Math.pow(clamp(go * v), i === 1 ? 1 : 1.7)); const wob = (yy) => x + Math.sin(yy / 60 + i) * 12; draw(s + .55 + i * .1, .3, () => { if (y > 640) stroke(curve([[wob(520), 520], [wob((520 + y) / 2), (520 + y) / 2], [wob(y - r), y - r]]), { c: BLUE, w: 9, a: .4 }); drip(wob(y), y, r, i === 1 ? { nolegs: 1, sad: go > .8 } : { nolegs: 1, mute: 1, smug: 1 }); }); });
    draw(w('kid', 7) - .1, .5, () => { oval(935, 760, 92, 100, { w: 10 }); stroke(curve([[850, 710], [880, 640], [935, 665], [985, 630], [1022, 715]]), { w: 12 }); const sd = T > w('lose', 7) - .1; for (const k of [-1, 1]) stroke(ell(925 + k * 32, 750, 5), { w: 11 }); stroke(curve([[900, 802 + (sd ? 14 : 0)], [928, 802 + (sd ? -4 : 18)], [956, 802 + (sd ? 14 : 0)]]), { w: 8 }); line(935, 862, 935, 1080, { w: 10 }); line(935, 1080, 890, 1230, { w: 10 }); line(935, 1080, 985, 1230, { w: 10 }); line(935, 920, sd ? 890 : 790, sd ? 1030 : 850, { w: 10 }); line(935, 920, 1000, 1010, { w: 10 }); });
    draw(w('picks', 7), .35, () => { if (T < w('lose', 7) - .1) text('that one!', 875, 412, 78, { al: 'c' }); }); draw(w('lose', 7) - .1, .3, () => { text('ugh.', 925, 575, 84, { al: 'c' }); }); label(w('lose', 7), 'last.', 455, 680, 100, { c: RED }); },
  () => { const s = start(8); clock(s + .1, '3:00 pm'); // evaporate
    draw(w('suns', 8) - .1, .5, () => { const o = ell(820, 560, 105); paperFill(o); hatch(o, { c: ORANGE, g: 22 }); stroke(o, { c: ORANGE, w: 12 }); for (let i = 0; i < 10; i++) { const a = i * .628 + T * .35, q = 145 + (i % 2) * 8; line(820 + Math.cos(a) * q, 560 + Math.sin(a) * q, 820 + Math.cos(a) * (q + 52), 560 + Math.sin(a) * (q + 52), { c: ORANGE, w: 12 }); } });
    const e = w('evaporate', 8), p = ease(at(e, 1.0)); draw(s + .25, .4, () => { line(80, 1290, 1000, 1290, { w: 14 }); stroke(curve([[250, 1290], [330, 1262], [520, 1258], [680, 1266], [750, 1290]]), { c: BLUE, w: 9 }); });
    const y = lerp(1090, 830, p); draw(s + .35, .5, () => drip(490, y + Math.sin(T * 2) * 10 * p, 125, { ghost: p > .35, c: p > .35 ? '#6aa0dd' : BLUE, look: p < .3 ? .8 : 0, la: [-.75, lerp(.5, -.2, p)], ra: [.75, lerp(.5, -.2, p)], ll: [-.12, .6], rl: [.12, .6] }));
    if (T > e - .1) for (let i = 0; i < 4; i++) stroke(curve(Array.from({ length: 5 }, (_, k) => [300 + i * 130 + Math.sin(k * 1.7 + T * 5 + i) * 15, 1235 - k * 34])), { c: BLUE, w: 7, a: .75 });
    draw(w('back', 8), .5, () => { ctx.translate(290, 640); ctx.rotate(-.08); rect(-160, -75, 320, 150, { c: RED, w: 8 }); text('my name is:', 0, -15, 52, { al: 'c', c: RED }); line(-105, 50, 105, 50, { w: 6 }); }); },
  () => { const s = start(9), k = w('over', 9) + .15, z = ease(at(k, .35)); // nine days, then the opening picture again
    if (z < 1) { ctx.save(); ctx.translate(-1080 * z, 0); draw(s + .05, .5, () => { rect(190, 470, 700, 700, { w: 12 }); line(190, 600, 890, 600, { w: 10 }); text('next 9 days', 540, 568, 100, { al: 'c', c: BLUE }); for (const i of [1, 2]) { line(190 + i * 233, 600, 190 + i * 233, 1170, { w: 6 }); line(190, 600 + i * 190, 890, 600 + i * 190, { w: 6 }); } });
      const n = w('about', 9); for (let i = 0; i < 9; i++) draw(n + .1 + i * .13, .11, () => cross(307 + (i % 3) * 233, 695 + Math.floor(i / 3) * 190, 48, { w: 13 })); label(w('nine', 9), '(on average)', 540, 1290, 76); ctx.restore(); }
    if (z > 0) { ctx.save(); ctx.translate(1080 * (1 - z), 0); text('a day in the life of', 540, 262, 88, { al: 'c' }); text('A RAINDROP', 540, 400, 150, { al: 'c', c: BLUE }); stroke(cloud(400, 760, 120), { w: 11 }); drip(545, 590, 88, { la: [-.7, .45], ra: [.75, .4] }); stroke(curve([[60, 1392], [260, 1380], [540, 1396], [800, 1382], [1020, 1392]]), { w: 10 }); for (const [x, h] of [[150, 90], [250, 140], [345, 70]]) rect(x, 1382 - h, 74, h, { w: 7 }); stroke([[640, 1382], [640, 1310], [690, 1262], [740, 1310], [740, 1382]], { w: 7 });
      const p = w('parachute', 9); draw(p - .35, .4, () => chute(880, 575, 92, { w: 8 })); draw(p + .15, .3, () => cross(880, 590, 95)); ctx.restore(); } },
];

// ---- board, captions, eraser, pen
let bg, snaps = {};
function board() {
  bg = document.createElement('canvas'); bg.width = W; bg.height = H; const c = bg.getContext('2d'); const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#fbfcfb'); g.addColorStop(.55, '#f4f6f5'); g.addColorStop(1, '#e9edec'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 26; i++) { c.save(); c.translate(hash(i, 1, 1) * W, hash(i, 2, 1) * 1650); c.rotate(-.5 + hash(i, 3, 1) * .5); const q = c.createLinearGradient(0, -50, 0, 50), a = .012 + hash(i, 4, 1) * .022; q.addColorStop(0, 'rgba(70,90,120,0)'); q.addColorStop(.5, `rgba(70,90,120,${a})`); q.addColorStop(1, 'rgba(70,90,120,0)'); c.fillStyle = q; c.fillRect(-300, -50, 600, 100); c.restore(); }
  c.save(); c.globalAlpha = .5; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(700, 0); c.lineTo(860, 0); c.lineTo(300, 1720); c.lineTo(140, 1720); c.fill(); c.restore();
  const m = c.createLinearGradient(0, 0, 0, 40); m.addColorStop(0, '#8d959b'); m.addColorStop(.4, '#d9dee1'); m.addColorStop(1, '#a5adb2'); c.fillStyle = m; c.fillRect(0, 0, W, 34); c.save(); for (const x of [0, W - 26]) { const v = c.createLinearGradient(x, 0, x + 26, 0); v.addColorStop(0, '#9aa2a7'); v.addColorStop(.5, '#dde2e4'); v.addColorStop(1, '#9aa2a7'); c.fillStyle = v; c.fillRect(x, 0, 26, 1745); } c.restore();
  const t = c.createLinearGradient(0, 1735, 0, 1920); t.addColorStop(0, '#c9cfd2'); t.addColorStop(.18, '#eef1f2'); t.addColorStop(.25, '#a9b1b6'); t.addColorStop(1, '#7f888e'); c.fillStyle = t; c.fillRect(0, 1735, W, 185);
  [[RED, 120], [GREEN, 330], [BLUE, 540]].forEach(([k, x]) => { c.save(); c.shadowColor = 'rgba(0,0,0,.35)'; c.shadowBlur = 10; c.shadowOffsetY = 6; c.fillStyle = '#fafafa'; c.beginPath(); c.roundRect(x, 1722, 170, 32, 10); c.fill(); c.shadowColor = 'transparent'; c.fillStyle = k; c.beginPath(); c.roundRect(x, 1722, 62, 32, 10); c.fill(); c.fillRect(x + 90, 1732, 60, 10); c.restore(); });
}
function eraser(x, y, r) { ctx.save(); ctx.translate(x, y); ctx.rotate(r); ctx.shadowColor = 'rgba(0,0,0,.35)'; ctx.shadowBlur = 24; ctx.shadowOffsetY = 14; ctx.fillStyle = '#2b2f36'; ctx.beginPath(); ctx.roundRect(-150, -72, 300, 144, 18); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = '#e4572e'; ctx.fillRect(-150, -30, 300, 26); ctx.fillStyle = '#8a8f98'; ctx.beginPath(); ctx.roundRect(-150, 40, 300, 32, 12); ctx.fill(); ctx.restore(); }
function marker(x, y, c) { ctx.save(); ctx.translate(x, y); ctx.rotate(.62 + Math.sin(T * 25) * .03); ctx.shadowColor = 'rgba(0,0,0,.28)'; ctx.shadowBlur = 20; ctx.shadowOffsetX = 14; ctx.shadowOffsetY = 18; ctx.fillStyle = '#fbfbfb'; ctx.beginPath(); ctx.roundRect(-34, -380, 68, 330, 16); ctx.fill(); ctx.shadowColor = 'transparent'; ctx.fillStyle = c; ctx.beginPath(); ctx.moveTo(-9, -14); ctx.lineTo(9, -14); ctx.lineTo(5, 0); ctx.lineTo(-5, 0); ctx.fill(); ctx.fillStyle = '#3a3f45'; ctx.beginPath(); ctx.moveTo(-26, -52); ctx.lineTo(26, -52); ctx.lineTo(10, -14); ctx.lineTo(-10, -14); ctx.fill(); ctx.fillStyle = c; ctx.fillRect(-34, -380, 68, 56); ctx.fillRect(-34, -260, 68, 14); ctx.fillStyle = 'rgba(0,0,0,.08)'; ctx.fillRect(14, -380, 20, 330); ctx.restore(); }
let CAP = [];
function captions() { // 2 to 5 words, handwritten under the drawing
  CAP = []; let cur = null; const sc = new Set(SC); WORDS.forEach((x, i) => { const len = cur ? cur.w.map(q => q[0]).join(' ').length : 0; if (!cur || sc.has(i) || cur.end || len + x[0].length > 19) { cur = { w: [], t: x[1] }; CAP.push(cur); } cur.w.push(x); if (/[.?!]$/.test(x[0]) && !/^[ap]\.m\.$/.test(x[0])) cur.end = 1; if (/^[ap]\.m\.$/.test(x[0])) cur.end = 1; });
}
const HOT = new Set('raindrop miles parachute nobody dust dirt million merge heavy jump round hamburger bun twenty greedy exploded lose evaporate nine'.split(' '));
function drawCaption() {
  let c = null; for (const q of CAP) if (T >= q.t - .06) c = q; if (!c) return; ctx.font = '92px Marker'; const ws = c.w.map(q => ctx.measureText(q[0]).width), sp = 26; let tot = ws.reduce((a, b) => a + b, 0) + sp * (ws.length - 1), k = Math.min(1, 940 / tot);
  ctx.save(); ctx.translate(540, 1560); ctx.scale(k, k); ctx.rotate(-.012); let x = -tot / 2; c.w.forEach((q, i) => { const p = at(q[1] - .06, .14); if (p > 0) { ctx.save(); ctx.translate(x + ws[i] / 2, 0); const z = .7 + .3 * back(p); ctx.scale(z, z); ctx.fillStyle = HOT.has(norm(q[0])) ? RED : INK; ctx.textAlign = 'center'; ctx.fillText(q[0], 0, 0); ctx.restore(); } x += ws[i] + sp; }); ctx.restore();
}
function layer() { const c = document.createElement('canvas'); c.width = W; c.height = H; return c; }
const swipe = Array.from({ length: 41 }, (_, i) => { const p = i / 40 * 4, k = Math.floor(Math.min(3.999, p)), f = p - k; return [k % 2 ? lerp(1000, 80, f) : lerp(80, 1000, f), 330 + (k + f) * 285]; });
let LAY;
function sceneAt(i, t) { const old = [ctx, T, boil]; if (!LAY) LAY = layer(); ctx = LAY.getContext('2d'); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.clearRect(0, 0, W, H); T = t; boil = Math.floor(T * 8); sid = i * 1000; S[i](); const p = pen; [ctx, T, boil] = old; return p; }
function snap(i) { if (!snaps[i]) { const keep = pen; sceneAt(i, start(i + 1) - .001); const c = layer(); c.getContext('2d').drawImage(LAY, 0, 0); snaps[i] = c; pen = keep; } return snaps[i]; }
function render(t) {
  T = t; boil = Math.floor(T * 8); let i = 0; while (i + 1 < S.length && T >= start(i + 1)) i++; ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.drawImage(bg, 0, 0);
  pen = null; const e = i ? clamp((T - start(i)) / .5) : 1; const old = i ? snap(i - 1) : null; pen = null; const tip = sceneAt(i, T);
  if (old) { ctx.globalAlpha = .035; ctx.drawImage(old, 6, 3); ctx.globalAlpha = 1; }
  let er = null; if (old && e < 1) { const m = layer(), c = m.getContext('2d'); c.drawImage(old, 0, 0); c.globalCompositeOperation = 'destination-out'; c.lineWidth = 330; c.lineCap = c.lineJoin = 'round'; c.beginPath(); const n = Math.max(1, Math.round(e * 40)); for (let k = 0; k <= n; k++) k ? c.lineTo(...swipe[k]) : c.moveTo(...swipe[k]); c.stroke(); ctx.drawImage(m, 0, 0); er = swipe[n]; }
  ctx.drawImage(LAY, 0, 0); drawCaption(); if (er) eraser(er[0], er[1], -.35); else if (tip && tip[1] < 1500) marker(...tip);
}
async function init(data) {
  for (const [n, f] of [['Gochi', 'gochi-hand'], ['Marker', 'permanent-marker']]) { const ff = new FontFace(n, `url(${data.fonts[f]})`); document.fonts.add(await ff.load()); }
  WORDS = data.words; SC = data.scenes; DUR = data.dur; ENV = data.env; const cv = document.querySelector('canvas'); cv.width = W; cv.height = H; ctx = cv.getContext('2d'); board(); captions(); return S.length;
}
