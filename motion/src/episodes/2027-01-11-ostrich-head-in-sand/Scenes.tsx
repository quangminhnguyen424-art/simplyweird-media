import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, YEL, TEAL, ORG, RED} from '../../kit';
import {Stage, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Person, stroke} from '../../people';
import {Ostrich, OHead, Egg, Savanna, Bush, Lion} from '../../ostrich';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Do ostriches bury their heads? Sources: research.md. Pliny as the source of the myth is a common guess, so the script says "suspect".
export const title = 'do ostriches hide their heads?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const G: React.FC<{x: number; y: number; s?: number; children: React.ReactNode}> = ({x, y, s = 1, children}) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
const Sand: React.FC<{x: number; y: number}> = ({x, y}) => <path d={`M ${x - 130} ${y + 40} Q ${x - 90} ${y - 40} ${x} ${y - 44} Q ${x + 90} ${y - 40} ${x + 130} ${y + 40} Z`} fill="#F5D48A" {...stroke} strokeWidth={12} />;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const ev = cue('hook', 'Ever'), so = cue('hook', 'So'); const up = f > so - 6; const k = sp(f, so - 6, 9);
  return (
    <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} /><G x={420} y={1350} s={1.05}>{!up ? <Ostrich f={f} head={[400, -50]} rot={90} mood="closed" /> : <Ostrich f={f} head={[400 - k * 130, -50 - k * 790]} mood="shock" />}</G><G x={840} y={1400} s={1.5}><Sand x={0} y={-10} /></G>{up && [0, 1, 2, 3, 4, 5].map((i) => { const q = Math.min(1, (f - so + 6) / 22); return q < 1 ? <circle key={i} cx={840 + (i - 2.5) * 70 * q * 1.6} cy={1350 - Math.sin(q * Math.PI) * (180 + (i % 3) * 60)} r={16} fill="#F5D48A" {...stroke} strokeWidth={7} /> : null; })}</S>
      <Head y={140} size={up ? 122 : 128} at={up ? so - 6 : -30}>{up ? <>so why <Yel>say it?</Yel></> : <>head in <Yel>sand</Yel>?</>}</Head>{!up && f > ev - 4 && <Stamp text="NEVER" x={540} y={620} at={ev - 4} size={200} />}</Stage>
  );
};

