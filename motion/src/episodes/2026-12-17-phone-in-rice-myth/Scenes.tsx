import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'does rice save a wet phone?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const RICE = '#F7F1DF', BOWL = '#E85D4A', WATER = '#5FB8FF', BOARD = '#2E9E6A', RUST = '#B5652B', PURPLE = '#9B5CFF', GREEN = '#5BC27A', SCREEN = '#3B4BA8';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const T: React.FC<{x: number; y: number; size?: number; children: React.ReactNode; o?: number; color?: string; anchor?: 'middle' | 'start' | 'end'}> = ({x, y, size = 60, children, o = 1, color = '#fff', anchor = 'middle'}) => (
  <text x={x} y={y} fontSize={size} textAnchor={anchor} fontFamily="B8" fill={color} stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={o}>{children}</text>
);

/* ---------- the phone: origin = centre, 300 x 600 at s=1 ---------- */
const Phone: React.FC<{x: number; y: number; s?: number; rot?: number; off?: boolean; wet?: number; f: number; face?: 'sad' | 'ok' | 'video'}> = ({x, y, s = 1, rot = 0, off, wet = 0, f, face = 'sad'}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-300} width={300} height={600} rx={46} fill="#2B2B45" stroke={INK} strokeWidth={10} />
    <rect x={-128} y={-270} width={256} height={540} rx={30} fill={off ? '#111122' : SCREEN} />
    <rect x={-40} y={-262} width={80} height={18} rx={9} fill={INK} />
    {/* speaker grille + port at the bottom edge */}
    {[-60, -45, -30, 30, 45, 60].map((dx) => <circle key={dx} cx={dx} cy={286} r={4} fill="#9AA0C0" />)}
    <rect x={-18} y={281} width={36} height={12} rx={6} fill="#9AA0C0" />
    {!off && face !== 'video' && (
      <g>
        <circle cx={-50} cy={-40} r={16} fill="#fff" />
        <circle cx={50} cy={-40} r={16} fill="#fff" />
        {face === 'sad'
          ? <path d="M-55,60 Q0,20 55,60" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />
          : <path d="M-55,30 Q0,80 55,30" stroke="#fff" strokeWidth={12} fill="none" strokeLinecap="round" />}
        {face === 'sad' && <path d={`M58,${-20 + ((f * 2) % 60)} q10,18 0,26 q-10,-8 0,-26`} fill={WATER} />}
      </g>
    )}
    {!off && face === 'video' && (
      <g>
        <rect x={-110} y={-150} width={220} height={140} rx={14} fill="#000" />
        <path d="M-20,-110 L30,-80 L-20,-50 Z" fill="#fff" />
        {Array.from({length: 7}).map((_, i) => <rect key={i} x={-105 + i * 32} y={40 - Math.abs(Math.sin(f / 3 + i)) * 70} width={20} height={10 + Math.abs(Math.sin(f / 3 + i)) * 70} rx={6} fill={TEAL} />)}
      </g>
    )}
    {off && <g><circle cx={0} cy={0} r={46} fill="none" stroke="#666688" strokeWidth={12} /><rect x={-7} y={-62} width={14} height={60} rx={7} fill="#666688" /></g>}
    {wet > 0 && [[-110, -200], [90, -120], [-80, 150], [110, 210], [0, -280]].map(([dx, dy], i) => (
      <path key={i} d={`M${dx},${dy + Math.sin(f / 5 + i) * 4} q14,24 0,34 q-14,-10 0,-34`} fill={WATER} stroke={INK} strokeWidth={4} opacity={wet} />
    ))}
  </g>
);

/* ---------- a bowl of rice; origin = rim centre ---------- */
const Bowl: React.FC<{x: number; y: number; s?: number; f: number}> = ({x, y, s = 1, f}) => {
  const grains: React.ReactNode[] = [];
  for (let i = 0; i < 34; i++) {
    const gx = -230 + ((i * 53) % 460), gy = -40 + ((i * 37) % 60) - 20;
    grains.push(<ellipse key={i} cx={gx} cy={gy} rx={14} ry={7} fill={RICE} stroke="#CFC6AE" strokeWidth={2} transform={`rotate(${(i * 47) % 180} ${gx} ${gy})`} />);
  }
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={-20} rx={270} ry={70} fill={RICE} stroke={INK} strokeWidth={8} />
      {grains}
      <path d="M-280,0 Q-260,240 0,250 Q260,240 280,0 Z" fill={BOWL} stroke={INK} strokeWidth={10} />
      <path d="M-200,60 Q-180,150 -100,190" stroke="#ffffff66" strokeWidth={14} fill="none" strokeLinecap="round" />
      <rect x={-6} y={-90} width={0} height={0} opacity={f * 0} />
    </g>
  );
};

