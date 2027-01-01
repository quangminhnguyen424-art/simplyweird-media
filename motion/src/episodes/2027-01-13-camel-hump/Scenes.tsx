import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, YEL, ORG, RED} from '../../kit';
import {Stage, Head, Stamp, sp, lin} from '../../stage';
import {Person, stroke} from '../../people';
import {Camel, Desert, Bottle, Cell, Burger, Donut} from '../../camel';
import {makeCue} from '../../sync';
import timing from './timing.json';

// What is in a camel's hump? Sources: research.md. "Weeks" is the careful number: a zoo says a full hump can last months.
export const title = "what's in a camel's hump?";
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const G: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>;
const Drop: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M 0 -44 Q 34 4 0 26 Q -34 4 0 -44 Z" fill="#7FD8FF" {...stroke} strokeWidth={8} />;
const Face: React.FC<{mood?: 'happy' | 'smug'}> = () => <g><circle cx={-46} r={15} fill={INK} /><circle cx={46} r={15} fill={INK} /><path d="M -34 34 Q 0 72 34 34 Z" fill="#8A2E3B" {...stroke} /></g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const no = cue('hook', 'not'), so = cue('hook', 'So'); const q = f > so - 6;
  const wave = (k: number) => `M -260 ${-150 + Math.sin(f / 5 + k) * 16} Q -120 ${-190 + Math.sin(f / 4) * 20} 0 ${-150} T 260 ${-150 - Math.sin(f / 5) * 16} V 120 H -260 Z`;
  return (
    <Stage top="#58BDF5" bottom="#EBBB62"><S><Desert f={f} /><G x={450} y={1380} s={1.12}><Camel f={f} mood={q ? 'smug' : 'shock'} fill={q ? '#FFE9A8' : '#EAF8FF'} inside={q ? <T x={-20} y={-40} s={210} c={RED}>?</T> : <><path d={wave(0)} fill="#4DB8FF" />{[0, 1, 2].map((i) => <circle key={i} cx={-90 + i * 70} cy={40 - ((f * 4 + i * 50) % 160)} r={12} fill="#fff" opacity={0.8} />)}</>} /></G>
      {!q && <g transform="translate(215 700)"><path d="M 120 24 H 30 Q -20 24 -20 72" fill="none" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M 120 24 H 30 Q -20 24 -20 72" fill="none" stroke="#B9C2D6" strokeWidth={38} strokeLinecap="round" /><path d="M 20 -50 H 100 M 60 -50 V 10" {...stroke} strokeWidth={26} stroke={RED} /><Drop x={-20} y={130 + ((f * 9) % 180)} /></g>}</S>
      <Head y={140} size={q ? 126 : 122} at={q ? so - 6 : -30}>{q ? <>then <Yel>what?!</Yel></> : <>a <Yel>water</Yel> tank?</>}</Head>{!q && f > no - 4 && <Stamp text="NOPE" x={540} y={560} at={no - 4} size={200} />}</Stage>
  );
};