const Roman: React.FC = () => {
  const f = useCurrentFrame(); const ro = cue('roman', 'Roman'), pl = cue('roman', 'Pliny'), al = cue('roman', 'Almost'), os = cue('roman', 'ostriches'), th = cue('roman', 'think'), hi = cue('roman', 'hidden');
  if (f < os - 8) return (
    <Stage top="#C9A56A" bottom="#5A3A1A" light="#FFF3D0" rays><S>{[110, 970].map((x) => <g key={x} transform={`translate(${x} 1240)`}><rect x={-64} y={-840} width={128} height={840} fill="#FFF6E6" {...stroke} strokeWidth={13} />{[-28, 8, 36].map((q) => <path key={q} d={`M ${q} -820 V -20`} stroke="#D9C9A8" strokeWidth={10} />)}<rect x={-96} y={-890} width={192} height={60} rx={10} fill="#FFF6E6" {...stroke} strokeWidth={13} /></g>)}<rect x={-20} y={1240} width={1120} height={800} fill="#8A5A2E" {...stroke} strokeWidth={13} />
      <g transform={`translate(0 ${(1 - sp(f, 0, 12)) * 300})`}><Person f={f} x={500} y={1070} s={1.8} mood={f < ro ? 'suspect' : 'happy'} shirt="#F7F2E6" pants="#F7F2E6" hair="#8A8A96" hands={[[100, -110 + Math.sin(f / 3) * 8], [90, -40]]} feet={[[40, 160], [-40, 160]]} bend={[1, 1]} /><path d="M 420 770 Q 560 860 610 1090 L 540 1130 Q 500 900 400 850 Z" fill="#C2334D" {...stroke} strokeWidth={12} />{[0, 1, 2, 3].map((i) => <path key={i} transform={`translate(${430 + i * 44} ${500 - Math.sin(i * 1.05) * 26}) rotate(${-40 + i * 24})`} d="M 0 14 Q -22 -12 0 -44 Q 22 -12 0 14 Z" fill="#5FBF5A" {...stroke} strokeWidth={8} />)}<g transform="translate(740 990)"><rect x={-110} y={-130} width={220} height={230} fill="#FFF0C9" {...stroke} strokeWidth={12} /><rect x={-130} y={-156} width={260} height={44} rx={22} fill="#E8C98A" {...stroke} strokeWidth={11} /><rect x={-130} y={84} width={260} height={44} rx={22} fill="#E8C98A" {...stroke} strokeWidth={11} />{[-80, -44, -8, 28].map((y, i) => <path key={y} d={`M -78 ${y} H ${-78 + 150 * Math.min(1, Math.max(0, (f - ro - i * 9) / 12))}`} stroke="#8A6A3A" strokeWidth={11} strokeLinecap="round" />)}</g></g>
      {f > pl - 4 && f < al + 40 && <T x={760} y={780} s={96} c="#fff" o>Pliny</T>}</S><Head y={140} size={f < ro - 4 ? 132 : 120} at={f < ro - 4 ? 0 : f < al - 5 ? ro - 4 : al - 5}>{f < ro - 4 ? <>suspect <Yel>#1</Yel></> : f < al - 5 ? <>a <Yel>Roman</Yel> writer</> : <>2,000 <Yel>years</Yel> ago</>}</Head></Stage>
  );
  return (
    <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} /><G x={400} y={1360} s={1.05}><Ostrich f={f} head={[430, -190]} rot={30} /></G><G x={860} y={1400} s={1.12}><Bush f={f} /></G>
      {f > th - 6 && <g transform={`translate(330 560) scale(${sp(f, th - 6, 10)})`}><circle cx={90} cy={190} r={24} fill="#fff" {...stroke} /><circle cx={50} cy={138} r={34} fill="#fff" {...stroke} /><path d="M -210 40 Q -290 -30 -200 -90 Q -180 -190 -60 -160 Q 20 -230 110 -160 Q 230 -170 220 -70 Q 290 0 200 50 Q 120 110 20 70 Q -110 120 -210 40 Z" fill="#fff" {...stroke} strokeWidth={13} /><T x={5} y={-34} s={72}>can't see</T><T x={5} y={40} s={72}>me!</T></g>}</S>
      <Head y={140} size={f > hi - 6 ? 118 : 118} at={f > hi - 6 ? hi - 6 : os - 8}>{f > hi - 6 ? <>totally <Yel>hidden</Yel></> : <>head in a <Yel>bush</Yel></>}</Head></Stage>
  );
};

const Nest: React.FC = () => {
  const f = useCurrentFrame(); const an = cue('nest', 'An'), ho = cue('nest', 'hole'), re = cue('nest', 'reach'), tu = cue('nest', 'turn');
  if (f < an - 5) return <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} y={1040} /><G x={520} y={1120} s={0.32}><Ostrich f={f} head={[330, -10]} rot={80} mood="closed" /></G><path d="M 380 1130 Q 640 1090 900 1140" fill="none" stroke="#F5D48A" strokeWidth={26} strokeLinecap="round" /><Person f={f} x={250} y={1290} s={0.95} mood="shock" shirt={ORG} hands={[[90, -110], [-60, 0]]} feet={[[40, 150], [-40, 150]]} bend={[1, 1]} /></S><Head y={140} size={118} at={0}>from <Yel>far away...</Yel></Head></Stage>;
  const d = f > re - 6 ? sp(f, re - 6, 12) : 0; const roll = f > tu - 4 ? (f - tu + 4) * 9 : 0;
  return (
    <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} y={1000} />
      <G x={330} y={1130} s={0.78}><Ostrich f={f} head={[250 + d * 250, -860 + d * 900 + (f > tu ? Math.sin(f / 3) * 14 : 0)]} rot={d * 74} mood="happy" /></G>
      <path d="M 420 1130 H 1100 V 1960 H -20 V 1130 Z" fill="#D9A24E" {...stroke} strokeWidth={0} opacity={0} /><path d={`M 430 1150 Q 520 ${1150 + 200 * sp(f, ho - 6, 12)} 740 ${1150 + 210 * sp(f, ho - 6, 12)} Q 960 ${1150 + 200 * sp(f, ho - 6, 12)} 1050 1150 Z`} fill="#A8712E" {...stroke} strokeWidth={14} />
      {f > ho && [580, 690, 800, 900].map((x, i) => <Egg key={x} x={x + (i === 1 ? Math.min(24, roll / 8) : 0)} y={1262 + (i === 1 || i === 2 ? 26 : 0) - (1 - sp(f, ho + i * 2, 9)) * 80} r={50 * sp(f, ho + i * 2, 9)} rot={i < 3 ? roll * (i === 1 ? 1 : 0.5) : 0} face={i === 1} />)}</S>
      <Head y={140} size={f < re - 6 ? 122 : 118} at={f < re - 6 ? an - 5 : f < tu - 5 ? re - 6 : tu - 5}>{f < re - 6 ? <>nest = a <Yel>hole</Yel></> : f < tu - 5 ? <>reach <Yel>in...</Yel></> : <>turn the <Yel>eggs</Yel></>}</Head></Stage>
  );
};

