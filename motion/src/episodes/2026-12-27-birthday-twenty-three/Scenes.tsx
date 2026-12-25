import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Head, Stamp, Tag, sp, lerp, lin, label} from '../../stage';
import {makeCue} from '../../sync';
import timing from './timing.json';

// The birthday paradox. Sources: research.md. The curve in "more" and every percentage are computed here (365 equally likely days).
export const title = 'why 23 people share a birthday';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const stroke = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const PARTY = {top: '#7A3FD1', bottom: '#2A0F5C', light: '#FFC9F2'};
const pMatch = (n: number) => { let q = 1; for (let i = 0; i < Math.floor(n); i++) q *= (365 - i) / 365; const fr = n - Math.floor(n); return 1 - q * (1 - (fr * Math.floor(n)) / 365); };

const SKIN = ['#F3BF95', '#8D5A3C', '#E8B48C', '#C98A5E', '#FFD3AE'], HAIR = ['#4A2C1D', '#1E1A22', '#D9A441', '#7A3B1C', '#B9BBC9'], SHIRT = [TEAL, PINK, ORG, SKY, '#58B368', '#E8E3FF'];
/** Head and shoulders, about 230 px tall at s = 1, origin at the chin. */
const Guy: React.FC<{x: number; y: number; s: number; i: number; f: number; hat?: boolean; happy?: boolean; dim?: number; shirt?: string}> = ({x, y, s, i, f, hat, happy, dim = 0, shirt}) => {
  const hop = happy ? -Math.abs(Math.sin(f / 4)) * 26 : Math.sin(f / 9 + i * 1.7) * 4; const long = i % 3 === 1; const h = HAIR[(i * 7) % 5]; const blink = (f + i * 23) % 80 < 4;
  return (
    <g transform={`translate(${x} ${y + hop}) scale(${s})`}>
      {long && <path d="M -64 -56 Q -84 60 -56 66 H 56 Q 84 60 64 -56 Z" fill={h} {...stroke} />}
      <path d="M -78 128 Q -84 18 0 12 Q 84 18 78 128 Z" fill={shirt ?? SHIRT[i % 6]} {...stroke} />
      <circle cy={-46} r={58} fill={SKIN[(i * 3) % 5]} {...stroke} />
      <path d={long ? 'M -60 -40 Q -66 -114 0 -110 Q 66 -114 60 -40 Q 40 -84 -10 -84 Q -44 -80 -60 -40 Z' : 'M -60 -50 Q -64 -114 4 -112 Q 68 -110 60 -50 Q 30 -82 -60 -50 Z'} fill={h} {...stroke} />
      {hat && <g><path d="M -34 -100 L 4 -186 L 40 -100 Z" fill={[YEL, PINK, TEAL][i % 3]} {...stroke} /><circle cx={4} cy={-188} r={13} fill="#fff" stroke={INK} strokeWidth={6} /></g>}
      {blink ? <path d="M -28 -38 H -12 M 12 -38 H 28" stroke={INK} strokeWidth={7} strokeLinecap="round" /> : <><circle cx={-20} cy={-38} r={7} fill={INK} /><circle cx={20} cy={-38} r={7} fill={INK} /></>}
      <path d={happy ? 'M -20 -18 Q 0 16 20 -18 Z' : 'M -14 -14 Q 0 -4 14 -14'} fill={happy ? '#fff' : 'none'} stroke={INK} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
      {dim > 0 && <g opacity={dim} fill="#2A0F5C"><path d="M -84 134 Q -90 12 0 6 Q 90 12 84 134 Z" /><circle cy={-48} r={68} />{hat && <path d="M -40 -96 L 4 -200 L 46 -96 Z" />}</g>}
    </g>
  );
};
const Cake: React.FC<{x: number; y: number; s: number; f: number}> = ({x, y, s, f}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}><rect x={-80} y={-20} width={160} height={84} rx={16} fill="#FFD9E4" {...stroke} /><path d="M -80 0 Q -60 30 -40 4 Q -20 34 0 4 Q 20 34 40 4 Q 60 30 80 0 V -20 H -80 Z" fill={PINK} {...stroke} strokeWidth={6} />{[-40, 0, 40].map((c) => <g key={c}><rect x={c - 6} y={-66} width={12} height={48} fill="#fff" stroke={INK} strokeWidth={5} /><path d={`M ${c} ${-100 - Math.sin(f / 2 + c) * 6} Q ${c + 16} -74 ${c} -68 Q ${c - 16} -74 ${c} ${-100 - Math.sin(f / 2 + c) * 6} Z`} fill={YEL} stroke={ORG} strokeWidth={5} /></g>)}</g>
);
const Bunting: React.FC<{y: number}> = ({y}) => { const f = useCurrentFrame(); return <g><path d={`M -20 ${y} Q 540 ${y + 150} 1100 ${y}`} fill="none" stroke={INK} strokeWidth={7} />{Array.from({length: 11}, (_, i) => { const t = (i + 0.5) / 11, x = -20 + 1120 * t, yy = y + 300 * t * (1 - t); return <path key={i} d="M -36 0 H 36 L 0 66 Z" transform={`translate(${x} ${yy}) rotate(${(0.5 - t) * -20 + Math.sin(f / 9 + i) * 7})`} fill={[YEL, PINK, TEAL, ORG][i % 4]} stroke={INK} strokeWidth={6} strokeLinejoin="round" />; })}</g>; };
// 23 places: rows of 5, 6, 6, 6
const SEAT = [5, 6, 6, 6].flatMap((n, r) => Array.from({length: n}, (_, c) => [540 + (c - (n - 1) / 2) * 172, 640 + r * 190]));
const TWIN = [7, 15];
const Confetti: React.FC<{at: number}> = ({at}) => { const f = useCurrentFrame(); if (f < at) return null; const g = f - at; return <>{Array.from({length: 46}, (_, i) => { const a = random('ca' + i) * 6.28, v = 10 + random('cv' + i) * 26; return <rect key={i} x={-9} y={-15} width={18} height={30} rx={4} fill={[YEL, PINK, TEAL, '#fff'][i % 4]} transform={`translate(${540 + Math.cos(a) * v * g * 0.8} ${820 + Math.sin(a) * v * g * 0.7 - 14 * g + g * g * 0.8}) rotate(${g * 17 + i * 30})`} />; })}</>; };

