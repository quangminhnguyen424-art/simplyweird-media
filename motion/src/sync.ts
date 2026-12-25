/** Word-synced cues. timing.json segments may carry "words": [[start, end], ...] in seconds (from motion/voice.py). */
import {FPS, LEAD, Seg} from './kit';

export type SegW = Seg & {words?: number[][]};

export const wordTimes = (s: SegW): number[][] => {
  const words = s.say.split(' ');
  if (s.words && s.words.length === words.length) return s.words;
  const total = words.reduce((a, w) => a + w.length + 1, 0);
  let acc = 0;
  return words.map((w) => { const a = (acc / total) * s.dur; acc += w.length + 1; return [a, (acc / total) * s.dur]; });
};

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, '');

/** Frame (inside the scene) at which the nth occurrence of a word starts. The first scene runs LEAD frames ahead of the voice. */
export const makeCue = (segs: SegW[]) => (id: string, word: string, nth = 0) => {
  const i = segs.findIndex((s) => s.id === id);
  if (i < 0) throw new Error('cue: no scene ' + id);
  const words = segs[i].say.split(' ').map(norm);
  let n = -1;
  const k = words.findIndex((w) => w === norm(word) && ++n === nth);
  if (k < 0) throw new Error(`cue: "${word}" #${nth} not in scene ${id}`);
  return Math.round(wordTimes(segs[i])[k][0] * FPS) + (i === 0 ? LEAD : 0);
};
