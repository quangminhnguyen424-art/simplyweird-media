import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, YEL, TEAL, ORG, RED} from '../../kit';
import {Stage, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Person, stroke} from '../../people';
import {EdgePane, Frame, Cup, Church, Disk, Atoms} from '../../glass';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Is old window glass flowing? Sources: research.md. The edge views exaggerate the thickness on purpose.
export const title = 'is old glass melting?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const Blu: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: '#8FE3F5'}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const G: React.FC<{x: number; y: number; s?: number; r?: number; children: React.ReactNode}> = ({x, y, s = 1, r = 0, children}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>{children}</g>;
const Floor: React.FC<{y?: number; c: string}> = ({y = 1240, c}) => <rect x={-20} y={y} width={1120} height={800} fill={c} {...stroke} strokeWidth={13} />;
const Arr: React.FC<{x: number; y: number; r: number; k?: number; c?: string}> = ({x, y, r, k = 1, c = YEL}) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${k})`}><path d="M -110 -26 H 20 V -68 L 110 0 L 20 68 V 26 H -110 Z" fill={c} {...stroke} strokeWidth={13} /></g>;
const FEET: [[number, number], [number, number]] = [[44, 160], [-44, 160]];

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('hook', 'thicker'), li = cue('hook', 'liquid'), ri = cue('hook', 'Right'); const z = f > th - 10;
  return (
    <Stage top="#B98A5A" bottom="#4A2E18" light="#FFF0D0"><S><Floor c="#5A3820" />{!z ? <G x={540} y={800} s={1.25 + f * 0.004}><Frame /></G> : <g><G x={270} y={810} s={0.8}><Frame /></G><g transform={`translate(780 810) scale(${0.86 * sp(f, th - 10, 11)})`}><circle r={330} fill="#FFF6E6" {...stroke} strokeWidth={20} /><G x={0} y={0} s={0.86}><EdgePane f={f} drip={f > li ? 1 : 0} face={f > li ? 'shock' : 'calm'} /></G></g><path d="M 420 1000 L 500 960" stroke={INK} strokeWidth={24} strokeLinecap="round" />{f < li && <Arr x={930} y={1180} r={-125} k={sp(f, th, 9)} />}</g>}</S>
      <Head y={140} size={f < th - 10 ? 128 : f < li - 5 ? 112 : 124} at={f < th - 10 ? -30 : f < li - 5 ? th - 10 : f < ri - 4 ? li - 5 : ri - 4}>{f < th - 10 ? <>really <Yel>old</Yel> glass</> : f < li - 5 ? <>fat at the <Yel>bottom</Yel></> : f < ri - 4 ? <>so it's <Blu>dripping</Blu>?</> : <>right?</>}</Head></Stage>
  );
};

const Cups: React.FC = () => {
  const f = useCurrentFrame(); const we = cue('cups', 'We'), st = cue('cups', 'Still'), pu = cue('cups', 'puddles');
  return (
    <Stage top="#7A3BD0" bottom="#260B4E" light="#E9D2FF" rays><S><Floor y={1200} c="#3A1C78" /><G x={540} y={1260} s={1}><path d="M -330 0 H 330 L 290 170 H -290 Z" fill="#F4F1FF" {...stroke} strokeWidth={14} /><path d="M -360 -20 H 360 V 24 H -360 Z" fill="#fff" {...stroke} strokeWidth={13} /></G>{f > we - 6 && <G x={510} y={1236} s={1.75 * sp(f, we - 6, 10)}><Cup face={f > st - 4} /></G>}{f > we + 14 && f < pu && <G x={540} y={1360} s={sp(f, we + 14, 10)}><T x={0} y={0} s={76}>~2,000 years</T></G>}
      {f > pu - 6 && <G x={850} y={560} s={sp(f, pu - 6, 9)}><circle r={150} fill="#fff" {...stroke} strokeWidth={15} /><path d="M -110 40 Q -120 0 -50 6 Q 0 -30 50 4 Q 120 -4 110 44 Q 60 70 0 58 Q -70 74 -110 40 Z" fill="#7FD6C2" {...stroke} strokeWidth={12} /><path d="M -104 -104 L 104 104" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M -104 -104 L 104 104" stroke={RED} strokeWidth={24} strokeLinecap="round" /></G>}</S>
      {f < we + 4 && <Stamp text="NOPE" x={540} y={760} at={0} size={260} />}{f > we - 6 && <Head y={140} size={f < st - 4 ? 122 : 132} at={f < st - 4 ? we - 6 : st - 4}>{f < st - 4 ? <>a <Yel>Roman</Yel> cup</> : <>still a <Yel>cup</Yel>!</>}</Head>}</Stage>
  );
};

const MathS: React.FC = () => {
  const f = useCurrentFrame(); const bi = cue('math', 'billion'), on = cue('math', 'one'), ha = cue('math', 'hair'), ei = cue('math', 'eighty'); const yr = lin(f, bi - 12, on, 0, 1);
  if (f < ha - 5) return (
    <Stage top="#3B3F6E" bottom="#14162E" light="#FFE9B0" rays><S><Floor c="#23264A" /><G x={330} y={860} s={0.92}><Church f={f} /></G>
      {f > bi - 14 && <G x={800} y={690} s={sp(f, bi - 14, 10)}><rect x={-230} y={-130} width={460} height={250} rx={36} fill="#fff" {...stroke} strokeWidth={14} /><T x={0} y={-10} s={78}>{Math.floor(yr * 1000) >= 1000 ? '1 billion' : Math.floor(yr * 1000) + ' million'}</T><T x={0} y={80} s={72}>years</T></G>}{f > on - 5 && <G x={800} y={1030} s={sp(f, on - 5, 9)}><rect x={-230} y={-120} width={460} height={230} rx={36} fill={YEL} {...stroke} strokeWidth={14} /><T x={0} y={-14} s={72}>moves</T><T x={0} y={74} s={84}>1 nm</T></G>}</S>
      <Head y={140} size={120} at={f < bi - 14 ? 0 : bi - 14}>{f < bi - 14 ? <>old <Yel>church</Yel> glass</> : <>flow <Yel>speed</Yel>?</>}</Head></Stage>
  );
  return <Stage top="#E8A07A" bottom="#7A3A20" light="#FFF0E0"><S><g transform={`translate(${lerp(f, ha - 5, ha + 12, 700, 0)} 0)`}><rect x={-60} y={620} width={1200} height={440} fill="#5A3420" {...stroke} strokeWidth={16} />{Array.from({length: 7}, (_, i) => <path key={i} d={`M ${i * 190 - 80} 620 q 70 210 0 440`} fill="none" stroke="#3E2214" strokeWidth={14} />)}<path d="M -20 700 H 1100" stroke="#8A5A3A" strokeWidth={26} opacity={0.7} /><T x={540} y={880} s={120} c="#fff" o>one hair</T></g>{f > ei - 6 && <g><circle cx={540} cy={1200} r={5} fill={YEL} stroke={INK} strokeWidth={3} /><G x={540} y={1280} s={sp(f, ei - 6, 9)}><T x={0} y={60} s={78} c={YEL} o>1 nm: too small to draw</T></G></g>}</S><Head y={140} size={f < ei - 6 ? 118 : 128} at={f < ei - 6 ? ha - 5 : ei - 6}>{f < ei - 6 ? <>next to a <Yel>hair</Yel></> : <><Yel>80,000x</Yel> thicker</>}</Head></Stage>;
};

const Spin: React.FC = () => {
  const f = useCurrentFrame(); const bl = cue('spin', 'Blame'), on = cue('spin', 'One'), s2 = cue('spin', 'spin'), pi = cue('spin', 'pizza'), di = cue('spin', 'disk'); const k = lin(f, s2 - 6, di, 0, 1);
  if (f < bl - 5) return <Stage top="#17A6A0" bottom="#07403F" light="#D6FFF9" rays><S><Floor c="#0B5553" /><G x={540} y={850} s={1.15}><EdgePane face="shock" /></G><Arr x={830} y={1120} r={180} k={sp(f, 6, 9)} /></S><Head y={140} size={124} at={0}>why so <Yel>thick</Yel>?</Head></Stage>;
  return (
    <Stage top="#7A2A10" bottom="#2A0C06" light="#FFB02E"><S><Floor c="#3E1A10" /><g transform="translate(890 1240)"><path d="M -230 0 V -360 Q -230 -520 0 -520 Q 230 -520 230 -360 V 0 Z" fill="#8E93A8" {...stroke} strokeWidth={15} /><path d="M -130 0 V -250 Q -130 -370 10 -370 Q 150 -370 150 -250 V 0 Z" fill="#FF7A1A" {...stroke} strokeWidth={13} />{[0, 1, 2].map((i) => <path key={i} transform={`translate(${-70 + i * 76} 0) scale(1 ${0.9 + Math.sin(f / 2.5 + i * 2) * 0.16})`} d="M -44 0 Q -50 -120 0 -210 Q 50 -120 44 0 Z" fill="#FFD23F" />)}</g>
      <Person f={f} x={200} y={1090} s={1.6} mood="happy" shirt="#C9A56A" hands={[[120, -90 + Math.sin(f / 2) * 8], [70, -60]]} feet={FEET} bend={[1, 1]} /><path d="M 330 960 L 590 850" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 330 960 L 590 850" stroke="#C9CEDA" strokeWidth={16} strokeLinecap="round" />
      <G x={600} y={820}><Disk r={96 + k * 230} rot={f * (f > s2 - 6 ? 26 : 4)} hot={1 - k * 0.45} squash={1} /></G>{f > s2 && [0, 1, 2].map((i) => <path key={i} d={`M ${600 + 360 * Math.cos(f / 3 + i * 2.1)} ${820 + 360 * Math.sin(f / 3 + i * 2.1)} A 360 360 0 0 1 ${600 + 360 * Math.cos(f / 3 + i * 2.1 + 0.7)} ${820 + 360 * Math.sin(f / 3 + i * 2.1 + 0.7)}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.7} />)}</S>
      <Head y={140} size={f < on - 4 ? 120 : 124} at={f < on - 4 ? bl - 5 : f < pi - 5 ? s2 - 6 : f < di - 5 ? pi - 5 : di - 5}>{f < s2 - 6 ? <>blame the <Yel>maker</Yel></> : f < pi - 5 ? <><Yel>spin</Yel> it!</> : f < di - 5 ? <>like <Yel>pizza</Yel></> : <>big flat <Yel>disk</Yel></>}</Head></Stage>
  );
};

