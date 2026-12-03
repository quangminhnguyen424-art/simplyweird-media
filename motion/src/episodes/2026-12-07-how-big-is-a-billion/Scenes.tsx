import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, Easing} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how big is a billion dollars?';
export const segs = timing;

const CASH = '#5BBF6A', CASH2 = '#2F8A45', CASHL = '#BFE8B0', WOOD = '#C98B52', WOOD2 = '#9C6233', STEEL = '#C9D3E3', NIGHT = '#0B0B22';
const OUT = `0 8px 0 ${INK}`;
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const fmt = (n: number) => Math.round(n).toLocaleString('en-US');

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 120, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 10);
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1, whiteSpace: 'nowrap'}}>{children}</div>;
};

/* ---------- props (draw inside <svg>) ---------- */

/** A $100-style bill (no real design), centred on origin, 260 x 110. */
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

/** Side view of a stack of bills: x = centre, bottom = ground y, h = height in px. */
const Stack: React.FC<{x: number; bottom: number; h: number; w?: number; bands?: boolean}> = ({x, bottom, h, w = 150, bands = true}) => {
  const lines = Math.min(60, Math.floor(h / 14));
  return (
    <g>
      <rect x={x - w / 2 + 8} y={bottom - h + 8} width={w} height={h} fill={INK} />
      <rect x={x - w / 2} y={bottom - h} width={w} height={h} fill={CASH} stroke={INK} strokeWidth={Math.max(3, Math.min(8, w / 20))} />
      {h > 40 && Array.from({length: lines}).map((_, i) => (
        <line key={i} x1={x - w / 2 + 4} x2={x + w / 2 - 4} y1={bottom - (i + 0.5) * (h / lines)} y2={bottom - (i + 0.5) * (h / lines)} stroke={CASH2} strokeWidth={2} opacity={0.55} />
      ))}
      {bands && h > 120 && Array.from({length: Math.min(8, Math.floor(h / 120))}).map((_, i) => (
        <rect key={'b' + i} x={x - w / 2} y={bottom - (i + 0.5) * 120 - 12} width={w} height={24} fill={CREAM} stroke={INK} strokeWidth={3} opacity={0.9} />
      ))}
      <rect x={x - w / 2 + 6} y={bottom - h + 4} width={w * 0.18} height={Math.max(0, h - 8)} fill="#fff" opacity={0.18} />
    </g>
  );
};

const Cloud: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} opacity={o}>
    <path d="M -110 30 Q -130 -10 -80 -20 Q -70 -70 -10 -60 Q 30 -95 70 -50 Q 130 -55 120 0 Q 140 30 100 35 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
  </g>
);

