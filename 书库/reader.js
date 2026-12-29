
'use strict'
const by=id=>document.getElementById(id), $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s))
const shelf=window.SHELF||{routes:[],docs:{}}, routes=shelf.routes, doc=shelf.docs, table=new Map(routes.map((s,i)=>[s.id,Object.assign(s,{i})]))
let menu,contents,toc,outline,modal,media,outlineHome
// Separate project sites share their GitHub Pages origin. Keep both HTML
// entry points in the same directory on one key and preserve offline data.
const settingsName='epower:cs-library:1'+(location.protocol==='file:'?'':':'+new URL('.',location.href).pathname)
const defaults={mode:'zh',size:17,leading:1.86,face:'sans',width:'standard',tone:'day',lightTone:'day',nav:true,margin:true,spots:{},recent:{},marks:{},last:null,zoom:1}
let opts={...defaults}
try {
 const saved=JSON.parse(localStorage.getItem(settingsName)||'{}')
 if(!saved.tone&&matchMedia('(prefers-color-scheme: dark)').matches)opts.tone='dark'
 Object.assign(opts,saved)
}catch(e){}
// A light sheet and the header's day/night switch are independent.
if(opts.tone==='cream')opts.lightTone='cream'
if(opts.lightTone!=='cream')opts.lightTone='day'
if(document.documentElement.dataset.tone)opts.tone=document.documentElement.dataset.tone
if(!opts.pressVersion){
 if(opts.size===18&&opts.leading===1.85&&opts.face==='serif'){
  opts.size=defaults.size;opts.leading=defaults.leading;opts.face='sans'
  if(opts.mode==='bi')opts.mode='zh'
 }
 opts.pressVersion=2
}
// Bring forward the previous stock setting only. Keep custom reading choices.
if(opts.pressVersion===2){
 if(opts.size===16&&opts.leading===1.75&&opts.face==='sans'){
  opts.size=defaults.size;opts.leading=defaults.leading
 }
 if(opts.leading===1.85)opts.leading=1.86
 opts.pressVersion=3
}
if(opts.pressVersion===3){
 if(opts.leading===2.08)opts.leading=2.12
 opts.pressVersion=4
}
for(const field of ['spots','marks','recent'])if(!opts[field]||typeof opts[field]!=='object'||Array.isArray(opts[field]))opts[field]={}
const notes=routes.length&&typeof readingState==='function'&&readingState(settingsName,'dm',table,opts,externalChange)
let memoryWarning=false
function save(position=false){
 const ok=notes.persist(opts,position)
 if(!ok&&!memoryWarning){memoryWarning=true;toast('浏览器无法保存，当前设置和进度只在本页有效')}
 return ok
}
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const text=x=>{let t=document.createElement('template');t.innerHTML=x;return t.content.textContent.trim()}
const plain=x=>(x||'').replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&nbsp;',' ').trim()
const books={
dm:{d:25,name:'离散数学及其应用',title:'Discrete Mathematics and Its Applications',edition:'第 8 版',author:'Kenneth H. Rosen',code:'ROSEN',first:'dm-1-intro',chapters:13,extras:'教师指南、样卷与题库',sample:'dm-1-1',topic:'命题逻辑'}}
const family=k=>k.split('-')[0]
const bucket=d=>d===25?'dm':'guide'
const parts={dm:['教材','Textbook'],guide:['教师资源','Instructor’s Guide']}
const sub={dm:['dm','guide']}
const sections={},order={}
for(let s of routes){
 const key=bucket(s.d);(sections[key]??=[]).push(s);order[s.id]=sections[key].length-1
}
const icoPaths={
 shelf:'<path d="M3 4h4v16H3zM9 4h4v16H9zM15 5l3-1 4 15-3 1z"/>',
 book:'<path d="M12 6C8.5 3.5 5.5 3.6 2 4.5V19c3.3-.8 6.6-.8 10 1.4 3.4-2.2 6.7-2.2 10-1.4V4.5C18.5 3.6 15.5 3.5 12 6Zm0 0v14"/>',
 menu:'<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
 sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.4 1.4m11.2 11.2L19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
 moon:'<path d="M20.5 14.1a9 9 0 1 1-10.6-10.6 7.5 7.5 0 0 0 10.6 10.6Z"/>',
 search:'<circle cx="10.5" cy="10.5" r="6.8"/><path d="m16 16 5 5"/>',
 mark:'<path d="M6 3.8a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1V21l-6-4.5L6 21z"/>',
 tune:'<path d="M3 7h5m4 0h9M3 17h10m4 0h4"/><circle cx="10" cy="7" r="2.2"/><circle cx="15" cy="17" r="2.2"/>',
 left:'<path d="m14.5 5-7 7 7 7"/>',right:'<path d="m9.5 5 7 7-7 7"/>',down:'<path d="m5 9 7 7 7-7"/>',
 go:'<path d="M3 12h17m-7-7 7 7-7 7"/>',cross:'<path d="m6 6 12 12M18 6 6 18"/>',
 file:'<path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8zM14 3v5h5M9 12h6m-6 4h5"/>',
 list:'<path d="M8 5h13M8 12h13M8 19h13M3 5h.5M3 12h.5M3 19h.5"/>',
 info:'<circle cx="12" cy="12" r="9"/><path d="M12 11v5m0-9v.2"/>',back:'<path d="M20 12H4m7-7-7 7 7 7"/>',
 plus:'<path d="M5 12h14m-7-7v14"/>',minus:'<path d="M5 12h14"/>',
 copy:'<rect x="8" y="8" width="12" height="13" rx="2"/><path d="M15 5V4a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v11a1 1 0 0 0 1 1h.5"/>',
 expand:'<path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5"/>',
 eye:'<path d="M2 12c4-6 7-7 10-7s6 1 10 7c-4 6-7 7-10 7s-6-1-10-7Z"/><circle cx="12" cy="12" r="3"/>',
 download:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
 more:'<circle cx="5" cy="12" r="1"/><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/>'}