const Room: React.FC<{f: number; lit: number; show?: number; hat?: boolean}> = ({f, lit, show = 23, hat = true}) => (
  <>{SEAT.map((p, i) => [...p, i]).sort((a, b) => (lit > 0.2 ? +TWIN.includes(a[2]) - +TWIN.includes(b[2]) : 0)).map(([x, y, i]) => { const k = sp(f, -20); const tw = TWIN.includes(i); return i < show ? <Guy key={i} x={x} y={y} s={0.98 * k * (tw ? 1 + 0.16 * lit : 1)} i={i} f={f} hat={hat} happy={tw && lit > 0.2} dim={tw ? 0 : lit * 0.62} /> : null; })}</>
);
const Hook: React.FC = () => {
  const f = useCurrentFrame(); const sh = cue('hook', 'share'), b = cue('hook', 'birthday'); const lit = lerp(f, sh - 4, sh + 8, 0, 1);
  return (
    <Stage {...PARTY} rays>
      <S><Bunting y={96} /></S>
      <Head y={215} size={f < sh ? 165 : 122} color={YEL} at={f < sh ? -30 : sh - 3}>{f < sh ? '23 PEOPLE' : 'SAME BIRTHDAY?'}</Head>
      <S><Room f={f} lit={lit} />{lit > 0.3 && TWIN.map((t) => <g key={t}><circle cx={SEAT[t][0]} cy={SEAT[t][1] + 10} r={128 + Math.sin(f / 4) * 6} fill="none" stroke={YEL} strokeWidth={14} strokeDasharray="34 20" transform={`rotate(${f * 2} ${SEAT[t][0]} ${SEAT[t][1] + 10})`} /></g>)}<Confetti at={b} /></S>
      <Stamp text="PROBABLY!" x={540} y={1310} at={b + 4} size={82} rot={-4} />
    </Stage>
  );
};

