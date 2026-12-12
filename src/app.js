const express = require('express');
const productRoutes = require('./routes/product.routes');
const packageInfo = require('../package.json');

const app = express();

app.use(express.json());

// Kubernetes liveness probe.
app.get('/health', (req, res) => {
    res.json({ status: 'UP' });
});

// Kubernetes readiness probe.
app.get('/ready', (req, res) => {
    res.json({ status: 'READY' });
});

// Deployed application version.
app.get('/version', (req, res) => {
    res.json({
        service: 'stock-flow',
        version: process.env.APP_VERSION || packageInfo.version,
        environment: process.env.NODE_ENV || 'development'
    });
});

// Microservice information.
app.get('/info', (req, res) => {
    res.json({
        name: 'StockFlow',
        description: 'Inventory Management Microservice',
        architecture: 'Layered Architecture',
        deployment: 'Kubernetes',
        delivery: 'GitOps with ArgoCD'
    });
});

app.use(productRoutes);

module.exports = app;