/** Simple person, feet at origin, height h px. */
const Person: React.FC<{h: number; color?: string}> = ({h, color = ORG}) => {
  const k = h / 300;
  return (
    <g transform={`scale(${k})`}>
      <circle cx={0} cy={-255} r={42} fill="#F2B48C" stroke={INK} strokeWidth={9} />
      <circle cx={-14} cy={-260} r={6} fill={INK} /><circle cx={14} cy={-260} r={6} fill={INK} />
      <path d="M -50 -200 Q 0 -215 50 -200 L 45 -90 L -45 -90 Z" fill={color} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M -40 -90 L -35 0 M 40 -90 L 35 0" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M -50 -195 L -80 -110 M 50 -195 L 80 -110" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f > 165;
  const grow = interpolate(f, [168, 222], [0, 1], {...clamp, easing: Easing.in(Easing.cubic)});
  const shake = phase2 && f < 230 ? Math.sin(f * 2.3) * 4 * grow : 0;
  const a = sp(f, 4), b = sp(f, 22);
  const mk = interpolate(f, [112, 127], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {!phase2 && <div style={{position: 'absolute', top: 150, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 128, color: '#fff', textShadow: OUT, lineHeight: 1.05}}>
        <div style={{transform: `scale(${a})`}}><span style={{color: TEAL}}>M</span>ILLION</div>
        <div style={{fontSize: 64, color: '#ffffffaa', opacity: b}}>vs</div>
        <div style={{transform: `scale(${b})`}}>
          <span style={{position: 'relative', display: 'inline-block'}}>
            <span style={{position: 'absolute', inset: -6, borderRadius: 20, border: `10px solid ${YEL}`, transform: `scale(${mk})`, opacity: mk}} />
            <span style={{color: PINK}}>B</span>
          </span>ILLION
        </div>
      </div>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={1300} width={1080} height={14} fill="#ffffff40" />
        {/* million: one small cube */}
        <g transform={`translate(0 ${shake})`}>
          <Stack x={260} bottom={1300} h={70 * sp(f, 30)} w={170} bands={false} />
          {f > 40 && <text x={260} y={1215 - 70 * sp(f, 30) + 70} textAnchor="middle" fontFamily="B8" fontSize={48} fill={TEAL} stroke={INK} strokeWidth={2} opacity={sp(f, 40)}>$1M</text>}
          {/* billion: tower shooting up */}
          <Stack x={720} bottom={1300} h={70 * sp(f, 45) + grow * 1500} w={170} />
          {f > 55 && <text x={720} y={1210 - grow * 1500} textAnchor="middle" fontFamily="B8" fontSize={48} fill={PINK} stroke={INK} strokeWidth={2} opacity={sp(f, 55)}>$1B</text>}
        </g>
      </svg>
      {phase2 && <Slam words={['NOT', 'EVEN', 'CLOSE!']} at={166} y={150} size={116} gap={7} />}
      {phase2 && <Huh mood="shocked" x={240} y={830} h={260} at={185} />}
    </AbsoluteFill>
  );
};

const Million: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = sp(f, 3, 12);
  const toGrid = interpolate(f, [55, 80], [0, 1], {...clamp, easing: ease});
  const N = 40;
  const shown = Math.floor(interpolate(f, [70, 140], [0, N], clamp));
  const sc = sp(f, 150);
  const disp = interpolate(f, [165, 185], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Big y={130} size={120} at={60}><Count to={10000} at={70} len={70} /> <span style={{color: '#fff', fontSize: 80}}>bills</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* the hero bill zooms in, then shrinks into the grid */}
        {toGrid < 1 && <g transform={`translate(540 ${640 - toGrid * 200}) scale(${(2.6 - 2.2 * toGrid) * zoom})`} opacity={1 - toGrid}>
          <Bill rot={-4 + Math.sin(f / 9) * 2} />
        </g>}
        {Array.from({length: shown}).map((_, i) => {
          const c = i % 5, r = Math.floor(i / 5);
          const s = sp(f, 70 + (i / N) * 70, 9);
          return <g key={i} transform={`translate(${170 + c * 185} ${380 + r * 70})`}><Bill s={0.6 * s} rot={(i % 3 - 1) * 4} /></g>;
        })}
        {/* kitchen scale with one bill */}
        <g transform={`translate(540 1180) scale(${sc})`}>
          <rect x={-200} y={-20} width={400} height={150} rx={30} fill={STEEL} stroke={INK} strokeWidth={10} />
          <rect x={-240} y={-50} width={480} height={36} rx={14} fill="#E8EDF6" stroke={INK} strokeWidth={9} />
          <rect x={-110} y={20} width={220} height={80} rx={12} fill={INK} />
          <text x={0} y={82} textAnchor="middle" fontFamily="B8" fontSize={64} fill={YEL}>{disp < 1 ? (disp * 1).toFixed(1) : '1.0'} g</text>
          <g transform={`translate(0 ${-90 - (1 - sp(f, 160)) * 200})`}><Bill s={0.9} rot={-3} /></g>
        </g>
      </svg>
      <Pill text="1 gram each 🪶" x={540} y={1360} at={185} bg={PINK} size={46} />
    </AbsoluteFill>
  );
};

