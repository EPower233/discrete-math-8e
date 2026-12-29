'use strict';
// Nominal table sizes and row keys are checked against this edition. A
// panel contains real, complete cells. Zoom, wider layouts and export
// continue to use the original grid, including its intentional blanks.
(function(){
 const source=new WeakMap(),selector='.table-panels'
 const sheet=grid=>{
  const id=grid.closest('#flow,.preview-body')?.dataset.section
  const row=grid.closest('.row,.preview-item')?.dataset.i
  return id?.replace(/^dm-/,'')+':'+row
 }
 function clean(grid){
  delete grid.dataset.records
  delete grid.dataset.layout
  delete grid.dataset.fit
  delete grid.dataset.truth
  delete grid.dataset.labels
 }
 function restore(root){
  for(const panel of root.querySelectorAll(selector)){
   const original=source.get(panel)
   if(original)panel.replaceWith(original)
  }
  for(const grid of root.querySelectorAll('.table-view table[data-layout]'))clean(grid)
 }
 function fullCopy(view){
  const copy=view.cloneNode(true),groups=view.querySelectorAll(selector)
  copy.querySelectorAll(selector).forEach((panel,i)=>{
   const grid=source.get(groups[i])
   if(grid)panel.replaceWith(grid.cloneNode(true))
  })
  for(const grid of copy.querySelectorAll('table[data-layout]'))clean(grid)
  return copy
 }
 const extent=grid=>Math.max(grid.offsetWidth,grid.scrollWidth)
 const fits=(grid,width)=>extent(grid)<=width+1&&!Array.from(grid.querySelectorAll('td,th,caption'))
  .some(cell=>cell.clientWidth&&cell.scrollWidth>cell.clientWidth+1)
 function adopt(original,grids,width,layout,prepare){
  if(!grids.length)return false
  const panel=document.createElement('div')
  panel.className='table-panels'
  for(const grid of grids){
   grid.dataset.layout=layout
   panel.append(grid)
  }
  original.replaceWith(panel)
  if(prepare)for(const grid of grids)prepare(grid)
  if(grids.every(g=>fits(g,width))){
   source.set(panel,original)
   return true
  }
  panel.replaceWith(original)
  return false
 }
 const range=(length,first=0)=>Array.from({length},(_,i)=>i+first)
 // Intersect each header with its panel. Multi-level headings retain
 // their relationships, including the group over the six running times.
 function slice(table,cols,index){
  const grid=table.cloneNode(true)
  grid.dataset.columns=cols.join(',')
  if(index&&grid.caption){
   grid.setAttribute('aria-label',grid.caption.textContent.trim())
   grid.caption.remove()
  }
  for(const row of grid.rows){
   let from=0
   for(const cell of [...row.cells]){
    const end=from+cell.colSpan
    const count=cols.filter(c=>c>=from&&c<end).length
    if(!count)cell.remove()
    else if(count!==cell.colSpan)cell.colSpan=count
    from=end
   }
  }
  return grid
 }
 function bands(table,width,stub,options){
  if(table.querySelector('[rowspan],colgroup,table'))return false
  const n=table.rows[table.rows.length-1].cells.length
  for(const row of table.rows){
   if([...row.cells].reduce((s,c)=>s+c.colSpan,0)!==n)return false
  }
  for(const groups of options){
   let start=stub
   if(groups.reduce((s,x)=>s+x,stub)!==n||groups.some(x=>x<1))continue
   const panels=groups.map((len,index)=>{
    const grid=slice(table,[...range(stub),...range(len,start)],index)
    start+=len
    return grid
   })
   if(adopt(table,panels,width,'bands'))return true
  }
  return false
 }
 // Use the largest balanced band that fits. A truth table repeats all
 // input columns, not just the first letter. Decimal/hexadecimal and
 // probability tables repeat the row labels instead.
 function widths(count){
  const result=[]
  for(let n=2;n<=count;n++){
   const low=Math.floor(count/n),extra=count%n
   const sizes=range(n).map(i=>low+Number(i<extra))
   if(!result.length||result.at(-1)[0]!==sizes[0])result.push(sizes)
  }
  return result
 }
 function truthStub(grid){
  const head=grid.tHead
  if(!head||head.rows.length!==1||grid.querySelector('[rowspan],[colspan]'))return 0
  const n=Math.log2(grid.rows.length-1)
  if(!Number.isInteger(n)||n<1||n>4)return 0
  const names=[...head.rows[0].cells].slice(0,n).map(x=>{
   const tex=x.querySelector('[data-tex]')?.dataset.tex
   return (tex||x.textContent).replace(/\\(?:mathbf|boldsymbol)|[{}\s]/g,'')
  }).join('')
  if(!['pqrs','ABC','xyz'].some(x=>x.startsWith(names)&&names.length===n))return 0
  return n
 }
 function blocks(table,width,layout,fitCells){
  const grid=table.cloneNode(true)
  return adopt(table,[grid],width,layout,fitCells)
 }
 // On verbal lookups and paired derivations, repeat the original header
 // with its cell. Never replace math, code or a bilingual label by a
 // flattened text attribute. Each original record is a row group.
 function records(table,width,prepare){
  if(table.tHead?.rows.length!==1||table.tBodies.length!==1||table.tFoot||table.querySelector('[rowspan],[colspan],table'))return false
  const head=table.tHead.rows[0]
  const grid=table.cloneNode(false)
  if(table.caption)grid.append(table.caption.cloneNode(true))
  for(const row of table.tBodies[0].rows){
   if(row.cells.length!==head.cells.length)return false
   const section=document.createElement('tbody')
   grid.append(section)
   for(let i=0;i<row.cells.length;i++){
    const r=section.insertRow(),key=head.cells[i].cloneNode(true)
    key.scope='row'
    r.append(key,row.cells[i].cloneNode(true))
   }
  }
  return adopt(table,[grid],width,'fields',prepare)
 }
 // Wrap each ten-number line of the sieve after its fifth entry. The
 // numbers must still read from 1 to 100, in order, with their underlines.
 function sieve(table,width){
  const grid=table.cloneNode(true)
  if(grid.tHead?.rows[0]?.cells[0]?.colSpan!==10||grid.tBodies.length!==1||grid.tBodies[0].rows.length!==10)return false
  grid.tHead.rows[0].cells[0].colSpan=5
  for(const line of [...grid.tBodies[0].rows]){
   if(line.cells.length!==10)return false
   const next=document.createElement('tr')
   next.append(...[...line.cells].slice(5))
   line.after(next)
  }
  return adopt(table,[grid],width,'sieve')
 }
 // Keep every tape square, head position and end ellipsis on the
 // same line. On a phone the description may sit above that line.
 function tapes(table,width,n){
  const grid=table.cloneNode(true)
  if(grid.rows.length>1){
   for(const row of [...grid.rows]){
    if(row.cells[0].tagName!=='TH'||row.cells.length!==n)return false
    const label=row.cells[0]
    const tr=document.createElement('tr')
    label.colSpan=n-1
    label.scope='rowgroup'
    tr.append(label)
    const band=document.createElement('tbody')
    grid.append(band)
    band.append(tr,row)
   }
   for(const section of [...grid.tBodies])if(!section.rows.length)section.remove()
  }
  // Large-print tape squares may still need a local scroll. Use the
  // label above the tape whenever this is narrower than the source.
  return adopt(table,[grid],Math.max(width,extent(table)-2),'tape')
 }
 function prepare(grid){
  grid.dataset.layout='intact'
  if(truthStub(grid))grid.dataset.truth='1'
 }
 const proofs=new Set(['1-6:182','1-6:183','sup-1-3:35','sup-1-3:39','sup-2-2:81','sup-4-3:71','sup-4-3:74',
   'sup-5-3:62','sup-5-supp:11','sup-8-4:166','sup-a-1:4'])
 const verbal=new Set(['3-1:89','6-5:29','11-5:17','11-2:8','13-3:62','answers-11:76','9-front:58','21-front:30','1-4:162','1-6:93','1-6:96','2-4:169','5-4:99',
   '6-5:63','8-1:39','9-2:23','9-2:51','9-2:53','9-2:55','9-2:166','9-2:168',
   '10-1:27','answers-1:201','answers-1:202','sup-1-6:16','sup-1-6:18','sup-1-6:20',
   'sup-1-6:22','sup-9-2:12','1-6:39','2-2:52','2-4:93','8-1:9','8-4:73','9-2:63','9-2:65',
   '9-2:95','answers-9:45','sup-10-6:22','sup-10-6:25'])
 const strip=new Set(['4-3:209','10-8:94','12-4:97','13-2:45','sup-7-4:59','sup-bank-10-q:131',
   'sup-12-4:68','4-2:55','4-3:61','8-6:94','9-2:95','12-4:120','sup-1-2:31','sup-2-5:9'])
 function fit(grid,width,prepare){
  if(grid.parentElement?.matches('.table-view')!==true||grid.querySelector('[id],table')||!grid.rows.length)return false
  const key=sheet(grid),n=grid.rows[grid.rows.length-1].cells.length
  const vars=truthStub(grid)
  if(vars&&n>vars+1&&bands(grid,width,vars,widths(n-vars)))return true
  if(key==='sup-1-2:31')grid.dataset.labels='1'
  if(vars){
   grid.dataset.layout='bands'
   if(fits(grid,width))return true
   grid.dataset.layout='intact'
  }
  if(/^4-3:3[3-6]$/.test(key)&&n===10&&sieve(grid,width))return true
  if(key==='6-1:77'&&blocks(grid,width,'address'))return true
  if(key==='3-1:89'&&n===5&&bands(grid,width,1,[[2,2],[1,1,1,1]]))return true
  if(key==='10-6:39'&&n===8&&bands(grid,width,2,widths(6)))return true
  if(key==='13-2:10'&&n===11&&bands(grid,width,1,[[5,5],[3,2,3,2]]))return true
  if(key==='11-2:154'&&bands(grid,width,0,[[2,2]]))return true
  if(/^sup-12-4:(53|62|66)$/.test(key)&&bands(grid,width,0,[[3,2]]))return true
  if(strip.has(key)&&bands(grid,width,1,widths(n-1)))return true
  if(key==='3-3:108'&&bands(grid,width,1,[[3,3],[2,2,2],[1,1,1,1,1,1]]))return true
  if(key==='8-1:9'&&n===6){
   const views=[[0,1,2],[2,3,4,5]].map((cols,i)=>slice(grid,cols,i))
   if(adopt(grid,views,width,'bands'))return true
  }
  if(/^12-4:(95|118)$/.test(key)&&bands(grid,width,0,[[3,3,3]]))return true
  if(/^sup-(?:12-4:(?:56|59|71)|bank-12-a:(?:85|90))$/.test(key)&&bands(grid,width,0,[[3,2,2]]))return true
  if(/^sup-4-(?:1:5[89]|4:45)$/.test(key)&&bands(grid,width,0,widths(n)))return true
  if(/^answers-12:9[23]$/.test(key)&&n===9&&blocks(grid,width,'map'))return true
  if(key==='12-4:53'&&blocks(grid,width,'logicTerms'))return true
  if(/^12-4:(34|36|55)$/.test(key)&&grid.rows[0].cells.length===5&&blocks(grid,width,'logicSum',prepare))return true
  if(/^symbols:\d+$/.test(key)&&n===4&&blocks(grid,width,'symbols',prepare))return true
  if((key==='13-5:23'||/^sup-bank-13-(?:q|a):/.test(key)&&grid.rows.length===1)&&tapes(grid,width,n))return true
  if((key==='1-3:118'||key==='sup-10-5:44')&&blocks(grid,width,'board'))return true
  if(/^(?:12-4|sup-12-4|sup-bank-12-a|sup-test-12-[12]-a):/.test(key)&&n===5&&grid.rows[0].cells[0].textContent.trim()===''&&blocks(grid,width,'logic'))return true
  if(proofs.has(key)&&n===2&&blocks(grid,width,'proof',prepare))return true
  if(verbal.has(key)&&records(grid,width,prepare))return true
  return false
 }
 window.bookTables={fit,prepare,restore,fullCopy}
})()
