import React from 'react';
import {useCurrentFrame, random} from 'remotion';
import {INK, PINK, YEL, TEAL, ORG, CREAM, RED, Pill, Huh, Count} from '../../kit';
import {Stage, Head, Stamp, Tag, Stars, sp, lerp, lin} from '../../stage';
import {Person, PhoneBody, stroke} from '../../people';
import {makeCue} from '../../sync';
import timing from './timing.json';

// Is your phone listening to you? Sources: research.md. Drawings are sketches; no real app or company is shown.
export const title = 'is your phone listening to you?';
export const segs = timing;
const cue = makeCue(timing);
const S: React.FC<{children: React.ReactNode}> = ({children}) => <svg width={1080} height={1920} style={{position: 'absolute'}}>{children}</svg>;
const Yel: React.FC<{children: React.ReactNode}> = ({children}) => <span style={{color: YEL}}>{children}</span>;
const T: React.FC<{x: number; y: number; s: number; c?: string; a?: 'middle' | 'start' | 'end'; children: React.ReactNode}> = ({x, y, s, c = INK, a = 'middle', children}) => <text x={x} y={y} textAnchor={a} fontFamily="B8" fontSize={s} fill={c}>{children}</text>;

/** Tent, about 300 wide, floor on y = 0. */
const Tent: React.FC<{s?: number; c?: string}> = ({s = 1, c = ORG}) => <g transform={`scale(${s})`}><path d="M -10 -200 L -170 0 H 150 Z" fill={c} {...stroke} /><path d="M -10 -200 L 90 -170 L 190 -14 L 150 0 Z" fill="#D9601E" {...stroke} /><path d="M -10 -160 L -64 0 H 44 Z" fill="#4A2413" {...stroke} /><path d="M -10 -160 L -64 0 H -20 Z" fill="#FFC48A" {...stroke} strokeWidth={6} /><path d="M -10 -200 V -236" {...stroke} /><path d="M -10 -236 L 34 -222 L -10 -208 Z" fill={RED} {...stroke} strokeWidth={6} /></g>;
const Ear: React.FC<{s?: number}> = ({s = 1}) => <g transform={`scale(${s})`}><path d="M -10 90 Q -70 60 -62 -20 Q -54 -100 20 -96 Q 84 -90 80 -20 Q 76 20 44 44 Q 24 62 26 84 Q 20 116 -10 90 Z" fill="#F2B48F" {...stroke} strokeWidth={11} /><path d="M -22 -10 Q -20 -56 18 -56 Q 48 -50 42 -14 Q 34 8 12 14 Q 14 40 0 52" fill="none" {...stroke} strokeWidth={10} /></g>;
const Mic: React.FC<{s?: number; c?: string}> = ({s = 1, c = '#fff'}) => <g transform={`scale(${s})`} strokeLinecap="round"><path d="M -62 -20 Q -62 62 0 62 Q 62 62 62 -20 M 0 62 V 110 M -40 110 H 40" fill="none" stroke={INK} strokeWidth={36} /><path d="M -62 -20 Q -62 62 0 62 Q 62 62 62 -20 M 0 62 V 110 M -40 110 H 40" fill="none" stroke={c} strokeWidth={17} /><rect x={-36} y={-110} width={72} height={136} rx={36} fill={c} {...stroke} strokeWidth={10} /><path d="M -14 -70 H 14 M -14 -40 H 14" stroke={INK} strokeWidth={7} /></g>;
/** Fake tent ad, 0..400 wide, 520 tall. */
const TentAd: React.FC<{f?: number}> = ({f = 0}) => <g><rect width={400} height={520} rx={34} fill="#BFF0D2" {...stroke} /><path d="M 5 350 Q 120 300 220 340 T 395 330 V 486 Q 395 515 366 515 H 34 Q 5 515 5 486 Z" fill="#4CAF6E" /><circle cx={320} cy={90} r={42} fill={YEL} {...stroke} strokeWidth={6} /><g transform={`translate(196 372) scale(${1 + Math.sin(f / 7) * 0.02})`}><Tent s={0.95} /></g><rect x={60} y={410} width={280} height={82} rx={41} fill={PINK} {...stroke} /><T x={200} y={468} s={48} c="#fff">BUY TENT</T><rect x={20} y={20} width={76} height={46} rx={12} fill="#fff" stroke={INK} strokeWidth={5} /><T x={58} y={55} s={32}>Ad</T></g>;
const Bubble: React.FC<{x: number; y: number; w: number; h: number; k?: number; tail?: number; children: React.ReactNode}> = ({x, y, w, h, k = 1, tail = -1, children}) => <g transform={`translate(${x} ${y}) scale(${k})`}><path d={`M ${tail * w * 0.2} ${h / 2 - 8} L ${tail * w * 0.42} ${h / 2 + 74} L ${tail * w * 0.02} ${h / 2 - 8} Z`} fill="#fff" {...stroke} /><rect x={-w / 2} y={-h / 2} width={w} height={h} rx={50} fill="#fff" {...stroke} /><path d={`M ${tail * w * 0.19} ${h / 2 - 8} H ${tail * w * 0.03}`} stroke="#fff" strokeWidth={14} />{children}</g>;
const Check: React.FC<{x: number; y: number; s?: number; bad?: boolean}> = ({x, y, s = 1, bad}) => <g transform={`translate(${x} ${y}) scale(${s})`}><circle r={76} fill={bad ? RED : '#2EBE6E'} {...stroke} strokeWidth={13} /><path d={bad ? 'M -30 -30 L 30 30 M 30 -30 L -30 30' : 'M -36 4 L -8 32 L 38 -26'} stroke="#fff" strokeWidth={22} fill="none" strokeLinecap="round" strokeLinejoin="round" /></g>;

