// Toy-diorama 3D kit (three.js): materials, lights, characters, track parts. Units are metres-ish.
import * as THREE from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {RoomEnvironment} from 'three/addons/environments/RoomEnvironment.js';
export {THREE, RoundedBoxGeometry};
export const C = {ink: 0x1b1b38, pink: 0xff3f7d, yel: 0xffc928, teal: 0x22b8aa, org: 0xff7a22, red: 0xf0372e, cream: 0xfff1d0, blue: 0x3f7fe0, navy: 0x25305e, tan: 0xe0a878, steel: 0xb9c2d0, dark: 0x4a5266, wood: 0x9a6238, grass: 0x55a83a, stone: 0xb7a48f, lime: 0xc4ee1e, white: 0xffffff, road: 0x565c6e};
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, k) => a + (b - a) * k;
export const smooth = (x) => { x = clamp(x); return x * x * (3 - 2 * x); };
/** 0..1 eased progress between times a and b */
export const pr = (t, a, b) => smooth((t - a) / (b - a));
export const pop = (t, a, d = 0.45) => { const x = clamp((t - a) / d); return x <= 0 ? 0 : 1 + 2.2 * Math.pow(x - 1, 3) + 1.2 * Math.pow(x - 1, 2); };
export const mat = (color, o = {}) => new THREE.MeshPhysicalMaterial({color, roughness: 0.42, clearcoat: 0.35, clearcoatRoughness: 0.35, ...o});
export const steel = (color = C.steel, o = {}) => mat(color, {metalness: 0.75, roughness: 0.28, ...o});
export const mesh = (g, m, x = 0, y = 0, z = 0) => { const o = new THREE.Mesh(g, m); o.position.set(x, y, z); o.castShadow = o.receiveShadow = true; return o; };
export const box = (w, h, d, m, x, y, z, r = 0.04) => mesh(new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.01, h / 2.01, d / 2.01)), m, x, y, z);
export const cyl = (r1, r2, h, m, x, y, z, seg = 40) => mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m, x, y, z);
export const ball = (r, m, x, y, z) => mesh(new THREE.SphereGeometry(r, 32, 24), m, x, y, z);
export const group = (...c) => { const g = new THREE.Group(); c.forEach((x) => x && g.add(x)); return g; };
export const rnd = (s) => { const x = Math.sin(s * 127.1 + 11.7) * 43758.5453; return x - Math.floor(x); };

export function makeRenderer(w, h) {
  const r = new THREE.WebGLRenderer({antialias: true, preserveDrawingBuffer: true});
  r.setSize(w, h, false); r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
  r.toneMapping = THREE.ACESFilmicToneMapping; r.toneMappingExposure = 0.92;
  document.body.appendChild(r.domElement); return r;
}
let env;
function skyTex(top, mid, low) {
  const c = document.createElement('canvas'); c.width = 16; c.height = 512; const x = c.getContext('2d');
  const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, top); g.addColorStop(0.55, mid); g.addColorStop(1, low); x.fillStyle = g; x.fillRect(0, 0, 16, 512);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
