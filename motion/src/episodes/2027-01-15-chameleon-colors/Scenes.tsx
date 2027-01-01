import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, YEL, RED} from '../../kit';
import {Stage, Head, Stamp, sp, lin} from '../../stage';
import {stroke} from '../../people';
import {Chameleon, Branch, Leaf, Jungle, mixc} from '../../chameleon';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Why do chameleons change color? Sources: research.md. The voice is not recorded yet; every cue is tied to a word, so the pictures follow the real take.
export const title = 'why do chameleons change color?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const G: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>;
const Bubble: React.FC<{x: number; y: number; k: number; w?: number; text: string; c?: string; size?: number; tip?: number}> = ({x, y, k, w = 420, text, c = INK, size = 76, tip = 0}) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d={`M ${tip - 40} 70 L ${tip} 150 L ${tip + 50} 70 Z`} fill="#fff" {...stroke} strokeWidth={13} /><rect x={-w / 2} y={-90} width={w} height={170} rx={50} fill="#fff" {...stroke} strokeWidth={13} /><path d={`M ${tip - 32} 72 H ${tip + 42}`} stroke="#fff" strokeWidth={18} /><T x={0} y={24} s={size} c={c}>{text}</T></g>;
const Board: React.FC = () => <g>{Array.from({length: 70}, (_, i) => { const c = i % 7, r = Math.floor(i / 7); return <rect key={i} x={c * 156 - 6} y={300 + r * 156} width={156} height={156} fill={(c + r) % 2 ? '#fff' : '#23233A'} />; })}</g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const tu = cue('hook', 'turn'), no = cue('hook', 'Nope'); const n = f > no - 5; const strain = f > tu - 4 && !n;
  return (
    <Stage top="#7A5BE0" bottom="#2A1A66"><S><Board /><rect width={1080} height={440} fill="#7A5BE0" /><G x={530 + (strain ? Math.sin(f * 1.4) * 7 : 0)} y={1250} s={1.12}><Chameleon f={f} mood={n ? 'smug' : strain ? 'mad' : 'happy'} puff={strain ? 0.7 : 0} look={strain ? 30 : undefined} /></G></S>
      <Head y={280} size={n ? 124 : 120} at={n ? no - 5 : f < tu - 4 ? -30 : tu - 4}>{n ? <>still <Yel>green</Yel></> : f < tu - 4 ? <>can it <Yel>match?</Yel></> : <>come <Yel>on...</Yel></>}</Head>{n && <Stamp text="NOPE" x={540} y={620} at={no - 4} size={200} />}</Stage>
  );
};

const Copy: React.FC = () => {
  const f = useCurrentFrame(); const sh = cue('copy', 'shift'), bu = cue('copy', 'But'), so = cue('copy', 'So'); const k = lin(f, sh, sh + 34, 0, 1);
  if (f < bu - 5) return <Stage top="#F5C93B" bottom="#B8860B"><S><Branch y={1240} /><G x={530} y={1246} s={1.12}><Chameleon f={f} c={mixc(k, ['#5CBF4A', '#A9C73F'])} d={mixc(k, ['#3E9A3A', '#8AA832'])} mood="happy" /></G></S><Head y={140} size={124} at={f > sh - 4 ? sh - 4 : 0}>{f > sh - 4 ? <>a <Yel>little</Yel> bit</> : <>some can <Yel>shift</Yel></>}</Head></Stage>;
  if (f < so - 5) return <Stage top="#FF8FB8" bottom="#9A2A5A"><S>{Array.from({length: 30}, (_, i) => <circle key={i} cx={(i % 5) * 230 + (Math.floor(i / 5) % 2) * 115 + 40} cy={360 + Math.floor(i / 5) * 170} r={52} fill="#fff" opacity={0.9} />)}<Branch y={1240} /><G x={530} y={1246} s={1.12}><Chameleon f={f} mood="smug" /></G></S><Head y={140} size={122} at={bu - 5}>polka dots? <Yel>no</Yel></Head></Stage>;
  const cs = ['#5CBF4A', '#FFD23F', '#FF7A3D', '#F0475B', '#4DA6FF']; const j = Math.floor((f - so + 5) / 8) % 5;
  return <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><Branch y={1240} /><G x={530} y={1246} s={1.12}><Chameleon f={f} c={cs[j]} d={cs[(j + 1) % 5]} mood="happy" /></G><T x={540} y={640} s={260} c={YEL} o>?</T></S><Head y={140} size={124} at={so - 5}>so <Yel>why</Yel> colors?</Head></Stage>;
};

