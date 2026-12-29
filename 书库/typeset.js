'use strict';
// Offline KaTeX typesetting, narrow-viewport line-break switching, and one-page adaptive table fitting.
(function(){
 const katexOpts=display=>({displayMode:!!display,throwOnError:true,strict:false,trust:false,output:'htmlAndMathml'})
 // Original e-book editions use a mixture of HTML subscripts, MathML and
 // TeX. Read their structure without changing the stored searchable source.
 const symbols={
  '∕':'/','∗':'\\ast','◦':'\\circ','≺':'\\prec','≼':'\\preccurlyeq','⪯':'\\preceq','≻':'\\succ','≽':'\\succcurlyeq',
  '↑':'\\uparrow','↓':'\\downarrow','⊙':'\\odot','⟺':'\\iff','ℵ':'\\aleph','∠':'\\angle','∆':'\\Delta','Ω':'\\Omega',
  '𝜆':'\\lambda','𝛼':'\\alpha','𝜇':'\\mu','𝜖':'\\epsilon','𝜎':'\\sigma','𝜅':'\\kappa','𝜒':'\\chi','𝛿':'\\delta',
  '𝜙':'\\phi','𝜋':'\\pi','𝜄':'\\iota','𝛽':'\\beta','𝛾':'\\gamma','𝔠':'\\mathfrak{c}','𝒫':'\\mathcal{P}',
  '𝓁':'\\ell','𝜿':'\\kappa','𝛷':'\\Phi','𝝀':'\\boldsymbol{\\lambda}','𝛀':'\\boldsymbol{\\Omega}',
  '𝚯':'\\boldsymbol{\\Theta}','𝝅':'\\boldsymbol{\\pi}','𝝓':'\\boldsymbol{\\phi}',
  '⇒':'\\Rightarrow','→':'\\to','←':'\\gets','↔':'\\leftrightarrow','⇔':'\\Leftrightarrow',
  '∃':'\\exists','∀':'\\forall','∧':'\\land','∨':'\\lor','⊕':'\\oplus','¬':'\\neg','≡':'\\equiv',
  '⊆':'\\subseteq','⊇':'\\supseteq','⊂':'\\subset','⊃':'\\supset','∪':'\\cup','∩':'\\cap','∘':'\\circ',
  '≈':'\\approx','∼':'\\sim','∣':'\\mid','∤':'\\nmid','∴':'\\therefore','∖':'\\setminus',
  '∥':'\\parallel','∇':'\\nabla','∂':'\\partial','≔':'\\coloneqq','≢':'\\not\\equiv',
  'ρ':'\\rho','τ':'\\tau','ν':'\\nu','μ':'\\mu','ψ':'\\psi','η':'\\eta','κ':'\\kappa','δ':'\\delta',
  'ξ':'\\xi','χ':'\\chi','Γ':'\\Gamma','Λ':'\\Lambda','Ψ':'\\Psi','ζ':'\\zeta','∫':'\\int',
  '–':'-','−':'-','·':'\\cdot','⋅':'\\cdot','×':'\\times','…':'\\ldots','⋯':'\\cdots',
  '⌊':'\\lfloor','⌋':'\\rfloor','⌈':'\\lceil','⌉':'\\rceil','〈':'\\langle','〉':'\\rangle',
  '⟨':'\\langle','⟩':'\\rangle','≤':'\\le','≥':'\\ge','≠':'\\ne','∈':'\\in','∉':'\\notin',
  '∏':'\\prod','∑':'\\sum','⋃':'\\bigcup','⋂':'\\bigcap','∞':'\\infty','∅':'\\emptyset',
  'Θ':'\\Theta','Ω':'\\Omega','Δ':'\\Delta','Π':'\\Pi','Σ':'\\Sigma','Φ':'\\Phi',
  'ε':'\\varepsilon','ϵ':'\\epsilon','φ':'\\varphi','ϕ':'\\phi','α':'\\alpha','β':'\\beta',
  'γ':'\\gamma','λ':'\\lambda','π':'\\pi','θ':'\\theta','ω':'\\omega','σ':'\\sigma',
  'ℕ':'\\mathbb{N}','ℤ':'\\mathbb{Z}','ℝ':'\\mathbb{R}','ℂ':'\\mathbb{C}',
  'ℋ':'\\mathcal{H}','ℱ':'\\mathcal{F}','ℓ':'\\ell','‖':'\\Vert','†':'\\dagger',
  '⋘':'\\lll','⋙':'\\ggg','■':'\\blacksquare','∎':'\\blacksquare','▪':'\\blacksquare','□':'\\square',
  '′':"'",'’':"'",'″':"''",'‴':"'''",' ':'\\,',' ':'\\quad','\\':'\\backslash',
  '#':'\\#','&':'\\&','%':'\\%','_':'\\_','$':'\\$','{':'\\{','}':'\\}'
 }
 function notation(s){
  const tokens=s.replace(/\d(?:[ \u00a0]+[01]{4}){1,}\b/g,m=>m.replace(/[ \u00a0]+/g,'\u2009')).match(/[A-Za-z]+|√|∛|./gsu)||[]
  let out=''
  for(const t of tokens){
   if(/^(lg|ln|log|sin|cos|tan|min|max|lim|exp|det|gcd|Pr|deg|arcsin|arctan)$/.test(t))out+='\\'+t+' '
   else if(t==='lcm'||t==='div')out+='\\operatorname{'+t+'}'
   else if(t==='mod')out+='\\bmod '
   else if(/^[a-zA-Z]{3,}$/.test(t)&&!(/^[wxyz]+$/i.test(t)||/^[a-f]+$/.test(t)||/^(?:uvw|mnp|pqr|ksm|ktm|acx|cax|xax|ijk|aRb|aSb)$/.test(t)))out+='\\mathrm{'+t+'}'
   else if(t===',')out+=',\\allowbreak '
   else if(Object.hasOwn(symbols,t))out+=symbols[t]+(symbols[t].startsWith('\\')?' ':'')
   else out+=t
  }
  return out
 }
 function readNotation(node){
  if(node.nodeType===3)return notation(node.nodeValue)
  if(node.nodeType!==1)return ''
  if(node.hasAttribute('data-tex'))return node.parentElement.childNodes.length===1?
   node.dataset.tex:'{'+node.dataset.tex+'}'
  const tag=node.localName
  // A PDF exporter splits a single script whenever the font changes.
  // Join adjacent HTML scripts of the same level before inserting braces.
  const parts=[]
  for(let ch=node.firstChild;ch;ch=ch.nextSibling){
   const kind=ch.localName
   let part=readNotation(ch)
   if((kind==='sup'||kind==='sub')&&part!=null){
    while(ch.nextSibling?.localName===kind){
     ch=ch.nextSibling
     const continuation=readNotation(ch)
     if(continuation==null)return null
     part=part.slice(0,-1)+continuation.slice(2)
    }
   }
   parts.push(part)
  }
  if(parts.includes(null))return null
  const body=parts.join('')
  switch(tag){
   case 'span':return node.classList.contains('overline')?'\\overline{'+body+'}':body
   case 'code':return /^[0-9+*-]+$/.test(body)?'\\mathtt{'+body+'}':null
   case 'u':return '\\underline{'+body+'}'
   case 'em':case 'i':case 'math':case 'mo':case 'mn':case 'mi':case 'mrow':return body
   case 'strong':case 'b':return '\\mathbf{'+body+'}'
   case 'sub':return '_{'+body+'}'
   case 'sup':return '^{'+body+'}'
   case 'wbr':return '\\allowbreak '
   case 'mspace':return '\\,'
   case 'mtext':return '\\text{'+node.textContent+'}'
   case 'msqrt':return '\\sqrt{'+body+'}'
   case 'mfrac':return '\\frac{'+parts[0]+'}{'+parts[1]+'}'
   case 'msub':case 'munder':return '{'+parts[0]+'}_{'+parts[1]+'}'
   case 'msup':return '{'+parts[0]+'}^{'+parts[1]+'}'
   case 'msubsup':return '{'+parts[0]+'}_{'+parts[1]+'}^{'+parts[2]+'}'
   case 'mover':return parts[1]==='^'?'\\hat{'+parts[0]+'}':null
   default:return null // Preserve mixed content and interactive descendants intact.
  }
 }
 function prepareNotation(root){
  for(let el of root.querySelectorAll('span.math, math:not(.katex math)')){
   if(el.closest('[data-tex],pre:not(.k-code pre),code:not(.k-code code)')||el.parentElement.closest('span.math'))continue
   let tex=readNotation(el)
   if(!tex?.trim())continue
   // Detached editorial footnotes, end markers and fragments belong to
   // preceding text. A new typesetting box would give them a false base.
   if(/^\s*[\^_]/.test(tex)||/[\u4e00-\u9fff]{2,}/.test(tex)&&!tex.includes('\\text{'))continue
   if(/^[\u4e00-\u9fff]+$/.test(tex.trim())){
    el.classList.remove('math')
    continue
   }
   const display=el.parentElement.matches('.k-math .cell,.k-math,.preview-item.k-math')&&
    Array.from(el.parentElement.childNodes).every(n=>n===el||n.nodeType===1&&n.matches("br,span.math,span.tex,[data-legacy]")||n.nodeType===3&&!n.textContent.trim())
   tex=tex.trim().replace(/([√∛])(\((?:[^()]|\([^()]*\))+\)|\\mathrm\{rank\}|\|[a-zA-Z]\||[a-zA-Z]|\d+)/g,
    (_,op,arg)=>(op==='√'?'\\sqrt{':'\\sqrt[3]{')+arg+'}')
    .replace(/(\\[a-zA-Z]+) \u0302/g,'\\hat{$1}')
    .replace(/(\\[a-zA-Z]+) \u0303/g,'\\tilde{$1}')
    // Split scripts in the source: C<sub>S</sub>′<sub>,j</sub> and 2<sup>p</sup>′.
    .replace(/_\{([^{}]*)\}('+)\s*_\{([^{}]*)\}/g,'_{$1$2$3}')
    .replace(/('\s*_\{[^{}]+)\}('+)/g,'$1$2}')
    .replace(/(\^\{(?:[^{}]|\{[^{}]*\})+)\}('+)/g,'$1$2}')
    .replace(/([a-zA-Z0-9])[\u0304\u0305]/g,'\\bar{$1}')
    .replace(/([a-zA-Z])\u0302/g,'\\hat{$1}').replace(/([a-zA-Z])\u0303/g,'\\tilde{$1}')
   if(/[√∛]/.test(tex))continue
   if(display)tex=tex.replace(/(?:\\quad\s*)+\(([\dA-Z]+\.\d+)\)$/,'\\tag{$1}')
   if(el.localName==='math'){
    const host=document.createElement('span')
    el.replaceWith(host);host.append(el);el=host
   }
   el.dataset.tex=tex
   el.dataset.legacy='1'
   if(display)el.dataset.display='1'
  }
 }
 const typesetCache=new Map()
 function renderTexString(tex,display){
  const key=Number(display)+':'+tex
  if(typesetCache.has(key))return typesetCache.get(key)
  const result=compileTex(tex,display)
  if(result?.ok&&result.html.length<24000){
   if(typesetCache.size>=1024)typesetCache.delete(typesetCache.keys().next().value)
   typesetCache.set(key,result)
  }
  return result
 }
 function compileTex(tex,display){
  if(!window.katex)return null
  try{
   const html=window.katex.renderToString(tex,katexOpts(display))
   // KaTeX 0.19.1 repeats M before the reinforcing stroke of very tall floor signs.
   return {ok:true,html:html.replace(/(<path d="M319 602 V0 H403 V602 [^"]*?H319z\s+)MM(?=319 602 V0 H403 V602 )/g,'$1M')}
  }catch(err){
   try{
    return {ok:false,err:String(err&&err.message||err),html:window.katex.renderToString(tex,{...katexOpts(display),throwOnError:false})}
   }catch(err2){
    return {ok:false,err:String(err2&&err2.message||err2),html:''}
   }
  }
 }
 window.renderTypography=function renderTypography(root){
  if(!root||!window.katex)return
  lastFit.delete(root)
  prepareNotation(root)
  const nodes=root.querySelectorAll('[data-tex]')
  for(const el of nodes){
   if(!root.contains(el))continue
   let tex=el.dataset.tex||''
   const inCompactCell=!!el.closest('td,th,code,pre,h1,h2,h3,h4')&&!el.parentElement.matches('.eq-item')
   const hasTag=/(?:^|[^\\])\\tag\*?\s*\{/.test(tex)
   const standalone=el.parentElement.matches('.k-p .cell,.k-math .cell')&&
    el.parentElement.childElementCount===1&&!Array.from(el.parentElement.childNodes).some(n=>n.nodeType===3&&n.textContent.trim())
   const display=(el.dataset.display==='1'||hasTag||standalone)&&!inCompactCell
   if(hasTag&&inCompactCell){
    tex=tex.replace(/\\tag\*?\s*\{([^{}]*)\}/g,'\\;\\text{($1)}')
   }
   el.classList.toggle('tex-display',display)
   if(el._wideTex===tex&&el._wideDisplay===display&&el._wideHtml!==undefined){
    if(el.dataset.rendered!=='wide'&&el.dataset.rendered!=='narrow'){
     el.innerHTML=el._wideHtml
     el.dataset.rendered='wide'
    }
    continue
   }
   const res=renderTexString(tex,display)
   if(!res)continue
   if(!res.ok&&el.dataset.legacy){
    el.dataset.texError=res.err
    delete el.dataset.tex
    el.classList.remove('tex-display')
    continue
   }
   if(el.dataset.legacy)el.classList.replace('math','tex')
   el._wideTex=tex
   el._wideDisplay=display
   el._wideHtml=res.html
   el._narrowHtml=undefined
   if(res.html)el.innerHTML=res.html
   else el.textContent=tex
   if(!res.ok)el.dataset.texError=res.err||'katex'
   else delete el.dataset.texError
   el.dataset.rendered='wide'
   if(el.closest('a,button'))continue
   if(!el.hasAttribute('tabindex'))el.tabIndex=0
   el.setAttribute('role','button')
   el.setAttribute('aria-label','数学公式，点击复制 LaTeX')
   if(!el.title)el.title='点击复制 LaTeX'
  }
 }
 function fitCells(grid){
  // Work on a measured panel copy. The reader still owns the complete,
  // unmodified cells for zoom and for both language-specific exports.
  const narrow=[...grid.querySelectorAll('th,td')].filter(cell=>cell.scrollWidth>cell.clientWidth+1)
  for(const cell of narrow){
   const css=getComputedStyle(cell)
   const width=cell.clientWidth-parseFloat(css.paddingLeft)-parseFloat(css.paddingRight)-2
   if(width<80)continue
   const terms=[...cell.querySelectorAll('[data-tex]')]
   for(const el of terms){
    if(!el._wideHtml){
     el._wideHtml=el.innerHTML
     el._wideTex=el.dataset.tex
     el._wideDisplay=false
    }
    const aligned=/\\begin\{(?:aligned|gathered|cases)\}/.test(el.dataset.tex)
    if(!aligned)window.wrapInlineMath?.(el,width)
    if(cell.scrollWidth<=cell.clientWidth+1)continue
    if(!aligned&&!el.dataset.tex.includes('\\frac')&&!el.dataset.tex.includes('\\dfrac'))continue
    const box=document.createElement('span')
    box.className='katex-display'
    box.innerHTML=el._wideHtml
    el.classList.add('tex-display')
    el.replaceChildren(box)
    delete el.dataset.wrapped
    el._wideHtml=el.innerHTML
    el._wideDisplay=true
    window.reflowDisplay?.(el,renderTexString)
    if(box.scrollHeight>box.clientHeight)el.style.setProperty('--math-tail',(box.scrollHeight-box.clientHeight+1)+'px')
   }
  }
 }

 function fitTables(root){
  window.bookTables?.restore(root)
  for(const view of root.querySelectorAll('.table-view')){
   const width=view.clientWidth
   if(!width)continue
   const tables=[...view.querySelectorAll('table')].filter(t=>!t.closest('td,th'))
   for(const table of tables){
    delete table.dataset.records
    delete table.dataset.fit
    window.bookTables?.prepare(table)
    if(Math.max(table.scrollWidth,table.offsetWidth)<=width+1)continue
    table.dataset.fit='tight'
    if(Math.max(table.scrollWidth,table.offsetWidth)<=width+1)continue
    window.bookTables?.fit(table,width,fitCells)
   }
  }
 }
 function resetFormulas(root){
  for(const row of root.querySelectorAll('[data-stack-math]'))delete row.dataset.stackMath
  for(const item of root.querySelectorAll('.eq-item[data-label-above]'))delete item.dataset.labelAbove
  for(const el of root.querySelectorAll('.tex-display,[data-wrapped],.tex-inline-pan,[data-compact-grid]')){
   el.style.removeProperty('--math-tail')
   el.classList.remove('tex-pan','tex-inline-pan')
   el.removeAttribute('aria-keyshortcuts')
   el.removeAttribute('aria-description')
   delete el.dataset.compactGrid
   delete el.dataset.tagBelow
   if(el.dataset.reflow||el.dataset.wrapped){
    if(el._wideHtml!==undefined)el.innerHTML=el._wideHtml
    delete el.dataset.reflow
    delete el.dataset.wrapped
   }
  }
 }
 function panHint(el){
  el.setAttribute('aria-keyshortcuts','ArrowLeft ArrowRight')
  el.setAttribute('aria-description',document.documentElement.dataset.mode==='en'?
   'Use the left and right arrow keys to see the full equation.':'可横向滑动或用左右方向键查看完整公式。')
 }
 function fitFormulas(root){
  if(!window.katex)return
  const frames=[...root.querySelectorAll('.tex-display > .katex-display')]
  const crowded=box=>box.clientWidth&&box.scrollWidth>box.clientWidth+1
  const stack=new Set()
  // A pair of translation columns can share the full line first. Formula
  // numbers remain visible, on their own line if there is no side room.
  for(const box of frames){
   if(!crowded(box))continue
   const col=box.closest('.cell'),row=col?.closest('.row.paired')
   if(row&&row.clientWidth>1.8*col.clientWidth)stack.add(row)
  }
  for(const row of stack)row.dataset.stackMath='1'
  const pending=frames.filter(crowded)
  for(const box of pending){
   if(box.querySelector('.katex-tag,.tag'))box.parentElement.dataset.tagBelow='1'
   if(box.querySelector('.mtable > .arraycolsep'))box.parentElement.dataset.compactGrid='1'
  }
  // Release an exercise label's column only when it makes a difference.
  for(const box of pending){
   const item=box.closest('.eq-item')
   if(item&&crowded(box)&&box.scrollWidth<=item.clientWidth-5)item.dataset.labelAbove='1'
  }
  for(const box of pending){
   if(!crowded(box))continue
   const el=box.parentElement
   window.reflowDisplay?.(el,renderTexString)
   if(!crowded(box))continue
   const item=box.closest('.eq-item')
   if(item&&!item.dataset.labelAbove){
    item.dataset.labelAbove='1'
    if(crowded(box))window.reflowDisplay?.(el,renderTexString)
   }
  }
  // Measure both axes after reflow. Leave room for the last descender
  // and use a single keyboard-accessible pan only for an indivisible unit.
  const tails=[]
  for(const el of root.querySelectorAll('.tex-display')){
   const box=el.querySelector('.katex-display')
   if(!box?.clientWidth)continue
   const missing=box.scrollHeight-box.clientHeight
   if(missing>0)tails.push([el,missing+1])
   const pan=crowded(box)
   el.classList.toggle('tex-pan',pan)
   box.classList.toggle('pan',pan)
   if(pan)panHint(el)
  }
  for(const [el,h] of tails)el.style.setProperty('--math-tail',h+'px')
 }
 function fitInline(root){
  // Most inline math is already breakable. Limit additional measurements
  // to paragraphs wider than their column, leaving short prose untouched.
  const wide=el=>el.clientWidth&&el.scrollWidth>el.clientWidth+1
  const cells=[...root.querySelectorAll('.cell,.preview-item')].filter(wide)
  for(const cell of cells){
   if(cell.closest('.k-code,.k-table,.k-figure'))continue
   const sty=getComputedStyle(cell),bounds=cell.getBoundingClientRect()
   const width=cell.clientWidth-parseFloat(sty.paddingLeft)-parseFloat(sty.paddingRight)-2
   if(width<72)continue
   const left=bounds.left+parseFloat(sty.paddingLeft),right=left+width+2
   const over=el=>[...el.getClientRects()].some(r=>r.width>width+2||r.left<left-1||r.right>right+1)
   const nodes=[...cell.querySelectorAll('[data-tex]:not(.tex-display)')].filter(over)
   for(const el of nodes){
    if(el.querySelector('.mtable > .arraycolsep'))el.dataset.compactGrid='1'
    window.wrapInlineMath?.(el,width)
   }
   if(!wide(cell))continue
   for(const el of nodes.filter(over)){
    // An entire radical, for example, may exceed a large-print line.
    el.classList.add('tex-inline-pan')
    if(wide(el))panHint(el)
   }
  }
 }
 // Layout, fonts and the open set of answer/diagram disclosures are
 // part of the measurement. Repeated notifications from the same frame
 // need not dismantle and rebuild the finished page.
 const lastFit=new WeakMap()
 let fontRevision=0
 document.fonts?.addEventListener('loadingdone',()=>fontRevision++)
 function signature(root){
  const cell=root.querySelector('.cell')||root
  const style=getComputedStyle(cell)
  return [root.firstElementChild,root.lastElementChild,root.childElementCount,
   cell,root.clientWidth,cell.clientWidth,innerWidth,style.fontSize,style.fontFamily,
   document.documentElement.dataset.mode,fontRevision,document.fonts?.status,
   ...root.querySelectorAll('details[open]')]
 }
 window.fitTypography=function fitTypography(root){
  if(!root)return
  const old=lastFit.get(root),now=signature(root)
  if(old&&old.length===now.length&&old.every((x,i)=>x===now[i]))return
  resetFormulas(root)
  fitFormulas(root)
  fitInline(root)
  fitTables(root)
  lastFit.set(root,signature(root))
 }
})()
