import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, RED, Pill, Huh, Count} from '../../kit';
import {Stage, Head, Stamp, Tag, Stars, sp, lerp, lin} from '../../stage';
import {Person, PhoneBody, stroke} from '../../people';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Can a phone blow up a gas station? Sources: research.md. Drawings are sketches, not to scale.
export const title = 'can your phone blow up a gas station?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;

/** Lightning bolt between two points, re-jagged every 2 frames. */
const Bolt: React.FC<{a: number[]; b: number[]; f: number; w?: number; c?: string; id?: number}> = ({a, b, f, w = 16, c = '#FFF27A', id = 0}) => {
  const n = 6, L = Math.hypot(b[0] - a[0], b[1] - a[1]), nx = -(b[1] - a[1]) / L, ny = (b[0] - a[0]) / L; const k = Math.floor(f / 2);
  const d = Array.from({length: n + 1}, (_, i) => { const t = i / n, o = i === 0 || i === n ? 0 : (random(`b${id}-${k}-${i}`) - 0.5) * L * 0.34; return `${i ? 'L' : 'M'} ${a[0] + (b[0] - a[0]) * t + nx * o} ${a[1] + (b[1] - a[1]) * t + ny * o}`; }).join(' ');
  return <g fill="none" strokeLinejoin="round" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={w + 20} /><path d={d} stroke={c} strokeWidth={w} /><path d={d} stroke="#fff" strokeWidth={w * 0.35} /></g>;
};
const Flame: React.FC<{x: number; y: number; s?: number; f: number; id?: number}> = ({x, y, s = 1, f, id = 0}) => { const a = Math.sin(f / 2.2 + id * 1.7) * 12, b = Math.cos(f / 1.8 + id) * 10; return (
  <g transform={`translate(${x} ${y}) scale(${s} ${s * (1 + Math.sin(f / 2.6 + id * 2) * 0.06)})`}><path d={`M 0 0 Q -92 -6 -84 -92 Q -80 -140 ${-46 + a} -176 Q -42 -140 -24 -138 Q -30 -210 ${22 + b} -262 Q 20 -196 56 -160 Q 72 -176 ${70 + a * 0.5} -204 Q 110 -130 88 -66 Q 70 -4 0 0 Z`} fill="#FF5A1F" {...stroke} strokeWidth={10} /><path d={`M 0 -8 Q -54 -12 -48 -66 Q -42 -96 ${-14 + a * 0.6} -128 Q -4 -100 18 -96 Q 26 -112 ${34 + b * 0.4} -126 Q 62 -70 46 -34 Q 34 -8 0 -8 Z`} fill="#FFC22E" /><path d="M 0 -12 Q -24 -16 -18 -44 Q -10 -62 2 -70 Q 26 -44 20 -26 Q 14 -12 0 -12 Z" fill="#FFF6C9" /></g>); };

