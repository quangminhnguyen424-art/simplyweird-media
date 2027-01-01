/** Poseable cartoon camel, desert, bottle, blood cell, snacks (Jan 2027). Side view faces right, ground on y = 0. Draw inside an <svg>. */
import React from 'react';
import {INK} from './kit';
import {stroke} from './people';

const FUR = '#E3A85C', DARK = '#C4853B';
type P = [number, number];
const tube = (d: string, w: number, c: string) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 22} /><path d={d} stroke={c} strokeWidth={w} /></g>;
export type CamelMood = 'calm' | 'happy' | 'shock' | 'sad' | 'smug';

export const CHead: React.FC<{f?: number; mood?: CamelMood; rot?: number; s?: number}> = ({f = 0, mood = 'calm', rot = 0, s = 1}) => {
  const blink = f % 90 < 5, lid = mood === 'smug' || mood === 'sad' || mood === 'calm';
  return (
    <g transform={`rotate(${rot}) scale(${s})`}>
      <path d={`M -58 -40 Q -100 -${96 + Math.sin(f / 7) * 6} -60 -104 Q -26 -90 -28 -48 Z`} fill={FUR} {...stroke} strokeWidth={11} />
      <path d="M -66 10 Q -80 -66 -4 -72 Q 50 -74 84 -40 Q 170 -44 186 6 Q 192 60 130 66 Q 60 72 10 60 Q -50 60 -66 10 Z" fill={FUR} {...stroke} strokeWidth={13} />
      <path d="M -48 -60 Q -20 -108 24 -70 Q 4 -62 -12 -58 Z" fill={DARK} {...stroke} strokeWidth={9} />
      <path d="M 158 -16 q 10 -6 16 4" fill="none" {...stroke} strokeWidth={8} />
      <path d={mood === 'happy' ? 'M 96 24 Q 134 58 178 22 Q 160 66 118 58 Z' : mood === 'shock' ? 'M 130 30 q 20 -18 38 2 q -10 30 -36 18 Z' : mood === 'sad' ? 'M 104 48 Q 136 22 172 36' : 'M 98 30 Q 136 46 176 26'} fill={mood === 'happy' || mood === 'shock' ? '#8A2E3B' : 'none'} {...stroke} strokeWidth={9} />
      {blink ? <path d="M 12 -18 H 60" {...stroke} strokeWidth={10} /> : <g><circle cx={36} cy={-20} r={mood === 'shock' ? 32 : 27} fill="#fff" {...stroke} strokeWidth={9} /><circle cx={44} cy={-16} r={mood === 'shock' ? 9 : 13} fill={INK} />{lid && <path d={mood === 'sad' ? 'M 4 -16 Q 12 -54 66 -36 L 64 -28 Z' : 'M 8 -24 Q 14 -54 38 -52 Q 62 -50 66 -24 Z'} fill={DARK} {...stroke} strokeWidth={8} />}<path d="M 60 -40 l 18 -12 M 66 -28 l 20 -4" {...stroke} strokeWidth={7} /></g>}
    </g>
  );
};

