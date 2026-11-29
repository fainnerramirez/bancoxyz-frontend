const { createProxyMiddleware } = require('http-proxy-middleware');

module.exports = function setupProxy(app) {
    app.use(
        '/api/login',
        createProxyMiddleware({
            target: 'https://qf5k9fspl0.execute-api.us-east-1.amazonaws.com',
            changeOrigin: true,
            pathRewrite: { '^/api/login': '/default/login' },
        })
    );
};