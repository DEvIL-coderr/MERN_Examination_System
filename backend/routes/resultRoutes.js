const express = require("express");

const router = express.Router();

const {
  getResults,
  getTeacherResults,
  getMyResults,
  createResult,
  deleteResult,
} = require("../controllers/resultController");


const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

// ======================================
// ADMIN & TEACHER
// Get all results
// ======================================
router.get(
  "/",
  protect,
  authorize("admin", "teacher"),
  getResults
);


router.get(

"/teacher",

protect,

authorize("teacher"),

getTeacherResults

);

// ======================================
// STUDENT
// Get own results
// ======================================
router.get(
  "/my-results",
  protect,
  authorize("student"),
  getMyResults
);

// ======================================
// CREATE RESULT
// ======================================
router.post(
  "/",
  protect,
  authorize("teacher", "admin"),
  createResult
);

// ======================================
// DELETE RESULT
// ======================================
router.delete(
  "/:id",
  protect,
  authorize("admin"),
  deleteResult
);

module.exports = router;