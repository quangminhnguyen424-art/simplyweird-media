import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, YEL, TEAL, RED, CREAM, clamp, ease, Pill, SceneMap} from '../../kit';
import timing from './timing.json';

// Zack D Films style (recipe 2Z): "what happens if" hook, second-person deadpan, x-ray cutaway look, a new shot every 1.5-3 s.
// Pictures are code (this session cannot download Higgsfield results). Anatomy is simplified but placed right:
// nose and mouth lead to the pharynx (back of throat), then the trachea (windpipe) down to the lungs.
export const title = 'what happens if you hold in a sneeze';
export const segs = timing;

const BG = '#06122B', GLOW = '#5FE3FF', SKIN = '#8FB8FF';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const mix = (c1: number[], c2: number[], t: number) => `rgb(${c1.map((v, i) => Math.round(v + (c2[i] - v) * t)).join(',')})`;

/* ---------- the body: one x-ray drawing, filmed by a moving camera ---------- */

const HEAD = 'M 380 1250 C 360 1050 300 900 320 720 C 340 520 430 430 540 430 C 650 430 700 500 705 600 L 715 650 L 790 745 L 725 775 L 738 805 L 722 830 L 735 860 C 725 905 700 925 650 935 C 610 945 600 960 605 1000 L 620 1250';
const TORSO = 'M 380 1250 C 300 1290 220 1320 190 1400 L 150 2300 M 620 1250 C 700 1290 800 1310 840 1400 L 880 2300';
const NOSE_AIR = 'M 745 765 L 650 752 L 565 752 C 545 760 540 790 540 830';
const MOUTH_AIR = 'M 725 818 L 640 822 L 560 828 C 545 832 540 835 540 840';
const THROAT = 'M 540 830 L 538 960 L 545 1500';
const BRONCHI = 'M 545 1500 C 520 1530 470 1540 440 1580 M 545 1500 C 570 1530 620 1540 650 1580';

