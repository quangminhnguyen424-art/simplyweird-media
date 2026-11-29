import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = "where did grandpa's $100 go?";
export const segs = timing;

const GREEN = '#3DBE7A', BILL = '#9FD99B', BILL2 = '#5DAE6A', SKIN = '#F2C39B', PURPLE = '#9B7BFF', BROWN = '#B5713A';

/* ---------- characters & props ---------- */

/** Grandpa: bald top, white side hair, round glasses, cardigan. */
const Grandpa: React.FC<{x: number; y: number; s?: number; mood?: 'happy' | 'wow' | 'sad'; at?: number}> = ({x, y, s = 1, mood = 'happy', at = 0}) => {
  const f = useCurrentFrame();
  const p = spring({frame: f - at, fps: FPS, config: {damping: 11}});
  const bob = Math.sin(f / 7) * 5;
  return (
    <svg width={300 * s} height={460 * s} viewBox="0 0 300 460" style={{position: 'absolute', left: x - 150 * s, top: y + bob + (1 - p) * 400, overflow: 'visible', opacity: p > 0.02 ? 1 : 0}}>
      <rect x={60} y={230} width={180} height={210} rx={80} fill={ORG} stroke={INK} strokeWidth={10} />
      <path d="M 150 240 L 150 440" stroke={INK} strokeWidth={7} />
      {[290, 340, 390].map((cy) => <circle key={cy} cx={168} cy={cy} r={8} fill={CREAM} stroke={INK} strokeWidth={4} />)}
      <circle cx={150} cy={140} r={100} fill={SKIN} stroke={INK} strokeWidth={10} />
      <path d="M 52 150 Q 40 90 80 80 Q 70 120 72 160 Z" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 248 150 Q 260 90 220 80 Q 230 120 228 160 Z" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
      <path d="M 92 108 Q 115 96 138 108 M 162 108 Q 185 96 208 108" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" />
      <circle cx={115} cy={148} r={28} fill="#ffffff55" stroke={INK} strokeWidth={7} />
      <circle cx={185} cy={148} r={28} fill="#ffffff55" stroke={INK} strokeWidth={7} />
      <line x1={143} y1={148} x2={157} y2={148} stroke={INK} strokeWidth={7} />
      <circle cx={115} cy={150} r={9} fill={INK} /><circle cx={185} cy={150} r={9} fill={INK} />
      <path d="M 100 205 Q 150 175 200 205 Q 150 200 100 205 Z" fill="#fff" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
      {mood === 'happy' && <path d="M 122 218 Q 150 240 178 218" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'sad' && <path d="M 122 234 Q 150 214 178 234" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx={150} cy={226} rx={15} ry={18} fill={INK} />}
    </svg>
  );
};

/** Cartoon $100 bill (generic, no real portrait). cut: 0..1 = right half drifting away. */
const Bill: React.FC<{x: number; y: number; w?: number; rot?: number; cut?: number; label?: string}> = ({x, y, w = 460, rot = 0, cut = 0, label = '$100'}) => {
  const h = w * 0.46;
  const half = (side: 'L' | 'R') => (
    <div style={{position: 'absolute', left: side === 'L' ? 0 : w / 2, top: 0, width: w / 2, height: h, overflow: 'hidden',
      transform: side === 'R' ? `translate(${cut * 60}px, ${-cut * 330}px) rotate(${cut * 25}deg)` : undefined, opacity: side === 'R' ? 1 - cut : 1}}>
      <div style={{position: 'absolute', left: side === 'L' ? 0 : -w / 2, top: 0, width: w, height: h, background: BILL, border: `8px solid ${INK}`, borderRadius: 18, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', left: w * 0.36, top: h * 0.14, width: w * 0.28, height: h * 0.72, borderRadius: '50%', background: BILL2, border: `6px solid ${INK}`, boxSizing: 'border-box',
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: 'B8', fontSize: w * 0.12, color: CREAM}}>★</div>
        <div style={{position: 'absolute', left: w * 0.05, top: h * 0.06, fontFamily: 'B8', fontSize: w * 0.1, color: INK}}>100</div>
        <div style={{position: 'absolute', right: w * 0.05, bottom: h * 0.04, fontFamily: 'B8', fontSize: w * 0.1, color: INK}}>100</div>
        <div style={{position: 'absolute', left: w * 0.05, bottom: h * 0.08, fontFamily: 'B8', fontSize: w * 0.075, color: '#2f6b38'}}>{label}</div>
      </div>
    </div>
  );
  return (
    <div style={{position: 'absolute', left: x - w / 2, top: y - h / 2, width: w, height: h, transform: `rotate(${rot}deg)`, filter: `drop-shadow(0 10px 0 ${INK})`}}>
      {half('L')}{half('R')}
      {cut > 0.05 && cut < 0.98 && <div style={{position: 'absolute', left: w / 2 - 4, top: -20, width: 8, height: h + 40, borderLeft: `6px dashed ${RED}`, opacity: 1 - cut}} />}
    </div>
  );
};

