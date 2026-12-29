// Apply only the sheet before the page is painted. The full reader loads
// later, including on a slow connection and from the second file: entry.
window.applyBookPaper = () => {
  const root = document.documentElement
  const system = matchMedia('(prefers-color-scheme: dark)').matches
  let dark = system, light = 'day'
  try {
    const key = 'epower:cs-library:1' + (location.protocol === 'file:' ? '' : ':' + new URL('.',location.href).pathname)
    const saved = JSON.parse(localStorage.getItem(key) || '{}')
    const mode = localStorage.getItem('epower:dm8:appearance')
    dark = mode ? (mode === 'auto' ? system : mode === 'dark') : saved.tone ? saved.tone === 'dark' : system
    if (saved.lightTone === 'cream' || saved.tone === 'cream') light = 'cream'
  } catch {}
  root.classList.toggle('dark', dark)
  root.dataset.tone = dark ? 'dark' : light
}
window.applyBookPaper()
