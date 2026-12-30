// Small landscape studies. Local axes: x across, y up, z toward the viewer.
const southwest={
 palm:['Fan Palm','Washingtonia filifera','Chuckwalla','Fronds · mallets','Spring · bass','Kish · pad','Clay · drone',82,2,[6,9,2,13]],
 juniper:['One-seed Juniper','Juniperus monosperma','Pinyon jay','Juniper · plucks','Wash · bass','Mesa · pad','Stone · drone',71,0,[9,10,7,3]],
 cottonwood:['Cottonwood','Populus fremontii','Sheep','Leaves · guitar','River · bass','Hogan · pad','Canyon · drone',66,1,[8,6,2,10]]
}
const swArt={
 palm:[' g g  g g ','  GgggG   ','gggGYGggg ',' GgyyygG  ','g  yy  g  ','   yy     ','    yy    ','    yy    ','   yyyy   '],
 juniper:['    ggGG  ','   gGGGGgg','      y   ',' ggG yy gg','GGGGy yGGG','   yy y   ','    yy    ','   yy     ','  yyyy    '],
 cottonwood:['  YYYYY   ',' YYYwYYYY ','YYYYYYyyY ','yYYYYYYYy ',' yyYyYyy  ','   yyy    ','    y     ','   yy     ','  yyyy    '],
 kish:['          ','    YY    ','  YYYYYY  ',' YYyYYyYY ',' YyYyyYyY ','yyYy..yYyy','yYyy..yyYy','yyyy..yyyy','          '],
 mesa:['          ','    YYYYY ','    Yy.Yy ','  YYYYYyyy','  Y.Yyyy.y','YYYYYYYYYY','y.Yy..y.yy','yyyy..yyyy','          '],
 hogan:['      y   ','   yyyy   ','  yYYYYy  ',' yyyyyyyy ','YYYYYYYYYY','yYyy.YyyYy','yYy.Y.YyYy','yyy.Y.yyyy','          '],
 lizard:['          ','          ','    g   G ','   GG  GG.','  GYYYGGGg','GGGyyyG   ','G G   GG  ',' G        ','          '],
 jay:['          ','      bb  ','     bb.b.','   bbbbb  ','  bGGGbW  ',' bbbWWw   ','bb  yy    ','   y  y   ','          '],
 sheep:['          ','      ww  ',' wwwww.W..','wwwwww..w ',' wwwwwW.  ','  WWWW    ','  .  .    ','  .  .    ','          ']
}
function southwestGarden(g,id){
 const {set,dot,ball,box,limb,rand}=g,{sin,cos,abs,PI}=Math
 const palm=id==='palm',mesa=id==='juniper',river=!palm&&!mesa
 const [glaze,rim,foot,sand]=palm?['cc6442','5ce0c9','864433','edc17b']:mesa?['c67f59','ffe1a2','753f38','ce8255']:['802f42','f4c083','4c2839','d29458']
 set(9)
 for(let x of [-55,55])for(let z of [-36,36]){
  box(x-8,-33,z-6,17,13,13,foot);box(x-8,-31,z-6,17,2,13,rim)
 }
 for(let x=-85;x<=85;x++)for(let z=-62;z<=62;z++){
  const n=mesa?8:palm?3:4,d=((abs(x)/85)**n+(abs(z)/62)**n)**(1/n)
  if(d>1)continue
  set(9)
  if(d<.85)dot(x,-22,z,d>.8?foot:glaze,.65)
  if(d>.8)for(let y=-22;y<=4;y++){
   let edge=.84+.16*(y+22)/26+(y>-2?.025:0)
   if(d>edge||d<edge-.036)continue
   let band=mesa?-11+3*Math.floor((sin((x+z)*.128)+1)*1.49):-11+2*sin((x+z)*.125)
   dot(x,y,z,y>=2||y===-20||abs(y-band)<1?rim:y===-2?foot:glaze,.94-.002*x+.008*y)
  }
  if(d>.965)continue
  const stream=abs(z-32-7*sin(x*.088))
  const wet=palm?((x+16)/39)**2+((z-26)/21)**2<1:stream<(mesa?5:9)
  set(wet?3:0)
  dot(x,3,z,wet?(mesa?'edb780':palm?'21bbac':'3fabb0'):palm&&d>.9?rim:sand,.89+.18*rand()+.05*cos(z*.8+x*.04))
 }
 // Layered sandstone cliffs with ledges and fractured vertical faces.
 function butte(x,z,w,d,h){
  const bands=['904039','bd5842','d56f4d','f09662','b35443','e37e57']
  for(let j=0;j<h;j++){
   let inset=j/h*.29+.04*Math.floor(j/12)
   for(let i=-w;i<=w;i++)for(let a=-d;a<=d;a++){
    let r=Math.max(abs(i)/w,abs(a)/d)+inset+.06*sin(i*.54)+.035*sin(a*.9)
    if(r>1||r<.82&&j<h-1)continue
    dot(x+i,4+j,z+a,j===h-1?'ffbc7c':bands[Math.max(0,Math.floor((j+sin(i*.12)*1.6)/6))%6],.92+.09*cos(i*.6)+.07*rand()-.18*i/w)
   }
  }
 }
 set(0)
 if(!palm){
  for(const [x,z,w,d,h] of [[-56,-30,16,15,34],[-36,-39,17,12,23],[6,-41,15,11,41],[19,-39,9,11,57],[49,-37,18,12,35],[63,-21,10,12,26]])
   butte(x,z,w,d,Math.round(h*(mesa?.69:1)))
 }else{
  for(const [x,z,r] of [[-50,-24,18],[-61,-4,14],[-40,5,11],[-11,-20,18],[3,-8,12],[-7,2,10],[-26,6,15],[-54,15,10]])
   ball(x,5,z,r,r*1.42,r,'b0826b',.21,3)
  set(3)
  for(let i=0;i<10;i++)for(let y=3;y<=24;y++)dot(-25+i,y,10+(24-y)*.79,i%3?'59d6ce':'cdfafa')
 }
 // Small riparian grasses, desert succulents and stone beaches.
 for(let i=0;i<56;i++){
  let x=rand()*136-68,z=rand()*84-38
  if(river&&z>8&&z<23&&x>-35&&x<8||abs(x)>60&&abs(z)>32||x>6&&z<23||palm&&z>7&&x<24&&x>-55||!palm&&abs(z-32-7*sin(.088*x))<9)continue
  set(0)
  if(i%3===0){ball(x,4,z,4,3,4,palm?'987261':'a35239',.18,3);continue}
  for(let j=0;j<9;j++){
   let a=j*2.4,h=3+rand()*8
   for(let k=0;k<h;k++)dot(x+cos(a)*k*.7,k+4,z+sin(a)*k*.7,j%2?'588953':palm?'95ca43':'babd71')
  }
  set(10);ball(x,10,z,2,2,2,mesa?'ff7293':'ffe36b')
 }
 if(mesa){
  // Stepped masonry homes with inset timber doors, projecting beams and ladders.
  function home(x,z,w,d,y,h){
   set(8);box(x,y,z,w,h,d,'d48c5e')
   for(let j=0;j<h;j+=3)for(let i=0;i<w;i++){
    let k=Math.floor((i+(j%2)*4)/8)
    for(let a=0;a<3;a++)dot(x+i,y+j+a,z+d,'d99968',.88+.09*sin(k*25+j)+.05*a)
   }
   box(x-1,y+h,z-1,w+2,2,d+2,'ffca87')
   for(let i=3;i<w;i+=7)box(x+i,y+h-3,z+d,2,2,3,'623837')
   for(let i=4;i<w-4;i+=13){
    set(8);box(x+i,y+3,z+d+1,7,8,1,'713b36')
    set(1);box(x+i+1,y+4,z+d+2,5,6,1,'ffb84b')
   }
  }
  home(7,-24,57,38,4,15);home(20,-22,42,23,21,15);home(34,-21,25,15,38,12)
  set(8)
  for(let [x,y,z] of [[17,4,20],[42,21,8]]){
   for(let j=0;j<24;j++){
    for(let i of [0,7])box(x+i,y+j,z-j*.26,2,1,2,'774232')
    if(j%4===2)box(x,y+j,z-j*.26,9,1,2,'944d32')
   }
  }
  for(let [x,z] of [[-54,16],[5,-19],[55,13]]){
   set(0);for(let [dx,y] of [[0,8],[-4,13],[4,15],[0,20]])ball(x+dx,y,z,3,5,2,'539257')
   set(10);ball(x,25,z,2,2,2,'ff5473')
  }
 }else{
  // Rounded bundles of thatch for the kish, faceted earth over logs for the hogan.
  set(8)
  const x=37,z=-5
  for(let j=0;j<=33;j++){
   let r=palm?24*Math.sqrt(1-(j/33)**2):j<15?22:24-(j-15)*1.12
   for(let k=0;k<230;k++){
    let a=k*2*PI/230,facet=cos((a+PI/8)%(PI/4)-PI/8)
    let b=palm?r+sin(k*1.4)*.68:r/facet
    let c=palm?['d99649','ffe291','c77a39','f5c064'][Math.floor(k/3)%4]:j<15?j%4?'96553a':'60312c':'c67c4e'
    dot(x+b*sin(a),j+4,z+b*cos(a),c,.94-.19*sin(a)+.11*j/33+rand()*.08)
   }
  }
  if(palm)ball(x,36,z,5,2,5,"eda653")
  if(river){ball(x,37,z,5,1,5,'9f5944');box(x-3,37,z-3,7,4,7,'694035')}
  box(30,4,16,15,15,6,palm?'91542e':'683936')
  box(32,4,22,11,13,1,'41282e')
  set(1);box(34,4,23,7,10,1,'f8963c')
 }
 set(2)
 if(palm){
  for(let y=4;y<91;y++){
   let x=-38+9*sin(y*.044),r=5+4*Math.exp(-(y-4)/9)
   for(let a=0;a<6.29;a+=.09)
    dot(x+r*cos(a),y,-6+r*sin(a),y%4===0?'80432e':'bf7841',.91-.26*cos(a)+.14*sin(a*9+y))
  }
  // Dry skirt and pleated fans folded around radiating stems.
  for(let j=0;j<49;j++){
   let a=j*2.4
   for(let k=0;k<18+rand()*14;k++){
    let r=6+k*.24
    ball(-44+cos(a)*r,89-k,-6+sin(a)*r,2,2,2,j%3?'a86434':'d49b4c')
   }
  }
  for(let j=0;j<32;j++){
   let a=j*2.4,el=-.62+1.92*j/32
   for(let i=0;i<37;i++){
    let f=Math.max(0,i-16),radius=i*cos(el),y=88+i*sin(el)-f*f*.024
    for(let k=-Math.floor(f*.62);k<=f*.62;k++){
     if(f*f+k*k>394-12*(abs(k)%3))continue
     let color=['38734b','5da347','8fbf3e','badb54'][Math.floor(j/8)]
     dot(-44+radius*cos(a)-k*sin(a),y+abs(k)*.39+(k%2)*.45,-6+radius*sin(a)+k*cos(a),i<15?'859f37':color,.87+.21*cos(k*3)+.08*sin(a))
    }
   }
  }
 }else{
  const top=mesa?[-12,94,-10]:[-29,105,-8]
  limb([[-36,5,0,11],[-27,23,2,8],[-35,38,1,7],[-27,53,-3,5],[-30,65,-6,4],[...top,2]])
  const heads=mesa?[[-56,45,3],[-57,69,-8],[-32,75,12],[-9,56,5],[5,75,-7],top]:[[-58,65,5],[-53,89,-7],[-25,73,16],[0,65,4],[0,91,-11],top]
  for(let [x,y,z] of heads){
   set(2)
   limb([[-34,37,1,5],[x-5,y-19,z-3,3],[x,y, z,1]])
   for(let j=0;j<9;j++){
    let a=j*2.4,u=x+cos(a)*13,v=y+sin(j*12+x)*6,w=z+sin(a)*10
    set(2);limb([[x-4,y-15,z-2,2],[u,y-6,w,1],[u+cos(a)*3,v+5,w,.5]])
    set(mesa?2:7)
    ball(u,v,w,9,mesa?5:12,9,mesa?['2e6453','53856a','769946'][j%3]:['e9b935','ffce42','ffc728'][j%3],.23)
    for(let k=0;k<6;k++){
     let angle=k*2.4+j
     ball(u+8*cos(angle),v+sin(angle*3)*(mesa?3:8),w+8*sin(angle),4,mesa?3:5,4,mesa?['418266','82a959','548464'][k%3]:['f4bd19','ffdd41','e39619'][k%3],.26)
    }
    if(mesa)for(let k=0;k<4;k++)ball(u+7*cos(k*2),v+3,w+7*sin(k*2),1,1,1,'799bc2')
   }
  }
 }
}
function swMotion(id,t,pixel,tint,fish,light,bloom,wind){
 const {sin,cos}=Math
 for(let i=0;i<fish*85;i++){
  let x=62*sin(i*13+t*.05),z=32+7*sin(x*.088)+4*cos(i)
  if(id==='palm'){
   x=-16+29*sin(i*13);z=26+11*cos(i*27)
   let u=(t*1.5+i*.618)%1
   pixel(-25+i%9,24-u*20,11+16*u,tint('f2ffff'),4,1)
  }
  for(let j=0;j<4;j++)pixel(x+j,4,z,tint(id==='juniper'?'ffc577':i%3?'92e7cb':'fff4c3'),4,0)
 }
 if(s.season!==3){
  for(let i=0;i<light*38;i++){
   let a=i*4.1+t*.32
   if(sin(i+t*1.3)>-.1)pixel(52*sin(i*17)+8*sin(a),10+9*sin(a)+i%17,31*cos(i*3),tint('ffea88'),2,1)
  }
  if(id==='cottonwood'&&s.season!==2)for(let i=0;i<10+65*bloom;i++){
   const u=(i*.618+t*(.044+wind*.055))%1
   pixel(-33+32*sin(i)+u*(12+61*wind)+6*cos(9*u+i),98-94*u,27*cos(i*13)+6*sin(11*u),tint(s.autumn?i%2?'ffcd35':'ff982f':'fffce6'),6,s.autumn?2:1)
  }
 }
}
