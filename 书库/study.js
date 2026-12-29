// Hooks into the same source blocks as the reading view. No replica answer text.
(() => {
 let serial = 0
 function addStudyTools(){
  for (const row of document.querySelectorAll('#flow .row > .related')) {
   const block=blocks[+row.parentElement.dataset.i]
   const answer=block?.l?.find(([kind,sid])=>(kind==='答案'||kind==='题解') && table.has(sid))
   if(!answer || row.querySelector('.answer-preview'))continue
   const trigger=document.createElement('button')
   trigger.className='answer-preview'
   trigger.type='button'
   trigger.setAttribute('aria-haspopup','dialog')
   trigger.innerHTML=ic('book',14)+(opts.mode==='en'?'Preview':'速览')
   trigger.title=opts.mode==='en'?'Preview answer without leaving this exercise':'在此查看答案，保留当前阅读位置'
   trigger.onclick=()=>preview(answer,+row.parentElement.dataset.i,trigger)
   row.append(trigger)
  }
 }
 async function preview([,id,at],source,trigger){
  const token=++serial
  const s=table.get(id)
  const en=opts.mode==='en'
  const link=jump(id,at)
  if(!s)return
  const sid=current.id,number=taskNumber(blocks[source])
  popup(label(s)+' · '+number,'<div class="preview-body" aria-busy="true"></div>','answer-sheet')
  modal.addEventListener('close',()=>{if(trigger.isConnected)trigger.focus({preventScroll:true})},{once:true})
  const host=modal.querySelector('.preview-body')
  const actions=document.createElement('div')
  actions.className='answer-actions'
  actions.innerHTML='<button data-act="close">'+(en?'Return to exercise':'回到原题')+'</button><a href="'+safe(link)+'">'+(en?'Full answer':'打开完整解答')+ic('go',15)+'</a>'
  host.parentElement.after(actions)
  try{
   const all=await fetchSection(id)
   if(!host.isConnected||!modal.open||token!==serial)return
   const order=readingOrder(s,all).filter(i=>all[i].merged==null)
   const start=order.indexOf(at)
   const anchor=all[at]
   if(start<0||!isExercise(anchor)||taskNumber(anchor)!==number||
      !anchor.l?.some(([tag,id,i])=>tag==='原题'&&id===sid&&i===source)){
    host.removeAttribute('aria-busy')
    host.textContent=en?'Open the complete solution to check this number.':'无法确认题号，请打开完整解答核对。'
    return
   }
   const end=order.findIndex((i,j)=>j>start&&(isExercise(all[i])||/^h[234]$/.test(all[i].k)))
   const answer=order.slice(start,end<0?order.length:end)
   const parts=answer.slice(0,8)
   host.dataset.section=id
   host.innerHTML=parts.map(i=>{
    const b=all[i],pair=b.z&&b.z!==b.e&&b.k!=='figure'&&b.k!=='code'
    return '<section data-i="'+i+'" class="preview-item k-'+b.k+(pair?' two-texts':'')+'">'+renderPageCells(b,i)+'</section>'
   }).join('')
   if(parts.length<answer.length || parts.some(i=>all[i].tab)){
    const rest=document.createElement('a')
    rest.href=jump(id,answer[parts.length]??at)
    rest.className='answer-continue'
    rest.textContent=en?'Continue reading the full solution →':'继续阅读完整解答 →'
    host.append(rest)
   }
   for(const node of host.querySelectorAll('[id]'))node.removeAttribute('id')
   renderTypography(host)
   for(const el of host.querySelectorAll('[data-tex]')){
    el.title=en?'Enlarge formula':'放大公式'
    el.setAttribute('aria-label',el.title)
   }
   // A resize may replace column panels. Delegate zoom to the stable host.
   host.onclick=e=>{
    const tex=e.target.closest('[data-tex]')
    if(tex)openDetail(tex)
   }
   host.onkeydown=e=>{
    if(e.target.matches('[data-tex]')&&(e.key==='Enter'||e.key===' ')){
     e.preventDefault();e.target.click()
    }
   }
   fitTypography(host)
   host.removeAttribute('aria-busy')
   host.closest('.dialog-b').scrollTop=0
  }catch(e){
   if(host.isConnected){host.removeAttribute('aria-busy');host.textContent=en?'Cannot load preview.':'暂时无法载入预览。'}
  }
 }
 // Never transpose a matrix, timing chart, tree, algorithm or a table with merged cells.
 function adaptTables(){
  for(const view of document.querySelectorAll('#flow .k-table .table-view')){
   const grid=view.querySelector(':scope > table:only-child')
   if(!grid||grid.dataset.layout||!view.clientWidth||grid.rows.length<2||!grid.tHead||grid.tHead.rows.length!==1||
      grid.tBodies.length!==1||grid.tFoot||grid.matches('[class]:not([class=""])')||
      grid.querySelector('[rowspan],[colspan],svg,img,table,pre,.ln,.instruction,[data-display="1"]'))continue
   const header=[...grid.tHead.rows[0].cells]
   if(header.length<2||header.length>10||header.some(el=>el.tagName!=='TH'||!el.textContent.trim())||
      ![...grid.tBodies[0].rows].every(row=>row.cells.length===header.length))continue
   // Only wrap verbal lookups. Keep visual relationships intact in data-only grids.
   const words=el=>/[a-zA-Z]{4,}|[\u4e00-\u9fff]{2,}/.test(el.textContent)
   if(!header.some(words)||![...grid.tBodies[0].rows].some(row=>[...row.cells].some(words)))continue
   const old=grid.hasAttribute('data-records')
   grid.removeAttribute('data-records')
   if(view.clientWidth<600 && (grid.scrollWidth>view.clientWidth+2||grid.dataset.fit==='scaled')){
    if(!old){
     for(const row of grid.tBodies[0].rows)for(const cell of row.cells){
      const title=header[cell.cellIndex].cloneNode(true)
      for(const node of title.querySelectorAll('.katex-mathml, [aria-hidden="true"]:not(.katex-html)'))node.remove()
      const labels=[...title.querySelectorAll('.table-cn,.table-en')].map(el=>el.textContent.trim())
      cell.dataset.field=labels.length?labels.join(' · '):title.textContent.trim()
     }
    }
    grid.setAttribute('data-records','')
   }
  }
 }
 window.enrichBook=addStudyTools
 window.adaptBookTables=adaptTables
})()
