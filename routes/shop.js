const express = require('express')
const router = express.Router()
const shopController = require('../controllers/shop')


router.get('/products/search', (req, res) => shopController.searchProducts(req, res))
router.get('/products', (req, res) => shopController.getAllProducts(req, res))


module.exports = router