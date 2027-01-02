// Simply Weird 3D kit: cel-shaded toy look for "If you build X" Shorts.
// Everything is a pure function of time, so any frame can be rendered on its own.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';

export {THREE};
export const W = 1080, H = 1920;
export const INK = 0x1b1830;

/* ---------- maths ---------- */
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const prog = (t, a, d) => clamp((t - a) / d);
export const smooth = (k) => k * k * (3 - 2 * k);
export const ease = (t, a, d) => smooth(prog(t, a, d));
export const outCubic = (k) => 1 - (1 - k) ** 3;
export const inCubic = (k) => k ** 3;
/** Damped spring 0 -> 1 that starts at time a (overshoots a little). */
export const spring = (t, a, freq = 2.6, damp = 6.5) => {
  const x = t - a;
  if (x <= 0) return 0;
  return 1 - Math.exp(-damp * x) * Math.cos(freq * 2 * Math.PI * x);
};
/** Falls from 1 to 0, lands at a+d, then a small bounce. */
export const drop = (t, a, d = 0.32) => {
  const k = (t - a) / d;
  if (k <= 0) return 1;
  if (k < 1) return 1 - k * k;
  const b = (t - a - d) / 0.22;
  return b < 1 ? 0.1 * 4 * b * (1 - b) : 0;
};
/** Squash amount right after a landing at time a. */
export const squash = (t, a, amt = 0.18) => (t < a ? 0 : amt * Math.exp(-9 * (t - a)) * Math.cos(26 * (t - a)));
export const noise = (t, s = 0) => Math.sin(t * 1.7 + s) * 0.5 + Math.sin(t * 2.9 + s * 2.3) * 0.3 + Math.sin(t * 5.3 + s * 4.1) * 0.2;
export const rnd = (i) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/* ---------- toon materials ---------- */
const ramp = (() => {
  const d = new Uint8Array([112, 176, 232, 255]);
  const t = new THREE.DataTexture(d, 4, 1, THREE.RedFormat);
  t.minFilter = t.magFilter = THREE.NearestFilter;
  t.needsUpdate = true;
  return t;
})();
const matCache = new Map();
export const toon = (color, o = {}) => {
  const key = JSON.stringify([color, o.opacity, o.glow, o.side]);
  if (!o.map && matCache.has(key)) return matCache.get(key);
  const m = new THREE.MeshToonMaterial({color, gradientMap: ramp, map: o.map || null, side: o.side ?? THREE.FrontSide});
  if (o.glow) { m.emissive = new THREE.Color(color); m.emissiveIntensity = o.glow; }
  if (o.opacity !== undefined) { m.transparent = true; m.opacity = o.opacity; m.depthWrite = false; }
  if (!o.map) matCache.set(key, m);
  return m;
};
export const flat = (color, opacity = 1, side = THREE.DoubleSide) =>
  new THREE.MeshBasicMaterial({color, transparent: opacity < 1, opacity, depthWrite: opacity >= 1, side});

const outlineMats = new Map();
const outlineMat = (px) => {
  if (!outlineMats.has(px)) {
    outlineMats.set(px, new THREE.ShaderMaterial({
      side: THREE.BackSide,
      uniforms: {w: {value: px}, c: {value: new THREE.Color(INK)}},
      vertexShader: `attribute vec3 sn; uniform float w;
        void main(){ vec4 p = projectionMatrix * modelViewMatrix * vec4(position,1.);
          vec3 n = normalize(normalMatrix * sn); vec2 d = (projectionMatrix * vec4(n,0.)).xy;
          float l = length(d); if(l>1e-5) d/=l;
          float k = clamp(9.0/p.w, .35, 1.25);
          p.xy += d * w * k * vec2(1./540., 1./960.) * p.w; gl_Position = p; }`,
      fragmentShader: `uniform vec3 c; void main(){ gl_FragColor = vec4(c,1.);\n#include <colorspace_fragment>\n}`,
    }));
  }
  return outlineMats.get(px);
};
/** Smooth normals (shared at corners) so the outline has no gaps on hard edges. */
const withSmoothNormals = (g) => {
  if (g.attributes.sn) return g;
  const p = g.attributes.position, n = g.attributes.normal, m = new Map(), out = new Float32Array(p.count * 3);
  const k = (i) => `${p.getX(i).toFixed(3)},${p.getY(i).toFixed(3)},${p.getZ(i).toFixed(3)}`;
  for (let i = 0; i < p.count; i++) {
    const a = m.get(k(i)) || [0, 0, 0];
    a[0] += n.getX(i); a[1] += n.getY(i); a[2] += n.getZ(i); m.set(k(i), a);
  }
  for (let i = 0; i < p.count; i++) {
    const a = m.get(k(i)), l = Math.hypot(...a) || 1;
    out[i * 3] = a[0] / l; out[i * 3 + 1] = a[1] / l; out[i * 3 + 2] = a[2] / l;
  }
  g.setAttribute('sn', new THREE.BufferAttribute(out, 3));
  return g;
};

