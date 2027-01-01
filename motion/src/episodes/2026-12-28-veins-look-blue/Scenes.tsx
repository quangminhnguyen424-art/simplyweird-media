import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Head, Stamp, Tag, sp, lerp, lin, label} from '../../stage';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Why veins look blue. Sources: research.md. Light-path and bar drawings are sketches of the mechanism, not measured data.
export const title = 'why do your veins look blue?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const stroke = {stroke: INK, strokeWidth: 9, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const BRIGHT = '#F0263C', DARK = '#8E0F24', SK = '#F2B48F', SKD = '#D98F6C';

const VEINS = ['M 470 1500 C 455 1330 505 1240 480 1090 C 465 1000 430 940 440 850', 'M 480 1090 C 520 1010 590 980 600 880 C 604 830 590 790 596 750', 'M 620 1500 C 630 1370 592 1290 612 1180 C 626 1110 648 1070 640 985', 'M 492 1200 C 530 1190 575 1210 608 1192'];
/** Palm-side forearm and open hand, wrist near y = 950. reveal 0..1 slides an "inside" window up the arm. */
const Arm: React.FC<{f: number; reveal?: number; pulse?: boolean}> = ({f, reveal = 0, pulse = true}) => {
  const ARM = 'M 330 1560 C 345 1300 390 1120 392 960 C 392 880 340 830 330 740 C 325 690 330 640 345 590 H 735 C 752 650 752 700 742 760 C 730 840 688 880 690 960 C 694 1120 735 1300 752 1560 Z'; const wY = 1500 - reveal * 780;
  return (
    <g transform={`rotate(${Math.sin(f / 26) * 1.4} 540 1500)`}>
      {[[372, 250, 78, 400, -7], [472, 180, 82, 460, -2], [574, 205, 80, 440, 2], [668, 290, 72, 360, 8]].map(([x, y, w, h, a], i) => <g key={i} transform={`rotate(${a + Math.sin(f / 17 + i) * 1.2} ${x + w / 2} ${y + h})`}><rect x={x} y={y} width={w} height={h} rx={w / 2} fill={SK} {...stroke} />{[0.36, 0.62].map((q) => <path key={q} d={`M ${x + 18} ${y + h * q} q ${w / 2 - 18} 12 ${w - 36} 0`} fill="none" stroke={SKD} strokeWidth={6} strokeLinecap="round" />)}</g>)}
      <path d="M 342 830 C 250 780 190 700 170 600 C 160 540 230 520 258 572 C 290 640 320 650 370 660 Z" fill={SK} {...stroke} />
      <path d={ARM} fill={SK} {...stroke} /><path d="M 352 584 H 728 L 716 670 H 372 Z" fill={SK} />
      <path d="M 372 740 Q 480 690 700 700 M 360 790 Q 470 800 560 880 M 402 962 Q 540 990 682 962 M 398 992 Q 540 1018 684 992" fill="none" stroke={SKD} strokeWidth={8} strokeLinecap="round" />
      {VEINS.map((d) => <g key={d} fill="none" strokeLinecap="round"><path d={d} stroke="#6F9DB6" strokeWidth={30} opacity={0.55} /><path d={d} stroke="#4C86AE" strokeWidth={17} />{pulse && <path d={d} stroke="#A9D3EA" strokeWidth={8} pathLength={1} strokeDasharray="0.07 0.18" strokeDashoffset={-f * 0.012} />}</g>)}
      {reveal > 0.01 && <g><clipPath id="win"><rect x={0} y={wY} width={1080} height={1600 - wY} /></clipPath><g clipPath="url(#win)"><path d={ARM} fill="#5B1626" {...stroke} />{VEINS.map((d) => <g key={d} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={50} /><path d={d} stroke="#B3142D" strokeWidth={36} /><path d={d} stroke="#FF7C8C" strokeWidth={14} pathLength={1} strokeDasharray="0.03 0.07" strokeDashoffset={-f * 0.014} /></g>)}</g><rect x={250} y={wY - 9} width={580} height={18} rx={9} fill={YEL} stroke={INK} strokeWidth={6} /></g>}
    </g>
  );
};
/** Red blood cell: a disc with a dent. */
const Cell: React.FC<{x: number; y: number; s: number; a: number; c: string}> = ({x, y, s, a, c}) => <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}><ellipse rx={62} ry={46} fill={c} {...stroke} /><ellipse rx={30} ry={18} fill="#00000038" /><path d="M -40 -16 Q -24 -34 4 -34" fill="none" stroke="#ffffff88" strokeWidth={8} strokeLinecap="round" /></g>;
const mixc = (a: string, b: string, k: number) => { const p = (h: string, s: number) => (parseInt(h.slice(1), 16) >> s) & 255; return `rgb(${[16, 8, 0].map((s) => Math.round(p(a, s) + (p(b, s) - p(a, s)) * k)).join(',')})`; };

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const bl = cue('hook', 'blue'), no = cue('hook', "isn't");
  const g = f - no;
  return (
    <Stage top="#2FA8D8" bottom="#0B3566" light="#E3F8FF" rays>
      <S><g transform={`translate(0 ${170}) scale(1) `}><Arm f={f} reveal={lerp(f, no - 4, no + 16, 0, 0.62)} /></g></S>
      <Head y={125} size={f < no - 4 ? 160 : 150} color={f < no - 4 ? '#7FD0FF' : '#FF5468'} at={f < no - 4 ? -30 : no - 4}>{f < no - 4 ? 'BLUE VEINS?' : 'RED BLOOD'}</Head>
      {f > bl && f < no - 4 && <S><g opacity={Math.min(1, (f - bl) / 3)} transform={`translate(${Math.sin(f / 2.5) * 10} ${Math.sin(f / 2.5) * -5})`} fill="none" strokeLinecap="round" strokeLinejoin="round">{[INK, YEL].map((c, k) => <path key={c} d="M 930 900 Q 860 1090 700 1130 M 760 1080 L 694 1132 L 772 1162" stroke={c} strokeWidth={k ? 19 : 36} />)}</g></S>}
      <Huh mood={g > 0 ? 'shocked' : 'curious'} x={930} y={1130} h={270} at={-20} />
    </Stage>
  );
};

