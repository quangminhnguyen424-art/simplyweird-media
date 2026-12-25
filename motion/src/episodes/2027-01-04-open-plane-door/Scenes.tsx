import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, RED, Pill, Huh, Count} from '../../kit';
import {Stage, Head, Stamp, Tag, Stars, sp, lerp, lin} from '../../stage';
import {Person, Pickup, Cat, stroke} from '../../people';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Can you open a plane door mid-flight? Sources: research.md. Drawings are sketches, not to scale.
export const title = 'can you open a plane door mid-flight?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Cloud: React.FC<{x: number; y: number; s?: number; o?: number}> = ({x, y, s = 1, o = 1}) => <path transform={`translate(${x} ${y}) scale(${s})`} opacity={o} d="M -110 40 Q -140 -30 -66 -40 Q -40 -100 24 -66 Q 90 -84 96 -20 Q 140 40 70 48 H -80 Z" fill="#fff" />;

/** Cabin door seen from inside, 420 x 860, top-left at 0,0. pull = handle turned 0..1. */
const Door: React.FC<{f: number; pull?: number; sky?: string}> = ({f, pull = 0, sky = '#58B7F2'}) => (
  <g>
    <rect x={0} y={0} width={420} height={860} rx={90} fill="#EEF1F8" {...stroke} strokeWidth={12} /><rect x={26} y={26} width={368} height={808} rx={70} fill="none" stroke="#C3CADB" strokeWidth={8} />
    <clipPath id="dw"><rect x={135} y={150} width={150} height={190} rx={70} /></clipPath><rect x={115} y={130} width={190} height={230} rx={86} fill="#C3CADB" {...stroke} /><g clipPath="url(#dw)"><rect x={135} y={150} width={150} height={190} fill={sky} />{[0, 1].map((i) => <Cloud key={i} x={430 - ((f * 7 + i * 210) % 420)} y={220 + i * 60} s={0.5} />)}</g><rect x={135} y={150} width={150} height={190} rx={70} fill="none" {...stroke} />
    <path d="M 60 640 H 360 V 760 Q 360 800 320 800 H 100 Q 60 800 60 760 Z" fill="#D5DBE8" {...stroke} /><path d="M 100 690 H 320" stroke="#AAB4C9" strokeWidth={10} strokeLinecap="round" />
    <rect x={58} y={430} width={304} height={120} rx={36} fill="#C3CADB" {...stroke} /><g transform={`translate(310 490) rotate(${-pull * 16})`}><path d="M 0 0 H -210" stroke={INK} strokeWidth={56} strokeLinecap="round" /><path d="M 0 0 H -210" stroke={RED} strokeWidth={36} strokeLinecap="round" /><circle r={36} fill="#9AA5BD" {...stroke} /></g>
  </g>
);
const Cabin: React.FC<{f: number; children?: React.ReactNode; dark?: boolean}> = ({f, children, dark}) => (
  <S>
    <rect x={-60} y={330} width={1200} height={1010} fill={dark ? '#8FA3CC' : '#DCE6F7'} {...stroke} /><path d="M -60 330 H 1140 V 440 H -60 Z" fill={dark ? '#7388B5' : '#B9C9E6'} {...stroke} /><rect x={-60} y={1330} width={1200} height={700} fill="#3E5A94" {...stroke} strokeWidth={12} />{Array.from({length: 9}, (_, i) => <path key={i} d={`M ${i * 150 - 80} 1400 h 60 M ${i * 150} 1470 h 60 M ${i * 150 - 80} 1560 h 60 M ${i * 150} 1650 h 60`} stroke="#5673B0" strokeWidth={10} strokeLinecap="round" />)}
    {children}
  </S>
);
const Exit: React.FC<{x: number; y: number}> = ({x, y}) => <g transform={`translate(${x} ${y})`}><rect x={-95} y={-38} width={190} height={76} rx={16} fill="#0FA968" {...stroke} /><text y={22} textAnchor="middle" fontFamily="B8" fontSize={60} fill="#fff">EXIT</text></g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const no = cue('hook', 'not'); const j = Math.sin(f * 1.7) * 5, tug = Math.sin(f / 4) * 14; const HX = 640 + j * 0.4, HY = 930;
  return (
    <Stage top="#2FA8D8" bottom="#0B3566" light="#E3F8FF">
      <Cabin f={f}><g transform={`translate(${540 + j * 0.4} 440)`}><Door f={f} pull={0.5 + 0.5 * Math.sin(f / 4)} /></g><Exit x={750} y={386} />
        <Person f={f} x={425 + tug * 0.6} y={1080} s={1.15} lean={-24 + tug * 0.3} mood="strain" hands={[[(HX - 425) / 1.15, (HY - 1080) / 1.15 + 6], [(HX - 425) / 1.15 + 22, (HY - 1080) / 1.15 - 14]]} feet={[[130, 70], [20, 195]]} knee={[-1, -1]} bend={[1, 1]} />
      </Cabin>
      <Head y={126} size={96} at={-30}>nobody can</Head><Head y={222} size={108} at={-30} color={YEL}>open this door</Head>
      <Pill text="35,000 feet up" x={270} y={520} at={no - 6} bg={PINK} size={56} /><Huh mood="shocked" x={120} y={1160} h={230} at={-20} />
    </Stage>
  );
};

