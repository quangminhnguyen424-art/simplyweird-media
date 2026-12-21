import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, YEL, TEAL, RED, clamp, ease, SceneMap} from '../../kit';
import timing from './timing.json';

// Zack D Films style (recipe 2Z): "what happens if" hook, deadpan "you", a new shot every 1.5-3 s, glossy dark look.
// Facts (research.md): dry ice surface about -78.5 °C / -109.3 °F (HowStuffWorks, Cleveland Clinic, Utah IBC); home
// freezer 0 °F / -18 °C (FDA); a quick touch may only redden skin, holding it causes frostbite (HowStuffWorks); skin's top
// layer freezes almost instantly, burn looks red / waxy / blisters, damage can show up to a day later (Cleveland Clinic);
// cold freezes cells and constricts blood vessels (HowStuffWorks); sublimates, 1 lb -> 250 L of gas, sealed containers can
// explode, never put it in a vehicle cab, CO2 displaces oxygen -> loss of consciousness (Utah IBC); dizziness, headache
// (Cleveland Clinic); gloves and tongs (Cleveland Clinic). All code, no SVG blur filters.
export const title = 'what happens if you grab dry ice';
export const segs = timing;

const SKIN = '#F2C9A0', SKIN2 = '#D9A47A', ICE = '#E8F6FF', ICE2 = '#A9D8F5', FOG = '#DDEEFF', DARK = '#0B1020';
const sp = (f: number, at: number, d = 11) => spring({frame: f - at, fps: FPS, config: {damping: d}});
const lerp = (f: number, a: number, b: number, v0: number, v1: number) => interpolate(f, [a, b], [v0, v1], {...clamp, easing: ease});
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const mix = (a: string, b: string, t: number) => {
  const p = (h: string) => [1, 3, 5].map((k) => parseInt(h.slice(k, k + 2), 16));
  const [A, B] = [p(a), p(b)];
  return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * t)).join(',')})`;
};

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

/** Shared gradients for the glossy look. */
const Defs: React.FC = () => (
  <defs>
    <linearGradient id="ice" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFFFFF" /><stop offset="0.5" stopColor={ICE} /><stop offset="1" stopColor={ICE2} /></linearGradient>
    <linearGradient id="skin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFE0C2" /><stop offset="1" stopColor={SKIN2} /></linearGradient>
    <linearGradient id="table" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#5A4636" /><stop offset="1" stopColor="#2E231B" /></linearGradient>
    <radialGradient id="shine" cx="0.3" cy="0.25" r="0.6"><stop offset="0" stopColor="#fff" stopOpacity="0.8" /><stop offset="1" stopColor="#fff" stopOpacity="0" /></radialGradient>
  </defs>
);

/** Dry ice block (front + top faces) with drifting fog puffs falling off it (CO2 gas is heavier than air). */
const Block: React.FC<{x: number; y: number; w?: number; h?: number; fog?: number}> = ({x, y, w = 260, h = 170, fog = 1}) => {
  const f = useCurrentFrame();
  return (
    <g>
      <path d={`M ${x} ${y} L ${x + 50} ${y - 40} L ${x + w + 50} ${y - 40} L ${x + w} ${y} Z`} fill="#FFFFFF" stroke="#7FA9C8" strokeWidth={4} />
      <path d={`M ${x + w} ${y} L ${x + w + 50} ${y - 40} L ${x + w + 50} ${y + h - 40} L ${x + w} ${y + h} Z`} fill={ICE2} stroke="#7FA9C8" strokeWidth={4} />
      <rect x={x} y={y} width={w} height={h} fill="url(#ice)" stroke="#7FA9C8" strokeWidth={4} />
      <rect x={x} y={y} width={w} height={h} fill="url(#shine)" />
      {fog > 0 && Array.from({length: 10}, (_, i) => {
        const t = ((f * 1.2 + i * 23) % 120) / 120;
        const side = i % 2 ? 1 : -1;
        return <circle key={i} cx={x + w / 2 + side * (w / 2 + 20 + t * 90) + (rnd(i) - 0.5) * 60} cy={y + 20 + t * (h + 40)} r={30 + t * 50} fill={FOG} opacity={fog * 0.35 * (1 - t)} />;
      })}
    </g>
  );
};

/** Simple glossy hand seen from the back, fingers up. grip curls the fingers over an object. tone: 0 normal, colours by stage. */
const Hand: React.FC<{x: number; y: number; s?: number; skin?: string; grip?: number; glove?: boolean}> = ({x, y, s = 1, skin, grip = 0, glove}) => {
  const fill = glove ? '#2E7D5B' : skin || 'url(#skin)';
  const st = glove ? '#14402C' : '#8A5A3A';
  const fl = (i: number) => 170 - Math.abs(i - 1.5) * 26;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} stroke={st} strokeWidth={6} strokeLinejoin="round">
      <rect x={-50} y={120} width={100} height={1400} rx={40} fill={glove ? '#2E7D5B' : '#3A6EA5'} stroke={glove ? st : '#1E3A5F'} />
      <rect x={-110} y={-40} width={220} height={200} rx={70} fill={fill} />
      {[0, 1, 2, 3].map((i) => (
        <rect key={i} x={-104 + i * 54} y={-40 - fl(i) * (1 - grip * 0.55)} width={46} height={fl(i) * (1 - grip * 0.55) + 30} rx={23} fill={fill} />
      ))}
      <rect x={96} y={20} width={44} height={130} rx={22} fill={fill} transform="rotate(-35 118 85)" />
    </g>
  );
};

const Tag: React.FC<{text: string; at: number; y?: number; color?: string}> = ({text, at, y = 300, color = TEAL}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', left: 60, top: y, fontFamily: 'B8', fontSize: 42, color, letterSpacing: 2, opacity: lerp(f, at, at + 8, 0, 1), borderLeft: `8px solid ${color}`, paddingLeft: 18, textShadow: '0 3px 10px rgba(0,0,0,0.8)'}}>{text}</div>
  );
};
const Big: React.FC<{text: string; at: number; y: number; color?: string; size?: number}> = ({text, at, y, color = '#fff', size = 140}) => {
  const f = useCurrentFrame();
  return f < at ? null : (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, transform: `scale(${sp(f, at, 9)})`, textShadow: '0 8px 30px rgba(0,0,0,0.85)'}}>{text}</div>
  );
};

const Table: React.FC = () => <rect x={-200} y={1080} width={1480} height={500} fill="url(#table)" />;

/** Thermometer with a bulb; level 0..1 of its 600 px tube. */
const Thermo: React.FC<{x: number; level: number; color: string; label: string; value: string}> = ({x, level, color, label, value}) => (
  <g>
    <rect x={x - 30} y={420} width={60} height={620} rx={30} fill="#E8EEF5" stroke="#9AA8B8" strokeWidth={6} />
    <rect x={x - 14} y={430 + 600 * (1 - level)} width={28} height={600 * level} fill={color} />
    <circle cx={x} cy={1080} r={56} fill={color} stroke="#9AA8B8" strokeWidth={6} />
    <text x={x} y={380} fill="#fff" fontFamily="B8" fontSize={54} textAnchor="middle">{value}</text>
    <text x={x} y={1190} fill={YEL} fontFamily="B8" fontSize={40} textAnchor="middle">{label}</text>
  </g>
);

/** Skin cross-section: epidermis band on top, dermis with a blood vessel. frost 0..1 freezes from the top, squeeze narrows the vessel. */
const SkinCut: React.FC<{frost: number; squeeze?: number; cells?: boolean}> = ({frost, squeeze = 0, cells}) => {
  const f = useCurrentFrame();
  const depth = 120 + frost * 180;
  const vw = 70 * (1 - squeeze * 0.6);
  const flow = 1 - squeeze * 0.75;
  return (
    <g>
      <rect x={0} y={600} width={1080} height={640} fill="#E9A38A" />
      <rect x={0} y={600} width={1080} height={150} fill="#F4C2A2" />
      {cells && Array.from({length: 24}, (_, i) => (
        <g key={i}>
          <ellipse cx={30 + (i % 12) * 90} cy={640 + Math.floor(i / 12) * 70} rx={40} ry={28} fill="#F8D6BE" stroke="#C98B6E" strokeWidth={4} />
          <circle cx={30 + (i % 12) * 90} cy={640 + Math.floor(i / 12) * 70} r={8} fill="#B5655A" />
        </g>
      ))}
      <rect x={0} y={600} width={1080} height={depth} fill={ICE} opacity={0.55 * Math.min(1, frost * 1.4)} />
      {Array.from({length: 26}, (_, i) => {
        const yy = 600 + rnd(i) * depth, xx = rnd(i + 50) * 1080, r = 10 + rnd(i + 9) * 16;
        return frost > rnd(i + 90) * 0.8 ? <path key={i} d={`M ${xx - r} ${yy} L ${xx + r} ${yy} M ${xx} ${yy - r} L ${xx} ${yy + r} M ${xx - r * 0.7} ${yy - r * 0.7} L ${xx + r * 0.7} ${yy + r * 0.7} M ${xx - r * 0.7} ${yy + r * 0.7} L ${xx + r * 0.7} ${yy - r * 0.7}`} stroke="#FFFFFF" strokeWidth={4} /> : null;
      })}
      <rect x={0} y={1020 - vw / 2} width={1080} height={vw} fill="#B3262E" stroke="#7A1018" strokeWidth={6} />
      {Array.from({length: 14}, (_, i) => {
        const xx = ((i * 80 + f * 6 * flow) % 1160) - 40;
        return <ellipse key={i} cx={xx} cy={1020} rx={18} ry={Math.min(14, vw / 2 - 6)} fill="#E8434A" stroke="#7A1018" strokeWidth={3} />;
      })}
    </g>
  );
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio>
      <Shot cuts={[[0, {x: 540, y: 900, s: 1}], [42, {x: 560, y: 960, s: 1.7}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Table />
          <Block x={410} y={910} />
          <Hand x={lerp(f, 0, 60, 900, 720)} y={lerp(f, 0, 60, 620, 700)} s={0.9} />
        </svg>
      </Shot>
    </Studio>
  );
};

const Cold: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio>
      {f < 80 ? (
        <Shot cuts={[[0, {x: 540, y: 860, s: 1.1}]]}>
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <Defs /><Table />
            <Hand x={540} y={lerp(f, 0, 40, 860, 700)} s={1.1} grip={0.8} />
            <g transform={`translate(0 ${lerp(f, 0, 40, 0, -160)})`}><Block x={430} y={760} w={220} h={140} /></g>
          </svg>
        </Shot>
      ) : (
        <Shot cuts={[[80, {x: 540, y: 800, s: 1}], [150, {x: 540, y: 640, s: 1.12}]]}>
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <Thermo x={360} level={lerp(f, 90, 140, 0.9, 0.08)} color="#4FB3FF" label="DRY ICE" value="-78.5°C" />
            <Thermo x={720} level={0.55} color="#7FD0FF" label="YOUR FREEZER" value="-18°C" />
          </svg>
        </Shot>
      )}
      {f > 150 && <Big text="60° COLDER" at={150} y={230} color={YEL} size={110} />}
    </Studio>
  );
};

const Tap: React.FC = () => {
  const f = useCurrentFrame();
  const touched = f > 18;
  return (
    <Studio>
      <Shot cuts={[[0, {x: 540, y: 820, s: 1.4}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Table />
          <Block x={400} y={920} />
          <g transform={`translate(0 ${touched ? lerp(f, 18, 30, 0, -80) : lerp(f, 0, 18, -80, 0)})`}>
            <rect x={505} y={100} width={60} height={810} rx={30} fill="url(#skin)" stroke="#8A5A3A" strokeWidth={6} />
            {touched && <ellipse cx={535} cy={895} rx={26} ry={14} fill="#E2586A" opacity={0.75} />}
          </g>
        </svg>
      </Shot>
      <Tag text="QUICK TAP: RED SKIN" at={30} y={1220} color="#FF9BA8" />
    </Studio>
  );
};

const Hold: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio>
      {f < 60 ? (
        <Shot cuts={[[0, {x: 540, y: 760, s: 1.3}]]}>
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <Defs />
            <Hand x={540} y={700} s={1.1} grip={0.8} skin={mix('#F2C9A0', '#F7E9E4', lerp(f, 0, 60, 0, 0.5))} />
            <Block x={430} y={560} w={220} h={140} />
          </svg>
        </Shot>
      ) : (
        <Shot cuts={[[60, {x: 540, y: 820, s: 1}], [110, {x: 540, y: 700, s: 1.5}]]}>
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <SkinCut frost={lerp(f, 62, 120, 0, 1)} />
            <text x={60} y={570} fill="#fff" fontFamily="B8" fontSize={40}>YOUR SKIN</text>
          </svg>
        </Shot>
      )}
      {f > 70 && <Tag text="TOP LAYER: FROZEN" at={70} y={1250} color={TEAL} />}
    </Studio>
  );
};

const Cells: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio tint="#2A1830">
      <Shot cuts={[[0, {x: 540, y: 700, s: 1.6}], [60, {x: 540, y: 1000, s: 1.4}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <SkinCut frost={1} cells squeeze={lerp(f, 60, 110, 0, 1)} />
        </svg>
      </Shot>
      {f < 60 && <Tag text="CELLS FREEZE" at={8} y={1250} color={TEAL} />}
      {f >= 60 && <Tag text="VESSELS SQUEEZE" at={60} y={1250} color="#FF6B6B" />}
    </Studio>
  );
};

const Burn: React.FC = () => {
  const f = useCurrentFrame();
  const stage = f < 60 ? 0 : f < 110 ? 1 : 2;
  const col = ['#E86A6A', '#E8DCC0', '#E8B9A0'][stage];
  return (
    <Studio>
      <Shot cuts={[[0, {x: 540, y: 760, s: 1.3}], [60, {x: 560, y: 720, s: 1.5}], [110, {x: 560, y: 700, s: 1.8}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs />
          <Hand x={540} y={820} s={1.2} />
          <ellipse cx={560} cy={790} rx={130} ry={90} fill={col} opacity={0.9} stroke={stage === 1 ? '#B8AC90' : 'none'} strokeWidth={4} />
          {stage === 2 && [[510, 770, 34], [590, 800, 26], [560, 740, 20], [620, 760, 16]].map(([x, y, r], i) => (
            <g key={i} transform={`translate(${x} ${y}) scale(${sp(f, 112 + i * 5, 10)})`}>
              <circle r={r} fill="#FFF3E6" stroke="#C9967A" strokeWidth={4} opacity={0.9} />
              <circle cx={-r * 0.3} cy={-r * 0.35} r={r * 0.25} fill="#fff" />
            </g>
          ))}
        </svg>
      </Shot>
      <Tag text={['RED', 'WAXY', 'BLISTERS'][stage]} at={[6, 60, 110][stage]} y={1250} color={stage === 1 ? YEL : '#FF9BA8'} />
      {f > 150 && <Big text="+1 DAY" at={150} y={420} color="#FF9BA8" size={110} />}
    </Studio>
  );
};

const Gas: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = lerp(f, 0, 70, 1, 0.75);
  const cloud = lerp(f, 90, 170, 0, 1);
  return (
    <Studio>
      {f < 90 ? (
        <Shot cuts={[[0, {x: 540, y: 960, s: 1.4}]]}>
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <Defs /><Table />
            <Block x={540 - 130 * shrink} y={1080 - 170 * shrink} w={260 * shrink} h={170 * shrink} fog={1.4} />
          </svg>
        </Shot>
      ) : (
        <Shot cuts={[[90, {x: 540, y: 820, s: 1}]]}>
          <svg width={1080} height={1920} style={{position: 'absolute'}}>
            <Defs />
            {Array.from({length: 40}, (_, i) => {
              const a = rnd(i) * Math.PI * 2, d = rnd(i + 7) * 330 * cloud;
              return <circle key={i} cx={540 + Math.cos(a) * d} cy={820 + Math.sin(a) * d * 0.8} r={60 + rnd(i + 3) * 50} fill={FOG} opacity={0.22 * cloud} />;
            })}
            <Block x={500} y={1050} w={80} h={52} fog={0} />
            <text x={540} y={1190} fill="#fff" fontFamily="B8" fontSize={44} textAnchor="middle">1 POUND</text>
          </svg>
        </Shot>
      )}
      {f < 90 && <Tag text="NO PUDDLE. JUST GAS." at={20} y={1250} color={TEAL} />}
      {f >= 130 && <Big text="≈ 250 LITERS" at={130} y={420} color={YEL} size={120} />}
    </Studio>
  );
};

const Bottle: React.FC = () => {
  const f = useCurrentFrame();
  const bulge = lerp(f, 10, 112, 0, 1);
  const boom = f >= 116;
  return (
    <Studio tint={boom ? '#4A2A1A' : '#1B2440'}>
      <Shot cuts={[[0, {x: 540, y: 820, s: 1.2}], [60, {x: 540, y: 820, s: 1.6}], [116, {x: 540, y: 820, s: 1}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Table />
          {!boom ? (
            <g>
              <rect x={505} y={480} width={70} height={60} rx={10} fill="#3A8BFF" stroke="#1C4E99" strokeWidth={5} />
              <path d={`M 500 540 Q 470 600 ${460 - bulge * 40} 680 L ${460 - bulge * 40} 1020 Q 540 ${1090 + bulge * 10} ${620 + bulge * 40} 1020 L ${620 + bulge * 40} 680 Q 610 600 580 540 Z`} fill="rgba(200,230,255,0.25)" stroke="#BFE3FF" strokeWidth={6} />
              <Block x={490} y={960} w={90} h={55} fog={0} />
              {Array.from({length: 14}, (_, i) => <circle key={i} cx={480 + rnd(i) * 120} cy={620 + rnd(i + 5) * 330} r={18 + rnd(i + 2) * 16} fill={FOG} opacity={0.3 * bulge} />)}
            </g>
          ) : (
            Array.from({length: 16}, (_, i) => {
              const a = rnd(i) * Math.PI * 2, t = lerp(f, 116, 150, 0, 1), d = 80 + t * (300 + rnd(i + 4) * 300);
              return <path key={i} d={`M ${540 + Math.cos(a) * d} ${800 + Math.sin(a) * d} l 30 10 l -10 34 Z`} fill="rgba(200,230,255,0.6)" stroke="#BFE3FF" strokeWidth={4} />;
            })
          )}
        </svg>
      </Shot>
      {!boom && f > 30 && <Tag text="SEALED: NO WAY OUT" at={30} y={1250} color={YEL} />}
      {boom && <Big text="BANG" at={116} y={560} color="#FF8A3D" size={170} />}
    </Studio>
  );
};

/** Car side view: CO2 (heavier than air) fills the cabin from the floor up; the driver slumps. */
const Car: React.FC = () => {
  const f = useCurrentFrame();
  const fill = lerp(f, 30, 190, 0, 1);
  const slump = lerp(f, 160, 200, 0, 1);
  return (
    <Studio tint="#20304A">
      <Shot cuts={[[0, {x: 540, y: 860, s: 1}], [70, {x: 620, y: 820, s: 1.35}], [150, {x: 700, y: 760, s: 1.7}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <defs><clipPath id="cabin"><path d="M 160 980 L 250 700 Q 270 650 330 650 L 790 650 Q 850 650 890 720 L 980 980 Z" /></clipPath></defs>
          <path d="M 60 1080 L 80 980 L 160 980 L 250 700 Q 270 650 330 650 L 790 650 Q 850 650 890 720 L 980 980 L 1040 1000 L 1040 1080 Z" fill="#C0392B" stroke="#5A1A14" strokeWidth={8} />
          <path d="M 200 960 L 270 720 Q 285 690 330 690 L 780 690 Q 830 690 860 740 L 930 960 Z" fill="#AFCBE6" stroke="#5A1A14" strokeWidth={6} />
          <g clipPath="url(#cabin)">
            <rect x={300} y={830} width={130} height={110} rx={10} fill="#E9E3D6" stroke="#6B6252" strokeWidth={5} />
            <text x={365} y={895} fontFamily="B8" fontSize={24} textAnchor="middle" fill="#3A3A3A">DRY ICE</text>
            {/* driver */}
            <g transform={`rotate(${slump * 28} 700 940)`}>
              <rect x={650} y={790} width={100} height={150} rx={30} fill="#3A7BD5" stroke="#1E3A5F" strokeWidth={5} />
              <circle cx={700} cy={750} r={50} fill={SKIN} stroke="#8A5A3A" strokeWidth={5} />
              <path d={slump > 0.5 ? 'M 680 745 L 695 745 M 707 745 L 722 745' : 'M 685 740 a 6 6 0 1 0 0.1 0 M 715 740 a 6 6 0 1 0 0.1 0'} stroke={INKc} strokeWidth={5} fill={INKc} />
            </g>
            <rect x={150} y={980 - fill * 300} width={860} height={fill * 300} fill="#BFD8C8" opacity={0.55} />
          </g>
          <circle cx={260} cy={1080} r={70} fill="#1A1A22" stroke="#000" strokeWidth={6} /><circle cx={820} cy={1080} r={70} fill="#1A1A22" stroke="#000" strokeWidth={6} />
          <circle cx={260} cy={1080} r={26} fill="#888" /><circle cx={820} cy={1080} r={26} fill="#888" />
          <rect x={-200} y={1150} width={1480} height={400} fill="#2A2A33" />
        </svg>
      </Shot>
      {f > 40 && f < 110 && <Tag text="CO₂ PUSHES OUT AIR" at={40} y={1260} color={TEAL} />}
      {f >= 110 && f < 160 && <Tag text="DIZZY. HEADACHE." at={110} y={1260} color={YEL} />}
      {f >= 160 && <Tag text="PASS OUT" at={160} y={1260} color="#FF6B6B" />}
    </Studio>
  );
};
const INKc = '#14142B';

const End: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <Studio>
      <Shot cuts={[[0, {x: 540, y: 820, s: 1}], [50, {x: 560, y: 760, s: 1.4}]]}>
        <svg width={1080} height={1920} style={{position: 'absolute'}}>
          <Defs /><Table />
          <path d="M 590 620 L 515 955 M 650 620 L 712 950" stroke="#B8C0CA" strokeWidth={16} strokeLinecap="round" />
          <Hand x={620} y={560} s={0.8} glove grip={0.6} />
          <Block x={520} y={900} w={180} h={110} />
        </svg>
      </Shot>
      <Tag text="GLOVES + TONGS" at={20} y={1250} color={TEAL} />
    </Studio>
  );
};

export const scenes: SceneMap = {
  hook: {hue: TEAL, C: Hook},
  cold: {hue: TEAL, C: Cold},
  tap: {hue: RED, C: Tap},
  hold: {hue: TEAL, C: Hold},
  cells: {hue: RED, C: Cells},
  burn: {hue: RED, C: Burn},
  gas: {hue: TEAL, C: Gas},
  bottle: {hue: YEL, C: Bottle},
  car: {hue: RED, C: Car},
  end: {hue: TEAL, C: End},
};
