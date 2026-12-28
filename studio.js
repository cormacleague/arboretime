const die='<svg class="ivory" viewBox="0 0 16 16" aria-hidden="true"><path fill="#fff2d2" d="M2 0h12v2h2v12h-2v2H2v-2H0V2h2z"/><path fill="#124243" d="M3 3h3v3H3zm7 0h3v3h-3zM6.5 6.5h3v3h-3zM3 10h3v3H3zm7 0h3v3h-3z"/></svg>'
const diceButton=(id,label)=>'<button class="dice" id="'+id+'" title="'+label+'" aria-label="'+label+'">'+die+'</button>'
const strengths=['Gentle','Adventurous','Wild'],waves=['Off','Wave','Wander','Pulse']
const roll=n=>Math.floor(Math.random()*n)
const options=(items,value)=>items.map((x,i)=>'<option '+(value===i||x===value?'selected':'')+'>'+x+'</option>').join('')
function menu(label,id,items,value){
 return '<label class="choice">'+label+'<select id="'+id+'">'+options(items,value)+'</select></label>'
}
function slider(name,id,val,min=0,max=100,unit='%'){
 return '<div class="control"><label for="'+id+'">'+name+'</label><input type="range" id="'+id+'" min="'+min+'" max="'+max+'" value="'+val+'"><output data-unit="'+unit+'">'+val+unit+'</output></div>'
}
function range(id,obj,key,fn){
 $(id).oninput=e=>{
  const o=e.target.nextElementSibling
  obj[key]=+e.target.value;o.textContent=obj[key]+o.dataset.unit
  fn?.();modulate();save()
 }
}
const scaleMenu=()=>menu('Scale','scale',scaleNames,scale)
function bindScale(){
 $('scale').onchange=e=>{
  scale=s.seasonScales[s.season]=e.target.selectedIndex;restartScore();save();chime()
 }
}
const play='<button id="listen" class="primary"></button>'
function bindPlay(){
 $('listen').onclick=toggleAudio;updateSound()
}
function snapshot(){
 return structuredClone({studio,levels,patch,scales:s.seasonScales,remembered})
}
function restore(config){
 studio=s.studios[s.garden]=structuredClone(config.studio)
 Object.assign(levels,config.levels);Object.assign(patch,config.patch);Object.assign(remembered,config.remembered)
 s.seasonScales=[...config.scales];scale=s.seasonScales[s.season]
}
function revise(action,render,reroll=false){
 const top=$('panel').scrollTop
 if(action){undoState=snapshot();action()}else if(undoState){restore(undoState);undoState=null}
 applyLook();tune();modulate();save();restartScore();reframe();icons()
 render();$('panel').scrollTop=top
 if(reroll&&motion)$('inside').querySelectorAll('.dice svg').forEach(el=>el.animate([{transform:'rotate(-150deg) scale(.65)'},{transform:'none'}],{duration:340}))
}
function toolbar(id,label){
 return '<div class="minirow">'+diceButton(id,label)+'<button id="revert" '+(undoState?'':'disabled')+'>Undo</button><button id="restore">Reset</button></div>'
}
function bindBar(id,randomize,reset,render){
 $(id).onclick=()=>revise(randomize,render,true)
 $('restore').onclick=()=>revise(reset,render)
 $('revert').onclick=()=>revise(null,render)
}
function randomLayer(k){
 const p=studio.layers[k],amount=strengths.indexOf(studio.amount)
 if(p.locked)return
 const choose=(key,low,high)=>{
  let target=low+roll(high-low+1)
  p[key]=Math.round(p[key]+[.19,.69,1][amount]*(target-p[key]))
 }
 choose('cut',amount===2?24:52,100);choose('q',0,amount===2?80:43)
 choose('pan',-32-amount*25,32+amount*25)
 choose('echo',0,35+amount*27);choose('space',0,70+amount*15)
 if(tones[k]&&amount)patch[k]=(patch[k]+1+roll(2))%3
 if(musical(k))choose('detune',-5-amount*6,5+amount*6)
 if(textured(k))choose('texture',8,95)
}
function resetLayer(k){
 studio.layers[k]=defaultLayer(k)
 if(tones[k])patch[k]=0
}
const textured=k=>['wind','rain','pad','drone'].includes(k)
function mixer(expanded=''){
 const render=()=>mixer(expanded)
 const rows=channels.map(k=>{
  const id=k+'edit'
  let row=rowHTML(k,k).replace(/<label.*?<\/label>/,'<button class="expand" id="'+id+'" aria-expanded="'+(k===expanded)+'">'+names[k]+(studio.layers[k].locked?' •':'')+'</button>').replace('type="range"','aria-label="'+names[k]+' volume" type="range"')
  return '<div class="voice">'+row+'</div>'+(k===expanded?'<div id="detail"></div>':'')
 }).join('')
 openPanel('Garden sounds',scaleMenu()+'<div class="minirow">'+menu('Dice','strength',strengths,studio.amount)+toolbar('allDice','Randomize unlocked layers')+'</div>'+rows+'<div class="row">'+play+'<button id="call">Hear '+names.birds+'</button></div><p>Tap a picture to mute, or a name to edit. Dice keep volumes and mutes. Reset restores the garden’s mix and seasonal scales. Locked layers stay put.</p>'+presetPanel())
 bindScale();bindPlay();bindPresets()
 $('strength').onchange=e=>{studio.amount=e.target.value;save()}
 bindBar('allDice',()=>channels.forEach(randomLayer),()=>{
  const def=defaultMix(s.garden)
  for(const k of channels)if(!studio.layers[k].locked){
   resetLayer(k);levels[k]=def.levels[k]||0;remembered[k]=levels[k]||35
  }
  s.seasonScales=[...modesByTree[s.garden]];scale=s.seasonScales[s.season]
 },render)
 for(const k of channels){
  bind(k,k)
  $(k+'edit').onclick=()=>{
   mixer(expanded===k?'':k)
   $(k+'edit').focus({preventScroll:true})
   if(expanded!==k)$(k+'edit').scrollIntoView({block:'start'})
  }
 }
 if(expanded)detailsFor(expanded,render)
 $('call').onclick=()=>{closePanel();callBird()};icons()
}
function detailsFor(k,render){
 const p=studio.layers[k]
 const specs={cut:['Filter'],q:['Resonance'],echo:['Echo'],space:['Reverb'],pan:['Pan',-100,100]}
 if(musical(k))specs.detune=['Detune',-30,30,' ¢']
 if(textured(k))specs.texture=[musical(k)?'Harmonics':'Texture']
 const locked=p.locked
 $('detail').innerHTML='<div class="minirow">'+diceButton('single','Randomize '+names[k])+'<button id="lock" aria-pressed="'+locked+'">'+(locked?'Locked':'Lock')+'</button><button id="wave">∿ Drift</button><button id="clearLayer">Reset</button></div>'+
 (tones[k]?menu('Voice','voiceType',tones[k].slice(1),patch[k]):'')+
 Object.entries(specs).map(([key,[title,a,b,u]])=>slider(title,'layer'+key,p[key],a,b,u)).join('')+
 '<div id="wavesPanel" hidden><p id="driftHint"></p>'+Object.keys(p.waves).filter(x=>musical(k)||x!=='detune').map(key=>menu(key==='level'?'Volume':specs[key][0],'wave'+key,waves,p.waves[key])).join('')+'</div>'
 for(let key in specs)range('layer'+key,p,key)
 if(tones[k])$('voiceType').onchange=e=>{patch[k]=e.target.selectedIndex;save()}
 $('lock').onclick=()=>{p.locked=!p.locked;modulate();save();render()}
 $('single').disabled=$('clearLayer').disabled=locked
 $('single').onclick=()=>revise(()=>randomLayer(k),render,true)
 $('clearLayer').onclick=()=>revise(()=>resetLayer(k),render)
 $('wave').onclick=()=>{
  $('wavesPanel').hidden=!$('wavesPanel').hidden
  $('driftHint').textContent=p.locked?'Unlock this layer to allow Drift.':studio.drift.mode==='Off'?'Drift is off. Start it in Gardener.':'Drift is running. Pick a movement for each control.'
  if(!$('wavesPanel').hidden)$('wavesPanel').scrollIntoView({block:'nearest'})
 }
 for(const key in p.waves)if($('wave'+key))$('wave'+key).onchange=e=>{p.waves[key]=e.target.value;save();modulate()}
}
function presetPanel(){
 return '<details><summary>Saved mixes</summary><form id="saveMix"><input required id="mixName" maxlength="36" aria-label="Mix name" placeholder="Name this mix"><button>Save</button></form><div id="saved"></div></details>'
}
function bindPresets(){
 s.presets??={};const list=s.presets[s.garden]??=[]
 function draw(){
  $('saved').replaceChildren()
  for(const [i,item] of list.entries()){
   const line=document.createElement('div'),load=document.createElement('button'),remove=document.createElement('button')
   line.className='row';load.textContent=item.name;remove.textContent='Delete'
   load.onclick=()=>revise(()=>restore(item.value),()=>mixer())
   remove.onclick=()=>{if(remove.textContent==='Delete'){remove.textContent='Confirm';return}list.splice(i,1);save();draw()}
   line.append(load,remove);$('saved').append(line)
  }
 }
 $('saveMix').onsubmit=e=>{
  e.preventDefault();const name=$('mixName').value.trim();if(!name)return
  list.unshift({name,value:snapshot()});save();draw();$('mixName').value=''
 }
 draw()
}
const composition={tempo:['Tempo',44,150,' bpm'],shift:['Pitch shift',-12,12,' st'],swing:['Swing',0,100],density:['Density'],complexity:['Complexity'],wander:['Wander']}
const effects={detune:['Detune',0,40,' ¢'],echo:['Echo',0,65],space:['Reverb',0,85]}
function gardenerPanel(){
 const c=studio.composer,d=studio.drift
 function group(fields){
  return Object.entries(fields).map(([k,[text,min,max,unit]])=>slider(text,'p'+k,k in c?c[k]:patch[k],min,max,unit)).join('')
 }
 openPanel('Gardener','<div class="minirow"><div class="keeperBar">'+gardener+'</div>'+toolbar('composerDice','Randomize composition')+'</div>'+
 '<section class="driftBox">'+menu('∿ Drift','driftMode',['Off','Free','Focus'],d.mode)+'<div id="driftOptions" '+(d.mode==='Off'?'hidden':'')+'>'+
 slider('Depth','depth',d.depth)+slider('Speed','speed',d.speed)+menu('Character','character',strengths,d.style)+
 travelControls()+'<p>Free evolves continuously. Focus builds and settles with the timer, easing back on breaks. Chess Plus uses Free. Customize movement under Sounds.</p></div></section>'+
 scaleMenu()+group(composition)+'<label class="choice">Seed<input id="seedNumber" type="number" min="1" max="999999" value="'+c.seed+'"></label>'+
 '<details><summary>Master effects</summary>'+group(effects)+'</details>'+play+'<p>A seed recalls the melodic pattern. Change voices and layer effects in Sounds.</p>')
 bindPlay();bindScale();bindTravel()
 for(let k of [...Object.keys(composition),...Object.keys(effects)])range('p'+k,k in c?c:patch,k,tune)
 $('seedNumber').onchange=e=>{e.target.value=c.seed=clamp(Math.round(+e.target.value),1,999999);restartScore();save()}
 $('driftMode').onchange=e=>{d.mode=e.target.value;$('driftOptions').hidden=d.mode==='Off';modulate();save();reframe()}
 for(const key of ['speed','depth'])range(key,d,key)
 $('character').onchange=e=>{d.style=e.target.value;save()}
 bindBar('composerDice',()=>{
  Object.assign(c,{swing:roll(65),density:25+roll(57),complexity:20+roll(74),wander:roll(95),seed:1+roll(999999)})
  patch.tempo=55+roll(60);scale=s.seasonScales[s.season]=pick(modesByTree[s.garden])
 },()=>{
  studio.composer=factory(s.garden).composer;studio.drift=factory(s.garden).drift
  const def=defaultMix(s.garden).patch
  for(const k of ['tempo','shift',...Object.keys(effects)])patch[k]=def[k]
  scale=s.seasonScales[s.season]=modesByTree[s.garden][s.season]
 },gardenerPanel)
}
$('keeper').onclick=gardenerPanel
// Keep the garden itself interactive; only its pixels get the station treatment.
let animationTime=0,lastFrame=0
function sceneTime(ms){
 const r=studio.radio
 animationTime+=(ms-lastFrame)*(r.visual===4?1-.006*r.intensity:1)
 lastFrame=ms
 return animationTime/1000
}
function stationPixels(buf,w,h){
 const {visual,intensity}=studio.radio
 if(!intensity||![1,2,6].includes(visual))return
 const mix=intensity*.01
 for(let i=0;i<buf.length;i++){
  const c=buf[i];if(!c)continue
  const x=i%w,y=Math.floor(i/w)
  let r=c&255,g=(c>>8)&255,b=(c>>16)&255
  if(visual===1){
   const d=(x%2===y%2?6:-6)
   r+=mix*(Math.round((r+d)/32)*32-r)
   g+=mix*(Math.round((g+d)/32)*32-g)
   b+=mix*(Math.round((b+d)/32)*32-b)
  }else if(visual===2){
   let q=Math.imul(i+1,1597334677);q=(q^(q>>>13))&15
   const noise=(q-7)*mix;r+=noise;g+=noise;b+=noise
  }else{
   const scan=1-mix*((y%3===0?.25:0)+.23*((x/w-.5)**2+(y/h-.5)**2))
   r=scan*(r+mix*((buf[i+1]&255)-r)*.47);g*=scan;b=scan*(b+mix*(((buf[i-1]>>16)&255)-b)*.47)
  }
  buf[i]=0xff000000|clamp(r,0,255)|(clamp(g,0,255)<<8)|(clamp(b,0,255)<<16)
 }
}
function applyLook(){
 const r=studio.radio,v=r.visual,f=r.intensity*.01
 canvas.style.filter=(!v||!f)?'none':[
  '', 'saturate('+(1+f*.46)+') contrast('+(1+f*.12)+')',
  'sepia('+f*.29+') saturate('+(1-f*.32)+') contrast('+(1-f*.24)+')',
  'saturate('+(1+f*.6)+') drop-shadow(0 0 '+f*14+'px #ffb56966)',
  'contrast('+(1-f*.22)+') brightness('+(1+f*.24)+') drop-shadow(0 0 '+f*20+'px #c8eaff88)',
  'sepia('+f*.24+') contrast('+(1+f*.15)+') saturate('+(1-f*.14)+')',
  'saturate('+(1+f*.55)+') contrast('+(1+f*.16)+')'
 ][v]
 canvas.style.borderRadius=v===6?f*14+'%':'0'
 document.body.dataset.dial=String(r.station)
 $('radio').title='Radio · '+stations[r.station]
 $('radio').setAttribute('aria-label',$('radio').title)
 reframe()
}
$('radio').innerHTML='<svg viewBox="0 0 24 22" aria-hidden="true" style="shape-rendering:crispEdges;stroke:none"><path fill="#fff2cf" d="M4 7L19 0h3L6 8zM2 6h20v15H2z"/><path fill="currentColor" d="M1 7h22v13H1z"/><path fill="#193839" d="M3 9h18v4H3zm0 6h10v1H3zm0 2h10v1H3z"/><path fill="#ffb57c" d="M9 9h2v4H9zm7 6h4v3h-4z"/><path fill="#ffe6aa" d="M4 10h4v1H4zm8 0h8v1h-8z"/></svg>'
function stationPanel(){
 const r=studio.radio
 const design='<div class="cabinet"><div class="speaker"></div><div class="receiver"><div id="frequency"></div><div class="meter"></div><input aria-label="Tune station" id="tuner" type="range" min="0" max="6" value="'+r.station+'"></div><button id="dial" aria-label="Next station"><i></i></button></div>'
 openPanel('Radio',design+'<div class="buttons">'+stations.map((x,i)=>'<button id="tune'+i+'">'+x+'</button>').join('')+'</div>'+
 '<div class="minirow">'+play+toolbar('stationDice','Randomize station')+'</div>'+
 slider('Tone','tone',r.tone)+slider('Space','room',r.room)+
 '<label class="choice">Link sound and visuals<input id="linked" type="checkbox" '+(r.link?'checked':'')+'></label>'+
 menu('Visuals','visual',stations,r.visual)+slider('Intensity','intensity',r.intensity)+
 '<p>Stations change the instruments and garden colors. Unlink them to mix styles. Original keeps the garden’s usual look.</p>')
 function tuneTo(i){
  r.station=i;if(r.link)r.visual=i
  $('visual').parentNode.hidden=r.link;$('visual').selectedIndex=r.visual
  $('frequency').textContent=stations[i]
  $('tuner').value=i;$('dial').style.transform='rotate('+(-125+i*42)+'deg)'
  stations.forEach((x,j)=>$('tune'+j).setAttribute('aria-pressed',i===j))
  applyLook();modulate();save()
 }
 stations.forEach((x,i)=>$('tune'+i).onclick=()=>tuneTo(i))
 $('dial').onclick=()=>tuneTo((r.station+1)%stations.length)
 $('tuner').oninput=e=>tuneTo(+e.target.value)
 $('linked').onchange=e=>{r.link=e.target.checked;tuneTo(r.station)}
 $('visual').onchange=e=>{r.visual=e.target.selectedIndex;applyLook();save()}
 for(const key of ['tone','room','intensity'])range(key,r,key,applyLook)
 bindBar('stationDice',()=>{
  r.station=(r.station+1+roll(6))%7;if(r.link)r.visual=r.station
  r.tone=30+roll(51);r.room=25+roll(56)
 },()=>studio.radio=factory(s.garden).radio,stationPanel)
 bindPlay();tuneTo(r.station)
}
$('radio').onclick=stationPanel
function surprise(){
 const id=pick(Object.keys(gardens).filter(id=>id!==s.garden))
 const previous=s.garden, priorSeason=s.season, priorStation=studio.radio.station
 switchScene(id)
 s.visit={previous,season:s.season,base:snapshot()}
 s.season=(priorSeason+1+roll(3))%4
 const r=studio.radio
 r.station=pick([1,2,3,4,5,6].filter(i=>i!==priorStation))
 if(r.link)r.visual=r.station
 studio.composer.seed=1+roll(999999)
 studio.composer.swing=roll(52);studio.composer.density=34+roll(41)
 patch.tempo=defaultMix(id).patch.tempo-8+roll(17)
 for(const k of channels){
  if(studio.layers[k].locked||!levels[k])continue
  randomLayer(k);levels[k]=Math.max(1,Math.round(levels[k]*(.65+.35*Math.random())))
 }
 gardenView();applyLook();modulate();restartScore();tune();save()
 notify(gardens[id][0]+' · '+stations[r.station])
}
function finishVisit(){
 if(!s.visit)return
 s.season=s.visit.season;restore(s.visit.base);delete s.visit
}
function travel(){
 if(s.travelPending&&s.rotateGardens&&!$('panel').open&&s.mode!==1&&!s.break&&s.since){
  s.travelPending=false
  switchScene(pick(Object.keys(gardens).filter(id=>id!==s.garden)))
  notify(gardens[s.garden][0]+' · '+seasons[s.season])
 }
}
function travelControls(){
 return '<label class="choice">Change garden after each break<input id="travel" type="checkbox" '+(s.rotateGardens?'checked':'')+'></label>'
}
function bindTravel(){
 $('travel').onchange=e=>{s.rotateGardens=e.target.checked;s.travelPending=false;save()}
}
// Upgrade old factory choices only, keeping customized scale arrays intact.
if(!s.musicVersion){
 for(const id of Object.keys(gardens)){
  const mix=id===s.garden?s:s[id+'Mix']
  if(!mix)continue
  const key=mix===s?'seasonScales':'scales'
  if(JSON.stringify(mix[key])===JSON.stringify(defaultMix(id).scales))mix[key]=[...modesByTree[id]]
 }
 s.musicVersion=2
}
gardenView();loadStudio();save()
setInterval(()=>{travel();if(audible||studio.drift.mode!=='Off')modulate()},220)