/** hump 0..1 = size, flop 0..1 = falls over the side; fill = colour of the hump; head is relative to the feet. */
export const Camel: React.FC<{f: number; s?: number; flip?: boolean; walk?: boolean; hump?: number; flop?: number; fill?: string; head?: P; rot?: number; mood?: CamelMood; inside?: React.ReactNode; body?: string}> = ({f, s = 1, flip, walk, hump = 1, flop = 0, fill, head = [345, -760], rot = 0, mood = 'calm', inside, body = FUR}) => {
  const w = f * 0.26, by = -400 - (walk ? Math.abs(Math.sin(w)) * 14 : Math.sin(f / 11) * 4);
  const leg = (x: number, ph: number, c: string) => { const a = walk ? Math.sin(w + ph) : 0, up = walk ? Math.max(0, Math.cos(w + ph)) * 44 : 0; const fx = x + a * 80, fy = -16 - up; return <g key={x}>{tube(`M ${x} ${by + 60} Q ${x + a * 60 + 14} ${(by + fy) / 2 + 30} ${fx} ${fy}`, 38, c)}<path d={`M ${fx - 34} ${fy + 16} q 2 -30 36 -30 q 38 2 42 30 Z`} fill="#7A4E22" {...stroke} strokeWidth={10} /><circle cx={x + a * 32 + 8} cy={(by + fy) / 2 + 28} r={27} fill={c} stroke={INK} strokeWidth={0} /></g>; };
  const tx = -20 + flop * 90, ty = -260 * hump * (1 - flop) + flop * 150, sw = Math.sin(f / 6) * (4 + flop * 12);
  const H = `M -180 ${20 - flop * 14} C -150 ${ty * 0.55} ${tx - 100 + sw} ${ty} ${tx + sw} ${ty} C ${tx + 100 + sw} ${ty} 120 ${ty * 0.55} 150 ${20 - flop * 14} Q 0 ${20 - flop * 120} -180 ${20 - flop * 14} Z`;
  const neck = `M 190 ${by - 10} Q ${head[1] > -420 ? 330 : 330} ${head[1] > -420 ? by - 90 : by + 90} ${head[0] - 20} ${head[1] + 20}`;
  const Hump = <g transform={`translate(0 ${by - 90})`}><path d={H} fill={fill ?? body} {...stroke} strokeWidth={14} /><clipPath id={`hc${s}`}><path d={H} /></clipPath><g clipPath={`url(#hc${s})`}>{inside}</g><path d={H} fill="none" {...stroke} strokeWidth={14} /></g>;
  return (
    <g transform={`scale(${flip ? -s : s} ${s})`}>
      <path d={`M -226 ${by - 20} Q -290 ${by + 60} ${-270 + Math.sin(f / 6) * 16} ${by + 150}`} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" /><circle cx={-270 + Math.sin(f / 6) * 16} cy={by + 160} r={20} fill="#7A4E22" {...stroke} />
      {leg(-120, Math.PI, DARK)}{leg(190, 0.4, DARK)}{tube(neck, 74, body)}<g transform={`translate(${head[0]} ${head[1]})`}><CHead f={f} mood={mood} rot={rot} /></g>
      {flop < 0.5 && Hump}
      <path d={`M -240 ${by} Q -240 ${by - 116} -110 ${by - 112} Q 40 ${by - 124} 170 ${by - 100} Q 260 ${by - 70} 244 ${by + 20} Q 230 ${by + 104} 90 ${by + 104} Q -60 ${by + 124} -170 ${by + 100} Q -240 ${by + 80} -240 ${by} Z`} fill={body} {...stroke} strokeWidth={14} />
      <path d={`M 188 ${by - 40} Q 232 ${by} 216 ${by + 50}`} fill="none" stroke={DARK} strokeWidth={12} strokeLinecap="round" />
      {leg(-180, 0, body)}{leg(120, Math.PI + 0.4, body)}{flop >= 0.5 && Hump}
    </g>
  );
};