const ic=(name,n=19)=>`<svg aria-hidden="true" viewBox="0 0 24 24" width="${n}" height="${n}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icoPaths[name]||''}</svg>`
const btn=(act,icon,label,cls='',attr='')=>`<button type="button" class="ic ${cls}" data-act="${act}" title="${safe(label)}" aria-label="${safe(label)}" ${attr}>${ic(icon)}</button>`
const pick=(act,label,on=false,cls='')=>`<button data-act="${act}" class="pick ${on?'chosen ':''}${cls}" aria-pressed="${!!on}">${safe(label)}</button>`
const jump=(sid,idx)=>'#read/'+sid+(idx==null?'':'/'+idx)
const label=(s)=>(opts.mode==='en'?s.e:s.t)
const group=(s)=>(opts.mode==='en'?s.eg:s.g)
const docName=(s)=>(opts.mode==='en'?parts[bucket(s.d)][1]:parts[bucket(s.d)][0])
let current=null,blocks=[],lastBlock=0,lastHead=null,clock,toastTime,activeShelf='',epoch=0,ready=false
let queue=new Map(),indexCache={},pageCache=new Map(),searchTask=0
window.Reader={
 load(sid,value){if(pageCache.size>=8)pageCache.delete(pageCache.keys().next().value);pageCache.set(sid,value)},
 index(key,value){indexCache[key]=value}
}
function loadFile(src){
 if(queue.has(src))return queue.get(src)
 const p=new Promise((resolve,reject)=>{
  const x=document.createElement('script');x.src='书库/'+src+'.js'
  x.onload=()=>{x.remove();queue.delete(src);resolve()}
  x.onerror=()=>{x.remove();queue.delete(src);reject(new Error('无法打开配套文件 '+src))}
  document.head.appendChild(x)
 });queue.set(src,p);return p
}
async function fetchSection(sid){
 if(!pageCache.has(sid))await loadFile('sections/'+sid)
 if(!pageCache.has(sid))throw new Error('未能读取本节正文')
 return pageCache.get(sid)
}
function toast(s){clearTimeout(toastTime);by('hint').textContent=s;by('hint').classList.add('show');toastTime=setTimeout(()=>by('hint').classList.remove('show'),2400)}
window.addEventListener('vp-appearance',({detail})=>{
 if((opts.tone==='dark')===detail)return
 opts.tone=detail?'dark':opts.lightTone
 document.documentElement.dataset.tone=opts.tone
 save()
 if(booted&&modal.open&&modal.classList.contains('book-type'))showPrefs()
})
function apply(){
 if(window.bookAppearance)window.bookAppearance(opts.tone==='dark')
 const r=document.documentElement;r.dataset.tone=opts.tone;r.dataset.face=opts.face;r.dataset.width=opts.width;r.dataset.mode=opts.mode
 r.style.setProperty('--adjust',(opts.size-17)+'px')
 r.style.setProperty('--leading',opts.leading)
 r.dataset.spacing=opts.leading===1.86?'standard':'custom'
 document.body.classList.toggle('folded',!opts.nav)
 document.body.classList.toggle('notes',opts.margin)
}
function readingButtons(local=false){
 const cls=local?'local-aa':'open-settings'
 return `<button type="button" class="all-marks book-mark-toggle ${cls}" data-act="marks" aria-label="书签与笔记" title="书签与笔记" aria-haspopup="dialog">${ic('mark',18)}</button>
 <button type="button" class="reading-aa book-type-toggle ${cls}" data-act="prefs" title="阅读设置" aria-label="阅读设置" aria-haspopup="dialog">Aa</button>`
}
function head(s){
 const key=s?family(s.k):activeShelf
 const b=books[key]
 const t=by('vp-book-title')
 t.textContent=s?b.name:solo?books[solo].name:'双语书架'
 if(s){
  const small=document.createElement('span')
  small.className='edition'
  small.textContent='（'+b.edition+'）'
  t.append(small)
 }
 t.parentElement.setAttribute('title','回到书架')
 t.parentElement.setAttribute('aria-label',s?b.name+' · 回到首页':solo?books[solo].name+' · 首页':'双语书架')
 const languages=['中文','English','中英对照'],modes=['zh','en','bi']
 const shortcut=/Mac|iPhone|iPad/.test(navigator.platform)?'⌘ K':'Ctrl K'
 by('vp-find').innerHTML=`${s?btn('nav','menu','展开目录','reopen-toc','aria-controls="toc"'):''}<button class="find book-search-trigger" data-act="search" title="搜索全书  ${shortcut}" aria-haspopup="dialog" aria-label="搜索全书">${ic('search',16)}<span>搜索全书</span><kbd>${shortcut}</kbd></button>
 ${!s?'':`<div role="group" aria-label="正文语言" class="bilingual-switcher mode">${modes.map((x,i)=>`<button type="button" data-act="mode:${x}" class="bilingual-btn ${opts.mode===x?'active chosen':''}" aria-pressed="${opts.mode===x}">${languages[i]}</button>`).join('')}</div>
 <label class="language-menu"><span>${['中文','EN','对照'][modes.indexOf(opts.mode)]}</span>${ic('down',13)}
 <select aria-label="正文语言">${modes.map((x,i)=>`<option value="${x}" ${opts.mode===x?'selected':''}>${languages[i]}</option>`).join('')}</select></label>`}`
 const selector=$('.language-menu select')
 if(selector)selector.onchange=()=>{act('mode:'+selector.value,selector);$('.language-menu select')?.focus({preventScroll:true})}
 // Keep the opener mounted while the reader changes language or paper.
 // A native dialog returns focus to this exact element on Escape.
 if(!s||!shelf.noRaw||!menu.firstElementChild)menu.innerHTML=s?`<div class="bar-in">${shelf.noRaw?'':`<button class="original" title="打开当前原书页" data-act="source">${ic('file',16)}<span id="current-page">${s.p}</span></button>`}${readingButtons()}</div>`:''
 const vp=$('.vp-doc,.shelf-doc')
 if(vp){vp.classList.toggle('vp-doc',!!s);vp.classList.toggle('shelf-doc',!s)}
 if(window.bookRoute)window.bookRoute(s?s.id:'home')
}
function markLogo(k){
 const b=books[k];return `<div class="jacket ${k}"><div class="cover"><img src="书库/covers/${b.d}.webp" alt="${b.name}封面"></div></div>`
}
const solo=Object.keys(books).length===1?Object.keys(books)[0]:null
function bookHome(k){
 const b=books[k],main=sections[k],vols=sub[k].filter(v=>sections[v]?.length)
 function saved(spot,vol){
  const s=spot&&table.get(spot.sid)
  if(!s||!vols.includes(bucket(s.d))||(vol&&bucket(s.d)!==vol))return null
  return {s,vol:bucket(s.d),href:jump(s.id,Number.isSafeInteger(spot.i)&&spot.i>=0?spot.i:null)}
 }
 const last=saved(opts.recent[k])||saved(opts.spots[k],k)
 const primary=last?.href||jump(b.first)
 document.title=b.name+' · '+b.edition+' · 中英双语'
 head(null)

 const outline=main.filter(s=>/^dm-\d+-intro$/.test(s.id)).map(s=>{
  const [number,...title]=s.g.split(' · ')
  const chapter=s.id.slice(0,-5)
  const links=main.filter(x=>x.id.startsWith(chapter)&&/-(?:\d+|review)$/.test(x.id))
  const answers=table.get('dm-answers-'+s.id.split('-')[1])
  if(answers)links.push(answers)
  return {s,number,title:title.join(' · '),links}
 })
 function entry({s,number:name,title,links}){
  const count=links.length+' 项'
  return `<div class="guide-entry">
   <a href="${jump(s.id)}" aria-label="${safe(s.g)}"><span>${safe(name)}</span>${safe(title)}</a>
   ${links.length?`<button type="button" aria-label="${safe(s.g)}，${safe(count)}目录" aria-expanded="false" aria-controls="list-${s.id}">${safe(count)}${ic('down',16)}</button>
   <div class="guide-list" hidden id="list-${s.id}">${links.map(x=>`<a href="${jump(x.id)}">${safe(x.t)}</a>`).join('')}</div>`:''}
  </div>`
 }
 const refs=['9-front','5-front','app-1','app-2','app-3','answers-a','references','index-1','symbols'].map(id=>table.get(k+'-'+id)).filter(Boolean)
 const refLabel=s=>s.id==='dm-5-front'?'原书目录':s.id==='dm-index-1'?'索引':s.id.startsWith('dm-app-')?s.t.split(' · ')[0]:s.t
 function volume(v){
  const prev=saved(opts.spots[v],v)
  return `<div data-volume="${v}">
   <a href="#book/${k}/${v}" aria-label="${parts[v][0]}目录">${parts[v][0]}${ic('right',14)}</a>
   ${prev?`<a data-resume href="${prev.href}" title="${safe(prev.s.t)}" aria-label="续读${parts[v][0]}，${safe(prev.s.t)}">续读 · ${safe(prev.s.t)}</a>`:`<span>${sections[v].length} 项</span>`}
  </div>`
 }
 const textbook=saved(opts.spots[k],k)
 contents.innerHTML=`<main class="book-home folio folio-${k}">
  <header class="folio-title edition-copy">
   <a class="edition-cover" href="#book/${k}" aria-label="打开目录">${markLogo(k)}</a>
   <div class="folio-byline">
    <div>${b.edition} · 中英双语</div>
    <h1>${b.name}</h1>
    <p lang="en">${b.title}</p>
    <span lang="en">${b.author.split(' · ').map(safe).join(' ·&nbsp;')}</span>
   </div>
   <div class="folio-actions edition-links">
    <a class="start" ${last?'data-resume':''} href="${primary}">${last?'继续阅读':'开始阅读'} ${ic('go',16)}</a>
    <a class="tocbtn" href="#book/${k}">${ic('list',16)} 全书目录</a>
   </div>
   <div class="home-progress">${homeProgress()}</div>
  </header>
  <div class="folio-index">
   <nav aria-label="教材导览">
    <div class="guide-head">
     <h2><a href="#book/${k}/${k}">教材目录</a><small>${b.chapters} 章</small></h2>
     <button type="button" data-act="search">${ic('search',16)} 搜索全书 <kbd>/</kbd></button>
    </div>
    ${outline.map(entry).join('')}
    <div class="guide-refs">
     ${refs.map(s=>`<a href="${jump(s.id)}">${safe(refLabel(s))}</a>`).join('')}
     ${textbook&&last?.vol!==k?`<a data-resume href="${textbook.href}" title="${safe(textbook.s.t)}">续读教材 ${ic('go',14)}</a>`:''}
    </div>
   </nav>
   ${vols.length>1?`<nav class="folio-extras" aria-label="分册目录"><h2>配套资料</h2>${vols.filter(v=>v!==k).map(volume).join('')}
    <div><a href="${jump('dm-sup-tests')}">样卷 ${ic('right',14)}</a><span>测验与期末试卷</span></div>
    <div><a href="${jump('dm-sup-bank-1-q')}">题库 ${ic('right',14)}</a><span>各章试题与答案</span></div>
   </nav>`:''}
  </div>
  <footer class="shelf-foot"><button data-act="marks">${ic('mark',16)} 书签与笔记</button><div class="record-nav"><a href="书库/静态/index.html">无脚本版</a><button data-act="about">版本说明</button><a href="校对记录.html">校对记录 ${ic('right',14)}</a></div></footer>
 </main>`
 for(const button of $$('.guide-entry button',contents)){
  button.onclick=()=>{
   const list=by(button.getAttribute('aria-controls'))
   list.hidden=!list.hidden
   button.setAttribute('aria-expanded',String(!list.hidden))
  }
 }
}
function shelfView(){bookHome('dm')}
function grouped(set){
 const a=[]
 for(const s of set){
  if(!a.length||a.at(-1).name!==group(s)||a.at(-1).doc!==s.d)a.push({name:group(s),doc:s.d,ss:[]})
  a.at(-1).ss.push(s)
 }
 return a
}
function bookView(key,vol){
 const b=books[key];if(!b)return shelfView()
 activeShelf=key
 if(!sub[key].includes(vol))vol=key
 const groups=grouped(sections[vol]),spot=opts.spots[vol],prev=spot&&table.get(spot.sid)
 document.title=b.name+' · 目录';head(null)
 contents.innerHTML=`<div class="book-view ${key}" data-volume="${vol}">
 <a href="#home" class="back">${ic('back',16)} ${solo?'返回首页':'全部书籍'}</a>
 <div class="book-intro">${markLogo(key)}
 <div class="intro-copy"><div class="kicker">${b.edition} &nbsp; / &nbsp; ${b.chapters} 章</div>
 <h1>${b.name}</h1><p>${b.title}</p>
 <div class="author">${b.author}</div>
 <div class="intro-actions"><a ${prev?'data-resume':''} href="${prev?jump(prev.id,spot.i):jump(vol===key?b.first:sections[vol][0].id)}" class="start">${prev?'继续阅读':'开始阅读'} ${ic('go',16)}</a>
 ${shelf.noRaw?'':`<button data-act="page:${sections[vol][0].d}:1">${ic('file',17)} 原书逐页浏览</button>`}</div>
 </div></div>

 <div class="volume-tabs">${sub[key].map(k=>`<a href="#book/${key}/${k}" class="${vol===k?'on':''}">${parts[k][0]}</a>`).join('')}<div class="push"></div><button data-act="expandGroups">展开全部</button></div>
 <div class="directory">${groups.map((g,i)=>`<details class="ch" ${!i||g.ss.some(s=>s.id===prev?.id)?'open':''}>
 <summary>${ic('right',16)}<span>${safe(g.name)}</span><em>${g.ss.length}</em></summary>
 <div>${g.ss.map(s=>`<a href="${jump(s.id)}"><b>${safe(s.t)}</b>${s.e!==s.t?`<span lang="en">${safe(s.e)}</span>`:''}<em>${s.p}</em></a>`).join('')}</div></details>`).join('')}</div>
 </div>`
}
function navPanel(s){
 const fam=family(s.k),b=books[fam],vol=bucket(s.d),g=grouped(sections[vol])
 toc.innerHTML=`<div class="toc-head"><a href="#book/${fam}/${vol}">${ic('back',15)} ${safe(opts.mode==='en'?b.title:b.name)}</a><button data-act="nav" aria-label="收起目录">${ic('cross',17)}</button></div>
 ${sub[fam].length>1?`<div class="bookswitch">${sub[fam].map(k=>`<a class="${k===vol?'on':''}" href="${jump(opts.spots[k]?.sid||sections[k][0].id,opts.spots[k]?.i)}">${parts[k][0]}</a>`).join('')}</div>`:''}
 <nav class="tree" aria-label="全书目录">${g.map((v,i)=>`<details ${v.ss.includes(s)?'open':''}><summary>${ic('right',13)}<span>${safe(v.name.replace(/^(讲义|教师手册|习题解答|Lecture Notes|Instructor’s Manual|Solutions) · /,''))}</span></summary>
 ${v.ss.map(x=>`<a href="${jump(x.id)}" ${x===s?'aria-current="page"':''} title="${safe(opts.mode==='en'?x.t:x.e)}">${safe(label(x))}</a>`).join('')}</details>`).join('')}</nav>`
 const here=$('[aria-current]',toc),sc=$('.tree',toc)
 if(here){
   const outer=toc.closest('.VPSidebar')||sc
   const place=here.getBoundingClientRect(),rail=outer.getBoundingClientRect()
   const fromTop=outer.scrollTop+place.top-rail.top
   if(fromTop+place.height<outer.clientHeight-44)outer.scrollTop=0
   else if(place.top<rail.top+76||place.bottom>rail.bottom-38)outer.scrollTop=Math.max(0,fromTop-outer.clientHeight*.38)
 }
}
const exerciseTypes={supp:'S',review:'R',projects:'P',computations:'C',writing:'W'}
const isExercise=b=>!!b&&(b.k==='exercise'||b.exercise)
const isAnswer=([tag])=>tag==='答案'||tag==='题解'
function taskNumber(b){
 const m=/^(?:ex|ans)-([a]|\d+)-(\d+|[a-z]+)-(\d+)$/i.exec(b.a||'')
 if(m)return m[1].toUpperCase()+'.'+(exerciseTypes[m[2]]||m[2])+'-'+m[3]
 return /^ex-(\d+)$/.exec(b.a||'')?.[1]||''
}
function numberQuery(value){
 const term=value.normalize('NFKC').trim().replace(/[‐‑‒–—−﹣]/g,'-').replace(/。/g,'.')
 let id=term.replace(/^(?:(?:习题|练习题?|原题|答案|解答|题解|第|#|exercise|ex\.?|solution(?: to)?|answer)\s*)+/i,'')
  .replace(/\s*题?\s*(?:答案|解答|题解|solution|answer)?$/i,'')
  .replace(/\s*([.-])\s*/g,'$1').replace(/\d+/g,n=>n.replace(/^0+(?=\d)/,'')).toUpperCase()
  .replace(/^附录\s*(\d+)/,'A.$1').replace(/^A(\d+)-/,'A.$1-').replace(/^(\d+)\.(\d+)\.(\d+)$/,'$1.$2-$3')
 const m=/^(\d+|A)\.(\d+|[SRPCW])-(\d+)$/.exec(id)
 const sid=m?(m[1]==='A'?'dm-app-'+m[2]:'dm-'+m[1]+'-'+(/^[SRPCW]$/.test(m[2])?'review':m[2])):''
 return {id,sid,want:/解答|答案|题解|answer|solution/i.test(term)?'answer':/原题/.test(term)?'source':''}
}
async function findQuestions(key,context){
 const s=key.sid?table.get(key.sid):context
 if(!s||(!key.sid&&!/^\d+$/.test(key.id)))return []
 const rows=current===s&&blocks.length?blocks:await fetchSection(s.id)
 const tasks=[]
 rows.forEach((b,i)=>{
  if(!isExercise(b))return
  const n=taskNumber(b)
  if((key.sid?n:n.split('-').at(-1))===key.id)tasks.push({s,i,b,n})
 })
 return tasks
}
function taskLinks({s,i,b}){
 const source=b.l?.find(([tag])=>tag==='原题')
 const answer=b.l?.find(isAnswer)
 const own=[source?'解答':'原题',s.id,i]
 return (source?[source,own]:[own,answer]).filter(x=>x&&table.has(x[1]))
}
function sectionLinks(s,rows){
 const links=[...(s.l||[])]
 const first=rows.findIndex(isExercise),en=opts.mode==='en'
 if(first>0&&!rows[first].l?.some(([tag])=>tag==='原题'))links.unshift([en?'Exercises':'本节习题',s.id,first])
 const pair=/^dm-(\d+|app)-(\d+)$/.exec(s.id)
 if(pair){
  const ch=pair[1]==='app'?'a':pair[1]
  const other='dm-sup-'+ch+'-'+pair[2]
  if(table.has(other))links.push([en?'Instructor’s solutions':'教师题解',other])
 }
 return links
}
function taskName(b,i){
 const number=taskNumber(b)
 if(number)return (opts.mode==='en'?'Ex. ':'习题 ')+number
 let n=(b.a||'').split('-')
 if(b.exercise&&b.a)return (opts.mode==='en'?'Ex. ':'习题 ')+n.at(-1)
 if(b.k==='exercise'||b.exercise)return (opts.mode==='en'?'Ex. ':'习题 ')+(plain(b.e).match(/^[★*☞◆●○✦⚙\s]*([A-Za-z0-9.-]+[)]?)/u)?.[1].replace(/\.$/,'')||n.slice(1).join('.'))
 if(b.k==='figure')return b.e.match(/alt="([^"]+)"/)?.[1]||'图'
 return plain((opts.mode==='en'?b.e:b.z)||b.e).slice(0,78)
}
// The quick guide follows numbered content, including figures expressed as
// editable code, equations or tables. Hash targets remain the published IDs.
const destinations=window.BOOK_GUIDE||{}
function lookupNumber(value,preferred='s'){
 const q=value.normalize('NFKC').trim().replace(/\s+/g,'').replace(/[‐‑‒–—−﹣]/g,'-').replace(/。/g,'.')
 const m=q.match(/^(fig(?:ure)?\.?|table|tab\.?|图|表|§|第|sec(?:tion)?\.?)?((?:A\.)?\d+(?:[.-]\d+)*)(?:[章节])?$/i)
 if(!m)return
 const kind=!m[1]?preferred:/^(?:f|图)/i.test(m[1])?'fig':/^(?:t|表)/i.test(m[1])?'tab':'s'
 // Each section starts numbering figures and tables at 1. A bare plate
 // number is only meaningful on the current page, never across sections.
 const num=m[2].toUpperCase().replaceAll('.','-').replace(/\d+/g,n=>String(+n))
 if(kind!=='s'&&!num.includes('-')){
  return Object.entries(destinations).find(([key,[sid]])=>sid===current?.id&&key.startsWith(kind+'-')&&key.endsWith('-'+num))?.[1]
 }
 if(!m[1]&&kind==='s'&&q.includes('-'))return
 return destinations[kind+'-'+num]
}
function numberedGuide(s,items){
 const host=$('.plate-guide',outline),en=opts.mode==='en'
 const per=15
 const t=(zh,english)=>en?english:zh
 const prompt=t('输入图号或表号','Figure or table number')
 const example=items[0].n
 host.innerHTML=`<div class="guide-title">${t('图表速查','Figures & tables')}<small>${items.length}${t(' 项','')}</small></div>
 <form><input aria-label="${prompt}" placeholder="${t('例','e.g.')} ${example}" maxlength="48" autocomplete="off"><button type="submit">${t('跳转','Go')}</button></form>
 <div class="guide-msg" role="status"></div><div class="guide-grid"></div>
 <div class="guide-pages" ${items.length<=per?'hidden':''}>${btn('earlier','left',t('上一组','Previous group'))}<span aria-live="polite"></span>${btn('later','right',t('下一组','Next group'))}</div>`
 const grid=$('.guide-grid',host),input=$('input',host),note=$('.guide-msg',host)
 const prev=$('[data-act=earlier]',host),next=$('[data-act=later]',host)
 let page=0,active=-1,last=-1
 function mark(){
  for(const a of grid.children){
   if(+a.dataset.anchor===active)a.setAttribute('aria-current','location')
   else a.removeAttribute('aria-current')
  }
 }
 function draw(){
  const from=page*per,part=items.slice(from,from+per)
  grid.innerHTML=part.map(({i,n,desc})=>`<a data-anchor="${i}" title="${safe(desc)}" aria-label="${safe(desc)}" href="${jump(s.id,i)}">${safe(n)}</a>`).join('')
  $('.guide-pages span',host).textContent=(from+1)+' – '+(from+part.length)
  prev.disabled=page===0;next.disabled=from+part.length>=items.length
  mark()
 }
 prev.onclick=()=>{if(page>0){page--;draw()}}
 next.onclick=()=>{if((page+1)*per<items.length){page++;draw()}}
 $('form',host).onsubmit=e=>{
  e.preventDefault()
  const key=input.value.normalize('NFKC').trim()
  const hits=items.filter(v=>v.n.replace(/\s+/g,'')===key.replace(/\s+/g,'')||v.num===key)
  if(hits.length>1){note.innerHTML=related(hits.map(v=>[v.n,s.id,v.i]));return}
  const found=hits.length?[s.id,hits[0].i]:lookupNumber(key,'fig')
  if(!found){
   note.textContent=t('没有找到这个编号。','No matching number.')
   input.select()
   return
  }
  note.textContent=''
  const hash=jump(found[0],found[1])
  hidePanel()
  if(hash===location.hash)route()
  else {savePosition();location.hash=hash}
 }
 input.oninput=()=>{note.textContent=''}
 host.highlight=i=>{
  if(last===i)return
  last=i
  const idx=items.findIndex(v=>v.i===i||v.caption===i)
  active=items[idx]?.i??-1
  if(idx>=0&&Math.floor(idx/per)!==page){page=Math.floor(idx/per);draw()}
  else mark()
 }
 host.active=()=>active>=0
 draw()
}
function outlinePanel(s){
 const headings=[],ex=[],plates=[],en=opts.mode==='en'
 lastHead=null
 for(const [key,[sid,i,zh,english]] of Object.entries(destinations)){
  if(sid!==s.id||key.startsWith('s-'))continue
  const tab=key.startsWith('tab-'),num=key.split('-').at(-1)
  const n=(tab?(en?'T ':'表 '):(en?'F ':'图 '))+num
  plates.push({i,n,num,caption:tab?i-1:i,desc:(en?english:zh)||english})
 }
 readingOrder(s,blocks).forEach(i=>{
  const b=blocks[i]
  if(['h2','h3','h4'].includes(b.k))headings.push([i,taskName(b,i),b.k])
  if(b.k==='exercise'||b.exercise)ex.push([i,taskName(b,i)])
 })
 if(!headings.length)blocks.forEach((b,i)=>{if(['example','theorem','definition'].includes(b.k))headings.push([i,taskName(b,i),'h3'])})
 const pages=shelf.noRaw?[]:[...new Set(blocks.flatMap(b=>Array.from({length:1+(b.last||b.p)-b.p},(_,ix)=>b.p+ix)))].sort((a,b)=>a-b)
 const tabs=[]
 if(headings.length)tabs.push(['headings',en?'Headings':'小节标题'])
 if(ex.length)tabs.push(['tasks',en?'Exercises':blocks[ex[0][0]].l?.some(([k])=>k==='原题')?'解答速查':'习题速查'])
 if(plates.length)tabs.push(['plates',en?'Figures & tables':'图表速查'])
 outline.innerHTML=`<div class="ol-wrap"><div class="ol-caption">${opts.mode==='en'?'On this page':'本节目录'}${btn('outline','cross','关闭本节目录','guide-close')}</div>
 ${tabs.length>1?`<div role="group" class="guide-choice" aria-label="${en?'Navigation':'导航内容'}">${tabs.map(([key,t])=>`<button type="button" data-view="${key}">${t}</button>`).join('')}</div>`:''}
 <div class="guide-list${ex.length||plates.length?' has-ex':''}">
 ${headings.length?'':`<a class="jump" href="${jump(s.id)}">${safe(label(s))}</a>`}
 ${headings.map(([i,t,k])=>`<a data-heading="${i}" class="jump ${k}" href="${jump(s.id,i)}">${safe(t)}</a>`).join('')}
 </div>
 ${ex.length?'<div class="exercise-guide task-guide"></div>':''}
 ${plates.length?'<div class="exercise-guide plate-guide"></div>':''}
 ${shelf.noRaw?'':`<div class="paper-jump"><strong>${opts.mode==='en'?'Source pages':'核对原页'}</strong><div>${pages.slice(0,50).map(p=>`<button data-act="page:${s.d}:${p}">${p}</button>`).join('')}</div></div>`}</div>`
 if(ex.length)exerciseGuide(s,ex)
 if(plates.length)numberedGuide(s,plates)
 const wrap=$('.ol-wrap',outline),choices=$$('.guide-choice button',outline)
 function choose(key){
  wrap.dataset.view=key
  const shown=!outline.closest('dialog')&&key==='headings'&&ex.length?'tasks':key
  choices.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.view===shown)))
  if(key==='headings')followHeading(lastHead)
 }
 choices.forEach(b=>b.onclick=()=>choose(b.dataset.view))
 // On desktop keep the headings and one numeric grid together.
 // Opening the mobile panel follows the current paragraph or exercise.
 outline.selectPage=()=>{
  const plate=$('.plate-guide',outline),task=$('.task-guide',outline)
  choose(plate?.active()?'plates':task?.active()?'tasks':tabs[0]?.[0]||'headings')
 }
 outline.selectPage()
}
function exerciseGuide(s,items){
 const host=$('.task-guide',outline),en=opts.mode==='en'
 const exercises=items.map(([i,t])=>{
  const n=taskNumber(blocks[i])||t.replace(/^(习题 |Ex\. )/,'').trim()
  return {i,n,short:n.split('-').at(-1),answer:blocks[i].l?.some(isAnswer)}
 })
 const pageSize=25,answers=exercises.filter(x=>x.answer).length
 const title=items.some(([i])=>blocks[i].l?.some(([tag])=>tag==='原题'))?(en?'Solutions':'解答速查'):(en?'Exercises':'习题速查')
 let group=0,selected=-1,request=0
 host.innerHTML=`<div class="guide-title">${title}<small>${items.length}${en?'':' 题'}</small></div>
 <form><input aria-label="${en?'Exercise number':'题号'}" placeholder="${en?'Number':'短号或完整题号'}" maxlength="40" autocomplete="off"><button type="submit">${en?'Go':'跳转'}</button></form>
 <div class="guide-msg" role="status"></div><div class="guide-grid"></div>
 ${answers?`<div class="guide-key">${en?answers+' with solutions':answers+' 题有解答'}</div>`:''}
 <div class="guide-pages" ${items.length<=pageSize?'hidden':''}>${btn('earlier','left','上一组')}<span aria-live="polite"></span>${btn('later','right','下一组')}</div>`
 const grid=$('.guide-grid',host),input=$('input',host),message=$('.guide-msg',host)
 const prev=$('[data-act=earlier]',host),next=$('[data-act=later]',host)
 function draw(){
  const from=group*pageSize,part=exercises.slice(from,from+pageSize)
  grid.classList.toggle('long-numbers',part.some(x=>x.n.length>=7))
  grid.innerHTML=part.map(({i,n,answer},idx)=>{
   const desc=safe(n+(answer?(en?' · Solution available':' · 有解答'):''))
   return `<a data-ex="${i}" ${answer?'class="has-answer"':''} href="${jump(s.id,i)}" title="${desc}" aria-label="${desc}">${safe(n||'·'+(from+idx+1))}</a>`
  }).join('')
  $('.guide-pages span',host).textContent=(from+1)+' – '+(from+part.length)
  prev.disabled=group===0;next.disabled=from+part.length>=items.length
  mark()
 }
 function mark(){
  for(const link of grid.children){
   if(+link.dataset.ex===selected)link.setAttribute('aria-current','location')
   else link.removeAttribute('aria-current')
  }
 }
 prev.onclick=()=>{group--;draw()};next.onclick=()=>{group++;draw()}
 input.oninput=()=>{request++;message.textContent=''}
 $('form',host).onsubmit=async event=>{
  event.preventDefault()
  const seq=++request,key=numberQuery(input.value)
  if(!key.id){message.textContent=en?'Enter a number':'请输入题号';return}
  if(key.want||(key.sid&&key.sid!==s.id)){
   let tasks
   try{tasks=await findQuestions(key,s)}catch{
    if(seq===request)message.textContent=en?'Could not load this section':'未能打开该节'
    return
   }
   if(seq!==request||!host.isConnected||current!==s)return
   const links=tasks.flatMap(task=>taskLinks(task)
    .filter(([tag])=>key.want==='answer'?tag!=='原题':tag==='原题')
    .map(([tag,id,i])=>[tag+' '+task.n,id,i]))
   if(!links.length){message.textContent=tasks.length?(en?'No matching resource':'本题未收录解答'):(en?'Number not found':'未找到该题号');return}
   message.innerHTML=related(links)
   if(links.length===1){input.value='';$('a',message).click();message.textContent=''}
   return
  }
  const found=exercises.filter(x=>x.n.toUpperCase()===key.id||x.short.toUpperCase()===key.id)
  if(found.length===1){
   input.value=message.textContent=''
   group=Math.floor(exercises.indexOf(found[0])/pageSize);draw()
   $(`[data-ex="${found[0].i}"]`,grid).click()
  }else if(found.length>1){
   message.innerHTML=related(found.map(x=>[x.n,s.id,x.i]))
  }else message.textContent=en?'No such number here':'本节没有这个题号'
 }
 host.active=()=>exercises.some(x=>x.i===selected)
 host.highlight=i=>{
  if(selected===i)return
  selected=i
  const hit=exercises.findIndex(x=>x.i===i)
  if(hit>=0&&Math.floor(hit/pageSize)!==group){group=Math.floor(hit/pageSize);draw()}
  else mark()
 }
 draw()
}
function followHeading(link){
 if(!link)return
 const list=link.parentElement
 if(!list.classList.contains('guide-list')||!list.clientHeight)return
 const top=link.getBoundingClientRect().top-list.getBoundingClientRect().top
 if(top<0||top+link.offsetHeight>list.clientHeight)list.scrollTop+=top-list.clientHeight*.42
}
const related=links=>links?.length?`<div class="related">${links.map(([name,id,i])=>`<a href="${jump(id,i)}" title="${safe(table.get(id)?.t)}">${safe(name)} ${ic('go',13)}</a>`).join('')}</div>`:''
const renderKinds={h2:'h2',h3:'h3',h4:'h4',li:'div',code:'pre',caption:'div',math:'div',figure:'figure',table:'div',aside:'aside',footnote:'div',biblio:'div',exercise:'div',quote:'blockquote',proof:'div',example:'div',definition:'div',theorem:'div',note:'div',p:'p'}
function cell(value,kind,language){
 const tag=renderKinds[kind]||'div'
  let body=kind==='code'?'<code>'+value+'</code>':value
 if(kind==='inference'){
  const lines=value.split('<br>'),end=lines.pop()
  body=`<div class="inference-block">${lines.map(line=>`<div>${line}</div>`).join('')}<div class="conclusion">${end}</div></div>`
 }
 if(kind==='table'&&value.includes('∴'))body=value.replace(/<br><span class="math">∴/g,'<br><span class="math conclusion">∴')
 const tt=kind==='table'?`<div class="table-view">${body}</div>`:body
 return `<${tag} class="cell ${language==='zh-Hans'?'cn':'en'}" lang="${language}">${tt}</${tag}>`
}
function pairedTable(zh,en){
 const left=document.createElement('template'),right=document.createElement('template')
 left.innerHTML=zh;right.innerHTML=en
 const l=left.content.querySelectorAll('td,th,caption'),r=right.content.querySelectorAll('td,th,caption')
 if(l.length!==r.length||!l.length)return null
 for(let i=0;i<l.length;i++){
  let a=l[i],b=r[i]
  if(a.tagName!==b.tagName||a.colSpan!==b.colSpan||a.rowSpan!==b.rowSpan)return null
  if(a.innerHTML===b.innerHTML)continue
  const readable=node=>node.innerHTML.replace(/<\/?(?:strong|em|b|i)>/g,'').replace(/\s+/g,' ').trim()
  if(readable(a)===readable(b)){a.innerHTML=b.innerHTML;continue}
  a.innerHTML=`<div class="table-cn" lang="zh-Hans">${a.innerHTML}</div><div class="table-en" lang="en">${b.innerHTML}</div>`
 }
 return cell(left.innerHTML,'table','zh-Hans')
}

