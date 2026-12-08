const express = require("express");

const router = express.Router();

const { protect, authorize } = require("../middleware/authMiddleware");


const {
  teacherDashboard,
  studentDashboard,
  adminDashboard,
} = require("../controllers/dashboardController");

router.get(
  "/teacher",
  protect,
  authorize("teacher"),
  teacherDashboard
);

router.get(
  "/student",
  protect,
  authorize("student"),
  studentDashboard
);

router.get(
  "/admin",
  protect,
  authorize("admin"),
  adminDashboard
);
 

module.exports = router;