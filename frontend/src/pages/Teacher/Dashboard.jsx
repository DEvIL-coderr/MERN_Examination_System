import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function TeacherDashboard() {

  const [dashboard, setDashboard] = useState(null);

  useEffect(() => {

    fetchDashboard();

  }, []);

  const fetchDashboard = async () => {

    try {

      const res = await api.get("/dashboard/teacher");

      setDashboard(res.data);

    } catch (error) {

      toast.error("Failed to load dashboard");

    }

  };

  if (!dashboard) {

    return (
      <DashboardLayout>
        <h2>Loading...</h2>
      </DashboardLayout>
    );

  }

  return (

    <DashboardLayout>

      <h1>Welcome Teacher 👋</h1>

      <div className="dashboard-cards">

        <div className="card">
          <h2>{dashboard.stats.totalExams}</h2>
          <p>Total Exams</p>
        </div>

        <div className="card">
          <h2>{dashboard.stats.publishedExams}</h2>
          <p>Published</p>
        </div>

        <div className="card">
          <h2>{dashboard.stats.draftExams}</h2>
          <p>Drafts</p>
        </div>

        <div className="card">
          <h2>{dashboard.stats.totalQuestions}</h2>
          <p>Questions</p>
        </div>

      </div>

      <h2 style={{ marginTop: "40px" }}>
        Recent Exams
      </h2>

      <table className="student-table">

        <thead>

          <tr>

            <th>Exam</th>

            <th>Subject</th>

            <th>Status</th>

          </tr>

        </thead>

        <tbody>

          {
            dashboard.recentExams.length === 0 ?

              <tr>

                <td colSpan="3">
                  No exams created yet
                </td>

              </tr>

              :

              dashboard.recentExams.map((exam) => (

                <tr key={exam._id}>

                  <td>{exam.title}</td>

                  <td>{exam.subject?.name}</td>

                  <td>{exam.status}</td>

                </tr>

              ))
          }

        </tbody>

      </table>

    </DashboardLayout>

  );

}