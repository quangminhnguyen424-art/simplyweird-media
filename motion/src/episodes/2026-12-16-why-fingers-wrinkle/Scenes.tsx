import React from 'react';
import {AbsoluteFill, Img, staticFile, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Count, Arrow, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'why do fingers wrinkle in water?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const SKIN = '#F2B48C', SKIN2 = '#E89D74', PAD = '#F9D6C0', VESSEL = '#D93A4E', NERVE = '#FFD23F', WATER = '#4FA3FF', PURPLE = '#9B5CFF', GREEN = '#5BC27A', SOAP = '#B7F0E8', GREY = '#8A8FA8';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const T: React.FC<{x: number; y: number; size?: number; children: React.ReactNode; o?: number; color?: string}> = ({x, y, size = 60, children, o = 1, color = '#fff'}) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" fontFamily="B8" fill={color} stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={o}>{children}</text>
);

/* ---------- a fingertip (palm side) with wrinkles that draw on ---------- */
/** Meandering prune ridges, deterministic per seed. */
const ridges = (seed: string, w: number, h: number, n = 7) =>
  Array.from({length: n}).map((_, i) => {
    const y0 = h * 0.1 + (i / (n - 1)) * h * 0.5;
    const pts: string[] = [];
    const ph = random(seed + i) * 6;
    const amp = 10 + random(seed + 'a' + i) * 12;
    const half = w * 0.42 * Math.sqrt(Math.max(0.15, 1 - ((y0 - h * 0.28) / (h * 0.45)) ** 2));
    for (let k = 0; k <= 12; k++) {
      const x = -half + (k / 12) * 2 * half;
      const y = y0 + Math.sin(k * 1.3 + ph) * amp + (x / w) ** 2 * 40;
      pts.push(`${k === 0 ? 'M' : 'L'}${x.toFixed(1)},${y.toFixed(1)}`);
    }
    return pts.join(' ');
  });

