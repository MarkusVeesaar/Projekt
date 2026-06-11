const express = require('express')
const router = express.Router()
const productController = require('../../controllers/admin/product')

router.post('/product/add', (req, res) => productController.addProduct(req, res))
router.get('/product/:name', (req, res) => productController.getProductbyName(req, res))
router.put('/update/product/:name', (req, res) => productController.UpdateProductbyName(req, res))
router.delete('/delete/product/:name', (req, res) => productController.DeleteProductByName(req, res))
module.exports = router