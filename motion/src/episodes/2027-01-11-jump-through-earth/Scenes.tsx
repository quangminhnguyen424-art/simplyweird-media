import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, SKY, RED, Pill, Huh, SceneMap} from '../../kit';
import {Stage, Stars, Head, Stamp, sp, lerp, lin} from '../../stage';
import {Sun, Earth} from '../../money';
import {USMap, usXY} from '../../space';
import {HuhFace} from '../../roadtrip';
import {wavePath} from '../../water';
import {EarthCut, Diver, Tunnel, HoleMouth, HoleLip, Rig, Bullet} from '../../hole';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Falling through the whole Earth (real density profile, no air, no spin). Maths and sources: research.md.
export const title = 'a hole through the Earth';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const st = {stroke: INK, strokeWidth: 10, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const};
const num = (n: number) => Math.round(n).toLocaleString('en-US');
const Clock: React.FC<{x: number; y: number; r: number; m: number}> = ({x, y, r, m}) => <g transform={`translate(${x} ${y}) scale(${r / 100})`}><circle r={100} fill="#fff" {...st} strokeWidth={14} /><path d={`M 0 0 V -78 A 78 78 0 ${m > 30 ? 1 : 0} 1 ${78 * Math.sin((m * Math.PI) / 30)} ${-78 * Math.cos((m * Math.PI) / 30)} Z`} fill={PINK} />{Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -84 V -72" transform={`rotate(${i * 30})`} {...st} strokeWidth={7} />)}<path d="M 0 0 V -70" transform={`rotate(${m * 6})`} {...st} strokeWidth={11} /><circle r={10} fill={INK} /></g>;
const Speed: React.FC<{v: number; y?: number}> = ({v, y = 1330}) => <g transform={`translate(540 ${y})`}><rect x={-270} y={-62} width={540} height={124} rx={34} fill="#14142B" stroke="#fff" strokeWidth={8} /><text y={27} textAnchor="middle" fontFamily="B8" fontSize={80} fill={YEL}>{num(v)} mph</text></g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const st0 = cue('hook', 'straight'), ho = cue('hook', 'How'), ot = cue('hook', 'other');
  if (f < st0 - 5) { const t = lin(f, 0, st0 - 6, 0, 1); return (
    <Stage top="#7FD0FF" bottom="#3E8FD8" light="#FFFFFF" rays><S><path d="M -20 1080 H 1100 V 1960 H -20 Z" fill="#5BC16A" {...st} /><HoleMouth x={540} y={1130} w={300} /><Diver x={540 + (1 - t) * 120} y={860 - Math.sin(Math.min(1, t * 1.25) * 3.14) * 90 + t * t * 460} r={150} rot={-20 + t * 40} mood="shocked" /><HoleLip x={540} y={1130} w={300} /></S>
      <Head y={140} size={150} at={-30}>you jump into</Head><Head y={300} size={170} color={YEL} at={-30}>THIS HOLE</Head></Stage>); }
  const p = lin(f, st0, 135, -1, 0.94);
  return (
    <Stage top="#241A78" bottom="#080525" light="#C38BFF"><Stars n={100} /><Head y={140} size={f < ho - 4 ? 128 : 170} at={f < ho - 4 ? st0 - 5 : ho - 4} color={f < ho - 4 ? '#fff' : YEL}>{f < ho - 4 ? 'through EARTH' : 'HOW LONG?'}</Head>
      <S><EarthCut x={540} y={900} r={440 * sp(f, st0 - 6, 14)} f={f} tun={92} id="h"><Diver x={0} y={p * 420} r={48} rot={f * 3} /></EarthCut>{f > ot - 6 && <g transform={`translate(790 ${1300 + Math.sin(f / 3) * 12})`}><path d="M 60 0 H -110 M -60 -50 L -115 0 L -60 50" fill="none" stroke={INK} strokeWidth={48} strokeLinecap="round" strokeLinejoin="round" /><path d="M 60 0 H -110 M -60 -50 L -115 0 L -60 50" fill="none" stroke={YEL} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /></g>}</S></Stage>
  );
};

