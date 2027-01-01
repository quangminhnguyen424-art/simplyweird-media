import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, RED, Pill, Huh} from '../../kit';
import {Stage, Head, Stamp, Tag, Stars, sp, lerp, lin} from '../../stage';
import {Person, stroke} from '../../people';
import {Spoon, IceCube, Hand, Thermo, Heat, Slab} from '../../homelab';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Is metal really colder than wood? Sources: research.md. Heat blobs are a sketch of heat flow, not real particles.
export const title = 'is metal really colder than wood?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const Counter: React.FC<{y: number; c?: string}> = ({y, c = '#3E2A5E'}) => <g><rect x={-20} y={y} width={1120} height={1000} fill={c} {...stroke} strokeWidth={13} /><rect x={-20} y={y} width={1120} height={46} fill="#ffffff30" /></g>;
const Flake: React.FC<{x: number; y: number; r: number; f: number; o?: number}> = ({x, y, r, f, o = 1}) => <g transform={`translate(${x} ${y}) rotate(${f * 1.4})`} opacity={o} stroke="#E8F8FF" strokeWidth={r * 0.2} strokeLinecap="round">{[0, 60, 120].map((a) => <path key={a} d={`M ${-r} 0 H ${r} M ${r * 0.5} 0 l ${r * 0.3} ${-r * 0.3} M ${r * 0.5} 0 l ${r * 0.3} ${r * 0.3} M ${-r * 0.5} 0 l ${-r * 0.3} ${-r * 0.3} M ${-r * 0.5} 0 l ${-r * 0.3} ${r * 0.3}`} transform={`rotate(${a})`} fill="none" />)}</g>;
/** Frying pan seen from the side, top surface on y = 0, about 420 wide. */
const Pan: React.FC = () => <g><path d="M 200 -6 H 330 Q 350 10 330 28 H 190 Z" fill="#4A5570" {...stroke} strokeWidth={11} /><path d="M -215 -34 H -190 L -176 0 H 176 L 190 -34 H 215 L 186 62 Q 180 74 160 74 H -160 Q -180 74 -186 62 Z" fill="#B9C8DE" {...stroke} strokeWidth={12} /><path d="M -150 44 H 60" stroke="#EAF1FB" strokeWidth={14} strokeLinecap="round" /></g>;
const Board: React.FC = () => <g><rect x={-215} y={0} width={430} height={74} rx={20} fill="#CF9150" {...stroke} strokeWidth={12} /><path d="M -180 26 Q -60 12 40 26 T 180 24 M -170 50 Q -40 40 60 52 T 176 50" stroke="#A96C33" strokeWidth={7} fill="none" strokeLinecap="round" /></g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const me = cue('hook', 'metal'), wo = cue('hook', 'wooden'), co = cue('hook', 'colder'), ne = cue('hook', 'Neither'); const a = sp(f, me - 6, 8, 180), b = sp(f, wo - 6, 8, 180);
  return (
    <Stage top="#2E7BD6" bottom="#0D2A66" light="#DFF1FF" rays><S><Counter y={1230} />
      <g transform={`translate(330 ${850 - Math.abs(Math.sin(Math.min(1, a) * Math.PI)) * 60}) rotate(${-7 + Math.sin(f / 7) * 3}) scale(${1.24 + 0.1 * a})`}><Spoon face={f > co ? 'shock' : 'calm'} f={f} /></g>
      <g transform={`translate(750 ${850 - Math.abs(Math.sin(Math.min(1, b) * Math.PI)) * 60}) rotate(${7 - Math.sin(f / 7) * 3}) scale(${1.24 + 0.1 * b})`}><Spoon wood face={f > co ? 'shock' : 'calm'} f={f + 20} /></g>
      {[[150, 560, 34], [500, 520, 26], [130, 900, 28], [500, 800, 22]].map(([x, y, r], i) => <Flake key={i} x={x + Math.sin(f / 13 + i) * 12} y={y + ((f * 1.1 + i * 30) % 60) - 30} r={r} f={f + i * 20} o={0.9} />)}</S>
      <Head y={126} size={116} at={-30}>which one is</Head><Head y={244} size={170} at={-30} color="#9BE1FF">COLDER?</Head><Stamp text="NEITHER" x={540} y={1010} at={ne - 2} size={170} /></Stage>
  );
};

