import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, interpolateColors, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '5 animal superpowers that sound fake';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const PURPLE = '#9b5cff', LEAF = '#3BB273', LEAF2 = '#2A8A57', BROWN = '#8A5A3B', BROWN2 = '#6B432B', WATER = '#2F6FC9', WATER2 = '#4B8BE0',
  BEETLE = '#2D3A6B', BEETLE2 = '#4B5C9E', TOAD = '#8C9A4B', TOAD2 = '#6E7A36', FROG = '#C08A55', FROG2 = '#5B3A22', EEL = '#5A5F3C', EEL2 = '#7C8350',
  BILL = '#3B3B4F', GLOW = '#57FFD5', ICE = '#CFE9FF';

const N5 = 5;
const svg = (children: React.ReactNode, h = 1420) => <svg width={1080} height={h} style={{position: 'absolute', top: 0}}>{children}</svg>;
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lerp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {...clamp, easing: ease});

const Tag: React.FC<{t: string; x: number; y: number; at: number; bg?: string; color?: string; size?: number}> = ({t, x, y, at, bg = '#fff', color = INK, size = 44}) => (
  <Pill text={t} x={x} y={y} at={at} bg={bg} color={color} size={size} />
);

const Stamp: React.FC<{t: string; at: number; y: number; color?: string; size?: number; rot?: number}> = ({t, at, y, color = YEL, size = 92, rot = -6}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, 8);
  return (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', transform: `scale(${2 - s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 2)}}>
      <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: size, color, border: `10px solid ${color}`, borderRadius: 26, padding: '0 34px', background: '#14142Bdd', whiteSpace: 'nowrap'}}>{t}</span>
    </div>
  );
};

/* ---------- animals (flat vector, thick ink outline) ---------- */

