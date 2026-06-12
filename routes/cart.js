const express = require('express')
const router = express.Router()
const shopController = require('../controllers/cart')

router.get('/cart', (req, res) => shopController.getCart(req, res))
router.post('/cart/add', (req, res) => shopController.addProduct(req, res))
router.post('/cart/delete', (req, res) => shopController.postCartDeleteProduct(req, res))
router.post('/order', (req, res) => shopController.createOrder(req, res))
router.get('/order/last', (req, res) => shopController.getLastOrder ? shopController.getLastOrder(req, res) : res.status(404).end())

module.exports = router