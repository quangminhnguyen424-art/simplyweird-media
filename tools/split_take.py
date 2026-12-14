# usage: python3 tools/split_take.py full.mp3 words.json script.json outdir
import sys, json, subprocess, numpy as np, soundfile as sf, os
mp3, wj, scr, out = sys.argv[1:5]
os.makedirs(out, exist_ok=True)
subprocess.run(["ffmpeg","-nostdin","-y","-loglevel","error","-i",mp3,"-ar","24000","-ac","1",os.path.join(out, "_take.wav")],check=True)
a, sr = sf.read(os.path.join(out, "_take.wav"), dtype="float32")
os.remove(os.path.join(out, "_take.wav"))
W = json.load(open(wj)); W = W.get("words", W) if isinstance(W, dict) else W
W = [w for w in W if w.get("type","word")=="word"]
d = json.load(open(scr))
counts=[]
for x in d:
    t=x["say"]
    if x["id"]=="hook": t="[excited] "+t
    if x["id"]=="cta": t="[warmly] "+t
    counts.append(len(t.split()))
assert sum(counts)==len(W), (sum(counts), len(W))
fr=int(0.01*sr); m=len(a)//fr
en=np.sqrt((a[:m*fr].reshape(m,fr)**2).mean(1))
cuts=[0.0]; i=0
for c in counts[:-1]:
    i+=c; e=W[i-1]["end"]; s=W[i]["start"]
    lo=int(max(0,e-0.25)*100); hi=int(min(m/100,s+0.25)*100)
    # smooth over 50ms, pick quietest
    sm=np.convolve(en,np.ones(5)/5,'same')
    k=lo+int(np.argmin(sm[lo:hi])); cuts.append(k/100)
cuts.append(len(a)/sr)
os.makedirs(out,exist_ok=True)
for k,x in enumerate(d):
    seg=a[int(cuts[k]*sr):int(cuts[k+1]*sr)]
    idx=np.where(np.abs(seg)>0.01)[0]
    seg=seg[max(0,idx[0]-int(0.03*sr)):idx[-1]+int(0.06*sr)]
    sf.write(os.path.join(out,x["id"]+".wav"),seg,sr,subtype="PCM_16")
    print(f'{x["id"]:10s} {len(seg)/sr:5.2f}s')