const Same: React.FC = () => {
  const f = useCurrentFrame(); const ex = cue('same', 'Same', 1), so = cue('same', 'So'), ice = cue('same', 'ice');
  if (f < ex - 5) { const m = lin(f, 0, ex, 0, 1); return (
    <Stage top="#1C2C6E" bottom="#0A1030" light="#BFD4FF"><Head y={140} size={140} at={0}>all <Yel>night</Yel></Head><S>
      <rect x={300} y={390} width={480} height={450} rx={20} fill="#0B1540" stroke="#8B6BC9" strokeWidth={34} />{Array.from({length: 14}, (_, i) => <circle key={i} cx={330 + random('w' + i) * 420} cy={420 + random('v' + i) * 390} r={3 + random('u' + i) * 5} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 5 + i)} />)}<g transform={`translate(${360 + m * 350} ${640 - Math.sin(m * Math.PI) * 130})`}><circle r={60} fill="#FFF3C4" /><circle cx={24} cy={-14} r={50} fill="#0B1540" /></g><path d="M 540 390 V 840 M 300 615 H 780" stroke="#8B6BC9" strokeWidth={22} />
      <Counter y={1230} /><g transform="translate(470 1010) rotate(-9) scale(0.8)"><Spoon f={f} /></g><g transform="translate(610 1010) rotate(9) scale(0.8)"><Spoon wood f={f} /></g><path d="M 400 1030 H 680 L 650 1290 H 430 Z" fill={PINK} {...stroke} strokeWidth={13} /><path d="M 426 1090 H 654" stroke="#ffffff88" strokeWidth={18} />
      {[0, 1, 2].map((i) => { const q = ((f + i * 14) % 42) / 42; return <text key={i} x={740 + q * 90 + i * 20} y={900 - q * 190} fontFamily="B8" fontSize={60 + q * 40} fill="#fff" opacity={1 - q}>z</text>; })}</S></Stage>
  ); }
  if (f < so - 5) { const v = lerp(f, ex - 4, ex + 18, 0.1, 0.62); return (
    <Stage top="#17A673" bottom="#07493A" light="#D6FFE5"><Head y={140} size={150} at={ex - 5}>same <Yel>temp</Yel></Head><S><Counter y={1230} c="#0B3B30" />
      {[0, 1].map((i) => <g key={i} transform={`translate(${i ? 800 : 280} 850)`}><g transform={`translate(${i ? 90 : -90} 40) scale(1.05)`}><Spoon wood={!!i} face="calm" f={f} /></g><g transform={`translate(${i ? -80 : 80} -260)`}><Thermo v={v} h={430} /></g></g>)}
      <g transform={`translate(540 800) scale(${sp(f, ex + 8, 9)})`}><circle r={96} fill={YEL} {...stroke} strokeWidth={13} /><path d="M -46 -22 H 46 M -46 22 H 46" stroke={INK} strokeWidth={24} strokeLinecap="round" /></g><T x={280} y={510} s={86} c="#fff" o>{Math.round(v * 113)}°F</T><T x={800} y={510} s={86} c="#fff" o>{Math.round(v * 113)}°F</T></S></Stage>
  ); }
  const c = lerp(f, so + 6, ice, 0, 1);
  return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFE9FF"><S>
      <g transform="translate(470 1130) rotate(90) scale(1.5)"><Spoon /></g><g transform={`translate(${770 + (f > ice ? Math.sin(f * 2.2) * 8 : 0)} ${lerp(f, so - 5, so + 8, 760, 1010)})`}><Hand s={1.02} cold={c} id="b" /></g>
      {Array.from({length: 9}, (_, i) => <Flake key={i} x={600 + Math.cos(i * 0.7 - 3) * (170 + (i % 3) * 50) + 160} y={1080 + Math.sin(i * 0.7 - 3) * (130 + (i % 2) * 60)} r={24 + (i % 3) * 9} f={f + i * 9} o={sp(f, ice - 14 + i * 2)} />)}</S><Head y={140} size={118} at={so - 5}>so why so <span style={{color: '#9BE1FF'}}>COLD</span>?</Head><Huh mood="thinking" x={170} y={560} h={320} at={so} /></Stage>
  );
};