/** Cardboard shoebox with a lid that opens (open 0..1). */
const Shoebox: React.FC<{x: number; y: number; open: number}> = ({x, y, open}) => (
  <svg width={560} height={420} viewBox="0 0 560 420" style={{position: 'absolute', left: x - 280, top: y - 140, overflow: 'visible'}}>
    <path d="M 40 140 L 520 140 L 500 400 L 60 400 Z" fill={BROWN} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M 70 170 L 490 170" stroke="#8a5428" strokeWidth={8} />
    <rect x={200} y={250} width={160} height={70} rx={12} fill={CREAM} stroke={INK} strokeWidth={6} />
    <text x={280} y={298} textAnchor="middle" fontFamily="B8" fontSize={34} fill={INK}>SHOES</text>
    <g transform={`translate(${open * 230} ${-open * 60}) rotate(${open * 18} 280 126)`}>
      <rect x={20} y={100} width={520} height={52} rx={10} fill="#D08A4E" stroke={INK} strokeWidth={10} />
    </g>
  </svg>
);

/** Wicker-style shopping basket; fill 0..1 shows how full it is (items drawn behind the front). */
const Basket: React.FC<{x: number; y: number; s?: number; children?: React.ReactNode}> = ({x, y, s = 1, children}) => (
  <svg width={620 * s} height={520 * s} viewBox="0 0 620 520" style={{position: 'absolute', left: x - 310 * s, top: y - 260 * s, overflow: 'visible'}}>
    <path d="M 120 220 Q 310 -10 500 220" fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
    <path d="M 120 220 Q 310 -10 500 220" fill="none" stroke={TEAL} strokeWidth={16} strokeLinecap="round" />
    {children}
    <path d="M 40 220 L 580 220 L 520 500 L 100 500 Z" fill={TEAL} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
    {[0, 1, 2, 3, 4, 5].map((i) => <line key={i} x1={130 + i * 75} y1={240} x2={150 + i * 65} y2={480} stroke={INK} strokeWidth={7} opacity={0.5} />)}
    <line x1={70} y1={330} x2={550} y2={330} stroke={INK} strokeWidth={7} opacity={0.5} />
    <line x1={90} y1={420} x2={530} y2={420} stroke={INK} strokeWidth={7} opacity={0.5} />
  </svg>
);

