'use strict'
const el=id=>document.getElementById(id),S=window.SHELF,R=window.RECORDS,info=Object.fromEntries(S.routes.map(r=>[r.id,r]))
const escapeText=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]))
const number=n=>n.toLocaleString('en-US'),jump='双语书架.html#'
const editions={clrs:'算法导论',dm:'离散数学及其应用',net:'计算机网络'}
const labels={clrs:'算法导论',dm:'离散数学',net:'计算机网络','clrs-sup':'算法导论配套','dm-sup':'离散数学配套'}
try{
 const t=JSON.parse(localStorage.getItem('epower:cs-library:1')||'{}').tone
 if(['day','cream','dark'].includes(t))document.documentElement.dataset.tone=t
 else if(matchMedia('(prefers-color-scheme:dark)').matches)document.documentElement.dataset.tone='dark'
}catch{}
const modeNames={
 notes:['原书校注','底本疑误、图表与正文不一致的地方，以及有依据的重绘和排版说明。'],
 compare:['版本参校','记录《计算机网络》新旧两版的内容差异。扫描页码指中文第 8 版。'],
 missing:['待核空缺','《计算机网络》英文第 9 版中仍标为 […] 的位置。可按页码查找，打开原页会显示定位框。'],
 fixed:['有据校补','《计算机网络》的同册证据。打开正文后点带点线的内容，可分别核对空缺和依据。'],
 kept:['保留原文','以下段落保留英文。纯公式、原图、程序和书目等共用内容不另列。'],
 catalog:['版本对应','按主题找到中文扫描页，非逐页对应。版本差异可能涉及题号、数值或章节顺序。']
}
const gapTypes={inline:'行内留白',start:'行首留白',end:'行末截断',display:'独立公式',table:'表格空位','clipped-end':'行尾裁切','clipped-row':'原行裁切'}
const groups=Object.fromEntries(Object.keys(modeNames).map(k=>[k,[]]))
function add(key,sid,i,p,body='',extra={}){
 const s=info[sid],family=s.k.split('-')[0]
 const item={sid,i,p,body,s,family,...extra}
 item.text=[s.g,s.t,s.e,s.eg,body,p,extra.ref,extra.tag,extra.witness,extra.id].filter(Boolean).join(' ').toLowerCase()
 groups[key].push(item)
}
for(const [sid,i,p,message] of S.annotations)add('notes',sid,i,p,message)
for(const [sid,i,p,ref,message] of R.variants)add('compare',sid,i,p,message,{ref})
for(const [sid,i,p] of R.kept)add('kept',sid,i,p,'',{tag:`段落 ${i+1}`})
for(const s of S.routes)if(s.ref)add('catalog',s.id,null,s.p,s.e,{ref:s.ref[0],tag:s.ref[1]})
for(const [id,[sid,i]] of Object.entries(R.locations)){
 const reg=S.regions[id],p=parseInt(id),v=S.gaps[id]
 add(v?'fixed':'missing',sid,i,p,v?.[1]||'',{id,witness:v?.[0],tag:`${gapTypes[reg[3]]||'留白'} · ${id}`})
}
for(const bucket of [groups.fixed,groups.missing])bucket.sort((a,b)=>a.p-b.p||S.regions[a.id][1]-S.regions[b.id][1]||S.regions[a.id][0]-S.regions[b.id][0])
const families=[...new Set(S.routes.map(r=>r.k.split('-')[0]))]
const total=os=>Object.values(os||{}).reduce((sum,it)=>sum+(it.pages||it.n),0)
el('numbers').textContent=`${number(S.routes.length)} 节阅读内容 · ${number(total(S.docs))} 页英文底本`+(total(S.versions)?` · ${number(total(S.versions))} 页中文参校`:'')
const scopeDesc=families.length===1?(editions[families[0]]+(Object.keys(S.docs).length>1?'及配套资料':'')):'三本教材和配套资料'
if(!families.includes('net'))el('net-note')?.remove()
else if(S.noRaw)el('net-last-page')?.remove()
el('facts').textContent=`共 ${Object.keys(S.docs).length} 份英文文件，含${scopeDesc}。阅读版有 ${number(R.tables)} 张原生表格、${number(R.pairs)} 个题目与资料间的跳转入口（含回链）。两种语言各有 ${number(S.routes.length)} 份 Markdown 文稿。`
let state='notes',pg=0,pool=[],size=18
function row({s,sid,i,p,body,ref,tag,id,witness,family}){
 const extra=id?'/'+id:'',to=jump+'read/'+sid+(i==null?'':'/'+i+extra)
 const link=(url,txt)=>`<a href="${escapeText(url)}" target="_blank" rel="noopener">${escapeText(txt)} ↗</a>`
 return `<article class="review"><div class="side"><b>${labels[s.k]} · ${p}</b>${escapeText(tag||s.g)}</div>
 <div><h3><a href="${to}" target="_blank" rel="noopener">${escapeText(s.t)}</a></h3>
 ${body?`<p>${escapeText(body)}</p>`:''}
 <div class="actions">${link(to,'阅读正文')}${S.noRaw?`<span class="meta-ref">英文原版第 ${p} 页</span>`:link(jump+'source/'+s.d+'/'+p+extra,'英文原页 '+p)}
 ${ref?(S.noRaw?`<span class="meta-ref">参校第 ${ref} 页</span>`:link(`书库/references/${family}.pdf#page=${ref}`,'扫描页 '+ref)):''}
 ${witness?(S.noRaw?`<span class="meta-ref">依据原版第 ${witness} 页</span>`:link(jump+'source/26/'+witness,'依据原页 '+witness)):''}</div></div></article>`
}
function show(scroll=false){
 const pages=Math.max(1,Math.ceil(pool.length/size))
 pg=Math.max(0,Math.min(pg,pages-1))
 const first=pg*size
 el('summary').textContent=pool.length?`共 ${number(pool.length)} 条，当前显示 ${first+1}–${Math.min(first+size,pool.length)}`:'没有匹配记录。请更换关键词或重置筛选。'
 el('results').innerHTML=pool.slice(first,first+size).map(row).join('')
 el('prev').disabled=!pg;el('next').disabled=pg>=pages-1
 el('where').textContent=`第 ${pg+1} / ${pages} 页`
 if(scroll)el('landing').scrollIntoView({block:'start'})
}
function narrow(){
 const which=el('book').value,query=el('q').value.toLowerCase().trim()
 pool=groups[state].filter(r=>(!which||r.family===which)&&(!query||(/^\d+$/.test(query)?[r.p,r.ref,r.witness].includes(+query):query.split(/\s+/).every(q=>r.text.includes(q)))))
 pg=0;show()
}
function reset(){el('book').value='';el('q').value='';narrow()}
function route(){
 const hash=location.hash.slice(1)
 const visibleModes=Object.entries(modeNames).filter(([k])=>families.includes('net')||!['compare','missing','fixed'].includes(k)||groups[k].length>0)
 const validKeys=new Set(visibleModes.map(([k])=>k))
 state=validKeys.has(hash)?hash:'notes'
 el('tabs').innerHTML=visibleModes.map(([k,[name]])=>`<a href="#${k}" ${state===k?'class="selected" aria-current="page"':''}>${name}<small>${number(groups[k].length)}</small></a>`).join('')
 el('notice').textContent=modeNames[state][1]
 el('book').hidden=families.length===1||['compare','missing','fixed'].includes(state)
 reset()
}
el('book').onchange=narrow
el('q').oninput=narrow
el('prev').onclick=()=>{pg--;show(true)}
el('next').onclick=()=>{pg++;show(true)}
el('clear').onclick=reset
window.addEventListener('hashchange',route)
route()