/** New lit scene. span = half-size of the shadow area around target. */
export function stage(renderer, {sky = ['#4aa3f0', '#ffd7b0', '#ffc592'], fog = [0xffc592, 16, 60], span = 4, target = [0, 0, 0], sun = [5, 8, 5], sunI = 3.1, envI = 0.32} = {}) {
  const s = new THREE.Scene();
  if (!env) env = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture;
  s.environment = env; s.environmentIntensity = envI; 
  const dome = s.userData.dome = new THREE.Mesh(new THREE.SphereGeometry(120, 32, 32), new THREE.ShaderMaterial({side: THREE.BackSide, depthWrite: false, fog: false, uniforms: {a: {value: new THREE.Color(sky[0])}, b: {value: new THREE.Color(sky[1])}, c: {value: new THREE.Color(sky[2])}}, vertexShader: 'varying vec3 p; void main(){p=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}', fragmentShader: 'varying vec3 p; uniform vec3 a,b,c; void main(){float h=p.y; vec3 k=mix(c,b,smoothstep(0.,.1,h)); k=mix(k,a,smoothstep(.06,.5,h)); gl_FragColor=vec4(k,1.);\n#include <colorspace_fragment>\n}'})); s.add(dome);
  if (fog) s.fog = new THREE.Fog(...fog);
  const d = new THREE.DirectionalLight(0xffe2bd, sunI); d.position.set(target[0] + sun[0], target[1] + sun[1], target[2] + sun[2]); d.target.position.set(...target);
  d.castShadow = true; d.shadow.mapSize.set(2048, 2048); d.shadow.radius = 5; d.shadow.bias = -0.0004; d.shadow.normalBias = 0.02;
  Object.assign(d.shadow.camera, {left: -span, right: span, top: span, bottom: -span, near: 0.5, far: 40});
  s.add(d, d.target, new THREE.HemisphereLight(0xbfdcff, 0xc98f5c, 0.55));
  s.userData.sun = d; return s;
}
export const cam = (fov = 35) => new THREE.PerspectiveCamera(fov, 1080 / 1920, 0.05, 200);
export const look = (c, p, t) => { c.position.set(...p); c.lookAt(...t); };
export const mix3 = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));

