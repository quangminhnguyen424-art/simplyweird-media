import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'the soda geyser secret';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const COLA = '#6B3420', COLA2 = '#8A4A2C', FOAM = '#FFF1DA', MINT = '#F6F7F0', GREEN = '#5BC27A', PURPLE = '#9B5CFF', SAND = '#E2B86B', GLASS = '#CFE9F7';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 130, size = 100, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const Year: React.FC<{to: number; from: number; at: number; len: number}> = ({to, from, at, len}) => {
  const f = useCurrentFrame();
  return <>{Math.round(interpolate(f, [at, at + len], [from, to], {...clamp, easing: ease}))}</>;
};

/* ---------- a 2-litre bottle; origin = bottom centre, 560 tall, 220 wide ---------- */
const BOTTLE = 'M -25 -540 L -25 -500 C -25 -440 -110 -420 -110 -340 L -110 -40 Q -110 0 -70 0 L 70 0 Q 110 0 110 -40 L 110 -340 C 110 -420 25 -440 25 -500 L 25 -540 Z';
const Bottle: React.FC<{id: string; x: number; y: number; s?: number; level?: number; cap?: boolean; shake?: number; label?: string; children?: React.ReactNode}> = ({id, x, y, s = 1, level = -430, cap = false, shake = 0, label = 'DIET', children}) => (
  <g transform={`translate(${x + shake} ${y}) scale(${s})`}>
    <defs><clipPath id={'cl' + id}><path d={BOTTLE} /></clipPath></defs>
    <path d={BOTTLE} transform="translate(0 14)" fill="#0007" />
    <path d={BOTTLE} fill={GLASS} fillOpacity={0.35} />
    <g clipPath={`url(#cl${id})`}>
      <rect x={-130} y={level} width={260} height={-level + 10} fill={COLA} />
      <rect x={-130} y={level} width={260} height={14} fill={COLA2} />
      {children}
      <rect x={-112} y={-300} width={224} height={110} fill={TEAL} />
      <text x={0} y={-226} fontFamily="B8" fontSize={58} fill="#fff" textAnchor="middle">{label}</text>
      <rect x={-84} y={-390} width={22} height={330} rx={11} fill="#fff" opacity={0.28} />
    </g>
    <path d={BOTTLE} fill="none" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <rect x={-34} y={-536} width={68} height={14} rx={6} fill={INK} />
    {cap && <rect x={-34} y={-584} width={68} height={50} rx={10} fill={RED} stroke={INK} strokeWidth={7} />}
  </g>
);

/** Foam column out of a mouth at (x, y), h pixels tall. Outline pass then fill pass so the puffs merge. */
const Geyser: React.FC<{x: number; y: number; h: number; w?: number; seed?: string}> = ({x, y, h, w = 1, seed = 'g'}) => {
  const f = useCurrentFrame();
  if (h < 4) return null;
  const n = Math.max(3, Math.round(h / 34));
  const puffs = Array.from({length: n + 1}).map((_, k) => {
    const t = k / n;
    return {cx: x + Math.sin(f / 3 + k * 1.7) * 10 * t, cy: y - h * t, r: (26 + 58 * t) * w * (0.9 + 0.15 * Math.sin(f / 4 + k))};
  });
  const drops = Array.from({length: 10}).map((_, i) => {
    const life = ((f + random(seed + i) * 40) % 40) / 40;
    const dir = random(seed + 'd' + i) > 0.5 ? 1 : -1;
    return {cx: x + dir * (40 + life * (120 + random(seed + 'v' + i) * 120)) * w, cy: y - h + 30 - life * 120 + life * life * 260, r: 9 + random(seed + 'r' + i) * 9, o: 1 - life};
  });
  return (
    <g>
      {puffs.map((p, i) => <circle key={'o' + i} cx={p.cx} cy={p.cy} r={p.r + 6} fill={INK} />)}
      {drops.map((d, i) => <circle key={'d' + i} cx={d.cx} cy={d.cy} r={d.r} fill={FOAM} stroke={INK} strokeWidth={5} opacity={d.o} />)}
      {puffs.map((p, i) => <circle key={'f' + i} cx={p.cx} cy={p.cy} r={p.r} fill={FOAM} />)}
      {puffs.filter((_, i) => i % 2).map((p, i) => <circle key={'h' + i} cx={p.cx - p.r * 0.3} cy={p.cy - p.r * 0.3} r={p.r * 0.22} fill="#fff" />)}
    </g>
  );
};