const Cut: React.FC = () => {
  const f = useCurrentFrame(); const ev = cue('cut', 'even'), cu = cue('cut', 'cut'), pa = cue('cut', 'panes'), on = cue('cut', 'one'), tk = cue('cut', 'thicker');
  return (
    <Stage top="#2A6BD0" bottom="#0B1E50" light="#DFF1FF"><S>{f < on - 6 ? <g><G x={540} y={730}><Disk r={350} rot={18} /></G><g transform={`translate(540 1230) scale(${sp(f, 6, 11)})`}><path d="M -350 -10 Q -200 -16 -90 -34 Q 0 -90 90 -34 Q 200 -16 350 -10 V 14 Q 200 22 90 38 Q 0 70 -90 38 Q -200 22 -350 14 Z" fill="#A8E4F0" {...stroke} strokeWidth={13} /><T x={0} y={130} s={64} c="#fff" o>from the side</T></g>{f > cu - 4 && [-170, 0, 170].map((q, i) => { const p = lin(f, cu - 4 + i * 4, cu + 8 + i * 4, 0, 1); return <g key={q}><path d={`M ${540 + q} 370 V ${370 + 720 * p}`} stroke={YEL} strokeWidth={13} strokeDasharray="34 20" /><path d={`M 180 ${730 + q} H ${180 + 720 * p}`} stroke={YEL} strokeWidth={13} strokeDasharray="34 20" /></g>; })}</g>
      : <g><G x={300} y={840} s={1.1 * sp(f, on - 6, 10)}><rect x={-170} y={-260} width={340} height={520} rx={10} fill="#A8E4F0" {...stroke} strokeWidth={15} /><path d="M -110 120 Q -40 -80 100 -200" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.8} /><T x={0} y={360} s={70} c="#fff" o>front</T></G><G x={780} y={840} s={0.98 * sp(f, on - 2, 10)}><EdgePane h={580} a={46} b={140} face={f > tk ? 'smug' : 'calm'} /><T x={0} y={400} s={78} c="#fff" o>edge</T></G>{f > tk - 5 && <Arr x={970} y={1080} r={180} k={0.8 * sp(f, tk - 5, 9)} />}</g>}</S>
      <Head y={140} size={122} at={f < cu - 5 ? ev - 20 : f < on - 6 ? cu - 5 : on - 6}>{f < cu - 5 ? <>never <Yel>even</Yel></> : f < on - 6 ? <>cut into <Yel>panes</Yel></> : <>one <Yel>fat</Yel> side</>}</Head>{pa < 0 && null}</Stage>
  );
};