/* ---------- characters ---------- */
function face(head, kind) {
  const w = mat(0xffffff, {roughness: 0.2}), b = mat(0x15151f, {roughness: 0.15});
  for (const sx of [-1, 1]) {
    const e = ball(0.085, w, sx * 0.14, 0.06, 0.265); e.scale.set(0.9, 1.15, 0.45); const p = ball(0.055, b, sx * 0.135, 0.055, 0.297); p.scale.set(0.9, 1.2, 0.35);
    const h = ball(0.016, w, sx * 0.135 + 0.02, 0.085, 0.318); head.add(e, p, h);
    if (kind === 'gus') { const br = box(0.17, 0.05, 0.05, mat(0x9b9ba3, {roughness: 0.8}), sx * 0.14, 0.175, 0.29, 0.02); br.rotation.z = sx * 0.28; head.add(br); }
  }
}
export function you() {
  const g = group(), skin = mat(C.tan, {roughness: 0.55}), navy = mat(C.navy), pink = mat(C.pink), wh = mat(0xf4f4f8);
  for (const s of [-1, 1]) g.add(cyl(0.1, 0.1, 0.25, navy, s * 0.13, 0.24, 0), box(0.2, 0.18, 0.27, mat(0x47719f), s * 0.13, 0.09, 0.03, 0.06));
  const body = mesh(new THREE.SphereGeometry(0.3, 32, 24), navy, 0, 0.55, 0); body.scale.set(1, 1.05, 0.85); g.add(body);
  const shirt = mesh(new THREE.SphereGeometry(0.27, 32, 24), wh, 0, 0.7, 0); shirt.scale.set(1, 0.7, 0.8); g.add(shirt, box(0.2, 0.15, 0.03, pink, 0, 0.6, 0.262, 0.015));
  const arms = [-1, 1].map((s) => { const a = group(); a.position.set(s * 0.27, 0.76, 0); const up = mesh(new THREE.CapsuleGeometry(0.075, 0.2, 6, 16), skin, 0, -0.17, 0); const sl = mesh(new THREE.CapsuleGeometry(0.092, 0.05, 6, 16), wh, 0, -0.05, 0); a.add(up, sl, ball(0.09, skin, 0, -0.32, 0)); a.rotation.z = s * 0.3; g.add(a); return a; });
  const head = group(box(0.6, 0.52, 0.52, skin, 0, 0, 0, 0.13)); head.position.y = 1.1; face(head, 'you');
  const sm = mesh(new THREE.TorusGeometry(0.05, 0.011, 8, 20, Math.PI), mat(0x20141a), 0, -0.08, 0.268); sm.rotation.z = Math.PI; head.add(sm);
  const hat = mesh(new THREE.SphereGeometry(0.36, 36, 20, 0, 6.2832, 0, Math.PI / 2), pink, 0, 0.17, 0); hat.scale.set(1, 0.95, 0.95); head.add(hat, cyl(0.4, 0.4, 0.045, pink, 0, 0.175, 0.03), box(0.07, 0.05, 0.6, pink, 0, 0.5, 0, 0.02));
  const curve = new THREE.CatmullRomCurve3([[0, 0.5, 0], [0, 0.62, 0], [0.09, 0.72, 0], [0.09, 0.84, 0], [0, 0.9, 0], [-0.09, 0.85, 0], [-0.1, 0.77, 0]].map((p) => new THREE.Vector3(...p)));
  head.add(mesh(new THREE.TubeGeometry(curve, 40, 0.022, 10), mat(C.navy)), ball(0.045, mat(C.yel), -0.1, 0.75, 0)); g.add(head);
  g.userData = {head, arms}; return g;
}
export function gus() {
  const g = group(), skin = mat(C.tan, {roughness: 0.55}), lime = mat(C.lime), br = mat(0x7a4f2c, {roughness: 0.6}), boot = mat(0xa85c24), dk = mat(0x333a40), org = mat(C.org, {roughness: 0.85, clearcoat: 0}), grey = mat(0x9b9ba3, {roughness: 0.8});
  for (const s of [-1, 1]) g.add(cyl(0.1, 0.1, 0.25, dk, s * 0.13, 0.24, 0), box(0.21, 0.2, 0.3, boot, s * 0.13, 0.1, 0.03, 0.06));
  const body = mesh(new THREE.SphereGeometry(0.31, 32, 24), br, 0, 0.6, 0); body.scale.set(1, 1.1, 0.85); const v = mesh(new THREE.SphereGeometry(0.325, 32, 24, 0, 6.2832, 0.5, 1.75), lime, 0, 0.6, 0); v.scale.set(1, 1.08, 0.86); g.add(body, v);
  const band = mesh(new THREE.TorusGeometry(0.322, 0.022, 8, 48), mat(0xe9edf2), 0, 0.58, 0); band.rotation.x = Math.PI / 2; band.scale.set(1, 0.87, 1); g.add(band);
  const arms = [-1, 1].map((s) => { const a = group(); a.position.set(s * 0.29, 0.8, 0); a.add(mesh(new THREE.CapsuleGeometry(0.09, 0.2, 6, 16), br, 0, -0.15, 0), ball(0.09, skin, 0, -0.34, 0)); a.rotation.z = s * 0.3; g.add(a); return a; });
  const head = group(box(0.62, 0.52, 0.52, skin, 0, 0, 0, 0.13)); head.position.y = 1.15; face(head, 'gus'); head.add(ball(0.05, skin, 0, -0.03, 0.29));
  for (const s of [-1, 1]) { const m = mesh(new THREE.CapsuleGeometry(0.05, 0.12, 6, 14), grey, s * 0.075, -0.12, 0.28); m.rotation.z = s * 1.05; head.add(m); }
  const hat = mesh(new THREE.SphereGeometry(0.34, 36, 20, 0, 6.2832, 0, Math.PI / 2), org, 0, 0.22, 0); const cuff = mesh(new THREE.TorusGeometry(0.31, 0.07, 14, 40), org, 0, 0.22, 0); cuff.rotation.x = Math.PI / 2; cuff.scale.set(1, 0.95, 1.1); head.add(hat, cuff); g.add(head);
  g.userData = {head, arms}; return g;
}

