import React from 'react';
import {AbsoluteFill, Sequence, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'all the gold ever mined';
export const segs = timing;

const G1 = '#FFD23F', G2 = '#F0A81E', G3 = '#C9800F', GREEN = '#3DBE7A', DIRT = '#7A4E2D', DIRT2 = '#5A3820', WATER = '#5FB8F5', PURPLE = '#9B7BFF', SKIN = '#E8B38E';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lab = (size: number, color = '#fff'): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 5px 0 ${INK}`, whiteSpace: 'nowrap'});

/** Isometric gold cube, bottom-front corner at (0,0), edge length s px. shine 0..1 */
const Cube: React.FC<{s: number; shine?: number}> = ({s, shine = 0}) => {
  const c = Math.cos(Math.PI / 6) * s, h = s / 2;
  return (
    <g>
      <path d={`M 0 0 L ${-c} ${-h} L ${-c} ${-h - s} L 0 ${-s} Z`} fill={G2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M 0 0 L ${c} ${-h} L ${c} ${-h - s} L 0 ${-s} Z`} fill={G3} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d={`M 0 ${-s} L ${-c} ${-h - s} L 0 ${-2 * h - s} L ${c} ${-h - s} Z`} fill={G1} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {shine > 0 && <path d={`M ${-c * 0.7} ${-h * 0.7 - s * 0.2} L ${-c * 0.55} ${-h * 0.55 - s * 0.2} L ${-c * 0.55} ${-h * 0.55 - s * 0.8} L ${-c * 0.7} ${-h * 0.7 - s * 0.8} Z`} fill="#fff" opacity={0.5 * shine} />}
    </g>
  );
};

/** Tiny person, feet at (0,0), height h. */
const Guy: React.FC<{h: number; color?: string}> = ({h, color = PINK}) => (
  <g transform={`scale(${h / 100})`}>
    <circle cx={0} cy={-85} r={14} fill={SKIN} stroke={INK} strokeWidth={4} />
    <rect x={-14} y={-70} width={28} height={40} rx={10} fill={color} stroke={INK} strokeWidth={4} />
    <rect x={-12} y={-32} width={10} height={32} rx={4} fill={INK} /><rect x={2} y={-32} width={10} height={32} rx={4} fill={INK} />
  </g>
);

const Coin: React.FC<{x: number; y: number; r?: number; label?: string}> = ({x, y, r = 40, label = '$'}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={G1} stroke={INK} strokeWidth={Math.max(4, r / 8)} />
    <circle r={r * 0.72} fill="none" stroke={G3} strokeWidth={r / 10} />
    <text y={r * 0.3} textAnchor="middle" fontFamily="B8" fontSize={r * 0.75} fill={INK}>{label}</text>
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [0, 60], [0.35, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['ALL', 'the', 'gold']} y={170} size={130} at={-30} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[...Array(9)].map((_, i) => {
          const k = ((f + i * 7) % 40) / 40;
          const a = (i / 9) * Math.PI * 2;
          return <g key={i} opacity={1 - k}><Coin x={540 + Math.cos(a) * (420 - k * 320)} y={900 + Math.sin(a) * (380 - k * 280)} r={34} /></g>;
        })}
        <g transform={`translate(540 1200) scale(${grow}) rotate(${Math.sin(f / 10) * 2})`}><Cube s={420} shine={0.5 + 0.5 * Math.sin(f / 6)} /></g>
      </svg>
      {f > 40 && <Pill text="ever mined" x={540} y={420} at={40} bg={PINK} size={56} />}
    </AbsoluteFill>
  );
};

