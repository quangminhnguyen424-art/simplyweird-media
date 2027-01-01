/**
 * "What if X never stopped..." number-ladder kit (full-frame 3D stills and clips, giant live number on top).
 * An episode passes a list of scenes; every cue (shot cut, label, overlay) is tied to a spoken phrase through the
 * per-word times that motion/align.py writes into timing.json, so re-voicing never breaks the sync.
 */
import React from 'react';
import {AbsoluteFill, Sequence, Img, OffthreadVideo, staticFile, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, YEL, OUTLINE, clamp, ease, layout, Seg} from './kit';

export type Word = {w: string; s: number; e: number};
export type LSeg = Seg & {words: Word[]};

const norm = (s: string) => s.toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/\s+/g, ' ').trim();
/** Frame (inside the scene) at which `phrase` starts being spoken. '' = scene start. */
export const cue = (seg: LSeg, phrase = '', off = 0) => {
  if (!phrase) return Math.round(off * FPS);
  const p = norm(phrase).split(' ');
  const ws = seg.words.map((w) => norm(w.w));
  for (let i = 0; i <= ws.length - p.length; i++) if (p.every((x, k) => ws[i + k] === x)) return Math.round((seg.words[i].s + off) * FPS);
  throw new Error(`cue "${phrase}" not found in scene ${seg.id}`);
};

/** One picture on screen. z = zoom from/to, x/y = focus point in % of the picture. */
export type Shot = {src: string; on?: string; off?: number; z?: [number, number]; x?: number; y?: number; from?: number; rate?: number; shake?: number};
const Picture: React.FC<{shot: Shot; len: number}> = ({shot, len}) => {
  const f = useCurrentFrame();
  const [z0, z1] = shot.z ?? [1.02, 1.1];
  const punch = interpolate(f, [0, 7], [0.07, 0], {...clamp, easing: ease});
  const z = interpolate(f, [0, len], [z0, z1], clamp) + punch;
  const k = shot.shake ?? 0;
  const style: React.CSSProperties = {width: 1080, height: 1920, objectFit: 'cover'};
  return (
    <AbsoluteFill style={{transformOrigin: `${shot.x ?? 50}% ${shot.y ?? 50}%`, transform: `translate(${Math.sin(f * 2.1) * k}px, ${Math.cos(f * 2.7) * k}px) scale(${z})`}}>
      {shot.src.endsWith('.mp4')
        ? <OffthreadVideo src={staticFile(shot.src)} startFrom={Math.round((shot.from ?? 0) * FPS)} playbackRate={shot.rate ?? 1} muted style={style} />
        : <Img src={staticFile(shot.src)} style={style} />}
    </AbsoluteFill>
  );
};

/** Captions: short phrases that never run over a sentence end; the spoken word is yellow. */
const Captions: React.FC<{words: Word[]; top: number; lead: number}> = ({words, top, lead}) => {
  const f = useCurrentFrame() - lead; const t = f / FPS;
  const chunks: Word[][] = [[]];
  words.forEach((w) => {
    const c = chunks[chunks.length - 1];
    if (c.length && (/[.?!,]$/.test(c[c.length - 1].w) || c.length >= 4 || c.map((x) => x.w).join(' ').length + w.w.length > 21)) chunks.push([w]); else c.push(w);
  });
  let i = chunks.findIndex((c, k) => t < (chunks[k + 1]?.[0].s ?? Infinity));
  if (i < 0) i = 0;
  const c = chunks[i];
  const p = spring({frame: f - Math.round(c[0].s * FPS) + 2, fps: FPS, config: {damping: 13, stiffness: 240}});
  return (
    <div style={{position: 'absolute', left: 50, right: 50, top, textAlign: 'center', fontFamily: 'B8', fontSize: 88, lineHeight: 1.05, transform: `scale(${0.82 + 0.18 * p})`}}>
      {c.map((w, k) => {
        const cur = t >= w.s && t < (c[k + 1]?.s ?? Infinity);
        return <span key={k} style={{display: 'inline-block', margin: '0 11px', color: cur ? YEL : '#fff', textShadow: OUTLINE(5)}}>{w.w}</span>;
      })}
    </div>
  );
};

/** Label chip that pops in on a phrase. */
export const Chip: React.FC<{text: string; at: number; until?: number; x?: number; y?: number; bg?: string; color?: string; size?: number; rot?: number}> = ({text, at, until = 1e9, x = 540, y = 480, bg = '#fff', color = INK, size = 56, rot = 0}) => {
  const f = useCurrentFrame();
  if (f < at || f > until) return null;
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10, stiffness: 190}});
  return <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, background: bg, color, border: `7px solid ${INK}`, borderRadius: 22, padding: '4px 30px', fontFamily: 'B8', fontSize: size, whiteSpace: 'nowrap', boxShadow: `0 9px 0 ${INK}`}}>{text}</div>;
};

