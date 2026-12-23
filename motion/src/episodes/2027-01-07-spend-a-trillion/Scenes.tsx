import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Bill, Heap, CashTruck, MiniTruck, Earth, Sun, Piggy} from '../../money';
import {Person} from '../../people';
import {HuhFace, Road} from '../../roadtrip';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Spending a million a day since the year 1. Maths and sources: research.md. The truck grid is really 500 trucks.
export const title = 'how big is a trillion?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const num = (n: number) => Math.round(n).toLocaleString('en-US');

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const si = cue('hook', 'Since'), an = cue('hook', 'And'), tr = cue('hook', 'trillion');
  const yr = Math.round(lin(f, si + 6, an + 14, 1, 2027)); const p = lin(f, si + 6, an + 14, 0, 0.74);
  return (
    <Stage top="#12A36B" bottom="#06382F" light="#E2FFD9" floor={1290} rays>
      {f < si - 3 ? <><Head y={140} size={178} at={-30}>$1,000,000</Head><Head y={320} size={130} color={YEL} at={-30}>EVERY DAY</Head></> : <><Head y={140} size={112} at={si - 3}>since the year</Head><Head y={250} size={230} color={YEL} at={si}>{yr}</Head></>}
      <S>
        {Array.from({length: 26}, (_, i) => { const t = ((f + 30) / 34 + i / 26) % 1; return <Bill key={i} x={380 + t * (560 + random('b' + i) * 260)} y={880 - Math.sin(t * 2.7) * (180 + random('c' + i) * 330) + t * t * 330} rot={t * 560 + i * 40} s={0.62 + 0.3 * t} />; })}
        <g transform={`translate(330 960) rotate(${-24 + Math.sin(f * 1.4) * 2.5})`}><rect x={-150} y={-74} width={290} height={148} rx={40} fill="#8E6BD8" {...st} strokeWidth={13} /><rect x={104} y={-92} width={62} height={184} rx={20} fill={YEL} {...st} strokeWidth={13} /><text x={-16} y={27} textAnchor="middle" fontFamily="B8" fontSize={84} fill="#fff">$$$</text></g>
        <circle cx={300} cy={1080} r={76} fill="#3B3B58" {...st} strokeWidth={13} /><circle cx={300} cy={1080} r={24} fill={YEL} {...st} />
        {f > si && <g transform={`translate(0 ${(1 - sp(f, si, 12)) * 300})`}><rect x={90} y={1215} width={900} height={120} rx={60} fill="#0B2A22" {...st} strokeWidth={13} /><rect x={102} y={1227} width={Math.max(96, 876 * p)} height={96} rx={48} fill={f > an + 14 ? ORG : '#7CC77F'} /><text x={540} y={1296} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">{Math.round(p * 100)}% of a trillion</text></g>}
      </S>
      <Huh mood={f > tr - 4 ? 'shocked' : 'laughing'} x={150} y={700} h={330} at={-30} />
      {f >= tr - 3 && <Stamp text="STILL NOT DONE" x={570} y={600} at={tr - 3} size={100} />}
    </Stage>
  );
};

