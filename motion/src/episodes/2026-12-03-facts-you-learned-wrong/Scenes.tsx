import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '7 facts you learned wrong';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`, PURPLE = '#9b5cff', LEAF = '#3BB273', BROWN = '#6B4A33', BROWN2 = '#4A3222', BOARD = '#2F5D4A',
  GREY = '#9AA3B5', NAVY = '#2B3A8C', BONE = '#F4E7C5', TONGUE = '#FF8FA3', TONGUE2 = '#E5667F';
const N = 7;
const svg = (children: React.ReactNode) => <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>{children}</svg>;

/* ---------- shared bits ---------- */

/** Myth card: shows the claim, then a red strike and a WRONG stamp at `at`. */
const MythBar: React.FC<{text: string; at: number; y?: number}> = ({text, at, y = 230}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - 4, fps: FPS, config: {damping: 12}});
  const strike = interpolate(f, [at, at + 12], [0, 1], {...clamp, easing: ease});
  const st = spring({frame: f - at - 8, fps: FPS, config: {damping: 8, stiffness: 200}});
  return (
    <div style={{position: 'absolute', top: y, left: 0, width: '100%', display: 'flex', justifyContent: 'center'}}>
      <div style={{position: 'relative', transform: `scale(${s})`, background: '#ffffff22', color: '#fff', fontFamily: 'B8', fontSize: 60, padding: '18px 44px', borderRadius: 30, boxShadow: OUT, whiteSpace: 'nowrap'}}>
        <span style={{color: YEL, marginRight: 18}}>MYTH:</span>{text}
        <div style={{position: 'absolute', left: 24, right: 24, top: '52%', height: 12, borderRadius: 6, background: RED, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-2deg)`}} />
        {f > at + 8 && <div style={{position: 'absolute', right: -30, top: -50, transform: `scale(${2 - st}) rotate(-12deg)`, opacity: Math.min(1, st * 2), fontFamily: 'B8', fontSize: 52, color: RED,
          border: `8px solid ${RED}`, borderRadius: 18, padding: '0 18px', background: '#14142Bdd'}}>WRONG</div>}
      </div>
    </div>
  );
};

const Emo: React.FC<{e: string; x: number; y: number; size?: number; at?: number; rot?: number}> = ({e, x, y, size = 110, at = 0, rot = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 9}});
  return <div style={{position: 'absolute', left: x - size * 0.6, top: y - size * 0.6, width: size * 1.2, height: size * 1.2, display: 'flex', alignItems: 'center', justifyContent: 'center',
    fontSize: size, transform: `scale(${s}) rotate(${rot + (1 - s) * 30}deg)`}}>{e}</div>;
};

/* ---------- illustrations ---------- */

const Bull: React.FC<{run: number}> = ({run}) => {
  const f = useCurrentFrame();
  const gallop = run > 0.02 && run < 0.98 ? Math.sin(f * 1.2) * 14 : 0;
  return (
    <g>
      <path d={`M -185 -40 Q -250 ${-10 + Math.sin(f / 5) * 20} -235 60`} fill="none" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      {[-130, -60, 70, 135].map((x, i) => <rect key={i} x={x - 20} y={40} width={40} height={115} rx={14} fill={BROWN2} stroke={INK} strokeWidth={8}
        transform={`rotate(${(i % 2 ? 1 : -1) * gallop} ${x} 40)`} />)}
      <ellipse cx={0} cy={0} rx={200} ry={105} fill={BROWN} stroke={INK} strokeWidth={10} />
      <path d="M 120 -60 Q 160 -120 220 -90" fill="none" stroke={INK} strokeWidth={8} />
      <g transform={`translate(225 -20) rotate(${run > 0.02 && run < 0.98 ? 18 : 0})`}>
        <path d="M -30 -60 Q -70 -130 -10 -150" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d="M -30 -60 Q -70 -130 -10 -150" fill="none" stroke={BONE} strokeWidth={13} strokeLinecap="round" />
        <path d="M 40 -60 Q 90 -120 40 -150" fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" />
        <path d="M 40 -60 Q 90 -120 40 -150" fill="none" stroke={BONE} strokeWidth={13} strokeLinecap="round" />
        <ellipse cx={5} cy={0} rx={85} ry={80} fill={BROWN} stroke={INK} strokeWidth={10} />
        <ellipse cx={45} cy={45} rx={55} ry={38} fill="#C98B74" stroke={INK} strokeWidth={8} />
        <circle cx={30} cy={45} r={7} fill={INK} /><circle cx={62} cy={45} r={7} fill={INK} />
        <circle cx={-10} cy={-20} r={12} fill="#fff" /><circle cx={-6} cy={-18} r={6} fill={INK} />
        <path d="M -35 -38 L 5 -28" stroke={INK} strokeWidth={8} strokeLinecap="round" />
      </g>
    </g>
  );
};

