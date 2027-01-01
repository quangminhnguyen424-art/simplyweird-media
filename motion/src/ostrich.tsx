/** Poseable cartoon ostrich, lion, savanna, nest and eggs (Jan 2027). Side view faces right, ground on y = 0. Draw inside an <svg>. */
import React from 'react';
import {INK} from './kit';
import {stroke} from './people';

const SKIN = '#F5B7A0', DARK = '#33304A';
type P = [number, number];
const tube = (d: string, w: number, c: string) => <g fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={d} stroke={INK} strokeWidth={w + 20} /><path d={d} stroke={c} strokeWidth={w} /></g>;

export const OHead: React.FC<{f?: number; mood?: 'calm' | 'happy' | 'shock' | 'smug' | 'closed'; s?: number; rot?: number}> = ({f = 0, mood = 'calm', s = 1, rot = 0}) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    {[-30, -8, 14].map((x, i) => <path key={i} d={`M ${x} -54 q ${-10 - i * 2 + Math.sin(f / 4 + i) * 5} -26 ${-22 + i * 14} -44`} fill="none" {...stroke} strokeWidth={8} />)}
    <path d="M 40 -24 L 128 -4 Q 142 6 126 16 L 40 26 Z" fill="#F2994A" {...stroke} strokeWidth={10} /><path d={mood === 'happy' || mood === 'shock' ? 'M 44 14 L 116 22 Q 92 46 44 34 Z' : 'M 48 8 L 124 8'} fill="#C9702A" {...stroke} strokeWidth={8} />
    <ellipse rx={66} ry={56} fill={SKIN} {...stroke} strokeWidth={11} />
    {mood === 'closed' ? <path d="M -12 -8 Q 10 10 34 -8" fill="none" {...stroke} strokeWidth={10} /> : <g><circle cx={12} cy={-10} r={mood === 'shock' ? 36 : 30} fill="#fff" {...stroke} strokeWidth={9} /><circle cx={mood === 'smug' ? 20 : 17} cy={-8} r={mood === 'shock' ? 11 : 16} fill={INK} /><circle cx={24} cy={-15} r={5} fill="#fff" />{[-14, 6, 26].map((x, i) => <path key={i} d={`M ${x + 4} -42 l ${-8 + i * 8} -17`} {...stroke} strokeWidth={7} />)}{mood === 'smug' && <path d="M -22 -24 Q 12 -34 44 -22" fill="none" {...stroke} strokeWidth={14} />}</g>}
  </g>
);

/**
 * head = head position relative to the feet; mood of the head; run = gallop, kick 0..1 = front leg swung up to the right, flat = lying on the ground, noHead hides neck and head.
 */