const Cart: React.FC<{x: number; y: number; f: number; hat: number}> = ({x, y, f, hat}) => (
  <g transform={`translate(${x} ${y + Math.sin(f / 2) * 5})`}><g transform={`rotate(${Math.sin(f / 3) * 3})`}><HuhFace x={-255} y={-330} r={92} mood="laughing" /></g>
    {hat === 0 && <g transform="translate(-255 -400)"><path d="M -96 40 Q -100 -60 0 -66 Q 100 -60 96 40 Z" fill="#D9A441" {...st} /><path d="M -20 -66 Q -90 -170 40 -160 Q 130 -140 120 -40 Q 90 -90 20 -66 Z" fill={RED} {...st} /></g>}{hat === 1 && <g transform="translate(-255 -400)"><path d="M -98 60 V -20 Q -90 -80 0 -84 Q 90 -80 98 -20 V 60 H 60 V 10 H -60 V 60 Z" fill="#B9C2D8" {...st} /><path d="M 0 -84 V 6" {...st} /><path d="M 0 -84 q 50 -70 90 -40 q -30 30 -80 44" fill={PINK} {...st} /></g>}{hat === 2 && <circle cx={-255} cy={-340} r={142} fill="#CFF1FF" fillOpacity={0.35} stroke="#fff" strokeWidth={16} />}
    <Heap x={110} y={-250} w={400} h={230} n={34} id={'ct' + hat} s={0.6} /><path d="M -190 -300 H -110 L -60 -90 H 300 L 350 -270 H -96" fill="#ffffff55" {...st} strokeWidth={16} /><path d="M 0 -262 V -100 M 90 -262 V -100 M 180 -262 V -100 M 268 -262 V -100 M -84 -190 H 326" {...st} strokeWidth={8} />{[-20, 260].map((q) => <g key={q} transform={`translate(${q} -40) rotate(${f * 24})`}><circle r={38} fill={INK} /><path d="M -20 0 H 20" stroke="#fff" strokeWidth={9} /></g>)}</g>
);
const Shop: React.FC = () => {
  const f = useCurrentFrame(); const g = cue('shop', 'gladiators'), k = cue('shop', 'knights'), m = cue('shop', 'Moon'), an = cue('shop', 'And'), tw = cue('shop', 'two');
  if (f >= an - 4) return (
    <Stage top="#0E8F62" bottom="#04332A" light="#E2FFD9" floor={1290} rays>
      <S><Heap x={540} y={1300} w={980} h={620 * sp(f, an - 4, 13)} n={120} id="left" s={0.85} /></S>
      <Head y={140} size={110} at={an - 4}>still left:</Head><Head y={260} size={142} color={YEL} at={tw - 3}>${num(lin(f, tw - 3, tw + 20, 0, 260))} BILLION</Head>
      <Huh mood="shocked" x={540} y={470} h={380} at={an - 2} />
    </Stage>);
  const n = f >= m - 5 ? 2 : f >= k - 5 ? 1 : 0; const at = [0, k - 5, m - 5][n]; const mv = (f - at) * 9;
  return (
    <Stage top={['#F0A03C', '#5B8DEF', '#1A1446'][n]} bottom={['#8A3A1A', '#1C3A7A', '#05040F'][n]} light="#FFF3C8" rays={n < 2}>
      {n === 2 && <Stars n={60} />}
      <S><g transform={`translate(${-mv * 0.5} 0)`}>
        {n === 0 && <g transform="translate(700 1120)"><path d="M -420 0 V -330 Q 0 -400 420 -330 V 0 Z" fill="#E6C38A" {...st} strokeWidth={13} />{Array.from({length: 14}, (_, i) => <path key={i} d={`M ${-370 + (i % 7) * 116} ${i < 7 ? -20 : -180} v -70 a 32 34 0 0 1 64 0 v 70 Z`} fill="#7A4A22" {...st} />)}</g>}
        {n === 1 && <g transform="translate(720 1120)" fill="#C9D2E6" {...st} strokeWidth={12}><rect x={-300} y={-260} width={600} height={260} />{[-380, 250].map((x) => <g key={x}><rect x={x} y={-430} width={140} height={430} /><path d={`M ${x - 16} -430 v -60 h 40 v 30 h 38 v -30 h 48 v 30 h 38 v -30 h 40 v 60 Z`} /><path d={`M ${x + 70} -490 v -120 l 90 34 l -90 34`} fill={RED} /></g>)}<path d="M -70 0 v -110 a 70 74 0 0 1 140 0 v 110 Z" fill="#6B4226" /></g>}
        {n === 2 && <g><g transform="translate(860 640)"><Earth x={0} y={0} r={130} turn={f * 2} id="sh" /></g><g transform="translate(620 1120)" {...st} strokeWidth={10}><path d="M -120 0 L -60 -90 M 120 0 L 60 -90" /><path d="M -90 -90 H 90 V -200 H -90 Z" fill={YEL} /><path d="M -76 -200 L -50 -310 H 50 L 76 -200 Z" fill="#D5DBE8" /></g></g>}
      </g>
        <rect x={-20} y={1115} width={1120} height={900} fill={['#C98A45', '#5BA24A', '#9A9AB5'][n]} {...st} strokeWidth={12} />{Array.from({length: 7}, (_, i) => <ellipse key={i} cx={((i * 220 - mv) % 1540 + 1540) % 1540 - 200} cy={1200 + (i % 3) * 70} rx={60} ry={17} fill="#00000030" />)}
        <Cart x={560} y={1400} f={f} hat={n} /></S>
      <Head y={145} size={132} at={at}>{['ANCIENT ROME', 'THE KNIGHTS', 'THE MOON'][n]}</Head><Pill text="-$1,000,000 / day" x={540} y={360} at={at} bg={RED} size={60} />
    </Stage>
  );
};

