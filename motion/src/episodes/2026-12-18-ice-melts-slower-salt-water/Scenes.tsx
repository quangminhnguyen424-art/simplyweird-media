import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Count, Arrow, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'does ice melt faster in salt water?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const FRESH = '#6EC3FF', SALTY = '#4FD1B8', MELT = '#2F5BFF', ICE = '#DDF4FF', PURPLE = '#9B5CFF', WARM = '#FF6B4A', ROAD = '#4A4A63', SNOW = '#EAF6FF';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 150, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const T: React.FC<{x: number; y: number; size?: number; children: React.ReactNode; o?: number; color?: string}> = ({x, y, size = 60, children, o = 1, color = '#fff'}) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" fontFamily="B8" fill={color} stroke={INK} strokeWidth={7} paintOrder="stroke" opacity={o}>{children}</text>
);

/* ---------- the ice cube (centre origin) ---------- */
const Cube: React.FC<{size: number; rot?: number}> = ({size, rot = 0}) => {
  if (size < 4) return null;
  const h = size / 2;
  return (
    <g transform={`rotate(${rot})`}>
      <rect x={-h} y={-h} width={size} height={size} rx={size * 0.16} fill={ICE} stroke={INK} strokeWidth={Math.max(4, size * 0.07)} />
      <rect x={-h * 0.62} y={-h * 0.66} width={size * 0.22} height={size * 0.5} rx={size * 0.1} fill="#fff" />
      <rect x={h * 0.1} y={h * 0.2} width={size * 0.36} height={size * 0.14} rx={size * 0.07} fill="#fff" opacity={0.7} />
    </g>
  );
};

/* ---------- a glass of water, origin = bottom centre, 460 tall at s=1 ---------- */
const WTOP = -380;
const Glass: React.FC<{x: number; y: number; s?: number; salty?: boolean; ice?: number; layer?: number; dye?: number; dyeTop?: number; f: number; tilt?: number}> = ({x, y, s = 1, salty, ice = 1, layer = 0, dye = 0, dyeTop = 0, f, tilt = 0}) => {
  const water = salty ? SALTY : FRESH;
  const size = 130 * ice;
  const bob = Math.sin(f / 7) * 6;
  const lay = 34 + layer * 70;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${s})`}>
      <path d={`M-165,${WTOP} L165,${WTOP} L140,0 L-140,0 Z`} fill={water} />
      {dye > 0 && <path d={`M-165,${WTOP} L165,${WTOP} L140,0 L-140,0 Z`} fill={PINK} opacity={dye * 0.75} />}
      {layer > 0 && <rect x={-164} y={WTOP} width={328} height={lay} fill={MELT} opacity={Math.min(1, layer) * 0.9} />}
      {dyeTop > 0 && <rect x={-164} y={WTOP} width={328} height={lay} fill={PINK} opacity={dyeTop * 0.85} />}
      <path d={`M-165,${WTOP} Q-82,${WTOP - 10 + Math.sin(f / 5) * 5} 0,${WTOP} T165,${WTOP}`} fill="none" stroke="#ffffff99" strokeWidth={6} />
      {salty && Array.from({length: 14}).map((_, i) => (
        <rect key={i} x={-120 + (i * 37) % 240} y={-30 - (i % 3) * 14} width={12} height={12} rx={2} fill="#fff" transform={`rotate(${i * 23} ${-114 + (i * 37) % 240} ${-24 - (i % 3) * 14})`} />
      ))}
      <g transform={`translate(0 ${WTOP - size * 0.12 + bob})`}><Cube size={size} rot={Math.sin(f / 11) * 8} /></g>
      <path d="M-170,-460 L-140,0 L140,0 L170,-460" fill="#ffffff18" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M-150,-420 L-128,-40" stroke="#ffffff88" strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

/* ---------- 1. hook: salt water glass, ice bobbing from frame 0 ---------- */
const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [0, 14], [-120, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['WAY', 'SLOWER']} at={2} y={150} size={150} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(0 ${drop})`}>
          <Glass x={540} y={1340} s={1.55} salty ice={interpolate(f, [0, 120], [1, 0.94], clamp)} f={f} />
        </g>
        {[0, 1, 2].map((i) => {
          const t = ((f + i * 10) % 30) / 30;
          return <ellipse key={i} cx={540} cy={1340 + WTOP * 1.55} rx={120 + t * 200} ry={18 + t * 26} fill="none" stroke="#fff" strokeWidth={6} opacity={(1 - t) * 0.7} />;
        })}
      </svg>
      <Pill text="salt water 🧂" x={540} y={1372} at={10} bg={TEAL} color={INK} size={50} />
      <Huh mood="shocked" x={900} y={420} h={210} at={30} />
    </AbsoluteFill>
  );
};

