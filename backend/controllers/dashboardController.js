const Exam = require("../models/Exam");
const Question = require("../models/Question");
const Result = require("../models/Result");
const User = require("../models/User");
const Subject = require("../models/Subject");



exports.studentDashboard = async (req, res) => {
  try {

    const studentId = req.user._id;

    // Count only published exams that still exist
    const availableExams = await Exam.countDocuments({
      status: "published",
    });

    // Get student's results
    let recentResults = await Result.find({
      student: studentId,
    })
      .populate("exam", "title")
      .sort({ createdAt: -1 });

    // Remove orphaned results (exam deleted)
    recentResults = recentResults.filter(
      (result) => result.exam !== null
    );

    // Keep only latest 5
    recentResults = recentResults.slice(0, 5);

    const completedExams = recentResults.length;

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





exports.teacherDashboard = async (req, res) => {
  try {
    const teacherId = req.user._id;

    const totalExams = await Exam.countDocuments({
      teacher: teacherId,
    });

    const publishedExams = await Exam.countDocuments({
      teacher: teacherId,
      status: "published",
    });

    const draftExams = await Exam.countDocuments({
      teacher: teacherId,
      status: "draft",
    });

    const exams = await Exam.find({
      teacher: teacherId,
    });

    const examIds = exams.map((exam) => exam._id);

    const totalQuestions = await Question.countDocuments({
      exam: { $in: examIds },
    });

    const recentExams = await Exam.find({
      teacher: teacherId,
    })
      .populate("subject", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,
      stats: {
        totalExams,
        publishedExams,
        draftExams,
        totalQuestions,
      },
      recentExams,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



exports.adminDashboard = async (req, res) => {
  try {

    const totalStudents = await User.countDocuments({
      role: "student",
    });

    const totalTeachers = await User.countDocuments({
      role: "teacher",
    });

    const totalSubjects = await Subject.countDocuments();

    const totalExams = await Exam.countDocuments();

    const totalQuestions = await Question.countDocuments();

    const totalResults = await Result.countDocuments();

    const publishedExams = await Exam.countDocuments({
      status: "published",
    });

    const draftExams = await Exam.countDocuments({
      status: "draft",
    });

    const recentStudents = await User.find({
      role: "student",
    })
      .select("name email createdAt")
      .sort({ createdAt: -1 })
      .limit(5);

    const recentExams = await Exam.find()
      .populate("subject", "name")
      .populate("teacher", "name")
      .sort({ createdAt: -1 })
      .limit(5);

    const recentResults = await Result.find()
      .populate("student", "name")
      .populate("exam", "title")
      .sort({ createdAt: -1 })
      .limit(5);

    res.json({
      success: true,

      stats: {
        totalStudents,
        totalTeachers,
        totalSubjects,
        totalExams,
        totalQuestions,
        totalResults,
        publishedExams,
        draftExams,
      },

      recentStudents,
      recentExams,
      recentResults,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};