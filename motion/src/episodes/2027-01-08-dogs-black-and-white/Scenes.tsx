import React from 'react';
import {useCurrentFrame} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, RED, Pill, Huh} from '../../kit';
import {Stage, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Person, stroke} from '../../people';
import {RunDog, SitDog, Ball, Park, COAT, GREY, EYE} from '../../dog';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Do dogs see in black and white? Sources: research.md. "Dog colors" are a sketch of two-cone vision, not a measured simulation.
export const title = 'do dogs see in black and white?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; o?: boolean; children: React.ReactNode}> = ({x, y, s, c = INK, o, children}) => <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={s} fill={c} {...(o ? {stroke: INK, strokeWidth: 16, paintOrder: 'stroke', strokeLinejoin: 'round' as const} : {})}>{children}</text>;
const DY = '#C99A12', LY = '#FFE680', DB = '#1F3FA8', LB = '#8FB8FF';

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const ba = cue('hook', 'ball'), dog = cue('hook', 'dog'), past = cue('hook', 'past'), he = cue('hook', "He's");
  const t = Math.min(1, f / Math.max(1, ba)); const bx = 190 + t * 400, by = 760 - Math.sin(t * Math.PI * 0.86) * 330 + t * t * 470 - (f > ba ? Math.abs(Math.sin((f - ba) / 4)) * 60 * Math.exp(-(f - ba) / 9) : 0);
  if (f < he - 4) { const x = lin(f, dog - 8, past + 14, -300, 1400); return (
    <Stage top="#8FD3FF" bottom="#55C25A"><S><Park k="you" id="h" f={f} /><Person f={f} x={150} y={1010} s={1.05} lean={8} mood="happy" shirt="#7A4BE0" hands={[[f < 8 ? 40 : 120, f < 8 ? -270 : -130], [-60, -10]]} feet={[[50, 150], [-56, 150]]} bend={[1, 1]} />
      <ellipse cx={bx} cy={1215} rx={56} ry={13} fill="#00000040" /><g transform={`translate(${bx} ${by})`}><Ball r={68} rot={Math.min(f, ba + 14) * 16} /></g><g transform={`translate(${x} 1340)`}><RunDog f={f} s={1.25} /></g>{x > 760 && [0, 1, 2].map((i) => <ellipse key={i} cx={x - 400 - i * 110} cy={1330 - i * 8} rx={46 - i * 10} ry={24 - i * 5} fill="#fff" opacity={0.6 - i * 0.15} />)}</S>
      <Head y={126} size={118} at={-30}>he ran right</Head><Head y={246} size={160} at={-30} color={YEL}>PAST IT?</Head></Stage>
  ); }
  return (
    <Stage top="#2E7BD6" bottom="#0D2A66" light="#DFF1FF" rays><S><g transform={`translate(540 1370) scale(${1.5 * (0.85 + 0.15 * sp(f, he - 4, 9))})`}><SitDog f={f} mood="huh" tilt={Math.sin(f / 9) * 9} look={Math.sin(f / 7)} /></g></S><Head y={150} size={150} at={he - 4}>not <Yel>dumb</Yel>!</Head></Stage>
  );
};

const View: React.FC<{k: 'you' | 'dog'; id: string; f: number}> = ({k, id, f}) => <g><Park k={k} id={id} f={f} horizon={800} /><ellipse cx={540} cy={1190} rx={150} ry={26} fill="#00000038" /><g transform={`translate(540 1050) rotate(${Math.sin(f / 12) * 5})`}><Ball r={150} c={EYE[k].red} d={k === 'you' ? '#fff' : '#D8CC96'} /></g></g>;
const See: React.FC = () => {
  const f = useCurrentFrame(); const him = cue('see', 'him'), sim = cue('see', 'similar'), mud = cue('see', 'muddy'); const w = lerp(f, him - 6, him + 14, 1100, sim > f ? -20 : -20);
  return (
    <Stage top="#8FD3FF" bottom="#55C25A"><S><View k="you" id="s1" f={f} /><clipPath id="wipe"><rect x={w} y={0} width={1200} height={1920} /></clipPath><g clipPath="url(#wipe)"><View k="dog" id="s2" f={f} /></g>{w > 0 && w < 1090 && <path d={`M ${w} 0 V 1920`} stroke="#fff" strokeWidth={18} />}
      {f > mud - 5 && <g transform={`translate(540 1330) scale(${sp(f, mud - 5, 9)})`}><rect x={-430} y={-62} width={400} height={124} rx={34} fill={EYE.dog.red} {...stroke} strokeWidth={12} /><T x={-230} y={26} s={74} c="#fff" o>ball</T><rect x={30} y={-62} width={400} height={124} rx={34} fill={EYE.dog.grass} {...stroke} strokeWidth={12} /><T x={230} y={26} s={74} c="#fff" o>grass</T></g>}</S>
      <Head y={140} size={150} at={f < him - 4 ? 0 : him - 4}>{f < him - 4 ? <><Yel>you</Yel> see</> : <><Yel>he</Yel> sees</>}</Head>{f > him + 8 && <Huh mood="shocked" x={150} y={420} h={280} at={him + 8} />}</Stage>
  );
};

