import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, Tag, sp, lerp, lin, label} from '../../stage';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Does water drain backwards in Australia? Sources: research.md.
// dir: -1 = counterclockwise on screen (seen from above), +1 = clockwise.
export const title = 'does water drain backwards in australia?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const pt = (a: number, r: number) => `${Math.cos(a) * r} ${Math.sin(a) * r}`;

/** Water seen from above spiralling into a drain. turn = accumulated angle (rad) of the slow outer water; the inside turns faster. */
const Swirl: React.FC<{r: number; dir: number; turn: number; amp?: number; hole?: number; seed?: string; n?: number}> = ({r, dir, turn, amp = 1, hole = 0.09, seed = 'w', n = 34}) => (
  <g>
    <circle r={r} fill="#2F9BE3" /><circle r={r * 0.78} fill="#2587D2" /><circle r={r * 0.54} fill="#1B70B8" /><circle r={r * 0.32} fill="#125594" />
    {Array.from({length: n}, (_, i) => {
      const life = (random(seed + i) + turn * 0.16) % 1; const q = 0.96 - life * 0.84; // drifts inward
      const a0 = random(seed + 'a' + i) * 6.283 + dir * turn * (0.55 + 0.5 / (q + 0.16));
      const span = (0.35 + 0.5 * random(seed + 'l' + i)) * amp;
      const P = Array.from({length: 9}, (_, k) => { const t = k / 8; return pt(a0 - dir * span * t, r * Math.min(0.97, q * (1 + 0.16 * t * amp))); });
      return <path key={i} d={'M ' + P.join(' L ')} fill="none" stroke={i % 3 ? '#BFE9FF' : '#fff'} strokeWidth={r * (0.012 + 0.018 * random(seed + 's' + i))} strokeLinecap="round" opacity={Math.sin(Math.PI * Math.min(1, life + 0.08)) * 0.9} />;
    })}
    <circle r={r * hole * 1.5} fill="#0C3C6C" /><circle r={r * hole} fill="#061A33" />
  </g>
);
const Turn: React.FC<{r: number; dir: number; color?: string; p?: number; w?: number}> = ({r, dir, color = YEL, p = 1, w = 18}) => {
  const a0 = -Math.PI / 2 - dir * 0.9, a1 = a0 + dir * 1.8 * p; const P = Array.from({length: 13}, (_, k) => pt(a0 + (a1 - a0) * k / 12, r));
  const [x, y] = [Math.cos(a1) * r, Math.sin(a1) * r]; const deg = (a1 * 180) / Math.PI + dir * 90;
  return p <= 0.02 ? null : <g strokeLinecap="round" strokeLinejoin="round"><path d={'M ' + P.join(' L ')} fill="none" stroke={INK} strokeWidth={w + 12} /><path d={'M ' + P.join(' L ')} fill="none" stroke={color} strokeWidth={w} />
    <path d="M -10 -34 L 46 0 L -10 34 Z" transform={`translate(${x} ${y}) rotate(${deg})`} fill={color} stroke={INK} strokeWidth={8} /></g>;
};
const Toilet: React.FC<{children: React.ReactNode}> = ({children}) => (
  <g>
    <rect x={-190} y={-470} width={380} height={170} rx={36} fill="#fff" stroke={INK} strokeWidth={9} /><rect x={-190} y={-342} width={380} height={42} rx={18} fill="#D3DCE8" /><circle cx={0} cy={-405} r={24} fill="#B9C6D6" stroke={INK} strokeWidth={6} />
    <path d="M -215 -40 C -215 -260 -150 -310 0 -310 C 150 -310 215 -260 215 -40 C 215 190 120 300 0 300 C -120 300 -215 190 -215 -40 Z" fill="#fff" stroke={INK} strokeWidth={10} />
    <path d="M -178 -40 C -178 -215 -120 -262 0 -262 C 120 -262 178 -215 178 -40 C 178 160 95 256 0 256 C -95 256 -178 160 -178 -40 Z" fill="#D9E3EE" stroke={INK} strokeWidth={6} />
    {children}
  </g>
);

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const two = cue('hook', 'two');
  return (
    <Stage top="#19B5C9" bottom="#0B3F6B" light="#D8FFFF">
      <Head y={150} size={150} color={YEL} at={-30}>BACKWARDS?</Head>
      <S>
        {[[285, -1], [795, 1]].map(([x, d], i) => <g key={i} transform={`translate(${x} 850) scale(1.08)`}><Toilet><Swirl r={160} dir={d} turn={1 + f / 13} seed={'h' + i} /><Turn r={205} dir={d} w={16} color={i ? PINK : YEL} p={lin(f, 6, 22, 0.5, 1)} /></Toilet></g>)}
      </S>
      <Pill text="USA" x={285} y={1235} at={-20} bg={CREAM} color={INK} size={60} /><Pill text="AUSTRALIA" x={795} y={1235} at={-20} bg={PINK} size={60} />
      <Stamp text="LAB TESTED ×2" x={540} y={850} at={two} size={96} color="#D9285F" />
    </Stage>
  );
};

