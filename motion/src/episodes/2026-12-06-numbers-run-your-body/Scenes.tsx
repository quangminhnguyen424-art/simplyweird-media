import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '6 numbers that secretly run your body';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`, OUTL = `0 7px 0 ${INK}, 4px 4px 0 ${INK}, -4px 4px 0 ${INK}, 4px -4px 0 ${INK}, -4px -4px 0 ${INK}`;
const PURPLE = '#9b5cff', GERM = '#5FD068', GERM2 = '#3A9E48', BLOOD = '#E8364F', BLOOD2 = '#B81F37', LUNG = '#FF8FA8', BONE = '#F4E9D8';
const N = 6;
const svg = (children: React.ReactNode) => <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>{children}</svg>;
const sp = (f: number, at: number, damping = 11) => spring({frame: f - at, fps: FPS, config: {damping}});
const lerp = (f: number, a: number, b: number, from = 0, to = 1) => interpolate(f, [a, b], [from, to], {...clamp, easing: ease});

const Big: React.FC<{children: React.ReactNode; y: number; at?: number; size?: number; color?: string}> = ({children, y, at = 0, size = 170, color = YEL}) => {
  const f = useCurrentFrame();
  const s = sp(f, at, 9);
  return (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, lineHeight: 1, textShadow: `${OUTL}, 0 0 40px ${PINK}55`,
      transform: `scale(${s})`}}>{children}</div>
  );
};

const Stamp: React.FC<{t: string; at: number; y: number; color?: string; size?: number; rot?: number}> = ({t, at, y, color = YEL, size = 88, rot = -6}) => {
  const f = useCurrentFrame();
  if (f < at) return null;
  const s = sp(f, at, 8);
  return (
    <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', transform: `scale(${2 - s}) rotate(${rot}deg)`, opacity: Math.min(1, s * 2)}}>
      <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: size, color, border: `10px solid ${color}`, borderRadius: 24, padding: '0 34px', background: '#14142Bdd', whiteSpace: 'nowrap'}}>{t}</span>
    </div>
  );
};

/** Red blood cell disc seen at an angle. */
const RBC: React.FC<{x: number; y: number; r?: number; rot?: number}> = ({x, y, r = 30, rot = 0}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    <ellipse rx={r} ry={r * 0.72} fill={BLOOD} stroke={INK} strokeWidth={5} />
    <ellipse rx={r * 0.45} ry={r * 0.28} fill={BLOOD2} />
  </g>
);

/** Rod-shaped bacterium with a wiggly tail. */
const Germ: React.FC<{x: number; y: number; rot: number; f: number; s?: number; c?: string}> = ({x, y, rot, f, s = 1, c = GERM}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <path d={`M 38 0 Q 55 ${Math.sin(f / 3) * 12} 70 0 Q 85 ${-Math.sin(f / 3) * 12} 100 0`} fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    <rect x={-45} y={-22} width={90} height={44} rx={22} fill={c} stroke={INK} strokeWidth={6} />
    <circle cx={-15} cy={-4} r={5} fill={GERM2} /><circle cx={10} cy={6} r={4} fill={GERM2} />
  </g>
);

/** One body cell: blob + nucleus. */
const Cell: React.FC<{x: number; y: number; r: number; s: number; c?: string}> = ({x, y, r, s, c = '#FFC8A8'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r} fill={c} stroke={INK} strokeWidth={5} />
    <circle cx={r * 0.15} cy={-r * 0.1} r={r * 0.35} fill={PURPLE} stroke={INK} strokeWidth={4} />
  </g>
);

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const chips = ['20,000', '180', '2M', '98.6', '30T', '40T'];
  const cols = [SKY, ORG, BLOOD, YEL, '#FFC8A8', GERM];
  const body = sp(f, 20, 10);
  const breathe = 1 + Math.sin(f / 9) * 0.02;
  return (
    <AbsoluteFill>
      <Slam words={['6', 'NUMBERS']} at={4} y={140} size={150} gap={8} />
      <Slam words={['RUNNING', 'YOU']} at={20} y={300} size={110} gap={8} />
      {svg(<>
        <g transform={`translate(540 860) scale(${body * breathe})`}>
          <circle cx={0} cy={-200} r={80} fill={CREAM} stroke={INK} strokeWidth={10} />
          <circle cx={-26} cy={-205} r={9} fill={INK} /><circle cx={26} cy={-205} r={9} fill={INK} />
          <path d="M -25 -170 Q 0 -150 25 -170" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
          <rect x={-120} y={-110} width={240} height={300} rx={90} fill={CREAM} stroke={INK} strokeWidth={10} />
          <path d={`M -115 -60 L -200 ${40 + Math.sin(f / 7) * 15}`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
          <path d={`M -115 -60 L -200 ${40 + Math.sin(f / 7) * 15}`} stroke={CREAM} strokeWidth={22} strokeLinecap="round" />
          <path d={`M 115 -60 L 200 ${40 - Math.sin(f / 7) * 15}`} stroke={INK} strokeWidth={36} strokeLinecap="round" />
          <path d={`M 115 -60 L 200 ${40 - Math.sin(f / 7) * 15}`} stroke={CREAM} strokeWidth={22} strokeLinecap="round" />
          <circle cx={0} cy={0} r={34} fill={PINK} stroke={INK} strokeWidth={6} transform={`scale(${1 + Math.max(0, Math.sin(f / 4)) * 0.15})`} />
        </g>
      </>)}
      {chips.map((c, i) => {
        const a = (i / chips.length) * Math.PI * 2 + f / 60 - Math.PI / 2;
        const s = sp(f, 45 + i * 10, 9);
        const last = i === 5 && f > 150;
        const pulse = last ? 1 + Math.abs(Math.sin(f / 5)) * 0.2 : 1;
        return (
          <div key={i} style={{position: 'absolute', left: 540 + Math.cos(a) * 360, top: 830 + Math.sin(a) * 330, transform: `translate(-50%,-50%) scale(${s * pulse})`,
            background: cols[i], color: INK, fontFamily: 'B8', fontSize: 58, padding: '6px 28px', borderRadius: 26, border: `6px solid ${INK}`, boxShadow: OUT, whiteSpace: 'nowrap'}}>
            {c}{last ? ' ?!' : ''}
          </div>
        );
      })}
      <Stamp t="NOBODY ASKED" at={88} y={1250} color={PINK} size={80} />
      <Huh mood="shocked" x={110} y={1080} h={170} at={30} />
    </AbsoluteFill>
  );
};

const Breath: React.FC = () => {
  const f = useCurrentFrame();
  const br = Math.sin(f / 11);
  const s = sp(f, 10, 10) * (1 + br * 0.08);
  const air = (f % 66) / 66;
  return (
    <AbsoluteFill>
      <Counter n={1} of={N} color={SKY} />
      <Big y={240} at={4}><Count to={20000} at={6} len={70} /></Big>
      <Pill text="breaths a day" x={540} y={470} at={30} bg={SKY} color={INK} size={52} />
      {svg(<>
        <g transform={`translate(540 900) scale(${s})`}>
          <rect x={-22} y={-330} width={44} height={170} rx={16} fill={BONE} stroke={INK} strokeWidth={8} />
          <path d="M 0 -170 L -60 -110 M 0 -170 L 60 -110" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d="M -30 -150 C -130 -170 -250 -40 -235 130 C -228 230 -120 250 -40 190 Z" fill={LUNG} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M 30 -150 C 130 -170 250 -40 235 130 C 228 230 120 250 40 190 Z" fill={LUNG} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <path d="M -60 -110 Q -120 -20 -110 80 M 60 -110 Q 120 -20 110 80" fill="none" stroke="#E0607E" strokeWidth={9} strokeLinecap="round" />
        </g>
        {[0, 1, 2].map((i) => {
          const t = (air + i / 3) % 1;
          const inhale = br > 0;
          const y = inhale ? 560 - 40 + t * 120 : 640 - t * 120;
          return <path key={i} d={`M ${500 + i * 40} ${y} q 10 -14 0 -28`} fill="none" stroke="#fff" strokeWidth={8} strokeLinecap="round" opacity={(1 - t) * 0.8} />;
        })}
      </>)}
      <Stamp t="MANUAL MODE: ON" at={150} y={1235} color={YEL} size={76} rot={-4} />
      <Huh mood="laughing" x={920} y={980} h={230} at={140} />
    </AbsoluteFill>
  );
};

const Nerve: React.FC = () => {
  const f = useCurrentFrame();
  const v = lerp(f, 20, 110, 0, 180);
  const ang = -180 + (v / 240) * 180;
  const g = sp(f, 4, 11);
  const zip = ((f - 60) % 24) / 24;
  return (
    <AbsoluteFill>
      <Counter n={2} of={N} color={ORG} />
      <Pill text="nerve signal speed" x={540} y={260} at={4} bg={ORG} color={INK} size={54} />
      {svg(<>
        <g transform={`translate(540 800) scale(${g})`}>
          <path d="M -330 0 A 330 330 0 0 1 330 0" fill="none" stroke={INK} strokeWidth={70} strokeLinecap="round" />
          <path d="M -330 0 A 330 330 0 0 1 330 0" fill="none" stroke="#2b2b4e" strokeWidth={50} strokeLinecap="round" />
          <Arrow d="M -330 0 A 330 330 0 0 1 330 0" color={ORG} progress={v / 240} w={50} />
          {Array.from({length: 9}).map((_, i) => {
            const a = Math.PI + (i / 8) * Math.PI;
            return <line key={i} x1={Math.cos(a) * 270} y1={Math.sin(a) * 270} x2={Math.cos(a) * 240} y2={Math.sin(a) * 240} stroke="#fff" strokeWidth={8} strokeLinecap="round" />;
          })}
          <g transform={`rotate(${ang})`}>
            <line x1={0} y1={0} x2={260} y2={0} stroke={INK} strokeWidth={26} strokeLinecap="round" />
            <line x1={0} y1={0} x2={260} y2={0} stroke={RED} strokeWidth={14} strokeLinecap="round" />
          </g>
          <circle r={40} fill={CREAM} stroke={INK} strokeWidth={9} />
        </g>
      </>)}
      <div style={{position: 'absolute', top: 870, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 130, color: '#fff', textShadow: OUTL}}>
        {Math.round(v)}<span style={{fontSize: 70, color: ORG}}>+ mph</span>
      </div>
      {f > 55 && <>
        <div style={{position: 'absolute', left: 110, top: 1175, fontSize: 96}}>🧠</div>
        <div style={{position: 'absolute', left: 870, top: 1175, fontSize: 96}}>🦶</div>
        {svg(<>
          <line x1={230} y1={1240} x2={860} y2={1240} stroke={CREAM} strokeWidth={12} strokeLinecap="round" strokeDasharray="4 22" />
          <circle cx={230 + zip * 630} cy={1240} r={24} fill={YEL} stroke={INK} strokeWidth={6} />
          <line x1={230 + zip * 630 - 120} y1={1240} x2={230 + zip * 630 - 30} y2={1240} stroke={YEL} strokeWidth={10} strokeLinecap="round" opacity={0.6} />
        </>)}
      </>}
    </AbsoluteFill>
  );
};

const Myelin: React.FC = () => {
  const f = useCurrentFrame();
  const gaps = [80, 270, 460, 650, 840, 1000];
  const hopT = Math.max(0, f - 30) / 7;
  const hi = Math.floor(hopT) % (gaps.length - 1), hp = hopT % 1;
  const hx = gaps[hi] + (gaps[hi + 1] - gaps[hi]) * hp, hy = 520 - Math.sin(hp * Math.PI) * 90;
  const crawl = 80 + Math.max(0, f - 30) * 0.9;
  const top = sp(f, 4, 11), bot = sp(f, 90, 11);
  return (
    <AbsoluteFill>
      <Pill text="WITH MYELIN" x={540} y={290} at={4} bg={YEL} color={INK} size={54} />
      {svg(<>
        <g opacity={top}>
          <line x1={60} y1={520} x2={1020} y2={520} stroke={INK} strokeWidth={30} strokeLinecap="round" />
          <line x1={60} y1={520} x2={1020} y2={520} stroke={ORG} strokeWidth={16} strokeLinecap="round" />
          {gaps.slice(0, -1).map((g, i) => (
            <rect key={i} x={g + 18} y={470} width={gaps[i + 1] - g - 36} height={100} rx={48} fill={CREAM} stroke={INK} strokeWidth={8}
              transform={`translate(0 ${(1 - sp(f, 10 + i * 5, 10)) * -200})`} />
          ))}
          {f > 30 && <>
            <path d={`M ${gaps[hi]} 520 Q ${(gaps[hi] + gaps[hi + 1]) / 2} 340 ${gaps[hi + 1]} 520`} fill="none" stroke={YEL} strokeWidth={6} strokeDasharray="10 14" opacity={0.8} />
            <circle cx={hx} cy={hy} r={26} fill={YEL} stroke={INK} strokeWidth={6} />
          </>}
        </g>
      </>)}
      {f > 45 && <Pill text="fatty coating" x={360} y={680} at={45} bg={CREAM} color={INK} size={42} />}
      <Pill text="180+ mph" x={800} y={680} at={60} bg={ORG} color={INK} size={46} />
      <Pill text="NO MYELIN" x={540} y={860} at={90} bg="#9AA0B5" color={INK} size={54} />
      {svg(<g opacity={bot}>
        <line x1={60} y1={1060} x2={1020} y2={1060} stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <line x1={60} y1={1060} x2={1020} y2={1060} stroke="#9AA0B5" strokeWidth={16} strokeLinecap="round" />
        <circle cx={crawl} cy={1060} r={22} fill={YEL} stroke={INK} strokeWidth={6} />
      </g>)}
      {f > 110 && <div style={{position: 'absolute', left: crawl - 70, top: 1100, fontSize: 90, transform: `scale(${sp(f, 110, 10)})`}}>🐌</div>}
      <Pill text="~1 mph" x={760} y={1200} at={130} bg="#fff" color={INK} size={54} />
    </AbsoluteFill>
  );
};

const Blood: React.FC = () => {
  const f = useCurrentFrame();
  const b = sp(f, 6, 11);
  const hand = (f % 30) / 30 * 360;
  return (
    <AbsoluteFill>
      <Counter n={3} of={N} color={BLOOD} />
      <Big y={230} at={4} size={150}><Count to={2000000} at={8} len={80} /></Big>
      <Pill text="new red blood cells" x={540} y={430} at={20} bg={BLOOD} color="#fff" size={50} />
      {svg(<>
        {/* stream of cells */}
        {f > 30 && Array.from({length: 22}).map((_, i) => {
          const t = (((f - 30) * 1.4 + i * 26) % 560) / 560;
          const x = 560 + t * 520, y = 820 - t * 260 + Math.sin(t * 9 + i) * 70;
          return <RBC key={i} x={x} y={y} r={26 + (i % 3) * 5} rot={i * 33 + f * 2} />;
        })}
        {/* bone with marrow */}
        <g transform={`translate(380 820) scale(${b}) rotate(-12)`}>
          <path d="M -260 -40 C -330 -120 -390 -40 -330 0 C -390 40 -330 120 -260 40 L 260 40 C 330 120 390 40 330 0 C 390 -40 330 -120 260 -40 Z"
            fill={BONE} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
          <rect x={-230} y={-22} width={460} height={44} rx={22} fill={BLOOD} stroke={INK} strokeWidth={5} />
          {Array.from({length: 7}).map((_, i) => <circle key={i} cx={-190 + i * 63} cy={Math.sin(f / 5 + i) * 6} r={10} fill={BLOOD2} />)}
        </g>
      </>)}
      <Pill text="bone marrow" x={300} y={1010} at={30} bg={BONE} color={INK} size={44} />
      {svg(<g transform={`translate(830 1170) scale(${sp(f, 100, 10)})`}>
        <circle r={95} fill={CREAM} stroke={INK} strokeWidth={10} />
        <rect x={-18} y={-128} width={36} height={30} rx={6} fill={INK} />
        <line x1={0} y1={0} x2={0} y2={-72} stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${hand})`} />
        <circle r={10} fill={INK} />
      </g>)}
      <Pill text="every 1 second!" x={400} y={1200} at={110} bg={YEL} color={INK} size={56} />
    </AbsoluteFill>
  );
};