const Pool: React.FC<{x: number; y: number; k: number; fill: number; id: string; s: number}> = ({x, y, k, fill, id, s}) => (
  <g transform={`translate(${x} ${y}) scale(${k * s})`}><path d="M -330 60 L -190 -110 H 410 L 270 60 Z" transform="translate(-40 24)" fill="#00000045" /><path d="M -370 80 L -210 -120 H 370 L 210 80 V 130 H -370 Z" fill="#E9EEF8" {...st} strokeWidth={13} /><path d="M -370 80 H 210" {...st} />
    <clipPath id={'po' + id}><path d="M -318 56 L -188 -98 H 318 L 188 56 Z" /></clipPath><path d="M -318 56 L -188 -98 H 318 L 188 56 Z" fill="#35B5F2" {...st} />
    <g clipPath={`url(#po${id})`}>{[-60, -22, 18].map((q) => <path key={q} d={`M -330 ${q} H 330`} stroke="#fff" strokeWidth={6} strokeDasharray="26 18" />)}{Array.from({length: Math.round(76 * fill)}, (_, i) => { const r = Math.floor(i / 19); const c = i % 19; return {i, X: -290 + c * 32 * (fill < 1 ? 1 : 1) + (random(id + i) - 0.5) * 24, Y: 50 - r * 40 + (random(id + 'y' + i) - 0.5) * 18}; }).filter((b) => fill === 1 || b.X < 0).sort((a, b) => a.Y - b.Y).map((b) => <Bill key={b.i} x={b.X + (b.Y < -20 ? 50 : 0)} y={b.Y} s={0.5} sq={0.8} rot={(random(id + 'r' + b.i) - 0.5) * 70} />)}</g></g>
);
const Pools: React.FC = () => {
  const f = useCurrentFrame(); const inn = cue('pools', 'In'), fi = cue('pools', 'fills'), fo = cue('pools', 'four'), ha = cue('pools', 'half');
  if (f < inn - 4) return (
    <Stage top="#4A2AB0" bottom="#140A3C" light="#FFE9A8" rays>
      <Head y={150} size={150}>1 TRILLION</Head>
      {[0, 1, 2, 3].map((i) => <div key={i} style={{position: 'absolute', width: '100%', textAlign: 'center', top: 480 + i * 170, fontFamily: 'B8', fontSize: 190, lineHeight: 1, transform: `scale(${sp(f, 8 + i * 6, 10)})`, color: [YEL, SKY, '#FFB0CB', '#9FF0E4'][i], textShadow: `0 9px 0 ${INK}, 5px 5px 0 ${INK}, -5px 5px 0 ${INK}, 5px -5px 0 ${INK}, -5px -5px 0 ${INK}`}}>{i ? ',000' : '$1,000'}</div>)}
      <Huh mood="thinking" x={900} y={1090} h={300} at={6} />
    </Stage>);
  const P: number[][] = [[300, 640], [775, 640], [300, 890], [775, 890]];
  return (
    <Stage top="#27B9D6" bottom="#0B4A6B" light="#FFFFFF" rays>
      <Head y={135} size={112} at={inn - 4}>in $100 bills</Head><Head y={260} size={170} color={YEL} at={fo - 4}>4½ POOLS</Head>
      <S>{f < fi - 2 ? <Bill x={540} y={860} s={3.6 * sp(f, inn - 4, 10)} rot={Math.sin(f / 7) * 5} face /> : <>{P.map(([x, y], i) => <Pool key={i} x={x + 20} y={y} k={sp(f, fi - 3 + i * 5, 11)} fill={1} id={'a' + i} s={0.7} />)}{f > ha - 6 && <Pool x={560} y={1160} k={sp(f, ha - 5, 11)} fill={0.99} id="h" s={0.7} />}</>}</S>
      {f > ha && <><Huh mood="laughing" x={860} y={1040} h={290} at={ha} /><Pill text="Olympic size" x={540} y={1380} at={ha + 4} bg={PINK} size={58} /></>}
    </Stage>
  );
};

