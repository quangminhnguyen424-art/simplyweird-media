import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '5 things that are secretly radioactive';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const LIME = '#B6F23A', GLOW = '#7CFF6B', BROWN = '#8A5A33', BROWN2 = '#5E3B1E', LEAF = '#3BB273', LEAF2 = '#2A8A57', SOIL = '#4A3426',
  SKIN = '#E7A97C', SKIN2 = '#C98B5E', PURPLE = '#9b5cff', GREY = '#C9D3DE', GREY2 = '#8597AB', BED = '#5B7FD6', BED2 = '#3F5FB0';

const N5 = 5;
const svg = (children: React.ReactNode, h = 1420) => <svg width={1080} height={h} style={{position: 'absolute', top: 0}}>{children}</svg>;
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lerp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {...clamp, easing: ease});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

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

const Card: React.FC<{at: number; x: number; y: number; children: React.ReactNode; size?: number; bg?: string; color?: string; rot?: number}> = ({at, x, y, children, size = 56, bg = CREAM, color = INK, rot = 0}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${sp(f, at, 10)}) rotate(${rot}deg)`, background: bg, borderRadius: 26, padding: '8px 30px', boxShadow: OUT,
      fontFamily: 'B8', fontSize: size, color, whiteSpace: 'nowrap', textAlign: 'center', lineHeight: 1.05}}>{children}</div>
  );
};

/* ---------- drawings (flat vector, thick ink outline) ---------- */

/** Radiation trefoil. Origin = centre. */
const Trefoil: React.FC<{r?: number; fill?: string; bg?: string; spin?: number}> = ({r = 60, fill = INK, bg = YEL, spin = 0}) => {
  const ri = r * 0.24, ro = r * 0.86;
  const pt = (a: number, rr: number) => `${(Math.cos((a * Math.PI) / 180) * rr).toFixed(1)} ${(Math.sin((a * Math.PI) / 180) * rr).toFixed(1)}`;
  const sector = (c: number) => `M ${pt(c - 30, ri)} L ${pt(c - 30, ro)} A ${ro} ${ro} 0 0 1 ${pt(c + 30, ro)} L ${pt(c + 30, ri)} A ${ri} ${ri} 0 0 0 ${pt(c - 30, ri)} Z`;
  return (
    <g transform={`rotate(${spin})`}>
      <circle r={r} fill={bg} stroke={INK} strokeWidth={r * 0.12} />
      {[-90, 30, 150].map((c) => <path key={c} d={sector(c)} fill={fill} />)}
      <circle r={ri * 0.62} fill={fill} />
    </g>
  );
};

/** Banana. Origin = centre, ~460 wide. */
const Banana: React.FC<{}> = () => (
  <g>
    <path d="M -225 -70 Q -150 130 40 120 Q 190 105 235 -60 Q 238 -80 222 -78 Q 170 40 30 50 Q -130 55 -195 -80 Z" fill={YEL} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M -160 -10 Q -60 80 80 70" fill="none" stroke="#E6B92A" strokeWidth={8} strokeLinecap="round" />
    <path d="M 222 -78 L 236 -120 L 258 -112 L 238 -60 Z" fill={BROWN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <circle cx={-212} cy={-76} r={10} fill={BROWN2} />
  </g>
);

/** Small banana for piles. */
const MiniBanana: React.FC<{}> = () => (
  <path d="M -45 -14 Q -30 26 8 24 Q 38 21 47 -12 Q 44 -16 41 -14 Q 34 8 6 10 Q -26 11 -39 -16 Z" fill={YEL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
);

/** Brazil nut (wedge). Origin = centre. */
const Nut: React.FC<{}> = () => (
  <g>
    <path d="M -70 40 Q -80 -10 -10 -60 Q 20 -78 40 -60 Q 85 -10 70 40 Q 0 62 -70 40 Z" fill={BROWN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d="M -10 -58 Q -4 0 0 52" fill="none" stroke={BROWN2} strokeWidth={6} />
    <path d="M -40 -20 Q -30 -36 -16 -42" fill="none" stroke="#B07A4A" strokeWidth={6} strokeLinecap="round" />
  </g>
);

/** Smoke alarm, top view. Origin = centre, r 150. */
const Alarm: React.FC<{blink?: boolean}> = ({blink}) => (
  <g>
    <circle r={150} fill="#F4F6F8" stroke={INK} strokeWidth={10} />
    <circle r={108} fill={GREY} stroke={INK} strokeWidth={6} />
    {[-60, -30, 0, 30, 60].map((y) => <line key={y} x1={-Math.sqrt(108 * 108 - y * y) + 14} y1={y} x2={Math.sqrt(108 * 108 - y * y) - 14} y2={y} stroke={GREY2} strokeWidth={9} strokeLinecap="round" />)}
    <circle cx={92} cy={-92} r={14} fill={blink ? RED : '#7A2A2A'} stroke={INK} strokeWidth={5} />
  </g>
);

/** Generic person, front, head + body. Origin = feet centre, ~520 tall. */
const Person: React.FC<{f: number}> = ({f}) => {
  const blink = Math.abs(Math.sin(f / 31)) > 0.97 ? 2 : 12;
  return (
    <g>
      <path d="M -150 0 L -150 -250 Q -150 -330 -70 -330 L 70 -330 Q 150 -330 150 -250 L 150 0 Z" fill={TEAL} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <rect x={-30} y={-370} width={60} height={50} fill={SKIN2} stroke={INK} strokeWidth={8} />
      <circle cx={0} cy={-440} r={95} fill={SKIN} stroke={INK} strokeWidth={10} />
      <path d="M -95 -460 Q -90 -545 0 -540 Q 90 -545 95 -460 Q 60 -500 0 -495 Q -60 -500 -95 -460 Z" fill={BROWN2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={-34} cy={-440} rx={11} ry={blink} fill={INK} />
      <ellipse cx={34} cy={-440} rx={11} ry={blink} fill={INK} />
      <path d="M -30 -395 Q 0 -372 30 -395" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

/** Zig-zag "ray" burst at a point. */
const Rays: React.FC<{x: number; y: number; k: number; color?: string; n?: number; len?: number}> = ({x, y, k, color = GLOW, n = 6, len = 60}) => (
  <g transform={`translate(${x} ${y})`} opacity={k > 0 ? 1 - k : 0}>
    {Array.from({length: n}).map((_, i) => {
      const a = (i / n) * Math.PI * 2, r0 = 14 + k * len * 0.6, r1 = r0 + 22;
      return <line key={i} x1={Math.cos(a) * r0} y1={Math.sin(a) * r0} x2={Math.cos(a) * r1} y2={Math.sin(a) * r1} stroke={color} strokeWidth={7} strokeLinecap="round" />;
    })}
    <circle r={10 * (1 - k) + 4} fill={color} stroke={INK} strokeWidth={3} />
  </g>
);

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const items = [
    {at: 22, x: 230, el: <g transform="scale(0.5)"><Banana /></g>, label: 'kitchen', bg: YEL},
    {at: 46, x: 540, el: <g transform="scale(0.62)"><Alarm blink={f % 30 < 15} /></g>, label: 'ceiling', bg: '#fff'},
    {at: 72, x: 850, el: <g transform="translate(0 150) scale(0.42)"><Person f={f} /></g>, label: 'you!', bg: TEAL},
  ];
  return (
    <AbsoluteFill>
      <Slam words={['SECRETLY', 'RADIOACTIVE']} at={0} y={210} size={120} color={GLOW} />
      {svg(<>
        {items.map((it, i) => {
          if (f < it.at) return null;
          const s = sp(f, it.at, 9);
          const wob = Math.sin((f + i * 20) / 9) * 4;
          return (
            <g key={i} transform={`translate(${it.x} ${780 + wob}) scale(${s})`}>
              <circle r={150} fill="#ffffff12" stroke={GLOW} strokeWidth={6} strokeDasharray="18 14" transform={`rotate(${f * 1.5})`} />
              {it.el}
              <g transform="translate(110 -120)"><Trefoil r={44} spin={f * 2} /></g>
            </g>
          );
        })}
      </>)}
      {items.map((it, i) => <Tag key={i} t={it.label} x={it.x} y={990} at={it.at + 8} bg={it.bg} color={INK} size={46} />)}
      {f > 140 && (
        <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 140, 9)})`}}>
          {[5, 4, 3, 2, 1].map((n, i) => (
            <span key={n} style={{display: 'inline-block', margin: '0 12px', width: 110, height: 110, lineHeight: '110px', borderRadius: 24, fontFamily: 'B8', fontSize: 70,
              background: f > 150 + i * 8 ? GLOW : '#ffffff22', color: INK, boxShadow: OUT, transform: `translateY(${f > 150 + i * 8 ? -10 * Math.max(0, 1 - (f - 150 - i * 8) / 10) : 0}px)`}}>{n}</span>
          ))}
        </div>
      )}
      <Huh mood="shocked" x={940} y={1240} h={170} at={90} />
    </AbsoluteFill>
  );
};

