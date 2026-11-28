import React from 'react';
import {AbsoluteFill, useCurrentFrame, interpolate, spring, random} from 'remotion';
import {FPS, INK, PINK, YEL, TEAL, ORG, SKY, RED, CREAM, clamp, ease, Slam, Pill, Huh, Arrow, Count, CTA, SceneMap} from '../../kit';
import timing from './timing.json';

export const title = 'how a torn qr code still works';
export const segs = timing;

const OUT = `0 8px 0 ${INK}`;
const WOOD = '#E3B25F', BOX = '#C8894B', BOXD = '#A86E37', PAPER = '#F4EEDC', GREEN = '#5BC27A';

const Big: React.FC<{children: React.ReactNode; y?: number; size?: number; color?: string; at?: number}> = ({children, y = 140, size = 110, color = YEL, at = 0}) => {
  const f = useCurrentFrame();
  const s = spring({frame: f - at, fps: FPS, config: {damping: 10}});
  return <div style={{position: 'absolute', top: y, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: size, color, textShadow: OUT, transform: `scale(${s})`, lineHeight: 1.05}}>{children}</div>;
};

/* ---------- QR code model: 25x25 modules + 2-module quiet zone = 29 units ---------- */
const N = 25;
const BYTE = [0, 1, 0, 0, 1, 0, 0, 0]; // 0x48 = "H", forced into row 9, cols 8..15
const TEAR = [[14.6, 29], [15.4, 26], [14.3, 23], [15.6, 20], [14.8, 17], [16.5, 15.3], [19, 14.4], [21.5, 15.6], [24, 14.3], [26.5, 15.4], [29, 14.6], [29, 29]];
const REST = [[0, 0], [29, 0], [29, 14.6], [26.5, 15.4], [24, 14.3], [21.5, 15.6], [19, 14.4], [16.5, 15.3], [14.8, 17], [15.6, 20], [14.3, 23], [15.4, 26], [14.6, 29], [0, 29]];
const inPoly = (px: number, py: number, poly: number[][]) => {
  let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const [xi, yi] = poly[i], [xj, yj] = poly[j];
    if ((yi > py) !== (yj > py) && px < ((xj - xi) * (py - yi)) / (yj - yi) + xi) ins = !ins;
  }
  return ins;
};
type Cell = {gx: number; gy: number; dark: boolean; torn: boolean; d: number; spare: boolean};
const CELLS: Cell[] = (() => {
  const out: Cell[] = [];
  for (let gy = 0; gy < N; gy++) for (let gx = 0; gx < N; gx++) {
    let dark: boolean;
    const inF = (gx < 8 && gy < 8) || (gx >= N - 8 && gy < 8) || (gx < 8 && gy >= N - 8);
    if (inF) {
      const fx = gx < 8 ? gx : gx - (N - 7), fy = gy < 8 ? gy : gy - (N - 7);
      if (fx < 0 || fy < 0 || fx > 6 || fy > 6) dark = false;
      else { const m = Math.max(Math.abs(fx - 3), Math.abs(fy - 3)); dark = m !== 2; }
    } else if (Math.max(Math.abs(gx - 18), Math.abs(gy - 18)) <= 2) {
      dark = Math.max(Math.abs(gx - 18), Math.abs(gy - 18)) !== 1;
    } else if (gy === 6) dark = gx % 2 === 0;
    else if (gx === 6) dark = gy % 2 === 0;
    else if (gy === 9 && gx >= 8 && gx <= 15) dark = BYTE[gx - 8] === 1;
    else dark = random(`q${gx}-${gy}`) > 0.52;
    out.push({gx, gy, dark, torn: inPoly(gx + 2.5, gy + 2.5, TEAR), d: random(`d${gx}-${gy}`), spare: random(`s${gx}-${gy}`) < 0.3 && !inF});
  }
  return out;
})();
const pts = (a: number[][], u: number) => a.map((p) => `${p[0] * u},${p[1] * u}`).join(' ');

