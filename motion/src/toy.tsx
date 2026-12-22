/**
 * Toy-3D story kit: helpers for "you + Gus" episodes that mix code-rendered three.js scenes (motion/three/)
 * with short animated character clips. All videos live in motion/public/hf/<name>.mp4 (not committed).
 */
import React from 'react';
import {AbsoluteFill, Img, OffthreadVideo, Sequence, staticFile, useCurrentFrame, interpolate, spring, Easing} from 'remotion';
import {FPS, INK, YEL, TEAL, RED, ORG, CREAM, OUTLINE, PAD, clamp, ease, layout, Seg} from './kit';

export const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping, stiffness: 170}});

const Shade: React.FC = () => <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(20,20,43,0.45) 0%, rgba(20,20,43,0) 20%, rgba(20,20,43,0) 68%, rgba(20,20,43,0.72) 100%)'}} />;

type ShotProps = {name: string; src: number; secs: number; from?: number; zoom?: [number, number]; origin?: string; shake?: boolean; fit?: boolean};
/**
 * One video shot. src = length of the file, secs = length of the shot on screen (seconds), from = start inside the file.
 * fit: always squeeze the whole file into the shot (used for 3D renders whose timing carries the story).
 */
export const Shot: React.FC<ShotProps> = ({name, src, secs, from = 0, zoom = [1.02, 1.07], origin = '50% 50%', shake, fit}) => {
  const f = useCurrentFrame();
  const left = src - from - 0.08;
  const rate = fit ? left / secs : Math.min(1, left / secs);
  const z = interpolate(f, [0, secs * FPS], zoom, clamp);
  const k = shake ? 1 : 0;
  return (
    <AbsoluteFill style={{overflow: 'hidden', background: INK}}>
      <AbsoluteFill style={{transform: `translate(${Math.sin(f * 2.1) * 6 * k}px, ${Math.cos(f * 1.7) * 5 * k}px) scale(${z})`, transformOrigin: origin}}>
        <OffthreadVideo src={staticFile(`hf/${name}.mp4`)} startFrom={Math.round(from * FPS)} playbackRate={rate} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
      </AbsoluteFill>
      <Shade />
    </AbsoluteFill>
  );
};

export const Still: React.FC<{name: string; secs: number; zoom?: [number, number]; origin?: string}> = ({name, secs, zoom = [1.04, 1.18], origin = '50% 50%'}) => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{overflow: 'hidden'}}>
      <Img src={staticFile(`hf/${name}.jpg`)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${interpolate(f, [0, secs * FPS], zoom, clamp)})`, transformOrigin: origin}} />
      <Shade />
    </AbsoluteFill>
  );
};

/** Hard cut to another shot at `at` seconds. */
export const Cut: React.FC<{at: number; children: React.ReactNode}> = ({at, children}) => <Sequence from={Math.round(at * FPS)}>{children}</Sequence>;

/** Big outlined word that pops in, may tilt and shake. */
export const Big: React.FC<{text: string; at: number; until?: number; y: number; x?: number; color?: string; size?: number; rot?: number; shake?: boolean}> = ({text, at, until, y, x = 540, color = YEL, size = 150, rot = 0, shake}) => {
  const f = useCurrentFrame();
  if (f < at || (until !== undefined && f > until)) return null;
  const s = shake ? Math.sin(f * 2.7) * 7 : 0;
  return <div style={{position: 'absolute', left: x + s, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${sp(f, at, 9)})`, fontFamily: 'B8', fontSize: size, lineHeight: 1, color, whiteSpace: 'nowrap', textShadow: OUTLINE(5)}}>{text}</div>;
};

/** Small label with a pointer dot, to name a part of the picture. */
export const Tag: React.FC<{text: string; x: number; y: number; at: number; until?: number; bg?: string; color?: string; size?: number; dot?: [number, number]}> = ({text, x, y, at, until, bg = INK, color = '#fff', size = 44, dot}) => {
  const f = useCurrentFrame();
  if (f < at || (until !== undefined && f > until)) return null;
  const s = sp(f, at, 12);
  return (
    <>
      {dot && (
        <svg width={1080} height={1920} style={{position: 'absolute', left: 0, top: 0}}>
          <line x1={x} y1={y} x2={x + (dot[0] - x) * s} y2={y + (dot[1] - y) * s} stroke={INK} strokeWidth={16} strokeLinecap="round" />
          <line x1={x} y1={y} x2={x + (dot[0] - x) * s} y2={y + (dot[1] - y) * s} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          <circle cx={dot[0]} cy={dot[1]} r={16 * s} fill={bg} stroke="#fff" strokeWidth={6} />
        </svg>
      )}
      <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, background: bg, color, fontFamily: 'B8', fontSize: size, lineHeight: 1.05, padding: '10px 28px 12px', borderRadius: 24, border: '5px solid #fff', boxShadow: `0 8px 0 ${INK}`, whiteSpace: 'pre', textAlign: 'center'}}>{text}</div>
    </>
  );
};