const Calm: React.FC = () => {
  const f = useCurrentFrame(); const ta = cue('calm', 'Talking'), a = cue('calm', 'A'), le = cue('calm', 'leaf'); const calm = f > a - 5; const k = sp(f, le - 8, 11);
  return (
    <Stage top="#1F7A4A" bottom="#0B3D26" light="#D6FFE5"><S><Jungle f={f} /><Branch y={1240} /><G x={530} y={1246} s={1.12}><Chameleon f={f} mood={calm ? 'smug' : 'happy'} d={calm ? '#4CA843' : '#3E9A3A'} /></G>{!calm && f > ta - 5 && <Bubble x={600} y={520} k={sp(f, ta - 5, 9)} w={520} text="blah blah" tip={120} size={90} />}{f > le - 8 && [[150, 1230, -60], [330, 830, -20], [620, 770, 10], [900, 1240, -80]].map(([x, y, r], i) => <G key={i} x={x} y={y} s={k * 1.3} r={r}><Leaf /></G>)}</S>
      <Head y={140} size={124} at={calm ? (f > le - 8 ? le - 8 : a - 5) : ta - 5}>{!calm ? (f > ta - 5 ? <Yel>TALKING.</Yel> : <> </>) : f > le - 8 ? <>just a <Yel>leaf</Yel></> : <>calm = <Yel>green</Yel></>}</Head></Stage>
  );
};

const Fight: React.FC = () => {
  const f = useCurrentFrame(); const bo = cue('fight', 'Boom'), or = cue('fight', 'Orange'), re = cue('fight', 'Red'), it = cue('fight', "It's"), th = cue('fight', 'This'); const hot = f > bo - 4;
  const c = !hot ? '#5CBF4A' : f < or - 3 ? '#FFD23F' : f < re - 3 ? '#FF9A3D' : '#F0475B', d = !hot ? '#3E9A3A' : f < or - 3 ? '#F2A33A' : f < re - 3 ? '#E8622C' : '#FFD23F';
  const x2 = 1240 - lin(f, 0, bo, 0, 300) + (f > th ? (f - th) * 5 : 0);
  return (
    <Stage top={hot ? '#FF7A3D' : '#1F7A4A'} bottom={hot ? '#7A1420' : '#0B3D26'} light="#FFF0C9" rays={hot}><S>{!hot && <Jungle f={f} />}<Branch y={1240} /><G x={x2} y={1246} s={0.55}><Chameleon f={f} flip walk={!hot || f > th} mood={f > re ? 'shock' : 'smug'} id="c2" c="#4FA5A0" d="#36807C" /></G><G x={345 + (hot ? Math.sin(f * 1.3) * 5 : 0)} y={1246} s={0.74 + (hot ? 0.08 * sp(f, bo - 4, 8) : 0)}><Chameleon f={f} c={c} d={d} mood={hot ? 'mad' : 'calm'} puff={hot ? sp(f, bo - 4, 8) : 0} look={hot ? 10 : undefined} /></G>{f > th - 5 && <Bubble x={470} y={740} k={sp(f, th - 5, 8)} w={600} text="MY BRANCH!" c={RED} size={92} tip={90} />}</S>
      <Head y={140} size={f > bo - 4 && f < it - 5 ? 170 : 122} at={!hot ? 0 : f < or - 3 ? bo - 4 : f < re - 3 ? or - 3 : f < it - 5 ? re - 3 : it - 5}>{!hot ? <>uh oh, <Yel>a rival</Yel></> : f < or - 3 ? <Yel>YELLOW!</Yel> : f < re - 3 ? <Yel>ORANGE!</Yel> : f < it - 5 ? <Yel>RED!</Yel> : <><Yel>silent</Yel> yelling</>}</Head></Stage>
  );
};

