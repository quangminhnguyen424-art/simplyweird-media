import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, Count, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, Tag, FoldSheet, footprint, project, Box3, Cam, sp, lerp, lin, label} from '../../stage';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Can you fold paper more than 7 times? Sources and the maths behind every number: research.md.
// The sheet is drawn to scale (297 x 210 x 0.1 mm); the camera zooms in as it shrinks.
export const title = 'how many times can you fold paper?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const YAW = 0.62, PITCH = 0.62;
const zoomFor = (p: number) => 2.55 * 1.33 ** Math.min(p, 8);

const Hook: React.FC = () => {
  const f = useCurrentFrame();
  const end = cue('hook', 'eight');
  const p = Math.min(7, 0.35 + lin(f, 0, end - 4, 0, 6.65));
  const k = p % 1; const q = Math.floor(p) + (k < 0.75 ? k / 0.75 : 0.999); // quick fold, short rest
  const pp = p >= 7 ? 7 : q;
  const strain = f > end ? Math.sin(f * 2.2) * 7 : 0;
  const cam: Cam = {yaw: YAW, pitch: PITCH, zoom: zoomFor(p), cx: 540 + strain, cy: 960};
  return (
    <Stage top="#6C3BE4" bottom="#2A1468" light="#FFB3F0" rays>
      <Head y={150} size={170} color={YEL} at={-30}>8 FOLDS?</Head>
      <S><ellipse cx={540} cy={1010} rx={lerp(f, 0, end, 470, 260)} ry={lerp(f, 0, end, 170, 80)} fill="#00000033" /><FoldSheet p={pp} cam={cam} /></S>
      <div style={{position: 'absolute', left: 60, top: 1130, width: 210, height: 210, borderRadius: 50, background: CREAM, boxShadow: `0 12px 0 ${INK}`, textAlign: 'center', fontFamily: 'B8', color: INK}}><div style={{fontSize: 40, marginTop: 8}}>fold</div><div style={{fontSize: 140, lineHeight: 0.95}}>{Math.max(1, Math.min(7, Math.ceil(p)))}</div></div>
      <Huh mood={f > end ? 'shocked' : 'curious'} x={860} y={1090} h={300} at={-20} />
      <Stamp text="NOPE" x={530} y={1230} at={end + 6} size={120} />
    </Stage>
  );
};

/** Edge-on view of the pile: every doubling mirrors the pile on top of itself. */
const Double: React.FC = () => {
  const f = useCurrentFrame();
  const marks = [cue('double', 'two'), cue('double', 'four'), cue('double', 'eight')];
  const last = cue('double', 'hundred');
  const seven = cue('double', 'seven');
  const auto = [0, 1, 2, 3].map((i) => seven - 4 + i * Math.max(6, (last - seven) / 4));
  const all = [...marks, ...auto]; let n = 0; all.forEach((t, i) => { if (f >= t) n = i + 1; });
  const layers = 2 ** n; const since = n ? f - all[n - 1] : 99;
  const pop = 1 + 0.1 * Math.max(0, 1 - since / 8);
  const H = 660, th = Math.min(64, H / layers);
  return (
    <Stage top="#0E8F86" bottom="#06383B" light="#B8FFF3" floor={1250}>
      <div style={{position: 'absolute', top: 165, width: '100%', textAlign: 'center', transform: `scale(${pop})`, ...label(190, YEL)}}>{layers}</div>
      <div style={{position: 'absolute', top: 365, width: '100%', textAlign: 'center', ...label(60)}}>{layers === 1 ? 'layer' : 'layers'}</div>
      <S>
        {Array.from({length: layers}, (_, i) => {
          const fresh = n > 0 && i >= layers / 2; const drop = fresh ? lerp(f, all[n - 1], all[n - 1] + 7, 70, 0) : 0;
          return <rect key={i} x={250} y={1250 - (i + 1) * th - drop} width={580} height={th + 0.5} rx={Math.min(8, th / 3)} fill={i % 2 ? '#FFF6DE' : '#EFD9A8'} stroke={INK} strokeWidth={layers > 16 ? (layers > 64 ? 1 : 2) : 5} />;
        })}
        {layers > 1 && <rect x={250} y={1250 - layers * th} width={580} height={layers * th} fill="none" stroke={INK} strokeWidth={7} rx={8} />}
      </S>
      <Pill text={`fold ${n}`} x={180} y={1170} at={4} bg={PINK} size={50} />
      <Pill text="×2 every time" x={540} y={1330} at={cue('double', 'doubles')} bg={CREAM} color={INK} size={50} />
    </Stage>
  );
};

