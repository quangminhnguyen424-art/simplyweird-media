from mixlib import *
D=json.load(open('v2/data.json'));dur=D['frames']/30;M=Mix(dur);v=np.load('v2/voice.npy').astype(np.float32);print(v.shape,np.abs(v).max())
if v.ndim==1:v=np.stack([v,v],1)
M.add(M.v,0,v*(.11/np.sqrt(np.mean(v[np.abs(v)>.01]**2))))
mus=nrm(load('a/noir.mp3'),.06)[:M.n].copy();t=np.arange(len(mus))/SR
g=np.ones(len(mus))
def dip(a,b,d=.12,r=.12):global g;g*=1-(1-d)*np.clip((t-a)/r,0,1)*np.clip((b-t)/.5,0,1)
dip(0,1.0,.3,.01);dip(17.2,19.6);dip(36.55,37.9);dip(60.9,dur+1,.05)
M.add(M.m,0,mus*g[:,None])
ni=nrm(load('a/night.mp3'),.035)
for a in(0,19.5,39,58.5):
    x=ni.copy();r=int(.5*SR)
    if a:x[:r]*=np.linspace(0,1,r)[:,None]
    x[-r:]*=np.linspace(1,0,r)[:,None];M.add(M.fx,a,x)
for c in D['chirps']:M.add(M.fx,c,chirp(),1.5)
for c in(46.45,47.18,47.92):M.add(M.fx,c,chirp(),.45)
br=load('a/broom.mp3');br/=np.abs(br).max();e=np.abs(br[:,0]);on=np.argmax(e>.3);print('broom onset',on/SR)
one=br[max(0,on-240):on+int(.5*SR)].copy();one[-2400:]*=np.linspace(1,0,2400)[:,None]
for h in(17.46,18.80):M.add(M.fx,h-.005,one,.8);M.add(M.fx,h,thud(),.7)
wh=load('a/whoosh.mp3');wh/=np.abs(wh).max()
for x,g2 in((16.95,.2),(24.0,.15),(40.4,.15),(48.0,.22),(51.25,.25),(53.9,.25),(55.7,.22)):M.add(M.fx,x,wh,g2)
M.add(M.fx,48.45,ding(1500),.45);M.add(M.fx,56.2,ding(1750),.45);M.add(M.fx,52.1,thud(),.3);M.add(M.fx,54.6,thud(),.3)
M.add(M.fx,34.95,thud(),.5)
for i in range(9):M.add(M.fx,11.5+i*.13,popfx(500+60*i),.15)
M.out('v2/mix.wav')
