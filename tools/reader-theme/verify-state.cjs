// Deterministic two-tab interleavings, including a delayed storage event.
'use strict'
const {readFileSync}=require('node:fs')
const path=require('node:path')
const assert=require('node:assert/strict')
const vm=require('node:vm')
const src=readFileSync(path.resolve(__dirname,'../../书库/reading-state.js'),'utf8')
const key='epower:cs-library:1:/discrete-math-8e/',prefix=key+':notes:dm:'
const main={sid:'dm-1-1',i:200},guide={sid:'dm-sup-1-1',i:0}
const original={...main,updated:1,label:'Two',note:'1.1-2'}
const state=new Map([[key,JSON.stringify({last:main,spots:{dm:main},recent:{dm:main},marks:{saved:original}})]])
const routes=new Map([[main.sid,{n:481,k:'dm'}],[guide.sid,{n:103,k:'dm-sup'}]])
let full=false
const storage={
 get length(){return state.size},key(i){return [...state.keys()][i]},
 getItem(k){return state.get(k)??null},
 setItem(k,v){if(full)throw Error('quota');state.set(k,v)},
 removeItem(k){if(full)throw Error('unavailable');state.delete(k)}
}
function tab(){
 let receive
 const win={addEventListener(name,cb){if(name==='storage')receive=cb}}
 const make=vm.runInNewContext(src+'\n;readingState',{window:win,localStorage:storage})
 const opts={mode:'zh',tone:'day',lightTone:'day',pressVersion:4,...JSON.parse(state.get(key)||'{}')}
 const notes=make(key,'dm',routes,opts,(type,detail)=>{
  if(type==='progress')Object.assign(opts,detail)
  if(type==='paper')opts.lightTone=detail
 })
 return {opts,notes,sync:k=>receive({key:k})}
}
const a=tab(),b=tab(),id='dm-1-1:200'
assert.equal(a.opts.marks[id].note,original.note)
const draft=a.opts.marks[id],mark={...original,updated:3,note:'revision'}
assert.equal(b.notes.edit(id,mark,b.opts.marks[id]),'ok')
assert.equal(a.notes.edit(id,{...original,note:'stale'},draft),'conflict')
assert.equal(a.opts.marks[id].note,mark.note)
b.opts.mode='bi';b.opts.tone=b.opts.lightTone='cream'
b.opts.last=guide;b.opts.spots.guide=guide;b.opts.recent.dm=guide
b.notes.persist(b.opts,true)
a.opts.last={...main,i:356};a.notes.persist(a.opts,true)
const fresh=tab()
assert.equal(fresh.opts.mode,'bi')
assert.equal(fresh.opts.tone,'cream')
assert.equal(fresh.opts.spots.guide.sid,guide.sid)
assert.equal(fresh.opts.spots.dm.i,356)
assert.equal(fresh.opts.marks[id].note,'revision')
a.sync(key);assert.equal(a.opts.lightTone,'cream')
assert.equal(b.notes.edit(id,null,mark),'ok')
a.sync(prefix+id)
assert(!a.opts.marks[id])
assert(!tab().opts.marks[id])
assert.equal(a.notes.merge([mark,mark,{...mark,sid:'wrong-book'}]).count,1)
full=true
assert.equal(a.notes.edit(id,{...mark,note:'temporary'},mark),'temporary')
assert(a.notes.temporary);assert.equal(a.opts.marks[id].note,'temporary')
full=false
assert.equal(tab().opts.marks[id].note,'revision')
b.opts.last=null
assert.equal(b.notes.persist(b.opts,true),true)
const reset=tab()
assert.equal(reset.opts.last,null)
assert(!reset.opts.spots.guide&&!reset.opts.spots.dm&&!reset.opts.recent.dm)
assert.equal(reset.opts.marks[id].note,'revision')
console.log('Storage migration, conflict, guide positions, quota, reset and duplicate import OK')