/** Jet side view, nose right, about 900 wide, centred. */
const Jet: React.FC<{f: number; body?: string; open?: boolean; cut?: boolean; dots?: boolean}> = ({f, body = '#F7FAFF', open, cut, dots}) => (
  <g>
    <path d="M -400 -50 L -480 -250 H -390 L -270 -80 Z" fill={PINK} {...stroke} strokeWidth={12} />
    <path d="M -440 -30 Q -430 -96 -300 -96 H 270 Q 400 -96 450 -10 Q 460 30 380 60 Q 330 84 240 84 H -230 Q -380 60 -440 -30 Z" fill={cut ? '#FFE9B8' : body} {...stroke} strokeWidth={12} />
    {cut && <g><path d="M -330 36 H 380" stroke={INK} strokeWidth={8} />{Array.from({length: 8}, (_, i) => <g key={i} transform={`translate(${-250 + i * 74} 34)`}><path d="M -16 0 V -46 M -16 -14 H 16" stroke="#4F6FC0" strokeWidth={15} strokeLinecap="round" /><circle cx={-2} cy={-62} r={14} fill={['#F2B48F', '#8D5A3B', '#F2CBA8'][i % 3]} stroke={INK} strokeWidth={5} /></g>)}</g>}
    {dots && Array.from({length: 70}, (_, i) => <circle key={i} cx={-330 + random('dx' + i) * 690 + Math.sin(f / 9 + i) * 8} cy={-72 + random('dy' + i) * 132 + Math.cos(f / 8 + i * 2) * 7} r={7} fill="#FF9F1C" stroke={INK} strokeWidth={2} />)}
    <path d="M 330 -62 Q 390 -58 416 -20 H 336 Z" fill="#9BDDFF" {...stroke} />
    {!cut && Array.from({length: 9}, (_, i) => <rect key={i} x={-250 + i * 58} y={-48} width={28} height={38} rx={13} fill="#5AA9E6" stroke={INK} strokeWidth={6} />)}
    <rect x={272} y={-66} width={44} height={96} rx={16} fill={open ? INK : cut ? 'none' : '#E3E9F5'} stroke={INK} strokeWidth={7} />
    <path d="M 60 40 L -150 200 H -60 L 190 50 Z" fill="#C9D4EA" {...stroke} strokeWidth={12} /><path d="M -20 110 h 110 q 26 26 0 56 h -110 Z" fill="#8FA0C4" {...stroke} />
  </g>
);
const Chips: React.FC = () => {
  const f = useCurrentFrame(); const inn = cue('chips', 'inside'), bag = cue('chips', 'puffed'); const k = sp(f, bag - 5, 9, 150); const y = 800 + Math.sin(f / 13) * 18;
  return (
    <Stage top="#1C3F9E" bottom="#6EC3F2" light="#CDE8FF"><Stars n={30} drift={0} />
      <S>{Array.from({length: 7}, (_, i) => <circle key={i} cx={(random('ox' + i) * 1200 - f * 9 + 2400) % 1200 - 40} cy={400 + random('oy' + i) * 850} r={9} fill="#FF9F1C" stroke={INK} strokeWidth={3} />)}{[0, 1, 2].map((i) => <Cloud key={i} x={1250 - ((f * 11 + i * 480) % 1440)} y={1240 + i * 40} s={1.3} o={0.9} />)}
        {k < 0.5 ? <g transform={`translate(530 ${y}) rotate(-3) scale(${1.08 - k * 0.5})`}><Jet f={f} cut={f > inn - 8} dots={f > inn - 8} /></g>
          : <g transform={`translate(540 ${y}) rotate(${-4 + Math.sin(f / 9) * 2}) scale(${k})`}>
            <path d="M -170 60 L -470 210 H -330 L 60 90 Z M 90 -120 L 330 -300 H 420 L 280 -70 Z" fill="#C9D4EA" {...stroke} strokeWidth={12} />
            <path d="M -330 -260 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 l 30 -22 l 30 22 Q 420 0 330 262 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 l -30 22 l -30 -22 Q -420 0 -330 -260 Z" fill={RED} {...stroke} strokeWidth={13} />
            <path d="M -300 -170 Q -350 0 -300 170" stroke="#ffffff77" strokeWidth={26} fill="none" strokeLinecap="round" /><ellipse cx={20} cy={-10} rx={250} ry={150} fill={YEL} {...stroke} />
            <text x={20} y={4} textAnchor="middle" fontFamily="B8" fontSize={120} fill={INK}>CHIPS</text>{[-110, -45, 20, 85, 150].map((x) => <rect key={x} x={x - 17} y={40} width={34} height={44} rx={15} fill="#5AA9E6" stroke={INK} strokeWidth={6} />)}
          </g>}
      </S>
      <Head y={130} size={f < inn - 6 ? 116 : f < bag - 5 ? 122 : 108} at={f < inn - 6 ? 0 : f < bag - 5 ? inn - 6 : bag - 5} color={f < bag - 5 ? '#fff' : YEL}>{f < inn - 6 ? <>outside: <span style={{color: '#9BDDFF'}}>thin air</span></> : f < bag - 5 ? <>inside: <span style={{color: '#FFB84D'}}>full</span></> : 'you’re in here'}</Head>
      {f > inn && f < bag - 5 && <Pill text="orange dots = air" x={540} y={1130} at={inn + 2} bg={CREAM} color={INK} size={52} />}
    </Stage>
  );
};

