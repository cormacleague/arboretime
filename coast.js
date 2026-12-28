// The two coastal scenes use the same local coordinates as the other planters.
const isCoast=()=>s.garden==='torrey'||s.garden==='redwood'
const crowns=[[-61,69,7,16],[-40,83,-12,16],[-15,70,5,14],[-6,94,-9,17],[19,107,-4,18]]
function coastalGarden(g,forest){
 const {dot,box,ball,limb,set,rand}=g
 const {sin,cos,abs,floor}=Math
 const stone='847976',cream='fff3d8',wood='693b31',pine='194939'
 // Glazed bowl with wave or brass chevron inlay.
 set(9)
 for(const x of [-56,56])for(const z of [-36,36]){
  box(x-7,-34,z-7,15,13,15,forest?'562c32':'21455a')
  box(x-7,-33,z-7,15,2,15,'e8b06d')
 }
 for(let x=-86;x<=86;x++)for(let z=-62;z<=62;z++){
  const d=((x/86)**4+(z/62)**4)**.25
  if(d>1)continue
  set(9)
  if(d<.85)dot(x,-23,z,forest?'522538':'174458')
  if(d>.81)for(let y=-23;y<4;y++){
   let r=.84+.16*(y+23)/26
   if(d>r||d<r-.03)continue
   let band=forest?abs(y+12+abs((x+z+200)%16-8)*.55)<1:abs(y+11+2*sin((x+z)*.2))<1.4
   let c=y===3||y===-20||y===-3?'eabf77':band?(forest?'6a9278':'a0e3d6'):forest?'813645':'196587'
   dot(x,y,z,c,.95-.002*x+.007*y)
  }
  if(d>.96)continue
  set(0)
  if(!forest&&z>35+4*sin(x*.076)){
   set(3);dot(x,2,z,z<39+4*sin(x*.076)?'f8e1ad':'2698ac',.9+.1*sin(z*1.6+x*.06));continue
  }
  dot(x,2,z,forest?'486041':'d7aa58',.85+.15*rand()+.11*sin(x*.14+z*.23))
 }
 // Gabled buildings. The lower front gable overlaps the tall ranch facade.
 set(8)
 function house(x,z,w,d,h,r){
  for(let y=3;y<h;y++)box(x-w,y,z,w*2+1,1,d,forest?(y%3?'8d5034':'5d342a'):(y%3?cream:'d1dbcf'))
  for(let i=-w-3;i<=w+3;i++){
   const b=h+Math.round(r*(1-abs(i)/w))
   if(b>h)box(x+i,h,z,1,b-h,d,forest?'7f4734':cream)
   box(x+i,b,z-3,1,2,d+6,forest?'392834':'21463d')
   box(x+i,b+2,z-3,1,2,d+6,forest?(i%4?'435637':'58613a'):(i%5?'6da947':'92c651'))
   if(forest&&rand()<.53)ball(x+i,b+4,z+rand()*d,3,1.5,4,'789044',.25)
  }
 }
 function pane(x,y,z,w,h){
  box(x-1,y-1,z,w+2,h+2,2,forest?'391e28':'254746')
  set(1);box(x,y,z+2,w,h,1,'ffbc58')
  set(8);box(x+floor(w/2),y,z+3,1,h,1,wood);box(x,y+floor(h/2),z+3,w,1,1,wood)
 }
 if(!forest){
  house(32,-39,21,38,38,15)
  pane(28,32,-1,8,12)
  house(18,-11,17,24,21,11)
  pane(12,7,13,12,10);pane(40,7,-1,7,12)
  box(50,3,0,4,16,1,'1b5145')
  set(0)
  for(let x=-61;x<=64;x+=12){
   box(x,3,23,2,11,2,cream)
   if(x!==-13)for(let y of [6,10])box(x,y,23,12,2,1,cream)
  }
  for(let i=0;i<13;i++)box(-13+i,4+i*.5,23-i*.5,2,2,1,cream)
  for(let y of [5,10])for(let i=0;i<13;i++)box(-13+i,y,23-i*.5,1,2,1,cream)
  for(let i=0;i<32;i++){
   let x=rand()*135-69,z=rand()*20+11
   if(abs(x+8)<10)continue
   ball(x,4,z,5,rand()*6+2,4,i%3?'738034':'4a6439',.23,2)
   for(let j=0;j<6;j++)dot(x+rand()*7-4,7+rand()*4,z+3,j%2?'ff932c':'ffd650')
  }
  set(2)
  limb([[-30,2,-6,9],[-34,25,-6,7],[-27,40,-6,6],[-29,56,-6,5],[-10,74,-7,4],[14,100,-6,2]])
  for(const [x,y,z,r] of crowns){
   limb([[-29,42,-6,4],[(x-35)*.5,y-19,z,3],[x,y-3,z,2]])
   for(let i=0;i<24;i++){
    let a=i*2.4,k=r*Math.sqrt(rand())
    if(i%5===0)limb([[x,y-8,z,1.4],[x+k*cos(a),y,z+k*sin(a),.8]])
    ball(x+k*cos(a),y+rand()*3-k*.09,z+k*sin(a)*.78,7,2+rand()*2,6,[pine,'28573b','527036','3d642e'][i%4],.33)
   }
  }
 }else{
  house(32,-35,25,40,27,20)
  pane(12,11,5,10,10);pane(41,11,5,10,10);pane(28,31,5,7,7)
  box(26,3,6,11,19,2,'40262a');box(27,4,8,9,16,1,'af5e34')
  box(34,11,9,1,2,1,'ffbd47')
  box(3,4,6,59,3,16,'854932')
  for(let x of [6,23,41,56])box(x,6,18,3,17,3,wood)
  for(let i=0;i<18;i++)box(2,25-i*.25,6+i,61,2,1,'495836')
  for(let i=0;i<3;i++)box(23,5-i,22+i*2,19,2,2,'aa6d47')
  for(let y=3;y<57;y+=3)for(let x=0;x<3;x++)box(46+x*4,y,-17,4,3,10,[stone,'685b57','a1907b'][floor(rand()*3)])
  box(45,57,-18,14,2,12,'493734')
  set(0)
  for(let i=0;i<68;i++){
   let x=rand()*144-72,z=rand()*94-47
   if(x>0&&z<30)continue
   for(let j=0;j<8;j++)for(let k=0;k<7;k++)dot(x+k*cos(j*2.4),3+k*(1.9-k*.2),z+k*sin(j*2.4),j%2?'87aa40':'43834d')
   if(i%4===0){box(x,3,z,1,4,1,cream);ball(x,7,z,3,2,3,'ea6740')}
  }
  set(3)
  for(let x=-65;x<=65;x++)for(let j=0;j<13;j++)dot(x,3,31+6*sin(x*.094)+j,j===0||j===12?stone:'438c89')
  for(let i=0;i<36;i++)ball(-58+i,8,18+i*.2,5,5,5,i===35?'dfa35e':wood,.22,2)
  set(2)
  for(const [x,z,h,r] of [[-57,-23,91,17],[-12,-34,103,18],[-34,1,134,32]]){
   for(let y=3;y<h;y++)for(let i=0;i<80;i++){
    let a=i*.079,d=r*(.25*(1-y/h)+.19*Math.exp(-y/9)+.035*sin(i*1.5))
    dot(x+d*cos(a),y,z+d*sin(a),'994a34',.87+.21*sin(i*1.5)-.21*cos(a))
   }
   for(let y=39;y<h;y+=6){
    let width=4+r*(h-y)/(h-32)
    for(let j=0;j<10;j++){
     let a=j*2.4+y,k=width*(.65+rand()*.4)
     for(let d=k*.32;d<k;d+=4){
      let u=d/k
      ball(x+d*cos(a),y+4*Math.cos(u*4)+2*sin(j),z+d*sin(a),4,4,4,[pine,'246049','467546','285b44'][j%4],.28)
     }
    }
   }
  }
 }
}
function torrey(g){coastalGarden(g,false)}
function redwood(g){coastalGarden(g,true)}
