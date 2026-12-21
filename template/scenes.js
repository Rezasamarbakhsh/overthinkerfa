import {ExplainerStage} from '/core/runtime/stage.js'
await Promise.all([500,700,800,900].map(w=>document.fonts.load(w+' 48px Peyda','سلام')))
const st=new ExplainerStage({id:'ot'+config.id,duration:config.duration,fps:30}),c=st.ctx
const W='#fffefa',D='#313131',R='#E1C9A6',L='#c2c2bf',M='#626261'
const {cos,sin,PI}=Math,tau=PI*2,cl=x=>Math.min(1,Math.max(0,x)),ease=x=>cl(x)**2*(3-2*cl(x)),pop=x=>1-Math.exp(-7*Math.max(x,0))*cos(10*Math.max(x,0))
function g(x,y,r,z,f){if(z<.001)return;c.save();c.translate(x,y);c.rotate(r);c.scale(z,z);f();c.restore()}
function path(d,col=W,w=3,fill,draw=1){if(draw<=0)return;const p=new Path2D(d);if(fill){c.fillStyle=fill;c.fill(p)}c.save();if(draw<1)c.setLineDash([draw*1300,4000]);c.strokeStyle=col;c.lineWidth=w;c.stroke(p);c.restore()}
function line(x,y,a,b,s=W,w=3){path('M'+x+' '+y+'Q'+((x+a)/2+.7)+' '+((y+b)/2+1)+' '+a+' '+b,s,w)}
function circle(x,y,r,h,col=W,w=3,fill,frac=1,angle=0){c.beginPath();c.ellipse(x,y,r,h,angle,-PI/2,-PI/2+tau*cl(frac));if(fill){c.fillStyle=fill;c.fill()}c.lineWidth=w;c.strokeStyle=col;c.stroke()}
function dot(x,y,r,col){circle(x,y,r,r,col,1,col)}
let seed=1123
function rand(){return (seed=seed*16807%2147483647)/2147483647}
const tile=document.createElement('canvas');tile.width=tile.height=360;const ctx=tile.getContext('2d')
for(let i=0;i<72000;i++){ctx.fillStyle=rand()<.52?'#fffbd71c':'#12111726';ctx.fillRect(rand()*360,rand()*360,1,1)}
const grain=c.createPattern(tile,'repeat')
function sparks(x,y,angle,u,col=R){for(let i=-1;i<=1;i++)g(x,y,angle+i*.55,1,()=>line(0,-6,0,-6-(i?15:31)*u,col,4))}
function bubble(x,y,z,flip,col,what,t){
 g(x,y,0,z,()=>{
 c.scale(flip,1)
 path('M-51 -40Q-11 -44 43 -40Q66 -40 65 -17L66 8Q66 36 42 36L40 55L17 36L-41 37Q-68 37 -66 12L-66 -21Q-66 -38 -51 -40Z',col,4,D)
 if(what==='dots')for(let j=-1;j<2;j++)dot(j*23,-2+5*sin(6*t+j*1.6),5,col)
 if(what==='check')c.scale(flip,1)
 if(what==='check')for(let j=0;j<2;j++)path('M'+(-37+j*21)+' 0l17 15 33 -34',col,5)
 if(what==='pause'){line(-9,-16,-9,12,col,6);line(9,-16,9,12,col,6)}
 })}
function thread(x,y,z,t,f){
 g(x,y,0,z,()=>{
 c.beginPath()
 for(let n=0;n<=440;n++){const m=n/440,a=m*tau*5,b=Math.sin(PI*m)*f
 c.lineTo((m-.5)*318+86*b*sin(a+.45*sin(t*3)),b*(66*cos(a*1.33)+33*sin(a*1.7+t)))}
 c.strokeStyle=R;c.lineWidth=3.6;c.stroke()})}
