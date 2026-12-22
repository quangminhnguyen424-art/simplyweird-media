import json,subprocess,numpy as np,soundfile as sf
SR=48000
def load(p,ch=2):
    r=subprocess.run(["ffmpeg","-loglevel","error","-i",p,"-ac",str(ch),"-ar",str(SR),"-f","f32le","-"],capture_output=True,check=True).stdout
    return np.frombuffer(r,dtype=np.float32).copy().reshape(-1,ch)
def nrm(a,rms=.1):
    m=np.abs(a)>.01;return a*(rms/max(1e-6,np.sqrt(np.mean(a[m]**2)) if m.any() else 1))
class Mix:
    def __init__(s,dur): s.n=int(dur*SR);s.fx=np.zeros((s.n,2),np.float32);s.v=np.zeros((s.n,2),np.float32);s.m=np.zeros((s.n,2),np.float32)
    def add(s,bus,at,a,g=1,pan=0):
        if a.ndim==1:a=np.stack([a,a],1)
        i=int(at*SR);a=a[:max(0,s.n-i)]*g
        if pan:a=a*np.array([min(1,1-pan),min(1,1+pan)])
        bus[i:i+len(a)]+=a.astype(np.float32)
    def out(s,path,duck=.38,mus=1,fxduck=.6):
        e=np.sqrt(np.convolve(s.v[:,0]**2,np.ones(4800)/4800,'same'));act=np.convolve((e>.012).astype(np.float32),np.ones(9600)/9600,'same')
        x=s.v+s.fx*(1-(1-fxduck)*act)[:,None]+s.m*mus*(1-(1-duck)*act)[:,None]
        sf.write('/tmp/raw.wav',x/max(1,np.abs(x).max()),SR,subtype='FLOAT')
        f="highpass=f=60,acompressor=threshold=-18dB:ratio=2.5:attack=5:release=90,"
        j=subprocess.run(["ffmpeg","-hide_banner","-i","/tmp/raw.wav","-af",f+"loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json","-f","null","-"],capture_output=True,text=True).stderr
        d=json.loads(j[j.rindex('{'):]);
        subprocess.run(["ffmpeg","-y","-loglevel","error","-i","/tmp/raw.wav","-af",f+f"loudnorm=I=-14:TP=-1.5:LRA=11:measured_I={d['input_i']}:measured_TP={d['input_tp']}:measured_LRA={d['input_lra']}:measured_thresh={d['input_thresh']}:offset={d['target_offset']}","-ar","48000",path],check=True)
        db=lambda b,m:20*np.log10(np.sqrt(np.mean(b[m]**2))+1e-9);A=act>.9
        print('voice dB %.1f, music under voice %.1f, fx under voice %.1f'%(db(s.v,A),db(s.m*mus*duck,A),db(s.fx*fxduck,A)))
tt=lambda d:np.arange(int(d*SR))/SR
def popfx(f=700):t=tt(.1);return np.sin(2*np.pi*(f+f*2*np.exp(-t*60))*t)*np.exp(-t*38)*.5
def thud():t=tt(.35);return (np.sin(2*np.pi*(55+90*np.exp(-t*30))*t)*np.exp(-t*12)+np.random.default_rng(1).standard_normal(len(t))*np.exp(-t*70)*.4)*.7
def ding(f=1320):t=tt(.8);return (np.sin(2*np.pi*f*t)+.4*np.sin(2*np.pi*f*1.5*t))*np.exp(-t*6)*.3
def rewind():t=tt(.45);return np.sign(np.sin(2*np.pi*np.cumsum(500+1600*np.abs(np.sin(t*40)))/SR))*.12*np.hanning(len(t))
def chirp():
    t=tt(.13);e=np.minimum(1,np.minimum(t/.004,(t[-1]-t)/.01));return (np.sin(2*np.pi*3150*t)+.25*np.sin(2*np.pi*6300*t))*e*.32
