import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import DashboardLayout from "../../layouts/DashboardLayout";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function StudentDashboard() {

 const [dashboard, setDashboard] = useState({
  stats: {
    availableExams: 0,
    completedExams: 0,
  },
  recentResults: [],
  upcomingExams: [],
});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {

      const res = await api.get("/dashboard/student");

      setDashboard(res.data);

    } catch (error) {

      toast.error("Failed to load dashboard");

    } finally {

      setLoading(false);

    }
  };

  if (loading) {
    return (
      <DashboardLayout>
        <h2>Loading Dashboard...</h2>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <div className="dashboard-page">

        <h2>🎓 Student Dashboard</h2>

        <div className="dashboard-cards">

          <div className="dashboard-card">
            <h3>{dashboard.stats.availableExams}</h3>
            <p>Available Exams</p>
          </div>

          <div className="dashboard-card">
            <h3>{dashboard.stats.completedExams}</h3>
            <p>Attempted Exams</p>
          </div>

          {/* <div className="dashboard-card">
            <h3>{dashboard.averageScore}%</h3>
            <p>Average Score</p>
          </div> */}

        </div>

        <div className="page-header">

          <h3>Recent Results</h3>

          <Link
            className="add-btn"
            to="/student/exams"
          >
            View Exams
          </Link>

        </div>

        <table className="student-table">

          <thead>

            <tr>

              <th>Exam</th>

              <th>Score</th>

              <th>Percentage</th>

              <th>Status</th>

            </tr>

          </thead>

          <tbody>

            {dashboard.recentResults.length === 0 ? (

              <tr>
                <td colSpan="4">
                  No exams attempted yet.
                </td>
              </tr>

            ) : (

              dashboard.recentResults.map((result) => (

                <tr key={result._id}>

                  <td>
                    {result.exam?.title}
                  </td>

                  <td>
                    {result.score} / {result.totalMarks}
                  </td>

                  <td>
                    {result.percentage}%
                  </td>

                  <td>
                    {result.status}
                  </td>

                </tr>

              ))

            )}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}