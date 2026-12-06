import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SwapCards, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how a fridge makes cold (it doesn\'t)';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const WHITE = '#F4F7FB', STEEL = '#C9D3DF', DARK = '#2B2B45', GREY = '#3A3A55', ICE = '#BFE6FF', COPPER = '#E8913A', GREEN = '#5BC27A', PURPLE = '#9B5CFF', SKIN = '#F2B48C';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const mix = (a: string, b: string, t: number) => {
  const h = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16));
  const A = h(a), B = h(b), k = Math.max(0, Math.min(1, t));
  return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join('');
};

/* ---------- the refrigerant loop (side cut-away) ---------- */
type P = [number, number];
const EVAP: P[] = [[280, 560], [700, 560], [700, 620], [280, 620], [280, 680], [700, 680]];
const SUCT: P[] = [[700, 680], [800, 680], [800, 1205]];
const COMP: P[] = [[800, 1205], [870, 1205]];
const COND: P[] = [[870, 1205], [870, 1140], [960, 1100], [870, 1040], [960, 1000], [870, 940], [960, 900], [870, 840], [960, 800], [870, 740], [960, 700], [870, 640], [960, 600], [870, 540], [960, 500], [960, 410]];
const CAP: P[] = [[960, 410], [240, 410], [240, 560], [280, 560]];
const SECTIONS = [EVAP, SUCT, COMP, COND, CAP];
const len = (pts: P[]) => pts.slice(1).reduce((a, p, i) => a + Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]), 0);
const SLEN = SECTIONS.map(len);
const TOTAL = SLEN.reduce((a, b) => a + b, 0);
const BOUNDS = SLEN.map((_, i) => SLEN.slice(0, i + 1).reduce((a, b) => a + b, 0) / TOTAL); // end fraction of each section
const pts = (p: P[]) => p.map((q) => q.join(',')).join(' ');

/** Point + section at fraction t (0..1) of the whole loop. */
const loopAt = (t: number) => {
  let d = (((t % 1) + 1) % 1) * TOTAL;
  for (let s = 0; s < SECTIONS.length; s++) {
    const ptsS = SECTIONS[s];
    for (let i = 1; i < ptsS.length; i++) {
      const [x0, y0] = ptsS[i - 1], [x1, y1] = ptsS[i];
      const l = Math.hypot(x1 - x0, y1 - y0);
      if (d <= l) return {x: x0 + ((x1 - x0) * d) / Math.max(l, 1e-6), y: y0 + ((y1 - y0) * d) / Math.max(l, 1e-6), sec: s};
      d -= l;
    }
  }
  return {x: CAP[CAP.length - 1][0], y: CAP[CAP.length - 1][1], sec: 4};
};

/** Blob colour + state along the loop: cold liquid -> gas -> hot gas -> cooling liquid -> icy. */
const blobLook = (t: number) => {
  const u = ((t % 1) + 1) % 1;
  const [e, s, c, k] = BOUNDS;
  if (u < e) return {color: mix(SKY, '#A9C8FF', u / e), gas: u / e > 0.5};
  if (u < s) return {color: '#A9C8FF', gas: true};
  if (u < c) return {color: mix('#A9C8FF', RED, (u - s) / (c - s)), gas: true};
  if (u < k) { const q = (u - c) / (k - c); return {color: mix(RED, ORG, q), gas: q < 0.6}; }
  return {color: mix(ORG, SKY, (u - k) / (1 - k)), gas: false};
};

/** The refrigerant character: a drop (liquid) or a puffy cloud (gas) with eyes. */
const Blob: React.FC<{x: number; y: number; color: string; gas?: boolean; s?: number; sx?: number; sy?: number}> = ({x, y, color, gas, s = 1, sx = 1, sy = 1}) => {
  const f = useCurrentFrame();
  const wob = 1 + Math.sin(f / 4) * 0.04;
  return (
    <g transform={`translate(${x} ${y}) scale(${s * sx * wob} ${s * sy / wob})`}>
      {gas ? (
        <g stroke={INK} strokeWidth={6}>
          <circle cx={-22} cy={6} r={26} fill={color} />
          <circle cx={22} cy={6} r={26} fill={color} />
          <circle cx={0} cy={-14} r={30} fill={color} />
          <circle cx={-22} cy={6} r={20} fill={color} stroke="none" />
          <circle cx={22} cy={6} r={20} fill={color} stroke="none" />
          <circle cx={0} cy={-10} r={24} fill={color} stroke="none" />
        </g>
      ) : (
        <path d="M 0 -44 C 18 -20 34 -2 34 14 C 34 34 18 44 0 44 C -18 44 -34 34 -34 14 C -34 -2 -18 -20 0 -44 Z" fill={color} stroke={INK} strokeWidth={6} />
      )}
      <circle cx={-11} cy={8} r={6} fill={INK} />
      <circle cx={11} cy={8} r={6} fill={INK} />
      <circle cx={-9} cy={6} r={2} fill="#fff" />
      <circle cx={13} cy={6} r={2} fill="#fff" />
    </g>
  );
};

