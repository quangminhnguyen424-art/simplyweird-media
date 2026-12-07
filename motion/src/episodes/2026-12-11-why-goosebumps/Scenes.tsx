import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'why we get goosebumps';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const SKIN = '#F2B48C', DERMIS = '#F9D6C0', FOLL = '#C9806A', MUSC = '#E0475F', HAIR = '#3B2A20', GREEN = '#5BC27A', PURPLE = '#9B5CFF', FUR = '#C98A4B', FURL = '#E0A866', MOUSE = '#A3A8BA';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const T: React.FC<{x: number; y: number; size?: number; children: React.ReactNode; o?: number; color?: string}> = ({x, y, size = 60, children, o = 1, color = '#fff'}) => (
  <text x={x} y={y} fontSize={size} textAnchor="middle" fontFamily="B8" fill={color} stroke={INK} strokeWidth={6} paintOrder="stroke" opacity={o}>{children}</text>
);

/* ---------- skin with hairs: geometry ---------- */
/** One hair pivots at its exit point E on the skin surface. up 0 = lying flat, 1 = standing. */
const geom = (hx: number, sy: number, up: number, sc: number) => {
  const a = ((25 + up * 65) * Math.PI) / 180;
  const dx = Math.cos(a), dy = -Math.sin(a);
  const E = {x: hx, y: sy};
  const fl = 110 * sc;
  const R = {x: E.x - fl * dx, y: E.y - fl * dy};
  const P = {x: E.x - 70 * sc * dx, y: E.y - 70 * sc * dy};
  const A = {x: E.x + 70 * sc, y: E.y + 45 * sc};
  return {a, dx, dy, E, R, P, A, fl};
};

