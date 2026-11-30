import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'is your latte costing you a house?';
export const segs = timing;

const GREEN = '#3DBE7A', SKIN = '#F2C39B', PURPLE = '#9B7BFF', BROWN = '#8A5A3B', FOAM = '#F5E6CC', GOLD = '#FFC93C', HAIR = '#5A3A2A';

/* ---------- characters & props ---------- */

/** Mia: ponytail, teal hoodie. mood happy / wow / think. */
const Mia: React.FC<{x: number; y: number; s?: number; mood?: 'happy' | 'wow' | 'think'; at?: number; cup?: boolean}> = ({x, y, s = 1, mood = 'happy', at = 0, cup = true}) => {
  const f = useCurrentFrame();
  const p = spring({frame: f - at, fps: FPS, config: {damping: 11}});
  const bob = Math.sin(f / 7) * 5;
  const sip = cup ? Math.max(0, Math.sin(f / 22)) * 8 : 0;
  return (
    <svg width={320 * s} height={480 * s} viewBox="0 0 320 480" style={{position: 'absolute', left: x - 160 * s, top: y + bob + (1 - p) * 400, overflow: 'visible', opacity: p > 0.02 ? 1 : 0}}>
      {/* ponytail */}
      <path d="M 230 90 Q 300 110 280 220 Q 260 170 222 150 Z" fill={HAIR} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <rect x={70} y={240} width={180} height={220} rx={80} fill={TEAL} stroke={INK} strokeWidth={10} />
      <path d="M 120 250 Q 160 300 200 250" fill="none" stroke={INK} strokeWidth={7} />
      <circle cx={160} cy={140} r={98} fill={SKIN} stroke={INK} strokeWidth={10} />
      <path d="M 64 140 Q 60 40 160 40 Q 262 40 256 140 Q 220 80 160 86 Q 100 80 64 140 Z" fill={HAIR} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={125} cy={150} r={11} fill={INK} /><circle cx={195} cy={150} r={11} fill={INK} />
      <circle cx={105} cy={185} r={14} fill={PINK} opacity={0.5} /><circle cx={215} cy={185} r={14} fill={PINK} opacity={0.5} />
      {mood === 'happy' && <path d="M 130 196 Q 160 222 190 196" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx={160} cy={204} rx={15} ry={19} fill={INK} />}
      {mood === 'think' && <path d="M 135 206 L 185 200" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {cup && (
        <g transform={`translate(250 ${290 - sip}) scale(0.55)`}>
          <Cup />
        </g>
      )}
    </svg>
  );
};

/** Takeaway latte cup (no logo), drawn around origin, ~180 x 240. */
const Cup: React.FC<{steam?: boolean}> = ({steam = true}) => {
  const f = useCurrentFrame();
  return (
    <g>
      {steam && [0, 1, 2].map((k) => {
        const t = ((f + k * 20) % 60) / 60;
        return <path key={k} d={`M ${-40 + k * 40} -150 q 14 -20 0 -40 q -14 -20 0 -40`} fill="none" stroke="#ffffff" strokeWidth={9} strokeLinecap="round" opacity={0.7 * (1 - t)} transform={`translate(0 ${-t * 40})`} />;
      })}
      <path d="M -80 -100 L 80 -100 L 62 120 L -62 120 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -74 -30 L 74 -30 L 68 50 L -68 50 Z" fill={BROWN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -24 0 Q 0 -22 24 0 Q 0 26 -24 0 Z" fill={FOAM} />
      <rect x={-94} y={-134} width={188} height={38} rx={14} fill="#fff" stroke={INK} strokeWidth={10} />
    </g>
  );
};

const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 34}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={GOLD} stroke={INK} strokeWidth={7} />
    <text y={r * 0.38} textAnchor="middle" fontFamily="B8" fontSize={r * 1.1} fill={INK}>$</text>
  </g>
);