const Wait: React.FC = () => {
  const f = useCurrentFrame(); const d = cue('wait', 'days'), th = cue('wait', 'three', 1), no = cue('wait', 'not'); const day = Array.from({length: 365}, (_, i) => i); const marks = day.slice().sort((a, b) => random('dy' + a) - random('dy' + b)).slice(0, 23);
  return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFD4FF">
      <Head y={145} size={130}><span style={{color: PINK}}>23</span> vs <span style={{color: YEL}}>365</span></Head>
      <S>
        <rect x={110} y={350} width={860} height={930} rx={36} fill={CREAM} {...stroke} strokeWidth={12} /><path d="M 116 480 V 386 Q 116 356 146 356 H 934 Q 964 356 964 386 V 480 Z" fill={RED} />{[260, 540, 820].map((x) => <rect key={x} x={x - 14} y={310} width={28} height={90} rx={14} fill="#D8DCEB" stroke={INK} strokeWidth={7} />)}
        <text x={540} y={452} textAnchor="middle" fontFamily="B8" fontSize={66} fill="#fff">one year</text>
        {day.map((i) => { const c = i % 20, r = Math.floor(i / 20); const on = f > (i / 365) * d * 0.7; const m = marks.indexOf(i); const k = m >= 0 ? sp(f, 4 + m * 1.6, 10) : 0; return on ? <g key={i}><rect x={150 + c * 39.4} y={505 + r * 39.6} width={32} height={32} rx={6} fill="#E3D6B4" />{k > 0.02 && <circle cx={166 + c * 39.4} cy={521 + r * 39.6} r={23 * k} fill={PINK} stroke={INK} strokeWidth={5} />}</g> : null; })}
      </S>
      <Pill text="365 days" x={760} y={1330} at={th} bg={YEL} color={INK} size={60} /><Pill text="23 people" x={320} y={1330} at={4} bg={PINK} size={60} />
      <Stamp text="NO WAY" x={540} y={850} at={no - 2} size={170} />
    </Stage>
  );
};

const RING = Array.from({length: 22}, (_, i) => { const a = -Math.PI / 2 + (i / 22) * Math.PI * 2; return [540 + Math.cos(a) * 415, 850 + Math.sin(a) * 415]; });
const You: React.FC = () => {
  const f = useCurrentFrame(); const y = cue('you', 'your', 1), rr = cue('you', 'rare'), six = cue('you', 'six');
  if (f < cue('you', 'picture') - 4) return (
    <Stage top="#FF8A3D" bottom="#8C2B12" light="#FFE9A8" rays>
      <Head y={170} size={120}>your brain <span style={{color: YEL}}>cheats</span></Head>
      <S><g transform={`translate(540 850) rotate(${Math.sin(f / 5) * 5}) scale(${sp(f, 0, 10) * 1.55})`}><path d="M -20 180 Q -210 200 -230 60 Q -290 -30 -210 -110 Q -180 -220 -60 -200 Q 20 -260 110 -200 Q 230 -190 230 -80 Q 290 10 220 90 Q 190 190 70 170 Q 40 230 -20 180 Z" fill="#FF9DB8" {...stroke} />
        {['M -150 -60 Q -90 -110 -50 -50 Q -20 0 -80 30', 'M 10 -160 Q 60 -110 20 -60 Q 0 -20 60 0', 'M 130 -100 Q 190 -50 140 0', 'M -130 90 Q -60 60 -20 110', 'M 80 90 Q 130 50 170 80'].map((q) => <path key={q} d={q} fill="none" stroke="#D2557C" strokeWidth={14} strokeLinecap="round" />)}
        <circle cx={-60} cy={20} r={30} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={60} cy={20} r={30} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={-60 + Math.sin(f / 4) * 14} cy={22} r={13} fill={INK} /><circle cx={60 + Math.sin(f / 4) * 14} cy={22} r={13} fill={INK} /><path d="M -30 80 Q 10 104 50 74" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" /></g></S>
    </Stage>
  );
  const s0 = cue('you', 'picture');
  return (
    <Stage top="#12665F" bottom="#062B2E" light="#B8FFF3">
      <Head y={140} size={110} at={s0 - 4}>only <span style={{color: YEL}}>YOUR</span> birthday</Head>
      <S>{RING.map(([x, yy], i) => { const at = s0 + 2 + i * ((rr - s0) / 24); const k = lin(f, at, at + 5, 0, 1); return <g key={i}><line x1={540} y1={850} x2={540 + (x - 540) * k} y2={850 + (yy - 850) * k} stroke="#ffffff66" strokeWidth={8} /></g>; })}
        {RING.map(([x, yy], i) => { const at = s0 + 6 + i * ((rr - s0) / 24); return <g key={i}><Guy x={x} y={yy + 14} s={0.55} i={i} f={f} />{f > at && <g transform={`translate(${x + 34} ${yy - 50}) scale(${sp(f, at, 9)})`}><circle r={26} fill={RED} stroke={INK} strokeWidth={6} /><path d="M -10 -10 L 10 10 M 10 -10 L -10 10" stroke="#fff" strokeWidth={8} strokeLinecap="round" /></g>}</g>; })}
        <circle cx={540} cy={850} r={150} fill={YEL} opacity={0.25 + 0.1 * Math.sin(f / 5)} /><Guy x={540} y={850} s={1.2} i={2} f={f} hat shirt={YEL} /></S>
      {f > six - 4 && <><Stamp text="6%" x={540} y={850} at={six - 4} size={250} rot={-5} color="#0E8F86" /></>}
      <Tag x={540} y={1375} at={rr} size={64} color="#fff">a match for you: rare</Tag>
    </Stage>
  );
};