const Hook: React.FC = () => {
  const f = useCurrentFrame(); const no = cue('hook', "isn't"), it = cue('hook', 'It'); const w = 1 + Math.sin(f / 4) * 0.05; const off = lerp(f, it - 3, it + 7, 0, 1);
  return (
    <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><S>
      {off < 1 && [0, 1, 2].map((i) => { const q = ((f * 1.3 + i * 13) % 39) / 39; return <g key={i} opacity={(1 - q) * (1 - off)} fill="none" stroke="#fff" strokeWidth={14} strokeLinecap="round"><path d={`M ${150 + i * 0} ${880 - 150 * (1 - q)} q ${70} ${150 * (1 - q)} 0 ${300 * (1 - q)}`} transform={`translate(${q * 130} 0)`} /><path d={`M 930 ${880 - 150 * (1 - q)} q -70 ${150 * (1 - q)} 0 ${300 * (1 - q)}`} transform={`translate(${-q * 130} 0)`} /></g>; })}
      <g transform={`translate(540 860) rotate(${Math.sin(f / 9) * 2})`}><g transform={`translate(-262 -40) scale(${-1.5 * w * (1 - off * 0.99)} ${1.5 * w * (1 - off * 0.99)})`}><Ear /></g><g transform={`translate(262 -40) scale(${1.5 * w * (1 - off * 0.99)})`}><Ear /></g>
        <PhoneBody w={430} h={800} id="hk" screen="#BFE0FF"><circle cx={215} cy={330} r={150} fill="#fff" opacity={0.6} /><g fill="#fff" {...stroke}><circle cx={135} cy={300} r={62} /><circle cx={295} cy={300} r={62} /></g><circle cx={135 + Math.sin(f / 8) * 24} cy={306} r={27} fill={INK} /><circle cx={295 + Math.sin(f / 8) * 24} cy={306} r={27} fill={INK} /><path d={off > 0.5 ? 'M 140 440 Q 215 510 290 440' : 'M 170 460 Q 215 430 260 460'} fill="none" {...stroke} strokeWidth={13} />{off > 0.4 && <g transform={`translate(215 640) scale(${sp(f, it + 4)})`}><rect x={-180} y={-76} width={360} height={152} rx={34} fill="#fff" {...stroke} /><T x={0} y={-6} s={46}>I already</T><T x={0} y={48} s={46}>know</T></g>}</PhoneBody></g></S>
      <Head y={126} size={118} at={-30}>is your phone</Head><Head y={246} size={142} at={-30} color={YEL}>LISTENING?</Head>
      {f < it - 2 && <Stamp text="PROBABLY NOT" x={540} y={1200} at={no - 2} size={92} rot={-6} />}<Huh mood={off > 0.5 ? 'shocked' : 'thinking'} x={130} y={1160} h={270} at={-20} /></Stage>
  );
};

