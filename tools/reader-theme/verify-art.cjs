// Two languages can share artwork, supply separate drawings or include a
// compact version through <picture>. Test all three and the script-free copy.
'use strict'
const assert=require('node:assert/strict')
const path=require('node:path')
module.exports=async function artChecks({browser,base,open,measure}){
 for(const width of [1440,320]){
  const height=width<600?750:900
  const ctx=await browser.newContext({viewport:{width,height},colorScheme:'dark',locale:'zh-CN'})
  const small=width<=600
  const photo=async(p,name)=>{
   if(process.env.READER_EVIDENCE)await p.screenshot({path:path.join(process.env.READER_EVIDENCE,name+'-'+width+'.png')})
  }
  const graphic=async (p,selector,suffix)=>{
   const item=p.locator(selector)
   await item.scrollIntoViewIfNeeded()
   const info=await item.evaluate(async e=>{
    await e.decode()
    const style=getComputedStyle(e)
    return {src:e.currentSrc.split('/').at(-1),theme:style.colorScheme,blend:style.mixBlendMode,
     filter:style.filter,bg:style.backgroundColor,w:e.width,h:e.height,ratio:style.aspectRatio}
   })
   if(suffix)assert.equal(info.src,suffix)
   assert.deepEqual([info.theme,info.filter,info.blend,info.bg],['dark','none','normal','rgba(0, 0, 0, 0)'],selector)
   assert(info.w>80&&info.h>50,JSON.stringify(info))
   return info
  }
  try{
   const p=await open(ctx,'#read/dm-8-3/93')
   const jump=async(id,row)=>{
    await p.goto(base+'#read/'+id+'/'+row)
    await p.locator('#flow[data-section="'+id+'"] #b'+row).waitFor()
    assert.deepEqual(await measure(p),{width:0,errors:0})
   }
   const action=async act=>p.locator('[data-act="'+act+'"]:visible').first().click()
   const set=async act=>{
    await action('prefs')
    await action('set:'+act)
    if(await p.locator('#modal').isVisible())await p.keyboard.press('Escape')
   }
   await p.locator('#b93 img').waitFor()
   await set('tone:dark')
   await set('mode:bi')
   await p.locator('#b93 figcaption.diagram-note [lang=en]').waitFor()
   assert.equal(await p.locator('#b93 figure img').count(),1)
   assert.equal(await p.locator('#b93 figcaption.diagram-note [lang]').count(),2)
   await graphic(p,'#b93 img','p0584-fig01.svg')
   await photo(p,'shared')
   await jump('dm-6-1',103)
   const cap=p.locator('#b103 figcaption.diagram-note')
   await cap.locator('.katex').first().waitFor()
   await cap.scrollIntoViewIfNeeded()
   assert.equal(await cap.count(),1)
   assert(await cap.evaluate(e=>e.scrollWidth<=e.clientWidth+1))
   await photo(p,'figmath')
   await jump('dm-11-5',20)
   const table=p.locator('#b20 details.diagram-tables[open]')
   await table.locator('table').first().waitFor()
   await table.locator('summary').click()
   assert.equal(await table.count(),0)
   await jump('dm-8-5',23)
   const suffix=small?'-narrow.svg':'.svg'
   const first=await graphic(p,'#b10 picture img','p0604-orig01'+suffix)
   const second=await graphic(p,'#b23 picture img','p0605-orig01-zh'+suffix)
   if(small)for(const item of [first,second]){
    assert.equal(item.ratio,'auto')
    assert(item.h>item.w,JSON.stringify(item))
   }
   await photo(p,'figure')
   await p.locator('#b23 img').click()
   const view=p.locator('#media.lightbox[open]')
   await view.waitFor()
   await graphic(p,'#viewer-img','p0605-orig01-zh'+suffix)
   for(const lang of ['en','zh']){
    await view.locator('[data-act="figure-lang:23:'+lang+'"]').click()
    await graphic(p,'#viewer-img','p0605-orig01-'+lang+suffix)
    assert.equal(await view.locator('.figure-language .chosen').count(),1)
    if(lang==='en')await photo(p,'viewer')
   }
   await p.keyboard.press('Escape')
   await graphic(p,'#b23 picture img','p0605-orig01-zh'+suffix)
   await set('mode:en')
   await graphic(p,'#b23 picture img','p0605-orig01-en'+suffix)
   assert.equal(await p.locator('#b23 .figure-language').count(),0)
   console.log(width,'interactive dark images OK')
   const plainSize=async q=>{
    const result=await q.evaluate(async()=>{
     await document.fonts.ready
     return {width:document.documentElement.scrollWidth-document.documentElement.clientWidth,errors:document.querySelectorAll('.katex-error').length}
    })
    assert.deepEqual(result,{width:0,errors:0})
   }
   const plain=await browser.newContext({javaScriptEnabled:false,colorScheme:'dark',viewport:{width,height}})
   try{
    const lang=small?'en':'zh'
    const dir='书库/静态/'+lang+'/'
    const q=await open(plain,dir+'dm-8-5.html#b23')
    await graphic(q,'#b23 picture img','p0605-orig01-'+lang+suffix)
    assert.equal(await q.locator('#b23 .narrow-plate:visible').count(),Number(small))
    await plainSize(q)
    await q.goto(new URL(dir+'dm-6-1.html#b103',base).href)
    await q.locator('#b103 figcaption.diagram-note .katex:visible').first().waitFor()
    await plainSize(q)
    await photo(q,'plainmath')
   }finally{await plain.close()}
   console.log('Shared & math captions, table, language switch, zoom, stacked SVG and script-free pages',width,'OK')
  }finally{await ctx.close()}
 }
}