const Dating: React.FC = () => {
  const f = useCurrentFrame(); const i0 = cue('date', 'If'), no = cue('date', 'no'); const n = f > no - 5; const k = lin(f, no - 12, no + 6, 0, 1);
  return (
    <Stage top="#FF8FB8" bottom="#7A1F4A" light="#FFE3EE" rays><S><Branch y={1240} /><G x={272} y={1246} s={0.57}><Chameleon f={f} mood={n ? 'shock' : 'happy'} c="#4DB8A0" d="#FFD23F" /></G><G x={812} y={1246} s={0.57}><Chameleon f={f} flip id="c3" mood={n ? 'smug' : 'calm'} c={mixc(k, ['#F2A36B', '#5A3A2E'])} d={mixc(k, ['#E07B4A', '#FF9A3D'])} /></G>{f > i0 - 5 && !n && [0, 1, 2].map((i) => { const q = ((f + i * 12) % 36) / 36; return <path key={i} transform={`translate(${470 + i * 70} ${980 - q * 260}) scale(${0.9 + (i % 2) * 0.3})`} opacity={1 - q * 0.8} d="M 0 40 Q -70 -10 -40 -44 Q -14 -60 0 -26 Q 14 -60 40 -44 Q 70 -10 0 40 Z" fill={RED} {...stroke} />; })}{n && <Bubble x={690} y={840} k={sp(f, no - 5, 8)} w={520} text="no thanks" size={92} tip={-20} />}</S>
      <Head y={140} size={n ? 150 : 122} at={n ? no - 5 : 0}>{n ? <Yel>OUCH.</Yel> : <>she talks <Yel>too</Yel></>}</Head></Stage>
  );
};