const TentS: React.FC = () => {
  const f = useCurrentFrame(); const want = cue('tent', 'want'), hr = cue('tent', 'hour'), bo = cue('tent', 'boom'), so = cue('tent', 'So'), mi = cue('tent', 'microphone');
  if (f < hr - 6) return (
    <Stage top="#FF9E6B" bottom="#8E3B5E" light="#FFF3D6"><S><rect x={-20} y={1230} width={1120} height={740} fill="#6B4A8A" {...stroke} strokeWidth={12} /><Person f={f} x={290} y={1060} s={1.2} mood="happy" hands={[[130, -110 + Math.sin(f / 4) * 14], [-40, 10]]} feet={[[44, 160], [-44, 160]]} bend={[1, 1]} shirt={PINK} long hair="#8A3E1E" /><Person f={f + 50} x={830} y={1060} s={1.2} flip mood="calm" hands={[[70, -10], [-60, 0]]} feet={[[44, 160], [-44, 160]]} bend={[-1, 1]} shirt={TEAL} skin="#8D5A3B" hair="#2B2140" />
      {f > want - 6 && <Bubble x={560} y={475} w={560} h={270} k={sp(f, want - 5)}><g transform="translate(0 100)"><Tent s={0.86} /></g></Bubble>}<g transform={`translate(560 1250) rotate(${Math.sin(f / 5) * 3})`}><PhoneBody w={110} h={200} id="t1" screen="#BFE0FF"><circle cx={36} cy={80} r={17} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={76} cy={80} r={17} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={36} cy={72} r={7} fill={INK} /><circle cx={76} cy={72} r={7} fill={INK} /></PhoneBody></g></S><Head y={140} size={128} at={0}>“I want a <Yel>tent</Yel>”</Head></Stage>
  );
  if (f < bo - 4) return <Stage top="#1C2C6E" bottom="#0A1030" light="#BFD4FF"><Stars n={50} /><Head y={140} size={128} at={hr - 6}>1 hour later</Head><S><g transform="translate(540 850)"><circle r={300} fill={CREAM} {...stroke} strokeWidth={20} />{Array.from({length: 12}, (_, i) => <path key={i} d="M 0 -262 V -228" stroke={INK} strokeWidth={16} transform={`rotate(${i * 30})`} strokeLinecap="round" />)}<path d="M 0 0 V -205" stroke={RED} strokeWidth={20} strokeLinecap="round" transform={`rotate(${lerp(f, hr - 6, bo - 6, 0, 360)})`} /><path d="M 0 0 V -130" stroke={INK} strokeWidth={26} strokeLinecap="round" transform={`rotate(${lerp(f, hr - 6, bo - 6, 60, 90)})`} /><circle r={24} fill={INK} /></g></S></Stage>;
  if (f < so - 4) { const k = sp(f, bo - 3, 9, 160); return (
    <Stage top="#E8407A" bottom="#5B1245" light="#FFE08A" rays><Head y={140} size={170} at={bo - 3} color={YEL}>TENT AD</Head><S><g transform={`translate(540 870) scale(${0.6 + 0.4 * k}) rotate(${Math.sin(f * 1.5) * Math.max(0, 1 - (f - bo) / 14) * 6})`}><PhoneBody w={480} h={840} id="t2" screen="#F4F7FF"><T x={240} y={80} s={50}>my feed</T><g transform="translate(40 130)"><TentAd f={f} /></g><rect x={40} y={690} width={400} height={120} rx={26} fill="#D7DEEE" /></PhoneBody></g></S><Huh mood="shocked" x={140} y={1150} h={290} at={bo + 2} /></Stage>
  ); }
  const k = sp(f, mi - 5);
  return (
    <Stage top="#3B2A86" bottom="#150C3E" light="#FFB6C9"><Head y={140} size={118} at={so - 4}>it was the <Yel>mic</Yel>?</Head><S><g transform={`translate(700 860) scale(${0.7 + 0.3 * k})`}><circle r={250} fill={RED} {...stroke} strokeWidth={16} /><g transform="translate(0 -4)"><Mic s={1.6} /></g></g>
      <Person f={f} x={250} y={1130} s={1.35} mood="suspect" hands={[[176, -150], [-40, 0]]} feet={[[44, 150], [-44, 150]]} bend={[1, 1]} shirt={PINK} long hair="#8A3E1E" />{[0, 1, 2].map((i) => { const q = ((f + i * 10) % 30) / 30; return <circle key={i} cx={700} cy={860} r={260 + q * 110} fill="none" stroke="#fff" strokeWidth={9} opacity={(1 - q) * k} />; })}</S></Stage>
  );
};

const icons = [PINK, TEAL, ORG, YEL, '#5AA9E6', '#9C6EE6', '#8CD867', '#FF7A7A'];
const Study: React.FC = () => {
  const f = useCurrentFrame(); const sv = cue('study', 'seventeen'), cat = cue('study', 'catch'), th = cue('study', 'They'), any = cue('study', 'any'); const scan = (f * 9) % 760; const up = f > cat - 4;
  return (
    <Stage top="#0E8F86" bottom="#06383B" light="#B8FFF3"><div style={{position: 'absolute', top: 132, width: '100%', textAlign: 'center', fontFamily: 'B8', fontSize: 160, lineHeight: 1, color: YEL, textShadow: `0 9px 0 ${INK}, 5px 5px 0 ${INK}, -5px 5px 0 ${INK}, 5px -5px 0 ${INK}, -5px -5px 0 ${INK}`}}>{f > sv - 8 && !up ? <Count to={17260} at={sv - 8} len={30} /> : ''}</div>{f <= sv - 8 && <Head y={140} size={118} at={0}>the <Yel>big test</Yel></Head>}{up && <Head y={140} size={112} at={cat - 4}>secret <Yel>sound</Yel>?</Head>}
      <S>{Array.from({length: 48}, (_, i) => { const x = 130 + (i % 8) * 117, y = 420 + Math.floor(i / 8) * 132; const hit = up && Math.abs(y - (400 + scan)) < 70; return <g key={i} transform={`translate(${x} ${y}) scale(${sp(f, 2 + (i % 8) + Math.floor(i / 8) * 2) * (hit ? 1.12 : 1)})`}><rect x={-46} y={-46} width={92} height={92} rx={24} fill={icons[(i * 5 + Math.floor(i / 8)) % 8]} {...stroke} strokeWidth={7} />{i % 4 === 0 ? <circle r={20} fill="#fff" /> : i % 4 === 1 ? <path d="M -20 14 L 0 -22 L 20 14 Z" fill="#fff" /> : i % 4 === 2 ? <rect x={-18} y={-18} width={36} height={36} rx={8} fill="#fff" /> : <path d="M -20 -8 H 20 M -20 12 H 10" stroke="#fff" strokeWidth={11} strokeLinecap="round" />}{f > th && <circle cx={34} cy={-34} r={19} fill="#2EBE6E" stroke={INK} strokeWidth={5} opacity={sp(f, th + (i % 8) * 1.2 + Math.floor(i / 8))} />}</g>; })}
        {up && f < any && <g><rect x={50} y={400 + scan - 14} width={980} height={28} rx={14} fill="#8CFFB0" stroke={INK} strokeWidth={6} /><rect x={50} y={400 + scan - 90} width={980} height={80} fill="#8CFFB033" /></g>}{!up && f > sv && <text x={540} y={1300} textAnchor="middle" fontFamily="B8" fontSize={70} fill="#fff" stroke={INK} strokeWidth={16} paintOrder="stroke">Android apps tested</text>}</S>
      <Stamp text="0 FOUND" x={540} y={800} at={any - 2} size={190} />{up && <Huh mood="thinking" x={130} y={1180} h={240} at={cat} />}</Stage>
  );
};