const Far: React.FC = () => {
  const f = useCurrentFrame(); const bi = cue('far', 'big'), no = cue('far', 'no'); const z = lerp(f, bi - 8, bi + 12, 0.55, 1.5);
  return (
    <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} y={1120} /><G x={540} y={1390} s={z}><Ostrich f={f} noHead /></G><path d="M -20 1330 Q 500 1290 1100 1340 V 1960 H -20 Z" fill="#EBC06A" {...stroke} strokeWidth={13} />{f > no - 4 && <g transform={`translate(890 460) scale(${sp(f, no - 4, 9)})`}><circle r={120} fill="#fff" {...stroke} strokeWidth={14} /><g transform="scale(0.95) translate(-24 10)"><OHead f={f} /></g><path d="M -84 -84 L 84 84" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M -84 -84 L 84 84" stroke={RED} strokeWidth={24} strokeLinecap="round" /></g>}</S>
      <Head y={140} size={132} at={f < no - 4 ? bi - 8 : no - 4}>{f < no - 4 ? <>fluffy <Yel>butt</Yel></> : <><Yel>no</Yel> head</>}</Head></Stage>
  );
};

const Flat: React.FC = () => {
  const f = useCurrentFrame(); const so = cue('flat', 'Sometimes'), fl = cue('flat', 'flat'), no = cue('flat', 'Now'), bu = cue('flat', 'bump'); const far = f > no - 5;
  if (far) return <Stage top="#E8622C" bottom="#C9803A"><S><Savanna f={f} y={1080} dusk id="sf" /><G x={460} y={1260} s={0.62}><Ostrich f={0} flat head={[520, -40]} mood="closed" coat="#8A5A2E" /></G><G x={860} y={1300} s={0.9}><path d="M -110 0 Q -90 -90 0 -96 Q 100 -90 120 0 Z" fill="#8A5A2E" {...stroke} strokeWidth={12} /></G>{f > bu - 4 && <g><T x={400} y={1010} s={76} c="#fff" o>bump?</T><T x={860} y={1130} s={76} c="#fff" o>bump</T></g>}</S><Head y={140} size={128} at={no - 5}>just a <Yel>bump</Yel></Head></Stage>;
  const down = f > fl - 10; const k = sp(f, fl - 10, 11);
  return (
    <Stage top="#E8622C" bottom="#C9803A"><S><Savanna f={f} dusk id="sf" /><G x={360} y={1360} s={1.0}>{down ? <g transform={`translate(0 ${-(1 - k) * 260})`}><Ostrich f={f} flat head={[540, -50]} mood="smug" /></g> : <Ostrich f={f} mood={f > so ? 'shock' : 'happy'} head={[250 + Math.sin(f / 5) * 16, -860]} />}</G>{down && k > 0.9 && f < fl + 12 && [120, 500, 860].map((x, i) => <circle key={x} cx={x} cy={1350 - (f - fl) * 3} r={36} fill="#F5D48A" {...stroke} opacity={0.8} />)}</S>
      <Head y={140} size={down ? 170 : 124} at={down ? fl - 5 : f < so - 4 ? 0 : so - 4}>{down ? <Yel>FLAT.</Yel> : f < so - 4 ? <>another <Yel>trick</Yel></> : <>uh oh, <Yel>hide!</Yel></>}</Head></Stage>
  );
};

