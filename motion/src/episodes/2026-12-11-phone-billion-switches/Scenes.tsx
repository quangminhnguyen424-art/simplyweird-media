import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, Easing} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'your phone has 19 billion switches';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const PURP = '#9B5CFF', GREEN = '#5BD17A', GREY = '#3A3A55', SIL = '#C9D3E3', SIL2 = '#8E9AB0', GOLD = '#F2C14E', GOLD2 = '#B8862B', GLASS = '#BFE3FF';
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
// deterministic pseudo-random 0..1
const rnd = (a: number, b: number) => {
  const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453;
  return x - Math.floor(x);
};

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 110, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 10);
  return <div style={{position: 'absolute', top: y, left: 30, right: 30, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const Sub: React.FC<{children: React.ReactNode; y: number; at?: number; size?: number}> = ({children, y, at = 0, size = 52}) => {
  const f = useCurrentFrame();
  const o = interpolate(f, [at, at + 10], [0, 1], clamp);
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: size, color: '#fff', textShadow: OUT, opacity: o, transform: `translateY(${(1 - o) * 30}px)`}}>{children}</div>;
};

/* ---------- props (inside <svg>) ---------- */

/** Generic chip: square body with pins and a die made of tiny cells that blink. Centred, size s. */
const Chip: React.FC<{s?: number; f: number; cells?: number; color?: string; blink?: number}> = ({s = 300, f, cells = 8, color = GREY, blink = 6}) => {
  const h = s / 2;
  const pins = 7;
  const die = s * 0.62;
  const c = die / cells;
  return (
    <g>
      {[0, 1, 2, 3].map((side) => (
        <g key={side} transform={`rotate(${side * 90})`}>
          {Array.from({length: pins}).map((_, i) => {
            const x = -h + (s / (pins + 1)) * (i + 1);
            return <rect key={i} x={x - s * 0.025} y={-h - s * 0.12} width={s * 0.05} height={s * 0.14} rx={3} fill={SIL} stroke={INK} strokeWidth={Math.max(3, s * 0.012)} />;
          })}
        </g>
      ))}
      <rect x={-h} y={-h + s * 0.03} width={s} height={s} rx={s * 0.08} fill={INK} />
      <rect x={-h} y={-h} width={s} height={s} rx={s * 0.08} fill={color} stroke={INK} strokeWidth={Math.max(5, s * 0.025)} />
      <g transform={`translate(${-die / 2} ${-die / 2})`}>
        <rect width={die} height={die} rx={s * 0.03} fill="#1E1E38" />
        {Array.from({length: cells * cells}).map((_, i) => {
          const r = Math.floor(i / cells), q = i % cells;
          const on = rnd(r + Math.floor(f / blink) * 3.1, q) > 0.5;
          return <rect key={i} x={q * c + c * 0.15} y={r * c + c * 0.15} width={c * 0.7} height={c * 0.7} rx={c * 0.15} fill={on ? YEL : '#34345A'} />;
        })}
      </g>
      <circle cx={-h + s * 0.12} cy={-h + s * 0.12} r={s * 0.035} fill={SIL2} />
    </g>
  );
};

/** Generic phone (no brand), centred, 300 x 600 at scale 1. */
const Phone: React.FC<{children?: React.ReactNode}> = ({children}) => (
  <g>
    <rect x={-150} y={-292} width={300} height={600} rx={50} fill={INK} />
    <rect x={-150} y={-300} width={300} height={600} rx={50} fill={GREY} stroke={INK} strokeWidth={10} />
    <rect x={-128} y={-268} width={256} height={536} rx={34} fill="#1E1E38" />
    <rect x={-40} y={-258} width={80} height={18} rx={9} fill={INK} />
    {children}
  </g>
);