const BananaScene: React.FC = () => {
  const f = useCurrentFrame();
  const s = sp(f, 18, 9);
  const zoom = lerp(f, 60, 95);
  // potassium atoms inside the banana; a few are K-40 that flash
  const atoms = Array.from({length: 26}).map((_, i) => { const x = -170 + rnd(i) * 350; return {x, y: 80 - 140 * Math.pow(x / 200, 2) + (rnd(i + 50) - 0.5) * 28, hot: i % 9 === 3}; });
  return (
    <AbsoluteFill>
      <Counter n={1} of={N5} color={YEL} />
      <Tag t="bananas" x={540} y={260} at={4} bg={YEL} color={INK} size={60} />
      {svg(<>
        <g transform={`translate(540 ${720 + Math.sin(f / 12) * 8}) scale(${s * (1.25 + zoom * 0.25)}) rotate(${-6 + Math.sin(f / 20) * 3})`}>
          <Banana />
          {f > 50 && atoms.map((a, i) => {
            const on = a.hot && f > 90;
            const pulse = on ? ((f - 90 - i * 3) % 36) / 36 : 0;
            return (
              <g key={i} opacity={lerp(f, 50 + i, 60 + i)}>
                <circle cx={a.x} cy={a.y} r={on ? 11 : 7} fill={on ? GLOW : '#fff'} stroke={INK} strokeWidth={3} />
                {on && <circle cx={a.x} cy={a.y} r={10 + pulse * 46} fill="none" stroke={GLOW} strokeWidth={5} opacity={1 - pulse} />}
              </g>
            );
          })}
        </g>
      </>)}
      <Tag t="potassium" x={330} y={470} at={52} bg="#fff" color={INK} size={46} />
      <Tag t="a tiny slice: K-40 ☢" x={640} y={1000} at={96} bg={GLOW} color={INK} size={48} />
      <Card at={170} x={540} y={1200} size={84} bg={CREAM}>≈ 0.1 <span style={{color: PINK}}>µSv</span></Card>
      <Tag t="per banana" x={540} y={1310} at={185} bg={YEL} color={INK} size={40} />
      <Huh mood="curious" x={140} y={1150} h={170} at={120} />
    </AbsoluteFill>
  );
};

