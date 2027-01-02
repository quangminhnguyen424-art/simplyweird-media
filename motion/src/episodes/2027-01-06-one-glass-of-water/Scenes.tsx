import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, Tag, sp, lerp, lin} from '../../stage';
import {Mol, Glass, MolFill, Waves} from '../../water';
import {makeCue} from '../../sync';
import timing from './timing.json';

// One glass of water against every ocean. Maths and sources: research.md. The 1,400 dots in "ratio" are really 1,400.
export const title = 'one glass of water';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const num = (n: number) => Math.round(n).toLocaleString('en-US');

const Earth: React.FC<{x: number; y: number; r: number; f: number; id: string; red?: number}> = ({x, y, r, f, id, red = 0}) => (
  <g transform={`translate(${x} ${y})`}><clipPath id={'ea' + id}><circle r={r} /></clipPath><circle r={r} fill="#2F8FE0" />
    <g clipPath={`url(#ea${id})`}><g transform={`translate(${-((f * r * 0.006) % (r * 2.6))} 0) scale(${r / 100})`}>{[0, 260].map((dx) => <g key={dx} transform={`translate(${dx} 0)`} fill="#5BC16A" stroke={INK} strokeWidth={4} strokeLinejoin="round"><path d="M -80 -62 Q -40 -86 -14 -60 Q -6 -40 -30 -24 Q -34 -4 -52 -12 Q -84 -30 -80 -62 Z" /><path d="M -36 6 Q -4 2 0 26 Q -6 60 -24 78 Q -42 50 -36 6 Z" /><path d="M 62 -66 Q 130 -92 168 -52 Q 176 -20 138 -16 Q 120 6 104 -10 Q 70 -20 62 -66 Z" /><path d="M 62 -10 Q 96 -16 100 12 Q 92 54 78 58 Q 58 30 62 -10 Z" /><path d="M 146 30 q 30 -12 34 12 q -14 20 -34 6 Z" /></g>)}</g>
      {red > 0 && Array.from({length: 40}, (_, i) => { const a = i * 2.4 + f / 12, q = Math.sqrt((i + 0.5) / 40) * r * 0.95; return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={r * 0.045} fill={RED} stroke={INK} strokeWidth={3} opacity={red} />; })}
      <circle cx={-r * 0.4} cy={-r * 0.32} r={r * 1.3} fill="none" stroke="#000" strokeOpacity={0.2} strokeWidth={r * 0.6} /></g><circle r={r} fill="none" stroke={INK} strokeWidth={11} /></g>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const mo = cue('hook', 'more'), al = cue('hook', 'all'), gl = cue('hook', 'glasses');
  const p = sp(f, al - 6, 14); const z = 1 + 0.05 * Math.sin(f / 9);
  return (
    <Stage top="#12A5C9" bottom="#062B57" light="#D9FBFF" rays>
      <S>
        <g transform={`translate(0 ${p * -90})`}><ellipse cx={540} cy={1290} rx={290 * (1 - p * 0.36)} ry={50} fill="#00000040" opacity={1 - p} /><Glass id="h" x={540 - p * 270} y={1290 - p * 210} s={(1.98 - p * 0.86) * (p > 0.5 ? 1 : z)} level={0.86} f={f}><MolFill n={5} f={f} /></Glass></g>
        {p > 0.02 && <g transform={`translate(${(1 - p) * 700} 0)`}><Earth x={800} y={810} r={215} f={f} id="h" />{Array.from({length: 9}, (_, i) => { const k = sp(f, gl - 6 + i * 2, 11); const a = i / 9 * 6.28 + f / 40; return <g key={i} transform={`translate(${800 + Math.cos(a) * 232} ${830 + Math.sin(a) * 232}) scale(${k})`}><Glass id={'hs' + i} x={0} y={36} s={0.24} level={0.8} w={26} /></g>; })}</g>}
        {p > 0.5 && <text x={512} y={880} textAnchor="middle" fontFamily="B8" fontSize={190 * sp(f, al + 2, 9)} fill={YEL} stroke={INK} strokeWidth={34} paintOrder="stroke" strokeLinejoin="round">&gt;</text>}
      </S>
      {f < al - 6 ? <><Head y={145} size={176} at={-30}>1 GLASS</Head><Head y={330} size={84} color={YEL} at={f < mo - 4 ? -30 : mo - 4}>{f < mo - 4 ? 'of plain water' : 'more molecules than...'}</Head></> : <><Head y={145} size={126} at={al - 6}>1 GLASS beats</Head><Head y={300} size={128} color={YEL} at={al - 2}>EVERY OCEAN</Head></>}
      <Pill text="molecules" x={275} y={1080} at={al + 6} bg={PINK} size={56} /><Pill text="glasses of water" x={775} y={1140} at={gl} bg={CREAM} color={INK} size={50} />
      {f > gl && <Huh mood="shocked" x={530} y={1180} h={240} at={gl} />}
    </Stage>
  );
};

