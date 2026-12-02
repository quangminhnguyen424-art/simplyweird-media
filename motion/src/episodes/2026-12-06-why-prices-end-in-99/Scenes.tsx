import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'why do prices end in 99?';
export const segs = timing;

const GREEN = '#3DBE7A', PURPLE = '#9B7BFF', GOLD = '#FFC93C', GREY = '#8A8AA3', BRAIN = '#FF9EBB';

const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});

/* ---------- props ---------- */

/** Price tag pointing left, centred on origin. */
const Tag: React.FC<{text: string; w?: number; h?: number; color?: string; ink?: string; size?: number}> = ({text, w = 420, h = 180, color = CREAM, ink = INK, size}) => {
  const fs = size ?? h * 0.55;
  return (
    <g>
      <path d={`M ${-w / 2} 0 L ${-w / 2 + 70} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2} ${h / 2} L ${-w / 2 + 70} ${h / 2} Z`} fill={color} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <circle cx={-w / 2 + 62} cy={0} r={14} fill={INK} />
      <text x={34} y={fs * 0.36} textAnchor="middle" fontFamily="B8" fontSize={fs} fill={ink}>{text}</text>
    </g>
  );
};

const Brain: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -120 20 Q -150 -60 -80 -95 Q -40 -140 10 -110 Q 70 -140 110 -90 Q 160 -50 130 20 Q 140 80 80 95 Q 20 120 -30 95 Q -110 100 -120 20 Z" fill={BRAIN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M 0 -105 Q -20 -40 10 0 Q 40 50 0 95" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    <path d="M -90 -40 Q -60 -20 -70 20 M 70 -60 Q 50 -20 90 10 M -60 60 Q -30 40 -40 80 M 50 50 Q 80 40 90 70" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Dress on a hanger, origin at hanger hook top. */
const Dress: React.FC<{color?: string; s?: number}> = ({color = PINK, s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M 0 0 Q 0 -30 18 -30 Q 34 -30 32 -14" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    <path d="M 0 0 L -110 50 L 110 50 Z" fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -55 40 L -70 110 Q -40 130 0 130 Q 40 130 70 110 L 55 40 Q 30 70 0 70 Q -30 70 -55 40 Z" fill={color} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -70 110 L -140 330 Q 0 370 140 330 L 70 110 Q 40 130 0 130 Q -40 130 -70 110 Z" fill={color} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -70 140 Q 0 165 70 140" fill="none" stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={100} r={9} fill={CREAM} stroke={INK} strokeWidth={5} />
  </g>
);

/** Old-style cash register. drawer 0..1 slides the drawer out. */
const Register: React.FC<{drawer: number; ring: number}> = ({drawer, ring}) => (
  <g>
    <rect x={-150} y={-40} width={300} height={150} rx={18} fill={GOLD} stroke={INK} strokeWidth={10} />
    <rect x={-110} y={-130} width={220} height={90} rx={12} fill={ORG} stroke={INK} strokeWidth={10} />
    <rect x={-80} y={-115} width={160} height={55} rx={8} fill={INK} />
    <text x={0} y={-74} textAnchor="middle" fontFamily="B8" fontSize={44} fill={YEL}>0.99</text>
    {[0, 1, 2].map((r) => [0, 1, 2, 3].map((c) => <circle key={`${r}${c}`} cx={-90 + c * 60} cy={-5 + r * 40} r={13} fill={CREAM} stroke={INK} strokeWidth={5} />))}
    <rect x={-170 + 0} y={110 + drawer * 40} width={340} height={60} rx={10} fill={ORG} stroke={INK} strokeWidth={10} />
    <rect x={-30} y={130 + drawer * 40} width={60} height={14} rx={7} fill={INK} />
    <g transform={`translate(190 -60) rotate(${Math.sin(ring * 20) * 18 * (ring > 0 && ring < 1 ? 1 : 0)})`}>
      <path d="M -30 20 Q -30 -30 0 -30 Q 30 -30 30 20 Z" fill={YEL} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <circle cx={0} cy={26} r={8} fill={INK} />
    </g>
  </g>
);

const Store: React.FC = () => (
  <g>
    <rect x={-260} y={-120} width={520} height={330} fill={CREAM} stroke={INK} strokeWidth={12} />
    {Array.from({length: 8}).map((_, i) => (
      <path key={i} d={`M ${-280 + i * 70} -120 L ${-210 + i * 70} -120 L ${-210 + i * 70} -50 Q ${-245 + i * 70} -20 ${-280 + i * 70} -50 Z`} fill={i % 2 ? CREAM : RED} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    ))}
    <rect x={-60} y={60} width={120} height={150} fill={SKY} stroke={INK} strokeWidth={10} />
    <rect x={-220} y={40} width={120} height={100} fill={SKY} stroke={INK} strokeWidth={9} />
    <rect x={100} y={40} width={120} height={100} fill={SKY} stroke={INK} strokeWidth={9} />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const swing = Math.sin(f / 10) * 8;
  const t = sp(f, 4, 9);
  const nine = 1 + 0.12 * Math.max(0, Math.sin((f - 40) / 5)) * (f > 40 && f < 90 ? 1 : 0);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={540} y1={0} x2={540} y2={330} stroke={CREAM} strokeWidth={6} />
        <g transform={`translate(540 330) rotate(${swing}) translate(0 220) scale(${1.4 * t})`}>
          <g transform="rotate(90)"><Tag text="" w={430} h={300} color={CREAM} /></g>
        </g>
        <g transform={`translate(540 330) rotate(${swing}) translate(0 270) scale(${t * nine})`}>
          <text x={0} y={45} textAnchor="middle" fontFamily="B8" fontSize={140} fill={INK}>$2.<tspan fill={RED}>99</tspan></text>
        </g>
      </svg>
      {f > 60 && <Pill text="just 1¢ cheaper?" x={540} y={930} at={60} bg={YEL} color={INK} size={60} />}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(160 1000) scale(${0.75 * sp(f, 130, 9)}) rotate(${Math.sin(f / 4) * 5})`}><Brain /></g>
      </svg>
      {f > 145 && <Slam words={['brain', 'says', 'no!']} y={1110} size={96} at={145} gap={5} />}
      <Huh mood="curious" x={930} y={680} h={190} at={120} />
    </AbsoluteFill>
  );
};

const Left: React.FC = () => {
  const f = useCurrentFrame();
  const scan = interpolate(f, [20, 70], [0, 1], {...clamp, easing: ease});
  const focus = interpolate(f, [80, 105], [0, 1], {...clamp, easing: ease});
  const digits = ['$', '2', '.', '9', '9'];
  const xs = [190, 360, 490, 640, 830];
  return (
    <AbsoluteFill>
      <Pill text="we read left → right" x={540} y={220} at={0} bg={SKY} color={INK} size={58} />
      {digits.map((d, i) => {
        const isTwo = i === 1;
        const s = isTwo ? 1 + 0.55 * focus : 1 - 0.25 * focus;
        const op = isTwo ? 1 : 1 - 0.6 * focus;
        const lit = scan * 5 > i;
        return (
          <div key={i} style={{position: 'absolute', left: xs[i] - 120, width: 240, top: 420, textAlign: 'center', ...bigNum(260, isTwo ? YEL : lit ? '#fff' : '#ffffff55'),
            opacity: op, transform: `scale(${s * sp(f, i * 4, 12)})`}}>{d}</div>
        );
      })}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <Arrow d="M 150 790 L 930 790" progress={scan} color={PINK} w={16} />
        <path d={`M ${150 + 780 * scan - 30} 760 L ${150 + 780 * scan} 790 L ${150 + 780 * scan - 30} 820`} fill="none" stroke={PINK} strokeWidth={16} strokeLinecap="round" opacity={scan > 0.05 ? 1 : 0} />
      </svg>
      {f > 120 && (
        <div style={{position: 'absolute', top: 900, width: '100%', textAlign: 'center', ...bigNum(96, '#fff'), transform: `scale(${sp(f, 120, 9)})`}}>
          feels like <Marker at={128} color={PINK}>$2</Marker>
        </div>
      )}
      {f > 165 && (
        <div style={{position: 'absolute', top: 1080, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 80, color: '#ffffffaa', transform: `scale(${sp(f, 165)})`}}>
          <span style={{position: 'relative'}}>not $3
            <span style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 10, background: RED, borderRadius: 5, transformOrigin: 'left', transform: `scaleX(${interpolate(f, [175, 190], [0, 1], clamp)}) rotate(-4deg)`}} />
          </span>
        </div>
      )}
      <Huh mood="explaining" x={920} y={1080} h={190} at={150} />
    </AbsoluteFill>
  );
};

const Study: React.FC = () => {
  const f = useCurrentFrame();
  const row = (y: number, a: string, b: string, at: number, big: boolean) => {
    const p = sp(f, at, 12);
    const q = sp(f, at + 25, 10);
    return (
      <>
        <div style={{position: 'absolute', left: 70, top: y, ...bigNum(96, '#fff'), transform: `scale(${p})`}}>{a}</div>
        <div style={{position: 'absolute', left: 430, top: y + 10, ...bigNum(80, CREAM), opacity: p}}>→</div>
        <div style={{position: 'absolute', left: 560, top: y, ...bigNum(96, big ? YEL : '#fff'), transform: `scale(${q})`}}>{b}</div>
        {f > at + 50 && <Pill text={big ? 'feels WAY cheaper' : 'meh, same-ish'} x={540} y={y + 175} at={at + 50} bg={big ? GREEN : GREY} color={big ? INK : '#fff'} size={50} />}
      </>
    );
  };
  return (
    <AbsoluteFill>
      <Pill text="NYU study · 2005" x={540} y={210} at={0} bg={PURPLE} size={58} />
      {row(340, '$4.00', '$3.99', 20, true)}
      {row(720, '$3.60', '$3.59', 100, false)}
      {f > 175 && <Slam words={['first', 'digit', 'wins']} y={1130} size={92} at={175} gap={5} />}
      <Huh mood="thinking" x={940} y={600} h={170} at={60} />
    </AbsoluteFill>
  );
};

const DressScene: React.FC = () => {
  const f = useCurrentFrame();
  const prices = ['$44', '$49', '$54'];
  const xs = [220, 540, 860];
  return (
    <AbsoluteFill>
      <Pill text="same item, 3 prices" x={540} y={210} at={0} bg={PINK} size={58} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={60} y1={360} x2={1020} y2={360} stroke={CREAM} strokeWidth={12} strokeLinecap="round" />
        {xs.map((x, i) => {
          const d = sp(f, 15 + i * 18, 9);
          const sw = Math.sin((f - i * 10) / 12) * 4;
          return (
            <g key={i} transform={`translate(${x} ${330 + (1 - d) * -500}) rotate(${sw})`}>
              <g transform="translate(0 60)"><Dress s={1.05} color={PINK} /></g>
              <g transform={`translate(0 520) rotate(-8) scale(${sp(f, 80 + i * 20, 9)})`}><Tag text={prices[i]} w={250} h={110} color={i === 1 ? YEL : CREAM} /></g>
            </g>
          );
        })}
      </svg>
      {f > 150 && <Slam words={['which', 'sold', 'most?']} y={1060} size={100} at={150} gap={5} />}
      <Huh mood="curious" x={130} y={1180} h={170} at={160} />
    </AbsoluteFill>
  );
};

const Result: React.FC = () => {
  const f = useCurrentFrame();
  const base = 1060;
  const hs = [300, 470, 300];
  const grow = (i: number) => interpolate(f, [15 + (i === 1 ? 40 : i * 8), 60 + (i === 1 ? 50 : i * 8)], [0, 1], {...clamp, easing: ease});
  const labels = ['$44', '$49', '$54'];
  const xs = [250, 540, 830];
  return (
    <AbsoluteFill>
      <Pill text="sales" x={540} y={210} at={0} bg={GREEN} color={INK} size={58} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={90} y1={base} x2={990} y2={base} stroke="#ffffff88" strokeWidth={8} strokeLinecap="round" />
        {xs.map((x, i) => {
          const h = hs[i] * grow(i);
          return <rect key={i} x={x - 95} y={base - h} width={190} height={h} rx={14} fill={i === 1 ? YEL : SKY} stroke={INK} strokeWidth={9} />;
        })}
        {f > 150 && <Arrow d="M 250 720 Q 540 640 830 720" color={PINK} progress={interpolate(f, [150, 175], [0, 1], clamp)} w={10} />}
      </svg>
      {labels.map((l, i) => (
        <div key={i} style={{position: 'absolute', left: xs[i] - 100, width: 200, top: base + 20, textAlign: 'center', ...bigNum(66, i === 1 ? YEL : '#fff')}}>{l}</div>
      ))}
      {f > 110 && <div style={{position: 'absolute', left: 390, width: 300, top: 420, textAlign: 'center', fontSize: 120, transform: `scale(${sp(f, 110, 8)})`}}>👑</div>}
      {f > 175 && <Pill text="44 ≈ 54 ?!" x={540} y={640} at={175} bg={PINK} size={56} />}
      <div style={{position: 'absolute', top: 1170, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 32, color: CREAM, opacity: 0.75}}>catalog field test (Anderson & Simester) · bars to illustrate</div>
      <Huh mood="shocked" x={130} y={300} h={180} at={120} />
    </AbsoluteFill>
  );
};

const Sale: React.FC = () => {
  const f = useCurrentFrame();
  const bubble = sp(f, 25, 9);
  const shelf = (x: number, label: string, tag: string, at: number, col: string) => (
    <g transform={`translate(${x} 960) scale(${sp(f, at, 10)})`}>
      <rect x={-200} y={60} width={400} height={26} rx={8} fill={CREAM} stroke={INK} strokeWidth={8} />
      <g transform="translate(0 0) rotate(-6)"><Tag text={tag} w={330} h={120} color={col} /></g>
      <text x={0} y={170} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff" stroke={INK} strokeWidth={3} paintOrder="stroke">{label}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 150, top: 300, ...bigNum(330, RED), transform: `scale(${sp(f, 0, 9)}) rotate(${Math.sin(f / 8) * 4}deg)`}}>9</div>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(650 420) scale(${bubble})`}>
          <path d="M -230 -110 L 230 -110 Q 270 -110 270 -70 L 270 70 Q 270 110 230 110 L -120 110 L -200 170 L -180 110 L -230 110 Q -270 110 -270 70 L -270 -70 Q -270 -110 -230 -110 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <text x={0} y={-10} textAnchor="middle" fontFamily="B6" fontSize={52} fill={GREY}>psst...</text>
          <text x={0} y={70} textAnchor="middle" fontFamily="B8" fontSize={92} fill={RED}>SALE!</text>
        </g>
        {f > 100 && shelf(290, 'discounts', '$19.99', 100, YEL)}
        {f > 135 && shelf(790, 'full price', '$20', 135, CREAM)}
      </svg>
      <Huh mood="laughing" x={950} y={1200} h={150} at={150} />
    </AbsoluteFill>
  );
};