/** QR sticker. reveal: modules pop in. tear: 0..1 corner piece flies off (gone at 1). regrow: torn modules rebuilt in teal. glow: finder highlight. */
const QR: React.FC<{x: number; y: number; size: number; reveal?: number; tear?: number; regrow?: number; glow?: number; rot?: number; spare?: number; row?: number}> = ({x, y, size, reveal = 1, tear = 0, regrow = 0, glow = 0, rot = 0, spare = 0, row = 0}) => {
  const f = useCurrentFrame();
  const u = size / 29;
  const torn = tear > 0;
  const mod = (c: Cell, fill: string, s: number) => {
    const cx = (c.gx + 2.5) * u, cy = (c.gy + 2.5) * u, w = (u + 0.8) * s;
    return <rect key={c.gx + '-' + c.gy} x={cx - w / 2} y={cy - w / 2} width={w} height={w} fill={fill} />;
  };
  const sc = (c: Cell) => (reveal >= 1 ? 1 : interpolate(reveal, [c.d * 0.7, c.d * 0.7 + 0.3], [0, 1], clamp));
  const pulse = 1 + Math.sin(f / 4) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot} ${size / 2} ${size / 2})`}>
      {torn
        ? <polygon points={pts(REST, u)} fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        : <rect width={size} height={size} rx={u * 1.2} fill="#fff" stroke={INK} strokeWidth={8} />}
      {CELLS.filter((c) => c.dark && !(torn && c.torn)).map((c) => mod(c, spare > 0 && c.spare && Math.floor(f / 6 + c.d * 5) % 2 === 0 ? TEAL : INK, sc(c)))}
      {tear > 0 && tear < 1 && (
        <g transform={`translate(${tear * 260} ${tear * 420}) rotate(${tear * 40} ${22 * u} ${22 * u})`} opacity={1 - tear * 0.5}>
          <polygon points={pts(TEAR, u)} fill="#fff" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
          {CELLS.filter((c) => c.dark && c.torn).map((c) => mod(c, INK, 1))}
        </g>
      )}
      {regrow > 0 && (
        <g>
          <polygon points={pts(TEAR, u)} fill="#ffffff22" stroke={TEAL} strokeWidth={6} strokeDasharray="14 10" />
          {CELLS.filter((c) => c.dark && c.torn).map((c) => mod(c, TEAL, interpolate(regrow, [c.d * 0.7, c.d * 0.7 + 0.3], [0, 1], clamp)))}
        </g>
      )}
      {glow > 0 && [[2, 2], [20, 2], [2, 20]].map(([gx, gy], i) => (
        <rect key={i} x={(gx - 0.6) * u} y={(gy - 0.6) * u} width={8.2 * u} height={8.2 * u} rx={u} fill="none" stroke={YEL} strokeWidth={10}
          opacity={glow} style={{transformBox: 'fill-box', transformOrigin: 'center', transform: `scale(${pulse})`}} />
      ))}
      {row > 0 && <rect x={9.7 * u} y={10.7 * u} width={8.6 * u} height={1.6 * u} rx={6} fill="none" stroke={PINK} strokeWidth={8} opacity={row} />}
    </g>
  );
};

/** Camera corner brackets around a box. */
const Brackets: React.FC<{x: number; y: number; w: number; h: number; p: number; color?: string}> = ({x, y, w, h, p, color = '#fff'}) => {
  const L = 80 * p;
  const c = [[x, y, 1, 1], [x + w, y, -1, 1], [x, y + h, 1, -1], [x + w, y + h, -1, -1]];
  return <>{c.map(([cx, cy, dx, dy], i) => <path key={i} d={`M ${cx} ${cy + dy * L} L ${cx} ${cy} L ${cx + dx * L} ${cy}`} fill="none" stroke={color} strokeWidth={12} strokeLinecap="round" opacity={p} />)}</>;
};

/** Classic 1D barcode. */
const Barcode: React.FC<{x: number; y: number; w: number; h: number; seed: string}> = ({x, y, w, h, seed}) => {
  const bars: React.ReactNode[] = [];
  let cx = 10;
  for (let i = 0; cx < w - 14; i++) {
    const bw = 3 + Math.floor(random(seed + i) * 4) * 3;
    if (i % 2 === 0) bars.push(<rect key={i} x={x + cx} y={y + 8} width={bw} height={h - 16} fill={INK} />);
    cx += bw + 2;
  }
  return <g><rect x={x} y={y} width={w} height={h} rx={6} fill="#fff" stroke={INK} strokeWidth={5} />{bars}</g>;
};

/* ---------- scenes ---------- */

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const rev = interpolate(f, [0, 14], [0, 1], clamp);
  const tear = f < 22 ? 0 : interpolate(f, [22, 58], [0.001, 1], {...clamp, easing: ease});
  const br = spring({frame: f - 60, fps: FPS, config: {damping: 11}});
  const scan = interpolate(f, [66, 108], [0, 1], clamp);
  return (
    <AbsoluteFill>
      {f < 95 ? <Big y={130} size={96} color="#fff">rip a chunk off 😬</Big> : <Slam words={['STILL', 'WORKS?!']} at={95} y={140} size={108} gap={6} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <QR x={220} y={430} size={640} reveal={rev} tear={tear} />
        <Brackets x={170} y={380} w={740} h={740} p={br} color={TEAL} />
        {scan > 0 && scan < 1 && <rect x={190} y={400 + scan * 700} width={700} height={10} rx={5} fill={RED} opacity={0.9} />}
      </svg>
      {f > 108 && <Pill text="✅ scanned!" x={540} y={1250} at={108} bg={GREEN} size={56} />}
      <Huh mood="shocked" x={905} y={1110} h={230} at={120} />
    </AbsoluteFill>
  );
};

const Origin: React.FC = () => {
  const f = useCurrentFrame();
  const box = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  const spots = [[300, 600], [560, 560], [380, 740], [640, 720], [300, 880], [560, 880], [700, 600], [460, 640]];
  const shown = spots.filter((_, i) => f >= 70 + i * 16).length;
  const slow = f > 200;
  const shake = slow ? Math.sin(f * 1.3) * 6 : 0;
  return (
    <AbsoluteFill>
      <Big y={120} size={110} at={0}>{Math.round(interpolate(f, [4, 44], [1950, 1994], {...clamp, easing: ease}))} · Denso 🚗</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 760) scale(${box}) rotate(${shake * 0.3}) translate(-540 -760)`}>
          <rect x={220} y={470} width={640} height={560} rx={18} fill={BOX} stroke={INK} strokeWidth={10} />
          <rect x={220} y={470} width={640} height={70} fill={BOXD} stroke={INK} strokeWidth={10} />
          <rect x={490} y={470} width={100} height={560} fill="#E8C48E" opacity={0.6} />
          <text x={540} y={1000} textAnchor="middle" fontFamily="B8" fontSize={40} fill={INK} opacity={0.6}>CAR PARTS</text>
          {spots.map(([x, y], i) => {
            const s = spring({frame: f - 70 - i * 16, fps: FPS, config: {damping: 9}});
            const beep = interpolate(f, [70 + i * 16 + 4, 70 + i * 16 + 14], [0, 1], clamp);
            return (
              <g key={i} transform={`translate(${x + 80} ${y + 40}) scale(${s}) rotate(${(random('r' + i) - 0.5) * 16}) translate(${-x - 80} ${-y - 40})`}>
                <Barcode x={x} y={y} w={160} h={80} seed={'b' + i} />
                {beep > 0 && beep < 1 && <rect x={x - 6} y={y + beep * 80} width={172} height={6} fill={RED} />}
              </g>
            );
          })}
        </g>
      </svg>
      <Pill text={`barcodes per box: ${shown}`} x={540} y={350} at={70} bg={PINK} size={46} />
      {slow && <Pill text="🐢 sooo slow" x={540} y={1200} at={200} bg={ORG} size={58} />}
    </AbsoluteFill>
  );
};

