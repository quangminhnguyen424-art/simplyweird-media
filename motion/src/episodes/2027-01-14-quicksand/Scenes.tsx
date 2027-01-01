import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, YEL, TEAL, ORG, RED} from '../../kit';
import {Stage, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Person, Pickup, stroke} from '../../people';
import type {Mood} from '../../people';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Can quicksand swallow you? Sources: research.md. The voice is not recorded yet; every cue is tied to a word, so the pictures follow the real take.
export const title = 'can quicksand swallow you?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const G: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>;

const Y0 = 1080;
/** Beach with a pit seen from the side. wet 0..1 = sand turned into soup. */
const Beach: React.FC<{f: number; sea?: number}> = ({f, sea = 0}) => <g>
  {[180, 620].map((x, i) => <path key={x} transform={`translate(${x + ((f * (0.5 + i * 0.2)) % 200)} ${380 + i * 120})`} d="M -120 0 Q -120 -50 -60 -50 Q -30 -100 30 -76 Q 90 -90 96 -40 Q 140 -30 120 0 Z" fill="#fff" {...stroke} strokeWidth={9} opacity={0.9} />)}
  <path d={`M -20 ${900 - sea * 60} Q 260 ${880 - sea * 60 + Math.sin(f / 9) * 10} 540 ${900 - sea * 60} T 1100 ${900 - sea * 60} V ${Y0 + 40} H -20 Z`} fill="#2FA8E0" {...stroke} strokeWidth={12} />
</g>;
const Ground: React.FC = () => <path d={`M -20 ${Y0} H 180 Q 200 1560 540 1570 Q 880 1560 900 ${Y0} H 1100 V 1960 H -20 Z`} fill="#D9A24E" {...stroke} strokeWidth={14} />;
const Pit: React.FC<{f: number; wet?: number; o?: number}> = ({f, wet = 1, o = 0.72}) => <g><path d={`M 180 ${Y0} ${wet > 0.5 ? `Q 300 ${Y0 - 18 + Math.sin(f / 6) * 14} 420 ${Y0} T 660 ${Y0} T 900 ${Y0}` : `H 900`} Q 880 1560 540 1570 Q 200 1560 180 ${Y0} Z`} fill={wet > 0.5 ? '#B98440' : '#E6BB6C'} opacity={o} /><path d={`M 180 ${Y0} ${wet > 0.5 ? `Q 300 ${Y0 - 18 + Math.sin(f / 6) * 14} 420 ${Y0} T 660 ${Y0} T 900 ${Y0}` : `H 900`}`} fill="none" {...stroke} strokeWidth={14} />
  {Array.from({length: 26}, (_, i) => <circle key={i} cx={270 + (Math.abs(Math.sin(i * 12.9)) * 7919 % 1) * 540} cy={Y0 + 60 + (Math.abs(Math.sin(i * 78.2)) * 4391 % 1) * 330 + (wet > 0.5 ? Math.sin(f / 8 + i) * 12 : 0)} r={7 + (i % 3) * 3} fill="#8A5F28" opacity={0.6} />)}</g>;
const Guy: React.FC<{f: number; y: number; mood?: Mood; wave?: boolean; lean?: number; x?: number; noLegs?: boolean}> = ({f, y, mood = 'calm', wave, noLegs, lean = 0, x = 540}) => <Person f={f} x={x} y={y} s={1.55} lean={lean} mood={mood} shirt={RED} hands={wave ? [[110, -260 + Math.sin(f / 2) * 26], [-110, -260 - Math.sin(f / 2) * 26]] : [[104, -70], [-104, -70]]} feet={[[34, 160], [-34, 160]]} bend={[1, -1]} noLegs={noLegs} />;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const ca = cue('hook', "can't"), re = cue('hook', 'Real'), so = cue('hook', 'So'); const movie = f < re - 4; const y = movie ? lin(f, 0, re - 6, Y0 - 20, Y0 + 380) : Y0 + 20;
  return (
    <Stage top="#7CC8FF" bottom="#8A5F28"><S><Beach f={f} /><Ground /><Guy f={f} y={y} mood={movie ? 'shock' : 'suspect'} wave={movie} noLegs={movie} /><Pit f={f} o={movie ? 0.94 : 0.72} />{movie && <><rect width={1080} height={420} fill="#0B0B14" /><rect y={1640} width={1080} height={280} fill="#0B0B14" />{Array.from({length: 9}, (_, i) => <rect key={i} x={30 + i * 120} y={1660} width={60} height={40} rx={8} fill="#fff" />)}</>}</S>
      <Head y={movie ? 275 : 140} size={124} at={movie ? -30 : f < so - 5 ? re - 4 : so - 5}>{movie ? <>in the <Yel>movies</Yel></> : f < so - 5 ? <>in <Yel>real</Yel> life</> : <>so <Yel>what</Yel> then?</>}</Head>{f > ca - 4 && f < so - 5 && <Stamp text="CAN'T" x={540} y={410} at={ca - 4} size={190} />}</Stage>
  );
};

