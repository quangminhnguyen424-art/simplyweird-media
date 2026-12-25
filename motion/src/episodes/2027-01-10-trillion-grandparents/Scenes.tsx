import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Earth} from '../../money';
import {ThreadBall} from '../../dna';
import {Bubble} from '../../roadtrip';
import {Person, HeadDot} from '../../people';
import {Bust, Grandma, Crown, Stadium, School, Seat, Toilet, Bus, Tree} from '../../family';
import {makeCue} from '../../sync';
import timing from './timing.json';

// 2^40 ancestors, and why they were the same people. Maths and sources: research.md.
export const title = 'how many ancestors do you have?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const num = (n: number) => Math.round(n).toLocaleString('en-US');

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const tr = cue('hook', 'trillion'), im = cue('hook', "That's"), so = cue('hook', 'So');
  if (f > so - 5) return (
    <Stage top="#7A3BE0" bottom="#22104F" light="#FFD1F5" rays><Head y={150} size={122} at={so - 5}>where did they</Head><Head y={300} size={190} color={YEL} at={cue('hook', 'all') - 3}>ALL GO?</Head>
      <S>{Array.from({length: 24}, (_, i) => { const a = i * 0.2618 * 2 + 0.2, q = lin(f, so - 5, so + 40, 330, 760); return <g key={i} opacity={Math.max(0, 1 - (q - 330) / 400)}><Bust x={540 + Math.cos(a) * q} y={900 + Math.sin(a) * q * 0.8} s={1.5} i={i} /></g>; })}</S><Huh mood="shocked" x={540} y={580} h={640} at={so - 5} /></Stage>);
  return (
    <Stage top="#12A36B" bottom="#06382F" light="#E2FFD9" floor={1290} rays>
      <S><Tree x={540} y={1160} w={1000} dy={165} rows={[1, 2, 4, 8, 14]} grow={(r) => (r ? sp(f, -40 + r * 11, 13) : 1)} head={0.85} /></S>
      <Head y={135} size={92} at={-30}>your family tree needs</Head><Head y={255} size={170} color={YEL} at={tr - 5}>1 TRILLION</Head>
      {f > im && <Stamp text="IMPOSSIBLE" x={540} y={800} at={cue('hook', 'impossible') - 3} size={140} />}
    </Stage>
  );
};

const Double: React.FC = () => {
  const f = useCurrentFrame(); const c = [0, cue('double', 'Two') - 3, cue('double', 'Four') - 3, cue('double', 'Eight') - 3], ev = cue('double', 'Every'), db = cue('double', 'doubles'); const n = f < c[2] ? 2 : f < c[3] ? 4 : 8;
  return (
    <Stage top="#0FA3A3" bottom="#063447" light="#D9FFF6" floor={1290} rays>
      {f < ev - 4 ? <><Head y={130} size={220} color={YEL} at={c[n === 2 ? 1 : n === 4 ? 2 : 3]}>{n}</Head><Head y={350} size={96} at={c[n === 2 ? 1 : n === 4 ? 2 : 3]}>{n === 2 ? 'parents' : n === 4 ? 'grandparents' : 'great-grandparents'}</Head></> : <><Head y={150} size={120} at={ev - 4}>every step back</Head><Head y={280} size={190} color={YEL} at={db - 5}>× 2</Head></>}
      <S><Tree x={540} y={1200} w={1020} dy={225} rows={[1, 2, 4, 8]} grow={(r) => (r ? sp(f, c[r], 11) : 1)} head={1.15} /></S><Pill text="you" x={690} y={1210} bg={PINK} size={60} at={2} />
    </Stage>
  );
};