const PileScene: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.round(lerp(f, 12, 100, 0, 100));
  const flush = lerp(f, 170, 230);
  return (
    <AbsoluteFill>
      <Counter n={1} of={N5} color={YEL} />
      {svg(<>
        {/* banana pile on the left */}
        {Array.from({length: Math.min(n, 60)}).map((_, i) => {
          const row = Math.floor((Math.sqrt(8 * i + 1) - 1) / 2), col = i - (row * (row + 1)) / 2;
          const x = 270 + (col - row / 2) * 44 + (rnd(i) - 0.5) * 10, y = 470 + row * 50;
          const drop = lerp(f, 12 + i * 1.45, 20 + i * 1.45);
          return <g key={i} transform={`translate(${x} ${y - (1 - drop) * 300}) rotate(${(rnd(i + 9) - 0.5) * 60})`} opacity={drop}><MiniBanana /></g>;
        })}
        {/* = sign and sun card */}
        <g opacity={lerp(f, 95, 110)}>
          <rect x={505} y={640} width={70} height={16} rx={8} fill="#fff" />
          <rect x={505} y={680} width={70} height={16} rx={8} fill="#fff" />
        </g>
        <g transform={`translate(820 660) scale(${sp(f, 100, 9)})`}>
          <circle r={110} fill={YEL} stroke={INK} strokeWidth={9} />
          {Array.from({length: 10}).map((_, i) => { const a = (i / 10) * Math.PI * 2 + f / 40; return <line key={i} x1={Math.cos(a) * 130} y1={Math.sin(a) * 130} x2={Math.cos(a) * 168} y2={Math.sin(a) * 168} stroke={YEL} strokeWidth={12} strokeLinecap="round" />; })}
          <path d="M -40 -10 Q -30 -26 -20 -10 M 20 -10 Q 30 -26 40 -10 M -40 30 Q 0 60 40 30" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>
        {/* body flushing extra potassium */}
        <g transform={`translate(540 1390) scale(${0.5 * sp(f, 160, 10)})`}>
          <Person f={f} />
        </g>
        {f > 170 && Array.from({length: 6}).map((_, i) => {
          const k = ((f - 170 + i * 9) % 50) / 50;
          return <circle key={i} cx={620 + k * 280} cy={1240 + Math.sin(k * 6 + i) * 18} r={9} fill={GLOW} stroke={INK} strokeWidth={3} opacity={1 - k} />;
        })}
        {f > 170 && <Arrow d="M 640 1240 L 900 1240" progress={flush} color={GLOW} w={10} />}
      </>)}
      <Card at={12} x={290} y={330} size={72}><Count to={100} at={12} len={88} /> 🍌</Card>
      <Card at={110} x={820} y={880} size={44}>1 normal day</Card>
      <Tag t="extra flushed out" x={850} y={1170} at={180} bg={GLOW} color={INK} size={40} />
      <Stamp t="NO BUILD-UP" at={205} y={985} size={70} color={GLOW} rot={-4} />
    </AbsoluteFill>
  );
};