const Ratio: React.FC = () => {
  const f = useCurrentFrame(); const mo = cue('ratio', 'more'), fo = cue('ratio', 'fourteen'), ti = cue('ratio', 'times'), ma = cue('ratio', 'many'); const C = 35, R = 40;
  if (f < fo - 8) return (
    <Stage top="#7A3BE0" bottom="#22104F" light="#FFD1F5" rays>
      <Head y={150} size={150}>a few more?</Head><Huh mood="thinking" x={540} y={600} h={620} at={0} />{f > mo + 4 && <Stamp text="WAY MORE" x={540} y={1150} at={mo + 4} size={140} />}
    </Stage>);
  const shown = Math.floor(C * R * lin(f, fo - 8, ma, 0, 1));
  return (
    <Stage top="#0E6FA8" bottom="#04213F" light="#CFF4FF">
      <Head y={135} size={200} color={YEL} at={fo - 8}>× {num(Math.min(1400, shown))}</Head>
      <S>{Array.from({length: shown}, (_, i) => <circle key={i} cx={64 + (i % C) * 28} cy={1330 - Math.floor(i / C) * 23.4} r={i === 0 ? 11 : 10} fill={i === 0 ? PINK : i > shown - 40 ? '#fff' : SKY} stroke={INK} strokeWidth={4} />)}
        {f > ti && <g><path d="M 170 1200 Q 90 1240 72 1300" stroke={INK} strokeWidth={26} fill="none" strokeLinecap="round" /><path d="M 170 1200 Q 90 1240 72 1300 M 58 1262 L 71 1302 L 106 1278" stroke={PINK} strokeWidth={12} fill="none" strokeLinecap="round" /></g>}</S>
      <Pill text="1 dot = every glass in every ocean" x={560} y={1175} at={ti - 4} bg={PINK} size={52} />
    </Stage>
  );
};

const Zeros: React.FC = () => {
  const f = useCurrentFrame(); const se = cue('zeros', 'septillion'), ei = cue('zeros', 'eight', 1), tw = cue('zeros', 'twenty-four'), ze = cue('zeros', 'zeros');
  if (f < ei - 5) return (
    <Stage top="#0FA3A3" bottom="#063447" light="#D9FFF6" floor={1290}>
      <S><ellipse cx={540} cy={1300} rx={280} ry={50} fill="#00000050" /><Glass id="z" x={540} y={1300} s={1.75} level={0.86} f={f}><MolFill n={6} f={f} /></Glass></S>
      <Head y={145} size={150}>1 glass holds</Head><Head y={310} size={150} color={YEL} at={se - 4}>8 SEPTILLION</Head>
    </Stage>);
  return (
    <Stage top="#2B2FB0" bottom="#0B0B3C" light="#C9CFFF" rays>
      <Head y={135} size={110} at={ei - 5}>about</Head>
      {Array.from({length: 9}, (_, i) => { const r = i === 0 ? 0 : 1 + Math.floor((i - 1) / 2), c = i === 0 ? 0.5 : (i - 1) % 2; const at = i === 0 ? ei - 4 : tw - 8 + (i - 1) * Math.max(2, (ze + 6 - tw) / 8); const k = sp(f, at, 10); return <div key={i} style={{position: 'absolute', left: 540 + (c - 0.5) * 460, top: 260 + r * 215, transform: `translate(-50%,0) scale(${k})`, fontFamily: 'B8', fontSize: i === 0 ? 250 : 210, lineHeight: 1, color: i === 0 ? YEL : ['#fff', SKY, '#FFB0CB', '#9FF0E4'][r - 1], textShadow: `0 9px 0 ${INK}, 5px 5px 0 ${INK}, -5px 5px 0 ${INK}, 5px -5px 0 ${INK}, -5px -5px 0 ${INK}`, whiteSpace: 'nowrap'}}>{i === 0 ? '8' : ',000'}</div>; })}
      <Pill text="24 zeros" x={540} y={1395} at={ze} bg={PINK} size={64} />
    </Stage>
  );
};

