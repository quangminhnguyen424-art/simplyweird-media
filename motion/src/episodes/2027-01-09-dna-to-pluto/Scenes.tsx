import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Earth, Sun} from '../../money';
import {Helix, Cell, RedCell, Spool, Coin, CoinEdge, TennisBall, ThreadBall} from '../../dna';
import {Planet, HuhFace} from '../../roadtrip';
import {Person, Ruler} from '../../people';
import {makeCue} from '../../sync';
import timing from './timing.json';

// All your DNA end to end, sun to Pluto. Maths and sources: research.md. Planet spacing is not to scale.
export const title = 'how long is your DNA?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const num = (n: number) => Math.round(n).toLocaleString('en-US');
const Pluto: React.FC<{x: number; y: number; r: number}> = ({x, y, r}) => <g><Planet x={x} y={y} r={r} c="#E8C9A6" d="#C99A74" id={'pp' + r} /><path d="M 0 40 C -70 0 -50 -52 -14 -40 Q 0 -34 0 -16 Q 0 -34 20 -40 C 60 -48 70 0 0 40 Z" transform={`translate(${x + r * 0.12} ${y + r * 0.3}) scale(${r / 105}) rotate(-12)`} fill="#FFF6DE" /></g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const pl = cue('hook', 'Pluto'), al = cue('hook', 'All'), un = cue('hook', 'unrolled'), ti = cue('hook', 'tied'); const p = lin(f, 0, pl, 0.32, 1);
  if (f < al - 5) return (
    <Stage top="#241A78" bottom="#080525" light="#C38BFF"><Stars n={90} />
      <S><Pluto x={860} y={600} r={130 + 10 * Math.max(0, Math.sin((f - pl) / 3)) * (f > pl ? Math.max(0, 1 - (f - pl) / 20) : 0)} /><Helix x1={270} y1={1120} x2={800} y2={660} amp={46} per={190} ph={-f / 5} p={p} w={16} /><Earth x={150} y={1400} r={250} turn={f * 2} id="h" /></S>
      <Huh mood={f > pl ? 'shocked' : 'laughing'} x={210} y={960} h={330} at={-30} />
      <Head y={135} size={190} at={-30}>YOUR DNA</Head><Head y={330} size={f < pl - 4 ? 110 : 150} color={YEL} at={f < pl - 4 ? -30 : pl - 4}>{f < pl - 4 ? 'could reach...' : 'PLUTO'}</Head>
    </Stage>);
  const u = lerp(f, un - 6, un + 14, 0, 1), t = lerp(f, ti - 4, ti + 14, 0, 1);
  return (
    <Stage top="#0FA3A3" bottom="#063447" light="#D9FFF6" rays>
      <Head y={140} size={150} at={al - 5}>all of it</Head>{f > un - 5 && <Head y={295} size={130} color={YEL} at={f < ti - 4 ? un - 4 : ti - 4}>{f < ti - 4 ? 'unrolled' : 'tied end to end'}</Head>}
      <S>{[0, 1, 2].map((i) => { const y = 640 + i * 270, off = t * (i === 1 ? 0 : i ? -60 : 60); return <g key={i} transform={`translate(0 ${off})`}>{u < 0.95 && <ThreadBall x={160 + u * 780} y={y} r={110 * (1 - u * 0.8)} f={u * 700} />}{u > 0.03 && <Helix x1={90} y1={y} x2={990} y2={y} amp={56} per={230} ph={f / 6 + i} p={u} />}</g>; })}
        {t > 0.05 && [[990, 640 + 60 * t, 910], [90, 910, 1180 - 60 * t]].map(([x, a, b], i) => <g key={i}><path d={`M ${x} ${a} C ${x + (i ? -110 : 110) * t} ${a} ${x + (i ? -110 : 110) * t} ${b} ${x} ${b}`} fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d={`M ${x} ${a} C ${x + (i ? -110 : 110) * t} ${a} ${x + (i ? -110 : 110) * t} ${b} ${x} ${b}`} fill="none" stroke={YEL} strokeWidth={19} strokeLinecap="round" /></g>)}</S>
    </Stage>
  );
};