const Food: React.FC<{dim?: number}> = ({dim = 1}) => (
  <g opacity={dim}>
    <line x1={190} y1={870} x2={750} y2={870} stroke={STEEL} strokeWidth={8} />
    <line x1={190} y1={1080} x2={750} y2={1080} stroke={STEEL} strokeWidth={8} />
    <text x={300} y={850} fontSize={110} textAnchor="middle">🍕</text>
    <text x={470} y={850} fontSize={110} textAnchor="middle">🥛</text>
    <text x={640} y={850} fontSize={110} textAnchor="middle">🍎</text>
    <text x={340} y={1060} fontSize={110} textAnchor="middle">🧀</text>
    <text x={560} y={1060} fontSize={110} textAnchor="middle">🥦</text>
  </g>
);

/** Cut-away fridge with the whole loop. draw: 0..1 draw-on; blobT: blob position or -1. */
const LoopDiagram: React.FC<{draw?: number; blobT?: number; labels?: boolean}> = ({draw = 1, blobT = -1, labels = false}) => {
  const f = useCurrentFrame();
  const colors = [SKY, '#8FA6C8', '#8FA6C8', RED, TEAL];
  const widths = [16, 12, 12, 14, 7];
  let acc = 0;
  const b = blobT >= 0 ? loopAt(blobT) : null;
  const look = blobT >= 0 ? blobLook(blobT) : null;
  return (
    <g>
      <rect x={170} y={462} width={600} height={850} rx={30} fill="#0005" />
      <rect x={170} y={450} width={600} height={850} rx={30} fill="#E9F3FF" stroke={INK} strokeWidth={10} />
      <rect x={190} y={470} width={560} height={810} rx={20} fill={ICE} opacity={0.55} />
      <Food />
      <g transform={`translate(${Math.sin(f / 1.5) * 1.5} 0)`}>
        <rect x={785} y={1165} width={110} height={130} rx={20} fill={DARK} stroke={INK} strokeWidth={8} />
        <path d="M 795 1170 Q 840 1110 885 1170 Z" fill={GREY} stroke={INK} strokeWidth={8} />
      </g>
      {SECTIONS.map((sec, i) => {
        const start = acc / TOTAL; acc += SLEN[i];
        const p = Math.max(0, Math.min(1, (draw - start) / (SLEN[i] / TOTAL)));
        return <polyline key={i} points={pts(sec)} fill="none" stroke={colors[i]} strokeWidth={widths[i]} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - p} />;
      })}
      {draw >= 1 && Array.from({length: 10}).map((_, i) => {
        const q = loopAt(i / 10 + f / 400);
        return <circle key={i} cx={q.x} cy={q.y} r={6} fill="#fff" opacity={0.7} />;
      })}
      {labels && (
        <g fontFamily="B8" fontSize={40} textAnchor="middle" stroke={INK} strokeWidth={6} paintOrder="stroke">
          <text x={490} y={530} fill={SKY}>inside ❄️</text>
          <text x={915} y={1320} fill={RED}>outside 🔥</text>
        </g>
      )}
      {b && look && <Blob x={b.x} y={b.y} color={look.color} gas={look.gas} s={0.85} />}
    </g>
  );
};

/* ---------- front-view fridge ---------- */
const FridgeFront: React.FC<{x: number; y: number; w: number; h: number; open?: number; mask?: number}> = ({x, y, w, h, open = 0, mask = 0}) => {
  const f = useCurrentFrame();
  const top = h * 0.32;
  const look = Math.sin(f / 9) * w * 0.04;
  return (
    <g>
      <rect x={x} y={y + 16} width={w} height={h} rx={w * 0.08} fill="#0006" />
      <rect x={x} y={y} width={w} height={h} rx={w * 0.08} fill={WHITE} stroke={INK} strokeWidth={10} />
      <line x1={x} y1={y + top} x2={x + w} y2={y + top} stroke={INK} strokeWidth={8} />
      <rect x={x + w * 0.8} y={y + top * 0.25} width={w * 0.06} height={top * 0.5} rx={w * 0.03} fill={STEEL} stroke={INK} strokeWidth={5} />
      {open > 0 && <rect x={x + 12} y={y + top + 10} width={w - 24} height={h - top - 22} rx={12} fill="#FFF3C4" />}
      {open > 0 && [0.35, 0.65].map((k) => <line key={k} x1={x + 16} y1={y + top + (h - top) * k} x2={x + w - 16} y2={y + top + (h - top) * k} stroke={STEEL} strokeWidth={6} />)}
      <g transform={`translate(${x} 0) scale(${1 - open * 0.85} 1) translate(${-x} 0)`}>
        <rect x={x} y={y + top} width={w} height={h - top} rx={w * 0.06} fill={WHITE} stroke={INK} strokeWidth={10} />
        <rect x={x + w * 0.8} y={y + top + 40} width={w * 0.06} height={(h - top) * 0.35} rx={w * 0.03} fill={STEEL} stroke={INK} strokeWidth={5} />
      </g>
      {mask > 0 && (
        <g transform={`translate(${x + w / 2} ${y + top * 0.55}) scale(${mask})`}>
          <rect x={-w / 2 - 14} y={-46} width={w + 28} height={92} rx={30} fill={INK} />
          <ellipse cx={-w * 0.2} cy={0} rx={w * 0.12} ry={28} fill="#fff" />
          <ellipse cx={w * 0.2} cy={0} rx={w * 0.12} ry={28} fill="#fff" />
          <circle cx={-w * 0.2 + look} cy={4} r={14} fill={INK} />
          <circle cx={w * 0.2 + look} cy={4} r={14} fill={INK} />
        </g>
      )}
    </g>
  );
};

