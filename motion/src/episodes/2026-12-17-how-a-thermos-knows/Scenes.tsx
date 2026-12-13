import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Count, Arrow, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how does a thermos know?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const STEEL = '#8E97AD', STEEL2 = '#B9C1D3', GAP = '#24244A', SILVER = '#E6ECF5', COFFEE = '#7A4526', TEA = '#F0A93B', ICE = '#CDEFFF', PURPLE = '#9B5CFF', GREEN = '#5BC27A', GLASS = '#BFE6FF', LOX = '#9FD4FF';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const T: React.FC<{x: number; y: number; size?: number; children: React.ReactNode; o?: number; color?: string}> = ({x, y, size = 60, children, o = 1, color = '#fff'}) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" fontFamily="B8" fill={color} stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={o}>{children}</text>
);

/* ---------- the flask, drawn as a cutaway; origin = bottom centre, about 760 tall at s=1 ---------- */
const Flask: React.FC<{x: number; y: number; s?: number; drink: 'hot' | 'cold'; air?: number; shine?: number; cap?: number; capOff?: boolean; rot?: number; f: number}> = ({x, y, s = 1, drink, air = 0, shine = 0, cap = 1, capOff, rot = 0, f}) => {
  const liquid = drink === 'hot' ? COFFEE : TEA;
  const dots: [number, number][] = [];
  for (let i = 0; i < 9; i++) { dots.push([-113, -560 + i * 62]); dots.push([113, -540 + i * 62]); }
  for (let i = 0; i < 4; i++) dots.push([-80 + i * 53, -36]);
  const capLift = (1 - cap) * 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      {/* outer steel wall */}
      <rect x={-150} y={-640} width={300} height={640} rx={56} fill={STEEL} stroke={INK} strokeWidth={10} />
      {/* the gap (vacuum) */}
      <rect x={-128} y={-604} width={256} height={582} rx={44} fill={GAP} />
      {air > 0 && dots.map(([dx, dy], i) => (
        <circle key={i} cx={dx + Math.sin(f / 3 + i) * 4} cy={dy + Math.cos(f / 4 + i * 2) * 4} r={7} fill="#fff" opacity={air * 0.85} />
      ))}
      {/* inner silver wall */}
      <rect x={-100} y={-592} width={200} height={544} rx={34} fill={SILVER} stroke={INK} strokeWidth={8} />
      {shine > 0 && (
        <g opacity={shine}>
          <rect x={-92} y={-584} width={14} height={528} rx={7} fill="#fff" />
          <rect x={78} y={-584} width={14} height={528} rx={7} fill="#fff" />
          <rect x={-100} y={-592 + ((f * 9) % 560)} width={200} height={26} fill="#ffffffaa" />
        </g>
      )}
      {/* drink */}
      <rect x={-84} y={-500} width={168} height={436} rx={24} fill={liquid} />
      <path d={`M-84,-500 Q-42,${-512 + Math.sin(f / 6) * 8} 0,-500 T84,-500`} fill={liquid} />
      {drink === 'cold' && [0, 1, 2].map((i) => (
        <rect key={i} x={-60 + i * 46} y={-490 + Math.sin(f / 7 + i * 2) * 8} width={44} height={44} rx={8} fill={ICE} stroke={INK} strokeWidth={5}
          transform={`rotate(${Math.sin(f / 9 + i) * 14} ${-38 + i * 46} ${-468})`} />
      ))}
      {drink === 'hot' && [0, 1].map((i) => (
        <circle key={i} cx={-30 + i * 60} cy={-440 + ((f * 2 + i * 40) % 80)} r={8} fill="#A0623A" />
      ))}
      {/* neck */}
      <rect x={-84} y={-690} width={168} height={70} rx={10} fill={STEEL2} stroke={INK} strokeWidth={9} />
      {/* cap */}
      {!capOff && (
        <g transform={`translate(0 ${-capLift}) rotate(${(1 - cap) * -12} 0 -720)`}>
          <rect x={-104} y={-780} width={208} height={100} rx={22} fill={TEAL} stroke={INK} strokeWidth={10} />
          {[0, 1, 2, 3].map((i) => <rect key={i} x={-80 + i * 46 + ((f * cap * 0) % 46)} y={-766} width={16} height={72} rx={6} fill="#ffffff44" />)}
        </g>
      )}
    </g>
  );
};

