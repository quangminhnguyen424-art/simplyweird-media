import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Earth} from '../../money';
import {Galaxy} from '../../space';
import {HuhFace, FamilyCar} from '../../roadtrip';
import {Glass, MolFill, Mol, wavePath} from '../../water';
import {StarGuy, GrainGuy, SandPile, Teaspoon, DumpTruck, Bucket, Score} from '../../sand';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Stars in the observable universe against sand on Earth's beaches, in rounds. Estimates and sources: research.md.
export const title = 'stars vs sand';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const num = (n: number) => Math.round(n).toLocaleString('en-US');
const Beach: React.FC<{f: number; y?: number}> = ({f, y = 1000}) => <g><path d={wavePath(y - 130, 12, 0.5, f / 9)} fill="#3FA9E8" {...st} /><path d={wavePath(y, 18, 0.3, -f / 16)} fill="#F2D08A" {...st} />{Array.from({length: 150}, (_, i) => <circle key={i} cx={random('bx' + i) * 1080} cy={y + 40 + random('by' + i) * 600} r={4 + random('br' + i) * 6} fill={['#D9A958', '#FFE9B8', '#C98F4A'][i % 3]} />)}</g>;
const Round: React.FC<{n: number}> = ({n}) => { const f = useCurrentFrame(); return <Stage top={['#3B62D9', '#7A3BE0', '#0FA3A3'][n - 1]} bottom={['#101F57', '#22104F', '#063447'][n - 1]} light="#FFE9A8" rays><Head y={330} size={190} color={YEL} at={0}>{'ROUND ' + n}</Head><S><StarGuy x={lerp(f, 0, 9, -200, 300)} y={900} s={1.5} rot={Math.sin(f / 3) * 8} mood={n === 2 ? 'sad' : 'smug'} /><GrainGuy x={lerp(f, 0, 9, 1280, 790)} y={900} s={1.5} rot={-Math.sin(f / 3) * 8} mood="smug" /></S><Stamp text="VS" x={545} y={900} at={6} size={110} /></Stage>; };

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const or = cue('hook', 'Or'), wh = cue('hook', 'Which'), wi = cue('hook', 'wins'); const k = lerp(f, or - 6, or + 8, 0, 1);
  return (
    <div style={{position: 'absolute', inset: 0}}><Stage top="#1A1050" bottom="#0A0630" light="#8E6BD8"><Stars n={140} />{k > 0 && <S><g transform={`translate(0 ${(1 - k) * 1000})`}><Beach f={f} y={1040} /></g></S>}
      <S><StarGuy x={lerp(f, or - 6, or + 8, 540, 290)} y={lerp(f, or - 6, or + 8, 960, 820)} s={lerp(f, or - 6, or + 8, 2.25, 1.6) + (f > wi ? 0.1 * Math.sin(f / 2) : 0)} rot={Math.sin(f / 6) * 8} mood={f > wh ? 'smug' : 'smile'} />{k > 0 && <GrainGuy x={790} y={820 + (1 - sp(f, or, 10)) * 900} s={1.7 + (f > wi ? 0.1 * Math.cos(f / 2) : 0)} rot={-Math.sin(f / 6) * 8} mood={f > wh ? 'smug' : 'smile'} />}</S>
      <Head y={265} size={f < or - 5 ? 170 : f < wh - 4 ? 160 : 180} color={YEL} at={f < or - 5 ? -30 : f < wh - 4 ? or - 5 : wh - 4}>{f < or - 5 ? 'every STAR' : f < wh - 4 ? 'every GRAIN' : 'WHO WINS?'}</Head>{f < wh - 4 && <Head y={445} size={110} at={f < or - 5 ? -30 : or}>{f < or - 5 ? 'in the universe' : 'on every beach'}</Head>}</Stage></div>
  );
};

