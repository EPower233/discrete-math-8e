import { renderToString } from 'katex'
import { parseDocument, DomUtils } from 'htmlparser2'
import mathReader from './math-reader.mts'
import { alignedMath } from './display-flow.mjs'
import { normalizeFloorPaths } from './math-svg.mjs'

// HTML fragments are already interleaved with links, transcriptions and
// editorial corrections. Only replace the original ranges of formula nodes.
// Text in a restored gap is ordinary prose unless the source supplies TeX.
const macros = { '\\lcm': '\\operatorname{lcm}', '\\textasciicircum': '\\text{\\^{}}' }
const symbols = {
  '∕': '/', '–': '-', '−': '-', '—': '\\text{—}', '·': '\\cdot', '⋅': '\\cdot', '×': '\\times',
  '∗': '\\ast', '◦': '\\circ', '∘': '\\circ', '±': '\\pm', '∓': '\\mp', '…': '\\ldots', '⋯': '\\cdots', '⋮': '\\vdots',
  '⌊': '\\lfloor', '⌋': '\\rfloor', '⌈': '\\lceil', '⌉': '\\rceil', '〈': '\\langle', '〉': '\\rangle',
  '⟨': '\\langle', '⟩': '\\rangle', '≤': '\\le', '≥': '\\ge', '≠': '\\ne', '∈': '\\in', '∉': '\\notin',
  '∏': '\\prod', '∑': '\\sum', '⋃': '\\bigcup', '⋂': '\\bigcap', '∞': '\\infty', '∅': '\\emptyset',
  '⇒': '\\Rightarrow', '⇐': '\\Leftarrow', '→': '\\to', '←': '\\gets', '↔': '\\leftrightarrow',
  '⇔': '\\Leftrightarrow', '⟺': '\\iff', '⇝': '\\rightsquigarrow', '↖': '\\nwarrow', '↙': '\\swarrow',
  '↑': '\\uparrow', '↓': '\\downarrow', '⊙': '\\odot', '⊗': '\\otimes', '⊐': '\\sqsupset', 'ℵ': '\\aleph',
  '≺': '\\prec', '≼': '\\preccurlyeq', '⪯': '\\preceq', '≻': '\\succ', '≽': '\\succcurlyeq',
  '≮': '\\nless', '≯': '\\ngtr', '≫': '\\gg', '≪': '\\ll', '⋘': '\\lll', '⋙': '\\ggg',
  '∃': '\\exists', '∀': '\\forall', '∧': '\\land', '∨': '\\lor', '⊕': '\\oplus', '¬': '\\neg', '≡': '\\equiv',
  '⊆': '\\subseteq', '⊈': '\\nsubseteq', '⊇': '\\supseteq', '⊂': '\\subset', '⊃': '\\supset', '∪': '\\cup', '∩': '\\cap',
  '≈': '\\approx', '∼': '\\sim', '∣': '\\mid', '∤': '\\nmid', '∴': '\\therefore', '∖': '\\setminus',
  '∥': '\\Vert', '‖': '\\Vert', '∇': '\\nabla', '∂': '\\partial', '≔': '\\coloneqq', '≢': '\\not\\equiv',
  'ρ': '\\rho', 'τ': '\\tau', 'ν': '\\nu', 'μ': '\\mu', 'ψ': '\\psi', 'η': '\\eta', 'κ': '\\kappa', 'δ': '\\delta',
  'ξ': '\\xi', 'χ': '\\chi', 'Γ': '\\Gamma', 'Λ': '\\Lambda', 'Ψ': '\\Psi', 'ζ': '\\zeta', '∫': '\\int',
  'Θ': '\\Theta', 'Ω': '\\Omega', 'Δ': '\\Delta', '∆': '\\Delta', 'Π': '\\Pi', 'Σ': '\\Sigma', 'Φ': '\\Phi',
  'ε': '\\varepsilon', 'ϵ': '\\epsilon', 'φ': '\\varphi', 'ϕ': '\\phi', 'α': '\\alpha', 'β': '\\beta',
  'γ': '\\gamma', 'λ': '\\lambda', 'π': '\\pi', 'θ': '\\theta', 'ω': '\\omega', 'σ': '\\sigma', 'ι': '\\iota',
  '𝜆': '\\lambda', '𝛼': '\\alpha', '𝜇': '\\mu', '𝜖': '\\epsilon', '𝜎': '\\sigma', '𝜅': '\\kappa',
  '𝜒': '\\chi', '𝛿': '\\delta', '𝜙': '\\phi', '𝜋': '\\pi', '𝜄': '\\iota', '𝛽': '\\beta', '𝛾': '\\gamma',
  '𝜿': '\\boldsymbol{\\kappa}', '𝛷': '\\Phi', '𝝀': '\\boldsymbol{\\lambda}', '𝛀': '\\boldsymbol{\\Omega}',
  '𝚯': '\\boldsymbol{\\Theta}', '𝝅': '\\boldsymbol{\\pi}', '𝝓': '\\boldsymbol{\\phi}',
  'ℕ': '\\mathbb{N}', 'ℤ': '\\mathbb{Z}', 'ℝ': '\\mathbb{R}', 'ℂ': '\\mathbb{C}', '𝔠': '\\mathfrak{c}',
  'ℋ': '\\mathcal{H}', 'ℱ': '\\mathcal{F}', 'ℓ': '\\ell', '𝓁': '\\ell', '†': '\\dagger',
  '■': '\\blacksquare', '∎': '\\blacksquare', '▪': '\\blacksquare', '□': '\\square', '△': '\\triangle', '∠': '\\angle',
  '½': '\\frac{1}{2}', '¼': '\\frac{1}{4}', '⅛': '\\frac{1}{8}', '¯': '\\bar{\\kern.55em}', '‾': '\\bar{\\kern.55em}',
  '′': "'", '’': "'", '″': "''", '‴': "'''", ' ': '\\,', ' ': '\\quad', '\\': '\\backslash',
  '#': '\\#', '&': '\\&', '%': '\\%', '_': '\\_', '$': '\\$', '{': '\\{', '}': '\\}', '^': '\\wedge', '~': '\\sim'
}
const accents = { '\u0302': 'hat', '\u0303': 'tilde', '\u0304': 'bar', '\u0305': 'overline' }
const functions = /^(?:lg|ln|log|sin|cos|tan|min|max|lim|exp|det|gcd|Pr|deg|arcsin|arctan)$/
const identifier = /^(?:key|rank|size|low|high|left|right|nil|root|next|prev|head|tail|top|cost|color|count|num|freq|index|heap|length|attr|dist|rep|number|newest|child|degree|time|reports|conviviality|sum|paths|init|final|best|name|parent|succ|price|value|height|mark|upweight|downweight|edge|level|iter|middle)$/
// Letter sequences such as xy and aRb are often products or relations.
// Scope word styling to named operators, identifiers and upright labels.
function word(t, style) {
  if (functions.test(t)) return '\\' + t + ' '
  if (t === 'lcm' || t === 'div') return '\\operatorname{' + t + '}'
  if (t === 'mod') return '\\bmod '
  if (style === 'normal' || /^(?:NIL|TRUE|FALSE|UNION|MAKE|SET|SCC|DFT|Var|Bob|Alice|Marla|even|odd|switch|wrong|included|excluded|new|rev|for|and|all|iff|floor|conv|th)$/.test(t)) return '\\mathrm{' + t + '}'
  if (identifier.test(t)) return '\\mathit{' + t + '}'
  return t
}