const Ten: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('ten', 'thousand'), wh = cue('ten', 'whole', 0), ju = cue('ten', 'just');
  if (f < wh - 6) { const k = lin(f, 0, th + 24, 40, 1024); return (
    <Stage top="#3B62D9" bottom="#101F57" light="#DDE6FF" rays><Head y={135} size={120}>10 steps back</Head><Head y={260} size={200} color={YEL} at={th - 8}>{num(k)}</Head>
      <S>{Array.from({length: Math.floor(k)}, (_, i) => <Bust key={i} x={40 + (i % 32) * 32.3} y={510 + Math.floor(i / 32) * 28} s={0.48} i={i} />)}</S></Stage>); }
  return (
    <Stage top="#7FB2FF" bottom="#2E6B4A" light="#FFFFFF" floor={1180}><Head y={135} size={120} at={wh - 6}>{f < ju - 3 ? 'a whole' : 'just to make'}</Head><Head y={265} size={f < ju - 3 ? 140 : 230} color={YEL} at={f < ju - 3 ? wh - 4 : cue('ten', 'you') - 4}>{f < ju - 3 ? 'HIGH SCHOOL' : 'YOU'}</Head>
      <S><School x={540} y={1130} s={1.05 * sp(f, wh - 6, 13)} />{Array.from({length: 46}, (_, i) => { const r = Math.floor(i / 16); return <Bust key={i} x={(i % 16) * 70 + (r % 2) * 35} y={1190 + r * 62 + Math.abs(Math.sin(f / 4 + i)) * -14} s={1.2} i={i + 90} />; })}</S>
      {f > ju - 3 && <Huh mood="laughing" x={540} y={760} h={470} at={cue('ten', 'you') - 5} />}</Stage>
  );
};

const Twenty: React.FC = () => {
  const f = useCurrentFrame(); const mi = cue('twenty', 'million'), fo = cue('twenty', 'fourteen'), sf = cue('twenty', 'stadiums'); const n = Math.floor(lin(f, fo - 10, sf + 4, 0, 14.99));
  return (
    <Stage top="#F0832B" bottom="#6B1F12" light="#FFF0C0" rays><Head y={135} size={116}>{f < fo - 8 ? '20 steps back' : 'giant stadiums'}</Head><Head y={255} size={f < fo - 8 ? 176 : 210} color={YEL} at={f < fo - 8 ? mi - 6 : fo - 8}>{f < fo - 8 ? num(lin(f, mi - 8, mi + 14, 1024, 1048576)) : Math.max(1, n)}</Head>
      <S>{f < fo - 8 ? <Stadium x={540} y={950} s={3.4 * sp(f, 4, 13)} id={0} /> : Array.from({length: n}, (_, i) => { const r = Math.floor(i / 3), c = i % 3; const X = r === 4 ? 370 + c * 340 : 200 + c * 340; return <Stadium key={i} x={X} y={560 + r * 178} s={1.1 * sp(f, fo - 10 + i * ((sf + 14 - fo) / 15), 11)} id={i} />; })}</S>
    </Stage>
  );
};

const Thirty: React.FC = () => {
  const f = useCurrentFrame(); const tw = cue('thirty', 'twelve'), bi = cue('thirty', 'billion'), bu = cue('thirty', 'But'), fo = cue('thirty', 'four'); const a = lin(f, 0, bi + 6, 0.6, 10), b = lin(f, fo - 8, fo + 14, 0, 4);
  const col = (X: number, n: number, seed: number) => Array.from({length: Math.ceil(n) * 5}, (_, i) => <Bust key={i} x={X + (i % 5) * 72} y={1290 - Math.floor(i / 5) * 78} s={1.12} i={i + seed} />);
  return (
    <Stage top="#8A2BA8" bottom="#2A0B45" light="#FFD1F5" floor={1330} rays><Head y={135} size={f < tw - 4 ? 130 : 112}>{f < tw - 4 ? '30 steps back' : f < bu - 4 ? 'the year 1250' : 'uh oh.'}</Head>
      {f > bi - 5 && <Head y={262} size={150} color={YEL} at={f < bu - 4 ? bi - 5 : bu - 4}>{f < bu - 4 ? '1 BILLION' : 'NOT ENOUGH'}</Head>}
      <S>{col(110, a, 5)}{f > bu && col(680, b, 400)}{f > fo + 10 && <g opacity={lin(f, fo + 10, fo + 18, 0, 1)}><rect x={640} y={555} width={364} height={420} rx={30} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="30 22" /><text x={822} y={830} textAnchor="middle" fontFamily="B8" fontSize={210} fill="#fff" stroke={INK} strokeWidth={22} paintOrder="stroke">?</text></g>}</S>
      {f > bi && <Pill text="you need" x={254} y={1385} at={bi} bg={PINK} size={54} />}{f > bu && <Pill text="Earth had" x={822} y={1385} at={bu} bg={TEAL} size={54} />}{f > fo + 4 && <Pill text="400 million" x={822} y={500} at={fo + 4} bg={YEL} color={INK} size={54} />}
    </Stage>
  );
};