const Night: React.FC = () => {
  const f = useCurrentFrame(); const on = cue('night', 'On'), fo = cue('night', 'forty-five'), te = cue('night', 'One', 1), fi = cue('night', 'fifty'), cr = cue('night', 'crushing'), sa = cue('night', 'Sand', 1);
  if (f < on - 4) return <Round n={1} />;
  if (f < te - 5) return (
    <Stage top="#141046" bottom="#0A0630" light="#5A4BC0"><Stars n={260} /><S><path d="M -20 1300 L 180 1080 L 330 1220 L 560 960 L 790 1210 L 930 1100 L 1100 1290 V 1960 H -20 Z" fill="#1D1750" {...st} />{Array.from({length: 40}, (_, i) => <path key={i} d="M 0 -20 L 5 -5 L 20 0 L 5 5 L 0 20 L -5 5 L -20 0 L -5 -5 Z" transform={`translate(${random('nx' + i) * 1080} ${460 + random('ny' + i) * 560}) scale(${(0.6 + random('ns' + i)) * (0.8 + 0.3 * Math.sin(f / 5 + i))})`} fill={i % 3 ? '#fff' : YEL} />)}</S><Huh mood="curious" x={540} y={940} h={420} at={on - 4} />
      <Head y={140} size={f < fo - 4 ? 130 : 210} color={f < fo - 4 ? '#fff' : YEL} at={f < fo - 4 ? on - 4 : fo - 4}>{f < fo - 4 ? 'darkest night' : num(lin(f, fo - 6, fo + 12, 300, 4500))}</Head>{f > fo && <Head y={345} size={100} at={fo}>stars you can see</Head>}</Stage>);
  return (
    <Stage top="#F0832B" bottom="#6B1F12" light="#FFF0C0" rays><Head y={140} size={f < fi - 5 ? 150 : f < sa - 4 ? 210 : 160} color={f < fi - 5 ? '#fff' : YEL} at={f < fi - 5 ? te - 5 : f < sa - 4 ? fi - 5 : sa - 4}>{f < fi - 5 ? '1 teaspoon' : f < sa - 4 ? '50,000' : 'CRUSHED IT'}</Head>{f > fi - 2 && f < sa - 4 && <Head y={345} size={100} at={fi}>grains (about)</Head>}
      <S>{f < sa - 4 ? <Teaspoon x={420} y={900} s={1.5 * sp(f, te - 5, 12)} k={lerp(f, te, fi, 0.3, 1)} /> : <g><StarGuy x={360} y={1040} s={1.35} rot={-16} mood="sad" /><g transform={`translate(700 ${900 - Math.abs(Math.sin(f / 4)) * 60})`}><GrainGuy x={0} y={0} s={2.3} mood="smug" /></g></g>}{f > fi && <Score y={1290} a="4,500" b="50,000" win={1} />}</S></Stage>
  );
};

const GalaxyScene: React.FC = () => {
  const f = useCurrentFrame(); const ou = cue('galaxy', 'Our'), hu = cue('galaxy', 'hundred'), as = cue('galaxy', 'As'), du = cue('galaxy', 'dump');
  if (f < ou - 4) return <Round n={2} />;
  if (f < as - 5) return (
    <Stage top="#1A1050" bottom="#050212" light="#8E6BD8"><Stars n={90} /><S><Galaxy x={540} y={900} r={lerp(f, ou - 4, hu, 160, 470)} rot={f * 0.8} /></S><Head y={140} size={150} color={f < hu - 5 ? '#fff' : YEL} at={f < hu - 5 ? ou - 4 : hu - 5}>{f < hu - 5 ? 'our galaxy' : '100 BILLION'}</Head>{f > hu && <Head y={310} size={110} at={hu}>stars, at least</Head>}</Stage>);
  return (
    <Stage top="#7FD0FF" bottom="#2E6B4A" light="#FFFFFF" floor={1230} rays><Head y={140} size={f < du - 5 ? 170 : 130} at={f < du - 5 ? as - 5 : du - 5}>{f < du - 5 ? 'as sand?' : '1 dump truck'}</Head><S><DumpTruck x={lerp(f, as - 4, du + 4, -420, 540)} y={1250} s={1.35} roll={lerp(f, as - 4, du + 4, -500, 0)} id="g" /></S>{f > du + 6 && <Pill text="100 billion grains" x={540} y={520} at={du + 6} bg={PINK} size={64} />}</Stage>
  );
};