/* ---------- 1. hook: phone sinking into rice, then plain air wins ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const sink = interpolate(f, [0, 50], [0, 260], {...clamp, easing: ease});
  const pop = interpolate(f, [58, 80], [0, 1], {...clamp, easing: ease});
  const py = 700 + sink - pop * 420;
  return (
    <AbsoluteFill>
      {f < 58 ? <Slam words={['RICE?', 'NOPE']} at={-7} y={130} size={170} gap={8} /> : <Big y={140} size={112} at={58}>plain air wins 💨</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <defs><clipPath id="hookclip"><rect x={0} y={0} width={1080} height={1080 - (1 - pop) * 0 + pop * 400} /></clipPath></defs>
        <g clipPath={pop < 0.05 ? 'url(#hookclip)' : undefined}>
          <Phone x={540} y={py} s={0.75} rot={Math.sin(f / 4) * 6 * (1 - pop)} wet={1} f={f} face={pop > 0.5 ? 'ok' : 'sad'} />
        </g>
        <g opacity={1 - pop}><Bowl x={540} y={1090} s={1.05} f={f} /></g>
        {pop > 0 && Array.from({length: 5}).map((_, i) => {
          const t = ((f + i * 7) % 35) / 35;
          return <path key={i} d={`M${100 + t * 260},${420 + i * 130} q60,-30 120,0 t120,0`} stroke={SKY} strokeWidth={12} fill="none" strokeLinecap="round" opacity={pop * (1 - t)} />;
        })}
        {f < 58 && <T x={540} y={1400} size={58} color={RICE}>bowl of rice</T>}
      </svg>
      <Huh mood="shocked" x={880} y={520} h={210} at={20} />
    </AbsoluteFill>
  );
};

/* ---------- 2. the myth: sink drop, bury in rice overnight, pray ---------- */
const Myth: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [0, 30], [380, 860], {...clamp, easing: Easing2});
  const night = f >= 90;
  const bury = interpolate(f, [52, 86], [0, 1], {...clamp, easing: ease});
  const moon = spring({frame: f - 92, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      {night && <AbsoluteFill style={{background: `rgba(10,10,40,${0.55 * Math.min(1, (f - 90) / 8)})`}} />}
      {!night ? <Big y={140} size={104} color="#fff">the rice trick 🍚</Big> : <Slam words={['AND', 'PRAY', '🙏']} at={90} y={130} size={150} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {f < 52 && (
          <g>
            {/* sink */}
            <path d="M160,880 L920,880 L860,1200 Q540,1260 220,1200 Z" fill="#C9D3E6" stroke={INK} strokeWidth={10} />
            <ellipse cx={540} cy={890} rx={360} ry={40} fill={WATER} stroke={INK} strokeWidth={8} />
            <rect x={500} y={600} width={80} height={200} rx={20} fill="#9AA6BD" stroke={INK} strokeWidth={8} />
            <Phone x={540} y={drop} s={0.42} rot={f * 9} f={f} />
            {f > 26 && Array.from({length: 8}).map((_, i) => {
              const t = Math.min(1, (f - 26) / 20);
              const a = (i / 8) * Math.PI;
              return <circle key={i} cx={540 + Math.cos(a) * 220 * t * (i % 2 ? 1 : -1)} cy={880 - Math.sin(a) * 200 * t + 160 * t * t} r={14} fill={WATER} stroke={INK} strokeWidth={4} opacity={1 - t} />;
            })}
          </g>
        )}
        {f >= 52 && (
          <g>
            <clipPath id="mythclip"><rect x={0} y={0} width={1080} height={1060} /></clipPath>
            <g clipPath="url(#mythclip)"><Phone x={540} y={760 + bury * 300} s={0.55} wet={1} f={f} /></g>
            <Bowl x={540} y={1070} s={1.0} f={f} />
            {night && (
              <g transform={`translate(840 470) scale(${moon})`}>
                <circle r={90} fill={YEL} stroke={INK} strokeWidth={8} />
                <circle cx={40} cy={-30} r={80} fill="#1A1A44" />
              </g>
            )}
            {night && Array.from({length: 7}).map((_, i) => (
              <T key={i} x={120 + i * 140} y={560 + ((i * 97) % 160)} size={40} color={YEL} o={0.5 + 0.5 * Math.sin(f / 5 + i)}>✦</T>
            ))}
            {night && <T x={540} y={1400} size={60} color={RICE}>all night...</T>}
          </g>
        )}
      </svg>
      {night && <Huh mood="thinking" x={210} y={560} h={220} at={100} />}
    </AbsoluteFill>
  );
};
function Easing2(t: number) { return t * t; }

/* ---------- 3. the help page says don't; rice bits get in the port ---------- */
const Apple: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = f >= 150;
  return (
    <AbsoluteFill>
      <Big y={140} size={96} color="#fff">2024 help page 📄</Big>
      {!zoom && <SwapCards before="bury it in rice" after="DON'T." label="the phone maker:" at={20} y={420} />}
      {zoom && (
        <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
          {/* big close-up of the bottom edge + port */}
          <g transform={`translate(540 860) scale(${interpolate(f, [150, 175], [0.6, 1], {...clamp, easing: ease})})`}>
            <rect x={-440} y={-240} width={880} height={300} rx={60} fill="#2B2B45" stroke={INK} strokeWidth={12} />
            <rect x={-110} y={-60} width={220} height={70} rx={35} fill="#0C0C18" stroke="#9AA0C0" strokeWidth={8} />
            {[-330, -290, -250, 250, 290, 330].map((dx) => <circle key={dx} cx={dx} cy={-25} r={14} fill="#9AA0C0" />)}
            {Array.from({length: 9}).map((_, i) => {
              const t = Math.min(1, Math.max(0, (f - 165 - i * 6) / 22));
              const sx = -300 + i * 75, sy = 320;
              return <ellipse key={i} cx={sx + (-sx + (i - 4) * 18) * t} cy={sy + (-30 - sy) * t} rx={22} ry={11} fill={RICE} stroke={INK} strokeWidth={4} transform={`rotate(${i * 40 + f * 4} ${sx + (-sx + (i - 4) * 18) * t} ${sy + (-30 - sy) * t})`} />;
            })}
          </g>
          {f > 200 && <T x={540} y={1260} size={70} color={RED}>tiny bits get IN</T>}
        </svg>
      )}
      <Huh mood="curious" x={900} y={1040} h={200} at={60} />
    </AbsoluteFill>
  );
};

