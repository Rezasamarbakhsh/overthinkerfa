import subprocess,numpy as np
def create(config,ff):
 duration=config['duration']
 R=48000
 def run(*a,buf=None):
  return subprocess.run([ff,'-v','error','-y',*a],input=buf,check=True,stdout=subprocess.PIPE).stdout
 def read(p,c):
  return np.frombuffer(run('-i',str(p),'-ar',str(R),'-ac',str(c),'-f','f32le','-'),'<f4').reshape(-1,c).astype(float)
 v=read('voice.wav',1)[:,0]
 import sys
 offset=3.86
 m=np.frombuffer(run('-i','../../Hans-Zimmer-Time-128.mp3','-ss',str(offset),'-t',str(duration),'-ar',str(R),'-ac','2','-f','f32le','-'),'<f4').reshape(-1,2).astype(float)
 v=np.pad(v,(0,round(duration*R)-len(v)))
 t=np.arange(len(v))/R
 assert len(v)==round(duration*R)
 def smooth(x):return .5-.5*np.cos(np.clip(x,0,1)*np.pi)
 v*=smooth((duration-t)/.032)
 activity=np.sqrt(np.mean(v.reshape(-1,480)**2,axis=1))
 env=0;duck=[]
 for rms in activity:
  target=min(1,rms/.021)
  env+=(target-env)*(.34 if target>env else .034)
  duck.append(env)
 e=np.interp(t,np.arange(len(duck))*.01-.036,duck)
 m*=((10**((-7.3-4.1*e-2.8*smooth((t+offset-15.15)/.95))/20))*smooth(t/.07)*smooth((duration-t)/.55))[:,None]
 # Control the crescendo, then dissolve into the quiet piano coda.
 m*=10**((np.interp(t,[0,16,24,36,43,49,54,60],[0,0,-1,-1,-2,-2.5,-4,-5])/20)[:,None])
 turn=config.get('piano')
 if turn is not None:
  assert 0<=turn<=duration-6 and duration-turn<=34
  start=round(turn*R)
  u=t[start:]-turn
  piano=np.frombuffer(run('-i','../../Hans-Zimmer-Time-128.mp3','-ss','171.5','-t',str(duration-turn),'-ar',str(R),'-ac','2','-f','f32le','-'),'<f4').reshape(-1,2)[:len(u)].astype(float)
  piano*=10**((np.interp(u,np.array([0,3,8,15,21,25,28,31,33.6])*(duration-turn)/33.6,[-10,-6,-5,-3,0,1,1,-7,-15])-3.5*e[start:])[:,None]/20)
  f=smooth((u-.5)/4.3)[:,None]*np.pi/2
  m[start:]=np.cos(f)*m[start:]+np.sin(f)*piano*smooth((duration-.5-t[start:])/2.45)[:,None]
 fx=np.zeros_like(v)
 rng=np.random.default_rng(42)
 def sound(start,length,amp,kind):
  i=round(start*R);n=round(length*R);x=np.arange(n)/R;u=x/length
  w=rng.normal(size=n)
  a=np.convolve(w,np.ones(10)/10,mode='same')
  b=np.convolve(w,np.ones(90)/90,mode='same')
  if kind=='pencil':
   y=(a-b)*(.15+.85*np.sin(2*np.pi*(3*u+.36*np.sin(4*u)))**2)*np.sin(np.pi*u)**.6
  if kind=='paper':
   y=(.42*a+2*b)*np.sin(np.pi*u)**2*(.55+.45*np.cos(23*u**2))
  if kind=='latch':
   y=(.5*a*np.exp(-u*42)+np.sin(2*np.pi*(127*x-45*x*x))*.47*np.exp(-u*10)+.25*np.sin(2*np.pi*315*x)*np.exp(-u*20))*smooth(u*110)
  if kind=='buzz':
   y=(np.sin(2*np.pi*138*x)+.33*np.sin(2*np.pi*276*x))*np.sin(np.pi*u)**1.4
  fx[i:i+n]+=amp*y/max(abs(y))
 for cue in config.get('fx',[]):sound(*cue)
 mix=m+(v+fx)[:,None]
 run('-f','f32le','-ar','48000','-ac','1','-i','-','-af','volume=6.7dB,aresample=192000,alimiter=limit=0.78:attack=4:release=90:level=false:latency=true,aresample=48000','-c:a','pcm_s24le','final/clean.wav',buf=(v+fx).astype('<f4').tobytes())
 run('-f','f32le','-ar','48000','-ac','2','-i','-','-af','volume=6.7dB,aresample=192000,alimiter=limit=0.78:attack=4:release=90:level=false:latency=true,aresample=48000','-c:a','pcm_s24le','final/mix.wav',buf=mix.astype('<f4').tobytes())
 
 
 
 
 
 
 
 