function seeAlso(b){
 if(!b.further?.length)return ''
 const en=opts.mode==='en'
 return `<aside class="see-also" lang="${en?'en':'zh-Hans'}"><span>${en?'See also':'另见'}</span><div>${b.further.map(a=>
  `<a href="${safe(a.href)}"><b>${safe(en?a.en:a.zh)}</b> ${safe(en?a.whyEn:a.why)}</a>`
 ).join('')}</div></aside>`
}
function rowAdvice(b,s,i){
 let note=b.note?`<aside class="advice"><b>校注</b><span>${safe(b.note)}</span>${shelf.noRaw?'':`<button data-act="page:${s.d}:${b.notePage||b.p}">${ic('file',14)} 原页 ${b.notePage||b.p}</button>`}</aside>`:''
 if(note&&!opts.margin)note=`<details class="aside-drop advice-fold"><summary>${ic('right',14)}<b>校注</b><span>${safe(b.note.slice(0,76))}</span></summary>${note}</details>`
 if(!b.comparison)return note
 const p=b.comparison[0][0]
 return note+`<button data-act="variant:${i}" class="witness">${ic('book',15)} 参校 · 中文第 ${shelf.versions[family(s.k)].edition} 版 · 第 ${p} 页${ic('right',13)}</button>`
}
function variant(i){
 const b=blocks[i],k=family(current.k),v=shelf.versions[k]
 if(!b?.comparison||!v)return
 const entries=b.comparison.map(([p,t])=>`<div class="edition-block"><span>${safe(books[k].name)} · 中文第 ${v.edition} 版（第 ${p} 页）</span><p>${safe(t)}</p>
 ${shelf.noRaw?'':`<a target="_blank" rel="noopener" class="start" href="${referencePath(k,p)}">${ic('file',15)} 打开扫描本第 ${p} 页 ${ic('go',16)}</a>`}</div>`).join('')
 popup('两版对照',`<div class="about compare">${entries}<div class="edition-block"><span>正文 · 英文底本 ${safe(books[k].edition)}</span><p lang="en">${safe(text(b.e))}</p>
 ${shelf.noRaw?'':`<button data-act="page:${current.d}:${b.p}">${ic('file',15)} 核对英文原页 ${b.p}</button>`}</div><p>此处列出参校本的读法。题设、数值和图示可能有变动，不能直接用来补全英文原件。</p></div>`,'info-box')
}

function diagramTable(b,i){
 if(!b.tab)return ''
 const cn=opts.mode!=='en',bi=opts.mode==='bi',t=b.tab
 const body=bi?pairedTable(t.z,t.e):cell(cn?t.z:t.e,'table',cn?'zh-Hans':'en')
 const btns=bi?`<button data-act="copy-tab:${i}:zh">${ic('copy',14)} 中文</button><button data-act="copy-tab:${i}:en">${ic('copy',14)} EN</button>`:`<button data-act="copy-tab:${i}:${cn?'zh':'en'}">${ic('copy',14)} 复制 Markdown</button>`
 return `<details class="diagram-tables"${t.expanded?' open':''}><summary>${ic('right',15)}${t.e.includes('class="transitions"')?(cn?'状态转移表':'Transitions'):cn?'图中表格':'Data from the figure'} · ${t.n}</summary><div class="block-tools">${bi?'<span>复制 Markdown</span>':''}<div class="push"></div>${btns}</div><div class="data-cells">${body}</div></details>`
}
// Each translated drawing follows its own choice while its section is cached.
const figureLanguages=new WeakMap()
function figureSources(html){
 return Array.from(html.matchAll(/\s(?:src|srcset)=["']([^"']+)["']/gi),m=>m[1]).join('\n')
}
function figureSwitch(i,lang){
 const act='figure-lang:'+i+':'
 return `<div class="figure-language" role="group" aria-label="图中文字"><span>图中文字</span><span class="seg">${pick(act+'zh','中文',lang==='zh')}${pick(act+'en','English',lang==='en')}</span></div>`
}
function enableImage(img){
 // There must be only one modal, including for a keyboard-generated click.
 img.classList.add('no-preview')
 img.tabIndex=0;img.role='button'
 img.setAttribute('aria-label','放大 '+(img.alt||'插图'))
}
function switchFigure(i,lang,trigger){
 const row=by('b'+i),b=blocks[i]
 if(!row||!b?.z||!$('.figure-language',row))return
 const fig=$('figure.cell',row),zh=lang==='zh'
 if(fig.lang===(zh?'zh-Hans':'en'))return
 figureLanguages.set(b,lang)
 fig.lang=zh?'zh-Hans':'en'
 fig.className='cell '+(zh?'cn':'en')
 fig.innerHTML=zh?b.z:b.e
 const img=$('img',fig)
 enableImage(img)
 renderTypography(fig);fitTypography(fig)
 const viewer=trigger.closest('#media')
 for(const root of viewer?[row,viewer]:[row]){
  for(const button of $$('.figure-language button',root)){
   const on=button.dataset.act===trigger.dataset.act
   button.classList.toggle('chosen',on)
   button.setAttribute('aria-pressed',String(on))
  }
 }
 if(!viewer)return
 viewer.zoom?.swap(img)
}
function renderPageCells(b,i){
 const k=b.k,z=b.z&&b.z!==b.e
 if(k==='table'&&z&&opts.mode==='bi'){
  const combined=pairedTable(b.z,b.e)
  if(combined)return combined
 }
 if(k==='figure'&&z&&b.sharedDrawing&&opts.mode==='bi'&&figureSources(b.z)===figureSources(b.e)){
  // A shared illustration has just one caption element, with two texts.
  const zh=document.createElement('template'),en=document.createElement('template')
  zh.innerHTML=b.z;en.innerHTML=b.e
  const note=zh.content.querySelector('figcaption.diagram-note'),peer=en.content.querySelector('figcaption.diagram-note')
  if(note&&peer&&note.innerHTML!==peer.innerHTML){
   note.innerHTML=`<div lang="zh-Hans">${note.innerHTML}</div><div lang="en">${peer.innerHTML}</div>`
   return cell(zh.innerHTML,k,'zh-Hans')
  }
 }
 if(k==='figure'&&z&&!b.sharedDrawing&&opts.mode==='bi'&&b===blocks[i]){
  const src=figureSources(b.z),other=figureSources(b.e)
  if(src&&other&&src!==other){
   const lang=figureLanguages.get(b)||'zh'
   return figureSwitch(i,lang)+cell(lang==='zh'?b.z:b.e,k,lang==='zh'?'zh-Hans':'en')
  }
 }
 if(k==='code'||k==='figure'){
  let ch=z&&opts.mode!=='en'
  return cell(ch?b.z:b.e,k,ch?'zh-Hans':'en')
 }
 return !z?cell(b.e,k,'en'):cell(b.z,k,'zh-Hans')+cell(b.e,k,'en')
}
function overflowHints(){
 if(!current)return
 fitTypography(contents)
 window.adaptBookTables?.()
 const preview=modal.open&&modal.querySelector('.preview-body')
 if(preview?.clientWidth)fitTypography(preview)
 const jobs=$$('.k-table,.k-code',contents)
 const wide=jobs.map(row=>$$('.table-view,pre',row).some(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+2))
 const formulas=$$('.eq-pan,.production.steps,.k-math .cell',contents)
 const scrollable=formulas.map(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+2)
 jobs.forEach((row,i)=>row.classList.toggle('scrollable',wide[i]))
 formulas.forEach((pane,i)=>{
  const pan=Boolean(scrollable[i]);pane.classList.toggle('pan',pan)
  if(pan){
   pane.tabIndex=0
   pane.title=opts.mode==='en'?'Scroll horizontally to see the entire line':'横向滑动可查看完整内容'
  }else{pane.removeAttribute('tabindex');pane.removeAttribute('title')}
 })
}
function prepFlow(){
 for(const h of $$('.titleblock h1, #flow :is(h2,h3,h4).cell',contents)){
  if($('.part-link',h))continue
  const link=document.createElement('a')
  link.className='part-link'
  link.href=jump(current.id,h.closest('.row')?.dataset.i)
  link.title=h.lang==='en'?'Link to this heading':'本段链接'
  link.setAttribute('aria-label',link.title+' · '+h.textContent.trim().slice(0,80))
  h.append(link)
 }
 window.enrichBook?.()
 renderTypography(contents)
 for(const el of $$('#flow .tex-display[data-tex],#flow .k-math [data-tex]')){
  el.title='放大公式与复制 LaTeX';el.setAttribute('aria-label',el.title)
 }
 for(const tools of $$('#flow .k-table>.block-tools,#flow .diagram-tables>.block-tools')){
  if(!tools.querySelector('[data-act="view-table"]'))
   $('.push',tools).insertAdjacentHTML('afterend',`<button data-act="view-table">${ic('expand',14)} 放大</button>`)
 }
 for(const x of $$('#flow img.long-formula')){
  if(x.closest('pre,.table-view,.eq-pan,.k-math'))continue
  const pane=document.createElement('span')
  pane.className='eq-pan';x.before(pane);pane.appendChild(x)
  pane.setAttribute('aria-label','长公式，可左右滑动或点按放大')
 }
 for(const x of $$('#flow img,#flow [data-gap]')){
  if(x.tagName==='IMG')enableImage(x)
  else{
   x.tabIndex=0;x.role='button'
   const reason=x.classList.contains('gap')?(shelf.noRaw?'查看原件缺字说明':'原件缺字，查看 PDF 第 '+parseInt(x.dataset.gap)+' 页'):'查看校补依据'
   x.setAttribute('aria-label',(x.dataset.empty?'原表留空，':x.classList.contains('gap')?'':(x.dataset.tex||x.textContent)+'，')+reason);x.title=reason
  }
 }
 overflowHints()
 for(const x of $$('#flow pre,#flow .table-view')){
  x.tabIndex=0
  x.setAttribute('aria-label',x.matches('pre')?'代码，宽行可以左右滚动':'数据表')
 }
}
function referencePath(k,n){
 return '书库/references/'+k+'.pdf#page='+n
}
function referenceButton(s){
 if(!s.ref||shelf.noRaw)return ''
 const k=family(s.k),ed=shelf.versions[k]?.edition
 const t=`中文第 ${ed} 版 · ${s.ref[1]} · PDF ${s.ref[0]}`
 return `<button class="reference" data-act="compare" title="${safe(t)}">${ic('book',14)} 参校译本</button>`
}
function compareVersion(){
 const s=current,k=family(s.k),b=books[k],v=shelf.versions[k]
 if(!s.ref||!v)return
 const [p,title,level]=s.ref
 const label=`${b.name} · 中文第 ${v.edition} 版`
 const context=k==='dm'?'英文本与参校本的版次相同，页码和版面各自独立。':'参校本的版次较早，章节顺序、例题、公式与习题编号可能不同。'
 popup('核对中译本',`<div class="about compare">
 <div class="edition-block"><span>阅读版 · 英文底本 ${safe(b.edition)}</span><h3>${safe(s.t)}</h3><p lang="en">${safe(s.e)}</p><button data-act="page:${s.d}:${s.p}">${ic('file',15)} 查看英文原页 ${s.p}</button></div>
 <div class="edition-block"><span>${safe(label)} · ${safe(level)}</span><h3>${safe(title)}</h3><a class="start" target="_blank" rel="noopener" href="${referencePath(k,p)}">${ic('file',16)} 打开中文扫描本第 ${p} 页 ${ic('go',16)}</a></div>
 <p>${context} 此处按主题定位。阅读版使用英文底本的新译，遇到差异以英文底本为准。</p>
 ${s.comparisons?.length?`<h3>本节有 ${s.comparisons.length} 处参校记录</h3><div class="comp-list">${s.comparisons.map(i=>`<a href="${jump(s.id,i)}"><b>原页 ${blocks[i].p}</b><span>${safe(blocks[i].comparison[0][1])}</span>${ic('right',14)}</a>`).join('')}</div>`:''}
 </div>`,'info-box')
}
function sectionHTML(s,rows){
 const key=family(s.k),vol=bucket(s.d),ch=sections[vol],prev=ch[order[s.id]-1],next=ch[order[s.id]+1]
 const gap=rows.some(b=>b.e.includes('class="gap"')),links=sectionLinks(s,rows)
 const title=s.t===s.e?`<h1>${safe(s.t)}</h1>`:`<h1 class="cn">${safe(s.t)}</h1><h1 class="en" lang="en">${safe(s.e)}</h1>`
 const aliases=rows.map(()=>[])
 rows.forEach((b,i)=>{if(b.merged!=null)aliases[b.merged].push(i)})
 const parts=rows.map((b,i)=>{
  if(b.merged!=null)return '<span class="block-anchor" data-i="'+i+'" id="b'+i+'" data-target="'+b.merged+'"></span>'
  const k=b.k, tag=b.a||'',pg=b.p
  const trans=b.z&&b.z!==b.e
  const full=k==='table'||k==='code'||k==='math'||k==='figure'
  const shared=!trans||k==='code'||k==='figure'
  const lead=i===0||rows[i-1].p!==pg
  const saved=!!opts.marks[s.id+':'+i]
  // The files include width, height and aspect ratio. Reserve each slot
  // without putting distant illustrations ahead of the search index.
  const rendered=renderPageCells(b,i)
  const inside=location.protocol==='file:'?rendered:rendered.replace(/<img src=/g,'<img loading="lazy" src=')
  const mark=btn('mark:'+i,'mark',saved?'查看书签或笔记':'添加书签或笔记','pin'+(saved?' saved':''),'tabindex="-1"')
  const page=shelf.noRaw?'':`<button class="pg${lead?' visible':''}" data-act="page:${s.d}:${pg}" ${lead?'':'tabindex="-1"'} aria-label="核对 PDF 第 ${pg} 页" title="核对 PDF 第 ${pg} 页">${pg}</button>`
  const tableTools=k==='table'?(opts.mode==='bi'&&trans?`<span>复制 Markdown</span><button data-act="copy:${i}:zh">${ic('copy',14)} 中文</button><button data-act="copy:${i}:en">${ic('copy',14)} EN</button>`:`<button data-act="copy:${i}">${ic('copy',14)} 复制 Markdown</button>`):''
  const codeTools=k==='code'?`${trans?`<button class="code-switch" data-act="comment:${i}">${opts.mode==='en'?'看中文注释':'看英文注释'}</button>`:''}<button data-act="copy:${i}">${ic('copy',14)} 复制</button>`:''
  const toolbar=k==='code'||k==='table'?`<div class="block-tools"><span>${k==='code'?('伪代码与程序'):'表格'}</span><div class="push"></div>${tableTools}${codeTools}</div>`:''
  const aside=['aside','note','footnote'].includes(k)&&!opts.margin
  const title=aside?text(opts.mode==='en'?b.e:b.z||b.e):''
  const cells=`<div class="cells">${inside}</div>`
  const body=aside?`<details class="aside-drop"><summary>${ic('right',14)}<b>${opts.mode==='en'?'Note':'边注'}</b><span>${safe(title.slice(0,80))}</span></summary>${cells}</details>`:cells
  return `<section id="b${i}" data-i="${i}" data-p="${pg}" data-a="${safe(tag)}" class="row k-${k} ${shared?'single':'paired'}${full?' wide':''}${saved?' marked':''}">
  <div class="marginal">${page}${mark}</div>${toolbar}${b.verbatim?'<div class="verbatim">此段保留英文原文</div>':''}${body}${diagramTable(b,i)}${rowAdvice(b,s,i)}${seeAlso(b)}${related(b.l)}${inlineNotes(s,i,aliases[i])}</section>`
 })
 const view=readingOrder(s,rows).map(idx=>rows[idx].merged!=null?'':parts[idx].replace(/^(<section[^>]*>)/,'$1'+aliases[idx].map(i=>parts[i]).join(''))).join('')
 const nextCard=(r,back)=>r?`<a href="${jump(r.id)}" class="${back?'older':'newer'}"><small>${back?'上一节':'下一节'}</small><b>${back?ic('left',16):''}${safe(label(r))}${back?'':ic('right',16)}</b></a>`:'<span></span>'
 return `<article id="article">
 <div class="titleblock">${title}</div>
 ${referenceButton(s)}${related(links)}
 <div id="flow" data-section="${safe(s.id)}">${view}</div>
 <nav class="pager">${nextCard(prev,true)}${nextCard(next,false)}</nav>
 <div class="end"><a href="#book/${key}/${vol}">${ic('list',16)} 返回目录</a>${gap?'<button data-act="about">〔…〕缺文与校补说明</button>':''}<button data-act="top">回到页首 ↑</button></div>
 </article>`
}
// Hash navigation switches history.state BEFORE hashchange. Keep the outgoing
// visit separately so even a Back press during the scroll debounce is exact.
const visitSpots=new Map()
let positionDirty=false,progressPaused=false,previousY=scrollY
let visit=null,resumeLink=''
function savePosition(writeHistory=true){
 if(!current||!ready||!blocks.length)return
 sync(false)
 const node=by('b'+lastBlock)
 if(!node)return
 const spot={sid:current.id,i:lastBlock,offset:node.getBoundingClientRect().top}
 if(window.scrollY===0)spot.atTop=true
 if(visit){
  visitSpots.delete(visit.key)
  visitSpots.set(visit.key,spot)
  if(visitSpots.size>128)visitSpots.delete(visitSpots.keys().next().value)
  const previous=history.state?.readerVisit
  if(writeHistory&&visit.hash===location.hash&&(previous?.key!==visit.key||previous.spot?.i!==spot.i||
     previous.spot.offset!==spot.offset||previous.spot.atTop!==spot.atTop)){
   try{history.replaceState({...history.state,readerVisit:{...visit,spot}},'')}catch{}
  }
 }
 if(!positionDirty||progressPaused)return
 positionDirty=false
 // The top is also where readers go to open the navigation on small screens.
 // History keeps that visit, while Continue still leads to the paragraph.
 if(spot.atTop&&opts.last?.sid===spot.sid&&opts.last.i>0)return
 opts.recent[family(current.k)]=spot
 opts.spots[bucket(current.d)]=spot;opts.last=spot;save(true)
}
function toBlock(i,flash=false,trace=''){
 const target=by('b'+(blocks[i]?.merged??i))
 if(!target){window.scrollTo(0,0);return}
 for(const detail of $$('.aside-drop',target))detail.open=true
 const spot=/^\d+-\d+$/.test(trace)&&$$('[data-gap]',target).find(t=>t.dataset.gap===trace&&t.getClientRects().length)
 if(spot){
  spot.scrollIntoView({block:'center'})
  spot.focus({preventScroll:true})
  spot.classList.add('found-word')
  setTimeout(()=>spot.classList.remove('found-word'),3500)
 }else target.scrollIntoView({block:'start',behavior:'instant'})
 if(flash){
  target.classList.add('focus-row')
  setTimeout(()=>target.classList.remove('focus-row'),1800)
 }
}
function restoreOutline(){
 if(outline&&outlineHome&&outline.parentElement!==outlineHome)outlineHome.prepend(outline)
 for(const el of $$('[data-act=outline][aria-controls]'))el.setAttribute('aria-expanded','false')
 document.body.classList.remove('show-nav','show-ol')
}
function hidePanel(){
 const panel=by('section-panel')
 if(panel.open)panel.close()
 restoreOutline()
}
function togglePanel(){
 const panel=by('section-panel')
 if(panel.open){hidePanel();return}
 panel.append(outline)
 for(const el of $$('[data-act=outline][aria-controls]'))el.setAttribute('aria-expanded','true')
 document.body.classList.add('show-ol')
 outline.selectPage?.()
 panel.showModal()
 panel.scrollTop=0
 $('.guide-close',outline)?.focus({preventScroll:true})
 const active=$$('[aria-current=location]',outline).find(a=>a.getClientRects().length)
 if(active&&active.offsetTop>panel.clientHeight-50)panel.scrollTop=Math.max(0,active.offsetTop-panel.clientHeight*.4)
}
function positionReader(spot,n,trace){
 if(spot?.sid===current.id&&blocks[spot.i]&&Number.isFinite(spot.offset)){
  const row=by('b'+(blocks[spot.i].merged??spot.i))
  if(spot.atTop)window.scrollTo(0,0)
  else window.scrollBy(0,row.getBoundingClientRect().top-spot.offset)
 }else toBlock(n==null?null:Number(n),n!=null,trace)
 ready=true;previousY=scrollY;progressPaused=false;positionDirty=true;savePosition()
}
function staticURL(s,i,lang=opts.mode==='en'?'en':'zh'){
 return '书库/静态/'+lang+'/'+s.id+'.html'+(i==null?'':'#b'+i)
}
function unavailable(s,retry=false){
 const title=retry?'未能打开这节内容':s?'没有找到这个段落':'没有找到这个章节'
 const message=retry?(location.protocol==='file:'?'请检查本地书库文件是否完整，或打开无脚本版。':'可以重试，或先用无脚本版阅读本节。'):s?'段落编号不在本节范围内。可以从本节开头继续。':'这个地址没有对应的章节，可以从全书目录或搜索重新定位。'
 const primary=retry?'<button data-act="retry">重新加载本节</button>':s?`<a href="${jump(s.id)}">打开本节开头</a>`:'<button data-act="search">搜索全书</button>'
 const heading=s?`<p>${safe(label(s))}</p>`:''
 document.title=title+' · 离散数学及其应用'
 contents.innerHTML=`<div class="error read-error" role="alert" tabindex="-1"><h2>${title}</h2>${heading}<p>${message}</p><nav>${primary}
 <a href="#book/dm">全书目录</a><a href="${s?staticURL(s):'书库/静态/index.html'}">${s?'本节无脚本版':'无脚本版目录'}</a></nav></div>`
 $('.read-error',contents).focus({preventScroll:true})
}
async function route(event){
 if(!booted)return
 const hash=location.hash.slice(1)
 if(ready&&(hash==='content'||hash==='VPContent')){contents.focus();return}
 const task=++epoch
 if(media.open)media.close()
 if(modal.open)modal.close()
 hidePanel();clearTimeout(clock)
 const [kind,id,n,trace]=hash.split('/')
 savePosition(false)
 const entry=history.state?.readerVisit
 const navigation=task===1&&performance.getEntriesByType('navigation')[0]?.type
 let restore
 if(entry?.hash===location.hash&&(event?.type==='hashchange'||event?.type==='popstate'||navigation==='back_forward'||navigation==='reload')){
  restore=visitSpots.get(entry.key)||entry.spot
 }else if(navigation==='reload'&&n==null){
  restore=opts.last?.sid===id?opts.last:entry?.spot
 }else if(resumeLink===location.hash&&kind==='read'){
  restore=[opts.last,...Object.values(opts.spots),...Object.values(opts.recent)]
   .find(p=>p?.sid===id&&p.i===Number(n))
 }
 resumeLink=''
 visit=kind==='read'?{hash:location.hash,key:entry?.hash===location.hash?entry.key:Date.now()+':'+task}:null
 const s=kind==='read'&&table.get(id)
 const wrong=kind==='read'&&(!s||(n!=null&&(!/^\d+$/.test(n)||Number(n)>=s.n)))
 if(!wrong&&kind==='read'&&current?.id===id&&blocks.length&&ready){
  positionReader(restore,n,trace);return
 }
 ready=false;current=null;lastHead=null;lastBlock=0;blocks=[]
 document.body.classList.toggle('reading',!!s&&!wrong)
 toc.hidden=outline.hidden=!s||wrong
 by('progress').style.transform='scaleX(0)';apply();window.scrollTo(0,0)
 if(wrong){
  activeShelf='';head(null);unavailable(s);return
 }
 if(s){
  current=s;activeShelf=family(s.k)
  document.title=label(s)+' · '+books[activeShelf].name
  head(s);navPanel(s);outline.replaceChildren()
  contents.innerHTML=`<p class="loading">正在打开章节…<br><a href="${staticURL(s,n)}">打开本节无脚本版</a></p>`
  try{
   const data=await fetchSection(s.id)
   if(task!==epoch)return
   if(!Array.isArray(data)||data.length!==s.n)throw Error('章节内容不完整')
   blocks=data;contents.innerHTML=sectionHTML(s,blocks);outlinePanel(s)
   prepFlow()
   // The section is interactive once its rows exist. A web font can take
   // seconds to arrive. Don't drop language changes or replay a deep link
   // over a scroll or a second navigation during that interval.
   positionReader(restore,n,trace)
  }catch(e){
   if(task!==epoch)return
   pageCache.delete(s.id)
   ready=false;blocks=[];outline.replaceChildren()
   unavailable(s,true)
   console.warn('阅读版的章节载入失败',e)
  }
 } else{
  activeShelf=''
  if(kind==='book'&&books[id])bookView(id,n)
  else shelfView()
  if(kind==='source'&&/^\d+$/.test(id)&&doc[+id]&&/^\d+$/.test(n||'')&&n>=1&&n<=doc[+id].pages)source(+id,+n,'',trace)
  ready=true
 }
}
function readingEdge(){
 const local=$('.VPLocalNav')
 return Math.max(0,$('.VPNav')?.getBoundingClientRect().bottom||0,local?.getBoundingClientRect().bottom||0)+16
}
let readingLine=null
function sync(deferSave=true){
 if(!ready||!current)return
 const top=window.scrollY,full=document.documentElement.scrollHeight-innerHeight
 by('progress').style.transform='scaleX('+(full>0?Math.min(1,Math.max(0,top/full)):1)+')'
 const list=by('flow').children
 let lo=0,hi=list.length-1
 const edge=readingEdge()+10
 let line
 while(lo<hi){
  const mid=(lo+hi+1)>>1,rect=list[mid].getBoundingClientRect()
  if(rect.top<=edge){lo=mid;line=rect}else hi=mid-1
 }
 // Keep the actual line of text in view on a width change. Reuse the
 // binary search measurement, before any end-of-page link override.
 readingLine={width:innerWidth,row:list[lo],rect:line,edge:edge-10,top,end:top>=full-2}
 // The last few exercises may be too close to the end to align at the top.
 if(top>=full-2){
  const anchor=(visit?.hash||location.hash).split('/')[2]
  const target=anchor&&by('b'+anchor)
  if(target&&target.getBoundingClientRect().top>=0&&target.getBoundingClientRect().top<innerHeight){
   const index=Array.prototype.indexOf.call(list,target)
   if(index>=0)lo=index
  }
 }
 lastBlock=+list[lo]?.dataset.i||0
 const b=blocks[lastBlock];if(!b)return
 const cp=by('current-page')
 if(cp&&cp.textContent!==String(b.p))cp.textContent=b.p
 let hl=null
 for(const a of $$('[data-heading]',outline)){if(by('b'+a.dataset.heading)?.getBoundingClientRect().top>edge)break;hl=a}
 $('.plate-guide',outline)?.highlight(lastBlock)
 const guide=$('.task-guide',outline)
 if(guide){
  let i=lo
  while(i>=0){
   const block=blocks[list[i].dataset.i]
   if(block?.exercise||block?.k==='exercise')break
   if(/^h[234]$/.test(block?.k)) {i=-1;break}
   i--
  }
  guide.highlight(i<0?-1:+list[i].dataset.i)
 }
 hl||=$('[data-heading]',outline)
 if(hl!==lastHead){
  lastHead?.classList.remove('now');lastHead?.removeAttribute('aria-current')
  hl?.classList.add('now');hl?.setAttribute('aria-current','location')
  lastHead=hl;followHeading(hl)
 }
 clearTimeout(clock);if(deferSave)clock=setTimeout(savePosition,400)
}
let frame=false
window.addEventListener('scroll',()=>{
 if(current&&ready&&previousY!==scrollY){
  previousY=scrollY
  if(!modal.open){progressPaused=false;positionDirty=true}
 }
 if(frame)return
 frame=true
 requestAnimationFrame(()=>{frame=false;sync()})
},{passive:true})
window.addEventListener('pagehide',savePosition)
document.addEventListener('visibilitychange',()=>{if(document.hidden)savePosition()})
window.addEventListener('hashchange',route)
// A link to the already-open URL can still take us many screens away.
// Traversing two entries with the same hash emits popstate alone.
window.addEventListener('popstate',event=>{
 const next=event.state?.readerVisit
 if(next&&next.hash===location.hash&&next.hash===visit?.hash&&next.key!==visit.key)route(event)
})


