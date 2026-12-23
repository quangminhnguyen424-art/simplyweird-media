/** Props for try-it-at-home science Shorts (Jan 2027): spoons, ice cube, pointing hand, thermometer, heat blob, kitchen backdrop pieces. Draw inside an <svg>. */
import React from 'react';
import {random} from 'remotion';
import {INK, ORG, YEL, RED} from './kit';
import {stroke} from './people';

/** Standing spoon, bowl up, about 170 wide and 640 tall, centred on (0, 0). face = little eyes on the bowl. */
export const Spoon: React.FC<{wood?: boolean; s?: number; face?: 'calm' | 'smug' | 'shock' | null; f?: number}> = ({wood, s = 1, face = null, f = 0}) => {
  const c = wood ? '#D79A55' : '#C9D6E8', d = wood ? '#B4753A' : '#97A9C6', hi = wood ? '#EDBE83' : '#F7FBFF';
  return (
    <g transform={`scale(${s})`}>
      <path d={wood ? 'M -24 -90 L -20 300 Q 0 330 20 300 L 24 -90 Z' : 'M -17 -90 L -30 290 Q 0 330 30 290 L 17 -90 Z'} fill={c} {...stroke} strokeWidth={11} /><path d={wood ? 'M 8 -70 L 8 290' : 'M 8 -70 L 14 280'} stroke={d} strokeWidth={9} strokeLinecap="round" />
      <ellipse cy={-200} rx={96} ry={132} fill={c} {...stroke} strokeWidth={12} /><ellipse cy={-206} rx={70} ry={102} fill={d} /><ellipse cx={6} cy={-196} rx={62} ry={92} fill={c} />
      {wood ? <path d="M -40 -250 Q -10 -220 -34 -150 M 30 -268 Q 50 -210 24 -140 M -6 0 V 150" stroke={d} strokeWidth={6} fill="none" strokeLinecap="round" /> : <><path d="M -44 -262 Q -62 -200 -44 -150" stroke={hi} strokeWidth={15} fill="none" strokeLinecap="round" /><path d="M -30 -290 Q -20 -300 -8 -304" stroke={hi} strokeWidth={12} fill="none" strokeLinecap="round" /></>}
      {face && <g><circle cx={-28} cy={-214} r={face === 'shock' ? 21 : 18} fill="#fff" {...stroke} strokeWidth={6} /><circle cx={34} cy={-214} r={face === 'shock' ? 21 : 18} fill="#fff" {...stroke} strokeWidth={6} /><circle cx={-25 + Math.sin(f / 11) * 5} cy={-212} r={8} fill={INK} /><circle cx={37 + Math.sin(f / 11) * 5} cy={-212} r={8} fill={INK} />
        {face === 'smug' && <path d="M -52 -240 L -8 -228 M 58 -240 L 14 -228" {...stroke} strokeWidth={9} />}<path d={{calm: 'M -14 -170 H 22', smug: 'M -18 -174 Q 12 -146 34 -180', shock: 'M -8 -164 q 12 -22 24 0 q -12 24 -24 0 Z'}[face]} fill={face === 'shock' ? '#7A1F35' : 'none'} {...stroke} strokeWidth={8} /></g>}
    </g>
  );
};

