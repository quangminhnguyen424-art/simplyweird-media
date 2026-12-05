import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '5 things way older than you think';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const PURPLE = '#9b5cff', SAND = '#E8B860', SAND2 = '#C99440', BROWN = '#7A4E2D', BROWN2 = '#5A3820', LEAF = '#3BB273', LEAF2 = '#2A8A57',
  STONE = '#D9C7A0', STONE2 = '#B9A27A', TEMPLE = '#C9A27A', TEMPLE2 = '#A98258', GREY = '#8597AB', GREY2 = '#6B7C90', GREEN = '#5FAE5B', GREEN2 = '#3F8A40',
  STEG = '#D98A3F', BRASS = '#E0A93B', BRASS2 = '#B07A1E', WOOD = '#9A6234', SKIN = '#C98B5E', ICE = '#DDEFFF', WATER = '#2F6FC9';

const N5 = 5;
const svg = (children: React.ReactNode, h = 1420) => <svg width={1080} height={h} style={{position: 'absolute', top: 0}}>{children}</svg>;
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lerp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {...clamp, easing: ease});

const Tag: React.FC<{t: string; x: number; y: number; at: number; bg?: string; color?: string; size?: number}> = ({t, x, y, at, bg = '#fff', color = INK, size = 44}) => (
  <Pill text={t} x={x} y={y} at={at} bg={bg} color={color} size={size} />
);

const Stamp: React.FC<{t: string; at: number; y: number; color?: string; size?: number; rot?: number}> = ({t, at, y, color = YEL, size = 88, rot = -6}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, 8);
  return (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', transform: `scale(${2 - s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 2)}}>
      <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: size, color, border: `10px solid ${color}`, borderRadius: 26, padding: '0 34px', background: '#14142Bdd', whiteSpace: 'nowrap'}}>{t}</span>
    </div>
  );
};

