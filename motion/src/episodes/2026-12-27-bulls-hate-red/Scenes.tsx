import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, RED, SKY, clamp, ease, Slam, Pill, Huh, SceneMap} from '../../kit';
import timing from './timing.json';

// Simply Weird classic (2M): do bulls really hate red? Sources (research.md): Live Science (cattle are red-green color
// blind; MythBusters 2007: red, blue and white flags all charged; red, blue and white dummies all hit, red one last; still man
// in red ignored while two moving cowboys were chased; the muleta's red mostly hides blood), Wikipedia Muleta (red kept for
// tradition and to hide stains; bulls are dichromatic). Flat drawings, no SVG blur filters.
export const title = 'do bulls really hate red?';
export const segs = timing;

const SAND = '#F2C98A', SAND2 = '#D9A65E', WALL = '#B8432E', CAPE = '#E0242C', DULL = '#8A8255', BULL = '#4A3426', BULL2 = '#2E2018', HORN = '#F4E9D0';
const BLUE = '#2F6FE0', WHITE = '#F4F4F4';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

const Bg: React.FC<{c1: string; c2: string; children?: React.ReactNode}> = ({c1, c2, children}) => (
  <AbsoluteFill style={{background: `linear-gradient(180deg, ${c1}, ${c2})`}}>{children}</AbsoluteFill>
);

/** Bullring seen from the side: red wall, sand floor from y GY down. */
const GY = 1180;
const Ring: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <svg width={1080} height={1920} style={{position: 'absolute'}}>
    <rect x={0} y={GY - 230} width={1080} height={230} fill={WALL} stroke={INK} strokeWidth={6} />
    <rect x={0} y={GY - 236} width={1080} height={26} fill={CREAM} stroke={INK} strokeWidth={6} />
    {Array.from({length: 9}, (_, i) => <line key={i} x1={60 + i * 120} y1={GY - 210} x2={60 + i * 120} y2={GY} stroke={INK} strokeWidth={4} opacity={0.35} />)}
    <rect x={0} y={GY} width={1080} height={420} fill={SAND} />
    {Array.from({length: 18}, (_, i) => <ellipse key={'s' + i} cx={(i * 197) % 1080} cy={GY + 40 + ((i * 73) % 340)} rx={24} ry={6} fill={SAND2} opacity={0.6} />)}
    {children}
  </svg>
);