function phone(t,q){
 g(270,368,-.09+.11*ease(q*.7),.94+.08*ease(q),()=>{
 const f='M-81 -177Q0 -180 82 -176Q110 -176 110 -148L108 155Q106 181 78 181L-79 180Q-109 179 -109 153L-111 -151Q-110 -175 -81 -177Z'
 g(6,5,0,1,()=>path(f,L,2,D));path(f,W,4,D)
 line(-22,-158,21,-158);dot(36,-158,3,W)
 line(-96,-126,96,-126,L,1.8);line(-26,161,26,161,W,4)
 for(let j=0;j<3;j++){line(-74+j*9,-96,-61+j*9,-108,M,1.6)}
 for(let i=0;i<3;i++){for(let j=0;j<7;j++)line(-76+j*23,86+i*16,-65+j*23,86+i*16,L,3)}
 path('M-79 59Q-86 57 -85 44Q-85 28 -72 27H55Q83 24 83 45Q83 61 67 60Z',L,2)
 path('M52 43L72 34L64 54L60 46Z',R,2,R)
 })
}
function clock(t,q){
 const f=ease(q/2.42)
 g(270,368,.016*sin(t*3),.92+.08*f,()=>{
 circle(0,0,165,163,L,1.5);circle(0,0,158,158,W,4,D)
 for(let i=0;i<60;i++)g(0,0,i*tau/60,1,()=>line(0,-144,0,i%5?-138:-128,i%5?L:W,i%5?1.4:3))
 circle(0,0,177,177,R,6,null,f)
 for(let [r,len,w,col] of [[(2+14/60)*PI/6,70,6,W],[(14+f)*PI/30,110,4,W],[f*tau,135,3,R]])g(0,0,r,1,()=>line(0,12,0,-len,col,w))
 dot(0,0,9,R)
 })
}
function cup(x,y,z,t){
 g(x,y,0,z,()=>{
 path('M47 -15C117 -50 84 32 41 25',W,4)
 path('M-50 -26Q-48 38 -34 44Q1 55 38 44L51 -26',W,4,D)
 circle(0,-26,51,13,W,3,D);circle(0,-22,41,7,M,1,M)
 for(let j=0;j<2;j++)path('M'+(-17+j*26)+' -54q'+(15*sin(t*3+j))+' -18 1 -37t1 -32',L,2)
 for(let j=0;j<4;j++)line(-37+j*9,8,-33+j*9,30,L,1.5)
 })}
function memory(t,q){
 g(270,367,.02*sin(t*2),.9+.08*q,()=>{
 circle(0,60,205,51,W,3,D)
 path('M-205 60L-202 78Q-156 148 132 115Q207 101 205 60M-142 119L-149 188H-136L-120 124M133 117L146 189H158L155 110',W,3)
 cup(-102,1,.91,t);cup(72,20,.85,t+.6)
 bubble(-90,-145,pop(q*3+.4),1,W,'dots',t)
 bubble(100,-153,pop((q-.32)*3),-1,R,'pause',t)
 if(q>.85)sparks(163,-185,.65,pop((q-.85)*3))
 })
}
function door(q){
 g(278,378,0,1,()=>{
 path('M-204 146H204M-108 145L-109 -163L91 -164L96 145',W,3.8)
 const u=1-ease((q-.35)/1.57),x=82-u*134
 path('M-97 142V-151H80L85 142Z',W,3,W)
 path('M-97 143L-98 -152L'+x+' '+(-151-42*u)+'L'+x+' '+(142+52*u)+'Z',W,3,D)
 for(let i=0;i<5;i++)line(-87+i*6,110-7*i,-84+i*6,127-6*i,M,1.7)
 dot(x-17,9,6,R)
 path('M-181 173H-64M104 165H173M123 186H198',L,1.5)
 if(q>1.8)sparks(104,0,PI/2,pop((q-1.8)*4))
 })
}
function pencil(x,y,r){
 g(x,y,r,1,()=>{
 path('M0 0L-12 -37L-11 -168Q0 -182 12 -168L12 -37Z',W,3,D)
 path('M0 0L-5 -14H5Z',R,2,R);line(-11,-37,11,-37);line(-10,-149,11,-149);line(-2,-41,-2,-143,L,2)
 path('M-9 -154L-8 -166Q0 -174 9 -166V-154Z',R,2,R)
 })}
