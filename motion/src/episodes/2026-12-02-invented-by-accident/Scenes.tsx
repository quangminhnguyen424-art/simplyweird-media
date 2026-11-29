import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, Counter, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = '7 things invented by accident';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`, PURPLE = '#9b5cff', LEAF = '#3BB273', BROWN = '#A0703F', BROWN2 = '#7A522B', FUR = '#E8B86A', FUR2 = '#C9944A',
  STEEL = '#C9D2E3', WHEAT = '#F2C46B', WALL = '#B9D7C8', DOH = ['#FF5C8A', '#FFD23F', '#2EC4B6', '#7FB2FF'];

const N7 = 7;
const Year: React.FC<{t: string; x: number; y: number; at: number; bg?: string}> = ({t, x, y, at, bg = '#fff'}) => <Pill text={t} x={x} y={y} at={at} bg={bg} color={INK} size={44} />;
const svg = (children: React.ReactNode) => <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>{children}</svg>;

/* ---------- illustrations ---------- */

const House: React.FC<{p: number}> = ({p}) => (
  <g>
    <Arrow d="M 170 560 L 540 270 L 910 560" color="#fff" progress={p} w={16} />
    <Arrow d="M 230 520 L 230 1040 L 850 1040 L 850 520" color="#fff" progress={p} w={16} />
    <Arrow d="M 720 380 L 720 300 L 790 300 L 790 430" color="#fff" progress={p} w={12} />
  </g>
);

const Note: React.FC<{c?: string; lines?: boolean}> = ({c = YEL, lines = true}) => (
  <g>
    <path d="M -130 -130 L 130 -130 L 130 80 L 80 130 L -130 130 Z" fill={c} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
    <path d="M 130 80 L 85 85 L 80 130 Z" fill="#E0B32A" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    {lines && [-60, -10, 40].map((y, i) => <path key={i} d={`M -90 ${y} L ${i === 2 ? 30 : 90} ${y}`} stroke="#C99A1F" strokeWidth={9} strokeLinecap="round" />)}
  </g>
);

const Book: React.FC = () => (
  <g>
    <rect x={-210} y={-150} width={420} height={300} rx={20} fill={RED} stroke={INK} strokeWidth={10} />
    <rect x={-190} y={120} width={380} height={22} fill={CREAM} stroke={INK} strokeWidth={6} />
    <path d="M -150 -60 L 150 -60 M -150 0 L 100 0" stroke="#ffffff88" strokeWidth={12} strokeLinecap="round" />
    <path d="M -20 -110 L 20 -110 M 0 -130 L 0 -40" stroke={YEL} strokeWidth={12} strokeLinecap="round" />
  </g>
);

const Dog: React.FC<{burrs?: number}> = ({burrs = 1}) => {
  const f = useCurrentFrame();
  const wag = Math.sin(f / 3) * 18;
  return (
    <g>
      <path d={`M -190 -30 Q -260 ${-110 + wag} -230 ${-160 + wag}`} fill="none" stroke={INK} strokeWidth={30} strokeLinecap="round" />
      <path d={`M -190 -30 Q -260 ${-110 + wag} -230 ${-160 + wag}`} fill="none" stroke={FUR} strokeWidth={16} strokeLinecap="round" />
      {[-140, -70, 70, 140].map((x, i) => <rect key={i} x={x - 22} y={40} width={44} height={110} rx={18} fill={FUR2} stroke={INK} strokeWidth={8} />)}
      <ellipse cx={0} cy={0} rx={220} ry={95} fill={FUR} stroke={INK} strokeWidth={10} />
      <ellipse cx={210} cy={-90} rx={95} ry={85} fill={FUR} stroke={INK} strokeWidth={10} />
      <path d="M 160 -160 Q 120 -100 150 -40 Q 190 -90 190 -150 Z" fill={FUR2} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
      <ellipse cx={295} cy={-70} rx={22} ry={17} fill={INK} />
      <circle cx={235} cy={-110} r={11} fill={INK} />
      <path d="M 250 -40 Q 270 -25 290 -40" fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      {[[-120, -40], [-30, 20], [60, -50], [-80, 40], [130, 10], [20, -70]].map(([x, y], i) => (
        <g key={i} transform={`translate(${x} ${y}) scale(${burrs})`}><Burr r={22} /></g>
      ))}
    </g>
  );
};

const Burr: React.FC<{r: number}> = ({r}) => (
  <g>
    {Array.from({length: 12}).map((_, i) => {
      const a = (i / 12) * Math.PI * 2;
      return <path key={i} d={`M 0 0 L ${Math.cos(a) * r * 1.6} ${Math.sin(a) * r * 1.6}`} stroke={BROWN2} strokeWidth={r * 0.22} strokeLinecap="round" />;
    })}
    <circle r={r} fill={BROWN} stroke={INK} strokeWidth={Math.max(3, r * 0.2)} />
  </g>
);

const Hook: React.FC<{x: number; y: number; s?: number; c?: string}> = ({x, y, s = 1, c = BROWN}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <path d="M 0 60 L 0 -20 Q 0 -50 25 -50 Q 50 -50 50 -25" fill="none" stroke={INK} strokeWidth={20} strokeLinecap="round" />
    <path d="M 0 60 L 0 -20 Q 0 -50 25 -50 Q 50 -50 50 -25" fill="none" stroke={c} strokeWidth={9} strokeLinecap="round" />
  </g>
);

const Cup: React.FC<{ice: number}> = ({ice}) => (
  <g>
    <path d="M -110 -120 L 110 -120 L 85 140 L -85 140 Z" fill="#ffffff30" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -100 -70 L 100 -70 L 83 130 L -83 130 Z" fill={ice > 0.5 ? '#FF7FA8' : '#FF5C8A'} />
    <path d="M -100 -70 L 100 -70 L 83 130 L -83 130 Z" fill="#E6F6FF" opacity={ice * 0.55} />
    {ice > 0.2 && [[-60, -40], [40, 10], [-20, 70], [50, 90]].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`} opacity={interpolate(ice, [0.2 + i * 0.15, 0.4 + i * 0.15], [0, 1], clamp)}>
        {[0, 60, 120].map((a) => <rect key={a} x={-3} y={-16} width={6} height={32} rx={3} fill="#fff" transform={`rotate(${a})`} />)}
      </g>
    ))}
  </g>
);

