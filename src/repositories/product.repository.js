const { randomUUID } = require('node:crypto');

// In-memory product storage.
const products = [
    { id: '1', name: 'Laptop', stock: 15 },
    { id: '2', name: 'Keyboard', stock: 4 },
    { id: '3', name: 'Monitor', stock: 20 }
];

const findAll = () => products;

const findById = (id) =>
    products.find(product => product.id === id);

const create = (data) => {
    const product = {
        id: randomUUID(),
        name: data.name,
        stock: data.stock
    };

    products.push(product);
    return product;
};

const updateStock = (id, stock) => {
    const product = findById(id);

    if (!product) return null;

    product.stock = stock;
    return product;
};

module.exports = {
    findAll,
    findById,
    create,
    updateStock
};