const Trucks: React.FC = () => {
  const f = useCurrentFrame(); const fi = cue('trucks', 'five'), ju = cue('trucks', 'Just'); const N = Math.floor(lin(f, fi - 4, ju - 4, 0, 500));
  if (f < fi - 5) return (
    <Stage top="#FF9A4D" bottom="#8A2F1A" light="#FFF3C8" rays><Head y={150} size={190}>MOVE IT?</Head>
      <S><path d="M -20 1080 L 200 800 L 420 1040 L 640 760 L 1100 1100 Z" fill="#C7582B" {...st} /><Road y={1090} h={230} move={f * 26} /><CashTruck x={lerp(f, 0, 14, -200, 530)} y={1200} s={1.45} roll={f * 24} /></S></Stage>);
  return (
    <Stage top="#3B62D9" bottom="#101F57" light="#DDE6FF">
      <Head y={125} size={210} color={YEL} at={fi - 5}>{N}</Head><Head y={325} size={104} at={fi - 2}>BIG TRUCKS</Head>
      <S><rect x={40} y={455} width={1000} height={895} rx={34} fill="#2A2F55" {...st} strokeWidth={12} />{Array.from({length: N}, (_, i) => <MiniTruck key={i} x={81 + (i % 20) * 48.3 + Math.sin(f / 3 + i) * 1.6} y={488 + Math.floor(i / 20) * 34.6} c={[PINK, YEL, SKY, ORG, TEAL][(i * 7 + Math.floor(i / 20)) % 5]} />)}</S>
      {f > ju - 4 && <Stamp text="just for the cash" x={540} y={900} at={ju - 4} size={104} />}
    </Stage>
  );
};

const SunScene: React.FC = () => {
  const f = useCurrentFrame(); const la = cue('sun', 'lay'), th = cue('sun', 'They'), su = cue('sun', 'sun'), wi = cue('sun', 'With');
  if (f < th - 7) { const n = Math.floor(lin(f, la - 6, th - 9, 1, 13)); return (
    <Stage top="#13A89A" bottom="#07404A" light="#CFFFF5" rays>
      <Head y={145} size={150}>$1 BILLS</Head><Head y={300} size={118} color={YEL} at={la - 3}>end to end</Head>
      <S>{f < la - 6 ? <Bill x={540} y={850} n="1" s={3.7 * sp(f, 2, 10)} rot={-6 + Math.sin(f / 6) * 4} face /> : Array.from({length: n}, (_, i) => { const r = Math.floor(i / 3), c = r % 2 ? 2 - (i % 3) : i % 3; return <Bill key={i} n="1" x={200 + c * 340} y={560 + r * 172} s={1.68 * sp(f, la - 6 + i * 3, 13)} face={i % 4 === 0} />; })}</S>
      {f > la && <Huh mood="explaining" x={880} y={1100} h={290} at={la} />}
    </Stage>); }
  const p = lin(f, th - 7, su, 0, 0.94) + lin(f, wi - 4, wi + 14, 0, 0.06); const A = [190, 1240], B = [880, 470]; const X = (q: number) => A[0] + (B[0] - A[0]) * q, Y = (q: number) => A[1] + (B[1] - A[1]) * q;
  const n = 44, ang = Math.atan2(B[1] - A[1], B[0] - A[0]) * 57.3;
  return (
    <Stage top="#171047" bottom="#050212" light="#FFB45A">
      <Stars n={90} />
      <S><Sun x={830} y={526} r={150} f={f} face />{Array.from({length: n}, (_, i) => { const q = i / (n - 1); return q <= p && <g key={i} transform={`translate(${X(q)} ${Y(q)}) rotate(${ang})`}><rect x={-13} y={-13} width={25} height={26} rx={3} fill={q > 0.94 ? YEL : i % 2 ? '#7CC77F' : '#9BE09E'} stroke={INK} strokeWidth={5} /></g>; })}
        <Earth x={190} y={1240} r={110} turn={f * 3} id="sn" /><Bill x={X(p)} y={Y(p) - 6} n="1" s={0.6} rot={ang + Math.sin(f) * 5} face /></S>
      <Head y={140} size={120} at={th - 7}>{num(97 * Math.min(1, p))} million miles</Head>
      {f > su - 2 && f < wi - 4 && <Pill text="hello, Sun" x={420} y={600} at={su - 2} bg={ORG} size={64} />}{f >= wi - 4 && <Stamp text="+4,000,000 miles" x={450} y={760} at={wi + 4} size={92} color="#1E8F5E" />}
    </Stage>
  );
};

