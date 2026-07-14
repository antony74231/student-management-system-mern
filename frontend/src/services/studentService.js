import api from "../api/axios";

export const getStudents = (search = "",sort = "",page=1) => {

    return api.get(`/students?search=${search}&sort=${sort}&page=${page}`);

};

export const createStudent = (studentData) => {

    return api.post("/students", studentData);

};

export const getStudentById = (id) => {
    return api.get(`/students/${id}`);
};

export const updateStudent = (id, studentData) => {

    return api.put(`/students/${id}`, studentData);
    
};

export const deleteStudent = (id, studentData) => {

    return api.delete(`/students/${id}`, studentData);
    
};