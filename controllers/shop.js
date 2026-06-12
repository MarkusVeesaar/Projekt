const Product = require('../models/product')
const { Op } = require('sequelize')
const Sequelize = require('sequelize')

class shopController {

    async getAllProducts(req, res) {
        try {
            const nameQ = req.query.name || ''
            const tagQ = req.query.tag || ''
            let products

            if (nameQ || tagQ) {
                const conditions = []
                if (nameQ) {
                    conditions.push(
                        Sequelize.where(
                            Sequelize.fn('LOWER', Sequelize.col('name')),
                            'LIKE',
                            `%${nameQ.toLowerCase()}%`
                        )
                    )
                }
                if (tagQ) {
                    conditions.push(
                        Sequelize.where(
                            Sequelize.fn('LOWER', Sequelize.col('tag')),
                            '=',
                            tagQ.toLowerCase()
                        )
                    )
                }

                const where = conditions.length ? { [Op.and]: conditions } : undefined
                products = await Product.findAll({ where, raw: true })
            } else {
                products = await Product.findAll({ raw: true })
            }

            return res.status(200).render("index", { Products: products });
        } catch (err) {
            console.error(err)
            return res.status(500).send('Server error')
        }
    }

    async searchProducts(req, res) {
        try {
            const q = (req.query.name || '').trim()
            if (!q) return res.status(200).json({ product: [] })
            const products = await Product.findAll({
                where: Sequelize.where(Sequelize.fn('LOWER', Sequelize.col('name')), 'LIKE', `%${q.toLowerCase()}%`),
                raw: true,
                limit: 10
            })
            return res.status(200).json({ product: products })
        } catch (err) {
            console.error('Search error', err)
            return res.status(500).json({ product: [] })
        }
    }



}

module.exports = new shopController()