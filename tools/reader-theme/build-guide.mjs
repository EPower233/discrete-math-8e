// Figure and table numbers restart in each section. Index only numbered
// textbook captions, not the numerals in file names or instructor scans.
import { readFileSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'

const base = new URL('../../书库/',import.meta.url)
const read = name => readFileSync(new URL(name,base),'utf8')
const raw = read('shelf.js')
const {routes} = JSON.parse(raw.slice(raw.indexOf('{'),raw.lastIndexOf('}')+1))
const records = Object.create(null)
const title = t => (t||'').replace(/<span[^>]* data-tex="([^"]+)"[^>]*><\/span>/g,' $1 ')
  .replace(/<[^>]+>/g,'').replace(/\s+/g,' ').trim().slice(0,120)
function put(key,sid,i,b) {
  assert(!records[key], 'Repeated guide key '+key+' in '+sid)
  records[key] = [sid,i,title(b.z),title(b.e)]
}
for (const s of routes) {
  if(s.k!=='dm')continue
  const file=read('sections/'+s.id+'.js')
  const rows=JSON.parse(file.slice(file.indexOf('['),file.lastIndexOf(']')+1))
  assert.equal(rows.length,s.n,s.id)
  const section=s.id.match(/^dm-(\d+|app)-(\d+|intro)$/)
  let prefix
  if(section){
    prefix=(section[1]==='app'?'A':section[1])+(section[2]==='intro'?'':'-'+section[2])
    put('s-'+prefix,s.id,null,{z:s.t,e:s.e})
  }
  for(const [i,b] of rows.entries()){
    if(b.k==='h2'){
      const n=title(b.e).match(/^(\d+\.\d+\.\d+)(?=\s|$)/)?.[1]?.replaceAll('.','-')
      if(n&&prefix&&n.startsWith(prefix+'-'))put('s-'+n,s.id,i,b)
    }
    const match=/^(figure|table)-(\d+)$/.exec(b.a||'')
    if(!match)continue
    const fig=match[1]==='figure',number=match[2]
    const cap=fig?b:rows[i-1]
    assert.equal(cap?.k,'caption',s.id+' '+b.a)
    assert(new RegExp('^'+match[1]+'\\s*'+number+'(?!\\d)','i').test(title(cap.e)),s.id+' '+b.a+': '+title(cap.e))
    // In grouped illustrations several captions share a plate. Keep the
    // original, distinct caption anchors used by the chapter's references.
    put((fig?'fig-':'tab-')+(prefix||s.id.slice(3))+'-'+number,s.id,i,cap)
  }
}
const body=Object.entries(records).map(([key,v])=>'  '+JSON.stringify(key)+':'+JSON.stringify(v)).join(',\n')
writeFileSync(new URL('guide-data.js',base),'// Derived by tools/reader-theme/build-guide.mjs\nwindow.BOOK_GUIDE={\n'+body+'\n}\n')
for(const k of ['s','fig','tab'])console.log(k, Object.keys(records).filter(id=>id.startsWith(k+'-')).length)