const Dig: React.FC = () => {
  const f = useCurrentFrame(); const de = cue('dig', 'deepest'), tw = cue('dig', 'twenty'), it = cue('dig', "It's"), pl = cue('dig', 'plate'), se = cue('dig', 'seven', 0), on = cue('dig', 'Only');
  if (f < it - 5) return (
    <Stage top="#BFE0F5" bottom="#5F86A8" light="#FFFFFF" floor={1180}><Head y={140} size={f < de - 4 ? 170 : 124} at={f < de - 4 ? 0 : de - 4}>{f < de - 4 ? 'the hole' : 'deepest ever'}</Head>{f > tw - 5 && <Head y={275} size={170} color={YEL} at={tw - 5}>20 YEARS</Head>}
      <S><Rig x={540} y={1230} s={1.45 * sp(f, 0, 13)} f={f} />{Array.from({length: 26}, (_, i) => { const y = ((random('sn' + i) * 1900 + f * (4 + i % 3)) % 1900); return <circle key={i} cx={random('sx' + i) * 1080 + Math.sin(f / 9 + i) * 20} cy={y} r={8} fill="#fff" />; })}</S><Huh mood="curious" x={890} y={960} h={330} at={de - 4} /></Stage>);
  if (f < se - 5) return (
    <Stage top="#E8604A" bottom="#5A1020" light="#FFE0D0" rays><Head y={140} size={140} at={it - 5}>only this wide</Head><Head y={285} size={180} color={YEL} at={pl - 6}>9 INCHES</Head>
      <S><g transform={`translate(540 860) scale(${sp(f, it - 4, 11)})`}><circle r={330} fill="#fff" {...st} strokeWidth={15} /><circle r={225} fill="#EEF2FB" stroke="#B8C4E0" strokeWidth={10} />{f > pl - 6 ? <HuhFace x={0} y={30} r={130} mood="laughing" /> : <circle r={200} fill="#120A26" />}</g><path d="M 110 640 V 880 M 110 880 V 1100 M 70 640 V 760 Q 70 790 110 790 Q 150 790 150 760 V 640" fill="none" stroke={INK} strokeWidth={34} strokeLinecap="round" /><path d="M 110 640 V 880 M 110 880 V 1100 M 70 640 V 760 Q 70 790 110 790 Q 150 790 150 760 V 640" fill="none" stroke="#D5DBE8" strokeWidth={17} strokeLinecap="round" /><path d="M 970 1100 V 640 Q 1020 700 1010 860 H 970" fill="none" stroke={INK} strokeWidth={36} strokeLinecap="round" strokeLinejoin="round" /><path d="M 970 1100 V 640 Q 1020 700 1010 860 H 970" fill="#D5DBE8" stroke="#D5DBE8" strokeWidth={17} strokeLinecap="round" strokeLinejoin="round" /></S></Stage>);
  const g = f > on - 5;
  return (
    <Stage top="#241A78" bottom="#080525" light="#C38BFF"><Stars n={100} /><Head y={140} size={g ? 176 : 170} color={g ? '#fff' : YEL} at={g ? on - 5 : se - 5}>{g ? '7,900' : '7½ MILES'}</Head><Head y={315} size={110} color={g ? YEL : '#fff'} at={g ? on : se}>{g ? 'miles to go' : 'deep'}</Head>
      <S><EarthCut x={540} y={930} r={410} f={f} tun={g ? 60 : 0} dig={g ? lin(f, on, on + 40, 0.01, 0.999) : 0} id="d">{!g && <g><path d="M 0 -418 V -402" stroke={RED} strokeWidth={16} strokeLinecap="round" /><circle cy={-410} r={52 + Math.sin(f / 3) * 5} fill="none" stroke={RED} strokeWidth={13} /></g>}</EarthCut></S>{!g && <Pill text="here. that's it." x={760} y={500} at={se + 12} bg={PINK} size={50} />}</Stage>
  );
};

