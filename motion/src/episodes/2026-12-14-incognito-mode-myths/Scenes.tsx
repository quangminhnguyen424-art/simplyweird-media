import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'is incognito mode really private?';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const GREEN = '#5BC27A', PURPLE = '#9B5CFF', GREY = '#CFCFE0', DARK = '#2A2A40', BROWN = '#8A5A3C', COAT = '#6B5A48';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

const pop = (f: number, at: number, damping = 10) => spring({frame: f - at, fps: FPS, config: {damping}});
const S = (x: number, y: number, s: number) => `translate(${x} ${y}) scale(${s}) translate(${-x} ${-y})`;
const T: React.FC<{x: number; y: number; size?: number; fill?: string; children: React.ReactNode; o?: number}> = ({x, y, size = 50, fill = '#fff', children, o = 1}) => (
  <text x={x} y={y} textAnchor="middle" fontFamily="B8" fontSize={size} fill={fill} paintOrder="stroke" stroke={INK} strokeWidth={size / 9} opacity={o}>{children}</text>
);

/* ---------- drawn props ---------- */

/** Browser window, centred at x,y (w x h). */
const Browser: React.FC<{x: number; y: number; w?: number; h?: number; bar?: string; body?: string; children?: React.ReactNode}> = ({x, y, w = 420, h = 320, bar = PURPLE, body = CREAM, children}) => (
  <g transform={`translate(${x - w / 2} ${y - h / 2})`}>
    <rect x={0} y={0} width={w} height={h} rx={26} fill={body} stroke={INK} strokeWidth={8} />
    <path d={`M 0 60 L 0 26 Q 0 0 26 0 L ${w - 26} 0 Q ${w} 0 ${w} 26 L ${w} 60 Z`} fill={bar} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[0, 1, 2].map((i) => <circle key={i} cx={30 + i * 30} cy={30} r={9} fill={[RED, YEL, GREEN][i]} stroke={INK} strokeWidth={3} />)}
    <rect x={130} y={16} width={w - 160} height={28} rx={14} fill="#ffffffcc" stroke={INK} strokeWidth={3} />
    {children}
  </g>
);

/** The "spy" browser: a browser window with sunglasses, mustache and a fedora. hatUp lifts the hat off (0..1). */
const Spy: React.FC<{x: number; y: number; s?: number; hatUp?: number; rot?: number; sweat?: boolean}> = ({x, y, s = 1, hatUp = 0, rot = 0, sweat}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <Browser x={0} y={0} w={400} h={300} bar={DARK} body={'#E8E2F5'} />
    {/* sunglasses */}
    <rect x={-150} y={-20} width={120} height={70} rx={24} fill={INK} />
    <rect x={30} y={-20} width={120} height={70} rx={24} fill={INK} />
    <rect x={-30} y={-2} width={60} height={12} rx={6} fill={INK} />
    <rect x={-130} y={-10} width={40} height={14} rx={7} fill="#ffffff55" />
    <rect x={50} y={-10} width={40} height={14} rx={7} fill="#ffffff55" />
    {/* mustache */}
    <path d="M -80 95 Q -40 60 0 85 Q 40 60 80 95 Q 40 110 0 95 Q -40 110 -80 95 Z" fill={BROWN} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
    {sweat && <path d="M 170 -60 Q 185 -30 170 -20 Q 155 -30 170 -60 Z" fill={SKY} stroke={INK} strokeWidth={4} />}
    {/* fedora */}
    <g transform={`translate(${300 * hatUp} ${(-60 + 340 * hatUp) * hatUp}) rotate(${80 * hatUp} 0 -170)`}>
      <ellipse cx={0} cy={-150} rx={250} ry={34} fill={COAT} stroke={INK} strokeWidth={8} />
      <path d="M -140 -150 Q -150 -300 -40 -270 Q 0 -250 40 -270 Q 150 -300 140 -150 Z" fill={COAT} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <rect x={-142} y={-195} width={284} height={36} fill={INK} />
    </g>
  </g>
);

