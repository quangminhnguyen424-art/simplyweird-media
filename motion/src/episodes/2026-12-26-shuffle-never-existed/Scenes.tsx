import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, Tag, sp, lerp, lin, label} from '../../stage';
import {makeCue} from '../../sync';
import timing from './timing.json';

// 52! card orders. Sources and the maths behind every number: research.md. The riffle in "seven" is a real simulated riffle (GSR model).
export const title = 'has your card shuffle ever existed?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const stroke = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const FELT = {top: '#1FA36B', bottom: '#0A3F33', light: '#D8FFE0'};

const SUIT = [
  'M 0 -34 C 12 -14 38 -4 34 16 C 31 32 12 32 5 20 L 12 38 H -12 L -5 20 C -12 32 -31 32 -34 16 C -38 -4 -12 -14 0 -34 Z', // spade
  'M 0 36 C -14 16 -38 4 -36 -14 C -34 -34 -8 -34 0 -14 C 8 -34 34 -34 36 -14 C 38 4 14 16 0 36 Z', // heart
  'M 0 -38 L 28 0 L 0 38 L -28 0 Z', // diamond
  'M 0 -36 A 17 17 0 0 1 14 -8 A 17 17 0 1 1 6 20 L 12 38 H -12 L -6 20 A 17 17 0 1 1 -14 -8 A 17 17 0 0 1 0 -36 Z', // club
];
const RANK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
/** One card, 180 x 252, centred. id 0..51 = suit * 13 + rank. */
const Card: React.FC<{x: number; y: number; s?: number; r?: number; id?: number; back?: boolean; sx?: number; txt?: string; tint?: string; o?: number}> = ({x, y, s = 1, r = 0, id = 0, back, sx = 1, txt, tint = '#fff', o = 1}) => {
  const su = Math.floor(id / 13) % 4, c = su === 1 || su === 2 ? '#E0263F' : '#1C1C36';
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * sx} ${s})`} opacity={o}>
      <rect x={-90} y={-126} width={180} height={252} rx={20} fill={back ? '#D7304F' : tint} stroke={INK} strokeWidth={7} />
      {back ? <g><rect x={-72} y={-108} width={144} height={216} rx={10} fill="none" stroke="#FFD9DF" strokeWidth={5} />{[-60, -20, 20, 60].map((q) => <path key={q} d={`M -44 ${q} L 0 ${q - 26} L 44 ${q} L 0 ${q + 26} Z`} fill="none" stroke="#FFD9DF" strokeWidth={5} />)}</g>
        : txt ? <text y={52} textAnchor="middle" fontFamily="B8" fontSize={170} fill={INK}>{txt}</text>
          : <g><text x={-56} y={-66} textAnchor="middle" fontFamily="B8" fontSize={RANK[id % 13] === '10' ? 50 : 62} fill={c}>{RANK[id % 13]}</text><path d={SUIT[su]} transform="translate(-56 -36) scale(0.5)" fill={c} /><path d={SUIT[su]} transform="translate(12 26) scale(1.45)" fill={c} /></g>}
    </g>
  );
};
/** Seeded shuffled order of 0..51 */
const order = (seed: string) => Array.from({length: 52}, (_, i) => i).sort((a, b) => random(seed + a) - random(seed + b));
const ORD = order('sw'), ORD2 = order('huh');

/** Cards springing in an arc from one hand to the other. */
const Cascade: React.FC<{t: number; x0: number; x1: number; y: number; s: number; h: number}> = ({t, x0, x1, y, s, h}) => (
  <>{Array.from({length: 22}, (_, i) => { const k = Math.min(1, Math.max(0, (t - i * 1.5) / 17)); return <Card key={i} x={x0 + (x1 - x0) * k} y={y - Math.sin(k * Math.PI) * h + (k < 1 ? -i * 1.5 : -(22 - i) * -1.5)} s={s} r={-16 + 32 * k + Math.sin(k * Math.PI) * 14} id={ORD[i]} back={k > 0.5 ? undefined : true} sx={Math.max(0.12, Math.abs(Math.cos(k * Math.PI)))} />; })}</>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const o = cue('hook', 'order'), nv = cue('hook', 'never');
  const fan = f >= o - 3;
  return (
    <Stage {...FELT} rays>
      <Head y={140} size={150} at={-30}>THIS ORDER</Head>
      <Head y={300} size={f < nv ? 136 : 146} color={YEL} at={f < nv ? -30 : nv - 3}>NEVER EXISTED</Head>
      <S>
        <ellipse cx={540} cy={1160} rx={430} ry={70} fill="#00000040" />
        {!fan ? <Cascade t={14 + f * Math.min(1, 38 / Math.max(1, o - 5))} x0={230} x1={850} y={1000} s={1.05} h={430} />
          : Array.from({length: 7}, (_, i) => { const k = sp(f, o - 3 + i * 1.2, 13); const a = (i - 3) * 9 * k; return <Card key={i} x={540 + Math.sin(a * Math.PI / 180) * 780} y={1610 - Math.cos(a * Math.PI / 180) * 780 + (1 - k) * 160 + Math.sin(f / 9 + i) * 6} s={1.42} r={a} id={ORD[i + 4]} />; })}
      </S>
      <Huh mood={f > nv ? 'shocked' : 'curious'} x={870} y={1110} h={290} at={-20} />
      <Stamp text="FIRST TIME EVER" x={400} y={1310} at={nv + 8} size={78} rot={-6} />
    </Stage>
  );
};

const Cross: React.FC<{at: number}> = ({at}) => { const f = useCurrentFrame(); if (f < at) return null; const d = (a: number) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - lin(f, a, a + 5, 0, 1)});
  return <S><g fill="none" strokeLinecap="round">{[INK, RED].map((c, i) => <g key={c} stroke={c} strokeWidth={i ? 44 : 70}><path d="M 240 480 L 840 1180" {...d(at)} /><path d="M 840 480 L 240 1180" {...d(at + 4)} /></g>)}</g></S>; };
const Ever: React.FC = () => {
  const f = useCurrentFrame(); const v = cue('ever', 'Vegas'), g = cue('ever', "grandma's"), o = cue('ever', 'once'), h = cue('ever', 'history');
  if (f < g - 5) return (
    <Stage top="#3A1178" bottom="#0E0630" light="#FF7BD5" floor={1210}>
      <Stars n={50} />
      <S>
        {[60, 250, 760, 930].map((x, i) => <g key={x}><rect x={x - 20} y={640 + (i % 2) * 130} width={160} height={600} fill="#1B0B45" stroke={INK} strokeWidth={8} />{Array.from({length: 12}, (_, k) => <rect key={k} x={x + (k % 3) * 42} y={680 + (i % 2) * 130 + Math.floor(k / 3) * 90} width={24} height={40} fill={random('w' + i + k + Math.floor(f / 8)) > 0.4 ? YEL : '#4B2C86'} />)}</g>)}
        <rect x={515} y={900} width={50} height={330} fill="#8892B5" {...stroke} />
        <path d="M 540 420 L 960 660 L 540 920 L 120 660 Z" fill="#FFF6DE" {...stroke} strokeWidth={14} />
        {Array.from({length: 32}, (_, i) => { const k = (i % 8) / 8, q = Math.floor(i / 8); const P = [[540, 420], [960, 660], [540, 920], [120, 660], [540, 420]]; const x = P[q][0] + (P[q + 1][0] - P[q][0]) * k, y = P[q][1] + (P[q + 1][1] - P[q][1]) * k; return <circle key={i} cx={x} cy={y} r={15} fill={(i + Math.floor(f / 3)) % 3 ? YEL : '#FF4D9D'} stroke={INK} strokeWidth={5} />; })}
        <text x={540} y={715} textAnchor="middle" fontFamily="B8" fontSize={170} fill="#E0263F" stroke={INK} strokeWidth={6} paintOrder="stroke">VEGAS</text>
        {[0, 1, 2].map((i) => <Card key={i} x={400 + i * 140} y={1200 - i % 2 * 20} s={0.8} r={-14 + i * 14} id={ORD[i + 20]} />)}
      </S>
      <Cross at={v + 7} />
    </Stage>
  );
  if (f < o - 5) return (
    <Stage top="#FFC56B" bottom="#B4582A" light="#FFF4C4">
      <S>
        <rect x={90} y={250} width={330} height={360} rx={20} fill="#8FD3FF" {...stroke} strokeWidth={14} /><path d="M 255 250 V 610 M 90 430 H 420" stroke="#fff" strokeWidth={16} /><path d="M 70 240 H 440 Q 420 380 330 330 Q 255 390 180 330 Q 90 380 70 240 Z" fill={PINK} {...stroke} />
        <path d="M 800 120 V 300" stroke={INK} strokeWidth={10} /><path d="M 700 400 L 755 290 H 845 L 900 400 Z" fill={TEAL} {...stroke} /><circle cx={800} cy={412} r={34} fill={YEL} stroke={INK} strokeWidth={8} />
        <g transform={`translate(560 ${sp(f, g - 5) * -20 + 20 + Math.sin(f / 7) * 5})`}>
          <path d="M -230 1120 Q -240 860 0 850 Q 240 860 230 1120 Z" fill="#8E6BD8" {...stroke} /><circle cx={0} cy={560} r={78} fill="#E9E9F2" {...stroke} /><circle cx={0} cy={720} r={165} fill="#F3BF95" {...stroke} />
          <path d="M -170 720 Q -190 540 0 545 Q 190 540 170 720 Q 120 620 0 625 Q -120 620 -170 720 Z" fill="#E9E9F2" {...stroke} />
          {[-66, 66].map((x) => <g key={x}><circle cx={x} cy={725} r={48} fill="#ffffffaa" {...stroke} /><circle cx={x + Math.sin(f / 10) * 10} cy={735} r={13} fill={INK} /></g>)}<path d="M -18 725 H 18" {...stroke} /><path d="M -50 815 Q 0 850 50 815" fill="none" {...stroke} />
        </g>
        <rect x={-20} y={1130} width={1120} height={900} fill="#8A4B2A" {...stroke} />
        {Array.from({length: 7}, (_, i) => { const a = (i - 3) * 13; return <Card key={i} x={560 + Math.sin(a * 0.01745) * 420} y={1470 - Math.cos(a * 0.01745) * 420} s={0.95} r={a} back />; })}
        <circle cx={385} cy={1130} r={48} fill="#F3BF95" {...stroke} /><circle cx={735} cy={1130} r={48} fill="#F3BF95" {...stroke} />
      </S>
      <Cross at={g + 16} />
    </Stage>
  );
  return (
    <Stage top="#2A2F6E" bottom="#0E1038" light="#BFD4FF" rays>
      <Head y={160} size={110} at={o - 5}>times it was seen</Head>
      <S>{Array.from({length: 26}, (_, i) => { const a = i / 26 * Math.PI * 2 + f * 0.022; return <Card key={i} x={540 + Math.cos(a) * 430} y={800 + Math.sin(a) * 430} s={0.52} r={a * 57.3 + 90} id={ORD2[i]} />; })}</S>
      <div style={{position: 'absolute', top: 560, width: '100%', textAlign: 'center', ...label(480, YEL), transform: `scale(${sp(f, o, 9)})`}}>0</div>
      <Pill text="in all of card history" x={540} y={1370} at={h - 6} bg={PINK} size={60} />
    </Stage>
  );
};

const perms = (n: number): number[][] => (n === 1 ? [[0]] : perms(n - 1).flatMap((p) => Array.from({length: n}, (_, i) => [...p.slice(0, i), n - 1, ...p.slice(i)])));
const P4 = [0, 1, 2, 3, 4].map((n) => (n ? perms(n).sort((a, b) => a.join('').localeCompare(b.join(''))) : []));
const IDS = [0, 26 + 11, 13 + 6, 39 + 12];
const Small: React.FC = () => {
  const f = useCurrentFrame(); const t2 = cue('small', 'two'), t3 = cue('small', 'three'), t4 = cue('small', 'four', 0);
  const n = f >= t4 - 4 ? 4 : f >= t3 - 4 ? 3 : 2; const at = n === 4 ? t4 - 4 : n === 3 ? t3 - 4 : t2 - 4; const early = f < t2 - 4;
  const G = {2: {cols: 1, s: 1.1, w: 220, h: 340, y0: 690}, 3: {cols: 2, s: 0.66, w: 132, h: 250, y0: 640}, 4: {cols: 3, s: 0.36, w: 72, h: 113, y0: 560}}[n]!;
  const W = G.w * n + (n === 4 ? 44 : 70); const P = P4[n];
  return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFD4FF">
      {early ? <><Head y={170} size={135}>sounds <span style={{color: YEL}}>fake?</span></Head><Huh mood="thinking" x={540} y={620} h={560} at={2} /></> : <>
        <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center', ...label(250, YEL), transform: `scale(${sp(f, at + 6, 9)})`}}>{P.length}</div>
        <Tag x={540} y={430} at={at + 6} size={64} color="#fff">{n} cards, {P.length} orders</Tag>
        <S>{P.map((p, i) => { const c = i % G.cols, r = Math.floor(i / G.cols); const k = sp(f, at + 4 + i * (n === 4 ? 0.8 : n === 3 ? 2 : 6), 13);
          return <g key={n + '-' + i} opacity={k > 0.02 ? 1 : 0}>{p.map((q, j) => <Card key={q} x={540 + (c - (G.cols - 1) / 2) * W + (j - (n - 1) / 2) * G.w * k} y={G.y0 + r * G.h + Math.sin(f / 10 + i * 0.7) * 4} s={G.s * k} id={IDS[q]} />)}</g>; })}</S></>}
    </Stage>
  );
};

const Ten: React.FC = () => {
  const f = useCurrentFrame(); const h = cue('ten', 'half'), tw = cue('ten', 'twenty'), q = cue('ten', 'quintillion'); const two = f >= tw - 4; const n = two ? 20 : 10; const at = two ? tw - 4 : 0;
  // multiply card by card: the count shown is really k!
  const k = Math.max(1, Math.min(n, Math.floor(two ? lin(f, at, q - 2, 10, 20.99) : lin(f, 0, h, 1, 10.99))));
  let v = 1n; for (let i = 2; i <= k; i++) v *= BigInt(i); const txt = v.toLocaleString('en-US'); const lines = txt.length > 13 ? [txt.slice(0, txt.length - 11), txt.slice(-11)] : [txt];
  const prevAt = two ? at + ((k - 10) / 11) * (q - 2 - at) : ((k - 1) / 10) * h; const pop = 1 + 0.08 * Math.max(0, 1 - (f - prevAt) / 5);
  return (
    <Stage top={two ? '#A02ACB' : '#F08A3C'} bottom={two ? '#2F0A57' : '#7A2A12'} light="#FFF0C2" rays>
      <Head y={150} size={150} at={at}>{k} cards</Head>
      <div style={{position: 'absolute', top: 370, width: '100%', textAlign: 'center', ...label(lines.length > 1 ? 128 : txt.length > 9 ? 150 : 185, YEL), lineHeight: 1.02, transform: `scale(${pop})`}}>{lines.map((l) => <div key={l.length}>{l}</div>)}</div>
      <Tag x={540} y={690} at={4} size={58} color="#fff">possible orders</Tag>
      <S>{Array.from({length: k}, (_, i) => { const a = (i - (k - 1) / 2) * Math.min(12, 66 / k); const born = two ? (i < 10 ? -99 : at + ((i - 9) / 11) * (q - 2 - at)) : (i / 10) * h; const s = sp(f, born, 12); return <Card key={i} x={540 + Math.sin(a * 0.01745) * 760} y={1760 - Math.cos(a * 0.01745) * 760 - (1 - s) * 260 + 30} s={1.2 * (0.6 + 0.4 * s)} r={a} id={ORD[i]} />; })}</S>
      {f > h && <Pill text={two ? 'that’s 2.4 quintillion' : '3.6 million'} x={540} y={1385} at={two ? q : h} bg={PINK} size={60} />}
    </Stage>
  );
};

const Full: React.FC = () => {
  const f = useCurrentFrame(); const e = cue('full', 'eight'), z = cue('full', 'zeros'), dk = cue('full', 'deck');
  if (f < e - 5) return (
    <Stage top="#10122E" bottom="#04050F" light="#5B6BFF">
      <Head y={190} size={190} color={YEL}>52 cards</Head>
      <S>{ORD.map((c, i) => { const a = (i - 25.5) * 3.1 * sp(f, dk - 10, 15); return <Card key={i} x={540 + Math.sin(a * 0.01745) * 390} y={1230 - Math.cos(a * 0.01745) * 390} s={0.95} r={a} id={c} />; })}</S>
    </Stage>
  );
  const shown = f < e + 8 ? 1 : 1 + Math.floor(lin(f, e + 8, z + 2, 0, 67));
  return (
    <Stage top="#10122E" bottom="#04050F" light="#5B6BFF" rays>
      <S>{Array.from({length: 68}, (_, i) => { if (i >= shown) return null; const c = i % 9, r = Math.floor(i / 9); const born = i ? e + 8 + ((i - 1) / 67) * (z - 6 - e) : e - 5; const k = sp(f, born, 13, 200); const wave = Math.max(0, Math.sin((f - z) / 5 - (c + r) * 0.45)) * (f > z ? 12 : 0);
        return <Card key={i} x={540 + (c - 4) * 112} y={250 + r * 138 - wave} s={(i ? 0.53 : 0.53 + 1.6 * (1 - lin(f, e + 5, e + 12, 0, 1))) * k} txt={i ? '0' : '8'} tint={i ? '#fff' : YEL} />; }).reverse()}</S>
      <Pill text="possible orders of one deck" x={540} y={1385} at={z} bg={PINK} size={54} />
    </Stage>
  );
};

const Globe: React.FC<{x: number; y: number; r: number; t: number}> = ({x, y, r, t}) => { const id = 'gl' + Math.round(x) + '_' + Math.round(y);
  return (
    <g transform={`translate(${x} ${y}) scale(${r / 100})`}><clipPath id={id}><circle r={100} /></clipPath><circle r={100} fill="#2F8BE8" />
      <g clipPath={`url(#${id})`}>{[0, 1].map((k) => <g key={k} transform={`translate(${((t * 1.6) % 420) - 420 * k} 0)`} fill="#4CC26B" stroke="#2A8A48" strokeWidth={4}><path d="M -80 -78 Q -20 -92 0 -56 Q -14 -30 -40 -22 Q -26 -4 -10 12 Q 10 34 -12 66 Q -30 92 -34 50 Q -58 16 -52 -8 Q -96 -34 -80 -78 Z" /><path d="M 92 -80 Q 200 -98 236 -62 Q 250 -30 214 -18 Q 196 14 180 -12 Q 150 -20 142 4 Q 152 40 128 66 Q 108 54 106 14 Q 78 0 84 -28 Z" /><path d="M 222 34 Q 258 22 262 48 Q 244 70 220 58 Z" /></g>)}<path d="M 30 -110 A 110 110 0 0 1 30 110 A 150 150 0 0 0 30 -110 Z" fill="#00000038" /></g>
      <circle r={100} fill="none" stroke={INK} strokeWidth={7} /></g>); };