const Mint: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 40, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse cx={0} cy={r * 0.18} rx={r} ry={r} fill="#0006" />
    <circle cx={0} cy={0} r={r} fill={MINT} stroke={INK} strokeWidth={Math.max(4, r * 0.15)} />
    {[[-0.4, -0.3], [0.3, -0.45], [0.45, 0.2], [-0.2, 0.4], [0.05, 0]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * 0.08} fill="#B9BCB0" />)}
  </g>
);

/** Rising bubbles inside a liquid; area box in local coords. */
const Bubbles: React.FC<{x0: number; x1: number; y0: number; y1: number; n?: number; speed?: number; seed?: string}> = ({x0, x1, y0, y1, n = 14, speed = 3, seed = 'b'}) => {
  const f = useCurrentFrame();
  const H = y1 - y0;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const x = x0 + random(seed + i) * (x1 - x0) + Math.sin(f / 5 + i) * 6;
        const y = y1 - (((random(seed + 'y' + i) * H + f * speed * (0.6 + random(seed + 's' + i))) % H));
        const r = 5 + random(seed + 'r' + i) * 9;
        return <circle key={i} cx={x} cy={y} r={r} fill="none" stroke="#fff" strokeWidth={4} opacity={0.8} />;
      })}
    </g>
  );
};

/* ========== scenes ========== */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const mouth = 1300 - 560;
  const drop = interpolate(f, [0, 16], [260, mouth - 10], {...clamp});
  const h = interpolate(f, [16, 58], [0, 370], {...clamp, easing: ease}) + (f > 58 ? Math.sin(f / 5) * 12 : 0);
  const shake = f > 16 ? Math.sin(f * 2.3) * 5 : 0;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Bottle id="hk" x={540} y={1300} shake={shake} level={f > 16 ? -470 : -430}>
          {f > 16 && <Bubbles x0={-100} x1={100} y0={-480} y1={-10} n={22} speed={9} seed="hk" />}
        </Bottle>
        <Geyser x={540 + shake} y={mouth + 4} h={h} seed="hk" />
        {f < 18 && <Mint x={540} y={drop} r={44} rot={f * 12} />}
      </svg>
      <Slam words={['zero', 'chemistry?!']} at={6} size={118} y={120} />
      {f > 62 && <Pill text="🧪 no reaction" x={540} y={1372} at={62} bg={RED} size={50} />}
    </AbsoluteFill>
  );
};

const Molecule: React.FC<{x: number; y: number; rot: number}> = ({x, y, rot}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <circle cx={-24} cy={0} r={12} fill={RED} stroke={INK} strokeWidth={4} />
    <circle cx={24} cy={0} r={12} fill={RED} stroke={INK} strokeWidth={4} />
    <circle cx={0} cy={0} r={15} fill="#333" stroke={INK} strokeWidth={4} />
  </g>
);

const Fizz: React.FC = () => {
  const f = useCurrentFrame();
  const shake = f > 30 ? Math.sin(f * 2.1) * (2 + 2 * Math.sin(f / 9)) : 0;
  const mols = Array.from({length: 16}).map((_, i) => {
    const bx = -80 + random('mx' + i) * 160, by = -400 + random('my' + i) * 360;
    return {x: bx + Math.sin(f / (6 + i % 4) + i) * 22, y: by + Math.cos(f / (7 + i % 3) + i * 2) * 26, rot: f * (2 + (i % 5)) + i * 40};
  });
  const hit = f > 120;
  return (
    <AbsoluteFill>
      <Big y={120} size={96} color="#fff">stuffed with <span style={{color: YEL}}>CO2</span> 🫧</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Bottle id="fz" x={540} y={1250} s={1.2} cap shake={shake}>
          {mols.map((m, i) => <Molecule key={i} {...m} />)}
          {hit && [0, 1, 2].map((i) => {
            const t = ((f - 120 + i * 14) % 42) / 42;
            const x = 98 - t * 40 * Math.sin(t * Math.PI);
            return <circle key={i} cx={x} cy={-330 + i * 90} r={10 + t * 6} fill="none" stroke={YEL} strokeWidth={5} opacity={1 - t} />;
          })}
        </Bottle>
        {f > 30 && f < 120 && [0, 1, 2].map((i) => (
          <path key={i} d={`M ${600 + i * 30} ${520 - i * 26} q 40 -30 80 0`} fill="none" stroke={YEL} strokeWidth={9} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(f / 3 + i)} />
        ))}
        {hit && <path d="M 760 820 L 690 860" stroke={YEL} strokeWidth={12} strokeLinecap="round" opacity={interpolate(f, [120, 130], [0, 1], clamp)} />}
      </svg>
      {f > 40 && f < 120 && <Pill text="wants out! 😤" x={300} y={470} at={40} bg={ORG} size={48} />}
      {hit && <Pill text="smooth wall = no bubble 🙅" x={540} y={1360} at={120} bg={RED} size={48} />}
      <Huh mood="thinking" x={910} y={960} h={220} at={125} />
    </AbsoluteFill>
  );
};