const Fancy: React.FC = () => {
  const f = useCurrentFrame();
  const sparkle = (x: number, y: number, k: number) => {
    const s = 0.6 + 0.4 * Math.sin(f / 5 + k);
    return <path key={k} d="M 0 -30 L 8 -8 L 30 0 L 8 8 L 0 30 L -8 8 L -30 0 L -8 -8 Z" fill={YEL} transform={`translate(${x} ${y}) scale(${s})`} />;
  };
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(290 560) scale(${sp(f, 5, 10)})`}>
          <path d="M -150 -100 L 150 -100 L 130 200 L -130 200 Z" fill={INK} stroke={GOLD} strokeWidth={10} strokeLinejoin="round" />
          <path d="M -60 -100 Q -60 -190 0 -190 Q 60 -190 60 -100" fill="none" stroke={GOLD} strokeWidth={12} />
          <g transform="translate(0 60) rotate(-6)"><Tag text="$200" w={270} h={110} color={CREAM} /></g>
        </g>
        {f > 20 && [[150, 380], [450, 400], [420, 760], [140, 720]].map(([x, y], k) => sparkle(x, y, k))}
        <g transform={`translate(790 600) scale(${sp(f, 90, 10)})`}>
          <path d="M -170 -40 L 170 -40 L 140 180 L -140 180 Z" fill={ORG} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          {[-110, -40, 30, 100].map((x, i) => <rect key={i} x={x} y={-80 - (i % 2) * 20} width={56} height={60} rx={8} fill={[SKY, PINK, YEL, TEAL][i]} stroke={INK} strokeWidth={7} transform={`rotate(${(i - 1.5) * 12} ${x + 28} -50)`} />)}
          <g transform="translate(0 70) rotate(5)"><Tag text="$199.99" w={300} h={100} color={YEL} size={56} /></g>
        </g>
      </svg>
      <Pill text="quality ✨" x={290} y={900} at={40} bg={GOLD} color={INK} size={54} />
      {f > 120 && <Pill text="bargain!" x={790} y={900} at={120} bg={ORG} size={54} />}
      <div style={{position: 'absolute', top: 1060, width: '100%', textAlign: 'center', ...bigNum(84, '#fff'), opacity: f > 160 ? 1 : 0, transform: `scale(${sp(f, 160, 9)})`}}>
        round = <Marker at={170} color={PINK}>fancy</Marker>
      </div>
    </AbsoluteFill>
  );
};

const Myth: React.FC = () => {
  const f = useCurrentFrame();
  const drawer = interpolate(f, [30, 45], [0, 1], {...clamp, easing: ease});
  const ring = interpolate(f, [40, 70], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(470 360) scale(${0.85 * sp(f, 0, 10)})`}><Register drawer={drawer} ring={ring} /></g>
        {ring > 0 && ring < 1 && <text x={760} y={230} fontFamily="B8" fontSize={60} fill={YEL} stroke={INK} strokeWidth={4} paintOrder="stroke" transform={`rotate(-10 760 230)`}>ding!</text>}
      </svg>
      <SwapCards before="invented to stop cashiers stealing" after="nice story... but nobody can prove it" label="actually..." at={95} y={600} />
      <Huh mood="thinking" x={940} y={1180} h={160} at={200} />
    </AbsoluteFill>
  );
};