const Cookie: React.FC<{x: number; y: number; r?: number; s?: number}> = ({x, y, r = 40, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <circle r={r} fill="#D9A066" stroke={INK} strokeWidth={6} />
    {[[-14, -12], [12, -16], [16, 12], [-10, 16], [0, 0]].map(([cx, cy], i) => <circle key={i} cx={cx * r / 40} cy={cy * r / 40} r={5 * r / 40} fill={'#5A3A2A'} />)}
  </g>
);

/** A shop / website building with an eye above the door. */
const Shop: React.FC<{x: number; y: number; s?: number; look?: number; color?: string; label?: string}> = ({x, y, s = 1, look = 0, color = TEAL, label = 'website'}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-170} y={-260} width={340} height={260} fill={CREAM} stroke={INK} strokeWidth={8} />
    <path d="M -200 -250 L 200 -250 L 180 -320 L -180 -320 Z" fill={color} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    {[-150, -75, 0, 75].map((sx, i) => <path key={i} d={`M ${sx} -250 L ${sx + 75} -250 L ${sx + 70} -320 L ${sx + 5} -320 Z`} fill={i % 2 ? '#fff' : color} stroke={INK} strokeWidth={4} />)}
    <rect x={-55} y={-150} width={110} height={150} rx={10} fill={SKY} stroke={INK} strokeWidth={7} />
    <ellipse cx={0} cy={-205} rx={50} ry={30} fill="#fff" stroke={INK} strokeWidth={6} />
    <circle cx={look * 22} cy={-205} r={17} fill={INK} />
    <T x={0} y={-340} size={44} fill={YEL}>{label}</T>
  </g>
);

const Laptop: React.FC<{x: number; y: number; s?: number; screen?: string}> = ({x, y, s = 1, screen = SKY}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-120} y={-160} width={240} height={160} rx={14} fill={INK} />
    <rect x={-106} y={-146} width={212} height={132} rx={8} fill={screen} />
    <path d="M -150 0 L 150 0 L 170 24 L -170 24 Z" fill={GREY} stroke={INK} strokeWidth={6} strokeLinejoin="round" />
  </g>
);