/* tiny flat icons, drawn at origin, ~120px */
const House = () => (<g><path d="M -60 0 L 0 -55 L 60 0 Z" fill={RED} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={-48} y={0} width={96} height={70} fill={CREAM} stroke={INK} strokeWidth={8} /><rect x={-14} y={26} width={28} height={44} fill={ORG} stroke={INK} strokeWidth={6} /></g>);
const Egg = () => (<g><ellipse cx={0} cy={0} rx={44} ry={58} fill="#fff" stroke={INK} strokeWidth={8} /><ellipse cx={-14} cy={-20} rx={9} ry={14} fill="#ffffffaa" /></g>);
const Scissors = () => (<g stroke={INK} strokeWidth={8} strokeLinecap="round"><line x1={-40} y1={-55} x2={25} y2={30} /><line x1={40} y1={-55} x2={-25} y2={30} /><circle cx={-30} cy={45} r={20} fill={PINK} /><circle cx={30} cy={45} r={20} fill={PINK} /></g>);
const Pump = () => (<g><rect x={-38} y={-60} width={64} height={120} rx={10} fill={RED} stroke={INK} strokeWidth={8} /><rect x={-26} y={-46} width={40} height={30} rx={5} fill={CREAM} stroke={INK} strokeWidth={5} /><path d="M 26 -30 L 52 -30 L 52 30" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" /></g>);
const Bread = () => (<g><path d="M -60 30 L -60 -10 Q -60 -50 0 -50 Q 60 -50 60 -10 L 60 30 Z" fill="#E8A659" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d="M -30 -20 L -20 -32 M 0 -20 L 10 -32 M 30 -20 L 40 -32" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>);
const Milk = () => (<g><path d="M -36 -30 L -20 -60 L 20 -60 L 36 -30 L 36 60 L -36 60 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><rect x={-36} y={0} width={72} height={30} fill={SKY} stroke={INK} strokeWidth={6} /></g>);

/** Price tag with string. */
const Tag: React.FC<{x: number; y: number; text: string; s?: number; color?: string; rot?: number}> = ({x, y, text, s = 1, color = YEL, rot = 0}) => (
  <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) rotate(${rot}deg) scale(${s})`, background: color, color: INK, fontFamily: 'B8', fontSize: 52,
    padding: '10px 30px 10px 54px', borderRadius: '14px 40px 40px 14px', border: `7px solid ${INK}`, boxShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'}}>
    <div style={{position: 'absolute', left: 16, top: '50%', width: 20, height: 20, marginTop: -10, borderRadius: 10, background: INK}} />
    {text}
  </div>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [10, 30], [0, 1], {...clamp, easing: ease});
  const rise = spring({frame: f - 24, fps: FPS, config: {damping: 11}});
  const yr = Math.round(interpolate(f, [70, 120], [2000, 2026], clamp));
  const cut = interpolate(f, [160, 205], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text={`${yr}`} x={540} y={210} at={0} bg={yr >= 2026 ? RED : SKY} color={yr >= 2026 ? '#fff' : INK} size={74} />
      <Grandpa x={850} y={320} s={0.75} mood={f > 170 ? 'wow' : 'happy'} at={4} />
      <Bill x={480} y={820 - rise * 300} w={480} rot={Math.sin(f / 10) * 3} cut={cut} />
      <Shoebox x={480} y={1060} open={open} />
      {f > 70 && f < 150 && <Pill text="still there ✓" x={250} y={340} at={70} bg={GREEN} size={46} />}
      {f > 175 && <Slam words={['half', 'vanished?!']} y={1250} size={96} at={175} gap={6} />}
      <Huh mood="shocked" x={130} y={660} h={190} at={190} />
    </AbsoluteFill>
  );
};

const BasketScene: React.FC = () => {
  const f = useCurrentFrame();
  const items: {el: React.ReactNode; x: number; y: number; at: number; label: string}[] = [
    {el: <House />, x: 130, y: 130, at: 110, label: 'rent'},
    {el: <Egg />, x: 240, y: 140, at: 135, label: 'eggs'},
    {el: <Scissors />, x: 460, y: 130, at: 158, label: 'haircuts'},
    {el: <Pump />, x: 350, y: 120, at: 180, label: 'gas'},
  ];
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 190, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 140, color: YEL, textShadow: `0 8px 0 ${INK}`}}>
        <Count to={100000} at={10} len={60} prefix="~" />
      </div>
      <Pill text="prices checked / month" x={540} y={400} at={30} bg={TEAL} size={50} />
      <Basket x={540} y={920} s={1.15}>
        {items.map((it, i) => {
          const d = interpolate(f, [it.at, it.at + 16], [-700, 0], {...clamp, easing: ease});
          return <g key={i} transform={`translate(${it.x + 30} ${it.y + d})`} opacity={f > it.at ? 1 : 0}>{it.el}</g>;
        })}
      </Basket>
      {items.map((it, i) => <Pill key={i} text={it.label} x={[170, 400, 680, 910][i]} y={[560, 610, 610, 560][i]} at={it.at + 8} bg={[RED, CREAM, PINK, ORG][i]} color={i === 1 ? INK : '#fff'} size={40} />)}
      {f > 200 && <Slam words={['one', 'giant', 'basket']} y={1260} size={86} at={200} gap={5} />}
    </AbsoluteFill>
  );
};

const Price: React.FC = () => {
  const f = useCurrentFrame();
  const grow = interpolate(f, [100, 170], [0, 1], {...clamp, easing: ease});
  const H0 = 300, H1 = H0 * (1 + 0.96 * grow);
  return (
    <AbsoluteFill>
      <Slam words={['same', 'basket']} y={170} size={110} />
      {/* two columns */}
      <div style={{position: 'absolute', left: 150, top: 1180 - H0, width: 300, height: H0, background: SKY, border: `8px solid ${INK}`, borderRadius: 26, boxSizing: 'border-box',
        transform: `scaleY(${spring({frame: f - 10, fps: FPS, config: {damping: 12}})})`, transformOrigin: 'bottom'}} />
      <div style={{position: 'absolute', left: 630, top: 1180 - H1, width: 300, height: H1, background: RED, border: `8px solid ${INK}`, borderRadius: 26, boxSizing: 'border-box', opacity: f > 95 ? 1 : 0}} />
      <div style={{position: 'absolute', left: 150, width: 300, top: 1200, textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>2000</div>
      <div style={{position: 'absolute', left: 630, width: 300, top: 1200, textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 5px 0 ${INK}`, opacity: f > 95 ? 1 : 0}}>today</div>
      <Tag x={300} y={1180 - H0 - 70} text="$100" s={spring({frame: f - 30, fps: FPS, config: {damping: 11}})} color={CREAM} />
      {f > 100 && <Tag x={780} y={1180 - H1 - 70} text={`~$${Math.round(100 + 96 * grow)}`} rot={Math.sin(f / 5) * 3} />}
      {f > 185 && <div style={{position: 'absolute', top: 320, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 84, color: '#fff', textShadow: `0 6px 0 ${INK}`}}>
        <Marker at={190} color={RED}>nearly ×2</Marker></div>}
      <Huh mood="shocked" x={540} y={1150} h={200} at={200} />
    </AbsoluteFill>
  );
};

