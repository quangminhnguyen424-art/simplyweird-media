import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED, Pill, Huh, SceneMap, layout} from '../../kit';
import {Stage, Stars, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Earth, Sun} from '../../money';
import {Couch, Bed, Streaks, Galaxy, Plane, USMap, usXY, Dino} from '../../space';
import {FamilyCar, Road, Bubble, HuhFace} from '../../roadtrip';
import {Person} from '../../people';
import {makeCue} from '../../sync';
import timing from './timing.json';

// How fast you move while sitting still. Speeds and frames of reference: research.md.
export const title = 'how fast are you moving right now?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const num = (n: number) => Math.round(n).toLocaleString('en-US');
const {starts} = layout(timing); const MPS = 230;
const miles = (id: string, f: number) => { const i = timing.findIndex((s) => s.id === id); return (f + (i ? starts[i] : 0)) / 30 * MPS; };

/** Live trip meter: 230 miles for every second since the video started. */
const Trip: React.FC<{id: string}> = ({id}) => { const f = useCurrentFrame(); return (
  <div style={{position: 'absolute', left: 540, top: 1398, transform: 'translate(-50%,-50%)', display: 'flex', alignItems: 'center', gap: 20, background: '#0D1026', border: `7px solid ${INK}`, outline: '4px solid #ffffff55', borderRadius: 26, padding: '6px 26px', fontFamily: 'B8', whiteSpace: 'nowrap', color: '#fff', fontSize: 44}}>since you hit play<span style={{color: '#7CFF9E', fontSize: 68, lineHeight: 1.05, minWidth: 212, textAlign: 'right', fontVariantNumeric: 'tabular-nums'}}>{num(miles(id, f))}</span>mi</div>
); };

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const si = cue('hook', 'Sitting'), tw = cue('hook', 'two'); const sh = Math.sin(f * 1.7) * 5;
  return (
    <Stage top="#2B6FE0" bottom="#1A1446" light="#DDF0FF">
      <S><Streaks f={f} v={120} n={34} /><Couch x={540 + sh} y={1235 + Math.cos(f * 2.1) * 4} s={1.35} rot={-5} mood={f > si - 4 ? 'laughing' : 'shocked'} />{[0, 1, 2].map((i) => <path key={i} d={`M ${-30 - i * 20} ${900 + i * 120} h ${120 + 40 * Math.sin(f + i)}`} stroke={YEL} strokeWidth={20} strokeLinecap="round" />)}</S>
      <Head y={135} size={118} at={-30}>YOU JUST MOVED</Head><Head y={255} size={196} color={YEL} at={f < tw - 3 ? -30 : tw - 3}>230 MILES</Head>
      {f > si - 3 && <Stamp text="sitting still" x={540} y={600} at={si - 2} size={120} />}<Trip id="hook" />
    </Stage>
  );
};

