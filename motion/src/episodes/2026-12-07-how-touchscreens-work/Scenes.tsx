import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how your phone feels your finger';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const SKIN = '#F2B48C', NAIL = '#FBDCC8', BODY = '#2B2B45', SCREEN = '#1D2B4F', GREEN = '#5BC27A', PURPLE = '#9B5CFF', GLOVE = '#6C5CE7';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- drawn props ---------- */

/** Phone body + screen. Children are drawn on top in the same svg coordinates. */
const Phone: React.FC<{x: number; y: number; w: number; h: number; glow?: number; icons?: number; children?: React.ReactNode}> = ({x, y, w, h, glow = 0, icons = 1, children}) => {
  const m = w * 0.06;
  const sx = x + m, sy = y + m * 1.6, sw = w - 2 * m, sh = h - m * 3.2;
  const cols = 4, rows = 5, iw = sw / cols;
  const hues = [PINK, TEAL, YEL, ORG, SKY, GREEN, PURPLE, RED];
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={w * 0.13} fill={BODY} stroke={INK} strokeWidth={10} />
      <rect x={sx} y={sy} width={sw} height={sh} rx={w * 0.06} fill={SCREEN} />
      {icons > 0 && Array.from({length: cols * rows}).map((_, i) => {
        const cx = sx + (i % cols) * iw + iw / 2, cy = sy + 40 + Math.floor(i / cols) * iw * 1.15 + iw / 2;
        const s = iw * 0.58;
        return <rect key={i} x={cx - s / 2} y={cy - s / 2} width={s} height={s} rx={s * 0.26} fill={hues[i % hues.length]} opacity={0.55 * icons} />;
      })}
      {glow > 0 && <rect x={sx} y={sy} width={sw} height={sh} rx={w * 0.06} fill={YEL} opacity={glow * 0.35} />}
      <rect x={x + w / 2 - w * 0.12} y={y + m * 0.55} width={w * 0.24} height={m * 0.5} rx={m * 0.25} fill={INK} />
      {children}
    </g>
  );
};

/** A pointing finger with its tip at (x, y). glove = purple glove. */
const Finger: React.FC<{x: number; y: number; rot?: number; s?: number; glove?: boolean}> = ({x, y, rot = 0, s = 1, glove}) => {
  const c = glove ? GLOVE : SKIN;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
      <rect x={-150} y={-640} width={300} height={260} rx={90} fill={c} stroke={INK} strokeWidth={9} />
      <rect x={-55} y={-470} width={110} height={470} rx={55} fill={c} stroke={INK} strokeWidth={9} />
      {!glove && <rect x={-34} y={-128} width={68} height={100} rx={30} fill={NAIL} stroke={INK} strokeWidth={5} />}
      <path d="M -30 -300 Q 0 -288 30 -300" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      <path d="M -30 -200 Q 0 -190 30 -200" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" opacity={0.6} />
      {glove && <rect x={-150} y={-660} width={300} height={70} rx={20} fill="#5146C4" stroke={INK} strokeWidth={8} />}
    </g>
  );
};

/** Plastic pen with its tip at (x, y). */
const Pen: React.FC<{x: number; y: number; rot?: number}> = ({x, y, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <polygon points="0,0 -26,-70 26,-70" fill={CREAM} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={-32} y={-470} width={64} height={410} rx={16} fill={SKY} stroke={INK} strokeWidth={8} />
    <rect x={-32} y={-470} width={64} height={120} rx={16} fill="#4F7FD8" stroke={INK} strokeWidth={8} />
    <rect x={20} y={-460} width={18} height={150} rx={8} fill="#4F7FD8" stroke={INK} strokeWidth={6} />
  </g>
);

const Bolt: React.FC<{x: number; y: number; s?: number; rot?: number; o?: number}> = ({x, y, s = 1, rot = 0, o = 1}) => (
  <polygon transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} points="4,-44 -22,6 -4,6 -12,44 24,-8 6,-8 14,-44" fill={YEL} stroke={INK} strokeWidth={5} strokeLinejoin="round" opacity={o} />
);

const Ripple: React.FC<{x: number; y: number; at: number; color?: string; max?: number}> = ({x, y, at, color = YEL, max = 140}) => {
  const f = useCurrentFrame();
  const p = interpolate(f, [at, at + 22], [0, 1], clamp);
  if (p <= 0 || p >= 1) return null;
  return <circle cx={x} cy={y} r={20 + p * max} fill="none" stroke={color} strokeWidth={10 * (1 - p) + 2} opacity={1 - p} />;
};

