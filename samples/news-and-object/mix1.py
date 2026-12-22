from mixlib import *
D=json.load(open('v1/data.json'));dur=D['frames']/30;M=Mix(dur);v=np.load('v1/voice.npz')
sg={s['id']:s for s in D['segs']}
def cue(i,w,n=0):return [x[1] for x in sg[i]['words'] if ''.join(c for c in x[0].lower() if c.isalnum())==w][n]
for k,p in (('w',0),('h',.04),('g',-.04)):M.add(M.v,0,v[k],1.0,p)
mus=nrm(load('a/newsmusic.mp3'),.075);t0=lambda i:sg[i]['t0']
cut=sg['w6']['t1']+.05;res=t0('w7')
a=mus[:int(cut*SR)].copy();r=int(.05*SR);a[-r:]*=np.linspace(1,0,r)[:,None];M.add(M.m,0,a)
end=len(mus)
while np.abs(mus[end-480:end]).max()<.01:end-=480
tail=mus[max(0,end-int((dur-res)*SR)):end].copy();r=int(.15*SR);tail[:r]*=np.linspace(0,1,r)[:,None];M.add(M.m,res,tail)
f=np.minimum(1,(M.n-np.arange(M.n))/(.12*SR));M.m*=f[:,None]
park=nrm(load('a/park.mp3'),.05)
def amb(a,b,g=.8):
    n=int((b-a)*SR);x=np.tile(park,(n//len(park)+1,1))[:n].copy();r=int(.1*SR);x[:r]*=np.linspace(0,1,r)[:,None];x[-r:]*=np.linspace(1,0,r)[:,None];M.add(M.fx,a,x,g)
for a,b,g in((cue('w1','pigeons'),cue('w1','why'),1.2),(t0('h1'),t0('h2'),.9),(t0('h3'),t0('w4'),.8),(t0('g2'),t0('w6'),.8),(cue('w6','chickens'),res,1.0)):amb(a,b,g)
wh=load('a/whoosh.mp3');wh/=np.abs(wh).max()
for x in [t0(i) for i in('w2','h1','h2','w3','h3','w4','h4','w5','g2','w6','w7')]+[cue('h1','but')]:M.add(M.fx,max(0,x-.32),wh,.28)
for i,w in(('w1','why'),('g1','blur'),('w5','camera'),('h4','stopped'),('w7','no')):M.add(M.fx,cue(i,w)-.04,thud(),.5)
M.add(M.fx,cue('h1','that')-.02,thud(),.9)
for n in(0,1):
    M.add(M.fx,cue('h1','step',n)-.04,popfx(420),.45);M.add(M.fx,cue('h1','bob',n)-.04,popfx(900),.45)
M.add(M.fx,cue('h1','but')+.05,rewind(),.8)
for x in(cue('h2','shoots'),cue('h2','freezes'),cue('h2','body'),cue('g1','you',0),cue('g1','i'),cue('h4','they'),cue('h4','but'),cue('g2','wobble'),cue('g2','whole'),cue('w5','stabilizer')):M.add(M.fx,x,popfx(650),.4)
M.add(M.fx,cue('g1','park'),ding(1500),.5)
tr=nrm(load('a/tread.mp3'),.06);M.add(M.fx,t0('h4'),tr[:int(6*SR)],.9)
pp=load('a/paper.mp3');M.add(M.fx,t0('w6')+.02,pp/np.abs(pp).max(),.4)
ni=nrm(load('a/night.mp3'),.05);M.add(M.fx,cut+.1,ni[:int((res-cut)*SR)],1.1)
M.out('v1/mix.wav')