type Cam = {cx: number; cy: number; s: number};
const Body: React.FC<{cam: Cam; press?: number; lungs?: number; doors?: number; swell?: number; hand?: number; flash?: number; elbow?: number; leak?: number}> = ({cam, press = 0, lungs = 1, doors = 0, swell = 0, hand = 0, flash = 0, elbow = 0, leak = 0}) => {
  const f = useCurrentFrame();
  const air = mix([95, 227, 255], [255, 70, 70], press);
  const w = 26 + press * 18;
  return (
    <svg width={1080} height={1920} style={{position: 'absolute'}}>
      <defs>
        <radialGradient id="lung" cx="50%" cy="40%"><stop offset="0%" stopColor="#3A6BD9" stopOpacity={0.6} /><stop offset="100%" stopColor="#1B3170" stopOpacity={0.35} /></radialGradient>
      </defs>
      <g transform={`translate(540 760) scale(${cam.s}) translate(${-cam.cx} ${-cam.cy})`}>
        <path d={HEAD} fill="rgba(143,184,255,0.08)" stroke={SKIN} strokeWidth={6} opacity={0.9} />
        <path d={TORSO} fill="none" stroke={SKIN} strokeWidth={6} opacity={0.7} />
        {swell > 0 && [[-1, 560], [1, 560]].map(([d]) => (
          <path key={d} d={d < 0 ? `M 372 1000 Q ${372 - 130 * swell} 1110 382 1230` : `M 606 1000 Q ${606 + 130 * swell} 1110 618 1230`} fill="rgba(255,120,120,0.4)" stroke="#FF8A8A" strokeWidth={6} />
        ))}
        <ellipse cx={430} cy={1720} rx={150 * lungs} ry={260 * lungs} fill="url(#lung)" stroke={SKIN} strokeWidth={5} />
        <ellipse cx={660} cy={1720} rx={140 * lungs} ry={250 * lungs} fill="url(#lung)" stroke={SKIN} strokeWidth={5} />
        {/* glow = wide faint strokes under the airway (an SVG blur filter on this zoomed layer made Chrome tile some frames) */}
        <g>
          {[NOSE_AIR, MOUTH_AIR, THROAT, BRONCHI].map((d, i) => <path key={'g' + i} d={d} fill="none" stroke={air} strokeWidth={w + 34 + press * 30} strokeLinecap="round" opacity={0.16} />)}
          {[NOSE_AIR, MOUTH_AIR, THROAT, BRONCHI].map((d, i) => <path key={'h' + i} d={d} fill="none" stroke={air} strokeWidth={w + 14 + press * 12} strokeLinecap="round" opacity={0.22} />)}
          {[NOSE_AIR, MOUTH_AIR, THROAT, BRONCHI].map((d, i) => <path key={i} d={d} fill="none" stroke={air} strokeWidth={w} strokeLinecap="round" opacity={0.85} />)}
          {/* cartilage rings on the windpipe */}
          {Array.from({length: 12}, (_, i) => <line key={i} x1={510} y1={1000 + i * 40} x2={572} y2={1000 + i * 40} stroke={BG} strokeWidth={6} opacity={0.6} />)}
        </g>
        {/* air particles pushed up from the lungs */}
        {press > 0.05 && Array.from({length: 18}, (_, i) => {
          const t = ((f * (1.5 + press * 2) + i * 37) % 600) / 600;
          const y = 1480 - t * 640;
          return <circle key={i} cx={540 + Math.sin(i * 7 + f / 6) * (10 + press * 8)} cy={y} r={6 + press * 4} fill="#fff" opacity={0.7} />;
        })}
        {doors > 0 && [[760, 760], [742, 818]].map(([x, y]) => (
          <g key={y} transform={`translate(${x} ${y}) scale(${doors})`}>
            <rect x={-30} y={-26} width={60} height={52} rx={10} fill={RED} stroke="#fff" strokeWidth={5} />
            <path d="M -14 -12 L 14 12 M 14 -12 L -14 12" stroke="#fff" strokeWidth={7} strokeLinecap="round" />
          </g>
        ))}
        {hand > 0 && (
          <g transform={`translate(${880 - 120 * hand} 760)`}>
            <rect x={-20} y={-70} width={150} height={48} rx={24} fill="#F2C9A0" stroke={INK} strokeWidth={5} />
            <rect x={-20} y={22} width={150} height={48} rx={24} fill="#F2C9A0" stroke={INK} strokeWidth={5} />
            <rect x={90} y={-60} width={200} height={130} rx={50} fill="#F2C9A0" stroke={INK} strokeWidth={5} />
          </g>
        )}
        {elbow > 0 && (
          <path d={`M 1100 1500 Q ${900 - 120 * elbow} ${1100} ${820 - 60 * elbow} ${820}`} fill="none" stroke="#E7B98E" strokeWidth={110} strokeLinecap="round" opacity={0.95} />
        )}
        {leak > 0 && Array.from({length: 10}, (_, i) => {
          const t = ((f * 2 + i * 23) % 120) / 120;
          return <circle key={i} cx={560 + t * 60 * (i % 2 ? 1 : -1) * 1.6} cy={1050 + (i % 5) * 30 - t * 40} r={8} fill="#FFB3B3" opacity={(1 - t) * leak} />;
        })}
        {flash > 0 && <circle cx={545} cy={1060} r={40 + 160 * (1 - flash)} fill="none" stroke={RED} strokeWidth={14} opacity={flash} />}
      </g>
    </svg>
  );
};

const Dark: React.FC<{children?: React.ReactNode; tint?: string}> = ({children, tint = BG}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 40%, #0F2A5C 0%, ${tint} 70%)`}}>{children}</AbsoluteFill>
);