function symbol(t) {
  if (Object.hasOwn(symbols, t)) return symbols[t]
  if (/[𝒞𝒟𝒫𝒮𝒯]/u.test(t)) return '\\mathcal{' + t.normalize('NFKC') + '}'
  if (/[𝓒𝓕𝓗𝓟𝓢]/u.test(t)) return '\\mathscr{' + t.normalize('NFKC') + '}'
  return t
}
function notation(text, style) {
  // Split an accent from a precomposed letter too. Do not apply NFKC to
  // the full expression: that would discard its mathematical alphabets.
  let out = ''
  // Full-string decomposition would also split negated relations such as ≠.
  const tokens = text.replace(/[ŵĉĀȳ]/g, c => c.normalize('NFD')).match(/[a-zA-Z]+|[ \t\u00a0]+|./gsu) || []
  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i]
    const accent = accents[tokens[i+1]]
    if (accent) {
      // A combining mark belongs to the last letter of a run, not the run.
      const letters = [...token]
      const last = symbol(letters.pop())
      out += letters.join('') + '\\' + accent + '{' + last + '}'
      i++
    } else if (/^[A-Za-z]/.test(token)) {
      out += word(token, style)
    } else if (/^[ \t\u00a0]/.test(token)) {
      // Otherwise binary strings, digit groups and tabular values coalesce.
      out += /\d/.test(tokens[i-1]) && /\d/.test(tokens[i+1]) ? '\\,' : ' '
    } else {
      const tex = symbol(token)
      out += tex + (/\\[a-zA-Z]+$/.test(tex) ? ' ' : '')
    }
  }
  return out
}