const Cape: React.FC<{color: string; lift: number}> = ({color, lift}) => {
  const f = useCurrentFrame();
  const w = Math.sin(f / 5) * 35;
  return (
    <g transform={`rotate(${-lift * 18} 60 -160)`}>
      <path d="M -170 -160 L 80 -160" stroke={INK} strokeWidth={16} strokeLinecap="round" />
      <path d={`M -160 -160 L 60 -160 Q ${80 + w} 0 ${60 + w} 160 Q ${-40 + w * 0.5} 130 ${-150 + w * 0.3} 170 Q ${-180 + w * 0.6} 0 -160 -160 Z`} fill={color} stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    </g>
  );
};

const Fish: React.FC<{flip?: boolean}> = ({flip}) => {
  const f = useCurrentFrame();
  const t = Math.sin(f / 3) * 12;
  return (
    <g transform={flip ? 'scale(-1 1)' : undefined}>
      <path d={`M -70 0 L -130 ${-45 + t} L -130 ${45 + t} Z`} fill={ORG} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={0} cy={0} rx={85} ry={55} fill={ORG} stroke={INK} strokeWidth={9} />
      <path d="M -10 -50 Q 20 -85 50 -45" fill="#FFB27A" stroke={INK} strokeWidth={7} />
      <circle cx={42} cy={-12} r={14} fill="#fff" stroke={INK} strokeWidth={5} /><circle cx={46} cy={-12} r={7} fill={INK} />
      <path d="M 60 20 Q 72 28 82 18" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

const Person: React.FC<{coat: string; hat?: boolean; h: number}> = ({coat, hat, h}) => {
  const k = h / 100;
  const sw = {stroke: INK, strokeWidth: 7, vectorEffect: 'non-scaling-stroke' as const};
  return (
    <g transform={`scale(${k * 0.78} ${k})`}>
      <rect x={-15} y={-46} width={12} height={46} rx={3} fill={hat ? '#fff' : '#5B6378'} {...sw} />
      <rect x={3} y={-46} width={12} height={46} rx={3} fill={hat ? '#fff' : '#5B6378'} {...sw} />
      <rect x={-20} y={-82} width={40} height={42} rx={8} fill={coat} {...sw} />
      {hat && <path d="M -20 -80 L 0 -60 L 20 -80" fill="none" stroke={YEL} strokeWidth={4} vectorEffect="non-scaling-stroke" />}
      <circle cx={0} cy={-90} r={10} fill="#F2C9A0" {...sw} />
      {hat ? <path d="M -26 -95 Q 0 -128 26 -95 Z" fill={INK} {...sw} /> : <path d="M -11 -96 Q 0 -106 11 -96 Z" fill="#5B6378" {...sw} />}
    </g>
  );
};

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const board = spring({frame: f - 6, fps: FPS, config: {damping: 12}});
  const icons = ['🐂', '🐟', '🧱', '👅', '🦇', '🐦', '🎩'];
  return (
    <AbsoluteFill>
      <Slam words={['TOTALLY', 'WRONG']} at={4} y={110} size={124} gap={10} />
      <div style={{position: 'absolute', left: 110, top: 340, width: 860, height: 600, background: BOARD, border: `22px solid #8B5A2B`, borderRadius: 24, boxShadow: OUT, transform: `scale(${board})`, boxSizing: 'border-box'}}>
        <div style={{position: 'absolute', top: 22, width: '100%', textAlign: 'center', fontFamily: 'B6', fontSize: 46, color: '#ffffffcc'}}>things you learned in school</div>
        {icons.map((ic, i) => {
          const s = spring({frame: f - 30 - i * 7, fps: FPS, config: {damping: 9}});
          const bad = f > 110 + i * 10;
          const col = i < 4 ? i : i - 4, row = i < 4 ? 0 : 1;
          const x = row === 0 ? 70 + col * 185 : 162 + col * 185, y = row === 0 ? 120 : 330;
          return (
            <div key={i} style={{position: 'absolute', left: x, top: y, width: 160, textAlign: 'center', transform: `scale(${s})`}}>
              <div style={{fontSize: 100}}>{ic}</div>
              <div style={{fontFamily: 'B8', fontSize: 66, color: bad ? RED : '#fff', transform: `scale(${bad ? 1 + 0.4 * Math.max(0, 1 - (f - 110 - i * 10) / 8) : 1})`}}>{bad ? '✗' : '✓'}</div>
            </div>
          );
        })}
      </div>
      {f > 120 && <Pill text="7 of them 😬" x={330} y={1060} at={120} bg={PINK} size={60} />}
      <Huh mood="shocked" x={860} y={980} h={290} at={100} flip />
    </AbsoluteFill>
  );
};

const Bulls: React.FC = () => {
  const f = useCurrentFrame();
  const c1 = Math.min(interpolate(f, [115, 150], [0, 1], {...clamp, easing: ease}), interpolate(f, [172, 192], [1, 0], clamp));
  const c2 = interpolate(f, [200, 232], [0, 1], {...clamp, easing: ease});
  const run = f < 196 ? c1 : c2;
  const vision = f >= 62;
  const cape = f >= 185 ? SKY : vision ? '#8C8470' : RED;
  const lift = Math.max(interpolate(f, [138, 150], [0, 1], clamp) * (f < 175 ? 1 : 0), interpolate(f, [222, 234], [0, 1], clamp));
  const bs = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      <Counter n={1} of={N} color={RED} />
      <MythBar text="bulls hate red" at={45} />
      {svg(<>
        <g transform={`translate(${300 + run * 270} 820) scale(${0.85 * bs})`}><Bull run={run} /></g>
        <g transform="translate(830 760)"><Cape color={cape} lift={lift} /></g>
        {run > 0.3 && run < 0.99 && [0, 1, 2].map((i) => <circle key={i} cx={200 + run * 270 - i * 60} cy={960 + (i % 2) * 20} r={22 + i * 8} fill="#ffffff33" />)}
      </>)}
      {vision && f < 185 && <Pill text="👁 bull vision: no red" x={540} y={420} at={62} bg={YEL} color={INK} size={46} />}
      {f > 112 && f < 185 && <Pill text="it moves → CHARGE 💨" x={540} y={1150} at={112} bg={ORG} size={52} />}
      {f >= 185 && <Pill text="blue cape? same charge 💙" x={540} y={1150} at={185} bg={SKY} color={INK} size={50} />}
    </AbsoluteFill>
  );
};