const Router: React.FC<{x: number; y: number; s?: number; t?: number}> = ({x, y, s = 1, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <line x1={-60} y1={-40} x2={-75} y2={-120} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <line x1={60} y1={-40} x2={75} y2={-120} stroke={INK} strokeWidth={10} strokeLinecap="round" />
    <rect x={-110} y={-45} width={220} height={80} rx={20} fill={GREY} stroke={INK} strokeWidth={7} />
    {[0, 1, 2, 3].map((i) => <circle key={i} cx={-60 + i * 40} cy={-5} r={9} fill={Math.sin(t * 3 + i) > 0 ? GREEN : DARK} />)}
  </g>
);

/** Peeking eye on a stalk. */
const Eye: React.FC<{x: number; y: number; s?: number; look?: number; open?: number}> = ({x, y, s = 1, look = 0, open = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse rx={56} ry={36 * open} fill="#fff" stroke={INK} strokeWidth={6} />
    {open > 0.3 && <circle cx={look * 22} r={18} fill={INK} />}
  </g>
);

const FileIcon: React.FC<{x: number; y: number; s?: number; color?: string; label?: string}> = ({x, y, s = 1, color = SKY, label}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -70 -90 L 30 -90 L 70 -50 L 70 90 L -70 90 Z" fill="#fff" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 30 -90 L 30 -50 L 70 -50" fill="none" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    {[-20, 10, 40].map((ly) => <rect key={ly} x={-45} y={ly} width={90} height={12} rx={6} fill={color} />)}
    {label && <T x={0} y={150} size={40} fill={YEL}>{label}</T>}
  </g>
);

const Bookmark: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M -55 -90 L 55 -90 L 55 90 L 0 50 L -55 90 Z" fill={PINK} stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <path d="M 0 -50 L 10 -25 L 36 -23 L 16 -6 L 23 20 L 0 6 L -23 20 L -16 -6 L -36 -23 L -10 -25 Z" fill={YEL} stroke={INK} strokeWidth={4} strokeLinejoin="round" />
  </g>
);

const Bug: React.FC<{x: number; y: number; s?: number; t?: number}> = ({x, y, s = 1, t = 0}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    {[-1, 1].map((side) => [-30, 0, 30].map((ly, i) => (
      <line key={side + '' + i} x1={side * 40} y1={ly} x2={side * (85 + Math.sin(t * 6 + i) * 10)} y2={ly + 20 * Math.sin(t * 6 + i + side)} stroke={INK} strokeWidth={9} strokeLinecap="round" />
    )))}
    <ellipse rx={60} ry={70} fill={GREEN} stroke={INK} strokeWidth={8} />
    <circle cy={-70} r={38} fill={GREEN} stroke={INK} strokeWidth={8} />
    <line x1={-15} y1={-100} x2={-35} y2={-145} stroke={INK} strokeWidth={6} />
    <line x1={15} y1={-100} x2={35} y2={-145} stroke={INK} strokeWidth={6} />
    <circle cx={-14} cy={-75} r={10} fill="#fff" stroke={INK} strokeWidth={3} />
    <circle cx={14} cy={-75} r={10} fill="#fff" stroke={INK} strokeWidth={3} />
    <circle cx={-12} cy={-74} r={4} fill={INK} />
    <circle cx={16} cy={-74} r={4} fill={INK} />
    <path d="M -15 -52 Q 0 -60 15 -52" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
    {[[-25, -10], [20, 15], [-10, 35]].map(([sx, sy], i) => <circle key={i} cx={sx} cy={sy} r={11} fill={'#3E8E57'} />)}
  </g>
);

const Gavel: React.FC<{x: number; y: number; rot?: number; s?: number}> = ({x, y, rot = 0, s = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-12} y={-20} width={24} height={230} rx={10} fill={BROWN} stroke={INK} strokeWidth={6} />
    <rect x={-90} y={-70} width={180} height={80} rx={18} fill={'#A06A45'} stroke={INK} strokeWidth={7} />
    <rect x={-100} y={-62} width={20} height={64} rx={6} fill={YEL} stroke={INK} strokeWidth={4} />
    <rect x={80} y={-62} width={20} height={64} rx={6} fill={YEL} stroke={INK} strokeWidth={4} />
  </g>
);

const Gift: React.FC<{x: number; y: number; s?: number}> = ({x, y, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <rect x={-70} y={-50} width={140} height={110} rx={8} fill={PINK} stroke={INK} strokeWidth={7} />
    <rect x={-80} y={-80} width={160} height={40} rx={8} fill={PINK} stroke={INK} strokeWidth={7} />
    <rect x={-12} y={-80} width={24} height={140} fill={YEL} stroke={INK} strokeWidth={4} />
    <path d="M 0 -80 Q -50 -140 -50 -95 Q -45 -80 0 -80 Q 50 -140 50 -95 Q 45 -80 0 -80" fill={YEL} stroke={INK} strokeWidth={5} />
  </g>
);

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const enter = interpolate(f, [10, 45], [-400, 540], {...clamp, easing: ease});
  const hat = interpolate(f, [120, 150], [0, 1], {...clamp, easing: ease});
  const agent = f > 40 && f < 120;
  return (
    <AbsoluteFill>
      <Slam words={['INCOGNITO', 'MODE?']} at={2} y={130} size={130} gap={8} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* spotlight */}
        <path d={`M ${enter} 380 L ${enter - 330} 1250 L ${enter + 330} 1250 Z`} fill={YEL} opacity={0.12} />
        <ellipse cx={enter} cy={1250} rx={330} ry={40} fill={YEL} opacity={0.18} />
        <Spy x={enter} y={880} s={1.15} hatUp={hat} rot={Math.sin(f / 9) * 3} sweat={f > 150} />
        {agent && <T x={enter} y={1180} size={58} fill={YEL}>🕵️ secret agent mode</T>}
      </svg>
      {f > 150 && <Pill text="mostly a costume" x={540} y={1330} at={150} bg={RED} size={54} />}
      <Huh mood="shocked" x={170} y={1020} h={190} at={140} />
    </AbsoluteFill>
  );
};