const Pop: React.FC = () => (
  <g>
    <rect x={-22} y={100} width={44} height={170} rx={18} fill={WHEAT} stroke={INK} strokeWidth={8} />
    <path d="M -95 -150 Q -95 -200 0 -200 Q 95 -200 95 -150 L 95 120 L -95 120 Z" fill="#FF5C8A" stroke={INK} strokeWidth={10} strokeLinejoin="round" />
    <path d="M -60 -150 L -60 60" stroke="#ffffff77" strokeWidth={18} strokeLinecap="round" />
    <circle cx={-30} cy={-40} r={10} fill={INK} /><circle cx={30} cy={-40} r={10} fill={INK} />
    <path d="M -25 0 Q 0 25 25 0" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
  </g>
);

type P2 = {x: number; y: number};
/** A slinky between tail and head (both = bottom ring centres). At rest (tail == head) it is a stack of rings; apart, it arches. */
const Coil: React.FC<{tail: P2; head: P2; arc: number}> = ({tail, head, arc}) => {
  const n = 20;
  const dist = Math.hypot(head.x - tail.x, head.y - tail.y);
  const spread = Math.min(1, dist / 160);
  const cx = (tail.x + head.x) / 2, cy = Math.min(tail.y, head.y) - arc;
  const rings = Array.from({length: n}).map((_, i) => {
    const t = i / (n - 1);
    const px = (1 - t) * (1 - t) * tail.x + 2 * (1 - t) * t * cx + t * t * head.x;
    const py = (1 - t) * (1 - t) * tail.y + 2 * (1 - t) * t * cy + t * t * head.y;
    const dx = 2 * (1 - t) * (cx - tail.x) + 2 * t * (head.x - cx), dy = 2 * (1 - t) * (cy - tail.y) + 2 * t * (head.y - cy);
    const pathAng = (Math.atan2(dy, dx) * 180) / Math.PI;
    const restY = tail.y - (i - (n - 1) * 0) * 6;
    const x = spread * px + (1 - spread) * tail.x, y = spread * py + (1 - spread) * restY;
    const ang = spread * pathAng + (1 - spread) * -90;
    return {x, y, ang};
  });
  return (
    <g>
      {rings.map((r, i) => <ellipse key={i} cx={r.x} cy={r.y} rx={13} ry={58} fill="none" stroke={INK} strokeWidth={13} transform={`rotate(${r.ang} ${r.x} ${r.y})`} />)}
      {rings.map((r, i) => <ellipse key={'c' + i} cx={r.x} cy={r.y} rx={13} ry={58} fill="none" stroke={i % 2 ? '#E6ECF5' : STEEL} strokeWidth={6} transform={`rotate(${r.ang} ${r.x} ${r.y})`} />)}
    </g>
  );
};