c.fillStyle=D;c.fillRect(0,0,540,960);c.lineCap=c.lineJoin='round'
function txt(s,y,n,col=W,x=270){c.font='800 '+n+'px Peyda';c.fillStyle=col;c.textAlign='center';c.direction=s.includes('×')?'ltr':'rtl';c.fillText(s,x,y,460)}
function plate(x,y,r,col){g(x,y,0,r,()=>{circle(0,0,65,64,col,4,D);circle(0,0,49,48,col,2);line(85,-24,85,57,col,4);circle(85,-40,9,16,col,3,D);path('M-87 -56v25q9 13 18 0v-25M-78 -55V56',col,3)})}
function table(child){circle(270,390,220,168,L,3);plate(174,336,.72,W);plate(364,336,.72,W);plate(270,475,child?.55:.88,R);cup(270,301,.32,1);if(child){line(165,468,120,501,R,7);line(136,482,124,469,W,4);dot(117,504,4,W)}}
function pot(){path('M124 361L143 473Q153 522 270 521T399 473L416 361M126 386Q47 350 77 400L132 432M412 387Q500 352 460 409L405 431',W,5,D);circle(270,361,146,38,W,4,D);circle(270,366,125,24,R,3);for(let j=0;j<21;j++)dot(270+104*cos(j*2.7),365+15*sin(j*3),3,R);for(let j=-1;j<2;j++)g(270+j*46,299,0,1,()=>path('M0 0C45 -46 -38 -57 0 -107',j?W:R,4));for(let j=0;j<6;j++)line(158+j*9,445,166+j*9,478,M,2)}
function tag(y,s,col){g(270,y,0,1,()=>path('M-148 -51Q-190 -51 -187 -12L-186 14Q-188 53 -147 52L100 52L136 76L132 51Q188 54 187 15L186 -15Q187 -52 145 -51Z',col,4,D));txt(s,y+12,32,col)}