const PITS = Array.from({length: 7}).map((_, i) => 140 + i * 133);
const Pits: React.FC = () => {
  const f = useCurrentFrame();
  const zoom = f >= 70;
  const glass = interpolate(f, [8, 60], [-200, 0], {...clamp, easing: ease});
  const surf = spring({frame: f - 70, fps: FPS, config: {damping: 13}});
  let d = 'M 60 900';
  PITS.forEach((px) => { d += ` L ${px - 44} 900 A 44 44 0 0 0 ${px + 44} 900`; });
  d += ' L 1020 900 L 1020 1180 L 60 1180 Z';
  return (
    <AbsoluteFill>
      {f < 140 ? <Big y={120} size={96} color="#fff">under a microscope 🔬</Big> : <Big y={120} size={100} at={140}>launch pads 🚀</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!zoom && (
          <g>
            <Mint x={540} y={760} r={210} rot={f * 0.6} />
            <g transform={`translate(${640 + glass} ${700 + glass * 0.5})`}>
              <circle cx={0} cy={0} r={120} fill="#fff" fillOpacity={0.18} stroke={INK} strokeWidth={22} />
              <circle cx={0} cy={0} r={120} fill="none" stroke={YEL} strokeWidth={10} />
              <rect x={70} y={80} width={46} height={190} rx={20} fill={ORG} stroke={INK} strokeWidth={8} transform="rotate(-40 93 175)" />
            </g>
          </g>
        )}
        {zoom && (
          <g transform={`translate(540 900) scale(${surf}) translate(-540 -900)`}>
            <rect x={60} y={380} width={960} height={540} rx={30} fill={COLA} opacity={0.85} />
            <path d={d} fill={MINT} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            {[[200, 1040], [430, 1100], [700, 1030], [880, 1110], [330, 980], [600, 1130]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={10} fill="#C9CCBF" />)}
            {PITS.map((px, i) => {
              const cyc = 60;
              const t = ((f - 80 + i * 9) % cyc + cyc) % cyc;
              const r = interpolate(t, [0, 32], [4, 38], clamp);
              const rise = interpolate(t, [32, 60], [0, 420], {...clamp, easing: ease});
              return f > 80 ? <circle key={i} cx={px + Math.sin(f / 6 + i) * (rise > 0 ? 8 : 0)} cy={915 - r * 0.7 - rise} r={r} fill="#ffffff33" stroke="#fff" strokeWidth={6} opacity={1 - rise / 520} /> : null;
            })}
            {f > 100 && <path d={`M ${PITS[3]} 1000 L ${PITS[3]} 960`} stroke={YEL} strokeWidth={10} strokeLinecap="round" />}
          </g>
        )}
      </svg>
      {zoom && <Pill text="tiny pit" x={PITS[3]} y={1060} at={90} bg={YEL} color={INK} size={44} />}
      {f > 150 && <Pill text="1 pit = 1 bubble 🫧" x={540} y={1330} at={150} bg={TEAL} color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const Rush: React.FC = () => {
  const f = useCurrentFrame();
  const mouth = 1300 - 560;
  const sink = interpolate(f, [0, 55], [-500, -60], {...clamp, easing: ease});
  const h = interpolate(f, [58, 100], [0, 390], {...clamp, easing: ease}) + (f > 100 ? Math.sin(f / 5) * 12 : 0);
  const shake = f > 50 ? Math.sin(f * 2.4) * 6 : 0;
  const ruler = interpolate(f, [70, 110], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {f < 60 ? <Big y={120} size={100}>thousands at once!</Big>
        : <Big y={110} size={110} at={60} color="#fff">up to <span style={{color: YEL}}><Count to={30} at={70} len={40} /></span> ft</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Bottle id="rs" x={430} y={1300} shake={shake} level={f > 50 ? -480 : -430}>
          <Mint x={0} y={sink} r={34} rot={f * 6} />
          {Array.from({length: 26}).map((_, i) => {
            const birth = i * 2;
            if (f < birth) return null;
            const age = f - birth;
            const y0 = interpolate(birth, [0, 55], [-500, -60], {...clamp, easing: ease});
            return <circle key={i} cx={Math.sin(i * 2.1) * 30} cy={y0 - age * 7} r={6 + (i % 4) * 3} fill="none" stroke="#fff" strokeWidth={4} opacity={Math.max(0, 1 - age / 60)} />;
          })}
          {f > 40 && <Bubbles x0={-100} x1={100} y0={-480} y1={-10} n={26} speed={12} seed="rs" />}
        </Bottle>
        <Geyser x={430 + shake} y={mouth + 4} h={h} seed="rs" />
        <g opacity={ruler}>
          <line x1={740} y1={1300} x2={740} y2={1300 - 980 * ruler} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          {Array.from({length: 7}).map((_, i) => (
            <line key={i} x1={740} y1={1300 - i * 160} x2={772} y2={1300 - i * 160} stroke="#fff" strokeWidth={6} opacity={i * 160 <= 980 * ruler ? 1 : 0} />
          ))}
        </g>
      </svg>
      <Huh mood="shocked" x={920} y={1110} h={200} at={70} />
    </AbsoluteFill>
  );
};

const Microscope: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-150} y={380} width={300} height={60} rx={20} fill="#5A6275" stroke={INK} strokeWidth={9} />
    <path d="M 40 380 L 40 120 Q 40 60 -20 40" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />
    <path d="M 40 380 L 40 120 Q 40 60 -20 40" fill="none" stroke="#8C95A6" strokeWidth={30} strokeLinecap="round" />
    <rect x={-120} y={250} width={180} height={30} rx={8} fill="#5A6275" stroke={INK} strokeWidth={7} />
    <rect x={-95} y={-60} width={70} height={260} rx={14} fill="#D9DEE8" stroke={INK} strokeWidth={9} transform="rotate(-18 -60 70)" />
    <rect x={-110} y={-110} width={90} height={60} rx={12} fill={PURPLE} stroke={INK} strokeWidth={8} transform="rotate(-18 -65 -80)" />
    <circle cx={-15} cy={215} r={16} fill={YEL} stroke={INK} strokeWidth={6} />
  </g>
);

const Diet: React.FC = () => {
  const f = useCurrentFrame();
  const fly = (at: number) => interpolate(f, [at, at + 30], [0, 1], {...clamp, easing: ease});
  const a = fly(95), b = fly(125);
  const h = interpolate(f, [165, 205], [0, 420], {...clamp, easing: ease}) + (f > 205 ? Math.sin(f / 5) * 12 : 0);
  const mouth = 1250 - 560 * 0.9;
  return (
    <AbsoluteFill>
      {f < 170 ? (
        <div style={{position: 'absolute', top: 120, width: '100%', textAlign: 'center', fontFamily: 'B8', color: YEL, textShadow: OUT, lineHeight: 1}}>
          <div style={{fontSize: 150}}><Year to={2008} from={1990} at={4} len={36} /></div>
          <div style={{fontSize: 52, color: '#fff'}}>physics students 🎓</div>
        </div>
      ) : <Slam words={['foam', 'goes', 'wild']} at={170} size={116} y={135} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Microscope x={300} y={640} s={1.05} />
        <Bottle id="dt" x={760} y={1250} s={0.9} level={f > 160 ? -480 : -430}>
          {f > 150 && <Bubbles x0={-100} x1={100} y0={-480} y1={-10} n={24} speed={10} seed="dt" />}
        </Bottle>
        <Geyser x={760} y={mouth + 4} h={h} w={0.9} seed="dt" />
      </svg>
      {f > 95 && a < 1 && <Pill text="sweetener" x={interpolate(a, [0, 1], [260, 760])} y={interpolate(a, [0, 1], [420, 760])} at={95} bg={PINK} size={46} />}
      {f > 125 && b < 1 && <Pill text="preservative" x={interpolate(b, [0, 1], [300, 760])} y={interpolate(b, [0, 1], [520, 760])} at={125} bg={SKY} color={INK} size={46} />}
      {f > 40 && f < 95 && <Pill text="Appalachian State" x={540} y={1340} at={40} bg={TEAL} color={INK} size={50} />}
      {f >= 125 && <Pill text="sweetener + preservative ➕" x={540} y={1340} at={125} bg={PINK} size={46} />}
      <Huh mood="explaining" x={140} y={1110} h={190} at={50} />
    </AbsoluteFill>
  );
};

const Salt: React.FC = () => {
  const f = useCurrentFrame();
  const s = 0.62, base = 1230, mouth = base - 560 * s;
  const items = [
    {x: 220, at: 15, max: 140, label: 'salt', kind: 'salt'},
    {x: 540, at: 45, max: 120, label: 'sand', kind: 'sand'},
    {x: 860, at: 80, max: 540, label: 'mint', kind: 'mint'},
  ];
  return (
    <AbsoluteFill>
      {f < 165 ? <Big y={110} size={96} color="#fff">salt? sand? 🤔</Big> : <Slam words={['rough', 'wins']} at={165} size={126} y={135} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {items.map((it) => {
          const t = f - it.at;
          const fall = interpolate(t, [0, 14], [-300, 0], clamp);
          const h = interpolate(t, [14, 50], [0, it.max], {...clamp, easing: ease}) + (t > 50 ? Math.sin(f / 5 + it.x) * 6 : 0);
          return (
            <g key={it.label}>
              <Bottle id={'s' + it.label} x={it.x} y={base} s={s} label="" level={t > 14 ? -460 : -430}>
                {t > 14 && <Bubbles x0={-100} x1={100} y0={-460} y1={-10} n={it.kind === 'mint' ? 24 : 8} speed={it.kind === 'mint' ? 11 : 4} seed={it.label} />}
              </Bottle>
              {t > 0 && t < 16 && (it.kind === 'mint' ? <Mint x={it.x} y={mouth - 10 + fall} r={30} rot={f * 10} />
                : Array.from({length: 7}).map((_, i) => <rect key={i} x={it.x - 24 + (i % 4) * 14} y={mouth - 20 + fall - Math.floor(i / 4) * 16} width={it.kind === 'salt' ? 11 : 9} height={it.kind === 'salt' ? 11 : 9} rx={it.kind === 'salt' ? 2 : 5} fill={it.kind === 'salt' ? '#fff' : SAND} stroke={INK} strokeWidth={3} />))}
              <Geyser x={it.x} y={mouth + 3} h={t > 14 ? h : 0} w={it.kind === 'mint' ? 0.75 : 0.5} seed={it.label} />
            </g>
          );
        })}
      </svg>
      {items.map((it) => <Pill key={it.label} text={it.label} x={it.x} y={1300} at={it.at} bg={it.kind === 'mint' ? YEL : '#ffffff'} color={INK} size={46} />)}
      {f > 120 && f < 165 && <Pill text="much weaker 😴" x={380} y={560} at={120} bg={SKY} color={INK} size={46} />}
      {f > 175 && <div style={{position: 'absolute', top: 1360, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 54, color: '#fff', textShadow: OUT}}>the secret: <Marker at={180}>rough surface</Marker></div>}
    </AbsoluteFill>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const opts = ['🧂 salt', '🏖️ sand', '🍬 mint'];
  return (
    <AbsoluteFill>
      <Big y={110} size={96}>which one first? 👇</Big>
      <div style={{position: 'absolute', top: 320, width: '100%', display: 'flex', justifyContent: 'center', gap: 26}}>
        {opts.map((o, i) => {
          const s = spring({frame: f - 8 - i * 10, fps: FPS, config: {damping: 10}});
          return <div key={o} style={{background: i === 2 ? YEL : CREAM, color: INK, fontFamily: 'B8', fontSize: 52, padding: '14px 30px', borderRadius: 30, boxShadow: OUT, transform: `scale(${s}) rotate(${Math.sin(f / 7 + i * 2) * 4}deg)`}}>{o}</div>;
        })}
      </div>
      <CTA />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: YEL}, fizz: {C: Fizz, hue: SKY}, pits: {C: Pits, hue: TEAL}, rush: {C: Rush, hue: ORG},
  diet: {C: Diet, hue: PURPLE}, salt: {C: Salt, hue: GREEN}, cta: {C: Ask, hue: PINK},
};
