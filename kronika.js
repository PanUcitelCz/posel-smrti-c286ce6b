'use strict';
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)]
const main=$('main')
const {items,icons}=CATALOG, {scenes,characters}=ARCHIVE
const sound=new Set(window.ZVUK)
const voices=new Set(window.REPLIKY||[])
for(const s of scenes)Object.assign(s,window.ZABERY?.[s.id]||{})
const prefersMotion=matchMedia('(prefers-reduced-motion: no-preference)')
const lazy='IntersectionObserver' in window?new IntersectionObserver(entries=>{
 for(const e of entries)if(e.isIntersecting){
  lazy.unobserve(e.target)
  if(e.target.isConnected) showImage(e.target)
 }
},{rootMargin:'240px 0px'}):null
function showImage(img){
 img.onload=()=>img.classList.add('loaded')
 img.onerror=()=>{img.classList.add('broken');img.alt='Náhled se nepodařilo načíst'}
 img.closest('.frame')?.classList.add('loading')
 img.src=img.dataset.src
}
function watchImages(){
 lazy?.disconnect()
 $$('main img[data-src]:not([src])').forEach(img=>lazy?lazy.observe(img):showImage(img))
}
function reveal(el){
 if(prefersMotion.matches&&el.animate)
   el.animate([{opacity:.15,transform:'translateY(7px)'},{opacity:1,transform:'translateY(0)'}],{duration:320,easing:'cubic-bezier(.22,.72,.24,1)'})
}
let quiet=false,volume=.72
function stopPlayback(){
 const v=$('main video')
 if(!v)return
 v.pause()
 v.onvolumechange=null
 v.removeAttribute('src')
 v.replaceChildren()
 v.load()
}
const chapters=['Návrat budoucího','Zpět za světlem','Skryté dědictví','Zapomenuté pouto','Zpověď pravdy','Pohleď skrze zrcadlo']
const numerals=['','I','II','III','IV','V','VI']
const covers=['I-10ad','1103','III-110f','IV-1227','V-2092','VI-11dd']
const scene=id=>scenes.find(s=>s.id===id)
const sections={uvod:'Přehled',lokace:'Lokace',postavy:'Postavy',predmety:'Předměty',animace:'Animace',novinky:'Novinky'}
const title={...sections,stahnout:'Stáhnout hru'}
const esc=t=>String(t??'').replace(/[<>"'&]/g,k=>({'<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;','&':'&amp;'}[k]))
const sym=k=>'<svg aria-hidden="true" viewBox="0 0 24 24">'+icons[k]+'</svg>'
const norm=x=>String(x).toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu,'')
const showCh=x=>x.chapters?.map(n=>numerals[n]).join(' · ')||numerals[x.chapter]
const link=(url,txt,i='ArrowRight')=>'<a class="action" href="#'+url+'">'+txt+' '+sym(i)+'</a>'
const tool=(id,txt,icon,dis=false)=>'<button class="tool" id="'+id+'" aria-label="'+txt+'" title="'+txt+'" '+(dis?'disabled':'')+'>'+sym(icon)+'</button>'
const choice=(attr,k,t,active,cl='')=>'<button class="'+cl+'" data-'+attr+'="'+k+'" aria-pressed="'+(k===active)+'">'+t+'</button>'
const rowHead=(heading,url,label)=>'<div class="section-head"><h2>'+heading+'</h2><i class="line"></i>'+link(url,label)+'</div>'
const inChapter=(x,ch)=>!ch || (x.chapters||[x.chapter]).includes(ch)
const preview=(x,c,fn)=>({id:c+'-'+x.id,chapters:fn.chapter?[fn.chapter]:x.chapters,chapter:fn.chapter||x.chapter,title:x.title||x.name,category:x.category||x.kind,thumb:x.thumb,video:fn.src,label:fn.name,original:fn.original,parent:x,actor:!!x.name})
const clips=[...scenes.filter(s=>s.video).map(s=>preview(s,'s',{src:s.video,name:s.category})),...characters.flatMap(c=>c.animations.map((a,i)=>preview(c,'a'+i,a)))]
const lists={lokace:scenes,postavy:characters,predmety:items,animace:clips}
let viewer=null
let page='uvod', ch=0, query='', category='', visible=[], selected=-1, view=''
const rows=(list,type)=>list.map(x=>card(x,type)).join('')
function card(x,type){
 const video=x.video||x.animations?.length
 let desc=x.label||x.category||x.role||x.kind
 if(type==='animace'&&x.actor)desc=(x.original?'Originál · ':'Remaster · ')+desc
 if(type==='lokace'||type==='animace'&&!x.actor)desc=showCh(x)+' · '+desc
 const label=x.animations?.length?x.animations.length:'Přehrát'
 const direct=type==='lokace'?'movie':type==='postavy'&&video?'clip'+(Math.max(0,x.animations.findIndex(a=>!a.original))):''
 const hasSound=sound.has(x.video)||x.animations?.some(a=>sound.has(a.src))
 return '<a class="card" href="'+url(type,x.id)+'"><div class="frame"><img loading="lazy" decoding="async" data-src="'+esc(x.thumb||x.after)+'?v=15310a'+'" alt="">'+(video?'<i data-start="'+direct+'" title="Přehrát ukázku'+(hasSound?' se zvukem':'')+'">'+sym('Play')+label+'</i>':'')+'</div><div class="info"><h3>'+esc(x.title||x.name)+'</h3><span class="sub">'+esc(desc)+'</span></div></a>'
}
function url(type,id){
 const p=new URLSearchParams()
 if(type===page){if(ch)p.set('kap',ch);if(query)p.set('q',query);if(category)p.set('typ',category)}
 if(id)p.set('detail',id)
 return '#'+type+(p.size?'?'+p:'')
}
function intro(heading,txt,k='Kronika remasteru'){
 return '<div class="intro"><span class="kicker">'+k+'</span><h1>'+heading+'</h1><p>'+txt+'</p></div>'
}
// Záběry napříč kapitolami. Za ID následuje délka klipu v sekundách,
// svislý výřez na široké obrazovce a vodorovný výřez na telefonu v %.
const heroShots=[
 ['I-10a1',8,30,34],['I-10ad',8,33,45],['I-109b',8,32,55],['I-10ac',8,45,75],['I-10a3',8,36,61],
 ['10eb',4,50,53],['10b5',8,43,60],['10c3',5,46,54],['10b3',8,50,57],
 ['III-110f',4,10,54],['III-1114',4,24,64],['III-1112-noc',4,38,51],['III-1119',4,42,62],['III-111a',4,30,48],
 ['IV-1227',4,7,77],['IV-12df',4,30,73],['IV-109b',4,30,51],['IV-137c',4,29,39],['IV-12ff',4,37,48],['IV-1224',4,45,29],
 ['V-10ad',6,35,60],['V-10b8',6,24,40],['V-2092',6,38,53],['V-10ac',6,43,68],
 ['VI-138c',6,42,55],['VI-13b2',6,44,55],['VI-11dd',6,29,50],['VI-1104',6,40,58]
].map(([id,seconds,y,x])=>({data:scene(id),seconds,y,x}))
const heroInterval=5000,comparisonInterval=15000
let heroSession=null,heroPaused=false,heroSide='after',heroIndex=0
for(let i=heroShots.length-1;i>0;i--){
 const j=Math.floor(Math.random()*(i+1))
 const swap=heroShots[i]
 heroShots[i]=heroShots[j]
 heroShots[j]=swap
}
const heroTitle=x=>numerals[x.chapter]+' · '+x.title
const heroThumb=x=>x.after.replace(/\.webp$/,'-s.webp')
const heroURL=x=>'#animace?detail=s-'+x.id
const heroTime=shot=>numerals[shot.data.chapter]+'. kapitola · 0:'+String(shot.seconds).padStart(2,'0')
function startHero(){
 const box=$('.hero'),picture=$('.hero-picture'),preview=$('.hero-preview'),pause=$('#hero-pause')
 const meter=$('.hero-progress i'),switches=$$('[data-hero]')
 let timer,progress,pending=0,desired=heroIndex,inView=true,hold=heroInterval
 let ahead=null,loaded=false,autoPending=false
 const wrap=i=>(i+heroShots.length)%heroShots.length
 let next=wrap(heroIndex+1)
 function stop(){
   clearTimeout(timer)
   progress?.cancel()
   progress=null
 }
 function schedule(){
   stop()
   if(autoPending){
     // Pozastavení platí, i když ještě čekáme na snímek ze sítě.
     pending++
     autoPending=false
     desired=heroIndex
     loaded=true
   }
   const manual=heroPaused||!prefersMotion.matches&&!motionOptIn
   const label=manual?'Spustit střídání lokací':'Pozastavit střídání lokací'
   pause.title=label
   pause.setAttribute('aria-label',label)
   pause.setAttribute('aria-pressed',String(manual))
   pause.innerHTML=manual?sym('Play'):'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5v14M16 5v14" stroke-width="3"/></svg>'
   if(manual||document.hidden||menuOpen()||!inView||!loaded)return
   if(prefersMotion.matches)progress=meter.animate([{transform:'scaleX(0)'},{transform:'scaleX(1)'}],{duration:hold,fill:'forwards'})
   timer=setTimeout(()=>show(next,heroSide,heroInterval,true),hold)
   // Nepřednačítáme celou kroniku, jen příští záběr.
   const src=heroShots[next].data[heroSide]
   if(ahead?.getAttribute('src')===src)return
   ahead=new Image()
   ahead.fetchPriority='low'
   ahead.src=src
 }
 function show(index,side,delay,automatic=false){
   autoPending=automatic
   const current=++pending
   desired=index
   hold=delay
   stop()
   const shot=heroShots[index],x=shot.data
   const old=picture.querySelector('.hero-bg')
   if(old&&index===heroIndex&&heroSide===side){
     autoPending=false
     next=wrap(index+1)
     $('.hero-status').textContent=''
     loaded=true
     schedule()
     return
   }
   loaded=false
   const img=new Image()
   img.alt=x.title+' · '+(side==='before'?'originál':'remaster')
   img.className='hero-bg'
   img.style.setProperty('--fy',shot.y+'%')
   img.style.setProperty('--fx',shot.x+'%')
   img.fetchPriority='high'
   img.onerror=()=>{
     if(current!==pending)return
     autoPending=false
     if(automatic)next=wrap(index+1)
     desired=heroIndex
     loaded=true
     hold=heroInterval
     $('.hero-status').textContent='Záběr se nepodařilo načíst.'
     schedule()
   }
   img.onload=()=>{
     if(current!==pending)return
     autoPending=false
     next=wrap(index+1)
     const comparing=old&&heroIndex===index
     heroIndex=index
     heroSide=side
     box.dataset.scene=x.id
     $('.hero-status').textContent=''
     $('.hero-place span').textContent=heroTitle(x)
     $('.hero-place').href='#lokace?kap='+x.chapter+'&detail='+x.id
     preview.href=heroURL(x)
     preview.setAttribute('aria-label','Pustit ukázku · '+x.title)
     preview.querySelector('img').src=heroThumb(x)
     preview.querySelector('small').textContent=heroTime(shot)
     switches.forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.hero===side)))
     picture.replaceChildren(...(old?[old]:[]),img)
     if(old){
       old.className='hero-leaving'
       old.setAttribute('aria-hidden','true')
       if(prefersMotion.matches){
         const frames=comparing?[{clipPath:side==='before'?'inset(0 100% 0 0)':'inset(0 0 0 100%)'},{clipPath:'inset(0 0 0 0)'}]:[{opacity:0},{opacity:1}]
         const fade=img.animate(frames,{duration:comparing?420:740,easing:'ease-in-out'})
         fade.onfinish=()=>old.remove()
       }else old.remove()
     }
     loaded=true
     schedule()
   }
   img.src=x[side]
 }
 let motionOptIn=false
 function motionChanged(){motionOptIn=false;schedule()}
 pause.onclick=()=>{
   const start=pause.getAttribute('aria-pressed')==='true'
   heroPaused=!start
   motionOptIn=start
   hold=heroInterval
   schedule()
 }
 $('#hero-prev').onclick=()=>show(wrap(desired-1),heroSide,comparisonInterval)
 $('#hero-next').onclick=()=>show(wrap(desired+1),heroSide,comparisonInterval)
 switches.forEach(button=>button.onclick=()=>show(heroIndex,button.dataset.hero,comparisonInterval))
 const observer=new IntersectionObserver(([entry])=>{
   if(inView===entry.isIntersecting)return
   inView=entry.isIntersecting
   schedule()
 })
 observer.observe(box)
 document.addEventListener('visibilitychange',schedule)
 prefersMotion.addEventListener('change',motionChanged)
 show(heroIndex,heroSide,heroInterval)
 return {schedule,dispose(){
   pending++
   stop()
   observer.disconnect()
   document.removeEventListener('visibilitychange',schedule)
   prefersMotion.removeEventListener('change',motionChanged)
 }}
}
function home(){
 const shot=heroShots[heroIndex],hero=shot.data
 main.innerHTML='<div class="hero" aria-label="Lokace ze hry" role="region">'+
 '<div class="hero-picture"><img class="hero-placeholder" src="'+heroThumb(hero)+'" alt="" style="--fx:'+shot.x+'%;--fy:'+shot.y+'%"></div>'+
 '<div class="wrap"><div class="story"><div class="kicker">Fanouškovský remaster</div><h1>Posel smrti</h1><p>Vraťte se na panství Black Mirror. Porovnejte původní hru s remasterem ve všech šesti kapitolách.</p>'+
 '<div class="row"><a class="btn fill" href="#lokace">'+sym('Columns2')+' Porovnat lokace</a>'+
 '<a class="hero-preview" href="'+heroURL(hero)+'"><span class="film-still"><img width="560" height="280" src="'+heroThumb(hero)+'" alt=""><i>'+sym('Play')+'</i></span><span>Pustit ukázku<small>'+heroTime(shot)+'</small></span></a></div></div>'+
 '<div class="corner"><a class="hero-place" href="#lokace?kap='+hero.chapter+'&detail='+hero.id+'"><span>'+esc(heroTitle(hero))+'</span>'+sym('ArrowUpRight')+'</a>'+
 '<div class="hero-commands"><div class="choices" role="group" aria-label="Podoba lokace">'+choice('hero','before','Originál',heroSide)+choice('hero','after','Remaster',heroSide)+'</div>'+
 '<div class="hero-nav" role="group" aria-label="Střídání lokací">'+tool('hero-prev','Předchozí lokace','ChevronLeft')+tool('hero-pause','Pozastavit střídání lokací','Play')+tool('hero-next','Další lokace','ChevronRight')+'</div></div></div>'+
 '<button class="jump-chapters" type="button" data-jump="kapitoly">'+sym('ChevronDown')+' Přejít na kapitoly</button><span class="hero-status" role="status"></span></div>'+
 '<div class="hero-progress" aria-hidden="true"><i></i></div></div>'+
 '<section class="wrap" id="kapitoly" tabindex="-1" aria-label="Kapitoly">'+rowHead('Kapitoly','lokace','Všechny lokace')+'<div class="tiles">'+chapters.map((name,i)=>'<a class="tile" href="#lokace?kap='+(i+1)+'"><img loading="lazy" decoding="async" data-src="'+scene(covers[i]).thumb+'" alt=""><div class="roman">'+numerals[i+1]+'</div><div><h3>'+name+'</h3><span class="sub">'+scenes.filter(s=>s.chapter===i+1).length+' záběrů</span></div></a>').join('')+'</div></section>'+
 '<section class="wrap">'+rowHead('Postavy','postavy','Všechny postavy')+'<div class="grid cast">'+rows(['samuel','viktorie','bates','robert','james'].map(id=>characters.find(c=>c.id===id)),'postavy')+'</div></section>'+
 '<section class="wrap">'+rowHead('Pohyb ve hře','animace','Všechny ukázky')+'<div class="grid">'+rows(['I-10a1','10ad','III-110f','VI-11dd'].map(id=>clips.find(c=>c.id==='s-'+id)).filter(Boolean),'animace')+'</div></section>'
 heroSession=startHero()
}
function library(){
 const info={
 lokace:'Posuvníkem porovnáte originál s remasterem. Volba Plná kvalita načte detailní snímek. Tlačítkem 1 : 1 si prohlédnete jednotlivé detaily a šipkami přejdete na další scénu.',
 postavy:'Prohlédněte si herní modely, portréty v rozhovorech a ukázky pohybu. U vedlejších rolí najdete i obrazy a filmové záběry.',
 predmety:'Prozkoumejte původní ikony a jejich současnou podobu v inventáři. Podrobnosti mohou prozradit řešení hádanek.',
 animace:'Přehrajte si ukázky z prostředí a pohyb postav. Záznamy z původní hry mají vlastní označení. V přehrávači si můžete upravit hlasitost.'
 }
 const labels={lokace:'Všechny oblasti',postavy:'Všechny typy',predmety:'Všechny kategorie',animace:'Všechny ukázky'}
 const cats=[...new Set(lists[page].map(group).filter(Boolean))].sort((a,b)=>a.localeCompare(b,'cs'))
 if(!cats.includes(category))category=''
 const options=cats.map(t=>'<option '+(category===t?'selected':'')+'>'+esc(t)+'</option>').join('')
 const chapterBtns=['Vše',...numerals.slice(1)].map((s,i)=>choice('ch',i,s,ch,'pill')).join('')
 main.innerHTML='<div class="wrap">'+intro(title[page],info[page],ch?'Kapitola '+numerals[ch]+' &nbsp; / &nbsp; '+chapters[ch-1]:'Kronika remasteru')+
 '<div class="toolbar"><div class="row" role="group" aria-label="Kapitola">'+chapterBtns+'</div><select aria-label="Filtr" id="category"><option value="">'+labels[page]+'</option>'+options+'</select><label class="search">'+sym('Search')+'<input type="search" aria-label="Hledat" placeholder="Hledat…" value="'+esc(query)+'"></label></div><div id="count" aria-live="polite"></div><div id="results"></div></div>'
 $$('[data-ch]').forEach(b=>{
   const n=Number(b.dataset.ch)
   b.setAttribute('aria-label',n?'Kapitola '+numerals[n]+' · '+chapters[n-1]:'Všechny kapitoly')
   b.onclick=()=>{ch=n;category='';location.hash=url(page)}
 })
 $('#category').onchange=e=>{category=e.target.value;filter(true)}
 $('input[type=search]').oninput=e=>{query=e.target.value;filter(true)}
 filter()
}
function group(x){
 if(page==='animace')return !x.actor?'Prostředí':x.original?'Postavy · originál':'Postavy · remaster'
 return x.category||x.kind
}
function selection(){
 const q=norm(query.trim())
 visible=lists[page].filter(x=>inChapter(x,ch)&&(!category||group(x)===category)&&(!q||norm([x.name,x.title,x.role,x.kind,x.category,x.label,x.note].join(' ')).includes(q)))
}
function filter(save=false){
 selection()
 if(save)history.replaceState(null,'',url(page))
 $('#count').textContent='Zobrazeno '+visible.length+' z '+lists[page].length
 let result=visible.length?'':'<p class="empty">Pro tento výběr jsme nic nenašli. <a href="#'+page+'">Zrušit filtry</a></p>'
 if(visible.length)result='<div class="grid '+(page==='postavy'?'cast':page==='predmety'?'items':'')+'">'+rows(visible,page)+'</div>'
 $('#results').innerHTML=result
 watchImages()
 if(save)reveal($('#count'))
}
function openDetail(i,keep=false,requested=''){
 if(!visible[i])return
 viewer?.dispose()
 stopPlayback();selected=i
 const x=visible[i], actor=!!x.name, item=page==='predmety'
 const video=x.video, action=x.animations||[]
 if(!keep||!['after','before','compare','movie','game'].includes(view)||view==='movie'&&!video)view=page==='animace'?'movie':x.before?'compare':'after'
 if(page==='animace')view='movie'
 if(!x.before&&['before','compare'].includes(view))view='after'
 if(view==='game'&&!x.game)view='compare'
 if((requested==='movie'&&video)||(/^clip[0-9]+$/.test(requested)&&action[Number(requested.slice(4))]))view=requested
 const pairs=x.before?[['before',x.beforeLabel||'Originál'],['compare','Porovnat'],['after','Remaster']]:[['after',x.kind||'Snímek']]
 if(x.game)pairs.push(['game','Ve hře'])
 if(video)pairs.push(['movie',sym('Play')+' Animace'])
 const name=esc(x.title||x.name)
 const source=history.state?.from||url(page)
 const parent=source.slice(1).split('?')[0]
 const icons=x.iconAfter?'<div class="iconline"><span class="stamp">Portrét v rozhovoru</span><div>'+(x.iconBefore?'<img src="'+x.iconBefore+'" alt="Původní portrét">'+sym('ArrowRight'):'')+'<img src="'+x.iconAfter+'" alt="Současný portrét"></div></div>':''
 const videos=action.length?'<div class="clips"><h2>Ukázky pohybu</h2><div class="row">'+action.map((a,j)=>choice('view','clip'+j,sym('Play')+esc((a.original?'Originál · ':'')+a.name),view,'pill')).join('')+'</div></div>':''
 const more=page==='animace'?link((x.actor?'postavy':'lokace')+'?detail='+x.parent.id,'Porovnat vzhled','Columns2'):''
 const sub=page==='animace'?(x.original?'Originál':'Remaster')+' · '+x.label:x.kind||x.category
 const meta=(actor||item)?'<aside><div class="stamp">'+esc(sub)+'</div><h2>'+esc(x.role||'V inventáři')+'</h2>'+(x.note?'<p>'+esc(x.note)+'</p>':'')+icons+'<div class="chapter-links">'+(x.chapters||[]).map(n=>'<a class="pill" href="#'+page+'?kap='+n+'">Kapitola '+numerals[n]+'</a>').join('')+'</div></aside>':''
 const navStep=(id,n,label,key,icon)=>{
   const other=visible[i+n],hint=label+' ('+key+')'+(other?' · '+esc(other.title||other.name):'')
   return '<button class="tool" id="'+id+'" aria-label="'+hint+'" title="'+hint+'" '+(!other?'disabled':'')+'>'+sym(icon)+'<span>'+label+'</span></button>'
 }
 document.title=(x.title||x.name)+' · '+title[page]+' · Posel smrti'
 main.innerHTML='<article id="detail" class="wrap" aria-labelledby="heading">'+
 '<div class="crumb"><a id="back" class="action" href="'+esc(source)+'">'+sym('ArrowLeft')+esc(source.startsWith('#novinky?clanek=')?'Zpět na článek':title[parent]||title[page])+'</a><div class="steps" role="group" aria-label="Procházení galerie">'+navStep('previous',-1,'Předchozí','←','ChevronLeft')+'<span role="status">'+(i+1)+' / '+visible.length+'</span>'+navStep('next',1,'Další','→','ChevronRight')+'</div></div>'+
 '<div class="detail-title"><div class="stamp">'+(meta?title[page]:esc((showCh(x)?'Kapitola '+showCh(x)+' · ':'')+sub))+'</div><h1 id="heading">'+name+'</h1>'+tool('copy','Kopírovat odkaz','Link2')+'</div>'+
 '<div class="'+(meta?'bio':'wide')+'"><div class="gallery"><div class="stage '+(item?'item':actor?'actor':'')+'"></div><div class="controls">'+(page==='animace'?more:'<div class="choices">'+pairs.map(([k,t])=>choice('view',k,t,view)).join('')+'</div>')+viewerToolbar()+'</div></div>'+meta+'</div>'+videos+'</article>'
 setupDetailNavigation()
 viewer=setupViewer(x,actor||item)
 $('#previous').onclick=()=>step(-1)
 $('#next').onclick=()=>step(1)
 $$('[data-view]').forEach(t=>t.onclick=()=>{
   view=t.dataset.view
   const plays=view==='movie'||view.startsWith('clip')
   history.replaceState(history.state,'',url(page,x.id)+(plays?'&prehrat='+view:''))
   render(true)
   if(plays&&!expanded()) $('.gallery').scrollIntoView({block:'nearest',behavior:prefersMotion.matches?'smooth':'instant'})
 })
 function render(play){
  const stage=$('.stage'),movie=view==='movie'||view.startsWith('clip'),split=actor||item
  $$('[data-view]').forEach(t=>t.setAttribute('aria-pressed',String(t.dataset.view===view)))
  stage.classList.toggle('playing',movie)
  viewer.reset()
  stopPlayback()
  $('.track')?.remove()
  if(movie){
    const file=view==='movie'?video:action[Number(view.slice(4))].src
    viewer.movie(file,play||page==='animace'||!!requested)
    const status=document.createElement('span')
    status.className='track'
    status.textContent=voices.has(file)?'Český dabing a ruchy':sound.has(file)?'Zvuk prostředí':'Bez zvukové stopy'
    $('.media-line').prepend(status)
  }else if(view==='compare'&&split){
    stage.innerHTML='<div class="sidebyside"><div><img src="'+x.before+'" alt="Původní podoba"><span class="tag">'+esc(x.beforeLabel||'Originál')+'</span></div><div><img src="'+x.after+'" alt="Nová podoba"><span class="tag end">Remaster</span></div></div>'
  }else if(view==='compare'){
   stage.innerHTML='<div class="compare"><img src="'+x.after+'" alt="Remaster"><img class="prev" src="'+x.before+'" alt="Originál"><input type="range" min="0" max="100" step="0.1" value="50" aria-label="Poměr původní a nové scény"><div class="mark"><b>'+sym('ChevronLeft')+sym('ChevronRight')+'</b></div><span class="tag">Originál</span><span class="tag end">Remaster</span></div>'
  }else stage.innerHTML='<img class="single" src="'+esc(x[view])+'" alt="'+esc(x.title||x.name)+'">'
  if(!movie)viewer.picture(view)
  if(play)reveal(stage.firstElementChild)
 }
 render(keep&&view==='movie')
 if(!expanded())reveal($('#detail'))
}
function step(d){
 const x=visible[selected+d]
 if(!x)return
 const focus=document.activeElement.id
 history.replaceState(history.state,'',url(page,x.id)+(view==='movie'&&x.video?'&prehrat=movie':''))
 openDetail(selected+d,true)
 if(focus==='previous'||focus==='next'){
   const button=$('#'+focus)
   const destination=button.disabled?$(d>0?'#previous':'#next'):button
   destination.focus({preventScroll:true})
 }
 if(expanded()){$('#fullscreen').focus({preventScroll:true});return}
 if($('#heading').getBoundingClientRect().top<$('header').getBoundingClientRect().bottom)window.scrollTo(0,0)
}
window.addEventListener('keydown',e=>{
 if(e.key==='Escape'&&expanded()){e.preventDefault();closeExpanded();return}
 if(menuOpen()||e.altKey||e.ctrlKey||e.metaKey||e.target.matches('input, video, select, textarea'))return
 if(e.key==='Escape'&&$('#back')){e.preventDefault();$('#back').click();return}
 if(selected<0)return
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();step(e.key==='ArrowRight'?1:-1)}
})
function setupDetailNavigation(){
 $('#copy').onclick=async e=>{
   const button=e.currentTarget
   const dest=location.href
   try{
     await navigator.clipboard.writeText(dest)
     button.innerHTML=sym('Check')+'<span role="status">Zkopírováno</span>'
     setTimeout(()=>{button.innerHTML=sym('Link2')},1800)
   }catch{
     let input=button.nextElementSibling
     if(!input){
       input=document.createElement('input')
       input.readOnly=true
       input.setAttribute('aria-label','Odkaz ke zkopírování')
       button.after(input)
       input.onblur=()=>input.remove()
     }
     input.value=dest
     input.select()
   }
 }
 for(const back of $$('#back, .journal-end a[href="#novinky"]'))back.onclick=e=>{
   if(history.state?.from===back.hash&&!e.button&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&!e.altKey){e.preventDefault();history.back()}
 }
}
function newsImage(item, full=false){
 const subject=item.scene?scene(item.scene):item.actor?characters.find(c=>c.id===item.actor):null
 const src=item.image||(full?(subject.game||subject.after):subject.thumb)
 return esc(src+(item.revision?'?v='+item.revision:''))
}
function news(slug){
 if(slug===null){
  main.innerHTML='<div class="wrap timeline">'+intro('Co je nového','Novinky z vývoje, opravy a ukázky ze hry pro macOS a Windows.','Verze 15.3.11 · RC1')+
   articles.map(a=>'<a class="entry" href="#novinky?clanek='+esc(a.slug)+'">'+
    '<div class="frame'+(a.image==='key.png'?' key':'')+'"><img loading="lazy" decoding="async" data-src="'+newsImage(a)+'" alt=""></div>'+
    '<div><div class="stamp">'+esc(a.section)+'</div><h2>'+esc(a.title)+'</h2><p>'+esc(a.lead)+'</p><span class="action">Číst článek '+sym('ArrowRight')+'</span></div></a>'
   ).join('')+'</div>'
  return
 }
 const a=articles.find(item=>item.slug===slug)
 if(!a){
  document.title='Článek se nenašel · Posel smrti'
  main.innerHTML='<div class="wrap timeline">'+intro('Článek se nenašel','Zkuste si vybrat jinou novinku z přehledu.')+link('novinky','Všechny novinky','ArrowLeft')+'</div>'
  return
 }
 document.title=a.title+' · Novinky · Posel smrti'
 main.innerHTML='<article class="wrap journal" aria-labelledby="heading">'+
  '<div class="crumb"><a id="back" class="action" href="#novinky">'+sym('ArrowLeft')+' Všechny novinky</a>'+tool('copy','Kopírovat odkaz','Link2')+'</div>'+
  '<div class="reading"><div class="kicker">'+esc(a.section)+'</div><h1 id="heading">'+esc(a.title)+'</h1><p class="lead">'+esc(a.lead)+'</p></div>'+
  '<div class="journal-photo'+(a.image==='key.png'||a.actor?' portrait':'')+'"><img src="'+newsImage(a,true)+'" alt="'+esc(a.alt)+'" decoding="async"></div>'+
  '<div class="reading">'+a.body.map(([heading,paragraph])=>'<h2>'+esc(heading)+'</h2><p>'+esc(paragraph)+'</p>').join('')+
  (a.links?'<div class="row">'+a.links.map(([url,label,icon])=>link(esc(url),esc(label),icon)).join('')+'</div>':'')+
  '<div class="journal-end"><a class="btn fill" href="#stahnout"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#download-icon"/></svg> Stáhnout nejnovější verzi</a>'+
  '<a class="action" href="#novinky">'+sym('ArrowLeft')+' Všechny novinky</a></div></div></article>'
 setupDetailNavigation()
}
const platforms=[
 ['mac','macOS','Apple Silicon · macOS 13 a novější','<path d="M17.08 12.77c-.03-2.85 2.33-4.24 2.43-4.31-1.33-1.95-3.41-2.21-4.15-2.24-1.77-.18-3.45 1.04-4.35 1.04-.89 0-2.25-1.02-3.7-.99-1.91.03-3.68 1.11-4.66 2.82-1.99 3.46-.51 8.58 1.43 11.39.95 1.37 2.07 2.91 3.56 2.85 1.43-.06 1.96-.92 3.7-.92 1.72 0 2.22.92 3.73.89 1.54-.03 2.52-1.4 3.46-2.77a12.3 12.3 0 0 0 1.57-3.2c-.04-.01-2.99-1.15-3.02-4.56ZM15.69.72c.16 1.35-.41 2.8-1.22 3.78-.84 1.01-2.23 1.79-3.55 1.69-.18-1.34.49-2.81 1.25-3.7C13.03 1.49 14.5.78 15.69.72Z" transform="translate(1 0)"/>'],
 ['win','Windows','64bitový systém · x64','<path d="M1 1h10.3v10.3H1zM12.7 1H23v10.3H12.7zM1 12.7h10.3V23H1zM12.7 12.7H23V23H12.7z"/>']
]
function platform([id,name,sub,path]){
 const d=window.VELIKOSTI?.[id]
 return '<article><div class="system"><div class="platform-icon"><svg viewBox="0 0 24 24" aria-hidden="true">'+path+'</svg></div>'+
 '<div><h2>'+name+'</h2><p>'+sub+'</p></div></div>'+
 (d?'<dl>'+[['Instalátor',d.setup],['Herní data ke stažení',d.download],['Hra po instalaci',d.installed]].map(([k,v])=>'<div><dt>'+k+'</dt><dd>'+v+'</dd></div>').join('')+'</dl>':'')+
 '<div id="'+id+'"><button class="btn" disabled>Připravujeme pro '+name+'</button></div></article>'
}
function installGuide(id,file,hash,version){
 const mac=id==='mac', device=mac?'Mac':'Windows'
 const section=$('#'+id), download=section.querySelector('a')
 const zipHelp=mac?`<details><summary>Stažený ZIP nevidím</summary>
   <p>Safari ho mohlo rozbalit. V nabídce <strong>Safari → Nastavení → Obecné</strong> zrušte zaškrtnutí „Bezpečné soubory po stažení otvírat“ a stáhněte ZIP znovu. <a href="https://support.apple.com/cs-cz/guide/safari/ibrw1072/mac" target="_blank" rel="noopener noreferrer">Nápověda pro Safari ↗</a></p></details>`:''
 const apple='<a href="https://support.apple.com/cs-cz/102445" target="_blank" rel="noopener noreferrer">Jak funguje výjimka na Macu ↗</a>'
 const name='Posel smrti '+version
 const warning=mac?'<strong>Instalace na vlastní riziko.</strong> Apple neověřil instalátor ani hru. Mac může první spuštění zablokovat.':'<strong>Jen pro mě</strong> umožní aktualizace z menu bez správce. <strong>Pro všechny uživatele</strong> vyžaduje správce a další aktualizace přes instalátor.'
 const check=`<p>Pokud jste soubor ještě nestáhli, použijte tlačítko <strong>Stáhnout pro ${device}</strong> výše. Počkejte, až se stahování dokončí.</p>
   <p>Klikněte na <strong>Vybrat soubor ke kontrole</strong>. Ve složce Stažené soubory vyberte <strong>${file}</strong>. Soubor se zkontroluje jen ve vašem prohlížeči. Nikam se neodesílá.</p>
   <p>Pokračujte v instalaci, jen když soubor souhlasí a tomuto projektu důvěřujete. Kontrola ověřuje shodu s vydáním, bezpečnost hry sama nezaručuje.</p>${zipHelp}`
 const noGo='<p class="stop-note"><strong>Kdy skončit</strong> Pokud systém hlásí nalezený malware, poškozený soubor nebo nebezpečí poškození počítače, aplikaci neotevírejte ani nepovolujte výjimku.</p>'
 const steps=mac?[
  ['Ověřte stažený ZIP',check],
  ['Otevřete instalátor',`<p>Ve Finderu otevřete <strong>Stažené soubory</strong>. Dvakrát klikněte na ověřený ZIP a potom na rozbalenou aplikaci <strong>PoselSmrti-Setup</strong>.</p>
    <p>Pokud se objeví průvodce instalací, přejděte na krok 4. Pokud Apple pouze nedokázal aplikaci ověřit, klikněte v upozornění na <strong>Hotovo</strong>. Tím soubor zachováte.</p>${noGo}`,
    'Upozornění macOS',['Soubor PoselSmrti-Setup nebyl otevřen','Apple nemohl ověřit, zda aplikace neobsahuje malware.','Přesunout do koše','Hotovo']],
  ['Povolte jen PoselSmrti-Setup',`<p>Vlevo nahoře otevřete nabídku Apple a klikněte na <strong>Nastavení systému</strong>. Vlevo vyberte <strong>Soukromí a zabezpečení</strong>. Vpravo sjeďte dolů do části Zabezpečení.</p>
    <p>Ujistěte se, že je u upozornění uvedeno <strong>PoselSmrti-Setup</strong>. Pouze pokud soubor souhlasí a důvěřujete jeho zdroji, zvolte <strong>Přesto otevřít</strong> a potvrďte otevření v macOS. Ostatní nastavení ponechte beze změny.</p>
    <p>Tlačítko chybí? Zkuste ověřený instalátor ve Finderu znovu otevřít a vraťte se sem. Pokud volba dál chybí, ochranu nevypínejte. ${apple}</p>`,
    'Nastavení systému',['Soukromí a zabezpečení','Zabezpečení','PoselSmrti-Setup','Přesto otevřít']],
  ['Vyberte složku pro hru',`<p>V instalátoru klikněte na <strong>Pokračovat</strong>. Vyberte složku, kam běžně ukládáte své soubory, a klikněte na <strong>Vybrat</strong>. Hra si uvnitř vytvoří vlastní složku.</p>
    <p>Na disku doporučujeme alespoň 16 GB volného místa. Nechte doběhnout všech 14 balíčků. Když instalaci pozastavíte, příště vyberte stejnou složku.</p>`,
    'Instalace hry Posel smrti',['Pokračovat','Kam chceš nainstalovat hru?','Složka pro hru','Vybrat']],
  ['Spusťte hru',`<p>Po dokončení zvolte <strong>Ukázat ve Finderu</strong>. Dvakrát klikněte na <strong>${name}</strong>. První spuštění může trvat déle než minutu.</p>
    <p>Výjimka pro instalátor se na hru nevztahuje. Pokud Apple pouze nemohl ověřit nově nainstalovanou hru, zvolte <strong>Hotovo</strong>. Zopakujte krok 3, tentokrát výhradně pro právě nainstalovanou hru. Pokud název nesedí, nepokračujte.</p>${noGo}`,
    'Instalace hry Posel smrti',['Hra je připravená.','100 %','Ukázat ve Finderu']]
 ]:[
  ['Ověřte instalační soubor',check],
  ['Spusťte průvodce',`<p>V Průzkumníku otevřete <strong>Stažené soubory</strong>. Dvakrát klikněte na ověřený soubor <strong>${file}</strong>. V úvodním okně klikněte na <strong>Další</strong>.</p>
    <p>Testovací instalátor zatím nemá ověřený podpis vydavatele. Pokud ho systém blokuje nebo si nejste jistí jeho původem, instalaci ukončete. Ochranu Windows nevypínejte.</p>${noGo}`,
    'Instalace hry Posel smrti',['Vítej v průvodci instalací','Doporučené volné místo na disku • 16 GB','Další  ›']],
  ['Vyberte umístění',`<p>Pro běžnou instalaci nechte <strong>Jen pro mě</strong> a předvyplněnou složku. Hra pak zvládne aktualizace přímo z menu. Jiný disk vyberete přes <strong>Procházet…</strong>.</p>
    <p>Pro instalaci do <strong>Program Files</strong> zvolte <strong>Pro všechny uživatele</strong>. Tato možnost vyžaduje oprávnění správce. Při dalším vydání použijte nový instalátor.</p>
    <p>Zaškrtněte, kde chcete zástupce, a klikněte na <strong>Další</strong>.</p>`,
    'Kam chceš hru nainstalovat?',['◉  Jen pro mě','○  Pro všechny uživatele','☑  Přidat hru do nabídky Start','Další  ›']],
  ['Dokončete instalaci',`<p>Zkontrolujte cílovou složku a klikněte na <strong>Nainstalovat</strong>. Pokud jste zvolili instalaci pro všechny, potvrďte jen vlastní právě spuštěný instalátor.</p>
    <p>Počkejte na stažení a ověření všech 14 balíčků. Při přerušení vyberte při dalším spuštění stejnou volbu i složku. Po dokončení klikněte na <strong>Dokončit</strong>.</p>
    <p>Hru spustíte přes zástupce nebo souborem <strong>PoselSmrti.exe</strong> v cílové složce.</p>`,
    'Instalace hry Posel smrti',['Instalace je dokončena','100 %','Dokončit']]
 ]
 download.setAttribute('aria-describedby',id+'-warning')
 section.insertAdjacentHTML('afterend',`
  <aside class="mac-notice">
    <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/></svg>
    <div><p id="${id}-warning">${warning}</p>
    <button class="how-toggle" id="${id}-toggle" aria-expanded="false" aria-controls="${id}-guide">Instalace krok za krokem ${sym('ChevronDown')}</button></div>
  </aside>`)
 const fileCheck=`<div class="zip-check">
  <span class="type-mark">${mac?'ZIP':'EXE'}</span><strong>${file}</strong>
  <input hidden type="file" id="${id}-file" accept="${mac?'.zip':'.exe'}" aria-label="Instalátor ke kontrole">
  <button type="button" class="btn pick-source">Vybrat soubor ke kontrole</button>
  <p role="status" id="${id}-result">Soubor zatím není ověřený.</p>
  <details><summary>Očekávaný SHA-256</summary><code>${hash}</code></details>
 </div>`
 function drawing(title,lines){
  return `<figure class="os-example ${id}" aria-hidden="true"><figcaption>Názorná ukázka</figcaption><div>
   <div class="os-heading">${title}</div>
   ${lines.map((s,i)=>'<div class="os-row'+(i===lines.length-1?' indicated':'')+'">'+s+'</div>').join('')}
   </div></figure>`
 }
 $('.dl').insertAdjacentHTML('afterend',`
 <section id="${id}-guide" class="install-guide" aria-labelledby="${id}-heading" hidden>
   <div class="guide-head"><h2 id="${id}-heading" tabindex="-1">Instalace pro ${device}</h2><button class="guide-close">Zavřít návod ×</button></div>
   <div class="guide-progress"><span id="${id}-step" aria-live="polite"></span><div aria-hidden="true">${steps.map(()=>'<i></i>').join('')}</div></div>
   ${steps.map(([heading,text,title,lines],i)=>`<div class="guide-page" hidden><div><h3 tabindex="-1">${heading}</h3>${text}</div>${i?drawing(title,lines):fileCheck}</div>`).join('')}
   <div class="guide-actions"><button class="action" id="${id}-prev">← Zpět</button>
   <button class="btn fill" id="${id}-next">Další krok →</button></div>
 </section>`)
 const el=s=>$('#'+id+'-'+s)
 const guide=el('guide'),toggle=el('toggle'),next=el('next'),prev=el('prev')
 const pages=Array.from(guide.querySelectorAll('.guide-page'))
 const input=el('file'),result=el('result')
 let index=0,sequence=0,blocked=false
 function step(i,focus){
  index=i
  pages.forEach((p,j)=>p.hidden=j!==i)
  guide.querySelectorAll('.guide-progress i').forEach((bar,j)=>bar.classList.toggle('filled',j<=i))
  el('step').textContent='Krok '+(i+1)+' z '+steps.length
  prev.disabled=i===0
  next.disabled=i===0 && blocked
  next.textContent=i===steps.length-1?'Zavřít návod':'Další krok →'
  if(focus){
   pages[i].querySelector('h3').focus({preventScroll:true})
   guide.scrollIntoView({block:'start'})
  }
 }
 function show(open){
  if(open){
   const other=id==='mac'?'win':'mac',previous=$('#'+other+'-guide')
   if(previous){previous.hidden=true;$('#'+other+'-toggle').setAttribute('aria-expanded','false')}
  }
  guide.hidden=!open
  toggle.setAttribute('aria-expanded',String(open))
  if(open)step(index,true)
  else {toggle.focus({preventScroll:true});toggle.scrollIntoView({block:'center'})}
 }
 function report(status,description){
  result.dataset.state=status
  result.textContent=description
  blocked=status==='fail'||status==='busy'
  next.disabled=index===0&&blocked
 }
 function reset(){
  ++sequence
  input.value=''
  report('idle','Soubor zatím není ověřený.')
 }
 guide.querySelector('.pick-source').onclick=()=>input.click()
 input.onchange=async()=>{
  const selected=input.files[0]
  if(!selected)return
  const serial=++sequence
  input.value=''
  const fail=()=>report('fail','Soubor nesouhlasí s vydáním. Neotevírejte ho. Vyberte správný soubor nebo ho stáhněte znovu.')
  if(!selected.size||selected.size>32*1024*1024)return fail()
  report('busy','Porovnávám soubor…')
  try{
   const digest=await crypto.subtle.digest('SHA-256',await selected.arrayBuffer())
   if(sequence!==serial)return
   const actual=Array.from(new Uint8Array(digest),n=>n.toString(16).padStart(2,'0')).join('')
   if(actual!==hash)return fail()
   report('ok','Soubor souhlasí s vydáním '+version+'.')
  }catch{
   if(sequence===serial)report('fail','Soubor se nepodařilo ověřit. Zkuste aktuální prohlížeč a ověřte stažený soubor znovu.')
  }
 }
 toggle.onclick=()=>show(guide.hidden)
 guide.querySelector('.guide-close').onclick=()=>show(false)
 prev.onclick=()=>{if(index>0)step(index-1,true)}
 next.onclick=()=>{if(index===steps.length-1)show(false);else if(!next.disabled)step(index+1,true)}
 download.addEventListener('click',()=>{reset();index=0;show(true)})
 step(0,false)
}
async function downloads(){
 main.innerHTML='<div class="wrap">'+intro('Stáhnout hru','Kompletní hra se všemi šesti kapitolami a českým dabingem. Vyberte si instalátor pro svůj systém.','Testovací vydání · 15.3.11 RC1')+
 '<div class="dl">'+platforms.map(platform).join('')+'</div><p id="progress" role="status">Ověřuji stav vydání…</p>'+
 `<div class="timeline">
   <div class="entry"><h2>Instalace</h2><div>
    <p>Na cílovém disku doporučujeme 16 GB volného místa včetně rezervy. Velikosti uvádíme v desetinných MB a GB. Na Macu nejprve ověřte stažený ZIP podle návodu u tlačítka pro stažení.</p>
    <p>Ve Windows spusťte soubor EXE a vyberte, kdo bude hru používat. V průvodci si můžete nechat vytvořit zástupce na ploše i v nabídce Start. Oba typy instalace obsahují stejnou verzi hry <strong>15.3.11 RC1</strong>. Pokud ji už máte, kvůli novému průvodci ji nemusíte instalovat znovu.</p>
    <p>Instalátor zkontroluje volné místo a stáhne 14 balíčků pro váš systém včetně původních nahrávek. Každý ověří pomocí SHA-256. Po přerušení spusťte instalátor znovu se stejnou volbou a cílovou složkou.</p>
   </div></div>
   <div class="entry"><h2>Aktualizace</h2><div>
    <p><strong>Přecházíte ze starší verze?</strong> Verzi 15.3.11 RC1 nainstalujte jednou ručně. Spusťte hru z nové složky. Pozice i nastavení zůstanou dostupné pod stejným uživatelským účtem.</p>
    <p><strong>Na Macu a ve Windows při volbě „Jen pro mě“</strong> si můžete příští opravu nainstalovat přímo z hlavní nabídky, pokud je pro vaši verzi připravený balíček. Volbou <strong>Aktualizovat nyní</strong> stáhnete jen změněné soubory. Volbou <strong>Později</strong> odložíte nabídku do příštího spuštění. Hrát lze i bez připojení.</p>
    <p>Při aktualizaci z menu hra ověří podpis a stažené soubory, zálohuje pozice i nastavení a sama se restartuje. Pokud nová verze nenaběhne do menu, obnoví předchozí verzi.</p>
    <p><strong>Ve Windows při volbě „Pro všechny uživatele“</strong> si pro příští vydání stáhněte nový instalátor, vyberte stejnou možnost a potvrďte instalaci jako správce. Instalátor použijte také tehdy, když přímá aktualizace pro vaši verzi chybí.</p>
   </div></div>
   <div class="entry"><h2>Před spuštěním</h2><div>
    <p>Při prvním spuštění může kontrola hry na Macu trvat déle než minutu. Vyčkejte, než se objeví hlavní nabídka.</p>
    <p>Instalátor i hra pro Mac mají místní podpis bez ověření společností Apple. Instalátor pro Windows nemá ověřený podpis vydavatele. Systém proto může spuštění zablokovat.</p>
    <p>Verze pro Windows byla vyzkoušena přes Wine. Ověření zvuku a grafických ovladačů na skutečném PC nás ještě čeká. Pro test všech kapitol je v instalaci program KontrolaKapitol.exe.</p>
   </div></div>
  </div></div>`
 const p=$('#progress')
 try{
  const res=await fetch('vydani.json',{cache:'no-store'})
  if(!res.ok)throw Error()
  const release=await res.json()
  if(!p.isConnected)return
  if(!release.ready){p.textContent='Balíčky se nahrávají a ověřují. Obě instalačky budou ke stažení po dokončení kontroly.';return}
  if(typeof release.version!=='string'||!/^\d+\.\d+\.\d+(?:-rc[1-9]\d*)?$/.test(release.version))throw Error()
  for(const [id,file] of [['mac','PoselSmrti-Setup-macOS-arm64.zip'],['win','PoselSmrti-Setup-Windows-x64.exe']]){
   const hash=release.sha256[file]
   if(!/^[a-f0-9]{64}$/.test(hash))throw Error()
   $('#'+id).innerHTML='<a class="btn fill" href="https://github.com/PanUcitelCz/posel-smrti-c286ce6b/releases/download/v'+release.version+'/'+file+'"><svg viewBox="0 0 24 24" aria-hidden="true"><use href="#download-icon"/></svg>Stáhnout pro '+(id==='mac'?'Mac · ZIP':'Windows · EXE')+'</a><details><summary>Kontrolní součet SHA-256 '+sym('ChevronDown')+'</summary><code>'+hash+'</code></details>'
   installGuide(id,file,hash,release.version)
  }
  p.textContent=''
 }catch{p.innerHTML='Stav vydání se nepodařilo načíst. <a class="action" href="https://panucitelcz.github.io/posel-smrti-c286ce6b/#stahnout">Otevřít stránku instalátorů online</a>'}
}
$('#privacy-button').onclick=e=>{
 const panel=$('#privacy')
 panel.hidden=!panel.hidden
 e.currentTarget.setAttribute('aria-expanded',String(!panel.hidden))
 if(!panel.hidden)panel.scrollIntoView({block:'nearest',behavior:prefersMotion.matches?'smooth':'instant'})
}
const menu=$('#menu'),nav=$('#nav')
const sparks=$$('.soul-key .spark')
const stones=['green','gold','blue','white','red']
let stone=0
// WebKit na dotykových zařízeních posílá klepnutí do běžného textu
// jen v případě, že je posluchač přímo v jeho stromu prvků.
document.body.addEventListener('click',event=>{
 // Popisek vyhledávání předá kliknutí poli. Počítáme jen událost na poli.
 const label=event.target.closest('label')
 if(label?.control&&event.target!==label.control)return
 stone=(stone+1)%stones.length
 document.body.dataset.stone=stones[stone]
 if(!prefersMotion.matches)return
 for(const spark of sparks){
   spark.getAnimations().forEach(a=>a.cancel())
   spark.animate([
     {opacity:0,transform:'translate(-50%,-50%) scale(.18) rotate(-26deg)'},
     {opacity:.94,transform:'translate(-50%,-50%) scale(1.04) rotate(4deg)',offset:.33},
     {opacity:.42,transform:'translate(-50%,-50%) scale(.74) rotate(32deg)',offset:.64},
     {opacity:0,transform:'translate(-50%,-50%) scale(.3) rotate(58deg)'}
   ],{duration:540,easing:'ease-out'})
 }
},{capture:true,passive:true})
const menuIcons={uvod:'BookOpen',lokace:'Map',postavy:'UserRound',predmety:'KeyRound',animace:'Clapperboard',novinky:'ScrollText'}
$('.nav-links').innerHTML=Object.entries(sections).map(([id,label])=>
 '<a href="#'+id+'">'+sym(menuIcons[id])+label+sym('ChevronRight')+'</a>').join('')