const Myth: React.FC = () => {
  const f = useCurrentFrame(); const tu = cue('myth', 'turns'), no = cue('myth', 'nope');
  return (
    <Stage top="#7A3FD1" bottom="#2A0F5C" light="#FFC9F2">
      <Head y={150} size={130}>the <span style={{color: YEL}}>myth</span></Head>
      <S>
        <rect x={-30} y={430} width={600} height={760} fill={SK} {...stroke} strokeWidth={12} /><rect x={-30} y={620} width={640} height={380} fill="#3A2A66" {...stroke} />
        <text x={270} y={550} textAnchor="middle" fontFamily="B8" fontSize={74} fill={INK}>inside you</text>
        <g opacity={sp(f, tu - 16)}>{[[840, 520], [930, 1080]].map(([x, y], i) => <g key={i} transform={`translate(${x + Math.sin(f / 12 + i) * 14} ${y})`}><path d="M -110 40 Q -140 -30 -66 -40 Q -40 -100 24 -66 Q 90 -84 96 -20 Q 140 40 70 48 H -80 Z" fill="#fff" {...stroke} /><text y={24} textAnchor="middle" fontFamily="B8" fontSize={64} fill={INK}>air</text></g>)}</g>
        {Array.from({length: 16}, (_, i) => { const t = ((f * 9 + i * 87) % 1390) - 130; const out = f > tu - 10; const x = out ? t : (t % 640) - 60; const k = Math.min(1, Math.max(0, (x - 590) / 90)); const y = 810 + (random('my' + i) - 0.5) * 230 + (k > 0 ? (random('mz' + i) - 0.5) * 380 * k : 0); return <Cell key={i} x={x} y={y} s={0.85} a={f * 3 + i * 40} c={mixc('#2F6BFF', BRIGHT, k)} />; })}
      </S>
      <Pill text="blue?" x={250} y={1090} at={cue('myth', 'blue')} bg="#2F6BFF" size={66} /><Pill text="red?" x={800} y={1230} at={cue('myth', 'red')} bg={BRIGHT} size={66} />
      <Stamp text="NOPE" x={540} y={820} at={no - 2} size={220} />
    </Stage>
  );
};