const Job: React.FC = () => {
  const f = useCurrentFrame();
  const sites = ['cat-videos.com', 'gift-ideas.shop', 'how-to-tie-a-tie', 'pizza-near-me'];
  const close = 120;
  const wipe = (i: number) => interpolate(f, [close + 15 + i * 12, close + 27 + i * 12], [0, 1], {...clamp, easing: ease});
  const crumbs = (i: number) => interpolate(f, [close + 60 + i * 8, close + 80 + i * 8], [1, 0], clamp);
  const click = f > close - 10 && f < close + 6;
  return (
    <AbsoluteFill>
      <Big y={130} size={84} color="#fff">one job, done well:</Big>
      {f > 30 && <Big y={240} size={96} color={YEL} at={30}>it forgets</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={S(540, 820, pop(f, 4))}>
          <Browser x={540} y={820} w={760} h={560} bar={DARK} body={CREAM}>
            <T x={380} y={120} size={44} fill={ORG}>🕘 history</T>
            {sites.map((s, i) => (
              <g key={s} opacity={1 - wipe(i)} transform={`translate(${-500 * wipe(i)} 0)`}>
                <rect x={60} y={150 + i * 80} width={440} height={60} rx={14} fill="#fff" stroke={INK} strokeWidth={4} />
                <text x={80} y={192 + i * 80} fontFamily="B6" fontSize={34} fill={INK}>{s}</text>
              </g>
            ))}
            {[0, 1, 2].map((i) => <Cookie key={i} x={600 + (i % 2) * 70} y={200 + i * 110} r={42} s={crumbs(i)} />)}
            <T x={630} y={130} size={36} fill={ORG}>cookies</T>
          </Browser>
          {/* close button */}
          <circle cx={815} cy={570} r={30} fill={click ? RED : '#ffffff55'} stroke={INK} strokeWidth={5} />
          <T x={815} y={584} size={40} fill="#fff">✕</T>
        </g>
        {f > close - 30 && <text x={860 + interpolate(f, [close - 30, close], [120, 0], clamp)} y={650} fontSize={110}>👆</text>}
      </svg>
      {f > close + 90 && <Pill text="history + cookies: gone ✓" x={540} y={1300} at={close + 90} bg={TEAL} color={INK} size={52} />}
    </AbsoluteFill>
  );
};

const MythOne: React.FC = () => {
  const f = useCurrentFrame();
  const walk = interpolate(f, [70, 200], [140, 520], {...clamp, easing: ease});
  const look = interpolate(f, [70, 200], [-1, 0.2], clamp);
  const tag = pop(f, 150);
  return (
    <AbsoluteFill>
      <Counter n={1} of={4} y={130} color={RED} />
      <SwapCards before="websites can't see you" after="every site sees you arrive" label="fact:" at={8} y={230} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Shop x={790} y={1330} s={0.95} look={look} color={TEAL} />
        <Spy x={walk} y={1180 + Math.abs(Math.sin(f / 5)) * -14} s={0.45} />
        {f > 150 && (
          <g transform={S(walk, 1000, tag)}>
            <rect x={walk - 170} y={950} width={340} height={70} rx={18} fill={YEL} stroke={INK} strokeWidth={6} />
            <text x={walk} y={998} textAnchor="middle" fontFamily="B8" fontSize={38} fill={INK}>IP 203.0.113.7</text>
            <line x1={walk} y1={1020} x2={walk} y2={1080} stroke={INK} strokeWidth={5} strokeDasharray="10 8" />
          </g>
        )}
      </svg>
      {f > 170 && <Pill text="your internet address tags along" x={540} y={1380} at={170} bg={ORG} size={42} />}
    </AbsoluteFill>
  );
};

const MythTwo: React.FC = () => {
  const f = useCurrentFrame();
  const strike = interpolate(f, [55, 70], [0, 1], clamp);
  const t = f / 30;
  const eyes = [{x: 300, lab: '🏫 school', at: 110}, {x: 540, lab: '🏢 work', at: 135}, {x: 780, lab: '🏠 home wifi', at: 160}];
  return (
    <AbsoluteFill>
      <Counter n={2} of={4} y={130} color={ORG} />
      <div style={{position: 'absolute', top: 230, width: '100%', textAlign: 'center'}}>
        <span style={{position: 'relative', display: 'inline-block', fontFamily: 'B8', fontSize: 64, color: '#ffffffcc', transform: `scale(${pop(f, 6)})`}}>
          “my boss can't see it”
          <span style={{position: 'absolute', left: -10, right: -10, top: '50%', height: 12, background: RED, borderRadius: 6, transformOrigin: 'left', transform: `scaleX(${strike}) rotate(-3deg)`}} />
        </span>
      </div>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Laptop x={180} y={1060} s={0.95} screen={DARK} />
        <Router x={540} y={1060} t={t} />
        {/* internet cloud */}
        <g transform="translate(900 1000)">
          <ellipse rx={130} ry={70} fill="#fff" stroke={INK} strokeWidth={7} />
          <T x={0} y={18} size={46} fill={SKY}>internet</T>
        </g>
        <line x1={300} y1={1060} x2={430} y2={1040} stroke={YEL} strokeWidth={12} strokeLinecap="round" />
        <line x1={650} y1={1040} x2={770} y2={1010} stroke={YEL} strokeWidth={12} strokeLinecap="round" />
        {[0, 1, 2, 3].map((i) => {
          const k = ((t * 0.9 + i / 4) % 1);
          const px = 300 + k * 470, py = 1060 - k * 50;
          return <rect key={i} x={px - 20} y={py - 32} width={40} height={30} rx={6} fill={PINK} stroke={INK} strokeWidth={4} />;
        })}
        {eyes.map((e, i) => f > e.at && (
          <g key={i} transform={S(e.x, 720, pop(f, e.at))}>
            <line x1={e.x} y1={760} x2={540 + (e.x - 540) * 0.3} y2={980} stroke={INK} strokeWidth={6} strokeDasharray="12 10" />
            <Eye x={e.x} y={720} look={Math.sin(t * 2 + i)} open={1 - 0.9 * Math.max(0, Math.sin(f / 23 + i) - 0.92) * 12} />
            <T x={e.x} y={650} size={42} fill={YEL}>{e.lab}</T>
          </g>
        ))}
      </svg>
      {f > 190 && <Pill text="whoever runs the network may see it" x={540} y={1310} at={190} bg={RED} size={42} />}
      <Huh mood="thinking" x={940} y={420} h={170} at={60} flip />
    </AbsoluteFill>
  );
};

const MythThree: React.FC = () => {
  const f = useCurrentFrame();
  const shrink = interpolate(f, [100, 130], [1, 0], {...clamp, easing: ease});
  const stay = pop(f, 140, 8);
  return (
    <AbsoluteFill>
      <Counter n={3} of={4} y={130} color={TEAL} />
      <SwapCards before="it leaves zero trace" after="downloads + bookmarks stay" label="fact:" at={8} y={230} />
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* desktop */}
        <rect x={90} y={900} width={900} height={420} rx={30} fill={'#3B4C8A'} stroke={INK} strokeWidth={8} />
        {shrink > 0.02 && (
          <g transform={S(540, 1090, shrink)}>
            <Spy x={540} y={1090} s={0.6} />
          </g>
        )}
        {f > 100 && f < 140 && <T x={540} y={1100} size={70} fill={YEL} o={1 - shrink}>poof!</T>}
        <g transform={S(300, 1090, f > 130 ? stay : 0)}>
          <FileIcon x={300} y={1080} s={0.9} label="download.zip" />
        </g>
        <g transform={S(780, 1090, f > 130 ? stay : 0)}>
          <Bookmark x={780} y={1070} s={1} />
          <T x={780} y={1210} size={40} fill={YEL}>bookmark</T>
        </g>
      </svg>
      {f > 170 && <Pill text="still here! 👀" x={540} y={860} at={170} bg={PINK} size={54} />}
    </AbsoluteFill>
  );
};