type StripProps = {x0: number; x1: number; y: number; depth: number; hx: number[]; up: number[]; len: number; sc?: number; muscles?: boolean; hairW?: number; bump?: number};
const Strip: React.FC<StripProps> = ({x0, x1, y, depth, hx, up, len, sc = 1, muscles = true, hairW = 8, bump = 30}) => {
  const surf = (x: number) => y - hx.reduce((acc, h, i) => acc + up[i] * bump * sc * Math.exp(-(((x - h) / (45 * sc)) ** 2)), 0);
  const xs: number[] = [];
  for (let x = x0; x <= x1; x += 6) xs.push(x);
  xs.push(x1);
  const top = xs.map((x) => `${x},${surf(x)}`).join(' ');
  const layer = xs.map((x) => `${x},${surf(x) + 26 * sc}`).join(' ');
  return (
    <g>
      <polygon points={`${top} ${x1},${y + depth} ${x0},${y + depth}`} fill={SKIN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <polygon points={`${layer} ${x1},${y + depth - 4} ${x0},${y + depth - 4}`} fill={DERMIS} />
      {hx.map((h, i) => {
        const g = geom(h, surf(h), up[i], sc);
        return (
          <g key={i}>
            <line x1={g.E.x} y1={g.E.y + 4} x2={g.R.x} y2={g.R.y} stroke={FOLL} strokeWidth={16 * sc} strokeLinecap="round" />
            <circle cx={g.R.x} cy={g.R.y} r={12 * sc} fill={FOLL} stroke={INK} strokeWidth={3 * sc} />
            <line x1={g.R.x} y1={g.R.y} x2={g.E.x} y2={g.E.y} stroke={HAIR} strokeWidth={hairW * sc * 0.6} strokeLinecap="round" />
            {muscles && <line x1={g.P.x} y1={g.P.y} x2={g.A.x} y2={g.A.y} stroke={MUSC} strokeWidth={(9 + 7 * up[i]) * sc} strokeLinecap="round" />}
          </g>
        );
      })}
      {hx.map((h, i) => {
        const g = geom(h, surf(h), up[i], sc);
        return <line key={i} x1={g.E.x} y1={g.E.y} x2={g.E.x + len * g.dx} y2={g.E.y + len * g.dy} stroke={HAIR} strokeWidth={hairW * sc} strokeLinecap="round" />;
      })}
    </g>
  );
};

const sp = (f: number, at: number, damping = 9) => spring({frame: f - at, fps: FPS, config: {damping, stiffness: 170}});

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const hx = [140, 255, 370, 485, 600, 715, 830, 945];
  const up = hx.map((_, i) => sp(f, 160 + i * 4));
  const icons = ['❄️', '👻', '🎵'];
  const zin = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  return (
    <AbsoluteFill>
      {f < 90 ? <Big y={130} size={92} color="#fff">thousands of tiny muscles 💪</Big>
        : f < 150 ? <Big y={130} size={100} at={90}>doing... nothing 😴</Big>
        : <Slam words={['UNTIL...']} at={150} y={130} size={130} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 1000) scale(${zin}) translate(-540 -1000)`}>
          <Strip x0={60} x1={1020} y={880} depth={400} hx={hx} up={up} len={200} sc={1.15} />
        </g>
        {f > 90 && f < 160 && [0, 1, 2].map((i) => (
          <T key={i} x={[300, 560, 820][i]} y={1180 - ((f - 90 + i * 15) % 45) * 2} size={52} color={SKY} o={interpolate(f, [150, 160], [1, 0], clamp)}>z</T>
        ))}
        {f > 150 && icons.map((e, i) => {
          const s = sp(f, 158 + i * 18);
          return <text key={i} x={[230, 540, 850][i]} y={560 + Math.sin(f / 5 + i) * 10} fontSize={150 * s} textAnchor="middle">{e}</text>;
        })}
      </svg>
      {f > 30 && f < 150 && <Pill text="your skin, up close 🔍" x={540} y={460} at={30} bg={TEAL} color={INK} size={48} />}
      {f > 200 && <Pill text="ZING! 🐔" x={540} y={1360} at={200} bg={PINK} size={54} />}
      <Huh mood="shocked" x={920} y={1120} h={210} at={165} />
    </AbsoluteFill>
  );
};

const Muscle: React.FC = () => {
  const f = useCurrentFrame();
  const up = sp(f, 110, 10);
  const zin = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  const g = geom(540, 800, up, 3);
  return (
    <AbsoluteFill>
      {f < 100 ? <Big y={130} size={100} color="#fff">1 hair = 1 muscle</Big>
        : f < 170 ? <Slam words={['SQUEEZE!']} at={100} y={130} size={140} />
        : <Big y={130} size={96} at={170}>= a goose bump 🐔</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 1000) scale(${zin}) translate(-540 -1000)`}>
          <Strip x0={40} x1={1040} y={800} depth={480} hx={[540]} up={[up]} len={380} sc={3} hairW={7} bump={22} />
        </g>
        {f > 100 && f < 170 && [0, 1, 2].map((i) => (
          <path key={i} d={`M ${g.A.x + 40 + i * 26} ${g.A.y - 30} l 22 -22`} stroke={YEL} strokeWidth={10} strokeLinecap="round" opacity={(f / 3 + i) % 2 < 1 ? 1 : 0.3} />
        ))}
      </svg>
      {f > 25 && <Pill text="arrector pili 💪" x={760} y={1340} at={25} bg={MUSC} size={50} />}
      {f > 45 && f < 170 && <Pill text="hair" x={g.E.x + 330 * g.dx + 90} y={g.E.y + 330 * g.dy} at={45} bg={CREAM} color={INK} size={44} />}
      {f > 185 && <Pill text="the bump 👆" x={300} y={640} at={185} bg={YEL} color={INK} size={48} />}
    </AbsoluteFill>
  );
};