const Myth: React.FC = () => {
  const f = useCurrentFrame(); const no = cue('myth', 'Nope'), co = cue('myth', 'color'), nt = cue('myth', 'not'); const col = f > co - 4;
  return (
    <Stage top={col ? '#2F6BFF' : '#6E6E6E'} bottom={col ? '#8A6A12' : '#1C1C1C'} light={col ? '#FFF3B0' : '#ffffff'} rays={col}><S>{!col && [0, 1].map((i) => <g key={i}><rect x={i ? 960 : 0} y={0} width={120} height={1920} fill="#0A0A0A" />{Array.from({length: 13}, (_, j) => <rect key={j} x={i ? 988 : 28} y={((j * 160 + f * 5) % 2080) - 100} width={64} height={86} rx={14} fill="#CFCFCF" />)}</g>)}
      <g transform={`translate(540 1370) scale(${1.45 * (col ? 0.9 + 0.1 * sp(f, co - 4, 8) : 1)})`}><SitDog f={f} p={col ? COAT : GREY} mood={col ? 'happy' : 'huh'} tilt={Math.sin(f / 10) * 5} /></g>
      {f > nt - 6 && [[RED, 200, 560], ['#3FAE50', 880, 560]].map(([c, x, y], i) => <g key={i} transform={`translate(${x} ${y}) scale(${sp(f, nt - 6 + i * 5, 9)})`}><circle r={86} fill={c as string} {...stroke} strokeWidth={13} /><path d="M -62 -62 L 62 62" stroke={INK} strokeWidth={38} strokeLinecap="round" /><path d="M -62 -62 L 62 62" stroke="#fff" strokeWidth={20} strokeLinecap="round" /></g>)}</S>
      <Head y={140} size={col ? (f > nt - 6 ? 112 : 132) : 118} at={col ? (f > nt - 6 ? nt - 6 : co - 4) : 0}>{col ? (f > nt - 6 ? <>just not <Yel>all</Yel> of it</> : <>they see <Yel>color</Yel></>) : <>black and white?</>}</Head>{f < co - 4 && <Stamp text="NOPE" x={540} y={830} at={no - 2} size={210} />}</Stage>
  );
};