const House: React.FC<{s?: number; color?: string}> = ({s = 1, color = RED}) => (
  <g transform={`scale(${s})`}>
    <path d="M -130 0 L 0 -115 L 130 0 Z" fill={color} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <rect x={-104} y={0} width={208} height={150} fill={CREAM} stroke={INK} strokeWidth={12} />
    <rect x={-30} y={56} width={60} height={94} fill={ORG} stroke={INK} strokeWidth={9} />
    <rect x={-86} y={30} width={44} height={44} fill={SKY} stroke={INK} strokeWidth={8} />
    <rect x={42} y={30} width={44} height={44} fill={SKY} stroke={INK} strokeWidth={8} />
  </g>
);

const Car: React.FC<{s?: number; spin?: number}> = ({s = 1, spin = 0}) => (
  <g transform={`scale(${s})`}>
    <path d="M -150 40 L -150 -10 Q -140 -30 -100 -34 L -60 -90 L 60 -90 L 110 -34 Q 150 -30 150 0 L 150 40 Z" fill={SKY} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    <path d="M -44 -76 L -12 -76 L -12 -36 L -78 -36 Z M 6 -76 L 50 -76 L 84 -36 L 6 -36 Z" fill={CREAM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[-90, 90].map((cx) => (
      <g key={cx} transform={`translate(${cx} 44) rotate(${spin})`}>
        <circle r={38} fill={INK} /><circle r={16} fill="#ccc" /><line x1={-16} y1={0} x2={16} y2={0} stroke={INK} strokeWidth={5} />
      </g>
    ))}
  </g>
);

/** Glass jar; fill 0..1 shows coins inside. */
const Jar: React.FC<{x: number; y: number; fill: number; s?: number}> = ({x, y, fill, s = 1}) => {
  const coins: [number, number][] = [];
  for (let row = 0; row < 7; row++) for (let c = 0; c < 4; c++) coins.push([-105 + c * 70 + (row % 2) * 30, 330 - row * 52]);
  const shown = Math.round(fill * coins.length);
  return (
    <svg width={420 * s} height={520 * s} viewBox="-210 -40 420 520" style={{position: 'absolute', left: x - 210 * s, top: y - 260 * s, overflow: 'visible'}}>
      <rect x={-120} y={-30} width={240} height={50} rx={14} fill={ORG} stroke={INK} strokeWidth={10} />
      <path d="M -150 30 Q -170 60 -170 120 L -170 380 Q -170 440 -110 440 L 110 440 Q 170 440 170 380 L 170 120 Q 170 60 150 30 Z" fill="#ffffff22" stroke={INK} strokeWidth={10} />
      {coins.slice(0, shown).map(([cx, cy], i) => <Coin key={i} x={cx} y={cy + 60} r={30} />)}
      <path d="M -130 120 L -130 340" stroke="#ffffff88" strokeWidth={14} strokeLinecap="round" />
    </svg>
  );
};

