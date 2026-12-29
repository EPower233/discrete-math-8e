// Additional Chromium coverage. One isolated context, no external site,
// OS printer or shared clipboard. Native wheel input is sampled across frames.
'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs')
module.exports=async function readingChecks({browser,base,open,measure}){
 const ctx=await browser.newContext({viewport:{width:1440,height:900},colorScheme:'light',locale:'zh-CN'})
 const screen=async(p,name)=>{
  if(process.env.READER_EVIDENCE)await p.screenshot({path:require('node:path').join(process.env.READER_EVIDENCE,name+'.png')})
 }
 try{
  const p=await open(ctx,'#read/dm-1-1/1')
  const section=async id=>p.locator('#flow[data-section="'+id+'"]').waitFor()
  const action=act=>p.locator('[data-act="'+act+'"]:visible').first().click()
  const dialog=async(name,item)=>{
   await action(name)
   await action(item)
   if(await p.locator('#modal').isVisible())await p.keyboard.press('Escape')
  }
  await section('dm-1-1')
  const control=p.locator('#reader-theme-trigger')
  // Hover or focus must not open any of the four neighbouring controls.
  const selectors=['.VPNav a[href="https://github.com/EPower233/discrete-math-8e"]','.book-mark-toggle','.book-type-toggle','#reader-theme-trigger']
  for(const selector of selectors){
   const item=p.locator(selector+':visible').first()
   await item.hover()
   await item.focus()
   await p.waitForTimeout(450)
   assert.equal(await p.locator('dialog[open],#reader-theme-panel:visible').count(),0)
   assert.equal(await control.getAttribute('aria-expanded'),'false')
  }
  for(const key of ['Enter','Space']){
   await control.focus()
   await control.press(key)
   await p.locator('#reader-theme-panel:visible').waitFor()
   await p.keyboard.press('Escape')
   await p.locator('#reader-theme-panel').waitFor({state:'hidden'})
   assert(await control.evaluate(e=>e===document.activeElement))
  }
  await dialog('prefs','set:tone:cream')
  const q=await open(ctx,'#read/dm-1-1/1')
  const records=await open(ctx,'校对记录.html')
  await records.locator('#landing').waitFor()
  await records.waitForFunction(()=>document.documentElement.dataset.tone==='cream')
  await q.waitForFunction(()=>document.documentElement.dataset.tone==='cream')
  await p.bringToFront()
  await dialog('prefs','set:tone:dark')
  await q.waitForFunction(()=>document.documentElement.dataset.tone==='dark')
  await records.waitForFunction(()=>document.documentElement.dataset.tone==='dark')
  await p.locator('.VPNavBarAppearance button:visible').first().click()
  await q.waitForFunction(()=>document.documentElement.dataset.tone==='cream')
  await p.waitForFunction(()=>document.documentElement.dataset.tone==='cream')
  await p.evaluate(async()=>{await Promise.allSettled(document.getAnimations().filter(a=>a.effect?.pseudoElement).map(a=>a.finished))})
  await p.waitForTimeout(550)
  await records.waitForFunction(()=>document.documentElement.dataset.tone==='cream')
  await records.close()
  await screen(p,'cream')
  await p.locator('#b1 .pin').evaluate(b=>b.click())
  await p.locator('#memo').fill('draft A')
  await q.bringToFront()
  await q.locator('#b1 .pin').evaluate(b=>b.click())
  await q.locator('#memo').fill('other tab')
  await q.locator('.note-box .primary').click()
  await p.bringToFront()
  await p.locator('#draft-warning').waitFor()
  assert.match(await p.locator('#draft-warning').textContent(),/other tab/)
  p.once('dialog',d=>d.dismiss())
  await p.locator('.note-box .primary').click()
  assert.equal(await p.locator('#memo').inputValue(),'draft A')
  await p.keyboard.press('Escape')
  await action('marks')
  const download=async name=>{
   const wait=p.waitForEvent('download')
   await action(name)
   const file=await wait
   return {name:file.suggestedFilename(),buffer:fs.readFileSync(await file.path())}
  }
  const backup=await download('backup')
  const notes=JSON.parse(backup.buffer)
  assert.equal(notes.length,1);assert.equal(notes[0].note,'other tab')
  await p.locator('#marksfile').setInputFiles({...backup,mimeType:'application/json'})
  await p.waitForFunction(()=>document.querySelector('#hint').textContent.includes('跳过 1'))
  await p.keyboard.press('Escape')
  await q.close()
  await dialog('prefs','set:tone:day')
  await p.locator('#b48 [data-act=view-table]').click()
  await p.locator('.detail-paper table').first().waitFor()
  await action('zoom:1');await action('fit');await action('hide-media')
  await dialog('prefs','set:mode:en')
  await measure(p)
  for(const style of ['under','aside']){
   await dialog('prefs','set:spotlight:'+style)
   const point=await p.evaluate(()=>{
    // Pick an uninterrupted paragraph by its rendered height, not source length.
    const blocks=[...document.querySelectorAll('#flow .k-p .cell.en')]
    const pick=blocks.filter(e=>!e.querySelector('table, .tex-display, img')).sort((a,b)=>b.offsetHeight-a.offsetHeight)[0]
    pick.scrollIntoView({block:'center',behavior:'instant'})
    const r=pick.getBoundingClientRect(),line=parseFloat(getComputedStyle(pick).lineHeight)
    return {x:Math.round(r.x+r.width*.37),y:Math.round(r.y+line*2.5),line,height:r.height}
   })
   assert(point.height>=point.line*5)
   const lamp=p.locator('[data-reader-spotlight="'+style+'"]')
   await p.mouse.move(point.x,point.y)
   await lamp.waitFor()
   await p.waitForTimeout(280)
   const samples=[]
   for(const sign of [1,-1]){
    const before=await p.evaluate(()=>{
     const b=document.querySelector('#reader-beam')
     const frames=[],start=performance.now()
     window.framesSeen=frames
     function sample(t){
      if(!b.isConnected)return
      const r=b.getBoundingClientRect()
      frames.push([Math.round(t-start),scrollY,r.top,r.bottom])
      if(t-start<520)requestAnimationFrame(sample)
     }
     requestAnimationFrame(sample)
     return {scroll:scrollY,y:b.getBoundingClientRect().top}
    })
    await p.mouse.wheel(0,sign*Math.round(point.line*1.29))
    await p.waitForFunction(({before,sign})=>sign*(scrollY-before.scroll)>5,{before,sign})
    await p.waitForTimeout(320)
    const end=await lamp.boundingBox()
    const frames=await p.evaluate(()=>window.framesSeen)
    assert(end&&end.height>8&&end.height<70&&end.y-1<=point.y&&end.y+end.height+1>=point.y)
    const range=Math.abs(end.y-before.y)
    assert(range>3,style+' wheel should move to another line')
    const mid=frames.filter(([,y,top])=>y!==before.scroll&&Math.abs(top-end.y)>.5&&Math.abs(top-before.y)>.5)
    assert(mid.length>=1,style+' native wheel should show an intermediate frame')
    samples.push({direction:sign,frames:mid.length,delta:Math.round(range)})
   }
   await screen(p,'spotlight-'+style)
   console.log('Stationary pointer',style,samples)
   await p.keyboard.press('Escape')
   await lamp.waitFor({state:'hidden'})
  }
  await dialog('prefs','set:spotlight:off')
  await p.mouse.move(576,416)
  assert.equal(await p.locator('#reader-beam').count(),0)
  await p.goto(base+'#read/dm-3-1/48',{waitUntil:'domcontentloaded'})
  await section('dm-3-1')
  const tex=p.locator('#b48 [data-tex]').first()
  await tex.click()
  await p.locator('#media .detail-math .katex').waitFor()
  assert.equal(await p.locator('#media .detail-math').getAttribute('data-tex'),await tex.getAttribute('data-tex'))
  await action('zoom:1');await action('hide-media')
  await dialog('prefs','set:mode:bi')
  await action('prefs')
  const md=await download('md'),body=md.buffer.toString('utf8')
  assert.match(md.name,/dm-3-1-bi\.md$/)
  assert.match(body,/算法/);assert.match(body,/Algorithms/)
  assert(!body.includes('file:')&&!body.includes('other tab'))
  assert(body.includes(await tex.getAttribute('data-tex')))
  await p.evaluate(()=>{window.print=()=>{window.printed=Array.from(document.querySelectorAll('#flow img')).every(i=>i.complete&&i.naturalWidth)}})
  await action('prefs');await action('print')
  await p.waitForFunction(()=>window.printed===true)
  await p.emulateMedia({media:'print'})
  const printed=await p.pdf({format:'A4',pageRanges:'1-2',printBackground:true})
  assert(printed.length>12000)
  await p.emulateMedia({media:'screen'})
  // Verify the user-facing copy button without touching the system clipboard.
  await p.evaluate(()=>Object.defineProperty(navigator,'clipboard',{value:{writeText:async value=>{window.copied=value}}}))
  await p.goto(base+'#read/dm-6-1/39')
  await section('dm-6-1')
  await action('copy:39')
  const loop=await p.evaluate(()=>window.copied)
  assert.match(loop,/^k:=0\nfor i_\{1\}:=1 to n_1/)
  assert.equal(loop.split('k:=k+1').length,2)
  await action('prefs')
  const code=await download('md')
  assert(code.buffer.toString('utf8').includes(loop))
  await p.goto(base+'#read/dm-sup-10-8/24')
  await section('dm-sup-10-8')
  await action('copy:24')
  assert.match(await p.evaluate(()=>window.copied),/初始时所有顶点都未着色/)
  await action('comment:24')
  await action('copy:24')
  assert.match(await p.evaluate(()=>window.copied),/originally no vertices/i)
  console.log('Pseudocode operands and comment-language copy OK')
  await p.goto(base+'#read/dm-sup-bank-1-q/1')
  await section('dm-sup-bank-1-q')
  await p.locator('#b1 .answer-preview').click()
  await p.locator('.preview-body[data-section="dm-sup-bank-1-a"]:not([aria-busy])').waitFor()
  assert.equal(await p.locator('.preview-item').count(),1)
  await p.locator('.answer-actions a').click()
  await section('dm-sup-bank-1-a')
  await p.locator('#b0 .related a').click()
  await section('dm-sup-bank-1-q')
  assert.equal(new URL(p.url()).hash,'#read/dm-sup-bank-1-q/1')
  console.log('Theme keys & tabs, note conflicts, table, formula, backup, export, print and test bank OK')
 }finally{await ctx.close()}
}