/* ---------- 2. roads: salt melts ice... so salty should win? ---------- */
const Roads: React.FC = () => {
  const f = useCurrentFrame();
  const q = f >= 95;
  return (
    <AbsoluteFill>
      {!q ? <Big y={150} size={100} color="#fff">salt melts ice 🧂</Big> : <Slam words={['SALTY', 'WINS?']} at={97} y={150} size={124} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!q && (
          <g>
            <rect x={-20} y={820} width={1120} height={420} fill={ROAD} stroke={INK} strokeWidth={10} />
            {[0, 1, 2, 3, 4].map((i) => <rect key={i} x={40 + i * 230 - ((f * 4) % 230)} y={1018} width={130} height={22} rx={8} fill={YEL} />)}
            {[0, 1, 2].map((i) => {
              const melt = interpolate(f, [20 + i * 12, 80 + i * 12], [1, 0.15], clamp);
              return <ellipse key={i} cx={210 + i * 330} cy={930 + (i % 2) * 190} rx={120 * melt + 20} ry={44 * melt + 8} fill={SNOW} stroke={INK} strokeWidth={6} opacity={0.4 + 0.6 * melt} />;
            })}
            {Array.from({length: 18}).map((_, i) => {
              const t = ((f + i * 5) % 40) / 40;
              return <rect key={i} x={80 + (i * 61) % 920} y={520 + t * 420} width={16} height={16} rx={3} fill="#fff" stroke={INK} strokeWidth={3} opacity={f < 85 ? 1 - t * 0.3 : 0} transform={`rotate(${i * 30 + f * 4} ${88 + (i * 61) % 920} ${528 + t * 420})`} />;
            })}
          </g>
        )}
        {q && (
          <g>
            <Glass x={300} y={1260} s={0.95} f={f} />
            <Glass x={780} y={1260} s={0.95} salty f={f} />
            <T x={300} y={1370} size={60} color={SKY}>plain</T>
            <T x={780} y={1370} size={60} color={TEAL}>salty</T>
            <g transform={`translate(780 ${700 + Math.sin(f / 5) * 10}) scale(${spring({frame: f - 105, fps: FPS, config: {damping: 8}})})`}>
              <T x={0} y={0} size={140} color={YEL}>?</T>
            </g>
          </g>
        )}
      </svg>
      <Huh mood="thinking" x={150} y={420} h={200} at={10} />
    </AbsoluteFill>
  );
};