const LAND = ['M -120 -190 Q -40 -250 40 -210 Q 90 -150 30 -110 Q -20 -60 -80 -90 Q -150 -120 -120 -190 Z', 'M -30 -20 Q 60 -50 90 30 Q 70 130 10 180 Q -40 110 -50 50 Z', 'M 180 -160 Q 280 -200 330 -120 Q 340 -40 260 -20 Q 180 -50 170 -100 Z', 'M 210 90 Q 300 60 320 130 Q 290 190 220 170 Z'];
/** Earth from the side: land slides left to right (it spins toward the east). */
const Globe: React.FC<{r: number; f: number}> = ({r, f}) => (
  <g>
    <circle r={r * 1.07} fill="#7FD0FF" opacity={0.25} /><circle r={r} fill="#2F8FE6" />
    <clipPath id="gl"><circle r={r} /></clipPath>
    <g clipPath="url(#gl)">{[-2, -1, 0, 1].map((k) => <g key={k} transform={`translate(${((f * 3.2) % 520) + k * 520} 0) scale(${r / 300})`}>{LAND.map((d, i) => <path key={i} d={d} fill="#47B36B" stroke={INK} strokeWidth={5} />)}</g>)}
      <ellipse cx={r * 0.45} cy={0} rx={r * 0.95} ry={r * 1.3} fill="none" stroke="#04122E" strokeWidth={r * 0.55} opacity={0.18} /></g>
    <circle r={r} fill="none" stroke={INK} strokeWidth={9} /><path d={`M ${-r} 0 Q 0 ${r * 0.16} ${r} 0`} fill="none" stroke="#fff" strokeWidth={5} strokeDasharray="18 14" opacity={0.8} />
  </g>
);
const Idea: React.FC = () => {
  const f = useCurrentFrame(); const go = cue('idea', 'moving'), dr = cue('idea', 'drift'), name = cue('idea', 'coriolis');
  const p = lin(f, go, dr + 26, 0, 1); const R = 370;
  const path = (s: number, t: number): [number, number] => [-190 * t * t, s * (-R * 0.86 + R * 0.72 * t)]; // both halves bend west (left)
  return (
    <Stage top="#0A0F33" bottom="#1D2D7A" light="#8FB4FF">
      <Stars n={80} />
      <S><g transform="translate(540 850)"><Globe r={R} f={f} />
        {[1, -1].map((s) => { const pts = Array.from({length: 14}, (_, k) => path(s, (k / 13) * p)); const e = pts[13]; return <g key={s}>
          <line x1={0} y1={-s * R * 0.86} x2={0} y2={-s * R * 0.14} stroke="#fff" strokeWidth={8} strokeDasharray="4 18" strokeLinecap="round" opacity={lin(f, go, go + 8, 0, 0.9)} />
          {p > 0 && <><path d={'M ' + pts.map((q) => q.join(' ')).join(' L ')} fill="none" stroke={INK} strokeWidth={28} strokeLinecap="round" /><path d={'M ' + pts.map((q) => q.join(' ')).join(' L ')} fill="none" stroke={YEL} strokeWidth={16} strokeLinecap="round" /><circle cx={e[0]} cy={e[1]} r={26} fill={PINK} stroke={INK} strokeWidth={8} /></>}</g>; })}
      </g></S>
      <Head y={160} size={110} at={0}>{f < name - 4 ? 'Earth spins…' : <span style={{color: YEL}}>CORIOLIS</span>}</Head>
      <Pill text="aimed straight" x={810} y={470} at={go} bg={CREAM} color={INK} size={42} /><Pill text="drifts sideways" x={235} y={1300} at={dr} bg={PINK} size={50} />
      <Huh mood="thinking" x={890} y={1130} h={270} at={4} />
    </Stage>
  );
};