/** Glass vacuum tube with a glowing filament. Base at (0,0), about 70 x 170. */
const Tube: React.FC<{glow: number}> = ({glow}) => (
  <g>
    <rect x={-34} y={-30} width={68} height={40} rx={8} fill={GREY} stroke={INK} strokeWidth={6} />
    <path d="M -30 -30 L -30 -120 Q -30 -165 0 -165 Q 30 -165 30 -120 L 30 -30 Z" fill={GLASS} fillOpacity={0.45} stroke={INK} strokeWidth={6} />
    <circle cx={0} cy={-85} r={26} fill={ORG} opacity={0.25 + glow * 0.6} />
    <path d="M -12 -40 L -12 -100 L 12 -100 L 12 -40" fill="none" stroke={glow > 0.5 ? YEL : ORG} strokeWidth={6} strokeLinejoin="round" />
    <path d="M -18 -140 Q -10 -152 4 -150" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** Simple person icon (generic). */
const Person: React.FC<{color?: string}> = ({color = SKY}) => (
  <g>
    <circle cx={0} cy={-34} r={14} fill={color} stroke={INK} strokeWidth={4} />
    <path d="M -18 0 Q -18 -18 0 -18 Q 18 -18 18 0 Z" fill={color} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 112;
  const ph = sp(f, 2, 10);
  const zoom = interpolate(f, [20, 70], [0, 1], {...clamp, easing: ease});
  const bars = interpolate(f, [125, 175], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {!ph2 ? (
        <>
          <Big y={120} size={128} at={10}><Count to={19000000000} at={12} len={70} /></Big>
          <Sub y={290} at={40} size={60}>tiny <Marker at={55} color={PINK}>switches</Marker> in ONE chip</Sub>
        </>
      ) : (
        <Slam words={['MORE', 'THAN', 'PEOPLE']} at={114} y={140} size={120} gap={7} />
      )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!ph2 && (
          <g transform={`translate(540 ${880 + (1 - ph) * 700}) scale(${1 + zoom * 0.25})`}>
            <Phone>
              <g transform={`translate(0 20) scale(${0.5 + zoom * 0.45})`}><Chip s={260} f={f} cells={9} blink={4} /></g>
            </Phone>
          </g>
        )}
        {ph2 && (
          <g>
            {/* people bar */}
            <text x={90} y={560} fontFamily="B8" fontSize={54} fill="#fff">people on Earth</text>
            <rect x={90} y={590} width={900} height={110} rx={24} fill="#ffffff18" />
            <rect x={90} y={590} width={900 * 0.43 * bars} height={110} rx={24} fill={SKY} stroke={INK} strokeWidth={8} />
            {Array.from({length: 6}).map((_, i) => (i * 70 + 60 < 900 * 0.43 * bars ? <g key={i} transform={`translate(${130 + i * 62} 672)`}><Person color={CREAM} /></g> : null))}
            <text x={110 + 900 * 0.43 * bars} y={664} fontFamily="B8" fontSize={56} fill={SKY} opacity={bars}>  8.2 B</text>
            {/* switch bar */}
            <text x={90} y={810} fontFamily="B8" fontSize={54} fill="#fff">switches in your phone</text>
            <rect x={90} y={840} width={900} height={110} rx={24} fill="#ffffff18" />
            <rect x={90} y={840} width={900 * bars} height={110} rx={24} fill={YEL} stroke={INK} strokeWidth={8} />
            <text x={540} y={918} textAnchor="middle" fontFamily="B8" fontSize={64} fill={INK} opacity={bars}>19 B</text>
          </g>
        )}
      </svg>
      {ph2 && <Pill text="more than 2× 🤯" x={340} y={1080} at={160} bg={PINK} size={54} />}
      {ph2 && <Huh mood="shocked" x={830} y={1000} h={300} at={120} />}
    </AbsoluteFill>
  );
};

const Switch: React.FC = () => {
  const f = useCurrentFrame();
  const on = Math.floor((f - 20) / 28) % 2 === 0 && f > 20;
  const flip = sp(f, 20 + Math.floor(Math.max(0, f - 20) / 28) * 28, 12);
  const glow = on ? flip : 1 - flip;
  const ph2 = f > 150;
  const strip = '1011001110100101100111010';
  return (
    <AbsoluteFill>
      <Big y={110} size={100} at={4}>1 transistor = 1 <span style={{color: PINK}}>switch</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* light bulb */}
        <g transform="translate(300 640)">
          <circle r={190} fill={YEL} opacity={glow * 0.25} />
          <path d="M -90 20 Q -120 -40 -100 -90 Q -70 -160 0 -160 Q 70 -160 100 -90 Q 120 -40 90 20 Q 60 50 55 100 L -55 100 Q -60 50 -90 20 Z" fill={glow > 0.5 ? YEL : '#55557A'} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={-55} y={100} width={110} height={60} rx={12} fill={SIL} stroke={INK} strokeWidth={8} />
          <path d="M -30 60 L -15 -20 L 0 40 L 15 -20 L 30 60" fill="none" stroke={glow > 0.5 ? ORG : '#3A3A55'} strokeWidth={7} strokeLinejoin="round" />
        </g>
        {/* wall switch */}
        <g transform="translate(760 640)">
          <rect x={-120} y={-180} width={240} height={360} rx={30} fill={INK} transform="translate(0 10)" />
          <rect x={-120} y={-180} width={240} height={360} rx={30} fill={CREAM} stroke={INK} strokeWidth={10} />
          <rect x={-50} y={-110} width={100} height={220} rx={20} fill="#ddd" stroke={INK} strokeWidth={7} />
          <rect x={-42} y={on ? -100 - 0 * flip : 0} width={84} height={100} rx={16} fill={on ? GREEN : RED} stroke={INK} strokeWidth={7} />
          <text x={0} y={-210} textAnchor="middle" fontFamily="B8" fontSize={110} fill={on ? GREEN : RED}>{on ? '1' : '0'}</text>
        </g>
        <text x={300} y={920} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff">{on ? 'ON' : 'OFF'}</text>
        {/* binary strip */}
        <g opacity={interpolate(f, [150, 165], [0, 1], clamp)}>
          <rect x={40} y={1010} width={1000} height={130} rx={30} fill="#00000055" stroke={YEL} strokeWidth={6} />
          {strip.split('').map((ch, i) => {
            const x = 80 + ((i * 64 - (f - 150) * 5) % 1600 + 1600) % 1600;
            return x < 1010 ? <text key={i} x={x} y={1100} fontFamily="B8" fontSize={72} fill={ch === '1' ? YEL : '#ffffff88'}>{ch}</text> : null;
          })}
        </g>
      </svg>
      {ph2 && <Pill text="all your phone can say 🤷" x={540} y={1260} at={175} bg={TEAL} color={INK} size={48} />}
    </AbsoluteFill>
  );
};

