const Exam = require("../models/Exam");
const Result = require("../models/Result");

exports.studentDashboard = async (req, res) => {
  try {
    const studentId = req.user._id;

    const availableExams = await Exam.countDocuments({
      status: "published",
    });

    const completedExams = await Result.countDocuments({
      student: studentId,
    });

    const recentResults = await Result.find({
      student: studentId,
    })
      .populate("exam", "title")
      .sort({ createdAt: -1 })
      .limit(5);

    const upcomingExams = await Exam.find({
      status: "published",
    })
      .populate("subject", "name")
      .sort({ startDate: 1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        availableExams,
        completedExams,
      },
      recentResults,
      upcomingExams,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};