function popup(title,body,style=''){
 modal.className=style
 modal.setAttribute('aria-label',title)
 modal.innerHTML=`<div class="dialog-h"><h2>${safe(title)}</h2>${btn('close','cross','关闭')}</div><div class="dialog-b">${body}</div>`
 if(!modal.open)modal.showModal()
 else $('button[data-act=close]',modal)?.focus({preventScroll:true})
 $('.dialog-b',modal).scrollTop=0
}
// The bookmark list and the settings panel have independent toolbar triggers.
function readerPanel(tab,html){
 const settings=tab==='prefs',name=settings?'阅读设置':'书签与笔记'
 const updating=modal.open&&modal.classList.contains(settings?'settings':'bookmarks')
 const focus=updating?document.activeElement?.dataset.act:null
 const oldScroll=updating?$('.dialog-b',modal).scrollTop:0
 modal.className='reading-panel '+(settings?'settings book-type':'bookmarks')
 modal.setAttribute('aria-label',name)
 modal.innerHTML=`<div class="dialog-h"><h2>${name}</h2>
 ${btn('close','cross','关闭','','autofocus')}</div><div class="dialog-b" role="region" aria-label="${name}">${html}</div>`
 if(!modal.open)modal.showModal()
 if(updating||!modal.contains(document.activeElement)){
  const active=$$('button',modal).find(v=>v.dataset.act===focus&&!v.disabled)
  ;(active||$('.dialog-h button',modal)).focus({preventScroll:true})
 }
 $('.dialog-b',modal).scrollTop=oldScroll
}
function currentTextSize(){
 const flow=by('flow')
 return flow?Math.round(parseFloat(getComputedStyle(flow).fontSize)):opts.size-(innerWidth<768?1:0)
}
function showPrefs(){
 if(!current)return showMarks()
 if(!modal.open&&selectedBlock()!=null)captureSelection()
 const theme=window.readerTheme
 const row=(title,field,labels,values,value=opts[field])=>`<div class="pref book-row option-${field}"><span>${title}</span><div class="seg" role="group" aria-label="${title}">${labels.map((v,i)=>pick('set:'+field+':'+values[i],v,value===values[i])).join('')}</div></div>`
 const target=markTarget()
 const displaySize=currentTextSize()
 readerPanel('prefs',`<div class="pref book-row"><span>正文字号</span><div role="group" class="size-step" aria-label="正文字号">
 ${btn('size:-1','minus','减小字号','',opts.size<=14?'disabled':'')}<button class="size-value" data-act="size:default" aria-label="默认字号" title="恢复默认字号">${displaySize}</button>${btn('size:1','plus','增大字号','',opts.size>=27?'disabled':'')}</div></div>
 ${row('正文语言','mode',['中文','English','对照'],['zh','en','bi'])}
 ${row('字体','face',['衬线','无衬线'],['serif','sans'])}
 ${row('行距','leading',['紧凑','适中','标准','宽松'],[1.58,1.75,1.86,2.12])}
 ${row('栏宽','width',['窄','标准','宽'],['narrow','standard','broad'],theme?.custom?null:opts.width)}
 ${theme?.custom?'<p class="width-hint">正在使用自定布局，选择栏宽可切回正文布局。</p>':''}
 ${row('纸色','tone',['白昼','暖纸','深色'],['day','cream','dark'])}
 ${row('边注','margin',['展开','折叠'],[true,false])}
 ${theme?row('聚光灯','spotlight',['关闭','侧边','底色'],['off','aside','under'],theme.spotlight):''}
 <div class="tools-row"><button data-act="marks">${ic('mark',15)} 书签与笔记</button>
 ${target?`<button data-act="mark:${target.i}">${opts.marks[current.id+':'+target.i]?'编辑段落笔记':target.selected?'标记选中段落':'标记当前段落'}</button>`:''}</div>
 <div class="tools-row"><button data-act="reset">恢复默认</button><button data-act="about">版本与校对说明</button></div>
 <div class="tools-row book-actions">
 ${ready?`<button data-act="md">${ic('download',15)} 导出本节 Markdown</button><button data-act="print">打印本节</button>`:''}
 <a href="${staticURL(current,scrollY?lastBlock:null)}" title="无脚本单页，含完整小节和图表">无脚本版</a></div>`)
}
window.addEventListener('reader:theme',()=>{
 if(booted&&modal.open&&modal.classList.contains('settings'))showPrefs()
})
function about(){
 const bookCount=Object.keys(books).length
 const hasSup=Object.keys(doc).length>bookCount
 const leadScope=bookCount===1?(Object.values(books)[0].name+(hasSup?'及配套资料':'正文')):'三本教材及配套资料'
 popup('版本与校对说明',`<div class="about">
 <div class="tools-row"><a class="start" href="校对记录.html" target="_blank" rel="noopener">按章节或页码查校对记录 ${ic('go',15)}</a></div>
 <h3>中英对读</h3><p>${safe(leadScope)}均取自英文原版底本。中文为本次新译，未经出版社审定。选择“中英对照”可逐段阅读，同一图形和纯公式共用一份。配有两种语言的插图可直接切换图中文字。部分程序支持切换注释语言，书目条目和部分图内文字保留原貌。${shelf.originalPassages?`另有 ${shelf.originalPassages} 段仅呈现底本原文。`:''}</p>
 <p>${shelf.noRaw?'带源码的行内公式可点按复制 LaTeX。点按独立公式或插图可放大查看，表格上方也有放大入口。章末习题的答案链接只指向实际收录的解答。':'页码按 PDF 文件顺序计数。点击段落旁的数字可核对原页，点击图片可放大。章末习题的答案链接只指向实际收录的解答。'}</p>
 <h3>原页校注</h3><p>正文旁的校注说明底本疑误、图表差异和校订依据。可按条目定位到相应段落。</p>
 <details><summary>查看 ${shelf.annotations?.length||0} 条校注</summary><ol class="advice-list">${(shelf.annotations||[]).filter(([id])=>table.has(id)).map(([id,i,p,body])=>`<li><a href="${jump(id,i)}">${safe(books[family(table.get(id).k)].name)} · ${safe(table.get(id).t)} · PDF ${p}</a><div>${safe(body)}</div></li>`).join('')}</ol></details>
 <h3>Markdown 文稿</h3><p>两种语言的分节文件位于“书库 / 文稿”，可从“目录.md”进入。普通表格可以复制为 Markdown，含跨行、跨列或颜色标记的表格保留 HTML。设置面板还可以导出当前阅读模式的整节内容。</p>
 <h3>保存与备份</h3><p>书签、笔记与进度保存在当前浏览器。网页版和离线版的记录分开保存。更换浏览器或清除数据前，可在书签面板导出书签与笔记。离线使用时请将入口文件和“书库”文件夹一起保留。</p>
 <div class="hotkeys"><span><kbd>Ctrl K</kbd> 搜索</span><span><kbd>M</kbd> 标记当前段落</span><span><kbd>←</kbd> <kbd>→</kbd> 上下节</span><span><kbd>Esc</kbd> 关闭浮层</span></div>
 </div>`,'info-box')
}
const marked=(t,q)=>{if(!q)return safe(t);const i=t.toLocaleLowerCase().indexOf(q.toLocaleLowerCase());return i<0?safe(t):safe(t.slice(0,i))+'<mark>'+safe(t.slice(i,i+q.length))+'</mark>'+safe(t.slice(i+q.length))}
function search(){
 if(modal.open&&modal.matches('.search-dlg')){by('query').select();return}
 const en=opts.mode==='en',t=(zh,english)=>en?english:zh
 const groups=current?[['all',t('全书','Book')],['chapter',t('本章','Chapter')],['section',t('本节','Section')]]:[]
 const name=t('搜索全书','Search this book')
 modal.className='search-dlg'
 modal.setAttribute('aria-label',name)
 modal.innerHTML=`<div class="dialog-b">
 <div class="querybox">${ic('search')}<input type="search" id="query" aria-label="${name}" aria-controls="search-results" spellcheck="false" autocomplete="off" placeholder="${t('搜索关键词、题号、图号或表号','Search terms, exercises, figures or tables')}" autofocus>
 <button type="button" data-act="close">${t('关闭','Close')}</button></div>
 ${groups.length?`<div class="search-tabs" role="group" aria-label="${t('搜索范围','Scope')}">${groups.map(([id,title])=>`<button data-act="scope:${id}" aria-pressed="${id==='all'}" class="${id==='all'?'chosen':''}">${title}</button>`).join('')}</div>`:''}
 <div id="search-status" role="status"></div><div id="search-results" class="results" role="region" aria-label="${t('搜索结果','Search results')}"></div>
 <div class="search-hint">${t('↑ ↓ 切换　Enter 打开　Esc 关闭','↑ ↓ Navigate　Enter Open　Esc Close')}</div></div>`
 if(!modal.open)modal.showModal()
 const q=by('query'),area=by('search-results')
 q.dataset.scope='all';q.focus()
 q.oninput=q.oncompositionend=e=>{
  searchTask++;clearTimeout(q.timer);q.timer=null
  searchState(area,'loading')
  area.removeAttribute('data-ambiguous');area.replaceChildren();by('search-status').textContent=''
  if(!e.isComposing)q.timer=setTimeout(()=>{if(q.isConnected&&modal.open)runSearch()},120)
 }
 q.onkeydown=async e=>{
  if(e.isComposing||e.keyCode===229)return
  if(e.key==='Escape'){e.preventDefault();modal.close();return}
  if(!['Enter','ArrowDown'].includes(e.key))return
  e.preventDefault()
  if(q.timer||(!area.firstElementChild&&area.getAttribute('aria-busy')==='true')){
   const pending=runSearch(e.key==='Enter'),seq=searchTask
   if(!area.firstElementChild)await pending
   if(seq!==searchTask||!modal.open||!q.isConnected)return
  }
  if(area.hasAttribute('data-ambiguous')){$('a',area)?.focus();return}
  const link=$('a',area)
  if(e.key==='Enter')link?.click();else link?.focus()
 }
 area.onkeydown=e=>{
  if(e.key!=='ArrowDown'||e.isComposing)return
  const next=e.target.closest('.search-more')||e.target.closest('a')?.nextElementSibling
  if(next?.matches('.search-more')){
   e.preventDefault();e.stopPropagation();next.click()
  }
 }
 area.onclick=e=>{
  const link=e.target.closest('a.hit')
  if(!link||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey||e.defaultPrevented)return
  searchFlash(link.hash,link.dataset.number||searchFold(q.value.trim()).replace(/\s+/g,' '))
  if(!link.hasAttribute('data-alternate'))return
  const mobile=innerWidth<960
  toast(en?(mobile?'Chinese match. Open Aa to compare both languages.':'Chinese match. Choose 中英对照 to compare both languages.'):
   (mobile?'匹配在英文原文中。点 Aa，选择「对照」查看。':'匹配在英文原文中。选择「中英对照」查看。'))
 }
 runSearch()
}
function searchFold(value){
 return value.replace(/[！-～]/g,c=>String.fromCharCode(c.charCodeAt(0)-0xfee0)).toLowerCase()
}
function searchFlash(hash,phrase){
 const registry=window.CSS?.highlights
 if(!registry||!window.Highlight||!phrase)return
 const key='book-search-match',seq=searchTask
 const [,sid,row]=hash.split('/'),words=[...new Set(phrase.split(' '))]
 registry.delete(key)
 // The row receives .focus-row inside toBlock(). Its mutation runs before paint,
 // so long paragraphs never flash the top of the block before the matched line.
 const pending=new MutationObserver(check)
 const expiry=setTimeout(stop,5000)
 let frame=0
 function stop(){
  pending.disconnect();clearTimeout(expiry);cancelAnimationFrame(frame)
 }
 function check(){
  if(seq!==searchTask||location.hash!==hash||modal.open){stop();return}
  if(!ready||current?.id!==sid||visit?.hash!==hash){
   if(row==null){cancelAnimationFrame(frame);frame=requestAnimationFrame(check)}
   return
  }
  stop()
  const root=row==null?$('.titleblock',contents):by('b'+(blocks[row]?.merged??row))
  if(!root)return
  const nodes=document.createTreeWalker(root,NodeFilter.SHOW_TEXT)
  const highlight=new Highlight(),edge=readingEdge()
  let first,visible=false
  for(let node;node=nodes.nextNode();){
   const el=node.parentElement
   if(!el.closest('.cells,h1')||el.closest('button,svg,math,.katex,[aria-hidden=true]'))continue
   const value=searchFold(node.data)
   if(!el.getClientRects().length)continue
   for(const word of words){
    for(let at=value.indexOf(word);at>=0;at=value.indexOf(word,at+word.length)){
     if(at+word.length>node.length)continue
     const range=new Range()
     range.setStart(node,at);range.setEnd(node,at+word.length)
     const rect=range.getClientRects()[0]
     if(!rect?.width)continue
     highlight.add(range)
     if(!first||rect.top<first.top)first=rect
     if(rect.top>=edge-8&&rect.bottom<=innerHeight-8)visible=true
    }
   }
  }
  if(!highlight.size)return
  registry.set(key,highlight)
  if(!visible&&row!=null&&first.top>=innerHeight-48){
   window.scrollBy({top:first.top-edge-(innerHeight-edge)*.28,behavior:'instant'})
  }
  setTimeout(()=>{if(registry.get(key)===highlight)registry.delete(key)},5000)
 }
 pending.observe(contents,{subtree:true,attributes:true,attributeFilter:['class'],childList:true})
 // A section title (or a repeated visit) can have no row class change.
 frame=requestAnimationFrame(check)
}
function searchExcerpt(text,words,phrase,clip=true){
 const lower=searchFold(text),spans=[],windows=[]
 const exact=lower.indexOf(phrase)
 function add(lo,hi){
  windows.push([Math.max(0,lo-38),Math.min(text.length,hi+68)])
 }
 if(!clip)windows.push([0,text.length])
 else if(exact>=0)add(exact,exact+phrase.length)
 for(const word of words){
  let at=lower.indexOf(word)
  if(at<0)continue
  if(clip&&exact<0)add(at,at+word.length)
  while(at>=0){
   spans.push([at,at+word.length])
   at=lower.indexOf(word,at+word.length)
  }
 }
 if(!windows.length)return safe(text)
 const merge=list=>{
  const out=[]
  for(const range of list.sort((a,b)=>a[0]-b[0])){
   const prev=out.at(-1)
   if(prev&&prev[1]>=range[0])prev[1]=Math.max(prev[1],range[1])
   else out.push(range)
  }
  return out
 }
 const marks=merge(spans)
 // Never truncate a second occurrence halfway through its highlight.
 for(const window of windows)for(const [a,b] of marks){
  if(a<window[0]&&b>window[0])window[0]=a
  if(a<window[1]&&b>window[1])window[1]=b
 }
 let html='',end=0
 for(let [lo,hi] of merge(windows)){
  if(/[\uDC00-\uDFFF]/.test(text[lo]))lo--
  if(/[\uDC00-\uDFFF]/.test(text[hi]))hi++
  if(lo>end)html+='…'
  let pos=lo
  for(const [a,b] of marks){
   if(a>=hi)break
   if(b<=lo)continue
   const start=Math.max(a,lo),finish=Math.min(b,hi)
   html+=safe(text.slice(pos,start))+'<mark>'+safe(text.slice(start,finish))+'</mark>'
   pos=finish
  }
  html+=safe(text.slice(pos,hi));end=hi
 }
 return html+(end<text.length?'…':'')
}
function searchLink(hit,words,phrase){
 const {s,i,text,direct}=hit,en=opts.mode==='en'
 const render=(value,clip=false)=>searchExcerpt(value,words,phrase,clip)
 let body='',hint=false,tag=''
 if(direct){
  tag=en?'Direct match':'精确定位'
  if(text)body='<p>'+render(text)+'</p>'
 }else{
  const lines=text==null?[s.t,s.e]:text.split('\n')
  const preferred=en&&lines.length===2?1:0,other=1-preferred
  const matches=lines.map(line=>{const value=searchFold(line);return words.every(w=>value.includes(w))})
  hint=opts.mode!=='bi'&&!matches[preferred]
  const indices=matches[preferred]?[preferred]:matches[other]?[other]:[preferred,other]
  if(hint)tag=en?'Chinese match':'英文命中'
  for(const index of indices){
   if(text==null&&index===preferred)continue
   const attr=lines.length===2?' lang="'+(index?'en':'zh-Hans')+'"':''
   body+='<p'+attr+'>'+render(lines[index],text!=null)+'</p>'
  }
 }
 return `<a class="hit ${family(s.k)}" href="${jump(s.id,i)}"${hint?' data-alternate':''}${direct?' data-number="'+safe(direct[0])+'"':''}><span class="hit-origin">${safe(group(s))}${tag?' · '+tag:''}</span><strong>${render(label(s))}</strong>${body}</a>`
}
function searchState(area,state){
 area.dataset.searchState=state
 area.setAttribute('aria-busy',String(state==='loading'))
}
// Also used by documents.cjs so the local section matches the published index.
function searchRows(rows){
 const decoder=document.createElement('textarea')
 function rich(value=''){
  decoder.innerHTML=value
   .replace(/<span\b[^>]*data-tex="([^"]+)"[^>]*><\/span>/g,' $1 ')
   .replace(/<\/?(?:sup|sub|em|b|strong)>/g,'').replace(/<[^>]*>/g,' ')
  return decoder.value.trim().replace(/\s+/g,' ')
 }
 return rows.map(row=>[rich(row.z||row.e)+(row.tab?' '+rich(row.tab.z||row.tab.e):''),
  rich(row.e)+(row.tab?' '+rich(row.tab.e):'')].join('\n'))
}
const sectionSearchCache=new WeakMap()
function searchPage(area,status,items,words,phrase){
 const en=opts.mode==='en',step=36
 const more=document.createElement('button')
 more.type='button';more.className='search-more'
 let shown=0,summary='',retryButton
 function append(focus){
  const start=shown,total=items.length
  // Growing the result set must not displace an active link or a later page.
  if(shown<total){
   if(!more.isConnected)area.append(more)
   const batch=items.slice(start,focus?start+step:Math.max(step,shown))
   more.insertAdjacentHTML('beforebegin',batch.map(hit=>searchLink(hit,hit.direct||words,hit.direct?.[0]||phrase)).join(''))
   shown+=batch.length
  }
  status.textContent=summary+(total>step?' · '+(en?'Showing ':'已显示 ')+shown+' / '+total:'')
  if(retryButton)status.append(retryButton)
  if(shown===total)more.remove()
  else more.textContent=en?'Show more ('+(total-shown)+' remaining)':'加载更多（剩余 '+(total-shown)+' 条）'
  if(focus){
   const next=area.children[start]
   next.focus({preventScroll:true});next.scrollIntoView({block:'nearest'})
  }
 }
 more.onclick=()=>append(true)
 return (state,message,retry)=>{
  summary=message
  retryButton=null
  if(retry){
   retryButton=document.createElement('button')
   retryButton.type='button';retryButton.className='pick'
   retryButton.textContent=en?'Retry':'重试'
   retryButton.onclick=retry
  }
  append(false)
  if(!items.length&&state==='ready')area.innerHTML='<p class="empty">'+(en?'No matches found.':'没有找到匹配内容。')+'</p>'
  searchState(area,state)
 }
}
async function runSearch(activate=false){
 const seq=++searchTask,q=by('query')
 if(!q||!modal.open)return
 clearTimeout(q.timer);q.timer=null
 const scope=q.dataset.scope,raw=q.value.trim(),phrase=searchFold(raw).replace(/\s+/g,' ')
 const area=by('search-results'),status=by('search-status'),en=opts.mode==='en'
 const keys=Object.keys(books)
 const inside=s=>!!s&&(scope==='all'||!current||(scope==='chapter'?s.g===current.g&&s.k===current.k:s.id===current.id))
 const stale=()=>seq!==searchTask||!modal.open||!q.isConnected
 area.replaceChildren();area.scrollTop=0
 if(!phrase){
  searchState(area,'idle')
  const examples=en?['truth table','Exercise 1.1-2','Answer A.1-1','§3.1.2','Figure 1.2-1']:['真值表','习题 1.1-2','答案 A.1-1','§3.1.2','图 1.2-1']
  status.innerHTML=scope==='all'?`<div class="suggest">${en?'Try':'试试'}${examples.map(v=>`<button type="button" data-act="example:${safe(v)}">${safe(v)}</button>`).join('')}</div>`:safe(scope==='chapter'?group(current):label(current))
  return
 }
 const words=[...new Set(phrase.split(' '))]
 const items=[],titles=[],local=[],pinned=new Set()
 const render=searchPage(area,status,items,words,phrase)
 area.removeAttribute('data-ambiguous')
 const target=lookupNumber(raw)
 const question=numberQuery(raw)
 function pin(id,i,text,number){
  const s=table.get(id),hash=jump(id,i)
  if(!inside(s)||pinned.has(hash))return
  pinned.add(hash)
  items.push({s,i,text,direct:[number||phrase]})
 }
 if(target){
  const [id,i,zh,english]=target
  pin(id,i,i==null?'':(en?english:zh)||english,phrase.replace(/[^a-z0-9.-]/g,'').replace(/^-?\./,''))
 }
 let note=''
 if(question.sid||current&&/^\d+$/.test(question.id)){
  let tasks=[]
  try{tasks=await findQuestions(question,current)}catch{/* The text index remains usable. */}
  if(stale())return
  const distinct=tasks.filter(task=>inside(task.s))
  if(distinct.length>1||distinct.length&&target){
   area.dataset.ambiguous=''
   note=en?'Several possible numbers, choose a match':'编号有多种含义，请选择对应条目'
  }
  for(const task of tasks){
   const list=taskLinks(task)
   if(question.want==='answer'){
    if(list.length>1)list.reverse()
    else if(inside(task.s)){note=en?'No solution for this exercise':'本题未收录解答';area.dataset.ambiguous=''}
   }
   for(const [name,id,i] of list){
    const tag=en?(name==='原题'?'Exercise':'Solution'):name
    const desc=id===task.s.id&&i===task.i?plain((en?task.b.e:task.b.z)||task.b.e).slice(0,108):label(task.s)
    pin(id,i,tag+' '+task.n+' · '+desc,task.n)
   }
  }
 }
 if(activate&&pinned.size&&!note){
  render('ready',en?pinned.size+' direct matches':'精确定位 '+pinned.size+' 条');return
 }
 function collect(list,s,i,text){
  const lower=searchFold(text??(s.t+'\n'+s.e)),exact=lower.includes(phrase)
  if(!exact&&!words.every(w=>lower.includes(w)))return
  if(pinned.has(jump(s.id,i)))return
  list.push({s,i,text,exact})
 }
 for(const s of routes)if(inside(s)&&keys.includes(family(s.k)))collect(titles,s,null,null)
 const section=current&&blocks.length===current.n?current:null
 if(section){
  if(!sectionSearchCache.has(blocks))sectionSearchCache.set(blocks,searchRows(blocks))
  sectionSearchCache.get(blocks).forEach((text,i)=>collect(local,section,i,text))
 }
 // Apply the same ranking with a warm or cold cache. Never reorder visible hits.
 function add(hits){
  items.push(...hits.filter(h=>h.exact),...hits.filter(h=>!h.exact))
 }
 add([...titles,...local])
 function show(state){
  const parts=note?[note]:[],body=items.length-titles.length-pinned.size
  if(pinned.size)parts.push(en?pinned.size+' direct matches':'精确定位 '+pinned.size+' 条')
  if(titles.length)parts.push(en?titles.length+(titles.length===1?' title':' titles'):titles.length+' 个标题')
  if(body)parts.push(en?body+(body===1?' paragraph':' paragraphs'):body+' 段正文')
  if(words.length>1){
   const exact=items.filter(h=>h.exact).length
   if(exact&&exact<titles.length+body)parts.push(en?exact+' with exact phrase':exact+' 条连续匹配')
  }
  if(state==='loading')parts.push(en?'Loading full text…':'正在加载全文索引…')
  if(state==='error')parts.push(en?'Could not load the text index.':'全文索引加载失败。')
  render(state,parts.join(' · '),state==='error'?()=>{q.focus();complete()}:null)
 }
 if(scope==='section'&&section){show('ready');return}
 async function complete(){
  const body=[]
  try{
   const missing=keys.filter(k=>!Array.isArray(indexCache[k]))
   if(missing.length){
    show('loading')
    await Promise.all(missing.map(k=>loadFile('search/'+k)))
    if(stale())return
   }
   for(const k of keys){
    for(const [id,texts] of indexCache[k]){
     const s=table.get(id)
     if(s!==section&&inside(s))texts.forEach((text,i)=>collect(body,s,i,text))
    }
   }
  }catch(e){
   if(!stale())show('error')
   return
  }
  add(body)
  show('ready')
 }
 return complete()
}
function showMarks(){
 const marks=Object.values(opts.marks).sort((a,b)=>b.updated-a.updated)
 const active=markTarget()
 const choices=active?`<div class="mark-choices"><p>${safe(active.heading)}</p>
 <button data-act="mark:${active.h}">${opts.marks[current.id+':'+active.h]?'编辑小节书签':'标记本节'}</button>
 <button data-act="mark:${active.i}">${opts.marks[current.id+':'+active.i]?'编辑段落笔记':active.selected?'标记选中段落':'标记当前段落'}</button>
 </div>`:''
 const last=opts.last&&table.get(opts.last.sid)
 const progress=last?`<div class="reading-progress"><a data-resume href="${jump(last.id,opts.last.i)}" title="继续阅读">上次读到 · ${safe(label(last))}</a>${clearButton()}</div>`:''
 const caution=notes.temporary?'部分更改只在本页有效。请在关闭前导出书签。':notes.unreadable?'无法读取部分本地记录。请检查浏览器存储权限。':''
 const notice=caution?`<p class="record-warning" role="status">${caution}</p>`:''
 const html=`${choices}${notice}${progress}<div class="mark-list">${marks.map(m=>{
  const slot=(m.section?'s':'')+m.i
  const desc=[m.section?'小节':'段落',m.label].filter(Boolean).join(' · ')
  const url=jump(m.sid,m.i)
  return `<div><a class="hit" href="${url}"><span class="hit-origin">${safe(label(table.get(m.sid)))}</span><strong>${safe(desc)}</strong>${m.note?`<p>${safe(m.note)}</p>`:''}</a>
  ${btn('delete:'+m.sid+':'+slot,'cross','移除书签')}</div>`
 }).join('')||'<p class="empty">在正文按 M 标记当前段落，也可以先选中文字。</p>'}</div>
 <div class="tools-row"><button data-act="backup">${ic('download',15)} 导出书签</button><button data-act="import">导入书签</button><input id="marksfile" type="file" accept=".json" hidden></div>`
 if(current&&ready)readerPanel('marks',html)
 else popup('书签与笔记',html,'bookmarks')
 by('marksfile').onchange=async e=>{
  const file=e.target.files[0]
  if(!file)return
  if(file.size>8e6)return toast('文件过大')
  try{
   const list=JSON.parse(await file.text())
   if(!Array.isArray(list))throw Error()
   const {count,skipped}=notes.merge(list)
   updatePins()
   showMarks()
   toast('已导入 '+count+' 条书签'+(skipped?'，跳过 '+skipped+' 条':'')+(notes.temporary?'。仅本页有效，请导出备份':''))
  }catch{toast('无法读取书签备份')}
 }
}
let selectedMemo=null,draft=null
function selectedBlock(){
 const selection=window.getSelection()
 if(!selection||selection.isCollapsed)return
 const node=selection.anchorNode
 const el=(node instanceof Element?node:node?.parentElement)?.closest('#flow .row')
 if(el&&el.isConnected)return Number(el.dataset.i)
}
function captureSelection(){
 const i=selectedBlock()
 selectedMemo=current&&i!=null?{sid:current.id,i}:null
}
document.addEventListener('pointerdown',e=>{
 if(!booted)return
 if(e.target.closest('[data-act="prefs"],[data-act="marks"]')&&!modal.open)captureSelection()
 else if(!modal.open)selectedMemo=null
},true)
function markTarget(){
 if(!current||!ready||!blocks.length)return
 const pick=selectedMemo?.sid===current.id?selectedMemo.i:selectedBlock()
 const i=blocks[pick]?pick:lastBlock
 let node=by('b'+i)
 while(node&&!node.matches('.k-h2,.k-h3,.k-h4'))node=node.previousElementSibling
 const h=node?Number(node.dataset.i):0
 return {i,h:'s'+h,selected:i===pick,heading:node?taskName(blocks[h],h):label(current)}
}
function slotInfo(slot){
 const section=String(slot).startsWith('s')
 const i=Number(section?slot.slice(1):slot),target=blocks[i]?.merged??i,b=blocks[target]
 if(!current||!b||!ready)return
 const previous=i!==target&&opts.marks[current.id+':'+slot]?.label
 const excerpt=previous||(section?(/^h[234]$/.test(b.k)?taskName(b,target):label(current)):
  (text((opts.mode==='en'&&b.e)||b.z||b.e)||b.a||'原书插图').slice(0,99))
 return {sid:current.id,i,...(section?{section:true}:{}),label:excerpt}
}
function showMark(slot){
 const info=slotInfo(slot)
 if(!info)return
 const key=notes.locate(info),old=opts.marks[key]
 draft={key,info,old}
 popup(old?'编辑笔记':'添加书签',`<div class="clip">${info.section?'小节':'段落'} · ${safe(label(current))} · PDF ${blocks[info.i].p}</div><p class="quote-note">${safe(info.label)}</p>
 <textarea maxlength="4000" id="memo" aria-label="笔记" placeholder="写下笔记（可选）">${safe(old?.note||'')}</textarea>
 <p id="draft-warning" class="record-warning" role="status" hidden></p>
 <div class="tools-row"><button data-act="${old?'remove:'+slot:'close'}">${old?'移除书签':'取消'}</button><button class="primary" data-act="store:${slot}">保存书签</button></div>`,'note-box')
 by('memo').focus()
}
function changedDraft(){
 const warning=by('draft-warning')
 if(!warning||!draft)return
 const live=opts.marks[draft.key]
 warning.textContent=live?'另一页已更改这条书签。最新笔记为「'+(live.note||'无笔记')+'」。请合并后再保存。':'另一页已移除这条书签。保存可重新添加。'
 warning.hidden=false
}
function saveMark(slot){
 if(!draft||draft.key!==current.id+':'+slot||!by('memo'))return
 const note=by('memo').value.trim()
 const mark={...draft.info,updated:Date.now(),note}
 let status=notes.edit(draft.key,mark,draft.old)
 if(status==='conflict'){
  changedDraft()
  if(!confirm('其他页面已更改这条书签。要用当前笔记覆盖最新记录吗？取消可保留草稿并查看最新内容。'))return
  status=notes.edit(draft.key,mark,draft.old,true)
 }
 modal.close()
 updatePins()
 toast(status==='ok'?'书签已保存':'浏览器无法保存，书签仅本页有效。请在关闭前导出')
}
function deleteMark(op,x,y){
 const key=op==='delete'?x+':'+y:current.id+':'+x
 const old=op==='delete'?opts.marks[key]:draft?.old
 if(old?.note&&!confirm('移除此书签和笔记？'))return
 const status=notes.edit(key,null,old)
 if(status==='conflict'){
  if(op==='delete')showMarks()
  else changedDraft()
  toast('其他页面刚修改了这条书签，未移除')
  return
 }
 updatePins()
 if(op==='delete')showMarks()
 else modal.close()
 if(status==='temporary')toast('浏览器无法保存，移除仅在本页有效')
}
// A merged paragraph may already have its own note. Keep each original
// key editable, even when several old paragraphs share one visible row.
function inlineNotes(s,i,aliases=[]){
 const buttons=[]
 for(const n of [i,...aliases]){
  for(const prefix of ['', 's']){
   const slot=prefix+n,mark=opts.marks[s.id+':'+slot]
   if(!mark||(!mark.note&&!mark.section&&i===n))continue
   const title=prefix?'小节书签':i!==n?'段落 '+(n+1)+' 的书签':''
   buttons.push(`<button class="note-line" data-act="mark:${slot}">${ic('mark',13)}${title}${title&&mark.note?' · ':''}${safe(mark.note)}</button>`)
  }
 }
 return buttons.join('')
}
function updatePins(){
 if(!current||!ready||!by('flow'))return
 const anchor=by('b'+lastBlock),before=anchor?.getBoundingClientRect().top
 for(const row of by('flow').children){
  const i=+row.dataset.i
  const saved=!!opts.marks[current.id+':'+i]
  const pin=$('.pin',row)
  if(!pin)continue
  pin.classList.toggle('saved',saved)
  row.classList.toggle('marked',saved)
  pin.title=saved?'查看书签或笔记':'添加书签或笔记'
  pin.setAttribute('aria-label',pin.title)
  for(const prev of $$(':scope > .note-line',row))prev.remove()
  const aliases=row.firstElementChild?.classList.contains('block-anchor')?
   $$(':scope > .block-anchor',row).map(a=>Number(a.dataset.i)):[]
  const html=inlineNotes(current,i,aliases)
  if(html)row.insertAdjacentHTML('beforeend',html)
 }
 if(before!==undefined&&scrollY>0)window.scrollBy({top:anchor.getBoundingClientRect().top-before,behavior:'instant'})
}