const Cheat: React.FC = () => {
  const f = useCurrentFrame(); const ma = cue('cheat', 'Magic'), c = [cue('cheat', 'air'), cue('cheat', 'heat'), cue('cheat', 'spinning')];
  if (f < c[0] - 12) return (
    <Stage top="#7A3BE0" bottom="#22104F" light="#FFD1F5" rays><Head y={150} size={f < ma - 4 ? 160 : 150} color={f < ma - 4 ? '#fff' : YEL} at={f < ma - 4 ? 0 : ma - 4}>{f < ma - 4 ? "let's cheat" : 'MAGIC HOLE'}</Head>
      <S>{f > ma - 5 && <g transform={`translate(540 950) scale(${sp(f, ma - 5, 9)})`}><ellipse rx={360} ry={130} fill="#FF9CF0" {...st} strokeWidth={14} /><ellipse rx={280} ry={92} fill="#120A26" {...st} />{Array.from({length: 14}, (_, i) => { const a = i * 0.449 + f / 20, q = 1 + 0.12 * Math.sin(f / 4 + i); return <path key={i} d="M 0 -34 L 9 -9 L 34 0 L 9 9 L 0 34 L -9 9 L -34 0 L -9 -9 Z" transform={`translate(${Math.cos(a) * 420 * q} ${Math.sin(a) * 210 * q}) scale(${1.1 + (i % 3) * 0.3})`} fill={[YEL, '#fff', TEAL][i % 3]} {...st} strokeWidth={6} />; })}</g>}</S>{f < ma - 4 && <Huh mood="explaining" x={540} y={620} h={620} at={0} />}</Stage>);
  const n = f < c[1] - 5 ? 0 : f < c[2] - 5 ? 1 : 2;
  return (
    <Stage top="#0FA3A3" bottom="#063447" light="#D9FFF6" rays><Head y={150} size={200} color={YEL} at={c[n] - 6}>{['NO AIR', 'NO HEAT', 'NO SPIN'][n]}</Head>
      <S><g transform={`translate(540 880) scale(${sp(f, c[n] - 6, 10)})`}>{n === 0 && [-120, 0, 120].map((q) => <path key={q} d={`M -260 ${q} H ${120 + q} Q ${240 + q / 2} ${q} ${230 + q / 2} ${q - 60} Q ${190 + q / 2} ${q - 110} ${150 + q / 2} ${q - 60}`} fill="none" stroke={INK} strokeWidth={50} strokeLinecap="round" />)}{n === 0 && [-120, 0, 120].map((q) => <path key={q} d={`M -260 ${q} H ${120 + q} Q ${240 + q / 2} ${q} ${230 + q / 2} ${q - 60} Q ${190 + q / 2} ${q - 110} ${150 + q / 2} ${q - 60}`} fill="none" stroke="#CFF1FF" strokeWidth={26} strokeLinecap="round" />)}
        {n === 1 && <g><path d="M 0 -280 Q 210 -80 200 90 Q 180 250 0 256 Q -180 250 -200 90 Q -196 -30 -110 -110 Q -90 -30 -50 -20 Q -80 -160 0 -280 Z" fill={ORG} {...st} strokeWidth={15} /><path d="M 10 -60 Q 110 60 100 140 Q 84 226 0 226 Q -90 222 -96 130 Q -88 70 -40 40 Q -20 70 0 70 Q -14 0 10 -60 Z" fill={YEL} /></g>}{n === 2 && <Earth x={0} y={0} r={230} turn={0} id="ns" />}{n === 2 && <g><path d="M -330 60 Q 0 220 320 70" fill="none" stroke={INK} strokeWidth={46} strokeLinecap="round" /><path d="M -330 60 Q 0 220 320 70 M 250 30 L 326 66 L 290 146" fill="none" stroke={YEL} strokeWidth={24} strokeLinecap="round" strokeLinejoin="round" /></g>}</g>
        {f > c[n] + 2 && <g transform={`translate(540 880) scale(${sp(f, c[n] + 2, 12)})`}><circle r={350} fill="none" stroke={INK} strokeWidth={66} /><path d="M -247 -247 L 247 247" stroke={INK} strokeWidth={66} /><circle r={350} fill="none" stroke={RED} strokeWidth={40} /><path d="M -247 -247 L 247 247" stroke={RED} strokeWidth={40} /></g>}</S></Stage>
  );
};