const Cone: React.FC<{x: number; y: number; c: string; k: number; f: number; label: string}> = ({x, y, c, k, f, label}) => <g transform={`translate(${x} ${y + Math.sin(f / 7 + x) * 8}) scale(${k})`}><ellipse cy={-30} rx={92} ry={150} fill={c} opacity={0.22} /><path d="M -46 90 L -30 -96 Q 0 -150 30 -96 L 46 90 Z" fill={c} {...stroke} strokeWidth={12} /><path d="M -34 -40 H 34 M -38 6 H 38 M -42 50 H 42" stroke="#ffffff88" strokeWidth={9} /><path d="M 0 90 V 130" {...stroke} strokeWidth={16} /><T x={0} y={196} s={52} c="#fff" o>{label}</T></g>;
const Eye: React.FC<{x: number; y: number; dog?: boolean; f: number}> = ({x, y, dog, f}) => <g transform={`translate(${x} ${y})`}><path d="M -170 0 Q 0 -150 170 0 Q 0 150 -170 0 Z" fill={dog ? COAT.belly : '#fff'} {...stroke} strokeWidth={14} /><circle r={78} fill={dog ? '#7A4A20' : '#3E9BFF'} {...stroke} strokeWidth={11} /><circle r={38 + Math.sin(f / 9) * 4} fill={INK} /><circle cx={24} cy={-26} r={16} fill="#fff" /></g>;
const Cones: React.FC = () => {
  const f = useCurrentFrame(); const th = cue('cones', 'three'), dg = cue('cones', 'Dogs'), tw = cue('cones', 'two'), bl = cue('cones', 'blues'), ye = cue('cones', 'yellows');
  if (f < bl - 6) return (
    <Stage top="#3B2A86" bottom="#150C3E" light="#BFD4FF"><S><rect x={50} y={330} width={980} height={490} rx={46} fill="#ffffff1c" /><Eye x={260} y={560} f={f} /><T x={260} y={760} s={76} c="#fff" o>you</T>{['#3E7BFF', '#3FC45A', '#FF4A3D'].map((c, i) => <Cone key={c} x={530 + i * 175} y={545} c={c} label={['blue', 'green', 'red'][i]} k={sp(f, th - 6 + i * 5, 9)} f={f} />)}
      {f > dg - 6 && <g opacity={lin(f, dg - 6, dg, 0, 1)}><rect x={50} y={870} width={980} height={490} rx={46} fill="#ffffff1c" /><Eye x={260} y={1100} dog f={f} /><T x={260} y={1300} s={76} c="#fff" o>dog</T>{['#3E7BFF', '#FFD23F'].map((c, i) => <Cone key={c} x={610 + i * 210} y={1085} c={c} label={['blue', 'yellow'][i]} k={sp(f, tw - 6 + i * 6, 9)} f={f} />)}</g>}</S>
      <Head y={140} size={124} at={0}>color <Yel>sensors</Yel></Head></Stage>
  );
  const y = f > ye - 4; return (
    <Stage top="#2F6BFF" bottom={y ? '#C99A12' : '#0D2A66'} light="#FFF3B0" rays><S>{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={150 + i * 195} cy={560 + Math.sin(f / 9 + i) * 26} r={74 * sp(f, bl - 6 + i * 2, 9)} fill={['#0F2E8F', '#2450D8', '#3E7BFF', '#7FA8FF', '#BFD4FF'][i]} {...stroke} strokeWidth={12} />)}{[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={150 + i * 195} cy={740 + Math.sin(f / 9 + i + 2) * 26} r={74 * sp(f, ye - 5 + i * 2, 9)} fill={['#6B5410', '#A8841A', '#D9B02E', '#FFD23F', '#FFF0A8'][i]} {...stroke} strokeWidth={12} />)}<g transform="translate(540 1400) scale(0.98)"><SitDog f={f} /></g></S><Head y={150} size={132} at={bl - 6}>blue <Yel>+ yellow</Yel></Head></Stage>
  );
};

