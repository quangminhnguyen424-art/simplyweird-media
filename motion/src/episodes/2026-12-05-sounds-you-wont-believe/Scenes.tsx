import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '5 sounds you won’t believe are real';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`, OUTL = `0 7px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}, 4px -4px 0 ${INK}, -4px -4px 0 ${INK}`;
const PURPLE = '#9b5cff', LEAF = '#3BB273', LEAF2 = '#2A8A57', SAND = '#E9C27A', SAND2 = '#C99A4F', ICE = '#CFE9FF', ICE2 = '#9CCBF2',
  WATER = '#2F6FC9', WATER2 = '#4B8BE0', BROWN = '#8A5A3B', BROWN2 = '#6B432B', SHRIMP = '#FF7A59', SHRIMP2 = '#E0563A';

const N5 = 5;
const svg = (children: React.ReactNode) => <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>{children}</svg>;
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lerp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {...clamp, easing: ease});

const Tag: React.FC<{t: string; x: number; y: number; at: number; bg?: string; color?: string; size?: number}> = ({t, x, y, at, bg = '#fff', color = INK, size = 44}) => (
  <Pill text={t} x={x} y={y} at={at} bg={bg} color={color} size={size} />
);

const Bubble: React.FC<{t: string; x: number; y: number; at: number; bg?: string; size?: number; tail?: 'left' | 'right'}> = ({t, x, y, at, bg = CREAM, size = 50, tail = 'left'}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 10);
  return (
    <div style={{position: 'absolute', left: x, top: y, transform: `translate(-50%,-50%) scale(${s}) rotate(${(1 - s) * 10}deg)`, background: bg, color: INK, fontFamily: 'B8', fontSize: size,
      padding: '14px 30px', borderRadius: 30, boxShadow: OUT, whiteSpace: 'nowrap', border: `6px solid ${INK}`}}>
      {t}
      <div style={{position: 'absolute', bottom: -30, [tail]: 50, width: 0, height: 0, borderLeft: '20px solid transparent', borderRight: '20px solid transparent', borderTop: `30px solid ${INK}`}} />
    </div>
  );
};

/** Squiggle wave packet path: centred at x, given length, wavelength and amplitude. */
const packet = (x: number, y: number, len: number, wl: number, amp: number, phase = 0) => {
  const pts: string[] = [];
  for (let i = 0; i <= 80; i++) {
    const t = i / 80; const px = x - len / 2 + t * len;
    const env = Math.sin(Math.PI * t);
    pts.push(`${i ? 'L' : 'M'} ${px.toFixed(1)} ${(y + Math.sin((px / wl) * Math.PI * 2 + phase) * amp * env).toFixed(1)}`);
  }
  return pts.join(' ');
};

/** Sound rings (arcs) radiating from a point. */
const Rings: React.FC<{x: number; y: number; f: number; at: number; color?: string; max?: number; n?: number; speed?: number; w?: number}> = ({x, y, f, at, color = YEL, max = 420, n = 4, speed = 1, w = 10}) => {
  if (f < at) return null;
  return (
    <g>
      {Array.from({length: n}).map((_, i) => {
        const t = (((f - at) * speed + (i * max) / n) % max) / max;
        return <circle key={i} cx={x} cy={y} r={40 + t * max} fill="none" stroke={color} strokeWidth={w} opacity={(1 - t) * 0.9} />;
      })}
    </g>
  );
};

/** Lyrebird: brown body, small head, big lyre tail with filaments. Origin at the feet. */
const LyreBird: React.FC<{f: number; s?: number; sing?: boolean}> = ({f, s = 1, sing}) => {
  const sway = Math.sin(f / 9) * 3;
  const beak = sing ? Math.abs(Math.sin(f / 3)) * 10 : 2;
  return (
    <g transform={`scale(${s})`}>
      {/* tail behind */}
      <g transform={`rotate(${sway} 0 -120)`}>
        {Array.from({length: 9}).map((_, i) => {
          const a = -40 + i * 10;
          return <path key={i} d={`M 0 -110 Q ${a * 3} -330 ${a * 4.2} -470`} fill="none" stroke="#F4E9D8" strokeWidth={6} strokeLinecap="round" opacity={0.9} />;
        })}
        <path d="M -10 -110 C -150 -200 -60 -330 -190 -460 C -210 -480 -240 -470 -230 -440" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M -10 -110 C -150 -200 -60 -330 -190 -460 C -210 -480 -240 -470 -230 -440" fill="none" stroke={ORG} strokeWidth={20} strokeLinecap="round" strokeDasharray="22 14" />
        <path d="M 10 -110 C 150 -200 60 -330 190 -460 C 210 -480 240 -470 230 -440" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" />
        <path d="M 10 -110 C 150 -200 60 -330 190 -460 C 210 -480 240 -470 230 -440" fill="none" stroke={ORG} strokeWidth={20} strokeLinecap="round" strokeDasharray="22 14" />
      </g>
      {/* legs */}
      <path d="M -20 -40 L -30 0 M 20 -40 L 30 0" stroke={INK} strokeWidth={10} strokeLinecap="round" />
      {/* body */}
      <ellipse cx={-10} cy={-90} rx={95} ry={65} fill={BROWN} stroke={INK} strokeWidth={9} />
      <path d="M -70 -95 Q -20 -60 40 -80" fill="none" stroke={BROWN2} strokeWidth={10} strokeLinecap="round" />
      {/* neck + head */}
      <path d="M -80 -120 Q -110 -170 -100 -200" stroke={INK} strokeWidth={50} strokeLinecap="round" fill="none" />
      <path d="M -80 -120 Q -110 -170 -100 -200" stroke={BROWN} strokeWidth={34} strokeLinecap="round" fill="none" />
      <circle cx={-110} cy={-215} r={38} fill={BROWN} stroke={INK} strokeWidth={9} />
      <circle cx={-122} cy={-222} r={9} fill={INK} /><circle cx={-125} cy={-225} r={3} fill="#fff" />
      <path d={`M -144 -218 L -186 -${210 - beak / 2} L -146 -206 Z`} fill={INK} />
      <path d={`M -146 -206 L -180 -${198 - beak} L -146 -200 Z`} fill={INK} opacity={sing ? 1 : 0} />
    </g>
  );
};

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const spk = sp(f, 10, 10);
  const pulse = 1 + Math.max(0, Math.sin(f / 4)) * 0.06;
  const icons = ['❄️', '🏜️', '🌊', '🦐', '🐦'];
  const stamp = sp(f, 165, 8);
  return (
    <AbsoluteFill>
      <Slam words={['REAL', 'OR', 'FAKE?']} at={4} y={150} size={140} gap={9} />
      {svg(<>
        <Rings x={540} y={640} f={f} at={20} color={PINK} max={380} n={4} speed={2.2} />
        <g transform={`translate(540 640) scale(${spk * pulse})`}>
          <path d="M -150 -60 L -70 -60 L 30 -150 L 30 150 L -70 60 L -150 60 Z" fill={CREAM} stroke={INK} strokeWidth={12} strokeLinejoin="round" />
          <path d="M 70 -70 Q 110 0 70 70" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <path d="M 110 -120 Q 180 0 110 120" fill="none" stroke={INK} strokeWidth={14} strokeLinecap="round" />
        </g>
      </>)}
      <div style={{position: 'absolute', top: 960, width: '100%', display: 'flex', justifyContent: 'center', gap: 22}}>
        {icons.map((ic, i) => {
          const s = sp(f, 100 + i * 9, 9);
          return (
            <div key={i} style={{width: 160, height: 160, borderRadius: 32, background: CREAM, boxShadow: OUT, border: `6px solid ${INK}`, display: 'flex', alignItems: 'center', justifyContent: 'center',
              fontSize: 92, transform: `scale(${s}) rotate(${(1 - s) * 20 + Math.sin(f / 8 + i) * 3}deg)`}}>{ic}</div>
          );
        })}
      </div>
      {f > 160 && <div style={{position: 'absolute', top: 1210, width: '100%', textAlign: 'center', transform: `scale(${2 - stamp}) rotate(-6deg)`, opacity: Math.min(1, stamp * 2)}}>
        <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 92, color: YEL, border: `10px solid ${YEL}`, borderRadius: 26, padding: '0 34px', background: '#14142Bcc'}}>ALL REAL</span>
      </div>}
      <Huh mood="shocked" x={130} y={360} h={200} at={30} />
    </AbsoluteFill>
  );
};

const IceScene: React.FC = () => {
  const f = useCurrentFrame();
  // stone flies 75..130, lands at (560, 860)
  const t = lerp(f, 75, 130);
  const sx = 140 + t * 420, sy = 420 + t * 440 - Math.sin(t * Math.PI) * 220;
  const landed = f >= 130;
  const pews = [{at: 150, x: 300, y: 560, r: -14, c: PINK}, {at: 172, x: 780, y: 520, r: 10, c: TEAL}, {at: 196, x: 540, y: 420, r: -4, c: YEL}];
  return (
    <AbsoluteFill>
      <Counter n={1} of={N5} color={SKY} />
      <Tag t="frozen lake" x={540} y={260} at={4} bg={SKY} color={INK} size={58} />
      {svg(<>
        {/* far shore with pines */}
        <path d="M 0 640 Q 270 600 540 630 Q 810 660 1080 620 L 1080 760 L 0 760 Z" fill="#E8F3FC" stroke={INK} strokeWidth={9} />
        {[110, 230, 820, 950].map((x, i) => (
          <path key={i} d={`M ${x} ${520 + (i % 2) * 20} L ${x - 50} ${650} L ${x + 50} ${650} Z`} fill={LEAF2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        ))}
        {/* ice sheet */}
        <ellipse cx={540} cy={900} rx={500} ry={230} fill={ICE} stroke={INK} strokeWidth={11} />
        <ellipse cx={540} cy={900} rx={380} ry={150} fill="none" stroke="#ffffff" strokeWidth={8} opacity={0.7} />
        <path d="M 250 880 L 330 860 L 360 900 M 700 980 L 760 940 L 840 960" stroke={ICE2} strokeWidth={7} fill="none" strokeLinecap="round" />
        {landed && <g>
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
            const a = (i / 8) * Math.PI * 2; const p = lerp(f, 130 + (i % 3) * 4, 150 + (i % 3) * 4);
            return <path key={i} d={`M 560 860 L ${560 + Math.cos(a) * 420 * p} ${860 + Math.sin(a) * 140 * p}`} stroke={[PINK, TEAL, YEL][i % 3]} strokeWidth={9} strokeLinecap="round" opacity={1 - lerp(f, 200, 236) * 0.6} />;
          })}
        </g>}
        {/* stone */}
        <ellipse cx={sx} cy={sy} rx={34} ry={24} fill="#8C8C9E" stroke={INK} strokeWidth={8} opacity={f > 70 ? 1 : 0} />
      </>)}
      {pews.map((p, i) => {
        const s = sp(f, p.at, 8);
        const shoot = lerp(f, p.at, p.at + 30);
        return f >= p.at ? (
          <div key={i} style={{position: 'absolute', left: p.x, top: p.y - shoot * 40, transform: `translate(-50%,-50%) scale(${s}) rotate(${p.r}deg)`, fontFamily: 'B8', fontSize: 120, color: p.c, textShadow: OUTL}}>PEW!</div>
        ) : null;
      })}
      {f > 92 && f < 150 && <Tag t="skip!" x={300} y={480} at={92} bg={YEL} size={46} />}
    </AbsoluteFill>
  );
};

const IceWhy: React.FC = () => {
  const f = useCurrentFrame();
  const wob = f < 75 ? 1 : 0.4;
  const sheet = (() => {
    const pts: string[] = [];
    for (let i = 0; i <= 60; i++) { const x = 60 + i * 16; pts.push(`${i ? 'L' : 'M'} ${x} ${520 + Math.sin(x / 70 - f / 3) * 26 * wob}`); }
    for (let i = 60; i >= 0; i--) { const x = 60 + i * 16; pts.push(`L ${x} ${600 + Math.sin(x / 70 - f / 3) * 26 * wob}`); }
    return pts.join(' ') + ' Z';
  })();
  const hx = 160 + Math.max(0, f - 75) * 8.5, lx = 160 + Math.max(0, f - 75) * 3.6;
  const hit = hx >= 860;
  const chart = lerp(f, 150, 200);
  return (
    <AbsoluteFill>
      <Tag t="why it goes pew" x={540} y={180} at={4} bg={TEAL} color={INK} size={54} />
      {svg(<>
        <path d={sheet} fill={ICE} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <text x={540} y={470} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff" opacity={lerp(f, 15, 30)}>ice = drum skin</text>
        {/* high and low wave packets racing */}
        {f > 75 && <path d={packet(Math.min(hx, 860), 760, 220, 22, 42, -f)} fill="none" stroke={YEL} strokeWidth={10} strokeLinecap="round" />}
        {f > 75 && <path d={packet(Math.min(lx, 860), 940, 260, 90, 50, -f / 3)} fill="none" stroke={PINK} strokeWidth={12} strokeLinecap="round" />}
        <line x1={60} y1={850} x2={900} y2={850} stroke="#ffffff33" strokeWidth={4} strokeDasharray="14 14" />
        {/* ear */}
        <g transform="translate(965 850)">
          <path d="M -40 -110 C 60 -150 90 -10 30 30 C 0 50 10 100 -30 110 C -60 115 -70 80 -50 70" fill={CREAM} stroke={INK} strokeWidth={10} strokeLinecap="round" />
          <path d="M -10 -60 C 30 -70 40 -10 10 10" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>
        {hit && <Rings x={940} y={760} f={f} at={150} color={YEL} max={90} n={2} speed={3} w={6} />}
        {/* pitch chart */}
        <g opacity={chart > 0 ? 1 : 0}>
          <rect x={180} y={1080} width={720} height={300} rx={30} fill="#ffffff14" stroke="#ffffff55" strokeWidth={4} />
          <text x={210} y={1130} fontFamily="B6" fontSize={34} fill="#ffffffaa">pitch</text>
          <Arrow d="M 260 1150 C 420 1170 520 1300 860 1340" color={YEL} progress={chart} w={14} />
        </g>
      </>)}
      {f > 80 && <Tag t="HIGH = fast" x={250} y={690} at={80} bg={YEL} size={40} />}
      {f > 90 && <Tag t="LOW = slow" x={250} y={1030} at={90} bg={PINK} color="#fff" size={40} />}
      {f > 175 && <div style={{position: 'absolute', left: 620, top: 1120, fontFamily: 'B8', fontSize: 76, color: '#fff', textShadow: OUTL, transform: `scale(${sp(f, 175, 9)})`}}>pew↘</div>}
      <Huh mood="explaining" x={950} y={240} h={180} at={20} flip />
    </AbsoluteFill>
  );
};

const Dunes: React.FC = () => {
  const f = useCurrentFrame();
  const slide = lerp(f, 50, 135);
  const px = 600 + slide * 330, py = 450 + slide * 560;
  const hum = f > 110;
  const shake = hum ? Math.sin(f * 2.2) * 3 : 0;
  return (
    <AbsoluteFill>
      <Counter n={2} of={N5} color={ORG} />
      <Tag t="singing dunes" x={540} y={260} at={4} bg={ORG} color={INK} size={58} />
      {svg(<>
        <circle cx={200} cy={460} r={70} fill={YEL} stroke={INK} strokeWidth={9} />
        {hum && <Rings x={560} y={760} f={f} at={110} color={YEL} max={480} n={5} speed={4} w={12} />}
        <g transform={`translate(${shake} 0)`}>
          <path d="M 0 1160 Q 260 640 600 440 L 1080 1160 Z" fill={SAND} stroke={INK} strokeWidth={11} strokeLinejoin="round" />
          <path d="M 600 440 L 1080 1160 L 840 1160 Z" fill={SAND2} opacity={0.7} />
          <path d="M 120 1040 Q 300 900 420 760" fill="none" stroke={SAND2} strokeWidth={10} strokeLinecap="round" />
          {/* sand avalanche trail */}
          {f > 55 && Array.from({length: 16}).map((_, i) => {
            const k = Math.max(0, slide - i * 0.04);
            const x = 600 + k * 330 + Math.sin(i * 7 + f / 3) * 18, y = 450 + k * 560 - 10 + Math.cos(i * 5) * 10;
            return <circle key={i} cx={x} cy={y} r={6 + (i % 4) * 2} fill={SAND2} stroke={INK} strokeWidth={3} opacity={k > 0 ? 0.9 : 0} />;
          })}
          {/* slider on a board */}
          <g transform={`translate(${px} ${py}) rotate(56)`}>
            <rect x={-60} y={-8} width={120} height={16} rx={8} fill={PINK} stroke={INK} strokeWidth={6} />
            <path d="M -10 -8 L -24 -70 M 10 -8 L -4 -60" stroke={INK} strokeWidth={10} strokeLinecap="round" />
            <rect x={-44} y={-130} width={44} height={70} rx={18} fill={TEAL} stroke={INK} strokeWidth={7} />
            <circle cx={-22} cy={-160} r={26} fill={CREAM} stroke={INK} strokeWidth={7} />
          </g>
        </g>
      </>)}
      {hum && <div style={{position: 'absolute', top: 1230, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 110, color: YEL, textShadow: OUTL,
        transform: `scale(${sp(f, 110, 9)}) translate(${Math.sin(f * 2.4) * 5}px, ${Math.cos(f * 2.1) * 4}px)`}}>MMMMMMM</div>}
      {f > 145 && <Tag t="70–105 Hz" x={850} y={420} at={145} bg="#fff" size={50} />}
    </AbsoluteFill>
  );
};

const Bloop: React.FC = () => {
  const f = useCurrentFrame();
  const mics = [{x: 200, y: 560}, {x: 880, y: 520}, {x: 560, y: 820}];
  const dist = lerp(f, 95, 140);
  const ringAt = 170;
  const r = Math.max(0, (f - ringAt) * 14);
  const src = {x: 540, y: 1340};
  return (
    <AbsoluteFill>
      <Counter n={3} of={N5} color={SKY} />
      <Slam words={['THE', 'BLOOP']} at={4} y={215} size={120} gap={8} />
      {svg(<>
        <rect x={40} y={400} width={1000} height={980} rx={40} fill={WATER} stroke={INK} strokeWidth={10} />
        {[480, 620, 760, 900, 1040, 1180].map((y, i) => (
          <path key={i} d={`M ${80 + ((f * 1.5 + i * 40) % 120)} ${y} q 30 -14 60 0 M ${400 + ((f * 1.5 + i * 60) % 120)} ${y + 30} q 30 -14 60 0 M ${740 + ((f + i * 30) % 120)} ${y} q 30 -14 60 0`} stroke={WATER2} strokeWidth={7} fill="none" strokeLinecap="round" />
        ))}
        {/* distance line */}
        <path d={`M ${mics[0].x} ${mics[0].y} L ${mics[0].x + (mics[1].x - mics[0].x) * dist} ${mics[0].y + (mics[1].y - mics[0].y) * dist}`} stroke={YEL} strokeWidth={8} strokeDasharray="22 14" strokeLinecap="round" />
        {/* giant ring */}
        <g clipPath="url(#oc)">
          <defs><clipPath id="oc"><rect x={40} y={400} width={1000} height={980} rx={40} /></clipPath></defs>
          {f > ringAt && [0, 60, 120].map((d, i) => <circle key={i} cx={src.x} cy={src.y} r={Math.max(0, r - d)} fill="none" stroke="#fff" strokeWidth={14 - i * 3} opacity={0.85 - i * 0.2} />)}
        </g>
        {mics.map((m, i) => {
          const s = sp(f, 60 + i * 10, 9);
          const reached = Math.hypot(m.x - src.x, m.y - src.y) < r;
          return (
            <g key={i} transform={`translate(${m.x} ${m.y}) scale(${s})`}>
              <line x1={0} y1={-90} x2={0} y2={-30} stroke={INK} strokeWidth={6} />
              <rect x={-24} y={-34} width={48} height={70} rx={22} fill={reached ? YEL : '#D9DEE8'} stroke={INK} strokeWidth={7} />
              {reached && <text x={40} y={-30} fontFamily="B8" fontSize={70} fill={YEL} stroke={INK} strokeWidth={4}>!</text>}
            </g>
          );
        })}
      </>)}
      {f > 50 && <Tag t="1997" x={190} y={450} at={50} bg={PINK} color="#fff" size={52} />}
      {f > 120 && <div style={{position: 'absolute', left: 540, top: 450, transform: `translate(-50%,-50%) scale(${sp(f, 120, 9)})`, fontFamily: 'B8', fontSize: 56, color: YEL, textShadow: OUTL, whiteSpace: 'nowrap'}}>
        <Count to={2000} at={120} len={30} />+ miles</div>}
      {f > 200 && <div style={{position: 'absolute', top: 1060, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 120, color: '#fff', textShadow: OUTL, transform: `scale(${sp(f, 200, 8)})`}}>???</div>}
    </AbsoluteFill>
  );
};

const BloopWhy: React.FC = () => {
  const f = useCurrentFrame();
  const mon = sp(f, 2, 10);
  const sink = lerp(f, 50, 72);
  const x = lerp(f, 28, 36);
  const glac = sp(f, 56, 12);
  const crack = lerp(f, 100, 128);
  const fall = lerp(f, 128, 170);
  const splash = f > 160;
  return (
    <AbsoluteFill>
      {f < 72 && svg(<g transform={`translate(540 ${700 + sink * 700}) scale(${mon})`} opacity={1 - sink}>
        {[-150, -70, 10, 90, 170].map((tx, i) => (
          <path key={i} d={`M ${tx * 0.7} 60 Q ${tx} 160 ${tx * 1.2 + Math.sin(f / 5 + i) * 20} 240`} stroke={PURPLE} strokeWidth={34} strokeLinecap="round" fill="none" />
        ))}
        <ellipse cx={0} cy={0} rx={200} ry={150} fill={PURPLE} stroke={INK} strokeWidth={10} />
        <circle cx={-70} cy={-20} r={40} fill="#fff" stroke={INK} strokeWidth={8} /><circle cx={70} cy={-20} r={40} fill="#fff" stroke={INK} strokeWidth={8} />
        <circle cx={-62} cy={-12} r={16} fill={INK} /><circle cx={78} cy={-12} r={16} fill={INK} />
        <path d="M -60 60 Q 0 90 60 60" stroke={INK} strokeWidth={9} fill="none" strokeLinecap="round" />
        <g opacity={x}>
          <path d="M -230 -200 L 230 200 M 230 -200 L -230 200" stroke={RED} strokeWidth={40} strokeLinecap="round" />
        </g>
      </g>)}
      {f < 54 && <Tag t="sea monster?" x={540} y={330} at={2} bg={PURPLE} color="#fff" size={56} />}
      {f >= 54 && <Slam words={['ICE', 'QUAKE']} at={56} y={200} size={140} gap={8} />}
      {f >= 56 && svg(<g transform={`translate(0 ${(1 - glac) * 500})`}>
        <rect x={0} y={900} width={1080} height={520} fill={WATER} />
        {[960, 1060, 1160].map((y, i) => <path key={i} d={`M ${(f * 2 + i * 50) % 140 - 140} ${y} ${Array.from({length: 10}).map((_, k) => `q 35 -16 70 0`).join(' ')}`} transform={`translate(${k0(i)} 0)`} stroke={WATER2} strokeWidth={7} fill="none" />)}
        {/* glacier */}
        <path d="M 0 560 L 520 600 L 560 900 L 560 1000 L 0 1000 Z" fill="#F4F9FF" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
        <path d="M 60 680 L 200 700 M 120 800 L 330 820" stroke={ICE2} strokeWidth={8} strokeLinecap="round" />
        {/* iceberg breaking off */}
        <g transform={`translate(${560 + fall * 150} ${600 + fall * 260}) rotate(${fall * 28})`}>
          <path d="M 0 0 L 230 30 L 250 300 L 0 300 Z" fill="#E6F2FF" stroke={INK} strokeWidth={11} strokeLinejoin="round" />
          <path d="M 60 80 L 170 100" stroke={ICE2} strokeWidth={8} strokeLinecap="round" />
        </g>
        <Arrow d="M 560 600 L 540 700 L 575 780 L 548 880 L 565 960" color={RED} progress={crack} w={12} />
        {splash && Array.from({length: 10}).map((_, i) => {
          const p = lerp(f, 160, 190);
          return <circle key={i} cx={760 + (i - 5) * 30 * (0.5 + p)} cy={900 - Math.sin((i / 9) * Math.PI) * 160 * p + p * p * 80} r={14} fill="#fff" stroke={INK} strokeWidth={4} opacity={1 - p * 0.5} />;
        })}
      </g>)}
      {f > 150 && <Tag t="Antarctica" x={250} y={520} at={150} bg="#fff" size={50} />}
    </AbsoluteFill>
  );
};
const k0 = (i: number) => (i % 2) * 40;

const Shrimp: React.FC = () => {
  const f = useCurrentFrame();
  const snap = lerp(f, 92, 100); // 0 open -> 1 closed
  const jet = lerp(f, 100, 122);
  const bub = f < 112 ? 0 : f < 160 ? lerp(f, 112, 150) : 1 - lerp(f, 160, 168);
  const pop = f >= 166;
  const shake = f >= 166 && f < 180 ? Math.sin(f * 4) * 10 : 0;
  return (
    <AbsoluteFill style={{transform: `translate(${shake}px, 0)`}}>
      <Counter n={4} of={N5} color={PINK} />
      <Tag t="pistol shrimp" x={540} y={260} at={4} bg={PINK} color="#fff" size={58} />
      {svg(<>
        <g transform={`translate(425 760) scale(${0.85 * sp(f, 10, 12)})`}>
          {/* antennae */}
          <path d={`M -120 -40 Q -60 -260 ${120 + Math.sin(f / 6) * 20} -330`} stroke={INK} strokeWidth={6} fill="none" />
          <path d={`M -130 -30 Q -120 -240 ${-20 + Math.sin(f / 7) * 20} -340`} stroke={INK} strokeWidth={6} fill="none" />
          {/* tail fan */}
          <path d="M -330 60 L -430 -20 L -440 80 L -430 170 Z" fill={SHRIMP2} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
          {/* body segments */}
          {[0, 1, 2, 3].map((i) => (
            <ellipse key={i} cx={-290 + i * 70} cy={60 - i * 18} rx={62} ry={78 - i * 3} fill={i % 2 ? SHRIMP : SHRIMP2} stroke={INK} strokeWidth={9} />
          ))}
          <ellipse cx={-40} cy={0} rx={130} ry={95} fill={SHRIMP} stroke={INK} strokeWidth={9} />
          {/* legs */}
          {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${-120 + i * 45} 80 l ${-10 + Math.sin(f / 4 + i) * 8} 70`} stroke={INK} strokeWidth={8} strokeLinecap="round" />)}
          {/* eye */}
          <circle cx={-110} cy={-60} r={22} fill="#fff" stroke={INK} strokeWidth={7} /><circle cx={-104} cy={-58} r={10} fill={INK} />
          {/* big claw: palm + hinged finger */}
          <g transform="translate(90 10)">
            <path d="M 0 -20 Q 120 -90 260 -40 Q 300 40 240 80 Q 120 110 0 60 Z" fill={SHRIMP2} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            <g transform={`rotate(${-38 * (1 - snap)} 250 -30)`}>
              <path d="M 250 -30 Q 330 -70 380 -10 Q 340 0 260 10 Z" fill={SHRIMP} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
            </g>
          </g>
        </g>
        {/* water jet + bubble */}
        {jet > 0 && f < 170 && <path d={`M 800 760 L ${800 + jet * 130} 760`} stroke="#fff" strokeWidth={22} strokeLinecap="round" opacity={0.85} />}
        {bub > 0 && <circle cx={950} cy={760} r={bub * 85} fill="#ffffff33" stroke="#fff" strokeWidth={8} />}
        {pop && Array.from({length: 12}).map((_, i) => {
          const a = (i / 12) * Math.PI * 2, p = lerp(f, 166, 186);
          return <path key={i} d={`M ${950 + Math.cos(a) * 40} ${760 + Math.sin(a) * 40} L ${950 + Math.cos(a) * (60 + 120 * p)} ${760 + Math.sin(a) * (60 + 160 * p)}`} stroke={YEL} strokeWidth={12} strokeLinecap="round" opacity={1 - p * 0.6} />;
        })}
      </>)}
      {f > 92 && f < 135 && <div style={{position: 'absolute', left: 620, top: 560, fontFamily: 'B8', fontSize: 90, color: '#fff', textShadow: OUTL, transform: `scale(${sp(f, 92, 8)}) rotate(-8deg)`}}>SNAP!</div>}
      {f > 118 && f < 165 && <Tag t="bubble" x={920} y={610} at={118} bg="#fff" size={42} />}
      {pop && <div style={{position: 'absolute', top: 1130, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 150, color: YEL, textShadow: OUTL, transform: `scale(${sp(f, 166, 8)})`}}>
        <Count to={220} at={166} len={30} /> dB</div>}
      <Huh mood={pop ? 'shocked' : 'curious'} x={130} y={1000} h={170} at={30} />
    </AbsoluteFill>
  );
};

