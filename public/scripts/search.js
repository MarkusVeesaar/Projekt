document.addEventListener('DOMContentLoaded', () => {
  const input = document.getElementById('searchInput')
  const results = document.getElementById('searchResults')
  if (!input || !results) return

  input.addEventListener('input', async (e) => {
    const q = e.target.value.trim()
    if (!q) {
      results.innerHTML = ''
      return
    }

    try {
      const res = await fetch(`/products/search?name=${encodeURIComponent(q)}`)
      if (!res.ok) return
      const json = await res.json()
      const items = json.product || []
      if (!items.length) {
        results.innerHTML = '<div class="search-empty">No results</div>'
        return
      }
      results.innerHTML = items.map(p => `<div class="search-item" data-name="${escapeHtml(p.name)}">${escapeHtml(p.name)}</div>`).join('')
    } catch (err) {
      console.error('Search error', err)
    }
  })

  results.addEventListener('click', (e) => {
    const item = e.target.closest('.search-item')
    if (!item) return
    input.value = item.dataset.name
    results.innerHTML = ''
    input.focus()
  })

  function escapeHtml(str) {
    if (!str) return ''
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  }
})
