// Render an existing episode without touching the approved deliverables.
import {startStaticServer,REPO_ROOT} from '../explainer-video/core/render/server.mjs'
import {resolveTargetUrl,launchHeadlessBrowser} from '../explainer-video/core/render/browser.mjs'
import {spawn} from 'node:child_process'
import {once} from 'node:events'
import {existsSync} from 'node:fs'
import {homedir} from 'node:os'
import {fileURLToPath} from 'node:url'
const [id='000',count='15',start='0',file='preview.mp4']=process.argv.slice(2)
const frames=Number(count), offset=Number(start)
if(!/^\d{3}$/.test(id)||!Number.isSafeInteger(frames)||frames<1||!Number.isFinite(offset)||offset<0||!file.endsWith('.mp4')) throw Error('Expected episode frames startSeconds output.mp4')
process.chdir(fileURLToPath(new URL('../Overthinker/'+id+'/',import.meta.url)))
if(existsSync(file))throw Error('Output already exists: '+file)
const cached=homedir()+'/.cache/motionfactory-ffmpeg/ffmpeg.exe'
const bin=process.env.FFMPEG||(existsSync(cached)?cached:'ffmpeg')
const r=resolveTargetUrl('final/index.html','',REPO_ROOT)
const srv=await startStaticServer({rootDir:REPO_ROOT,extraMount:r.extraMount})
let browser,ff
try {
 browser=await launchHeadlessBrowser()
 const p=await browser.newPage({viewport:{width:1080,height:1920}})
 p.on('pageerror',console.error)
 const url=srv.baseUrl+r.urlPath+'?aspect=9:16&capture=1'
 await p.goto(url+'&cover=1')
 await p.waitForFunction(()=>window.READY)
 await p.evaluate(()=>window.seekTo(0))
 await p.locator('canvas').first().screenshot({path:'final/cover.png'})
 await p.goto(url)
 await p.waitForFunction(()=>window.READY)
 await p.evaluate(()=>document.fonts.ready.then(()=>true))
 ff=spawn(bin,['-n','-v','error','-f','image2pipe','-framerate','30','-vcodec','mjpeg','-i','pipe:0','-vf','scale=1080:1920:in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p','-colorspace','bt709','-color_trc','bt709','-color_primaries','bt709','-c:v','libx264','-preset','veryfast','-crf','15',file],{stdio:['pipe','inherit','inherit']})
 const done=once(ff,'close')
 await once(ff,'spawn')
 for(let i=0;i<frames;i++){
   const jpeg=await p.evaluate(t=>{window.seekTo(t);return document.querySelector('canvas').toDataURL('image/jpeg',.955).split(',')[1]},offset+i/30)
   await new Promise((ok,fail)=>ff.stdin.write(Buffer.from(jpeg,'base64'),err=>err?fail(err):ok()))
 }
 ff.stdin.end()
 if((await done)[0])throw Error('FFmpeg failed')
 console.log('Rendered',frames,'frames in',process.cwd(),file)
}finally{ff?.kill();await browser?.close();await srv.close()}