const Skin: React.FC = () => {
  const f = useCurrentFrame(); const wa = cue('skin', 'warm'), to = cue('skin', 'Touch'), le = cue('skin', 'heat'), wh = cue('skin', 'What'), fa = cue('skin', 'fast');
  if (f < to - 5) return (
    <Stage top="#FF9E6B" bottom="#8E3B5E" light="#FFF3D6" rays><Head y={140} size={132} at={0}>you are <Yel>warm</Yel></Head><S><rect x={-20} y={1290} width={1120} height={700} fill="#6B4A8A" {...stroke} strokeWidth={12} />{[0, 1, 2].map((i) => { const q = ((f + i * 14) % 42) / 42; return <ellipse key={i} cx={540} cy={900} rx={230 + q * 260} ry={400 + q * 220} fill="none" stroke={YEL} strokeWidth={18} opacity={(1 - q) * 0.8 * sp(f, wa - 6)} />; })}<Person f={f} x={540} y={1050} s={1.7} mood="happy" shirt={PINK} hands={[[110, -90 + Math.sin(f / 5) * 12], [-110, -90 - Math.sin(f / 5) * 12]]} feet={[[44, 130], [-44, 130]]} bend={[1, -1]} /></S><Tag x={540} y={1360} at={wa - 4} size={92} color="#fff">about 98°F inside</Tag></Stage>
  );
  if (f < wh - 5) { const go = f > le - 12; return (
    <Stage top="#7A2E8E" bottom="#2A0E44" light="#FFC9A8"><S><Slab x={90} y={1130} w={900} h={240} /><g transform={`translate(500 ${lerp(f, to - 5, to + 5, 900, 1128)})`}><Hand s={1.12} id="c" cold={lerp(f, le, wh, 0, 0.5)} /></g>
      {go && Array.from({length: 12}, (_, i) => { const q = ((f - le + 12 + i * 6) % 36) / 36; if (f - le + 12 < 36 - i * 6 - 34) return null; const a = (i / 11 - 0.5) * 2.6; return <Heat key={i} x={500 + (q > 0.45 ? Math.sin(a) * (q - 0.45) * 760 : 0)} y={q < 0.45 ? 800 + (q / 0.45) * 330 : 1130 + Math.cos(a) * (q - 0.45) * 330} r={30} face o={Math.min(1, q * 6, (1 - q) * 4)} />; })}</S><Head y={140} size={122} at={to - 5}>your heat <span style={{color: '#FF9A4D'}}>leaks</span></Head></Stage>
  ); }
  const m = lin(f, wh, fa + 14, 0.92, 0.3), w = lin(f, wh, fa + 14, 0.92, 0.76);
  return (
    <Stage top="#23408F" bottom="#0B1440" light="#BFD4FF"><Head y={140} size={110} at={wh - 5}>you feel the <Yel>speed</Yel></Head><S>
      {[['metal', m, 290], ['wood', w, 790]].map(([t, v, x], i) => <g key={i}><g transform={`translate(${(x as number) - 60} 1040)`}><Hand s={0.78} cold={i ? 0.12 : 0.9} id={'s' + i} skin="#F2B48F" /></g><Slab x={(x as number) - 210} y={1040} w={420} h={170} wood={!!i} id="k" /><g transform={`translate(${(x as number) + 160} 590)`}><Thermo h={330} v={v as number} c={(v as number) > 0.6 ? ORG : '#3E9BFF'} /></g><T x={x as number} y={1310} s={88} c="#fff" o>{t}</T></g>)}
      <g transform={`translate(570 740) scale(${sp(f, fa - 3)})`}><path d="M -26 -60 V 40 M -60 6 L -26 52 L 8 6" fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" /><path d="M -26 -60 V 40 M -60 6 L -26 52 L 8 6" fill="none" stroke="#7CC4FF" strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /></g></S></Stage>
  );
};

