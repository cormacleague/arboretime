// Scale degree 0 is the tonic. Existing scale indices stay stable for saved mixes.
const scaleNames=['Yo','In','Major pentatonic','Minor pentatonic','Hirajoshi','Iwato','Major','Mixolydian','Lydian','Dorian','Aeolian','Melodic minor','Blues','Suspended pentatonic']
scales.push([0,2,3,7,8],[0,1,5,6,10],[0,2,4,5,7,9,11],[0,2,4,5,7,9,10],[0,2,4,6,7,9,11],[0,2,3,5,7,9,10],[0,2,3,5,7,8,10],[0,2,3,5,7,9,11],[0,3,5,6,7,10],[0,2,5,7,10])
// Persisted season order is spring, autumn, summer, winter.
const modesByTree={sakura:[0,1,4,1],maple:[4,0,1,5],torrey:[8,9,7,2],redwood:[8,10,9,13],sonora:[8,11,6,6],mojave:[9,12,7,3]}
for(const [id,entry] of Object.entries(southwest))modesByTree[id]=entry[9]
const stations=['Original','16-bit','Lo-fi','Analog','Ambient','Acoustic','CRT']
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x))
const musical=k=>['strings','pond','bell','pad','drone'].includes(k)
const channels=Object.keys(levels)
function defaultLayer(k){
 const wet=['wind','rain','drone'].includes(k)?0:100
 return {cut:100,q:0,pan:0,echo:wet,space:wet,detune:0,texture:50,locked:false,
  waves:{level:k==='rain'?'Pulse':'Wander',cut:'Wave',pan:'Wander',echo:'Off',space:'Off',detune:'Off'}}
}
function factory(id){
 return {radio:{station:0,visual:0,link:true,intensity:80,tone:50,room:50},
  composer:{seed:1+Object.keys(modesByTree).indexOf(id)*147,swing:id==='sonora'?31:5,density:id==='redwood'?36:55,complexity:id==='sonora'?75:43,wander:42},
  drift:{mode:'Off',speed:42,depth:42,style:'Gentle'},amount:'Gentle',
  layers:Object.fromEntries(channels.map(k=>[k,defaultLayer(k)]))}
}
let studio,skyShade=0,skyRose=0,undoState=null
const live={},buses={},weather={}
function loadStudio(){
 s.studios??={}
 studio=s.studios[s.garden]??=factory(s.garden)
 undoState=null
 restartScore()
 applyLook()
 modulate()
}
function dayEnergy(){
 return s.garden==='sakura'?1:1-.49*skyShade-.29*skyRose
}
function driftTime(){
 let d=studio.drift,sync=d.mode==='Focus'&&s.mode!==1
 let elapsed=sync?(s.elapsed+delta(Date.now()))/1000:performance.now()/1000
 const progress=sync?clamp(elapsed*1000/duration()):0
 const shape=sync?(s.break?.12:.33+.67*Math.sin(Math.PI*Math.pow(progress,.82))):1
 return {time:elapsed*2**((d.speed-50)/25),shape,depth:d.mode==='Off'?0:d.depth/100*({Gentle:.47,Adventurous:.74,Wild:1}[d.style])}
}
function movement(type,t,i){
 const a=t/(9+i%11*3.7)+i*1.93
 if(type==='Wave')return Math.sin(a)
 if(type==='Pulse')return 1-2*((1+Math.cos(a*.58+Math.sin(a*.26)))*.5)**5
 if(type==='Wander')return .5*Math.sin(a*.69)+.32*Math.cos(a*1.67)+.18*Math.sin(a*.14)
 return 0
}
function glide(param,value,smoothing=.12){param.setTargetAtTime(value,ac.currentTime,smoothing)}
function modulate(){
 const {depth,time,shape}=driftTime(),r=studio.radio,style=r.station
 const day=dayEnergy()
 for(const [i,k] of channels.entries()){
  const p=studio.layers[k],amount=p.locked?0:depth
  const wave=(key,j)=>amount*movement(p.waves[key],time,i+1+j*7)
  const strength=p.waves.level==='Off'?1:1-amount*(musical(k)?1-shape:0)
  let v=levels[k]*strength*(p.waves.level==='Off'?1:1-(amount+wave('level',0))*.48)
  live[k]=v
  const bus=buses[k]
  if(!bus)continue
  const brightness=clamp((p.cut-100)/100+wave('cut',1)*.25+(r.tone-50)/100+1-(amount&&p.waves.cut!=='Off'?.14:0),0,1)
  const freq=150*125**brightness*[1,.58,.21,.62,.36,.84,.31][style]*(.72+.28*day)
  glide(bus.volume.gain,v/100*(musical(k)?.64+.36*day:1))
  glide(bus.filter.frequency,clamp(freq,100,ac.sampleRate*.46))
  glide(bus.filter.Q,.15+p.q*.052)
  if(bus.pan)glide(bus.pan.pan,clamp(p.pan/100+wave('pan',2)*.54,-1,1))
  for(const fx of ['echo','space']){
   const x=fx==='space'
   const send=clamp(p[fx]/100+wave(fx,x?3:4)*.6)
   glide(bus[fx].gain,send*(x?Math.sqrt(patch.space/85)*(.3+1.4*r.room/100)*(style===4?1.6:1):Math.sqrt(patch.echo/65)*(style===3?1.35:1)))
  }
  bus.cents=p.detune+wave('detune',5)*10
  if(weather[k])glide(weather[k].playbackRate,.4+1.2*p.texture/100)
  for(const osc of bus.held)glide(osc.detune,osc.offset+bus.cents)
 }
 if(ac&&masterFilter){
  glide(masterFilter.frequency,[20000,10200,5200,13500,9100,16500,7200][style])
  glide(grit.gain,[0,.014,.038,.13,0,0,.065][style])
  glide(hiss.gain,[0,0,.005,0,0,0,.003][style])
 }
}
let masterFilter,grit,hiss
function audioRack(room,noise){
 masterFilter=ac.createBiquadFilter()
 const limiter=ac.createDynamicsCompressor()
 limiter.threshold.value=-12;limiter.ratio.value=9;limiter.attack.value=.004
 masterFilter.connect(limiter).connect(ac.destination)
 master.connect(masterFilter)
 const drive=ac.createWaveShaper()
 drive.curve=Float32Array.from({length:512},(_,i)=>Math.tanh(4*(i/255.5-1)))
 grit=ac.createGain();grit.gain.value=0;master.connect(drive).connect(grit).connect(masterFilter)
 hiss=ac.createGain();hiss.gain.value=0
 const source=ac.createBufferSource();source.buffer=noise;source.loop=true;source.connect(hiss).connect(master);source.start()
 for(const k of channels){
  let input=voices[k]=ac.createGain(),volume=ac.createGain(),filter=ac.createBiquadFilter()
  let pan=ac.createStereoPanner?.(),out=pan||filter
  input.connect(volume).connect(filter);if(pan)filter.connect(pan)
  const bus=buses[k]={volume,filter,pan,space:ac.createGain(),echo:ac.createGain(),held:new Set(),cents:0}
  out.connect(bus.space).connect(room);out.connect(bus.echo).connect(delay)
  if(pan){pans[k]=ac.createStereoPanner();out.connect(pans[k]).connect(master)}else out.connect(master)
 }
 modulate();tune();window.panGarden()
}
function degree(n){
 const mode=scales[scale],count=mode.length
 return mode[(n%count+count)%count]+12*Math.floor(n/count)
}
let seed=1,theme=[],scoreBar=0,melody=[],beatPos=0,barRoot=0
function randomNote(){
 seed=(Math.imul(seed,1664525)+1013904223)>>>0
 return seed/4294967296
}
function choice(arr){return arr[Math.floor(randomNote()*arr.length)]}
function restartScore(){
 seed=studio.composer.seed>>>0;theme=[];scoreBar=beatPos=barRoot=0;melody=[];bedKey=''
}
function harmony(root){
 const n=scales[scale].length,rich=studio.composer.complexity
 const intervals=n===7?[0,2,4,6,8]:n===6?[0,2,4,5,7]:[0,1,3,5,7]
 return intervals.slice(0,rich<25?2:rich<54?3:rich<74?4:5).map(x=>root+x-n)
}
function makeBar(){
 const n=scales[scale].length,c=studio.composer,id=s.garden
 const japan=['sakura','maple'].includes(id),jazz=id==='sonora',rock=id==='mojave'
 const {depth,shape,time}=driftTime(),pulse=.5+.5*Math.sin(time*.027)
 const density=clamp((.15+c.density*.01)*dayEnergy()*(1-depth*(1-shape*(.7+.3*pulse))),.035,.96)
 let events=Array.from({length:8},()=>[])
 const add=(i,...args)=>events[i].push(args)
 const order=jazz?[0,5,1,4,2,5,1,4]:rock?[0,0,n-1,3]:japan?[0,0,2,1,0,3,2,0]:[0,3,1,4,0,2,3,1]
 let root=order[scoreBar%order.length]%n
 if(scoreBar%4&&randomNote()<c.wander*.004)root=choice([0,1,2,n-2])
 if(shape<.43)root=0
 barRoot=root
 if(!theme.length||scoreBar%32===0&&randomNote()<c.wander/100){
  theme=[0]
  for(let j=1;j<8;j++)theme.push(clamp(theme.at(-1)+choice([-2,-1,1,1,2]),-2,n-1))
 }
 const line=theme.slice()
 if(scoreBar%8&&randomNote()<c.wander/100)line.reverse()
 const bass=root-2*n
 add(0,'pond',bass,rock?1.4:3.9,.22)
 if(jazz||rock){
  const chord=harmony(root)
  for(const j of [2,4,6])if(randomNote()<density)add(j,'pond',bass+choice([0,2,n-3]),1.35,.16)
  for(const j of jazz?[1,4,7]:[0,5])if(randomNote()<density)
   for(const note of jazz?chord:[root-n,root-3])add(j,'strings',note,rock?2:1.25,.052)
  if(dayEnergy()>.57)for(let i=0;i<8;i++)if(randomNote()<density)add(i,'beat',i,0,rock?.081:.037)
 }else if(id==='palm'){
  for(let i of [0,3,6])if(randomNote()<density)add(i,'strings',root-n+choice([0,2,3]),.72,.093)
  for(let i of [2,5])if(randomNote()<density)add(i,'bell',root+n+choice([0,2]),.62,.044)
 }else if(id==='juniper'){
  if(scoreBar%2===0)add(0,'strings',root-n,5,.093)
  if(randomNote()<density)add(5,'strings',root+2,3,.073)
 }else if(id==='cottonwood'){
  const chord=harmony(root)
  for(let i of [0,2,3,5,7])if(!i||randomNote()<density)add(i,'strings',chord[[0,0,1,2,0,1,0,2][i]%chord.length],3.2,.073)
 }else if(id==='torrey'||id==='maple'){
  const chord=harmony(root)
  for(const j of [0,2,5,7])if(randomNote()<density)add(j,'strings',choice(chord),2.8,.069)
 }else if(id==='redwood')add(0,'strings',root-n,4.9,.105)
 const transpose=scoreBar%8===0?0:root>n/2?root-n:root
 for(let i=0;i<8;i++){
  if(i&&randomNote()>density*(i%2?.29:.72))continue
  let a=line[i]+transpose
  if(randomNote()<c.wander*.003&&scoreBar%8)a+=choice([-1,1])
  if(a>n+1)a-=n
  if(a< -2)a+=n
  if(!i&&scoreBar%4===3)a=0
  if(i||scoreBar%2===0||randomNote()<density)add(i,'strings',a,japan?3.5:2.35,.11+randomNote()*.042)
 }
 if(scoreBar%4===0||randomNote()<density*.19)add(choice([0,3,5]),'bell',root+choice([2,3,n]),3.2,.092)
 if(s.season===3&&isCoast()&&scoreBar%2===0)add(6,'bell',n+2,1.6,.07)
 if(scoreBar%5===2&&randomNote()<.78)add(choice([1,4]),'birds')
 scoreBar++
 return events
}
function percussion(i,at,v){
 if(!levels.strings)return
 if(i%4===0){note('pond',125,at,.19,v*1.7,'sine',48);return}
 const hit=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
 hit.buffer=weather.rain.buffer;filter.type='highpass';filter.frequency.value=i%2?6800:2100
 gain.gain.setValueAtTime(v,at);gain.gain.exponentialRampToValueAtTime(.0001,at+(i%2?.075:.21))
 hit.connect(filter).connect(gain).connect(voices.strings);hit.start(at,Math.random());hit.stop(at+.24)
}
