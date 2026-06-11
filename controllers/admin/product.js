const Product = require('../../models/product');

class adminController {

    async addProduct(req, res) {
        const product = await Product.create({
            name: req.body.name,
            price: req.body.price,
            size: req.body.size,
            stock: req.body.stock,
            imageUrl: req.body.imageUrl,
            tag: req.body.tag
        })
        res.status(201).json({
            message: 'Product is added',
            productId: product.id
        })
    }

    async getProductbyName(req, res) {
        const product = await Product.findOne({ where: { name: req.params.name } })
        res.status(201).json({
            product: product
        })
    }

    async UpdateProductbyName(req, res) {
        const product = await Product.findOne({ where: { name: req.params.name } })
        if (product) {
        await product.update({
            name: req.body.name,
            price: req.body.price,
            size: req.body.size,
            stock: req.body.stock,
            imageUrl: req.body.imageUrl,
            tag: req.body.tag
        });
        res.status(201).json({
            message: 'Product is updated where name is: ' + req.params.name,
        })
        }
    }
    async DeleteProductByName(req, res) {
        const product = await Product.findOne({ where: { name: req.params.name } })

        if (product) {
        await product.destroy();
        }

        res.status(201).json({
            message: 'Product is deleted where name is: ' + req.params.name,
        })
        
    }
}

module.exports = new adminController()