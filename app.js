const $=id=>document.getElementById(id),key='arboretime1',modes=['Pomodoro','Chess Plus','Combined']
let state={mode:0,tasks:[{id:1,name:'Writing'},{id:2,name:'Reading'}],task:1,work:25,rest:5,long:15,rounds:4,auto:true,round:1,break:false,elapsed:0,since:0,log:[],motion:!matchMedia('(prefers-reduced-motion: reduce)').matches}
try{Object.assign(state,JSON.parse(localStorage.getItem(key))||{})}catch{}
let s=state;Object.assign(patch,s.patch);s.patch=patch
motion=s.motion;Object.assign(levels,s.levels);scale=s.scale||0

s.seasonScales??=[scale,1]
s.seasonScales[2]??=2
s.seasonScales[3]??=1
s.season??=s.autumn?1:0
function save(){try{localStorage.setItem(key,JSON.stringify({...s,levels,scale,motion}))}catch{notify('Local saving unavailable')}}
let toastID
function notify(msg){$('toast').textContent=msg;clearTimeout(toastID);toastID=setTimeout(()=>$('toast').textContent='',2700)}
const pad=n=>String(n).padStart(2,'0'),taskName=id=>id===0?'Break':id===-1?'Focus':s.tasks.find(x=>x.id===id)?.name||'Task'
function clock(ms){let n=Math.floor(Math.max(ms,0)/1000);return (n>=3600?pad(Math.floor(n/3600))+':':'')+pad(Math.floor(n/60)%60)+':'+pad(n%60)}
const current=()=>s.mode===1?s.task:s.break?0:s.mode===0?-1:s.task
const duration=()=>60000*(s.break?(s.round===s.rounds?s.long:s.rest):s.work)
const delta=now=>s.since?Math.max(0,now-s.since):0
function commit(now){
 if(!s.since)return
 if(now>s.since)s.log.push({id:current(),from:s.since,to:now})
 s.elapsed+=delta(now);s.since=0
}
function advance(at,run){
 commit(at)
 if(s.break)s.round=s.round%s.rounds+1
 s.travelPending=!!s.rotateGardens&&s.break; s.break=!s.break;s.elapsed=0;s.since=run?at:0
}
function sync(now=Date.now()){
 if(s.mode===1||!s.since)return
 let count=0
 while(s.since&&s.elapsed+delta(now)>=duration()){
 let at=s.since+duration()-s.elapsed
 advance(at,s.auto&&count<63)
 count++
 }
 if(count){save();chime();notify(s.break?'Time for a break':'Focus interval');rows()}
}
function totals(date,now){
 const start=new Date(date);start.setHours(0,0,0,0)
 const end=new Date(start);end.setDate(end.getDate()+1)
 const sums=new Map()
 function add({id,from,to}){let n=Math.min(+end,to)-Math.max(+start,from);if(n>0)sums.set(id,(sums.get(id)||0)+n)}
 s.log.forEach(add);if(s.since)add({id:current(),from:s.since,to:now})
 return sums
}
function rows(){
 $('tasks').hidden=s.mode===0
 $('list').replaceChildren()
 if(!s.mode)return
 for(let a of [...s.tasks.filter(x=>!x.archived),{id:0,name:'Break'}]){
 const div=document.createElement('div');div.className='item'+(current()===a.id?' active':'')
 const btn=document.createElement('button');btn.innerHTML='<span class="dot"></span>';btn.append(a.name)
 btn.onclick=()=>{
 const now=Date.now();sync(now)
 if(s.mode===2&&s.break!==(a.id===0)){advance(now,false)}
 else commit(now)
 if(a.id||s.mode===1)s.task=a.id
 s.since=now;refresh()
 }
 let timer=document.createElement('span');timer.id='task'+a.id
 div.append(btn,timer)
 if(a.id){let edit=document.createElement('button');edit.textContent='•••';edit.setAttribute('aria-label','Edit '+a.name);edit.onclick=()=>taskForm(a);div.append(edit)}
 $('list').append(div)
 }
}
function tick(){
 const now=Date.now();sync(now)
 let sums=totals(now,now)
 let time=s.mode===1?(sums.get(current())||0):Math.ceil((duration()-s.elapsed-delta(now))/1000)*1000
 $('time').textContent=clock(time);$('time').className=time>=3600000?'long':''
 $('phase').textContent=s.mode===1?taskName(s.task)+' · Today':(s.break?(s.round===s.rounds?'Long break':'Break'):s.mode===2?taskName(s.task):'Focus')+' · '+s.round+' of '+s.rounds
 let label=s.since?'Ⅱ　Pause':s.elapsed&&s.mode!==1?'▶　Resume':'▶　Start'
 if($('start').textContent!==label)$('start').textContent=label
 if(s.mode)for(const a of [...s.tasks,{id:0}]){let el=$('task'+a.id);if(el)el.textContent=clock(sums.get(a.id)||0)}
}
function refresh(){
 [...$('modes').children].forEach((el,i)=>el.setAttribute('aria-pressed',s.mode===i))
 $('next').hidden=s.mode===1;$('reset').hidden=s.mode===1
 save();rows();tick()
}
;[...$('modes').children].forEach((el,i)=>el.onclick=()=>{
 if(s.mode===i)return
 let now=Date.now();sync(now);let running=!!s.since;commit(now)
 if(i===1||s.mode===1){s.travelPending=false;s.break=false;s.round=1;s.elapsed=0}
 if(!s.task)s.task=s.tasks.find(a=>!a.archived).id
 s.mode=i;s.since=running?now:0;skyLabel();refresh()
})
$('start').onclick=()=>{let now=Date.now();sync(now);if(s.since)commit(now);else s.since=now;refresh()}
$('reset').onclick=()=>{sync();commit(Date.now());s.elapsed=0;refresh();notify('Interval reset · time logged')}
$('next').onclick=()=>{sync();advance(Date.now(),!!s.since);refresh()}
function openPanel(label,html){$('heading').textContent=label;$('inside').innerHTML=html;$('panel').showModal()}
const closePanel=()=>$('panel').close()
$('closeBtn').onclick=closePanel
$("panel").onclick=e=>{if(e.target!==$("panel"))return;const r=e.target.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)closePanel()}
function taskForm(a){
 openPanel(a?'Edit task':'New task','<form id="taskform"><label>Task <input id="title" required maxlength="42" autocomplete="off" placeholder="Task name"></label><div class="row"><button class="primary">Save</button><button type="button" id="archive">Archive</button></div></form>')
 $('title').value=a?.name||'';$('title').focus()
 $('archive').hidden=!a||s.tasks.filter(x=>!x.archived).length<2
 $('archive').onclick=()=>{sync();if(s.task===a.id){commit(Date.now());s.task=s.tasks.find(x=>!x.archived&&x!==a).id}a.archived=true;refresh();closePanel()}
 $('taskform').onsubmit=e=>{e.preventDefault();let name=$('title').value.trim();if(!name)return
 if(a)a.name=name;else{s.tasks.push({id:Date.now(),name});if(!s.since)s.task=s.tasks.at(-1).id}
 closePanel();refresh()}
}
$('add').onclick=()=>taskForm()
$('settings').onclick=()=>{
 openPanel('Settings','<form id="prefs">'+[['work','Focus (min)'],['rest','Break (min)'],['long','Long break (min)'],['rounds','Rounds']].map(([k,n])=>'<label>'+n+'<input required type="number" min="1" max="'+(k==='rounds'?12:180)+'" id="'+k+'" value="'+s[k]+'"></label>').join('')+'<label>Auto-start next interval<input id="auto" type="checkbox"></label><label>Garden motion<input id="move" type="checkbox"></label><p>Changing durations or rounds resets the current interval and keeps logged time. A locked phone may silence audio. Elapsed time is restored on return.</p><button class="primary">Save settings</button></form>')
 $('auto').checked=s.auto;$('move').checked=motion
 $('prefs').onsubmit=e=>{e.preventDefault();sync();let keys=['work','rest','long','rounds']
 if(keys.some(k=>s[k]!==+$(k).value)){commit(Date.now());s.elapsed=0;s.break=false;s.round=1;keys.forEach(k=>s[k]=+$(k).value)}
 s.auto=$('auto').checked;motion=s.motion=$("move").checked;reframe();closePanel();refresh()}
}
$('historyBtn').onclick=()=>{
 openPanel('Time log','<label>Day<input type="date" id="date"></label><div id="summary"></div><p>Saved in this browser on this device. Task time includes completed and partial intervals.</p><div class="row"><button class="primary" id="export">Export CSV</button><button id="about" aria-expanded="false" aria-controls="guide">About</button></div><section id="guide" hidden><h3>Arboretime · 木の刻</h3><p>Arboretime pairs a focus clock with a miniature garden. Drag to turn the garden, tap the tree name to switch landscapes, or change the season to explore a new scale.</p><p>In Fan Palm, a chuckwalla wanders past a shelter inspired by a Cahuilla kish. In One-seed Juniper, a pinyon jay circles homes inspired by Hopi mesa villages. In Cottonwood, look for a sheep near the Diné hogan as the leaves turn gold. These miniatures pair imagined landscapes with original synthesized music.</p><p>Turn on <strong>Sound</strong> to hear music generated as you work. Tap a building for chords or the pot for a low drone. Tap a layer name in <strong>Sounds</strong> for effects, dice, and locks. Try a station in <strong>Radio</strong> or start <strong>Drift</strong> in Gardener. Drift moves unlocked layers within your volume limits. Tap the tree name for Surprise me.</p><p><strong>Pomodoro</strong> alternates focus and breaks. <strong>Chess Plus</strong> counts time on one task at a time. <strong>Combined</strong> lets you switch tasks within a Pomodoro.</p><p>Choose Winter in Torrey Pine or Redwood and tap a window to switch the Christmas lights on or off. Turn on rain in Ocotillo to bring out its scarlet flowers. In Japanese Maple, tap a lantern to light the path. In all gardens except Sakura, tap the sky button to pick a time of day. <strong>Cycle</strong> repeats every 12 minutes with motion on. <strong>Focus</strong> follows each timed focus interval from dawn to night. Pause the clock to hold the sky. Breaks bring back dawn. Chess Plus uses Cycle instead.</p></section>')
 $('about').onclick=()=>{
  const guide=$('guide')
  guide.hidden=!guide.hidden
  $('about').setAttribute('aria-expanded',String(!guide.hidden))
  if(!guide.hidden)guide.scrollIntoView({block:'nearest'})
 }
 let d=new Date();$('date').value=[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-')
 function summary(){
 let sums=totals(new Date($('date').value+'T12:00'),Date.now()),all=0
 $('summary').replaceChildren()
 for(let [id,t] of sums){let row=document.createElement('div');row.className='row item';row.textContent=taskName(id);let v=document.createElement('span');v.textContent=clock(t);row.append(v);$('summary').append(row);all+=t}
 let title=document.createElement('p');title.textContent='Total · '+clock(all);$('summary').append(title)
 }
 $('date').onchange=summary;summary()
 $('export').onclick=()=>{let data=[...s.log];if(s.since)data.push({id:current(),from:s.since,to:Date.now()})
 let csv=['Task,Start UTC,End UTC,Seconds',...data.map(a=>'"'+taskName(a.id).replace(/^[=+@-]/,"'$&").replaceAll('"','""')+'",'+new Date(a.from).toISOString()+','+new Date(a.to).toISOString()+','+(a.to-a.from)/1000)].join('\n')
 let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='arboretime.csv';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),5000)}
}
function updateSound(){
 let label=audible?'Sound on':'Sound off'
 $('sound').setAttribute('aria-pressed',audible);$('sound').setAttribute('aria-label',label);$('sound').querySelector('span').textContent=label
 $('waves').setAttribute('d',audible?'M16 8q4 4 0 8M19 5q7 7 0 14':'m16 10 5 5m0-5-5 5')
 if($('listen'))$('listen').textContent=audible?'Mute garden':'Play garden'
}
$('sound').onclick=toggleAudio
const sprites={
strings:['    pp    ','   pwwp   ','pp pwpP pp','pwppppppwp',' pppYYpPp ','  PPYYPP  ',' pppppppp ','pwpPP Ppwp','ppp    ppp'],
wind:['     ww   ','    w  w  ','       w  ',' wwwwww   ','          ','ggggggggg ','      G  g','  ggg Ggg ','    g     '],
rain:['   www    ','  wwwwWw  ',' wwWWwwwW ','wWWWWWWWWW',' WWWWWWWW ','  b  b  b ',' b  b  b  ','   b  b   ','  b  b    '],
pond:['     Y   y','  wwwy  yy',' wYYww YY ','w.YYYwwY  ','wwwYYwYY  ',' wwWWy YY ','   yy   yy','         y','          '],
birds:['    ggg   ','   ggg.g  ','   gggwwYY','  gGGGww  ',' gGGGwww  ','gGGGwwW   ','GGG Y Y   ','GG  YYyy  ','G         '],
bell:['    y     ','  yyyyy   ',' ywwYYyy  ',' ywYYYYy  ',' ywYYYYy  ',' yyYYYyy  ','  yyyyy   ','    Y     ','   yYy    ']}
Object.assign(sprites,{pad:['    yy    ','   yWWy   ',' WGGGGGGW ','GG......GG',' yYYyyYYy ',' ywwyywwy ',' yYYyyYYy ','yyyyyyyyyy',' ..    .. '],drone:['          ','YYYYYYYYYY','yPPPPPPPPy',' GGGYYGGG ',' GGYwwYGG ',' GGGYYGGG ',' yyyyyyyy ',' yy    yy ','          ']})
const remembered=s.remembered||{wind:40,strings:65,rain:45,birds:32,pond:48,bell:40}
remembered.pad ||= 32;remembered.drone ||= 23;s.remembered=remembered
const artwork={}, strip=document.createElement('div')
strip.id='strip';$('actions').after(strip)
let chosen='strings'
function rowHTML(k,id){
 return '<button class="glyph" aria-label="Toggle '+names[k]+'" id="'+id+'toggle">'+artwork[k]+'</button><label for="'+id+'range">'+names[k]+'</label><input id="'+id+'range" type="range" min="0" max="100"><output id="'+id+'value"></output>'
}
function bind(k,id){
 $(id+'toggle').onclick=()=>quick(k)
 $(id+'range').oninput=e=>adjust(k,+e.target.value)
}
function selectVoice(k){
 chosen=k;strip.innerHTML=rowHTML(k,'solo');bind(k,'solo');icons()
}
function icons(){
 for(let k in sprites){
 let b=$('btn'+k)
 b.setAttribute('aria-pressed',!!levels[k]);b.classList.toggle('chosen',k===chosen)
 for(let id of [k,...(k===chosen?['solo']:[])]){
 if(!$(id+'range'))continue
 $(id+'toggle').setAttribute('aria-pressed',!!levels[k])
 $(id+'range').value=levels[k];$(id+'value').textContent=levels[k]?levels[k]+'%':'Off'
 }
 }
}
function adjust(k,v){
 levels[k]=v;if(v)remembered[k]=v
 modulate()
 icons();save();reframe()
}
async function callBird(){
 if(!levels.birds)adjust('birds',remembered.birds)
 selectVoice('birds')
 if(!audible)await toggleAudio()
 if(audible)sing(ac.currentTime+.025,true)
}
function quick(k){
 if(k!==chosen)selectVoice(k)
 adjust(k,levels[k]?0:remembered[k])
 if(k==='bell'&&levels[k])chime()
 if(k==='birds'&&levels[k]&&audible)sing(ac.currentTime+.025,true)
}
$('mix').onclick=()=>mixer()
Object.keys(sprites).forEach((k,i)=>{
 let b=document.createElement('button');b.id='btn'+k;b.title=names[k];b.setAttribute('aria-label',names[k]);b.onclick=()=>quick(k)
 b.innerHTML=artwork[k]=spriteSVG(sprites[k]);$(i<3||k==='pad'?'left':'right').append(b)
})
function spriteSVG(rows){
 let art=''
 rows.forEach((row,y)=>[...row].forEach((c,x)=>{if(c!==' ')art+='<rect x="'+x+'" y="'+y+'" width="1" height="1" fill="#'+({p:'ffb4bd',P:'e87790',Y:'ffca73',y:'dd865b',g:'9cd49d',G:'569c81',w:'fff5d9',W:'b5d1cf',b:'80ddeb','.':'263444'})[c]+'"/>'}))
 return '<svg aria-hidden="true" viewBox="0 0 10 9" style="stroke:none;shape-rendering:crispEdges">'+art+'</svg>'
}
const creatures=[sprites.birds,['       y y','   Y  y y ','  Y Y yyy ',' Y yyyY.Y ','Y yyyyyY  ','  Y Y Y   ',' Y  Y  Y  ','YY  YY YY ','          '],[' gg   gg  ','g.wggg.wg ','ggggggggg ',' G.....G  ','ggwwwwwgg ','GgwwwwwgG ','GGgwwwgGG ',' gg   gg  ','          '],sprites.birds.map(r=>r.replaceAll('g','w').replaceAll('G','W'))]
selectVoice('strings');updateSound();refresh();setInterval(tick,250);document.addEventListener('visibilitychange',tick)
const gardener='<svg viewBox="0 0 18 18" aria-hidden="true" style="shape-rendering:crispEdges;stroke:none"><path fill="#382638" d="M4 6h10v8H4z"/><path fill="#f3b581" d="M5 7h8v5H5zM3 14h2v2H3zm10 0h2v2h-2z"/><path fill="#ffdb8a" d="M6 1h6v2h2v2h2v1h2v1H0V6h2V5h2V3h2z"/><path fill="#c17d51" d="M0 7h18v1H0zM4 4h10v1H4z"/><path fill="#352a39" d="M6 8h1v2H6zm5 0h1v2h-1zM5 16h3v2H5zm5 0h3v2h-3z"/><path fill="#8cccae" d="M5 12h8v1h2v1h-2v3H5v-3H3v-1h2z"/><path fill="#ef8695" d="M12 2h3v3h-3zM6 12h6v1H6zm2 1h2v1H8z"/></svg>'
$('keeper').insertAdjacentHTML('afterbegin',gardener)
const tones={strings:['Cherry','Pluck','Silk pad','Chip'],pond:['Koi','Sine bass','Triangle','Saw pluck'],bell:['Lantern','Glass','Wood','Air']}
const wildlife={
 torrey:['     y  y ','     YbbY ','     b.b.W','b  bbbwww ',' bbbbYYw  ','  bYYww   ','  y  y    ','  .  .    ','          '],
 redwood:['          ','       . .','       Y Y','      YYY ','  YYYYYYY ',' YYYyYYYY ','wwwwwwwwww','          ','          ']
}
const seasons=['Spring','Autumn','Summer','Winter'],following=[2,3,1,0]
function seasonView(){
 names.birds=southwest[s.garden]?.[2]??(isCoast()?(s.garden==='torrey'?'Island fox':'Slug · drops'):(s.desert?['Roadrunner','Raven','Jackrabbit','Coyote']:['Uguisu','Cricket','Frog','Snow bird'])[s.season])
 const creature=$('btnbirds')
 creature.innerHTML=artwork.birds=spriteSVG(southwest[s.garden]||isCoast()?wildlife[s.garden]:(s.desert?fauna:creatures)[s.season])
 creature.title=names.birds;creature.setAttribute('aria-label',names.birds)
 if(chosen==='birds')selectVoice('birds')
 s.autumn=s.season===1
 scale=s.seasonScales[s.season]
 const name=seasons[s.season],next=seasons[following[s.season]]
 $('season').textContent=name
 $('season').title='Switch to '+next
 $('season').setAttribute('aria-label',name+' · Switch to '+next)
 for(let v of seasons)canvas.parentNode.classList.toggle(v.toLowerCase(),v===name)
 reframe()
}
$('season').onclick=()=>{s.season=following[s.season];seasonView();restartScore();save();if(audible)sing(ac.currentTime+.04,true);notify(seasons[s.season]+' · '+scaleNames[scale])}
const fauna=[
 ['       WW ','      yWWY','      yw  ','WW  yyy   ','  WWWyw   ','   yww    ','   y y    ','  y   yy  ','  yy      '],
 ['    WWW   ','   WWb.W  ','   WWWWWY ',' WWWWbb   ','WbWWWb    ','WWWWW     ','WW y y    ','W  yy yy  ','          '],
 ['    yw yw ','    yw yw ','    yy yy ','   yyy.yY ',' yyyyyww  ','yywwyyw   ','wyyyy y   ',' yyyyyyy  ','          '],
 ['       y y','      yy.y','     yywwY','yyyyyyyw  ',' yyyyyy   ','yw y y y  ','w  y y yy ','   yy yy  ','          ']]