/** Top-view heat car driving down. */
const Car: React.FC<{x: number; y: number; mad?: boolean; f: number}> = ({x, y, mad, f}) => <g transform={`translate(${x} ${y + (mad ? Math.sin(f * 1.7 + x) * 2.5 : 0)})`}><rect x={-46} y={-64} width={16} height={34} rx={6} fill={INK} /><rect x={30} y={-64} width={16} height={34} rx={6} fill={INK} /><rect x={-46} y={26} width={16} height={34} rx={6} fill={INK} /><rect x={30} y={26} width={16} height={34} rx={6} fill={INK} /><rect x={-38} y={-76} width={76} height={152} rx={28} fill={ORG} {...stroke} strokeWidth={8} /><rect x={-26} y={18} width={52} height={30} rx={10} fill="#BFE9FF" stroke={INK} strokeWidth={6} /><rect x={-24} y={-52} width={48} height={22} rx={8} fill="#BFE9FF" stroke={INK} strokeWidth={5} /><path d="M 0 -20 q 12 12 6 24 q -6 6 -12 0 q -6 -10 6 -24" fill={YEL} /><circle cx={-24} cy={68} r={7} fill={mad && f % 16 < 8 ? RED : '#FFF3A8'} /><circle cx={24} cy={68} r={7} fill={mad && f % 16 < 8 ? RED : '#FFF3A8'} /></g>;
const Race: React.FC = () => {
  const f = useCurrentFrame(); const hw = cue('race', 'highway'), sd = cue('race', 'spreads'), wo = cue('race', 'Wood'), jam = cue('race', 'jam'), st = cue('race', 'stuck');
  const wood = f > wo - 5; const lanes = [140, 300, 460, 620, 780, 940];
  if (!wood) { const spd = lerp(f, sd - 6, sd + 8, 0, 1); return (
    <Stage top="#8FA3C4" bottom="#3A4866" light="#fff"><S><path d="M 60 560 H 1020 V 1960 H 60 Z" fill="#A9B8D0" {...stroke} strokeWidth={14} />{[220, 380, 540, 700, 860].map((x) => <path key={x} d={`M ${x} 570 V 1920`} stroke="#fff" strokeWidth={12} strokeDasharray="70 60" strokeDashoffset={-f * 30} opacity={0.8} />)}
      {Array.from({length: 18}, (_, i) => { const L = i % 6; const y = 480 + ((f * (27 + (L % 3) * 5) + Math.floor(i / 6) * 500 + L * 170) % 1500); return (L === 2 || L === 3 || spd > 0.1) && <g key={i} opacity={L === 2 || L === 3 ? 1 : spd}><path d={`M ${lanes[L]} ${y - 90} v -120`} stroke="#fff" strokeWidth={16} opacity={0.5} strokeLinecap="round" /><Car x={L === 2 || L === 3 ? lanes[L] : 460 + (lanes[L] - 460) * spd} y={y} f={f} /></g>; })}
      <g transform="translate(540 610)"><Hand s={0.9} id="r" /></g><rect x={90} y={1290} width={400} height={110} rx={26} fill="#1E8E5A" stroke="#fff" strokeWidth={10} /><T x={290} y={1370} s={74} c="#fff">METAL</T></S><Head y={130} size={124} at={0}>heat <Yel>highway</Yel></Head>{f > hw && f < sd - 6 && <Pill text="zoom!" x={850} y={1330} at={hw} bg={PINK} size={64} />}</Stage>
  ); }
  const back = Math.max(0, f - wo + 5);
  return (
    <Stage top="#B87A3C" bottom="#4A2813" light="#FFE3BD"><S><Slab x={60} y={560} w={960} h={1420} wood id="rw" />
      {Array.from({length: 18}, (_, i) => { const row = Math.floor(i / 6), L = i % 6; const target = 1300 - row * 195 - (random('j' + i) * 26); const y = Math.min(target, 470 + back * 30 - row * 195); return y > 480 && <Car key={i} x={lanes[L] + (random('k' + i) - 0.5) * 18} y={y} mad={f > jam - 6} f={f + i} />; })}
      {f > jam - 4 && [[250, 760], [830, 960], [430, 1180]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${sp(f, jam - 4 + i * 6, 9)}) rotate(${i * 9 - 9})`}><rect x={-105} y={-52} width={210} height={104} rx={30} fill="#fff" {...stroke} /><T x={0} y={24} s={66} c={RED}>BEEP</T></g>)}
      <g transform="translate(540 610)"><Hand s={0.9} id="r" hot={f > st - 6 ? 0.55 + Math.sin(f / 4) * 0.2 : 0} /></g></S><Head y={130} size={124} at={wo - 5}>traffic <Yel>jam</Yel></Head></Stage>
  );
};

const Test: React.FC = () => {
  const f = useCurrentFrame(); const a = cue('test', 'pan'), b = cue('test', 'board'), w = cue('test', 'Which'); const drop = (at: number) => { const t = Math.max(0, f - at + 9); return t < 9 ? -700 * (1 - (t / 9) ** 2) : -Math.abs(Math.sin((t - 9) / 3.4)) * 40 * Math.exp(-(t - 9) / 7); };
  return (
    <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><Counter y={1230} c="#2A1650" />
      <g transform="translate(270 1150)"><g transform="scale(-1 1)"><Pan /></g></g><g transform="translate(810 1150)"><Board /></g>{f > a - 9 && <g transform={`translate(270 ${1150 + drop(a)})`}><IceCube s={1.35} face f={f} /></g>}{f > b - 9 && <g transform={`translate(810 ${1150 + drop(b)})`}><IceCube s={1.35} face f={f} /></g>}
      <T x={270} y={1340} s={84} c="#fff" o>metal</T><T x={810} y={1340} s={84} c="#fff" o>wood</T>{f > w - 4 && [270, 810].map((x, i) => <g key={x} transform={`translate(${x} ${760 + Math.sin(f / 4 + i * 2) * 24}) scale(${sp(f, w - 4 + i * 5, 8)})`}><T x={0} y={0} s={240} c={YEL} o>?</T></g>)}</S>
      <Head y={140} size={f < w - 4 ? 106 : 112} at={f < w - 4 ? 0 : w - 4}>{f < w - 4 ? <>now the <Yel>weird</Yel> part</> : <>which <Yel>melts</Yel> first?</>}</Head></Stage>
  );
};

const Ice: React.FC = () => {
  const f = useCurrentFrame(); const bc = cue('ice', 'Because'), ru = cue('ice', 'runs'), into = cue('ice', 'into');
  if (f < bc - 5) { const m = lerp(f, 0, bc - 4, 0.12, 0.82); return (
    <Stage top="#17A673" bottom="#07493A" light="#D6FFE5" rays><S><Counter y={1230} c="#0B3B30" /><g transform="translate(270 1150)"><g transform="scale(-1 1)"><Pan /></g><IceCube s={1.35} melt={m} face f={f} /></g><g transform="translate(810 1150)"><Board /><IceCube s={1.35} melt={m * 0.14} face f={f} /></g><T x={270} y={1340} s={84} c="#fff" o>metal</T><T x={810} y={1340} s={84} c="#fff" o>wood</T><g transform={`translate(270 ${680 + Math.sin(f / 4) * 18}) scale(${sp(f, 6, 9)})`}><path d="M 0 150 L -84 40 H -36 V -110 H 36 V 40 H 84 Z" fill={YEL} {...stroke} strokeWidth={13} /></g></S><Head y={140} size={138} at={0}>the <Yel>metal</Yel> one!</Head></Stage>
  ); }
  const m = lerp(f, bc, into + 20, 0.05, 0.7);
  return (
    <Stage top="#D9502E" bottom="#4A0F2A" light="#FFD9A0"><S><g transform="translate(540 1050) scale(2.1)"><Pan /></g><g transform="translate(540 1050)"><IceCube s={2.7} melt={m} face f={f} /></g>{Array.from({length: 12}, (_, i) => { const q = ((f * 1.3 + i * 7.5) % 45) / 45; const sx = i % 2 ? -1 : 1; const x0 = 540 + sx * (90 + (i % 6) * 50); return <Heat key={i} x={x0 + (540 + sx * 60 - x0) * q} y={q < 0.5 ? 1160 - q * 2 * 40 : 1120 - (q - 0.5) * 2 * 190} r={32} face o={Math.min(1, q * 5, (1 - q) * 4) * sp(f, ru - 10)} />; })}</S><Head y={140} size={94} at={bc - 5}>heat goes <span style={{color: '#FFC24D'}}>into the ice</span></Head><Huh mood="shocked" x={150} y={420} h={290} at={ru} /></Stage>
  );
};

const Oven: React.FC = () => {
  const f = useCurrentFrame(); const air = cue('oven', 'air'), ra = cue('oven', 'rack'), sa = cue('oven', 'same'), bu = cue('oven', 'burns'), but = cue('oven', 'But'); const hit = f > bu - 2; const hx = hit ? Math.min(1, (f - bu + 2) / 7) : 0;
  return (
    <Stage top={hit ? '#C5203A' : '#8A3B1E'} bottom="#2A0D12" light="#FFC98A"><S>
      <rect x={60} y={400} width={960} height={960} rx={50} fill="#59627A" {...stroke} strokeWidth={14} /><rect x={120} y={540} width={840} height={740} rx={30} fill="#3A0F12" {...stroke} strokeWidth={13} /><rect x={134} y={554} width={812} height={712} rx={24} fill="#FF7A2E" opacity={0.38 + Math.sin(f / 6) * 0.06} />{[200, 330, 460, 620, 750, 880].map((x, i) => i !== 2 && i !== 3 ? <circle key={x} cx={x} cy={470} r={30} fill="#D7DEEE" {...stroke} strokeWidth={8} /> : null)}<rect x={440} y={438} width={200} height={64} rx={14} fill={INK} /><T x={540} y={488} s={52} c="#8CFFB0">350°</T>
      <path d="M 170 1220 q 40 -26 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 60 0" fill="none" stroke="#FF3B1E" strokeWidth={22} strokeLinecap="round" /><path d="M 170 1220 q 40 -26 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 60 0" fill="none" stroke="#FFD27A" strokeWidth={8} strokeLinecap="round" />
      {[0, 1, 2, 3, 4].map((i) => { const q = ((f * 1.1 + i * 13) % 65) / 65; return <path key={i} d={`M ${220 + i * 160} ${1150 - q * 480} q 30 -40 0 -80 q -30 -40 0 -80`} fill="none" stroke="#FFE0A8" strokeWidth={15} strokeLinecap="round" opacity={Math.sin(q * Math.PI) * 0.6} />; })}
      <path d="M 136 1040 H 944" stroke={INK} strokeWidth={40} /><path d="M 136 1040 H 944" stroke={hit ? '#FFB199' : '#D7DEEE'} strokeWidth={20} />{Array.from({length: 11}, (_, i) => <path key={i} d={`M ${180 + i * 72} 1040 v 34`} stroke={INK} strokeWidth={16} strokeLinecap="round" />)}
      {f > but - 6 && <g transform={`translate(${600 + hx * 60 + (hit ? Math.sin(f * 2.4) * 10 : 0)} ${lerp(f, but - 6, bu - 2, 620, 1018) - hx * 150})`}><Hand s={0.82} hot={hit ? 1 : 0} id="o" /></g>}{hit && <g transform={`translate(330 830) scale(${sp(f, bu - 1, 8, 200)}) rotate(-8)`}><path d="M 0 -150 L 40 -76 L 126 -110 L 100 -30 L 180 0 L 100 34 L 126 112 L 40 80 L 0 156 L -40 80 L -126 112 L -100 34 L -180 0 L -100 -30 L -126 -110 L -40 -76 Z" fill={YEL} {...stroke} strokeWidth={12} /><T x={0} y={32} s={98} c={RED}>OW!</T></g>}</S>
      {f > air - 4 && f < but - 6 && <Pill text="air: 350°F" x={340} y={760} at={f < sa ? air - 4 : air - 4} bg="#FFF6DE" color={INK} size={62} />}{f > ra - 4 && f < but - 6 && <Pill text="rack: 350°F" x={720} y={950} at={ra - 4} bg="#FFF6DE" color={INK} size={62} />}
      <Head y={140} size={f < but - 6 ? 130 : 104} at={f < but - 6 ? 0 : but - 6}>{f < but - 6 ? <>same <Yel>heat</Yel></> : <>metal <Yel>burns faster</Yel></>}</Head></Stage>
  );
};

const Nasa: React.FC = () => {
  const f = useCurrentFrame(); const sh = cue('nasa', 'Space'), th = cue('nasa', 'They'), pe = cue('nasa', 'people'), ba = cue('nasa', 'bare'), gl = cue('nasa', 'glowing');
  if (f < th - 5) return (
    <Stage top="#0A1030" bottom="#3A1030" light="#FF9A5A"><Stars n={60} drift={1.5} /><S><g transform={`translate(${560 + Math.sin(f / 3) * 5} ${880 + Math.cos(f / 2.3) * 5}) rotate(-24)`}>
      {[0, 1, 2, 3].map((i) => <path key={i} d={`M 330 ${60 + i * 14} Q ${100} ${230 + i * 34 + Math.sin(f / 2 + i) * 14} ${-560 - i * 50} ${120 + i * 26 + Math.sin(f / 3 + i) * 26}`} fill="none" stroke={['#FFE9A8', '#FFB04A', '#FF6A2E', '#D92E2E'][i]} strokeWidth={44 - i * 4} strokeLinecap="round" opacity={0.85 - i * 0.12} />)}
      <path d="M -300 -30 L -350 -190 L -250 -190 L -130 -60 Z" fill="#E8EDF6" {...stroke} strokeWidth={12} /><path d="M -330 -40 H 200 Q 330 -36 356 24 Q 340 66 250 70 H -330 Q -350 14 -330 -40 Z" fill="#F4F7FF" {...stroke} strokeWidth={13} /><path d="M -330 34 H 352 Q 336 66 250 70 H -330 Z" fill="#2B2B40" {...stroke} strokeWidth={10} /><path d="M 60 40 L -260 132 H -330 V 40 Z" fill="#3A3A55" {...stroke} strokeWidth={12} /><path d="M 210 -26 Q 280 -20 300 6 L 226 4 Z" fill="#7FC9FF" {...stroke} strokeWidth={8} /><path d="M -330 -26 L -396 -44 V 46 L -330 30 Z" fill="#8FA0C4" {...stroke} strokeWidth={11} /></g></S><Head y={140} size={sh > f + 4 ? 112 : 124} at={f < sh - 4 ? 0 : sh - 4}>{f < sh - 4 ? <>metal's <Yel>opposite</Yel>?</> : <>shuttle <Yel>tiles</Yel></>}</Head></Stage>
  );
  const h = lerp(f, pe - 8, ba, 0, 1), g = 0.75 + Math.sin(f / 5) * 0.2;
  const G: React.FC<{flip?: boolean}> = ({flip}) => <g transform={`scale(${flip ? -1 : 1} 1)`}><path d="M -420 150 L -200 40 L -160 -40 L -40 -60 Q -6 -50 -30 -20 L -90 0 L -30 34 Q 0 60 -36 78 L -110 90 L -170 170 L -380 290 Z" fill={flip ? '#F2B48F' : '#F2B48F'} {...stroke} strokeWidth={13} /><path d="M -640 230 L -420 110 L -330 270 L -560 400 Z" fill="#2F6BFF" {...stroke} strokeWidth={13} /></g>;
  return (
    <Stage top="#3A1420" bottom="#0E0614" light="#FF7A3A"><S><circle cx={540} cy={830} r={360 + Math.sin(f / 5) * 14} fill="#FF7A2E" opacity={0.18} /><circle cx={540} cy={830} r={280} fill="#FFB04A" opacity={0.2} />
      <g transform="translate(540 830)"><path d="M -210 -120 L -110 -210 H 290 L 200 -120 Z" fill="#FFB36B" {...stroke} strokeWidth={13} /><path d="M 200 -120 L 290 -210 V 130 L 200 230 Z" fill="#D9541E" {...stroke} strokeWidth={13} /><rect x={-210} y={-120} width={410} height={350} fill="#FF7A2E" {...stroke} strokeWidth={13} /><rect x={-150} y={-66} width={290} height={240} rx={60} fill="#FFC24D" opacity={g} /><rect x={-90} y={-14} width={170} height={140} rx={50} fill="#FFF6C8" opacity={g} /></g>
      <g transform={`translate(${340 - (1 - h) * 560} 1010)`}><G /></g><g transform={`translate(${800 + (1 - h) * 560} 960)`}><G flip /></g>{f > gl - 6 && [0, 1, 2].map((i) => { const q = ((f + i * 12) % 36) / 36; return <path key={i} d={`M ${440 + i * 100} ${590 - q * 120} q 26 -30 0 -60 q -26 -30 0 -60`} fill="none" stroke="#FFD9A0" strokeWidth={14} strokeLinecap="round" opacity={1 - q} />; })}</S>
      <Head y={140} size={f < ba - 5 ? 106 : 138} at={f < ba - 5 ? th - 5 : ba - 5}>{f < ba - 5 ? <>heat <Yel>barely moves</Yel></> : <><Yel>bare</Yel> hands!</>}</Head>{f > gl - 4 && <Pill text="still glowing" x={540} y={1330} at={gl - 4} bg={RED} size={66} />}</Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const me = cue('end', "Metal's"), st = cue('end', 'stealing'), go = cue('end', 'Go');
  if (f < me - 5) return (
    <Stage top="#2E7BD6" bottom="#0D2A66" light="#DFF1FF" rays><S><Counter y={1230} /><g transform={`translate(340 850) rotate(${-6 + Math.sin(f / 7) * 3}) scale(1.28)`}><Spoon face="calm" f={f} /></g><g transform={`translate(740 850) rotate(${6 - Math.sin(f / 7) * 3}) scale(1.28)`}><Spoon wood face="calm" f={f} /></g><g transform={`translate(540 740) scale(${sp(f, 12, 9)})`}><circle r={84} fill={YEL} {...stroke} strokeWidth={13} /><path d="M -40 -18 H 40 M -40 20 H 40" stroke={INK} strokeWidth={22} strokeLinecap="round" /></g></S><Head y={140} size={138} at={0}>same <Yel>all along</Yel></Head></Stage>
  );
  if (f < go - 5) { const run = f > st - 4 ? Math.sin(f / 2) * 10 : 0; return (
    <Stage top="#4A1E86" bottom="#120630" light="#FFC24D"><S><rect x={-20} y={1290} width={1120} height={700} fill="#1E0B40" {...stroke} strokeWidth={12} /><g transform={`translate(${430 + run} 890) rotate(${8 + Math.sin(f / 5) * 4}) scale(1.4)`}><Spoon face="smug" f={f} /><path d="M -98 -246 Q 0 -286 98 -246 L 94 -186 Q 60 -170 34 -186 Q 4 -196 -28 -186 Q -60 -170 -94 -186 Z" fill={INK} /><circle cx={-28} cy={-216} r={19} fill="#fff" /><circle cx={34} cy={-216} r={19} fill="#fff" /><circle cx={-20} cy={-214} r={9} fill={INK} /><circle cx={42} cy={-214} r={9} fill={INK} /></g>
      <g transform={`translate(${790 + run} ${1060 + Math.sin(f / 4) * 10}) scale(${sp(f, st - 6, 9)})`}><path d="M -40 -190 Q -190 -60 -170 80 Q -150 190 0 190 Q 150 190 170 80 Q 190 -60 40 -190 Z" fill="#8A6A44" {...stroke} strokeWidth={14} /><path d="M -56 -190 Q 0 -160 56 -190 L 74 -250 Q 0 -220 -74 -250 Z" fill="#8A6A44" {...stroke} strokeWidth={13} /><Heat x={0} y={20} r={74} face />{[0, 1, 2].map((i) => { const q = ((f + i * 10) % 30) / 30; return <Heat key={i} x={(i - 1) * 60} y={-240 - q * 110} r={26} o={1 - q} />; })}</g></S><Head y={140} size={126} at={me - 5}>heat <Yel>thief</Yel></Head></Stage>
  ); }
  const m = lin(f, go, go + 50, 0.15, 0.75);
  return (
    <Stage top="#17A673" bottom="#07493A" light="#D6FFE5"><S><Counter y={1230} c="#0B3B30" /><g transform="translate(270 1150)"><g transform="scale(-1 1)"><Pan /></g><IceCube s={1.35} melt={m} face f={f} /></g><g transform="translate(810 1150)"><Board /><IceCube s={1.35} melt={m * 0.15} face f={f} /></g></S><Head y={150} size={150} at={go - 5}>try it <Yel>tonight</Yel></Head><Huh mood="laughing" x={540} y={440} h={360} at={go - 2} /></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#0D2A66'}, same: {C: Same, hue: '#0A1030'}, skin: {C: Skin, hue: '#2A0E44'}, race: {C: Race, hue: '#3A4866'}, test: {C: Test, hue: '#22104F'},
  ice: {C: Ice, hue: '#07493A'}, oven: {C: Oven, hue: '#2A0D12'}, nasa: {C: Nasa, hue: '#0E0614'}, end: {C: End, hue: '#0D2A66'},
};