const CellScene: React.FC = () => {
  const f = useCurrentFrame(); const si = cue('cell', 'six'), ta = cue('cell', "That's"), da = cue('cell', 'dads');
  if (f < si - 8) return (
    <Stage top="#7A3BE0" bottom="#22104F" light="#FFD1F5" rays><Head y={150} size={180}>1 TINY CELL</Head><S>{Array.from({length: 14}, (_, i) => <Cell key={i} x={(i % 4) * 330 + (Math.floor(i / 4) % 2) * 150 - 30} y={480 + Math.floor(i / 4) * 280} s={0.7} f={f + i * 9} c="#4B2B96" />)}<Cell x={540} y={880} s={3.1 * sp(f, 0, 10)} f={f} mood="wow" /></S></Stage>);
  const p = lerp(f, si - 8, si + 24, 0, 1);
  return (
    <Stage top="#12A36B" bottom="#06382F" light="#E2FFD9" floor={1290} rays>
      <Head y={135} size={200} color={YEL} at={si - 6}>6½ FEET</Head><Head y={330} size={84} at={f < ta - 3 ? si + 6 : ta - 3}>{f < ta - 3 ? 'in every one' : 'taller than most dads'}</Head>
      <S><Cell x={320} y={1230} s={1} f={f} mood="wow" /><Helix x1={320} y1={1150} x2={320} y2={490} amp={58} per={220} ph={f / 6} p={p} /><Ruler x1={490} y1={1290} x2={490} y2={490} p={p} />
        {f > ta - 6 && <g transform={`translate(${(1 - sp(f, ta - 6, 13)) * 600} 0)`}><Person x={770} y={1300} s={3.02} i={5} arms={f > da - 4 ? 0.25 : 0} /><path d="M 640 632 H 900" stroke={RED} strokeWidth={12} strokeDasharray="30 20" /><g transform="translate(770 1000)"><rect x={-86} y={-62} width={172} height={110} rx={20} fill="#fff" {...st} /><text y={14} textAnchor="middle" fontFamily="B8" fontSize={62} fill={INK}>DAD</text></g></g>}</S>
    </Stage>
  );
};