const Counter: React.FC = () => {
  const f = useCurrentFrame();
  const G = 1310, PPI = 11; // px per inch
  const top = G - 36 * PPI;
  const hIn = interpolate(f, [20, 110], [0, 43.7], {...clamp, easing: ease});
  const c = sp(f, 0, 12);
  return (
    <AbsoluteFill>
      <Big y={130} size={124} at={5}>≈ <Count to={22} at={10} len={40} /> <span style={{color: '#fff', fontSize: 84}}>pounds</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={G} width={1080} height={14} fill="#ffffff40" />
        {/* kitchen counter */}
        <g transform={`translate(0 ${(1 - c) * 400})`}>
          <rect x={90} y={top + 30} width={440} height={G - top - 30} fill={WOOD} stroke={INK} strokeWidth={9} />
          <rect x={115} y={top + 60} width={185} height={G - top - 90} rx={10} fill={WOOD2} stroke={INK} strokeWidth={7} />
          <rect x={320} y={top + 60} width={185} height={G - top - 90} rx={10} fill={WOOD2} stroke={INK} strokeWidth={7} />
          <circle cx={280} cy={top + 200} r={9} fill={INK} /><circle cx={340} cy={top + 200} r={9} fill={INK} />
          <rect x={70} y={top} width={480} height={34} rx={8} fill={CREAM} stroke={INK} strokeWidth={9} />
          {/* a mug for scale */}
          <g transform={`translate(160 ${top - 4})`}>
            <rect x={-30} y={-70} width={60} height={70} rx={10} fill={SKY} stroke={INK} strokeWidth={7} />
            <path d="M 30 -55 Q 55 -50 50 -25 Q 45 -12 30 -15" fill="none" stroke={INK} strokeWidth={7} />
          </g>
        </g>
        {/* the million stack */}
        <Stack x={700} bottom={G} h={hIn * PPI} w={200} />
        {/* ruler */}
        <g opacity={interpolate(f, [30, 50], [0, 1], clamp)}>
          <rect x={860} y={G - 50 * PPI} width={70} height={50 * PPI} fill={YEL} stroke={INK} strokeWidth={7} />
          {Array.from({length: 51}).map((_, i) => (
            <line key={i} x1={860} x2={860 + (i % 12 === 0 ? 50 : i % 6 === 0 ? 34 : 18)} y1={G - i * PPI} y2={G - i * PPI} stroke={INK} strokeWidth={i % 12 === 0 ? 5 : 3} />
          ))}
          {[1, 2, 3, 4].map((ft) => <text key={ft} x={1000} y={G - ft * 12 * PPI + 14} textAnchor="middle" fontFamily="B8" fontSize={38} fill="#fff">{ft} ft</text>)}
        </g>
        {/* counter-height dashed line */}
        <line x1={70} x2={850} y1={top} y2={top} stroke={TEAL} strokeWidth={6} strokeDasharray="16 12" opacity={interpolate(f, [110, 125], [0, 1], clamp)} />
        {f > 120 && <text x={700} y={G - hIn * PPI - 24} textAnchor="middle" fontFamily="B8" fontSize={52} fill={YEL} stroke={INK} strokeWidth={2}>44 in</text>}
      </svg>
      <Huh mood="laughing" x={330} y={top - 260} h={240} at={60} />
      <Pill text="$1,000,000 💵" x={700} y={G - 43.7 * PPI - 150} at={135} bg={TEAL} color={INK} size={44} />
    </AbsoluteFill>
  );
};

