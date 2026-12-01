import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '5 places that break geography';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`, PURPLE = '#9b5cff', LEAF = '#3BB273', LEAF2 = '#2A8A57', SAND = '#E9C27A', SAND2 = '#C99A4F',
  WATER = '#3E7CD6', WATER2 = '#5B95E8', ROCK = '#8C7B6B', ROCK2 = '#6E5F52', SNOW = '#F4F7FF', BRICK = '#D9734E', NLO = '#FF8A3D', BEY = '#FFD23F';

const N5 = 5;
const svg = (children: React.ReactNode) => <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>{children}</svg>;
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});

/* ---------- shared drawings ---------- */

/** Spain-style flag (red/yellow/red) or France-style flag (blue/white/red), drawn flat. */
const Flag: React.FC<{kind: 'es' | 'fr'; w?: number; h?: number}> = ({kind, w = 210, h = 140}) => (
  <g>
    {kind === 'es' ? (<>
      <rect x={0} y={0} width={w} height={h / 4} fill="#C8102E" />
      <rect x={0} y={h / 4} width={w} height={h / 2} fill="#FFC400" />
      <rect x={0} y={(h * 3) / 4} width={w} height={h / 4} fill="#C8102E" />
    </>) : (<>
      <rect x={0} y={0} width={w / 3} height={h} fill="#1F4FB5" />
      <rect x={w / 3} y={0} width={w / 3} height={h} fill="#fff" />
      <rect x={(w * 2) / 3} y={0} width={w / 3} height={h} fill="#E1312F" />
    </>)}
    <rect x={0} y={0} width={w} height={h} fill="none" stroke={INK} strokeWidth={8} />
  </g>
);

const Tag: React.FC<{t: string; x: number; y: number; at: number; bg?: string; color?: string; size?: number}> = ({t, x, y, at, bg = '#fff', color = INK, size = 44}) => (
  <Pill text={t} x={x} y={y} at={at} bg={bg} color={color} size={size} />
);

const Bubble: React.FC<{t: string; x: number; y: number; at: number; bg?: string; tail?: 'left' | 'right'}> = ({t, x, y, at, bg = CREAM, tail = 'left'}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${(1 - s) * 10}deg)`, background: bg, color: INK, fontFamily: 'B8', fontSize: 50,
      padding: '18px 34px', borderRadius: 34, boxShadow: OUT, whiteSpace: 'nowrap', border: `6px solid ${INK}`}}>
      {t}
      <div style={{position: 'absolute', bottom: -30, [tail]: 60, width: 0, height: 0, borderLeft: '22px solid transparent', borderRight: '22px solid transparent', borderTop: `32px solid ${INK}`}} />
    </div>
  );
};

/** Little island blob with optional palm-less grass top. */
const Island: React.FC<{rx: number; ry: number; c?: string; c2?: string}> = ({rx, ry, c = LEAF, c2 = LEAF2}) => (
  <g>
    <ellipse cx={0} cy={ry * 0.35} rx={rx * 1.05} ry={ry * 0.55} fill={SAND} stroke={INK} strokeWidth={9} />
    <path d={`M ${-rx} ${ry * 0.3} Q ${-rx * 0.8} ${-ry} 0 ${-ry * 1.1} Q ${rx * 0.85} ${-ry} ${rx} ${ry * 0.3} Z`} fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d={`M ${-rx * 0.5} ${-ry * 0.4} Q 0 ${-ry * 0.8} ${rx * 0.45} ${-ry * 0.35}`} fill="none" stroke={c2} strokeWidth={12} strokeLinecap="round" />
  </g>
);