const FoodApp: React.FC<{f: number}> = ({f}) => { const t = (f * 5) % 330; return <g><rect width={440} height={120} fill={ORG} /><T x={220} y={82} s={54} c="#fff">snacks</T><g transform={`translate(0 ${-t})`}>{Array.from({length: 7}, (_, i) => <g key={i} transform={`translate(24 ${150 + i * 165})`}><rect width={392} height={145} rx={24} fill="#fff" stroke={INK} strokeWidth={6} /><circle cx={74} cy={72} r={46} fill={icons[i % 8]} stroke={INK} strokeWidth={6} /><path d="M 146 50 H 340 M 146 96 H 280" stroke="#B9C4DA" strokeWidth={20} strokeLinecap="round" /></g>)}</g><rect width={440} height={120} fill={ORG} /><T x={220} y={82} s={54} c="#fff">snacks</T></g>; };
const Screen: React.FC = () => {
  const f = useCurrentFrame(); const el = cue('screen', 'else'), re = cue('screen', 'recording'), se = cue('screen', 'sending'), co = cue('screen', 'company'); const m = lerp(f, se - 6, se + 6, 0, 1); const rec = f > re - 4;
  return (
    <Stage top={rec ? '#7A1230' : '#22304F'} bottom={rec ? '#24061A' : '#0A1022'} light={rec ? '#FF9AA8' : '#BFD4FF'}>
      <Head y={140} size={f < re - 4 ? 128 : f < se - 5 ? 116 : 108} at={f < re - 4 ? 0 : f < se - 5 ? re - 4 : se - 5}>{f < re - 4 ? <>but <Yel>wait</Yel>...</> : f < se - 5 ? <><span style={{color: '#FF8A9A'}}>screen</span> recorded</> : <>and <Yel>sent off</Yel></>}</Head>
      <S><g transform={`translate(${540 - m * 250} 870) scale(${1 - m * 0.12}) rotate(${rec ? 0 : Math.sin(f / 5) * 3})`}><PhoneBody w={440} h={800} id="sc" screen="#EAF0FA"><FoodApp f={f} /></PhoneBody>{rec && <g><rect x={-262} y={-442} width={524} height={884} rx={70} fill="none" stroke={RED} strokeWidth={18} strokeDasharray="60 34" strokeDashoffset={f * 3} /><g transform={`translate(150 -470) scale(${sp(f, re - 3)})`}><rect x={-100} y={-46} width={210} height={92} rx={46} fill="#fff" {...stroke} /><circle cx={-52} r={24} fill={RED} opacity={f % 20 < 12 ? 1 : 0.2} /><T x={36} y={22} s={60}>REC</T></g></g>}</g>
        {m > 0.4 && <g transform={`translate(870 850) scale(${sp(f, se - 2)})`}><rect x={-140} y={-330} width={280} height={640} fill="#C9D4EA" {...stroke} strokeWidth={14} /><path d="M -160 -330 H 160 L 120 -400 H -120 Z" fill="#8FA0C4" {...stroke} strokeWidth={12} />{Array.from({length: 12}, (_, i) => <rect key={i} x={-104 + (i % 3) * 76} y={-280 + Math.floor(i / 3) * 110} width={54} height={70} rx={8} fill={(i + Math.floor(f / 12)) % 5 === 0 ? '#5AA9E6' : YEL} stroke={INK} strokeWidth={6} />)}<rect x={-50} y={190} width={100} height={120} fill="#4F5C80" {...stroke} /></g>}
        {m > 0.8 && [0, 1, 2, 3].map((i) => { const q = ((f * 1.4 + i * 11) % 44) / 44; return <g key={i} transform={`translate(${490 + q * 270} ${760 - Math.sin(q * Math.PI) * 190 + i * 6}) rotate(${q * 20 - 10})`} opacity={Math.min(1, (1 - q) * 5, q * 6)}><rect x={-58} y={-40} width={116} height={80} rx={14} fill="#fff" {...stroke} strokeWidth={7} /><path d="M -14 -20 L 22 0 L -14 20 Z" fill={RED} /></g>; })}</S>
      {f > co - 4 && <Pill text="another company" x={790} y={1260} at={co - 4} bg="#2F6BFF" size={54} />}{f > el - 4 && f < re - 4 && <Huh mood="shocked" x={880} y={1130} h={270} at={el - 4} />}</Stage>
  );
};

