// Both gardens use model-space geometry so interactions and lighting follow the camera.
const lamps=[[10,23,5],[31,23,5],[52,23,5],[-51,18,32],[55,18,38]]
function terrace({box,ball,dot,set,rand},alpine){
 set(9)
 const glaze=alpine?'23544d':'ea8165', trim=alpine?'d29853':'ffe397'
 for(let x of [-61,61])for(let z of [-41,41]){
  box(x-7,-34,z-6,14,12,12,alpine?'583645':'9b4450')
  box(x-8,-34,z-7,16,2,14,trim)
 }
 // Superellipse cross sections, solid base and enamel inlays.
 for(let y=-24;y<=3;y++){
  const w=84+Math.min(0,y+4)*.56,h=w-22
  const color=y===3||y===-3||y===-21?trim:y===-2||y===-23?'593642':glaze
  for(let x=-Math.floor(w);x<=w;x++){
   let end=Math.floor(h*(1-(x/w)**4)**.25)
   for(let z=-end;z<=end;z++){
    if(y===2&&Math.abs(z)<end-4&&Math.abs(x)<w-4){
     set(0);dot(x,y,z,alpine?'779448':'f3be88',.92+rand()*.1);set(9);continue
    }
    if(y!==-24&&(Math.abs(x)/(w-2))**4+(z/(h-2))**4<1)continue
    const pattern=alpine?Math.abs(y+12+3*Math.sin((x+z)*.25))<.85:Math.abs(y+12)+Math.abs((x+z+200)%20-10)<6
    dot(x,y,z,pattern?(alpine?'69ad90':'308e88'):color,.94-.002*x+.008*y)
   }
  }
 }
}
function sonora(g){
 const {box,ball,dot,set,rand}=g
 terrace(g,false)
 set(8)
 box(-4,3,-41,72,3,47,'ffe8bd')
 box(0,6,-38,63,21,34,'ffc36c')
 for(let x=0;x<64;x+=7)box(x,6,-39,1,22,36,'5a3746')
 for(let x=-6;x<=70;x++){
  let y=27+Math.abs(x-20)*.27
  box(x,y,-43,1,3,45,'75374c');box(x,y+3,-44,1,2,47,'fff1c8')
  if(x>=0&&x<=62)box(x,26,-37,1,y-25,32,'ad5947')
 }
 box(46,6,-4,11,18,2,'13afa9');box(47,13,-2,1,4,1,'fff985')
 box(49,6,-30,9,42,10,'c26649')
 for(let x=0;x<22;x++)for(let y=0;y<20;y++)if(x%5<2||y%5<2)box(x,6+y,-3,1,1,3,'ffebbf')
 set(1)
 for(let x of [26,39]){box(x,20,0,2,8,1,'663749');ball(x,19,0,3,3,3,'ffae47')}
 set(3)
 box(-3,3,11,66,1,33,'fff3bf')
 for(let x=0;x<60;x++)for(let z=14;z<41;z++)dot(x,4,z,(x+z)%13===2?'69dfcf':'23bdbf',.86+.13*Math.sin(z+x*.16))
 set(0)
 for(let i=0;i<62;i++){
  let x=rand()*146-73,z=rand()*98-49
  if(x>-10&&z<46)continue
  ball(x,3,z,3,rand()*5,3,i%3?'cc7754':'a24b44',.2,2)
 }
 for(let [x,z] of [[-58,25],[-16,36],[68,15],[-63,-23]]){
  for(let j=0;j<25;j++)for(let k=0;k<10;k++)dot(x+k*Math.sin(j*2.4),3+k*(.5+j%4*.32),z+k*Math.cos(j*2.4),j%2?'467c65':'99b25e')
 }
 set(2)
 for(let j=0;j<19;j++){
  let a=j*2.4,r=13+rand()*22,h=50+rand()*36+(35-r)*.76
  for(let k=0;k<=h;k+=.55){
   let u=k/h,d=r*(.07+.93*u**1.45)+Math.sin(u*6+j)*1.3
   let x=-37+d*Math.cos(a),z=-5+d*Math.sin(a),y=3+k
   dot(x,y,z,'50403c');dot(x+1,y,z,'8a8e41')
   if(k%2<.6){set(10);dot(x+2*Math.cos(k*4),y+1,z+2*Math.sin(k*4),j%2?'96bd44':'569352');set(2)}
   if(k>h-.6){
    set(11)
    for(let n=0;n<10;n++)ball(x+.38*n*Math.cos(a),y+n,z+.38*n*Math.sin(a),n>6?1:2,2,2,n>6?'ff762f':n>2?'ff3326':'cc1832')
    set(2)
   }
  }
 }
}
function maple(g){
 const {box,ball,dot,set,rand,limb}=g
 terrace(g,true)
 set(0)
 for(let i=0;i<72;i++){
  let x=rand()*140-70,z=rand()*94-47
  if(x>0&&z<23||Math.abs(z-30)<13)continue
  ball(x,3,z,6,rand()*8+1,5,i%4?'516f3a':'707175',.21,2)
 }
 set(3)
 for(let x=-72;x<70;x++){
  let z=30+6*Math.sin(x*.072)
  for(let j=-7;j<=7;j++)dot(x,3,z+j,Math.abs(j)===7?'4c5557':'368c96',.9+.13*rand())
  if(x%7===0)for(let k of [-9,9])ball(x,4,z+k,4,3,3,'6d655c',.15,2)
 }
 set(8)
 for(let i=0;i<4;i++)box(1+i,3+i*2,-41,64-i*2,2,50-i*2,'777478')
 box(8,11,-36,48,19,33,'ffc47a')
 for(let x=8;x<58;x+=4)box(x,11,-37,1,19,35,'773c2e')
 for(let y=11;y<=29;y+=5)box(7,y,-38,51,1,37,'67342e')
 for(let x of [5,20,42,57])box(x,10,0,3,23,3,'a14329')
 for(let i=0;i<5;i++)box(20-i,9-i*1.5,6+3*i,25+2*i,2,4,'999087')
 // Curved tile roofs with raised ridges and upturned corners.
 for(let tier=0;tier<2;tier++){
  let w=tier?24:36,h=tier?15:26,y=tier?49:30
  if(tier)box(16,40,-28,32,11,21,'a9412b')
  for(let x=-w;x<=w;x++)for(let z=-h;z<=h;z++){
   let t=Math.max(Math.abs(z)/h,Math.max(0,(Math.abs(x)-w+h)/h))
   let roof=y+14*(1-t)**2+4*(x/w)**6
   dot(x+32,roof-1,z-16,'9b422a')
   dot(x+32,roof,z-16,'243342')
   dot(x+32,roof+1,z-16,x%4?'374451':'65727c')
  }
  box(30-w+h,y+15,-17,5+2*(w-h),2,3,'28313b')
 }
 set(1)
 for(let [x,y,z] of lamps){
  if(z>10){box(x-1,3,z-1,3,12,3,'513133');box(x-4,3,z-4,9,3,9,'535159')}
  else box(x,28,z,1,5,1,'513133')
  ball(x,y,z,4,6,4,'ff9b36')
  for(let j of [-5,5])box(x-3,y+j,z-3,7,1,7,'55242d')
  for(let j of [-3,0,3])for(let a=0;a<6.3;a+=.18)dot(x+4*Math.sin(a),y+j,z+4*Math.cos(a),'c94e24')
 }
 set(2)
 limb([[-37,3,-3,10],[-23,22,-6,7],[-34,40,0,5],[-29,58,1,4],[-15,77,0,2],[-19,91,0,1]])
 for(let [x,y,z,r] of [[-51,52,15,21],[-48,68,-16,24],[-14,65,16,19],[-3,80,-9,21],[-38,83,7,19],[-21,94,1,21]]){
  limb([[-32,40,0,4],[x*.65-11,y-17,z*.65,2],[x,y,z,1]])
  for(let j=0;j<42;j++){
   let a=2.4*j,d=r*Math.sqrt(rand()),X=x+d*Math.cos(a),Z=z+d*Math.sin(a),Y=y+6-d*.37+rand()*5
   if(j%6===0)limb([[x,y-11,z,1.3],[X,Y,Z,.6]])
   set(7)
   ball(X,Y,Z,5+Math.floor(rand()*5),3+rand()*3,6,['b42925','e34620','ff7223','ffaf31'][j%4],.36)
   set(2)
  }
 }
}