const Earth: React.FC = () => {
  const f = useCurrentFrame(); const at = cue('earth', 'atom'), m = cue('earth', 'match'), hf = cue('earth', 'half'), en = cue('earth', 'earths');
  const zoom = f < m - 4 ? 1 : lerp(f, m - 4, en + 6, 1, 0.13); const R = 330 * zoom, gap = R * 2.35 + 900 * Math.max(0, zoom - 0.6); const n = Math.min(4, Math.ceil(640 / gap)), nr = Math.min(5, Math.ceil(640 / gap));
  const cells: number[][] = []; for (let r = -nr; r <= nr; r++) for (let c = -n; c <= n; c++) cells.push([c, r]);
  return (
    <Stage top="#0B1440" bottom="#03040F" light="#5AA9FF">
      <Stars n={70} />
      <S>{cells.map(([c, r]) => { const x = 540 + c * gap, y = 840 + r * gap; return x > -R && x < 1080 + R && y > 480 + R * 0.3 && y < 1330 || (!c && !r) ? <Globe key={c + ',' + r} x={x} y={y} r={R} t={f} /> : null; })}
        {f < m && Array.from({length: 46}, (_, i) => { const k = sp(f, at - 8 + i * 0.7, 14); const a = random('a' + i) * 6.28 + f * 0.012 * (i % 2 ? 1 : -1), d = Math.sqrt(random('d' + i)) * 300; return <g key={i} transform={`translate(${540 + Math.cos(a) * d} ${840 + Math.sin(a) * d}) scale(${k})`}><ellipse rx={34} ry={12} fill="none" stroke="#fff" strokeWidth={5} transform={`rotate(${f * 4 + i * 40})`} /><circle r={11} fill={[YEL, PINK, ORG][i % 3]} stroke={INK} strokeWidth={4} /></g>; })}</S>
      {f < m - 4 ? <><Head y={150} size={125}>atoms on <span style={{color: YEL}}>Earth</span></Head><Pill text="about 1 with 50 zeros" x={540} y={1330} at={at + 10} bg={CREAM} color={INK} size={56} /></>
        : <><Head y={135} size={118} at={hf - 6} color={YEL}>600,000,000,</Head><Head y={250} size={118} at={hf - 3} color={YEL}>000,000,000</Head><Tag x={540} y={420} at={hf} size={62} color="#fff">Earths of atoms</Tag><Huh mood="shocked" x={880} y={1130} h={280} at={en - 4} /></>}
    </Stage>
  );
};

