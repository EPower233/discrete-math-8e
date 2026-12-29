// Inspect every no-script page at one or more widths. Distinguish a document
// overflow from a local, keyboard-reachable scroll area in a table or equation.
const fs=require('node:fs'),path=require('node:path'),assert=require('node:assert/strict')
const {pathToFileURL}=require('node:url')
const {chromium}=require('playwright')
const lib=path.resolve(__dirname,'../../书库')
const shelf=fs.readFileSync(path.join(lib,'shelf.js'),'utf8')
const {routes}=JSON.parse(shelf.slice(shelf.indexOf('{'),shelf.lastIndexOf('}')+1))
const widths=process.argv[2]?.split(',').map(Number)||[320]
const chosen=new Set(process.argv.slice(3))
const list=routes.filter(s=>!chosen.size||chosen.has(s.id))
assert(list.length&&(!chosen.size||list.length===chosen.size))
;(async()=>{
 const browser=await chromium.launch(process.env.CHROME_PATH?{executablePath:process.env.CHROME_PATH}:{})
 const issues=[],records=[],errors=[]
 try{
  const context=await browser.newContext({javaScriptEnabled:false,offline:true})
  const p=await context.newPage()
  p.on('pageerror',e=>errors.push([p.url(),e.message]))
  for(const width of widths){
   await p.setViewportSize({width,height:800})
   for(const lang of ['zh','en']){
    for(const [idx,s] of list.entries()){
     const name=lang+'/'+s.id+'.html'
     await p.goto(pathToFileURL(path.resolve(lib,'静态',name)).href)
     const info=await p.evaluate(async()=>{
      await document.fonts.ready
      const root=document.documentElement
      const overflow=root.scrollWidth-root.clientWidth
      const local=[]
      for(const el of document.querySelectorAll('pre,.scroll,.display,.inline,.k-table .cell,.k-math .cell')){
       if(el.clientWidth&&el.scrollWidth>el.clientWidth+1){
        local.push([el.closest('.row')?.id,el.className,el.scrollWidth-el.clientWidth,getComputedStyle(el).overflowX])
       }
      }
      const bad=overflow>0?[...document.querySelectorAll('.row,.bar,.meta,h1,.pager,footer,.interactive')].filter(el=>el.getBoundingClientRect().right>innerWidth+.5||el.scrollWidth+el.getBoundingClientRect().x>innerWidth+.5).map(el=>[el.id||el.className,el.scrollWidth]):[]
      return {overflow,bad,local,mathErrors:document.querySelectorAll('.katex-error').length,
       scripts:document.querySelectorAll('script').length,anchors:document.querySelectorAll('#flow [id^=b]').length}
     })
     const entry={name,width,...info}
     records.push(entry)
     if(info.overflow||info.mathErrors||info.scripts||info.anchors!==s.n)issues.push(entry)
     if((idx+1)%100===0)console.log(width,lang,idx+1,'of',list.length,'issues',issues.length)
    }
   }
  }
  const result={pages:list.length*2,widths,cases:records.length,issues,errors,records}
  if(process.env.STATIC_REPORT)fs.writeFileSync(process.env.STATIC_REPORT,JSON.stringify(result,null,1))
  console.log('Static HTML',records.length,'cases,',records.filter(r=>r.local.length).length,'with local scroll areas,',issues.length,'issues,',errors.length,'page errors')
  console.log(issues.map(r=>[r.name,r.overflow,r.bad.slice(0,4)]).slice(0,20))
  if(issues.length||errors.length)process.exitCode=1
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