const MythFour: React.FC = () => {
  const f = useCurrentFrame();
  const bx = interpolate(f, [70, 170], [980, 650], {...clamp, easing: ease});
  const inside = f > 170;
  const nope = pop(f, 60, 8);
  const shieldCross = interpolate(f, [40, 55], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Counter n={4} of={4} y={130} color={GREEN} />
      <Big y={220} size={70} color="#fff">“it blocks hackers”</Big>
      {f > 60 && (
        <div style={{position: 'absolute', top: 330, width: '100%', textAlign: 'center'}}>
          <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 120, color: RED, border: `10px solid ${RED}`, borderRadius: 24, padding: '0 36px', background: '#14142Bcc', transform: `rotate(-8deg) scale(${2 - nope})`, opacity: nope}}>NOPE</span>
        </div>
      )}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* shield, crossed */}
        <g transform="translate(200 720)">
          <path d="M 0 -110 L 90 -75 Q 90 40 0 110 Q -90 40 -90 -75 Z" fill={SKY} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          <line x1={-90} y1={-90} x2={-90 + 180 * shieldCross} y2={-90 + 180 * shieldCross} stroke={RED} strokeWidth={16} strokeLinecap="round" />
          <T x={0} y={160} size={40} fill={YEL}>no virus shield</T>
        </g>
        <Spy x={420} y={1080} s={0.75} sweat={inside} rot={inside ? Math.sin(f) * 3 : 0} />
        <Bug x={bx} y={1120 + Math.sin(f / 4) * 8} s={0.8} t={f / 30} />
        {inside && <T x={680} y={940} size={56} fill={YEL}>😈 hi!</T>}
      </svg>
      {f > 185 && <Pill text="it just has a short memory 🧠" x={540} y={1340} at={185} bg={PURPLE} size={46} />}
    </AbsoluteFill>
  );
};