/** Outlined toon mesh. o: {p:[x,y,z], r:[x,y,z], s, line, shadow, parent, mat, opacity, glow} */
export const mesh = (geo, color, o = {}) => {
  const m = new THREE.Mesh(geo, o.mat || toon(color, o));
  m.castShadow = o.shadow !== false && o.opacity === undefined;
  m.receiveShadow = o.receive !== false;
  if (o.line !== 0 && o.opacity === undefined) {
    const e = new THREE.Mesh(withSmoothNormals(geo), outlineMat(o.line || 5));
    m.add(e);
  }
  if (o.p) m.position.set(...o.p);
  if (o.r) m.rotation.set(...o.r);
  if (o.s) Array.isArray(o.s) ? m.scale.set(...o.s) : m.scale.setScalar(o.s);
  if (o.parent) o.parent.add(m);
  return m;
};
export const group = (parent, o = {}) => {
  const g = new THREE.Group();
  if (o.p) g.position.set(...o.p);
  if (o.r) g.rotation.set(...o.r);
  if (o.s) g.scale.setScalar(o.s);
  parent && parent.add(g);
  return g;
};
export const box = (w, h, d, r = 0.06) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01));
export const cyl = (r1, r2, h, n = 32) => new THREE.CylinderGeometry(r1, r2, h, n);
export const ball = (r, a = 28, b = 18) => new THREE.SphereGeometry(r, a, b);
export const ringGeo = (r, t, n = 48, arc = Math.PI * 2) => new THREE.TorusGeometry(r, t, 10, n, arc);
export const lathe = (pts, n = 48) => new THREE.LatheGeometry(pts.map(([x, y]) => new THREE.Vector2(x, y)), n);
export const extrude = (shape, depth, bevel = 0.03) => {
  const g = new THREE.ExtrudeGeometry(shape, {depth, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 2, curveSegments: 18});
  g.computeVertexNormals();
  return g;
};
export const poly = (pts) => { const s = new THREE.Shape(); pts.forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; };
export const tube = (pts, r, n = 40) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p))), n, r, 10);

/** Texture painted with canvas 2D. */
export const paint = (w, h, fn, rep) => {
  const c = document.createElement('canvas'); c.width = w; c.height = h; fn(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); }
  return t;
};

/** Curved arrow lying flat in XZ. dir=+1 counter-clockwise seen from above, -1 clockwise. */
export const spinArrow = (parent, r, color, dir, o = {}) => {
  const g = group(parent, o), arc = o.arc || Math.PI * 1.35, t = o.t || 0.07;
  const inner = group(g);
  mesh(ringGeo(r, t, 40, arc), color, {parent: inner, r: [Math.PI / 2, 0, 0], shadow: false, glow: 0.45, line: 4});
  // torus rotated +90deg about X maps angle a to (cos a, 0, sin a): increasing a = clockwise from above
  const a = dir < 0 ? arc : 0, tip = group(inner, {p: [Math.cos(a) * r, 0, Math.sin(a) * r]});
  const tx = -Math.sin(a) * -dir, tz = Math.cos(a) * -dir;
  tip.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), new THREE.Vector3(tx, 0, tz));
  mesh(new THREE.ConeGeometry(t * 2.9, t * 6, 20), color, {parent: tip, shadow: false, glow: 0.45, line: 4, p: [0, t * 2, 0]});
  g.userData.turn = (ang) => { inner.rotation.y = ang; };
  return g;
};
/** Straight arrow from origin along +Y (rotate the group to aim it). */
export const arrow = (parent, len, color, o = {}) => {
  const g = group(parent, o), t = o.t || 0.08;
  mesh(cyl(t, t, len - t * 5, 16), color, {parent: g, p: [0, (len - t * 5) / 2, 0], shadow: false, glow: 0.45, line: 4});
  mesh(new THREE.ConeGeometry(t * 2.7, t * 5.5, 20), color, {parent: g, p: [0, len - t * 2.7, 0], shadow: false, glow: 0.45, line: 4});
  return g;
};