/** Bombardier beetle, side view facing left. Rear tip at (160, 10). xray 0..1 shows the two sacs and the chamber. */
const Beetle: React.FC<{f: number; xray?: number; mix?: number}> = ({f, xray = 0, mix = 0}) => {
  const wig = Math.sin(f / 4) * 4;
  return (
    <g>
      {[[-60, 30, -95, 95, -118, 98], [0, 35, -8, 102, -28, 106], [60, 30, 92, 96, 116, 99]].map(([a, b, c, d, e, g], i) => (
        <g key={i} transform={`rotate(${i === 1 ? -wig : wig} ${a} ${b})`}>
          <path d={`M ${a} ${b} L ${c} ${d} L ${e} ${g}`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M ${a} ${b} L ${c} ${d} L ${e} ${g}`} fill="none" stroke={ORG} strokeWidth={7} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      ))}
      <path d={`M -165 -5 Q -200 -60 ${-240 + wig} -72`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <path d={`M -158 -12 Q -178 -72 ${-205 - wig} -98`} fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      <ellipse cx={40} cy={0} rx={122} ry={72} fill={BEETLE} stroke={INK} strokeWidth={10} />
      <path d="M -60 -22 Q 40 -78 158 -6" fill="none" stroke={BEETLE2} strokeWidth={9} strokeLinecap="round" />
      <ellipse cx={-95} cy={5} rx={46} ry={43} fill={ORG} stroke={INK} strokeWidth={10} />
      <circle cx={-145} cy={15} r={33} fill={ORG} stroke={INK} strokeWidth={10} />
      <circle cx={-158} cy={7} r={8} fill={INK} />
      {xray > 0 && (
        <g opacity={xray}>
          <ellipse cx={40} cy={0} rx={112} ry={62} fill="#ffffff" opacity={0.18} />
          <circle cx={-10} cy={-8} r={30} fill={YEL} stroke={INK} strokeWidth={7} />
          <circle cx={55} cy={-8} r={30} fill={SKY} stroke={INK} strokeWidth={7} />
          <path d="M 20 -8 L 30 -8" stroke={INK} strokeWidth={6} />
          <circle cx={122} cy={12} r={24} fill={interpolateColors(mix, [0, 1], ['#ffffff', RED])} stroke={INK} strokeWidth={7} />
          <path d="M 85 -2 L 102 6" stroke={INK} strokeWidth={6} />
        </g>
      )}
    </g>
  );
};

/** Toad facing left, origin at body centre. open 0..1 = mouth. */
const Toad: React.FC<{f: number; open?: number; puff?: number}> = ({f, open = 0, puff = 0}) => (
  <g transform={`scale(${1 + puff * 0.08}, ${1 - puff * 0.05})`}>
    <ellipse cx={-120} cy={105} rx={55} ry={28} fill={TOAD2} stroke={INK} strokeWidth={9} />
    <ellipse cx={70} cy={108} rx={60} ry={28} fill={TOAD2} stroke={INK} strokeWidth={9} />
    <ellipse cx={0} cy={0} rx={205} ry={122} fill={TOAD} stroke={INK} strokeWidth={11} />
    <ellipse cx={-10} cy={58} rx={150} ry={55} fill="#C9D08A" />
    {[[60, -60, 14], [120, -20, 11], [20, -85, 10], [150, -70, 9], [95, 20, 10]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={TOAD2} />)}
    {[-115, -25].map((x, i) => (
      <g key={i}>
        <circle cx={x} cy={-112} r={40} fill={TOAD} stroke={INK} strokeWidth={10} />
        <circle cx={x} cy={-114} r={24} fill="#F2C14E" />
        <ellipse cx={x} cy={-114} rx={15} ry={Math.abs(Math.sin(f / 40)) > 0.97 ? 2 : 8} fill={INK} />
      </g>
    ))}
    <ellipse cx={-95} cy={-12} rx={104} ry={6 + open * 62} fill="#5a1f2e" stroke={INK} strokeWidth={9} />
    {open > 0.3 && <ellipse cx={-95} cy={-12 + open * 30} rx={50} ry={open * 22} fill={PINK} />}
  </g>
);

/** Archerfish facing right. Mouth tip at (165, -22). */
const Archer: React.FC<{f: number; id: string}> = ({f, id}) => {
  const tail = Math.sin(f / 5) * 10;
  return (
    <g>
      <defs><clipPath id={id}><ellipse cx={0} cy={0} rx={160} ry={75} /></clipPath></defs>
      <path d={`M -140 0 L -235 ${-62 + tail} L -215 0 L -235 ${62 + tail} Z`} fill="#C9D3DA" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -40 -68 Q 10 -120 60 -66 Z" fill="#C9D3DA" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={160} ry={75} fill="#EEF3F6" />
      <g clipPath={`url(#${id})`}>
        {[-95, -35, 30].map((x, i) => <path key={i} d={`M ${x} -80 Q ${x + 18} -20 ${x + 6} ${i === 2 ? -10 : 20}`} stroke={INK} strokeWidth={26} strokeLinecap="round" fill="none" />)}
        <ellipse cx={0} cy={45} rx={170} ry={35} fill="#F7E7A8" opacity={0.7} />
      </g>
      <ellipse cx={0} cy={0} rx={160} ry={75} fill="none" stroke={INK} strokeWidth={10} />
      <circle cx={100} cy={-26} r={24} fill="#fff" stroke={INK} strokeWidth={7} />
      <circle cx={108} cy={-28} r={11} fill={INK} />
      <path d="M 150 -30 L 166 -22 L 150 -14" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

/** Small bug (fly) facing left. */
const Bug: React.FC<{f: number; ghost?: boolean}> = ({f, ghost}) => (
  <g opacity={ghost ? 0.45 : 1}>
    <ellipse cx={-10} cy={-28} rx={24} ry={14} fill="#ffffffcc" stroke={INK} strokeWidth={4} transform={`rotate(${-20 + Math.sin(f) * 18} -10 -20)`} />
    <ellipse cx={0} cy={0} rx={34} ry={20} fill={ghost ? 'none' : '#3E4A3B'} stroke={ghost ? '#fff' : INK} strokeWidth={6} strokeDasharray={ghost ? '10 8' : undefined} />
    <circle cx={-34} cy={-2} r={14} fill={ghost ? 'none' : RED} stroke={ghost ? '#fff' : INK} strokeWidth={5} />
  </g>
);

/** Wood frog facing right, sitting. ice 0..1 freezes it. heart 0..1 glows the heart. */
const WoodFrog: React.FC<{f: number; ice?: number; heart?: number}> = ({f, ice = 0, heart = 0}) => {
  const c = (col: string) => interpolateColors(ice, [0, 1], [col, '#BFDDF5']);
  const breathe = ice > 0.5 ? 0 : Math.sin(f / 7) * 4;
  return (
    <g>
      <path d="M -40 40 Q -170 40 -130 105 L -30 110" fill={c(FROG)} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d="M -120 108 L -175 116 M -120 108 L -165 128" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      <ellipse cx={0} cy={20} rx={125} ry={82 + breathe} fill={c(FROG)} stroke={INK} strokeWidth={10} />
      <ellipse cx={20} cy={60} rx={90} ry={35} fill={c('#E9D2A8')} />
      <ellipse cx={105} cy={-38} rx={78} ry={56} fill={c(FROG)} stroke={INK} strokeWidth={10} />
      <ellipse cx={112} cy={-50} rx={56} ry={17} fill={c(FROG2)} />
      <circle cx={118} cy={-62} r={20} fill={ice > 0.6 ? '#fff' : '#F2C14E'} stroke={INK} strokeWidth={6} />
      {ice < 0.6 && <circle cx={124} cy={-62} r={8} fill={INK} />}
      <path d="M 140 -18 Q 160 -12 176 -26" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
      <path d="M 90 40 L 105 105 L 130 108" fill="none" stroke={INK} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" />
      {heart > 0 && (
        <g transform={`translate(35 5) scale(${0.8 + 0.25 * heart * Math.abs(Math.sin(f / 5))})`} opacity={heart}>
          <circle r={55} fill={RED} opacity={0.25} />
          <path d="M 0 22 C -40 -5 -30 -38 0 -18 C 30 -38 40 -5 0 22 Z" fill={RED} stroke={INK} strokeWidth={5} />
        </g>
      )}
      {ice > 0 && (
        <g opacity={ice}>
          {[[-60, -20], [20, -40], [60, 60], [-90, 50], [130, -10], [-20, 80]].map(([x, y], i) => (
            <g key={i} transform={`translate(${x} ${y}) rotate(${i * 25})`} stroke="#fff" strokeWidth={4} strokeLinecap="round">
              <path d="M -14 0 L 14 0 M 0 -14 L 0 14 M -10 -10 L 10 10 M -10 10 L 10 -10" />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/** Electric eel (knifefish), head at right. */
const Eel: React.FC<{f: number; len?: number}> = ({f, len = 640}) => {
  const pts: string[] = [];
  for (let i = 0; i <= 40; i++) {
    const t = i / 40; const x = -len / 2 + t * len;
    const y = Math.sin(t * Math.PI * 2.2 - f / 5) * 34 * (1 - t * 0.7);
    pts.push(`${i ? 'L' : 'M'} ${x.toFixed(1)} ${y.toFixed(1)}`);
  }
  const d = pts.join(' ');
  const hx = len / 2;
  return (
    <g>
      <path d={d} fill="none" stroke={INK} strokeWidth={84} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={EEL} strokeWidth={66} strokeLinecap="round" strokeLinejoin="round" />
      <path d={d} fill="none" stroke={ORG} strokeWidth={12} strokeLinecap="round" transform="translate(0 20)" opacity={0.8} />
      <ellipse cx={hx + 18} cy={2} rx={62} ry={42} fill={EEL} stroke={INK} strokeWidth={10} />
      <circle cx={hx + 40} cy={-12} r={9} fill={INK} />
      <path d={`M ${hx + 55} 18 Q ${hx + 68} 24 ${hx + 78} 14`} fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** Platypus facing left. glow = UV fluorescent version. Hind spur at (118, 78). */
const Platypus: React.FC<{f: number; glow?: boolean; spur?: number}> = ({f, glow, spur = 0}) => {
  const body = glow ? GLOW : BROWN, dark = glow ? '#1FB89A' : BROWN2, bill = glow ? '#2A7F72' : BILL;
  const wag = Math.sin(f / 8) * 5;
  return (
    <g>
      <g transform={`rotate(${wag} 170 10)`}><ellipse cx={205} cy={12} rx={95} ry={40} fill={dark} stroke={INK} strokeWidth={10} /></g>
      <path d="M -90 70 L -120 105 L -60 105 Z" fill={bill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <path d="M 90 70 L 70 108 L 135 108 Z" fill={bill} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={20} cy={0} rx={175} ry={88} fill={body} stroke={INK} strokeWidth={11} />
      <ellipse cx={0} cy={45} rx={130} ry={34} fill={glow ? '#A8FFEA' : '#B07D57'} opacity={0.8} />
      <circle cx={-130} cy={-12} r={60} fill={body} stroke={INK} strokeWidth={10} />
      <path d="M -175 -15 C -250 -40 -305 -10 -300 18 C -296 44 -250 46 -175 22 Z" fill={bill} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <circle cx={-262} cy={2} r={5} fill={INK} /><circle cx={-246} cy={-4} r={5} fill={INK} />
      <circle cx={-140} cy={-34} r={10} fill={INK} />
      {spur > 0 && (
        <g transform={`translate(122 80) scale(${spur})`}>
          <circle r={40} fill={RED} opacity={0.3} />
          <path d="M -8 -6 L 30 20 L -2 10 Z" fill="#F2E3C6" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
        </g>
      )}
    </g>
  );
};

/** Little tile with an animal drawing (used in the hook). */
const Tile: React.FC<{i: number; at: number; children: React.ReactNode}> = ({i, at, children}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 9);
  return (
    <div style={{width: 176, height: 176, borderRadius: 32, background: CREAM, boxShadow: OUT, border: `6px solid ${INK}`, overflow: 'hidden', position: 'relative',
      transform: `scale(${s}) rotate(${(1 - s) * 20 + Math.sin(f / 8 + i) * 3}deg)`}}>
      <svg width={176} height={176} viewBox="-200 -200 400 400" style={{position: 'absolute'}}>{children}</svg>
    </div>
  );
};

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const q = sp(f, 125, 8);
  const shake = f > 125 ? Math.sin(f * 1.3) * 4 : 0;
  return (
    <AbsoluteFill>
      <Slam words={['SOUNDS', 'FAKE?']} at={4} y={170} size={150} gap={10} />
      <div style={{position: 'absolute', top: 470, width: '100%', display: 'flex', justifyContent: 'center', gap: 18}}>
        <Tile i={0} at={60}><g transform="scale(0.85) translate(30 0)"><Beetle f={f} /></g></Tile>
        <Tile i={1} at={68}><g transform="scale(0.8) translate(30 0)"><Archer f={f} id="hookfish" /></g></Tile>
        <Tile i={2} at={76}><g transform="scale(0.95) translate(-20 0)"><WoodFrog f={f} /></g></Tile>
        <Tile i={3} at={84}><g transform="scale(0.5) translate(-60 0)"><Eel f={f} len={460} /></g></Tile>
        <Tile i={4} at={92}><text x={0} y={70} textAnchor="middle" fontFamily="B8" fontSize={220} fill={PINK} stroke={INK} strokeWidth={10}>?</text></Tile>
      </div>
      <Stamp t="ALL REAL" at={95} y={720} />
      {f > 125 && (
        <div style={{position: 'absolute', left: 540, top: 900, transform: `translate(-50%,0) scale(${q}) rotate(${shake}deg)`, width: 560, height: 420, borderRadius: 40, background: PINK,
          border: `8px solid ${INK}`, boxShadow: OUT, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'}}>
          <div style={{fontFamily: 'B8', fontSize: 120, color: '#fff', textShadow: `0 7px 0 ${INK}`}}>#1</div>
          <div style={{fontFamily: 'B8', fontSize: 58, color: INK, background: YEL, padding: '4px 26px', borderRadius: 18}}>breaks every rule</div>
        </div>
      )}
      <Huh mood="shocked" x={150} y={1010} h={230} at={30} />
    </AbsoluteFill>
  );
};

const BeetleScene: React.FC = () => {
  const f = useCurrentFrame();
  const x = lerp(f, 55, 75);
  const mix = lerp(f, 110, 150);
  const fire = f > 158;
  const pulse = fire ? Math.abs(Math.sin(f * 1.6)) : 0;
  return (
    <AbsoluteFill>
      <Counter n={1} of={N5} color={ORG} />
      <Tag t="bombardier beetle" x={540} y={260} at={4} bg={ORG} color={INK} size={58} />
      {svg(<>
        <path d="M 0 900 Q 300 870 540 890 Q 800 910 1080 880 L 1080 1420 L 0 1420 Z" fill="#6B4F35" opacity={0.55} />
        <g transform={`translate(380 760) scale(${1.45 + 0.03 * pulse})`}><Beetle f={f} xray={x} mix={mix} /></g>
        {fire && Array.from({length: 9}).map((_, i) => {
          const t = ((f - 158) * 0.07 + i / 9) % 1;
          const px = 612 + t * 420, py = 778 - t * 120 - Math.sin(t * 3) * 40;
          return <circle key={i} cx={px} cy={py} r={20 + t * 60} fill={i % 2 ? '#fff' : YEL} stroke={INK} strokeWidth={6} opacity={1 - t * 0.6} />;
        })}
      </>)}
      <Pill text="chemical A" x={300} y={520} at={70} bg={YEL} color={INK} size={40} />
      <Pill text="chemical B" x={640} y={520} at={80} bg={SKY} color={INK} size={40} />
      {f > 112 && <Pill text="mix! 💥" x={330} y={960} at={112} bg={RED} size={46} />}
      {f > 160 && (
        <div style={{position: 'absolute', top: 1060, width: '100%', display: 'flex', justifyContent: 'center', gap: 30}}>
          <div style={{background: CREAM, borderRadius: 30, padding: '14px 36px', boxShadow: OUT, border: `6px solid ${INK}`, fontFamily: 'B8', fontSize: 74, color: RED, transform: `scale(${sp(f, 160, 10)})`}}>
            ~<Count to={100} at={162} len={45} />°C
          </div>
          <div style={{background: CREAM, borderRadius: 30, padding: '14px 36px', boxShadow: OUT, border: `6px solid ${INK}`, fontFamily: 'B8', fontSize: 52, color: INK, transform: `scale(${sp(f, 200, 10)})`, display: 'flex', alignItems: 'center'}}>
            ~500 pulses/sec
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

const ToadScene: React.FC = () => {
  const f = useCurrentFrame();
  const open = f < 25 ? lerp(f, 5, 20) : f < 60 ? 1 - lerp(f, 45, 58) : f < 140 ? 0 : f < 175 ? lerp(f, 138, 148) : 1 - lerp(f, 175, 190);
  // beetle falls into mouth 15..50, hidden, then flies out 145..190
  const fallT = lerp(f, 15, 50);
  const outT = lerp(f, 145, 195);
  const inside = f >= 50 && f < 145;
  const puff = f > 60 && f < 140 ? Math.max(0, Math.sin((f - 60) / 4)) : 0;
  const pops = [72, 92, 112];
  return (
    <AbsoluteFill>
      <Counter n={1} of={N5} color={ORG} />
      <Tag t="the toad test" x={540} y={260} at={4} bg={TOAD} color={INK} size={54} />
      {svg(<>
        <g transform={`translate(560 820) scale(1.35) rotate(${f > 140 && f < 180 ? Math.sin(f) * 3 : 0})`}><Toad f={f} open={open} puff={puff} /></g>
        {!inside && f < 145 && <g transform={`translate(${430 + fallT * -20} ${420 + fallT * 380}) scale(0.5) rotate(${fallT * 160})`}><Beetle f={f} /></g>}
        {f >= 145 && <g transform={`translate(${430 - outT * 260} ${805 - outT * 360 + Math.pow(outT, 2) * 120}) scale(0.5) rotate(${-outT * 540})`}><Beetle f={f} /></g>}
        {pops.map((p, i) => f > p && f < p + 22 && (
          <g key={i} transform={`translate(${520 + i * 70} ${820 + (i % 2) * 40}) scale(${sp(f, p, 8)})`}>
            <path d="M 0 -60 L 15 -18 L 60 -20 L 24 8 L 40 52 L 0 26 L -40 52 L -24 8 L -60 -20 L -15 -18 Z" fill={YEL} stroke={INK} strokeWidth={6} />
          </g>
        ))}
      </>)}
      {f > 72 && f < 140 && <Pill text="POP! POP!" x={760} y={560} at={72} bg={YEL} color={INK} size={52} />}
      {f > 150 && (
        <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 150, 10)})`}}>
          <span style={{display: 'inline-block', background: CREAM, borderRadius: 30, padding: '10px 40px', boxShadow: OUT, border: `6px solid ${INK}`, fontFamily: 'B8', fontSize: 64, color: INK}}>
            <span style={{color: LEAF2}}><Count to={43} at={152} len={35} suffix="%" /></span> escaped alive
          </span>
        </div>
      )}
      <Huh mood="laughing" x={900} y={1050} h={200} at={160} />
    </AbsoluteFill>
  );
};

const ArcherScene: React.FC = () => {
  const f = useCurrentFrame();
  const jet = lerp(f, 55, 82);
  const hit = f > 82;
  const fall = lerp(f, 82, 120);
  const meas = lerp(f, 130, 160);
  const bugX = 760, bugY = 470;
  return (
    <AbsoluteFill>
      <Counter n={2} of={N5} color={SKY} />
      <Tag t="archerfish" x={540} y={260} at={4} bg={SKY} color={INK} size={58} />
      {svg(<>
        <path d="M 1080 380 Q 900 400 700 430" stroke={BROWN2} strokeWidth={22} strokeLinecap="round" fill="none" />
        <path d="M 820 415 Q 760 380 700 430 Q 770 450 820 415 Z" fill={LEAF} stroke={INK} strokeWidth={7} />
        <rect x={0} y={860} width={1080} height={560} fill={WATER} opacity={0.75} />
        <path d={`M 0 860 ${Array.from({length: 13}).map((_, i) => `Q ${i * 90 + 45} ${860 + Math.sin(f / 6 + i) * 10} ${i * 90 + 90} 860`).join(' ')}`} stroke={WATER2} strokeWidth={10} fill="none" />
        <g transform={`translate(300 990) rotate(-28)`}><Archer f={f} id="archfish" /></g>
        <Arrow d={`M 438 905 Q 600 560 ${bugX - 20} ${bugY + 10}`} color="#BFE6FF" progress={jet} w={18} />
        {!hit && <g transform={`translate(${bugX} ${bugY - 22})`}><Bug f={f} /></g>}
        {hit && <g transform={`translate(${bugX + fall * 40} ${bugY - 22 + fall * 400}) rotate(${fall * 220})`}><Bug f={f} /></g>}
        {hit && f < 100 && Array.from({length: 6}).map((_, i) => (
          <circle key={i} cx={bugX + Math.cos(i) * (f - 82) * 4} cy={bugY + Math.sin(i * 2) * (f - 82) * 3} r={8} fill="#BFE6FF" stroke={INK} strokeWidth={3} />
        ))}
        {meas > 0 && <>
          <Arrow d="M 330 360 L 330 830" color={YEL} progress={meas} w={10} />
          <Arrow d="M 330 360 L 310 390 M 330 360 L 350 390" color={YEL} progress={meas} w={10} />
        </>}
      </>)}
      <Pill text="SPLASH!" x={780} y={630} at={82} bg="#fff" color={WATER} size={48} />
      {meas > 0 && <Pill text="up to ~10 ft (3 m)" x={330} y={600} at={135} bg={YEL} color={INK} size={46} />}
      <Huh mood="shocked" x={920} y={1080} h={190} at={95} />
    </AbsoluteFill>
  );
};

const AimScene: React.FC = () => {
  const f = useCurrentFrame();
  const ray = lerp(f, 15, 60);
  const ghost = lerp(f, 55, 75);
  const snap = lerp(f, 115, 140);
  const realX = 720, realY = 540, ghostX = 830, ghostY = 410;
  const chX = ghostX + (realX - ghostX) * snap, chY = ghostY + (realY - ghostY) * snap;
  const surfY = 800;
  return (
    <AbsoluteFill>
      <Counter n={2} of={N5} color={SKY} />
      {svg(<>
        <rect x={0} y={surfY} width={1080} height={620} fill={WATER} opacity={0.75} />
        <line x1={0} y1={surfY} x2={1080} y2={surfY} stroke={WATER2} strokeWidth={10} />
        <g transform="translate(250 1010) rotate(-25) scale(0.9)"><Archer f={f} id="aimfish" /></g>
        {/* real light path: bug -> surface point -> eye (bends) */}
        <Arrow d={`M ${realX} ${realY} L 560 ${surfY} L 330 958`} color={YEL} progress={ray} w={10} />
        {/* where the fish thinks it is: straight line back from eye */}
        {ghost > 0 && <path d={`M 330 958 L ${ghostX} ${ghostY}`} stroke="#ffffff" strokeWidth={6} strokeDasharray="18 14" opacity={ghost * 0.8} />}
        {ghost > 0 && <g transform={`translate(${ghostX} ${ghostY})`} opacity={ghost}><Bug f={f} ghost /></g>}
        <g transform={`translate(${realX} ${realY})`}><Bug f={f} /></g>
        {f > 100 && (
          <g transform={`translate(${chX} ${chY}) scale(${sp(f, 100, 10)}) rotate(${f * 2})`}>
            <circle r={70} fill="none" stroke={RED} strokeWidth={9} />
            <path d="M -95 0 L -45 0 M 45 0 L 95 0 M 0 -95 L 0 -45 M 0 45 L 0 95" stroke={RED} strokeWidth={9} strokeLinecap="round" />
          </g>
        )}
      </>)}
      <Pill text="light bends here" x={560} y={surfY + 60} at={40} bg={YEL} color={INK} size={42} />
      {ghost > 0 && f < 115 && <Pill text="looks like it's here" x={760} y={320} at={60} bg="#ffffff" color={INK} size={40} />}
      {f > 140 && <Pill text="real bug ✓" x={720} y={680} at={140} bg={LEAF} color="#fff" size={44} />}
      <Slam words={['SNIPER', 'MODE']} at={128} y={1150} size={110} gap={8} />
    </AbsoluteFill>
  );
};

const FrogScene: React.FC = () => {
  const f = useCurrentFrame();
  const ice = lerp(f, 45, 120);
  const flat = f > 130;
  const ecg: string[] = [];
  for (let i = 0; i <= 120; i++) {
    const x = 170 + i * 6;
    const ph = ((i * 6 + f * 6) % 240) / 240;
    const beat = ph > 0.45 && ph < 0.55 ? Math.sin((ph - 0.45) * 10 * Math.PI * 2) * 60 : 0;
    const k = Math.max(0, 1 - lerp(f, 120, 135));
    ecg.push(`${i ? 'L' : 'M'} ${x} ${1240 - beat * k}`);
  }
  return (
    <AbsoluteFill>
      <Counter n={3} of={N5} color={TEAL} />
      <Tag t="wood frog" x={540} y={260} at={4} bg={TEAL} color={INK} size={58} />
      {svg(<>
        {Array.from({length: 22}).map((_, i) => {
          const x = (i * 97) % 1080, y = ((i * 173 + f * (2 + (i % 3))) % 1000) + 320;
          return <circle key={i} cx={x} cy={y} r={5 + (i % 3) * 2} fill="#fff" opacity={0.7 * ice} />;
        })}
        <rect x={140} y={590} width={800} height={10} rx={5} fill="#fff" opacity={0.5} />
        <g transform="translate(540 760) scale(1.7)"><WoodFrog f={f} ice={ice} /></g>
        {ice > 0.05 && <rect x={270} y={500} width={540} height={460} rx={60} fill={ICE} opacity={0.25 * ice} stroke="#fff" strokeWidth={8} strokeOpacity={0.6 * ice} />}
        <rect x={150} y={1150} width={780} height={180} rx={28} fill="#0B0B1A" stroke={INK} strokeWidth={8} />
        <path d={ecg.join(' ')} fill="none" stroke={flat ? RED : LEAF} strokeWidth={8} strokeLinejoin="round" />
      </>)}
      <div style={{position: 'absolute', top: 395, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 6px 0 ${INK}`, opacity: lerp(f, 70, 80)}}>
        frozen for up to <span style={{color: YEL}}><Count to={8} at={72} len={30} /></span> months
      </div>
      {flat && <Pill text="no heartbeat" x={330} y={1100} at={132} bg={RED} size={44} />}
      {f > 160 && <Pill text="no breathing" x={760} y={1100} at={160} bg={RED} size={44} />}
    </AbsoluteFill>
  );
};

const ThawScene: React.FC = () => {
  const f = useCurrentFrame();
  const sugar = lerp(f, 5, 60);
  const sun = lerp(f, 70, 100);
  const ice = 1 - lerp(f, 80, 125);
  const heart = lerp(f, 85, 100) * (f < 150 ? 1 : 1 - lerp(f, 150, 160));
  const hop = lerp(f, 140, 175);
  const hx = 500 + hop * 230, hy = 800 - Math.sin(hop * Math.PI) * 260;
  return (
    <AbsoluteFill>
      <Counter n={3} of={N5} color={TEAL} />
      {svg(<>
        <g transform={`translate(880 ${520 - sun * 160}) rotate(${f})`} opacity={sun}>
          {Array.from({length: 10}).map((_, i) => <rect key={i} x={-8} y={-130} width={16} height={40} rx={8} fill={YEL} transform={`rotate(${i * 36})`} />)}
          <circle r={75} fill={YEL} stroke={INK} strokeWidth={9} />
        </g>
        <path d="M 0 960 Q 540 920 1080 960 L 1080 1420 L 0 1420 Z" fill={interpolateColors(sun, [0, 1], ['#E8F3FC', LEAF])} stroke={INK} strokeWidth={9} />
        <g transform={`translate(${hx} ${hy}) scale(1.6)`}><WoodFrog f={f} ice={Math.max(0, ice)} heart={heart} /></g>
        {/* sugar hexagons flying into the body */}
        {f < 90 && Array.from({length: 12}).map((_, i) => {
          const sx = (i % 2 ? -1 : 1) * (300 + (i * 53) % 200), sy = -260 + (i * 71) % 420;
          const t = Math.min(1, Math.max(0, sugar * 1.4 - i * 0.03));
          const x = 540 + sx * (1 - t), y = 800 + sy * (1 - t);
          return <polygon key={i} points="0,-22 19,-11 19,11 0,22 -19,11 -19,-11" transform={`translate(${x} ${y})`} fill={YEL} stroke={INK} strokeWidth={5} opacity={1 - Math.max(0, t - 0.85) * 6} />;
        })}
      </>)}
      <Pill text="sugar = antifreeze" x={540} y={300} at={10} bg={YEL} color={INK} size={52} />
      {f > 90 && f < 160 && <Pill text="heart first ❤" x={540} y={1090} at={92} bg={RED} size={50} />}
      {f > 150 && <Pill text="boing!" x={600} y={420} at={150} bg="#fff" color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const EelScene: React.FC = () => {
  const f = useCurrentFrame();
  const strike = lerp(f, 55, 70);
  const knife = sp(f, 75, 10);
  const zap = f > 112;
  const bar = lerp(f, 125, 175);
  const flash = zap && (f % 10 < 3) ? 1 : 0;
  return (
    <AbsoluteFill>
      <Counter n={4} of={N5} color={YEL} />
      {svg(<>
        <rect x={0} y={0} width={1080} height={1420} fill={YEL} opacity={flash * 0.12} />
        <g transform="translate(500 470)"><Eel f={f} /></g>
        {zap && [[-200, -120], [60, -140], [320, -110], [-60, 120], [220, 130]].map(([x, y], i) => {
          const on = (f + i * 3) % 12 < 7;
          return on ? <path key={i} d={`M ${500 + x} ${470 + y} l 22 -40 l -16 6 l 26 -48`} transform={`translate(0 ${y > 0 ? 40 : 0})`} fill="none" stroke={YEL} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /> : null;
        })}
      </>)}
      <div style={{position: 'absolute', top: 640, width: '100%', display: 'flex', justifyContent: 'center', gap: 40, alignItems: 'center'}}>
        <div style={{position: 'relative', fontFamily: 'B8', fontSize: 70, color: '#ffffffcc', background: '#ffffff22', padding: '6px 40px', borderRadius: 24, transform: `scale(${sp(f, 35, 10)})`}}>
          eel?
          <div style={{position: 'absolute', left: 16, right: 16, top: '50%', height: 12, borderRadius: 6, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-4deg)`}} />
        </div>
        {f > 75 && <div style={{fontFamily: 'B8', fontSize: 70, color: INK, background: CREAM, padding: '6px 40px', borderRadius: 24, boxShadow: OUT, transform: `scale(${knife}) rotate(${(1 - knife) * 8}deg)`}}>knifefish!</div>}
      </div>
      {f > 112 && (
        <div style={{position: 'absolute', left: 140, right: 140, top: 830}}>
          {[{lab: 'wall outlet (US)', v: 120, c: SKY}, {lab: 'electric eel', v: 860, c: YEL}].map((b, i) => (
            <div key={i} style={{marginBottom: 34}}>
              <div style={{fontFamily: 'B8', fontSize: 44, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>{b.lab}</div>
              <div style={{display: 'flex', alignItems: 'center', gap: 20}}>
                <div style={{height: 74, width: (b.v / 860) * 640 * bar, background: b.c, borderRadius: 18, border: `6px solid ${INK}`, boxShadow: OUT}} />
                <div style={{fontFamily: 'B8', fontSize: 64, color: b.c, textShadow: `0 6px 0 ${INK}`}}><Count to={b.v} at={125} len={50} suffix="V" /></div>
              </div>
            </div>
          ))}
        </div>
      )}
      {f > 180 && <Pill text="~7x ⚡" x={540} y={1340} at={180} bg={RED} size={56} />}
    </AbsoluteFill>
  );
};

const PlatypusScene: React.FC = () => {
  const f = useCurrentFrame();
  const sense = f > 40 && f < 125;
  const spur = sp(f, 120, 9) * (f > 120 ? 1 : 0);
  const egg = sp(f, 168, 8);
  const px = 600, py = 700;
  return (
    <AbsoluteFill>
      <Counter n={5} of={N5} color={PINK} />
      <Tag t="platypus" x={540} y={260} at={4} bg={PINK} color="#fff" size={60} />
      {svg(<>
        <path d="M 0 920 Q 540 890 1080 920 L 1080 1420 L 0 1420 Z" fill="#6B4F35" opacity={0.6} />
        <g transform={`translate(${px} ${py}) scale(1.4)`}><Platypus f={f} spur={spur} /></g>
        {/* little shrimp in the mud sending electric signals */}
        <g transform="translate(150 1000)">
          <path d="M -40 0 Q 0 -40 40 0 Q 0 20 -40 0 Z" fill={ORG} stroke={INK} strokeWidth={6} />
          <path d="M -40 0 L -60 -14 M -40 0 L -60 12" stroke={INK} strokeWidth={5} strokeLinecap="round" />
        </g>
        {sense && Array.from({length: 4}).map((_, i) => {
          const t = (((f - 40) * 1.6 + i * 30) % 120) / 120;
          return <circle key={i} cx={150} cy={1000} r={30 + t * 260} fill="none" stroke={YEL} strokeWidth={8} strokeDasharray="20 16" opacity={(1 - t) * 0.9} />;
        })}
        {sense && f > 70 && <path d={`M 190 940 l 30 -30 l -12 0 l 30 -36`} fill="none" stroke={YEL} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={(f % 8) < 5 ? 1 : 0.2} />}
        {f > 165 && (
          <g transform={`translate(880 990) scale(${egg}) rotate(${Math.sin(f / 5) * 6})`}>
            <ellipse rx={58} ry={74} fill={CREAM} stroke={INK} strokeWidth={9} />
            <path d="M -30 -30 Q -20 -50 0 -54" fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" />
          </g>
        )}
      </>)}
      <div style={{position: 'absolute', left: 60, top: 390, display: 'flex', flexDirection: 'column', gap: 18}}>
        {[{t: '⚡ senses electricity', at: 45}, {t: '☠ venom spur (males)', at: 122}, {t: '🥚 lays eggs', at: 168}].map((r, i) => {
          const s = sp(f, r.at, 10);
          return f > r.at ? <div key={i} style={{fontFamily: 'B8', fontSize: 46, color: INK, background: [YEL, RED, CREAM][i], padding: '6px 26px', borderRadius: 20, boxShadow: OUT, alignSelf: 'flex-start',
            transform: `translateX(${(1 - s) * -200}px)`, opacity: Math.min(1, s * 2)}}>{r.t}</div> : null;
        })}
      </div>
      <Huh mood="thinking" x={940} y={1110} h={190} at={175} />
    </AbsoluteFill>
  );
};

const GlowScene: React.FC = () => {
  const f = useCurrentFrame();
  const dark = lerp(f, 0, 25);
  const lampIn = sp(f, 20, 12);
  const sweep = lerp(f, 40, 105, -38, 4);
  const full = lerp(f, 110, 135);
  const lx = 900, ly = 330;
  const rad = (sweep * Math.PI) / 180;
  const dir = Math.PI / 2 + 0.55 + rad; // beam direction
  const L = 1200, spread = 0.32 + full * 0.25;
  const p1 = [lx + Math.cos(dir - spread) * L, ly + Math.sin(dir - spread) * L];
  const p2 = [lx + Math.cos(dir + spread) * L, ly + Math.sin(dir + spread) * L];
  return (
    <AbsoluteFill>
      {svg(<>
        <defs>
          <clipPath id="beam"><polygon points={`${lx},${ly} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} /></clipPath>
          <filter id="glowf" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="18" /></filter>
        </defs>
        <g transform="translate(560 860) scale(1.45)"><Platypus f={f} /></g>
        <rect x={0} y={0} width={1080} height={1420} fill="#05050F" opacity={dark * 0.78} />
        <polygon points={`${lx},${ly} ${p1[0]},${p1[1]} ${p2[0]},${p2[1]}`} fill={PURPLE} opacity={0.22 * lampIn} />
        <g clipPath="url(#beam)" opacity={lerp(f, 40, 50) * (1 - full)}>
          <g transform="translate(560 860) scale(1.45)" filter="url(#glowf)" opacity={0.8}><Platypus f={f} glow /></g>
          <g transform="translate(560 860) scale(1.45)"><Platypus f={f} glow /></g>
        </g>
        <g opacity={full}>
          <g transform="translate(560 860) scale(1.45)" filter="url(#glowf)" opacity={0.8}><Platypus f={f} glow /></g>
          <g transform="translate(560 860) scale(1.45)"><Platypus f={f} glow /></g>
        </g>
        <g transform={`translate(${lx} ${ly}) rotate(${(dir * 180) / Math.PI - 90}) scale(${lampIn})`}>
          <rect x={-40} y={-150} width={80} height={130} rx={16} fill="#3A3A55" stroke={INK} strokeWidth={8} />
          <path d="M -55 -20 L 55 -20 L 40 20 L -40 20 Z" fill="#555577" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <rect x={-40} y={14} width={80} height={14} rx={6} fill={PURPLE} />
        </g>
      </>)}
      <Pill text="2020: UV light" x={300} y={300} at={18} bg={PURPLE} color="#fff" size={50} />
      <Slam words={['IT', 'GLOWS!']} at={112} y={420} size={150} color={GLOW} gap={8} />
      <Huh mood="shocked" x={170} y={1100} h={220} at={140} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: PINK}, beetle: {C: BeetleScene, hue: ORG}, toad: {C: ToadScene, hue: LEAF}, archer: {C: ArcherScene, hue: SKY},
  aim: {C: AimScene, hue: TEAL}, frog: {C: FrogScene, hue: SKY}, thaw: {C: ThawScene, hue: YEL}, eel: {C: EelScene, hue: PURPLE},
  platypus: {C: PlatypusScene, hue: PINK}, glow: {C: GlowScene, hue: PURPLE}, cta: {C: CTA, hue: PINK},
};