/** Bull standing on the ground at (x, GY); dir 1 faces right. run = leg cycle (0 standing). */
const Bull: React.FC<{x: number; s?: number; dir?: number; run?: number; y?: number; snort?: boolean}> = ({x, s = 1, dir = 1, run = 0, y = GY, snort}) => {
  const f = useCurrentFrame();
  const a = run ? Math.sin(f / 2.2) * 22 * run : 0;
  const bob = run ? Math.abs(Math.sin(f / 2.2)) * 10 * run : 0;
  const leg = (lx: number, ang: number) => <g transform={`rotate(${ang} ${lx} -120)`}><rect x={lx - 16} y={-125} width={32} height={125} rx={12} fill={BULL2} /><rect x={lx - 18} y={-14} width={36} height={16} rx={6} fill={INK} /></g>;
  return (
    <g transform={`translate(${x} ${y - bob}) scale(${dir * s} ${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      {leg(-120, a)}{leg(70, -a)}
      <path d="M -190 -230 Q -250 -200 -235 -120" fill="none" strokeWidth={10} />
      <path d="M -200 -320 Q -210 -150 -150 -125 L 120 -125 Q 175 -150 170 -260 Q 150 -370 20 -360 Q -120 -380 -200 -320 Z" fill={BULL} />
      {leg(-80, -a)}{leg(110, a)}
      <g transform="translate(175 -250)">
        <path d="M -20 -60 Q 80 -80 110 -10 Q 120 40 70 60 L 10 60 Q -40 20 -20 -60 Z" fill={BULL} />
        <path d="M 0 -55 Q -40 -120 10 -135 Q -10 -95 30 -62 Z" fill={HORN} />
        <path d="M 60 -66 Q 70 -130 120 -125 Q 85 -100 90 -58 Z" fill={HORN} />
        <ellipse cx={92} cy={38} rx={30} ry={24} fill="#C98B7A" />
        <circle cx={84} cy={36} r={5} fill={INK} stroke="none" /><circle cx={102} cy={36} r={5} fill={INK} stroke="none" />
        <circle cx={48} cy={-12} r={12} fill="#fff" /><circle cx={52} cy={-10} r={6} fill={INK} stroke="none" />
        <path d="M 28 -34 L 66 -24" strokeWidth={8} />
        {snort && [0, 1, 2].map((i) => { const t = ((f + i * 8) % 24) / 24; return <circle key={i} cx={128 + t * 70} cy={44 + (i - 1) * 16 * t} r={8 + t * 10} fill="#fff" opacity={0.8 * (1 - t)} stroke="none" />; })}
      </g>
    </g>
  );
};

/** Person standing on the ground; shirt colour; hat for cowboys; walk = leg swing; arm 0..1 raises an arm. */
const Person: React.FC<{x: number; shirt: string; hat?: boolean; walk?: number; s?: number; y?: number; dir?: number}> = ({x, shirt, hat, walk = 0, s = 1, y = GY, dir = 1}) => {
  const f = useCurrentFrame();
  const a = walk ? Math.sin(f / 3) * 24 : 0;
  return (
    <g transform={`translate(${x} ${y}) scale(${dir * s} ${s})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <g transform={`rotate(${a} 0 -150)`}><rect x={-30} y={-150} width={26} height={150} rx={10} fill="#3B4A6B" /></g>
      <g transform={`rotate(${-a} 0 -150)`}><rect x={4} y={-150} width={26} height={150} rx={10} fill="#3B4A6B" /></g>
      <rect x={-46} y={-300} width={92} height={160} rx={26} fill={shirt} />
      <g transform={`rotate(${-a * 0.6} -40 -285)`}><rect x={-66} y={-290} width={24} height={120} rx={10} fill={shirt} /></g>
      <g transform={`rotate(${a * 0.6} 40 -285)`}><rect x={42} y={-290} width={24} height={120} rx={10} fill={shirt} /></g>
      <circle cx={0} cy={-345} r={42} fill="#F2C29B" />
      <circle cx={14} cy={-352} r={5} fill={INK} stroke="none" />
      {hat && <g><rect x={-70} y={-382} width={140} height={14} rx={6} fill="#8B5A2B" /><path d="M -40 -380 Q -40 -430 0 -428 Q 40 -430 40 -380 Z" fill="#8B5A2B" /></g>}
    </g>
  );
};

/** Flag on a pole at x; colour; knocked 0..1 tips it over. */
const Flag: React.FC<{x: number; color: string; knocked?: number; at?: number}> = ({x, color, knocked = 0, at = 0}) => {
  const f = useCurrentFrame();
  const k = Math.min(1, sp(f, at, 9));
  return (
    <g transform={`translate(${x} ${GY}) scale(${k}) rotate(${knocked * 70})`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
      <rect x={-8} y={-330} width={16} height={330} fill="#6B4A2B" />
      <path d={`M 8 -325 Q 80 ${-345 + Math.sin(f / 6) * 10} 150 -320 L 150 -220 Q 80 ${-240 + Math.sin(f / 6) * 10} 8 -225 Z`} fill={color} />
    </g>
  );
};

/** Hanging dummy at x; hit 0..1 swings it. */
const Dummy: React.FC<{x: number; color: string; hit?: number}> = ({x, color, hit = 0}) => (
  <g transform={`translate(${x} ${GY}) rotate(${Math.sin(hit * Math.PI) * 35 + hit * 10} 0 -10)`} stroke={INK} strokeWidth={6} strokeLinejoin="round">
    <rect x={-8} y={-150} width={16} height={150} fill="#6B4A2B" />
    <rect x={-50} y={-330} width={100} height={190} rx={30} fill={color} />
    <circle cx={0} cy={-370} r={42} fill="#E8D7B0" />
    <path d="M -16 -378 L -4 -366 M -4 -378 L -16 -366 M 8 -378 L 20 -366 M 20 -378 L 8 -366" strokeWidth={4} />
  </g>
);

/** Matador's cape held from the right edge; wave = swing amount; color. */
const Cape: React.FC<{x: number; y: number; color?: string; wave?: number; s?: number}> = ({x, y, color = CAPE, wave = 1, s = 1}) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 4) * 40 * wave;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={7} strokeLinejoin="round">
      <rect x={-120} y={-12} width={240} height={22} rx={10} fill="#6B4A2B" />
      <path d={`M -110 0 L 110 0 Q ${170 + w * 0.4} 150 ${190 + w} 290 Q ${0 + w * 0.6} ${360 + Math.sin(f / 5) * 15} ${-190 + w * 0.8} 290 Q ${-170 + w * 0.3} 150 -110 0 Z`} fill={color} />
      <path d={`M -40 10 Q ${-60 + w * 0.5} 160 ${-80 + w * 0.8} 300 M 40 10 Q ${60 + w * 0.5} 160 ${80 + w * 0.9} 310`} fill="none" stroke={INK} strokeWidth={4} opacity={0.35} />
      {wave > 0.5 && [0, 1, 2].map((i) => <path key={i} d={`M ${-220 - i * 10} ${60 + i * 80} q -40 20 -80 0`} fill="none" stroke="#fff" strokeWidth={8} opacity={0.6 + 0.4 * Math.sin(f / 4 + i)} />)}
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FFB36B" c2="#FF7A45">
      <Ring>
        <Bull x={lerp(f, 0, 80, 260, 330)} s={1.05} snort />
        <Cape x={830} y={820} wave={1} />
      </Ring>
      <Slam words={['RED', '=', 'RAGE?']} at={6} size={150} y={200} gap={10} />
      <Huh mood="curious" x={960} y={1250} h={170} at={30} />
    </Bg>
  );
};