const Speed: React.FC = () => {
  const f = useCurrentFrame();
  const N = 12;
  // the grid flickers, then settles into a smiley "photo"
  const settle = interpolate(f, [110, 150], [0, 1], clamp);
  const smile = (r: number, q: number) => {
    const dx = q - 5.5, dy = r - 5.5;
    const d = Math.sqrt(dx * dx + dy * dy);
    if (d > 5.8) return 0; // outside
    if ((r === 3 || r === 4) && (q === 3 || q === 8)) return 2; // eyes
    if (r === 8 && q >= 3 && q <= 8) return 2; // mouth
    if (r === 7 && (q === 2 || q === 9)) return 2;
    return 1;
  };
  const c = 62;
  return (
    <AbsoluteFill>
      <Big y={110} size={118} at={4}><Count to={1000000000} at={6} len={50} /></Big>
      <Sub y={260} at={30} size={58}>flips <Marker at={40} color={PINK}>every second</Marker></Sub>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${540 - (N * c) / 2} 400)`}>
          <rect x={-20} y={-20} width={N * c + 40} height={N * c + 40} rx={30} fill="#1E1E38" stroke={INK} strokeWidth={10} />
          {Array.from({length: N * N}).map((_, i) => {
            const r = Math.floor(i / N), q = i % N;
            const flick = rnd(r + Math.floor(f / 2) * 1.7, q) > 0.5 ? 1 : 0;
            const s = smile(r, q);
            const target = s === 2 ? INK : s === 1 ? YEL : '#34345A';
            const fill = settle < 1 && rnd(r * 3, q * 5) > settle ? (flick ? YEL : '#34345A') : target;
            return <rect key={i} x={q * c + 5} y={r * c + 5} width={c - 10} height={c - 10} rx={10} fill={fill} />;
          })}
        </g>
      </svg>
      <Pill text="every photo = switches 📸" x={540} y={1260} at={150} bg={ORG} color={INK} size={50} />
    </AbsoluteFill>
  );
};

const Counting: React.FC = () => {
  const f = useCurrentFrame();
  const hand = f * 14;
  const yrs = interpolate(f, [60, 200], [0, 602], {...clamp, easing: Easing.in(Easing.quad)});
  const page = Math.floor(f / 4);
  return (
    <AbsoluteFill>
      <Big y={110} size={88} at={4} color="#fff">count 1 per second...</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* clock */}
        <g transform="translate(300 600)">
          <circle r={190} fill={INK} transform="translate(0 10)" />
          <circle r={190} fill={CREAM} stroke={INK} strokeWidth={12} />
          {Array.from({length: 12}).map((_, i) => (
            <line key={i} x1={0} y1={-160} x2={0} y2={-135} stroke={INK} strokeWidth={8} strokeLinecap="round" transform={`rotate(${i * 30})`} />
          ))}
          <line x1={0} y1={0} x2={0} y2={-140} stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${hand})`} />
          <line x1={0} y1={0} x2={0} y2={-95} stroke={INK} strokeWidth={14} strokeLinecap="round" transform={`rotate(${hand / 12})`} />
          <circle r={16} fill={INK} />
        </g>
        {/* calendar flipping */}
        <g transform="translate(770 600)">
          <rect x={-160} y={-150} width={320} height={320} rx={30} fill={INK} transform="translate(0 10)" />
          <rect x={-160} y={-150} width={320} height={320} rx={30} fill="#fff" stroke={INK} strokeWidth={10} />
          <rect x={-160} y={-150} width={320} height={90} rx={30} fill={RED} stroke={INK} strokeWidth={10} />
          <text x={0} y={-88} textAnchor="middle" fontFamily="B8" fontSize={52} fill="#fff">YEAR</text>
          <text x={0} y={95} textAnchor="middle" fontFamily="B8" fontSize={130} fill={INK}>{Math.round(yrs)}</text>
          <g transform={`translate(0 -60) scale(1 ${Math.abs(Math.cos((f % 4) / 4 * Math.PI))})`} opacity={f > 60 && f < 200 ? 0.5 : 0}>
            <rect x={-150} y={0} width={300} height={200} fill="#eee" />
          </g>
          {page > 0 && null}
        </g>
      </svg>
      <Sub y={880} at={20} size={50}>no sleep · no snacks 🍪❌</Sub>
      <Big y={980} size={120} at={190} color={YEL}>600+ YEARS</Big>
      <Huh mood="thinking" x={880} y={1120} h={260} at={110} />
    </AbsoluteFill>
  );
};