const Go: React.FC = () => {
  const f = useCurrentFrame();
  const b = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  const X0 = 210, Y0 = 340, S = 660, n = 9, step = S / (n - 1);
  const seen = new Set<string>();
  const stones = Array.from({length: 40}).map((_, i) => ({gx: Math.floor(random('gx' + i) * n), gy: Math.floor(random('gy' + i) * n)}))
    .filter((s) => { const k = s.gx + ',' + s.gy; if (seen.has(k)) return false; seen.add(k); return true; }).slice(0, 26)
    .map((s, i) => ({...s, at: 20 + i * 5, black: i % 2 === 0}));
  const qr = spring({frame: f - 175, fps: FPS, config: {damping: 10}});
  const arr = interpolate(f, [150, 180], [0, 1], {...clamp, easing: ease});
  return (
    <AbsoluteFill>
      <Big y={120} size={100} at={0}>the game Go ⚫⚪</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 670) scale(${b}) translate(-540 -670)`}>
          <rect x={X0 - 50} y={Y0 - 50} width={S + 100} height={S + 100} rx={20} fill={WOOD} stroke={INK} strokeWidth={10} />
          {Array.from({length: n}).map((_, i) => (
            <g key={i}>
              <line x1={X0} y1={Y0 + i * step} x2={X0 + S} y2={Y0 + i * step} stroke={INK} strokeWidth={4} />
              <line x1={X0 + i * step} y1={Y0} x2={X0 + i * step} y2={Y0 + S} stroke={INK} strokeWidth={4} />
            </g>
          ))}
          {stones.map((s, i) => {
            const p = spring({frame: f - s.at, fps: FPS, config: {damping: 9}});
            return <circle key={i} cx={X0 + s.gx * step} cy={Y0 + s.gy * step - (1 - p) * 120} r={36 * Math.min(1, p * 1.2)} fill={s.black ? INK : '#fff'} stroke={INK} strokeWidth={5} opacity={p > 0.02 ? 1 : 0} />;
          })}
        </g>
        <Arrow d="M 560 1110 Q 620 1230 670 1235" progress={arr} color={YEL} w={12} />
        <g transform={`translate(800 1240) scale(${qr}) translate(-800 -1240)`}><QR x={690} y={1130} size={220} /></g>
      </svg>
      <Pill text="patterns = info 💡" x={300} y={1180} at={165} bg={PINK} size={48} />
    </AbsoluteFill>
  );
};

const Modules: React.FC = () => {
  const f = useCurrentFrame();
  const rev = interpolate(f, [0, 30], [0, 1], clamp);
  const row = interpolate(f, [40, 55], [0, 1], clamp);
  const lines = interpolate(f, [55, 80], [0, 1], {...clamp, easing: ease});
  const msg = spring({frame: f - 215, fps: FPS, config: {damping: 9}});
  const QX = 300, QY = 280, QS = 480, u = QS / 29;
  return (
    <AbsoluteFill>
      <Big y={120} size={86} at={0} color="#fff">tiny squares = <span style={{color: YEL}}>modules</span></Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <QR x={QX} y={QY} size={QS} reveal={rev} row={row} />
        <Arrow d={`M ${QX + 10 * u} ${QY + 12.4 * u} L 140 900`} progress={lines} color={PINK} w={6} />
        <Arrow d={`M ${QX + 18.2 * u} ${QY + 12.4 * u} L 940 900`} progress={lines} color={PINK} w={6} />
        {BYTE.map((bit, i) => {
          const s = spring({frame: f - 75 - i * 8, fps: FPS, config: {damping: 10}});
          const d = spring({frame: f - 140 - i * 6, fps: FPS, config: {damping: 10}});
          const x = 140 + i * 100;
          return (
            <g key={i}>
              <rect x={x + 4} y={910} width={92} height={92} rx={10} fill={bit ? INK : '#fff'} stroke={bit ? '#fff' : INK} strokeWidth={6} transform={`translate(${x + 50} 956) scale(${s}) translate(${-x - 50} -956)`} />
              <text x={x + 50} y={1100} textAnchor="middle" fontFamily="B8" fontSize={80} fill={bit ? YEL : '#fff'} opacity={d} transform={`translate(0 ${(1 - d) * 30})`}>{bit}</text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', top: 1170, width: '100%', textAlign: 'center', transform: `scale(${msg})`}}>
        <span style={{background: CREAM, color: INK, fontFamily: 'B8', fontSize: 64, padding: '10px 40px', borderRadius: 999, boxShadow: OUT}}>= the letter "H" 🤫</span>
      </div>
      {f > 140 && f < 215 && <Pill text="dark = 1 · light = 0" x={540} y={1215} at={140} bg={TEAL} size={50} />}
    </AbsoluteFill>
  );
};

const Corners: React.FC = () => {
  const f = useCurrentFrame();
  const g = interpolate(f, [15, 30], [0, 1], clamp);
  const rot = interpolate(f, [95, 125, 140, 170], [0, 90, 90, 180], {...clamp, easing: ease});
  const br = interpolate(f, [125, 135, 170, 180], [0, 1, 0, 1], clamp);
  return (
    <AbsoluteFill>
      <Big y={120} size={100} at={0}>3 corner squares</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <QR x={250} y={390} size={580} glow={g} rot={rot} />
        <Brackets x={200} y={340} w={680} h={680} p={br} color={GREEN} />
      </svg>
      {f < 120 ? <Pill text="📍 where it is + ⬆️ which way up" x={540} y={1200} at={40} bg={PINK} size={44} /> : <Pill text="✅ reads from any side" x={540} y={1200} at={120} bg={GREEN} size={52} />}
      <Huh mood="explaining" x={950} y={1110} h={190} at={10} />
    </AbsoluteFill>
  );
};

const Ratio: React.FC = () => {
  const f = useCurrentFrame();
  const phase2 = f >= 120;
  const mag = interpolate(f, [50, 115], [0, 1], clamp);
  const scan = interpolate(f, [130, 160], [0, 1], {...clamp, easing: ease});
  const U = 60, FX = 330, FY = 380;
  const widths = [1, 1, 3, 1, 1];
  return (
    <AbsoluteFill>
      {!phase2 ? <Big y={120} size={90} at={0}>📰 months of newspapers</Big> : <Slam words={['1', ':', '1', ':', '3', ':', '1', ':', '1']} at={122} y={130} size={120} gap={3} />}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        {!phase2 && [0, 1, 2, 3, 4].map((i) => {
          const s = spring({frame: f - 4 - i * 8, fps: FPS, config: {damping: 12}});
          const x = 250 + (random('nx' + i) - 0.5) * 120, y = 380 + (random('ny' + i) - 0.5) * 80;
          return (
            <g key={i} transform={`translate(${x + 290} ${y + 360}) rotate(${(random('nr' + i) - 0.5) * 18 + (1 - s) * 60}) scale(${s}) translate(${-x - 290} ${-y - 360})`}>
              <rect x={x} y={y} width={580} height={720} rx={10} fill={PAPER} stroke={INK} strokeWidth={7} />
              <rect x={x + 40} y={y + 40} width={500} height={70} rx={6} fill="#555" />
              {Array.from({length: 14}).map((_, k) => <rect key={k} x={x + 40 + (k % 2) * 260} y={y + 150 + Math.floor(k / 2) * 70} width={230} height={18} rx={9} fill="#bbb" />)}
              <rect x={x + 300} y={y + 150} width={240} height={200} rx={8} fill="#999" />
            </g>
          );
        })}
        {!phase2 && mag > 0 && (() => {
          const mx = 400 + Math.sin(mag * Math.PI * 3) * 220, my = 560 + mag * 420;
          return (
            <g transform={`translate(${mx} ${my})`}>
              <circle r={110} fill="#ffffff44" stroke={INK} strokeWidth={16} />
              <circle r={110} fill="none" stroke={YEL} strokeWidth={8} />
              <line x1={78} y1={78} x2={170} y2={170} stroke={INK} strokeWidth={30} strokeLinecap="round" />
              <text x={0} y={22} textAnchor="middle" fontSize={60}>{Math.floor(mag * 6) % 2 ? '❌' : '🔍'}</text>
            </g>
          );
        })()}
        {phase2 && (
          <g>
            {/* finder pattern 7x7 */}
            <rect x={FX} y={FY} width={7 * U} height={7 * U} fill={INK} stroke="#fff" strokeWidth={6} />
            <rect x={FX + U} y={FY + U} width={5 * U} height={5 * U} fill="#fff" />
            <rect x={FX + 2 * U} y={FY + 2 * U} width={3 * U} height={3 * U} fill={INK} />
            <rect x={FX - 10} y={FY + 3.5 * U - 5} width={(7 * U + 20) * scan} height={10} fill={RED} />
            {widths.map((w, i) => {
              const x0 = FX + widths.slice(0, i).reduce((a, b) => a + b, 0) * U;
              const p = interpolate(f, [160 + i * 8, 172 + i * 8], [0, 1], {...clamp, easing: ease});
              return (
                <g key={i}>
                  <rect x={x0} y={900} width={w * U} height={130 * p} fill={i % 2 ? CREAM : '#111'} stroke="#fff" strokeWidth={4} />
                  <text x={x0 + (w * U) / 2} y={1110} textAnchor="middle" fontFamily="B8" fontSize={70} fill={YEL} opacity={p}>{w}</text>
                </g>
              );
            })}
          </g>
        )}
      </svg>
      {phase2 && <Pill text="almost never in print 🔍" x={540} y={1250} at={195} bg={PINK} size={50} />}
    </AbsoluteFill>
  );
};

const Capacity: React.FC = () => {
  const f = useCurrentFrame();
  const a = spring({frame: f - 2, fps: FPS, config: {damping: 11}});
  const b = spring({frame: f - 70, fps: FPS, config: {damping: 10}});
  const pulse = f > 150 ? 1 + Math.sin((f - 150) / 4) * 0.04 : 1;
  return (
    <AbsoluteFill>
      <Big y={120} size={100} at={0} color="#fff">barcode <span style={{color: YEL}}>vs</span> QR</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(290 600) scale(${a}) translate(-290 -600)`}><Barcode x={100} y={480} w={380} h={240} seed="cap" /></g>
        <g transform={`translate(780 600) scale(${b * pulse}) translate(-780 -600)`}><QR x={590} y={410} size={380} /></g>
      </svg>
      <div style={{position: 'absolute', left: 60, top: 820, width: 460, textAlign: 'center', transform: `scale(${a})`, fontFamily: 'B8', color: '#fff', textShadow: OUT}}>
        <div style={{fontSize: 130, color: ORG}}>~<Count to={20} at={10} len={30} /></div>
        <div style={{fontSize: 50}}>characters</div>
      </div>
      <div style={{position: 'absolute', left: 560, top: 820, width: 460, textAlign: 'center', transform: `scale(${b})`, fontFamily: 'B8', color: '#fff', textShadow: OUT}}>
        <div style={{fontSize: 130, color: YEL}}><Count to={7089} at={75} len={70} /></div>
        <div style={{fontSize: 50}}>digits</div>
      </div>
      {f > 150 && <Pill text="📦 way more room" x={540} y={1240} at={150} bg={TEAL} size={54} />}
    </AbsoluteFill>
  );
};