const Signal: React.FC = () => {
  const f = useCurrentFrame();
  const hx = [150, 280, 410, 540, 670, 800, 930];
  const arrive = 105;
  const up = hx.map((h) => sp(f, arrive + 8 + Math.abs(h - 540) / 40));
  const nerve = 'M 200 600 C 200 820 540 760 540 1000 L 540 1185';
  const draw = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const pulse = interpolate(f, [60, arrive], [0, 1], clamp);
  const spread = interpolate(f, [arrive, arrive + 25], [0, 1], {...clamp, easing: ease});
  const brain = spring({frame: f - 2, fps: FPS, config: {damping: 10}});
  const zap = f > 55 && f < 110 && Math.floor(f / 3) % 2 === 0;
  return (
    <AbsoluteFill>
      {f < 70 ? <Big y={130} size={96} color="#fff">you don't get a vote 🙅</Big>
        : f < 150 ? <Big y={130} size={100} at={70}>fight or flight ⚡</Big>
        : <Slam words={['ALL', 'AT', 'ONCE!']} at={150} y={130} size={124} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Strip x0={60} x1={1020} y={1000} depth={290} hx={hx} up={up} len={150} sc={1.05} />
        <path d={nerve} fill="none" stroke={INK} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        <path d={nerve} fill="none" stroke={YEL} strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - draw} />
        <line x1={540 - 430 * spread} y1={1185} x2={540 + 430 * spread} y2={1185} stroke={YEL} strokeWidth={12} strokeLinecap="round" />
        {spread > 0 && hx.map((h, i) => <line key={i} x1={h} y1={1185} x2={h + 40} y2={1110} stroke={YEL} strokeWidth={7} opacity={spread} />)}
        {pulse > 0 && pulse < 1 && (
          <path d={nerve} fill="none" stroke="#fff" strokeWidth={26} strokeLinecap="round" pathLength={1} strokeDasharray="0.06 1" strokeDashoffset={-pulse * 0.94} />
        )}
        <g transform={`translate(200 500) scale(${brain})`}>
          <ellipse rx={130} ry={100} fill="#FF9BB8" stroke={INK} strokeWidth={10} />
          <path d="M -80 -20 Q -50 -60 -10 -30 Q 30 -70 70 -20 M -90 30 Q -40 0 0 30 Q 40 0 90 30" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
          {zap && <path d="M 120 -110 l -30 50 l 30 0 l -30 50" fill="none" stroke={YEL} strokeWidth={12} strokeLinejoin="round" />}
        </g>
        {['❄️', '👻'].map((e, i) => (
          <text key={i} x={[420, 560][i]} y={[480, 600][i] + Math.sin(f / 5 + i * 2) * 12} fontSize={110 * sp(f, 8 + i * 10)} textAnchor="middle">{e}</text>
        ))}
      </svg>
      {f > 80 && <Pill text="involuntary 🤷" x={540} y={1360} at={80} bg={ORG} color={INK} size={50} />}
      <Huh mood="thinking" x={900} y={400} h={220} at={30} />
    </AbsoluteFill>
  );
};