const Soup: React.FC = () => {
  const f = useCurrentFrame(); const it = cue('soup', 'It'), ga = cue('soup', 'gaps'), st = cue('soup', 'step'), so = cue('soup', 'soup');
  if (f < it - 5) { const fill = lin(f, ga - 22, ga + 8, 0, 1); return <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><clipPath id="zoom"><circle cx={540} cy={860} r={430} /></clipPath><circle cx={540} cy={860} r={430} fill="#FFF3D6" /><g clipPath="url(#zoom)"><rect x={100} y={1300 - fill * 880} width={880} height={900} fill="#5CC3FF" />{Array.from({length: 25}, (_, i) => { const c = i % 5, r = Math.floor(i / 5); return <g key={i} transform={`translate(${150 + c * 200 + (r % 2) * 90} ${480 + r * 190 + Math.sin(f / 9 + i) * 5})`}><circle r={82} fill={['#E6BB6C', '#D9A24E', '#F0CB85'][i % 3]} {...stroke} strokeWidth={13} />{i === 12 && <><circle cx={-22} cy={-6} r={10} fill={INK} /><circle cx={22} cy={-6} r={10} fill={INK} /><path d="M -14 22 Q 0 36 14 22" fill="none" {...stroke} /></>}</g>; })}</g><circle cx={540} cy={860} r={430} fill="none" {...stroke} strokeWidth={24} /></S><Head y={140} size={118} at={f < ga - 22 ? 0 : ga - 22}>{f < ga - 22 ? <>loose <Yel>sand</Yel></> : <>+ <Yel>water</Yel> in gaps</>}</Head></Stage>; }
  const wet = f > st - 2; const y = wet ? Y0 - 210 + Math.min(150, (f - st) * 5) : lerp(f, st - 14, st - 2, Y0 - 330, Y0 - 210);
  return (
    <Stage top="#7CC8FF" bottom="#8A5F28"><S><Beach f={f} /><Ground /><Guy f={f} y={y} mood={wet ? 'shock' : 'happy'} wave={wet} /><Pit f={f} wet={wet ? 1 : 0} o={wet ? 0.72 : 1} />{f > so - 5 && <g transform={`translate(540 1330) scale(${sp(f, so - 5, 9)})`}><path d="M -210 -50 H 210 Q 200 110 80 130 H -80 Q -200 110 -210 -50 Z" fill="#fff" {...stroke} strokeWidth={14} /><ellipse cy={-50} rx={210} ry={50} fill="#B98440" {...stroke} strokeWidth={14} /><T x={0} y={70} s={90}>SOUP</T></g>}</S>
      <Head y={140} size={124} at={f < st - 5 ? it - 5 : f < so - 5 ? st - 5 : so - 5}>{f < st - 5 ? <>looks <Yel>solid</Yel></> : f < so - 5 ? <Yel>oh no</Yel> : <>sand <Yel>soup</Yel></>}</Head></Stage>
  );
};

