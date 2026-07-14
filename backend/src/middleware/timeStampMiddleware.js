const timestampMiddleware = (req, res, next) => {

    req.requestTime = new Date().toISOString();

    next();
};

module.exports = timestampMiddleware;