const Push: React.FC = () => {
  const f = useCurrentFrame(); const eight = cue('push', 'eight'), ti = cue('push', 'tiny'); const cat = sp(f, ti - 6, 10); const R = 370;
  if (f < eight - 6) return (
    <Stage top="#7A3FD1" bottom="#2A0F5C" light="#FFC9F2"><Head y={140} size={126}>air <span style={{color: YEL}}>pushes out</span></Head>
      <S><g transform={`translate(540 850) scale(${1 + 0.015 * Math.sin(f / 3)})`}><circle r={R} fill="#FFE9B8" {...stroke} strokeWidth={34} /><circle r={R} fill="none" stroke="#EEF1F8" strokeWidth={16} /><path d="M -350 130 H 350" {...stroke} strokeWidth={16} />
        {[-180, -85, 85, 180].map((x, i) => <g key={x} transform={`translate(${x} 122)`}><path d="M -34 0 V -140 Q 0 -168 34 -140 V 0 Z" fill="#4F6FC0" {...stroke} /><circle cy={-160} r={36} fill={['#F2B48F', '#8D5A3B', '#F2CBA8', '#C98B63'][i]} {...stroke} /><circle cx={-12} cy={-160} r={5} fill={INK} /><circle cx={12} cy={-160} r={5} fill={INK} /></g>)}
        {Array.from({length: 12}, (_, i) => { const t = ((f * 1.6 + (i % 3) * 5) % 18) / 18; return <g key={i} transform={`rotate(${i * 30}) translate(0 ${-250 - t * 60})`} opacity={sp(f, 2 + i)}><path d="M 0 40 V -30 M -28 0 L 0 -34 L 28 0" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d="M 0 40 V -30 M -28 0 L 0 -34 L 28 0" fill="none" stroke={ORG} strokeWidth={18} strokeLinecap="round" strokeLinejoin="round" /></g>; })}</g></S>
      <Tag x={540} y={1310} at={4} size={52} color="#fff">the plane, sliced like bread</Tag></Stage>
  );
  return (
    <Stage top="#0E8F86" bottom="#06383B" light="#B8FFF3" rays><Head y={140} size={150} at={eight - 6} color={YEL}>8 pounds</Head><Head y={300} size={74} at={eight + 6}>on every square inch</Head>
      <S><g transform={`translate(540 1120) scale(${sp(f, eight - 6)})`}><path d="M -230 0 L -150 -70 H 230 L 150 0 Z" fill={CREAM} {...stroke} strokeWidth={12} /><path d="M -230 0 V 36 H 150 V 0 M 150 36 L 230 -34 V -70" fill="#D9C9A0" {...stroke} strokeWidth={12} /><path d="M -240 80 V 110 H 156 V 80" fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" /><text x={-42} y={176} textAnchor="middle" fontFamily="B8" fontSize={66} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">1 inch</text></g>
        {cat < 0.4 && [0, 1, 2].map((i) => { const t = ((f + i * 6) % 18) / 18; return <g key={i} opacity={1 - t * 0.6} transform={`translate(${430 + i * 110} ${700 + t * 240})`}><path d="M 0 -60 V 60 M -40 20 L 0 64 L 40 20" fill="none" stroke={INK} strokeWidth={44} strokeLinecap="round" strokeLinejoin="round" /><path d="M 0 -60 V 60 M -40 20 L 0 64 L 40 20" fill="none" stroke={ORG} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /></g>; })}
        {cat > 0.02 && <g transform={`translate(540 ${1088 - (1 - cat) * 700}) scale(1.75 ${1.75 * (0.85 + 0.15 * cat)})`}><Cat f={f} /></g>}</S>
      <Pill text="= one house cat" x={540} y={560} at={ti} bg={PINK} size={66} /></Stage>
  );
};