const Steam: React.FC<{x: number; y: number; f: number; n?: number; color?: string}> = ({x, y, f, n = 3, color = '#fff'}) => (
  <g>
    {Array.from({length: n}).map((_, i) => {
      const t = ((f + i * 18) % 54) / 54;
      return <path key={i} d={`M${x - 50 + i * 50},${y - t * 150} q-22,-30 0,-60 q22,-30 0,-60`} stroke={color} strokeWidth={12} fill="none" strokeLinecap="round" opacity={(1 - t) * 0.85} />;
    })}
  </g>
);

const Wave: React.FC<{x1: number; y: number; len: number; f: number; color?: string; dir?: number}> = ({x1, y, len, f, color = RED, dir = 1}) => {
  const pts: string[] = [];
  for (let k = 0; k <= 40; k++) { const xx = x1 + dir * (k / 40) * len; pts.push(`${k ? 'L' : 'M'}${xx},${y + Math.sin(k * 0.9 - f * 0.5) * 16}`); }
  return <path d={pts.join(' ')} stroke={color} strokeWidth={10} fill="none" strokeLinecap="round" />;
};

/* ---------- 1. hook: hot and cold flasks, the thermos has no clue ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const q = spring({frame: f - 30, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill>
      <Slam words={['NO', 'CLUE']} at={2} y={130} size={160} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Flask x={300} y={1330} s={0.8} drink="hot" capOff f={f} rot={Math.sin(f / 8) * 3} />
        <Steam x={300} y={760} f={f} />
        <Flask x={780} y={1330} s={0.8} drink="cold" capOff f={f} rot={-Math.sin(f / 8) * 3} />
        <T x={300} y={1400} size={56} color={ORG}>HOT</T>
        <T x={780} y={1400} size={56} color={SKY}>COLD</T>
        {[300, 780].map((qx, i) => (
          <g key={i} transform={`translate(${qx} ${520 + Math.sin(f / 5 + i) * 14}) scale(${q})`}>
            <T x={0} y={0} size={150} color={YEL}>?</T>
          </g>
        ))}
      </svg>
      <Huh mood="shocked" x={540} y={560} h={220} at={55} />
    </AbsoluteFill>
  );
};

/* ---------- 2. three ways heat escapes ---------- */
const Doors: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    {x: 220, at: 55, xAt: 178, label: 'touch'},
    {x: 540, at: 88, xAt: 192, label: 'swirl'},
    {x: 860, at: 140, xAt: 206, label: 'glow'},
  ];
  return (
    <AbsoluteFill>
      {f < 172 ? <Big y={140} size={104} color="#fff">3 ways out 🚪</Big> : <Slam words={['BLOCK', 'ALL', '3']} at={174} y={140} size={130} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* hot cup in the middle */}
        <g transform={`translate(540 ${700 + Math.sin(f / 10) * 8})`}>
          <rect x={-130} y={-120} width={260} height={220} rx={30} fill={ORG} stroke={INK} strokeWidth={10} />
          <path d="M130,-70 q80,0 80,60 q0,60 -80,60" fill="none" stroke={INK} strokeWidth={26} />
          <path d="M130,-70 q80,0 80,60 q0,60 -80,60" fill="none" stroke={ORG} strokeWidth={12} />
          <rect x={-110} y={-120} width={220} height={36} rx={14} fill={COFFEE} />
        </g>
        <Steam x={540} y={560} f={f} />
        {items.map((it, i) => {
          const s = spring({frame: f - it.at, fps: FPS, config: {damping: 10}});
          const xs = spring({frame: f - it.xAt, fps: FPS, config: {damping: 9}});
          const p = interpolate(f, [it.at - 15, it.at + 5], [0, 1], clamp);
          return (
            <g key={i}>
              <Arrow d={`M540,820 Q${(540 + it.x) / 2},${900} ${it.x},${1000}`} progress={p} color={RED} w={10} />
              <g transform={`translate(${it.x} 1130) scale(${s})`}>
                <circle r={115} fill={CREAM} stroke={INK} strokeWidth={10} />
                {i === 0 && (
                  <g>
                    <rect x={-80} y={-40} width={80} height={80} rx={12} fill={RED} stroke={INK} strokeWidth={6} />
                    <rect x={0} y={-40} width={80} height={80} rx={12} fill={SKY} stroke={INK} strokeWidth={6} />
                    <circle cx={-40 + ((f * 3) % 120)} cy={0} r={14} fill={YEL} stroke={INK} strokeWidth={4} />
                  </g>
                )}
                {i === 1 && (
                  <g transform={`rotate(${f * 6})`}>
                    <path d="M-60,0 A60,60 0 0 1 60,0" fill="none" stroke={ORG} strokeWidth={16} strokeLinecap="round" />
                    <path d="M60,0 A60,60 0 0 1 -60,0" fill="none" stroke={RED} strokeWidth={16} strokeLinecap="round" />
                    <path d="M60,0 l-18,-24 M60,0 l20,-20" stroke={ORG} strokeWidth={12} strokeLinecap="round" />
                  </g>
                )}
                {i === 2 && [-36, 0, 36].map((dy, k) => <Wave key={k} x1={-70} y={dy} len={140} f={f + k * 4} color={k === 1 ? RED : ORG} />)}
                {f > it.xAt && (
                  <g transform={`scale(${xs})`} opacity={Math.min(1, xs)}>
                    <path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke={INK} strokeWidth={40} strokeLinecap="round" />
                    <path d="M-80,-80 L80,80 M80,-80 L-80,80" stroke={RED} strokeWidth={24} strokeLinecap="round" />
                  </g>
                )}
              </g>
              <T x={it.x} y={1310} size={58} o={s}>{it.label}</T>
            </g>
          );
        })}
      </svg>
      <Huh mood="curious" x={910} y={420} h={190} at={20} />
    </AbsoluteFill>
  );
};