const BeachScene: React.FC = () => {
  const f = useCurrentFrame(); const ev = cue('beach', 'Every'), on = cue('beach', 'One'), se = cue('beach', 'seven'), qu = cue('beach', 'quintillion'), th = cue('beach', "That's"), sv = cue('beach', 'seventeen');
  if (f < ev - 4) return <Round n={3} />;
  if (f < on - 4) return <Stage top="#7FD0FF" bottom="#3E8FD8" light="#FFFFFF" rays><S><Beach f={f} y={960} /><g transform="translate(790 900)"><path d="M 0 330 V -60" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M 0 330 V -60" stroke="#fff" strokeWidth={11} strokeLinecap="round" /><path d="M -230 0 Q -200 -190 0 -200 Q 200 -190 230 0 Q 115 -46 76 0 Q 0 -46 -76 0 Q -115 -46 -230 0 Z" fill={RED} {...st} /><path d="M -76 0 Q -60 -160 0 -200 Q 60 -160 76 0 Q 0 -46 -76 0 Z" fill="#fff" {...st} /></g></S><Huh mood="laughing" x={330} y={840} h={480} at={ev - 4} /><Head y={140} size={148} at={ev - 4}>every beach</Head><Head y={315} size={150} color={YEL} at={cue('beach', 'Earth') - 5}>ON EARTH</Head></Stage>;
  if (f < th - 5) return (
    <Stage top="#12A5C9" bottom="#062B57" light="#D9FBFF" floor={1290} rays><Head y={140} size={f < se - 5 ? 122 : 220} color={f < se - 5 ? '#fff' : YEL} at={f < se - 5 ? on - 4 : se - 5}>{f < se - 5 ? 'scientists guess' : '7½'}</Head>{f > qu - 5 && <Head y={360} size={134} at={qu - 5}>QUINTILLION</Head>}<S><SandPile x={540} y={1300} w={lerp(f, on, qu + 6, 400, 1060)} h={lerp(f, on, qu + 6, 160, 720)} id="bq" n={330} g={10} />{f > qu - 4 && <GrainGuy x={540} y={625 + 50 * Math.abs(Math.cos(f / 4)) - 40} s={0.9 * sp(f, qu - 4, 9)} mood="smug" />}</S></Stage>);
  const n = Math.floor(lin(f, th + 8, sv + 22, 2, 19.99)); const D = '7500000000000000000';
  return (
    <Stage top="#C2274B" bottom="#4A0B22" light="#FFD0D8" rays><Head y={140} size={130} at={th - 5}>so many zeros</Head><S>{D.slice(0, n).split('').map((d, i) => { const big = i < 7 ? 0 : Math.floor((i - 7) / 6) + 1; const c = i < 7 ? i : (i - 7) % 6; const X = i < 7 ? 105 + c * 145 : 178 + c * 145, Y = 620 + big * 230; return <text key={i} x={X} y={Y + (1 - sp(f, th + 2 + i * ((sv + 22 - th) / 20), 9)) * 40} textAnchor="middle" fontFamily="B8" fontSize={200} fill={i < 2 ? YEL : '#fff'} stroke={INK} strokeWidth={24} paintOrder="stroke" strokeLinejoin="round">{d}</text>; })}{f > sv && <Score y={1330} a="uh oh" b="7.5 quintillion" win={1} size={58} />}</S></Stage>
  );
};