/** Storm from above: cloud puffs on trailing spiral arms, clear eye. */
const Storm: React.FC<{r: number; dir: number; f: number; seed: string}> = ({r, dir, f, seed}) => (
  <g transform={`rotate(${dir * f * 2.1})`}>
    <circle r={r * 0.72} fill="#fff" opacity={0.28} /><circle r={r * 0.46} fill="#fff" opacity={0.5} />
    {Array.from({length: 150}, (_, i) => { const t = random(seed + i) ** 0.8; const a = (i % 3) * 2.094 - dir * t * 3.7 + (random(seed + 'j' + i) - 0.5) * 0.5; const q = r * (0.15 + t * 0.85); return <circle key={i} cx={Math.cos(a) * q} cy={Math.sin(a) * q} r={r * (0.1 - t * 0.055)} fill={['#fff', '#E6EEF9', '#CDDCEE'][i % 3]} opacity={0.95 - t * 0.35} />; })}
    <circle r={r * 0.085} fill="#1D5C99" stroke="#8FB3D6" strokeWidth={5} />
  </g>
);
const StormScene: React.FC = () => {
  const f = useCurrentFrame(); const n = cue('storm', 'counterclockwise'), s = cue('storm', 'clockwise');
  return (
    <Stage top="#1B6FB5" bottom="#0E3F73" light="#BFE6FF">
      <S>
        <line x1={0} x2={1080} y1={775} y2={775} stroke="#fff" strokeWidth={7} strokeDasharray="30 20" opacity={0.8} />
        <g transform={`translate(540 460) scale(${sp(f, 2, 14)})`}><Storm r={270} dir={-1} f={f} seed="n" />{f >= n && <Turn r={300} dir={-1} p={lin(f, n, n + 14, 0, 1)} />}</g>
        <g transform={`translate(540 1100) scale(${sp(f, 8, 14)})`}><Storm r={270} dir={1} f={f} seed="s" />{f >= s && <Turn r={300} dir={1} color={PINK} p={lin(f, s, s + 14, 0, 1)} />}</g>
      </S>
      <Tag x={150} y={735} size={42} color="#fff">EQUATOR</Tag>
      <Pill text="NORTH ↺" x={205} y={250} at={n} bg={YEL} color={INK} size={52} /><Pill text="SOUTH ↻" x={205} y={1350} at={s} bg={PINK} size={52} />
      <Pill text="seen from above" x={880} y={1385} at={10} bg={INK} size={36} />
    </Stage>
  );
};

