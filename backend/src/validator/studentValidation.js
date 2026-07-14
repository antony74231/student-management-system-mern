const { body } = require("express-validator");

const createStudentValidation = [

    body("firstName")
        .trim()
        .notEmpty()
        .withMessage("first name is required"),

    body("lastName")
        .trim()
        .notEmpty()
        .withMessage("last name is required"),

    body("email")
        .trim()
        .notEmpty()
        .withMessage("email is required")
        .isEmail()
        .withMessage("email invalid"),

    body("phone")
        .trim()
        .notEmpty()
        .withMessage("phone number is required")
        .isLength({ min: 10, max: 10 })
        .withMessage("phone number must be 10 digits"),

    body("age")
        .notEmpty()
        .withMessage("age is required")
        .isInt({ min: 18, max: 60 })
        .withMessage("age must be between 18 and 60 "),

    body("gender")
        .notEmpty()
        .withMessage("gender is required")
        .isIn(["Male", "Female"])
        .withMessage("gender must be male or female"),

    body("course")
        .trim()
        .notEmpty()
        .withMessage("course is required"),

    body("year")
        .trim()
        .notEmpty()
        .withMessage("year is required")
        .isInt({ min: 1, max: 4 })
        .withMessage("year is must be between 1 and 4"),

    body("address")
        .trim()
        .notEmpty()
        .withMessage("address is required")

];

const updateStudentValidation = [

    body("firstName")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("First Name cannot be empty"),

    body("lastName")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Last Name cannot be empty"),

    body("email")
        .optional()
        .trim()
        .isEmail()
        .withMessage("Invalid Email Address"),

    body("phone")
        .optional()
        .trim()
        .isLength({ min: 10, max: 10 })
        .withMessage("Phone Number must be exactly 10 digits")
        .isNumeric()
        .withMessage("Phone Number must contain only numbers"),

    body("age")
        .optional()
        .isInt({ min: 18, max: 60 })
        .withMessage("Age must be between 18 and 60"),

    body("gender")
        .optional()
        .isIn(["Male", "Female"])
        .withMessage("Gender must be Male or Female"),

    body("course")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Course cannot be empty"),

    body("year")
        .optional()
        .isInt({ min: 1, max: 4 })
        .withMessage("Year must be between 1 and 4"),

    body("address")
        .optional()
        .trim()
        .notEmpty()
        .withMessage("Address cannot be empty")

];

module.exports = {
    createStudentValidation,
    updateStudentValidation
};