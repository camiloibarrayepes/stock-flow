const request = require('supertest');
const app = require('../src/app');

describe('StockFlow API', () => {

    test('GET /info returns microservice information', async () => {
        const response = await request(app).get('/info');

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe('StockFlow');
        expect(response.body.deployment).toBe('Kubernetes');
        expect(response.body.delivery).toBe('GitOps with ArgoCD');
    });

    test('GET /health returns UP', async () => {
        const response = await request(app).get('/health');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('UP');
    });

    test('GET /ready returns READY', async () => {
        const response = await request(app).get('/ready');

        expect(response.statusCode).toBe(200);
        expect(response.body.status).toBe('READY');
    });

    test('GET /version returns service information', async () => {
        const response = await request(app).get('/version');

        expect(response.statusCode).toBe(200);
        expect(response.body.service).toBe('stock-flow');
        expect(response.body.version).toBeDefined();
    });

    test('GET /products returns products', async () => {
        const response = await request(app).get('/products');

        expect(response.statusCode).toBe(200);
        expect(Array.isArray(response.body)).toBe(true);
        expect(response.body.length).toBeGreaterThan(0);
    });

    test('GET /products/1 returns Laptop', async () => {
        const response = await request(app).get('/products/1');

        expect(response.statusCode).toBe(200);
        expect(response.body.name).toBe('Laptop');
    });

    test('GET unknown product returns 404', async () => {
        const response = await request(app)
            .get('/products/unknown');

        expect(response.statusCode).toBe(404);
    });

    test('POST /products creates a product', async () => {
        const response = await request(app)
            .post('/products')
            .send({
                name: 'Mouse',
                stock: 10
            });

        expect(response.statusCode).toBe(201);
        expect(response.body.name).toBe('Mouse');
        expect(response.body.stock).toBe(10);
        expect(response.body.id).toBeDefined();
    });

    test('POST /products rejects negative stock', async () => {
        const response = await request(app)
            .post('/products')
            .send({
                name: 'Mouse',
                stock: -5
            });

        expect(response.statusCode).toBe(400);
    });

    test('POST /products rejects empty name', async () => {
        const response = await request(app)
            .post('/products')
            .send({
                name: '',
                stock: 10
            });

        expect(response.statusCode).toBe(400);
    });

    test('PATCH /products/1/stock updates inventory', async () => {
        const response = await request(app)
            .patch('/products/1/stock')
            .send({ stock: 25 });

        expect(response.statusCode).toBe(200);
        expect(response.body.stock).toBe(25);
    });

    test('PATCH rejects negative stock', async () => {
        const response = await request(app)
            .patch('/products/1/stock')
            .send({ stock: -1 });

        expect(response.statusCode).toBe(400);
    });

    test('PATCH unknown product returns 404', async () => {
        const response = await request(app)
            .patch('/products/unknown/stock')
            .send({ stock: 10 });

        expect(response.statusCode).toBe(404);
    });

    test('GET /inventory/low-stock returns low inventory', async () => {
        const response = await request(app)
            .get('/inventory/low-stock');

        expect(response.statusCode).toBe(200);
        expect(response.body.length).toBeGreaterThan(0);

        response.body.forEach(product => {
            expect(product.stock).toBeLessThanOrEqual(5);
        });
    });
});
