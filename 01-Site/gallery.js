const $=id=>document.getElementById(id)
const categories=['All dishes','Noodles & rice','Buns & bites','Soups & stews','Seafood','Meat','Vegetables','Shared tables','Sweets & drinks']
const dishes=`1 Braised Beef Noodles
2 Shrimp Summer Rolls
8 Tanghulu
2 Roujiamo
3 Chili Oil & Tofu Soup
4 Skillet-Braised Fish
1 Minced Meat Noodles with Egg
1 Noodles with Egg Ribbons
1 Creamy Broth with Greens
1 Hand-Tossed Noodles
3 Spicy Broth with Herbs
3 Potato & Greens Soup
3 Daikon & Wood Ear Soup
3 Mushroom & Egg Stew
8 Mulled Citrus Punch
3 Tomato & Vegetable Soup
5 Soy Braise with Eggs
3 Red Chili Broth
2 Fried Egg Bun
2 Shredded Pork Flatbread
2 Kimbap
2 Pepper & Pork Bun
2 Stuffed Golden Bun
2 Griddled Flatbreads
4 Whole Fish in Soy Sauce
4 Cracked Crab
3 Tomato & Mushroom Tofu
5 Scallion Stir-Fry
5 Braised Meat & Potatoes
5 Chicken with Corn Cakes
3 Red Broth with Tofu
5 Savory Minced Meat Sauce
3 Beef & Onion Broth
1 Minced Meat & Rice Soup
5 Roasted Ribs
2 Rolled Egg Pancake
7 Crab Dinner for Two
5 Diced Chicken with Chilies
6 Eggplant, Potato & Pepper
7 Hot Pot with Rolled Beef
2 Scallion Pancakes
5 Beef in Chili Oil
6 Napa Cabbage & Glass Noodles
2 Boiled Dumplings
6 Chili Oil Lotus Root
4 Squid & Celery
6 Garlic Greens
4 Shrimp & Glass Noodles
7 Cold Salads to Share
5 Sesame-Glazed Meat
6 Stir-Fried Cabbage
7 Red Broth Hot Pot
8 Birthday Orange
6 Tofu Skin & Wood Ear
1 Fried Rice & Spring Rolls
5 Cast-Iron Braise
7 Dumpling Supper
6 Baby Bok Choy
7 Squash & Shredded Pork
3 Bubbling Chili Hot Pot
4 Crab Night`.split('\n').map((line,id)=>({id,cat:+line[0],name:line.slice(2)}))
const order=[0,1,2,3,60,43,13,34,20,40,47,14]
order.push(...dishes.map(d=>d.id).filter(i=>!order.includes(i)))
const heart='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21L3 12C-3 5 6 0 12 6C18 0 27 5 21 12Z"/></svg>'
let saved=new Set()
try{saved=new Set(JSON.parse(localStorage.getItem('yuwei-favorites')))}catch{}
let category=0,photos=false,visible=[],current=null,showPhoto=false,expanded=false
const asset=(id,photo=false)=> (photo?'photos/':'art/')+id+'.webp'
const series=[
 ['A Bowl of Noodles',[0,6,7,8,9,47]],
 ['Around the Table',[36,39,48,51,56,58]]
]
$('series').innerHTML=series.map(([title,ids],k)=>`<button class="card" data-series="${k}"><span class="mat"><img loading="lazy" src="${asset(ids[0])}" alt=""></span><span class="num">${ids.length} dishes</span><span class="title">${title} ↗</span></button>`).join('')
$('series').onclick=e=>{
 const b=e.target.closest('button')
 if(b){const ids=series[b.dataset.series][1];openDish(ids[0],true,false,ids)}
}
$('shuffle').onclick=()=>openDish(visible[Math.floor(Math.random()*visible.length)])
function favorite(i){
 return `<button class="save" data-save="${i}" aria-label="Save ${dishes[i].name}" aria-pressed="${saved.has(i)}">${heart}</button>`
}
function render(){
 $('total').textContent=saved.size
 $('saved').setAttribute('aria-pressed',category===-1)
 $('art').setAttribute('aria-pressed',!photos)
 $('photos').setAttribute('aria-pressed',photos)
 $('browse').hidden=!expanded
 $('all').textContent=expanded?'Selected dishes':'View all'
 $('all').setAttribute('aria-expanded',expanded)
 $('filters').innerHTML=categories.map((name,k)=>`<button data-category="${k}" aria-pressed="${category===k}">${name}</button>`).join('')+(category===-1?'<button data-category="-1" aria-pressed="true">Saved</button>':'')
 const q=$('query').value.trim().toLowerCase()
 visible=expanded?order.filter(i=>(category===-1?saved.has(i):!category||dishes[i].cat===category)&&[dishes[i].name,categories[dishes[i].cat]].join(' ').toLowerCase().includes(q)):order.slice(0,6)
 $('count').textContent=visible.length+' / '+order.length
 $('shuffle').hidden=!visible.length
 $('grid').className=photos?'photo':''
 $('grid').innerHTML=visible.map(i=>`<article><button class="card" data-id="${i}"><span class="mat"><img loading="lazy" alt="" src="${asset(i,photos)}"></span><span class="num">${categories[dishes[i].cat]}</span><span class="title">${dishes[i].name}</span></button>${favorite(i)}</article>`).join('')||'<p>No dishes found. <button id="reset">Show all dishes ↗</button></p>'
 if($('reset'))$('reset').onclick=()=>browse(true)
}
function browse(full,filter=0){
 expanded=full;category=filter;$('query').value=''
 render()
 $('collection').scrollIntoView()
}
$('menu').onclick=()=>setMenu(!$('nav').classList.contains('open'))
function setMenu(state){
 $('menu').setAttribute('aria-expanded',state)
 $('menu').textContent=state?'Close ×':'Menu ＋'
 $('nav').classList.toggle('open',state)
 document.querySelector('header').classList.toggle('opened',state)
}
$('nav').addEventListener('click',()=>setMenu(false),true)
document.addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)})
$('all').onclick=()=>browse(!expanded)
$('saved').onclick=()=>browse(true,category===-1?0:-1)
$('search').onclick=()=>{browse(true);$('query').focus({preventScroll:true})}
$('query').oninput=render
$('filters').onclick=e=>{if(e.target.dataset.category){category=+e.target.dataset.category;render()}}
$('art').onclick=()=>{photos=false;render()}
$('photos').onclick=()=>{photos=true;render()}
document.addEventListener('click',e=>{
 const b=e.target.closest('button')
 if(!b)return
 if(b.dataset.id)openDish(+b.dataset.id,false)
 if(b.dataset.save){
 const i=+b.dataset.save
 saved.has(i)?saved.delete(i):saved.add(i)
 try{localStorage.setItem('yuwei-favorites',JSON.stringify([...saved]))}catch{}
 render()
 if($('box').open)b.setAttribute('aria-pressed',saved.has(i))
 else document.querySelector('[data-save="'+i+'"]')?.focus({preventScroll:true})
 }
})
const box=$('box')
let sequence=[],offset=0,zoom=1,x=0,y=0
function openDish(i,fromCover=false,original=false,group=null){
 sequence=group|| (fromCover||!expanded?order:visible.slice())
 offset=sequence.indexOf(i)
 showPhoto=fromCover?original:photos
 box.className='exhibit'
 $('inside').innerHTML=`<div id="stage"><img draggable="false" alt=""><button id="zoom">＋ Zoom in</button></div>
 <aside><span class="meta" id="meta"></span><h2 id="dish" aria-live="polite"></h2>
 <div class="tools"><button id="toggle"></button><span id="keep"></span></div>
 <div class="strip"><button id="back" aria-label="Previous dish">←</button><span id="position"></span><button id="forward" aria-label="Next dish">→</button></div></aside>`
 box.showModal()
 const stage=$('stage')
 let drag
 stage.onpointerdown=e=>{
  if(e.target!==stage)return
  stage.setPointerCapture(e.pointerId)
  drag={a:e.clientX,b:e.clientY,x,y,moved:false}
 }
 stage.onpointermove=e=>{
  if(!drag)return
  const dx=e.clientX-drag.a,dy=e.clientY-drag.b
  if(Math.hypot(dx,dy)>5)drag.moved=true
  if(zoom>1){x=drag.x+dx;y=drag.y+dy;pan()}
 }
 stage.onpointerup=()=>{if(drag&&!drag.moved)changeZoom();drag=null}
 stage.onpointercancel=()=>drag=null
 $('toggle').onclick=()=>{showPhoto=!showPhoto;swap()}
 $('zoom').onclick=changeZoom
 $('back').onclick=()=>move(-1)
 $('forward').onclick=()=>move(1)
 paint()
}
function paint(){
 current=sequence[offset]
 const dish=dishes[current]
 $('position').textContent=(offset+1)+' / '+sequence.length
 $('meta').textContent=dateFormat.format(new Date(captures.find(([id])=>id===current)[1]))+' / '+categories[dish.cat]
 $('dish').textContent=dish.name
 $('keep').innerHTML=favorite(current)
 $('back').disabled=$('forward').disabled=sequence.length===1
 swap()

}
function swap(){
 const img=$('stage').querySelector('img')
 img.src=asset(current,showPhoto)
 img.alt=dishes[current].name+(showPhoto?' photograph':' illustration')
 $('toggle').textContent=showPhoto?'View illustration':'View photograph'
 zoom=1;x=y=0;pan()
}
function changeZoom(){zoom=zoom===1?2:1;x=y=0;pan()}
function pan(){
 const stage=$('stage'),img=stage.querySelector('img')
 const clamp=(v,n)=>Math.min(n,Math.max(-n,v))
 x=clamp(x,img.offsetWidth*(zoom-1)/2)
 y=clamp(y,img.offsetHeight*(zoom-1)/2)
 img.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')'
 stage.classList.toggle('magnified',zoom>1)
 $('zoom').textContent=zoom>1?'− Zoom out':'＋ Zoom in'
}
function move(step){
 if(sequence.length<2)return
 offset=(offset+step+sequence.length)%sequence.length
 paint()
}
box.onkeydown=e=>{
 if(current===null)return
 if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();move(e.key==='ArrowLeft'?-1:1)}
 if((e.key==='+'&&zoom===1)||(e.key==='-'&&zoom>1))changeZoom()
}
box.querySelector('.close').onclick=()=>box.close()
box.onclose=()=>{current=null;box.className='';$('inside').replaceChildren()}
render()
// Capture dates from the source photos. Only the calendar dates are retained.
const captures=[[4,"2024-10-18"],[37,"2024-11-03"],[38,"2024-11-09"],[35,"2024-11-17"],[12,"2024-11-19"],[11,"2024-11-24"],[14,"2024-11-28"],[39,"2024-11-28"],[2,"2024-11-28"],[40,"2024-11-29"],[43,"2025-01-25"],[56,"2025-01-28"],[44,"2025-02-16"],[13,"2025-04-03"],[15,"2025-05-22"],[20,"2025-07-18"],[23,"2025-08-09"],[22,"2025-08-31"],[30,"2025-09-04"],[60,"2025-10-04"],[36,"2025-10-04"],[41,"2025-11-15"],[3,"2025-11-19"],[54,"2025-11-27"],[42,"2025-11-27"],[55,"2025-11-27"],[10,"2025-11-28"],[49,"2026-02-13"],[58,"2026-02-27"],[29,"2026-02-27"],[16,"2026-04-18"],[19,"2026-04-18"],[17,"2026-05-15"],[51,"2026-05-15"],[21,"2026-05-18"],[8,"2026-05-20"],[52,"2026-06-18"],[0,"2026-07-02"],[1,"2026-07-03"],[9,"2026-07-03"],[6,"2026-07-21"],[7,"2026-07-24"],[24,"2026-08-10"],[26,"2026-08-12"],[5,"2026-08-12"],[27,"2026-08-16"],[25,"2026-08-16"],[45,"2026-08-28"],[46,"2026-09-25"],[47,"2026-09-29"],[28,"2026-09-29"],[57,"2026-09-29"],[48,"2026-10-03"],[18,"2026-10-07"],[50,"2026-10-11"],[31,"2026-11-06"],[32,"2026-11-06"],[33,"2026-11-06"],[34,"2026-11-11"],[53,"2026-11-13"],[59,"2026-11-13"]]
const memories=captures.map(entry=>entry[0])
const last=memories.length-1
const dateFormat=new Intl.DateTimeFormat('en-GB',{day:'numeric',month:'short',year:'numeric',timeZone:'UTC'})
const motion=matchMedia('(prefers-reduced-motion: reduce)')
const stream=$('stream'),journey=$('journey')
let phase=0,focused=-1,paused=motion.matches,travel=null,previousTime=0,raf=0
let width,height,portrait,dragging=null,swiped=false
const pieces=new Map()
const clamp=n=>Math.min(last,Math.max(0,n))
const ticks=captures.map(([,date],i)=>{
 const tick=document.createElement('i')
 const newYear=!i||date.slice(0,4)!==captures[i-1][1].slice(0,4)
 if(newYear||i===last||i%5===0)tick.className='major'
 $('ticks').append(tick)
 if(newYear||i===last){
  const b=document.createElement('button')
  b.textContent=i===last?'End':date.slice(0,4)
  if(i!==last)b.style.left=i/last*100+'%'
  b.onclick=()=>seek(i)
  b.dataset.year=i===last?'':b.textContent
  $('years').append(b)
 }
 return tick
})
function updateCaption(i){
 if(focused===i)return
 focused=i
 const [id,date]=captures[i]
 $('date').dateTime=date
 $('date').textContent=dateFormat.format(new Date(date))
 $('meal').textContent=dishes[id].name
 $('timeline').value=i
 $('timeline').setAttribute('aria-valuetext',$('date').textContent+' — '+dishes[id].name)
 $('earlier').disabled=i===0
 $('later').disabled=i===last
 ticks.forEach((el,k)=>{
  el.classList.toggle('past',k<i)
  el.classList.toggle('present',i===k)
 })
 for(const b of $('years').children)b.setAttribute('aria-current',b.dataset.year===date.slice(0,4))
}
function makePiece(i){
 const b=document.createElement('button')
 const id=memories[i]
 b.className='passing'
 b.setAttribute('aria-label','Open '+dishes[id].name)
 const img=new Image()
 img.draggable=false
 img.alt=''
 img.src=asset(id)
 b.append(img)
 b.onclick=e=>{if(!swiped||!e.detail)openDish(id,true,false,memories)}
 stream.append(b)
 pieces.set(i,b)
 return b
}
// Parallel rows recede towards one vanishing point. Each dish stays
// on its own side as the camera passes, then leaves the scene for good.
function position(){
 const start=Math.max(0,Math.floor(phase)-1),end=Math.min(last,start+10)
 for(const [i,b] of pieces)if(i<start||i>end){b.remove();pieces.delete(i)}
 updateCaption(Math.floor(phase+.41))
 const unit=Math.min(560,width*.74,height*.86)
 for(let i=start;i<=end;i++){
  const b=pieces.get(i)||makePiece(i)
  const d=i-phase
  const depth=Math.exp(-d*(portrait?.62:.56))
  const side=i%2===0?-1:1
  const spread=portrait?.17:.245
  const focal=portrait?.65:.585
  const vanishing=portrait?.02:.065
  const x=width*(.5+side*(spread*depth+Math.max(0,-d)**2*.43)*(1-Math.max(0,phase-last+1)))
  const y=height*(vanishing+(focal-vanishing)*depth)
  const size=Math.min(width*(portrait?.535:.38),height*(portrait?.55:.69))*depth
  const opacity=Math.min(1,Math.max(0,1+d*1.48),Math.max(0,1.11-.18*d))
  b.style.width=b.style.height=unit+'px'
  b.style.transform='translate3d('+(x-unit/2)+'px,'+(y-unit/2)+'px,0) scale('+size/unit+')'
  b.style.opacity=opacity
  b.style.zIndex=last-i
  b.style.pointerEvents=opacity>.42?'auto':'none'
  b.tabIndex=i===focused?0:-1
 }
}
function layout(){
 width=stream.clientWidth;height=stream.clientHeight
 portrait=width<height*1.15
 position()
 startFlow()
}
function startFlow(){if(!raf)raf=requestAnimationFrame(animate)}
function animate(now){
 raf=0
 if(dragging||document.hidden||scrollY>=journey.offsetHeight||box.open){previousTime=0;return}
 if(travel){
  const p=Math.min(1,(now-travel.start)/travel.ms)
  phase=travel.from+(travel.to-travel.from)*p*p*(3-2*p)
  if(p===1){travel=null;togglePause(true)}
 }else if(!paused){
  const speed=.39+.61*Math.pow(Math.sin(Math.PI*phase),2)
  phase=clamp(phase+Math.min(60,now-(previousTime||now))*speed/1000)
  if(phase===last)togglePause(true)
 }else{previousTime=0;return}
 previousTime=now
 position()
 startFlow()
}
function togglePause(stop){
 paused=stop
 const replay=phase===last
 $('flow').setAttribute('aria-label',replay?'Replay timeline':stop?'Play timeline':'Pause timeline')
 $('flow').querySelector('path').setAttribute('d',replay?'M1 1V6H6L4 4A4.5 4.5 0 1 1 3 9H1A6.4 6.4 0 1 0 2.7 2.7Z':stop?'M2 1L13 7L2 13Z':'M2 1H5V13H2ZM9 1H12V13H9Z')
 startFlow()
}
function seek(target,immediate=false){
 const to=clamp(target)
 travel=null
 if(immediate||motion.matches||Math.abs(to-phase)>4){phase=to;position()}
 else travel={from:phase,to,start:performance.now(),ms:350}
 togglePause(true)
}
$('memory').onclick=()=>openDish(memories[focused],true,false,memories)
$('flow').onclick=()=>{
 travel=null
 if(phase===last){phase=0;position()}
 togglePause(!paused)
}
$('earlier').onclick=()=>seek((travel?.to??focused)-1)
$('later').onclick=()=>seek((travel?.to??focused)+1)
$('timeline').oninput=e=>seek(+e.target.value,true)
stream.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return
 swiped=false
 dragging={x:e.clientX,start:phase}
 e.target.setPointerCapture(e.pointerId)
}
stream.onpointermove=e=>{
 if(!dragging||!e.isPrimary)return
 const dx=dragging.x-e.clientX
 if(Math.abs(dx)>6)swiped=true
 if(swiped)seek(dragging.start+dx/Math.min(width*.4,260),true)
}
stream.onpointerup=stream.onpointercancel=e=>{
 if(!e.isPrimary)return
 dragging=null
 if(swiped)seek(Math.round(phase))
 startFlow()
}
box.addEventListener('close',startFlow)
motion.addEventListener('change',()=>togglePause(motion.matches))
document.addEventListener('visibilitychange',startFlow)
new ResizeObserver(layout).observe(stream)
addEventListener('scroll',startFlow,{passive:true})
$('enter').onclick=e=>{
 e.preventDefault()
 $('collection').focus({preventScroll:true})
 window.scrollTo({top:journey.offsetHeight,behavior:'instant'})
}
layout()
togglePause(paused)