const Waves: React.FC<{y: number; x0?: number; x1?: number; f: number; c?: string}> = ({y, x0 = 60, x1 = 1020, f, c = '#ffffff66'}) => {
  const off = (f * 2) % 120;
  const pts: string[] = [];
  for (let x = x0 - 120 + off; x < x1; x += 120) pts.push(`M ${x} ${y} q 30 -18 60 0`);
  return <path d={pts.join(' ')} fill="none" stroke={c} strokeWidth={8} strokeLinecap="round" />;
};

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const open = interpolate(f, [6, 34], [0, 1], {...clamp, easing: ease});
  const border = interpolate(f, [30, 70], [0, 1], {...clamp, easing: ease});
  const wobble = interpolate(f, [95, 130], [0, 1], {...clamp, easing: ease});
  const stamp = sp(f, 140, 8);
  const pins = [[330, 640], [720, 560], [520, 860], [800, 900], [300, 960]];
  const crazy = `M 540 470 C ${540 + 220 * wobble} ${560 - 60 * wobble}, ${540 - 260 * wobble} ${700}, ${540 + 180 * wobble} ${760} S ${540 - 240 * wobble} ${960}, 540 1060`;
  return (
    <AbsoluteFill>
      <Slam words={['MAPS', 'LIE']} at={4} y={150} size={150} gap={10} />
      {svg(<>
        <g transform={`translate(540 765) scale(${open} 1) translate(-540 -765)`}>
          {[0, 1, 2].map((i) => (
            <path key={i} d={`M ${150 + i * 260} ${450 + (i % 2) * 20} L ${410 + i * 260} ${450 + ((i + 1) % 2) * 20} L ${410 + i * 260} ${1080 + ((i + 1) % 2) * 20} L ${150 + i * 260} ${1080 + (i % 2) * 20} Z`}
              fill={i % 2 ? '#D8EAF7' : '#E8F3FC'} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          ))}
          <path d="M 200 560 Q 320 500 400 580 Q 470 650 420 760 Q 360 860 250 820 Q 170 740 200 560 Z" fill={LEAF} stroke={INK} strokeWidth={8} />
          <path d="M 620 520 Q 780 480 880 560 Q 920 700 840 820 Q 720 900 650 800 Q 560 660 620 520 Z" fill={SAND} stroke={INK} strokeWidth={8} />
          <path d="M 330 900 Q 480 860 600 920 Q 640 1010 540 1040 Q 380 1050 330 900 Z" fill={LEAF} stroke={INK} strokeWidth={8} />
          <path d={crazy} fill="none" stroke={RED} strokeWidth={12} strokeDasharray="28 20" pathLength={1000} strokeDashoffset={(1 - border) * 1000} strokeLinecap="round" />
        </g>
      </>)}
      {pins.map(([x, y], i) => {
        const s = sp(f, 60 + i * 8, 9);
        return <div key={i} style={{position: 'absolute', left: x - 40, top: y - 80, fontSize: 80, transform: `scale(${s}) translateY(${Math.sin(f / 7 + i) * 6}px)`}}>📍</div>;
      })}
      {f > 138 && <div style={{position: 'absolute', top: 1180, width: '100%', textAlign: 'center', transform: `scale(${2 - stamp}) rotate(-7deg)`, opacity: Math.min(1, stamp * 2)}}>
        <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 104, color: RED, border: `12px solid ${RED}`, borderRadius: 26, padding: '0 36px', background: '#14142Bcc'}}>RULES BROKEN</span>
      </div>}
      <Huh mood="curious" x={950} y={330} h={210} at={40} flip />
    </AbsoluteFill>
  );
};

