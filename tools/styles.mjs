import {readFileSync, readdirSync, accessSync, writeFileSync} from 'node:fs'
import {startStaticServer,REPO_ROOT} from '../explainer-video/core/render/server.mjs'
import {join} from 'node:path'
const dir=join(REPO_ROOT,'styles')
const profile=JSON.parse(readFileSync(new URL('../Overthinker/profile.json',import.meta.url)))
const categories=['','معرفی محصول و اپلیکیشن','ویدیوهای کوتاه و شمارش معکوس','تکنولوژی و هوش مصنوعی','تحقیق، کلاهبرداری و پرونده‌های جنایی','کسب‌وکار، پول و نقشه‌ها','سازوکار اشیا و برش سه‌بعدی','روان‌شناسی، ذهن و کتاب','جستار سینمایی و هنر تصویر']
const all=readdirSync(dir,{withFileTypes:true}).filter(d=>d.isDirectory()).map(d=>{
 const path=join(dir,d.name)
 const s=JSON.parse(readFileSync(join(path,'style.json')))
 if(s.id!==d.name)throw Error(d.name)
 for(const f of ['STYLE.md','demo/index.html'])accessSync(join(path,f))
 return {...s,group:Number(s.station.slice(0,2))}
}).sort((a,b)=>a.order-b.order)
if(all.length!==132||!all.some(s=>s.id===profile.visual.style))throw Error('Check engine revision and styles')
const [action='',id]=process.argv.slice(2)
if(action==='--demo'){
 const s=all.find(s=>s.id===id)
 if(!s)throw Error('Unknown style. Run node tools/styles.mjs')
 const srv=await startStaticServer()
 const url=srv.baseUrl+'/styles/'+s.id+'/demo/index.html?aspect=9:16'
 console.log(s.titleEn,url)
 process.on('SIGINT',async()=>{await srv.close();process.exit()})
}else if(action==='--catalog'){
 let text='# استایل‌های Explainer Video\n\n۱۳۲ استایل در ۸ گروه. روی نام انگلیسی برای راهنمای طراحی کلیک کنید. برای دیدن دموی عمودی در ریشهٔ مخزن دستور ستون آخر را اجرا و لینک محلی را باز کنید. با Ctrl+C تمام کنید. دمو رنگ‌های اصلی موتور را دارد. انتخاب استایل پیش‌فرض را تغییر نمی‌دهد.\n'
 for(let g=1;g<categories.length;g++){
   text+='\n## '+categories[g]+'\n\n| نام | پیش‌نمایش |\n|---|---|\n'
   for(const s of all.filter(s=>s.group===g)){
     text+='| ['+s.titleEn+'](https://github.com/doorlessai/explainer-video/blob/'+profile.visual.revision+'/styles/'+s.id+'/STYLE.md)'+(s.id===profile.visual.style?' ⭐ پیش‌فرض':'')+' | `node tools/styles.mjs --demo '+s.id+'` |\n'
   }
 }
 writeFileSync(new URL('../STYLES.md',import.meta.url),text)
}else{
 for(const s of all) {
   const line=[categories[s.group],s.id,s.titleEn,s.taglineEn].join(' | ')
   if(line.toLowerCase().includes(action.toLowerCase()))console.log(line)
 }
}