/** Rubber stamp: "STRIKE ONE" etc. */
export const Stamp: React.FC<{text: string; at: number; y?: number; color?: string}> = ({text, at, y = 620, color = RED}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const k = interpolate(f, [at, at + 6], [2.2, 1], {...clamp, easing: Easing.in(Easing.quad)});
  return <div style={{position: 'absolute', left: 540, top: y, transform: `translate(-50%,-50%) rotate(-9deg) scale(${k})`, opacity: interpolate(f, [at, at + 4], [0, 1], clamp), fontFamily: 'B8', fontSize: 130, lineHeight: 1, color: '#fff', background: color, border: '10px solid #fff', borderRadius: 26, padding: '14px 44px 22px', boxShadow: `0 12px 0 ${INK}`, whiteSpace: 'nowrap'}}>{text}</div>;
};

/** Pinned title in a black box plus a small HUD: a meter, a clock and strike boxes. */
export type Hud = {meter: number; clock?: string; strikes?: number};
export const makeOverlay = (segs: Seg[], a: string, b: string, meterName: string, hud: Record<string, Hud>): React.FC => () => {
  const f = useCurrentFrame();
  const {starts, lens} = layout(segs);
  let i = starts.findIndex((s, k) => f < s + lens[k]);
  if (i < 0) i = starts.length - 1;
  const cur = hud[segs[i].id], prev = hud[segs[Math.max(0, i - 1)].id], t = f - starts[i];
  const v = interpolate(t, [0, 22], [prev.meter, cur.meter], {...clamp, easing: ease});
  const jit = v > 0.65 ? Math.sin(f * 2.3) * 0.03 : 0;
  const col = v > 0.65 ? RED : v > 0.35 ? ORG : TEAL;
  const newStrike = (cur.strikes ?? 0) > (prev.strikes ?? 0);
  const box: React.CSSProperties = {background: CREAM, border: `5px solid ${INK}`, borderRadius: 18, boxShadow: `0 6px 0 ${INK}`, fontFamily: 'B8', color: INK, height: 62, boxSizing: 'border-box', display: 'flex', alignItems: 'center', padding: '0 18px'};
  return (
    <>
      <div style={{position: 'absolute', top: 92, left: 0, right: 0, textAlign: 'center', fontFamily: 'B8', fontSize: 68, lineHeight: 1.12, color: '#fff'}}>
        <div><span style={{background: '#0b0b18', padding: '2px 26px 8px', borderRadius: 16}}>{a}</span></div>
        <div style={{marginTop: 4}}><span style={{background: '#0b0b18', padding: '2px 26px 8px', borderRadius: 16, color: YEL}}>{b}</span></div>
      </div>
      <div style={{position: 'absolute', top: 276, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 14, transform: 'scale(1.18)', transformOrigin: '50% 0'}}>
        <div style={{...box, gap: 14, fontSize: 30}}>{meterName}
          <div style={{width: 190, height: 26, background: '#d9d2bf', borderRadius: 13, border: `3px solid ${INK}`, overflow: 'hidden'}}><div style={{width: `${Math.max(3, Math.min(100, (v + jit) * 100))}%`, height: '100%', background: col}} /></div>
        </div>
        {cur.clock && <div style={{...box, fontSize: 34, background: cur.clock === prev.clock ? CREAM : interpolate(t, [0, 40], [1, 0], clamp) > 0.02 ? YEL : CREAM}}>{cur.clock}</div>}
        {cur.strikes !== undefined && (
          <div style={{...box, gap: 8}}>{[1, 2, 3].map((n) => {
            const on = n <= (cur.strikes ?? 0) && !(newStrike && n === cur.strikes && t < lens[i] * 0.78);
            return <span key={n} style={{width: 32, height: 32, borderRadius: 8, border: `4px solid ${INK}`, background: on ? RED : '#fff', color: '#fff', fontSize: 28, lineHeight: '22px', textAlign: 'center'}}>{on ? '✕' : ''}</span>;
          })}</div>
        )}
      </div>
    </>
  );
};

/** seconds a scene stays on screen */
export const secsOf = (segs: Seg[]) => Object.fromEntries(segs.map((s, i) => [s.id, s.dur + PAD + (i === 0 ? 0.27 : 0) + (i === segs.length - 1 ? 0.67 : 0)])) as Record<string, number>;
/** second (inside the scene) at which the n-th occurrence of a phrase starts, estimated like the captions do */
export const when = (seg: Seg, phrase: string) => {
  const i = seg.say.toLowerCase().indexOf(phrase.toLowerCase());
  if (i < 0) throw new Error(`"${phrase}" not in ${seg.id}`);
  if (seg.words) return seg.words[seg.say.slice(0, i).split(' ').length - 1][0];
  return (i / (seg.say.length + 1)) * seg.dur;
};