const TR = ['#FF4D4D', '#3F8CFF', '#FFC02E', '#2EC4B6'];
const Trucks: React.FC = () => {
  const f = useCurrentFrame(); const add = cue('trucks', 'add'), tw = cue('trucks', 'twenty'), four = cue('trucks', 'four'); const at = [four - 3, cue('trucks', 'pickup') - 2, cue('trucks', 'leaning') - 2, cue('trucks', 'one') - 2]; const landed = at.filter((a) => f > a + 5).length; const sq = lin(f, add - 4, add + 34, 0, 60); const flat = lerp(f, four - 20, four - 6, 0, 1); const bump = at.reduce((a, t) => a + (f > t + 5 ? Math.max(0, 1 - (f - t - 5) / 7) * 14 : 0), 0);
  return (
    <Stage top="#F08A3C" bottom="#7A2A12" light="#FFF0C2" rays={f > four - 10}>
      <div style={{position: 'absolute', top: 125, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 150, color: YEL, lineHeight: 1, textShadow: `0 9px 0 ${INK}, 5px 5px 0 ${INK}, -5px 5px 0 ${INK}, 5px -5px 0 ${INK}, -5px -5px 0 ${INK}`}}>{f < tw - 26 ? '' : <Count to={20000} at={tw - 26} len={34} suffix=" lb" />}</div>
      {f < tw - 26 && <Head y={140} size={118}>one <span style={{color: YEL}}>big</span> door</Head>}
      <S>{flat < 0.99 ? <g transform={`translate(540 ${860 + flat * 440}) rotate(${flat * 90}) scale(${1 - 0.02 * flat}) `} opacity={1}><g transform="translate(-210 -430)"><Door f={f} /><clipPath id="dd"><rect width={420} height={860} rx={90} /></clipPath><g clipPath="url(#dd)">{Array.from({length: 60}, (_, i) => i < sq && <rect key={i} x={(i % 6) * 70 + 4} y={Math.floor(i / 6) * 86 + 4} width={62} height={78} rx={10} fill={ORG} opacity={0.72} stroke={INK} strokeWidth={4} />)}</g></g></g>
        : <g transform={`translate(0 ${bump})`}><rect x={105} y={1286} width={870} height={60} rx={28} fill="#EEF1F8" {...stroke} strokeWidth={12} /><rect x={440} y={1262} width={200} height={26} rx={12} fill={RED} {...stroke} /><text x={540} y={1412} textAnchor="middle" fontFamily="B8" fontSize={62} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">the door</text></g>}
        {at.map((t, i) => f > t - 1 && <g key={i} transform={`translate(${540 + [0, 14, -12, 6][i]} ${(1262 + bump - i * 232) - (1 - lin(f, t, t + 6, 0, 1)) * 900}) scale(1.02 ${f > t + 5 && f < t + 10 ? 0.94 : 1.0})`}><Pickup c={TR[i]} /></g>)}</S>
      {landed === 4 && <Huh mood="shocked" x={930} y={1010} h={250} at={at[3] + 8} />}
    </Stage>
  );
};

const arrow = (x: number, y: number, rot: number, c: string, s = 1) => <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M 0 -50 V 46 M -34 12 L 0 50 L 34 12" fill="none" stroke={INK} strokeWidth={38} strokeLinecap="round" strokeLinejoin="round" /><path d="M 0 -50 V 46 M -34 12 L 0 50 L 34 12" fill="none" stroke={c} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /></g>;
const Plug: React.FC = () => {
  const f = useCurrentFrame(); const pop = cue('plug', 'pop'), tub = cue('plug', 'bathtub'), sit = cue('plug', 'sit'), ins = cue('plug', 'inside');
  if (f < tub - 12) return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFD4FF"><Head y={140} size={120}>why no <span style={{color: '#FF8A9A'}}>POP</span>?</Head>
      <S><rect x={-40} y={330} width={1160} height={1000} fill="#DCE6F7" {...stroke} strokeWidth={12} /><g transform={`translate(${330 + (f > pop ? Math.sin(f * 1.5) * 8 : 0)} 400) scale(${1 + (f > pop ? Math.sin(f / 2.5) * 0.02 : 0)})`}><Door f={f} /></g>{Array.from({length: 8}, (_, i) => { const t = ((f * 1.1 + i * 7) % 26) / 26; const a = (i / 8) * Math.PI * 2 + 0.39; const d = 560 - t * 330; return <g key={i} opacity={Math.min(1, (1 - t) * 3)}>{arrow(540 + Math.cos(a) * d * 0.85, 830 + Math.sin(a) * d, (a * 180) / Math.PI + 90, ORG, 1.9 - t * 1.1)}</g>; })}</S><Huh mood="thinking" x={150} y={1130} h={250} at={6} /></Stage>
  );
  if (f < sit - 5) { const d = sp(f, tub + 6, 9); return (
    <Stage top="#0E8F86" bottom="#06383B" light="#B8FFF3"><Head y={140} size={126} at={tub - 12}>bathtub <span style={{color: YEL}}>plug</span></Head>
      <S><path d="M 60 560 Q 70 1160 300 1160 H 440 L 445 1175 H 635 L 640 1160 H 780 Q 1010 1160 1020 560" fill="#4FC3F7" {...stroke} strokeWidth={4} /><path d={`M 72 ${640 + Math.sin(f / 5) * 8} Q 300 ${600 + Math.sin(f / 5) * 14} 540 ${640} T 1008 ${640 - Math.sin(f / 5) * 8} V 540 H 60 Z`} fill="#0B6F69" />
        <path d="M 40 540 Q 60 1190 300 1190 H 425 L 465 1290 M 1040 540 Q 1020 1190 780 1190 H 655 L 615 1290" fill="none" stroke={INK} strokeWidth={64} strokeLinecap="round" /><path d="M 40 540 Q 60 1190 300 1190 H 425 L 465 1290 M 1040 540 Q 1020 1190 780 1190 H 655 L 615 1290" fill="none" stroke="#fff" strokeWidth={42} strokeLinecap="round" />
        <g transform={`translate(540 ${1150 - (1 - d) * 420})`}><path d="M -118 -20 H 118 L 78 84 H -78 Z" fill={RED} {...stroke} strokeWidth={12} /><circle cy={-44} r={24} fill="none" stroke={INK} strokeWidth={22} /><circle cy={-44} r={24} fill="none" stroke="#D7DEEE" strokeWidth={9} /></g>
        {[330, 540, 750].map((x, i) => <g key={x}>{arrow(x, 800 + ((f * 3 + i * 20) % 90), 0, '#fff', 1.1)}</g>)}
        <g transform={`translate(240 ${600 + Math.sin(f / 7) * 10})`}><path d="M -70 0 Q -70 -60 -10 -56 Q 0 -120 50 -110 Q 100 -100 92 -50 L 122 -40 L 90 -24 Q 90 40 20 40 Q -60 40 -70 0 Z" fill={YEL} {...stroke} /><circle cx={56} cy={-70} r={8} fill={INK} /></g></S></Stage>
  ); }
  const d = sp(f, sit + 2, 9);
  return (
    <Stage top="#141A4A" bottom="#3C7FD0" light="#CFE6FF"><Head y={140} size={118} at={sit - 5}>the <span style={{color: YEL}}>door</span> is a plug</Head>
      <S><rect x={-40} y={320} width={620} height={1010} fill="#FFE9B8" /><path d="M 580 320 V 1330" stroke="none" />{[0, 1].map((i) => <Cloud key={i} x={1180 - ((f * 9 + i * 260) % 560)} y={520 + i * 600} s={0.8} />)}
        {Array.from({length: 46}, (_, i) => <circle key={i} cx={10 + random('px' + i) * 470 + Math.sin(f / 8 + i) * 9} cy={350 + random('py' + i) * 950} r={11} fill="#FF9F1C" stroke={INK} strokeWidth={3} />)}
        <path d="M 540 310 H 660 V 540 L 540 480 Z M 540 1340 H 660 V 1110 L 540 1170 Z" fill="#9AA5BD" {...stroke} strokeWidth={12} /><g transform={`translate(${-(1 - d) * 260} 0)`}><path d="M 500 462 L 640 532 V 1118 L 500 1188 Z" fill={RED} {...stroke} strokeWidth={12} /><path d="M 500 780 H 440 V 870" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" strokeLinejoin="round" /><path d="M 500 780 H 440 V 870" fill="none" stroke="#D7DEEE" strokeWidth={16} strokeLinecap="round" strokeLinejoin="round" /></g>
        {d > 0.8 && [600, 1040].map((y, i) => <g key={y}>{arrow(280 + ((f * 4 + i * 30) % 90), y, -90, ORG, 1.5)}</g>)}</S>
      <Pill text="inside" x={220} y={1270} at={ins - 8} bg={ORG} size={60} /><Pill text="outside" x={860} y={1270} at={sit + 4} bg="#2F6BFF" size={60} /></Stage>
  );
};

