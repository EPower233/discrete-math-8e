// Run without --write to check the bilingual manuscript and search index.
// One local page uses the reader's own export and section order. Do not
// regenerate from rendered MathML or the narrow version of a table.
'use strict'
const {chromium}=require('playwright')
const {pathToFileURL}=require('node:url')
const fs=require('node:fs'),path=require('node:path')
const assert=require('node:assert/strict')
const repo=path.resolve(__dirname,'../..')
const library=path.join(repo,'书库')
const write=process.argv.includes('--write')
const read=p=>fs.readFileSync(p,'utf8').replace(/\r\n/g,'\n')
// Exercise the reader's actual number parser, not just its manifest.
// Instructor resources intentionally reuse bare question numbers.
async function checkNumbers(p,entry){
 const guides=await p.evaluate(()=>{
  let count=0
  for(const [key,[sid,i]] of Object.entries(window.BOOK_GUIDE)){
   if(key==='tab-21-front-1')continue // front matter has only a local table number
   const [kind,...tokens]=key.split('-')
   const code=kind==='s'?tokens.join('.'):tokens.slice(0,-1).join('.')+'-'+tokens.at(-1)
   const prefixes={s:['§','Section '],fig:['图 ','Fig. '],tab:['表 ','Table ']}
   for(const prefix of prefixes[kind]){
    const hit=lookupNumber(prefix+code)
    if(hit?.[0]!==sid||hit?.[1]!==i)throw Error('Bad guide number '+prefix+code)
   }
   count++
  }
  return count
 })
 const checks=await p.evaluate(async()=>{
  let global=0,local=0
  for(const s of table.values()){
   const rows=await fetchSection(s.id)
   for(const [i,b] of rows.entries()){
    const dest=b.l?.find(([key])=>key==='答案'||key==='题解')
    if(!dest)continue
    const label=taskNumber(b),query=numberQuery('答案 '+label)
    const other=numberQuery('Answer '+label)
    const hits=await findQuestions(query,s)
    const item=hits[0],answer=item&&taskLinks(item).find(([key])=>key==='答案'||key==='题解')
    if(hits.length!==1||item.s.id!==s.id||item.i!==i||query.id!==other.id||query.sid!==other.sid||
      query.want!=='answer'||other.want!=='answer'||answer?.[1]!==dest[1]||answer?.[2]!==dest[2]){
     throw Error('Bad exercise lookup '+s.id+'/'+i+' '+label)
    }
    if(query.sid)global++;else local++
   }
  }
  return {global,local}
 })
 await p.goto(entry+'#read/dm-21-front/30')
 await p.locator('#flow[data-section="dm-21-front"] #b30').waitFor()
 for(const name of ['表 1','Table 1'])assert.deepEqual(await p.evaluate(q=>lookupNumber(q)?.slice(0,2),name),['dm-21-front',30])
 console.log('Guide and exercise lookups OK',{guides:guides+1,...checks})
}

async function main(){
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
 try{
  const p=await browser.newPage({offline:true})
  const errors=[],result=[],batch=[]
  p.on('pageerror',e=>errors.push(e.message))
  const entry=pathToFileURL(path.join(repo,'双语书架.html')).href
  await p.goto(entry)
  await p.locator('.folio').waitFor({timeout:12000})
  const ids=await p.evaluate(()=>[...table.keys()])
  for(let i=0;i<ids.length;i+=8){
   const docs=await p.evaluate(async ids=>{
    const items=[]
    for(const id of ids){
     const s=table.get(id),rows=await fetchSection(id)
     const index=searchRows(rows)
     items.push({id,index,order:readingOrder(s,rows),n:s.n,
      zh:mdDocument(s,rows,'zh',true),en:mdDocument(s,rows,'en',true)})
    }
    return items
   },ids.slice(i,i+8))
   for(const {id,index,order,n,zh,en} of docs){
    assert.equal(index.length,n,id)
    assert.deepEqual(order.slice().sort((a,b)=>a-b),Array.from({length:n},(_,i)=>i),id)
    result.push([id,index])
    for(const [lang,doc] of Object.entries({zh,en})){
     const file=path.join(library,'文稿',lang,id+'.md')
     assert.deepEqual([...doc.matchAll(/<a id="b(\d+)"><\/a>/g)].map(m=>Number(m[1])),order,id)
     assert(!/file:\/\/|\/original\/|\/references\/|#source\//.test(doc),id)
     if(!fs.existsSync(file)||read(file)!==doc)batch.push([file,doc])
    }
   }
  }
  if(!write)await checkNumbers(p,entry)
  assert.equal(ids.length,result.length)
  assert.deepEqual(errors,[])
  const search=path.join(library,'search','dm.js')
  const data='Reader.index("dm",'+JSON.stringify(result)+');'
  if(!fs.existsSync(search)||read(search)!==data)batch.push([search,data])
  console.log(ids.length*2,'documents,',result.reduce((sum,[,rows])=>sum+rows.length,0),'search entries,',batch.length,'files to update')
  if(batch.length&&!write)throw Error(batch.map(([file])=>path.relative(repo,file)).join(', '))
  for(const [file,doc] of batch)fs.writeFileSync(file,doc)
 }finally{await browser.close()}
}
main().catch(e=>{console.error(e);process.exitCode=1})
