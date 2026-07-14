import { useEffect, useState } from "react";
import { createStudent, updateStudent, getStudentById } from "../services/studentService";
import { useNavigate, useParams } from "react-router-dom";

function StudentForm() {
    const navigate = useNavigate();

    const { id } = useParams();

    const [isEdit, setIsEdit] = useState(false);

    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
        age: "",
        gender: "",
        course: "",
        year: "",
        address: ""
    });

    const [errors, setErrors] = useState({});
    const [loading, setLoading] = useState(false);
    useEffect(() => {

        if (id) {

            setIsEdit(true);

            fetchStudent();

        }

    }, [id]);


    const fetchStudent = async () => {

        try {

            const response = await getStudentById(id);

            setFormData(response.data.data);

        }
        catch (error) {

            console.log(error);

        }

    };
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const validateForm = () => {
        let newErrors = {};

        if (!formData.firstName.trim()) {
            newErrors.firstName = "First Name is required";
        }

        if (!formData.lastName.trim()) {
            newErrors.lastName = "Last Name is required";
        }

        if (!formData.email.trim()) {
            newErrors.email = "Email is required";
        } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
            newErrors.email = "Invalid Email";
        }

        if (!formData.phone.trim()) {
            newErrors.phone = "Phone Number is required";
        } else if (!/^\d{10}$/.test(formData.phone)) {
            newErrors.phone = "Phone Number must be exactly 10 digits";
        }

        if (!formData.age || formData.age < 18 || formData.age > 60) {
            newErrors.age = "Age must be between 18 and 60";
        }

        if (!formData.gender) {
            newErrors.gender = "Gender is required";
        }

        if (!formData.course.trim()) {
            newErrors.course = "Course is required";
        }

        if (!formData.year || formData.year < 1 || formData.year > 4) {
            newErrors.year = "Year must be between 1 and 4";
        }

        setErrors(newErrors);

        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {

        e.preventDefault();


        if (!validateForm()) {
            return;
        }


        try {

            setLoading(true);


            if (isEdit) {

                await updateStudent(
                    id,
                    formData
                );

            }
            else {

                await createStudent(formData);

            }


            navigate("/");


        }
        catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Something went wrong"
            );

        }
        finally {

            setLoading(false);

        }

    };

    return (
        <div className="max-w-5xl mx-auto mt-8 bg-white shadow-lg rounded-lg p-6">

            <h2 className="text-3xl font-bold text-center text-blue-600 mb-8">

                {
                    isEdit
                        ? "Update Student"
                        : "Add Student"
                }

            </h2>

            <form onSubmit={handleSubmit}>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

                    <div>
                        <label className="font-medium">First Name</label>
                        <input
                            type="text"
                            name="firstName"
                            value={formData.firstName}
                            onChange={handleChange}
                            placeholder="Enter First Name"
                            className="w-full border rounded-lg p-2 mt-1"
                        />
                        {errors.firstName && (
                            <p className="text-red-500 text-sm">{errors.firstName}</p>
                        )}
                    </div>

                    <div>
                        <label className="font-medium">Last Name</label>
                        <input
                            type="text"
                            name="lastName"
                            value={formData.lastName}
                            onChange={handleChange}
                            placeholder="Enter Last Name"
                            className="w-full border rounded-lg p-2 mt-1"
                        />
                        {errors.lastName && (
                            <p className="text-red-500 text-sm">{errors.lastName}</p>
                        )}
                    </div>

                    <div>
                        <label className="font-medium">Email</label>
                        <input
                            type="email"
                            name="email"
                            value={formData.email}
                            onChange={handleChange}
                            placeholder="Enter Email"
                            className="w-full border rounded-lg p-2 mt-1"
                        />
                        {errors.email && (
                            <p className="text-red-500 text-sm">{errors.email}</p>
                        )}
                    </div>

                    <div>
                        <label className="font-medium">Phone</label>
                        <input
                            type="text"
                            name="phone"
                            value={formData.phone}
                            onChange={handleChange}
                            placeholder="Enter Phone Number"
                            className="w-full border rounded-lg p-2 mt-1"
                        />
                        {errors.phone && (
                            <p className="text-red-500 text-sm">{errors.phone}</p>
                        )}
                    </div>

                    <div>
                        <label className="font-medium">Age</label>
                        <input
                            type="number"
                            name="age"
                            value={formData.age}
                            onChange={handleChange}
                            placeholder="Enter Age"
                            className="w-full border rounded-lg p-2 mt-1"
                        />
                        {errors.age && (
                            <p className="text-red-500 text-sm">{errors.age}</p>
                        )}
                    </div>

                    <div>
                        <label className="font-medium">Gender</label>
                        <select
                            name="gender"
                            value={formData.gender}
                            onChange={handleChange}
                            className="w-full border rounded-lg p-2 mt-1"
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                        </select>
                        {errors.gender && (
                            <p className="text-red-500 text-sm">{errors.gender}</p>
                        )}
                    </div>

                    <div>
                        <label className="font-medium">Course</label>
                        <input
                            type="text"
                            name="course"
                            value={formData.course}
                            onChange={handleChange}
                            placeholder="Enter Course"
                            className="w-full border rounded-lg p-2 mt-1"
                        />
                        {errors.course && (
                            <p className="text-red-500 text-sm">{errors.course}</p>
                        )}
                    </div>

                    <div>
                        <label className="font-medium">Year</label>
                        <input
                            type="number"
                            name="year"
                            value={formData.year}
                            onChange={handleChange}
                            placeholder="Enter Year"
                            className="w-full border rounded-lg p-2 mt-1"
                        />
                        {errors.year && (
                            <p className="text-red-500 text-sm">{errors.year}</p>
                        )}
                    </div>

                </div>

                <div className="mt-5">
                    <label className="font-medium">Address</label>
                    <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleChange}
                        rows="4"
                        placeholder="Enter Address"
                        className="w-full border rounded-lg p-2 mt-1"
                    ></textarea>
                </div>

                <div className="flex justify-end gap-4 mt-8">

                    <button
                        type="button"
                        onClick={() => navigate("/")}
                        className="bg-gray-500 hover:bg-gray-600 text-white px-6 py-2 rounded-lg"
                    >
                        Back
                    </button>

                    <button
                        type="submit"
                        disabled={loading}
                        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg disabled:bg-gray-400"
                    >
                        {
                            loading
                                ? "Saving..."
                                : isEdit
                                    ? "Update Student"
                                    : "Add Student"
                        }
                    </button>

                </div>

            </form>

        </div>
    );
}

export default StudentForm;