const Fat: React.FC = () => {
  const f = useCurrentFrame(); const gi = cue('fat', 'giant'), it = cue('fat', "It's"), fo = cue('fat', 'forget'); const lunch = f > it - 5; const z = sp(f, gi - 4, 9);
  if (!lunch) return (
    <Stage top="#FF9F45" bottom="#9A4A12" light="#FFF0C9" rays><S><g transform={`translate(540 1090) scale(${0.85 + 0.25 * z} ${(0.85 + 0.25 * z) * (1 + Math.sin(f / 4) * 0.02)})`}><path d="M -380 200 C -350 -150 -210 -420 0 -420 C 210 -420 350 -150 380 200 Q 200 260 0 250 Q -200 260 -380 200 Z" fill="#FFE9A8" {...stroke} strokeWidth={18} /><path d="M -230 -60 Q -180 -250 -70 -330" fill="none" stroke="#fff" strokeWidth={34} strokeLinecap="round" /><path d="M 120 120 q 60 -30 110 10 M -220 130 q 50 -36 100 0" fill="none" stroke="#EBC25E" strokeWidth={16} strokeLinecap="round" /><G x={0} y={-60} s={1.9}><Face /></G></g></S><Head y={140} size={f < gi - 4 ? 230 : 128} at={f < gi - 4 ? 0 : gi - 4}>{f < gi - 4 ? <Yel>FAT.</Yel> : <>one big <Yel>lump</Yel></>}</Head></Stage>
  );
  const op = sp(f, it + 4, 10);
  return (
    <Stage top="#58BDF5" bottom="#EBBB62"><S><Desert f={f} /><G x={450} y={1380} s={1.12}><Camel f={f} mood="happy" hump={0.02} /></G>
      <g transform={`translate(428 ${810 - (1 - sp(f, it - 5, 10)) * 400})`}><g transform={`rotate(${-op * 34} -190 -130)`}><path d="M -190 -130 Q -190 -270 0 -270 Q 190 -270 190 -130 Z" fill="#FF5C6C" {...stroke} strokeWidth={14} /><path d="M -60 -268 Q -60 -330 0 -330 Q 60 -330 60 -268" fill="none" {...stroke} strokeWidth={24} /></g>{op > 0.3 && <><G x={-70} y={-170 - op * 30} s={op * 1.05}><Burger /></G><G x={90} y={-160 - op * 40} s={op * 0.95}><Donut /></G></>}<rect x={-190} y={-130} width={380} height={190} rx={22} fill="#FF5C6C" {...stroke} strokeWidth={14} /><rect x={-34} y={-150} width={68} height={56} rx={12} fill={YEL} {...stroke} /><T x={0} y={20} s={76} c="#fff">LUNCH</T></g></S>
      <Head y={140} size={f > fo - 6 ? 118 : 124} at={f > fo - 6 ? fo - 6 : it - 5}>{f > fo - 6 ? <>can't <Yel>forget</Yel> it</> : <>a <Yel>lunch</Yel> box!</>}</Head></Stage>
  );
};

const Live: React.FC = () => {
  const f = useCurrentFrame(); const li = cue('live', 'lives'), th = cue('live', 'That'), we = cue('live', 'weeks'); const h = lin(f, li, we + 22, 1, 0.42); const wk = Math.min(3, 1 + Math.floor(Math.max(0, f - th) / 16));
  return (
    <Stage top="#58BDF5" bottom="#EBBB62"><S><Desert f={f} pan={f * 9} /><G x={440} y={1390} s={1.1}><Camel f={f} walk hump={h} fill="#FFE9A8" mood={f < li ? 'sad' : 'happy'} /></G>
      {f < li - 4 && <g transform={`translate(560 480) scale(${sp(f, 4, 10)})`}><circle cx={216} cy={78} r={22} fill="#fff" {...stroke} /><ellipse rx={200} ry={128} fill="#fff" {...stroke} strokeWidth={13} /><ellipse cy={30} rx={120} ry={34} fill="#D7E6F5" {...stroke} /><T x={0} y={-24} s={64}>empty!</T></g>}
      {f > th - 5 && <g transform={`translate(570 490) scale(${sp(f, th - 5, 9)}) rotate(-4)`}><rect x={-170} y={-140} width={340} height={300} rx={26} fill="#fff" {...stroke} strokeWidth={14} /><path d="M -170 -60 V -114 Q -170 -140 -144 -140 H 144 Q 170 -140 170 -114 V -60 Z" fill={RED} {...stroke} strokeWidth={14} /><T x={0} y={-76} s={62} c="#fff">WEEK</T><T x={0} y={122} s={180}>{wk}</T></g>}</S>
      <Head y={140} size={f < li - 4 ? 124 : 120} at={f < li - 4 ? 0 : f < th - 5 ? li - 4 : th - 5}>{f < li - 4 ? <>no <Yel>food</Yel></> : f < th - 5 ? <>eats its <Yel>hump</Yel></> : <>good for <Yel>weeks</Yel></>}</Head></Stage>
  );
};

const Flop: React.FC = () => {
  const f = useCurrentFrame(); const fl = cue('flop', 'floppy'), sa = cue('flop', 'sad'), th = cue('flop', 'Then'), st = cue('flop', 'stands'); const back = f > st - 5; const k = back ? 1 - sp(f, st - 5, 9) : sp(f, fl - 6, 9);
  const eat = f > th - 5 && !back;
  return (
    <Stage top="#58BDF5" bottom="#EBBB62"><S><Desert f={f} /><G x={440} y={1390} s={1.14}><Camel f={f} hump={back ? 1 : 0.8} flop={Math.min(1.08, Math.max(0, k))} mood={back ? 'happy' : eat ? 'happy' : f > fl - 6 ? 'sad' : 'calm'} head={eat ? [365, -640 + Math.sin(f / 2.5) * 16] : f > fl - 6 && !back ? [365, -640] : [345, -760]} rot={eat ? 14 : 0} fill="#FFE9A8" /></G>
      {eat && [0, 1, 2, 3].map((i) => { const q = ((f - th + i * 9) % 36) / 36; return <G key={i} x={1120 - q * 150} y={860 - Math.sin(q * 3) * 240} s={0.75 * (1 - q * 0.4)} r={q * 200}>{i % 2 ? <Donut /> : <g><path d="M 0 60 Q -20 0 0 -70 M 0 20 Q 50 0 60 -50 M 0 0 Q -50 -10 -60 -60" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 0 60 Q -20 0 0 -70 M 0 20 Q 50 0 60 -50 M 0 0 Q -50 -10 -60 -60" fill="none" stroke="#5FBF5A" strokeWidth={18} strokeLinecap="round" /></g>}</G>; })}
      {f > sa - 8 && f < th - 5 && <g transform={`translate(590 500) scale(${sp(f, sa - 8, 10)})`}><path d={`M 0 90 Q ${30 + Math.sin(f / 5) * 20} 170 0 250`} fill="none" {...stroke} /><path d="M -84 -30 Q -90 -96 -10 -86 Q 90 -100 80 -10 Q 84 60 0 90 Q -70 50 -84 -30 Z" fill="#7FA8FF" {...stroke} strokeWidth={13} /><circle cx={-26} cy={-20} r={10} fill={INK} /><circle cx={26} cy={-20} r={10} fill={INK} /><path d="M -22 30 Q 0 8 22 30" fill="none" {...stroke} /></g>}</S>
      <Head y={140} size={128} at={f < fl - 6 ? 0 : f < th - 5 ? fl - 6 : f < st - 5 ? th - 5 : st - 5}>{f < fl - 6 ? <>running <Yel>low...</Yel></> : f < th - 5 ? <Yel>FLOP.</Yel> : f < st - 5 ? <>eat, <Yel>eat, eat</Yel></> : <>it's <Yel>back!</Yel></>}</Head></Stage>
  );
};

const Coat: React.FC<{f: number}> = ({f}) => <g>{[-190, -120, -50, 20].map((y, i) => <path key={y} d={`M -${120 - (i === 0 ? 24 : 0)} ${y} q -34 38 0 74 H ${120 - (i === 0 ? 24 : 0)} q 34 -38 0 -74 Z`} fill={i % 2 ? '#FF7A3D' : ORG} {...stroke} strokeWidth={12} />)}<path d="M 0 -190 V 94" {...stroke} strokeWidth={10} /><path d={`M -84 -196 q -20 -40 20 -44 h 128 q 40 4 20 44 Z`} fill="#fff" {...stroke} strokeWidth={11} /></g>;
const Why: React.FC = () => {
  const f = useCurrentFrame(); const be = cue('why', 'Because'), we = cue('why', 'Wear'), tr = cue('why', 'trap'), pi = cue('why', 'Pile', 1), co = cue('why', 'cool');
  if (f < be - 5) return <Stage top="#58BDF5" bottom="#EBBB62"><S><Desert f={f} /><G x={450} y={1380} s={1.12}><Camel f={f} fill="#FFE9A8" mood="smug" /></G><g transform={`translate(${430} ${560 + Math.sin(f / 4) * 14})`}><path d="M -40 -110 H 40 V 0 H 90 L 0 96 L -90 0 H -40 Z" fill={YEL} {...stroke} strokeWidth={14} /></g></S><Head y={140} size={124} at={0}>why <Yel>one</Yel> pile?</Head></Stage>;
  if (f < pi - 5) { const hot = f > we - 5; const m = f > tr - 6;
    return <Stage top={hot ? '#F2602E' : '#9ADBF5'} bottom={hot ? '#D9883F' : '#4C8BC7'}><S>{hot ? <Desert f={f} hot id="dh" /> : <><path d="M -20 1240 Q 500 1190 1100 1240 V 1960 H -20 Z" fill="#fff" {...stroke} strokeWidth={13} />{Array.from({length: 16}, (_, i) => <circle key={i} cx={(i * 173 + Math.sin(f / 14 + i) * 30) % 1080} cy={(i * 131 + f * 6) % 1240} r={12 + (i % 3) * 4} fill="#fff" />)}</>}
      <Person f={f} x={500} y={1130} s={1.75} mood={m ? 'strain' : hot ? 'shock' : 'happy'} shirt={ORG} hands={[[120, -30 + (m ? Math.sin(f) * 8 : 0)], [-120, -30]]} feet={[[50, 160], [-50, 160]]} bend={[-1, 1]} /><G x={500} y={1110} s={1.42}><Coat f={f} /></G>
      {m && [0, 1, 2, 3, 4].map((i) => { const q = ((f + i * 7) % 28) / 28; return <Drop key={i} x={500 + (i - 2) * 120} y={620 + q * 460} s={0.9} o={1 - q * 0.6} />; })}{m && [260, 760].map((x) => <path key={x} d={`M ${x} ${960 + Math.sin(f / 3) * 10} q -40 -60 0 -110 t 0 -110`} fill="none" stroke={RED} strokeWidth={22} strokeLinecap="round" />)}</S>
      <Head y={140} size={hot ? 128 : 118} at={hot ? (m ? tr - 6 : we - 5) : be - 5}>{m ? <>way too <Yel>hot!</Yel></> : hot ? <>now try <Yel>here</Yel></> : <>fat = <Yel>winter coat</Yel></>}</Head></Stage>; }
  return <Stage top="#58BDF5" bottom="#EBBB62"><S><Desert f={f} /><G x={440} y={1390} s={1.12}><Camel f={f} fill="#FFE9A8" mood="happy" /></G>{f > co - 6 && [[230, 1130], [460, 1190], [690, 1130]].map(([x, y], i) => { const q = ((f - co + i * 6) % 24) / 24; return <path key={i} transform={`translate(${x + (i - 1) * q * 50} ${y - 30 + q * 70})`} opacity={1 - q * 0.7} d="M 0 -60 q -30 30 0 60 t 0 60 m -26 -26 l 26 34 l 26 -34" fill="none" stroke="#fff" strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" />; })}</S><Head y={140} size={122} at={f > co - 6 ? co - 6 : pi - 5}>{f > co - 6 ? <>heat gets <Yel>out</Yel></> : <>coat on <Yel>top</Yel></>}</Head></Stage>;
};

const Drink: React.FC = () => {
  const f = useCurrentFrame(); const a = cue('drink', 'A'), ch = cue('drink', 'chugs'), up = cue('drink', 'Up'), th = cue('drink', "That's"), tw = cue('drink', 'two');
  if (f > th - 5) { const n = Math.round(lin(f, th - 4, tw + 14, 0, 225)); const shown = Math.ceil(n / 225 * 70); return <Stage top="#1E78D6" bottom="#0B2F6B" light="#CFF0FF" rays><S>{Array.from({length: 70}, (_, i) => i < shown && <G key={i} x={96 + (i % 10) * 99} y={1370 - Math.floor(i / 10) * 135} s={0.72}><Bottle /></G>)}</S><Head y={140} size={118} at={th - 5}><Yel>{n}</Yel> bottles</Head></Stage>; }
  const dr = f > ch - 6; const lv = lin(f, ch, th, 0, 86);
  return (
    <Stage top="#58BDF5" bottom="#EBBB62"><S><Desert f={f} /><G x={350} y={1370} s={1.08}><Camel f={f} hump={0.9} fill="#FFE9A8" mood={dr ? 'happy' : 'sad'} head={dr ? [510, -190 + Math.sin(f / 1.8) * 12] : [345, -760]} rot={dr ? 52 : 0} /></G>
      <g transform="translate(860 1390)"><clipPath id="tub"><path d="M -190 -150 H 190 L 160 30 H -160 Z" /></clipPath><path d="M -190 -150 H 190 L 160 30 H -160 Z" fill="#8A94AD" {...stroke} strokeWidth={14} /><g clipPath="url(#tub)"><rect x={-200} y={-120 + lv} width={400} height={200} fill="#4DB8FF" stroke={INK} strokeWidth={8} /></g><path d="M -190 -150 H 190 L 160 30 H -160 Z" fill="none" {...stroke} strokeWidth={14} /></g>
      {dr && [0, 1, 2, 3].map((i) => { const q = ((f + i * 5) % 20) / 20; return <Drop key={i} x={880 + (i - 1.5) * 90 * (0.6 + q)} y={1210 - Math.sin(q * 3.1) * 130} s={0.7} />; })}
      {f > up - 5 && <g transform={`translate(800 760) scale(${sp(f, up - 5, 9)}) rotate(5)`}><rect x={-210} y={-130} width={420} height={250} rx={36} fill="#fff" {...stroke} strokeWidth={14} /><T x={0} y={30} s={170} c="#1E78D6">30</T><T x={0} y={92} s={62}>gallons</T></g>}</S>
      <Head y={140} size={dr ? 130 : 122} at={dr ? (f > up - 5 ? up - 5 : ch - 6) : f < a - 4 ? 0 : a - 4}>{f > up - 5 ? <>in <Yel>one go</Yel></> : dr ? <Yel>GLUG GLUG</Yel> : f < a - 4 ? <>and the <Yel>water</Yel>?</> : <>so <Yel>thirsty</Yel></>}</Head></Stage>
  );
};

const Blood: React.FC = () => {
  const f = useCurrentFrame(); const sw = cue('blood', 'swell'), bu = cue('blood', 'But'), dn = cue('blood', "don't"); const k = sp(f, sw - 5, 9, 90) ;
  return (
    <Stage top="#B3203A" bottom="#4A0A1E" light="#FFC2CC" rays><S>{[[290, 640, 150], [790, 700, 165], [540, 1010, 190], [220, 1290, 140], [860, 1300, 150]].map(([x, y, r], i) => <G key={i} x={x + Math.sin(f / 14 + i * 2) * 20} y={y + Math.cos(f / 11 + i) * 16}><Cell r={r} f={f + i * 9} k={k * (1 + (f > bu ? Math.sin(f / 4 + i) * 0.08 : 0))} mood={f > dn - 5 ? 'happy' : f > sw - 5 ? 'shock' : 'calm'} /></G>)}{f < bu && [0, 1, 2, 3, 4, 5].map((i) => { const q = ((f + i * 8) % 40) / 40; return <Drop key={i} x={120 + i * 170} y={330 + q * 900} s={0.8} o={1 - q * 0.5} />; })}</S>
      <Head y={140} size={f < sw - 5 ? 122 : 124} at={f < sw - 5 ? 0 : f < bu - 5 ? sw - 5 : f < dn - 5 ? bu - 5 : dn - 5}>{f < sw - 5 ? <><Yel>blood</Yel> cells</> : f < bu - 5 ? <>uh oh, <Yel>big...</Yel></> : f < dn - 5 ? <>super <Yel>stretchy</Yel></> : <><Yel>no</Yel> pop!</>}</Head></Stage>
  );
};

const Sweat: React.FC = () => {
  const f = useCurrentFrame(); const he = cue('sweat', 'heat'), te = cue('sweat', 'ten'), sw = cue('sweat', 'sweat'); const k = lin(f, he - 4, te + 22, 0, 1); const wet = f > sw - 5;
  return (
    <Stage top="#F2602E" bottom="#D9883F"><S><Desert f={f} hot id="dw" /><G x={360} y={1390} s={0.98}><Camel f={f} mood={wet ? 'shock' : 'smug'} hump={0.95} fill={undefined} body={k > 0.9 ? '#F08A4B' : k > 0.45 ? '#EA9A53' : '#E3A85C'} /></G>
      <g transform="translate(920 1000)"><rect x={-46} y={-360} width={92} height={520} rx={46} fill="#fff" {...stroke} strokeWidth={14} /><circle cy={200} r={84} fill={RED} {...stroke} strokeWidth={14} /><rect x={-22} y={120 - k * 380} width={44} height={60 + k * 380} rx={20} fill={RED} />{[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M 16 ${-270 + i * 90} h 28`} {...stroke} strokeWidth={8} />)}</g>
      {f > te - 5 && <g transform={`translate(660 450) scale(${sp(f, te - 5, 9)})`}><T x={0} y={0} s={150} c="#fff" o>+10°F</T></g>}
      {wet && [0, 1].map((i) => <Drop key={i} x={610 + i * 215} y={690 + Math.min(420, (f - sw + 5) * 13)} s={sp(f, sw - 5, 9) * 1.2} />)}</S>
      <Head y={140} size={122} at={f < he - 5 ? 0 : f < sw - 5 ? he - 5 : sw - 5}>{f < he - 5 ? <>don't <Yel>waste</Yel> it</> : f < sw - 5 ? <>getting <Yel>hot...</Yel></> : <>ok, <Yel>one</Yel> drop</>}</Head></Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const is = cue('end', "isn't"), sn = cue('end', 'snacks'), it = cue('end', "It's"); const s = f > it - 5; const k = sp(f, sn - 6, 9);
  return (
    <Stage top="#58BDF5" bottom="#EBBB62"><S><Desert f={f} pan={f * 5} /><G x={440} y={1390} s={1.12}><Camel f={f} walk mood={s ? 'happy' : 'smug'} fill={s ? '#FFE9A8' : '#4DB8FF'} hump={1.1} /></G>
      {!s && f > is - 4 && <g transform={`translate(420 760) scale(${sp(f, is - 4, 9)})`}><path d="M -120 -120 L 120 120 M 120 -120 L -120 120" stroke={INK} strokeWidth={66} strokeLinecap="round" /><path d="M -120 -120 L 120 120 M 120 -120 L -120 120" stroke={RED} strokeWidth={42} strokeLinecap="round" /></g>}
      {s && <><G x={350} y={870 - k * 260} s={k * 1.3} r={Math.sin(f / 6) * 8}><Burger /></G><G x={600} y={870 - k * 330} s={k * 1.2} r={Math.sin(f / 5) * 12}><Donut /></G><G x={150} y={870 - k * 170} s={k} r={-14}><Donut /></G></>}</S>
      <Head y={140} size={s ? 160 : 124} at={s ? sn - 8 : 0}>{s ? (f > sn - 8 ? <Yel>SNACKS!</Yel> : <> </>) : <>not <Yel>water</Yel></>}</Head></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#EBBB62'}, fat: {C: Fat, hue: '#9A4A12'}, live: {C: Live, hue: '#EBBB62'}, flop: {C: Flop, hue: '#EBBB62'}, why: {C: Why, hue: '#D9883F'}, drink: {C: Drink, hue: '#0B2F6B'},
  blood: {C: Blood, hue: '#4A0A1E'}, sweat: {C: Sweat, hue: '#D9883F'}, end: {C: End, hue: '#EBBB62'},
};