/** n points on a circle, every pair joined; shown = how many pairs are drawn */
const Net: React.FC<{n: number; r: number; cy: number; shown: number; f: number; s: number; w?: number}> = ({n, r, cy, shown, f, s, w = 10}) => {
  const P = Array.from({length: n}, (_, i) => { const a = -Math.PI / 2 + (i / n) * 6.2832; return [540 + Math.cos(a) * r, cy + Math.sin(a) * r]; }); const L: number[][] = []; for (let g = 1; g <= n / 2; g++) for (let i = 0; i < n; i++) if (g * 2 !== n || i < n / 2) L.push([i, (i + g) % n]);
  return <g>{L.slice(0, shown).map(([a, b], i) => <line key={i} x1={P[a][0]} y1={P[a][1]} x2={P[b][0]} y2={P[b][1]} stroke={[YEL, PINK, TEAL, '#fff'][i % 4]} strokeWidth={i > shown - 4 ? w * 1.8 : w} strokeLinecap="round" opacity={0.85} />)}{P.map(([x, y], i) => <Guy key={i} x={x} y={y + 12 * s} s={s} i={i} f={f} />)}</g>;
};
const Hand: React.FC<{flip?: boolean; skin: string; sleeve: string}> = ({flip, skin, sleeve}) => (
  <g transform={flip ? 'scale(-1 1)' : undefined}><path d="M -560 -90 H -210 V 90 H -560 Z" fill={sleeve} {...stroke} /><rect x={-235} y={-102} width={56} height={204} rx={16} fill="#fff" {...stroke} /><path d="M -180 -72 Q -60 -104 40 -70 Q 90 -50 84 -8 Q 80 60 0 74 Q -100 92 -180 72 Z" fill={skin} {...stroke} /></g>
);
const Any: React.FC = () => {
  const f = useCurrentFrame(); const a = cue('any', 'any'), so = cue('any', 'so'), h = cue('any', 'handshakes'); 
  if (f < so - 4) return (
    <Stage top="#A02ACB" bottom="#2F0A57" light="#FFC9F2">
      <Head y={145} size={f < a - 3 ? 120 : 165} at={f < a - 3 ? 0 : a - 3} color={f < a - 3 ? '#fff' : YEL}>{f < a - 3 ? 'not just you' : 'ANY TWO'}</Head>
      <S><Net n={14} r={390} cy={860} f={f} s={0.7} w={7} shown={Math.floor(lin(f, a - 4, so - 8, 0, 91))} /></S>
    </Stage>
  );
  const k = sp(f, Math.min(so + 2, h - 14), 16, 60); const shake = f > h ? Math.sin((f - h) / 2.2) * 26 * Math.exp(-(f - h) / 26) : 0;
  return (
    <Stage top="#F08A3C" bottom="#7A2A12" light="#FFF0C2" rays>
      <Head y={160} size={108} at={so - 4}>count <span style={{color: YEL}}>handshakes</span></Head>
      <S><g transform={`translate(${540 - (1 - k) * 420} ${830 + shake}) rotate(-6) scale(1.12)`}><Hand skin="#F3BF95" sleeve={TEAL} /></g><g transform={`translate(${540 + (1 - k) * 420} ${830 + shake}) rotate(6) scale(1.12)`}><Hand flip skin="#8D5A3C" sleeve={PINK} /></g>
        {k > 0.8 && <g transform={`translate(540 ${830 + shake})`}>{[-54, -14, 26].map((y, i) => <rect key={y} x={-70} y={y - 14} width={104} height={40} rx={20} fill="#F3BF95" {...stroke} strokeWidth={7} transform={`rotate(${-8 + i * 3})`} />)}<rect x={-26} y={-96} width={48} height={92} rx={24} fill="#8D5A3C" {...stroke} strokeWidth={7} transform="rotate(18)" /></g>}
        {f > h && Array.from({length: 10}, (_, i) => { const an = (i / 10) * 6.28, g = Math.min(1, (f - h) / 9); return <line key={i} x1={540 + Math.cos(an) * (200 + 90 * g)} y1={830 + Math.sin(an) * (200 + 90 * g)} x2={540 + Math.cos(an) * (240 + 150 * g)} y2={830 + Math.sin(an) * (240 + 150 * g)} stroke={YEL} strokeWidth={16} strokeLinecap="round" opacity={1.2 - g * 0.9} />; })}</S>
      <Pill text="1 handshake = 1 pair" x={540} y={1340} at={h} bg={CREAM} color={INK} size={62} />
    </Stage>
  );
};