const desertIcons={
pad:['        pp','pp    ppYY','YYppppYY  ','  YYYYyyy ',' GwwYwwYG ',' GbbybbyG ',' GYYyYYyG ',' GGGGGGGG ','yyyyyyyyyy'],
drone:['          ','YYYYYYYYYY','bbbbbbbbbb',' GbbbbbbG ',' GGGGGGGG ','  YYYYYY  ','  y    y  ',' y      y ',' .      . '],
 strings:['    g    g',' g  G   gG',' G  y  GG ',' yy y yy  ','  yyy y   ','    yy    ','    y     ','    y     ','   yyy    '],
 pond:['          ','   wwwww  ','  pb.bbp  ','pppppppppp','pwwppppwwY','pppppppppp',' .w.  .w. ','  .    .  ','          '],
 bell:['    p     ',' p  p  p  ','  p Y p   ','   YYY    ','pppYwYppp ','   YYY    ','  p Y p   ',' p  p  p  ','    p     ']}
const baseNames={...names},baseArt={...artwork}
document.getElementById("stars").before(Object.assign(document.createElement("div"),{className:"morning"}))
s.sky??='Dusk'
const skies=['Dawn','Day','Dusk','Night','Cycle','Focus']
function skyLabel(){
 const label=s.sky==='Focus'&&s.mode===1?'Cycle':s.sky
 $('sky').textContent=label
 $('sky').title='Change sky · '+label
}
const gardens={
 torrey:['Torrey Pine','Pinus torreyana',{strings:'Pine · guitar',pond:'Pacific · bass',bell:'Ranch · lights',pad:'Ranch · pad',drone:'Tide · drone'},['Pine','Pacific','Windows','Guitar']],
 redwood:['Redwood','Sequoia sempervirens',{strings:'Redwood · cello',pond:'Creek · bass',bell:'Hearth · lights',pad:'Lodge · pad',drone:'Grove · drone'},['Redwood','Creek','Hearth','Cello']],
 sakura:['Sakura','Prunus serrulata',{},['Cherry','Koi','Lantern','Pluck']],
 mojave:['Joshua Tree','Yucca brevifolia',{strings:'Yucca · steel',pond:'Highway',bell:'Neon · bells',pad:'Station · pad',drone:'Bowl · drone'},['Yucca','Road','Neon','Steel']],
 sonora:['Ocotillo','Fouquieria splendens',{strings:'Ocotillo · keys',pond:'Pool · bass',bell:'Pendant · bells',pad:'House · pad',drone:'Clay · drone'},['Ocotillo','Pool','Pendants','Tines']],
 maple:['Japanese Maple','Acer palmatum',{strings:'Maple · felt',pond:'Stream · bass',bell:'Lanterns · bells',pad:'Temple · pad',drone:'Jade · drone'},['Maple','Stream','Lanterns','Felt']]
}
const cabinArt=['    gg    ','   gGGg   ','  gGggGg  ',' gGgwwgGg ','gGGGGGGGGg',' wwYYYYww ',' wwYwwYww ',' wwwyywww ','yyyyyyyyyy']
const windowArt=['yyyyyyyyyy','yYYYyyYYYy','yYwwyywwYy','yYYYyyYYYy','yyyyyyyyyy','yYYYyyYYYy','yYYYyyYYYy','yYYYyyYYYy','yyyyyyyyyy']
const gardenIcons={
 torrey:{strings:['      gggg',' ggg GGGG ','GGGGGyy   ','  yy y gg ','    yyy   ','   yy     ','   y      ','   yy     ','  yyyy    '],pad:cabinArt,bell:windowArt,pond:['          ','     ww   ','   wwbww  ','  wbbb w  ',' wbbb     ','wbbbb   ww','bbbbwwwwbb','wwbbbbbbbb','bbwwbbwwbb']},
 redwood:{strings:['    g     ','   ggg    ','  GgggG   ','   Ggg    ','  ggggG   ',' GGgggGG  ','GGGGGGGGG ','   yy     ','  yyyy    '],pad:cabinArt.map(r=>r.replaceAll('w','y')),bell:windowArt},
 mojave:{...desertIcons,pad:['        pp','    ppppYY','ppppYYYY  ','YYYY y    ','  y  y pp ',' pp  y ww ',' ww  y pp ',' pp  y pp ','YYYYYYYYYY']},
 sonora:{pad:desertIcons.pad,drone:desertIcons.drone,strings:['    p    p','p   P  p P','P p g  G G','g G g G G ',' G  g G G ','  G g GG  ','   GgG    ','    G     ','   yyy    '],pond:['  w w     ','  w w     ','  www     ','bbwbbwbbbb','  www     ','bbbwwwbbbb','wwbbbbbwwb','bbbbbbbbbb','          '],bell:['yyyyyyyyyy','  y    y  ','  y    y  ',' yyy  yyy ',' YwY  YwY ','  Y    Y  ','          ','          ','          ']},
 maple:{strings:['     P    ',' p  PPP  p',' PP YPY PP','  PPPPPPP ','pPPYYYYPPp',' PPPYYYPP ','   PYyYP  ','     y    ','     y    '],pond:['   bbb    ','  bwwwb   ','   bbbb   ','    wwwb  ','   bbbb   ',' bwwwb    ','bbbbbb    ',' wwwbbb   ','    bbbb  ']}
}
gardenIcons.redwood.pond=gardenIcons.maple.pond
for(const [id,[name,latin,animal,strings,pond,pad,drone]] of Object.entries(southwest)){
 gardens[id]=[name,latin,{strings,pond,bell:'Glow · bells',pad,drone},[name,pond.split(' ·')[0],'Glow',strings.split(' ·')[1]]]
 wildlife[id]=swArt[{palm:'lizard',juniper:'jay',cottonwood:'sheep'}[id]]
 gardenIcons[id]={strings:swArt[id],pad:swArt[{palm:'kish',juniper:'mesa',cottonwood:'hogan'}[id]],bell:desertIcons.bell,pond:id==='juniper'?gardenIcons.maple.pond.map(r=>r.replaceAll('b','y')):gardenIcons.maple.pond,drone:desertIcons.drone.map(r=>r.replaceAll('b',id==='cottonwood'?'P':'y'))}
}
if(!Object.hasOwn(gardens,s.garden))s.garden=s.desert?'mojave':'sakura'