const Pheasant: React.FC = () => {
  const f = useCurrentFrame();
  const isl = sp(f, 40, 12);
  // flag flips every 30 frames once the "switches countries" line starts (~frame 140)
  const flipT = Math.max(0, f - 135);
  const phase = Math.floor(flipT / 26);
  const within = (flipT % 26) / 26;
  const squish = f < 135 ? 1 : Math.abs(Math.cos(within * Math.PI));
  const kind: 'es' | 'fr' = f < 135 ? 'es' : (phase % 2 === 0 ? (within < 0.5 ? 'es' : 'fr') : (within < 0.5 ? 'fr' : 'es'));
  const months = Math.min(6, Math.floor(interpolate(f, [140, 200], [0, 6], clamp)));
  return (
    <AbsoluteFill>
      <Counter n={1} of={N5} color={TEAL} />
      <Pill text="pheasant island" x={540} y={260} at={4} bg={TEAL} color={INK} size={58} />
      {svg(<>
        {/* France bank (top), river, Spain bank (bottom) */}
        <path d="M 0 380 L 1080 380 L 1080 560 Q 800 600 540 570 Q 280 540 0 590 Z" fill={LEAF} stroke={INK} strokeWidth={10} />
        <rect x={0} y={560} width={1080} height={420} fill={WATER} />
        <Waves y={640} f={f} /><Waves y={760} f={f + 40} /><Waves y={880} f={f + 20} />
        <path d="M 0 960 Q 280 930 540 960 Q 800 990 1080 950 L 1080 1200 L 0 1200 Z" fill={SAND} stroke={INK} strokeWidth={10} />
        <g transform={`translate(540 780) scale(${isl})`}>
          <Island rx={230} ry={70} />
          <rect x={-6} y={-260} width={12} height={220} fill={INK} />
          <g transform={`translate(0 -255) scale(${squish} 1)`}><Flag kind={kind} w={210} h={136} /></g>
        </g>
      </>)}
      <Tag t="FRANCE" x={540} y={460} at={60} bg="#fff" />
      <Tag t="SPAIN" x={540} y={1080} at={75} bg="#fff" />
      {f > 140 && <div style={{position: 'absolute', left: 60, top: 1210, width: 960, display: 'flex', justifyContent: 'center', gap: 16}}>
        {Array.from({length: 6}).map((_, i) => (
          <div key={i} style={{width: 120, height: 120, borderRadius: 20, background: i < months ? CREAM : '#ffffff1c', border: `5px solid ${i < months ? INK : '#ffffff55'}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontFamily: 'B8', fontSize: 54, color: INK, boxShadow: i < months ? OUT : undefined, transform: `scale(${i < months ? 1 : 0.85})`}}>{i < months ? i + 1 : ''}</div>
        ))}
      </div>}
      {f > 200 && <Tag t="6 months → swap!" x={540} y={1190} at={200} bg={YEL} />}
    </AbsoluteFill>
  );
};

const BirTawil: React.FC = () => {
  const f = useCurrentFrame();
  const map = interpolate(f, [6, 40], [0, 1], {...clamp, easing: ease});
  const zone = sp(f, 50, 9);
  const roll = interpolate(f, [70, 230], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Counter n={2} of={N5} color={ORG} />
      <Pill text="bir tawil" x={540} y={260} at={4} bg={ORG} color={INK} size={58} />
      {svg(<>
        <g opacity={map}>
          <rect x={120} y={380} width={840} height={300} rx={20} fill={SAND} stroke={INK} strokeWidth={10} />
          <rect x={120} y={700} width={840} height={360} rx={20} fill={SAND2} stroke={INK} strokeWidth={10} />
        </g>
        {/* the unclaimed patch, sitting on the border line */}
        <g transform={`translate(420 700) scale(${zone}) translate(-420 -700)`}>
          <path d="M 300 620 L 560 620 L 600 800 L 320 800 Z" fill="#F7E2B3" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M 300 620 L 560 620 L 600 800 L 320 800 Z" fill="none" stroke={RED} strokeWidth={8} strokeDasharray="18 14" />
        </g>
        {/* tumbleweed */}
        <g transform={`translate(${320 + roll * 260} ${770 - Math.abs(Math.sin(roll * 18)) * 30}) rotate(${roll * 900})`} opacity={f > 70 ? 1 : 0}>
          <circle r={26} fill="none" stroke="#9A7A45" strokeWidth={7} />
          <path d="M -22 -10 L 20 12 M -12 20 L 14 -22 M -24 8 L 24 -6" stroke="#9A7A45" strokeWidth={6} strokeLinecap="round" />
        </g>
      </>)}
      <Tag t="EGYPT" x={800} y={450} at={30} bg="#fff" />
      <Tag t="SUDAN" x={800} y={1000} at={38} bg="#fff" />
      <div style={{position: 'absolute', left: 440, top: 605, transform: `translate(-50%,0) scale(${zone})`, fontFamily: 'B8', fontSize: 96, color: RED, textShadow: OUT}}>?</div>
      {f > 45 && <div style={{position: 'absolute', left: 660, top: 730, transform: `scale(${sp(f, 60, 12)})`, background: CREAM, color: INK, fontFamily: 'B8', fontSize: 48, padding: '8px 22px', borderRadius: 18, boxShadow: OUT}}>
        <Count to={2060} at={60} len={45} /> km²
      </div>}
      {f > 160 && <Bubble t="it's Sudan's!" x={330} y={1180} at={165} bg={CREAM} />}
      {f > 215 && <Bubble t="no, it's Egypt's!" x={720} y={1310} at={220} bg={YEL} tail="right" />}
      <Huh mood="thinking" x={150} y={340} h={170} at={100} />
    </AbsoluteFill>
  );
};

const Building: React.FC<{x: number; w: number; h: number; c: string; roof?: 'flat' | 'peak'; sign?: string; door?: number}> = ({x, w, h, c, roof = 'flat', sign, door = 0.5}) => {
  const base = 1060;
  return (
    <g>
      {roof === 'peak' && <path d={`M ${x - 14} ${base - h} L ${x + w / 2} ${base - h - 110} L ${x + w + 14} ${base - h} Z`} fill={RED} stroke={INK} strokeWidth={9} strokeLinejoin="round" />}
      <rect x={x} y={base - h} width={w} height={h} fill={c} stroke={INK} strokeWidth={9} />
      {roof === 'flat' && <rect x={x - 12} y={base - h - 24} width={w + 24} height={28} fill={INK} />}
      {[0, 1].map((i) => <rect key={i} x={x + 24 + i * (w - 48 - 70) } y={base - h + 50} width={70} height={70} fill="#BFE3FF" stroke={INK} strokeWidth={7} />)}
      <rect x={x + w * door - 40} y={base - 150} width={80} height={150} fill={ROCK2} stroke={INK} strokeWidth={8} />
      {sign && <g><rect x={x + 20} y={base - h + 150} width={w - 40} height={56} rx={10} fill={CREAM} stroke={INK} strokeWidth={6} />
        <text x={x + w / 2} y={base - h + 190} textAnchor="middle" fontFamily="B8" fontSize={36} fill={INK}>{sign}</text></g>}
    </g>
  );
};

const Baarle: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [40, 150], [0, 1], {...clamp, easing: ease});
  const b = (at: number) => sp(f, at, 12);
  return (
    <AbsoluteFill>
      <Counter n={3} of={N5} color={YEL} />
      <Pill text="baarle" x={540} y={260} at={4} bg={YEL} color={INK} size={58} />
      {svg(<>
        <rect x={0} y={1060} width={1080} height={200} fill="#5A5F73" stroke={INK} strokeWidth={8} />
        <g transform={`translate(0 ${(1 - b(10)) * 600})`}><Building x={60} w={280} h={420} c="#7FB2FF" sign="SHOP" door={0.62} /></g>
        <g transform={`translate(0 ${(1 - b(18)) * 600})`}><Building x={400} w={280} h={360} c={TEAL} sign="CAFE" door={0.3} /></g>
        <g transform={`translate(0 ${(1 - b(26)) * 600})`}><Building x={740} w={280} h={330} c={CREAM} roof="peak" door={0.5} /></g>
        {/* the border: a row of white crosses on the ground, then straight through each building */}
        <path d="M 120 1240 L 230 1060 L 230 560 M 230 1060 L 560 1060 L 560 650 M 560 1060 L 880 1060 L 880 660" fill="none" stroke="#fff" strokeWidth={12} strokeDasharray="26 18"
          pathLength={1000} strokeDashoffset={(1 - line) * 1000} strokeLinecap="round" />
      </>)}
      <Tag t="BELGIUM" x={250} y={430} at={120} bg={BEY} />
      <Tag t="NETHERLANDS" x={780} y={430} at={130} bg={NLO} />
      {['🛍️', '☕', '🛏️'].map((ic, i) => {
        const s = sp(f, 130 + i * 30, 9);
        return <div key={i} style={{position: 'absolute', left: [200, 530, 850][i] - 45, top: 1110, fontSize: 90, transform: `scale(${s})`}}>{ic}</div>;
      })}
    </AbsoluteFill>
  );
};

const Door: React.FC = () => {
  const f = useCurrentFrame();
  // house: door on the left, window on the right. Border moves across the door (survey), then door & window swap.
  const survey = interpolate(f, [150, 185], [0, 1], {...clamp, easing: ease});
  const swap = interpolate(f, [205, 240], [0, 1], {...clamp, easing: ease});
  const borderX = 750 - survey * 210; // Belgium is left of the line. Starts right of the door (door in BE), survey moves it left of the door (NL)
  const doorX = 660 - swap * 240, winX = 420 + swap * 240; // swap puts the door back on the Belgian side
  const country = f < 185 ? 'BELGIUM' : f < 235 ? 'NETHERLANDS' : 'BELGIUM';
  const flash = sp(f, f < 185 ? 30 : f < 235 ? 185 : 235, 9);
  return (
    <AbsoluteFill>
      <Slam words={['FRONT', 'DOOR', 'RULE']} at={6} y={150} size={110} gap={8} />
      {svg(<>
        <rect x={0} y={1080} width={1080} height={180} fill="#5A5F73" />
        <path d="M 230 640 L 540 400 L 850 640 Z" fill={RED} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
        <rect x={270} y={630} width={540} height={450} fill={CREAM} stroke={INK} strokeWidth={10} />
        {/* front door */}
        <g transform={`translate(${doorX} 0)`}>
          <rect x={-60} y={880} width={120} height={200} fill={ROCK2} stroke={INK} strokeWidth={9} />
          <circle cx={36} cy={985} r={9} fill={YEL} stroke={INK} strokeWidth={4} />
        </g>
        {/* window */}
        <g transform={`translate(${winX} 0)`}>
          <rect x={-65} y={880} width={130} height={110} fill="#BFE3FF" stroke={INK} strokeWidth={9} />
          <path d="M 0 880 L 0 990 M -65 935 L 65 935" stroke={INK} strokeWidth={7} />
        </g>
        <rect x={380} y={700} width={110} height={100} fill="#BFE3FF" stroke={INK} strokeWidth={8} />
        <rect x={590} y={700} width={110} height={100} fill="#BFE3FF" stroke={INK} strokeWidth={8} />
        {/* border line */}
        <path d={`M ${borderX} 380 L ${borderX} 1250`} stroke={NLO} strokeWidth={12} strokeDasharray="30 18" opacity={f > 60 ? 1 : 0} />
        {f > 60 && <g opacity={interpolate(f, [60, 75], [0, 1], clamp)}>
          <text x={borderX - 24} y={1150} textAnchor="end" fontFamily="B8" fontSize={44} fill={BEY}>BE</text>
          <text x={borderX + 24} y={1150} fontFamily="B8" fontSize={44} fill={NLO}>NL</text>
        </g>}
        {f > 145 && f < 200 && <text x={borderX - 24} y={1230} textAnchor="end" fontFamily="B8" fontSize={40} fill={YEL}>← new survey</text>}
      </>)}
      <div style={{position: 'absolute', top: 1290, width: '100%', textAlign: 'center'}}>
        <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 64, color: INK, background: country === 'BELGIUM' ? BEY : NLO, padding: '6px 40px', borderRadius: 999, boxShadow: OUT,
          transform: `scale(${0.7 + 0.3 * flash})`}}>🚪 = {country}</span>
      </div>
      {f > 200 && <Pill text="swap!" x={540} y={1180} at={205} bg={PINK} size={50} />}
      <Huh mood={f > 235 ? 'laughing' : 'thinking'} x={950} y={420} h={200} at={20} flip />
    </AbsoluteFill>
  );
};

const Clock: React.FC<{x: number; y: number; speed: number; label: string; c: string; offset?: number}> = ({x, y, speed, label, c, offset = 0}) => {
  const f = useCurrentFrame();
  const a = f * speed;
  return (
    <g transform={`translate(${x} ${y})`}>
      <circle r={95} fill={CREAM} stroke={INK} strokeWidth={10} />
      {Array.from({length: 12}).map((_, i) => <circle key={i} cx={Math.cos((i / 12) * Math.PI * 2) * 74} cy={Math.sin((i / 12) * Math.PI * 2) * 74} r={6} fill={INK} />)}
      <path d={`M 0 0 L ${Math.sin(a / 12 + (offset * Math.PI) / 6) * 45} ${-Math.cos(a / 12 + (offset * Math.PI) / 6) * 45}`} stroke={INK} strokeWidth={12} strokeLinecap="round" />
      <path d={`M 0 0 L ${Math.sin(a) * 70} ${-Math.cos(a) * 70}`} stroke={c} strokeWidth={8} strokeLinecap="round" />
      <circle r={10} fill={INK} />
      <text y={150} textAnchor="middle" fontFamily="B8" fontSize={44} fill="#fff" stroke={INK} strokeWidth={8} paintOrder="stroke">{label}</text>
    </g>
  );
};

const Diomede: React.FC = () => {
  const f = useCurrentFrame();
  const big = sp(f, 30, 12), small = sp(f, 60, 12);
  const ruler = interpolate(f, [100, 140], [0, 1], {...clamp, easing: ease});
  const clocks = sp(f, 170, 10);
  return (
    <AbsoluteFill>
      <Counter n={4} of={N5} color={SKY} />
      <Pill text="the diomede islands" x={540} y={260} at={4} bg={SKY} color={INK} size={56} />
      {svg(<>
        <rect x={0} y={760} width={1080} height={500} fill={WATER} />
        <Waves y={1000} f={f} /><Waves y={1120} f={f + 50} /><Waves y={880} f={f + 25} />
        <g transform={`translate(300 820) scale(${big})`}><Island rx={220} ry={110} c={ROCK} c2={ROCK2} /></g>
        <g transform={`translate(820 840) scale(${small})`}><Island rx={130} ry={75} c={ROCK} c2={ROCK2} /></g>
        <path d="M 530 1010 L 700 1010" stroke={YEL} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - ruler} />
        <path d="M 530 990 L 530 1030 M 700 990 L 700 1030" stroke={YEL} strokeWidth={10} strokeLinecap="round" opacity={ruler} />
        <g opacity={clocks} transform={`translate(0 ${(1 - clocks) * 60})`}>
          <Clock x={300} y={470} speed={0.5} label="Sat" c={RED} offset={21} />
          <Clock x={820} y={470} speed={0.5} label="Fri" c={RED} />
        </g>
      </>)}
      <Tag t="RUSSIA" x={300} y={900} at={45} bg="#fff" size={40} />
      <Tag t="USA" x={820} y={900} at={75} bg="#fff" size={40} />
      {f > 110 && <Tag t="2.4 miles" x={615} y={1080} at={115} bg={YEL} size={44} />}
      {f > 195 && <div style={{position: 'absolute', top: 1170, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 195, 9)})`}}>
        <span style={{fontFamily: 'B8', fontSize: 110, color: YEL, textShadow: OUTL}}><Count to={21} at={195} len={35} /> hours</span>
      </div>}
      <Huh mood="shocked" x={110} y={1100} h={170} at={200} />
    </AbsoluteFill>
  );
};
const OUTL = `0 9px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}, 4px -4px 0 ${INK}, -4px -4px 0 ${INK}`;

const DateLine: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [8, 50], [0, 1], {...clamp, easing: ease});
  const look = interpolate(f, [170, 200], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      {svg(<>
        <rect x={0} y={700} width={1080} height={560} fill={WATER} />
        <Waves y={960} f={f} /><Waves y={1100} f={f + 40} />
        <g transform="translate(250 780)"><Island rx={200} ry={100} c={ROCK} c2={ROCK2} /></g>
        <g transform="translate(830 800)"><Island rx={130} ry={70} c={ROCK} c2={ROCK2} /></g>
        <path d="M 560 300 L 560 1250" stroke={YEL} strokeWidth={12} strokeDasharray="34 20" pathLength={1} strokeDashoffset={0} opacity={line} />
        <path d="M 560 300 L 560 1250" stroke={YEL} strokeWidth={12} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - line} opacity={0.25} />
      </>)}
      <Tag t="date line" x={560} y={250} at={30} bg={YEL} size={46} />
      {/* calendar cards */}
      {[{x: 250, t: 'TOMORROW', d: 'SAT', c: PINK, at: 80}, {x: 830, t: 'YESTERDAY', d: 'FRI', c: TEAL, at: 130}].map((k, i) => {
        const s = sp(f, k.at, 10);
        return (
          <div key={i} style={{position: 'absolute', left: k.x, top: 470, transform: `translate(-50%,-50%) scale(${s}) rotate(${(i ? 4 : -4) + Math.sin(f / 9 + i) * 2}deg)`, width: 330, background: CREAM, borderRadius: 26, boxShadow: OUT, border: `6px solid ${INK}`, overflow: 'hidden', textAlign: 'center'}}>
            <div style={{background: k.c, color: '#fff', fontFamily: 'B8', fontSize: 44, padding: '6px 0', textShadow: `0 4px 0 ${INK}`}}>{k.t}</div>
            <div style={{fontFamily: 'B8', fontSize: 92, color: INK, lineHeight: 1.2}}>{k.d}</div>
          </div>
        );
      })}
      {/* binoculars from Yesterday Island toward Tomorrow */}
      <div style={{position: 'absolute', left: 820 - look * 120, top: 650, fontSize: 110, transform: `scale(${look}) scaleX(-1)`}}>🔭</div>
      {f > 190 && <Slam words={['SEE', 'TOMORROW']} at={192} y={1180} size={104} gap={8} color={PINK} />}
    </AbsoluteFill>
  );
};

