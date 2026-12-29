const rect = node => node.getBoundingClientRect()
const visible = box => box.width > 0 && box.height > 0

// Merge fragments on a common baseline, then split the leading between
// neighbours. Limit padding so empty lines and large gaps stay unlit.
function lineAt(boxes, y, leading) {
  const rows = []
  for (const box of boxes.filter(visible).sort((a, b) => a.top - b.top)) {
    const last = rows.at(-1)
    if (last && last.bottom - box.top > Math.min(box.height, last.bottom - last.top) * .42) {
      last.bottom = Math.max(last.bottom, box.bottom)
    } else rows.push({ top: box.top, bottom: box.bottom })
  }
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i]
    const pad = Math.max(2, (leading - (row.bottom - row.top)) / 2)
    const top = Math.max(row.top - pad, i ? (row.top + rows[i - 1].bottom) / 2 : -Infinity)
    const bottom = Math.min(row.bottom + pad, rows[i + 1] ? (row.bottom + rows[i + 1].top) / 2 : Infinity)
    if (y >= top - 1 && y < bottom + 1) return { top, bottom }
  }
}

// Range measures the browser's actual wraps, including mixed-script runs,
// inline code and preformatted lines with differently sized line numbers.
function proseLine(cell, y) {
  const style = getComputedStyle(cell)
  const leading = parseFloat(style.lineHeight) || parseFloat(style.fontSize) * 1.6
  const range = document.createRange()
  const boxes = []
  function visit(node) {
    if (node.nodeType === Node.TEXT_NODE && /\S/.test(node.data)) {
      range.selectNodeContents(node)
      boxes.push(...range.getClientRects())
    } else if (node instanceof Element) {
      if (node.matches('button, [aria-hidden="true"], .tex-display, table, .header-anchor')) return
      if (node.matches('[data-tex], .math, .katex, img, svg, sup, sub')) {
        boxes.push(...node.getClientRects())
      } else node.childNodes.forEach(visit)
    }
  }
  cell.childNodes.forEach(visit)
  return lineAt(boxes, y, leading)
}

// KaTeX represents aligned equations as independent vertical columns. Its
// row wrappers have zero height. Measure the visible cells after each strut.
function equationLine(display, y) {
  const lines = display.querySelectorAll('.math-line, .math-flow + .katex-tag, .math-flow + .tag')
  if (lines.length) {
    const boxes = Array.from(lines, rect).filter(visible)
    if (boxes.length) return lineAt(boxes, y, 30)
  }
  const grid = display.querySelector('.katex-html .mtable')
  if (!grid) return rect(display)
  const cells = grid.querySelectorAll(':scope > * > .vlist-t > .vlist-r > .vlist > * > .pstrut + *')
  const boxes = Array.from(cells, rect).filter(visible)
  return boxes.length ? lineAt(boxes, y, 30) : rect(display)
}

export function spotlightAt(x, y, bridge = true) {
  const hit = document.elementFromPoint(x, y)
  const cell = hit?.closest('#flow .cell, #article .titleblock h1')
  if (!hit || hit.closest('button, dialog, .block-tools, .marginal, .figure-language, .view-tools') ||
      document.querySelector('dialog[open], body.show-ol, .VPSidebar.open, .VPNavScreen.open')) return
  if (!cell) {
    if (!bridge || !hit.closest('#flow')) return
    const a = spotlightAt(x, y - 18, false), b = spotlightAt(x, y + 18, false)
    if (!a || !b || a.pane !== b.pane || b.top - a.bottom > 24 ||
        Math.abs(a.left - b.left) > 28 || Math.abs(a.right - b.right) > 28) return
    return y < (a.bottom + b.top) / 2 ? a : b
  }
  const column = rect(cell)
  const row = hit.closest('tr')?.getBoundingClientRect()
  const display = hit.closest('.tex-display') || hit.closest('.katex-display')
  const image = hit.closest('.k-figure img, .k-figure svg, img.long-formula')
  let area = column
  let band
  if (row && row.height > 0 && row.height < 150) {
    band = row
    area = rect(hit.closest('.table-view') || cell)
  } else if (display) {
    area = rect(display)
    band = equationLine(display, y)
  } else if (image) {
    band = area = rect(image)
  } else {
    const block = hit.closest('td, th, caption, li, p, figcaption, pre') || cell
    area = rect(block)
    band = proseLine(block, y)
  }
  if (!band) return
  const left = Math.max(0, column.left, area.left)
  const right = Math.min(innerWidth, column.right, area.right)
  let top = Math.max(0, column.top, area.top, band.top)
  let bottom = Math.min(innerHeight, column.bottom, area.bottom, band.bottom)
  if (x < left || x > right || y < top - 1 || y > bottom + 1 || right <= left || bottom <= top) return
  if (bottom - top > Math.min(innerHeight * .65, 360)) {
    const size = Math.min(96, innerHeight / 4)
    top = Math.max(top, Math.min(bottom - size, y - size / 2))
    bottom = top + size
  }
  return { left, right, top, bottom, pane: cell.lang }
}

// Interpolate only across neighbouring lines in the same language column.
export function canGlide(from, to) {
  return !!from && from.pane === to.pane &&
    from.bottom - from.top < 96 && to.bottom - to.top < 96 &&
    ['top','bottom','left','right'].every(edge => Math.abs(from[edge] - to[edge]) < 96)
}