const Sink: React.FC = () => {
  const f = useCurrentFrame(); const an = cue('sink', 'Ankles'), kn = cue('sink', 'Knees'), th = cue('sink', 'Thighs'), a2 = cue('sink', 'And'), st = cue('sink', 'stop'); const stop = f > st - 5;
  const y = f < an ? Y0 - 230 : f < kn ? lerp(f, an - 4, an + 8, Y0 - 230, Y0 - 190) : f < th ? lerp(f, kn - 4, kn + 8, Y0 - 190, Y0 - 120) : f < a2 ? lerp(f, th - 4, th + 8, Y0 - 120, Y0 - 50) : lerp(f, a2, st, Y0 - 50, Y0 + 20) + (stop ? Math.sin(f / 7) * 8 : 0);
  const lab = f < an - 4 ? '' : f < kn - 4 ? 'ankles' : f < th - 4 ? 'knees' : f < a2 ? 'thighs' : 'waist';
  return (
    <Stage top="#7CC8FF" bottom="#8A5F28"><S><Beach f={f} /><Ground /><Guy f={f} y={y} mood={stop ? 'suspect' : 'shock'} wave={!stop} /><Pit f={f} />{lab && <g transform="translate(850 960)"><T x={0} y={0} s={84} c="#fff" o>{lab}</T><path d="M -140 90 H 120" stroke={RED} strokeWidth={16} strokeDasharray="30 20" strokeLinecap="round" /></g>}</S>
      <Head y={140} size={stop ? 170 : 126} at={stop ? st - 5 : 0}>{stop ? <Yel>STOP.</Yel> : <>going <Yel>down...</Yel></>}</Head></Stage>
  );
};

const Bucket: React.FC<{c: string; label: string; w: string; f: number; at: number}> = ({c, label, w, f, at}) => <g transform={`scale(${sp(f, at, 10)})`}><path d="M -120 -160 Q 0 -320 120 -160" fill="none" {...stroke} strokeWidth={14} /><path d="M -150 -160 H 150 L 110 120 H -110 Z" fill="#8A94AD" {...stroke} strokeWidth={14} /><ellipse cy={-160} rx={150} ry={40} fill={c} {...stroke} strokeWidth={13} /><T x={0} y={10} s={label.length > 5 ? 50 : 80} c="#fff">{label}</T><T x={0} y={90} s={70} c={YEL}>{w}</T></g>;
const Float: React.FC = () => {
  const f = useCurrentFrame(); const a = cue('float', 'A'), tw = cue('float', 'twice'), y2 = cue('float', 'much'), it = cue('float', "It's"), be = cue('float', 'beach');
  if (f < a - 5) return <Stage top="#7CC8FF" bottom="#8A5F28"><S><Beach f={f} /><Ground /><Guy f={f} y={Y0 + 10 + Math.sin(f / 6) * 16} mood="happy" /><Pit f={f} /><g transform={`translate(540 ${Y0 - 20 + Math.sin(f / 6) * 16})`}><path d="M -170 0 Q -170 -66 0 -66 Q 170 -66 170 0 Q 170 66 0 66 Q -170 66 -170 0 Z M -90 0 Q -90 24 0 24 Q 90 24 90 0 Q 90 -24 0 -24 Q -90 -24 -90 0 Z" fillRule="evenodd" fill={ORG} {...stroke} strokeWidth={13} /></g></S><Head y={140} size={132} at={0}>you <Yel>float!</Yel></Head></Stage>;
  if (f < it - 5) { const t = sp(f, y2 - 6, 10) * 9; return <Stage top="#17A673" bottom="#07493A" light="#D6FFE5" rays><S><path d="M 540 1350 L 440 1500 H 640 Z" fill={YEL} {...stroke} strokeWidth={14} /><g transform={`rotate(${-t} 540 1340)`}><rect x={90} y={1310} width={900} height={44} rx={20} fill="#fff" {...stroke} strokeWidth={14} /><G x={260} y={1180} s={1.05}><Bucket f={f} at={a - 5} c="#B98440" label="SAND" w="x2" /></G><G x={820} y={1180} s={1.05}><Bucket f={f} at={y2 - 6} c="#F2B48F" label="YOU" w="x1" /></G>{f > y2 && <Person f={f} x={820} y={960} s={0.7} mood="happy" shirt={RED} hands={[[90, -60], [-90, -60]]} feet={[[20, 30], [-20, 30]]} noLegs />}</g></S><Head y={140} size={f > tw - 5 ? 120 : 122} at={f > tw - 5 ? tw - 5 : a - 5}>{f > tw - 5 ? <><Yel>2x</Yel> as heavy</> : <>one <Yel>bucket</Yel></>}</Head></Stage>; }
  const p = f < be ? lin(f, it, be, 0, 1) : 1 - sp(f, be, 7, 200); return (
    <Stage top="#58BDF5" bottom="#0E5C94"><S><path d={`M -20 1000 Q 260 ${980 + Math.sin(f / 8) * 14} 540 1000 T 1100 1000 V 1960 H -20 Z`} fill="#2FA8E0" {...stroke} strokeWidth={13} /><Person f={f} x={330} y={1000 + p * 40} s={1.4} lean={14 + p * 14} mood={p > 0.4 ? 'strain' : 'shock'} shirt={TEAL} hands={[[190, -70 + p * 90], [150, -90 + p * 90]]} feet={[[34, 160], [-34, 160]]} bend={[1, 1]} />
      <g transform={`translate(700 ${900 + p * 260 - (f > be ? (1 - p) * 120 : 0)}) rotate(${f * 2})`}><circle r={170} fill="#fff" {...stroke} strokeWidth={15} />{[RED, YEL, '#3E9BFF'].map((c, i) => <path key={i} transform={`rotate(${i * 120})`} d="M 0 0 L 0 -168 A 168 168 0 0 1 145 -84 Z" fill={c} {...stroke} strokeWidth={10} />)}<circle r={30} fill="#fff" {...stroke} /></g><path d={`M -20 1060 Q 260 ${1040 + Math.sin(f / 7) * 14} 540 1060 T 1100 1060 V 1960 H -20 Z`} fill="#1E8AC4" opacity={0.6} /></S><Head y={140} size={126} at={f > be - 2 ? be - 2 : it - 5}>{f > be - 2 ? <Yel>BLOOP!</Yel> : <>try to <Yel>sink it</Yel></>}</Head></Stage>
  );
};

