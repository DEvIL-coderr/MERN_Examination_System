import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import StudentModal from "../../components/StudentModal";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function Students() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  const [modalOpen, setModalOpen] = useState(false);
  const [editStudent, setEditStudent] = useState(null);

  const [search, setSearch] = useState("");

  // ===========================
  // Fetch Students
  // ===========================
  const fetchStudents = async () => {
    try {
      const res = await api.get("/admin/students");
      setStudents(res.data.students);
    } catch (error) {
      console.error(error);
      toast.error("Failed to load students");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  // ===========================
  // Delete Student
  // ===========================
  const deleteStudent = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    try {
      await api.delete(`/admin/students/${id}`);

      toast.success("Student Deleted Successfully");

      fetchStudents();
    } catch (error) {
      toast.error(error.response?.data?.message || "Delete Failed");
    }
  };

  // ===========================
  // Search Filter
  // ===========================
  const filteredStudents = students.filter((student) =>
    student.name.toLowerCase().includes(search.toLowerCase()) ||
    student.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <DashboardLayout>
      <div className="students-page">

        <div className="page-header">

          <h2>🎓 Student Management</h2>

          <button
            className="add-btn"
            onClick={() => {
              setEditStudent(null);
              setModalOpen(true);
            }}
          >
            + Add Student
          </button>

        </div>

        <input
          type="text"
          className="search-box"
          placeholder="Search Student..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        {loading ? (
          <h3>Loading Students...</h3>
        ) : (
          <table className="student-table">

            <thead>

              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th width="200">Actions</th>
              </tr>

            </thead>

            <tbody>

              {filteredStudents.length === 0 ? (

                <tr>

                  <td colSpan="4">

                    No Students Found

                  </td>

                </tr>

              ) : (

                filteredStudents.map((student) => (

                  <tr key={student._id}>

                    <td>{student.name}</td>

                    <td>{student.email}</td>

                    <td>{student.role}</td>

                    <td>

                      <button
                        className="edit-btn"
                        onClick={() => {
                          setEditStudent(student);
                          setModalOpen(true);
                        }}
                      >
                        Edit
                      </button>

                      <button
                        className="delete-btn"
                        onClick={() => deleteStudent(student._id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              )}

            </tbody>

          </table>
        )}

        <StudentModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          fetchStudents={fetchStudents}
          editStudent={editStudent}
        />

      </div>
    </DashboardLayout>
  );
}