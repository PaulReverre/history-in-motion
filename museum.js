'use strict';
const $=id=>document.getElementById(id);
const ico=name=>icons[name]||'';
const pad=n=>String(n).padStart(2,'0');
const panel=$('panel'), screenEl=$('screen'), video=$('movie'), rail=$('rail'), seek=$('seek');
const count=collection.length;
const films=collection.map((d,i)=>d.video?i:-1).filter(i=>i>=0);
const versions=[...document.querySelectorAll('[data-view]')];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
const labels=['Photorealism','Historical fidelity','Motion realism','Temporal consistency','Visual quality'];
const site='https://paulreverre.github.io/history-in-motion/';
let index, item, view='film', pair=false, tour=false, failure=false, serial=0, start, toast;
for(const el of document.querySelectorAll('[data-icon]'))el.innerHTML=ico(el.dataset.icon);
const title=d=>d.year+' · '+d.title;
const yearLabel=d=>d.year;
const thumb=d=>'<img src="'+d.thumb+'" style="object-position:'+d.focus+'" alt="">';
function fromHash(){
  const slug=location.hash.slice(1);
  const n=collection.findIndex(d=>d.slug===slug||d.id===slug);
  return n>=0?n:collection.findIndex(d=>d.slug==='first-flight');
}
rail.innerHTML=collection.map(d=>'<button class="thumb" title="'+d.title+'" aria-label="'+title(d)+'"><span class="ruler"></span><time>'+yearLabel(d)+'</time><span class="frame">'+thumb(d)+'</span></button>').join('');
function announcement(msg){
  $('status').textContent=msg;
  clearTimeout(toast);toast=setTimeout(()=>$('status').textContent='',2300);
}
function setPressed(button,active){button.setAttribute('aria-pressed',String(active));}
function track(instant=false){
  const target=rail.children[index];
  if(rail.scrollWidth<=rail.clientWidth)return;
  rail.scrollTo({left:target.offsetLeft-(rail.clientWidth-target.offsetWidth)/2,behavior:instant||reduced.matches?'instant':'smooth'});
}
function isFull(){return document.fullscreenElement===screenEl||screenEl.classList.contains('focus');}
function clock(t){return '0:'+pad(Math.floor(t||0));}
function progress(){
  const dur=video.duration;
  $('duration').textContent=clock(isFinite(dur)?dur:0);
  $('elapsed').textContent=clock(video.currentTime);
  if(!isFinite(dur)||!dur){seek.value=0;seek.style.setProperty('--pct','0%');return;}
  const p=video.currentTime/dur;
  seek.value=Math.round(p*1000);
  seek.style.setProperty('--pct',p*100+'%');
  seek.setAttribute('aria-valuetext',video.currentTime.toFixed(1)+' of '+dur.toFixed(1)+' seconds');
}
function transport(){
  const running=!video.paused&&!video.ended;
  const replay=video.ended&&!running;
  $('play').innerHTML=ico(running?'pause':replay?'arrow-counter-clockwise':'play');
  $('play').setAttribute('aria-label',running?'Pause film':replay?'Replay film':'Play film');
  $('play').title=$('play').getAttribute('aria-label');
}
// The frame follows each source. Two comparisons share a height on desktop
// or a width on a phone, even when the source and film have different ratios.
const phone=matchMedia('(max-width:570px)');
function sizeFrame(){
  if(!item)return;
  function ratio(kind){
    const dims=item.dimensions[kind]||item.dimensions.colour||item.dimensions.archive;
    return dims[0]/dims[1];
  }
  const a=ratio('archive');
  const b=view==='film'&&video.readyState>=1&&video.videoHeight ? video.videoWidth/video.videoHeight : ratio(view);
  const separate=pair&&phone.matches&&(!isFull()||innerHeight>innerWidth);
  const aspect=pair?(separate?1/(1/a+1/b):a+b):b;
  screenEl.classList.toggle('stack',separate);
  screenEl.style.setProperty('--shape',String(aspect));
  $('archiveView').style.setProperty('--part',String(a));
  $('newView').style.setProperty('--part',String(b));
}
function draw(){
  const moving=view==='film'&&!!item.video;
  const archive=view==='archive';
  if(!moving&&!video.paused)video.pause();
  $('archiveView').hidden=!archive&&!pair;
  $('newView').hidden=archive;
  $('colour').hidden=moving;
  video.hidden=!moving;
  $('badge').textContent=moving?'AI reconstruction':'AI colour study';
  const single=!item.video&&!item.stillPath;
  $('origin').textContent=item.medium==='Mezzotint'?'Original mezzotint':single?'Original colour':'Original photograph';
  $('switcher').hidden=tour||single;
  screenEl.classList.toggle('only',single);
  sizeFrame();
  $('compare').hidden=tour||(!item.video&&!item.stillPath);
  setPressed($('compare'),pair);
  $('compare').setAttribute('aria-label',pair?'End comparison':'Compare with original');
  $('scrub').hidden=!moving;
  $('endTour').hidden=$('docStatus').hidden=!tour;
  $('docStatus').textContent=tour?'AI film · '+pad(films.indexOf(index)+1)+' / '+pad(films.length):'';
  screenEl.classList.toggle('tour',tour);
  screenEl.classList.toggle('paired',pair);
  screenEl.classList.toggle('static',!moving);
  screenEl.classList.toggle('playable',moving&&!failure);
  $('fullCaption').hidden=!isFull()||!tour;
  $('fullCaption').innerHTML='<span>'+title(item)+' · '+item.summary+'</span>';
  $('expand').innerHTML=ico(isFull()?'arrows-in-simple':'arrows-out-simple');
  $('expand').setAttribute('aria-label',isFull()?'Exit fullscreen':'Fullscreen');
  $('expand').title=$('expand').getAttribute('aria-label');
  $('error').hidden=!moving||!failure;
  $('error').textContent=failure?'The film could not load. Choose Original or open the film in Read more.':'';
  setPressed($('documentary'),tour);
  $('documentary').title=tour?'End documentary':'Play all '+films.length+' films';
  for(const b of versions){
    b.hidden=(b.dataset.view==='film'&&!item.video)||(b.dataset.view==='colour'&&!item.stillPath);
    setPressed(b,b.dataset.view===view);
  }
  progress();transport();
}
async function playFilm(){
  const ticket=serial;
  if(video.ended)video.currentTime=0;
  try{await video.play();}
  catch(e){if(ticket===serial&&view==='film'&&e.name!=='AbortError')announcement('Use Play to resume the film.');}
}
function choose(n,{replace=true,mode='film',autoplay=false,keepPair=false}={}){
  serial++;video.pause();
  index=(n+count)%count;item=collection[index];failure=false;
  view=mode==='film'&&!item.video?'colour':mode;
  if(view==='colour'&&!item.stillPath)view='archive';
  pair=keepPair&&view!=='archive';
  if(replace&&location.hash!=='#'+item.slug)history.replaceState(null,'','#'+item.slug);
  document.title=item.title+' · History in Motion';
  $('number').textContent=pad(index+1);
  $('date').textContent=item.date;
  $('place').textContent=item.location;
  $('title').textContent=item.title;
  $('caption').textContent=item.summary;
  $('still').src=item.photo;$('still').alt=item.alt;
  $('colour').alt='AI colour study. '+item.alt;
  if(item.stillPath)$('colour').src=item.stillPath;else $('colour').removeAttribute('src');
  video.removeAttribute('src');
  video.setAttribute('aria-label',item.title+' · Silent AI reconstruction');
  if(item.video)video.src=item.video;
  video.load();
  [...rail.children].forEach((b,i)=>b.setAttribute('aria-current',String(i===index)));
  track(!replace);
  draw();
  if(view==='film'&&autoplay)playFilm();
}
function manual(n){
  const keep=view==='archive'&&(item.video||item.stillPath)?'archive':view==='colour'&&item.video?'colour':'film';
  const autoplay=!video.paused&&view==='film';
  if(tour){tour=false;choose(n,{autoplay});return;}
  choose(n,{mode:keep,autoplay,keepPair:pair});
}
function step(dir){
  if(tour){const i=films.indexOf(index);choose(films[(i+dir+films.length)%films.length],{autoplay:true});}
  else manual(index+dir);
}
function togglePlay(){if(video.paused)playFilm();else video.pause();}
function display(mode){
  if(mode==='archive')pair=false;
  view=mode;draw();if(view==='film')playFilm();
}
function togglePair(){
  if(tour||(!item.stillPath&&!item.video))return;
  if(view==='archive')view=item.stillPath?'colour':'film';
  pair=!pair;draw();
}
function stopTour(){tour=false;video.pause();draw();}
function documentary(){
  if(tour){stopTour();return;}
  tour=true;choose(films[0],{autoplay:true});
  announcement('Playing all '+films.length+' AI films in chronological order.');
}
async function expand(){
  if(document.fullscreenElement)await document.exitFullscreen();
  else if(screenEl.classList.contains('focus'))screenEl.classList.remove('focus');
  else{
    try{await screenEl.requestFullscreen();}
    catch{screenEl.classList.add('focus');}
  }
  draw();
}
[...rail.children].forEach((b,i)=>b.onclick=()=>manual(i));
for(const b of versions)b.onclick=()=>display(b.dataset.view);
$('prev').onclick=()=>step(-1);$('next').onclick=()=>step(1);
$('expand').onclick=expand;
$('play').onclick=video.onclick=togglePlay;
$('compare').onclick=togglePair;
$('documentary').onclick=documentary;
$('endTour').onclick=stopTour;
seek.oninput=()=>{if(Number.isFinite(video.duration)){video.currentTime=video.duration*Number(seek.value)/1000;progress();}};
video.ontimeupdate=video.ondurationchange=progress;
video.onloadedmetadata=()=>{sizeFrame();progress();};
window.addEventListener('resize',()=>{sizeFrame();track(true);});
video.onpause=video.onplay=transport;
video.onended=()=>{
  if(tour){
    const next=films[films.indexOf(index)+1];
    if(next!==undefined){choose(next,{autoplay:true});return;}
    stopTour();announcement('End of the documentary.');
  }
  transport();
};
video.onerror=()=>{if(video.error&&video.hasAttribute('src')){failure=true;tour=false;draw();}};
document.addEventListener('fullscreenchange',draw);
window.addEventListener('hashchange',()=>{panel.close();tour=false;choose(fromHash(),{replace:false});});
$('projection').addEventListener('touchstart',e=>{start=e.touches.length===1?e.touches[0]:null;},{passive:true});
$('projection').addEventListener('touchend',e=>{
 if(!start||e.touches.length)return;
 const p=e.changedTouches[0],dx=p.clientX-start.clientX;
 if(Math.abs(dx)>65&&Math.abs(dx)>Math.abs(p.clientY-start.clientY)*1.8)step(dx<0?1:-1);
 start=null;
},{passive:true});
function link(url,text){return '<a target="_blank" rel="noopener noreferrer" href="'+url+'">'+text+' ↗</a>';}
function openPanel(name,title,body,grid=false){
  video.pause();
  panel.classList.toggle('grid',grid);
  $('panelName').textContent=name;
  $('panelBody').innerHTML='<h2 id="panelTitle">'+title+'</h2>'+body;
  if(!panel.open)panel.showModal();
  panel.scrollTop=0;
  $('dismiss').focus({preventScroll:true});
}
function showCollection(){
  const cards=collection.map((d,i)=>'<button aria-current="'+(index===i)+'">'+thumb(d)+'<small>'+d.date+'</small>'+d.title+'</button>').join('');
  openPanel('Collection · 1771 – 1993','Ten scenes','<div class="grid-list">'+cards+'</div>',true);
  document.querySelectorAll('.grid-list button').forEach((b,i)=>b.onclick=()=>{panel.close();manual(i);});
}
function showAbout(){
  openPanel('About the exhibition','History <i>in</i> Motion',
   '<p>A hammer poised above an anvil. A hand on a keyboard. Ten scenes trace changes in the way people work, travel and communicate.</p>'+
   '<h3>What is real?</h3><p>Original shows a historic print or photograph. The first exhibit is a mezzotint from 1771, before the invention of photography. AI still shows a reconstruction. The colours, faces and small details can differ from the source. Every film imagines motion. None of these silent clips is historical footage.</p>'+
   '<h3>Using the timeline</h3><p>Choose a year or swipe across the picture. Compare pairs a source with its reconstruction when one is available. Each frame fits the entire image. Read more opens the history, sources and any film review.</p>'+
   '<h3>Documentary mode</h3><p>Watch the '+films.length+' available films in date order. The screening includes the Normandy landings and the cloud above Nagasaki. Still-only exhibits remain on the timeline.</p>'+
   '<h3>Keyboard</h3><p>Use the left and right arrows to change dates, Space for playback, C to compare, F for fullscreen and Escape to close.</p>'+
   '<h3>Credits</h3><p>Source and rights notes appear with each exhibit. The exhibition is noncommercial. The First Flight film includes footage made under Raphael’s free terms.</p>'+
   link(location.protocol==='file:'?'PRODUCTION.md':'https://github.com/PaulReverre/history-in-motion/blob/main/PRODUCTION.md','Production record')+link('https://github.com/PaulReverre/history-in-motion','Project files'));
}
function notes(){
  const d=item,m=d.movie;
  const score=m?.scores?'<dl>'+labels.map((l,i)=>'<div><dt>'+l+'</dt><dd>'+m.scores[i]+' / 10</dd></div>').join('')+'</dl><p>'+m.critique+'</p>':'';
  const film=m?'<h3>Imagined motion</h3><p>'+d.aim+'</p><p class="credit">'+m.provider+' · '+m.spec+'</p>'+(score?'<details><summary>Film review</summary>'+score+'</details>':''):d.stillPath?'<p class="credit">This exhibit includes a source and a colour study only.</p>':'<p class="credit">Original colour photograph. Displayed without AI reconstruction.</p>';
  openPanel('Exhibit '+pad(index+1)+' / '+pad(count),d.title,
    '<p class="credit">'+d.date+' · '+d.location+'<br>'+d.credit+'</p>'+
    '<button class="original" id="showOriginal" aria-label="View full original"><img src="'+d.photo+'" alt="'+d.alt+'"></button>'+
    '<h3>Historical record</h3><p>'+d.story+'</p>'+(d.archive?'<p>'+d.archive+'</p>':'')+
    (d.stillPath?'<h3>AI colour study</h3><p>'+d.still+'</p>':'')+film+
    '<h3>Sources and reuse</h3><p class="credit">'+d.rights+'</p>'+d.links.map(([t,url])=>link(url,t)).join(' ')+
    '<div class="tools"><button id="share">'+ico('link')+' Copy exhibit link</button>'+link(d.photo,'Original')+(d.stillPath?link(d.stillPath,'AI still'):'')+(d.video?link(d.video,'AI film'):'')+'</div>');
  $('showOriginal').onclick=()=>{panel.close();tour=false;display('archive');};
  $('share').onclick=async()=>{
   const url=site+'#'+d.slug;
   try{await navigator.clipboard.writeText(url);$('share').innerHTML=ico('check')+' Copied';}
   catch{const input=document.createElement('input');input.value=url;input.readOnly=true;input.setAttribute('aria-label','Exhibit link');$('share').replaceWith(input);input.select();}
  };
}
$('notes').onclick=notes;
$('collection').onclick=showCollection;
$('about').onclick=showAbout;
$('menu').onclick=()=>{
  openPanel('Museum','Explore','<button class="menu-item" id="mc">Collection '+ico('squares-four')+'</button><button class="menu-item" id="ma">About '+ico('info')+'</button><button class="menu-item" id="md">'+(tour?'End documentary':'Documentary mode')+' '+ico('film-strip')+'</button>');
  $('mc').onclick=showCollection;$('ma').onclick=showAbout;$('md').onclick=()=>{panel.close();documentary();};
};
$('dismiss').onclick=()=>panel.close();
panel.onclick=e=>{if(e.target===panel){const b=panel.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)panel.close();}};
window.addEventListener('keydown',e=>{
  if(e.defaultPrevented||e.altKey||e.ctrlKey||e.metaKey||panel.open||e.target.tagName==='INPUT')return;
  if(e.key==='Escape'){if(isFull())expand();else if(tour)stopTour();else if(pair)togglePair();return;}
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){
    e.preventDefault();step(e.key==='ArrowRight'?1:-1);
    if(rail.contains(e.target))rail.children[index].focus({preventScroll:true});
  }
  if(e.code==='Space'&&!e.target.closest('button,a')&&item.video){e.preventDefault();if(view==='film')togglePlay();else display('film');}
  if(e.key.toLowerCase()==='f')expand();
  if(e.key.toLowerCase()==='c')togglePair();
});
choose(fromHash(),{replace:false});