const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const cupIn = spring({frame: f - 2, fps: FPS, config: {damping: 10}});
  const houseIn = spring({frame: f - 40, fps: FPS, config: {damping: 10}});
  const arrow = interpolate(f, [30, 50], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(270 640) scale(${1.25 * cupIn}) rotate(${Math.sin(f / 9) * 4})`}><Cup /></g>
        <Arrow d="M 420 600 Q 540 500 640 600" progress={arrow} w={16} />
        <g transform={`translate(790 650) scale(${houseIn})`}><House s={1.05} /></g>
      </svg>
      <Pill text="$5" x={270} y={330} at={12} bg={YEL} color={INK} size={70} />
      <div style={{position: 'absolute', left: 690, width: 200, top: 300, textAlign: 'center', ...bigNum(110, '#fff'), opacity: f > 50 ? 1 : 0,
        transform: `scale(${spring({frame: f - 50, fps: FPS, config: {damping: 8}})})`}}>?!</div>
      {f > 100 && <Slam words={["let's", 'do', 'the', 'math']} y={950} size={100} at={100} gap={5} />}
      {f > 160 && <Pill text="the answer is weird" x={540} y={1230} at={160} bg={PINK} size={54} />}
      <Huh mood="curious" x={940} y={1000} h={180} at={150} />
    </AbsoluteFill>
  );
};

const Daily: React.FC = () => {
  const f = useCurrentFrame();
  const cups = 30;
  return (
    <AbsoluteFill>
      <Mia x={250} y={200} s={0.85} mood="happy" at={0} />
      <Pill text="1 latte / day" x={720} y={260} at={10} bg={TEAL} size={52} />
      <Pill text="$5 each" x={720} y={370} at={30} bg={YEL} color={INK} size={52} />
      {/* a month of cups */}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {Array.from({length: cups}).map((_, i) => {
          const at = 50 + i * 2.2;
          const a = spring({frame: f - at, fps: FPS, config: {damping: 11}});
          const cx = 130 + (i % 10) * 92, cy = 740 + Math.floor(i / 10) * 130;
          return <g key={i} transform={`translate(${cx} ${cy}) scale(${0.36 * a})`}><Cup steam={false} /></g>;
        })}
      </svg>
      <div style={{position: 'absolute', left: 80, top: 1100, ...bigNum(80), opacity: f > 110 ? 1 : 0}}>
        <Count to={150} at={110} len={30} prefix="~$" /><span style={{fontSize: 46, color: '#fff'}}> / month</span>
      </div>
      <div style={{position: 'absolute', left: 80, top: 1220, ...bigNum(80, ORG), opacity: f > 160 ? 1 : 0}}>
        <Count to={1825} at={160} len={35} prefix="$" /><span style={{fontSize: 46, color: '#fff'}}> / year</span>
      </div>
    </AbsoluteFill>
  );
};

const JarScene: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [25, 160], [0, 1], {...clamp, easing: ease});
  const yrs = Math.round(30 * fill);
  return (
    <AbsoluteFill>
      <Pill text={`year ${yrs}`} x={540} y={200} at={0} bg={yrs >= 30 ? GREEN : SKY} color={INK} size={62} />
      <Jar x={540} y={700} fill={fill} s={1.15} />
      {/* coin dropping in */}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {f < 160 && <Coin x={540 + Math.sin(f / 3) * 20} y={300 + ((f * 9) % 160)} r={30} />}
      </svg>
      <div style={{position: 'absolute', top: 1060, width: '100%', textAlign: 'center', ...bigNum(120)}}>
        <Count to={54750} at={25} len={135} prefix="$" />
      </div>
      <Mia x={160} y={940} s={0.55} mood={f > 170 ? 'wow' : 'happy'} at={8} cup={false} />
      {f > 175 && <Pill text="nice!" x={860} y={1000} at={175} bg={PINK} size={64} />}
      <div style={{position: 'absolute', top: 1260, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 40, color: CREAM, opacity: f > 40 ? 0.85 : 0}}>$1,825 × 30 years, no growth</div>
    </AbsoluteFill>
  );
};

const Grow: React.FC = () => {
  const f = useCurrentFrame();
  const X0 = 140, X1 = 980, Y0 = 1080, Y1 = 420; // chart box
  const max = 190000;
  const pt = (yr: number, v: number) => `${X0 + (X1 - X0) * (yr / 30)} ${Y0 - (Y0 - Y1) * (v / max)}`;
  const saved = 'M ' + Array.from({length: 31}, (_, y) => pt(y, 1800 * y)).join(' L ');
  const r = 0.07 / 12;
  const grown = 'M ' + Array.from({length: 31}, (_, y) => pt(y, 150 * ((1 + r) ** (12 * y) - 1) / r)).join(' L ');
  const p1 = interpolate(f, [10, 50], [0, 1], {...clamp, easing: ease});
  const p2 = interpolate(f, [60, 170], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text="say it grows 7% a year" x={540} y={210} at={0} bg={GREEN} color={INK} size={54} />
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 34, color: CREAM, opacity: 0.8}}>a made-up example, not a promise</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={X0} y1={Y0} x2={X1} y2={Y0} stroke="#ffffff66" strokeWidth={6} />
        <line x1={X0} y1={Y0} x2={X0} y2={Y1 - 20} stroke="#ffffff66" strokeWidth={6} />
        <Arrow d={saved} color={SKY} progress={p1} w={14} />
        <Arrow d={grown} color={YEL} progress={p2} w={18} />
        {p2 > 0.98 && <g transform={`translate(${X1} ${Y0 - (Y0 - Y1) * (183000 / max)}) scale(${spring({frame: f - 170, fps: FPS, config: {damping: 8}})})`}><Coin x={0} y={0} r={40} /></g>}
      </svg>
      <div style={{position: 'absolute', left: 140, top: 1100, fontFamily: 'B8', fontSize: 40, color: '#fff'}}>0</div>
      <div style={{position: 'absolute', left: 860, top: 1100, fontFamily: 'B8', fontSize: 40, color: '#fff'}}>30 yrs</div>
      <div style={{position: 'absolute', left: 640, top: 880, fontFamily: 'B8', fontSize: 44, color: SKY, opacity: p1 > 0.9 ? 1 : 0, textShadow: `0 4px 0 ${INK}`}}>jar: $55k</div>
      <div style={{position: 'absolute', left: 230, top: 400, ...bigNum(104), opacity: f > 70 ? 1 : 0}}>
        <Count to={180000} at={70} len={110} prefix="~$" />
      </div>
      <div style={{position: 'absolute', left: 240, top: 530, fontFamily: 'B8', fontSize: 46, color: '#fff', opacity: f > 80 ? 1 : 0, textShadow: `0 4px 0 ${INK}`}}>invested</div>
      {f > 190 && <Slam words={['×3', 'more!']} y={1230} size={90} at={190} gap={6} />}
      <Huh mood="shocked" x={930} y={1180} h={170} at={185} />
    </AbsoluteFill>
  );
};

const Origin: React.FC = () => {
  const f = useCurrentFrame();
  const book = spring({frame: f - 6, fps: FPS, config: {damping: 11}});
  const open = interpolate(f, [30, 60], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text='"the latte factor"' x={540} y={220} at={0} bg={ORG} size={62} />
      {/* generic book, no real cover */}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(330 620) scale(${book}) rotate(${-6 + open * 6})`}>
          <rect x={-150} y={-190} width={300} height={380} rx={16} fill={PURPLE} stroke={INK} strokeWidth={12} />
          <rect x={-150} y={-190} width={40} height={380} fill="#7a5ce0" stroke={INK} strokeWidth={10} />
          <g transform="translate(20 -40) scale(0.55)"><Cup steam={false} /></g>
          <rect x={-80} y={90} width={200} height={20} rx={8} fill={CREAM} />
          <rect x={-80} y={125} width={150} height={20} rx={8} fill={CREAM} />
        </g>
      </svg>
      <Pill text="David Bach" x={330} y={900} at={40} bg={CREAM} color={INK} size={50} />
      <Pill text="1999" x={330} y={1000} at={60} bg={SKY} color={INK} size={56} />
      <div style={{position: 'absolute', left: 520, top: 480, width: 520, textAlign: 'center', fontFamily: 'B8', fontSize: 50, color: '#fff', opacity: f > 130 ? 1 : 0}}>his version:</div>
      <div style={{position: 'absolute', left: 500, top: 570, width: 560, textAlign: 'center', ...bigNum(80), opacity: f > 140 ? 1 : 0,
        transform: `scale(${spring({frame: f - 140, fps: FPS, config: {damping: 9}})})`}}>
        <Count to={2000000} at={140} len={50} prefix="$" />+
      </div>
      {f > 200 && <Pill text="assumed 11% every year" x={770} y={780} at={200} bg={RED} size={40} />}
      <Huh mood="thinking" x={800} y={950} h={220} at={205} />
    </AbsoluteFill>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame();
  const h = spring({frame: f - 50, fps: FPS, config: {damping: 10}});
  const c = spring({frame: f - 150, fps: FPS, config: {damping: 10}});
  const drive = interpolate(f, [150, 200], [-500, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text="the weird part" x={540} y={210} at={0} bg={PINK} size={60} />
      <div style={{position: 'absolute', top: 290, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 40, color: CREAM, opacity: f > 20 ? 0.9 : 0}}>average US household, per year</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(270 620) scale(${h})`}><House s={1.1} /></g>
        <g transform={`translate(${270 + drive} 1050) scale(${c})`}><Car s={1.1} spin={f * 12} /></g>
      </svg>
      <div style={{position: 'absolute', left: 520, top: 520, ...bigNum(110), opacity: f > 55 ? 1 : 0}}>
        <Count to={27790} at={55} len={50} prefix="$" />
      </div>
      <div style={{position: 'absolute', left: 530, top: 660, fontFamily: 'B8', fontSize: 50, color: '#fff', opacity: f > 70 ? 1 : 0}}>housing</div>
      <div style={{position: 'absolute', left: 520, top: 930, ...bigNum(110, SKY), opacity: f > 155 ? 1 : 0}}>
        <Count to={13492} at={155} len={50} prefix="$" />
      </div>
      <div style={{position: 'absolute', left: 530, top: 1070, fontFamily: 'B8', fontSize: 50, color: '#fff', opacity: f > 170 ? 1 : 0}}>getting around</div>
      <div style={{position: 'absolute', left: 60, top: 1250, fontFamily: 'B6', fontSize: 30, color: CREAM, opacity: 0.7}}>BLS, 2025 data</div>
    </AbsoluteFill>
  );
};

const Half: React.FC = () => {
  const f = useCurrentFrame();
  const R = 250, C = 2 * Math.PI * R;
  const big = interpolate(f, [10, 70], [0, 0.504], {...clamp, easing: ease});
  const small = interpolate(f, [120, 150], [0, 0.05], {...clamp, easing: ease});
  const pop = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 690) scale(${pop}) rotate(-90)`}>
          <circle r={R} fill="none" stroke="#ffffff22" strokeWidth={150} />
          <circle r={R} fill="none" stroke={RED} strokeWidth={150} strokeDasharray={`${C * big} ${C}`} />
          <circle r={R} fill="none" stroke={YEL} strokeWidth={150} strokeDasharray={`${C * small} ${C}`} strokeDashoffset={-C * 0.62} />
          <circle r={R + 75} fill="none" stroke={INK} strokeWidth={8} />
          <circle r={R - 75} fill="none" stroke={INK} strokeWidth={8} />
        </g>
        <g transform={`translate(540 690) scale(${0.45 * pop})`}><House s={0.9} /></g>
      </svg>
      <div style={{position: 'absolute', left: 640, top: 360, ...bigNum(96, '#fff'), opacity: f > 60 ? 1 : 0, transform: `scale(${spring({frame: f - 60, fps: FPS, config: {damping: 8}})})`}}>
        <Marker at={64} color={RED}>½</Marker>
      </div>
      <Pill text="housing + getting around" x={540} y={240} at={20} bg={RED} size={46} />
      {f > 125 && <Pill text="all eating out: ~$4,100" x={540} y={1110} at={125} bg={YEL} color={INK} size={52} />}
      {f > 150 && <div style={{position: 'absolute', top: 1200, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 50, color: '#fff'}}>(coffee is just a slice of that)</div>}
      <Huh mood="shocked" x={130} y={900} h={180} at={140} />
    </AbsoluteFill>
  );
};

