const app = require('./app');

const PORT = process.env.PORT || 3000;

const server = app.listen(PORT, '0.0.0.0', () => {
    console.log(`StockFlow running on port ${PORT}`);
});

// Graceful shutdown for Kubernetes.
process.on('SIGTERM', () => {
    console.log('SIGTERM received. Shutting down...');

    server.close(() => {
        process.exit(0);
    });
});