const Pairs: React.FC = () => {
  const f = useCurrentFrame(); const h1 = cue('pairs', 'handshakes'), five = cue('pairs', 'five'), ten = cue('pairs', 'ten'), tw = cue('pairs', 'twenty'), n253 = cue('pairs', 'two');
  const n = f >= tw - 4 ? 23 : f >= five - 4 ? 5 : 3; const at = n === 23 ? tw - 4 : n === 5 ? five - 4 : 0; const total = n === 23 ? 253 : n === 5 ? 10 : 3; const shown = Math.floor(lin(f, at + 5, n === 23 ? n253 + 22 : n === 5 ? ten + 4 : h1 + 4, 0, total));
  return (
    <Stage top="#0E8F86" bottom="#06383B" light="#B8FFF3">
      <div style={{position: 'absolute', top: 125, width: '100%', textAlign: 'center', ...label(230, YEL), transform: `scale(${n === 23 && shown === 253 ? 1 + 0.1 * Math.abs(Math.sin(f / 5)) : 1})`}}>{shown}</div>
      <Tag x={540} y={395} at={2} size={62} color="#fff">{n} people, {shown === 1 ? '1 pair' : `${shown} pairs`}</Tag>
      <S><Net n={n} r={(n === 23 ? 410 : 340) * (0.8 + 0.2 * sp(f, at))} cy={n === 3 ? 960 : 910} f={f} s={n === 23 ? 0.44 : 1.1} w={n === 23 ? 3.5 : 14} shown={shown} /></S>
    </Stage>
  );
};