const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = '#fff', size = 140}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${sp(f, at, 9)})`, textShadow: `0 8px 30px rgba(0,0,0,0.8)`}}>{text}</div>
  );
};

/** Small corner label, the only words on screen besides captions. */
const Tag: React.FC<{text: string; at: number; y?: number; color?: string}> = ({text, at, y = 330, color = GLOW}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', left: 60, top: y, fontFamily: 'B8', fontSize: 40, color, letterSpacing: 2, opacity: lerp(f, at, at + 8, 0, 1), borderLeft: `8px solid ${color}`, paddingLeft: 18}}>{text}</div>
  );
};

/* ---------- scenes (camera cuts every 1.5-3 s) ---------- */

const FACE: Cam = {cx: 640, cy: 720, s: 1.9};
const HEADCAM: Cam = {cx: 560, cy: 820, s: 1.1};
const WIDE: Cam = {cx: 540, cy: 1250, s: 0.62};
const NECK: Cam = {cx: 545, cy: 1060, s: 2.0};

const pick = (f: number, cuts: [number, Cam][]) => {
  let c = cuts[0][1];
  for (const [at, cam] of cuts) if (f >= at) c = cam;
  const last = cuts.filter(([at]) => f >= at).pop()?.[0] ?? 0;
  const push = 1 + Math.min(1, (f - last) / 90) * 0.06; // slow push-in on every shot
  return {...c, s: c.s * push};
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark>
      <Body cam={pick(f, [[0, FACE]])} />
      {Array.from({length: 14}, (_, i) => <div key={i} style={{position: 'absolute', left: 760 + ((i * 53) % 260), top: 600 + ((i * 97 + f * 3) % 300), width: 10, height: 10, borderRadius: 5, background: YEL, opacity: 0.8}} />)}
    </Dark>
  );
};

const Pinch: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark>
      <Body cam={pick(f, [[0, HEADCAM], [50, FACE]])} hand={lerp(f, 40, 60, 0, 1)} doors={f > 70 ? sp(f, 70) : 0} />
      <Tag text="NOSE: CLOSED" at={55} />
      <Tag text="MOUTH: CLOSED" at={75} y={390} />
    </Dark>
  );
};

const Squeeze: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark>
      <Body cam={pick(f, [[0, WIDE], [70, HEADCAM]])} lungs={lerp(f, 10, 60, 1, 0.86)} press={lerp(f, 20, 110, 0, 0.45)} doors={1} hand={1} />
      <Tag text="LUNGS SQUEEZE" at={12} />
      {f > 100 && f < 112 && <AbsoluteFill style={{background: '#fff', opacity: (112 - f) / 12 * 0.5}} />}
    </Dark>
  );
};

const Pressure: React.FC = () => {
  const f = useCurrentFrame();
  const p = lerp(f, 0, 180, 0.45, 1);
  const n = Math.round(lerp(f, 60, 190, 1, 20));
  return (
    <Dark tint="#1A0610">
      <Body cam={pick(f, [[0, HEADCAM], [80, NECK], [150, {cx: 600, cy: 800, s: 1.6}]])} press={p} doors={1} hand={1} />
      <Tag text="AIRWAY PRESSURE" at={6} color="#FF8A8A" />
      {f > 60 && <div style={{position: 'absolute', left: 60, top: 400, fontFamily: 'B8', fontSize: 150, color: '#FF6B6B', textShadow: '0 0 40px rgba(255,60,60,0.8)'}}>{n}×</div>}
    </Dark>
  );
};

const Usually: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark>
      <Body cam={pick(f, [[0, {cx: 560, cy: 900, s: 0.9}]])} press={lerp(f, 0, 30, 0.6, 0)} />
      <Big text="✓ usually fine" at={8} y={1180} color={TEAL} size={90} />
    </Dark>
  );
};

/** A car on a night road, pollen in the air: the 2023 case (driving, hay fever). */
const Driver: React.FC = () => {
  const f = useCurrentFrame();
  const z = f < 80 ? 1 : 1.5;
  return (
    <AbsoluteFill style={{background: 'linear-gradient(180deg, #0B1A3A, #22355F)', overflow: 'hidden'}}>
      <div style={{position: 'absolute', inset: 0, transform: `scale(${z * (1 + (f % 80) / 1600)})`, transformOrigin: '50% 60%'}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 1050, height: 400, background: '#1A1F2E'}} />
        {Array.from({length: 8}, (_, i) => <div key={i} style={{position: 'absolute', top: 1230, left: ((i * 180 - f * 18) % 1440 + 1440) % 1440 - 180, width: 110, height: 16, background: YEL, borderRadius: 8}} />)}
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <g transform={`translate(180 ${880 + Math.sin(f / 3) * 3})`}>
            <path d="M 40 180 L 80 90 Q 110 40 200 40 L 440 40 Q 520 40 570 100 L 660 130 Q 720 140 720 190 L 720 230 L 40 230 Z" fill="#E84855" stroke="#fff" strokeWidth={6} />
            <path d="M 120 100 Q 140 60 200 60 L 300 60 L 300 120 L 110 120 Z" fill="#9FD8FF" opacity={0.8} />
            <path d="M 320 60 L 440 60 Q 500 60 540 120 L 320 120 Z" fill="#9FD8FF" opacity={0.8} />
            <circle cx={200} cy={232} r={58} fill="#111" stroke="#fff" strokeWidth={6} />
            <circle cx={570} cy={232} r={58} fill="#111" stroke="#fff" strokeWidth={6} />
            <circle cx={240} cy={95} r={28} fill="#F2C9A0" />
          </g>
          {Array.from({length: 26}, (_, i) => <circle key={i} cx={((i * 131 - f * 6) % 1080 + 1080) % 1080} cy={500 + ((i * 89) % 500) + Math.sin(f / 10 + i) * 20} r={7} fill={YEL} opacity={0.75} />)}
        </svg>
      </div>
      <Tag text="2023 · SCOTLAND" at={4} color={YEL} />
      <Tag text="HAY FEVER" at={60} y={390} color={YEL} />
    </AbsoluteFill>
  );
};

const Pop: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark tint="#1A0610">
      <Body cam={pick(f, [[0, NECK], [60, {cx: 545, cy: 1000, s: 1.2}]])} press={0.8} flash={f < 30 ? 1 - f / 30 : 0} swell={lerp(f, 40, 90, 0, 1)} />
      <Big text="SHARP PAIN" at={4} y={420} color="#FF6B6B" size={130} />
      <Tag text="NECK SWELLING" at={70} color="#FF8A8A" />
      {f > 96 && Array.from({length: 6}, (_, i) => <div key={i} style={{position: 'absolute', left: 300 + (i % 3) * 200 + Math.sin(f + i) * 10, top: 980 + Math.floor(i / 3) * 140, fontFamily: 'B8', fontSize: 40, color: YEL, opacity: (f + i * 5) % 12 < 6 ? 1 : 0.3}}>crk</div>)}
    </Dark>
  );
};

/** CT slice of the windpipe: C-shaped cartilage ring, a tiny tear, air bubbles escaping into the neck. */
const Hole: React.FC = () => {
  const f = useCurrentFrame();
  const z = f < 90 ? 1 : 1.5;
  const s = z * (1 + Math.min(1, (f % 90) / 90) * 0.06);
  return (
    <AbsoluteFill style={{background: '#000'}}>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(540 820) scale(${s})`}>
          <circle r={360} fill="#1E1E1E" stroke="#555" strokeWidth={4} />
          <circle r={360} fill="none" stroke="#2C2C2C" strokeWidth={60} opacity={0.6} />
          <path d="M -140 90 A 170 170 0 1 1 140 90" fill="none" stroke="#DADADA" strokeWidth={34} strokeLinecap="round" />
          <path d="M -140 90 Q 0 140 140 90" fill="none" stroke="#9A9A9A" strokeWidth={16} />
          <circle r={130} fill="#050505" />
          {f > 40 && <circle cx={95} cy={-115} r={10 + 3 * Math.sin(f / 4)} fill={RED} />}
          {f > 110 && Array.from({length: 12}, (_, i) => {
            const t = ((f * 1.5 + i * 19) % 150) / 150;
            return <circle key={i} cx={110 + t * 220 * Math.cos(i)} cy={-130 - t * 200 * Math.abs(Math.sin(i + 1))} r={10 - t * 4} fill="#111" stroke="#bbb" strokeWidth={3} opacity={1 - t} />;
          })}
        </g>
      </svg>
      <div style={{position: 'absolute', left: 60, top: 300, fontFamily: 'B6', fontSize: 34, color: '#9AA', letterSpacing: 3}}>CT · NECK · AXIAL</div>
      {f > 50 && <Pill text="≈ 2 mm hole" x={800} y={460} at={50} bg={RED} size={44} />}
      <Tag text="AIR LEAKING INTO NECK" at={115} y={1300} color="#FF8A8A" />
    </AbsoluteFill>
  );
};