const HUM = ['#FF3B30', '#FF9500', '#FFD60A', '#34C759', '#2F6BFF', '#7A3BE0'], DOG = ['#7D6B2C', '#A8923A', '#E8CC4A', '#C2AE58', '#3A64D8', '#3A55B8'];
const Bow: React.FC<{y: number; c: string[]; k: number; hi?: number[]; f: number}> = ({y, c, k, hi, f}) => <g>{c.map((q, i) => { const r = 440 - i * 56; const on = !hi || hi.includes(i); return <g key={i} fill="none" opacity={on ? 1 : 0.35}><path d={`M ${540 - r} ${y} A ${r} ${r} 0 0 1 ${540 + r} ${y}`} stroke={INK} strokeWidth={62} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, k * 1.3 - i * 0.05)} /><path d={`M ${540 - r} ${y} A ${r} ${r} 0 0 1 ${540 + r} ${y}`} stroke={q} strokeWidth={hi && on ? 54 + Math.sin(f / 3) * 5 : 50} pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - Math.min(1, k * 1.3 - i * 0.05)} /></g>; })}</g>;
const Rainbow: React.FC = () => {
  const f = useCurrentFrame(); const he = cue('rainbow', "here's", 1), b = cue('rainbow', 'Blue'), y = cue('rainbow', 'Yellow'), r = cue('rainbow', 'Red'), tu = cue('rainbow', 'turn'); const hi = f > r - 4 ? [0, 1, 3] : f > y - 4 ? [2] : f > b - 4 ? [4, 5] : undefined;
  return (
    <Stage top="#23408F" bottom="#0B1440" light="#BFD4FF"><S><Bow y={840} c={HUM} k={lin(f, 0, 18, 0, 1.1)} hi={hi} f={f} /><T x={540} y={822} s={92} c="#fff" o>you</T>{f > he - 6 && <g><Bow y={1370} c={DOG} k={lin(f, he - 6, he + 14, 0, 1.1)} hi={hi} f={f} /><T x={540} y={1352} s={92} c="#fff" o>dog</T></g>}</S>
      <Head y={140} size={f > tu - 4 ? 112 : hi && f > r - 4 ? 92 : 132} at={f > tu - 4 ? tu - 4 : f > r - 4 ? r - 4 : f > y - 4 ? y - 4 : f > b - 4 ? b - 4 : 0}>{f > tu - 4 ? <>all <span style={{color: '#C9B25A'}}>yellow-brown</span></> : f > r - 4 ? <><span style={{color: '#FF6A5E'}}>red</span>, <span style={{color: '#FFA93D'}}>orange</span>, <span style={{color: '#5DE27F'}}>green</span></> : f > y - 4 ? <><Yel>yellow</Yel> = <Yel>yellow</Yel></> : f > b - 4 ? <><span style={{color: '#8FB8FF'}}>blue</span> = <span style={{color: '#8FB8FF'}}>blue</span></> : <>same <Yel>rainbow</Yel></>}</Head></Stage>
  );
};

