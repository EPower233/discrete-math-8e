'use strict'

// A position update must never write a copy of an older tab's notes.
// Each paragraph and heading owns one independent, project-scoped record.
// The reader still accepts the combined v1 storage and JSON backups.
function readingState(key,book,sections,opts,changed){
 const prefix=key+':notes:'+book+':'
 const done=prefix+'migrated'
 const volatile=new Set()
 const marks={}
 const preferences=['mode','size','leading','face','width','tone','lightTone','nav','margin','pressVersion','zoom']
 const known={}
 const locate=m=>m.sid+':'+(m.section?'s':'')+m.i
 const valid=m=>m&&typeof m.sid==='string'&&sections.has(m.sid)&&Number.isSafeInteger(m.i)&&m.i>=0&&m.i<sections.get(m.sid).n
 const format=m=>({
  sid:m.sid,i:m.i,...(m.section===true?{section:true}:{}),
  label:String(m.label||'').slice(0,120),note:String(m.note||'').slice(0,4000),
  updated:Number.isFinite(m.updated)&&m.updated>0?m.updated:Date.now()
 })
 const same=(a,b)=>a===b||!!(a&&b&&a.updated===b.updated&&a.note===b.note&&a.label===b.label)
 function load(id){
  const raw=localStorage.getItem(prefix+id)
  if(!raw)return
  const mark=JSON.parse(raw)
  if(valid(mark)&&locate(mark)===id)return format(mark)
 }
 const migrated=()=>localStorage.getItem(done)==='1'
 // Never discard the old bundle until every valid note has a durable copy.
 let initial=true
 try{initial=!migrated()}catch{}
 if(initial){
  for(const m of Object.values(opts.marks||{}))if(valid(m))marks[locate(m)]=format(m)
 }
 let unreadable=false
 try{
  for(let i=0;i<localStorage.length;i++){
   const name=localStorage.key(i)
   if(!name?.startsWith(prefix)||name===done)continue
   const id=name.slice(prefix.length)
   try{
    const mark=load(id)
    if(mark&&(!marks[id]||mark.updated>=marks[id].updated))marks[id]=mark
   }catch{unreadable=true}
  }
  if(initial&&!unreadable&&Object.keys(marks).length){
   for(const [id,mark] of Object.entries(marks))localStorage.setItem(prefix+id,JSON.stringify(mark))
   localStorage.setItem(done,'1')
  }
 }catch{unreadable=true}
 opts.marks=marks
 for(const field of preferences)known[field]=opts[field]
 // The first preferences write also persists any migration of defaults.
 let needsUpgrade=true
 try{needsUpgrade=JSON.parse(localStorage.getItem(key)||'{}').pressVersion!==opts.pressVersion}catch{}
 function persist(state,position=false){
  try{
   const prior=JSON.parse(localStorage.getItem(key)||'{}')
   for(const field of preferences){
    if((needsUpgrade&&prior.pressVersion!==state.pressVersion)||state[field]!==known[field]||!(field in prior))prior[field]=state[field]
   }
   if(position){
    prior.spots={...prior.spots}
    prior.recent={...prior.recent}
    if(state.last){
     prior.last=state.last
     prior.recent[book]=state.last
     const volume=sections.get(state.last.sid)?.k==='dm-sup'?'guide':book
     prior.spots[volume]=state.last
    }else{
     if(!prior.last||valid(prior.last))prior.last=null
     delete prior.spots[book]
     delete prior.spots.guide
     delete prior.recent[book]
    }
   }
   if(prior.marks&&migrated()){
    for(const [id,m] of Object.entries(prior.marks))if(valid(m))delete prior.marks[id]
   }
   localStorage.setItem(key,JSON.stringify(prior))
   needsUpgrade=false
   for(const field of preferences)known[field]=state[field]
   return true
  }catch{return false}
 }
 // Capture a draft's original record. A later change to that one record
 // requires explicit resolution, even when a storage event is still queued.
 function edit(id,mark,original,force=false){
  try{
   const other=load(id)
   if(!force&&!volatile.has(id)&&(migrated()||other||!original)&&!same(other,original)){
    if(other)marks[id]=other
    else delete marks[id]
    return 'conflict'
   }
  }catch{}
  if(mark)marks[id]=mark
  else delete marks[id]
  try{
   const initializing=!migrated()
   if(initializing){
    // An old backup may still be present after a previous quota failure.
    // Complete migration first so deleting a legacy note cannot resurrect it.
    for(const [k,m] of Object.entries(marks))if(k!==id&&!localStorage.getItem(prefix+k))
     localStorage.setItem(prefix+k,JSON.stringify(m))
   }
   if(mark)localStorage.setItem(prefix+id,JSON.stringify(mark))
   else localStorage.removeItem(prefix+id)
   // Commit the migration last. A quota error must never hide the
   // previous version of the note being edited.
   if(initializing)localStorage.setItem(done,'1')
   volatile.delete(id)
   return 'ok'
  }catch{
   volatile.add(id)
   return 'temporary'
  }
 }
 function merge(list){
  let count=0,skipped=0
  for(const item of list){
   if(!valid(item)){skipped++;continue}
   const mark=format(item),id=locate(mark),old=marks[id]
   if(old&&(!Number.isFinite(item.updated)||old.updated>=mark.updated)){skipped++;continue}
   if(edit(id,mark,old)==='conflict'){skipped++;continue}
   count++
  }
  return {count,skipped}
 }
 function external(event){
  if(event.key===key||event.key===null){
   try{
    const state=JSON.parse(localStorage.getItem(key)||'{}')
    // The light sheet is shared even if both VitePress switches are
    // already in day mode. Receiving a change must not write it back.
    const light=state.lightTone||(state.tone==='cream'?'cream':'day')
    if((light==='cream'||light==='day')&&known.lightTone!==light){
     known.lightTone=light
     if(known.tone!=='dark')known.tone=light
     changed('paper',light)
    }
    const last=valid(state.last)?state.last:state.recent?.[book]
    changed('progress',{last:valid(last)?last:null,spots:state.spots||{},recent:state.recent||{}})
   }catch{}
  }
  if(event.key===null){
   for(const id of Object.keys(marks))if(!volatile.has(id))delete marks[id]
   changed('marks')
  }else if(event.key.startsWith(prefix)&&event.key!==done){
   const id=event.key.slice(prefix.length)
   if(volatile.has(id))return
   try{
    const mark=load(id)
    if(mark)marks[id]=mark
    else delete marks[id]
    changed('marks',id)
   }catch{}
  }
 }
 window.addEventListener('storage',external)
 return {persist,edit,merge,locate,same,get temporary(){return volatile.size>0},get unreadable(){return unreadable}}
}