const Power: React.FC = () => {
  const f = useCurrentFrame();
  const fill = interpolate(f, [30, 90], [0, 1], {...clamp, easing: ease});
  const puff = interpolate(f, [150, 220], [1, 1.45], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Bill x={300} y={330} w={380} rot={-6} />
      <div style={{position: 'absolute', left: 560, top: 260, fontFamily: 'B8', fontSize: 120, color: YEL, textShadow: `0 8px 0 ${INK}`}}>buys…</div>
      <Basket x={540} y={900} s={1}>
        <g transform={`translate(0 ${(1 - fill) * 400})`}>
          <g transform="translate(200 160)"><Bread /></g>
          <g transform="translate(320 150)"><Milk /></g>
        </g>
        <path d="M 310 230 L 310 500" stroke="#fff" strokeWidth={8} strokeDasharray="20 16" />
      </Basket>
      <Pill text="½ a basket" x={540} y={1210} at={70} bg={YEL} color={INK} size={60} />
      {/* prices inflating around */}
      {f > 140 && [
        {x: 130, y: 640, t: '$$', r: -12}, {x: 950, y: 620, t: '$$$', r: 10}, {x: 140, y: 1100, t: '$$', r: 8}, {x: 950, y: 1080, t: '$$$', r: -8},
      ].map((p, i) => <Tag key={i} x={p.x} y={p.y} text={p.t} s={puff * spring({frame: f - 140 - i * 6, fps: FPS, config: {damping: 10}}) * 0.8} rot={p.r} color={i % 2 ? ORG : YEL} />)}
      {f > 150 && <div style={{position: 'absolute', top: 1310, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>
        <Marker at={155} color={PINK}>everything got pricier</Marker></div>}
    </AbsoluteFill>
  );
};

const Why: React.FC = () => {
  const f = useCurrentFrame();
  const up1 = interpolate(f, [70, 110], [0, 1], {...clamp, easing: ease});
  const up2 = interpolate(f, [200, 240], [0, 1], {...clamp, easing: ease});
  const panel = (top: number, at: number): React.CSSProperties => ({position: 'absolute', left: 70, right: 70, top, height: 520, background: '#ffffff14', border: '5px solid #ffffff33', borderRadius: 36,
    transform: `scale(${spring({frame: f - at, fps: FPS, config: {damping: 12}})})`});
  return (
    <AbsoluteFill>
      <Slam words={['why?']} y={130} size={120} />
      <div style={panel(300, 6)}>
        <div style={{position: 'absolute', left: 30, top: 20, fontFamily: 'B8', fontSize: 48, color: CREAM}}>more wants than stuff</div>
        <svg width={940} height={520} style={{position: 'absolute', left: 0, top: 0}}>
          {Array.from({length: 7}).map((_, i) => {
            const a = spring({frame: f - 20 - i * 5, fps: FPS, config: {damping: 10}});
            const cx = 80 + i * 70, cy = 330 + (i % 2) * 40;
            return <g key={i} transform={`translate(${cx} ${cy}) scale(${a})`}><circle r={30} fill={[PINK, SKY, ORG, PURPLE, YEL, TEAL, RED][i]} stroke={INK} strokeWidth={6} /><rect x={-28} y={30} width={56} height={60} rx={24} fill={[PINK, SKY, ORG, PURPLE, YEL, TEAL, RED][i]} stroke={INK} strokeWidth={6} /></g>;
          })}
          <g transform="translate(680 360)"><rect x={-60} y={-60} width={120} height={120} rx={10} fill={BROWN} stroke={INK} strokeWidth={8} /><path d="M -60 -20 L 60 -20" stroke={INK} strokeWidth={6} /></g>
          <Arrow d="M 560 360 L 600 360" color={YEL} progress={interpolate(f, [40, 55], [0, 1], clamp)} w={12} />
        </svg>
        <div style={{position: 'absolute', left: 760, top: 300 - up1 * 170}}><div style={{fontFamily: 'B8', fontSize: 110, color: RED, textShadow: `0 6px 0 ${INK}`, opacity: up1}}>⬆</div></div>
        <Tag x={690} y={180} text="price" s={0.8 + 0.3 * up1} />
      </div>
      <div style={panel(860, 120)}>
        <div style={{position: 'absolute', left: 30, top: 20, fontFamily: 'B8', fontSize: 48, color: CREAM}}>making stuff costs more</div>
        <svg width={940} height={520} style={{position: 'absolute', left: 0, top: 0}}>
          <g transform="translate(220 330)">
            <path d="M -150 120 L -150 -20 L -80 -60 L -80 -20 L -10 -60 L -10 -20 L 60 -60 L 60 120 Z" fill={CREAM} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <rect x={80} y={-140} width={40} height={260} fill={SKY} stroke={INK} strokeWidth={8} />
            {[0, 1, 2].map((k) => { const t = ((f * 0.8 + k * 30) % 90) / 90; return <circle key={k} cx={100 + t * 30} cy={-160 - t * 50} r={18 + t * 14} fill="#ffffff55" />; })}
          </g>
          <g transform={`translate(520 ${300 - Math.abs(Math.sin(f / 8)) * 20})`}><path d="M 0 -60 Q 40 0 0 40 Q -40 0 0 -60 Z" fill={ORG} stroke={INK} strokeWidth={7} /></g>
          <g transform={`translate(620 ${300 - Math.abs(Math.cos(f / 8)) * 20})`}><circle r={40} fill={YEL} stroke={INK} strokeWidth={7} /><text y={18} textAnchor="middle" fontFamily="B8" fontSize={50} fill={INK}>$</text></g>
        </svg>
        <Pill text="fuel" x={470} y={430} at={150} bg={ORG} size={38} />
        <Pill text="wages" x={670} y={430} at={165} bg={YEL} color={INK} size={38} />
        <div style={{position: 'absolute', left: 760, top: 300 - up2 * 170}}><div style={{fontFamily: 'B8', fontSize: 110, color: RED, textShadow: `0 6px 0 ${INK}`, opacity: up2}}>⬆</div></div>
      </div>
    </AbsoluteFill>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame();
  const fly = interpolate(f, [80, 110], [0, 1], {...clamp, easing: ease});
  const hit = f > 110;
  const wob = hit ? Math.sin((f - 110) * 1.4) * Math.max(0, 1 - (f - 110) / 20) * 8 : 0;
  return (
    <AbsoluteFill>
      <Pill text="the weird part" x={540} y={210} at={0} bg={PINK} size={56} />
      {/* generic bank building, no logos */}
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <g transform={`translate(300 720) scale(${spring({frame: f - 8, fps: FPS, config: {damping: 12}})})`}>
          <path d="M -200 -40 L 0 -150 L 200 -40 Z" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          {[-150, -75, 0, 75, 150].map((cx) => <rect key={cx} x={cx - 20} y={-30} width={40} height={200} fill={CREAM} stroke={INK} strokeWidth={8} />)}
          <rect x={-220} y={170} width={440} height={40} fill={CREAM} stroke={INK} strokeWidth={10} />
        </g>
        <g transform={`translate(780 720) rotate(${wob})`}>
          {[150, 110, 70, 30].map((r, i) => <circle key={r} r={r} fill={i % 2 ? '#fff' : RED} stroke={INK} strokeWidth={8} />)}
        </g>
        <g transform={`translate(${380 + fly * 360} ${700 + fly * 20 - Math.sin(fly * Math.PI) * 120})`} opacity={f > 78 ? 1 : 0}>
          <line x1={-120} y1={0} x2={0} y2={0} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <path d="M 0 0 L -36 -22 L -36 22 Z" fill={YEL} stroke={INK} strokeWidth={6} />
          <path d="M -120 0 L -150 -26 M -120 0 L -150 26" stroke={PINK} strokeWidth={10} strokeLinecap="round" />
        </g>
      </svg>
      <Pill text="the Fed" x={300} y={980} at={20} bg={SKY} color={INK} size={50} />
      {hit && <div style={{position: 'absolute', left: 620, width: 320, top: 930, textAlign: 'center', fontFamily: 'B8', fontSize: 120, color: YEL, textShadow: `0 8px 0 ${INK}`,
        transform: `scale(${spring({frame: f - 112, fps: FPS, config: {damping: 8}})})`}}>2%</div>}
      {hit && <div style={{position: 'absolute', left: 620, width: 320, top: 1080, textAlign: 'center', fontFamily: 'B6', fontSize: 40, color: CREAM}}>a year</div>}
      {f > 150 && <Slam words={['on', 'purpose!']} y={1210} size={110} at={150} gap={6} />}
      <Huh mood="shocked" x={930} y={300} h={190} at={160} />
    </AbsoluteFill>
  );
};

const WhyNot: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Slam words={['why', 'not', '0%?']} y={150} size={110} />
      <SwapCards before="0% = perfect?" after="a little inflation = wiggle room" label="not quite…" at={20} y={420} />
      <Pill text="falling prices hurt more" x={540} y={930} at={120} bg={RED} size={44} />
      <Pill text="room to cut rates" x={540} y={1060} at={170} bg={GREEN} size={44} />
      <Huh mood="thinking" x={540} y={1160} h={200} at={60} />
      <div style={{position: 'absolute', left: 70, top: 880, fontSize: 80, transform: `rotate(${Math.sin(f / 6) * 10}deg)`, opacity: f > 120 ? 1 : 0}}>📉</div>
    </AbsoluteFill>
  );
};

const Double: React.FC = () => {
  const f = useCurrentFrame();
  const t2 = interpolate(f, [70, 170], [0, 1], {...clamp, easing: ease});
  const t4 = interpolate(f, [170, 215], [0, 1], {...clamp, easing: ease});
  const W = 820;
  const lane = (y: number, rate: string, years: number, t: number, color: string, at: number) => (
    <>
      <div style={{position: 'absolute', left: 130, top: y - 70, fontFamily: 'B8', fontSize: 50, color: CREAM, opacity: f > at ? 1 : 0}}>{rate} a year</div>
      <div style={{position: 'absolute', left: 130, top: y, width: W, height: 90, borderRadius: 45, background: '#ffffff1c', border: '5px solid #ffffff44', boxSizing: 'border-box', opacity: f > at ? 1 : 0}} />
      <div style={{position: 'absolute', left: 130, top: y, width: Math.max(90, W * t), height: 90, borderRadius: 45, background: color, border: `7px solid ${INK}`, boxSizing: 'border-box',
        display: 'flex', alignItems: 'center', justifyContent: 'flex-end', paddingRight: 24, fontFamily: 'B8', fontSize: 50, color: '#fff', textShadow: `0 4px 0 ${INK}`, opacity: f > at ? 1 : 0}}>
        {Math.round(years * t)} yrs
      </div>
      <div style={{position: 'absolute', left: 130 + W - 40, top: y - 80, fontFamily: 'B8', fontSize: 50, color: YEL, opacity: t > 0.98 ? 1 : 0, transform: `scale(${spring({frame: f - at - (years === 35 ? 100 : 45), fps: FPS, config: {damping: 9}})})`}}>×2</div>
    </>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 170, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 84, color: '#fff', textShadow: `0 6px 0 ${INK}`}}>
        prices <Marker at={20} color={PINK}>double</Marker> in…
      </div>
      <Tag x={380} y={420} text="$100" s={spring({frame: f - 25, fps: FPS, config: {damping: 11}})} color={CREAM} />
      <div style={{position: 'absolute', left: 520, top: 380, fontFamily: 'B8', fontSize: 70, color: YEL, opacity: f > 40 ? 1 : 0}}>→</div>
      <Tag x={720} y={420} text="$200" s={spring({frame: f - 45, fps: FPS, config: {damping: 11}})} color={RED} />
      {lane(700, '2%', 35, t2, ORG, 60)}
      {lane(1000, '4%', 18, t4, RED, 160)}
      <Huh mood="shocked" x={900} y={1150} h={190} at={215} />
      {f > 205 && <Slam words={['just', '18!']} y={1200} size={100} at={205} gap={6} />}
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const fade = interpolate(f, [80, 240], [1, 0.45], clamp);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 110, right: 110, top: 200, background: CREAM, color: INK, borderRadius: 30, padding: '22px 30px', fontFamily: 'B8', fontSize: 50, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`,
        transform: `scale(${spring({frame: f - 4, fps: FPS, config: {damping: 12}})})`}}>simplified story · not financial advice</div>
      <div style={{position: 'absolute', inset: 0, opacity: fade}}>
        <Bill x={540} y={640} w={460 * (0.75 + 0.25 * fade)} rot={Math.sin(f / 12) * 2} />
      </div>
      <Shoebox x={540} y={880} open={1} />
      <Grandpa x={170} y={780} s={0.6} mood="sad" at={20} />
      <Pill text="buying power ⬇" x={300} y={560} at={110} bg={RED} size={44} />
      {f > 150 && <Slam words={['money', 'sitting', 'still']} y={1200} size={80} at={150} gap={5} />}
      {f > 185 && <div style={{position: 'absolute', top: 1300, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 58, color: YEL, textShadow: `0 5px 0 ${INK}`}}>slowly loses power</div>}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG},
  basket: {C: BasketScene, hue: TEAL},
  price: {C: Price, hue: RED},
  power: {C: Power, hue: SKY},
  why: {C: Why, hue: ORG},
  weird: {C: Weird, hue: PINK},
  whynot: {C: WhyNot, hue: PURPLE},
  double: {C: Double, hue: GREEN},
  catch: {C: Catch, hue: TEAL},
  cta: {C: CTA, hue: PINK},
};
