/** Cartoon chameleon on a branch, jungle, skin crystals (Jan 2027). Side view faces right, feet on y = 0. Draw inside an <svg>. */
import React from 'react';
import {interpolateColors} from 'remotion';
import {INK} from './kit';
import {stroke} from './people';

export type ChamMood = 'calm' | 'happy' | 'mad' | 'shock' | 'smug';
export const mixc = (k: number, stops: string[]) => interpolateColors(Math.max(0, Math.min(1, k)) * (stops.length - 1), stops.map((_, i) => i), stops);
/** c = body colour, d = stripes; look = eye direction in degrees; puff 0..1 = chest blown up; walk = legs step. */
export const Chameleon: React.FC<{f: number; s?: number; flip?: boolean; c?: string; d?: string; mood?: ChamMood; look?: number; puff?: number; walk?: boolean; clip?: React.ReactNode; id?: string}> = ({f, s = 1, flip, c = '#5CBF4A', d = '#3E9A3A', mood = 'calm', look, puff = 0, walk, clip, id = 'ch'}) => {
  const b = Math.sin(f / 10) * 5, a = look ?? Math.sin(f / 16) * 50, ex = Math.cos((a * Math.PI) / 180) * 24, ey = Math.sin((a * Math.PI) / 180) * 24;
  const leg = (x: number, ph: number, k: string) => { const t = walk ? Math.sin(f * 0.3 + ph) * 34 : 0, up = walk ? Math.max(0, Math.cos(f * 0.3 + ph)) * 26 : 0; const p = `M ${x} ${-130 + b} Q ${x - 60} ${-70 - up} ${x + t} ${-14 - up}`; return <g key={x} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={p} stroke={INK} strokeWidth={56} /><path d={p} stroke={k} strokeWidth={36} /><path d={`M ${x + t - 30} ${4 - up} q -4 -34 30 -34 q 34 0 34 34 l -22 8 l -12 -20 l -10 20 Z`} fill={k} stroke={INK} strokeWidth={9} /></g>; };
  const body = `M -270 ${-190 + b} Q -220 ${-370 - puff * 40} -20 ${-376 - puff * 60 + b} Q 150 ${-370 - puff * 30} 210 ${-250 + b} Q 200 ${-90 + puff * 40} 20 ${-104 + puff * 60 + b} Q -170 ${-90 + puff * 40} -270 ${-190 + b} Z`;
  const tail = `M -240 ${-190 + b} C -420 ${-190 + b} -470 40 -350 90 C -240 120 -210 -10 -300 -20 C -360 -24 -366 50 -314 40`;
  return (
    <g transform={`scale(${flip ? -s : s} ${s})`}>
      <g fill="none" strokeLinecap="round"><path d={tail} stroke={INK} strokeWidth={62} /><path d={tail} stroke={c} strokeWidth={40} /></g>
      {leg(-150, Math.PI, d)}{leg(150, 0, d)}
      <path d={body} fill={c} {...stroke} strokeWidth={15} /><clipPath id={id}><path d={body} /></clipPath>
      <g clipPath={`url(#${id})`}>{clip ?? [-190, -90, 10, 110].map((x) => <path key={x} d={`M ${x} -460 Q ${x + 50} -260 ${x - 10} -20`} fill="none" stroke={d} strokeWidth={34} strokeLinecap="round" />)}</g><path d={body} fill="none" {...stroke} strokeWidth={15} />
      {Array.from({length: 8}, (_, i) => { const t = i / 7, x = -210 + t * 360, y = -330 - Math.sin(t * Math.PI) * (62 + puff * 50) + b + (t > 0.8 ? 14 : 0); return <path key={i} d={`M ${x - 18} ${y + 22} L ${x} ${y - 18} L ${x + 20} ${y + 20} Z`} fill={d} {...stroke} strokeWidth={8} />; })}
      {leg(-90, 0, c)}{leg(90, Math.PI, c)}
      <g transform={`translate(270 ${-270 + b})`}>
        <path d="M -110 60 Q -130 -60 -90 -150 Q -70 -200 -30 -160 Q 30 -100 120 -70 Q 200 -40 190 6 Q 180 44 100 60 Q -10 110 -110 60 Z" fill={c} {...stroke} strokeWidth={15} />
        <path d={mood === 'mad' || mood === 'shock' ? 'M 60 30 Q 120 30 184 6 Q 170 74 84 70 Z' : mood === 'happy' ? 'M 40 34 Q 110 64 184 10' : 'M 50 40 Q 120 44 186 12'} fill={mood === 'mad' || mood === 'shock' ? '#C2334D' : 'none'} {...stroke} strokeWidth={11} />
        <circle cx={14} cy={-32} r={66} fill={d} {...stroke} strokeWidth={13} /><circle cx={14 + ex * 0.4} cy={-32 + ey * 0.4} r={38} fill="#fff" {...stroke} strokeWidth={9} /><circle cx={14 + ex} cy={-32 + ey} r={mood === 'shock' ? 11 : 16} fill={INK} />
        {(mood === 'mad' || mood === 'smug') && <path d={mood === 'mad' ? 'M -40 -100 L 74 -66' : 'M -46 -72 H 72'} {...stroke} strokeWidth={18} />}
      </g>
    </g>
  );
};
export const Branch: React.FC<{y?: number}> = ({y = 0}) => <g transform={`translate(0 ${y})`}><path d="M -40 10 Q 300 -20 620 14 T 1140 0 V 74 Q 800 100 560 84 T -40 90 Z" fill="#8A5A2E" {...stroke} strokeWidth={14} /><path d="M 60 44 q 90 -16 180 4 M 500 50 q 120 14 220 -4" fill="none" stroke="#5F3B1A" strokeWidth={10} strokeLinecap="round" /></g>;
export const Leaf: React.FC<{c?: string; s?: number}> = ({c = '#5CBF4A', s = 1}) => <g transform={`scale(${s})`}><path d="M 0 0 Q 40 -130 200 -130 Q 210 20 60 30 Q 20 30 0 0 Z" fill={c} {...stroke} strokeWidth={12} /><path d="M 0 0 Q 80 -40 160 -96" fill="none" {...stroke} strokeWidth={8} /></g>;
export const Jungle: React.FC<{f?: number}> = ({f = 0}) => <g>{Array.from({length: 9}, (_, i) => <g key={i} transform={`translate(${(i * 157) % 1080 - 60} ${360 + ((i * 211) % 560)}) rotate(${(i * 67) % 180 - 90 + Math.sin(f / 20 + i) * 4})`} opacity={0.55}><Leaf c={['#2E8B4F', '#3BA35B', '#257544'][i % 3]} s={1 + (i % 3) * 0.3} /></g>)}</g>;