/** Ice cube, bottom on y = 0. melt 0 = fresh 200 px cube, 1 = only a puddle. */
export const IceCube: React.FC<{melt?: number; s?: number; face?: boolean; f?: number}> = ({melt = 0, s = 1, face, f = 0}) => {
  const k = 1 - melt, w = 100 * (0.35 + 0.65 * k), h = 190 * k, r = 26 + melt * 34;
  return (
    <g transform={`scale(${s})`}>
      {melt > 0.02 && <ellipse cy={2} rx={90 + melt * 110} ry={12 + melt * 16} fill="#8FD6FF" stroke={INK} strokeWidth={8} />}{melt > 0.02 && <ellipse cx={-30 - melt * 40} cy={-2} rx={24 + melt * 26} ry={5} fill="#E3F6FF" />}
      {k > 0.06 && <g><rect x={-w} y={-h} width={w * 2} height={h} rx={Math.min(r, h / 2)} fill="#BFE9FF" {...stroke} strokeWidth={11} /><path d={`M ${-w + 26} ${-h + 34} V ${-h * 0.45}`} stroke="#fff" strokeWidth={15} strokeLinecap="round" opacity={k} /><path d={`M ${w - 40} ${-h * 0.3} L ${w - 70} ${-h * 0.18}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={k} />
        {face && k > 0.3 && <g transform={`translate(4 ${-h * 0.5})`}><circle cx={-28} r={10} fill={INK} /><circle cx={28} r={10} fill={INK} /><path d={melt > 0.1 ? 'M -14 34 Q 0 16 14 34' : 'M -14 26 H 14'} fill="none" {...stroke} strokeWidth={8} /></g>}</g>}
      {melt > 0.05 && melt < 0.95 && [0, 1, 2].map((i) => { const q = ((f * 1.6 + i * 13) % 40) / 40; return <circle key={i} cx={(i - 1) * w * 0.9} cy={-h * (1 - q)} r={9} fill="#5BBCF5" stroke={INK} strokeWidth={4} opacity={1 - q * 0.4} />; })}
    </g>
  );
};

/** Pointing hand, fingertip at (0, 0) pointing down. cold 0..1 tints the tip blue, hot tints it red. */
export const Hand: React.FC<{s?: number; cold?: number; hot?: number; rot?: number; skin?: string; sleeve?: string; id?: string}> = ({s = 1, cold = 0, hot = 0, rot = 0, skin = '#F2B48F', sleeve = '#FF5C8A', id = 'h'}) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <defs><linearGradient id={'tip' + id} x1="0" x2="0" y1="1" y2="0"><stop offset="0" stopColor={hot > cold ? '#FF3B30' : '#5AA9FF'} stopOpacity={Math.max(hot, cold)} /><stop offset="1" stopColor={skin} stopOpacity={0} /></linearGradient></defs>
    <path d="M -60 -560 H 200 V -800 H -60 Z" fill={sleeve} {...stroke} strokeWidth={13} /><path d="M -84 -480 Q -84 -570 0 -570 H 150 Q 226 -570 226 -480 V -350 Q 226 -262 150 -262 H 40 L -84 -300 Z" fill={skin} {...stroke} strokeWidth={13} />
    <path d="M 52 -300 V -240 Q 52 -206 88 -206 Q 122 -206 122 -240 V -330 M 122 -260 Q 126 -222 158 -222 Q 190 -224 190 -262 V -340" fill={skin} {...stroke} strokeWidth={11} />
    <path d="M -50 -330 V -46 Q -50 0 0 0 Q 50 0 50 -46 V -330" fill={skin} {...stroke} strokeWidth={13} /><path d="M -44 -200 V -46 Q -44 -6 0 -6 Q 44 -6 44 -46 V -200 Z" fill={`url(#tip${id})`} /><path d="M -26 -240 H 22" stroke={INK} strokeWidth={6} opacity={0.45} strokeLinecap="round" />
    <path d="M -84 -440 Q -150 -420 -140 -350 Q -120 -300 -60 -330" fill={skin} {...stroke} strokeWidth={12} />
  </g>
);

/** Thermometer, 90 wide, h tall, top-left at (-45, 0). v = 0..1 fill. */
export const Thermo: React.FC<{h?: number; v: number; c?: string}> = ({h = 420, v, c = RED}) => (
  <g><rect x={-34} y={0} width={68} height={h} rx={34} fill="#fff" {...stroke} strokeWidth={11} /><circle cy={h + 10} r={58} fill={c} {...stroke} strokeWidth={11} /><rect x={-15} y={24 + (h - 60) * (1 - v)} width={30} height={(h - 60) * v + 40} rx={14} fill={c} />{[0.2, 0.4, 0.6, 0.8].map((k) => <path key={k} d={`M 34 ${h * k} H 12`} stroke={INK} strokeWidth={6} />)}<circle cx={-18} cy={h - 8} r={12} fill="#fff" opacity={0.7} /></g>
);

/** Little glowing blob of heat with a face. */
export const Heat: React.FC<{x: number; y: number; r?: number; face?: boolean; o?: number}> = ({x, y, r = 30, face, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${r / 30})`} opacity={o}><circle r={44} fill={ORG} opacity={0.3} /><path d="M 0 -42 Q 14 -26 26 -14 Q 38 10 20 26 Q 0 38 -20 26 Q -38 8 -24 -14 Q -12 -14 0 -42 Z" fill={ORG} stroke={INK} strokeWidth={6} strokeLinejoin="round" /><path d="M 0 -8 Q 16 6 10 20 Q 0 27 -10 20 Q -16 8 0 -8 Z" fill={YEL} />{face && <g><circle cx={-9} cy={2} r={4.5} fill={INK} /><circle cx={9} cy={2} r={4.5} fill={INK} /></g>}</g>
);

/** Wood grain slab: rect with grain lines. */
export const Slab: React.FC<{x: number; y: number; w: number; h: number; wood?: boolean; id?: string}> = ({x, y, w, h, wood, id = ''}) => (
  <g><rect x={x} y={y} width={w} height={h} rx={22} fill={wood ? '#CF9150' : '#B9C8DE'} {...stroke} strokeWidth={13} />{wood ? Array.from({length: Math.floor(h / 46)}, (_, i) => <path key={i} d={`M ${x + 24} ${y + 34 + i * 46} q ${w * 0.25} ${(random(id + 'g' + i) - 0.5) * 34} ${w * 0.5} 0 t ${w * 0.5 - 48} 0`} fill="none" stroke="#A96C33" strokeWidth={7} strokeLinecap="round" />) : <path d={`M ${x + 40} ${y + h - 30} L ${x + 40 + h * 0.6} ${y + 30} M ${x + 110} ${y + h - 30} L ${x + 110 + h * 0.6} ${y + 30} M ${x + w - 190} ${y + h - 30} L ${x + w - 190 + h * 0.5} ${y + 40}`} stroke="#EAF1FB" strokeWidth={20} strokeLinecap="round" />}</g>
);
