import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Sidebar() {

  const { user, logout } = useAuth();

  const navigate = useNavigate();

  const handleLogout = () => {

    logout();

    navigate("/");

  };

  return (

    <div className="sidebar">

      <div className="sidebar-logo">

        <h2>📝 Exam System</h2>

      </div>

      <div className="sidebar-menu">

        {/* ================= ADMIN ================= */}

        {user?.role === "admin" && (
          <>
            <Link to="/admin/dashboard">
              🏠 Dashboard
            </Link>

            <Link to="/admin/students">
              🎓 Students
            </Link>

            <Link to="/admin/teachers">
              👨‍🏫 Teachers
            </Link>

            <Link to="/admin/subjects">
              📚 Subjects
            </Link>

            <Link to="/admin/results">
              📊 Results
            </Link>
          </>
        )}

        {/* ================= TEACHER ================= */}

        {user?.role === "teacher" && (
          <>
            <Link to="/teacher/dashboard">
              🏠 Dashboard
            </Link>

            <Link to="/teacher/exams">
              📝 Exams
            </Link>

            <Link to="/teacher/results">
              📊 Results
            </Link>
          </>
        )}

        {/* ================= STUDENT ================= */}

        {user?.role === "student" && (
          <>
            <Link to="/student/dashboard">
              🏠 Dashboard
            </Link>

            <Link to="/student/exams">
              📝 Available Exams
            </Link>

            <Link to="/student/results">
              📊 My Results
            </Link>
          </>
        )}

      </div>

      <div className="sidebar-bottom">

        <button
          className="logout-btn"
          onClick={handleLogout}
        >
          🚪 Logout
        </button>

      </div>

    </div>

  );

}