const Step: React.FC = () => {
  const f = useCurrentFrame(); const of = cue('step', 'off'), tw = cue('step', 'Two'), al = cue('step', 'already'), ri = cue('step', 'rifle');
  if (f < of + 4) { const t = lin(f, of - 8, of + 6, 0, 1); return (
    <Stage top="#7FD0FF" bottom="#3E8FD8" light="#FFFFFF" rays><Head y={150} size={170}>you step off</Head><S><path d="M -20 1080 H 1100 V 1960 H -20 Z" fill="#5BC16A" {...st} /><HoleMouth x={640} y={1130} w={290} /><Diver x={210 + lin(f, 0, of - 6, 0, 150) + t * 280} y={900 + t * t * 520} r={150} rot={t * 50} mood={t > 0 ? 'shocked' : 'curious'} /><HoleLip x={640} y={1130} w={290} /></S></Stage>); }
  const v = lin(f, of + 4, al + 14, 60, 2600), off = 1.1 * (f - of) ** 2;
  return (
    <Stage top="#2E1C4E" bottom="#2E1C4E"><S><Tunnel off={off} blur={lin(f, of + 4, al, 0.1, 1)} />{f > al - 12 && <Bullet x={760} y={lerp(f, al - 12, ri, 1500, 900) - lerp(f, ri, ri + 22, 0, 330)} s={1.5} mad={f > ri} />}<Diver x={400 + Math.sin(f / 5) * 14} y={930 + Math.sin(f / 3) * 14} r={150} rot={-12 + Math.sin(f / 4) * 8} mood="shocked" /><Speed v={v} /></S>
      <Head y={140} size={f < al - 5 ? 150 : 130} at={f < al - 5 ? tw - 4 : al - 5}>{f < al - 5 ? '2 minutes in' : 'faster than a'}</Head>{f > ri - 5 && <Head y={280} size={190} color={YEL} at={ri - 5}>BULLET</Head>}</Stage>
  );
};

const Float: React.FC = () => {
  const f = useCurrentFrame(); const sp0 = cue('float', 'speeding'), we = cue('float', 'weightless'), ju = cue('float', 'Just');
  const w = f > we - 6; const k = lerp(f, we - 10, we + 12, 0, 1);
  return (
    <Stage top="#2E1C4E" bottom="#2E1C4E"><S><Tunnel off={900 + f * 95} blur={1} hot={0.25} />
      {[[270, 640, '#FF5C8A'], [800, 760, '#FFD23F'], [290, 1180, '#2EC4B6'], [810, 1150, '#fff']].map(([x, y, c], i) => <g key={i} transform={`translate(${+x + (1 - k) * (i % 2 ? 40 : -40)} ${+y + Math.sin(f / 9 + i * 2) * 26}) rotate(${f * (i % 2 ? 1.6 : -1.3)}) scale(${sp(f, we - 10 + i * 3, 11) * 1.25})`}>
        {i === 0 && <g><path d="M -40 -46 H 40 V 40 Q 40 54 26 54 H -26 Q -40 54 -40 40 Z" fill={c as string} {...st} /><path d="M 40 -20 q 40 0 36 30 q -4 26 -36 24" fill="none" {...st} /></g>}{i === 1 && <path d="M -60 0 Q 0 -70 60 0 Q 66 14 50 18 Q 0 -30 -50 18 Q -66 14 -60 0 Z" fill={c as string} {...st} />}{i === 2 && <path d="M -20 -60 H 24 V 10 L 66 34 Q 70 60 40 60 L -16 40 Q -24 34 -20 20 Z" fill={c as string} {...st} />}{i === 3 && <g><rect x={-34} y={-60} width={68} height={120} rx={14} fill="#2B2B45" {...st} /><rect x={-22} y={-44} width={44} height={82} rx={4} fill={SKY} /></g>}</g>)}
      <Diver x={540} y={900 + Math.sin(f / 10) * 30} r={190} rot={w ? (f - we) * 1.6 : Math.sin(f / 3) * 7} mood={w ? 'laughing' : 'shocked'} /><Speed v={lin(f, 0, 170, 4200, 14000)} /></S>
      <Head y={140} size={f < sp0 - 4 ? 140 : w ? 130 : 150} at={f < sp0 - 4 ? 0 : w ? we - 6 : sp0 - 4}>{f < sp0 - 4 ? 'the weird part' : w ? 'but you feel' : 'speeding up'}</Head>{w && <Head y={278} size={150} color={YEL} at={we - 5}>WEIGHTLESS</Head>}{f > ju && <Pill text="same as astronauts" x={540} y={490} at={ju} bg={PINK} size={54} />}</Stage>
  );
};

