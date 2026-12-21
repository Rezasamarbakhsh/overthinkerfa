"""Offline, read-only handoff check. Run from any folder."""
import hashlib, json, os, shutil, sqlite3, subprocess, sys
from pathlib import Path
root=Path(__file__).resolve().parents[1]
p=root/'Overthinker'
os.chdir(root)
def load(path):return json.loads(path.read_text(encoding='utf-8-sig'))
def require(value,msg):
    if not value:raise SystemExit(str(msg))
def media(f,sha=None):
    require(f.is_file() and f.stat().st_size>150, f'Missing file or LFS pointer: {f}. Run git lfs pull')
    if sha:require(hashlib.sha256(f.read_bytes()).hexdigest()==sha.lower(),f'Hash mismatch: {f}')
profile=load(p/'profile.json')
media(root/'Hans-Zimmer-Time-128.mp3',profile['mix']['music']['sha256'])
for weight in ['Medium','Bold','ExtraBold','Black']:media(root/'Peyda'/('Peyda-'+weight+'.ttf'))
engine=root/'explainer-video'
require((engine/'skills/explainer-video/SKILL.md').exists(),'git submodule update --init --recursive')
require(subprocess.check_output(['git','-C',str(engine),'rev-parse','HEAD'],text=True).strip()==profile['visual']['revision'],'Engine revision mismatch')
require((engine/'node_modules/playwright-core/package.json').exists(),'Run npm ci in explainer-video')
import numpy, PIL
subprocess.run(['node','-v'],check=True)
ff=os.getenv('FFMPEG') or shutil.which('ffmpeg') or str(Path.home()/'.cache/motionfactory-ffmpeg/ffmpeg.exe')
subprocess.run([ff,'-version'],check=True,stdout=subprocess.DEVNULL)
print('OK',ff)