/* ---------- 4. the 2014 sponge test ---------- */
const Test: React.FC = () => {
  const f = useCurrentFrame();
  const labels = ['air', 'silica', 'cat litter', 'couscous', 'rice'];
  const day = interpolate(f, [130, 250], [0, 24], clamp);
  return (
    <AbsoluteFill>
      <Big y={140} size={104}>2014: the test 🧪</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* soaked sponges dropping into 5 trays */}
        {labels.map((l, i) => {
          const at = 20 + i * 14;
          const s = spring({frame: f - at, fps: FPS, config: {damping: 9}});
          const x = 140 + i * 200;
          return (
            <g key={l}>
              <rect x={x - 85} y={820} width={170} height={110} rx={18} fill={i === 0 ? '#ffffff22' : i === 4 ? RICE : i === 2 ? '#B9A88A' : i === 1 ? '#DDEFFF' : '#E8C77A'} stroke={INK} strokeWidth={7} />
              <g transform={`translate(${x} ${790 - (1 - s) * 400})`}>
                <rect x={-55} y={-50} width={110} height={70} rx={14} fill={YEL} stroke={INK} strokeWidth={6} />
                {[0, 1, 2].map((k) => <circle key={k} cx={-30 + k * 30} cy={-20 + (k % 2) * 16} r={7} fill="#E0B020" />)}
                <path d={`M0,${22 + ((f * 2 + i * 13) % 40)} q8,14 0,20 q-8,-6 0,-20`} fill={WATER} opacity={day < 20 ? 1 : 0} />
              </g>
              <T x={x} y={990} size={i === 2 ? 40 : 46}>{l}</T>
            </g>
          );
        })}
        {/* a day-long clock */}
        <g transform={`translate(540 1200) scale(${spring({frame: f - 120, fps: FPS, config: {damping: 10}})})`}>
          <circle r={120} fill={CREAM} stroke={INK} strokeWidth={10} />
          <line x1={0} y1={0} x2={0} y2={-85} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${day * 360})`} />
          <line x1={0} y1={0} x2={55} y2={0} stroke={PINK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${day * 15 - 90})`} />
          <T x={230} y={20} size={70} color={YEL} anchor="start">{Math.round(day)} h</T>
        </g>
      </svg>
      <Pill text="100 g each" x={540} y={560} at={70} bg={TEAL} size={54} />
      <Huh mood="explaining" x={140} y={1080} h={210} at={40} />
    </AbsoluteFill>
  );
};