const Stuck: React.FC = () => {
  const f = useCurrentFrame(); const pa = cue('stuck', 'packs'), pu = cue('stuck', 'Pulling'), li = cue('stuck', 'lifting'), ca = cue('stuck', 'car'); const k = sp(f, pa - 5, 10);
  if (f > li - 6) return <Stage top="#FF9F45" bottom="#9A4A12" light="#FFF0C9" rays><S><path d="M -20 1400 H 1100 V 1960 H -20 Z" fill="#8A4A1A" {...stroke} strokeWidth={13} /><Person f={f} x={540} y={1180} s={1.4} mood="strain" shirt={RED} hands={[[110, -330 + Math.sin(f) * 5], [-110, -330 + Math.sin(f + 1) * 5]]} feet={[[70, 156], [-70, 156]]} bend={[1, -1]} /><G x={540} y={700 + (1 - sp(f, li - 6, 9)) * -500 + Math.sin(f) * 4} s={1.6}><Pickup c="#3E9BFF" /></G></S><Head y={140} size={122} at={f > ca - 5 ? ca - 5 : li - 6}>like a <Yel>car!</Yel></Head></Stage>;
  const tug = f > pu - 5 ? Math.abs(Math.sin((f - pu) / 4)) * 14 : 0;
  return (
    <Stage top="#D9A24E" bottom="#6B4318"><S><rect y={420} width={1080} height={1500} fill="#B98440" />{[-1, 1].map((q) => <g key={q} transform={`translate(${540 + q * 130} ${1120 - (q > 0 ? tug : 0)})`}><path d="M 0 -760 V 0" stroke={INK} strokeWidth={142} strokeLinecap="round" /><path d="M 0 -760 V 0" stroke="#3B4A8C" strokeWidth={118} strokeLinecap="round" /><path d="M -80 70 Q -80 -50 10 -50 Q 60 -50 90 0 Q 170 10 170 70 Z" fill="#fff" {...stroke} strokeWidth={15} /><path d="M 20 -20 l 34 24 M 50 -40 l 34 24" {...stroke} strokeWidth={10} /></g>)}
      {Array.from({length: 44}, (_, i) => { const a = i * 2.4, r = 250 + (i % 6) * 74; const kk = 1 + (1 - k) * 0.7; return <circle key={i} cx={560 + Math.cos(a) * r * kk * 1.05} cy={1140 + Math.sin(a) * r * 0.62 * kk} r={36 + (i % 3) * 8} fill={['#E6BB6C', '#D9A24E', '#F0CB85'][i % 3]} {...stroke} strokeWidth={10} />; })}
      {f > pu - 5 && <g transform={`translate(880 ${620 - tug * 3})`}><path d="M 0 -130 L 96 -10 H 42 V 120 H -42 V -10 H -96 Z" fill={YEL} {...stroke} strokeWidth={14} /></g>}</S>
      <Head y={140} size={122} at={f < pa - 5 ? 0 : f < pu - 5 ? pa - 5 : pu - 5}>{f < pa - 5 ? <>the <Yel>bad</Yel> part</> : f < pu - 5 ? <>packed <Yel>tight</Yel></> : <>pull... <Yel>nope</Yel></>}</Head></Stage>
  );
};

