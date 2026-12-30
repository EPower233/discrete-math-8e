import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { blocks } from './blocks.mjs'
import { questions } from './questions.mjs'
import { formula } from './formula.mjs'

export function loadBlocks(book,vp,base) {
  const load = key => JSON.parse(readFileSync(join(vp,'manuscript',key+'.json'),'utf8'))
  const slug=book.slug, guide=load('guide'), annotations=load('annotations')
  return page => {
    const id=page.id
    if (!/^[a-z0-9.-]+$/i.test(id)) throw Error('Invalid chapter: '+id)
    const source=load(id)
    const rows=blocks(page,source,{slug,base,guide,annotations})
    if (source.length+1!==rows.length) throw Error('Missing rows in '+id)
    for (const [i,row] of rows.entries()) {
      for (const lang of ['z','e','both','before','after']) {
        if(!row[lang]) continue
        row[lang]=formula(row[lang],{slug,path:page.path,kind:row.kind,block:i-1,lang:lang==='z'?'zh':lang==='e'?'en':lang})
          .replace(/<span class="katex-display">/g,'<span class="katex-display" tabindex="0" aria-haspopup="dialog">')
      }
    }
    const quiz=questions(page,source,guide)
    if (/^dm-(?:answers-|sup-\d+-)/.test(id)) for(const q of quiz) q.push('答案')
    return {rows,quiz}
  }
}