/* ---------- 5. results: bar chart, rice loses to cat litter ---------- */
const Results: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    {l: 'open air', v: 7.6, c: SKY, at: 10},
    {l: 'silica gel', v: 6.1, c: TEAL, at: 30},
    {l: 'cat litter 🐱', v: 5.5, c: ORG, at: 50},
    {l: 'couscous', v: 5.0, c: '#E8C77A', at: 62},
    {l: 'raw rice', v: 4.0, c: RED, at: 76},
  ];
  const showCat = f > 150;
  return (
    <AbsoluteFill>
      {f < 150 ? <Big y={140} size={96} color="#fff">water pulled out (ml)</Big> : <Slam words={['LOST', 'TO', 'CAT', 'LITTER']} at={150} y={130} size={118} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {rows.map((r, i) => {
          const p = interpolate(f, [r.at, r.at + 30], [0, 1], {...clamp, easing: ease});
          const y = 470 + i * 160;
          const w = (r.v / 7.6) * 560 * p;
          const isRice = i === 4, isCat = i === 2;
          return (
            <g key={r.l} transform={isRice && f > 110 ? `translate(${Math.sin(f * 1.4) * 6} 0)` : undefined}>
              <T x={40} y={y - 14} size={46} anchor="start" color={isRice ? RED : '#fff'}>{r.l}</T>
              <rect x={40} y={y} width={Math.max(4, w)} height={84} rx={20} fill={r.c} stroke={INK} strokeWidth={7} />
              <T x={40 + w + 24} y={y + 66} size={66} anchor="start" color={YEL} o={p}>{(r.v * p).toFixed(1)}</T>
              {showCat && isCat && <rect x={28} y={y - 70} width={760} height={168} rx={26} fill="none" stroke={YEL} strokeWidth={8} strokeDasharray="22 14" />}
            </g>
          );
        })}
        {f > 110 && <T x={820} y={1330} size={80} color={RED}>last!</T>}
      </svg>
      <Huh mood="laughing" x={900} y={560} h={190} at={160} />
    </AbsoluteFill>
  );
};