const Odds: React.FC = () => {
  const f = useCurrentFrame(); const tip = cue('odds', 'tip'), fi = cue('odds', 'fifty', 1), pc = cue('odds', 'percent'); const over = lerp(f, pc - 8, pc + 6, 0, 1); const v = f < tip - 4 ? lin(f, 2, tip - 4, 0, 47.6) : 47.6 + 3.1 * over; const jit = Math.sin(f * 1.4) * (v > 44 ? 0.5 : 1.2); const a = -180 + (Math.min(50.9, v + (over < 1 ? jit : jit * 0.25)) / 100) * 180;
  const arc = (p: number, r: number) => { const t = Math.PI * (1 - p); return `${540 + Math.cos(t) * r} ${1010 - Math.sin(t) * r}`; };
  return (
    <Stage top="#8C2F45" bottom="#35101F" light="#FFD9C2">
      <Head y={135} size={f > pc - 6 ? 225 : f > tip - 4 ? 170 : 118} color={YEL} at={f > pc - 6 ? pc - 6 : f > tip - 4 ? tip - 4 : 0}>{f > pc - 6 ? '50.7%' : f > tip - 4 ? '47.6%' : '253 chances'}</Head>
      {f > tip - 4 && <Tag x={540} y={400} at={tip - 4} size={64} color="#fff">{f > pc - 6 ? '23 people' : '22 people'}</Tag>}
      <Tag x={540} y={1202} at={8} size={42} color="#ffffffcc">assumes 365 equally likely birthdays</Tag>
      <S>
        {Array.from({length: 40}, (_, i) => { const y = ((random('ty' + i) * 1500 + f * (9 + random('ts' + i) * 8)) % 1500) + 200; return <g key={i} transform={`translate(${random('tx' + i) * 1080} ${y}) rotate(${f * 2 + i * 50})`} opacity={0.3}><rect x={-38} y={-22} width={76} height={44} rx={8} fill={[YEL, PINK, TEAL][i % 3]} /></g>; })}
        <path d={`M ${arc(0, 400)} A 400 400 0 0 1 ${arc(1, 400)}`} fill="none" stroke={INK} strokeWidth={150} strokeLinecap="round" /><path d={`M ${arc(0, 400)} A 400 400 0 0 1 ${arc(0.5, 400)}`} fill="none" stroke="#6C7FD8" strokeWidth={118} strokeLinecap="round" /><path d={`M ${arc(0.5, 400)} A 400 400 0 0 1 ${arc(1, 400)}`} fill="none" stroke={over > 0.9 ? '#7CFFB0' : '#3FAF63'} strokeWidth={118} strokeLinecap="round" /><path d={`M ${arc(0.5, 330)} L ${arc(0.5, 480)}`} stroke="#fff" strokeWidth={14} />
        <text x={215} y={1140} fontFamily="B8" fontSize={54} fill="#fff" textAnchor="middle">no match</text><text x={865} y={1140} fontFamily="B8" fontSize={54} fill="#fff" textAnchor="middle">match</text><text x={540} y={505} fontFamily="B8" fontSize={60} fill="#fff" textAnchor="middle">50%</text>
        <g transform={`rotate(${a} 540 1010)`}><path d="M 540 984 L 880 1010 L 540 1036 Z" fill="#fff" {...stroke} /></g><circle cx={540} cy={1010} r={52} fill={PINK} {...stroke} />
      </S>
      <Pill text="more likely than not!" x={540} y={1330} at={pc} bg={TEAL} color={INK} size={64} />
    </Stage>
  );
};

const gx = (n: number) => 160 + (n / 75) * 800, gy = (p: number) => 1200 - p * 610;
const More: React.FC = () => {
  const f = useCurrentFrame(); const a = cue('more', 'forty'), e = cue('more', 'eighty'), sv = cue('more', 'seventy'), nn = cue('more', 'ninety'); const n = f < sv ? lerp(f, a - 2, e + 4, 23, 40) : lerp(f, sv - 2, nn + 4, 40, 70);
  const pts = Array.from({length: 80}, (_, i) => (i / 79) * n).map((v) => `${gx(v)} ${gy(pMatch(v))}`).join(' L '); const p = pMatch(n) * 100;
  const Dot = ({k, t, at, dy = -44, anchor = 'end' as const}: {k: number; t: string; at: number; dy?: number; anchor?: 'end' | 'middle'}) => f > at ? <g><line x1={gx(k)} x2={gx(k)} y1={gy(pMatch(k))} y2={1200} stroke={YEL} strokeWidth={6} strokeDasharray="16 14" /><circle cx={gx(k)} cy={gy(pMatch(k))} r={24 * sp(f, at, 9)} fill={YEL} stroke={INK} strokeWidth={8} /><text x={gx(k)} y={1262} textAnchor="middle" fontFamily="B8" fontSize={54} fill={YEL}>{k}</text></g> : null;
  return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFD4FF">
      <div style={{position: 'absolute', top: 130, width: '100%', textAlign: 'center', ...label(230, YEL)}}>{p > 99 ? (Math.floor(p * 10) / 10).toFixed(1) : Math.round(p)}%</div>
      <Tag x={540} y={400} at={0} size={62} color="#fff">{Math.round(n)} people</Tag>
      <S>
        <path d="M 160 570 V 1200 H 980" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><line x1={160} x2={980} y1={gy(1)} y2={gy(1)} stroke="#ffffff66" strokeWidth={6} strokeDasharray="18 16" /><line x1={160} x2={980} y1={gy(0.5)} y2={gy(0.5)} stroke="#ffffff66" strokeWidth={6} strokeDasharray="18 16" />
        <text x={146} y={gy(1) + 14} textAnchor="end" fontFamily="B8" fontSize={40} fill="#fff">100%</text><text x={146} y={gy(0.5) + 14} textAnchor="end" fontFamily="B8" fontSize={40} fill="#fff">50%</text>
        <path d={`M ${pts} L ${gx(n)} 1200 L 160 1200 Z`} fill="#FF5C8A55" /><path d={'M ' + pts} fill="none" stroke={INK} strokeWidth={32} strokeLinecap="round" /><path d={'M ' + pts} fill="none" stroke={PINK} strokeWidth={20} strokeLinecap="round" />
        <Dot k={23} t="" at={0} /><Dot k={40} t="" at={e} /><Dot k={70} t="" at={nn} />
        <Guy x={gx(n)} y={gy(pMatch(n)) - 96} s={0.62} i={4} f={f} hat happy={f > nn} />
      </S>
      <Tag x={540} y={1370} at={4} size={48} color="#ffffffcc">people in the room</Tag>
    </Stage>
  );
};