/** Big number label in HTML (counts up). */
const BigCount: React.FC<{to: number; at: number; x: number; y: number; suffix?: string; prefix?: string; color?: string; size?: number}> = ({to, at, x, y, suffix = '', prefix = '', color = '#fff', size = 64}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s})`, fontFamily: 'B8', fontSize: size, color, textShadow: OUT, whiteSpace: 'nowrap'}}>
      <Count to={to} at={at} len={30} prefix={prefix} suffix={suffix} />
    </div>
  );
};

/* ---------- drawings (flat vector, thick ink outline) ---------- */

/** Stepped pyramid that builds row by row. Origin = bottom centre, 400 wide, 250 tall. */
const Pyramid: React.FC<{p?: number}> = ({p = 1}) => (
  <g>
    {[0, 1, 2, 3, 4].map((i) => {
      const k = Math.max(0, Math.min(1, p * 5 - i));
      if (k <= 0) return null;
      const w0 = 400 - i * 80, w1 = w0 - 80, y0 = -i * 50;
      return (
        <g key={i} transform={`translate(0 ${(1 - k) * -70})`} opacity={k}>
          <polygon points={`${-w0 / 2},${y0} ${w0 / 2},${y0} ${w1 / 2},${y0 - 50} ${-w1 / 2},${y0 - 50}`} fill={i % 2 ? SAND2 : SAND} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {w1 > 60 && [-1, 0, 1].map((j) => <line key={j} x1={j * (w1 / 4) + (i % 2) * 20} y1={y0 - 8} x2={j * (w1 / 4) + (i % 2) * 20} y2={y0 - 42} stroke={INK} strokeWidth={5} />)}
        </g>
      );
    })}
  </g>
);

/** Generic Egyptian queen, front view. Origin = face centre. */
const Queen: React.FC<{f: number}> = ({f}) => {
  const blink = Math.abs(Math.sin(f / 37)) > 0.97 ? 2 : 10;
  return (
    <g>
      <path d="M -80 -60 Q -90 -150 0 -152 Q 90 -150 82 -60 L 92 80 L -92 80 Z" fill="#1E1E2E" stroke={INK} strokeWidth={8} />
      <path d="M -82 70 L -82 80 M 82 70 L 82 80" stroke="#fff" strokeWidth={0} />
      <ellipse cx={0} cy={-10} rx={60} ry={74} fill={SKIN} stroke={INK} strokeWidth={8} />
      <path d="M -64 -40 Q 0 -110 64 -40 L 66 -76 Q 0 -150 -66 -76 Z" fill="#1E1E2E" />
      <rect x={-74} y={-90} width={148} height={16} rx={7} fill={YEL} stroke={INK} strokeWidth={5} />
      <circle cx={0} cy={-98} r={14} fill={TEAL} stroke={INK} strokeWidth={5} />
      {[-24, 24].map((x, i) => (
        <g key={i}>
          <ellipse cx={x} cy={-14} rx={11} ry={blink} fill={INK} />
          <path d={`M ${x - 16} -14 L ${x + (x < 0 ? -26 : 26)} -20`} stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
      ))}
      <path d="M -14 30 Q 0 40 14 30" fill="none" stroke="#8a2a3a" strokeWidth={6} strokeLinecap="round" />
      <path d="M -80 82 Q 0 140 80 82" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
      <path d="M -80 82 Q 0 140 80 82" fill="none" stroke={YEL} strokeWidth={16} strokeLinecap="round" strokeDasharray="22 10" />
    </g>
  );
};

/** Moon with a little flag. Origin = moon centre, r 70. */
const Moon: React.FC = () => (
  <g>
    <line x1={20} y1={-66} x2={20} y2={-140} stroke={INK} strokeWidth={7} />
    <rect x={20} y={-140} width={52} height={32} fill="#fff" stroke={INK} strokeWidth={5} />
    <circle r={70} fill="#D9D9E3" stroke={INK} strokeWidth={9} />
    <circle cx={-25} cy={-15} r={16} fill="#B9B9C9" />
    <circle cx={22} cy={22} r={11} fill="#B9B9C9" />
    <circle cx={-10} cy={35} r={7} fill="#B9B9C9" />
  </g>
);

const Rocket: React.FC<{f: number}> = ({f}) => (
  <g>
    <path d={`M -14 60 L 0 ${95 + Math.sin(f * 2) * 12} L 14 60 Z`} fill={ORG} />
    <path d="M -22 30 L -40 64 L -14 56 Z M 22 30 L 40 64 L 14 56 Z" fill={RED} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    <rect x={-22} y={-40} width={44} height={100} rx={18} fill="#fff" stroke={INK} strokeWidth={7} />
    <path d="M -22 -30 Q 0 -90 22 -30 Z" fill={RED} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={0} cy={0} r={10} fill={SKY} stroke={INK} strokeWidth={5} />
  </g>
);

/** Woolly mammoth facing left. Origin = body centre. walk 0..1 swings the legs. */
const Mammoth: React.FC<{f: number; walk?: number}> = ({f, walk = 0}) => {
  const sw = Math.sin(f / 4) * walk * 16;
  const tr = Math.sin(f / 14) * 10;
  return (
    <g>
      {[[-80, 1], [-30, -1], [60, 1], [105, -1]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${sw * s} ${x} 50)`}>
          <rect x={x - 24} y={40} width={48} height={110} rx={18} fill={i % 2 ? BROWN2 : BROWN} stroke={INK} strokeWidth={9} />
        </g>
      ))}
      <path d="M 150 -20 Q 190 10 178 58" stroke={INK} strokeWidth={10} fill="none" strokeLinecap="round" />
      <path d="M -120 -40 Q -110 -130 10 -125 Q 140 -120 160 -10 Q 165 80 90 92 L -90 92 Q -140 80 -120 -40 Z" fill={BROWN} stroke={INK} strokeWidth={10} />
      {Array.from({length: 7}).map((_, i) => <path key={i} d={`M ${-85 + i * 30} 84 l -6 22`} stroke={BROWN2} strokeWidth={8} strokeLinecap="round" />)}
      {Array.from({length: 4}).map((_, i) => <path key={'b' + i} d={`M ${-40 + i * 45} -95 q 10 -14 20 0`} stroke={BROWN2} strokeWidth={6} fill="none" strokeLinecap="round" />)}
      <circle cx={-140} cy={-118} r={42} fill={BROWN} stroke={INK} strokeWidth={10} />
      <ellipse cx={-150} cy={-50} rx={72} ry={80} fill={BROWN} stroke={INK} strokeWidth={10} />
      <ellipse cx={-108} cy={-48} rx={26} ry={34} fill={BROWN2} stroke={INK} strokeWidth={7} />
      <path d={`M -196 -20 Q -226 60 ${-206 + tr} 140 Q ${-196 + tr} 166 ${-176 + tr} 150`} fill="none" stroke={INK} strokeWidth={38} strokeLinecap="round" />
      <path d={`M -196 -20 Q -226 60 ${-206 + tr} 140 Q ${-196 + tr} 166 ${-176 + tr} 150`} fill="none" stroke={BROWN} strokeWidth={22} strokeLinecap="round" />
      <path d="M -180 8 Q -265 60 -240 -30" fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" />
      <path d="M -180 8 Q -265 60 -240 -30" fill="none" stroke={CREAM} strokeWidth={12} strokeLinecap="round" />
      <circle cx={-172} cy={-68} r={9} fill={INK} />
    </g>
  );
};

/** Old university building (generic). Origin = bottom centre. */
const College: React.FC = () => (
  <g>
    <rect x={-45} y={-390} width={90} height={150} fill={STONE2} stroke={INK} strokeWidth={9} />
    <path d="M -56 -390 L 0 -490 L 56 -390 Z" fill={STONE} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <circle cx={0} cy={-330} r={24} fill={CREAM} stroke={INK} strokeWidth={6} />
    <path d="M 0 -330 L 0 -346 M 0 -330 L 12 -330" stroke={INK} strokeWidth={4} />
    {Array.from({length: 6}).map((_, i) => <rect key={i} x={-170 + i * 62} y={-285} width={34} height={30} fill={STONE} stroke={INK} strokeWidth={7} />)}
    <rect x={-170} y={-260} width={340} height={260} fill={STONE} stroke={INK} strokeWidth={10} />
    {[-110, 110].map((x) => <path key={x} d={`M ${x - 26} -110 L ${x - 26} -175 Q ${x} -212 ${x + 26} -175 L ${x + 26} -110 Z`} fill={SKY} stroke={INK} strokeWidth={7} />)}
    <path d="M -34 0 L -34 -90 Q 0 -135 34 -90 L 34 0 Z" fill={BROWN} stroke={INK} strokeWidth={8} />
  </g>
);