/* ---------- 6. the real enemy: corrosion on the circuit board ---------- */
const Rust: React.FC = () => {
  const f = useCurrentFrame();
  const on = f >= 150;
  const grow = interpolate(f, [60, 240], [0, 1], clamp) * (on ? 1.6 : 1);
  const blobs = [[300, 700], [520, 820], [700, 640], [420, 980], [760, 950], [600, 1120]];
  return (
    <AbsoluteFill>
      {f < 60 ? <Big y={140} size={100} color="#fff">the real enemy...</Big> : <Slam words={['CORROSION']} at={60} y={130} size={140} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={140} y={480} width={800} height={760} rx={40} fill={BOARD} stroke={INK} strokeWidth={12} />
        {Array.from({length: 7}).map((_, i) => <path key={i} d={`M${180 + i * 110},500 L${180 + i * 110},${700 + (i % 3) * 120} L${260 + i * 100},${900 + (i % 2) * 140} L${260 + i * 100},1220`} stroke="#E9C46A" strokeWidth={8} fill="none" />)}
        <rect x={380} y={680} width={320} height={260} rx={20} fill="#1C1C30" stroke={INK} strokeWidth={8} />
        {Array.from({length: 8}).map((_, i) => <rect key={i} x={392 + i * 38} y={660} width={14} height={24} fill="#C0C0D0" />)}
        {/* water drop lands */}
        <path d={`M540,${interpolate(f, [0, 40], [300, 560], {...clamp, easing: ease})} q50,80 0,120 q-50,-40 0,-120`} fill={WATER} stroke={INK} strokeWidth={6} opacity={f < 50 ? 1 : 0} />
        {blobs.map(([bx, by], i) => {
          const r = Math.max(0, (grow - i * 0.12)) * 120;
          return <circle key={i} cx={bx} cy={by} r={r} fill={RUST} opacity={0.85} stroke="#7A3E12" strokeWidth={5} />;
        })}
        {on && Array.from({length: 6}).map((_, i) => {
          const t = ((f + i * 5) % 18) / 18;
          const a = i * 1.05;
          return <path key={i} d={`M${540 + Math.cos(a) * 60},${810 + Math.sin(a) * 60} l${Math.cos(a) * 90 * t},${Math.sin(a) * 90 * t}`} stroke={YEL} strokeWidth={10} strokeLinecap="round" opacity={1 - t} />;
        })}
      </svg>
      {on && <Pill text="phone ON = worse ⚡" x={540} y={1340} at={152} bg={RED} size={56} />}
      <Huh mood="shocked" x={920} y={330} h={190} at={90} />
    </AbsoluteFill>
  );
};

/* ---------- 7. what to do: off, tap port-down, moving air ---------- */
const Steps: React.FC = () => {
  const f = useCurrentFrame();
  const step = f < 50 ? 1 : f < 140 ? 2 : 3;
  const flip = step === 2 ? Math.sin(f / 8) * 6 : 0;
  const tap = step === 2 && f > 85 ? Math.abs(Math.sin((f - 85) / 4)) * 26 : 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 140, width: '100%', display: 'flex', justifyContent: 'center', gap: 22}}>
        {['1 off', '2 tap', '3 air'].map((s, i) => (
          <div key={s} style={{fontFamily: 'B8', fontSize: 64, padding: '8px 30px', borderRadius: 999, boxShadow: OUT,
            background: i + 1 === step ? YEL : i + 1 < step ? GREEN : '#ffffff22', color: i + 1 === step ? INK : '#fff',
            transform: `scale(${i + 1 === step ? 1.08 : 0.92})`}}>{s}</div>
        ))}
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Phone x={step === 3 ? 640 : 540} y={820 + tap} s={0.85} rot={step === 1 ? 0 : flip} off={f > 20} wet={step === 3 ? Math.max(0, 1 - (f - 140) / 60) : 1} f={f} />
        {step === 2 && f > 85 && Array.from({length: 4}).map((_, i) => {
          const t = ((f + i * 9) % 36) / 36;
          return <path key={i} d={`M${505 + i * 22},${1080 + t * 200} q12,20 0,30 q-12,-10 0,-30`} fill={WATER} stroke={INK} strokeWidth={4} opacity={1 - t} />;
        })}
        {step === 2 && <T x={540} y={520} size={60} color={YEL}>port facing DOWN ⬇</T>}
        {step === 3 && (
          <g>
            {/* a desk fan */}
            <g transform="translate(220 860)">
              <rect x={-14} y={60} width={28} height={220} fill="#9AA6BD" stroke={INK} strokeWidth={6} />
              <rect x={-90} y={270} width={180} height={40} rx={18} fill="#9AA6BD" stroke={INK} strokeWidth={6} />
              <circle r={130} fill="#ffffff22" stroke={INK} strokeWidth={8} />
              {[0, 1, 2].map((k) => <ellipse key={k} rx={110} ry={34} fill={SKY} stroke={INK} strokeWidth={5} transform={`rotate(${f * 25 + k * 120}) translate(55 0)`} />)}
              <circle r={22} fill={INK} />
            </g>
            {Array.from({length: 5}).map((_, i) => {
              const t = ((f + i * 6) % 30) / 30;
              return <path key={i} d={`M${370 + t * 160},${700 + i * 70} q40,-20 80,0 t80,0`} stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" opacity={1 - t} />;
            })}
          </g>
        )}
      </svg>
      {step === 1 && <Pill text="power OFF first" x={540} y={1330} at={8} bg={RED} size={58} />}
      <Huh mood="explaining" x={900} y={1080} h={200} at={150} />
    </AbsoluteFill>
  );
};