const Mail: React.FC<{c?: string}> = ({c = '#fff'}) => <g><rect x={-80} y={-54} width={160} height={108} rx={12} fill={c} {...stroke} strokeWidth={8} /><path d="M -76 -48 L 0 16 L 76 -48" fill="none" {...stroke} strokeWidth={8} /></g>;
const Brag: React.FC = () => {
  const f = useCurrentFrame(); const he = cue('brag', 'hear'), gov = cue('brag', 'government'), no = cue('brag', 'No'), it = cue('brag', 'It', 2), em = cue('brag', 'email');
  if (f < gov - 6) return (
    <Stage top="#F0A020" bottom="#7A2E12" light="#FFF3C0" rays><Head y={140} size={126} at={0}>the <span style={{color: '#fff'}}>big</span> <Yel>brag</Yel></Head><S><rect x={-20} y={1230} width={1120} height={740} fill="#5A2414" {...stroke} strokeWidth={12} />
      <Person f={f} x={290} y={1070} s={1.25} mood="happy" lean={-4} shirt="#34407F" pants="#22284F" hair="#2B2140" hands={[[186, -190 + Math.sin(f / 4) * 10], [-60, 10]]} feet={[[44, 150], [-44, 150]]} bend={[1, 1]} /><path d="M 268 880 L 290 950 L 312 880 Z" fill={RED} {...stroke} strokeWidth={6} />
      <Bubble x={640} y={485} w={760} h={270} k={sp(f, 6)} tail={-1}><T x={0} y={-22} s={80}>“we can hear</T><T x={0} y={72} s={80}>you talk”</T></Bubble>{f > he - 4 && <g transform={`translate(830 1000) scale(${1.7 * sp(f, he - 4)}) rotate(${Math.sin(f / 4) * 5})`}><Ear /></g>}</S></Stage>
  );
  if (f < it - 5) return (
    <Stage top="#23408F" bottom="#0B1440" light="#BFD4FF"><Head y={140} size={108} at={gov - 6}><Yel>government</Yel> checks</Head><S><g transform="translate(540 1230)"><rect x={-430} y={-60} width={860} height={70} fill="#D7DEEE" {...stroke} strokeWidth={12} /><rect x={-390} y={-120} width={780} height={64} fill="#EEF1F8" {...stroke} strokeWidth={12} />{[-300, -150, 0, 150, 300].map((x) => <g key={x}><rect x={x - 38} y={-480} width={76} height={362} fill="#EEF1F8" {...stroke} strokeWidth={10} /><path d={`M ${x - 12} -460 V -140 M ${x + 14} -460 V -140`} stroke="#C3CADB" strokeWidth={8} /></g>)}<rect x={-390} y={-540} width={780} height={64} fill="#D7DEEE" {...stroke} strokeWidth={12} /><path d="M -420 -540 L 0 -740 L 420 -540 Z" fill="#EEF1F8" {...stroke} strokeWidth={12} /><circle cy={-610} r={40} fill={YEL} {...stroke} /></g>
      <g transform={`translate(${540 + Math.sin(f / 7) * 230} ${940 + Math.cos(f / 5) * 70}) rotate(-12)`}><path d="M 90 90 L 200 200" stroke={INK} strokeWidth={64} strokeLinecap="round" /><path d="M 90 90 L 200 200" stroke={ORG} strokeWidth={40} strokeLinecap="round" /><circle r={124} fill="#BFE9FF66" stroke={INK} strokeWidth={46} /><circle r={124} fill="none" stroke="#fff" strokeWidth={24} /></g></S><Stamp text="0 VOICES" x={540} y={760} at={no} size={170} /></Stage>
  );
  return (
    <Stage top="#17A673" bottom="#07493A" light="#D6FFE5"><Head y={140} size={138} at={it - 5}>just <Yel>email lists</Yel></Head><S><g transform="translate(540 1130)"><path d="M -330 -140 L -400 -250 M 330 -140 L 400 -250" stroke={INK} strokeWidth={14} /><path d="M -330 -140 H 330 L 290 200 H -290 Z" fill="#C98B4B" {...stroke} strokeWidth={14} /></g>
      {Array.from({length: 14}, (_, i) => { const t0 = em - 12 + i * 3; const q = lin(f, t0, t0 + 15, 0, 1); return q > 0 && q < 1 && <g key={i} transform={`translate(${540 + (random('mx' + i) - 0.5) * 460} ${380 + q * q * 620}) rotate(${(random('mr' + i) - 0.5) * 60 * (1 - q * 0.5)})`}><Mail c={i % 3 ? '#fff' : '#FFE9B8'} /></g>; })}{[-170, 0, 170].map((x, i) => <g key={x} transform={`translate(${540 + x} ${960 + (i % 2) * 20}) rotate(${x / 9})`} opacity={sp(f, em + i * 4)}><Mail /></g>)}
      <g transform="translate(540 1130)"><path d="M -330 -100 H 330 L 290 200 H -290 Z" fill="#E0A565" {...stroke} strokeWidth={14} /><g transform="rotate(-5)"><rect x={-210} y={-50} width={420} height={150} rx={22} fill={YEL} {...stroke} /><T x={0} y={56} s={104}>RESOLD</T></g></g></S></Stage>
  );
};