const Core: React.FC = () => {
  const f = useCurrentFrame(); const bl = cue('core', 'blast'), ce = cue('core', 'center'), tw = cue('core', 'twenty'), ou = cue('core', 'Outside'), su = cue('core', 'surface');
  if (f < tw - 5) { const p = lin(f, 0, ce + 4, -0.5, 0); const z = lerp(f, bl - 6, ce + 8, 0.94, 1.08); return (
    <Stage top="#8A1F0A" bottom="#330A05" light="#FFD98A" rays><S><g transform={`translate(540 950) scale(${z})`}><EarthCut x={0} y={0} r={430} f={f} tun={96} id="c"><Diver x={0} y={p * 860 * 0.5 + (f > ce + 4 ? (f - ce - 4) * 3 : 0)} r={46} rot={f * 5} /></EarthCut></g><g transform={`translate(${880} ${1290})`}><Clock x={0} y={0} r={110} m={19} /></g></S><Head y={130} size={150} at={0}>19 minutes</Head>{f > ce - 5 && <Head y={285} size={180} color={YEL} at={ce - 5}>THE CENTER</Head>}</Stage>); }
  if (f < ou - 5) return (
    <Stage top="#8A1F0A" bottom="#330A05"><S><Tunnel off={3000 + f * 163} blur={1} hot={1} /><Diver x={540 + Math.sin(f * 1.7) * 9} y={880 + Math.cos(f * 1.3) * 9} r={200} rot={Math.sin(f / 2) * 8} mood="shocked" /><Speed v={lin(f, tw - 5, tw + 24, 17000, 22000)} /></S><Head y={150} size={170} color={YEL} at={tw - 5}>TOP SPEED</Head></Stage>);
  return (
    <Stage top="#FF9A2E" bottom="#8A1F0A" light="#FFF3B0" rays><Head y={140} size={140} at={ou - 5}>as hot as the</Head>{f > su - 5 && <Head y={285} size={180} color={YEL} at={cue('core', 'sun') - 5}>SUN</Head>}
      <S><g transform={`translate(270 900)`}><circle r={215} fill="#FFC23F" {...st} strokeWidth={14} /><circle r={135} fill="#FFF3B0" {...st} /><text y={30} textAnchor="middle" fontFamily="B8" fontSize={84} fill={INK}>core</text></g><Sun x={785} y={900} r={160 * sp(f, su - 5, 11)} f={f} face /></S>{f > su && <Pill text="roughly 10,000°F" x={540} y={1300} at={su} bg={PINK} size={66} />}</Stage>
  );
};

const Brake: React.FC = () => {
  const f = useCurrentFrame(); const gr = cue('brake', 'gravity'), ba = cue('brake', 'backwards'), sl = cue('brake', 'slowing'); const p = lin(f, 0, sl + 26, 0.1, 0.8); const arrow = (k: number, col: string) => <path d={`M 0 0 V ${-190 * k} M -58 ${-190 * k + 62} L 0 ${-190 * k} L 58 ${-190 * k + 62}`} fill="none" stroke={col} strokeLinecap="round" strokeLinejoin="round" />;
  const k = sp(f, gr - 4, 11);
  return (
    <Stage top="#3B62D9" bottom="#101F57" light="#DDE6FF" rays><Head y={140} size={f < sl - 5 ? 140 : 150} at={f < sl - 5 ? gr - 5 : sl - 5}>{f < sl - 5 ? 'gravity pulls' : 'same planet'}</Head><Head y={285} size={f < sl - 5 ? 170 : 180} color={YEL} at={f < sl - 5 ? ba - 5 : sl - 5}>{f < sl - 5 ? 'BACKWARDS' : 'BRAKES!'}</Head>
      <S><EarthCut x={540} y={900} r={390} f={f} tun={104} id="b"><Diver x={0} y={p * 390} r={50} rot={Math.sin(f / 5) * 12} mood="curious" />{f > gr - 4 && [-150, 150].map((x) => <g key={x} transform={`translate(${x} ${p * 390 + 60 + Math.sin(f / 3) * 14})`}><g strokeWidth={56}>{arrow(k, INK)}</g><g strokeWidth={30}>{arrow(k, SKY)}</g></g>)}</EarthCut><Speed v={lin(f, 0, sl + 26, 21500, 11300)} y={1385} /></S></Stage>
  );
};

