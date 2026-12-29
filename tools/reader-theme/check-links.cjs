// Validate complete anchor and route sets from the independent section manifest.
// Only process local data. No browser, dynamic requests or repository access.
'use strict'
const fs=require('node:fs'),path=require('node:path')
const assert=require('node:assert/strict')
const base=path.resolve(__dirname,'../../书库')
const read=file=>fs.readFileSync(path.join(base,file),'utf8')
const data=(name,delim='{')=>{
 const src=read(name)
 return JSON.parse(src.slice(src.indexOf(delim),src.lastIndexOf(delim==='['?']':'}')+1))
}
const {routes,annotations}=data('shelf.js')
const source=new Map(routes.map(s=>[s.id,data('sections/'+s.id+'.js','[')]))
const guides=data('guide-data.js')
const assetSet=body=>new Set(body.match(/assets\/[a-zA-Z0-9_/.-]+\.(?:svg|png)/g)||[])
const assets=new Set()
const numbers={routes:source.size,blocks:0,related:0,answers:0,aliases:0,annotations:annotations.length,
 guides:Object.keys(guides).length,html:0,anchors:0,links:0,images:0,mdRelated:0,formulas:0,codeFormulas:0}
// Compare source, MathML and manuscript per row. Count duplicate tokens
// separately and honour GFM pipe escaping in tables. A textContent export
// from an empty TeX placeholder would otherwise silently lose code operands.
const decode=raw=>raw.replace(/&(amp|lt|gt|quot|apos|#\d+|#x[0-9a-f]+);/gi,(_,entity)=>{
 if(entity.startsWith('#'))return String.fromCodePoint(entity[1]==='x'?parseInt(entity.slice(2),16):Number(entity.slice(1)))
 return {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[entity]
})
function formulaCheck(s,rows,lang,text,html,md){
 const matches=(source,re)=>new Map([...source.matchAll(re)].map(m=>[Number(m[1]),m[2]]))
 const blocks=matches(html,/<div class="row k-[\w-]+" id="b(\d+)"[^>]*>([\s\S]*?)(?=<div class="row k-|$)/g)
 const manuscript=matches(md,/<a id="b(\d+)"><\/a>([\s\S]*?)(?=<a id="b\d+"><\/a>|$)/g)
 for(const [i,b] of rows.entries()){
  const src=text(b)+(b.tab?text(b.tab):'')
  if(!src.includes('data-tex="'))continue
  const key=s.id+'/'+i+' '+lang
  let cursor=0
  const page=blocks.get(i)
  assert(page,key+' no HTML')
  const anns=[...page.matchAll(/<annotation encoding="application\/x-tex">([^<]*)<\/annotation>/g)].map(m=>decode(m[1]))
  const body=decode(manuscript.get(i)).replace(/^> ?/gm,'')
  for(const [,attr] of src.matchAll(/\bdata-tex="([^"]*)"/g)){
   const tex=decode(attr),record=anns.indexOf(tex)
   assert(record>=0,key+' math annotation mismatch')
   anns.splice(record,1)
   let pos=body.indexOf(tex,cursor),size=tex.length
   if(pos<0){
    const escaped=tex.replaceAll('|','\\|')
    pos=body.indexOf(escaped,cursor);size=escaped.length
   }
   assert(pos>=0,key+' Markdown expression missing or out of order')
   cursor=pos+size
   numbers.formulas++
   if(b.k==='code')numbers.codeFormulas++
  }
 }
}
function check(id,i,context){
 const rows=source.get(id)
 assert(rows&&Number.isInteger(i)&&i>=0&&i<rows.length,context+' → '+id+'/'+i)
 return rows[i]
}
assert.equal(source.size,routes.length)
const home=read('静态/index.html'),catalogue=read('文稿/目录.md')
const landing=read('../index.html')
assert.equal(read('../双语书架.html'),landing,'Reader entry points diverged')
assert(landing.indexOf('书库/paper-init.js')>=0&&landing.indexOf('书库/paper-init.js')<landing.indexOf('rel="stylesheet"'),'Paper must precede styles')
for(const [label,entry] of [['reader',landing],['records',read('../校对记录.html')]]){
 assert(/href="书库\/静态\/index.html"[^>]*>无脚本版/.test(entry),label+' no-script link')
 for(const [,asset] of entry.matchAll(/(?:href|src)="(书库\/[^"#]+)"/g)){
  assert(fs.existsSync(path.join(base,'..',asset)),label+' missing '+asset)
 }
}
assert(!/<script\b/i.test(home),'No-script catalogue must work without a runtime')
for(let ch=1;ch<=13;ch++){
 for(const lang of ['zh','en'])assert(landing.includes('href="书库/静态/'+lang+'/dm-'+ch+'-intro.html"'),lang+' missing chapter '+ch)
}
for(const [name,[id,i]] of Object.entries(guides))check(id,i??0,name)
for(const [id,i,p,body] of annotations){
 const block=check(id,i,'annotation '+p)
 assert.equal(block.note,body,id+'/'+i)
}
for(const s of routes){
 const rows=source.get(s.id)
 assert.equal(rows.length,s.n,s.id)
 numbers.blocks+=s.n
 const links=[]
 for(const [index,row] of [[null,s],...rows.entries()]){
  if(row.merged!=null){
   assert.equal(check(s.id,row.merged,s.id).merged,undefined)
   numbers.aliases++
  }
  for(const [tag,id,i] of row.l||[]){
   numbers.related++
   const target=check(id,i,s.id+'/'+index)
   links.push((id===s.id?'':id+'.html')+'#b'+i)
   if(tag==='答案'||tag==='题解'){
    numbers.answers++
    assert(target.l?.some(([key,to,j])=>key==='原题'&&to===s.id&&j===index),s.id+'/'+index+' reverse link')
    assert.equal(row.a.replace(/^ex-/,''),target.a.replace(/^(?:ans|ex)-/,''),s.id+'/'+index+' exercise number')
   }
  }
 }
 for(const lang of ['zh','en']){
  const html=read('静态/'+lang+'/'+s.id+'.html')
  const md=read('文稿/'+lang+'/'+s.id+'.md')
  assert(home.includes('href="'+lang+'/'+s.id+'.html"'),s.id)
  assert(catalogue.includes(']('+lang+'/'+s.id+'.md)'),s.id)
  assert(!/<script\b|(?:src|href)="(?:file:|https?:|#read\/)|\bdata-tex=|class="katex-error/.test(html),s.id)
  assert(!/file:\/\/|#source\//.test(md),s.id)
  const text=b=>lang==='zh'&&b.z?b.z:b.e
  formulaCheck(s,rows,lang,text,html,md)
  const expected=assetSet(rows.map(b=>text(b)+(b.tab?text(b.tab):'')).join(' '))
  assert.deepEqual(assetSet(html),expected,s.id+' '+lang+' HTML images')
  assert.deepEqual(assetSet(md),expected,s.id+' '+lang+' Markdown images')
  for(const src of expected)assets.add(src)
  numbers.html++
  const ids=[...html.matchAll(/\bid="b(\d+)"/g)].map(m=>Number(m[1]))
  const marks=[...md.matchAll(/<a id="b(\d+)"><\/a>/g)].map(m=>Number(m[1]))
  const keys=Array.from(rows.keys())
  assert.deepEqual(ids.sort((a,b)=>a-b),keys,s.id)
  assert.deepEqual(marks.sort((a,b)=>a-b),keys,s.id)
  numbers.anchors+=ids.length
  const peer=lang==='zh'?'en':'zh'
  const hrefs=new Set()
  for(const [,href] of html.matchAll(/href="([^"]+)"/g)){
   const hit=href.match(/^(?:\.\.\/(?:zh|en)\/)?(?:(dm-[a-z0-9-]+)\.html)?(?:#b(\d+))?$/)
   if(!hit)continue
   check(hit[1]||s.id,Number(hit[2]||0),s.id)
   hrefs.add(href)
   numbers.links++
  }
  for(const i of keys)if(rows[i].merged==null)assert(hrefs.has('../'+peer+'/'+s.id+'.html#b'+i),s.id+'/'+i)
  const mdHrefs=new Set(Array.from(md.matchAll(/\]\((dm-[a-z0-9-]+\.md#b\d+)\)/g),m=>m[1]))
  for(const href of links){
   assert(hrefs.has(href),s.id+' missing '+href)
   const manuscript=href.startsWith('#')?s.id+'.md'+href:href.replace('.html#','.md#')
   assert(mdHrefs.has(manuscript),s.id+' missing '+manuscript)
   numbers.mdRelated++
  }
  for(const [,src] of html.matchAll(/<source\b[^>]*\bsrcset="([^"]+)"/g)){
   assert(src.startsWith('../../assets/')&&fs.existsSync(path.join(base,'静态',lang,src)),s.id+' '+src)
   assert(html.includes('href="'+src+'"'),s.id+' missing alternate image link')
  }
  for(const [,src] of html.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g)){
   assert(src.startsWith('../../assets/')&&fs.existsSync(path.join(base,'静态',lang,src)),s.id+' '+src)
   numbers.images++
  }
 }
}
assert(numbers.answers>0&&numbers.links>0&&numbers.images>0)
console.log('Paired anchors and solution links OK',{...numbers,assets:assets.size})
