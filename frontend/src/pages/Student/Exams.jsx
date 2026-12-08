import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function StudentExams() {
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();

  useEffect(() => {
    fetchExams();
  }, []);

  const fetchExams = async () => {
    try {
      const res = await api.get("/exams/student");

      setExams(res.data.exams);
    } catch (error) {
      toast.error(
        error.response?.data?.message ||
          "Failed to load exams"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <DashboardLayout>
      <div className="students-page">
        <div className="page-header">
          <h2>📝 Available Exams</h2>
        </div>

        {loading ? (
          <h3>Loading...</h3>
        ) : exams.length === 0 ? (
          <h3>No Published Exams Available</h3>
        ) : (
          <div className="exam-grid">
            {exams.map((exam) => {
              const now = new Date();

              const start = new Date(exam.startDate);

              const end = new Date(exam.endDate);

              let status = "";

              let disabled = false;

              if (now < start) {
                status = "Not Started";
                disabled = true;
              } else if (now > end) {
                status = "Ended";
                disabled = true;
              } else {
                status = "Available";
              }

              return (
                <div
                  className="exam-card"
                  key={exam._id}
                >
                  <h3>{exam.title}</h3>

                  <p>
                    <strong>Subject:</strong>{" "}
                    {exam.subject?.name}
                  </p>

                  <p>
                    <strong>Teacher:</strong>{" "}
                    {exam.teacher?.name}
                  </p>

                  <p>
                    <strong>Duration:</strong>{" "}
                    {exam.duration} Minutes
                  </p>

                  <p>
                    <strong>Starts:</strong>{" "}
                    {new Date(
                      exam.startDate
                    ).toLocaleString()}
                  </p>

                  <p>
                    <strong>Ends:</strong>{" "}
                    {new Date(
                      exam.endDate
                    ).toLocaleString()}
                  </p>

                  <p>
                    <strong>Status:</strong>{" "}
                    <span
                      style={{
                        color:
                          status === "Available"
                            ? "green"
                            : status === "Not Started"
                            ? "orange"
                            : "red",
                        fontWeight: "bold",
                      }}
                    >
                      {status}
                    </span>
                  </p>

                  <button
                    className="add-btn"
                    disabled={disabled}
                    onClick={() =>
                      navigate(
                        `/student/exams/${exam._id}`,
                        {
                          state: {
                            duration:
                              exam.duration,
                            title:
                              exam.title,
                          },
                        }
                      )
                    }
                  >
                    {disabled
                      ? status
                      : "Start Exam"}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </DashboardLayout>
  );
}