/* ---------- scenery ---------- */
export function trees(s, list) {
  for (const [x, z, k = 1] of list) { const g = group(cyl(0.09, 0.12, 0.6, mat(0x8a5a35), 0, 0.3, 0)); [[0, 0.95, 0, 0.5], [0.3, 0.75, 0.1, 0.34], [-0.28, 0.78, -0.05, 0.36], [0.05, 1.32, 0, 0.36]].forEach(([a, b, c, r]) => g.add(ball(r, mat(0x4ea63f, {roughness: 0.8, clearcoat: 0}), a, b, c))); g.position.set(x, 0, z); g.scale.setScalar(k); s.add(g); }
}
export function house(color, roof, k = 1) {
  const g = group(box(1.6, 1.3, 1.5, mat(color), 0, 0.65, 0, 0.06)); const sh = new THREE.Shape([new THREE.Vector2(-1, 0), new THREE.Vector2(1, 0), new THREE.Vector2(0, 0.85)]);
  const r = mesh(new THREE.ExtrudeGeometry(sh, {depth: 1.8, bevelEnabled: true, bevelSize: 0.04, bevelThickness: 0.04}), mat(roof), 0, 1.3, -0.9); g.add(r, box(0.35, 0.65, 0.06, mat(0x7a4a2a), 0, 0.33, 0.76), box(0.34, 0.34, 0.06, mat(0xffe9a0, {emissive: 0xffc860, emissiveIntensity: 0.4}), 0.5, 0.75, 0.76), box(0.34, 0.34, 0.06, mat(0xffe9a0, {emissive: 0xffc860, emissiveIntensity: 0.4}), -0.5, 0.75, 0.76)); g.scale.setScalar(k); return g;
}
export const ground = (color = C.grass, y = 0) => { const m = mesh(new THREE.PlaneGeometry(160, 160), mat(color, {roughness: 0.95, clearcoat: 0}), 0, y, 0); m.rotation.x = -Math.PI / 2; m.castShadow = false; return m; };
/** flat ribbon that follows points on the ground; userData.show(k) reveals the first k of it */
export function ribbon(pts, w, m, y = 0.01) {
  const n = pts.length, pos = [], idx = [];
  for (let i = 0; i < n; i++) { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz) || 1; dx /= l; dz /= l; pos.push(pts[i][0] - dz * w / 2, y, pts[i][1] + dx * w / 2, pts[i][0] + dz * w / 2, y, pts[i][1] - dx * w / 2); if (i) { const k = i * 2; idx.push(k - 2, k - 1, k, k, k - 1, k + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); m.side = THREE.DoubleSide;
  const o = new THREE.Mesh(g, m); o.receiveShadow = true; o.frustumCulled = false; o.userData.show = (k) => g.setDrawRange(0, Math.round(clamp(k) * (n - 1)) * 6); return o;
}
export const flat = (color, o = {}) => new THREE.MeshBasicMaterial({color, toneMapped: false, ...o});
/** spark particles: deterministic spray from p, direction d */
export function sparks(n = 60, color = 0xffc23a) {
  const g = group(); const m = flat(color); for (let i = 0; i < n; i++) { const o = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 5), m); g.add(o); }
  g.userData.at = (t, p, d, on = 1, v = 1.6) => g.children.forEach((o, i) => { const life = 0.45, ph = (t + rnd(i) * life) % life, k = Math.floor((t + rnd(i) * life) / life) + i * 7.3; const s = v * (0.5 + rnd(k)); const dx = d[0] + (rnd(k + 1) - 0.5) * 1.1, dy = d[1] + rnd(k + 2) * 0.9, dz = d[2] + (rnd(k + 3) - 0.5) * 1.1; o.position.set(p[0] + dx * s * ph, Math.max(0.01, p[1] + dy * s * ph - 3.2 * ph * ph), p[2] + dz * s * ph); o.scale.setScalar(on * (1 - ph / life) * 1.6 + 0.0001); });
  return g;
}

