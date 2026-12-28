const pans={}
const initial={tempo:77,shift:0,detune:0,echo:21,space:0,strings:0,pond:0,bell:0}
const patch={...initial}
let echo,space,delay
function tune(){
 if(!echo)return
 echo.gain.setTargetAtTime(patch.echo/100,ac.currentTime,.04)
 space.gain.setTargetAtTime(patch.space/100,ac.currentTime,.04)
 delay.delayTime.setTargetAtTime(40/patch.tempo,ac.currentTime,.1)
}
let levels={strings:63,wind:32,rain:0,pond:34,birds:15,bell:26,pad:0,drone:0},scale=0
const scales=[[0,2,5,7,9],[0,1,5,7,8],[0,2,4,7,9],[0,3,5,7,10]],names={strings:'Cherry · plucks',wind:'Wind',rain:'Rain',pond:'Koi · bass',birds:'Uguisu',bell:'Lantern · bells',pad:'Pavilion · pad',drone:'Pot · drone'}
let ac,master,voices={},audible=false,beat=0
let surfGain
function coastSound(){
 if(surfGain)surfGain.gain.setTargetAtTime(s.garden==='torrey'?.22:0,ac.currentTime,.4)
}
let roadGain,roadFilter,roadPan
function roadAudio(x,z,along){
 const t=ac.currentTime,pass=Math.max(0,1-(along/80)**2)**2
 roadGain.gain.setTargetAtTime(pass*.52*levels.pond/100,t,.06)
 roadFilter.frequency.setTargetAtTime(310+pass*1140+z*3,t,.08)
 if(roadPan)roadPan.pan.setTargetAtTime(Math.max(-1,Math.min(1,x/59)),t,.045)
}
function initAudio(){
 ac=new AudioContext()
 master=ac.createGain();master.gain.value=0;master.connect(ac.destination)
 delay=ac.createDelay(2);echo=ac.createGain();const feedback=ac.createGain()
 space=ac.createGain()
 const room=ac.createConvolver(),ir=ac.createBuffer(2,Math.round(ac.sampleRate*2.2),ac.sampleRate)
 for(let ch=0;ch<2;ch++){
 let a=ir.getChannelData(ch)
 for(let i=0;i<a.length;i++)a[i]=(Math.random()*2-1)*(1-i/a.length)**3.5
 }
 room.buffer=ir;room.connect(space).connect(master)
 delay.delayTime.value=40/patch.tempo;echo.gain.value=patch.echo/100;space.gain.value=patch.space/100;feedback.gain.value=.33
 delay.connect(feedback).connect(delay);delay.connect(echo).connect(master)
 for(let key of Object.keys(names)){
 let v=voices[key]=ac.createGain();if(ac.createStereoPanner){let p=pans[key]=ac.createStereoPanner();v.connect(p).connect(master)}else v.connect(master);v.gain.value=levels[key]/100
 if(['bell','strings','birds','pond','pad'].includes(key)){v.connect(delay);v.connect(room)}
 }
 window.panGarden();const noise=ac.createBuffer(1,ac.sampleRate*6,ac.sampleRate),samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 const rolling=ac.createBufferSource()
 rolling.buffer=noise;rolling.loop=true;rolling.playbackRate.value=.74
 roadFilter=ac.createBiquadFilter();roadFilter.type='bandpass';roadFilter.Q.value=.8
 roadGain=ac.createGain();roadGain.gain.value=0
 rolling.connect(roadFilter).connect(roadGain)
 if(ac.createStereoPanner){roadPan=ac.createStereoPanner();roadGain.connect(roadPan).connect(master)}else roadGain.connect(master)
 rolling.start()
 const surf=ac.createBufferSource(),filter=ac.createBiquadFilter(),wave=ac.createOscillator(),depth=ac.createGain(),swell=ac.createGain()
 surf.buffer=noise;surf.loop=true;surf.playbackRate.value=.63
 filter.type='lowpass';filter.frequency.value=1480
 surfGain=ac.createGain();surfGain.gain.value=0;coastSound()
 swell.gain.value=.55;wave.frequency.value=.092;depth.gain.value=.38
 wave.connect(depth).connect(swell.gain);surf.connect(filter).connect(swell).connect(surfGain).connect(voices.pond)
 wave.start();surf.start()
 for(let key of ['rain','wind']){
 let src=ac.createBufferSource(),filter=ac.createBiquadFilter(),lfo=ac.createOscillator(),mod=ac.createGain(),amplitude=ac.createGain()
 src.buffer=noise;src.loop=true;filter.type='bandpass';filter.frequency.value=key==='rain'?3900:490;filter.Q.value=.64
 amplitude.gain.value=key==='rain'?.14:.45
 lfo.frequency.value=key==='rain'?.093:.067;mod.gain.value=key==='rain'?580:250
 lfo.connect(mod).connect(filter.frequency);lfo.start();src.connect(filter).connect(amplitude).connect(voices[key]);src.start(0,Math.random()*4)
 const slow=ac.createOscillator(),sway=ac.createGain()
 slow.frequency.value=key==='rain'?.0223:.0137
 sway.gain.value=key==='rain'?.026:.11
 slow.connect(sway).connect(amplitude.gain);slow.start()
 }
}
function note(k,hz,at,dur,amp,type='sine',end=0){
 if(!levels[k])return
 const preset=patch[k]||0
 let attack=.026
 if(k==='strings'&&preset===1){type='sine';attack=.16;dur*=1.6}
 if(k==='strings'&&preset===2){type='square';amp*=.42;dur*=.48}
 if(k==='pond'){attack=.12;if(preset===1){type='triangle';attack=.04}else if(preset===2){type='sawtooth';amp*=.46;dur*=.38;attack=.012}}
 if(k==='bell'&&preset===1){type='triangle';dur*=.3}
 if(k==='bell'&&preset===2){type='sine';attack=.09;dur*=1.4;hz*=1.5}
 if(!preset&&k==='strings'){
  if(s.garden==='redwood'){attack=.34;type='triangle';dur=dur*1.65+.5;amp*=.73}
  if(s.garden==='torrey'){attack=.012;type='triangle';dur*=1.18}
  if(s.garden==='maple'){attack=.078;type='sine';dur*=1.45}
  if(s.garden==='sonora'){attack=.009;type='sine';dur*=.79}
 }
 if(!preset&&k==='bell'&&s.garden==='maple'){attack=.14;dur*=1.6;amp*=.78}
 let spread=k==='birds'?0:patch.detune
 let gain=ac.createGain(),e=gain.gain
 e.setValueAtTime(0,at);e.linearRampToValueAtTime(amp/(spread?2:1),at+attack);e.exponentialRampToValueAtTime(.0001,at+dur)
 gain.connect(voices[k])
 for(let cents of spread?[-spread/2,spread/2]:[0]){
 let osc=ac.createOscillator()
 osc.type=type
 if(k==='strings'&&type!=='square'){
 const drift=ac.createOscillator(),depth=ac.createGain()
 depth.gain.value=3.6;drift.frequency.value=.19+.09*Math.sin(at*.28)
 drift.connect(depth).connect(osc.detune);drift.start(at);drift.stop(at+dur+.02)
 }
 osc.frequency.setValueAtTime(hz,at);osc.detune.value=cents
 if(s.garden==='mojave'&&k==='strings'&&!preset){
 osc.detune.setValueAtTime(cents-45,at);osc.detune.linearRampToValueAtTime(cents-3,at+.12)
 osc.detune.linearRampToValueAtTime(cents,at+.23)
 const trem=ac.createOscillator(),depth=ac.createGain()
 trem.frequency.value=4.4;depth.gain.value=5;trem.connect(depth).connect(osc.detune);trem.start(at);trem.stop(at+dur)
 }
 if(end)osc.frequency.exponentialRampToValueAtTime(end,at+dur*.62)
 osc.connect(gain);osc.start(at);osc.stop(at+dur+.02)
 }
}
function pitch(n){return (s.garden==='redwood'?164.814:s.garden==='torrey'?246.942:s.garden==='sonora'?329.628:s.garden==='maple'?196:s.desert?220:293.665)*2**((patch.shift+scales[scale][(n%5+5)%5]+12*Math.floor(n/5))/12)}
function chime(){if(!audible)return;[1,2.01,3.94].forEach((p,i)=>note('bell',pitch(5)*p,ac.currentTime+.01,3-i*.4,.28/(1+i)))}
// Phrases share a contour for a few bars, then grow into a new one.
const pick=a=>a[Math.floor(Math.random()*a.length)]
let motif=[],phrase=[],cursor=0,root=0,lastTone=2,remaining=0,bar=0,nextBird=5,nextBell=3
function grow(){
 const swell=.5+.28*Math.sin(bar*.31)+.22*Math.sin(bar*.103+1)
 if(remaining<=0){
  motif=[0]
  let length=pick([4,5,6,7])
  while(motif.length<length){
   let n=motif.at(-1)+pick([-2,-1,-1,1,1,2,3])
   motif.push(n>4?2:n< -3?-1:n)
  }
  remaining=pick([2,3,4])
 }
 remaining--
 let line=motif.slice()
 if(Math.random()<.35)line.reverse()
 if(Math.random()<.28)line=line.map(x=>-x)
 const bars=pick([2,2,3,4])
 phrase=Array.from({length:bars*8},()=>[])
 let idx=0
 for(let b=0;b<bars;b++,bar++){
  if(!bar)root=0
  else if(Math.random()<.68)root=pick([0,0,2,3,4,5].filter(n=>n!==root))
  let start=b*8
  if(!b||Math.random()<.79)phrase[start].push(['pond',root-10,3.4+Math.random()*1.6,.22+.08*swell])
  if(s.garden==='torrey'){
   for(const k of [0,2,5,7])phrase[start+k].push(['strings',root+({0:-5,2:-2,5:0,7:-1})[k],2.8,.076])
  }else if(s.garden==='redwood'){
   phrase[start].push(['strings',root-4,5,.12])
   if(b%2)phrase[start+3].push(['bell',root+3,4,.059])
  }else if(s.garden==='sonora'){
   // A syncopated bass answer with short, open voicings between the melody notes.
   phrase[start+4].push(['pond',root-7,1.95,.19])
   for(const off of pick([[1,4,7],[0,3,6],[1,3,6]])){
    for(const n of [-4,-2,0])phrase[start+off].push(['strings',root+n,1.3,.044])
   }
  }else if(s.garden==='maple'){
   for(let i=0;i<3;i++)phrase[start+i].push(['strings',root+[-5,-3,-1][i],3.75,.065-i*.009])
  }
  if(bar>=nextBell){
   phrase[start+pick([0,2,5,6])].push(['bell',root+pick([2,3,5]),3.6,.09+.035*Math.random()])
   nextBell=bar+pick([3,4,5,7])
  }
  if(bar>=nextBird){
   phrase[start+pick([1,4,6])].push(['birds'])
   nextBird=bar+pick([6,8,9,12])
  }
  if(b&&Math.random()<.21-.14*swell)continue
  let beatInBar=b?pick([0,0,1,2,3]):0
  while(beatInBar<8){
   let n=root+line[idx++%line.length]
   while(n>lastTone+3)n-=5
   while(n<lastTone-3)n+=5
   if(n< -2)n+=5
   if(n>7)n-=5
   if(n===lastTone&&idx>1)n+=n>4?-1:1
   lastTone=n
   phrase[start+beatInBar].push(['strings',n,1.7+Math.random()*1.25,.11+.06*swell+.035*Math.random()])
   beatInBar+=swell>.6?pick([1,2,2,3,4]):pick([2,3,3,4,5])
  }
 }
 cursor=0
}
// Independent whistle contours, outside the garden's musical tuning.
let lastSong=-100,songSpeed=1
function sing(at,manual=false){
 if(!audible||!levels.birds||at-lastSong<(manual?1.7:9))return
 lastSong=at;songSpeed=.91+Math.random()*.16
 const base=.94+Math.random()*.11
 function whistle(offset,length,frequencies,volume){
 const o=ac.createOscillator(),g=ac.createGain(),start=at+offset*songSpeed,d=length*songSpeed
 const curve=Float32Array.from(frequencies,f=>f*base)
 o.frequency.setValueCurveAtTime(curve,start,d)
 g.gain.setValueAtTime(0,start)
 g.gain.linearRampToValueAtTime(volume,start+Math.min(.065,d*.21))
 g.gain.exponentialRampToValueAtTime(volume*.78,start+d*.76)
 g.gain.linearRampToValueAtTime(0,start+d)
 o.connect(g).connect(voices.birds);o.start(start);o.stop(start+d+.005)
 }
 if(s.garden==='torrey'){
  for(const i of [0,.32])whistle(i,.21,[570,1040,820,510,350],.083)
  return
 }
 if(s.garden==='redwood'){
  // Stylized drops on the forest floor.
  for(const i of [0,.41,.68])whistle(i,.14,[430,850,935,970],.07)
  return
 }
 if(s.desert){
 if(s.season===0)for(let j=0;j<5;j++)whistle(j*.27,.215,[580-j*42,605-j*42,552-j*42],.12)
 if(s.season===1)for(let j=0;j<2;j++)for(let i=1;i<6;i++)whistle(j*.7,.37,[230*i,280*i,210*i,175*i],.10/i)
 if(s.season===2)for(let j=0;j<3;j++)whistle(j*.33,.125,[122,72,47],.42)
 if(s.season===3){whistle(0,1.64,[360,580,690,705,680,690,630,440],.113);whistle(.02,1.56,[720,1160,1380,1410,1360,1380,1260,880],.023)}
 return
 }
 if(s.season===2){
 for(let j=0;j<3;j++)for(let i=0;i<6;i++){
 let at=j*.49+i*.047
 whistle(at,.049,[670,870,710,550],.144-i*.009)
 whistle(at,.043,[1340,1740,1420,1100],.056)
 }
 return
 }
 if(s.season===1){
 for(let j=0;j<3;j++)for(let i=0;i<5;i++)whistle(j*.51+i*.039,.032,[3580,3710,3640],.054)
 return
 }
 if(s.season===3){
 whistle(0,.17,[2870,3200,2410],.074)
 whistle(.24,.18,[2970,3260,2350],.064)
 whistle(.89,.31,[2550,2790,2310,2000],.073)
 return
 }
 whistle(0,.63,[1330,1450,1490,1500,1506,1510,1518,1525,1520,1528,1540,1580,1640],.125)
 whistle(.73,.125,[1460,1640,1910,2100,2050],.14)
 whistle(.89,.14,[2150,2770,3060,2690,2400],.097)
 whistle(1.06,.29,[2090,2660,2890,2600,2240,1880,1630,1490],.12)
}
// Long, overlapping voices. Retune by fading banks instead of bending a held chord.
let bedKey='',bed=[],nextChord=0,chord=0
function atmosphere(t){
 const key=[s.garden,scale,patch.shift,patch.detune].join('/')
 const changed=key!==bedKey
 if(changed){bedKey=key;chord=0}
 for(const k of ['pad','drone']){
  const pad=k==='pad'
  if(!changed&&(!pad||t<nextChord))continue
  const fade=changed?1.7:4
  if(bed[k]){
   const {gain,nodes}=bed[k]
   gain.gain.setTargetAtTime(0,t,fade/4)
   for(const node of nodes)node.stop(t+fade*2)
  }
  if(pad){
   if(!changed)chord=pick([0,1,2,3].filter(i=>i!==chord))
   nextChord=t+pick([16,20,24])*60/patch.tempo
  }
  const gain=ac.createGain(),nodes=[]
  bed[k]={gain,nodes}
  gain.gain.value=0;gain.gain.setTargetAtTime(1,t,fade/4)
  gain.connect(voices[k])
  const notes=pad?[[-5,-2,2],[-5,-1,3],[-3,0,4],[-5,-2,1]][chord]:[-10,-7,-5]
  notes.forEach((n,i)=>{
   const amp=ac.createGain(),lfo=ac.createOscillator(),depth=ac.createGain()
   amp.gain.value=(pad?.051:[.102,.036,.03][i])
   depth.gain.value=amp.gain.value*.32
   lfo.frequency.value=(pad?.039:.019)+i*.007+Math.random()*.009
   lfo.connect(depth).connect(amp.gain);amp.connect(gain)
   lfo.start(t);nodes.push(lfo)
   for(const sign of [-1,1]){
    const o=ac.createOscillator()
    o.type=(s.desert?sign===1:i===1&&sign===1)?'triangle':'sine'
    o.frequency.value=pitch(n)
    o.detune.value=sign*((pad?3:1.2)+patch.detune*.35)
    o.connect(amp);o.start(t);nodes.push(o)
   }
  })
 }
}
function schedule(at){
 if(s.garden==='redwood'&&levels.bell){
  for(let j=0;j<5;j++)if(Math.random()<.44){
   const hz=320+Math.random()*1100
   note('bell',hz,at+Math.random()*.44,.071,.026,'triangle',hz*.18)
  }
 }
 if(cursor>=phrase.length)grow()
 for(let [k,n,d,v] of phrase[cursor++]){
 let t=at+.017*Math.random()
 if(s.garden==='sonora'&&cursor%2===0)t+=.036
 if(k==='birds'){
 sing(t)
 }else if(k==='strings'){
 let f=pitch(n)
 note(k,f,t,d,v,'triangle')
 if(s.garden==='redwood'&&!patch.strings){
  note(k,f*.5,t,3.9,v*.41)
  note(k,f*2.002,t+.09,2.4,v*.09)
 }else if(s.garden==='torrey'&&!patch.strings){
  note(k,f*2.001,t,.96,v*.29)
  note(k,f*3,t,.36,v*.11)
 }else if(s.garden==='sonora'&&!patch.strings){
  note(k,f*2.003,t,.61,v*.24)
  note(k,f*3.996,t,.23,v*.12)
 }else if(s.garden==='maple'&&!patch.strings){
  note(k,f*2.001,t+.02,1.3,v*.15)
  note(k,f*.5,t,2.5,v*.21)
 }else note(k,f*2.002,t,.5,v*(.13+.09*Math.sin(at*.14)))
 }else note(k,pitch(n),t,d,v)
 }
}
setInterval(()=>{
 if(!audible||ac.state!=='running')return
 let t=ac.currentTime;atmosphere(t);if(beat<t)beat=t+.035
 while(beat<t+.16){schedule(beat);beat+=30/patch.tempo}
},55)
async function toggleAudio(){
 try{
 if(!ac)initAudio()
 if(!audible)await ac.resume()
 audible=!audible
 master.gain.setTargetAtTime(audible?.64:0,ac.currentTime,.045)
 if(audible){beat=ac.currentTime+.05;sing(beat+.28,true)}else setTimeout(()=>{if(!audible)ac.suspend()},400)
 }catch{audible=false;notify('Tap again to enable sound')}
 updateSound()
}