const Size: React.FC = () => {
  const f = useCurrentFrame();
  const meas = interpolate(f, [30, 70], [0, 1], {...clamp, easing: ease});
  const floors = Math.min(7, Math.floor(interpolate(f, [120, 200], [0, 7], clamp)));
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={60} y1={1250} x2={1020} y2={1250} stroke="#fff" strokeWidth={6} strokeLinecap="round" />
        <g transform={`translate(430 1250) scale(${sp(f, 0)})`}><Cube s={360} shine={0.6} /></g>
        {/* height ruler */}
        <Arrow d="M 880 1250 L 880 890" color={YEL} progress={meas} w={12} />
        {/* building */}
        <g transform="translate(880 1250)">
          {[...Array(floors)].map((_, i) => (
            <rect key={i} x={30} y={-(i + 1) * 51.4} width={120} height={51.4} fill={i % 2 ? CREAM : '#E8DCC0'} stroke={INK} strokeWidth={5} />
          ))}
        </g>
        <g transform="translate(150 1250)"><Guy h={36} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(110, YEL), transform: `scale(${sp(f, 30)})`}}>~23 m</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', ...lab(48)}}>on each side (74 ft)</div>
      {f > 200 && <Pill text="≈ 7 stories" x={830} y={460} at={200} bg={TEAL} size={50} />}
      {f > 20 && <div style={{position: 'absolute', left: 105, top: 1270, ...lab(30, '#ffffffaa')}}>you</div>}
    </AbsoluteFill>
  );
};

const Field: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [20, 50], [-600, 0], {...clamp, easing: ease});
  const bounce = f > 50 && f < 62 ? Math.sin((f - 50) * 1.5) * 10 : 0;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* grass + diamond (90 ft square = 340 px; cube 74 ft = 280 px) */}
        <g transform="translate(540 860) scale(1,0.6) rotate(45)">
          <rect x={-330} y={-330} width={660} height={660} fill={GREEN} stroke={INK} strokeWidth={10} />
          <rect x={-170} y={-170} width={340} height={340} fill="#C98B55" stroke={INK} strokeWidth={8} />
          {[[-170, -170], [170, -170], [170, 170], [-170, 170]].map(([x, y], i) => <rect key={i} x={x - 16} y={y - 16} width={32} height={32} fill="#fff" stroke={INK} strokeWidth={5} />)}
          {/* cube footprint */}
          <rect x={-140} y={-140} width={280} height={280} fill={G1} stroke={INK} strokeWidth={8} opacity={f > 50 ? 1 : 0} />
        </g>
        <g transform={`translate(540 ${1003 + drop + bounce})`} opacity={f > 20 ? 1 : 0}><Cube s={198} shine={0.5} /></g>
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 200, textAlign: 'center', ...lab(68)}}>fits <Marker at={60}>inside the infield</Marker></div>
      {f > 70 && <Pill text="bases: 90 ft apart" x={540} y={1260} at={70} bg={CREAM} color={INK} size={44} />}
    </AbsoluteFill>
  );
};

const Heavy: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = interpolate(f, [40, 80, 130], [0, 16, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', ...lab(100, YEL)}}><Count to={224000} at={0} len={60} /> t</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(540 1220)">
          <path d="M -40 0 L 40 0 L 20 -380 L -20 -380 Z" fill={CREAM} stroke={INK} strokeWidth={8} />
          <g transform={`translate(0 -380) rotate(${-tilt})`}>
            <rect x={-400} y={-14} width={800} height={28} rx={12} fill={CREAM} stroke={INK} strokeWidth={8} />
            <g transform="translate(-320 -14)"><Cube s={110} shine={0.5} /></g>
            <g transform="translate(320 -14)">
              {[...Array(19)].map((_, i) => <rect key={i} x={-110 + (i % 5) * 44} y={-48 - Math.floor(i / 5) * 46} width={40} height={42} rx={6} fill={WATER} stroke={INK} strokeWidth={4} opacity={sp(f, 60 + i * 3)} />)}
            </g>
          </g>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 120, top: 1260, ...lab(44, G1)}}>1 cube of gold</div>
      <div style={{position: 'absolute', left: 620, top: 1260, ...lab(44, WATER), opacity: sp(f, 70)}}>19 cubes of water</div>
      {f > 130 && <Pill text="19x heavier" x={540} y={420} at={130} bg={RED} size={56} />}
      <Huh mood="shocked" x={920} y={480} h={190} at={140} />
    </AbsoluteFill>
  );
};