const Pull: React.FC = () => {
  const f = useCurrentFrame(); const pl = cue('pull', 'pull'), ag = cue('pull', 'against'), gl = cue('pull', 'good'); const s = Math.sin(f / 3.5); const drive = lerp(f, ag - 4, ag + 10, -1150, 0);
  return (
    <Stage top="#8C2F45" bottom="#35101F" light="#FFD9C2"><Head y={140} size={f < ag - 4 ? 122 : f < gl - 3 ? 120 : 160} at={f < ag - 4 ? 0 : f < gl - 3 ? ag - 4 : gl - 3} color={f < gl - 3 ? '#fff' : YEL}>{f < ag - 4 ? <>first, pull <span style={{color: YEL}}>IN</span></> : f < gl - 3 ? <>vs <span style={{color: YEL}}>4 trucks</span></> : 'good luck'}</Head>
      <S><rect x={-40} y={320} width={870} height={1010} fill="#FFE9B8" {...stroke} /><rect x={960} y={320} width={200} height={1010} fill="#58B7F2" /><Cloud x={1050} y={640} s={0.6} /><path d="M 850 310 H 960 V 500 L 850 440 Z M 850 1340 H 960 V 1190 L 850 1250 Z" fill="#9AA5BD" {...stroke} strokeWidth={12} /><path d="M 815 424 L 945 492 V 1198 L 815 1266 Z" fill={RED} {...stroke} strokeWidth={12} />
        <path d="M -40 760 H 815" stroke={INK} strokeWidth={14} />
        <g transform={`translate(${drive} 0)`}>{[[250, 1320, 0], [628, 1320, 1], [250, 1130, 2], [628, 1130, 3]].map(([x, y, i]) => <g key={i} transform={`translate(${x + Math.sin(f * 1.3 + i) * 3} ${y - (i > 1 ? 6 : 0)}) scale(0.72)`}><Pickup c={TR[i]} spin={f * 22} />{[0, 1, 2].map((q) => { const t = ((f + q * 5 + i * 3) % 15) / 15; return <circle key={q} cx={-280 - t * 90} cy={-20 - t * 60} r={14 + t * 26} fill="#fff" opacity={0.7 * (1 - t)} />; })}</g>)}</g>
        <Person f={f} x={600 + s * 8} y={600} s={0.92} lean={-30 + s * 4} mood="strain" hands={[[196, -62], [150, -58]]} feet={[[130, 140], [40, 142]]} bend={[1, 1]} shirt={TEAL} />
        <path d={`M ${600 + 186 * 0.92} 543 H 812`} stroke={INK} strokeWidth={24} strokeLinecap="round" /><path d={`M ${600 + 186 * 0.92} 543 H 812`} stroke="#D7DEEE" strokeWidth={10} strokeLinecap="round" />
        {f > pl - 6 && f < ag + 6 && arrow(200 - ((f * 3) % 60), 420, 90, TEAL, 1.6)}</S>
    </Stage>
  );
};

