// Only explicitly identified exercises belong in the index. A list item may
// be a subpart, a theorem, or a numbered line of the author's explanation.
const plain = html => (html || '').replace(/<[^>]*>/g, '')
  .replace(/&(?:nbsp|#160);/g, ' ').replaceAll('&amp;', '&').trim()

const catalogs = new WeakMap()
function questionMap(guide, id) {
  const entries = guide?.BOOK_QUESTIONS
  if (!entries) return
  if (!catalogs.has(entries)) {
    const pages = new Map()
    for (const [number, [route, index]] of Object.entries(entries)) {
      if (!pages.has(route)) pages.set(route, new Map())
      pages.get(route).set(index, number)
    }
    catalogs.set(entries, pages)
  }
  return catalogs.get(entries).get(id)
}

// The optional star(s) and pointing hand are difficulty/usage marks. They
// remain in the text. The shortcuts use the author's actual number, including
// appendix letters and the distinction between a section and a chapter.
const clrs = /^[★\s]*((?:\d+|[A-D])(?:\.\d+)?-\d+)(?!\d)/
const discrete = /^[☞∗*\s]*(\d+)[.．]/

export function questions(page, source, guide) {
  const lookup = questionMap(guide, page.id)
  const pattern = page.id.startsWith('clrs-') ? clrs : page.id.startsWith('dm-') ? discrete : null
  const result = []
  let group = ''
  for (const [i, block] of source.entries()) {
    if (block.k === 'h2') {
      group = plain(block.z || block.e)
      continue
    }
    // Three exercises in the discrete-math manuscript are native tables,
    // with their printed number in the caption.
    if (block.k !== 'exercise' && !block.exercise) continue
    const number = lookup?.get(i) || (pattern &&
      (plain(block.e).match(pattern)?.[1] || plain(block.z).match(pattern)?.[1]))
    if (number) result.push(['b' + i, number, group])
  }
  // A single group needs no repeated label. Review chapters and collected
  // answers restart their numbering under several different authored headings.
  if (result.length && result.every(row => row[2] === result[0][2])) {
    for (const row of result) row[2] = ''
  }
  return result
}