/* ---------- 2D overlay ---------- */
const YEL = '#FFD23F', INKS = '#1b1830';
export class Overlay {
  constructor(ctx) { this.c = ctx; }
  text(s, x, y, size, o = {}) {
    const c = this.c; c.save(); c.translate(x, y); c.rotate(o.rot || 0); const k = o.scale ?? 1; c.scale(k, k);
    c.globalAlpha = o.alpha ?? 1;
    c.font = `800 ${size}px Baloo`; c.textAlign = o.align || 'center'; c.textBaseline = 'middle'; c.lineJoin = 'round';
    c.lineWidth = size * (o.stroke ?? 0.26); c.strokeStyle = INKS; c.strokeText(s, 0, size * 0.05);
    c.fillStyle = o.color || '#fff'; c.fillText(s, 0, size * 0.05); c.restore();
  }
  pill(s, x, y, size, o = {}) {
    const c = this.c, k = o.scale ?? 1; if (k <= 0.01) return;
    c.save(); c.translate(x, y); c.rotate(o.rot || 0); c.scale(k, k); c.font = `800 ${size}px Baloo`;
    const w = c.measureText(s).width + size * 0.9, h = size * 1.36;
    c.fillStyle = INKS; c.beginPath(); c.roundRect(-w / 2 - 7, -h / 2 - 7 + 8, w + 14, h + 14, size * 0.42); c.fill();
    c.beginPath(); c.roundRect(-w / 2 - 7, -h / 2 - 7, w + 14, h + 14, size * 0.42); c.fill();
    c.fillStyle = o.bg || YEL; c.beginPath(); c.roundRect(-w / 2, -h / 2, w, h, size * 0.34); c.fill();
    c.fillStyle = o.color || INKS; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(s, 0, size * 0.06); c.restore();
    return {w: w * k, h: h * k};
  }
  /** Yellow part name with a leader line to a point on the model. */
  callout(s, x, y, to, k, size = 62) {
    if (k <= 0.01) return;
    const c = this.c;
    if (to) {
      const e = clamp(k), tx = lerp(x, to[0], e), ty = lerp(y, to[1], e);
      c.save(); c.lineCap = 'round';
      for (const [w, col] of [[17, INKS], [7, YEL]]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); c.moveTo(x, y); c.lineTo(tx, ty); c.stroke(); }
      c.fillStyle = INKS; c.beginPath(); c.arc(tx, ty, 19, 0, 7); c.fill(); c.fillStyle = YEL; c.beginPath(); c.arc(tx, ty, 11, 0, 7); c.fill(); c.restore();
    }
    this.pill(s, x, y, size, {scale: k});
  }
  mark(ok, x, y, r, k) {
    if (k <= 0.01) return; const c = this.c;
    c.save(); c.translate(x, y); c.scale(k, k); c.fillStyle = INKS; c.beginPath(); c.arc(0, 0, r + 8, 0, 7); c.fill();
    c.fillStyle = ok ? '#35c26b' : '#ff4b4b'; c.beginPath(); c.arc(0, 0, r, 0, 7); c.fill();
    c.strokeStyle = '#fff'; c.lineWidth = r * 0.28; c.lineCap = c.lineJoin = 'round'; c.beginPath();
    if (ok) { c.moveTo(-r * 0.45, 0); c.lineTo(-r * 0.1, r * 0.36); c.lineTo(r * 0.48, -r * 0.34); }
    else { c.moveTo(-r * 0.36, -r * 0.36); c.lineTo(r * 0.36, r * 0.36); c.moveTo(r * 0.36, -r * 0.36); c.lineTo(-r * 0.36, r * 0.36); }
    c.stroke(); c.restore();
  }
  /** Word-synced captions: up to 3 words, the spoken word in yellow. */
  captions(words, chunks, t, y = 1440) {
    const ch = chunks.find((q, i) => t >= q.s && t < (chunks[i + 1] ? Math.min(chunks[i + 1].s, q.e + 0.45) : q.e + 0.6));
    if (!ch) return;
    const c = this.c; let size = 92; c.font = `800 ${size}px Baloo`;
    const ws = words.slice(ch.a, ch.b), gap = 24;
    const meas = () => ws.reduce((n, w) => n + c.measureText(w.w.toUpperCase()).width, 0) + gap * (ws.length - 1);
    let tot = meas(); if (tot > 900) { size *= 900 / tot; c.font = `800 ${size}px Baloo`; tot = meas(); }
    const pop = 0.86 + 0.14 * clamp(spring(t, ch.s, 2.4, 11), 0, 1.2);
    let x = 540 - (tot * pop) / 2;
    ws.forEach((w, i) => {
      c.font = `800 ${size}px Baloo`; const wd = c.measureText(w.w.toUpperCase()).width * pop;
      const nxt = ws[i + 1], on = t >= w.s && (!nxt || t < nxt.s);
      this.text(w.w.toUpperCase(), x + wd / 2, y, size, {scale: pop * (on ? 1.06 : 1), color: on ? YEL : '#fff'});
      x += wd + gap * pop;
    });
  }
}
/** Chunk words into captions of at most 3 words / 17 letters, breaking on punctuation. */
export const chunkWords = (words) => {
  const out = []; let a = 0;
  for (let i = 0; i < words.length; i++) {
    const n = words.slice(a, i + 1).map((w) => w.w).join(' ').length, end = /[.,?!:…]$/.test(words[i].w);
    const nx = words[i + 1], nl = nx ? n + 1 + nx.w.length : 99;
    if (end || i - a >= 2 || nl > 17) { out.push({a, b: i + 1, s: words[a].s, e: words[i].e}); a = i + 1; }
  }
  return out;
};