/** Bucket outline + charge fill (level 0..1), bottom-centre at (x, y). */
const Bucket: React.FC<{x: number; y: number; w: number; level: number; s?: number}> = ({x, y, w, level, s = 1}) => {
  const h = w * 0.85, bw = w * 0.72;
  const halfAt = (t: number) => (bw + (w - bw) * t) / 2; // half-width at height fraction t
  const L = Math.max(0, Math.min(1, level)) * 0.92;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {L > 0 && <polygon points={`${-bw / 2},0 ${bw / 2},0 ${halfAt(L)},${-L * h} ${-halfAt(L)},${-L * h}`} fill={YEL} />}
      <polygon points={`${-bw / 2},0 ${bw / 2},0 ${w / 2},${-h} ${-w / 2},${-h}`} fill="none" stroke={INK} strokeWidth={Math.max(4, w * 0.05)} strokeLinejoin="round" />
      <path d={`M ${-w / 2} ${-h} Q 0 ${-h - w * 0.55} ${w / 2} ${-h}`} fill="none" stroke={INK} strokeWidth={Math.max(3, w * 0.035)} />
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const penIn = interpolate(f, [4, 24], [1, 0], {...clamp, easing: ease}) + interpolate(f, [72, 92], [0, 1], {...clamp, easing: ease});
  const penTap = interpolate(f, [24, 30, 36, 42, 48], [0, 40, 0, 40, 0], clamp);
  const fingLift = interpolate(f, [100, 124], [900, 0], {...clamp, easing: ease});
  const glow = interpolate(f, [124, 132, 180, 270], [0, 1, 0.5, 0.5], clamp);
  const pop = spring({frame: f - 126, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      {f < 95 ? <Big y={130} size={100} color="#fff">plastic pen? 🖊️</Big>
        : f < 185 ? <Big y={130} size={100} at={95}>finger? 👆</Big>
        : <Slam words={['YOUR', 'FINGER', 'CONDUCTS!']} at={185} y={140} size={86} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Phone x={290} y={360} w={500} h={900} glow={glow}>
          {f > 124 && (
            <g transform={`translate(540 1060) scale(${0.5 + pop * 0.5})`} opacity={pop}>
              <rect x={-150} y={-110} width={300} height={220} rx={30} fill={CREAM} stroke={INK} strokeWidth={8} />
              <text y={30} textAnchor="middle" fontFamily="B8" fontSize={88} fill={INK}>hi! 👋</text>
            </g>
          )}
        </Phone>
        <Ripple x={540} y={820} at={124} />
        <Ripple x={540} y={820} at={134} color="#fff" />
        {f < 92 && <Pen x={540 + penIn * 800} y={820 - penIn * 450 - penTap} rot={-8 + penIn * 30} />}
        {f >= 100 && <Finger x={540 + fingLift * 0.8} y={820 - fingLift * 0.5} rot={-6 + fingLift * 0.03} s={0.8} />}
        {f > 190 && [[-170, -60, 20], [170, -40, -15], [-150, 120, -25], [160, 140, 15]].map(([dx, dy, r], i) => (
          <Bolt key={i} x={540 + dx} y={820 + dy} rot={r} s={1.3 + Math.sin(f / 3 + i) * 0.15} o={Math.floor(f / 4 + i) % 3 === 0 ? 0.3 : 1} />
        ))}
      </svg>
      {f > 30 && f < 95 && <Pill text="❌ nothing" x={540} y={1330} at={30} bg={RED} size={56} />}
      {f > 126 && <Pill text="✅ it works!" x={540} y={1330} at={126} bg={GREEN} size={56} />}
      <Huh mood="shocked" x={940} y={1130} h={210} at={200} />
    </AbsoluteFill>
  );
};

const Grid: React.FC = () => {
  const f = useCurrentFrame();
  const X = 190, Y = 360, W = 700, H = 1040;
  const m = W * 0.06, sx = X + m, sy = Y + m * 1.6, sw = W - 2 * m, sh = H - m * 3.2;
  const glassP = interpolate(f, [12, 44], [0, 1], {...clamp, easing: ease});
  const rows = 9, cols = 7;
  const see = f > 185 ? 0.35 + 0.65 * (0.5 + 0.5 * Math.cos((f - 185) / 9)) : 1;
  return (
    <AbsoluteFill>
      {f < 50 ? <Big y={130} size={96} color="#fff">under the glass 🔍</Big>
        : f < 170 ? <Big y={130} size={96} at={50}>a grid of wires 🕸️</Big>
        : <Big y={130} size={88} at={170} color="#fff"><span style={{color: YEL}}>indium tin oxide</span></Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Phone x={X} y={Y} w={W} h={H} />
        <g opacity={see}>
          {Array.from({length: rows}).map((_, i) => {
            const yy = sy + ((i + 0.5) * sh) / rows;
            const p = interpolate(f, [50 + i * 6, 72 + i * 6], [0, 1], {...clamp, easing: ease});
            return <Arrow key={'r' + i} d={`M ${sx + 10} ${yy} L ${sx + sw - 10} ${yy}`} progress={p} color={PINK} w={9} />;
          })}
          {Array.from({length: cols}).map((_, i) => {
            const xx = sx + ((i + 0.5) * sw) / cols;
            const p = interpolate(f, [110 + i * 6, 134 + i * 6], [0, 1], {...clamp, easing: ease});
            return <Arrow key={'c' + i} d={`M ${xx} ${sy + 10} L ${xx} ${sy + sh - 10}`} progress={p} color={TEAL} w={9} />;
          })}
        </g>
        {glassP < 1 && (
          <g transform={`translate(${glassP * 820} ${-glassP * 260}) rotate(${glassP * 22} ${X + W / 2} ${Y + H / 2})`} opacity={1 - glassP * 0.3}>
            <rect x={sx} y={sy} width={sw} height={sh} rx={W * 0.06} fill="#BFE3FF" opacity={0.55} stroke="#fff" strokeWidth={8} />
            <path d={`M ${sx + 60} ${sy + 120} L ${sx + 200} ${sy + 40}`} stroke="#fff" strokeWidth={18} strokeLinecap="round" opacity={0.8} />
          </g>
        )}
      </svg>
      {f > 70 && f < 170 && <Pill text="rows ↔" x={300} y={300} at={70} bg={PINK} size={46} />}
      {f > 120 && f < 170 && <Pill text="columns ↕" x={780} y={300} at={120} bg={TEAL} size={46} />}
      {f >= 170 && <Pill text="see-through! 👻" x={540} y={300} at={185} bg={TEAL} size={50} />}
    </AbsoluteFill>
  );
};

const Buckets: React.FC = () => {
  const f = useCurrentFrame();
  const phaseB = f >= 130;
  const draw = interpolate(f, [0, 22], [0, 1], {...clamp, easing: ease});
  const bk = spring({frame: f - 26, fps: FPS, config: {damping: 10}});
  const level = interpolate(f, [50, 120], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {!phaseB ? <Big y={130} size={96} color="#fff">every crossing ✖️</Big> : <Big y={130} size={96} at={130}>all just waiting 😴</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!phaseB && (
          <g>
            <Arrow d="M 80 760 L 1000 760" progress={draw} color={PINK} w={26} />
            <Arrow d="M 540 330 L 540 1200" progress={draw} color={TEAL} w={26} />
            <g transform={`translate(540 860) scale(${bk}) translate(-540 -860)`}>
              <Bucket x={540} y={880} w={300} level={level} />
            </g>
            {Array.from({length: 9}).map((_, i) => {
              const st = 40 + i * 9;
              const p = interpolate(f, [st, st + 22], [0, 1], clamp);
              if (p <= 0 || p >= 1) return null;
              const x0 = 540 + (random('px' + i) - 0.5) * 240;
              return <Bolt key={i} x={x0 + (540 - x0) * p * 0.3} y={360 + p * 440} s={0.9} rot={(random('pr' + i) - 0.5) * 40} />;
            })}
          </g>
        )}
        {phaseB && Array.from({length: 6 * 5}).map((_, i) => {
          const c = i % 5, r = Math.floor(i / 5);
          const s = spring({frame: f - 132 - (c + r) * 4, fps: FPS, config: {damping: 10}});
          const x = 180 + c * 180, y = 460 + r * 150;
          const wob = Math.sin(f / 7 + i) * 3;
          return (
            <g key={i}>
              {c === 0 && <line x1={90} y1={y - 40} x2={990} y2={y - 40} stroke={PINK} strokeWidth={6} opacity={s * 0.7} />}
              {r === 0 && <line x1={x} y1={400} x2={x} y2={1290} stroke={TEAL} strokeWidth={6} opacity={s * 0.7} />}
              <g transform={`rotate(${wob} ${x} ${y})`}><Bucket x={x} y={y} w={90} level={0.95} s={s} /></g>
            </g>
          );
        })}
      </svg>
      {!phaseB && f > 40 && <Pill text="capacitor = charge bucket 🪣" x={540} y={1310} at={40} bg={ORG} size={48} />}
      {phaseB && <Huh mood="thinking" x={940} y={1180} h={200} at={150} />}
    </AbsoluteFill>
  );
};

const NODE_R = 30;
const Touch: React.FC = () => {
  const f = useCurrentFrame();
  const cols = 6, rows = 7, x0 = 150, x1 = 850, y0 = 470, y1 = 1300;
  const tipX = 500, tipY = 900;
  const lift = interpolate(f, [16, 50], [900, 0], {...clamp, easing: ease});
  const drain = interpolate(f, [56, 130], [0, 1], clamp);
  const nodes = Array.from({length: cols * rows}).map((_, i) => {
    const c = i % cols, r = Math.floor(i / cols);
    const x = x0 + (c * (x1 - x0)) / (cols - 1), y = y0 + (r * (y1 - y0)) / (rows - 1);
    const d = Math.hypot(x - tipX, y - tipY);
    const near = Math.max(0, 1 - d / 300);
    return {x, y, level: 1 - drain * Math.min(1, near * 2.2), near};
  });
  return (
    <AbsoluteFill>
      {f < 60 ? <Big y={130} size={96} color="#fff">finger lands 👆</Big>
        : f < 140 ? <Big y={130} size={92} at={60}>charge drains away ⚡</Big>
        : <Slam words={['CHARGE', 'STOLEN!']} at={140} y={120} size={112} gap={7} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {nodes.map((n, i) => (i % cols === 0 ? <line key={'h' + i} x1={x0 - 60} y1={n.y} x2={x1 + 60} y2={n.y} stroke={PINK} strokeWidth={6} opacity={0.6} /> : null))}
        {nodes.slice(0, cols).map((n, i) => <line key={'v' + i} x1={n.x} y1={y0 - 60} x2={n.x} y2={y1 + 60} stroke={TEAL} strokeWidth={6} opacity={0.6} />)}
        {nodes.map((n, i) => (
          <g key={i}>
            <circle cx={n.x} cy={n.y} r={NODE_R + 14} fill={YEL} opacity={Math.max(0, n.level) * 0.25 * (0.8 + 0.2 * Math.sin(f / 5 + i))} />
            <circle cx={n.x} cy={n.y} r={NODE_R} fill={n.level > 0.5 ? YEL : n.level > 0.15 ? ORG : '#555'} stroke={INK} strokeWidth={6} />
          </g>
        ))}
        {f > 56 && f < 160 && nodes.filter((n) => n.near > 0.2).flatMap((n, k) => [0, 1, 2].map((j) => {
          const t = ((f - 56 + j * 9 + k * 5) % 30) / 30;
          return <circle key={k + '-' + j} cx={n.x + (tipX - n.x) * t} cy={n.y + (tipY - 160 - n.y) * t} r={10 * (1 - t) + 4} fill={YEL} stroke={INK} strokeWidth={3} />;
        }))}
        <Finger x={tipX} y={tipY - lift} rot={4} s={0.85} />
        {f > 140 && <Bolt x={tipX + 120} y={tipY - 330} s={1.4} rot={15} o={Math.floor(f / 5) % 2 ? 1 : 0.5} />}
      </svg>
      {f > 70 && <Pill text="⚡ → 🧍 your body" x={540} y={1380} at={70} bg={ORG} size={46} />}
      <Huh mood="laughing" x={985} y={1100} h={170} at={175} />
    </AbsoluteFill>
  );
};

const Chip: React.FC = () => {
  const f = useCurrentFrame();
  const cols = 7, rows = 9, x0 = 230, x1 = 830, y0 = 430, y1 = 1030;
  const cx = (c: number) => x0 + (c * (x1 - x0)) / (cols - 1), ry = (r: number) => y0 + (r * (y1 - y0)) / (rows - 1);
  const TR = 6, TC = 3; // row 7, column 4 (zero-based)
  const rowScan = Math.floor(interpolate(f, [20, 110], [0, rows], clamp));
  const colScan = Math.floor(interpolate(f, [112, 152], [0, cols], clamp));
  const cross = interpolate(f, [155, 175], [0, 1], {...clamp, easing: ease});
  const tgt = spring({frame: f - 165, fps: FPS, config: {damping: 8}});
  const chip = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  return (
    <AbsoluteFill>
      {f < 170 ? <Big y={120} size={92} color="#fff">a tiny chip scans 🔍</Big> : <Big y={120} size={96} at={170}>row 7 · column 4 📍</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {Array.from({length: rows}).map((_, r) => <line key={'r' + r} x1={x0 - 40} y1={ry(r)} x2={x1 + 40} y2={ry(r)} stroke={PINK} strokeWidth={5} opacity={0.55} />)}
        {Array.from({length: cols}).map((_, c) => <line key={'c' + c} x1={cx(c)} y1={y0 - 40} x2={cx(c)} y2={y1 + 40} stroke={TEAL} strokeWidth={5} opacity={0.55} />)}
        {f >= 20 && f < 112 && <rect x={x0 - 50} y={ry(Math.min(rowScan, rows - 1)) - 30} width={x1 - x0 + 100} height={60} rx={30} fill={YEL} opacity={0.3} />}
        {f >= 112 && f < 155 && <rect x={cx(Math.min(colScan, cols - 1)) - 30} y={y0 - 50} width={60} height={y1 - y0 + 100} rx={30} fill={YEL} opacity={0.3} />}
        <ellipse cx={cx(TC)} cy={ry(TR)} rx={80} ry={95} fill={SKIN} opacity={0.25} />
        {Array.from({length: rows * cols}).map((_, i) => {
          const c = i % cols, r = Math.floor(i / cols);
          const d = Math.hypot(c - TC, (r - TR) * 0.9);
          const dropped = d < 1.2;
          const found = dropped && (r < rowScan || f >= 112);
          return <circle key={i} cx={cx(c)} cy={ry(r)} r={d < 0.1 ? 22 : 15} fill={dropped ? (found ? RED : '#666') : YEL} stroke={INK} strokeWidth={4} />;
        })}
        {Array.from({length: rows}).map((_, r) => <text key={'tr' + r} x={x0 - 90} y={ry(r) + 15} textAnchor="middle" fontFamily="B8" fontSize={40} fill={r === TR && f > 150 ? YEL : '#ffffffaa'}>{r + 1}</text>)}
        {Array.from({length: cols}).map((_, c) => <text key={'tc' + c} x={cx(c)} y={y0 - 70} textAnchor="middle" fontFamily="B8" fontSize={40} fill={c === TC && f > 150 ? YEL : '#ffffffaa'}>{c + 1}</text>)}
        <Arrow d={`M ${x0 - 50} ${ry(TR)} L ${x1 + 50} ${ry(TR)}`} progress={cross} color={YEL} w={8} />
        <Arrow d={`M ${cx(TC)} ${y0 - 50} L ${cx(TC)} ${y1 + 50}`} progress={cross} color={YEL} w={8} />
        <circle cx={cx(TC)} cy={ry(TR)} r={60 * tgt} fill="none" stroke={YEL} strokeWidth={10} opacity={tgt > 0.02 ? 1 : 0} />
        <g transform={`translate(540 1200) scale(${chip}) translate(-540 -1200)`}>
          {Array.from({length: 8}).map((_, i) => <rect key={i} x={420 + i * 32} y={1120} width={14} height={160} rx={4} fill="#C9C9D6" stroke={INK} strokeWidth={4} />)}
          <rect x={400} y={1140} width={280} height={120} rx={18} fill="#1A1A1A" stroke={INK} strokeWidth={8} />
          <text x={540} y={1218} textAnchor="middle" fontFamily="B8" fontSize={52} fill="#fff">CHIP</text>
          <circle cx={650} cy={1165} r={10} fill={Math.floor(f / 6) % 2 ? GREEN : '#2a5'} />
        </g>
      </svg>
      {f > 175 && <Pill text="💥 boom, found you" x={540} y={1340} at={175} bg={PURPLE} size={48} />}
      <Huh mood="explaining" x={960} y={1150} h={180} at={20} />
    </AbsoluteFill>
  );
};

const Multi: React.FC = () => {
  const f = useCurrentFrame();
  const X = 240, Y = 380, W = 600, H = 1000;
  const m = W * 0.06, sx = X + m, sy = Y + m * 1.6, sw = W - 2 * m, sh = H - m * 3.2;
  const zoom = interpolate(f, [110, 180], [1, 1.9], {...clamp, easing: ease});
  const apart = interpolate(f, [110, 180], [0, 1], {...clamp, easing: ease});
  const l1 = interpolate(f, [12, 38], [900, 0], {...clamp, easing: ease});
  const l2 = interpolate(f, [44, 70], [900, 0], {...clamp, easing: ease});
  const p1 = {x: 470 - apart * 110, y: 860 - apart * 110}, p2 = {x: 610 + apart * 110, y: 860 + apart * 110};
  return (
    <AbsoluteFill>
      {f < 105 ? <Big y={130} size={96} color="#fff">two at once ✌️</Big> : <Big y={130} size={96} at={105}>pinch to zoom 🔍</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <defs><clipPath id="scr"><rect x={sx} y={sy} width={sw} height={sh} rx={W * 0.06} /></clipPath></defs>
        <Phone x={X} y={Y} w={W} h={H} icons={0} />
        <g clipPath="url(#scr)">
          <g transform={`translate(540 860) scale(${zoom}) translate(-540 -860)`}>
            <rect x={sx} y={sy} width={sw} height={sh} fill="#8EC9FF" />
            <circle cx={680} cy={620} r={80} fill={YEL} stroke={INK} strokeWidth={6} />
            <polygon points={`${sx},1080 400,720 560,960 700,780 ${sx + sw},1080`} fill="#6A8D73" stroke={INK} strokeWidth={6} />
            <polygon points="400,720 360,790 445,790" fill="#fff" />
            <rect x={sx} y={1080} width={sw} height={sh} fill={GREEN} stroke={INK} strokeWidth={6} />
            <text x={430} y={1040} fontSize={70}>🐐</text>
          </g>
        </g>
        {f > 38 && <circle cx={p1.x} cy={p1.y} r={34 + Math.sin(f / 4) * 6} fill={YEL} opacity={0.75} stroke={INK} strokeWidth={5} />}
        {f > 70 && <circle cx={p2.x} cy={p2.y} r={34 + Math.sin(f / 4) * 6} fill={YEL} opacity={0.75} stroke={INK} strokeWidth={5} />}
        <Ripple x={p1.x} y={p1.y} at={38} />
        <Ripple x={p2.x} y={p2.y} at={70} />
        <Finger x={p1.x - l1 * 0.6} y={p1.y - l1 * 0.6} rot={-22} s={0.62} />
        {f >= 44 && <Finger x={p2.x + l2 * 0.6} y={p2.y - l2 * 0.6} rot={22} s={0.62} />}
      </svg>
      {f > 75 && <Pill text="both felt ✅✅" x={540} y={300} at={75} bg={PINK} size={48} />}
    </AbsoluteFill>
  );
};

const Nose: React.FC = () => {
  const f = useCurrentFrame();
  const X = 330, Y = 640, W = 400, H = 720;
  const g = interpolate(f, [55, 75, 82, 88, 95, 110], [900, 0, 40, 0, 40, 900], {...clamp, easing: ease});
  const pn = interpolate(f, [108, 125, 131, 137, 150], [900, 0, 40, 0, 900], {...clamp, easing: ease});
  const head = interpolate(f, [152, 180], [1500, 962], {...clamp, easing: ease});
  const glow = interpolate(f, [180, 188], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f < 50 ? <Slam words={['THE', 'WEIRD', 'PART']} at={0} y={140} size={124} gap={6} />
        : f < 108 ? <Big y={140} size={100} at={50} color="#fff">gloves? 🧤</Big>
        : f < 152 ? <Big y={140} size={100} at={108} color="#fff">plastic? 🖊️</Big>
        : <Big y={140} size={100} at={152}>your nose? 👃</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Phone x={X} y={Y} w={W} h={H} glow={glow} />
        {f > 50 && f < 112 && <Finger x={530 + g * 0.8} y={980 - g * 0.5} rot={-5 + g * 0.03} s={0.7} glove />}
        {f > 106 && f < 152 && <Pen x={530 + pn * 0.8} y={980 - pn * 0.5} rot={-8 + pn * 0.03} />}
        {f > 150 && (
          <g transform={`translate(${head} 900)`}>
            <circle r={240} fill={SKIN} stroke={INK} strokeWidth={10} />
            <path d="M -228 -40 Q -300 10 -262 40 Q -245 52 -222 40" fill={SKIN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <circle cx={-120} cy={-70} r={18} fill={INK} />
            <path d="M -170 90 Q -120 130 -70 100" fill="none" stroke={INK} strokeWidth={9} strokeLinecap="round" />
            <path d="M -40 -240 Q 60 -320 200 -230 Q 100 -200 -40 -240 Z" fill="#6B4226" stroke={INK} strokeWidth={8} />
          </g>
        )}
        <Ripple x={head - 290} y={940} at={182} />
      </svg>
      {f > 72 && f < 108 && <Pill text="❌ no touch" x={180} y={860} at={72} bg={RED} size={44} />}
      {f > 124 && f < 152 && <Pill text="❌ nope" x={180} y={860} at={124} bg={RED} size={44} />}
      {f > 184 && <Pill text="✅ nose works!" x={540} y={560} at={184} bg={GREEN} size={56} />}
      {f > 75 && f < 152 && <Pill text="insulators 🚫⚡" x={540} y={1400} at={75} bg={PURPLE} size={44} />}
      <Huh mood="laughing" x={170} y={1150} h={190} at={190} />
    </AbsoluteFill>
  );
};

const Water: React.FC = () => {
  const f = useCurrentFrame();
  const X = 290, Y = 430, W = 500, H = 880;
  const drops = [{x: 470, y: 760, at: 20}, {x: 640, y: 980, at: 55}, {x: 400, y: 1110, at: 90}, {x: 600, y: 640, at: 125}];
  const shake = f > 140 ? Math.sin(f * 1.7) * 5 : 0;
  return (
    <AbsoluteFill>
      {f < 110 ? <Big y={130} size={96}>💧 conducts too</Big> : <Big y={130} size={96} at={110} color="#fff">= a fake finger 🤡</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`rotate(${shake * 0.4} 540 870)`}>
          <Phone x={X} y={Y} w={W} h={H} />
          {drops.map((d, i) => {
            const fall = interpolate(f, [d.at, d.at + 24], [0, 1], {...clamp, easing: (t) => t * t});
            const landed = f >= d.at + 24;
            const s = spring({frame: f - d.at - 24, fps: FPS, config: {damping: 8}});
            return (
              <g key={i}>
                {!landed && f >= d.at && <path transform={`translate(${d.x} ${-60 + (d.y + 60) * fall})`} d="M 0 -50 Q 30 -5 26 14 A 26 26 0 1 1 -26 14 Q -30 -5 0 -50 Z" fill="#7FD3FF" stroke={INK} strokeWidth={6} />}
                {landed && (
                  <g>
                    <circle cx={d.x} cy={d.y} r={58 + Math.sin(f / 4 + i) * 6} fill={YEL} opacity={0.35} />
                    <ellipse cx={d.x} cy={d.y} rx={46 * s} ry={34 * s} fill="#7FD3FF" stroke={INK} strokeWidth={6} opacity={0.9} />
                    <ellipse cx={d.x - 14} cy={d.y - 10} rx={10 * s} ry={6 * s} fill="#fff" />
                  </g>
                )}
                <Ripple x={d.x} y={d.y} at={d.at + 24} color="#7FD3FF" />
              </g>
            );
          })}
        </g>
      </svg>
      {drops.map((d, i) => (f > d.at + 28 ? <Pill key={i} text="👻 tap!" x={d.x + (i % 2 ? 150 : -150)} y={d.y - 70} at={d.at + 28} bg={PINK} size={38} /> : null))}
      {f > 150 && <Pill text="wet screen chaos 😵" x={540} y={1370} at={150} bg={SKY} color={INK} size={50} />}
      <Huh mood="shocked" x={950} y={1110} h={190} at={60} />
    </AbsoluteFill>
  );
};

const History: React.FC = () => {
  const f = useCurrentFrame();
  const R = 300, CX = 540, CY = 720;
  const sc = spring({frame: f - 30, fps: FPS, config: {damping: 12}});
  const sweep = (f * 4) % 360;
  const planes = [{a: 30, d: 0.55}, {a: 150, d: 0.75}, {a: 250, d: 0.4}, {a: 320, d: 0.8}];
  const lift = interpolate(f, [95, 120], [900, 0], {...clamp, easing: ease});
  const fingOut = interpolate(f, [160, 185], [0, 900], {...clamp, easing: ease});
  const bar = interpolate(f, [175, 245], [0, 1], {...clamp, easing: ease});
  const tp = planes[1];
  const tx = CX + Math.cos(((tp.a + f * 0.3) * Math.PI) / 180) * R * tp.d, ty = CY + Math.sin(((tp.a + f * 0.3) * Math.PI) / 180) * R * tp.d;
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 104, color: YEL, textShadow: OUT}}>
        {Math.round(interpolate(f, [0, 30], [2026, 1965], {...clamp, easing: ease}))} <span style={{color: '#fff', opacity: f > 25 ? 1 : 0}}>· England</span>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${CX} ${CY}) scale(${sc}) translate(${-CX} ${-CY})`}>
          <circle cx={CX} cy={CY} r={R + 26} fill="#3A3A55" stroke={INK} strokeWidth={10} />
          <circle cx={CX} cy={CY} r={R} fill="#0D3B2A" stroke={GREEN} strokeWidth={6} />
          {[0.33, 0.66].map((k) => <circle key={k} cx={CX} cy={CY} r={R * k} fill="none" stroke={GREEN} strokeWidth={3} opacity={0.6} />)}
          <line x1={CX - R} y1={CY} x2={CX + R} y2={CY} stroke={GREEN} strokeWidth={3} opacity={0.5} />
          <line x1={CX} y1={CY - R} x2={CX} y2={CY + R} stroke={GREEN} strokeWidth={3} opacity={0.5} />
          <path d={`M ${CX} ${CY} L ${CX + R} ${CY} A ${R} ${R} 0 0 0 ${CX + R * Math.cos(-0.5)} ${CY + R * Math.sin(-0.5)} Z`} fill={GREEN} opacity={0.35} transform={`rotate(${sweep} ${CX} ${CY})`} />
          {planes.map((p, i) => {
            const a = ((p.a + f * 0.3) * Math.PI) / 180;
            const x = CX + Math.cos(a) * R * p.d, y = CY + Math.sin(a) * R * p.d;
            return <text key={i} x={x} y={y + 18} textAnchor="middle" fontSize={54}>✈️</text>;
          })}
          {f > 120 && <circle cx={tx} cy={ty} r={56 + Math.sin(f / 3) * 6} fill="none" stroke={YEL} strokeWidth={9} />}
        </g>
        <Ripple x={tx} y={ty} at={120} />
        {f > 92 && f < 190 && <Finger x={tx} y={ty - lift - fingOut} rot={-8} s={0.6} />}
        {f > 170 && (
          <g>
            <rect x={150} y={1235} width={780} height={52} rx={26} fill="#ffffff22" stroke={INK} strokeWidth={6} />
            <rect x={150} y={1235} width={780 * bar} height={52} rx={26} fill={TEAL} stroke={INK} strokeWidth={6} />
            <text x={150} y={1345} textAnchor="start" fontFamily="B8" fontSize={50} fill="#fff">1965</text>
            <text x={930} y={1345} textAnchor="end" fontFamily="B8" fontSize={50} fill="#fff" opacity={bar}>~1995</text>
          </g>
        )}
      </svg>
      {f > 122 && f < 175 && <Pill text="✈️ air traffic control" x={540} y={1150} at={122} bg={TEAL} size={50} />}
      {f >= 175 && (
        <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 72, color: YEL, textShadow: OUT}}>
          ~<Count to={30} at={180} len={60} /> years in use
        </div>
      )}
      <Huh mood="shocked" x={960} y={310} h={180} at={200} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SKY}, grid: {C: Grid, hue: TEAL}, buckets: {C: Buckets, hue: YEL}, touch: {C: Touch, hue: ORG},
  chip: {C: Chip, hue: PURPLE}, multi: {C: Multi, hue: PINK}, nose: {C: Nose, hue: GREEN}, water: {C: Water, hue: SKY},
  history: {C: History, hue: TEAL}, cta: {C: CTA, hue: PINK},
};