const History: React.FC = () => {
  const f = useCurrentFrame();
  const line = interpolate(f, [10, 60], [0, 1], {...clamp, easing: ease});
  const a = pop(f, 60), b = pop(f, 170);
  return (
    <AbsoluteFill>
      <Big y={130} size={80} color="#fff">older than you think</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Arrow d="M 100 800 L 980 800" color={GREY} progress={line} w={16} />
        {/* 2005 */}
        <g transform={S(270, 800, a)}>
          <circle cx={270} cy={800} r={30} fill={SKY} stroke={INK} strokeWidth={7} />
          <rect x={120} y={430} width={300} height={260} rx={30} fill={CREAM} stroke={INK} strokeWidth={7} />
          <text x={270} y={530} textAnchor="middle" fontFamily="B8" fontSize={90} fill={INK}>2005</text>
          <text x={270} y={600} textAnchor="middle" fontFamily="B8" fontSize={42} fill={ORG}>Safari: private</text>
          <text x={270} y={650} textAnchor="middle" fontFamily="B8" fontSize={42} fill={ORG}>browsing</text>
          <line x1={270} y1={690} x2={270} y2={770} stroke={INK} strokeWidth={6} />
        </g>
        {/* 2008 */}
        <g transform={S(720, 800, b)}>
          <circle cx={720} cy={800} r={30} fill={PINK} stroke={INK} strokeWidth={7} />
          <line x1={720} y1={830} x2={720} y2={900} stroke={INK} strokeWidth={6} />
          <rect x={560} y={900} width={320} height={130} rx={30} fill={CREAM} stroke={INK} strokeWidth={7} />
          <text x={720} y={990} textAnchor="middle" fontFamily="B8" fontSize={90} fill={INK}>2008</text>
          <Spy x={720} y={1230} s={0.42} />
        </g>
        <T x={720} y={1400} size={44} fill={YEL} o={b}>the incognito spy arrives</T>
      </svg>
      {f > 230 && <Pill text="20+ years of “private”" x={270} y={1000} at={230} bg={TEAL} color={INK} size={42} />}
    </AbsoluteFill>
  );
};