function classOf(node, name) {
  return node.attribs?.class?.split(/\s+/).includes(name)
}
const escapeText = s => s.replace(/[\\{}$%&#_^~]/g, c => ({
  '\\': '\\textbackslash{}', '^': '\\textasciicircum{}', '~': '\\textasciitilde{}'
}[c] || '\\' + c))
const escapeAttr = s => s.replace(/[&"<>]/g, c => ({ '&':'&amp;', '"':'&quot;', '<':'&lt;', '>':'&gt;' }[c]))

// The legacy manuscripts mix MathML and HTML. A null return leaves unknown
// structures in their original form, including links and interactive content.
function read(node, style) {
  if (node.type === 'text') return notation(node.data, style)
  if (node.type !== 'tag') return null
  const {name, attribs: a} = node
  if (a['data-tex'] != null) return null
  if (name === 'mtext') return node.children.every(c => c.type === 'text') ? '\\text{' + escapeText(DomUtils.textContent(node)) + '}' : null
  if (name === 'mspace') return /^\.?\d+(?:\.\d+)?em$/.test(a.width) ? '\\kern' + a.width + ' ' : '\\,'
  if (name === 'wbr') return '\\allowbreak '
  if (name === 'code') {
    const text = DomUtils.textContent(node)
    return node.children.every(c => c.type === 'text') && /^[0-9+*-]+$/.test(text) ? '\\texttt{' + text + '}' : null
  }
  if (name === 'mi') style = a.mathvariant
  if (name === 'em' || name === 'i') style = 'italic'
  const parts = []
  const children = node.children
  for (let i = 0; i < children.length; i++) {
    const child = children[i]
    if (name[0] === 'm' && child.type === 'text' && !child.data.trim()) continue
    const tag = child.name
    let part = read(child, style)
    if (part == null) return null
    // Adjacent HTML scripts with no intervening base are fragments of
    // the same script. Keep their child groups, primes and order.
    if (tag === 'sup' || tag === 'sub') {
      while (children[i+1]?.name === tag) {
        const next = read(children[++i], style)
        if (next == null) return null
        part += next
      }
      part = (tag === 'sup' ? '^{' : '_{') + part.trim() + '}'
    }
    parts.push(part)
  }
  const body = parts.join('')
  const [base, low, high] = parts
  switch (name) {
    case 'span': return classOf(node,'overline') ? '\\overline{' + body + '}' : body
    case 'em': case 'i': case 'sup': case 'sub': case 'mo': case 'mn': case 'mrow': return body
    case 'math': return (a.displaystyle === 'true' ? '\\displaystyle ' : '') + body
    case 'mi':
      if (a.mathvariant === 'bold') return '\\mathbf{' + body + '}'
      if (a.mathvariant === 'bold-italic') return '\\boldsymbol{' + body + '}'
      if (a.mathvariant && !['italic','normal'].includes(a.mathvariant)) return null
      return body
    case 'b': case 'strong':
      if (body === '\\bmod ' || body === '\\operatorname{div}') {
        return '\\mathbin{\\mathbf{' + (body === '\\bmod ' ? 'mod' : 'div') + '}}'
      }
      return (children.some(el => el.name === 'em' || el.name === 'i') || style === 'italic' ? '\\boldsymbol{' : '\\mathbf{') + body + '}'
    case 'u': return '\\underline{' + body + '}'
    case 'msqrt': return '\\sqrt{' + body + '}'
    case 'mroot': return parts.length === 2 ? '\\sqrt[' + low + ']{' + base + '}' : null
    case 'mfrac': return parts.length === 2 && a.linethickness == null ? '\\frac{' + base + '}{' + low + '}' : null
    case 'msub': case 'msup': case 'msubsup': case 'munder': case 'munderover': {
      const both = name === 'msubsup' || name === 'munderover'
      if (parts.length !== (both ? 3 : 2)) return null
      const op = /^\\(?:sum|prod|int|lim|max|min|bigcup|bigcap)\s*$/.test(base)
      const atom = op ? base.trim() : '{' + base + '}'
      const limits = name.startsWith('munder')
      if (limits && !op) return both ? null : '\\underset{' + low + '}{' + base + '}'
      return atom + (limits ? '\\limits' : '') + (name === 'msup' ? '^{' : '_{') + low + '}' + (both ? '^{' + high + '}' : '')
    }
    case 'mover': {
      const mark = DomUtils.textContent(children.filter(c=>c.type==='tag')[1] || []).trim()
      const accent = ({ '^':'hat', 'ˆ':'hat', '~':'tilde', '¯':'overline', '‾':'overline', '→':'vec' })[mark]
      return parts.length === 2 && accent ? '\\' + accent + '{' + base + '}' : null
    }
    default: return null
  }
}

function legacy(node, display) {
  let source = read(node)?.trim()
  if (!source || /\p{Script=Han}/u.test(source) && !source.includes('\\text{')) return null
  // In the algorithm supplements, the exporter closed a script at a
  // font change before a prime. Only join the attested split forms.
  // A normal prime after a subscript (x_i') stays on the base.
  source = source
    .replace(/_\{(S|\\alpha|\\pi(?:\s*\(\\pi)?)\}('+)\s*_\{([^{}]*)\}/g, '_{$1$2$3}')
    .replace(/('\s*_\{k)\}'\s*(?:_\{(-1)\})?/g, "$1'$2}")
    .replace(/(\^\{(?:p|y\.\\mathit\{rank\}))\}('+)/g, '$1$2}')
  // Only take a complete, unambiguous radicand. Preserve printed parentheses.
  source = source.replace(/([√∛])\s*(\((?:[^()]|\([^()]*\))+\)|\\mathit\{rank\}|\|[a-zA-Z]\||[a-zA-Z]|\d+)/g,
    (_, sign, radicand) => (sign === '√' ? '\\sqrt{' : '\\sqrt[3]{') + radicand + '}')
  if (/[√∛]/.test(source)) return null
  // Some scripts follow text outside the span. A zero-width group keeps
  // their actual position and does not invent a letter for the base.
  if (/^['_^]/.test(source)) source = '{}' + source
  if (display) {
    source = source.replace(/(?:\\quad\s*)+\(([\dA-Z]+\.\d+)\)$/, '\\tag{$1}')
    source = source.replace(/^([a-zA-Z]|\d+)\s*\/\s*([a-zA-Z]|\d+)$/, '\\frac{$1}{$2}')
  }
  return source
}

// Keep the exact, decoded original TeX for copying. The render-only change
// to inline fractions is limited to entire simple numeric ratios and the
// last term of an assignment. Never rewrite operators or units containing /.
function typography(tex, display) {
  // KaTeX accepts these two raw glyphs but gives them zero height, relying
  // on a platform fallback font. Use its own script face and bar accent.
  if (!tex.includes('\\text')) tex = tex.replace(/[𝓒¯‾]/gu, symbol)
  if (display) return tex.replace(/^\\small\s+(?=\\begin\{)/, '')
  return tex.replace(/(^|=\s*)\\(?:t?frac)\s*(?:\{(\d+)\}|(\d))\s*(?:\{(\d+)\}|(\d))$/,
    (_, before, a, b, c, d) => before + (a || b) + '/' + (c || d))
}

const cache = new Map()
function typeset(tex, display) {
  const source = typography(tex.trim(), display)
  const key = (display ? 'D' : 'I') + source
  if (cache.has(key)) return cache.get(key)
  let markup
  try {
    markup = renderToString(source, {
      displayMode: display, strict: 'ignore', output: 'html', trust: false,
      throwOnError: true, macros: { ...macros }
    })
  } catch (error) {
    if (error?.name === 'ParseError') return null
    throw error
  }
  // Reuse the same transformer, including its tag column and verified
  // aligned rows. Discard the temporary paragraph to stay valid inside
  // authored paragraphs, headings, equation labels, lists and tables.
  if (display) {
    const wrapped = mathReader('<p class="katex-block">' + markup + '</p>', true)
    markup = alignedMath(source, wrapped, macros).replace(/^<p [^>]*>/, '').replace(/<\/p>$/, '').replace(/^<span /, '<span v-pre ')
  } else {
    markup = mathReader(markup, false)
  }
  markup = normalizeFloorPaths(markup)
  if (markup.length <= 24000) {
    if (cache.size >= 4096) cache.delete(cache.keys().next().value)
    cache.set(key, markup)
  }
  return markup
}

const isFormula = node => node.name === 'math' || (node.name === 'span' && (classOf(node, 'math') || node.attribs['data-tex'] != null))
function isDisplay(node, info, compact) {
  const a = node.attribs
  if (compact) return false
  if (a['data-display'] === '1' || a.display === 'block' || /\\tag\*?\s*\{/.test(a['data-tex'])) return true
  if (a['data-display'] === '0' || a.display === 'inline') return false
  if (info.kind !== 'math' || node.parent.type !== 'root') return false
  return node.parent.children.every(n => n === node || n.name === 'br' || n.type === 'text' && !n.data.trim())
}

export function formula(html, info = {}) {
  if (!/(?:data-tex|math)/i.test(html)) return html
  const doc = parseDocument(html, { withStartIndices: true, withEndIndices: true })
  let cursor = 0, out = ''
  function walk(node, compact) {
    if (node.type !== 'tag') return
    const {name, attribs: a, startIndex, endIndex} = node
    if (/^(?:svg|textarea|template|style|script)$/.test(name) || classOf(node, 'katex') || classOf(node, 'katex-display')) return
    if ((name === 'code' || name === 'pre') && info.kind !== 'code') return
    compact = compact || /^(?:td|th|code|pre|h[1-6])$/.test(name)
    if (classOf(node, 'eq-item')) compact = false
    if (isFormula(node) && startIndex != null && endIndex != null && endIndex < html.length) {
      // Several outer spans are only containers for individually proofread
      // expressions. Preserve each source and the text between them. Three
      // Chinese emphasis spans are prose, with no mathematical notation.
      if (name === 'span' && a.class === 'math' && Object.keys(a).length === 1 &&
          (node.children.some(c => c.attribs?.['data-tex'] != null) ||
           /^<span class="math"><em>(?:值|代价)<\/em><\/span>$/.test(html.slice(startIndex, endIndex + 1)))) {
        out += html.slice(cursor, startIndex)
        cursor = html.indexOf('>', startIndex) + 1
        for (const child of node.children) walk(child, compact)
        out += html.slice(cursor, html.lastIndexOf('<', endIndex))
        cursor = endIndex + 1
        return
      }
      const display = isDisplay(node, info, compact)
      const tex = a['data-tex'] ?? legacy(node, display)
      const rendered = tex?.trim() && typeset(tex, display)
      if (rendered) {
        let attrs = ' data-tex="' + escapeAttr(tex) + '"'
        for (const [key, val] of Object.entries(a)) {
          if (/^(?:id|lang|dir|title|data-(?!tex$)[a-z\d-]+|aria-[a-z\d-]+)$/.test(key)) attrs += ' ' + key + '="' + escapeAttr(val) + '"'
        }
        out += html.slice(cursor, startIndex) + rendered.replace(/^<span v-pre/, () => '<span v-pre' + attrs)
        cursor = endIndex + 1
        return
      }
    }
    for (const child of node.children) walk(child, compact)
  }
  for (const node of doc.children) walk(node, /^(?:code|h[1-6])$/.test(info.kind))
  return cursor ? out + html.slice(cursor) : html
}
