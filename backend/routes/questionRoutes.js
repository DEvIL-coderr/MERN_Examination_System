const express = require("express");

const router = express.Router();

const {
  getQuestionsByExam,
  getStudentQuestions,
  createQuestion,
  updateQuestion,
  deleteQuestion,
  submitExam,
} = require("../controllers/questionController");
const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// Get all questions of an exam
// Teacher
router.get(
  "/:examId",
  protect,
  authorize("teacher"),
  getQuestionsByExam
);

// Student
router.get(
  "/student/:examId",
  protect,
  authorize("student"),
  getStudentQuestions
);

// Create question
router.post(
  "/:examId",
  protect,
  authorize("teacher"),
  createQuestion
);
// Update question
router.put(
  "/:id",
  protect,
  authorize("teacher"),
  updateQuestion
);

// Delete question
router.delete(
  "/:id",
  protect,
  authorize("teacher"),
  deleteQuestion
);

// Student submits exam
router.post(
  "/submit/:examId",
  protect,
  authorize("student"),
  submitExam
);

module.exports = router;