const Install: React.FC = () => {
  const f = useCurrentFrame(); const pu = cue('install', 'putting'), lo = cue('install', 'lot'), bo = cue('install', 'bottom'); const k = lerp(f, bo - 10, bo + 4, 0, 1);
  return (
    <Stage top="#E8B86A" bottom="#7A4A1A" light="#FFF3D0"><S><Floor c="#6A3E1A" /><G x={690} y={820}><rect x={-190} y={-440} width={380} height={880} rx={16} fill="#8A5A34" {...stroke} strokeWidth={16} /><rect x={-120} y={-370} width={240} height={740} fill="#9ADBF5" {...stroke} strokeWidth={13} /></G>
      <G x={lerp(f, lo - 6, bo, 440, 690)} y={820} r={(1 - k) * (f < lo - 6 ? 180 : lerp(f, lo - 6, bo - 10, 180, 40))} s={1.02}><EdgePane h={660} a={46} b={140} face={f > bo ? 'smug' : 'calm'} /></G>
      <Person f={f} x={230} y={1100} s={1.6} mood="happy" shirt={ORG} hands={[[f > bo ? 150 : 130, -110 + Math.sin(f / 5) * 6], [90, -20]]} feet={FEET} bend={[1, 1]} />{f > bo - 2 && <Arr x={970} y={1130} r={180} k={0.9 * sp(f, bo - 2, 9)} />}</S>
      <Head y={140} size={f < lo - 6 ? 124 : 112} at={f < lo - 6 ? 0 : f < bo - 6 ? lo - 6 : bo - 6}>{f < lo - 6 ? <>which way <Yel>up</Yel>?</> : f < bo - 6 ? <>a lot of the time...</> : <>fat side <Yel>down</Yel></>}</Head>{pu < 0 && null}</Stage>
  );
};