/* ---------- stage ---------- */
export class Stage {
  constructor(out) {
    this.r = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true, powerPreference: 'low-power'});
    this.r.setSize(W, H); this.r.localClippingEnabled = true; this.r.shadowMap.enabled = true; this.r.shadowMap.type = THREE.PCFSoftShadowMap;
    this.r.outputColorSpace = THREE.SRGBColorSpace;
    this.out = out; out.width = W; out.height = H; this.c = out.getContext('2d'); this.o = new Overlay(this.c);
    this.cam = new THREE.PerspectiveCamera(36, W / H, 0.1, 400);
  }
  /** New scene with sky gradient, sun + fill. */
  scene(top, bottom, o = {}) {
    const s = new THREE.Scene();
    s.background = paint(4, 512, (c) => { const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, top); g.addColorStop(o.horizon || 1, bottom); c.fillStyle = g; c.fillRect(0, 0, 4, 512); });
    s.add(new THREE.HemisphereLight(o.sky || 0xffffff, o.ground || 0xb9a7d8, o.hemi || 1.55));
    const sun = new THREE.DirectionalLight(o.sun || 0xfff1d6, o.power || 2.1);
    sun.position.set(...(o.dir || [5, 11, 7])); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
    const q = o.area || 9; Object.assign(sun.shadow.camera, {left: -q, right: q, top: q, bottom: -q, near: 0.5, far: 60});
    sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3; s.add(sun, sun.target);
    s.userData.sun = sun; s.userData.dir = o.dir || [5, 11, 7];
    if (o.fog) s.fog = new THREE.Fog(o.fog[0], o.fog[1], o.fog[2]);
    return s;
  }
  /** Keep the shadow area centred on a moving subject. */
  sunAt(s, x, y, z) { const d = s.userData.dir, u = s.userData.sun; u.position.set(x + d[0], y + d[1], z + d[2]); u.target.position.set(x, y, z); }
  look(p, q, fov = 36, roll = 0) {
    this.cam.fov = fov; this.cam.position.set(...p); this.cam.up.set(Math.sin(roll), Math.cos(roll), 0);
    this.cam.lookAt(...q); this.cam.updateProjectionMatrix(); this.cam.updateMatrixWorld();
  }
  /** Interpolated camera move: a and b are {p, q, fov}. */
  move(a, b, k, shake = 0, t = 0) {
    const m = (u, v) => u.map((x, i) => lerp(x, v[i], k));
    const p = m(a.p, b.p || a.p), q = m(a.q, b.q || a.q);
    if (shake) { p[0] += Math.sin(t * 71) * shake; p[1] += Math.sin(t * 93 + 1) * shake; }
    this.look(p, q, lerp(a.fov || 36, b.fov || a.fov || 36, k));
  }
  px(obj, off = [0, 0, 0]) {
    const v = obj.isVector3 ? obj.clone() : obj.localToWorld(new THREE.Vector3(...off)); v.project(this.cam);
    return [(v.x + 1) * W / 2, (1 - v.y) * H / 2];
  }
  draw(scene) { scene.updateMatrixWorld(true); this.r.render(scene, this.cam); this.c.drawImage(this.r.domElement, 0, 0); }
  vignette() {
    const c = this.c; if (!this.vg) { this.vg = c.createRadialGradient(540, 860, 620, 540, 960, 1250); this.vg.addColorStop(0, 'rgba(20,12,40,0)'); this.vg.addColorStop(1, 'rgba(20,12,40,.42)'); }
    c.fillStyle = this.vg; c.fillRect(0, 0, W, H);
  }
}