const Tubes: React.FC = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [40, 140], [0, 1], {...clamp, easing: ease});
  const cols = 8, rows = 4;
  const shown = Math.round(grow * cols * rows);
  const weight = sp(f, 150, 8);
  return (
    <AbsoluteFill>
      <Slam words={['BEFORE:', 'TUBES']} at={4} y={110} size={120} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {Array.from({length: cols * rows}).map((_, i) => {
          if (i >= shown) return null;
          const r = Math.floor(i / cols), q = i % cols;
          const s = Math.min(1, (shown - i) / 3);
          return (
            <g key={i} transform={`translate(${120 + q * 120} ${500 + r * 190}) scale(${0.75 * s})`}>
              <Tube glow={0.5 + 0.5 * Math.sin(f / 4 + i)} />
            </g>
          );
        })}
        {/* 30 ton weight dropping */}
        <g transform={`translate(800 ${-300 + weight * 1430})`} opacity={f > 150 ? 1 : 0}>
          <path d="M -150 0 L -110 -170 L 110 -170 L 150 0 Z" fill={INK} transform="translate(0 10)" />
          <path d="M -150 0 L -110 -170 L 110 -170 L 150 0 Z" fill={GREY} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={-40} y={-210} width={80} height={50} rx={20} fill="none" stroke={INK} strokeWidth={14} />
          <text x={0} y={-55} textAnchor="middle" fontFamily="B8" fontSize={70} fill="#fff">30 t</text>
        </g>
      </svg>
      <Big y={300} size={84} at={40} color={ORG}><Count to={18000} at={40} len={100} /> tubes</Big>
      <Pill text="ENIAC · 1946" x={300} y={1300} at={20} bg={ORG} color={INK} size={50} />
    </AbsoluteFill>
  );
};

