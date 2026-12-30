// Build-time adapter for the three aligned manuscripts. Only the bilingual
// fragments themselves contain markup. All catalogue and editorial text is plain.
const enc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;')
  .replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const pathTo = (base, id, i) => `${base}read/${id}.html${i == null ? '' : '#b' + i}`
const address = (base, href) => href.replace(/^\/?#read\/([\w-]+)(?:\/(\d+))?$/,
  (_, id, i) => pathTo(base, id, i))
const isHeading = k => /^h[1-4]$/.test(k)
const hasArtwork = k => ['figure', 'table', 'mixed'].includes(k)
const parallel = (z, e, tag = 'span') =>
  `<${tag} lang="zh-CN" class="book-local-zh">${z}</${tag}><${tag} lang="en" class="book-local-en">${e}</${tag}>`

const linkNames = {
  '答案': 'Answer', '题解': 'Solution', '原题': 'Question', '手册': 'Manual', '讲义': 'Lecture notes',
  '教材': 'Textbook', '教学建议': 'Teaching suggestions', '题库': 'Test bank', '题库答案': 'Test bank answers',
  '试卷': 'Test', '整卷答案': 'Test answers', '样卷': 'Sample test', '手册导言': 'Manual introduction',
  '讲义导言': 'Lecture introduction',
}
function related(base, links, more) {
  const anchors = []
  for (const [name, id, i] of links ?? []) {
    const en = name.replace(/^[^ ]+/, w => linkNames[w] || w)
    anchors.push(`<a href="${pathTo(base, id, i)}">${parallel(enc(name), enc(en))}</a>`)
  }
  for (const { href, zh, en, why, whyEn } of more ?? []) {
    const z = [zh, why].filter(Boolean).join(' · ')
    const e = [en, whyEn].filter(Boolean).join(' · ')
    anchors.push(`<a href="${enc(address(base, href))}">${parallel(enc(z), enc(e))}</a>`)
  }
  return anchors.length ? `<div class="book-links">${anchors.join('')}</div>` : ''
}

// Index once per book. A discrete-math diagram can have both a local figure
// number and a global guide key. Both destinations must remain addressable.
const guideIndexes = new WeakMap()
function guidePage(guide, id) {
  if (!guide) return {}
  if (!guideIndexes.has(guide)) {
    const pages = Object.create(null)
    const page = id => pages[id] ??= { aliases: new Map(), questions: new Map() }
    for (const [key, [route, index]] of Object.entries(guide.BOOK_GUIDE ?? guide)) {
      page(route).aliases.set(index, key)
    }
    for (const [key, [route, index, links]] of Object.entries(guide.BOOK_QUESTIONS ?? {})) {
      page(route).questions.set(index, { key, links })
    }
    guideIndexes.set(guide, pages)
  }
  return guideIndexes.get(guide)[id] ?? {}
}

function captionMap(page, source) {
  const captions = new Map()
  const targets = new Map()
  source.forEach((b, i) => {
    if (b.k !== 'caption') return
    const refs = (b.z || '') + b.e
    const link = [...refs.matchAll(/href="\/?#read\/([\w-]+)\/(\d+)"/g)]
      .find(([, id, j]) => id === page.id && hasArtwork(source[j]?.k))
    // Captions occupy a separate numbered block. Use aria-describedby across
    // rows rather than relocating the text and destroying a link destination.
    const isObject = j => hasArtwork(source[j]?.k)
    const j = link ? +link[2] : isObject(i - 1) !== isObject(i + 1) ? (isObject(i - 1) ? i - 1 : i + 1) : -1
    if (j < 0) return
    targets.set(i, j)
    const ids = captions.get(j) || []
    ids.push('b' + i)
    captions.set(j, ids)
  })
  return { captions, targets }
}

function pagesOf(b) {
  return b.last && b.last !== b.p ? `${b.p}–${b.last}` : b.p
}

function editionRef(page, edition) {
  if (!page.ref) return ''
  const [number, name, relation] = page.ref
  return `<details class="book-variant"><summary>${parallel('中译本对照', 'Chinese edition')}</summary>` +
    `<p lang="zh-CN">第 ${edition} 版，第 ${enc(number)} 页 · ${enc(name)}（${enc(relation)}）</p></details>`
}