/* ---------- 3. the test: two glasses, salt in one, a cube in each ---------- */
const Test: React.FC = () => {
  const f = useCurrentFrame();
  const scoops = Math.min(3, Math.floor(Math.max(0, f - 50) / 28) + (f > 50 ? 1 : 0));
  const sp = ((f - 50) % 28) / 28;
  const spoonOn = f > 45 && f < 140;
  const dropA = interpolate(f, [140, 160], [-520, 0], {...clamp, easing: ease});
  const dropB = interpolate(f, [152, 172], [-520, 0], {...clamp, easing: ease});
  const saltOn = f > 60;
  return (
    <AbsoluteFill>
      {f < 130 ? <Big y={150} size={96} color="#fff">same water 🌡️</Big> : <Big y={150} size={110} at={130}>1 cube each 🧊</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Glass x={290} y={1300} s={1.05} ice={0} f={f} />
        <Glass x={790} y={1300} s={1.05} ice={0} salty={saltOn} f={f} />
        {spoonOn && (
          <g transform={`translate(${790 + 60} ${700 + Math.sin(sp * Math.PI) * -60}) rotate(${-30 + sp * 70})`}>
            <rect x={-12} y={-260} width={24} height={240} rx={12} fill={CREAM} stroke={INK} strokeWidth={7} />
            <ellipse cx={0} cy={0} rx={56} ry={36} fill={CREAM} stroke={INK} strokeWidth={8} />
            {sp < 0.5 && <ellipse cx={0} cy={-6} rx={38} ry={18} fill="#fff" />}
          </g>
        )}
        {spoonOn && sp > 0.5 && Array.from({length: 8}).map((_, i) => (
          <rect key={i} x={760 + (i * 17) % 80} y={760 + (sp - 0.5) * 2 * 300 + (i % 3) * 20} width={12} height={12} fill="#fff" stroke={INK} strokeWidth={2} />
        ))}
        {f > 135 && <g transform={`translate(290 ${1300 + WTOP * 1.05 - 20 + dropA})`}><Cube size={135} rot={Math.sin(f / 9) * 8} /></g>}
        {f > 147 && <g transform={`translate(790 ${1300 + WTOP * 1.05 - 20 + dropB})`}><Cube size={135} rot={-Math.sin(f / 9) * 8} /></g>}
        <T x={290} y={1395} size={58} color={SKY}>A · plain</T>
        <T x={790} y={1395} size={58} color={TEAL}>B · salty</T>
      </svg>
      {f > 50 && f < 140 && <Pill text={`salt × ${scoops}`} x={790} y={560} at={50} bg="#fff" color={INK} size={50} />}
    </AbsoluteFill>
  );
};

/* ---------- 4. the race: plain wins, salty lasts ~2x as long ---------- */
const Race: React.FC = () => {
  const f = useCurrentFrame();
  const a = interpolate(f, [0, 46], [1, 0], {...clamp, easing: ease});
  const b = interpolate(f, [0, 46, 190], [1, 0.62, 0.45], clamp);
  const crown = spring({frame: f - 46, fps: FPS, config: {damping: 8}});
  const two = f >= 120;
  return (
    <AbsoluteFill>
      {!two ? <Slam words={['PLAIN', 'WINS']} at={4} y={150} size={140} gap={7} />
        : <Big y={140} size={150} at={120}><Count to={2} from={1} at={122} len={30} suffix="×" /> <span style={{fontSize: 90, color: '#fff'}}>longer</span></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Glass x={290} y={1300} s={1.05} ice={a} f={f} />
        <Glass x={790} y={1300} s={1.05} ice={b} salty f={f} />
        {f > 46 && (
          <g transform={`translate(290 ${760 + Math.sin(f / 6) * 8}) scale(${crown})`}>
            <path d="M-90,40 L-90,-40 L-45,0 L0,-60 L45,0 L90,-40 L90,40 Z" fill={YEL} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          </g>
        )}
        {/* stopwatch */}
        <g transform="translate(790 640)">
          <circle r={95} fill={CREAM} stroke={INK} strokeWidth={10} />
          <rect x={-18} y={-128} width={36} height={30} rx={8} fill={INK} />
          <line x1={0} y1={0} x2={Math.sin(f / 6) * 70} y2={-Math.cos(f / 6) * 70} stroke={RED} strokeWidth={10} strokeLinecap="round" />
          <circle r={12} fill={INK} />
        </g>
        <T x={290} y={1395} size={58} color={SKY}>A · plain</T>
        <T x={790} y={1395} size={58} color={TEAL}>B · salty</T>
      </svg>
      {two && <Pill text="one home test" x={540} y={470} at={125} bg={PINK} size={44} />}
    </AbsoluteFill>
  );
};

/* ---------- 5. fresh water: cold meltwater sinks, warm water rises ---------- */
const Sink: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [175, 200], [0, 1], clamp);
  const sinks = f >= 160;
  return (
    <AbsoluteFill>
      {!sinks ? <Big y={150} size={96} color="#fff">cold = <span style={{color: YEL}}>heavy</span> 🏋️</Big> : <Slam words={['IT', 'SINKS']} at={162} y={150} size={150} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Glass x={540} y={1360} s={1.75} ice={0.85} f={f} />
        {/* cold blue meltwater drops falling from the cube */}
        {Array.from({length: 8}).map((_, i) => {
          const t = ((f + i * 9) % 72) / 72;
          const x = 540 + (i % 2 ? 1 : -1) * (30 + (i % 4) * 22);
          return <path key={i} d={`M${x},${720 + t * 560} q-16,-8 0,-38 q16,30 0,38`} fill={MELT} stroke={INK} strokeWidth={4} opacity={f > 20 ? 1 - t * 0.4 : 0} />;
        })}
        <Arrow d="M540,760 L540,1250" color={MELT} progress={interpolate(f, [80, 120], [0, 1], clamp)} w={16} />
        {/* warm water loops up the sides */}
        {rise > 0 && [-1, 1].map((side) => (
          <g key={side} opacity={rise}>
            <Arrow d={`M540,1290 Q${540 + side * 230},1290 ${540 + side * 220},1000 Q${540 + side * 210},780 ${540 + side * 90},740`} color={WARM} progress={interpolate(f, [178, 215], [0, 1], clamp)} w={16} />
            {[0, 1].map((k) => {
              const t = ((f + k * 25) % 50) / 50;
              return <circle key={k} cx={540 + side * (220 - t * 60)} cy={1240 - t * 460} r={16} fill={WARM} stroke={INK} strokeWidth={5} />;
            })}
          </g>
        ))}
      </svg>
      {f > 40 && <Pill text="ice cold ❄️" x={230} y={690} at={40} bg={MELT} size={44} />}
      {f > 200 && <Pill text="warm ⬆" x={880} y={1100} at={200} bg={WARM} size={44} />}
      <Huh mood="explaining" x={940} y={340} h={170} at={15} />
    </AbsoluteFill>
  );
};

/* ---------- 6. salt water: meltwater can't sink, it floats like a blanket ---------- */
const Float: React.FC = () => {
  const f = useCurrentFrame();
  const layer = interpolate(f, [95, 170], [0, 1], {...clamp, easing: ease});
  const floats = f >= 122;
  return (
    <AbsoluteFill>
      {!floats ? <Big y={150} size={92} color="#fff">salt water = <span style={{color: YEL}}>heavier</span></Big> : <Slam words={['IT', 'FLOATS']} at={124} y={150} size={150} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Glass x={540} y={1360} s={1.75} salty ice={0.85} layer={layer} f={f} />
        {/* drops try to sink and bounce back up */}
        {f > 55 && f < 150 && Array.from({length: 6}).map((_, i) => {
          const t = ((f - 55 + i * 10) % 40) / 40;
          const dy = Math.sin(t * Math.PI) * 150;
          const x = 540 + (i - 2.5) * 70;
          return <path key={i} d={`M${x},${760 + dy} q-16,-8 0,-38 q16,30 0,38`} fill={MELT} stroke={INK} strokeWidth={4} opacity={interpolate(f, [130, 150], [1, 0], clamp)} />;
        })}
        {f > 60 && f < 150 && (
          <g opacity={interpolate(f, [60, 70, 140, 150], [0, 1, 1, 0], clamp)}>
            <path d="M380,1000 L700,1000" stroke={RED} strokeWidth={14} strokeDasharray="30 20" />
            <T x={760} y={1020} size={60} color={RED}>✗</T>
          </g>
        )}
        {layer > 0.3 && <Arrow d="M860,760 Q960,760 960,700" color={YEL} progress={interpolate(f, [150, 175], [0, 1], clamp)} w={12} />}
      </svg>
      {layer > 0.3 && <Pill text="cold blanket 🛌" x={800} y={640} at={150} bg={MELT} size={46} />}
      <Pill text="salty = heavy" x={540} y={1372} at={20} bg={TEAL} color={INK} size={48} />
    </AbsoluteFill>
  );
};

/* ---------- 7. the blanket: ice sits in its own cold puddle, warm water blocked ---------- */
const Blanket: React.FC = () => {
  const f = useCurrentFrame();
  const z = interpolate(f, [0, 80], [1.0, 1.12], {...clamp, easing: ease});
  const noStir = f >= 142;
  return (
    <AbsoluteFill>
      {!noStir ? <Big y={150} size={96} color="#fff">its own <span style={{color: SKY}}>cold puddle</span></Big> : <Slam words={['NO', 'STIRRING']} at={144} y={150} size={130} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 760) scale(${z}) translate(-540 -760)`}>
          {/* warm salty water below */}
          <rect x={60} y={820} width={960} height={520} rx={40} fill={SALTY} stroke={INK} strokeWidth={10} />
          {/* the cold blanket layer, quilted */}
          <rect x={60} y={700} width={960} height={140} rx={30} fill={MELT} stroke={INK} strokeWidth={10} />
          {Array.from({length: 6}).map((_, i) => <path key={i} d={`M${140 + i * 160},712 L${140 + i * 160},828`} stroke="#ffffff55" strokeWidth={6} strokeDasharray="14 12" />)}
          <g transform={`translate(540 ${680 + Math.sin(f / 8) * 6})`}><Cube size={210} rot={Math.sin(f / 12) * 6} /></g>
          {/* warm blobs rise and bounce off the blanket */}
          {f > 70 && Array.from({length: 5}).map((_, i) => {
            const t = ((f - 70 + i * 12) % 50) / 50;
            const y = 1260 - Math.sin(t * Math.PI) * 380;
            return <circle key={i} cx={180 + i * 180} cy={y} r={22} fill={WARM} stroke={INK} strokeWidth={6} />;
          })}
          {f > 95 && [0, 1, 2].map((i) => (
            <T key={i} x={270 + i * 270} y={905} size={70} color={RED} o={interpolate(f, [95 + i * 8, 105 + i * 8], [0, 1], clamp)}>✗</T>
          ))}
        </g>
      </svg>
      {f > 80 && <Pill text="warm water ⬆ blocked" x={540} y={1372} at={80} bg={WARM} size={46} />}
      <Huh mood="laughing" x={920} y={330} h={180} at={150} />
    </AbsoluteFill>
  );
};

/* ---------- 8. roads explained: salt only works where it touches; salty water freezes colder ---------- */
const Salt: React.FC = () => {
  const f = useCurrentFrame();
  const part2 = f >= 108;
  const pit = interpolate(f, [40, 100], [0, 1], clamp);
  const lvl = interpolate(f, [130, 200], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {!part2 ? <Big y={150} size={100} color="#fff">only where it <span style={{color: YEL}}>touches</span></Big> : <Big y={150} size={100} at={108}>freezes <span style={{color: SKY}}>colder</span> 🥶</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!part2 && (
          <g>
            <g transform="translate(540 900)"><Cube size={520} rot={0} /></g>
            {Array.from({length: 5}).map((_, i) => {
              const x = 370 + i * 85, fall = interpolate(f, [8 + i * 4, 30 + i * 4], [-380, 0], {...clamp, easing: ease});
              const sink = pit * 60;
              return (
                <g key={i}>
                  <ellipse cx={x + 17} cy={662 + sink / 2} rx={16 + pit * 26} ry={10 + pit * 34} fill={MELT} stroke={INK} strokeWidth={4} opacity={pit} />
                  <rect x={x} y={612 + fall + sink} width={34} height={34} rx={6} fill="#fff" stroke={INK} strokeWidth={5} transform={`rotate(${i * 20} ${x + 17} ${629 + fall + sink})`} />
                </g>
              );
            })}
          </g>
        )}
        {part2 && [{x: 330, label: 'plain', c: SKY, mark: 0.42, t: '0°C'}, {x: 750, label: 'salty', c: TEAL, mark: 0.78, t: 'colder'}].map((th, i) => {
          const top = 520, h = 700;
          const fill = top + h * (0.2 + lvl * th.mark);
          return (
            <g key={i}>
              <rect x={th.x - 50} y={top} width={100} height={h} rx={50} fill={CREAM} stroke={INK} strokeWidth={10} />
              <rect x={th.x - 24} y={fill} width={48} height={top + h - fill} rx={24} fill={th.c} />
              <circle cx={th.x} cy={top + h + 40} r={86} fill={th.c} stroke={INK} strokeWidth={10} />
              <line x1={th.x - 90} y1={top + h * (0.2 + th.mark)} x2={th.x + 90} y2={top + h * (0.2 + th.mark)} stroke={YEL} strokeWidth={10} strokeDasharray="20 12" opacity={lvl} />
              <T x={th.x + (i ? 0 : 0)} y={top - 30} size={58} color={th.c}>{th.label}</T>
              <T x={th.x + 170} y={top + h * (0.2 + th.mark) + 20} size={50} color={YEL} o={lvl}>{th.t}</T>
            </g>
          );
        })}
      </svg>
      {!part2 && f > 60 && <Pill text="melts here ⬇" x={540} y={520} at={60} bg={MELT} size={46} />}
      {!part2 && <Huh mood="curious" x={170} y={1090} h={190} at={20} />}
    </AbsoluteFill>
  );
};

/* ---------- 9. the ocean does it too ---------- */
const Ocean: React.FC = () => {
  const f = useCurrentFrame();
  const fresh = interpolate(f, [45, 140], [0, 1], {...clamp, easing: ease});
  const off = f < 200 ? f * 0.012 : 2.4 + (f - 200) * 0.003;
  const ice = interpolate(f, [40, 140], [1, 0.55], clamp);
  const slow = f >= 200;
  return (
    <AbsoluteFill>
      {f < 140 ? <Slam words={['IT', 'GETS', 'WEIRDER']} at={2} y={150} size={110} gap={6} />
        : !slow ? <Big y={150} size={96} at={140} color="#fff">less salty = <span style={{color: YEL}}>won't sink</span></Big>
        : <Slam words={['SLOWER', 'CURRENT']} at={202} y={150} size={108} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* ocean slice */}
        <rect x={60} y={620} width={960} height={720} rx={40} fill="#1F6FB2" stroke={INK} strokeWidth={10} />
        <rect x={64} y={624} width={952 * fresh} height={70} rx={30} fill={FRESH} opacity={0.95} />
        {/* Arctic ice shelf on the top-left, melting */}
        <g transform={`translate(150 ${600 + Math.sin(f / 9) * 4})`}>
          <path d={`M0,0 L${300 * ice},0 L${260 * ice},60 L${40},70 Z`} fill={SNOW} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        </g>
        {Array.from({length: 4}).map((_, i) => {
          const t = ((f + i * 12) % 48) / 48;
          return <path key={i} d={`M${200 + i * 50},${670 + t * 30} q-10,-6 0,-26 q10,20 0,26`} fill={FRESH} stroke={INK} strokeWidth={3} opacity={f > 40 ? 1 - t : 0} />;
        })}
        {/* the conveyor loop */}
        <ellipse cx={540} cy={1000} rx={360} ry={220} fill="none" stroke="#ffffff33" strokeWidth={30} />
        <ellipse cx={540} cy={1000} rx={360} ry={220} fill="none" stroke={slow ? ORG : YEL} strokeWidth={20} pathLength={1} strokeDasharray="0.08 0.045" strokeDashoffset={-off} strokeLinecap="round" />
        {f > 140 && (
          <g opacity={interpolate(f, [140, 152], [0, 1], clamp)}>
            <path d="M180,760 L180,880" stroke={RED} strokeWidth={14} strokeLinecap="round" />
            <path d="M180,880 l-24,-28 M180,880 l24,-28" stroke={RED} strokeWidth={14} strokeLinecap="round" />
            <T x={250} y={850} size={70} color={RED}>✗</T>
          </g>
        )}
        <T x={540} y={1015} size={64} color="#fff">Atlantic</T>
        <T x={300} y={575} size={50} color={SNOW} o={interpolate(f, [30, 45], [0, 1], clamp)}>Arctic ice</T>
      </svg>
      {slow && <Pill text="1,000-year loop" x={540} y={1372} at={210} bg={ORG} size={46} />}
      <Huh mood="shocked" x={930} y={330} h={180} at={20} />
    </AbsoluteFill>
  );
};

/* ---------- 10. ending: food colouring shows the blanket, then loop to the hook ---------- */
const End: React.FC = () => {
  const f = useCurrentFrame();
  const loop = f >= 78;
  const dye = interpolate(f, [8, 50], [0, 1], {...clamp, easing: ease});
  const tap = f > 132;
  const hand = interpolate(f, [104, 132], [1, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {!loop ? <Big y={150} size={96} color="#fff">add <span style={{color: PINK}}>food coloring</span> 🎨</Big> : <Slam words={['STILL', 'SLOWER']} at={80} y={150} size={150} gap={8} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!loop && (
          <g>
            <Glass x={290} y={1300} s={1.05} ice={0.4} dye={dye} f={f} />
            <Glass x={790} y={1300} s={1.05} salty ice={0.7} layer={1} dyeTop={dye} f={f} />
            <T x={290} y={1395} size={58} color={SKY}>plain: all pink</T>
            <T x={790} y={1395} size={58} color={TEAL}>salty: just the top</T>
          </g>
        )}
        {loop && <Glass x={540} y={1225} s={1.42} salty ice={0.94} f={f} />}
      </svg>
      {loop && f > 100 && (
        <div style={{position: 'absolute', left: 330, top: 1250, width: 420, height: 104, borderRadius: 999, background: tap ? '#8A8FA8' : PINK, boxShadow: OUT,
          fontFamily: 'B8', fontSize: 54, color: '#fff', textAlign: 'center', lineHeight: '104px', transform: `scale(${spring({frame: f - 100, fps: FPS, config: {damping: 10}}) * (tap && f < 140 ? 0.9 : 1)})`}}>
          {tap ? 'following ✓' : 'follow 👆'}
        </div>
      )}
      {loop && f > 104 && <div style={{position: 'absolute', left: 600 + hand * 260, top: 1280 + hand * 100, fontSize: 110}}>👆</div>}
      {loop && <Huh mood="laughing" x={900} y={420} h={210} at={85} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: TEAL}, roads: {C: Roads, hue: ORG}, test: {C: Test, hue: SKY}, race: {C: Race, hue: PINK},
  sink: {C: Sink, hue: SKY}, float: {C: Float, hue: TEAL}, blanket: {C: Blanket, hue: PURPLE}, salt: {C: Salt, hue: ORG},
  ocean: {C: Ocean, hue: SKY}, cta: {C: End, hue: PINK},
};