/** Two cases on two cards: 2018 England (back of throat), 2023 Scotland (windpipe). */
const First: React.FC = () => {
  const f = useCurrentFrame();
  const card = (y: number, year: string, place: string, spot: string, at: number, mark: [number, number]) => (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, height: 470, background: '#0D1E44', border: `4px solid ${GLOW}`, borderRadius: 30, overflow: 'hidden', transform: `scale(${f < at ? 0 : sp(f, at, 12)})`}}>
      <svg width={960} height={470} style={{position: 'absolute'}}>
        <g transform="translate(60 -150) scale(0.5)">
          <path d={HEAD} fill="rgba(143,184,255,0.08)" stroke={SKIN} strokeWidth={8} />
          {[NOSE_AIR, MOUTH_AIR, THROAT].map((d, i) => <path key={i} d={d} fill="none" stroke={GLOW} strokeWidth={22} strokeLinecap="round" opacity={0.8} />)}
          <circle cx={mark[0]} cy={mark[1]} r={34 + 6 * Math.sin(f / 5)} fill="none" stroke={RED} strokeWidth={12} />
        </g>
      </svg>
      <div style={{position: 'absolute', left: 520, top: 70, fontFamily: 'B8', fontSize: 100, color: '#fff'}}>{year}</div>
      <div style={{position: 'absolute', left: 520, top: 200, fontFamily: 'B6', fontSize: 44, color: GLOW}}>{place}</div>
      <div style={{position: 'absolute', left: 520, top: 270, fontFamily: 'B8', fontSize: 46, color: '#FF8A8A', width: 400}}>{spot}</div>
    </div>
  );
  return (
    <Dark>
      {card(330, '2023', 'Scotland', 'windpipe', 0, [545, 1060])}
      {card(860, '2018', 'England', 'back of throat', 70, [542, 880])}
    </Dark>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Dark>
      <Body cam={pick(f, [[0, HEADCAM], [70, FACE]])} elbow={lerp(f, 20, 55, 0, 1)} press={f > 60 ? lerp(f, 60, 90, 0.3, 0) : 0.3} />
      <Big text="LET IT OUT" at={60} y={1200} color={YEL} size={110} />
    </Dark>
  );
};

export const scenes: SceneMap = {
  hook: {hue: GLOW, C: Hook},
  pinch: {hue: GLOW, C: Pinch},
  squeeze: {hue: RED, C: Squeeze},
  pressure: {hue: RED, C: Pressure},
  usually: {hue: TEAL, C: Usually},
  driver: {hue: YEL, C: Driver},
  pop: {hue: RED, C: Pop},
  hole: {hue: RED, C: Hole},
  first: {hue: GLOW, C: First},
  end: {hue: YEL, C: End},
};

void CREAM;