const Tiny: React.FC = () => {
  const f = useCurrentFrame(); const sink = cue('tiny', 'sink'), ten = cue('tiny', 'ten'), g = cue('tiny', 'gravity');
  const z = lerp(f, sink - 10, sink + 10, 0, 1); const mag = sp(f, ten, 13);
  return (
    <Stage top={z < 0.5 ? '#1B6FB5' : '#F0A24B'} bottom={z < 0.5 ? '#0E3F73' : '#93401A'} light="#FFF1C9">
      {z < 1 && <S><g opacity={1 - z} transform={`translate(540 800) scale(${1 - 0.95 * z})`}><Storm r={470} dir={-1} f={f} seed="b" /><g stroke={YEL} strokeWidth={12} strokeLinecap="round"><line x1={-470} x2={470} y1={520} y2={520} /><line x1={-470} x2={-470} y1={490} y2={550} /><line x1={470} x2={470} y1={490} y2={550} /></g></g></S>}
      {z < 0.4 ? <Head y={165} size={110}><span style={{color: YEL}}>100s</span> of miles</Head> : <Head y={165} size={118} at={ten} color={YEL}>10,000,000×</Head>}
      {z > 0.4 && <Tag x={540} y={330} at={ten + 8} size={64} color="#fff">weaker than gravity</Tag>}
      {z > 0 && <S><g opacity={z}>
        <path d="M 90 780 H 990 V 850 H 900 Q 860 1130 600 1150 H 480 Q 220 1130 180 850 H 90 Z" fill="#fff" stroke={INK} strokeWidth={10} />
        <path d="M 222 880 H 858 Q 810 1090 595 1104 H 485 Q 270 1090 222 880 Z" fill="#3FA9EA" stroke={INK} strokeWidth={6} /><path d={`M 222 880 ${Array.from({length: 10}, (_, i) => `q 16 ${Math.sin(f / 5 + i) * 9} 32 0 t 31.6 0`).join(' ')}`} fill="none" stroke="#fff" strokeWidth={7} />
        <rect x={500} y={1150} width={80} height={130} fill="#C9D4E0" stroke={INK} strokeWidth={8} />
        <path d="M 690 780 V 600 Q 690 530 610 530 Q 545 530 545 600 V 640" fill="none" stroke={INK} strokeWidth={62} /><path d="M 690 780 V 600 Q 690 530 610 530 Q 545 530 545 600 V 630" fill="none" stroke="#C9D4E0" strokeWidth={44} />
        <g transform={`translate(440 ${890 + lerp(f, g - 6, g + 8, -40, 0)}) scale(${sp(f, sink + 14)})`}><path d="M -36 -10 H 36 V 110 H 78 L 0 200 L -78 110 H -36 Z" fill={RED} stroke={INK} strokeWidth={9} strokeLinejoin="round" /></g>
        <circle cx={690} cy={960} r={5} fill={YEL} />
        {mag > 0.02 && <g transform={`translate(800 1080) scale(${mag})`}><line x1={-100} y1={-105} x2={-30} y2={-40} stroke={INK} strokeWidth={5} strokeDasharray="8 8" /><line x1={105} y1={105} x2={185} y2={185} stroke={INK} strokeWidth={46} strokeLinecap="round" /><line x1={105} y1={105} x2={180} y2={180} stroke={ORG} strokeWidth={26} strokeLinecap="round" /><circle r={145} fill="#DFF5FF" stroke={INK} strokeWidth={14} /><path d="M -46 -9 H 12 V -28 L 52 0 L 12 28 V 9 H -46 Z" fill={YEL} stroke={INK} strokeWidth={7} strokeLinejoin="round" transform={`translate(${Math.sin(f / 5) * 4} 0)`} /></g>}
      </g></S>}
      {z > 0.4 && <><Pill text="gravity" x={270} y={1260} at={sink + 16} bg={RED} size={50} /><Pill text="Coriolis" x={770} y={1320} at={ten + 6} bg={YEL} color={INK} size={46} /></>}
    </Stage>
  );
};

const Jets: React.FC = () => {
  const f = useCurrentFrame(); const jets = cue('jets', 'jets'), aim = cue('jets', 'aim'), sw = cue('jets', 'swirls'), any = cue('jets', 'any');
  const flip = lin(f, aim, aim + 12, -1, 1); const dir = f < sw - 6 ? -1 : 1; const turn = f < sw - 6 ? 2 + f / 11 : 1 + (f - sw + 6) / 11; const amp = f < aim ? 1 : f < sw - 6 ? lin(f, aim, sw - 6, 1, 0.15) : lin(f, sw - 6, sw + 12, 0.15, 1);
  return (
    <Stage top="#8A4DFF" bottom="#35127A" light="#F0D9FF" rays>
      <Head y={160} size={125} at={0}>it's the <span style={{color: YEL}}>JETS</span></Head>
      <S><g transform="translate(540 955) scale(1.3)"><Toilet><Swirl r={158} dir={dir} turn={turn} amp={amp} />
        {f >= jets - 4 && Array.from({length: 8}, (_, i) => { const a = (i / 8) * 6.283 + 0.3; const k = sp(f, jets - 4 + i, 12); const flow = (f * 5) % 26; return (
          <g key={i} transform={`rotate(${(a * 180) / Math.PI}) translate(164 0) scale(${k}) rotate(${-flip * 68})`}><rect x={-6} y={-13} width={26} height={26} rx={7} fill={PINK} stroke={INK} strokeWidth={5} /><g transform="rotate(180)"><path d="M 8 -8 H 40 V -17 L 66 0 L 40 17 V 8 H 8 Z" transform={`translate(${flow * 0.3} 0)`} fill="#E9FAFF" stroke={INK} strokeWidth={5} strokeLinejoin="round" /></g></g>); })}
      </Toilet></g></S>
      {f >= sw && <S><g transform="translate(540 955)"><Turn r={330} dir={1} color={PINK} p={lin(f, sw, sw + 12, 0, 1)} w={22} /></g></S>}
      <Pill text="any country 🌍" x={400} y={1385} at={any} bg={CREAM} color={INK} size={58} />
      <Huh mood={f > sw ? 'laughing' : 'curious'} x={930} y={1160} h={260} at={3} />
    </Stage>
  );
};