/** Finger standing up, origin = bottom centre. wr: wrinkle 0..1, nerve: show nerve line, cut: nerve broken. */
const Finger: React.FC<{x: number; y: number; s?: number; wr: number; seed?: string; nerve?: number; cut?: boolean; rot?: number; color?: string}> = ({x, y, s = 1, wr, seed = 'a', nerve = 0, cut, rot = 0, color = SKIN}) => {
  const W = 250, H = 620;
  const lines = ridges(seed, W, H);
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-W / 2} y={-H} width={W} height={H + 40} rx={W / 2} fill={color} stroke={INK} strokeWidth={10} />
      {/* knuckle creases */}
      <path d={`M${-W * 0.3},${-H * 0.33} q${W * 0.3},14 ${W * 0.6},0`} stroke={SKIN2} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M${-W * 0.3},${-H * 0.3} q${W * 0.3},14 ${W * 0.6},0`} stroke={SKIN2} strokeWidth={8} fill="none" strokeLinecap="round" />
      <path d={`M${-W * 0.32},${-H * 0.02} q${W * 0.32},16 ${W * 0.64},0`} stroke={SKIN2} strokeWidth={8} fill="none" strokeLinecap="round" />
      {/* wrinkles on the pad */}
      <g transform={`translate(0 ${-H})`}>
        {lines.map((d, i) => (
          <path key={i} d={d} fill="none" stroke={SKIN2} strokeWidth={9} strokeLinecap="round" pathLength={1} strokeDasharray={1}
            strokeDashoffset={1 - Math.min(1, Math.max(0, wr * 1.4 - i * 0.06))} />
        ))}
      </g>
      {nerve > 0 && (
        <g opacity={nerve}>
          <path d={`M0,40 L0,${-H * 0.55}`} stroke={cut ? GREY : NERVE} strokeWidth={10} strokeLinecap="round" strokeDasharray={cut ? '0' : undefined} />
          {cut && <path d={`M-30,${-H * 0.18} l60,-30 M-30,${-H * 0.12} l60,-30`} stroke={RED} strokeWidth={12} strokeLinecap="round" />}
        </g>
      )}
    </g>
  );
};

/* ---------- 1. hook: a finger dips, wrinkles appear, a nerve lights up ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const dip = interpolate(f, [0, 30], [0, 1], {...clamp, easing: ease});
  const wr = interpolate(f, [4, 60], [0.15, 1], clamp);
  const zap = interpolate(f, [55, 75], [0, 1], clamp);
  const waterY = 1060 - dip * 60;
  return (
    <AbsoluteFill>
      <Slam words={['NOT', 'SOGGY']} at={2} y={130} size={150} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Finger x={540} y={1180 - dip * 40} s={1} wr={wr} seed="hook" nerve={zap} rot={Math.sin(f / 9) * 2} />
        <rect x={0} y={waterY} width={1080} height={400} fill={WATER} opacity={0.55} />
        {Array.from({length: 6}).map((_, i) => {
          const t = ((f + i * 14) % 60) / 60;
          return <circle key={i} cx={380 + i * 60} cy={waterY - t * 140} r={10 + (i % 3) * 5} fill="#fff" opacity={0.7 * (1 - t)} />;
        })}
        {zap > 0 && Array.from({length: 5}).map((_, i) => {
          const a = (i / 5) * Math.PI * 2 + f / 8;
          return <path key={i} d={`M${540 + Math.cos(a) * 170},${720 + Math.sin(a) * 170} l${Math.cos(a) * 40},${Math.sin(a) * 40}`} stroke={YEL} strokeWidth={12} strokeLinecap="round" opacity={zap} />;
        })}
      </svg>
      {f > 62 && <Pill text="your nerves did it ⚡" x={540} y={1360} at={62} bg={PINK} size={52} />}
      <Huh mood="shocked" x={900} y={420} h={230} at={70} />
    </AbsoluteFill>
  );
};

/* ---------- 2. myth: skin = sponge? ---------- */
const Myth: React.FC = () => {
  const f = useCurrentFrame();
  const puff = interpolate(f, [40, 130], [1, 1.25], {...clamp, easing: ease});
  const x = spring({frame: f - 168, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      {f < 160 ? <Big y={140} size={104} color="#fff">skin = sponge? 🧽</Big> : <Slam words={['MOSTLY', 'WRONG']} at={168} y={150} size={112} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 820) scale(${puff})`}>
          <rect x={-260} y={-170} width={520} height={340} rx={50} fill={YEL} stroke={INK} strokeWidth={12} />
          {Array.from({length: 14}).map((_, i) => (
            <circle key={i} cx={-200 + (i % 5) * 100 + (Math.floor(i / 5) % 2) * 50} cy={-110 + Math.floor(i / 5) * 110} r={22 + (i % 3) * 6} fill="#E0B020" />
          ))}
        </g>
        {Array.from({length: 7}).map((_, i) => {
          const t = ((f + i * 17) % 50) / 50;
          const dx = 300 + i * 80, dy = 420 + t * 220;
          return <path key={i} d={`M${dx},${dy} q-26,42 0,64 q26,-22 0,-64z`} fill={WATER} stroke={INK} strokeWidth={4} opacity={f < 150 ? 1 - t * 0.6 : 0} />;
        })}
        {f > 160 && (
          <g transform={`translate(540 820) scale(${x}) rotate(${(1 - x) * 30})`} opacity={x}>
            <path d="M-230,-230 L230,230 M230,-230 L-230,230" stroke={RED} strokeWidth={60} strokeLinecap="round" />
            <path d="M-230,-230 L230,230 M230,-230 L-230,230" stroke={INK} strokeWidth={8} strokeLinecap="round" fill="none" opacity={0.35} />
          </g>
        )}
      </svg>
      {f > 30 && f < 160 && <Pill text="water soaks in?" x={540} y={1290} at={30} bg={SKY} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

/* ---------- 3. clue: damaged nerve = smooth finger ---------- */
const Clue: React.FC = () => {
  const f = useCurrentFrame();
  const wr = interpolate(f, [100, 190], [0, 1], clamp);
  const lens = interpolate(f, [90, 200], [0, 1], {...clamp, easing: ease});
  const lx = 330 + lens * 420, ly = 560;
  return (
    <AbsoluteFill>
      {f < 205 ? (
        <Big y={130} size={150} color={YEL} at={20}>1930s<span style={{fontSize: 80, color: '#fff'}}> 🔍</span></Big>
      ) : <Slam words={['NERVE', 'TEST']} at={208} y={130} size={140} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Finger x={330} y={1250} s={0.95} wr={wr} seed="ok" nerve={interpolate(f, [130, 150], [0, 1], clamp)} />
        <Finger x={750} y={1250} s={0.95} wr={0} seed="cut" nerve={interpolate(f, [160, 180], [0, 1], clamp)} cut />
        <T x={330} y={1360} size={58} o={interpolate(f, [120, 140], [0, 1], clamp)} color={GREEN}>nerve ok</T>
        <T x={750} y={1360} size={58} o={interpolate(f, [170, 190], [0, 1], clamp)} color={RED}>nerve hurt</T>
        <g transform={`translate(${lx} ${ly}) rotate(-20)`} opacity={interpolate(f, [80, 95], [0, 1], clamp)}>
          <circle r={110} fill="#ffffff22" stroke={INK} strokeWidth={26} />
          <circle r={110} fill="none" stroke={CREAM} strokeWidth={12} />
          <rect x={-20} y={110} width={40} height={170} rx={16} fill={ORG} stroke={INK} strokeWidth={8} />
        </g>
      </svg>
      {f > 190 && <Pill text="stays smooth!" x={750} y={330} at={190} bg={RED} size={50} />}
      <Huh mood="thinking" x={130} y={330} h={210} at={20} />
    </AbsoluteFill>
  );
};

/* ---------- 4. squeeze: nerve tells vessels to squeeze ---------- */
const Squeeze: React.FC = () => {
  const f = useCurrentFrame();
  const sq = interpolate(f, [120, 175], [1, 0.35], {...clamp, easing: ease});
  const flow = f * (2 + 6 * sq);
  return (
    <AbsoluteFill>
      {f < 40 ? <Big y={140} size={96} color="#fff">water = trigger 💧</Big> : f < 165 ? <Big y={140} size={96} at={40}>nerve → vessels ⚡</Big> : <Slam words={['SQUEEZE!']} at={168} y={140} size={150} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* cutaway box: skin on top, padding, vessels */}
        <rect x={80} y={440} width={920} height={760} rx={40} fill={PAD} stroke={INK} strokeWidth={12} />
        <rect x={80} y={440} width={920} height={110} rx={40} fill={SKIN} stroke={INK} strokeWidth={12} />
        <T x={540} y={520} size={52} color={INK}>skin</T>
        {[760, 960].map((vy, k) => {
          const th = 70 * sq;
          return (
            <g key={k}>
              <rect x={100} y={vy - th / 2} width={880} height={th} rx={th / 2} fill={VESSEL} stroke={INK} strokeWidth={8} />
              {Array.from({length: 9}).map((_, i) => {
                const cx = 100 + ((i * 110 + flow * (k ? -1 : 1)) % 880 + 880) % 880;
                return <circle key={i} cx={cx} cy={vy} r={Math.max(4, 22 * sq)} fill="#FF8C99" />;
              })}
            </g>
          );
        })}
        {/* nerve with pulses */}
        <path d="M540,1300 C540,1150 300,1100 300,860" stroke={NERVE} strokeWidth={16} fill="none" strokeLinecap="round" />
        {f > 60 && Array.from({length: 3}).map((_, i) => {
          const t = ((f - 60 + i * 15) % 45) / 45;
          const px = 540 - 240 * t, py = 1300 - 440 * t;
          return <circle key={i} cx={px} cy={py} r={20} fill="#fff" stroke={YEL} strokeWidth={8} />;
        })}
        {f > 160 && [760, 960].map((vy, k) => (
          <g key={k} opacity={interpolate(f, [160, 175], [0, 1], clamp)}>
            <path d={`M60,${vy - 70} l40,40 M60,${vy + 70} l40,-40 M1020,${vy - 70} l-40,40 M1020,${vy + 70} l-40,-40`} stroke={YEL} strokeWidth={14} strokeLinecap="round" />
          </g>
        ))}
      </svg>
      <Pill text="blood vessels" x={780} y={1260} at={110} bg={VESSEL} size={46} />
    </AbsoluteFill>
  );
};

/* ---------- 5. buckle: pad shrinks, skin stays the same size ---------- */
const Buckle: React.FC = () => {
  const f = useCurrentFrame();
  const sh = interpolate(f, [70, 110], [0, 1], {...clamp, easing: ease});
  const bk = interpolate(f, [190, 225], [0, 1], {...clamp, easing: ease});
  const L = 840, x0 = 120;
  const base = 1120, padH = 380 - 120 * sh;
  const top = base - padH;
  // skin keeps length L; when the pad shrinks it waves into ridges
  const amp = 48 * Math.max(sh * 0.35, bk);
  const pts: string[] = [];
  for (let k = 0; k <= 84; k++) {
    const x = x0 + (k / 84) * L;
    pts.push(`${x},${top - amp * (0.5 + 0.5 * Math.sin((k / 84) * Math.PI * 12 - Math.PI / 2))}`);
  }
  return (
    <AbsoluteFill>
      {f < 190 ? <Big y={140} size={92} color="#fff">pad shrinks ↓ skin stays</Big> : <Slam words={['BUCKLE!']} at={192} y={140} size={160} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={x0} y={top} width={L} height={padH} fill={PAD} stroke={INK} strokeWidth={10} />
        <polyline points={pts.join(' ')} fill="none" stroke={INK} strokeWidth={46} strokeLinejoin="round" strokeLinecap="round" />
        <polyline points={pts.join(' ')} fill="none" stroke={SKIN} strokeWidth={30} strokeLinejoin="round" strokeLinecap="round" />
        <rect x={x0} y={base} width={L} height={70} fill={SKIN2} stroke={INK} strokeWidth={10} />
        {/* height arrow */}
        <Arrow d={`M1010,${base - 380} L1010,${top + 10}`} progress={sh} color={YEL} w={14} />
        {/* skin length ruler */}
        <g opacity={interpolate(f, [120, 140], [0, 1], clamp)}>
          <line x1={x0} y1={top - 130} x2={x0 + L} y2={top - 130} stroke={TEAL} strokeWidth={10} strokeDasharray="20 14" />
          <T x={540} y={top - 150} size={50} color={TEAL}>same size skin</T>
        </g>
        {/* rug analogy */}
        <g transform="translate(540 1290)" opacity={interpolate(f, [200, 215], [0, 1], clamp)}>
          
        </g>
      </svg>
      {f > 205 && <Pill text="like a pushed rug" x={540} y={1360} at={205} bg={ORG} size={50} />}
    </AbsoluteFill>
  );
};

/* ---------- 6. treads: rain treads like a tire ---------- */
const Treads: React.FC = () => {
  const f = useCurrentFrame();
  const tire = spring({frame: f - 110, fps: FPS, config: {damping: 11}});
  const rot = f * 1.2;
  return (
    <AbsoluteFill>
      {f < 85 ? <Big y={140} size={110} color="#fff">but why? 🤔</Big> : <Slam words={['RAIN', 'TREADS?']} at={88} y={140} size={140} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Finger x={300} y={1280} s={0.9} wr={1} seed="tread" rot={-6} />
        {Array.from({length: 8}).map((_, i) => {
          const t = ((f + i * 9) % 40) / 40;
          return <circle key={i} cx={300 + (i % 2 ? 1 : -1) * (40 + t * 180)} cy={760 + (i % 4) * 60 + t * 30} r={14} fill={WATER} stroke={INK} strokeWidth={4} opacity={1 - t} />;
        })}
        <g transform={`translate(790 860) scale(${tire})`}>
          <g transform={`rotate(${rot})`}>
            <circle r={210} fill="#2A2A3F" stroke={INK} strokeWidth={12} />
            {Array.from({length: 16}).map((_, i) => (
              <rect key={i} x={-18} y={-210} width={36} height={56} rx={6} fill="#4A4A66" transform={`rotate(${i * 22.5})`} />
            ))}
            <circle r={110} fill={GREY} stroke={INK} strokeWidth={10} />
            <circle r={30} fill={INK} />
          </g>
          {Array.from({length: 6}).map((_, i) => {
            const t = ((f + i * 7) % 30) / 30;
            return <circle key={i} cx={-60 + i * 25 - t * 80} cy={220 + t * 50} r={12} fill={WATER} opacity={1 - t} />;
          })}
        </g>
        <T x={790} y={1140} size={56} o={tire}>tire treads</T>
        <T x={300} y={1370} size={56} o={interpolate(f, [130, 150], [0, 1], clamp)}>finger treads?</T>
      </svg>
    </AbsoluteFill>
  );
};

/* ---------- 7. marbles: 12% faster with wet marbles, dry = no difference ---------- */
const Lane: React.FC<{y: number; speed: number; label: string; color: string; f: number}> = ({y, speed, label, color, f}) => {
  const t = (f * speed) % 60 / 60;
  const mx = 230 + t * 620, my = y - 40 - Math.sin(t * Math.PI) * 130;
  return (
    <g>
      <path d={`M130,${y - 40} q100,70 200,0`} fill="#ffffff22" stroke="#fff" strokeWidth={10} />
      <path d={`M750,${y - 40} q100,70 200,0`} fill="#ffffff22" stroke="#fff" strokeWidth={10} />
      {[0, 1, 2].map((i) => <circle key={i} cx={190 + i * 40} cy={y - 22 + (i % 2) * -18} r={24} fill={color} stroke={INK} strokeWidth={6} />)}
      <circle cx={mx} cy={my} r={30} fill={color} stroke={INK} strokeWidth={7} />
      <circle cx={mx - 9} cy={my - 9} r={8} fill="#fff" opacity={0.8} />
      <T x={540} y={y + 70} size={50}>{label}</T>
    </g>
  );
};
const Marbles: React.FC = () => {
  const f = useCurrentFrame();
  const dry = f > 185;
  return (
    <AbsoluteFill>
      {!dry ? (
        <Big y={130} size={170} at={95}><Count to={12} at={97} len={30} suffix="%" /><span style={{fontSize: 80, color: '#fff'}}> faster</span></Big>
      ) : <Big y={150} size={100} at={186} color="#fff">dry marbles: same</Big>}
      {f < 95 && <Big y={150} size={92} color="#fff">2013 · wet marbles 🔵</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Lane y={700} speed={dry ? 1 : 1.12} label={dry ? 'wrinkly' : 'wrinkly 🖐️'} color={dry ? CREAM : SKY} f={f} />
        <Lane y={1080} speed={1} label="smooth" color={dry ? CREAM : SKY} f={f} />
        {!dry && f > 125 && <T x={960} y={600} size={70} color={GREEN} o={interpolate(f, [125, 140], [0, 1], clamp)}>WIN</T>}
      </svg>
      {dry && <Pill text="no difference at all" x={540} y={1330} at={220} bg={GREY} size={52} />}
    </AbsoluteFill>
  );
};

/* ---------- 8. argue: 2013 vs 2014 ---------- */
const Card: React.FC<{x: number; at: number; year: string; line: string; mark: string; bg: string; from: number}> = ({x, at, year, line, mark, bg, from}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 12}});
  return (
    <div style={{position: 'absolute', left: x + (1 - s) * from, top: 470, width: 420, height: 520, borderRadius: 40, background: bg, boxShadow: `0 14px 0 ${INK}`, border: `8px solid ${INK}`,
      textAlign: 'center', fontFamily: 'B8', color: INK, opacity: s, transform: `rotate(${(1 - s) * 8 + Math.sin(f / 10) * 1.5}deg)`}}>
      <div style={{fontSize: 110, marginTop: 30}}>{year}</div>
      <div style={{fontSize: 56, lineHeight: 1.05, marginTop: 10, padding: '0 20px'}}>{line}</div>
      <div style={{fontSize: 120, marginTop: 20}}>{mark}</div>
    </div>
  );
};
const Argue: React.FC = () => {
  const f = useCurrentFrame();
  const vs = spring({frame: f - 100, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill>
      {f < 125 ? <Big y={140} size={100} color="#fff">Berlin tried again 🇩🇪</Big> : <Slam words={['STILL', 'ARGUING']} at={128} y={150} size={108} />}
      <Card x={70} at={0} year="2013" line="12% faster" mark="✅" bg={GREEN} from={-500} />
      <Card x={590} at={60} year="2014" line="no boost" mark="❌" bg={ORG} from={500} />
      <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 120, color: YEL, textShadow: OUT, transform: `scale(${vs})`}}>VS</div>
      <Huh mood="thinking" x={540} y={1030} h={300} at={130} />
    </AbsoluteFill>
  );
};

/* ---------- 9. twist: same pattern every time ---------- */
const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const wr = interpolate(f, [60, 150], [0, 1], clamp);
  const merge = interpolate(f, [165, 205], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 160 ? <Big y={140} size={100} color="#fff">2025 study 🔬</Big> : <Slam words={['SAME', 'PATTERN']} at={165} y={150} size={118} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Finger x={300 + merge * 240} y={1220} s={0.95} wr={wr} seed="same" />
        <g opacity={1 - merge * 0.55}>
          <Finger x={780 - merge * 240} y={1220} s={0.95} wr={wr} seed="same" color="#F5C4A3" />
        </g>
        <T x={300} y={1330} size={56} o={1 - merge}>day 1</T>
        <T x={780} y={1330} size={56} o={1 - merge}>day 2</T>
        {merge > 0.95 && <T x={540} y={1330} size={70} color={GREEN}>✔ match</T>}
      </svg>
      <Huh mood="shocked" x={910} y={360} h={220} at={170} />
    </AbsoluteFill>
  );
};

