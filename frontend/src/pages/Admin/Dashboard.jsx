import { useEffect, useState } from "react";
import DashboardLayout from "../../layouts/DashboardLayout";
import DashboardCard from "../../components/DashboardCard";
import api from "../../services/api";
import { toast } from "react-toastify";

export default function Dashboard() {
  const [stats, setStats] = useState(null);
  const [recentStudents, setRecentStudents] = useState([]);
  const [recentExams, setRecentExams] = useState([]);
  const [recentResults, setRecentResults] = useState([]);

  useEffect(() => {
    fetchDashboard();
  }, []);

  const fetchDashboard = async () => {
    try {
      const res = await api.get("/dashboard/admin");

      setStats(res.data.stats);
      setRecentStudents(res.data.recentStudents);
      setRecentExams(res.data.recentExams);
      setRecentResults(res.data.recentResults);
    } catch (error) {
      toast.error("Failed to load dashboard");
    }
  };

  if (!stats) {
    return (
      <DashboardLayout>
        <h2>Loading Dashboard...</h2>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>

      <h2 style={{ marginBottom: 20 }}>
        📊 Admin Dashboard
      </h2>

      <div className="cards">

        <DashboardCard
          title="Students"
          value={stats.totalStudents}
          color="#3b82f6"
        />

        <DashboardCard
          title="Teachers"
          value={stats.totalTeachers}
          color="#10b981"
        />

        <DashboardCard
          title="Subjects"
          value={stats.totalSubjects}
          color="#8b5cf6"
        />

        <DashboardCard
          title="Exams"
          value={stats.totalExams}
          color="#f59e0b"
        />

        <DashboardCard
          title="Questions"
          value={stats.totalQuestions}
          color="#ec4899"
        />

        <DashboardCard
          title="Results"
          value={stats.totalResults}
          color="#ef4444"
        />

        <DashboardCard
          title="Published"
          value={stats.publishedExams}
          color="#22c55e"
        />

        <DashboardCard
          title="Draft"
          value={stats.draftExams}
          color="#f97316"
        />

      </div>

      {/* Recent Exams */}

      <div className="table-section">

        <h3>Recent Exams</h3>

        <table className="student-table">

          <thead>
            <tr>
              <th>Title</th>
              <th>Subject</th>
              <th>Teacher</th>
            </tr>
          </thead>

          <tbody>

            {recentExams.map((exam) => (
              <tr key={exam._id}>
                <td>{exam.title}</td>
                <td>{exam.subject?.name}</td>
                <td>{exam.teacher?.name}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Recent Students */}

      <div className="table-section">

        <h3>Recent Students</h3>

        <table className="student-table">

          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
            </tr>
          </thead>

          <tbody>

            {recentStudents.map((student) => (
              <tr key={student._id}>
                <td>{student.name}</td>
                <td>{student.email}</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

      {/* Recent Results */}

      <div className="table-section">

        <h3>Recent Results</h3>

        <table className="student-table">

          <thead>
            <tr>
              <th>Student</th>
              <th>Exam</th>
              <th>Percentage</th>
            </tr>
          </thead>

          <tbody>

            {recentResults.map((result) => (
              <tr key={result._id}>
                <td>{result.student?.name}</td>
                <td>{result.exam?.title}</td>
                <td>{result.percentage}%</td>
              </tr>
            ))}

          </tbody>

        </table>

      </div>

    </DashboardLayout>
  );
}