const Squiggle: React.FC<{x: number; y: number; len: number; color?: string; rot?: number; phase?: number; o?: number}> = ({x, y, len: L, color = RED, rot = 0, phase = 0, o = 1}) => {
  const f = useCurrentFrame();
  const d = Array.from({length: 9}).map((_, i) => `${i === 0 ? 'M' : 'L'} ${Math.sin(i * 1.3 + f / 4 + phase) * 14} ${-i * (L / 8)}`).join(' ');
  return <path d={d} transform={`translate(${x} ${y}) rotate(${rot})`} fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" opacity={o} />;
};

const Thermo: React.FC<{x: number; y: number; h: number; level: number; color: string; label?: string}> = ({x, y, h, level, color, label}) => (
  <g>
    <rect x={x - 26} y={y} width={52} height={h} rx={26} fill="#fff" stroke={INK} strokeWidth={8} />
    <rect x={x - 14} y={y + h - (h - 20) * level} width={28} height={(h - 20) * level + 10} rx={14} fill={color} />
    <circle cx={x} cy={y + h + 30} r={48} fill={color} stroke={INK} strokeWidth={8} />
    {label && <text x={x} y={y + h + 130} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">{label}</text>}
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const fr = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  const x = spring({frame: f - 95, fps: FPS, config: {damping: 8, stiffness: 180}});
  const mask = spring({frame: f - 140, fps: FPS, config: {damping: 9}});
  const FX = 330, FY = 400, FW = 420, FH = 900;
  return (
    <AbsoluteFill>
      {f < 95 ? <Big y={130} size={100} color="#fff">makes cold? ❄️</Big>
        : f < 140 ? <Slam words={['NOPE.', 'NEVER.']} at={95} y={130} size={110} gap={8} />
        : f < 195 ? <Slam words={['HEAT', 'THIEF!']} at={140} y={130} size={124} gap={7} />
        : <Big y={130} size={96} at={195}>the loot = heat 🔥</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 1300) scale(${fr}) translate(-540 -1300)`}>
          <FridgeFront x={FX} y={FY} w={FW} h={FH} mask={f > 140 ? mask : 0} />
        </g>
        {f < 110 && Array.from({length: 8}).map((_, i) => {
          const yy = 420 + (((f * (3 + (i % 3)) + i * 90) % 520));
          return <text key={i} x={[230, 860, 260, 830, 210, 880, 250, 850][i]} y={yy} fontSize={70} textAnchor="middle" opacity={f > 95 ? 1 - (f - 95) / 15 : 0.9}>❄️</text>;
        })}
        {f > 95 && f < 145 && (
          <g transform={`translate(540 850) scale(${x * 1.6})`} stroke={RED} strokeWidth={30} strokeLinecap="round" opacity={f > 135 ? (145 - f) / 10 : 1}>
            <path d="M -120 -120 L 120 120 M 120 -120 L -120 120" />
          </g>
        )}
        {f > 195 && [0, 1, 2].map((i) => {
          const p = interpolate(f, [198 + i * 10, 228 + i * 10], [0, 1], {...clamp, easing: ease});
          const bx = 540 + p * (370 - i * 20), by = 900 - Math.sin(p * Math.PI) * 300 + p * (260 - i * 130);
          return (
            <g key={i} transform={`translate(${bx} ${by}) scale(${0.4 + p * 0.6})`} opacity={p > 0 ? 1 : 0}>
              <circle r={70} fill={RED} opacity={0.3} />
              <circle r={50} fill={ORG} stroke={INK} strokeWidth={7} />
              <text y={22} textAnchor="middle" fontSize={60}>🔥</text>
            </g>
          );
        })}
      </svg>
      {f > 205 && <Pill text="hidden out back 🤫" x={540} y={1370} at={205} bg={PURPLE} size={48} />}
      <Huh mood="shocked" x={160} y={1110} h={220} at={100} />
    </AbsoluteFill>
  );
};

const NoCold: React.FC = () => {
  const f = useCurrentFrame();
  const BX = 290, BY = 500, BW = 470, BH = 520;
  const N = 24, LEAVE = 18;
  const gone = Array.from({length: N}).map((_, i) => (i < LEAVE ? interpolate(f, [95 + i * 5, 125 + i * 5], [0, 1], {...clamp, easing: ease}) : 0));
  const left = N - gone.filter((g) => g >= 1).length;
  const cool = interpolate(f, [95, 200], [0, 1], clamp);
  const strike = interpolate(f, [38, 52], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 75 ? <Big y={130} size={100} color="#fff">add cold? 🚫</Big>
        : f < 150 ? <Big y={130} size={100} at={75}>cold = less heat</Big>
        : <Big y={130} size={92} at={150}>job: carry heat OUT 📦</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={BX} y={BY + 12} width={BW} height={BH} rx={30} fill="#0006" />
        <rect x={BX} y={BY} width={BW} height={BH} rx={30} fill={mix('#FFB38A', ICE, cool)} stroke={INK} strokeWidth={10} />
        <rect x={BX + BW - 10} y={BY + 200} width={30} height={140} fill={mix('#FFB38A', ICE, cool)} />
        {Array.from({length: N}).map((_, i) => {
          const gx = BX + 60 + (i % 6) * 70, gy = BY + 70 + Math.floor(i / 6) * 120;
          const speed = 1 - cool * 0.7;
          const jx = Math.sin(f / 2.5 + i * 1.7) * 14 * speed, jy = Math.cos(f / 2.1 + i * 2.3) * 14 * speed;
          const g = gone[i];
          const ex = g > 0 ? interpolate(g, [0, 0.4, 1], [gx, BX + BW + 10, 1120]) : gx + jx;
          const ey = g > 0 ? interpolate(g, [0, 0.4, 1], [gy, BY + 270, BY + 270 + (i % 5 - 2) * 60]) : gy + jy;
          return <circle key={i} cx={ex} cy={ey} r={22} fill={g > 0 ? RED : mix(RED, ORG, cool)} stroke={INK} strokeWidth={5} />;
        })}
        {f > 95 && <Arrow d={`M ${BX + BW + 40} ${BY + 270} L ${BX + BW + 220} ${BY + 270}`} progress={interpolate(f, [95, 115], [0, 1], clamp)} color={RED} w={16} />}
        <Thermo x={170} y={560} h={420} level={interpolate(cool, [0, 1], [0.85, 0.22])} color={mix(RED, SKY, cool)} />
      </svg>
      {f < 75 && (
        <div style={{position: 'absolute', left: 540, top: 1140, transform: 'translate(-50%,-50%)'}}>
          <div style={{position: 'relative', background: SKY, color: INK, fontFamily: 'B8', fontSize: 56, padding: '10px 40px', borderRadius: 999, boxShadow: OUT}}>
            + a scoop of cold 🥄❄️
            <div style={{position: 'absolute', left: 20, right: 20, top: '48%', height: 12, borderRadius: 6, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-4deg)`}} />
          </div>
        </div>
      )}
      {f >= 75 && <Pill text={`heat bits: ${left}`} x={540} y={1140} at={75} bg={left > 12 ? RED : SKY} color={left > 12 ? '#fff' : INK} size={56} />}
      <Huh mood="thinking" x={930} y={1180} h={200} at={20} />
    </AbsoluteFill>
  );
};

