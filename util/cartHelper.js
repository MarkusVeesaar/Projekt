const models = require('../models/index')

async function getOrCreateCart(req) {
  if (!req.session) throw new Error('Sessions not configured')
  if (req.session.cartId) {
    const existing = await models.Cart.findByPk(req.session.cartId)
    if (existing) return existing
  }
  const newCart = await models.Cart.create({ totalPrice: 0 })
  req.session.cartId = newCart.id
  return newCart
}

module.exports = { getOrCreateCart }