const Rebuild: React.FC = () => {
  const f = useCurrentFrame();
  const spare = f > 60 && f < 130 ? 1 : 0;
  const tear = f < 130 ? 0 : interpolate(f, [130, 165], [0.001, 1], {...clamp, easing: ease});
  const regrow = interpolate(f, [185, 250], [0, 1], clamp);
  const levels = [['L', 7], ['M', 15], ['Q', 25], ['H', 30]] as const;
  return (
    <AbsoluteFill>
      {f < 60 ? <Slam words={['THE', 'WEIRD', 'PART']} at={0} y={130} size={120} gap={6} /> : <Big y={130} size={96} at={60}>{f < 130 ? 'spare data 🧩' : f < 185 ? 'tear it off 😱' : 'rebuilt! ✨'}</Big>}
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <QR x={90} y={300} size={560} spare={spare} tear={tear} regrow={regrow} />
        {levels.map(([l, pct], i) => {
          const p = interpolate(f, [120 + i * 10, 150 + i * 10], [0, 1], {...clamp, easing: ease});
          const h = pct * 9 * p, x = 140 + i * 210;
          return (
            <g key={l}>
              <rect x={x} y={1300 - h} width={150} height={h} rx={12} fill={l === 'H' ? PINK : '#ffffff55'} stroke={INK} strokeWidth={6} />
              <text x={x + 75} y={1285 - h} textAnchor="middle" fontFamily="B8" fontSize={46} fill="#fff" opacity={p}>{pct}%</text>
              <text x={x + 75} y={1360} textAnchor="middle" fontFamily="B8" fontSize={50} fill={l === 'H' ? YEL : '#fff'} opacity={p}>{l}</text>
            </g>
          );
        })}
      </svg>
      <div style={{position: 'absolute', left: 680, top: 600, width: 380, textAlign: 'center', fontFamily: 'B8', fontSize: 130, color: YEL, textShadow: OUT, opacity: f > 150 ? 1 : 0}}>
        <Count to={30} at={150} len={40} suffix="%" />
        <div style={{fontSize: 44, color: '#fff'}}>can be missing</div>
      </div>
      {f > 185 && <Pill text="🧮 math rebuilds it" x={380} y={955} at={185} bg={TEAL} size={50} />}
      <Huh mood="shocked" x={880} y={300} h={210} at={135} />
    </AbsoluteFill>
  );
};