const Goldfish: React.FC = () => {
  const f = useCurrentFrame();
  const bowl = spring({frame: f - 4, fps: FPS, config: {damping: 12}});
  const toLever = interpolate(f, [120, 150], [0, 1], {...clamp, easing: ease});
  const push = interpolate(f, [150, 158, 170], [0, 1, 0], clamp);
  const fx = 430 + toLever * 170 + Math.sin(f / 14) * (1 - toLever) * 90;
  const fy = 1020 - toLever * 150 + Math.cos(f / 11) * 20;
  const left = Math.ceil(interpolate(f, [8, 62], [3, 0], clamp));
  return (
    <AbsoluteFill>
      <Counter n={2} of={N} color={ORG} />
      {f >= 70 ? <SwapCards before="3-second memory" after="remembers for MONTHS 🧠" label="in experiments..." at={70} y={215} />
        : <Pill text="“goldfish forget in 3 seconds”" x={540} y={300} at={6} bg="#ffffff22" size={52} />}
      {svg(<g transform={`translate(0 ${(1 - bowl) * 500})`}>
        <path d="M 290 760 Q 210 960 300 1140 Q 380 1290 540 1290 Q 700 1290 780 1140 Q 870 960 790 760 Z" fill="#7FB2FF33" stroke="#fff" strokeWidth={10} />
        <path d="M 300 830 Q 540 850 780 830" stroke="#7FB2FF" strokeWidth={6} fill="none" />
        <rect x={360} y={1230} width={360} height={50} rx={22} fill="#C2A97A" stroke={INK} strokeWidth={7} />
        {/* lever */}
        <g transform={`rotate(${push * 30} 690 820)`}>
          <path d="M 690 820 L 690 900" stroke={INK} strokeWidth={22} strokeLinecap="round" />
          <path d="M 690 820 L 690 900" stroke={RED} strokeWidth={12} strokeLinecap="round" />
          <circle cx={690} cy={905} r={18} fill={RED} stroke={INK} strokeWidth={6} />
        </g>
        <rect x={640} y={760} width={110} height={70} rx={14} fill={GREY} stroke={INK} strokeWidth={7} />
        {f > 158 && [0, 1, 2, 3].map((i) => {
          const t = Math.max(0, f - 160 - i * 5);
          return <circle key={i} cx={640 + i * 22} cy={Math.min(860 + t * 6, 1200)} r={10} fill="#C27A3A" stroke={INK} strokeWidth={4} />;
        })}
        <g transform={`translate(${fx} ${fy}) rotate(${-toLever * 25})`}><Fish flip={toLever < 0.5 && Math.cos(f / 14) < 0} /></g>
        {f < 70 && <g>
          <circle cx={fx + 60} cy={fy - 150} r={70} fill="#fff" stroke={INK} strokeWidth={7} />
          <circle cx={fx + 30} cy={fy - 70} r={14} fill="#fff" stroke={INK} strokeWidth={5} />
          <text x={fx + 60} y={fy - 125} textAnchor="middle" fontFamily="B8" fontSize={80} fill={INK}>{left > 0 ? left : '?'}</text>
        </g>}
      </g>)}
      {f > 175 && <Pill text="📅 3 sec ➜ 3+ months" x={540} y={1360} at={175} bg={TEAL} size={48} />}
    </AbsoluteFill>
  );
};

