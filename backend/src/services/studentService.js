const { query } = require("express-validator");

const Student = require("../model/student");

const createStudent = async (studentData) => {
    const student = await Student.create(studentData);

    return student;

};

const getAllStudents = async (
    search,
    sort,
    page,
    limit) => {

    let filter = {}


    if (search) {
        filter = {
            $or: [
                {
                    firstName: {
                        $regex: search,
                        $options: "i"
                    }
                },
                {
                    lastName: {
                        $regex: search,
                        $options: "i"
                    }
                }
            ]
        };
    }

    // page,limit,skip

    page = Number(page) || 1;
    limit = Number(limit) || 5;

    const skip = (page - 1) * limit;

    let query = Student.find(filter);

    if (sort) {
        query = query.sort(sort);
    }

    query = query.skip(skip);

    query = query.limit(limit);

    const students = await query;

    const totalStudents = await Student.countDocuments(filter);

    return {
        students,
        totalStudents,
        success: true,
        students,
        currentPage: page,
        totalPages: Math.ceil(totalStudents / limit),
        page,
        limit
    };
};

const getStudentById = async (id) => {
    const student = await Student.findById(id);

    return student;
};

const updateStudent = async (id, studentData) => {
    const student = await Student.findByIdAndUpdate(
        id,
        studentData,
        {
            new: true,
            runValidator: true

        }
    );

    return student;
};

const deleteStudent = async (id, studentData) => {
    const student = await Student.findByIdAndDelete(
        id,
        studentData
    );

    return student;
};

module.exports = {
    createStudent,
    getAllStudents,
    getStudentById,
    updateStudent,
    deleteStudent
};