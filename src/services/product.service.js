const repository = require('../repositories/product.repository');

const getProducts = () => repository.findAll();

const getProduct = (id) => repository.findById(id);

const validateStock = (stock) => {
    if (!Number.isInteger(stock) || stock < 0) {
        throw new Error('Stock must be a non-negative integer');
    }
};

const createProduct = (data) => {
    if (typeof data.name !== 'string' || !data.name.trim()) {
        throw new Error('Product name is required');
    }

    validateStock(data.stock);

    return repository.create(data);
};

const updateStock = (id, stock) => {
    validateStock(stock);
    return repository.updateStock(id, stock);
};

const getLowStockProducts = () => {
    const threshold = Number(
        process.env.LOW_STOCK_THRESHOLD || 5
    );

    return repository.findAll().filter(
        product => product.stock <= threshold
    );
};

module.exports = {
    getProducts,
    getProduct,
    createProduct,
    updateStock,
    getLowStockProducts
};
