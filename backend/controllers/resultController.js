const Result = require("../models/Result");

// =======================================
// GET ALL RESULTS (Admin/Teacher)
// =======================================
exports.getResults = async (req, res) => {
  try {
    const results = await Result.find()
      .populate("student", "name email")
      .populate("exam", "title")
      .populate("subject", "name code")
      .sort({ createdAt: -1 });

    // Remove results whose exam was deleted
    const validResults = results.filter(
      (result) => result.exam !== null
    );

    res.status(200).json({
      success: true,
      count: validResults.length,
      results: validResults,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};



// =======================================
// GET TEACHER RESULTS
// =======================================
exports.getTeacherResults = async (req, res) => {
  try {

    const results = await Result.find()
      .populate({
        path: "exam",
        match: {
          teacher: req.user._id,
        },
        populate: {
          path: "subject",
          select: "name code",
        },
      })
      .populate("student", "name email")
      .sort({ createdAt: -1 });

    const validResults = results.filter(
      (result) => result.exam !== null
    );

    res.status(200).json({
      success: true,
      count: validResults.length,
      results: validResults,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};


// =======================================
// GET LOGGED-IN STUDENT RESULTS
// =======================================
exports.getMyResults = async (req, res) => {
  try {

    const results = await Result.find({
      student: req.user._id,
    })
      .populate("exam", "title")
      .populate("subject", "name code")
      .sort({ createdAt: -1 });
 
    // Remove deleted exams
    const validResults = results.filter(
      (result) => result.exam !== null
    );

    res.status(200).json({
      success: true,
      results: validResults,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// =======================================
// CREATE RESULT
// =======================================
exports.createResult = async (req, res) => {
  try {

    const {
      student,
      exam,
      subject,
      score,
      totalMarks,
      percentage,
      status,
    } = req.body;

    const result = await Result.create({
      student,
      exam,
      subject,
      score,
      totalMarks,
      percentage,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Result saved successfully",
      result,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// =======================================
// DELETE RESULT
// =======================================
exports.deleteResult = async (req, res) => {
  try {

    const result = await Result.findById(req.params.id);

    if (!result) {
      return res.status(404).json({
        success: false,
        message: "Result not found",
      });
    }

    await result.deleteOne();

    res.status(200).json({
      success: true,
      message: "Result deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};