const Wall: React.FC = () => {
  const f = useCurrentFrame();
  const draw = interpolate(f, [15, 75], [0, 1], {...clamp, easing: ease});
  const launch = interpolate(f, [100, 150], [0, 1], {...clamp, easing: ease});
  const look = interpolate(f, [160, 185], [0, 1], clamp);
  const rx = 330 + launch * 450, ry = 1060 - launch * 520;
  return (
    <AbsoluteFill>
      <Counter n={3} of={N} color={TEAL} />
      <MythBar text="seen from space" at={195} />
      {svg(<>
        {Array.from({length: 30}).map((_, i) => <circle key={i} cx={(i * 137) % 1080} cy={380 + ((i * 89) % 520)} r={3 + (i % 3)} fill="#fff" opacity={0.5 + 0.5 * Math.sin(f / 8 + i)} />)}
        <circle cx={540} cy={2050} r={980} fill={SKY} stroke={INK} strokeWidth={12} />
        <path d="M 120 1250 Q 300 1120 420 1180 Q 520 1230 600 1130 Q 700 1060 860 1150 L 980 1260" fill={LEAF} stroke={INK} strokeWidth={9} />
        <Arrow d="M 250 1200 L 320 1170 L 380 1190 L 450 1160 L 520 1185 L 600 1150 L 680 1175" color="#D8C9A8" progress={draw} w={5} />
        <g transform={`translate(${rx} ${ry}) rotate(${launch * 70 - 20})`}>
          <path d="M 0 -70 Q 34 -30 30 40 L -30 40 Q -34 -30 0 -70 Z" fill="#fff" stroke={INK} strokeWidth={8} />
          <circle cx={0} cy={-15} r={13} fill={SKY} stroke={INK} strokeWidth={5} />
          <path d="M -30 20 L -52 55 L -28 45 Z M 30 20 L 52 55 L 28 45 Z" fill={RED} stroke={INK} strokeWidth={6} />
          {launch > 0 && launch < 1 && <path d="M -16 45 Q 0 100 16 45 Z" fill={ORG} />}
        </g>
        {look > 0 && <path d={`M ${rx - 20} ${ry + 40} L 470 1170`} stroke={YEL} strokeWidth={6} strokeDasharray="16 14" opacity={look} />}
      </>)}
      {f > 35 && f < 100 && <Pill text="the Great Wall 🧱" x={470} y={1040} at={35} bg="#fff" color={INK} size={44} />}
      {f > 125 && <Pill text="1st Chinese astronaut · 2003 🚀" x={540} y={440} at={125} bg={TEAL} size={42} />}
      {f > 170 && <div style={{position: 'absolute', left: rx - 290, top: ry + 40, width: 170, height: 130, borderRadius: 60, background: '#fff', boxShadow: OUT, display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontFamily: 'B8', fontSize: 74, color: INK, transform: `scale(${spring({frame: f - 170, fps: FPS, config: {damping: 9}})})`}}>???</div>}
      <Huh mood="curious" x={150} y={560} h={230} at={60} />
    </AbsoluteFill>
  );
};