/** Block arrow drawn with an ink outline; grows from tail to tip. */
export const PushArrow: React.FC<{x: number; y: number; len: number; dir?: 'left' | 'right' | 'up' | 'down'; at: number; color?: string; w?: number}> = ({x, y, len, dir = 'left', at, color = '#FF4040', w = 46}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const p = interpolate(f, [at, at + 8], [0, 1], {...clamp, easing: ease});
  const pulse = Math.sin((f - at) / 3.2) * 9;
  const L = len * p; const h = w * 1.05;
  const rot = {left: 180, right: 0, up: -90, down: 90}[dir];
  return (
    <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
      <g transform={`translate(${x} ${y}) rotate(${rot}) translate(${pulse} 0)`}>
        <path d={`M ${-L} ${-w / 2} L ${-h} ${-w / 2} L ${-h} ${-h} L 0 0 L ${-h} ${h} L ${-h} ${w / 2} L ${-L} ${w / 2} Z`} fill={color} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      </g>
    </svg>
  );
};

export type LScene = {
  shots: Shot[];
  hud?: React.ReactNode;
  over?: React.FC<{seg: LSeg; len: number}>;
};

export const flash = (f: number, at: number, n = 6) => (f < at ? 0 : interpolate(f, [at, at + n], [1, 0], clamp));
export const rnd = (k: string, a: number, b: number) => a + random(k) * (b - a);

const fontCss = `
@font-face{font-family:'B8';src:url('${staticFile('baloo800.woff2')}') format('woff2');font-weight:800}
@font-face{font-family:'B6';src:url('${staticFile('baloo600.woff2')}') format('woff2');font-weight:600}`;

const Scene: React.FC<{seg: LSeg; sc: LScene; len: number; lead: number; capTop: number}> = ({seg, sc, len, lead, capTop}) => {
  const f = useCurrentFrame();
  const starts = sc.shots.map((s, i) => (i === 0 ? 0 : lead + cue(seg, s.on, s.off)));
  const Over = sc.over;
  const cut = starts.filter((s) => s <= f).pop() ?? 0;
  return (
    <AbsoluteFill>
      {sc.shots.map((s, i) => {
        const a = starts[i], b = starts[i + 1] ?? len;
        return <Sequence key={i} from={a} durationInFrames={Math.max(1, b - a)}><Picture shot={s} len={b - a} /></Sequence>;
      })}
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,20,43,.5) 0%, rgba(20,20,43,0) 26%, rgba(20,20,43,0) 66%, rgba(20,20,43,.62) 100%)'}} />
      <AbsoluteFill style={{background: '#fff', opacity: lead ? 0 : 0.45 * flash(f, cut, 4)}} />
      <Sequence from={lead}>
        {Over ? <Over seg={seg} len={len} /> : null}
      </Sequence>
      <Captions words={seg.words} top={capTop} lead={lead} />
    </AbsoluteFill>
  );
};

/** Whole episode. `Hud` sits above every scene and gets the global frame plus the scene starts. */
export const LadderEpisode: React.FC<{segs: LSeg[]; scenes: Record<string, LScene>; Hud: React.FC<{starts: number[]}>; Overlay?: React.FC<{starts: number[]; total: number}>; capTop?: number}> = ({segs, scenes, Hud, Overlay, capTop = 1440}) => {
  const f = useCurrentFrame();
  const {lens, starts, total} = layout(segs);
  return (
    <AbsoluteFill style={{background: INK}}>
      <style>{fontCss}</style>
      {segs.map((s, i) => {
        const first = i === 0, last = i === segs.length - 1;
        const len = lens[i] + (first ? starts[0] : 0) + (last ? total - starts[i] - lens[i] : 0);
        if (!scenes[s.id]) throw new Error('No scene for ' + s.id);
        return <Sequence key={s.id} from={first ? 0 : starts[i]} durationInFrames={len}><Scene seg={s} sc={scenes[s.id]} len={len} lead={first ? starts[0] : 0} capTop={capTop} /></Sequence>;
      })}
      {Overlay ? <Overlay starts={starts} total={total} /> : null}
      <Hud starts={starts} />
      <div style={{position: 'absolute', bottom: 0, left: 0, height: 12, width: `${(f / total) * 100}%`, background: YEL}} />
    </AbsoluteFill>
  );
};