const Run: React.FC = () => {
  const f = useCurrentFrame(); const le = cue('run', 'leaves'), an = cue('run', 'An'), n = cue('run', '43'), hu = cue('run', 'human'); const go = f > le - 5; const pan = go ? (f - le) * 34 : 0; const mph = Math.round(lin(f, an, n + 6, 10, 43));
  return (
    <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} pan={pan} />{go && [0, 1, 2, 3, 4].map((i) => { const x = 1100 - ((f * 60 + i * 290) % 1500); return <path key={i} d={`M ${x} ${660 + i * 130} h 230`} stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.75} />; })}
      {f > hu - 6 && <Person f={f} x={lerp(f, hu - 6, hu + 14, 140, 170) - Math.max(0, f - hu - 26) * 7} y={1190} s={1.05} lean={18} mood="strain" shirt={RED} hands={[[80, -60 + Math.sin(f * 0.8) * 50], [-60, -40 - Math.sin(f * 0.8) * 50]]} feet={[[Math.sin(f * 0.8) * 90, 150 - Math.max(0, Math.cos(f * 0.8)) * 60], [-Math.sin(f * 0.8) * 90, 150 - Math.max(0, -Math.cos(f * 0.8)) * 60]]} bend={[1, 1]} />}
      <G x={f > hu - 6 ? lerp(f, hu - 6, hu + 14, 480, 660) : 480} y={1370} s={f > hu - 6 ? lerp(f, hu - 6, hu + 14, 1.05, 0.88) : 1.05}><Ostrich f={f} run={go} head={go ? [370, -800 + Math.sin(f * 0.75) * 16] : [250, -860]} mood={go ? 'happy' : 'calm'} /></G>{go && [0, 1, 2].map((i) => { const q = ((f + i * 6) % 18) / 18; return <circle key={i} cx={300 - q * 240} cy={1370 - q * 50} r={20 + q * 34} fill="#F5D48A" {...stroke} strokeWidth={7} opacity={1 - q} />; })}
      {f > an - 4 && <g transform={`translate(250 480) scale(${sp(f, an - 4, 9)})`}><rect x={-190} y={-110} width={380} height={220} rx={40} fill="#fff" {...stroke} strokeWidth={14} /><T x={0} y={36} s={150} c={mph >= 43 ? RED : INK}>{mph}</T><T x={0} y={90} s={50}>mph</T></g>}</S>
      <Head y={140} size={f < le - 5 ? 124 : f < an - 4 ? 170 : 116} at={f < le - 5 ? 0 : f < an - 4 ? le - 5 : f < hu - 8 ? an - 4 : hu - 8}>{f < le - 5 ? <>most of the <Yel>time</Yel></> : f < an - 4 ? <Yel>BYE.</Yel> : f < hu - 8 ? <>top <Yel>speed</Yel></> : <>sorry, <Yel>humans</Yel></>}</Head></Stage>
  );
};