const How: React.FC = () => {
  const f = useCurrentFrame(); const ap = cue('how', 'Apps'), a = [cue('how', 'search'), cue('how', 'buy'), cue('how', 'go')], gu = cue('how', 'guess'); const g = sp(f, gu - 4, 10);
  if (f < ap - 4) return <Stage top="#E8407A" bottom="#5B1245" light="#FFE08A"><Head y={140} size={102} at={0}>so <Yel>how</Yel> did it know?</Head><S><g transform={`translate(560 830) scale(1.5) rotate(${Math.sin(f / 6) * 5}) translate(-200 -260)`}><TentAd f={f} /></g></S><Huh mood="thinking" x={150} y={1130} h={300} at={3} /></Stage>;
  const cards: [string, string, React.ReactNode][] = [['you search', '#5AA9E6', <g key="s"><circle cx={-10} cy={-10} r={34} fill="none" stroke={INK} strokeWidth={18} /><path d="M 16 16 L 44 44" stroke={INK} strokeWidth={22} strokeLinecap="round" /></g>], ['you buy', YEL, <g key="b"><path d="M -44 -30 H -24 L -10 20 H 34 L 44 -16 H -16" fill="none" stroke={INK} strokeWidth={15} strokeLinejoin="round" strokeLinecap="round" /><circle cx={-4} cy={42} r={10} fill={INK} /><circle cx={28} cy={42} r={10} fill={INK} /></g>], ['you go', '#8CD867', <g key="g"><path d="M 0 52 Q -44 0 -40 -20 Q -34 -56 0 -56 Q 34 -56 40 -20 Q 44 0 0 52 Z" fill={RED} {...stroke} /><circle cy={-18} r={13} fill="#fff" /></g>]];
  return (
    <Stage top="#2E7BD6" bottom="#0D2A66" light="#DFF1FF"><Head y={140} size={g > 0.3 ? 140 : 118} at={g > 0.3 ? gu - 4 : ap - 4}>{g > 0.3 ? <>they <Yel>guess</Yel></> : <>apps can <Yel>see</Yel></>}</Head>
      <S>{cards.map(([t, c, ic], i) => { const k = sp(f, a[i] - 6, 10); const y = 480 + i * 215; return <g key={t} transform={`translate(${540 - g * 0} ${y - g * i * 45 - g * 20}) scale(${k * (1 - g * 0.22)})`}><rect x={-420} y={-90} width={840} height={180} rx={44} fill="#fff" {...stroke} strokeWidth={12} /><rect x={-396} y={-66} width={132} height={132} rx={30} fill={c} {...stroke} /><g transform="translate(-330 0)">{ic}</g><T x={-220} y={26} s={80} a="start">{t}</T><T x={390} y={20} s={52} a="end" c="#7D8AA8">{['tents', 'hiking boots', 'a trailhead'][i]}</T></g>; })}
        {g > 0.02 && <g><path d="M 540 890 V 970 M 500 934 L 540 974 L 580 934" fill="none" stroke={INK} strokeWidth={40} strokeLinecap="round" strokeLinejoin="round" /><path d="M 540 890 V 970 M 500 934 L 540 974 L 580 934" fill="none" stroke={YEL} strokeWidth={20} strokeLinecap="round" strokeLinejoin="round" /><g transform={`translate(545 1370) scale(${1.25 * g})`}><Tent /></g></g>}</S></Stage>
  );
};

