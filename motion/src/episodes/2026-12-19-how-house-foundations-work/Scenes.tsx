import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Count, Arrow, SwapCards, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how a house foundation works';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const DIRT = '#8A5A3B', DIRT2 = '#6E4429', GRASS = '#5BC27A', CONC = '#BFC4CF', CONC2 = '#9DA3B2', STEEL = '#C4512E', WOOD = '#C98A4B', WOOD2 = '#9A6232', ICE = '#BFEFFF', WATER = '#4DA8FF', GREEN = '#5BC27A', PURPLE = '#9B5CFF';

/* ---------- shared drawings ---------- */

const Ground: React.FC<{y: number; deep?: number}> = ({y, deep = 1420}) => (
  <g>
    <rect x={0} y={y} width={1080} height={deep - y} fill={DIRT} />
    {Array.from({length: 70}).map((_, i) => {
      const px = (i * 157) % 1080, py = y + 30 + ((i * 89) % Math.max(40, deep - y - 40));
      return <ellipse key={i} cx={px} cy={py} rx={10 + (i % 3) * 5} ry={6 + (i % 2) * 3} fill={DIRT2} />;
    })}
    <rect x={0} y={y - 18} width={1080} height={26} fill={GRASS} stroke={INK} strokeWidth={6} />
  </g>
);

/** Simple house, (x, y) = bottom centre. */
const House: React.FC<{x: number; y: number; w?: number; rot?: number}> = ({x, y, w = 420, rot = 0}) => {
  const h = w * 0.62;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <rect x={-w / 2} y={-h} width={w} height={h} fill={CREAM} stroke={INK} strokeWidth={9} />
      <path d={`M ${-w / 2 - 40} ${-h} L 0 ${-h - w * 0.45} L ${w / 2 + 40} ${-h} Z`} fill={PINK} stroke={INK} strokeWidth={9} strokeLinejoin="round" />
      <rect x={-w * 0.1} y={-h * 0.55} width={w * 0.2} height={h * 0.55} fill={WOOD2} stroke={INK} strokeWidth={7} />
      <rect x={-w * 0.4} y={-h * 0.75} width={w * 0.2} height={w * 0.16} fill={SKY} stroke={INK} strokeWidth={7} />
      <rect x={w * 0.2} y={-h * 0.75} width={w * 0.2} height={w * 0.16} fill={SKY} stroke={INK} strokeWidth={7} />
    </g>
  );
};

/** Concrete block with speckles. */
const Conc: React.FC<{x: number; y: number; w: number; h: number; fill?: string}> = ({x, y, w, h, fill = CONC}) => (
  <g>
    <rect x={x} y={y} width={w} height={h} fill={fill} stroke={INK} strokeWidth={8} />
    {Array.from({length: Math.floor((w * h) / 3500)}).map((_, i) => (
      <circle key={i} cx={x + 12 + ((i * 53) % Math.max(1, w - 24))} cy={y + 12 + ((i * 37) % Math.max(1, h - 24))} r={4} fill={CONC2} />
    ))}
  </g>
);

/** Stem wall on a footing; (x, yTop) = top of wall centre. */
const Foundation: React.FC<{x: number; yTop: number; wallH: number; footW?: number; wallW?: number; footP?: number}> = ({x, yTop, wallH, footW = 300, wallW = 110, footP = 1}) => (
  <g>
    <Conc x={x - wallW / 2} y={yTop} w={wallW} h={wallH} />
    <g transform={`translate(${x} ${yTop + wallH}) scale(${footP} 1)`}>
      <Conc x={-footW / 2} y={0} w={footW} h={90} />
    </g>
  </g>
);

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 120, size = 96, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, left: 40, right: 40, textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ========== scenes ========== */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const land = spring({frame: f, fps: FPS, config: {damping: 9}});
  const hy = interpolate(land, [0, 1], [200, 760]);
  const cut = interpolate(f, [22, 50], [0, 1], {...clamp, easing: ease});
  const GY = 760;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Ground y={GY} />
        {/* cutaway window into the ground */}
        <g opacity={cut}>
          <rect x={200} y={GY + 10} width={680} height={560 * cut} fill="#2A1A10" stroke={YEL} strokeWidth={8} strokeDasharray="24 16" />
          <Foundation x={330} yTop={GY + 10} wallH={330 * cut} footW={220} wallW={90} />
          <Foundation x={750} yTop={GY + 10} wallH={330 * cut} footW={220} wallW={90} />
        </g>
        <House x={540} y={hy} w={480} />
      </svg>
      <Slam words={['hidden', 'concrete', 'feet']} at={18} size={130} y={130} />
      {f > 55 && <Pill text="👀 under every house" x={540} y={1340} at={55} bg={PINK} size={50} />}
    </AbsoluteFill>
  );
};

