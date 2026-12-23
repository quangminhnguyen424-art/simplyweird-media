import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, YEL, TEAL, RED, clamp, ease, SceneMap} from '../../kit';
import timing from './timing.json';

// Zack D Films style (recipe 2Z): "what happens" hook, deadpan "you", a new shot every 1.5-3 s, glossy dark look.
// Facts (research.md): needle punctures 50-3,000 times a minute, about 1 mm deep, ink sits in the dermis, the epidermis is
// less stable (HowStuffWorks); dermal macrophages take up the pigment, do not digest it, release it when they die and new
// macrophages recapture it, shown in tattooed mouse tails (Inserm press release / Baranska et al., J Exp Med 2018; Science
// News); tattoo pigment particles travel to the lymph nodes and tint them (ESRF / Schreiver et al., Sci Rep 2017).
// All pictures drawn in code (Higgsfield download host blocked this run).
export const title = 'what happens to your skin when you get a tattoo';
export const segs = timing;

const DARK = '#0B1020', EPI = '#F4CFA8', EPI2 = '#E3AE84', DER = '#E98C8C', DER2 = '#C9656E', FAT = '#F6D77A', INK = '#1E2A6B', MAC = '#7FE0B5', MAC2 = '#2E9C7A';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

type Cam = {x: number; y: number; s: number};
const Shot: React.FC<{cuts: [number, Cam][]; children: React.ReactNode}> = ({cuts, children}) => {
  const f = useCurrentFrame();
  let c = cuts[0][1], last = 0;
  for (const [at, cam] of cuts) if (f >= at) { c = cam; last = at; }
  const s = c.s * (1 + Math.min(1, (f - last) / 90) * 0.06);
  return <AbsoluteFill style={{transform: `translate(${540 - c.x * s}px, ${860 - c.y * s}px) scale(${s})`, transformOrigin: '0 0'}}>{children}</AbsoluteFill>;
};
const Studio: React.FC<{children?: React.ReactNode; tint?: string}> = ({children, tint = '#1B2440'}) => (
  <AbsoluteFill style={{background: `radial-gradient(circle at 50% 42%, ${tint} 0%, ${DARK} 70%)`}}>{children}</AbsoluteFill>
);
const Tag: React.FC<{text: string; at: number; y?: number; color?: string}> = ({text, at, y = 1250, color = TEAL}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', left: 60, top: y, fontFamily: 'B8', fontSize: 42, color, letterSpacing: 2, opacity: lerp(f, at, at + 8, 0, 1), borderLeft: `8px solid ${color}`, paddingLeft: 18, paddingRight: 18, background: 'rgba(11,16,32,0.78)', borderRadius: 6, textShadow: '0 3px 10px rgba(0,0,0,0.8)'}}>{text}</div>
  );
};
const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = '#fff', size = 140}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${sp(f, at, 9)})`, textShadow: '0 8px 30px rgba(0,0,0,0.85)'}}>{text}</div>
  );
};

const Defs: React.FC = () => (
  <defs>
    <linearGradient id="epi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFE2C4" /><stop offset="1" stopColor={EPI2} /></linearGradient>
    <linearGradient id="der" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={DER} /><stop offset="1" stopColor={DER2} /></linearGradient>
    <linearGradient id="fat" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={FAT} /><stop offset="1" stopColor="#D9B04E" /></linearGradient>
    <linearGradient id="steel" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#7C8796" /><stop offset="0.45" stopColor="#F2F6FA" /><stop offset="1" stopColor="#5E6877" /></linearGradient>
    <linearGradient id="arm" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#F6D2AE" /><stop offset="1" stopColor="#C98E62" /></linearGradient>
    <radialGradient id="mac" cx="0.35" cy="0.3" r="0.75"><stop offset="0" stopColor="#D8FFF0" /><stop offset="0.5" stopColor={MAC} /><stop offset="1" stopColor={MAC2} /></radialGradient>
    <radialGradient id="shine" cx="0.3" cy="0.25" r="0.6"><stop offset="0" stopColor="#fff" stopOpacity="0.7" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
    <radialGradient id="alarm" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stopColor="#FF3B3B" stopOpacity="0.55" /><stop offset="1" stopColor="#FF3B3B" stopOpacity="0" /></radialGradient>
  </defs>
);

// Skin cross-section: surface at y=560, epidermis to 625, dermis to 950, fat below.
const SURF = 560, EPI_B = 625, DER_B = 950;
const wave = (x: number, a = 6) => Math.sin(x / 70) * a;
const layerPath = (y0: number, y1: number, a = 6) => {
  let d = `M -300 ${y0 + wave(-300, a)}`;
  for (let x = -300; x <= 1380; x += 30) d += ` L ${x} ${y0 + wave(x, a)}`;
  return d + ` L 1380 ${y1} L -300 ${y1} Z`;
};
const Skin: React.FC<{flake?: number}> = ({flake = 0}) => (
  <g>
    <path d={layerPath(DER_B, 1150, 10)} fill="url(#fat)" />
    <rect x={-300} y={1140} width={1680} height={80} fill="#D9B04E" opacity={0.5} />
    {Array.from({length: 12}, (_, i) => <ellipse key={i} cx={-200 + i * 130} cy={1030 + (i % 2) * 50} rx={60} ry={42} fill="#FFE9A8" stroke="#D9B04E" strokeWidth={3} opacity={0.7} />)}
    <path d={layerPath(EPI_B, DER_B, 8)} fill="url(#der)" />
    {/* blood vessels and a hair follicle */}
    <path d="M -300 880 C 100 820, 300 930, 620 860 S 1100 900, 1380 840" stroke="#B0303F" strokeWidth={14} fill="none" opacity={0.75} />
    <path d="M -300 905 C 150 860, 380 960, 700 890 S 1150 930, 1380 880" stroke="#5A6FD0" strokeWidth={10} fill="none" opacity={0.55} />
    <path d="M 860 560 L 840 900" stroke="#7A4A2A" strokeWidth={8} /><ellipse cx={838} cy={905} rx={22} ry={30} fill="#F0B9A0" stroke="#9A5A44" strokeWidth={4} />
    <path d={layerPath(SURF, EPI_B, 6)} fill="url(#epi)" />
    {Array.from({length: 26}, (_, i) => <rect key={i} x={-280 + i * 64} y={SURF + 16 + wave(-280 + i * 64) + (i % 2) * 10} width={54} height={20} rx={8} fill="#FFE9D2" opacity={0.6} />)}
    {flake > 0 && Array.from({length: 14}, (_, i) => {
      const t = Math.max(0, Math.min(1, flake * 1.6 - rnd(i) * 0.6));
      return <rect key={i} x={-100 + i * 95 + t * 60 * (rnd(i + 3) - 0.3)} y={SURF - 18 - t * (160 + rnd(i + 1) * 260)} width={70} height={16} rx={6} fill="#FFE2C4" stroke={EPI2} strokeWidth={3} opacity={1 - t * 0.6} transform={`rotate(${t * (rnd(i + 2) * 120 - 60)} ${-65 + i * 95} ${SURF - 10 - t * 200})`} />;
    })}
  </g>
);
const InkDot: React.FC<{x: number; y: number; r?: number; o?: number}> = ({x, y, r = 9, o = 1}) => <circle cx={x} cy={y} r={r} fill={INK} opacity={o} stroke="#0A1030" strokeWidth={2} />;
const inkSpots = Array.from({length: 26}, (_, i) => ({x: 280 + rnd(i) * 520, y: 680 + rnd(i + 9) * 200, r: 6 + rnd(i + 4) * 7}));

/** Needle with its tube; tipY = depth of the tip. */
const Needle: React.FC<{x: number; tipY: number}> = ({x, tipY}) => (
  <g>
    <rect x={x - 44} y={tipY - 760} width={88} height={420} rx={30} fill="#2B2F3A" stroke="#111" strokeWidth={5} />
    <rect x={x - 44} y={tipY - 760} width={88} height={420} rx={30} fill="url(#shine)" />
    <rect x={x - 30} y={tipY - 345} width={60} height={110} rx={10} fill="url(#steel)" stroke="#3A4250" strokeWidth={4} />
    <path d={`M ${x - 9} ${tipY - 240} L ${x + 9} ${tipY - 240} L ${x + 9} ${tipY - 30} L ${x} ${tipY} L ${x - 9} ${tipY - 30} Z`} fill="url(#steel)" stroke="#3A4250" strokeWidth={3} />
    <path d={`M ${x - 9} ${tipY - 60} L ${x + 9} ${tipY - 60} L ${x + 9} ${tipY - 30} L ${x} ${tipY} L ${x - 9} ${tipY - 30} Z`} fill={INK} />
  </g>
);
const punch = (f: number, deep = EPI_B + 70) => SURF - 90 + (deep - SURF + 90) * (0.5 + 0.5 * Math.sin(f * 2.2));

/** A macrophage blob (wobbly outline) holding n ink dots. */
const Mac: React.FC<{x: number; y: number; r?: number; n?: number; mouth?: number; dying?: number}> = ({x, y, r = 80, n = 0, mouth = 0, dying = 0}) => {
  const f = useCurrentFrame();
  const pts = Array.from({length: 24}, (_, i) => {
    const a = (i / 24) * Math.PI * 2, w = 1 + 0.09 * Math.sin(a * 3 + f / 9) + 0.06 * Math.sin(a * 5 - f / 7) - mouth * 0.35 * Math.max(0, Math.cos(a)) ** 6;
    return [x + Math.cos(a) * r * w, y + Math.sin(a) * r * w];
  });
  const d = 'M ' + pts.map((p) => p.join(' ')).join(' L ') + ' Z';
  return (
    <g opacity={1 - dying}>
      <path d={d} fill="url(#mac)" stroke="#1E6E55" strokeWidth={5} />
      <circle cx={x - r * 0.25} cy={y - r * 0.2} r={r * 0.28} fill="#3FAF88" opacity={0.6} />
      {Array.from({length: n}, (_, i) => <InkDot key={i} x={x + (rnd(i + 40) - 0.5) * r * 1.0} y={y + (rnd(i + 70) - 0.3) * r * 0.9} r={7 + rnd(i) * 4} />)}
    </g>
  );
};

/** Forearm with a star tattoo drawn by k (0..1). */
const Arm: React.FC<{k: number; xray?: number}> = ({k, xray = 0}) => {
  const star = 'M 540 700 L 572 790 L 668 792 L 592 850 L 620 942 L 540 888 L 460 942 L 488 850 L 412 792 L 508 790 Z';
  return (
    <g>
      <path d="M -200 560 Q 540 470 1280 560 L 1280 1120 Q 540 1210 -200 1120 Z" fill="url(#arm)" stroke="#8A5A3A" strokeWidth={6} />
      <path d="M -200 600 Q 540 520 1280 600" stroke="#FFF" strokeWidth={10} opacity={0.25} fill="none" />
      <path d={star} fill="none" stroke={INK} strokeWidth={16} strokeLinejoin="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />
      {xray > 0 && <g opacity={xray}>
        <path d={star} fill="rgba(20,30,80,0.35)" stroke="#9FE8FF" strokeWidth={4} />
        {Array.from({length: 9}, (_, i) => { const a = (i / 9) * Math.PI * 2; return <Mac key={i} x={540 + Math.cos(a) * 70} y={820 + Math.sin(a) * 70} r={26} n={3} />; })}
      </g>}
    </g>
  );
};

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const k = lerp(f, 6, 72, 0, 0.45), P = [[540, 700], [572, 790], [668, 792], [592, 850], [620, 942], [540, 888], [460, 942], [488, 850], [412, 792], [508, 790], [540, 700]];
  const L = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), tot = L.reduce((a, b) => a + b, 0);
  let d = k * tot, j = 0; while (j < L.length - 1 && d > L[j]) { d -= L[j]; j++; }
  const u = Math.min(1, d / L[j]), tipX = P[j][0] + (P[j + 1][0] - P[j][0]) * u, tipY = P[j][1] + (P[j + 1][1] - P[j][1]) * u;
  return (
    <Studio tint="#3A2440">
      <Shot cuts={[[0, {x: 540, y: 800, s: 0.95}], [40, {x: 520, y: 800, s: 1.2}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Arm k={k} />
          <g transform={`translate(${tipX - 540} ${tipY - 760 - 8 * Math.abs(Math.sin(f * 2.2))}) rotate(-18 540 760)`}><Needle x={540} tipY={760} /></g>
        </svg>
      </Shot>
    </Studio>
  );
};

const NeedleScene: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio>
      <Shot cuts={[[0, {x: 540, y: 700, s: 0.95}], [68, {x: 540, y: 640, s: 1.35}], [140, {x: 540, y: 620, s: 1.9}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Skin />
          {inkSpots.slice(0, Math.floor(lerp(f, 10, 200, 2, 10))).map((s, i) => <InkDot key={i} x={540 + (s.x - 540) * 0.15} y={EPI_B + 25 + (s.y - 680) * 0.25} r={s.r * 0.8} />)}
          <Needle x={540} tipY={punch(f)} />
          {f > 140 && <g opacity={lerp(f, 140, 150, 0, 1)}>
            <path d={`M 600 ${SURF} L 640 ${SURF} M 620 ${SURF} L 620 ${EPI_B + 70} M 600 ${EPI_B + 70} L 640 ${EPI_B + 70}`} stroke={YEL} strokeWidth={5} />
          </g>}
        </svg>
      </Shot>
      {f > 50 && <Big text="3,000 / MIN" at={50} y={300} color={YEL} size={120} />}
      {f > 140 && <Tag text="ABOUT 1 MM DEEP" at={140} color={YEL} />}
    </Studio>
  );
};

const Shed: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio tint="#2A2A44">
      <Shot cuts={[[0, {x: 540, y: 640, s: 1.3}], [75, {x: 540, y: 600, s: 1.0}], [150, {x: 540, y: 560, s: 1.25}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Skin flake={lerp(f, 80, 215, 0, 1)} />
          {f < 75 && <Needle x={540} tipY={punch(f)} />}
          {f >= 150 && Array.from({length: 8}, (_, i) => { const t = lerp(f, 150 + i * 4, 215, 0, 1); return <InkDot key={i} x={380 + i * 45} y={SURF - 10 - t * (220 + rnd(i) * 200)} r={8} o={1 - t * 0.5} />; })}
          <path d={`M 120 ${SURF + 30} L 60 ${SURF + 30}`} stroke={TEAL} strokeWidth={6} />
        </svg>
      </Shot>
      {f < 75 && <Tag text="TOP LAYER: EPIDERMIS" at={8} color={TEAL} />}
      {f >= 80 && <Tag text="SHEDS ALL THE TIME" at={80} color={YEL} />}
    </Studio>
  );
};

const Dermis: React.FC = () => {
  const f = useCurrentFrame();
  const n = Math.floor(lerp(f, 0, 110, 6, inkSpots.length));
  const al = f > 135 ? 0.6 + 0.4 * Math.sin(f / 4) : 0;
  return (
    <Studio tint={f > 135 ? '#40202A' : '#1B2440'}>
      <Shot cuts={[[0, {x: 540, y: 780, s: 1.2}], [70, {x: 540, y: 760, s: 1.6}], [135, {x: 540, y: 760, s: 1.0}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Skin />
          {inkSpots.slice(0, n).map((s, i) => <InkDot key={i} x={s.x} y={s.y} r={s.r * sp(f, i * 4)} />)}
          {f < 135 && <Needle x={540} tipY={punch(f)} />}
          {al > 0 && <ellipse cx={540} cy={780} rx={420} ry={260} fill="url(#alarm)" opacity={al} />}
        </svg>
      </Shot>
      {f < 135 && <Tag text="DERMIS" at={20} color={TEAL} />}
      {f >= 135 && <Big text="WOUND!" at={135} y={300} color="#FF6B6B" size={140} />}
    </Studio>
  );
};

const Eat: React.FC = () => {
  const f = useCurrentFrame();
  const cells = [{x: 330, y: 760, sx: -120, d: 0}, {x: 560, y: 820, sx: 1250, d: 10}, {x: 760, y: 730, sx: 1300, d: 20}];
  const gulp = lerp(f, 60, 110, 0, 1);
  return (
    <Studio tint="#173A34">
      <Shot cuts={[[0, {x: 540, y: 780, s: 1.0}], [60, {x: 560, y: 790, s: 1.5}], [140, {x: 540, y: 780, s: 1.15}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Skin />
          {inkSpots.map((s, i) => { const c = cells[i % 3]; const k = gulp; return <InkDot key={i} x={s.x + (c.x - s.x) * k * 0.92} y={s.y + (c.y - s.y) * k * 0.92} r={s.r * (1 - 0.3 * k)} o={1 - k} />; })}
          {cells.map((c, i) => <Mac key={i} x={c.sx + (c.x - c.sx) * lerp(f, c.d, 55 + c.d, 0, 1)} y={c.y} r={78} n={Math.round(gulp * 8)} mouth={f > 50 && f < 110 ? 0.6 + 0.4 * Math.sin(f / 3) : 0} />)}
        </svg>
      </Shot>
      <Tag text="MACROPHAGES" at={10} color={MAC} />
      {f > 150 && <Big text="CAN'T DIGEST IT" at={150} y={300} color={YEL} size={100} />}
    </Studio>
  );
};

const Die: React.FC = () => {
  const f = useCurrentFrame();
  const burst = lerp(f, 50, 75, 0, 1), eat2 = lerp(f, 115, 150, 0, 1);
  if (f >= 190) {
    return (
      <Studio tint="#2A2A44">
        <Shot cuts={[[0, {x: 540, y: 820, s: 1.1}]]}>
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <Defs />
            <ellipse cx={500} cy={820} rx={200} ry={120} fill="#E6E2EA" stroke="#8A8494" strokeWidth={6} />
            <circle cx={340} cy={760} r={80} fill="#E6E2EA" stroke="#8A8494" strokeWidth={6} />
            <circle cx={360} cy={690} r={36} fill="#F4B6C2" stroke="#8A8494" strokeWidth={5} /><circle cx={300} cy={700} r={30} fill="#F4B6C2" stroke="#8A8494" strokeWidth={5} />
            <circle cx={290} cy={760} r={9} fill="#14142B" /><circle cx={262} cy={790} r={10} fill="#F48BA0" />
            <path d="M 690 840 C 820 860, 860 980, 980 960" stroke="#F4B6C2" strokeWidth={20} fill="none" strokeLinecap="round" />
            {[0, 1, 2].map((i) => <path key={i} d={`M ${760 + i * 55} ${878 + i * 22} l 20 -26`} stroke={INK} strokeWidth={12} strokeLinecap="round" />)}
          </svg>
        </Shot>
        <Tag text="2018 STUDY: TATTOOED MICE" at={192} color={YEL} />
      </Studio>
    );
  }
  return (
    <Studio tint="#173A34">
      <Shot cuts={[[0, {x: 540, y: 780, s: 1.5}], [80, {x: 540, y: 780, s: 1.1}], [115, {x: 600, y: 780, s: 1.45}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Skin />
          <Mac x={540} y={780} r={84} n={burst > 0 ? 0 : 8} dying={burst} />
          {burst > 0 && Array.from({length: 8}, (_, i) => { const a = (i / 8) * Math.PI * 2, d = 20 + burst * 120; const bx = 540 + Math.cos(a) * d, by = 780 + Math.sin(a) * d * 0.7; return <InkDot key={i} x={bx + (720 - bx) * eat2 * 0.9} y={by + (790 - by) * eat2 * 0.9} r={9} o={1 - eat2} />; })}
          {f > 85 && <Mac x={1250 + (720 - 1250) * lerp(f, 85, 118, 0, 1)} y={790} r={78} n={Math.round(eat2 * 8)} mouth={f > 112 && f < 152 ? 0.7 : 0} />}
        </svg>
      </Shot>
      {f >= 50 && f < 115 && <Big text="POP" at={52} y={300} color="#FF8A3D" size={150} />}
      {f >= 118 && <Tag text="NEW CELL, SAME INK" at={118} color={MAC} />}
    </Studio>
  );
};

const Lymph: React.FC = () => {
  const f = useCurrentFrame();
  const path = 'M 700 1320 C 680 1180, 640 1060, 600 940 S 560 820, 560 760';
  const stain = lerp(f, 110, 170, 0, 1);
  return (
    <Studio tint="#20304A">
      <Shot cuts={[[0, {x: 600, y: 1000, s: 1.0}], [90, {x: 580, y: 820, s: 1.55}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs />
          {/* leg + hip silhouette, x-ray style */}
          <path d="M 380 600 Q 560 560 760 620 L 820 1500 Q 720 1540 620 1500 Z" fill="#2E3E66" stroke="#9FE8FF" strokeWidth={4} opacity={0.9} />
          <path d="M 735 1290 l 22 50 l 50 6 l -38 32 l 12 52 l -46 -28 l -46 28 l 12 -52 l -38 -32 l 50 -6 Z" fill={INK} stroke="#9FE8FF" strokeWidth={3} />
          <path d={path} stroke="#BFE8FF" strokeWidth={8} fill="none" strokeDasharray="14 12" opacity={0.7} />
          {Array.from({length: 10}, (_, i) => {
            const t = ((f / 120 + i / 10) % 1);
            const y = 1320 - t * 560, x = 700 - t * 140 + Math.sin(t * 6) * 18;
            return f > 20 ? <circle key={i} cx={x} cy={y} r={7} fill={INK} stroke="#9FE8FF" strokeWidth={2} /> : null;
          })}
          <ellipse cx={556} cy={750} rx={58} ry={38} fill={stain > 0 ? `rgb(${Math.round(150 - 120 * stain)},${Math.round(210 - 170 * stain)},${Math.round(150 - 43 * stain)})` : '#96D296'} stroke="#E6FFF2" strokeWidth={5} />
        </svg>
      </Shot>
      <Tag text="LYMPH NODE" at={60} color={TEAL} />
      {f > 115 && <Big text="STAINED" at={115} y={300} color="#8FA8FF" size={130} />}
    </Studio>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio tint="#3A2440">
      <Shot cuts={[[0, {x: 540, y: 820, s: 1.0}], [70, {x: 540, y: 820, s: 1.5}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Arm k={1} xray={lerp(f, 70, 95, 0, 1)} />
        </svg>
      </Shot>
      {f > 120 && <Big text="FOR LIFE" at={120} y={300} color={YEL} size={140} />}
    </Studio>
  );
};

export const scenes: SceneMap = {
  hook: {hue: RED, C: Hook},
  needle: {hue: YEL, C: NeedleScene},
  shed: {hue: TEAL, C: Shed},
  dermis: {hue: RED, C: Dermis},
  eat: {hue: TEAL, C: Eat},
  die: {hue: TEAL, C: Die},
  lymph: {hue: TEAL, C: Lymph},
  end: {hue: YEL, C: End},
};