function contentsNote(page, meta) {
  const missing = meta?.netSource?.listedButNoSeparateText
  if (page.id !== 'net-contents' || !missing?.length) return ''
  const list = missing.map(({title, pages}) =>
    `<li lang="en">${enc(title)} (PDF ${enc(pages.join(', '))})</li>`)
  return `<details class="book-source"><summary>${parallel('目录中列出但底本未单列正文的条目',
    'Contents entries without separate text in the source')}</summary><ul>${list.join('')}</ul></details>`
}

function editorial(b, index, env) {
  const { notes, variants, edition } = env
  const note = b.note || notes.get(index)?.[3]
  const page = b.notePage ?? notes.get(index)?.[2] ?? b.p
  const comparisons = b.comparison || variants.get(index)
  let html = ''
  if (note) {
    html += `<aside class="book-note"><p lang="zh-CN"><strong>校注 · 原书第 ${enc(page)} 页</strong> ${enc(note)}</p></aside>`
  }
  if (comparisons?.length) {
    const items = comparisons.map(([p, text]) =>
      `<p lang="zh-CN"><strong>第 ${edition} 版，第 ${enc(p)} 页</strong> ${enc(text)}</p>`)
    html += `<details class="book-variant"><summary>${parallel('版本对照', 'Edition notes')}</summary>${items.join('')}</details>`
  }
  if (b.verbatim) {
    html += `<small class="book-verbatim">${parallel('此段保留原文', 'Original passage')}</small>`
  }
  return html
}

function evidence(b, env) {
  if (env.meta?.netSource == null && !b.e.includes('data-gap=')) return ''
  const ids = new Set([...((b.e || '') + (b.z || '')).matchAll(/data-gap="([\d-]+)"/g)].map(m => m[1]))
  if (!ids.size) return ''
  const rows = []
  for (const id of ids) {
    const entry = env.meta?.gaps?.[id]
    const where = id.split('-')[0]
    const line = entry ? enc(entry[1]) : `原书第 ${where} 页此处缺文，未补写。`
    rows.push(`<li id="gap-${id}"><strong>${id}</strong> ${line}</li>`)
  }
  return `<details class="book-source"><summary>${parallel('校勘依据', 'Source notes')} · ${ids.size}</summary>` +
    `<ul lang="zh-CN">${rows.join('')}</ul></details>`
}

// Preserve inline markup, MathML, TeX attributes, diagram geometry and source
// alternatives. Keep the normalized URLs independent of the current route.
function fragment(s, env) {
  if (!s) return ''
  return s.replace(/\bhref="(\/?#read\/[^"]+)"/g, (_, href) => `href="${address(env.base, href)}"`)
    .replace(/\b(src|srcset)="\/?书库\/(assets|covers)\//g,
      (_, attr, dir) => `${attr}="${env.base}书库/${dir}/`)
    .replace(/<img\b/g, '<img loading="lazy" tabindex="0" role="button" aria-haspopup="dialog" data-plate="figure"')
    .replace(/;--vh-bound:[\d.]+vh/g, '')
    .replace(/<span class="gap" data-gap="([\d-]+)"/g,
      (_, id) => `<span class="gap" data-gap="${id}" title="原书缺文 · ${id}"`)
}

// Each native table receives one TAOCP scroll owner. A sequence of two or
// more tables or a diagram with an adjacent table must keep its reading order.
function tables(html, description = '') {
  if (html.includes('class="clrs-trace"')) return html
  return html.replace(/<table\b[^>]*>[\s\S]*?<\/table>/g, table =>
    `<div class="book-table"${description}>${table}</div>`)
}

function panels(raw, env) {
  const match = raw.match(/<img\b[^>]*?src="书库\/assets\/(merge-redraw\/i\d+)\.svg"[^>]*?data-steps="(\d+)"/)
  if (!match) return ''
  const [, stem, count] = match
  const children = Array.from({ length: +count }, (_, j) => {
    const letter = String.fromCharCode(97 + j)
    return `<figure><img loading="lazy" tabindex="0" role="button" aria-haspopup="dialog" data-plate="figure" src="${env.base}书库/assets/${stem}-${letter}.svg" alt="(${letter})"><figcaption>(${letter})</figcaption></figure>`
  })
  return `<details class="book-steps"><summary>${parallel('分步查看', 'View steps')}</summary><div>${children.join('')}</div></details>`
}

function extraTable(tab, env) {
  if (!tab) return ''
  const z = tables(fragment(tab.z, env))
  const e = tables(fragment(tab.e, env))
  const data = !z || !e || z === e ? z || e : parallel(z, e, 'div')
  return `<details class="book-figure-data"${tab.expanded ? ' open' : ''}><summary>${parallel('图中数据', 'Figure data')}</summary>${data}</details>`
}