const Hot: React.FC = () => {
  const f = useCurrentFrame();
  const heat = lerp(f, 35, 105);
  const flash = f >= 112 ? Math.max(0, 1 - (f - 112) / 14) : 0;
  const glow = `rgb(${Math.round(120 + heat * 135)}, ${Math.round(190 + heat * 50)}, ${Math.round(255 - heat * 200)})`;
  return (
    <AbsoluteFill>
      <Tag t="0.0001 seconds" x={540} y={200} at={4} bg={YEL} size={56} />
      {svg(<>
        {/* bubble */}
        <g transform={`translate(260 700) scale(${sp(f, 8, 10) * (1 + Math.sin(f / 3) * 0.03)})`}>
          <circle r={150} fill={glow} opacity={0.35 + heat * 0.5} />
          <circle r={110} fill={glow} stroke={INK} strokeWidth={10} />
          <circle cx={-40} cy={-40} r={22} fill="#fff" opacity={0.8} />
        </g>
        {/* thermometer */}
        <g transform="translate(540 700)">
          <rect x={-30} y={-260} width={60} height={420} rx={30} fill={CREAM} stroke={INK} strokeWidth={9} />
          <circle cx={0} cy={190} r={60} fill={RED} stroke={INK} strokeWidth={9} />
          <rect x={-16} y={150 - heat * 380} width={32} height={40 + heat * 380} rx={16} fill={RED} />
        </g>
        <text x={665} y={720} fontFamily="B8" fontSize={110} fill="#fff" stroke={INK} strokeWidth={5} opacity={lerp(f, 70, 80)}>=</text>
        {/* sun */}
        <g transform={`translate(860 700) scale(${sp(f, 75, 10)}) rotate(${f})`}>
          {Array.from({length: 12}).map((_, i) => <path key={i} d="M 0 -150 L 18 -112 L -18 -112 Z" transform={`rotate(${i * 30})`} fill={ORG} stroke={INK} strokeWidth={5} />)}
          <circle r={100} fill={YEL} stroke={INK} strokeWidth={10} />
        </g>
      </>)}
      {f > 80 && <Tag t="sun's surface" x={860} y={960} at={80} bg={ORG} size={42} />}
      {f > 112 && <div style={{position: 'absolute', top: 1110, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 140, color: '#fff', textShadow: `${OUTL}, 0 0 50px ${YEL}`, transform: `scale(${sp(f, 112, 8)}) rotate(-5deg)`}}>FLASH!</div>}
      <AbsoluteFill style={{background: '#fffbe0', opacity: flash * 0.85}} />
    </AbsoluteFill>
  );
};