// Jeden ukazatel pro celou navigaci. Souřadnice jsou relativní k seznamu,
// i když se samotná nabídka na telefonu právě vysouvá.
const navLinks=$('.nav-links'),marker=document.createElement('span')
marker.className='nav-marker'
marker.setAttribute('aria-hidden','true')
navLinks.append(marker)
function positionMarker(){
 const active=navLinks.querySelector('[aria-current]')||(!compact()&&$('.bar>.btn[aria-current]'))
 if(!active){marker.style.opacity=0;return}
 const box=active.getBoundingClientRect(),base=navLinks.getBoundingClientRect()
 marker.style.transform='translate3d('+(box.left-base.left)+'px,'+((compact()?box.bottom:base.bottom)-base.top-1)+'px,0)'
 marker.style.width=box.width+'px'
 marker.style.opacity=1
}
function highlight(){
 $$('header a:not(.brand)').forEach(a=>a.hash==='#'+page?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current'))
 positionMarker()
}
const measure=new ResizeObserver(positionMarker)
measure.observe(navLinks)
for(const a of navLinks.querySelectorAll('a'))measure.observe(a)
document.fonts.ready.then(positionMarker)
const menuOpen=()=>menu.getAttribute('aria-expanded')==='true'
const compact=()=>menu.getClientRects().length!==0
const background=[$('.skip'),$('.bar>.brand'),$('.bar>.small'),main,$('footer')]
function toggleMenu(open){
 open=open&&compact()
 nav.inert=!open&&compact()
 if(open===menuOpen())return
 if(open)menu.focus({preventScroll:true})
 for(const element of background)element.inert=open
 menu.setAttribute('aria-expanded',String(open))
 menu.setAttribute('aria-label',open?'Zavřít nabídku':'Otevřít nabídku')
 document.documentElement.classList.toggle('menu-open',open)
 heroSession?.schedule()
 if(open)nav.scrollTop=0
 else (compact()?menu:$('.bar>.brand')).focus({preventScroll:true})
}
menu.onclick=()=>toggleMenu(!menuOpen())
$('.veil').onclick=()=>toggleMenu(false)
document.addEventListener('keydown',e=>{
 if(!menuOpen())return
 if(e.key==='Escape'){e.preventDefault();toggleMenu(false)}
 if(e.key!=='Tab')return
 const links=[menu,...nav.querySelectorAll('a')]
 const n=links.indexOf(document.activeElement)
 e.preventDefault()
 links[(n+(e.shiftKey?-1:1)+links.length)%links.length].focus()
})
window.addEventListener('resize',()=>{if(!compact()||!menuOpen())toggleMenu(false)})
window.addEventListener('pagehide',()=>toggleMenu(false))
function jump(el,immediate=false){
 el.focus({preventScroll:true})
 el.scrollIntoView({block:'start',behavior:!immediate&&prefersMotion.matches?'smooth':'instant'})
}
document.addEventListener('click',e=>{
 const target=e.target.closest('[data-jump]')
 if(!target)return
 e.preventDefault()
 if(target.dataset.jump==='top'){
   $('.bar>.brand').focus({preventScroll:true})
   window.scrollTo({top:0,behavior:prefersMotion.matches?'smooth':'instant'})
 }else jump(document.getElementById(target.dataset.jump),target.classList.contains('skip'))
})
document.addEventListener('click',e=>{
 const link=e.target.closest('header a, footer a[href^="#"]')
 if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.button!==0)return
 const fromDrawer=menuOpen()
 if(fromDrawer)toggleMenu(false)
 if(link.hash===location.hash||(!location.hash&&link.hash==='#uvod')){
  e.preventDefault()
  jump(main)
 }else if(fromDrawer){
  window.addEventListener('hashchange',()=>main.focus({preventScroll:true}),{once:true})
 }
})

