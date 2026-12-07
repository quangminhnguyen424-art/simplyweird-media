import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, clamp, ease, Slam, Pill, Huh, Arrow, Count, Marker, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = "don't eat your seed corn";
export const segs = timing;

const GREEN = '#3DBE7A', DKGREEN = '#2A8F57', SKIN = '#F2C39B', PURPLE = '#9B7BFF', BURLAP = '#C99A5B', SOIL = '#7A4E2D', GOLD = '#FFC93C', HAIR = '#5A3A2A', CORN = '#FFD54A', ICE = '#DDF1FF';

const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const bigNum = (size: number, color = YEL): React.CSSProperties => ({fontFamily: 'B8', fontSize: size, color, textShadow: `0 8px 0 ${INK}`, whiteSpace: 'nowrap'});

/* ---------- characters & props ---------- */

/** Farmer. who = 'sam' (straw hat, red shirt) or 'pat' (green cap, ponytail, teal overalls). */
const Farmer: React.FC<{who: 'sam' | 'pat'; x: number; y: number; s?: number; mood?: 'happy' | 'wow' | 'sad'; at?: number; flip?: boolean}> = ({who, x, y, s = 1, mood = 'happy', at = 0, flip}) => {
  const f = useCurrentFrame();
  const p = sp(f, at);
  const bob = Math.sin(f / 7 + (who === 'sam' ? 1 : 0)) * 5;
  const shirt = who === 'sam' ? RED : TEAL;
  return (
    <svg width={320 * s} height={480 * s} viewBox="0 0 320 480" style={{position: 'absolute', left: x - 160 * s, top: y + bob + (1 - p) * 400, overflow: 'visible', opacity: p > 0.02 ? 1 : 0, transform: flip ? 'scaleX(-1)' : undefined}}>
      {who === 'pat' && <path d="M 228 100 Q 300 120 282 230 Q 262 178 222 156 Z" fill={HAIR} stroke={INK} strokeWidth={9} strokeLinejoin="round" />}
      <rect x={70} y={240} width={180} height={220} rx={80} fill={shirt} stroke={INK} strokeWidth={10} />
      {who === 'pat' && <path d="M 110 300 L 210 300 L 210 450 L 110 450 Z" fill="#3B6FB6" stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
      {who === 'sam' && <path d="M 110 250 L 160 300 L 210 250" fill="none" stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
      <circle cx={160} cy={145} r={96} fill={SKIN} stroke={INK} strokeWidth={10} />
      <circle cx={125} cy={152} r={11} fill={INK} /><circle cx={195} cy={152} r={11} fill={INK} />
      <circle cx={105} cy={186} r={14} fill={PINK} opacity={0.5} /><circle cx={215} cy={186} r={14} fill={PINK} opacity={0.5} />
      {mood === 'happy' && <path d="M 130 198 Q 160 224 190 198" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {mood === 'wow' && <ellipse cx={160} cy={206} rx={15} ry={19} fill={INK} />}
      {mood === 'sad' && <path d="M 132 214 Q 160 192 188 214" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />}
      {who === 'sam' ? (
        <g>
          <ellipse cx={160} cy={78} rx={150} ry={34} fill={CORN} stroke={INK} strokeWidth={9} />
          <path d="M 92 76 Q 96 10 160 8 Q 224 10 228 76 Z" fill={CORN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <rect x={94} y={56} width={132} height={18} fill={RED} />
        </g>
      ) : (
        <g>
          <path d="M 68 112 Q 70 34 160 34 Q 250 34 252 112 Z" fill={GREEN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          <path d="M 60 108 L 0 116 Q 10 96 66 92" fill={GREEN} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        </g>
      )}
    </svg>
  );
};

/** Burlap sack of corn, drawn around origin, ~200 x 240. */
const Bag: React.FC<{tied?: boolean}> = ({tied = true}) => (
  <g>
    <path d="M -80 -90 Q -110 20 -96 100 Q -90 120 -60 120 L 60 120 Q 90 120 96 100 Q 110 20 80 -90 Z" fill={BURLAP} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -80 -90 Q -60 -130 -40 -96 Q -10 -140 0 -96 Q 20 -140 40 -96 Q 60 -130 80 -90" fill={BURLAP} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    {tied && <rect x={-70} y={-96} width={140} height={18} rx={8} fill={RED} stroke={INK} strokeWidth={6} />}
    <g transform="translate(0 30) rotate(-20)"><Ear s={0.45} husk={false} /></g>
  </g>
);

/** Single kernel (tooth shape), origin at center. */
const Kernel: React.FC<{s?: number}> = ({s = 1}) => (
  <g transform={`scale(${s})`}>
    <path d="M -28 -30 Q 0 -44 28 -30 Q 34 10 0 40 Q -34 10 -28 -30 Z" fill={CORN} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M -10 -22 Q 0 -28 10 -22" fill="none" stroke="#fff" strokeWidth={5} strokeLinecap="round" opacity={0.7} />
  </g>
);

/** Ear of corn, vertical, origin at center, ~120 x 360 at s=1. fill = 0..1 kernels shown. */
const Ear: React.FC<{s?: number; husk?: boolean; fill?: number}> = ({s = 1, husk = true, fill = 1}) => {
  const rows = 12, cols = 4;
  const ks: [number, number][] = [];
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) ks.push([-39 + c * 26, -138 + r * 25]);
  const shown = Math.round(fill * ks.length);
  return (
    <g transform={`scale(${s})`}>
      <path d="M -60 -150 Q 0 -200 60 -150 L 60 140 Q 0 190 -60 140 Z" fill="#E8B830" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      {ks.slice(0, shown).map(([x, y], i) => <rect key={i} x={x - 11} y={y - 10} width={22} height={20} rx={7} fill={CORN} stroke={INK} strokeWidth={3} />)}
      {husk && <path d="M -60 40 Q -110 120 -40 200 Q -30 150 0 160 Q 30 150 40 200 Q 110 120 60 40 Q 40 130 0 140 Q -40 130 -60 40 Z" fill={GREEN} stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
    </g>
  );
};

/** Corn plant growing from soil line at origin; g = 0..1 growth. */
const Plant: React.FC<{g: number; ear?: number}> = ({g, ear = 0}) => {
  const h = 520 * g;
  return (
    <g>
      <rect x={-12} y={-h} width={24} height={h} rx={10} fill={GREEN} stroke={INK} strokeWidth={7} />
      {g > 0.25 && <path d={`M 0 ${-h * 0.35} Q -130 ${-h * 0.45} -170 ${-h * 0.25}`} fill="none" stroke={DKGREEN} strokeWidth={26} strokeLinecap="round" />}
      {g > 0.45 && <path d={`M 0 ${-h * 0.55} Q 130 ${-h * 0.68} 170 ${-h * 0.5}`} fill="none" stroke={DKGREEN} strokeWidth={26} strokeLinecap="round" />}
      {g > 0.65 && <path d={`M 0 ${-h * 0.8} Q -110 ${-h * 0.9} -140 ${-h * 0.75}`} fill="none" stroke={DKGREEN} strokeWidth={22} strokeLinecap="round" />}
      {g > 0.9 && <path d={`M 0 ${-h} l -20 -50 M 0 ${-h} l 0 -60 M 0 ${-h} l 20 -50`} stroke={GOLD} strokeWidth={10} strokeLinecap="round" />}
      {ear > 0 && <g transform={`translate(40 ${-h * 0.58}) rotate(18) scale(${0.5 * ear})`}><Ear /></g>}
    </g>
  );
};

const Coin: React.FC<{x: number; y: number; r?: number}> = ({x, y, r = 34}) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={GOLD} stroke={INK} strokeWidth={7} />
    <text y={r * 0.38} textAnchor="middle" fontFamily="B8" fontSize={r * 1.1} fill={INK}>$</text>
  </g>
);

const Soil: React.FC<{y: number}> = ({y}) => (
  <g>
    <path d={`M 0 ${y} Q 270 ${y - 30} 540 ${y} Q 810 ${y + 30} 1080 ${y} L 1080 ${y + 260} L 0 ${y + 260} Z`} fill={SOIL} stroke={INK} strokeWidth={10} />
    {[120, 330, 560, 760, 950].map((x, i) => <circle key={i} cx={x} cy={y + 80 + (i % 2) * 60} r={10} fill="#5c381e" />)}
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const later = f > 95;
  const pile = interpolate(f, [110, 170], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Farmer who="sam" x={290} y={300} s={0.95} mood={later ? 'sad' : 'happy'} at={0} />
      <Farmer who="pat" x={790} y={300} s={0.95} mood={later ? 'wow' : 'happy'} at={8} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <line x1={540} y1={260} x2={540} y2={1100} stroke="#ffffff44" strokeWidth={6} strokeDasharray="20 18" />
        {!later && <g transform={`translate(290 960) scale(${0.8 * sp(f, 25)})`}><Bag /></g>}
        {!later && <g transform={`translate(790 960) scale(${0.8 * sp(f, 35)})`}><Bag /></g>}
        {later && Array.from({length: 9}).map((_, i) => {
          const a = interpolate(pile, [i / 9, (i + 1) / 9], [0, 1], clamp);
          return <Coin key={i} x={700 + (i % 3) * 90} y={1060 - Math.floor(i / 3) * 70} r={40 * a} />;
        })}
      </svg>
      {!later && <Pill text="same harvest" x={540} y={1170} at={40} bg={YEL} color={INK} size={60} />}
      {later && <Pill text="years later..." x={540} y={250} at={96} bg={PURPLE} size={56} />}
      {later && <div style={{position: 'absolute', left: 190, width: 200, top: 920, textAlign: 'center', ...bigNum(150, '#fff'), transform: `scale(${sp(f, 110, 8)})`}}>0</div>}
      {f > 175 && <Slam words={['1', 'tiny', 'habit']} y={1190} size={110} at={175} gap={6} />}
      <Huh mood="curious" x={540} y={560} h={170} at={180} />
    </AbsoluteFill>
  );
};

const Harvest: React.FC = () => {
  const f = useCurrentFrame();
  const fly = interpolate(f, [140, 185], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Farmer who="sam" x={190} y={180} s={0.7} mood={f > 150 ? 'wow' : 'happy'} at={0} />
      <Farmer who="pat" x={890} y={180} s={0.7} at={10} flip />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {Array.from({length: 20}).map((_, i) => {
          const a = sp(f, 30 + i * 2.5, 12);
          const cx = 170 + (i % 5) * 185, cy = 690 + Math.floor(i / 5) * 140;
          const dx = (i % 2 ? 1 : -1) * fly * (300 + i * 20), dy = -fly * (500 + (i % 5) * 60);
          return <g key={i} opacity={1 - fly} transform={`translate(${cx + dx} ${cy + dy}) rotate(${fly * (i % 2 ? 160 : -160)}) scale(${0.42 * a})`}><Bag /></g>;
        })}
        {f > 150 && Array.from({length: 30}).map((_, i) => {
          const t = (f - 150) / 40;
          const ang = (i / 30) * Math.PI * 2;
          return <rect key={'c' + i} x={540 + Math.cos(ang) * t * 420} y={820 + Math.sin(ang) * t * 380 + t * t * 120} width={20} height={12} fill={[PINK, YEL, TEAL, ORG][i % 4]} transform={`rotate(${i * 37 + f * 8} ${540 + Math.cos(ang) * t * 420} ${820 + Math.sin(ang) * t * 380})`} opacity={Math.max(0, 1 - t * 0.6)} />;
        })}
      </svg>
      <div style={{position: 'absolute', top: 470, width: '100%', textAlign: 'center', ...bigNum(120), opacity: f > 30 ? 1 : 0}}>
        <Count to={100} at={30} len={60} /><span style={{fontSize: 56, color: '#fff'}}> bags each</span>
      </div>
      {f > 150 && <Slam words={['party', 'time!']} y={1170} size={120} at={150} gap={6} />}
    </AbsoluteFill>
  );
};

const Keep: React.FC = () => {
  const f = useCurrentFrame();
  const slide = interpolate(f, [70, 110], [0, 1], {...clamp, easing: ease});
  const lock = sp(f, 140, 8);
  return (
    <AbsoluteFill>
      <Farmer who="pat" x={250} y={230} s={0.85} mood={f > 140 ? 'happy' : 'wow'} at={0} />
      <Pill text="before spending" x={760} y={330} at={20} bg={ORG} size={52} />
      <Pill text="anything..." x={760} y={430} at={34} bg={ORG} size={52} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* fenced corner */}
        <g opacity={sp(f, 60)}>
          <rect x={540} y={760} width={480} height={440} rx={30} fill="#ffffff12" stroke={YEL} strokeWidth={8} strokeDasharray="26 16" />
        </g>
        {Array.from({length: 10}).map((_, i) => {
          const a = sp(f, 40 + i * 3, 12);
          const x0 = 120 + (i % 3) * 110, y0 = 820 + Math.floor(i / 3) * 110;
          const x1 = 620 + (i % 4) * 110, y1 = 860 + Math.floor(i / 4) * 130;
          const k = interpolate(slide, [i * 0.05, 0.5 + i * 0.05], [0, 1], clamp);
          return <g key={i} transform={`translate(${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k - Math.sin(k * Math.PI) * 120}) scale(${0.36 * a})`}><Bag /></g>;
        })}
        <g transform={`translate(985 1205) scale(${lock})`}>
          <path d="M -34 -10 L -34 -50 Q -34 -86 0 -86 Q 34 -86 34 -50 L 34 -10" fill="none" stroke={INK} strokeWidth={22} />
          <path d="M -34 -10 L -34 -50 Q -34 -86 0 -86 Q 34 -86 34 -50 L 34 -10" fill="none" stroke="#ccc" strokeWidth={12} />
          <rect x={-56} y={-14} width={112} height={90} rx={16} fill={GOLD} stroke={INK} strokeWidth={9} />
          <circle cx={0} cy={26} r={12} fill={INK} />
        </g>
      </svg>
      {f > 80 && <Pill text="10 bags set aside" x={780} y={680} at={80} bg={TEAL} size={50} />}
      {f > 150 && <div style={{position: 'absolute', top: 1240, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: `0 6px 0 ${INK}`}}>
        <Marker at={155} color={RED}>never touched</Marker></div>}
    </AbsoluteFill>
  );
};

const KernelScene: React.FC = () => {
  const f = useCurrentFrame();
  const drop = interpolate(f, [5, 35], [0, 1], {...clamp, easing: ease});
  const grow = interpolate(f, [40, 130], [0, 1], {...clamp, easing: ease});
  const ear = sp(f, 120, 10);
  const zoom = sp(f, 160, 12);
  return (
    <AbsoluteFill>
      <Pill text="spring" x={540} y={220} at={0} bg={GREEN} color={INK} size={60} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <Soil y={1100} />
        <g transform={`translate(${330} ${300 + drop * 830}) rotate(${drop * 200})`} opacity={grow > 0.05 ? 0 : 1}><Kernel s={1.4} /></g>
        <g transform="translate(330 1110)"><Plant g={grow} ear={ear} /></g>
        {/* zoom-in bubble on the ear */}
        <g opacity={zoom} transform={`translate(780 720) scale(${zoom})`}>
          <circle r={230} fill={CREAM} stroke={INK} strokeWidth={12} />
          <g transform="rotate(12)"><Ear s={1.05} husk={false} fill={interpolate(f, [165, 215], [0, 1], clamp)} /></g>
        </g>
        {zoom > 0.5 && <Arrow d="M 410 610 Q 480 560 560 620" progress={interpolate(f, [160, 180], [0, 1], clamp)} w={12} />}
      </svg>
      <div style={{position: 'absolute', left: 560, width: 440, top: 380, textAlign: 'center', ...bigNum(96), opacity: f > 165 ? 1 : 0}}>
        ~<Count to={500} at={165} len={50} />
      </div>
      {f > 180 && <div style={{position: 'absolute', left: 560, width: 440, top: 970, textAlign: 'center', fontFamily: 'B8', fontSize: 52, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>new kernels!</div>}
      <Pill text="1 kernel" x={330} y={420} at={4} bg={YEL} color={INK} size={50} />
      <Huh mood="shocked" x={150} y={1150} h={160} at={190} />
    </AbsoluteFill>
  );
};

const Multiply: React.FC = () => {
  const f = useCurrentFrame();
  const rows = [
    {label: 'plant', to: 10, at: 10, w: 0.06, color: SKY},
    {label: 'year 1', to: 5000, at: 60, w: 0.3, color: GREEN},
    {label: 'year 2', to: 2500000, at: 120, w: 1, color: YEL},
  ];
  return (
    <AbsoluteFill>
      <Pill text="× 500, every season" x={540} y={230} at={0} bg={GREEN} color={INK} size={56} />
      {rows.map((r, i) => {
        const a = sp(f, r.at, 12);
        const bar = interpolate(f, [r.at, r.at + 40], [0, r.w], {...clamp, easing: ease});
        const y = 400 + i * 250;
        return (
          <div key={i} style={{position: 'absolute', left: 70, top: y, width: 940, opacity: a > 0.02 ? 1 : 0, transform: `translateX(${(1 - a) * -200}px)`}}>
            <div style={{fontFamily: 'B8', fontSize: 44, color: '#fff'}}>{r.label}</div>
            <div style={{position: 'relative', height: 120, marginTop: 6}}>
              <div style={{position: 'absolute', left: 0, top: 0, height: 120, width: Math.max(40, 940 * bar), background: r.color, borderRadius: 26, border: `8px solid ${INK}`, boxSizing: 'border-box',
                backgroundImage: `radial-gradient(circle, ${INK}55 8px, transparent 9px)`, backgroundSize: '44px 44px'}} />
              <div style={{position: 'absolute', left: i === 2 ? 40 : Math.max(40, 940 * bar) + 24, top: 4, ...bigNum(i === 2 ? 96 : 84, i === 2 ? INK : '#fff'), textShadow: i === 2 ? 'none' : `0 6px 0 ${INK}`}}>
                <Count to={r.to} at={r.at} len={45} />
              </div>
            </div>
          </div>
        );
      })}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {Array.from({length: 14}).map((_, i) => {
          const t = ((f * 2 + i * 23) % 120) / 120;
          return <g key={i} transform={`translate(${80 + ((i * 137) % 920)} ${1150 + t * 200}) rotate(${f * 4 + i * 40})`} opacity={(1 - t) * (f > 140 ? 1 : 0)}><Kernel s={0.6} /></g>;
        })}
      </svg>
      {f > 185 && <Slam words={['same', 'seed,']} y={1150} size={96} at={185} gap={5} />}
      {f > 200 && <div style={{position: 'absolute', top: 1270, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 64, color: YEL, textShadow: `0 6px 0 ${INK}`}}>
        <Marker at={205} color={PINK}>just not eaten</Marker></div>}
    </AbsoluteFill>
  );
};

const Sam: React.FC = () => {
  const f = useCurrentFrame();
  const coinsOut = interpolate(f, [70, 120], [0, 1], {...clamp, easing: ease});
  const sign = sp(f, 140, 9);
  const swing = Math.sin(f / 10) * 3 * sign;
  return (
    <AbsoluteFill>
      <Farmer who="sam" x={260} y={210} s={0.85} mood={f < 140 ? 'sad' : 'wow'} at={0} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* empty sack, flat */}
        <g transform={`translate(760 470) scale(${0.75 * sp(f, 10)})`}>
          <path d="M -110 60 Q -120 20 -80 0 L 80 0 Q 120 20 110 60 Q 0 90 -110 60 Z" fill={BURLAP} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          {[0, 1, 2].map((k) => {
            const t = ((f + k * 18) % 54) / 54;
            return <circle key={k} cx={-40 + k * 40} cy={-20 - t * 80} r={14 + t * 10} fill="#ffffff55" opacity={1 - t} />;
          })}
        </g>
        {/* coins leave to buy seed */}
        {[0, 1, 2, 3].map((k) => <Coin key={k} x={300 + coinsOut * (420 + k * 40)} y={700 - Math.sin(coinsOut * Math.PI) * (120 + k * 30)} r={32 * (1 - coinsOut * 0.3)} />)}
        {f > 60 && <g transform={`translate(860 720) scale(${0.45 * sp(f, 60)})`}><Bag /></g>}
        {/* wooden sign */}
        <g transform={`translate(540 1040) rotate(${swing}) scale(${sign})`}>
          <rect x={-14} y={0} width={28} height={200} fill={SOIL} stroke={INK} strokeWidth={7} />
          <rect x={-420} y={-130} width={840} height={180} rx={24} fill={BURLAP} stroke={INK} strokeWidth={10} />
          <text x={0} y={-58} textAnchor="middle" fontFamily="B8" fontSize={66} fill={INK}>don't eat your</text>
          <text x={0} y={16} textAnchor="middle" fontFamily="B8" fontSize={66} fill={RED}>seed corn</text>
        </g>
      </svg>
      <Pill text="buys seed again" x={760} y={620} at={60} bg={RED} size={46} />
      <Pill text="back to zero" x={760} y={300} at={20} bg={PURPLE} size={50} />
      <Huh mood="laughing" x={950} y={1080} h={160} at={170} />
    </AbsoluteFill>
  );
};

const Vault: React.FC = () => {
  const f = useCurrentFrame();
  const mtn = sp(f, 4, 12);
  const door = interpolate(f, [70, 110], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text="it gets weirder" x={540} y={220} at={0} bg={PINK} size={58} />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* snow */}
        {Array.from({length: 30}).map((_, i) => <circle key={i} cx={(i * 97 + f * (1 + (i % 3))) % 1080} cy={(i * 151 + f * (3 + (i % 4))) % 1300 + 100} r={5 + (i % 3) * 2} fill="#fff" opacity={0.7} />)}
        <g transform={`translate(540 960) scale(${mtn})`}>
          <path d="M -520 200 L -160 -360 L 0 -200 L 140 -420 L 520 200 Z" fill="#8FA3C0" stroke={INK} strokeWidth={12} strokeLinejoin="round" />
          <path d="M -230 -250 L -160 -360 L -90 -260 L -130 -230 L -170 -270 Z M 60 -300 L 140 -420 L 220 -290 L 170 -310 L 130 -270 Z" fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {/* entrance */}
          <path d="M -90 200 L -90 -40 L 90 -40 L 90 200 Z" fill="#B9C4D4" stroke={INK} strokeWidth={10} />
          <path d="M -90 -40 L -40 -110 L 120 -110 L 90 -40 Z" fill="#9AA8BC" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          {/* glowing doorway with seed boxes */}
          <rect x={-60} y={10} width={120} height={190} fill={INK} stroke={INK} strokeWidth={6} />
          <g opacity={door}>
            <rect x={-60} y={10} width={120} height={190} fill={YEL} opacity={0.35} />
            {[0, 1, 2].map((r) => [0, 1].map((c) => <rect key={`${r}${c}`} x={-48 + c * 50} y={30 + r * 55} width={44} height={42} rx={6} fill={c ? SKY : ORG} stroke={INK} strokeWidth={5} />))}
          </g>
          <rect x={-60} y={10} width={120 * (1 - door)} height={190} fill="#6C7A90" stroke={INK} strokeWidth={6} />
          <rect x={-520} y={190} width={1040} height={30} fill={ICE} stroke={INK} strokeWidth={8} />
        </g>
      </svg>
      <Pill text="frozen Arctic · Norway" x={540} y={330} at={30} bg={ICE} color={INK} size={46} />
      <div style={{position: 'absolute', top: 1200, width: '100%', textAlign: 'center', ...bigNum(104), opacity: f > 130 ? 1 : 0}}>
        <Count to={1300000} at={130} len={60} />+
      </div>
      {f > 150 && <div style={{position: 'absolute', top: 1325, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 50, color: '#fff', textShadow: `0 5px 0 ${INK}`}}>seed samples saved</div>}
      {f > 100 && <div style={{position: 'absolute', left: 60, top: 420, fontFamily: 'B8', fontSize: 54, color: YEL, textShadow: `0 5px 0 ${INK}`, transform: `rotate(-6deg) scale(${sp(f, 100, 9)})`}}>planet's savings account</div>}
      <Huh mood="shocked" x={930} y={540} h={170} at={110} />
    </AbsoluteFill>
  );
};

const Money: React.FC = () => {
  const f = useCurrentFrame();
  const split = interpolate(f, [120, 160], [0, 1], {...clamp, easing: ease});
  const sprout = interpolate(f, [160, 220], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Pill text="money ≈ seeds" x={540} y={220} at={0} bg={GREEN} color={INK} size={60} />
      <div style={{position: 'absolute', top: 300, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 40, color: CREAM, opacity: f > 30 ? 0.9 : 0}}>just slower · no guarantees</div>
      {/* generic old book */}
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        <g transform={`translate(860 520) scale(${0.8 * sp(f, 60)}) rotate(${8 + Math.sin(f / 14) * 2})`}>
          <rect x={-120} y={-150} width={240} height={300} rx={14} fill={PURPLE} stroke={INK} strokeWidth={10} />
          <rect x={-120} y={-150} width={34} height={300} fill="#7a5ce0" stroke={INK} strokeWidth={8} />
          <Coin x={20} y={-40} r={50} />
          <rect x={-60} y={50} width={150} height={18} rx={8} fill={CREAM} />
          <rect x={-60} y={84} width={110} height={18} rx={8} fill={CREAM} />
        </g>
        {/* 10 coins: 9 go to spend, 1 to the pot */}
        {Array.from({length: 10}).map((_, i) => {
          const a = sp(f, 70 + i * 3, 12);
          const x0 = 140 + i * 62, y0 = 820;
          const keep = i === 9;
          const x1 = keep ? 800 : 150 + (i % 3) * 90, y1 = keep ? 980 : 1050 + Math.floor(i / 3) * 70;
          return <Coin key={i} x={x0 + (x1 - x0) * split} y={y0 + (y1 - y0) * split - Math.sin(split * Math.PI) * 120} r={36 * a} />;
        })}
        {/* pot with coin sprout */}
        <g transform={`translate(800 1170) scale(${sp(f, 100)})`}>
          <rect x={-6} y={-40 - 180 * sprout} width={12} height={180 * sprout} fill={GREEN} stroke={INK} strokeWidth={5} />
          {sprout > 0.4 && <ellipse cx={-50} cy={-40 - 120 * sprout} rx={50 * sprout} ry={24 * sprout} fill={GREEN} stroke={INK} strokeWidth={6} />}
          {sprout > 0.6 && <ellipse cx={50} cy={-40 - 160 * sprout} rx={50 * sprout} ry={24 * sprout} fill={GREEN} stroke={INK} strokeWidth={6} />}
          {sprout > 0.9 && <Coin x={0} y={-250} r={30} />}
          <path d="M -110 -50 L 110 -50 L 85 110 L -85 110 Z" fill={ORG} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={-125} y={-70} width={250} height={36} rx={10} fill={ORG} stroke={INK} strokeWidth={10} />
        </g>
      </svg>
      {f > 125 && <Pill text="9/10: spend" x={240} y={1320} at={125} bg={SKY} color={INK} size={46} />}
      {f > 150 && <div style={{position: 'absolute', left: 80, top: 470, ...bigNum(100), transform: `scale(${sp(f, 150, 8)})`}}>keep <Marker at={160} color={PINK}>1/10</Marker></div>}
    </AbsoluteFill>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame();
  const glow = 0.6 + 0.4 * Math.sin(f / 6);
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', left: 110, right: 110, top: 190, background: CREAM, color: INK, borderRadius: 30, padding: '22px 30px', fontFamily: 'B8', fontSize: 50, textAlign: 'center', boxShadow: `0 10px 0 ${INK}`,
        transform: `scale(${sp(f, 4, 12)})`}}>simplified story · not financial advice</div>
      <Farmer who="sam" x={230} y={430} s={0.75} mood="happy" at={20} />
      <Farmer who="pat" x={850} y={430} s={0.75} mood="happy" at={28} flip />
      <svg width={1080} height={1420} style={{position: 'absolute'}}>
        {/* harvest table */}
        <rect x={120} y={880} width={840} height={40} rx={12} fill={SOIL} stroke={INK} strokeWidth={9} />
        {[0, 1, 2, 3].map((k) => <g key={k} transform={`translate(${200 + k * 95} 820) rotate(${-70 + k * 8}) scale(${0.32 * sp(f, 40 + k * 6)})`}><Ear /></g>)}
        {/* seed jar kept */}
        <circle cx={660} cy={790} r={110} fill={YEL} opacity={0.22 * glow * (f > 90 ? 1 : 0)} />
        <g transform={`translate(660 800) scale(${sp(f, 90, 10)})`}>
          <rect x={-60} y={-110} width={120} height={26} rx={8} fill={ORG} stroke={INK} strokeWidth={7} />
          <path d="M -70 -84 L 70 -84 L 70 70 Q 70 84 56 84 L -56 84 Q -70 84 -70 70 Z" fill="#ffffff33" stroke={INK} strokeWidth={8} />
          {Array.from({length: 9}).map((_, i) => <g key={i} transform={`translate(${-36 + (i % 3) * 36} ${50 - Math.floor(i / 3) * 40}) rotate(${i * 25})`}><Kernel s={0.42} /></g>)}
        </g>
      </svg>
      {f > 40 && <Pill text="enjoy the harvest" x={330} y={1010} at={40} bg={TEAL} size={46} />}
      {f > 110 && <Slam words={['keep', 'a', 'few', 'seeds']} y={1130} size={96} at={110} gap={5} />}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: ORG},
  harvest: {C: Harvest, hue: YEL},
  keep: {C: Keep, hue: TEAL},
  kernel: {C: KernelScene, hue: GREEN},
  multiply: {C: Multiply, hue: SKY},
  sam: {C: Sam, hue: RED},
  vault: {C: Vault, hue: '#5BA8FF'},
  money: {C: Money, hue: GREEN},
  catch: {C: Catch, hue: PURPLE},
  cta: {C: CTA, hue: PINK},
};