const Out: React.FC = () => {
  const f = useCurrentFrame(); const so = cue('out', 'stop'), pe = cue('out', 'Perfectly'), th = cue('out', 'Thirty-eight'), lu = cue('out', 'lunch'), yo = cue('out', 'You', 1);
  if (f < th - 5) { const y = lerp(f, 6, so, 1320, 850); return (
    <Stage top="#FFB36B" bottom="#E0577F" light="#FFF3C8" rays><Head y={140} size={f < so - 5 ? 150 : 230} color={f < so - 5 ? '#fff' : YEL} at={f < so - 5 ? 0 : so - 5}>{f < so - 5 ? 'other side!' : 'STOP'}</Head><S><path d="M -20 1080 H 1100 V 1960 H -20 Z" fill="#E8C46A" {...st} /><HoleMouth x={540} y={1130} w={310} /><Diver x={540} y={y} r={160} rot={lerp(f, 6, so, -30, 0)} mood={f > so ? 'laughing' : 'shocked'} /><HoleLip x={540} y={1130} w={310} grass="#E8C46A" /></S>{f > so + 3 && <Pill text="0 mph" x={850} y={760} at={so + 3} bg={TEAL} size={70} />}{f > pe && <Pill text="perfectly" x={240} y={700} at={pe} bg={PINK} size={62} />}</Stage>); }
  return (
    <Stage top="#12A36B" bottom="#06382F" light="#E2FFD9" floor={1330} rays><Head y={130} size={260} color={YEL} at={th - 5}>38</Head><Head y={385} size={130} at={th}>MINUTES</Head>
      <S>{f < yo - 4 ? <Clock x={540} y={920} r={330} m={lin(f, th - 5, th + 22, 0, 38)} /> : <g><Clock x={820} y={720} r={130} m={38} /><g transform={`translate(700 1130) scale(${sp(f, lu - 6, 10)})`}><path d="M -190 40 L 0 -170 L 190 40 Z" fill="#FFE3A8" {...st} strokeWidth={14} /><path d="M -200 44 Q -150 84 -100 48 Q -50 88 0 50 Q 50 88 100 48 Q 150 84 200 44" fill="none" stroke="#5BC16A" strokeWidth={34} strokeLinecap="round" /><path d="M -190 80 H 190 V 104 H -190 Z" fill="#FF8A8A" {...st} strokeWidth={9} /><path d="M -190 112 H 190 V 160 H -190 Z" fill="#FFE3A8" {...st} strokeWidth={14} /></g></g>}</S>{f > yo - 4 && <Huh mood="laughing" x={300} y={760} h={560} at={yo - 4} />}{f > lu - 4 && <Pill text="1 lunch break" x={540} y={1370} at={lu - 4} bg={PINK} size={64} />}</Stage>
  );
};