const Pools: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [10, 120], [0, 4.64], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(64)}}>Olympic pools of gold</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {[0, 1, 2, 3, 4].map((i) => {
          const k = Math.max(0, Math.min(1, fill - i));
          const y = 480 + i * 165;
          return (
            <g key={i} transform={`translate(160 ${y})`}>
              <rect x={0} y={0} width={760} height={130} rx={16} fill="#ffffff18" stroke={INK} strokeWidth={8} />
              <rect x={8} y={8} width={744 * k} height={114} rx={10} fill={G1} />
              {[1, 2, 3, 4, 5, 6, 7].map((l) => <line key={l} x1={8} y1={8 + l * 14.25} x2={752} y2={8 + l * 14.25} stroke={G3} strokeWidth={3} opacity={k > 0 ? 0.6 : 0} />)}
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 0, right: 0, top: 1310, textAlign: 'center', ...lab(80, YEL)}}>≈ {fill.toFixed(1)}</div>
      {f > 130 && <Pill text="that's ALL of it" x={540} y={410} at={130} bg={PINK} size={44} />}
    </AbsoluteFill>
  );
};

const Recent: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [40, 90], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Slam words={['the', 'weird', 'part']} y={170} size={110} at={0} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(540 1160)">
          {/* left third: before 1950 */}
          <g transform={`translate(${-60 - split * 120} 0)`}><Cube s={150} /></g>
          {/* right two thirds: after 1950 */}
          <g transform={`translate(${130 + split * 80} 0)`}><Cube s={190} shine={0.6} /></g>
        </g>
      </svg>
      <div style={{position: 'absolute', left: 60, top: 640, width: 420, textAlign: 'center', ...lab(46, '#ffffffbb'), whiteSpace: 'normal', opacity: split}}>thousands of years:<br /><span style={{color: G1, fontSize: 64}}>1/3</span></div>
      <div style={{position: 'absolute', left: 560, top: 620, width: 460, textAlign: 'center', ...lab(46), whiteSpace: 'normal', opacity: split}}>since 1950:<br /><span style={{color: G1, fontSize: 96}}>2/3</span></div>
      {f > 110 && <Pill text="gold rushes? small" x={300} y={1290} at={110} bg={ORG} size={40} />}
      <Huh mood="laughing" x={950} y={1180} h={170} at={100} />
    </AbsoluteFill>
  );
};

const Where: React.FC = () => {
  const f = useCurrentFrame();
  const parts: [string, number, string][] = [['jewelry', 44, G1], ['bars & coins', 21, ORG], ['central banks', 18, TEAL], ['everything else', 17, '#888']];
  const p = interpolate(f, [10, 90], [0, 1], {...clamp, easing: ease});
  let acc = 0;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', ...lab(64)}}>where is it now?</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform="translate(540 720) rotate(-90)">
          {parts.map(([name, pct, col]) => {
            const start = acc; acc += pct / 100;
            const len = Math.max(0, Math.min(pct / 100, p - start));
            return <circle key={name} r={190} fill="none" stroke={col} strokeWidth={150} pathLength={1} strokeDasharray={`${len} 1`} strokeDashoffset={-start} />;
          })}
          <circle r={265} fill="none" stroke={INK} strokeWidth={8} /><circle r={115} fill="none" stroke={INK} strokeWidth={8} />
        </g>
        <text x={540} y={740} textAnchor="middle" fontFamily="B8" fontSize={60} fill="#fff">💍</text>
      </svg>
      {parts.map(([name, pct, col], i) => f > 30 + i * 25 ? (
        <div key={name} style={{position: 'absolute', left: 170, right: 170, top: 1040 + i * 72, display: 'flex', justifyContent: 'space-between', ...lab(44), transform: `translateX(${(1 - sp(f, 30 + i * 25)) * 400}px)`}}>
          <span style={{color: col}}>{name}</span><span>{pct}%</span>
        </div>
      ) : null)}
    </AbsoluteFill>
  );
};