export const Ostrich: React.FC<{f: number; head?: P; rot?: number; mood?: 'calm' | 'happy' | 'shock' | 'smug' | 'closed'; run?: boolean; kick?: number; flat?: boolean; s?: number; flip?: boolean; noHead?: boolean; coat?: string}> = ({f, head = [250, -860], rot = 0, mood = 'calm', run, kick = 0, flat, s = 1, flip, noHead, coat = DARK}) => {
  const w = f * 0.75, by = flat ? -120 : -440 - (run ? Math.abs(Math.sin(w)) * 34 : 0), nb: P = [150, by - 50];
  const leg = (x: number, ph: number, k: number) => { const a = run ? Math.sin(w + ph) : 0, lift = run ? Math.max(0, Math.cos(w + ph)) * 120 : 0; const foot: P = k > 0 ? [x + 60 + k * 280, -20 - k * 330] : [x + a * 190, -8 - lift]; const knee: P = k > 0 ? [x + 110, by + 120 - k * 60] : [x - 40 + a * 70, (by + foot[1]) / 2 + 50]; return <g>{tube(`M ${x} ${by + 90} L ${knee[0]} ${knee[1]} L ${foot[0]} ${foot[1]}`, 28, SKIN)}<path transform={`translate(${foot[0]} ${foot[1]}) rotate(${k > 0 ? -50 * k : a * 20})`} d="M -22 14 Q -20 -18 14 -14 L 74 2 Q 86 14 70 16 Z" fill="#D98C74" {...stroke} strokeWidth={9} /></g>; };
  const d = `M ${nb[0]} ${nb[1]} Q ${flat ? (nb[0] + head[0]) / 2 : nb[0] + (head[1] > -300 ? 190 : 110)} ${flat ? head[1] + 10 : (nb[1] + head[1]) / 2 + (head[1] > -300 ? -170 : 60)} ${head[0]} ${head[1]}`;
  return (
    <g transform={`scale(${flip ? -s : s} ${s})`}>
      {!flat && leg(-20, 0, 0)}{!noHead && <g>{tube(d, 40, SKIN)}<g transform={`translate(${head[0]} ${head[1]})`}><OHead f={f} mood={mood} rot={rot} /></g></g>}
      {[0, 1, 2].map((i) => <path key={i} transform={`translate(-190 ${by - 30}) rotate(${-30 + i * 26 + Math.sin(f / 4 + i) * 6})`} d="M 0 0 Q -60 -56 -130 -30 Q -150 10 -100 34 Q -40 44 0 0 Z" fill="#fff" {...stroke} strokeWidth={10} />)}
      <path transform={`translate(0 ${by})`} d="M -210 -20 Q -230 -120 -140 -140 Q -110 -190 -30 -168 Q 40 -206 110 -160 Q 200 -150 206 -60 Q 240 0 190 60 Q 170 124 90 116 Q 40 156 -40 128 Q -130 148 -170 84 Q -230 50 -210 -20 Z" fill={coat} {...stroke} strokeWidth={13} />
      <path transform={`translate(0 ${by}) rotate(${run ? Math.sin(w) * 10 : Math.sin(f / 9) * 2})`} d="M 110 -70 Q 20 -110 -90 -60 Q -170 -20 -186 50 Q -130 34 -110 66 Q -70 40 -40 80 Q 0 44 40 72 Q 110 20 110 -70 Z" fill={coat === DARK ? '#4B4768' : coat} {...stroke} strokeWidth={11} /><path transform={`translate(0 ${by})`} d="M -186 50 Q -130 34 -110 66 Q -70 40 -40 80 Q -90 100 -130 90 Q -176 84 -186 50 Z" fill="#fff" {...stroke} strokeWidth={9} />
      {!flat && leg(40, Math.PI, kick)}
    </g>
  );
};

