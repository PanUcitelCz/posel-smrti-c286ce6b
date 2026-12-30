'use strict'
// V režimu celé obrazovky zůstává otevřená stejná galerie i přehrávač.
// Na iPhonu bez Element.requestFullscreen využijeme celou dostupnou plochu.
const expanded=()=>document.documentElement.classList.contains('expanded')
const mediaUrl=([file])=>file.startsWith('media/')?file:ROZLISENI.prefix+file
const dimensions=(w,h)=>w+' × '+h
let videoMax=!navigator.connection?.saveData
function viewerToolbar(){
 return '<div class="media-line"><div class="resolution">'+
  '<button class="tool" id="quality" aria-pressed="false">'+sym('Layers3')+'Plná kvalita</button>'+
  '<span role="status" id="dimensions"></span></div>'+
  '<div id="scale" class="steps">'+tool('out','Oddálit','Minus')+'<span>1×</span>'+tool('in','Přiblížit','Plus')+
  '<button class="tool" id="pixels" title="Skutečná velikost snímku" aria-label="Skutečná velikost snímku 1 : 1">1 : 1</button>'+
  tool('reset','Přizpůsobit oknu','RotateCcw')+'</div>'+
  '<button class="tool" id="fullscreen"></button></div>'
}
function screenControls(){
 const on=expanded(),button=$('#fullscreen')
 if(!button)return
 const title=on?'Ukončit celou obrazovku':'Celá obrazovka'
 button.title=title
 button.setAttribute('aria-label',title)
 button.setAttribute('aria-pressed',String(on))
 button.innerHTML=sym(on?'X':'Maximize')+'<span>'+title+'</span>'
 for(const el of $$('.skip,header,footer,.crumb,.detail-title,.bio aside,.clips'))el.inert=on
}
function closeExpanded(focus=true){
 document.documentElement.classList.remove('expanded')
 if(document.fullscreenElement===main)document.exitFullscreen().catch(()=>{})
 screenControls()
 if(focus)$('#fullscreen')?.focus({preventScroll:true})
}
document.addEventListener('fullscreenchange',()=>{
 if(!document.fullscreenElement&&expanded())closeExpanded()
})

