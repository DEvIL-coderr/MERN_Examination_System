const express = require("express");

const router = express.Router();

const {
  getTeachers,
  createTeacher,
  updateTeacher,
  deleteTeacher,
} = require("../controllers/teacherController");

const { protect, authorize } = require("../middleware/authMiddleware");

// GET All Teachers
router.get("/", protect, authorize("admin"), getTeachers);

// ADD Teacher
router.post("/", protect, authorize("admin"), createTeacher);

// UPDATE Teacher
router.put("/:id", protect, authorize("admin"), updateTeacher);

// DELETE Teacher
router.delete("/:id", protect, authorize("admin"), deleteTeacher);

module.exports = router;