const Stuck: React.FC = () => {
  const f = useCurrentFrame();
  const left = cue('stuck', 'almost'), limit = cue('stuck', 'limit');
  const dec = cue('stuck', 'so');
  const push = Math.sin(f * 1.7) * lin(f, left, left + 12, 0, 6);
  const cam: Cam = {yaw: 0.5, pitch: 0.42, zoom: 19 * lerp(f, 0, 14, 0.75, 1), cx: 480 + push, cy: 1000};
  const [fw, fd] = footprint(7); const g0 = project([fw / 2, -fd / 2, 0], {...cam, cx: 480}), g1 = project([fw / 2, fd / 2, 0], {...cam, cx: 480}), g2 = project([fw / 2, fd / 2, 12.8], {...cam, cx: 480}); const rx = Math.max(g0[0], g1[0]) + 60;
  if (f >= dec - 3) { // everybody gets stuck at the same place
    const g = f - dec + 3;
    return (
      <Stage top="#FF8A3D" bottom="#8C2B12" light="#FFE9A8" rays floor={1130}>
        <Head y={165} size={98} at={dec - 3}>everyone <span style={{color: YEL}}>got stuck</span></Head>
        <S>{[[200, 760, 7], [540, 740, 8], [880, 770, 7], [330, 1110, 7], [760, 1140, 7]].map(([x, y, n], i) => { const k = sp(g, i * 4 - 4); return k > 0.02 ? <g key={i} transform={`translate(${x + Math.sin(f * 1.6 + i) * 4} ${y}) scale(${k})`}><FoldSheet p={n} cam={{yaw: 0.5 + i * 0.5 + f * 0.004, pitch: 0.45, zoom: 9.5, cx: 0, cy: 0}} /></g> : null; })}</S>
        {[[200, 860, 7], [540, 845, 8], [880, 870, 7], [330, 1210, 7], [760, 1240, 7]].map(([x, y, n], i) => <Pill key={i} text={`${n} folds`} x={x} y={y} at={dec + 1 + i * 4} bg={n === 8 ? PINK : CREAM} color={n === 8 ? '#fff' : INK} size={40} />)}
        <Stamp text="LIMIT: 7 OR 8" x={540} y={470} at={limit - 2} size={100} />
      </Stage>
    );
  }
  return (
    <Stage top="#FF8A3D" bottom="#8C2B12" light="#FFE9A8" floor={960}>
      <Head y={170} size={120}>½ <span style={{color: YEL}}>inch thick</span></Head>
      <Tag x={540} y={345} at={6} size={52} color="#fff">7 folds · 128 layers</Tag>
      <S>
        <FoldSheet p={7} cam={cam} />
        {/* ruler standing beside it: 12.8 mm = the drawn height */}
        <g opacity={sp(f, 8)}>
          <line x1={rx} y1={g1[1]} x2={rx} y2={g2[1]} stroke={YEL} strokeWidth={12} />
          {[g1[1], g2[1]].map((y) => <line key={y} x1={rx - 26} y1={y} x2={rx + 26} y2={y} stroke={YEL} strokeWidth={12} strokeLinecap="round" />)}
        </g>
      </S>
      <Tag x={rx + 125} y={(g1[1] + g2[1]) / 2} at={10} size={60}>0.5 in</Tag>
      <Huh mood={f > left ? 'shocked' : 'thinking'} x={200} y={1090} h={300} at={left - 6} />
      <Pill text="nothing left to bend!" x={640} y={1310} at={left + 8} bg={INK} size={50} />
    </Stage>
  );
};