function clearButton(){
 return '<button data-act="clear-progress" class="clear-progress" title="清除上次阅读进度，保留书签与笔记">清除进度</button>'
}
function homeProgress(){
 const spot=opts.recent.dm||opts.spots.dm
 const section=spot&&table.get(spot.sid)
 return section?`<a class="last-read" data-resume href="${jump(section.id,spot.i)}">上次读到 · ${parts[bucket(section.d)][0]} · ${safe(section.t)}</a>${clearButton()}`:''
}
function refreshProgress(){
 if(current||!ready)return
 const slot=$('.home-progress',contents)
 if(slot)slot.innerHTML=homeProgress()
 const target=$('.folio-actions .start, .intro-actions .start',contents)
 if(target){
  const vol=target.closest('[data-volume]')?.dataset.volume
  const spot=vol?opts.spots[vol]:opts.recent.dm||opts.spots.dm
  const has=!!(spot&&table.has(spot.sid))
  target.href=has?jump(spot.sid,spot.i):jump(vol==='guide'?sections.guide[0].id:books.dm.first)
  target.toggleAttribute('data-resume',has)
  target.innerHTML=(has?'继续阅读':'开始阅读')+' '+ic('go',16)
 }
 const guide=$('.folio-extras [data-volume="guide"]',contents)
 if(guide){
  const spot=opts.spots.guide,s=spot&&table.get(spot.sid)
  const item=document.createElement(s?'a':'span')
  item.textContent=s?'续读 · '+s.t:sections.guide.length+' 项'
  if(s){item.href=jump(s.id,spot.i);item.dataset.resume='';item.title=s.t}
  guide.lastElementChild.replaceWith(item)
 }
 const refs=$('.guide-refs',contents)
 if(refs){
  $('[data-resume]',refs)?.remove()
  const spot=opts.spots.dm,s=spot&&table.get(spot.sid)
  if(s&&opts.recent.dm&&opts.recent.dm.sid!==s.id){
   refs.insertAdjacentHTML('beforeend',`<a data-resume href="${jump(s.id,spot.i)}" title="${safe(s.t)}">续读教材 ${ic('go',14)}</a>`)
  }
 }
}
function clearProgress(){
 if(!confirm('清除这本书的续读位置？书签和笔记将保留。'))return
 clearTimeout(clock)
 progressPaused=true;positionDirty=false
 delete opts.spots.dm;delete opts.spots.guide;delete opts.recent.dm
 opts.last=null
 const ok=save(true)
 if(current)navPanel(current)
 refreshProgress()
 if(modal.open&&modal.classList.contains('bookmarks'))showMarks()
 toast(ok?'阅读进度已清除，书签和笔记已保留':'浏览器无法保存，仅在本页清除')
}
function externalChange(kind,detail){
 if(kind==='paper'){
  opts.lightTone=detail
  if(opts.tone!=='dark')opts.tone=detail
  document.documentElement.dataset.tone=opts.tone
  if(booted&&modal.open&&modal.classList.contains('book-type'))showPrefs()
  return
 }
 if(!booted)return
 if(kind==='progress'){
  if(!detail.last&&opts.last){progressPaused=true;positionDirty=false}
  const same=detail.last?.sid===opts.last?.sid&&detail.last?.i===opts.last?.i
  Object.assign(opts,detail)
  if(current){
   for(const [i,a] of $$('.bookswitch a',toc).entries()){
    const vol=sub.dm[i],spot=opts.spots[vol]
    a.href=jump(spot?.sid||sections[vol][0].id,spot?.i)
   }
  }
  if(same)return
  refreshProgress()
 }else{
  updatePins()
  if(modal?.open&&by('memo')&&draft&&!notes.same(opts.marks[draft.key],draft.old))changedDraft()
  if(modal?.open&&modal.classList.contains('book-type'))showPrefs()
 }
 if(modal?.open&&modal.classList.contains('bookmarks'))showMarks()
}