/** Gas pump, bottom centre at 0,0, about 260 x 640. */
const Pump: React.FC<{f: number; on?: boolean; c?: string}> = ({f, on, c = '#E8413C'}) => (
  <g>
    <rect x={-160} y={-30} width={320} height={50} rx={12} fill="#9AA5BD" {...stroke} /><rect x={-130} y={-600} width={260} height={580} rx={34} fill={c} {...stroke} strokeWidth={12} /><rect x={-150} y={-690} width={300} height={104} rx={30} fill="#fff" {...stroke} strokeWidth={12} /><text y={-614} textAnchor="middle" fontFamily="B8" fontSize={78} fill={c}>GAS</text>
    <rect x={-98} y={-556} width={196} height={164} rx={18} fill="#1E2A44" {...stroke} /><text y={-486} textAnchor="middle" fontFamily="B8" fontSize={52} fill="#8CFFB0">{on ? (12 + (f % 900) * 0.031).toFixed(2) : '0.00'}</text><text y={-420} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#8CFFB0" opacity={0.7}>GALLONS</text>
    <rect x={-98} y={-360} width={196} height={280} rx={18} fill="#ffffff2e" />{[0, 1, 2].map((i) => <rect key={i} x={-78 + i * 56} y={-130} width={44} height={36} rx={10} fill={[YEL, TEAL, '#fff'][i]} {...stroke} strokeWidth={6} />)}
  </g>
);
/** Nozzle; the spout tip is at 0,0 and points left. */
const Nozzle: React.FC<{c?: string}> = ({c = '#2B2B40'}) => (
  <g><path d="M 0 6 Q 70 -22 130 -20" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M 0 6 Q 70 -22 130 -20" fill="none" stroke="#D7DEEE" strokeWidth={28} strokeLinecap="round" /><path d="M 116 -62 H 250 Q 380 -60 420 40 L 372 66 Q 340 6 262 10 H 116 Z" fill={c} {...stroke} strokeWidth={12} /><path d="M 170 10 Q 170 108 262 100 Q 350 96 372 60" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 170 10 Q 170 108 262 100 Q 350 96 372 60" fill="none" stroke={RED} strokeWidth={16} strokeLinecap="round" /><path d="M 232 10 Q 226 50 262 70" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" /></g>
);
/** Hatchback, rear on the left, wheels on y = 0, about 960 wide, cut open to show the front seat. Filler cap at (120,-250). */
const Car: React.FC<{c?: string; cut?: boolean; seatHot?: number; f?: number; cap?: boolean; children?: React.ReactNode}> = ({c = '#3F8CFF', cut, seatHot = 0, f = 0, cap, children}) => (
  <g>
    <path d="M 20 -70 V -250 Q 30 -330 110 -350 L 200 -520 Q 216 -548 252 -548 H 560 Q 600 -548 626 -518 L 752 -350 L 900 -316 Q 950 -300 952 -240 V -70 Z" fill={c} {...stroke} strokeWidth={14} />
    <path d="M 176 -356 L 246 -498 H 372 V -356 Z M 410 -356 V -498 H 556 Q 574 -498 588 -482 L 690 -356 Z" fill="#CFF0FF" {...stroke} />
    <path d="M 392 -540 V -80" {...stroke} strokeWidth={7} />{!cut && <><path d="M 700 -350 V -90" {...stroke} strokeWidth={7} /><path d="M 430 -290 h 74" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M 430 -290 h 74" stroke="#D7DEEE" strokeWidth={14} strokeLinecap="round" /></>}
    {cut && <g><path d="M 404 -520 H 570 L 706 -340 V -100 H 404 Z" fill="#2B2F55" {...stroke} strokeWidth={12} /><Seat x={500} y={-120} s={0.62} hot={seatHot} f={f} /><path d="M 700 -330 L 640 -300 L 660 -230" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /></g>}
    <rect x={916} y={-268} width={40} height={54} rx={14} fill="#FFE27A" {...stroke} /><rect x={12} y={-268} width={32} height={60} rx={12} fill="#FF7A7A" {...stroke} />
    {cap && <g><circle cx={120} cy={-250} r={40} fill="#1E2A44" {...stroke} /><circle cx={120} cy={-250} r={17} fill="#000" /></g>}
    {children}
    {[210, 770].map((x) => <g key={x} transform={`translate(${x} -72)`}><circle r={86} fill="#2B2B40" {...stroke} strokeWidth={14} /><circle r={42} fill="#D7DEEE" {...stroke} /></g>)}
  </g>
);
/** Car seat from the side; cushion front points right. */
const Seat: React.FC<{x: number; y: number; s?: number; hot?: number; f?: number}> = ({x, y, s = 1, hot = 0, f = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={10} width={250} height={34} rx={10} fill="#6B7391" {...stroke} /><path d="M -120 -60 Q -130 20 -60 16 H 190 Q 236 12 230 -40 Q 226 -84 176 -84 H -40 Z" fill={hot ? '#FF6A3D' : '#8A5BD6'} {...stroke} strokeWidth={13} />
    <path d="M -60 -40 Q -150 -20 -150 -110 L -200 -380 Q -204 -436 -146 -440 Q -92 -440 -80 -388 L -30 -90 Q -30 -50 -60 -40 Z" fill={hot ? '#FF7F4D' : '#9C6EE6'} {...stroke} strokeWidth={13} /><path d="M -180 -420 V -480 M -130 -420 V -480" stroke={INK} strokeWidth={20} /><path d="M -224 -470 Q -240 -560 -172 -566 Q -112 -566 -110 -506 L -112 -468 Q -170 -440 -224 -470 Z" fill={hot ? '#FF6A3D' : '#8A5BD6'} {...stroke} strokeWidth={13} />
    <path d="M -166 -370 L -116 -120 M -10 -56 H 180" stroke="#ffffff55" strokeWidth={14} strokeLinecap="round" fill="none" />
    {hot > 0 && [0, 1, 2, 3].map((i) => { const p = [[-190, -300], [-90, -120], [70, -90], [220, -50]][i]; return (Math.floor(f / 3) + i) % 3 !== 0 && <Bolt key={i} id={i} f={f} a={p} b={[p[0] + [-110, 60, 40, 110][i] , p[1] + [-70, -130, -140, -70][i]]} w={12} />; })}
  </g>
);
const Forecourt: React.FC<{night?: boolean; y?: number}> = ({night, y = 1290}) => (
  <g><rect x={-20} y={330} width={1120} height={120} fill={night ? '#D83A55' : '#fff'} {...stroke} strokeWidth={12} /><rect x={-20} y={400} width={1120} height={24} fill={YEL} /><rect x={860} y={450} width={64} height={y - 450} fill="#C9D4EA" {...stroke} /><rect x={-20} y={y} width={1120} height={700} fill={night ? '#3B3F63' : '#7E8AA8'} {...stroke} strokeWidth={12} />{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${i * 320 - 60} ${y + 60} L ${i * 320 - 200} 1930`} stroke="#ffffff22" strokeWidth={14} />)}</g>
);
const Call: React.FC<{f: number; id: string; w?: number}> = ({f, id, w = 200}) => { const r = w / 200; const sh = Math.sin(f * 2.2) * (f % 40 < 26 ? 5 : 0); return (
  <g transform={`rotate(${sh})`}><PhoneBody w={w} h={w * 1.9} id={id} screen="#2A2F6B"><g transform={`scale(${r})`}><circle cx={100} cy={105} r={48} fill="#FFB4C6" {...stroke} strokeWidth={6} /><text x={100} y={125} textAnchor="middle" fontFamily="B8" fontSize={56} fill={INK}>M</text><text x={100} y={214} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">Mom</text><text x={100} y={250} textAnchor="middle" fontFamily="B8" fontSize={26} fill="#BFD4FF">calling...</text><circle cx={52} cy={316} r={30} fill={RED} {...stroke} strokeWidth={5} /><circle cx={148} cy={316} r={30} fill="#34C77B" {...stroke} strokeWidth={5} /></g></PhoneBody>
    {f % 40 < 26 && [0, 1].map((i) => <g key={i} opacity={0.5 + 0.5 * Math.sin(f / 2 - i)} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round"><path d={`M ${w * 0.75 + i * 34} ${-70 - i * 22} q 34 ${70 + i * 22} 0 ${140 + i * 44}`} /><path d={`M ${-w * 0.75 - i * 34} ${-70 - i * 22} q -34 ${70 + i * 22} 0 ${140 + i * 44}`} /></g>)}</g>); };
const Fumes: React.FC<{x: number; y: number; f: number; n?: number; s?: number; c?: string}> = ({x, y, f, n = 6, s = 1, c = '#B7F56A'}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{Array.from({length: n}, (_, i) => { const t = ((f * 0.9 + (i * 60) / n) % 60) / 60; return <path key={i} transform={`translate(${(random('fx' + i) - 0.5) * 190 + Math.sin(f / 12 + i * 2) * 14} ${40 - t * 210})`} d="M 0 60 Q -34 30 0 0 T 0 -60" fill="none" stroke={c} strokeWidth={26} strokeLinecap="round" opacity={Math.sin(t * Math.PI) * 0.8} />; })}</g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const car = cue('hook', 'car');
  if (f < car - 5) return (
    <Stage top="#FF8A5C" bottom="#5B2A86" light="#FFF0C2"><S><Forecourt /><g transform="translate(270 1300)"><Pump f={f} /></g>
      <Person f={f} x={760} y={1090} s={1.2} flip mood="shock" hands={[[150, -150], [70, 0]]} feet={[[60, 170], [-50, 172]]} shirt={TEAL} hold={null} bend={[1, -1]} />
      <g transform={`translate(545 830) scale(${1 + Math.sin(f / 3) * 0.02})`}><Call f={f} id="hp" w={190} /></g></S>
      <Head y={126} size={128} at={-30}>phone call</Head><Head y={258} size={150} at={-30} color={YEL}>= BOOM?</Head>
      <Stamp text="PROBABLY NOT" x={540} y={1190} at={cue('hook', "won't") - 3} size={96} rot={-6} /></Stage>
  );
  return (
    <Stage top="#3A0D2E" bottom="#8C1E2E" light="#FFB35C" rays><S><g transform={`translate(${Math.sin(f * 1.9) * 4} 0)`}><Seat x={560} y={1200} s={1.45 * sp(f, car - 6, 10)} hot={f > car + 4 ? 1 : 0} f={f} /></g></S><Head y={140} size={150} at={car - 5}>your <Yel>SEAT</Yel></Head><Huh mood="shocked" x={160} y={1130} h={270} at={car + 6} /></Stage>
  );
};

const NoPhone: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><rect x={-260} y={-330} width={520} height={680} rx={46} fill={CREAM} {...stroke} strokeWidth={14} /><circle cy={-60} r={200} fill="#fff" stroke={INK} strokeWidth={64} /><rect x={-58} y={-170} width={116} height={220} rx={22} fill={INK} /><rect x={-42} y={-146} width={84} height={156} rx={8} fill="#7FB2FF" /><circle cy={-60} r={200} fill="none" stroke={RED} strokeWidth={44} /><path d="M -141 -201 L 141 81" stroke={RED} strokeWidth={44} /><text y={256} textAnchor="middle" fontFamily="B8" fontSize={92} fill={INK}>NO PHONES</text></g>;
const Sticker: React.FC = () => {
  const f = useCurrentFrame(); const no = cue('sticker', 'No'), tr = cue('sticker', 'But'); const st = cue('sticker', 'sticker'); const k = lin(f, st - 5, st + 2, 2, 1); const q = 'fire started by a phone call'; const n = Math.floor(lin(f, tr + 2, cue('sticker', 'started') + 6, 0, q.length));
  if (f < tr - 5) return (
    <Stage top="#2E7BD6" bottom="#123A7A" light="#DFF1FF"><S><g transform={`translate(540 2090) scale(2.35)`}><Pump f={f} on /></g>{f > st - 6 && <g transform={`translate(540 940) rotate(-4) scale(${k})`}><NoPhone s={1.02} /></g>}{f <= st - 6 && <g transform="translate(540 940)"><rect x={-240} y={-300} width={480} height={620} rx={40} fill="none" stroke="#ffffffaa" strokeWidth={10} strokeDasharray="36 26" /></g>}</S><Head y={140} size={118} at={f < no - 4 ? 0 : no - 4} color={f < no - 4 ? '#fff' : YEL}>{f < no - 4 ? 'the sticker' : 'no phones!'}</Head></Stage>
  );
  const g = Math.sin(f / 9);
  return (
    <Stage top="#3B2A86" bottom="#150C3E" light="#D9C8FF"><Head y={140} size={112} at={tr - 5}>find <Yel>one</Yel> fire</Head>
      <S><rect x={90} y={400} width={900} height={140} rx={70} fill="#fff" {...stroke} strokeWidth={12} /><circle cx={166} cy={462} r={26} fill="none" stroke={INK} strokeWidth={12} /><path d="M 186 482 L 208 504" stroke={INK} strokeWidth={14} strokeLinecap="round" /><text x={236} y={490} fontFamily="B8" fontSize={52} fill={INK}>{q.slice(0, n)}{f % 16 < 9 ? '|' : ''}</text>
        {[0, 1, 2].map((i) => { const s = sp(f, cue('sticker', 'fire') + i * 5); return <g key={i} transform={`translate(${540} ${690 + i * 200}) scale(${s})`}><rect x={-450} y={-80} width={900} height={164} rx={30} fill="#ffffff22" stroke="#ffffff66" strokeWidth={6} strokeDasharray="26 20" /><circle cx={-360} r={44} fill="#ffffff33" /><path d={`M -280 -22 H ${180 - i * 60} M -280 28 H ${40 + i * 70}`} stroke="#ffffff33" strokeWidth={26} strokeLinecap="round" /></g>; })}
        <g transform={`translate(${540 + g * 230} ${880 + Math.sin(f / 6) * 150}) rotate(-12)`}><path d="M 100 100 L 230 230" stroke={INK} strokeWidth={70} strokeLinecap="round" /><path d="M 100 100 L 230 230" stroke={ORG} strokeWidth={46} strokeLinecap="round" /><circle r={140} fill="#BFE9FF55" stroke={INK} strokeWidth={50} /><circle r={140} fill="none" stroke="#fff" strokeWidth={26} /><path d="M -80 -50 Q -50 -96 0 -100" stroke="#fff" strokeWidth={16} fill="none" strokeLinecap="round" /></g></S>
      <Huh mood="thinking" x={170} y={1190} h={260} at={tr + 6} /></Stage>
  );
};

const Proof: React.FC = () => {
  const f = useCurrentFrame(); const on = cue('proof', 'Not'), pe = cue('proof', 'People'), no = cue('proof', 'Nothing');
  if (f < pe - 6) return (
    <Stage top="#0E8F86" bottom="#06383B" light="#B8FFF3"><Head y={140} size={124}>the <Yel>FCC</Yel> looked</Head>
      <S>{[0, 1, 2, 3, 4, 5].map((i) => { const t = lerp(f, 6 + i * 9, 20 + i * 9, 0, 1); return <g key={i} transform={`translate(${540 + t * (i % 2 ? 330 : -330) * (0.72 + 0.05 * i)} ${800 + t * (i * 40 - 60)}) rotate(${t * (i % 2 ? 14 : -14) + i})`}><rect x={-170} y={-220} width={340} height={440} rx={14} fill="#fff" {...stroke} /><path d="M -120 -150 H 60 M -120 -90 H 120 M -120 -40 H 100 M -120 10 H 120 M -120 60 H 40" stroke="#B9C4DA" strokeWidth={18} strokeLinecap="round" /></g>; })}
        <g transform="translate(540 1050)"><path d="M -330 -260 H -100 L -60 -320 H 200 V -260 H 330 V 260 H -330 Z" fill="#E9B44C" {...stroke} strokeWidth={14} /><path d="M -360 -170 H 360 L 320 280 H -320 Z" fill={YEL} {...stroke} strokeWidth={14} /><text y={30} textAnchor="middle" fontFamily="B8" fontSize={74} fill={INK}>phone fires</text><text y={120} textAnchor="middle" fontFamily="B8" fontSize={74} fill={INK}>at gas pumps</text></g></S>
      <Stamp text="0 CASES" x={540} y={850} at={on - 2} size={170} /></Stage>
  );
  return (
    <Stage top="#2B3C8F" bottom="#0D1338" light="#BFD4FF"><Head y={140} size={112} at={pe - 6}>they <Yel>tried</Yel> to light it</Head>
      <S><rect x={-20} y={1260} width={1120} height={700} fill="#8A5A3B" {...stroke} strokeWidth={12} />
        <Fumes x={400} y={1080} f={f} n={9} s={1.5} /><Fumes x={690} y={1060} f={f + 25} n={9} s={1.5} /><g transform="translate(540 930)"><Call f={f} id="lab" w={210} /></g>
        <rect x={190} y={510} width={700} height={740} rx={30} fill="#BFE9FF22" stroke={INK} strokeWidth={26} /><rect x={190} y={510} width={700} height={740} rx={30} fill="none" stroke="#DDF4FF" strokeWidth={12} /><path d="M 250 580 V 980 M 300 580 V 760" stroke="#ffffff99" strokeWidth={18} strokeLinecap="round" /><rect x={150} y={1230} width={780} height={60} rx={20} fill="#C9D4EA" {...stroke} strokeWidth={12} /></S>
      {f < no - 2 && <Pill text="gas fumes" x={760} y={610} at={cue('proof', 'gas') - 2} bg="#6BAF1E" size={56} />}<Huh mood="thinking" x={140} y={1150} h={280} at={pe} />
      <Stamp text="NOTHING" x={540} y={760} at={no - 2} size={150} /></Stage>
  );
};

const Real: React.FC = () => {
  const f = useCurrentFrame(); const z = cue('real', 'shocking'), fr = cue('real', 'friend'), sa = cue('real', 'That'), al = cue('real', 'almost');
  if (f < sa - 5) { const sh = Math.sin(f / 2.4) * 34; const zz = (f > z - 1 && f < z + 9) || (f > fr && f < fr + 12) || (f > cue('real', 'carpet') && f < cue('real', 'carpet') + 10); return (
    <Stage top="#FFB45C" bottom="#A6452B" light="#FFF6DA"><Head y={140} size={138} at={z - 4} color={YEL}>zap!</Head>
      <S><rect x={-20} y={330} width={1120} height={900} fill="#FFD9A0" {...stroke} /><rect x={120} y={420} width={220} height={260} rx={16} fill="#9BDDFF" {...stroke} /><path d="M 230 420 V 680 M 120 550 H 340" {...stroke} /><rect x={-20} y={1220} width={1120} height={740} fill="#C9445E" {...stroke} strokeWidth={12} />{Array.from({length: 60}, (_, i) => <path key={i} d={`M ${(i % 12) * 96 + (Math.floor(i / 12) % 2) * 48 - 10} ${1270 + Math.floor(i / 12) * 46} v 22`} stroke="#E8728A" strokeWidth={12} strokeLinecap="round" />)}
        <Person f={f} x={300 + sh * 0.3} y={1040} s={1.15} lean={6} mood="happy" hands={[[196, -176], [-50, -10]]} feet={[[60 + sh, 170], [-50 - sh, 172]]} bend={[1, 1]} shirt={PINK} /><Person f={f + 40} x={800 + (zz ? Math.sin(f * 2) * 7 : 0)} y={1040} s={1.15} flip mood={zz ? 'shock' : 'calm'} blow={zz ? 0.6 : 0} hands={[[80, -20], [-60, -6]]} feet={[[46, 172], [-46, 172]]} shirt={TEAL} hair="#2B2140" skin="#8D5A3B" />
        {zz && <Bolt f={f} a={[545, 838]} b={[720, 880]} w={20} />}{[0, 1, 2, 3].map((i) => <path key={i} d={`M ${230 - i * 26 + sh} ${1236 - i * 6} q -30 -14 -54 6`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={0.8} />)}</S></Stage>
  ); }
  const n = lin(f, al - 6, cue('real', 'fires') + 4, 0, 196);
  return (
    <Stage top="#3A0D2E" bottom="#8C1E2E" light="#FFB35C"><Head y={136} size={150} at={sa - 5} color={YEL}>{f < al - 6 ? 'static' : <>almost 200</>}</Head>
      <S>{f < al - 6 ? <g>{[0, 1, 2, 3, 4].map((i) => <Bolt key={i} id={i} f={f} a={[540, 880]} b={[540 + Math.cos(i * 1.257 + f / 30) * 370, 880 + Math.sin(i * 1.257 + f / 30) * 370]} w={24} />)}<circle cx={540} cy={880} r={110} fill="#fff" {...stroke} strokeWidth={14} /><path d="M 490 880 H 590 M 540 830 V 930" stroke={RED} strokeWidth={30} strokeLinecap="round" /></g>
        : Array.from({length: 196}, (_, i) => i < n && <g key={i} transform={`translate(${118 + (i % 14) * 65} ${440 + Math.floor(i / 14) * 64})`}><path d="M 0 0 Q -24 -2 -20 -26 Q -14 -42 2 -58 Q 6 -40 18 -32 Q 28 -4 0 0 Z" fill="#FF5A1F" stroke={INK} strokeWidth={5} transform={`scale(${1 + Math.sin(f / 3 + i) * 0.08})`} /><path d="M 0 -4 Q -10 -6 -8 -18 Q -2 -26 2 -32 Q 14 -12 0 -4 Z" fill="#FFD23F" /></g>)}</S>
      {f > al && <Pill text="pump fires that look like static" x={540} y={1370} at={cue('real', 'fires') - 4} bg={CREAM} color={INK} size={54} />}</Stage>
  );
};

const Chill: React.FC = () => {
  const f = useCurrentFrame(); const hop = cue('seat', 'hop'), sl = cue('seat', 'slide'), rub = cue('seat', 'rub'), nw = cue('seat', 'Now'), can = cue('seat', "can't");
  if (f > nw - 5) { const k = sp(f, nw - 3); return (
    <Stage top="#3B2A86" bottom="#150C3E" light="#FFF27A" rays><Head y={140} size={f < can - 4 ? 138 : 112} at={f < can - 4 ? nw - 5 : can - 4} color={YEL}>{f < can - 4 ? 'charged' : <span style={{color: '#fff'}}>you feel <span style={{color: '#8CFFB0'}}>nothing</span></span>}</Head>
      <S><g transform={`translate(540 1180) scale(${1.9 * k})`}>{Array.from({length: 9}, (_, i) => { const a = -Math.PI / 2 + (i - 4) * 0.27; return <path key={i} d={`M ${Math.cos(a) * 66} ${-270 + Math.sin(a) * 66} Q ${Math.cos(a) * 110 + Math.sin(f / 3 + i) * 5} ${-275 + Math.sin(a) * 110} ${Math.cos(a) * 140 + Math.sin(f / 4 + i) * 9} ${-270 + Math.sin(a) * 140}`} stroke={INK} strokeWidth={17} fill="none" strokeLinecap="round" />; })}<Person f={f} x={0} y={0} noLegs mood={f > can ? 'happy' : 'calm'} hands={[[120, -20], [-120, -20]]} bend={[-1, 1]} feet={[[0, 0], [0, 0]]} shirt="#5AA9E6" /></g>
        {Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2 + f / 60; return <g key={i} transform={`translate(${540 + Math.cos(a) * 400} ${890 + Math.sin(a) * 390}) scale(${sp(f, nw + i * 2)})`}><circle r={46} fill={i % 2 ? '#5AA9E6' : RED} {...stroke} /><path d={i % 2 ? 'M -20 0 H 20' : 'M -20 0 H 20 M 0 -20 V 20'} stroke="#fff" strokeWidth={12} strokeLinecap="round" /></g>; })}
        {f % 14 < 7 && <Bolt f={f} a={[250, 720]} b={[330, 860]} w={12} id={3} />}{(f + 6) % 16 < 7 && <Bolt f={f} a={[840, 740]} b={[760, 880]} w={12} id={5} />}</S></Stage>
  ); }
  const i = lerp(f, hop - 2, hop + 12, 0, 1), o = lerp(f, sl + 2, cue('seat', 'clothes') + 4, 0, 1); const inn = i * (1 - o); const px = 250 + inn * 340, py = 1120 + inn * 14 ; const rubbing = f > sl && f < nw - 6; const jig = rubbing ? Math.sin(f * 1.4) * 8 : 0;
  return (
    <Stage top="#5C7FC4" bottom="#BFD6F5" light="#ffffff"><S><path d="M -20 700 Q 260 620 560 690 T 1100 660 V 1300 H -20 Z" fill="#E8F2FF" /><rect x={-20} y={1270} width={1120} height={700} fill="#8D99BC" {...stroke} strokeWidth={12} />
      <g transform="translate(105 1330)"><Car cut cap seatHot={f > sl + 4 ? 1 : 0} f={f} /></g>
      <path d="M 40 900 Q 60 1010 150 1050" fill="none" stroke={INK} strokeWidth={34} /><path d="M 40 900 Q 60 1010 150 1050" fill="none" stroke="#5B6178" strokeWidth={16} /><g transform="translate(222 1078) scale(-0.42 0.42)"><Nozzle /></g><g transform="translate(-10 1290) scale(0.8)"><Pump f={f} on /></g>
      <Person f={f} x={px + 25 + jig} y={py} s={0.98 - inn * 0.2} lean={inn > 0.5 ? -8 : o > 0.2 ? 6 : 0} mood={inn > 0.5 ? 'happy' : f < hop ? 'cold' : 'calm'} hands={inn > 0.5 ? [[130, -110], [110, -80]] : f < hop ? [[60, -110], [-50 + Math.sin(f * 1.5) * 5, -100]] : [[90, -20], [-70, -10]]} feet={inn > 0.5 ? [[165, 62], [140, 72]] : [[50, 172], [-40, 172]]} knee={inn > 0.5 ? [-1, -1] : [-1, -1]} bend={[-1, 1]} shirt="#5AA9E6" />
      {rubbing && o > 0.1 && [0, 1, 2].map((q) => (Math.floor(f / 3) + q) % 3 !== 0 && <Bolt key={q} id={q} f={f} a={[560 - q * 60, 1130 - q * 60]} b={[430 - q * 40, 1060 - q * 60]} w={12} />)}
      {Array.from({length: 40}, (_, q) => <circle key={q} cx={(random('sx' + q) * 1100 + f * 3 + 40 * Math.sin(f / 20 + q)) % 1100} cy={330 + ((random('sy' + q) * 1000 + f * (5 + (q % 4))) % 1000)} r={6 + (q % 3) * 3} fill="#fff" opacity={0.9} />)}</S>
      <Head y={140} size={f < hop - 3 ? 140 : 122} at={f < hop - 3 ? 0 : f < sl - 4 ? hop - 3 : f < rub - 4 ? sl - 4 : rub - 4} color={f < hop - 3 ? '#CFF0FF' : f < sl - 4 ? '#fff' : YEL}>{f < hop - 3 ? 'brrr...' : f < sl - 4 ? 'warm car, yes' : f < rub - 4 ? 'slide out' : 'rub rub rub'}</Head></Stage>
  );
};

const Hand: React.FC<{x: number; y: number; sleeve?: string; grab?: boolean}> = ({x, y, sleeve = '#5AA9E6', grab}) => ( // fingertip at 0,0, arm to the left
  <g transform={`translate(${x} ${y})`}><path d="M -900 160 L -330 -10 L -290 130 L -820 420 Z" fill={sleeve} {...stroke} strokeWidth={14} /><path d="M -350 -20 Q -290 -80 -200 -70 L -40 -44 Q 6 -34 2 0 Q -4 30 -50 22 L -130 14 Q -76 30 -80 62 Q -88 92 -140 80 Q -104 110 -130 134 Q -160 156 -240 140 Q -290 130 -310 140 Z" fill="#F2B48F" {...stroke} strokeWidth={14} />{grab && <path d="M -130 14 Q -60 40 -20 20" stroke={INK} strokeWidth={10} fill="none" />}<path d="M -190 -58 Q -150 -110 -90 -96 Q -60 -84 -84 -60" fill="#F2B48F" {...stroke} strokeWidth={14} /></g>
);
const Panel: React.FC<{c?: string}> = ({c = '#3F8CFF'}) => <g><path d="M 1100 340 H 700 Q 640 700 700 1120 Q 720 1240 700 1960 H 1100 Z" fill={c} {...stroke} strokeWidth={14} /><path d="M 760 360 Q 716 700 762 1100" stroke="#ffffff55" strokeWidth={20} fill="none" strokeLinecap="round" /></g>;
const Zap: React.FC = () => {
  const f = useCurrentFrame(); const inv = cue('zap', 'Invisible'), z = cue('zap', 'zap'); const r = lerp(f, 0, z - 4, -190, 20); const flash = f >= z - 1 && f < z + 4; const b = f > z + 3;
  const shk = b ? Math.sin(f * 2.4) * 8 : 0;
  return (
    <Stage top={b ? '#5E0F14' : '#23306E'} bottom={b ? '#D8431F' : '#0B1033'} light={b ? '#FFD27A' : '#BFD4FF'} rays={b}><div style={{position: 'absolute', inset: 0, transform: `translate(${shk}px, ${-shk * 0.6}px)`}}><S><rect x={-20} y={340} width={1120} height={1620} fill={b ? '#ffffff00' : '#2C3B80'} /><g transform="translate(60 0)"><Panel /><circle cx={830} cy={850} r={130} fill="#1E2A44" {...stroke} strokeWidth={14} /><circle cx={830} cy={850} r={70} fill="#0A0F22" /></g>
      <g transform="translate(880 850) scale(-1 1) rotate(-6)"><g transform="scale(1.12)"><path d="M 400 50 Q 560 170 500 1500" fill="none" stroke={INK} strokeWidth={54} /><path d="M 400 50 Q 560 170 500 1500" fill="none" stroke="#5B6178" strokeWidth={32} /><Nozzle /></g></g>
      {!b && <><Fumes x={690} y={760} f={f} n={8} s={1.6} c={f > inv - 5 ? '#B7F56A' : '#B7F56A33'} /><Fumes x={560} y={720} f={f + 20} n={7} s={1.4} c={f > inv - 5 ? '#B7F56A' : '#B7F56A33'} /></>}
      <Hand x={(b ? 290 : 380) + r} y={925 + (b ? 90 : 0) + Math.sin(f / 6) * 5} />
      {f >= z - 2 && f < z + 16 && <Bolt f={f} a={[405, 925]} b={[590, 850]} w={30} />}
      {b && [[600, 870, 1.8, 0], [760, 820, 1.5, 1], [470, 820, 1.3, 2]].map(([x, y, s, i]) => <Flame key={i} x={x} y={y} s={s * sp(f, z + 2 + i * 2, 9)} f={f} id={i} />)}</S>
      {f < z - 3 && f > inv && <Pill text="you can't see this" x={400} y={470} at={inv} bg="#6BAF1E" size={60} />}</div>
      <Head y={140} size={f < inv - 5 ? 116 : f < z - 3 ? 124 : 220} at={f < inv - 5 ? 0 : f < z - 3 ? inv - 5 : z - 2} color={f < inv - 5 ? '#fff' : f < z - 3 ? '#C8FF7A' : YEL}>{f < inv - 5 ? 'you reach...' : f < z - 3 ? 'gas fumes' : 'ZAP!'}</Head>
      {flash && <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: 0.85}} />}</Stage>
  );
};

const Check: React.FC<{x: number; y: number; s?: number; bad?: boolean}> = ({x, y, s = 1, bad}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={76} fill={bad ? RED : '#2EBE6E'} {...stroke} strokeWidth={13} /><path d={bad ? 'M -30 -30 L 30 30 M 30 -30 L -30 30' : 'M -36 4 L -8 32 L 38 -26'} stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;
const Fix: React.FC = () => {
  const f = useCurrentFrame(); const st = cue('fix', 'Stay'), got = cue('fix', 'Got'), to = cue('fix', 'Touch'), me = cue('fix', 'metal'), far = cue('fix', 'far'), be = cue('fix', 'before'), gr = cue('fix', 'grab');
  if (f < got - 5) return (
    <Stage top="#17A673" bottom="#07493A" light="#D6FFE5"><S><Forecourt /><g transform="translate(430 1310) scale(0.82)"><Car cap /></g><g transform="translate(130 1300) scale(0.85)"><Pump f={f} on /></g><path d="M 230 880 Q 330 760 420 1020 L 500 1086" fill="none" stroke={INK} strokeWidth={34} /><path d="M 230 880 Q 330 760 420 1020 L 500 1086" fill="none" stroke="#5B6178" strokeWidth={16} /><g transform="translate(534 1104) scale(-0.36 0.36)"><Nozzle /></g>
      <Person f={f} x={375} y={1160} s={0.98} mood="happy" lean={0} hands={[[70, -40], [-70, -10 - Math.abs(Math.sin(f / 7)) * 16]]} feet={[[44, 172], [-44, 172]]} bend={[-1, 1]} shirt="#5AA9E6" /><Check x={870} y={600} s={sp(f, cue('fix', 'out') - 2, 9)} /></S><Head y={140} size={f < st - 5 ? 150 : 122} at={f < st - 5 ? 0 : st - 5}>{f < st - 5 ? <>fix: <Yel>$0</Yel></> : <>stay <Yel>outside</Yel></>}</Head></Stage>
  );
  const t = f > me - 2; const go = lerp(f, be, gr + 2, 0, 1);
  return (
    <Stage top="#17A673" bottom="#07493A" light="#D6FFE5"><S><Forecourt /><g transform="translate(70 1310) scale(1)"><Car cap /></g>
      <g transform="translate(192 1062) scale(-0.42 0.42)"><path d="M 400 50 Q 560 120 640 400" fill="none" stroke={INK} strokeWidth={60} /><path d="M 400 50 Q 560 120 640 400" fill="none" stroke="#5B6178" strokeWidth={34} /><Nozzle /></g>
      <Person f={f} x={770 - go * 390} y={1160 + go * 0} s={1.08} flip mood={go > 0.8 ? 'happy' : t ? 'calm' : 'suspect'} hands={go > 0.8 ? [[215, -90], [-60, -10]] : f > to - 4 ? [[186, -140], [-60, -10]] : [[70, -10], [-60, -10]]} feet={[[46 + Math.sin(f / 2) * 40 * (go > 0 && go < 1 ? 1 : 0), 160], [-46, 162]]} bend={[-1, 1]} shirt="#5AA9E6" />
      {t && f < me + 16 && <Bolt f={f} a={[580, 1010]} b={[500, 960]} w={14} />}{t && go < 0.1 && [0, 1, 2].map((i) => { const q = ((f - me + i * 8) % 24) / 24; return <circle key={i} cx={545} cy={1015} r={30 + q * 130} fill="none" stroke="#fff" strokeWidth={10} opacity={1 - q} />; })}
      {f > far - 4 && go < 0.3 && <g fill="none" strokeLinecap="round"><path d="M 510 880 H 240 M 280 845 L 236 880 L 280 915 M 470 845 L 514 880 L 470 915" stroke={INK} strokeWidth={34} /><path d="M 510 880 H 240 M 280 845 L 236 880 L 280 915 M 470 845 L 514 880 L 470 915" stroke={YEL} strokeWidth={16} /></g>}
      <Check x={870} y={600} s={sp(f, gr + 2, 9)} /></S>
      <Head y={140} size={f < to - 4 ? 122 : 116} at={f < to - 4 ? got - 5 : f < be - 2 ? to - 4 : be - 2}>{f < to - 4 ? <>got back <Yel>in</Yel>?</> : f < be - 2 ? <>touch <Yel>bare metal</Yel></> : <>then the <Yel>nozzle</Yel></>}</Head>{f > far - 4 && f < be && <Pill text="gas cap: far away" x={300} y={780} at={far - 4} bg={PINK} size={52} />}</Stage>
  );
};

const Fire: React.FC = () => {
  const f = useCurrentFrame(); const dn = cue('fire', "don't"), pu = cue('fire', 'pull'), wo = cue('fire', 'worse'), ba = cue('fire', 'Back'), he = cue('fire', 'help');
  if (f < ba - 5) { const w = sp(f, wo - 4, 9) * (f > wo - 5 ? 1 : 0); return (
    <Stage top="#3A0D2E" bottom="#B0331F" light="#FFD27A"><S><g transform="translate(60 0)"><Panel /><circle cx={830} cy={850} r={130} fill="#1E2A44" {...stroke} strokeWidth={14} /></g><g transform={`translate(${880 - w * 240} ${850 + w * 60}) scale(-1 1) rotate(-6)`}><g transform="scale(1.12)"><path d="M 400 50 Q 560 170 500 1500" fill="none" stroke={INK} strokeWidth={54} /><path d="M 400 50 Q 560 170 500 1500" fill="none" stroke="#5B6178" strokeWidth={32} /><Nozzle /></g></g>
      {[[760, 790, 1.25, 0], [880, 760, 1.0, 1]].map(([x, y, s, i]) => <Flame key={i} x={x} y={y} s={s * sp(f, 8 + i * 4) * (1 + w * 0.7)} f={f} id={i} />)}{w > 0 && [[560, 930, 1.7], [400, 1010, 1.4], [660, 1080, 1.5], [270, 1120, 1.1]].map(([x, y, s], i) => <Flame key={i} x={x} y={y + 120} s={s * w} f={f} id={i + 3} />)}
      {f > pu - 4 && w === 0 && <g transform={`translate(${330 - ((f * 3) % 60)} 1240)`} fill="none" strokeLinecap="round" strokeLinejoin="round"><path d="M 120 0 H -120 M -60 -60 L -124 0 L -60 60" stroke={INK} strokeWidth={56} /><path d="M 120 0 H -120 M -60 -60 L -124 0 L -60 60" stroke="#fff" strokeWidth={30} /></g>}{f > pu - 4 && <Check bad x={330} y={600} s={1.7 * sp(f, pu - 3, 9)} />}</S>
      <Head y={140} size={f < dn - 4 ? 150 : f < wo - 4 ? 122 : 150} at={f < dn - 4 ? 0 : f < wo - 4 ? dn - 4 : wo - 4} color={f < dn - 4 ? '#FFB35C' : '#fff'}>{f < dn - 4 ? 'if it catches' : f < wo - 4 ? <>leave it <Yel>in</Yel></> : <>way <Yel>worse</Yel></>}</Head></Stage>
  ); }
  const x = lerp(f, ba - 4, he + 4, 420, 720); const run = Math.sin(f / 1.8) * (f < he ? 1 : 0);
  return (
    <Stage top="#2FA8D8" bottom="#0B3566" light="#E3F8FF"><S><Forecourt /><g transform="translate(-330 1310) scale(0.8)"><Car /></g><Flame x={130} y={1010} s={1.1} f={f} /><g transform="translate(860 1240)"><rect x={-190} y={-560} width={420} height={600} fill="#FFF0C9" {...stroke} strokeWidth={12} /><rect x={-190} y={-600} width={420} height={90} rx={12} fill={RED} {...stroke} strokeWidth={12} /><text x={20} y={-532} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff">STORE</text></g>
      <Person f={f + 30} x={900} y={1130} s={0.98} flip mood="shock" shirt={RED} hair="#2B2140" skin="#8D5A3B" hands={[[150, -250], [-60, -10]]} feet={[[40, 172], [-40, 172]]} bend={[1, 1]} />
      <Person f={f} x={x - 130} y={1150} s={1.05} lean={f < he ? 14 : 0} mood="shock" hands={f < he ? [[90, -90 + run * 50], [-90, -60 - run * 50]] : [[160, -250], [-160, -240]]} feet={f < he ? [[90 * run, 160 - 30 * Math.abs(run)], [-90 * run, 160]] : [[46, 168], [-46, 168]]} bend={f < he ? [-1, 1] : [1, -1]} shirt="#5AA9E6" /></S><Head y={140} size={f < he - 5 ? 140 : 140} at={f < he - 5 ? ba - 5 : he - 5}>{f < he - 5 ? 'back away' : <Yel>get help</Yel>}</Head></Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const st = cue('end', 'Still'), ju = cue('end', 'Just'), po = cue('end', 'pocket'), yo = cue('end', "You're"), si = cue('end', 'sitting');
  if (f < ju - 4) return (
    <Stage top="#2E7BD6" bottom="#123A7A" light="#DFF1FF"><S><g transform={`translate(540 850) rotate(${-3 + Math.sin(f / 10) * 2})`}><NoPhone s={1.2 * sp(f, 0)} /></g><Check x={840} y={1210} s={1.5 * sp(f, st, 9)} /></S><Head y={140} size={122} at={f < st - 4 ? 0 : st - 4}>{f < st - 4 ? 'the stickers?' : <>still <Yel>follow</Yel> them</>}</Head></Stage>
  );
  const hot = f > yo - 2; const bounce = hot ? Math.abs(Math.sin(f / 2.5)) * 10 : 0;
  return (
    <Stage top={hot ? '#3A0D2E' : '#3B2A86'} bottom={hot ? '#8C1E2E' : '#150C3E'} light={hot ? '#FFB35C' : '#D9C8FF'} rays={hot}><S><Seat x={520} y={1230} s={1.35} hot={hot ? 1 : 0} f={f} />
      <Person f={f} x={530} y={1070 - bounce} s={1.45} lean={-10} mood={f > si ? 'shock' : 'calm'} blow={f > si ? 0.5 : 0} hands={f > si ? [[195, -190], [160, -250]] : [[110, -40], [90, -30]]} feet={[[185, 120], [160, 130]]} knee={[-1, -1]} bend={f > si ? [1, 1] : [-1, -1]} shirt="#5AA9E6" />
      {!hot && <g transform={`translate(660 1080) rotate(70) scale(${sp(f, ju + 2)})`}><PhoneBody w={80} h={150} id="pk" screen="#7FB2FF" /></g>}{!hot && f > po - 12 && <Check bad={false} x={800} y={930} s={0.9 * sp(f, po - 10, 9)} />}</S>
      <Head y={140} size={hot ? 138 : 112} at={hot ? yo - 2 : ju - 4}>{hot ? <>you’re <Yel>on it</Yel></> : <>not the <Yel>phone</Yel></>}</Head></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#5B2A86'}, sticker: {C: Sticker, hue: '#123A7A'}, proof: {C: Proof, hue: '#06383B'}, real: {C: Real, hue: '#A6452B'}, seat: {C: Chill, hue: '#5C7FC4'},
  zap: {C: Zap, hue: '#0B1033'}, fix: {C: Fix, hue: '#07493A'}, fire: {C: Fire, hue: '#3A0D2E'}, end: {C: End, hue: '#8C1E2E'},
};