const Miss: React.FC = () => {
  const f = useCurrentFrame(); const sc = cue('miss', 'scroll'), wr = cue('miss', 'wrong'), spk = cue('miss', 'spooky'), re = cue('miss', 'remember'); const ads: [string, string][] = [['cat wigs', '#FFD0E0'], ['tuba lessons', '#CDE6FF'], ['a boat', '#C9F2DE'], ['dentures', '#FFE9B8'], ['snow tires', '#DDD3FF'], ['ant farm', '#FFD9C2'], ['a used hearse', '#D7DEEE']];
  if (f < spk - 6) { const y = f < sc - 4 ? f * 5 : (sc - 4) * 5 + (f - sc + 4) * 19; return (
    <Stage top="#3157C9" bottom="#101F57" light="#BFD4FF"><Head y={140} size={f < sc - 4 ? 102 : 118} at={f < sc - 4 ? 0 : sc - 4}>{f < sc - 4 ? <>guess, <Yel>guess</Yel>, guess</> : <>nope, nope, <Yel>nope</Yel></>}</Head><S><g transform="translate(540 860)"><PhoneBody w={520} h={900} id="ms" screen="#F4F7FF"><g transform={`translate(0 ${-(y % (7 * 310))})`}>{Array.from({length: 14}, (_, i) => { const [t, c] = ads[i % 7]; return <g key={i} transform={`translate(30 ${40 + i * 310})`}><rect width={460} height={280} rx={34} fill={c} {...stroke} /><rect x={20} y={20} width={76} height={46} rx={12} fill="#fff" stroke={INK} strokeWidth={5} /><T x={58} y={55} s={32}>Ad</T><T x={230} y={170} s={t.length > 9 ? 62 : 80}>{t}</T><rect x={140} y={204} width={180} height={50} rx={25} fill={INK} /><T x={230} y={242} s={36} c="#fff">BUY</T></g>; })}</g></PhoneBody></g>
      {f > sc - 6 && <g transform={`translate(840 ${1180 - ((f * 14) % 300)})`} opacity={0.95}><path d="M -40 200 V 20 Q -40 -26 0 -26 Q 40 -26 40 20 V 90 Q 110 96 120 150 V 250 H -30 Z" fill="#F2B48F" {...stroke} strokeWidth={12} /></g>}</S>{f > wr - 4 && <Pill text="all wrong" x={260} y={1290} at={wr - 4} bg={RED} size={60} />}</Stage>
  ); }
  const k = sp(f, spk - 4, 10);
  return (
    <Stage top="#4A1E86" bottom="#120630" light="#D9B8FF" rays><Head y={140} size={f < re - 4 ? 126 : 116} at={f < re - 4 ? spk - 6 : re - 4}>{f < re - 4 ? <>the <Yel>spooky</Yel> one</> : <>stuck <Yel>forever</Yel></>}</Head><S><g transform={`translate(700 700) scale(${k}) rotate(${Math.sin(f / 7) * 3})`}><path d="M -300 60 Q -390 -40 -300 -130 Q -300 -290 -130 -270 Q -40 -370 80 -290 Q 230 -330 270 -190 Q 370 -110 300 10 Q 310 170 150 170 Q 40 260 -80 190 Q -240 230 -300 60 Z" fill="#fff" {...stroke} strokeWidth={13} /><g transform="translate(-150 -205) scale(0.76)"><TentAd f={f} /></g></g><circle cx={400} cy={960} r={34} fill="#fff" {...stroke} /><circle cx={350} cy={1020} r={20} fill="#fff" {...stroke} /><Person f={f} x={260} y={1330} s={1.3} noLegs mood="shock" hands={[[165, -230], [-150, -220]]} feet={[[0, 0], [0, 0]]} bend={[1, -1]} shirt={PINK} long hair="#8A3E1E" /></S></Stage>
  );
};

