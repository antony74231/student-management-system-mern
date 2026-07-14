const errorHandler = (err, req, res, next) => {

    let statusCode = err.statusCode || 500;

    let message = err.message || "internal server error";

    // duplicate error
    if(err.code === 11000) {
        statusCode = 400;
        message = "email already exist";
    }

    // Invalid MongoDB ObjectId
    if (err.name === "CastError") {
        statusCode = 400;
        message = "Invalid Student ID";
    }

    res.status(statusCode).json({
        success: false,
        message
    });
};

module.exports = errorHandler;