const Box: React.FC<{x: number; y: number; paper: string | null; k?: number; meat?: boolean; py?: number}> = ({x, y, paper, k = 1, meat, py = 0}) => <g transform={`translate(${x} ${y}) scale(${k})`}>{meat && <g transform="translate(0 -230) rotate(-14)"><path d="M -80 0 Q -84 -62 0 -64 Q 92 -60 88 6 Q 80 60 0 58 Q -76 56 -80 0 Z" fill="#D9483B" {...stroke} strokeWidth={11} /><path d="M -40 -6 Q 0 -30 44 -4" stroke="#FFC9B8" strokeWidth={13} fill="none" strokeLinecap="round" /><circle cx={58} cy={12} r={15} fill="#fff" {...stroke} strokeWidth={7} /></g>}<rect x={-180} y={-190} width={360} height={270} rx={20} fill="#C98B4B" {...stroke} strokeWidth={13} /><path d="M -180 -190 H 180 L 206 -240 H -154 Z" fill="#E0A565" {...stroke} strokeWidth={12} />{paper && <g transform={`translate(0 ${py})`}><rect x={-120} y={-160} width={240} height={210} rx={10} fill={paper} {...stroke} strokeWidth={11} /><path d="M -26 -176 h 52 v 30 h -52 Z" fill="#ffffffcc" stroke={INK} strokeWidth={5} /></g>}</g>;
const Test: React.FC = () => {
  const f = useCurrentFrame(); const sc = cue('test', 'Scientists'), co = cue('test', 'colored'), dk = cue('test', 'dark'), fo = cue('test', 'food'), tk = cue('test', 'took'), ga = cue('test', 'gave'), li = cue('test', 'Light'), d2 = cue('test', 'dark', 1);
  const floor = <rect x={-20} y={1140} width={1120} height={860} fill="#0B3B3F" {...stroke} strokeWidth={13} />;
  if (f < sc - 5) return <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S><g transform="translate(540 1370) scale(1.4)"><SitDog f={f} mood="huh" tilt={12} /></g></S><Head y={150} size={124} at={0}>how do we <Yel>know</Yel>?</Head></Stage>;
  if (f < ga - 5) { const off = lerp(f, tk - 3, tk + 12, 0, 1); return (
    <Stage top="#17A6A0" bottom="#07403F" light="#D6FFF9"><S>{floor}<g transform="translate(700 1090)"><Box x={0} y={0} k={1.3} paper={null} meat={f < co + 60} />{f > co - 5 && <g transform={`translate(${(1 - sp(f, co - 5, 14)) * 500 + off * 620} ${-60 - off * 480}) rotate(${off * 60}) scale(1.3)`}><rect x={-120} y={-115} width={240} height={210} rx={10} fill={DY} {...stroke} strokeWidth={11} /><path d="M -26 -131 h 52 v 30 h -52 Z" fill="#ffffffcc" stroke={INK} strokeWidth={5} /></g>}</g><g transform="translate(240 1340) scale(0.98)"><SitDog f={f} look={1} mood={f > fo - 4 && f < tk ? 'happy' : 'huh'} /></g>{f > fo - 4 && f < tk - 2 && <g transform={`translate(330 640) scale(${sp(f, fo - 4, 9)})`}><rect x={-190} y={-80} width={380} height={160} rx={50} fill="#fff" {...stroke} /><T x={0} y={34} s={96}>FOOD!</T></g>}</S><Head y={140} size={f < dk - 5 ? 118 : 112} at={f < dk - 5 ? sc - 5 : f < tk - 4 ? dk - 5 : tk - 4}>{f < dk - 5 ? <>the <Yel>meat</Yel> test</> : f < tk - 4 ? <><span style={{color: '#FFC93D'}}>dark yellow</span> = food</> : <>paper <Yel>gone</Yel></>}</Head></Stage>
  ); }
  return (
    <Stage top="#17A6A0" bottom="#07403F" light="#D6FFF9"><S>{floor}<Box x={270} y={900} k={1.2 * sp(f, ga - 4)} paper={f > li - 5 ? LY : null} py={(1 - sp(f, li - 5)) * -300} /><Box x={810} y={900} k={1.2 * sp(f, ga)} paper={f > d2 - 5 ? DB : null} py={(1 - sp(f, d2 - 5)) * -300} /><g transform="translate(540 1420) scale(0.78)"><SitDog f={f} mood="huh" look={f < li - 4 ? Math.sin(f / 6) : f < d2 - 4 ? -1 : 1} /></g>{f > li - 5 && <T x={250} y={1090} s={64} c="#fff" o>light yellow</T>}{f > d2 - 5 && <T x={820} y={1090} s={64} c="#fff" o>dark blue</T>}</S><Head y={140} size={138} at={ga - 5}>your <Yel>move</Yel></Head></Stage>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame(); const dk = cue('result', 'dark'), co = cue('result', 'color'), ye = cue('result', 'yellow'), al = cue('result', 'All'), ei = cue('result', 'eight'), mo = cue('result', 'mostly'); 
  if (f < al - 5) { const p2 = f > cue('result', 'Pick', 1) - 4; const x = p2 ? lerp(f, ye - 10, ye + 8, 540, 330) : lerp(f, dk - 10, dk + 8, 540, 750); return (
    <Stage top={p2 ? '#C99A12' : '#2B2B48'} bottom={p2 ? '#5A3E08' : '#0C0C1C'} light="#FFF3B0"><S><rect x={-20} y={1140} width={1120} height={860} fill="#00000055" {...stroke} strokeWidth={13} /><Box x={270} y={900} k={1.2 * (p2 && f > ye - 4 ? 1.08 : 1)} paper={LY} /><Box x={810} y={900} k={1.2 * (!p2 && f > dk - 4 ? 1.08 : 1)} paper={DB} /><g transform={`translate(${x} 1400) scale(0.86)`}><SitDog f={f} look={p2 ? -1 : 1} mood="happy" /></g><g transform={`translate(${p2 ? 270 : 810} ${520 + Math.sin(f / 4) * 16}) scale(${sp(f, (p2 ? ye : dk) - 5, 9)})`}><path d="M 0 80 L -70 -10 H -30 V -100 H 30 V -10 H 70 Z" fill={YEL} {...stroke} strokeWidth={13} /></g></S><Head y={140} size={118} at={p2 ? co - 12 : 0}>{p2 ? <>by <Yel>color</Yel>?</> : <>by <Yel>brightness</Yel>?</>}</Head></Stage>
  ); }
  return (
    <Stage top="#17A673" bottom="#07493A" light="#D6FFE5" rays><S>{Array.from({length: 8}, (_, i) => { const c = i % 4, r = Math.floor(i / 4); const k = sp(f, ei - 6 + i * 2.5, 10); return <g key={i} transform={`translate(${165 + c * 250} ${800 + r * 440}) scale(${0.6 * k})`}><SitDog f={f + i * 17} p={{...COAT, coat: ['#E8A951', '#C9CED9', '#8A5A34', '#F2E2C4', '#5A5A6E', '#D9763A', '#B98A5A', '#EFEFEF'][i], dark: ['#A8632A', '#6E7690', '#5A3420', '#C9A56A', '#2B2B40', '#8E3F1A', '#6B4523', '#3A3A4A'][i], collar: [RED, TEAL, PINK, '#2F6BFF', YEL, TEAL, RED, PINK][i]}} /><g transform="translate(130 -500)" opacity={f > mo + i * 2 ? 1 : 0}><circle r={62} fill={YEL} {...stroke} strokeWidth={13} /><path d="M -26 2 L -6 24 L 30 -22" fill="none" stroke={INK} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></g></g>; })}</S><Head y={140} size={130} at={al - 5}><Yel>color</Yel> wins 8/8</Head></Stage>
  );
};

const Bone: React.FC<{c: string}> = ({c}) => <path d="M -60 -18 Q -80 -60 -104 -40 Q -124 -20 -96 0 Q -124 20 -104 40 Q -80 60 -60 18 H 60 Q 80 60 104 40 Q 124 20 96 0 Q 124 -20 104 -40 Q 80 -60 60 -18 Z" fill={c} {...stroke} strokeWidth={11} />;
const Ring: React.FC<{c: string}> = ({c}) => <g fill="none"><circle r={52} stroke={INK} strokeWidth={50} /><circle r={52} stroke={c} strokeWidth={28} /></g>;
const Toy: React.FC = () => {
  const f = useCurrentFrame(); const re = cue('toy', 'red'), is = cue('toy', "isn't"), pe = cue('toy', 'person'), so = cue('toy', 'So'); const pan = f < is ? f * 1.6 : is * 1.6; const reds = ['#FF3B30', '#FF5A4A', '#E8261C', '#FF4D6A'];
  const p = f > pe - 14;
  return (
    <Stage top="#FFE3BD" bottom="#B8703A" light="#fff"><S>{[0, 1, 2].map((r) => <g key={r}>{Array.from({length: 9}, (_, i) => { const x = i * 250 - (pan % 250) - 60, id = i + Math.floor(pan / 250), y = 545 + r * 300; const bump = f > so && f < is ? Math.max(0, Math.sin(f / 3 + i + r * 2)) * 14 : 0; const c = reds[(id + r) % 4]; return <g key={i} transform={`translate(${x} ${y - bump}) rotate(${((id * 7 + r * 5) % 5) * 6 - 12})`}>{(id + r) % 3 === 0 ? <Ball r={72} c={c} /> : (id + r) % 3 === 1 ? <Bone c={c} /> : <Ring c={c} />}</g>; })}<rect x={-20} y={625 + r * 300} width={1120} height={44} fill="#8A5A34" {...stroke} strokeWidth={12} />{Array.from({length: 6}, (_, i) => <g key={i} transform={`translate(${i * 250 + 60 - (pan % 250)} ${648 + r * 300})`}><rect x={-52} y={-24} width={104} height={50} rx={10} fill="#fff" stroke={INK} strokeWidth={6} /><T x={0} y={16} s={42}>$12</T></g>)}</g>)}
      <rect x={-20} y={1330} width={1120} height={660} fill="#5A3420" {...stroke} strokeWidth={12} />
      {f > is - 8 && <g><rect width={1080} height={1920} fill="#1A0C20" opacity={lin(f, is - 8, is, 0, 0.5)} />{!p ? <g transform={`translate(540 1400) scale(${1.35 * sp(f, is - 8)})`}><SitDog f={f} mood="huh" tilt={-8} /></g> : <g><g transform={`translate(270 1420) scale(${0.95})`}><SitDog f={f} mood="sad" look={1} /></g><Person f={f} x={740} y={1140} s={1.6} mood="happy" shirt={TEAL} hands={[[130, -150 + Math.sin(f / 4) * 8], [-120, -120]]} feet={[[44, 160], [-44, 160]]} bend={[1, 1]} hold={<g transform="translate(20 -60) rotate(8)"><rect x={-80} y={-50} width={160} height={100} rx={14} fill="#2F6BFF" {...stroke} strokeWidth={9} /><path d="M -76 -20 H 76" stroke={INK} strokeWidth={18} /><rect x={-60} y={14} width={50} height={18} rx={6} fill={YEL} /></g>} /><g transform="translate(548 948)"><Ball r={62} /></g></g>}</g>}</S>
      <Head y={140} size={f < so - 4 ? 124 : f < is - 5 ? 170 : p ? 112 : 126} at={f < so - 4 ? 0 : f < is - 5 ? so - 4 : p ? pe - 14 : is - 5}>{f < so - 4 ? <>the <Yel>toy aisle</Yel></> : f < is - 5 ? <span style={{color: '#FF6A5E'}}>SO RED</span> : p ? <>for who <Yel>pays</Yel></> : <>not for <Yel>him</Yel></>}</Head>{re < 0 && null}</Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const bu = cue('end', 'But'), by = cue('end', 'Buy'), an = cue('end', 'And');
  if (f < bu - 4) { const x = lin(f, 0, bu, 130, 430); return <Stage top="#A9C4EE" bottom="#BCA94C"><S><Park k="dog" id="e1" f={f} /><g transform="translate(860 1240)"><Ball r={74} c={EYE.dog.red} d="#D8CC96" /></g><g transform={`translate(${x} 1310)`}><RunDog f={f * 0.45} s={1.15} nose={24 + Math.sin(f / 2) * 4} /></g>{[0, 1, 2].map((i) => { const q = ((f * 1.2 + i * 12) % 36) / 36; return <path key={i} d={`M ${790 - q * 130} ${1130 - i * 26} q 20 -22 0 -44 q -20 -22 0 -44`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={Math.sin(q * Math.PI)} />; })}</S><Head y={150} size={132} at={0}>his <Yel>nose</Yel> works</Head></Stage>; }
  if (f < an - 4) return <Stage top="#A9C4EE" bottom="#BCA94C"><S><Park k="dog" id="e2" f={f} horizon={760} /><g transform="translate(270 1160)"><Ball r={120} c={EYE.dog.red} d="#D8CC96" /></g>{f > by - 5 && <g transform={`translate(740 ${1110 - Math.abs(Math.sin((f - by) / 5)) * 50}) scale(${sp(f, by - 5, 8)})`}><circle r={235 + Math.sin(f / 3) * 10} fill="#fff" opacity={0.35} /><Ball r={165} c="#2450D8" rot={f * 3} /></g>}<T x={270} y={1370} s={74} c="#fff" o>red</T>{f > by - 5 && <T x={740} y={1370} s={74} c="#fff" o>blue</T>}</S><Head y={150} size={f < by - 5 ? 132 : 170} at={f < by - 5 ? bu - 4 : by - 5}>{f < by - 5 ? <>make it <Yel>easy</Yel></> : <>buy <span style={{color: '#8FB8FF'}}>BLUE</span></>}</Head></Stage>;
  return (
    <Stage top="#8FD3FF" bottom="#55C25A"><S><Park k="you" id="e3" f={f} /><g transform={`translate(${lin(f, an - 4, an + 24, -200, 470)} 1290)`}><RunDog f={f} still={f > an + 24} s={1.35} mouth={<Ball r={56} c="#2450D8" />} /></g><g transform={`translate(890 1270) rotate(${Math.sin(f / 8) * 6})`}><Ball r={92} /><circle cx={-28} cy={-6} r={11} fill={INK} /><circle cx={28} cy={-6} r={11} fill={INK} /><path d="M -22 40 Q 0 20 22 40" fill="none" {...stroke} strokeWidth={9} /><path d={`M 34 ${14 + (f % 24)} q 10 14 0 20 q -10 -6 0 -20`} fill="#7FD0FF" stroke={INK} strokeWidth={4} /></g></S><Head y={150} size={150} at={an - 4}>sorry, <span style={{color: '#FF6A5E'}}>red</span></Head></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#0D2A66'}, see: {C: See, hue: '#55C25A'}, myth: {C: Myth, hue: '#1C1C1C'}, cones: {C: Cones, hue: '#150C3E'}, rainbow: {C: Rainbow, hue: '#0B1440'},
  test: {C: Test, hue: '#07403F'}, result: {C: Result, hue: '#07493A'}, toy: {C: Toy, hue: '#B8703A'}, end: {C: End, hue: '#55C25A'},
};