const Warm: React.FC = () => {
  const f = useCurrentFrame(); const fe = cue('warm', 'Feeling'), da = cue('warm', 'darker'), to = cue('warm', 'Too', 1), li = cue('warm', 'lighter'); const hot = f > to - 5; const k = hot ? 1 - lin(f, li - 6, li + 14, 0, 1.6) : lin(f, da - 6, da + 16, 0, 1);
  const c = k >= 0 ? mixc(k, ['#5CBF4A', '#1F4A2A']) : mixc(-k / 0.6, ['#5CBF4A', '#D6F2A8']), d = k >= 0 ? mixc(k, ['#3E9A3A', '#122E1A']) : mixc(-k / 0.6, ['#3E9A3A', '#B9DE86']);
  return (
    <Stage top={hot ? '#FF9F45' : f > fe - 5 ? '#7FB2E8' : '#58BDF5'} bottom={hot ? '#A8480F' : '#1F4A7A'}><S><g transform={`translate(860 480) rotate(${f * 0.6})`}>{Array.from({length: 10}, (_, i) => <path key={i} transform={`rotate(${i * 36})`} d="M -18 -132 L 0 -190 L 18 -132 Z" fill="#FFB52E" {...stroke} strokeWidth={9} />)}<circle r={110} fill={YEL} {...stroke} strokeWidth={14} /></g>{f > da && !hot && [0, 1, 2].map((i) => { const q = ((f + i * 10) % 30) / 30; return <path key={i} transform={`translate(${780 - q * 200 - i * 50} ${620 + q * 180}) rotate(48)`} d="M 0 -50 V 40 m -22 -22 l 22 28 l 22 -28" fill="none" stroke={YEL} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" opacity={1 - q * 0.6} />; })}<Branch y={1240} /><G x={530 + (f > fe - 5 && f < da ? Math.sin(f * 1.5) * 6 : 0)} y={1246} s={1.12}><Chameleon f={f} c={c} d={d} mood={f > fe - 5 && f < da ? 'shock' : hot && f < li ? 'shock' : 'happy'} /></G></S>
      <Head y={140} size={122} at={f < fe - 5 ? 0 : f < da - 6 ? fe - 5 : !hot ? da - 6 : f < li - 6 ? to - 5 : li - 6}>{f < fe - 5 ? <><Yel>heat</Yel> control</> : f < da - 6 ? <>brrr, <Yel>cold</Yel></> : !hot ? <>go <Yel>dark</Yel></> : f < li - 6 ? <>too <Yel>hot!</Yel></> : <>go <Yel>light</Yel></>}</Head></Stage>
  );
};

const How: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('how', 'Their'), pa = cue('how', 'Packed'), sp0 = cue('how', 'Spread'), or = cue('how', 'orange'), re = cue('how', 'red');
  if (f < th - 5) return <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><Branch y={1240} /><G x={530} y={1246} s={1.12}><Chameleon f={f} mood="smug" /></G><g transform={`translate(520 600) scale(${sp(f, 6, 10)})`}><rect x={-120} y={-100} width={240} height={200} rx={20} fill="#fff" {...stroke} strokeWidth={14} /><path d="M -120 -40 Q -80 20 -50 -40 Q -20 50 20 -40 Q 60 10 120 -40 V -100 H -120 Z" fill="#5CBF4A" {...stroke} strokeWidth={11} /><T x={0} y={72} s={58}>PAINT</T>{f > 34 && <path d="M -150 -130 L 150 130 M 150 -130 L -150 130" stroke={RED} strokeWidth={30} strokeLinecap="round" />}</g></S><Head y={140} size={122} at={0}>the <Yel>weird</Yel> part</Head></Stage>;
  const k = f < sp0 - 5 ? 0 : lin(f, sp0 - 5, re + 6, 0, 1); const gap = 104 + k * 74 - (f > pa && f < sp0 ? 10 : 0); const col = f < pa - 5 ? '#CFE8FF' : mixc(k, ['#3E8BFF', '#FFD23F', '#FF9A3D', '#F0475B']);
  return (
    <Stage top="#23233F" bottom="#0B0B1A" light={f < pa - 5 ? '#ffffff' : col}><S><clipPath id="sk"><rect x={90} y={740} width={900} height={640} rx={60} /></clipPath><rect x={90} y={740} width={900} height={640} rx={60} fill="#33304F" {...stroke} strokeWidth={16} /><g clipPath="url(#sk)">{Array.from({length: 81}, (_, i) => { const c = (i % 9) - 4, r = Math.floor(i / 9) - 4; const s = sp(f, th - 5 + (i % 9), 10); return <g key={i} transform={`translate(${540 + c * gap + Math.sin(f / 9 + i) * 3} ${1060 + r * gap}) rotate(45) scale(${s})`}><rect x={-27} y={-27} width={54} height={54} rx={8} fill="#EAF6FF" {...stroke} strokeWidth={8} /><path d="M -12 -14 V 8" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>; })}</g>
      {f > pa - 5 && [0, 1, 2].map((i) => { const x = 250 + i * 270, q = ((f * 1.4 + i * 12) % 40) / 40; return <g key={i} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d={`M ${x} 390 L ${x + 60} 720`} stroke="#fff" strokeWidth={16} strokeDasharray="34 26" strokeDashoffset={-f * 6} opacity={0.75} /><path d={`M ${x + 60} 720 L ${x + 130} 390`} stroke={INK} strokeWidth={44} /><path d={`M ${x + 60} 720 L ${x + 130} 390`} stroke={col} strokeWidth={28} /><circle cx={x + 60 + q * 70} cy={720 - q * 330} r={12} fill="#fff" stroke="none" /></g>; })}</S>
      <Head y={140} size={122} at={f < pa - 5 ? th - 5 : f < sp0 - 5 ? pa - 5 : f < or - 4 ? sp0 - 5 : or - 4}>{f < pa - 5 ? <>tiny <Yel>crystals</Yel></> : f < sp0 - 5 ? <>close = <span style={{color: '#7FB8FF'}}>blue</span></> : f < or - 4 ? <>stretch... <Yel>yellow</Yel></> : <>far = <span style={{color: '#FF7A6B'}}>red</span></>}</Head></Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const di = cue('end', 'blending'), it = cue('end', 'A'), fe = cue('end', 'mood'); const s = f > it - 5; const cs = ['#FFD23F', '#FF7A3D', '#F0475B', '#4DA6FF', '#5CBF4A']; const j = Math.max(0, Math.floor((f - it) / 9)) % 5;
  return (
    <Stage top={s ? '#FF9F45' : '#1F7A4A'} bottom={s ? '#7A1F4A' : '#0B3D26'} light="#FFF0C9" rays={s}><S>{!s && <Jungle f={f} />}<Branch y={1240} /><g opacity={!s && f > di - 6 ? 0.45 + 0.2 * Math.sin(f / 4) : 1}><G x={530} y={1246} s={1.12}><Chameleon f={f} c={s ? cs[j] : undefined} d={s ? cs[(j + 2) % 5] : undefined} mood={s ? 'happy' : 'calm'} puff={s ? 0.3 : 0} clip={s ? <path transform="translate(-20 -240) scale(1.7)" d="M 0 40 Q -70 -10 -40 -44 Q -14 -60 0 -26 Q 14 -60 40 -44 Q 70 -10 0 40 Z" fill="#fff" {...stroke} strokeWidth={8} /> : undefined} /></G></g></S>
      <Head y={140} size={s ? 150 : 124} at={s ? fe - 8 : 0}>{s ? (f > fe - 8 ? <Yel>MOOD RING</Yel> : <> </>) : <>not just <Yel>hiding</Yel></>}</Head></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#2A1A66'}, copy: {C: Copy, hue: '#22104F'}, calm: {C: Calm, hue: '#0B3D26'}, fight: {C: Fight, hue: '#7A1420'}, date: {C: Dating, hue: '#7A1F4A'}, warm: {C: Warm, hue: '#1F4A7A'}, how: {C: How, hue: '#0B0B1A'}, end: {C: End, hue: '#7A1F4A'},
};