/** Stepped temple (generic Mesoamerican). Origin = bottom centre. */
const Temple: React.FC = () => (
  <g>
    {[0, 1, 2, 3].map((i) => {
      const w = 400 - i * 80;
      return <rect key={i} x={-w / 2} y={-60 * (i + 1)} width={w} height={60} fill={i % 2 ? TEMPLE2 : TEMPLE} stroke={INK} strokeWidth={9} />;
    })}
    <rect x={-36} y={-240} width={72} height={240} fill="#8E6A45" stroke={INK} strokeWidth={7} />
    {Array.from({length: 7}).map((_, i) => <line key={i} x1={-36} y1={-30 - i * 30} x2={36} y2={-30 - i * 30} stroke={INK} strokeWidth={4} />)}
    <rect x={-70} y={-330} width={140} height={90} fill={RED} stroke={INK} strokeWidth={9} />
    <rect x={-70} y={-330} width={140} height={22} fill={TEAL} stroke={INK} strokeWidth={6} />
    <rect x={-22} y={-290} width={44} height={50} fill={INK} />
  </g>
);

const Cap: React.FC = () => (
  <g>
    <rect x={-24} y={0} width={48} height={24} fill="#2C2C54" stroke="#fff" strokeWidth={3} />
    <path d="M -56 0 L 0 -24 L 56 0 L 0 24 Z" fill="#2C2C54" stroke="#fff" strokeWidth={4} strokeLinejoin="round" />
    <path d="M 0 0 L 40 10 L 40 40" fill="none" stroke={YEL} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/** Fax machine. Origin = centre. p 0..1 = paper coming out. */
const Fax: React.FC<{p?: number}> = ({p = 0}) => (
  <g>
    <g>
      <rect x={-95} y={40} width={190} height={20 + 170 * p} fill="#fff" stroke={INK} strokeWidth={6} />
      {Array.from({length: 6}).map((_, i) => (60 + i * 26 < 40 + 170 * p ? <path key={i} d={`M -70 ${70 + i * 26} l 30 -8 l 30 8 l 30 -8 l 30 8 l 20 -6`} fill="none" stroke={INK} strokeWidth={4} /> : null))}
    </g>
    <path d="M -110 -72 L -84 -150 L 84 -150 L 110 -72 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={-175} y={-80} width={350} height={140} rx={24} fill="#E6E1D3" stroke={INK} strokeWidth={10} />
    <rect x={-140} y={-52} width={150} height={56} rx={8} fill="#5E8C6A" stroke={INK} strokeWidth={6} />
    {[0, 1, 2].map((r) => [0, 1, 2].map((c) => <rect key={r + '' + c} x={50 + c * 34} y={-58 + r * 30} width={24} height={20} rx={5} fill={c === 2 && r === 2 ? PINK : '#fff'} stroke={INK} strokeWidth={4} />))}
    <rect x={-110} y={30} width={220} height={14} rx={7} fill={INK} />
  </g>
);

/** Brass candlestick telephone. Origin = centre. ring = shake angle. */
const Phone: React.FC<{ring?: number}> = ({ring = 0}) => (
  <g transform={`rotate(${ring})`}>
    <path d="M 70 40 Q 110 140 60 150" fill="none" stroke={INK} strokeWidth={6} />
    <ellipse cx={0} cy={150} rx={92} ry={28} fill={BRASS} stroke={INK} strokeWidth={8} />
    <rect x={-17} y={-95} width={34} height={245} fill={BRASS2} stroke={INK} strokeWidth={8} />
    <rect x={-22} y={20} width={44} height={14} fill={BRASS} stroke={INK} strokeWidth={5} />
    <path d="M -54 -158 L 54 -158 L 24 -95 L -24 -95 Z" fill={BRASS} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M 17 -45 L 72 -62" stroke={INK} strokeWidth={12} strokeLinecap="round" />
    <g transform={`translate(78 -60) rotate(${ring * 2})`}>
      <rect x={-18} y={0} width={36} height={95} rx={14} fill={BRASS2} stroke={INK} strokeWidth={8} />
      <ellipse cx={0} cy={98} rx={30} ry={14} fill={BRASS} stroke={INK} strokeWidth={7} />
    </g>
  </g>
);

/** Pendulum clock. Origin = centre. */
const PClock: React.FC<{f: number}> = ({f}) => (
  <g>
    <path d="M -90 -200 Q 0 -290 90 -200 Z" fill={WOOD} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <rect x={-90} y={-200} width={180} height={400} rx={18} fill={WOOD} stroke={INK} strokeWidth={10} />
    <circle cx={0} cy={-110} r={68} fill={CREAM} stroke={INK} strokeWidth={8} />
    {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-170} x2={0} y2={-160} stroke={INK} strokeWidth={4} transform={`rotate(${i * 30} 0 -110)`} />)}
    <line x1={0} y1={-110} x2={0} y2={-160} stroke={INK} strokeWidth={6} strokeLinecap="round" transform={`rotate(${f * 6} 0 -110)`} />
    <line x1={0} y1={-110} x2={0} y2={-142} stroke={RED} strokeWidth={8} strokeLinecap="round" transform={`rotate(${f * 0.5} 0 -110)`} />
    <rect x={-58} y={-25} width={116} height={200} rx={10} fill="#3A2A1A" stroke={INK} strokeWidth={7} />
    <g transform={`rotate(${Math.sin(f / 9) * 18} 0 -20)`}>
      <line x1={0} y1={-20} x2={0} y2={130} stroke={YEL} strokeWidth={6} />
      <circle cx={0} cy={135} r={24} fill={YEL} stroke={INK} strokeWidth={6} />
    </g>
  </g>
);

