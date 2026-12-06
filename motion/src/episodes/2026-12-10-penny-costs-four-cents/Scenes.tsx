import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, Easing} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'a penny costs 4 cents to make';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const COP = '#D9823B', COP2 = '#A85A22', COPL = '#F4B37A', SIL = '#C9D3E3', SIL2 = '#8E9AB0', SILL = '#EEF2F8';
const CASH = '#5BBF6A', CASH2 = '#2F8A45', CASHL = '#BFE8B0', STEEL = '#C9D3E3', GREY = '#3A3A55', ZINC = '#AEB8C6';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 110, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 10);
  return <div style={{position: 'absolute', top: y, left: 30, right: 30, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/** Number with decimals that counts up. */
const Dec: React.FC<{to: number; at?: number; len?: number; digits?: number; suffix?: string; prefix?: string}> = ({to, at = 0, len = 40, digits = 1, suffix = '', prefix = ''}) => {
  const f = useCurrentFrame();
  const v = interpolate(f, [at, at + len], [0, to], {...clamp, easing: ease});
  return <span>{prefix}{v.toFixed(digits)}{suffix}</span>;
};

/* ---------- props (inside <svg>) ---------- */

/** Generic coin (no real design). spin: 0..1 horizontal squash for a flip. */
const Coin: React.FC<{r?: number; label?: string; metal?: 'cop' | 'sil'; spin?: number; size?: number}> = ({r = 120, label = '1¢', metal = 'cop', spin = 1, size}) => {
  const [a, b, l] = metal === 'cop' ? [COP, COP2, COPL] : [SIL, SIL2, SILL];
  const sx = Math.max(0.06, Math.abs(spin));
  return (
    <g transform={`scale(${sx} 1)`}>
      <circle cx={0} cy={r * 0.09} r={r} fill={INK} />
      <circle r={r} fill={a} stroke={INK} strokeWidth={Math.max(5, r * 0.07)} />
      <circle r={r * 0.8} fill="none" stroke={b} strokeWidth={r * 0.05} strokeDasharray={`${r * 0.04} ${r * 0.05}`} />
      <path d={`M ${-r * 0.55} ${-r * 0.45} A ${r * 0.72} ${r * 0.72} 0 0 1 ${r * 0.2} ${-r * 0.68}`} fill="none" stroke={l} strokeWidth={r * 0.09} strokeLinecap="round" opacity={0.8} />
      {spin > 0 && <text x={0} y={r * 0.2} textAnchor="middle" fontFamily="B8" fontSize={size ?? r * 0.62} fill={b}>{label}</text>}
    </g>
  );
};

/** $100-style bill (no real design), centred, 260 x 110. */
const Bill: React.FC<{s?: number; rot?: number; label?: string}> = ({s = 1, rot = 0, label = '100'}) => (
  <g transform={`rotate(${rot}) scale(${s})`}>
    <rect x={-130} y={-49} width={260} height={110} rx={12} fill={INK} />
    <rect x={-130} y={-55} width={260} height={110} rx={12} fill={CASH} stroke={INK} strokeWidth={7} />
    <rect x={-112} y={-40} width={224} height={80} rx={8} fill="none" stroke={CASH2} strokeWidth={4} />
    <ellipse rx={30} ry={34} fill={CASHL} stroke={CASH2} strokeWidth={4} />
    <text x={0} y={13} textAnchor="middle" fontFamily="B8" fontSize={38} fill={CASH2}>$</text>
    <text x={-72} y={-8} textAnchor="middle" fontFamily="B8" fontSize={30} fill={CASHL}>{label}</text>
    <text x={72} y={32} textAnchor="middle" fontFamily="B8" fontSize={30} fill={CASHL}>{label}</text>
  </g>
);

/** Price tag on a string, hole on the left. */
const Tag: React.FC<{text: string; w?: number; color?: string}> = ({text, w = 330, color = CREAM}) => (
  <g>
    <path d={`M 0 0 L 50 -60 L ${w} -60 L ${w} 60 L 50 60 Z`} fill={INK} transform="translate(0 9)" />
    <path d={`M 0 0 L 50 -60 L ${w} -60 L ${w} 60 L 50 60 Z`} fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <circle cx={45} cy={0} r={13} fill={INK} />
    <text x={(w + 60) / 2} y={22} textAnchor="middle" fontFamily="B8" fontSize={62} fill={INK}>{text}</text>
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 118;
  const drop = sp(f, 4, 8);
  const tag = sp(f, 45, 10);
  const swing = Math.sin(f / 7) * 6;
  const drain = interpolate(f, [125, 240], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {!ph2 ? <Big y={140} size={120} at={30}>1¢ costs <span style={{color: PINK}}>~4¢</span></Big>
        : <Slam words={['LOSING', 'MONEY']} at={120} y={140} size={140} gap={8} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* coins flying out of the frame in phase 2 */}
        {ph2 && Array.from({length: 9}).map((_, i) => {
          const st = 130 + i * 11;
          const p = interpolate(f, [st, st + 45], [0, 1], {...clamp, easing: Easing.in(Easing.quad)});
          if (p <= 0) return null;
          const ang = -Math.PI / 2 + (i - 4) * 0.32;
          return (
            <g key={i} transform={`translate(${540 + Math.cos(ang) * p * 700} ${700 + Math.sin(ang) * p * 700 + p * p * 500}) rotate(${p * 300})`} opacity={1 - p * 0.6}>
              <Coin r={60} spin={Math.cos(f / 5 + i)} />
            </g>
          );
        })}
        {/* hero penny, spinning while it drops */}
        <g transform={`translate(${ph2 ? 540 - drain * 0 : 430} ${-300 + drop * 1000})`}>
          <Coin r={230} spin={Math.cos(f / 9 + 0.0001)} size={150} />
        </g>
        {/* price tag hanging from the coin */}
        {!ph2 && <g transform={`translate(650 ${560 + (1 - tag) * 500}) rotate(${12 + swing})`} opacity={tag}>
          <line x1={-40} y1={-40} x2={40} y2={0} stroke={CREAM} strokeWidth={6} />
          <g transform="translate(40 0)"><Tag text="cost: 4¢" w={360} /></g>
        </g>}
      </svg>
      {ph2 && <Huh mood="shocked" x={830} y={1020} h={280} at={128} />}
      {ph2 && <Pill text="every penny = a loss 📉" x={420} y={1300} at={150} bg={RED} size={46} />}
    </AbsoluteFill>
  );
};

const Cost: React.FC = () => {
  const f = useCurrentFrame();
  const belt = (f * 4) % 80;
  const m = sp(f, 0, 12);
  const chart = interpolate(f, [120, 190], [0, 1], {...clamp, easing: ease});
  // blanks travelling on the belt and coins coming out
  return (
    <AbsoluteFill>
      <Big y={130} size={150} at={5}><Dec to={3.7} at={10} len={60} suffix="¢" /></Big>
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 50, color: '#fff', textShadow: OUT}}>to make <Marker at={40} color={PINK}>ONE</Marker> penny (2024)</div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* conveyor belt */}
        <g transform={`translate(0 ${(1 - m) * 500})`}>
          <rect x={40} y={760} width={1000} height={44} rx={22} fill={GREY} stroke={INK} strokeWidth={8} />
          {Array.from({length: 14}).map((_, i) => <line key={i} x1={40 + i * 80 - belt + 80} x2={40 + i * 80 - belt + 60} y1={770} y2={794} stroke="#ffffff55" strokeWidth={6} />)}
          {/* machine */}
          <rect x={390} y={470} width={300} height={290} rx={26} fill={ORG} stroke={INK} strokeWidth={10} />
          <rect x={430} y={520} width={220} height={90} rx={14} fill={INK} />
          <text x={540} y={582} textAnchor="middle" fontFamily="B8" fontSize={48} fill={YEL}>MINT</text>
          <rect x={470} y={640} width={140} height={120} rx={10} fill={GREY} stroke={INK} strokeWidth={7} />
          {/* stamp piston */}
          <rect x={515} y={640 + Math.abs(Math.sin(f / 5)) * 60} width={50} height={60} rx={8} fill={STEEL} stroke={INK} strokeWidth={6} />
          {/* raw metal going in (left) */}
          {[0, 1].map((i) => {
            const x = ((f * 4 + i * 180) % 360) + 20;
            return x < 380 ? <g key={i} transform={`translate(${x} 720)`}>
              <path d="M -60 0 L -45 -40 L 45 -40 L 60 0 Z" fill={i ? COP : ZINC} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
            </g> : null;
          })}
          {/* coins coming out (right) */}
          {[0, 1, 2].map((i) => {
            const x = 700 + ((f * 4 + i * 120) % 360);
            return x < 1040 ? <g key={i} transform={`translate(${x} 705)`}><Coin r={48} spin={1} /></g> : null;
          })}
        </g>
        {/* metal price chart going up */}
        <g transform="translate(150 880)" opacity={interpolate(f, [110, 125], [0, 1], clamp)}>
          <rect x={0} y={0} width={780} height={330} rx={28} fill={CREAM} stroke={INK} strokeWidth={9} />
          <line x1={60} y1={280} x2={740} y2={280} stroke={INK} strokeWidth={6} />
          <line x1={60} y1={40} x2={60} y2={280} stroke={INK} strokeWidth={6} />
          <Arrow d="M 70 260 L 200 230 L 300 245 L 420 180 L 520 190 L 640 100 L 720 60" color={RED} progress={chart} w={14} />
          <text x={120} y={95} fontFamily="B8" fontSize={46} fill={INK}>zinc + copper</text>
        </g>
      </svg>
      <Pill text="zinc 📈" x={250} y={460} at={70} bg={SIL} color={INK} size={44} />
      <Pill text="copper 📈" x={840} y={460} at={85} bg={COP} color={INK} size={44} />
    </AbsoluteFill>
  );
};