const Tongue: React.FC = () => {
  const f = useCurrentFrame();
  const ts = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const zoneOut = interpolate(f, [130, 150], [1, 0], clamp);
  const x = spring({frame: f - 108, fps: FPS, config: {damping: 8, stiffness: 200}});
  const zones: [string, string, number, number][] = [['sweet', YEL, 540, 1150], ['salty', SKY, 340, 960], ['salty', SKY, 740, 960], ['sour', TEAL, 330, 760], ['sour', TEAL, 750, 760], ['bitter', ORG, 540, 620]];
  const dotCols = [YEL, SKY, TEAL, ORG];
  return (
    <AbsoluteFill>
      <Counter n={4} of={N} color={PINK} />
      <Pill text="the tongue map 👅" x={540} y={250} at={4} bg={PINK} size={58} />
      {svg(<g transform={`translate(540 880) scale(${ts}) translate(-540 -880)`}>
        <path d="M 260 560 Q 540 470 820 560 Q 880 900 760 1150 Q 660 1290 540 1290 Q 420 1290 320 1150 Q 200 900 260 560 Z" fill={TONGUE} stroke={INK} strokeWidth={12} />
        <path d="M 540 600 L 540 1180" stroke={TONGUE2} strokeWidth={12} strokeLinecap="round" />
        {zones.map(([, c, zx, zy], i) => <ellipse key={i} cx={zx} cy={zy} rx={i === 0 ? 150 : 95} ry={i === 0 ? 85 : 110} fill={c} opacity={0.75 * zoneOut * interpolate(f, [20 + i * 10, 32 + i * 10], [0, 1], clamp)} stroke={INK} strokeWidth={6} strokeOpacity={zoneOut} />)}
        {f > 150 && Array.from({length: 56}).map((_, i) => {
          const px = 300 + random('tx' + i) * 480, py = 600 + random('ty' + i) * 620;
          const inside = !(py > 1150 && Math.abs(px - 540) > 200);
          const s = spring({frame: f - 150 - (i % 12) * 3, fps: FPS, config: {damping: 9}});
          return inside ? <circle key={i} cx={px} cy={py} r={16 * s} fill={dotCols[i % 4]} stroke={INK} strokeWidth={4} /> : null;
        })}
      </g>)}
      {f < 135 && zones.map(([t, , zx, zy], i) => <Pill key={i} text={t} x={zx} y={zy} at={24 + i * 10} bg="#fff" color={INK} size={34} />)}
      {f > 108 && f < 150 && <div style={{position: 'absolute', top: 640, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 420, color: RED, lineHeight: 1, transform: `scale(${x})`, textShadow: OUT}}>✗</div>}
      {f > 160 && <Pill text="every taste, everywhere ✅" x={540} y={400} at={160} bg={TEAL} size={50} />}
      {f > 205 && <Pill text="📄 an old study, misread" x={540} y={1360} at={205} bg={YEL} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Bats: React.FC = () => {
  const f = useCurrentFrame();
  const t = f / 230;
  const shrink = interpolate(f, [100, 125], [0, 1], {...clamp, easing: ease});
  const bx = 160 + t * 760, by = 900 - shrink * 300 + Math.sin(f / 9) * 90;
  const flap = Math.sin(f / 2.5) * 30;
  const dark = interpolate(f, [120, 200], [0, 1], clamp);
  const eye = spring({frame: f - 110, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: '#05061A', opacity: 0.35 + dark * 0.5}} />
      <Counter n={5} of={N} color={PURPLE} />
      {f < 50 ? <Pill text="“blind as a bat”" x={540} y={270} at={4} bg="#ffffff22" size={60} /> : <Slam words={['NOT', 'BLIND']} at={50} y={210} size={120} gap={8} color={PURPLE} />}
      {svg(<>
        <circle cx={880} cy={480} r={70} fill={CREAM} opacity={1 - dark * 0.85} />
        <g transform={`translate(${bx} ${by}) scale(${1.8 - shrink * 1.2})`}>
          <path d={`M 0 0 Q -60 ${-60 - flap} -130 ${-20 - flap} Q -100 10 -110 30 Q -70 10 -50 30 Q -30 10 0 20 Z`} fill="#3A2F55" stroke="#fff" strokeWidth={5} />
          <path d={`M 0 0 Q 60 ${-60 - flap} 130 ${-20 - flap} Q 100 10 110 30 Q 70 10 50 30 Q 30 10 0 20 Z`} fill="#3A2F55" stroke="#fff" strokeWidth={5} />
          <ellipse cx={0} cy={5} rx={30} ry={38} fill="#4B3D6E" stroke="#fff" strokeWidth={5} />
          <path d="M -18 -25 L -24 -52 L -6 -32 M 18 -25 L 24 -52 L 6 -32" fill="#4B3D6E" stroke="#fff" strokeWidth={5} />
          <circle cx={-10} cy={-5} r={5} fill={YEL} /><circle cx={10} cy={-5} r={5} fill={YEL} />
        </g>
        {f > 110 && <g transform={`translate(430 980) scale(${eye})`}>
          <circle r={210} fill="#0E1030" stroke="#fff" strokeWidth={10} />
          <ellipse rx={150} ry={95} fill="#4B3D6E" stroke={INK} strokeWidth={8} />
          <circle r={70} fill={YEL} opacity={0.6 + 0.4 * Math.sin(f / 5)} />
          <circle r={34} fill={INK} />
          <circle cx={-20} cy={-20} r={12} fill="#fff" />
        </g>}
        {/* light meter */}
        {f > 120 && <g>
          <rect x={800} y={760} width={70} height={460} rx={35} fill="#ffffff22" stroke="#fff" strokeWidth={6} />
          <rect x={812} y={772 + dark * 400} width={46} height={436 - dark * 400} rx={23} fill={YEL} />
        </g>}
      </>)}
      {f > 120 && <><Pill text="☀️" x={835} y={720} at={120} bg="#ffffff00" size={60} /><Pill text="🌑" x={835} y={1270} at={130} bg="#ffffff00" size={60} /></>}
      {f > 185 && <Pill text="👁 still sees!" x={430} y={1260} at={185} bg={YEL} color={INK} size={50} />}
      <Huh mood="thinking" x={170} y={430} h={200} at={60} />
    </AbsoluteFill>
  );
};

const Birds: React.FC = () => {
  const f = useCurrentFrame();
  const hand = Math.min(interpolate(f, [30, 70], [0, 1], {...clamp, easing: ease}), interpolate(f, [90, 115], [1, 0], clamp));
  const mom = interpolate(f, [100, 150], [0, 1], {...clamp, easing: ease});
  const flapM = mom < 1 ? Math.sin(f / 2) * 30 : 0;
  const mx = -150 + mom * 450, my = 560 + mom * 250 - Math.sin(mom * Math.PI) * 120;
  const nose = spring({frame: f - 140, fps: FPS, config: {damping: 9}});
  return (
    <AbsoluteFill>
      <Counter n={6} of={N} color={LEAF} />
      <MythBar text="touched = rejected" at={130} />
      {svg(<>
        <path d="M 120 1200 Q 540 1150 960 1220" stroke={BROWN} strokeWidth={34} strokeLinecap="round" fill="none" />
        <ellipse cx={540} cy={1060} rx={230} ry={95} fill="#A0703F" stroke={INK} strokeWidth={10} />
        {/* chick */}
        <g transform={`translate(540 ${975 + Math.sin(f / 6) * 6})`}>
          <ellipse rx={80} ry={70} fill={YEL} stroke={INK} strokeWidth={9} />
          <circle cx={-25} cy={-15} r={9} fill={INK} /><circle cx={25} cy={-15} r={9} fill={INK} />
          <path d={`M -20 10 L 0 ${f % 40 < 20 ? 40 : 25} L 20 10 Z`} fill={ORG} stroke={INK} strokeWidth={6} />
        </g>
        <path d="M 330 1060 Q 540 1150 750 1060 L 760 1100 Q 540 1190 320 1100 Z" fill="#8A5A30" stroke={INK} strokeWidth={8} />
        {/* mom bird */}
        <g transform={`translate(${mx} ${my})`}>
          <path d={`M -30 -10 Q -110 ${-60 - flapM} -150 ${-20 - flapM} Q -90 20 -30 20 Z`} fill="#5E8FD8" stroke={INK} strokeWidth={8} />
          <ellipse rx={100} ry={70} fill={SKY} stroke={INK} strokeWidth={9} />
          <circle cx={80} cy={-60} r={50} fill={SKY} stroke={INK} strokeWidth={9} />
          <circle cx={95} cy={-68} r={9} fill={INK} />
          <path d="M 125 -60 L 165 -48 L 125 -40 Z" fill={ORG} stroke={INK} strokeWidth={6} />
        </g>
      </>)}
      {hand > 0 && <div style={{position: 'absolute', left: 600, top: 560 + hand * 300, fontSize: 170, transform: 'rotate(200deg)'}}>✋</div>}
      {f > 140 && <div style={{position: 'absolute', left: 90, top: 400, width: 260, textAlign: 'center', transform: `scale(${nose})`}}>
        <div style={{fontSize: 130, position: 'relative', display: 'inline-block'}}>👃<div style={{position: 'absolute', left: -10, right: -10, top: '48%', height: 14, background: RED, borderRadius: 7, transform: 'rotate(-30deg)'}} /></div>
        <div style={{fontFamily: 'B8', fontSize: 40, color: '#fff', textShadow: OUT}}>barely smells</div>
      </div>}
      {f > 205 && <Pill text="👀 looks" x={760} y={470} at={205} bg={YEL} color={INK} size={50} />}
      {f > 222 && <Pill text="👂 sounds" x={790} y={580} at={222} bg={TEAL} size={50} />}
    </AbsoluteFill>
  );
};

const Napoleon: React.FC = () => {
  const f = useCurrentFrame();
  const PPI = 11, FLOOR = 1260;
  const grow = interpolate(f, [55, 120], [0, 1], {...clamp, easing: ease});
  const hN = (30 + grow * 37) * PPI; // inches -> px
  const avg = spring({frame: f - 135, fps: FPS, config: {damping: 11}});
  const cart = spring({frame: f - 200, fps: FPS, config: {damping: 10}});
  return (
    <AbsoluteFill>
      <Counter n={7} of={N} color={YEL} />
      <MythBar text="Napoleon was tiny" at={60} />
      {svg(<>
        {[60, 72].map((inch) => (
          <g key={inch}>
            <path d={`M 160 ${FLOOR - inch * PPI} L 960 ${FLOOR - inch * PPI}`} stroke="#ffffff40" strokeWidth={3} strokeDasharray="10 10" />
            <text x={150} y={FLOOR - inch * PPI + 12} textAnchor="end" fontFamily="B8" fontSize={38} fill="#ffffffaa">{`${inch / 12}'0"`}</text>
          </g>
        ))}
        <path d={`M 160 ${FLOOR} L 960 ${FLOOR}`} stroke="#fff" strokeWidth={8} />
        <g transform={`translate(300 ${FLOOR})`}><Person coat={NAVY} hat h={hN} /></g>
        {avg > 0.01 && <g transform={`translate(530 ${FLOOR}) scale(${avg} 1)`}><Person coat={GREY} h={64 * PPI * Math.min(1, avg)} /></g>}
        {f > 120 && <path d={`M 170 ${FLOOR - 67 * PPI} L 420 ${FLOOR - 67 * PPI}`} stroke={YEL} strokeWidth={8} />}
      </>)}
      {f > 115 && <div style={{position: 'absolute', left: 420, top: 350, fontFamily: 'B8', fontSize: 76, color: YEL, textShadow: OUT}}>~5'7"</div>}
      {f > 150 && <Pill text="avg man then: 5'2–5'6" x={700} y={FLOOR - 64 * PPI - 70} at={150} bg="#fff" color={INK} size={36} />}
      {f > 200 && <div style={{position: 'absolute', left: 690, top: 860, width: 330, height: 300, background: CREAM, border: `8px solid ${INK}`, borderRadius: 16, boxShadow: OUT, transform: `scale(${cart}) rotate(${4 - cart * 8}deg)`}}>
        <div style={{fontFamily: 'B8', fontSize: 34, color: INK, textAlign: 'center', marginTop: 8}}>🇬🇧 cartoon</div>
        <svg width={324} height={230} style={{position: 'absolute', top: 54, left: 0}}>
          <g transform="translate(162 220)"><g transform="scale(1)">
            <rect x={-16} y={-40} width={32} height={40} fill={NAVY} stroke={INK} strokeWidth={5} />
            <circle cx={0} cy={-56} r={18} fill="#F2C9A0" stroke={INK} strokeWidth={5} />
            <path d="M -90 -66 Q 0 -190 90 -66 Z" fill={INK} />
            <circle cx={-6} cy={-58} r={3} fill={INK} /><circle cx={6} cy={-58} r={3} fill={INK} />
          </g></g>
        </svg>
      </div>}
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => (
  <AbsoluteFill>
    <Slam words={['WHICH', 'ONE', 'GOT', 'YOU?']} at={2} y={220} size={104} gap={7} />
    <CTA />
  </AbsoluteFill>
);

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: PURPLE}, bulls: {C: Bulls, hue: RED}, goldfish: {C: Goldfish, hue: ORG}, wall: {C: Wall, hue: TEAL},
  tongue: {C: Tongue, hue: PINK}, bats: {C: Bats, hue: PURPLE}, birds: {C: Birds, hue: LEAF}, napoleon: {C: Napoleon, hue: YEL}, cta: {C: Outro, hue: PINK},
};
