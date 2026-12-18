import json, subprocess, os
D='/tmp/arff'; S=1.08
W=json.load(open(f'{D}/words.json'))['words']
W=[w for w in W if w.get('type','word')=='word']
T=lambda t: t/S
TOTAL=T(92.56)+0.9
def run(c): subprocess.run(c,shell=True,check=True)
# ---- segments: (clip or still, src_start, start, end)
B=[0,6.12,14.69,21.97,27.6,34.24,40.48,44.6,48.72,52.48,59.39,64.12,70.61,74.52,83.6,84.6,85.25,86.2,88.0,92.56]
src=['c01','c02','c03','c04','c05','c06','c07','c08','c02b','c09','c10','c11','c12','S13','c02r','c05r','c10r','c12r','c14']
os.makedirs(f'{D}/seg',exist_ok=True)
segs=[]
for i,name in enumerate(src):
    a,b=T(B[i]),T(B[i+1]) if i+1<len(B)-1 else TOTAL
    if i==len(src)-1: b=TOTAL
    dur=b-a; out=f'{D}/seg/{i:02d}.mp4'; segs.append(out)
    vf_end=f"scale=1080:1920:force_original_aspect_ratio=increase,crop=1080:1920,fps=30,format=yuv420p"
    if name=='S13':
        n=int(dur*30)+1
        run(f"ffmpeg -loglevel error -y -loop 1 -i {D}/img/s13.png -t {dur:.3f} -vf \"scale=2160:3840,zoompan=z='1+0.18*on/{n}':x='iw/2-(iw/zoom/2)+on*0.6':y='ih*0.30-(ih/zoom/2)':d={n}:s=1080x1920:fps=30,format=yuv420p\" -c:v libx264 -preset veryfast -crf 18 {out}")
        continue
    base=name[:3]; ss=0
    if name.endswith('b'): ss=2.0   # reuse of runway race, later part
    if name.endswith('r'): ss=2.5   # recap flashes
    avail=5.875-ss
    f=max(1.0,dur/avail) if dur>avail else 1.0
    run(f"ffmpeg -loglevel error -y -ss {ss} -i {D}/clips/{base}.mp4 -t {min(avail,dur/f)+0.05:.3f} -vf \"setpts={f:.4f}*PTS,{vf_end}\" -an -t {dur:.3f} -c:v libx264 -preset veryfast -crf 18 {out}")
open(f'{D}/seg/list.txt','w').write(''.join(f"file '{s}'\n" for s in segs))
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
Style: Cap,Baloo 2 ExtraBold,92,&H00FFFFFF,&H00FFFFFF,&H00000000,&H64000000,-1,0,0,0,100,100,0,0,1,7,3,2,60,60,560,1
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
    nb=min([T(x) for x in B if T(x)>T(t)+0.3]+[TOTAL]); st=T(t); ev.append(f"Dialogue: 3,{ts(st)},{ts(min(st+1.7,nb))},Label,,0,0,0,,{{\\pos(540,820)\\fad(60,200)\\t(0,140,\\fscx125\\fscy125)\\t(140,280,\\fscx100\\fscy100)}}{l}")
# HUD parts list grows
parts=[(17.0,'ENGINE x2'),(32.4,'8x8 DRIVE'),(47.3,'FOAM TANK'),(57.9,'TURRETS'),(68.6,'UNDER NOZZLES'),(82.0,'SNOZZLE')]
for i,(t,_) in enumerate(parts):
    st=T(t); en=T(parts[i+1][0]) if i+1<len(parts) else TOTAL
    lines='\\N'.join('+ '+p for _,p in parts[:i+1])
    ev.append(f"Dialogue: 2,{ts(st)},{ts(en)},Hud,,0,0,0,,{lines}")
open(f'{D}/over.ass','w').write(hdr+'\n'.join(ev)+'\n')

# ---- audio
sfx=[('siren',6.3,0.9),('engine',17.3,0.9),('mud',24.9,0.8),('fire',36.6,0.8),('ding',33.3,0.7),('ding',47.8,0.7),('spray',52.6,0.8),('ding',58.5,0.7),('fire',59.6,0.7),('spray',66.0,0.8),('ding',69.4,0.7),('punch',77.7,1.0),('ding',82.6,0.7),('siren',89.9,0.5)]
ins=' '.join(f"-i {D}/sfx/{n}.mp3" for n,_,_ in sfx)
fl=[]
for k,(n,t,v) in enumerate(sfx):
    d=int(T(t)*1000); fl.append(f"[{k+2}:a]volume={v},adelay={d}|{d}[s{k}]")
music=f'{D}/music.mp3'
fl.append(f"[1:a]volume=0.32,afade=t=out:st={TOTAL-2:.2f}:d=2[mu]")
fl.append("[0:a]apad=pad_dur=1.5,asplit=2[v1][v2]")
fl.append("[mu][v2]sidechaincompress=threshold=0.05:ratio=6:attack=20:release=300[mud]")
mix=''.join(f"[s{k}]" for k in range(len(sfx)))
fl.append(f"[v1][mud]{mix}amix=inputs={len(sfx)+2}:normalize=0,loudnorm=I=-15:TP=-1.5:LRA=11,alimiter=limit=0.89[aout]")
run(f"ffmpeg -loglevel error -y -i {D}/voice_fast.wav -i {music} {ins} -filter_complex \"{';'.join(fl)}\" -map [aout] -t {TOTAL:.2f} -ar 48000 {D}/mix.wav")
run(f"ffmpeg -loglevel error -y -i {D}/video_raw.mp4 -i {D}/mix.wav -vf \"ass={D}/over.ass:fontsdir=/home/user/simplyweird-media/engine/assets/fonts\" -c:v libx264 -preset medium -crf 20 -c:a aac -b:a 192k -t {TOTAL:.2f} -movflags +faststart {D}/final.mp4")
print('done',TOTAL)