const Kick: React.FC = () => {
  const f = useCurrentFrame(); const ki = cue('kick', 'kicks'), li = cue('kick', 'lion'); const k = f < ki - 5 ? 0 : f < ki + 10 ? sp(f, ki - 5, 10, 260) : lin(f, ki + 10, ki + 22, 1, 0); const fly = Math.max(0, f - ki); const lx = 830 + fly * 9, ly = 1380 - Math.sin(Math.min(1, fly / 26) * Math.PI) * 330;
  return (
    <Stage top="#E8622C" bottom="#C9803A"><S><Savanna f={f} dusk id="sk" /><G x={300} y={1370} s={1.0}><Ostrich f={f} head={[190 - k * 60, -850]} kick={Math.max(0, k)} mood={f < ki - 5 ? 'shock' : 'smug'} /></G><g transform={`translate(${f < ki ? 830 + Math.sin(f / 3) * 6 : Math.min(lx, 1500)} ${f < ki ? 1380 : ly}) rotate(${fly * 12} 0 -200)`}><Lion f={f} s={0.98} mood={f < ki ? 'mean' : 'dizzy'} /></g>
      {f > ki - 1 && f < ki + 14 && <g transform={`translate(690 1010) scale(${sp(f, ki - 1, 9)})`}><path d="M 0 -190 L 50 -70 L 170 -110 L 90 0 L 190 80 L 60 80 L 20 190 L -40 80 L -170 110 L -90 10 L -180 -80 L -50 -70 Z" fill={YEL} {...stroke} strokeWidth={14} /><T x={0} y={34} s={96} c={RED}>POW</T></g>}</S>
      <Head y={140} size={f < ki - 5 ? 128 : 124} at={f < ki - 5 ? 0 : f < li - 12 ? ki - 5 : li - 12}>{f < ki - 5 ? <><Yel>cornered</Yel>?</> : f < li - 12 ? <Yel>KICK!</Yel> : <>can kill a <Yel>lion</Yel></>}</Head></Stage>
  );
};

