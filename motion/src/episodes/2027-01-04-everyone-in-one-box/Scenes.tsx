import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, Tag, sp, lerp, lin, label} from '../../stage';
import {Person, PeopleCube, HeadDot, Ruler} from '../../people';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Everyone alive in one box. Sources and the maths behind every number: research.md. The tower and hair scenes are drawn to scale.
export const title = 'how big a box fits everyone?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const bx = cue('hook', 'box'), em = cue('hook', 'embarrassingly'), sm = cue('hook', 'small');
  const z = lerp(f, em - 2, sm + 6, 1, 0.3); const size = 400 * z; const land = 1 + 0.06 * Math.max(0, Math.sin((f - bx) / 2)) * Math.max(0, 1 - (f - bx) / 14);
  return (
    <Stage top="#6A3BE0" bottom="#1B0B4A" light="#FFD1F5" floor={1290} rays>
      <Head y={140} size={118} at={-30}>EVERYONE ALIVE</Head>
      <Head y={262} size={f < em ? 180 : 165} color={YEL} at={f < em ? -30 : em - 3}>{f < em ? '1 BOX' : 'TINY BOX'}</Head>
      <S>
        <ellipse cx={540} cy={1262} rx={size * 1.05} ry={size * 0.36} fill="#00000050" />
        <PeopleCube x={540} y={1300 - 0 * z} s={size * land} n={5} jig={f / 4} tape={f >= bx + 2} />
        {f < bx + 12 && Array.from({length: 34}, (_, i) => { const t = (f + 16 - i * 1.7) / 20; if (t < 0 || t > 1) return null; const side = i % 2 ? 1 : -1; const x0 = 540 + side * (520 + random('hx' + i) * 200), y0 = 700 + random('hy' + i) * 500; const tx = 540 + (random('ht' + i) - 0.5) * 340, ty = 760;
          return <g key={i} opacity={t > 0.93 ? 0 : 1}><Person x={x0 + (tx - x0) * t} y={y0 + (ty - y0) * t - Math.sin(t * Math.PI) * 330} s={0.62 - 0.22 * t} i={i} arms={1} walk={f + i} rot={t * 380 * side} /></g>; })}
      </S>
      {f >= em - 2 && <><Huh mood="laughing" x={820} y={870} h={400} at={em} /><Pill text="8 billion people in here" x={420} y={1385} at={sm - 4} bg={PINK} size={54} /></>}
    </Stage>
  );
};

const TX = [[-106.6, 32], [-103, 32], [-103, 36.5], [-100, 36.5], [-100, 34.6], [-97.5, 33.9], [-95.5, 33.9], [-94, 33.5], [-94, 31], [-93.7, 29.7], [-95.2, 29], [-97.2, 27.7], [-97.2, 25.9], [-99.1, 26.4], [-100.6, 28.6], [-101.5, 29.8], [-102.8, 29.7], [-103.2, 29], [-104.6, 29.7], [-105.2, 30.9]];
const US = [[-124.6, 48.4], [-123, 48.9], [-95.2, 49], [-89.6, 48], [-88, 48.2], [-84.6, 46.4], [-86.2, 44], [-86.8, 41.8], [-85, 45.7], [-83.4, 45.1], [-82.5, 42.9], [-83, 41.6], [-79, 42.8], [-79, 43.4], [-76.3, 43.6], [-75, 45], [-71.4, 45.1], [-69, 47.4], [-67.8, 47], [-67, 44.8], [-70.6, 43], [-70.1, 41.7], [-74, 40.6], [-75.6, 37.5], [-75.8, 35.3], [-78, 33.9], [-81.2, 31.5], [-80.1, 26.8], [-80.6, 25.2], [-81.9, 26.4], [-82.8, 28.8], [-84.2, 30], [-88, 30.3], [-89.5, 29.2], [-91, 29.4], [-94, 29.7], [-97.2, 27.7], [-97.2, 25.9], [-99.1, 26.4], [-101.5, 29.8], [-103.2, 29], [-104.6, 29.7], [-106.6, 31.8], [-111, 31.3], [-114.8, 32.5], [-117.1, 32.5], [-118.5, 34], [-120.6, 34.6], [-122.4, 37.2], [-124.3, 40.3], [-124, 44]];
const shape = (P: number[][], cx: number, cy: number, k: number) => { const la = (Math.min(...P.map((p) => p[1])) + Math.max(...P.map((p) => p[1]))) / 2, lo = (Math.min(...P.map((p) => p[0])) + Math.max(...P.map((p) => p[0]))) / 2, q = Math.cos(la * 0.01745); return 'M ' + P.map((p) => `${(cx + (p[0] - lo) * q * k).toFixed(1)} ${(cy - (p[1] - la) * k).toFixed(1)}`).join(' L ') + ' Z'; };
const Guess: React.FC = () => {
  const f = useCurrentFrame(); const how = cue('guess', 'So'), c = cue('guess', 'city'), s = cue('guess', 'state'), w = cue('guess', 'country');
  if (f < how - 4) return (
    <Stage top="#13A89A" bottom="#07404A" light="#CFFFF5">
      <Head y={150} size={200} color={YEL}>8 BILLION</Head>
      <S>{Array.from({length: 42}, (_, i) => { const r = Math.floor(i / 7), q = i % 7; const k = sp(f, r * 1.5 + q * 0.5, 13); return <Person key={i} x={105 + q * 145 + (r % 2 ? 40 : -10)} y={620 + r * 150 + (1 - k) * 300} s={0.92} i={i + 3} arms={(i * 7) % 3 === 0 ? 1 : 0} walk={Math.sin(f / 5 + i) * 0.35} />; })}</S>
    </Stage>
  );
  const step = f >= w - 7 ? 3 : f >= s - 5 ? 2 : f >= c - 5 ? 1 : 0; const at = [how - 4, c - 5, s - 5, w - 7][step];
  const col = ['#3157C9', '#3157C9', '#D9622B', '#2E9E5B'][step], dk = ['#101F57', '#101F57', '#5A1D12', '#0C3B2A'][step]; const k = sp(f, at, 11);
  return (
    <Stage top={col} bottom={dk} light="#FFF4D0" rays>
      <Head y={160} size={150} at={at}>{['how big?', 'a CITY?', 'a STATE?', 'a COUNTRY?'][step]}</Head>
      <S>
        <g transform={`translate(540 850) scale(${k})`}>
          {step === 1 && [[-330, 300, 150], [-190, 470, 130], [-60, 620, 150], [90, 400, 130], [220, 540, 120]].map(([x, h, wd], i) => <g key={i}><rect x={x} y={330 - h} width={wd} height={h} fill={['#8FB4FF', '#6E8BE8', '#BFD4FF', '#6E8BE8', '#8FB4FF'][i]} {...st} />{Array.from({length: Math.floor(h / 70) * 2}, (_, q) => <rect key={q} x={x + 24 + (q % 2) * (wd - 74)} y={355 - h + Math.floor(q / 2) * 66} width={28} height={36} fill={random('ww' + i + q) > 0.35 ? YEL : '#33479A'} />)}</g>)}
          {step === 2 && <><path d={shape(TX, 0, 0, 62)} fill="#FFD08A" {...st} strokeWidth={14} /><path d="M 0 -95 L 26 -28 L 98 -26 L 42 18 L 62 88 L 0 48 L -62 88 L -42 18 L -98 -26 L -26 -28 Z" transform="translate(40 -10)" fill={RED} {...st} /></>}
          {step === 3 && <path d={shape(US, 0, 0, 18.6)} fill="#BFF0C8" {...st} strokeWidth={14} />}
          {step > 0 && <rect x={-455} y={-390} width={910} height={780} rx={20} fill="none" stroke={YEL} strokeWidth={14} strokeDasharray="44 30" strokeDashoffset={-f * 2.4} />}
          {step === 0 && <g><rect x={-300} y={-300} width={600} height={600} rx={24} fill="#00000030" stroke={YEL} strokeWidth={16} strokeDasharray="44 30" strokeDashoffset={-f * 2.4} /><text y={150} textAnchor="middle" fontFamily="B8" fontSize={430} fill="#fff" stroke={INK} strokeWidth={22} paintOrder="stroke">?</text></g>}
        </g>
      </S>
      <Huh mood={step === 3 ? 'shocked' : 'thinking'} x={880} y={1150} h={270} at={how - 4} />
    </Stage>
  );
};

