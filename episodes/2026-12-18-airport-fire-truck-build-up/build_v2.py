import json, subprocess, os
D='/tmp/v2'; S=1.08; A0='/tmp/arff'
W=json.load(open(f'{A0}/words.json'))['words']
W=[w for w in W if w.get('type','word')=='word']
T=lambda t: t/S
TOTAL=T(92.56)+0.9
def run(c): subprocess.run(c,shell=True,check=True)
# ---- segments v2
B=[0,6.12,14.69,18.0,21.97,27.6,34.24,40.48,44.6,48.72,52.48,55.9,59.39,64.12,67.4,70.61,74.52,78.6,83.6,None]
plan=[('code','e','s0','drop',1.5),('clip','c02'),('code','s0','s1','drop',16.0),('clip','c03'),('clip','c04'),
      ('code','s1','s2','pop',28.6),('clip','c06'),('code','s2','s3','drop',41.7),('clip','c07'),('clip','c08'),
      ('code','s3','s4','drop',53.4),('clip','c09'),('clip','c10'),('code','s4','s5','rise',65.0),('clip','c11'),
      ('clip','c12'),('code','s5','s6','drop',75.7),('clip','c13'),('code','s6','s6','hold',0)]
os.makedirs(f'{D}/seg',exist_ok=True); segs=[]
for i,pl in enumerate(plan):
    a=T(B[i]); b=TOTAL if B[i+1] is None else T(B[i+1]); dur=b-a
    out=f'{D}/seg/{i:02d}.mp4'; segs.append(out)
    if pl[0]=='code':
        tl=max(0.6,T(pl[4])-a) if pl[3]!='hold' else 0
        run(f"python3 /tmp/arffwork/stage.py {pl[1]} {pl[2]} {pl[3]} {dur:.3f} {tl:.3f} {out}")
    else:
        f=max(1.0,dur/5.85)
        run(f"ffmpeg -loglevel error -y -i {D}/clips/{pl[1]}.mp4 -vf \"setpts={f:.4f}*PTS,scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p\" -an -t {dur:.3f} -c:v libx264 -preset veryfast -crf 18 {out}")
open(f'{D}/seg/list.txt','w').write(''.join(f"file '{x}'\n" for x in segs))
run(f"ffmpeg -loglevel error -y -f concat -safe 0 -i {D}/seg/list.txt -c copy {D}/video_raw.mp4")