function setupViewer(entry,split){
 const stage=$('.stage'),panel=()=>stage.firstElementChild,quality=$('#quality'),pixels=$('#pixels')
 const info=$('#dimensions'),screen=$('#fullscreen'),scale=$('#scale')
 let revision=0,mode='',zoom=1,actual=false,full=false,hi=null,drag=null,staging=null
 let width=0,height=0,centerX=.5,centerY=.5,videoFile='',playingMax=false
 function reset(){
  revision++
  if(staging)staging.removeAttribute('src')
  staging=null
  zoom=1;actual=false;mode='';hi=null;drag=null
  width=height=0;centerX=centerY=.5
  info.textContent=''
  info.removeAttribute('title')
  stage.removeAttribute('aria-busy')
  stage.classList.remove('magnified','dragging','small-source')
  quality.disabled=false
  quality.hidden=true
  quality.removeAttribute('title')
  quality.setAttribute('aria-pressed','false')
  stage.scrollTo(0,0)
 }
 function sourceLabel(isMax){
  quality.hidden=!hi
  quality.innerHTML=sym(isMax?'Check':'Layers3')+'Plná kvalita'
  quality.setAttribute('aria-pressed',String(isMax))
  if(hi){
   const size=(hi[3]/1e6).toLocaleString('cs-CZ',{maximumFractionDigits:1})
   quality.title=isMax?'Přepnout na menší soubor':'Načíst '+dimensions(hi[1],hi[2])+' · '+size+' MB'
  }
 }
 function toggleScreen(){
  if(expanded()){closeExpanded();return}
  $('#detail').getAnimations().forEach(a=>a.cancel())
  document.documentElement.classList.add('expanded')
  screenControls()
  if(document.fullscreenEnabled&&main.requestFullscreen)main.requestFullscreen().catch(()=>{})
  screen.focus({preventScroll:true})
  if(mode==='movie'){
   if(hi&&!playingMax)switchMovie(true)
  }else if(hi&&!full)loadImage(true)
 }
 screen.onclick=toggleScreen
 screenControls()
 // Posun držíme v souřadnicích obrazu, aby se při přiblížení nezměnil střed.
 function alignSlider(){
  if(mode!=='compare'||split||zoom===1)return
  const p=panel(),style=p.style
  style.setProperty('--shift',stage.scrollLeft+'px')
  style.setProperty('--handle',stage.scrollLeft+stage.clientWidth*p.querySelector('input').valueAsNumber/100+'px')
  style.setProperty('--handle-y',stage.scrollTop+stage.clientHeight/2+'px')
  style.setProperty('--visible-width',stage.clientWidth+'px')
 }
 function remember(){
  if(mode==='movie'||!panel())return
  centerX=(stage.scrollLeft+stage.clientWidth/2)/stage.scrollWidth
  centerY=(stage.scrollTop+stage.clientHeight/2)/stage.scrollHeight
  alignSlider()
 }
 function layout(){
  if(!mode||mode==='movie'||!panel())return
  const w=stage.clientWidth,h=stage.clientHeight
  if(!w||!h)return
  const fit=width&&height&&!split?Math.min(w/width,h/height):1
  const nativeScale=1/fit
  const max=Math.max(4,nativeScale)
  zoom=actual?nativeScale:Math.min(max,Math.max(1,zoom))
  const box=panel()
  const small=actual&&zoom<1
  stage.classList.toggle('small-source',small)
  box.style.width=small?width+'px':zoom===1?'100%':Math.max(w,Math.round((split?w:width*fit)*zoom))+'px'
  box.style.height=small?height+'px':zoom===1?'100%':Math.max(h,Math.round((split?h:height*fit)*zoom))+'px'
  stage.classList.toggle('magnified',zoom>1)
  stage.scrollLeft=centerX*stage.scrollWidth-w/2
  stage.scrollTop=centerY*stage.scrollHeight-h/2
  alignSlider()
  scale.querySelector('span').textContent=zoom.toLocaleString('cs-CZ',{maximumFractionDigits:1})+'×'
  $('#out').disabled=zoom<=1
  $('#reset').disabled=zoom===1
  $('#in').disabled=zoom>=max
  pixels.setAttribute('aria-pressed',String(actual))
 }
 function size(by){
  remember()
  actual=by==='native'
  zoom=by===0?1:actual?zoom:zoom+by
  if(hi&&by!==0&&!full)loadImage(true)
  layout()
 }
 $('#in').onclick=()=>size(.5)
 $('#out').onclick=()=>size(-.5)
 $('#reset').onclick=()=>size(0)
 pixels.onclick=()=>size(actual?0:'native')
 const resize=new ResizeObserver(layout)
 resize.observe(stage)
 // Při zvětšení je jezdec přístupný u dělicí čáry, zbylá plocha slouží k posunu.
 stage.addEventListener('scroll',remember,{passive:true})
 stage.addEventListener('dragstart',e=>{if(e.target.tagName==='IMG')e.preventDefault()})
 stage.addEventListener('pointerdown',e=>{
  if(zoom<=1||e.pointerType==='touch'||e.button!==0||e.target.matches('input,video'))return
  drag=[e.clientX+stage.scrollLeft,e.clientY+stage.scrollTop]
  stage.setPointerCapture(e.pointerId)
  stage.classList.add('dragging')
  e.preventDefault()
 })
 stage.addEventListener('pointermove',e=>{
  if(!drag||!stage.hasPointerCapture(e.pointerId))return
  stage.scrollLeft=drag[0]-e.clientX
  stage.scrollTop=drag[1]-e.clientY
 })
 stage.addEventListener('lostpointercapture',()=>{drag=null;stage.classList.remove('dragging')})
 stage.ondblclick=e=>{
  if(mode==='movie'||e.target.matches('input')||split)return
  if(zoom>1){size(0);return}
  const r=stage.getBoundingClientRect()
  size('native')
  if(width&&height){
   const fit=Math.min(r.width/width,r.height/height)
   centerX=.5+(e.clientX-r.left-r.width/2)/(fit*width)
   centerY=.5+(e.clientY-r.top-r.height/2)/(fit*height)
   layout()
  }
 }
 function imageSize(img){
  width=img.naturalWidth;height=img.naturalHeight
  if(!split&&width)info.textContent=dimensions(width,height)
  layout()
 }
 function loadImage(wantMax){
  if(!hi)return
  const pending=++revision,img=stage.querySelector('img:not(.prev)')
  full=wantMax
  sourceLabel(full)
  if(staging)staging.removeAttribute('src')
  const src=full?mediaUrl(hi):entry.after
  const next=staging=new Image()
  stage.setAttribute('aria-busy','true')
  info.textContent='Načítám…'
  next.onload=()=>{
   if(revision!==pending)return
   next.className=img.className
   next.alt=img.alt
   next.style.cssText=img.style.cssText
   img.replaceWith(next)
   staging=null
   stage.removeAttribute('aria-busy')
   imageSize(next)
  }
  next.onerror=()=>{
   if(revision!==pending)return
   staging=null
   stage.removeAttribute('aria-busy')
   full=img.src===mediaUrl(hi)
   sourceLabel(full)
   info.textContent=full?'Plný snímek':'Jen náhled'
   info.title='Změna kvality se nezdařila. Zkuste to znovu.'
   width=img.naturalWidth;height=img.naturalHeight
   layout()
  }
  next.src=src
 }
 function picture(which){
  mode=which
  scale.hidden=false
  pixels.hidden=split
  hi=!split&&['compare','after'].includes(which)?ROZLISENI.full[entry.id]:null
  const img=stage.querySelector('img:not(.prev)')
  const slider=stage.querySelector('input[type="range"]')
  if(slider)slider.oninput=()=>{
   panel().style.setProperty('--pos',slider.value+'%')
   alignSlider()
  }
  const current=revision
  stage.setAttribute('aria-busy','true')
  Promise.all([...stage.querySelectorAll('img')].map(i=>i.decode().catch(()=>{}))).then(()=>{
   if(revision!==current)return
   stage.removeAttribute('aria-busy')
   if(img.naturalWidth)imageSize(img)
   else info.textContent='Chyba načtení'
  })
  if(img.complete&&img.naturalWidth)imageSize(img)
  else layout()
  sourceLabel(false)
  quality.onclick=()=>{
   if(full)actual=false
   loadImage(!full)
  }
  if(hi&&(expanded()||full))loadImage(true)
 }
 // Explicitní typ je důležitý pro WebKit při přesměrování na GitHub Releases.
 function movie(file,play){
  mode='movie'
  scale.hidden=true
  hi=ROZLISENI.clips[file]
  videoFile=file
  quality.onclick=()=>switchMovie(!playingMax)
  playMovie(play,0,1,expanded()||videoMax)
 }
 function switchMovie(useMax){
  const v=stage.querySelector('video')
  if(!v)return
  videoMax=useMax
  const t=v.currentTime,rate=v.playbackRate,play=!v.paused
  stopPlayback()
  playMovie(play,t,rate,useMax)
 }
 function playMovie(play,position,rate,useMax){
  const current=++revision,src=videoFile+'?v=15310a'
  const high=hi&&useMax?mediaUrl(hi):null
  playingMax=!!high
  sourceLabel(!!high)
  info.textContent='Načítám…'
  const v=document.createElement('video')
  v.controls=true;v.playsInline=true;v.loop=true;v.preload='metadata'
  v.setAttribute('aria-label',entry.name||entry.title)
  v.poster=(entry.parent?.after||entry.after||entry.thumb)
  v.volume=volume;v.muted=quiet;v.playbackRate=rate
  v.onvolumechange=()=>{quiet=v.muted;volume=v.volume}
  const stillHere=()=>revision===current&&v.isConnected&&v.childElementCount>0
  function fail(){
   if(!stillHere())return
   if(high&&v.querySelectorAll('source').length>1){
    const at=v.currentTime||position
    stopPlayback()
    playMovie(play,at,rate,false)
    return
   }
   info.textContent='Chyba přehrávání'
   stage.innerHTML='<p class="empty">Video nelze přehrát. <a class="action" href="'+esc(src)+'">Otevřít soubor</a></p>'
  }
  for(const path of high?[high,src]:[src]){
   const source=document.createElement('source')
   source.type='video/mp4'
   source.src=path
   if(path===src)source.onerror=fail
   v.append(source)
  }
  v.onerror=fail
  v.onloadedmetadata=()=>{
   if(!stillHere())return
   if(position)v.currentTime=Math.min(position,v.duration)
   v.playbackRate=rate
   const fallback=high&&v.currentSrc!==v.querySelector('source').src
   if(fallback){playingMax=false;sourceLabel(false)}
   info.textContent=(fallback?'Náhled · ':'')+dimensions(v.videoWidth,v.videoHeight)
  }
  stage.replaceChildren(v)
  if(play)v.play().catch(()=>{
   if(!stillHere()||!v.paused||v.error)return
   const start=document.createElement('button')
   start.className='start-video btn fill'
   start.innerHTML=sym('Play')+' Přehrát'
   start.onclick=()=>v.play().catch(()=>{})
   v.addEventListener('play',()=>start.remove(),{once:true})
   stage.append(start)
  })
 }
 return {reset,picture,movie,dispose(){resize.disconnect();reset()}}
}