const Billion: React.FC = () => {
  const f = useCurrentFrame();
  const G = 1310;
  const t = interpolate(f, [15, 175], [0, 1], {...clamp, easing: Easing.inOut(Easing.quad)});
  const ft = 3.64 * Math.pow(1000, t);
  const ppf = Math.min(100, 900 / ft); // px per foot, camera zooms out
  const h = ft * ppf;
  const personH = 6 * ppf;
  const clouds: [number, number, number][] = [[200, 600, 0.9], [880, 1500, 1.1], [260, 2300, 1], [860, 3100, 0.8]];
  return (
    <AbsoluteFill>
      <Big y={130} size={118} at={5}>{fmt(ft)} <span style={{color: '#fff', fontSize: 80}}>feet</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {clouds.map(([x, alt, s], i) => {
          const y = G - alt * ppf;
          return y > 300 && y < 1250 ? <Cloud key={i} x={x} y={y} s={s} o={interpolate(y, [300, 400], [0, 1], clamp)} /> : null;
        })}
        <rect x={0} y={G} width={1080} height={110} fill="#2E6B3A" />
        <rect x={0} y={G} width={1080} height={14} fill={INK} />
        <Stack x={540} bottom={G} h={h} w={Math.max(26, 200 * Math.min(1, ppf / 60) + 26)} />
        {personH > 4 && <g transform={`translate(${Math.min(840, 540 + 100 + personH * 0.25)} ${G})`}><Person h={personH} /></g>}
        {personH <= 4 && <g opacity={interpolate(f, [120, 135], [0, 1], clamp)}>
          <line x1={760} x2={700} y1={G - 70} y2={G - 8} stroke="#fff" strokeWidth={5} />
          <text x={770} y={G - 80} fontFamily="B8" fontSize={40} fill="#fff">you're here</text>
        </g>}
        <text x={540} y={G - h - 30} textAnchor="middle" fontFamily="B8" fontSize={50} fill={PINK} stroke={INK} strokeWidth={2} opacity={interpolate(personH, [150, 300], [1, 0], clamp)}>$1,000,000,000</text>
      </svg>
      <Pill text="still $100 bills 💵" x={540} y={1380} at={30} bg={PINK} size={42} />
    </AbsoluteFill>
  );
};