const Loop: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [8, 110], [0, 1], {...clamp, easing: ease});
  const blobIn = spring({frame: f - 60, fps: FPS, config: {damping: 9}});
  const t = interpolate(f, [130, 275], [0, 1], clamp);
  const b = loopAt(0);
  return (
    <AbsoluteFill>
      {f < 60 ? <Big y={130} size={100} color="#fff">meet the driver 🚚</Big>
        : f < 140 ? <Big y={130} size={100} at={60}>refrigerant 💧</Big>
        : <Big y={130} size={100} at={140}>a sealed loop 🔁</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <LoopDiagram draw={draw} labels={f > 150} blobT={f >= 130 ? t : -1} />
        {f >= 60 && f < 130 && <Blob x={b.x} y={b.y - 70 * (1 - blobIn)} color={SKY} s={1.6 * blobIn} />}
      </svg>
      {f > 70 && f < 140 && <Pill text="hi! I carry heat 👋" x={420} y={360} at={70} bg={SKY} color={INK} size={46} />}
      {f > 200 && <Pill text="round and round 🔁" x={540} y={1375} at={200} bg={TEAL} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Boil: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= 165;
  const boil = interpolate(f, [40, 150], [0, 1], clamp);
  const face = spring({frame: f - 165, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      {f < 60 ? <Big y={130} size={100} color="#fff">inside: it boils 🫧</Big>
        : f < 165 ? <Big y={130} size={88} at={60}>boiling soaks up heat</Big>
        : <Big y={130} size={96} at={165}>same as sweat 💦</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!phase2 && (
          <g>
            <rect x={60} y={430} width={960} height={240} rx={120} fill="#ffffff22" stroke={INK} strokeWidth={12} />
            <rect x={60} y={430} width={960} height={240} rx={120} fill="none" stroke={SKY} strokeWidth={5} />
            <rect x={80} y={430 + 220 * (0.15 + boil * 0.55)} width={920} height={220 * (0.85 - boil * 0.55)} rx={90} fill={SKY} opacity={0.85} />
            {Array.from({length: 14}).map((_, i) => {
              const life = ((f * (1.2 + (i % 4) * 0.3) + i * 23) % 60) / 60;
              const bx = 130 + i * 62, by = 640 - life * 170;
              return boil > 0.05 ? <circle key={i} cx={bx + Math.sin(f / 5 + i) * 8} cy={by} r={8 + life * 18} fill="none" stroke="#fff" strokeWidth={5} opacity={(1 - life) * Math.min(1, boil * 3)} /> : null;
            })}
            {boil > 0.3 && [0, 1, 2].map((i) => {
              const q = ((f / 70 + i / 3) % 1);
              return <Blob key={i} x={120 + q * 860} y={480} color="#A9C8FF" gas s={0.7} />;
            })}
            {[220, 540, 860].map((x, i) => (
              <g key={i}>
                <Squiggle x={x} y={1000} len={260} phase={i} o={interpolate(f, [20, 40], [0, 1], clamp) * (1 - boil * 0.6)} />
                <polygon points={`${x - 26},730 ${x + 26},730 ${x},696`} fill={RED} opacity={interpolate(f, [30, 45], [0, 1], clamp) * (1 - boil * 0.6)} />
              </g>
            ))}
            {['🍕', '🥛', '🍎'].map((e, i) => <text key={i} x={[220, 540, 860][i]} y={1180} fontSize={150} textAnchor="middle">{e}</text>)}
            {boil > 0.6 && ['❄️', '❄️', '❄️'].map((e, i) => <text key={i} x={[290, 610, 930][i]} y={1080 + Math.sin(f / 6 + i) * 8} fontSize={56} textAnchor="middle" opacity={(boil - 0.6) * 2.5}>{e}</text>)}
          </g>
        )}
        {phase2 && (
          <g transform={`translate(540 820) scale(${face})`}>
            <circle r={250} fill={SKIN} stroke={INK} strokeWidth={12} />
            <path d="M -110 -40 Q -80 -70 -50 -40" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
            <path d="M 50 -40 Q 80 -70 110 -40" fill="none" stroke={INK} strokeWidth={12} strokeLinecap="round" />
            <path d="M -90 70 Q 0 150 90 70" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
            {[-150, -40, 90, 170].map((x, i) => {
              const life = (((f - 165) * 1.2 + i * 18) % 70) / 70;
              const dy = -180 + life * 120;
              return (
                <g key={i}>
                  <path d={`M ${x} ${dy - 30} C ${x + 14} ${dy - 6} ${x + 20} ${dy + 6} ${x} ${dy + 18} C ${x - 20} ${dy + 6} ${x - 14} ${dy - 6} ${x} ${dy - 30} Z`} fill={SKY} stroke={INK} strokeWidth={5} opacity={1 - life} />
                  <Squiggle x={x * 1.9} y={-150 - life * 140} len={90} color={ORG} phase={i} o={life} rot={x < 0 ? -20 : 20} />
                </g>
              );
            })}
          </g>
        )}
      </svg>
      {!phase2 && f > 70 && <Pill text="heat ➜ into the pipe" x={540} y={1300} at={70} bg={RED} size={48} />}
      {phase2 && f > 190 && <Pill text="evaporating = cooling 😌" x={540} y={1250} at={190} bg={TEAL} color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const Squeeze: React.FC = () => {
  const f = useCurrentFrame();
  const ph = f < 70 ? 0 : f < 160 ? 1 : 2;
  const box = spring({frame: f - 2, fps: FPS, config: {damping: 10}});
  const push = interpolate(f, [80, 125], [0, 1], {...clamp, easing: ease});
  const pump = f > 130 ? Math.sin(f / 4) * 0.03 : 0;
  const hot = interpolate(f, [90, 140], [0, 1], clamp);
  const CX = 300, CW = 480, CT = 480, CB = 1120;
  const pistonY = CT + 20 + (push + pump) * 330;
  return (
    <AbsoluteFill>
      {ph === 0 ? <Big y={130} size={96} color="#fff">the humming box 📦</Big>
        : ph === 1 ? <Slam words={['SQUEEZE!']} at={70} y={130} size={130} />
        : <Big y={130} size={78} at={160}>hotter than the kitchen 🔥</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {ph === 0 && (
          <g transform={`translate(540 900) scale(${box * 2.2}) translate(${Math.sin(f * 1.8) * 1.5} 0) translate(-840 -1230)`}>
            <rect x={785} y={1165} width={110} height={130} rx={20} fill={DARK} stroke={INK} strokeWidth={6} />
            <path d="M 795 1170 Q 840 1110 885 1170 Z" fill={GREY} stroke={INK} strokeWidth={6} />
            <path d="M 740 1230 L 785 1230 M 895 1230 L 940 1230" stroke="#8FA6C8" strokeWidth={10} />
          </g>
        )}
        {ph === 0 && [0, 1, 2].map((i) => (
          <text key={i} x={[230, 850, 780][i]} y={[700, 640, 1160][i] + Math.sin(f / 3 + i) * 10} fontFamily="B8" fontSize={64} fill={YEL} stroke={INK} strokeWidth={6} paintOrder="stroke" textAnchor="middle" opacity={interpolate(f, [8 + i * 8, 18 + i * 8], [0, 1], clamp)}>hmmm</text>
        ))}
        {ph >= 1 && (
          <g>
            <rect x={CX} y={CT} width={CW} height={CB - CT} rx={20} fill="#ffffff18" stroke={INK} strokeWidth={12} />
            <rect x={CX} y={CT} width={CW} height={CB - CT} rx={20} fill="none" stroke={STEEL} strokeWidth={4} />
            {Array.from({length: 22}).map((_, i) => {
              const top = pistonY + 50, h = CB - top - 30;
              const sp = 1 + hot * 2.5;
              const px = CX + 40 + ((i * 97 + f * 4 * sp * (i % 2 ? 1 : -1)) % (CW - 80) + (CW - 80)) % (CW - 80);
              const py = top + 20 + ((i * 53 + f * 3 * sp * (i % 3 ? 1 : -1)) % Math.max(20, h - 20) + Math.max(20, h - 20)) % Math.max(20, h - 20);
              return <circle key={i} cx={px} cy={py} r={18} fill={mix(SKY, RED, hot)} stroke={INK} strokeWidth={4} />;
            })}
            <rect x={CX + 14} y={pistonY} width={CW - 28} height={50} rx={10} fill={STEEL} stroke={INK} strokeWidth={8} />
            <rect x={CX + CW / 2 - 25} y={pistonY - 300} width={50} height={300} fill={STEEL} stroke={INK} strokeWidth={8} />
            {ph === 2 && <Thermo x={920} y={520} h={420} level={0.95} color={RED} label="gas" />}
            {ph === 2 && <Thermo x={140} y={720} h={220} level={0.45} color={ORG} label="kitchen" />}
          </g>
        )}
      </svg>
      {ph === 1 && f > 100 && <Pill text="squished gas = hot gas 🥵" x={540} y={1240} at={100} bg={RED} size={50} />}
      {ph === 0 && <Pill text="compressor" x={540} y={1240} at={20} bg={GREY} size={52} />}
    </AbsoluteFill>
  );
};

const Coils: React.FC = () => {
  const f = useCurrentFrame();
  const bk = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  const rows = 9;
  const serp: P[] = [];
  for (let r = 0; r < rows; r++) {
    const y = 1180 - r * 85;
    if (r % 2 === 0) serp.push([300, y], [780, y]); else serp.push([780, y], [300, y]);
  }
  const SL = len(serp);
  const t = interpolate(f, [20, 225], [0, 1], clamp);
  let d = t * SL, bx = serp[0][0], by = serp[0][1];
  for (let i = 1; i < serp.length; i++) {
    const l = Math.hypot(serp[i][0] - serp[i - 1][0], serp[i][1] - serp[i - 1][1]);
    if (d <= l) { bx = serp[i - 1][0] + (serp[i][0] - serp[i - 1][0]) * (d / l); by = serp[i - 1][1] + (serp[i][1] - serp[i - 1][1]) * (d / l); break; }
    d -= l; bx = serp[i][0]; by = serp[i][1];
  }
  const glow = interpolate(f, [10, 40], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f < 80 ? <Big y={130} size={96} color="#fff">coils on the back 🔙</Big>
        : f < 165 ? <Big y={130} size={96} at={80}>heat ➜ your room 🏠</Big>
        : <Big y={130} size={96} at={165}>gas ➜ liquid 💧</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 1300) scale(${bk}) translate(-540 -1300)`}>
          <rect x={220} y={392} width={640} height={908} rx={30} fill="#0006" />
          <rect x={220} y={380} width={640} height={908} rx={30} fill="#5A5A78" stroke={INK} strokeWidth={10} />
          <polyline points={pts(serp)} fill="none" stroke={RED} strokeWidth={30} opacity={glow * 0.35} strokeLinejoin="round" />
          <polyline points={pts(serp)} fill="none" stroke={INK} strokeWidth={16} strokeLinejoin="round" />
          {[340, 540, 740].map((x) => <line key={x} x1={x} y1={470} x2={x} y2={1200} stroke="#22223A" strokeWidth={6} />)}
          <rect x={460} y={1200} width={160} height={80} rx={16} fill={DARK} stroke={INK} strokeWidth={6} />
        </g>
        {f > 30 && [[180, 600, -70], [180, 900, -100], [900, 600, 70], [900, 900, 100], [540, 380, 0]].map(([x, y, r], i) => (
          <Squiggle key={i} x={x} y={y} len={150} rot={r} phase={i} o={interpolate(f, [30 + i * 6, 50 + i * 6], [0, 1], clamp)} />
        ))}
        <Blob x={bx} y={by} color={mix(RED, ORG, t)} gas={t < 0.65} s={0.95} />
      </svg>
      {f > 60 && f < 165 && <Pill text="feel the back: warm! 🖐️" x={540} y={1360} at={60} bg={ORG} color={INK} size={48} />}
      {f > 175 && <Pill text="cools down ➜ turns liquid" x={540} y={1360} at={175} bg={SKY} color={INK} size={48} />}
      <Huh mood="laughing" x={960} y={1150} h={180} at={70} />
    </AbsoluteFill>
  );
};

const Nozzle: React.FC = () => {
  const f = useCurrentFrame();
  const ph3 = f >= 165;
  const bxp = interpolate(f, [15, 50, 105, 150], [220, 420, 640, 840], {...clamp});
  const inTube = bxp > 400 && bxp < 660;
  const sq = inTube ? 1 : 0;
  const cold = interpolate(f, [100, 135], [0, 1], clamp);
  const needleL = -40, needleR = interpolate(f, [100, 125], [-40, -140], {...clamp, easing: ease});
  const mini = spring({frame: f - 165, fps: FPS, config: {damping: 11}});
  const gauge = (x: number, a: number, lbl: string) => (
    <g transform={`translate(${x} 470)`}>
      <circle r={90} fill={CREAM} stroke={INK} strokeWidth={10} />
      <path d="M -66 30 A 72 72 0 1 1 66 30" fill="none" stroke={GREEN} strokeWidth={10} />
      <line x1={0} y1={0} x2={70 * Math.cos((a * Math.PI) / 180)} y2={70 * Math.sin((a * Math.PI) / 180)} stroke={RED} strokeWidth={10} strokeLinecap="round" />
      <circle r={12} fill={INK} />
      <text y={140} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff" stroke={INK} strokeWidth={6} paintOrder="stroke">{lbl}</text>
    </g>
  );
  return (
    <AbsoluteFill>
      {f < 50 ? <Big y={130} size={96} color="#fff">a tiny tube 🤏</Big>
        : f < 100 ? <Big y={130} size={100} at={50}>squeeeeze 😬</Big>
        : f < 165 ? <Big y={130} size={96} at={100}>pressure drops 📉</Big>
        : <Big y={130} size={96} at={165}>icy again 🥶 repeat!</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!ph3 && (
          <g>
            {gauge(240, needleL, 'high')}
            {gauge(840, needleR, 'low')}
            <rect x={40} y={720} width={400} height={200} rx={40} fill="#ffffff1c" stroke={INK} strokeWidth={12} />
            <rect x={640} y={720} width={400} height={200} rx={40} fill="#ffffff1c" stroke={INK} strokeWidth={12} />
            <rect x={640} y={720} width={400} height={200} rx={40} fill={ICE} opacity={cold * 0.6} stroke={INK} strokeWidth={12} />
            <rect x={420} y={800} width={240} height={40} fill="#ffffff1c" stroke={INK} strokeWidth={8} />
            <Blob x={bxp} y={820} color={mix(ORG, SKY, cold)} s={1.4} sx={inTube ? 1.8 : 1} sy={inTube ? 0.32 : 1} />
            {cold > 0.3 && Array.from({length: 6}).map((_, i) => (
              <text key={i} x={700 + (i % 3) * 120} y={i < 3 ? 760 + Math.sin(f / 5 + i) * 10 : 900 + Math.sin(f / 5 + i) * 10} fontSize={48} textAnchor="middle" opacity={cold}>{i % 2 ? '❄️' : '✨'}</text>
            ))}
            {sq > 0 && <text x={540} y={1000} textAnchor="middle" fontFamily="B8" fontSize={60} fill={YEL} stroke={INK} strokeWidth={6} paintOrder="stroke">squish!</text>}
          </g>
        )}
        {ph3 && (
          <g transform={`translate(540 860) scale(${0.82 * mini}) translate(-570 -860)`}>
            <LoopDiagram blobT={(f - 165) / 55} />
          </g>
        )}
      </svg>
      {!ph3 && f > 110 && <Pill text="capillary tube" x={540} y={1150} at={110} bg={TEAL} color={INK} size={50} />}
      {ph3 && <Pill text="and again, and again 🔁" x={540} y={1370} at={175} bg={PINK} size={48} />}
    </AbsoluteFill>
  );
};

const Door: React.FC = () => {
  const f = useCurrentFrame();
  const kit = spring({frame: f - 5, fps: FPS, config: {damping: 11}});
  const cyc = (f / 60) % 1;
  return (
    <AbsoluteFill>
      {f < 110 ? <Big y={130} size={96} color="#fff">door open = AC? 🤔</Big>
        : <Big y={130} size={110} at={110}>nope 🙅</Big>}
      <SwapCards before="open the fridge = cooler kitchen" after="heat just moves around the room 🔄" label="really..." at={22} y={330} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(420 1360) scale(${kit}) translate(-420 -1360)`}>
          <FridgeFront x={330} y={1050} w={180} h={320} open={1} />
          {f > 30 && (
            <g>
              <path d="M 320 1220 Q 180 1180 170 1080" fill="none" stroke={SKY} strokeWidth={12} strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-f * 3} />
              <path d="M 520 1120 Q 680 1060 650 1240" fill="none" stroke={RED} strokeWidth={12} strokeLinecap="round" strokeDasharray="22 16" strokeDashoffset={-f * 3} />
              <circle cx={170 + cyc * 0} cy={1080} r={14} fill={SKY} />
            </g>
          )}
        </g>
      </svg>
      {f > 165 && <Pill text="+ motor heat 🔥" x={720} y={1060} at={165} bg={RED} size={46} />}
      <Huh mood="laughing" x={930} y={1180} h={190} at={115} />
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const ph2 = f >= 150;
  const house = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const scroll = spring({frame: f - 152, fps: FPS, config: {damping: 10}});
  const unroll = interpolate(f, [158, 190], [0.05, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 75 ? <Big y={130} size={84} color="#fff">your AC? same trick ❄️</Big>
        : f < 150 ? <Big y={130} size={92} at={75}>hot side: outdoors ☀️</Big>
        : (
          <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
            <div style={{fontSize: 130}}>≈ <Count to={200} at={160} len={45} /></div>
            <div style={{fontSize: 60, color: '#fff'}}>years ago 📜</div>
          </div>
        )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!ph2 && (
          <g transform={`translate(480 1150) scale(${house}) translate(-480 -1150)`}>
            <polygon points="160,620 480,380 800,620" fill={PINK} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
            <rect x={200} y={620} width={560} height={560} fill={CREAM} stroke={INK} strokeWidth={12} />
            <rect x={240} y={1180} width={480} height={0} />
            <rect x={740} y={740} width={150} height={120} rx={14} fill={STEEL} stroke={INK} strokeWidth={8} />
            {[0, 1, 2, 3].map((i) => <line key={i} x1={760} y1={765 + i * 25} x2={870} y2={765 + i * 25} stroke={INK} strokeWidth={5} />)}
            {Array.from({length: 6}).map((_, i) => (
              <text key={i} x={270 + (i % 3) * 150} y={780 + Math.floor(i / 3) * 220 + ((f * 2 + i * 40) % 120)} fontSize={60} textAnchor="middle" opacity={interpolate(f, [10, 30], [0, 1], clamp)}>❄️</text>
            ))}
            <text x={480} y={1150} fontSize={120} textAnchor="middle">🛋️</text>
            {f > 70 && [0, 1, 2].map((i) => <Squiggle key={i} x={940 + i * 40} y={900 - i * 40} len={180} rot={30} phase={i} o={interpolate(f, [70 + i * 6, 90 + i * 6], [0, 1], clamp)} />)}
          </g>
        )}
        {ph2 && (
          <g transform={`translate(540 800) scale(${scroll}) rotate(-4)`}>
            <rect x={-330} y={-330 * unroll - 10} width={660} height={660 * unroll + 20} fill={CREAM} stroke={INK} strokeWidth={10} />
            <rect x={-360} y={-330 * unroll - 50} width={720} height={60} rx={30} fill="#E8D9A8" stroke={INK} strokeWidth={10} />
            <rect x={-360} y={330 * unroll - 10} width={720} height={60} rx={30} fill="#E8D9A8" stroke={INK} strokeWidth={10} />
            {unroll > 0.7 && (
              <g>
                <text y={-180} textAnchor="middle" fontFamily="B8" fontSize={80} fill={INK}>PATENT</text>
                {[0, 1, 2, 3].map((i) => <rect key={i} x={-240} y={-110 + i * 60} width={i === 3 ? 300 : 480} height={20} rx={10} fill="#B9A97A" />)}
                <g transform="translate(110 130) scale(0.9)">
                  <rect x={-90} y={-60} width={180} height={120} rx={16} fill="#fff" stroke={INK} strokeWidth={6} />
                  <circle cx={-30} cy={0} r={26} fill={SKY} stroke={INK} strokeWidth={4} />
                  <circle cx={40} cy={0} r={26} fill={RED} stroke={INK} strokeWidth={4} />
                  <path d="M -4 -14 L 14 -14 M -4 14 L 14 14" stroke={INK} strokeWidth={5} />
                </g>
                <circle cx={-190} cy={170} r={60} fill={RED} stroke={INK} strokeWidth={8} />
              </g>
            )}
          </g>
        )}
      </svg>
      {ph2 && f > 200 && <Pill text="1830s Britain" x={540} y={1300} at={200} bg={PURPLE} size={48} />}
      {!ph2 && f > 75 && <Pill text="cool inside, heat outside" x={480} y={1310} at={75} bg={TEAL} color={INK} size={46} />}
      {ph2 && <Huh mood="shocked" x={160} y={1150} h={200} at={170} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SKY}, nocold: {C: NoCold, hue: ORG}, loop: {C: Loop, hue: TEAL}, boil: {C: Boil, hue: SKY},
  squeeze: {C: Squeeze, hue: RED}, coils: {C: Coils, hue: ORG}, nozzle: {C: Nozzle, hue: PURPLE}, door: {C: Door, hue: PINK},
  twist: {C: Twist, hue: YEL}, cta: {C: CTA, hue: PINK},
};