const Share: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = interpolate(f, [20, 90], [1, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 190, textAlign: 'center', ...lab(64)}}>÷ 8.2 billion people</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 ${760}) scale(${0.2 + 0.8 * shrink})`} opacity={shrink > 0.02 ? 1 : 0}><Cube s={300} /></g>
        {f > 90 && <g transform={`translate(540 700) scale(${sp(f, 90, 8)})`}><Coin x={0} y={0} r={130} label="1oz" /></g>}
        {f > 100 && <g transform="translate(330 1010)"><Guy h={170} color={PURPLE} /></g>}
        {f > 105 && <g transform="translate(760 1010)"><Guy h={170} color={TEAL} /></g>}
      </svg>
      {f > 100 && <Pill text="less than 1 ounce each" x={540} y={1110} at={100} bg={PINK} size={50} />}
      {f > 150 && <div style={{position: 'absolute', left: 0, right: 0, top: 1190, textAlign: 'center', ...lab(80, YEL)}}>≈ $<Count to={3000} at={150} len={40} /></div>}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1320, textAlign: 'center', fontFamily: 'B6', fontSize: 28, color: '#ffffffaa'}}>at ~$3,700/oz, Dec 2026</div>
    </AbsoluteFill>
  );
};

const Left: React.FC = () => {
  const f = useCurrentFrame();
  const rise = interpolate(f, [20, 70], [140, 0], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', ...lab(64)}}>still underground</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <rect x={0} y={700} width={1080} height={720} fill={DIRT} />
        <path d="M 0 700 Q 270 680 540 700 Q 810 720 1080 700" fill="none" stroke={GREEN} strokeWidth={30} />
        {[...Array(14)].map((_, i) => <circle key={i} cx={(i * 197) % 1080} cy={780 + ((i * 113) % 560)} r={14} fill={DIRT2} />)}
        <g transform={`translate(330 ${1250 + rise})`}><Cube s={170} /></g>
        <g transform="translate(760 1250)" opacity={0.35}><Cube s={262} /></g>
      </svg>
      <div style={{position: 'absolute', left: 190, top: 590, ...lab(60, YEL), opacity: sp(f, 60)}}>~15 m</div>
      <div style={{position: 'absolute', left: 650, top: 590, ...lab(44, '#ffffffaa')}}>mined: 23 m</div>
      {f > 100 && <Pill text="known reserves" x={330} y={1340} at={100} bg={ORG} size={42} />}
      <Huh mood="thinking" x={930} y={300} h={170} at={30} />
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const f = useCurrentFrame();
  const pick = Math.floor(f / 20) % 2;
  const btn = (on: boolean, x: number, bg: string): React.CSSProperties => ({position: 'absolute', left: x, top: 330, width: 400, height: 150, borderRadius: 40, background: bg, boxShadow: `0 ${on ? 4 : 12}px 0 ${INK}`, transform: `translateY(${on ? 8 : 0}px) scale(${sp(f, 0)})`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', fontSize: 60, color: '#fff', textShadow: `0 4px 0 ${INK}`});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 0, right: 0, top: 180, textAlign: 'center', ...lab(64)}}>your share:</div>
      <div style={btn(pick === 0, 90, G2)}>the ounce</div>
      <div style={btn(pick === 1, 590, GREEN)}>the cash</div>
      <div style={{position: 'absolute', left: pick === 0 ? 300 : 800, top: 420, fontSize: 110}}>👆</div>
      <div style={{position: 'absolute', left: 0, top: 420, width: 1080, height: 1030, transform: 'scale(0.78)', transformOrigin: '50% 40%', opacity: f > 40 ? 1 : 0}}>
        <Sequence from={40}><CTA /></Sequence>
      </div>
      {f > 25 && <Pill text="comment below 👇" x={540} y={1360} at={25} bg={PINK} size={46} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: G1},
  size: {C: Size, hue: SKY},
  field: {C: Field, hue: GREEN},
  heavy: {C: Heavy, hue: RED},
  pools: {C: Pools, hue: SKY},
  recent: {C: Recent, hue: PINK},
  where: {C: Where, hue: TEAL},
  share: {C: Share, hue: PURPLE},
  left: {C: Left, hue: ORG},
  cta: {C: Outro, hue: PINK},
};