// Prohlížeč dostane pro detail samostatnou položku historie. Na seznamu
// si pamatujeme filtr v URL a místo, ze kterého čtenář otevřel obrázek.
history.scrollRestoration='manual'
main.addEventListener('click',e=>{
 const anchor=e.target.closest('a[href^="#"]')
 if(!anchor||anchor.id==='back'||e.defaultPrevented||e.button||e.shiftKey||e.ctrlKey||e.metaKey||e.altKey)return
 const addr=anchor.hash
 if(!addr.includes('detail=')&&!addr.startsWith('#novinky?clanek=')&&!location.hash.startsWith('#novinky?clanek='))return
 e.preventDefault()
 const start=e.target.closest('[data-start]')?.dataset.start
 const from=location.hash||'#uvod'
 history.replaceState({...history.state,scroll:window.scrollY,focus:addr},'')
 history.pushState({from},'',addr+(start?'&prehrat='+start:''))
 route()
})
function route(){
 if(expanded())closeExpanded(false)
 viewer?.dispose()
 viewer=null
 heroSession?.dispose()
 heroSession=null
 // Starší odkazy na rejstřík otevřou animace postav se stejnou kapitolou.
 if(/^#rozhovory(?:[?]|$)/.test(location.hash)){
  const oldChapter=new URLSearchParams(location.hash.split('?')[1]).get('kap')
  const target=new URLSearchParams({typ:'Postavy · remaster'})
  if(/^[1-6]$/.test(oldChapter))target.set('kap',oldChapter)
  history.replaceState(null,'','#animace?'+target)
 }
 const [name,search]=location.hash.slice(1).split('?'),p=new URLSearchParams(search)
 page=Object.hasOwn(title,name)?name:'uvod';ch=/^[1-6]$/.test(p.get('kap'))?Number(p.get('kap')):0;category=p.get('typ')||'';query=p.get('q')||''
 const id=p.get('detail')
 stopPlayback()
 lazy?.disconnect()
 selected=-1
 toggleMenu(false)
 highlight()
 document.title=page==='uvod'?'Posel smrti · Kronika remasteru':title[page]+' · Posel smrti'
 if(id&&lists[page]){
   selection()
   const index=visible.findIndex(x=>x.id===id)
   if(index>=0)openDetail(index,false,p.get('prehrat')||'')
   else main.innerHTML='<div class="wrap">'+intro('Náhled se nenašel','V tomto výběru není požadovaný záznam.')+link(page,'Zobrazit vše')+'</div>'
 }else{
   if(page==='uvod')home();else if(page==='novinky')news(p.get('clanek'));else if(page==='stahnout')downloads();else library()
   reveal(main.firstElementChild||main)
 }
 watchImages()
 const state=history.state
 window.scrollTo(0,state?.scroll||0)
 const previous=state?.focus&&$$('main a').find(a=>a.hash===state.focus)
 if(previous)previous.focus({preventScroll:true})
 else if(selected>=0||page==='novinky'&&p.has('clanek'))main.focus({preventScroll:true})
}
window.addEventListener('hashchange',route)
route()
