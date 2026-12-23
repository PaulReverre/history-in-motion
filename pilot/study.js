'use strict';
const $ = id => document.getElementById(id);
const film = $('film'), viewer = $('viewer'), notes = document.querySelector('dialog');
const modes = [...document.querySelectorAll('[data-mode]')];
const scoreLabels = ['Photorealism','Historical fidelity','Motion realism','Temporal consistency','Visual quality'];
const sequence = $('studies');
const img = (id, ext) => 'media/' + id + ext;
const site = 'https://paulreverre.github.io/history-in-motion/pilot/';
const icon = name => icons[name] || '';
let item, index, mode = 'colour', pair = false;
for (const span of document.querySelectorAll('[data-icon]')) span.innerHTML = icon(span.dataset.icon);
sequence.innerHTML = studies.map(s=>'<a href="#'+s.slug+'"><img src="'+img(s.id,'-thumb.jpg')+'" alt=""><span><small>'+s.year+'</small>'+s.title+'</span></a>').join('');
function draw() {
  const moving = mode==='video', archive = mode==='original';
  if (!moving) film.pause();
  $('record').hidden = !archive && !pair;
  $('interpretation').hidden = archive;
  $('art').classList.toggle('both',pair);
  $('colour').hidden = moving;
  film.hidden = !moving;
  $('aiLabel').textContent = moving?'AI film':'AI still';
  $('type').textContent = archive?'The photograph':moving?'Imagined motion':'AI reconstruction';
  $('analysis').textContent = archive?item.archive:moving?item.aim:item.still;
  $('compare').setAttribute('aria-pressed',String(pair));
  $('compare').setAttribute('aria-label',pair?'End comparison':'Compare with original');
  modes.forEach(b=>{
    b.hidden = b.dataset.mode==='video' && !item.movie;
    b.setAttribute('aria-pressed',String(b.dataset.mode===mode));
  });
  $('status').textContent = item.title+', '+(pair?'Archive alongside ':'')+$('type').textContent;
}
function show(n) {
  index = (n+studies.length)%studies.length;
  item = studies[index];
  const d = item;
  document.title = d.title+' · Motion studies · History in Motion';
  $('number').textContent = 'Study 0'+(index+1)+' / 03';
  $('theme').textContent = d.theme;
  $('name').textContent = d.title;
  $('place').textContent = d.date+' · '+d.location;
  $('credit').textContent = d.credit;
  $('context').textContent = d.context;
  $('art').dataset.id = d.id;
  $('original').src = img(d.id,'-original.jpg');
  $('original').alt = 'Archival photograph. '+d.alt;
  $('colour').src = img(d.id,'.png');
  $('colour').alt = 'AI reconstruction. '+d.alt;
  film.pause();
  film.removeAttribute('src');
  film.poster = img(d.id,'.png');
  film.setAttribute('aria-label',d.title+' — AI-generated motion study');
  if(d.movie) film.src = img(d.id,'.mp4');
  else if(mode==='video') mode='colour';
  film.load();
  [...sequence.children].forEach((a,i)=>a.setAttribute('aria-current',String(i===index)));
  draw();
}
function route(){
  const slug=location.hash.slice(1);
  show(Math.max(0,studies.findIndex(s=>s.slug===slug)));
}
function go(offset) {
  const next = (index+offset+studies.length)%studies.length;
  location.hash = studies[next].slug;
}
window.addEventListener('hashchange',()=>{
  route();
  if (!document.fullscreenElement && !viewer.classList.contains('expanded')) window.scrollTo(0,0);
});
sequence.addEventListener('click',e=>{
  if(e.target.closest('a[aria-current="true"]')) window.scrollTo(0,0);
});
$('previous').onclick=()=>go(-1);
$('next').onclick=()=>go(1);
function play(){if(film.ended) film.currentTime=0;film.play().catch(()=>{$('status').textContent='Use the player controls to start the film.';});}
for (const button of modes) button.onclick=()=>{
  mode = button.dataset.mode;
  if(mode==='original') pair=false;
  draw();
  if(mode==='video') play();
};
$('compare').onclick=()=>{
  if(mode==='original') mode='colour';
  pair=!pair;
  draw();
};
film.addEventListener('error',()=>{
  if(mode==='video' && film.hasAttribute('src')) {
    mode='colour';draw();$('analysis').textContent='The film could not load. The AI still is shown here. Open Sources & review to access the file directly.';
  }
});
function syncFull(){
  const full=document.fullscreenElement===viewer||viewer.classList.contains('expanded');
  $('full').setAttribute('aria-label',full?'Exit fullscreen':'Enter fullscreen');
  $('full').title=full?'Exit fullscreen':'Enter fullscreen';
  $('full').innerHTML=icon(full?'arrows-in-simple':'arrows-out-simple');
}
document.addEventListener('fullscreenchange',syncFull);
$('full').onclick=async()=>{
  if(document.fullscreenElement) return document.exitFullscreen();
  if(viewer.classList.contains('expanded')) viewer.classList.remove('expanded');
  else {
    try{await viewer.requestFullscreen();}
    catch{viewer.classList.add('expanded');}
  }
  syncFull();
};
function details(){
  film.pause();
  const d=item, m=d.movie;
  $('detail').innerHTML='<h2 id="heading">'+d.title+'</h2><p>'+d.credit+' · '+d.date+'</p>'+
    '<h3>The source</h3><p>'+d.rights+'</p><p>'+d.links.map(([label,href])=>'<a target="_blank" rel="noopener noreferrer" href="'+href+'">'+label+' ↗</a>').join(' ')+'</p>'+
    '<h3>What changed</h3><p>'+d.still+'</p>'+
    (m?'<h3>Film review</h3><p>'+m.provider+' · '+m.spec+'</p><dl>'+
      scoreLabels.map((t,i)=>'<div><dt>'+t+'</dt><dd>'+m.scores[i]+' / 10</dd></div>').join('')+
      '</dl><p>'+m.critique+'</p>':'<h3>Film pending</h3><p>No verified film is available for this study. Only the photograph and AI still are on display.</p>')+
    '<h3>Study files</h3><p><a href="media/'+d.id+'-original.jpg" target="_blank" rel="noopener">Archive view ↗</a> <a href="media/'+d.id+'.png" target="_blank" rel="noopener">AI still ↗</a> '+
    (m?'<a href="media/'+d.id+'.mp4" target="_blank" rel="noopener">AI film ↗</a>':'')+'</p>'+
    '<p>All reconstructions are AI-generated. The original photographs document a single moment. Colour choices, gestures and timing in each study are interpretations.</p>'+
    '<p><a href="'+(location.protocol==='file:'?'PRODUCTION.md':'https://github.com/PaulReverre/history-in-motion/blob/main/pilot/PRODUCTION.md')+'" target="_blank" rel="noopener">Workflow, prompts and all takes ↗</a></p>';
  notes.showModal();notes.scrollTop=0;
}
$('sources').onclick=$('openNotes').onclick=details;
$('close').onclick=()=>notes.close();
notes.onclick=e=>{if(e.target===notes){const box=notes.getBoundingClientRect();if(e.clientX<box.left||e.clientX>box.right||e.clientY<box.top||e.clientY>box.bottom)notes.close();}};
$('share').onclick=async()=>{
  const url=site+'#'+item.slug;
  try{
    await navigator.clipboard.writeText(url);$('share').innerHTML=icon('check');$('status').textContent='Study link copied.';
    setTimeout(()=>$('share').innerHTML=icon('link'),1700);
  }catch{window.prompt('Copy this study link',url);}
};
document.addEventListener('keydown',e=>{
  if(notes.open||e.metaKey||e.ctrlKey||e.altKey||e.target===film) return;
  if(e.key==='Escape' && viewer.classList.contains('expanded')) $('full').click();
  if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();go(e.key==='ArrowRight'?1:-1);}
  if(e.key.toLowerCase()==='f') $('full').click();
  if(e.key.toLowerCase()==='c') $('compare').click();
  if(e.code==='Space' && !e.target.closest('button,a') && item.movie){
    e.preventDefault();
    if(mode!=='video'){mode='video';draw();}
    if(film.paused) play();else film.pause();
  }
});
route();
