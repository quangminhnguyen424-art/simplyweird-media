// Whiteboard marker engine: every line is a wobbling marker stroke that can be drawn on, with the pen following the tip.
const W = 1080, H = 1920, INK = '#23262b', BLUE = '#1f6fd6', RED = '#d8322c', ORANGE = '#f08a1d', GREEN = '#1f9a55';
let ctx, T = 0, boil = 0, sid = 0, mode = 'draw', budget = Infinity, used = 0, pen = null;
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, p) => a + (b - a) * p;
const ease = p => (p = clamp(p), p * p * (3 - 2 * p));
const back = p => (p = clamp(p), 1 + 2.7 * (p - 1) ** 3 + 1.7 * (p - 1) ** 2);
const at = (t0, d = .3) => clamp((T - t0) / d);
function hash(a, b, c) { let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; }
function noise(seed, x) { const i = Math.floor(x), f = x - i, u = f * f * (3 - 2 * f); return lerp(hash(seed, i, 7), hash(seed, i + 1, 7), u) * 2 - 1; }
function dense(pts) { // resample to ~14px steps
  const o = [pts[0]]; for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / 14)); for (let k = 1; k <= n; k++) o.push([lerp(x0, x1, k / n), lerp(y0, y1, k / n)]); } return o;
}
function curve(p, closed) { // Catmull-Rom through points
  const n = p.length, g = i => closed ? p[(i + n) % n] : p[clamp(i, 0, n - 1)], o = []; const m = closed ? n : n - 1;
  for (let i = 0; i < m; i++) { const a = g(i - 1), b = g(i), c = g(i + 1), d = g(i + 2); for (let k = 0; k < 10; k++) { const t = k / 10, t2 = t * t, t3 = t2 * t; o.push([0, 1].map(j => .5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t3))); } }
  o.push(g(m)); return o;
}
const here = (x, y) => { const m = ctx.getTransform(); return [m.a * x + m.c * y + m.e, m.b * x + m.d * y + m.f]; };
function take(len) { if (mode === 'count') { used += len; return 0; } if (budget === Infinity) return 1; const p = clamp(budget / len); budget -= len; return budget <= -len ? 0 : p; }
function stroke(pts, o = {}) {
  const id = ++sid, d = dense(pts); let L = 0; for (let i = 1; i < d.length; i++) L += Math.hypot(d[i][0] - d[i - 1][0], d[i][1] - d[i - 1][1]);
  const p = take(L); if (p <= 0) return; const n = Math.max(2, Math.ceil(d.length * p)), j = o.j ?? 2.4, s = id * 31 + boil * 977;
  ctx.strokeStyle = o.c || INK; ctx.lineWidth = o.w || 9; ctx.lineCap = ctx.lineJoin = 'round'; ctx.setLineDash(o.dash || []);
  const q = d.slice(0, n).map(([x, y], i) => [x + noise(s, i / 5) * j, y + noise(s + 5, i / 5) * j]);
  ctx.globalAlpha = (o.a ?? 1) * .93; ctx.beginPath(); q.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.stroke();
  if (!o.dash) { ctx.globalAlpha = (o.a ?? 1) * .35; ctx.lineWidth *= .45; ctx.beginPath(); q.forEach(([x, y], i) => i ? ctx.lineTo(x + 2, y + 2) : ctx.moveTo(x + 2, y + 2)); ctx.stroke(); }
  ctx.globalAlpha = 1; ctx.setLineDash([]);
  if (p < 1) pen = [...here(...q[q.length - 1]), o.c || INK];
}
const line = (x0, y0, x1, y1, o) => stroke([[x0, y0], [x1, y1]], o);
const ell = (x, y, a, b = a, s = -Math.PI / 2, e = s + 6.5) => { const n = Math.max(12, Math.round((a + b) / 8)); return Array.from({ length: n + 1 }, (_, i) => { const t = lerp(s, e, i / n); return [x + Math.cos(t) * a, y + Math.sin(t) * b]; }); };
const oval = (x, y, a, b, o) => stroke(ell(x, y, a, b), o);
const rect = (x, y, w, h, o) => stroke([[x, y], [x + w, y], [x + w, y + h], [x, y + h], [x, y - 4]], o);
function hatch(pts, o = {}) { // scribble fill inside a closed shape
  const xs = pts.map(p => p[0]), ys = pts.map(p => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys), g = o.g || 20, z = []; const h = y1 - y0;
  let f = 0; for (let x = x0 - h * .5; x < x1 + h * .1; x += g, f ^= 1) { const a = [x, y1 + 5], b = [x + h * .55, y0 - 5]; f ? z.push(b, a) : z.push(a, b); }
  if (mode === 'count') { stroke(z, o); return; }
  ctx.save(); ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.closePath(); ctx.clip(); stroke(z, { w: g * .62, a: .55, j: 3, ...o }); ctx.restore();
}
function paperFill(pts, c = '#f7f8f6') { if (mode === 'count' || budget <= 0) return; ctx.fillStyle = c; ctx.beginPath(); pts.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y)); ctx.fill(); }
function text(s, x, y, size, o = {}) {
  ctx.font = `${size}px ${o.font || 'Gochi'}`; const w = ctx.measureText(s).width, p = take(w * 1.6); if (p <= 0) return w; const x0 = o.al === 'c' ? x - w / 2 : o.al === 'r' ? x - w : x;
  ctx.save(); ctx.translate(x0, y); ctx.rotate((o.r || 0) + noise(++sid + boil * 13, 1) * .004);
  ctx.beginPath(); ctx.rect(-20, -size * 1.2, w * p + (p < 1 ? 0 : 60) + 20, size * 1.8); ctx.clip(); ctx.fillStyle = ctx.strokeStyle = o.c || INK; ctx.lineWidth = o.b ?? size * .035; ctx.lineJoin = 'round'; ctx.globalAlpha = .95; ctx.fillText(s, 0, 0); if (ctx.lineWidth) ctx.strokeText(s, 0, 0); ctx.restore();
  if (p < 1) pen = [...here(x0 + w * p, y - size * .3 + Math.sin(T * 60) * size * .25), o.c || INK]; return w;
}
// draw everything in fn, in order, between t0 and t0+d; after that it is fully drawn (and may keep moving)
const LOG = []; // [start, length] of every drawn item, for the marker sound
function draw(t0, d, fn) {
  LOG.push([t0, d]);
  if (T < t0) return; const s0 = sid;
  if (T >= t0 + d) { budget = Infinity; mode = 'draw'; ctx.save(); fn(); ctx.restore(); return; }
  mode = 'count'; used = 0; ctx.save(); fn(); ctx.restore(); mode = 'draw'; sid = s0; budget = used * ease((T - t0) / d) + .01; ctx.save(); fn(); ctx.restore(); budget = Infinity;
}
const arrow = (x0, y0, x1, y1, o = {}) => { const a = Math.atan2(y1 - y0, x1 - x0), h = o.h || 34; stroke(curve([[x0, y0], [(x0 + x1) / 2 + (o.bend || 0), (y0 + y1) / 2], [x1, y1]]), o); stroke([[x1 - Math.cos(a - .55) * h, y1 - Math.sin(a - .55) * h], [x1, y1], [x1 - Math.cos(a + .55) * h, y1 - Math.sin(a + .55) * h]], o); };
const cross = (x, y, r, o = {}) => { line(x - r, y - r, x + r, y + r, { c: RED, w: 16, ...o }); line(x + r, y - r, x - r, y + r, { c: RED, w: 16, ...o }); };
