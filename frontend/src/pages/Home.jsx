import { Link } from "react-router-dom"
import { useEffect, useState } from "react";

import { getStudents } from "../services/studentService";
import StudentTable from "../components/studentTable";

function Home() {

    const [students, setStudents] = useState([]);
    const [editingStudent, setEditingStudent] = useState(null);
    const [search, setSearch] = useState("");
    const [sort, setSort] = useState("");
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);

    console.log(editingStudent);

    useEffect(() => {

        fetchStudents();

    }, [search, sort, page])

    console.log("students", students);

    const fetchStudents = async () => {

        console.log("Fetching students...");

        try {
            const response = await getStudents(search, sort, page);

            console.log("response", response);

            setStudents(response.data.data);
            setTotalPages(response.data.totalPages);

        } catch (error) {

            console.log(error);

        }
    };

    return (
        <div className="max-w-7xl mx-auto p-6">

            <div className="flex justify-between items-center mb-6">

                <h1 className="text-4xl font-bold text-blue-600">
                    Student Management System
                </h1>

                <Link
                    to="/student"
                    className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg shadow"
                >
                    + Add Student
                </Link>

            </div>

            <div className="flex flex-col md:flex-row gap-4 mb-6">

                <input
                    type="text"
                    placeholder="🔍 Search student..."
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    className="flex-1 border rounded-lg px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                />

                <select
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="w-64 border rounded-lg px-4 py-3 shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
                >
                    <option value="">Sort By</option>
                    <option value="firstName">First Name (A-Z)</option>
                    <option value="-firstName">First Name (Z-A)</option>
                    <option value="createdAt">Oldest</option>
                    <option value="-createdAt">Newest</option>
                </select>

            </div>

            <StudentTable
                students={students}
                setEditingStudent={setEditingStudent}
                fetchStudents={fetchStudents}
            />

            <div className="flex justify-center items-center gap-4 mt-6">

                <button
                    onClick={() => setPage(page - 1)}
                    disabled={page === 1}
                    className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
                >
                    Previous
                </button>

                <span>
                    Page {page} of {totalPages}
                </span>

                <button
                    onClick={() => setPage(page + 1)}
                    disabled={page === totalPages}
                    className="bg-blue-500 text-white px-4 py-2 rounded disabled:bg-gray-400"
                >
                    Next
                </button>

            </div>

        </div>
    );
}

export default Home;