const Product = require('../models/product')
const models = require('../models/index')
const { getOrCreateCart } = require('../util/cartHelper')
const Sequelize = require('sequelize')

class shopController {

    async getAllProducts(req, res) {
        const products = await Product.findAll()
        console.log(products)
        res.status(201).json({
            products: products
        })
    }

    async getCart(req, res) {
        const userCart = await getOrCreateCart(req)
        const cartProducts = await userCart.getProducts()
        const total = userCart.totalPrice || 0
        res.status(200).json({
            products: cartProducts,
            totalPrice: total
        })
    }
    
    async addProduct(req, res) {
        const prodId = req.body.id; 
        const cart = await getOrCreateCart(req);

        // check if product already in cart
        const products = await cart.getProducts({ where: { id: prodId } });
        let product;
        let newQuantity = 1;

        const product2 = await Product.findByPk(prodId);
        if (!product2) return res.status(404).json({ message: 'Product not found' })
        const productprice = product2.price;

        if (products.length > 0) {
            product = products[0];
        }

        if (product) {
            const oldQuantity = (product.cartItem && product.cartItem.quantity) || (product.productCart && product.productCart.quantity) || 0;
            newQuantity = oldQuantity + 1;
            const existingRow = await models.productcart.findOne({ where: { cartId: cart.id, productId: prodId } });
            if (existingRow) {
                existingRow.quantity = newQuantity;
                await existingRow.save();
            } else {
                await models.productcart.create({ quantity: newQuantity, cartId: cart.id, productId: prodId });
            }
        } else {
            // add new product to cart
            await models.productcart.create({ quantity: newQuantity, cartId: cart.id, productId: prodId });
        }

        const userCart = await getOrCreateCart(req)
        const cartProducts = await userCart.getProducts()
        const totalPrice = cartProducts.reduce((total, p) => {
            const through = p.cartItem || p.productCart || {}
            const qty = (through.quantity || 1)
            return total + (p.price || 0) * qty
        }, 0);
        userCart.totalPrice = totalPrice;
        await userCart.save();
        return res.status(200).json({ message: 'Product added', totalPrice });
    }

    async postCartDeleteProduct(req, res) {
        const prodId = req.body.productId;
        const cart = await getOrCreateCart(req);
        const products = await cart.getProducts({ where: { id: prodId } });
        const product = products[0];
        if (product && product.cartItem) await product.cartItem.destroy();
        res.status(200).json({ message: 'Toode ostukorvist eemaldatud' });
    }

    async getLastOrder(req, res) {
        const id = req.session && req.session.lastOrderId
        if (!id) return res.status(404).json({ message: 'No recent order' })
        const order = await models.Order.findByPk(id)
        if (!order) return res.status(404).json({ message: 'Order not found' })
        const orderProducts = await order.getProducts()
        return res.status(200).json({ order: order, products: orderProducts, totalPrice: order.totalPrice || 0 })
    }

    async createOrder(req, res) {
        const userCart = (req.user && (await req.user.getCart())) || (await getOrCreateCart(req));

        const cartRows = await models.productcart.findAll({ where: { cartId: userCart.id }, include: [models.Product] });
        if (!cartRows || !cartRows.length) return res.status(400).json({ message: 'Cart is empty' });

        let computedTotal = 0
        for (const row of cartRows) {
            let price = 0
            if (row.Product && (row.Product.price || row.Product.price === 0)) {
                price = Number(row.Product.price) || 0
            } else if (row.productId) {
                const p = await models.Product.findByPk(row.productId)
                price = (p && (Number(p.price) || 0)) || 0
            }
            const qty = row.quantity || 1
            console.log(`Product ${row.productId} - price: ${price}, quantity: ${qty}, line total: ${price * qty}`)
            computedTotal += price * qty
        }

        let order
        if (req.user && typeof req.user.createOrder === 'function') {
            order = await req.user.createOrder({ aadress: req.body.aadress || 'Guest address', totalPrice: computedTotal })
        } else {
            order = await models.Order.create({ aadress: req.body.aadress || 'Guest address', totalPrice: computedTotal })
        }

        for (const row of cartRows) {
            const qty = row.quantity || 1
            await models.OrderItem.create({ orderId: order.id, productId: row.productId, quantity: qty })
        }

        await order.update({ totalPrice: computedTotal })

        if (req.session) req.session.lastOrderId = order.id

        // clear cart
        await userCart.setProducts([])
        userCart.totalPrice = 0
        await userCart.save()

        const orderProducts = await order.getProducts()
        return res.status(201).json({ message: 'Order on loodud', totalPrice: computedTotal, orderProducts })
    }

}

module.exports = new shopController()