const Temp: React.FC = () => {
  const f = useCurrentFrame();
  const lv = lerp(f, 20, 90);
  const val = 60 + lv * 38.6;
  const t = sp(f, 4, 11);
  const card = sp(f, 150, 9);
  return (
    <AbsoluteFill>
      <Counter n={4} of={N} color={YEL} />
      {svg(<g transform={`translate(300 800) scale(${t}) translate(0 -800)`}>
        <rect x={-60} y={300} width={120} height={900} rx={60} fill={CREAM} stroke={INK} strokeWidth={10} />
        <circle cx={0} cy={1240} r={110} fill={RED} stroke={INK} strokeWidth={10} />
        <rect x={-28} y={1180 - lv * 760} width={56} height={lv * 760 + 30} rx={28} fill={RED} />
        {Array.from({length: 10}).map((_, i) => <line key={i} x1={60} y1={400 + i * 80} x2={i % 2 ? 90 : 110} y2={400 + i * 80} stroke={INK} strokeWidth={7} />)}
        <line x1={-80} y1={420} x2={80} y2={420} stroke={YEL} strokeWidth={8} strokeDasharray="12 10" opacity={lv} />
      </g>)}
      <div style={{position: 'absolute', left: 430, top: 330, fontFamily: 'B8', fontSize: 150, color: YEL, textShadow: OUTL}}>{val.toFixed(1)}°F</div>
      <Pill text="“normal”" x={720} y={620} at={100} bg="#fff" color={INK} size={64} />
      <div style={{position: 'absolute', left: 520, top: 760, width: 420, height: 380, borderRadius: 34, background: CREAM, border: `8px solid ${INK}`, boxShadow: OUT,
        transform: `scale(${card}) rotate(${(1 - card) * 14 + 3}deg)`, overflow: 'hidden'}}>
        <div style={{height: 90, background: RED, borderBottom: `8px solid ${INK}`, fontFamily: 'B8', fontSize: 48, color: '#fff', textAlign: 'center', lineHeight: '90px'}}>GERMANY</div>
        <div style={{fontFamily: 'B8', fontSize: 150, color: INK, textAlign: 'center', lineHeight: '230px'}}>1868</div>
      </div>
      <Huh mood="thinking" x={880} y={1150} h={220} at={60} />
    </AbsoluteFill>
  );
};