const Catch: React.FC = () => {
  const f = useCurrentFrame(); const cl = cue('catch', 'close'), dis = cue('catch', 'disappears'), yr = cue('catch', 'twenty'), kr = cue('catch', 'passenger'); const p = lerp(f, cl - 10, dis + 6, 0, 1); const px = 200 + 560 * p, py = 520 + 520 * p; const g = 8 * (1 - 0.94 * p);
  if (f > yr - 5) return (
    <Stage top="#1A1030" bottom="#4B1E63" light="#FFB6E1"><Stars n={50} /><Head y={150} size={200} at={yr - 5} color={YEL}>2023</Head><Head y={370} size={104} at={kr + 8}>South Korea</Head>
      <S><rect x={-20} y={1240} width={1120} height={120} fill="#3A2A66" {...stroke} /><g transform={`translate(560 ${940 + Math.sin(f / 9) * 10}) rotate(5) scale(${1.05 * sp(f, yr - 2)})`}><Jet f={f} /></g>{Array.from({length: 10}, (_, i) => <path key={i} d={`M ${(i * 130 - f * 24 + 4000) % 1300 - 100} ${620 + random('kk' + i) * 560} h 90`} stroke="#ffffff66" strokeWidth={10} strokeLinecap="round" />)}</S>
      <Huh mood="shocked" x={170} y={1090} h={300} at={kr} /><Stamp text="REALLY?!" x={760} y={620} at={cue('catch', 'really') - 2} size={100} /></Stage>
  );
  return (
    <Stage top="#3AA0E0" bottom="#BFE8FF" light="#ffffff"><Head y={140} size={124} at={0}>the <span style={{color: YEL}}>catch</span></Head>
      <S>{[0, 1, 2].map((i) => <Cloud key={i} x={1200 - ((f * 6 + i * 430) % 1350)} y={430 + i * 160} s={1.1} o={0.9} />)}<path d="M -20 1230 Q 260 1180 540 1225 T 1100 1210 V 1960 H -20 Z" fill="#4CAF6E" {...stroke} strokeWidth={12} /><path d="M 520 1290 H 1100 V 1360 H 440 Z" fill="#5B6178" {...stroke} /><path d="M 560 1326 H 1080" stroke="#fff" strokeWidth={10} strokeDasharray="50 36" />
        <g transform={`translate(${px} ${py}) rotate(${8 * (1 - p) + 3}) scale(0.52)`}><Jet f={f} /></g>
        <g transform={`translate(800 600) scale(${sp(f, cl - 12)})`}><circle r={190} fill={CREAM} {...stroke} strokeWidth={14} /><path d="M -120 70 A 140 140 0 1 1 120 70" fill="none" stroke="#D8CBA6" strokeWidth={34} strokeLinecap="round" /><path d="M 28 -137 A 140 140 0 0 1 120 70" fill="none" stroke={RED} strokeWidth={34} strokeLinecap="round" /><g transform={`rotate(${-120 + (g / 8) * 240})`}><path d="M 0 20 V -112" stroke={INK} strokeWidth={18} strokeLinecap="round" /></g><circle r={24} fill={INK} /><text y={130} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>push</text></g></S>
      <Pill text="almost zero" x={780} y={860} at={dis - 4} bg={PINK} size={58} /></Stage>
  );
};