const Tank: React.FC<{r: number; children?: React.ReactNode}> = ({r, children}) => (
  <g><circle r={r + 44} fill="#5D6B80" stroke={INK} strokeWidth={10} /><circle r={r + 22} fill="#8FA0B8" />{Array.from({length: 12}, (_, i) => <circle key={i} cx={Math.cos(i * 0.5236) * (r + 32)} cy={Math.sin(i * 0.5236) * (r + 32)} r={7} fill={INK} />)}{children}<circle r={r} fill="none" stroke={INK} strokeWidth={8} /></g>
);
/** Shapiro stand-in: lab coat and glasses; beard 0..1 grows while he waits. */
const Scientist: React.FC<{x: number; y: number; glum?: boolean; beard?: number; s?: number}> = ({x, y, glum, beard = 0, s = 1.05}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
          <path d="M -105 60 L -86 -70 Q 0 -120 86 -70 L 105 60 Z" fill="#fff" /><path d="M -26 -92 L 0 -20 L 26 -92 Z" fill="#8FB8E8" /><path d="M 0 -78 L 12 -20 L 0 -2 L -12 -20 Z" fill={RED} strokeWidth={5} />
          <ellipse cx={0} cy={-185} rx={80} ry={92} fill="#F3BF95" /><path d="M -82 -190 Q -96 -290 0 -286 Q 96 -290 82 -190 Q 60 -240 0 -238 Q -60 -240 -82 -190 Z" fill="#7B7F8C" />
          <circle cx={-32} cy={-182} r={25} fill="#ffffffaa" /><circle cx={32} cy={-182} r={25} fill="#ffffffaa" /><line x1={-7} x2={7} y1={-182} y2={-182} /><circle cx={-28} cy={-180} r={8} fill={INK} stroke="none" /><circle cx={36} cy={-180} r={8} fill={INK} stroke="none" /><path d={glum ? 'M -20 -128 H 24' : 'M -24 -134 Q 4 -108 30 -134'} fill="none" strokeLinecap="round" />
          {beard > 0.02 && <path d={`M -70 -150 Q -40 -128 0 -128 Q 40 -128 70 -150 Q 74 ${-90 + 170 * beard} 0 ${-88 + 300 * beard} Q -74 ${-90 + 170 * beard} -70 -150 Z`} fill="#A9ADB8" />}
  </g>
);
const TankScene: React.FC = () => {
  const f = useCurrentFrame(); const yr = cue('tank', 'nineteen'), fill = cue('tank', 'filled'), cov = cue('tank', 'covered'), w = cue('tank', 'waited'); const end = timing.find((t) => t.id === 'tank')!.dur * 30;
  const h = lin(f, w, end, 0, 24); const lvl = lerp(f, fill, cov, 0, 1); const lid = lerp(f, cov - 4, cov + 10, 0, 1); const night = h > 6 && h < 18;
  return (
    <Stage top="#3C5A78" bottom="#1A2A3D" light="#FFE6B0" floor={1200}>
      {f < yr ? <Head y={150} size={84}>one <span style={{color: YEL}}>stubborn</span> scientist</Head> : <Head y={160} size={120} color={YEL} at={yr}>1962 · MIT</Head>}
      <S>
        <g><rect x={95} y={360} width={260} height={270} rx={14} fill={night ? '#0B1236' : '#8FD3FF'} stroke={INK} strokeWidth={10} />{night ? <circle cx={250} cy={460} r={42} fill="#F4F1D0" /> : <circle cx={190} cy={460} r={48} fill={YEL} />}<line x1={225} x2={225} y1={360} y2={630} stroke={INK} strokeWidth={8} /></g>
        <g transform="translate(800 495)"><circle r={135} fill={CREAM} stroke={INK} strokeWidth={11} />{Array.from({length: 12}, (_, i) => <line key={i} x1={0} x2={0} y1={-118} y2={-98} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30})`} />)}<line x1={0} y1={0} x2={0} y2={-62} stroke={INK} strokeWidth={13} strokeLinecap="round" transform={`rotate(${h * 30})`} /><line x1={0} y1={0} x2={0} y2={-94} stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${h * 360})`} /></g>
        <Scientist x={600 + 700 * lerp(f, w - 4, w + 10, 0, 1)} y={880 + Math.sin(f / 7) * 5} glum={f < yr} />
        {/* six-foot tank from a low side angle */}
        <path d="M 130 950 V 1120 A 410 105 0 0 0 950 1120 V 950" fill="#70829B" stroke={INK} strokeWidth={10} /><ellipse cx={540} cy={950} rx={410} ry={105} fill="#41526A" stroke={INK} strokeWidth={10} />
        <ellipse cx={540} cy={1000 - 34 * lvl} rx={380 + 8 * lvl} ry={84 + 6 * lvl} fill="#3FA9EA" opacity={Math.min(1, lvl * 4)} />
        {f > fill && f < cov && <path d="M 405 800 V 965" fill="none" stroke="#7CCBF7" strokeWidth={34} strokeLinecap="round" />}
        {f >= yr && f < cov + 8 && <g transform={`translate(0 ${-300 * (1 - lerp(f, yr, yr + 12, 0, 1)) - 300 * lerp(f, cov, cov + 8, 0, 1)})`} opacity={lerp(f, yr, yr + 6, 0, 1)}><path d="M -20 725 H 360 Q 405 725 405 780 V 800" fill="none" stroke={INK} strokeWidth={66} /><path d="M -20 725 H 360 Q 405 725 405 780 V 794" fill="none" stroke="#C5D0DE" strokeWidth={46} /></g>}
        {lid > 0 && <g transform={`translate(0 ${-330 * (1 - lid)})`} opacity={Math.min(1, lid * 3)}><ellipse cx={540} cy={944} rx={418} ry={108} fill="#E7F3FF" opacity={0.72} stroke={INK} strokeWidth={9} /><path d="M 330 905 Q 520 870 700 890" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" /></g>}
        <g stroke={YEL} strokeWidth={10} strokeLinecap="round" opacity={sp(f, fill)}><line x1={130} x2={950} y1={1290} y2={1290} /><line x1={130} x2={130} y1={1265} y2={1315} /><line x1={950} x2={950} y1={1265} y2={1315} /></g>
      </S>
      <Tag x={540} y={1350} at={fill} size={56}>6 feet</Tag>
      {f >= w && <div style={{position: 'absolute', left: 640, top: 660, width: 320, textAlign: 'center', ...label(82, YEL)}}>{Math.round(h)} h</div>}
      <Huh mood="thinking" x={910} y={1140} h={270} at={w} />
    </Stage>
  );
};