const First: React.FC = () => {
  const f = useCurrentFrame();
  const slab = sp(f, 30, 10);
  const wedge = sp(f, 70, 9);
  const a1 = interpolate(f, [110, 135], [0, 1], clamp);
  const a2 = interpolate(f, [150, 175], [0, 1], clamp);
  const pulse = 0.6 + 0.4 * Math.sin(f / 5);
  return (
    <AbsoluteFill>
      <Slam words={['1947']} at={2} y={100} size={170} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform="translate(540 760)">
          {/* base */}
          <rect x={-300} y={150} width={600} height={70} rx={14} fill={SIL2} stroke={INK} strokeWidth={9} transform={`scale(${slab})`} />
          {/* germanium slab */}
          <g transform={`translate(0 ${(1 - slab) * 400})`} opacity={slab}>
            <rect x={-200} y={30} width={400} height={120} rx={12} fill={INK} transform="translate(0 8)" />
            <rect x={-200} y={30} width={400} height={120} rx={12} fill="#7A8296" stroke={INK} strokeWidth={9} />
            <path d="M -170 60 L -120 60 M 60 110 L 140 110" stroke="#A9B1C4" strokeWidth={7} strokeLinecap="round" />
          </g>
          {/* plastic wedge with gold foil, pressing down */}
          <g transform={`translate(0 ${(1 - wedge) * -600})`}>
            <path d="M -110 -260 L 110 -260 L 0 30 Z" fill="#C9A0FF" fillOpacity={0.85} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
            <path d="M -95 -230 L -8 26 M 95 -230 L 8 26" stroke={GOLD} strokeWidth={14} strokeLinecap="round" />
            <circle cx={-8} cy={28} r={10} fill={GOLD} stroke={INK} strokeWidth={4} />
            <circle cx={8} cy={28} r={10} fill={GOLD} stroke={INK} strokeWidth={4} />
          </g>
          {/* spark where it touches */}
          {f > 95 && <circle cx={0} cy={30} r={30 * pulse} fill={YEL} opacity={0.5} />}
          <Arrow d="M -420 -40 Q -330 60 -210 90" color={YEL} progress={a1} w={10} />
          <Arrow d="M 420 -200 Q 300 -200 100 -150" color={GOLD} progress={a2} w={10} />
        </g>
      </svg>
      <Pill text="germanium" x={190} y={690} at={110} bg={SIL} color={INK} size={46} />
      <Pill text="2 gold contacts" x={860} y={520} at={150} bg={GOLD} color={INK} size={46} />
      <Pill text="Bell Labs 🔬" x={540} y={1110} at={40} bg={TEAL} color={INK} size={50} />
      <Huh mood="curious" x={170} y={1080} h={250} at={185} />
    </AbsoluteFill>
  );
};

const ChipScene: React.FC = () => {
  const f = useCurrentFrame();
  const hand = sp(f, 4, 11);
  const chip = sp(f, 60, 8);
  return (
    <AbsoluteFill>
      <Slam words={['1971']} at={2} y={100} size={150} />
      <Big y={290} size={96} at={70} color={YEL}><Count to={2300} at={70} len={60} /> transistors</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* finger from below */}
        <g transform={`translate(540 ${1500 - hand * 680})`}>
          <path d="M -150 600 L -150 40 Q -150 -150 0 -150 Q 150 -150 150 40 L 150 600 Z" fill="#F2B48A" stroke={INK} strokeWidth={12} />
          <path d="M -95 -10 Q -95 -110 0 -110 Q 95 -110 95 -10 L 95 70 Q 0 95 -95 70 Z" fill="#FFD9C4" stroke={INK} strokeWidth={8} />
          <path d="M -150 260 Q 0 230 150 260" fill="none" stroke="#C98A63" strokeWidth={8} strokeLinecap="round" />
          {/* chip on the nail */}
          <g transform={`translate(0 -20) scale(${chip}) rotate(${(1 - chip) * 90})`}>
            <Chip s={120} f={f} cells={5} blink={8} />
          </g>
        </g>
      </svg>
      <Pill text="fingernail-sized 💅" x={790} y={720} at={110} bg={PINK} size={46} />
      <Pill text="first microprocessor" x={540} y={1300} at={140} bg={TEAL} color={INK} size={48} />
    </AbsoluteFill>
  );
};