const JERSEY = ['#E5383B', '#2E7BE8', '#FFD23F', '#2FB36B', '#F6F6FA', '#FF8A3D', '#7A4BD0', '#59C7E8'];
const Shirt: React.FC<{x: number; y: number; s: number; c: string; n?: string; dim?: boolean}> = ({x, y, s, c, n = '23', dim}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={dim ? 0.3 : 1}><path d="M -40 -84 Q 0 -56 40 -84 L 100 -48 L 76 6 L 54 -4 V 88 H -54 V -4 L -76 6 L -100 -48 Z" fill={c} {...stroke} /><text y={44} textAnchor="middle" fontFamily="B8" fontSize={78} fill={c === '#F6F6FA' || c === '#FFD23F' ? INK : '#fff'}>{n}</text></g>
);
const Pitch: React.FC = () => <S>{Array.from({length: 11}, (_, i) => <rect key={i} x={0} y={i * 180} width={1080} height={180} fill={i % 2 ? '#2FA45A' : '#288F4E'} />)}<g fill="none" stroke="#ffffff66" strokeWidth={9}><circle cx={540} cy={860} r={330} /><path d="M 0 860 H 1080" /></g></S>;
const Cup: React.FC = () => {
  const f = useCurrentFrame(); const t = cue('cup', 'thirty'), w = cue('cup', 'world'), e = cue('cup', 'each'); const bx = f * 21 - 120, by = 860 - Math.abs(Math.sin(f / 8)) * 330;
  return (
    <Stage top="#2FA45A" bottom="#0D4A28">
      <Pitch />
      {f < w - 4 ? <Head y={170} size={135}>real <span style={{color: YEL}}>life</span></Head> : <><Head y={140} size={128} at={w - 4} color={YEL}>World Cup</Head><Head y={262} size={128} at={w}>{f < t ? '2014' : f < cue('cup', 'twenty', 1) ? '32 teams' : '23 players each'}</Head></>}
      <S>{f < t - 4 ? <g transform={`translate(${Math.min(540, bx)} ${bx > 540 ? 900 - Math.abs(Math.sin(f / 7)) * 120 : by}) rotate(${Math.min(540, bx) * 0.7 + f * 2})`}><circle r={150} fill="#fff" {...stroke} strokeWidth={12} /><path d="M 0 -56 L 54 -17 L 33 46 H -33 L -54 -17 Z" fill={INK} />{[0, 72, 144, 216, 288].map((a) => <g key={a} transform={`rotate(${a})`}><path d="M 0 -56 V -100" stroke={INK} strokeWidth={9} /><path d="M -40 -142 L -24 -100 H 24 L 40 -142 Q 0 -158 -40 -142 Z" fill={INK} /></g>)}</g>
        : Array.from({length: 32}, (_, i) => <Shirt key={i} x={102 + (i % 8) * 125} y={560 + Math.floor(i / 8) * 215} s={0.56 * sp(f, t - 4 + i * 0.7)} c={JERSEY[(i * 5) % 8]} />)}</S>
    </Stage>
  );
};
const HALF = Array.from({length: 32}, (_, i) => i).sort((a, b) => random('hf' + a) - random('hf' + b)).slice(0, 16);
const Half: React.FC = () => {
  const f = useCurrentFrame(); const sx = cue('half', 'sixteen'), hf = cue('half', 'half'); const cnt = Math.floor(lin(f, 6, sx + 4, 0, 16));
  return (
    <Stage top="#2FA45A" bottom="#0D4A28">
      <Pitch />
      <Head y={130} size={220} color={YEL}>{cnt}<span style={{color: '#fff', fontSize: 120}}> of 32</span></Head>
      <Tag x={540} y={390} at={2} size={58} color="#fff">teams with a shared birthday</Tag>
      <S>{Array.from({length: 32}, (_, i) => { const k = HALF.indexOf(i); const on = k >= 0 && k < cnt; return <g key={i}><Shirt x={102 + (i % 8) * 125} y={560 + Math.floor(i / 8) * 215} s={0.56 * (on ? 1.05 : 1)} c={JERSEY[(i * 5) % 8]} dim={f > hf - 6 && k < 0} />{on && <Cake x={102 + (i % 8) * 125} y={644 + Math.floor(i / 8) * 215} s={0.42 * sp(f, 6 + (k / 16) * (sx - 2), 9)} f={f + i} />}</g>; })}</S>
      <Stamp text="EXACTLY HALF" x={540} y={1370} at={hf - 4} size={96} rot={-5} />
    </Stage>
  );
};