const Forty: React.FC = () => {
  const f = useCurrentFrame(); const ab = cue('forty', 'About'), tr = cue('forty', 'trillion'), ni = cue('forty', 'nine'), ev = cue('forty', 'every');
  if (f < ni - 6) return (
    <Stage top="#241A78" bottom="#080525" light="#C38BFF"><Stars n={90} /><Head y={135} size={f < ab - 3 ? 150 : 94} at={f < ab - 3 ? 0 : ab - 3}>{f < ab - 3 ? '40 STEPS' : 'about 1,000 years ago'}</Head>
      <S><Earth x={540} y={930} r={235} turn={f * 2} id="fo" />{Array.from({length: 150}, (_, i) => { const ring = Math.floor(i / 50), a = i * 0.12566 + ring * 0.06 + f / 90, q = 272 + ring * 76, k = sp(f, 4 + (i % 50) * 0.5 + ring * (tr - 4) / 3, 13); return <g key={i} transform={`rotate(${a * 57.3 + 90} ${540 + Math.cos(a) * q} ${930 + Math.sin(a) * q})`}><Bust x={540 + Math.cos(a) * q} y={930 + Math.sin(a) * q} s={(0.7 + ring * 0.2) * k} i={i} /></g>; })}</S>
      {f > tr - 6 && <Head y={258} size={170} color={YEL} at={tr - 6}>1 TRILLION</Head>}</Stage>);
  return (
    <Stage top="#C2274B" bottom="#4A0B22" light="#FFD0D8" rays><Head y={130} size={220} color={YEL} at={ni - 5}>9 TIMES</Head><Head y={350} size={92} at={ev - 4}>every human ever</Head>
      <S>{Array.from({length: 9}, (_, i) => { const k = sp(f, ni - 4 + i * 3, 11), X = 210 + (i % 3) * 330, Y = 600 + Math.floor(i / 3) * 270; return <g key={i} transform={`translate(${X} ${Y}) scale(${k})`}><rect x={-145} y={-112} width={290} height={224} rx={34} fill={[SKY, TEAL, ORG][(i + Math.floor(i / 3)) % 3]} {...st} />{Array.from({length: 12}, (_, q) => <Bust key={q} x={-105 + (q % 4) * 70} y={-72 + Math.floor(q / 4) * 66} s={0.95} i={q + i * 12} />)}</g>; })}</S>
      {f > ev + 8 && <Pill text="about 117 billion in each box" x={540} y={1370} at={ev + 8} bg={PINK} size={48} />}</Stage>
  );
};