const Lawsuit: React.FC = () => {
  const f = useCurrentFrame();
  const bangs = [60, 90];
  const hit = bangs.some((b) => f >= b && f < b + 6);
  const rot = bangs.reduce((r, b) => r + (f >= b - 14 && f < b ? interpolate(f, [b - 14, b], [-35, 0]) : 0), 0) || (hit ? 0 : -20);
  const shred = interpolate(f, [130, 260], [0, 1], clamp);
  return (
    <AbsoluteFill>
      <Slam words={['2024']} at={2} y={120} size={160} />
      {f > 40 && <Pill text="giant lawsuit over private browsing" x={540} y={340} at={40} bg={ORG} size={44} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* paper stack feeding shredder */}
        {Array.from({length: 7}).map((_, i) => {
          const k = Math.max(0, Math.min(1, shred * 7 - i));
          return (
            <g key={i} transform={`translate(${300} ${620 + i * -14 + k * 260})`} opacity={k > 0.95 ? 0 : 1}>
              <rect x={-110} y={0} width={220} height={150} rx={10} fill="#fff" stroke={INK} strokeWidth={5} />
              {[30, 60, 90].map((ly) => <rect key={ly} x={-80} y={ly} width={160} height={10} rx={5} fill={GREY} />)}
            </g>
          );
        })}
        {/* shredder */}
        <rect x={150} y={880} width={300} height={140} rx={20} fill={DARK} stroke={INK} strokeWidth={8} />
        <rect x={180} y={870} width={240} height={20} rx={8} fill={INK} />
        {shred > 0.05 && Array.from({length: 9}).map((_, i) => (
          <rect key={i} x={170 + i * 30} y={1020} width={14} height={40 + ((f * 7 + i * 37) % 180)} fill="#fff" stroke={INK} strokeWidth={3} />
        ))}
        <rect x={130} y={1200} width={340} height={40} rx={10} fill={'#3B4C8A'} stroke={INK} strokeWidth={6} />
        {/* gavel */}
        <Gavel x={790} y={760} rot={rot} s={1.1} />
        <rect x={660} y={850} width={260} height={50} rx={14} fill={BROWN} stroke={INK} strokeWidth={6} />
        {hit && <T x={790} y={830} size={70} fill={YEL}>BANG!</T>}
      </svg>
      {f > 120 && (
        <div style={{position: 'absolute', top: 1000, left: 520, width: 520, textAlign: 'center', fontFamily: 'B8', color: '#fff', textShadow: OUT, transform: `scale(${pop(f, 120)})`}}>
          <div style={{fontSize: 92, color: YEL}}>billions</div>
          <div style={{fontSize: 50}}>of records deleted</div>
        </div>
      )}
      <Huh mood="shocked" x={950} y={1220} h={140} at={150} />
    </AbsoluteFill>
  );
};

const Verdict: React.FC = () => {
  const f = useCurrentFrame();
  const g = pop(f, 30);
  const yes = pop(f, 90), no = pop(f, 160);
  return (
    <AbsoluteFill>
      <Big y={130} size={84} color={YEL}>so what's it for?</Big>
      {f > 80 && <Big y={830} size={56} color="#fff" at={80}>it hides your stuff…</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Laptop x={330} y={720} s={1.3} screen={'#E8E2F5'} />
        <g transform={S(330, 610, g)}>
          <Gift x={330} y={620} s={0.8} />
        </g>
        {/* family peeking */}
        {[0, 1].map((i) => (
          <g key={i} transform={`translate(${640 + i * 140} ${620 + Math.sin(f / 8 + i) * 8})`}>
            <circle r={55} fill={'#F2C29B'} stroke={INK} strokeWidth={6} />
            <circle cx={-18} cy={-5} r={7} fill={INK} />
            <circle cx={18} cy={-5} r={7} fill={INK} />
            <path d="M -15 25 Q 0 15 15 25" fill="none" stroke={INK} strokeWidth={5} strokeLinecap="round" />
            <path d={`M -55 -10 Q -60 -70 0 -70 Q 60 -70 55 -10 Q 30 -45 0 -45 Q -30 -45 -55 -10 Z`} fill={i ? '#2A2A2A' : ORG} stroke={INK} strokeWidth={5} />
            <T x={0} y={-90} size={46} fill={YEL}>?</T>
          </g>
        ))}
      </svg>
      {f > 90 && <div style={{position: 'absolute', left: 70, top: 940, transform: `scale(${yes})`, transformOrigin: 'left', fontFamily: 'B8', fontSize: 50, color: INK, background: GREEN, borderRadius: 30, padding: '12px 30px', boxShadow: OUT}}>✓ from people on your computer</div>}
      {f > 160 && <div style={{position: 'absolute', left: 70, top: 1090, transform: `scale(${no})`, transformOrigin: 'left', fontFamily: 'B8', fontSize: 50, color: '#fff', background: RED, borderRadius: 30, padding: '12px 30px', boxShadow: OUT}}>✗ from the internet</div>}
      <Huh mood="explaining" x={940} y={1180} h={190} at={170} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PURPLE}, job: {C: Job, hue: TEAL}, mythone: {C: MythOne, hue: RED}, mythtwo: {C: MythTwo, hue: ORG},
  myththree: {C: MythThree, hue: SKY}, mythfour: {C: MythFour, hue: GREEN}, history: {C: History, hue: PINK}, lawsuit: {C: Lawsuit, hue: YEL},
  verdict: {C: Verdict, hue: TEAL}, cta: {C: CTA, hue: TEAL},
};