const Tube: React.FC = () => {
  const f = useCurrentFrame(); const fi = cue('tube', 'fills'), air = cue('tube', 'air'), dk = cue('tube', 'dark'); const lvl = lin(f, fi - 6, dk + 8, 0, 1); const TOP = 560, H = 640; const fillY = TOP + H * (1 - 0.82 * lvl);
  return (
    <Stage top="#0E8F86" bottom="#06383B" light="#B8FFF3">
      <Head y={145} size={f < dk - 4 ? 128 : 165} at={f < dk - 4 ? 0 : dk - 4} color={f < dk - 4 ? '#fff' : '#FF7A8A'}>{f < dk - 4 ? 'the blood test' : 'DARK RED'}</Head>
      <S>
        <path d="M -40 1010 Q 160 930 420 960 L 430 1290 Q 180 1320 -40 1400 Z" fill={SK} {...stroke} strokeWidth={12} /><path d="M -40 1150 Q 170 1090 380 1130" fill="none" stroke="#4C86AE" strokeWidth={36} strokeLinecap="round" opacity={0.8} /><path d="M -40 1150 Q 170 1090 380 1130" fill="none" stroke="#A9D3EA" strokeWidth={9} strokeLinecap="round" strokeDasharray="34 60" strokeDashoffset={-f * 6} />
        <path d="M 330 1115 L 480 930" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M 330 1115 L 480 930" stroke="#DDE4F2" strokeWidth={13} strokeLinecap="round" /><rect x={440} y={840} width={96} height={130} rx={18} fill={YEL} {...stroke} transform="rotate(38 488 905)" />
        <path d="M 520 860 C 580 740 560 470 760 470 V 560" fill="none" stroke={INK} strokeWidth={42} strokeLinecap="round" /><path d="M 520 860 C 580 740 560 470 760 470 V 560" fill="none" stroke="#E9F4FF" strokeWidth={26} strokeLinecap="round" /><path d="M 520 860 C 580 740 560 470 760 470 V 560" fill="none" stroke={DARK} strokeWidth={22} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(f, fi - 16, fi - 2, 0, 1)} />
        <path d={`M 640 ${TOP} H 880 V ${TOP + H - 100} Q 880 ${TOP + H + 20} 760 ${TOP + H + 20} Q 640 ${TOP + H + 20} 640 ${TOP + H - 100} Z`} fill="#ffffff2e" /><clipPath id="tb"><path d={`M 640 ${TOP} H 880 V ${TOP + H - 100} Q 880 ${TOP + H + 20} 760 ${TOP + H + 20} Q 640 ${TOP + H + 20} 640 ${TOP + H - 100} Z`} /></clipPath>
        <g clipPath="url(#tb)"><path d={`M 620 ${fillY} Q 700 ${fillY + Math.sin(f / 4) * 14} 760 ${fillY} T 900 ${fillY} V 1300 H 620 Z`} fill={DARK} /><path d={`M 620 ${fillY} Q 700 ${fillY + Math.sin(f / 4) * 14} 760 ${fillY} T 900 ${fillY}`} fill="none" stroke="#C4344C" strokeWidth={14} />{lvl > 0 && lvl < 1 && <rect x={750} y={TOP} width={20} height={Math.max(0, fillY - TOP)} rx={9} fill={DARK} />}</g>
        <path d={`M 640 ${TOP} H 880 V ${TOP + H - 100} Q 880 ${TOP + H + 20} 760 ${TOP + H + 20} Q 640 ${TOP + H + 20} 640 ${TOP + H - 100} Z`} fill="none" {...stroke} strokeWidth={13} /><path d={`M 672 ${TOP + 60} V ${TOP + 430}`} stroke="#ffffffaa" strokeWidth={16} strokeLinecap="round" /><rect x={618} y={TOP - 50} width={284} height={96} rx={22} fill="#8E6BD8" {...stroke} />
      </S>
      <Pill text="no air needed" x={300} y={620} at={air - 8} bg={CREAM} color={INK} size={56} />
      <Huh mood={f > dk ? 'laughing' : 'explaining'} x={190} y={680} h={250} at={8} />
    </Stage>
  );
};