const Box: React.FC = () => {
  const f = useCurrentFrame(); const pk = cue('box', 'Pack'), gp = cue('box', 'gaps'), cu = cue('box', 'cube'), hf = cue('box', 'half');
  if (f < pk - 3) return <Stage top="#C2274B" bottom="#4A0B22" light="#FFD0D8" rays><Stamp text="NOPE" x={540} y={760} at={0} size={300} /><Huh mood="laughing" x={540} y={1040} h={360} at={2} /></Stage>;
  if (f < cu - 6) { const g = lerp(f, pk + 4, gp + 4, 1.5, 1); return (
    <Stage top="#2A3FA8" bottom="#0E1642" light="#BFD4FF">
      <Head y={160} size={150} color={YEL} at={pk - 3}>no gaps</Head>
      <S>{Array.from({length: 49}, (_, i) => { const c = i % 7 - 3, r = Math.floor(i / 7) - 3; return <g key={i} transform={`translate(${540 + c * 98 * g} ${850 + r * 98 * g}) scale(1.09)`}><HeadDot i={i} /></g>; })}
        {[[-1, 0], [1, 0], [0, -1], [0, 1]].map(([a, b], i) => <g key={i} transform={`translate(${540 + a * (425 + 40 * Math.sin(f / 3))} ${850 + b * (425 + 40 * Math.sin(f / 3))}) rotate(${[0, 180, 90, 270][i]})`} opacity={lin(f, pk, pk + 6, 0, 1)}><path d="M -50 0 H 40 M 10 -34 L 48 0 L 10 34" fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" strokeLinejoin="round" /><path d="M -50 0 H 40 M 10 -34 L 48 0 L 10 34" fill="none" stroke={PINK} strokeWidth={22} strokeLinecap="round" strokeLinejoin="round" /></g>)}</S>
    </Stage>); }
  const s = 410 * sp(f, cu - 6, 11); const x = 540, y = 1290; const p = lerp(f, hf - 5, hf + 7, 0, 1), p2 = lerp(f, hf + 2, hf + 14, 0, 1);
  return (
    <Stage top="#F0A03C" bottom="#7A3212" light="#FFF3C8" rays>
      <Head y={150} size={190} at={hf - 4} color="#fff">½ MILE</Head>
      <Tag x={540} y={400} at={hf + 6} size={60}>on every side</Tag>
      <S><ellipse cx={540} cy={1260} rx={420} ry={130} fill="#00000040" /><PeopleCube x={x} y={y} s={s} n={6} jig={f / 5} />
        {p > 0.02 && <Ruler x1={x + 36} y1={y + 58} x2={x + 36 + 0.87 * 410} y2={y + 58 - 0.4 * 410} p={p} />}{p > 0.02 && <Ruler x1={x - 36} y1={y + 58} x2={x - 36 - 0.87 * 410} y2={y + 58 - 0.4 * 410} p={p} />}{p2 > 0.02 && <Ruler x1={x + 0.87 * 410 + 62} y1={y - 0.4 * 410} x2={x + 0.87 * 410 + 62} y2={y - 1.4 * 410} p={p2} />}</S>
    </Stage>
  );
};

/** Burj Khalifa silhouette, 760 px tall = 2,717 ft; the box is 738 px = 2,640 ft. Same scale. */
const Burj: React.FC<{x: number; y: number; k: number}> = ({x, y, k}) => (
  <g transform={`translate(${x} ${y}) scale(1 ${k})`}>
    <path d="M -78 0 V -150 H -62 V -270 H -48 V -390 H -36 V -490 H -24 V -580 H -13 V -650 H -6 V -760 H 6 V -650 H 13 V -540 H 24 V -440 H 36 V -330 H 48 V -210 H 62 V -90 H 78 V 0 Z" fill="#CFE0F2" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {Array.from({length: 15}, (_, i) => <path key={i} d={`M ${-66 + i * 3.4} ${-30 - i * 38} H ${66 - i * 3.6}`} stroke="#7FA3C8" strokeWidth={5} />)}<path d="M 0 -20 V -640" stroke="#7FA3C8" strokeWidth={5} />
  </g>
);
const Tower: React.FC = () => {
  const f = useCurrentFrame(); const sh = cue('tower', 'shorter'), tb = cue('tower', 'tallest'); const g = 1330; const up = sp(f, 2, 13), b = sp(f, sh - 8, 13);
  return (
    <Stage top="#5BC0F0" bottom="#F7D9A0" light="#FFFFFF">
      <S>
        {[0, 1, 2].map((i) => <g key={i} transform={`translate(${((i * 420 + f * 0.8) % 1300) - 100} ${470 + i * 70})`} fill="#ffffffcc"><circle r={46} /><circle cx={54} cy={10} r={36} /><circle cx={-52} cy={12} r={32} /></g>)}
        <rect x={-20} y={g} width={1120} height={620} fill="#D9A866" {...st} />
        {[90, 260, 640, 760].map((x, i) => <path key={i} d={`M ${x - 40} ${g + 70 + i * 14} q 40 -22 90 0`} stroke="#B9854A" strokeWidth={8} fill="none" />)}
        <g transform={`translate(45 ${g}) scale(${up})`}>
          <rect x={0} y={-738} width={738} height={738} fill="#2C2350" />
          {Array.from({length: 100}, (_, i) => <g key={i} transform={`translate(${(i % 10 + 0.5) * 73.8} ${-738 + (Math.floor(i / 10) + 0.5) * 73.8 + Math.sin(f / 5 + i * 1.7) * 2.5}) scale(0.8)`}><HeadDot i={i} /></g>)}
          <rect x={8} y={-730} width={722} height={722} fill="none" stroke="#D9A05B" strokeWidth={26} /><rect x={0} y={-738} width={738} height={738} fill="none" stroke={INK} strokeWidth={10} />
        </g>
        {f > sh - 9 && <Burj x={920} y={g} k={b} />}
        {f > tb - 2 && <path d={`M 40 ${g - 738} H 1050`} stroke={RED} strokeWidth={8} strokeDasharray="26 18" />}
      </S>
      <Head y={140} size={118}>all of us</Head>
      <Head y={262} size={112} color={YEL} at={sh - 4}>still shorter</Head>
      <Pill text="2,640 ft" x={414} y={1392} at={sh - 2} bg={PINK} size={56} /><Pill text="2,717 ft" x={905} y={1392} at={tb} bg={CREAM} color={INK} size={56} />
      <Tag x={885} y={520} at={tb + 5} size={42} color="#fff">Burj Khalifa</Tag>
    </Stage>
  );
};

const RIM = 420, FLOOR = 1290; // one mile deep = 870 px, so the half-mile box is 435 px
const WALL_L = `M -20 ${RIM} H 130 L 150 520 H 190 L 205 640 H 245 L 262 790 H 300 L 312 ${FLOOR} V 1960 H -20 Z`, WALL_R = `M 1100 ${RIM - 14} H 948 L 930 530 H 890 L 874 650 H 836 L 818 800 H 782 L 768 ${FLOOR} V 1960 H 1100 Z`;
const Canyon: React.FC = () => {
  const f = useCurrentFrame(); const gr = cue('canyon', 'Grand'), rm = cue('canyon', 'rim'), e = cue('canyon', 'eight'), up = cue('canyon', 'up');
  const sky = <><rect x={-20} y={0} width={1120} height={1960} fill="url(#csky)" /><defs><linearGradient id="csky" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stopColor="#FF9A5A" /><stop offset="0.4" stopColor="#FFD79A" /><stop offset="1" stopColor="#B4522E" /></linearGradient></defs></>;
  if (f < e - 12) { const fall = Math.min(1, Math.max(0, (f - 3) / Math.max(1, gr + 8 - 3))); const y = -100 + (FLOOR + 100) * fall * fall; const hit = gr + 8; const sq = f >= hit ? 1 - 0.1 * Math.max(0, 1 - (f - hit) / 7) : 1;
    return (
      <Stage top="#FF9A5A" bottom="#5A1F12">
        <S>{sky}
          <path d="M 240 600 L 400 560 L 560 610 L 720 565 L 860 620 V 1400 H 240 Z" fill="#D98A5A" opacity={0.6} />
          <g transform={`translate(540 ${y}) scale(${2 - sq} ${sq})`}><rect x={-217} y={-435} width={434} height={435} fill="#2C2350" />{Array.from({length: 36}, (_, i) => <g key={i} transform={`translate(${-217 + (i % 6 + 0.5) * 72.4} ${-435 + (Math.floor(i / 6) + 0.5) * 72.4}) scale(0.78)`}><HeadDot i={i} /></g>)}<rect x={-209} y={-427} width={418} height={419} fill="none" stroke="#D9A05B" strokeWidth={20} /><rect x={-217} y={-435} width={434} height={435} fill="none" stroke={INK} strokeWidth={10} /></g>
          {[[WALL_L, 'l'], [WALL_R, 'r']].map(([d, id]) => <g key={id}><clipPath id={'w' + id}><path d={d} /></clipPath><path d={d} fill="#C8623A" />{['#E08A54', '#B24E30', '#D97845', '#9C3F2A', '#C8623A', '#8A3626', '#73301F'].map((c, i) => <rect key={i} x={-20} y={[400, 520, 640, 790, 930, 1080, 1290][i]} width={1120} height={[120, 120, 150, 140, 150, 210, 700][i]} fill={c} clipPath={`url(#w${id})`} />)}<path d={d} fill="none" stroke={INK} strokeWidth={11} strokeLinejoin="round" /></g>)}
          <rect x={300} y={FLOOR} width={480} height={700} fill="#73301F" /><path d={`M 300 ${FLOOR} H 780`} stroke={INK} strokeWidth={11} /><path d={`M 312 ${FLOOR + 22} q 40 -16 80 0 t 80 0 t 80 0 t 80 0 t 80 0 t 56 0`} stroke="#58C4E8" strokeWidth={16} fill="none" />
          {f >= hit && Array.from({length: 10}, (_, i) => { const t = (f - hit) / 16; return t < 1 ? <circle key={i} cx={540 + (i - 4.5) * 50 * (1 + t)} cy={FLOOR - 20 - Math.sin(t * 3) * 60} r={34 * (1 - t)} fill="#F2C79A" stroke={INK} strokeWidth={4} /> : null; })}
          {f >= rm - 14 && <path d={`M 130 ${RIM} H ${lin(f, rm - 14, rm, 130, 950)}`} stroke={YEL} strokeWidth={12} strokeDasharray="30 20" />}
        </S>
        <Head y={150} size={122}>Grand Canyon</Head>
        <Tag x={540} y={RIM - 50} at={rm - 4} size={70}>the rim</Tag>
        {f >= rm - 2 && <S><Ruler x1={540} y1={RIM + 40} x2={540} y2={FLOOR - 470} p={lerp(f, rm - 2, rm + 8, 0, 1)} color={PINK} /></S>}
      </Stage>); }
  const p = lin(f, e - 8, up + 4, 0, 1); const n = 26, rows = 24;
  return (
    <Stage top="#FF9A5A" bottom="#5A1F12">
      <S>{sky}
        <clipPath id="big"><path d="M 60 470 L 160 700 L 230 860 L 330 1080 L 430 1330 H 650 L 750 1080 L 850 860 L 920 700 L 1020 470 Z" /></clipPath>
        <path d="M -20 470 H 60 L 160 700 L 230 860 L 330 1080 L 430 1330 H 650 L 750 1080 L 850 860 L 920 700 L 1020 470 H 1100 V 1960 H -20 Z" fill="#B24E30" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
        {[600, 760, 930, 1120].map((y, i) => <g key={y} stroke="#8A3626" strokeWidth={16}><path d={`M -20 ${y} H ${[100, 170, 245, 330][i]} M 1100 ${y} H ${[980, 910, 835, 750][i]}`} /></g>)}
        <g clipPath="url(#big)">{Array.from({length: n * rows}, (_, i) => { const r = Math.floor(i / n), c = i % n; const born = r / rows; if (p < born) return null; const d = Math.max(0, 1 - (p - born) * 14); const x = 40 + c * 39, y = 1330 - (r + 1) * 36 - d * 160; return <g key={i}><rect x={x} y={y} width={36} height={33} fill={['#FFD23F', '#FF5C8A', '#2EC4B6', '#7FB2FF', '#FF8A3D'][(i * 7 + r) % 5]} stroke={INK} strokeWidth={4} /></g>; })}</g>
      </S>
      <Head y={140} size={185} color={YEL} at={e - 12}>× {(Math.round(lin(f, e - 6, e + 16, 0, 80)) * 100).toLocaleString('en-US')}</Head>
      <Pill text="boxes to fill it" x={540} y={1395} at={e} bg={PINK} size={58} />
    </Stage>
  );
};

const Ocean: React.FC = () => {
  const f = useCurrentFrame(); const oc = cue('ocean', 'ocean'), ri = cue('ocean', 'rises'), ff = cue('ocean', 'fiftieth'), hr = cue('ocean', 'hair');
  const wave = (y: number, a: number, k: number, ph: number) => 'M -20 ' + y + ' ' + Array.from({length: 29}, (_, i) => `L ${i * 40 - 20} ${(y + Math.sin(i * k + ph) * a).toFixed(1)}`).join(' ') + ' V 1960 H -20 Z';
  if (f < ri - 6) { const hit = oc - 2; const t = Math.min(1.35, f / Math.max(1, hit)); const y = 380 + 560 * t * t + (f > hit ? (f - hit) * 9 : 0);
    return (
      <Stage top="#8FE0FF" bottom="#0A4A8A" light="#FFFFFF">
        <S><circle cx={880} cy={330} r={90} fill={YEL} {...st} /><path d={wave(840, 18, 0.55, f / 7)} fill="#3FA9E8" {...st} />
          <g transform={`rotate(${f * 3} 540 ${y - 180})`}><PeopleCube x={540} y={y} s={250} n={4} jig={f / 3} /></g>
          <path d={wave(960, 22, 0.42, -f / 6)} fill="#1F7FD0" {...st} />
          {f > hit && Array.from({length: 26}, (_, i) => { const q = (f - hit) / 26, a = -Math.PI * (0.12 + 0.76 * random('sp' + i)), v = 380 + random('sv' + i) * 520; const X = 540 + Math.cos(a) * v * q, Y = 940 + Math.sin(a) * v * q * 1.5 + 900 * q * q; return <circle key={i} cx={X} cy={Y} r={12 + random('sr' + i) * 26} fill="#DFF6FF" stroke={INK} strokeWidth={6} />; })}
          <path d={wave(1130, 24, 0.36, f / 5)} fill="#1560AE" {...st} /></S>
        <Head y={150} size={170} color="#fff">SPLASH</Head>
      </Stage>); }
  // the hair is 700 px thick here, so one fiftieth is 14 px: true to scale
  const T = 460, H = 700; const p = sp(f, ri - 4, 14); const o = lin(f, ff - 3, ff + 6, 0, 1);
  return (
    <Stage top="#0F7C8C" bottom="#052B3A" light="#BFFFF6">
      <Head y={140} size={118} at={ri - 6}>sea level goes up</Head>
      <S><g transform={`translate(0 ${(1 - p) * 900})`}>
        <rect x={-30} y={T} width={820} height={H} fill="#8A5A34" stroke={INK} strokeWidth={12} />
        {Array.from({length: 7}, (_, i) => <path key={i} d={`M ${-10 + i * 118} ${T + 6} q 60 ${H / 2} 0 ${H - 12}`} fill="none" stroke="#6B4224" strokeWidth={10} />)}<rect x={-30} y={T + 70} width={820} height={110} fill="#ffffff24" /><ellipse cx={790} cy={T + H / 2} rx={70} ry={H / 2} fill="#B07A4A" stroke={INK} strokeWidth={12} /><ellipse cx={790} cy={T + H / 2} rx={22} ry={H / 6} fill="#6B4224" /></g>
        <rect x={0} y={T + H - 14} width={1080 * o} height={14} fill={YEL} /><rect x={0} y={T + H} width={1080} height={800} fill="#2A9BE0" opacity={p} /><path d={`M 0 ${T + H} H 1080`} stroke={INK} strokeWidth={5} />
      </S>
      <Tag x={380} y={T + 280} at={ri + 4} size={92} color="#fff">one hair</Tag><Tag x={380} y={T + 370} at={hr - 6} size={52}>magnified</Tag>
      <S>{f > ff && <g><path d={`M 940 ${T + H - 330} V ${T + H - 50}`} stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d={`M 940 ${T + H - 330} V ${T + H - 50} M 900 ${T + H - 95} L 940 ${T + H - 48} L 980 ${T + H - 95}`} stroke={YEL} strokeWidth={18} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>}</S>
      <Tag x={935} y={T + H - 390} at={ff} size={74}>1/50</Tag>
      <Pill text="that thin yellow line = all of us" x={540} y={1290} at={hr - 4} bg={PINK} size={54} />
    </Stage>
  );
};

const Line: React.FC = () => {
  const f = useCurrentFrame(); const on = cue('line', 'One'), se = cue('line', 'second'), th = cue('line', 'two'), yr = cue('line', 'years'); const sp0 = 5.2; const late = f >= th - 6;
  return (
    <Stage top={late ? '#B8336A' : '#1E8F5E'} bottom={late ? '#3D0A2C' : '#083B2A'} light="#FFF6D0" floor={1240}>
      {!late ? <Head y={150} size={150} color={YEL} at={on - 4}>1 per second</Head> : <Head y={135} size={230} color={YEL} at={th - 6}>{Math.round(lin(f, th - 4, yr, 0, 260))}</Head>}
      {late && <Tag x={540} y={400} at={yr - 5} size={84} color="#fff">years of loading</Tag>}
      <S>
        <ellipse cx={800} cy={1262} rx={330} ry={70} fill="#00000040" />
        <PeopleCube x={800} y={1300} s={300} n={5} fill={late ? 0.4 : 0.2} jig={f / 5} />
        <g transform="translate(560 1255)"><path d="M -20 0 L 210 -560" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M -20 0 L 210 -560" stroke="#D9A05B" strokeWidth={24} strokeLinecap="round" />{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-30 + i * 25} ${-50 - i * 61} h 52`} stroke={INK} strokeWidth={14} strokeLinecap="round" />)}</g>
        {Array.from({length: 13}, (_, i) => { const x = ((f * sp0 + i * 105) % 1365) - 120; if (x < 560) return <Person key={i} x={x} y={1290} s={1.15} i={i + 40} walk={f / 3 + i} />; const t = Math.min(1, (x - 560) / 330); return t < 1 ? <Person key={i} x={560 + 215 * t} y={1270 - 570 * t} s={1.15 - 0.35 * t} i={i + 40} walk={f / 2 + i} /> : (x - 890) ** 2 / 45 > 190 ? null : <Person key={i} x={775 + (x - 890) * 0.3} y={700 + (x - 890) ** 2 / 45} s={0.75} i={i + 40} arms={1} rot={(x - 890) * 2} />; })}
      </S>
      <Pill text={late ? 'bring snacks' : 'next!'} x={300} y={late ? 1390 : 960} at={late ? yr + 2 : se - 4} bg={PINK} size={60} />
      {late && <Huh mood="shocked" x={190} y={700} h={300} at={yr - 4} />}
    </Stage>
  );
};

const Babies: React.FC = () => {
  const f = useCurrentFrame(); const fo = cue('babies', 'four'), ba = cue('babies', 'babies'), tw = cue('babies', 'two'), so = cue('babies', 'So'), lo = cue('babies', 'longer');
  if (f < so - 5) return (
    <Stage top="#FF8FB3" bottom="#7A1F5A" light="#FFF0F6" rays>
      <Head y={140} size={118}>every second</Head>
      <S>
        {[0, 1, 2, 3].map((i) => { const k = sp(f, 3 + i * Math.max(3, fo / 4), 9); return <g key={i} transform={`translate(${165 + i * 250} ${660 - Math.abs(Math.sin((f + i * 5) / 6)) * 26}) scale(${k * 1.25})`}><path d="M -70 90 Q -76 10 0 8 Q 76 10 70 90 Q 0 130 -70 90 Z" fill={[SKY, YEL, TEAL, ORG][i]} {...st} /><circle cy={-34} r={62} fill={['#F3BF95', '#8D5A3C', '#E8B48C', '#C98A5E'][i]} {...st} /><path d="M -6 -96 q 14 -30 26 -8" fill="none" {...st} /><circle cx={-22} cy={-34} r={8} fill={INK} /><circle cx={22} cy={-34} r={8} fill={INK} /><circle cy={-8} r={17} fill={PINK} stroke={INK} strokeWidth={6} /></g>; })}
        {[0, 1].map((i) => { const k = sp(f, tw - 3 + i * 3, 12); const fl = lin(f, tw, tw + 40, 0, 60); return <g key={i} opacity={k}><g transform={`translate(${380 + i * 320} ${1275 - fl}) scale(1.05)`}><ellipse cy={-245} rx={44} ry={13} fill="none" stroke={INK} strokeWidth={20} /><ellipse cy={-245} rx={44} ry={13} fill="none" stroke={YEL} strokeWidth={10} /><path d="M -30 -120 Q -120 -190 -130 -90 Q -90 -70 -30 -86 Z M 30 -120 Q 120 -190 130 -90 Q 90 -70 30 -86 Z" fill="#fff" {...st} /><Person x={0} y={0} s={1} i={i + 71} /></g></g>; })}
      </S>
      <Pill text="+4 born" x={540} y={855} at={ba} bg={TEAL} color={INK} size={68} /><Pill text="−2 leave us" x={540} y={1385} at={tw + 4} bg={CREAM} color={INK} size={62} />
    </Stage>
  );
  const grow = lin(f, so - 5, lo + 26, 0.12, 1); const R = 7, C = 11; const N = Math.floor(R * C * grow);
  return (
    <Stage top="#3B2FA0" bottom="#120A3C" light="#FFC9F2">
      <Head y={135} size={105} at={so - 5}>+4 −2 −1 = <span style={{color: YEL}}>+1</span></Head>
      <Tag x={540} y={300} at={lo - 8} size={62} color="#fff">1 more in line, every second</Tag>
      <S>{Array.from({length: N}, (_, j) => N - 1 - j).sort((a, b) => Math.floor(a / C) - Math.floor(b / C)).map((i) => { const r = Math.floor(i / C), q = i % C; const row = R - 1 - r; const c = r % 2 ? C - 1 - q : q; const sc = 0.95 - r * 0.075; const y = 1385 - r * 135; const w = 1000 - r * 40; return <Person key={i} x={540 - w / 2 + (c + 0.5) * (w / C) + Math.sin(f / 7 + i) * 3} y={y} s={sc * sp(f, so - 5 + (i / (R * C)) * 0, 14)} i={i + 5} walk={f / 4 + i} flip={r % 2 === 1} />; })}</S>
    </Stage>
  );
};

const SugarCube: React.FC<{x: number; y: number; s: number; glow?: number}> = ({x, y, s, glow = 0}) => { const A = 0.87 * s, B = 0.4 * s; return <g transform={`translate(${x} ${y})`}>{glow > 0 && <circle cy={-s * 0.85} r={s * (1.5 + 0.12 * Math.sin(glow * 9))} fill="#FFF3B0" opacity={0.35} />}
  <path d={`M 0 0 L ${-A} ${-B} V ${-B - s} L 0 ${-s} Z`} fill="#D9DEEC" {...st} /><path d={`M 0 0 L ${A} ${-B} V ${-B - s} L 0 ${-s} Z`} fill="#F1F4FB" {...st} /><path d={`M 0 ${-s} L ${-A} ${-B - s} L 0 ${-2 * B - s} L ${A} ${-B - s} Z`} fill="#fff" {...st} />
  {Array.from({length: 16}, (_, i) => <rect key={i} x={(random('gx' + i) - 0.5) * A * 1.5} y={-s * 0.3 - random('gy' + i) * s * 0.75} width={s * 0.05} height={s * 0.05} fill="#B8C0D8" transform={`rotate(${i * 30})`} opacity={0} />)}
  <circle cx={-A * 0.32} cy={-s * 0.72} r={s * 0.04} fill={INK} /><circle cx={A * 0.32} cy={-s * 0.72} r={s * 0.04} fill={INK} /><path d={`M ${-s * 0.09} ${-s * 0.5} q ${s * 0.09} ${s * 0.09} ${s * 0.18} 0`} fill="none" stroke={INK} strokeWidth={Math.max(4, s * 0.03)} strokeLinecap="round" /></g>; };
const Atoms: React.FC = () => {
  const f = useCurrentFrame(); const sq = cue('atoms', 'Squeeze'), de = cue('atoms', 'dense'), ce = cue('atoms', 'center'), al = cue('atoms', 'All'), su = cue('atoms', 'sugar');
  if (f < de - 4) { const k = f < sq ? 1 : 1 - 0.3 * lin(f, sq, de - 4, 0, 1) - 0.03 * Math.sin(f * 1.6); const top = f < sq - 8 ? -200 : lerp(f, sq - 8, sq + 2, 250, 1290 - 1.8 * 380 * k + 6);
    return (
      <Stage top="#5A2A9C" bottom="#1C0940" light="#E9C9FF" floor={1240} rays>
        <S><g transform={`translate(540 1300) scale(${1 + (1 - k) * 0.35} ${k})`}><PeopleCube x={0} y={0} s={380} n={5} jig={f * (f > sq ? 1.2 : 0.2)} /></g>
          {f >= sq - 8 && <g transform={`translate(540 ${top})`}><rect x={-60} y={-900} width={120} height={860} fill="#8892B5" {...st} /><rect x={-400} y={-60} width={800} height={90} rx={16} fill="#C5CCE0" {...st} strokeWidth={12} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-380 + i * 90} 26 l 44 -82`} stroke={i % 2 ? INK : YEL} strokeWidth={26} />)}</g>}</S>
        <Head y={150} size={150} color={YEL}>{f < sq - 4 ? 'it gets weird' : 'SQUEEZE'}</Head>
      </Stage>); }
  if (f < al - 5) { const z = lerp(f, ce - 6, ce + 14, 1, 2.6); return (
    <Stage top="#0B1440" bottom="#03040F" light="#5AA9FF">
      <Stars n={60} /><Head y={150} size={118} at={de - 4}>the middle of</Head><Head y={270} size={138} color={YEL} at={de}>an atom</Head>
      <S><g transform="translate(540 880)">{[0, 60, 120].map((r) => <g key={r} transform={`rotate(${r})`}><ellipse rx={400 * (0.8 + z * 0.2)} ry={140 * (0.8 + z * 0.2)} fill="none" stroke={SKY} strokeWidth={9} opacity={1.2 - z * 0.3} /><circle cx={Math.cos(f / 7 + r) * 400 * (0.8 + z * 0.2)} cy={Math.sin(f / 7 + r) * 140 * (0.8 + z * 0.2)} r={22} fill={TEAL} stroke={INK} strokeWidth={6} opacity={1.2 - z * 0.3} /></g>)}
        <circle r={95 * z * 0.62} fill="#FFB45A" opacity={0.3} />{Array.from({length: 19}, (_, i) => { const ring = i === 0 ? 0 : i < 7 ? 1 : 2, a = ring === 1 ? i * 1.047 : i * 0.524; return <circle key={i} cx={Math.cos(a) * ring * 17 * z} cy={Math.sin(a) * ring * 17 * z} r={12.5 * z} fill={i % 2 ? RED : '#FFE9C8'} stroke={INK} strokeWidth={5} />; })}</g></S>
      <Pill text="packed super tight" x={540} y={1370} at={ce} bg={PINK} size={60} />
    </Stage>); }
  const s = f < su - 5 ? 380 * (1 - lerp(f, al - 5, su - 3, 0, 0.72)) : 130; const pop = sp(f, su - 5, 8);
  return (
    <Stage top="#E8743B" bottom="#5E1E14" light="#FFE9C8" rays>
      <Head y={150} size={140} at={al - 5}>all of us</Head>
      <S><path d="M 150 1250 Q 150 1390 540 1390 Q 930 1390 930 1250 Z" fill="#fff" {...st} strokeWidth={12} /><ellipse cx={540} cy={1250} rx={390} ry={90} fill="#F4F6FC" {...st} strokeWidth={12} /><ellipse cx={540} cy={1250} rx={270} ry={56} fill="#DCE2F0" />
        {f < su - 5 ? <PeopleCube x={540} y={1270} s={s} n={5} jig={f} /> : <><g transform={`translate(540 1270) scale(${pop})`}><SugarCube x={0} y={0} s={190} glow={f / 40} /></g>{Array.from({length: 12}, (_, i) => { const t = Math.min(1, (f - su + 5) / 14), a = i / 12 * 6.28; return <path key={i} d={`M ${540 + Math.cos(a) * (220 + t * 120)} ${1090 + Math.sin(a) * (220 + t * 120)} l ${Math.cos(a) * 60 * (1 - t)} ${Math.sin(a) * 60 * (1 - t)}`} stroke={YEL} strokeWidth={16} strokeLinecap="round" opacity={1 - t} />; })}</>}</S>
      <Head y={310} size={150} color={YEL} at={su - 4}>1 sugar cube</Head>
    </Stage>
  );
};

const Heavy: React.FC = () => {
  const f = useCurrentFrame(); const ov = cue('heavy', 'Over'), to = cue('heavy', 'tons'), lu = cue('heavy', 'luck'); const brk = to; const d = Math.max(0, f - brk); const drop = Math.min(700, d * d * 1.7); const sag = lerp(f, ov, brk, 0, 60); const shake = d > 0 && d < 14 ? Math.sin(f * 4) * (14 - d) : 0;
  const n = Math.round(lin(f, ov - 2, to + 2, 0, 400));
  return (
    <Stage top="#2E7FC2" bottom="#0B2750" light="#E3F3FF">
      <Head y={150} size={f < ov - 3 ? 150 : 148} color={f < ov - 3 ? '#fff' : YEL} at={f < ov - 3 ? 0 : ov - 3}>{f < ov - 3 ? '1 sugar cube' : <span style={{fontVariantNumeric: 'tabular-nums'}}>{n},000,000</span>}</Head>
      <Tag x={540} y={370} at={to - 6} size={96} color="#fff">tons</Tag>
      <S><g transform={`translate(${shake} 0)`}>
        <rect x={-20} y={1330} width={1120} height={700} fill="#7A4A2B" {...st} />
        {d > 6 && <path d="M 390 1330 L 440 1370 L 420 1420 L 540 1480 L 650 1415 L 640 1370 L 700 1330 Z" fill="#12081A" {...st} />}
        {d === 0 ? <><path d={`M 130 940 Q 540 ${940 + sag * 2} 950 940 V 990 Q 540 ${990 + sag * 2} 130 990 Z`} fill="#D9A05B" {...st} strokeWidth={12} />{[210, 870].map((x) => <rect key={x} x={x - 22} y={985} width={44} height={345} fill="#B5793C" {...st} />)}</>
          : <>{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * 205} ${960 + Math.min(280, d * 12)}) rotate(${k * -Math.min(38, d * 3.2)})`}><rect x={-205} y={-25} width={410} height={52} fill="#D9A05B" {...st} strokeWidth={12} /></g>)}{[210, 870].map((x, i) => <rect key={x} x={x - 22} y={985} width={44} height={345} fill="#B5793C" {...st} transform={`rotate(${(i ? 1 : -1) * Math.min(22, d * 2)} ${x} 1330)`} />)}</>}
        {drop < 660 && <SugarCube x={540} y={955 + sag + drop} s={170} />}
        {d > 4 && Array.from({length: 14}, (_, i) => { const t = (d - 4) / 24; return t < 1 ? <circle key={i} cx={540 + (i - 6.5) * 60 * (0.6 + t)} cy={1330 - Math.sin(t * 3.1) * (90 + random('du' + i) * 160)} r={(24 + random('dr' + i) * 26) * (1 - t)} fill="#E9D2B4" stroke={INK} strokeWidth={5} /> : null; })}
      </g></S>
      {f > lu - 8 && <Huh mood="shocked" x={860} y={980} h={340} at={lu - 8} />}
      <Pill text="oops" x={330} y={1130} at={lu - 2} bg={PINK} size={80} />
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const fb = cue('end', 'box'), wh = cue('end', "Who's"), su = cue('end', 'sugar'); const kick = Math.max(0, f - fb); const x = 760 + kick * kick * 1.6;
  return (
    <Stage top="#6A3BE0" bottom="#1B0B4A" light="#FFD1F5" floor={1290} rays>
      {f < wh - 3 ? <Head y={150} size={136}>forget the box</Head> : <><Head y={140} size={140} at={wh - 3}>who's got the</Head><Head y={275} size={150} color={YEL} at={su - 5}>sugar cube?</Head></>}
      <S>{x < 1700 && <g transform={`rotate(${kick * 4} ${x} 1100)`}><PeopleCube x={x - 60} y={1310} s={310} n={5} jig={f / 4} tape /></g>}
        <ellipse cx={430} cy={1345} rx={190} ry={40} fill="#00000050" />
        <g transform={`translate(${430 + Math.sin(f * 1.9) * (f > wh ? 4 : 0)} 1350)`}><SugarCube x={0} y={0} s={f < wh ? 150 : 150 + 40 * sp(f, wh, 9)} glow={f / 40} /></g>
        {f >= wh - 2 && [0, 1, 2].map((i) => { const k = sp(f, wh - 2 + i * 3, 12); return <Person key={i} x={[715, 845, 965][i] + (1 - k) * 400} y={1360 + i * 12} s={1.45 - i * 0.1} i={[43, 61, 12][i]} arms={i === 1 ? 1 : 0} walk={Math.sin(f / 4 + i) * 0.5} />; })}</S>
      <Pill text="not me" x={850} y={960} at={su} bg={PINK} size={60} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook}, guess: {hue: TEAL, C: Guess}, box: {hue: ORG, C: Box}, tower: {hue: SKY, C: Tower}, canyon: {hue: ORG, C: Canyon}, ocean: {hue: SKY, C: Ocean},
  line: {hue: TEAL, C: Line}, babies: {hue: PINK, C: Babies}, atoms: {hue: PINK, C: Atoms}, heavy: {hue: SKY, C: Heavy}, end: {hue: PINK, C: End},
};