/* ---------- 10. ending: at-home soap test + comment ask ---------- */
const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const soap = spring({frame: f - 30, fps: FPS, config: {damping: 9}});
  const which = f > 134;
  const pulseA = which ? 1 + 0.08 * Math.max(0, Math.sin(f / 5)) : 1;
  const pulseB = which ? 1 + 0.08 * Math.max(0, -Math.sin(f / 5)) : 1;
  const tap = f > 205;
  const hand = interpolate(f, [175, 205], [1, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {!which ? <Big y={140} size={100} color="#fff">try it next bath 🛁</Big> : <Slam words={['WHICH', 'WINS?']} at={136} y={140} size={140} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(270 900) scale(${pulseA}) translate(-270 -900)`}>
          <Finger x={270} y={1060} s={0.75} wr={1} seed="soapA" rot={8} />
          <T x={270} y={1150} size={56}>pruney</T>
        </g>
        <g transform={`translate(810 900) scale(${pulseB}) translate(-810 -900)`}>
          <Finger x={810} y={1060} s={0.75} wr={0} seed="soapB" rot={-8} />
          <T x={810} y={1150} size={56}>dry</T>
        </g>
        <g transform={`translate(540 ${700 + Math.sin(f / 7) * 20}) scale(${soap}) rotate(${Math.sin(f / 9) * 8})`}>
          <rect x={-120} y={-70} width={240} height={140} rx={60} fill={SOAP} stroke={INK} strokeWidth={10} />
          <circle cx={-40} cy={-20} r={18} fill="#fff" opacity={0.8} />
          {Array.from({length: 4}).map((_, i) => {
            const t = ((f + i * 12) % 48) / 48;
            return <circle key={i} cx={-80 + i * 55} cy={-80 - t * 120} r={14 + i * 3} fill="none" stroke="#fff" strokeWidth={5} opacity={1 - t} />;
          })}
        </g>
      </svg>
      {f > 165 && (
        <div style={{position: 'absolute', left: 290, top: 1220, width: 500, height: 110, borderRadius: 999, background: tap ? GREY : PINK, boxShadow: OUT,
          fontFamily: 'B8', fontSize: 56, color: '#fff', textAlign: 'center', lineHeight: '110px', transform: `scale(${spring({frame: f - 165, fps: FPS, config: {damping: 10}}) * (tap && f < 212 ? 0.9 : 1)})`}}>
          {tap ? 'following ✓' : 'comment 👇 + follow'}
        </div>
      )}
      {f > 170 && <div style={{position: 'absolute', left: 620 + hand * 260, top: 1260 + hand * 160, fontSize: 120}}>👆</div>}
      <Img src={staticFile('laughing.png')} style={{position: 'absolute', left: 840, top: 310, height: 200}} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SKY}, myth: {C: Myth, hue: ORG}, clue: {C: Clue, hue: PURPLE}, squeeze: {C: Squeeze, hue: RED},
  buckle: {C: Buckle, hue: PINK}, treads: {C: Treads, hue: TEAL}, marbles: {C: Marbles, hue: SKY}, argue: {C: Argue, hue: ORG},
  twist: {C: Twist, hue: PURPLE}, cta: {C: Ask, hue: PINK},
};
