/** Candle under a glass in a plate of water (Jan 2027). Everything is drawn around the glass center x = 0; table top y = 0. Draw inside an <svg>. */
import React from 'react';
import {INK} from './kit';
import {stroke} from './people';

export const FlameUp: React.FC<{f: number; k?: number; face?: 'happy' | 'worried' | 'none'}> = ({f, k = 1, face = 'none'}) => k <= 0.02 ? null : (
  <g transform={`scale(${k * (1 + Math.sin(f / 2.3) * 0.03)} ${k * (1 + Math.sin(f / 1.7) * 0.06)}) rotate(${Math.sin(f / 4) * 3})`}>
    <ellipse cy={-70} rx={120} ry={140} fill="#FFD23F" opacity={0.2} /><path d="M 0 -180 Q 74 -84 56 -34 Q 40 4 0 4 Q -40 4 -56 -34 Q -74 -84 0 -180 Z" fill="#FF9A2E" {...stroke} strokeWidth={11} /><path d="M 0 -112 Q 38 -56 28 -26 Q 18 -4 0 -4 Q -18 -4 -28 -26 Q -38 -56 0 -112 Z" fill="#FFE680" />
    {face !== 'none' && <g><circle cx={-19} cy={-52} r={8} fill={INK} /><circle cx={19} cy={-52} r={8} fill={INK} />{face === 'happy' ? <path d="M -14 -32 Q 0 -16 14 -32" fill="none" {...stroke} strokeWidth={7} /> : <circle cy={-28} r={7} fill={INK} />}</g>}
  </g>
);
export const Smoke: React.FC<{f: number}> = ({f}) => <g>{[0, 1, 2].map((i) => { const q = ((f + i * 14) % 42) / 42; return <circle key={i} cx={Math.sin(q * 7 + i) * 18} cy={-20 - q * 150} r={12 + q * 24} fill="#C9CEDA" opacity={0.6 * (1 - q)} />; })}</g>;

/**
 * lift = how far the glass floats above the plate (0 = down), water = inside level 0..1 (0 = same as the plate),
 * flame 0..1, smoke, bubbles (hot air leaving at the rim), fog = drops on the glass, dots = air molecules (speed 0..1.5).
 */
export const Rig: React.FC<{f: number; lift?: number; glass?: boolean; water?: number; flame?: number; face?: 'happy' | 'worried' | 'none'; smoke?: boolean; bubbles?: number; fog?: number; dots?: number; dotN?: number; dye?: string}> = ({f, lift = 0, glass = true, water = 0, flame = 1, face = 'none', smoke, bubbles = 0, fog = 0, dots, dotN = 14, dye = '#2FA8E8'}) => {
  const W = 190, H = 620, base = -34, top = base - water * 250, wav = (y: number, a: number, b: number, o: number) => `M ${a} ${y} ${Array.from({length: 8}, (_, i) => `Q ${a + ((b - a) / 8) * (i + 0.5)} ${y + (i % 2 ? 1 : -1) * 8 * Math.sin(f / 6 + o)} ${a + ((b - a) / 8) * (i + 1)} ${y}`).join(' ')}`;
  return (
    <g>
      <ellipse cy={26} rx={480} ry={30} fill="#00000033" />
      <path d="M -470 -64 Q -430 20 -300 24 H 300 Q 430 20 470 -64 Z" fill="#F4F1FF" {...stroke} strokeWidth={13} />
      <path d={`${wav(-44, -446, 446, 0)} Q 410 4 300 6 H -300 Q -410 4 -446 -44 Z`} fill={dye} opacity={0.92} />
      {glass && water > 0 && <path d={`${wav(top, -W + 10, W - 10, 2)} V -6 H ${-W + 10} Z`} fill={dye} opacity={0.9} />}
      <path d="M -52 0 V -250 Q 0 -268 52 -250 V 0 Z" fill="#FFF3D6" {...stroke} strokeWidth={12} /><path d="M -52 -250 Q -44 -200 -34 -216 Q -26 -176 -14 -232 Q 20 -246 52 -250 Q 0 -268 -52 -250 Z" fill="#FFE0A0" /><path d="M 0 -256 V -290" {...stroke} strokeWidth={10} />
      {glass && water > 0 && <path d={`M -58 ${top + 6} H 58 V 0 H -58 Z`} fill={dye} opacity={0.5} />}
      <g transform="translate(0 -278)"><FlameUp f={f} k={flame} face={face} />{smoke && <Smoke f={f} />}</g>
      {glass && <g transform={`translate(0 ${-lift})`}>
        {dots !== undefined && Array.from({length: dotN}, (_, i) => { const sp = 0.4 + dots * 2.2, hgt = Math.max(120, H - 60 + top + 34); const tri = (v: number) => Math.abs(((v % 2) + 2) % 2 - 1); const x = -W + 40 + tri(f * 0.012 * sp * (1 + (i % 3) * 0.3) + i * 0.37) * (2 * W - 80), y = -H + 40 + tri(f * 0.009 * sp * (1 + (i % 4) * 0.25) + i * 0.61) * (hgt - 30); return <circle key={i} cx={x} cy={y} r={15} fill={dots > 0.6 ? '#FF7A4A' : '#BFE3FF'} {...stroke} strokeWidth={6} />; })}
        <path d={`M ${-W} -14 V ${-H + 60} Q ${-W} ${-H} ${-W + 60} ${-H} H ${W - 60} Q ${W} ${-H} ${W} ${-H + 60} V -14`} fill="#DDF3FF" fillOpacity={0.2} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M ${-W} -14 V ${-H + 60} Q ${-W} ${-H} ${-W + 60} ${-H} H ${W - 60} Q ${W} ${-H} ${W} ${-H + 60} V -14`} fill="none" stroke="#E9F8FF" strokeWidth={10} strokeLinecap="round" /><path d={`M ${-W + 40} ${-H + 90} V ${-H + 260}`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} />
        {fog > 0 && Array.from({length: 16}, (_, i) => { const side = i % 2 ? 1 : -1, x = side * (W - 34 - ((i * 37) % 50)), y = -H + 70 + ((i * 71) % 330) + (i % 5 === 0 ? (f * 1.4) % 40 : 0); return fog * 16 > i ? <path key={i} d={`M ${x} ${y - 20} Q ${x + 16} ${y} ${x} ${y + 12} Q ${x - 16} ${y} ${x} ${y - 20} Z`} fill="#9FDCFF" stroke={INK} strokeWidth={5} /> : null; })}
      </g>}
      {bubbles > 0 && Array.from({length: 8}, (_, i) => { const q = ((f * 1.1 + i * 9) % 36) / 36, s = i % 2 ? 1 : -1; return <circle key={i} cx={s * (W + 24 + q * 70 + (i % 3) * 20)} cy={-10 - q * 70} r={(10 + (i % 3) * 6) * bubbles} fill="#E9F8FF" stroke={INK} strokeWidth={6} opacity={q > 0.85 ? 0 : 1} />; })}
    </g>
  );
};
