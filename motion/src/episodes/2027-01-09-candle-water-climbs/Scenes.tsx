import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, PINK, YEL, TEAL, RED, Huh} from '../../kit';
import {Stage, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Person, stroke} from '../../people';
import {Rig, FlameUp} from '../../candle';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Why does water climb into a glass over a candle? Sources: research.md. Oxygen loss plays a small part, so the script says "mostly wrong".
export const title = 'why does the water climb?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const Blu: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: '#7FD0FF'}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const Table: React.FC<{c?: string}> = ({c = '#4A2A5E'}) => <rect x={-20} y={1230} width={1120} height={760} fill={c} {...stroke} strokeWidth={13} />;
const At: React.FC<{x?: number; y?: number; s?: number; children: React.ReactNode}> = ({x = 540, y = 1240, s = 1.12, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
const Arrow: React.FC<{x: number; y: number; rot: number; k?: number; c?: string; s?: number}> = ({x, y, rot, k = 1, c = YEL, s = 1}) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${k * s})`}><path d="M -110 -28 H 20 V -72 L 110 0 L 20 72 V 28 H -110 Z" fill={c} {...stroke} strokeWidth={13} /></g>;
const Gas: React.FC<{x: number; y: number; c: string; t: string; r?: number; k?: number; mood?: 'ok' | 'scared'}> = ({x, y, c, t, r = 62, k = 1, mood}) => <g transform={`translate(${x} ${y}) scale(${k})`}><circle r={r} fill={c} {...stroke} strokeWidth={11} /><T x={0} y={mood ? r * 0.62 : r * 0.28} s={r * (t.length > 2 ? 0.66 : 0.84)}>{t}</T>{mood && <g><circle cx={-r * 0.3} cy={-r * 0.3} r={r * 0.13} fill={INK} /><circle cx={r * 0.3} cy={-r * 0.3} r={r * 0.13} fill={INK} /></g>}</g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const wr = cue('hook', 'wrong'), wa = cue('hook', 'Watch'), w2 = cue('hook', 'water');
  if (f < wa - 2) return (
    <Stage top="#1F7A5A" bottom="#0A3326" light="#D6FFE5"><S><rect x={60} y={310} width={960} height={600} rx={24} fill="#1C5B45" stroke="#B87A3E" strokeWidth={26} /><g transform="translate(690 840) scale(0.72)"><Rig f={f} water={lin(f, 0, 34, 0.1, 0.9)} flame={0} smoke /></g><Person f={f} x={260} y={1110} s={1.6} mood={f > wr ? 'shock' : 'happy'} shirt="#7A4BE0" hands={[[130, -190 + Math.sin(f / 4) * 14], [-90, -40]]} feet={[[44, 160], [-44, 160]]} bend={[1, 1]} /></S>
      <Head y={140} size={118} at={-30}>your teacher was</Head><Stamp text="WRONG?" x={540} y={1060} at={wr - 9} size={200} /></Stage>
  );
  return <Stage top="#3B2A86" bottom="#150C3E" light="#BFD4FF" rays><S><Table /><At s={1.2}><Rig f={f} water={lerp(f, w2 - 4, w2 + 24, 0, 0.95)} flame={f < wa + 4 ? 1 : 0} smoke={f > wa + 4} /></At></S><Head y={150} size={132} at={wa - 2}>watch the <Blu>water</Blu></Head></Stage>;
};

const Setup: React.FC = () => {
  const f = useCurrentFrame(); const pu = cue('setup', 'Put'), ov = cue('setup', 'over'), di = cue('setup', 'dies'), cl = cue('setup', 'climbs'), se = cue('setup', 'itself');
  return (
    <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF"><S><Table /><At><Rig f={f} glass={f > pu - 8} lift={lerp(f, pu - 8, ov + 4, 900, 0)} flame={f < 5 ? 0 : f < di ? sp(f, 5, 9) * lin(f, ov + 6, di, 1, 0.55) : lin(f, di, di + 6, 0.55, 0)} face={f > ov + 4 ? 'worried' : 'happy'} smoke={f > di + 4} water={lerp(f, cl - 4, cl + 40, 0, 0.95)} /></At>
      {f > cl && <Arrow x={860} y={960 - Math.sin(f / 5) * 20} rot={-90} k={sp(f, cl, 9)} c="#7FD0FF" />}</S>
      <Head y={140} size={f < pu - 4 ? 118 : 132} at={f < pu - 4 ? 0 : f < di - 4 ? pu - 4 : f < cl - 4 ? di - 4 : f < se - 12 ? cl - 4 : se - 12}>{f < pu - 4 ? <><Yel>candle</Yel> + water</> : f < di - 4 ? <>add a <Yel>glass</Yel></> : f < cl - 4 ? <>flame <Yel>dies</Yel></> : f < se - 12 ? <>water <Blu>climbs!</Blu></> : <>all by <Blu>itself</Blu></>}</Head></Stage>
  );
};

const Claim: React.FC = () => {
  const f = useCurrentFrame(); const at = cue('claim', 'ate'), fi = cue('claim', 'filled'), so = cue('claim', 'Sounds'), mo = cue('claim', 'mostly');
  if (f < fi - 6) return (
    <Stage top="#E8622C" bottom="#5E1A0C" light="#FFE3BD" rays><S><g transform={`translate(540 1330) scale(${3.6})`}><FlameUp f={f} face="none" /><circle cx={-19} cy={-66} r={8} fill={INK} /><circle cx={19} cy={-66} r={8} fill={INK} /><ellipse cy={-32} rx={24} ry={f > at - 6 ? 6 + Math.abs(Math.sin(f / 2.6)) * 16 : 7} fill={INK} /></g>
      {[0, 1, 2, 3, 4, 5].map((i) => { const g = Math.max(0, Math.min(1, (f - at + 6 - i * 5) / 12)); const a = -2.8 + i * 0.5, x = 540 + Math.cos(a) * 420, y = 840 + Math.sin(a) * 400; return g < 1 ? <Gas key={i} x={x + (540 - x) * g} y={y + (1215 - y) * g + Math.sin(f / 6 + i) * 8} c="#BFE3FF" t="O₂" k={1 - g * 0.6} mood="scared" /> : null; })}</S><Head y={140} size={f < at - 5 ? 118 : 122} at={f < at - 5 ? 0 : at - 5}>{f < at - 5 ? <>the <Yel>classic</Yel> answer</> : <>fire ate <Blu>oxygen</Blu></>}</Head></Stage>
  );
  return <Stage top="#C2456B" bottom="#3E0E24" light="#FFD6E4"><S><Table /><At><Rig f={f} flame={0} water={lerp(f, fi - 4, fi + 26, 0, 0.95)} /></At>{f < so && <g opacity={lin(f, so - 6, so, 1, 0)}><rect x={385} y={620} width={310} height={210} rx={24} fill="none" stroke="#fff" strokeWidth={9} strokeDasharray="26 20" /><T x={540} y={750} s={76} c="#fff" o>empty</T></g>}</S>{f > so - 4 && f < mo - 4 && <Huh mood="thinking" x={150} y={430} h={300} at={so - 4} />}<Head y={140} size={124} at={f < so - 4 ? fi - 6 : so - 4}>{f < so - 4 ? <>water <Blu>fills in</Blu></> : <>sounds <Yel>right...</Yel></>}</Head><Stamp text="NOPE*" x={540} y={760} at={mo - 3} size={220} />{f > mo + 8 && <S><T x={540} y={1370} s={62} c="#fff" o>*mostly</T></S>}</Stage>;
};

const Num: React.FC<{n: number}> = ({n}) => { const f = useCurrentFrame(); const k = sp(f, 0, 9); return <g transform={`translate(130 370) scale(${k})`}><circle r={88} fill={RED} {...stroke} strokeWidth={14} /><T x={0} y={44} s={130} c="#fff">{n}</T></g>; };
const One: React.FC = () => {
  const f = useCurrentFrame(); const ou = cue('one', 'out'), ha = cue('one', 'half'), nv = cue('one', 'never'); const k = lin(f, 10, ou, 1, 0.66); const h = 520;
  return (
    <Stage top="#1E78C2" bottom="#0B2A4E" light="#DFF1FF"><S><Table c="#143A66" /><At x={350} s={0.92}><Rig f={f} flame={f < ou ? lin(f, 0, ou, 1, 0.5) : 0} smoke={f > ou} face="worried" /></At>
      <g transform="translate(850 720)"><rect x={-80} y={0} width={160} height={h} rx={26} fill="#ffffff22" {...stroke} strokeWidth={13} /><rect x={-66} y={14 + (h - 28) * (1 - k)} width={132} height={(h - 28) * k} rx={16} fill="#7FD0FF" /><path d={`M -104 ${h / 2} H 104`} stroke={YEL} strokeWidth={12} strokeDasharray="24 16" /><T x={0} y={-30} s={68} c="#fff" o>oxygen</T>{f > ha - 5 && <g transform={`translate(0 ${h * 0.68}) scale(${sp(f, ha - 5, 9)})`}><T x={0} y={0} s={56} c="#fff" o>still</T><T x={0} y={62} s={56} c="#fff" o>here</T></g>}<T x={-168} y={h / 2 + 20} s={56} c={YEL} o>half</T></g><Num n={1} /></S>
      <Head y={140} size={f < ou - 4 ? 122 : 124} at={f < nv - 4 ? 0 : f < ou - 4 ? nv - 4 : f < ha - 5 ? ou - 4 : ha - 5}>{f < nv - 4 ? <>problem <Yel>one</Yel></> : f < ou - 4 ? <><Yel>never</Yel> eats it all</> : f < ha - 5 ? <>flame <Yel>out</Yel></> : <>over <Blu>half</Blu> left</>}</Head></Stage>
  );
};

const Two: React.FC = () => {
  const f = useCurrentFrame(); const al = cue('two', 'gives'), us = cue('two', 'uses'), ca = cue('two', 'carbon'), va = cue('two', 'vapor'); const flow = (i: number, s: number) => ((f - s + i * 14) % 42) / 42;
  return (
    <Stage top="#7A3BD0" bottom="#260B4E" light="#E9D2FF" rays><S><g transform="translate(540 1230) scale(2.5)"><FlameUp f={f} face="happy" /></g>
      {f > us - 5 && [0, 1, 2].map((i) => { const q = flow(i, us - 5); return <Gas key={i} x={60 + q * 400} y={960 + Math.sin(q * 5 + i) * 30} c="#BFE3FF" t="O₂" k={1 - q * 0.55} />; })}
      {f > ca - 5 && [0, 1, 2].map((i) => { const q = flow(i, ca - 5); return <Gas key={i} x={620 + q * 360} y={1010 - q * 420} c="#D8D8E4" t="CO₂" k={0.5 + q * 0.7} r={68} />; })}
      {f > va - 8 && [0, 1, 2].map((i) => { const q = flow(i, va - 8); return <Gas key={i} x={640 + q * 340} y={1130 - q * 90} c="#7FD0FF" t="H₂O" k={0.5 + q * 0.7} r={68} />; })}
      {f > us - 5 && <T x={190} y={820} s={74} c="#fff" o>in</T>}{f > ca - 5 && <T x={900} y={500} s={74} c="#fff" o>out</T>}<Num n={2} /></S>
      <Head y={140} size={122} at={f < al - 5 ? 0 : al - 5}>{f < al - 5 ? <>problem <Yel>two</Yel></> : <>gives gas <Yel>back</Yel></>}</Head></Stage>
  );
};

const Three: React.FC = () => {
  const f = useCurrentFrame(); const wh = cue('three', 'While'), ba = cue('three', 'barely'), bi = cue('three', 'big'), ju = cue('three', 'jump'), af = cue('three', 'after'); const out = f > bi - 2; const w = 0.07 * lin(f, wh, bi, 0, 1) + lerp(f, ju - 3, ju + 26, 0, 0.88);
  const px = (q: number) => 170 + q * 740; const q = lin(f, wh, af + 24, 0, 1), qb = (bi - wh) / (af + 24 - wh);
  return (
    <Stage top="#0E7C86" bottom="#06343A" light="#D6FFF9"><S><Table c="#07454B" /><At y={1130} s={0.98}><Rig f={f} flame={out ? 0 : 0.85} smoke={out} face="worried" water={w} /></At>
      <g transform="translate(0 1300)"><rect x={150} y={-24} width={780} height={56} rx={28} fill="#ffffff2a" {...stroke} strokeWidth={11} /><rect x={160} y={-14} width={Math.max(0, (px(Math.min(q, qb)) - 160))} height={36} rx={18} fill="#FF9A2E" />{q > qb && <rect x={px(qb)} y={-14} width={px(q) - px(qb)} height={36} rx={18} fill="#7FD0FF" />}<circle cx={px(q)} cy={4} r={30} fill="#fff" {...stroke} strokeWidth={11} /></g><T x={330} y={1390} s={58} c="#FFC27A" o>flame on</T>{out && <T x={790} y={1390} s={58} c="#9FDCFF" o>flame off</T>}<Num n={3} /></S>
      <Head y={140} size={f < ba - 5 ? 122 : f < ju - 4 ? 112 : 170} at={f < wh - 4 ? 0 : f < ba - 5 ? wh - 4 : f < ju - 4 ? ba - 5 : ju - 4}>{f < wh - 4 ? <>problem <Yel>three</Yel></> : f < ba - 5 ? <>flame <Yel>burning</Yel></> : f < ju - 4 ? <>water <Yel>barely</Yel> moves</> : <Blu>JUMP!</Blu>}</Head></Stage>
  );
};

const Hot: React.FC = () => {
  const f = useCurrentFrame(); const he = cue('hot', 'heats'), sw = cue('hot', 'swells'), pu = cue('hot', 'pushes'), bu = cue('hot', 'bubbles');
  return (
    <Stage top="#E8622C" bottom="#4E1408" light="#FFE3BD" rays={f < he - 6}><S><Table c="#5E1A0C" /><At s={f > bu - 14 ? lerp(f, bu - 14, bu + 6, 1.12, 1.5) : 1.12}><Rig f={f} flame={1} face="happy" dots={f < he - 4 ? 0.1 : lin(f, he - 4, sw, 0.3, 1.3)} dotN={f < pu ? 16 : 12} bubbles={f > pu - 4 ? 1 : 0} /></At>
      {f > sw - 5 && f < pu - 4 && [[190, 850, 180], [890, 850, 0], [540, 470, -90]].map(([x, y, r], i) => <Arrow key={i} x={x} y={y} rot={r} k={sp(f, sw - 5 + i * 2, 9)} s={0.9 + Math.sin(f / 3) * 0.08} c="#FF7A4A" />)}{f > pu - 4 && f < bu - 14 && [[190, 1080, 155], [890, 1080, 25]].map(([x, y, r], i) => <Arrow key={i} x={x} y={y} rot={r} k={sp(f, pu - 4, 9)} s={0.9} c="#FF7A4A" />)}</S>{f < he - 6 && <Huh mood="curious" x={150} y={460} h={300} at={0} />}
      <Head y={140} size={124} at={f < he - 6 ? 0 : f < sw - 5 ? he - 6 : f < pu - 5 ? sw - 5 : f < bu - 5 ? pu - 5 : bu - 5}>{f < he - 6 ? <>what's <Yel>going on?</Yel></> : f < sw - 5 ? <>air gets <Yel>hot</Yel></> : f < pu - 5 ? <>hot air <Yel>swells</Yel></> : f < bu - 5 ? <>some gets <Yel>out</Yel></> : <Blu>bubbles!</Blu>}</Head></Stage>
  );
};

const Cool: React.FC = () => {
  const f = useCurrentFrame(); const di = cue('cool', 'dies'), co = cue('cool', 'cools'), sh = cue('cool', 'shrinks'), dr = cue('cool', 'drops'), le = cue('cool', 'less'), ou = cue('cool', 'outside'), sv = cue('cool', 'shoves');
  const w = lerp(f, sv - 3, sv + 24, 0.1 * lin(f, co, sv, 0, 1), 0.95);
  return (
    <Stage top="#2A6BD0" bottom="#0B1E50" light="#DFF1FF"><S><Table c="#14306E" /><At><Rig f={f} flame={f < di ? 0.6 : 0} face="worried" smoke={f > di && f < dr} dots={lin(f, di, sh, 1.2, 0.05)} dotN={f < dr ? 12 : 9} fog={lin(f, dr - 14, dr + 10, 0, 1)} water={w} /></At>
      {f > sh - 5 && f < dr - 14 && [[190, 850, 0], [890, 850, 180]].map(([x, y, r], i) => <Arrow key={i} x={x} y={y} rot={r} k={sp(f, sh - 5, 9)} s={0.85} c="#BFE3FF" />)}
      {f > ou - 6 && [[150, 1010], [930, 1010], [260, 900], [820, 900]].map(([x, y], i) => <Arrow key={i} x={x} y={y + Math.abs(Math.sin(f / 5)) * 26} rot={90} k={sp(f, ou - 6 + i * 2, 9)} s={i > 1 ? 0.62 : 1} />)}{f > sv - 2 && <Arrow x={540} y={760} rot={-90} k={sp(f, sv - 2, 9)} s={0.8} c="#7FD0FF" />}{f > ou - 6 && <g><T x={165} y={800} s={60} c={YEL} o>air</T><T x={915} y={800} s={60} c={YEL} o>air</T></g>}</S>
      <Head y={140} size={f > sv - 4 ? 112 : 124} at={f < co - 5 ? 0 : f < dr - 14 ? co - 5 : f < le - 5 ? dr - 14 : f < ou - 6 ? le - 5 : f < sv - 4 ? ou - 6 : sv - 4}>{f < co - 5 ? <>flame <Yel>dies</Yel></> : f < dr - 14 ? <>air <Blu>shrinks</Blu></> : f < le - 5 ? <>vapor to <Blu>drops</Blu></> : f < ou - 6 ? <><Yel>less</Yel> push inside</> : f < sv - 4 ? <>outside <Yel>pushes</Yel></> : <>shoves water <Blu>up</Blu></>}</Head></Stage>
  );
};

const Lid: React.FC = () => {
  const f = useCurrentFrame(); const ho = cue('lid', 'hot'), su = cue('lid', 'sucked'); const d = lerp(f, su - 3, su + 8, -46, 58) + (f > su ? Math.sin(f / 1.5) * 8 * Math.exp(-(f - su) / 8) : 0);
  return (
    <Stage top="#CFE9F5" bottom="#5C93B0" light="#fff"><S><rect x={70} y={300} width={940} height={1090} rx={50} fill="#EAF6FC" {...stroke} strokeWidth={16} /><rect x={110} y={340} width={860} height={1010} rx={30} fill="#BFDDEB" /><rect x={110} y={1190} width={860} height={34} fill="#F7FCFF" {...stroke} strokeWidth={10} /><rect x={110} y={640} width={860} height={26} fill="#F7FCFF" {...stroke} strokeWidth={9} /><g transform="translate(250 640)"><rect x={-60} y={-190} width={120} height={186} rx={16} fill="#fff" {...stroke} strokeWidth={11} /><path d="M -60 -190 L 0 -250 L 60 -190 Z" fill="#7FD0FF" {...stroke} strokeWidth={11} /><T x={0} y={-80} s={44}>milk</T></g><g transform="translate(780 640)">{[-70, 0, 70].map((x) => <ellipse key={x} cx={x} cy={-44} rx={34} ry={44} fill="#FFF1DC" {...stroke} strokeWidth={10} />)}</g>
      <g transform={`translate(540 1186) scale(${1.1 * sp(f, 0)})`}><path d="M -300 -250 L -262 -10 Q -258 0 -240 0 H 240 Q 258 0 262 -10 L 300 -250 Z" fill="#FFFFFFAA" {...stroke} strokeWidth={13} /><path d="M -284 -150 L -262 -14 H 262 L 284 -150 Q 200 -180 120 -150 T -60 -150 T -284 -150 Z" fill="#E8622C" {...stroke} strokeWidth={10} />{[-170, -40, 90, 190].map((x, i) => <circle key={x} cx={x} cy={-80 + (i % 2) * 24} r={26} fill={i % 2 ? '#FFD23F' : '#3FAE50'} {...stroke} strokeWidth={8} />)}<path d={`M -326 -262 Q 0 ${-262 + d * 2} 326 -262 L 316 -226 Q 0 ${-226 + d * 2} -316 -226 Z`} fill={TEAL} {...stroke} strokeWidth={13} />{f > ho - 4 && f < su - 4 && [-140, 0, 140].map((x, i) => <path key={x} d={`M ${x} ${-340 - ((f * 2 + i * 12) % 30)} q 22 -24 0 -48 q -22 -24 0 -48`} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" />)}</g>{f > su - 3 && [250, 540, 830].map((x, i) => <Arrow key={x} x={x} y={770 + Math.abs(Math.sin(f / 5 + i)) * 18} rot={90} k={sp(f, su - 3 + i * 2, 9)} s={0.7} />)}</S>
      <Head y={140} size={su - 5 > f ? 122 : 140} at={f < su - 5 ? 0 : su - 5}>{f < su - 5 ? <>hot <Yel>leftovers</Yel></> : <><Yel>shoomp!</Yel></>}</Head></Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const pl = cue('end', 'pulled'), ps = cue('end', 'pushed'), tr = cue('end', 'Try'), wa = cue('end', 'watch'), ju = cue('end', 'jumps');
  if (f < tr - 5) { const p = f > ps - 5; return <Stage top={p ? '#17A673' : '#8A2B4E'} bottom={p ? '#07493A' : '#2E0A1C'} light="#fff" rays={p}><S><Table c={p ? '#0A5B47' : '#4A1230'} /><At><Rig f={f} flame={0} water={0.95} /></At>{!p && <g><Arrow x={540} y={760} rot={-90} s={0.8} c="#D8D8E4" />{f > pl - 3 && <g transform={`translate(540 760) scale(${sp(f, pl - 3, 8)})`}><path d="M -120 -120 L 120 120 M 120 -120 L -120 120" stroke={INK} strokeWidth={64} strokeLinecap="round" /><path d="M -120 -120 L 120 120 M 120 -120 L -120 120" stroke={RED} strokeWidth={38} strokeLinecap="round" /></g>}</g>}{p && [[150, 1010], [930, 1010], [260, 890], [820, 890]].map(([x, y], i) => <Arrow key={i} x={x} y={y + Math.abs(Math.sin(f / 5)) * 26} rot={90} k={sp(f, ps - 5 + i * 2, 9)} s={i > 1 ? 0.62 : 1} />)}</S><Head y={150} size={140} at={p ? ps - 5 : 0}>{p ? <Yel>pushed!</Yel> : <>not <Yel>pulled</Yel></>}</Head></Stage>; }
  const o = f > wa; return (
    <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><Person f={f} x={190} y={1020} s={1.55} mood="happy" shirt={TEAL} hands={[[90, -90], [-90, -60]]} feet={[[44, 160], [-44, 160]]} bend={[1, 1]} /><Person f={f + 9} x={905} y={1110} s={1.1} flip mood="happy" shirt={PINK} hands={f > ju ? [[70, -210], [-70, -210]] : [[80, -80], [-70, -40]]} feet={[[40, 150], [-40, 150]]} bend={f > ju ? [1, -1] : [1, 1]} /><Table /><At x={560} s={0.86}><Rig f={f} flame={o ? 0 : 0.9} smoke={o} face="happy" water={lerp(f, ju - 4, ju + 12, 0, 0.95)} /></At></S><Head y={150} size={f > ju - 5 ? 170 : 132} at={f > ju - 5 ? ju - 5 : tr - 5}>{f > ju - 5 ? <Blu>JUMP!</Blu> : <>try it <Yel>together</Yel></>}</Head></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#0A3326'}, setup: {C: Setup, hue: '#22104F'}, claim: {C: Claim, hue: '#5E1A0C'}, one: {C: One, hue: '#0B2A4E'}, two: {C: Two, hue: '#260B4E'}, three: {C: Three, hue: '#06343A'},
  hot: {C: Hot, hue: '#4E1408'}, cool: {C: Cool, hue: '#0B1E50'}, lid: {C: Lid, hue: '#5C93B0'}, end: {C: End, hue: '#22104F'},
};
