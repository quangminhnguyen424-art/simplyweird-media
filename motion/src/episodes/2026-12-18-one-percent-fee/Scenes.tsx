import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'the 1% fee';
export const segs = timing;

const GREEN = '#3DBE7A', SKIN = '#E8B38E', SKIN2 = '#C98E66', PURPLE = '#9B7BFF', HAIR = '#3B2A20', HAIR2 = '#1E1A2E', GOLD = '#FFC93C', BILL = '#7ED69B', BRICK = '#E46F5A';

const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});
const small: React.CSSProperties = {fontFamily: 'B6', fontSize: 32, color: '#ffffffaa'};

/* ---------- characters & props ---------- */

/** Ben (green shirt, short hair, beard) buys. Ana (purple sweater, bun) rents. */
const Person: React.FC<{who: 'ben' | 'ana'; x: number; y: number; s?: number; mood?: 'happy' | 'wow' | 'sad' | 'smug'; at?: number; flip?: boolean; wave?: boolean}> = ({who, x, y, s = 1, mood = 'happy', at = 0, flip, wave}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const bob = Math.sin(f / 7 + (who === 'ben' ? 0 : 2)) * 5;
  const shirt = who === 'ben' ? ORG : TEAL;
  const skin = who === 'ben' ? SKIN : SKIN2;
  const arm = wave ? Math.sin(f / 4) * 22 : 0;
  return (
    <svg width={320 * s} height={480 * s} viewBox="0 0 320 480" style={{position: 'absolute', left: x - 160 * s, top: y + bob + (1 - p) * 90, overflow: 'visible', opacity: Math.min(1, p * 1.5), transform: flip ? 'scaleX(-1)' : undefined}}>
      {who === 'ana' && <circle cx={160} cy={40} r={44} fill={HAIR2} stroke={INK} strokeWidth={9} />}
      <rect x={70} y={240} width={180} height={220} rx={80} fill={shirt} stroke={INK} strokeWidth={10} />
      {who === 'ben' && <path d="M 130 246 L 160 290 L 190 246" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
      {who === 'ana' && <path d="M 100 300 L 220 300 M 100 340 L 220 340" stroke="#ffffff55" strokeWidth={10} />}
      <g transform={`rotate(${-30 + arm} 240 280)`}>
        <rect x={232} y={270} width={44} height={130} rx={22} fill={shirt} stroke={INK} strokeWidth={9} />
        <circle cx={254} cy={404} r={24} fill={skin} stroke={INK} strokeWidth={8} />
      </g>
      <circle cx={160} cy={145} r={96} fill={skin} stroke={INK} strokeWidth={10} />
      {who === 'ben' && <path d="M 72 160 Q 80 250 160 252 Q 240 250 248 160 Q 230 200 200 206 Q 160 214 120 206 Q 90 200 72 160 Z" fill={HAIR} stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
      <circle cx={125} cy={148} r={11} fill={INK} /><circle cx={195} cy={148} r={11} fill={INK} />
      {who === 'ana' && <><circle cx={105} cy={184} r={14} fill={PINK} opacity={0.5} /><circle cx={215} cy={184} r={14} fill={PINK} opacity={0.5} /></>}
      {mood === 'happy' && <path d="M 132 192 Q 160 216 188 192" fill="none" stroke={who === 'ben' ? '#fff' : INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'smug' && <path d="M 130 196 Q 170 214 194 186" fill="none" stroke={who === 'ben' ? '#fff' : INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx={160} cy={200} rx={15} ry={19} fill={who === 'ben' ? '#fff' : INK} stroke={INK} strokeWidth={4} />}
      {mood === 'sad' && <path d="M 134 208 Q 160 188 186 208" fill="none" stroke={who === 'ben' ? '#fff' : INK} strokeWidth={8} strokeLinecap="round" />}
      {who === 'ben' ? (
        <path d="M 66 130 Q 60 50 160 46 Q 262 50 254 130 Q 230 96 200 104 Q 170 82 140 100 Q 100 88 66 130 Z" fill={HAIR} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      ) : (
        <path d="M 64 150 Q 56 56 160 54 Q 264 56 256 150 Q 236 104 160 96 Q 84 104 64 150 Z" fill={HAIR2} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      )}
    </svg>
  );
};

const Bill: React.FC<{x: number; y: number; r?: number; s?: number; o?: number}> = ({x, y, r = 0, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <rect x={-60} y={-32} width={120} height={64} rx={8} fill={BILL} stroke={INK} strokeWidth={6} />
    <circle r={18} fill="#5FB97C" stroke={INK} strokeWidth={4} />
    <text y={10} textAnchor="middle" fontFamily="B8" fontSize={28} fill={INK}>$</text>
  </g>
);

const Card: React.FC<{text: string; top: number; at: number; bg?: string; size?: number}> = ({text, top, at, bg = CREAM, size = 44}) => {
  const f = useCurrentFrame();
  return <div style={{position: 'absolute', left: 110, right: 110, top, background: bg, color: INK, borderRadius: 30, padding: '16px 26px', fontFamily: 'B8', fontSize: size, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`, transform: `scale(${sp(f, at, 12)})`}}>{text}</div>;
};


const Pot: React.FC<{fill?: number; label?: string}> = ({fill = 0.5, label}) => (
  <g>
    <path d="M -130 -200 L 130 -200 L 105 0 L -105 0 Z" fill="#ffffff14" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <clipPath id="potclip"><path d="M -130 -200 L 130 -200 L 105 0 L -105 0 Z" /></clipPath>
    <rect x={-140} y={-200 * fill} width={280} height={200 * fill} fill={GOLD} clipPath="url(#potclip)" />
    {[...Array(5)].map((_, i) => <circle key={i} cx={-80 + i * 40} cy={-200 * fill + 4} r={20} fill={GOLD} stroke={INK} strokeWidth={4} clipPath="url(#potclip)" />)}
    <path d="M -130 -200 L 130 -200 L 105 0 L -105 0 Z" fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-150} y={-228} width={300} height={34} rx={14} fill={ORG} stroke={INK} strokeWidth={8} />
    {label && <text y={-90} textAnchor="middle" fontFamily="B8" fontSize={46} fill={INK}>{label}</text>}
  </g>
);

const Coin: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <circle r={26} fill={GOLD} stroke={INK} strokeWidth={6} />
    <text y={11} textAnchor="middle" fontFamily="B8" fontSize={32} fill={INK}>$</text>
  </g>
);

const MAXC = ORG, ZOEC = TEAL;
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** Pink "1%" chomper: a round mouth that bites. */
const Chomper: React.FC<{x: number; y: number; s?: number; bite: number}> = ({x, y, s = 1, bite}) => {
  const open = 10 + 30 * Math.abs(Math.sin(bite));
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={`M 0 0 L 90 ${-open} A 90 90 0 1 0 90 ${open} Z`} fill={PINK} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <circle cx={-10} cy={-45} r={12} fill={INK} />
      <text x={-30} y={50} textAnchor="middle" fontFamily="B8" fontSize={58} fill="#fff" stroke={INK} strokeWidth={3}>1%</text>
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const eaten = Math.min(1, f / 80);
  return (
    <AbsoluteFill>
      <Slam words={['the', '1%', 'fee']} y={170} size={130} at={-30} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(290 1250) scale(1.15)"><Pot fill={0.8} /></g>
        <g transform="translate(780 1250) scale(1.15)"><Pot fill={0.8 - 0.27 * eaten} /></g>
        <Chomper x={720 - 60 * Math.sin(f / 9)} y={830 + 40 * eaten} s={1.1} bite={f / 3} />
        {[0, 1, 2, 3, 4].map((i) => {
          const t = ((f + i * 9) % 45) / 45;
          return <Coin key={i} x={760 + 40 * Math.sin(i) - t * 60} y={940 - t * 90} s={0.8} o={1 - t} />;
        })}
      </svg>
      <div style={{position: 'absolute', left: 190, top: 1300, ...lab(50, ZOEC)}}>Zoe</div>
      <div style={{position: 'absolute', left: 690, top: 1300, ...lab(50, MAXC)}}>Max</div>
      {f > 30 && <Pill text="ate a third!" x={780} y={560} at={30} bg={RED} size={54} />}
    </AbsoluteFill>
  );
};

const Setup: React.FC = () => {
  const f = useCurrentFrame();
  const drop = (at: number) => interpolate(f, [at, at + 30], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Person who="ana" x={270} y={260} s={0.72} mood="happy" at={0} wave={f > 40 && f < 90} />
      <Person who="ben" x={810} y={260} s={0.72} mood="happy" at={8} flip wave={f > 60 && f < 110} />
      <div style={{position: 'absolute', left: 200, top: 200, ...lab(56, ZOEC), opacity: sp(f, 5)}}>Zoe</div>
      <div style={{position: 'absolute', left: 730, top: 200, ...lab(56, MAXC), opacity: sp(f, 12)}}>Max</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[270, 810].map((x, k) => (
          <g key={x}>
            <g transform={`translate(${x} 1330) scale(${sp(f, 20 + k * 10)})`}>
              <rect x={-170} y={-260} width={340} height={260} rx={28} fill={k ? MAXC : ZOEC} stroke={INK} strokeWidth={10} />
              <rect x={-80} y={-276} width={160} height={20} rx={9} fill={INK} />
              <text y={-30} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK}>stock fund</text>
              <path d="M -120 -90 L -60 -140 L 0 -115 L 60 -190 L 120 -215" fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
            </g>
            {drop(50 + k * 15) < 1 && <Bill x={x} y={800 + drop(50 + k * 15) * 280} s={1.5} r={(k ? 1 : -1) * 10} o={1 - drop(50 + k * 15) * 0.7} />}
          </g>
        ))}
      </svg>
      {f > 60 && <Pill text="$10,000 each" x={540} y={820} at={60} bg={YEL} color={INK} size={54} />}
      {f > 100 && <Pill text="age 25" x={540} y={930} at={100} bg={PINK} size={46} />}
    </AbsoluteFill>
  );
};

const Grow: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [10, 170], [0, 1], {...clamp});
  const yr = Math.round(p * 40);
  const pts = [...Array(41)].map((_, i) => [140 + i * 20, 1250 - (Math.pow(1.07, i) - 1) / 13.97 * 640]);
  const d = pts.slice(0, Math.max(2, yr + 1)).map(([x, y], i) => `${i ? 'L' : 'M'} ${x} ${y}`).join(' ');
  const tip = pts[Math.max(1, yr)];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(64)}}>
        grows <Marker at={10}>7% a year</Marker>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={130} y1={1260} x2={960} y2={1260} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <line x1={130} y1={1260} x2={130} y2={560} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <path d={d} fill="none" stroke={YEL} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        <Coin x={tip[0]} y={tip[1]} s={1.3} />
      </svg>
      <div style={{position: 'absolute', left: 170, top: 420, ...lab(90, YEL)}}>year {yr}</div>
      <div style={{position: 'absolute', left: 170, top: 530, ...small}}>age {25 + yr}</div>
      {f > 120 && <Pill text="hands off!" x={790} y={1330} at={120} bg={PINK} size={44} />}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1380, textAlign: 'center', ...small, fontSize: 28}}>example numbers, not financial advice</div>
      <Huh mood="curious" x={880} y={330} h={210} at={60} />
    </AbsoluteFill>
  );
};

const Tag: React.FC<{x: number; at: number; who: string; color: string; pct: string; big?: boolean}> = ({x, at, who, color, pct, big}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 9);
  const swing = Math.sin((f - at) / 6) * 8 * Math.max(0, 1 - (f - at) / 90);
  return (
    <div style={{position: 'absolute', left: x - 210, top: 520, width: 420, transform: `scale(${s}) rotate(${swing}deg)`, transformOrigin: '50% 0%'}}>
      <div style={{margin: '0 auto', width: 14, height: 90, background: '#fff', borderRadius: 7, border: `4px solid ${INK}`}} />
      <div style={{background: CREAM, borderRadius: 34, border: `8px solid ${INK}`, boxShadow: `0 12px 0 ${INK}`, padding: '24px 10px', textAlign: 'center'}}>
        <div style={{fontFamily: 'B8', fontSize: 46, color}}>{who}</div>
        <div style={{fontFamily: 'B8', fontSize: big ? 130 : 110, color: INK}}>{pct}</div>
        <div style={{fontFamily: 'B6', fontSize: 32, color: '#555'}}>fee per year</div>
      </div>
    </div>
  );
};

const Fees: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(70)}}>only difference: <span style={{color: YEL}}>the fee</span></div>
      <Tag x={290} at={50} who="Zoe: index fund" color={ZOEC} pct="0.09%" />
      <Tag x={790} at={120} who="Max's fund" color={MAXC} pct="1%" big />
      {f > 170 && <div style={{position: 'absolute', left: 0, right: 0, top: 1150, textAlign: 'center', ...lab(56, YEL), transform: `scale(${sp(f, 170)})`}}>11x bigger fee</div>}
      <Person who="ana" x={180} y={1050} s={0.38} mood="smug" at={60} />
      <Person who="ben" x={900} y={1050} s={0.38} mood="happy" at={130} flip />
    </AbsoluteFill>
  );
};

const PileScene: React.FC = () => {
  const f = useCurrentFrame();
  const cycle = 50;
  const k = (f % cycle) / cycle;
  const year = Math.min(40, 1 + Math.floor(f / cycle) * 5);
  const scoop = interpolate(k, [0.2, 0.5, 0.8], [0, 1, 0], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', ...lab(60)}}>
        taken from the <Marker at={70} color={PINK}>whole pile</Marker>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* pile of coins as a mound */}
        {[...Array(28)].map((_, i) => {
          const row = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2);
          const col = i - (row * (row + 1)) / 2;
          const cx = 540 + (col - row / 2) * 62;
          const cy = 760 + row * 52;
          return <Coin key={i} x={cx} y={cy} s={1.15} o={i === 0 || i === 2 ? 1 - scoop * 0.9 : 1} />;
        })}
        {/* scoop */}
        <g transform={`translate(${780 - scoop * 200} ${560 + scoop * 160}) rotate(${-30 + scoop * 20})`}>
          <rect x={-20} y={-180} width={40} height={180} rx={14} fill={CREAM} stroke={INK} strokeWidth={8} />
          <path d="M -90 0 Q 0 90 90 0 Z" fill={PINK} stroke={INK} strokeWidth={8} />
          <text y={42} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">1%</text>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 90, top: 1260, ...lab(56, YEL)}}>year {year}</div>
      {f > 110 && <Pill text="not just the gains" x={700} y={1290} at={110} bg={RED} size={46} />}
      <Huh mood="shocked" x={160} y={420} h={210} at={150} />
    </AbsoluteFill>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame();
  const bar = (v: number, at: number) => interpolate(f, [at, at + 70], [0, v], {...clamp, easing: ease});
  const H = 700;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(70)}}>at age <span style={{color: YEL}}>65</span></div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={120} y1={1260} x2={960} y2={1260} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <rect x={200} y={1260 - H * bar(1, 10)} width={260} height={H * bar(1, 10)} rx={18} fill={ZOEC} stroke={INK} strokeWidth={9} />
        <rect x={620} y={1260 - H * bar(0.694, 90)} width={260} height={H * bar(0.694, 90)} rx={18} fill={MAXC} stroke={INK} strokeWidth={9} />
        {f > 170 && <rect x={620} y={1260 - H} width={260} height={H * 0.306} rx={18} fill="none" stroke={RED} strokeWidth={8} strokeDasharray="22 16" opacity={sp(f, 170)} />}
      </svg>
      <div style={{position: 'absolute', left: 130, width: 400, top: 1260 - H * bar(1, 10) - 100, textAlign: 'center', ...lab(64, YEL)}}><Count to={144447} at={10} len={70} prefix="$" /></div>
      {f > 90 && <div style={{position: 'absolute', left: 550, width: 400, top: 1260 - H * bar(0.694, 90) - 100, textAlign: 'center', ...lab(64, YEL)}}><Count to={100175} at={90} len={70} prefix="$" /></div>}
      <div style={{position: 'absolute', left: 130, width: 400, top: 1290, textAlign: 'center', ...lab(48, ZOEC)}}>Zoe</div>
      <div style={{position: 'absolute', left: 550, width: 400, top: 1290, textAlign: 'center', ...lab(48, MAXC)}}>Max</div>
      {f > 175 && <Pill text="-$44,272" x={750} y={1260 - H + 100} at={175} bg={RED} size={50} />}
    </AbsoluteFill>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [130, 230], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['the', 'weird', 'part']} y={160} size={110} at={0} />
      <Card text="fees Max paid" top={380} at={20} bg={CREAM} size={44} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 470, textAlign: 'center', ...bigNum(120, '#fff'), transform: `scale(${sp(f, 25)})`}}><Count to={16271} at={25} len={40} prefix="$" /></div>
      {f > 85 && <Card text="what he ended behind" top={680} at={85} bg={PINK} size={44} />}
      {f > 90 && <div style={{position: 'absolute', left: 0, right: 0, top: 770, textAlign: 'center', ...bigNum(150, YEL), transform: `scale(${sp(f, 90, 8)})`}}><Count to={44272} at={90} len={40} prefix="$" /></div>}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[0, 1, 2, 3, 4].map((i) => {
          const x = 200 + i * 170, y = 1250;
          const g = Math.max(0, Math.min(1, grow * 1.6 - i * 0.15));
          return (
            <g key={i} opacity={f > 130 ? 1 : 0}>
              <Coin x={x} y={y} s={1.1} />
              <path d={`M ${x} ${y - 30} L ${x} ${y - 30 - 110 * g}`} stroke="#3DBE7A" strokeWidth={10} strokeLinecap="round" />
              <ellipse cx={x + 24} cy={y - 40 - 100 * g} rx={26 * g} ry={13 * g} fill="#3DBE7A" stroke={INK} strokeWidth={4} />
              <ellipse cx={x - 24} cy={y - 60 - 80 * g} rx={22 * g} ry={11 * g} fill="#3DBE7A" stroke={INK} strokeWidth={4} />
              {g > 0.9 && <line x1={x - 60} y1={y - 170} x2={x + 60} y2={y + 30} stroke={RED} strokeWidth={10} strokeLinecap="round" opacity={sp(f, 230 + i * 6)} />}
            </g>
          );
        })}
      </svg>
      {f > 250 && <Pill text="lost growth too" x={540} y={1060} at={250} bg={RED} size={46} />}
    </AbsoluteFill>
  );
};

const Real: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [100, 220], [0, 1], {...clamp, easing: ease});
  const x0 = 170, x1 = 900, y0 = 1250 - 0.8 * 560, y1 = 1250 - 0.32 * 560;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 140, right: 140, top: 170, background: CREAM, borderRadius: 26, border: `7px solid ${INK}`, boxShadow: `0 10px 0 ${INK}`, padding: '20px 30px', transform: `scale(${sp(f, 0)}) rotate(-2deg)`}}>
        <div style={{fontFamily: 'B8', fontSize: 36, color: '#777'}}>SEC investor bulletin</div>
        <div style={{fontFamily: 'B8', fontSize: 54, color: INK}}>small fees add up <Marker at={30}>over time</Marker></div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 480, textAlign: 'center', ...lab(48)}}>average fund fee</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={140} y1={1260} x2={960} y2={1260} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <Arrow d={`M ${x0} ${y0} C ${x0 + 300} ${y0 + 60}, ${x1 - 300} ${y1 - 40}, ${x1} ${y1}`} color={TEAL} progress={draw} w={14} />
        <circle cx={x0} cy={y0} r={18} fill={ORG} stroke={INK} strokeWidth={6} opacity={sp(f, 90)} />
        {draw > 0.98 && <circle cx={x1} cy={y1} r={18} fill={TEAL} stroke={INK} strokeWidth={6} />}
      </svg>
      {f > 90 && <div style={{position: 'absolute', left: 120, top: y0 - 140, ...lab(60, ORG)}}>0.80%<div style={{...small}}>2006</div></div>}
      {draw > 0.95 && <div style={{position: 'absolute', left: 760, top: y1 - 150, ...lab(60, TEAL), transform: `scale(${sp(f, 215)})`}}>0.32%<div style={{...small}}>2025</div></div>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1300, textAlign: 'center', ...small, fontSize: 28}}>source: Morningstar 2026 fund fee study</div>
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f > 40 && f < 110 ? Math.sin(f) * 10 : 0;
  return (
    <AbsoluteFill>
      <Slam words={['the', 'catch?']} y={170} size={120} at={0} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* a falling chart and a red panic button */}
        <g transform={`translate(${300 + shake} 820)`}>
          <rect x={-200} y={-180} width={400} height={300} rx={26} fill={INK} stroke="#fff" strokeWidth={6} />
          <path d={`M -160 -120 L -60 -60 L 20 -100 L 140 ${40 + 40 * Math.sin(f / 8)}`} fill="none" stroke={RED} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <g transform={`translate(780 860) scale(${1 + 0.05 * Math.sin(f / 4)})`}>
          <ellipse cx={0} cy={30} rx={150} ry={50} fill="#888" stroke={INK} strokeWidth={8} />
          <ellipse cx={0} cy={0} rx={130} ry={50} fill={RED} stroke={INK} strokeWidth={8} />
          <text y={14} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff">SELL!</text>
        </g>
      </svg>
      {f > 70 && <Pill text="good adviser = brakes" x={540} y={1080} at={70} bg={TEAL} size={48} />}
      {f > 140 && <Pill text="know what you pay" x={540} y={1220} at={140} bg={YEL} color={INK} size={52} />}
      {f > 160 && <div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', ...small, fontSize: 30}}>worth 1%? debatable 👇</div>}
      <Huh mood="thinking" x={930} y={350} h={200} at={20} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const mx = 540 + 220 * Math.sin(f / 18);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 170, textAlign: 'center', ...lab(68)}}>your fund's fee?</div>
      <div style={{position: 'absolute', left: 130, right: 130, top: 300, background: CREAM, borderRadius: 26, border: `7px solid ${INK}`, boxShadow: `0 10px 0 ${INK}`, padding: '22px 30px', fontFamily: 'B8', fontSize: 46, color: INK, transform: `scale(${sp(f, 0)})`}}>
        expense ratio: <span style={{color: PINK}}>0.??%</span>
      </div>
      <div style={{position: 'absolute', left: mx - 70, top: 400, fontSize: 110, transform: 'rotate(-15deg)'}}>🔍</div>
      <div style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1030, transform: 'scale(0.78)', transformOrigin: '50% 40%', opacity: f > 40 ? 1 : 0}}>
        <Sequence from={40}><CTA /></Sequence>
      </div>
      {f > 20 && <Pill text="comment the number 👇" x={540} y={1360} at={20} bg={PINK} size={46} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PINK},
  setup: {C: Setup, hue: TEAL},
  grow: {C: Grow, hue: YEL},
  fees: {C: Fees, hue: ORG},
  pile: {C: PileScene, hue: PINK},
  result: {C: Result, hue: GOLD},
  weird: {C: Weird, hue: PURPLE},
  real: {C: Real, hue: SKY},
  catch: {C: Catch, hue: RED},
  cta: {C: Outro, hue: PINK},
};