const Dot: React.FC = () => {
  const f = useCurrentFrame(); const mic = cue('dot', 'mic'), d = cue('dot', 'dot'), or = cue('dot', 'Orange'), gr = cue('dot', 'green'); const two = lerp(f, or - 8, or + 4, 0, 1);
  const Home: React.FC<{c: string; on: number; ring?: boolean}> = ({c, on, ring}) => <g><rect width={360} height={700} fill="#CFE0FF" /><T x={64} y={56} s={38}>9:41</T><rect x={262} y={30} width={66} height={30} rx={8} fill={INK} />{Array.from({length: 12}, (_, i) => <rect key={i} x={36 + (i % 3) * 104} y={150 + Math.floor(i / 3) * 124} width={82} height={82} rx={22} fill={icons[(i * 3) % 8]} stroke={INK} strokeWidth={5} />)}<circle cx={226} cy={45} r={17 * on} fill={c} stroke={INK} strokeWidth={5} />{ring && <circle cx={226} cy={45} r={30 + ((f * 1.5) % 30)} fill="none" stroke={c} strokeWidth={8} opacity={(1 - ((f * 1.5) % 30) / 30) * on} />}</g>;
  return (
    <Stage top="#16285E" bottom="#070D26" light="#BFD4FF"><Head y={140} size={f < d - 5 ? 126 : f < or - 6 ? 132 : 126} at={f < d - 5 ? 0 : f < or - 6 ? d - 5 : or - 6}>{f < d - 5 ? <>want to <Yel>check</Yel>?</> : f < or - 6 ? <>look for a <Yel>dot</Yel></> : <><span style={{color: '#FFA13D'}}>orange</span> or <span style={{color: '#5DE27F'}}>green</span></>}</Head>
      <S>{two < 0.5 ? <g transform={`translate(${540} ${f > d - 6 ? 850 + lerp(f, d - 6, d + 6, 0, 330) : 850}) scale(${1.25 + lerp(f, d - 6, d + 6, 0, 0.75)})`}><PhoneBody w={360} h={700} id="d0" screen="#CFE0FF"><Home c="#FF9500" on={sp(f, d - 2, 9)} ring /></PhoneBody>{f > mic - 6 && f < d - 5 && <g transform={`translate(0 40) scale(${1.1 * sp(f, mic - 5)})`}><circle r={150} fill={PINK} {...stroke} strokeWidth={13} /><Mic /></g>}</g>
        : [['iPhone', '#FF9500', or, 290], ['Android', '#34C759', gr, 790]].map(([t, c, at, x], i) => <g key={i} transform={`translate(${x} 850) scale(${sp(f, or - 5 + i * 3)})`}><PhoneBody w={360} h={700} id={'dd' + i} screen="#CFE0FF"><Home c={c as string} on={sp(f, at as number, 9)} ring /></PhoneBody>{f > (at as number) && <g transform={`translate(46 -305) scale(${sp(f, at as number)})`}><circle r={64} fill="none" stroke={INK} strokeWidth={30} /><circle r={64} fill="none" stroke="#fff" strokeWidth={14} /></g>}<text y={478} textAnchor="middle" fontFamily="B8" fontSize={78} fill={c as string} stroke={INK} strokeWidth={16} paintOrder="stroke">{t as string}</text></g>)}
        {two < 0.5 && f > d - 6 && <rect x={-20} y={1410} width={1120} height={560} fill="#0B1433" {...stroke} strokeWidth={12} />}</S>{f > gr + 4 && <Pill text="most Androids" x={790} y={1400} at={gr + 4} bg={CREAM} color={INK} size={44} />}</Stage>
  );
};

const End: React.FC = () => {
  const f = useCurrentFrame(); const no = cue('end', 'Nobody'), yo = cue('end', "You'd"), al = cue('end', 'all'); const lines = ['tent sizes', 'camping near me', 'best sleeping bag', 'do bears like snacks'];
  if (f < yo - 5) return (
    <Stage top="#E8407A" bottom="#5B1245" light="#FFE08A"><Head y={140} size={f < no - 3 ? 138 : 118} at={f < no - 3 ? 0 : no - 3}>{f < no - 3 ? <>that <Yel>tent ad</Yel>?</> : <>nobody <Yel>heard</Yel> you</>}</Head><S><g transform={`translate(${f < no ? 540 : 540} 820) scale(1.45) translate(-200 -260)`}><TentAd f={f} /></g>{f > no - 4 && <g transform={`translate(850 1190) scale(${1.4 * sp(f, no - 3)})`}><Ear /><path d="M -90 -110 L 100 110" stroke={INK} strokeWidth={40} strokeLinecap="round" /><path d="M -90 -110 L 100 110" stroke={RED} strokeWidth={22} strokeLinecap="round" /></g>}</S></Stage>
  );
  return (
    <Stage top="#6A35C9" bottom="#22104F" light="#E9D2FF" rays><Head y={130} size={128} at={yo - 5}>you <Yel>told</Yel> it</Head><S><g transform={`translate(540 860) rotate(${Math.sin(f / 9) * 1.5})`}><PhoneBody w={620} h={960} id="en" screen="#F4F7FF"><T x={310} y={100} s={62}>this week</T>{lines.map((t, i) => { const at = yo - 2 + i * Math.max(6, (al + 8 - yo) / 4); const n = Math.floor(lin(f, at, at + 9, 0, t.length)); return <g key={t} transform={`translate(30 ${150 + i * 150})`} opacity={f > at - 1 ? 1 : 0}><rect width={560} height={124} rx={62} fill="#fff" {...stroke} /><circle cx={60} cy={56} r={20} fill="none" stroke={INK} strokeWidth={11} /><path d="M 76 72 L 92 88" stroke={INK} strokeWidth={12} strokeLinecap="round" /><T x={112} y={78} s={46} a="start">{t.slice(0, n)}</T></g>; })}<g transform={`translate(310 930) scale(${0.72 * sp(f, al - 3)})`}><Tent /></g></PhoneBody></g></S><Huh mood="shocked" x={130} y={1170} h={270} at={al} /></Stage>
  );
};

export const scenes = {
  hook: {C: Hook, hue: '#22104F'}, tent: {C: TentS, hue: '#8E3B5E'}, study: {C: Study, hue: '#06383B'}, screen: {C: Screen, hue: '#24061A'}, brag: {C: Brag, hue: '#7A2E12'},
  how: {C: How, hue: '#0D2A66'}, miss: {C: Miss, hue: '#101F57'}, dot: {C: Dot, hue: '#070D26'}, end: {C: End, hue: '#5B1245'},
};