const Dirt: React.FC = () => {
  const f = useCurrentFrame();
  const sink = interpolate(f, [30, 150], [0, 170], {...clamp, easing: ease});
  const GY = 820;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Ground y={GY} />
        {/* brick wall sinking */}
        <g transform={`translate(0 ${sink})`}>
          {Array.from({length: 7}).map((_, r) => Array.from({length: 4}).map((__, c) => (
            <rect key={`${r}-${c}`} x={190 + c * 80 + (r % 2) * 40 - 40} y={GY - 420 + r * 60} width={80} height={60} fill={RED} stroke={INK} strokeWidth={6} />
          )))}
          <rect x={150} y={GY - 420} width={320} height={420} fill="none" stroke={INK} strokeWidth={9} />
        </g>
        {/* little cracks around the sinking wall */}
        <Arrow d={`M 140 ${GY + 10} l -50 40`} color={DIRT2} progress={interpolate(f, [60, 80], [0, 1], clamp)} w={10} />
        <Arrow d={`M 480 ${GY + 10} l 50 40`} color={DIRT2} progress={interpolate(f, [60, 80], [0, 1], clamp)} w={10} />
        <Arrow d="M 310 200 L 310 330" color={YEL} progress={interpolate(f, [10, 30], [0, 1], clamp)} />
        {/* sneaker in snow */}
        <g opacity={interpolate(f, [90, 110], [0, 1], clamp)}>
          <rect x={620} y={GY - 40} width={380} height={160} rx={30} fill="#F4F8FF" stroke={INK} strokeWidth={8} />
          <g transform={`translate(810 ${GY - 30 + interpolate(f, [110, 170], [0, 70], {...clamp, easing: ease})})`}>
            <path d="M -110 0 Q -110 -70 -40 -70 L 20 -70 Q 40 -30 110 -20 Q 130 0 110 20 L -110 20 Z" fill={PINK} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
            <rect x={-110} y={10} width={220} height={18} rx={8} fill="#fff" stroke={INK} strokeWidth={5} />
          </g>
          <rect x={620} y={GY + 40} width={380} height={80} fill="#F4F8FF" />
        </g>
      </svg>
      <Big y={110} size={110}>dirt is <span style={{color: '#C9905E'}}>squishy</span></Big>
      {f > 40 && <Pill text="sinking… ⬇️" x={310} y={1250} at={40} bg={ORG} size={48} />}
      {f > 115 && <Pill text="like snow 👟❄️" x={810} y={1250} at={115} bg={SKY} color={INK} size={48} />}
    </AbsoluteFill>
  );
};

const Footing: React.FC = () => {
  const f = useCurrentFrame();
  const grow = spring({frame: f - 20, fps: FPS, config: {damping: 12}});
  const arrows = interpolate(f, [70, 110], [0, 1], {...clamp, easing: ease});
  const GY = 600;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Ground y={GY} />
        <Arrow d="M 540 230 L 540 400" color={YEL} progress={interpolate(f, [0, 20], [0, 1], clamp)} w={22} />
        <Conc x={480} y={GY - 160} w={120} h={160 + 420} />
        <g transform={`translate(540 ${GY + 420}) scale(${grow} 1)`}>
          <Conc x={-260} y={0} w={520} h={120} />
        </g>
        {[-220, -130, -40, 40, 130, 220].map((dx, i) => (
          <Arrow key={i} d={`M ${540 + dx} ${GY + 545} L ${540 + dx * 1.5} ${GY + 700}`} color={ORG} progress={arrows} w={14} />
        ))}
      </svg>
      <Big y={120} size={120}>the <span style={{color: TEAL}}>footing</span></Big>
      {f > 40 && <Pill text="wider than the wall ↔️" x={540} y={1180} at={40} bg={TEAL} color={INK} size={48} />}
      {f > 120 && <Pill text="= a snowshoe 🎿" x={540} y={1320} at={120} bg={YEL} color={INK} size={50} />}
      <Huh mood="explaining" x={900} y={880} h={220} at={90} />
    </AbsoluteFill>
  );
};

