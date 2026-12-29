// Test offline reading when storage is blocked or exhausted. The in-memory
// note must be exportable even when it cannot survive a reload.
'use strict'
const assert=require('node:assert/strict')
const fs=require('node:fs')
module.exports=async function recoveryChecks({browser,base,open}){
 for(const tag of ['denied','quota']){
  const ctx=await browser.newContext({viewport:{width:1440,height:850},colorScheme:'dark',locale:'zh-CN'})
  try{
   await ctx.addInitScript(tag=>{
    if(tag==='denied'){
     for(const name of ['localStorage','sessionStorage']){
      Object.defineProperty(window,name,{get(){throw new DOMException('Access blocked','SecurityError')}})
     }
    }else{
     Storage.prototype.setItem=function(){throw new DOMException('Storage full','QuotaExceededError')}
    }
   },tag)
   const p=await open(ctx,'#read/dm-1-1/0')
   await p.locator('#flow #b0').waitFor()
   assert.equal(await p.locator('html').getAttribute('data-tone'),'dark')
   await p.locator('#b1 .pin').evaluate(el=>el.click())
   await p.locator('#memo').fill('Private note')
   await p.locator('.note-box .primary').click()
   await p.locator('#b1 .note-line').waitFor()
   assert.match(await p.locator('#hint').textContent(),/仅本页有效/)
   await p.locator('.book-mark-toggle:visible').first().click()
   const download=p.waitForEvent('download')
   await p.locator('[data-act="backup"]:visible').first().click()
   const backup=await download
   assert.equal(JSON.parse(fs.readFileSync(await backup.path()))[0].note,'Private note')
   await p.keyboard.press('Escape')
   await p.goto(base+'#read/dm-1-1/99999')
   const fallback=p.locator('#content a[href$="/静态/zh/dm-1-1.html"]')
   await fallback.waitFor()
   await fallback.click()
   await p.locator('#flow #b1').waitFor()
   assert(!(await p.locator('body').innerText()).includes('Private note'))
   console.log('Storage',tag,'note export, route recovery and no-script page OK')
  }finally{await ctx.close()}
 }
 // Simulate a missing bundle, a chapter request that fails once, and
 // a delayed index that completes after the search term has changed.
 const ctx=await browser.newContext({viewport:{width:390,height:830},locale:'zh-CN'})
 let release
 const gate=new Promise(resolve=>release=resolve)
 try{
  await ctx.addInitScript(()=>{
   if(location.protocol!=='http:')return
   const path=new URL('.',location.href).pathname
   localStorage.setItem('epower:beam:1:dm:'+path,'under')
   const key='epower:cs-library:1:'+path
   if(!localStorage.getItem(key)){
    const sid='dm-1-3',marks={}
    for(const i of [132,133])marks[sid+':'+i]={sid,i,label:'Old paragraph '+i,note:'Legacy '+i,updated:100}
    localStorage.setItem(key,JSON.stringify({marks}))
   }
  })
  await ctx.route('**/theme/book.js',r=>r.abort(),{times:1})
  const fallback=await open(ctx,'')
  await fallback.locator('#reader-help > p a').click()
  await fallback.locator('a[href="zh/dm-1-1.html"]').first().waitFor()
  await fallback.close()
  await ctx.route('**/sections/dm-1-1.js',r=>r.abort(),{times:1})
  const p=await open(ctx,'#read/dm-1-1/27')
  const retry=p.locator('.read-error [data-act="retry"]')
  await retry.click()
  await p.locator('#b27.focus-row').waitFor()
  assert.equal(await p.evaluate(()=>window.readerTheme.spotlight),'under')
  await ctx.route('**/search/dm.js',r=>r.abort(),{times:1})
  await p.keyboard.press('Control+k')
  const input=p.locator('#query')
  await input.fill('真值表')
  await p.locator('#search-results[data-search-state="error"]').waitFor({state:'attached'})
  assert(await p.locator('#search-results a.hit').count()>0,'Local hits survive an unavailable index')
  await ctx.route('**/search/dm.js',async r=>{await gate;await r.continue()},{times:1})
  const pending=p.waitForRequest('**/search/dm.js')
  await p.locator('#search-status .pick').click()
  await pending
  await input.fill('NoMatch19135ZZZ')
  release()
  await p.locator('#search-results[data-search-state="ready"] .empty').waitFor()
  assert.equal(await p.locator('#search-results a.hit').count(),0)
  await input.fill('')
  await p.locator('#search-results[data-search-state="idle"]').waitFor({state:'attached'})
  await input.fill('§3.1.2')
  await input.press('Enter')
  await p.locator('#flow[data-section="dm-3-1"] #b36.focus-row').waitFor()
  console.log('Bundle fallback, chapter retry, delayed full-text index and empty search OK')
  await p.goto(base+'#read/dm-1-3/133')
  await p.locator('#b132.focus-row').waitFor()
  const row=p.locator('#b132')
  assert.equal(await row.locator('.note-line').count(),2)
  await row.locator('[data-act="mark:133"]').click()
  assert.equal(await p.locator('#memo').inputValue(),'Legacy 133')
  assert.equal(await p.locator('.quote-note').textContent(),'Old paragraph 133')
  await p.locator('#memo').fill('Revised 133')
  await p.locator('.note-box .primary').click()
  assert.equal(await row.locator('.note-line').count(),2)
  await p.reload({waitUntil:'domcontentloaded'})
  await row.locator('.note-line').first().waitFor()
  assert.match(await row.locator('.note-line[data-act="mark:133"]').textContent(),/Revised 133/)
  assert.match(await row.locator('.note-line[data-act="mark:132"]').textContent(),/Legacy 132/)
  console.log('Merged fragment and both independent legacy notes OK')
 }finally{release();await ctx.close()}
}
