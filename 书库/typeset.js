'use strict';
// Offline KaTeX typesetting, narrow-viewport line-break switching, and one-page adaptive table fitting.
(function(){
 const katexOpts=display=>({displayMode:!!display,throwOnError:true,strict:false,trust:false,output:'htmlAndMathml'})
 function renderTexString(tex,display){
  if(!window.katex)return null
  try{
   return {ok:true,html:window.katex.renderToString(tex,katexOpts(display))}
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
  const nodes=root.querySelectorAll('[data-tex]')
  for(const el of nodes){
   let tex=el.dataset.tex||''
   const inCompactCell=!!el.closest('td,th,code,pre,h1,h2,h3,h4')
   const hasTag=/(?:^|[^\\])\\tag\*?\s*\{/.test(tex)
   const display=(el.dataset.display==='1'||hasTag)&&!inCompactCell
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
   el._wideTex=tex
   el._wideDisplay=display
   el._wideHtml=res.html
   el._narrowHtml=undefined
   if(res.html)el.innerHTML=res.html
   else el.textContent=tex
   if(!res.ok)el.dataset.texError=res.err||'katex'
   else delete el.dataset.texError
   el.dataset.rendered='wide'
   if(!el.hasAttribute('tabindex'))el.tabIndex=0
   el.setAttribute('role','button')
   el.setAttribute('aria-label','数学公式，点击复制 LaTeX')
   if(!el.title)el.title='点击复制 LaTeX'
  }
 }
 function fitTables(root){
  const views=root.querySelectorAll('.table-view')
  for(const view of views){
   const viewW=view.clientWidth
   if(!viewW||viewW<120)continue
   const tables=view.querySelectorAll('table')
   for(const table of tables){
    if(table.closest('td,th'))continue
    const host=table.parentElement&&table.parentElement.clientWidth>=120?table.parentElement:view
    const avail=Math.min(viewW,host.clientWidth||viewW)
    delete table.dataset.fit
    table.style.removeProperty('--table-font')
    if(table.scrollWidth<=avail+1)continue
    table.dataset.fit='compact'
    if(table.scrollWidth<=avail+1)continue
    table.dataset.fit='tight'
    if(table.scrollWidth<=avail+1)continue
    const ratio=table.scrollWidth/avail
    if(ratio<=1.30){
     const basePx=parseFloat(getComputedStyle(table).fontSize)||14
     const scaled=Math.max(11.5,Math.floor((basePx/ratio)*0.975*10)/10)
     table.dataset.fit='scaled'
     table.style.setProperty('--table-font',scaled+'px')
     if(table.scrollWidth>avail+2&&scaled<=11.6){
      // Still overflows even at minimum legible font: revert to clean tight scroll.
      table.dataset.fit='tight'
      table.style.removeProperty('--table-font')
     }
    }
   }
  }
 }
 function fitFormulas(root){
  if(!window.katex)return
  const narrowNodes=root.querySelectorAll('[data-tex][data-narrow]')
  for(const el of narrowNodes){
   const host=el.closest('.cell,td,th,.k-math')||el.parentElement
   if(!host||!host.clientWidth)continue
   const avail=host.clientWidth-(el.closest('td,th')?12:4)
   if(avail<=40)continue
   if(el.dataset.rendered!=='wide'&&el._wideHtml!==undefined){
    el.innerHTML=el._wideHtml
    el.dataset.rendered='wide'
   }
   const inner=el.querySelector('.katex-display')||el
   const wideW=Math.max(el.scrollWidth,inner.scrollWidth,el.getBoundingClientRect().width)
   if(wideW>avail+1){
    if(el._narrowHtml===undefined){
     const res=renderTexString(el.dataset.narrow,el._wideDisplay)
     el._narrowHtml=res&&res.html?res.html:null
     if(res&&!res.ok)el.dataset.narrowError=res.err||'katex'
    }
    if(el._narrowHtml){
     el.innerHTML=el._narrowHtml
     el.dataset.rendered='narrow'
    }
   }
  }
  const displays=root.querySelectorAll('.tex-display')
  for(const el of displays){
   el.style.removeProperty('--math-scale')
   delete el.dataset.mathFit
   const host=el.closest('.cell')||el.parentElement
   if(!host||!host.clientWidth)continue
   const avail=host.clientWidth-6
   if(avail<120)continue
   const katexEl=el.querySelector('.katex-display > .katex')||el.querySelector('.katex-display')||el
   const need=Math.max(el.scrollWidth,katexEl.scrollWidth)
   if(need>avail+2){
    const ratio=need/avail
    if(ratio<=1.65){
     const scale=Math.max(0.62,Math.floor((1/ratio)*0.96*100)/100)
     el.dataset.mathFit='scaled'
     el.style.setProperty('--math-scale',String(scale))
    }
   }
   const after=el.querySelector('.katex-display')||el
   el.classList.toggle('tex-pan',Math.max(el.scrollWidth,after.scrollWidth)>avail+2)
  }
 }
 window.fitTypography=function fitTypography(root){
  if(!root)return
  fitFormulas(root)
  fitTables(root)
 }
})()