const Free: React.FC = () => {
  const f = useCurrentFrame();
  const doc = spring({frame: f - 2, fps: FPS, config: {damping: 12}});
  const st = interpolate(f, [35, 48], [3, 1], {...clamp, easing: ease});
  const cards = [{x: 90, y: 1000, bg: CREAM, label: 'MENU', at: 90}, {x: 405, y: 1030, bg: PINK, label: 'TICKET', at: 115}, {x: 720, y: 1000, bg: SKY, label: 'POSTER', at: 140}];
  return (
    <AbsoluteFill>
      <Big y={120} size={96} at={0}>free for everyone 🎁</Big>
      <svg width={1080} height={1420} style={{position: 'absolute', top: 0}}>
        <g transform={`translate(540 600) scale(${doc}) rotate(-3) translate(-540 -600)`}>
          <rect x={300} y={300} width={480} height={600} rx={14} fill={PAPER} stroke={INK} strokeWidth={9} />
          <text x={540} y={390} textAnchor="middle" fontFamily="B8" fontSize={64} fill={INK}>PATENT</text>
          {Array.from({length: 8}).map((_, k) => <rect key={k} x={350} y={430 + k * 48} width={k % 3 === 2 ? 260 : 380} height={18} rx={9} fill="#bbb" />)}
          {f > 35 && (
            <g transform={`translate(540 700) rotate(-14) scale(${st})`} opacity={interpolate(f, [35, 40], [0, 1], clamp)}>
              <rect x={-190} y={-75} width={380} height={150} rx={18} fill="none" stroke={RED} strokeWidth={14} />
              <text y={38} textAnchor="middle" fontFamily="B8" fontSize={110} fill={RED}>FREE</text>
            </g>
          )}
        </g>
        {cards.map((c, i) => {
          const s = spring({frame: f - c.at, fps: FPS, config: {damping: 9}});
          return (
            <g key={i} transform={`translate(${c.x + 135} ${c.y + 160}) scale(${s}) rotate(${(i - 1) * 6}) translate(${-c.x - 135} ${-c.y - 160})`}>
              <rect x={c.x} y={c.y} width={270} height={320} rx={22} fill={c.bg} stroke={INK} strokeWidth={8} />
              <text x={c.x + 135} y={c.y + 62} textAnchor="middle" fontFamily="B8" fontSize={44} fill={INK}>{c.label}</text>
              <QR x={c.x + 45} y={c.y + 90} size={180} />
            </g>
          );
        })}
      </svg>
      <Huh mood="laughing" x={920} y={330} h={190} at={60} />
    </AbsoluteFill>
  );
};

export const scenes: SceneMap = {
  hook: {C: Hook, hue: SKY}, origin: {C: Origin, hue: ORG}, go: {C: Go, hue: YEL}, modules: {C: Modules, hue: TEAL},
  corners: {C: Corners, hue: PINK}, ratio: {C: Ratio, hue: '#9b5cff'}, capacity: {C: Capacity, hue: SKY}, rebuild: {C: Rebuild, hue: RED},
  free: {C: Free, hue: GREEN}, cta: {C: CTA, hue: PINK},
};