const Ball: React.FC = () => {
  const f = useCurrentFrame(); const te = cue('ball', 'ten'), ha = cue('ball', 'hair'), li = cue('ball', "That's"), fo = cue('ball', 'fourteen'), tn = cue('ball', 'tennis');
  if (f < li - 5) { const k = sp(f, te - 8, 13); return (
    <Stage top="#F0A03C" bottom="#8A3A1A" light="#FFF3C8" rays><Head y={140} size={150}>the speck</Head>{f > te - 4 && <Head y={290} size={90} color={YEL} at={te - 4}>10× thinner than hair</Head>}
      <S><g transform={`translate(${(1 - k) * 900} 0)`}><path d="M 560 430 Q 520 900 600 1410 H 960 Q 880 900 920 430 Z" fill="#7A3B1C" {...st} strokeWidth={13} />{Array.from({length: 8}, (_, i) => <path key={i} d={`M ${556 + (i % 2) * 6} ${500 + i * 108} q 190 70 366 -10`} fill="none" stroke="#4A2C1D" strokeWidth={11} strokeLinecap="round" />)}<text x={740} y={960} textAnchor="middle" fontFamily="B8" fontSize={96} fill="#fff" stroke={INK} strokeWidth={18} paintOrder="stroke">1 HAIR</text></g>
        <circle cx={540 - k * 270} cy={900} r={270 - k * 252} fill="#8E6BD8" {...st} strokeWidth={13 - 5 * k} />{k < 0.5 && <g opacity={1 - k * 2}><ThreadBall x={540 - k * 270} y={900} r={200 * (1 - k)} f={f * 2} /></g>}{k > 0.6 && <g><path d="M 270 1130 V 950 M 240 984 L 270 944 L 300 984" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d="M 270 1130 V 950 M 240 984 L 270 944 L 300 984" fill="none" stroke={YEL} strokeWidth={15} strokeLinecap="round" strokeLinejoin="round" /></g>}</S>
      {f > te + 8 && <Pill text="all 6½ feet" x={270} y={1180} at={te + 8} bg={PINK} size={52} />}
    </Stage>); }
  const mi = lin(f, fo - 6, tn + 8, 0, 14);
  return (
    <Stage top="#2E9E5B" bottom="#0C3B2A" light="#F4FFD0" floor={1290} rays><Head y={135} size={220} color={YEL} at={fo - 6}>{Math.round(mi)} MILES</Head><Head y={345} size={100} at={li - 5}>of thread in here</Head>
      <S><ellipse cx={540} cy={1300} rx={270} ry={40} fill="#00000050" /><g transform={`translate(540 1010) scale(${1 + 0.03 * Math.sin(f * 0.9)} ${1 - 0.03 * Math.sin(f * 0.9)})`}><TennisBall x={0} y={0} s={2.9} rot={Math.sin(f / 5) * 8} /></g>
        {[0, 1, 2].map((i) => { const d = `M ${1140 - i * 40} ${470 + i * 60} ${Array.from({length: 7}, (_, q) => `Q ${1040 - q * 80 + Math.sin(f / 3 + q + i) * 30} ${460 + q * 46 + (q % 2 ? 70 : -60) + i * 30} ${990 - q * 70} ${510 + q * 42 + i * 8}`).join(' ')}`; return <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={26} /><path d={d} stroke={[PINK, '#8E6BD8', '#FF9CB8'][i]} strokeWidth={12} strokeDasharray="60 14" strokeDashoffset={-f * 22} /></g>; })}</S>
      {f > tn && <Huh mood="shocked" x={170} y={960} h={330} at={tn - 2} />}
    </Stage>
  );
};

