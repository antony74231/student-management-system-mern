const student = require("../model/student");
const studentService = require("../services/studentService");
const asyncHandler = require("../utils/asyncHandler");

const createStudent = asyncHandler(async (req, res) => {

    const student = await studentService.createStudent(req.body);

    res.status(201).json({
        success: true,
        message: "student created successfully",
        data: student
    });

});

const getAllStudents = asyncHandler(async (req, res) => {
    const { students, totalStudents, page, limit } = await studentService.getAllStudents(
        req.query.search,
        req.query.sort,
        req.query.page,
        req.query.limit);

    const totalPages = Math.ceil(totalStudents / limit);

    res.status(200).json({
        success: true,
        totalStudents,
        currentPage: page,
        totalPages,
        limit,
        // count: students.length,
        data: students
    });
});

const getStudentById = asyncHandler(async (req, res) => {
    const student = await studentService.getStudentById(req.params.id);

    if (!student) {
        const error = new Error("student not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json({
        success: true,
        data: student
    });
});

const updateStudent = asyncHandler(async (req, res) => {
    const student = await studentService.updateStudent(req.params.id, req.body);

    if (!student) {
        const error = new Error("student not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json({
        success: true,
        messge: "student updated successfully",
        data: student
    });

});

const deleteStudent = asyncHandler(async (req, res) => {
    const student = await studentService.deleteStudent(req.params.id, req.body);

    if (!student) {
        const error = new Error("student not found");
        error.statusCode = 404;
        throw error;
    }

    res.status(200).json({
        success: true,
        message: "student deleted successfully",
        data: student

    });
});

module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};