const Girl: React.FC<{x: number; y: number; arm: number; s?: number}> = ({x, y, arm, s = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" strokeLinecap="round">
    <path d="M -95 -330 Q -130 -120 -80 -70 L 80 -70 Q 130 -120 95 -330 Z" fill="#5B3420" />
    <path d="M -110 220 L -88 -10 Q 0 -70 88 -10 L 110 220 Z" fill={TEAL} />
    <path d={`M 80 20 Q ${150} ${60 - arm * 60} ${190} ${-20 - arm * 150}`} fill="none" stroke={INK} strokeWidth={52} />
    <path d={`M 80 20 Q ${150} ${60 - arm * 60} ${190} ${-20 - arm * 150}`} fill="none" stroke={TEAL} strokeWidth={36} />
    <circle cx={194} cy={-34 - arm * 150} r={26} fill="#F3BF95" />
    <path d="M -80 20 Q -140 90 -96 190" fill="none" stroke={INK} strokeWidth={52} /><path d="M -80 20 Q -140 90 -96 190" fill="none" stroke={TEAL} strokeWidth={36} />
    <rect x={-22} y={-80} width={44} height={56} fill="#E5A97C" />
    <ellipse cx={0} cy={-180} rx={92} ry={104} fill="#F3BF95" />
    <path d="M -95 -190 Q -92 -310 0 -300 Q 96 -306 96 -186 Q 60 -250 10 -252 Q -50 -250 -95 -190 Z" fill="#6E4128" />
    <circle cx={-32} cy={-172} r={11} fill={INK} stroke="none" /><circle cx={38} cy={-172} r={11} fill={INK} stroke="none" />
    <path d="M -24 -128 Q 6 -100 36 -130" fill="none" strokeWidth={8} />
  </g>
);

const Britney: React.FC = () => {
  const f = useCurrentFrame();
  const math = cue('britney', 'math'), tw = cue('britney', 'twelve');
  const wr = lin(f, 6, math + 6, 0, 1);
  const shown = f < tw - 14 ? 8 : Math.min(12, 9 + Math.floor((f - tw + 14) / 6));
  return (
    <Stage top="#2458C9" bottom="#0B1C4E" light="#A8CBFF" floor={1290}>
      <S>
        <rect x={70} y={330} width={940} height={510} rx={22} fill="#8A5A34" stroke={INK} strokeWidth={8} />
        <rect x={100} y={360} width={880} height={450} rx={10} fill="#17483B" stroke={INK} strokeWidth={6} />
        <clipPath id="wr"><rect x={100} y={360} width={880 * wr} height={450} /></clipPath>
        <g clipPath="url(#wr)" fill="#F4FFF6" fontFamily="B6">
          <text x={150} y={490} fontSize={78}>L = π t ⁄ 6 ·</text>
          <text x={150} y={610} fontSize={78}>(2ⁿ + 4)(2ⁿ − 1)</text>
          <text x={150} y={740} fontSize={44} fill="#BFE8D2">how long must the paper be?</text>
        </g>
        <Girl x={330} y={1130} arm={0.75 + Math.sin(f / 4) * 0.12} s={0.95} />
      </S>
      <Head y={165} size={120}>2002</Head>
      {f > cue('britney', 'britney') && <Pill text="Britney Gallivan" x={330} y={1385} at={cue('britney', 'britney')} bg={PINK} size={50} />}
      <div style={{position: 'absolute', left: 600, top: 900, width: 380, height: 340, borderRadius: 40, background: CREAM, boxShadow: `0 14px 0 ${INK}`, textAlign: 'center', transform: `scale(${sp(f, math - 6)})`, fontFamily: 'B8', color: INK}}>
        <div style={{fontSize: 44, marginTop: 16}}>folds</div>
        <div style={{fontSize: 210, lineHeight: 1, color: shown === 12 ? RED : INK, transform: `scale(${shown === 12 ? 1 + 0.12 * Math.max(0, 1 - (f - tw) / 14) : 1})`}}>{shown}</div>
      </div>
    </Stage>
  );
};

const Trick: React.FC = () => {
  const f = useCurrentFrame();
  const go = cue('trick', 'single'), ft = cue('trick', 'four'); const len = timing.find((t) => t.id === 'trick')!.dur * 30;
  const run = lerp(f, go, len, 0, 1); const X = lerp(f, go, go + 40, 260, 640); const scroll = run * 2600; const r = 170 - 60 * run;
  return (
    <Stage top="#7FC8FF" bottom="#2C6FB8" light="#FFFFFF">
      <S>
        {[0, 1, 2, 3, 4, 5].map((i) => { const x = ((i * 300 - scroll * 0.35) % 1800 + 1800) % 1800 - 300; return (
          <g key={i} stroke={INK} strokeWidth={6}><rect x={x} y={560} width={230} height={460} fill={['#F6C667', '#EE8C6B', '#9BD5B5'][i % 3]} /><rect x={x - 14} y={690} width={258} height={46} fill={['#D9483B', '#3A6BFF', '#7A3FD1'][i % 3]} /><rect x={x + 30} y={770} width={170} height={160} fill="#DFF3FF" /></g>); })}
        <rect x={-10} y={1020} width={1100} height={1000} fill="#CFC8BC" stroke={INK} strokeWidth={7} />
        {Array.from({length: 9}, (_, i) => { const x = ((i * 180 - scroll) % 1620 + 1620) % 1620 - 200; return <path key={i} d={`M ${x} 1020 L ${x - 290} 1920`} stroke="#A79F92" strokeWidth={6} />; })}
        <rect x={-10} y={1196} width={X + 10} height={26} fill="#fff" stroke={INK} strokeWidth={6} />
        {Array.from({length: 12}, (_, i) => { const x = ((i * 110 - scroll) % 1320 + 1320) % 1320 - 120; return x < X - 20 ? <line key={i} x1={x} y1={1199} x2={x} y2={1219} stroke="#9FB2C6" strokeWidth={5} strokeDasharray="5 4" /> : null; })}
        <g transform={`translate(${X} ${1222 - r}) rotate(${run * 1500})`}>
          <circle r={r} fill="#fff" stroke={INK} strokeWidth={9} />
          {[0.85, 0.7, 0.55].map((k) => <circle key={k} r={r * k} fill="none" stroke="#CBD8E4" strokeWidth={5} strokeDasharray="60 16" />)}
          <circle r={48} fill="#C99B66" stroke={INK} strokeWidth={8} /><circle r={26} fill="#5B4028" />
        </g>
      </S>
      <Huh mood="laughing" x={X} y={1222 - 2 * r - 285} h={290} at={0} />
      <div style={{position: 'absolute', top: 175, width: '100%', textAlign: 'center', ...label(160, YEL)}}><Count to={4000} at={go} len={Math.max(20, ft + 24 - go)} /> <span style={{fontSize: 100, color: '#fff'}}>ft</span></div>
      <Pill text="¾ of a mile" x={540} y={400} at={cue('trick', 'thousand')} bg={PINK} size={54} />
    </Stage>
  );
};

const Pretend: React.FC = () => {
  const f = useCurrentFrame(); const w = cue('pretend', 'weird'), k = cue('pretend', 'keep');
  const g = lin(f, k, k + 34, 0, 1); const h = 12.8 * (1 + 60 * g * g * g);
  const cam: Cam = {yaw: 0.6 + f * 0.012, pitch: 0.4, zoom: 9, cx: 540 + (g > 0 && g < 1 ? Math.sin(f * 2.6) * 6 : 0), cy: 1180};
  return (
    <Stage top="#23123F" bottom="#0C0620" light="#C05CFF" rays floor={1180}>
      <S><ellipse cx={540} cy={1185} rx={240} ry={80} fill="#00000055" /><Box3 a={[-11, -13, 0]} b={[11, 13, h]} cam={cam} layers={22} /></S>
      {g < 0.55 && <Head y={190} size={130} color={PINK} at={w - 4}>GETS WEIRD</Head>}
      {f < w - 4 && <Head y={190} size={100}>but here's where…</Head>}
      <Pill text="pretend!" x={860} y={960} at={cue('pretend', 'pretend')} bg={TEAL} color={INK} size={54} />
      <Huh mood={g > 0.2 ? 'shocked' : 'curious'} x={210} y={1050} h={300} at={0} />
    </Stage>
  );
};

/** Paper tower as a flat column with page edges. */
const Tower: React.FC<{x: number; w: number; top: number; base: number}> = ({x, w, top, base}) => (
  <g>
    <rect x={x} y={top} width={w} height={base - top} fill="#FFF6DE" stroke={INK} strokeWidth={6} />
    <rect x={x + w * 0.68} y={top + 3} width={w * 0.32 - 3} height={base - top - 3} fill="#E3C98F" />
    {Array.from({length: Math.floor((base - top) / 14)}, (_, i) => <line key={i} x1={x + 3} x2={x + w - 3} y1={base - 14 * (i + 1)} y2={base - 14 * (i + 1)} stroke="#C9AC6E" strokeWidth={2} />)}
  </g>
);

const Ladder: React.FC = () => {
  const f = useCurrentFrame(); const tall = cue('ladder', 'taller'), th = cue('ladder', 'thirty'), space = cue('ladder', 'space');
  const out = lerp(f, th - 4, th + 26, 0, 1); // pull back from the city to the edge of space
  const B = 1310, burj = 760, grow = lerp(f, 4, tall + 12, 0, 1);
  const top2 = lerp(f, th + 6, space + 6, 1200, 470);
  return (
    <Stage top={out > 0.5 ? '#050518' : '#2E7BD6'} bottom={out > 0.5 ? '#2E6FD0' : '#BFE4FF'}>
      {out > 0.3 && <div style={{opacity: out, position: 'absolute', inset: 0}}><Stars n={60} /></div>}
      {out < 1 && <svg width={1080} height={1920} style={{position: 'absolute', opacity: 1 - out, transform: `scale(${1 - 0.6 * out})`, transformOrigin: '50% 70%'}}>
        {Array.from({length: 12}, (_, i) => { const h = 90 + random('b' + i) * 170; return <rect key={i} x={i * 95 - 20} y={B - h} width={84} height={h} fill={i % 2 ? '#7FA6C9' : '#94B8D6'} stroke={INK} strokeWidth={4} />; })}
        <rect x={-600} y={B} width={2400} height={1400} fill="#C9B07A" stroke={INK} strokeWidth={7} />
        <g fill="#D6E6F5" stroke={INK} strokeWidth={6}>
          <path d={`M 640 ${B} L 640 ${B - 250} L 672 ${B - 250} L 672 ${B - 430} L 700 ${B - 430} L 700 ${B - 590} L 722 ${B - 590} L 730 ${B - burj} L 738 ${B - 590} L 760 ${B - 590} L 760 ${B - 390} L 790 ${B - 390} L 790 ${B - 210} L 822 ${B - 210} L 822 ${B} Z`} />
          {Array.from({length: 11}, (_, i) => <line key={i} x1={i < 5 ? 655 : 690} x2={i < 5 ? 806 : 770} y1={B - 40 - i * 45} y2={B - 40 - i * 45} strokeWidth={3} opacity={0.5} />)}
        </g>
        <Tower x={260} w={130} top={B - 770 * grow} base={B} />
      </svg>}
      {out > 0 && <svg width={1080} height={1920} style={{position: 'absolute', opacity: out}}>
        <ellipse cx={540} cy={2420} rx={1700} ry={1240} fill="#4FB0FF" opacity={0.35} />
        <ellipse cx={540} cy={2440} rx={1700} ry={1220} fill="#2C8C5A" stroke={INK} strokeWidth={7} />
        <line x1={0} x2={1080} y1={560} y2={560} stroke={TEAL} strokeWidth={7} strokeDasharray="26 18" />
        <Tower x={500} w={80} top={top2} base={1235} />
      </svg>}
      {f < th - 2 ? <>
        <Head y={165} size={130} color={YEL}>23 folds</Head>
        <Tag x={325} y={B - 830} at={tall} size={54} color="#fff">2,752 ft</Tag>
        <Tag x={760} y={B - 830} at={tall + 5} size={54} color={YEL}>2,717 ft</Tag>
        <Pill text="Burj Khalifa" x={735} y={1380} at={tall + 5} bg={INK} size={44} /><Pill text="your paper" x={325} y={1380} at={6} bg={PINK} size={44} />
      </> : <>
        <Head y={165} size={130} color={YEL} at={th}>30 folds</Head>
        <Tag x={255} y={612} at={th + 14} size={40} color={TEAL}>edge of space · 62 mi</Tag>
        <Tag x={760} y={430} at={space} size={60} color="#fff">67 miles</Tag>
        <Huh mood="shocked" x={850} y={900} h={300} at={space} />
      </>}
    </Stage>
  );
};

const Moon: React.FC = () => {
  const f = useCurrentFrame(); const m = cue('moon', 'past'); const g = lerp(f, 6, m + 14, 0, 1);
  // straight line from Earth (centre 250,1190) through the Moon (centre 735,560) and out the other side
  const ax = 330, ay = 1086, dx = 0.61, dy = -0.792, L = 900 * g;
  return (
    <Stage top="#04040F" bottom="#151238" light="#6E7BFF">
      <Stars n={110} />
      <S>
        <circle cx={230} cy={1215} r={215} fill="#4FB0FF" opacity={0.25} /><circle cx={230} cy={1215} r={190} fill="#2F8FE6" stroke={INK} strokeWidth={8} />
        <path d="M 110 1130 Q 170 1060 260 1090 Q 300 1150 230 1190 Q 170 1240 120 1200 Z M 270 1240 Q 350 1200 390 1250 Q 370 1330 300 1360 Q 250 1310 270 1240 Z" fill="#47B36B" stroke={INK} strokeWidth={5} />
        <line x1={ax} y1={ay} x2={ax + dx * L} y2={ay + dy * L} stroke={INK} strokeWidth={50} /><line x1={ax} y1={ay} x2={ax + dx * L} y2={ay + dy * L} stroke="#FFF6DE" strokeWidth={36} />
        <line x1={ax} y1={ay} x2={ax + dx * L} y2={ay + dy * L} stroke="#C9AC6E" strokeWidth={36} strokeDasharray="3 11" />
        <g transform={`translate(${735 + 118} ${560 + 90})`}><circle r={104} fill="#D9DCE6" stroke={INK} strokeWidth={8} />{[[-40, -30, 22], [30, 10, 28], [-20, 48, 16], [44, -52, 13]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#B4B9C9" />)}</g>
      </S>
      <Head y={165} size={130} color={YEL}>42 folds</Head>
      <div style={{position: 'absolute', top: 310, width: '100%', textAlign: 'center', ...label(74)}}><Count to={273000} at={6} len={m + 8} /> miles</div>
      <Tag x={200} y={1455} size={34} color="#ffffffaa">not to scale</Tag>
      <Pill text="Moon: 239,000 mi" x={800} y={840} at={m} bg={CREAM} color={INK} size={44} />
      <Huh mood="shocked" x={840} y={1040} h={320} at={m + 6} />
    </Stage>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame(); const h = cue('catch', 'hundred'), g = cue('catch', 'galaxy'), wide = cue('catch', 'wide');
  const rib = lerp(f, h - 8, wide + 10, 0, 1);
  return (
    <Stage top="#0A0620" bottom="#1D0B3D" light="#FF9BE0">
      <Stars n={80} drift={0} />
      <S>
        <g transform="translate(540 830) scale(1 0.62)">
          <g transform={`rotate(${f * 0.22})`}>
            {[300, 200, 110].map((r, i) => <circle key={r} r={r} fill={['#7A4BD9', '#C46BE8', '#FFD9A0'][i]} opacity={0.22 + i * 0.12} />)}
            {Array.from({length: 520}, (_, i) => { const arm = i % 4, t = random('g' + i) ** 0.7; const R = 40 + t * 420; const a = arm * Math.PI / 2 + t * 4.4 + (random('ga' + i) - 0.5) * 0.65; const s = 3 + random('gs' + i) * 7;
              return <circle key={i} cx={Math.cos(a) * R} cy={Math.sin(a) * R} r={s * (1.25 - t * 0.5)} fill={['#fff', '#FFC2F2', '#A9C6FF', '#FFE2A8'][i % 4]} opacity={0.85} />; })}
            <circle r={62} fill="#FFF3CF" />
          </g>
        </g>
        {rib > 0 && <g><rect x={75} y={806} width={930 * rib} height={48} fill="#fff" stroke={INK} strokeWidth={7} />{Array.from({length: Math.floor(930 * rib / 78)}, (_, i) => <line key={i} x1={75 + (i + 1) * 78} x2={75 + (i + 1) * 78} y1={810} y2={850} stroke="#9FB2C6" strokeWidth={5} strokeDasharray="6 5" />)}</g>}
      </S>
      {f < h - 10 ? <Head y={190} size={130} color={PINK}>THE CATCH</Head> : <>
        <Head y={165} size={120} color={YEL} at={h - 10}>107,000</Head><Tag x={540} y={335} at={h - 4} size={64} color="#fff">light-years of paper</Tag></>}
      <Pill text="our whole galaxy" x={540} y={1210} at={g - 6} bg={PINK} size={54} />
      <Huh mood="thinking" x={860} y={1080} h={270} at={10} />
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const num = cue('end', 'number'), bet = cue('end', 'because');
  const p = 0.35 * lin(f, bet, bet + 24, 0, 1);
  const cam: Cam = {yaw: YAW, pitch: PITCH, zoom: 2.55, cx: 540, cy: 960};
  return (
    <Stage top="#6C3BE4" bottom="#2A1468" light="#FFB3F0" rays>
      <Head y={150} size={150} color={YEL}>YOUR TURN</Head>
      <S><ellipse cx={540} cy={1010} rx={470} ry={170} fill="#00000033" /><FoldSheet p={p} cam={cam} /></S>
      <Tag x={540} y={370} at={num - 8} size={76} color="#fff">my number: <span style={{color: PINK}}>__</span></Tag>
      <Pill text="comment it 👇" x={400} y={1270} at={num} bg={PINK} size={62} />
      <Huh mood="laughing" x={860} y={1090} h={300} at={4} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: PINK, C: Hook}, double: {hue: TEAL, C: Double}, stuck: {hue: ORG, C: Stuck}, britney: {hue: SKY, C: Britney}, trick: {hue: SKY, C: Trick},
  pretend: {hue: PINK, C: Pretend}, ladder: {hue: SKY, C: Ladder}, moon: {hue: SKY, C: Moon}, catch: {hue: PINK, C: Catch}, end: {hue: PINK, C: End},
};