const Shuffler: React.FC<{x: number; y: number; s: number; i: number; f: number}> = ({x, y, s, i, f}) => { const h = Math.sin(f * 0.9 + i) * 16; const skin = ['#F3BF95', '#8D5A3C', '#E8B48C', '#C98A5E'][i % 4];
  return <g transform={`translate(${x} ${y}) scale(${s})`}><path d="M -70 120 Q -76 10 0 6 Q 76 10 70 120 Z" fill={[TEAL, PINK, ORG, SKY, YEL][i % 5]} {...stroke} /><circle cy={-44} r={54} fill={skin} {...stroke} /><path d="M -56 -44 Q -60 -108 0 -104 Q 60 -108 56 -44 Q 20 -76 -56 -44 Z" fill={['#4A2C1D', '#1E1A22', '#D9A441', '#7A3B1C'][(i * 3) % 4]} {...stroke} /><circle cx={-18} cy={-34} r={7} fill={INK} /><circle cx={18} cy={-34} r={7} fill={INK} />
    <Card x={-22 + h} y={66} s={0.3} r={-12} back /><Card x={22 - h} y={66} s={0.3} r={12} id={ORD[i % 52]} /></g>; };
const Bang: React.FC = () => {
  const f = useCurrentFrame(); const b = cue('bang', 'big'), th = cue('bang', "they'd"), z = cue('bang', 'zero');
  if (f < b - 6) return (
    <Stage top="#0E8F86" bottom="#06383B" light="#B8FFF3">
      <Head y={150} size={135}><span style={{color: YEL}}>8 billion</span> people</Head>
      <S>{Array.from({length: 30}, (_, i) => { const r = Math.floor(i / 5), c = i % 5; const k = sp(f, r * 2 + c); return <Shuffler key={i} x={120 + c * 210 + (r % 2 ? 0 : 0)} y={430 + r * 185 + (1 - k) * 200} s={0.86} i={i * 7 + r} f={f} />; })}</S>
      <Pill text="1 shuffle every second" x={540} y={1400} at={cue('bang', 'once')} bg={PINK} size={58} />
    </Stage>
  );
  if (f < th - 4) { const g = f - b + 6; return (
    <Stage top="#0A0A24" bottom="#02020A" light="#FFB45A">
      <Stars n={60} />
      <S>{Array.from({length: 70}, (_, i) => { const a = i * 2.4, v = 8 + random('v' + i) * 34; const d = v * g; return <circle key={i} cx={540 + Math.cos(a) * d} cy={820 + Math.sin(a) * d} r={6 + random('br' + i) * 18} fill={[YEL, ORG, PINK, '#fff', SKY][i % 5]} />; })}
        <circle cx={540} cy={820} r={lerp(g, 0, 10, 20, 330)} fill={YEL} opacity={lin(g, 4, 26, 1, 0.25)} /><circle cx={540} cy={820} r={lerp(g, 0, 8, 10, 210)} fill="#fff" opacity={lin(g, 6, 30, 1, 0.5)} /></S>
      <Head y={165} size={165} color={YEL} at={b - 6}>BIG BANG</Head>
      <Pill text="13.8 billion years ago" x={540} y={1330} at={b + 6} bg={CREAM} color={INK} size={60} />
    </Stage>); }
  const s = '0.' + '0'.repeat(38) + '4%'; const rows = [s.slice(0, 14), s.slice(14, 28), s.slice(28)]; const n = Math.floor(lin(f, th, z + 8, 1, s.length + 1));
  return (
    <Stage top="#8C2F45" bottom="#2B0B18" light="#FFD9C2">
      <Head y={155} size={115} at={th - 4}>orders seen so far</Head>
      <div style={{position: 'absolute', top: 400, left: 125, ...label(98, YEL), lineHeight: 1.35, fontVariantNumeric: 'tabular-nums'}}>{rows.map((r, i) => <div key={i}>{r.slice(0, Math.max(0, n - i * 14)) || '\u00a0'}</div>)}</div>
      <S><rect x={120} y={960} width={840} height={110} rx={55} fill="#00000066" stroke="#fff" strokeWidth={10} /><rect x={134} y={974} width={6} height={82} rx={3} fill={TEAL} /></S>
      <Tag x={540} y={1015} at={z - 4} size={64} color="#fff">0% done</Tag>
      <Huh mood="laughing" x={540} y={1120} h={290} at={z} />
    </Stage>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame(); const mx = cue('catch', 'mix'), nw = cue('catch', 'new'), sm = cue('catch', 'same'), lz = cue('catch', 'lazy'), rp = cue('catch', 'repeat');
  if (f < nw - 5) return (
    <Stage top="#7A3FD1" bottom="#2A0F5C" light="#FFC9F2">
      <Head y={165} size={170} color={YEL}>one catch</Head>
      <S>{Array.from({length: 30}, (_, i) => { const w = lerp(f, mx - 6, mx + 8, 0.25, 1); const a = random('m' + i) * 6.28 + f * 0.07 * w, d = (90 + random('e' + i) * 310) * w; return <Card key={i} x={540 + Math.cos(a) * d} y={830 + Math.sin(a) * d * 0.9} s={0.72} r={a * 57 + f * 3 * w} id={ORD2[i]} back={i % 3 === 0} />; })}</S>
      <Pill text="really mix it" x={540} y={1360} at={mx} bg={PINK} size={64} />
    </Stage>
  );
  const l = lerp(f, lz - 4, lz + 14, 0, 1);
  return (
    <Stage top="#2FA8D8" bottom="#0B3566" light="#E3F8FF" floor={1190}>
      <Head y={150} size={f < lz - 4 ? 140 : 125} at={f < lz - 4 ? nw - 5 : lz - 4}>{f < lz - 4 ? <><span style={{color: YEL}}>new decks</span></> : <>1 lazy <span style={{color: YEL}}>shuffle</span></>}</Head>
      <S>
        {[0, 1, 2].map((row) => <g key={row}>{(l > 0.5 ? [0, 7, 1, 8, 2, 9, 3, 10, 4, 11, 5, 12, 6] : [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12]).map((i) => { const k = sp(f, nw + 2 + row * 3 + i, 14); const cut = i >= 7; const j = l > 0 ? (cut ? (i - 7) * 2 + 1 : i * 2) : i; const pos = i + (j - i) * l; return <Card key={i} x={150 + (i ? pos * 65 * k : pos * 65)} y={560 + row * 260 - Math.sin(l * Math.PI) * (cut ? 60 : -30)} s={0.82} r={0} id={13 * row + i} />; })}</g>)}
      </S>
      <Tag x={540} y={350} at={sm} size={60} color="#fff">{f < lz - 4 ? 'A, 2, 3, 4, 5... usually' : 'still easy to copy'}</Tag>
      <Stamp text="REPEAT!" x={540} y={820} at={rp - 5} size={150} />
      <Huh mood={f > rp ? 'shocked' : 'explaining'} x={900} y={1160} h={250} at={nw} />
    </Stage>
  );
};

/** Seven real riffles (Gilbert-Shannon-Reeds): binomial cut, then drop from each half in proportion to its size. POS[k][card] = place after k riffles; HALF[k][card] = which hand held it. */
const {POS, HALF} = (() => { let d = Array.from({length: 52}, (_, i) => i); const POS = [d.map((_, i) => i)], HALF: number[][] = [];
  for (let k = 0; k < 7; k++) { let cut = 0; for (let i = 0; i < 52; i++) cut += random(`c${k}.${i}`) < 0.5 ? 1 : 0; const A = d.slice(0, cut), B = d.slice(cut); const half = Array(52).fill(0); B.forEach((c) => { half[c] = 1; }); const out: number[] = [];
    while (A.length + B.length) out.push(random(`g${k}.${out.length}`) < A.length / (A.length + B.length) ? A.shift()! : B.shift()!); d = out; const p = Array(52).fill(0); d.forEach((c, i) => { p[c] = i; }); POS.push(p); HALF.push(half); } return {POS, HALF}; })();
const Seven: React.FC = () => {
  const f = useCurrentFrame(); const len = timing.find((t) => t.id === 'seven')!.dur * 30; const s0 = 8, s1 = Math.max(s0 + 70, len - 14); const u = lin(f, s0, s1, 0, 7), k = Math.min(6, Math.floor(u)), p = Math.min(1, (u - k) / 0.85); const done = u >= 7;
  const e = p < 0.5 ? 2 * p * p : 1 - (2 - 2 * p) ** 2 / 2; const n = Math.min(7, Math.floor(u + 0.15));
  return (
    <Stage {...FELT} floor={1330}>
      <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center', ...label(230, YEL), transform: `scale(${done ? 1 + 0.12 * Math.max(0, 1 - (f - s1) / 8) : 1})`}}>{n}</div>
      <Tag x={540} y={400} at={2} size={60} color="#fff">{n === 1 ? 'riffle shuffle' : 'riffle shuffles'}</Tag>
      <S><rect x={250} y={455} width={580} height={860} rx={26} fill="#00000040" />{Array.from({length: 52}, (_, c) => { const y = POS[k][c] + (POS[k + 1][c] - POS[k][c]) * e; const dx = Math.sin(p * Math.PI) * (HALF[k][c] ? 190 : -190); return <rect key={c} x={280 + dx} y={470 + y * 16} width={520} height={15} rx={5} fill={`hsl(${(c / 52) * 320} 88% 62%)`} stroke={INK} strokeWidth={2.5} />; })}</S>
      <Pill text={done ? 'properly mixed' : n < 3 ? 'still in stripes' : 'getting there'} x={540} y={1385} at={2} bg={done ? TEAL : CREAM} color={INK} size={56} />
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const h = cue('end', 'holding'), nb = cue('end', 'nobody'), sv = cue('end', 'seven');
  return (
    <Stage {...FELT} rays>
      {f < h - 4 ? <Head y={155} size={150} color={YEL} at={sv - 5}>7 shuffles</Head> : <><Head y={140} size={150} at={h - 4}>THIS ORDER</Head><Head y={300} size={f < nb ? 146 : 112} color={YEL} at={h}>{f < nb ? 'IS YOURS' : 'IS PROBABLY NEW'}</Head></>}
      <S><ellipse cx={540} cy={1160} rx={430} ry={70} fill="#00000040" />
        {f < h - 4 ? <Cascade t={(f * 1.35) % 58} x0={230} x1={850} y={1000} s={1.05} h={430} />
          : Array.from({length: 7}, (_, i) => { const k = sp(f, h - 4 + i * 1.2, 13); const a = (i - 3) * 9 * k; const glow = Math.max(0, Math.sin((f - nb) / 5 - i * 0.6)) * (f > nb ? 34 : 0); return <Card key={i} x={540 + Math.sin(a * 0.01745) * (780 + glow)} y={1610 - Math.cos(a * 0.01745) * (780 + glow) + (1 - k) * 160} s={1.42} r={a} id={ORD2[i + 30]} />; })}</S>
      <Huh mood="laughing" x={870} y={1110} h={290} at={h} />
      <Pill text="repeat odds: almost 0" x={400} y={1290} at={nb + 4} bg={PINK} size={54} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: TEAL, C: Hook}, ever: {hue: PINK, C: Ever}, small: {hue: SKY, C: Small}, ten: {hue: ORG, C: Ten}, full: {hue: SKY, C: Full},
  earth: {hue: SKY, C: Earth}, bang: {hue: RED, C: Bang}, catch: {hue: PINK, C: Catch}, seven: {hue: TEAL, C: Seven}, end: {hue: TEAL, C: End},
};