const Mountain: React.FC<{x: number; h: number; w: number; grow: number; snow?: boolean}> = ({x, h, w, grow, snow = true}) => {
  const base = 1180, top = base - h * grow;
  return (
    <g>
      <path d={`M ${x - w / 2} ${base} L ${x} ${top} L ${x + w / 2} ${base} Z`} fill={ROCK} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
      <path d={`M ${x} ${top} L ${x + w / 2} ${base} L ${x + w * 0.1} ${base} Z`} fill={ROCK2} />
      {snow && <path d={`M ${x - w * 0.12} ${top + h * grow * 0.22} L ${x} ${top} L ${x + w * 0.12} ${top + h * grow * 0.22} L ${x + w * 0.04} ${top + h * grow * 0.17} L ${x - w * 0.03} ${top + h * grow * 0.24} Z`} fill={SNOW} stroke={INK} strokeWidth={7} strokeLinejoin="round" />}
      <path d={`M ${x - w / 2} ${base} L ${x} ${top} L ${x + w / 2} ${base} Z`} fill="none" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    </g>
  );
};

const Chimborazo: React.FC = () => {
  const f = useCurrentFrame();
  const g1 = interpolate(f, [30, 75], [0, 1], {...clamp, easing: ease});
  const g2 = interpolate(f, [55, 100], [0, 1], {...clamp, easing: ease});
  const crown = interpolate(f, [150, 185], [0, 1], {...clamp, easing: ease});
  const scale = 0.075; // px per meter
  const evH = 8848 * scale, chH = 6268 * scale;
  const evTop = 1180 - evH, chTop = 1180 - chH;
  const cx = 330 + crown * (720 - 330), cy = evTop - 90 + crown * (chTop - evTop) - Math.sin(crown * Math.PI) * 220;
  return (
    <AbsoluteFill>
      <Counter n={5} of={N5} color={LEAF} />
      <Pill text="mount chimborazo" x={540} y={260} at={4} bg={LEAF} color={INK} size={56} />
      {svg(<>
        <rect x={0} y={1180} width={1080} height={80} fill={LEAF2} stroke={INK} strokeWidth={8} />
        <Mountain x={330} h={evH} w={520} grow={g1} />
        <Mountain x={760} h={chH} w={460} grow={g2} />
      </>)}
      {f > 70 && <div style={{position: 'absolute', left: 120, top: 1270, fontFamily: 'B8', fontSize: 46, color: '#fff', textShadow: OUTL}}>Everest <Count to={8848} at={70} len={40} /> m</div>}
      {f > 95 && <div style={{position: 'absolute', left: 600, top: 1270, fontFamily: 'B8', fontSize: 46, color: YEL, textShadow: OUTL}}>Chimborazo <Count to={6268} at={95} len={40} /> m</div>}
      {f > 100 && <div style={{position: 'absolute', left: cx - 60, top: cy - 30, fontSize: 110, transform: `rotate(${crown * 360}deg)`}}>👑</div>}
      {f > 185 && <Pill text="farthest from Earth's center" x={500} y={385} at={188} bg={YEL} color={INK} size={44} />}
      <Huh mood={f > 170 ? 'shocked' : 'curious'} x={940} y={320} h={180} at={20} flip />
    </AbsoluteFill>
  );
};

