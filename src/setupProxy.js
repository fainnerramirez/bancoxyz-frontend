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
    app.use(
        '/api/balance',
        createProxyMiddleware({
            target: 'https://2k0ic4z7s5.execute-api.us-east-1.amazonaws.com',
            changeOrigin: true,
            pathRewrite: { '^/api/balance': '/default/balance' },
        })
    );
};