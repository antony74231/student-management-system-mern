const express = require("express");

const router = express.Router();

const studentController = require("../controller/studentController");
const { createStudentValidation, updateStudentValidation } = require("../validator/studentValidation");
const  validate  = require("../middleware/validationMiddleware");

router.post(
    "/",
    createStudentValidation,
    validate,
    studentController.createStudent
);

router.get(
    "/",
    studentController.getAllStudents
);

router.get(
    "/:id",
    studentController.getStudentById
);

router.put(
    "/:id",
    updateStudentValidation,
    validate,
    studentController.updateStudent
);

router.delete(
    "/:id",
    studentController.deleteStudent
);

module.exports = router;