function refreshRows(){
 if(!current||!ready)return
 const pos=lastBlock,el=by('b'+pos),before=el?.getBoundingClientRect().top
 contents.innerHTML=sectionHTML(current,blocks);prepFlow()
 if(before!==undefined)window.scrollBy(0,by('b'+pos).getBoundingClientRect().top-before)
}
function download(name,value,type){
 const a=document.createElement('a'),url=URL.createObjectURL(new Blob([value],{type}))
 a.href=url;a.download=name;a.click();setTimeout(()=>URL.revokeObjectURL(url),2000)
}
function source(d,p,reason='',trace=''){
 if(shelf.noRaw){
  const n=Number(p)
  const entries=routes.filter(s=>s.d===Number(d)&&s.p<=n&&n<=(s.z||s.p))
  const links=entries.map(s=>`<a href="${jump(s.id)}">${safe(label(s))}</a>`).join('')
  popup('原书页码',`<div class="about"><p>此阅读版未附原书扫描页。${Number.isInteger(n)?'原版第 '+n+' 页可作查阅标记。':''}</p>${links?'<div class="tools-row">'+links+'</div>':''}</div>`)
  return
 }
 d=Number(d);p=Math.max(1,Math.min(doc[d].pages,Number(p)||1))
 if(!Number.isInteger(p))p=Math.floor(p)
 const pages=doc[d].pages
 if(d!==26||!/^\d+-\d+$/.test(trace)||parseInt(trace)!==p||!shelf.regions?.[trace])trace=''
 media.dataset.trace=trace
 if(trace)reason=(reason?reason+' ':'')+'标框示出原件中相应的位置。'
 if(location.hash.startsWith('#source/'))history.replaceState(null,'','#source/'+d+'/'+p+(trace?'/'+trace:''))
 const file=`书库/original/${d}.pdf#page=${p}`
 media.className='source';media.dataset.doc=d;media.dataset.page=p
 if(shelf.noRaw){
  popup('校补与原件说明',`<div class="about"><p><b>${safe(doc[d].title)}</b> · 第 ${p} / ${pages} 页</p>${reason?`<p>${safe(reason)}</p>`:'<p>网页阅读版已完整呈现正文、公式、表格与插图，未随仓附带原始 PDF 扫描原页。</p>'}</div>`,'info-box')
  return
 }
 media.innerHTML=`<div class="media-head"><span class="headline">${safe(doc[d].title)}</span>
 <div class="mini-nav">${btn('prev-page','left','上一页','',p===1?'disabled':'')}<label><input type="number" id="pageno" min="1" max="${pages}" value="${p}" aria-label="原书页码"> / ${pages}</label>${btn('next-page','right','下一页','',p===pages?'disabled':'')}</div>
 <div class="push"></div>${btn('zoom:-1','minus','缩小')}${btn('fit','expand','适应窗口或实际尺寸')}${btn('zoom:1','plus','放大')}
 <a class="pdf-open" href="${file}" target="_blank" rel="noopener">${ic('file',15)} PDF</a>${btn('hide-media','cross','关闭')}</div>
 ${reason?`<div class="evidence">${safe(reason)}</div>`:''}
 <div class="media-body"><img id="viewer-img" draggable="false" src="书库/pages/${d}/${p}.webp" alt="原书 PDF 第 ${p} 页"></div>`
 if(!media.open)media.showModal()
 by('pageno').onkeydown=e=>{if(e.key==='Enter'){e.preventDefault();source(d,e.target.value)}}
 by('pageno').onchange=e=>{if(+e.target.value!==p)source(d,e.target.value)}
 installZoom(true)
}
// Build the enlarged view from the currently displayed language and keep
// the original, including its table structure and scroll position, in place.
function openDetail(source){
 const math=source.hasAttribute('data-tex')
 media.className='reader-detail'
 media.dataset.trace=''
 media.move=null
 media.setAttribute('aria-description','加减键缩放，方向键移动，0 或 W 适宽，D 查看细节，Esc 关闭')
 media.setAttribute('aria-label',math?'公式查看器':'表格查看器')
 media.innerHTML=`<div class="media-head">
  <strong>${math?'公式':'表格'}</strong><div class="push"></div>
  ${math?'<button type="button" class="detail-copy" aria-live="polite">复制 LaTeX</button>':''}
  ${mediaControls(false)}</div>
  <div class="detail-viewport" tabindex="0" aria-label="${math?'公式':'表格'}阅读区"><div class="detail-paper"></div></div>`
 const pane=$('.detail-viewport',media),paper=$('.detail-paper',pane)
 const baseSize=Math.max(16,opts.size)
 if(math){
  const wrapper=document.createElement('div')
  wrapper.className='detail-math'
  wrapper.dataset.tex=source.dataset.tex
  wrapper.dataset.display='1'
  paper.append(wrapper);renderTypography(paper)
  const evidence=shelf.gaps?.[source.dataset.gap]
  if(evidence){
   const box=document.createElement('div')
   box.className='math-source'
   box.textContent='校补依据 · '+evidence[1]
   media.append(box)
  }
  const button=$('.detail-copy',media)
  let notice
  button.onclick=async()=>{
   if(!await copyText(source.dataset.tex)||!button.isConnected)return
   clearTimeout(notice)
   button.textContent='已复制'
   notice=setTimeout(()=>{button.textContent='复制 LaTeX'},1800)
  }
  wrapper.onclick=()=>{if(window.getSelection()?.isCollapsed)button.click()}
  wrapper.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();button.click()}}
 }else{
  const cells=$$('.table-view',source).filter(el=>el.clientWidth)
  for(const cell of cells){
   const copy=window.bookTables?.fullCopy(cell)||cell.cloneNode(true)
   copy.removeAttribute('tabindex')
   for(const node of $$('[id]',copy))node.removeAttribute('id')
   for(const node of $$('table',copy)){delete node.dataset.fit;delete node.dataset.records;node.style.removeProperty('--table-font')}
   for(const node of $$('[data-tex]',copy)){
    node.removeAttribute('tabindex');node.removeAttribute('role');node.removeAttribute('title')
    node.removeAttribute('aria-label')
   }
   paper.append(copy)
  }
  const tables=$$('table',paper),grid=tables[0]
  // A single, rectangular header maps unambiguously to a row-by-row view.
  // Keep diagrams, grouped headers and merged cells in their native layout.
  if(tables.length===1&&grid.parentElement.matches('.table-view')&&
    grid.tHead?.rows.length===1&&grid.tBodies.length===1&&!grid.tFoot&&
    !grid.querySelector('img,svg,[colspan],[rowspan]')&&
    [...grid.tHead.rows[0].cells].every(c=>c.tagName==='TH'&&c.textContent.trim())&&
    [...grid.rows].every(row=>row.cells.length===grid.rows[0].cells.length)){
   const switcher=document.createElement('button')
   switcher.className='detail-fit'
   switcher.textContent='逐行'
   switcher.setAttribute('aria-pressed','false')
   $('.push',media).after(switcher)
   switcher.onclick=()=>{
    const on=!grid.hidden
    if(on){
     const stack=document.createElement('div')
     stack.className='table-records'
     if(grid.caption)stack.append(grid.caption.cloneNode(true))
     for(const row of grid.tBodies[0].rows){
      const record=document.createElement('dl')
      for(const cell of row.cells){
       const term=document.createElement('dt'),value=document.createElement('dd')
       for(const child of grid.rows[0].cells[cell.cellIndex].childNodes)term.append(child.cloneNode(true))
       for(const child of cell.childNodes)value.append(child.cloneNode(true))
       record.append(term,value)
      }
      stack.append(record)
     }
     grid.after(stack)
    }else $('.table-records',paper)?.remove()
    grid.hidden=on
    switcher.textContent=on?'原表':'逐行'
    switcher.setAttribute('aria-pressed',String(on))
    fit(true)
   }
  }
 }
 paper.style.fontSize=baseSize+'px'
 media.showModal()
 let scale=1,fitted=true
 const controls=scaleControls(.2,5)
 function size(value){
  scale=value
  paper.style.zoom=value
  controls(value)
 }
 function fit(initial=false){
  if(!media.open||!paper.isConnected)return
  const stack=$('.table-records',paper)
  if(stack)stack.style.width=Math.max(160,Math.min(740,pane.clientWidth-2*baseSize-36))+'px'
  fitted=true
  paper.style.zoom=1
  const width=Math.max(1,paper.getBoundingClientRect().width)
  const target=Math.min(math?1.75:1,Math.max(1,pane.clientWidth-34)/width)
  // A restored multi-panel table can be several screens wide. Keep it
  // legible on entry. The explicit width command still fits every column.
  if(initial&&!math&&target<.72){
   fitted=false;size(1);pane.scrollTo(0,0);return
  }
  size(target)
  // A vertical scrollbar can appear after the final round of font layout.
  if(pane.scrollWidth>pane.clientWidth+1)size(scale*Math.max(1,pane.clientWidth-36)/paper.getBoundingClientRect().width)
  pane.scrollTo(0,0)
 }
 function zoom(factor,point){
  const value=Math.min(5,Math.max(Math.min(.2,scale),scale*factor))
  if(value===scale)return
  fitted=false
  followPoint(pane,paper,()=>size(value),point)
 }
 media.zoom={change:dir=>dir?zoom(dir>0?1.25:.8):fit(),wide:fit,detail:()=>zoom(Math.max(1.5,1.75/scale))}
 media.refit=()=>{if(fitted)fit()}
 pane.onwheel=e=>{if(e.ctrlKey){e.preventDefault();zoom(wheelScale(e),e)}}
 fit(true)
 document.fonts.ready.then(()=>{if(fitted)fit()})
 pane.focus({preventScroll:true})
}
function mediaControls(plate){
 return `<div class="media-zoom">
 ${btn('zoom:-1','minus','缩小','','aria-keyshortcuts="-"')}<output aria-label="缩放比例"></output>${btn('zoom:1','plus','放大','','aria-keyshortcuts="+"')}
 <button type="button" data-act="fit" class="detail-fit" title="${plate?'查看全图 (0)':'适合宽度 (0 / W)'}">${plate?'全图':'适宽'}</button>
 ${plate?'<button type="button" class="detail-fit media-width" title="适合宽度 (W)">适宽</button><button type="button" class="detail-fit media-detail" title="查看细节 (D)，也可在图中双击">细节</button>':''}
 ${btn('hide-media','cross','关闭','','aria-keyshortcuts="Escape"')}</div>`
}
function scaleControls(min,max){
 const out=$('output',media),minus=$('[data-act="zoom:-1"]',media),plus=$('[data-act="zoom:1"]',media)
 return value=>{
  if(out)out.value=Math.round(value*100)+'%'
  minus.disabled=value<=min+.0001
  plus.disabled=value>=max-.0001
 }
}
// Anchor to the rendered content, including its auto margins when it is smaller
// than the pane. A double click moves the chosen point to the centre.
function followPoint(pane,item,resize,from,to=from){
 const box=pane.getBoundingClientRect()
 const centre={clientX:box.left+pane.clientWidth/2,clientY:box.top+pane.clientHeight/2}
 from=from||centre;to=to||centre
 const before=item.getBoundingClientRect()
 const x=(from.clientX-before.left)/Math.max(before.width,1),y=(from.clientY-before.top)/Math.max(before.height,1)
 resize()
 const after=item.getBoundingClientRect()
 pane.scrollBy(after.left+after.width*x-to.clientX,after.top+after.height*y-to.clientY)
}
function wheelScale(e){
 const delta=e.deltaY*(e.deltaMode?16:1)
 return Math.exp(-Math.max(-250,Math.min(250,delta))/500)
}
function plateSource(img){
 // Immediately after a language swap the new <img> may not have selected
 // its source yet. Our stacked plates declare one URL per media query.
 const sources=img.closest('picture')?.querySelectorAll('source[media][srcset]')||[]
 for(const source of sources){
  if(matchMedia(source.media).matches&&/^[^,\s]+$/.test(source.srcset))return source.srcset
 }
 return img.currentSrc||img.src
}
function largeImage(t){
 media.dataset.trace=''
 media.className='lightbox';media.dataset.doc='';media.dataset.page=t.closest('.row')?.dataset.p||''
 const src=plateSource(t)
 const controls=t.closest('figure.cell')?.previousElementSibling
 const language=controls?.matches('.figure-language')?controls.cloneNode(true):null
 const alt=t.getAttribute('alt')||'插图'
 const figures=$$('#flow .k-figure img').filter(el=>el.getClientRects().length)
 const pos=figures.indexOf(t)
 const gallery=pos>=0&&figures.length>1
 media.move=gallery?step=>{if(figures[pos+step])largeImage(figures[pos+step])}:null
 media.setAttribute('aria-label',alt)
 media.setAttribute('aria-description','加减键缩放，0 查看全图，W 适宽，D 或双击查看细节。全图时左右键切图，放大后方向键移动，Esc 关闭。')
 media.innerHTML=`<div class="media-head"><div class="plate-tools">
 ${gallery?`${btn('image:-1','left','上一幅','',pos?'':'disabled')}<small aria-live="polite">${pos+1} / ${figures.length}</small>${btn('image:1','right','下一幅','',pos===figures.length-1?'disabled':'')}`:''}
 ${shelf.noRaw?'':btn('source-img','file','核对原页')}</div>${mediaControls(true)}</div>
 <div class="media-body"><img id="viewer-img" draggable="false" alt="${safe(alt)}"><span role="alert" hidden>插图加载失败</span></div>
 <p class="plate-caption" aria-live="polite">${safe(alt)}</p>`
 if(language)$('.plate-tools',media).prepend(language)
 if(!media.open){
  // A language switch replaces the original img. Keep the figure as a
  // stable fallback when the browser can no longer restore focus itself.
  const origin=t.closest('figure.cell')
  media.addEventListener('close',()=>{
   if(!media.open&&document.activeElement===document.body&&origin?.isConnected)
    $('img',origin)?.focus({preventScroll:true})
  },{once:true})
  media.showModal()
 }
 installZoom(false)
 by('viewer-img').classList.toggle('paper',t.classList.contains('paper'))
 by('viewer-img').classList.toggle('adaptive',t.classList.contains('adaptive'))
 by('viewer-img').src=src
 $('[data-act="hide-media"]',media).focus({preventScroll:true})
}
function locateGap(focus=false){
 const trace=media.dataset.trace,point=trace&&shelf.regions?.[trace],img=by('viewer-img')
 if(!point||!img||!img.naturalWidth||!media.open)return
 const wrap=img.parentElement,[x,y,end,kind]=point
 let mark=by('spot-on-page')
 if(!mark){
  mark=document.createElement('div');mark.id='spot-on-page'
  mark.setAttribute('aria-hidden','true')
  wrap.appendChild(mark)
 }
 const sx=img.offsetWidth/612,sy=img.offsetHeight/792
 const left=img.offsetLeft+(x-2.2)*sx,top=img.offsetTop+(y-13.6)*sy
 const width=Math.max((end-x+4.4)*sx,5),height=Math.max(18.8*sy,5)
 mark.classList.toggle('verified',!!shelf.gaps[trace])
 Object.assign(mark.style,{left:left+'px',top:top+'px',width:width+'px',height:height+'px'})
 if(focus)wrap.scrollTo(left+width/2-wrap.clientWidth/2,top+height/2-wrap.clientHeight/2)
}
function installZoom(isPage){
 const img=by('viewer-img'),pane=img.parentElement
 const widthButton=$('.media-width',media),detailButton=$('.media-detail',media),error=$('[role="alert"]',pane)
 const controls=scaleControls(.5,16)
 let full=0,wide=1,scale=1,mode=isPage?'page':'full',saved
 if(isPage){
  media.move=null
  media.setAttribute('aria-label','原书页')
  media.removeAttribute('aria-description')
 }
 function place(value){
  scale=Math.max(.5,Math.min(Math.max(16,wide),value))
  img.style.width=full*scale+'px'
  pane.classList.toggle('movable',scale>1.001)
  controls(scale)
  if(isPage)locateGap()
 }
 function fit(kind='full'){
  if(!full)return
  mode=kind
  place(kind==='wide'?wide:kind==='page'?Math.min(wide,Math.max(1,870/full)):1)
  pane.scrollTo(0,0)
  if(isPage)locateGap(true)
 }
 function measure(){
  if(!media.open||!img.isConnected||!img.naturalWidth||!img.complete)return
  const w=Math.max(1,pane.clientWidth-32),h=Math.max(1,pane.clientHeight-26)
  full=Math.min(w,h*img.naturalWidth/img.naturalHeight)
  if(!isPage&&!/\.svg(?:[?#]|$)/i.test(img.src))full=Math.min(full,Math.max(img.naturalWidth*1.2,560))
  wide=w/full
  if(widthButton)widthButton.hidden=wide<=1.005
  if(mode==='manual'||saved){
   if(saved){
    place(mode==='wide'?wide:scale)
    pane.scrollTo(img.offsetLeft+saved.x*img.width-pane.clientWidth/2,img.offsetTop+saved.y*img.height-pane.clientHeight/2)
   }else followPoint(pane,img,()=>place(scale))
  }else fit(mode)
  saved=null
  img.style.visibility=''
 }
 function zoom(factor,from,to=from){
  if(!full)return
  mode='manual'
  followPoint(pane,img,()=>place(scale*factor),from,to)
 }
 function detail(point){
  if(!full)return
  if(point&&scale>1.001)return fit()
  zoom(Math.max(2,Math.min(4,img.naturalWidth/full))/scale,point,null)
 }
 function swap(next){
  if((mode==='manual'||mode==='wide')&&full){
   saved={x:(pane.scrollLeft+pane.clientWidth/2-img.offsetLeft)/img.width,
     y:(pane.scrollTop+pane.clientHeight/2-img.offsetTop)/img.height}
  }
  const alt=next.alt||'插图'
  media.setAttribute('aria-label',alt)
  $('.plate-caption',media).textContent=img.alt=alt
  if(error)error.hidden=true
  img.hidden=false
  img.style.visibility='hidden'
  full=0
  for(const name of ['paper','adaptive'])img.classList.toggle(name,next.classList.contains(name))
  img.src=plateSource(next)
 }
 media.zoom={change:dir=>dir?zoom(dir>0?1.25:.8):fit(),wide:()=>fit('wide'),detail,swap}
 media.refit=measure
 if(widthButton)widthButton.onclick=media.zoom.wide
 if(detailButton)detailButton.onclick=()=>detail()
 img.style.visibility='hidden'
 img.onload=measure
 img.onerror=()=>{
  if(!error)return
  full=0;img.hidden=true;error.hidden=false
  $('output',media).value='—'
 }
 if(img.complete&&img.naturalWidth)measure()
 pane.onwheel=e=>{
  if(!e.deltaY||isPage&&!e.ctrlKey)return
  e.preventDefault()
  zoom(wheelScale(e),e)
 }
 // Track at most two pointers. The midpoint may move as the fingers spread.
 const points=new Map()
 let tap,lastTap,lastTouch=-Infinity
 pane.onpointerdown=e=>{
  if(e.button!==0||points.size>=2||!full)return
  pane.setPointerCapture(e.pointerId)
  points.set(e.pointerId,e)
  tap=e.pointerType==='touch'&&points.size===1?e:null
  if(points.size>1)lastTap=null
 }
 pane.onpointermove=e=>{
  const prev=points.get(e.pointerId)
  if(!prev)return
  points.set(e.pointerId,e)
  if(tap&&Math.hypot(e.clientX-tap.clientX,e.clientY-tap.clientY)>8)tap=null
  if(points.size===1){
   pane.scrollBy(prev.clientX-e.clientX,prev.clientY-e.clientY)
   return
  }
  const other=[...points.values()].find(p=>p!==e)
  const gap=p=>Math.max(1,Math.hypot(other.clientX-p.clientX,other.clientY-p.clientY))
  const mid=p=>({clientX:(p.clientX+other.clientX)/2,clientY:(p.clientY+other.clientY)/2})
  zoom(gap(e)/gap(prev),mid(prev),mid(e))
 }
 pane.onpointerup=pane.onlostpointercapture=pane.onpointercancel=e=>{
  if(!points.delete(e.pointerId))return
  if(e.pointerType==='touch')lastTouch=e.timeStamp
  if(e.type==='pointerup'&&tap&&e.timeStamp-tap.timeStamp<350){
   if(lastTap&&e.timeStamp-lastTap.timeStamp<350&&Math.hypot(lastTap.clientX-e.clientX,lastTap.clientY-e.clientY)<32){
    detail(e);lastTap=null
   }else lastTap=e
  }else lastTap=null
  tap=null
 }
 pane.ondblclick=e=>{if(e.button===0&&e.timeStamp-lastTouch>500)detail(e)}
}
function zoomBy(dir){
 media.zoom?.change(dir)
}
function mediaKeys(e){
 if(e.defaultPrevented||e.isComposing||e.altKey||e.ctrlKey||e.metaKey||
   e.target.closest?.('input,textarea,select,[contenteditable="true"]'))return
 const pane=$('.media-body,.detail-viewport',media)
 if(!pane||!media.zoom)return
 switch(e.key.toLowerCase()){
  case '+':case '=':zoomBy(1);break
  case '-':zoomBy(-1);break
  case '0':zoomBy(0);break
  case 'w':media.zoom.wide();break
  case 'd':media.zoom.detail();break
  case 'arrowleft':case 'arrowright':{
   const dir=e.key==='ArrowLeft'?-1:1
   if(!pane.classList.contains('movable')&&media.move)media.move(dir)
   else if(!pane.classList.contains('movable')&&media.classList.contains('source'))act(dir<0?'prev-page':'next-page')
   else pane.scrollBy(dir*80,0)
   break
  }
  case 'arrowup':case 'arrowdown':pane.scrollBy(0,e.key==='ArrowUp'?-80:80);break
  default:return
 }
 e.preventDefault()
}

async function copyText(s){
 try{await navigator.clipboard.writeText(s);toast('已复制');return true}
 catch{
  const t=document.createElement('textarea');t.value=s;t.className='copy-data';(media.open?media:document.body).appendChild(t);t.select()
  const ok=document.execCommand('copy');t.remove()
  if(ok){toast('已复制');return true}
  if(media.open)media.close()
  popup('复制内容','<textarea id="copy-val"></textarea>');by('copy-val').value=s;by('copy-val').select()
 }
}
async function printSection(){
 const flow=by('flow')
 if(!flow||!ready)return
 const images=$$('img',flow)
 const pending=images.filter(img=>!img.complete)
 if(pending.length){
  popup('打印本节','<p id="print-wait" role="status">正在载入插图…</p><div class="tools-row"><button data-act="close">取消打印</button></div>','info-box')
  const status=by('print-wait')
  let count=0
  await Promise.all(pending.map(img=>new Promise(resolve=>{
   function done(){
    img.removeEventListener('load',done)
    img.removeEventListener('error',done)
    status.textContent=`正在载入插图（${++count} / ${pending.length}）`
    resolve()
   }
   if(img.complete){done();return}
   img.addEventListener('load',done)
   img.addEventListener('error',done)
   img.loading='eager'
  })))
  if(!flow.isConnected||!modal.open||status!==by('print-wait'))return
 }
 const broken=images.filter(img=>!img.naturalWidth)
 if(broken.length){
  popup('插图未载入',`<p>有 ${broken.length} 张插图暂时无法显示。可以重试，或打印当前可见内容。</p><div class="tools-row"><button data-act="retry-print">重试</button><button data-act="print-visible">仍然打印</button></div>`,'info-box')
  return
 }
 modal.close()
 window.print()
}
function goSection(step){
 if(!current)return
 const target=sections[bucket(current.d)][order[current.id]+step]
 if(target)location.hash=jump(target.id)
 else toast(step<0?'已是本册开头':'已是本册末尾')
}
function redraw(action){
 sync(false)
 const atTop=window.scrollY===0
 const edge=readingEdge(),i=lastBlock,top=current?by('b'+i)?.getBoundingClientRect().top:null
 apply();save()
 if(action==='mode'&&current){
  head(current);navPanel(current)
  if(ready){outlinePanel(current);refreshRows()}
  document.title=label(current)+' · '+books[family(current.k)].name
 }else if(action==='tone'||action==='mode')head(current)
 else if(action==='margin'&&current)refreshRows()
 if(current&&top!=null){
  overflowHints()
  if(atTop)window.scrollTo(0,0)
  else if(action==='nav'&&readingLine?.rect&&readingLine.row.isConnected)holdReadingLine(readingLine)
  else window.scrollBy({top:by('b'+i).getBoundingClientRect().top-top-(readingEdge()-edge),behavior:'instant'})
  sync()
 }
}
function act(s,trigger){
 const [op,x,y]=s.split(':')
 switch(op){
  case 'nav':
   if(innerWidth<960){$('.VPSidebar.open')?$('.VPBackdrop')?.click():$('.VPLocalNav .menu')?.click()}
   else {
    opts.nav=!opts.nav;redraw('nav')
    $(opts.nav?'#toc a[aria-current]':'.reopen-toc')?.focus({preventScroll:true})
   }
   break
  case 'outline':togglePanel();break
  case 'close':modal.close();break
  case 'hide-media':media.close();break
  case 'top':window.scrollTo(0,0);break
  case 'page':source(+x,+y,'',trigger?.dataset.trace);break
  case 'source':if(current)source(current.d,blocks[lastBlock]?.p||current.p);break
  case 'source-img':if(current)source(current.d,+media.dataset.page);break
  case 'prev-page':case 'next-page':source(+media.dataset.doc,+media.dataset.page+(op==='next-page'?1:-1));break
  case 'fit':zoomBy(0);break
  case 'zoom':zoomBy(+x);break
  case 'figure-lang':switchFigure(+x,y,trigger);break
  case 'image':media.move?.(+x);break
  case 'view-table':openDetail(trigger.closest('.diagram-tables,.k-table'));break
  case 'expandGroups':{
   const dirs=$$('.directory details'),state=dirs.some(d=>!d.open)
   dirs.forEach(d=>d.open=state);trigger.textContent=state?'收起全部':'展开全部';break
  }
  case 'prefs':showPrefs();break
  case 'about':about();break
  case 'compare':compareVersion();break
  case 'variant':variant(+x);break
  case 'mode':{
   const focused=trigger?.matches(':focus-visible')
   opts.mode=x;redraw('mode')
   if(focused)$('header button[data-act="mode:'+x+'"]')?.focus({preventScroll:true})
   break
  }
  case 'tone':opts.tone=opts.tone==='dark'?opts.lightTone:'dark';redraw('tone');break
  case 'set':
   if(x==='spotlight'&&window.readerTheme){window.readerTheme.spotlight=y;showPrefs();break}
   if(x==='width')window.readerTheme?.useTextWidth()
   if(x==='tone'&&y!=='dark')opts.lightTone=y
   opts[x]=x==='leading'?Number(y):x==='margin'?y==='true':y
   redraw(x);showPrefs();break
  case 'size':opts.size=x==='default'?17:Math.max(14,Math.min(27,opts.size+Number(x)));redraw('size');showPrefs();break
  case 'reset':
   if(window.readerTheme){window.readerTheme.useTextWidth();window.readerTheme.spotlight='aside'}
   opts={...defaults,pressVersion:4,mode:opts.mode,marks:opts.marks,last:opts.last,spots:opts.spots,recent:opts.recent};redraw('mode');showPrefs();break
  case 'search':search();break
  case 'retry':route();break
  case 'scope':
   $$('.search-tabs button',modal).forEach(b=>{
    b.classList.toggle('chosen',b===trigger);b.setAttribute('aria-pressed',String(b===trigger))
   })
   by('query').dataset.scope=x;by('query').focus();runSearch();break
  case 'example':
   by('query').value=x;by('query').focus();runSearch();break
  case 'marks':showMarks();break
  case 'mark':showMark(x);break
  case 'store':saveMark(x);break
  case 'delete':case 'remove':deleteMark(op,x,y);break
  case 'clear-progress':clearProgress();break
  case 'import':by('marksfile')?.click();break
  case 'backup':download((books[solo]?.name||'双语')+'书签.json',JSON.stringify(Object.values(opts.marks).filter(m=>table.has(m.sid)),null,2),'application/json');break
 case 'comment':{
   const row=by('b'+x),node=$('pre',row),cn=node.classList.contains('cn'),b=blocks[+x]
   node.className='cell '+(cn?'en':'cn');node.lang=cn?'en':'zh-Hans'
   const left=node.scrollLeft
   node.firstElementChild.innerHTML=cn?b.e:b.z
   node.scrollLeft=left;trigger.textContent=cn?'看中文注释':'看英文注释';prepFlow()
   break
  }
  case 'copy-tab':copyText(mdRow(blocks[+x].tab,y));break
  case 'copy':{
   const b=blocks[+x],node=by('b'+x)
   if(b.k==='table'){
    const lang=y||(opts.mode==='en'?'en':'zh')
    copyText(mdOf(+x,lang))
   }else{
    const source=mdDOM.createElement('div')
    source.innerHTML=$('pre',node).classList.contains('cn')&&b.z?b.z:b.e
    copyText(readableCode(source))
   }
   break
  }
  case 'md':exportMD();modal.close();break
  case 'print':printSection();break
  case 'retry-print':
   for(const img of $$('#flow img'))if(!img.naturalWidth){img.loading='eager';img.src=img.src}
   printSection();break
  case 'print-visible':modal.close();window.print();break
 }
}
document.addEventListener('click',e=>{
 if(!booted)return
 const t=e.target
 if(t.closest('a[href="#VPContent"]')){e.preventDefault();contents.focus();return}
 if(t===by('veil')){hidePanel();return}
 if(t===modal||t===media){const b=t.getBoundingClientRect();if(e.clientX<b.left||e.clientY<b.top||e.clientX>b.right||e.clientY>b.bottom)t.close();return}
 const bt=t.closest('[data-act]')
 if(bt){e.preventDefault();act(bt.dataset.act,bt);return}
 const anchor=t.closest('a')
 if(anchor){
  if(anchor.dataset.page&&!anchor.hash.startsWith('#read/')){
   e.preventDefault();const [d,p]=anchor.dataset.page.split(':');source(+d,+p);return
  }
  if(!anchor.hash||!anchor.hash.startsWith('#')||anchor.target==='_blank')return
  if(anchor.hash==='#content'){e.preventDefault();contents.focus();return}
  if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey||e.defaultPrevented)return
  resumeLink=anchor.matches('.start,.last-read,.resume,[data-resume]')?anchor.hash:''
  if(anchor.hash===location.hash&&anchor.pathname===location.pathname){
   e.preventDefault()
   if(current&&ready&&anchor.closest('#flow')&&!anchor.matches('.part-link')){
    const i=anchor.hash.split('/')[2]
    const distance=i==null?scrollY:Math.abs((by('b'+i)?.getBoundingClientRect().top??0)-readingEdge())
    if(distance>16){
     savePosition()
     try{
      history.pushState({...history.state,readerVisit:null},'',location.href)
      visit=null
     }catch{}
    }
   }
   route()
  }
  else savePosition()
  if(modal.open)modal.close();hidePanel();return
 }
 const qt=t.closest('#flow [data-tex]')
 if(qt&&!window.getSelection()?.toString()){
  if(qt.dataset.gap||qt.matches('.tex-display')||qt.closest('.k-math'))openDetail(qt)
  else copyText(qt.dataset.tex)
  return
 }
 if(t.closest('#flow img')){largeImage(t.closest('img'));return}
 const gap=t.closest('#flow [data-gap]')
 if(gap){
  const id=gap.dataset.gap,v=shelf.gaps?.[id],p=parseInt(id)
  if(shelf.noRaw){
   const note=v?`<div class="restored-sample">${gap.dataset.empty?'原表此格留空':safe(gap.textContent)}</div><p>${safe(v[1])}</p>`:
    '<p>底本此处留白或截断，暂未找到足够依据。阅读版保留缺口标记。</p>'
   popup(v?'校补依据':'原件缺字说明',`<div class="evidence-box"><p>英文原版第 ${p} 页</p>${note}</div>`)
   return
  }
  if(v)popup('原书校补依据',`<div class="evidence-box"><div class="restored-sample">${gap.innerHTML}</div><p>${safe(v[1])}</p><div class="tools-row"><button data-act="page:26:${p}" data-trace="${id}">缺口原页 ${p}</button><button class="primary" data-act="page:26:${v[0]}">依据原页 ${v[0]}</button></div></div>`)
  else source(26,p,'本处在所提供的原文件中留白或截断，未找到足以恢复的同册依据。',id)
 }
})
document.addEventListener('keydown',e=>{
 if(!booted||e.isComposing)return
 const tgt=e.target instanceof Element?e.target:null
 if(media.open)return mediaKeys(e)
 if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&!e.altKey&&e.key.toLowerCase()==='p'&&ready&&current){
  if(modal.open&&(by('print-wait')||$('[data-act="retry-print"]',modal))){e.preventDefault();return}
  if((!modal.open||modal.classList.contains('settings'))&&$$('#flow img').some(img=>!img.complete||!img.naturalWidth)){
   e.preventDefault();printSection();return
  }
 }
 const mathPan=tgt?.closest('.tex-display.tex-pan')?.querySelector('.katex-display')||tgt?.closest('.tex-inline-pan')
 if(mathPan&&!e.altKey&&!e.metaKey&&!e.ctrlKey&&!e.shiftKey&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  mathPan.scrollLeft+=(e.key==='ArrowLeft'?-1:1)*Math.max(60,mathPan.clientWidth*.72)
  return
 }
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){
  e.preventDefault()
  if(modal.open&&by('memo'))return
  hidePanel();search();return
 }
 if(modal.open){
  if(tgt?.closest('.results')&&['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault()
   const t=e.key==='ArrowUp'?tgt.previousElementSibling:tgt.nextElementSibling
   if(t)t.focus();else if(e.key==='ArrowUp')by('query')?.focus()
  }
  return
 }
 if(by('section-panel').open||tgt?.closest('.VPNav,.VPSidebar,.tk-theme-enhance,.tk-popover,.VPLocalNav,[role=slider]')){
  if(e.key==='Escape')hidePanel()
  if(!by('section-panel').open&&e.key==='/'&&!e.metaKey&&!e.ctrlKey&&!tgt?.closest('input,textarea')){e.preventDefault();search()}
  return
 }
 if(e.key==='Escape')hidePanel()
 if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||tgt?.closest('input,select,textarea'))return
 if(current&&e.key.toLowerCase()==='m'){
  e.preventDefault()
  showMark(selectedBlock()??tgt?.closest('.row')?.dataset.i??lastBlock)
  return
 }
 if(e.key==='/'&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();search();return}
 if((e.key==='Enter'||e.key===' ')&&tgt?.closest('#flow img,#flow [data-gap],#flow [data-tex]')){e.preventDefault();tgt.click();return}
 if(current&&!tgt?.closest('.k-table,.k-code,.k-math,.exercise-guide,.eq-pan,.production')){
  if((e.key==='ArrowLeft'||e.key==='ArrowRight')&&window.getSelection()?.isCollapsed!==false){e.preventDefault();goSection(e.key==='ArrowLeft'?-1:1)}
 }
})
function bindReaderSidebar(){
 const rail=toc.closest('.VPSidebar'),menu=$('.VPLocalNav .menu')
 if(!rail||!menu)return
 rail.tabIndex=-1
 const desktop=matchMedia('(min-width:960px)')
 function update(){
  const open=rail.classList.contains('open')
  // Close via VitePress so it also releases its body scroll lock.
  if(open&&desktop.matches){
   $('.VPBackdrop')?.click()
   if(!opts.nav)$('.reopen-toc')?.focus({preventScroll:true})
   else if(document.activeElement===rail)$('[aria-current]',toc)?.focus({preventScroll:true})
  }
  const hidden=!desktop.matches&&!open
  if(hidden&&rail.contains(document.activeElement))menu.focus({preventScroll:true})
  toc.inert=hidden
 }
 new MutationObserver(update).observe(rail,{attributes:true,attributeFilter:['class']})
 desktop.addEventListener('change',update)
 update()
 rail.addEventListener('keydown',e=>{
  if(e.key!=='Tab'||desktop.matches||!rail.classList.contains('open'))return
  const items=$$('a[href],summary,button:not(:disabled)',toc).filter(el=>!el.closest('details:not([open]) a')&&el.getClientRects().length)
  const first=items[0],last=items.at(-1)
  if(!first)return
  if(e.shiftKey?(e.target===rail||e.target===first):e.target===last){
   e.preventDefault();(e.shiftKey?last:first).focus()
  }
 })
}
function holdReadingLine(before){
 if(!before.top||before.end)window.scrollTo({top:before.top?document.documentElement.scrollHeight:0,behavior:'instant'})
 else{
  const now=before.row.getBoundingClientRect()
  let offset=before.rect?before.rect.top-before.edge:0
  if(offset<0&&before.rect.height)offset*=now.height/before.rect.height
  window.scrollBy({top:now.top-readingEdge()-offset,behavior:'instant'})
 }
}
window.addEventListener('resize',()=>{
 if(!booted)return
 const size=modal.open&&$('.size-value',modal)
 if(size)size.textContent=currentTextSize()
 const before=readingLine
 const changed=ready&&current&&before&&before.width!==innerWidth&&before.row?.isConnected
 if(changed){
  // Teek may animate the content padding for 500 ms at a breakpoint.
  // Finish only layout transitions on the text column before measuring it.
  for(let el=contents;el;el=el.parentElement){
   for(const a of el.getAnimations?.()||[]){
    if(['padding-left','padding-right','width','max-width'].includes(a.transitionProperty))a.finish()
   }
   if(el.id==='VPContent')break
  }
 }
 if(innerWidth>=1280&&opts.mode!=='bi'){
  const open=by('section-panel').open
  hidePanel()
  if(open)(lastHead||$('.jump',outline))?.focus({preventScroll:true})
  followHeading(lastHead)
 }else if(!by('section-panel').open&&outline.contains(document.activeElement)){
  $('.mobile-guide')?.focus({preventScroll:true})
 }
 overflowHints()
 if(changed)holdReadingLine(before)
 sync();locateGap();if(media?.open)media.refit?.()
})
document.addEventListener('toggle',e=>{
 if(e.target instanceof Element&&e.target.matches('details')&&e.target.open&&e.target.closest('#flow'))overflowHints()
},true)
let lastMeasure=0,booted=false
function bindReaderNavMenus(){
 const nav=document.querySelector('.VPNav')
 const fly=nav?.querySelector('.VPNavBarExtra')
 const extra=fly?.querySelector('button.button')
 const mobile=nav?.querySelector('.VPNavBarHamburger')
 if(!extra||!mobile)return
 const open=b=>b.getAttribute('aria-expanded')==='true'
 const close=b=>{if(open(b))b.click()}
 // VitePress opens the flyout on mouseenter, including the synthetic mouseenter
 // before a first touch click. Keep that first click open, then allow toggling.
 let pinned=false
 extra.addEventListener('click',e=>{
  if(e.detail>0&&open(extra)&&!pinned){
   pinned=true
   e.stopImmediatePropagation()
  }else pinned=!open(extra)
 },true)
 fly.addEventListener('mouseleave',e=>{
  if(e.target===fly&&pinned&&open(extra))e.stopImmediatePropagation()
 },true)
 function outside(e){
  if(!fly.contains(e.target)){pinned=false;close(extra)}
  if(!mobile.contains(e.target)&&!nav.querySelector('.VPNavScreen')?.contains(e.target))close(mobile)
 }
 document.addEventListener('pointerdown',outside,true)
 document.addEventListener('focusin',outside,true)
 document.addEventListener('keydown',e=>{
  if(e.key!=='Escape'||e.defaultPrevented||e.isComposing||document.querySelector('dialog[open]')||
    e.target.closest?.('input,select,textarea,[contenteditable="true"],.tk-theme-enhance,.tk-popover,[role=slider]'))return
  const button=open(mobile)?mobile:open(extra)?extra:null
  if(!button)return
  e.preventDefault()
  close(button)
  button.focus({preventScroll:true})
 })
 // Let Vue release its own scroll lock. Compare the actual CSS viewport,
 // including split-screen windows where outerWidth can differ from innerWidth.
 function reset(){close(mobile);close(extra);pinned=false}
 for(const px of [768,960,1280])matchMedia('(min-width:'+px+'px)').addEventListener('change',reset)
 window.addEventListener('hashchange',reset)
}