const NutScene: React.FC = () => {
  const f = useCurrentFrame();
  const grow = lerp(f, 6, 40);
  const roots = lerp(f, 150, 215);
  const G = 860; // ground line
  const rootPaths = [
    `M 540 ${G} Q 420 ${G + 80} 160 ${G + 120}`, `M 540 ${G} Q 660 ${G + 90} 960 ${G + 110}`,
    `M 540 ${G} Q 470 ${G + 200} 300 ${G + 300}`, `M 540 ${G} Q 610 ${G + 210} 800 ${G + 320}`,
    `M 540 ${G} Q 520 ${G + 220} 540 ${G + 380}`, `M 300 ${G + 300} Q 180 ${G + 330} 60 ${G + 280}`, `M 800 ${G + 320} Q 920 ${G + 340} 1040 ${G + 270}`,
  ];
  return (
    <AbsoluteFill>
      <Counter n={2} of={N5} color={ORG} />
      <Tag t="brazil nuts" x={540} y={260} at={4} bg={ORG} color={INK} size={60} />
      {svg(<>
        <rect x={0} y={G} width={1080} height={1420 - G} fill={SOIL} opacity={lerp(f, 120, 150) * 0.9} />
        <line x1={0} y1={G} x2={1080} y2={G} stroke="#fff" strokeWidth={6} opacity={0.6} />
        {/* tree */}
        <g transform={`translate(540 ${G}) scale(${0.4 + 0.6 * grow})`}>
          <path d="M -34 0 L -24 -380 L 24 -380 L 34 0 Z" fill={BROWN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <ellipse cx={0} cy={-430} rx={230} ry={90} fill={LEAF} stroke={INK} strokeWidth={9} />
          <ellipse cx={-120} cy={-470} rx={110} ry={60} fill={LEAF2} stroke={INK} strokeWidth={7} />
          <ellipse cx={110} cy={-475} rx={120} ry={58} fill={LEAF2} stroke={INK} strokeWidth={7} />
        </g>
        {/* roots draw on, radium sparks travel up them */}
        {rootPaths.map((d, i) => <Arrow key={i} d={d} progress={Math.max(0, Math.min(1, roots * 1.4 - i * 0.06))} color="#D9A066" w={14} />)}
        {f > 200 && rootPaths.slice(0, 5).map((d, i) => {
          const k = ((f - 200 + i * 7) % 40) / 40;
          return <circle key={i} r={9} fill={GLOW} stroke={INK} strokeWidth={3} style={{offsetPath: `path('${d}')`, offsetDistance: `${(1 - k) * 100}%`} as React.CSSProperties} />;
        })}
        {/* nuts */}
        {[{x: 200, y: 560, at: 40}, {x: 880, y: 540, at: 50}, {x: 250, y: 740, at: 60}].map((n, i) => (
          <g key={i} transform={`translate(${n.x} ${n.y + Math.sin((f + i * 15) / 10) * 8}) scale(${0.9 * sp(f, n.at, 9)}) rotate(${i * 25 - 20})`}><Nut /></g>
        ))}
      </>)}
      <Card at={100} x={820} y={730} size={62} bg={GLOW}>×<Count to={1000} at={100} len={40} /> radium</Card>
      <Tag t="vs other foods" x={820} y={830} at={120} bg={CREAM} color={INK} size={38} />
      <Tag t="giant roots" x={250} y={1060} at={175} bg="#D9A066" color={INK} size={46} />
      <Huh mood="shocked" x={930} y={1180} h={170} at={110} />
    </AbsoluteFill>
  );
};

const SmokeScene: React.FC = () => {
  const f = useCurrentFrame();
  const open = lerp(f, 70, 105);
  return (
    <AbsoluteFill>
      <Counter n={3} of={N5} color={SKY} />
      <Tag t="smoke alarm" x={540} y={260} at={4} bg={SKY} color={INK} size={60} />
      {svg(<>
        {/* ceiling */}
        <rect x={0} y={330} width={1080} height={40} fill="#ffffff22" />
        <g transform={`translate(540 ${470 + open * 40}) scale(${0.9 * sp(f, 14, 9) * (1 - open * 0.45)})`}><Alarm blink={f % 40 < 20} /></g>
        {/* cutaway chamber */}
        <g transform={`translate(540 980) scale(${open})`} opacity={open}>
          <rect x={-420} y={-220} width={840} height={440} rx={40} fill="#1E2240" stroke="#fff" strokeWidth={8} />
          <rect x={-380} y={-120} width={70} height={240} rx={14} fill="#C9D3DE" stroke={INK} strokeWidth={7} />
          <circle cx={-345} cy={0} r={22} fill={GLOW} stroke={INK} strokeWidth={5} />
          <rect x={310} y={-120} width={70} height={240} rx={14} fill="#C9D3DE" stroke={INK} strokeWidth={7} />
          {f > 130 && Array.from({length: 10}).map((_, i) => {
            const k = ((f - 130 + i * 6) % 30) / 30;
            const y = (rnd(i) - 0.5) * 170;
            return <g key={i}><circle cx={-320 + k * 620} cy={y * k} r={10} fill={YEL} stroke={INK} strokeWidth={3} />
              <line x1={-320 + k * 620 - 50} y1={y * k} x2={-320 + k * 620 - 14} y2={y * k} stroke={YEL} strokeWidth={5} strokeLinecap="round" opacity={0.6} /></g>;
          })}
          <path d="M -300 190 L 300 190" stroke="#fff" strokeWidth={5} strokeDasharray="14 12" opacity={lerp(f, 160, 180)} />
        </g>
      </>)}
      <Tag t="americium-241 ☢" x={330} y={720} at={88} bg={GLOW} color={INK} size={44} />
      <Tag t="a speck" x={180} y={1270} at={110} bg={CREAM} color={INK} size={40} />
      <Tag t="tiny gap of air" x={620} y={1270} at={175} bg="#fff" color={INK} size={44} />
      <Huh mood="curious" x={940} y={560} h={160} at={40} />
    </AbsoluteFill>
  );
};

const IonsScene: React.FC = () => {
  const f = useCurrentFrame();
  const smoke = lerp(f, 60, 110);
  const flowing = f < 112;
  const beep = f > 112 && f < 200;
  const loop = 'M 300 520 L 780 520 L 780 900 L 300 900 Z';
  return (
    <AbsoluteFill>
      <Counter n={3} of={N5} color={SKY} />
      {svg(<>
        {/* circuit loop with current dots */}
        <path d={loop} fill="none" stroke="#fff" strokeWidth={12} strokeLinejoin="round" opacity={0.85} />
        {flowing && Array.from({length: 12}).map((_, i) => (
          <circle key={i} r={11} fill={YEL} stroke={INK} strokeWidth={3} style={{offsetPath: `path('${loop}')`, offsetDistance: `${((f * 1.2 + i * (100 / 12)) % 100)}%`} as React.CSSProperties} />
        ))}
        {/* chamber on the bottom wire */}
        <rect x={420} y={830} width={240} height={140} rx={22} fill="#1E2240" stroke="#fff" strokeWidth={7} />
        <rect x={436} y={848} width={26} height={104} rx={6} fill={GREY} stroke={INK} strokeWidth={4} />
        <rect x={618} y={848} width={26} height={104} rx={6} fill={GREY} stroke={INK} strokeWidth={4} />
        {/* smoke puffs drift in */}
        {Array.from({length: 7}).map((_, i) => {
          const x = -120 + smoke * (560 + rnd(i) * 120) + Math.sin(f / 9 + i) * 10;
          const y = 880 + (rnd(i + 3) - 0.5) * 120 - smoke * 10;
          return <circle key={i} cx={x} cy={y} r={40 + rnd(i + 7) * 30} fill="#9AA3B5" stroke={INK} strokeWidth={5} opacity={0.92 * smoke} />;
        })}
        {/* meter */}
        <g transform="translate(540 520)">
          <circle r={90} fill={CREAM} stroke={INK} strokeWidth={8} />
          <line x1={0} y1={30} x2={Math.cos((flowing ? -0.9 : -2.5) + Math.sin(f / 5) * 0.05) * 66} y2={30 + Math.sin((flowing ? -0.9 : -2.5)) * 66} stroke={RED} strokeWidth={9} strokeLinecap="round" />
          <circle cy={30} r={10} fill={INK} />
        </g>
        {beep && [0, 1, 2].map((i) => <circle key={i} cx={780} cy={520} r={40 + ((f - 112 + i * 10) % 30) * 6} fill="none" stroke={RED} strokeWidth={8} opacity={1 - ((f - 112 + i * 10) % 30) / 30} />)}
      </>)}
      <Tag t={flowing ? 'current: ON' : 'current: BLOCKED'} x={540} y={380} at={10} bg={flowing ? YEL : RED} color={flowing ? INK : '#fff'} size={50} />
      <Tag t="smoke" x={230} y={1070} at={70} bg="#9AA3B5" color={INK} size={46} />
      {beep && (
        <div style={{position: 'absolute', left: 800, top: 690, transform: `translate(-50%,-50%) scale(${sp(f, 112, 7) * (1 + 0.06 * Math.sin(f))}) rotate(8deg)`, fontFamily: 'B8', fontSize: 120, color: RED, textShadow: OUT}}>BEEP!</div>
      )}
      <Stamp t="IT SAVES YOU" at={168} y={1110} size={80} color={GLOW} rot={-3} />
      <Huh mood="laughing" x={150} y={1180} h={170} at={130} />
    </AbsoluteFill>
  );
};

const ExitScene: React.FC = () => {
  const f = useCurrentFrame();
  const dark = lerp(f, 20, 50);
  const glow = 0.75 + 0.25 * Math.sin(f / 6);
  const cross = lerp(f, 205, 225);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: '#000', opacity: dark * 0.55}} />
      <Counter n={4} of={N5} color={LIME} />
      <Tag t="glowing exit signs" x={540} y={260} at={4} bg={LIME} color={INK} size={58} />
      {svg(<>
        <g transform={`translate(540 640) scale(${sp(f, 10, 9)})`}>
          <rect x={-330} y={-150} width={660} height={300} rx={30} fill="#16351F" stroke={INK} strokeWidth={12} />
          <rect x={-300} y={-120} width={600} height={240} rx={18} fill={GLOW} opacity={0.15 + 0.5 * dark * glow} />
          <text x={-40} y={52} textAnchor="middle" fontFamily="B8" fontSize={150} fill={GLOW} opacity={0.35 + 0.65 * dark}>EXIT</text>
          <path d="M 190 -40 L 260 0 L 190 40 Z" fill={GLOW} stroke={INK} strokeWidth={5} opacity={0.35 + 0.65 * dark} />
        </g>
        {/* x-ray view: tritium tubes */}
        <g transform="translate(540 990)" opacity={lerp(f, 80, 100)}>
          <rect x={-340} y={-90} width={680} height={180} rx={24} fill="#ffffff10" stroke="#fff" strokeWidth={5} strokeDasharray="16 12" />
          {[-60, 0, 60].map((y, i) => (
            <g key={i}>
              <rect x={-300} y={y - 16} width={600} height={32} rx={16} fill={GLOW} opacity={0.4 + 0.6 * glow} stroke={INK} strokeWidth={5} />
              {Array.from({length: 7}).map((_, j) => <circle key={j} cx={-280 + ((f * 3 + j * 90 + i * 40) % 560)} cy={y} r={6} fill="#fff" />)}
            </g>
          ))}
        </g>
        {/* plug crossed out */}
        <g transform={`translate(880 1240) scale(${sp(f, 195, 9)})`}>
          <rect x={-60} y={-40} width={120} height={90} rx={16} fill={GREY} stroke={INK} strokeWidth={7} />
          <rect x={-35} y={-80} width={18} height={44} rx={4} fill={GREY2} stroke={INK} strokeWidth={5} />
          <rect x={17} y={-80} width={18} height={44} rx={4} fill={GREY2} stroke={INK} strokeWidth={5} />
          <path d="M 0 50 Q 0 90 -50 100" fill="none" stroke={INK} strokeWidth={9} />
          <line x1={-90} y1={-100} x2={90} y2={110} stroke={RED} strokeWidth={16} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - cross} />
        </g>
      </>)}
      <Tag t="tritium ☢" x={330} y={850} at={96} bg={GLOW} color={INK} size={50} />
      <Tag t="radioactive hydrogen" x={540} y={1150} at={140} bg={CREAM} color={INK} size={46} />
      <Tag t="no electricity!" x={560} y={1300} at={205} bg={RED} color="#fff" size={44} />
      <Huh mood="curious" x={150} y={1200} h={160} at={170} />
    </AbsoluteFill>
  );
};