const Seats: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('seats', 'The'), sa = cue('seats', 'same'), o1 = cue('seats', 'Over'), o2 = cue('seats', 'over', 1); const lit = f > th - 4;
  return (
    <Stage top={lit ? '#5A2A9C' : '#22143F'} bottom="#12082B" light="#FFE9A8" rays={lit}><Head y={140} size={lit ? 120 : 128} at={lit ? th - 4 : 0}>{lit ? 'the same' : "who's sitting"}</Head><Head y={275} size={lit ? 190 : 122} color={YEL} at={lit ? sa - 4 : 6}>{lit ? 'PEOPLE' : 'in those seats?'}</Head>
      <S>{Array.from({length: 15}, (_, i) => { const r = Math.floor(i / 5), c = i % 5; const who = [3, 8, 2][(i * 2 + r) % 3], T = [sa - 4, o1 - 4, o2 - 4][r]; const k = sp(f, T + c * 1.6, 11); return <Seat key={i} x={118 + c * 211} y={760 + r * 270} s={1.05}>{lit ? <g transform={`translate(0 ${60 + (1 - k) * 150})`} opacity={k > 0.5 ? 1 : 0}><Person x={0} y={0} s={0.92} i={who} arms={f > T + 14 ? 0.7 + 0.2 * Math.sin(f / 3 + i) : 0} /></g> : <text y={-55} textAnchor="middle" fontFamily="B8" fontSize={100} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">?</text>}</Seat>; })}</S>
    </Stage>
  );
};

const Fold: React.FC = () => {
  const f = useCurrentFrame(); const co = cue('fold', 'cousins'), us = cue('fold', 'usually'), so = cue('fold', 'So'), gr = cue('fold', 'growing');
  if (f < so - 5) return (
    <Stage top="#FF7A9C" bottom="#6B163A" light="#FFE3EC" floor={1290} rays><Head y={140} size={f < us - 4 ? 126 : 150} at={f < us - 4 ? 0 : us - 4}>{f < us - 4 ? 'distant cousins' : 'NO IDEA'}</Head>
      <S><Person x={330} y={1300} s={2.7} i={13} arms={f > us ? 0.3 : 0} /><Person x={750} y={1300} s={2.7} i={2} flip arms={f > us ? 0.3 : 0} />{f > co && f < us && <path d="M 0 40 C -70 0 -50 -52 -14 -40 Q 0 -34 0 -16 Q 0 -34 20 -40 C 60 -48 70 0 0 40 Z" transform={`translate(540 590) scale(${2.4 * sp(f, co, 8) + 0.15 * Math.sin(f / 3)})`} fill={RED} {...st} strokeWidth={5} />}
        <Bubble x={60} y={390} w={440} h={210} tx={330} ty={660} k={sp(f, us, 12)} lines={["wait, your", "grandma too?"]} size={66} /><Bubble x={580} y={430} w={430} h={150} tx={750} ty={660} k={sp(f, cue('fold', 'related') - 8, 12)} lines={['...uh oh']} size={74} /></S></Stage>);
  const g = (r: number) => sp(f, r < 4 ? so - 16 + r * 4 : gr - 4 + (r - 4) * 6, 13);
  return (
    <Stage top="#12A36B" bottom="#06382F" light="#E2FFD9" floor={1330} rays><Head y={135} size={120} at={so - 5}>branches grow</Head><Head y={262} size={130} color={YEL} at={gr - 4}>back together</Head>
      <S><Tree x={540} y={1260} w={1000} dy={138} rows={[1, 2, 4, 8, 7, 5, 4]} grow={(r) => (r ? g(r) : 1)} head={0.95} same={(r, i) => (r > 3 ? 60 + i + (r % 2) * 9 : null)} /></S></Stage>
  );
};

const King: React.FC = () => {
  const f = useCurrentFrame(); const ta = cue('king', 'tangled'), eu = cue('king', 'Europe'), al = cue('king', 'almost'), de = cue('king', 'descendants'), an = cue('king', 'ancestor'), ki = cue('king', 'Kings'), fa = cue('king', 'Farmers'), gu = cue('king', 'And', 0), to = cue('king', 'toilet');
  if (f < cue('king', 'if') - 4) return <Stage top="#7A3BE0" bottom="#22104F" light="#FFD1F5" rays><Head y={150} size={190} color={YEL} at={ta - 5}>TANGLED</Head><S><ThreadBall x={540} y={900} r={330 * sp(f, 0, 12)} f={f * 2} c={['#B9763F', '#D9A05B', '#7A4A2A']} />{[0, 1, 2, 3, 4, 5].map((i) => <g key={i} transform={`translate(${540 + Math.cos(i * 1.05 + f / 40) * 250} ${900 + Math.sin(i * 1.05 + f / 40) * 250}) scale(1.6)`}><HeadDot i={i * 3} /></g>)}</S></Stage>;
  if (f < ki - 5) { const y = f > al - 4; return (
    <Stage top="#0E6FA8" bottom="#04213F" light="#CFF4FF" floor={1330} rays><Head y={140} size={y ? 106 : 118} at={y ? al - 4 : eu - 30}>{y ? 'almost anyone there' : 'if your family is'}</Head><Head y={268} size={y ? 122 : 136} color={YEL} at={y ? al + 8 : eu - 5}>{y ? '1,000 years ago' : 'from EUROPE'}</Head>
      <S>{Array.from({length: 21}, (_, i) => { const r = Math.floor(i / 7), c = i % 7; const gone = i === 5 || i === 16; const T = al + i * 1.2; return <g key={i} opacity={gone && f > de - 6 ? 0.25 : 1}><Person x={96 + c * 148} y={790 + r * 265} s={1.02 * sp(f, y ? T - 30 : 0 + i, 12)} i={i + 30} arms={f > an - 5 && !gone ? 0.8 : 0} /></g>; })}</S>
      {f > de - 4 && f < an - 6 && <Pill text="if they have descendants today" x={540} y={470} at={de - 4} bg={TEAL} size={48} />}{f > an - 6 && <Pill text="YOUR ANCESTORS (probably)" x={540} y={470} at={an - 6} bg={PINK} size={56} />}</Stage>); }
  const w = f < fa - 5 ? 0 : f < gu - 4 ? 1 : 2;
  return (
    <Stage top={['#8A2BA8', '#5BA83B', '#C98A2B'][w]} bottom={['#2A0B45', '#1D4A1B', '#5A2A0C'][w]} light="#FFF3C8" floor={1290} rays><Head y={145} size={[210, 180, 122][w]} color={w < 2 ? YEL : '#fff'} at={[ki, fa, gu][w] - 4}>{['KINGS', 'FARMERS', 'and this guy'][w]}</Head>
      <S>{w === 0 && <g><path d="M 300 1290 Q 330 860 540 850 Q 750 860 780 1290 Z" fill="#D6314F" {...st} strokeWidth={13} /><Person x={540} y={1300} s={3.1} i={5} /><Crown x={540} y={568} s={2.5 * sp(f, ki, 9)} /></g>}
        {w === 1 && <g>{[0, 1, 2, 3, 4, 5, 6].map((i) => <path key={i} d={`M ${60 + i * 160} 1330 Q ${50 + i * 160} 1200 ${70 + i * 160 + Math.sin(f / 5 + i) * 14} 1080`} stroke={YEL} strokeWidth={22} strokeLinecap="round" fill="none" />)}<Person x={540} y={1300} s={3.1} i={2} arms={0.4} /><ellipse cx={540} cy={612} rx={210} ry={40} fill="#E8C46A" {...st} strokeWidth={12} /><path d="M 430 606 Q 440 500 540 500 Q 640 500 650 606 Z" fill="#E8C46A" {...st} strokeWidth={12} /></g>}
        {w === 2 && <g><Toilet x={740} y={1300} s={1.75 * sp(f, to - 24, 11)} /><Person x={330} y={1300} s={2.9} i={14} arms={0.35 + 0.12 * Math.sin(f / 2)} /><g transform={`rotate(${Math.sin(f / 2) * 9} 450 960)`}><path d="M 430 1240 L 560 760" stroke={INK} strokeWidth={36} strokeLinecap="round" /><path d="M 430 1240 L 560 760" stroke="#B9763F" strokeWidth={18} strokeLinecap="round" /><path d="M 530 770 L 600 790 L 610 680 L 550 664 Z" fill="#FFF0C0" {...st} /></g>{f > to - 4 && [0, 1, 2].map((i) => <path key={i} d={`M ${670 + i * 70} ${900 - ((f * 3 + i * 30) % 90)} q 22 -26 0 -52 q -22 -26 0 -52`} stroke="#A8E05F" strokeWidth={16} strokeLinecap="round" fill="none" />)}</g>}</S>
      {w === 2 && f > to - 5 && <Pill text="king's toilet" x={740} y={1385} at={to - 5} bg={PINK} size={58} />}</Stage>
  );
};

const BusScene: React.FC = () => {
  const f = useCurrentFrame(); const go = cue('bus', 'Go'), gm = cue('bus', 'grandma'), hi = cue('bus', 'So'), it = cue('bus', "It's");
  if (f < go - 5) return (
    <Stage top="#7FB2FF" bottom="#3B62D9" light="#FFFFFF" floor={1240}><Head y={140} size={130}>that stranger</Head><Head y={275} size={140} color={YEL} at={cue('bus', 'bus') - 4}>on the bus?</Head>
      <S><Bus x={540 - (1 - sp(f, -6, 15)) * 900} y={1240} s={1.1} f={f} /><path d="M -24 -80 H 24 V -10 H 58 L 0 60 L -58 -10 H -24 Z" transform={`translate(633 ${660 + Math.sin(f / 3) * 14}) scale(1.2)`} fill={RED} {...st} /></S></Stage>);
  if (f < hi - 5) { const k = lerp(f, go - 4, gm, 0, 1), y = 1240; return (
    <Stage top="#5A2A9C" bottom="#1C0940" light="#FFE9A8" floor={1330} rays><Head y={140} size={f < gm - 5 ? 140 : 120} at={f < gm - 5 ? go - 5 : gm - 5}>{f < gm - 5 ? 'go far back...' : 'you share a'}</Head>{f > gm - 5 && <Head y={265} size={180} color={YEL} at={gm - 4}>GRANDMA</Head>}
      <S>{[[190, 1], [890, -1]].map(([x, d]) => Array.from({length: 7}, (_, i) => { const q = i / 6, X = (t: number) => x + (540 - x) * t ** 1.6 + d * -40 * Math.sin(t * 9), Y = (t: number) => y - 430 * t; const on = k > q * 0.95; return on ? <g key={x + '-' + i}>{i > 0 && <><path d={`M ${X((i - 1) / 6)} ${Y((i - 1) / 6)} L ${X(q)} ${Y(q)}`} stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d={`M ${X((i - 1) / 6)} ${Y((i - 1) / 6)} L ${X(q)} ${Y(q)}`} stroke={YEL} strokeWidth={12} strokeLinecap="round" /></>}{i < 6 && <g transform={`translate(${X(q)} ${Y(q)}) scale(${i ? 0.95 : 1.7})`}><HeadDot i={i ? x + i : x > 500 ? 14 : 6} /></g>}</g> : null; }))}{f > gm - 6 && <Grandma x={540} y={930} s={1.36 * sp(f, gm - 6, 9)} arms={0.6} />}</S><Pill text="you" x={190} y={1370} bg={PINK} size={58} at={go} /><Pill text="stranger" x={870} y={1370} bg={TEAL} size={58} at={go + 3} /></Stage>); }
  return (
    <Stage top="#F0832B" bottom="#6B1F12" light="#FFF0C0" floor={1290} rays><Head y={145} size={f < it - 4 ? 190 : 180} color={YEL} at={f < it - 4 ? hi - 5 : it - 4}>{f < it - 4 ? 'SAY HI' : "IT'S FAMILY"}</Head>
      <S><Person x={770} y={1300} s={2.8} i={14} arms={0.75 + 0.2 * Math.sin(f / 2.5)} />{f > it - 4 && <Grandma x={540} y={760} s={1.3 * sp(f, it - 4, 9)} arms={0.8} />}</S><Huh mood="laughing" x={300} y={700} h={600} at={hi - 5} /></Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: TEAL, C: Hook}, double: {hue: TEAL, C: Double}, ten: {hue: SKY, C: Ten}, twenty: {hue: ORG, C: Twenty}, thirty: {hue: PINK, C: Thirty}, forty: {hue: PINK, C: Forty},
  seats: {hue: PINK, C: Seats}, fold: {hue: TEAL, C: Fold}, king: {hue: SKY, C: King}, bus: {hue: ORG, C: BusScene},
};