const Others: React.FC = () => {
  const f = useCurrentFrame(); const un = cue('others', 'Until'), th = cue('others', 'There'), hu = cue('others', 'hundred'), s1 = cue('others', 'Some', 0), s2 = cue('others', 'Some', 1), fl = cue('others', 'fleet');
  if (f < un - 4) return <Stage top="#F0A03C" bottom="#8A3A1A" light="#FFF3C8" floor={1290} rays><Head y={140} size={140} color={YEL}>UNBEATABLE?</Head><S><path d="M 330 1300 V 1060 H 750 V 1300 Z" fill="#FFD23F" {...st} /><text x={540} y={1235} textAnchor="middle" fontFamily="B8" fontSize={150} fill={INK}>1</text><GrainGuy x={540} y={870 - Math.abs(Math.sin(f / 4)) * 50} s={1.9} mood="smug" /></S></Stage>;
  if (f < s1 - 5) { const k = lerp(f, un - 4, hu + 6, 0, 1); return (
    <Stage top="#1A1050" bottom="#050212" light="#8E6BD8"><Stars n={60} /><S>{Array.from({length: 34}, (_, i) => { const a = i * 2.399, q = 95 * Math.sqrt(i); const s = i ? sp(f, th - 10 + i * 0.9, 13) : 1; return s < 0.03 ? null : <g key={i} transform={`translate(${540 + Math.cos(a) * q * 0.95} ${960 + Math.sin(a) * q}) scale(${s})`}><Galaxy x={0} y={0} r={i ? 62 + 22 * random('gr' + i) : 430 - 350 * k} rot={f + i * 50} tilt={0.4 + 0.5 * random('gt' + i)} n={i ? 34 : 200} /></g>; })}</S><Head y={140} size={f < hu - 5 ? 124 : 150} color={f < hu - 5 ? '#fff' : YEL} at={f < hu - 5 ? un - 4 : hu - 5}>{f < hu - 5 ? 'other galaxies' : '100 BILLION'}</Head>{f > hu && <Head y={310} size={110} at={hu}>galaxies, at least</Head>}</Stage>); }
  if (f < s2 - 5) return <Stage top="#3B62D9" bottom="#101F57" light="#DDE6FF" floor={1290} rays><Head y={140} size={150} at={s1 - 5}>a bucket</Head><Head y={300} size={130} color={YEL} at={cue('others', 'bucket')}>of stars</Head><S><Bucket x={540} y={1290} s={1.9 * sp(f, s1 - 5, 11)}>{[[-80, -262], [0, -290], [80, -262], [-40, -330], [45, -335]].map(([a, b], i) => <StarGuy key={i} x={a} y={b + Math.sin(f / 5 + i) * 6} s={0.4} rot={i * 20} glow={false} />)}</Bucket></S></Stage>;
  return <Stage top="#7A3BE0" bottom="#22104F" light="#FFD1F5" rays><Head y={140} size={150} at={s2 - 5}>a whole FLEET</Head><S>{[0, 1, 2, 3, 4, 5].map((i) => { const r = Math.floor(i / 2); return <g key={i}>{i % 2 === 0 && <path d={`M -20 ${690 + r * 330} H 1100`} stroke={INK} strokeWidth={34} />}<DumpTruck x={lerp(f, s2 - 8 + r * 3, fl + 14 + r * 3, -400, 270) + (i % 2) * 530} y={690 + r * 330} s={0.72} roll={f * 14} c={[PINK, TEAL, ORG, SKY, RED, '#8E6BD8'][i]} stars id={'f' + i} /></g>; })}</S></Stage>;
};