const Coil: React.FC = () => {
  const f = useCurrentFrame(); const wr = cue('coil', 'wraps'), sl = cue('coil', 'spools'), co = cue('coil', 'then'), a1 = cue('coil', 'again', 0), a2 = cue('coil', 'again', 1);
  if (f < co - 4) return (
    <Stage top="#E0577F" bottom="#5A1238" light="#FFE3EC" rays><Head y={140} size={150}>{f < wr - 3 ? 'the trick?' : 'tiny SPOOLS'}</Head>
      <S><Helix x1={-40} y1={860} x2={1120} y2={860} amp={34} per={150} ph={f / 6} w={14} />{[0, 1, 2].map((i) => { const k = sp(f, wr - 2 + i * 7, 11); return <g key={i} transform={`translate(${200 + i * 340} 860) rotate(${(1 - k) * 200})`}><Spool x={0} y={0} s={1.75 * k} k={lin(f, wr + i * 7, wr + 16 + i * 7, 0, 1)} /></g>; })}</S>{f > sl && <Pill text="made of protein" x={540} y={1190} at={sl} bg={TEAL} size={58} />}</Stage>);
  if (f < a2 - 4) { const t = f < a1 - 3 ? 0 : 1; const R = t ? 150 : 250, turns = t ? 5 : 3; const pts = Array.from({length: 26}, (_, i) => { const q = i / 25, a = q * turns * 6.28 + f / 14; return {x: 90 + q * 900, y: 880 + Math.sin(a) * R, z: Math.cos(a), i}; }).sort((a, b) => a.z - b.z); return (
    <Stage top={t ? '#5A2A9C' : '#0FA3A3'} bottom={t ? '#1C0940' : '#063447'} light="#FFE9A8" rays><Head y={140} size={170} color={YEL} at={t ? a1 - 3 : co - 4}>{t ? 'AGAIN' : 'coil it up'}</Head>
      <S>{pts.map((q) => <Spool key={q.i} x={q.x} y={q.y} s={(0.72 + q.z * 0.14) * (t ? 0.8 : 1)} />)}</S></Stage>); }
  return (
    <Stage top="#F0832B" bottom="#6B1F12" light="#FFF0C0" rays><Head y={140} size={170} color={YEL} at={a2 - 4}>and AGAIN</Head>
      <S><g transform={`translate(540 890) scale(${sp(f, a2 - 5, 9)})`}>{[-1, 1].map((k) => <g key={k}>{[-1, 1].map((v) => <g key={v} transform={`rotate(${k * v * 24}) translate(0 ${v * 190})`}><rect x={-84} y={-220} width={168} height={440} rx={84} fill={k > 0 ? PINK : '#8E6BD8'} {...st} strokeWidth={14} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M -74 ${-150 + i * 50} q 74 34 148 0`} fill="none" stroke="#fff" strokeOpacity={0.55} strokeWidth={13} />)}</g>)}</g>)}<circle r={62} fill={YEL} {...st} strokeWidth={12} /></g></S><Pill text="1 chromosome" x={540} y={1380} at={a2 + 4} bg={PINK} size={60} /></Stage>);
};

const Catch: React.FC = () => {
  const f = useCurrentFrame(); const mo = cue('catch', 'Most'), no = cue('catch', 'no'), re = cue('catch', 'Red'), th = cue('catch', 'throw'), ox = cue('catch', 'oxygen');
  if (f < mo - 3) return <Stage top="#C2274B" bottom="#4A0B22" light="#FFD0D8" rays><Stamp text="ONE CATCH" x={540} y={700} at={3} size={160} /><Huh mood="explaining" x={540} y={950} h={420} at={2} /></Stage>;
  if (f < re - 4) return (
    <Stage top="#8A1F3A" bottom="#330A1C" light="#FFB0B0"><Head y={135} size={124} at={mo - 3}>most of your cells</Head>{f > no - 4 && <Head y={265} size={190} color={YEL} at={no - 4}>0 DNA</Head>}
      <S>{Array.from({length: 30}, (_, i) => { const r = Math.floor(i / 5), c = i % 5; const X = 130 + c * 205, Y = 540 + r * 150, s = 0.68 * sp(f, mo - 3 + i * 0.6, 12); return [3, 11, 14, 22, 28].includes(i) ? <Cell key={i} x={X} y={Y} s={s} f={f} mood="wow" /> : <RedCell key={i} x={X} y={Y} s={s} f={f + i * 4} />; })}</S></Stage>);
  const t = Math.max(0, (f - th) / 26), q = lerp(f, ox - 8, ox + 8, 0, 1);
  return (
    <Stage top="#E8604A" bottom="#5A1020" light="#FFE0D0" rays><Head y={140} size={140} at={re - 4}>{f < ox - 8 ? 'DNA? OUT!' : 'more room for'}</Head>{f > ox - 8 && <Head y={285} size={180} color="#CFF1FF" at={ox - 6}>OXYGEN</Head>}
      <S>{t < 1.6 && <g transform={`translate(${620 + t * 560} ${840 - Math.sin(Math.min(1, t) * 2.6) * 330}) rotate(${t * 420})`} opacity={f > th - 2 ? 1 : 0}><circle r={120} fill="#8E6BD8" {...st} strokeWidth={13} /><Helix x1={-90} y1={0} x2={90} y2={0} amp={42} per={120} ph={f / 4} w={12} /></g>}
        <g transform={`rotate(${f > th - 6 && f < th + 14 ? 10 : 0} 470 1000)`}><RedCell x={470} y={990} s={3.2} f={f} mood={f < th ? 'sly' : 'smile'} />{f < th - 2 && <circle cx={470} cy={760} r={70} fill="#8E6BD8" {...st} strokeWidth={12} />}</g>
        {q > 0 && [0, 1, 2, 3, 4].map((i) => { const X = 140 + i * 200, Y = 700 + (i % 2) * 560; return <g key={i} transform={`translate(${X} ${Y + Math.sin(f / 6 + i) * 12}) scale(${sp(f, ox - 8 + i * 3, 9)})`}><circle cx={-34} r={58} fill={SKY} {...st} strokeWidth={11} /><circle cx={34} r={58} fill={SKY} {...st} strokeWidth={11} /><text y={22} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff" stroke={INK} strokeWidth={12} paintOrder="stroke">O₂</text></g>; })}</S>
    </Stage>
  );
};

const CountScene: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('count', 'three'), mu = cue('count', 'Multiply'), si = cue('count', 'six');
  return (
    <Stage top="#0E6FA8" bottom="#04213F" light="#CFF4FF" rays>
      {f < mu - 4 ? <><Head y={135} size={104}>cells that kept it</Head><Head y={250} size={f > th ? 180 : 100} color={YEL} at={th - 3}>3 TRILLION</Head></> : <><Head y={140} size={102} at={mu - 4}>3,000,000,000,000</Head><Head y={300} size={190} color={YEL} at={si - 6}>× 6½ FEET</Head></>}
      <S>{Array.from({length: 42}, (_, i) => { const r = Math.floor(i / 6), c = i % 6; const X = 105 + c * 174, Y = 570 + r * 128; const k = sp(f, th - 6 + i * 0.7, 12); const up = f > mu ? lerp(f, mu + (i % 7), mu + 16 + (i % 7), 0, 1) : 0; return <g key={i}>{up > 0.03 && <Helix x1={X} y1={Y - 30} x2={X} y2={Y - 130} amp={17} per={60} ph={f / 5 + i} p={up} w={7} />}<Cell x={X} y={Y} s={0.56 * k} f={f + i * 5} mood={up > 0.1 ? 'wow' : 'smile'} c={['#7FD9C8', '#FFD98A', '#9FC4FF', '#FFB0CB'][(i * 5 + r) % 4]} /></g>; })}</S>
    </Stage>
  );
};

const PlutoScene: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('pluto', 'three'), av = cue('pluto', 'average'), pl = cue('pluto', 'Pluto'); const p = lin(f, 4, pl, 0.05, 1);
  const P: [number, number, string, string, 'moon' | 'gas', number][] = [[0.16, 16, '#B9B9C9', '#8C8CA3', 'moon', -80], [0.23, 24, '#FFD08A', '#D9A05B', 'gas', 80], [0.31, 26, '#2F8FE0', '#5BC16A', 'moon', -90], [0.39, 20, '#E86A4A', '#B9452B', 'moon', 80], [0.52, 74, '#E8B48C', '#B9763F', 'gas', -150], [0.66, 60, '#FFE08A', '#D9A441', 'gas', 140], [0.78, 44, '#9FE8F0', '#6CC8D5', 'gas', -120], [0.88, 42, '#4F78FF', '#3157C9', 'gas', 110]];
  const A = [110, 1290], B = [905, 560], X = (q: number) => A[0] + (B[0] - A[0]) * q, Y = (q: number) => A[1] + (B[1] - A[1]) * q; const nx = 0.676, ny = 0.737;
  return (
    <Stage top="#1A1050" bottom="#050212" light="#8E6BD8"><Stars n={110} />
      <S><Sun x={A[0]} y={A[1]} r={170} f={f} face /><Helix x1={X(0.14)} y1={Y(0.14)} x2={X(0.955)} y2={Y(0.955)} amp={24} per={96} ph={-f / 5} p={p} w={10} />{P.map(([q, r, c, d, k, off], i) => <Planet key={i} x={X(q) + nx * off} y={Y(q) + ny * off} r={r * sp(f, 2 + q * 60, 10)} c={c} d={d} kind={k} id={'sy' + i} />)}<path d="M -96 0 A 96 26 0 1 0 96 0" transform={`translate(${X(0.66) + nx * 140} ${Y(0.66) + ny * 140}) rotate(-14)`} fill="none" stroke={INK} strokeWidth={24} /><path d="M -96 0 A 96 26 0 1 0 96 0" transform={`translate(${X(0.66) + nx * 140} ${Y(0.66) + ny * 140}) rotate(-14)`} fill="none" stroke="#FFF0C0" strokeWidth={11} /><Pluto x={B[0]} y={B[1]} r={f > pl ? 74 + 14 * Math.max(0, 1 - (f - pl) / 14) : 74} /></S>
      <Head y={135} size={150} color={YEL} at={th - 5}>{(3.7 * lin(f, th - 5, cue('pluto', 'miles') + 6, 0, 1)).toFixed(1)} BILLION</Head><Head y={300} size={100} at={th}>miles of you</Head>{f > av && <Pill text="Sun to Pluto, average" x={650} y={1370} at={av} bg={PINK} size={52} />}
    </Stage>
  );
};

const LightScene: React.FC = () => {
  const f = useCurrentFrame(); const fi = cue('light', 'five'); const h = lin(f, fi - 4, 88, 0, 5.5);
  return (
    <Stage top="#241A78" bottom="#080525" light="#FFE9A8"><Stars n={90} drift={1.2} />
      <S>{Array.from({length: 14}, (_, i) => <path key={i} d={`M ${560 - i * 14} ${1140 + (i - 7) * 13} H ${-60 + random('lt' + i) * 200}`} stroke={i % 2 ? YEL : '#fff'} strokeWidth={9} strokeLinecap="round" opacity={0.8} strokeDasharray="120 40" strokeDashoffset={f * 50} />)}
        <g transform={`translate(${620 + Math.sin(f / 5) * 20} ${1140 + Math.cos(f / 4) * 10})`}><circle r={190} fill={YEL} opacity={0.25} /><circle r={128} fill={YEL} {...st} strokeWidth={13} />{[-38, 38].map((x) => <g key={x}><circle cx={x} cy={-14} r={24} fill="#fff" {...st} strokeWidth={7} /><circle cx={x + 8} cy={-12} r={10} fill={INK} /><path d={`M ${x - 26} ${x > 0 ? -42 : -52} L ${x + 26} ${x > 0 ? -52 : -42}`} {...st} strokeWidth={8} /></g>)}<path d="M -34 44 Q 0 24 34 44" fill="none" {...st} strokeWidth={10} /><path d="M 96 -96 q 34 40 4 58 q -34 -14 -4 -58 Z" fill={SKY} {...st} strokeWidth={7} /></g>
        <g transform="translate(540 700)"><circle r={200} fill="#fff" {...st} strokeWidth={15} />{Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -178 V -148" transform={`rotate(${i * 30})`} {...st} strokeWidth={11} />)}<path d="M 0 0 V -140" transform={`rotate(${h * 360})`} stroke={PINK} strokeWidth={14} strokeLinecap="round" /><path d="M 0 0 V -96" transform={`rotate(${h * 30})`} stroke={INK} strokeWidth={20} strokeLinecap="round" /><circle r={16} fill={INK} /></g></S>
      <Head y={140} size={f < fi - 4 ? 150 : 104}>even LIGHT</Head>{f > fi - 4 && <Head y={255} size={180} color={YEL} at={fi - 4}>5½ HOURS</Head>}
    </Stage>
  );
};

const Weigh: React.FC = () => {
  const f = useCurrentFrame(); const we = cue('weigh', 'weighs'), fo = cue('weigh', 'four'); const n = Math.max(0, Math.min(4, Math.floor((f - fo + 8) / 5) + 1)) * (f > fo - 8 ? 1 : 0); const a = lerp(f, 0, 14, 0, -13) + lerp(f, fo - 6, fo + 16, 0, 20); const r = a * 0.01745, L = 330; const lx = 540 - Math.cos(r) * L, ly = 640 - Math.sin(r) * L, rx = 540 + Math.cos(r) * L, ry = 640 + Math.sin(r) * L;
  const pan = (x: number, y: number, k: React.ReactNode) => <g transform={`translate(${x} ${y})`}><path d="M 0 0 L -150 330 M 0 0 L 150 330" {...st} strokeWidth={9} />{k}<path d="M -176 330 H 176 Q 150 420 0 424 Q -150 420 -176 330 Z" fill={YEL} {...st} strokeWidth={12} /></g>;
  return (
    <Stage top="#12A5C9" bottom="#062B57" light="#D9FBFF" floor={1290} rays><Head y={135} size={f < fo - 6 ? 170 : 110} at={f < we - 3 ? 0 : we - 3}>{f < fo - 6 ? 'ALL OF IT' : 'lighter than'}</Head>{f >= fo - 6 && <Head y={255} size={180} color={YEL} at={fo - 6}>4 QUARTERS</Head>}
      <S><path d="M 540 640 V 1270" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M 540 640 V 1270" stroke="#D9A441" strokeWidth={32} strokeLinecap="round" /><path d="M 340 1310 Q 360 1230 540 1230 Q 720 1230 740 1310 Z" fill="#D9A441" {...st} strokeWidth={12} />
        {pan(lx, ly, <ThreadBall x={0} y={232} r={104} f={f} />)}{pan(rx, ry, <g>{Array.from({length: n}, (_, i) => <Coin key={i} x={[-72, 72, -10, 22][i]} y={[262, 262, 150, 40][i] - (1 - sp(f, fo - 8 + i * 5, 14)) * 260} s={0.68} txt="25¢" rot={i * 24 - 20} />)}</g>)}
        <path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke={INK} strokeWidth={54} strokeLinecap="round" /><path d={`M ${lx} ${ly} L ${rx} ${ry}`} stroke={YEL} strokeWidth={30} strokeLinecap="round" /><circle cx={540} cy={640} r={42} fill={PINK} {...st} strokeWidth={12} /></S>
    </Stage>
  );
};

const Nickel: React.FC = () => {
  const f = useCurrentFrame(); const di = cue('nickel', 'differences'), st0 = cue('nickel', 'stranger'), ea = cue('nickel', 'In'), ni = cue('nickel', 'nickel'), th = cue('nickel', 'thick');
  if (f < ea - 5) return (
    <Stage top="#FF7A9C" bottom="#6B163A" light="#FFE3EC" rays><Head y={140} size={130}>tiny differences</Head>
      <S><Helix x1={60} y1={600} x2={1020} y2={600} amp={74} per={320} ph={0.4} w={20} mark={(i) => f > di && i === 12} /><Helix x1={60} y1={1010} x2={1020} y2={1010} amp={74} per={320} ph={0.4} w={20} a={TEAL} b={ORG} mark={(i) => f > di && i === 12} />{f > di && <g><circle cx={504} cy={805} r={1} /><path d="M 504 700 V 910" stroke={INK} strokeWidth={30} strokeLinecap="round" /><path d="M 504 700 V 910" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeDasharray="24 24" /><circle cx={504} cy={600} r={110 + Math.sin(f / 3) * 6} fill="none" stroke={RED} strokeWidth={16} /><circle cx={504} cy={1010} r={110 + Math.sin(f / 3) * 6} fill="none" stroke={RED} strokeWidth={16} /></g>}
        {f > st0 - 6 && <Person x={880} y={1400} s={1.1 * sp(f, st0 - 6, 11)} i={2} arms={0.4} />}</S>
      {f > cue('nickel', 'you') - 4 && <Pill text="you" x={160} y={760} at={cue('nickel', 'you') - 4} bg={PINK} size={66} />}{f > st0 - 4 && <Pill text="some stranger" x={260} y={1200} at={st0 - 4} bg={TEAL} size={60} />}
    </Stage>);
  const z = lerp(f, th - 8, th + 8, 0, 1);
  return (
    <Stage top="#3B62D9" bottom="#101F57" light="#DDE6FF" rays><Head y={140} size={112} at={ea - 5}>in each cell:</Head>{f > ni - 5 && <Head y={260} size={200} color={YEL} at={ni - 5}>1 NICKEL</Head>}
      <S>{f < ni - 5 ? <Cell x={540} y={880} s={3 * sp(f, ea - 5, 11)} f={f} mood="wow" /> : z < 0.3 ? <Coin x={540} y={880} s={2.7 * sp(f, ni - 5, 10)} txt="5¢" rot={Math.sin(f / 5) * 8} /> : <g><CoinEdge x={450} y={880} w={620} h={170} /><Ruler x1={850} y1={795} x2={850} y2={965} p={lin(f, th, th + 10, 0, 1)} /></g>}</S>
      {f > th && <><Pill text="this thick" x={540} y={1130} at={th} bg={PINK} size={70} /><Pill text="2 mm" x={945} y={880} at={th + 4} bg={YEL} color={INK} size={54} /></>}
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const on = cue('end', 'One'), so = cue('end', 'And', 1), yo = cue('end', "you're");
  if (f < so - 5) return (
    <Stage top="#12A36B" bottom="#06382F" light="#E2FFD9" rays><Head y={140} size={f < on - 4 ? 170 : 130} at={f < on - 4 ? 0 : on - 4}>{f < on - 4 ? '6½ FEET' : 'and 1 NICKEL'}</Head>
      <S><Helix x1={330} y1={1340} x2={330} y2={420} amp={92} per={330} ph={f / 7} p={lerp(f, 0, 20, 0.2, 1)} w={24} />{f > on - 4 && <Coin x={780} y={880} s={1.9 * sp(f, cue('end', 'nickel') - 4, 9)} txt="5¢" rot={Math.sin(f / 5) * 8} />}</S>{f > cue('end', 'instructions') - 3 && f < on - 4 && <Pill text="how to build you" x={740} y={900} at={cue('end', 'instructions') - 3} bg={PINK} size={54} />}</Stage>);
  const k = sp(f, yo - 5, 9);
  return (
    <Stage top="#7A3BE0" bottom="#22104F" light="#FFD1F5" rays><S>{Array.from({length: 9}, (_, i) => <g key={i} transform={`rotate(${i * 40 + f * 0.8} 540 900)`}><Helix x1={540} y1={600} x2={540} y2={520 - 90 * k} amp={34} per={130} ph={f / 5} w={12} /></g>)}<circle cx={540} cy={900} r={330 * k} fill={YEL} opacity={0.25} /></S>
      <Huh mood="laughing" x={540} y={560} h={680} at={so - 5} /><Head y={140} size={f < yo - 5 ? 130 : 160} color={f < yo - 5 ? '#fff' : YEL} at={f < yo - 5 ? so - 5 : yo - 5}>{f < yo - 5 ? 'and somehow...' : "YOU'RE YOU"}</Head>
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook}, cell: {hue: TEAL, C: CellScene}, ball: {hue: ORG, C: Ball}, coil: {hue: PINK, C: Coil}, catch: {hue: ORG, C: Catch}, count: {hue: SKY, C: CountScene},
  pluto: {hue: PINK, C: PlutoScene}, light: {hue: ORG, C: LightScene}, weigh: {hue: SKY, C: Weigh}, nickel: {hue: SKY, C: Nickel}, end: {hue: TEAL, C: End},
};
