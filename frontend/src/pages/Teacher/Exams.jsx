import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import ExamModal from "../../components/ExamModal";
import api from "../../services/api";
import { toast } from "react-toastify";
import { useNavigate } from "react-router-dom";

export default function Exams() {

  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalOpen, setModalOpen] = useState(false);
  const [editExam, setEditExam] = useState(null);
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const fetchExams = async () => {

    setLoading(true);

    try {

      const res = await api.get("/exams");

      setExams(res.data.exams);

    } catch (error) {

      toast.error("Failed to load exams");

    } finally {

      setLoading(false);

    }

  };

  useEffect(() => {

    fetchExams();

  }, []);

  const deleteExam = async (id) => {

    const confirmDelete = window.confirm(
      "Delete this exam?"
    );

    if (!confirmDelete) return;

    try {

      await api.delete(`/exams/${id}`);

      toast.success("Exam deleted");

      fetchExams();

    } catch (error) {

      toast.error(
        error.response?.data?.message ||
        "Delete failed"
      );

    }

  };

 const filteredExams = exams.filter((exam) => {
  const keyword = search.toLowerCase();

  return (
    exam.title.toLowerCase().includes(keyword) ||
    exam.subject?.name.toLowerCase().includes(keyword) ||
    exam.status.toLowerCase().includes(keyword) ||
    new Date(exam.startDate)
      .toLocaleDateString("en-IN")
      .includes(keyword)
  );
});

  return (

    <DashboardLayout>

      <div className="students-page">

        <div className="page-header">

          <h2>📝 Exam Management</h2>

          <button
            className="add-btn"
            onClick={() => {

              setEditExam(null);

              setModalOpen(true);

            }}
          >
            + Create Exam
          </button>

        </div>

        <input
          className="search-box"
          placeholder="Search Exam..."
          value={search}
          onChange={(e) =>
            setSearch(e.target.value)
          }
        />

        {

        loading ?

        <h3>Loading...</h3>

        :

        <table className="student-table">

          <thead>

            <tr>

              <th>Title</th>
<th>Subject</th>
<th>Duration</th>
<th>Start Time</th>
<th>End Time</th>
<th>Status</th>
<th>Actions</th>

            </tr>

          </thead>

          <tbody>

          {

          filteredExams.length === 0 ?

          <tr>

            <td colSpan="7">

              No Exams Found

            </td>

          </tr>

          :

          filteredExams.map((exam) => (

            <tr key={exam._id}>
<td>{exam.title}</td>

<td>{exam.subject?.name}</td>

<td>{exam.duration} min</td>

<td>
  {new Date(exam.startDate).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  })}
</td>

<td>
  {new Date(exam.endDate).toLocaleString("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
  })}
</td>

<td>
  <span
    style={{
      color:
        exam.status === "published"
          ? "green"
          : "orange",
      fontWeight: "bold",
    }}
  >
    {exam.status}
  </span>
</td>

<td>

                <button
                  className="edit-btn"
                  onClick={() => {

                    setEditExam(exam);

                    setModalOpen(true);

                  }}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  onClick={() =>
                    deleteExam(exam._id)
                  }
                >
                  Delete
                </button>

                <button
                  className="view-btn"
                  onClick={() =>
                    navigate(
                      `/teacher/exams/${exam._id}/questions`
                    )
                  }
                >
                  Questions
                </button>

              </td>

            </tr>

          ))

          }

          </tbody>

        </table>

        }

        <ExamModal
          isOpen={modalOpen}
          onClose={() =>
            setModalOpen(false)
          }
          fetchExams={fetchExams}
          editExam={editExam}
        />

      </div>

    </DashboardLayout>

  );

}