const Up: React.FC = () => {
  const f = useCurrentFrame(); const so = cue('up', 'Some'), to = cue('up', 'top'), an = cue('up', 'And'), up = cue('up', 'up'), dn = cue('up', "doesn't"); const g = f > an - 5;
  return (
    <Stage top="#C2456B" bottom="#3E0E24" light="#FFD6E4" rays={g}><S><Floor c="#5A1838" /><G x={290} y={840} s={0.98}><EdgePane a={46} b={140} face="calm" /></G><G x={760} y={840} s={0.98} r={f < so - 4 ? 0 : lerp(f, so - 4, to, 0, 180)}><g>{f < so - 4 || f > so - 4 ? <EdgePane a={46} b={140} /> : null}</g></G>{f > to && <G x={760} y={640} s={sp(f, to, 9)}><circle cx={-24} r={13} fill={INK} /><circle cx={24} r={13} fill={INK} /><path d="M -18 32 Q 6 44 24 26" fill="none" {...stroke} strokeWidth={8} /></G>}
      {f > to - 4 && !g && <Arr x={965} y={600} r={180} k={0.85 * sp(f, to - 4, 9)} />}{g && [0, 1, 2].map((i) => { const q = ((f + i * 13) % 40) / 40; return <path key={i} transform={`translate(${700 + i * 60} ${500 - q * 130}) rotate(180) scale(${1.3 - q * 0.4})`} d="M 0 -30 Q 22 0 14 14 Q 0 28 -14 14 Q -22 0 0 -30 Z" fill="#A8E4F0" {...stroke} strokeWidth={8} />; })}<T x={290} y={1360} s={70} c="#fff" o>fat bottom</T>{f > to - 4 && <T x={760} y={1360} s={70} c="#fff" o>fat top</T>}</S>
      <Head y={140} size={f < so - 4 ? 124 : 122} at={f < so - 4 ? 0 : g ? an - 5 : so - 4}>{f < so - 4 ? <>not <Yel>always</Yel></> : g ? <>drip <Blu>up</Blu>?</> : <>fat on <Yel>top</Yel>!</>}</Head>{f > dn - 3 && <Stamp text="NO WAY" x={540} y={960} at={dn - 3} size={170} />}{up < 0 && null}</Stage>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame(); const mo = cue('weird', 'most'), ne = cue('weird', 'neat'), gl = cue('weird', 'glass'), me = cue('weird', 'mess'), li = cue('weird', 'liquid');
  if (f < mo - 8) return <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><G x={540} y={830} s={1.15}><Frame night /></G><g transform={`translate(${620 + Math.sin(f / 8) * 60} ${880 + Math.cos(f / 8) * 40})`}><path d="M 110 110 L 260 270" stroke={INK} strokeWidth={76} strokeLinecap="round" /><path d="M 110 110 L 260 270" stroke={ORG} strokeWidth={48} strokeLinecap="round" /><circle r={160} fill="#DDF6FF" fillOpacity={0.75} {...stroke} strokeWidth={26} /></g></S><Head y={140} size={122} at={0}>the <Yel>weird</Yel> part</Head></Stage>;
  const g = f > gl - 6; const m = lin(f, gl, me, 0.35, 1);
  return (
    <Stage top="#1E78C2" bottom="#0B2A4E" light="#DFF1FF"><S><g transform={`translate(540 ${g ? lerp(f, gl - 6, gl + 8, 840, 620) : 840}) scale(${g ? lerp(f, gl - 6, gl + 8, 1.6, 0.98) : 1.6 * (0.8 + 0.2 * sp(f, mo - 8, 10))})`}><rect x={-240} y={-240} width={480} height={480} rx={40} fill="#ffffff24" {...stroke} strokeWidth={10} /><Atoms x={0} y={0} c="#C9CEDA" f={f} face /></g>{g && <g><g transform={`translate(540 1120) scale(${0.98 * sp(f, gl - 6, 10)})`}><rect x={-240} y={-240} width={480} height={480} rx={40} fill="#ffffff24" {...stroke} strokeWidth={10} /><Atoms x={0} y={0} c="#8FE3F5" f={f} mess={m} face /></g><T x={170} y={640} s={74} c="#fff" o>metal</T><T x={170} y={1140} s={74} c="#fff" o>glass</T></g>}</S>
      <Head y={140} size={f < gl - 6 ? 124 : 118} at={f < ne - 6 ? mo - 8 : f < gl - 6 ? ne - 6 : f < li - 8 ? me - 6 : li - 8}>{f < ne - 6 ? <>most <Yel>solids</Yel></> : f < gl - 6 ? <>neat <Yel>rows</Yel></> : f < li - 8 ? <>a big <Blu>mess</Blu></> : <>like a <Blu>liquid</Blu></>}</Head></Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const so = cue('end', 'solid'), li = cue('end', 'liquid'), an = cue('end', 'And'), aw = cue('end', 'anywhere');
  return (
    <Stage top="#17A673" bottom="#07493A" light="#D6FFE5" rays><S><Floor c="#0A5B47" /><G x={540} y={830} s={1.18}><Frame><g><rect x={-120} y={-54} width={240} height={150} rx={50} fill="#EAFBFF" {...stroke} strokeWidth={12} /><circle cx={-44} cy={6} r={14} fill={INK} /><circle cx={44} cy={6} r={14} fill={INK} /><path d={f > an ? 'M -34 44 Q 0 74 34 44' : 'M -24 50 H 24'} fill="none" {...stroke} strokeWidth={10} /></g></Frame></G>{f > li - 10 && f < an - 4 && <g transform={`translate(820 1130) scale(${sp(f, li - 10, 9)})`}><circle r={210} fill="#0B3A52" {...stroke} strokeWidth={18} /><g transform="scale(0.78)"><Atoms x={0} y={0} n={4} m={4} c="#8FE3F5" f={f} mess={1} face /></g></g>}</S>
      <Head y={140} size={122} at={f < so - 8 ? 0 : f < li - 10 ? so - 8 : f < an - 4 ? li - 10 : an - 4}>{f < so - 8 ? <>not <Yel>melting</Yel></> : f < li - 10 ? <>it's a <Yel>solid</Yel></> : f < an - 4 ? <><Blu>messy</Blu> inside</> : <>and <Yel>staying put</Yel></>}</Head>{aw < 0 && null}</Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#4A2E18'}, cups: {C: Cups, hue: '#260B4E'}, math: {C: MathS, hue: '#14162E'}, spin: {C: Spin, hue: '#2A0C06'}, cut: {C: Cut, hue: '#0B1E50'}, install: {C: Install, hue: '#7A4A1A'},
  up: {C: Up, hue: '#3E0E24'}, weird: {C: Weird, hue: '#0B2A4E'}, end: {C: End, hue: '#07493A'},
};