/** Top view of the big tank with the small cross-shaped float over the drain. */
const TopTank: React.FC<{dir: number; turn: number; x: number; y: number; r: number; seed: string; amp: number}> = ({dir, turn, x, y, r, seed, amp}) => (
  <g transform={`translate(${x} ${y})`}><Tank r={r}><Swirl r={r} dir={dir} turn={turn} amp={amp} hole={0.05} seed={seed} n={amp < 0.05 ? 0 : 34} /><g transform={`rotate(${(dir * turn * 3.2 * 180) / Math.PI})`}><rect x={-r * 0.2} y={-r * 0.03} width={r * 0.4} height={r * 0.06} fill={YEL} stroke={INK} strokeWidth={6} /><rect x={-r * 0.03} y={-r * 0.2} width={r * 0.06} height={r * 0.4} fill={ORG} stroke={INK} strokeWidth={6} /></g></Tank></g>
);
const Plug: React.FC = () => {
  const f = useCurrentFrame(); const tw = cue('plug', 'twelve'), slow = cue('plug', 'slowly'), cc = cue('plug', 'counterclockwise');
  const s = Math.max(0, f - slow); const turn = (s * s) / 1500; const amp = lin(f, slow, slow + 30, 0, 1); const min = Math.round(lin(f, tw - 16, slow, 0, 12));
  return (
    <Stage top="#0D3B5E" bottom="#061C30" light="#9ED8FF">
      <S><TopTank dir={-1} turn={turn} x={540} y={820} r={385} seed="p" amp={amp} />{f >= cc && <g transform="translate(540 820)"><Turn r={480} dir={-1} p={lin(f, cc, cc + 12, 0, 1)} w={24} /></g>}</S>
      {f < cc ? <Head y={155} size={110} at={0}>{f < tw - 16 ? 'plug pulled' : f < slow ? <span>{min} min… <span style={{color: PINK}}>nothing</span></span> : <span style={{color: YEL}}>wait…</span>}</Head> : <Head y={155} size={86} color={YEL} at={cc}>COUNTERCLOCKWISE</Head>}
      <Huh mood={f > slow ? 'shocked' : 'thinking'} x={900} y={1190} h={250} at={2} />
      <Pill text="MIT tank, from above" x={330} y={1390} at={4} bg={INK} size={42} />
    </Stage>
  );
};
const Sydney: React.FC = () => {
  const f = useCurrentFrame(); const syd = cue('sydney', 'sydney'), cw = cue('sydney', 'clockwise'); const t0 = cue('sydney', 'tried'); const s = Math.max(0, f - t0); const turn = Math.min(s * s, 1600) / 1500 + Math.max(0, s - 40) * 0.05;
  return (
    <Stage top="#F26B4E" bottom="#6B1D3A" light="#FFE1A8">
      <S>
        <g opacity={sp(f, 2)}><TopTank dir={-1} turn={2 + f / 22} x={250} y={500} r={150} seed="p" amp={1} /><g transform="translate(250 500)"><Turn r={215} dir={-1} w={14} /></g></g>
        <TopTank dir={1} turn={turn} x={600} y={990} r={300} seed="q" amp={lin(f, t0, t0 + 25, 0, 1)} />{f >= cw && <g transform="translate(600 990)"><Turn r={385} dir={1} color={PINK} p={lin(f, cw, cw + 12, 0, 1)} w={24} /></g>}
      </S>
      <Pill text="MIT 1962" x={250} y={735} at={2} bg={YEL} color={INK} size={42} />
      <div style={{position: 'absolute', left: 470, top: 190, width: 560, textAlign: 'center', transform: `scale(${sp(f, syd)})`, ...label(120)}}>SYDNEY<br /><span style={{color: YEL}}>1965</span></div>
      <Stamp text="CLOCKWISE" x={600} y={1340} at={cw} size={92} rot={-5} />
      <Huh mood="shocked" x={130} y={1080} h={250} at={cw} />
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const yes = cue('end', 'yes'), wait = cue('end', 'wait'), fl = cue('end', 'toilet'); const w = f >= wait - 8; const go = f > fl + 8 ? (f - fl - 8) / 9 : 0;
  const hr = Math.round(lin(f, wait - 6, fl + 26, 1, 999)); const g = lerp(f, wait - 8, wait + 4, 0, 1);
  return (
    <Stage top="#19B5C9" bottom="#0B3F6B" light="#D8FFFF" rays floor={1240}>
      {!w ? <Head y={165} size={140} color={YEL} at={yes}>TECHNICALLY</Head> : <Head y={165} size={130} at={wait - 8}>hour <span style={{color: YEL}}>{hr}</span></Head>}
      <S>
        <Scientist x={-200 + 460 * g} y={1180} beard={lin(f, wait, fl + 24, 0, 1)} glum={w} s={1.25} />
        <g transform={`translate(${440 + 270 * g} ${965 - 10 * g}) scale(${1.18 - 0.16 * g})`}><Toilet><Swirl r={158} dir={1} turn={1 + go} amp={!w ? 0.9 : go ? 1 : 0.02} n={!w || go ? 34 : 0} /></Toilet></g>
      </S>
      {!w && <Huh mood="curious" x={890} y={940} h={360} at={4} />}
      <Pill text="your toilet doesn't care" x={715} y={1375} at={fl} bg={PINK} size={48} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: TEAL, C: Hook}, idea: {hue: SKY, C: Idea}, storm: {hue: SKY, C: StormScene}, tiny: {hue: ORG, C: Tiny}, jets: {hue: PINK, C: Jets},
  tank: {hue: SKY, C: TankScene}, plug: {hue: SKY, C: Plug}, sydney: {hue: ORG, C: Sydney}, end: {hue: TEAL, C: End},
};
