// Voxel geometry for the second garden. The same camera and depth buffer serve both.
function mojave({dot,ball,box,limb,rand,set}){
 const {sin,cos,abs,hypot,PI}=Math
 // Turquoise butterfly bowl, rolled lip, three splayed brass legs
 function outline(x,z){return ((abs(x)/86)**4+(abs(z+8-17*(x/86)**2)/60)**4)**.25}
 set(9)
 for(let [x,z] of [[-56,25],[56,25],[0,-43]]){
  for(let j=0;j<=16;j++){
   let r=2+j*.16
   for(let i=0;i<36;i++)dot(x*(1.20-j*.013)+r*cos(i),-37+j,z*(1.32-j*.02)+r*sin(i),j<3?'422940':'ecab59',.87+.26*sin(i))
  }
 }
 for(let x=-86;x<=86;x++)for(let z=-71;z<=71;z++){
  set(9)
  let d=outline(x,z)
  if(d>1)continue
  if(d<.84){
   let k=abs(z+3-.4*abs(x))
   dot(x,-22,z,k<3&&abs(x)<41?'ffc466':d>.8?'195465':'228882')
  }
  if(d>.81)for(let y=-22;y<=1;y++){
   let r=.84+.14*(y+22)/23+(y>=-2?.02:0)
   if(d<=r&&d>r-.027)dot(x,y,z,y>=0?'ffda86':y>=-3?'125260':y===-6||y===-19?'efa55b':'32c4b5',.85+.13*sin(z*.022)-x*.002+(y+14)*.007)
  }
  if(d>.94){dot(x,2,z,'66e1c9');continue}
  let road=abs(z-roadZ(x))
  set(0)
  if(road<10){
   set(3)
   dot(x,2,z,road>9?'eee2cb':road<.95&&((x+90)%12)<7?'ffd26b':'514451')
   set(0)
  }else dot(x,2,z,rand()<.035?'bc7552':'eda977',.94+.07*rand()+.04*sin(z*.42+x*.06))
 }
 set(0)
 // Keep the full dome by sliding its footprint inward before trimming at soil height.
 function rock(x,y,z,r,h,d,color,rough){
  while([[r,d],[r,-d],[-r,d],[-r,-d]].some(([a,b])=>outline(x+a,z+b)>.935)){
   x*=.97;z*=.97
  }
  ball(x,y,z,r,h,d,color,rough,2)
 }
 for(let [x,z,r,h] of [[-60,-20,16,31],[-42,-34,14,24],[-25,-44,13,15],[-68,3,10,12],[62,-19,17,24],[69,-5,12,15],[62,4,9,9],[-38,47,5,5],[54,14,5,5]]){
  for(let j=0;j<3;j++)rock(x+j*3,3,z+j*4,r-j*2,h*(1-j*.33),r-j*2,['ad6251','c07b61','df9166'][j],.13)
 }
 for(let i=0;i<100;i++){
  let x=rand()*154-77,z=rand()*98-45
  if(abs(z-roadZ(x))<14||outline(x,z)>.88||x>0&&z<10)continue
  rock(Math.round(x),3,Math.round(z),2,rand()*3+1,2,i%3?'b57250':'8a964b')
 }
 // The characteristic forked silhouette and radiating spines.
 set(2)
 function arm(path){
  limb(path)
  let [x,y,z]=path.at(-1)
  for(let j=0;j<102;j++){
   let a=j*2.4,v=rand()*1.6-.64,r=Math.sqrt(1-v*v)
   let len=7+rand()*11
   for(let n=0;n<len;n+=.8)dot(x+r*cos(a)*n,y+v*n,z+r*sin(a)*n,v<-.27?'707137':j%3?'397158':'a8bc54',.86+.27*v+.14*n/len)
  }
 }
 arm([[-31,2,6,8],[-28,24,5,6],[-32,44,4,5],[-23,60,1,4],[-22,85,0,3]])
 arm([[-31,34,5,5],[-47,43,7,4],[-54,49,6,3],[-56,65,5,3]])
 arm([[-25,56,1,4],[-40,64,-4,3],[-42,76,-6,2]])
 arm([[-30,43,3,5],[-11,44,9,4],[-3,51,11,3],[-1,66,11,2]])
 arm([[-29,27,6,4],[-22,36,18,3],[-23,50,20,2]])
 // Cantilevered service island, swept neon fins, two pumps and a Route 62 shield.
 set(8)
 box(8,3,-39,39,15,16,'ffbc64')
 for(let x=8;x<=47;x+=5)box(x,3,-40,1,16,18,'195565')
 box(6,18,-42,44,3,22,'faf0c3')
 box(7,3,-41,41,5,19,'31aaa7')
 box(5,3,-6,48,2,14,'ece1c1')
 for(let x of [17,40]){
  box(x,5,-4,4,27,4,'164955')
  for(let y=0;y<12;y++)box(x+y*.72,21+y,-4,4,2,4,'50c3ba')
  box(x-4,5,2,8,13,6,'fc5059');box(x-4,12,2,8,6,6,'fff5cb')
  box(x-3,13,8,6,3,1,'194959');box(x-2,14,9,3,1,1,'ffda88')
  for(let j=0;j<42;j++)dot(x+5+2*Math.sin(j*.15),10+5*Math.cos(j*.15),6,'302838')
 }
 for(let x=-1;x<63;x++){
  let y=28+.18*x,z=-18+x*.14
  box(x,y,z,1,3,29,'215668');box(x,y+3,z-1,1,2,31,'ff5464')
  box(x,y+5,z-1,1,1,31,'fff0b8')
 }
 set(1)
 box(41,36,8,2,2,6,"a93550")
 box(41,36,13,2,24,2,'a93550')
 for(let j=0;j<10;j++){
  let a=PI*j/5
  for(let r=0;r<(j%2?9:15);r+=.5)dot(42+sin(a)*r,59+cos(a)*r,15,'ff5275')
 }
 ball(42,59,15,5,5,4,'ffd24a')
 set(8)
 box(-62,3,44,2,26,2,'677379')
 for(let j=0;j<21;j++){
  let a=Math.min(12,4+j*1.6,16-j*.31)|0
  box(-61-a,20+j,44,2*a+1,1,3,'fff4cf')
  if(j&&j<20)box(-60-a,20+j,47,2*a-1,1,1,'12604f')
 }
 ;['1110111','1000001','1110111','1010100','1110111'].forEach((row,j)=>[...row].forEach((c,i)=>{if(c==='1')box(-68+i*2,33-j*2,48,2,2,1,'fff9de')}))
}
function roadZ(x){return 31+7*Math.sin(.049*x)}