const Dino: React.FC<{x: number; y: number; s: number; f: number}> = ({x, y, s, f}) => { const a = Math.sin(f / 3) * 22; return (
  <g transform={`translate(${x} ${y - Math.abs(Math.sin(f / 3)) * 12}) scale(${s})`} strokeLinejoin="round" strokeLinecap="round">
    {[-a, a].map((q, i) => <g key={i} transform={`translate(${i ? 6 : -10} -120) rotate(${q})`}><path d="M 0 0 L 22 56 L -8 104 L 30 112" fill="none" stroke={INK} strokeWidth={36} /><path d="M 0 0 L 22 56 L -8 104 L 30 112" fill="none" stroke={i ? '#4FAE5B' : '#378444'} strokeWidth={19} /></g>)}
    <path d="M -330 -190 Q -170 -150 -90 -196 Q -10 -236 60 -190 Q 90 -230 96 -286 Q 100 -346 160 -344 L 238 -322 Q 262 -308 240 -290 L 176 -274 Q 160 -196 104 -140 Q 40 -90 -50 -108 Q -190 -130 -330 -190 Z" fill="#4FAE5B" {...st} strokeWidth={11} />
    <path d="M 176 -290 L 238 -300" {...st} strokeWidth={6} /><circle cx={158} cy={-318} r={14} fill="#fff" {...st} strokeWidth={5} /><circle cx={163} cy={-317} r={6} fill={INK} /><path d="M 80 -150 q 34 14 44 -10" fill="none" stroke={INK} strokeWidth={24} /><path d="M 80 -150 q 34 14 44 -10" fill="none" stroke="#4FAE5B" strokeWidth={11} />
    {[-160, -100, -40].map((q, i) => <path key={i} d={`M ${q} ${-178 - i * 14} l 22 24`} stroke="#378444" strokeWidth={11} />)}</g>
); };
const Dinos: React.FC = () => {
  const f = useCurrentFrame(); const ev = cue('dinos', 'every'), an = cue('dinos', 'and'), st0 = cue('dinos', 'start'), di = cue('dinos', 'dinosaurs');
  if (f < an - 3) return (
    <Stage top="#F0832B" bottom="#6B1F12" light="#FFF0C0" rays>
      <Head y={145} size={134}>1 BILLION</Head><Head y={285} size={110} color={YEL} at={ev - 4}>every second</Head>
      <S>{Array.from({length: 30}, (_, i) => { const t = ((f * 0.05 + i / 30) % 1); return <Mol key={i} x={-120 + t * 780} y={900 - Math.sin(t * 3.1) * (160 + random('dm' + i) * 260) + random('dn' + i) * 200} s={0.62} rot={t * 500} />; })}<rect x={560} y={760} width={420} height={420} rx={40} fill="#3B3B58" {...st} strokeWidth={12} /><rect x={600} y={810} width={340} height={130} rx={16} fill="#0D1F17" {...st} /><text x={770} y={898} textAnchor="middle" fontFamily="B8" fontSize={62} fill="#7CFF9E">{num((f * 33333333) % 999999999)}</text>{Array.from({length: 8}, (_, i) => <rect key={i} x={612 + (i % 4) * 82} y={975 + Math.floor(i / 4) * 86} width={62} height={62} rx={14} fill={(f >> 1) % 8 === i ? YEL : '#8892B5'} {...st} strokeWidth={6} />)}</S>
    </Stage>);
  const back = Math.round(lin(f, an, st0 + 8, 0, 250));
  return (
    <Stage top="#8FCB6A" bottom="#EAD28A" light="#FFFFFF">
      <S><path d="M 560 900 L 760 560 L 850 600 L 1040 900 Z" fill="#9A6A4A" {...st} /><path d="M 744 588 L 760 560 L 850 600 L 862 630 L 820 612 L 800 640 Z" fill={RED} {...st} /><circle cx={800} cy={520 - (f % 30) * 3} r={36 + (f % 30)} fill="#fff" opacity={0.7 - (f % 30) / 45} />
        <path d="M -20 900 Q 300 850 640 900 T 1100 880 V 1960 H -20 Z" fill="#6FAF4E" {...st} /><path d="M -20 1200 Q 400 1160 1100 1210 V 1960 H -20 Z" fill="#C99A55" {...st} />
        {[110, 330, 960].map((x, i) => <g key={x} transform={`translate(${x} ${940 + i * 30})`}>{[-60, -25, 0, 25, 60].map((r) => <path key={r} d="M 0 0 Q 16 -90 0 -180 Q -16 -90 0 0 Z" transform={`rotate(${r + Math.sin(f / 12 + i) * 3})`} fill="#2E8B4A" {...st} strokeWidth={6} />)}</g>)}
        {f > di - 14 && <Dino x={lerp(f, di - 14, di + 8, 1500, 745)} y={1360} s={1.15} f={f} />}</S>
      <Huh mood={f > di - 6 ? 'shocked' : 'thinking'} x={165} y={1030} h={340} at={an} />
      <Head y={145} size={120} at={an - 3}>start counting</Head><Head y={280} size={100} color={YEL} at={an}>{num(back)} million yrs ago</Head>
    </Stage>
  );
};