const StoreScene: React.FC = () => {
  const f = useCurrentFrame();
  const flip = interpolate(f, [60, 80], [0, 1], {...clamp, easing: ease});
  const signTxt = flip < 0.5 ? 'SALE!' : 'everyday prices';
  const drop = interpolate(f, [130, 200], [0, 1], {...clamp, easing: ease});
  const X0 = 140, X1 = 940, Y0 = 820, Y1 = 1180;
  const pts = Array.from({length: 21}, (_, i) => {
    const t = i / 20;
    const fall = t < 0.15 ? 0 : (t - 0.15) / 0.85;
    return `${X0 + (X1 - X0) * t} ${Y0 + (Y1 - Y0) * 0.75 * fall + Math.sin(i * 1.7) * 12}`;
  });
  return (
    <AbsoluteFill>
      <Pill text="2012" x={540} y={200} at={0} bg={SKY} color={INK} size={58} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(540 520) scale(${0.85 * sp(f, 5, 10)})`}>
          <Store />
          <g transform={`translate(0 -170) scale(1 ${Math.abs(Math.cos(flip * Math.PI))})`}>
            <rect x={-230} y={-55} width={460} height={110} rx={18} fill={flip < 0.5 ? RED : CREAM} stroke={INK} strokeWidth={10} />
            <text x={0} y={22} textAnchor="middle" fontFamily="B8" fontSize={flip < 0.5 ? 76 : 56} fill={flip < 0.5 ? '#fff' : INK}>{signTxt}</text>
          </g>
        </g>
        {f > 120 && <>
          <line x1={X0} y1={Y1} x2={X1} y2={Y1} stroke="#ffffff66" strokeWidth={6} />
          <Arrow d={'M ' + pts.join(' L ')} color={RED} progress={drop} w={16} />
        </>}
      </svg>
      {f > 150 && <div style={{position: 'absolute', left: 600, top: 690, ...bigNum(120, RED), transform: `scale(${sp(f, 150, 9)})`}}>
        <Count to={25} at={150} len={45} prefix="-" suffix="%" />
      </div>}
      {f > 210 && <Pill text="shoppers wanted deals" x={540} y={1300} at={210} bg={PINK} size={50} />}
      <Huh mood="shocked" x={150} y={1000} h={170} at={170} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG},
  left: {C: Left, hue: SKY},
  study: {C: Study, hue: PURPLE},
  dress: {C: DressScene, hue: PINK},
  result: {C: Result, hue: GREEN},
  sale: {C: Sale, hue: RED},
  fancy: {C: Fancy, hue: GOLD},
  myth: {C: Myth, hue: ORG},
  store: {C: StoreScene, hue: SKY},
  cta: {C: CTA, hue: PINK},
};