const Win: React.FC = () => {
  const f = useCurrentFrame(); const wi = cue('win', 'win'), by = cue('win', 'By'), no = cue('win', 'Nobody'), m1 = cue('win', 'Maybe', 0), m2 = cue('win', 'Maybe', 1), tu = cue('win', 'Turns'), an = cue('win', 'And'), on = cue('win', 'only');
  if (f < by - 4) return <Stage top="#5A2A9C" bottom="#1C0940" light="#FFE9A8" rays><Head y={150} size={180} color={YEL} at={wi - 8}>STARS WIN!</Head><S>{Array.from({length: 40}, (_, i) => <rect key={i} x={random('cx' + i) * 1080} y={((random('cy' + i) * 1500 + f * (9 + (i % 4) * 3)) % 1500)} width={22} height={34} rx={5} fill={[PINK, YEL, TEAL, SKY][i % 4]} transform={`rotate(${f * 6 + i * 40} ${random('cx' + i) * 1080} ${((random('cy' + i) * 1500 + f * (9 + (i % 4) * 3)) % 1500)})`} />)}<StarGuy x={540} y={900 - Math.abs(Math.sin(f / 4)) * 80} s={2.6} mood="smile" /></S></Stage>;
  if (f < tu - 4) { const p = f < m1 - 4 ? 0 : f < m2 - 4 ? 1 : 2; const a = [Math.sin(f / 5) * 4, 7, 17][p]; return (
    <Stage top="#0E6FA8" bottom="#04213F" light="#CFF4FF" floor={1330} rays><Head y={140} size={[f < no - 4 ? 150 : 130, 220, 200][p]} color={p ? YEL : '#fff'} at={p === 0 ? (f < no - 4 ? by - 4 : no - 4) : p === 1 ? m1 - 4 : m2 - 4}>{p === 0 ? (f < no - 4 ? 'by how much?' : 'nobody agrees') : p === 1 ? '2 to 1?' : '1,000 to 1?'}</Head>
      <S><path d="M 540 860 L 420 1320 H 660 Z" fill="#D9A441" {...st} strokeWidth={14} /><g transform={`rotate(${-a} 540 860)`}><rect x={90} y={836} width={900} height={48} rx={22} fill={YEL} {...st} strokeWidth={13} />{(p === 0 ? [1] : p === 1 ? [0, 1] : Array.from({length: 11}, (_, i) => i)).map((i) => p === 2 ? <StarGuy key={i} x={130 + (i % 4) * 85 + Math.floor(i / 4) * 40} y={795 - Math.floor(i / 4) * 80} s={0.42} glow={false} rot={i * 17} /> : <StarGuy key={i} x={p ? 180 + i * 190 : 220} y={745} s={0.75} glow={false} />)}<GrainGuy x={880} y={748} s={0.82} mood={p === 2 ? 'wow' : p ? 'sad' : 'smug'} /></g></S></Stage>); }
  if (f < an - 4) { const c = Math.floor(lin(f, tu, an - 6, 1, 14)); return (
    <Stage top="#7FD0FF" bottom="#3E8FD8" light="#FFFFFF" rays><S><Beach f={f} y={1080} /></S><Huh mood="curious" x={400} y={760} h={560} at={tu - 4} /><S>{[0, 1, 2, 3, 4].map((i) => <GrainGuy key={i} x={700 + (i % 3) * 120} y={1230 - Math.floor(i / 3) * 95} s={0.42} rot={i * 30} />)}</S><Pill text={c < 11 ? `${c}...` : 'wait. start over.'} x={700} y={640} at={tu} bg={PINK} size={76} /><Head y={140} size={120} at={tu - 4}>counting sand</Head><Head y={285} size={150} color={YEL} at={cue('win', 'really') - 5}>IS HARD</Head></Stage>); }
  return (
    <Stage top="#0A0630" bottom="#050212" light="#8E6BD8"><Stars n={40} /><S><circle cx={540} cy={900} r={400 * sp(f, an - 4, 14)} fill="#2B1F78" stroke={YEL} strokeWidth={14} strokeDasharray="40 26" />{Array.from({length: 26}, (_, i) => { const a = i * 2.399, q = 70 * Math.sqrt(i + 1); return <Galaxy key={i} x={540 + Math.cos(a) * q} y={900 + Math.sin(a) * q} r={44} rot={f + i * 40} n={22} />; })}<Earth x={540} y={900} r={56} turn={f * 3} id="ow" />{f > on && [[100, 640], [985, 620], [90, 1330], [990, 1320]].map(([x, y], i) => <text key={i} x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={170 * sp(f, on + i * 3, 9)} fill={PINK} stroke={INK} strokeWidth={18} paintOrder="stroke">?</text>)}</S><Head y={140} size={140} at={an - 4}>just the part</Head><Head y={285} size={150} color={YEL} at={cue('win', 'part') - 4}>WE CAN SEE</Head></Stage>
  );
};