const MathScene: React.FC = () => {
  const f = useCurrentFrame();
  const zoomOut = interpolate(f, [70, 150], [0, 1], {...clamp, easing: ease});
  const line = interpolate(f, [150, 190], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 70, color: '#fff', textShadow: OUT}}>
        2,300 <span style={{color: YEL}}>→</span> 19,000,000,000
      </div>
      <Big y={240} size={150} at={60} color={PINK}>×<Count to={8000000} at={70} len={80} /></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* tiny 1971 square vs giant grid of squares, zooming out */}
        <g transform={`translate(540 760) scale(${1 - zoomOut * 0.85})`}>
          {Array.from({length: 121}).map((_, i) => {
            const r = Math.floor(i / 11) - 5, q = (i % 11) - 5;
            const center = r === 0 && q === 0;
            const o = center ? 1 : zoomOut;
            return <rect key={i} x={q * 180 - 75} y={r * 180 - 75} width={150} height={150} rx={20} fill={center ? YEL : TEAL} stroke={INK} strokeWidth={8} opacity={o} />;
          })}
          <text x={0} y={22} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>1971</text>
        </g>
        {/* timeline */}
        <g opacity={line}>
          <line x1={140} y1={1200} x2={140 + 800 * line} y2={1200} stroke="#fff" strokeWidth={12} strokeLinecap="round" />
          <circle cx={140} cy={1200} r={20} fill={YEL} stroke={INK} strokeWidth={6} />
          <circle cx={140 + 800 * line} cy={1200} r={20} fill={PINK} stroke={INK} strokeWidth={6} />
          <text x={140} y={1290} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff">1971</text>
          <text x={940} y={1290} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff">2023</text>
          <text x={540} y={1170} textAnchor="middle" fontFamily="B8" fontSize={52} fill={YEL}>~50 years</text>
        </g>
      </svg>
      <Huh mood="shocked" x={900} y={420} h={230} at={100} />
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f > 95;
  const big = sp(f, 100, 9);
  const shrink = interpolate(f, [95, 130], [1, 0.45], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {!ph2 ? <Slam words={['NOT', 'THE', 'RECORD']} at={10} y={130} size={130} gap={8} />
        : <Big y={110} size={120} at={100} color={YEL}>2.6 TRILLION</Big>}
      {ph2 && <Sub y={260} at={110} size={54}>on one <Marker at={120} color={PURP}>wafer-sized</Marker> chip</Sub>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* the phone, shrinking off to the side */}
        <g transform={`translate(${ph2 ? 200 : 540} ${ph2 ? 1080 : 780}) scale(${shrink * 0.8})`}>
          <Phone>
            <g transform="translate(0 20) scale(0.6)"><Chip s={260} f={f} cells={7} blink={4} /></g>
          </Phone>
        </g>
        {/* giant wafer-scale chip */}
        {ph2 && (
          <g transform={`translate(600 760) scale(${big}) rotate(${(1 - big) * -40})`}>
            <rect x={-330} y={-322} width={660} height={660} rx={40} fill={INK} />
            <rect x={-330} y={-330} width={660} height={660} rx={40} fill={PURP} stroke={INK} strokeWidth={12} />
            {Array.from({length: 49}).map((_, i) => {
              const r = Math.floor(i / 7), q = i % 7;
              const on = rnd(r + Math.floor(f / 5), q) > 0.45;
              return <rect key={i} x={-300 + q * 86} y={-300 + r * 86} width={74} height={74} rx={10} fill={on ? YEL : '#5A3AA8'} stroke={INK} strokeWidth={4} />;
            })}
          </g>
        )}
      </svg>
      {ph2 && <Pill text="your phone 👇" x={200} y={850} at={130} bg={SKY} color={INK} size={42} />}
      {ph2 && <Huh mood="laughing" x={900} y={1120} h={250} at={150} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: TEAL}, switch: {C: Switch, hue: YEL}, speed: {C: Speed, hue: ORG}, counting: {C: Counting, hue: SKY},
  tubes: {C: Tubes, hue: RED}, first: {C: First, hue: TEAL}, chip: {C: ChipScene, hue: PINK}, math: {C: MathScene, hue: YEL},
  twist: {C: Twist, hue: PURP}, cta: {C: CTA, hue: PINK},
};