const Frost: React.FC = () => {
  const f = useCurrentFrame();
  const freeze = interpolate(f, [40, 110], [0, 1], {...clamp, easing: ease});
  const lift = interpolate(f, [110, 200], [0, 110], {...clamp, easing: ease});
  const GY = 760;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Ground y={GY} />
        {/* ice lens growing under the house */}
        <g transform={`translate(0 ${-lift})`}>
          <rect x={0} y={GY - 20} width={1080} height={lift + 30} fill={DIRT} />
          <rect x={0} y={GY - 18} width={1080} height={26} fill={GRASS} stroke={INK} strokeWidth={6} />
          <House x={540} y={GY - 10} w={380} rot={interpolate(lift, [0, 110], [0, -4])} />
        </g>
        <rect x={0} y={GY + 10} width={1080} height={lift} fill={ICE} stroke={INK} strokeWidth={6} />
        {Array.from({length: 14}).map((_, i) => {
          const x = 60 + i * 72, y = GY + 120 + (i % 3) * 70;
          return <g key={i} transform={`translate(${x} ${y - lift * 0.3})`}>
            <circle r={16 + 6 * freeze} fill={freeze > 0.5 ? ICE : WATER} stroke={INK} strokeWidth={5} />
            {freeze > 0.5 && <path d="M -12 0 L 12 0 M 0 -12 L 0 12" stroke={INK} strokeWidth={4} />}
          </g>;
        })}
      </svg>
      <Big y={100} size={130}><Count to={9} at={30} len={30} prefix="+" suffix="%" /></Big>
      <div style={{position: 'absolute', top: 250, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 52, color: '#fff', textShadow: OUT}}>💧 → 🧊 bigger</div>
      {f > 130 && <Pill text="frost heave ⬆️" x={540} y={1330} at={130} bg={SKY} color={INK} size={54} />}
      <Huh mood="shocked" x={940} y={300} h={200} at={150} />
    </AbsoluteFill>
  );
};

const Depth: React.FC = () => {
  const f = useCurrentFrame();
  const fl = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const north = interpolate(f, [100, 160], [0, 1], {...clamp, easing: ease});
  const GY = 420, PX = 130; // pixels per foot
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Ground y={GY} />
        <line x1={540} y1={GY} x2={540} y2={1420} stroke={INK} strokeWidth={6} strokeDasharray="10 10" />
        {/* Florida */}
        <rect x={90} y={GY + 10} width={360} height={0.4 * PX * fl} fill={ICE} stroke={INK} strokeWidth={6} />
        <Foundation x={270} yTop={GY + 10} wallH={0.4 * PX + 60} footW={200} wallW={70} />
        {/* north */}
        <rect x={630} y={GY + 10} width={360} height={6.2 * PX * north} fill={ICE} stroke={INK} strokeWidth={6} />
        <Foundation x={810} yTop={GY + 10} wallH={6.4 * PX * north + 40} footW={200} wallW={70} />
        <Arrow d={`M 600 ${GY + 10 + 6.2 * PX * north} L 1020 ${GY + 10 + 6.2 * PX * north}`} color={RED} progress={north} w={10} />
      </svg>
      <Big y={120} size={96}>below the <span style={{color: SKY}}>frost line</span></Big>
      {f > 30 && <Pill text="🌴 Florida: inches" x={270} y={330} at={30} bg={GREEN} color={INK} size={44} />}
      {f > 100 && <Pill text="❄️ north: 6+ ft" x={810} y={330} at={100} bg={SKY} color={INK} size={44} />}
    </AbsoluteFill>
  );
};