const Give: React.FC = () => {
  const f = useCurrentFrame(); const ev = cue('give', 'Everyone'), hu = cue('give', 'hundred');
  if (f < ev - 4) return (
    <Stage top="#2B6FE0" bottom="#0B1F57" light="#DDF0FF" rays><Head y={150} size={145}>GIVE IT AWAY</Head>
      <S><Earth x={540} y={930} r={330} turn={f * 9} id="gv" />{Array.from({length: 26}, (_, i) => { const t = ((f / 26 + i / 26) % 1); return <Bill key={i} x={540 + (random('gx' + i) - 0.5) * 900} y={420 + t * 760} s={0.6} rot={Math.sin(f / 4 + i) * 40} sq={0.6 + 0.4 * Math.abs(Math.cos(f / 5 + i))} />; })}</S></Stage>);
  return (
    <Stage top="#FF7A9C" bottom="#6B163A" light="#FFE3EC" rays>
      <Head y={140} size={112} at={ev - 4}>everyone on Earth</Head><Head y={260} size={240} color={YEL} at={hu - 5}>~$120</Head>
      <S>{Array.from({length: 24}, (_, i) => { const r = Math.floor(i / 6), q = i % 6; const got = f > hu - 6 + i * 0.6; const X = 135 + q * 162 + (r % 2 ? 26 : -26), Y = 790 + r * 185; return <g key={i}><Person x={X} y={Y} s={1} i={i + 11} arms={got ? 1 : 0} walk={Math.sin(f / 4 + i) * 0.4} />{got && <Bill x={X} y={Y - 256 - Math.abs(Math.sin(f / 5 + i)) * 14} s={0.6 * sp(f, hu - 6 + i * 0.6, 10)} rot={Math.sin(f / 6 + i) * 9} n="60" />}</g>; })}</S>
    </Stage>
  );
};

const Debt: React.FC = () => {
  const f = useCurrentFrame(); const ow = cue('debt', 'owing'), fo = cue('debt', 'forty'), he = cue('debt', 'Hello'); const n = Math.floor(lin(f, ow - 2, fo + 10, 0, 40)); const hop = f > he ? Math.abs(Math.sin((f - he) / 4)) * 26 * Math.max(0, 1 - (f - he) / 40) : 0;
  return (
    <Stage top="#7FB6F5" bottom="#2A4F94" light="#FFFFFF" rays>
      <Head y={135} size={118}>now OWE this</Head><Head y={255} size={210} color={RED} at={ow}>× {n}+</Head>
      <S><path d="M -20 1180 Q 540 1110 1100 1180 V 1960 H -20 Z" fill="#5BA24A" {...st} strokeWidth={12} />
        <g transform={`translate(540 ${1210 - hop})`} fill="#F7F4EA" {...st} strokeWidth={11}><rect x={-400} y={-170} width={800} height={170} /><rect x={-190} y={-250} width={380} height={250} /><path d="M -214 -250 L 0 -330 L 214 -250 Z" /><rect x={-120} y={-420} width={240} height={90} /><path d="M -132 -420 Q -130 -590 0 -596 Q 130 -590 132 -420 Z" /><rect x={-26} y={-650} width={52} height={56} /><path d="M 0 -650 V -700 M 0 -700 l 60 20 l -60 20" fill={RED} />
          {Array.from({length: 12}, (_, i) => i > 3 && i < 8 ? null : <rect key={i} x={-376 + i * 64} y={-140} width={34} height={112} fill="#C9D2E6" />)}{[-76, 76].map((x) => <g key={x}><ellipse cx={x} cy={-170} rx={34} ry={42} fill="#fff" /><circle cx={x} cy={-160} r={14} fill={INK} /></g>)}<path d={f > he ? 'M -46 -66 Q 0 -110 46 -66' : 'M -40 -76 H 40'} fill="none" strokeWidth={14} />{f > he && <path d={`M 150 -240 q 30 ${20 + (f % 14)} 6 44 q -34 -6 -6 -44 Z`} fill={SKY} strokeWidth={7} />}</g>
        {Array.from({length: n}, (_, i) => { const r = Math.floor(i / 10), c = i % 10; return <g key={i} transform={`translate(${82 + c * 102} ${1290 + r * 0 - (r === 0 ? 0 : 0)}) translate(0 ${r * 40 - 60})`}><rect x={-44} y={-30} width={88} height={44} rx={8} fill="#FFF6DE" {...st} strokeWidth={6} /><text y={5} textAnchor="middle" fontFamily="B8" fontSize={34} fill={RED}>IOU</text></g>; })}</S>
      {f > he - 3 && <Pill text="hi, Washington" x={540} y={530} at={he - 3} bg={PINK} size={70} />}
    </Stage>
  );
};