const Water: React.FC = () => {
  const f = useCurrentFrame(); const be = cue('water', 'beats'), on = cue('water', 'One'), gu = cue('water', 'gulp'), mo = cue('water', 'molecules');
  if (f < on - 5) return (
    <Stage top="#12A36B" bottom="#06382F" light="#E2FFD9" floor={1180} rays><Head y={140} size={f < be - 4 ? 140 : 160} color={f < be - 4 ? '#fff' : YEL} at={f < be - 4 ? 0 : be - 4}>{f < be - 4 ? 'in your kitchen' : 'BEATS BOTH'}</Head><S><rect x={-20} y={1180} width={1120} height={90} fill="#D9A05B" {...st} /><rect x={-20} y={1270} width={1120} height={700} fill="#B9763F" {...st} />{[60, 560].map((q) => <rect key={q} x={q} y={1330} width={460} height={420} rx={24} fill="#D9A05B" {...st} />)}<Glass x={540} y={1180} s={1.35 * sp(f, 2, 11)} level={0.8} f={f} id="wk" />{f > be - 4 && <><StarGuy x={170} y={1020} s={0.95} mood="wow" glow={false} /><GrainGuy x={910} y={1050} s={0.95} mood="wow" /></>}</S></Stage>);
  const l = lerp(f, gu, gu + 26, 0.85, 0.62);
  return (
    <Stage top="#0E6FA8" bottom="#04213F" light="#CFF4FF" rays><Head y={140} size={f < mo - 5 ? 180 : 140} color={f < mo - 5 ? '#fff' : YEL} at={f < mo - 5 ? on - 5 : mo - 5}>{f < mo - 5 ? 'ONE GULP' : 'MOLECULES'}</Head>{f > mo - 3 && <Head y={290} size={92} at={mo - 2}>more than the stars</Head>}
      {f < mo - 5 ? <><S><Glass x={750} y={1190} s={1.5} level={l} rot={-24} f={f} id="wg" /></S><Huh mood="laughing" x={300} y={740} h={620} at={on - 5} /></> : <S><g transform={`translate(540 900) scale(${sp(f, mo - 5, 11)})`}><path d="M 0 -430 Q 330 -30 320 150 Q 290 420 0 430 Q -290 420 -320 150 Q -330 -30 0 -430 Z" fill="#6CC8F5" {...st} strokeWidth={16} /></g>{Array.from({length: 24}, (_, i) => { const a = i * 2.399, q = 52 * Math.sqrt(i); return <Mol key={i} x={540 + Math.cos(a) * q} y={1050 + Math.sin(a) * q + Math.sin(f / 6 + i) * 6} s={0.62 * sp(f, mo - 2 + i * 0.8, 10)} rot={Math.sin(f / 9 + i) * 24} />; })}</S>}
      {f > mo + 12 && <Pill text="1 gulp = about 1,000,000,000,000,000,000,000,000" x={540} y={1395} at={mo + 12} bg={PINK} size={34} />}</Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const pi = cue('end', 'pick'), on = cue('end', 'one'), so = cue('end', 'Somewhere'), sr = cue('end', 'star'), an = cue('end', 'And'), ne = cue('end', 'never');
  if (f < so - 5) return (
    <Stage top="#7FD0FF" bottom="#3E8FD8" light="#FFFFFF" rays><S><Beach f={f} y={1060} /></S><Huh mood="laughing" x={300} y={800} h={540} at={-10} /><S>{f > pi - 4 && <GrainGuy x={740} y={lerp(f, pi - 4, on + 4, 1300, 800)} s={1.5} rot={Math.sin(f / 5) * 8} />}</S><Head y={150} size={f < pi - 4 ? 140 : 160} color={f < pi - 4 ? '#fff' : YEL} at={f < pi - 4 ? 0 : pi - 4}>{f < pi - 4 ? 'at the beach...' : '1 GRAIN'}</Head></Stage>);
  if (f < an - 5) return (
    <Stage top="#1A1050" bottom="#0A0630" light="#8E6BD8"><Stars n={140} /><Head y={140} size={140} at={so - 5}>out there...</Head>{f > sr - 5 && <Head y={285} size={160} color={YEL} at={sr - 5}>ITS OWN STAR</Head>}<S><GrainGuy x={320} y={1140} s={1.5} rot={-8} mood="wow" />{f > sr - 8 && <StarGuy x={750} y={720} s={1.6 * sp(f, sr - 8, 9)} rot={Math.sin(f / 5) * 8} />}{f > sr && <path d="M 430 1010 Q 520 860 610 800" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" strokeDasharray="4 34" />}</S></Stage>);
  return (
    <Stage top="#F0832B" bottom="#6B1F12" light="#FFF0C0" floor={1220} rays><Head y={150} size={f < ne - 5 ? 150 : 130} color={f < ne - 5 ? '#fff' : YEL} at={f < ne - 5 ? an - 5 : ne - 5}>{f < ne - 5 ? 'and now...' : 'NEVER LEAVING'}</Head><S><FamilyCar x={540} y={1230} s={1.25} roll={f * 10} mood="curious" id="ec" /><GrainGuy x={540} y={560 + Math.sin(f / 4) * 14} s={1.05 * sp(f, ne - 6, 9)} mood="smug" />{Array.from({length: 26}, (_, i) => <circle key={i} cx={1040 - ((f * 11 + i * 83) % 1080)} cy={1250 + random('cs' + i) * 80} r={6 + random('ct' + i) * 6} fill="#F2D08A" stroke={INK} strokeWidth={3} />)}</S></Stage>
  );
};

export const scenes: SceneMap = {hook: {hue: PINK, C: Hook}, night: {hue: SKY, C: Night}, galaxy: {hue: PINK, C: GalaxyScene}, beach: {hue: TEAL, C: BeachScene}, others: {hue: ORG, C: Others}, win: {hue: PINK, C: Win}, water: {hue: TEAL, C: Water}, end: {hue: ORG, C: End}};