const YouScene: React.FC = () => {
  const f = useCurrentFrame();
  const pie = lerp(f, 185, 215);
  const pops = Array.from({length: 14}).map((_, i) => ({x: 330 + (rnd(i) - 0.5) * 230, y: 600 + rnd(i + 20) * 640, ph: Math.floor(rnd(i + 40) * 24)}));
  const a = pie * 0.1 * Math.PI * 2;
  return (
    <AbsoluteFill>
      <Counter n={5} of={N5} color={PINK} />
      <Tag t="YOU" x={540} y={260} at={4} bg={PINK} color="#fff" size={70} />
      {svg(<>
        <g transform={`translate(330 1340) scale(${1.25 * sp(f, 12, 9)})`}><Person f={f} /></g>
        {f > 50 && pops.map((p, i) => {
          const k = ((f - 50 + p.ph) % 24) / 24;
          return <Rays key={i} x={p.x} y={p.y} k={k} len={50} />;
        })}
        {/* pie: 10% of your yearly dose */}
        <g transform={`translate(800 1000) scale(${sp(f, 180, 9)})`}>
          <circle r={150} fill={SKY} stroke={INK} strokeWidth={9} />
          {pie > 0 && <path d={`M 0 0 L 0 -150 A 150 150 0 0 1 ${Math.sin(a) * 150} ${-Math.cos(a) * 150} Z`} fill={PINK} stroke={INK} strokeWidth={7} transform="translate(14 -14)" />}
        </g>
      </>)}
      <Card at={70} x={790} y={560} size={70} bg={GLOW}><Count to={4000} at={70} len={45} />+</Card>
      <Tag t="atoms pop / second" x={790} y={665} at={85} bg={CREAM} color={INK} size={40} />
      <Tag t="~10% from YOU" x={820} y={1210} at={215} bg={PINK} color="#fff" size={44} />
      <Tag t="yearly dose" x={800} y={800} at={190} bg={SKY} color={INK} size={38} />
    </AbsoluteFill>
  );
};