const Squeeze: React.FC = () => {
  const f = useCurrentFrame();
  const sq = interpolate(f, [20, 60], [0, 1], {...clamp, easing: ease});
  const pull = interpolate(f, [100, 150], [0, 1], {...clamp, easing: ease});
  const crack = f > 150;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* squeeze */}
        <Conc x={140} y={520 + 20 * sq} w={300} h={300 - 20 * sq} />
        <Arrow d={`M 290 ${330 + 100 * sq} L 290 ${470 + 40 * sq}`} color={TEAL} progress={1} w={26} />
        <Arrow d={`M 290 ${1010 - 100 * sq} L 290 ${870 - 20 * sq}`} color={TEAL} progress={1} w={26} />
        {/* pull */}
        <g>
          <Conc x={640 - 30 * pull - (crack ? 30 : 0)} y={520} w={150} h={300} />
          <Conc x={790 + 30 * pull + (crack ? 30 : 0)} y={520} w={150} h={300} />
          {crack && <path d="M 790 520 L 770 600 L 810 680 L 775 760 L 790 820" fill="none" stroke={RED} strokeWidth={12} strokeLinejoin="round" />}
          <Arrow d={`M ${620 - 30 * pull} 670 L ${520 - 40 * pull} 670`} color={ORG} progress={pull} w={22} />
          <Arrow d={`M ${960 + 30 * pull} 670 L ${1060 + 40 * pull} 670`} color={ORG} progress={pull} w={22} />
        </g>
      </svg>
      <Big y={110} size={100}>squeeze <span style={{color: TEAL}}>✅</span> pull <span style={{color: RED}}>❌</span></Big>
      {f > 50 && <Pill text="super strong 💪" x={290} y={1100} at={50} bg={TEAL} color={INK} size={46} />}
      {f > 155 && <Pill text="under 1/10 💥" x={790} y={1100} at={155} bg={RED} size={46} />}
      {/* bar comparison */}
      <div style={{position: 'absolute', left: 140, top: 1210, width: 800, height: 40, background: '#ffffff22', borderRadius: 20}}>
        <div style={{width: `${100 * sq}%`, height: '100%', background: TEAL, borderRadius: 20, border: `5px solid ${INK}`, boxSizing: 'border-box'}} />
      </div>
      <div style={{position: 'absolute', left: 140, top: 1270, width: 800, height: 40, background: '#ffffff22', borderRadius: 20}}>
        <div style={{width: `${9 * pull}%`, height: '100%', background: RED, borderRadius: 20, border: `5px solid ${INK}`, boxSizing: 'border-box'}} />
      </div>
    </AbsoluteFill>
  );
};

const Rebar: React.FC = () => {
  const f = useCurrentFrame();
  const draw = (i: number) => interpolate(f, [10 + i * 8, 40 + i * 8], [0, 1], {...clamp, easing: ease});
  const fill = interpolate(f, [120, 190], [0, 1], {...clamp, easing: ease});
  const X0 = 140, Y0 = 440, W = 800, H = 640;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <rect x={X0} y={Y0} width={W} height={H} fill="#ffffff10" stroke="#ffffff55" strokeWidth={4} strokeDasharray="14 10" />
        {/* concrete fill rising */}
        <rect x={X0} y={Y0 + H * (1 - fill)} width={W} height={H * fill} fill={CONC} opacity={0.88} />
        {[0, 1, 2, 3].map((i) => {
          const y = Y0 + 110 + i * 140;
          return <g key={'h' + i}>
            <Arrow d={`M ${X0 + 30} ${y} L ${X0 + W - 30} ${y}`} color={STEEL} progress={draw(i)} w={24} />
            {Array.from({length: 18}).map((_, k) => draw(i) > k / 18 && <line key={k} x1={X0 + 50 + k * 42} y1={y - 14} x2={X0 + 62 + k * 42} y2={y + 14} stroke={INK} strokeWidth={5} />)}
          </g>;
        })}
        {[0, 1, 2, 3, 4].map((i) => {
          const x = X0 + 100 + i * 150;
          return <Arrow key={'v' + i} d={`M ${x} ${Y0 + 40} L ${x} ${Y0 + H - 40}`} color={STEEL} progress={draw(i + 4)} w={24} />;
        })}
      </svg>
      <Big y={110} size={110}>steel <span style={{color: ORG}}>rebar</span></Big>
      {f > 60 && <Pill text="takes the pull 🧲" x={300} y={300} at={60} bg={ORG} color={INK} size={44} />}
      {f > 90 && <Pill text="ridges = grip 🤝" x={780} y={300} at={90} bg={YEL} color={INK} size={44} />}
      {f > 170 && <Pill text="steel + concrete = one team" x={540} y={1250} at={170} bg={TEAL} color={INK} size={46} />}
    </AbsoluteFill>
  );
};