const Korea: React.FC = () => {
  const f = useCurrentFrame(); const dr = cue('korea', 'door'), sw = cue('korea', 'swung'), wi = cue('korea', 'wind'); const o = lerp(f, sw - 2, sw + 9, 0, 1); const b = lerp(f, sw + 2, sw + 12, 0, 1); const shk = b * Math.sin(f * 2.3) * 5;
  return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFD4FF">
      <div style={{position: 'absolute', inset: 0, transform: `translate(${shk}px, ${shk * 0.6}px)`}}><Cabin f={f} dark={o < 0.5}>
        <clipPath id="hole"><rect x={600} y={440} width={400} height={860} rx={86} /></clipPath><rect x={590} y={430} width={420} height={880} rx={92} fill={INK} /><g clipPath="url(#hole)"><rect x={600} y={440} width={400} height={860} fill="#8FD6FF" /><Cloud x={1080 - ((f * 26) % 620)} y={620} s={0.9} /><path d="M 590 1060 Q 700 1020 800 1050 T 1010 1030 V 1310 H 590 Z" fill="#58B36F" />{Array.from({length: 7}, (_, i) => { const x = 1060 - ((f * 20 + i * 90) % 560); return <g key={i} transform={`translate(${x} ${1130 + (i % 3) * 40})`}><rect width={44} height={34} fill={['#fff', '#FFD0B5', '#D7DEEE'][i % 3]} stroke={INK} strokeWidth={5} /><path d="M -8 0 L 22 -26 L 52 0 Z" fill="#E0596C" stroke={INK} strokeWidth={5} /></g>; })}</g>
        <g transform={`translate(${600 + o * 408} 440) scale(${1 - o * 0.72} 1)`}><Door f={f} pull={lin(f, dr - 8, sw, 0, 1)} /></g><Exit x={800} y={386} />
        {b > 0 && Array.from({length: 16}, (_, i) => { const t = ((f * 30 + i * 137) % 1300); return <path key={i} d={`M ${900 - t} ${480 + random('wk' + i) * 780 + Math.sin(t / 90) * 24} q -70 -26 -150 0 t -110 6`} fill="none" stroke="#fff" strokeWidth={9} strokeLinecap="round" opacity={0.75} />; })}
        {b > 0 && [[TEAL, 0], [YEL, 300], [PINK, 620]].map(([c, d], i) => { const t = (f * 19 + (d as number)) % 1200; return <g key={i} transform={`translate(${900 - t} ${560 + i * 110 + Math.sin(t / 70) * 70}) rotate(${f * 14 + i * 90})`}><path d="M -40 -26 H 40 V 26 H -40 Z" fill={c as string} {...stroke} strokeWidth={6} /></g>; })}
        {[130, 390].map((x, i) => <Person key={x} f={f + i * 7} x={x} y={1210} s={1.05} lean={-10 * b} mood={b > 0.2 ? 'shock' : 'calm'} blow={b} long={!i} hair={i ? '#2B2140' : '#8A3E1E'} skin={i ? '#C98B63' : '#F2B48F'} shirt={i ? ORG : TEAL} noLegs hands={b > 0.2 ? [[90, -60], [60, 0]] : [[50, 10], [30, 20]]} feet={[[0, 0], [0, 0]]} bend={[1, 1]} />)}
        {[130, 390].map((x) => <path key={x} d={`M ${x - 130} 1420 V 1180 Q ${x - 110} 1130 ${x} 1130 Q ${x + 110} 1130 ${x + 130} 1180 V 1420 Z`} fill="#4F6FC0" {...stroke} strokeWidth={12} />)}
      </Cabin></div>
      <Head y={140} size={f < sw - 2 ? 150 : 165} at={f < sw - 2 ? 0 : wi - 14} color={f < sw - 2 ? YEL : '#9BE8FF'}>{f < sw - 2 ? '700 feet' : 'WHOOOSH'}</Head>
    </Stage>
  );
};