const Eye: React.FC = () => {
  const f = useCurrentFrame(); const ea = cue('eye', 'Each'), tw = cue('eye', 'two'), th = cue('eye', 'The'), bi = cue('eye', 'biggest');
  if (f < ea - 5) return <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} /><path d="M 380 1960 Q 330 1500 450 1120" fill="none" stroke={INK} strokeWidth={196} /><path d="M 380 1960 Q 330 1500 450 1120" fill="none" stroke="#F5B7A0" strokeWidth={168} /><G x={440} y={940} s={3.4 * (0.9 + 0.1 * sp(f, 0))}><OHead f={f} mood="shock" /></G></S><Head y={140} size={122} at={0}>I <Yel>see</Yel> you</Head></Stage>;
  if (f < th - 5) return <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><g transform={`translate(540 760) scale(${sp(f, ea - 5, 10)})`}><circle r={290} fill="#fff" {...stroke} strokeWidth={18} /><circle r={200} fill="#8A5A2E" {...stroke} strokeWidth={14} /><circle r={122 + Math.sin(f / 7) * 8} fill={INK} /><circle cx={70} cy={-80} r={48} fill="#fff" /></g>{f > tw - 5 && <g transform={`translate(540 1200) scale(${sp(f, tw - 5, 10)})`}><rect x={-310} y={-60} width={620} height={150} rx={18} fill={YEL} {...stroke} strokeWidth={13} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${-290 + i * 72.5} -60 v ${i % 4 === 0 ? 64 : 34}`} {...stroke} strokeWidth={8} />)}<T x={0} y={74} s={62}>2 inches</T></g>}</S><Head y={140} size={132} at={ea - 5}>each <Yel>eye</Yel></Head></Stage>;
  const an: [string, number, number, string][] = [['ostrich', 1, 200, '#8A5A2E'], ['horse', 0.68, 580, '#5A3420'], ['you', 0.48, 880, '#3E9BFF']];
  return <Stage top="#17A673" bottom="#07493A" light="#D6FFE5" rays><S>{an.map(([n, k, x, c], i) => <g key={n} transform={`translate(${x + (i === 0 ? 20 : 0)} 960) scale(${sp(f, th - 5 + i * 5, 9)})`}><circle r={185 * k} fill="#fff" {...stroke} strokeWidth={14} /><circle r={124 * k} fill={c} {...stroke} strokeWidth={10} /><circle r={72 * k} fill={INK} /><circle cx={40 * k} cy={-48 * k} r={28 * k} fill="#fff" /><T x={0} y={290} s={80} c="#fff" o>{n}</T></g>)}{f > bi - 3 && <g transform={`translate(210 690) scale(${sp(f, bi - 3, 8)}) rotate(-6)`}><path d="M -110 50 L -130 -60 L -60 -10 L 0 -100 L 60 -10 L 130 -60 L 110 50 Z" fill={YEL} {...stroke} strokeWidth={14} /></g>}</S><Head y={140} size={118} at={th - 5}>biggest <Yel>on land</Yel></Head></Stage>;
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('end', "That's"), t2 = cue('end', "That's", 1), pe = cue('end', 'people');
  if (f < t2 - 5) { const n = f > th - 5; return <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} /><G x={330} y={1370} s={1.05}><Ostrich f={f} mood={n ? 'smug' : 'calm'} head={[250 + (n ? Math.sin(f / 2.5) * 26 : 0), -860]} /></G><Sand x={840} y={1340} /></S><Head y={140} size={n ? 118 : 122} at={n ? th - 5 : 0}>{n ? <>not <Yel>my</Yel> thing</> : <>head in <Yel>sand</Yel>?</>}</Head></Stage>; }
  return (
    <Stage top="#7CC8FF" bottom="#EBC06A"><S><Savanna f={f} /><G x={250} y={1350} s={0.95}><Ostrich f={f} mood={f > pe + 8 ? 'happy' : 'shock'} head={[250, -800]} rot={12} /></G>
      <g transform="translate(790 1330) scale(1.5)"><path d="M -70 -10 Q -80 -190 0 -220 Q 80 -190 70 -10 Z" fill={TEAL} {...stroke} strokeWidth={11} transform="translate(-10 0)" /><g transform={`rotate(${Math.sin(f / 4) * 3} -10 -200)`}><path d="M -40 -200 Q -40 -270 -110 -270 V -200 M 20 -200 Q 30 -300 -40 -310 L -60 -250" fill="none" stroke={INK} strokeWidth={0} /></g><path d="M -52 -200 L -64 -330 M 30 -200 L 46 -330" stroke={INK} strokeWidth={62} strokeLinecap="round" /><path d="M -52 -200 L -64 -330 M 30 -200 L 46 -330" stroke="#3B4A8C" strokeWidth={44} strokeLinecap="round" />{[[-64, -346], [46, -346]].map(([x, y], i) => <path key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 3 + i * 2) * 18})`} d="M -34 14 Q -40 -30 0 -34 L 56 -30 Q 70 -8 46 14 Z" fill="#fff" {...stroke} strokeWidth={9} />)}<path d="M -70 -90 Q -130 -60 -120 0 M 56 -90 Q 116 -60 104 0" fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M -70 -90 Q -130 -60 -120 0 M 56 -90 Q 116 -60 104 0" fill="none" stroke="#F2B48F" strokeWidth={26} strokeLinecap="round" /></g><Sand x={780} y={1340} />
      <g transform={`translate(790 660) scale(${sp(f, pe - 4, 9)})`}><rect x={-240} y={-84} width={480} height={156} rx={40} fill="#fff" {...stroke} strokeWidth={13} /><T x={0} y={18} s={52}>bills? what bills?</T></g></S>
      <Head y={140} size={118} at={pe - 6}>a <Yel>people</Yel> thing</Head></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#EBC06A'}, roman: {C: Roman, hue: '#5A3A1A'}, nest: {C: Nest, hue: '#EBC06A'}, far: {C: Far, hue: '#EBC06A'}, flat: {C: Flat, hue: '#C9803A'}, run: {C: Run, hue: '#EBC06A'},
  kick: {C: Kick, hue: '#C9803A'}, eye: {C: Eye, hue: '#22104F'}, end: {C: End, hue: '#EBC06A'},
};