/** Eye with colour cone dots. */
const Eye: React.FC<{x: number; y: number; cones: string[]; at: number[]; label: string}> = ({x, y, cones, at, label}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <ellipse cx={x} cy={y} rx={190} ry={120} fill="#fff" stroke={INK} strokeWidth={8} />
      <circle cx={x} cy={y} r={80} fill="#7A5230" stroke={INK} strokeWidth={6} />
      <circle cx={x} cy={y} r={36} fill={INK} />
      {cones.map((c, i) => { const k = Math.min(1.2, sp(f, at[i], 8)); return <circle key={i} cx={x - (cones.length - 1) * 70 + i * 140} cy={y + 230} r={46 * k} fill={c} stroke={INK} strokeWidth={6} />; })}
      <text x={x} y={y - 160} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff" stroke={INK} strokeWidth={4} paintOrder="stroke">{label}</text>
    </g>
  );
};

const Cones: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#2B2D4F" c2="#1A1B33">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Eye x={540} y={420} cones={[BLUE, '#3CC85A', CAPE]} at={[66, 80, 94]} label="YOUR EYE: 3" />
        <Eye x={540} y={980} cones={[BLUE, '#C8C23C']} at={[140, 152]} label="BULL'S EYE: 2" />
      </svg>
      {f > 168 && <div style={{position: 'absolute', top: 1360, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 168, 9)})`, ...lab(78, YEL)}}>RED-GREEN COLOR BLIND</div>}
    </Bg>
  );
};

const Dull: React.FC = () => {
  const f = useCurrentFrame();
  const k = lerp(f, 40, 80, 0, 1);
  return (
    <Bg c1="#7FD0FF" c2="#3E9BE0">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Cape x={290} y={560} wave={0.3} s={0.85} />
        <g opacity={k}><Cape x={790} y={560} color={DULL} wave={0.3} s={0.85} /></g>
      </svg>
      <div style={{position: 'absolute', top: 420, left: 140, ...lab(52)}}>YOU SEE</div>
      <div style={{position: 'absolute', top: 420, left: 600, opacity: k, ...lab(52)}}>A BULL SEES*</div>
      <div style={{position: 'absolute', top: 960, width: '100%', textAlign: 'center', opacity: k, ...lab(34, CREAM)}}>*simplified: no red-green contrast</div>
      {f > 110 && <Pill text="just another dull color" x={540} y={1240} at={110} bg={CREAM} color={INK} size={56} />}
    </Bg>
  );
};

const Flags: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FFD08A" c2="#FFA24E">
      <Ring>
        <Flag x={230} color={CAPE} at={128} />
        <Flag x={520} color={BLUE} at={143} />
        <Flag x={810} color={WHITE} at={160} />
        <Bull x={lerp(f, 0, 60, -300, -120)} s={0.8} />
      </Ring>
      <Pill text="2007 · MYTHBUSTERS" x={540} y={240} at={6} bg={INK} size={58} />
      <Pill text="a real bull" x={540} y={360} at={50} bg={CREAM} color={INK} size={46} />
    </Bg>
  );
};

const All: React.FC = () => {
  const f = useCurrentFrame();
  const bx = lerp(f, 0, 70, -150, 1250);
  return (
    <Bg c1="#FFD08A" c2="#FFA24E">
      <Ring>
        {[[230, CAPE], [520, BLUE], [810, WHITE]].map(([x, c]) => <Flag key={c as string} x={x as number} color={c as string} knocked={bx > (x as number) + 120 ? Math.min(1, (bx - (x as number) - 120) / 90) : 0} />)}
        <Bull x={bx} s={0.8} run={1} />
      </Ring>
      <Slam words={['ALL', '3']} at={24} size={170} y={220} gap={14} />
      {f > 62 && <Pill text="color didn't matter" x={540} y={1450} at={62} bg={INK} size={52} />}
    </Bg>
  );
};

const Dummies: React.FC = () => {
  const f = useCurrentFrame();
  const hits = [{x: 810, c: BLUE, at: 105}, {x: 520, c: WHITE, at: 135}, {x: 230, c: CAPE, at: 172}];
  const bx = f < 96 ? lerp(f, 30, 96, 1300, 900) : f < 126 ? lerp(f, 96, 126, 900, 610) : f < 164 ? lerp(f, 126, 164, 610, 320) : 320;
  return (
    <Bg c1="#C7A6FF" c2="#8A63E0">
      <Ring>
        {[[230, CAPE], [520, WHITE], [810, BLUE]].map(([x, c]) => { const h = hits.find((q) => q.x === x)!; return <Dummy key={x} x={x as number} color={c as string} hit={f > h.at ? Math.min(1, (f - h.at) / 20) : 0} />; })}
        {f > 30 && <Bull x={bx} s={0.75} dir={-1} run={f < 168 ? 1 : 0} />}
      </Ring>
      {hits.map((h, i) => f > h.at && <div key={i} style={{position: 'absolute', left: h.x - 40, top: GY - 560, transform: `scale(${sp(f, h.at, 8)})`, ...lab(80, YEL)}}>{i + 1}</div>)}
      {f > 178 && <Pill text="RED: LAST" x={540} y={300} at={178} bg={CAPE} size={70} />}
    </Bg>
  );
};

const People: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#8FE0C8" c2="#2EB89A">
      <Ring>
        <Person x={540} shirt={CAPE} s={1.05} />
        <Person x={210 + Math.sin(f / 20) * 90} shirt="#6E8BB5" hat walk={1} dir={Math.cos(f / 20) > 0 ? 1 : -1} />
        <Person x={870 + Math.sin(f / 18 + 2) * 90} shirt="#C9B27A" hat walk={1} dir={Math.cos(f / 18 + 2) > 0 ? 1 : -1} />
      </Ring>
      {f > 40 && <Pill text="STILL" x={540} y={560} at={40} bg={CAPE} size={56} />}
      {f > 100 && <Pill text="MOVING" x={210} y={640} at={100} bg={INK} size={46} />}
      {f > 110 && <Pill text="MOVING" x={870} y={640} at={110} bg={INK} size={46} />}
    </Bg>
  );
};

const Chase: React.FC = () => {
  const f = useCurrentFrame();
  const bx = lerp(f, 0, 110, 140, 600);
  return (
    <Bg c1="#8FE0C8" c2="#2EB89A">
      <Ring>
        <Person x={250} shirt={CAPE} s={0.95} />
        <Person x={lerp(f, 0, 110, 800, 900)} shirt="#6E8BB5" hat walk={1} />
        <Person x={lerp(f, 0, 110, 950, 1010)} shirt="#C9B27A" hat walk={1} />
        <Bull x={bx} s={0.7} run={f < 110 ? 1 : 0.3} />
      </Ring>
      {f > 70 && <Pill text="ignored" x={250} y={700} at={70} bg={CREAM} color={INK} size={46} />}
      {f > 112 && <Pill text="3 TESTS · SAME ANSWER" x={540} y={300} at={112} bg={YEL} color={INK} size={56} />}
    </Bg>
  );
};

const Move: React.FC = () => {
  const f = useCurrentFrame();
  const w = f > 50 ? 1.6 : 0.2;
  return (
    <Bg c1="#FF7AA2" c2="#E03C6E">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Cape x={600} y={620} wave={w} s={1.25} />
      </svg>
      {f > 52 && <Slam words={['MOVEMENT']} at={52} size={150} y={220} />}
      {f > 120 && <Pill text="a moving target" x={540} y={1300} at={120} bg={INK} size={56} />}
    </Bg>
  );
};

const Why: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#2EC4B6" c2="#127A72">
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <Cape x={540} y={520} wave={0.4} s={0.9} />
      </svg>
      <Pill text="WHY RED?" x={540} y={300} at={4} bg={INK} size={64} />
      {f > 48 && <Pill text="TRADITION" x={540} y={1020} at={48} bg={YEL} color={INK} size={76} />}
      {f > 82 && <Pill text="HIDES STAINS" x={540} y={1170} at={82} bg={CAPE} size={70} />}
    </Bg>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Bg c1="#FFB36B" c2="#FF7A45">
      <Ring>
        <Bull x={300} s={1.05} snort />
        <Cape x={830} y={820} wave={1} />
      </Ring>
      <Slam words={['NOT', 'THE', 'COLOR']} at={4} size={130} y={200} gap={8} />
      <Huh mood="laughing" x={960} y={1250} h={170} at={60} />
    </Bg>
  );
};

export const scenes: SceneMap = {
  hook: {hue: ORG, C: Hook},
  cones: {hue: SKY, C: Cones},
  dull: {hue: SKY, C: Dull},
  flags: {hue: ORG, C: Flags},
  all: {hue: ORG, C: All},
  dummies: {hue: PINK, C: Dummies},
  people: {hue: TEAL, C: People},
  chase: {hue: TEAL, C: Chase},
  move: {hue: PINK, C: Move},
  why: {hue: TEAL, C: Why},
  end: {hue: ORG, C: End},
};
