// Project pages on GitHub share an origin. Scope all Teek controls by the
// directory of the two interchangeable reader entry points.
const path = typeof location === 'undefined' ? '/' : new URL('.', location.href).pathname
export const readerKey = name => 'epower:teek:' + path + ':' + name

if (typeof window !== 'undefined') {
  try {
    // Only migrate an explicit choice from this book's old Aa panel.
    // The old global tk:* keys cannot be attributed to any particular book.
    const old = localStorage.getItem('epower:beam:1:dm:' + path)
    if (['aside','under','off'].includes(old) && localStorage.getItem(readerKey('spotlight')) == null) {
      localStorage.setItem(readerKey('spotlight'), String(old !== 'off'))
      if (old !== 'off') localStorage.setItem(readerKey('spotlightStyle'), old)
    }
  } catch { /* No persistent storage for this local document. */ }
}
