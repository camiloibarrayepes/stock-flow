const express = require('express');
const controller = require('../controllers/product.controller');

const router = express.Router();

router.get('/products', controller.getProducts);
router.get('/products/:id', controller.getProduct);
router.post('/products', controller.createProduct);
router.patch('/products/:id/stock', controller.updateStock);
router.get('/inventory/low-stock', controller.getLowStockProducts);

module.exports = router;