const Tide: React.FC = () => {
  const f = useCurrentFrame(); const be = cue('tide', 'Being'), bc = cue('tide', 'Because'), ti = cue('tide', 'tide'); const w = f > bc - 5 ? lin(f, bc, ti + 40, 0, 1) : 0;
  return (
    <Stage top={w > 0 ? '#5B6FB5' : '#7CC8FF'} bottom="#8A5F28"><S><Beach f={f} sea={w} /><Ground /><Guy f={f} y={Y0 + 20} mood={w > 0.25 ? 'shock' : f > be - 5 ? 'strain' : 'calm'} wave={w > 0.4} /><Pit f={f} />{w > 0 && <path d={`M -20 ${Y0 - w * 190} Q 160 ${Y0 - w * 190 - 40 + Math.sin(f / 5) * 26} 360 ${Y0 - w * 190} T 720 ${Y0 - w * 190} T 1100 ${Y0 - w * 190} V ${Y0 + 8} H -20 Z`} transform={`translate(${(1 - Math.min(1, w * 2.2)) * -1100} 0)`} fill="#2FA8E0" opacity={0.82} {...stroke} strokeWidth={12} />}</S>
      <Head y={140} size={124} at={f < be - 5 ? 0 : f < bc - 5 ? be - 5 : bc - 5}>{f < be - 5 ? <>sinking? <Yel>meh</Yel></> : f < bc - 5 ? <><Yel>stuck</Yel>? bad</> : <>uh oh, <Yel>tide!</Yel></>}</Head></Stage>
  );
};