const Bank: React.FC = () => {
  const f = useCurrentFrame(); const pu = cue('bank', 'Put'), fo = cue('bank', 'four'), ma = cue('bank', 'makes'), tw = cue('bank', 'twelve');
  if (f < pu - 4) return <Stage top="#C2274B" bottom="#4A0B22" light="#FFD0D8" rays><Stamp text="THE WEIRD PART" x={540} y={700} at={4} size={126} /><Huh mood="explaining" x={540} y={930} h={440} at={2} /></Stage>;
  return (
    <Stage top="#5A2A9C" bottom="#1C0940" light="#FFE9A8" floor={1290} rays>
      {f < ma - 3 ? <><Head y={140} size={130} at={pu - 4}>in the bank</Head><Head y={280} size={190} color={YEL} at={fo - 3}>at 4%</Head></> : <><Head y={140} size={230} color={YEL} at={ma - 3}>$1,268</Head><Head y={360} size={104} at={tw - 4}>every second</Head></>}
      <S><ellipse cx={540} cy={1305} rx={330} ry={46} fill="#00000055" />{f < ma && Array.from({length: 5}, (_, i) => { const t = (f - pu - i * 7) / 16; return t > 0 && t < 1 ? <Bill key={i} x={520 + (1 - t) * 260} y={420 + t * 290} s={1.1 - 0.5 * t} rot={90 - 70 * (1 - t)} /> : null; })}
        <Piggy x={540} y={1310} s={1.4 + 0.05 * Math.max(0, lin(f, ma, 199, 0, 4))} f={f > ma ? f * 2.4 : f} />
        {f > ma - 2 && Array.from({length: 22}, (_, i) => { const t = (((f - ma) / 24 + i / 22) % 1); const a = -Math.PI / 2 + (random('pa' + i) - 0.5) * 2; return f - ma > i ? <g key={i} transform={`translate(${520 + Math.cos(a) * 620 * t} ${760 + Math.sin(a) * 380 * t + 560 * t * t}) rotate(${t * 400})`}><circle r={34} fill={YEL} {...st} /><text y={15} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#A9750B">$</text></g> : null; })}</S>
      {f > tw && <Pill text={`+$${num((f - ma + 3) / 30 * 1268)}`} x={540} y={1385} at={tw} bg="#1E8F5E" size={76} />}
    </Stage>
  );
};

const Asleep: React.FC = () => {
  const f = useCurrentFrame(); const fo = cue('asleep', 'four'), wh = cue('asleep', 'While'), as = cue('asleep', 'asleep'); const b = Math.sin(f / 9);
  return (
    <Stage top="#1B2266" bottom="#070A2A" light="#8FA8FF">
      <Stars n={50} /><Head y={135} size={165} color={YEL} at={fo - 4}>$4,560,000</Head><Head y={325} size={110} at={fo + 6}>every hour</Head>
      <S><circle cx={900} cy={560} r={74} fill="#FFF3C0" {...st} /><circle cx={930} cy={536} r={62} fill="#1D2570" />
        <Heap x={540} y={1290} w={1080} h={lin(f, fo, 110, 120, 430)} n={110} id="sl" s={0.72} />
        <g transform="translate(540 1330)"><rect x={-430} y={-330} width={56} height={330} rx={20} fill="#8A5530" {...st} strokeWidth={12} /><rect x={380} y={-210} width={50} height={210} rx={18} fill="#8A5530" {...st} strokeWidth={12} /><rect x={-400} y={-150} width={800} height={110} rx={26} fill="#fff" {...st} strokeWidth={12} /><rect x={-370} y={-226} width={260} height={96} rx={44} fill="#E3EAFF" {...st} strokeWidth={11} />
          <g transform={`translate(-236 -236) rotate(-10) scale(1 ${1 + b * 0.02})`}><HuhFace x={0} y={0} r={96} mood="laughing" /><path d="M -92 -40 Q -20 -170 130 -120 Q 70 -90 86 -36 Q 0 -74 -92 -40 Z" fill={SKY} {...st} strokeWidth={10} /><circle cx={136} cy={-116} r={22} fill="#fff" {...st} /></g>
          <path d={`M -140 -60 Q -150 ${-214 - b * 12} 20 ${-226 - b * 16} Q 250 ${-236 - b * 14} 400 -150 V -50 H -140 Z`} fill={PINK} {...st} strokeWidth={12} />{[0, 1, 2, 3].map((i) => <circle key={i} cx={-40 + i * 112} cy={-130 - b * 6 + (i % 2) * 26} r={20} fill={YEL} {...st} strokeWidth={6} />)}</g>
        {[0, 1, 2].map((i) => { const t = ((f / 40 + i / 3) % 1); return <text key={i} x={380 + t * 200} y={1010 - t * 330} fontFamily="B8" fontSize={60 + t * 80} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke" opacity={1 - t * 0.7}>Z</text>; })}</S>
      {f > wh && <Pill text="shift: sleeping" x={700} y={1000} at={as - 3} bg={TEAL} size={60} />}
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const sd = cue('end', 'spend'), to = cue('end', 'Tomorrow'), hu = cue('end', 'hundred');
  if (f < to - 5) return (
    <Stage top="#FF8A3D" bottom="#7A2412" light="#FFF3C8" floor={1290} rays>
      <Head y={140} size={130}>today</Head><Head y={270} size={158} color={RED} at={sd - 3}>-$1,000,000</Head>
      <S>{Array.from({length: 22}, (_, i) => { const t = ((f / 24 + i / 22) % 1), a = -0.3 - random('ea' + i) * 2.5; return f > sd - 6 && <Bill key={i} x={540 + Math.cos(a) * 720 * t} y={900 + Math.sin(a) * 620 * t + 420 * t * t} rot={t * 420 + i * 30} s={0.75} />; })}</S>
      <Huh mood="laughing" x={540} y={690} h={620} at={0} />
    </Stage>);
  const r = lerp(f, to - 5, hu, 0, 1);
  return (
    <Stage top="#FFC65C" bottom="#E0577F" light="#FFFFFF" rays>
      <S><Sun x={540} y={900 - r * 240} r={190} f={f} /><rect x={-20} y={1010} width={1120} height={950} fill="#3E9E63" {...st} strokeWidth={12} /><Heap x={540} y={1350} w={1060} h={480 * lerp(f, to, hu + 14, 0.1, 1)} n={130} id="en" s={0.8} /></S>
      <Head y={140} size={130} at={to - 5}>tomorrow</Head><Head y={270} size={142} color="#7CFF9E" at={hu - 4}>+$109 MILLION</Head>
      <Huh mood="shocked" x={540} y={560} h={400} at={to} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: TEAL, C: Hook}, shop: {hue: ORG, C: Shop}, pools: {hue: SKY, C: Pools}, trucks: {hue: SKY, C: Trucks}, sun: {hue: ORG, C: SunScene}, give: {hue: PINK, C: Give},
  debt: {hue: SKY, C: Debt}, bank: {hue: PINK, C: Bank}, asleep: {hue: SKY, C: Asleep}, end: {hue: ORG, C: End},
};