const Bulge: React.FC = () => {
  const f = useCurrentFrame();
  const squash = interpolate(f, [30, 90], [0, 1], {...clamp, easing: ease});
  const lines = interpolate(f, [140, 190], [0, 1], {...clamp, easing: ease});
  const R = 330, rx = R * (1 + 0.16 * squash), ry = R * (1 - 0.1 * squash);
  const cx = 540, cy = 790;
  const spin = (f * 3) % 120;
  // Chimborazo on the equator (right), Everest up at ~28 degrees north (top-right)
  const evA = (-35 * Math.PI) / 180;
  const ev = {x: cx + Math.cos(evA) * rx, y: cy + Math.sin(evA) * ry};
  const ch = {x: cx + rx, y: cy};
  return (
    <AbsoluteFill>
      <Slam words={['THE', 'BULGE']} at={4} y={150} size={130} gap={9} />
      {svg(<>
        <defs><clipPath id="earth"><ellipse cx={cx} cy={cy} rx={rx} ry={ry} /></clipPath></defs>
        <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={WATER2} stroke={INK} strokeWidth={12} />
        <g clipPath="url(#earth)">
          {[-1, 0, 1, 2, 3].map((k) => {
            const x = cx - rx + ((k * 120 + spin) % 600) * (2 * rx / 600) ;
            return <path key={k} d={`M ${cx} ${cy - ry} Q ${x + (x - cx) * 0.3} ${cy} ${cx} ${cy + ry}`} fill="none" stroke="#ffffff55" strokeWidth={6} />;
          })}
          <path d={`M ${cx - 220} ${cy - 160} q 90 -60 170 10 q 40 80 -40 120 q -110 20 -130 -130 Z`} fill={LEAF} stroke={INK} strokeWidth={7} transform={`translate(${(spin / 120) * 40} 0)`} />
          <path d={`M ${cx + 40} ${cy + 60} q 120 -40 180 40 q 0 110 -90 130 q -90 -30 -90 -170 Z`} fill={LEAF} stroke={INK} strokeWidth={7} transform={`translate(${(spin / 120) * 40} 0)`} />
        </g>
        <path d={`M ${cx - rx} ${cy} L ${cx + rx} ${cy}`} stroke={YEL} strokeWidth={7} strokeDasharray="20 14" />
        {/* spin arrow */}
        <path d={`M ${cx - 200} ${cy - ry - 50} Q ${cx} ${cy - ry - 120} ${cx + 200} ${cy - ry - 50}`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
        <path d={`M ${cx + 200} ${cy - ry - 50} l -50 -8 m 50 8 l -22 -44`} fill="none" stroke="#fff" strokeWidth={12} strokeLinecap="round" />
        {/* squeeze arrows */}
        <g opacity={squash}>
          <path d={`M ${cx} ${cy - ry - 10} l 0 70 m -25 -30 l 25 30 l 25 -30`} fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" transform={`translate(0 ${-60})`} />
          <path d={`M ${cx + rx + 10} ${cy - 150} l 60 0 m -30 -25 l 30 25 l -30 25`} fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" />
          <path d={`M ${cx - rx - 10} ${cy - 150} l -60 0 m 30 -25 l -30 25 l 30 25`} fill="none" stroke={PINK} strokeWidth={10} strokeLinecap="round" />
        </g>
        {/* peaks */}
        <path d={`M ${ch.x - 6} ${ch.y - 40} L ${ch.x + 70} ${ch.y} L ${ch.x - 6} ${ch.y + 40} Z`} fill={ROCK} stroke={INK} strokeWidth={7} opacity={interpolate(f, [100, 115], [0, 1], clamp)} />
        <g transform={`translate(${ev.x} ${ev.y}) rotate(-35)`} opacity={interpolate(f, [110, 125], [0, 1], clamp)}>
          <path d="M -6 -40 L 60 0 L -6 40 Z" fill={ROCK} stroke={INK} strokeWidth={7} />
        </g>
        {/* distance lines from the centre */}
        <path d={`M ${cx} ${cy} L ${ch.x + 70} ${ch.y}`} stroke={YEL} strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lines} />
        <path d={`M ${cx} ${cy} L ${ev.x + Math.cos(evA) * 60} ${ev.y + Math.sin(evA) * 60}`} stroke="#fff" strokeWidth={10} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lines} />
        <circle cx={cx} cy={cy} r={14} fill={INK} stroke="#fff" strokeWidth={5} opacity={lines} />
      </>)}
      <Tag t="equator" x={250} y={cy + 40} at={60} bg={YEL} size={36} />
      {f > 110 && <Tag t="Everest" x={ev.x - 40} y={ev.y - 90} at={115} bg="#fff" size={36} />}
      {f > 100 && <Tag t="Chimborazo" x={ch.x - 60} y={ch.y + 90} at={105} bg={YEL} size={36} />}
      {f > 195 && <div style={{position: 'absolute', top: 1210, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 195, 9)})`}}>
        <span style={{fontFamily: 'B8', fontSize: 96, color: YEL, textShadow: OUTL}}>+<Count to={2072} at={195} len={35} /> m farther</span>
      </div>}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: SKY}, pheasant: {C: Pheasant, hue: TEAL}, birtawil: {C: BirTawil, hue: ORG}, baarle: {C: Baarle, hue: YEL},
  door: {C: Door, hue: PINK}, diomede: {C: Diomede, hue: SKY}, dateline: {C: DateLine, hue: PURPLE}, chimborazo: {C: Chimborazo, hue: LEAF},
  bulge: {C: Bulge, hue: ORG}, cta: {C: CTA, hue: PINK},
};
