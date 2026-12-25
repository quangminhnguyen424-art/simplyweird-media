// Shared film plumbing for a build-up Short: word lookup, shots, sound cues, labels.
import {clamp, spring, chunkWords} from './core.js';
export const makeFilm = (st, words, {zoom = {}, z0 = 1.15, reset, ...opt} = {}) => {
  const O = st.o, chunks = chunkWords(words), shots = [], sfx = [], hum = [];
  const norm = (s) => s.toLowerCase().replace(/[^a-z'-]/g, '');
  /** L(line, 'word', n): start of the n-th time a word is said in that script line; without a word: start of the line. */
  const L = (l, w, n = 1) => { const m = words.filter((x) => x.l === l && (!w || norm(x.w) === w)); if (!m[n - 1]) throw new Error(`line ${l}: word not found: ${w} #${n}`); return m[n - 1].s; };
  const duration = +(words[words.length - 1].e + (opt.tail ?? 0.12)).toFixed(2);
  const mv0 = st.move.bind(st); let Z = 1;
  st.move = (a, b, k, shake, t) => mv0({...a, fov: (a.fov || 36) * Z}, {...b, fov: (b.fov || a.fov || 36) * Z}, k, shake, t);
  const shot = (name, start, run) => shots.push({name, at: Math.max(0, start), run});
  const fx = (t, name, gain = 0.6) => sfx.push({t: Math.max(0, +t.toFixed(3)), name, gain});
  const label = (s, k0, t, y, obj, off, size) => { const q = clamp(spring(t, k0, 2.3, 9), 0, 1.2); if (q > 0.01) O.callout(s, 540, y, obj && st.px(obj, off), q, size); };
  const badge = (s, x, y, size, k0, t, o = {}) => { const q = clamp(spring(t, k0, 2.4, 8), 0, 1.25); if (q > 0.01) O.text(s, x, y, size, {...o, scale: q}); };
  const done = () => {
    shots.sort((a, b) => a.at - b.at);
    const frame = (t) => { let i = shots.length - 1; while (i > 0 && shots[i].at > t) i--; st.cam.up.set(0, 1, 0); reset(t, shots[i].name); Z = zoom[shots[i].name] || z0; shots[i].run(t, shots[i].at, shots[i + 1]?.at ?? duration); O.captions(words, chunks, t, 1440); };
    return {duration, shots, sfx, hum, frame};
  };
  return {O, L, duration, shot, fx, hum, label, badge, done};
};