const Pour: React.FC = () => {
  const f = useCurrentFrame();
  const level = interpolate(f, [40, 200], [0, 1], {...clamp, easing: ease});
  const chute = spring({frame: f - 10, fps: FPS, config: {damping: 12}});
  const X0 = 400, W = 280, YB = 1300, H = 760;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {/* forms: two wooden walls with stakes */}
        {[X0 - 50, X0 + W].map((x, i) => (
          <g key={i}>
            <rect x={x} y={YB - H} width={50} height={H} fill={WOOD} stroke={INK} strokeWidth={8} />
            {[0, 1, 2, 3, 4, 5].map((k) => <line key={k} x1={x} y1={YB - H + 40 + k * 130} x2={x + 50} y2={YB - H + 40 + k * 130} stroke={WOOD2} strokeWidth={6} />)}
            <line x1={i ? x + 50 : x} y1={YB - H * 0.5} x2={i ? x + 200 : x - 150} y2={YB} stroke={WOOD2} strokeWidth={18} strokeLinecap="round" />
          </g>
        ))}
        <rect x={X0} y={YB - H * level} width={W} height={H * level} fill={CONC} />
        {/* wavy top of the wet concrete */}
        <path d={`M ${X0} ${YB - H * level} q 35 ${-14 * Math.sin(f / 4)} 70 0 t 70 0 t 70 0 t 70 0`} fill={CONC} stroke={INK} strokeWidth={5} />
        {/* chute + stream */}
        <g transform={`translate(${(1 - chute) * 500} 0)`}>
          <path d="M 1080 230 L 600 330 L 600 380 L 1080 290 Z" fill={ORG} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {f > 30 && level < 1 && <rect x={565} y={360} width={40} height={YB - H * level - 360} fill={CONC2} stroke={INK} strokeWidth={4} />}
        </g>
        <rect x={X0} y={YB} width={W} height={20} fill={INK} />
      </svg>
      <Big y={110} size={100}>pour it <span style={{color: YEL}}>all at once</span></Big>
      {f > 60 && <Pill text="wooden forms 🪵" x={220} y={480} at={60} bg={WOOD} color={INK} size={44} />}
      {f > 150 && <Pill text="no weak seam ✅" x={860} y={900} at={150} bg={GREEN} color={INK} size={44} />}
    </AbsoluteFill>
  );
};

const Weird: React.FC = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill>
      <Big y={110} size={110} color={PINK}>now the weird part</Big>
      <SwapCards before="concrete dries 🌞" after="concrete DRINKS water 💧" label="actually..." at={20} y={330} />
      {f > 110 && (
        <svg width={1080} height={300} style={{position: 'absolute', top: 1000}}>
          {Array.from({length: 12}).map((_, i) => {
            const y = ((f * 9 + i * 47) % 160);
            return <path key={i} d={`M ${120 + i * 72} ${20 + y} q -10 18 0 26 q 10 -8 0 -26`} fill={WATER} stroke={INK} strokeWidth={3} />;
          })}
          <rect x={80} y={200} width={920} height={70} rx={14} fill={CONC} stroke={INK} strokeWidth={7} />
        </svg>
      )}
      <Huh mood="shocked" x={150} y={1060} h={200} at={60} />
    </AbsoluteFill>
  );
};