const Cooling: React.FC = () => {
  const f = useCurrentFrame();
  const p = lerp(f, 30, 170);
  const X0 = 150, X1 = 960, Y0 = 520, Y1 = 900;
  const pt = (t: number) => [X0 + t * (X1 - X0), Y0 + t * (Y1 - Y0) + Math.sin(t * 20) * 10];
  const d = Array.from({length: 41}).map((_, i) => { const [x, y] = pt(i / 40); return `${i ? 'L' : 'M'} ${x} ${y}`; }).join(' ');
  const [dx, dy] = pt(p);
  return (
    <AbsoluteFill>
      <Pill text="Stanford, 2020" x={540} y={250} at={4} bg={SKY} color={INK} size={56} />
      <Slam words={['WE’RE', 'COOLING']} at={14} y={320} size={96} gap={8} />
      {svg(<>
        <line x1={110} y1={470} x2={110} y2={1100} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <line x1={110} y1={1100} x2={1000} y2={1100} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <Arrow d={d} color={SKY} progress={p} w={14} />
        <circle cx={dx} cy={dy} r={22} fill={YEL} stroke={INK} strokeWidth={6} />
        {Array.from({length: 8}).map((_, i) => {
          const y = ((f * (1.5 + (i % 3) * 0.5) + i * 160) % 900) + 450;
          return <text key={i} x={140 + i * 115} y={y} fontSize={54} opacity={0.6}>❄️</text>;
        })}
      </>)}
      <div style={{position: 'absolute', left: 120, top: 1120, fontFamily: 'B8', fontSize: 46, color: '#fff', textShadow: OUTL}}>early 1800s</div>
      <div style={{position: 'absolute', right: 70, top: 1120, fontFamily: 'B8', fontSize: 46, color: '#fff', textShadow: OUTL}}>1990s</div>
      <Pill text="98.6°F" x={260} y={480} at={20} bg={RED} color="#fff" size={46} />
      {f > 170 && <div style={{position: 'absolute', left: 640, top: 920, fontFamily: 'B8', fontSize: 120, color: SKY, textShadow: OUTL, transform: `scale(${sp(f, 170, 8)})`}}>-1°F</div>}
      <Pill text="men, about 1°F cooler" x={540} y={1280} at={185} bg={CREAM} color={INK} size={50} />
    </AbsoluteFill>
  );
};