const Tower: React.FC = () => {
  const f = useCurrentFrame();
  const G = 1300, PPF = 0.25; // px per foot
  const burj = interpolate(f, [5, 50], [0, 1], {...clamp, easing: ease});
  const cash = interpolate(f, [40, 100], [0, 1], {...clamp, easing: ease});
  const ph2 = f > 130;
  const drop = sp(f, 140, 8);
  const bh = 2717 * PPF * burj, ch = 3600 * PPF * cash;
  return (
    <AbsoluteFill>
      {!ph2 ? <Big y={130} size={104} at={5}>taller than <Marker at={60} color={PINK}><span style={{color: '#fff'}}>the Burj</span></Marker></Big>
        : <Slam words={['≈', '10', 'TONS']} at={132} y={130} size={130} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={0} y={G} width={1080} height={14} fill="#ffffff40" />
        {/* tapered tower silhouette (generic) */}
        <g>
          {[[0, 1, 150], [0.35, 0.62, 110], [0.62, 0.82, 70], [0.82, 0.93, 38], [0.93, 1, 10]].map(([a, b, w], i) => {
            const y0 = G - bh * a, y1 = G - bh * b;
            return <rect key={i} x={330 - w / 2} y={y1} width={w} height={Math.max(0, y0 - y1)} fill={SKY} stroke={INK} strokeWidth={7} />;
          })}
          {burj > 0.9 && Array.from({length: 14}).map((_, i) => <rect key={i} x={300} y={G - 40 - i * 34} width={60} height={10} rx={4} fill="#ffffff66" />)}
          <text x={330} y={G - bh - 30} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff" stroke={INK} strokeWidth={2} opacity={burj}>2,717 ft</text>
        </g>
        <Stack x={720} bottom={G} h={ch} w={150} />
        <text x={720} y={G - ch - 30} textAnchor="middle" fontFamily="B8" fontSize={48} fill={YEL} stroke={INK} strokeWidth={2} opacity={cash}>~3,600 ft</text>
        {/* weight drops in */}
        {ph2 && <g transform={`translate(930 ${G - 120 - (1 - drop) * 900})`}>
          <path d="M -90 120 L -60 0 L 60 0 L 90 120 Z" fill="#555B6E" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={-26} y={-34} width={52} height={40} rx={14} fill="none" stroke={INK} strokeWidth={12} />
          <text x={0} y={88} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff">10 t</text>
        </g>}
      </svg>
      <Pill text="tallest building on Earth 🏙️" x={330} y={1370} at={30} bg={SKY} color={INK} size={38} />
    </AbsoluteFill>
  );
};

const Countup: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 190], [0, 1], clamp);
  const n = 1e6 * Math.pow(t, 2.4);
  const days = 11.5 * t;
  const c = sp(f, 0, 12);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 140, width: '100%', textAlign: 'center', transform: `scale(${c})`}}>
        <div style={{display: 'inline-block', background: INK, border: `10px solid ${STEEL}`, borderRadius: 28, padding: '10px 40px', fontFamily: 'B8', fontSize: 120, color: TEAL, boxShadow: OUT, letterSpacing: 4}}>
          ${fmt(n)}
        </div>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* clock with fast hand */}
        <g transform={`translate(300 700) scale(${c})`}>
          <circle r={190} fill={INK} transform="translate(0 10)" />
          <circle r={190} fill={CREAM} stroke={INK} strokeWidth={10} />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-160} x2={0} y2={-135} stroke={INK} strokeWidth={8} transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-140} stroke={RED} strokeWidth={9} strokeLinecap="round" transform={`rotate(${f * 24})`} />
          <line x1={0} y1={0} x2={0} y2={-95} stroke={INK} strokeWidth={12} strokeLinecap="round" transform={`rotate(${f * 2})`} />
          <circle r={14} fill={RED} stroke={INK} strokeWidth={5} />
        </g>
        {/* day calendar squares */}
        {Array.from({length: 12}).map((_, i) => {
          const c2 = i % 3, r = Math.floor(i / 3);
          const fill = Math.max(0, Math.min(1, days - i));
          return (
            <g key={i} transform={`translate(${620 + c2 * 130} ${520 + r * 130})`}>
              <rect x={0} y={0} width={110} height={110} rx={16} fill="#ffffff18" stroke="#fff" strokeWidth={5} />
              <rect x={0} y={110 - 110 * fill} width={110} height={110 * fill} rx={16} fill={i === 11 ? ORG : PINK} />
              <text x={55} y={72} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff">{i + 1}</text>
            </g>
          );
        })}
        <text x={815} y={1080} textAnchor="middle" fontFamily="B8" fontSize={50} fill="#fff">days</text>
      </svg>
      {f > 175 && <Slam words={['11½', 'DAYS']} at={176} y={1150} size={110} gap={6} />}
      {f <= 175 && <Pill text="1 dollar every second ⏱️" x={540} y={1220} at={40} bg={TEAL} color={INK} size={44} />}
      <Huh mood="thinking" x={150} y={960} h={210} at={60} />
    </AbsoluteFill>
  );
};