const Months: React.FC = () => {
  const f = useCurrentFrame(); const bu = cue('months', 'bunch'), m = cue('months', 'more'); const k = lerp(f, bu - 6, bu + 10, 0, 1); const H = [5, 4, 5, 4, 5, 6, 8, 9, 9, 7, 5, 5];
  return (
    <Stage top="#A02ACB" bottom="#2F0A57" light="#FFC9F2" floor={1210}>
      <Head y={150} size={f < m - 4 ? 104 : 128} at={f < m - 4 ? 0 : m - 4}>{f < m - 4 ? <>birthdays <span style={{color: YEL}}>bunch up</span></> : <>more <span style={{color: YEL}}>matches!</span></>}</Head>
      <S>{H.map((h, i) => { const n = 6 + (h - 6) * k; const hot = f > m - 4 && h >= 8; return <g key={i}>{Array.from({length: 9}, (_, j) => j < Math.round(n) ? <circle key={j} cx={122 + i * 76} cy={1170 - j * 78 + (hot ? Math.sin(f / 3 + j) * 6 : 0)} r={34 * sp(f, i + j * 1.2)} fill={hot ? YEL : [PINK, TEAL, ORG, SKY][i % 4]} stroke={INK} strokeWidth={7} /> : null)}<text x={122 + i * 76} y={1274} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff">{'JFMAMJJASOND'[i]}</text></g>; })}</S>
      <Tag x={540} y={1370} at={4} size={44} color="#ffffffcc">just a sketch</Tag>
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const c = cue('end', 'count'), tw = cue('end', 'twenty'), as = cue('end', 'asking'); const n = Math.max(1, Math.floor(lin(f, c - 6, tw + 6, 1, 23.99)));
  return (
    <Stage {...PARTY} rays>
      <S><Bunting y={96} /></S>
      <Head y={205} size={185} color={YEL} at={-10}>{n >= 23 ? '23 PEOPLE' : n}</Head>
      <S>{SEAT.map(([x, y], i) => { const k = i < n ? sp(f, i ? c - 6 + (i / 23) * (tw + 12 - c) : -10, 11) : 0; return k > 0.02 ? <Guy key={i} x={x} y={y} s={0.98 * k} i={i} f={f} hat /> : null; })}</S>
      {f > as - 6 && <S><g transform={`translate(620 1335) scale(${sp(f, as - 6, 11) * 0.94})`}><path d="M -330 -62 H 330 Q 370 -62 370 -22 V 40 Q 370 80 330 80 H -330 Q -370 80 -370 40 L -420 90 L -370 0 V -22 Q -370 -62 -330 -62 Z" fill={CREAM} {...stroke} /><text y={32} textAnchor="middle" fontFamily="B8" fontSize={66} fill={INK}>when’s your birthday?</text></g></S>}
      <Huh mood="explaining" x={120} y={1225} h={220} at={as - 10} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook}, wait: {hue: SKY, C: Wait}, you: {hue: TEAL, C: You}, any: {hue: ORG, C: Any}, pairs: {hue: TEAL, C: Pairs}, odds: {hue: RED, C: Odds},
  more: {hue: SKY, C: More}, cup: {hue: TEAL, C: Cup}, half: {hue: TEAL, C: Half}, months: {hue: PINK, C: Months}, end: {hue: PINK, C: End},
};