const Compare: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [120, 160], [0, 14], {...clamp, easing: ease}) + (f > 160 ? Math.sin((f - 160) / 3) * Math.max(0, 1 - (f - 160) / 30) * 3 : 0);
  const rad = (tilt * Math.PI) / 180;
  const L = 330;
  const lx = 540 - L * Math.cos(rad), ly = 720 + L * Math.sin(rad);
  const rx = 540 + L * Math.cos(rad), ry = 720 - L * Math.sin(rad);
  const pan = (x: number, y: number, color: string) => (
    <g transform={`translate(${x} ${y})`}>
      <line x1={0} y1={0} x2={-110} y2={150} stroke={INK} strokeWidth={6} /><line x1={0} y1={0} x2={110} y2={150} stroke={INK} strokeWidth={6} />
      <path d="M -150 150 L 150 150 Q 130 210 0 210 Q -130 210 -150 150 Z" fill={color} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    </g>
  );
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <path d="M 540 720 L 470 1060 L 610 1060 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={ORG} strokeWidth={14} strokeLinecap="round" />
        {pan(lx, ly, RED)}
        {pan(rx, ry, SKY)}
        <g transform={`translate(${lx} ${ly + 110}) scale(${0.42 * spring({frame: f - 10, fps: FPS, config: {damping: 10}})})`}><House /></g>
        <g transform={`translate(${rx} ${ry + 105}) scale(${0.3 * spring({frame: f - 50, fps: FPS, config: {damping: 10}})})`}><Cup steam={false} /></g>
        <circle cx={540} cy={720} r={20} fill={YEL} stroke={INK} strokeWidth={8} />
      </svg>
      <div style={{position: 'absolute', left: 40, width: 420, top: 300, textAlign: 'center', opacity: f > 20 ? 1 : 0}}>
        <div style={{fontFamily: 'B8', fontSize: 42, color: '#fff'}}>10% less housing</div>
        <div style={bigNum(84)}><Count to={2779} at={25} len={40} prefix="$" /><span style={{fontSize: 40}}>/yr</span></div>
      </div>
      <div style={{position: 'absolute', left: 620, width: 420, top: 300, textAlign: 'center', opacity: f > 60 ? 1 : 0}}>
        <div style={{fontFamily: 'B8', fontSize: 42, color: '#fff'}}>no coffee ever</div>
        <div style={bigNum(84, SKY)}><Count to={1825} at={65} len={40} prefix="$" /><span style={{fontSize: 40}}>/yr</span></div>
      </div>
      {f > 170 && <Slam words={['1', 'big', 'choice']} y={1110} size={92} at={170} gap={5} />}
      {f > 205 && <div style={{position: 'absolute', top: 1220, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 58, color: YEL, textShadow: `0 5px 0 ${INK}`}}>
        <Marker at={210} color={PINK}>{'>'} 365 tiny ones</Marker></div>}
      <Huh mood="laughing" x={130} y={1090} h={170} at={180} />
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.6 + 0.4 * Math.sin(f / 6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 110, right: 110, top: 190, background: CREAM, color: INK, borderRadius: 30, padding: '22px 30px', fontFamily: 'B8', fontSize: 50, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`,
        transform: `scale(${spring({frame: f - 4, fps: FPS, config: {damping: 12}})})`}}>simplified story · not financial advice</div>
      <Mia x={220} y={480} s={0.75} mood="happy" at={20} />
      <Pill text="small habits add up" x={240} y={940} at={60} bg={TEAL} size={42} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <circle cx={760} cy={640} r={230} fill={YEL} opacity={0.18 * glow * (f > 110 ? 1 : 0)} />
        <g transform={`translate(760 580) scale(${0.85 * spring({frame: f - 110, fps: FPS, config: {damping: 10}})})`}><House /></g>
        <g transform={`translate(760 880) scale(${0.7 * spring({frame: f - 125, fps: FPS, config: {damping: 10}})})`}><Car spin={f * 8} /></g>
      </svg>
      {f > 150 && <Slam words={['big', 'bills', '=', 'big', 'money']} y={1140} size={78} at={150} gap={5} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG},
  daily: {C: Daily, hue: TEAL},
  jar: {C: JarScene, hue: SKY},
  grow: {C: Grow, hue: GREEN},
  origin: {C: Origin, hue: PURPLE},
  weird: {C: Weird, hue: PINK},
  half: {C: Half, hue: RED},
  compare: {C: Compare, hue: ORG},
  catch: {C: Catch, hue: TEAL},
  cta: {C: CTA, hue: PINK},
};
