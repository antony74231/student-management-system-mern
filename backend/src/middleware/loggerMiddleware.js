const loggerMiddleware = (req, res, next) => {

    console.log(`${req.requestTime} | ${req.method} | ${req.originalUrl}`);

    next();
};

module.exports = loggerMiddleware;