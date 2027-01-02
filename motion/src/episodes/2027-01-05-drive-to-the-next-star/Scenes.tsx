import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, Tag, sp, lerp, lin} from '../../stage';
import {HeadDot} from '../../people';
import {FamilyCar, HuhFace, Road, Bubble, RoadSign, Planet} from '../../roadtrip';
import {makeCue} from '../../sync';
import timing from './timing.json';

// A family drives to Proxima Centauri at 65 mph. Maths and sources: research.md. Planet sizes and gaps are not to scale, times are.
export const title = 'driving to the next star';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const num = (n: number) => Math.round(n).toLocaleString('en-US');
const RED_STAR = '#FF5A3C';
const Glow: React.FC<{x: number; y: number; r: number; c: string; f: number}> = ({x, y, r, c, f}) => <g transform={`translate(${x} ${y})`}><circle r={r * (1.9 + 0.08 * Math.sin(f / 5))} fill={c} opacity={0.16} /><circle r={r * (1.45 + 0.05 * Math.sin(f / 4))} fill={c} opacity={0.28} />{Array.from({length: 12}, (_, i) => <path key={i} d={`M ${r * 1.2} 0 L ${r * (1.5 + 0.12 * Math.sin(f / 4 + i))} 0`} transform={`rotate(${i * 30 + f * 0.6})`} stroke={c} strokeWidth={r * 0.12} strokeLinecap="round" />)}<circle r={r} fill={c} stroke={INK} strokeWidth={10} /><circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.32} fill="#fff" opacity={0.35} /></g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const ff = cue('hook', 'forty-four'), y = cue('hook', 'years'); const m = f * 16; const big = f >= ff - 4;
  return (
    <Stage top="#1B1466" bottom="#0A0628" light="#8E7BFF">
      <Stars n={80} />
      <S>
        <Glow x={890} y={700} r={82} c={RED_STAR} f={f} />
        <path d="M 1100 760 Q 700 800 620 960 T 520 1090" fill="none" stroke={INK} strokeWidth={4} opacity={0} />
        <Road y={1300} h={150} move={m} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${(1200 - ((m * 1.7 + i * 260) % 1700))} ${960 + (i % 4) * 85} h 130`} stroke="#fff" strokeWidth={8} opacity={0.4} strokeLinecap="round" />)}
        <FamilyCar id="h" x={lerp(f, -20, 26, 100, 480)} y={1330} s={1.35} roll={m} mood={big ? 'shocked' : 'curious'} />
      </S>
      {!big ? <><Head y={150} size={130} at={-30}>drive to the</Head><Head y={285} size={160} color={YEL} at={-30}>NEXT STAR</Head></> : <><Head y={145} size={176} color={YEL} at={ff - 4}><span style={{fontVariantNumeric: 'tabular-nums'}}>{num(lin(f, ff - 4, y, 0, 44)) + ',000,000'}</span></Head><Head y={335} size={150} at={y - 4}>YEARS</Head></>}
      <Tag x={890} y={850} at={-30} size={50} color="#fff">next star</Tag>
    </Stage>
  );
};

const Rules: React.FC = () => {
  const f = useCurrentFrame(); const da = cue('rules', 'day'), n1 = cue('rules', 'traffic'), n2 = cue('rules', 'sleep'), n3 = cue('rules', 'bathroom'); const no = cue('rules', 'No');
  if (f < no - 4) { const day = f < da - 2 ? 1 : 0.5 + 0.5 * Math.cos((f - da) / 5); const a = -210 + 240 * lerp(f, 2, 24, 0, 65 / 100);
    return (
      <Stage top={day > 0.5 ? '#4FB4F0' : '#14124A'} bottom={day > 0.5 ? '#BFE9FF' : '#2B2A78'} light="#fff">
        {day <= 0.5 && <Stars n={50} />}
        <S>{day > 0.5 ? <circle cx={880} cy={480} r={80} fill={YEL} {...st} /> : <path d="M 880 400 A 80 80 0 1 0 950 510 A 66 66 0 0 1 880 400 Z" fill={CREAM} {...st} />}
          <circle cx={540} cy={830} r={350} fill={INK} /><circle cx={540} cy={830} r={322} fill="#FFFDF4" />
          {Array.from({length: 11}, (_, i) => { const q = (-210 + i * 24) * Math.PI / 180; return <g key={i}><path d={`M ${540 + Math.cos(q) * 300} ${830 + Math.sin(q) * 300} L ${540 + Math.cos(q) * 262} ${830 + Math.sin(q) * 262}`} stroke={i > 6 ? RED : INK} strokeWidth={13} /><text x={540 + Math.cos(q) * 216} y={830 + Math.sin(q) * 216 + 17} textAnchor="middle" fontFamily="B8" fontSize={48} fill={INK}>{i * 10}</text></g>; })}
          <g transform={`rotate(${a + Math.sin(f * 1.3) * 1.2} 540 830)`}><path d="M 500 830 H 800" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 500 830 H 796" stroke={PINK} strokeWidth={17} strokeLinecap="round" /></g><circle cx={540} cy={830} r={38} fill={INK} />
          <Road y={1330} h={130} move={f * 18} /><FamilyCar id="r" x={540} y={1370} s={0.62} roll={f * 18} mood="laughing" /></S>
        <Head y={150} size={190} color={YEL}>65 mph</Head><Tag x={540} y={1010} at={da - 4} size={66} color="#fff">nonstop</Tag>
      </Stage>); }
  const items: [number, string, React.ReactNode][] = [
    [n1, 'traffic', <g key="t"><rect x={-60} y={-125} width={120} height={250} rx={34} fill="#3B3B58" {...st} />{[RED, YEL, '#5BC16A'].map((c, i) => <circle key={c} cy={-76 + i * 76} r={30} fill={c} {...st} strokeWidth={6} />)}</g>],
    [n2, 'sleep', <g key="s"><rect x={-150} y={-10} width={300} height={90} rx={16} fill={SKY} {...st} /><rect x={-150} y={-60} width={26} height={170} rx={8} fill="#B5793C" {...st} /><rect x={-112} y={-52} width={86} height={50} rx={16} fill="#fff" {...st} /><text x={30} y={-34} fontFamily="B8" fontSize={82} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">zZ</text></g>],
    [n3, 'bathroom', <g key="b"><rect x={-86} y={-120} width={76} height={120} rx={14} fill="#fff" {...st} /><path d="M -70 0 H 100 Q 96 76 30 90 L 36 122 H -50 L -44 80 Q -70 50 -70 0 Z" fill="#fff" {...st} /><ellipse cx={24} cy={-2} rx={88} ry={20} fill="#D9F3FF" {...st} /></g>]];
  return (
    <Stage top="#8B2FC9" bottom="#2A0B55" light="#FFD1F5" rays>
      <Head y={145} size={150} color={YEL} at={no - 4}>THE RULES</Head>
      <S>{items.map(([at, name, art], i) => { const k = sp(f, at - 9, 11), x = lin(f, at + 5, at + 11, 0, 1); return <g key={name} transform={`translate(${(1 - k) * (i % 2 ? 1100 : -1100)} ${500 + i * 345})`}><rect x={110} y={-140} width={860} height={300} rx={44} fill={[PINK, TEAL, ORG][i]} {...st} strokeWidth={12} /><g transform="translate(330 8)">{art}</g><text x={530} y={34} fontFamily="B8" fontSize={name.length > 7 ? 84 : 112} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke">{name}</text>
        {x > 0 && <path d={`M 190 -100 L ${190 + 280 * x} ${-100 + 216 * x} ${x > 0.5 ? `M 470 -100 L ${470 - 560 * (x - 0.5)} ${-100 + 432 * (x - 0.5)}` : ''}`} stroke={INK} strokeWidth={46} strokeLinecap="round" />}{x > 0 && <path d={`M 190 -100 L ${190 + 280 * x} ${-100 + 216 * x} ${x > 0.5 ? `M 470 -100 L ${470 - 560 * (x - 0.5)} ${-100 + 432 * (x - 0.5)}` : ''}`} stroke={RED} strokeWidth={26} strokeLinecap="round" />}</g>; })}</S>
    </Stage>
  );
};

const Moon: React.FC = () => {
  const f = useCurrentFrame(); const fi = cue('moon', 'Five'), mo = cue('moon', 'months'), th = cue('moon', "That's"); const x = lerp(f, 0, mo, -200, 390);
  return (
    <Stage top="#23307A" bottom="#0A0E30" light="#BFD4FF">
      <Stars n={70} />
      <S><Planet id="mn" x={760} y={820} r={300} c="#E4E4EE" d="#B9BACB" />
        <Road y={1300} h={150} move={f < mo ? f * 14 : mo * 14} /><FamilyCar id="m" x={x} y={1330} s={1.05} roll={Math.min(f, mo) * 14} mood="laughing" />
        <Bubble x={60} y={650} w={400} h={190} tx={x - 130} ty={1030} k={sp(f, th - 2, 11)} lines={['are we', 'there yet?']} size={70} /></S>
      <Head y={145} size={150}>the Moon</Head><Head y={300} size={175} color={YEL} at={fi - 3}>5 MONTHS</Head>
    </Stage>
  );
};

const Sun: React.FC = () => {
  const f = useCurrentFrame(); const hu = cue('sun', 'hundred'), yr = cue('sun', 'years'), an = cue('sun', 'And'), pk = cue('sun', 'park'); const melt = lerp(f, yr, 140, 0, 1);
  return (
    <Stage top="#FF8A2B" bottom="#7A1408" light="#FFF3B0" rays>
      <S><Glow x={690} y={870} r={300 * sp(f, -4, 14)} c="#FFC93C" f={f} />
        <g transform="translate(690 870)"><path d="M -130 -50 l 90 -14 v 46 q -46 24 -90 -32 Z M 150 -50 l -90 -14 v 46 q 46 24 90 -32 Z" fill={INK} /><path d="M -50 -52 H 60" stroke={INK} strokeWidth={14} /><path d="M -70 90 Q 10 170 100 80" fill="none" {...st} strokeWidth={16} /></g>
        <Road y={1300} h={150} move={Math.min(f, hu) * 14} color="#5A2A2A" rail="#C96A4A" />
        <FamilyCar id="s" x={lerp(f, 0, hu + 6, -260, 330)} y={1332} s={1.02} roll={Math.min(f, hu) * 14} mood={f > yr ? 'shocked' : 'curious'} melt={melt} />
        {f > yr && Array.from({length: 5}, (_, i) => { const t = ((f - yr + i * 9) % 45) / 45; return <path key={i} d={`M ${180 + i * 75} ${960 - t * 150} q 24 -26 0 -52 t 0 -52`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.75 * (1 - t)} />; })}
        <g transform={`translate(0 ${(1 - sp(f, an + 4, 12)) * 900})`}><RoadSign x={870} y={1330} w={300} h={300} post={130} bg="#fff"><circle r={104} fill="#fff" stroke={RED} strokeWidth={26} /><text y={52} textAnchor="middle" fontFamily="B8" fontSize={150} fill={INK}>P</text>{f >= pk - 2 && <path d="M -72 -72 L 72 72" stroke={RED} strokeWidth={26} />}</RoadSign></g></S>
      <Head y={145} size={150}>the Sun</Head><Head y={300} size={175} color={YEL} at={hu - 3}>163 YEARS</Head>
    </Stage>
  );
};

const Neptune: React.FC = () => {
  const f = useCurrentFrame(); const fi = cue('neptune', 'five'), to = cue('neptune', 'To'), le = cue('neptune', 'leave'), bu = cue('neptune', 'built'), py = cue('neptune', 'Pyramid');
  if (f < to - 4) return (
    <Stage top="#123A9C" bottom="#060E3A" light="#7FC4FF">
      <Stars n={80} /><S><Planet id="np" x={650} y={860} r={330 * sp(f, -3, 14)} c="#4E8DFF" d="#2F66D8" kind="gas" /><Road y={1300} h={150} move={f * 14} /><FamilyCar id="n" x={lin(f, 0, to, 120, 420)} y={1330} s={0.9} roll={f * 14} mood="thinking" /></S>
      <Head y={145} size={150}>Neptune</Head><Head y={300} size={148} color={YEL} at={fi - 3}>5,000 YEARS</Head>
    </Stage>);
  // pyramid course by course, unfinished until "built"
  const rows = 9, W = 900; const p = lin(f, py - 4, bu + 8, 0, rows);
  return (
    <Stage top="#F7A64A" bottom="#FFE3A8" light="#FFFFFF">
      <S><circle cx={200} cy={620} r={90} fill="#FFF3B0" {...st} />
        <path d="M -20 1290 Q 300 1230 600 1280 T 1100 1260 V 1960 H -20 Z" fill="#E0AE5E" {...st} />
        <path d="M 150 1290 L 600 696 L 1050 1290 Z" fill="#ffffff40" stroke="#8A5A34" strokeWidth={10} strokeDasharray="34 24" />
        {Array.from({length: Math.ceil(p)}, (_, r) => { const w = W * (1 - r / rows), y = 1290 - (r + 1) * 66, n = Math.max(1, Math.round(w / 100)); const d = r > p - 1 ? (Math.ceil(p) - p) * 300 : 0; return Array.from({length: n}, (_, i) => <rect key={r + '-' + i} x={600 - w / 2 + i * w / n} y={y - d} width={w / n} height={66} fill={(i + r) % 3 ? '#F2C878' : '#E6B661'} stroke={INK} strokeWidth={6} />); })}
        <FamilyCar id="p" x={lerp(f, to, le + 6, 380, 330) - Math.max(0, f - le - 4) ** 1.6 * 2.6} y={1420} s={0.86} roll={f * 16} mood="shocked" flip />
        {f > le && Array.from({length: 6}, (_, i) => { const t = ((f - le + i * 4) % 24) / 24; return <circle key={i} cx={560 - (f - le) * 4 + i * 26} cy={1395 - t * 40} r={30 * (1 - t) + 6} fill="#FFF0CC" stroke={INK} strokeWidth={5} opacity={1 - t} />; })}</S>
      <Head y={145} size={128} at={to - 4}>better leave by</Head><Head y={285} size={175} color={YEL} at={le - 4}>3000 BC</Head>
      <Pill text="not built yet" x={600} y={620} at={le + 10} bg={PINK} size={54} />
    </Stage>
  );
};

const Nothing: React.FC = () => {
  const f = useCurrentFrame(); const tw = cue('nothing', 'Twenty-five'), mi = cue('nothing', 'miles'), al = cue('nothing', 'almost'), no = cue('nothing', 'nothing'); const z = lerp(f, 0, tw + 10, 1, 0.34);
  return (
    <Stage top="#07071C" bottom="#000006" light="#3A3A80">
      <Stars n={45} drift={0.05} />
      <S><path d={`M 0 ${1080} H 1080`} stroke="#5A5A88" strokeWidth={lerp(f, 0, tw, 26, 7)} strokeDasharray="60 40" strokeDashoffset={f * 6} /><FamilyCar id="v" x={lin(f, 0, 136, 420, 560)} y={1075} s={z * 0.95} roll={f * 10} mood="thinking" />
        {f > al - 4 && (() => { const t = f - al + 4; const X = 1130 - t * 21; return <g transform={`translate(${X} ${1035 - Math.abs(Math.sin(t / 7)) * 60}) rotate(${-t * 11})`}>{[0, 40, 80, 120].map((r) => <ellipse key={r} rx={52} ry={26} transform={`rotate(${r})`} fill="none" stroke="#D9A05B" strokeWidth={8} />)}</g>; })()}</S>
      <Head y={170} size={98} color={YEL} at={tw - 4}><span style={{fontVariantNumeric: 'tabular-nums'}}>{num(lerp(f, tw - 2, mi, 0, 25000))},000,000,000</span></Head>
      <Tag x={540} y={360} at={mi - 2} size={96} color="#fff">miles of</Tag><Head y={450} size={190} color="#8C8CB8" at={no - 4}>nothing</Head>
    </Stage>
  );
};

const LegWhale: React.FC<{x: number; y: number; s: number; f: number; flip?: boolean; eye?: boolean}> = ({x, y, s, f, flip}) => (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(f / 5)) * 10}) scale(${flip ? -s : s} ${s})`}>
    {[[-120, 1], [170, 0]].map(([lx, k]) => <g key={lx} transform={`translate(${lx} -78) rotate(${Math.sin(f / 5 + k * 3) * 22})`}><path d="M 0 0 L 6 56 l 34 6" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" /><path d="M 0 0 L 6 56 l 34 6" fill="none" stroke="#2E5F94" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" /></g>)}
    <path d="M 300 -190 Q 330 -90 200 -66 Q 0 -40 -170 -76 Q -300 -104 -400 -190 Q -450 -176 -486 -214 Q -440 -236 -410 -220 Q -420 -262 -396 -296 Q -360 -270 -362 -226 Q -260 -190 -170 -230 Q -30 -300 130 -290 Q 280 -276 300 -190 Z" fill="#4E8DC8" {...st} strokeWidth={11} />
    <path d="M 296 -160 Q 300 -90 200 -72 Q 0 -48 -150 -80 Q 60 -100 150 -140 Q 220 -172 296 -160 Z" fill="#DCEFFC" {...st} strokeWidth={7} />
    {[[-80, 1], [215, 0]].map(([lx, k]) => <g key={lx} transform={`translate(${lx} -70) rotate(${Math.sin(f / 5 + k * 3 + 3.1) * 22})`}><path d="M 0 0 L 6 56 l 34 6" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" strokeLinejoin="round" /><path d="M 0 0 L 6 56 l 34 6" fill="none" stroke="#4E8DC8" strokeWidth={28} strokeLinecap="round" strokeLinejoin="round" /></g>)}
    <circle cx={190} cy={-210} r={24} fill="#fff" {...st} strokeWidth={7} /><circle cx={197} cy={-208} r={11} fill={INK} /><path d="M 160 -252 q 26 -16 52 -2" fill="none" {...st} />
  </g>
);
const Whales: React.FC = () => {
  const f = useCurrentFrame(); const pr = cue('whales', 'Proxima'), to = cue('whales', 'To'), ba = cue('whales', 'back'), wh = cue('whales', 'whales'), le = cue('whales', 'legs');
  if (f < to - 4) return (
    <Stage top="#1B1466" bottom="#0A0628" light="#FF9A7A">
      <Stars n={70} /><S><Glow x={860} y={560} r={74} c={RED_STAR} f={f} /><Road y={1300} h={150} move={f * 14} />
        <RoadSign x={560} y={1310} w={860} h={420} post={130}><text y={-66} textAnchor="middle" fontFamily="B8" fontSize={92} fill="#fff">NEXT STOP</text>{f >= pr - 4 && <><text y={38} textAnchor="middle" fontFamily="B8" fontSize={92} fill={YEL}>Proxima Centauri</text><text y={138} textAnchor="middle" fontFamily="B8" fontSize={76} fill="#fff">25 trillion mi →</text></>}</RoadSign></S>
      <Head y={150} size={135}>our neighbor</Head>
    </Stage>);
  return (
    <Stage top="#5AC8C0" bottom="#FFE3A8" light="#FFFFFF">
      <S><circle cx={860} cy={560} r={92} fill={YEL} {...st} /><path d="M -20 830 Q 200 800 500 830 T 1100 820 V 1200 H -20 Z" fill="#2A8FBE" {...st} /><path d={`M 0 890 q 60 ${-20 + Math.sin(f / 6) * 8} 120 0 t 120 0 t 120 0 M 560 930 q 60 -20 120 0 t 120 0 t 120 0`} stroke="#fff" strokeWidth={10} fill="none" />
        <path d="M -20 1040 Q 300 980 640 1040 T 1100 1020 V 1960 H -20 Z" fill="#EBC27A" {...st} />
        {[90, 985].map((x, i) => <g key={x} transform={`translate(${x} ${1050 + i * 10})`}><path d="M 0 0 q 22 -160 -4 -330" stroke={INK} strokeWidth={48} fill="none" /><path d="M 0 0 q 22 -160 -4 -330" stroke="#9A6A3A" strokeWidth={30} fill="none" />{[-150, -100, -50, 0, 30].map((r) => <path key={r} d="M 0 0 Q 80 -44 156 24 Q 76 6 0 0 Z" transform={`translate(-4 -330) rotate(${r + Math.sin(f / 10) * 4})`} fill="#3FA35B" {...st} strokeWidth={7} />)}</g>)}
        {f >= ba - 6 && <LegWhale x={lerp(f, ba - 6, wh + 12, 1700, 600)} y={1370} s={0.92} f={f} flip />}
        <FamilyCar id="w" x={f < ba ? lerp(f, to - 4, to + 14, -260, 420) : 420 - Math.max(0, f - ba) ** 1.7 * 3} y={1400} s={0.8} roll={f * 14} mood="shocked" flip={f >= ba} />
        {f > le - 2 && <g fill="none" strokeLinecap="round"><path d="M 420 1405 q 230 70 420 0" stroke={INK} strokeWidth={34} opacity={0} /></g>}</S>
      <Head y={145} size={128} at={to - 4}>better leave by</Head><Head y={285} size={116} color={YEL} at={cue('whales', 'leave') - 4}>44 MILLION BC</Head>
      <Pill text="yes, legs" x={560} y={985} at={le - 2} bg={PINK} size={64} />
    </Stage>
  );
};

const Gas: React.FC = () => {
  const f = useCurrentFrame(); const tr = cue('gas', 'trillion'), g = cue('gas', 'gas'), se = cue('gas', 'Seven'), am = cue('gas', 'America'), bu = cue('gas', 'burns');
  if (f < se - 5) { const v = f < tr ? lin(f, 4, tr, 0, 25) : 25 * Math.pow(4e10, lin(f, tr, g, 0, 1)); return (
    <Stage top="#1E8F8A" bottom="#07343A" light="#D9FFF6" floor={1290} rays>
      <Head y={140} size={112}>25 miles a gallon</Head>
      <S><rect x={250} y={330} width={580} height={980} rx={44} fill={RED} {...st} strokeWidth={13} /><rect x={220} y={1290} width={640} height={60} rx={14} fill="#8892B5" {...st} strokeWidth={11} />
        <rect x={300} y={390} width={480} height={330} rx={20} fill="#0D1F17" {...st} strokeWidth={11} /><text x={540} y={470} textAnchor="middle" fontFamily="B8" fontSize={58} fill="#fff">GALLONS</text>
        <text x={540} y={610} textAnchor="middle" fontFamily="B8" fontSize={Math.min(130, 700 / Math.max(3, num(v).length * 0.62))} fill="#7CFF9E">{num(v)}</text><text x={540} y={690} textAnchor="middle" fontFamily="B8" fontSize={42} fill="#fff">MILES PER GAL 25</text>
        <rect x={330} y={780} width={420} height={420} rx={24} fill="#FFFDF4" {...st} strokeWidth={11} /><path d="M 540 830 Q 670 1000 640 1080 Q 610 1150 540 1150 Q 470 1150 440 1080 Q 410 1000 540 830 Z" fill={YEL} {...st} strokeWidth={11} />
        <path d={`M 830 560 Q 990 560 970 820 Q ${955 + Math.sin(f / 4) * 14} 1120 1100 1200`} fill="none" stroke={INK} strokeWidth={42} /><path d={`M 830 560 Q 990 560 970 820 Q ${955 + Math.sin(f / 4) * 14} 1120 1100 1200`} fill="none" stroke="#4A4A66" strokeWidth={22} /></S>
      <Pill text="1 trillion gallons" x={540} y={1385} at={g - 8} bg={PINK} size={64} /><Huh mood="shocked" x={135} y={1010} h={300} at={tr} />
    </Stage>); }
  return (
    <Stage top="#2A3FA8" bottom="#0C1240" light="#BFD4FF" floor={1290}>
      <Head y={140} size={150} color={YEL} at={se - 5}>7 YEARS</Head><Tag x={540} y={360} at={cue('gas', 'all') - 4} size={64} color="#fff">of every US gas tank</Tag>
      <S>{Array.from({length: 7}, (_, i) => { const at = se + i * (am - se) / 8; const k = sp(f, at - 6, 12); const fill = lerp(f, at, at + 16, 0, 1); const burn = lin(f, bu - 6 + i * 2, bu + 6 + i * 2, 0, 1); const x = i < 4 ? 180 + i * 240 : 300 + (i - 4) * 240, y = i < 4 ? 850 : 1330; return <g key={i} transform={`translate(${x} ${y}) scale(${k})`}>
        <clipPath id={'dr' + i}><rect x={-88} y={-330} width={176} height={320} rx={20} /></clipPath><rect x={-88} y={-330} width={176} height={320} rx={20} fill="#1B2050" /><rect x={-88} y={-10 - 320 * fill * (1 - burn)} width={176} height={330} fill={ORG} clipPath={`url(#dr${i})`} /><rect x={-88} y={-330} width={176} height={320} rx={20} fill="none" {...st} strokeWidth={12} />{[-225, -115].map((q) => <path key={q} d={`M -88 ${q} H 88`} {...st} strokeWidth={8} />)}
        <text y={-150} textAnchor="middle" fontFamily="B8" fontSize={104} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke">{i + 1}</text>
        {burn > 0 && <g transform={`translate(0 -326) scale(${burn} ${burn * (1 + 0.14 * Math.sin(f * 0.9 + i))})`}><path d="M -76 6 Q -92 -60 -44 -96 Q -40 -60 -20 -66 Q -30 -130 24 -160 Q 20 -110 50 -92 Q 92 -56 74 6 Z" fill={RED} {...st} /><path d="M -34 6 Q -40 -34 0 -70 Q 42 -34 34 6 Z" fill={YEL} /></g>}</g>; })}</S>
    </Stage>
  );
};

const Probe: React.FC<{x: number; y: number; s: number; rot?: number}> = ({x, y, s, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M 30 20 L 330 70 M 40 40 L -40 240" {...st} strokeWidth={16} /><path d="M 30 20 L 330 70 M 40 40 L -40 240" stroke="#C5CCE0" strokeWidth={7} />
    <rect x={-60} y={6} width={120} height={64} rx={10} fill="#E9C98B" {...st} /><circle cx={0} cy={38} r={20} fill={YEL} {...st} strokeWidth={5} /><rect x={-66} y={210} width={52} height={90} rx={8} fill="#8892B5" {...st} /><rect x={310} y={46} width={62} height={50} rx={8} fill="#8892B5" {...st} />
    <path d="M -190 -60 Q 0 90 190 -60 Z" fill="#fff" {...st} strokeWidth={11} /><ellipse cy={-60} rx={190} ry={40} fill="#E4E9F5" {...st} strokeWidth={11} /><path d="M -70 -54 L 0 -170 L 70 -54" fill="none" {...st} strokeWidth={8} /><circle cy={-174} r={18} fill={RED} {...st} /></g>
);
const Voyager: React.FC = () => {
  const f = useCurrentFrame(); const vo = cue('voyager', 'Voyager'), th = cue('voyager', 'Thirty-eight'), ho = cue('voyager', 'hour'), sti = cue('voyager', 'Still'), se = cue('voyager', 'seventy'); const late = f >= sti - 5; const x = lerp(f, 4, vo + 8, -500, 560);
  return (
    <Stage top={late ? '#6B1550' : '#103A5C'} bottom="#08061E" light={late ? '#FF9AD5' : '#7FE0FF'}>
      <Stars n={60} drift={0.02} />
      <S>{Array.from({length: 14}, (_, i) => <path key={i} d={`M ${1400 - ((f * 46 + i * 330) % 2000)} ${540 + (i * 137) % 800} h ${160 + (i % 3) * 90}`} stroke="#fff" strokeWidth={7} opacity={0.45} strokeLinecap="round" />)}
        <g transform={`translate(${Math.sin(f / 5) * 10} ${Math.cos(f / 6) * 14})`}><path d={`M ${x + 40} 760 Q ${x - 60} 960 ${x - 40} 1010`} stroke={INK} strokeWidth={24} fill="none" /><path d={`M ${x + 40} 760 Q ${x - 60} 960 ${x - 40} 1010`} stroke="#E9C98B" strokeWidth={11} fill="none" /><Probe x={x + 40} y={720} s={1.05} rot={8} /><FamilyCar id="y" x={x - 40} y={1300} s={0.95} roll={0} mood={late ? 'thinking' : 'laughing'} rot={-5} />
          <Bubble x={90} y={880 - 240} w={360} h={170} tx={x - 190} ty={1030} k={sp(f, sti + 4, 11)} lines={['are we', 'there yet?']} size={62} /></g></S>
      {!late ? <><Head y={145} size={132} at={vo - 14}>Voyager 1</Head><Head y={290} size={140} color={YEL} at={th - 4}>{num(lin(f, th - 4, ho - 8, 0, 38) * 1000)} mph</Head></> : <><Head y={145} size={150} at={sti - 5}>still</Head><Head y={295} size={128} color={YEL} at={se - 4}>70,000+ YEARS</Head></>}
    </Stage>
  );
};

const Light: React.FC = () => {
  const f = useCurrentFrame(); const yr = cue('light', 'years'), fo = cue('light', 'four'), sh = cue('light', 'Show-off'); const x = lin(f, 0, 9, -400, 1500);
  const lanes: [string, string, number, string][] = [['car', '44,000,000 yr', 0.0, PINK], ['Voyager 1', '70,000+ yr', 0.06, SKY], ['light', '4.2 yr', 1, YEL]];
  return (
    <Stage top="#3A1C8C" bottom="#0B0528" light="#FFF3B0" rays>
      <Head y={145} size={150} color={YEL}>LIGHT</Head>
      <S>{lanes.map(([n, t, p, c], i) => { const y = 520 + i * 300; const e = p === 1 ? lin(f, 6, yr, 0, 1) : p * lin(f, 0, 113, 0, 1); return <g key={n}><rect x={90} y={y} width={900} height={74} rx={37} fill="#00000066" {...st} /><rect x={90} y={y} width={74 + 826 * e} height={74} rx={37} fill={c} {...st} /><text x={100} y={y - 26} fontFamily="B8" fontSize={74} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">{n}</text>{(p < 1 || f >= fo - 3) && <text x={985} y={y - 26} textAnchor="end" fontFamily="B8" fontSize={74} fill={c} stroke={INK} strokeWidth={14} paintOrder="stroke">{t}</text>}
        {p === 1 && <g transform={`translate(${128 + 826 * e} ${y + 37})`}><circle r={76 + Math.sin(f) * 4} fill={YEL} opacity={0.35} /><circle r={56} fill={YEL} {...st} /><path d="M -40 -14 h 32 v 20 q -16 12 -32 -20 Z M 8 -14 h 32 q -16 32 -32 20 Z M -10 -10 h 20" fill={INK} stroke={INK} strokeWidth={5} /><path d="M -14 24 q 16 14 30 -2" fill="none" {...st} strokeWidth={6} /></g>}</g>; })}
        {x < 1400 && <path d={`M ${x - 700} 1160 H ${x}`} stroke="#fff" strokeWidth={30} strokeLinecap="round" />}</S>
      <Stamp text="SHOW-OFF" x={540} y={1340} at={sh - 2} size={120} />
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const cl = cue('end', 'closest'), so = cue('end', 'So'), no = cue('end', 'no'), nt = cue('end', 'not');
  if (f < so - 5) return (
    <Stage top="#1B1466" bottom="#0A0628" light="#FF9A7A">
      <Stars n={70} /><S><Glow x={540} y={840} r={lerp(f, 0, 50, 120, 190)} c={RED_STAR} f={f} /><g transform="translate(540 840)"><circle cx={-54} cy={-20} r={16} fill={INK} /><circle cx={54} cy={-20} r={16} fill={INK} /><path d="M -46 44 q 46 44 92 0" fill="none" {...st} strokeWidth={13} /><path d={`M 200 60 q 80 ${-50 - Math.sin(f / 3) * 40} 110 ${-120 - Math.sin(f / 3) * 40}`} fill="none" {...st} strokeWidth={24} /></g></S>
      <Head y={150} size={134} at={cl - 4}>the CLOSEST</Head><Tag x={540} y={1240} at={cl} size={70} color="#fff">howdy, neighbor</Tag>
    </Stage>);
  // inside the car, looking back from the front seat
  const jump = Math.abs(Math.sin(f / 4)) * 14;
  return (
    <Stage top="#8A3A4A" bottom="#3A1220" light="#FFD9B8">
      <S><path d="M 120 470 Q 130 400 220 396 H 860 Q 950 400 960 470 L 990 860 H 90 Z" fill="#0D0A33" {...st} strokeWidth={14} />{Array.from({length: 26}, (_, i) => <circle key={i} cx={150 + random('ex' + i) * 780} cy={430 + random('ey' + i) * 400} r={3 + random('er' + i) * 5} fill="#fff" />)}<circle cx={250} cy={560} r={20} fill={YEL} />
        <path d="M 60 880 Q 60 820 130 820 H 950 Q 1020 820 1020 880 V 1960 H 60 Z" fill="#C9553F" {...st} strokeWidth={13} /><path d="M 540 830 V 1500" {...st} />
        {[[310, 4, SKY], [770, 9, TEAL]].map(([x, i, c], k) => <g key={k} transform={`translate(${x} ${1010 - (f < no ? (k ? jump : 14 - jump) : 0)})`}><path d="M -150 420 Q -160 170 0 160 Q 160 170 150 420 Z" fill={c as string} {...st} strokeWidth={12} /><path d="M -96 190 L 92 420" stroke={INK} strokeWidth={42} /><path d="M -96 190 L 92 420" stroke="#8892B5" strokeWidth={24} /><g transform="scale(3)"><HeadDot i={i as number} w={4} /></g></g>)}
        <Bubble x={90} y={150} w={900} h={190} tx={330} ty={840} k={f < no ? sp(f, so - 5, 11) : 0} lines={['are we there yet?']} size={104} /></S>
      {f >= no && <Stamp text="NO." x={540} y={260} at={no} size={210} rot={-6} />}
      <Pill text="43,999,999 years to go" x={540} y={1395} at={nt - 2} bg={PINK} size={60} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook}, rules: {hue: PINK, C: Rules}, moon: {hue: SKY, C: Moon}, sun: {hue: ORG, C: Sun}, neptune: {hue: SKY, C: Neptune}, nothing: {hue: SKY, C: Nothing},
  whales: {hue: TEAL, C: Whales}, gas: {hue: TEAL, C: Gas}, voyager: {hue: SKY, C: Voyager}, light: {hue: YEL, C: Light}, end: {hue: ORG, C: End},
};