const Grab: React.FC = () => {
  const f = useCurrentFrame(); const be = cue('grab', 'Because'), fa = cue('grab', 'fall'), an = cue('grab', 'again'), fo = cue('grab', 'Forever');
  if (f < fa - 5) { const t = f < be + 6 ? 0 : lin(f, be + 6, fa, 0, 1); return (
    <Stage top="#FFB36B" bottom="#E0577F" light="#FFF3C8" rays><Head y={140} size={f < be - 4 ? 200 : 150} color={f < be - 4 ? YEL : '#fff'} at={f < be - 4 ? 0 : be - 4}>{f < be - 4 ? 'GRAB IT!' : 'if you miss...'}</Head><S><path d="M -20 1080 H 1100 V 1960 H -20 Z" fill="#E8C46A" {...st} /><HoleMouth x={540} y={1130} w={310} /><Diver x={540 + Math.sin(f * 0.9) * (t ? 0 : 12)} y={950 + t * t * 460} r={160} rot={Math.sin(f * 0.8) * 10} mood="shocked" /><HoleLip x={540} y={1130} w={310} grass="#E8C46A" /></S></Stage>); }
  const w = Math.cos(((f - fa + 5) / (fo - fa + 4)) * Math.PI * 2 * (f > fo ? 1.6 : 1));
  return (
    <Stage top="#241A78" bottom="#080525" light="#C38BFF"><Stars n={100} /><Head y={140} size={f < fo - 5 ? 112 : 200} color={f < fo - 5 ? '#fff' : YEL} at={f < an - 5 ? fa - 5 : f < fo - 5 ? an - 5 : fo - 5}>{f < an - 5 ? 'all the way back' : f < fo - 5 ? 'and back again' : 'FOREVER'}</Head>
      <S><EarthCut x={540} y={900} r={430} f={f} tun={96} id="g"><Diver x={0} y={w * 415} r={48} rot={f * 4} /></EarthCut></S>{f > fo - 4 && <Pill text="one round trip: 76 minutes" x={540} y={1400} at={fo - 4} bg={PINK} size={50} />}</Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const iff = cue('end', 'If'), lo = cue('end', 'lower'), ju = cue('end', 'just'), ind = cue('end', 'Indian'), ho = cue('end', 'Hope');
  if (f < iff - 4) return <Stage top="#C2274B" bottom="#4A0B22" light="#FFD0D8" rays><Stamp text="TINY PROBLEM" x={540} y={330} at={cue('end', 'tiny') - 2} size={118} /><Huh mood="explaining" x={540} y={560} h={700} at={0} /></Stage>;
  if (f < ju - 8) return (
    <Stage top="#0E6FA8" bottom="#04213F" light="#CFF4FF" rays><Head y={140} size={140} at={iff - 4}>jump in here</Head>{f > lo - 5 && <Head y={285} size={130} color={YEL} at={lo - 5}>(lower 48)</Head>}<S><USMap cx={540} cy={900} k={20} />{[[-100, 40], [-84, 33], [-119, 36], [-75, 41], [-96, 31], [-111, 45], [-88, 42]].map(([a, b], i) => { const [x, y] = usXY(a, b, 540, 900, 20); return <g key={i} transform={`translate(${x} ${y}) scale(${sp(f, iff + 6 + i * 5, 10)})`}><ellipse rx={48} ry={20} fill="#8A5F38" {...st} strokeWidth={7} /><ellipse rx={33} ry={12} fill="#120A26" /></g>; })}</S></Stage>);
  const y = 1010 + Math.sin(f / 6) * 22, j = lerp(f, ju - 8, ind, 500, 0);
  return (
    <Stage top="#7FD0FF" bottom="#1F7FD0" light="#FFFFFF" rays><Head y={140} size={f < ho - 4 ? 170 : 124} color={f < ho - 4 ? YEL : '#fff'} at={f < ho - 4 ? ind - 6 : ho - 4}>{f < ho - 4 ? 'INDIAN' : 'hope you can'}</Head><Head y={f < ho - 4 ? 310 : 270} size={f < ho - 4 ? 170 : 220} color={YEL} at={f < ho - 4 ? ind : cue('end', 'swim') - 5}>{f < ho - 4 ? 'OCEAN' : 'SWIM'}</Head>
      <S><path d={wavePath(1000, 18, 0.45, -f / 9)} fill="#6CC8F5" {...st} /><g transform={`translate(540 ${y + j}) rotate(${Math.sin(f / 7) * 8})`}><HuhFace x={0} y={-60} r={190} mood={f > ho ? 'laughing' : 'shocked'} />{f > ho - 4 && <g transform={`scale(${sp(f, ho - 4, 10)})`}><ellipse cy={70} rx={270} ry={84} fill="#fff" {...st} strokeWidth={14} />{[-190, -70, 70, 190].map((q) => <path key={q} d={`M ${q - 26} ${70 + 62 * Math.sqrt(1 - (q / 280) ** 2)} q 26 14 52 0 l -8 -58 q -20 8 -38 0 Z`} fill={RED} {...st} strokeWidth={7} />)}</g>}</g>
        <path d={wavePath(1130, 22, 0.5, f / 7)} fill="#3FA9E8" {...st} /><path d={wavePath(1290, 18, 0.4, -f / 8)} fill="#1F7FD0" {...st} />{f > ju - 4 && f < ind + 24 && Array.from({length: 12}, (_, i) => { const t = (f - ju + 4) / 26, a = -2.7 + i * 0.21; return <circle key={i} cx={540 + Math.cos(a) * 520 * t} cy={1000 + Math.sin(a) * 620 * t + 560 * t * t} r={22 - t * 9 > 0 ? 22 - t * 9 : 0} fill="#CFF1FF" {...st} strokeWidth={6} />; })}</S></Stage>
  );
};

export const scenes: SceneMap = {
  hook: {hue: SKY, C: Hook}, dig: {hue: ORG, C: Dig}, cheat: {hue: PINK, C: Cheat}, step: {hue: SKY, C: Step}, float: {hue: PINK, C: Float}, core: {hue: ORG, C: Core},
  brake: {hue: SKY, C: Brake}, out: {hue: TEAL, C: Out}, grab: {hue: PINK, C: Grab}, end: {hue: SKY, C: End},
};
