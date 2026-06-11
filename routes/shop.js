const express = require('express')
const router = express.Router()
const shopController = require('../controllers/shop')

router.get('/products', (req, res) => shopController.getAllProducts(req, res))
router.get('/product/:name', (req, res) => shopController.getProductbyName(req, res))
router.get('/product/tag/:tag', (req, res) => shopController.getProductbyTag(req, res))

module.exports = router