const BedScene: React.FC = () => {
  const f = useCurrentFrame();
  const slamOut = 1 - lerp(f, 52, 66);
  const s = sp(f, 50, 10);
  const zz = (i: number) => ((f + i * 20) % 60) / 60;
  return (
    <AbsoluteFill>
      <div style={{opacity: slamOut}}><Slam words={['IT', 'GETS', 'WEIRDER']} at={0} y={330} size={120} /></div>
      {svg(<>
        <g transform={`translate(540 880) scale(${s})`}>
          {/* bed, seen from above */}
          <rect x={-330} y={-300} width={660} height={70} rx={20} fill={BROWN} stroke={INK} strokeWidth={9} />
          <rect x={-300} y={-240} width={600} height={470} rx={26} fill="#fff" stroke={INK} strokeWidth={9} />
          <rect x={-270} y={-215} width={240} height={110} rx={40} fill={CREAM} stroke={INK} strokeWidth={7} />
          <rect x={30} y={-215} width={240} height={110} rx={40} fill={CREAM} stroke={INK} strokeWidth={7} />
          <circle cx={-150} cy={-130} r={70} fill={SKIN} stroke={INK} strokeWidth={8} />
          <circle cx={150} cy={-130} r={70} fill={SKIN2} stroke={INK} strokeWidth={8} />
          <path d="M -220 -140 Q -150 -230 -80 -140 Q -150 -185 -220 -140 Z" fill={BROWN2} stroke={INK} strokeWidth={6} />
          <path d="M 80 -140 Q 150 -225 220 -140 Q 150 -175 80 -140 Z" fill={INK} />
          <path d="M -180 -122 q 12 9 24 0 M -144 -122 q 12 9 24 0 M 120 -122 q 12 9 24 0 M 156 -122 q 12 9 24 0" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
          <path d="M -300 -60 L 300 -60 L 300 205 Q 300 230 275 230 L -275 230 Q -300 230 -300 205 Z" fill={BED} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M -300 -30 L 300 -30" stroke={BED2} strokeWidth={10} />
          <path d="M -100 -60 L -100 230 M 100 -60 L 100 230" stroke={BED2} strokeWidth={6} opacity={0.6} />
          {/* tiny particles drifting between them */}
          {f > 100 && Array.from({length: 5}).map((_, i) => {
            const k = ((f - 100 + i * 10) % 50) / 50;
            return <circle key={i} cx={70 - k * 140} cy={-150 - Math.sin(k * Math.PI) * 90} r={9} fill={GLOW} stroke={INK} strokeWidth={3} opacity={Math.sin(k * Math.PI)} />;
          })}
        </g>
        {[0, 1, 2].map((i) => <text key={i} x={240 + i * 50 + zz(i) * 40} y={540 - zz(i) * 120} fontFamily="B8" fontSize={50 + i * 10} fill="#fff" opacity={s * (1 - zz(i))}>z</text>)}
        {f > 220 && <g transform={`translate(160 1020) scale(${sp(f, 220, 8)})`}><Trefoil r={52} spin={f * 3} /></g>}
      </>)}
      <Tag t="tiny extra dose" x={700} y={470} at={110} bg={GLOW} color={INK} size={48} />
      <Stamp t="HARMLESS" at={170} y={1110} size={80} color={TEAL} rot={-4} />
      <Tag t="technically radioactive" x={540} y={1300} at={215} bg={PINK} color="#fff" size={50} />
      <Huh mood="laughing" x={930} y={1160} h={170} at={150} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: LIME}, banana: {C: BananaScene, hue: YEL}, pile: {C: PileScene, hue: ORG}, nut: {C: NutScene, hue: ORG},
  smoke: {C: SmokeScene, hue: SKY}, ions: {C: IonsScene, hue: TEAL}, exit: {C: ExitScene, hue: LIME}, you: {C: YouScene, hue: PINK},
  bed: {C: BedScene, hue: PURPLE}, cta: {C: CTA, hue: PINK},
};