const RedScene: React.FC = () => {
  const f = useCurrentFrame(); const ta = cue('red', 'Tag'), re = cue('red', 'red'), po = cue('red', 'pour'), se = cue('red', 'sea'); const n = lin(f, ta, re, 0, 1);
  if (f < po - 6) { const w = n > 0.98 ? '#FF8E8E' : '#6CC8F5'; return (
    <Stage top="#17A2B8" bottom="#08304F" light="#E3FDFF" floor={1290} rays>
      <S><ellipse cx={540} cy={1310} rx={300} ry={52} fill="#00000050" /><Glass id="r" x={540} y={1310} s={1.95} level={0.88} f={f} water={w}><MolFill n={5} f={f} red={(i) => random('rd' + i) < n} /></Glass>
        <g transform={`translate(${860 + Math.sin(f / 2) * 60} ${1000 - 380 * n}) rotate(28)`} opacity={f > ta - 6 ? 1 : 0}><rect x={-32} y={-250} width={64} height={210} rx={14} fill="#fff" {...st} strokeWidth={11} /><rect x={-32} y={-250} width={64} height={70} fill={RED} {...st} strokeWidth={11} /><path d="M -26 -40 H 26 L 0 24 Z" fill={RED} {...st} strokeWidth={11} /></g></S>
      <Head y={145} size={f < ta - 4 ? 170 : 104} at={f < ta - 4 ? 0 : ta - 4}>{f < ta - 4 ? 'try this' : 'tag every molecule'}</Head>{f >= re - 4 && <Head y={290} size={170} color="#FF6B6B" at={re - 4}>RED</Head>}
    </Stage>); }
  const tilt = lerp(f, po - 6, po + 10, 0, -118); const lv = lin(f, po + 2, 134, 0.86, 0.1);
  return (
    <Stage top="#8FE0FF" bottom="#0A4A8A" light="#FFFFFF">
      <S><circle cx={200} cy={520} r={84} fill={YEL} {...st} />
        <Waves y={1060} f={f}>{f > po + 4 && Array.from({length: 22}, (_, i) => { const t = Math.min(1, Math.max(0, (f - po - 6 - i * 0.7) / 20)); return t > 0 ? <Mol key={i} x={430 + (random('px' + i) - 0.5) * 760 * t} y={700 + 390 * t + Math.sin(f / 5 + i) * 8} s={0.34} c={RED} rot={i * 40 + f * 4} w={12} /> : null; })}</Waves>
        {f > po + 2 && <path d={`M 560 640 Q 440 700 430 1090`} fill="none" stroke={INK} strokeWidth={74} strokeLinecap="round" />}{f > po + 2 && <path d="M 560 640 Q 440 700 430 1090" fill="none" stroke="#FF6B6B" strokeWidth={54} strokeLinecap="round" />}
        <Glass id="rp" x={870} y={700} s={0.92} level={lv} rot={tilt * 0.72} f={f} water="#FF8E8E" /></S>
      <Head y={145} size={150} at={po - 6}>into the sea</Head>{f > se - 4 && <Pill text="bye, little guys" x={760} y={1290} at={se - 4} bg={PINK} size={54} />}
    </Stage>
  );
};

