'use strict';
const $ = id => document.getElementById(id);
const ico = name => icons[name];
const pad = n => String(n).padStart(2, '0');
const count = collection.length;
const photo = (d, suffix = '.jpg') => 'media/' + d.slug + suffix;
const description = d => d.method === 'wan' ? 'Wan 2.2' : d.method === 'sequence' ? 'RIFE 4.9 · interpolated poses' : d.method === 'composite' ? 'Wan 2.2 · composite' : 'RIFE 4.9 · guided animation';
const label = d => d.year + ' · ' + d.title;
const panel = $('panel'), cinema = $('cinema'), film = $('movie'), rail = $('rail');
const reduced = matchMedia('(prefers-reduced-motion: reduce)');
let index = 0, showing = 0, tour = false, mode = 'motion', resumeOriginal = false;
let request = 0;
document.querySelectorAll('[data-icon]').forEach(el => el.innerHTML = ico(el.dataset.icon));
function fromHash() {
  return Math.max(0, collection.findIndex(d => d.slug === location.hash.slice(1)));
}
function thumbnail(d) {
  return '<img src="' + photo(d, '-thumb.jpg') + '" alt="" style="object-position:' + d.focus + '">';
}
rail.innerHTML = collection.map((d,i) => '<button class="thumb" title="' + d.title + '" aria-label="' + label(d) + '"><figure>' + thumbnail(d) + '</figure><span>' + d.year + '</span></button>').join('');
function choose(n, update = true) {
  index = (n + count) % count;
  const d = collection[index];
  if (update && location.hash !== '#' + d.slug) history.replaceState(null, '', '#' + d.slug);
  document.title = d.title + ' · History in Motion';
  $('number').textContent = pad(index + 1);
  $('copy').innerHTML = '<div class="'+(update?'incoming':'')+'"><div class="locale caps"><b>' + d.year + '</b><span></span>' + d.location + '</div><h1 class="' + (d.title.length>14?'long':'') + '">' + d.title + '</h1><p class="byline">' + d.credit + '</p></div>';
  const wrap = $('photograph');
  const url = photo(d), current = ++request;
  function position(img) {
    img.style.objectPosition = d.focus;
    img.style.setProperty('--mobile',d.focus.split(' ')[0]);
    img.alt = d.alt;
  }
  if (wrap.lastElementChild.getAttribute('src') === url) position(wrap.lastElementChild);
  else {
    const image = new Image();
    position(image);
    image.onload = () => {
      if (request !== current) return;
      image.className = 'incoming';
      wrap.append(image);
      while (wrap.childElementCount>2) wrap.firstElementChild.remove();
      setTimeout(() => { if (wrap.lastElementChild===image && wrap.childElementCount>1) wrap.firstElementChild.remove(); },550);
    };
    image.onerror = () => { if (!image.src.endsWith('-thumb.jpg')) image.src=photo(d,'-thumb.jpg'); };
    image.src = url;
  }
  Array.from(rail.children).forEach((b,i) => b.setAttribute('aria-current',String(index===i)));
  const target = rail.children[index];
  if(rail.scrollWidth > rail.clientWidth) rail.scrollTo({left:target.offsetLeft - (rail.clientWidth-target.offsetWidth)/2,behavior:reduced.matches || !update?'instant':'smooth'});
}
Array.from(rail.children).forEach((button,i) => button.onclick = () => choose(i));
$('prev').onclick = () => choose(index-1);
$('next').onclick = () => choose(index+1);
window.addEventListener('hashchange',() => { closeViewer(); panel.close(); choose(fromHash(),false); });
let start;
document.querySelector('.hero').addEventListener('touchstart',e => {
  start = e.touches.length===1 ? e.touches[0] : null;
},{passive:true});
document.querySelector('.hero').addEventListener('touchend',e => {
  if(!start || e.touches.length) return;
  const p=e.changedTouches[0], dx=p.clientX-start.clientX;
  if(Math.abs(dx)>65 && Math.abs(dx)>Math.abs(p.clientY-start.clientY)*1.8) choose(index+(dx<0?1:-1));
  start=null;
},{passive:true});
function lock() {document.body.classList.toggle('dialog-open',panel.open || cinema.open);}
function openPanel(type, name, html) {
  panel.className=type;
  $('panelName').textContent=name;
  $('panelBody').innerHTML=html;
  if(!panel.open) panel.showModal();
  panel.scrollTop=0;
  $('dismiss').focus({preventScroll:true});
  lock();
}
function link(url,label) {
  return '<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+label+' '+ico('arrow-up-right')+'</a>';
}
function section(t) {return '<h3 class="caps">'+t+'</h3>';}
$('dismiss').onclick=() => panel.close();
panel.addEventListener('close', lock);
panel.onclick=e => {if(e.target===panel && e.clientX < panel.getBoundingClientRect().left) panel.close();};
$('menu').onclick=() => {
  openPanel('menu','History in Motion','<h2 id="panelTitle">Museum</h2>'+['Collection','Exhibit notes','About'].map(t=>'<button class="menu-link">'+t+ico('arrow-right')+'</button>').join(''));
  panel.querySelectorAll('.menu-link').forEach((b,n)=>b.onclick=()=>[$('collection'),$('notes'),$('about')][n].click());
};
$('collection').onclick=() => {
  const cards=collection.map((d,i)=>'<button aria-current="'+(index===i)+'">'+thumbnail(d)+'<span class="caps">'+pad(i+1)+' / '+d.year+'</span>'+d.title+'</button>').join('');
  openPanel('grid','Collection · 1856 – 1968','<h2 id="panelTitle">Ten photographs</h2><p class="fine"><a href="pilot/index.html">Explore three new colour studies '+ico('arrow-right')+'</a></p><div class="grid-list">'+cards+'</div>');
  panel.querySelectorAll('.grid-list button').forEach((b,i)=>b.onclick=()=>{choose(i);panel.close();});
};
$('about').onclick=() => {
  openPanel('about','About the exhibition','<h2 id="panelTitle">History <i>in</i> Motion</h2>'+
    '<p class="intro">What happened in the seconds after the shutter closed?</p><p>These ten photographs span 112 years, from a ship off Normandy to the view from Apollo 8. The exhibition pairs each surviving image with a short, silent AI reconstruction.</p>'+
    '<p class="fine"><a href="pilot/index.html">Three colour studies · First Flight, Migrant Mother &amp; Earthrise '+ico('arrow-right')+'</a></p>'+
    section('How to look')+'<p>Start with the photograph. Read the exhibit notes for the historical record, then play the imagined scene. In the viewer, choose Compare and drag the divider across the frame. Original shows the complete photograph, including all twelve panels of Muybridge’s card.</p>'+
    section('What the camera recorded')+'<p>The opening images are crops of archival scans. Each film is an interpretation. Movement, timing and changes in detail are synthetic. No clip is historical footage. The exhibit notes identify the model, the source and the choices made for each reconstruction.</p>'+
    section('The screening')+'<p>Documentary mode plays every film once in chronological order at a slower pace, with short captions. Two exhibits depict the Second World War, including the bombing of Nagasaki.</p>'+
    '<div class="panel-actions"><button class="primary" id="screening">'+ico('play')+'Start documentary</button></div>'+
    section('Sources and navigation')+'<p class="fine">The selection begins with Wikipedia’s list of significant photographs. Each exhibit links to its archival sources. Use the arrow keys to move, Space to play or pause, F for fullscreen and Escape to exit.</p>'+
    '<p class="fine">'+link('https://en.wikipedia.org/wiki/List_of_photographs_considered_the_most_important','Selection index')+link('https://github.com/PaulReverre/history-in-motion','Project and credits')+'</p>');
  $('screening').onclick=()=>openViewer(0,true);
};
$('notes').onclick=() => {
  const d=collection[index];
  openPanel('notes','Exhibit '+pad(index+1)+' / 10','<h2 id="panelTitle">'+d.title+'</h2><p class="fine">'+d.credit+' · '+d.date+'<br>'+d.location+'</p>'+
    '<button class="original" id="showOriginal" aria-label="View full original photograph"><img src="'+photo(d)+'" alt="'+d.alt+'"></button><p class="fine"><i>'+d.catalogue+'</i><br>'+d.by+'</p>'+
    '<p class="intro">'+d.summary+'</p>'+(d.slug==='earthrise'?'<p class="fine"><a href="pilot/index.html#earthrise">View the new colour study '+ico('arrow-right')+'</a></p>':'')+section('Historical record')+'<p>'+d.story+'</p>'+
    section('Imagined motion')+'<p>'+d.imagined+'</p><p class="fine">AI-generated reconstruction · '+description(d)+'</p>'+
    '<div class="panel-actions"><button id="seeBoth" class="primary">'+ico('split-horizontal')+'Compare</button><button id="share">'+ico('link')+'Copy exhibit link</button></div>'+
    section('Source and reuse')+'<p class="fine">'+d.rights+'</p><p class="fine">'+link(d.link,d.provider)+link(d.record,'Rights and record')+link(d.scan,'Full scan')+'</p>'+
    '<details><summary>'+(d.method==='wan'?'Generation prompt':'Motion direction')+'</summary><p class="fine">'+d.prompt+'</p></details>');
  $('showOriginal').onclick=()=>openViewer(index,false,'original');
  $('seeBoth').onclick=()=>openViewer(index,false,'split');
  $('share').onclick=async()=>{
    const url=(location.protocol==='file:'?'https://paulreverre.github.io/history-in-motion/':location.href.split('#')[0])+'#'+d.slug;
    try {await navigator.clipboard.writeText(url);$('share').innerHTML=ico('check')+'Link copied';}
    catch {window.prompt('Copy this exhibit link',url);}
  };
};
function updateMode(next) {
  if(mode==='original' && next!=='original' && resumeOriginal) playFilm();
  if(next==='original' && mode!=='original') {resumeOriginal=!film.paused;film.pause();}
  mode=next;
  const original=mode==='original', split=mode==='split';
  $('still').hidden=mode==='motion';
  $('projection').classList.toggle('split',split);
  $('divider').hidden=$('wipe').hidden=!split;
  $('originalLabel').hidden=mode==='motion';
  $('aiLabel').hidden=original;
  $('switch').setAttribute('aria-pressed',split);
  $('archive').setAttribute('aria-pressed',original);
  $('seek').disabled=original;
  $('error').hidden=original || !film.error;
  const d=collection[showing];
  $('caption').textContent=original?d.alt:tour?d.summary:d.imagined;
  $('method').textContent=original?d.credit:description(d);
  updateTransport();
}
function updateTransport(){
  const paused=film.paused || film.ended;
  $('toggle').innerHTML=ico(paused?'play':'pause');
  $('toggle').setAttribute('aria-label',paused?'Play':'Pause');
  $('replay').hidden=!paused || mode!=='motion' || !$('error').hidden;
  $('replay').innerHTML=ico(film.ended?'arrow-counter-clockwise':'play');
  $('replay').setAttribute('aria-label',film.ended?'Replay':'Resume playback');
}
async function playFilm() {
  try {await film.play();} catch(e){if(e.name!=='AbortError')updateTransport();}
}
function toggleFilm() {
  if(mode==='original'){resumeOriginal=false;updateMode('motion');}
  if(!film.paused && !film.ended) film.pause();
  else if(tour && film.ended && showing===count-1) run(0);
  else playFilm();
}
function run(n, nextMode='motion'){
  showing=(n+count)%count;
  const d=collection[showing];
  mode='motion';resumeOriginal=false;
  $('error').hidden=true;
  $('filmTitle').textContent=d.title;
  $('filmIndex').textContent=(tour?'Documentary':'Exhibit')+' '+pad(showing+1)+' / 10 · '+d.year;
  $('chapters').hidden=!tour;
  Array.from($('chapters').children).forEach((b,i)=>b.setAttribute('aria-current',i===showing));
  $('still').src=photo(d);$('still').alt=d.alt;
  $('wipe').value=50;syncDivider();
  $('elapsed').textContent='0:00';$('duration').textContent='0:00';
  film.poster=photo(d);
  film.setAttribute('aria-label','AI-generated reconstruction of '+d.title);
  film.src=photo(d,'.mp4');
  film.loop=!tour;
  film.playbackRate=tour ? .55 : 1;
  updateMode(nextMode);
  if(nextMode!=='original') playFilm();
}
function openViewer(n, documentary=false,next='motion') {
  panel.close();
  tour=documentary;
  if(!cinema.open) cinema.showModal();
  lock();
  run(n,next);
}
function closeViewer(){
  if(!cinema.open)return;
  if(document.fullscreenElement) document.exitFullscreen().catch(()=>{});
  film.pause();$('screen').classList.remove('focus');updateFullscreen();cinema.close();lock();
  if(index!==showing)choose(showing);
}
function syncDivider(){
  $('projection').style.setProperty('--at',$('wipe').value+'%');
  $('wipe').setAttribute('aria-valuetext',$('wipe').value+'% original');
}
function clock(t){return '0:'+pad(Math.floor(t||0));}
function progress() {
  if(!Number.isFinite(film.duration))return;
  const p=film.currentTime/film.duration;
  $('elapsed').textContent=clock(film.currentTime);
  $('duration').textContent=clock(film.duration);
  $('seek').value=Math.round(p*1000);
  $('seek').style.setProperty('--pct',p*100+'%');
  $('seek').setAttribute('aria-valuetext',film.currentTime.toFixed(1)+' of '+film.duration.toFixed(1)+' seconds');
}
function step(dir){run(showing+dir,mode);}
async function expand(){
  try {
    if(document.fullscreenElement)await document.exitFullscreen();
    else if($('screen').requestFullscreen)await $('screen').requestFullscreen();
    else if(film.webkitEnterFullscreen && mode==='motion')film.webkitEnterFullscreen();
    else $('screen').classList.toggle('focus');
  }catch{$('screen').classList.toggle('focus');}
  updateFullscreen();
}
function updateFullscreen(){
  const full=Boolean(document.fullscreenElement)||$('screen').classList.contains('focus');
  $('expand').innerHTML=ico(full?'arrows-in-simple':'arrows-out-simple');
  $('expand').setAttribute('aria-label',full?'Exit fullscreen':'Enter fullscreen');
}
document.addEventListener('fullscreenchange',updateFullscreen);
$('chapters').innerHTML=collection.map(d=>'<button aria-label="'+label(d)+'" title="'+label(d)+'"></button>').join('');
Array.from($('chapters').children).forEach((b,i)=>b.onclick=()=>run(i));
$('documentary').onclick=()=>openViewer(0,true);
$('play').onclick=()=>openViewer(index);
$('compare').onclick=()=>openViewer(index,false,'split');
$('closeFilm').onclick=closeViewer;
cinema.oncancel=e=>{e.preventDefault();closeViewer();};
$('expand').onclick=expand;
$('toggle').onclick=$('replay').onclick=film.onclick=toggleFilm;
$('back').onclick=()=>step(-1);$('forward').onclick=()=>step(1);
$('switch').onclick=()=>updateMode(mode==='split'?'motion':'split');
$('archive').onclick=()=>updateMode(mode==='original'?'motion':'original');
$('wipe').oninput=syncDivider;
$('seek').oninput=()=>{if(Number.isFinite(film.duration)){film.currentTime=film.duration*Number($('seek').value)/1000;progress();}};
film.onloadedmetadata=()=>{film.playbackRate=tour ? .55 : 1;progress();};
film.ontimeupdate=progress;
film.onpause=film.onplay=updateTransport;
film.onended=()=>{
  if(cinema.open && tour && showing<count-1) run(showing+1,mode);
  else updateTransport();
};
film.onerror=()=>{
  if(!cinema.open)return;
  $('error').textContent='The film could not load. Select Original to see the photograph or move to another exhibit.';
  $('error').hidden=mode==='original';updateTransport();
};
window.addEventListener('keydown',e=>{
  if(e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey || panel.open || e.target.tagName==='INPUT') return;
  if(cinema.open && e.key==='Escape' && $('screen').classList.contains('focus')){e.preventDefault();expand();return;}
  if(e.key==='ArrowRight' || e.key==='ArrowLeft'){
    e.preventDefault();const dir=e.key==='ArrowRight'?1:-1;
    if(cinema.open) step(dir);else {choose(index+dir);if(rail.contains(e.target))rail.children[index].focus({preventScroll:true});}
  }
  if(e.code==='Space' && (cinema.open || e.target.tagName!=='BUTTON')){
    e.preventDefault();if(cinema.open) toggleFilm();else openViewer(index);
  }
  if(cinema.open && e.key.toLowerCase()==='f') expand();
});
choose(fromHash(),false);