/* ---------- railway parts ---------- */
export const GAUGE = 1.5, R0 = 0.46;
/** wheel along +x = towards the flange (inside of the track). Tread spans x in [-0.11, 0.11]; radius = R0 + slope * x. */
export function wheelGeo(slope = 0, fl = 0.07, flW = 0.045) {
  const hw = 0.11, r = (x) => R0 + slope * x, p = [];
  const add = (x, y) => p.push(new THREE.Vector2(y, x));
  add(-0.05, 0.001); add(-0.05, 0.16); add(-0.02, 0.2); add(-0.02, r(-hw) - 0.13); add(-hw, r(-hw) - 0.08); add(-hw, r(-hw) - 0.012); add(-hw + 0.012, r(-hw));
  for (let i = 1; i <= 8; i++) { const x = lerp(-hw + 0.012, hw, i / 8); add(x, r(x)); }
  add(hw + 0.02, r(hw) + fl * 0.55); add(hw + 0.035, r(hw) + fl); add(hw + 0.035 + flW * 0.6, r(hw) + fl); add(hw + 0.035 + flW, r(hw) + fl * 0.6); add(hw + 0.035 + flW, r(hw) - 0.1); add(0.03, r(0) - 0.14); add(0.03, 0.2); add(0.07, 0.16); add(0.07, 0.001);
  const g = new THREE.LatheGeometry(p, 96); g.rotateZ(-Math.PI / 2); return g; // axis -> x
}
/** wheelset with its axle along x; left wheel (-x) and right wheel (+x), flanges inside. userData.set(slope, flange) rebuilds. */
export function wheelset({slope = 0, fl = 0.07, flW = 0.045, colL = C.teal, colR = C.org, dots = true} = {}) {
  const g = group(), spin = group(); g.add(spin);
  const mk = (col) => { const m = mesh(new THREE.BufferGeometry(), steel(col, {metalness: 0.35, roughness: 0.3, side: THREE.DoubleSide})); return m; };
  const L = mk(colL), Rr = mk(colR); L.position.x = -GAUGE / 2; Rr.position.x = GAUGE / 2; Rr.rotation.y = Math.PI; spin.add(L, Rr);
  const ax = cyl(0.075, 0.075, GAUGE + 0.35, steel(0xd5dbe6), 0, 0, 0); ax.rotation.z = Math.PI / 2; const mid = cyl(0.1, 0.1, 0.5, steel(0x8c97ab), 0, 0, 0); mid.rotation.z = Math.PI / 2; spin.add(ax, mid);
  if (dots) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) { const a = i * 2.0944; const d = cyl(0.045, 0.045, 0.03, mat(i ? 0xffffff : C.yel), s * (GAUGE / 2 + 0.035), Math.cos(a) * 0.25, Math.sin(a) * 0.25); d.rotation.z = Math.PI / 2; spin.add(d); }
  g.userData = {spin, L, R: Rr, set: (sl, f = fl, w = flW) => { L.geometry.dispose(); L.geometry = wheelGeo(sl, f, w); Rr.geometry = L.geometry; }}; g.userData.set(slope); return g;
}
const railShape = () => { const s = new THREE.Shape(); [[-0.09, 0], [0.09, 0], [0.09, 0.02], [0.018, 0.045], [0.018, 0.13], [0.038, 0.145], [0.038, 0.18], [0.028, 0.19], [-0.028, 0.19], [-0.038, 0.18], [-0.038, 0.145], [-0.018, 0.13], [-0.018, 0.045], [-0.09, 0.02]].forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); return s; };
export const RAILH = 0.19;
/** sweep the rail profile along ground points [[x,z],...] */
export function rail(pts, m = steel(0xaab4c4), y0 = 0.09) {
  const sh = railShape().getPoints(), n = pts.length, k = sh.length, pos = [], idx = [];
  pts.forEach((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(n - 1, i + 1)]; let dx = b[0] - a[0], dz = b[1] - a[1]; const l = Math.hypot(dx, dz); dx /= l; dz /= l; sh.forEach((q) => pos.push(p[0] - dz * q.x, y0 + q.y, p[1] + dx * q.x)); });
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < k; j++) { const a = i * k + j, b = i * k + ((j + 1) % k), c = a + k, d = b + k; idx.push(a, c, b, b, c, d); }
  let g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g = g.toNonIndexed(); g.computeVertexNormals(); m.side = THREE.DoubleSide; const o = mesh(g, m); o.frustumCulled = false; return o;
}
/** track whose centre line follows fn(u)->[x,z,heading], u in 0..len */
export function track(s, fn, len, {step = 0.62, rails = true, colL, colR, bed = true} = {}) {
  const N = 160, L = [], R = [], M = []; for (let i = 0; i <= N; i++) { const [x, z, h] = fn((i / N) * len); const nx = Math.cos(h), nz = -Math.sin(h); L.push([x - nx * GAUGE / 2, z - nz * GAUGE / 2]); R.push([x + nx * GAUGE / 2, z + nz * GAUGE / 2]); M.push([x, z]); }
  if (bed) { const b = ribbon(M, 2.9, mat(C.stone, {roughness: 1, clearcoat: 0}), 0.012); s.add(b); const n = Math.round(len * 90), im = new THREE.InstancedMesh(new THREE.DodecahedronGeometry(0.055, 0), mat(0xffffff, {roughness: 0.9, clearcoat: 0}), n); im.castShadow = im.receiveShadow = true; const q = new THREE.Object3D(), c = new THREE.Color();
    for (let i = 0; i < n; i++) { const [x, z, h] = fn(rnd(i) * len), o = (rnd(i + 0.3) - 0.5) * 2.95; q.position.set(x + Math.cos(h) * o, 0.025, z - Math.sin(h) * o); q.rotation.set(rnd(i + 0.1) * 6, rnd(i + 0.2) * 6, 0); q.scale.setScalar(0.6 + rnd(i + 0.5) * 0.9); q.updateMatrix(); im.setMatrixAt(i, q.matrix); im.setColorAt(i, c.setHex([0xb7a48f, 0x9c8d7d, 0xcbbba6, 0xa9998a][i % 4])); } im.frustumCulled = false; s.add(im); }
  for (let u = 0.2; u < len; u += step) { const [x, z, h] = fn(u); const t = box(2.3, 0.1, 0.24, mat(C.wood, {roughness: 0.75, clearcoat: 0.1}), x, 0.06, z, 0.03); t.rotation.y = h; s.add(t); }
  if (rails) s.add(rail(L, steel(colL ?? 0xaab4c4)), rail(R, steel(colR ?? 0xaab4c4)));
  return {L, R, M};
}
/** arc track: turns right (towards +x) while heading to -z. radius Rad, starts after straight length s0. heading h: rotation.y of a thing whose axle is x */
export const arcFn = (Rad, s0) => (u) => { if (u < s0) return [0, -u, 0]; const a = (u - s0) / Rad; return [Rad - Rad * Math.cos(a), -s0 - Rad * Math.sin(a), -a]; };

