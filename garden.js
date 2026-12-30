const canvas=document.getElementById('garden')
let motion=true
;(()=>{
const ctx=canvas.getContext('2d'),sin=Math.sin,cos=Math.cos,pi=Math.PI
let seed=777
function rand(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
function tint(c,f=1){let v=parseInt(c,16),k=n=>Math.min(255,Math.round((n&255)*f));return (255<<24)|(k(v)<<16)|(k(v>>8)<<8)|k(v>>16)}
let cloud=[],layer=0
function dot(x,y,z,c,f=1){cloud.push(x,y,z,tint(c,f),layer)}
function box(x,y,z,a,b,d,c){
 for(let i=0;i<a;i++)for(let j=0;j<b;j++)for(let k=0;k<d;k++){
 if(i&&j&&k&&i<a-1&&j<b-1&&k<d-1)continue
 dot(x+i,y+j,z+k,c,j===b-1?1.12:i===a-1?.72:i===0?.96:.88)
 }}
function ball(x,y,z,a,b,d,c,r=.06,floor=-Infinity){
 for(let i=-a;i<=a;i++)for(let k=-d;k<=d;k++){
 let h=1-(i/a)**2-(k/d)**2;if(h<0)continue
 let u=Math.sqrt(h)*b,m=Math.sqrt(Math.max(0,1-((Math.abs(i)+1)/a)**2-((Math.abs(k)+1)/d)**2))*b
 for(let j=u;j>=m-.5;j--)for(let l of [-1,1]){
 const shade=.84+.22*j*l/b-.14*i/a+r*(rand()-.5)
 if(y+j*l>=floor)dot(x+i,y+j*l,z+k,c,shade)
 }
 }}
// Rounded square lacquer basin with a flared cornice and raised corner feet
function edge(x,z){
 let a=Math.abs(x)-77,b=Math.abs(z)-66
 return Math.min(0,Math.max(a,b))+Math.hypot(Math.max(a,0),Math.max(b,0))
}
layer=9
for(let x of [-65,65])for(let z of [-55,55]){
 box(x-9,-35,z-8,19,10,17,'252635')
 box(x-10,-34,z-9,21,2,19,'a34130')
 box(x-11,-30,z-10,23,3,21,'483136')
}
for(let x=-87;x<=87;x++)for(let z=-76;z<=76;z++){
 layer=9
 let d=edge(x,z);if(d>10)continue
 // Recessed underside with a gilt border, a flowering twig and a maker's mark.
 if(d<=1){
 let line=Math.max(Math.abs(x)-68,Math.abs(z)-57)
 let base=line===0||line===-3?'bf9257':line>0?'35272e':'163e40'
 dot(x,-27,z,base,.97+.09*Math.cos(z*.053)-x*.001)
 }
 if(d>=-2){
 let f=.95-.12*x/87+.05*z/76
 for(let y=-27;y<=2;y++){
 let radius=y>=0?10:y>=-3?9:y>=-5?6:y<-24?1:2+.16*(y+24)
 if(d<=radius&&d>radius-1.5){
 let color=y===2?'425657':y===1?'202934':y===0?'edbc72':y>=-3?'bf402d':y>=-6?'202731':y===-7||y===-23?'e5b56e':y<-23?'35262e':'225452'
 dot(x,y,z,color,f+(y+20)*.003)
 }}
 if(d>=3)dot(x,2,z,d<4?'c58f57':'374949',f)
 if(d>0&&d<=9)dot(x,-3,z,'52292a',f)
 }
 if(d>3)continue
 layer=0
 if(pond(x,z))dot(x,0,z,rand()<.04?'a6edcf':'389f9a',.97+.15*sin(z*.4)+rand()*.1)
 else{
 let h=2+Math.round(1.3*sin(x/9)*cos(z/8))
 for(let j=0;j<=h;j++)dot(x,j,z,j<h?'476950':'8eb85d',.86+.26*rand()-.13*sin(z/7+x/12))
 }
}
layer=9
function gilt(x,z,color='ddae66'){dot(x,-28,z,color)}
function twig(points){
 for(let k=1;k<points.length;k++){
 let [x,z]=points[k-1],[u,v]=points[k]
 for(let i=0;i<=50;i++)gilt(x+(u-x)*i/50,z+(v-z)*i/50)
 }}
twig([[-62,-39],[-41,-23],[-29,-19],[-18,-8],[-1,-2],[14,13],[31,21],[44,36]])
twig([[-40,-23],[-24,-21],[-7,-25],[18,-22],[29,-26]])
twig([[-18,-8],[-24,9],[-21,18],[-24,31]])
twig([[14,13],[32,10],[44,15],[57,14]])
twig([[-1,-2],[0,17],[9,31]])
function flower(x,z,r,ink){
 for(let i=0;i<5;i++){
 let a=i*2*pi/5+.35
 for(let u=1;u<=r;u++)for(let j=-r;j<=r;j++){
 if(((u/r-.57)/.47)**2+(j/r/.31)**2<1 && !(u>r*.82&&Math.abs(j)<1))
 gilt(x+u*cos(a)-j*sin(a),z+u*sin(a)+j*cos(a),ink)
 }}
 for(let a=0;a<6.29;a+=.2)dot(x+cos(a)*2,-29,z+sin(a)*2,'ffe5a4')
}
for(let [x,z,r] of [[-22,28,12],[-29,12,7],[-4,-24,12],[9,-31,6],[12,13,14],[39,12,8],[46,36,6],[-39,-24,9]])flower(x,z,r,r>8?'eda39b':'f4cf88')
for(let i=-9;i<=9;i++)for(let j=-9;j<=9;j++)gilt(49+i,-35+j,Math.max(Math.abs(i),Math.abs(j))===8?'ffbf77':'ad412e')
for(let i=-5;i<=5;i++){dot(49,-30,-35+i,"ffda87");dot(49+i,-30,-33,"ffda87");if(i)dot(49+i,-30,-33-Math.abs(i),"ffda87")}
function pond(x,z){return ((x-19)/44)**2+((z-22+6*sin(x/11))/30)**2<1}
// A small five-petal brass inlay on each side
for(let sign of [-1,1])for(let axis of [0,1]){
 function inlay(a,b){let c=sign*((axis?77:66)+4.5+.16*b);dot(axis?c:a,b-15,axis?a:c,'ffd489')}
 for(let t=0;t<6.29;t+=.06)inlay(6.6*cos(t),6.6*sin(t))
 for(let j=0;j<5;j++)for(let t=0;t<6.28;t+=.22)inlay(3.3*sin(j*1.257)+1.3*cos(t),3.3*cos(j*1.257)+1.3*sin(t))
 inlay(0,0)
}
layer=0
for(let i=0;i<96;i++){
 let x=i<48?i%24*6.45-74:i<72?-73:73,z=i<48?(i<24?-62:62):i%24*5.4-62
 if(z>57&&x<-20&&x>-52)continue
 ball(x,3,z,4+Math.floor(rand()*4),1.8+rand()*4,5,i%7?'618446':'69756f',.18)
}
// Stone approach, vermilion gate and dark upswept lintel
for(let i=0;i<5;i++)box(-45+i,4,61-i*6,16,1,5,'bcb6a1')
for(let x of [-48,-24]){
 box(x-3,3,48,7,4,7,'5a565b')
 box(x-2,7,49,5,5,5,'333240')
 box(x-2,12,49,5,22,5,'d64d2f')
 box(x-3,33,48,7,2,7,'532b32')
}
box(-54,27,50,37,3,3,'ca4227')
box(-37,29,50,3,6,3,'ab3926')
for(let i=-23;i<=23;i++){
 let up=Math.round(3*(i/23)**4)
 box(-36+i,35+up,49,1,2,5,'df5634')
 box(-36+i,37+up,48,1,2,7,'2a2935')
}
for(let [x,z,r] of [[-60,-38,11],[-48,-42,7],[56,40,7],[64,34,10],[63,-43,9],[-62,27,6]]){
 ball(x,4,z,r,r*1.4,r,'667378',.18);ball(x-3,4,z+6,r,5,r,'4e723e')
}
for(let i=0;i<10;i++)ball(-34+i*6,4,34-i*5,5,1.6,4,'c4b69a')
for(let [x,z] of [[-45,0],[-38,-5],[51,29],[58,20],[-49,17],[11,46]])ball(x,4,z,7,3+rand()*7,6,'637378',.18)
for(let i=0;i<260;i++){let x=rand()*134-67,z=rand()*98-49;if(!pond(x,z)&&x*x+z*z*1.68<4700)dot(x,4,z,rand()<.65?'ffb1b6':'ffdd86')}
layer=8
// Timber pavilion with continuous windows and projecting eaves
box(6,5,-36,48,3,30,'9a5946')
for(let x=10;x<52;x+=9)for(let z of [-30,-13])box(x,1,z,2,6,2,'3d3036')
box(10,8,-34,40,15,22,'ffbb79')
for(let x=10;x<=50;x+=5)box(x,8,-35,1,16,25,'482b32')
for(let z=-34;z<-10;z+=4)box(9,8,z,43,16,1,'633741')
for(let z of [-36,-10])box(8,19,z,44,1,1,'512935')
box(4,23,-39,53,2,33,'713e47');box(3,25,-40,55,2,35,'322f3d');box(8,27,-37,44,1,29,'525060')
for(let i=0;i<7;i++)box(11+6*i,28,-37,1,1,29,'676170')
for(let i=0;i<5;i++)box(17-i,7-i,-6+i*2,16+i*2,1,2,'bb7651')
layer=1
// Stone lantern
box(52,3,2,10,3,10,'646378');box(55,6,5,4,10,4,'656677');box(52,15,2,10,2,10,'484452')
box(53,17,3,8,7,8,'ffdf77')
for(let x of [52,61])for(let z of [2,11])box(x,17,z,1,7,1,'533845')
for(let i=0;i<6;i++)box(49+i,24+i,-1+i,16-i*2,1,16-i*2,'444457')
ball(57,31,7,2,3,2,'ffd179')
layer=2
function limb(points){
 for(let i=1;i<points.length;i++){
 let a=points[i-1],b=points[i],n=Math.ceil(Math.hypot(...b.slice(0,3).map((q,j)=>q-a[j])))
 for(let k=0;k<=n;k+=1.3){
 let [x,y,z,r]=a.map((q,j)=>q+(b[j]-q)*k/n)
 for(let u=0;u<6.29;u+=.7/r)dot(x+r*sin(u),y,z+r*cos(u),'693b46',.91-.3*sin(u)+.17*sin(7*u)+rand()*.1)
 if(k%3<1.3)ball(x,y,z,Math.ceil(r*.84),1,Math.ceil(r*.84),'673b43')
 }}}
limb([[-29,2,0,13],[-18,21,1,8],[-18,29,0,7],[-35,43,-2,6],[-32,51,-2,5],[-16,66,-5,4],[-12,83,-4,2]])
for(let [x,y,z,a] of [[-53,50,13,20],[-50,65,-11,20],[-14,60,19,17],[9,68,2,18],[-24,77,-23,17],[-13,86,-2,21],[-39,75,9,14]]){
 limb([[-30,42,0,4],[(x-30)/2,y-13,z*.65,3],[x,y-9,z,2],[x,y,z,1]])
 layer=7
 for(let i=0;i<26;i++){
 let t=rand()*6.28,r=rand()*a
 ball(x+cos(t)*r,y+7-r*.39+rand()*6,z+sin(t)*r*.82,6+Math.floor(rand()*6),5+rand()*4,7,['ee8098','ffb3b7','ff97aa','ffcad0'][i%4],.28)
 }
 layer=2
 for(let j=0;j<6;j++){
 let dx=cos(j*2.4)*a,dz=sin(j*2.4)*a*.78
 limb([[x,y-6,z,1.6],[x+dx*.5,y+1,z+dz*.45,1.2],[x+dx*.76,y+8,z+dz*.73,.7],[x+dx,y+11,z+dz,.5]])
 }
}
layer=7
for(let i=0;i<1750;i++){
 let a=Math.floor(rand()*cloud.length/5)*5
 if(cloud[a+4]===7&&cloud[a+1]>53){
 let x=cloud[a]+rand()*6-3,y=cloud[a+1]+rand()*5-1,z=cloud[a+2]+rand()*6-3
 dot(x,y,z,rand()<.5?'ffe1ce':'fc8daa')
 }}
function bake(){
let data=new Float32Array(cloud),colors=new Uint32Array(cloud.length/5)
for(let i=0;i<cloud.length;i+=5){colors[i/5]=cloud[i+3]}cloud=null
// Snow settles on the highest solid surface in each column.
const caps=new Float32Array(201*201).fill(-100)
const column=i=>(100+Math.round(data[i]))*201+100+Math.round(data[i+2])
for(let i=0;i<data.length;i+=5)if(data[i+4]!==7){
 let q=column(i);caps[q]=Math.max(caps[q],data[i+1])
}
return {data,colors,caps,column}
}
const sakura=bake()
const scenes={sakura}
function scene(){
 if(!scenes[s.garden]){
   cloud=[];layer=0;seed=771
   const build=southwest[s.garden]?g=>southwestGarden(g,s.garden):{mojave,sonora,maple,torrey,redwood}[s.garden]
   build({dot,ball,box,limb,rand,set:n=>layer=n})
   scenes[s.garden]=bake()
 }
 return scenes[s.garden]
}
let yaw=-.25,tilt=.37,zoom=1,w,h,im,buf,dep,ids,cache,baseDepth,dirty=true,L,C,S,V,U,mid,prev=-1
function size(){let f=Math.min(1,490/canvas.clientHeight);w=canvas.width=Math.round(canvas.clientWidth*f);h=canvas.height=Math.round(canvas.clientHeight*f);im=ctx.createImageData(w,h);buf=new Uint32Array(im.data.buffer);dep=new Float32Array(w*h);ids=new Uint8Array(w*h);dirty=true}
new ResizeObserver(size).observe(canvas);size()
function pixel(x,y,z,color,id,r){
 let q=x*S+z*C,a=Math.round(w/2+L*(x*C-z*S)),b=Math.round(h/2+L*(mid-y*U+q*V)),d=y*V+q*U
 if(a<r||b<r||a>=w-r||b>=h-r)return
 for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++){let ix=a+i+(b+j)*w;if(dep[ix]<=d){buf[ix]=color;dep[ix]=d;if(dirty||id===6||id===4)ids[ix]=id}}
}
let baseIds
function render(){
 const {data,colors,caps,column}=scene()
 canvas.parentNode.style.setProperty('--rain',levels.rain*.009)
 C=cos(yaw);S=sin(yaw);V=sin(tilt);U=cos(tilt)
 let low=999,high=-999
 for(let i=0;i<data.length;i+=20){
 let height=data[i+1]*U-(data[i]*S+data[i+2]*C)*V
 if(height<low)low=height
 if(height>high)high=height
 }
 if(s.garden==='redwood'&&s.season===3){const tip=150*U-(-34*S+C)*V;high=Math.max(high,tip);low=Math.min(low,tip)}
 mid=(low+high)/2;L=zoom*Math.min(w/(174*Math.abs(C)+152*Math.abs(S)+5),h/(high-low+9));let r=Math.max(1,Math.floor(L*.71))
 buf.fill(0);ids.fill(0);dep.fill(-999)
 for(let i=0;i<data.length;i+=5){
 let c=colors[i/5],id=data[i+4]+1
 if(id===11||id===12){
  if(s.season===3||!levels.rain)continue
  if(id===12&&Math.sin(data[i]*.28+data[i+2]*.18)*.5+.5>levels.rain/40)continue
  id=5
 }
 if(id===8&&s.garden==='cottonwood'){
  if(s.season===3)continue
  id=3
  const f=(c>>8&255)/198
  if(!s.autumn)c=tint(s.season===2?'559946':'abce45',f)
 }
 if(id===8&&s.garden==='maple'){
  if(s.season===3)continue
  id=3
  const g=c>>8&255
  if(!s.autumn)c=tint(s.season===2?'439b52':'9bbd40',.55+g/270)
  if(!levels.strings)c=tint('97624a',.6+g/260)
 }
 if(id===8){
 if(s.season===3)continue
 id=3
 let f=levels.strings/100
 let g=(c>>8)&255
 if(s.autumn){
 let heat=g+15*sin(data[i]*.27+data[i+2]*.17)+23*f
 c=tint(heat<117?'983529':heat<160?'c84b24':heat<203?'eb762b':heat<238?'fa9f38':'ffd264',.69+.36*g/240)
 }else if(s.season===2)c=tint(g>182?'86bf55':'36865d',.53+g/480+f*.22)
 else if(!f)c=tint('699463',.5+g/300)
 else c=0xff000000|((c&255)<<0)|(Math.min(255,Math.round(g*(.66+.55*f)))<<8)|(Math.min(255,Math.round(((c>>16)&255)*(.76+.38*f)))<<16)
 }
 if(!s.desert&&s.autumn&&id===1&&data[i+1]>0&&((c>>8)&255)>(c&255)&&((c>>8)&255)>(c>>16&255)*1.16){
 let green=c>>8&255
 c=tint('b39e47',green/162)
 }
 if(s.garden!=='sakura'){
 let red=c&255,g=c>>8&255,b=c>>16&255
 if((id===2||id===9&&!isCoast()&&!southwest[s.garden])&&levels.bell&&red>180){
 let light=levels.bell/100
 red=255;g=Math.min(255,g+light*71);b=Math.min(255,b+light*38)
 }else{
 red*=1-night*.59;g*=1-night*.53;b=b*(1-night*.32)+night*25
 }
 c=0xff000000|red|g<<8|b<<16
 }
 if(s.season===3&&!(id===4&&(isCoast()||southwest[s.garden]))&&data[i+1]>=2&&data[i+1]>=caps[column(i)]-.32){
 c=tint('e9f5ff',.93-.065*data[i]/88+.042*sin(data[i+2]*.6))
 pixel(data[i],data[i+1]+.8,data[i+2],c,id,r)
 }
 if((id===2||id===9&&!isCoast()&&!southwest[s.garden])&&(c&255)>145&&!levels.bell)c=tint('626572')
 pixel(data[i],data[i+1],data[i+2],c,id,r)
 }
 if(!s.desert&&!isCoast()&&!southwest[s.garden]&&s.autumn)for(let i=0;i<140;i++){
 let x=-32+37*sin(i*7.72),z=19+42*sin(i*12.12)
 if(!pond(x,z))pixel(x,5,z,tint(['ffae39','d94d20','ffd065'][i%3]),3,1)
 }
 baseIds=ids.slice()
 cache=buf.slice();baseDepth=dep.slice();dirty=false
 if(ac)panGarden()
}
function panGarden(){
 if(pans.pad)pans.pad.pan.setTargetAtTime((30*C+20*S)/85,ac.currentTime,.1)
 for(let [key,x,z] of s.desert?[['pond',0,0],['bell',42,15],['strings',-28,1]]:[['pond',18,24],['bell',57,7],['strings',-30,0]])if(pans[key])pans[key].pan.setTargetAtTime((x*C-z*S)/70,ac.currentTime,.07)
}
window.panGarden=panGarden
// A repeating 12-minute day or one daylight arc per timed focus interval.
function gardenSky(ms,now){
 const still={Dawn:[.13,1],Day:[0,0],Dusk:[.45,0],Night:[1,0]}
 if(still[s.sky])return still[s.sky]
 const timed=s.sky==='Focus'&&s.mode!==1
 if(!timed&&!motion)return still.Dusk
 const progress=timed?Math.min(1,(s.elapsed+delta(now))/duration()):0
 const p=timed?(s.break?3+progress:3*progress):(ms/180000+2)%4
 const stages=['Dawn','Day','Dusk','Night','Dawn']
 const i=Math.min(3,Math.floor(p)),a=still[stages[i]],b=still[stages[i+1]]
 const u=p-i,f=motion?u*u*(3-2*u):Math.round(u)
 return a.map((v,j)=>Math.round((v+(b[j]-v)*f)*200)/200)
}
let dawn=-1
let night=0
function frame(ms){
 requestAnimationFrame(frame)
 if(!dirty&&ms-prev<52)return
 if(s.garden!=='sakura'){
 const [shade,rose]=gardenSky(ms,Date.now())
 skyShade=shade;skyRose=rose
 if(rose!==dawn||dirty){
  dawn=rose
  canvas.parentNode.style.setProperty('--rose',rose)
 }
 if(shade!==night||dirty){
  night=shade;dirty=true;document.body.classList.toggle('brightSky',night<.38)
  canvas.parentNode.style.setProperty('--shade',night)
 }}
 if(!motion&&!dirty){prev=ms;return}
 prev=ms;if(dirty)render();else{buf.set(cache);dep.set(baseDepth);ids.set(baseIds)}
 let t=motion?sceneTime(ms):0
 const wind=live.wind/100,rain=live.rain/100,bloom=live.strings/100,fish=live.pond/100,birds=live.birds/100,light=live.bell/100
 if(southwest[s.garden]){
  swMotion(s.garden,t,pixel,tint,fish,light,bloom,wind)
 }else if(isCoast()){
  const island=s.garden==='torrey'
  for(let i=0;i<fish*90;i++){
   const x=59*sin(i*13+t*.035),z=island?47+7*sin(i*5+t*.9):37+6*sin(x*.094)+4*cos(i)
   for(let j=0;j<5;j++)pixel(x+j,3.3,z,tint(i%3?'83d8c8':'fff2cd'),4,0)
  }
  if(!island&&light)for(let i=0;i<65;i++){
   let u=(t*.16+i*.618)%1
   pixel(52+u*(wind*35+6*sin(u*8))+3*cos(i),60+u*40,-12+4*sin(i),tint(i%2?'b4aba2':'dedad1'),2,1)
  }
 }else if(s.garden==='sonora'||s.garden==='maple'){
 const pool=s.garden==='sonora'
 for(let j=0;j<fish*22+rain*18;j++){
  let x=pool?5+49*(.5+.5*sin(j*13)):60*sin(j*16+t*.04)
  let z=pool?27+8*cos(j*28):30+6*sin(x*.072)
  let u=(t*.57+j*.618)%1
  for(let a=0;a<6.28;a+=.27)pixel(x+6*u*cos(a),pool?4.4:3.4,z+3*u*sin(a),tint(u<.7?'b8fff1':'63caca'),4,0)
 }
 }else if(s.desert){
 const a=t/10%1,dx=a*186-93,carX=motion?dx:11,carZ=roadZ(carX)
 if(ac&&audible)roadAudio(carX*C-carZ*S,carX*S+carZ*C,motion?carX:93)
 if(fish&&Math.abs(carX)<88){
 // A two-tone coupe tangent to the bend in the road.
 let m=.343*cos(carX*.049)
 function body(x,y,z,X,Y,Z,c){
 for(let u=x;u<x+X;u++)for(let v=y;v<y+Y;v++)for(let f=z;f<z+Z;f++){
 let px=carX+u-f*m
 if(Math.abs(px)<80)pixel(px,v,carZ+f+u*m,tint(c,f===z?.8:1),4,Math.max(1,Math.floor(L*.68)))
 }}
 body(-10,4,-4,21,4,9,'fa4e54');body(-6,8,-3,11,3,7,'185569');body(-6,11,-3,11,1,7,'fff3c4')
 for(let d of [-1,1]){
 body(-9,5,d*4,19,1,1,'ffe7c4');body(10,6,d*3,1,2,2,'fffbb4')
 for(let u of [-6,6]){body(u-2,3,d*5,5,4,1,'33293e');body(u-1,4,d*5,3,2,1,'e7d7c0')}
 }
 }
 if(s.season===0||s.season===2)for(let i=0;i<bloom*80;i++){
 let x=-44+26*sin(i*19),z=15+12*cos(i*11)
 if(z<roadZ(x)-10)pixel(x,4+sin(i*3),z,tint(i%2?'ffdb54':'fa5783'),3,2)
 }
 }else for(let i=0;i<fish*7;i++){
 let a=t*(.24+.35*fish)+i*2.38,x=16+(20+i)*cos(a),z=19+(9+i)*sin(a)
 for(let j=-5;j<4;j++)pixel(x-j*sin(a),2,z+j*cos(a)*.6,tint(j===0||j===-3?'fff6d4':i%2?'ffac31':'ff5736'),4,j<-2?1:2)
 for(let j=0;j<9;j++)pixel(x+(7+sin(t*3))*cos(a+j*.3),1,z+4*sin(a+j*.3),tint('aff4da'),4,0)
 }
 if(s.season===3){
 for(let i=0;i<105+rain*185;i++){
 let v=(t*(.08+.045*sin(i*18))+i*.618034)%1
 let x=87*sin(i*34)+6*sin(i+v*7)+wind*23*(v-.5),z=72*cos(i*73)
 let y=117-143*v
 if(y>1)pixel(x,y,z,tint(i%2?'ffffff':'d3efff'),5,i%4?1:0)
 }
 }else if(s.desert||isCoast()||southwest[s.garden]){
 if(s.garden==='mojave'&&s.season===1)for(let i=0;i<7;i++)pixel(68*sin(t*.18+i),5,18+cos(i)*5,tint("bd6a39"),6,2)
 }else if(s.season===2){
 for(let i=0;i<14+light*48;i++){
 let a=t*.28+i*3.7
 if(sin(t*1.6+i)>.05)pixel(62*sin(i*31)+7*cos(a),15+11*sin(a)+i%13,49*cos(i*17)+6*sin(a),tint('fff79b'),2,1)
 }
 }else for(let i=0;i<(s.autumn?14+bloom*48:bloom*100);i++){
 let v=(t*(.055+.04*wind)+i*.618)%1
 let x=-33+31*sin(i*7)+v*(10+wind*65)+5*sin(i+11*v),y=86-89*v,z=32*cos(i*29)+9*sin(v*8+i)
 if(s.autumn){
 let angle=v*27+i,leaf=tint(['ff9933','ffcc4c','e25225'][i%3])
 for(let k=-1;k<=1;k++)pixel(x+k*cos(angle),y+k*sin(angle),z+k*cos(angle*.8),leaf,3,1)
 }else if(s.garden==='maple')pixel(x,y,z,tint('a6c951'),3,1);else pixel(x,y,z,tint(i%3?'ff97b1':'fff4de'),3,i%4?1:2)
 }
 for(let i=0;i<wind*6;i++){
 let v=(t*(.12+.19*wind)+i*.38)%1
 for(let j=0;j<29;j++){
 let x=-107+234*v-j*.85,y=36+23*sin(i*14)+6*sin(x/14+i),z=42*cos(i*7)
 if(Math.abs(x)<88)pixel(x,y,z,tint(j<4?'a9e467':'eafeda'),6,j<4?2:0)
 }}
 if(s.season!==3)for(let i=0;i<rain*300;i++)for(let j=0;j<6;j++)pixel(83*sin(i*25)-j*wind,111-145*((t*(.8+rain*.6)+i*.618)%1)+j,59*cos(i*11),tint(j>2?'9fcbd8':'d9f7ff'),5,0)
 // Illuminate the visible windows and send a ripple along the ceramic glaze.
 if(live.pad||live.drone){
  const building=live.pad/100,pot=live.drone/100
  for(let i=0;i<buf.length;i++){
   const id=baseIds[i]
   if((id!==9||!building)&&(id!==10||!pot)||dep[i]!==baseDepth[i])continue
   const c=buf[i],r=c&255,g=c>>8&255,b=c>>16&255
   let a,R,G,B
   if(id===9){
    if(r<=g||g<=b||g<68)continue
    a=(.32+.65*building)*(.72+.28*sin(t*.94+i%w*.065))
    R=255;G=s.desert?157:229;B=s.desert?193:134
   }else{
    if(g<=r||g<42)continue
    const phase=(i%w+.7*Math.floor(i/w))/L*.062-t*.78
    a=(.22+.57*pot)*(.15+.85*((1+cos(phase))*.5)**6)
    R=s.desert?101:255;G=s.desert?255:195;B=s.desert?246:174
   }
   buf[i]=0xff000000|(r+(R-r)*a)|((g+(G-g)*a)<<8)|((b+(B-b)*a)<<16)
  }
 }
 stationPixels(buf,w,h);ctx.putImageData(im,0,0)
 function project(x,y,z){return [Math.round(w/2+L*(x*C-z*S)),Math.round(h/2+L*(mid-y*U+(x*S+z*C)*V))]}
 function visible(x,y,z){
 let [a,b]=project(x,y,z)
 return a>=0&&a<w&&b>=0&&b<h&&dep[b*w+a]<=y*V+(x*S+z*C)*U+3
 }
 // Winter garlands hang from the fork tips and wrap behind the crown.
 if((isCoast()||s.garden==='mojave')&&s.season===3&&light){
  const colors=['#ff385e','#ffbd29','#00dbbc','#ff668f','#ffde48']
  let n=0
  function bulb(x,y,z,star=false){
   const i=n++,color=star?'#ffba23':colors[i%5]
   if(!visible(x,y,z))return
   const [a,b]=project(x,y,z),u=Math.max(1,Math.round(L*.82))
   const pulse=.82+.18*sin(t*1.75+i*2.3),r=u*(star?10:6)*pulse
   const halo=ctx.createRadialGradient(a,b,0,a,b,r)
   halo.addColorStop(0,color);halo.addColorStop(1,color+'00')
   ctx.globalAlpha=(.35+.36*night+.26*light)*pulse
   ctx.fillStyle=halo;ctx.fillRect(a-r,b-r,r*2,r*2)
   ctx.globalAlpha=1
   function square(dx,dy,size,c){
    ctx.fillStyle=c;ctx.fillRect(a+dx*u,b+dy*u,size*u,size*u)
   }
   if(star){
    for(let j=-4;j<=4;j++)for(let k=-4;k<=4;k++){
     let d=Math.abs(j)+Math.abs(k)
     if(d<=3||d===4&&(!j||!k))square(j,k,1,d<=1?'#fffddd':d<=2?'#ffe773':color)
    }
   }else{
    square(-1,-1,3,color);square(0,0,1,'#fffbe4')
   }
  }
  function strand(p,q,count,sag){
   for(let j=0;j<count;j++){
    let f=j/count,g=1-f
    bulb(p[0]*g+q[0]*f,p[1]*g+q[1]*f-4*sag*f*g,p[2]*g+q[2]*f)
   }
  }
  if(isCoast()){
   const forest=s.garden==='redwood'
   if(forest){
    for(let i=0;i<94;i++){
     let u=i/94,a=u*32,r=35-29*u
     bulb(-34+r*cos(a),34+96*u,1+r*sin(a))
    }
    bulb(-34,141,1,true)
    strand([3,21,24],[61,21,24],14,3)
   }else{
    for(const [x,y,z,r] of crowns)for(let i=0;i<17;i++){
     const a=i*6.28/17
     bulb(x+(r+4)*cos(a),y-6+1.7*cos(a*3),z+(r*.78+5)*sin(a))
    }
    strand([-2,21,17],[18,34,17],6,1)
    strand([18,34,17],[39,21,17],6,1)
   }
  }else{
  const left=[-59,68,19],top=[-21,88,16],right=[4,68,24],low=[-23,52,34],back=[-41,78,-22]
  strand(left,top,6,11);strand(top,right,5,6)
  strand(right,low,5,7);strand(low,left,6,9)
  strand(left,back,6,8);strand(back,right,8,10)
  bulb(-22,105,0,true)
  }
 }
 if(isCoast()){
  const island=s.garden==='torrey'
  if(island&&wind){
   for(let j=0;j<4;j++){
    const y=h*(.26+j*.13),r=h*.18,x=w*(.5+.33*sin(t*.13+j*3))
    ctx.save();ctx.translate(x,y);ctx.scale(1,.21);let fog=ctx.createRadialGradient(0,0,0,0,0,r*2)
    fog.addColorStop(0,'rgba(220,239,244,'+wind*.47+')');fog.addColorStop(1,'#dae8fb00')
    ctx.fillStyle=fog;ctx.fillRect(-2*r,-2*r,4*r,4*r);ctx.restore()
   }
  }
  if(light)for(const loc of island?[[32,38,2],[18,12,16],[44,13,2]]:[[17,16,8],[46,16,8],[31,34,8]]){
   if(!visible(...loc))continue
   const [x,y]=project(...loc),r=L*(13+19*light)
   let glow=ctx.createRadialGradient(x,y,0,x,y,r)
   glow.addColorStop(0,'rgba(255,214,98,'+(.3+.46*light+.06*sin(t*5))+')');glow.addColorStop(1,'#ff832000')
   ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,2*r,2*r)
  }
 }else if((s.garden==='maple'||s.garden==='sonora')&&light){
 const list=s.garden==='maple'?lamps:[[26,19,0],[39,19,0]]
 for(const [X,Y,Z] of list){
  if(!visible(X+4*S*U,Y+4*V,Z+4*C*U))continue
  const [x,y]=project(X,Y,Z)
  const pulse=.85+.08*sin(t*4+X)+.045*sin(t*9+Z)+.025*sin(t*17+Y)
  const r=L*(10+18*light)*pulse,glow=ctx.createRadialGradient(x,y,0,x,y,r)
  glow.addColorStop(0,'rgba(255,246,172,'+pulse*(.48+.5*light)+')')
  glow.addColorStop(.28,'rgba(255,157,40,'+pulse*(.16+.5*light)+')')
  glow.addColorStop(1,'#ff682000')
  ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,r*2,r*2)
 }
 }else if(!southwest[s.garden]&&s.desert&&light&&visible(42,59,15)){
 const [x,y]=project(42,59,15),r=L*(15+15*light)
 const glow=ctx.createRadialGradient(x,y,0,x,y,r)
 glow.addColorStop(0,'rgba(255,244,152,'+(.42+night*.38)+')');glow.addColorStop(.52,'rgba(255,56,104,'+(.15+night*.21)+')');glow.addColorStop(1,'#ff679900')
 ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,2*r,2*r)
 if(s.season===3)for(let j=0;j<12;j++){
 let [a,b]=project(5+j*4,31+(5+j*4)*.18,11+(5+j*4)*.14)
 ctx.fillStyle=j%2?'#ff7083':'#fffabc';ctx.fillRect(a,b,4,4)
 }
 }else if(!southwest[s.garden]&&!s.desert&&light&&visible(57,21,7)){
 let [x,y]=project(57,21,7),r=(13+29*light+2*sin(t*2))*L
 let glow=ctx.createRadialGradient(x,y,0,x,y,r)
 glow.addColorStop(0,'rgba(255,248,166,'+(.52+light*.47)+')');glow.addColorStop(.43,'rgba(255,175,60,'+(.18+light*.36)+')');glow.addColorStop(1,'#ff942800')
 ctx.fillStyle=glow;ctx.fillRect(x-r,y-r,2*r,2*r)
 for(let i=0;i<light*22;i++){
 let [a,b]=project(46+21*cos(i*16+t*.3),21+18*sin(i*33+t*.6),13+25*cos(i*11))
 ctx.fillStyle='#ffea87';ctx.fillRect(a,b,3,3)
 }}
 if(birds){
 let age=audible?(ac.currentTime-lastSong)/songSpeed:10
 let singing=age>=0&&age<1.36&&(age<.63||age>.73)
 let a=t*.285+.42,dir=sin(a+yaw)>0?-1:1
 let loc=[59*cos(a),68+8*sin(3*a)+3*sin(t*1.3),52*sin(a)]
 if(s.season===2)loc=[46,10,39]
 if(s.season===1)loc=[-8,10,56]
 if(s.desert&&s.season!==1){
 loc=[-13+17*sin(t*.39),9+Math.max(0,sin(t*4))*(s.season===2?4:1),16]
 dir=cos(t*.39)>0?1:-1
 }
 if(isCoast()){
  loc=s.garden==='torrey'?[-22+26*sin(t*.21),10,31]:[-32+13*sin(t*.063),16,22]
  dir=cos(t*(s.garden==='torrey'?.21:.063))>0?1:-1
 }
 if(s.garden==='palm'){loc=[25+10*sin(t*.23),10,41];dir=cos(t*.23)>0?1:-1}
 if(s.garden==='juniper')loc=[48*cos(a),58+11*sin(3*a),43*sin(a)]
 if(s.garden==='cottonwood'){loc=[-12+13*sin(t*.18),10,12];dir=cos(t*.18)>0?1:-1}
 let [x,y]=project(...loc)
 let u=Math.max(2,Math.round(L*1.25))
 if(pans.birds&&audible)pans.birds.pan.setTargetAtTime(Math.max(-.88,Math.min(.88,(x-w/2)/(L*73))),ac.currentTime,.04)
 if(!visible(...loc))return
 function ink(i,j,width,height,color){
 ctx.fillStyle=color;ctx.fillRect(x+(dir>0?i:-i-width)*u,y+j*u,width*u,height*u)
 }
 if(southwest[s.garden]||isCoast()||(s.desert?s.season!==1:s.season===2||s.season===1)){
 if(!isCoast()&&!southwest[s.garden])dir=1
 const glyph=southwest[s.garden]||isCoast()?wildlife[s.garden]:(s.desert?fauna:creatures)[s.season],palette={b:"#7285a5",W:"#373243",y:'#583b23',Y:'#e69d44',g:'#a5d659',G:'#23573f',w:'#fff4ca','.':'#232c29'}
 if(s.garden==='juniper')for(let n=0;n<4;n++)ink(n-4,-1-Math.round((n-3)*sin(12*t)),1,2,'#4775a1')
 if(singing)y-=Math.round(2*u*Math.abs(sin(age*13)))
 for(let j=0;j<glyph.length;j++)for(let i=0;i<glyph[j].length;i++){
 const c=palette[glyph[j][i]]
 if(c)ink(i-5,j-5,1,1,c)
 }
 }else{
 const flap=Math.round(4*sin(14*t))
 ink(-9,0,6,2,'#443c2e');ink(-11,-1,5,1,'#695a3a')
 ink(-5,-2,9,5,'#484336');ink(-4,0,8,3,'#fff0ca')
 ink(-2,3,4,1,'#a58661');ink(0,-4,5,5,s.season===3?'#eee9dc':'#5e5735')
 ink(1,-3,4,1,'#fff6cc');ink(3,-2,1,1,'#111920')
 ink(5,-2,3,1,'#d88c36');ink(5,singing?0:-1,2,1,'#ffc666')
 for(let i=0;i<6;i++){
 ink(-3-i,Math.round(i*flap/4)-2,5,2,'#494833')
 ink(-3-i,Math.round(i*flap/4)-1,5,2,s.season===3?'#738295':i<3?'#a9a051':'#78773b')
 }
 }
 if(singing&&!isCoast())for(let j=0;j<2;j++){
 let d=10+j*3+Math.floor(age*6)%3
 ink(d,-4,1,4,'#fffbd2');ink(d-1,-5,1,1,'#fffbd2');ink(d-1,0,1,1,'#fffbd2')
 }
 for(let j=Math.max(0,y-11*u);j<Math.min(h,y+11*u);j++)
 for(let q=Math.max(0,x-12*u);q<Math.min(w,x+12*u);q++)ids[j*w+q]=7
 }

}
document.addEventListener("DOMContentLoaded",()=>requestAnimationFrame(frame),{once:true})
let fingers=new Map(),moved=false,first
const dist=()=>{let [a,b]=[...fingers.values()];return Math.hypot(a.clientX-b.clientX,a.clientY-b.clientY)}
function change(x,y,k=1){yaw+=x;tilt=(tilt+y)%(2*pi);zoom=Math.max(.65,Math.min(1.75,zoom*k));dirty=true}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);fingers.set(e.pointerId,e);first=e;moved=fingers.size>1}
canvas.onpointermove=e=>{
 let a=fingers.get(e.pointerId);if(!a)return
 let d=fingers.size===2?dist():0;fingers.set(e.pointerId,e)
 if(Math.hypot(e.clientX-first.clientX,e.clientY-first.clientY)>4)moved=true
 if(moved)change((a.clientX-e.clientX)*.013,(e.clientY-a.clientY)*.009,d?dist()/d:1)
}
canvas.onpointercancel=e=>{fingers.delete(e.pointerId);moved=true}
canvas.onpointerup=e=>{
 fingers.delete(e.pointerId)
 if(!moved){let r=canvas.getBoundingClientRect(),id=ids[Math.floor((e.clientX-r.left)*w/r.width)+w*Math.floor((e.clientY-r.top)*h/r.height)];if(id===9||id===10)quick(id===9?'pad':'drone');else if(id===7)callBird();else if(s.desert&&id===1)return;else if(id&&id<=6&&!(V<0&&id===1))quick(['','pond','bell','strings','pond','rain','wind','birds'][id])}
}
canvas.onkeydown=e=>{let d={ArrowLeft:[.15,0],ArrowRight:[-.15,0],ArrowUp:[0,.12],ArrowDown:[0,-.12],'+':[0,0,1.1],'-':[0,0,.9]}[e.key];if(d){e.preventDefault();change(...d)}}
window.reframe=()=>dirty=true
})()