function boot(){
 if(booted||!notes||!window.katex||!window.renderTypography||typeof readingOrder!=='function')return
 menu=by('bar');contents=by('content');toc=by('toc');outline=by('outline');modal=by('modal');media=by('media')
 if(!menu||!contents||!toc||!outline)return
 booted=true
 bindReaderNavMenus()
 const mobile=$('.VPLocalNav .container')
 if(mobile)mobile.querySelector('.menu')?.insertAdjacentHTML('afterend',`
   <button class="mobile-guide local-guide-toggle" data-act="outline" aria-controls="outline" aria-expanded="false" aria-haspopup="dialog">本节目录 ${ic('down',13)}</button>
   ${readingButtons(true)}`)
 outlineHome=outline.parentElement
 bindReaderSidebar()
 const panel=by('section-panel')
 panel.addEventListener('close',()=>{if(!panel.open)restoreOutline()})
 panel.addEventListener('click',e=>{
  if(e.target!==panel)return
  const r=panel.getBoundingClientRect()
  if(e.clientX<r.left||e.clientY<r.top||e.clientY>r.bottom||e.clientX>r.right)hidePanel()
 })
 toc.addEventListener('click',ev=>{
  const t=ev.target instanceof Element?ev.target:null
  const el=t?.closest('[data-act]')
  if(el){ev.preventDefault();ev.stopPropagation();act(el.dataset.act,el)}
  if(innerWidth<960&&t?.closest('a')&&$('.VPSidebar.open'))$('.VPBackdrop')?.click()
 })
 let columnLine=null,layoutFrame=0
 function queueLayout(){
  if(layoutFrame)return
  // Fitting a formula can change this same element's height. Keep writes
  // out of the observer delivery cycle, including when a dialog hides the
  // scrollbar. Use the most recent reading line and actual rendered width.
  layoutFrame=requestAnimationFrame(()=>{
   layoutFrame=0
   overflowHints()
   // Teek also changes column width without a viewport resize. The latest
   // scroll takes priority. Never restore an earlier line after user input.
   const line=columnLine
   const carry=line&&line.y===scrollY&&line.epoch===epoch&&line.anchor.width===innerWidth&&line.anchor.row.isConnected
   const before=carry?line.anchor:readingLine
   columnLine=null
   if(ready&&current&&before?.top&&before.width===innerWidth&&before.row?.isConnected&&before.rect){
    if(carry||scrollY===before.top){
     holdReadingLine(before)
     columnLine={anchor:before,y:scrollY,epoch}
    }
    sync()
   }
  })
 }
 const observer=new ResizeObserver(entries=>{
  const width=Math.round(entries[0].contentRect.width)
  if(!width||width===lastMeasure)return
  lastMeasure=width
  queueLayout()
 })
 observer.observe(contents)
 modal.addEventListener('close',()=>{if(!modal.open){selectedMemo=null;draft=null}})
 // Formula metrics may change height without a column resize.
 document.fonts.addEventListener('loadingdone',()=>{if(ready)queueLayout()})
 media.addEventListener('close',()=>{
  if(media.open)return
  media.refit=null;media.move=null;media.zoom=null;media.replaceChildren()
  if(location.hash.startsWith('#source/'))history.replaceState(null,'','#home')
 })
 if('scrollRestoration' in history)history.scrollRestoration='manual'
 by('reader-help')?.remove()
 route()
}
if(window.vpMounted&&by('content'))boot()
else window.addEventListener('book-ready',boot,{once:true})
