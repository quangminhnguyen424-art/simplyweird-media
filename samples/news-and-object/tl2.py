from mixlib import *
a=load('a/s.mp3',1)[:,0]
W=[w for w in json.load(open('a/s_words.json'))['words'] if w['type']=='word']
o=[];inb=False
for w in W:
    x=w['text']
    if x.startswith('['):inb=True
    if not inb:o.append(w)
    if x.endswith(']'):inb=False
# inserts: (source time, extra seconds)
ins=[(0,.95),(17.1,.35),(18.25,.35),(35.2,.75),(58.8,1.15)]
def T(s):return s+sum(e for a_,e in ins if s>=a_)
dur=T(59.62)+.85;N=int(np.ceil(dur*30));v=np.zeros(int(N/30*SR),np.float32)
cuts=[0]+[x for x,_ in ins[1:]]+[59.8]
for b,e in zip(cuts,cuts[1:]):
    c=a[int(b*SR):int(e*SR)].copy();r=240;c[:r]*=np.linspace(0,1,r);c[-r:]*=np.linspace(1,0,r);i=int(T(b)*SR);c=c[:max(0,len(v)-i)];v[i:i+len(c)]+=c
v*=.16/np.sqrt(np.mean(v[np.abs(v)>.02]**2))
h=SR//30;env=[round(float(min(1,np.sqrt(np.mean(v[max(0,i*h-h//2):i*h+h]**2))/.2)**.8),3) for i in range(N)]
words=[[w['text'],round(T(w['start']),3),round(T(w['start'])+w['end']-w['start'],3)] for w in o]
D=dict(dur=dur,frames=N,words=words,env=env,chirps=[.3,round(T(35.0)+.32,3),round(T(58.52)+.45,3)])
open('v2/data.js','w').write('window.D='+json.dumps(D));json.dump(D,open('v2/data.json','w'));np.save('v2/voice.npy',v)
print(dur,N,D['chirps']);print(' '.join(f"{w[0]}{w[1]:.1f}" for w in words))