const Stir: React.FC = () => {
  const f = useCurrentFrame(); const ev = cue('stir', 'every'), to = cue('stir', 'top'), sc = cue('stir', 'scoop'), an = cue('stir', 'anywhere');
  if (f < sc - 6) { const a = f / 4; return (
    <Stage top="#1C1466" bottom="#070522" light="#7FC4FF">
      <Stars n={70} /><Head y={145} size={150}>STIR</Head><Head y={300} size={120} color={YEL} at={ev - 4}>every ocean</Head>
      <S><g transform={`translate(540 900)`}><Earth x={0} y={0} r={360} f={f * 5} id="s" red={lin(f, 4, to, 0, 1)} />{[0, 1, 2].map((i) => <path key={i} d={`M ${-250 + i * 70} ${20 + i * 14} A ${250 - i * 70} ${84 - i * 24} 0 1 0 ${250 - i * 70} ${20 + i * 14}`} fill="none" stroke="#fff" strokeWidth={13} strokeLinecap="round" opacity={0.8} transform={`rotate(${Math.sin(a + i) * 5})`} strokeDasharray="220 60" strokeDashoffset={-f * 16} />)}
        <g transform={`translate(${Math.cos(a) * 150} ${Math.sin(a) * 50})`}><path d={`M 0 0 L ${120 - Math.cos(a) * 60} -385`} stroke={INK} strokeWidth={54} strokeLinecap="round" /><path d={`M 0 0 L ${120 - Math.cos(a) * 60} -385`} stroke="#D9A05B" strokeWidth={32} strokeLinecap="round" /><ellipse cy={20} rx={62} ry={84} fill="#D9A05B" {...st} strokeWidth={12} /></g></g></S>
      <Pill text="top to bottom" x={540} y={1370} at={to} bg={PINK} size={64} />
    </Stage>); }
  const d = lerp(f, sc - 6, sc + 12, 0, 1), u = lerp(f, sc + 14, an + 6, 0, 1);
  return (
    <Stage top="#8FE0FF" bottom="#0A4A8A" light="#FFFFFF">
      <Head y={145} size={150} at={sc - 6}>scoop up</Head><Head y={300} size={170} color={YEL} at={cue('stir', 'one') - 3}>1 GLASS</Head>
      <S><Waves y={1010} f={f}><g transform={`translate(540 ${640 + 640 * d - 440 * u})`}><Glass id="sc" x={0} y={200} s={1.05} level={d > 0.8 ? 0.86 : 0} f={f} rot={-26 * d * (1 - u)}>{d > 0.8 && <MolFill n={5} f={f} red={(i) => i % 8 === 3} />}</Glass><g transform="translate(150 20)"><path d="M 60 -20 Q 200 -60 460 -190" stroke={INK} strokeWidth={90} fill="none" strokeLinecap="round" /><path d="M 60 -20 Q 200 -60 460 -190" stroke="#FF5C8A" strokeWidth={66} fill="none" strokeLinecap="round" /><circle cx={20} cy={-10} r={64} fill="#FF5C8A" {...st} strokeWidth={12} />{[-34, 0, 34].map((q) => <path key={q} d={`M -46 ${q - 8} h 60`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}</g></g></Waves></S>
      <Pill text="anywhere" x={250} y={960} at={an} bg={PINK} size={64} />
    </Stage>
  );
};

const Found: React.FC = () => {
  const f = useCurrentFrame(); const fo = cue('found', 'fourteen'), re = cue('found', 'red'); const rs = [2, 6, 11, 14, 20, 23, 29, 33];
  return (
    <Stage top="#0E5FA8" bottom="#041B3F" light="#CFF4FF" floor={1290} rays>
      <Head y={145} size={210} color="#FF6B6B" at={fo - 4}>~{num(lin(f, fo - 4, re, 0, 1400))}</Head><Tag x={540} y={400} at={re - 4} size={80} color="#fff">of YOUR molecules</Tag>
      <S><ellipse cx={540} cy={1310} rx={290} ry={52} fill="#00000050" /><Glass id="f" x={540} y={1310} s={1.95} level={0.9} f={f}><MolFill n={5} f={f} red={(i) => rs.indexOf(i) >= 0 && f > fo - 4 + rs.indexOf(i) * 4} /></Glass>
        {rs.map((i, k) => { const t = (f - (fo - 4 + k * 4)) / 12; if (t < 0 || t > 1) return null; const c = i % 5, r = Math.floor(i / 5); const X = 540 + 1.95 * (-131 + (c + 0.5 + (r % 2 ? 0.22 : -0.22)) * 52.4), Y = 1310 + 1.95 * (-24 - r * 51.4); return <circle key={i} cx={X} cy={Y} r={40 + t * 90} fill="none" stroke="#fff" strokeWidth={14 * (1 - t)} />; })}</S>
      <Huh mood="shocked" x={935} y={960} h={270} at={re} /><Pill text="hi again!" x={180} y={760} at={cue('found', 'in')} bg={PINK} size={58} />
    </Stage>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame(); const wa = cue('catch', 'Water'), sw = cue('catch', 'swapping'), hy = cue('catch', 'hydrogen'), so = cue('catch', 'So'), at = cue('catch', 'atoms', 1);
  if (f < wa - 3) return <Stage top="#C2274B" bottom="#4A0B22" light="#FFD0D8" rays><Stamp text="ONE CATCH" x={540} y={700} at={3} size={160} /><Huh mood="explaining" x={540} y={950} h={420} at={2} /></Stage>;
  if (f < so - 4) { const cyc = (f - sw) / 26; const t = f < sw ? 0 : cyc % 1, e = t < 0.7 ? 0.5 - 0.5 * Math.cos(t / 0.7 * Math.PI) : 1; const n = f < sw ? 0 : Math.floor(cyc); const flip = n % 2 === 1; const A = {x: 290, y: 850}, B = {x: 790, y: 850}; const s = 1.9;
    const hA = {x: A.x + 56 * s, y: A.y + 44 * s}, hB = {x: B.x - 56 * s, y: B.y + 44 * s}; const c1 = flip ? PINK : YEL, c2 = flip ? YEL : PINK; const arc = Math.sin(e * Math.PI) * 190;
    return (
      <Stage top="#0FA3A3" bottom="#063447" light="#D9FFF6">
        <Head y={145} size={150} color={YEL} at={wa - 3}>{f < sw - 3 ? 'water...' : 'swap! swap!'}</Head>
        <S>{Array.from({length: 7}, (_, i) => <Mol key={i} x={120 + i * 145} y={i % 2 ? 480 : 1290} s={0.62} rot={Math.sin(f / 9 + i) * 30} c="#2A86B8" w={12} />)}
          <Mol x={A.x} y={A.y} s={s} h2={0} mood={t > 0.1 && t < 0.7 ? 'wow' : 'smile'} rot={0} /><Mol x={B.x} y={B.y} s={s} h1={0} mood={t > 0.1 && t < 0.7 ? 'wow' : 'smile'} rot={0} />
          <circle cx={hA.x + (hB.x - hA.x) * e} cy={hA.y - arc} r={62} fill={c1} {...st} strokeWidth={15} /><circle cx={hB.x + (hA.x - hB.x) * e} cy={hB.y + arc} r={62} fill={c2} {...st} strokeWidth={15} />
          {f > hy - 4 && [[hA.x + (hB.x - hA.x) * e, hA.y - arc], [hB.x + (hA.x - hB.x) * e, hB.y + arc]].map(([x, y], i) => <text key={i} x={x} y={y + 24} textAnchor="middle" fontFamily="B8" fontSize={70} fill={INK}>H</text>)}</S>
      </Stage>); }
  return (
    <Stage top="#5A2A9C" bottom="#1C0940" light="#FFE9A8" rays>
      <Head y={145} size={126} at={so - 4}>follow the</Head><Head y={280} size={210} color={YEL} at={at - 4}>ATOMS</Head>
      <S><g transform={`translate(540 ${900 + Math.sin(f / 6) * 14}) scale(${sp(f, so - 2, 9)})`}><circle r={250} fill="#FFF3B0" opacity={0.18} /><circle r={190} fill={YEL} {...st} strokeWidth={16} /><text y={-40} textAnchor="middle" fontFamily="B8" fontSize={130} fill={INK}>H</text><circle cx={-56} cy={14} r={17} fill={INK} /><circle cx={56} cy={14} r={17} fill={INK} /><path d="M -46 66 Q 0 116 46 66" fill="none" {...st} strokeWidth={13} />
        <g transform={`rotate(${f * 7})`}><circle cx={300} r={30} fill={TEAL} {...st} /></g><ellipse rx={300} ry={300} fill="none" stroke={TEAL} strokeWidth={8} strokeDasharray="24 22" /></g></S>
      <Pill text="these guys last" x={540} y={1370} at={at + 4} bg={PINK} size={60} />
    </Stage>
  );
};

const Cleo: React.FC = () => {
  const f = useCurrentFrame(); const cl = cue('cleo', 'Cleopatra'), al = cue('cleo', 'Almost'), ye = cue('cleo', 'Yes'), t2 = cue('cleo', 'Through', 1);
  const gold = '#F2B930';
  if (f >= t2 - 5) { const d = Math.max(0, f - t2); return (
    <Stage top="#E8B04A" bottom="#7A3E12" light="#FFF6D0" rays>
      <S><rect x={90} y={1290} width={900} height={700} fill="#B5793C" {...st} /><g transform={`translate(540 ${1300 + (d < 10 ? Math.sin(d * 2) * 6 : 0)}) scale(1.5)`}><rect x={-130} y={-430} width={260} height={170} rx={20} fill={gold} {...st} /><path d="M -90 -346 q 45 -44 90 0 q 45 44 90 0" fill="none" {...st} /><path d="M -150 -260 H 150 Q 144 -140 60 -110 L 76 0 H -76 L -60 -110 Q -144 -140 -150 -260 Z" fill={gold} {...st} strokeWidth={11} /><ellipse cy={-262} rx={156} ry={34} fill="#FFE08A" {...st} strokeWidth={11} /><ellipse cy={-260} rx={106} ry={20} fill="#3FA9E8" {...st} /></g>
        {Array.from({length: 7}, (_, i) => { const t = ((d + i * 5) % 34) / 34; return <Mol key={i} x={540 + (i - 3) * 60 + Math.sin(f / 4 + i) * 20} y={890 - t * 240} s={0.42} c={i % 2 ? YEL : '#3FA9E8'} mood="wow" w={12} />; })}</S>
      <Stamp text="THROUGH." x={540} y={300} at={t2 - 3} size={170} /><Huh mood="laughing" x={180} y={1010} h={280} at={t2} />
    </Stage>); }
  const cup = lerp(f, 6, cl, 0, 1);
  return (
    <Stage top="#F0A03C" bottom="#8A3A1A" light="#FFF3C8" rays>
      <S><path d="M 40 1100 L 330 700 L 620 1100 Z M 560 1100 L 800 800 L 1060 1100 Z" fill="#E6B661" {...st} /><rect x={-20} y={1100} width={1120} height={900} fill="#C98A45" {...st} />
        <g transform="translate(560 1420) scale(1.5)"><path d="M -210 40 Q -200 -150 -70 -176 H 70 Q 200 -150 210 40 Z" fill="#1F6FA8" {...st} /><path d="M -130 -150 Q 0 -30 130 -150 L 104 -186 H -104 Z" fill={gold} {...st} />{[-80, -40, 0, 40, 80].map((x, i) => <circle key={x} cx={x} cy={-122 + (2 - Math.abs(i - 2)) * 18} r={11} fill={i % 2 ? RED : TEAL} stroke={INK} strokeWidth={5} />)}
          <path d="M -150 -170 Q -170 -480 0 -486 Q 170 -480 150 -170 H 84 V -350 H -84 V -170 Z" fill="#1E1A22" {...st} /><path d="M -92 -360 Q -100 -190 0 -170 Q 100 -190 92 -360 Q 60 -400 0 -400 Q -60 -400 -92 -360 Z" fill="#C98A5E" {...st} /><path d="M -92 -372 H 92 V -404 Q 0 -430 -92 -404 Z" fill={gold} {...st} /><path d="M 0 -424 q -24 -50 4 -74 q 26 14 6 40 q -10 18 6 34" fill={gold} {...st} strokeWidth={7} />
          {[-42, 42].map((x) => <g key={x}><ellipse cx={x} cy={-306} rx={24} ry={15} fill="#fff" {...st} strokeWidth={7} /><circle cx={x + 6} cy={-306} r={9} fill={INK} /><path d={`M ${x + (x > 0 ? 22 : -22)} -302 l ${x > 0 ? 20 : -20} 9`} {...st} strokeWidth={8} /></g>)}<path d="M -20 -226 q 20 14 40 0" fill="none" stroke="#B9253A" strokeWidth={11} strokeLinecap="round" />
          {[0, 1, 2].map((i) => { const t = ((f - cl + i * 11) % 33) / 33; return f > cl - 2 ? <Mol key={i} x={0} y={-220 + t * 250} s={0.22 + 0.04 * Math.sin(t * 6)} c="#3FA9E8" w={14} /> : null; })}
          <g transform={`translate(${190 - cup * 118} ${40 - cup * 206}) rotate(${-48 * cup})`}><path d="M -44 -116 H 44 Q 44 -50 9 -42 V -10 H 32 V 4 H -32 V -10 H -9 V -42 Q -44 -50 -44 -116 Z" fill={gold} {...st} strokeWidth={8} /><ellipse cy={-116} rx={44} ry={10} fill="#3FA9E8" {...st} strokeWidth={7} /></g></g></S>
      <Head y={145} size={150} at={cl - 4}>Cleopatra?</Head>{f >= al - 3 && f < ye + 60 && <Head y={305} size={f < ye - 3 ? 118 : 170} color={YEL} at={f < ye - 3 ? al - 3 : ye - 3}>{f < ye - 3 ? 'almost certainly' : 'YES'}</Head>}
      {f < cl - 4 && <Tag x={540} y={210} at={0} size={84} color="#fff">atoms that went through...</Tag>}
    </Stage>
  );
};

const Old: React.FC = () => {
  const f = useCurrentFrame(); const hy = cue('old', 'hydrogen'), fi = cue('old', 'first'), bi = cue('old', 'Big'); const boom = f - (fi - 6);
  if (boom < 0) return (
    <Stage top="#4A2AB0" bottom="#140A3C" light="#FFE9A8" rays>
      <Head y={145} size={134}>that hydrogen?</Head><Head y={290} size={170} color={YEL} at={cue('old', 'around') - 4}>OLD</Head>
      <S>{Array.from({length: 3}, (_, i) => { const k = sp(f, 2 + i * 6, 10); return <g key={i} transform={`translate(${220 + i * 320} ${900 + (i % 2) * 130 + Math.sin(f / 6 + i * 2) * 14}) scale(${k * 1.05})`}><circle r={130} fill={YEL} {...st} strokeWidth={13} /><circle cx={-42} cy={-6} r={26} fill="#fff" {...st} strokeWidth={8} /><circle cx={42} cy={-6} r={26} fill="#fff" {...st} strokeWidth={8} /><path d="M -16 -6 H 16" {...st} strokeWidth={8} /><circle cx={-42} cy={-4} r={8} fill={INK} /><circle cx={42} cy={-4} r={8} fill={INK} /><path d="M -46 48 Q 0 26 46 48 Q 60 70 40 72 Q 0 60 -40 72 Q -60 70 -46 48 Z" fill="#fff" {...st} strokeWidth={7} /><text y={-56} textAnchor="middle" fontFamily="B8" fontSize={64} fill={INK}>H</text><path d="M 120 60 L 150 200 M 104 70 q 14 -28 40 -10" fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" /></g>; })}</S>
      {f > hy && <Pill text="back in my day..." x={540} y={1270} at={hy} bg={PINK} size={60} />}
    </Stage>);
  const R = lin(boom, 0, 10, 0, 1); const hot = Math.max(0, 1 - boom / 9);
  return (
    <Stage top="#1A0B3A" bottom="#050212" light="#FFB45A">
      <S>{Array.from({length: 28}, (_, i) => <path key={i} d="M 0 0 L 1500 -46 V 46 Z" transform={`translate(540 880) rotate(${i * 12.86 + f * 0.5}) scale(${R} ${1})`} fill={[ORG, YEL, PINK, '#8E6BD8'][i % 4]} opacity={0.5} />)}
        <circle cx={540} cy={880} r={300 * R + Math.sin(f / 3) * 12} fill={ORG} opacity={0.6} /><circle cx={540} cy={880} r={200 * R + Math.sin(f / 2) * 10} fill={YEL} /><circle cx={540} cy={880} r={110 * R} fill="#fff" />
        {Array.from({length: 26}, (_, i) => { const a = i * 2.4, v = 9 + random('bv' + i) * 13, q = boom * v * (0.5 + 0.5 / (1 + boom / 24)); const s = 0.4 + random('bs' + i) * 0.4; return <g key={i} transform={`translate(${540 + Math.cos(a) * q} ${880 + Math.sin(a) * q}) rotate(${f * 4 + i * 30}) scale(${s})`}><circle r={62} fill={YEL} {...st} strokeWidth={13} /><text y={26} textAnchor="middle" fontFamily="B8" fontSize={78} fill={INK}>H</text></g>; })}
        <rect width={1080} height={1920} fill="#fff" opacity={hot} /></S>
      <Head y={150} size={190} at={bi - 5}>BIG BANG</Head>
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const al = cue('end', 'almost'), yr = cue('end', 'years'), ch = cue('end', 'Cheers'); const hit = ch - 2;
  if (f < ch - 12) return (
    <Stage top="#12A5C9" bottom="#062B57" light="#D9FBFF" floor={1290} rays>
      <Head y={145} size={134}>your next sip</Head><Head y={290} size={f < al ? 1 : 118} color={YEL} at={al - 3}>{(13.8 * lin(f, al - 3, yr, 0, 1)).toFixed(1)} billion yrs</Head>
      <S><ellipse cx={540} cy={1310} rx={290} ry={52} fill="#00000050" /><Glass id="e" x={540} y={1310} s={1.9} level={0.86} f={f}><MolFill n={5} f={f} /></Glass><g transform={`translate(700 ${470 - 0}) rotate(14)`}><path d="M 0 -60 V 330" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M 0 -60 V 330" stroke={PINK} strokeWidth={24} strokeLinecap="round" strokeDasharray="30 30" /></g></S>
      <Pill text="aged to perfection" x={540} y={1385} at={yr} bg={PINK} size={58} />
    </Stage>);
  const c = lerp(f, ch - 12, hit, 0, 1), b = f > hit ? Math.max(0, 1 - (f - hit) / 10) : 0;
  return (
    <Stage top="#12A5C9" bottom="#062B57" light="#D9FBFF" floor={1290} rays>
      <S>{[-1, 1].map((k) => <g key={k} transform={`translate(${540 + k * (560 - 288 * c + b * 14)} 1130) rotate(${-k * 12 * c})`}><Glass id={'c' + k} x={0} y={0} s={1.15} level={0.8} f={f * 2 + k}><MolFill n={5} f={f} red={(i) => k > 0 && i % 8 === 3} /></Glass></g>)}
        {f >= hit && Array.from({length: 16}, (_, i) => { const t = (f - hit) / 20, a = -Math.PI * (0.1 + 0.8 * i / 15); return t < 1 ? <circle key={i} cx={540 + Math.cos(a) * 430 * t} cy={690 + Math.sin(a) * 330 * t + 330 * t * t} r={22 * (1 - t * 0.6)} fill="#BFEFFF" stroke={INK} strokeWidth={6} /> : null; })}
      </S>
      <Head y={160} size={210} color={YEL} at={ch - 3}>CHEERS</Head><Huh mood="laughing" x={540} y={1120} h={320} at={ch - 10} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: SKY, C: Hook}, ratio: {hue: PINK, C: Ratio}, zeros: {hue: TEAL, C: Zeros}, dinos: {hue: ORG, C: Dinos}, red: {hue: TEAL, C: RedScene}, stir: {hue: SKY, C: Stir}, found: {hue: SKY, C: Found},
  catch: {hue: TEAL, C: Catch}, cleo: {hue: ORG, C: Cleo}, old: {hue: PINK, C: Old}, end: {hue: SKY, C: End},
};
