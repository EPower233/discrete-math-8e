
'use strict'
const by=id=>document.getElementById(id), $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>Array.from(r.querySelectorAll(s))
const shelf=window.SHELF, routes=shelf.routes, doc=shelf.docs, table=new Map(routes.map((s,i)=>[s.id,Object.assign(s,{i})]))
let menu,contents,toc,outline,modal,media,outlineHome
// Separate project sites share their GitHub Pages origin. Keep both HTML
// entry points in the same directory on one key and preserve offline data.
const settingsName='epower:cs-library:1'+(location.protocol==='file:'?'':':'+new URL('.',location.href).pathname)
const defaults={mode:'zh',size:16,leading:1.75,face:'sans',width:'standard',tone:'day',nav:true,margin:true,spots:{},recent:{},marks:{},last:null,zoom:1}
let opts={...defaults}
try {Object.assign(opts,JSON.parse(localStorage.getItem(settingsName)||'{}'))}catch(e){}
if(!opts.pressVersion){
 if(opts.size===18&&opts.leading===1.85&&opts.face==='serif'){
  opts.size=16;opts.leading=1.75;opts.face='sans'
  if(opts.mode==='bi')opts.mode='zh'
 }
 opts.pressVersion=2
}
let memoryWarning=false
function save(){try{localStorage.setItem(settingsName,JSON.stringify(opts))}catch(e){if(!memoryWarning){memoryWarning=true;toast('此浏览器暂不允许保存本地阅读记录')}}}
const safe=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const text=x=>{let t=document.createElement('template');t.innerHTML=x;return t.content.textContent.trim()}
const plain=x=>(x||'').replace(/<[^>]*>/g,'').replaceAll('&amp;','&').replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&nbsp;',' ').trim()
const books={
clrs:{d:0,name:'算法导论',title:'Introduction to Algorithms',edition:'第 4 版',author:'Cormen · Leiserson · Rivest · Stein',code:'CLRS',first:'clrs-1',chapters:35,extras:'讲义、教师手册与习题解答',sample:'clrs-2-1',topic:'插入排序'},
dm:{d:25,name:'离散数学及其应用',title:'Discrete Mathematics and Its Applications',edition:'第 8 版',author:'Kenneth H. Rosen',code:'ROSEN',first:'dm-1-intro',chapters:13,extras:'教师指南、样卷与题库',sample:'dm-1-1',topic:'命题逻辑'},
net:{d:26,name:'计算机网络',title:'Computer Networking: A Top-Down Approach',edition:'第 9 版',author:'James F. Kurose · Keith W. Ross',code:'K & R',first:'net-1',chapters:8,extras:'自顶向下方法',sample:'net-1-1',topic:'什么是因特网？'}}
for(const [k,b] of Object.entries(books))if(!doc[b.d])delete books[k]
const family=k=>k.split('-')[0]
const bucket=d=>({0:'clrs',1:'lecture',2:'manual',3:'solution',25:'dm',26:'net'}[d]||'guide')
const parts={clrs:['教材','Textbook'],lecture:['讲义','Lecture Notes'],manual:['教师手册','Instructor’s Manual'],solution:['习题解答','Solutions'],dm:['教材','Textbook'],guide:['教师资源','Instructor’s Guide'],net:['教材','Textbook']}
const sub={clrs:['clrs','lecture','manual','solution'],dm:['dm','guide'],net:['net']}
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
 opts.tone=detail?'dark':'day'
 document.documentElement.dataset.tone=opts.tone
 save()
})
function apply(){
 if(window.bookAppearance)window.bookAppearance(opts.tone==='dark')
 const r=document.documentElement;r.dataset.tone=opts.tone;r.dataset.face=opts.face;r.dataset.width=opts.width;r.dataset.mode=opts.mode
 r.style.setProperty('--size',opts.size+'px');r.style.setProperty('--lh',opts.leading)
 document.body.classList.toggle('folded',!opts.nav)
 document.body.classList.toggle('notes',opts.margin)
}
function head(s){
 const key=s?family(s.k):activeShelf
 const b=books[key]
 const t=by('vp-book-title')
 t.textContent=s?b.name+'（'+b.edition+'）':solo?books[solo].name:'双语书架'
 t.parentElement.setAttribute('title','回到书架')
 t.parentElement.setAttribute('aria-label',s?b.name+' · 回到书架':'双语书架')
 by('vp-find').innerHTML=`<button class="find" data-act="search" title="搜索书架  Ctrl K" aria-label="搜索">${ic('search',16)}<span>搜索</span><kbd>Ctrl K</kbd></button>`
 menu.innerHTML=`<div class="bar-in">
 ${s?`<div class="bilingual-switcher mode">${['zh','en','bi'].map((x,i)=>`<button type="button" data-act="mode:${x}" class="bilingual-btn ${opts.mode===x?'active chosen':''}" aria-pressed="${opts.mode===x}">${['中文','English','中英对照'][i]}</button>`).join('')}</div>
 ${shelf.noRaw?'':`<button class="original" title="打开当前原书页" data-act="source">${ic('file',16)}<span id="current-page">${s.p}</span></button>`}`:''}
 ${btn('marks','mark','书签与笔记','all-marks')}
 ${s?'<button type="button" class="ic open-settings reading-aa" data-act="prefs" title="阅读设置" aria-label="阅读设置">Aa</button>':btn('about','info','版本说明','open-settings')}
 </div>`
 const vp=$('.vp-doc,.shelf-doc')
 if(vp){vp.classList.toggle('vp-doc',!!s);vp.classList.toggle('shelf-doc',!s)}
 if(window.bookRoute)window.bookRoute(s?s.id:'home')
}
function markLogo(k){
 const b=books[k];return `<div class="jacket ${k}"><div class="cover"><img src="书库/covers/${b.d}.webp" alt="${b.name}封面"></div></div>`
}
const solo=Object.keys(books).length===1?Object.keys(books)[0]:null
function bookHome(k){
 const b=books[k],spot=opts.recent[k]||opts.spots[k],last=spot&&table.get(spot.sid)
 document.title=b.name+' · '+b.edition+' · 中英双语'
 head(null)
 const vols=sub[k].filter(v=>sections[v]?.length)
 contents.innerHTML=`<main class="book-home">
 <div class="edition-intro">
  <a class="edition-cover" href="#book/${k}" aria-label="打开目录">${markLogo(k)}</a>
  <div class="edition-copy">
   <div class="edition-meta">${b.edition} · 中英双语</div>
   <h1>${b.name}${k==='net'?'<small>自顶向下方法</small>':''}</h1>
   <p lang="en">${b.title}</p><div class="edition-author">${b.author}</div>
   <div class="edition-links">
    <a class="start" href="${last?jump(last.id,spot.i):jump(b.first)}">${last?'继续阅读':'开始阅读'} ${ic('go',16)}</a>
    <a class="tocbtn" href="#book/${k}">${ic('list',16)} 全书目录</a>
   </div>
   ${last?`<a class="last-read" href="${jump(last.id,spot.i)}">上次读到 · ${safe(last.t)}</a>`:''}
  </div>
 </div>
 <nav class="edition-volumes" aria-label="分册目录">${vols.map(v=>`<a href="#book/${k}/${v}"><strong>${parts[v][0]}</strong><span>${v===k?b.chapters+' 章 · ':''}${sections[v].length.toLocaleString('en-US')} 节</span>${ic('right',16)}</a>`).join('')}</nav>
 <footer class="shelf-foot"><button data-act="marks">${ic('mark',16)} 书签与笔记</button><div class="record-nav"><button data-act="about">版本说明</button><a href="校对记录.html">校对记录 ${ic('right',14)}</a></div></footer>
 </main>`
}
function shelfView(){
 if(solo)return bookHome(solo)
 const last=opts.last&&table.get(opts.last.sid)
 document.title='双语书架';head(null)
 contents.innerHTML=`<div class="shelf-wrap">
 <div class="shelf-intro"><div><div class="kicker"><span></span>COMPUTER SCIENCE</div><h1>计算机科学</h1></div>
 ${last?`<a class="resume" href="${jump(last.id,opts.last.i)}"><span>上次读到</span><b>${safe(books[family(last.k)].name)} · ${safe(last.t)}</b>${ic('go')}</a>`:`<span class="shelf-meta">${Object.keys(books).length} 本教材${Object.keys(doc).length>Object.keys(books).length?' <em></em> '+(Object.keys(doc).length-Object.keys(books).length)+' 份配套资料':''}</span>`}</div>
 <div class="books ${Object.keys(books).length===1?'one-book':''}">${Object.entries(books).map(([k,b])=>{
  const spot=opts.recent[k]||opts.spots[k],prev=spot&&table.get(spot.sid)
  return `<article class="tile">
    <a href="#book/${k}" aria-label="查看${b.name}目录">${markLogo(k)}</a>
    <div class="tile-nav"><span>${b.edition}</span><em></em>${b.chapters} 章<em></em>${doc[b.d].pages.toLocaleString('en-US')} 页</div>
    <h2><a href="#book/${k}">${b.name}</a></h2>
    <p lang="en">${b.title}</p><div class="author">${b.author}</div>
    <div class="tile-action"><a class="start" href="${prev?jump(prev.id,spot.i):jump(b.first)}">${prev?'继续阅读':'开始阅读'} ${ic('go',17)}</a><a class="tocbtn" href="#book/${k}">${ic('list',16)}目录${sub[k].length>1?'与资料':''}</a></div>
    ${prev?`<a class="last-read" href="${jump(prev.id,spot.i)}">${safe(prev.t)}</a>`:''}
  </article>`
 }).join('')}</div>
 <footer class="shelf-foot"><span>${ic('book',17)} 英文原版与中文新译</span><div class="record-nav"><button data-act="about">版本说明</button><a href="校对记录.html">校对记录 ${ic('right',14)}</a></div></footer></div>`
}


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
 contents.innerHTML=`<div class="book-view ${key}">
 <a href="#home" class="back">${ic('back',16)} ${solo?'返回首页':'全部书籍'}</a>
 <div class="book-intro">${markLogo(key)}
 <div class="intro-copy"><div class="kicker">${b.edition} &nbsp; / &nbsp; ${b.chapters} 章</div>
 <h1>${b.name}${key==='net'?'<small>自顶向下方法</small>':''}</h1><p>${b.title}</p>
 <div class="author">${b.author}</div>
 <div class="intro-actions"><a href="${prev?jump(prev.id,spot.i):jump(vol===key?b.first:sections[vol][0].id)}" class="start">${prev?'继续阅读':'开始阅读'} ${ic('go',16)}</a>
 ${shelf.noRaw?'':`<button data-act="page:${sections[vol][0].d}:1">${ic('file',17)} 原书逐页浏览</button>`}</div>
 </div></div>
 ${key==='net'?`<div class="edition-note">${ic('info',17)}<span>${shelf.noRaw?'这份第 9 版原件有局部数字、公式及章节缺失。正文中已依据同册证据校补 1,661 处，无法确证处以 <b>〔…〕</b> 保留原貌。':'这份第 9 版原件有数字、公式及部分章节缺失。点正文中的 <b>〔…〕</b> 可核对原页，有下划线的校补内容可查看出处。'}<button data-act="about">查看说明</button></span></div>`:''}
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
   outer.scrollTop=Math.max(0,outer.scrollTop+here.getBoundingClientRect().top-outer.getBoundingClientRect().top-outer.clientHeight*.34)
 }
}
function taskName(b,i){
 let n=(b.a||'').split('-')
 if(b.exercise&&b.a)return (opts.mode==='en'?'Ex. ':'习题 ')+n.at(-1)
 if(b.k==='exercise'||b.exercise)return (opts.mode==='en'?'Ex. ':'习题 ')+(plain(b.e).match(/^[★*☞◆●○✦⚙\s]*([A-Za-z0-9.-]+[)]?)/u)?.[1].replace(/\.$/,'')||n.slice(1).join('.'))
 if(b.k==='figure')return b.e.match(/alt="([^"]+)"/)?.[1]||'图'
 return plain((opts.mode==='en'?b.e:b.z)||b.e).slice(0,78)
}
function outlinePanel(s){
 const headings=[],ex=[]
 readingOrder(s,blocks).forEach(i=>{
  const b=blocks[i]
  if(['h2','h3','h4'].includes(b.k))headings.push([i,taskName(b,i),b.k])
  if(b.k==='exercise'||b.exercise)ex.push([i,taskName(b,i)])
 })
 if(!headings.length)blocks.forEach((b,i)=>{if(['example','theorem','definition'].includes(b.k))headings.push([i,taskName(b,i),'h3'])})
 const pages=[...new Set(blocks.flatMap(b=>Array.from({length:1+(b.last||b.p)-b.p},(_,ix)=>b.p+ix)))].sort((a,b)=>a-b)
 outline.innerHTML=`<div class="ol-wrap"><div class="ol-caption">${opts.mode==='en'?'On this page':'本节目录'}${btn('outline','cross','关闭本节目录','guide-close')}</div>
 ${headings.length?'':`<a class="jump" href="${jump(s.id)}">${safe(label(s))}</a>`}
 ${headings.map(([i,t,k])=>`<a data-heading="${i}" class="jump ${k}" href="${jump(s.id,i)}">${safe(t)}</a>`).join('')}
 ${ex.length?'<div class="exercise-guide"></div>':''}
 ${shelf.noRaw?'':`<div class="paper-jump"><strong>${opts.mode==='en'?'Source pages':'核对原页'}</strong><div>${pages.slice(0,50).map(p=>`<button data-act="page:${s.d}:${p}">${p}</button>`).join('')}</div></div>`}</div>`
 if(ex.length)exerciseGuide(s,ex)
}
function exerciseGuide(s,items){
 const host=$('.exercise-guide',outline),en=opts.mode==='en'
 const exercises=items.map(([i,t])=>({i,n:t.replace(/^(习题 |Ex\. )/,'').trim()}))
 const pageSize=25
 let group=0,selected=-1
 host.innerHTML=`<div class="guide-title">${en?'Exercises':'习题速查'}<small>${items.length}${en?'':' 题'}</small></div>
 <form><input aria-label="题号" placeholder="${en?'Number':'输入题号'}" autocomplete="off"><button>${en?'Go':'跳转'}</button></form>
 <div class="guide-msg" role="status"></div><div class="guide-grid"></div>
 <div class="guide-pages" ${items.length<=pageSize?'hidden':''}>${btn('earlier','left','上一组')}<span></span>${btn('later','right','下一组')}</div>`
 const grid=$('.guide-grid',host),input=$('input',host)
 const prev=$('[data-act=earlier]',host),next=$('[data-act=later]',host)
 function draw(){
  const from=group*pageSize,part=exercises.slice(from,from+pageSize)
  grid.innerHTML=part.map(({i,n},idx)=>`<a data-ex="${i}" href="${jump(s.id,i)}" title="${safe(n)}">${safe(n||'·'+(from+idx+1))}</a>`).join('')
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
 $('form',host).onsubmit=event=>{
  event.preventDefault()
  const term=input.value.trim().toLowerCase()
  let found=exercises.filter(x=>term&&x.n.toLowerCase()===term)
  if(!found.length&&/^\d+$/.test(term))found=exercises.filter(x=>x.n.split('-').at(-1)===term)
  $('.guide-msg',host).textContent=found.length>1?'请按下方列表选择同号题':found.length?'':'未找到该题号'
  if(found.length===1){
   group=Math.floor(exercises.indexOf(found[0])/pageSize);draw()
   $(`[data-ex="${found[0].i}"]`,grid).click()
  }
 }
 host.highlight=i=>{
  if(selected===i)return
  selected=i
  const hit=exercises.findIndex(x=>x.i===i)
  if(hit>=0&&Math.floor(hit/pageSize)!==group){group=Math.floor(hit/pageSize);draw()}
  else mark()
 }
 draw()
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

function rowAdvice(b,s,i){
 const note=b.note?`<aside class="advice"><b>校注</b><span>${safe(b.note)}</span>${shelf.noRaw?'':`<button data-act="page:${s.d}:${b.notePage||b.p}">${ic('file',14)} 原页 ${b.notePage||b.p}</button>`}</aside>`:''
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
 return `<details class="diagram-tables"><summary>${ic('right',15)}${cn?'图中表格':'Data from the figure'} · ${t.n}</summary><div class="block-tools">${bi?'<span>复制 Markdown</span>':''}<div class="push"></div>${btns}</div><div class="data-cells">${body}</div></details>`
}
function renderPageCells(b,i){
 const k=b.k,z=b.z&&b.z!==b.e
 if(k==='table'&&z&&opts.mode==='bi'){
  const combined=pairedTable(b.z,b.e)
  if(combined)return combined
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
 const jobs=$$('.k-table,.k-code',contents).map(row=>[row,$$('.table-view,pre',row).find(x=>x.clientWidth)])
 const wide=jobs.map(([,x])=>!!x&&x.scrollWidth>x.clientWidth+2)
 const formulas=$$('.eq-pan,.production.steps,.k-math .cell',contents)
 const scrollable=formulas.map(x=>x.clientWidth&&x.scrollWidth>x.clientWidth+2)
 jobs.forEach(([row],i)=>row.classList.toggle('scrollable',wide[i]))
 formulas.forEach((pane,i)=>{
  const pan=Boolean(scrollable[i]);pane.classList.toggle('pan',pan)
  if(pan){
   pane.tabIndex=0
   pane.title=opts.mode==='en'?'Scroll horizontally to see the entire line':'横向滑动可查看完整内容'
  }else{pane.removeAttribute('tabindex');pane.removeAttribute('title')}
 })
}
function prepFlow(){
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
  x.tabIndex=0;x.role='button'
  if(x.tagName==='IMG')x.setAttribute('aria-label','放大 '+(x.alt||'插图'))
  else{
   const reason=x.classList.contains('gap')?(shelf.noRaw?'查看原件缺字说明':'原件缺字，查看 PDF 第 '+parseInt(x.dataset.gap)+' 页'):'查看校补依据'
   x.setAttribute('aria-label',(x.classList.contains('gap')?'':x.textContent+'，')+reason);x.title=reason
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
 const gap=rows.some(b=>b.e.includes('class="gap"')),links=s.l
 const title=s.t===s.e?`<h1>${safe(s.t)}</h1>`:`<h1 class="cn">${safe(s.t)}</h1><h1 class="en" lang="en">${safe(s.e)}</h1>`
 let parts=rows.map((b,i)=>{
  if(b.merged!=null)return '<span class="block-anchor" data-i="'+i+'" id="b'+i+'" data-target="'+b.merged+'"></span>'
  const k=b.k, tag=b.a||'',pg=b.p
  const trans=b.z&&b.z!==b.e
  const full=k==='table'||k==='code'||k==='math'||k==='figure'
  const shared=!trans||k==='code'||k==='figure'
  const lead=i===0||rows[i-1].p!==pg
  const saved=!!opts.marks[s.id+':'+i]
  const inside=renderPageCells(b,i)
  const mark=btn('mark:'+i,'mark',saved?'查看书签或笔记':'添加书签或笔记','pin'+(saved?' saved':''),'tabindex="-1"')
  const page=shelf.noRaw?'':`<button class="pg${lead?' visible':''}" data-act="page:${s.d}:${pg}" ${lead?'':'tabindex="-1"'} aria-label="核对 PDF 第 ${pg} 页" title="核对 PDF 第 ${pg} 页">${pg}</button>`
  const tableTools=k==='table'?(opts.mode==='bi'&&trans?`<span>复制 Markdown</span><button data-act="copy:${i}:zh">${ic('copy',14)} 中文</button><button data-act="copy:${i}:en">${ic('copy',14)} EN</button>`:`<button data-act="copy:${i}">${ic('copy',14)} 复制 Markdown</button>`):''
  const codeTools=k==='code'?`${trans?`<button class="code-switch" data-act="comment:${i}">${opts.mode==='en'?'看中文注释':'看英文注释'}</button>`:''}<button data-act="copy:${i}">${ic('copy',14)} 复制</button>`:''
  const toolbar=k==='code'||k==='table'?`<div class="block-tools"><span>${k==='code'?(key==='net'?'代码与输出':'伪代码与程序'):'表格'}</span><div class="push"></div>${tableTools}${codeTools}</div>`:''
  const aside=k==='aside'&&!opts.margin
  const title=aside?text(opts.mode==='en'?b.e:b.z||b.e):''
  const cells=`<div class="cells">${inside}</div>`
  const body=aside?`<details class="aside-drop"><summary>${ic('right',14)}<b>${opts.mode==='en'?'Note':'边注'}</b><span>${safe(title.slice(0,80))}</span></summary>${cells}</details>`:cells
  return `<section id="b${i}" data-i="${i}" data-p="${pg}" data-a="${safe(tag)}" class="row k-${k} ${shared?'single':'paired'}${full?' wide':''}${saved?' marked':''}">
  <div class="marginal">${page}${mark}</div>${toolbar}${b.verbatim?'<div class="verbatim">此段保留英文原文</div>':''}${body}${diagramTable(b,i)}${rowAdvice(b,s,i)}${related(b.l)}${saved&&opts.marks[s.id+':'+i].note?`<button class="note-line" data-act="mark:${i}">${ic('mark',13)}${safe(opts.marks[s.id+':'+i].note)}</button>`:''}</section>`
 })
 const aliases=rows.map(()=>[])
 rows.forEach((b,i)=>{if(b.merged!=null)aliases[b.merged].push(parts[i])})
 const view=readingOrder(s,rows).map(idx=>rows[idx].merged!=null?'':parts[idx].replace(/^(<section[^>]*>)/,'$1'+aliases[idx].join(''))).join('')
 const nextCard=(r,back)=>r?`<a href="${jump(r.id)}" class="${back?'older':'newer'}"><small>${back?'上一节':'下一节'}</small><b>${back?ic('left',16):''}${safe(label(r))}${back?'':ic('right',16)}</b></a>`:'<span></span>'
 return `<article id="article">
 <div class="chapter-top"><a href="#book/${key}/${vol}">${safe(docName(s))}</a>${ic('right',14)}<span>${safe(group(s))}</span></div>
 <div class="titleblock">${title}</div>
 <div class="topline">${shelf.noRaw?'':`<button data-act="page:${s.d}:${s.p}">${ic('file',15)} PDF ${s.p===s.z?s.p:s.p+'–'+s.z}</button>`}
 ${referenceButton(s)}${related(links)}<div class="push"></div><button class="ol-open" data-act="outline">${ic('list',17)} 本节导航</button>
 ${btn('mark:0','mark','为本节做书签','chapter-pin'+(opts.marks[s.id+':0']?' saved':''))}</div>
 ${gap?`<div class="micro-warning">${ic('info',15)}<button data-act="about">${shelf.noRaw?'原版第 9 版底本存在局部缺字或缺式，无法确证处以 〔…〕 标注。':'原件有缺字或缺式。点 〔…〕 查看相应原页。'}</button></div>`:''}
 <div class="lang-head"><span>中文新译</span><span>English</span></div>
 <div id="flow">${view}</div>
 <nav class="pager">${nextCard(prev,true)}${nextCard(next,false)}</nav>
 <div class="end"><a href="#book/${key}/${vol}">${ic('list',16)} 返回目录</a><button data-act="top">回到页首 ↑</button></div>
 </article>`
}
function savePosition(){
 if(!current||!ready||!blocks.length)return
 const node=by('b'+lastBlock)
 const spot={sid:current.id,i:lastBlock,offset:node?Math.round(node.getBoundingClientRect().top):0}
 opts.recent[family(current.k)]=spot
 opts.spots[bucket(current.d)]=spot;opts.last=spot;save()
}
function toBlock(i,flash=false,trace=''){
 const target=by('b'+(blocks[i]?.merged??i))
 if(!target){window.scrollTo(0,0);return}
 const detail=$('.aside-drop',target);if(detail)detail.open=true
 const spot=/^\d+-\d+$/.test(trace)&&$$('[data-gap]',target).find(t=>t.dataset.gap===trace&&t.getClientRects().length)
 if(spot){
  spot.scrollIntoView({block:'center'})
  spot.focus({preventScroll:true})
  spot.classList.add('found-word')
  setTimeout(()=>spot.classList.remove('found-word'),3500)
 }else target.scrollIntoView({block:'start'})
 if(flash){
  target.classList.add('focus-row')
  setTimeout(()=>target.classList.remove('focus-row'),1800)
 }
}
function hidePanel(){
 if(outline&&outlineHome&&outline.parentElement!==outlineHome)outlineHome.prepend(outline)
 for(const el of $$('[data-act=outline][aria-controls]'))el.setAttribute('aria-expanded','false')
 document.body.classList.remove('show-nav','show-ol');if(by('veil'))by('veil').hidden=true
}
function togglePanel(which){
 const cls='show-'+which,open=document.body.classList.contains(cls)
 hidePanel()
 if(!open){
  if(which==='ol'){
   document.body.append(outline)
   for(const el of $$('[data-act=outline][aria-controls]'))el.setAttribute('aria-expanded','true')
   $('.guide-close',outline)?.focus({preventScroll:true})
  }
  document.body.classList.add(cls);by('veil').hidden=false
 }
}
async function route(){
 const hash=location.hash.slice(1)
 if(hash==='content'||hash==='VPContent'){contents.focus();return}
 const task=++epoch
 if(media.open)media.close()
 if(modal.open)modal.close()
 hidePanel();clearTimeout(clock)
 const [kind,id,n,trace]=hash.split('/')
 if(kind==='read'&&current?.id===id&&blocks.length&&ready){
  toBlock(n==null?null:Number(n),n!=null,trace);sync();return
 }
 savePosition();ready=false;current=null;lastHead=null;lastBlock=0;blocks=[]
 const s=kind==='read'&&table.get(id)
 document.body.classList.toggle('reading',!!s);toc.hidden=outline.hidden=!s
 by('progress').style.transform='scaleX(0)';apply();window.scrollTo(0,0)
 if(s){
  current=s;activeShelf=family(s.k)
  document.title=label(s)+' · '+books[activeShelf].name
  head(s);navPanel(s);contents.innerHTML='<p class="loading">正在打开章节…</p>'
  try{
   const data=await fetchSection(s.id)
   if(task!==epoch)return
   blocks=data;contents.innerHTML=sectionHTML(s,blocks);outlinePanel(s)
   prepFlow()
   await document.fonts.ready
   if(task!==epoch)return
   overflowHints()
   const resume=opts.last
   if(task===1&&n==null&&resume?.sid===s.id&&performance.getEntriesByType('navigation')[0]?.type==='reload'){
    toBlock(resume.i)
    const el=by('b'+resume.i)
    if(el&&Number.isFinite(resume.offset))window.scrollBy(0,el.getBoundingClientRect().top-resume.offset)
   }else if(n!=null)toBlock(Number(n),true,trace)
   ready=true;sync()
  }catch(e){
   if(task!==epoch)return
   contents.innerHTML=`<div class="error"><h2>未能打开这节内容</h2><p>${safe(e.message)}</p><p>请把入口文件和“书库”文件夹放在一起。</p><a href="#home">回到书架</a></div>`
   console.error(e)
  }
 } else{
  activeShelf=''
  if(kind==='book'&&books[id])bookView(id,n)
  else shelfView()
  if(kind==='source'&&/^\d+$/.test(id)&&doc[+id]&&/^\d+$/.test(n||'')&&n>=1&&n<=doc[+id].pages)source(+id,+n,'',trace)
  ready=true
 }
}
function sync(){
 if(!ready||!current)return
 const top=window.scrollY,full=document.documentElement.scrollHeight-innerHeight
 by('progress').style.transform='scaleX('+(full>0?Math.min(1,Math.max(0,top/full)):1)+')'
 const list=by('flow').children
 let lo=0,hi=list.length-1
 const edge=innerWidth<960?75:100
 while(lo<hi){let mid=(lo+hi+1)>>1;if(list[mid].getBoundingClientRect().top<=edge)lo=mid;else hi=mid-1}
 // The last few exercises may be too close to the end to align at the top.
 if(top>=full-2){
  const anchor=location.hash.split('/')[2]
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
 const guide=$('.exercise-guide',outline)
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
 if(hl!==lastHead){lastHead?.classList.remove('now');hl?.classList.add('now');lastHead=hl}
 clearTimeout(clock);clock=setTimeout(savePosition,400)
}
let frame=false
window.addEventListener('scroll',()=>{if(frame)return;frame=true;requestAnimationFrame(()=>{frame=false;sync()})},{passive:true})
window.addEventListener('pagehide',savePosition)
document.addEventListener('visibilitychange',()=>{if(document.hidden)savePosition()})
window.addEventListener('hashchange',route)


function popup(title,body,style=''){
 modal.className=style
 modal.innerHTML=`<div class="dialog-h"><h2>${safe(title)}</h2>${btn('close','cross','关闭')}</div><div class="dialog-b">${body}</div>`
 if(!modal.open)modal.showModal()
 $('.dialog-b',modal).scrollTop=0
}
function showPrefs(){
 const row=(title,field,labels,values)=>`<div class="pref"><span>${title}</span><div class="seg">${labels.map((v,i)=>pick('set:'+field+':'+values[i],v,opts[field]===values[i])).join('')}</div></div>`
 popup('阅读设置',`<div class="pref"><span>正文字号</span><div class="size-step">${btn('size:-1','minus','缩小字号')}<b>${opts.size}</b>${btn('size:1','plus','增大字号')}</div></div>
 ${row('字体','face',['衬线','无衬线'],['serif','sans'])}
 ${row('行距','leading',['紧凑','标准','舒展','宽松'],[1.58,1.75,1.85,2.08])}
 ${row('栏宽','width',['窄','标准','宽'],['narrow','standard','broad'])}
 ${row('纸色','tone',['白昼','暖纸','深色'],['day','cream','dark'])}
 ${row('边注','margin',['展开','折叠'],[true,false])}
 <div class="tools-row"><button data-act="marks">${ic('mark',15)} 书签与笔记</button><button data-act="mark:${lastBlock}">标记当前段落</button></div>
 <div class="tools-row"><button data-act="reset">恢复默认</button><button data-act="about">版本与校对说明</button></div>
 <div class="tools-row"><button data-act="md">${ic('download',15)} 导出本节 Markdown</button><button data-act="print">打印本节</button></div>`,'settings')
}
function about(){
 const missing=(shelf.gapCount||0)-Object.keys(shelf.gaps||{}).length
 const bookCount=Object.keys(books).length
 const hasSup=Object.keys(doc).length>bookCount
 const leadScope=bookCount===1?(Object.values(books)[0].name+(hasSup?'及配套资料':'正文')):'三本教材及配套资料'
 const netBlock=books.net&&shelf.netSource?`<h3>《计算机网络》原件缺项</h3>
 <p>第 9 版底本共 911 页，止于 IPsec 实验。目录中的部分访谈、章末作业和参考文献在原件中没有相应正文。正文中也有空白、截字和残式。</p>
 <p><span class="restored">带点线的内容</span>为依据同册图表、文字或程序校补的 ${Object.keys(shelf.gaps||{}).length.toLocaleString('en-US')} 处${shelf.noRaw?'':'，点击可以查看依据'}。还有 ${missing.toLocaleString('en-US')} 处疑似缺口保留 <span class="gap">[…]</span>${shelf.noRaw?'':'，可点开原页'}。无法确认的内容未作猜补。</p>
 <details><summary>查看目录与正文的差异</summary><ul>${shelf.netSource.listedButNoSeparateText.map(v=>`<li>${safe(v.title)} ${shelf.noRaw?`<span>（原目录第 ${v.pages[0]} 页）</span>`:`<button data-act="page:26:${v.pages[0]}">目录第 ${v.pages[0]} 页</button>`}</li>`).join('')}</ul></details>`:''
 const netCompare=books.net?`<p>《计算机网络》另有 ${shelf.editionNotes||0} 条逐段参校记录。点段落末的“参校”可查看两版在术语、例题条件和数字上的差异。</p>`:''
 const verLinks=shelf.noRaw?'':Object.entries(shelf.versions||{}).filter(([k])=>books[k]).map(([k,v])=>`<a target="_blank" rel="noopener" href="${referencePath(k,1)}">${ic('book',15)} ${books[k].name} · 中文第 ${v.edition} 版 ${ic('go',13)}</a>`).join('')
 popup('版本与校对说明',`<div class="about">
 <div class="tools-row"><a class="start" href="校对记录.html" target="_blank" rel="noopener">按章节或页码查校对记录 ${ic('go',15)}</a></div>
 <h3>中英对读</h3><p>${safe(leadScope)}均取自英文原版底本。中文为本次新译，未经出版社审定。选择“中英对照”可逐段阅读，图形和纯公式共用一份。部分程序支持切换注释语言。图内文字、书目条目与部分程序保留原貌。${shelf.originalPassages?`另有 ${shelf.originalPassages} 段涉及密码破译等内容，仅呈现底本原文。`:''}</p>
 <p>${shelf.noRaw?'带源码的行内公式可点按复制 LaTeX。点按独立公式或插图可放大查看，表格上方也有放大入口。章末习题的答案链接只指向实际收录的解答。':'页码按 PDF 文件顺序计数。点击段落旁的数字可核对原页，点击图片可放大。章末习题的答案链接只指向实际收录的解答。'}</p>
 ${netBlock}
 ${verLinks||netCompare?`<h3>中文参校说明</h3>
 <p>中文译本仅用于比较术语、章节和排印差异。章节编号和习题随版本变化，阅读版始终依据英文原件。</p>${netCompare}
 ${verLinks?`<div class="version-list">${verLinks}</div>`:''}`:''}
 <h3>原页校注</h3><p>底本里的疑似误植保留原貌，正文旁给出校注，便于查对。发现并核对的问题可从这里定位。</p>
 <details><summary>查看 ${shelf.annotations?.length||0} 条校注</summary><ol class="advice-list">${(shelf.annotations||[]).filter(([id])=>table.has(id)).map(([id,i,p,body])=>`<li><a href="${jump(id,i)}">${safe(books[family(table.get(id).k)].name)} · ${safe(table.get(id).t)} · PDF ${p}</a><div>${safe(body)}</div></li>`).join('')}</ol></details>
 <h3>Markdown 文稿</h3><p>两种语言的分节文件位于“书库 / 文稿”，可从“目录.md”进入。普通表格可以复制为 Markdown，含跨行、跨列或颜色标记的表格保留 HTML。设置面板还可以导出当前阅读模式的整节内容。</p>
 <h3>保存与备份</h3><p>书签、笔记与进度保存在当前浏览器。网页版和离线版的记录分开保存。更换浏览器或清除数据前，可在书签面板导出书签与笔记。离线使用时请将入口文件和“书库”文件夹一起保留。</p>
 <div class="hotkeys"><span><kbd>Ctrl K</kbd> 搜索</span><span><kbd>M</kbd> 标记当前段落</span><span><kbd>←</kbd> <kbd>→</kbd> 上下节</span><span><kbd>Esc</kbd> 关闭浮层</span></div>
 </div>`,'info-box')
}
const marked=(t,q)=>{if(!q)return safe(t);const i=t.toLocaleLowerCase().indexOf(q.toLocaleLowerCase());return i<0?safe(t):safe(t.slice(0,i))+'<mark>'+safe(t.slice(i,i+q.length))+'</mark>'+safe(t.slice(i+q.length))}
function search(){
 const book=activeShelf||'*'
 popup('搜索',`<div class="querybox">${ic('search')}<input type="search" id="query" spellcheck="false" autocomplete="off" placeholder="搜索中文、英文、题号或小节"><kbd>Esc</kbd></div>
 <div class="search-tabs"><button data-act="scope:*" class="${book==='*'?'chosen':''}">全部</button>${Object.keys(books).map(k=>`<button data-act="scope:${k}" class="${book===k?'chosen':''}">${books[k].name}</button>`).join('')}</div>
 <div id="search-status"></div><div class="results"></div>`,'search-dlg')
 const q=by('query');q.dataset.scope=book;q.focus();q.oninput=()=>{clearTimeout(q.timer);q.timer=setTimeout(runSearch,145)}
 q.onkeydown=e=>{if(e.isComposing)return;if(e.key==='Enter'){$('.results a',modal)?.click();e.preventDefault()}else if(e.key==='ArrowDown'){e.preventDefault();$('.results a',modal)?.focus()}}
 runSearch()
}
function result(sid,q='',row=null,desc=''){
 const s=table.get(sid),k=family(s.k)
 return `<a class="hit ${k}" href="${jump(sid,row)}"><span class="hit-origin">${books[k].name} · ${parts[bucket(s.d)][0]}</span><strong>${marked(s.t,q)}</strong>
 ${desc?`<p>${marked(desc,q)}</p>`:s.e!==s.t?`<p lang="en">${marked(s.e,q)}</p>`:''}</a>`
}
async function runSearch(){
 const seq=++searchTask,q=by('query')
 if(!q)return
 const scope=q.dataset.scope,term=q.value.trim(),find=term.toLocaleLowerCase()
 const area=$('.results',modal),status=by('search-status')
 const keys=scope==='*'?Object.keys(books):[scope]
 if(!term){
  status.textContent='章节入口'
  area.innerHTML=keys.map(k=>result(books[k].sample)).join('')
  return
 }
 const titleRows=routes.filter(s=>keys.includes(family(s.k))&&(s.e+' '+s.t).toLocaleLowerCase().includes(find))
 titleRows.sort((a,b)=>Number(!(a.t+' '+a.e).toLowerCase().startsWith(find))-Number(!(b.t+' '+b.e).toLowerCase().startsWith(find)))
 const titles=titleRows.slice(0,9).map(s=>result(s.id,term)).join('')
 area.innerHTML=titles;status.textContent='正在检索正文…'
 try{
  await Promise.all(keys.map(k=>indexCache[k]?null:loadFile('search/'+k)))
  if(seq!==searchTask||!modal.open||!q.isConnected)return
  let hits=0,body=[],seen=new Set()
  for(const k of keys){
   const data=indexCache[k]
   for(const [id,texts] of data){
    let count=0
    for(let i=0;i<texts.length;i++){
     const s=texts[i],at=s.toLowerCase().indexOf(find)
     if(at<0)continue
     hits++
     if(body.length>=85||count>6)continue
     const start=Math.max(s.lastIndexOf('\n',at)+1,at-45),right=s.indexOf('\n',at),end=Math.min(right===-1?s.length:right,at+term.length+80)
     const desc=s.slice(start,end)
     const key=id+':'+desc
     if(seen.has(key))continue
     seen.add(key);count++
     body.push(result(id,term,i,(start>0&&s[start-1]!=='\n'?'…':'')+desc+(end<s.length&&s[end]!=='\n'?'…':'')))
    }
   }
  }
  status.textContent=`${titleRows.length} 个标题 · ${hits.toLocaleString('en-US')} 段正文`+((body.length<hits||titleRows.length>9)?' · 显示部分结果，可输入更多关键词':'')
  area.innerHTML=titles+body.join('')||'<p class="empty">没有找到匹配内容。</p>'
 }catch(e){status.textContent='未能载入搜索索引，请确认书库文件夹完整。'}
}
function showMarks(){
 const marks=Object.values(opts.marks).filter(m=>table.has(m.sid)).sort((a,b)=>b.updated-a.updated)
 popup('书签与笔记',`<div class="mark-list">${marks.map(m=>`<div>${result(m.sid,'',m.i,m.note||m.label)}${btn('delete:'+m.sid+':'+m.i,'cross','移除书签')}</div>`).join('')||'<p class="empty">将指针移到段落旁，点书签图标即可标记这一段，或写下笔记。</p>'}</div><div class="tools-row"><button data-act="backup">${ic('download',15)} 导出书签</button><button data-act="import">导入书签</button><input id="marksfile" type="file" accept=".json" hidden></div>`,'bookmarks')
 by('marksfile').onchange=async e=>{
  const f=e.target.files[0];if(!f||f.size>8e6)return toast('文件过大')
  try{
   const list=JSON.parse(await f.text());if(!Array.isArray(list))throw Error()
   let count=0
   for(const a of list){
    const s=table.get(a.sid);if(!s||!Number.isInteger(a.i)||a.i<0||a.i>=s.n)continue
    const key=s.id+':'+a.i
    if(opts.marks[key]&&opts.marks[key].updated>a.updated)continue
    opts.marks[key]={sid:s.id,i:a.i,label:String(a.label||'').slice(0,120),note:String(a.note||'').slice(0,4000),updated:Number(a.updated)||Date.now()};count++
   }
   save();showMarks();toast('已导入 '+count+' 条书签');refreshRows()
  }catch{toast('无法读取书签备份')}
 }
}
function showMark(i){
 if(!current||!blocks[i])return
 const key=current.id+':'+i,old=opts.marks[key],b=blocks[i]
 const label=(text(b.z||b.e)||b.a||'原书插图').slice(0,99)
 popup(old?'编辑笔记':'添加书签',`<div class="clip">${safe(current.t)} · PDF ${b.p}</div><p class="quote-note">${safe(label)}</p>
 <textarea maxlength="4000" id="memo" placeholder="写下笔记（可选）">${safe(old?.note||'')}</textarea>
 <div class="tools-row"><button data-act="${old?'remove:'+i:'close'}">${old?'移除书签':'取消'}</button><button class="primary" data-act="store:${i}">保存书签</button></div>`,'note-box')
 by('memo').focus()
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
 media.setAttribute('aria-label',math?'公式查看器':'表格查看器')
 media.innerHTML=`<div class="media-head">
  <strong>${math?'公式':'表格'}</strong><div class="push"></div>
  ${math?'<button class="detail-copy">复制 LaTeX</button>':''}
  ${btn('zoom:-1','minus','缩小')}<output></output>${btn('zoom:1','plus','放大')}
  <button data-act="fit" class="detail-fit">适宽</button>
  ${btn('hide-media','cross','关闭')}</div>
  <div class="detail-viewport" tabindex="0"><div class="detail-paper"></div></div>`
 const pane=$('.detail-viewport',media),paper=$('.detail-paper',pane)
 const baseSize=Math.max(16,opts.size)
 if(math){
  const wrapper=document.createElement('div')
  wrapper.className='detail-math'
  wrapper.dataset.tex=source.dataset.tex
  wrapper.dataset.display='1'
  paper.append(wrapper);renderTypography(paper)
  const button=$('.detail-copy',media)
  button.onclick=async()=>{if(await copyText(source.dataset.tex))button.textContent='已复制'}
  wrapper.onclick=()=>button.click()
  wrapper.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();button.click()}}
 }else{
  const cells=$$('.table-view',source).filter(el=>el.clientWidth)
  for(const cell of cells){
   const copy=cell.cloneNode(true)
   copy.removeAttribute('tabindex')
   for(const node of $$('[id]',copy))node.removeAttribute('id')
   for(const node of $$('table',copy)){delete node.dataset.fit;node.style.removeProperty('--table-font')}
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
     stack.style.width=Math.max(190,Math.min(740,pane.clientWidth-80))+'px'
     if(grid.caption)stack.append(grid.caption.cloneNode(true))
     for(const row of grid.tBodies[0].rows){
      const record=document.createElement('dl')
      for(const cell of row.cells){
       const term=document.createElement('dt'),value=document.createElement('dd')
       term.innerHTML=grid.rows[0].cells[cell.cellIndex].innerHTML;value.innerHTML=cell.innerHTML
       record.append(term,value)
      }
      stack.append(record)
     }
     grid.after(stack)
    }else $('.table-records',paper)?.remove()
    grid.hidden=on
    switcher.textContent=on?'原表':'逐行'
    switcher.setAttribute('aria-pressed',String(on))
    scale=1;paper.style.zoom=1;$('output',media).value='100%'
    pane.scrollTo(0,0)
   }
  }
 }
 media.showModal()
 let scale=1
 function change(dir){
  const x=(pane.scrollLeft+pane.clientWidth/2)/pane.scrollWidth
  const y=(pane.scrollTop+pane.clientHeight/2)/pane.scrollHeight
  if(dir===0){
   paper.style.zoom=1
   scale=Math.min(1.6,Math.max(.35,(pane.clientWidth-34)/paper.offsetWidth))
  }else scale=Math.min(4,Math.max(.35,scale*(dir>0?1.25:.8)))
  paper.style.zoom=scale
  $('output',media).value=Math.round(scale*100)+'%'
  pane.scrollTo(pane.scrollWidth*x-pane.clientWidth/2,pane.scrollHeight*y-pane.clientHeight/2)
 }
 paper.style.fontSize=baseSize+'px'
 media.changeScale=change
 media.refit=()=>change(0)
 $('output',media).value='100%'
 if(math&&paper.offsetWidth<pane.clientWidth-34)change(0)
 pane.scrollTo(0,0);pane.focus({preventScroll:true})
}
function largeImage(t){
 media.dataset.trace=''
 media.className='lightbox';media.dataset.doc='';media.dataset.page=t.closest('.row')?.dataset.p||''
 const src=t.getAttribute('src')
 const alt=t.getAttribute('alt')||'插图'
 const figures=$$('#flow .k-figure img').filter(el=>el.getClientRects().length)
 const pos=figures.indexOf(t)
 const gallery=pos>=0&&figures.length>1
 media.move=gallery?step=>{if(figures[pos+step])largeImage(figures[pos+step])}:null
 media.setAttribute('aria-label',alt)
 media.innerHTML=`<div class="media-head"><span class="headline">${safe(alt)}</span><div class="push"></div>
 ${gallery?`${btn('image:-1','left','上一幅','',pos?'':'disabled')}<small aria-live="polite">${pos+1} / ${figures.length}</small>${btn('image:1','right','下一幅','',pos===figures.length-1?'disabled':'')}`:''}
 ${shelf.noRaw?'':btn('source-img','file','核对原页')}${btn('zoom:-1','minus','缩小')}${btn('fit','expand','适应窗口或实际尺寸')}${btn('zoom:1','plus','放大')}${btn('hide-media','cross','关闭')}</div>
 <div class="media-body"><img id="viewer-img" draggable="false" src="${safe(src)}" alt="${safe(alt)}"></div>
 <p class="plate-caption">${safe(alt)}</p>`
 if(!media.open)media.showModal()
 installZoom(false)
 $('[data-act="hide-media"]',media).focus({preventScroll:true})
}
let zoomFit=0,panning=false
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
 const img=by('viewer-img'),wrap=img.parentElement
 function fit(){
  if(!img.isConnected||!img.naturalWidth)return
  const w=wrap.clientWidth-32,h=wrap.clientHeight-26
  zoomFit=Math.min(w,h*img.naturalWidth/img.naturalHeight)
  if(!isPage)zoomFit=Math.min(zoomFit,Math.max(img.naturalWidth*1.2,Math.min(560,w)))
  const width=isPage?Math.min(w,Math.max(zoomFit,Math.min(870,w))):zoomFit
  img.style.width=Math.round(width)+'px';wrap.scrollTop=wrap.scrollLeft=0
  locateGap(true)
 }
 media.refit=fit
 img.onload=fit;if(img.complete)fit()
 wrap.onwheel=e=>{if(e.ctrlKey){e.preventDefault();zoomBy(e.deltaY>0?-1:1)}}
 let down
 wrap.onpointerdown=e=>{if(e.pointerType==='touch')return;panning=false;down=[e.clientX,e.clientY,wrap.scrollLeft,wrap.scrollTop];wrap.setPointerCapture(e.pointerId)}
 wrap.onpointermove=e=>{if(!down)return;const dx=e.clientX-down[0],dy=e.clientY-down[1];if(Math.abs(dx)+Math.abs(dy)>3)panning=true;wrap.scrollTo(down[2]-dx,down[3]-dy)}
 wrap.onpointerup=e=>{if(down&&!panning&&e.button===0)zoomBy(img.width>zoomFit*1.8?0:1);down=null}
 wrap.onpointercancel=()=>{down=null}
}
function zoomBy(dir){
 if(media.classList.contains('reader-detail')){media.changeScale?.(dir);return}
 const img=by('viewer-img');if(!img)return
 const w=img.parentElement,was=img.width
 const width=dir===0?(Math.abs(was-zoomFit)<3?Math.max(was*1.3,img.naturalWidth):zoomFit):Math.min(6200,Math.max(70,was*(dir<0?.79:1.27)))
 const x=(w.scrollLeft+w.clientWidth/2)/Math.max(w.clientWidth,w.scrollWidth),y=(w.scrollTop+w.clientHeight/2)/Math.max(w.clientHeight,w.scrollHeight)
 img.style.width=Math.round(width)+'px'
 locateGap()
 w.scrollTo(w.scrollWidth*x-w.clientWidth/2,w.scrollHeight*y-w.clientHeight/2)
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
function goSection(step){
 if(!current)return
 const target=sections[bucket(current.d)][order[current.id]+step]
 if(target)location.hash=jump(target.id)
 else toast(step<0?'已是本册开头':'已是本册末尾')
}
function redraw(action){
 const i=lastBlock,top=current?by('b'+i)?.getBoundingClientRect().top:null
 apply();save()
 if(action==='mode'&&current){
  head(current);navPanel(current);outlinePanel(current);refreshRows();document.title=label(current)+' · '+books[family(current.k)].name
 }else if(action==='tone')head(current)
 else if(action==='margin'&&current)refreshRows()
 if(current&&top!=null){overflowHints();window.scrollBy(0,by('b'+i).getBoundingClientRect().top-top);sync()}
}
function act(s,trigger){
 const [op,x,y]=s.split(':')
 switch(op){
  case 'nav':if(innerWidth<960){$('.VPSidebar.open')?$('.VPBackdrop')?.click():$('.VPLocalNav .menu')?.click()}else{opts.nav=!opts.nav;redraw('nav')}break
  case 'outline':togglePanel('ol');break
  case 'close':modal.close();break
  case 'hide-media':media.close();break
  case 'top':window.scrollTo(0,0);break
  case 'page':source(+x,+y,'',trigger?.dataset.trace);break
  case 'source':if(current)source(current.d,blocks[lastBlock]?.p||current.p);break
  case 'source-img':if(current)source(current.d,+media.dataset.page);break
  case 'prev-page':case 'next-page':source(+media.dataset.doc,+media.dataset.page+(op==='next-page'?1:-1));break
  case 'fit':zoomBy(0);break
  case 'zoom':zoomBy(+x);break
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
  case 'mode':opts.mode=x;redraw('mode');break
  case 'tone':opts.tone=opts.tone==='dark'?'day':'dark';redraw('tone');break
  case 'set':
   opts[x]=x==='leading'?Number(y):x==='margin'?y==='true':y
   redraw(x);showPrefs();break
  case 'size':opts.size=Math.max(14,Math.min(27,opts.size+Number(x)));redraw('size');showPrefs();break
  case 'reset':opts={...defaults,marks:opts.marks,last:opts.last,spots:opts.spots,recent:opts.recent};redraw('mode');showPrefs();break
  case 'search':search();break
  case 'scope':
   $$('.search-tabs button',modal).forEach(b=>b.classList.toggle('chosen',b===trigger))
   by('query').dataset.scope=x;by('query').focus();runSearch();break
  case 'marks':showMarks();break
  case 'mark':showMark(+x);break
  case 'store':{
   const b=blocks[+x]
   opts.marks[current.id+':'+x]={sid:current.id,i:+x,label:(text(b.z||b.e)||b.a||'插图').slice(0,96),updated:Date.now(),note:by('memo').value.trim()}
   save();modal.close();refreshRows();toast('书签已保存');break
  }
  case 'delete':case 'remove':{
   const key=op==='delete'?x+':'+y:current.id+':'+x
   if(opts.marks[key]?.note&&!confirm('移除此书签和笔记？'))return
   delete opts.marks[key];save();refreshRows();if(op==='delete')showMarks();else modal.close();break
  }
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
   }else copyText(readableCode($('pre',node)))
   break
  }
  case 'md':exportMD();modal.close();break
  case 'print':modal.close();window.print();break
 }
}
document.addEventListener('click',e=>{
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
  if(anchor.hash===location.hash&&anchor.pathname===location.pathname){e.preventDefault();route()}
  if(modal.open)modal.close();hidePanel();return
 }
 const qt=t.closest('#flow [data-tex]')
 if(qt&&!window.getSelection()?.toString()){
  if(qt.matches('.tex-display')||qt.closest('.k-math'))openDetail(qt)
  else copyText(qt.dataset.tex)
  return
 }
 if(t.closest('#flow img')){largeImage(t.closest('img'));return}
 const gap=t.closest('#flow [data-gap]')
 if(gap){
  const id=gap.dataset.gap,v=shelf.gaps?.[id],p=parseInt(id)
  if(shelf.noRaw){
   const note=v?`<div class="restored-sample">${safe(gap.textContent)}</div><p>${safe(v[1])}</p>`:
    '<p>底本此处留白或截断，未找到足以恢复内容的同册依据。阅读版保留缺口标记。</p>'
   popup(v?'校补依据':'原件缺字说明',`<div class="evidence-box"><p>英文原版第 ${p} 页</p>${note}</div>`)
   return
  }
  if(v)popup('原书校补依据',`<div class="evidence-box"><div class="restored-sample">${gap.innerHTML}</div><p>${safe(v[1])}</p><div class="tools-row"><button data-act="page:26:${p}" data-trace="${id}">缺口原页 ${p}</button><button class="primary" data-act="page:26:${v[0]}">依据原页 ${v[0]}</button></div></div>`)
  else source(26,p,'本处在所提供的原文件中留白或截断，未找到足以恢复的同册依据。',id)
 }
})
document.addEventListener('keydown',e=>{
 if(e.isComposing)return
 const tgt=e.target instanceof Element?e.target:null
 if(media.open){
  if(tgt?.tagName==='INPUT')return
  if(media.move&&['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();media.move(e.key==='ArrowLeft'?-1:1)}
  if(['ArrowLeft','ArrowRight'].includes(e.key)&&media.classList.contains('source')){e.preventDefault();act(e.key==='ArrowLeft'?'prev-page':'next-page')}
  if(['+','=','-','0'].includes(e.key)&&!e.ctrlKey)zoomBy(e.key==='-'?-1:e.key==='0'?0:1)
  return
 }
 if((e.ctrlKey||e.metaKey)&&e.key.toLowerCase()==='k'){e.preventDefault();search();return}
 if(modal.open){
  if(tgt?.closest('.results')&&['ArrowDown','ArrowUp'].includes(e.key)){
   e.preventDefault()
   const t=e.key==='ArrowUp'?tgt.previousElementSibling:tgt.nextElementSibling
   if(t)t.focus();else if(e.key==='ArrowUp')by('query')?.focus()
  }
  return
 }
 if(e.key==='Escape')hidePanel()
 if(e.altKey||e.metaKey||e.ctrlKey||e.shiftKey||tgt?.closest('input,select,textarea'))return
 if(current&&e.key.toLowerCase()==='m'){
  e.preventDefault()
  showMark(Number(tgt?.closest('.row')?.dataset.i??lastBlock))
  return
 }
 if(e.key==='/'&&document.activeElement?.tagName!=='BUTTON'){e.preventDefault();search();return}
 if((e.key==='Enter'||e.key===' ')&&tgt?.closest('#flow img,#flow [data-gap],#flow [data-tex]')){e.preventDefault();tgt.click();return}
 if(current&&!tgt?.closest('.k-table,.k-code,.k-math,.exercise-guide,.eq-pan,.production')){
  if(e.key==='ArrowLeft'||e.key==='ArrowRight'){e.preventDefault();goSection(e.key==='ArrowLeft'?-1:1)}
 }
})
window.addEventListener('resize',()=>{if(innerWidth>=1280&&opts.mode!=='bi')hidePanel();overflowHints();sync();locateGap();if(media?.open)media.refit?.()})
document.addEventListener('toggle',e=>{
 if(e.target instanceof Element&&e.target.matches('details')&&e.target.open&&e.target.closest('#flow'))overflowHints()
},true)
let lastMeasure=0,booted=false
function boot(){
 if(booted)return
 menu=by('bar');contents=by('content');toc=by('toc');outline=by('outline');modal=by('modal');media=by('media')
 if(!menu||!contents||!toc||!outline)return
 booted=true
 const mobile=$('.VPLocalNav .container')
 if(mobile)mobile.querySelector('.menu')?.insertAdjacentHTML('afterend',`
   <button class="mobile-guide" data-act="outline" aria-controls="outline" aria-expanded="false">本节目录 ${ic('down',13)}</button>
   <button class="reading-aa" data-act="prefs" aria-label="阅读设置">Aa</button>
   <button class="mobile-marks" data-act="marks" aria-label="书签与笔记">${ic('mark',17)}</button>`)
 outlineHome=outline.parentElement
 toc.addEventListener('click',ev=>{
  const t=ev.target instanceof Element?ev.target:null
  const el=t?.closest('[data-act]')
  if(el){ev.preventDefault();ev.stopPropagation();act(el.dataset.act,el)}
  if(innerWidth<960&&t?.closest('a')&&$('.VPSidebar.open'))$('.VPBackdrop')?.click()
 })
 const observer=new ResizeObserver(entries=>{
  const width=Math.round(entries[0].contentRect.width)
  if(width!==lastMeasure&&width>0){lastMeasure=width;overflowHints()}
 })
 observer.observe(contents)
 document.fonts.addEventListener('loadingdone',()=>{if(ready)overflowHints()})
 media.addEventListener('close',()=>{
  if(media.open)return
  media.refit=null;media.move=null;media.changeScale=null;media.replaceChildren()
  if(location.hash.startsWith('#source/'))history.replaceState(null,'','#home')
 })
 if('scrollRestoration' in history)history.scrollRestoration='manual'
 route()
}
if(window.vpMounted&&by('content'))boot()
else window.addEventListener('book-ready',boot,{once:true})