const Lyre: React.FC = () => {
  const f = useCurrentFrame();
  const ph = sp(f, 40, 12);
  const sing = f > 75 && f < 150;
  const twist = f > 150;
  return (
    <AbsoluteFill>
      <Counter n={5} of={N5} color={LEAF} />
      <Tag t="lyrebird" x={540} y={260} at={4} bg={LEAF} color="#fff" size={58} />
      {svg(<>
        {/* phone frame */}
        <g opacity={ph} transform={`translate(540 800) scale(${0.85 + 0.15 * ph}) translate(-540 -800)`}>
          <rect x={250} y={380} width={580} height={860} rx={60} fill="#1E1E3A" stroke={INK} strokeWidth={14} />
          <rect x={280} y={430} width={520} height={760} rx={30} fill="#2B5D3E" />
          <rect x={470} y={400} width={140} height={14} rx={7} fill="#44446a" />
          <rect x={300} y={1150} width={480 * Math.min(1, Math.max(0, (f - 40) / 120))} height={10} rx={5} fill={RED} />
        </g>
        <g transform="translate(560 1110)"><LyreBird f={f} s={1.05} sing={sing} /></g>
      </>)}
      {f > 80 && <Bubble t="VRRRRRR!" x={300} y={560} at={80} bg={YEL} size={52} tail="right" />}
      {f > 112 && <Bubble t="click-click" x={780} y={700} at={112} bg={CREAM} size={46} />}
      {twist && <div style={{position: 'absolute', top: 1240, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 152, 8)}) rotate(-4deg)`}}>
        <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 96, color: RED, border: `10px solid ${RED}`, borderRadius: 24, padding: '0 34px', background: '#14142Bdd'}}>BUT...</span>
      </div>}
      <Huh mood={twist ? 'thinking' : 'laughing'} x={950} y={1050} h={170} at={30} flip />
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const L = sp(f, 4, 11), R = sp(f, 108, 11);
  const myth = sp(f, 185, 8);
  const card = (x: number, s: number, bg: string): React.CSSProperties => ({position: 'absolute', left: x, top: 330, width: 470, height: 820, borderRadius: 40, background: bg, border: `8px solid ${INK}`, boxShadow: OUT,
    transform: `scale(${s})`, overflow: 'hidden'});
  return (
    <AbsoluteFill>
      <div style={card(50, L, '#3a3a5e')}>
        <div style={{position: 'absolute', top: 24, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: '#fff', textShadow: OUTL}}>ZOO / PARK</div>
        <svg width={470} height={820} style={{position: 'absolute'}}>
          <g transform="translate(250 700) scale(0.62)"><LyreBird f={f} sing={f < 105} /></g>
          {Array.from({length: 7}).map((_, i) => <rect key={i} x={20 + i * 70} y={120} width={16} height={700} fill="#9AA0B5" stroke={INK} strokeWidth={4} />)}
          <rect x={0} y={120} width={470} height={18} fill="#9AA0B5" stroke={INK} strokeWidth={4} />
        </svg>
      </div>
      <div style={card(560, R, '#2B5D3E')}>
        <div style={{position: 'absolute', top: 24, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 60, color: '#fff', textShadow: OUTL}}>WILD</div>
        <svg width={470} height={820} style={{position: 'absolute'}}>
          {[60, 400].map((x, i) => (
            <g key={i}><rect x={x - 14} y={400} width={28} height={420} fill={BROWN2} /><circle cx={x} cy={360} r={110} fill={LEAF} stroke={INK} strokeWidth={8} /></g>
          ))}
          <g transform="translate(250 760) scale(0.62)"><LyreBird f={f} sing={f > 130} /></g>
        </svg>
      </div>
      {f > 30 && f < 150 && <Bubble t="VRRR" x={300} y={560} at={30} bg={YEL} size={50} />}
      {f > 150 && <Bubble t="kookaburra!" x={800} y={560} at={150} bg={CREAM} size={46} tail="right" />}
      {f > 185 && <div style={{position: 'absolute', top: 1200, width: '100%', textAlign: 'center', transform: `scale(${2 - myth}) rotate(-5deg)`, opacity: Math.min(1, myth * 2)}}>
        <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 92, color: YEL, border: `10px solid ${YEL}`, borderRadius: 24, padding: '0 34px', background: '#14142Bdd', whiteSpace: 'nowrap'}}>MOSTLY A MYTH</span>
      </div>}
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: PINK}, ice: {C: IceScene, hue: SKY}, icewhy: {C: IceWhy, hue: TEAL}, dunes: {C: Dunes, hue: ORG},
  bloop: {C: Bloop, hue: SKY}, bloopwhy: {C: BloopWhy, hue: PURPLE}, shrimp: {C: Shrimp, hue: PINK}, hot: {C: Hot, hue: ORG},
  lyre: {C: Lyre, hue: LEAF}, twist: {C: Twist, hue: YEL}, cta: {C: CTA, hue: PINK},
};
