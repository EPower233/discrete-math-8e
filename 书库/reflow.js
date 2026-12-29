'use strict';
// Narrow displays. Keep the source, the accessible MathML and the zoomed
// equation intact. Only the visual layer can be replaced, and only on fit.
(function(){
 const span=name=>{const n=document.createElement('span');n.className=name;return n}
 const spaces=String.raw`(?:\\(?:q?quad\b|hspace\{[.\d]+(?:em|ex|pt)\})\s*)`
 const leading=new RegExp('^'+spaces+'+')
 const trailing=new RegExp(spaces+'+$')
 const clean=s=>s.trim().replace(leading,'').replace(trailing,'').trim()

 // Split only the outer alignment. In particular, \\& starts a new row
 // with an empty first column, while \& is a literal ampersand.
 function rows(body){
  const out=[[]]
  let group=0,env=0,start=0
  for(const m of body.matchAll(/\\(?:begin|end)\{[a-zA-Z*]+\}|\\\\(?:\[[+-]?[\d.]+(?:pt|ex|em)\])?|\\(?:[a-zA-Z]+|.)|[{}&]/g)){
   const t=m[0]
   if(t.startsWith('\\begin{'))env++
   else if(t.startsWith('\\end{'))env--
   else if(t==='{')group++
   else if(t==='}')group--
   else if(!env&&!group&&(t==='&'||t.startsWith('\\\\'))){
    out.at(-1).push(body.slice(start,m.index).trim())
    if(t!=='&')out.push([])
    start=m.index+t.length
   }
   if(group<0||env<0)return []
  }
  out.at(-1).push(body.slice(start).trim())
  return group||env?[]:out.filter(line=>line.some(Boolean))
 }

 // Render an expression as one unit first. The KaTeX atoms, not character
 // offsets or a slash substitution, determine permissible line breaks.
 function atoms(tex,render){
  const result=render(tex,true)
  if(!result?.ok)return null
  const temp=span('')
  temp.innerHTML=result.html
  const bases=temp.querySelectorAll('.katex-display > .katex > .katex-html > :is(.base,.katex-base)')
  if(!bases.length)return null
  return [...bases].flatMap(base=>[...base.children].filter(n=>!n.matches('.strut,.katex-strut')))
 }

 function compose(tex,render){
  const flow=span('math-flow')
  let valid=true
  function expression(host,src,style=''){
   const text=clean(src)
   if(!text)return
   // A reason on a separate alignment tab or after a long skip belongs
   // under this step. Keep the equation number in its own end column.
   const number=/^(?:\\text\{)?\([\dA-Z]+\.[\da-z]+\)\}?$/.test(text)
   if(number&&style==='note')style='number'
   if(text==='\\vdots')style='vertical'
   const list=atoms((/^[+=<>-]|^\\(?:leq?|geq?|approx|cdot|times)\b/.test(text)?'{}':'')+text,render)
   if(!list){valid=false;return}
   const aside=text.includes('\\pmod')?-1:list.findIndex((item,i)=>i>0&&item.matches('.mspace')&&parseFloat(item.style.marginRight)>=.95&&
     (list[i+1]?.matches('.text,.mspace')))
   function add(items,kind){
    if(!items.length)return
    const run=span('math-run'+(kind?' math-'+kind:''))
    run.append(...items)
    host.append(run)
   }
   if(aside>0&&!style){add(list.slice(0,aside),'');add(list.slice(aside+1),'note')}
   else add(list,style)
  }
  function branch(host,body,env){
   const cases=span('math-cases'),inner=span('math-branches')
   cases.append(span('math-brace'),inner)
   const prefix=host.lastElementChild
   if(prefix?.matches('.math-run')&&/^[=≤≥<>]$/.test(prefix.textContent.trim())){
    cases.classList.add('math-joined')
    cases.prepend(prefix)
   }
   host.append(cases)
   const lines=rows(body)
   if(!lines.length)valid=false
   for(const cells of lines){
    const a=cells[0]
    const nested=a.match(/^\\begin\{array\}\{ll\}([\s\S]+)\\end\{array\}$/)
    if(nested){
     for(const parts of rows(nested[1]))oneCase(parts)
    }else oneCase(cells)
   }
   function oneCase(parts){
    const line=span('math-branch')
    const [value,...rest]=parts
    const main=env==='aligned'?value+' '+(rest.shift()||''):value
    if(!clean(main)&&inner.lastChild){
     for(const c of rest)expression(inner.lastChild,c,'condition')
     return
    }
    if(leading.test(main)&&/^\\text\{/.test(clean(main))&&inner.lastChild){
     expression(inner.lastChild,main,'condition')
     return
    }
    expression(line,main)
    for(const c of rest)formula(line,c,'condition')
    if(!line.childElementCount)valid=false
    inner.append(line)
   }
  }
  function formula(host,value,style=''){
   const s=clean(value)
   if(!s)return
   const sequence=s.match(/^\\begin\{(aligned|gathered|array)\}([\s\S]+)\\end\{\1\}$/)
   if(sequence){
    let body=sequence[2]
    let layout=''
    if(sequence[1]==='array'){
     // Only the arrays of independent answers and the two numbered
     // statements can be read one entry at a time. Preserve other grids.
     if(body.startsWith('{r l}')&&body.includes('\\underline')&&body.includes('\\text'))body=body.replace('{r l}','{rl}')
     const spec=body.match(/^\{(l{1,4}|rl|rll|rrr)\}/)
     if(!spec||/\\ddots/.test(body)||body.includes('\\hline')&&spec[1]!=='l'){valid=false;return}
     layout=spec[1]
     body=body.slice(spec[0].length)
    }
    const lines=rows(body)
    if(!lines.length)valid=false
    for(const cells of lines){
     const step=span('math-step')
     if(layout==='l'&&cells[0]?.startsWith('\\hline')){
      cells[0]=cells[0].replace(/^\\hline\s*/,'').replace('\\mathllap{\\therefore\\,}','\\therefore\\,')
      step.classList.add('math-rule')
     }
     if(layout==='rl'&&body.includes('\\underline')&&body.includes('\\text')){
      expression(step,cells[0],style)
      if(cells[1])expression(step,cells[1],'note')
     }else if(layout==='rl')expression(step,cells.join('\\quad '),style)
     else if((layout==='lll'||layout==='rll')&&cells[1]?.startsWith('=')){
      expression(step,cells[0]+' '+cells[1],style)
      expression(step,cells[2]||'','condition')
     }else if(layout){
      for(const entry of cells)expression(step,entry,style)
      if(step.childElementCount>1)step.classList.add('math-list')
     }else{
      while(cells.length>2&&!cells[0]&&!cells[1])cells.splice(0,2)
      let main=cells.slice(0,2).join(' ').trim()
      let rest=cells.slice(2)
      if(rest.length===1&&clean(rest[0])&&!/\\text\{[（(]\d/.test(rest[0])){
       main+='\\quad '+rest[0];rest=[]
      }
      formula(step,main,style)
      for(const side of rest)formula(step,side,'note')
     }
     if(step.childElementCount)host.append(step)
    }
    return
   }
   const group=s.match(/^([\s\S]*?)\\begin\{cases\}([\s\S]+)\\end\{cases\}([.,]?)$/)
   const brace=s.match(/^([\s\S]*?)\\left\\\{\\begin\{(array|aligned)\}(?:\{l\})?([\s\S]+)\\end\{\2\}\\right\.([.,]?)$/)
   if(group||brace){
    expression(host,(group||brace)[1])
    if(group)branch(host,group[2],'cases')
    else branch(host,brace[3],brace[2])
    const tail=group?group[3]:brace[4]
    if(tail)host.lastChild.querySelector('.math-branch:last-child .math-run:last-child')?.append(...atoms(tail,render))
   }else expression(host,s,style)
  }
  formula(flow,tex.replace(/\s*\\tag\{[^{}]*\}\s*$/,''))
  return valid&&flow.childElementCount?flow:null
 }


 // Build unbreakable runs around operands. Break *before* a binary
 // operator, after list punctuation, and inside a fence only as a last
 // resort. A fraction, an index, a root and a matrix are always atomic.
 function pieces(run){
  const items=[]
  function visit(node){
   // Some legacy spans are just a sequence of complete TeX fragments in
   // braces. Only unpack such transparent groups, never a script or rule.
   if(node.className==='mord'&&node.childElementCount>1&&
      [...node.childNodes].every(x=>x.nodeType===1&&x.matches('.mord,.mopen,.mclose,.mop,.mrel,.mbin,.mspace,.mpunct,.minner,.text'))){
    for(const c of [...node.children])visit(c)
    return
   }
   if(node.matches('.minner')&&node.firstElementChild?.matches('.mopen')&&
      node.lastElementChild?.matches('.mclose')&&!node.querySelector(':scope > .mtable,:scope > .mord > .mtable')){
    for(const c of [...node.children])visit(c)
   }else items.push(node)
  }
  for(const n of [...run.children]){
   if(n.className==='mord'&&/^\d{12,}[.,]?$/.test(n.textContent)&&!n.childElementCount){
    // A long decimal or bit string has no operator. Keep its first
    // short group at the left and break only between complete groups.
    const k=/^[01]+[.,]?$/.test(n.textContent)?4:3
    let digits=n.textContent.replace(/[.,]$/,'')
    while(digits){
     const len=digits.length%k||k,block=n.cloneNode(false)
     block.textContent=digits.slice(0,len)
     if(digits.length<=k)block.textContent+=n.textContent.match(/[.,]$/)?.[0]||''
     if(digits.length<n.textContent.replace(/[.,]$/,'').length)block.classList.add('math-digits')
     items.push(block)
     digits=digits.slice(len)
    }
   }else visit(n)
  }
  // Some KaTeX builds emit one plain digit per node.
  for(let i=0;i<items.length;){
   if(items[i].className!=='mord'||!/^\d$/.test(items[i].textContent)){i++;continue}
   let j=i
   while(j<items.length&&items[j].className==='mord'&&/^\d$/.test(items[j].textContent))j++
   if(j-i>=12){
    const k=items.slice(i,j).every(n=>/^[01]$/.test(n.textContent))?4:3
    for(let a=j-k;a>i;a-=k)items[a].classList.add('math-digits')
   }
   i=j
  }
  const groups=[]
  let depth=0,prev=null,group=null,gap=[],hasBase=false
  function start(penalty,op){
   const el=span('math-piece')
   group={el,penalty,op}
   groups.push(group)
   hasBase=false
  }
  for(const item of items){
   if(item.matches('.mspace')||!item.textContent&&!item.childElementCount){
    if(item.matches('.mspace'))gap.push(item)
    continue
   }
   const sym=item.textContent
   const relation=item.matches('.mrel')
   const binary=item.matches('.mbin')
   const open=item.matches('.mopen'),close=item.matches('.mclose')
   const word=item.matches('.text')
   const comma=prev?.matches('.mpunct')||/^[,:]$/.test(prev?.textContent)
   // A completed binomial coefficient or a powered group may be
   // followed by another factor. Never split the group from its power.
   const product=prev?.matches('.mord,.minner,.mop')&&
     prev.querySelector(':scope > .msupsub,:scope > .mfrac,:scope > .mord > .mtable')
   const fraction=item.matches('.mord')&&item.querySelector(':scope > .mfrac')
   const factor=(prev?.matches('.mclose')||product)&&(item.matches('.mopen,.minner,.mop')||fraction)||
     item.matches('.mop')&&prev?.matches('.mord,.minner,.mop')
   const textBreak=word||prev?.matches('.text')
   const spaced=gap.some(n=>parseFloat(n.style.marginRight)>.75)
   const dots=/^(?:…|⋯)$/.test(sym)||/^(?:…|⋯)$/.test(prev?.textContent)
   const digits=item.matches('.math-digits')||gap.length&&/^\d+$/.test(sym)&&/^\d+$/.test(prev?.textContent)
   const script=item.matches('.mord')&&prev?.matches('.mord')&&
    prev.querySelector(':scope > .msupsub')&&item.querySelector(':scope > .msupsub')
   const isOp=relation?'rel':binary?'op':''
   const cost=relation?(depth?12:3):binary?(/^[+−±∪∩]$/.test(sym)?6:sym==='⋅'?45:13):comma?(prev?.textContent===':'?5:depth?100:7):factor?27:textBreak?12:spaced?16:dots?60:digits?90:script?150:0
   if(!group||cost&&hasBase&&!close&&!prev?.matches('.mopen,.mrel,.mbin')&&!item.matches('.mpunct')&&
      !/^[.,;:，。]$/.test(sym)&&!/^(\)|）|，|。|、)/.test(sym)){
    start(cost+Math.max(0,depth)*30,isOp)
   }
   if(gap.length){
    if(!group.el.childElementCount){
     const pad=span('math-gap')
     pad.append(...gap);group.el.append(pad)
    }else group.el.append(...gap)
    gap=[]
   }
   group.el.append(item)
   if(close)depth--
   if(open)depth++
   if(!isOp&&!open&&!item.matches('.mpunct'))hasBase=true
   prev=item
  }
  // Avoid a line break inside a short argument such as T(n-1).
  // A longer line may still need that breakpoint as a last resort.
  for(let i=1;i<groups.length;i++){
   const g=groups[i],before=groups[i-1].el.textContent.replace(/[\s\u200b]/g,'')
   if(!before.includes('(')&&!groups.slice(Math.max(i-3,0),i).some(x=>x.el.textContent.includes('(')))continue
   const lhs=groups.slice(Math.max(i-3,0),i).map(x=>x.el.textContent).join('').replace(/[\s\u200b]/g,'')
   const rhs=groups.slice(i,i+3).map(x=>x.el.textContent).join('').replace(/[\s\u200b]/g,'')
   const a=lhs.match(/\(([^()]{1,8})$/),b=rhs.match(/^([^()]{1,8})\)/)
   if(a&&b&&a[1].length+b[1].length<=10)g.penalty+=180
  }
  run.replaceChildren(...groups.map(g=>g.el))
  return groups
 }

 // Minimise raggedness without forcing a centred, orphaned operator at
 // either end of a line. All widths are measured in the actual book font.
 function arrange(groups,avail,first,cont){
  const n=groups.length,score=Array(n+1).fill(Infinity),next=Array(n)
  score[n]=0
  for(let i=n-1;i>=0;i--){
   const indent=i?cont:first
   let used=0
   for(let j=i;j<n;j++){
    used+=groups[j].w-(j===i?groups[j].gap:0)
    if(used>avail&&i!==j)break
    const ragged=Math.max(0,1-(used+indent)/avail)
    const shift=Math.max(0,used+indent-avail)/avail
    const value=score[j+1]+(i?groups[i].penalty:0)+20+ragged**2*(j===n-1?17:49)+shift*44+(used>avail?1e4:0)
    if(value<score[i]){score[i]=value;next[i]=j+1}
   }
  }
  return next
 }
 function place(flow,render){
  const records=[]
  for(const run of flow.querySelectorAll('.math-run')){
   const groups=pieces(run)
   if(!groups.length)return false
   records.push({run,groups})
  }
  const size=parseFloat(getComputedStyle(flow).fontSize)
  const width=flow.clientWidth-2
  if(width<100)return false
  let anchor=0
  for(const record of records){
   const {run,groups}=record
   for(const g of groups){
    g.w=g.el.getBoundingClientRect().width
    g.gap=g.el.querySelector(':scope > .math-gap')?.getBoundingClientRect().width||0
   }
   record.avail=run.clientWidth-2
   record.note=run.matches('.math-note,.math-condition,.math-number')
   if(!record.note&&!run.closest('.math-cases')&&groups[1]?.op==='rel'&&!groups[0].op){
    const left=groups[0].w-groups[0].gap+groups[1].gap
    if(left<=width*.48){
     record.left=left
     anchor=Math.max(anchor,left)
    }
   }
  }
  for(const {run,groups,avail,note,left} of records){
   const widest=Math.max(...groups.map(g=>g.w-g.gap))
   const indent=note||run.closest('.math-cases')?0:anchor
   const first=left?indent-left:groups[0].op?indent:0
   const cont=Math.min(indent+.76*size,avail*.24)
   const next=arrange(groups,avail,first,cont)
   // Keep a short closing variable with a sentence that will wrap at
   // word spaces, instead of putting z_i and the brace on a line alone.
   const last=groups.length-1
   if(last>0&&groups[last].w<size*3.5&&groups[last-1].w>avail&&
      groups[last-1].el.querySelector(':scope > .text')&&groups[last].el.querySelector('.mclose'))next[last-1]=last+1
   run.replaceChildren()
   for(let i=0;i<groups.length;i=next[i]){
    const line=span('math-line')
    const slice=groups.slice(i,next[i])
    const w=slice.reduce((n,g)=>n+g.w,0)-slice[0].gap
    const offset=i?cont:first
    const pad=Math.max(0,Math.min(offset,avail-w))
    if(pad)line.style.paddingInlineStart=pad+'px'
    for(const g of slice)line.append(g.el)
    run.append(line)
    if(widest>avail){
     for(const part of line.querySelectorAll('.math-piece > .text')){
      if(!part.textContent.trim())continue
      const iter=document.createTreeWalker(part,NodeFilter.SHOW_TEXT)
      while(iter.nextNode())iter.currentNode.data=iter.currentNode.data.replace(/\u00a0/g,' ')
      part.parentElement.classList.add('math-prose')
     }
    }
   }
  }
  for(const brace of flow.querySelectorAll('.math-brace')){
   const h=brace.nextElementSibling.getBoundingClientRect().height/size
   const delimiter=atoms('\\left\\{\\rule[-'+Math.max(.01,h/2-.25).toFixed(3)+'em]{0pt}{'+h.toFixed(3)+'em}\\right.',render)
   const glyph=delimiter?.[0]?.querySelector('.mopen')
   if(!glyph)return false
   brace.append(glyph)
  }
  return true
 }
 // An oversized *inline* expression still belongs to its sentence.
 // Keep the original text style and MathML. Let the browser wrap at
 // complete KaTeX operands, without introducing another display.
 window.wrapInlineMath=function(el,limit){
  const roots=el.querySelectorAll(':scope > .katex > .katex-html > :is(.base,.katex-base)')
  for(const base of roots){
   if(base.getBoundingClientRect().width<=limit)continue
   const run=base.cloneNode(true)
   run.querySelector(':scope > :is(.strut,.katex-strut)')?.remove()
   const groups=pieces(run)
   if(groups.length<=1)continue
   const copy=base.textContent.replace(/[\s\u200b]/g,'')
   if(copy!==run.textContent.replace(/[\s\u200b]/g,''))continue
   const nodes=[]
   for(const part of groups){
    if(nodes.length)nodes.push(document.createElement('wbr'))
    nodes.push(part.el)
   }
   base.replaceChildren(...nodes)
   base.classList.add('math-inline-pieces')
   el.dataset.wrapped='1'
  }
 }
 // A long numerator or denominator gets continuation lines inside a
 // single fraction rule. Work only on the visual copy. No expression is
 // simplified, divided into separate fractions or replaced by a slash.
 function fractionArgument(src,start){
  while(/\s/.test(src[start]||''))start++
  if(src[start]!=='{'){
   const one=src.slice(start).match(/^(?:\\[a-zA-Z]+|\\.|[A-Za-z0-9])/)
   if(!one)return null
   return {end:start+one[0].length}
  }
  let depth=0
  for(const m of src.slice(start).matchAll(/\\(?:[A-Za-z]+|.)|[{}]/g)){
   if(m[0]==='{')depth++
   if(m[0]==='}'&&!--depth){
    const end=start+m.index+1
    return {start:start+1,end,text:src.slice(start+1,end-1)}
   }
  }
  return null
 }
 function operandBreaks(text){
  const stops=[]
  let brace=0,depth=0,paired=0
  for(const m of text.matchAll(/\\(?:[a-zA-Z]+|.)|[^\s]/g)){
   const c=m[0],i=m.index
   if(c==='{'){brace++;continue}
   if(c==='}'){brace--;continue}
   if(brace)continue
   if(c==='\\left'){paired++;continue}
   if(c==='\\right'){paired--;continue}
   if(paired)continue
   if(c===')'||c===']'){depth=Math.max(0,depth-1);continue}
   if(i>0){
    const prev=text.slice(0,i).trimEnd()
    const sign=c==='+'||c==='-'
    const multiply=c==='\\cdot'||c==='\\times'
    const nextFactor=c==='('&&/[)!}]$/.test(prev)||c==='k'&&prev.endsWith('!')||
      /^(?:p|q|C)$/.test(c)&&text[i+1]==='('&&prev.endsWith(')')
    const dots=c==='\\cdots'
    const word=c==='\\text'&&prev.endsWith('}')
    if((sign||multiply||nextFactor||dots||word)&&!/[+(\[=-]$/.test(prev)&&!/[\\^_]$/.test(prev))
     stops.push({i,cost:(sign?1:multiply?25:dots?50:65)+depth*80})
   }
   if(c==='('||c==='[')depth++
  }
  return stops
 }
 function foldFractions(src,host,render){
  if(!/\\d?frac/.test(src))return src
  const changes=[]
  const probe=span('math-probe')
  host.append(probe)
  const em=parseFloat(getComputedStyle(probe).fontSize)
  let room=host.clientWidth-em*.7-3
  // A summation sign and a trailing power can belong to the same
  // unbreakable piece as the fraction. Reserve their measured width.
  for(const rule of host.querySelectorAll('.math-line .frac-line')){
   const piece=rule.closest('.math-piece'),line=piece?.parentElement
   if(!line||line.scrollWidth<=line.clientWidth+1)continue
   const w=rule.getBoundingClientRect().width
   if(w>line.clientWidth*.48){
    const extra=Math.max(0,piece.getBoundingClientRect().width-w)
    room=Math.min(room,line.clientWidth-extra-em*.24)
   }
  }
  room=Math.max(room,em*3.5)
  const memo=new Map()
  function width(t){
   if(!memo.has(t)){
    const list=atoms('\\textstyle{}'+t,render)
    if(!list)return Infinity
    probe.replaceChildren(...list)
    memo.set(t,probe.getBoundingClientRect().width)
   }
   return memo.get(t)
  }
  function fold(text){
   if(!text||text.length<12||/\\(?:begin|end|left\.)/.test(text)||width(text)<=room)return
   // A phrase such as "higher order terms" belongs inside the
   // numerator. If necessary, wrap between whole words there.
   text=text.replace(/\\text\{([^{}]+ [^{}]+)\}/g,(all,phrase)=>{
    if(width(all)<=room-em)return all
    return phrase.split(/(?<= )/).map(w=>'\\text{'+w+'}').join('')
   })
   const stops=[{i:0,cost:0},...operandBreaks(text),{i:text.length,cost:0}]
   if(stops.length<3||stops.length>36)return
   // A shallow additive break is preferable to one through a product.
   // Keep each term whole when possible. A continuation is indented.
   const score=[0],previous=[]
   for(let j=1;j<stops.length;j++){
    score[j]=Infinity
    for(let k=j-1;k>=0;k--){
     const w=width(text.slice(stops[k].i,stops[j].i))+(k ? .5*em : 0)
     if(!Number.isFinite(w))continue
     if(w>room&&k+1<j)break
     // Keep a wider indivisible factor by itself. In large print the
     // local scroll then spans this factor, not the whole fraction.
     const excess=w>room?1e4+1000*(w-room):0
     const value=score[k]+excess+stops[k].cost+18+15*(1-w/room)**2
     if(value<score[j]){score[j]=value;previous[j]=k}
    }
   }
   if(!Number.isFinite(score.at(-1)))return
   const lines=[]
   for(let j=stops.length-1;j;j=previous[j]){
    const k=previous[j],part=text.slice(stops[k].i,stops[j].i)
    lines.unshift('&\\textstyle'+(k?'\\;{}':' ')+part)
   }
   if(lines.length>1)return '\\begin{aligned}'+lines.join('\\\\')+'\\end{aligned}'
  }
  let until=0
  try{
   for(const m of src.matchAll(/\\d?frac\b|\\d?frac(?=\d)/g)){
    if(m.index<until)continue
    const num=fractionArgument(src,m.index+m[0].length)
    const den=num&&fractionArgument(src,num.end)
    if(!den)continue
    until=den.end
    for(const a of [num,den]){
     const value=fold(a.text)
     if(value)changes.push([a.start,a.end-1,value])
    }
   }
  }finally{probe.remove()}
  let result=src
  for(const [start,end,value] of changes.reverse())result=result.slice(0,start)+value+result.slice(end)
  return result
 }

 window.reflowDisplay=function(el,render){
  const frame=el.querySelector('.katex-display'),html=frame?.querySelector('.katex-html')
  if(!html||frame.clientWidth<110||!el._wideHtml||el.dataset.texError)return
  // A correspondence consists of complete columns (top, arrow, bottom).
  // In the paired prefix/postfix example each column is a separate trace.
  // Wrap intact columns, preserving the native cells and all their marks.
  const seq=el.dataset.tex,originalWidth=frame.scrollWidth
  // The two Pascal triangles share a short explanation. Stack these
  // three complete panels. Keep every row, coloured mark and label.
  if(seq.startsWith('\\small \\begin{gathered}\\binom{0}{0}')&&seq.includes('(b)')){
   const panels=html.querySelectorAll(':scope > :is(.base,.katex-base) > .mord:has(> .mtable)')
   if(panels.length===3){
    const stack=span('math-panels')
    stack.append(...panels)
    html.replaceChildren(stack)
    el.dataset.reflow='panels'
    for(const panel of [panels[0],panels[2]]){
     const options=panel===panels[0]?[.72,.5,.32,.2,.06]:[.75,.5,.38]
     for(const gap of options){
      if(panel.getBoundingClientRect().width<=frame.clientWidth)break
      panel.style.setProperty('--panel-gap',gap+'em')
     }
    }
    return
   }
  }
  // Coordinates in the lattice keep both axes. Try a slightly
  // narrower intercolumn gap before enabling local panning.
  if(seq.startsWith('\\small \\begin{array}{cccccccc}')&&seq.includes('\\overset{\\bullet}')){
   el.dataset.compactGrid='lattice'
   return
  }
  if(seq.includes('\\begin{bmatrix}')&&!seq.includes('\\begin{matrix}')&&
     frame.clientWidth<parseFloat(getComputedStyle(html).fontSize)*12){
   el.dataset.compactGrid='tight'
   if(frame.scrollWidth<=frame.clientWidth+1)return
  }
  const mapping=seq.startsWith('\\begin{array}{ccccccccccccc}')&&seq.includes('\\updownarrow')
  const traces=seq.startsWith('\\begin{array}{cc}')&&seq.includes('\\underbrace')
  if(mapping||traces){
   const grid=html.querySelector('.mtable')
   if(grid){
    grid.classList.add('math-columns')
    for(const count of mapping?[7,5,4,3]:[1]){
     grid.style.setProperty('--math-cols',count)
     if(frame.scrollWidth<=frame.clientWidth+1){
      el.dataset.reflow='columns'
      return
     }
    }
    if(traces&&frame.scrollWidth<originalWidth-12){
     el.dataset.reflow='columns'
     return
    }
    grid.classList.remove('math-columns')
    grid.style.removeProperty('--math-cols')
   }
  }
  const flow=compose(el.dataset.tex.replaceAll('\\Bigl[\\qquad\\Bigr]','\\Bigl[\\quad\\Bigr]'),render)
  if(!flow)return
  const tag=html.querySelector(':scope > :is(.katex-tag,.tag)')
  const old=[...html.childNodes]
  const below=el.hasAttribute('data-tag-below')
  el.dataset.tagBelow='1'
  el.dataset.reflow='steps'
  html.replaceChildren(flow,...(tag?[tag]:[]))
  let ok=place(flow,render)
  if(ok&&frame.scrollWidth>frame.clientWidth+1){
   let alt=foldFractions(el.dataset.tex,flow,render)
   // Boolean matrix product in §2.6. Each entry consists of two ANDs
   // joined by OR. Wrap the entry inside its cell and give the three
   // matrix rows more separation than the two lines inside one entry.
   if(alt.includes('\\odot')&&alt.includes('\\begin{bmatrix}')){
    alt=alt.replace(/\\begin\{bmatrix\}([^]*?)\\end\{bmatrix\}/g,(all,body)=>{
     const entries=body.split(/&|\\\\/)
     const pair=/^(\([01]\\land[01]\))\\lor(\([01]\\land[01]\))$/
     if(entries.length!==9||!entries.every(entry=>pair.test(entry)))return all
     const inner=body.replaceAll('\\\\','\\\\[1.12em]').replace(
      /(\([01]\\land[01]\))\\lor(\([01]\\land[01]\))/g,
      '\\begin{gathered}\\textstyle $1\\\\[-.35em]\\textstyle\\lor$2\\end{gathered}')
     return '\\begin{bmatrix}'+inner+'\\end{bmatrix}'
    })
   }
   if(alt!==el.dataset.tex){
    const folded=compose(alt,render)
    // A tall SVG parenthesis must stay with both ends of its group.
    // Matrix brackets already stay together in their native grid.
    const stretched=alt.includes('\\left')&&folded?.querySelector('.mopen svg,.mclose svg')
    if(folded&&!stretched){
     flow.replaceWith(folded)
     ok=place(folded,render)
     el.dataset.reflow=alt.includes('\\odot')?'matrix':'fractions'
    }
   }
  }
  // In large print an intact matrix, radical or index may be wider
  // than a phone. Keep the surrounding derivation in steps, using at
  // most the width of its widest indivisible part for local panning.
  if(ok&&frame.scrollWidth>frame.clientWidth+1){
   const active=html.querySelector('.math-flow')
   const required=Math.ceil(active.getBoundingClientRect().width)+
    Math.max(0,...[...active.querySelectorAll('.math-line')].map(line=>line.scrollWidth-line.clientWidth))
   if(required>active.clientWidth+1&&required+8<originalWidth){
    active.style.minWidth=required+'px'
    if([...active.querySelectorAll('.math-line')].every(line=>line.scrollWidth<=line.clientWidth+1)){
     el.dataset.reflow='partial'
     return
    }
   }
  }
  if(!ok||frame.scrollWidth>frame.clientWidth+1){
   html.replaceChildren(...old)
   if(!below)delete el.dataset.tagBelow
   delete el.dataset.reflow
   return
  }
  el.classList.remove('tex-pan')
 }
})()
