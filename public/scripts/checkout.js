document.addEventListener('DOMContentLoaded', async () => {
  const container = document.querySelector('.checkout-Items')
  const totalEl = document.getElementById('checkoutTotal') || document.querySelector('.checkout-container p[style]') || document.querySelector('.checkout-container p:last-of-type')

  function escapeHtml(str) {
    if (!str) return ''
    return String(str).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
  }

  async function renderCart() {
    try {
      // If confirmation page exists, load the last order instead of the cart
      if (document.querySelector('.confirmation-container')) {
        const res = await fetch('/order/last')
        if (!res.ok) return
        const json = await res.json()
        const items = json.products || []
        container.innerHTML = ''
        if (!items.length) {
          container.innerHTML = '<p>No order items</p>'
          if (totalEl) totalEl.textContent = 'Total: $0.00'
          return
        }
        items.forEach(p => {
          const through = p.orderItem || p.productOrder || {}
          const qty = through.quantity || 1
          const linePrice = (through.price || p.price || 0) * qty
          const el = document.createElement('p')
          el.textContent = `${qty} x ${p.name} - $${linePrice.toFixed(2)}`
          container.appendChild(el)
        })
        if (totalEl) totalEl.textContent = `Total: $${(json.totalPrice || 0).toFixed(2)}`
        return
      }

      const res = await fetch('/cart')
      if (!res.ok) return
      const json = await res.json()
      const items = json.products || []
      container.innerHTML = ''
      if (!items.length) {
        container.innerHTML = '<p>Your cart is empty</p>'
        if (totalEl) totalEl.textContent = 'Total: $0.00'
        return
      }
      let subtotal = 0
      items.forEach(p => {
        const through = p.cartItem || p.productCart || {}
        const qty = through.quantity || 1
        const linePrice = (through.price || p.price || 0) * qty
        subtotal += linePrice
        const el = document.createElement('p')
        el.textContent = `${qty} x ${p.name} - $${linePrice.toFixed(2)}`
        container.appendChild(el)
      })
      // optional delivery fee
      const delivery = json.totalPrice && json.totalPrice > subtotal ? (json.totalPrice - subtotal) : 0
      if (delivery > 0) {
        const d = document.createElement('p')
        d.textContent = `Delivery: $${delivery.toFixed(2)}`
        container.appendChild(d)
      }
      if (totalEl) totalEl.textContent = `Total: $${(json.totalPrice || subtotal).toFixed(2)}`
    } catch (err) {
      console.error('Failed to load cart/order', err)
    }
  }

  renderCart()
})