/* ---------- 3. vacuum: pull the air out of the gap ---------- */
const Vacuum: React.FC = () => {
  const f = useCurrentFrame();
  const air = interpolate(f, [40, 100], [1, 0.08], clamp);
  const zoom = interpolate(f, [0, 60], [0.98, 1.08], {...clamp, easing: ease});
  // heat arrows bounce inside the inner wall
  const bounce = (k: number) => 60 * Math.abs(Math.sin((f - 110) / 10 + k));
  return (
    <AbsoluteFill>
      {f < 188 ? <Big y={140} size={96} color="#fff">2 walls · <span style={{color: YEL}}>no air</span></Big> : <Slam words={['HEAT', 'STUCK']} at={190} y={140} size={140} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 1340) scale(${zoom}) translate(-540 -1340)`}>
          <Flask x={540} y={1340} s={1.08} drink="hot" air={air} f={f} />
          {/* air dots escaping through a pump tube */}
          {f > 35 && f < 120 && Array.from({length: 10}).map((_, i) => {
            const t = ((f - 35 + i * 8) % 40) / 40;
            return <circle key={i} cx={420 - t * 320} cy={760 - t * 120} r={9} fill="#fff" opacity={(1 - t) * interpolate(f, [100, 120], [1, 0], clamp)} />;
          })}
          {f > 110 && [0, 1, 2].map((k) => (
            <g key={k} opacity={interpolate(f, [110, 125], [0, 1], clamp)}>
              <path d={`M${540 - bounce(k)},${980 + k * 90} l-30,-18 M${540 - bounce(k)},${980 + k * 90} l-30,18`} stroke={RED} strokeWidth={12} strokeLinecap="round" />
              <path d={`M${540 + bounce(k + 1)},${1010 + k * 90} l30,-18 M${540 + bounce(k + 1)},${1010 + k * 90} l30,18`} stroke={RED} strokeWidth={12} strokeLinecap="round" />
            </g>
          ))}
        </g>
      </svg>
      <Pill text="vacuum gap" x={870} y={760} at={30} bg={PURPLE} size={44} />
      {f > 115 && <Pill text="no touch ✗" x={200} y={980} at={115} bg={RED} size={42} />}
      {f > 150 && <Pill text="no swirl ✗" x={880} y={1120} at={150} bg={RED} size={42} />}
    </AbsoluteFill>
  );
};

/* ---------- 4. mirror walls: infrared bounces back, works both ways ---------- */
const Mirror: React.FC = () => {
  const f = useCurrentFrame();
  const split = f >= 150;
  const ray = ((f % 50) / 50);
  const rayX = 540 + (ray < 0.5 ? ray * 2 : 2 - ray * 2) * 105;
  const sun = spring({frame: f - 185, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      {!split ? <Big y={140} size={96} color="#fff">shiny like a mirror 🪞</Big> : <Slam words={['BOTH', 'WAYS']} at={152} y={140} size={140} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!split && (
          <g>
            <Flask x={540} y={1340} s={1.08} drink="hot" shine={interpolate(f, [20, 45], [0, 1], clamp)} f={f} />
            {f > 50 && (
              <g opacity={interpolate(f, [50, 62], [0, 1], clamp)}>
                <Wave x1={540} y={940} len={rayX - 540} f={f} color={RED} />
                <circle cx={rayX} cy={940} r={18} fill={YEL} stroke={INK} strokeWidth={5} />
                {ray > 0.42 && ray < 0.6 && <T x={700} y={900} size={54} color={YEL}>boing!</T>}
              </g>
            )}
          </g>
        )}
        {split && (
          <g>
            <Flask x={290} y={1300} s={0.74} drink="hot" shine={1} f={f} />
            <Flask x={790} y={1300} s={0.74} drink="cold" shine={1} f={f} />
            <Wave x1={290} y={1000} len={60 + 30 * Math.abs(Math.sin(f / 6))} f={f} color={RED} />
            {/* the sun outside, its rays bounce off the cold flask */}
            <g transform={`translate(960 620) scale(${sun})`}>
              <circle r={70} fill={YEL} stroke={INK} strokeWidth={8} />
              {Array.from({length: 8}).map((_, i) => <rect key={i} x={-8} y={-115} width={16} height={34} rx={8} fill={YEL} transform={`rotate(${i * 45 + f})`} />)}
            </g>
            {f > 195 && [0, 1].map((k) => {
              const t = ((f - 195 + k * 15) % 30) / 30;
              const px = 900 - t * 140 * (t < 0.6 ? 1 : 0) - (t >= 0.6 ? 84 - (t - 0.6) * 200 : 0);
              return <circle key={k} cx={px} cy={720 + k * 150 + t * 60} r={14} fill={ORG} stroke={INK} strokeWidth={4} />;
            })}
          </g>
        )}
      </svg>
      {split && <Pill text="hot stays in" x={290} y={1370} at={160} bg={ORG} size={46} />}
      {split && f > 195 && <Pill text="heat stays out" x={790} y={1370} at={195} bg={SKY} color={INK} size={46} />}
      {!split && <Huh mood="explaining" x={170} y={430} h={210} at={70} />}
    </AbsoluteFill>
  );
};

/* ---------- 5. Dewar 1892: liquid oxygen, -183 °C ---------- */
const Dewar: React.FC = () => {
  const f = useCurrentFrame();
  const level = interpolate(f, [150, 205], [0, 1], {...clamp, easing: ease});
  const cnt = f >= 145;
  return (
    <AbsoluteFill>
      {!cnt ? <Big y={130} size={140} at={20}>1892 <span style={{fontSize: 80, color: '#fff'}}>🔬</span></Big>
        : <Big y={130} size={170} color={SKY} at={145}><Count to={-183} from={0} at={150} len={55} suffix="°C" /></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* glass dewar flask (no case), silvered */}
        <g transform={`translate(340 ${1300 + Math.sin(f / 12) * 6})`}>
          <path d="M-150,-560 L-150,-80 Q-150,0 -70,0 L70,0 Q150,0 150,-80 L150,-560" fill={GLASS} stroke={INK} strokeWidth={10} />
          <path d="M-118,-560 L-118,-96 Q-118,-32 -58,-32 L58,-32 Q118,-32 118,-96 L118,-560" fill={SILVER} stroke={INK} strokeWidth={8} />
          <path d="M-100,-430 L-100,-110 Q-100,-50 -50,-50 L50,-50 Q100,-50 100,-110 L100,-430 Z" fill={LOX} />
          {Array.from({length: 7}).map((_, i) => {
            const t = ((f + i * 11) % 44) / 44;
            return <circle key={i} cx={-70 + i * 23} cy={-80 - t * 340} r={7 + (i % 3) * 3} fill="#fff" opacity={1 - t} />;
          })}
          {/* cold fog spilling over the rim */}
          {Array.from({length: 5}).map((_, i) => {
            const t = ((f + i * 16) % 80) / 80;
            return <ellipse key={i} cx={-140 + i * 70 + t * 30} cy={-580 + t * 120} rx={70} ry={30} fill="#fff" opacity={0.35 * (1 - t)} />;
          })}
        </g>
        {/* thermometer */}
        <g transform="translate(800 0)">
          <rect x={-44} y={470} width={88} height={720} rx={44} fill={CREAM} stroke={INK} strokeWidth={10} />
          <rect x={-20} y={500 + level * 560} width={40} height={700 - level * 560} rx={20} fill={level > 0.3 ? SKY : RED} />
          <circle cx={0} cy={1230} r={80} fill={level > 0.3 ? SKY : RED} stroke={INK} strokeWidth={10} />
          {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={44} y={520 + i * 140} width={36} height={10} rx={5} fill="#fff" />)}
        </g>
      </svg>
      {f > 100 && <Pill text="liquid oxygen" x={340} y={1380} at={100} bg={SKY} color={INK} size={48} />}
      <Huh mood="thinking" x={950} y={330} h={190} at={30} />
    </AbsoluteFill>
  );
};

/* ---------- 6. no patent, 1904 glassblowers, a contest names it Thermos ---------- */
const Name: React.FC = () => {
  const f = useCurrentFrame();
  const stage = f < 42 ? 0 : f < 128 ? 1 : 2;
  const stamp = spring({frame: f - 12, fps: FPS, config: {damping: 8}});
  const blob = interpolate(f, [55, 120], [0.2, 1], {...clamp, easing: ease});
  const box = spring({frame: f - 128, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      {stage === 0 && <Big y={140} size={104} color="#fff">Dewar's patent?</Big>}
      {stage === 1 && <Big y={140} size={130} at={44}>1904 <span style={{fontSize: 90}}>🇩🇪</span></Big>}
      {stage === 2 && <Slam words={['THERMOS']} at={165} y={140} size={150} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {stage === 0 && (
          <g transform={`translate(540 860) rotate(${Math.sin(f / 8) * 2})`}>
            <rect x={-260} y={-340} width={520} height={680} rx={20} fill={CREAM} stroke={INK} strokeWidth={10} />
            {Array.from({length: 8}).map((_, i) => <rect key={i} x={-200} y={-240 + i * 70} width={i % 3 === 2 ? 260 : 400} height={18} rx={9} fill="#CFC6AE" />)}
            <g transform={`rotate(-14) scale(${stamp})`} opacity={Math.min(1, stamp)}>
              <rect x={-230} y={-70} width={460} height={140} rx={18} fill="none" stroke={RED} strokeWidth={14} />
              <T x={0} y={26} size={78} color={RED}>NONE!</T>
            </g>
          </g>
        )}
        {stage === 1 && (
          <g>
            {/* blowpipe with a glowing glass bubble growing into a flask */}
            <rect x={-20} y={850} width={520} height={30} rx={15} fill={STEEL} stroke={INK} strokeWidth={8} transform={`rotate(${Math.sin(f / 6) * 3} 480 865)`} />
            <g transform={`translate(640 865) scale(${blob}) rotate(${f * 2})`}>
              <ellipse rx={170} ry={210} fill={ORG} stroke={INK} strokeWidth={10} />
              <ellipse rx={110} ry={150} fill={YEL} opacity={0.7} />
              <ellipse cx={-60} cy={-80} rx={30} ry={50} fill="#fff" opacity={0.7} />
            </g>
            <T x={540} y={1300} size={64}>2 glassblowers</T>
          </g>
        )}
        {stage === 2 && (
          <g>
            <g transform={`translate(540 1180) scale(${box})`}>
              <rect x={-200} y={-180} width={400} height={300} rx={20} fill={PINK} stroke={INK} strokeWidth={10} />
              <rect x={-110} y={-190} width={220} height={26} rx={10} fill={INK} />
              <T x={0} y={0} size={60}>CONTEST</T>
            </g>
            {Array.from({length: 5}).map((_, i) => {
              const t = Math.min(1, Math.max(0, (f - 135 - i * 6) / 30));
              const win = i === 2;
              const tx = win ? 0 : (i - 2) * 190 * t;
              const ty = win ? -520 * t : -300 * t + 400 * t * t;
              return (
                <g key={i} transform={`translate(${540 + tx} ${1000 + ty}) rotate(${win ? 0 : (i - 2) * 25 * t})`} opacity={win ? 1 : 1 - t * 0.7}>
                  <rect x={-130} y={-50} width={260} height={100} rx={12} fill={win ? YEL : CREAM} stroke={INK} strokeWidth={7} />
                  <T x={0} y={16} size={win ? 50 : 44} color={win ? INK : INK}>{win ? 'Thermos' : '???'}</T>
                </g>
              );
            })}
          </g>
        )}
      </svg>
      {stage === 2 && f > 195 && <Pill text="therme = heat 🔥" x={540} y={1380} at={195} bg={ORG} size={52} />}
      {stage === 0 && <Huh mood="shocked" x={900} y={330} h={190} at={14} />}
    </AbsoluteFill>
  );
};

/* ---------- 7. ending: the cap is the weak spot, then loop back to the hook ---------- */
const End: React.FC = () => {
  const f = useCurrentFrame();
  const loop = f >= 128;
  const tight = interpolate(f, [92, 122], [0.45, 1], {...clamp, easing: ease});
  const leak = f < 100;
  const q = spring({frame: f - 140, fps: FPS, config: {damping: 8}});
  const tap = f > 205;
  const hand = interpolate(f, [178, 205], [1, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {!loop ? (f < 92 ? <Big y={140} size={100} color="#fff">weak spot: <span style={{color: YEL}}>the cap</span></Big> : <Big y={140} size={110} at={92}>screw it tight ✓</Big>)
        : <Slam words={['STILL', 'NO', 'CLUE']} at={130} y={140} size={130} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!loop && (
          <g>
            <Flask x={540} y={1360} s={1.0} drink="hot" cap={tight} f={f} rot={f > 92 && f < 122 ? Math.sin(f) * 2 : 0} />
            {leak && Array.from({length: 6}).map((_, i) => {
              const t = ((f + i * 9) % 36) / 36;
              const side = i % 2 ? 1 : -1;
              return <path key={i} d={`M${540 + side * (110 + t * 130)},${640 - t * 120 - (i % 3) * 20} q${side * 20},-24 0,-48`} stroke={RED} strokeWidth={12} fill="none" strokeLinecap="round" opacity={1 - t} />;
            })}
            {f > 20 && leak && (
              <g opacity={interpolate(f, [20, 32], [0, 1], clamp)}>
                <circle cx={540} cy={620} r={170 + Math.sin(f / 4) * 8} fill="none" stroke={YEL} strokeWidth={10} strokeDasharray="26 18" />
              </g>
            )}
          </g>
        )}
        {loop && (
          <g>
            <Flask x={290} y={1180} s={0.62} drink="hot" capOff f={f} />
            <Steam x={290} y={720} f={f} />
            <Flask x={790} y={1180} s={0.62} drink="cold" capOff f={f} />
            {[290, 790].map((qx, i) => (
              <g key={i} transform={`translate(${qx} ${560 + Math.sin(f / 5 + i) * 14}) scale(${q})`}>
                <T x={0} y={0} size={130} color={YEL}>?</T>
              </g>
            ))}
          </g>
        )}
      </svg>
      {loop && f > 175 && (
        <div style={{position: 'absolute', left: 330, top: 1240, width: 420, height: 104, borderRadius: 999, background: tap ? '#8A8FA8' : PINK, boxShadow: OUT,
          fontFamily: 'B8', fontSize: 54, color: '#fff', textAlign: 'center', lineHeight: '104px', transform: `scale(${spring({frame: f - 175, fps: FPS, config: {damping: 10}}) * (tap && f < 212 ? 0.9 : 1)})`}}>
          {tap ? 'following ✓' : 'follow 👆'}
        </div>
      )}
      {loop && f > 178 && <div style={{position: 'absolute', left: 600 + hand * 260, top: 1270 + hand * 120, fontSize: 110}}>👆</div>}
      {loop && <Huh mood="laughing" x={540} y={640} h={200} at={150} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG}, doors: {C: Doors, hue: RED}, vacuum: {C: Vacuum, hue: PURPLE}, mirror: {C: Mirror, hue: SKY},
  dewar: {C: Dewar, hue: TEAL}, name: {C: Name, hue: ORG}, cta: {C: End, hue: PINK},
};