const Out: React.FC = () => {
  const f = useCurrentFrame(); const ca = cue('out', 'Call'), dn = cue('out', "don't"), le = cue('out', 'Lean'), wi = cue('out', 'wiggle'), wa = cue('out', 'Water'), go = cue('out', 'go'); const ly = f > le - 5 ? sp(f, le - 5, 14, 60) : 0; const up = f > wa ? lin(f, wa, go + 14, 0, 1) : 0; const step = f < ca - 5 ? 0 : f < le - 5 ? 1 : f < wi - 5 ? 2 : 3;
  const wg = f > wi - 5 ? Math.sin(f / 6) * 26 : 0;
  return (
    <Stage top="#7CC8FF" bottom="#8A5F28"><S><Beach f={f} /><Ground /><Person f={f} x={560 + ly * 10} y={Y0 + 20 - up * 40} s={1.55} lean={-ly * 62} mood={ly > 0.5 ? 'happy' : 'shock'} shirt={RED} hands={ly > 0.5 ? [[-60, -230], [-190, 20]] : f > ca - 5 ? [[120, -270 + Math.sin(f / 2) * 24], [-104, -70]] : [[104, -70], [-104, -70]]} feet={[[34 + up * 130 + wg, 160 - up * 110], [-34 + up * 150 - wg, 160 - up * 90]]} bend={[1, -1]} /><Pit f={f} />
      {wa < f && [0, 1, 2, 3, 4].map((i) => { const q = ((f + i * 7) % 34) / 34; return <circle key={i} cx={470 + i * 50} cy={Y0 + 30 + q * 230} r={14} fill="#7FD8FF" {...stroke} strokeWidth={6} opacity={1 - q * 0.6} />; })}
      {step === 1 && <g transform={`translate(830 ${700}) scale(${sp(f, ca - 5, 9)})`}><rect x={-170} y={-90} width={340} height={160} rx={44} fill="#fff" {...stroke} strokeWidth={13} /><T x={0} y={20} s={96} c={RED}>HELP!</T></g>}</S>
      <Head y={140} size={f > dn - 5 && step === 1 ? 128 : 124} at={[0, f > dn - 5 ? dn - 5 : ca - 5, le - 5, f > wa - 5 ? wa - 5 : wi - 5][step]}>{step === 0 ? <>how to get <Yel>out</Yel></> : step === 1 ? (f > dn - 5 ? <><Yel>don't</Yel> yank</> : <>1. <Yel>yell</Yel></>) : step === 2 ? <>2. <Yel>lean back</Yel></> : f > wa - 5 ? <>it lets <Yel>go!</Yel></> : <>3. slow <Yel>wiggle</Yel></>}</Head></Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const it = cue('end', 'It'), sh = cue('end', 'shoes'); const s = f > it - 5; const k = sp(f, sh - 8, 9);
  return (
    <Stage top="#7CC8FF" bottom="#8A5F28"><S><Beach f={f} /><Ground /><Pit f={f} o={1} />
      <g transform={`translate(540 1300) scale(${1 + Math.sin(f / 6) * 0.02})`}><circle cx={-120} cy={-90} r={48} fill="#fff" {...stroke} strokeWidth={12} /><circle cx={120} cy={-90} r={48} fill="#fff" {...stroke} strokeWidth={12} /><circle cx={-112} cy={s ? -106 : -84} r={18} fill={INK} /><circle cx={112} cy={s ? -106 : -84} r={18} fill={INK} /><path d={s ? 'M -110 20 Q 0 150 110 20 Z' : 'M -70 50 H 70'} fill="#5A3416" {...stroke} strokeWidth={14} /></g>
      {s && [-1, 1].map((q) => <g key={q} transform={`translate(${540 + q * 170} ${600 + k * 400 + Math.sin(f / 5 + q) * 12}) rotate(${q * 16})`}><path d="M -90 60 Q -90 -60 0 -60 Q 40 -60 70 -14 Q 150 0 150 60 Z" fill="#fff" {...stroke} strokeWidth={14} /><path d="M -90 60 H 150 V 80 H -90 Z" fill={RED} {...stroke} /><path d="M 6 -30 l 34 24 M 36 -44 l 30 26" {...stroke} /></g>)}
      <Person f={f} x={s ? 930 : 870} y={Y0 - 210} s={1.15} mood={s ? 'shock' : 'happy'} shirt={RED} hands={[[90, -90], [-100, -120]]} feet={[[30, 160], [-30, 160]]} bend={[1, -1]} /></S>
      <Head y={140} size={s ? 124 : 116} at={s ? sh - 8 : 0}>{s ? (f > sh - 8 ? <>nice <Yel>shoes!</Yel></> : <> </>) : <>not <Yel>hungry</Yel></>}</Head></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#8A5F28'}, soup: {C: Soup, hue: '#22104F'}, sink: {C: Sink, hue: '#8A5F28'}, float: {C: Float, hue: '#07493A'}, stuck: {C: Stuck, hue: '#6B4318'}, tide: {C: Tide, hue: '#8A5F28'}, out: {C: Out, hue: '#8A5F28'}, end: {C: End, hue: '#8A5F28'},
};