const Cells: React.FC = () => {
  const f = useCurrentFrame();
  const cells: {x: number; y: number; d: number}[] = [];
  for (let r = 0; r < 8; r++) for (let c = 0; c < 9; c++) {
    const x = 92 + c * 106 + (r % 2) * 53, y = 640 + r * 92;
    cells.push({x, y, d: Math.hypot(x - 540, y - 960)});
  }
  return (
    <AbsoluteFill>
      <Counter n={5} of={N} color="#FFC8A8" />
      <Big y={240} at={4} size={160}><Count to={30} at={6} len={50} /> <span style={{fontSize: 100}}>trillion</span></Big>
      <Pill text="your own human cells" x={540} y={470} at={30} bg="#FFC8A8" color={INK} size={50} />
      {svg(<>
        {cells.map((c, i) => {
          const s = sp(f, 25 + c.d / 9, 10);
          const wob = 1 + Math.sin(f / 8 + i) * 0.04;
          return <Cell key={i} x={c.x} y={c.y} r={42} s={s * wob} />;
        })}
      </>)}
      <Huh mood="curious" x={900} y={1130} h={220} at={80} />
    </AbsoluteFill>
  );
};

const Bugs: React.FC = () => {
  const f = useCurrentFrame();
  const you = lerp(f, 120, 150), bug = lerp(f, 140, 180);
  return (
    <AbsoluteFill>
      <Counter n={6} of={N} color={GERM} />
      <Big y={230} at={4} size={150} color={GERM}>~<Count to={40} at={8} len={50} /> <span style={{fontSize: 96}}>trillion</span></Big>
      <Pill text="bacteria in and on you" x={540} y={430} at={30} bg={GERM} color={INK} size={50} />
      {svg(<>
        {Array.from({length: 18}).map((_, i) => {
          const s = sp(f, 20 + i * 3, 10);
          const bx = 120 + (i % 6) * 168 + Math.sin(f / 13 + i) * 30;
          const by = 560 + Math.floor(i / 6) * 140 + Math.cos(f / 11 + i * 2) * 20;
          return <Germ key={i} x={bx} y={by} rot={i * 47 + Math.sin(f / 10 + i) * 20} f={f + i * 5} s={s * 0.9} c={i % 4 === 0 ? TEAL : GERM} />;
        })}
        <rect x={110} y={1000} width={600 * you} height={90} rx={20} fill="#FFC8A8" stroke={INK} strokeWidth={7} />
        <rect x={110} y={1140} width={780 * bug} height={90} rx={20} fill={GERM} stroke={INK} strokeWidth={7} />
      </>)}
      {f > 125 && <div style={{position: 'absolute', left: 130, top: 1012, fontFamily: 'B8', fontSize: 54, color: INK}}>you: 30T</div>}
      {f > 145 && <div style={{position: 'absolute', left: 130, top: 1152, fontFamily: 'B8', fontSize: 54, color: INK}}>bacteria: ~40T</div>}
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const tilt = f < 70 ? -18 : f < 175 ? lerp(f, 70, 110, -18, -3) : lerp(f, 175, 200, -3, 10);
  const a = (tilt * Math.PI) / 180, L = 360;
  const lx = 540 - Math.cos(a) * L, ly = 760 - Math.sin(a) * L, rx = 540 + Math.cos(a) * L, ry = 760 + Math.sin(a) * L;
  const strike = lerp(f, 50, 64);
  const tie = sp(f, 95, 9);
  const pan = (x: number, y: number, content: React.ReactNode, col: string) => (
    <g transform={`translate(${x} ${y})`}>
      <path d="M 0 0 L -130 200 M 0 0 L 130 200" stroke="#fff" strokeWidth={5} />
      <path d="M -160 200 L 160 200 Q 140 270 0 270 Q -140 270 -160 200 Z" fill={col} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      {content}
    </g>
  );
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 210, width: '100%', textAlign: 'center', transform: `scale(${sp(f, 4, 10)})`}}>
        <span style={{position: 'relative', display: 'inline-block', fontFamily: 'B8', fontSize: 110, color: '#ffffffcc', textShadow: OUTL}}>
          10 : 1
          <span style={{position: 'absolute', left: -20, right: -20, top: '48%', height: 14, borderRadius: 7, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-4deg)`}} />
        </span>
      </div>
      {f > 90 && <div style={{position: 'absolute', top: 345, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 96, color: YEL, textShadow: OUTL, transform: `scale(${tie})`}}>≈ 1 : 1</div>}
      {svg(<>
        <path d="M 540 760 L 440 1200 L 640 1200 Z" fill="#9AA0B5" stroke={INK} strokeWidth={9} strokeLinejoin="round" />
        <rect x={380} y={1190} width={320} height={36} rx={14} fill="#9AA0B5" stroke={INK} strokeWidth={8} />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={INK} strokeWidth={30} strokeLinecap="round" />
        <line x1={lx} y1={ly} x2={rx} y2={ry} stroke={CREAM} strokeWidth={16} strokeLinecap="round" />
        <circle cx={540} cy={760} r={24} fill={YEL} stroke={INK} strokeWidth={7} />
        {pan(lx, ly, <>{[-80, 0, 80].map((x, i) => <Germ key={i} x={x} y={175 - (i % 2) * 30} rot={i * 50} f={f + i * 7} s={0.7} />)}</>, GERM)}
        {pan(rx, ry, <>{[-70, 0, 70].map((x, i) => <Cell key={i} x={x} y={170 - (i % 2) * 30} r={34} s={1} />)}</>, '#FFC8A8')}
      </>)}
      <div style={{position: 'absolute', left: lx - 110, top: ly + 290, width: 220, textAlign: 'center', fontFamily: 'B8', fontSize: 40, color: '#fff', textShadow: OUTL}}>bacteria</div>
      <div style={{position: 'absolute', left: rx - 110, top: ry + 290, width: 220, textAlign: 'center', fontFamily: 'B8', fontSize: 40, color: '#fff', textShadow: OUTL}}>you</div>
      {f > 165 && <div style={{position: 'absolute', left: 120, top: 520, fontSize: 130, transform: `scale(${sp(f, 165, 8)}) rotate(${Math.sin(f / 3) * 6}deg)`}}>🚽</div>}
      <Stamp t="FLIPPED!" at={195} y={1250} color={PINK} size={84} />
      <Huh mood="laughing" x={900} y={470} h={200} at={120} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: PINK}, breath: {C: Breath, hue: SKY}, nerve: {C: Nerve, hue: ORG}, myelin: {C: Myelin, hue: YEL},
  blood: {C: Blood, hue: BLOOD}, temp: {C: Temp, hue: RED}, cooling: {C: Cooling, hue: SKY}, cells: {C: Cells, hue: ORG},
  bugs: {C: Bugs, hue: GERM}, twist: {C: Twist, hue: PURPLE}, cta: {C: CTA, hue: PINK},
};