const Years: React.FC = () => {
  const f = useCurrentFrame();
  const p = interpolate(f, [10, 150], [0, 1], {...clamp, easing: ease});
  // curve: steep in the first month, then slow creep
  const pts = Array.from({length: 41}).map((_, i) => {
    const t = i / 40;
    const x = 160 + t * 820;
    const y = 1180 - 640 * (t < 0.3 ? 0.9 * (1 - Math.pow(1 - t / 0.3, 2.4)) : 0.9 + 0.1 * ((t - 0.3) / 0.7));
    return `${i ? 'L' : 'M'} ${x} ${y}`;
  }).join(' ');
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <line x1={160} y1={1180} x2={1000} y2={1180} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <line x1={160} y1={1180} x2={160} y2={460} stroke="#fff" strokeWidth={8} strokeLinecap="round" />
        <rect x={160} y={460} width={246} height={720} fill={YEL} opacity={0.12 * p} />
        <Arrow d={pts} color={YEL} progress={p} w={16} />
      </svg>
      <div style={{position: 'absolute', top: 1200, left: 170, fontFamily: 'B8', fontSize: 40, color: YEL}}>1st month</div>
      <div style={{position: 'absolute', top: 1200, right: 70, fontFamily: 'B8', fontSize: 40, color: '#fff'}}>years →</div>
      <div style={{position: 'absolute', top: 640, left: 60, fontFamily: 'B8', fontSize: 40, color: '#fff', transform: 'rotate(-90deg)', transformOrigin: 'left top'}}>strength</div>
      <Big y={110} size={100}>still getting <span style={{color: TEAL}}>stronger</span></Big>
      {f > 120 && <Pill text="slowly… for years 🐢" x={700} y={380} at={120} bg={TEAL} color={INK} size={46} />}
      <Huh mood="curious" x={880} y={760} h={190} at={60} />
    </AbsoluteFill>
  );
};

const Bolts: React.FC = () => {
  const f = useCurrentFrame();
  const bolt = interpolate(f, [10, 50], [0, 1], {...clamp, easing: ease});
  const wind = f > 70;
  const shake = wind ? Math.sin(f / 2) * 4 : 0;
  const GY = 900;
  return (
    <AbsoluteFill>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <Ground y={GY} />
        <Conc x={180} y={GY - 40} w={720} h={300} />
        <rect x={170} y={GY - 80} width={740} height={44} fill={WOOD} stroke={INK} strokeWidth={8} />
        <g transform={`translate(${shake} 0)`}>
          <House x={540} y={GY - 80} w={560} />
        </g>
        {[260, 540, 820].map((x, i) => (
          <g key={i}>
            <rect x={x - 9} y={GY - 100 + (1 - bolt) * -260} width={18} height={(GY + 210) - (GY - 100)} fill="#555B6B" stroke={INK} strokeWidth={5} />
            <rect x={x - 22} y={GY - 104 + (1 - bolt) * -260} width={44} height={16} rx={4} fill={YEL} stroke={INK} strokeWidth={5} />
          </g>
        ))}
        {wind && [0, 1, 2].map((i) => {
          const x = ((f - 70) * 24 + i * 300) % 1300 - 200;
          return <path key={i} d={`M ${x} ${300 + i * 110} q 80 -40 160 0 t 160 0`} fill="none" stroke="#fff" strokeWidth={10} strokeLinecap="round" opacity={0.8} />;
        })}
      </svg>
      <Big y={110} size={110}>anchor <span style={{color: YEL}}>bolts</span></Big>
      {f > 40 && <Pill text="7 inches deep 🔩" x={540} y={1290} at={40} bg={YEL} color={INK} size={50} />}
      {f > 90 && <Pill text="wind 💨 can't slide it" x={540} y={250} at={90} bg={SKY} color={INK} size={44} />}
    </AbsoluteFill>
  );
};

const Ask: React.FC = () => {
  const f = useCurrentFrame();
  const s = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  return (
    <AbsoluteFill>
      <div style={{position: 'absolute', top: 120, left: 110, width: 860, padding: '30px 20px', background: '#3B4258', borderRadius: 40, border: `8px solid ${INK}`, boxShadow: OUT, transform: `scale(${s})`, textAlign: 'center'}}>
        <div style={{fontFamily: 'B8', fontSize: 62, color: YEL, textShadow: OUT, lineHeight: 1.1}}>your house is still getting stronger 🏠💪</div>
        <div style={{fontFamily: 'B8', fontSize: 50, color: '#fff', marginTop: 16}}>did you know? 👇 comment</div>
      </div>
      <CTA />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: PINK}, dirt: {C: Dirt, hue: ORG}, footing: {C: Footing, hue: TEAL}, frost: {C: Frost, hue: SKY},
  depth: {C: Depth, hue: PURPLE}, squeeze: {C: Squeeze, hue: RED}, rebar: {C: Rebar, hue: ORG}, pour: {C: Pour, hue: YEL},
  weird: {C: Weird, hue: PINK}, years: {C: Years, hue: TEAL}, bolts: {C: Bolts, hue: SKY}, cta: {C: Ask, hue: PINK},
};
