const Question = require("../models/Question");
const Exam = require("../models/Exam");
const Result = require("../models/Result");

// ======================================
// GET QUESTIONS OF AN EXAM
// GET /api/questions/:examId
// ======================================

exports.getQuestions = async (req, res) => {
  try {
    const questions = await Question.find({
      exam: req.params.examId,
    }).sort({ createdAt: 1 });

    res.status(200).json({
      success: true,
      count: questions.length,
      questions,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// CREATE QUESTION
// POST /api/questions/:examId
// ======================================

exports.createQuestion = async (req, res) => {
  try {
    const exam = await Exam.findById(req.params.examId);

    if (!exam) {
      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });
    }

    const question = await Question.create({
      exam: req.params.examId,
      questionText: req.body.questionText,
      options: req.body.options,
      correctAnswer: req.body.correctAnswer,
      marks: req.body.marks,
    });

    res.status(201).json({
      success: true,
      message: "Question added successfully",
      question,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// UPDATE QUESTION
// PUT /api/questions/:id
// ======================================

exports.updateQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    question.questionText = req.body.questionText;

    question.options = req.body.options;

    question.correctAnswer = req.body.correctAnswer;

    question.marks = req.body.marks;

    await question.save();

    res.status(200).json({
      success: true,
      message: "Question updated successfully",
      question,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// ======================================
// DELETE QUESTION
// DELETE /api/questions/:id
// ======================================

exports.deleteQuestion = async (req, res) => {
  try {
    const question = await Question.findById(req.params.id);

    if (!question) {
      return res.status(404).json({
        success: false,
        message: "Question not found",
      });
    }

    await question.deleteOne();

    res.status(200).json({
      success: true,
      message: "Question deleted successfully",
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

// ===================================
// GET QUESTIONS OF AN EXAM (Student)
// ===================================

exports.getStudentQuestions = async (req, res) => {

  try {

    const exam = await Exam.findById(req.params.examId);

    if (!exam) {

      return res.status(404).json({
        success: false,
        message: "Exam not found",
      });

    }

   const now = new Date();

console.log("Current:", now);
console.log("Start :", exam.startDate);
console.log("End   :", exam.endDate);
console.log("Status:", exam.status);

if (
  exam.status !== "published" ||
  now < exam.startDate ||
  now > exam.endDate
) {
  return res.status(403).json({
    success: false,
    message: "This exam is not currently available.",
  });
}

    const questions = await Question.find({
      exam: req.params.examId,
    }).select("-correctAnswer");

    res.status(200).json({
      success: true,
      questions,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// ===================================
// TEACHER - GET QUESTIONS
// ===================================

exports.getQuestionsByExam = async (req, res) => {

  try {

    const questions = await Question.find({
      exam: req.params.examId,
    });

    res.json({
      success: true,
      questions,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }

};


// ===================================
// SUBMIT EXAM
// ===================================

exports.submitExam = async (req, res) => {
  try {

    const { answers } = req.body;

const exam = await Exam.findById(req.params.examId);

if (!exam) {
  return res.status(404).json({
    success: false,
    message: "Exam not found",
  });
}

const now = new Date();

console.log("Current:", now);
console.log("Start :", exam.startDate);
console.log("End   :", exam.endDate);
console.log("Status:", exam.status);

if (
  exam.status !== "published" ||
  now < exam.startDate ||
  now > exam.endDate
)
 {
  return res.status(403).json({
    success: false,
    message: "Exam time is over.",
  });
}

    const questions = await Question.find({
      exam: req.params.examId,
    });

    const existingResult = await Result.findOne({

    student: req.user._id,

    exam: exam._id,

});

if (existingResult) {

    return res.status(400).json({

        success:false,

        message:"You have already attempted this exam."

    });

}

    let score = 0;
    let totalMarks = 0;

    questions.forEach((question) => {

      totalMarks += question.marks;

      const selectedAnswer = answers[question._id];

      if (selectedAnswer === question.correctAnswer) {
        score += question.marks;
      }

    });

    const percentage =
      totalMarks === 0
        ? 0
        : ((score / totalMarks) * 100).toFixed(2);

    const status =
      percentage >= 40 ? "Pass" : "Fail";

    const result = await Result.create({
      student: req.user._id,
      exam: exam._id,
      subject: exam.subject,
      score,
      totalMarks,
      percentage,
      status,
    });

    res.status(201).json({
      success: true,
      message: "Exam submitted successfully",
      result,
    });

  } catch (error) {

    res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};