/** drives towards -z; userData.wh = [front L, front R, rear L, rear R] */
export function toyCar() {
  const g = group(), red = mat(C.red), dk = mat(0x23283c), wh = [];
  g.add(box(1.5, 0.42, 3.0, red, 0, 0.5, 0, 0.16), box(1.25, 0.5, 1.4, mat(0x9fd6f2, {roughness: 0.1}), 0, 0.92, 0.15, 0.18), box(1.28, 0.1, 1.3, red, 0, 1.2, 0.15, 0.05), box(1.56, 0.16, 0.2, mat(0xe6ebf2), 0, 0.38, -1.5, 0.06));
  for (const sx of [-1, 1]) g.add(ball(0.13, mat(0xfff3c0, {emissive: 0xffe08a, emissiveIntensity: 0.5}), sx * 0.52, 0.56, -1.47));
  for (const [x, z] of [[-0.82, -1], [0.82, -1], [-0.82, 1], [0.82, 1]]) { const w = group(); const ty = cyl(0.33, 0.33, 0.26, dk, 0, 0, 0); ty.rotation.z = Math.PI / 2; const hb = cyl(0.18, 0.18, 0.28, mat(C.yel), 0, 0, 0, 6); hb.rotation.z = Math.PI / 2; w.add(ty, hb); w.position.set(x, 0.33, z); w.rotation.order = 'YXZ'; g.add(w); wh.push(w); }
  g.userData = {wh}; return g;
}
