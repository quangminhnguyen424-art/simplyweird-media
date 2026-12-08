import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'can your phone crash a plane?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const GREEN = '#5BC27A', PURPLE = '#9B5CFF', GREY = '#CFCFE0', GROUND = '#2E5E3A', SKIN = '#F2C29B', HAIR = '#5A3A2A';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const pop = (f: number, at: number, damping = 10) => spring({frame: f - at, fps: FPS, config: {damping}});
const S = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`;

/* ---------- drawn props ---------- */

/** Side-view jet pointing right, centred at x,y. */
const Jet: React.FC<{x: number; y: number; s?: number; rot?: number; color?: string}> = ({x, y, s = 1, rot = 0, color = CREAM}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d="M -150 -10 L -200 -110 L -150 -110 L -90 -20 Z" fill={PINK} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -40 10 L -110 95 L -60 95 L 40 14 Z" fill={GREY} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -200 -25 Q -210 -45 -170 -45 L 150 -45 Q 230 -40 240 0 Q 230 40 150 42 L -170 42 Q -210 42 -200 -25 Z" fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 185 -30 Q 215 -25 225 -8 L 185 -8 Z" fill={SKY} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {[-130, -90, -50, -10, 30, 70, 110].map((wx) => <circle key={wx} cx={wx} cy={-12} r={10} fill={SKY} stroke={INK} strokeWidth={4} />)}
    <rect x={-190} y={14} width={360} height={10} fill={PINK} opacity={0.8} />
    <path d="M -20 5 L 0 60 L 60 60 L 50 10 Z" fill={GREY} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

/** Phone, centred at x,y. mode: 'bars' | 'off' | 'plane' */
const Phone: React.FC<{x: number; y: number; s?: number; mode?: 'bars' | 'off' | 'plane'; rot?: number; glow?: number}> = ({x, y, s = 1, mode = 'bars', rot = 0, glow = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {glow > 0 && <rect x={-110} y={-190} width={220} height={380} rx={50} fill={YEL} opacity={0.25 * glow} />}
    <rect x={-90} y={-170} width={180} height={340} rx={34} fill={INK} stroke={INK} strokeWidth={6} />
    <rect x={-78} y={-150} width={156} height={300} rx={22} fill={mode === 'off' ? '#2A2A40' : SKY} />
    <rect x={-25} y={-162} width={50} height={8} rx={4} fill="#ffffff55" />
    {mode === 'bars' && [0, 1, 2, 3].map((i) => <rect key={i} x={-46 + i * 26} y={20 - i * 26} width={18} height={30 + i * 26} rx={4} fill="#fff" stroke={INK} strokeWidth={3} />)}
    {mode === 'plane' && (
      <g transform="rotate(-45)">
        <path d="M 0 -70 Q 10 -70 10 -50 L 10 -15 L 60 15 L 60 30 L 10 15 L 10 45 L 25 58 L 25 68 L 0 60 L -25 68 L -25 58 L -10 45 L -10 15 L -60 30 L -60 15 L -10 -15 L -10 -50 Q -10 -70 0 -70 Z" fill={ORG} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
      </g>
    )}
    {mode === 'off' && <text x={0} y={18} textAnchor="middle" fontFamily="B8" fontSize={56} fill="#ffffff66">OFF</text>}
  </g>
);

/** Lattice cell tower, base at x,y. */
const Tower: React.FC<{x: number; y: number; s?: number; blink?: number; lit?: boolean}> = ({x, y, s = 1, blink = 0, lit}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -45 0 L 0 -230 L 45 0" fill="none" stroke={GREY} strokeWidth={12} strokeLinejoin="round" />
    <path d="M -45 0 L 0 -230 L 45 0" fill="none" stroke={INK} strokeWidth={4} strokeLinejoin="round" opacity={0.6} />
    {[-60, -120, -170].map((yy, i) => <line key={i} x1={-45 * (1 + yy / 230)} y1={yy} x2={45 * (1 + yy / 230)} y2={yy + 30} stroke={GREY} strokeWidth={6} />)}
    <rect x={-30} y={-215} width={16} height={46} rx={4} fill={CREAM} stroke={INK} strokeWidth={4} />
    <rect x={14} y={-215} width={16} height={46} rx={4} fill={CREAM} stroke={INK} strokeWidth={4} />
    <circle cy={-240} r={13} fill={lit ? YEL : RED} stroke={INK} strokeWidth={4} opacity={0.5 + 0.5 * Math.abs(Math.sin(blink))} />
  </g>
);

/** Signal waves fanning out from a point. */
const Waves: React.FC<{x: number; y: number; t: number; color?: string; dir?: number; n?: number}> = ({x, y, t, color = YEL, dir = -90, n = 3}) => (
  <g transform={`translate(${x} ${y}) rotate(${dir + 90})`}>
    {Array.from({length: n}).map((_, i) => {
      const k = (t + i / n) % 1;
      const r = 30 + k * 110;
      return <path key={i} d={`M ${-r * 0.7} ${-r * 0.7} A ${r} ${r} 0 0 1 ${r * 0.7} ${-r * 0.7}`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" opacity={1 - k} />;
    })}
  </g>
);

const Cloud: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 0.9}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <ellipse cx={0} cy={0} rx={90} ry={44} fill="#fff" />
    <circle cx={-35} cy={-25} r={40} fill="#fff" />
    <circle cx={25} cy={-35} r={50} fill="#fff" />
  </g>
);

const Satellite: React.FC<{x: number; y: number; s?: number; rot?: number}> = ({x, y, s = 1, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-150} y={-30} width={95} height={60} rx={6} fill={SKY} stroke={INK} strokeWidth={6} />
    <rect x={55} y={-30} width={95} height={60} rx={6} fill={SKY} stroke={INK} strokeWidth={6} />
    <line x1={-102} y1={-30} x2={-102} y2={30} stroke={INK} strokeWidth={4} />
    <line x1={102} y1={-30} x2={102} y2={30} stroke={INK} strokeWidth={4} />
    <rect x={-55} y={-6} width={110} height={12} fill={GREY} stroke={INK} strokeWidth={4} />
    <rect x={-32} y={-42} width={64} height={84} rx={12} fill={YEL} stroke={INK} strokeWidth={6} />
    <path d="M -20 42 Q 0 80 20 42" fill={CREAM} stroke={INK} strokeWidth={5} />
  </g>
);

/** Simple passenger head + shoulders. */
const Person: React.FC<{x: number; y: number; s?: number; shirt?: string; mouth?: number; ears?: boolean; hair?: string}> = ({x, y, s = 1, shirt = TEAL, mouth = 0, ears, hair = HAIR}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -110 200 Q -110 90 0 90 Q 110 90 110 200 Z" fill={shirt} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cy={0} r={85} fill={SKIN} stroke={INK} strokeWidth={8} />
    <path d="M -85 -10 Q -90 -95 0 -95 Q 90 -95 85 -10 Q 60 -60 0 -62 Q -60 -60 -85 -10 Z" fill={hair} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {ears ? (
      <g>
        <path d="M -30 -10 L -10 0 L -30 10" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M 30 -10 L 10 0 L 30 10" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        <path d="M -20 45 Q 0 30 20 45" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
        <circle cx={-92} cy={10} r={30} fill={SKIN} stroke={INK} strokeWidth={7} />
        <circle cx={92} cy={10} r={30} fill={SKIN} stroke={INK} strokeWidth={7} />
      </g>
    ) : (
      <g>
        <circle cx={-28} cy={-5} r={9} fill={INK} />
        <circle cx={28} cy={-5} r={9} fill={INK} />
        <ellipse cx={0} cy={42} rx={24} ry={6 + 18 * mouth} fill={INK} />
      </g>
    )}
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const px = interpolate(f, [0, 250], [-150, 1250]);
  const wob = f > 40 && f < 118 ? Math.sin(f * 0.9) * 8 : 0;
  const ph = pop(f, 20);
  const stamp = pop(f, 120, 8);
  const weird = f > 200;
  return (
    <AbsoluteFill>
      <Slam words={['AIRPLANE', 'MODE?']} at={4} y={140} size={140} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Cloud x={200} y={560} s={1.1} />
        <Cloud x={880} y={700} s={0.8} />
        <Cloud x={400} y={1240} s={0.9} o={0.6} />
        <Jet x={px} y={680} s={1.25} rot={wob} />
        <g transform={S(540, 1050, ph)}>
          <Phone x={540} y={1050} s={0.9} mode="bars" rot={Math.sin(f / 10) * 6} />
          {f > 30 && f < 125 && <Waves x={540} y={880} t={f / 25} color={YEL} />}
        </g>
        {f > 40 && f < 118 && <text x={px + 40} y={560} textAnchor="middle" fontFamily="B8" fontSize={80} fill={YEL} paintOrder="stroke" stroke={INK} strokeWidth={5}>😱</text>}
      </svg>
      {f > 120 && (
        <div style={{position: 'absolute', top: 760, width: '100%', textAlign: 'center'}}>
          <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 150, color: RED, border: `12px solid ${RED}`, borderRadius: 24, padding: '0 40px', background: '#14142Bcc',
            transform: `rotate(-10deg) scale(${2 - stamp})`, opacity: stamp}}>NO.</span>
        </div>
      )}
      {weird && <Pill text="the real reason is weirder" x={540} y={1330} at={200} bg={PURPLE} size={48} />}
      <Huh mood="shocked" x={920} y={1080} h={200} at={130} />
    </AbsoluteFill>
  );
};

const MythOne: React.FC = () => {
  const f = useCurrentFrame();
  const zero = pop(f, 150);
  return (
    <AbsoluteFill>
      <Counter n={1} of={2} y={130} color={RED} />
      <SwapCards before="one phone can crash a jet" after="no proven crash. ever." label="fact:" at={12} y={250} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Jet x={interpolate(f, [0, 235], [250, 830])} y={1080 + Math.sin(f / 12) * 12} s={0.95} />
        <Phone x={interpolate(f, [0, 235], [250, 830]) - 330} y={1100 + Math.sin(f / 9) * 10} s={0.35} mode="bars" />
      </svg>
      {f > 150 && (
        <div style={{position: 'absolute', top: 1240, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: OUT, transform: `scale(${zero})`}}>
          crashes caused by a phone: <span style={{color: YEL, fontSize: 90}}>0</span>
        </div>
      )}
    </AbsoluteFill>
  );
};

const Rule: React.FC = () => {
  const f = useCurrentFrame();
  const book = pop(f, 70);
  const lift = interpolate(f, [130, 200], [0, 1], {...clamp, easing: (t) => t * t});
  const jx = interpolate(f, [100, 240], [180, 900], {...clamp, easing: (t) => t * t});
  const jy = 1180 - 260 * lift;
  const off = f > 175;
  const ph = pop(f, 175, 8);
  return (
    <AbsoluteFill>
      <Big y={130} size={88} color="#fff">who made the rule?</Big>
      {f > 40 && <Big y={240} size={70} color={RED} at={40}>not the airlines!</Big>}
      {f > 70 && (
        <div style={{position: 'absolute', top: 360, left: 120, width: 520, padding: '26px 30px', background: CREAM, borderRadius: 26, boxShadow: OUT, transform: `scale(${book}) rotate(-3deg)`, fontFamily: 'B8', color: INK}}>
          <div style={{fontSize: 46, color: ORG}}>📻 US RADIO RULE</div>
          <div style={{fontSize: 40, lineHeight: 1.1, marginTop: 8}}>plane leaves the ground →<br />phones must be off</div>
        </div>
      )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={1250} width={1080} height={170} fill="#3A3A55" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={((i * 220 - f * 6) % 1320 + 1320) % 1320 - 120} y={1325} width={120} height={16} rx={8} fill="#fff" opacity={0.8} />)}
        <Jet x={jx} y={jy} s={0.9} rot={-14 * lift} />
        {lift > 0.05 && lift < 0.9 && <text x={jx - 40} y={jy + 120} textAnchor="middle" fontFamily="B8" fontSize={50} fill={YEL} paintOrder="stroke" stroke={INK} strokeWidth={3}>wheels up!</text>}
        <g transform={S(870, 620, 0.9 + 0.1 * (off ? ph : 1))}>
          <Phone x={870} y={620} s={0.85} mode={off ? 'off' : 'bars'} />
        </g>
      </svg>
      {off && <Pill text="OFF ✓" x={870} y={410} at={178} bg={RED} size={50} />}
    </AbsoluteFill>
  );
};

const Towers: React.FC = () => {
  const f = useCurrentFrame();
  const speed = 7;
  const xs = Array.from({length: 7}).map((_, i) => ((i * 260 - f * speed) % 1820 + 1820) % 1820 - 200);
  const phoneX = 540, phoneY = 640;
  let near = 0, best = 9999;
  xs.forEach((x, i) => { const d = Math.abs(x - phoneX); if (d < best) { best = d; near = i; } });
  const grabbed = Math.floor(Math.max(0, f - 40) / (260 / speed));
  return (
    <AbsoluteFill>
      <Big y={130} size={84} color={YEL}>hundreds of mph</Big>
      {f > 60 && <Pill text={`towers grabbed: ${Math.min(99, grabbed + 1)}`} x={540} y={320} at={60} bg={TEAL} color={INK} size={50} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {[0, 1, 2].map((i) => <Cloud key={i} x={((i * 420 - f * 3) % 1260 + 1260) % 1260 - 100} y={470 + i * 40} s={0.7} o={0.5} />)}
        <Jet x={540} y={640 + Math.sin(f / 15) * 8} s={1.5} />
        <circle cx={phoneX} cy={phoneY - 18} r={16} fill={YEL} stroke={INK} strokeWidth={4} />
        <rect x={0} y={1240} width={1080} height={180} fill={GROUND} />
        {xs.map((x, i) => (
          <g key={i}>
            {i === near && f > 30 && (
              <line x1={phoneX} y1={phoneY} x2={x} y2={1000} stroke={YEL} strokeWidth={10} strokeDasharray="26 18" strokeDashoffset={-f * 4} strokeLinecap="round" />
            )}
            <Tower x={x} y={1245} s={1.05} blink={f / 6 + i} lit={i === near && f > 30} />
          </g>
        ))}
      </svg>
      <Huh mood="thinking" x={930} y={1050} h={170} at={150} />
    </AbsoluteFill>
  );
};

const Buzz: React.FC = () => {
  const f = useCurrentFrame();
  const head = pop(f, 6);
  const t = f / 18;
  const mx = 760 + Math.cos(t * 1.3) * 160 + Math.sin(t * 3.1) * 40;
  const my = 760 + Math.sin(t * 1.7) * 140 + Math.cos(t * 2.3) * 30;
  const bz = f > 90;
  const wing = Math.sin(f * 2.5) * 20;
  return (
    <AbsoluteFill>
      <Big y={130} size={88} color="#fff">pilots notice…</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={S(400, 850, head)}>
          <Person x={400} y={850} s={1.6} shirt={'#3C4A7A'} />
          <path d="M 260 760 Q 400 560 540 760" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <path d="M 260 760 Q 400 560 540 760" fill="none" stroke="#5A5A75" strokeWidth={18} strokeLinecap="round" />
          <rect x={235} y={780} width={60} height={110} rx={26} fill={INK} />
          <rect x={505} y={780} width={60} height={110} rx={26} fill={INK} />
          <path d="M 260 880 Q 300 960 380 950" fill="none" stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <circle cx={385} cy={950} r={14} fill={INK} />
          <rect x={280} y={600} width={240} height={50} rx={14} fill={'#2B3560'} stroke={INK} strokeWidth={6} />
          <rect x={385} y={605} width={30} height={30} rx={6} fill={YEL} />
        </g>
        {bz && [0, 1, 2].map((i) => (
          <path key={i} d={`M ${590 + i * 40} 760 q 10 -20 20 0 t 20 0 t 20 0`} fill="none" stroke={YEL} strokeWidth={7} strokeLinecap="round" opacity={0.4 + 0.6 * Math.abs(Math.sin(f / 4 + i))} transform={`translate(0 ${i * 40 - 40})`} />
        ))}
        <g transform={`translate(${mx} ${my})`}>
          <ellipse cx={-10} cy={-22} rx={26} ry={12} fill="#ffffffaa" stroke={INK} strokeWidth={3} transform={`rotate(${-30 + wing})`} />
          <ellipse cx={10} cy={-22} rx={26} ry={12} fill="#ffffffaa" stroke={INK} strokeWidth={3} transform={`rotate(${30 - wing})`} />
          <ellipse cx={0} cy={0} rx={30} ry={12} fill={INK} />
          <line x1={28} y1={0} x2={62} y2={8} stroke={INK} strokeWidth={4} />
          {[-12, 0, 12].map((lx) => <line key={lx} x1={lx} y1={8} x2={lx - 10} y2={34} stroke={INK} strokeWidth={3} />)}
        </g>
        {bz && <text x={mx} y={my - 60} textAnchor="middle" fontFamily="B8" fontSize={70} fill={YEL} paintOrder="stroke" stroke={INK} strokeWidth={4} transform={`rotate(${Math.sin(f / 3) * 8} ${mx} ${my - 60})`}>bzzzz</text>}
      </svg>
      {f > 40 && <Pill text="phones reaching for towers" x={540} y={330} at={40} bg={ORG} size={46} />}
      {f > 200 && <Pill text="like a mosquito 🦟" x={540} y={1330} at={200} bg={YEL} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

const MythTwo: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [120, 236], [0, 1], {...clamp, easing: ease});
  const jx = 180 + 640 * p, jy = 960 + 200 * p;
  return (
    <AbsoluteFill>
      <Counter n={2} of={2} y={130} color={PINK} />
      <SwapCards before="just to make you behave" after="landing: pilots must hear!" label="fact:" at={10} y={250} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <path d="M 0 1300 L 1080 1240 L 1080 1420 L 0 1420 Z" fill="#3A3A55" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={160 + i * 230} y={1300 - i * 14} width={110} height={12} rx={6} fill="#fff" transform={`rotate(-3 ${160 + i * 230} 1300)`} />)}
        {f > 110 && <Jet x={jx} y={jy} s={0.8} rot={10 - 8 * p} />}
        {f > 150 && (
          <g transform={S(900, 930, pop(f, 150))}>
            <circle cx={900} cy={930} r={70} fill={CREAM} stroke={INK} strokeWidth={7} />
            <text x={900} y={955} textAnchor="middle" fontSize={70}>🎧</text>
          </g>
        )}
      </svg>
      {f > 165 && <Pill text="takeoff + landing = critical" x={480} y={1360} at={165} bg={PINK} size={44} />}
    </AbsoluteFill>
  );
};

const Europe: React.FC = () => {
  const f = useCurrentFrame();
  const cell = pop(f, 150);
  const up = interpolate(f, [195, 235], [0, 1], {...clamp, easing: ease});
  const down = interpolate(f, [235, 275], [0, 1], {...clamp, easing: ease});
  const sat = pop(f, 185);
  return (
    <AbsoluteFill>
      <Slam words={['2022']} at={2} y={120} size={160} />
      {f > 60 && <Pill text="Europe: 5G on planes" x={540} y={340} at={60} bg={SKY} color={INK} size={50} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={S(380, 900, sat)}><Satellite x={860} y={520} s={0.75} rot={Math.sin(f / 20) * 6} /></g>
        {/* cabin cut-away */}
        <g transform={`translate(0 ${Math.sin(f / 16) * 6})`}>
          <path d="M 60 820 Q 60 720 160 720 L 760 720 Q 920 730 960 840 Q 920 950 760 960 L 160 960 Q 60 960 60 860 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={110} y={760} width={620} height={160} rx={30} fill="#E9DFC6" stroke={INK} strokeWidth={5} />
          {[0, 1, 2, 3, 4].map((i) => (
            <g key={i}>
              <rect x={140 + i * 115} y={820} width={60} height={80} rx={14} fill={i === 2 ? PINK : TEAL} stroke={INK} strokeWidth={5} />
              <circle cx={170 + i * 115} cy={800} r={20} fill={SKIN} stroke={INK} strokeWidth={4} />
            </g>
          ))}
          {f > 150 && (
            <g transform={S(440, 770, cell)}>
              <rect x={410} y={740} width={60} height={34} rx={8} fill={YEL} stroke={INK} strokeWidth={5} />
              <Waves x={440} y={740} t={f / 22} color={YEL} n={2} />
            </g>
          )}
        </g>
        {f > 150 && <text x={440} y={1020} textAnchor="middle" fontFamily="B8" fontSize={46} fill={YEL} paintOrder="stroke" stroke={INK} strokeWidth={2} opacity={cell}>tiny cell tower on board</text>}
        <Arrow d="M 470 720 Q 620 560 800 560" color={YEL} progress={up} w={12} />
        <rect x={0} y={1240} width={1080} height={180} fill={GROUND} />
        <Tower x={950} y={1245} s={0.9} blink={f / 6} lit={down > 0.95} />
        <Arrow d="M 900 590 Q 1010 900 955 1000" color={TEAL} progress={down} w={12} />
      </svg>
      {down > 0.9 && <Pill text="via satellite 🛰️" x={330} y={1150} at={270} bg={TEAL} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Seatmate: React.FC = () => {
  const f = useCurrentFrame();
  const talk = f > 160 ? Math.abs(Math.sin(f / 3)) : 0;
  const blah = (i: number) => pop(f, 175 + i * 14, 9);
  const strikeP = interpolate(f, [135, 150], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Big y={130} size={70} color="#fff">top complaint from<br />the public:</Big>
      {f > 100 && (
        <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center'}}>
          <span style={{position: 'relative', display: 'inline-block', fontFamily: 'B8', fontSize: 72, color: '#ffffffaa', transform: `scale(${pop(f, 100)})`}}>
            safety?
            <span style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 10, background: RED, borderRadius: 5, transformOrigin: 'left', transform: `scaleX(${strikeP}) rotate(-4deg)`}} />
          </span>
        </div>
      )}
      {f > 150 && <Big y={400} size={92} color={YEL} at={150}>chatty seatmates 🗣️</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={80} y={860} width={360} height={440} rx={50} fill={PURPLE} stroke={INK} strokeWidth={8} />
        <rect x={580} y={860} width={360} height={440} rx={50} fill={PURPLE} stroke={INK} strokeWidth={8} />
        <Person x={260} y={1000} s={1.15} shirt={ORG} mouth={talk} />
        <g transform="translate(150 1020) rotate(-20)">
          <rect x={-22} y={-50} width={44} height={84} rx={10} fill={INK} />
        </g>
        <Person x={760} y={1000 + (f > 175 ? Math.sin(f / 2) * 4 : 0)} s={1.15} shirt={TEAL} ears={f > 175} hair={'#2A2A2A'} />
        {['BLAH', 'BLAH', 'BLAH!'].map((w, i) => (
          f > 175 + i * 14 && (
            <g key={i} transform={S(260 + i * 60, 720 - i * 70, blah(i))}>
              <rect x={170 + i * 60} y={670 - i * 70} width={200 + i * 30} height={90} rx={40} fill="#fff" stroke={INK} strokeWidth={6} />
              <text x={270 + i * 75} y={733 - i * 70} textAnchor="middle" fontFamily="B8" fontSize={56 + i * 6} fill={INK}>{w}</text>
            </g>
          )
        ))}
      </svg>
      {f > 40 && f < 150 && <Pill text="79 of 148 comments: no calls" x={540} y={600} at={40} bg={ORG} size={44} />}
      <Huh mood="laughing" x={940} y={600} h={180} at={200} />
    </AbsoluteFill>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const tog = interpolate(f, [30, 45], [0, 1], {...clamp, easing: ease});
  const ph = pop(f, 4);
  const p1 = pop(f, 140), p2 = pop(f, 165);
  return (
    <AbsoluteFill>
      <Big y={130} size={92} color={YEL}>flip it on anyway</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={S(360, 760, ph)}>
          <Phone x={360} y={760} s={1.5} mode={tog > 0.5 ? 'plane' : 'bars'} glow={tog} />
        </g>
        {/* toggle */}
        <g transform={S(360, 1120, ph)}>
          <rect x={250} y={1080} width={220} height={90} rx={45} fill={tog > 0.5 ? ORG : '#55557A'} stroke={INK} strokeWidth={7} />
          <circle cx={295 + 130 * tog} cy={1125} r={36} fill="#fff" stroke={INK} strokeWidth={6} />
        </g>
        {f > 60 && <Jet x={interpolate(f, [60, 222], [700, 900])} y={520 + Math.sin(f / 14) * 10} s={0.7} />}
        {f > 60 && <text x={800} y={660} textAnchor="middle" fontFamily="B8" fontSize={48} fill="#fff" paintOrder="stroke" stroke={INK} strokeWidth={3}>won't crash ✓</text>}
      </svg>
      {f > 140 && <div style={{position: 'absolute', left: 570, top: 760, transform: `scale(${p1})`, fontFamily: 'B8', fontSize: 56, color: INK, background: TEAL, borderRadius: 30, padding: '10px 26px', boxShadow: OUT}}>🎧 pilot ✓</div>}
      {f > 165 && <div style={{position: 'absolute', left: 570, top: 900, transform: `scale(${p2})`, fontFamily: 'B8', fontSize: 56, color: INK, background: YEL, borderRadius: 30, padding: '10px 26px', boxShadow: OUT}}>💺 seatmate ✓</div>}
      <Huh mood="explaining" x={820} y={1080} h={210} at={120} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PURPLE}, mythone: {C: MythOne, hue: RED}, rule: {C: Rule, hue: ORG}, towers: {C: Towers, hue: TEAL},
  buzz: {C: Buzz, hue: YEL}, mythtwo: {C: MythTwo, hue: PINK}, europe: {C: Europe, hue: SKY}, seatmate: {C: Seatmate, hue: ORG},
  verdict: {C: Verdict, hue: TEAL}, cta: {C: CTA, hue: TEAL},
};