const Iron: React.FC = () => {
  const f = useCurrentFrame(); const ir = cue('iron', 'protein'), full = cue('iron', 'full'), low = cue('iron', 'running'), nv = cue('iron', 'never');
  if (f < full - 4) return (
    <Stage top="#8C2F45" bottom="#35101F" light="#FFD9C2">
      <Head y={150} size={122}>why it’s <span style={{color: '#FF7A8A'}}>red</span></Head>
      <S><g transform={`translate(540 830) scale(${sp(f, 0, 11) * 1.05})`}>{[[-150, -150], [150, -150], [-150, 150], [150, 150]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${Math.sin(f / 11 + i) * 6})`}><path d="M -140 0 Q -170 -140 -20 -140 Q 150 -160 140 -10 Q 160 140 0 140 Q -150 150 -140 0 Z" fill={i % 3 ? '#E8405A' : '#C22A46'} {...stroke} /><path d="M -90 -30 Q -40 -100 30 -60 Q 90 -20 40 50 Q -20 100 -80 50" fill="none" stroke="#FF93A3" strokeWidth={18} strokeLinecap="round" /><g transform={`scale(${sp(f, ir - 6 + i * 3, 9)})`}><circle r={52} fill="#B9C2D6" {...stroke} /><path d="M -26 -20 Q -12 -36 10 -34" stroke="#fff" strokeWidth={9} fill="none" strokeLinecap="round" /><text y={22} textAnchor="middle" fontFamily="B8" fontSize={56} fill={INK}>Fe</text></g></g>)}</g></S>
      <Pill text="Fe = iron" x={540} y={1330} at={ir} bg="#B9C2D6" color={INK} size={62} /><Tag x={540} y={360} at={6} size={58} color="#fff">hemoglobin</Tag>
    </Stage>
  );
  const o = 1 - lerp(f, low - 4, low + 12, 0, 1); const col = mixc(DARK, BRIGHT, o); const ox = Math.round(8 * o);
  return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFD4FF">
      <Head y={150} size={140} at={f < low - 4 ? full - 4 : low - 4} color={f < low - 4 ? '#FF7A8A' : '#E0596C'}>{f < low - 4 ? 'bright red' : 'darker red'}</Head>
      <Tag x={540} y={345} at={full} size={58} color="#fff">{f < low - 4 ? 'full of oxygen' : 'low on oxygen'}</Tag>
      <S><rect x={-30} y={470} width={1140} height={560} fill="#FFC2B5" {...stroke} strokeWidth={14} /><rect x={-30} y={520} width={1140} height={460} fill="#5B1626" />
        {Array.from({length: 15}, (_, i) => { const x = ((f * (8 + (i % 3)) + i * 97) % 1360) - 130, y = 600 + random('iy' + i) * 300; return <g key={i}><Cell x={x} y={y} s={1.12} a={Math.sin(f / 14 + i) * 30 + i * 20} c={col} />{i % 15 < ox * 2 && [[-34, -40], [36, 34]].map(([dx, dy], j) => <circle key={j} cx={x + dx} cy={y + dy} r={20} fill="#BFF1FF" stroke={INK} strokeWidth={6} />)}</g>; })}
        <g transform="translate(0 1200)">{[[250, BRIGHT], [540, DARK], [830, '#2F6BFF']].map(([x, c], i) => <g key={i} transform={`translate(${x} 0) scale(${sp(f, [full, low, nv - 6][i])})`}><path d="M 0 -120 C 40 -50 90 -20 90 40 A 90 90 0 0 1 -90 40 C -90 -20 -40 -50 0 -120 Z" fill={c as string} {...stroke} strokeWidth={12} /><path d="M -46 40 Q -44 80 -8 92" fill="none" stroke="#ffffff99" strokeWidth={14} strokeLinecap="round" />{i === 2 && f > nv && <path d="M -110 -90 L 110 120 M 110 -90 L -110 120" stroke={RED} strokeWidth={34} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - lin(f, nv, nv + 9, 0, 1)} />}</g>)}</g></S>
    </Stage>
  );
};

/** Slab of skin with a vein; light comes in from above. */
const Light: React.FC = () => {
  const f = useCurrentFrame(); const sk = cue('light', 'skin'), rd = cue('light', 'red'), sw = cue('light', 'swallows'), bl = cue('light', 'blue'), bo = cue('light', 'bounces'); const SY = 640;
  const beam = (x: number, at: number, depth: number, c: string, back: boolean, i: number) => { const g = f - at - i * 4; if (g < 0) return null; const T = 26; const u = (g % (T * 1.6)) / T; if (u > 1.2) return null; const down = Math.min(1, u / 0.5), up = back ? Math.max(0, (u - 0.5) / 0.6) : 0; const y0 = 400, yd = y0 + (depth - y0) * down; const x1 = x + 26 * down; return <g key={`${c}${x}${i}`} strokeLinecap="round" fill="none"><path d={`M ${x + 26 * Math.max(0, down - 0.45)} ${y0 + (depth - y0) * Math.max(0, down - 0.45)} L ${x1} ${yd}`} stroke={c} strokeWidth={20} opacity={up ? Math.max(0, 1 - up * 3) : 1} />{up > 0 && <path d={`M ${x + 26 + 110 * Math.max(0, up - 0.4)} ${depth - (depth - 380) * Math.max(0, up - 0.4)} L ${x + 26 + 110 * up} ${depth - (depth - 380) * up}`} stroke={c} strokeWidth={20} />}{!back && u > 0.5 && <circle cx={x + 26} cy={depth} r={(u - 0.5) * 80} stroke={c} strokeWidth={10} opacity={1.2 - u} />}</g>; };
  const VY = 1050;
  return (
    <Stage top="#141A4A" bottom="#070A22" light="#FFF3C4">
      <Head y={140} size={f < sk - 6 ? 112 : f < rd - 4 ? 135 : 106} at={f < sk - 6 ? 0 : f < rd - 4 ? sk - 6 : f < bl - 4 ? rd - 4 : bl - 4}>{f < sk - 6 ? <>who’s <span style={{color: '#6FB2FF'}}>painting?</span></> : f < rd - 4 ? <>it’s your <span style={{color: SK}}>skin</span></> : f < bl - 4 ? <><span style={{color: '#FF5468'}}>red</span> sinks deep</> : <><span style={{color: '#6FB2FF'}}>blue</span> bounces back</>}</Head>
      <S>
        <path d={`M -20 ${SY} Q 270 ${SY - 26} 540 ${SY} T 1100 ${SY} V 1430 H -20 Z`} fill={SK} {...stroke} strokeWidth={12} /><path d={`M -20 ${SY + 110} Q 270 ${SY + 80} 540 ${SY + 110} T 1100 ${SY + 110} V 1430 H -20 Z`} fill="#E99A7A" /><path d={`M -20 ${SY + 320} Q 270 ${SY + 290} 540 ${SY + 320} T 1100 ${SY + 320} V 1430 H -20 Z`} fill="#D97F66" />
        {[[210, 730], [900, 740], [120, 890], [960, 900], [330, 1290], [800, 1300]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r={14 + (i % 3) * 5} fill="#00000018" />)}
        <circle cx={540} cy={VY + 60} r={170} fill="#B3405A" {...stroke} strokeWidth={14} /><circle cx={540} cy={VY + 60} r={136} fill={DARK} /><g clipPath="url(#vc)">{Array.from({length: 7}, (_, i) => <Cell key={i} x={540 + Math.sin(f / 17 + i * 2.1) * 76} y={VY + 60 + Math.cos(f / 19 + i * 1.7) * 76} s={0.6} a={f * 2 + i * 50} c="#B3142D" />)}</g>
        <text x={540} y={1330} textAnchor="middle" fontFamily="B8" fontSize={64} fill="#fff" stroke={INK} strokeWidth={14} paintOrder="stroke">vein</text>
        <g transform={`translate(540 400) scale(${sp(f, 4)})`}><path d="M -110 -10 Q -110 -110 0 -110 Q 110 -110 110 -10 Z" fill={YEL} {...stroke} /><rect x={-122} y={-22} width={244} height={36} rx={16} fill="#B9C2D6" {...stroke} /></g>
        {f > sk && f < rd - 6 && <path d={`M 440 430 L 300 ${SY - 10} H 780 L 640 430 Z`} fill="#fff" opacity={0.35 + 0.1 * Math.sin(f / 3)} />}
        {f >= rd - 4 && [0, 1, 2].map((i) => beam(410 + i * 90, rd - 4, VY - 70, '#FF3B4E', i === 0 && f < sw, i))}
        {f >= rd - 4 && [0, 1].map((i) => beam([150, 820][i], rd, 1010, '#FF3B4E', true, i + 1))}
        {f >= bl - 4 && [0, 1, 2, 3].map((i) => beam([200, 390, 570, 760][i], bl - 4, SY + 95, '#3F8CFF', true, i))}
      </S>
      {f < bl - 4 ? <Pill text="gulp" x={810} y={1110} at={sw} bg={BRIGHT} size={62} /> : <Pill text="never reaches the vein" x={540} y={860} at={bo} bg="#2F6BFF" size={56} />}
    </Stage>
  );
};

const Brain: React.FC = () => {
  const f = useCurrentFrame(); const ls = cue('brain', 'less'), cp = cue('brain', 'compares'), cb = cue('brain', 'blue'); const drop = lerp(f, ls - 4, ls + 10, 0, 1); const B = 1230; const H = 430;
  const bars = (x: number, r: number, name: string, bg: string) => <g><rect x={x - 210} y={690} width={420} height={H + 130} rx={36} fill={bg} {...stroke} strokeWidth={12} /><rect x={x - 150} y={B - 60 - H * 0.88 * r} width={120} height={H * 0.88 * r} rx={16} fill="#FF3B4E" {...stroke} /><rect x={x + 30} y={B - 60 - H * 0.36} width={120} height={H * 0.36} rx={16} fill="#3F8CFF" {...stroke} /><text x={x} y={B + 4} textAnchor="middle" fontFamily="B8" fontSize={54} fill={INK}>{name}</text></g>;
  return (
    <Stage top="#F08A3C" bottom="#7A2A12" light="#FFF0C2" rays>
      <Head y={140} size={84} at={f < cp - 4 ? 0 : cp - 4}>{f < cp - 4 ? <>less <span style={{color: '#FF5468'}}>red</span> comes back</> : 'brain compares'}</Head>
      <S>
        {bars(285, 1, 'skin', '#FBD6BE')}{bars(795, 1 - 0.34 * drop, 'vein', '#E2C9C0')}
        {drop > 0.1 && <g><path d={`M 660 ${B - 60 - H * 0.88} H 760`} stroke={INK} strokeWidth={8} strokeDasharray="16 12" /><path d={`M 705 ${B - 60 - H * 0.88 + 12} V ${B - 60 - H * 0.88 * (1 - 0.34 * drop) - 34}`} stroke={INK} strokeWidth={14} /><path d={`M 681 ${B - 60 - H * 0.88 * (1 - 0.34 * drop) - 44} H 729 L 705 ${B - 60 - H * 0.88 * (1 - 0.34 * drop) - 14} Z`} fill={INK} /></g>}
        <g transform={`translate(540 480) scale(${0.62 * sp(f, 4)}) rotate(${f > cp ? Math.sin(f / 3) * 5 : 0})`}><path d="M -20 180 Q -210 200 -230 60 Q -290 -30 -210 -110 Q -180 -220 -60 -200 Q 20 -260 110 -200 Q 230 -190 230 -80 Q 290 10 220 90 Q 190 190 70 170 Q 40 230 -20 180 Z" fill="#FF9DB8" {...stroke} strokeWidth={14} />{['M -150 -60 Q -90 -110 -50 -50', 'M 10 -160 Q 60 -110 20 -60', 'M 130 -100 Q 190 -50 140 0', 'M -130 90 Q -60 60 -20 110', 'M 80 90 Q 130 50 170 80'].map((q) => <path key={q} d={q} fill="none" stroke="#D2557C" strokeWidth={16} strokeLinecap="round" />)}{[-60, 60].map((x) => { const lx = f > cp ? (Math.floor((f - cp) / 9) % 2 ? 14 : -14) : 0; return <g key={x}><circle cx={x} cy={10} r={38} fill="#fff" stroke={INK} strokeWidth={9} /><circle cx={x + lx} cy={22} r={17} fill={INK} /></g>; })}</g>
      </S>
      <Stamp text="“BLUE!”" x={770} y={600} at={cb - 8} size={90} color="#2F6BFF" rot={6} />
      <Tag x={540} y={1370} at={4} size={44} color="#ffffffcc">light coming back (sketch)</Tag>
    </Stage>
  );
};

/** The vein colour here is a true dull, grayish orange (low saturation, hue about 25 degrees). On warm skin it reads as bluish; the swatch shows the same hex on white. */
const VC = '#B79F92', SKIN2 = '#F59C72';
const Pixels: React.FC = () => {
  const f = useCurrentFrame(); const ch = cue('pixels', 'checked'), pi = cue('pixels', 'pixels'), nb = cue('pixels', 'blue'), or = cue('pixels', 'orange'), mo = cue('pixels', 'more'); const V = ['M 420 300 C 380 560 520 640 470 860 C 440 1000 500 1130 480 1330', 'M 485 760 C 600 700 640 590 620 300', 'M 468 980 C 600 1010 690 1130 690 1330'];
  const lx = lerp(f, ch - 6, pi, 900, 470), ly = lerp(f, ch - 6, pi, 500, 860); const k = sp(f, nb - 6, 13);
  return (
    <Stage top="#12665F" bottom="#062B2E" light="#B8FFF3">
      <Head y={130} size={118} at={f < mo - 4 ? 0 : mo - 4}>{f < nb - 4 ? <>check the <span style={{color: YEL}}>pixels</span></> : f < mo - 4 ? <>not <span style={{color: '#7FB2FF'}}>blue</span></> : <span style={{color: '#FFC09A'}}>grayish orange</span>}</Head>
      <S><clipPath id="ph"><rect x={130} y={300} width={820} height={1030} rx={36} /></clipPath><g clipPath="url(#ph)"><rect x={130} y={300} width={820} height={1030} fill={SKIN2} />{V.map((d) => <path key={d} d={d} fill="none" stroke={VC} strokeWidth={78} strokeLinecap="round" />)}</g><rect x={130} y={300} width={820} height={1030} rx={36} fill="none" stroke="#fff" strokeWidth={18} />
        {f > ch - 8 && k < 0.5 && <g transform={`translate(${lx} ${ly})`}><path d="M 118 118 L 230 230" stroke={INK} strokeWidth={52} strokeLinecap="round" /><path d="M 118 118 L 230 230" stroke={PINK} strokeWidth={32} strokeLinecap="round" /><clipPath id="ln"><circle r={158} /></clipPath><g clipPath="url(#ln)"><rect x={-160} y={-160} width={320} height={320} fill={SKIN2} />{Array.from({length: 64}, (_, i) => { const c = i % 8, r = Math.floor(i / 8); const inV = f > pi - 5 && c > 0 && c < 7; return <rect key={i} x={-160 + c * 40} y={-160 + r * 40} width={38} height={38} fill={inV ? VC : SKIN2} />; })}</g><circle r={158} fill="none" stroke={INK} strokeWidth={26} /><circle r={158} fill="none" stroke="#fff" strokeWidth={12} /></g>}
        {k > 0.02 && <g transform={`translate(${470 + 70 * k} ${860 - 60 * k}) scale(${k})`}><rect x={-300} y={-260} width={600} height={520} rx={40} fill="#fff" {...stroke} strokeWidth={14} /><rect x={-230} y={-200} width={460} height={270} rx={24} fill={VC} /><text y={150} textAnchor="middle" fontFamily="B8" fontSize={60} fill={INK}>same color,</text><text y={216} textAnchor="middle" fontFamily="B8" fontSize={60} fill={INK}>cut out</text></g>}</S>
      <Huh mood="shocked" x={880} y={1110} h={290} at={or - 4} />
    </Stage>
  );
};

const Octopus: React.FC = () => {
  const f = useCurrentFrame(); const oc = cue('octopus', 'octopus'), cu = cue('octopus', 'copper'), ir = cue('octopus', 'iron'), bl = cue('octopus', 'blue', 1); const k = lerp(f, cu - 4, bl + 4, 0, 1); const beat = 1 + 0.12 * Math.max(0, Math.sin(f / 4));
  const legs = Array.from({length: 8}, (_, i) => { const s = (i - 3.5) / 3.5; const w = (q: number) => Math.sin(f / 9 + i * 0.9 + q) * 34; return `M ${540 + s * 130} 880 C ${540 + s * 260 + w(0)} 980 ${540 + s * 230 + w(1)} 1090 ${540 + s * 390 + w(2)} ${1160 + Math.abs(s) * -60} q ${s > 0 ? 50 : -50} ${20 + w(3) * 0.4} ${s > 0 ? 40 : -40} -50`; });
  return (
    <Stage top="#0F6FB8" bottom="#04233F" light="#9BE8FF">
      <S>{Array.from({length: 22}, (_, i) => { const y = ((random('by' + i) * 1700 - f * (3 + random('bs' + i) * 4)) % 1700 + 1700) % 1700; return <circle key={i} cx={random('bx' + i) * 1080} cy={y} r={8 + random('br' + i) * 20} fill="#ffffff22" stroke="#ffffff66" strokeWidth={4} />; })}</S>
      <Head y={140} size={f < bl - 4 ? 128 : 158} at={f < bl - 4 ? 0 : bl - 4} color={f < bl - 4 ? '#fff' : '#7FD0FF'}>{f < bl - 4 ? <>real <span style={{color: '#7FD0FF'}}>blue blood</span></> : 'BLUE BLOOD'}</Head>
      <S><g transform={`translate(0 ${(1 - sp(f, Math.min(6, oc - 20), 12)) * 900 + Math.sin(f / 12) * 14})`}>
        {legs.map((d, i) => <g key={i} fill="none" strokeLinecap="round"><path d={d} stroke={INK} strokeWidth={78} /><path d={d} stroke={i % 2 ? '#FF8A5C' : '#F2703F'} strokeWidth={60} />{k > 0 && <path d={d} stroke="#2F8BFF" strokeWidth={16} pathLength={1} strokeDasharray={1} strokeDashoffset={1 - k} />}</g>)}
        <path d="M 340 860 C 250 560 340 360 540 360 C 740 360 830 560 740 860 Q 540 980 340 860 Z" fill="#FF8A5C" {...stroke} strokeWidth={12} /><path d="M 400 520 Q 430 430 520 415" fill="none" stroke="#ffffff88" strokeWidth={20} strokeLinecap="round" />
        {[440, 640].map((x) => <g key={x}><circle cx={x} cy={800} r={62} fill="#fff" {...stroke} /><rect x={x - 36} y={790 + Math.sin(f / 15) * 6} width={72} height={26} rx={13} fill={INK} /></g>)}<path d="M 500 890 Q 540 920 580 890" fill="none" {...stroke} />
        {k > 0 && <g transform={`translate(540 590) scale(${beat * Math.min(1, k * 2)})`}><path d="M 0 84 C -40 40 -96 10 -90 -36 C -84 -90 -20 -90 0 -36 C 20 -90 84 -90 90 -36 C 96 10 40 40 0 84 Z" fill="#2F8BFF" {...stroke} /></g>}
      </g>
        {[[285, cu, 'Cu', 'copper', '#E08A4A'], [795, ir, 'Fe', 'iron', '#B9C2D6']].map(([x, at, a, b, c]) => <g key={a as string} transform={`translate(${x} 1310) scale(${sp(f, (at as number) - 3, 10)})`}><rect x={-170} y={-84} width={340} height={168} rx={30} fill={c as string} {...stroke} strokeWidth={11} /><text x={-90} y={30} textAnchor="middle" fontFamily="B8" fontSize={94} fill={INK}>{a}</text><text x={62} y={20} textAnchor="middle" fontFamily="B8" fontSize={52} fill={INK}>{b}</text>{a === 'Fe' && f > ir + 6 && <path d="M -190 90 L 190 -90" stroke={RED} strokeWidth={26} strokeLinecap="round" />}</g>)}</S>
    </Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const r = cue('end', 'red'), go = cue('end', 'go'), lk = cue('end', 'look'); const rev = f < go - 2 ? lerp(f, r - 8, r + 22, 0, 1) : lerp(f, go - 2, go + 14, 1, 0);
  return (
    <Stage top="#2FA8D8" bottom="#0B3566" light="#E3F8FF" rays>
      <S><g transform="translate(0 170)"><Arm f={f} reveal={rev} /></g></S>
      <Head y={125} size={150} color={f < go ? '#FF5468' : '#7FD0FF'} at={f < go ? r - 6 : lk - 4}>{f < go ? 'ALL RED' : 'STILL BLUE?'}</Head>
      <Huh mood={f < go ? 'explaining' : 'laughing'} x={930} y={1130} h={270} at={4} />
    </Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: SKY, C: Hook}, myth: {hue: PINK, C: Myth}, tube: {hue: TEAL, C: Tube}, iron: {hue: RED, C: Iron}, light: {hue: SKY, C: Light},
  brain: {hue: ORG, C: Brain}, pixels: {hue: TEAL, C: Pixels}, octopus: {hue: SKY, C: Octopus}, end: {hue: SKY, C: End},
};
