import { useNavigate } from "react-router-dom";
import { deleteStudent } from "../services/studentService";

function StudentTable({ students, setEditingStudent, fetchStudents }) {
    const navigate = useNavigate();
    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this student?"
        );

        if (!confirmDelete) {
            return;
        }

        try {

            await deleteStudent(id);

            fetchStudents();

        } catch (error) {

            console.log(error);

        }

    };
    return (
        <div className="mt-8 overflow-x-auto">

            <h2 className="text-2xl font-bold mb-4">
                Student List
            </h2>

            <table className="min-w-full border border-gray-300">

                <thead className="bg-gray-200">
                    <tr>
                        <th className="border p-2">First Name</th>
                        <th className="border p-2">Last Name</th>
                        <th className="border p-2">Email</th>
                        <th className="border p-2">Phone</th>
                        <th className="border p-2">Age</th>
                        <th className="border p-2">Gender</th>
                        <th className="border p-2">Course</th>
                        <th className="border p-2">Year</th>
                        <th className="border p-2">Address</th>
                        <th className="border p-2">Actions</th>
                    </tr>
                </thead>

                <tbody>

                    {students.length > 0 ? (
                        students.map((student) => (
                            <tr key={student._id} className="text-center">

                                <td className="border p-2">
                                    {student.firstName}
                                </td>

                                <td className="border p-2">
                                    {student.lastName}
                                </td>

                                <td className="border p-2">
                                    {student.email}
                                </td>

                                <td className="border p-2">
                                    {student.phone}
                                </td>

                                <td className="border p-2">
                                    {student.age}
                                </td>

                                <td className="border p-2">
                                    {student.gender}
                                </td>

                                <td className="border p-2">
                                    {student.course}
                                </td>

                                <td className="border p-2">
                                    {student.year}
                                </td>

                                <td className="border p-2">
                                    {student.address}
                                </td>

                                <td className="border p-2">
                                    <button
                                        onClick={() => navigate(`/student/${student._id}`)}
                                        className="bg-yellow-500 text-white px-3 py-1 rounded mr-2"
                                    >
                                        Edit
                                    </button>

                                    <button
                                        onClick={() => handleDelete(student._id)}
                                        className="bg-red-500 text-white px-3 py-1 rounded">
                                        Delete
                                    </button>
                                </td>

                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td
                                colSpan="10"
                                className="text-center p-4"
                            >
                                No Students Found
                            </td>
                        </tr>
                    )}

                </tbody>

            </table>

        </div>
    );
}

export default StudentTable;