/* ---------- 8. wait 30 min to a day; no hair dryer, no swabs ---------- */
const Wait: React.FC = () => {
  const f = useCurrentFrame();
  const mins = interpolate(f, [10, 70], [0, 30], {...clamp, easing: ease});
  const day = f > 80;
  const nope = f >= 150;
  const x1 = spring({frame: f - 160, fps: FPS, config: {damping: 9}});
  const x2 = spring({frame: f - 185, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      {!nope ? <Big y={140} size={104} color="#fff">wait ⏳</Big> : <Slam words={['NO', 'HEAT', 'NO', 'POKING']} at={150} y={130} size={116} gap={5} />}
      {!nope && (
        <div style={{position: 'absolute', top: 420, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT}}>
          <div style={{fontSize: 210, lineHeight: 1}}>{Math.round(mins)} min</div>
          {day && <div style={{fontSize: 120, color: '#fff', transform: `scale(${spring({frame: f - 82, fps: FPS, config: {damping: 9}})})`}}>up to <span style={{color: PINK}}>24 h</span></div>}
          {day && <div style={{fontSize: 56, color: SKY, marginTop: 20, opacity: interpolate(f, [100, 112], [0, 1], clamp)}}>if it warns you 💧</div>}
        </div>
      )}
      {nope && (
        <div style={{position: 'absolute', top: 500, width: '100%', display: 'flex', justifyContent: 'center', gap: 90}}>
          {[['', 'hair dryer', x1], ['', 'cotton swab', x2]].map(([e, l, s], i) => (
            <div key={i} style={{textAlign: 'center', transform: `scale(${s as number})`}}>
              <div style={{position: 'relative', width: 330, height: 330, borderRadius: 60, background: CREAM, boxShadow: `0 12px 0 ${INK}`, fontSize: 150, lineHeight: '330px'}}>
                {i === 0 ? <svg width={330} height={330} style={{position: 'absolute', left: 0, top: 0}}><circle cx={190} cy={130} r={70} fill={PINK} stroke={INK} strokeWidth={7} /><rect x={50} y={105} width={90} height={50} rx={10} fill={PINK} stroke={INK} strokeWidth={7} /><rect x={175} y={180} width={40} height={110} rx={16} fill={PINK} stroke={INK} strokeWidth={7} /><circle cx={190} cy={130} r={26} fill={INK} />{[0, 1, 2].map((k) => <path key={k} d={`M40,${100 + k * 26} q-14,-8 -28,0`} stroke={ORG} strokeWidth={8} fill='none' strokeLinecap='round' />)}</svg> : <svg width={330} height={330} style={{position: 'absolute', left: 0, top: 0}}><rect x={60} y={150} width={210} height={26} rx={13} fill="#fff" stroke={INK} strokeWidth={6} /><ellipse cx={60} cy={163} rx={40} ry={26} fill="#fff" stroke={INK} strokeWidth={6} /><ellipse cx={270} cy={163} rx={40} ry={26} fill="#fff" stroke={INK} strokeWidth={6} /></svg>}
                <svg width={330} height={330} style={{position: 'absolute', left: 0, top: 0}}><line x1={40} y1={40} x2={290} y2={290} stroke={RED} strokeWidth={26} strokeLinecap="round" /></svg>
              </div>
              <div style={{fontFamily: 'B8', fontSize: 56, color: '#fff', textShadow: OUT, marginTop: 24}}>{l as string}</div>
            </div>
          ))}
        </div>
      )}
      <Huh mood="thinking" x={540} y={1060} h={220} at={20} />
    </AbsoluteFill>
  );
};

/* ---------- 9. the buzz video: water hops out of the speaker only ---------- */
const Buzz: React.FC = () => {
  const f = useCurrentFrame();
  const views = interpolate(f, [20, 90], [0, 45], {...clamp, easing: ease});
  const only = f >= 150;
  return (
    <AbsoluteFill>
      {!only ? <Big y={140} size={100}>{Math.round(views)} million views 📈</Big> : <Slam words={['ONLY', 'THE', 'SPEAKER']} at={150} y={130} size={124} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Phone x={540} y={780 + Math.sin(f * 2.2) * 5} s={0.95} rot={Math.sin(f * 1.7) * 2} f={f} face="video" />
        {/* sound waves */}
        {[0, 1, 2].map((k) => {
          const t = ((f + k * 10) % 30) / 30;
          return <path key={k} d={`M${720 + t * 120},${600 - t * 60} q${50 + t * 40},${180 + t * 60} 0,${360 + t * 120}`} stroke={YEL} strokeWidth={10} fill="none" strokeLinecap="round" opacity={1 - t} />;
        })}
        {/* droplets hopping out of the bottom grille */}
        {f > 60 && Array.from({length: 8}).map((_, i) => {
          const t = ((f - 60 + i * 7) % 40) / 40;
          const dx = (i - 3.5) * 24;
          return <path key={i} d={`M${540 + dx + dx * t * 3},${1062 + t * 150 - Math.sin(t * Math.PI) * 120} q10,16 0,24 q-10,-8 0,-24`} fill={WATER} stroke={INK} strokeWidth={4} opacity={1 - t * 0.6} />;
        })}
        {only && <circle cx={540} cy={1052} r={110 + Math.sin(f / 4) * 6} fill="none" stroke={YEL} strokeWidth={10} strokeDasharray="24 16" />}
        {only && <T x={540} y={480} size={58} color={RED}>inside? still wet</T>}
      </svg>
      <Huh mood="laughing" x={170} y={860} h={200} at={110} />
    </AbsoluteFill>
  );
};

/* ---------- 10. ending: tease the next video + follow tap ---------- */
const End: React.FC = () => {
  const f = useCurrentFrame();
  const q = spring({frame: f - 20, fps: FPS, config: {damping: 8}});
  const tap = f > 120;
  const hand = interpolate(f, [92, 120], [1, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['NEXT:', '"WATERPROOF"?']} at={2} y={130} size={104} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* phone dunked in a glass of water, bubbles rising */}
        <rect x={330} y={600} width={420} height={560} rx={30} fill="#5FB8FF55" stroke={INK} strokeWidth={10} />
        <rect x={340} y={700} width={400} height={450} rx={24} fill="#5FB8FF88" />
        <Phone x={540} y={880 + Math.sin(f / 6) * 10} s={0.55} rot={Math.sin(f / 9) * 5} f={f} face="ok" />
        {Array.from({length: 6}).map((_, i) => {
          const t = ((f + i * 11) % 50) / 50;
          return <circle key={i} cx={400 + i * 55 + Math.sin(f / 5 + i) * 8} cy={1120 - t * 400} r={10 + (i % 3) * 4} fill="none" stroke="#fff" strokeWidth={4} opacity={1 - t} />;
        })}
        <g transform={`translate(870 700) scale(${q})`}><T x={0} y={0} size={170} color={YEL}>?</T></g>
      </svg>
      {f > 85 && (
        <div style={{position: 'absolute', left: 330, top: 1240, width: 420, height: 104, borderRadius: 999, background: tap ? '#8A8FA8' : PINK, boxShadow: OUT,
          fontFamily: 'B8', fontSize: 54, color: '#fff', textAlign: 'center', lineHeight: '104px', transform: `scale(${spring({frame: f - 85, fps: FPS, config: {damping: 10}}) * (tap && f < 127 ? 0.9 : 1)})`}}>
          {tap ? 'following ✓' : 'follow 👆'}
        </div>
      )}
      {f > 88 && <div style={{position: 'absolute', left: 600 + hand * 260, top: 1270 + hand * 120, fontSize: 110}}>👆</div>}
      <Huh mood="curious" x={190} y={720} h={200} at={30} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG}, myth: {C: Myth, hue: PURPLE}, apple: {C: Apple, hue: RED}, test: {C: Test, hue: TEAL},
  results: {C: Results, hue: SKY}, rust: {C: Rust, hue: ORG}, steps: {C: Steps, hue: GREEN}, wait: {C: Wait, hue: PINK},
  buzz: {C: Buzz, hue: PURPLE}, cta: {C: End, hue: TEAL},
};
