const { validationResult }= require ("express-validator");

const validate = (req, res, next) => {

    const errors = validationResult(req);
     
    if(!errors.isEmpty()) {

        // format error
        const formattedError = {};

        errors.array().forEach((error) => {
            formattedError[error.path] = error.msg;
        });
        return res.status(400).json({
            success: false,
            message: "validation failed",
            errors: formattedError
        });
    }

    next();
};

module.exports = validate;