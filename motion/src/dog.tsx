/** Reusable cartoon dog (Jan 2027): running side view, sitting front view, plus park and toy ball in human or dog colors. Draw inside an <svg>. */
import React from 'react';
import {INK} from './kit';
import {stroke} from './people';

export type DogPal = {coat: string; dark: string; belly: string; collar: string; tongue: string};
export const COAT: DogPal = {coat: '#E8A951', dark: '#A8632A', belly: '#FFE9C4', collar: '#2F6BFF', tongue: '#FF7A9A'};
export const GREY: DogPal = {coat: '#B9B9B9', dark: '#6E6E6E', belly: '#EDEDED', collar: '#555555', tongue: '#9A9A9A'};

/** Side view, faces right, about 460 wide, feet on y = 0. run = frame counter for the gallop, still = standing. */
export const RunDog: React.FC<{f: number; still?: boolean; p?: DogPal; s?: number; flip?: boolean; mouth?: React.ReactNode; look?: 'happy' | 'huh'; nose?: number}> = ({f, still, p = COAT, s = 1, flip, mouth, look = 'happy', nose = 0}) => {
  const w = f * 0.62, a = still ? 0 : Math.sin(w), b = still ? 0 : Math.sin(w + 0.9), hop = still ? 0 : Math.abs(Math.sin(w)) * 26;
  const leg = (x: number, k: number, back: boolean, c: string) => { const fx = x + k * 74, fy = -8 - (still ? 0 : Math.max(0, Math.cos(w + (back ? 2.2 : 0))) * 30) + hop; const d = `M ${x} -110 Q ${x + k * 20 + (back ? -20 : 12)} -56 ${fx} ${fy}`; return <g fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={54} /><path d={d} stroke={c} strokeWidth={36} /><ellipse cx={fx + 10} cy={fy + 4} rx={28} ry={17} fill={p.belly} {...stroke} strokeWidth={8} /></g>; };
  return (
    <g transform={`scale(${flip ? -s : s} ${s}) translate(0 ${-hop})`}>
      {leg(-104, b, true, p.dark)}{leg(100, -b, false, p.dark)}
      <path d={`M -150 -180 Q -230 -200 ${-236 + Math.sin(f / 2.2) * 22} ${-290 + Math.cos(f / 2.2) * 10}`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" /><path d={`M -150 -180 Q -230 -200 ${-236 + Math.sin(f / 2.2) * 22} ${-290 + Math.cos(f / 2.2) * 10}`} fill="none" stroke={p.coat} strokeWidth={32} strokeLinecap="round" />
      <path d="M -170 -170 Q -160 -226 -80 -222 H 80 Q 160 -224 160 -150 Q 156 -84 90 -84 H -100 Q -172 -90 -170 -170 Z" fill={p.coat} {...stroke} strokeWidth={12} /><path d="M -110 -96 H 80 Q 130 -100 140 -136 Q 40 -112 -110 -96 Z" fill={p.belly} /><ellipse cx={-70} cy={-184} rx={48} ry={26} fill={p.dark} />
      {leg(-84, a, true, p.coat)}{leg(120, -a, false, p.coat)}
      <g transform={`translate(168 -232) rotate(${nose + (still ? 0 : a * 4)})`}>
        <path d="M -56 40 Q -10 70 40 34" stroke={INK} strokeWidth={36} fill="none" strokeLinecap="round" /><path d="M -56 40 Q -10 70 40 34" stroke={p.collar} strokeWidth={20} fill="none" strokeLinecap="round" />
        {look === 'happy' && !mouth && <path d={`M 92 22 Q 100 ${84 + Math.sin(f / 2) * 8} 66 ${78 + Math.sin(f / 2) * 8} Q 50 60 60 18 Z`} fill={p.tongue} {...stroke} strokeWidth={8} />}
        <path d="M -66 -40 Q -60 -100 10 -100 Q 66 -98 84 -48 L 140 -34 Q 166 -26 160 0 Q 150 28 96 30 H 0 Q -66 26 -66 -40 Z" fill={p.coat} {...stroke} strokeWidth={12} /><path d="M 78 -10 Q 120 -34 158 -8 Q 150 28 96 30 H 60 Q 56 6 78 -10 Z" fill={p.belly} /><ellipse cx={150} cy={-26} rx={22} ry={17} fill={INK} />
        <circle cx={48} cy={-44} r={look === 'huh' ? 19 : 12} fill={look === 'huh' ? '#fff' : INK} stroke={INK} strokeWidth={7} />{look === 'huh' && <circle cx={52} cy={-42} r={8} fill={INK} />}<path d="M 74 26 Q 104 34 132 16" fill="none" {...stroke} strokeWidth={8} />
        <path d={`M -36 -86 Q -96 ${-70 + (still ? 0 : a * 30)} -104 ${10 + (still ? 0 : a * 30)} Q -84 46 -44 20 Q -10 -20 -4 -80 Z`} fill={p.dark} {...stroke} strokeWidth={11} />
        {mouth && <g transform="translate(140 26)">{mouth}</g>}
      </g>
    </g>
  );
};

/** Sitting, front view, about 330 wide and 560 tall, bottom on y = 0. look = eye direction -1..1. */
export const SitDog: React.FC<{f: number; p?: DogPal; s?: number; look?: number; mood?: 'happy' | 'huh' | 'sad'; tilt?: number}> = ({f, p = COAT, s = 1, look = 0, mood = 'happy', tilt = 0}) => (
  <g transform={`scale(${s})`}>
    <path d={`M 110 -40 Q 190 -50 ${196 + Math.sin(f / 3) * 24} -140`} fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" /><path d={`M 110 -40 Q 190 -50 ${196 + Math.sin(f / 3) * 24} -140`} fill="none" stroke={p.coat} strokeWidth={30} strokeLinecap="round" />
    <path d="M -130 0 Q -160 -120 -90 -250 H 90 Q 160 -120 130 0 Z" fill={p.coat} {...stroke} strokeWidth={12} /><path d="M -56 0 Q -80 -150 0 -230 Q 80 -150 56 0 Z" fill={p.belly} /><path d="M -46 0 V -110 M 46 0 V -110" {...stroke} strokeWidth={9} /><ellipse cx={-66} cy={-6} rx={50} ry={24} fill={p.belly} {...stroke} strokeWidth={10} /><ellipse cx={66} cy={-6} rx={50} ry={24} fill={p.belly} {...stroke} strokeWidth={10} />
    <path d="M -86 -244 Q 0 -196 86 -244" fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M -86 -244 Q 0 -196 86 -244" fill="none" stroke={p.collar} strokeWidth={24} strokeLinecap="round" /><circle cy={-206} r={20} fill="#FFD23F" {...stroke} strokeWidth={7} />
    <g transform={`translate(0 -370) rotate(${tilt})`}>
      <path d="M -130 -50 Q -140 -160 0 -164 Q 140 -160 130 -50 Q 126 60 64 100 Q 0 132 -64 100 Q -126 60 -130 -50 Z" fill={p.coat} {...stroke} strokeWidth={12} /><path d="M -18 -158 H 18 L 26 -10 Q 90 20 74 76 Q 40 116 0 116 Q -40 116 -74 76 Q -90 20 -26 -10 Z" fill={p.belly} />
      <path d="M -104 -130 Q -190 -130 -196 -10 Q -180 60 -138 30 Q -110 -10 -100 -90 Z" fill={p.dark} {...stroke} strokeWidth={11} /><path d="M 104 -130 Q 190 -130 196 -10 Q 180 60 138 30 Q 110 -10 100 -90 Z" fill={p.dark} {...stroke} strokeWidth={11} />
      {[-54, 54].map((x) => <g key={x}><circle cx={x} cy={-50} r={mood === 'huh' ? 33 : 28} fill="#fff" {...stroke} strokeWidth={8} /><circle cx={x + look * 12} cy={-48} r={16} fill={INK} /><circle cx={x + look * 12 + 5} cy={-54} r={5} fill="#fff" /></g>)}
      {mood !== 'happy' && <path d={mood === 'sad' ? 'M -90 -92 L -36 -106 M 90 -92 L 36 -106' : 'M -88 -104 L -34 -104 M 34 -116 L 88 -108'} {...stroke} strokeWidth={10} />}
      {mood === 'happy' && <path d={`M -26 62 V ${100 + Math.sin(f / 3) * 6} Q 0 ${134 + Math.sin(f / 3) * 6} 26 ${100 + Math.sin(f / 3) * 6} V 62 Z`} fill={p.tongue} {...stroke} strokeWidth={8} />}
      <path d="M 0 34 V 52 M -52 50 Q -26 76 0 52 Q 26 76 52 50" fill="none" {...stroke} strokeWidth={9} /><path d="M -34 6 Q 0 -14 34 6 Q 28 38 0 38 Q -28 38 -34 6 Z" fill={INK} /><ellipse cx={-10} cy={10} rx={9} ry={5} fill="#ffffff99" />
    </g>
  </g>
);

export const Ball: React.FC<{c?: string; d?: string; r?: number; rot?: number}> = ({c = '#FF3B30', d = '#ffffff', r = 60, rot = 0}) => <g transform={`rotate(${rot}) scale(${r / 60})`}><circle r={60} fill={c} {...stroke} strokeWidth={12} /><path d="M -52 -26 Q 0 10 52 -26 M -52 28 Q 0 -8 52 28" fill="none" stroke={d} strokeWidth={9} opacity={0.75} strokeLinecap="round" /><path d="M -30 -38 Q -20 -46 -8 -48" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /></g>;

/** Rough human color to two-cone (dog) color pairs used across the episode. A sketch, not a measured simulation. */
export const EYE = {
  you: {sky: '#8FD3FF', sky2: '#D9F2FF', hill: '#3E9E4A', grass: '#55C25A', blade: '#2F8A3C', red: '#FF3B30', trunk: '#8A5A34', leaf: '#3FAE50'},
  dog: {sky: '#A9C4EE', sky2: '#E2E8F2', hill: '#9C8B3E', grass: '#BCA94C', blade: '#8E7C33', red: '#8F7B34', trunk: '#6B6134', leaf: '#A89642'},
};
export const Park: React.FC<{k: 'you' | 'dog'; id: string; f: number; horizon?: number}> = ({k, id, f, horizon = 900}) => { const c = EYE[k]; return (
  <g><defs><linearGradient id={'sk' + id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={c.sky} /><stop offset="1" stopColor={c.sky2} /></linearGradient></defs><rect width={1080} height={horizon + 40} fill={`url(#sk${id})`} />
    {[0, 1].map((i) => <g key={i} transform={`translate(${((i * 620 + f * 0.7 + 120) % 1400) - 160} ${440 + i * 90})`} fill="#fff" opacity={0.95}><ellipse rx={96} ry={36} /><circle cx={-34} cy={-22} r={38} /><circle cx={24} cy={-32} r={50} /></g>)}
    <path d={`M -20 ${horizon} Q 240 ${horizon - 130} 560 ${horizon - 30} T 1100 ${horizon - 70} V 1960 H -20 Z`} fill={c.hill} {...stroke} strokeWidth={11} />
    <g transform={`translate(900 ${horizon - 20})`}><rect x={-26} y={-150} width={52} height={170} fill={c.trunk} {...stroke} strokeWidth={11} /><path d="M -130 -150 Q -170 -270 -60 -300 Q 0 -390 80 -310 Q 180 -270 130 -150 Q 60 -110 0 -140 Q -70 -110 -130 -150 Z" fill={c.leaf} {...stroke} strokeWidth={12} /></g>
    <path d={`M -20 ${horizon + 60} Q 300 ${horizon + 20} 1100 ${horizon + 70} V 1960 H -20 Z`} fill={c.grass} {...stroke} strokeWidth={11} />{Array.from({length: 26}, (_, i) => { const x = (i * 173) % 1080, y = horizon + 120 + ((i * 97) % 640); return <path key={i} d={`M ${x} ${y} l -14 -34 M ${x} ${y} l 2 -44 M ${x} ${y} l 18 -32`} stroke={c.blade} strokeWidth={9} strokeLinecap="round" />; })}</g>
); };
