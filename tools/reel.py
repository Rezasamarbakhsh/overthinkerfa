import os,sys,shutil,json,base64,subprocess,hashlib
from pathlib import Path
import numpy as np
import mix
root=Path(__file__).resolve().parents[1]
mode,id=sys.argv[1:3]
if not (len(id)==3 and id.isascii() and id.isdigit()):sys.exit('Expected 3 digits')
ep=root/'Overthinker'/id
if mode=='init':
    shutil.copytree(root/'template',ep)
    (ep/'episode.json').write_text(json.dumps(dict(episode=id,idea=None,stage='draft')),encoding='utf8')
    sys.exit(0)
os.chdir(ep)
ff=os.getenv('FFMPEG') or shutil.which('ffmpeg') or str(Path.home()/'.cache/motionfactory-ffmpeg/ffmpeg.exe')
def run(*args):
    return subprocess.run([ff,'-v','error','-n',*args],check=True,stdout=subprocess.PIPE).stdout
def file(name):return Path(name).read_text(encoding='utf-8-sig')
config=json.loads(file('plan.json'))
d=config['duration']
frames=round(d*30)
if d<=0 or abs(frames-30*d)>1e-6 or frames%3:sys.exit('Duration must be positive in steps of 0.1s')
shots=config['shots']
if not shots or shots[0]['start']!=0 or len(config['cover'])!=2:sys.exit('Start at 0, two cover lines')
for i,s in enumerate(shots):
    s['end']=shots[i+1]['start'] if i+1<len(shots) else d
    if s['end']<=s['start'] or not 1<=len(s['rows'])<=2 or any(ch in ''.join(s['rows']) for ch in ',،'):sys.exit('Check shot '+str(i))
    s.update(n=i+1,captions=[dict(start=s['start'],rows=s['rows'])])
config.update(id=id,levels=[])
out=Path('final')
out.mkdir(exist_ok=True)
if mode=='preview':
    if not Path('voice.wav').exists():
        if id!='000':sys.exit('Provide approved voice.wav')
        run('-f','lavfi','-i','anullsrc=r=48000:cl=mono','-t',str(d),'voice.wav')
    profile=json.loads(file(root/'Overthinker/profile.json'))
    if hashlib.sha256((root/'Hans-Zimmer-Time-128.mp3').read_bytes()).hexdigest()!=profile['mix']['music']['sha256']:sys.exit('Music mismatch')
    pcm=np.frombuffer(run('-i','voice.wav','-ar','6000','-ac','1','-f','s16le','-'),'<i2').astype(float)
    if len(pcm)>round(d*6000):sys.exit('Voice longer than plan')
    config['levels']=[round(min(1.,float(np.sqrt(np.mean(pcm[i:i+200]**2))/5000)),2) for i in range(0,len(pcm),200)]
    mix.create(config,ff)
    css=''
    for w,name in [(500,'Medium'),(700,'Bold'),(800,'ExtraBold'),(900,'Black')]:
        data=base64.b64encode((root/'Peyda'/('Peyda-'+name+'.ttf')).read_bytes()).decode()
        css+='@font-face{font-family:Peyda;font-weight:%d;src:url(data:font/ttf;base64,%s)}'%(w,data)
    (out/'index.html').write_text('<!doctype html><meta charset="utf-8"><style>'+css+'</style><script type="module">const config='+json.dumps(config).replace('<','\\u003c')+';\n'+file('scenes.js')+'</script>',encoding='utf8')
    film=out/'film.mp4'
    if film.exists():film.unlink()
    subprocess.run(['node',root/'tools/render.mjs',id,str(frames),'0',str(film)],check=True)
    for track in ['mix','clean']:
        subprocess.run([ff,'-v','error','-y','-i',film,'-i',out/(track+'.wav'),'-c:v','copy','-c:a','aac','-b:a','320k','-movflags','+faststart',out/('preview-'+track+'.mp4')],check=True)
elif mode=='post' and '--cover-approved' in sys.argv:
    for track,suffix in [('mix','Time'),('clean','NoMusic')]:
        run('-loop','1','-framerate','30','-t','0.2','-i','final/cover.png','-i','final/film.mp4','-i','final/'+track+'.wav','-filter_complex','[0:v]setsar=1,format=yuv420p[a];[1:v]setsar=1[b];[a][b]concat=n=2:v=1:a=0[v];[2:a]adelay=200:all=1[s]','-map','[v]','-map','[s]','-r','30','-c:v','libx264','-crf','15','-pix_fmt','yuv420p','-c:a','aac','-b:a','320k','-movflags','+faststart',f'Overthinker-{id}-Post-{suffix}.mp4')
else:sys.exit('Use init, preview, or post --cover-approved after approval')