const PILE: [number, number][] = [];
for (let lv = 0; lv < 9; lv++) for (let k = 0; k < 9 - lv; k++) PILE.push([330 + (k - (8 - lv) / 2) * 66, 1268 - lv * 30]);

const Loss: React.FC = () => {
  const f = useCurrentFrame();
  const pile = interpolate(f, [10, 100], [0, 1], {...clamp, easing: ease});
  const ph2 = f > 120;
  const leak = interpolate(f, [125, 235], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {!ph2 ? <Big y={130} size={96} at={5}><Count to={3172000000} at={10} len={90} /><div style={{fontSize: 60, color: '#fff'}}>pennies in one year</div></Big>
        : <Big y={130} size={118} at={122} color={RED}>-$<Count to={85300000} at={125} len={70} /><div style={{fontSize: 60, color: '#fff'}}>lost 💸</div></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={1300} width={1080} height={14} fill="#ffffff40" />
        {/* a growing pile of pennies (pyramid) */}
        {PILE.slice(0, Math.floor(PILE.length * pile)).map(([x, y], i) => (
          <g key={i} transform={`translate(${x} ${y}) scale(1 0.42)`}><Coin r={44} spin={1} label="" /></g>
        ))}
        {/* money bag with a hole, leaking bills */}
        <g transform={`translate(800 ${1000 + (1 - sp(f, 110)) * 500}) scale(${1 - leak * 0.35})`} opacity={f > 108 ? 1 : 0}>
          <path d="M -150 180 Q -190 40 -90 -60 L -60 -110 L 60 -110 L 90 -60 Q 190 40 150 180 Z" fill="#C9A27A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={-75} y={-135} width={150} height={40} rx={14} fill="#9C7650" stroke={INK} strokeWidth={8} />
          <text x={0} y={90} textAnchor="middle" fontFamily="B8" fontSize={120} fill="#7A5634">$</text>
          <ellipse cx={120} cy={160} rx={24} ry={14} fill={INK} />
        </g>
        {ph2 && Array.from({length: 6}).map((_, i) => {
          const st = 130 + i * 16;
          const p = interpolate(f, [st, st + 50], [0, 1], clamp);
          if (p <= 0 || p >= 1) return null;
          return <g key={i} transform={`translate(${930 + p * 120} ${1160 + p * 200}) rotate(${p * 220 + i * 30})`} opacity={1 - p}><Bill s={0.45} /></g>;
        })}
      </svg>
      {ph2 && <Pill text="on coins worth 1¢" x={330} y={940} at={150} bg={PINK} size={46} />}
    </AbsoluteFill>
  );
};

const Nickel: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 172;
  const coin = sp(f, 25, 9);
  return (
    <AbsoluteFill>
      {!ph2 ? <Slam words={['IT', 'GETS', 'WEIRDER']} at={2} y={130} size={118} gap={7} />
        : <Big y={130} size={110} at={174}><Count to={19} at={176} len={60} /> <span style={{color: '#fff', fontSize: 74}}>years in a row</span></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!ph2 && <g>
          <g transform={`translate(380 ${640}) scale(${coin}) rotate(${(1 - coin) * -90})`}><Coin r={190} metal="sil" label="5¢" spin={1} /></g>
          <g transform={`translate(640 ${760 + Math.sin(f / 7) * 8}) rotate(-8) scale(${sp(f, 70)})`}><Tag text="13.8¢" w={340} color={YEL} /></g>
          <text x={540} y={1080} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff" opacity={sp(f, 95)}>to make a 5¢ coin</text>
        </g>}
        {ph2 && Array.from({length: 19}).map((_, i) => {
          const c = i % 5, r = Math.floor(i / 5);
          const s = sp(f, 176 + i * 2, 9);
          return (
            <g key={i} transform={`translate(${180 + c * 180} ${470 + r * 175}) scale(${s})`}>
              <rect x={-70} y={-60} width={140} height={130} rx={18} fill={CREAM} stroke={INK} strokeWidth={7} />
              <rect x={-70} y={-60} width={140} height={34} rx={14} fill={RED} stroke={INK} strokeWidth={7} />
              <text x={0} y={48} textAnchor="middle" fontFamily="B8" fontSize={58} fill={RED}>−</text>
            </g>
          );
        })}
      </svg>
      <Huh mood="shocked" x={ph2 ? 900 : 860} y={ph2 ? 1080 : 1050} h={260} at={ph2 ? 180 : 40} flip={ph2} />
      {ph2 && <Pill text="losing money every year 📉" x={430} y={1290} at={215} bg={RED} size={44} />}
    </AbsoluteFill>
  );
};