const Second: React.FC = () => {
  const f = useCurrentFrame(); const he = cue('second', "Here's"), tw = cue('second', 'Two'), mo = cue('second', 'more'); const h = f < he ? lin(f, 2, 32, 0, 360) : lin(f, he + 4, he + 34, 0, 360); const n = f < he + 4 ? 230 : Math.round(lin(f, he + 4, he + 34, 230, 460));
  return (
    <Stage top="#0FA3A3" bottom="#063447" light="#D9FFF6" rays>
      <Head y={135} size={150} at={f < he - 3 ? 0 : he - 3}>{f < he - 3 ? '1 SECOND' : '1 MORE'}</Head><Head y={295} size={150} color={YEL} at={f < tw - 3 ? 6 : tw - 3}>{n} MILES</Head>
      <S><g transform="translate(540 890)"><rect x={-46} y={-425} width={92} height={80} rx={14} fill="#8892B5" {...st} strokeWidth={12} /><circle r={350} fill="#D5DBE8" {...st} strokeWidth={15} /><circle r={292} fill="#fff" {...st} /><path d={h >= 359.9 ? 'M 0 0' : `M 0 0 V -280 A 280 280 0 ${h > 180 ? 1 : 0} 1 ${280 * Math.sin(h * 0.01745)} ${-280 * Math.cos(h * 0.01745)} Z`} fill={PINK} opacity={0.35} />{h >= 359.9 && <circle r={280} fill={PINK} opacity={0.35} />}
        {Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -278 V -238" transform={`rotate(${i * 30})`} {...st} strokeWidth={13} />)}<g transform="translate(0 90)"><HuhFace x={0} y={0} r={86} mood={f > mo - 3 ? 'shocked' : 'curious'} /></g><path d="M 0 24 V -240" transform={`rotate(${h})`} stroke={RED} strokeWidth={20} strokeLinecap="round" /><circle r={22} fill={INK} /></g></S>
      <Trip id="second" />
    </Stage>
  );
};

const Spin: React.FC = () => {
  const f = useCurrentFrame(); const ea = cue('spin', 'Earth'), th = cue('spin', 'thousand'), fa = cue('spin', "That's");
  if (f < fa - 5) { const a = f > ea ? 0 : 0; return (
    <Stage top="#241A78" bottom="#080525" light="#7FC4FF"><Stars n={70} />
      <Head y={135} size={130}>{f < cue('spin', 'At') - 3 ? 'start small' : 'Earth spins'}</Head>{f > th - 4 && <Head y={270} size={170} color={YEL} at={th - 4}>1,000 MPH</Head>}
      <S><Earth x={540} y={960} r={370} turn={f * 11} id="sp"><path d="M -380 0 Q 0 90 380 0" fill="none" stroke={RED} strokeWidth={16} strokeDasharray="40 26" strokeDashoffset={-f * 11} /></Earth><Couch x={540 + a} y={1010} s={0.62} mood="laughing" rot={Math.sin(f / 2) * 2} />{[0, 1].map((i) => <path key={i} d={`M ${140 - i * 30} ${830 + i * 220} q -40 60 0 130`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" opacity={0.6} />)}</S>
      <Pill text="the equator" x={820} y={1230} at={cue('spin', 'equator') - 3} bg={RED} size={54} /><Trip id="spin" />
    </Stage>); }
  const p = lerp(f, fa - 5, fa + 38, 0, 1);
  return (
    <Stage top="#6CC8F5" bottom="#2A6FC0" light="#FFFFFF">
      <S>{Array.from({length: 7}, (_, i) => { const x = ((i * 260 - f * (16 + i * 2)) % 1700 + 1700) % 1700 - 300; return <path key={i} d={`M ${x} ${480 + i * 130} q 30 -70 100 -50 q 50 -60 110 -6 q 70 0 60 56 Z`} fill="#fff" opacity={0.8} />; })}
        <Plane x={430 + Math.sin(f / 7) * 14 - p * 90} y={1080} s={1.15} /><Couch x={-330 + p * 1060} y={840} s={0.95} rot={-6} mood="laughing" />{[0, 1, 2].map((i) => <path key={i} d={`M ${-720 + p * 1060} ${620 + i * 80} h 160`} stroke={YEL} strokeWidth={18} strokeLinecap="round" />)}</S>
      <Head y={140} size={130} at={fa - 5}>faster than</Head><Head y={275} size={140} color={YEL} at={fa + 4}>AN AIRLINER</Head><Trip id="spin" />
    </Stage>
  );
};

const Orbit: React.FC = () => {
  const f = useCurrentFrame(); const si = cue('orbit', 'sixty-seven'), ne = cue('orbit', 'New'), la = cue('orbit', 'Los'), mi = cue('orbit', 'minutes');
  if (f < ne - 12) { const a = f / 11, X = Math.cos(a) * 390, Y = Math.sin(a) * 200; const E = <g><Earth x={540 + X} y={900 + Y} r={74 + Math.sin(a) * 20} turn={f * 4} id="or" /></g>; return (
    <Stage top="#241A78" bottom="#080525" light="#FFB45A"><Stars n={80} />
      <Head y={135} size={130}>around the Sun</Head>{f > si - 4 && <Head y={270} size={168} color={YEL} at={si - 4}>67,000 MPH</Head>}
      <S><ellipse cx={540} cy={900} rx={390} ry={200} fill="none" stroke="#fff" strokeWidth={7} strokeDasharray="22 20" opacity={0.6} />{Y < 0 && E}<Sun x={540} y={880} r={150} f={f} face />{Array.from({length: 9}, (_, i) => { const b = a - 0.1 - i * 0.07; return <circle key={i} cx={540 + Math.cos(b) * 390} cy={900 + Math.sin(b) * 200} r={24 - i * 2.2} fill={SKY} opacity={0.5 - i * 0.05} />; })}{Y >= 0 && E}</S><Trip id="orbit" />
    </Stage>); }
  const A = usXY(-74, 40.7, 540, 850, 19.5), B = usXY(-118.2, 34, 540, 850, 19.5); const p = lin(f, ne + 4, mi + 6, 0, 1); const px = A[0] + (B[0] - A[0]) * p, py = A[1] + (B[1] - A[1]) * p - Math.sin(p * Math.PI) * 210; const sec = Math.round(p * 130);
  return (
    <Stage top="#2E9E5B" bottom="#0C3B2A" light="#FFF4D0" rays>
      <Head y={135} size={128} at={ne - 12}>coast to coast</Head><Head y={270} size={180} color={YEL} at={ne - 4}>{Math.floor(sec / 60)}:{String(sec % 60).padStart(2, '0')}</Head>
      <S><USMap cx={540} cy={850} k={19.5} /><path d={`M ${A[0]} ${A[1]} Q ${(A[0] + B[0]) / 2} ${(A[1] + B[1]) / 2 - 420} ${B[0]} ${B[1]}`} fill="none" stroke={RED} strokeWidth={13} strokeDasharray="30 22" />{[A, B].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}><path d="M 0 0 Q -40 -46 -40 -76 A 40 40 0 0 1 40 -76 Q 40 -46 0 0 Z" fill={i ? ORG : PINK} {...st} /><circle cy={-76} r={14} fill="#fff" {...st} strokeWidth={6} /></g>)}
        <g transform={`translate(${px} ${py + 40}) scale(-1 1)`}><Couch x={0} y={0} s={0.42} mood="shocked" rot={-8} /></g></S>
      <Pill text="New York" x={880} y={900} at={ne - 2} bg={PINK} size={50} /><Pill text="Los Angeles" x={250} y={1010} at={la - 2} bg={ORG} size={50} /><Trip id="orbit" />
    </Stage>
  );
};

const GalaxyScene: React.FC = () => {
  const f = useCurrentFrame(); const ha = cue('galaxy', 'half'), we = cue('galaxy', "We're"), lu = cue('galaxy', 'luggage');
  if (f < we - 6) { const a = -0.6 + f / 34; return (
    <Stage top="#2A145E" bottom="#07031C" light="#C38BFF"><Stars n={90} />
      <S><Galaxy x={540} y={900} r={480} rot={f * 0.8} tilt={0.72}><g transform={`translate(${Math.cos(a) * 300} ${Math.sin(a) * 300}) scale(1 ${1 / 0.72})`}><Sun x={0} y={0} r={42} f={f} /><Earth x={78} y={18} r={17} id="ga" /></g></Galaxy></S>
      <Head y={135} size={120}>around the galaxy</Head>{f > ha - 4 && <Head y={260} size={136} color={YEL} at={ha - 4}>500,000 MPH</Head>}<Trip id="galaxy" />
    </Stage>); }
  return (
    <Stage top="#3B1A86" bottom="#0C0528" light="#C38BFF"><Stars n={60} drift={0.6} />
      <S><Streaks f={f} v={70} n={18} /><path d={`M 420 ${960 + Math.sin(f / 4) * 10} L 690 800`} stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={`M 420 ${960 + Math.sin(f / 4) * 10} L 690 800`} stroke="#D5DBE8" strokeWidth={15} strokeLinecap="round" />
        <Sun x={800} y={760} r={150} f={f} face /><g transform={`translate(330 ${1010 + Math.sin(f / 4) * 14}) rotate(${Math.sin(f / 4) * 5})`}><rect x={-70} y={-262} width={140} height={90} rx={26} fill="none" stroke={INK} strokeWidth={34} /><rect x={-70} y={-262} width={140} height={90} rx={26} fill="none" stroke="#8A5530" strokeWidth={15} /><Earth x={0} y={0} r={210} turn={f * 3} id="lg"><path d="M -110 -220 V 220 M 110 -220 V 220" stroke={INK} strokeWidth={46} /><path d="M -110 -220 V 220 M 110 -220 V 220" stroke="#A9683A" strokeWidth={28} /></Earth>{[-110, 110].map((q) => <circle key={q} cx={q} cy={214} r={34} fill={INK} stroke="#8892B5" strokeWidth={8} />)}
          <g transform={`translate(140 -170) rotate(${20 + Math.sin(f / 3) * 12})`}><path d="M 0 0 L 46 -30 H 210 V 50 H 46 Z" fill="#FFF6DE" {...st} /><text x={128} y={30} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>8 BN</text></g></g></S>
      <Head y={145} size={200} color={YEL} at={lu - 5}>LUGGAGE</Head><Trip id="galaxy" />
    </Stage>
  );
};

const Lap: React.FC = () => {
  const f = useCurrentFrame(); const tw = cue('lap', 'two'), la = cue('lap', 'Last'), di = cue('lap', 'dinosaurs');
  if (f < la - 4) { const p = lin(f, 0, la - 8, 0, 1), a = -1.57 + p * 6.28; const pts = Array.from({length: 60}, (_, i) => -1.57 + (i / 59) * p * 6.28).map((q) => `${Math.cos(q) * 330} ${Math.sin(q) * 330}`); return (
    <Stage top="#2A145E" bottom="#07031C" light="#C38BFF"><Stars n={80} />
      <S><Galaxy x={540} y={900} r={480} rot={f * 1.4} tilt={0.72}><path d={'M ' + pts.join(' L ')} fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d={'M ' + pts.join(' L ')} fill="none" stroke={YEL} strokeWidth={18} strokeLinecap="round" /><g transform={`translate(${Math.cos(a) * 330} ${Math.sin(a) * 330}) scale(1 ${1 / 0.72})`}><Sun x={0} y={0} r={44} f={f} /></g></Galaxy></S>
      <Head y={135} size={150}>1 LAP</Head><Head y={295} size={118} color={YEL} at={tw - 4}>{num(lin(f, tw - 4, la - 16, 0, 230))} million years</Head><Trip id="lap" />
    </Stage>); }
  return (
    <Stage top="#8FCB6A" bottom="#EAD28A" light="#FFFFFF">
      <S><path d="M -20 900 Q 300 850 640 900 T 1100 880 V 1960 H -20 Z" fill="#6FAF4E" {...st} /><path d="M -20 1180 Q 400 1140 1100 1190 V 1960 H -20 Z" fill="#C99A55" {...st} />{[100, 990].map((x, i) => <g key={x} transform={`translate(${x} ${960 + i * 30})`}>{[-60, -25, 0, 25, 60].map((r) => <path key={r} d="M 0 0 Q 16 -100 0 -210 Q -16 -100 0 0 Z" transform={`rotate(${r + Math.sin(f / 12 + i) * 3})`} fill="#2E8B4A" {...st} strokeWidth={6} />)}</g>)}
        {f > di - 14 && <><Dino x={lerp(f, di - 14, di + 6, 1500, 600)} y={1320} s={1.5} f={f} hat /><Dino x={lerp(f, di - 4, di + 20, 1500, 960)} y={1210} s={0.55} f={f + 5} /></>}</S>
      <Head y={140} size={120} at={la - 4}>last time here?</Head><Head y={270} size={160} color={YEL} at={di - 4}>DINO DAY 1</Head><Trip id="lap" />
    </Stage>
  );
};

const Light: React.FC = () => {
  const f = useCurrentFrame(); const ol = cue('light', 'oldest'), ov = cue('light', 'Over'), ei = cue('light', 'eight'); const c = ['#1F3FBF', '#2F8FE0', '#35C9B0', '#FFD23F', '#FF8A3D', '#E8402F'];
  const map = React.useMemo(() => Array.from({length: 520}, (_, i) => { const a = random('ma' + i) * 6.28, q = Math.sqrt(random('mq' + i)); const v = (Math.sin(Math.cos(a) * q * 9 + 1) + Math.cos(Math.sin(a) * q * 11) + random('mv' + i) * 2.4 - 0.2) / 4.4; return <circle key={i} cx={Math.cos(a) * q * 460} cy={Math.sin(a) * q * 260} r={16 + random('mr' + i) * 24} fill={c[Math.max(0, Math.min(5, Math.floor(v * 4 + 2)))]} />; }), []);
  const p = lerp(f, ov - 6, ov + 18, 0, 1);
  return (
    <Stage top="#1A1446" bottom="#05040F" light="#FFB45A"><Stars n={60} />
      <S><defs><clipPath id="cm"><ellipse rx={460} ry={260} /></clipPath></defs><g transform={`translate(540 ${880 - p * 170}) scale(${sp(f, 0, 12) * (1 - p * 0.18)})`}><ellipse rx={460} ry={260} fill="#2F8FE0" /><g clipPath="url(#cm)">{map}</g><ellipse rx={460} ry={260} fill="none" {...st} strokeWidth={14} /></g>
        {f > ov - 6 && <><Streaks f={f} v={150} n={22} y0={960} y1={1330} /><Couch x={-300 + p * 840 + Math.sin(f * 1.6) * 5} y={1300} s={1.05} rot={-7} mood="shocked" /></>}</S>
      {f < ov - 6 ? <><Head y={135} size={140}>oldest light</Head><Head y={280} size={104} color={YEL} at={ol}>in the universe</Head></> : <><Head y={140} size={200} color={YEL} at={ei - 5}>828,000</Head><Head y={335} size={100} at={ei}>miles an hour</Head></>}<Trip id="light" />
    </Stage>
  );
};

const Sleep: React.FC = () => {
  const f = useCurrentFrame(); const yo = cue('sleep', 'You'), si = cue('sleep', 'six'), pa = cue('sleep', 'In'); const go = lerp(f, yo - 4, yo + 14, 0, 1);
  return (
    <Stage top="#1B2266" bottom="#070A2A" light="#8FA8FF"><Stars n={70} drift={0.15} />
      <S>{f < yo + 10 && <circle cx={900 - go * 1200} cy={560} r={74} fill="#FFF3C0" {...st} />}<Streaks f={f} v={130} n={34} k={go} /><Bed x={540 + Math.sin(f * 1.5) * 4 * go} y={1240 - go * 60} s={1.02} rot={-7 * go} f={f} />{[0, 1, 2].map((i) => { const t = ((f / 40 + i / 3) % 1); return <text key={i} x={400 + t * (180 - go * 520)} y={880 - t * 280} fontFamily="B8" fontSize={60 + t * 80} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke" opacity={1 - t * 0.7}>Z</text>; })}</S>
      {f < yo - 4 ? <Head y={150} size={150}>8 hours' sleep</Head> : <><Head y={140} size={200} color={YEL} at={yo - 4}>{num(lin(f, yo - 2, si + 8, 0, 662) * 10000)}</Head><Head y={330} size={120} at={yo}>miles</Head></>}
      {f > pa && <Stamp text="in pajamas" x={600} y={660} at={pa + 3} size={120} />}<Trip id="sleep" />
    </Stage>
  );
};

const Feel: React.FC = () => {
  const f = useCurrentFrame(); const be = cue('feel', 'Because'), sp1 = cue('feel', 'speed'), yo = cue('feel', 'You'), ch = cue('feel', 'changes'), an = cue('feel', 'and'), ge = cue('feel', 'gentle');
  if (f < yo - 4) return (
    <Stage top="#0FA3A3" bottom="#063447" light="#D9FFF6"><S><Streaks f={f} v={120} n={22} k={0.7} /><Couch x={540} y={1270} s={1.4} mood={f < be ? 'thinking' : 'laughing'} mug f={f} /></S>
      <Head y={140} size={f < be - 3 ? 140 : 120} at={f < be - 3 ? 0 : be - 3}>{f < be - 3 ? 'feel it?' : 'steady speed'}</Head>{f >= sp1 - 5 && <Head y={270} size={170} color={YEL} at={sp1 - 5}>= NOTHING</Head>}<Trip id="feel" /></Stage>);
  if (f < an - 3) { const b = lerp(f, ch - 6, ch + 3, 0, 1); const jolt = f > ch ? Math.sin((f - ch) * 1.6) * 10 * Math.max(0, 1 - (f - ch) / 16) : 0; const mv = f < ch ? f * 40 : ch * 40 + (f - ch) * 6; return (
    <Stage top="#FF9A4D" bottom="#8A2F1A" light="#FFF3C8" rays><S><path d="M -20 1080 L 200 800 L 420 1040 L 640 760 L 1100 1100 Z" fill="#C7582B" {...st} /><Road y={1090} h={230} move={mv} /><FamilyCar x={500 + jolt} y={1220} s={1.45} roll={mv} rot={b * 6 * Math.max(0.3, 1 - Math.max(0, f - ch) / 40)} mood="shocked" id="fe" />{f > ch - 3 && Array.from({length: 7}, (_, i) => <circle key={i} cx={190 - (f - ch) * (3 + i)} cy={1210 - i * 16 - (f - ch) * i * 0.5} r={24 + i * 5} fill="#fff" stroke={INK} strokeWidth={7} opacity={0.85} />)}</S>
      <Head y={140} size={140} at={yo - 4}>you feel</Head><Head y={285} size={210} color={YEL} at={ch - 4}>CHANGES</Head><Trip id="feel" /></Stage>); }
  return (
    <Stage top="#FF9CB8" bottom="#8A2F6B" light="#FFFFFF" rays><S><g transform={`translate(${540 + Math.sin(f / 11) * 120} ${lin(f, an, 215, 420, 800)}) rotate(${Math.sin(f / 11) * 30})`}><path d="M -150 30 Q -60 -90 150 -60 Q 90 60 -90 60 Z" fill="#fff" {...st} strokeWidth={11} /><path d="M -200 60 Q -40 0 130 -50 M -50 20 l -10 -56 M 20 -6 l 0 -52 M -20 14 l 30 40" fill="none" {...st} strokeWidth={7} /></g><Couch x={540} y={1290} s={1.25} mood="laughing" c="#2EC4B6" mug f={f} /></S>
      <Head y={140} size={120} at={an - 3}>and these are</Head><Head y={265} size={190} color={YEL} at={ge - 6}>GENTLE</Head><Trip id="feel" /></Stage>);
};

const Spot: React.FC = () => {
  const f = useCurrentFrame(); const yo = cue('spot', "You're"), th = cue('spot', 'thirteen'); const p = lerp(f, yo - 6, th + 16, 0, 1); const X = 250 + p * 560, Y = 1180 - p * 420;
  return (
    <Stage top="#241A78" bottom="#080525" light="#7FC4FF"><Stars n={90} drift={0.3} />
      <S><path d={`M 230 1200 L ${X} ${Y}`} stroke={INK} strokeWidth={32} strokeLinecap="round" /><path d={`M 230 1200 L ${X} ${Y}`} stroke={YEL} strokeWidth={14} strokeLinecap="round" strokeDasharray="34 28" />
        <g opacity={0.35 + 0.65 * (1 - p)}><Couch x={270} y={1270} s={0.62 + 0.4 * (1 - p)} mood="curious" /></g><g transform="translate(70 1290)"><path d="M 0 0 V -260" stroke={INK} strokeWidth={22} strokeLinecap="round" /><path d="M 0 -256 L 130 -212 L 0 -166 Z" fill={PINK} {...st} strokeWidth={11} /></g>
        {p > 0.03 && <Couch x={X} y={Y + 80} s={0.85} rot={-14} mood="shocked" />}</S>
      {f < yo - 6 ? <><Head y={140} size={150}>remember</Head><Head y={295} size={130} color={YEL} at={cue('spot', 'where')}>this spot?</Head></> : <><Head y={140} size={230} color={YEL} at={th - 5}>~13,000</Head><Head y={360} size={110} at={th}>miles away</Head></>}
      <Pill text="you started here" x={330} y={880} at={cue('spot', 'started')} bg={PINK} size={50} /><Trip id="spot" />
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const la = cue('end', 'lazy'), sh = cue('end', 'show'), mi = cue('end', 'mileage'); const m = num(miles('end', f)).padStart(6, ' ');
  if (f < sh - 4) return (
    <Stage top="#FF8A3D" bottom="#7A2412" light="#FFF3C8" floor={1290} rays><S><Couch x={400} y={1310} s={1.2} mood="laughing" mug f={f} /><Person x={900} y={1320} s={1.7} i={7} arms={f > 30 ? 0.35 + 0.15 * Math.sin(f / 2) : 0} flip /><Bubble x={420} y={500} w={560} h={220} tx={880} ty={930} k={sp(f, 26, 10)} lines={['so LAZY!']} size={110} /></S>
      <Head y={150} size={150} color={YEL} at={la - 5}>lazy?</Head><Trip id="end" /></Stage>);
  return (
    <Stage top="#12A36B" bottom="#06382F" light="#E2FFD9" rays><Head y={150} size={126} at={sh - 4}>YOUR MILEAGE</Head>
      <S><g transform={`translate(540 600) scale(${sp(f, sh - 4, 18)})`}><rect x={-450} y={-170} width={900} height={330} rx={44} fill="#0D1026" {...st} strokeWidth={15} />{m.split('').map((q, i) => <g key={i} transform={`translate(${-360 + i * 144} 0)`}><rect x={-62} y={-130} width={124} height={240} rx={18} fill={q === ',' ? 'none' : '#23284F'} /><text y={62} textAnchor="middle" fontFamily="B8" fontSize={200} fill={i > 3 ? '#7CFF9E' : '#fff'}>{q}</text></g>)}</g><Couch x={540} y={1330} s={1.35} mood="laughing" /></S>
      <Pill text="miles since you hit play" x={540} y={830} at={mi - 6} bg={PINK} size={60} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: SKY, C: Hook}, second: {hue: TEAL, C: Second}, spin: {hue: SKY, C: Spin}, orbit: {hue: ORG, C: Orbit}, galaxy: {hue: PINK, C: GalaxyScene}, lap: {hue: TEAL, C: Lap}, light: {hue: ORG, C: Light},
  sleep: {hue: SKY, C: Sleep}, feel: {hue: TEAL, C: Feel}, spot: {hue: SKY, C: Spot}, end: {hue: ORG, C: End},
};