const Critter: React.FC<{cx: number; cy: number; r: number; up: number}> = ({cx, cy, r, up}) => {
  const f = useCurrentFrame();
  const n = 64;
  const len = 40 + up * 55;
  return (
    <g>
      <circle cx={cx} cy={cy} r={r + len * 0.9} fill={ORG} opacity={0.45 * up} />
      <circle cx={cx} cy={cy} r={r + len * 0.55} fill={YEL} opacity={0.35 * up} />
      <polygon points={`${cx - 130},${cy - 130} ${cx - 150},${cy - 260} ${cx - 50},${cy - 175}`} fill={FUR} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <polygon points={`${cx + 130},${cy - 130} ${cx + 150},${cy - 260} ${cx + 50},${cy - 175}`} fill={FUR} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {Array.from({length: n}).map((_, k) => {
        const th = (k / n) * Math.PI * 2;
        const bx = cx + r * 0.92 * Math.cos(th), by = cy + r * 0.92 * Math.sin(th);
        const d = th + (1 - up) * 1.15 + Math.sin(f / 6 + k) * 0.05;
        return <line key={k} x1={bx} y1={by} x2={bx + len * Math.cos(d)} y2={by + len * Math.sin(d)} stroke={FUR} strokeWidth={16} strokeLinecap="round" />;
      })}
      <circle cx={cx} cy={cy} r={r} fill={FURL} stroke={INK} strokeWidth={8} />
      <circle cx={cx - 60} cy={cy - 30} r={20} fill={INK} />
      <circle cx={cx + 60} cy={cy - 30} r={20} fill={INK} />
      <circle cx={cx - 54} cy={cy - 36} r={6} fill="#fff" />
      <circle cx={cx + 66} cy={cy - 36} r={6} fill="#fff" />
      <ellipse cx={cx} cy={cy + 20} rx={22} ry={15} fill={INK} />
      <path d={`M ${cx - 40} ${cy + 55} Q ${cx} ${cy + 85} ${cx + 40} ${cy + 55}`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
    </g>
  );
};

const Fur: React.FC = () => {
  const f = useCurrentFrame();
  const up = sp(f, 45, 10);
  const pop = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      {f < 60 ? <Big y={130} size={100} color="#fff">furry animal? 🐾</Big>
        : f < 130 ? <Big y={130} size={92} at={60}>hairs up = warm air 🔥</Big>
        : <Big y={130} size={92} at={130}>a puffy jacket 🧥</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 820) scale(${pop}) translate(-540 -820)`}>
          <Critter cx={540} cy={820} r={190} up={up} />
        </g>
        {[[-1, 640], [1, 760], [-1, 980], [1, 1080]].map(([side, y], i) => {
          const t = ((f + i * 22) % 70) / 70;
          const edge = 540 + side * (190 + 40 + up * 100);
          const start = side < 0 ? 40 : 1040;
          const reach = interpolate(t, [0, 0.55, 1], [start, edge, up > 0.5 ? start + (edge - start) * 0.4 : edge]);
          return (
            <g key={i} opacity={interpolate(t, [0, 0.1, 0.85, 1], [0, 1, 1, 0])}>
              <text x={reach} y={y} fontSize={64} textAnchor="middle">❄️</text>
            </g>
          );
        })}
      </svg>
      {f > 80 && <Pill text="trapped warm air ✨" x={540} y={1260} at={80} bg={ORG} color={INK} size={50} />}
      {f > 140 && <Pill text="cold stays out 🥶🚫" x={540} y={1360} at={140} bg={SKY} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Porcupine: React.FC<{up: number}> = ({up}) => {
  const f = useCurrentFrame();
  const cx = 500, cy = 900, rx = 260, ry = 150;
  const n = 34;
  return (
    <g>
      {Array.from({length: n}).map((_, k) => {
        const phi = Math.PI * (0.95 - (k / (n - 1)) * 0.85);
        const bx = cx + rx * 0.9 * Math.cos(phi), by = cy - ry * 0.9 * Math.sin(phi);
        let nx = Math.cos(phi) / rx, ny = -Math.sin(phi) / ry;
        const nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
        const fx = -0.97, fy = -0.25;
        let dx = fx + (nx - fx) * up, dy = fy + (ny - fy) * up;
        const dl = Math.hypot(dx, dy); dx /= dl; dy /= dl;
        const L = 120 + up * 70 + (k % 3) * 18;
        const w = Math.sin(f / 3 + k) * up * 2;
        return (
          <g key={k}>
            <line x1={bx} y1={by} x2={bx + L * dx + w} y2={by + L * dy} stroke={INK} strokeWidth={14} strokeLinecap="round" />
            <line x1={bx} y1={by} x2={bx + L * 0.8 * dx + w} y2={by + L * 0.8 * dy} stroke="#F3E6C8" strokeWidth={8} strokeLinecap="round" />
          </g>
        );
      })}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#7A5A3A" stroke={INK} strokeWidth={10} />
      <circle cx={cx + 250} cy={cy + 40} r={95} fill="#B08660" stroke={INK} strokeWidth={10} />
      <circle cx={cx + 270} cy={cy + 10} r={14} fill={INK} />
      <path d={`M ${cx + 250} ${cy - 20} l 40 ${-10 - up * 8}`} stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <circle cx={cx + 340} cy={cy + 50} r={18} fill={INK} />
      {[-120, -20, 80, 170].map((x, i) => <rect key={i} x={cx + x} y={cy + 125} width={40} height={50} rx={14} fill="#5C4329" stroke={INK} strokeWidth={7} />)}
    </g>
  );
};

const Scary: React.FC = () => {
  const f = useCurrentFrame();
  const up = sp(f, 70, 8);
  const m = interpolate(f, [140, 165], [0, 1], {...clamp, easing: ease});
  const pop = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const dog = sp(f, 150, 10);
  const hack = sp(f, 185, 8);
  return (
    <AbsoluteFill>
      {f < 70 ? <Big y={130} size={100} color="#fff">look BIGGER 😤</Big>
        : f < 140 ? <Slam words={['QUILLS', 'UP!']} at={70} y={130} size={130} />
        : <Big y={130} size={100} at={140}>dogs do it too 🐕</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(${-150 * m} ${-170 * m}) translate(540 900) scale(${pop * (1 - 0.4 * m)}) translate(-540 -900)`}>
          <ellipse cx={500} cy={880} rx={300 + up * 120} ry={190 + up * 110} fill="none" stroke={YEL} strokeWidth={6} strokeDasharray="20 16" opacity={up * (1 - m)} />
          <Porcupine up={up} />
        </g>
        {m > 0 && (
          <g transform={`translate(760 1130) scale(${dog})`}>
            <text y={90} fontSize={260} textAnchor="middle">🐕</text>
            {[-60, -20, 20, 60].map((x, i) => (
              <line key={i} x1={x} y1={-90} x2={x + 6} y2={-90 - 60 * hack} stroke={YEL} strokeWidth={12} strokeLinecap="round" />
            ))}
          </g>
        )}
      </svg>
      {f > 30 && f < 140 && <Pill text="scared porcupine 🦔" x={540} y={1300} at={30} bg={RED} size={50} />}
      {f > 185 && <Pill text="hackles up!" x={760} y={1370} at={185} bg={YEL} color={INK} size={48} />}
    </AbsoluteFill>
  );
};

