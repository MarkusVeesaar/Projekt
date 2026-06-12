document.addEventListener('DOMContentLoaded', () => {
  const cartContainer = document.getElementById('cartContainer')
  const cartTotal = document.getElementById('cartTotal')

  async function refreshCart() {
    try {
      const res = await fetch('/cart')
      if (!res.ok) return
      const json = await res.json()
      const items = json.products || []
      if (!cartContainer) return
      if (!items.length) {
        cartContainer.innerHTML = '<p class="cart-empty">Your cart is empty</p>'
        cartTotal.textContent = (json.totalPrice || 0).toFixed(2)
        return
      }
      cartContainer.innerHTML = items.map(p => {
        const qty = (p.cartItem && p.cartItem.quantity) || 1
        const lineTotal = (p.price || 0) * qty
        return `<p>${qty} x ${escapeHtml(p.name)} - $${lineTotal.toFixed(2)}</p>`
      }).join('')
      cartTotal.textContent = (json.totalPrice || 0).toFixed(2)
    } catch (err) {
      console.error('Failed to refresh cart', err)
    }
  }

  document.body.addEventListener('click', async (e) => {
    const btn = e.target.closest('.add-to-cart')
    if (!btn) return
    const id = btn.dataset.id
    try {
      const res = await fetch('/cart/add', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      })
      if (!res.ok) {
        const text = await res.text()
        console.error('Add to cart failed', text)
        alert('Could not add to cart')
        return
      }
      const json = await res.json()
      await refreshCart()
    } catch (err) {
      console.error(err)
      alert('Network error')
    }
  })

  // initial load
  refreshCart()

  function escapeHtml(str) {
    if (!str) return ''
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  }
})