/** Shark facing right. Origin = centre. */
const Shark: React.FC<{f: number}> = ({f}) => {
  const t = Math.sin(f / 4) * 12;
  return (
    <g>
      <path d={`M -150 0 L -232 ${-78 + t} L -205 0 L -232 ${62 + t} Z`} fill={GREY} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M -30 -50 L 10 -132 L 52 -46 Z" fill={GREY} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <path d="M 20 30 L -10 98 L 72 36 Z" fill={GREY2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M -170 0 Q -60 -76 90 -52 Q 180 -32 202 6 Q 160 52 60 56 Q -80 62 -170 0 Z" fill={GREY} stroke={INK} strokeWidth={10} />
      <path d="M -120 16 Q 0 50 182 14 Q 150 46 60 50 Q -60 56 -120 16 Z" fill="#EEF3F6" />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${68 + i * 14} -22 q -7 20 0 40`} stroke={INK} strokeWidth={5} fill="none" />)}
      <circle cx={142} cy={-14} r={9} fill={INK} />
      <path d="M 150 26 Q 170 31 186 19" stroke={INK} strokeWidth={5} fill="none" strokeLinecap="round" />
    </g>
  );
};

/** Tree growing. Origin = ground point. g = trunk 0..1, c = canopy 0..1. */
const Tree: React.FC<{g: number; c: number}> = ({g, c}) => (
  <g>
    <rect x={-22} y={-190 * g} width={44} height={190 * g} fill={BROWN} stroke={INK} strokeWidth={8} />
    <g transform={`translate(0 -190) scale(${c})`}>
      {[[-62, -10, 66], [62, -10, 66], [0, -78, 82], [0, 12, 64]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={LEAF} stroke={INK} strokeWidth={9} />)}
      {[[-62, -10, 56], [62, -10, 56], [0, -78, 72], [0, 12, 54]].map(([x, y, r], i) => <circle key={'i' + i} cx={x} cy={y} r={r} fill={LEAF} />)}
      <circle cx={-30} cy={-70} r={18} fill={LEAF2} />
      <circle cx={40} cy={-20} r={14} fill={LEAF2} />
    </g>
  </g>
);

/** T. rex facing left. Origin = body centre. */
const TRex: React.FC<{f: number}> = ({f}) => {
  const jaw = Math.max(0, Math.sin(f / 9)) * 10;
  return (
    <g>
      <path d="M 60 -30 Q 200 -50 270 6 Q 180 12 60 40 Z" fill={GREEN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      {[[50, 1], [-5, -1]].map(([x, s], i) => (
        <g key={i} transform={`rotate(${Math.sin(f / 8) * 4 * s} ${x} 30)`}>
          <path d={`M ${x} 30 L ${x + 16} 140 L ${x - 26} 150`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${x} 30 L ${x + 16} 140 L ${x - 26} 150`} fill="none" stroke={i ? GREEN2 : GREEN} strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <ellipse cx={0} cy={0} rx={112} ry={72} fill={GREEN} stroke={INK} strokeWidth={10} transform="rotate(-15)" />
      <ellipse cx={-20} cy={22} rx={70} ry={34} fill="#9ED18F" transform="rotate(-15)" />
      <path d="M -70 -36 L -100 -118 Q -190 -150 -232 -104 L -232 -74 Q -170 -64 -140 -56 L -82 -6 Z" fill={GREEN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <g transform={`rotate(${jaw} -150 -60)`}>
        <path d="M -228 -66 L -150 -58 L -152 -40 L -222 -50 Z" fill={GREEN2} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      </g>
      {[-220, -205, -190, -175].map((x) => <path key={x} d={`M ${x} -73 l 6 10 l 6 -10`} fill="#fff" stroke={INK} strokeWidth={3} />)}
      <circle cx={-150} cy={-110} r={9} fill={INK} />
      <path d="M -80 0 L -108 24 L -120 16" fill="none" stroke={INK} strokeWidth={13} strokeLinecap="round" strokeLinejoin="round" />
      <path d="M -80 0 L -108 24 L -120 16" fill="none" stroke={GREEN} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Stegosaurus facing left. Origin = body centre. */
const Stego: React.FC<{f: number}> = ({f}) => (
  <g>
    {[-90, -50, -10, 30, 70, 110].map((x, i) => {
      const h = 60 + 30 * Math.sin((i / 5) * Math.PI);
      const y = -62 - 18 * Math.sin((i / 5) * Math.PI);
      return <polygon key={x} points={`${x - 26},${y + 16} ${x},${y - h} ${x + 26},${y + 16}`} fill={i % 2 ? YEL : ORG} stroke={INK} strokeWidth={8} strokeLinejoin="round" />;
    })}
    <path d="M 150 0 Q 230 10 280 -10" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
    <path d="M 150 0 Q 230 10 280 -10" fill="none" stroke={STEG} strokeWidth={20} strokeLinecap="round" />
    {[[250, -14, 268, -60], [270, -12, 300, -50]].map(([a, b, c, d], i) => <path key={i} d={`M ${a - 8} ${b} L ${c} ${d} L ${a + 8} ${b}`} fill="#fff" stroke={INK} strokeWidth={5} strokeLinejoin="round" />)}
    {[-90, -40, 60, 110].map((x, i) => <rect key={x} x={x - 20} y={30} width={40} height={85} rx={14} fill={i % 2 ? '#B56E2E' : STEG} stroke={INK} strokeWidth={8} />)}
    <path d="M -140 10 Q -100 -92 40 -82 Q 150 -72 182 10 Q 120 62 -100 56 Z" fill={STEG} stroke={INK} strokeWidth={10} />
    <path d="M -138 6 L -176 18 L -162 50 L -108 46 Z" fill={STEG} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <ellipse cx={-190} cy={34} rx={44} ry={24} fill={STEG} stroke={INK} strokeWidth={8} />
    <circle cx={-198} cy={26} r={6} fill={INK} />
  </g>
);

/** A person (you) with a phone. Origin = feet centre. */
const You: React.FC<{f: number}> = ({f}) => (
  <g>
    <rect x={-34} y={-90} width={28} height={90} rx={10} fill="#3A4A7A" stroke={INK} strokeWidth={7} />
    <rect x={6} y={-90} width={28} height={90} rx={10} fill="#3A4A7A" stroke={INK} strokeWidth={7} />
    <rect x={-48} y={-210} width={96} height={130} rx={30} fill={TEAL} stroke={INK} strokeWidth={8} />
    <path d="M 40 -180 Q 70 -150 50 -128" fill="none" stroke={INK} strokeWidth={18} strokeLinecap="round" />
    <path d="M 40 -180 Q 70 -150 50 -128" fill="none" stroke={TEAL} strokeWidth={8} strokeLinecap="round" />
    <rect x={34} y={-168} width={34} height={56} rx={7} fill={INK} stroke="#fff" strokeWidth={3} transform={`rotate(${-10 + Math.sin(f / 10) * 4} 50 -140)`} />
    <circle cx={0} cy={-252} r={46} fill={SKIN} stroke={INK} strokeWidth={8} />
    <path d="M -46 -258 Q -40 -310 0 -302 Q 44 -310 46 -258 Q 20 -280 -46 -258 Z" fill="#2B1B12" />
    <circle cx={-15} cy={-250} r={6} fill={INK} />
    <circle cx={17} cy={-250} r={6} fill={INK} />
    <path d="M -14 -228 Q 0 -218 14 -228" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
  </g>
);

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const s = sp(f, 2, 10);
  const speed = interpolate(f, [0, 110], [4, 40], clamp);
  const shake = f > 118 ? Math.sin(f * 1.7) * 5 : 0;
  const pages = [{y: '2026', at: 28, dx: -360, dy: -260}, {y: '1843', at: 50, dx: 360, dy: -230}, {y: '1096', at: 72, dx: -380, dy: 330}, {y: '2500 BC', at: 94, dx: 360, dy: 340}];
  return (
    <AbsoluteFill>
      {svg(<>
        <g transform={`translate(${540 + shake} 780) scale(${s})`}>
          <circle r={240} fill={CREAM} stroke={INK} strokeWidth={14} />
          <circle r={240} fill="none" stroke={PINK} strokeWidth={10} strokeDasharray="1 0" opacity={0.0} />
          {Array.from({length: 12}).map((_, i) => <line key={i} x1={0} y1={-215} x2={0} y2={i % 3 ? -195 : -175} stroke={INK} strokeWidth={i % 3 ? 7 : 12} strokeLinecap="round" transform={`rotate(${i * 30})`} />)}
          <line x1={0} y1={0} x2={0} y2={-120} stroke={INK} strokeWidth={16} strokeLinecap="round" transform={`rotate(${-f * speed * 0.15})`} />
          <line x1={0} y1={0} x2={0} y2={-180} stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${-f * speed})`} />
          <circle r={18} fill={INK} />
          <path d="M -150 -270 A 300 300 0 0 0 -290 -90" fill="none" stroke={YEL} strokeWidth={14} strokeLinecap="round" />
          <path d="M -300 -120 L -290 -86 L -258 -104" fill="none" stroke={YEL} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      </>)}
      {pages.map((p, i) => {
        if (f < p.at) return null;
        const k = lerp(f, p.at, p.at + 22);
        const fade = 1 - lerp(f, p.at + 30, p.at + 44);
        return (
          <div key={i} style={{position: 'absolute', left: 540 + p.dx * k, top: 780 + p.dy * k, transform: `translate(-50%,-50%) rotate(${(i % 2 ? 1 : -1) * 14 * k}deg) scale(${0.4 + 0.6 * k})`, opacity: fade,
            width: 300, background: '#fff', borderRadius: 18, boxShadow: OUT, overflow: 'hidden', textAlign: 'center'}}>
            <div style={{background: RED, height: 40}} />
            <div style={{fontFamily: 'B8', fontSize: 66, color: INK, padding: '6px 0'}}>{p.y}</div>
          </div>
        );
      })}
      <Slam words={['WAY', 'OLDER']} at={6} y={250} size={140} />
      <Huh mood="shocked" x={860} y={1080} h={250} at={128} />
      <Tag t="timeline.exe stopped" x={360} y={1300} at={140} bg={RED} color="#fff" size={46} />
    </AbsoluteFill>
  );
};

const CleoScene: React.FC = () => {
  const f = useCurrentFrame();
  const line = lerp(f, 6, 36);
  const xP = 140, xC = 590, xM = 950, LY = 1010;
  const rocket = lerp(f, 78, 112);
  return (
    <AbsoluteFill>
      <Counter n={1} of={N5} color={YEL} />
      <Tag t="cleopatra" x={540} y={260} at={4} bg={YEL} color={INK} size={58} />
      {svg(<>
        <line x1={70} y1={LY} x2={70 + 940 * line} y2={LY} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        {[xP, xC, xM].map((x, i) => (f > 20 + i * 10 ? <circle key={i} cx={x} cy={LY} r={14} fill={[SAND, PINK, SKY][i]} stroke={INK} strokeWidth={6} /> : null))}
        <g transform={`translate(${xC} 790) scale(${1.15 * sp(f, 24, 10)})`}><Queen f={f} /></g>
        <g transform={`translate(${xM} 850) scale(${0.9 * sp(f, 76, 10)})`}><Moon /></g>
        {f > 76 && rocket < 1 && <g transform={`translate(${1100 - 150 * rocket} ${1250 - 420 * rocket}) rotate(-20) scale(0.8)`}><Rocket f={f} /></g>}
        <g transform={`translate(${xP} 930) scale(0.56)`}><Pyramid p={lerp(f, 128, 172)} /></g>
        <path d={`M ${xP} 1110 L ${xP} 1130 L ${xC - 8} 1130 L ${xC - 8} 1110`} fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lerp(f, 165, 192)} />
        <path d={`M ${xC + 8} 1110 L ${xC + 8} 1130 L ${xM} 1130 L ${xM} 1110`} fill="none" stroke={TEAL} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lerp(f, 188, 212)} />
      </>)}
      <Tag t="30 BC" x={xC} y={1066} at={34} bg={PINK} color="#fff" size={40} />
      <Tag t="1969" x={xM - 20} y={1066} at={86} bg={SKY} color={INK} size={40} />
      <Tag t="~2500 BC" x={170} y={1066} at={140} bg={SAND} color={INK} size={40} />
      <BigCount to={2500} at={172} x={(xP + xC) / 2} y={1200} prefix="~" suffix=" yrs" color={RED} size={60} />
      <BigCount to={2000} at={196} x={(xC + xM) / 2} y={1200} prefix="~" suffix=" yrs" color={TEAL} size={60} />
      <Stamp t="ALREADY ANCIENT" at={214} y={400} size={76} color={YEL} />
    </AbsoluteFill>
  );
};

const MammothScene: React.FC = () => {
  const f = useCurrentFrame();
  const walkIn = lerp(f, 12, 95);
  const mx = -260 + walkIn * 640;
  const walking = f > 12 && f < 95 ? 1 : 0.15;
  return (
    <AbsoluteFill>
      <Counter n={2} of={N5} color={ORG} />
      <Tag t="woolly mammoth" x={540} y={260} at={4} bg={ORG} color={INK} size={58} />
      {svg(<>
        <circle cx={880} cy={430} r={50} fill={YEL} opacity={lerp(f, 100, 120)} />
        <rect x={0} y={760} width={1080} height={70} fill={SAND} opacity={0.85} />
        <g transform="translate(540 790) scale(0.88)"><Pyramid p={lerp(f, 105, 170)} /></g>
        <line x1={40} y1={850} x2={1040} y2={850} stroke="#fff" strokeWidth={6} strokeDasharray="22 16" opacity={0.7} />
        <rect x={0} y={1290} width={1080} height={130} fill={WATER} opacity={0.7} />
        <ellipse cx={520} cy={1300} rx={560} ry={70} fill={ICE} stroke={INK} strokeWidth={8} />
        {Array.from({length: 18}).map((_, i) => {
          const x = (i * 137) % 1080, y = 880 + ((i * 71 + f * (1.5 + (i % 3))) % 520);
          return <circle key={i} cx={x} cy={y} r={5 + (i % 3) * 2} fill="#fff" opacity={0.85} />;
        })}
        <g transform={`translate(${mx} 1125) scale(-0.9 0.9)`}><Mammoth f={f} walk={walking} /></g>
      </>)}
      <Tag t="Egypt" x={190} y={470} at={108} bg={SAND} color={INK} size={48} />
      <Tag t="Arctic island" x={800} y={1010} at={176} bg={ICE} color={INK} size={46} />
      <Stamp t="SAME TIME!" at={150} y={790} size={70} color={YEL} rot={-4} />
      {f > 240 && (
        <div style={{position: 'absolute', left: 790, top: 1368, transform: `translate(-50%,-50%) scale(${sp(f, 240, 10)})`, background: CREAM, borderRadius: 24, padding: '6px 26px', boxShadow: OUT,
          fontFamily: 'B8', fontSize: 50, color: INK, whiteSpace: 'nowrap'}}>
          until ~<Count to={4000} at={240} len={30} /> yrs ago
        </div>
      )}
    </AbsoluteFill>
  );
};

const OxfordScene: React.FC = () => {
  const f = useCurrentFrame();
  const up1 = lerp(f, 14, 40);
  const up2 = lerp(f, 168, 194);
  const caps = [{dx: -150, at: 50}, {dx: 20, at: 62}, {dx: 150, at: 74}];
  return (
    <AbsoluteFill>
      <Counter n={3} of={N5} color={TEAL} />
      <Tag t="oxford vs the aztecs" x={540} y={260} at={4} bg={TEAL} color={INK} size={54} />
      {svg(<>
        <defs><clipPath id="ground"><rect x={0} y={0} width={1080} height={1100} /></clipPath></defs>
        <rect x={0} y={1100} width={1080} height={16} fill="#fff" opacity={0.6} />
        <g clipPath="url(#ground)">
          <g transform={`translate(290 ${1100 + (1 - up1) * 520}) scale(0.82)`}><College /></g>
          <g transform={`translate(810 ${1100 + (1 - up2) * 420}) scale(0.78)`}><Temple /></g>
        </g>
        {caps.map((c, i) => {
          const t = f - c.at;
          if (t < 0 || t > 70) return null;
          const k = t / 70;
          return <g key={i} transform={`translate(${290 + c.dx * k} ${760 - 520 * k + 560 * k * k}) rotate(${t * 9}) scale(1.1)`} opacity={1 - lerp(f, c.at + 55, c.at + 70)}><Cap /></g>;
        })}
        <path d="M 290 600 L 810 600" fill="none" stroke={YEL} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lerp(f, 108, 150)} />
        {f > 150 && <path d="M 785 580 L 815 600 L 785 620" fill="none" stroke={YEL} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />}
      </>)}
      <BigCount to={200} at={112} x={550} y={530} suffix="+ years" color={YEL} size={72} />
      <Tag t="classes by 1096" x={290} y={1175} at={36} bg={CREAM} color={INK} size={42} />
      <Tag t="capital ~1325" x={810} y={1175} at={186} bg={ORG} color={INK} size={42} />
      <Huh mood="laughing" x={160} y={1220} h={170} at={60} />
    </AbsoluteFill>
  );
};

const FaxScene: React.FC = () => {
  const f = useCurrentFrame();
  const ring = f > 72 && f < 116 ? Math.sin(f * 2.2) * 6 : 0;
  return (
    <AbsoluteFill>
      <Counter n={4} of={N5} color={SKY} />
      <Tag t="fax vs telephone" x={540} y={260} at={4} bg={SKY} color={INK} size={56} />
      {svg(<>
        <g transform={`translate(280 690) scale(${0.95 * sp(f, 24, 10)})`}><Fax p={lerp(f, 34, 110)} /></g>
        <g transform={`translate(810 660) scale(${0.95 * sp(f, 68, 10)})`}><Phone ring={ring} /></g>
        {f > 72 && f < 116 && [0, 1].map((i) => <path key={i} d={`M ${720 - i * 24} ${480 - i * 18} q -20 20 0 40`} fill="none" stroke={YEL} strokeWidth={7} strokeLinecap="round" />)}
        <g transform={`translate(540 1100) scale(${0.85 * sp(f, 132, 10)})`}><PClock f={f} /></g>
      </>)}
      <Tag t="older!" x={280} y={430} at={48} bg={YEL} color={INK} size={52} />
      <Tag t="clockmaker" x={540} y={1340} at={140} bg={CREAM} color={INK} size={44} />
      {f > 192 && (
        <div style={{position: 'absolute', left: 250, top: 1000, transform: `translate(-50%,-50%) scale(${sp(f, 192, 8)}) rotate(-5deg)`, fontFamily: 'B8', fontSize: 110, color: YEL, textShadow: OUT}}>1843</div>
      )}
      {f > 240 && (
        <div style={{position: 'absolute', left: 840, top: 1000, transform: `translate(-50%,-50%) scale(${sp(f, 240, 8)}) rotate(4deg)`, fontFamily: 'B8', fontSize: 80, color: '#fff', textShadow: OUT, textAlign: 'center', lineHeight: 1}}>
          1876<div style={{fontSize: 40, color: PINK}}>decades later</div>
        </div>
      )}
      <Huh mood="thinking" x={120} y={1180} h={180} at={150} />
    </AbsoluteFill>
  );
};

const SharkScene: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 45;
  const sx = 540 + Math.sin(t) * 260;
  const dir = Math.cos(t) >= 0 ? 1 : -1;
  const grow = lerp(f, 220, 250), canopy = sp(f, 246, 9);
  return (
    <AbsoluteFill>
      <Counter n={5} of={N5} color={PINK} />
      <Tag t="sharks vs trees" x={540} y={260} at={4} bg={PINK} color="#fff" size={56} />
      {svg(<>
        <rect x={0} y={740} width={1080} height={40} fill="#7A5A3A" stroke={INK} strokeWidth={8} />
        {[120, 260, 430, 610].map((x, i) => <ellipse key={x} cx={x} cy={738} rx={26 + (i % 2) * 10} ry={14} fill={LEAF2} stroke={INK} strokeWidth={5} />)}
        <rect x={0} y={790} width={1080} height={630} fill={WATER} opacity={0.75} />
        <path d={`M 0 790 ${Array.from({length: 12}).map((_, i) => `Q ${i * 90 + 45} ${790 + Math.sin(f / 8 + i) * 12} ${(i + 1) * 90} 790`).join(' ')}`} fill="none" stroke="#7FB2FF" strokeWidth={8} />
        {Array.from({length: 8}).map((_, i) => <circle key={i} cx={(i * 151 + 60) % 1080} cy={1380 - ((f * 2 + i * 90) % 560)} r={6 + (i % 3) * 3} fill="none" stroke="#fff" strokeWidth={3} opacity={0.6} />)}
        <g transform={`translate(${sx} ${1080 + Math.sin(f / 10) * 14}) scale(${dir * 0.95} 0.95)`}><Shark f={f} /></g>
        {f > 220 && <g transform="translate(880 742)"><Tree g={grow} c={canopy} /></g>}
      </>)}
      {f > 96 && (
        <div style={{position: 'absolute', left: 430, top: 440, transform: `translate(-50%,-50%) scale(${sp(f, 96, 10)})`, background: CREAM, borderRadius: 26, padding: '8px 30px', boxShadow: OUT,
          fontFamily: 'B8', fontSize: 56, color: INK, whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.05}}>
          🦈 <Count to={400} at={96} len={40} />M+ years
        </div>
      )}
      {f < 246 && <Tag t="no trees yet" x={300} y={630} at={150} bg="#fff" color={INK} size={42} />}
      <Tag t="first trees ~385M" x={330} y={630} at={250} bg={LEAF} color="#fff" size={42} />
    </AbsoluteFill>
  );
};

const TrexScene: React.FC = () => {
  const f = useCurrentFrame();
  const slamOut = 1 - lerp(f, 52, 66);
  const xS = 180, xT = 600, xY = 950, LY = 1030;
  const pulse = f > 236 ? 1 + 0.05 * Math.sin(f / 3) : 1;
  return (
    <AbsoluteFill>
      <div style={{opacity: slamOut}}><Slam words={['IT', 'GETS', 'WEIRDER']} at={0} y={330} size={120} /></div>
      {svg(<>
        <line x1={70} y1={LY} x2={70 + 950 * lerp(f, 40, 70)} y2={LY} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        <g transform={`translate(${xT} 860) scale(${0.62 * sp(f, 58, 10)})`}><TRex f={f} /></g>
        <g transform={`translate(${xY} ${LY - 10}) scale(${0.72 * sp(f, 96, 10)})`}><You f={f} /></g>
        <g transform={`translate(${xS} 900) scale(${0.55 * sp(f, 126, 10)})`}><Stego f={f} /></g>
        <g transform={`translate(${(xS + xT) / 2} 1125) scale(${pulse})`}>
          <path d={`M ${xS - (xS + xT) / 2} -20 L ${xS - (xS + xT) / 2} 0 L ${xT - (xS + xT) / 2 - 10} 0 L ${xT - (xS + xT) / 2 - 10} -20`} fill="none" stroke={RED} strokeWidth={f > 236 ? 18 : 12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lerp(f, 170, 198)} />
        </g>
        <path d={`M ${xT + 10} 1105 L ${xT + 10} 1125 L ${xY} 1125 L ${xY} 1105`} fill="none" stroke={TEAL} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lerp(f, 196, 222)} />
      </>)}
      <Tag t="150M yrs ago" x={190} y={1076} at={130} bg={STEG} color={INK} size={36} />
      <Tag t="66M yrs ago" x={xT} y={1076} at={64} bg={GREEN} color={INK} size={36} />
      <Tag t="now" x={xY} y={1076} at={100} bg={TEAL} color={INK} size={36} />
      <BigCount to={83} at={196} x={(xS + xT) / 2} y={1200} prefix="~" suffix="M yrs" color={RED} size={60} />
      <BigCount to={66} at={220} x={(xT + xY) / 2} y={1200} prefix="~" suffix="M yrs" color={TEAL} size={60} />
      <Stamp t="BIGGER GAP!" at={238} y={420} size={86} color={RED} />
    </AbsoluteFill>
  );
};

const WhyScene: React.FC = () => {
  const f = useCurrentFrame();
  const burst = lerp(f, 118, 150);
  const boxS = sp(f, 0, 10) * (1 - lerp(f, 118, 134));
  const items = [
    {el: (ff: number) => <g transform="scale(0.4)"><Shark f={ff} /></g>, ox: -90, at: 8, tx: 130},
    {el: (ff: number) => <g transform="scale(0.32)"><TRex f={ff} /></g>, ox: 60, at: 22, tx: 340},
    {el: (ff: number) => <g transform="scale(0.32)"><Mammoth f={ff} /></g>, ox: -30, at: 36, tx: 560},
    {el: () => <g transform="translate(0 40) scale(0.3)"><Pyramid /></g>, ox: 100, at: 50, tx: 760},
    {el: (ff: number) => <g transform="scale(0.42)"><Queen f={ff} /></g>, ox: 10, at: 64, tx: 950},
  ];
  return (
    <AbsoluteFill>
      {svg(<>
        <line x1={60} y1={1130} x2={60 + 960 * burst} y2={1130} stroke="#fff" strokeWidth={10} strokeLinecap="round" />
        {items.map((it, i) => {
          if (f < it.at) return null;
          const fall = lerp(f, it.at, it.at + 22);
          const bx = 540 + it.ox, by = 300 + fall * 520;
          const x = bx + (it.tx - bx) * burst, y = by + (1030 - by) * burst;
          return <g key={i} transform={`translate(${x} ${y}) rotate(${(1 - burst) * (i % 2 ? 20 : -20)})`}>{it.el(f)}</g>;
        })}
        <g transform={`translate(540 860) scale(${boxS})`}>
          <path d="M -210 -150 L -300 -230 L -250 -250 L -190 -150 Z" fill="#B0844A" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M 210 -150 L 300 -230 L 250 -250 L 190 -150 Z" fill="#B0844A" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={-210} y={-150} width={420} height={300} rx={10} fill="#C99A5B" stroke={INK} strokeWidth={10} />
          <rect x={-150} y={-50} width={300} height={100} rx={12} fill={CREAM} stroke={INK} strokeWidth={6} />
          <text x={0} y={22} textAnchor="middle" fontFamily="B8" fontSize={62} fill={INK}>LONG AGO</text>
        </g>
      </>)}
      {f > 140 && <Slam words={['WAY', 'BIGGER']} at={140} y={330} size={140} />}
      <Huh mood="thinking" x={900} y={1170} h={200} at={40} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: PINK}, cleo: {C: CleoScene, hue: YEL}, mammoth: {C: MammothScene, hue: SKY}, oxford: {C: OxfordScene, hue: TEAL},
  fax: {C: FaxScene, hue: ORG}, shark: {C: SharkScene, hue: SKY}, trex: {C: TrexScene, hue: RED}, why: {C: WhyScene, hue: PURPLE}, cta: {C: CTA, hue: PINK},
};
