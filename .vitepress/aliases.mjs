import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'

const read = p => readFileSync(p, 'utf8')
const esc = s => String(s ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;')
const link = (href, label) => '<a href="' + esc(href) + '">' + esc(label) + '</a>'
const pagesize = 54 // Three of the original 18-entry result pages.
const labels = {notes:'原书校注', compare:'版本参校', missing:'待核空缺', fixed:'有据校补与确认留空', kept:'保留英文原文', catalog:'版本对应'}
const volumes = ['教材','讲义','教师手册','习题解答']
const types = {inline:'行内留白',start:'行首留白',end:'行末截断',display:'独立公式',table:'表格空位','clipped-end':'行尾裁切','clipped-row':'原行裁切'}
const normalize = s => String(s).normalize('NFKC').toLowerCase().trim()

// Only the compatibility page needs a script. Regular indexes, pagination,
// record details, chapter links and complete print chapters work without JS.
async function locateOldRecord(modes, size, index) {
  const [name, query] = location.hash.slice(1).split('?')
  const mode = Object.hasOwn(modes, name) ? name : Object.keys(modes)[0]
  if (!location.hash) return location.replace(index + 'index.html')
  const options = new URLSearchParams(query)
  const norm = s => String(s).normalize('NFKC').toLowerCase().trim()
  const text = norm(options.get('q') || '')
  const doc = options.get('doc')
  const offset = Math.max(0, (parseInt(options.get('page'), 10) || 1) - 1) * 18
  const toRecord = n => location.replace(index + mode + '-' + (Math.floor(n / size) + 1) + '.html#entry-' + (n + 1))
  const clamp = n => Math.min(offset, Math.floor((n - 1) / 18) * 18)
  if (!text && !doc) return toRecord(clamp(modes[mode]))
  try {
    const data = await fetch(index + mode + '.json').then(response => response.json())
    const number = text.match(/^(?:第\s*)?(\d+)\s*[页頁]?$/)
    const gap = /^(fixed|missing)$/.test(mode) && text.match(/^(\d+)\s*[-–—]\s*(\d+)$/)
    const matches = []
    const byDoc = doc && data.docs.includes(doc) && data.docs.length > 1
    data.items.forEach(([sid,p,ref,witness,id,desc], i) => {
      const [volume,title] = data.titles[sid]
      if (byDoc && volume !== doc) return
      const matched = gap ? id === gap[1] + '-' + gap[2] : number ? [p,ref,witness].includes(Number(number[1]))
        : text.split(/\s+/).every(token => (title + ' ' + desc).includes(token))
      if (matched) matches.push(i)
    })
    if (matches.length) return toRecord(matches[clamp(matches.length)])
    document.querySelector('[role=status]').textContent = '未找到相关记录，请按分类查看。'
  } catch {
    document.querySelector('[role=status]').textContent = '无法加载筛选结果，请按分类查看。'
  }
}

export function aliases(root, dist, base) {
  const vp = join(root, '.vitepress')
  const json = file => JSON.parse(read(join(vp, file)))
  const book = json('book-catalog.json')
  if (!['clrs-4e','computer-networking-9e','discrete-math-8e'].includes(book.slug)) return
  if (!/^\/(?:[a-z0-9-]+\/)*$/i.test(base)) throw Error('Expected an absolute site base')
  const info = json('manuscript/annotations.json')
  const guide = json('manuscript/guide.json').BOOK_GUIDE
  const byId = new Map(book.pages.map(p => [p.id, p]))
  const path = id => 'read/' + id + '.html'
  const proof = base + 'proof/'
  const out = (file, body) => {
    const name = join(dist, file)
    mkdirSync(dirname(name), { recursive: true })
    writeFileSync(name, body)
  }
  const first = read(join(dist, 'print', path(book.pages[0].id)))
  const css = first.match(/<link\b[^>]+rel="[^"]*stylesheet"[^>]*>/g)
  if (!css?.length) throw Error('Missing print styles')
  const head = '<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex">'
  function sheet(title, body, script='') {
    return head + '<title>' + esc(title + ' · ' + book.title) + '</title>' + css.join('\n') +
      '<style>body.book-print{overflow-wrap:anywhere}.book-print :target{scroll-margin-top:1em;background:var(--vp-c-brand-soft)}.book-print nav{display:flex;gap:.6em 1.25em;flex-wrap:wrap;margin:1.25em 0}.book-print article{padding:.6em 0;border-top:1px solid var(--vp-c-divider)}.book-print article p{margin:.45em 0}.book-print small{color:var(--vp-c-text-2)}</style></head>' +
      '<body class="book-print"><header>' + link(base, '全书目录') + link(proof+'index.html', '版本说明与校对记录') + '</header><main id="main"><div class="vp-doc"><div class="reading-text"><h1>' +
      esc(title) + '</h1>' + body + '</div></div></main>' + script + '</body></html>'
  }
  function redirect(file, href, title, lang='zh') {
    const text = lang === 'en' ? 'Open bilingual text' : '打开双语正文'
    const titleText = esc(title)
    out(file, head.replace('zh-CN', lang === 'en' ? 'en' : 'zh-CN') + '<title>' + titleText +
      '</title><link rel="canonical" href="' + esc(href) + '"></head><body><p>' + titleText + '</p><p>' +
      link(href, text) + '</p><script>location.replace(document.querySelector("a").href+location.search+location.hash)</script></body></html>')
  }

  // Group by document as well as label. An appendix group may resume later.
  const groups = new Map()
  for (const p of book.pages) {
    if (!/^[\w-]+$/.test(p.id) || !existsSync(join(dist, 'print', path(p.id)))) throw Error('No print chapter for ' + p.id)
    const dest = base + 'print/' + path(p.id)
    for (const lang of ['zh','en']) redirect('书库/静态/' + lang + '/' + p.id + '.html', dest, lang === 'en' ? p.enTitle : p.title, lang)
    const key = p.doc + ':' + p.group
    if (!groups.has(key)) groups.set(key, {title:p.group, items:[]})
    groups.get(key).items.push('<li id="' + p.id + '">' + link(dest,p.title) + '</li>')
  }
  const toc = [...groups.values()].map(({title,items},i) =>
    '<h2 id="group-' + i + '">' + esc(title) + '</h2><ul>' + items.join('') + '</ul>').join('')
  out('书库/静态/index.html',sheet(book.title, '<p id="top">中英对照全文 · ' + book.pages.length + ' 节</p>' + toc))
  redirect('双语书架.html', base, book.title)

  const records = Object.fromEntries(Object.keys(labels).map(k => [k, []]))
  for (const [sid,i,p,body] of info.annotations) records.notes.push({sid,i,p,body})
  for (const [sid,i,p,ref,body] of info.variants) records.compare.push({sid,i,p,body,ref})
  for (const [sid,i,p] of info.kept) records.kept.push({sid,i,p,tag:'段落 ' + (i+1)})
  for (const page of book.pages) if (page.ref) {
    const [ref,...words] = page.ref
    records.catalog.push({sid:page.id,p:page.p,ref,tag:words.filter(Boolean).join(' · '),body:page.enTitle})
  }
  const blanks = new Set(info.confirmedBlank)
  for (const [id,[sid,i]] of Object.entries(info.locations)) {
    const region = info.regions[id], original = info.gaps[id]
    const tag = (types[region[3]] || '留白') + ' · ' + id + (blanks.has(id) ? ' · 已确认留空' : '')
    records[original ? 'fixed' : 'missing'].push({sid,i,p:parseInt(id,10),id,tag,witness:original?.[0],body:original?.[1]})
  }
  for (const list of [records.fixed,records.missing]) list.sort((a,b) =>
    a.p-b.p || info.regions[a.id][1]-info.regions[b.id][1] || info.regions[a.id][0]-info.regions[b.id][0])
  const modes = Object.keys(records).filter(m => records[m].length)
  const counts = Object.fromEntries(modes.map(m => [m,records[m].length]))
  const sections = '<ul>' + modes.map(m => '<li>' + link(proof + m + '-1.html',labels[m] + '（' + counts[m] + '）') + '</li>').join('') + '</ul>'
  const edition = Object.values(book.versions)[0].edition
  const details = '<p>' + esc(book.subtitle) + '</p><p>英文版为底本，中文第 ' + edition + ' 版用于参校。页码从各文档第 1 页起算。版本对应按主题整理，不同版本的章节、题号和页码可能不同。</p>' +
    '<p>共 ' + book.pages.length + ' 节，收录 ' + Object.keys(guide).length + ' 个编号索引条目。保留英文的段落单列，通用公式、图表、程序和书目另随正文保留。译文与推导未经逐项复核。</p>'
  let warnings = ''
  if (info.netSource) {
    const src = info.netSource
    warnings = '<h2>缺文和校补范围</h2><p>原稿止于第 ' + src.pageCount + ' 页的 IPsec 实验。共 ' + info.gapCount +
      ' 处空缺，其中 ' + (counts.fixed - blanks.size) + ' 处按同册内容或中文参校本校补，' + blanks.size +
      ' 处确认留空，' + counts.missing + ' 处仍以 […] 标出。校补文字未必与英文印本逐字相同。</p><p>下列内容在目录中列出，原稿没有独立正文。括号内为目录页码。</p><ul>' +
      src.listedButNoSeparateText.map(e => '<li>' + esc(e.title) + '（' + e.pages.join('、') + '）</li>').join('') + '</ul>' +
      '<details><summary>其他底本问题和页码</summary><ul>' + src.sourceIssues.map(e => '<li>' + esc(e.title) + '（' + e.pages.join('、') + '）</li>').join('') + '</ul></details>'
  }
  out('proof/index.html',sheet('版本说明与校对记录','<p>' + esc(book.title) + '</p>' + sections + details + warnings))
  out('校对记录.html',sheet('校对记录','<p role="status">' + link(proof+'index.html','查看版本说明与全部校对记录') + '</p>' + sections,
    '<script>(' + locateOldRecord.toString() + ')(' + JSON.stringify(counts) + ',' + pagesize + ',' + JSON.stringify(proof) + ')</script>'))

  for (const mode of modes) {
    const items = records[mode]
    const total = Math.ceil(items.length / pagesize)
    const url = n => proof + mode + '-' + n + '.html'
    const titles = {}, rows = [], docs = new Set()
    for (let n = 1; n <= total; n++) {
      const start = (n - 1) * pagesize
      const nav = '<nav>' + (n > 1 ? link(url(n-1),'上一页') : '') + '<span>第 ' + n + ' / ' + total + ' 页</span>' +
        (n < total ? link(url(n+1),'下一页') : '') + link(proof+'index.html','全部分类') + '</nav>'
      const entries = items.slice(start,start+pagesize).map((r,offset) => {
        const p = byId.get(r.sid)
        const vol = volumes[p.doc] || (p.doc === 25 || p.doc === 26 ? '教材' : '教师指南')
        const block = r.i == null ? '' : '#b' + r.i
        const note = [vol + ' · 第 ' + r.p + ' 页',r.tag,r.ref ? '中文第 ' + edition + ' 版第 ' + r.ref + ' 页' : '',
          r.witness ? '校补依据第 ' + r.witness + ' 页' : ''].filter(Boolean).join(' · ')
        docs.add(String(p.doc))
        titles[r.sid] ??= [String(p.doc),normalize([p.group,p.title,p.eg,p.enTitle,vol].join(' '))]
        rows.push([r.sid,r.p,r.ref,r.witness,r.id,normalize([r.body,r.tag,r.id,r.ref,r.p,r.witness].join(' '))])
        return '<article id="entry-' + (start+offset+1) + '"><p' + (r.id ? ' id="gap-' + esc(r.id) + '"' : '') + '><small>' +
          esc(note) + '</small></p><p>' + link(base + path(r.sid) + block,p.title) + ' · ' + link(base + 'print/' + path(r.sid) + block,'对照全文') + '</p>' +
          (r.body ? '<p>' + esc(r.body) + '</p>' : '') + '</article>'
      })
      const pages = total > 2 ? '<details><summary>按页查阅</summary><nav>' + Array.from({length:total},(_,i) =>
        link(url(i+1),String(i+1))).join('') + '</nav></details>' : ''
      out('proof/' + mode + '-' + n + '.html',sheet(labels[mode],nav + pages + entries.join('') + nav))
    }
    out('proof/' + mode + '.json',JSON.stringify({titles,docs:[...docs],items:rows}))
  }
}