// In these listings the legacy exporter marked even individual identifiers
// and parts of := as formulas. Keep simple code tokens in the original Unicode.
// In particular KaTeX builds ≠ from a private-use overlay and an equals sign.
// Authored TeX, roots and other compound expressions still use the math reader.
function pseudocode(html) {
  const lines = html.replace(/<span class="math">((?:[^<\n]|<\/?(?:em|sub|sup)>)+)<\/span>/g,
    (raw, body) => {
      if (!/[≠∉≢]/.test(body) && (/<(?:sub|sup)>/.test(body) ||
          /[^\w\s.,:(){}=+−≤≥&;<>/]/.test(body))) return raw
      return `<span class="pseudo-token">${body}</span>`
    }).split('\n')
  const result = []
  for (let i = 0; i < lines.length; i++) {
    let line = lines[i]
    const indent = line.match(/^ */)[0].length
    // Printed continuation lines inside a procedure's parameter list are
    // whitespace, never a new statement. Keep the manuscript intact in DOM.
    if (/^ *<strong>(?:[a-z]\) )?procedure<\/strong>/.test(line)) {
      const balance = s => (s.match(/\(/g) || []).length - (s.match(/\)/g) || []).length
      let depth = balance(line.replace(/<[^>]+>/g, '').replace(/^[a-z]\) /, ''))
      let end = i
      while (depth > 0 && end + 1 < lines.length) depth += balance(lines[++end].replace(/<[^>]+>/g, ''))
      if (depth === 0 && end > i) {
        line = `<span class="pseudo-signature">${lines.slice(i, end + 1).join('\n')}</span>`
        i = end
      }
    }
    result.push(`<span class="pseudo-line" style="--indent:${indent}ch">${line}</span>`)
  }
  return result.join('\n')
}

function element(b, s, language, attrs, titleId, i, env) {
  if (!s) return ''
  const html = fragment(s, env)
  if (isHeading(b.k)) {
    const id = (language === 'e' ? 'en-' : '') + titleId
    const math = b.titleMath ? ` aria-label="${enc(b.titleMath)}"` : ''
    return `<${b.k} id="${enc(id)}"${attrs}${math}>${html}</${b.k}>`
  }
  const descriptions = env.captions.get(i)
  const by = descriptions ? ` aria-describedby="${descriptions.join(' ')}"` : ''
  const caption = env.targets.get(i)
  switch (b.k) {
    case 'table':
      if (!html.includes('class="clrs-trace"')) return tables(html, attrs + by)
      // These figures are made from HTML cells with arrows and labels.
      return `<figure class="book-figure"${attrs}${by}>${html}</figure>`
    case 'mixed':
    case 'figure':
      return `<figure class="book-figure"${attrs}${by}>${html}</figure>`
    case 'caption':
      return `<p class="figure-caption book-caption${caption > i ? ' figure-caption--before' : ''}"${attrs}>${html}</p>`
    case 'code':
      if (env.page.id.startsWith('dm-') && html.includes('<span class="math">')) {
        return `<pre class="book-code" tabindex="0"${attrs} data-pseudocode="true"><code>${pseudocode(html)}</code></pre>`
      }
      return `<pre class="book-code" tabindex="0"${attrs}><code>${html}</code></pre>`
    case 'math':
    case 'inference':
      return `<div class="book-math-block${b.k === 'inference' ? ' book-inference' : ''}"${attrs}>${html}</div>`
    case 'quote':
      return `<blockquote${attrs}><p>${html}</p></blockquote>`
    case 'li':
      // The author supplies the actual marker (including subquestion letters).
      return `<ul class="book-list" role="list"${attrs}><li>${html}</li></ul>`
    case 'aside':
    case 'note':
    case 'footnote':
      return `<aside class="book-${b.k}"${b.k === 'footnote' ? ' role="doc-footnote"' : ''}${attrs}><p>${html}</p></aside>`
    case 'theorem':
    case 'definition':
    case 'example':
    case 'proof':
    case 'exercise':
    case 'biblio':
      return `<p class="book-${b.k}"${attrs}>${html}</p>`
    case 'p':
      return `<p${attrs}>${html}</p>`
    default:
      throw new Error(`Unsupported manuscript block ${env.page.id}/${i} (${b.k})`)
  }
}

