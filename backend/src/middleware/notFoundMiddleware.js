const notFoundMiddleware = (req, res, next) => {
    res.status(404).json({
        success: false,
        message: " URL NOT FOUND"
    });
};

module.exports = notFoundMiddleware;