const Bill: React.FC = () => {
  const f = useCurrentFrame(); const ct = cue('bill', 'court'), bi = cue('bill', 'bill'), hf = cue('bill', 'half'); const la = lerp(f, 0, 26, 0, 1);
  if (f < ct - 8) return (
    <Stage top="#3AA0E0" bottom="#BFE8FF" light="#ffffff"><Head y={150} size={138} color="#C8FFD9">safe landing</Head>
      <S><Cloud x={220} y={480} s={1.2} /><Cloud x={880} y={600} s={0.9} /><rect x={-20} y={1130} width={1120} height={860} fill="#4CAF6E" {...stroke} /><rect x={-20} y={1190} width={1120} height={130} fill="#5B6178" {...stroke} /><path d="M -20 1255 H 1100" stroke="#fff" strokeWidth={12} strokeDasharray="90 60" strokeDashoffset={f * 26 * (1 - la * 0.6)} /><g transform={`translate(520 ${760 + la * 215}) rotate(${-7 * (1 - la)}) scale(1.05)`}><path d="M 250 80 V 190 M -120 80 V 190" stroke={INK} strokeWidth={18} /><circle cx={250} cy={196} r={34} fill={INK} /><circle cx={-120} cy={196} r={34} fill={INK} /><Jet f={f} open /></g>{la > 0.9 && [0, 1, 2, 3].map((i) => <circle key={i} cx={330 - ((f * 6 + i * 40) % 200)} cy={1170 - ((f + i * 9) % 30)} r={22 + i * 6} fill="#fff" opacity={0.6} />)}</S></Stage>
  );
  const un = lerp(f, bi - 8, bi + 18, 0, 1); const g = f < bi - 6 ? -34 + 34 * Math.abs(Math.sin((f - ct) / 5)) : 0;
  return (
    <Stage top="#0F7A5A" bottom="#052E26" light="#C8FFD9"><Head y={140} size={138} at={ct - 8}>the <span style={{color: YEL}}>bill</span></Head>
      <S><g transform={`translate(560 ${360})`}><path d={`M -250 0 H 250 V ${60 + un * 880} ${Array.from({length: 10}, (_, i) => `l -25 ${i % 2 ? -26 : 26} l -25 ${i % 2 ? 0 : 0}`).join(' ')} V 0 Z`} fill={CREAM} {...stroke} strokeWidth={12} />{un > 0.4 && ['1 plane door', '1 slide', '1 cabin', 'repairs'].map((t, i) => <g key={t} opacity={lin(f, bi + 2 + i * 4, bi + 5 + i * 4, 0, 1)}><text x={-205} y={120 + i * 105} fontFamily="B8" fontSize={58} fill={INK}>{t}</text><path d={`M 120 ${100 + i * 105} h 90`} stroke="#8A8272" strokeWidth={14} strokeLinecap="round" /></g>)}{un > 0.8 && <path d="M -210 530 H 210" stroke={INK} strokeWidth={10} strokeDasharray="22 16" />}</g>
        <g transform={`translate(190 1090) rotate(${g} -40 90)`}><path d="M 30 40 L 170 190" stroke={INK} strokeWidth={44} strokeLinecap="round" /><path d="M 30 40 L 170 190" stroke="#B0713D" strokeWidth={24} strokeLinecap="round" /><g transform="rotate(45)"><rect x={-90} y={-60} width={180} height={104} rx={22} fill="#8A4F28" {...stroke} strokeWidth={12} /><path d="M -50 -60 V 44 M 50 -60 V 44" stroke={YEL} strokeWidth={14} /></g></g><rect x={40} y={1240} width={230} height={56} rx={20} fill="#8A4F28" {...stroke} strokeWidth={12} /></S>
      <Stamp text="≈ $500,000" x={560} y={1010} at={hf - 3} size={112} rot={-6} /></Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const lk = cue('end', 'locks'), tp = cue('end', 'top'), fo = cue('end', 'four'), air = cue('end', 'air'); const j = f > fo ? Math.sin(f * 1.5) * 3 : 0;
  return (
    <Stage top="#2FA8D8" bottom="#0B3566" light="#E3F8FF"><Cabin f={f}><g transform={`translate(${590 + j} 440)`}><Door f={f} /></g><Exit x={800} y={386} />
      {[600, 790, 1180].map((y, i) => { const k = sp(f, lk - 4 + i * 4, 9); return <g key={y} transform={`translate(${i === 1 ? 1010 : 1010} ${y}) scale(${k})`}><path d="M -26 -26 V -58 Q -26 -88 0 -88 Q 26 -88 26 -58 V -26" fill="none" stroke={INK} strokeWidth={34} /><path d="M -26 -26 V -58 Q -26 -88 0 -88 Q 26 -88 26 -58 V -26" fill="none" stroke="#D7DEEE" strokeWidth={16} /><rect x={-50} y={-32} width={100} height={84} rx={18} fill={YEL} {...stroke} /><circle cy={6} r={11} fill={INK} /></g>; })}
      {[[210, 1320], [210, 1080], [210, 840], [210, 600]].map(([x, y], i) => { const t = fo - 3 + i * 5; const k = lerp(f, t, t + 10, -700, 0); return f > t && <g key={i} transform={`translate(${x + 85 + k + Math.sin(f / 3 + i) * 4} ${y}) scale(1.0 0.98)`}><path d="M -270 -20 Q -310 -120 -230 -150 Q -200 -260 -60 -240 Q 60 -300 130 -220 Q 260 -200 262 -100 Q 290 -20 220 0 H -220 Z" fill="#9BDDFF" opacity={0.75} /><Pickup ghost spin={f * 20} /></g>; })}
    </Cabin>
      <Head y={120} size={104} at={f < fo - 3 ? 0 : fo - 3}>{f < fo - 3 ? 'way up here?' : 'locks'}</Head><Head y={222} size={118} at={f < fo - 3 ? lk - 4 : fo + 2} color={YEL}>{f < fo - 3 ? 'real locks' : '+ 4 air trucks'}</Head>
      {f > air - 4 && <Stamp text="NOPE" x={800} y={870} at={air + 2} size={130} />}
    </Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#2FA8D8'}, chips: {C: Chips, hue: '#3F8CFF'}, push: {C: Push, hue: '#7A3FD1'}, trucks: {C: Trucks, hue: ORG}, plug: {C: Plug, hue: TEAL}, pull: {C: Pull, hue: '#8C2F45'}, catch: {C: Catch, hue: '#3AA0E0'}, korea: {C: Korea, hue: '#3157C9'}, bill: {C: Bill, hue: '#0F7A5A'}, end: {C: End, hue: '#2FA8D8'},
};
