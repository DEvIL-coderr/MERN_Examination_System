import { Routes, Route } from "react-router-dom";

import Login from "./pages/Auth/Login";
import Register from "./pages/Auth/Register";

import AdminDashboard from "./pages/Admin/Dashboard";
import TeacherDashboard from "./pages/Teacher/Dashboard";
import StudentDashboard from "./pages/Student/Dashboard";

import ProtectedRoute from "./components/ProtectedRoute";

import Students from "./pages/Admin/Students";
import Teachers from "./pages/Admin/Teachers";
import Exams from "./pages/Teacher/Exams";

import Subjects from "./pages/Admin/Subjects";
import Questions from "./pages/Teacher/Questions";
import TeacherResults from "./pages/Teacher/Results";
import StudentResults from "./pages/Student/Results";
import StudentExams from "./pages/Student/Exams";
import Results from "./pages/Admin/Results";
import TakeExam from "./pages/Student/TakeExam";

function App() {
  return (
    <Routes>
      {/* Public Routes */}

      <Route path="/" element={<Login />} />

      <Route path="/register" element={<Register />} />

      {/* Admin Dashboard */}

      <Route
        path="/admin/dashboard"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <AdminDashboard />
          </ProtectedRoute>
        }
      />

      {/* Student Management */}

      <Route
        path="/admin/students"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Students />
          </ProtectedRoute>
        }
      />

      {/* Teacher Management */}

      <Route
        path="/admin/teachers"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Teachers />
          </ProtectedRoute>
        }
      />

      {/* Teacher Dashboard */}

      <Route
        path="/teacher/dashboard"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherDashboard />
          </ProtectedRoute>
        }
      />

      {/* Student Dashboard */}

      <Route
        path="/student/dashboard"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentDashboard />
          </ProtectedRoute>
        }
      />

      <Route
        path="/admin/subjects"
        element={
          <ProtectedRoute allowedRoles={["admin"]}>
            <Subjects />
          </ProtectedRoute>
        }
      />

      <Route
        path="/teacher/exams"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <Exams />
          </ProtectedRoute>
        }
      />

      <Route
        path="/teacher/exams/:examId/questions"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <Questions />
          </ProtectedRoute>
        }
      />
      <Route
        path="/teacher/results"
        element={
          <ProtectedRoute allowedRoles={["teacher"]}>
            <TeacherResults />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student/results"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentResults />
          </ProtectedRoute>
        }
      />

      <Route
        path="/student/exams"
        element={
          <ProtectedRoute allowedRoles={["student"]}>
            <StudentExams />
          </ProtectedRoute>
        }
      />

<Route
  path="/admin/results"
  element={
    <ProtectedRoute allowedRoles={["admin"]}>
      <Results />
    </ProtectedRoute>
  }
/>


<Route
  path="/student/exams/:examId"
  element={
    <ProtectedRoute allowedRoles={["student"]}>
      <TakeExam />
    </ProtectedRoute>
  }
/>


























    </Routes>
  );
}

export default App;