export const Egg: React.FC<{x: number; y: number; r?: number; rot?: number; face?: boolean}> = ({x, y, r = 44, rot = 0, face}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${r / 44})`}><path d="M 0 -56 Q 44 -30 44 12 Q 40 50 0 52 Q -40 50 -44 12 Q -44 -30 0 -56 Z" fill="#FFF6DE" {...stroke} strokeWidth={10} /><circle cx={-14} cy={-10} r={4} fill="#D9C79A" /><circle cx={16} cy={20} r={4} fill="#D9C79A" />{face && <g><circle cx={-13} cy={2} r={5} fill={INK} /><circle cx={13} cy={2} r={5} fill={INK} /></g>}</g>;
export const Savanna: React.FC<{f?: number; y?: number; pan?: number; dusk?: boolean; id?: string}> = ({f = 0, y = 1180, pan = 0, dusk, id = 'sv'}) => (
  <g><defs><linearGradient id={id} x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor={dusk ? '#E8622C' : '#7CC8FF'} /><stop offset="1" stopColor={dusk ? '#FFD27A' : '#FFF0C9'} /></linearGradient></defs><rect width={1080} height={y + 40} fill={`url(#${id})`} /><circle cx={860} cy={400} r={90} fill={dusk ? '#FFF0B0' : '#FFD23F'} {...stroke} />
    {[0, 1, 2].map((i) => { const x = ((i * 620 + 200 - pan * 0.4) % 1860 + 1860) % 1860 - 300; return <g key={i} transform={`translate(${x} ${y - 10})`}><path d="M 0 0 Q 10 -120 -20 -200 M 4 -110 Q 50 -150 70 -210" fill="none" {...stroke} strokeWidth={24} /><path d="M -170 -200 Q -120 -290 0 -276 Q 130 -300 180 -204 Q 90 -180 0 -190 Q -90 -176 -170 -200 Z" fill="#6E9A3C" {...stroke} strokeWidth={12} /></g>; })}
    <path d={`M -20 ${y} Q 300 ${y - 26} 620 ${y} T 1100 ${y - 6} V 1960 H -20 Z`} fill={dusk ? '#C9803A' : '#EBC06A'} {...stroke} strokeWidth={13} />{Array.from({length: 14}, (_, i) => { const x = ((i * 211 - pan) % 1300 + 1300) % 1300 - 100, yy = y + 60 + ((i * 83) % 560); return <path key={i} d={`M ${x} ${yy} l -16 -36 M ${x} ${yy} l 2 -46 M ${x} ${yy} l 20 -34`} stroke={dusk ? '#8A5220' : '#B8893A'} strokeWidth={9} strokeLinecap="round" />; })}</g>
);
export const Bush: React.FC<{s?: number; f?: number}> = ({s = 1, f = 0}) => <g transform={`scale(${s}) rotate(${Math.sin(f / 6)})`}><path d="M -210 0 Q -270 -90 -180 -150 Q -180 -260 -70 -250 Q 0 -330 90 -256 Q 200 -260 196 -150 Q 270 -80 210 0 Z" fill="#4FA84A" {...stroke} strokeWidth={14} /><path d="M -110 -90 q 20 -40 50 -10 M 40 -150 q 24 -36 50 -6 M 90 -60 q 20 -30 44 -4" fill="none" stroke="#2E7A34" strokeWidth={12} strokeLinecap="round" /></g>;
/** Sitting-up lion, side view facing left, ground on y = 0, about 430 tall. */
export const Lion: React.FC<{f: number; s?: number; mood?: 'mean' | 'dizzy'}> = ({f, s = 1, mood = 'mean'}) => <g transform={`scale(${s})`}><path d={`M 170 -60 Q 280 -80 ${270 + Math.sin(f / 5) * 20} -210`} fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d={`M 170 -60 Q 280 -80 ${270 + Math.sin(f / 5) * 20} -210`} fill="none" stroke="#F2B04A" strokeWidth={22} strokeLinecap="round" /><circle cx={270 + Math.sin(f / 5) * 20} cy={-216} r={30} fill="#A8551F" {...stroke} /><path d="M -90 0 V -190 Q 60 -270 180 -120 Q 220 -40 190 0 Z" fill="#F2B04A" {...stroke} strokeWidth={13} /><path d="M -30 0 V -90" {...stroke} strokeWidth={10} /><g transform={`translate(-90 -280) rotate(${Math.sin(f / 6) * 3})`}>{Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos(i * 0.524) * 130} cy={Math.sin(i * 0.524) * 130} r={48} fill="#A8551F" {...stroke} strokeWidth={12} />)}<circle r={128} fill="#A8551F" /><circle r={106} fill="#F2B04A" {...stroke} strokeWidth={12} />{mood === 'mean' ? <g><circle cx={-42} cy={-14} r={13} fill={INK} /><circle cx={42} cy={-14} r={13} fill={INK} /><path d="M -72 -50 L -20 -34 M 72 -50 L 20 -34" {...stroke} strokeWidth={12} /></g> : <g {...stroke} strokeWidth={10}><path d="M -58 -30 L -26 2 M -26 -30 L -58 2 M 26 -30 L 58 2 M 58 -30 L 26 2" /></g>}<path d="M -20 16 H 20 L 0 38 Z" fill={INK} /><path d="M -40 56 Q 0 34 40 56 L 30 74 H -30 Z" fill="#fff" {...stroke} strokeWidth={9} /></g></g>;