export const Desert: React.FC<{f?: number; y?: number; pan?: number; hot?: boolean; id?: string}> = ({f = 0, y = 1180, pan = 0, hot, id = 'ds'}) => (
  <g><defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={hot ? '#F2602E' : '#58BDF5'} /><stop offset="1" stopColor={hot ? '#FFD27A' : '#FFF0C9'} /></linearGradient></defs><rect width={1080} height={y + 60} fill={`url(#${id})`} />
    <g transform={`translate(170 430) rotate(${f * 0.5})`}>{Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M -16 -112 L 0 -160 L 16 -112 Z" fill="#FFB52E" {...stroke} strokeWidth={8} />)}<circle r={92} fill="#FFD23F" {...stroke} strokeWidth={13} /></g>
    {[0, 1, 2].map((i) => { const x = ((i * 640 + 100 - pan * 0.35) % 1920 + 1920) % 1920 - 420; return <path key={i} d={`M ${x - 420} ${y + 30} Q ${x - 120} ${y - 40} ${x} ${y - 190 + i * 40} Q ${x + 90} ${y - 60} ${x + 420} ${y + 30} Z`} fill={hot ? '#E2944A' : '#F3CE86'} {...stroke} strokeWidth={12} />; })}
    <path d={`M -20 ${y} Q 300 ${y - 26} 620 ${y} T 1100 ${y - 6} V 1960 H -20 Z`} fill={hot ? '#D9883F' : '#EBBB62'} {...stroke} strokeWidth={13} />
    {Array.from({length: 12}, (_, i) => { const x = ((i * 233 - pan) % 1300 + 1300) % 1300 - 100; return <path key={i} d={`M ${x} ${y + 80 + (i % 4) * 90} q 40 -22 80 0`} fill="none" stroke="#B9812F" strokeWidth={10} strokeLinecap="round" opacity={0.6} />; })}
  </g>
);

export const Bottle: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-16} y={-94} width={32} height={26} rx={6} fill="#2F6BFF" {...stroke} strokeWidth={8} /><path d="M -18 -66 H 18 Q 36 -44 36 -24 V 60 Q 36 76 20 76 H -20 Q -36 76 -36 60 V -24 Q -36 -44 -18 -66 Z" fill="#BFEBFF" {...stroke} strokeWidth={8} /><rect x={-36} y={-10} width={72} height={36} fill="#fff" {...stroke} strokeWidth={7} /></g>;
export const Cell: React.FC<{r?: number; f?: number; mood?: 'calm' | 'shock' | 'happy'; k?: number}> = ({r = 100, f = 0, mood = 'calm', k = 0}) => <g transform={`rotate(${Math.sin(f / 12) * 6}) scale(${r / 100})`}><ellipse rx={100 + k * 26} ry={62 + k * 58} fill="#F0475B" {...stroke} strokeWidth={13} /><path d={`M ${-60 - k * 16} ${-22 - k * 26} Q -36 ${-42 - k * 44} 0 ${-44 - k * 50}`} fill="none" stroke="#FFB0B8" strokeWidth={14} strokeLinecap="round" /><circle cx={-24} cy={-4} r={mood === 'shock' ? 15 : 10} fill={mood === 'shock' ? '#fff' : INK} stroke={INK} strokeWidth={6} /><circle cx={24} cy={-4} r={mood === 'shock' ? 15 : 10} fill={mood === 'shock' ? '#fff' : INK} stroke={INK} strokeWidth={6} />{mood === 'shock' ? <ellipse cy={30} rx={9} ry={12} fill={INK} /> : <path d={mood === 'happy' ? 'M -20 18 Q 0 44 20 18 Z' : 'M -14 24 H 14'} fill="#8A2E3B" {...stroke} strokeWidth={7} />}</g>;
export const Burger: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M -80 34 H 80 Q 80 66 50 66 H -50 Q -80 66 -80 34 Z" fill="#E9A13B" {...stroke} /><rect x={-86} y={6} width={172} height={30} rx={14} fill="#7A4426" {...stroke} /><path d="M -90 4 L -60 20 L -30 4 L 0 22 L 30 4 L 60 20 L 90 4 V -8 H -90 Z" fill="#6CC24A" {...stroke} strokeWidth={7} /><path d="M -84 -10 Q -84 -76 0 -78 Q 84 -76 84 -10 Z" fill="#F2B24C" {...stroke} /><path d="M -34 -44 l 10 -6 M 4 -56 l 12 0 M 36 -38 l 10 6" {...stroke} stroke="#FFF1C9" strokeWidth={8} /></g>;
export const Donut: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><circle r={70} fill="#E9A13B" {...stroke} /><path d="M -60 0 Q -60 -60 0 -60 Q 60 -60 60 0 Q 48 24 30 10 Q 12 40 -10 14 Q -40 40 -60 0 Z" fill="#FF7FB0" {...stroke} strokeWidth={7} /><circle r={22} fill="#fff" {...stroke} />{[[-36, -26], [34, -30], [2, -44]].map(([x, y]) => <path key={x} d={`M ${x} ${y} l 10 8`} stroke="#FFE45C" strokeWidth={9} strokeLinecap="round" />)}</g>;