function block(b, i, env) {
  const key = b.a || env.aliases?.get(i)
  const aliases = new Set([key, env.aliases?.get(i)].filter(Boolean))
  const question = env.questions?.get(i)
  const row = {id: 'b' + i, kind: b.k, z: '', e: ''}
  if (Number.isInteger(b.merged)) {
    // The text is already present in the indicated block. Retain the old
    // anchor without reprinting the merged content or adding a blank line.
    row.kind = 'merged'
    row.before = `<a class="book-merged" href="#b${b.merged}">${parallel('查看合并后的段落', 'View merged passage')}</a>`
    return row
  }
  const heading = isHeading(b.k)
  const titleId = key || `heading-${i}`
  if (heading) aliases.delete(titleId)
  const attrs = (b.p ? ` data-source-page="${enc(pagesOf(b))}"` : '') +
    (question ? ` data-question="${enc(question.key)}"` : '') +
    (b.exercise ? ' data-exercise="true"' : '')
  if (aliases.size) {
    row.before = [...aliases].map(id => `<span id="${enc(id)}" class="book-ref-target"></span>`).join('')
  }
  const render = lang => element(b, b[lang], lang, attrs, titleId, i, env)
  if (b.sharedDrawing && b.z && b.e && b.z !== b.e) {
    // Shared diagrams may have a different accessible description in each
    // language. Keep both complete versions, display one in parallel mode.
    const split = lang => b[lang].match(/^([\s\S]*?)<figcaption class="diagram-note">([\s\S]+)<\/figcaption>$/)
    const z = split('z'), e = split('e')
    if (z && e) {
      // Fourteen diagrams have different notes directly inside the plate.
      // Keep the common artwork above both notes in a bilingual reading.
      const image = parallel(fragment(z[1], env), fragment(e[1], env), 'div')
      const caption = parallel(fragment(z[2], env), fragment(e[2], env), 'div')
      const by = env.captions.get(i)
      const desc = by ? ` aria-describedby="${by.join(' ')}"` : ''
      row.both = `<figure class="book-figure"${attrs}${desc}>${image}<figcaption class="diagram-note">${caption}</figcaption></figure>`
    } else {
      row.both = `<div class="book-shared-figure">${parallel(render('z'), render('e'), 'div')}</div>`
    }
  } else if (!b.z || !b.e || (b.e === b.z && !heading)) {
    const lang = b.z ? 'z' : 'e'
    const only = render(lang)
    row.both = b.verbatim ? `<div class="book-original" lang="en">${only}</div>` : only
  } else {
    row.z = render('z')
    row.e = render('e')
  }
  const notes = editorial(b, i, env) + evidence(b, env)
  const after = related(env.base, b.l ?? question?.links, b.further) +
    (b.k === 'figure' ? panels(b.e, env) : '') + extraTable(b.tab, env) +
    (notes ? `<div class="book-editorial">${notes}</div>` : '')
  if (after) row.after = after
  return row
}

/**
 * Convert one section without mutating the catalogue, book indexes or source.
 * Callers supply the language/row wrappers and apply the shared math renderer.
 */
export function blocks(page, source, context = {}) {
  const base = (context.base || `/${context.slug}/`).replace(/\/?$/, '/')
  const meta = context.annotations || {}
  const edition = context.versions?.[page.k]?.edition ?? (page.id.startsWith('clrs-') ? 3 : 8)
  const env = {page, base, meta, edition, ...guidePage(context.guide, page.id),
    ...captionMap(page, source), notes: new Map(), variants: new Map()}
  for (const n of meta.annotations || []) if (n[0] === page.id) env.notes.set(n[1], n)
  for (const [id, i, , p, text] of meta.variants || []) {
    if (id !== page.id) continue
    if (!env.variants.has(i)) env.variants.set(i, [])
    env.variants.get(i).push([p, text])
  }
  const titleId = enc(env.aliases?.get(null) || 'section-title')
  const header = {
    id: 'title', kind: 'title',
    z: `<h1 id="${titleId}">${enc(page.title ?? page.t)}</h1>`,
    e: `<h1 id="en-${titleId}">${enc(page.enTitle ?? page.e)}</h1>`,
  }
  const references = related(base, page.l) + editionRef(page, edition) + contentsNote(page, meta)
  if (references) header.after = references
  return [header, ...source.map((b, i) => block(b, i, env))]
}