const Human: React.FC = () => {
  const f = useCurrentFrame();
  const hx = [150, 250, 350, 450, 550, 650, 750, 850, 950];
  const up = hx.map((_, i) => sp(f, 80 + i * 3));
  const bars = interpolate(f, [10, 50], [0, 1], {...clamp, easing: ease});
  const ghost = f > 95 && f < 165 ? (Math.floor(f / 5) % 3 === 0 ? 0.25 : 0.8) : 0;
  const ape = sp(f, 165, 9);
  return (
    <AbsoluteFill>
      {f < 80 ? <Big y={130} size={96} color="#fff">humans? we lost the fur 🧍</Big>
        : f < 165 ? <Big y={130} size={92} at={80}>fluffing... nothing 🤷</Big>
        : <Big y={130} size={96} at={165}>a leftover 🦍</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {f < 165 && (
          <g fontFamily="B8" fontSize={46}>
            <T x={250} y={440} size={46}>porcupine</T>
            <rect x={420} y={398} width={560 * bars} height={56} rx={28} fill={ORG} stroke={INK} strokeWidth={6} />
            <T x={250} y={540} size={46}>you</T>
            <rect x={420} y={498} width={40 * bars} height={56} rx={28} fill={SKIN} stroke={INK} strokeWidth={6} />
            <T x={560} y={540} size={40} color={YEL} o={bars}>← hmm</T>
          </g>
        )}
        {f >= 165 && (
          <g transform={`translate(540 560) scale(${ape})`}>
            <text y={90} fontSize={240} textAnchor="middle">🦍</text>
          </g>
        )}
        <path d="M 70 860 L 120 790 L 170 860 L 220 790 L 270 860 L 320 790 L 370 860 L 420 790 L 470 860 L 520 790 L 570 860 L 620 790 L 670 860 L 720 790 L 770 860 L 820 790 L 870 860 L 920 790 L 970 860 L 1010 800"
          fill="none" stroke={SKY} strokeWidth={10} strokeDasharray="18 14" opacity={ghost} strokeLinejoin="round" />
        {ghost > 0 && <T x={540} y={760} size={54} color={SKY} o={ghost}>coat not found 🫥</T>}
        <Strip x0={60} x1={1020} y={900} depth={300} hx={hx} up={up} len={45} sc={0.9} hairW={6} />
      </svg>
      <Huh mood="laughing" x={180} y={1120} h={190} at={170} />
      {f > 175 && <Pill text="from hairy ancestors" x={620} y={1360} at={175} bg={YEL} color={INK} size={48} />}
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const up = 0.35 + Math.sin(f / 12) * 0.05;
  const g = geom(440, 680, up, 2.4);
  const M = {x: (g.P.x + g.A.x) / 2, y: (g.P.y + g.A.y) / 2};
  const S = {x: g.E.x - g.fl * 0.75 * g.dx - 70, y: g.E.y - g.fl * 0.75 * g.dy + 20};
  const nerve = `M 1040 1250 C 860 1250 ${M.x + 200} ${M.y + 220} ${M.x} ${M.y}`;
  const branch = `M ${M.x} ${M.y} Q ${M.x - 40} ${S.y + 90} ${S.x + 30} ${S.y + 10}`;
  const d1 = interpolate(f, [90, 135], [0, 1], {...clamp, easing: ease});
  const d2 = interpolate(f, [150, 185], [0, 1], {...clamp, easing: ease});
  const glow = f > 185 ? 0.6 + Math.sin(f / 4) * 0.4 : 0;
  const pop = spring({frame: f - 72, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      {f < 72 ? <Slam words={['IT GETS', 'WEIRDER']} at={4} y={130} size={120} gap={10} />
        : (
          <div style={{position: 'absolute', top: 110, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
            <div style={{fontSize: 130}}>{Math.round(interpolate(f, [74, 104], [1990, 2020], {...clamp, easing: ease}))}</div>
          </div>
        )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 980) scale(${f < 72 ? 0.0001 : pop}) translate(-540 -980)`}>
          <Strip x0={40} x1={1040} y={680} depth={620} hx={[440]} up={[up]} len={260} sc={2.4} hairW={7} bump={20} />
          <path d={nerve} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d1} />
          <path d={nerve} fill="none" stroke={YEL} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d1} />
          <path d={branch} fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d2} />
          <path d={branch} fill="none" stroke={YEL} strokeWidth={11} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - d2} />
          {[[0, 0], [34, -18], [30, 22], [-6, 34], [-30, 6]].map(([dx, dy], i) => (
            <g key={i}>
              <circle cx={S.x + dx} cy={S.y + dy} r={30} fill={GREEN} opacity={glow * 0.5} />
              <circle cx={S.x + dx} cy={S.y + dy} r={17} fill={GREEN} stroke={INK} strokeWidth={5} />
            </g>
          ))}
        </g>
      </svg>
      {f > 80 && <Pill text="Harvard · in mice 🐭" x={540} y={300} at={80} bg={PURPLE} size={50} />}
      {f > 100 && <Pill text="goosebump nerve ⚡" x={760} y={1150} at={100} bg={YEL} color={INK} size={44} />}
      {f > 190 && <Pill text="hair stem cells 🌱" x={540} y={1340} at={190} bg={GREEN} color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const Mouse: React.FC<{g: number}> = ({g}) => {
  const f = useCurrentFrame();
  const cx = 500, cy = 960, rx = 250, ry = 160;
  const n = 40;
  const shiver = Math.sin(f * 2.2) * (1 - g) * 3;
  return (
    <g transform={`translate(${shiver} 0)`}>
      <path d={`M ${cx - rx + 10} ${cy + 40} C ${cx - rx - 120} ${cy + 80} ${cx - rx - 100} ${cy + 200} ${cx - rx - 200} ${cy + 170}`} fill="none" stroke="#F2A3B5" strokeWidth={14} strokeLinecap="round" />
      {Array.from({length: n}).map((_, k) => {
        const phi = Math.PI * (1.05 - (k / (n - 1)) * 1.1);
        const bx = cx + rx * 0.95 * Math.cos(phi), by = cy - ry * 0.95 * Math.sin(phi);
        let nx = Math.cos(phi) / rx, ny = -Math.sin(phi) / ry;
        const nl = Math.hypot(nx, ny); nx /= nl; ny /= nl;
        const L = 10 + g * 60 + (k % 2) * 10 * g;
        return <line key={k} x1={bx} y1={by} x2={bx + L * nx} y2={by + L * ny} stroke="#7D8296" strokeWidth={14} strokeLinecap="round" />;
      })}
      <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={MOUSE} stroke={INK} strokeWidth={10} />
      <circle cx={cx + 200} cy={cy - 120} r={70} fill={MOUSE} stroke={INK} strokeWidth={10} />
      <circle cx={cx + 200} cy={cy - 120} r={40} fill="#F2A3B5" />
      <circle cx={cx + 250} cy={cy - 40} r={105} fill={MOUSE} stroke={INK} strokeWidth={10} />
      <circle cx={cx + 285} cy={cy - 60} r={14} fill={INK} />
      <circle cx={cx + 352} cy={cy - 20} r={16} fill="#F2A3B5" stroke={INK} strokeWidth={5} />
      {[-14, 0, 14].map((d, i) => <line key={i} x1={cx + 340} y1={cy - 15 + d} x2={cx + 420} y2={cy - 25 + d * 2} stroke={INK} strokeWidth={4} />)}
      {[-150, -40, 70, 160].map((x, i) => <ellipse key={i} cx={cx + x} cy={cy + 160} rx={34} ry={16} fill="#F2A3B5" stroke={INK} strokeWidth={6} />)}
    </g>
  );
};

const Grow: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [75, 200], [0, 1], {...clamp, easing: ease});
  const card = sp(f, 60, 11);
  const pop = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      {f < 70 ? <Big y={130} size={100} color="#fff">cold that lasts ❄️</Big>
        : f < 150 ? <Big y={130} size={92} at={70}>stem cells wake up 🌱</Big>
        : <Big y={130} size={92} at={150}>new hair in under 2 weeks</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {Array.from({length: 12}).map((_, i) => (
          <text key={i} x={60 + i * 88} y={300 + ((f * (2 + (i % 3)) + i * 97) % 1050)} fontSize={44} textAnchor="middle" opacity={0.75}>❄️</text>
        ))}
        <g transform={`translate(540 1000) scale(${pop}) translate(-540 -1000)`}>
          <Mouse g={g} />
        </g>
        <g transform={`translate(800 500) scale(${card})`}>
          <rect x={-120} y={-110} width={240} height={220} rx={24} fill={CREAM} stroke={INK} strokeWidth={8} />
          <rect x={-120} y={-110} width={240} height={60} rx={24} fill={RED} stroke={INK} strokeWidth={8} />
          <text y={-62} textAnchor="middle" fontFamily="B8" fontSize={40} fill="#fff">DAY</text>
        </g>
      </svg>
      {f > 60 && (
        <div style={{position: 'absolute', left: 800, top: 525, transform: `translate(-50%,-50%) scale(${card})`, fontFamily: 'B8', fontSize: 110, color: INK}}>
          <Count to={14} from={1} at={75} len={125} />
        </div>
      )}
      {f > 150 && <Pill text="winter coat factory 🏭" x={540} y={1350} at={150} bg={GREEN} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

const Music: React.FC = () => {
  const f = useCurrentFrame();
  const hx = [130, 230, 330, 430, 530, 630, 730, 830, 930];
  const up = hx.map((_, i) => sp(f, 70 + i * 5) * (0.85 + 0.15 * Math.sin(f / 5 - i)));
  const head = spring({frame: f - 2, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      {f < 70 ? <Big y={130} size={100} color="#fff">an amazing song 🎵</Big>
        : f < 150 ? <Big y={130} size={96} at={70}>same muscles 💪</Big>
        : <Slam words={['FRISSON ✨']} at={150} y={130} size={130} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(260 560) scale(${head * (1 + Math.sin(f / 4) * 0.03)})`}>
          <text y={80} fontSize={230} textAnchor="middle">🎧</text>
        </g>
        {Array.from({length: 6}).map((_, i) => {
          const t = ((f + i * 18) % 80) / 80;
          return <text key={i} x={360 + t * 520} y={520 + Math.sin(t * 6 + i) * 60 + t * 260} fontSize={70} textAnchor="middle" opacity={interpolate(t, [0, 0.15, 0.8, 1], [0, 1, 1, 0])}>{i % 2 ? '🎶' : '🎵'}</text>;
        })}
        <Strip x0={60} x1={1020} y={980} depth={300} hx={hx} up={up} len={80} sc={1} hairW={6} />
      </svg>
      {f > 95 && <Pill text="emotion, not cold ❤️" x={540} y={1360} at={95} bg={PINK} size={50} />}
      <Huh mood="shocked" x={880} y={330} h={230} at={150} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SKY}, muscle: {C: Muscle, hue: PINK}, signal: {C: Signal, hue: ORG}, fur: {C: Fur, hue: TEAL},
  scary: {C: Scary, hue: RED}, human: {C: Human, hue: YEL}, twist: {C: Twist, hue: PURPLE}, grow: {C: Grow, hue: GREEN},
  music: {C: Music, hue: PINK}, cta: {C: CTA, hue: PINK},
};