const Years: React.FC = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [10, 120], [0, 1], {...clamp, easing: ease});
  const yrs = 31.67 * t;
  const L = 120, R = 960, Y = 560;
  const items: [string, string, number][] = [['sleep', '😴', 100], ['snacks', '🍕', 118], ['bathroom', '🚽', 136]];
  return (
    <AbsoluteFill>
      <Big y={130} size={120} at={5}><Count to={31} at={10} len={110} /> <span style={{color: '#fff', fontSize: 76}}>years</span></Big>
      <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 58, color: '#fff', textShadow: OUT, opacity: interpolate(f, [100, 115], [0, 1], clamp)}}>
        + <Marker at={110} color={PINK}>8 months</Marker>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={L} y={Y} width={R - L} height={40} rx={20} fill="#ffffff18" />
        <rect x={L} y={Y} width={(R - L) * t} height={40} rx={20} fill={ORG} stroke={INK} strokeWidth={5} />
        {[0, 10, 20, 30].map((v) => (
          <g key={v}>
            <line x1={L + (v / 31.67) * (R - L)} x2={L + (v / 31.67) * (R - L)} y1={Y - 14} y2={Y + 54} stroke="#fff" strokeWidth={5} />
            <text x={L + (v / 31.67) * (R - L)} y={Y + 104} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">{v}</text>
          </g>
        ))}
        <g transform={`translate(${L + (R - L) * t} ${Y + 20})`}><circle r={30} fill={YEL} stroke={INK} strokeWidth={7} /></g>
        {/* tiny calendar pages flying off */}
        {Array.from({length: 8}).map((_, i) => {
          const st = 10 + i * 13;
          const p = interpolate(f, [st, st + 30], [0, 1], clamp);
          if (p <= 0 || p >= 1) return null;
          return (
            <g key={i} transform={`translate(${L + (R - L) * ((st - 10) / 110) + p * 120} ${Y - 60 - p * 220}) rotate(${p * 160})`} opacity={1 - p}>
              <rect x={-36} y={-40} width={72} height={80} rx={8} fill={CREAM} stroke={INK} strokeWidth={5} />
              <rect x={-36} y={-40} width={72} height={22} rx={8} fill={RED} />
            </g>
          );
        })}
      </svg>
      {items.map(([w, e, at], i) => {
        const s = sp(f, at, 9);
        const x = sp(f, at + 12, 8);
        return (
          <div key={w} style={{position: 'absolute', left: 90 + i * 310, top: 860, width: 280, height: 260, background: CREAM, borderRadius: 32, boxShadow: OUT, transform: `scale(${s}) rotate(${(i - 1) * 4}deg)`, textAlign: 'center', fontFamily: 'B8'}}>
            <div style={{fontSize: 120, marginTop: 20}}>{e}</div>
            <div style={{fontSize: 44, color: INK}}>{w}</div>
            <div style={{position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 240, color: RED, transform: `scale(${x})`, opacity: x > 0.05 ? 1 : 0, textShadow: `0 6px 0 ${INK}`}}>✕</div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Space: React.FC = () => {
  const f = useCurrentFrame();
  const G = 1330, PPM = 12.5; // px per mile
  const mi = interpolate(f, [20, 180], [0, 69], {...clamp, easing: Easing.inOut(Easing.quad)});
  const h = mi * PPM;
  const K = G - 62 * PPM;
  const past = mi > 62;
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(180deg, ${NIGHT} 0%, ${NIGHT} 38%, #23407a00 75%)`, opacity: 0.85}} />
      <Big y={130} size={120} at={5} color={past ? PINK : YEL}>{Math.round(mi)} <span style={{color: '#fff', fontSize: 80}}>miles</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {Array.from({length: 30}).map((_, i) => (
          <circle key={i} cx={(i * 137) % 1080} cy={300 + ((i * 71) % 330)} r={2 + (i % 3)} fill="#fff" opacity={0.4 + 0.4 * Math.sin(f / 8 + i)} />
        ))}
        {/* earth curve */}
        <path d={`M -200 ${G + 120} Q 540 ${G - 70} 1280 ${G + 120} L 1280 1420 L -200 1420 Z`} fill="#2F6FD6" stroke={INK} strokeWidth={10} />
        <path d={`M 120 ${G + 40} Q 300 ${G - 30} 460 ${G + 10} L 470 1420 L 100 1420 Z`} fill="#3BB273" stroke={INK} strokeWidth={8} />
        {/* edge of space line */}
        <line x1={0} x2={1080} y1={K} y2={K} stroke={TEAL} strokeWidth={6} strokeDasharray="18 14" opacity={sp(f, 15)} />
        <text x={60} y={K - 18} fontFamily="B8" fontSize={40} fill={TEAL} opacity={sp(f, 15)}>edge of space ~62 mi</text>
        {/* altitude ticks */}
        {[20, 40].map((m) => <g key={m}><line x1={1000} x2={1060} y1={G - m * PPM} y2={G - m * PPM} stroke="#ffffff88" strokeWidth={4} /><text x={990} y={G - m * PPM + 12} textAnchor="end" fontFamily="B8" fontSize={34} fill="#ffffff99">{m} mi</text></g>)}
        {/* the $1-bill stack: a thin green ribbon */}
        <Stack x={600} bottom={G - 10} h={h} w={34} bands={false} />
        {f > 30 && <g transform={`translate(600 ${G - 10 - h - 50})`}><Bill s={0.55} label="1" rot={Math.sin(f / 6) * 8} /></g>}
        {/* a satellite drifting by */}
        <g transform={`translate(${-100 + f * 5} ${420}) rotate(20)`}>
          <rect x={-22} y={-22} width={44} height={44} fill={STEEL} stroke={INK} strokeWidth={5} />
          <rect x={-90} y={-14} width={60} height={28} fill={SKY} stroke={INK} strokeWidth={5} />
          <rect x={30} y={-14} width={60} height={28} fill={SKY} stroke={INK} strokeWidth={5} />
        </g>
      </svg>
      {past && <Pill text="past the edge! 🚀" x={820} y={K + 90} at={160} bg={PINK} size={46} />}
      <Pill text="1,000,000,000 × $1" x={300} y={1230} at={25} bg={CASH} color={INK} size={40} />
      <Huh mood="shocked" x={820} y={1110} h={210} at={150} />
    </AbsoluteFill>
  );
};

const Trillion: React.FC = () => {
  const f = useCurrentFrame();
  const L = 110, R = 970;
  const PX = (R - L) / 31700;
  const w1 = interpolate(f, [30, 60], [0, 1], {...clamp, easing: ease});
  const w2 = interpolate(f, [60, 170], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={130} size={118} at={5}><Count to={31700} at={60} len={110} /> <span style={{color: '#fff', fontSize: 76}}>years</span></Big>
      <div style={{position: 'absolute', top: 270, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 50, color: '#fff', textShadow: OUT}}>to count to <Marker at={20} color={PINK}>a trillion</Marker></div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* writing bar */}
        <text x={L} y={520} fontFamily="B8" fontSize={46} fill="#fff" opacity={w1}>humans writing ✍️</text>
        <rect x={L} y={550} width={5200 * PX * w1} height={90} rx={18} fill={TEAL} stroke={INK} strokeWidth={6} />
        <text x={L + 5200 * PX + 24} y={612} fontFamily="B8" fontSize={46} fill={TEAL} opacity={w1}>~5,000 yrs</text>
        {/* clay tablet */}
        <g transform={`translate(840 590) rotate(8) scale(${sp(f, 40)})`}>
          <rect x={-70} y={-90} width={140} height={180} rx={24} fill="#C9A27A" stroke={INK} strokeWidth={8} />
          {Array.from({length: 5}).map((_, i) => <path key={i} d={`M -45 ${-55 + i * 28} l 14 8 l 14 -8 l 14 8 l 14 -8 l 14 8`} fill="none" stroke={WOOD2} strokeWidth={5} />)}
        </g>
        {/* counting bar */}
        <text x={L} y={800} fontFamily="B8" fontSize={46} fill="#fff" opacity={w2 > 0 ? 1 : 0}>counting to a trillion ⏱️</text>
        <rect x={L} y={830} width={(R - L) * w2} height={90} rx={18} fill={ORG} stroke={INK} strokeWidth={6} />
        {/* 6 writing-length ticks inside the counting bar */}
        {Array.from({length: 6}).map((_, i) => {
          const x = L + (i + 1) * 5200 * PX;
          return x < L + (R - L) * w2 ? <line key={i} x1={x} x2={x} y1={840} y2={910} stroke={INK} strokeWidth={5} opacity={0.6} /> : null;
        })}
      </svg>
      <Slam words={['6×', 'LONGER!']} at={175} y={1050} size={120} gap={6} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: CASH}, million: {C: Million, hue: TEAL}, counter: {C: Counter, hue: ORG}, billion: {C: Billion, hue: SKY},
  tower: {C: Tower, hue: PINK}, count: {C: Countup, hue: YEL}, years: {C: Years, hue: ORG}, space: {C: Space, hue: '#5b6cff'},
  trillion: {C: Trillion, hue: RED}, cta: {C: CTA, hue: PINK},
};