const BillScene: React.FC = () => {
  const f = useCurrentFrame();
  const B = 1180, PX = 52; // px per cent
  const nH = interpolate(f, [100, 150], [0, 13.78 * PX], {...clamp, easing: ease});
  const bH = interpolate(f, [115, 165], [0, 11.3 * PX], {...clamp, easing: ease});
  const ph1 = f < 100;
  return (
    <AbsoluteFill>
      {ph1 ? <Big y={130} size={130} at={5}><Dec to={11.3} at={10} len={50} suffix="¢" /><div style={{fontSize: 56, color: '#fff'}}>to print a $100 bill</div></Big>
        : <Slam words={['CHEAPER', 'THAN', '5¢!']} at={175} y={130} size={112} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {ph1 && <g transform={`translate(540 760) scale(${2.6 * sp(f, 2, 9)}) rotate(${Math.sin(f / 9) * 3})`}><Bill /></g>}
        {!ph1 && <g>
          <rect x={80} y={B} width={920} height={12} fill="#ffffff50" />
          {/* nickel bar */}
          <rect x={200} y={B - nH} width={240} height={nH} rx={16} fill={SIL} stroke={INK} strokeWidth={8} />
          <g transform={`translate(320 ${B - nH - 90})`}><Coin r={60} metal="sil" label="5¢" /></g>
          <text x={320} y={B - nH / 2 + 20} textAnchor="middle" fontFamily="B8" fontSize={58} fill={INK} opacity={nH > 200 ? 1 : 0}>13.8¢</text>
          {/* $100 bar */}
          <rect x={640} y={B - bH} width={240} height={bH} rx={16} fill={CASH} stroke={INK} strokeWidth={8} />
          <g transform={`translate(760 ${B - bH - 75})`}><Bill s={0.7} /></g>
          <text x={760} y={B - bH / 2 + 20} textAnchor="middle" fontFamily="B8" fontSize={58} fill={INK} opacity={bH > 200 ? 1 : 0}>11.3¢</text>
          <text x={320} y={B + 80} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff">cost: nickel</text>
          <text x={760} y={B + 80} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff">cost: $100</text>
        </g>}
      </svg>
      {!ph1 && f > 175 && <Huh mood="laughing" x={540} y={560} h={200} at={180} />}
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  const press = interpolate(f, [30, 48, 56, 75], [0, 1, 1, 0], {...clamp, easing: ease});
  const hit = f > 48;
  const tl = interpolate(f, [140, 230], [0, 1], {...clamp, easing: ease});
  const flash = interpolate(f, [48, 70], [1, 0], clamp);
  return (
    <AbsoluteFill>
      <Big y={130} size={104} at={5}>Nov 12, <span style={{color: '#fff'}}>2025</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* coin press */}
        <rect x={250} y={300} width={580} height={70} rx={20} fill={GREY} stroke={INK} strokeWidth={9} />
        <rect x={290} y={360} width={50} height={440} fill={GREY} stroke={INK} strokeWidth={8} />
        <rect x={740} y={360} width={50} height={440} fill={GREY} stroke={INK} strokeWidth={8} />
        <rect x={470} y={360} width={140} height={60 + press * 190} fill={STEEL} stroke={INK} strokeWidth={8} />
        <rect x={420} y={410 + press * 190} width={240} height={50} rx={10} fill={STEEL} stroke={INK} strokeWidth={8} />
        <rect x={250} y={800} width={580} height={60} rx={16} fill={GREY} stroke={INK} strokeWidth={9} />
        <g transform="translate(540 735)">
          <circle r={hit ? 150 * flash + 0.01 : 0} fill={YEL} opacity={0.6} />
          <Coin r={90} label={hit ? '1¢' : ''} spin={1} />
        </g>
        {hit && <g transform={`translate(800 650) rotate(-14) scale(${sp(f, 52, 8)})`}>
          <rect x={-120} y={-45} width={240} height={90} rx={14} fill="none" stroke={RED} strokeWidth={10} />
          <text x={0} y={20} textAnchor="middle" fontFamily="B8" fontSize={60} fill={RED}>FINAL</text>
        </g>}
        {/* 232-year timeline */}
        <g opacity={interpolate(f, [130, 145], [0, 1], clamp)}>
          <rect x={120} y={1060} width={840} height={36} rx={18} fill="#ffffff22" />
          <rect x={120} y={1060} width={840 * tl} height={36} rx={18} fill={COP} stroke={INK} strokeWidth={5} />
          <text x={120} y={1160} fontFamily="B8" fontSize={50} fill="#fff">1792</text>
          <text x={960} y={1160} textAnchor="end" fontFamily="B8" fontSize={50} fill="#fff">2025</text>
          {Array.from({length: 7}).map((_, i) => {
            const x = 120 + (i / 6) * 840;
            return x <= 120 + 840 * tl ? <g key={i} transform={`translate(${x} 1078)`}><Coin r={26} label="" /></g> : null;
          })}
        </g>
      </svg>
      <Pill text="Philadelphia 🏛️" x={540} y={950} at={70} bg={PINK} size={46} />
      {f > 150 && <div style={{position: 'absolute', top: 1220, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 84, color: YEL, textShadow: OUT}}><Count to={232} at={150} len={70} /> <span style={{color: '#fff'}}>years. done.</span></div>}
    </AbsoluteFill>
  );
};

const Still: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [10, 200], [0, 1], {...clamp, easing: ease});
  const jar = sp(f, 0, 12);
  const N = 70;
  return (
    <AbsoluteFill>
      <Big y={130} size={118} at={100}>~300 <span style={{color: '#fff'}}>BILLION</span><div style={{fontSize: 56, color: '#fff'}}>pennies still out there</div></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(380 0) scale(${jar}) `} style={{transformOrigin: '380px 900px'}}>
          {/* jar */}
          <rect x={-200} y={560} width={400} height={640} rx={60} fill="#ffffff14" stroke="#fff" strokeWidth={10} />
          <rect x={-150} y={510} width={300} height={70} rx={18} fill={SKY} stroke={INK} strokeWidth={8} />
          {/* coins filling */}
          {Array.from({length: Math.floor(N * fill)}).map((_, i) => {
            const r = Math.floor(i / 7), c = i % 7;
            return <g key={i} transform={`translate(${-150 + c * 50 + (r % 2) * 22} ${1160 - r * 54}) scale(1 0.45)`}><Coin r={30} label="" /></g>;
          })}
          {/* falling coin */}
          {f < 200 && <g transform={`translate(0 ${400 + ((f * 12) % 500)}) `}><Coin r={30} spin={Math.cos(f / 3)} label="" /></g>}
        </g>
        {/* legal tender stamp */}
        <g transform={`translate(800 760) rotate(10) scale(${sp(f, 40, 8)})`}>
          <rect x={-170} y={-95} width={340} height={190} rx={24} fill={CREAM} stroke={INK} strokeWidth={9} />
          <text x={0} y={-15} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>still legal</text>
          <text x={0} y={55} textAnchor="middle" fontFamily="B8" fontSize={54} fill={TEAL}>tender ✓</text>
        </g>
      </svg>
      <Huh mood="thinking" x={830} y={950} h={260} at={60} />
    </AbsoluteFill>
  );
};

const Round: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 150;
  const roll = interpolate(f, [55, 95], [0, 1], {...clamp, easing: ease});
  const total = roll < 1 ? '$4.98' : '$5.00';
  return (
    <AbsoluteFill>
      <Big y={130} size={104} at={5}>round to <span style={{color: '#fff'}}>5¢</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* cash receipt */}
        <g transform={`translate(${ph2 ? 290 : 540} ${380 + (1 - sp(f, 5)) * 600})`}>
          <path d="M -200 0 L 200 0 L 200 560 L 175 540 L 150 560 L 125 540 L 100 560 L 75 540 L 50 560 L 25 540 L 0 560 L -25 540 L -50 560 L -75 540 L -100 560 L -125 540 L -150 560 L -175 540 L -200 560 Z" fill={CREAM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {[0, 1, 2].map((i) => <rect key={i} x={-160} y={50 + i * 60} width={200 - i * 40} height={22} rx={8} fill="#D8CDB4" />)}
          {[0, 1, 2].map((i) => <rect key={'p' + i} x={90} y={50 + i * 60} width={70} height={22} rx={8} fill="#D8CDB4" />)}
          <line x1={-170} x2={170} y1={250} y2={250} stroke={INK} strokeWidth={5} strokeDasharray="12 10" />
          <text x={-160} y={330} fontFamily="B8" fontSize={50} fill={INK}>CASH</text>
          <text x={160} y={330} textAnchor="end" fontFamily="B8" fontSize={62} fill={roll >= 1 ? TEAL : INK} transform={roll > 0 && roll < 1 ? `translate(0 ${Math.sin(roll * Math.PI) * -20})` : undefined}>{total}</text>
          {roll >= 1 && <text x={0} y={440} textAnchor="middle" fontFamily="B8" fontSize={46} fill={ORG}>8¢ → up ⬆</text>}
        </g>
        {/* card terminal */}
        {ph2 && <g transform={`translate(780 ${560 + (1 - sp(f, 152, 9)) * 800})`}>
          <rect x={-150} y={-180} width={300} height={430} rx={40} fill={GREY} stroke={INK} strokeWidth={9} />
          <rect x={-115} y={-145} width={230} height={140} rx={16} fill={TEAL} stroke={INK} strokeWidth={6} />
          <text x={0} y={-55} textAnchor="middle" fontFamily="B8" fontSize={56} fill={INK}>$4.98</text>
          {Array.from({length: 9}).map((_, i) => <rect key={i} x={-100 + (i % 3) * 72} y={20 + Math.floor(i / 3) * 62} width={56} height={46} rx={10} fill="#ffffff33" />)}
          {/* card tapping */}
          <g transform={`translate(${60 + Math.sin(f / 6) * 10} ${-260 + Math.abs(Math.sin(f / 8)) * 30}) rotate(-15)`}>
            <rect x={-100} y={-60} width={200} height={125} rx={16} fill={PINK} stroke={INK} strokeWidth={7} />
            <rect x={-70} y={-30} width={46} height={34} rx={6} fill={YEL} stroke={INK} strokeWidth={4} />
          </g>
        </g>}
      </svg>
      {ph2 && <Pill text="card = exact cent 💳" x={780} y={1060} at={175} bg={TEAL} color={INK} size={44} />}
      {!ph2 && <Pill text="1,2,6,7 ⬇   3,4,8,9 ⬆" x={540} y={1100} at={100} bg={PINK} size={48} />}
    </AbsoluteFill>
  );
};

const History: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [70, 90], [0, 1], {...clamp, easing: ease});
  const c = sp(f, 5, 9);
  return (
    <AbsoluteFill>
      <Slam words={['1857']} at={30} y={130} size={170} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 640) scale(${c}) rotate(${(1 - c) * 120})`}>
          <Coin r={220} label="½¢" spin={1} size={150} />
        </g>
        {/* red cross */}
        <path d={`M 340 440 L ${340 + 400 * strike} ${440 + 400 * strike}`} stroke={RED} strokeWidth={30} strokeLinecap="round" />
        <path d={`M 740 440 L ${740 - 400 * Math.max(0, strike * 1.2 - 0.2)} ${440 + 400 * Math.max(0, strike * 1.2 - 0.2)}`} stroke={RED} strokeWidth={30} strokeLinecap="round" />
        {/* rounding arrows */}
        <g opacity={interpolate(f, [110, 125], [0, 1], clamp)}>
          <text x={240} y={1060} textAnchor="middle" fontFamily="B8" fontSize={84} fill="#fff">½¢</text>
          <Arrow d="M 330 1040 Q 540 940 730 1040" color={YEL} progress={interpolate(f, [115, 150], [0, 1], clamp)} w={14} />
          <text x={830} y={1060} textAnchor="middle" fontFamily="B8" fontSize={84} fill={YEL}>1¢</text>
        </g>
      </svg>
      <Pill text="half-cent coin 🪙" x={540} y={930} at={40} bg={COP} color={INK} size={46} />
      <Huh mood="laughing" x={540} y={1120} h={260} at={150} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG}, cost: {C: Cost, hue: COP}, loss: {C: Loss, hue: RED}, nickel: {C: Nickel, hue: SKY},
  bill: {C: BillScene, hue: CASH}, end: {C: End, hue: PINK}, still: {C: Still, hue: YEL}, round: {C: Round, hue: TEAL},
  history: {C: History, hue: '#9B5CFF'}, cta: {C: CTA, hue: PINK},
};
