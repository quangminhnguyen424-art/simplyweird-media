import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, Count, SceneMap} from '../../kit';
import {Stage, Head, Stamp, Tag, sp, lerp, lin, label} from '../../stage';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Do you need 10,000 steps a day? Sources: research.md. The curve in "flat" is a sketch of the finding, not plotted data.
export const title = 'do you really need 10,000 steps?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const stroke = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};

/** Side-view walker, feet planted: two-bone legs driven by a walk phase (rad). Origin = ground under the hips; about 430 px tall. */
const Walker: React.FC<{x: number; y: number; s?: number; ph: number; shirt?: string; hair?: string; skin?: string; grey?: boolean; flip?: boolean}> = ({x, y, s = 1, ph, shirt = TEAL, hair = '#4A2C1D', skin = '#F3BF95', flip}) => {
  const L = 92, hipY = -178; const bob = -Math.abs(Math.cos(ph)) * 7;
  const leg = (p: number) => { const c = ((p % 6.283) + 6.283) % 6.283; const st = c < Math.PI; const u = st ? c / Math.PI : (c - Math.PI) / Math.PI; const fx = st ? 72 - 144 * u : -72 + 144 * u; const fy = st ? 0 : -Math.sin(u * Math.PI) * 40;
    const dx = fx, dy = fy - 16 - (hipY + bob); const d = Math.min(Math.hypot(dx, dy), 2 * L - 1); const a = Math.atan2(dy, dx) - Math.acos(d / (2 * L)); return {k: [Math.cos(a) * L, hipY + bob + Math.sin(a) * L], f: [fx, fy - 16], tilt: st ? 0 : 18 * Math.sin(u * Math.PI * 2)}; };
  const Leg = ({p, c}: {p: number; c: string}) => { const g = leg(p); const d = `M 0 ${hipY + bob} L ${g.k[0]} ${g.k[1]} L ${g.f[0]} ${g.f[1]}`; return <g strokeLinejoin="round" strokeLinecap="round"><path d={d} fill="none" stroke={INK} strokeWidth={48} /><path d={d} fill="none" stroke={c} strokeWidth={32} /><path d="M -22 -14 H 18 Q 50 -10 52 14 H -22 Z" transform={`translate(${g.f[0]} ${g.f[1]}) rotate(${g.tilt})`} fill="#fff" stroke={INK} strokeWidth={8} /></g>; };
  const Arm = ({p, c}: {p: number; c: string}) => { const a = Math.cos(p) * 0.6; const e = [Math.sin(a) * 62, -300 + bob + Math.cos(a) * 62], h = [e[0] + Math.sin(a + 0.7) * 54, e[1] + Math.cos(a + 0.7) * 54]; const d = `M 0 ${-300 + bob} L ${e[0]} ${e[1]} L ${h[0]} ${h[1]}`; return <g strokeLinecap="round" strokeLinejoin="round"><path d={d} fill="none" stroke={INK} strokeWidth={42} /><path d={d} fill="none" stroke={c} strokeWidth={27} /><circle cx={h[0]} cy={h[1]} r={18} fill={skin} stroke={INK} strokeWidth={7} /></g>; };
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s})`}>
      <Arm p={ph} c="#00000055" /><Arm p={ph} c={shirt} /><Leg p={ph + Math.PI} c="#26365E" />
      <rect x={-52} y={-332 + bob} width={104} height={168} rx={44} fill={shirt} {...stroke} />
      <Leg p={ph} c="#3A5190" />
      <circle cx={8} cy={-392 + bob} r={62} fill={skin} {...stroke} /><path d={`M -56 ${-384 + bob} Q -70 ${-476 + bob} 14 ${-466 + bob} Q 76 ${-460 + bob} 66 ${-412 + bob} Q 20 ${-436 + bob} -12 ${-410 + bob} Q -14 ${-366 + bob} -44 ${-350 + bob} Z`} fill={hair} {...stroke} strokeWidth={8} />
      <circle cx={40} cy={-392 + bob} r={7} fill={INK} /><path d={`M 30 ${-362 + bob} Q 46 ${-352 + bob} 58 ${-364 + bob}`} fill="none" {...stroke} strokeWidth={6} />
      <Arm p={ph + Math.PI} c={shirt} />
    </g>
  );
};
const Watch: React.FC<{x: number; y: number; s?: number; p: number; children?: React.ReactNode; ring?: string}> = ({x, y, s = 1, p, children, ring = TEAL}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 -420 H 110 L 135 -190 H -135 Z M -110 420 H 110 L 135 190 H -135 Z" fill="#3A3F5C" {...stroke} /><rect x={-215} y={-235} width={430} height={470} rx={110} fill="#20243D" {...stroke} strokeWidth={12} /><rect x={-185} y={-205} width={370} height={410} rx={86} fill="#07080F" /><rect x={215} y={-60} width={26} height={90} rx={10} fill="#8A92B2" {...stroke} strokeWidth={7} />
    <circle r={150} fill="none" stroke="#ffffff22" strokeWidth={30} /><circle r={150} fill="none" stroke={ring} strokeWidth={30} strokeLinecap="round" pathLength={1} strokeDasharray={`${Math.max(0.001, p)} 1`} transform="rotate(-90)" />{children}
  </g>
);
/** 1960s style clip-on counter with a needle dial. */
const Gadget: React.FC<{x: number; y: number; s?: number; turn: number}> = ({x, y, s = 1, turn}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-38} y={-262} width={76} height={80} rx={16} fill="#B9925A" {...stroke} /><circle r={200} fill="#D7B271" {...stroke} strokeWidth={12} /><circle r={166} fill="#FFF9E8" {...stroke} strokeWidth={7} />
    {Array.from({length: 10}, (_, i) => <g key={i} transform={`rotate(${i * 36})`}><line y1={-158} y2={-134} stroke={INK} strokeWidth={8} /><text y={-96} textAnchor="middle" fontFamily="B8" fontSize={36} fill={INK} transform={`rotate(${-i * 36} 0 -108)`}>{i}</text></g>)}
    <g transform={`rotate(${turn})`}><path d="M -9 26 L 0 -128 L 9 26 Z" fill={RED} stroke={INK} strokeWidth={5} /></g><circle r={18} fill={INK} /><text y={58} textAnchor="middle" fontFamily="B6" fontSize={24} fill="#7A6B4C">steps</text>
  </g>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const sci = cue('hook', 'science'), pr = cue('hook', 'product');
  return (
    <Stage top="#FF5C8A" bottom="#7A1545" light="#FFE3B8" rays>
      <Head y={145} size={185} color={YEL} at={-30}>10,000</Head>
      <Tag x={540} y={365} at={-30} size={72} color="#fff">steps a day</Tag>
      <S><g transform={f > pr ? `translate(${Math.sin(f * 2) * 5 * lin(f, pr, pr + 14, 1, 0)} 0)` : undefined}><Watch x={540} y={880} s={1.02} p={lin(f, -10, sci, 0.12, 1)}><g transform="translate(0 118)"><Walker x={0} y={0} s={0.52} ph={f / 4.2} /></g></Watch></g></S>
      <Stamp text="SCIENCE" x={300} y={1150} at={sci - 4} size={88} color="#3A6BFF" rot={-8} />
      {f > sci + 4 && <S><path d="M 110 1200 L 495 1105" stroke={RED} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(f, sci + 4, sci + 11, 0, 1)} /></S>}
      <Stamp text="PRODUCT NAME™" x={600} y={1330} at={pr} size={92} color="#D9285F" rot={4} />
    </Stage>
  );
};

const Japan: React.FC = () => {
  const f = useCurrentFrame(); const cl = cue('japan', 'clock'), man = cue('japan', 'manpo-kei'), ten = cue('japan', 'ten'), st = cue('japan', 'steps', 0), me = cue('japan', 'meter');
  return (
    <Stage top="#E2A055" bottom="#9A4A22" light="#fff" floor={1230}>
      <S><circle cx={540} cy={760} r={330} fill="#D93A3A" opacity={0.92} />
        <g transform={`translate(0 ${(1 - sp(f, Math.min(cl, 26), 11)) * -900})`}><Gadget x={540} y={860} s={1.35} turn={lin(f, cl + 6, me + 10, 0, 340) + (Math.floor(f / 8) % 2) * 3} /></g></S>
      <Head y={160} size={150} color={YEL}>1965</Head>
      {f < ten - 4 ? <Pill text="MANPO-KEI" x={540} y={1330} at={man} bg={PINK} size={92} /> : <>
        <Pill text="10,000" x={240} y={1330} at={ten - 4} bg={YEL} color={INK} size={74} /><Pill text="steps" x={560} y={1330} at={st} bg={CREAM} color={INK} size={74} /><Pill text="meter" x={840} y={1330} at={me} bg={TEAL} color={INK} size={74} /></>}
    </Stage>
  );
};

const Why: React.FC = () => {
  const f = useCurrentFrame(); const r = cue('why', 'round'), ch = cue('why', 'character'), p = cue('why', 'person'); const w = cue('why', 'walking');
  const draw = (a: number, b: number) => ({pathLength: 1, strokeDasharray: 1, strokeDashoffset: 1 - lin(f, a, b, 0, 1)}); const person = sp(f, p, 10); const step = f > w ? Math.sin((f - w) / 3) * 7 : 0;
  const K = {fill: 'none', strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  const strokes = ['M 260 660 H 820', 'M 480 660 Q 470 960 260 1130', 'M 470 840 H 720 Q 720 1010 680 1110 Q 660 1140 590 1090'];
  return (
    <Stage top="#2A2F6E" bottom="#12143A" light="#FFD9A0">
      {f < ch - 6 ? <><Head y={165} size={120}>why <span style={{color: YEL}}>10,000?</span></Head>
        {['9,847', '10,263'].map((t, i) => <div key={t} style={{position: 'absolute', top: 400 + i * 135, width: '100%', textAlign: 'center', ...label(105, '#9AA0D8'), transform: `scale(${sp(f, 10 + i * 8)})`}}>{t} <span style={{color: PINK, opacity: f > 18 + i * 8 ? 1 : 0}}>✗</span></div>)}
        <div style={{position: 'absolute', top: 700, width: '100%', textAlign: 'center', ...label(250, YEL), transform: `scale(${sp(f, 26, 10)})`}}>10,000</div>
        <Pill text="nice and round" x={540} y={1080} at={r} bg={PINK} size={64} />
        <S>{[0, 1, 2, 3].map((i) => <circle key={i} cx={[430, 575, 712, 850][i]} cy={825} r={95} fill="none" stroke={PINK} strokeWidth={9} strokeDasharray="0.02 0.03" pathLength={1} opacity={i ? sp(f, r + i * 3) : 0} />)}</S></>
        : <><Head y={165} size={96} at={ch - 6}>万 = 10,000</Head>
          <S><rect x={170} y={470} width={740} height={800} rx={40} fill={CREAM} stroke={INK} strokeWidth={10} /><g stroke="#E3CFA2" strokeWidth={5} strokeDasharray="16 14"><line x1={540} x2={540} y1={480} y2={1260} /><line x1={180} x2={900} y1={870} y2={870} /></g>
            <g transform={`rotate(${step} 540 1130)`}>{strokes.map((d, i) => <path key={i} d={d} {...K} stroke={INK} strokeWidth={62} {...draw(ch - 2 + i * 9, ch + 8 + i * 9)} />)}
              {person > 0.02 && <g><g transform={`translate(520 575) scale(${person})`}><circle r={72} fill="#F3BF95" stroke={INK} strokeWidth={10} /><circle cx={26} cy={-8} r={8} fill={INK} /><path d="M 16 24 Q 34 40 52 22" stroke={INK} strokeWidth={7} fill="none" strokeLinecap="round" /></g>
                {[[232, 1150, 0], [606, 1118, -14]].map(([x, y, a], i) => <path key={i} d="M -40 -26 H 26 Q 78 -18 80 24 H -40 Z" transform={`translate(${x} ${y}) rotate(${a + step * (i ? -2 : 2)}) scale(${person})`} fill={PINK} stroke={INK} strokeWidth={9} strokeLinejoin="round" />)}</g>}</g></S>
          <Huh mood="laughing" x={930} y={1150} h={250} at={p} /></>}
    </Stage>
  );
};

const Stuck: React.FC = () => {
  const f = useCurrentFrame(); const t = cue('stuck', 'study'), st = cue('stuck', 'stuck'), yr = cue('stuck', 'sixty'), bz = cue('stuck', 'buzzing');
  const y = Math.round(lin(f, st, yr + 22, 1965, 2025)); const k = lerp(f, st, st + 14, 0, 1); const bzz = f > bz ? Math.sin(f * 2.7) * 9 : 0;
  return (
    <Stage top="#12665F" bottom="#062B2E" light="#B8FFF3" floor={1290}>
      {k < 0.5 ? <><Head y={165} size={120}>from a <span style={{color: YEL}}>study?</span></Head><div style={{position: 'absolute', top: 580, width: '100%', textAlign: 'center', ...label(f < t - 6 ? 430 : 300, f < t - 6 ? YEL : PINK), transform: `scale(${f < t - 6 ? sp(f, 3, 9) : sp(f, t - 6, 9)})`}}>{f < t - 6 ? '?' : 'NOPE'}</div><Huh mood="shocked" x={540} y={1040} h={300} at={t} /></>
        : <><Head y={150} size={150} color={YEL} at={st}>{y}</Head>
          <S><g transform={`translate(${bzz} 0) rotate(${bzz * 0.3} 540 800)`}><path d="M -40 640 Q 540 560 1130 640 V 1080 Q 540 1010 -40 1080 Z" fill="#E9AE80" stroke={INK} strokeWidth={11} /><Watch x={540} y={830} s={0.92} p={1} ring={YEL}><text y={22} textAnchor="middle" fontFamily="B8" fontSize={78} fill="#fff">10,000</text><text y={76} textAnchor="middle" fontFamily="B6" fontSize={38} fill={YEL}>GOAL</text></Watch></g>
            {f > bz && [0, 1].map((i) => <g key={i} stroke={YEL} strokeWidth={12} strokeLinecap="round" fill="none" opacity={(f + i * 5) % 10 < 6 ? 1 : 0.2}><path d={`M ${270 - i * 55} ${720 - i * 25} Q ${225 - i * 60} 830 ${270 - i * 55} ${940 + i * 25}`} /><path d={`M ${810 + i * 55} ${720 - i * 25} Q ${855 + i * 60} 830 ${810 + i * 55} ${940 + i * 25}`} /></g>)}</S>
          <Pill text="bzzz" x={850} y={560} at={bz} bg={PINK} size={64} /><Pill text="60 years later" x={540} y={1370} at={yr} bg={CREAM} color={INK} size={56} /></>}
    </Stage>
  );
};

const HAIR = ['#D8D8E0', '#B9BBC9', '#EFEDE6', '#8E8794'], SKIN = ['#F3BF95', '#8D5A3C', '#E8B48C', '#C98A5E'], SHIRT = [TEAL, PINK, ORG, '#7A6BFF', YEL];
const Harvard: React.FC = () => {
  const f = useCurrentFrame(); const tr = cue('harvard', 'tracked'), n = cue('harvard', 'seventeen'), o = cue('harvard', 'older'), c = cue('harvard', 'counters');
  return (
    <Stage top="#8C2F45" bottom="#35101F" light="#FFD9C2" floor={1330}>
      <Head y={160} size={f < tr ? 120 : 165} color={YEL}>{f < tr ? 'Harvard' : <Count to={16741} at={tr} len={Math.max(18, n + 12 - tr)} />}</Head>
      <Tag x={540} y={375} at={tr + 4} size={64} color="#fff">women, average age 72</Tag>
      <S>{Array.from({length: 11}, (_, i) => { const row = i < 5 ? 0 : 1; const col = row ? i - 5 : i; const at = 2 + i * 3; const x = (row ? 40 : 130) + col * 200; const k = sp(f, at); return <g key={i} opacity={Math.min(1, k * 2)}><Walker x={x + lin(f, at, at + 14, 130, 0)} y={row ? 1330 : 1000} s={0.88} ph={-f / 4 + i * 1.3} hair={HAIR[i % 4]} skin={SKIN[(i * 3) % 4]} shirt={SHIRT[i % 5]} flip />
        {f > c - 4 && <g transform={`translate(${x + 6} ${(row ? 1330 : 1000) - 150}) scale(${sp(f, c - 4 + i)})`}><rect x={-26} y={-20} width={52} height={40} rx={10} fill="#07080F" stroke="#fff" strokeWidth={5} /><rect x={-15} y={-8} width={30} height={14} fill="#6CFFB0" /></g>}</g>; })}</S>
      {f >= o && <Pill text="real step counters" x={540} y={1410} at={c - 4} bg={CREAM} color={INK} size={46} />}
    </Stage>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame(); const a = cue('result', 'forty', 0), pc = cue('result', 'forty', 1) >= 0 ? cue('result', 'percent') : 0, b = cue('result', 'twenty');
  const lo = lerp(f, pc - 14, pc + 8, 0, 1);
  const B = 1200, H = 560;
  return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFD4FF" floor={B}>
      {f < pc - 10 ? <Head y={165} size={120}>who <span style={{color: YEL}}>lived longer?</span></Head> : <Head y={150} size={215} color={YEL} at={pc - 10}>−41%</Head>}
      <Tag x={540} y={395} at={pc} size={62} color="#fff">death rate</Tag>
      <S>
        <rect x={190} y={B - H} width={280} height={H} rx={18} fill="#8F9BC4" {...stroke} opacity={sp(f, 3)} />
        <rect x={610} y={B - H * (1 - 0.41 * lo)} width={280} height={H * (1 - 0.41 * lo)} rx={18} fill={TEAL} {...stroke} opacity={sp(f, 3)} />
        {lo > 0.05 && <g><line x1={480} x2={900} y1={B - H} y2={B - H} stroke="#fff" strokeWidth={7} strokeDasharray="20 16" /><path d={`M 750 ${B - H + 14} V ${B - H + 0.41 * H * lo - 52}`} stroke={YEL} strokeWidth={22} strokeLinecap="round" /><path d={`M 712 ${B - H + 0.41 * H * lo - 62} H 788 L 750 ${B - H + 0.41 * H * lo - 12} Z`} fill={YEL} /></g>}
        <Walker x={330} y={B} s={0.72} ph={f / 7} hair="#D8D8E0" shirt={ORG} /><Walker x={750} y={B} s={0.72} ph={f / 4.4} hair="#EFEDE6" shirt={PINK} />
      </S>
      <Pill text="2,700 a day" x={330} y={1275} at={b - 6 < 30 ? b - 6 : 6} bg={CREAM} color={INK} size={52} /><Pill text="4,400 a day" x={750} y={1275} at={a} bg={YEL} color={INK} size={52} />
      <Tag x={540} y={1390} at={10} size={38} color="#ffffffcc">a link, not proof of cause</Tag>
    </Stage>
  );
};

/** Sketch curve: risk falls with steps, levels at ~7,500. x in thousands of steps. */
const cx = (k: number) => 150 + (k - 2) * 92, cy = (k: number) => 1130 - 440 * Math.max(0, (7.5 - Math.min(k, 7.5)) / 5.5) ** 1.9;
const Flat: React.FC = () => {
  const f = useCurrentFrame(); const s = cue('flat', 'seventy'), fl = cue('flat', 'leveled'); const end = timing.find((t) => t.id === 'flat')!.dur * 30;
  const k = f < s + 12 ? lin(f, 4, s + 12, 2, 7.5) : lin(f, s + 12, end - 4, 7.5, 11); const pts = Array.from({length: 60}, (_, i) => 2 + (i / 59) * (k - 2)).map((v) => `${cx(v)} ${cy(v)}`);
  const sl = Math.atan2(cy(k + 0.05) - cy(k), cx(k + 0.05) - cx(k)) * 57.3;
  return (
    <Stage top="#7A3FD1" bottom="#2A0F5C" light="#FFC9F2">
      <Head y={160} size={f < fl - 4 ? 96 : 125} color={f < fl - 4 ? '#fff' : YEL}>{f < fl - 4 ? 'more steps, less risk' : 'LEVELED OFF'}</Head>
      <S>
        <path d={`M ${pts.join(' L ')} L ${cx(k)} 1230 L 150 1230 Z`} fill="#ffffff22" />
        <g stroke="#fff" strokeWidth={8} strokeLinecap="round"><path d="M 150 560 V 1230 H 1010" fill="none" /></g>
        {[2.5, 5, 7.5, 10].map((v) => <g key={v}><line x1={cx(v)} x2={cx(v)} y1={1230} y2={1252} stroke="#fff" strokeWidth={7} /><text x={cx(v)} y={1306} textAnchor="middle" fontFamily="B8" fontSize={v === 7.5 ? 50 : 40} fill={v === 7.5 && f > s ? YEL : '#fff'}>{(v * 1000).toLocaleString('en-US')}</text></g>)}
        {f > s && <line x1={cx(7.5)} x2={cx(7.5)} y1={700} y2={1230} stroke={YEL} strokeWidth={7} strokeDasharray="20 15" />}
        <path d={'M ' + pts.join(' L ')} fill="none" stroke={INK} strokeWidth={32} strokeLinecap="round" strokeLinejoin="round" /><path d={'M ' + pts.join(' L ')} fill="none" stroke={PINK} strokeWidth={19} strokeLinecap="round" strokeLinejoin="round" />
        <g transform={`translate(${cx(k)} ${cy(k) - 12}) rotate(${sl * 0.55})`}><Walker x={0} y={0} s={0.52} ph={f / 3.6} shirt={YEL} hair="#EFEDE6" /></g>
      </S>
      <div style={{position: 'absolute', left: -135, top: 850, width: 440, textAlign: 'center', transform: 'rotate(-90deg)', ...label(46)}}>risk of dying</div>
      <Tag x={830} y={1375} at={6} size={40} color="#ffffffcc">steps a day (sketch)</Tag>
    </Stage>
  );
};

const Review: React.FC = () => {
  const f = useCurrentFrame(); const n = cue('review', 'fifty'), s = cue('review', 'seven', 1), m = cue('review', 'most'); const c = Math.round(lin(f, 4, n + 16, 0, 57));
  return (
    <Stage top="#F08A3C" bottom="#7A2A12" light="#FFF0C2" floor={1280}>
      <Head y={155} size={f < s - 4 ? 140 : 210} color={YEL} at={f < s - 4 ? 0 : s - 4}>{f < s - 4 ? '2025' : '7,000'}</Head>
      <Tag x={540} y={f < s - 4 ? 355 : 400} at={n} size={66} color="#fff">{f < s - 4 ? `${c} studies` : 'steps a day'}</Tag>
      <S>{Array.from({length: c}, (_, i) => { const at = 4 + (i / 57) * (n + 12); const d = lerp(f, at, at + 9, -500, 0); return <g key={i} transform={`translate(${330 + (random('p' + i) - 0.5) * 46} ${1262 - i * 12.6 + d}) rotate(${(random('q' + i) - 0.5) * 5})`}><rect x={-190} y={-13} width={380} height={24} rx={5} fill={['#FFF6DE', '#fff', '#F0E2BC'][i % 3]} stroke={INK} strokeWidth={4} /><rect x={-190} y={-13} width={26} height={24} fill={SHIRT[i % 5]} stroke={INK} strokeWidth={4} /></g>; })}
        {f >= s - 4 && <g transform={`translate(785 860) scale(${sp(f, s - 4, 10)})`}><circle r={165} fill="#00000033" /><circle r={165} fill="none" stroke="#ffffff55" strokeWidth={54} /><circle r={165} fill="none" stroke={TEAL} strokeWidth={54} pathLength={1} strokeDasharray={`${lerp(f, m - 10, m + 12, 0.02, 0.88)} 1`} transform="rotate(-90)" /><text y={-4} textAnchor="middle" fontFamily="B8" fontSize={54} fill="#fff">most of</text><text y={54} textAnchor="middle" fontFamily="B8" fontSize={42} fill={YEL}>the benefit</text></g>}</S>
      <Huh mood={f > s ? 'laughing' : 'explaining'} x={830} y={1085} h={260} at={6} />
    </Stage>
  );
};

const Fine: React.FC = () => {
  const f = useCurrentFrame(); const no = cue('fine', 'nope'), w = cue('fine', 'walk'), mg = cue('fine', 'magic'); const X = f * 13.2, p0 = mg - 44;
  return (
    <Stage top="#6FCBFF" bottom="#2E8B57" light="#fff">
      <S><circle cx={860} cy={420} r={95} fill={YEL} stroke={INK} strokeWidth={9} />
        {[0, 1, 2, 3].map((i) => { const x = ((i * 420 - X * 0.35) % 1680 + 1680) % 1680 - 300; return <g key={i} transform={`translate(${x} 1040)`}><rect x={-20} y={-160} width={40} height={170} fill="#7A4E2B" {...stroke} /><circle cy={-240} r={125} fill={i % 2 ? '#3FAF63' : '#57C878'} {...stroke} /></g>; })}
        <rect x={-10} y={1040} width={1100} height={900} fill="#58B368" stroke={INK} strokeWidth={8} /><rect x={-10} y={1130} width={1100} height={170} fill="#E9D8AE" stroke={INK} strokeWidth={8} />
        {Array.from({length: 7}, (_, i) => { const x = ((i * 190 - X) % 1330 + 1330) % 1330 - 120; return <rect key={i} x={x} y={1208} width={80} height={12} rx={6} fill="#C5AF7C" />; })}
        {f > p0 && (() => { const x = 1180 - (f - p0) * 13.2; const snap = x < 470; return <g><rect x={x - 12} y={760} width={24} height={450} fill="#fff" {...stroke} /><rect x={x - 130} y={690} width={260} height={104} rx={18} fill={PINK} {...stroke} /><text x={x} y={762} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff">10,000</text>{snap && <text x={x + 10} y={650} textAnchor="middle" fontFamily="B8" fontSize={58} fill={INK}>*nothing happens*</text>}</g>; })()}
        <Walker x={450} y={1225} s={1.12} ph={f / 3.9} shirt={ORG} /></S>
      {f < w ? <><Head y={160} size={110}>10,000 = <span style={{color: YEL}}>bad?</span></Head><Stamp text="NOPE" x={540} y={560} at={no} size={130} /></> : <Head y={160} size={110} at={w} color={YEL}>walk all you want</Head>}
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const fa = cue('end', 'failed'), q = cue('end', 'quoting'), g = cue('end', 'gadget'), yr = cue('end', 'nineteen'); const sh = f > fa && f < fa + 16 ? Math.sin(f * 2.6) * 10 : 0; const up = lerp(f, q - 6, g + 4, 0, 1);
  return (
    <Stage top="#FF5C8A" bottom="#7A1545" light="#FFE3B8" rays>
      <S><g transform={`translate(${540 + sh - 270 * up} ${870}) scale(${1.02 - 0.36 * up})`}><Watch x={0} y={0} p={0.63} ring={f > fa ? RED : TEAL}><text y={2} textAnchor="middle" fontFamily="B8" fontSize={82} fill="#fff">6,312</text><text y={62} textAnchor="middle" fontFamily="B8" fontSize={46} fill={f > fa ? RED : '#9AA'}>{f > fa ? 'FAILED' : 'of 10,000'}</text></Watch></g>
        {up > 0 && <g transform={`translate(${(1 - up) * 700} 0)`}><Gadget x={760} y={940} s={1.15} turn={lin(f, q, yr + 20, 0, 360)} /></g>}
        {up > 0.6 && <g opacity={sp(f, g + 4)}><path d="M 600 520 H 960 Q 1000 520 1000 560 V 640 Q 1000 680 960 680 H 830 L 780 735 L 760 680 H 600 Q 560 680 560 640 V 560 Q 560 520 600 520 Z" fill={CREAM} {...stroke} /><text x={780} y={622} textAnchor="middle" fontFamily="B8" fontSize={66} fill={INK}>“10,000!”</text></g>}</S>
      <Head y={155} size={130} color={YEL} at={f < yr ? 0 : yr}>{f < yr ? 'your watch' : 'from 1965'}</Head>
      <Huh mood={f > g ? 'laughing' : 'shocked'} x={230} y={1140} h={290} at={fa} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook}, japan: {hue: ORG, C: Japan}, why: {hue: SKY, C: Why}, stuck: {hue: TEAL, C: Stuck}, harvard: {hue: RED, C: Harvard},
  result: {hue: SKY, C: Result}, flat: {hue: PINK, C: Flat}, review: {hue: ORG, C: Review}, fine: {hue: TEAL, C: Fine}, end: {hue: PINK, C: End},
};
