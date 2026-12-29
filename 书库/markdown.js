'use strict'
// The same serializer is used for the copy buttons, per-section downloads and portable manuscript.
const mdDOM=document.implementation.createHTMLDocument('')
function mdPath(path,local=false){
 const hit=path.match(/^#read\/([^/]+)(?:\/(\d+))?$/)
 if(hit&&local)return hit[1]+'.md'+(hit[2]===undefined?'':'#b'+hit[2])
 if(local&&path.startsWith('书库/'))return '../../'+path.slice(3)
 // A downloaded file is portable beside the offline reader. Never embed the
 // machine's absolute path. The prebuilt manuscript has its own paths above.
 const href=new URL(path,document.baseURI).href
 if(!local&&href.startsWith('file:')){
  const base=new URL('.',document.baseURI).href
  if(!href.startsWith(base))return null
  return './'+href.slice(base.length).replaceAll('(','%28').replaceAll(')','%29')
 }
 return href.replaceAll('(','%28').replaceAll(')','%29')
}
function mdEscape(s,cell=false){
 let v=s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 v=v.replace(/([\\*`_\[\]~])/g,'\\$1')
 if(cell)v=v.replaceAll('|','\\|').replaceAll('\n','<br>')
 return v
}
function pagePath(el,local){
 const data=el.getAttribute('data-page')
 if(data&&window.SHELF?.noRaw)return ''
 if(data){const [d,p]=data.split(':');return mdPath('书库/original/'+d+'.pdf#page='+p,local)}
 return mdPath(el.getAttribute('href'),local)
}
function fixMarkdownCopy(el,local){
 const copy=el.cloneNode(true)
 for(const tag of [copy,...copy.querySelectorAll('*')]){
  const t=tag.tagName
  if(t==='IMG'){
   tag.setAttribute('src',mdPath(tag.getAttribute('src'),local))
   let w=parseFloat(tag.style.width)
   if(w&&tag.style.width.endsWith('em'))tag.setAttribute('width',String(Math.max(1,Math.round(w*17))))
   tag.removeAttribute('height');tag.removeAttribute('decoding')
   tag.style.removeProperty('aspect-ratio');tag.style.maxWidth='100%'
  }
  if(t==='A'){
   const href=pagePath(tag,local)
   if(href)tag.setAttribute('href',href)
   else tag.removeAttribute('href')
  }
  if(t==='SPAN'&&tag.dataset.tex){
   tag.textContent='$'+tag.dataset.tex+'$'
   tag.removeAttribute('data-tex');tag.removeAttribute('data-display');tag.removeAttribute('data-narrow')
  }
  if(tag.classList.contains('overline'))tag.style.textDecoration='overline'
  if(tag.classList.contains('blue')){tag.style.backgroundColor='#d7edfb';tag.style.color='#142f44'}
  if(tag.classList.contains('yellow')){tag.style.backgroundColor='#fff3c7';tag.style.color='#46391e'}
  if(tag.classList.contains('flip')){tag.style.color='#006599';tag.style.fontWeight='bold';tag.style.backgroundColor='#d7edfb'}
  if(tag.classList.contains('changed-weight'))tag.style.backgroundColor='#fff1a3'
  if(tag.classList.contains('match-weight')){tag.style.color='#005daa';tag.style.fontWeight='bold'}
  if(tag.classList.contains('equal-weight'))tag.style.color='#b0161d'
  if(tag.classList.contains('restored'))tag.style.borderBottom='1px dotted currentColor'
  if(tag.classList.contains('ln'))tag.style.color='#687373'
  tag.removeAttribute('class');tag.removeAttribute('tabindex');tag.removeAttribute('role');tag.removeAttribute('aria-label');tag.removeAttribute('data-page')
 }
 return copy
}
function mdRaw(el,local,inCell){
 let v=fixMarkdownCopy(el,local).outerHTML
 return inCell?v.replaceAll('|','&#124;').replace(/\n/g,'<br>'):v
}
function mdCode(t,inCell){
 const max=Math.max(0,...(t.match(/`+/g)||[]).map(x=>x.length))
 const guard='`'.repeat(max+1)
 const ext=/^`|`$/.test(t)?' ':''
 return guard+ext+(inCell?t.replaceAll('|','\\|'):t)+ext+guard
}
function markdownNode(el,inCell=false,local=false){
 if(el.nodeType===3)return mdEscape(el.nodeValue,inCell)
 if(el.nodeType!==1&&el.nodeType!==11)return ''
 const tag=el.tagName||'fragment'
 const inner=()=>Array.from(el.childNodes).map(n=>markdownNode(n,inCell,local)).join('')
 switch(tag){
  case 'IMG':{
   const label=(el.getAttribute('alt')||'').replace(/[\[\]|\\]/g,'')
   if(el.classList.contains('inline-math')||inCell)return mdRaw(el,local,inCell)
   return `![${label}](${mdPath(el.getAttribute('src'),local)})`
  }
  case 'PICTURE':{
   const source=el.querySelector('source[srcset]'),attrs=source?.getAttribute('srcset')
   return inner()+(attrs?'\n\n[窄屏图 · Narrow layout]('+mdPath(attrs,local)+')':'')
  }
  case 'FIGCAPTION':return '\n\n'+inner()+'\n\n'
  case 'BR':return '<br>'
  case 'math':case 'MATH':return mdRaw(el,local,inCell)
  case 'A':{
   const path=pagePath(el,local)
   return path?'['+inner()+']('+path+')':inner()
  }
  case 'CODE':return el.querySelector('sup,sub,img,u,br')||/^\s|\s$/.test(el.textContent)?mdRaw(el,local,inCell):mdCode(el.textContent,inCell)
  case 'STRONG':case 'B':return '<strong>'+inner()+'</strong>'
  case 'EM':case 'I':return '<em>'+inner()+'</em>'
  case 'SUP':case 'SUB':case 'U':case 'MARK':return '<'+tag.toLowerCase()+'>'+inner()+'</'+tag.toLowerCase()+'>'
  case 'TABLE':return '\n\n'+markdownTable(el,local)+'\n\n'
  case 'SPAN':
   if(el.dataset.tex){
    const raw=el.dataset.tex
    if(el.dataset.display==='1'&&!inCell)return '\n\n$$\n'+raw+'\n$$\n\n'
    return '$'+(inCell?raw.replaceAll('|','\\|'):raw)+'$'
   }
   if(el.classList.contains('overline'))return '<span style="text-decoration:overline">'+inner()+'</span>'
   if(el.classList.contains('restored'))return '<span style="border-bottom:1px dotted currentColor" data-gap="'+el.dataset.gap+'">'+inner()+'</span>'
   if(el.classList.contains('gap'))return '<span data-gap="'+el.dataset.gap+'">[…]</span>'
 }
 return inner()
}
function markdownTable(t,local=false){
 const rows=Array.from(t.rows)
 if(t.querySelector('[colspan]:not([colspan="1"]),[rowspan]:not([rowspan="1"]),table,.flip,.yellow,.blue,.changed-weight,.match-weight,.equal-weight')||(t.tHead&&t.tHead.rows.length>1)||new Set(rows.map(r=>r.cells.length)).size>1)return mdRaw(t,local,false)
 const data=rows.map(row=>[...row.cells].map(c=>markdownNode(c,true,local).trim()))
 if(!data.length)return ''
 const n=data[0].length
 if(!t.tHead&&!t.rows[0].querySelector('th'))data.unshift(Array(n).fill(''))
 data.splice(1,0,Array(n).fill('---'))
 const caption=t.caption?markdownNode(t.caption,false,local)+'\n\n':''
 return caption+data.map(row=>'| '+row.map(value=>value||' ').join(' | ')+' |').join('\n')
}
function readableCode(el){
 const c=el.cloneNode(true)
 // Unrendered TeX placeholders have no text. A rendered KaTeX tree
 // repeats it in HTML, MathML and an annotation. Use the source once.
 for(const t of c.querySelectorAll('[data-tex]'))t.replaceWith(t.dataset.tex)
 for(const br of c.querySelectorAll('br'))br.replaceWith('\n')
 for(const t of c.querySelectorAll('sub,sup')){
  const letters=t.tagName==='SUB'?'₀₁₂₃₄₅₆₇₈₉':'⁰¹²³⁴⁵⁶⁷⁸⁹'
  t.replaceWith(/^\d+$/.test(t.textContent)?t.textContent.replace(/\d/g,n=>letters[n]):(t.tagName==='SUB'?'_':'^')+'{'+t.textContent+'}')
 }
 for(const t of c.querySelectorAll('img'))t.replaceWith('⟦'+(t.alt||'图')+'⟧')
 return c.textContent.replaceAll('\u00a0',' ')
}
function mdQuote(value){
 return value.split('\n').map(line=>line?'> '+line:'>').join('\n')
}
function mdRow(b,lang,local=false){
 const el=mdDOM.createElement('div')
 el.innerHTML=(lang==='en'?b.e:b.z)||b.e
 if(b.k==='code'){
  if(el.querySelector('img')){
   const code=fixMarkdownCopy(el,local)
   return '<pre><code>'+code.innerHTML+'</code></pre>'
  }
  const raw=readableCode(el)
  const fence='`'.repeat(Math.max(3,...(raw.match(/`+/g)||[]).map(s=>s.length+1)))
  return fence+'\n'+raw+'\n'+fence
 }
 let body=markdownNode(el,false,local).trim().replace(/[ \t]+(?=\n)/g,'')
 if(b.k==='inference'){
  const lines=body.split('<br>').map(line=>line.trim()),last=lines.pop()
  return mdQuote([...lines,'---',last].join('\n\n'))
 }
 body=body.replace(/^(\d{1,9})([.)])(?=\s)/,'$1\\$2').replace(/^([#+>-])(?=\s)/,'\\$1')
 if(/^h[234]$/.test(b.k))return '#'.repeat(Number(b.k[1]))+' '+body
 if(['quote','note','aside','definition','theorem','footnote'].includes(b.k))return mdQuote(body)
 if(b.k==='li'&&body.startsWith('• '))return '- '+body.slice(2)
 return body
}
function mdOf(row,lang){return mdRow(blocks[row],lang)}
function readingOrder(s,rows){
 const order=rows.map((b,i)=>i)

 return order
}
function mdDocument(s,rows,lang='bi',local=false){
 const title=lang==='en'?s.e:lang==='bi'&&s.t!==s.e?s.t+' · '+s.e:s.t
 const pages=s.p+(s.p===s.z?'':'–'+s.z)
 const resources=window.SHELF?.noRaw?'原版第 '+pages+' 页':`[PDF ${pages}](${mdPath('书库/original/'+s.d+'.pdf#page='+s.p,local)})`
 const pair=local?' · ['+(lang==='zh'?'English':'中文')+'](../'+(lang==='zh'?'en':'zh')+'/'+s.id+'.md) · [目录](../目录.md)':''
 const parts=['# '+mdEscape(title),resources+pair]
 if(!local&&location.protocol==='file:'){
  const online='https://epower233.github.io/discrete-math-8e/'+jump(s.id)
  parts.push(lang==='en'?
   '> For offline images and links, place this file beside 双语书架.html. [Read online]('+online+')':
   '> 离线查看插图和章节链接时，请把本文件放在「双语书架.html」旁。[在线阅读本节]('+online+')')
 }
 const links=items=>items.map(([label,id,n])=>'['+mdEscape(label)+']('+mdPath(jump(id,n),local)+')').join(' · ')
 if(s.l?.length)parts.push(links(s.l))
 const order=readingOrder(s,rows)
 const key=s.k.split('-')[0],edition=window.SHELF?.versions?.[key]?.edition
 function reference(label,p){
  return window.SHELF?.noRaw?label:'['+label+']('+mdPath('书库/references/'+key+'.pdf#page='+p,local)+')'
 }
 if(s.ref&&edition)parts.push(reference(mdEscape('参校 · 中文第 '+edition+' 版 · '+s.ref[1]+(window.SHELF?.noRaw?' · 第 '+s.ref[0]+' 页':'')),s.ref[0]))
 for(const i of order){
  const b=rows[i],body=mdRow(b,lang,local)
  let v=body
  if(lang==='bi'&&b.z&&b.z!==b.e){
   let en=mdRow(b,'en',local)
   if(b.k==='figure'&&b.sharedDrawing){
    const el=mdDOM.createElement('template');el.innerHTML=b.e
    const caption=el.content.querySelector('figcaption.diagram-note')
    en=caption?markdownNode(caption,false,local).trim():mdEscape(el.content.querySelector('img')?.alt||'')
   }
   if(en&&en!==v&&!v.endsWith(en))v+='\n\n'+en
  }
  if(local)parts.push('<a id="b'+i+'"></a>')
  parts.push(v)
  if(b.tab){
   parts.push(lang==='en'?'**Data from the figure**':'**图中表格**')
   parts.push(mdRow(b.tab,lang,local))
   if(lang==='bi')parts.push(mdRow(b.tab,'en',local))
  }
  if(b.note)parts.push('> 校注　'+mdEscape(b.note))
  for(const [p,body] of b.comparison||[]){
   parts.push('> '+reference('中文第 '+edition+' 版第 '+p+' 页',p)+'　'+mdEscape(body))
  }
  if(b.l?.length)parts.push(links(b.l))
 }
 return parts.join('\n\n')+'\n'
}
function exportMD(){
 download(current.id+'-'+opts.mode+'.md',mdDocument(current,blocks,opts.mode),'text/markdown;charset=utf-8')
}
