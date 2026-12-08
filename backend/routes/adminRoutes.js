const express = require("express");

const router = express.Router();


const {
 getSubjects,
 createSubject,
 updateSubject,
 deleteSubject
}=require("../controllers/subjectController");

// ======================
// Student Controller
// ======================
const {
  getStudents,
  createStudent,
  updateStudent,
  deleteStudent,
} = require("../controllers/adminController");

// ======================
// Teacher Controller
// ======================
const {
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher,
} = require("../controllers/teacherController");

// ======================
// Middleware
// ======================
const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// ==========================================
// STUDENT ROUTES
// ==========================================

// Get All Students
router.get(
  "/students",
  protect,
  authorize("admin"),
  getStudents
);

// Add Student
router.post(
  "/students",
  protect,
  authorize("admin"),
  createStudent
);

// Update Student
router.put(
  "/students/:id",
  protect,
  authorize("admin"),
  updateStudent
);

// Delete Student
router.delete(
  "/students/:id",
  protect,
  authorize("admin"),
  deleteStudent
);

// ==========================================
// TEACHER ROUTES
// ==========================================

// Get All Teachers
router.get(
  "/teachers",
  protect,
  authorize("admin"),
  getTeachers
);

// Add Teacher
router.post(
  "/teachers",
  protect,
  authorize("admin"),
  createTeacher
);

// Update Teacher
router.put(
  "/teachers/:id",
  protect,
  authorize("admin"),
  updateTeacher
);

// Delete Teacher
router.delete(
  "/teachers/:id",
  protect,
  authorize("admin"),
  deleteTeacher
);

// ==========================================
// SUBJECT ROUTES
// ==========================================


router.get(
"/subjects",
protect,
authorize("admin", "teacher"),
getSubjects
);



router.post(
"/subjects",
protect,
authorize("admin"),
createSubject
);



router.put(
"/subjects/:id",
protect,
authorize("admin"),
updateSubject
);



router.delete(
"/subjects/:id",
protect,
authorize("admin"),
deleteSubject
);


module.exports = router;