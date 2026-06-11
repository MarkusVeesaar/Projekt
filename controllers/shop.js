const Product = require('../models/product')

class shopController {

    async getAllProducts(req, res) {
        try {
            const products = await Product.findAll({ raw: true });
            console.log(products)
            return res.status(200).render("index", { articles: products });
        } catch (err) {
            console.error(err)
            return res.status(500).send('Server error')
        }
    }


    async getProductbyName(req, res) {
        const product = await Product.findOne({ where: { name: req.params.name } })
        res.status(201).json({
            product: product
        })
    }
    async getProductbyTag(req, res) {
        const products = await Product.findAll({ where: { tag: req.params.tag } })
        res.status(201).json({
            product: products
        })
    }

}

module.exports = new shopController()