/* ---------- scenes ---------- */

const HookScene: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [4, 50], [0, 1], {...clamp, easing: ease});
  const icons = ['📝', '🐕', '🍭', '💧', '🌀', '🎨', '🥣'];
  const stamp = spring({frame: f - 150, fps: FPS, config: {damping: 8, stiffness: 200}});
  return (
    <AbsoluteFill>
      <Slam words={['TOTAL', 'ACCIDENTS']} at={4} y={120} size={116} gap={10} />
      {svg(<House p={p} />)}
      {icons.map((ic, i) => {
        const s = spring({frame: f - 45 - i * 9, fps: FPS, config: {damping: 9}});
        const col = i % 4, row = Math.floor(i / 4);
        const x = row === 0 ? 300 + col * 160 : 380 + col * 160, y = row === 0 ? 690 : 870;
        return <div key={i} style={{position: 'absolute', left: x - 70, top: y - 70, width: 140, height: 140, borderRadius: 34, background: '#ffffff1c', border: `6px solid ${[PINK, YEL, TEAL, ORG][i % 4]}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 84, transform: `scale(${s}) rotate(${(1 - s) * 25 + Math.sin(f / 8 + i) * 4}deg)`, boxShadow: OUT}}>{f > 105 + i * 4 ? ic : '?'}</div>;
      })}
      {f > 148 && <div style={{position: 'absolute', top: 1140, width: '100%', textAlign: 'center', transform: `scale(${2 - stamp}) rotate(-8deg)`, opacity: Math.min(1, stamp * 2)}}>
        <span style={{display: 'inline-block', fontFamily: 'B8', fontSize: 120, color: RED, border: `12px solid ${RED}`, borderRadius: 26, padding: '0 40px', background: '#14142Bcc'}}>OOPS!</span>
      </div>}
      <Huh mood="shocked" x={930} y={360} h={230} at={30} flip />
    </AbsoluteFill>
  );
};

const PostIt: React.FC = () => {
  const f = useCurrentFrame();
  const drop = spring({frame: f - 6, fps: FPS, config: {damping: 11}});
  const peel = interpolate(f, [45, 70], [0, 1], {...clamp, easing: ease});
  const fall = interpolate(f, [70, 100], [0, 1], {...clamp, easing: Easing2});
  const book = spring({frame: f - 125, fps: FPS, config: {damping: 11}});
  const slide = interpolate(f, [150, 185], [0, 1], {...clamp, easing: ease});
  const onBook = f >= 120;
  return (
    <AbsoluteFill>
      <Counter n={1} of={N7} color={YEL} />
      <Pill text="sticky notes" x={540} y={260} at={4} bg={YEL} color={INK} size={56} />
      {svg(<>
        {/* the wall the note fails to stick to */}
        {!onBook && <rect x={140} y={380} width={800} height={560} rx={30} fill="#ffffff14" stroke="#ffffff55" strokeWidth={6} strokeDasharray="20 14" />}
        {!onBook && <g transform={`translate(${540 + fall * 120} ${600 - (1 - drop) * 500 + fall * 520}) rotate(${peel * 18 + fall * 70}) scale(${drop})`}><Note /></g>}
        {onBook && <g transform={`translate(540 ${760}) scale(${book})`}>
          <g transform={`translate(${60 + (1 - slide) * 420} ${-150}) rotate(${(1 - slide) * 25}) scale(0.7)`}><Note lines={false} /></g>
          <Book />
        </g>}
      </>)}
      {f > 50 && f < 120 && <Pill text="glue too weak 😬" x={540} y={1060} at={50} bg={RED} size={48} />}
      {f > 80 && f < 120 && <Year t="1968" x={830} y={420} at={80} />}
      {f > 185 && <Pill text="perfect bookmark ✅" x={540} y={1130} at={185} bg={TEAL} size={50} />}
      {f > 140 && <Pill text="hymn book 🎵" x={540} y={1000} at={140} bg="#fff" color={INK} size={42} />}
    </AbsoluteFill>
  );
};
function Easing2(t: number) { return t * t; }

const Velcro: React.FC = () => {
  const f = useCurrentFrame();
  const ds = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const burrs = spring({frame: f - 30, fps: FPS, config: {damping: 9}});
  const lens = spring({frame: f - 95, fps: FPS, config: {damping: 11}});
  const strip = interpolate(f, [175, 215], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Counter n={2} of={N7} color={TEAL} />
      <Pill text="Velcro" x={540} y={260} at={4} bg={TEAL} size={58} />
      {svg(<>
        <g transform={`translate(${430 - (1 - ds) * 400} 560) scale(${0.95 * ds})`}><Dog burrs={burrs} /></g>
        {f > 90 && <g>
          <path d="M 470 560 L 640 830" stroke="#fff" strokeWidth={5} strokeDasharray="12 10" opacity={lens} />
          <g transform={`translate(700 980) scale(${lens})`}>
            <circle r={230} fill="#0E2238" stroke="#fff" strokeWidth={12} />
            <g transform={`rotate(${f * 0.6})`}><Burr r={62} /></g>
            {Array.from({length: 10}).map((_, i) => {
              const a = (i / 10) * Math.PI * 2 + f / 90;
              return <g key={i} transform={`rotate(${(a * 180) / Math.PI + 90} ${Math.cos(a) * 150} ${Math.sin(a) * 150})`}><Hook x={Math.cos(a) * 150} y={Math.sin(a) * 150} s={0.8} c={YEL} /></g>;
            })}
          </g>
        </g>}
      </>)}
      {f > 40 && <Year t="1941 🇨🇭" x={220} y={420} at={40} />}
      {f > 120 && <Pill text="🔍 hundreds of tiny hooks" x={430} y={1290} at={120} bg={YEL} color={INK} size={44} />}
      {f > 175 && <div style={{position: 'absolute', left: 60, top: 820, width: 330, opacity: strip}}>
        <div style={{height: 46, background: SKY, border: `6px solid ${INK}`, borderRadius: 12, transform: `translateY(${(1 - strip) * -60}px)`}} />
        <div style={{height: 46, marginTop: 6, background: PINK, border: `6px solid ${INK}`, borderRadius: 12, transform: `translateY(${(1 - strip) * 60}px)`}} />
        <div style={{fontFamily: 'B8', fontSize: 40, color: '#fff', textShadow: OUT, textAlign: 'center', marginTop: 10}}>hooks + loops</div>
      </div>}
    </AbsoluteFill>
  );
};

const Popsicle: React.FC = () => {
  const f = useCurrentFrame();
  const cs = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const night = interpolate(f, [30, 70], [0, 1], {...clamp, easing: ease});
  const ice = interpolate(f, [70, 150], [0, 1], clamp);
  const temp = interpolate(f, [60, 150], [0, 1], {...clamp, easing: ease});
  const out = spring({frame: f - 170, fps: FPS, config: {damping: 8}});
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: `linear-gradient(#0A0F2Ecc, #14142B00)`, opacity: night}} />
      <Counter n={3} of={N7} color={SKY} />
      <Pill text="the popsicle" x={540} y={260} at={4} bg={SKY} color={INK} size={56} />
      {svg(<>
        {/* moon + stars */}
        <g opacity={night} transform={`translate(860 ${470 - night * 40})`}>
          <circle r={70} fill={CREAM} stroke={INK} strokeWidth={8} /><circle cx={30} cy={-20} r={60} fill="#1E2450" />
        </g>
        {Array.from({length: 9}).map((_, i) => <circle key={i} cx={120 + random('sx' + i) * 840} cy={380 + random('sy' + i) * 300} r={4 + 3 * Math.abs(Math.sin(f / 9 + i))} fill="#fff" opacity={night} />)}
        {/* thermometer */}
        <g transform="translate(170 760)" opacity={night}>
          <rect x={-26} y={-200} width={52} height={330} rx={26} fill="#fff" stroke={INK} strokeWidth={8} />
          <circle cy={150} r={48} fill={SKY} stroke={INK} strokeWidth={8} />
          <rect x={-12} y={-170 + temp * 200} width={24} height={300 - temp * 200} rx={12} fill={SKY} />
        </g>
        {/* cup with stick, popsicle pops out */}
        {f < 175 && <g transform={`translate(560 ${880}) scale(${cs})`}>
          <rect x={-16} y={-280} width={32} height={260} rx={12} fill={WHEAT} stroke={INK} strokeWidth={8} transform={`rotate(${8 - ice * 8})`} />
          <Cup ice={ice} />
        </g>}
        {f >= 170 && <g transform={`translate(560 ${880 - out * 260}) rotate(${Math.sin(f / 4) * 6}) scale(${0.9 + out * 0.2})`}><Pop /></g>}
        {f >= 170 && <g transform="translate(560 1080)" opacity={0.5}><path d="M -110 -120 L 110 -120 L 85 140 L -85 140 Z" fill="none" stroke="#fff" strokeWidth={6} strokeDasharray="14 10" /></g>}
      </>)}
      {f > 20 && <Pill text="age 11 🧒" x={300} y={420} at={20} bg={PINK} size={44} />}
      {f > 60 && <Year t="❄️ 1905, overnight" x={540} y={1250} at={60} bg={CREAM} />}
      {f > 200 && <Slam words={['FROZEN!']} at={200} y={1290} size={96} color={SKY} />}
    </AbsoluteFill>
  );
};

const Glue: React.FC = () => {
  const f = useCurrentFrame();
  const ls = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const cross = interpolate(f, [55, 75], [0, 1], {...clamp, easing: ease});
  const drip = interpolate(f, [80, 110], [0, 1], {...clamp, easing: ease});
  const things = [{e: '🥄', x: 160, y: 520}, {e: '✏️', x: 920, y: 560}, {e: '🪙', x: 180, y: 1040}, {e: '🔑', x: 900, y: 1060}, {e: '🧦', x: 540, y: 1240}];
  return (
    <AbsoluteFill>
      <Counter n={4} of={N7} color={ORG} />
      <Pill text="super glue" x={540} y={260} at={4} bg={ORG} size={56} />
      {svg(<>
        {/* the goal: a clear plastic lens with crosshair */}
        <g transform={`translate(540 ${640}) scale(${ls * (1 - drip * 0.45)})`} opacity={1 - drip * 0.4}>
          <circle r={190} fill="#E6F6FF55" stroke={INK} strokeWidth={14} />
          <circle r={190} fill="none" stroke={STEEL} strokeWidth={6} />
          <path d="M -150 0 L 150 0 M 0 -150 L 0 150" stroke={INK} strokeWidth={6} />
          <circle r={40} fill="none" stroke={RED} strokeWidth={6} />
          <path d="M -110 -120 Q -60 -160 0 -165" fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round" opacity={0.7} />
        </g>
        <Arrow d="M 340 440 L 740 840" color={RED} progress={cross} w={22} />
        <Arrow d="M 740 440 L 340 840" color={RED} progress={cross} w={22} />
        {/* goo blob */}
        {f > 80 && <g transform={`translate(540 ${880}) scale(${drip})`}>
          <path d={`M -170 0 C -170 -110 -60 -150 0 -150 C 80 -150 170 -100 170 0 C 170 60 120 ${90 + Math.sin(f / 6) * 10} 60 80 C 40 140 0 ${150 + Math.sin(f / 5) * 12} -20 90 C -80 110 -170 80 -170 0 Z`} fill="#F4F0C8" stroke={INK} strokeWidth={10} />
          <circle cx={-50} cy={-40} r={12} fill={INK} /><circle cx={50} cy={-40} r={12} fill={INK} />
          <path d="M -30 10 Q 0 35 30 10" fill="none" stroke={INK} strokeWidth={8} strokeLinecap="round" />
        </g>}
      </>)}
      {f > 30 && <Pill text="goal: clear plastic sights 🎯" x={540} y={400} at={30} bg="#fff" color={INK} size={40} />}
      {f > 40 && <Year t="1942" x={170} y={340} at={40} bg={CREAM} />}
      {things.map((t, i) => {
        const at = 120 + i * 14;
        const k = interpolate(f, [at, at + 14], [0, 1], {...clamp, easing: ease});
        const x = t.x + (540 + (i - 2) * 70 - t.x) * k, y = t.y + (860 + (i % 2 ? 40 : -40) - t.y) * k;
        return f > at - 10 ? <div key={i} style={{position: 'absolute', left: x - 50, top: y - 50, fontSize: 90, transform: `rotate(${k * (i % 2 ? 25 : -25)}deg)`}}>{t.e}</div> : null;
      })}
      {f > 195 && <Slam words={['STUCK!']} at={195} y={1150} size={110} color={ORG} />}
    </AbsoluteFill>
  );
};

const Slinky: React.FC = () => {
  const f = useCurrentFrame();
  // stairs: 4 steps going down to the right. The slinky flips from step to step.
  const steps = [[120, 560], [340, 700], [560, 840], [780, 980]];
  const hop = Math.min(2.999, Math.max(0, (f - 15) / 38));
  const k = Math.floor(hop), t = ease(hop - k);
  const [ax, ay] = steps[k], [bx, by] = steps[k + 1];
  const fromX = ax + 90, fromY = ay + 36, toX = bx + 90, toY = by + 36;
  const tail = {x: fromX + (toX - fromX) * Math.max(0, t * 2 - 1), y: fromY + (toY - fromY) * Math.max(0, t * 2 - 1)};
  const head = {x: fromX + (toX - fromX) * Math.min(1, t * 2), y: fromY + (toY - fromY) * Math.min(1, t * 2)};
  const arc = 170 * Math.sin(t * Math.PI);
  const sold = f > 140;
  return (
    <AbsoluteFill>
      <Counter n={5} of={N7} color={PINK} />
      <Pill text="the Slinky" x={540} y={260} at={4} bg={PINK} size={56} />
      {svg(<>
        {steps.map(([x, y], i) => <rect key={i} opacity={sold ? 0.3 : 1} x={x - 40} y={y + 50} width={260} height={1300 - y} fill={i % 2 ? '#C58B5A' : '#D9A06C'} stroke={INK} strokeWidth={9} />)}
        <g opacity={sold ? 0.25 : 1}><Coil tail={tail} head={head} arc={arc} /></g>
      </>)}
      {f > 30 && !sold && <Pill text="Navy engineer, 1943 ⚓" x={680} y={440} at={30} bg="#fff" color={INK} size={42} />}
      {f > 70 && !sold && <Pill text="it kept walking 😳" x={330} y={1200} at={70} bg={YEL} color={INK} size={46} />}
      {sold && <div style={{position: 'absolute', left: 60, right: 60, top: 520, textAlign: 'center', transform: `scale(${spring({frame: f - 140, fps: FPS, config: {damping: 10}})})`}}>
        <div style={{fontFamily: 'B8', fontSize: 230, color: YEL, lineHeight: 1, textShadow: OUT}}><Count to={400} at={142} len={50} /></div>
        <div style={{fontFamily: 'B8', fontSize: 64, color: '#fff', textShadow: OUT}}>sold out</div>
      </div>}
      {f > 195 && <Pill text="⏱️ under 2 hours" x={540} y={950} at={195} bg={PINK} size={56} />}
      <Huh mood="laughing" x={900} y={1130} h={230} at={150} flip />
    </AbsoluteFill>
  );
};

const PlayDoh: React.FC = () => {
  const f = useCurrentFrame();
  const ws = spring({frame: f - 4, fps: FPS, config: {damping: 12}});
  const wipe = interpolate(f, [30, 110], [0, 1], {...clamp, easing: ease});
  const toy = interpolate(f, [130, 160], [0, 1], {...clamp, easing: ease});
  const bx = 220 + wipe * 640, by = 640 + Math.sin(wipe * Math.PI * 4) * 90;
  const soot = [[260, 560], [400, 720], [520, 590], [650, 730], [780, 600], [860, 720], [330, 650]];
  return (
    <AbsoluteFill>
      <Counter n={6} of={N7} color={RED} />
      <Pill text="Play-Doh" x={540} y={260} at={4} bg={RED} size={56} />
      {svg(<>
        {/* wallpaper */}
        <g transform={`translate(540 640) scale(${ws}) translate(-540 -640)`} opacity={1 - toy * 0.75}>
          <rect x={120} y={430} width={840} height={420} rx={24} fill={WALL} stroke={INK} strokeWidth={10} />
          {Array.from({length: 6}).map((_, i) => <path key={i} d={`M ${190 + i * 140} 450 L ${190 + i * 140} 830`} stroke="#9CC3B0" strokeWidth={10} strokeDasharray="4 30" strokeLinecap="round" />)}
          {soot.map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={60} ry={34} fill="#3A3A48" opacity={bx > x + 20 ? 0 : 0.85} />)}
        </g>
        {/* putty blob */}
        {toy < 1 && <g transform={`translate(${bx} ${by}) rotate(${wipe * 360})`} opacity={1 - toy}>
          <path d="M -70 0 C -70 -50 -30 -70 0 -70 C 40 -70 70 -40 70 0 C 70 50 40 70 0 70 C -40 70 -70 40 -70 0 Z" fill="#F1E6C8" stroke={INK} strokeWidth={9} />
          <ellipse cx={-30} cy={30} rx={26} ry={12} fill="#3A3A48" opacity={wipe * 0.8} />
        </g>}
        {/* toy shapes */}
        {toy > 0 && <g>
          {DOH.map((c, i) => {
            const s = spring({frame: f - 140 - i * 10, fps: FPS, config: {damping: 9}});
            const x = 240 + i * 200, y = 980 + Math.sin(f / 7 + i) * 12;
            return <g key={i} transform={`translate(${x} ${y}) scale(${s})`}>
              {i === 0 && <path d="M 0 -80 L 22 -25 L 80 -25 L 33 10 L 50 70 L 0 35 L -50 70 L -33 10 L -80 -25 L -22 -25 Z" fill={c} stroke={INK} strokeWidth={8} strokeLinejoin="round" />}
              {i === 1 && <path d="M -80 30 Q -40 -60 0 10 Q 40 80 80 -20" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" />}
              {i === 1 && <path d="M -80 30 Q -40 -60 0 10 Q 40 80 80 -20" fill="none" stroke={c} strokeWidth={30} strokeLinecap="round" />}
              {i === 2 && <path d="M 0 60 C -90 0 -60 -70 0 -30 C 60 -70 90 0 0 60 Z" fill={c} stroke={INK} strokeWidth={8} />}
              {i === 3 && <g><circle r={60} fill={c} stroke={INK} strokeWidth={8} /><circle cx={-20} cy={-10} r={8} fill={INK} /><circle cx={20} cy={-10} r={8} fill={INK} /><path d="M -20 18 Q 0 34 20 18" fill="none" stroke={INK} strokeWidth={6} strokeLinecap="round" /></g>}
            </g>;
          })}
        </g>}
      </>)}
      {f > 25 && f < 130 && <Pill text="🧽 wallpaper cleaner" x={540} y={930} at={25} bg={CREAM} color={INK} size={48} />}
      {f > 150 && <Pill text="👩‍🏫 a teacher's idea" x={540} y={560} at={150} bg={YEL} color={INK} size={50} />}
      {f > 175 && <Year t="toy since 1956" x={540} y={1200} at={175} bg={TEAL} />}
    </AbsoluteFill>
  );
};

const Flakes: React.FC = () => {
  const f = useCurrentFrame();
  const ps = spring({frame: f - 4, fps: FPS, config: {damping: 11}});
  const clock = interpolate(f, [25, 95], [0, 1], {...clamp, easing: ease});
  const roll = interpolate(f, [110, 160], [0, 1], {...clamp, easing: ease});
  const crack = interpolate(f, [160, 200], [0, 1], {...clamp, easing: ease});
  const onRoll = f >= 105;
  return (
    <AbsoluteFill>
      <Counter n={7} of={N7} color={ORG} />
      <Pill text="cereal flakes" x={540} y={260} at={4} bg={WHEAT} color={INK} size={56} />
      {svg(<>
        {!onRoll && <g transform={`translate(480 760) scale(${ps})`}>
          {/* pot of boiled wheat */}
          {[0, 1, 2].map((i) => <path key={i} d={`M ${-60 + i * 60} -170 q 20 -40 0 -80 q -20 -40 0 -80`} fill="none" stroke="#ffffff66" strokeWidth={10} strokeLinecap="round" opacity={1 - clock} transform={`translate(0 ${-((f * 2 + i * 30) % 40)})`} />)}
          <rect x={-230} y={-150} width={460} height={260} rx={40} fill="#8892AE" stroke={INK} strokeWidth={10} />
          <rect x={-260} y={-170} width={520} height={50} rx={22} fill="#A3ACC5" stroke={INK} strokeWidth={10} />
          <ellipse cx={0} cy={-150} rx={200} ry={30} fill={WHEAT} stroke={INK} strokeWidth={7} />
        </g>}
        {!onRoll && <g transform={`translate(860 520) scale(${spring({frame: f - 20, fps: FPS, config: {damping: 11}})})`}>
          <circle r={110} fill={CREAM} stroke={INK} strokeWidth={10} />
          <path d={`M 0 0 L 0 -70`} stroke={INK} strokeWidth={10} strokeLinecap="round" transform={`rotate(${clock * 720})`} />
          <path d={`M 0 0 L 50 0`} stroke={RED} strokeWidth={10} strokeLinecap="round" transform={`rotate(${clock * 60 - 90})`} />
          <circle r={10} fill={INK} />
        </g>}
        {onRoll && <g>
          {/* dough sheet that breaks into flakes */}
          {Array.from({length: 18}).map((_, i) => {
            const c = i % 6, r = Math.floor(i / 6);
            const x = 260 + c * 95, y = 760 + r * 70;
            const fx = (random('fx' + i) - 0.5) * 260 * crack, fy = crack * (260 + random('fy' + i) * 180);
            const rolled = 260 + roll * 570 > x;
            return <path key={i} d="M -46 -30 L 40 -34 L 48 28 L -40 34 Z" fill={rolled ? '#F7D27E' : WHEAT} stroke={INK} strokeWidth={crack > 0 ? 6 : 0}
              transform={`translate(${x + fx} ${y + fy}) rotate(${crack * (random('fr' + i) - 0.5) * 140}) scale(${1 - crack * 0.45})`} />;
          })}
          {/* rolling pin */}
          <g transform={`translate(${200 + roll * 640} ${830})`} opacity={1 - crack}>
            <rect x={-14} y={-230} width={28} height={70} rx={12} fill={BROWN} stroke={INK} strokeWidth={8} />
            <rect x={-14} y={160} width={28} height={70} rx={12} fill={BROWN} stroke={INK} strokeWidth={8} />
            <rect x={-42} y={-170} width={84} height={340} rx={36} fill="#E9C48A" stroke={INK} strokeWidth={9} />
            {[-110, -30, 50, 130].map((y) => <path key={y} d={`M -30 ${y + ((roll * 200) % 80)} L 30 ${y + ((roll * 200) % 80)}`} stroke={BROWN} strokeWidth={5} opacity={Math.abs(y + ((roll * 200) % 80)) < 150 ? 0.6 : 0} />)}
          </g>
          {/* bowl */}
          <g transform={`translate(540 1250) scale(${spring({frame: f - 165, fps: FPS, config: {damping: 11}})})`}>
            <path d="M -260 -60 L 260 -60 Q 250 130 0 140 Q -250 130 -260 -60 Z" fill={SKY} stroke={INK} strokeWidth={10} />
            <path d="M -200 -20 L 200 -20" stroke="#ffffff66" strokeWidth={14} strokeLinecap="round" />
          </g>
        </g>}
      </>)}
      {f > 30 && !onRoll && <Pill text="forgot it for hours ⏰" x={480} y={1060} at={30} bg={RED} size={46} />}
      {f > 40 && <Year t="1894" x={180} y={420} at={40} bg={CREAM} />}
      {f > 120 && <Pill text="rolled it anyway" x={540} y={560} at={120} bg="#fff" color={INK} size={46} />}
      {f > 175 && <Slam words={['FLAKES!']} at={175} y={980} size={100} color={WHEAT} />}
    </AbsoluteFill>
  );
};

const Twist: React.FC = () => {
  const f = useCurrentFrame();
  const icons = ['📝', '🐕', '🍭', '💧', '🌀', '🎨', '🥣'];
  return (
    <AbsoluteFill>
      <SwapCards before="a total failure" after="a famous invention 💡" label="plot twist..." at={6} y={180} />
      {icons.map((ic, i) => {
        const s = spring({frame: f - 90 - i * 6, fps: FPS, config: {damping: 10}});
        const flip = f > 140 + i * 6;
        return <div key={i} style={{position: 'absolute', left: 95 + i * 127, top: 870, width: 112, height: 112, marginLeft: 0, borderRadius: 26, background: flip ? TEAL : '#ffffff1c', border: `5px solid ${flip ? '#fff' : RED}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 64, transform: `scale(${s}) rotateY(${flip ? 0 : 0}deg)`, boxShadow: OUT}}>{flip ? ic : '❌'}</div>;
      })}
      {f > 175 && <Slam words={['MESS', 'UP?']} at={175} y={1080} size={110} gap={7} color={TEAL} />}
      <Huh mood="laughing" x={900} y={1180} h={210} at={70} flip />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: HookScene, hue: PURPLE}, postit: {C: PostIt, hue: YEL}, velcro: {C: Velcro, hue: TEAL}, popsicle: {C: Popsicle, hue: SKY},
  glue: {C: Glue, hue: ORG}, slinky: {C: Slinky, hue: PINK}, playdoh: {C: PlayDoh, hue: RED}, flakes: {C: Flakes, hue: ORG},
  twist: {C: Twist, hue: TEAL}, cta: {C: CTA, hue: PINK},
};