# ---- ASS overlay
def ts(t):
    t=max(0,t); h=int(t//3600); m=int(t%3600//60); s=t%60
    return f"{h}:{m:02d}:{s:05.2f}"
hdr="""[Script Info]
ScriptType: v4.00+
PlayResX: 1080
PlayResY: 1920
WrapStyle: 2

[V4+ Styles]
Format: Name, Fontname, Fontsize, PrimaryColour, SecondaryColour, OutlineColour, BackColour, Bold, Italic, Underline, StrikeOut, ScaleX, ScaleY, Spacing, Angle, BorderStyle, Outline, Shadow, Alignment, MarginL, MarginR, MarginV, Encoding
Style: Cap,Baloo 2 ExtraBold,92,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,3,2,60,60,1180,1
Style: Title,Baloo 2 ExtraBold,66,&H00FFFFFF,&H00FFFFFF,&H00000000,&HC0000000,-1,0,0,0,100,100,0,0,3,18,0,8,40,40,110,1
Style: Label,Baloo 2 ExtraBold,110,&H0000D7FF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,2,0,1,9,4,5,40,40,0,1
Style: Hud,Baloo 2 ExtraBold,54,&H00FFFFFF,&H00FFFFFF,&H00000000,&HA0000000,-1,0,0,0,100,100,0,0,3,10,0,7,40,40,250,1

[Events]
Format: Layer, Start, End, Style, Name, MarginL, MarginR, MarginV, Effect, Text
"""
ev=[]
ev.append(f"Dialogue: 2,{ts(0)},{ts(TOTAL)},Title,,0,0,0,,HOW TO BUILD AN\\N{{\\c&H0000D7FF&}}AIRPORT FIRE TRUCK")
# captions: chunks of <=3 words, break at punctuation; current word yellow
KEY={'three','minutes','two','fifty','twenty','mud','eight','foam','water','fuel','floats','cannon','roof','bumper','driving','burning','nozzles','tires','spike','skin','cabin','snozzle','turrets','undertruck','eight-by-eight.','axles','engine','fire'}
chunks=[];cur=[]
for w in W:
    cur.append(w)
    if len(cur)==3 or w['text'][-1] in '.,?!':
        chunks.append(cur);cur=[]
if cur: chunks.append(cur)
for ch in chunks:
    for j,w in enumerate(ch):
        st=T(w['start']); en=T(ch[j+1]['start']) if j+1<len(ch) else T(w['end'])+0.12
        parts=[]
        for k,x in enumerate(ch):
            txt=x['text'].upper().rstrip('.,')
            if k==j: parts.append(f"{{\\c&H0000D7FF&\\fscx108\\fscy108}}{txt}{{\\r}}")
            else: parts.append(txt)
        ev.append(f"Dialogue: 1,{ts(st)},{ts(en)},Cap,,0,0,0,,{' '.join(parts)}")
# labels (orig times)
labels=[(13.44,'3 MIN'),(17.0,'2 ENGINES'),(19.2,'0-50 MPH\\N< 20 S'),(32.4,'8×8'),(47.28,'FOAM TANK'),(57.92,'TURRETS'),(68.56,'UNDERTRUCK\\NNOZZLES'),(82.0,'SNOZZLE')]
for t,l in labels:
    nb=min([T(x) for x in B if x is not None and T(x)>T(t)+0.3]+[TOTAL]); st=T(t); ev.append(f"Dialogue: 3,{ts(st)},{ts(min(st+1.7,nb))},Label,,0,0,0,,{{\\pos(540,470)\\fad(60,200)\\t(0,140,\\fscx125\\fscy125)\\t(140,280,\\fscx100\\fscy100)}}{l}")
# HUD parts list grows
parts=[(17.0,'ENGINE x2'),(32.4,'8x8 DRIVE'),(47.3,'FOAM TANK'),(57.9,'TURRETS'),(68.6,'UNDER NOZZLES'),(82.0,'SNOZZLE')]
for i,(t,_) in enumerate(parts):
    st=T(t); en=T(parts[i+1][0]) if i+1<len(parts) else TOTAL
    lines='\\N'.join('+ '+p for _,p in parts[:i+1])
    ev.append(f"Dialogue: 2,{ts(st)},{ts(en)},Hud,,0,0,0,,{lines}")
open(f'{D}/over.ass','w').write(hdr+'\n'.join(ev)+'\n')

# ---- audio
sfx=[('siren',6.3,0.9),('engine',17.3,0.9),('mud',24.9,0.8),('fire',36.6,0.8),('ding',33.3,0.7),('ding',47.8,0.7),('spray',52.6,0.8),('ding',58.5,0.7),('fire',59.6,0.7),('spray',66.0,0.8),('ding',69.4,0.7),('punch',77.7,1.0),('ding',82.6,0.7),('siren',89.9,0.5)]
ins=' '.join(f"-i {A0}/sfx/{n}.mp3" for n,_,_ in sfx)
fl=[]
for k,(n,t,v) in enumerate(sfx):
    d=int(T(t)*1000); fl.append(f"[{k+2}:a]volume={v},adelay={d}|{d}[s{k}]")
music=f'{A0}/music.mp3'
fl.append(f"[1:a]volume=0.32,afade=t=out:st={TOTAL-2:.2f}:d=2[mu]")
fl.append("[0:a]apad=pad_dur=1.5,asplit=2[v1][v2]")
fl.append("[mu][v2]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=300[mud]")
mix=''.join(f"[s{k}]" for k in range(len(sfx)))
fl.append(f"[v1][mud]{mix}amix=inputs={len(sfx)+2}:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,alimiter=limit=0.89[aout]")
run(f"ffmpeg -loglevel error -y -i {A0}/voice_fast.wav -i {music} {ins} -filter_complex \"{';'.join(fl)}\" -map [aout] -t {TOTAL:.2f} -ar 48000 {D}/mix.wav")
run(f"ffmpeg -loglevel error -y -i {D}/video_raw.mp4 -i {D}/mix.wav -vf \"ass={D}/over.ass:fontsdir=/home/user/simplyweird-media/engine/assets/fonts\" -c:v libx264 -preset medium -crf 20 -c:a aac -b:a 192k -t {TOTAL:.2f} -movflags +faststart {D}/final.mp4")
print('done',TOTAL)