function gardenView(){
 const [label,latin,labels,voices]=gardens[s.garden]
 s.desert=['mojave','sonora'].includes(s.garden)
 document.body.classList.toggle('mojave',s.garden!=='sakura')
 document.body.dataset.scene=s.garden
 $('tree').innerHTML='<b>'+label+'</b> <i>'+latin+'</i>'
 $('tree').title='Choose a garden'
 $('tree').setAttribute('aria-label',label+' · '+$('tree').title)
 canvas.setAttribute('aria-label',label+' miniature. Drag to orbit, pinch to zoom, or use arrow keys.')
 $('sky').hidden=s.garden==='sakura';skyLabel()
 Object.assign(names,baseNames,labels)
 for(let k in desertIcons){
  let b=$('btn'+k),icon=gardenIcons[s.garden]?.[k]
  b.innerHTML=artwork[k]=icon?spriteSVG(icon):baseArt[k]
  b.title=names[k];b.setAttribute('aria-label',names[k])
 }
 ;[tones.strings[0],tones.pond[0],tones.bell[0],tones.strings[1]]=voices
 seasonView();selectVoice(chosen)
}
$('sky').onclick=()=>{
 const choices=s.mode===1?skies.slice(0,-1):skies
 s.sky=choices[(choices.indexOf($('sky').textContent)+1)%choices.length]
 skyLabel();reframe();save()
 if(s.sky==='Focus')notify('One sunrise to nightfall per focus interval')
 if(s.sky==='Cycle')notify(motion?'Sky cycles every 12 minutes':'Turn on motion for a cycling sky')
}
$('tree').setAttribute('aria-haspopup','dialog')
$('tree').onclick=()=>{
 openPanel('Choose a garden','<div id="orchard">'+Object.entries(gardens).map(([id,[label,latin]])=>
  '<button data-choice="'+id+'" aria-pressed="'+(id===s.garden)+'"><img alt="" src="views/'+id+(southwest[id]?'.svg':'.png')+'"><strong>'+label+'</strong><i>'+latin+'</i></button>'
 ).join('')+'</div><div class="minirow"><button id="surprise">'+die+' Surprise me</button>'+(s.visit?'<button id="returnGarden">Go back</button>':'')+'</div>'+travelControls()+'<p>Surprise me tries a temporary mix. Choose another garden to leave it, or save it in Sounds. Automatic changes use each garden’s saved mix.</p>')
 bindTravel()
 $('surprise').onclick=()=>{closePanel();surprise()}
 if(s.visit)$('returnGarden').onclick=()=>{closePanel();switchScene(s.visit.previous)}
 for(const card of $('orchard').children)card.onclick=()=>{
  closePanel()
  if(card.dataset.choice!==s.garden)switchScene(card.dataset.choice)
 }
 $('panel').scrollTop=0
}
function switchScene(id){
 finishVisit()
 s[s.garden+'Mix']={levels:{...levels},patch:{...patch},scales:[...s.seasonScales],remembered:{...remembered},season:s.season}
 s.garden=id
 let mix=s[s.garden+'Mix']||defaultMix(id)

 s.season=mix.season??s.season
 Object.assign(levels,{pad:0,drone:0},mix.levels);Object.assign(patch,mix.patch);Object.assign(remembered,{pad:32,drone:23},mix.remembered||mix.levels)
 for(let k of Object.keys(levels))if(!remembered[k])remembered[k]=35
 s.seasonScales=s[s.garden+"Mix"]?mix.scales:[...modesByTree[id]]
 gardenView();loadStudio();coastSound();save();tune()
 if(ac){if(s.garden!=="mojave")roadGain.gain.setTargetAtTime(0,ac.currentTime,.04)}
 if(audible)sing(ac.currentTime+.04,true)
}
function defaultMix(id){
 if(southwest[id]){
  const [tempo,season,scales]=southwest[id].slice(7)
  return {levels:{strings:57,wind:22,pond:id==='palm'?46:31,rain:0,birds:25,bell:28,pad:33,drone:16},patch:{...initial,tempo,echo:18,space:34,detune:4},season,scales:[...scales]}
 }
 return ({
  torrey:{levels:{strings:60,wind:38,pond:42,rain:0,birds:27,bell:40,pad:25,drone:12},patch:{...initial,tempo:75,space:28,echo:17,detune:4},scales:[2,0,2,0],season:2},
  redwood:{levels:{strings:48,wind:19,pond:35,rain:14,birds:22,bell:48,pad:33,drone:22},patch:{...initial,tempo:60,space:46,echo:15,detune:5},scales:[0,3,0,3],season:1},
  sonora:{levels:{strings:59,wind:16,pond:51,rain:22,birds:14,bell:25,pad:24},patch:{...initial,tempo:94,space:16,echo:12,detune:3},scales:[2,0,2,2],season:2},
  maple:{levels:{strings:56,wind:23,pond:38,rain:0,birds:12,bell:43,pad:34,drone:12},patch:{...initial,tempo:64,space:37,echo:17,detune:4},scales:[0,0,2,1],season:1},
  sakura:{levels:{strings:63,wind:32,rain:0,pond:34,birds:15,bell:26},patch:initial,scales:[0,1,2,1],season:0},
  mojave:{levels:{strings:58,wind:25,pond:43,rain:0,birds:19,bell:33},patch:{...initial,tempo:69,space:26,echo:28,detune:7},scales:[2,3,2,3]}
 })[id]}