function panel(s,t,q,p){
c.save();const {id,n}=s,B='#222220',F='#494947',fa=x=>String(x).replace(/\d/g,d=>'۰۱۲۳۴۵۶۷۸۹'[d])
c.fillStyle=D;c.fillRect(0,0,540,960);c.lineJoin=c.lineCap='round'
let u=ease(q/.55),h=pop(q/1.1),mic=levels[Math.round(t*30)]||0
let zoom=['why','pause'].includes(id)?1:1+.04*ease(p)
c.translate(270,374);c.scale(zoom,zoom);c.translate(-270,-374)
function box(x,y,w,h,k=W,b=B,r=7,l=3){c.beginPath();c.roundRect(x,y,w,h,r);c.fillStyle=b;c.fill();c.strokeStyle=k;c.lineWidth=l;c.stroke()}
function label(v,x,y,h=35,k=R,w=410){c.textAlign='center';c.direction='rtl';c.fillStyle=k;c.font='800 '+h+'px Peyda';c.fillText(v,x,y,w)}
function man(x,y,z,m=''){g(x,y+3*sin(t*3+x),.024*sin(t*3)+(m==='ask'?-.1*u:0),z,()=>{
path('M-97 104Q-77 38 -18 44H19Q81 40 97 104Z',W,3,F)
path('M-40 50L-16 82L0 63L16 82L40 50M0 64V101',W,3)
circle(-56,0,12,16,W,3,B);circle(56,0,12,16,W,3,B)
circle(0,-5,57,65,W,3,B)
path('M-55 -4Q-78 -33 -48 -58L-60 -78L-17 -69Q-5 -90 23 -73Q83 -66 54 -4L39 -36Q3 -15 -36 -30Z',W,3,W)
for(let j of [-1,1]){circle(j*23,0,18,16,R,3);if(m==='sleep'||Math.abs(sin(t*1.26+x))<.085)line(j*23-6,1,j*23+6,1,W,3);else dot(j*23+(m==='ask'?6:3*sin(t*2.7)),1,4,W);line(j*30,-23,j*14,m==='why'?-30:-22,W,3)}
line(-5,-1,5,-1,R,3)
if(['easy','magic','afford','need','why'].includes(id)&&mic>.13)circle(0,29,10,2+mic*7,W,2,W);else if(m==='easy'||m==='magic')path('M-13 25Q0 41 16 24',W,3)
else if(m==='why')circle(0,30,6,7,W,2)
else line(-10,30,9,29,W,3)
})}
function speech(v,x=270,y=235,z=1){g(x,y+17*(1-u),0,z*h,()=>{path('M-117 -44H117Q145 -44 145 -20V19Q145 43 117 43H-44L-65 66V43H-117Q-145 43 -145 16V-21Q-145 -44 -117 -44Z',R,3,B);label(v,0,12,34,R,256)})}
function bag(x,y,z){g(x,y+29*(1-h),-.09+.046*sin(t*4),z,()=>{box(-108,-68,202,130,W,F,17);path('M-101 -61L73 -96V-61Z',W,3,B);box(28,-21,78,43,R,B,10);dot(49,0,5,R);if(id==='hole')circle(-29,50,37,35,M,3,D)})}
function bill(x,y,z,a){g(x-(id==='future'?110:0)*(1-u),y+90*(1-u)+6*sin(q*5),a+.22*(1-u),z*h,()=>{box(-93,-46,186,92,R,D);box(-82,-35,164,70,R,B,4,2);circle(0,0,29,29,R,2);label('۱',0,13,39);for(let i of [-65,65])dot(i,0,6,R)})}
function calendar(x,y,z,v){let a=id==='past'?ease((q-(378-x)/340)/.58):u;g(x+35*(1-a),y,-.32*(1-a),z*(.09+.91*a),()=>{box(-112,-106,224,208,W,F,14);box(-112,-60,224,162,W,B,9);for(let j of [-74,74])line(j,-122,j,-86,R,9);label(v,0,24,34,R,196);for(let j=-3;j<=3;j++)dot(j*25,67,4,L)})}
function watch(x,y,z,h,m,alarm=false){
let tick=id==='reverse'?-100*q:id==='work'?480*(ease(p)-1):id==='timer'||id==='replay'?6*(ease(p)-1):0
m+=tick;g(x,y,alarm?.09*sin(36*q)*(1-p):0,z,()=>{if(alarm){for(let j of [-1,1]){line(j*49,80,j*67,112,W,9);g(j*76,-82,j*.68,1,()=>path('M-36 0Q0 -62 36 0Z',R,4,R))}}
circle(0,0,107,107,W,4,B);for(let j=0;j<12;j++)g(0,0,j*PI/6,1,()=>line(0,-96,0,-85,L,3))
g(0,0,h*PI/6+m*PI/360,1,()=>line(0,0,0,-53,W,7));g(0,0,m*PI/30,1,()=>line(0,0,0,-79,R,5));dot(0,0,8,R)})}
function mobile(empty){box(160,166,220,389,W,B,29,5);line(247,188,293,188,L,5);line(240,535,300,535,L,4);c.save();c.translate(0,-95*(1-h));box(121,276,298,145,R,D,14);label(empty?'موجودی':'واریز حقوق',270,329,32,W);if(empty)label('۰ تومان',270,393,47);else{bill(263,374,.39,0);label('+',324,389,39)}c.restore()}
function paper(x,y,z,a,v){let show=ease((q-(id==='names'&&x>270?.88:0))/.49);g(x,y+88*(1-show),a-.24*(1-show),z*(.05+.95*show),()=>{box(-91,-120,182,240,W,B,1);for(let j=-3;j<=3;j++)dot(j*23,-105,4,L);label(v,0,-46,37,R,160);for(let j=0;j<5;j++)line(-68,10+j*19,67-(j%2)*30,10+j*19,L,2);line(-66,-20,66,-20,R,2)})}
function parcel(x,y,z){let a=id==='pile'?pop(q-(x>340?.36:x>230?.73:0)):h;g(x,y+28*(1-a),0,z*(.1+.9*a),()=>{path('M-90 -42L-5 -84L90 -43L90 57L-4 98L-90 53Z',W,3,F);path('M-90 -42L-4 0L90 -43M-4 0V98',W,3);path('M-59 -57L32 -16V20L52 10V-25L-39 -68Z',R,2,R);line(-68,14,-27,34,L,3);line(-68,27,-27,47,L,3)})}
function price(x,y,z,v){let a=id==='split'?ease((q-(x>270?.22:0)-(y>350?.49:0))/.6):u;g(270+(x-270)*a,350+(y-350)*a,-.09+.16*(1-a)+.024*sin(q*4),z*(.47+.53*a),()=>{path('M-144 0L-104 -55H145V55H-104Z',R,4,B);circle(-103,0,7,7,R,3);path('M-103 0Q-194 -18 -130 -68',L,2);label(v,17,14,39,R,222)})}
function desk(){man(236,378,1.26);line(63,511,477,511,W,4);for(let i of [87,453])line(i,511,i,555,L,5)
if(id==='still'){box(258,488,97,19,R,B,6);for(let x of [145,397])circle(x,490,28,18,W,3,F)}
else{path('M258 505L281 399H435L413 505Z',W,3,B);circle(349,451,10,10,R,2,R);line(204,505,413,505,R,5)}}
function badge(x,y,z,title){g(x,y+18*(1-u),.045*sin(t*4)*(1-p),z,()=>{c.scale(id==='badge'?Math.max(.055,Math.abs(cos(PI*u))):id==='you'?.13+.87*u:1,1);path('M-62 -213L0 -103L62 -213',R,12);box(-170,-108,340,235,W,B,16);box(-32,-121,64,24,R,F);box(-140,-55,97,111,L,D);if(title==='؟')label('؟',-91,22,60);else man(-91,-5,.49);label('کارفرما',64,-32,23,L,145);if(id==='boss'){label('اسنپ‌پی',61,12,32,R);label('دیجی‌پی',61,53,32,R)}else label(title,60,37,51,R);line(-140,85,139,85,M,3)})}
function car(x,y,z,k){g(x+18*(ease(p)-.5)+5*sin(y+q*4),y,0,z,()=>{path('M-78 20V-11L-51 -19L-30 -54H28L56 -19L79 -9V20Z',k,3,B);path('M-38 -19L-23 -45H19L40 -19ZM0 -45V-19',k,2);for(let j of [-49,49])circle(j,20,14,14,k,3,D)})} 
switch(id){
case 'clock':clock(t,q);break
case 'memory':memory(t,q);break
case 'phone':phone(t,q);bubble(276,339,pop(q*2),1,R,'dots',t);break
default:throw Error('Unknown scene '+id)
}
c.restore()}
const {shots,levels}=config
st.start(t=>{
if(location.search.includes('cover=1')){
 const k=st.H/960
 c.save();c.scale(k,k);c.fillStyle=D;c.fillRect(0,0,540,960)
 g(270,544,0,.88,()=>{c.translate(-270,-368);clock(1.2,2)})
 c.fillStyle=grain;c.fillRect(0,0,540,960)
 c.textAlign='center'
 config.cover.forEach((txt,j)=>{c.direction='rtl';c.font='900 53px Peyda';c.fillStyle=j?R:W;c.fillText(txt,270,j?323:257,j?341:348)})
 c.font='500 18px Peyda';c.fillStyle=L;c.direction='ltr';c.fillText('@overthinkerfa',270,827)
 c.restore();return
}
let s=shots.findLast(a=>a.start<=t)||shots[0],q=t-s.start,p=cl(q/(s.end-s.start)),k=st.H/960,x=st.W/2
c.fillStyle=D;c.fillRect(0,0,st.W,st.H)
c.save();c.translate(x,0);c.scale(k,k);c.translate(-270,0)
panel(s,t,q,p)
c.fillStyle=grain;c.fillRect(-700,0,1940,960);c.restore()
let a=s.captions.findLast(a=>a.start<=t)||s.captions[0]
a.rows.forEach((v,j)=>{
let u=a.start===0?1:ease((t-a.start+.06-j*.06)/.15)
if(u<=0)return
c.direction='rtl';st.drawText(v,x,k*((a.rows.length===1?671:641)+60*j+8*(1-u)),{family:'Peyda',size:k*(j?44:39),weight:j?800:700,align:'center',color:j||s.accent?R:W,maxWidth:410*k,alpha:u})})
c.direction='ltr';st.drawText('@overthinkerfa',x,807*k,{family:'Peyda',size:18*k,weight:500,align:'center',color:L})
})