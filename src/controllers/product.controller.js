const service = require('../services/product.service');

const getProducts = (req, res) => {
    res.json(service.getProducts());
};

const getProduct = (req, res) => {
    const product = service.getProduct(req.params.id);

    if (!product) {
        return res.status(404).json({
            error: 'Product not found'
        });
    }

    res.json(product);
};

const createProduct = (req, res) => {
    try {
        const product = service.createProduct(req.body);
        res.status(201).json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const updateStock = (req, res) => {
    try {
        const product = service.updateStock(
            req.params.id,
            req.body.stock
        );

        if (!product) {
            return res.status(404).json({
                error: 'Product not found'
            });
        }

        res.json(product);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

const getLowStockProducts = (req, res) => {
    res.json(service.getLowStockProducts());
};

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateStock,
    getLowStockProducts
};
